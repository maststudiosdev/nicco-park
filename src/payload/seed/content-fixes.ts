/**
 * Corrections to starter content that existing sites already loaded. Runs on every start
 * (payload.config onInit). Each fix only replaces the exact old starter text or value, so
 * anything staff have changed since is left alone. Localized text is fixed in Bengali and
 * Hindi too, where the old dictionary translation is still in place.
 */
import fs from 'node:fs'
import path from 'node:path'
import type { Payload } from 'payload'
import bnJson from '../../i18n/messages/bn.json'
import hiJson from '../../i18n/messages/hi.json'
import { filedOn } from './corporate'
import { menus } from './legacy/menus'

const CTX = { disableRevalidate: true, skipAudit: true }
const DICTS = { bn: bnJson as Record<string, string>, hi: hiJson as Record<string, string> }
const LOCALES = ['en', 'bn', 'hi'] as const
type Locale = (typeof LOCALES)[number]

type Row = Record<string, unknown> & { id?: string }

/** English text and its dictionary translation for `locale`. */
const say = (en: string, locale: Locale) => (locale === 'en' ? en : DICTS[locale][en] ?? en)

/** 25 Dec 2026: Sumit Datta's title. */
const ROLES: [string, string, string][] = [['Mr. Sumit Datta', 'VP – Human Resources & Operations', 'Sr.VP – Human Resources & Operations']]

/** 25 Dec 2026: Spider Wheel and Moon Raker are running again; only Lazy River is closed. */
const ALERTS: [string, string][] = [
  ['Three rides closed for maintenance', 'Lazy River closed for maintenance'],
  ['Lazy River, Spider Wheel and Moon Raker are closed for scheduled maintenance. Every other ride is running.', 'Lazy River is closed for scheduled maintenance. Every other ride is running.'],
]
const REOPENED = ['spider-wheel', 'moon-raker']

/** 28 Dec 2026: Snow Park is open 364 days a year (Plan your visit timings). */
const HOURS: [string, string][] = [['Snow Park (45-minute sessions)', 'Snow Park (open 364 days · 45-minute sessions)']]
const SNOW_FACT = { k: 'Open all year', v: '364 days', after: 'Sessions run' }

/** 28 Dec 2026: Ankit Kumar Bhardwaj replaces Rahul Mitra as Nodal Officer (IEPF). */
const NODAL_FROM = 'Mr. Rahul Mitra'
const NODAL_TO = { name: 'Mr. Ankit Kumar Bhardwaj', role: 'Nodal Officer (IEPF) · Company Secretary & Compliance Officer', email: 'ankit@niccoparks.com', phone: '033 6521 5518' }

/** Filings added after the old site was copied. Created once, matched by address. */
const NEW_FILINGS = [
  { section: 'announcements', title: 'SW Reg. 46 Website Update 25.12.2026', url: '/filings/SW-Reg-46-Website-Update-25.12.2026.pdf', isNew: true },
  { section: 'announcements', title: 'SW Closure of Trading Window 22.12.2026', url: '/filings/SW-Closure-of-Trading-Window-22.12.2026.pdf', isNew: true },
]

/** Replace old → new in `keys` of every row, per locale. Returns the locales that changed. */
async function fixArray(payload: Payload, slug: 'site-settings', field: string, keys: string[], pairs: [string, string][]) {
  let n = 0
  for (const locale of LOCALES) {
    const g = (await payload.findGlobal({ slug, locale, fallbackLocale: false as never, depth: 0, context: CTX })) as unknown as Record<string, Row[] | undefined>
    let changed = false
    const rows = (g[field] ?? []).map((row) => {
      const out = { ...row }
      for (const key of keys) {
        const hit = pairs.find(([from]) => out[key] === say(from, locale))
        if (hit) {
          out[key] = say(hit[1], locale)
          changed = true
        }
      }
      return out
    })
    if (changed) {
      await payload.updateGlobal({ slug, locale, data: { [field]: rows } as never, context: CTX })
      n++
    }
  }
  // 30 Dec 2026: the Food & drink page and its menus. The old /food address now goes there.
  if ((await payload.count({ collection: 'menus' })).totalDocs === 0) {
    for (const [i, m] of menus.entries()) await payload.create({ collection: 'menus', context: CTX, data: { ...m, order: i } as never })
    n++
  }
  const { docs: food } = await payload.find({ collection: 'redirects', where: { from: { equals: '/food' } }, depth: 0, limit: 1, context: CTX })
  const r = food[0] as { id: number | string; to?: string } | undefined
  if (r?.to === '/en/plan#food') {
    await payload.update({ collection: 'redirects', id: r.id, data: { to: '/en/food' } as never, context: CTX })
    n++
  }
  n += await fixHeroPictures(payload)
  return n
}

