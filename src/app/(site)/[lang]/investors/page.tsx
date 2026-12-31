import { ExternalLink, FileText, PlayCircle } from 'lucide-react'
import type { Metadata } from 'next'
import { CorporateHero, PersonCard } from '@/components/corporate/Shared'
import { FILING_SECTIONS, type Filing } from '@/content/types'
import { isLang, type Lang } from '@/i18n/config'
import { dateYearL } from '@/i18n/translate'
import { getCorporate, getFilings, getT } from '@/lib/cms'
import { alternates } from '@/lib/seo'
import { PageSections } from '@/blocks/PageSections'

type Props = { params: Promise<{ lang: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params
  const l: Lang = isLang(lang) ? lang : 'en'
  const t = await getT(l)
  return {
    title: { absolute: t('Investor Information | Nicco Parks & Resorts Limited') },
    description: t('Annual reports, financial results, stock exchange filings, shareholder notices, policies and investor contacts of Nicco Parks & Resorts Limited.'),
    alternates: alternates('/investors', l),
  }
}

/** A section with no years and more filings than this is split by calendar year. */
const SPLIT_OVER = 12

type Group = { label: string; items: Filing[] }

function groupsOf(items: Filing[]): Group[] {
  const named = items.some((f) => f.group)
  // Split a long list by year only when most of it is dated; otherwise one list reads better.
  const byYear = !named && items.length > SPLIT_OVER && items.filter((f) => f.date).length * 2 >= items.length
  const label = (f: Filing) => (named ? f.group || '' : byYear ? (f.date?.slice(0, 4) ?? 'Earlier') : '')
  const out: Group[] = []
  for (const f of items) {
    const l = label(f)
    const g = out.find((x) => x.label === l)
    if (g) g.items.push(f)
    else out.push({ label: l, items: [f] })
  }
  // Years newest first; undated "Earlier" and unnamed groups last.
  return out.sort((a, b) => (/^\d{4}/.test(a.label) && /^\d{4}/.test(b.label) ? b.label.localeCompare(a.label) : /^\d{4}/.test(a.label) ? -1 : /^\d{4}/.test(b.label) ? 1 : 0))
}

export default async function InvestorsPage({ params }: Props) {
  const lang = (await params).lang as Lang
  const t = await getT(lang)
  const [filings, co] = await Promise.all([getFilings(), getCorporate(lang)])
  const sections = FILING_SECTIONS.map((s) => ({ ...s, items: filings.filter((f) => f.section === s.value) })).filter((s) => s.items.length)
  const bse = co.bseCode
  const docs = (n: number) => (n === 1 ? t('1 document') : t('{count} documents', { count: n }))

  const Row = ({ f }: { f: Filing }) => {
    const Icon = f.kind === 'video' ? PlayCircle : f.kind === 'pdf' ? FileText : ExternalLink
    return (
      <li>
        <a href={f.href} target="_blank" rel="noopener" className="group flex min-h-14 items-start gap-3 rounded-2xl px-3 py-3 hover:bg-ground">
          <Icon size={20} aria-hidden="true" className="mt-0.5 shrink-0 text-muted" />
          <span className="min-w-0 flex-1">
            <span className="font-semibold [overflow-wrap:anywhere] group-hover:underline">{f.title}</span>
            {f.isNew && <span className="ml-2 inline-block rounded-full bg-coral px-2 py-0.5 align-middle text-[12px] font-bold text-white">{t('New')}</span>}
            {f.date && <span className="block text-sm text-muted">{dateYearL(lang, new Date(f.date))}</span>}
          </span>
          <span className="shrink-0 text-[13px] font-bold text-muted uppercase">{f.kind === 'pdf' ? t('PDF') : f.kind === 'video' ? t('Video') : t('Link')}</span>
        </a>
      </li>
    )
  }

  return (
    <div className="pb-16 md:pb-24">
      <CorporateHero
        t={t}
        current="/investors"
        id="inv-h"
        eyebrow="Nicco Parks & Resorts Limited"
        title="Investor information"
        lede="Annual reports, results, stock exchange filings, shareholder notices and policies. Every document opens as a PDF in a new tab."
      >
        <dl className="mt-7 grid max-w-[760px] gap-2.5 sm:grid-cols-3">
          {bse && (
            <div className="rounded-2xl bg-white/8 px-4 py-3">
              <dt className="text-[13px] text-subtle">{t('BSE scrip code')}</dt>
              <dd className="text-lg font-bold">{bse}</dd>
            </div>
          )}
          {co.registeredOffice.cin && (
            <div className="rounded-2xl bg-white/8 px-4 py-3">
              <dt className="text-[13px] text-subtle">{t('CIN')}</dt>
              <dd className="font-bold [overflow-wrap:anywhere]">{co.registeredOffice.cin}</dd>
            </div>
          )}
          {co.registrar.name && (
            <div className="rounded-2xl bg-white/8 px-4 py-3">
              <dt className="text-[13px] text-subtle">{t('Registrar & transfer agent')}</dt>
              <dd className="font-bold">{co.registrar.name}</dd>
            </div>
          )}
        </dl>
      </CorporateHero>

      <nav aria-label={t('On this page')} className="wrap flex flex-wrap gap-2 pt-6">
        {sections.map((s) => (
          <a key={s.value} href={`#${s.value}`} className="inline-flex min-h-11 items-center rounded-full bg-ground px-4 font-semibold hover:bg-line">
            {t(s.label)}
          </a>
        ))}
        <a href="#contacts" className="inline-flex min-h-11 items-center rounded-full bg-ground px-4 font-semibold hover:bg-line">
          {t('Investor contacts')}
        </a>
      </nav>

      {sections.map((s) => {
        const groups = groupsOf(s.items)
        return (
          <section key={s.value} id={s.value} aria-labelledby={`${s.value}-h`} className="wrap scroll-mt-32 pt-12 md:pt-14">
            <div className="mb-3 flex flex-wrap items-baseline justify-between gap-2">
              <h2 id={`${s.value}-h`} className="h2 [overflow-wrap:anywhere]">
                {t(s.label)}
              </h2>
              <p className="text-muted">{docs(s.items.length)}</p>
            </div>
            {s.value === 'iepf' && co.nodalOfficers.length > 0 && <NodalOfficers people={co.nodalOfficers} t={t} />}
            {groups.length === 1 && !groups[0].label ? (
              <ul className="grid gap-0.5 rounded-[22px] border border-line p-2 md:grid-cols-2 md:gap-x-4">
                {groups[0].items.map((f) => (
                  <Row key={f.id} f={f} />
                ))}
              </ul>
            ) : (
              <div className="grid gap-2.5">
                {groups.map((g, i) => (
                  <details key={g.label || i} open={i === 0} className="group/d rounded-[22px] border border-line">
                    <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-3 px-5 font-bold">
                      <span className="text-lg">{g.label ? (g.label === 'Earlier' ? t('Earlier') : t(g.label)) : t('Other documents')}</span>
                      <span className="text-sm font-semibold text-muted">{docs(g.items.length)}</span>
                    </summary>
                    <ul className="grid gap-0.5 px-2 pb-2 md:grid-cols-2 md:gap-x-4">
                      {g.items.map((f) => (
                        <Row key={f.id} f={f} />
                      ))}
                    </ul>
                  </details>
                ))}
              </div>
            )}
          </section>
        )
      })}

      {sections.length === 0 && (
        <p className="wrap pt-12 text-lg text-muted">{t('Investor documents are being updated. Please check back shortly.')}</p>
      )}

      <section id="contacts" aria-labelledby="ct-h" className="wrap scroll-mt-32 pt-14 md:pt-20">
        <div className="rounded-[24px] bg-ink p-5 text-white md:rounded-[28px] md:p-9">
          <h2 id="ct-h" className="display text-[34px] md:text-[48px]">
            {t('Investor contacts')}
          </h2>
          <p className="mt-2 max-w-[620px] text-subtle">{t('For investor grievances, share transfers and dividend queries, write to us or to our registrar.')}</p>
          <div className="mt-6 grid gap-3 md:grid-cols-3">
            {co.grievance.map((p) => (
              <PersonCard key={p.name} p={p} t={t} dark />
            ))}
            {co.registrar.name && (
              <PersonCard
                dark
                t={t}
                p={{ name: co.registrar.name, role: 'Registrar & transfer agent', address: co.registrar.address, phone: co.registrar.phone, email: co.registrar.email }}
              />
            )}
          </div>
          {co.registrar.website && (
            <p className="mt-4 text-subtle">
              {t('Registrar website:')}{' '}
              <a href={co.registrar.website} target="_blank" rel="noopener" className="font-semibold text-white underline">
                {co.registrar.website.replace(/^https?:\/\//, '')}
              </a>
            </p>
          )}
        </div>
      </section>
      <PageSections slug="investors" lang={lang} />
    </div>
  )
}

function NodalOfficers({ people, t }: { people: { name: string; role: string; email?: string; phone?: string }[]; t: Awaited<ReturnType<typeof getT>> }) {
  return (
    <div className="mb-4 grid gap-3 md:grid-cols-2">
      {people.map((p) => (
        <PersonCard key={p.name} p={p} t={t} />
      ))}
    </div>
  )
}

