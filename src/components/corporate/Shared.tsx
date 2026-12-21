import { Mail, Phone } from 'lucide-react'
import type { ReactNode } from 'react'
import type { Person, PictureRef } from '@/content/types'
import { SiteLink } from '@/components/ui/SiteLink'
import type { T } from '@/i18n/translate'


/** The five company pages copied from the old niccoparks.com, in menu order. */
export const CORPORATE_PAGES = [
  { href: '/investors', label: 'Investors' },
  { href: '/corporate', label: 'Corporate profile' },
  { href: '/projects', label: 'Projects' },
  { href: '/media-centre', label: 'Media centre' },
  { href: '/certifications', label: 'Certifications' },
] as const

/** Dark title band shared by the company pages, with the menu between them. */
export function CorporateHero({ t, current, eyebrow, title, lede, id, children }: { t: T; current: string; eyebrow: string; title: string; lede?: string; id: string; children?: ReactNode }) {
  return (
    <section aria-labelledby={id} className="relative overflow-hidden bg-ink text-white">
      <div aria-hidden="true" className="dots pointer-events-none absolute inset-0 opacity-10" />
      <div className="wrap relative pt-8 pb-10 md:pt-14 md:pb-14">
        <nav aria-label={t('Company pages')} className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-1">
          {CORPORATE_PAGES.map((p) => (
            <SiteLink
              key={p.href}
              href={p.href}
              aria-current={p.href === current ? 'page' : undefined}
              className={`inline-flex min-h-11 shrink-0 items-center rounded-full px-4 font-semibold whitespace-nowrap ${p.href === current ? 'bg-white text-ink' : 'bg-white/10 hover:bg-white/20'}`}
            >
              {t(p.label)}
            </SiteLink>
          ))}
        </nav>
        <p className="eyebrow mt-8 text-subtle">{t(eyebrow)}</p>
        <h1 id={id} className="display mt-2 text-[clamp(40px,9vw,96px)] leading-[0.9] [overflow-wrap:anywhere]">
          {t(title)}
        </h1>
        {lede && <p className="mt-4 max-w-[640px] text-lg leading-relaxed text-subtle md:text-xl">{t(lede)}</p>}
        {children}
      </div>
    </section>
  )
}

/**
 * A picture from the media library or from the old site's /wp-content/uploads/.
 * A plain <img>: these files are not on this server while the old site is still
 * live, so next/image can't resize them.
 */
export function Picture({ pic, alt, className, sizes }: { pic: PictureRef; alt: string; className?: string; sizes?: string }) {
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={pic.url} alt={alt} width={pic.width} height={pic.height} sizes={sizes} loading="lazy" decoding="async" className={className} />
}

/** Name, role and how to reach someone. */
export function PersonCard({ p, t, dark }: { p: Person; t: T; dark?: boolean }) {
  return (
    <div className={`rounded-[22px] p-5 md:p-6 ${dark ? 'bg-white/8' : 'border border-line bg-white'}`}>
      <p className="text-lg font-bold">{p.name}</p>
      {p.role && <p className={dark ? 'text-subtle' : 'text-muted'}>{t(p.role)}</p>}
      {p.address && <p className={`mt-2 text-sm ${dark ? 'text-subtle' : 'text-muted'}`}>{t(p.address)}</p>}
      <ul className="mt-3 grid gap-1.5">
        {p.phone && (
          <li>
            <a href={`tel:${p.phone.replace(/[^\d+]/g, '')}`} className="inline-flex min-h-11 items-center gap-2 font-semibold underline-offset-4 hover:underline">
              <Phone size={16} aria-hidden="true" />
              {p.phone}
            </a>
          </li>
        )}
        {p.email && (
          <li>
            <a href={`mailto:${p.email}`} className="inline-flex min-h-11 items-center gap-2 font-semibold [overflow-wrap:anywhere] underline-offset-4 hover:underline">
              <Mail size={16} aria-hidden="true" />
              {p.email}
            </a>
          </li>
        )}
      </ul>
    </div>
  )
}
