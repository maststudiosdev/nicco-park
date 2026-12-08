import type { Ticket } from '@/content/types'

/**
 * Tickets are sold on the official site, tickets.niccoparks.com. Every buy
 * link on this site opens the ticket's product page there; this site has no
 * date picker or checkout for them.
 */
export const LIVE_TICKETS_HOME = 'https://tickets.niccoparks.com/'

/** Where a ticket's Buy button goes: its live product page, or the live shop. */
export const buyUrl = (tk: Pick<Ticket, 'bookingUrl'> | undefined) => tk?.bookingUrl || LIVE_TICKETS_HOME

/**
 * Resolve an old deep link (`/book?ticket=pkg&student=1`) to one of the
 * live tickets: student=1 turns dry / pkg into the student offer.
 */
export function ticketFromLink(tickets: Ticket[], id: string | null, student: boolean) {
  if (!id) return undefined
  const want = student && !id.startsWith('st-') ? `st-${id}` : id
  return tickets.find((x) => x.id === want) ?? tickets.find((x) => x.id === id)
}