/** 30 Dec 2026: the home banner pictures, upscaled and all made 16:9 (public/images/*-wide.jpg). */
const HERO_WIDE = ['cyclone2', 'wintermasti', 'winterwonderland', 'waverunner', 'bowling2', 'snowfall']

async function fixHeroPictures(payload: Payload) {
  const { docs } = await payload.find({ collection: 'pages', where: { slug: { equals: 'home' } }, depth: 0, limit: 1, draft: false, context: CTX })
  const home = docs[0] as { id: number | string; layout?: Row[] } | undefined
  if (!home?.layout) return 0
  const made = new Map<string, number | string>()
  let changed = false
  const layout: Row[] = []
  for (const block of home.layout) {
    if (block.blockType !== 'hero' || !Array.isArray(block.slides)) {
      layout.push(block)
      continue
    }
    const slides: Row[] = []
    for (const slide of block.slides as Row[]) {
      const id = slide.image as number | string | null | undefined
      const m = id ? ((await payload.findByID({ collection: 'media', id, depth: 0, disableErrors: true, context: CTX })) as { filename?: string; alt?: string } | null) : null
      const name = HERO_WIDE.find((n) => m?.filename && new RegExp(`^${n}(-\\d+)?\\.jpg$`).test(m.filename))
      const file = name && path.resolve(process.cwd(), `public/images/${name}-wide.jpg`)
      if (!name || !file || !fs.existsSync(file)) {
        slides.push(slide)
        continue
      }
      let next = made.get(name)
      if (!next) {
        next = (await payload.create({ collection: 'media', data: { alt: m?.alt ?? '' }, filePath: file, context: CTX })).id
        made.set(name, next)
      }
      slides.push({ ...slide, image: next })
      changed = true
    }
    layout.push({ ...block, slides })
  }
  let n = 0
  if (changed) {
    await payload.update({ collection: 'pages', id: home.id, data: { layout, _status: 'published' } as never, context: CTX })
    n++
  }
  return n + (await fixWidePictures(payload, made))
}

/** 31 Dec 2026: the same 16:9 pictures everywhere else the old ones were used. */
const WIDE_FIELDS: { collection: 'worlds' | 'posts' | 'moments'; paths: string[][]; drafts?: boolean }[] = [
  { collection: 'worlds', paths: [['hero'], ['card', 'image']] },
  { collection: 'posts', paths: [['hero']], drafts: true },
  { collection: 'moments', paths: [['image']] },
]

async function fixWidePictures(payload: Payload, made: Map<string, number | string>) {
  const names = new Map<number | string, string | null>()
  const wideFor = async (id: unknown) => {
    if (id == null || typeof id === 'object') return undefined
    const key = id as number | string
    if (!names.has(key)) {
      const m = (await payload.findByID({ collection: 'media', id: key, depth: 0, disableErrors: true, context: CTX })) as { filename?: string; alt?: string } | null
      names.set(key, HERO_WIDE.find((n) => m?.filename && new RegExp(`^${n}(-\\d+)?\\.jpg$`).test(m.filename)) ?? null)
      if (names.get(key) && !made.has(names.get(key)!)) {
        const file = path.resolve(process.cwd(), `public/images/${names.get(key)}-wide.jpg`)
        if (fs.existsSync(file)) made.set(names.get(key)!, (await payload.create({ collection: 'media', data: { alt: m?.alt ?? '' }, filePath: file, context: CTX })).id)
      }
    }
    const name = names.get(key)
    return name ? made.get(name) : undefined
  }
  let n = 0
  for (const { collection, paths, drafts } of WIDE_FIELDS) {
    const { docs } = await payload.find({ collection, depth: 0, limit: 0, pagination: false, ...(drafts ? { draft: false } : {}), context: CTX })
    for (const doc of docs as unknown as Row[]) {
      const data: Row = {}
      for (const p of paths) {
        if (p.length === 1) {
          const next = await wideFor(doc[p[0]])
          if (next) data[p[0]] = next
        } else {
          const group = (doc[p[0]] ?? {}) as Row
          const next = await wideFor(group[p[1]])
          if (next) data[p[0]] = { ...group, ...((data[p[0]] as Row) ?? {}), [p[1]]: next }
        }
      }
      if (!Object.keys(data).length) continue
      await payload.update({ collection, id: doc.id as number | string, data: { ...data, ...(drafts ? { _status: 'published' } : {}) } as never, context: CTX })
      n++
    }
  }
  return n
}

