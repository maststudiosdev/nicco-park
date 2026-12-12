import type { Metadata, Viewport } from 'next'
import { bricolage, hind, hindDeva, instrument } from '@/fonts/fonts'
import '@/styles/globals.css'

export const metadata: Metadata = {
  title: { default: 'Nicco Park Kolkata | Amusement, Water & Snow Park', template: '%s · Nicco Park' },
  description:
    'Discover Nicco Park, Kolkata’s 40-acre amusement destination. Enjoy thrilling rides, water slides, Snow Park adventures, bowling and family fun. Plan your visit.',
  icons: { icon: '/images/logo.png' },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#101418',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${bricolage.variable} ${instrument.variable} ${hind.variable} ${hindDeva.variable}`}>
      <body>{children}</body>
    </html>
  )
}
