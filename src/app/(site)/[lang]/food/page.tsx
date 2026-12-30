import type { Metadata } from 'next'
import { getMenus, getT, type FoodMenu } from '@/lib/cms'
import { Picture } from '@/components/corporate/Shared'
import { SiteLink } from '@/components/ui/SiteLink'
import { isLang, type Lang } from '@/i18n/config'
import { alternates } from '@/lib/seo'
import { PageSections } from '@/blocks/PageSections'

type Props = { params: Promise<{ lang: string }> }
type T = Awaited<ReturnType<typeof getT>>

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params
  const l = isLang(lang) ? lang : 'en'
  const t = await getT(l)
  return {
    alternates: alternates('/food', l),
    title: { absolute: t('Food & Drink at Nicco Park | Menus and Prices') },
    description: t('Menus and prices at Nicco Park in Kolkata: Bowlers’ Den, Beach Café and Burger Korner, plus Indian, South Indian, Chinese and snacks.'),
  }
}

/** The old page's tabs, in order, under the outlet menu boards. */
const TABS = [
  { value: 'indian', label: 'Indian' },
  { value: 'chinese', label: 'Chinese' },
  { value: 'snacks', label: 'Snacks' },
] as const

const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')

export default async function FoodPage({ params }: Props) {
  const lang = (await params).lang as Lang
  const t = await getT(lang)
  const menus = await getMenus()
  const outlets = menus.filter((m) => m.tab === 'outlets')
  const tabs = TABS.map((tb) => ({ ...tb, items: menus.filter((m) => m.tab === tb.value) })).filter((tb) => tb.items.length)
  const jump = [...outlets.map((m) => ({ href: `#${slug(m.title)}`, label: m.title })), ...tabs.map((tb) => ({ href: `#${tb.value}`, label: tb.label }))]

  return (
    <>
      <section aria-labelledby="food-h" className="relative overflow-hidden bg-linear-to-br from-wet to-sea text-white">
        <div aria-hidden="true" className="dots pointer-events-none absolute inset-0 opacity-15" />
        <div className="wrap relative pt-10 pb-10 text-center md:pt-16 md:pb-14">
          <p className="eyebrow text-white/80">{t('Food & drink at Nicco Park')}</p>
          <h1 id="food-h" className="display mt-2 text-[clamp(52px,12vw,120px)] leading-[0.9]">
            {t('Food')}
          </h1>
          <nav aria-label={t('Menus')} className="mt-7 flex flex-wrap justify-center gap-2">
            {jump.map((j) => (
              <a key={j.href} href={j.href} className="inline-flex min-h-11 items-center rounded-full bg-white/15 px-4 font-semibold hover:bg-white/25">
                {t(j.label)}
              </a>
            ))}
          </nav>
        </div>
      </section>

      <p className="wrap pt-6 text-center text-muted">{t('All prices are inclusive of GST.')}</p>

      {outlets.map((m) => (
        <section key={m.id} id={slug(m.title)} aria-labelledby={`${slug(m.title)}-h`} className="wrap scroll-mt-32 pt-10 md:pt-14">
          <h2 id={`${slug(m.title)}-h`} className="h2 text-center [overflow-wrap:anywhere]">
            {t('{name} menu', { name: m.title })}
          </h2>
          {m.outlet && <p className="mt-1 text-center text-muted">{t(m.outlet)}</p>}
          <Board m={m} t={t} wide />
        </section>
      ))}

      {tabs.map((tb) => (
        <section key={tb.value} id={tb.value} aria-labelledby={`${tb.value}-h`} className="wrap scroll-mt-32 pt-12 md:pt-16">
          <h2 id={`${tb.value}-h`} className="h2 text-center">
            {t(tb.label)}
          </h2>
          <div className="mt-5 grid gap-5 lg:grid-cols-2">
            {tb.items.map((m) => (
              <div key={m.id}>
                <h3 className="text-center text-lg font-bold [overflow-wrap:anywhere]">{t(m.title)}</h3>
                <Board m={m} t={t} />
              </div>
            ))}
          </div>
        </section>
      ))}

      <section aria-labelledby="more-h" className="wrap pt-14 pb-4 md:pt-20">
        <div className="rounded-[28px] bg-lilac p-6 text-center md:p-8">
          <h2 id="more-h" className="h2">
            {t('Planning your day?')}
          </h2>
          <p className="mx-auto mt-2 max-w-[640px] text-ink-2">{t('Check today’s timings, the park map and how to get here.')}</p>
          <SiteLink href="/plan" className="mt-4 inline-flex min-h-12 items-center rounded-2xl border-2 border-ink px-5 font-bold">
            {t('Plan your visit')}
          </SiteLink>
        </div>
      </section>
      <PageSections slug="food" lang={lang} />
    </>
  )
}

/** The menu-board picture, framed, with the same dishes as text underneath (folded away). */
function Board({ m, t, wide }: { m: FoodMenu; t: T; wide?: boolean }) {
  const count = m.sections.reduce((n, s) => n + s.items.length, 0)
  return (
    // Never wider than the picture itself, so a small board isn't stretched.
    <div className="mx-auto mt-4" style={m.board ? { maxWidth: Math.min(m.board.width, wide ? 1100 : m.board.width) } : undefined}>
      {m.board && (
        <a href={m.board.url} target="_blank" rel="noopener" className="block overflow-hidden rounded-[22px] border-4 border-white bg-white shadow-[0_24px_50px_-24px_rgba(16,20,24,0.45)]">
          <Picture
            pic={{ ...m.board, alt: '' }}
            alt={t('{name} menu with prices', { name: t(m.title) })}
            className="h-auto w-full"
            sizes={wide ? '(min-width: 1148px) 1100px, 100vw' : '(min-width: 1024px) 50vw, 100vw'}
          />
        </a>
      )}
      {count > 0 && (
        <details className="mt-2 rounded-2xl bg-ground px-4 py-2">
          <summary className="flex min-h-11 cursor-pointer items-center font-semibold">{t('Read this menu as text')}</summary>
          <div className="pb-2">
            {m.sections.map((sec, i) => (
              <div key={i} className="mt-2">
                {sec.heading && <h4 className="eyebrow mb-1 text-muted">{t(sec.heading)}</h4>}
                <ul>
                  {sec.items.map((it, j) => (
                    <li key={j} className="flex items-baseline gap-2.5 border-b border-line py-2 last:border-0">
                      <Diet diet={it.diet} t={t} />
                      <span className="min-w-0 flex-1 [overflow-wrap:anywhere]">{it.name}</span>
                      {it.price != null && <span className="shrink-0 font-bold tabular-nums">₹{it.price}</span>}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </details>
      )}
    </div>
  )
}

/** The Indian veg / non-veg mark: a square with a dot, green or red. */
function Diet({ diet, t }: { diet: 'veg' | 'nonveg' | 'none'; t: T }) {
  if (diet === 'none') return <span aria-hidden="true" className="inline-block size-3.5 shrink-0" />
  const veg = diet === 'veg'
  return (
    <span role="img" aria-label={veg ? t('Veg') : t('Non-veg')} className={`relative top-0.5 inline-flex size-3.5 shrink-0 items-center justify-center rounded-[3px] border-2 ${veg ? 'border-dry-ink text-dry-ink' : 'border-alert text-alert'}`}>
      <span className="size-1.5 rounded-full bg-current" />
    </span>
  )
}
