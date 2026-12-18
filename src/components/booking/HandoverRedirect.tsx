'use client'

import { useEffect } from 'react'
import { withLang } from '@/i18n/config'
import { useLang } from '@/i18n/LangProvider'
import { CHOOSER, resolveHref } from '@/lib/booking/handover'
import { useSiteData } from '@/lib/site-data'
import { SiteLink, staticHref } from '../ui/SiteLink'

/**
 * Shown in place of the booking and payment pages while booking is handed
 * over to the ticketing site: old links and bookmarks land here and are sent
 * on to the ticket they asked for, or to the ticket chooser.
 */
export function HandoverRedirect() {
  const { lang, t } = useLang()
  const { catalog, ticketing } = useSiteData()

  useEffect(() => {
    const to = resolveHref(`/book${window.location.search}`, catalog.tickets, ticketing)
    window.location.replace(to.external ? to.href : staticHref(withLang(to.href, lang)))
  }, [catalog.tickets, ticketing, lang])

  return (
    <div className="bg-ground">
      <div className="wrap min-h-[50vh] py-12 md:py-20">
        <h1 className="h2">{t('Taking you to tickets…')}</h1>
        <p className="mt-3 text-lg text-ink-2">
          <SiteLink href={CHOOSER} className="font-bold underline underline-offset-4">
            {t('Choose a ticket')}
          </SiteLink>
        </p>
      </div>
    </div>
  )
}
