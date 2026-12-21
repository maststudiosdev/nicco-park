/**
 * Content types for the Nicco Park site.
 *
 * The shapes components work with. `src/lib/cms.ts` reads Payload CMS and
 * maps each document into one of these, so components never depend on the
 * CMS's raw format. The data files next to this one are only the starter
 * content loaded into an empty CMS (src/payload/seed).
 */

/** Payload `media` collection (upload). */
export type Media = {
  url: string
  alt: string
  width?: number
  height?: number
}

export type WorldSlug = 'dry-park' | 'wet-o-wild' | 'super-bowl' | 'snow-park'
export type WorldKey = 'dry' | 'wet' | 'bowl' | 'snow'

/** Payload global `site-settings`. */
export type SiteSettings = {
  name: string
  legalName: string
  tagline: string
  address: string[]
  phone: { display: string; tel: string }
  /** Every public number, for the footer. The first is `phone`. */
  phones: { display: string; tel: string }[]
  email: string
  /** Super Bowl's own line (lanes, parties). */
  bowlPhone?: { display: string; tel: string }
  /** Event, party and group enquiries. */
  eventsEmail?: string
  /** Shown under the company name in the footer. */
  companyLine: string
  cin: string
  gstn: string
  whatsapp: string
  hours: { label: string; value: string; tone?: 'dry' | 'wet' | 'bowl' | 'snow' | 'neutral' }[]
  todayHours: string
  /** Snow Park session start times. */
  snowSlots: string[]
  alerts: { title: string; detail: string; href?: string }[]
  socials: { label: 'Instagram' | 'Facebook' | 'YouTube' | 'X'; href: string }[]
  stats: { value: string; label: string }[]
  trust: { label: string; icon: 'shield' | 'star' | 'ban' }[]
  officialChannels: string
}

/** Payload collection `tickets`. */
export type Ticket = {
  id: 'dry' | 'water' | 'snow' | 'two' | 'three' | (string & {})
  name: string
  shortName: string
  /** Gate price, ₹ per person. */
  price: number
  /** Price on the ticket site when it is lower than the gate price. */
  onlinePrice?: number
  studentPrice?: number
  funFestPrice?: number
  summary: string
  description: string
  includes: string[]
  excludes: string[]
  popular?: boolean
  /** This ticket's pages on the official ticketing site (used when the site hands booking over). */
  links?: { standard?: string; student?: string; funFest?: string }
  /** Combo tickets where the guest picks parks: how many they choose. */
  choose?: number
  fastTrack?: string
}

/** Payload collection `extras` (add-ons sold in the same cart). */
export type Extra = {
  id: 'bowl' | 'pool' | 'meal'
  name: string
  note: string
  price: number
  image: Media
  needsLaneSlot?: boolean
}

export type RideKind = 'thrill' | 'family' | 'little' | 'sights'

/** Payload collection `rides`. */
export type Ride = {
  name: string
  slug: string
  world: WorldKey
  kind: RideKind
  line: string
  image?: Media
  access: 'day' | 'package' | 'pay'
  status?: 'open' | 'maintenance'
}

/** Payload collection `worlds`. */
export type World = {
  key: WorldKey
  slug: WorldSlug
  name: string
  kicker: string
  pitch: string
  lede: string
  hero?: Media
  card: { image?: Media; blurb: string; priceLine: string }
  cta: { label: string; href: string }
  tabCta: { label: string; sub: string; href: string }
  facts: { k: string; v: string }[]
  ridesTitle?: string
  /** A video shown on the world's page: a path under /public or a full https address. */
  video?: string
  comingSoon?: boolean
}

/** Colour names a section or card can use (CMS "tone" fields). */
export type Tone = 'white' | 'cream' | 'yellow' | 'ink' | 'coral' | 'dry' | 'wet' | 'bowl' | 'snow' | 'lilac' | 'mint'

/** Payload collection `offers`. */
export type Offer = {
  name: string
  tag: string
  category: 'families' | 'students' | 'id' | 'season'
  deal: string
  terms: string
  status: 'Live' | 'Always' | 'Coming' | 'Ended'
  theme: Tone
  cta: { label: string; href: string }
  /** Landing page address, /offers/<slug>, when the offer has one. */
  slug?: string
  hasLanding?: boolean
}

