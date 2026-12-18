import { media } from './media'
import type { Crew, Faq, FoodOutlet, Moment, Occasion, Offer, ParkEvent, Route, Tip, Venue } from './types'

export const offers: Offer[] = [
  { tag: 'Everyone', category: 'season', name: 'Winter Masti', deal: '10% off online', terms: 'Book online and get 10% off every park ticket and combo: Dry Park or Water Park ₹630, Snow Park ₹540, any two parks ₹1,080, all three ₹1,440.', status: 'Live', theme: 'yellow', cta: { label: 'Book at the online price', href: '/book' } },
  { tag: 'Combos', category: 'families', name: 'More parks, more savings', deal: 'Save up to ₹400', terms: 'The Any Two Parks Combo saves up to ₹200 and the Three Parks Combo saves ₹400 on single-park tickets.', status: 'Live', theme: 'dry', cta: { label: 'Book all three parks', href: '/book?ticket=three' } },
  { tag: 'Families', category: 'families', name: 'Little ones go free', deal: 'Under 80 cm: free', terms: 'On every ticket, every day. No ticket needed, we measure at the gate. Children must be with an adult.', status: 'Always', theme: 'mint', cta: { label: 'Book a family day', href: '/book' } },
  { tag: 'Seasonal', category: 'season', name: 'Summer offer', deal: 'Returns in April', terms: 'Beat the heat at Wet-O-Wild. Join the WhatsApp list to hear first.', status: 'Coming', theme: 'wet', cta: { label: 'Get notified', href: '#offers-signup' } },
  { tag: 'Seasonal', category: 'season', name: 'Monsoon Masti', deal: 'Returns in July', terms: 'Rainy-season prices at Wet-O-Wild.', status: 'Coming', theme: 'wet', cta: { label: 'Get notified', href: '#offers-signup' } },
]

export const events: ParkEvent[] = [
  { months: [0], when: '1 Jan', name: 'New Year’s Day', blurb: 'Start the year with a ride. One of our busiest days, so book ahead.', image: media('event2', 'Evening event on the lawns'), tone: 'alert' },
  { months: [10, 11, 0, 1], when: 'Nov – Feb', name: 'Winter season', blurb: 'Clear skies, the shortest queues and perfect weather for the Cyclone and the Sky Diver.', image: media('eiffel', 'The Eiffel Tower replica'), tone: 'dry' },
  { months: [2], when: 'Dol Yatra', name: 'Park closed for Holi', blurb: 'Our one day off a year. Colours are not allowed in the park around Holi.', image: media('niagara', 'The Niagara waterfall'), tone: 'alert' },
  { months: [3], when: 'Mid-April', name: 'Poila Baisakh', blurb: 'Celebrate Bengali New Year with a family day out.', image: media('carousel', 'The family carousel'), tone: 'dry' },
  { months: [3, 4, 5], when: 'Apr – Jun', name: 'Summer Splash', blurb: 'Wet-O-Wild season. Wave pool, rain dance, the new Aqua Drop and the Summer offer.', image: media('wavepool', 'The wave pool'), tone: 'wet' },
  { months: [6, 7, 8], when: 'Jul – Sep', name: 'Monsoon Masti', blurb: 'Get wet either way. Rainy-season prices at Wet-O-Wild.', image: media('crazyriver', 'Friends on a tube at Crazy River'), tone: 'wet' },
  { months: [8, 9], when: 'Sep – Oct', name: 'Durga Puja: Fun Express', blurb: 'Fast-track entry so pandal-hoppers skip the queues, all rides included.', image: media('waterchute', 'The Water Chute splashing down'), tone: 'alert' },
  { months: [11, 0], when: '18 Dec – 3 Jan', name: 'Winter Wonderland', blurb: 'Gift your family cool moments. Festive days across the park and our busiest weeks, so book early.', image: media('wintertiger', 'Nicco Park’s tiger mascot opening a gift box of rides'), tone: 'alert' },
  { months: [11, 0, 1], when: 'Now open', name: 'Snow Park is open', blurb: 'Snowfall in Kolkata: 45-minute sessions of snow slides, rock climbing and a disco zone.', image: media('snowpenguin', 'Nicco Park’s penguin sledging through the snow'), tone: 'wet' },
  { months: [10, 11, 0, 1, 2, 3, 4, 5, 6, 7, 8, 9], when: 'Every weekend', name: 'Super Bowl nights', blurb: 'Lanes, music and DJ sessions on Saturdays and Sundays.', image: media('bowl15', 'Neon bowling lanes'), tone: 'bowl' },
]

