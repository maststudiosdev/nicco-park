import type { Metadata } from 'next'
import { HandoverRedirect } from '@/components/booking/HandoverRedirect'
import { PayFlow } from '@/components/booking/PayFlow'
import { isLang } from '@/i18n/config'
import { getSiteData, getT } from '@/lib/cms'

type Props = { params: Promise<{ lang: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params
  const t = await getT(isLang(lang) ? lang : 'en')
  return { title: t('Checkout'), robots: { index: false } }
}

export default async function PayPage({ params }: Props) {
  const { lang } = await params
  if ((await getSiteData(isLang(lang) ? lang : 'en')).ticketing.mode === 'linkout') return <HandoverRedirect />
  return <PayFlow />
}
