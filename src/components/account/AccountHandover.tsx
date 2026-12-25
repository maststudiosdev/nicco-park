'use client'

import { ExternalLink, Ticket } from 'lucide-react'
import { useLang } from '@/i18n/LangProvider'
import { useSiteData } from '@/lib/site-data'
import { SiteLink } from '../ui/SiteLink'

/**
 * "My Nicco" while booking is handed over: tickets are bought on the
 * ticketing site, so the booking, its confirmation and the account live
 * there. This page points to them.
 */
export function AccountHandover() {
  const { t } = useLang()
  const { ticketing, settings, whatsapp } = useSiteData()
  const base = ticketing.bookingUrl.replace(/\/+$/, '')
  let host = 'tickets.niccoparks.com'
  try {
    host = new URL(base).host
  } catch {}
  return (
    <div className="bg-ground">
      <div className="wrap py-8 md:py-14">
        <h1 className="display text-[clamp(44px,10vw,96px)] leading-[0.88]">{t('My bookings')}</h1>
        <section aria-labelledby="ah-h" className="mt-6 max-w-[760px] rounded-[24px] bg-white p-5 md:p-8">
          <h2 id="ah-h" className="text-[22px] leading-tight font-bold md:text-2xl">
            {t('Your tickets are on {site}', { site: host })}
          </h2>
          <p className="mt-3 text-lg leading-relaxed text-ink-2">
            {t('Tickets are booked and paid for on our ticketing site, so your booking confirmation and account are there too.')}
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href={`${base}/my-account/`} className="inline-flex min-h-14 items-center gap-2 rounded-2xl bg-ink px-6 font-bold text-white">
              {t('Log in on the ticketing site')}
              <ExternalLink size={18} aria-hidden="true" />
            </a>
            <SiteLink href="/offers#tickets" className="inline-flex min-h-14 items-center gap-2 rounded-2xl bg-yellow px-6 font-bold text-ink">
              <Ticket size={18} aria-hidden="true" />
              {t('Choose a ticket')}
            </SiteLink>
          </div>
          <p className="mt-6 text-ink-2">
            {t('Need help with a booking?')}{' '}
            <a href={whatsapp} {...(whatsapp.startsWith("https:") && { target: "_blank", rel: "noopener" })} className="font-bold underline underline-offset-4">
              {settings.whatsapp ? t('WhatsApp us') : t('Call {phone}', { phone: settings.phone.display })}
            </a>
          </p>
        </section>
      </div>
    </div>
  )
}
