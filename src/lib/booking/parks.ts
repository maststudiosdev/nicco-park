import type { Ticket } from '@/content/types'
import type { Cart } from './types'

/** The parks a combo ticket can be made of ("Any Two Parks Combo"). */
export const PARKS = [
  { id: 'dry', name: 'Dry Park' },
  { id: 'water', name: 'Water Park' },
  { id: 'snow', name: 'Snow Park' },
] as const

export type ParkId = (typeof PARKS)[number]['id']

const IDS = PARKS.map((p) => p.id) as readonly string[]

/** The guest's park choice for a "choose N" ticket, always valid and exactly N long. */
export function chosenParks(cart: Pick<Cart, 'parks'>, ticket: Pick<Ticket, 'choose'> | undefined): ParkId[] {
  const n = Math.min(ticket?.choose ?? 0, PARKS.length)
  if (n <= 0) return []
  const picked = [...new Set((cart.parks ?? []).filter((p) => IDS.includes(p)))] as ParkId[]
  for (const p of PARKS) if (picked.length < n && !picked.includes(p.id)) picked.push(p.id)
  return PARKS.map((p) => p.id).filter((id) => picked.slice(0, n).includes(id))
}

/** Tap a park in the picker: adds it, dropping the earliest pick once N are chosen. */
export function togglePark(current: ParkId[], id: ParkId, n: number): ParkId[] {
  if (current.includes(id)) return current
  return [...current, id].slice(-n)
}
