import type { Metadata } from 'next'
import { bricolage, hind, hindDeva, instrument } from '@/fonts/fonts'
import { makeT } from '@/i18n/translate'
import '@/styles/globals.css'

export const metadata: Metadata = {
  title: 'Page not found · Nicco Park',
  robots: { index: false },
  icons: { icon: '/images/logo.png' },
}

/**
 * Any address no route matches (and out/404.html in the static copy, which the
 * server's .htaccess sends for missing files). It has no language in its
 * address, so it shows English with the three home pages to choose from.
 * Plain <a> links: they work in the static copy and on the server.
 */
const home = (lang: string) => (process.env.NEXT_PUBLIC_STATIC === '1' && process.env.NEXT_PUBLIC_PRETTY_URLS !== '1' ? `/${lang}.html` : `/${lang}`)

export default function GlobalNotFound() {
  const t = makeT('en')
  return (
    <html lang="en" className={`${bricolage.variable} ${instrument.variable} ${hind.variable} ${hindDeva.variable}`}>
      <body>
        <main className="grid min-h-screen place-items-center bg-ink px-4 text-center text-white">
          <div>
            <a href="/" aria-label={t('Nicco Park home')}>
              <img src="/images/logo.png" alt="Nicco Park" width={96} height={96} className="mx-auto mb-6 h-24 w-auto" />
            </a>
            <p className="display text-[96px] leading-none text-yellow">404</p>
            <h1 className="display mt-2 text-[40px] leading-tight [overflow-wrap:anywhere]">{t("This ride doesn't exist.")}</h1>
            <p className="mt-3 text-white/80">{t('The page may have moved when we rebuilt the website.')}</p>
            <a href="/" className="mt-7 inline-flex min-h-13 items-center rounded-2xl bg-yellow px-6 font-bold text-ink">
              {t('Back to Nicco Park')}
            </a>
            <p className="mt-6 text-sm text-white/70">
              <a href={home('en')} lang="en" className="underline">English</a>
              {' · '}
              <a href={home('bn')} lang="bn" className="underline">বাংলা</a>
              {' · '}
              <a href={home('hi')} lang="hi" className="underline">हिन्दी</a>
            </p>
          </div>
        </main>
      </body>
    </html>
  )
}
