import config from '@payload-config'
import { draftMode } from 'next/headers'
import { redirect } from 'next/navigation'
import type { NextRequest } from 'next/server'
import { getPayload, type PayloadRequest } from 'payload'
import { safePath } from '@/payload/guard'

/**
 * Live preview entry point. The CMS opens /next/preview?path=/en/offers/x
 * inside its preview pane; a logged-in editor gets draft mode switched on and
 * lands on the real page showing unpublished changes as they type.
 */
export async function GET(req: NextRequest): Promise<Response> {
  const { searchParams } = new URL(req.url)
  // Only ever to a page on this site (never "//other.site" or "/\\other.site").
  const path = safePath(searchParams.get('path'))
  const secret = process.env.PREVIEW_SECRET || ''
  // Without a preview secret in production, preview stays off.
  if ((!secret && process.env.NODE_ENV === 'production') || searchParams.get('previewSecret') !== secret) return new Response('Not allowed', { status: 403 })

  const payload = await getPayload({ config })
  const { user } = await payload.auth({ req: req as unknown as PayloadRequest, headers: req.headers })
  const draft = await draftMode()
  if (!user) {
    draft.disable()
    return new Response('Log in to the CMS to preview', { status: 403 })
  }
  draft.enable()
  redirect(path)
}
