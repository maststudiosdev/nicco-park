/**
 * Seasonal events from the first starter content that the park asked to take
 * off What's on (21 Dec 2026). On start, a published event with exactly this
 * name and English blurb is unpublished (set to draft), not deleted, so staff
 * can bring it back from CMS → Events. An event staff rewrote is left alone.
 */
import type { Payload } from 'payload'

const CTX = { disableRevalidate: true, skipAudit: true }

const STALE = [
  { name: 'Poila Baisakh', blurb: 'Celebrate Bengali New Year with a family day out.' },
  { name: 'Summer Splash', blurb: 'Wet-O-Wild season. Wave pool, rain dance, the new Aqua Drop and the Summer offer.' },
  { name: 'Monsoon Masti', blurb: 'Get wet either way. Rainy-season prices at Wet-O-Wild.' },
  { name: 'Durga Puja: Fun Express', blurb: 'Fast-track entry so pandal-hoppers skip the queues, all rides included.' },
]

export async function unpublishStaleEvents(payload: Payload) {
  let n = 0
  for (const e of STALE) {
    const { docs } = await payload.find({
      collection: 'events',
      locale: 'en',
      depth: 0,
      limit: 5,
      where: { and: [{ name: { equals: e.name } }, { blurb: { equals: e.blurb } }, { _status: { equals: 'published' } }] },
      context: CTX,
    })
    for (const d of docs) {
      await payload.update({ collection: 'events', id: d.id, locale: 'en', data: { _status: 'draft' } as never, context: CTX })
      n++
    }
  }
  return n
}
