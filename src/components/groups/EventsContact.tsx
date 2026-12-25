'use client'

import { Mail } from 'lucide-react'
import { useLang } from '@/i18n/LangProvider'
import { useSiteData } from '@/lib/site-data'

/**
 * "Questions? Email the events team": the address set in CMS → Site settings →
 * Events enquiries email (falls back to the main email). Works on the static site.
 */
export function EventsContact({ text = 'Planning a party, an event or a group day? Email our events team:', className = '' }: { text?: string; className?: string }) {
  const { t } = useLang()
  const { settings } = useSiteData()
  const email = settings.eventsEmail || settings.email
  if (!email) return null
  return (
    <p className={'flex flex-wrap items-center gap-x-2 gap-y-1 text-[17px] leading-snug ' + className}>
      <Mail size={18} aria-hidden="true" className="flex-none" />
      <span>{t(text)}</span>
      <a href={`mailto:${email}`} className="font-bold underline underline-offset-4 [overflow-wrap:anywhere]">
        {email}
      </a>
    </p>
  )
}
