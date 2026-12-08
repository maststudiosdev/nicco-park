'use client'

import { useSearchParams } from 'next/navigation'
import { useEffect } from 'react'
import { useLang } from '@/i18n/LangProvider'
import { buyUrl, ticketFromLink } from '@/lib/booking/live'
import { useSiteData } from '@/lib/site-data'
import { TicketCardGrid } from '../tickets/TicketCardGrid'

/**
 * /book. Tickets are bought on tickets.niccoparks.com, so there is no date
 * picker or checkout here. A link that names a ticket (`/book?ticket=pkg`,
 * from offers, plans and older pages) goes straight to that ticket's page
 * there; plain /book shows the six tickets to choose from.
 */
export function LiveTickets() {
  const { tickets } = useSiteData().catalog
  const params = useSearchParams()
  const { t } = useLang()
  const target = ticketFromLink(tickets, params.get('ticket'), params.get('student') === '1')

  useEffect(() => {
    if (target) window.location.replace(buyUrl(target))
  }, [target])

  // Student links without a ticket show the student offers first.
  const shown = params.get('student') === '1' ? [...tickets].sort((a, b) => Number(b.id.startsWith('st-')) - Number(a.id.startsWith('st-'))) : tickets

  return (
    <div className="bg-cream">
      <div className="wrap pt-10 pb-14 md:pt-14 md:pb-20">
        <h1 className="display text-[40px] leading-none [overflow-wrap:anywhere] md:text-[56px]">{t('Buy tickets')}</h1>
        <p className="mt-3 max-w-[640px] text-lg text-ink-2">
          {target ? t('Taking you to the official ticketing site…') : t('Pick your ticket. You choose the date and pay on the official Nicco Park ticketing site.')}
        </p>
        <p className="mt-2 max-w-[640px] text-[15px] text-ink-2">{t('Book by the day before: same-day booking is not accepted. Tickets are non-refundable and prices include GST.')}</p>
        <div className="mt-8">
          <TicketCardGrid tickets={shown} headingLevel={2} />
        </div>
      </div>
    </div>
  )
}
