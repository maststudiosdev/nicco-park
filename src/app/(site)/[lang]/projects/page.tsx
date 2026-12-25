import { Award, Check } from 'lucide-react'
import type { Metadata } from 'next'
import { CorporateHero } from '@/components/corporate/Shared'
import { isLang, type Lang } from '@/i18n/config'
import { getCorporate, getT } from '@/lib/cms'
import { alternates } from '@/lib/seo'
import { PageSections } from '@/blocks/PageSections'

type Props = { params: Promise<{ lang: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params
  const l: Lang = isLang(lang) ? lang : 'en'
  const t = await getT(l)
  return {
    title: { absolute: t('Projects & Consultancy | Nicco Parks & Resorts Limited') },
    description: t('Amusement park consultancy, ride manufacturing and turnkey projects by Nicco Parks & Resorts Limited, with our awards and accolades.'),
    alternates: alternates('/projects', l),
  }
}

const BANDS = ['bg-cream', 'bg-wet-soft', 'bg-dry-soft'] as const

export default async function ProjectsPage({ params }: Props) {
  const lang = (await params).lang as Lang
  const t = await getT(lang)
  const co = await getCorporate(lang)

  return (
    <div className="pb-16 md:pb-24">
      <CorporateHero t={t} current="/projects" id="pr-h" eyebrow="Consultancy · rides · turnkey parks" title="Projects" lede="From the first survey to opening day, we help set up amusement and water parks in India and abroad, and build our own rides." />

      {co.projects.map((p, i) => (
        <section key={p.heading} aria-labelledby={`pr-${i}`} className="wrap pt-12 md:pt-16">
          <div className="grid gap-6 md:grid-cols-[1fr_1.3fr] md:gap-10">
            <div>
              <h2 id={`pr-${i}`} className="h2 [overflow-wrap:anywhere]">
                {t(p.heading)}
              </h2>
              {p.intro && <p className="mt-3 text-xl leading-relaxed font-semibold">{t(p.intro)}</p>}
            </div>
            <div className="grid gap-4 text-lg leading-relaxed">
              {p.body.map((b, j) => (
                <p key={j}>{t(b)}</p>
              ))}
            </div>
          </div>
          {p.bullets.length > 0 && (
            <div className={`mt-6 grid gap-3 ${p.bullets.length > 1 ? 'md:grid-cols-3' : ''}`}>
              {p.bullets.map((b, j) => (
                <div key={b.heading || j} className={`rounded-[22px] p-6 ${BANDS[j % BANDS.length]}`}>
                  {b.heading && <h3 className="text-xl font-bold">{t(b.heading)}</h3>}
                  <ul className={`mt-3 grid gap-2 ${p.bullets.length === 1 ? 'md:grid-cols-2 md:gap-x-8' : ''}`}>
                    {b.items.map((it) => (
                      <li key={it} className="flex gap-2">
                        <Check size={18} aria-hidden="true" className="mt-1 shrink-0" />
                        <span>{t(it)}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          )}
        </section>
      ))}

      {co.awards.length > 0 && (
        <section aria-labelledby="aw-h" className="wrap pt-14 md:pt-20">
          <div className="rounded-[24px] bg-ink p-6 text-white md:rounded-[28px] md:p-9">
            <h2 id="aw-h" className="display text-[34px] md:text-[48px]">
              {t('Awards & accolades')}
            </h2>
            <ol className="mt-6 grid gap-3 md:grid-cols-2">
              {co.awards.map((a) => (
                <li key={a.year} className="rounded-2xl bg-white/8 p-5">
                  <p className="flex items-center gap-2 font-bold text-yellow">
                    <Award size={18} aria-hidden="true" />
                    {a.year}
                  </p>
                  <ul className="mt-2 grid gap-1.5 text-subtle">
                    {a.items.map((it) => (
                      <li key={it}>{t(it)}</li>
                    ))}
                  </ul>
                </li>
              ))}
            </ol>
          </div>
        </section>
      )}
      <PageSections slug="projects" lang={lang} />
    </div>
  )
}
