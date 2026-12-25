import { sqliteAdapter } from '@payloadcms/db-sqlite'
import { nodemailerAdapter } from '@payloadcms/email-nodemailer'
import { bnIn } from '@payloadcms/translations/languages/bnIn'
import { en } from 'payload/i18n/en'
import { hi } from './payload/i18n/hi'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import fs from 'node:fs'
import path from 'node:path'
import { buildConfig, type CollectionConfig } from 'payload'
import sharp from 'sharp'
import { fileURLToPath } from 'node:url'
import { collections } from './payload/collections'
import { endpoints } from './payload/endpoints'
import { globals } from './payload/globals'
import { migrations } from './migrations'
import { auditAfterChange, auditAfterDelete, publishGuard } from './payload/hooks/audit'
import { hiddenUnless, type Area } from './payload/access'
import { revalidateAfterDelete } from './payload/hooks/revalidate'
import { withUploadHints } from './payload/blocks/design'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)
const dataDir = path.resolve(dirname, '..', 'data')
fs.mkdirSync(dataDir, { recursive: true })

/**
 * Every collection gets the change log; drafted ones also get the publish
 * check, and each is hidden from staff whose role can't see its area.
 */
/** Duplicating a document names the copy "… (copy)" so it's easy to tell apart. */
const withCopyTitle = (c: CollectionConfig): CollectionConfig => {
  const title = c.admin?.useAsTitle
  if (!title || !c.fields.some((f) => 'name' in f && f.name === 'slug')) return c
  return {
    ...c,
    fields: c.fields.map((f) =>
      'name' in f && f.name === title && (f.type === 'text' || f.type === 'textarea')
        ? { ...f, hooks: { ...f.hooks, beforeDuplicate: [({ value }: { value?: unknown }) => (typeof value === 'string' && value ? `${value} (copy)` : value)] } }
        : f,
    ),
  }
}

const withAudit = (c: CollectionConfig): CollectionConfig => {
  const area = (c.custom as { area?: Area } | undefined)?.area
  const admin = area ? { ...c.admin, hidden: c.admin?.hidden ?? hiddenUnless(area) } : c.admin
  return c.slug === 'audit-log'
    ? { ...c, admin }
    : {
        ...c,
        admin,
        hooks: {
          ...c.hooks,
          beforeChange: [...(c.hooks?.beforeChange ?? []), ...(c.versions ? [publishGuard] : [])],
          afterChange: [...(c.hooks?.afterChange ?? []), auditAfterChange],
          afterDelete: [...(c.hooks?.afterDelete ?? []), auditAfterDelete, ...(c.slug === 'users' ? [] : [revalidateAfterDelete])],
        },
      }
}

/* ------------------------------------------------------------------ */
/*  Production safety checks                                           */
/* ------------------------------------------------------------------ */

const PROD = process.env.NODE_ENV === 'production' && process.env.STATIC_EXPORT !== '1'
const PLACEHOLDER = /change-me|dev-only|^secret$|^password$/i

/**
 * The key that signs every staff login. With a missing or well-known value
 * anyone could forge an Admin session, so a production server refuses to
 * start without a real one.
 */
function payloadSecret() {
  const v = process.env.PAYLOAD_SECRET ?? ''
  if (PROD && (v.length < 32 || PLACEHOLDER.test(v)))
    throw new Error('PAYLOAD_SECRET in .env must be a private random value of at least 32 characters before the site runs in production. Create one with: openssl rand -hex 32')
  return v || 'dev-only-change-me-in-.env'
}

/** The site's own public addresses: the only origins whose pages may act with a staff login. */
const ORIGINS = [process.env.NEXT_PUBLIC_SERVER_URL, process.env.NEXT_PUBLIC_SITE_URL]
  .filter(Boolean)
  .map((u) => {
    try {
      return new URL(u as string).origin
    } catch {
      return ''
    }
  })
  .filter(Boolean)

