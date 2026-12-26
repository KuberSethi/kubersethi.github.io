'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { MDXLayoutRenderer } from 'pliny/mdx-components'
import Image from '@/components/Image'
import SocialIcon from '@/components/social-icons'
import siteMetadata from '@/data/siteMetadata'
import type { Project } from '@/data/projectsData'

export interface NewspaperPost {
  slug: string
  title: string
  date: string
  summary?: string
  bodyCode: string
}

interface NewspaperProps {
  posts: NewspaperPost[]
  bioParagraphs: string[]
  projects: Project[]
}

type PageId = 'front' | 'about' | 'blog' | 'projects'
type TurnDirection = 'forward' | 'backward'

const PAGE_ORDER: PageId[] = ['front', 'about', 'blog', 'projects']

const PAGE_LABELS: Record<PageId, string> = {
  front: 'Front Page',
  about: 'About',
  blog: 'Blog',
  projects: 'Projects',
}

interface PageState {
  page: PageId
  postSlug: string | null
}

function parseHash(hash: string): PageState {
  const clean = hash.replace(/^#\/?/, '').trim()
  if (!clean || clean === 'front') return { page: 'front', postSlug: null }
  if (clean === 'about') return { page: 'about', postSlug: null }
  if (clean === 'projects') return { page: 'projects', postSlug: null }
  if (clean === 'blog') return { page: 'blog', postSlug: null }
  if (clean.startsWith('blog/')) {
    return { page: 'blog', postSlug: decodeURIComponent(clean.slice(5)) }
  }
  return { page: 'front', postSlug: null }
}

function toHash(state: PageState): string {
  if (state.page === 'front') return ''
  if (state.page === 'blog' && state.postSlug) return `#blog/${encodeURIComponent(state.postSlug)}`
  return `#${state.page}`
}

export default function Newspaper({ posts, bioParagraphs, projects }: NewspaperProps) {
  const [current, setCurrent] = useState<PageState>({ page: 'front', postSlug: null })
  const [turning, setTurning] = useState<{
    leaving: PageState
    direction: TurnDirection
  } | null>(null)
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  const currentIdx = PAGE_ORDER.indexOf(current.page)

  const turnTo = useCallback(
    (next: PageState, forcedDir?: TurnDirection, pushHash = true) => {
      if (next.page === current.page && next.postSlug === current.postSlug) return

      const fromIdx = PAGE_ORDER.indexOf(current.page)
      const toIdx = PAGE_ORDER.indexOf(next.page)
      let direction: TurnDirection = forcedDir || (toIdx >= fromIdx ? 'forward' : 'backward')
      if (!forcedDir && next.page === current.page) {
        direction = next.postSlug ? 'forward' : 'backward'
      }

      if (timerRef.current) clearTimeout(timerRef.current)

      const snapshot = current
      setTurning({ leaving: snapshot, direction })
      setCurrent(next)

      if (pushHash && typeof window !== 'undefined') {
        const nextHash = toHash(next)
        if (nextHash) {
          window.history.pushState(null, '', nextHash)
        } else {
          window.history.pushState(null, '', window.location.pathname)
        }
      }

      timerRef.current = setTimeout(() => {
        setTurning(null)
      }, 630)
    },
    [current]
  )

  // Sync initial hash & browser back/forward
  useEffect(() => {
    const initial = parseHash(window.location.hash)
    if (initial.page !== 'front' || initial.postSlug) {
      setCurrent(initial)
    }

    const onHashChange = () => {
      const next = parseHash(window.location.hash)
      setCurrent(next)
    }
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  // Keyboard arrow page-turning
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return
      const tag = (e.target as HTMLElement)?.tagName
      if (tag === 'INPUT' || tag === 'TEXTAREA') return

      if (e.key === 'ArrowRight') {
        if (currentIdx < PAGE_ORDER.length - 1) {
          turnTo({ page: PAGE_ORDER[currentIdx + 1], postSlug: null }, 'forward')
        }
      } else if (e.key === 'ArrowLeft') {
        if (current.page === 'blog' && current.postSlug) {
          turnTo({ page: 'blog', postSlug: null }, 'backward')
        } else if (currentIdx > 0) {
          turnTo({ page: PAGE_ORDER[currentIdx - 1], postSlug: null }, 'backward')
        }
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [current, currentIdx, turnTo])

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current)
    }
  }, [])

  const renderPageContent = (state: PageState, interactive: boolean) => {
    const handleNav = (next: PageState, dir?: TurnDirection) => {
      if (!interactive) return
      turnTo(next, dir)
    }

    if (state.page === 'front') {
      return (
        <div className="grid grid-cols-1 gap-8 pt-6 md:grid-cols-12 md:gap-0">
          {/* Left Wide Column */}
          <div className="md:col-span-8 md:border-r md:border-[var(--rule-thin)] md:pr-8">
            {/* ABOUT SECTION ON FRONT PAGE */}
            <section className="pb-7">
              <button
                type="button"
                onClick={() => handleNav({ page: 'about', postSlug: null }, 'forward')}
                className="font-headline block cursor-pointer border-0 bg-transparent p-0 text-left text-3xl leading-tight font-black tracking-tight uppercase hover:underline sm:text-4xl"
              >
                About Me
              </button>
              <div className="rule-thin mt-2 mb-4" />
              <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
                <Image
                  src="/static/images/kub.jpg"
                  alt="Kuber Sethi"
                  width={150}
                  height={150}
                  className="newsprint-photo h-36 w-36 shrink-0 object-cover"
                />
                <div className="space-y-3 text-[0.98rem] leading-[1.72]">
                  {bioParagraphs.slice(0, 2).map((p, idx) => (
                    <p key={idx} className={idx === 0 ? 'drop-cap' : ''}>
                      {p}
                    </p>
                  ))}
                  <p className="pt-1">
                    <button
                      type="button"
                      onClick={() => handleNav({ page: 'about', postSlug: null }, 'forward')}
                      className="cursor-pointer border-0 bg-transparent p-0 text-xs font-bold tracking-[0.12em] uppercase underline underline-offset-4"
                    >
                      Turn to Page 2 &rarr;
                    </button>
                  </p>
                </div>
              </div>
            </section>

            {/* PROJECTS SECTION ON FRONT PAGE */}
            <section className="rule-heavy pt-6">
              <button
                type="button"
                onClick={() => handleNav({ page: 'projects', postSlug: null }, 'forward')}
                className="font-headline block cursor-pointer border-0 bg-transparent p-0 text-left text-2xl leading-tight font-black tracking-tight uppercase hover:underline sm:text-3xl"
              >
                Projects
              </button>
              <div className="rule-thin mt-2 mb-4" />
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                {projects.slice(0, 4).map((project, idx) => (
                  <article
                    key={project.title}
                    className={
                      idx % 2 === 1 ? 'sm:border-l sm:border-[var(--rule-thin)] sm:pl-6' : ''
                    }
                  >
                    <h3 className="font-headline text-lg leading-snug font-bold">
                      {project.title}
                    </h3>
                    {project.meta && (
                      <p className="mt-0.5 text-xs tracking-wider text-[var(--ink-muted)] uppercase">
                        {project.meta}
                      </p>
                    )}
                    <p className="mt-2 text-sm leading-[1.68] text-[var(--ink-mid)]">
                      {project.description}
                    </p>
                  </article>
                ))}
              </div>
              <p className="mt-5">
                <button
                  type="button"
                  onClick={() => handleNav({ page: 'projects', postSlug: null }, 'forward')}
                  className="cursor-pointer border-0 bg-transparent p-0 text-xs font-bold tracking-[0.12em] uppercase underline underline-offset-4"
                >
                  All Projects — Page 4 &rarr;
                </button>
              </p>
            </section>
          </div>

          {/* Right Column */}
          <aside className="space-y-7 md:col-span-4 md:pl-8">
            {/* BLOG SECTION ON FRONT PAGE */}
            <section>
              <button
                type="button"
                onClick={() => handleNav({ page: 'blog', postSlug: null }, 'forward')}
                className="font-headline block cursor-pointer border-0 bg-transparent p-0 text-left text-2xl leading-tight font-black tracking-tight uppercase hover:underline sm:text-3xl"
              >
                Blog
              </button>
              <div className="rule-thin mt-2 mb-4" />
              {posts.length === 0 ? (
                <p className="text-sm text-[var(--ink-muted)]">No posts yet.</p>
              ) : (
                <ul className="divide-y divide-[var(--rule-thin)]">
                  {posts.slice(0, 5).map((post) => (
                    <li key={post.slug} className="py-3 first:pt-0">
                      <button
                        type="button"
                        onClick={() => handleNav({ page: 'blog', postSlug: post.slug }, 'forward')}
                        className="font-headline block cursor-pointer border-0 bg-transparent p-0 text-left text-lg leading-snug font-bold hover:underline"
                      >
                        {post.title}
                      </button>
                      {post.summary && (
                        <p className="mt-1 text-sm leading-relaxed text-[var(--ink-mid)]">
                          {post.summary}
                        </p>
                      )}
                    </li>
                  ))}
                </ul>
              )}
              <p className="mt-4">
                <button
                  type="button"
                  onClick={() => handleNav({ page: 'blog', postSlug: null }, 'forward')}
                  className="cursor-pointer border-0 bg-transparent p-0 text-xs font-bold tracking-[0.12em] uppercase underline underline-offset-4"
                >
                  Open Blog — Page 3 &rarr;
                </button>
              </p>
            </section>

            {/* RESUME & LINKS */}
            <section className="rule-heavy pt-5">
              <h2 className="font-headline text-xl font-black uppercase">Links</h2>
              <div className="rule-thin mt-2 mb-4" />
              <div className="space-y-3 text-sm">
                <p>
                  <a
                    href="/Kuber_Sethi_Resume.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-bold tracking-wider uppercase underline underline-offset-4"
                  >
                    Resume (PDF) &#8599;
                  </a>
                </p>
                <div className="flex items-center space-x-5 pt-2">
                  <SocialIcon kind="facebook" href={siteMetadata.facebook} size={5} />
                  <SocialIcon kind="instagram" href={siteMetadata.instagram} size={5} />
                  <SocialIcon kind="github" href={siteMetadata.github} size={5} />
                  <SocialIcon kind="linkedin" href={siteMetadata.linkedin} size={5} />
                </div>
              </div>
            </section>
          </aside>
        </div>
      )
    }

    if (state.page === 'about') {
      return (
        <section className="pt-6">
          <h1 className="font-headline text-4xl font-black tracking-tight uppercase sm:text-5xl">
            About Me
          </h1>
          <div className="rule-double mt-3 mb-7" />

          <div className="grid grid-cols-1 gap-8 md:grid-cols-12 md:gap-0">
            <div className="md:col-span-4 md:border-r md:border-[var(--rule-thin)] md:pr-8">
              <Image
                src="/static/images/kub.jpg"
                alt="Kuber Sethi"
                width={320}
                height={320}
                className="newsprint-photo aspect-square w-full max-w-[260px] object-cover"
              />
              <div className="mt-5 space-y-3 border-t border-[var(--rule-thin)] pt-4">
                <p>
                  <a
                    href="/Kuber_Sethi_Resume.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-bold tracking-[0.12em] uppercase underline underline-offset-4"
                  >
                    Resume (PDF) &#8599;
                  </a>
                </p>
                <div className="flex items-center space-x-5 pt-1">
                  <SocialIcon kind="facebook" href={siteMetadata.facebook} size={5} />
                  <SocialIcon kind="instagram" href={siteMetadata.instagram} size={5} />
                  <SocialIcon kind="github" href={siteMetadata.github} size={5} />
                  <SocialIcon kind="linkedin" href={siteMetadata.linkedin} size={5} />
                </div>
              </div>
            </div>

            <div className="space-y-5 text-[1.04rem] leading-[1.82] md:col-span-8 md:pl-9">
              {bioParagraphs.map((paragraph, idx) => (
                <p key={idx} className={idx === 0 ? 'drop-cap' : ''}>
                  {paragraph}
                </p>
              ))}
            </div>
          </div>
        </section>
      )
    }

    if (state.page === 'blog') {
      const selectedPost = state.postSlug ? posts.find((p) => p.slug === state.postSlug) : null

      if (selectedPost) {
        return (
          <article className="pt-6">
            <button
              type="button"
              onClick={() => handleNav({ page: 'blog', postSlug: null }, 'backward')}
              className="mb-4 cursor-pointer border-0 bg-transparent p-0 text-xs font-bold tracking-[0.12em] uppercase underline underline-offset-4"
            >
              &larr; Back to Blog
            </button>
            <h1 className="font-headline text-3xl leading-tight font-black sm:text-5xl">
              {selectedPost.title}
            </h1>
            {selectedPost.summary && (
              <p className="mt-3 text-lg leading-relaxed text-[var(--ink-mid)] italic">
                {selectedPost.summary}
              </p>
            )}
            <div className="rule-double mt-4 mb-7" />
            <div className="newspaper-prose max-w-[68ch]">
              <MDXLayoutRenderer code={selectedPost.bodyCode} />
            </div>
          </article>
        )
      }

      return (
        <section className="pt-6">
          <h1 className="font-headline text-4xl font-black tracking-tight uppercase sm:text-5xl">
            Blog
          </h1>
          <div className="rule-double mt-3 mb-7" />

          {posts.length === 0 ? (
            <p className="text-base text-[var(--ink-muted)]">No posts yet.</p>
          ) : (
            <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
              {posts.map((post, idx) => (
                <article
                  key={post.slug}
                  className={`pb-6 ${
                    idx % 2 === 1 ? 'md:border-l md:border-[var(--rule-thin)] md:pl-8' : ''
                  }`}
                >
                  <h2 className="font-headline text-2xl leading-snug font-bold">
                    <button
                      type="button"
                      onClick={() => handleNav({ page: 'blog', postSlug: post.slug }, 'forward')}
                      className="cursor-pointer border-0 bg-transparent p-0 text-left hover:underline"
                    >
                      {post.title}
                    </button>
                  </h2>
                  {post.summary && (
                    <p className="mt-2 text-[0.98rem] leading-[1.72] text-[var(--ink-mid)]">
                      {post.summary}
                    </p>
                  )}
                  <p className="mt-3">
                    <button
                      type="button"
                      onClick={() => handleNav({ page: 'blog', postSlug: post.slug }, 'forward')}
                      className="cursor-pointer border-0 bg-transparent p-0 text-xs font-bold tracking-[0.12em] uppercase underline underline-offset-4"
                    >
                      Read &rarr;
                    </button>
                  </p>
                </article>
              ))}
            </div>
          )}
        </section>
      )
    }

    // Projects page
    return (
      <section className="pt-6">
        <h1 className="font-headline text-4xl font-black tracking-tight uppercase sm:text-5xl">
          Projects
        </h1>
        <div className="rule-double mt-3 mb-7" />

        <div className="grid grid-cols-1 gap-x-8 gap-y-7 md:grid-cols-2">
          {projects.map((project, idx) => (
            <article
              key={project.title}
              className={`border-b border-[var(--rule-thin)] pb-6 ${
                idx % 2 === 1 ? 'md:border-l md:border-l-[var(--rule-thin)] md:pl-8' : ''
              }`}
            >
              <h2 className="font-headline text-2xl leading-snug font-bold">
                {project.href ? (
                  <a
                    href={project.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:underline"
                  >
                    {project.title}
                  </a>
                ) : (
                  project.title
                )}
              </h2>
              {project.meta && (
                <p className="mt-1 text-xs tracking-wider text-[var(--ink-muted)] uppercase">
                  {project.meta}
                </p>
              )}
              <p className="mt-2.5 text-[0.98rem] leading-[1.72] text-[var(--ink-mid)]">
                {project.description}
              </p>
            </article>
          ))}
        </div>
      </section>
    )
  }

  const renderMasthead = (activePage: PageId, interactive: boolean) => (
    <header>
      <div className="rule-double" />
      <div className="py-5 text-center sm:py-6">
        <button
          type="button"
          onClick={() => interactive && turnTo({ page: 'front', postSlug: null }, 'backward')}
          className="font-masthead cursor-pointer border-0 bg-transparent p-0 text-4xl leading-none font-black tracking-tight sm:text-6xl"
        >
          Kuber Sethi
        </button>
      </div>
      <nav
        aria-label="Newspaper sections"
        className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 border-y-2 border-[var(--rule-heavy)] py-2.5 text-xs font-bold tracking-[0.14em] uppercase sm:gap-x-10"
      >
        {PAGE_ORDER.map((pageId) => {
          const active = activePage === pageId
          return (
            <button
              key={pageId}
              type="button"
              onClick={() => interactive && turnTo({ page: pageId, postSlug: null })}
              className={`cursor-pointer border-0 bg-transparent p-0 tracking-[0.14em] uppercase transition-opacity ${
                active
                  ? 'underline decoration-2 underline-offset-4'
                  : 'opacity-75 hover:opacity-100'
              }`}
            >
              {PAGE_LABELS[pageId]}
            </button>
          )
        })}
        <a
          href="/Kuber_Sethi_Resume.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className="tracking-[0.14em] uppercase opacity-75 transition-opacity hover:opacity-100"
        >
          Resume &#8599;
        </a>
      </nav>
    </header>
  )

  const renderFooter = (activePage: PageId, interactive: boolean) => {
    const idx = PAGE_ORDER.indexOf(activePage)
    const prevPage = idx > 0 ? PAGE_ORDER[idx - 1] : null
    const nextPage = idx < PAGE_ORDER.length - 1 ? PAGE_ORDER[idx + 1] : null

    return (
      <footer className="mt-12 border-t-2 border-[var(--rule-heavy)] pt-4 pb-2">
        <div className="flex items-center justify-between text-xs font-bold tracking-[0.12em] uppercase">
          <div className="w-1/3 text-left">
            {prevPage ? (
              <button
                type="button"
                onClick={() =>
                  interactive && turnTo({ page: prevPage, postSlug: null }, 'backward')
                }
                className="cursor-pointer border-0 bg-transparent p-0 uppercase hover:underline"
              >
                &larr; {PAGE_LABELS[prevPage]}
              </button>
            ) : (
              <span className="opacity-35">&larr; Front</span>
            )}
          </div>
          <div className="w-1/3 text-center text-[var(--ink-muted)]">
            Page {idx + 1} of {PAGE_ORDER.length}
          </div>
          <div className="w-1/3 text-right">
            {nextPage ? (
              <button
                type="button"
                onClick={() => interactive && turnTo({ page: nextPage, postSlug: null }, 'forward')}
                className="cursor-pointer border-0 bg-transparent p-0 uppercase hover:underline"
              >
                {PAGE_LABELS[nextPage]} &rarr;
              </button>
            ) : (
              <button
                type="button"
                onClick={() => interactive && turnTo({ page: 'front', postSlug: null }, 'backward')}
                className="cursor-pointer border-0 bg-transparent p-0 uppercase hover:underline"
              >
                Front Page &rarr;
              </button>
            )}
          </div>
        </div>
      </footer>
    )
  }

  const nextCornerPage: PageId =
    currentIdx < PAGE_ORDER.length - 1 ? PAGE_ORDER[currentIdx + 1] : 'front'

  return (
    <div className="min-h-screen px-2 py-4 sm:px-6 sm:py-8">
      <div className="newspaper-stage mx-auto max-w-[1060px]">
        <div className="newspaper-sheet paper-grain min-h-[calc(100vh-4rem)] px-5 py-6 sm:px-10 sm:py-9">
          {/* Active Underlying Sheet */}
          <div className="relative z-10 flex min-h-[calc(100vh-8.5rem)] flex-col justify-between">
            <div>
              {renderMasthead(current.page, true)}
              <main>{renderPageContent(current, true)}</main>
            </div>
            {renderFooter(current.page, true)}
          </div>

          {/* Folded Corner Turn Button */}
          <button
            type="button"
            aria-label={`Turn page to ${PAGE_LABELS[nextCornerPage]}`}
            title={`Turn page → ${PAGE_LABELS[nextCornerPage]}`}
            onClick={() =>
              turnTo(
                { page: nextCornerPage, postSlug: null },
                nextCornerPage === 'front' ? 'backward' : 'forward'
              )
            }
            className="page-corner-fold"
          />

          {/* 3D Turning Page Leaf */}
          {turning && (
            <>
              <div className="page-turn-under-shadow" />
              <div
                className={`page-turn-leaf ${
                  turning.direction === 'forward' ? 'turn-forward' : 'turn-backward'
                }`}
              >
                <div className="page-turn-face page-turn-front px-5 py-6 sm:px-10 sm:py-9">
                  <div className="flex min-h-[calc(100vh-8.5rem)] flex-col justify-between">
                    <div>
                      {renderMasthead(turning.leaving.page, false)}
                      <div>{renderPageContent(turning.leaving, false)}</div>
                    </div>
                    {renderFooter(turning.leaving.page, false)}
                  </div>
                </div>
                <div className="page-turn-face page-turn-back" />
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  )
}
