'use client'

import { Ticket as TicketIcon } from 'lucide-react'
import { useLang } from '@/i18n/LangProvider'
import { bookHref, parseBookHref, priceFor } from '@/lib/booking/handover'
import { inr } from '@/lib/format'
import { useSiteData } from '@/lib/site-data'
import { SiteLink } from '../ui/SiteLink'

/**
 * The buy button for an offer or banner.
 *
 * While booking is handed over to the ticketing site, an offer link that
 * names a price type but no ticket ("/book?student=1") can't go to one
 * product page, so it becomes one button per ticket at that price
 * ("Dry Park · ₹400", "Parks Package · ₹1,040"), each opening its own page.
 * Any other link stays a single button.
 */
export function BuyButtons({ href, label, className, track }: { href: string; label: string; className: string; track?: string }) {
  const { t } = useLang()
  const { catalog, ticketing } = useSiteData()
  const book = parseBookHref(href)
  const split = ticketing.mode === 'linkout' && book && !book.ticket && book.type !== 'standard'
  const tickets = split ? catalog.tickets.filter((tk) => priceFor(tk, book.type)) : []
  if (!tickets.length)
    return (
      <SiteLink href={href} data-track={track} className={className}>
        <TicketIcon size={18} aria-hidden="true" className="flex-none" />
        {t(label)}
      </SiteLink>
    )
  return (
    <>
      {tickets.map((tk) => (
        <SiteLink key={tk.id} href={bookHref(tk.id, book!.type)} data-track={track} className={className}>
          <TicketIcon size={18} aria-hidden="true" className="flex-none" />
          <span>
            {t(tk.shortName)} · {inr(priceFor(tk, book!.type)!)}
          </span>
        </SiteLink>
      ))}
    </>
  )
}

/** One line telling the visitor where the button takes them. Shown only while booking is handed over. */
export function HandoverNote({ className = '' }: { className?: string }) {
  const { lang, t } = useLang()
  const { ticketing } = useSiteData()
  if (ticketing.mode !== 'linkout') return null
  let host = 'tickets.niccoparks.com'
  try {
    host = new URL(ticketing.bookingUrl).host
  } catch {}
  return (
    <p className={className}>
      {t(lang === 'en' ? 'You’ll pick your date and pay on {site}.' : 'You’ll pick your date and pay on {site}, in English.', { site: host })}
    </p>
  )
}
