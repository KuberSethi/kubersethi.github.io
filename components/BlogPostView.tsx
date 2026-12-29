'use client'

import { useCallback, useEffect, useState } from 'react'
import Link from 'next/link'
import { MDXLayoutRenderer } from 'pliny/mdx-components'
import { components } from '@/components/MDXComponents'
import siteMetadata from '@/data/siteMetadata'

interface BlogPostViewProps {
  title: string
  date: string
  summary?: string
  readingTime: string
  bodyCode: string
}

function formatDate(iso: string): string {
  const parts = iso.split('T')[0].split('-').map(Number)
  if (parts.length !== 3) return iso
  const d = new Date(Date.UTC(parts[0], parts[1] - 1, parts[2]))
  return d.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    timeZone: 'UTC',
  })
}

function CrestMark({ inverted = false }: { inverted?: boolean }) {
  const stroke = inverted ? '#F4F6FC' : 'currentColor'
  const fill = inverted ? '#F4F6FC' : 'currentColor'
  return (
    <svg
      width="38"
      height="50"
      viewBox="0 0 38 50"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="block"
    >
      <rect x="1" y="1" width="36" height="48" stroke={stroke} strokeWidth="1.5" />
      <rect x="4" y="4" width="30" height="42" stroke={stroke} strokeWidth="0.75" opacity="0.65" />
      <line x1="4" y1="15" x2="34" y2="15" stroke={stroke} strokeWidth="0.75" opacity="0.65" />
      <text
        x="19"
        y="12"
        textAnchor="middle"
        fill={fill}
        fontSize="6.5"
        fontFamily="var(--font-mono), monospace"
        letterSpacing="1.2"
      >
        NYC
      </text>
      <text
        x="19"
        y="37"
        textAnchor="middle"
        fill={fill}
        fontSize="20"
        fontWeight="300"
        fontFamily="var(--font-oswald), sans-serif"
        letterSpacing="-0.5"
      >
        KS
      </text>
    </svg>
  )
}

export default function BlogPostView({
  title,
  date,
  summary,
  readingTime,
  bodyCode,
}: BlogPostViewProps) {
  const [pinned, setPinned] = useState(false)
  const [theme, setTheme] = useState<'light' | 'dark'>('light')

  useEffect(() => {
    const current = document.documentElement.dataset.theme
    if (current === 'dark') setTheme('dark')
    const onScroll = () => setPinned(window.scrollY > 16)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const toggleTheme = useCallback(() => {
    setTheme((prev) => {
      const next = prev === 'light' ? 'dark' : 'light'
      document.documentElement.dataset.theme = next
      return next
    })
  }, [])

  const socialLinks = [
    { label: 'Resume (PDF)', href: '/Kuber_Sethi_Resume.pdf' },
    { label: 'GitHub', href: siteMetadata.github },
    { label: 'LinkedIn', href: siteMetadata.linkedin },
    { label: 'Instagram', href: siteMetadata.instagram },
    { label: 'Facebook', href: siteMetadata.facebook },
  ]

  return (
    <div className="min-h-screen bg-[var(--nous-stage)] text-[var(--nous-ink)]">
      <div className="nous-viewport-frame" aria-hidden="true" />

      {/* Sticky 3-Column Header */}
      <header className={`nous-header ${pinned ? 'is-pinned' : ''}`}>
        <div className="mx-auto max-w-[1160px] px-6 py-4 sm:px-10 sm:py-6">
          <div className="grid grid-cols-[1fr_auto_1fr] items-center">
            <nav aria-label="Article navigation" className="flex items-center gap-6 sm:gap-10">
              <Link href="/" className="nous-nav-link">
                &larr; Home
              </Link>
              <Link href="/#blog" className="nous-nav-link hidden sm:inline-flex">
                Blog
              </Link>
            </nav>

            <Link
              href="/"
              aria-label="Kuber Sethi home"
              className="text-[var(--nous-display)] transition-opacity hover:opacity-80"
            >
              <CrestMark />
            </Link>

            <div className="flex items-center justify-end gap-6 sm:gap-10">
              <a
                href="/Kuber_Sethi_Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="nous-nav-link hidden sm:inline-flex"
              >
                Resume &#8599;
              </a>
              <button type="button" onClick={toggleTheme} className="nous-nav-link">
                {theme === 'light' ? 'Dark' : 'Light'}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Essay Body */}
      <main className="mx-auto max-w-[820px] px-6 pt-10 pb-20 sm:px-10 sm:pt-14 sm:pb-28">
        <article>
          <header className="border-b border-[var(--nous-hairline)] pb-8">
            <p className="font-ui text-xs text-[var(--nous-muted)] tabular-nums">
              {formatDate(date)} &bull; {readingTime}
            </p>
            <h1 className="font-display mt-4 text-[clamp(2.8rem,7.5vw,5.4rem)] text-[var(--nous-display)]">
              {title}
            </h1>
            {summary && (
              <p className="mt-5 max-w-[60ch] text-base leading-relaxed text-[var(--nous-muted)] sm:text-lg">
                {summary}
              </p>
            )}
          </header>

          <div className="nous-prose mt-10 max-w-[66ch]">
            <MDXLayoutRenderer code={bodyCode} components={components} />
          </div>

          <div className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--nous-hairline)] pt-8">
            <Link href="/#blog" className="nous-btn-secondary">
              &larr; All Writing
            </Link>
            <Link href="/" className="nous-btn-primary">
              Home
            </Link>
          </div>
        </article>
      </main>

      {/* Prussian Footer */}
      <footer className="bg-[var(--nous-panel-bg)] text-[var(--nous-panel-ink)]">
        <div className="mx-auto max-w-[1160px] px-6 py-12 sm:px-10">
          <div className="flex flex-wrap items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <CrestMark inverted />
              <div>
                <p className="font-display text-3xl text-[var(--nous-panel-heading)]">
                  Kuber Sethi
                </p>
                <p className="font-ui text-[11px] text-[var(--nous-panel-muted)]">
                  New York City &bull; Software Engineer
                </p>
              </div>
            </div>
            <div className="flex flex-wrap gap-x-6 gap-y-2">
              {socialLinks.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-ui text-xs whitespace-nowrap text-[var(--nous-panel-ink)] underline-offset-4 hover:underline"
                >
                  {item.label} &#8599;
                </a>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