/** Payload collection `events` (the calendar). */
export type ParkEvent = {
  months: number[]
  when: string
  name: string
  blurb: string
  image: Media
  tone: 'alert' | 'dry' | 'wet' | 'bowl'
  /** Landing page address, /whats-on/<slug>, when the event has one. */
  slug?: string
  hasLanding?: boolean
  cta?: { label: string; href: string }
}

/** Payload collection `venues`. */
export type Venue = { name: string; description: string; capacity: string; image: Media }

/** Payload collection `occasions` (Groups page tabs). */
export type Occasion = {
  id: string
  label: string
  title: string
  pitch: string
  points: string[]
  image: Media
}

/** Payload collection `moments` (approved UGC). */
export type Moment = {
  world: Exclude<WorldKey, 'snow'>
  image: Media
  handle: string
  caption: string
  ride: string
  tall?: boolean
}

/** Payload collection `crews` (Home "Who's coming?"). */
export type Crew = {
  id: string
  label: string
  title: string
  image: Media
  ticket: string
  cta: { label: string; href: string }
  steps: { time: string; what: string }[]
}

export type Faq = { q: string; a: string }
export type FoodOutlet = { name: string; where: string; blurb: string; tone: 'yellow' | 'wet' | 'neutral' | 'bowl' }
export type Tip = { title: string; body: string }
export type Route = { title: string; body: string }

/* ------------------------------------------------------------------ */
/*  Corporate & investor pages (copied from the old niccoparks.com)    */
/* ------------------------------------------------------------------ */

/** Where a filing is listed on the Investors page. Order here = order on the page. */
export const FILING_SECTIONS = [
  { value: 'corporate-overview', label: 'Corporate overview' },
  { value: 'annual-reports', label: 'Annual reports & AGM notices' },
  { value: 'annual-returns', label: 'Annual returns (MGT-7)' },
  { value: 'results', label: 'Financial results' },
  { value: 'shareholder-meetings', label: 'AGM, EGM & postal ballot notices' },
  { value: 'board-meetings', label: 'Notices of board meetings' },
  { value: 'announcements', label: 'Stock exchange communications' },
  { value: 'newspaper', label: 'Newspaper publications' },
  { value: 'secretarial', label: 'Secretarial compliance reports' },
  { value: 'policies', label: 'Charters, policies & codes' },
  { value: 'iepf', label: 'Unclaimed dividends & IEPF' },
  { value: 'shareholder-services', label: 'Shareholder services' },
  { value: 'other', label: 'Other disclosures' },
] as const
export type FilingSection = (typeof FILING_SECTIONS)[number]['value']

/** Starter data for CMS → Investor filings. */
export type FilingSeed = { section: FilingSection; group?: string; title: string; url: string; isNew?: boolean }

/** Payload collection `filings`, as the Investors page reads it. */
export type Filing = { id: string; section: FilingSection; group?: string; title: string; href: string; isNew: boolean; date?: string; kind: 'pdf' | 'video' | 'link' }

/** A picture that is either in the media library or still at its old niccoparks.com address. */
export type PictureRef = { url: string; alt: string; width?: number; height?: number }

/** Payload collection `albums` (Media centre). */
export type Album = { id: string; kind: 'gallery' | 'press'; title: string; date?: string; summary?: string; images: PictureRef[] }

export type Person = { name: string; role: string; email?: string; phone?: string; address?: string }

/** Payload global `corporate`. */
export type CorporateInfo = {
  profile: string[]
  vision: string
  mission: string
  policy: string
  company: { heading: string; body: string }
  grievance: Person[]
  registrar: { name: string; address: string; phone: string; fax?: string; email: string; website?: string }
  management: Person[]
  nodalOfficers: Person[]
  registeredOffice: { name: string; address: string; phone: string; email: string; cin: string; gstin: string }
  bseCode?: string
  projects: { heading: string; intro: string; body: string[]; bullets: { heading: string; items: string[] }[] }[]
  awards: { year: string; items: string[] }[]
  certifications: { name: string; note: string }[]
  certificateImages: PictureRef[]
  certificationsIntro: string
  videos: { youtubeId: string; title: string }[]
}
