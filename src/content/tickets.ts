import { media } from './media'
import type { Extra, Ticket } from './types'

/**
 * The six tickets sold on the official ticketing site, tickets.niccoparks.com
 * (the source of truth). Names, prices and inclusions match it. Every Buy
 * button opens `bookingUrl`, the ticket's own product page there.
 */
const LIVE = 'https://tickets.niccoparks.com/product/'
const DRY_EXCLUDES = ['Wet-O-Wild water park', 'Game Zone, Fun Games, Bull Ride, food, lockers, towels and swimwear are paid inside', 'Super Bowl is separate']
const PKG_EXCLUDES = ['Game Zone, Fun Games, Bull Ride, food, lockers, towels and swimwear are paid inside', 'Super Bowl is separate']

export const tickets: Ticket[] = [
  {
    id: 'dry',
    name: 'Fast Track Entry + Dry Park All Rides',
    shortName: 'Dry Park',
    price: 500,
    summary: 'Entry + 29 rides, with Fast Track',
    description:
      'Park entry and 29 rides and attractions. Fast Track at the park entry, Sky Loop, Sky Diver, Striking Car, Cable Car and River Cave. Wet-O-Wild is not included.',
    includes: ['Park entry + 29 rides and attractions', 'Fast Track: park entry, Sky Loop, Sky Diver, Striking Car, Cable Car, River Cave'],
    excludes: DRY_EXCLUDES,
    fastTrack: 'Fast Track: park entry, Sky Loop, Sky Diver, Striking Car, Cable Car, River Cave',
    bookingUrl: `${LIVE}fast-track-entry-dry-park-all-rides/`,
  },
  {
    id: 'pkg',
    name: 'Fast Track Parks Package',
    shortName: 'Parks Package',
    price: 1300,
    popular: true,
    summary: 'Entry + 30 rides + Wet-O-Wild, with Fast Track',
    description:
      'Park entry, 30 rides and attractions, and Wet-O-Wild water park. Fast Track at the park entry, Sky Loop, Sky Diver, Striking Car, Cable Car and River Cave. Last entry on this package is 5:00 PM.',
    includes: [
      'Park entry + 30 rides and attractions',
      'Wet-O-Wild water park',
      'Fast Track: park entry, Sky Loop, Sky Diver, Striking Car, Cable Car, River Cave',
      'Last entry 5:00 PM',
    ],
    excludes: PKG_EXCLUDES,
    fastTrack: 'Fast Track: park entry, Sky Loop, Sky Diver, Striking Car, Cable Car, River Cave',
    bookingUrl: `${LIVE}fast-track-parks-package/`,
  },
  {
    id: 'ff-dry',
    name: 'FUN FEST Entry + Dry Park All Rides',
    shortName: 'Fun Fest Dry Park',
    price: 425,
    wasPrice: 500,
    offer: 'Fun Fest 15% off',
    summary: 'Entry + 29 rides, Fun Fest price',
    description: 'Park entry and 29 rides and attractions at the Fun Fest price. Wet-O-Wild is not included.',
    includes: ['Park entry + 29 rides and attractions'],
    excludes: DRY_EXCLUDES,
    bookingUrl: `${LIVE}fun-fest-entry-dry-park-all-rides/`,
  },
  {
    id: 'ff-pkg',
    name: 'FUN FEST Parks Package',
    shortName: 'Fun Fest Parks Package',
    price: 1105,
    wasPrice: 1300,
    offer: 'Fun Fest 15% off',
    summary: 'Entry + 30 rides + Wet-O-Wild, Fun Fest price',
    description: 'Park entry, 30 rides and attractions, and Wet-O-Wild water park at the Fun Fest price. Last entry on this package is 5:00 PM.',
    includes: ['Park entry + 30 rides and attractions', 'Wet-O-Wild water park', 'Last entry 5:00 PM'],
    excludes: PKG_EXCLUDES,
    bookingUrl: `${LIVE}fun-fest-parks-package/`,
  },
  {
    id: 'st-dry',
    name: 'Student Offer Entry + Dry Park All Rides',
    shortName: 'Student Dry Park',
    price: 400,
    wasPrice: 500,
    offer: 'Students 20% off',
    summary: 'Entry + 29 rides, student price',
    description: 'Park entry and 29 rides and attractions at the student price. Bring your student ID card and show it at the ticket counter. Wet-O-Wild is not included.',
    includes: ['Park entry + 29 rides and attractions', 'Show your student ID card at the ticket counter'],
    excludes: DRY_EXCLUDES,
    bookingUrl: `${LIVE}student-offer-entry-only/`,
  },
  {
    id: 'st-pkg',
    name: 'Student Offer Parks Package',
    shortName: 'Student Parks Package',
    price: 1040,
    wasPrice: 1300,
    offer: 'Students 20% off',
    summary: 'Entry + 30 rides + Wet-O-Wild, student price',
    description:
      'Park entry, 30 rides and attractions, and Wet-O-Wild water park at the student price. Bring your student ID card and show it at the ticket counter. Last entry on this package is 5:00 PM.',
    includes: ['Park entry + 30 rides and attractions', 'Wet-O-Wild water park', 'Show your student ID card at the ticket counter'],
    excludes: PKG_EXCLUDES,
    bookingUrl: `${LIVE}student-offer-parks-package/`,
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