/** Events picked by hand for the home page. Empty: the home page shows what is on this month and next. */
export const homeHighlights: ParkEvent[] = []

export const crews: Crew[] = [
  { id: 'kids', label: 'Family with little ones', title: 'A splashy day with little ones', image: media('splashkid', 'A child splashing at Wet-O-Wild'), ticket: 'Any Two Parks Combo · ₹1,080 online (under 80 cm free)', cta: { label: 'Book this day', href: '/book?ticket=two' },
    steps: [{ time: '10:45 AM', what: 'Toy Train, Caterpillar and the Crazy Tea Party while queues are short' }, { time: '12:30 PM', what: 'Lunch at the food court, then sunscreen top-up' }, { time: '1:30 PM', what: 'Pirate Bay splash zone and the wave pool at Wet-O-Wild' }] },
  { id: 'college', label: 'College gang', title: 'Scream, splash, strike', image: media('coasterfriends', 'Friends on a roller coaster'), ticket: 'Any Two Parks Combo · ₹1,080 online', cta: { label: 'Book this day', href: '/book?ticket=two' },
    steps: [{ time: '10:45 AM', what: 'Cyclone, Sky Diver and the Bull Ride, back to back' }, { time: '1:00 PM', what: 'Tornado Funnel, Thunder Bowl and Aqua Drop at Wet-O-Wild' }, { time: '5:30 PM', what: 'Bowling and air hockey at Super Bowl till close' }] },
  { id: 'couples', label: 'Couples', title: 'Slow afternoon, neon evening', image: media('paddle', 'A paddle boat on the lake'), ticket: 'Dry Park · ₹630 online + bowling ₹250', cta: { label: 'Book this day', href: '/book?ticket=dry' },
    steps: [{ time: '2:00 PM', what: 'Paddle boat across the lake and the Eiffel Tower views' }, { time: '4:30 PM', what: 'Pirate Ship and the Cyclone for a little adrenaline' }, { time: '6:30 PM', what: 'A lane for two at Super Bowl, with DJ music' }] },
  { id: 'groups', label: 'Birthday or office', title: 'Birthdays, offices and schools', image: media('bowl3', 'Seating lounge at Super Bowl'), ticket: 'Venues for 50 to 5,000 guests', cta: { label: 'Plan a group day', href: '/groups' },
    steps: [{ time: 'Venue', what: 'Halls, lawns or the whole water park, with parking on site' }, { time: 'Food', what: 'Menus from the park kitchens, veg and non-veg' }, { time: 'Fun', what: 'Ride wristbands for every guest, or a bowling tournament' }] },
]

