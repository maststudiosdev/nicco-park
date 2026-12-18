import { draftMode } from 'next/headers'
import { redirect } from 'next/navigation'
import type { NextRequest } from 'next/server'
import { safePath } from '@/payload/guard'

/** Leaves preview mode and returns to the published page. */
export async function GET(req: NextRequest) {
  ;(await draftMode()).disable()
  // Only ever back to a page on this site.
  redirect(safePath(new URL(req.url).searchParams.get('path')))
}