export default buildConfig({
  serverURL: process.env.NEXT_PUBLIC_SERVER_URL || '',
  secret: payloadSecret(),
  // In production, a request from any other website can't use a staff member's login cookie.
  ...(PROD && ORIGINS.length ? { csrf: [...new Set(ORIGINS)] } : {}),
  admin: {
    user: 'users',
    avatar: 'default',
    importMap: { baseDir: path.resolve(dirname) },
    meta: { titleSuffix: ' · Nicco Park CMS', icons: [{ url: '/images/logo.png' }] },
    components: {
      graphics: { Logo: '@/payload/components/Brand#Logo', Icon: '@/payload/components/Brand#Icon' },
      beforeDashboard: ['@/payload/components/Welcome#Welcome'],
      afterNavLinks: ['@/payload/components/Brand#OpsNavLink'],
      views: {
        ops: { Component: '@/payload/views/OpsDashboard#OpsDashboard', path: '/ops', meta: { title: 'Operations' } },
        leads: { Component: '@/payload/views/LeadsInbox#LeadsInbox', path: '/leads', meta: { title: 'Leads' } },
        editor: { Component: '@/payload/views/VisualEditor#VisualEditorView', path: '/editor', meta: { title: 'Visual editor' } },
      },
    },
    livePreview: {
      breakpoints: [
        { label: 'Phone', name: 'mobile', width: 390, height: 844 },
        { label: 'Tablet', name: 'tablet', width: 768, height: 1024 },
        { label: 'Desktop', name: 'desktop', width: 1280, height: 860 },
      ],
    },
  },
  // The admin itself in English, Bengali or Hindi: each person picks theirs under Account.
  i18n: {
    supportedLanguages: { en, bn: bnIn, hi } as never,
    fallbackLanguage: 'en',
  },
  // Outgoing email (form notifications, password resets). Configure SMTP in .env;
  // without it, emails are printed to the server log instead of sent.
  email: process.env.SMTP_HOST
    ? nodemailerAdapter({
        defaultFromAddress: process.env.EMAIL_FROM || 'no-reply@niccoparks.com',
        defaultFromName: 'Nicco Park',
        transportOptions: {
          host: process.env.SMTP_HOST,
          port: Number(process.env.SMTP_PORT || 587),
          secure: process.env.SMTP_PORT === '465',
          // Mail servers that need no login (an internal relay) are sent none.
          ...(process.env.SMTP_USER ? { auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS } } : {}),
        } as never,
      })
    : undefined,
  localization: {
    locales: [
      { label: 'English', code: 'en' },
      { label: 'বাংলা (Bengali)', code: 'bn' },
      { label: 'हिन्दी (Hindi)', code: 'hi' },
    ],
    defaultLocale: 'en',
    fallback: true,
  },
  collections: collections.map(withCopyTitle).map(withAudit).map((c) => ({ ...c, fields: withUploadHints(c.fields, c.slug) })),
  globals: globals.map((g) => ({ ...g, fields: withUploadHints(g.fields, g.slug) })),
  endpoints,
  editor: lexicalEditor(),
  // CMS content only. Orders, scans, campaign events and leads live in the
  // separate operations database (src/ops/db.ts).
  db: sqliteAdapter({
    client: { url: process.env.DATABASE_URL || `file:${path.join(dataDir, 'cms.db')}`, authToken: process.env.DATABASE_AUTH_TOKEN },
    migrationDir: path.resolve(dirname, 'migrations'),
    // The schema is always built from migrations (dev and production alike),
    // so one database file works with `pnpm dev`, `pnpm build` and `pnpm start`.
    push: false,
  }),
  sharp,
  typescript: { outputFile: path.resolve(dirname, 'payload-types.ts') },
  graphQL: { disable: true },
  // Runs "Schedule publish" (e.g. a sale going live at midnight). Checks every minute.
  // On serverless hosting, call /api/payload-jobs/run from a cron instead.
  jobs: {
    autoRun: [{ cron: '* * * * *', queue: 'default' }],
    shouldAutoRun: () => process.env.STATIC_EXPORT !== '1',
    tasks: [
      {
        // Yesterday's leads by email, every morning at 9:00 India time (03:30 UTC).
        slug: 'leadsDigest',
        schedule: [{ cron: '0 30 3 * * *', queue: 'default' }],
        handler: async ({ req }) => {
          const { sendDigest } = await import('./payload/endpoints')
          await sendDigest(req.payload)
          return { output: {} }
        },
      },
    ],
  },
  async onInit(payload) {
    // Bring the database schema up to date (creates it on the first run).
    await payload.db.migrate({ migrations: migrations as never })
    // The first Admin, from .env (ADMIN_EMAIL + ADMIN_PASSWORD), so a new production site is
    // never waiting for "whoever opens /admin first" to become its Admin.
    try {
      const email = process.env.ADMIN_EMAIL?.trim().toLowerCase()
      const password = process.env.ADMIN_PASSWORD ?? ''
      if ((await payload.count({ collection: 'users' })).totalDocs === 0) {
        if (email && password.length >= 12) {
          await payload.create({ collection: 'users', data: { name: 'Admin', email, password, role: 'admin' } as never, context: { bootstrap: true } })
          payload.logger.info(`[cms] created the first Admin account for ${email}. Remove ADMIN_PASSWORD from .env now.`)
        } else if (PROD) {
          payload.logger.warn('[cms] No staff accounts yet. Set ADMIN_EMAIL and ADMIN_PASSWORD (12+ characters) in .env and restart to create the Admin. The public "create first user" screen is off in production.')
        }
      }
    } catch (e) {
      payload.logger.error({ err: e }, '[cms] could not create the first Admin account')
    }
    // First run on a fresh database: load the park's content so the site works immediately.
    if (process.env.AUTO_SEED === '0') return
    const { totalDocs } = await payload.count({ collection: 'pages' })
    if (totalDocs === 0) {
      const { seed } = await import('./payload/seed')
      await seed(payload)
    }
    // New interface strings from developers become editable in Settings → Interface text.
    if (totalDocs > 0) {
      // Sites that existed before the corporate & investor pages: load their content once.
      const { corporateMissing, ensureRedirects, fixFooterInvestors, seedCorporate } = await import('./payload/seed/corporate')
      if (await corporateMissing(payload)) await seedCorporate(payload)
      const redirects = await ensureRedirects(payload)
      if (redirects) payload.logger.info(`[cms] added ${redirects} redirects from old niccoparks.com addresses`)
      const { ensureLegalPages, fixFooterLegal } = await import('./payload/seed/legal')
      const legal = await ensureLegalPages(payload)
      if (legal) payload.logger.info(`[cms] added ${legal} legal pages`)
      if (await fixFooterLegal(payload)) payload.logger.info('[cms] footer: legal links now point to the legal pages')
      if (await fixFooterInvestors(payload)) payload.logger.info('[cms] footer: Investors now links to the investor pages')
      // Ride photos added to the starter content later: fill rides that still have none.
      const { unpublishStaleEvents } = await import('./payload/seed/stale-events')
      const stale = await unpublishStaleEvents(payload)
      if (stale) payload.logger.info(`[cms] unpublished ${stale} out-of-season events`)
      const { fillParkMap, fillRidePhotos, fillWorldVideos, fixMovedRides } = await import('./payload/seed/starter-photos')
      const photos = await fillRidePhotos(payload)
      if (photos) payload.logger.info(`[cms] added photos to ${photos} rides`)
      if (await fillParkMap(payload)) payload.logger.info('[cms] added the park map')
      const { applyContentFixes } = await import('./payload/seed/content-fixes')
      const fixes = await applyContentFixes(payload)
      if (fixes) payload.logger.info(`[cms] applied ${fixes} content corrections`)
      const moved = await fixMovedRides(payload)
      if (moved) payload.logger.info(`[cms] moved ${moved} rides to their right park`)
      const videos = await fillWorldVideos(payload)
      if (videos) payload.logger.info(`[cms] added videos to ${videos} worlds`)
      const { fillBowlPhone, fillEventsEmail, fillWhatsapp } = await import('./payload/seed/contacts')
      if (await fillBowlPhone(payload)) payload.logger.info('[cms] set the Super Bowl phone')
      if (await fillWhatsapp(payload)) payload.logger.info('[cms] set the WhatsApp number')
      if (await fillEventsEmail(payload)) payload.logger.info('[cms] set the events enquiries email')
      const { syncTranslations } = await import('./payload/seed')
      // `next build` starts several workers at once, and each runs this. Only one can insert the
      // new strings; for the others a locked database or a duplicate row is expected, not fatal.
      try {
        const added = await syncTranslations(payload)
        if (added) payload.logger.info(`[cms] added ${added} new interface strings`)
      } catch (e) {
        payload.logger.warn(`[cms] interface strings not synced this time (another process is doing it): ${(e as Error).message.split('\n')[0].slice(0, 120)}`)
      }
    }
    // Demo bookings, scans and A/B traffic for the Operations dashboard. On while developing
    // (OPS_DEMO_DATA=0 to skip); in production only when OPS_DEMO_DATA=1 is set on purpose.
    if (PROD ? process.env.OPS_DEMO_DATA === '1' : process.env.OPS_DEMO_DATA !== '0') {
      const [{ seedOpsDemo }, { getCatalog }] = await Promise.all([import('./ops/demo'), import('./payload/endpoints')])
      seedOpsDemo(await getCatalog(payload), (m) => payload.logger.info(`[ops demo] ${m}`)).catch((e) => payload.logger.error(e))
    }
  },
})
