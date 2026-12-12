import type { Metadata } from 'next'
import { RenderBlocks } from '@/blocks/RenderBlocks'
import type { Lang } from '@/i18n/config'
import { getPage, getT } from '@/lib/cms'
import { parkSchema } from '@/lib/schema'
import { alternates, jsonLd, pageMetadata } from '@/lib/seo'

type Props = { params: Promise<{ lang: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const lang = (await params).lang as Lang
  const [t, page] = await Promise.all([getT(lang), getPage('home', lang)])
  return {
    alternates: alternates('/', lang),
    title: { absolute: page?.meta?.title || t('Nicco Park Kolkata | Amusement, Water & Snow Park') },
    description: page?.meta?.description || t('Discover Nicco Park, Kolkata’s 40-acre amusement destination. Enjoy thrilling rides, water slides, Snow Park adventures, bowling and family fun. Plan your visit.'),
    ...pageMetadata(page?.meta),
  }
}

/**
 * The home page is the CMS page "home": a stack of sections (banner, ticker,
 * tickets, events…) that editors reorder and edit in Pages → Home.
 */
export default async function HomePage({ params }: Props) {
  const lang = (await params).lang as Lang
  const [page, t] = await Promise.all([getPage('home', lang), getT(lang)])
  const schema = await parkSchema(lang, t)
  return (
    <>
      {/* Who and what the park is, for Google, Gemini, ChatGPT, Meta AI. */}
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(schema)} />
      <RenderBlocks blocks={page?.layout} lang={lang} source="page:home" />
    </>
  )
}