export const moments: Moment[] = [
  { world: 'wet', image: media('raftduo', 'Two friends on a raft at Wet-O-Wild'), handle: '@riya.and.tia', caption: 'Best friends, one tube', ride: 'Wet-O-Wild', tall: true },
  { world: 'dry', image: media('cyclone2', 'Front row on the Cyclone'), handle: '@arjun_screams', caption: 'Front row on the Cyclone', ride: 'Cyclone', tall: true },
  { world: 'bowl', image: media('bowling2', 'Friends bowling at Super Bowl'), handle: '@saltlake_squad', caption: 'Office team night', ride: 'a lane' },
  { world: 'wet', image: media('thunderbowl', 'A rider on a tube at Wet-O-Wild'), handle: '@aarav_rides', caption: 'His first big slide', ride: 'Thunder Bowl', tall: true },
  { world: 'dry', image: media('teacups', 'Spinning teacups'), handle: '@mom.of.two.kol', caption: 'Dizzy and delighted', ride: 'Tea Party' },
  { world: 'wet', image: media('piratebay2', 'Friends under the splash bucket at Pirate Bay'), handle: '@little.splashers', caption: 'Pirate Bay crew', ride: 'Pirate Bay' },
  { world: 'dry', image: media('spider2', 'Three friends taking a selfie at the Spider Wheel'), handle: '@kolkata.weekends', caption: 'Selfie at the Spider Wheel', ride: 'Spider Wheel', tall: true },
  { world: 'wet', image: media('waverunner', 'Friends racing down the Wave Runner slides'), handle: '@the.dasguptas', caption: 'Everyone got soaked', ride: 'Wave Runner' },
  { world: 'dry', image: media('rivercave', 'A boat leaving the River Cave'), handle: '@sunday.explorers', caption: 'Out of the River Cave', ride: 'River Cave' },
  { world: 'wet', image: media('splashkid', 'A child splashing at Wet-O-Wild'), handle: '@first.splash', caption: 'First splash of the season', ride: 'Wet-O-Wild', tall: true },
  { world: 'dry', image: media('skydiver2', 'The Sky Diver tower'), handle: '@heightsnotfears', caption: '56 feet, eyes open', ride: 'Sky Diver' },
  { world: 'dry', image: media('coasterfriends', 'Friends on a roller coaster'), handle: '@coaster.couple', caption: 'Hands up all the way', ride: 'Dry Park' },
]

export const occasions: Occasion[] = [
  { id: 'corp', label: 'Office day-out', title: 'Office day-outs & conferences', image: media('eastside', 'Eastside Pavilion lit up for an event'), pitch: 'Hold the meeting in an air-conditioned hall, then let the team loose on the rides. Companies have run their own bowling tournaments here too.', points: ['Pillarless AC halls for 80 to 300 people', 'Lawns and the water park for 2,000+', 'Ride access and meals for every guest'] },
  { id: 'school', label: 'School trip', title: 'School trips', image: media('corner', 'Children’s Corner playground'), pitch: 'A safe, supervised day with rides for every age, plus the MiG-21 and the Toy Train as a bonus history lesson.', points: ['Group pricing on request', 'Meal packages from the food court', 'Parking on site'] },
  { id: 'bday', label: 'Birthday', title: 'Birthday parties', image: media('bowl15', 'Neon bowling lanes'), pitch: 'Bowling and pool at Super Bowl, a party hall or a whole day on the rides. You bring the cake.', points: ['Private party space at Super Bowl', 'Food and drinks from Bowlers’ Den', 'Add ride tickets for every guest'] },
  { id: 'wedding', label: 'Wedding', title: 'Weddings & receptions', image: media('waterside', 'Waterside hall decorated for a reception'), pitch: 'Lawns, courtyards and halls by the water, with kitchens on site and space for every relative.', points: ['Eastside Pavilion: 10,000 sq ft hall + 25,000 sq ft lawn', 'Kitchen space and a green room', 'Exclusive car parking'] },
  { id: 'brand', label: 'Brand activation', title: 'Brand activations', image: media('hero', 'Aerial view of the park'), pitch: 'Around 1.5 million visitors a year means sampling, launches and joint promotions with real reach.', points: ['Product sampling and launch events', 'Glow-sign advertising at Super Bowl', 'Joint sales promotions on tickets'] },
]

