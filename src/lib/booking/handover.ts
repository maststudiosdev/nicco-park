import type { Ticket } from '@/content/types'

/**
 * Hand-over to the official ticketing site (CMS → Integrations → Ticketing,
 * "Send visitors to the existing booking site").
 *
 * In that mode the website no longer sells: every internal "/book…" link is
 * turned into the matching product page on the ticketing site, where the
 * visitor picks the date and number of visitors and pays. Links without a
 * ticket go to the ticket chooser on Tickets & offers.
 */
export type PriceType = 'standard' | 'student' | 'funFest'
export type Ticketing = { mode: 'demo' | 'linkout' | 'semnox'; bookingUrl: string }

/** Where the ticket chooser lives on this site. */
export const CHOOSER = '/offers#tickets'

/** Internal booking link for a ticket at a price type. Works in every mode. */
export function bookHref(ticket?: string, type: PriceType = 'standard') {
  const q = [ticket ? `ticket=${ticket}` : '', type === 'student' ? 'student=1' : type === 'funFest' ? 'offer=funfest' : ''].filter(Boolean).join('&')
  return q ? `/book?${q}` : '/book'
}

/** Reads an internal booking link: `/book?ticket=pkg&student=1` → { ticket: 'pkg', type: 'student' }. */
export function parseBookHref(href: string): { ticket?: string; type: PriceType } | null {
  const [path, rest = ''] = href.split('#')[0].split('?')
  if (path !== '/book' && path !== '/book/pay') return null
  const q = new URLSearchParams(rest)
  const offer = (q.get('offer') ?? '').toLowerCase()
  const type: PriceType = q.get('student') === '1' || offer === 'student' ? 'student' : offer === 'funfest' || offer === 'fun-fest' ? 'funFest' : 'standard'
  return { ticket: q.get('ticket') ?? undefined, type }
}

/** The price a ticket sells at online for a price type, if it has one. */
export function priceFor(tk: Ticket, type: PriceType) {
  return type === 'student' ? tk.studentPrice : type === 'funFest' ? tk.funFestPrice : (tk.onlinePrice ?? tk.price)
}

/** The ticketing-site page for a ticket, or null when the link should stay on this site. */
export function productUrl(tickets: Ticket[], ticketing: Ticketing | undefined, ticket: string | undefined, type: PriceType): string | null {
  if (ticketing?.mode !== 'linkout' || !ticket) return null
  const tk = tickets.find((x) => x.id === ticket)
  if (!tk) return null
  const url = tk.links?.[type] || tk.links?.standard || ticketing.bookingUrl
  return /^https:\/\//.test(url) ? url : null
}

/**
 * Where an internal link really goes. Returns `external` for a product page
 * on the ticketing site, otherwise the (possibly rewritten) internal path.
 */
export function resolveHref(href: string, tickets: Ticket[], ticketing: Ticketing | undefined): { href: string; external?: { ticket: string; type: PriceType } } {
  if (ticketing?.mode !== 'linkout') return { href }
  const book = parseBookHref(href)
  if (!book) return { href }
  const url = productUrl(tickets, ticketing, book.ticket, book.type)
  if (url && book.ticket) return { href: url, external: { ticket: book.ticket, type: book.type } }
  return { href: CHOOSER }
}

const AD_KEYS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term', 'utm_id', 'gclid', 'gbraid', 'wbraid', 'fbclid', 'msclkid']

/**
 * Adds campaign tags to a ticketing-site link at click time, so the sale can
 * be credited there: the visitor's own ad tags when they arrived with some,
 * otherwise "came from the website".
 */
export function withCampaign(url: string, ad: Record<string, string> | undefined, content: string) {
  try {
    const u = new URL(url)
    const tags = Object.entries(ad ?? {}).filter(([k, v]) => AD_KEYS.includes(k) && v)
    if (tags.length) for (const [k, v] of tags) u.searchParams.set(k, v)
    else {
      u.searchParams.set('utm_source', 'niccoparks.com')
      u.searchParams.set('utm_medium', 'referral')
      u.searchParams.set('utm_campaign', 'website')
    }
    if (!u.searchParams.has('utm_content')) u.searchParams.set('utm_content', content)
    return u.toString()
  } catch {
    return url
  }
}