export async function applyContentFixes(payload: Payload) {
  let n = 0

  const corp = (await payload.findGlobal({ slug: 'corporate', locale: 'en', depth: 0, context: CTX })) as { management?: Row[]; nodalOfficers?: Row[] }
  let corpChanged = false
  const management = (corp.management ?? []).map((p) => {
    const hit = ROLES.find(([name, from]) => p.name === name && p.role === from)
    if (!hit) return p
    corpChanged = true
    return { ...p, role: hit[2] }
  })
  const nodalOfficers = (corp.nodalOfficers ?? []).map((p) => {
    if (p.name !== NODAL_FROM || !String(p.role ?? '').startsWith('Nodal Officer')) return p
    corpChanged = true
    return { ...p, ...NODAL_TO }
  })
  if (corpChanged) {
    await payload.updateGlobal({ slug: 'corporate', locale: 'en', data: { management, nodalOfficers } as never, context: CTX })
    n++
  }

  n += await fixArray(payload, 'site-settings', 'alerts', ['title', 'detail'], ALERTS)
  n += await fixArray(payload, 'site-settings', 'hours', ['label'], HOURS)

  for (const slug of REOPENED) {
    const { docs } = await payload.find({ collection: 'rides', where: { slug: { equals: slug } }, depth: 0, limit: 1, context: CTX })
    const ride = docs[0] as { id: number | string; status?: string } | undefined
    if (ride?.status !== 'maintenance') continue
    await payload.update({ collection: 'rides', id: ride.id, data: { status: 'open' } as never, context: CTX })
    n++
  }

  // Snow Park page facts: add "Open all year · 364 days" after "Sessions run", once.
  const { docs: worlds } = await payload.find({ collection: 'worlds', where: { slug: { equals: 'snow-park' } }, depth: 0, limit: 1, locale: 'en', context: CTX })
  const snow = worlds[0] as { id: number | string; facts?: Row[] } | undefined
  const facts = snow?.facts ?? []
  const at = facts.findIndex((f) => f.k === SNOW_FACT.after)
  if (snow && at >= 0 && !facts.some((f) => f.k === SNOW_FACT.k)) {
    // Write English first (adds the row), then fill its Bengali and Hindi text by row id.
    const en = (await payload.update({ collection: 'worlds', id: snow.id, locale: 'en', data: { facts: [...facts.slice(0, at + 1), { k: SNOW_FACT.k, v: SNOW_FACT.v }, ...facts.slice(at + 1)] } as never, context: CTX })) as { facts?: Row[] }
    for (const locale of ['bn', 'hi'] as const) {
      const cur = (await payload.findByID({ collection: 'worlds', id: snow.id, locale, fallbackLocale: false as never, depth: 0, context: CTX })) as { facts?: Row[] }
      const rows = (en.facts ?? []).map((f, i) => (i === at + 1 ? { id: f.id, k: say(SNOW_FACT.k, locale), v: say(SNOW_FACT.v, locale) } : { id: f.id, k: cur.facts?.[i]?.k, v: cur.facts?.[i]?.v }))
      await payload.update({ collection: 'worlds', id: snow.id, locale, data: { facts: rows } as never, context: CTX })
    }
    n++
  }

  for (const [i, f] of NEW_FILINGS.entries()) {
    const have = await payload.count({ collection: 'filings', where: { url: { equals: f.url } } })
    if (have.totalDocs) continue
    await payload.create({ collection: 'filings', context: CTX, data: { ...f, source: 'link', date: filedOn(f.title, f.url), order: -1 - i } as never })
    n++
  }
  // 30 Dec 2026: the Food & drink page and its menus. The old /food address now goes there.
  if ((await payload.count({ collection: 'menus' })).totalDocs === 0) {
    for (const [i, m] of menus.entries()) await payload.create({ collection: 'menus', context: CTX, data: { ...m, order: i } as never })
    n++
  }
  const { docs: food } = await payload.find({ collection: 'redirects', where: { from: { equals: '/food' } }, depth: 0, limit: 1, context: CTX })
  const r = food[0] as { id: number | string; to?: string } | undefined
  if (r?.to === '/en/plan#food') {
    await payload.update({ collection: 'redirects', id: r.id, data: { to: '/en/food' } as never, context: CTX })
    n++
  }
  return n
}
