import { BadgeCheck } from 'lucide-react'
import type { Metadata } from 'next'
import { CorporateHero, Picture } from '@/components/corporate/Shared'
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
    title: { absolute: t('Certifications | Nicco Park, Kolkata') },
    description: t('Nicco Park was the first amusement park in India to earn ISO 9001, and holds ISO 14001, OHSAS 18000 and SA 8000 certification.'),
    alternates: alternates('/certifications', l),
  }
}

export default async function CertificationsPage({ params }: Props) {
  const lang = (await params).lang as Lang
  const t = await getT(lang)
  const co = await getCorporate(lang)

  return (
    <div className="pb-16 md:pb-24">
      <CorporateHero t={t} current="/certifications" id="ce-h" eyebrow="Quality · environment · safety · people" title="Certifications" lede={co.certificationsIntro || undefined} />

      {co.certifications.length > 0 && (
        <section aria-labelledby="std-h" className="wrap pt-10 md:pt-14">
          <h2 id="std-h" className="h2 mb-5">
            {t('Firsts we are proud of')}
          </h2>
          <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {co.certifications.map((c) => (
              <li key={c.name} className="rounded-[22px] bg-cream p-6">
                <BadgeCheck size={28} aria-hidden="true" className="text-dry" />
                <p className="display mt-3 text-[30px] leading-none">{c.name}</p>
                <p className="mt-2 text-muted">{t(c.note)}</p>
              </li>
            ))}
          </ul>
        </section>
      )}

      {co.certificateImages.length > 0 && (
        <section aria-labelledby="sc-h" className="wrap pt-12 md:pt-16">
          <h2 id="sc-h" className="h2 mb-5">
            {t('Our certificates')}
          </h2>
          <ul className="grid grid-cols-2 gap-3 lg:grid-cols-4">
            {co.certificateImages.map((pic) => (
              <li key={pic.url}>
                <a href={pic.url} target="_blank" rel="noopener" className="block overflow-hidden rounded-[18px] border border-line bg-white p-2 hover:border-ink">
                  <Picture pic={pic} alt={t(pic.alt) || t('Certificate')} sizes="(min-width: 1024px) 25vw, 50vw" className="h-auto w-full" />
                  <span className="sr-only">{t('(opens full size)')}</span>
                </a>
              </li>
            ))}
          </ul>
        </section>
      )}
      <PageSections slug="certifications" lang={lang} />
    </div>
  )
}
