import type { Metadata } from 'next'
import { Newsreader, Inter, Manrope } from 'next/font/google'
import './globals.css'

const newsreader = Newsreader({
  subsets: ['latin'],
  variable: '--font-newsreader',
  weight: ['200', '300', '400', '500', '600', '700', '800'],
  style: ['normal', 'italic'],
  display: 'swap',
})

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  weight: ['300', '400', '500', '600'],
  display: 'swap',
})

const manrope = Manrope({
  subsets: ['latin'],
  variable: '--font-manrope',
  weight: ['300', '400', '500', '600', '700'],
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Mondays Brewing Co. | Pittsburgh Craft Brewery',
  description:
    'Your local neighborhood taproom microbrewery serving Peters Township and Greenfield in the Pittsburgh region. Lagers, ales, sours, IPAs, and more.',
  keywords: 'brewery, craft beer, Pittsburgh, Peters Township, Greenfield, taproom, microbrewery',
  openGraph: {
    title: 'Mondays Brewing Co.',
    description: 'Your local neighborhood taproom microbrewery in Pittsburgh.',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html
      lang="en"
      className={`dark ${newsreader.variable} ${inter.variable} ${manrope.variable}`}
    >
      <body className="font-body bg-background text-on-background antialiased">
        {children}
      </body>
    </html>
  )
}
