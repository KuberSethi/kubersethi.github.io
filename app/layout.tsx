import 'css/tailwind.css'
import { Oswald, Mona_Sans, IBM_Plex_Mono } from 'next/font/google'
import siteMetadata from '@/data/siteMetadata'
import { Metadata } from 'next'

const oswald = Oswald({
  subsets: ['latin'],
  weight: ['300', '400', '500'],
  display: 'swap',
  variable: '--font-oswald',
})

const monaSans = Mona_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  display: 'swap',
  variable: '--font-mona',
})

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  display: 'swap',
  variable: '--font-mono',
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
    <html lang="en" className={`${oswald.variable} ${monaSans.variable} ${ibmPlexMono.variable}`}>
      <head>
        <link rel="icon" type="image/svg+xml" href={`${basePath}/icon.svg`} />
      </head>
      <body>{children}</body>
    </html>
  )
}
