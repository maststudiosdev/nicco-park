import type { Metadata } from 'next'
import { Suspense } from 'react'
import { BookFlow } from '@/components/booking/BookFlow'
import { isLang } from '@/i18n/config'
import { alternates } from '@/lib/seo'
import { getSiteData, getT } from '@/lib/cms'
import { HandoverRedirect } from '@/components/booking/HandoverRedirect'

type Props = { params: Promise<{ lang: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params
  const t = await getT(isLang(lang) ? lang : 'en')
  return {
    alternates: alternates('/book', isLang(lang) ? lang : 'en'), title: t('Book tickets'), description: t('Pick a date, choose tickets and add extras. Live availability for the next 90 days.') }
}

export default async function BookPage({ params }: Props) {
  const { lang } = await params
  // While booking is handed over to the ticketing site this page only forwards old links.
  if ((await getSiteData(isLang(lang) ? lang : 'en')).ticketing.mode === 'linkout') return <HandoverRedirect />
  return (
    <Suspense fallback={<div className="min-h-[60vh] bg-ground" />}>
      <BookFlow />
    </Suspense>
  )
}
