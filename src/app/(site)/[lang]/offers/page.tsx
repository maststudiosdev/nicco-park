import { BadgeCheck } from 'lucide-react'
import type { Metadata } from 'next'
import { HandoverNote } from '@/components/booking/BuyButtons'
import { OfferList } from '@/components/offers/OfferBoard'
import { SiteLink } from '@/components/ui/SiteLink'
import { getOffers, getSiteData, getTickets, getT } from '@/lib/cms'
import { bookHref } from '@/lib/booking/handover'
import { inr } from '@/lib/format'
import { isLang, type Lang } from '@/i18n/config'
import { alternates } from '@/lib/seo'
import { PageSections } from '@/blocks/PageSections'

type Props = { params: Promise<{ lang: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params
  const t = await getT(isLang(lang) ? lang : 'en')
  return {
    alternates: alternates('/offers', isLang(lang) ? lang : 'en'),
  title: t("Tickets, offers & what's on"),
  description: t('Dry Park, Water Park and Snow Park tickets from ₹540 online, two combos, live offers and a year of events at Nicco Park.'),
}
}

export default async function OffersPage({ params }: Props) {
  const lang = (await params).lang as Lang
  const t = await getT(lang)
  const [tickets, offers, site] = await Promise.all([getTickets(lang), getOffers(lang), getSiteData(lang)])
  const handover = site.ticketing.mode === 'linkout'
  const buy = 'inline-flex min-h-11 items-center rounded-xl bg-yellow px-3.5 font-bold text-ink transition hover:brightness-95'
  const hasOnline = tickets.some((tk) => tk.onlinePrice)
  const hasStudent = tickets.some((tk) => tk.studentPrice)
  const hasFunFest = tickets.some((tk) => tk.funFestPrice)
  const cols = [hasOnline, hasStudent, hasFunFest].filter(Boolean).length
  return (
    <>
      <section aria-labelledby="o-h" className="bg-yellow">
        <div className="wrap flex flex-wrap items-end justify-between gap-6 py-9 md:py-14">
          <div className="max-w-[640px]">
            <h1 id="o-h" className="display text-[clamp(48px,11vw,104px)] leading-[0.86] [font-stretch:78%]">
              {t('Tickets & offers')}
            </h1>
            <p className="mt-4 text-lg leading-relaxed md:text-xl">
              {t("Three parks, five tickets, and 10% off when you book online. Offers here are actually live.")}
            </p>
          </div>
          <SiteLink href="/book" className="inline-flex min-h-14 w-full items-center justify-center rounded-2xl bg-ink px-7 font-bold text-white sm:w-auto">
            {t(handover ? "Choose a ticket" : "Pick a date")}
          </SiteLink>
        </div>
      </section>

      <section id="tickets" aria-labelledby="m-h" className="wrap scroll-mt-32 pt-12 md:pt-16">
        <h2 id="m-h" className="h2 mb-2">
          {t("Prices at a glance")}
        </h2>
        <p className="mb-5 text-lg text-ink-2">{t("Tap a price to book that ticket.")}</p>
        {/* Table from tablet up; one card per ticket on phones. */}
        <div className="hidden overflow-hidden rounded-[22px] border-2 border-ink md:block">
          <table className="w-full border-collapse text-[17px]">
            <caption className="sr-only">{t("Ticket prices per person")}</caption>
            <thead>
              <tr className="bg-ink text-left text-white">
                <th scope="col" className="px-5 py-4">{t("Per person")}</th>
                <th scope="col" className="px-5 py-4">{t(hasOnline ? "At the gate" : "Standard")}</th>
                {hasOnline && (
                  <th scope="col" className="px-5 py-4">
                    {t("Online")} <span className="font-normal text-subtle">{t("· 10% off")}</span>
                  </th>
                )}
                {hasStudent && (
                  <th scope="col" className="px-5 py-4">
                    {t("Student")} <span className="font-normal text-subtle">{t("· college ID")}</span>
                  </th>
                )}
                {hasFunFest && (
                  <th scope="col" className="px-5 py-4">
                    {t("Fun Fest")} <span className="font-normal text-subtle">{t("· limited dates")}</span>
                  </th>
                )}
              </tr>
            </thead>
            <tbody>
              {tickets.map((tk) => (
                <tr key={tk.id} className={'border-t border-line ' + (tk.popular ? 'bg-yellow-soft' : '')}>
                  <th scope="row" className="px-5 py-4.5 text-left">
                    <strong className="block">{t(tk.name)}</strong>
                    <span className="text-sm font-normal text-muted">{t(tk.summary)}</span>
                  </th>
                  <td className="px-5 py-3.5">
                    {hasOnline ? <span className={tk.onlinePrice ? 'text-ink-2' : 'font-bold'}>{inr(tk.price)}</span> : <SiteLink href={bookHref(tk.id)} className={buy}>{inr(tk.price)}</SiteLink>}
                  </td>
                  {hasOnline && (
                    <td className="px-5 py-3.5">
                      <SiteLink href={bookHref(tk.id)} className={buy}>{inr(tk.onlinePrice ?? tk.price)}</SiteLink>
                    </td>
                  )}
                  {hasStudent && (
                    <td className="px-5 py-3.5 text-muted">
                      {tk.studentPrice ? <SiteLink href={bookHref(tk.id, 'student')} className={buy}>{inr(tk.studentPrice)}</SiteLink> : '—'}
                    </td>
                  )}
                  {hasFunFest && (
                    <td className="px-5 py-3.5 text-muted">
                      {tk.funFestPrice ? <SiteLink href={bookHref(tk.id, 'funFest')} className={buy}>{inr(tk.funFestPrice)}</SiteLink> : '—'}
                    </td>
                  )}
                </tr>
              ))}
              <tr className="border-t border-line">
                <th scope="row" className="px-5 py-4.5 text-left">
                  <strong className="block">{t("Little ones")}</strong>
                  <span className="text-sm font-normal text-muted">{t("Under 80 cm tall")}</span>
                </th>
                <td colSpan={1 + cols} className="px-5 py-4.5 font-bold text-dry">
                  {t("Free on every ticket")}
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className="grid gap-2.5 md:hidden">
          {tickets.map((tk) => (
            <div key={tk.id} className={'rounded-[18px] border p-4 ' + (tk.popular ? 'border-2 border-ink bg-yellow-soft' : 'border-line')}>
              <strong className="block text-lg">{t(tk.name)}</strong>
              <span className="text-sm text-muted">{t(tk.summary)}</span>
              <dl className={'mt-3 grid items-end gap-2 ' + (1 + cols >= 3 ? 'grid-cols-3' : 'grid-cols-2')}>
                {hasOnline && (
                  <div>
                    <dt className="mb-1 text-xs text-muted">{t('At the gate')}</dt>
                    <dd className={'flex min-h-11 items-center ' + (tk.onlinePrice ? 'text-ink-2' : 'font-bold')}>{inr(tk.price)}</dd>
                  </div>
                )}
                {(
                  [
                    [hasOnline ? 'Online' : 'Standard', tk.onlinePrice ?? tk.price, 'standard'],
                    ...(hasStudent ? [['Student', tk.studentPrice, 'student'] as const] : []),
                    ...(hasFunFest ? [['Fun Fest', tk.funFestPrice, 'funFest'] as const] : []),
                  ] as const
                ).map(([k, v, type]) => (
                  <div key={k}>
                    <dt className="mb-1 text-xs text-muted">{t(k)}</dt>
                    <dd className="font-bold">{v ? <SiteLink href={bookHref(tk.id, type)} className={buy + ' w-full justify-center px-2'}>{inr(v)}</SiteLink> : '—'}</dd>
                  </div>
                ))}
              </dl>
            </div>
          ))}
          <div className="rounded-[18px] border border-line p-4">
            <strong className="block text-lg">{t("Little ones")}</strong>
            <span className="text-sm text-muted">{t("Under 80 cm tall")}</span>
            <p className="mt-2 font-bold text-dry">{t("Free on every ticket")}</p>
          </div>
        </div>
        <HandoverNote className="mt-3 text-ink-2" />
        <p className="mt-4 flex items-center gap-2.5 rounded-2xl bg-dry-soft px-4 py-3.5 font-semibold text-dry-ink">
          <BadgeCheck size={20} aria-hidden="true" className="flex-none" />
          {t("Best price promise: you'll never find a Nicco ticket cheaper anywhere else.")}
        </p>
      </section>

      <OfferList offers={offers} />
      <section aria-label={t("What's on")} className="wrap pt-6 pb-16 md:pb-24">
        <SiteLink href="/whats-on" className="flex flex-wrap items-center justify-between gap-4 rounded-[24px] bg-coral p-6 text-white md:p-8">
          <span>
            <strong className="display block text-[32px] md:text-[44px]">{t('Planning around an occasion?')}</strong>
            <span className="text-lg text-white/90">{t('Winter Wonderland, Durga Puja, Summer Splash and weekend nights: see the calendar.')}</span>
          </span>
          <span className="inline-flex min-h-13 items-center rounded-2xl bg-yellow px-6 font-bold text-ink">{t("See what's on")} →</span>
        </SiteLink>
      </section>
      <PageSections slug="offers" lang={lang} />
    </>
  )
}
