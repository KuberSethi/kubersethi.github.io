import 'css/tailwind.css'
import { Playfair_Display, Libre_Baskerville } from 'next/font/google'
import siteMetadata from '@/data/siteMetadata'
import { Metadata } from 'next'

const playfair = Playfair_Display({
  subsets: ['latin'],
  weight: ['400', '600', '700', '800', '900'],
  style: ['normal', 'italic'],
  display: 'swap',
  variable: '--font-headline',
})

const libreBaskerville = Libre_Baskerville({
  subsets: ['latin'],
  weight: ['400', '700'],
  style: ['normal', 'italic'],
  display: 'swap',
  variable: '--font-body',
})

export const metadata: Metadata = {
  metadataBase: new URL(siteMetadata.siteUrl),
  title: siteMetadata.title,
  description: siteMetadata.description,
  alternates: {
    canonical: './',
    types: {
      'application/rss+xml': `${siteMetadata.siteUrl}/feed.xml`,
    },
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const basePath = process.env.BASE_PATH || ''

  return (
    <html lang="en" className={`${playfair.variable} ${libreBaskerville.variable}`}>
      <head>
        <link rel="icon" type="image/svg+xml" href={`${basePath}/icon.svg`} />
      </head>
      <body>{children}</body>
    </html>
  )
}
