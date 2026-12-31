import { media } from './media'
import type { Extra, Ticket } from './types'

/**
 * Prices as sold on tickets.niccoparks.com from 13 December 2026.
 * `price` is the gate price; `onlinePrice` is what the ticket site charges
 * (10% off online, the "Winter Masti" offer).
 *
 * `links.standard` is the ticket's own page on the ticket site. All five
 * tickets have one; a ticket without one would open the ticket site's home page.
 */
export const tickets: Ticket[] = [
  {
    id: 'dry',
    name: 'Dry Park',
    shortName: 'Dry Park',
    price: 700,
    onlinePrice: 630,
    summary: 'Entry + the Dry Park rides',
    description: 'Entry to the amusement park and its rides and attractions, from the Cyclone and the Skyloop to the Toy Train.',
    includes: ['Entry + the Dry Park rides and attractions', 'Cyclone, Skyloop and Sky Diver included'],
    excludes: ['Water Park and Snow Park', 'Bull Ride, Game Zone and Fun Games'],
    links: { standard: 'https://tickets.niccoparks.com/product/dry-park/' },
  },
  {
    id: 'water',
    name: 'Water Park',
    shortName: 'Water Park',
    price: 700,
    onlinePrice: 630,
    summary: 'Wet-O-Wild: slides and pools',
    description: 'Entry to the Wet-O-Wild Water Park, its slides and pools.',
    includes: ['Entry to Wet-O-Wild Water Park', 'The slides, the wave pool and the splash zones'],
    excludes: ['Dry Park rides and Snow Park', 'Lockers, towels and swimwear'],
    links: { standard: 'https://tickets.niccoparks.com/product/wet-park/' },
  },
  {
    id: 'snow',
    name: 'Snow Park',
    shortName: 'Snow Park',
    price: 600,
    onlinePrice: 540,
    summary: 'A 45-minute session in the snow',
    description: 'A 45-minute session in the Snow Park, Kolkata’s indoor snow park.',
    includes: ['One 45-minute Snow Park session'],
    excludes: ['Dry Park rides and Water Park'],
    links: { standard: 'https://tickets.niccoparks.com/product/snow-park/' },
  },
  {
    id: 'two',
    name: 'Any Two Parks Combo',
    shortName: 'Any 2 Parks',
    price: 1200,
    onlinePrice: 1080,
    popular: true,
    choose: 2,
    summary: 'Any two of Dry Park, Water Park and Snow Park',
    description: 'Choose any two of the Dry Park, Water Park and Snow Park. Saves up to ₹200 on single-park tickets.',
    includes: ['Any two parks', 'Saves up to ₹200 on single-park tickets'],
    excludes: ['Bull Ride, Game Zone and Fun Games'],
    links: { standard: 'https://tickets.niccoparks.com/product/any-two-parks/' },
  },
  {
    id: 'three',
    name: 'Three Parks Combo',
    shortName: 'All 3 Parks',
    price: 1600,
    onlinePrice: 1440,
    summary: 'Dry Park + Water Park + Snow Park',
    description: 'All three parks: Dry Park, Water Park and Snow Park. Saves ₹400 on single-park tickets.',
    includes: ['Dry Park rides', 'Wet-O-Wild Water Park', 'A Snow Park session'],
    excludes: ['Bull Ride, Game Zone and Fun Games'],
    links: { standard: 'https://tickets.niccoparks.com/product/all-three-parks/' },
  },
]

export const extras: Extra[] = [
  {
    id: 'bowl',
    name: 'Super Bowl: entry + 1 game',
    note: 'Pick a lane time after adding. Booked in the same cart.',
    price: 350,
    image: media('bowl15', 'Neon-lit bowling lanes'),
    needsLaneSlot: true,
  },
  {
    id: 'pool',
    name: 'Pool table, 20 minutes',
    note: 'For two players, at Super Bowl.',
    price: 150,
    image: media('bowl3', 'Pool tables at Super Bowl'),
  },
  {
    id: 'meal',
    name: 'Chinese combo meal',
    note: 'Veg or non-veg, at the food court.',
    price: 250,
    image: media('event2', 'Evening lawn at the park'),
  },
]

export const bowlRates = [
  { item: 'Entry', price: '₹100' },
  { item: 'Bowling, one game', price: '₹250' },
  { item: 'Pool table, 20 min for two', price: '₹150' },
  { item: 'Air hockey, one game', price: '₹60 · two for ₹150' },
  { item: 'Coin-operated games, per coin', price: '₹80' },
]

export const laneTimes = ['1:00 PM', '2:00 PM', '3:00 PM', '4:00 PM', '5:00 PM', '6:00 PM', '7:00 PM', '8:00 PM']

export const MIN_PRICE = 540
