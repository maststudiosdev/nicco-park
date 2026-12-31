/**
 * Gives existing databases the ride photos and park map added to the starter
 * content after they were created. Runs on every start (from payload.config onInit) and is
 * cheap when there is nothing to do.
 *
 * A ride gets the starter photo when it has none, or when it still shows a
 * starter photo that the starter content has since replaced (REPLACED). A
 * photo that staff chose is never touched.
 */
import fs from 'node:fs'
import path from 'node:path'
import type { Payload } from 'payload'
import { rides } from '../../content/worlds'

const CTX = { disableRevalidate: true, skipAudit: true }

/** Old starter file (without extension) → the file that replaced it. */
const REPLACED: Record<string, string> = {
  vortex: 'vortex2.jpg',
  caterpillar: 'caterpillar2.jpg',
  aquadrop: 'aquadrop2.jpg',
  wavepool: 'wavepool2.jpg',
  rivercave: 'rivercave2.jpg',
  // 31 Dec 2026: the 16:9 versions made for the home banner
  cyclone2: 'cyclone2-wide.jpg',
  waverunner: 'waverunner-wide.jpg',
}

type RideDoc = { id: number | string; slug?: string; image?: { filename?: string } | number | string | null }

export async function fillRidePhotos(payload: Payload) {
  const starter = new Map(rides.filter((r) => r.image).map((r) => [r.slug, r.image!]))
  const { docs } = await payload.find({ collection: 'rides', depth: 1, limit: 0, pagination: false, context: CTX })
  const dir = path.resolve(process.cwd(), 'public/images')
  const made = new Map<string, number | string>()
  let filled = 0
  for (const ride of docs as unknown as RideDoc[]) {
    const want = ride.slug ? starter.get(ride.slug) : undefined
    if (!want) continue
    const file = want.url.split('/').pop() as string
    const current = typeof ride.image === 'object' ? ride.image?.filename : ride.image ? '?' : undefined
    const stale = current ? Object.entries(REPLACED).some(([old, by]) => by === file && new RegExp(`^${old}(-\\d+)?\\.jpg$`).test(current)) : false
    if (current && !stale) continue
    const filePath = path.join(dir, file)
    if (!fs.existsSync(filePath)) continue
    let id = made.get(file)
    if (!id) {
      const doc = await payload.create({ collection: 'media', data: { alt: want.alt }, filePath, context: CTX })
      id = doc.id
      made.set(file, id)
    }
    await payload.update({ collection: 'rides', id: ride.id, data: { image: id } as never, context: CTX })
    filled++
  }
  return filled
}

export const PARK_MAP = { url: '/images/park-map.jpg', alt: 'Nicco Park map, from the main gate' }

/** Plan your visit → Park map, when nobody has set one yet. */
export async function fillParkMap(payload: Payload) {
  const visit = (await payload.findGlobal({ slug: 'visit', depth: 0, context: CTX })) as { mapPdf?: unknown }
  if (visit.mapPdf) return false
  const filePath = path.resolve(process.cwd(), 'public/images/park-map.jpg')
  if (!fs.existsSync(filePath)) return false
  const doc = await payload.create({ collection: 'media', data: { alt: PARK_MAP.alt }, filePath, context: CTX })
  await payload.updateGlobal({ slug: 'visit', data: { mapPdf: doc.id } as never, context: CTX })
  return true
}

/** A world's starter video (e.g. /videos/snow-park.mp4), once its file is in public/ and nobody set one. */
export async function fillWorldVideos(payload: Payload) {
  const { worlds } = await import('../../content/worlds')
  let filled = 0
  for (const w of worlds) {
    if (!w.video || !fs.existsSync(path.join(process.cwd(), 'public', w.video))) continue
    const { docs } = await payload.find({ collection: 'worlds', where: { slug: { equals: w.slug } }, depth: 0, limit: 1, context: CTX })
    const doc = docs[0] as { id: number | string; video?: string | null } | undefined
    if (!doc || doc.video) continue
    await payload.update({ collection: 'worlds', id: doc.id, data: { video: w.video } as never, context: CTX })
    filled++
  }
  return filled
}

/** Rides moved to another park after a site was created (Lazy River is in Dry Park, 22 Dec 2026). */
const MOVED: Record<string, { from: string; to: string; access: string }> = { 'lazy-river': { from: 'wet', to: 'dry', access: 'day' } }

export async function fixMovedRides(payload: Payload) {
  let fixed = 0
  for (const [slug, m] of Object.entries(MOVED)) {
    const { docs } = await payload.find({ collection: 'rides', where: { slug: { equals: slug } }, depth: 0, limit: 1, context: CTX })
    const ride = docs[0] as { id: number | string; world?: string } | undefined
    // Only rides still in the old park: a park chosen by staff since is kept.
    if (!ride || ride.world !== m.from) continue
    await payload.update({ collection: 'rides', id: ride.id, data: { world: m.to, access: m.access } as never, context: CTX })
    fixed++
  }
  return fixed
}
