import { Baby, Car, CarTaxiFront, Clock, DoorOpen, Download, MapPin, Snowflake, Ticket, TrainFront, TrainFrontTunnel, UtensilsCrossed, Waves } from 'lucide-react'
import type { Metadata } from 'next'
import { getFaqs, getFood, getParkMap, getRoutes, getSiteSettings, getTips, getT } from '@/lib/cms'
import { Img } from '@/components/ui/Img'
import { SiteLink } from '@/components/ui/SiteLink'
import { isLang, type Lang } from '@/i18n/config'
import { alternates } from '@/lib/seo'
import { PageSections } from '@/blocks/PageSections'

type Props = { params: Promise<{ lang: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params
  const t = await getT(isLang(lang) ? lang : 'en')
  return {
    alternates: alternates('/plan', isLang(lang) ? lang : 'en'),
  title: { absolute: t('Nicco Park Tickets, Timings & Location | Plan Your Visit') },
  description: t('Plan your Nicco Park visit with ticket information, opening hours, location, directions, visitor facilities and frequently asked questions.'),
}
}

const HOUR_BAR = { dry: 'border-l-[#2BD17E]', wet: 'border-l-[#3FA2FF]', bowl: 'border-l-[#B78BFF]', snow: 'border-l-[#9CC4FF]', neutral: 'border-l-yellow' } as const
const FOOD_BG = { yellow: 'bg-yellow-soft', wet: 'bg-wet-soft', neutral: 'bg-ground', bowl: 'bg-bowl-soft' } as const
const ROUTE_ICON = [TrainFrontTunnel, TrainFront, Car, CarTaxiFront]

const HERO = { url: '/images/hero.jpg', alt: 'Aerial view of Nicco Park', width: 1024, height: 576 }
const DIRECTIONS = 'https://www.google.com/maps/search/?api=1&query=Nicco+Park+Salt+Lake+Kolkata'

/** From the park's Rules & Regulations and Snow Park terms (the full text is linked below them). */
const RULES = [
  {
    title: 'Entry and conduct',
    bg: 'bg-cream',
    items: [
      'Bags and belongings are checked at the entrance.',
      'Outside food, alcohol and pets aren’t allowed. Intoxicated guests can’t enter.',
      'Carrying or wearing colours isn’t allowed.',
      'Smoking only in the marked areas.',
      'Keep your place in ride queues; friends can’t join you in the line.',
    ],
  },
  {
    title: 'Dress code',
    bg: 'bg-wet-soft',
    items: [
      'Wear polyester or nylon clothes (t-shirts, shorts, swimsuits) on water rides.',
      'Sarees, salwars, dupattas, formal trousers, shirts, burkhas, school uniforms, denim and cargos aren’t allowed in the water park or on some high-thrill rides.',
      'No scarves or shawls on rides.',
    ],
  },
  {
    title: 'Ride restrictions',
    bg: 'bg-lilac',
    items: [
      'Some rides have height and weight limits for safety; the ride staff will tell you.',
      'Pregnant women, heart patients and anyone with high blood pressure or epilepsy should avoid fast rides.',
      'Rides can close at any time for safety or technical reasons.',
    ],
  },
  {
    title: 'Safety',
    bg: 'bg-dry-soft',
    items: [
      'Follow the ride operators, lifeguards and the instructions at each ride.',
      'The pools are shallow: never dive.',
      'Keep an eye on children; they must be with an adult.',
      'Snow Park is kept below minus 5°C. Pregnant women aren’t allowed in, and guests with medical conditions should check with a doctor first.',
    ],
  },
] as const

export default async function PlanPage({ params }: Props) {
  const lang = (await params).lang as Lang
  const t = await getT(lang)
  const [site, faqs, food, tips, routes, map] = await Promise.all([getSiteSettings(lang), getFaqs(lang), getFood(lang), getTips(lang), getRoutes(lang), getParkMap(lang)])
  const hoursOf = (tone: 'dry' | 'wet' | 'snow') => site.hours.filter((h) => h.tone === tone)
  return (
    <>
      <section aria-labelledby="p-h" className="relative overflow-hidden bg-ink text-white">
        {/* The aerial photo is small, so it is shown framed near its real size over a blurred wash of itself. */}
        <div aria-hidden="true" className="absolute inset-0 scale-110 opacity-35 blur-2xl">
          <Img media={HERO} fill sizes="100vw" alt="" />
        </div>
        <div className="wrap relative grid items-center gap-8 pt-10 pb-10 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] md:pt-16 md:pb-16">
          <div>
            <p className="eyebrow text-yellow">{t('Plan your visit')}</p>
            <h1 id="p-h" className="display mt-2 text-[clamp(40px,8vw,88px)] leading-[0.9] [overflow-wrap:anywhere]">
              {t('Everything you need before you arrive.')}
            </h1>
            <p className="mt-4 max-w-[560px] text-lg leading-relaxed text-white/85 md:text-xl">
              {t('Timings, tickets, park rules, facilities and how to get here, all in one place. A little planning means more time on the rides.')}
            </p>
            <div className="mt-6 flex flex-wrap gap-2.5">
              <SiteLink href="/offers#tickets" className="inline-flex min-h-14 items-center rounded-2xl bg-white px-6 font-bold text-ink">
                {t('See tickets & prices')}
              </SiteLink>
              <a href="#status" className="inline-flex min-h-14 items-center rounded-2xl border-2 border-white px-5 font-bold">
                {t("Today's timings")}
              </a>
            </div>
          </div>
          <div className="mx-auto w-full max-w-[600px] overflow-hidden rounded-[24px] border-4 border-white shadow-[0_30px_60px_-20px_rgba(0,0,0,0.6)] md:rotate-1 md:rounded-[28px]">
            <Img media={HERO} priority sizes="(min-width: 768px) 600px, 92vw" className="h-auto w-full" />
          </div>
        </div>
      </section>

      <nav aria-label={t("On this page")} className="wrap flex flex-wrap gap-2 pt-6">
        {[
          ['#status', "Today's status"],
          ['#essentials', 'Visitor essentials'],
          ['#rules', 'Park rules & safety'],
          ['#reach', 'Getting here'],
          ['#map', 'Park map'],
          ['#food', 'Food & drink'],
          ['#good-to-know', 'Good to know'],
          ['#faq', 'FAQ'],
        ].map(([h, l]) => (
          <a key={h} href={h} className="inline-flex min-h-11 items-center rounded-full bg-ground px-4 font-semibold hover:bg-line">
            {t(l)}
          </a>
        ))}
      </nav>

      <section id="status" aria-labelledby="st-h" className="wrap scroll-mt-32 pt-6">
        <div className="grid gap-6 rounded-[24px] bg-ink p-5 text-white md:grid-cols-[1fr_1.4fr] md:rounded-[28px] md:p-9">
          <div>
            <p className="flex items-center gap-2 font-bold text-[#2BD17E]">
              <span aria-hidden="true" className="size-2.5 rounded-full bg-[#2BD17E]" />
              {t("Open today")}
            </p>
            <h2 id="st-h" className="display mt-2 text-[34px] md:text-[48px]">
              {t("Today's timings & ride status")}
            </h2>
            <p className="mt-3 text-subtle">{t("Open every day except Dol Yatra. Re-entry isn't allowed.")}</p>
            <p className="mt-2 text-subtle">
              <strong className="text-white">{t('All Snow Park tickets:')}</strong> {t('Entry will be on a first-come, first-served basis only.')}
            </p>
          </div>
          <dl className="grid gap-2.5 sm:grid-cols-2">
            {site.hours.map((h) => (
              <div key={h.label} className={`rounded-2xl border-l-4 bg-white/8 px-4 py-3 ${HOUR_BAR[h.tone ?? 'neutral']}`}>
                <dt className="text-[13px] text-subtle">{t(h.label)}</dt>
                <dd className="text-lg font-bold">{t(h.value)}</dd>
              </div>
            ))}
            {site.snowSlots.length > 0 && (
              <div className="rounded-2xl border-l-4 border-l-[#9CC4FF] bg-white/8 px-4 py-3 sm:col-span-2">
                <dt className="text-[13px] text-subtle">{t('Snow Park session times')}</dt>
                <dd className="mt-2 flex flex-wrap gap-1.5">
                  {site.snowSlots.map((s) => (
                    <span key={s} className="rounded-full bg-white/12 px-3 py-1 text-sm font-bold whitespace-nowrap">
                      {s}
                    </span>
                  ))}
                </dd>
              </div>
            )}
            {site.alerts.map((a) => (
              <div key={a.title} className="rounded-2xl border-l-4 border-l-alert bg-[#3A1A10] px-4 py-3">
                <dt className="text-[13px] text-[#F3B9A6]">{t("Closed for maintenance")}</dt>
                <dd className="text-lg font-bold">{t(a.title.replace(' closed today', ''))}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section id="essentials" aria-labelledby="es-h" className="wrap scroll-mt-32 pt-12 md:pt-16">
        <div className="mb-5 grid gap-3 md:grid-cols-[1fr_1fr] md:items-end">
          <h2 id="es-h" className="h2">
            {t('Visitor essentials')}
          </h2>
          <p className="text-muted">{t('The things guests ask about most, in one glance. Timings can change on special days, so check the status above before you set out.')}</p>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          <Essential icon={Clock} title={t('Gate & ride timings')} hours={hoursOf('dry')} t={t}>
            {t("Open every day except Dol Yatra. Re-entry isn't allowed.")}
          </Essential>
          <Essential icon={Waves} title={t('Wet-O-Wild water park')} hours={hoursOf('wet')} t={t}>
            {t('Wear polyester or nylon swimwear on water rides. Lockers, towels and swimwear can be rented inside.')}
          </Essential>
          <Essential icon={Snowflake} title={t('Snow Park')} hours={hoursOf('snow')} t={t}>
            {t('Entry is first-come, first-served. Jackets, snow boots and gloves are provided; wear socks.')}{' '}
            <SiteLink href="/snow-park-terms-and-conditions" className="font-semibold text-ink underline">
              {t('Snow Park terms')}
            </SiteLink>
          </Essential>
          <Essential icon={UtensilsCrossed} title={t('Food court')} hours={site.hours.filter((h) => h.tone === 'neutral')} t={t}>
            {t('Outside food and drinks aren’t allowed, and there’s plenty to eat inside.')}{' '}
            <SiteLink href="/food" className="font-semibold text-ink underline">
              {t('See menus and prices')}
            </SiteLink>
          </Essential>
          <Essential icon={Ticket} title={t('Ticket conditions')} t={t}>
            {t('One person per ticket, valid for the date booked. Tickets are non-transferable and non-refundable. Book online and save 10%.')}
          </Essential>
          <Essential icon={Baby} title={t('Children')} t={t}>
            {t('Under 80 cm tall go free; 80 cm and taller pay the standard price. Children must be with an adult at all times.')}
          </Essential>
        </div>
      </section>

      <section id="rules" aria-labelledby="ru-h" className="wrap scroll-mt-32 pt-12 md:pt-16">
        <h2 id="ru-h" className="h2">
          {t('Park rules & safety')}
        </h2>
        <p className="mt-2 max-w-[720px] text-muted">{t('A few rules keep the day safe and fun for everyone. Please follow the ride operators, lifeguards and the signs at each ride.')}</p>
        <div className="mt-5 grid gap-3 md:grid-cols-2">
          {RULES.map((g) => (
            <div key={g.title} className={`rounded-[22px] p-5 md:p-6 ${g.bg}`}>
              <h3 className="text-xl font-bold">{t(g.title)}</h3>
              <ul className="mt-2 list-disc space-y-1.5 pl-5 leading-snug">
                {g.items.map((it) => (
                  <li key={it}>{t(it)}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <p className="mt-4 flex flex-wrap gap-x-5 gap-y-2 font-semibold">
          <SiteLink href="/rules-regulations" className="underline">
            {t('Read the full Rules & Regulations')}
          </SiteLink>
          <SiteLink href="/snow-park-terms-and-conditions" className="underline">
            {t('Snow Park Terms & Conditions')}
          </SiteLink>
        </p>
      </section>

      <section id="reach" aria-labelledby="re-h" className="wrap scroll-mt-32 pt-12 md:pt-16">
        <div className="mb-5 grid gap-4 md:grid-cols-[1fr_auto] md:items-end">
          <div>
            <h2 id="re-h" className="h2">
              {t('Your day out is closer than you think')}
            </h2>
            <p className="mt-2 flex items-start gap-2 text-lg text-ink-2">
              <MapPin size={22} aria-hidden="true" className="mt-1 flex-none text-coral-ink" />
              <span>
                {t('Nicco Park')}, {site.address.join(', ')}
              </span>
            </p>
          </div>
          <a href={DIRECTIONS} target="_blank" rel="noopener" className="inline-flex min-h-12 items-center justify-center rounded-2xl bg-ink px-5 font-bold text-white">
            {t('Open directions')}
          </a>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {routes.map((r, i) => {
            const Icon = ROUTE_ICON[i] ?? Car
            return (
              <div key={r.title} className="rounded-[22px] border border-line p-5 md:p-6">
                <Icon size={26} aria-hidden="true" className="mb-3 text-dry" />
                <strong className="block text-xl">{t(r.title)}</strong>
                <span className="mt-1.5 block leading-relaxed text-muted">{t(r.body)}</span>
              </div>
            )
          })}
        </div>
      </section>

      <section id="map" aria-labelledby="map-h" className="wrap scroll-mt-32 pt-12 md:pt-16">
        <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
          <h2 id="map-h" className="h2">
            {t("Find your way")}
          </h2>
          {map && (
            <a href={map.url} download className="inline-flex items-center gap-2 font-bold underline">
              <Download size={18} aria-hidden="true" />
              {map.image ? t('Download the park map') : t('Download the park map (PDF)')}
            </a>
          )}
        </div>
        {map?.image ? (
          <a href={map.url} target="_blank" rel="noopener" className="block overflow-hidden rounded-[24px] border border-line bg-white md:rounded-[28px]">
            <Img media={map.image} sizes="(min-width: 1280px) 1232px, 100vw" className="h-auto w-full" />
          </a>
        ) : (
        <div
          role="img"
          aria-label={t("Simplified park map: main gate at the bottom, Dry Park in the centre, Wet-O-Wild on the left, Super Bowl and Snow Park on the right, food court beside the gate, lake at the top")}
          className="grid grid-cols-2 gap-2.5 rounded-[24px] bg-[#E9EEE4] p-3 md:grid-cols-6 md:grid-rows-[70px_150px_110px_70px] md:gap-3 md:rounded-[28px] md:p-5"
        >
          <div className="col-span-2 grid min-h-14 place-items-center rounded-full bg-[#BFE0F5] font-bold text-wet-ink md:col-span-6">{t("Lake · Paddle boats")}</div>
          <div className="col-span-2 rounded-2xl bg-wet p-4 text-white md:col-span-2 md:row-span-2">
            <strong className="display block text-[26px] md:text-[30px]">{t("Wet-O-Wild")}</strong>
            <span className="text-sm">{t("Tornado Funnel · Thunder Bowl · Aqua Drop · Wave Pool · Pirate Bay · Beach Café")}</span>
          </div>
          <div className="col-span-2 rounded-2xl bg-dry p-4 text-white md:col-span-2 md:row-span-2">
            <strong className="display block text-[26px] md:text-[30px]">{t("Dry Park")}</strong>
            <span className="text-sm">{t("Cyclone · Sky Diver · Pirate Ship · Moon Raker · Eiffel Tower · MiG-21 · Children's Corner · Toy Train loop")}</span>
          </div>
          <div className="rounded-2xl bg-bowl p-4 text-white md:col-span-2">
            <strong className="display block text-[24px]">{t("Super Bowl")}</strong>
            <span className="text-sm">{t("Lanes · Pool · Bowlers' Den")}</span>
          </div>
          <div className="rounded-2xl bg-snow-soft p-4 text-snow-ink md:col-span-2">
            <strong className="display block text-[24px]">{t("Snow Park")}</strong>
            <span className="text-sm">{t("Snow slides, climbing and a disco zone")}</span>
          </div>
          <div className="grid min-h-14 place-items-center rounded-2xl bg-yellow p-2 text-center font-bold md:col-span-3">{t("Food Court · Lakeside Café · Xpress Bytes · Momo Stop")}</div>
          <div className="flex min-h-14 items-center justify-center gap-2 rounded-2xl bg-ink font-bold text-white md:col-span-3">
            <DoorOpen size={18} aria-hidden="true" />
            {t("Main gate")}
          </div>
        </div>
        )}
        {map?.image ? (
          <p className="mt-2 text-sm text-muted">{t('Tap the map to open it full size.')}</p>
        ) : (
          <p className="mt-2 text-sm text-muted">{t("Illustrative layout for the demo, not the real map.")}</p>
        )}
      </section>

      <section id="food" aria-labelledby="fo-h" className="wrap scroll-mt-32 pt-12 md:pt-16">
        <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
          <h2 id="fo-h" className="h2">
            {t('Food & drink')}
          </h2>
          <SiteLink href="/food" className="inline-flex min-h-11 items-center font-bold underline">
            {t('See menus and prices')}
          </SiteLink>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {food.map((f) => (
            <div key={f.name} className={`rounded-[22px] p-5 ${FOOD_BG[f.tone]}`}>
              <strong className="block text-xl">{t(f.name)}</strong>
              <span className="text-sm text-muted">{t(f.where)}</span>
              <p className="mt-2.5 leading-snug">{t(f.blurb)}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="good-to-know" aria-labelledby="gk-h" className="wrap scroll-mt-32 pt-12 md:pt-16">
        <h2 id="gk-h" className="h2 mb-5">
          {t("Good to know")}
        </h2>
        <ul className="grid border-t-2 border-ink md:grid-cols-2 md:gap-x-8">
          {tips.map((tip) => (
            <li key={tip.title} className="border-b border-line py-4">
              <strong className="block text-lg">{t(tip.title)}</strong>
              <span className="text-muted">{t(tip.body)}</span>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="bk-h" className="wrap pt-12 md:pt-16">
        <div className="dots relative overflow-hidden rounded-[28px] bg-coral p-6 text-white md:p-10">
          <h2 id="bk-h" className="display text-[clamp(32px,5vw,56px)] leading-[0.95] [overflow-wrap:anywhere]">
            {t('Skip the ticket queue. Book online.')}
          </h2>
          <ul className="mt-4 grid max-w-[760px] gap-2 text-lg md:grid-cols-3 md:gap-4">
            <li>{t('Online tickets cost 10% less than at the gate.')}</li>
            <li>{t('Online booking closes the night before, so book today for tomorrow.')}</li>
            <li>{t('Collect your wristbands at the Online Booking Counter near the Main Gate.')}</li>
          </ul>
          <SiteLink href="/offers#tickets" className="mt-6 inline-flex min-h-14 items-center rounded-2xl bg-white px-6 font-bold text-ink">
            {t('See tickets & prices')}
          </SiteLink>
        </div>
      </section>

      <section id="faq" aria-labelledby="fq-h" className="wrap grid scroll-mt-32 gap-6 pt-12 pb-16 md:grid-cols-[1fr_1.6fr] md:pt-16 md:pb-24">
        <div>
          <h2 id="fq-h" className="h2">
            {t("Questions")}
          </h2>
          <p className="mt-3 text-lg text-muted">
            {t('Still stuck? WhatsApp us or call')}{' '}
            <a href={`tel:${site.phone.tel}`} className="font-bold text-wet underline">
              {site.phone.display}
            </a>
            .
          </p>
        </div>
        <div className="flex flex-col gap-2.5">
          {faqs.map((f, i) => (
            <details key={f.q} open={i === 0} className="group rounded-[18px] border border-line bg-white">
              <summary className="flex min-h-15 cursor-pointer list-none items-center justify-between gap-3 px-5 py-3.5 text-[17px] font-bold [&::-webkit-details-marker]:hidden">
                {t(f.q)}
                <span aria-hidden="true" className="text-2xl leading-none font-medium transition group-open:rotate-45">
                  +
                </span>
              </summary>
              <p className="px-5 pb-5 leading-relaxed text-ink-2">{t(f.a)}</p>
            </details>
          ))}
        </div>
      </section>
      <PageSections slug="plan" lang={lang} />
    </>
  )
}

type Hours = { label: string; value: string }[]
function Essential({ icon: Icon, title, hours, t, children }: { icon: typeof Clock; title: string; hours?: Hours; t: Awaited<ReturnType<typeof getT>>; children: React.ReactNode }) {
  return (
    <div className="rounded-[22px] border border-line bg-white p-5 md:p-6">
      <h3 className="flex items-center gap-2.5 text-xl font-bold">
        <span aria-hidden="true" className="grid size-10 flex-none place-items-center rounded-full bg-ground">
          <Icon size={20} />
        </span>
        {title}
      </h3>
      {hours && hours.length > 0 && (
        <dl className="mt-3 grid gap-1">
          {hours.map((h) => (
            <div key={h.label} className="flex flex-wrap justify-between gap-x-3">
              <dt className="text-muted">{t(h.label)}</dt>
              <dd className="font-bold whitespace-nowrap">{t(h.value)}</dd>
            </div>
          ))}
        </dl>
      )}
      <p className="mt-3 leading-snug text-ink-2">{children}</p>
    </div>
  )
}
