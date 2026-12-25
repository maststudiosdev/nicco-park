/**
 * Corrections to starter content that existing sites already loaded. Runs on every start
 * (payload.config onInit). Each fix only replaces the exact old starter text or value, so
 * anything staff have changed since is left alone.
 */
import type { Payload } from 'payload'

const CTX = { disableRevalidate: true, skipAudit: true }

type Row = Record<string, unknown> & { id?: string }

/** 25 Dec 2026: Sumit Datta's title. */
const ROLES: [string, string, string][] = [['Mr. Sumit Datta', 'VP – Human Resources & Operations', 'Sr.VP – Human Resources & Operations']]

/** 25 Dec 2026: Spider Wheel and Moon Raker are running again; only Lazy River is closed. */
const ALERTS: [string, string][] = [
  ['Three rides closed for maintenance', 'Lazy River closed for maintenance'],
  ['Lazy River, Spider Wheel and Moon Raker are closed for scheduled maintenance. Every other ride is running.', 'Lazy River is closed for scheduled maintenance. Every other ride is running.'],
]
const REOPENED = ['spider-wheel', 'moon-raker']

export async function applyContentFixes(payload: Payload) {
  let n = 0

  const corp = (await payload.findGlobal({ slug: 'corporate', locale: 'en', depth: 0, context: CTX })) as { management?: Row[] }
  let rolesChanged = false
  const management = (corp.management ?? []).map((p) => {
    const hit = ROLES.find(([name, from]) => p.name === name && p.role === from)
    if (!hit) return p
    rolesChanged = true
    return { ...p, role: hit[2] }
  })
  if (rolesChanged) {
    await payload.updateGlobal({ slug: 'corporate', locale: 'en', data: { management } as never, context: CTX })
    n++
  }

  const site = (await payload.findGlobal({ slug: 'site-settings', locale: 'en', depth: 0, context: CTX })) as { alerts?: Row[] }
  let alertsChanged = false
  const alerts = (site.alerts ?? []).map((a) => {
    const out = { ...a }
    for (const key of ['title', 'detail']) {
      const hit = ALERTS.find(([from]) => out[key] === from)
      if (hit) {
        out[key] = hit[1]
        alertsChanged = true
      }
    }
    return out
  })
  if (alertsChanged) {
    await payload.updateGlobal({ slug: 'site-settings', locale: 'en', data: { alerts } as never, context: CTX })
    n++
  }

  for (const slug of REOPENED) {
    const { docs } = await payload.find({ collection: 'rides', where: { slug: { equals: slug } }, depth: 0, limit: 1, context: CTX })
    const ride = docs[0] as { id: number | string; status?: string } | undefined
    if (ride?.status !== 'maintenance') continue
    await payload.update({ collection: 'rides', id: ride.id, data: { status: 'open' } as never, context: CTX })
    n++
  }
  return n
}
