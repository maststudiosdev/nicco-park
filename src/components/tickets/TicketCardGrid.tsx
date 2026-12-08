'use client'

import { Check, ExternalLink, X } from 'lucide-react'
import type { Ticket } from '@/content/types'
import { useLang } from '@/i18n/LangProvider'
import { buyUrl } from '@/lib/booking/live'
import { inr } from '@/lib/format'

const BAND: Record<string, string> = {
  dry: 'bg-dry text-white',
  pkg: 'bg-ink text-yellow',
  'ff-dry': 'bg-coral text-white',
  'ff-pkg': 'bg-coral text-white',
  'st-dry': 'bg-wet text-white',
  'st-pkg': 'bg-wet text-white',
}

/**
 * The ticket cards, matching the six tickets on tickets.niccoparks.com.
 * Each Buy button opens that ticket's own page on the official ticketing
 * site (same tab), so there is no date picker or checkout here.
 */
export function TicketCardGrid({ tickets, headingLevel = 3 }: { tickets: Ticket[]; headingLevel?: 2 | 3 }) {
  const { t } = useLang()
  const H = headingLevel === 2 ? 'h2' : 'h3'
  return (
    // Phones and tablets swipe; three columns once there is room for the big prices (two rows of three).
    <div className="rail -mx-4 px-4 pt-3 md:[grid-auto-columns:46%] lg:mx-0 lg:grid lg:grid-flow-row lg:grid-cols-3 lg:gap-5 lg:overflow-visible lg:px-0">
      {tickets.map((x) => (
        <article
          key={x.id}
          className={'relative flex flex-col overflow-hidden rounded-[24px] border-2 border-ink text-ink ' + (x.popular ? 'bg-yellow shadow-[8px_8px_0_0_var(--ink)]' : 'bg-white')}
        >
          <div className={`flex min-h-16 items-center justify-between gap-2 px-6 py-3 ${BAND[x.id] ?? 'bg-ink text-white'}`}>
            <H className="text-lg leading-tight font-bold [overflow-wrap:anywhere]">{t(x.name)}</H>
            {x.popular && <span className="flex-none rounded-full bg-yellow px-2.5 py-0.5 text-xs font-bold whitespace-nowrap text-ink">{t('Most popular')}</span>}
          </div>
          <div className="flex flex-1 flex-col gap-3 p-6">
            <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
              <p className="display text-[52px] leading-none md:text-[60px]">{inr(x.price)}</p>
              {x.wasPrice && x.wasPrice > x.price && (
                <s className="text-lg font-semibold text-ink-2">
                  <span className="sr-only">{t('Was')} </span>
                  {inr(x.wasPrice)}
                </s>
              )}
            </div>
            {x.offer && <span className="self-start rounded-full bg-ink px-3 py-1 text-sm font-bold text-white">{t(x.offer)}</span>}
            {/* The perforation: notches sit on the dashed line, wherever it falls. */}
            <div className={'relative border-t-2 border-dashed pt-4 ' + (x.popular ? 'border-ink' : 'border-[#C9CFD6]')}>
              <span aria-hidden="true" className="ticket-notch -top-3.5 -left-[38px] border-r-2 border-ink" />
              <span aria-hidden="true" className="ticket-notch -top-3.5 -right-[38px] border-l-2 border-ink" />
              <ul className="flex flex-col gap-2">
                {x.includes.map((inc) => (
                  <li key={inc} className="flex gap-2 leading-snug">
                    <Check size={18} strokeWidth={2.8} aria-hidden="true" className={'mt-0.5 flex-none ' + (x.popular ? 'text-ink' : 'text-dry')} />
                    {t(inc)}
                  </li>
                ))}
                {x.excludes.slice(0, 1).map((exc) => (
                  <li key={exc} className="flex gap-2 leading-snug text-ink-2">
                    <X size={18} strokeWidth={2.8} aria-hidden="true" className="mt-0.5 flex-none" />
                    {t('Not included: {item}', { item: t(exc) })}
                  </li>
                ))}
              </ul>
            </div>
            <a
              href={buyUrl(x)}
              className={'mt-auto flex min-h-14 items-center justify-center gap-2 rounded-2xl px-4 text-center leading-tight font-bold transition ' + (x.popular ? 'bg-ink text-white hover:bg-black' : 'bg-yellow text-ink hover:brightness-95')}
            >
              {t('Buy {name}', { name: t(x.shortName) })}
              <ExternalLink size={16} aria-hidden="true" className="flex-none" />
            </a>
          </div>
        </article>
      ))}
    </div>
  )
}
