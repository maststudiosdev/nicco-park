/**
 * `pnpm seed:corporate`  load the corporate & investor pages' starter content
 * (filings, Media centre albums, company text, old-address redirects) into an
 * existing CMS database. Skips anything that already has content.
 */
export {}
process.env.AUTO_SEED = '0'
const { getPayload } = await import('payload')
const { default: config } = await import('../src/payload.config')
const payload = await getPayload({ config })
const { seedCorporate } = await import('../src/payload/seed/corporate')
await seedCorporate(payload, { log: (m) => console.log('seed:', m) })
process.exit(0)
