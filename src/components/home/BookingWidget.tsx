'use client'

import { Disc3, ExternalLink, Snowflake, Ticket as TicketIcon, Users } from 'lucide-react'
import { useState } from 'react'
import type { Ticket } from '@/content/types'
import { useLang } from '@/i18n/LangProvider'
import { useSiteData } from '@/lib/site-data'
import { buyUrl } from '@/lib/booking/live'
import { inr } from '@/lib/format'
import { SiteLink } from '../ui/SiteLink'

const TABS = [
  { id: 'day', label: 'Day tickets', I: TicketIcon },
  { id: 'bowl', label: 'Super Bowl', I: Disc3 },
  { id: 'group', label: 'Groups', I: Users },
  { id: 'snow', label: 'Snow Park', I: Snowflake, soon: true },
] as const

/**
 * The booking box under the hero: pick a ticket → Buy. Buy opens that
 * ticket's page on tickets.niccoparks.com, where the date is chosen and paid.
 */
export function BookingWidget({ overlap = true }: { overlap?: boolean }) {
  const { tickets } = useSiteData().catalog
  const { t } = useLang()
  const [tab, setTab] = useState<(typeof TABS)[number]['id']>('day')
  const [prod, setProd] = useState<Ticket['id']>('pkg')
  const [joined, setJoined] = useState(false)
  const sel = tickets.find((x) => x.id === prod) ?? tickets[0]

  return (
    <section aria-label={t('Book your visit')} className={'relative px-4 md:px-6 ' + (overlap ? '-mt-14 md:-mt-24' : 'bg-yellow pb-2')}>
      <div className="mx-auto max-w-[1320px] overflow-hidden rounded-[24px] border-2 border-ink bg-white shadow-[0_30px_60px_-30px_rgba(16,20,24,0.55)] md:rounded-[28px]">
        <div role="tablist" aria-label={t('What would you like to book?')} className="grid grid-cols-4 border-b border-line bg-cream md:flex md:px-3">
          {TABS.map((x) => (
            <button
              key={x.id}
              type="button"
              role="tab"
              aria-selected={tab === x.id}
              onClick={() => setTab(x.id)}
              className={
                'relative flex min-h-16 min-w-0 flex-col items-center justify-center gap-1 border-b-4 px-1 text-center text-[12px] leading-tight sm:text-[13px] md:min-h-15 md:flex-row md:gap-2 md:px-5 md:text-base ' +
                (tab === x.id ? 'border-yellow bg-white font-bold text-ink' : 'border-transparent font-semibold text-muted hover:text-ink')
              }
            >
              <x.I size={18} aria-hidden="true" className={tab === x.id ? 'text-ink' : ''} />
              <span className="max-w-full">{t(x.label)}</span>
              {'soon' in x && <span className="rounded-full bg-snow-soft px-1.5 py-0.5 text-xs leading-none text-snow-ink md:px-2">{t('Soon')}</span>}
            </button>
          ))}
        </div>

        {tab === 'day' && (
          <div role="tabpanel">
            {/* Pick a ticket, then Buy opens that ticket's page on the official ticketing site. No dates here. */}
            <div className="grid gap-4 p-4 md:p-6 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end lg:gap-8">
              <fieldset className="min-w-0">
                <legend className="mb-2 text-sm font-bold text-muted">{t('Ticket')}</legend>
                <div className="grid grid-cols-2 gap-1.5 pt-2 sm:grid-cols-3">
                  {tickets.map((x) => {
                    const on = x.id === sel?.id
                    return (
                      <button
                        key={x.id}
                        type="button"
                        aria-pressed={on}
                        onClick={() => setProd(x.id)}
                        className={
                          'relative flex min-h-16 flex-col items-start justify-center gap-0.5 rounded-2xl px-3 py-2 text-left ' +
                          (on ? 'border-2 border-ink bg-yellow-soft' : 'border border-line-2 bg-white hover:border-ink')
                        }
                      >
                        <strong className="text-sm leading-tight [overflow-wrap:anywhere]">{t(x.shortName)}</strong>
                        <span className={'text-[13px] ' + (on ? '' : 'text-muted')}>
                          {inr(x.price)}
                          {x.wasPrice && x.wasPrice > x.price && <s className="ml-1.5 text-muted">{inr(x.wasPrice)}</s>}
                        </span>
                        {x.popular && (
                          <span className="absolute -top-2.5 right-2 rounded-full bg-yellow px-2 py-0.5 text-xs leading-tight font-bold whitespace-nowrap">{t('Most popular')}</span>
                        )}
                      </button>
                    )
                  })}
                </div>
              </fieldset>

              <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-end lg:flex-col lg:items-stretch">
                <div className="flex items-baseline justify-between gap-3 md:block md:text-right lg:text-left">
                  <div className="text-[13px] text-muted">{t('Per person, taxes included')}</div>
                  <div className="font-display text-[30px] leading-none font-extrabold md:text-[34px]">{inr(sel?.price ?? 0)}</div>
                </div>
                <a
                  href={buyUrl(sel)}
                  className="inline-flex min-h-14 items-center justify-center gap-2 rounded-2xl bg-yellow px-7 text-[17px] font-bold whitespace-nowrap text-ink transition hover:brightness-95"
                >
                  {t('Buy tickets')}
                  <ExternalLink size={16} aria-hidden="true" />
                </a>
              </div>
            </div>
            <p className="flex flex-wrap gap-x-5 gap-y-1.5 border-t border-dashed border-line px-4 py-3 text-[13px] text-muted md:px-6 md:text-sm">
              <span>{t('You pick the date and pay on tickets.niccoparks.com')}</span>
              <span>{t('No same-day booking')}</span>
              <span>{t('Non-refundable')}</span>
              <span className="font-semibold text-dry">{t('Best price only on niccoparks.com')}</span>
            </p>
          </div>
        )}

        {tab === 'bowl' && (
          <div role="tabpanel" className="flex flex-wrap items-center justify-between gap-5 p-4 md:p-6">
            <div className="flex flex-wrap gap-2">
              {['Entry ₹100', 'Bowling ₹250 a game', 'Pool ₹150 / 20 min', 'Air hockey ₹60'].map((x) => (
                <span key={x} className="rounded-2xl bg-bowl-soft px-4 py-3 font-bold text-bowl-ink">
                  {t(x)}
                </span>
              ))}
            </div>
            <div className="flex w-full flex-wrap items-center gap-3 md:w-auto">
              <span className="text-muted">{t('Open 1–9 PM weekdays, till 10 PM weekends')}</span>
              <SiteLink href="/worlds/super-bowl#lane" className="inline-flex min-h-14 w-full items-center justify-center rounded-2xl bg-bowl px-7 font-bold text-white sm:w-auto">
                {t('Book a lane')}
              </SiteLink>
            </div>
          </div>
        )}

        {tab === 'group' && (
          <div role="tabpanel" className="flex flex-wrap items-center justify-between gap-5 p-4 md:p-6">
            <p className="max-w-[720px] text-lg">
              <strong>{t('Schools, offices, birthdays, weddings.')}</strong> {t('Venues for 50 to 5,000 guests, with food, decor and the whole park on tap.')}
            </p>
            <SiteLink href="/groups" className="inline-flex min-h-14 w-full items-center justify-center rounded-2xl bg-ink px-7 font-bold text-white sm:w-auto">
              {t('Plan a group day')}
            </SiteLink>
          </div>
        )}

        {tab === 'snow' && (
          <div role="tabpanel" className="flex flex-wrap items-center justify-between gap-5 bg-[#F2F8FF] p-4 md:p-6">
            <p className="max-w-[620px] text-lg">
              <strong>{t('Snow in Kolkata, all year round.')}</strong> {t('Join the waitlist and get first access to early-bird tickets when Snow Park opens.')}
            </p>
            {joined ? (
              <p role="status" className="font-bold text-snow">
                {t("You're on the list. We'll WhatsApp you first.")}
              </p>
            ) : (
              <form
                aria-label={t('Snow Park waitlist')}
                className="flex w-full flex-wrap gap-2 sm:w-auto"
                onSubmit={(e) => {
                  e.preventDefault()
                  setJoined(true)
                }}
              >
                <label htmlFor="snow-m" className="sr-only">
                  {t('Mobile number')}
                </label>
                <input id="snow-m" type="tel" inputMode="numeric" placeholder={t('Mobile number')} className="h-14 min-w-0 flex-1 rounded-2xl border border-[#B9CCE6] bg-white px-4 sm:w-60 sm:flex-none" />
                <button className="min-h-14 flex-1 rounded-2xl bg-snow px-6 font-bold text-white sm:flex-none">{t('Notify me')}</button>
              </form>
            )}
          </div>
        )}
      </div>
    </section>
  )
}
