'use client'

import { Loader2, Ticket } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { preconnect } from 'react-dom'
import { useLang } from '@/i18n/LangProvider'
import { useSiteData } from '@/lib/site-data'

/**
 * While booking is handed over to the ticketing site, the ticket page there can take a few
 * seconds to open. This shows "Taking you to the ticket site…" as soon as a booking link is
 * clicked, so visitors know the click worked and don't click again. It also opens the
 * connection to the ticket site early (preconnect), which saves part of that wait.
 *
 * Works for every link to the ticketing site: SiteLink hand-overs (data-handover) and plain
 * links to its address. Clicks that open a new tab or window are left alone.
 */
export function HandoverOverlay() {
  const { t } = useLang()
  const { ticketing } = useSiteData()
  const [to, setTo] = useState<string | null>(null)
  const [slow, setSlow] = useState(false)
  const timer = useRef<number | undefined>(undefined)
  const origin = ticketing.mode === 'linkout' ? safeOrigin(ticketing.bookingUrl) : null
  if (origin) preconnect(origin)

  useEffect(() => {
    if (!origin) return
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
      const a = (e.target as Element | null)?.closest?.('a')
      if (!a || (a.target && a.target !== '_self') || a.hasAttribute('download')) return
      if (!a.hasAttribute('data-handover') && safeOrigin(a.href) !== origin) return
      // Read the address after SiteLink's own click handler has added the campaign tags.
      window.setTimeout(() => setTo(a.href), 0)
      window.clearTimeout(timer.current)
      timer.current = window.setTimeout(() => setSlow(true), 8000)
    }
    // Coming back with the browser's Back button restores this page from memory: hide the overlay.
    const onShow = () => {
      setTo(null)
      setSlow(false)
      window.clearTimeout(timer.current)
    }
    document.addEventListener('click', onClick)
    window.addEventListener('pageshow', onShow)
    return () => {
      document.removeEventListener('click', onClick)
      window.removeEventListener('pageshow', onShow)
      window.clearTimeout(timer.current)
    }
  }, [origin])

  if (!to) return null
  return (
    <div role="status" aria-live="assertive" className="fixed inset-0 z-[100] grid place-items-center bg-ink/70 p-4 backdrop-blur-sm">
      <div className="w-full max-w-[420px] rounded-[24px] border-2 border-ink bg-white p-6 text-center shadow-[8px_8px_0_0_var(--ink)]">
        <div className="mx-auto mb-4 grid size-16 place-items-center rounded-full bg-yellow">
          <Ticket size={28} aria-hidden="true" />
        </div>
        <p className="display text-[28px] leading-tight [overflow-wrap:anywhere]">{t('Taking you to the ticket site…')}</p>
        <p className="mt-2 text-[17px] leading-snug text-ink-2">{t('You’ll pick your date and pay on tickets.niccoparks.com. This can take a few seconds, so please don’t click again.')}</p>
        <Loader2 size={28} aria-hidden="true" className="mx-auto mt-5 animate-spin motion-reduce:animate-none" />
        {slow && (
          <p className="mt-4 text-sm text-muted">
            {t('Still waiting?')}{' '}
            <a href={to} className="font-bold text-ink underline underline-offset-4">
              {t('Open the ticket site')}
            </a>
          </p>
        )}
      </div>
    </div>
  )
}

function safeOrigin(url: string) {
  try {
    const u = new URL(url)
    return u.protocol === 'https:' ? u.origin : null
  } catch {
    return null
  }
}
