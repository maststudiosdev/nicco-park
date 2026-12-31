/**
 * Starter content for the corporate and investor pages, copied from the old
 * niccoparks.com: investor filings, Media centre albums, the Corporate &
 * investors global, and redirects from the old addresses.
 *
 * Runs with the main seed on a new database, and once on an existing one
 * (from payload.config onInit, when the Corporate global and the filings list
 * are both still empty). By hand: `pnpm seed:corporate`. Never overwrites
 * anything staff have entered.
 */
import type { Payload } from 'payload'
import { corporate } from './legacy/corporate'
import { filings } from './legacy/filings'
import { albums, mediaVideos } from './legacy/media-centre'
import { defaultFooter } from './defaults'
import { siteRedirects } from './legacy/site-redirects'

const CTX = { disableRevalidate: true, skipAudit: true }

/** Old niccoparks.com addresses → their new page. Hash targets jump to the right section. */
export const legacyRedirects: { from: string; to: string; note: string }[] = [
  { from: '/corporates', to: '/en/investors', note: 'Old investor & corporate page' },
  { from: '/annual-reports', to: '/en/investors#annual-reports', note: 'Old annual reports page' },
  { from: '/financials', to: '/en/investors#results', note: 'Old financials page (was broken on the old site)' },
  { from: '/financial-add-form', to: '/en/investors', note: 'Old filing upload form' },
  { from: '/projects', to: '/en/projects', note: 'Old projects page' },
  { from: '/media', to: '/en/media-centre', note: 'Old media page' },
  { from: '/gallery', to: '/en/media-centre', note: 'Old gallery page' },
  { from: '/homepage-gallery', to: '/en/media-centre', note: 'Old gallery page' },
  { from: '/video', to: '/en/media-centre#videos', note: 'Old video page' },
  { from: '/certifications', to: '/en/certifications', note: 'Old certifications page' },
  { from: '/certification', to: '/en/certifications', note: 'Old certifications page (duplicate address)' },
]

/** Is the corporate content still missing from this database? Cheap enough to ask on every start. */
export async function corporateMissing(payload: Payload) {
  const [g, f] = await Promise.all([
    payload.findGlobal({ slug: 'corporate', depth: 0, context: CTX }).catch(() => null),
    payload.count({ collection: 'filings' }),
  ])
  return !(g as { profile?: unknown[] } | null)?.profile?.length && f.totalDocs === 0
}

export async function seedCorporate(payload: Payload, opts: { log?: (m: string) => void } = {}) {
  const log = opts.log ?? ((m: string) => payload.logger.info(`[seed] ${m}`))

  const g = (await payload.findGlobal({ slug: 'corporate', depth: 0, context: CTX })) as { profile?: unknown[] }
  if (!g?.profile?.length) {
    log('corporate & investors page text')
    const c = corporate
    await payload.updateGlobal({
      slug: 'corporate',
      locale: 'en',
      context: CTX,
      data: {
        profile: c.profile.map((text) => ({ text })),
        vision: c.vision,
        mission: c.mission,
        policy: c.policy,
        company: c.company,
        registeredOffice: { ...c.registeredOffice, bseCode: c.bseCode },
        grievance: c.grievance,
        management: c.management,
        nodalOfficers: c.nodalOfficers,
        registrar: c.registrar,
        projects: c.projects.map((p) => ({ heading: p.heading, intro: p.intro, body: p.body.map((text) => ({ text })), bullets: p.bullets.map((b) => ({ heading: b.heading, items: b.items.map((text) => ({ text })) })) })),
        awards: c.awards.map((a) => ({ year: a.year, items: a.items.map((text) => ({ text })) })),
        certificationsIntro: c.certificationsIntro,
        certifications: c.certifications,
        certificateImages: c.certificateImages.map((i) => ({ url: i.url, alt: i.alt })),
        videos: mediaVideos.map((youtubeId) => ({ youtubeId })),
      } as never,
    })
  }

  if ((await payload.count({ collection: 'filings' })).totalDocs === 0) {
    log(`investor filings (${filings.length})`)
    // The list is newest first; order keeps that within a year where no date is known.
    for (const [i, f] of filings.entries()) {
      await payload.create({
        collection: 'filings',
        context: CTX,
        data: { title: f.title, section: f.section, group: f.group, source: 'link', url: f.url, isNew: !!f.isNew, date: filedOn(f.title, f.url), order: i } as never,
      })
    }
  }

  if ((await payload.count({ collection: 'albums' })).totalDocs === 0) {
    log(`media centre albums (${albums.length})`)
    for (const [i, a] of albums.entries()) {
      await payload.create({
        collection: 'albums',
        locale: 'en',
        context: CTX,
        data: { title: a.title, kind: a.kind, date: albumDate(a.images), images: a.images.map((url) => ({ source: 'link', url, alt: a.title })), order: i } as never,
      })
    }
  }

  await ensureRedirects(payload)
}