export const venues: Venue[] = [
  { name: 'Eastside Pavilion', image: media('eastside', 'Eastside Pavilion'), description: '10,000 sq ft pillarless AC hall with a 25,000 sq ft lawn and themed entrance.', capacity: '2,000 – 2,500 guests' },
  { name: 'Wet-O-Wild', image: media('water', 'Wet-O-Wild walkway'), description: 'The whole water park: wave pool, waterfall and artificial beach on six acres.', capacity: '2,000 – 2,500 guests' },
  { name: 'Waterside I', image: media('waterside', 'Waterside I hall'), description: '3,500 sq ft AC hall, green room, 2,500 sq ft kitchen and an 8,000 sq ft terrace.', capacity: 'Conference 200 · party 300' },
  { name: 'Waterside II', image: media('waterside', 'Waterside II hall'), description: '1,500 sq ft circular AC hall beside the water park.', capacity: 'Conference 80 · party 100' },
  { name: 'Royal Courtyard', image: media('royal', 'Royal Courtyard'), description: 'A decorated courtyard for receptions and evening events.', capacity: '[Capacity to confirm]' },
  { name: 'Nicco Super Bowl', image: media('bowl3', 'Nicco Super Bowl lounge'), description: 'Four lanes, pool tables and air hockey for private parties and tournaments.', capacity: 'Private parties' },
]

export const faqs: Faq[] = [
  { q: 'What are the opening hours?', a: 'Gates open at 10:30 AM and rides start at 10:45 AM. Ticket counters close at 6:45 PM, rides run till 7:30 PM and the food court till 8 PM. Wet-O-Wild opens at 11 AM, takes its last entry at 4 PM and closes at 5 PM. Snow Park runs 45-minute sessions between 11 AM and 7:45 PM.' },
  { q: 'What are the ticket prices?', a: 'Dry Park ₹700, Water Park ₹700, Snow Park ₹600, Any Two Parks Combo ₹1,200 and Three Parks Combo ₹1,600 per person. Booking online takes 10% off: ₹630, ₹630, ₹540, ₹1,080 and ₹1,440.' },
  { q: 'Is the park open on holidays?', a: 'Yes, every day including Sundays and public holidays. The only closure is Dol Yatra (Holi).' },
  { q: 'Do children need a ticket?', a: 'Children under 80 cm tall enter free. Anyone 80 cm or taller needs a ticket at the standard price. Children must be with an adult.' },
  { q: 'Why are tickets priced by height?', a: 'Tickets are priced by height, not age, so the rule is clear and the same for everyone.' },
  { q: 'What is included with the Dry Park ticket?', a: 'Entry to the amusement park and its rides and attractions. The Water Park, the Snow Park, the Bull Ride, the Game Zone and Fun Games are paid separately.' },
  { q: 'What do the combo tickets include?', a: 'The Any Two Parks Combo (₹1,200) covers any two of the Dry Park, Water Park and Snow Park. The Three Parks Combo (₹1,600) covers all three. Booked online they are ₹1,080 and ₹1,440.' },
  { q: 'How long is a Snow Park session?', a: 'Each Snow Park session is 45 minutes. Jackets, shoes and gloves are handed out at the counter on the first floor.' },
  { q: 'Do ticket prices go up at weekends?', a: 'No. Ticket prices are the same every day of the week.' },
  { q: 'Is there a discount for booking online?', a: 'Yes. Tickets booked online are 10% off the gate price.' },
  { q: 'Can I change or cancel my ticket?', a: 'Tickets are non-refundable and non-transferable.' },
  { q: 'Can I book for today?', a: 'Online booking closes the night before. You can still buy at the gate on the day.' },
  { q: 'Where do I show my ticket?', a: 'Show your booking confirmation, on your phone or printed, with a valid ID at the Online Booking Counter near the Main Gate to collect your wristbands.' },
  { q: 'Is there parking?', a: 'Yes, for about 300 cars. Parking charges apply.' },
  { q: 'Is there first aid in the park?', a: 'Yes. There are First Aid Centres at the Dry Park, the Water Park and the Snow Park.' },
]

