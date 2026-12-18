import type { Extra, Ticket } from '@/content/types'
import { inr } from '@/lib/format'
import { PARKS, chosenParks } from './parks'
import type { Cart } from './types'

/** What the cart prices against. Comes from the CMS (tickets, add-ons, lane times). */
export type Catalog = { tickets: Ticket[]; extras: Extra[]; laneTimes: string[] }

export const defaultCart: Cart = {
  date: null,
  ticket: 'dry',
  parks: ['dry', 'water'],
  guests: 1,
  littleOnes: 0,
  student: false,
  extras: { bowl: 0, pool: 0, meal: 0 },
  laneSlot: 5,
}

export function ticketOf(cart: Cart, catalog: Catalog) {
  return catalog.tickets.find((t) => t.id === cart.ticket) ?? catalog.tickets[0]
}

export function unitPrice(cart: Cart, catalog: Catalog) {
  const t = ticketOf(cart, catalog)
  return cart.student && t.studentPrice ? t.studentPrice : (t.onlinePrice ?? t.price)
}

export function priceCart(cart: Cart, catalog: Catalog) {
  const t = ticketOf(cart, catalog)
  const unit = unitPrice(cart, catalog)
  const ticketsTotal = unit * cart.guests
  const fullTicketsTotal = t.price * cart.guests
  const lines = catalog.extras
    .filter((e) => (cart.extras[e.id] ?? 0) > 0)
    .map((e) => ({
      id: e.id,
      name: e.name,
      time: e.needsLaneSlot ? catalog.laneTimes[cart.laneSlot] : undefined,
      qty: cart.extras[e.id],
      amount: e.price * cart.extras[e.id],
    }))
  const extrasTotal = lines.reduce((a, l) => a + l.amount, 0)
  const parks = chosenParks(cart, t)
  return {
    ticket: t,
    /** For "choose N" combos: the parks picked, as ids and English names (translate with t()). */
    parks,
    parkNames: parks.map((id) => PARKS.find((p) => p.id === id)!.name),
    unit,
    ticketsTotal,
    fullTicketsTotal,
    saving: fullTicketsTotal - ticketsTotal,
    lines,
    extrasTotal,
    total: ticketsTotal + extrasTotal,
    totalLabel: inr(ticketsTotal + extrasTotal),
  }
}

/** "Any Two Parks Combo (Dry Park + Water Park)" — the ticket name with the parks picked, translated. */
export function ticketLabel(priced: Pick<ReturnType<typeof priceCart>, 'ticket' | 'parkNames'>, t: (s: string) => string) {
  const name = t(priced.ticket.name)
  return priced.parkNames.length ? `${name} (${priced.parkNames.map((p) => t(p)).join(' + ')})` : name
}
