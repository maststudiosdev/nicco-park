import { ExternalLink } from 'lucide-react'
import type { Metadata } from 'next'
import { getFood, getMenus, getT, type FoodMenu } from '@/lib/cms'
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
    description: t('Where to eat at Nicco Park in Kolkata: food outlets across the park, with menus and prices for burgers, rolls, thalis, South Indian, Chinese and snacks.'),
  }
}

const FOOD_BG = { yellow: 'bg-yellow-soft', wet: 'bg-wet-soft', neutral: 'bg-ground', bowl: 'bg-bowl-soft' } as const
const anchor = (m: FoodMenu) => `menu-${m.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')}`

export default async function FoodPage({ params }: Props) {
  const lang = (await params).lang as Lang
  const t = await getT(lang)
  const [outlets, menus] = await Promise.all([getFood(lang), getMenus()])
  const hero = menus.find((m) => /burger/i.test(m.title) && m.board)

  return (
    <>
      <section aria-labelledby="food-h" className="relative overflow-hidden bg-cream">
        <div aria-hidden="true" className="dots pointer-events-none absolute inset-0 opacity-40" />
        <div className="wrap relative grid items-center gap-8 pt-8 pb-10 md:grid-cols-2 md:pt-14 md:pb-14">
          <div>
            <p className="eyebrow text-coral-ink">{t('Food & drink at Nicco Park')}</p>
            <h1 id="food-h" className="display mt-2 text-[clamp(44px,9vw,96px)] leading-[0.9] [overflow-wrap:anywhere]">
              {t('Eat, drink, ride again')}
            </h1>
            <p className="mt-4 max-w-[560px] text-lg leading-relaxed text-ink-2 md:text-xl">
              {t('Burgers, rolls, thalis, dosas and Chinese, with places to eat in every part of the park. See where to eat, then check the menus and prices below.')}
            </p>
            <div className="mt-6 flex flex-wrap gap-2.5">
              <a href="#menus" className="inline-flex min-h-14 items-center rounded-2xl bg-ink px-6 font-bold text-white">
                {t('See the menus')}
              </a>
              <a href="#outlets" className="inline-flex min-h-14 items-center rounded-2xl border-2 border-ink px-5 font-bold">
                {t('Where to eat')}
              </a>
            </div>
          </div>
          {hero?.board && (
            <div className="mx-auto w-full max-w-[560px] overflow-hidden rounded-[24px] border-4 border-white bg-white shadow-[0_24px_50px_-24px_rgba(16,20,24,0.5)] md:rounded-[32px]">
              <Picture pic={{ url: hero.board, width: 1024, height: 768, alt: '' }} alt={t('{name} menu board', { name: hero.title })} className="h-auto w-full" sizes="(min-width: 768px) 560px, 100vw" />
            </div>
          )}
        </div>
      </section>

      {outlets.length > 0 && (
        <section id="outlets" aria-labelledby="out-h" className="wrap scroll-mt-32 pt-12 md:pt-16">
          <h2 id="out-h" className="h2 mb-5">
            {t('Where to eat')}
          </h2>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {outlets.map((f) => (
              <div key={f.name} className={`rounded-[22px] p-5 ${FOOD_BG[f.tone]}`}>
                <strong className="block text-xl">{t(f.name)}</strong>
                <span className="text-sm text-muted">{t(f.where)}</span>
                <p className="mt-2.5 leading-snug">{t(f.blurb)}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {menus.length > 0 && (
        <section id="menus" aria-labelledby="menus-h" className="wrap scroll-mt-32 pt-12 md:pt-16">
          <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
            <h2 id="menus-h" className="h2">
              {t('Menus and prices')}
            </h2>
            <p className="flex flex-wrap items-center gap-4 text-sm text-muted">
              <span className="inline-flex items-center gap-1.5">
                <Diet diet="veg" t={t} /> {t('Veg')}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Diet diet="nonveg" t={t} /> {t('Non-veg')}
              </span>
            </p>
          </div>
          <p className="max-w-[720px] text-muted">{t('Prices are in rupees and include GST, as printed on the menu boards in the park. They can change, so please check at the counter.')}</p>
          <nav aria-label={t('Menus')} className="mt-5 flex flex-wrap gap-2">
            {menus.map((m) => (
              <a key={m.id} href={`#${anchor(m)}`} className="inline-flex min-h-11 items-center rounded-full bg-ground px-4 font-semibold hover:bg-line">
                {t(m.title)}
              </a>
            ))}
          </nav>
          <div className="mt-6 grid gap-5">
            {menus.map((m) => (
              <MenuCard key={m.id} m={m} t={t} />
            ))}
          </div>
        </section>
      )}

      <section aria-labelledby="more-h" className="wrap pt-12 pb-4 md:pt-16">
        <div className="rounded-[28px] bg-lilac p-6 md:p-8">
          <h2 id="more-h" className="h2">
            {t('Planning your day?')}
          </h2>
          <p className="mt-2 max-w-[640px] text-ink-2">{t('Check today’s timings, the park map and how to get here.')}</p>
          <SiteLink href="/plan" className="mt-4 inline-flex min-h-12 items-center rounded-2xl border-2 border-ink px-5 font-bold">
            {t('Plan your visit')}
          </SiteLink>
        </div>
      </section>
      <PageSections slug="food" lang={lang} />
    </>
  )
}

function MenuCard({ m, t }: { m: FoodMenu; t: T }) {
  const id = anchor(m)
  return (
    <article id={id} aria-labelledby={`${id}-h`} className="scroll-mt-32 rounded-[26px] border border-line p-5 md:p-7">
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <div>
          <h3 id={`${id}-h`} className="display text-[28px] leading-tight [overflow-wrap:anywhere] md:text-[36px]">
            {t(m.title)}
          </h3>
          {m.outlet && <p className="text-muted">{t(m.outlet)}</p>}
        </div>
        {m.board && (
          <a href={m.board} target="_blank" rel="noopener" className="inline-flex min-h-11 items-center gap-1.5 font-semibold underline">
            {t('See the menu board')}
            <ExternalLink size={16} aria-hidden="true" />
          </a>
        )}
      </div>
      <div className={`mt-4 grid gap-x-8 gap-y-5 ${m.sections.length > 1 ? 'md:grid-cols-2' : ''}`}>
        {m.sections.map((sec, i) => (
          <div key={i}>
            {sec.heading && <h4 className="eyebrow mb-1 text-muted">{t(sec.heading)}</h4>}
            <ul className={m.sections.length === 1 ? 'md:columns-2 md:gap-x-8' : ''}>
              {sec.items.map((it, j) => (
                <li key={j} className="flex break-inside-avoid items-baseline gap-2.5 border-b border-line py-2.5">
                  <Diet diet={it.diet} t={t} />
                  <span className="min-w-0 flex-1 [overflow-wrap:anywhere]">{it.name}</span>
                  {it.price != null && <span className="shrink-0 font-bold tabular-nums">₹{it.price}</span>}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </article>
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
