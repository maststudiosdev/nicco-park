import { withPayload } from '@payloadcms/next/withPayload'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

/**
 * Nicco Park — Next.js config. The website and the Payload CMS (/admin) run
 * as one Next.js app.
 *
 * Static mode (`STATIC_EXPORT=1`, used by `pnpm export`): writes a plain HTML
 * copy of the public site to `out/` for a shareable preview link. Content is
 * read from the CMS at build time; the CMS itself is not part of that copy.
 */
const isStatic = process.env.STATIC_EXPORT === '1'
const dirname = path.dirname(fileURLToPath(import.meta.url))

/**
 * Security headers sent with every page.
 *  - nosniff: a file is only ever treated as the type the server says it is.
 *  - frame-ancestors / X-Frame-Options: the site and the CMS can't be shown inside a frame on
 *    another website (clickjacking). The CMS's own preview frames are same-site, so they work.
 *  - Referrer-Policy: other sites learn which site a visitor came from, not which page.
 *  - Permissions-Policy: no page may use the camera, microphone or payment prompts.
 *  - HSTS (https sites only): browsers refuse plain http from then on.
 */
const https = /^https:\/\//.test(process.env.NEXT_PUBLIC_SERVER_URL || process.env.NEXT_PUBLIC_SITE_URL || '')
const securityHeaders = [
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
  { key: 'Content-Security-Policy', value: "frame-ancestors 'self'; base-uri 'self'; object-src 'none'" },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), payment=(), usb=(), interest-cohort=()' },
  ...(https && process.env.NODE_ENV === 'production' ? [{ key: 'Strict-Transport-Security', value: 'max-age=31536000' }] : []),
]
/**
 * Uploaded files (CMS → Media) are shown as images, video, fonts or PDFs, never run as pages:
 * an uploaded SVG or HTML-like file opened directly can't run scripts or reach the CMS.
 */
const uploadHeaders = [
  { key: 'Content-Security-Policy', value: "default-src 'none'; style-src 'unsafe-inline'; img-src 'self' data:; media-src 'self'; font-src 'self'; sandbox" },
  { key: 'X-Content-Type-Options', value: 'nosniff' },
]

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Don't advertise the framework to scanners.
  poweredByHeader: false,
  ...(isStatic
    ? {}
    : {
        async headers() {
          return [
            { source: '/:path*', headers: securityHeaders },
            { source: '/media/:path*', headers: uploadHeaders },
            { source: '/api/media/file/:path*', headers: uploadHeaders },
          ]
        },
      }),
  // A separate build folder for `pnpm export`, so it never clashes with a running `pnpm dev`.
  distDir: process.env.NEXT_DIST_DIR || '.next',
  // The export build skips its own type check: the CMS routes are moved aside for it,
  // and `pnpm typecheck` / `pnpm build` check the full app.
  ...(isStatic ? { output: 'export', trailingSlash: false, typescript: { ignoreBuildErrors: true } } : {}),
  images: { unoptimized: isStatic, localPatterns: [{ pathname: '/media/**' }, { pathname: '/images/**' }] },
  env: { NEXT_PUBLIC_STATIC: isStatic ? '1' : '0' },
  turbopack: { root: dirname },
  // One branded 404 for any address no route matches (the site and the CMS have separate root
  // layouts, so there is no shared layout for a not-found page). Also becomes out/404.html.
  experimental: { globalNotFound: true },
}

export default withPayload(nextConfig, { devBundleServerPackages: false })
