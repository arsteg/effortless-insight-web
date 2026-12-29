import { Instrument_Sans, JetBrains_Mono } from 'next/font/google'

/**
 * Landing-page type: Instrument Sans for headlines, JetBrains Mono for small
 * labels and data (notice numbers, GSTINs). Body text stays on the app's Inter.
 * Put `landingFonts` on a page's <main>; the Tailwind `font-display` and
 * `font-mono` families read the variables and fall back when they are absent.
 */
const display = Instrument_Sans({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-display',
  display: 'swap',
})

const mono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-mono',
  display: 'swap',
})

export const landingFonts = `${display.variable} ${mono.variable}`
