import type { SiteSettings } from './types'

export const siteSettings: SiteSettings = {
  name: 'Nicco Park',
  legalName: 'Nicco Parks & Resorts Limited',
  companyLine: 'A Joint Sector Company with GoWB (WBIDC & WBTDC)',
  tagline: 'Ride. Splash. Strike.',
  address: ['Jheel Meel, Sector IV, Salt Lake City', 'Kolkata – 700 106, West Bengal, India'],
  phone: { display: '033 6521 5509', tel: '+913365215509' },
  // As on niccoparks.com (footer, December 2026).
  phones: [
    { display: '033 6521 5509', tel: '+913365215509' },
    { display: '033 6521 5549', tel: '+913365215549' },
    { display: '033 6521 5564', tel: '+913365215564' },
    { display: '75960 46221', tel: '+917596046221' },
  ],
  email: 'niccopark@niccoparks.com',
  // Super Bowl's own line, from Nicco (Chetna), 21 Dec 2026.
  bowlPhone: { display: '033 6521 5530', tel: '+913365215530' },
  // Event enquiries, from Nicco (Chetna), 21 Dec 2026.
  eventsEmail: 'niladrigupta@niccoparks.com',
  cin: 'L92419WB1989PLC046487',
  gstn: '19AABCN4597M1ZQ',
  // The park's WhatsApp number (75960 46221), from Nicco (Chetna), 21 Dec 2026.
  // Empty would make every "WhatsApp us" button open the phone dialer (see lib/cms.ts).
  whatsapp: 'https://wa.me/917596046221',
  todayHours: '10:30 AM – 6:45 PM',
  hours: [
    { label: 'Gates & ticket counters', value: '10:30 AM – 6:45 PM', tone: 'dry' },
    { label: 'Dry Park rides', value: '10:45 AM – 7:30 PM', tone: 'dry' },
    { label: 'Wet-O-Wild (last entry 4 PM)', value: '11:00 AM – 5:00 PM', tone: 'wet' },
    // Session length from niccoparks.com; hours from the park's District listing. Slot times: see snowSlots.
    { label: 'Snow Park (45-minute sessions)', value: '11:00 AM – 7:45 PM', tone: 'snow' },
    { label: 'Super Bowl', value: '1:00 – 9:00 PM', tone: 'bowl' },
    { label: 'Food court', value: '11:00 AM – 8:00 PM', tone: 'neutral' },
  ],
  alerts: [
    {
      title: 'Three rides closed for maintenance',
      detail: 'Lazy River, Spider Wheel and Moon Raker are closed for scheduled maintenance. Every other ride is running.',
      href: '/plan#status',
    },
  ],
  socials: [
    { label: 'Instagram', href: 'https://www.instagram.com/nicco_park/' },
    { label: 'Facebook', href: 'https://www.facebook.com/niccopark.kolkata' },
    { label: 'YouTube', href: 'https://www.youtube.com/@niccopark890' },
    { label: 'X', href: 'https://www.x.com/Niccopark' },
  ],
  stats: [
    { value: '1.5M', label: 'visitors every year' },
    { value: '750 m', label: "of Cyclone track, India's biggest wooden coaster" },
    { value: '40 acres', label: 'of rides, water and green in Salt Lake' },
    { value: '364', label: 'days open, closed only on Dol Yatra' },
    { value: '1991', label: 'three generations of Kolkata birthdays' },
  ],
  trust: [
    { label: 'Joint sector company with the Government of West Bengal', icon: 'shield' },
    { label: '4.4 on District from 6,900+ ratings', icon: 'star' },
    { label: 'Buy only from official channels, never from touts at the gate', icon: 'ban' },
  ],
  // Snow Park session start times, e.g. '11:00 AM'. Empty until the park's show-timings board is entered.
  snowSlots: [],
  officialChannels: 'Official tickets: this site, our gate and our partners District and Yatri Sathi.',
}
