import type { Metadata } from 'next'
import { Account } from '@/components/account/Account'
import { AccountHandover } from '@/components/account/AccountHandover'
import { isLang } from '@/i18n/config'
import { getSiteData, getT } from '@/lib/cms'

type Props = { params: Promise<{ lang: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params
  const t = await getT(isLang(lang) ? lang : 'en')
  return { title: t('My Nicco'), robots: { index: false } }
}

export default async function MyNiccoPage({ params }: Props) {
  const { lang } = await params
  // Bookings made on the ticketing site live there, not here.
  if ((await getSiteData(isLang(lang) ? lang : 'en')).ticketing.mode === 'linkout') return <AccountHandover />
  return <Account />
}
