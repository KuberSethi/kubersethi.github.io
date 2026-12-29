'use client'

import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import Image from '@/components/Image'
import siteMetadata from '@/data/siteMetadata'

export interface BlogPostItem {
  slug: string
  title: string
  date: string
  summary?: string
  readingTime: string
  bodyCode: string
}

interface NousSiteProps {
  posts: BlogPostItem[]
  bioParagraphs: string[]
}

interface CommandItem {
  id: string
  label: string
  section: string
  shortcut?: string
  action: () => void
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
  const stroke = inverted ? '#F4F4FC' : 'currentColor'
  const fill = inverted ? '#F4F4FC' : 'currentColor'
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

function OrbitalBackdrop() {
  return (
    <svg
      viewBox="0 0 1200 540"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
      preserveAspectRatio="xMidYMid slice"
    >
      <g stroke="currentColor" strokeWidth="0.75" opacity="0.14">
        <circle cx="600" cy="270" r="145" />
        <circle cx="600" cy="270" r="245" />
        <circle cx="600" cy="270" r="365" />
        <circle cx="600" cy="270" r="495" />
        <line x1="0" y1="270" x2="1200" y2="270" />
        <line x1="600" y1="0" x2="600" y2="540" />
        <line x1="180" y1="0" x2="1020" y2="540" />
        <line x1="1020" y1="0" x2="180" y2="540" />
      </g>
    </svg>
  )
}

function CircularSeal() {
  return (
    <svg
      width="220"
      height="220"
      viewBox="0 0 220 220"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Kuber Sethi seal"
      className="h-[190px] w-[190px] text-[var(--nous-display)] sm:h-[220px] sm:w-[220px]"
    >
      <defs>
        <path id="ks-seal-ring" d="M 110,110 m -82,0 a 82,82 0 1,1 164,0 a 82,82 0 1,1 -164,0" />
      </defs>
      <circle cx="110" cy="110" r="106" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="110" cy="110" r="99" stroke="currentColor" strokeWidth="0.75" opacity="0.65" />
      <circle cx="110" cy="110" r="64" stroke="currentColor" strokeWidth="1" opacity="0.85" />
      <circle cx="110" cy="110" r="59" stroke="currentColor" strokeWidth="0.6" opacity="0.5" />
      <text
        fill="currentColor"
        fontSize="11.2"
        fontFamily="var(--font-mono), monospace"
        letterSpacing="3.4"
      >
        <textPath href="#ks-seal-ring" startOffset="0%">
          KUBER SETHI • NEW YORK CITY • SOFTWARE ENGINEER •
        </textPath>
      </text>
      <text
        x="110"
        y="129"
        textAnchor="middle"
        fill="currentColor"
        fontSize="58"
        fontWeight="300"
        fontFamily="var(--font-oswald), sans-serif"
        letterSpacing="-1.5"
      >
        KS
      </text>
    </svg>
  )
}

export default function NousSite({ posts, bioParagraphs }: NousSiteProps) {
  const router = useRouter()
  const [pinned, setPinned] = useState(false)
  const [theme, setTheme] = useState<'light' | 'dark'>('light')
  const [cmdOpen, setCmdOpen] = useState(false)
  const [cmdQuery, setCmdQuery] = useState('')
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [photoRevealed, setPhotoRevealed] = useState(false)
  const cmdInputRef = useRef<HTMLInputElement | null>(null)

  const toggleTheme = useCallback(() => {
    setTheme((prev) => {
      const next = prev === 'light' ? 'dark' : 'light'
      if (typeof document !== 'undefined') {
        document.documentElement.dataset.theme = next
      }
      return next
    })
  }, [])

  // Sticky header border detection
  useEffect(() => {
    const onScroll = () => setPinned(window.scrollY > 16)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // ⌘K / Ctrl+K command palette shortcut & Escape close
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setCmdOpen((open) => !open)
        setCmdQuery('')
      } else if (e.key === 'Escape') {
        setCmdOpen(false)
        setMobileMenuOpen(false)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  useEffect(() => {
    if (cmdOpen) {
      setTimeout(() => cmdInputRef.current?.focus(), 20)
    }
  }, [cmdOpen])

  const jumpTo = useCallback((id: string) => {
    setCmdOpen(false)
    setMobileMenuOpen(false)
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }, [])

  const openExternal = useCallback((url: string) => {
    setCmdOpen(false)
    setMobileMenuOpen(false)
    window.open(url, '_blank', 'noopener,noreferrer')
  }, [])

  const commands = useMemo<CommandItem[]>(
    () => [
      { id: 'top', label: 'Top', section: 'Navigate', action: () => jumpTo('top') },
      { id: 'about', label: 'About Me', section: 'Navigate', action: () => jumpTo('about') },
      { id: 'blog', label: 'Blog', section: 'Navigate', action: () => jumpTo('blog') },
      ...posts.map((post) => ({
        id: `post-${post.slug}`,
        label: post.title,
        section: 'Essay',
        shortcut: '→',
        action: () => {
          setCmdOpen(false)
          router.push(`/blog/${post.slug}`)
        },
      })),
      { id: 'links', label: 'Links & Socials', section: 'Navigate', action: () => jumpTo('links') },
      {
        id: 'resume',
        label: 'Resume (PDF)',
        section: 'External',
        shortcut: '↗',
        action: () => openExternal('/Kuber_Sethi_Resume.pdf'),
      },
      {
        id: 'github',
        label: 'GitHub',
        section: 'Social',
        shortcut: '↗',
        action: () => openExternal(siteMetadata.github),
      },
      {
        id: 'linkedin',
        label: 'LinkedIn',
        section: 'Social',
        shortcut: '↗',
        action: () => openExternal(siteMetadata.linkedin),
      },
      {
        id: 'instagram',
        label: 'Instagram',
        section: 'Social',
        shortcut: '↗',
        action: () => openExternal(siteMetadata.instagram),
      },
      {
        id: 'facebook',
        label: 'Facebook',
        section: 'Social',
        shortcut: '↗',
        action: () => openExternal(siteMetadata.facebook),
      },
      {
        id: 'theme',
        label: theme === 'light' ? 'Switch to Dark Mode' : 'Switch to Light Mode',
        section: 'Appearance',
        action: () => {
          toggleTheme()
          setCmdOpen(false)
        },
      },
    ],
    [jumpTo, openExternal, posts, router, theme, toggleTheme]
  )

  const filteredCommands = useMemo(() => {
    const q = cmdQuery.trim().toLowerCase()
    if (!q) return commands
    return commands.filter(
      (item) => item.label.toLowerCase().includes(q) || item.section.toLowerCase().includes(q)
    )
  }, [cmdQuery, commands])

  const socialLinks = [
    { label: 'Resume (PDF)', handle: 'Kuber_Sethi_Resume.pdf', href: '/Kuber_Sethi_Resume.pdf' },
    { label: 'GitHub', handle: '@KuberSethi', href: siteMetadata.github },
    { label: 'LinkedIn', handle: '/in/kubersethi', href: siteMetadata.linkedin },
    { label: 'Instagram', handle: '@kuber_sethi', href: siteMetadata.instagram },
    { label: 'Facebook', handle: '/kuber.sethi', href: siteMetadata.facebook },
  ]

  return (
    <div id="top" className="min-h-screen bg-[var(--nous-stage)] text-[var(--nous-ink)]">
      {/* Signature Fixed Prussian Viewport Frame */}
      <div className="nous-viewport-frame" aria-hidden="true" />

      {/* 3-Column Architectural Sticky Header */}
      <header className={`nous-header ${pinned ? 'is-pinned' : ''}`}>
        <div className="mx-auto max-w-[1160px] px-6 py-4 sm:px-10 sm:py-6">
          {/* Desktop Header */}
          <div className="hidden grid-cols-[1fr_auto_1fr] items-center md:grid">
            <nav aria-label="Primary navigation" className="flex items-center justify-around pr-8">
              <a href="#about" className="nous-nav-link">
                About
              </a>
              <a href="#blog" className="nous-nav-link">
                Blog
              </a>
              <a href="#links" className="nous-nav-link">
                Links
              </a>
            </nav>

            <a
              href="#top"
              aria-label="Kuber Sethi home"
              className="text-[var(--nous-display)] transition-opacity hover:opacity-80"
            >
              <CrestMark />
            </a>

            <nav
              aria-label="Secondary navigation"
              className="flex items-center justify-around pl-8"
            >
              <a
                href="/Kuber_Sethi_Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="nous-nav-link"
              >
                Resume &#8599;
              </a>
              <button type="button" onClick={toggleTheme} className="nous-nav-link">
                {theme === 'light' ? 'Dark' : 'Light'}
              </button>
            </nav>
          </div>

          {/* Mobile Header */}
          <div className="flex items-center justify-between md:hidden">
            <a href="#top" aria-label="Kuber Sethi home" className="text-[var(--nous-display)]">
              <CrestMark />
            </a>
            <div className="flex items-center gap-4">
              <button type="button" onClick={toggleTheme} className="nous-nav-link">
                {theme === 'light' ? 'Dark' : 'Light'}
              </button>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(true)}
                aria-label="Open menu"
                className="font-ui cursor-pointer border border-[var(--nous-hairline-strong)] bg-transparent px-3 py-2 text-xs text-[var(--nous-display)]"
              >
                Menu
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main>
        {/* Hero Section */}
        <section className="mx-auto max-w-[1160px] px-6 pt-4 pb-14 sm:px-10 sm:pt-6 sm:pb-20">
          {/* Signature Interactive Command Bar */}
          <div className="mb-10 flex justify-center sm:mb-14">
            <button
              type="button"
              onClick={() => {
                setCmdQuery('')
                setCmdOpen(true)
              }}
              className="nous-cmd-bar"
              aria-label="Open quick navigation command menu"
            >
              <span className="flex items-center gap-3 text-left text-xs sm:text-sm">
                <svg
                  width="18"
                  height="14"
                  viewBox="0 0 18 14"
                  fill="none"
                  aria-hidden="true"
                  className="shrink-0 text-[var(--nous-display)]"
                >
                  <path d="M1 7H14M10 2L15.5 7L10 12" stroke="currentColor" strokeWidth="1.4" />
                </svg>
                <span className="font-mono text-[var(--nous-muted)]">Kuber : About</span>
              </span>
              <span className="flex items-center gap-1.5">
                <span className="font-ui hidden text-[10px] text-[var(--nous-muted)] sm:inline">
                  Toggle
                </span>
                <kbd className="nous-kbd">&#8984;</kbd>
                <kbd className="nous-kbd">K</kbd>
              </span>
            </button>
          </div>

          {/* Centered Editorial Hero */}
          <div className="mx-auto max-w-[1040px] text-left sm:text-center">
            <p className="font-ui text-xs font-medium text-[var(--nous-display)]">
              New York City &bull; Software Engineer
            </p>
            <h1 className="font-display mt-4 text-[clamp(4.1rem,13.5vw,10.2rem)] text-[var(--nous-display)]">
              Kuber Sethi
            </h1>
            <p className="mt-6 max-w-[46ch] text-base leading-relaxed text-[var(--nous-ink)] sm:mx-auto sm:mt-8 sm:text-lg">
              {bioParagraphs[0]}
            </p>

            {/* Flush-Adjacent Sharp Dual CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-0 sm:mt-10 sm:justify-center">
              <a href="#about" className="nous-btn-secondary">
                Read Bio
              </a>
              <a
                href="/Kuber_Sethi_Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="nous-btn-primary"
              >
                Resume PDF &#8599;
              </a>
            </div>
          </div>
        </section>

        {/* Full-Width Prussian Cyanotype Halftone Feature Panel (#about) */}
        <section id="about" className="mx-auto max-w-[1280px] px-3 sm:px-6">
          <div className="nous-cobalt-panel">
            {/* Art 1: Hubert Robert — Imaginary View of the Grand Gallery of the Louvre in Ruins (1796) */}
            <div className="w-full overflow-hidden bg-[var(--nous-panel-bg)]">
              <Image
                src="/static/images/louvre-horizon.png"
                alt="Prussian blue ordered halftone of Hubert Robert's Imaginary View of the Grand Gallery of the Louvre in Ruins (1796)"
                width={1280}
                height={520}
                className="nous-horizon-img"
                priority
              />
            </div>

            {/* Prussian Editorial Body */}
            <div className="mx-auto max-w-[1080px] px-6 pt-2 pb-16 sm:px-10 sm:pt-4 sm:pb-24">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="font-ui text-xs text-[var(--nous-panel-muted)]">
                  New York City &bull; Profile
                </p>
                <p className="font-ui text-[11px] text-[var(--nous-panel-muted)] opacity-80">
                  Hubert Robert &mdash; Louvre in Ruins (1796)
                </p>
              </div>
              <h2 className="font-display mt-3 text-[clamp(3.2rem,8.5vw,6.8rem)] text-[var(--nous-panel-heading)]">
                About Me
              </h2>

              <div className="mt-10 grid grid-cols-1 items-start gap-12 border-t border-[var(--nous-panel-hairline)] pt-10 md:grid-cols-12 md:gap-12">
                {/* Verbatim Bio Column */}
                <div className="space-y-6 text-base leading-[1.8] text-[var(--nous-panel-ink)] sm:text-[1.06rem] md:col-span-7">
                  {bioParagraphs.map((paragraph, idx) => (
                    <p key={idx}>{paragraph}</p>
                  ))}
                </div>

                {/* Duotone-to-Color Portrait Column */}
                <div className="flex flex-col items-start md:col-span-5 md:items-end">
                  <button
                    type="button"
                    onClick={() => setPhotoRevealed((r) => !r)}
                    aria-pressed={photoRevealed}
                    aria-label="Toggle color portrait preview"
                    className={`nous-duotone-frame cursor-pointer p-0 text-left ${
                      photoRevealed ? 'is-revealed' : ''
                    }`}
                  >
                    <Image
                      src="/static/images/kub.jpg"
                      alt="Kuber Sethi"
                      width={500}
                      height={500}
                      className="nous-duotone-base"
                    />
                    <span className="nous-duotone-dots" aria-hidden="true" />
                    <Image
                      src="/static/images/kub.jpg"
                      alt=""
                      aria-hidden="true"
                      width={500}
                      height={500}
                      className="nous-duotone-color"
                    />
                  </button>
                  <p className="font-ui mt-3 text-[11px] text-[var(--nous-panel-muted)]">
                    {photoRevealed ? 'Original • Tap for duotone' : 'Hover or tap for color'}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Writing / Blog Section */}
        <section id="blog" className="mx-auto max-w-[1080px] px-6 py-20 sm:px-10 sm:py-28">
          <p className="font-ui text-xs text-[var(--nous-muted)]">Writing &bull; Essays</p>
          <h2 className="font-display mt-3 text-[clamp(3rem,7.5vw,5.6rem)] text-[var(--nous-display)]">
            Blog
          </h2>

          <div className="mt-10 border-t border-[var(--nous-hairline)]">
            {posts.length === 0 ? (
              <p className="py-8 text-sm text-[var(--nous-muted)]">No posts yet.</p>
            ) : (
              posts.map((post) => (
                <article
                  key={post.slug}
                  className="grid grid-cols-1 gap-4 border-b border-[var(--nous-hairline)] py-9 md:grid-cols-12 md:items-baseline md:gap-8"
                >
                  <div className="font-ui text-xs text-[var(--nous-muted)] tabular-nums md:col-span-3">
                    <div>{formatDate(post.date)}</div>
                    <div className="mt-1 opacity-75">{post.readingTime}</div>
                  </div>
                  <div className="md:col-span-9">
                    <h3 className="font-display text-3xl text-[var(--nous-display)] sm:text-5xl">
                      <Link
                        href={`/blog/${post.slug}`}
                        className="text-inherit no-underline hover:underline"
                      >
                        {post.title}
                      </Link>
                    </h3>
                    {post.summary && (
                      <p className="mt-3 max-w-[60ch] text-base leading-relaxed text-[var(--nous-ink)]">
                        {post.summary}
                      </p>
                    )}
                    <div className="mt-6">
                      <Link href={`/blog/${post.slug}`} className="nous-btn-secondary">
                        Read Essay &rarr;
                      </Link>
                    </div>
                  </div>
                </article>
              ))
            )}
          </div>
        </section>

        {/* Orbital Geometry & Links Directory Section */}
        <section
          id="links"
          className="relative overflow-hidden border-t border-[var(--nous-hairline)] py-20 sm:py-28"
        >
          <div className="text-[var(--nous-display)]">
            <OrbitalBackdrop />
          </div>

          <div className="relative z-10 mx-auto max-w-[1080px] px-6 sm:px-10">
            <div className="grid grid-cols-1 items-center gap-14 md:grid-cols-12">
              {/* Centered Orbital Seal */}
              <div className="flex justify-center md:col-span-5">
                <CircularSeal />
              </div>

              {/* Links Directory */}
              <div className="md:col-span-7">
                <p className="font-ui text-xs text-[var(--nous-muted)]">
                  Elsewhere &bull; Directory
                </p>
                <h2 className="font-display mt-2 text-[clamp(2.8rem,6.5vw,5rem)] text-[var(--nous-display)]">
                  Links &amp; Socials
                </h2>

                <div className="mt-8">
                  {socialLinks.map((item) => (
                    <a
                      key={item.label}
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="nous-link-row"
                    >
                      <span className="font-ui text-xs font-medium sm:text-sm">{item.label}</span>
                      <span className="flex items-center gap-3 font-mono text-xs text-[var(--nous-muted)]">
                        <span className="hidden sm:inline">{item.handle}</span>
                        <span className="text-[var(--nous-display)]">&#8599;</span>
                      </span>
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Full-Width Prussian Cyanotype Footer with Ledoux Eye Theater Horizon */}
      <footer className="relative overflow-hidden bg-[var(--nous-panel-bg)] text-[var(--nous-panel-ink)]">
        {/* Art 2: Claude-Nicolas Ledoux — Coup d'œil du théâtre de Besançon (1804) */}
        <div className="mx-auto max-w-[1280px] px-3 sm:px-6">
          <div className="w-full overflow-hidden bg-[var(--nous-panel-bg)]">
            <Image
              src="/static/images/ledoux-horizon.png"
              alt="Prussian blue ordered halftone of Claude-Nicolas Ledoux's Eye Theater of Besançon (1804)"
              width={1280}
              height={500}
              className="nous-horizon-img"
            />
          </div>
        </div>

        <div className="mx-auto max-w-[1160px] px-6 pt-4 pb-12 sm:px-10 sm:pt-6 sm:pb-14">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:items-end">
            <div className="md:col-span-5">
              <CrestMark inverted />
              <p className="font-display mt-6 text-[clamp(2.6rem,7vw,5.4rem)] text-[var(--nous-panel-heading)] opacity-95">
                Kuber Sethi
              </p>
              <p className="font-ui mt-3 text-xs text-[var(--nous-panel-muted)]">
                New York City &bull; Software Engineer
              </p>
            </div>

            <div className="flex flex-wrap gap-x-6 gap-y-3 md:col-span-7 md:justify-end">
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

          <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--nous-panel-hairline)] pt-6">
            <p className="font-ui text-[11px] text-[var(--nous-panel-muted)] tabular-nums">
              &copy; {new Date().getFullYear()} Kuber Sethi &bull; Claude-Nicolas Ledoux (1804)
            </p>
            <button
              type="button"
              onClick={toggleTheme}
              className="font-ui cursor-pointer border border-[var(--nous-panel-hairline)] bg-transparent px-3 py-1.5 text-[11px] text-[var(--nous-panel-ink)] transition-colors hover:bg-white/10"
            >
              Theme: {theme === 'light' ? 'Light' : 'Dark'}
            </button>
          </div>
        </div>
      </footer>

      {/* Mobile Full-Screen Prussian Navigation Drawer */}
      {mobileMenuOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation menu"
          className="fixed inset-0 z-50 flex flex-col justify-between bg-[var(--nous-panel-bg)] p-6 text-[#f4f6fc]"
        >
          <div className="flex items-center justify-between">
            <CrestMark inverted />
            <button
              type="button"
              onClick={() => setMobileMenuOpen(false)}
              className="font-ui cursor-pointer border border-white/35 bg-transparent px-3 py-2 text-xs text-[#f4f4fc]"
            >
              Close
            </button>
          </div>

          <nav className="my-auto flex flex-col gap-5 py-8">
            <button
              type="button"
              onClick={() => jumpTo('about')}
              className="font-display cursor-pointer border-0 bg-transparent p-0 text-left text-5xl text-[#f4f6fc]"
            >
              About
            </button>
            <button
              type="button"
              onClick={() => jumpTo('blog')}
              className="font-display cursor-pointer border-0 bg-transparent p-0 text-left text-5xl text-[#f4f6fc]"
            >
              Blog
            </button>
            <button
              type="button"
              onClick={() => jumpTo('links')}
              className="font-display cursor-pointer border-0 bg-transparent p-0 text-left text-5xl text-[#f4f6fc]"
            >
              Links
            </button>
            <a
              href="/Kuber_Sethi_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileMenuOpen(false)}
              className="font-display text-5xl text-[#f4f4fc] no-underline"
            >
              Resume &#8599;
            </a>
          </nav>

          <div className="flex flex-wrap gap-x-6 gap-y-2 border-t border-white/25 pt-5">
            {socialLinks.slice(1).map((item) => (
              <a
                key={item.label}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="font-ui text-xs text-white/85"
              >
                {item.label} &#8599;
              </a>
            ))}
          </div>
        </div>
      )}

      {/* ⌘K Command Palette Modal */}
      {cmdOpen && (
        <div className="fixed inset-0 z-50 flex items-start justify-center px-4 pt-20 sm:pt-28">
          <button
            type="button"
            aria-label="Close quick navigation"
            onClick={() => setCmdOpen(false)}
            className="fixed inset-0 cursor-default border-0 bg-black/50 p-0"
          />
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Quick navigation"
            className="relative z-10 w-full max-w-[540px] border border-[var(--nous-hairline-strong)] bg-[var(--nous-slab)] shadow-xl"
          >
            <div className="flex items-center justify-between border-b border-[var(--nous-hairline)] px-4 py-3">
              <input
                ref={cmdInputRef}
                type="text"
                value={cmdQuery}
                onChange={(e) => setCmdQuery(e.target.value)}
                placeholder="Type a destination or link..."
                className="w-full bg-transparent font-mono text-sm text-[var(--nous-ink)] outline-none placeholder:text-[var(--nous-muted)]"
              />
              <kbd className="nous-kbd ml-3">ESC</kbd>
            </div>
            <ul className="max-h-[320px] divide-y divide-[var(--nous-hairline)] overflow-y-auto">
              {filteredCommands.length === 0 ? (
                <li className="px-4 py-6 font-mono text-xs text-[var(--nous-muted)]">
                  No matching commands.
                </li>
              ) : (
                filteredCommands.map((cmd) => (
                  <li key={cmd.id}>
                    <button
                      type="button"
                      onClick={cmd.action}
                      className="flex w-full cursor-pointer items-center justify-between bg-transparent px-4 py-3 text-left transition-colors hover:bg-[var(--nous-paper)]"
                    >
                      <span className="font-ui text-xs text-[var(--nous-display)]">
                        {cmd.label}
                      </span>
                      <span className="font-mono text-[11px] text-[var(--nous-muted)]">
                        {cmd.section} {cmd.shortcut || ''}
                      </span>
                    </button>
                  </li>
                ))
              )}
            </ul>
          </div>
        </div>
      )}
    </div>
  )
}
