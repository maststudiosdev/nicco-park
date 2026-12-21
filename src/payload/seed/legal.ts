/**
 * The park's legal pages (privacy, terms, refunds, rules, Snow Park terms), copied word for word from the old niccoparks.com. Each becomes a
 * CMS page with one Text section, at /<lang>/<slug> (the same address as on
 * the old site, plus the language).
 *
 * Created on a new database by the seed, and on an existing one at start
 * when the page doesn't exist yet. Never overwrites a page staff edited.
 */
import type { Payload } from 'payload'
import { defaultFooter } from './defaults'
import { legalPages, type LegalNode, type Seg } from './legacy/legal-pages'

const CTX = { disableRevalidate: true, skipAudit: true }

const text = (s: Seg) => {
  if (typeof s !== 'string' && 'br' in s) return { type: 'linebreak', version: 1 }
  const t = typeof s === 'string' ? { text: s } : s
  const node = { type: 'text', text: t.text, format: t.bold ? 1 : 0, detail: 0, mode: 'normal', style: '', version: 1 }
  if (!('href' in t) || !t.href) return node
  return { type: 'link', fields: { url: t.href, newTab: /^https?:/.test(t.href), linkType: 'custom' }, children: [node], direction: 'ltr', format: '', indent: 0, version: 3 }
}
const base = { direction: 'ltr', format: '', indent: 0, version: 1 }

function node(n: LegalNode) {
  if ('h' in n) return { ...base, type: 'heading', tag: `h${n.h}`, children: [text(n.text)] }
  if ('p' in n) return { ...base, type: 'paragraph', textFormat: 0, children: n.p.map(text) }
  const items = 'ul' in n ? n.ul : n.ol
  const ordered = 'ol' in n
  return {
    ...base,
    type: 'list',
    listType: ordered ? 'number' : 'bullet',
    tag: ordered ? 'ol' : 'ul',
    start: 1,
    children: items.map((segs, i) => ({ ...base, type: 'listitem', value: i + 1, children: segs.map(text) })),
  }
}

export function toLexical(nodes: LegalNode[]) {
  return { root: { ...base, type: 'root', children: nodes.map(node) } }
}

/** Footer links to these pages, by label. Old footers pointed them all at "/". */
export const legalFooter = defaultFooter.legal

export async function ensureLegalPages(payload: Payload) {
  let added = 0
  for (const p of legalPages) {
    const have = await payload.count({ collection: 'pages', where: { slug: { equals: p.slug } } })
    if (have.totalDocs) continue
    await payload.create({
      collection: 'pages',
      locale: 'en',
      context: CTX,
      data: {
        title: p.title,
        slug: p.slug,
        layout: [{ blockType: 'richText', tone: 'white', width: 'narrow', content: toLexical(p.body) }],
        meta: { title: `${p.title} | Nicco Park`, description: p.description },
        _status: 'published',
      } as never,
    })
    added++
  }
  return added
}

type FooterLink = { id?: string; label?: string | null; href?: string | null }

/** Point the footer's legal row at the legal pages, adding the ones it lacks. Links staff changed stay. */
export async function fixFooterLegal(payload: Payload) {
  const f = (await payload.findGlobal({ slug: 'footer', locale: 'en', depth: 0, context: CTX })) as { legal?: FooterLink[] }
  const legal = [...(f.legal ?? [])]
  let changed = false
  for (const want of legalFooter) {
    const row = legal.find((l) => l.label?.trim() === want.label)
    if (row) {
      if ((row.href ?? '/') === '/') {
        row.href = want.href
        changed = true
      }
    } else if (!legal.some((l) => l.href === want.href)) {
      legal.push({ ...want })
      changed = true
    }
  }
  if (changed) await payload.updateGlobal({ slug: 'footer', locale: 'en', data: { legal, _status: 'published' } as never, context: CTX })
  return changed
}
