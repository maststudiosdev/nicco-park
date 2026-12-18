/**
 * Guards for the public endpoints (src/payload/endpoints.ts) and the preview
 * routes: who is calling, how often, how much they may send, and where a
 * redirect may point. Kept dependency-free so it can run anywhere.
 */

/**
 * The visitor's IP address.
 *
 * `X-Forwarded-For` is a list that every proxy appends to, so its first
 * entry is whatever the visitor typed and can't be trusted. With one reverse
 * proxy in front of the app (Caddy, nginx, a load balancer) the LAST entry is
 * the address that proxy actually saw. Set TRUSTED_PROXIES to the number of
 * proxies in front of the app if there are more (for example 2 behind
 * Cloudflare + Caddy).
 */
export function clientIp(headers: Headers): string {
  const hops = Math.max(1, Number(process.env.TRUSTED_PROXIES) || 1)
  const list = (headers.get('x-forwarded-for') ?? '')
    .split(',')
    .map((x) => x.trim())
    .filter(Boolean)
  return list[list.length - hops] ?? list[0] ?? headers.get('x-real-ip') ?? 'local'
}

/* In-memory counters: one server process, reset on restart. Enough to stop a
   flood from one address; a multi-server setup should also limit at the proxy. */
const buckets = new Map<string, { n: number; reset: number }>()

/** True when `key` has gone over `limit` calls in the current window. */
export function overLimit(key: string, limit: number, windowMs: number): boolean {
  const now = Date.now()
  if (buckets.size > 20_000) for (const [k, b] of buckets) if (b.reset < now) buckets.delete(k)
  if (buckets.size > 50_000) buckets.clear()
  const b = buckets.get(key)
  if (!b || b.reset < now) {
    buckets.set(key, { n: 1, reset: now + windowMs })
    return false
  }
  b.n += 1
  return b.n > limit
}

export const tooMany = () => Response.json({ error: 'Too many requests. Please try again in a minute.' }, { status: 429, headers: { 'Cache-Control': 'no-store', 'Retry-After': '60' } })

/**
 * Reads a JSON body of at most `max` bytes. Anything larger, or anything
 * that isn't a JSON object, comes back as null without being parsed.
 */
export async function readJson(req: { headers: Headers; text?: () => Promise<string> }, max = 16_000): Promise<Record<string, unknown> | null> {
  const declared = Number(req.headers.get('content-length') ?? 0)
  if (declared > max) return null
  try {
    const raw = (await req.text?.()) ?? ''
    if (!raw || raw.length > max) return null
    const v = JSON.parse(raw)
    return v && typeof v === 'object' && !Array.isArray(v) ? (v as Record<string, unknown>) : null
  } catch {
    return null
  }
}

/** A trimmed string of at most `n` characters, or undefined for anything else. */
export const str = (v: unknown, n: number) => (typeof v === 'string' && v.trim() ? v.trim().slice(0, n) : undefined)

export const EMAIL = /^[^\s@<>(),;:"\\]{1,64}@[a-z0-9](?:[a-z0-9-]*[a-z0-9])?(?:\.[a-z0-9](?:[a-z0-9-]*[a-z0-9])?)+$/i

/**
 * A path on this site that is safe to redirect to: starts with one "/",
 * and has no backslash, control character or second slash that a browser
 * could read as another website ("//evil.com", "/\evil.com").
 */
export function safePath(path: string | null | undefined, fallback = '/en'): string {
  if (!path || path.length > 500) return fallback
  if (!/^\/(?![/\\])[^\\\u0000-\u001f\u007f]*$/.test(path)) return fallback
  try {
    const u = new URL(path, 'http://site.invalid')
    if (u.origin !== 'http://site.invalid') return fallback
    return u.pathname + u.search + u.hash
  } catch {
    return fallback
  }
}

/** Blocks webhook and callback addresses that point back into the server's own network. */
export function isPublicHttpsUrl(url: string): boolean {
  try {
    const u = new URL(url)
    if (u.protocol !== 'https:' || u.username || u.password) return false
    const h = u.hostname.toLowerCase().replace(/^\[|\]$/g, '')
    if (h === 'localhost' || h.endsWith('.localhost') || h.endsWith('.local') || h.endsWith('.internal')) return false
    if (/^(127\.|10\.|192\.168\.|169\.254\.|0\.|172\.(1[6-9]|2\d|3[01])\.)/.test(h)) return false
    if (/^\d+$/.test(h) || h.includes(':')) return false // bare-number and IPv6 literals
    return true
  } catch {
    return false
  }
}
