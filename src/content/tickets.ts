import { media } from './media'
import type { Extra, Ticket } from './types'

export const tickets: Ticket[] = [
  {
    id: 'dry',
    name: 'Entry + Dry Park All Rides',
    shortName: 'Dry Park',
    price: 500,
    studentPrice: 400,
    funFestPrice: 425,
    summary: 'Entry + 29 Dry Park rides',
    description:
      'Fast Track entry plus 29 rides and attractions, from the Cyclone and the Skyloop to the Toy Train. Wet-O-Wild is not included.',
    includes: ['Entry + 29 rides and attractions', 'Cyclone, Skyloop, Sky Diver and Shoot the Bhoot included', 'Fast Track entry'],
    excludes: ['Wet-O-Wild Water Park', 'Bull Ride, Game Zone and Fun Games'],
    fastTrack: 'Fast Track entry',
    links: {
      standard: 'https://tickets.niccoparks.com/product/fast-track-entry-dry-park-all-rides/',
      student: 'https://tickets.niccoparks.com/product/student-offer-entry-only/',
      funFest: 'https://tickets.niccoparks.com/product/fun-fest-entry-dry-park-all-rides/',
    },
  },
  {
    id: 'pkg',
    name: 'Parks Package',
    shortName: 'Parks Package',
    price: 1300,
    studentPrice: 1040,
    funFestPrice: 1105,
    popular: true,
    summary: 'Dry Park rides + Wet-O-Wild',
    description:
      'Fast Track entry, the Dry Park rides and Wet-O-Wild Water Park with its rides. Last entry with the Parks Package is 5 PM.',
    includes: ['Entry + the Dry Park rides', 'Wet-O-Wild Water Park and its rides', 'Fast Track entry'],
    excludes: ['Bull Ride, Game Zone and Fun Games', 'Super Bowl, food, lockers, towels and swimwear'],
    fastTrack: 'Fast Track entry',
    links: {
      standard: 'https://tickets.niccoparks.com/product/fast-track-parks-package/',
      student: 'https://tickets.niccoparks.com/product/student-offer-parks-package/',
      funFest: 'https://tickets.niccoparks.com/product/fun-fest-parks-package/',
    },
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

export const MIN_PRICE = 400
