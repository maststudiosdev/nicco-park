import { ArrowRight } from 'lucide-react'
import type { Metadata } from 'next'
import { CorporateHero, PersonCard } from '@/components/corporate/Shared'
import { SiteLink } from '@/components/ui/SiteLink'
import { isLang, type Lang } from '@/i18n/config'
import { getCorporate, getT } from '@/lib/cms'
import { absUrl, alternates, jsonLd } from '@/lib/seo'
import { PageSections } from '@/blocks/PageSections'

type Props = { params: Promise<{ lang: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params
  const l: Lang = isLang(lang) ? lang : 'en'
  const t = await getT(l)
  return {
    title: { absolute: t('Corporate Profile | Nicco Parks & Resorts Limited') },
    description: t('Nicco Parks & Resorts Limited: company profile, vision, mission, key managerial personnel and registered office.'),
    alternates: alternates('/corporate', l),
  }
}

export default async function CorporatePage({ params }: Props) {
  const lang = (await params).lang as Lang
  const t = await getT(lang)
  const co = await getCorporate(lang)
  const ro = co.registeredOffice
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Corporation',
    name: ro.name || 'Nicco Parks & Resorts Limited',
    url: absUrl('/corporate', lang),
    email: ro.email || undefined,
    address: ro.address || undefined,
    ...(co.bseCode ? { tickerSymbol: `BSE:${co.bseCode}` } : {}),
  }

  return (
    <div className="pb-16 md:pb-24">
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(schema)} />
      <CorporateHero t={t} current="/corporate" id="co-h" eyebrow="Nicco Parks & Resorts Limited" title="Corporate profile" lede="A joint sector company with the Government of West Bengal (WBIDC & WBTDC), behind Eastern India’s first theme park." />

      <section aria-label={t('Company profile')} className="wrap grid gap-8 pt-10 md:grid-cols-[1.5fr_1fr] md:pt-14">
        <div className="grid gap-4 text-lg leading-relaxed">
          {co.profile.map((p, i) => (
            <p key={i}>{t(p)}</p>
          ))}
        </div>
        {co.company.heading && (
          <aside className="h-fit rounded-[24px] bg-cream p-6 md:p-8">
            <h2 className="text-2xl font-bold">{t(co.company.heading)}</h2>
            <p className="mt-3 leading-relaxed">{t(co.company.body)}</p>
            <SiteLink href="/investors" className="mt-5 inline-flex min-h-11 items-center gap-2 font-bold underline">
              {t('Investor information')}
              <ArrowRight size={18} aria-hidden="true" />
            </SiteLink>
          </aside>
        )}
      </section>

      <section aria-labelledby="vmp-h" className="wrap pt-12 md:pt-16">
        <h2 id="vmp-h" className="h2 mb-5">
          {t('Vision, mission & policy')}
        </h2>
        <div className="grid gap-3 md:grid-cols-3">
          {(
            [
              ['Vision', co.vision, 'bg-wet-soft'],
              ['Mission', co.mission, 'bg-dry-soft'],
              ['Policy', co.policy, 'bg-lilac'],
            ] as const
          )
            .filter(([, text]) => text)
            .map(([label, text, bg]) => (
              <div key={label} className={`rounded-[22px] p-6 ${bg}`}>
                <h3 className="eyebrow">{t(label)}</h3>
                <p className="mt-2 text-lg leading-relaxed">{t(text)}</p>
              </div>
            ))}
        </div>
      </section>

      {co.management.length > 0 && (
        <section aria-labelledby="kmp-h" className="wrap pt-12 md:pt-16">
          <h2 id="kmp-h" className="h2 mb-5">
            {t('Key managerial personnel')}
          </h2>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {co.management.map((p) => (
              <PersonCard key={p.name} p={p} t={t} />
            ))}
          </div>
        </section>
      )}

      <section aria-labelledby="ro-h" className="wrap pt-12 md:pt-16">
        <div className="grid gap-6 rounded-[24px] bg-ink p-6 text-white md:grid-cols-2 md:rounded-[28px] md:p-9">
          <div>
            <h2 id="ro-h" className="display text-[32px] md:text-[44px]">
              {t('Registered office')}
            </h2>
            <p className="mt-3 text-lg font-bold">{ro.name}</p>
            <p className="text-subtle">{t(ro.address)}</p>
          </div>
          <dl className="grid gap-2.5 sm:grid-cols-2">
            {(
              [
                ['Phone', ro.phone],
                ['Email', ro.email],
                ['CIN', ro.cin],
                ['GSTIN', ro.gstin],
              ] as const
            )
              .filter(([, v]) => v)
              .map(([k, v]) => (
                <div key={k} className="rounded-2xl bg-white/8 px-4 py-3">
                  <dt className="text-[13px] text-subtle">{t(k)}</dt>
                  <dd className="font-bold [overflow-wrap:anywhere]">{k === 'Email' ? <a href={`mailto:${v}`} className="underline">{v}</a> : v}</dd>
                </div>
              ))}
          </dl>
        </div>
      </section>
      <PageSections slug="corporate" lang={lang} />
    </div>
  )
}