export const food: FoodOutlet[] = [
  { name: 'Food Court', where: 'Dry Park · 11 AM – 8 PM', blurb: 'Seats up to 250. South Indian, Chinese, rolls, samosas and veg and non-veg thalis.', tone: 'yellow' },
  { name: 'Beach Café', where: 'Wet-O-Wild · 11 AM – 5 PM', blurb: 'Pure vegetarian: chole bhature, chowmein, dosas and quick bites.', tone: 'wet' },
  { name: 'Lakeside Café', where: 'By the lake', blurb: 'Indoor or open-air seating for a meal or a relaxed break.', tone: 'neutral' },
  { name: 'Xpress Bytes', where: 'Fast food', blurb: 'Fast-food favourites in an outlet styled like an express train.', tone: 'yellow' },
  { name: 'Momo Stop', where: 'In a double-decker bus', blurb: 'A quirky stop for a quick bite between rides.', tone: 'neutral' },
  { name: 'Snow Café', where: 'Snow Park · near the exit', blurb: 'A place to pause after your time in the snow.', tone: 'wet' },
  { name: 'Bowlers’ Den', where: 'Super Bowl · 1 – 9 PM', blurb: 'Restaurant and bar at the lanes.', tone: 'bowl' },
]

export const tips: Tip[] = [
  { title: 'Book by the day before', body: 'Online booking closes the night before. Same-day tickets are sold at the gate.' },
  { title: 'Collect your wristbands', body: 'Show your booking confirmation and a valid ID at the Online Booking Counter near the Main Gate.' },
  { title: 'Under 80 cm go free', body: '80 cm and taller pay the standard price. We measure at the gate.' },
  { title: 'One entry per ticket', body: 'Re-entry isn’t allowed, so bring everything you need.' },
  { title: 'For Wet-O-Wild', body: 'Lockers, towels and swimwear are available to rent inside. Sarees, dupattas, burkhas, long pants, shirts, jeans, denim and cargos aren’t allowed on water rides or in the pools.' },
  { title: 'Leave these at home', body: 'Outside food and drinks, alcohol and pets aren’t allowed in the park.' },
  { title: 'Parking', body: 'Space for about 300 cars. Parking charges apply.' },
  { title: 'First aid', body: 'First Aid Centres at the Dry Park, the Water Park and the Snow Park.' },
  { title: 'No colours', body: 'Carrying or wearing colours isn’t allowed in the park.' },
  { title: 'Buy only official tickets', body: 'This site, our gate, District or Yatri Sathi. Never from touts outside.' },
]

export const routes: Route[] = [
  { title: 'By Metro', body: 'The nearest Green Line stations are Nalban, Salt Lake Sector V and Karunamoyee. Sector V is about 20 minutes on foot and Karunamoyee is around 2 km away. Autos, totos and cabs run from all three.' },
  { title: 'By train', body: 'From Howrah or Sealdah, continue by taxi, app cab or bus. On suburban trains, get off at Bidhannagar Road and take an auto or cab.' },
  { title: 'By car', body: 'Take EM Bypass or Salt Lake Bypass towards Sector IV and follow directions to Jheel Meel, HM Block. Parking for about 300 cars; charges apply.' },
  { title: 'By cab or Yatri Sathi', body: 'Ask for the Nicco Park main gate. Yatri Sathi users can book park tickets in the same app.' },
]

/** Home hero slides (Payload collection `hero-slides`, ordered). Each one sells something. */
export type HeroSlide = {
  id: string
  /** Short label for the slide tabs. */
  tab: string
  eyebrow: string
  title: string
  body: string
  image?: ReturnType<typeof media>
  /** The image is a finished banner with its own text: show all of it, uncropped. */
  artwork?: boolean
  tone: 'ink' | 'dry' | 'wet' | 'bowl' | 'snow' | 'alert'
  badge?: string
  price?: string
  cta: { label: string; href: string }
  secondary?: { label: string; href: string }
}