/**
 * Adds any old-site redirect this database doesn't have yet (by its "from"
 * address). Runs on every start; never changes a redirect staff edited.
 */
export async function ensureRedirects(payload: Payload) {
  const { docs } = await payload.find({ collection: 'redirects', depth: 0, limit: 0, pagination: false, context: CTX })
  const have = new Set((docs as { from?: string }[]).map((d) => (d.from ?? '').replace(/\/$/, '').toLowerCase()))
  let added = 0
  for (const r of [...legacyRedirects, ...siteRedirects]) {
    if (have.has(r.from.toLowerCase())) continue
    await payload.create({ collection: 'redirects', context: CTX, data: { ...r, type: '301' } as never })
    added++
  }
  return added
}

/** A date written in the title or file name (18.10.2026, 30-09-2013, 14.11.25), as an ISO date. */
export function filedOn(title: string, url = ''): string | undefined {
  const s = `${title} ${url.split('/').pop() ?? ''}`
  let m = s.match(/(?<!\d)(\d{2})[.\-_](\d{2})[.\-_](\d{4})(?!\d)/)
  if (!m) {
    const short = s.match(/(?<!\d)(\d{2})\.(\d{2})\.(\d{2})(?!\d)/)
    if (short) m = [short[0], short[1], short[2], `20${short[3]}`] as RegExpMatchArray
  }
  if (!m) return undefined
  const [, d, mo, y] = m
  if (+mo < 1 || +mo > 12 || +d < 1 || +d > 31) return undefined
  return `${y}-${mo}-${d}T12:00:00.000Z`
}

/** Press clippings carry a dd.mm.yy date in their file names. */
function albumDate(images: string[]): string | undefined {
  for (const u of images) {
    const d = filedOn('', u)
    if (d) return d
  }
  // A year in a title alone ("Durga Puja 2019") is not a date, so none is invented.
  return undefined
}

type FooterLink = { id?: string; label?: string | null; href?: string | null }
type FooterColumn = { id?: string; heading?: string | null; links?: FooterLink[] | null }

/**
 * Footers created before the corporate pages had "Investors → /" (the home
 * page). Point the site at the new pages: drop that placeholder link and add
 * the Company column new sites get. Leaves any footer staff already fixed.
 */
export async function fixFooterInvestors(payload: Payload) {
  const f = (await payload.findGlobal({ slug: 'footer', locale: 'en', depth: 0, context: CTX })) as { columns?: FooterColumn[] }
  const columns = f.columns ?? []
  const isPlaceholder = (l: FooterLink) => l.label?.trim() === 'Investors' && (l.href ?? '').replace(/#.*$/, '') === '/'
  if (!columns.some((c) => (c.links ?? []).some(isPlaceholder))) return false
  const next: FooterColumn[] = columns.map((c) => ({ ...c, links: (c.links ?? []).filter((l) => !isPlaceholder(l)) }))
  const linked = next.some((c) => (c.links ?? []).some((l) => l.href === '/investors'))
  if (!linked) {
    const company = defaultFooter.columns.find((c) => c.heading === 'Company')
    if (company) next.push({ heading: company.heading, links: company.links.map((l) => ({ ...l })) })
  }
  await payload.updateGlobal({ slug: 'footer', locale: 'en', data: { columns: next, _status: 'published' } as never, context: CTX })
  return true
}
