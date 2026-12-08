import type { Metadata } from 'next'
import { Suspense } from 'react'
import { LiveTickets } from '@/components/booking/LiveTickets'
import { isLang } from '@/i18n/config'
import { alternates } from '@/lib/seo'
import { getT } from '@/lib/cms'

type Props = { params: Promise<{ lang: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params
  const t = await getT(isLang(lang) ? lang : 'en')
  return {
    alternates: alternates('/book', isLang(lang) ? lang : 'en'), title: t('Book tickets'), description: t('Choose your Nicco Park ticket and book it on the official ticketing site.') }
}

export default function BookPage() {
  return (
    <Suspense fallback={<div className="min-h-[60vh] bg-ground" />}>
      <LiveTickets />
    </Suspense>
  )
}
