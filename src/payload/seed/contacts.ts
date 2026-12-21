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

/** Site settings → WhatsApp, when it is still empty (so the buttons open WhatsApp, not the dialer). */
export async function fillWhatsapp(payload: Payload) {
  if (!siteSettings.whatsapp) return false
  const g = (await payload.findGlobal({ slug: 'site-settings', depth: 0, context: CTX })) as { whatsapp?: string | null }
  if (g.whatsapp) return false
  await payload.updateGlobal({ slug: 'site-settings', data: { whatsapp: siteSettings.whatsapp } as never, context: CTX })
  return true
}

/** Site settings → Super Bowl phone, when it is still empty. */
export async function fillBowlPhone(payload: Payload) {
  const want = siteSettings.bowlPhone
  if (!want) return false
  const g = (await payload.findGlobal({ slug: 'site-settings', depth: 0, context: CTX })) as { bowlPhoneDisplay?: string | null; bowlPhoneTel?: string | null }
  if (g.bowlPhoneDisplay || g.bowlPhoneTel) return false
  await payload.updateGlobal({ slug: 'site-settings', data: { bowlPhoneDisplay: want.display, bowlPhoneTel: want.tel } as never, context: CTX })
  return true
}
