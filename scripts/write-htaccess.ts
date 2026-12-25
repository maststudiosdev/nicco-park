/**
 * `pnpm htaccess` (run by `pnpm export`): writes out/.htaccess for Apache or
 * LiteSpeed hosting (Nicco's Plesk server), so the static copy behaves like
 * the live site:
 *
 *  - old addresses from CMS → Redirects (e.g. /corporates/ → /en/investors)
 *    answer with a 301;
 *  - pretty addresses work: /en/investors serves /en/investors.html;
 *  - anything that is a real file (our pages, /media/…, and the old site's
 *    /wp-content/uploads/… PDFs left on the server) is served as it is.
 */
import { writeFileSync, existsSync } from 'node:fs'
import path from 'node:path'

export {}
process.env.AUTO_SEED = '0'
const { getPayload } = await import('payload')
const { default: config } = await import('../src/payload.config')
const payload = await getPayload({ config })

const out = path.resolve(process.cwd(), 'out')
if (!existsSync(out)) {
  console.error('htaccess: out/ not found. Run `pnpm export` first.')
  process.exit(1)
}

const { docs } = await payload.find({ collection: 'redirects', limit: 5000, pagination: false, depth: 0 })
const esc = (s: string) => s.replace(/[.^$*+?()[\]{}|\\]/g, '\\$&')
const rules: string[] = []
for (const r of docs as { from?: string; to?: string; type?: string }[]) {
  const from = (r.from ?? '').trim()
  const to = (r.to ?? '').trim()
  // Same rules as the live server (src/proxy.ts): a path on this site, or a full https address.
  if (!/^\/[^\s]*$/.test(from) || from === '/' || !(/^\/(?![/\\])\S*$/.test(to) || /^https:\/\/\S+$/.test(to))) continue
  const code = r.type === '302' ? 302 : 301
  rules.push(`RewriteRule ^${esc(from.replace(/^\/+|\/+$/g, ''))}/?$ ${to} [R=${code},L,NE,NC]`)
}

const file = `# Written by \`pnpm export\` (scripts/write-htaccess.ts). Edit redirects in CMS → Redirects, not here.
Options -MultiViews -Indexes
DirectoryIndex index.html
DirectorySlash Off
RewriteEngine On
RewriteBase /

# Old addresses → new pages (CMS → Redirects)
${rules.join('\n')}

# Old-style addresses with .html (bookmarks, the first static build) → the clean address
RewriteCond %{THE_REQUEST} \\s/+([^?\\s]+?)\\.html[\\s?]
RewriteCond %1 !^(404|index)$
RewriteCond %1 !/index$
RewriteRule ^ /%1 [R=301,L,NE]

# Pretty addresses: /en/investors → /en/investors.html, /bn → /bn.html
RewriteCond %{REQUEST_FILENAME} !-f
RewriteCond %{DOCUMENT_ROOT}/$1.html -f
RewriteRule ^(.+?)/?$ $1.html [L]

ErrorDocument 404 /404.html

# Same security headers as the Next.js server (next.config.mjs), which a static copy can't send.
<IfModule mod_headers.c>
  Header always set X-Content-Type-Options "nosniff"
  Header always set X-Frame-Options "SAMEORIGIN"
  Header always set Content-Security-Policy "frame-ancestors 'self'; base-uri 'self'; object-src 'none'"
  Header always set Referrer-Policy "strict-origin-when-cross-origin"
  Header always set Permissions-Policy "camera=(), microphone=(), payment=(), usb=(), interest-cohort=()"
  Header always set Strict-Transport-Security "max-age=31536000" "expr=%{HTTPS} == 'on'"
  # Pages: always check for a new version. Built files have a hash in their name: keep for a year.
  <FilesMatch "\\.html$">
    Header set Cache-Control "no-cache"
  </FilesMatch>
  <If "%{REQUEST_URI} =~ m#^/(_next|assets-next)/static/#">
    Header set Cache-Control "public, max-age=31536000, immutable"
  </If>
  <If "%{REQUEST_URI} =~ m#^/(images|fonts|videos)/#">
    Header set Cache-Control "public, max-age=604800"
  </If>
</IfModule>
`
writeFileSync(path.join(out, '.htaccess'), file)
console.log(`htaccess: wrote out/.htaccess with ${rules.length} redirects`)
process.exit(0)