export const heroSlides: HeroSlide[] = [
  {
    id: 'brand',
    tab: 'Nicco Park',
    eyebrow: '40 Acre Blockbuster · Since 1991',
    title: 'Ride. Splash. Strike.',
    body: 'Big rides, cool splashes, snowy adventures and neon bowling lanes. Eastern India’s first and largest amusement park, across 40 acres in Salt Lake.',
    image: media('cyclone2', 'Riders on the Cyclone wooden roller coaster'),
    tone: 'ink',
    price: 'Tickets from ₹540',
    cta: { label: 'Choose your ticket', href: '/book' },
    secondary: { label: 'Explore the worlds', href: '/worlds/dry-park' },
  },
  {
    id: 'wintermasti',
    tab: 'Winter Masti',
    eyebrow: 'Offer · Live now',
    title: 'Winter Masti: 10% off',
    body: 'Book online and get 10% off every park ticket and combo: Dry Park or Water Park ₹630, Snow Park ₹540, all three parks ₹1,440.',
    image: media('wintermasti', 'Winter Masti: get 10% off. Two friends on a roller coaster above the park'),
    artwork: true,
    tone: 'wet',
    badge: 'Online only',
    cta: { label: 'Grab the offer', href: '/book' },
    secondary: { label: 'All offers', href: '/offers' },
  },
  {
    id: 'wonderland',
    tab: 'Winter Wonderland',
    eyebrow: '18 Dec – 3 Jan',
    title: 'Winter Wonderland',
    body: 'Gift your family cool moments. Festive days across the park, with the new Snow Park open. These are our busiest weeks, so book your date early.',
    image: media('winterwonderland', 'Winter Wonderland, 18 December to 3 January: gift your family cool moments'),
    artwork: true,
    tone: 'alert',
    badge: 'Book early',
    cta: { label: 'Book your date', href: '/book' },
    secondary: { label: "What's on", href: '/whats-on' },
  },
  {
    id: 'wet',
    tab: 'Wet-O-Wild',
    eyebrow: 'Wet-O-Wild water park',
    title: 'Six acres of splash',
    body: 'Tornado Funnel, the wave pool and the new Aqua Drop. Every slide is in the Water Park ticket, or add another park with a combo.',
    image: media('waverunner', 'Friends racing down the Wave Runner slides'),
    tone: 'wet',
    price: 'Water Park ₹630 online',
    cta: { label: 'Book Water Park', href: '/book?ticket=water' },
    secondary: { label: 'See the slides', href: '/worlds/wet-o-wild' },
  },
  {
    id: 'bowl',
    tab: 'Super Bowl',
    eyebrow: 'Super Bowl nights',
    title: 'Strike under the neon',
    body: 'Bowling, pool tables and air hockey under one roof, with music, a dance floor and weekend DJ sessions.',
    image: media('bowling2', 'Friends bowling at Super Bowl'),
    tone: 'bowl',
    price: '₹250 a game',
    cta: { label: 'Lanes and rates', href: '/worlds/super-bowl#lane' },
    secondary: { label: 'Rate card', href: '/worlds/super-bowl' },
  },
  {
    id: 'snow',
    tab: 'Snow Park',
    eyebrow: 'Now open',
    title: 'Snow Park is open',
    body: 'Kolkata’s largest snow park: snow slides, rock climbing, a Snow Merry-Go-Round and a disco zone. Book a 45-minute session, alone or in a combo.',
    image: media('snowfall', 'Snowfall in Kolkata: Nicco Park’s penguin sledging past an igloo under the northern lights'),
    artwork: true,
    tone: 'snow',
    badge: 'New',
    cta: { label: 'Book Snow Park', href: '/book?ticket=snow' },
    secondary: { label: 'See Snow Park', href: '/worlds/snow-park' },
  },
]
