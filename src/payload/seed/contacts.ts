/**
 * Contact details added to the starter content after a site was created. Runs on every
 * start (payload.config onInit) and only fills a field nobody has set.
 */
import type { Payload } from 'payload'
import { siteSettings } from '../../content/site'

const CTX = { disableRevalidate: true, skipAudit: true }

/** Site settings → Events enquiries email, when it is still empty. */
export async function fillEventsEmail(payload: Payload) {
  if (!siteSettings.eventsEmail) return false
  const g = (await payload.findGlobal({ slug: 'site-settings', depth: 0, context: CTX })) as { eventsEmail?: string | null }
  if (g.eventsEmail) return false
  await payload.updateGlobal({ slug: 'site-settings', data: { eventsEmail: siteSettings.eventsEmail } as never, context: CTX })
  return true
}
