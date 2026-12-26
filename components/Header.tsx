'use client'

import { useEffect, useState } from 'react'
import { usePathname } from 'next/navigation'
import siteMetadata from '@/data/siteMetadata'
import headerNavLinks from '@/data/headerNavLinks'
import Link from './Link'
import MobileNav from './MobileNav'
import ThemeSwitch from './ThemeSwitch'
import SearchButton from './SearchButton'

const formatEditionDate = (date: Date) =>
  date.toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  })

const Header = () => {
  const pathname = usePathname()
  const [editionDate, setEditionDate] = useState<string>('')

  useEffect(() => {
    setEditionDate(formatEditionDate(new Date()))
  }, [])

  const isActive = (href: string) => {
    if (href === '/') return pathname === '/'
    return pathname === href || pathname.startsWith(`${href}/`)
  }

  return (
    <header className="pt-6 pb-2 sm:pt-8">
      {/* Top Edition Metadata Strip */}
      <div className="broadsheet-meta flex items-center justify-between pb-2 text-[11px] tracking-[0.12em]">
        <span>New York Edition</span>
        <span className="hidden sm:inline">kubersethi.com</span>
        <span className="min-h-[1rem]" aria-live="polite">
          {editionDate || 'Personal Broadsheet'}
        </span>
      </div>

      <div className="broadsheet-rule-double" />

      {/* Centered Broadsheet Nameplate */}
      <div className="py-5 text-center sm:py-7">
        <Link
          href="/"
          aria-label={siteMetadata.headerTitle}
          className="inline-block transition-opacity hover:opacity-85"
        >
          <span
            className="broadsheet-headline block text-4xl font-semibold tracking-tight sm:text-5xl md:text-6xl"
            style={{ fontOpticalSizing: 'auto' }}
          >
            {siteMetadata.headerTitle}
          </span>
        </Link>
        <p className="broadsheet-meta mt-2 text-[11px] tracking-[0.16em] text-[var(--ink-muted)]">
          Software Engineer &middot; Essays, Projects &amp; Field Notes
        </p>
      </div>

      {/* Section Navigation Bar */}
      <nav
        aria-label="Primary sections"
        className="flex items-center justify-between border-y border-[var(--rule-strong)] py-2.5"
      >
        {/* Left spacer on desktop to keep links centered */}
        <div className="hidden w-20 sm:block" aria-hidden="true" />

        <div className="hidden items-center gap-x-7 sm:flex md:gap-x-9">
          {headerNavLinks.map((link) => {
            const active = !link.external && isActive(link.href)
            if (link.external) {
              return (
                <a
                  key={link.title}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono text-xs tracking-[0.12em] text-[var(--ink-secondary)] uppercase transition-colors hover:text-[var(--editorial-accent)]"
                >
                  {link.title}
                  <span className="ml-1 text-[10px] opacity-65" aria-hidden="true">
                    &#8599;
                  </span>
                </a>
              )
            }
            return (
              <Link
                key={link.title}
                href={link.href}
                className={`font-mono text-xs tracking-[0.12em] uppercase transition-colors ${
                  active
                    ? 'font-semibold text-[var(--editorial-accent)] underline decoration-[var(--editorial-accent)] decoration-1 underline-offset-4'
                    : 'text-[var(--ink-primary)] hover:text-[var(--editorial-accent)]'
                }`}
              >
                {link.title}
              </Link>
            )
          })}
        </div>

        {/* Mobile current section indicator */}
        <div className="broadsheet-meta text-[11px] sm:hidden">
          {headerNavLinks.find((l) => !l.external && isActive(l.href))?.title || 'Sections'}
        </div>

        {/* Utility Controls */}
        <div className="flex w-auto items-center justify-end gap-x-3 sm:w-20">
          <SearchButton />
          <ThemeSwitch />
          <MobileNav />
        </div>
      </nav>
    </header>
  )
}

export default Header
