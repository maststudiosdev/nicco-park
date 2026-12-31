'use client'

import Link from 'next/link'
import type { ComponentProps } from 'react'
import { withLang } from '@/i18n/config'
import { useLang } from '@/i18n/LangProvider'
import { gaEvent } from '@/lib/analytics'
import { attribution, track } from '@/lib/attribution'
import { resolveHref, withCampaign } from '@/lib/booking/handover'
import { useSiteDataOptional } from '@/lib/site-data'

const STATIC = process.env.NEXT_PUBLIC_STATIC === '1'
// Static copy on a host that serves /en/groups from en/groups.html (Apache with our .htaccess).
const PRETTY = process.env.NEXT_PUBLIC_PRETTY_URLS === '1'

/**
 * Static preview build only: every page is a plain .html file on a simple
 * file host, so "/bn/book" becomes "/bn/book.html" and navigation is a normal
 * page load. Everywhere else hrefs are left as they are, including a static
 * copy built with NEXT_PUBLIC_PRETTY_URLS=1 for Apache, where .htaccess maps
 * /bn/book to bn/book.html.
 */
export function staticHref(href: string) {
  if (!STATIC || PRETTY || !href.startsWith('/') || href.startsWith('//')) return href
  const [pathAndQuery, hash] = href.split('#')
  const [path, query] = pathAndQuery.split('?')
  const file = path === '/' ? '/en.html' : `${path.replace(/\/$/, '')}.html`
  return `${file}${query ? `?${query}` : ''}${hash ? `#${hash}` : ''}`
}

/** Full href for an internal path in the current language. */
export function useHref() {
  const { lang } = useLang()
  return (href: string) => staticHref(withLang(href, lang))
}

type Props = Omit<ComponentProps<typeof Link>, 'href'> & { href: string }

/**
 * Internal link: adds the current language prefix ("/book" → "/bn/book").
 *
 * While booking is handed over to the ticketing site, a "/book?ticket=…" link
 * becomes that ticket's page there (same tab), and a bare "/book" becomes the
 * ticket chooser. Campaign tags are added at click time, and the click is
 * recorded as the website's conversion.
 */
export function SiteLink({ href, ...rest }: Props) {
  const { lang } = useLang()
  const site = useSiteDataOptional()
  const to = resolveHref(href, site?.catalog.tickets ?? [], site?.ticketing)
  if (to.external) {
    const { ticket, type } = to.external
    const { prefetch: _p, replace: _r, scroll: _s, shallow: _sh, onClick, ...a } = rest as Props & { shallow?: boolean }
    return (
      <a
        href={to.href}
        data-handover={`${ticket}:${type}`}
        {...(a as ComponentProps<'a'>)}
        onClick={(e) => {
          onClick?.(e as never)
          const at = attribution()
          e.currentTarget.href = withCampaign(to.href, (at.utmLast ?? at.utmFirst) as Record<string, string> | undefined, `${ticket}-${type}`)
          const tk = site?.catalog.tickets.find((x) => x.id === ticket)
          const price = (type === 'student' ? tk?.studentPrice : type === 'funFest' ? tk?.funFestPrice : (tk?.onlinePrice ?? tk?.price)) ?? tk?.price ?? 0
          track('begin_checkout', { campaign: at.campaign, variant: at.variant, props: { ticket, type, lang, from: window.location.pathname } })
          gaEvent('begin_checkout', { currency: 'INR', value: price, items: [{ item_id: ticket, item_name: tk?.name ?? ticket, item_variant: type, price, quantity: 1 }] })
        }}
      />
    )
  }
  const full = withLang(to.href, lang)
  if (STATIC) {
    const { prefetch: _p, replace: _r, scroll: _s, shallow: _sh, ...a } = rest as Props & { shallow?: boolean }
    return <a href={staticHref(full)} {...(a as ComponentProps<'a'>)} />
  }
  return <Link href={full} {...rest} />
}
