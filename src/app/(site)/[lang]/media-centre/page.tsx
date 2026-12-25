import type { Metadata } from 'next'
import { CorporateHero, Picture } from '@/components/corporate/Shared'
import type { Album } from '@/content/types'
import { isLang, type Lang } from '@/i18n/config'
import { dateYearL } from '@/i18n/translate'
import { getAlbums, getCorporate, getT } from '@/lib/cms'
import { alternates } from '@/lib/seo'
import { PageSections } from '@/blocks/PageSections'

type Props = { params: Promise<{ lang: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params
  const l: Lang = isLang(lang) ? lang : 'en'
  const t = await getT(l)
  return {
    title: { absolute: t('Media Centre | Nicco Park, Kolkata') },
    description: t('Photo albums, press coverage and videos from Nicco Park, Kolkata.'),
    alternates: alternates('/media-centre', l),
  }
}

/** Albums show this many pictures, then "See all" opens the rest. */
const PREVIEW = 8

export default async function MediaCentrePage({ params }: Props) {
  const lang = (await params).lang as Lang
  const t = await getT(lang)
  const [albums, co] = await Promise.all([getAlbums(lang), getCorporate(lang)])
  const gallery = albums.filter((a) => a.kind === 'gallery')
  const press = albums.filter((a) => a.kind === 'press')
  const links = [
    ['#gallery', 'Photo albums', gallery.length],
    ['#press', 'Press coverage', press.length],
    ['#videos', 'Videos', co.videos.length],
  ] as const

  const AlbumBlock = ({ a, i }: { a: Album; i: number }) => {
    const first = a.images.slice(0, PREVIEW)
    const rest = a.images.slice(PREVIEW)
    const Grid = ({ pics }: { pics: Album['images'] }) => (
      <ul className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-4">
        {pics.map((pic, j) => (
          <li key={pic.url + j}>
            <a href={pic.url} target="_blank" rel="noopener" className="block overflow-hidden rounded-2xl bg-ground">
              <Picture pic={pic} alt={t(pic.alt) || t(a.title)} sizes="(min-width: 1024px) 25vw, 50vw" className="aspect-[97/50] h-auto w-full object-cover transition-transform duration-300 hover:scale-[1.03] motion-reduce:transition-none" />
            </a>
          </li>
        ))}
      </ul>
    )
    return (
      <article aria-labelledby={`al-${a.kind}-${i}`} className="rounded-[24px] border border-line p-4 md:p-6">
        <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2">
          <h3 id={`al-${a.kind}-${i}`} className="text-2xl font-bold [overflow-wrap:anywhere]">
            {t(a.title)}
          </h3>
          <p className="text-muted">
            {a.date ? `${dateYearL(lang, new Date(a.date))} · ` : ''}
            {t('{count} pictures', { count: a.images.length })}
          </p>
        </div>
        {a.summary && <p className="mb-4 max-w-[680px] text-lg">{t(a.summary)}</p>}
        <Grid pics={first} />
        {rest.length > 0 && (
          <details className="mt-2">
            <summary className="inline-flex min-h-11 cursor-pointer items-center rounded-full bg-ground px-4 font-semibold hover:bg-line">{t('See all {count} pictures', { count: a.images.length })}</summary>
            <div className="mt-2">
              <Grid pics={rest} />
            </div>
          </details>
        )}
      </article>
    )
  }

  return (
    <div className="pb-16 md:pb-24">
      <CorporateHero t={t} current="/media-centre" id="mc-h" eyebrow="Gallery · press · videos" title="Media centre" lede="Events, press coverage and videos from Nicco Park over the years. Tap a picture to see it full size." />

      <nav aria-label={t('On this page')} className="wrap flex flex-wrap gap-2 pt-6">
        {links
          .filter(([, , n]) => n > 0)
          .map(([h, l]) => (
            <a key={h} href={h} className="inline-flex min-h-11 items-center rounded-full bg-ground px-4 font-semibold hover:bg-line">
              {t(l)}
            </a>
          ))}
      </nav>

      {gallery.length > 0 && (
        <section id="gallery" aria-labelledby="ga-h" className="wrap scroll-mt-32 pt-10 md:pt-14">
          <h2 id="ga-h" className="h2 mb-5">
            {t('Photo albums')}
          </h2>
          <div className="grid gap-4">
            {gallery.map((a, i) => (
              <AlbumBlock key={a.id} a={a} i={i} />
            ))}
          </div>
        </section>
      )}

      {press.length > 0 && (
        <section id="press" aria-labelledby="ps-h" className="wrap scroll-mt-32 pt-12 md:pt-16">
          <h2 id="ps-h" className="h2 mb-5">
            {t('Press coverage')}
          </h2>
          <div className="grid gap-4">
            {press.map((a, i) => (
              <AlbumBlock key={a.id} a={a} i={i} />
            ))}
          </div>
        </section>
      )}

      {co.videos.length > 0 && (
        <section id="videos" aria-labelledby="vi-h" className="wrap scroll-mt-32 pt-12 md:pt-16">
          <h2 id="vi-h" className="h2 mb-5">
            {t('Videos')}
          </h2>
          <ul className="grid gap-4 md:grid-cols-2">
            {co.videos.map((v, i) => (
              <li key={v.youtubeId + i} className="overflow-hidden rounded-[22px] bg-ink">
                <iframe
                  src={`https://www.youtube-nocookie.com/embed/${v.youtubeId}?rel=0`}
                  title={v.title ? t(v.title) : t('Nicco Park video {n}', { n: i + 1 })}
                  loading="lazy"
                  allow="accelerometer; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  referrerPolicy="strict-origin-when-cross-origin"
                  className="aspect-video w-full"
                />
              </li>
            ))}
          </ul>
        </section>
      )}
      <PageSections slug="media-centre" lang={lang} />
    </div>
  )
}
