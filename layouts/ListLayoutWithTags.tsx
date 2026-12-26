'use client'

import { usePathname } from 'next/navigation'
import { slug } from 'github-slugger'
import { formatDate } from 'pliny/utils/formatDate'
import { CoreContent } from 'pliny/utils/contentlayer'
import type { Blog } from 'contentlayer/generated'
import Link from '@/components/Link'
import Tag from '@/components/Tag'
import siteMetadata from '@/data/siteMetadata'
import tagData from 'app/tag-data.json'

interface PaginationProps {
  totalPages: number
  currentPage: number
}

interface ListLayoutProps {
  posts: CoreContent<Blog>[]
  title: string
  initialDisplayPosts?: CoreContent<Blog>[]
  pagination?: PaginationProps
}

function Pagination({ totalPages, currentPage }: PaginationProps) {
  const pathname = usePathname()
  const basePath = pathname
    .replace(/^\//, '')
    .replace(/\/page\/\d+\/?$/, '')
    .replace(/\/$/, '')
  const prevPage = currentPage - 1 > 0
  const nextPage = currentPage + 1 <= totalPages

  return (
    <div className="border-t border-[var(--rule-strong)] pt-6 pb-4">
      <nav className="flex items-center justify-between font-mono text-xs tracking-[0.1em] uppercase">
        {!prevPage ? (
          <span className="text-[var(--ink-muted)] opacity-50">&larr; Previous</span>
        ) : (
          <Link
            href={currentPage - 1 === 1 ? `/${basePath}/` : `/${basePath}/page/${currentPage - 1}`}
            rel="prev"
            className="text-[var(--editorial-accent)] hover:text-[var(--editorial-accent-hover)]"
          >
            &larr; Previous
          </Link>
        )}
        <span className="text-[var(--ink-muted)]">
          Page {currentPage} of {totalPages}
        </span>
        {!nextPage ? (
          <span className="text-[var(--ink-muted)] opacity-50">Next &rarr;</span>
        ) : (
          <Link
            href={`/${basePath}/page/${currentPage + 1}`}
            rel="next"
            className="text-[var(--editorial-accent)] hover:text-[var(--editorial-accent-hover)]"
          >
            Next &rarr;
          </Link>
        )}
      </nav>
    </div>
  )
}

export default function ListLayoutWithTags({
  posts,
  title,
  initialDisplayPosts = [],
  pagination,
}: ListLayoutProps) {
  const pathname = usePathname()
  const tagCounts = tagData as Record<string, number>
  const tagKeys = Object.keys(tagCounts)
  const sortedTags = tagKeys.sort((a, b) => tagCounts[b] - tagCounts[a])

  const displayPosts = initialDisplayPosts.length > 0 ? initialDisplayPosts : posts

  return (
    <div className="pt-6 pb-8">
      {/* Section Header */}
      <div className="border-b border-[var(--rule-strong)] pb-5">
        <p className="broadsheet-kicker">Archive</p>
        <h1 className="broadsheet-headline mt-1 text-3xl font-semibold sm:text-4xl">{title}</h1>
      </div>

      <div className="grid grid-cols-1 gap-8 pt-6 md:grid-cols-12 md:gap-0">
        {/* Tag Index Rail */}
        <aside className="md:col-span-3 md:border-r md:border-[var(--rule-hairline)] md:pr-6">
          <div className="border border-[var(--rule-hairline)] bg-[var(--paper-surface)] p-5 md:sticky md:top-8">
            {pathname.startsWith('/blog') ? (
              <h2 className="broadsheet-kicker mb-3">All Dispatches</h2>
            ) : (
              <Link
                href="/blog"
                className="broadsheet-kicker mb-3 block hover:text-[var(--editorial-accent-hover)]"
              >
                &larr; All Dispatches
              </Link>
            )}
            <ul className="divide-y divide-[var(--rule-subtle)]">
              {sortedTags.map((t) => {
                const isCurrent =
                  decodeURI(pathname.split('/tags/')[1] || '').replace(/\/$/, '') === slug(t)
                return (
                  <li key={t} className="flex items-center justify-between py-2 text-sm">
                    {isCurrent ? (
                      <span className="font-semibold text-[var(--editorial-accent)] capitalize">
                        {t.replace(/-/g, ' ')}
                      </span>
                    ) : (
                      <Link
                        href={`/tags/${slug(t)}`}
                        className="text-[var(--ink-secondary)] capitalize transition-colors hover:text-[var(--editorial-accent)]"
                        aria-label={`View posts tagged ${t}`}
                      >
                        {t.replace(/-/g, ' ')}
                      </Link>
                    )}
                    <span className="broadsheet-meta text-[11px]">{tagCounts[t]}</span>
                  </li>
                )
              })}
            </ul>
          </div>
        </aside>

        {/* Dispatches List */}
        <div className="md:col-span-9 md:pl-9">
          <ul className="divide-y divide-[var(--rule-hairline)]">
            {displayPosts.length === 0 && (
              <li className="py-8 text-[var(--ink-muted)]">No dispatches found.</li>
            )}
            {displayPosts.map((post) => {
              const { path, date, title: postTitle, summary, tags, readingTime } = post
              return (
                <li key={path} className="py-6 first:pt-0">
                  <article className="space-y-2.5">
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                      <time dateTime={date} className="broadsheet-meta" suppressHydrationWarning>
                        {formatDate(date, siteMetadata.locale)}
                      </time>
                      {readingTime?.text && (
                        <>
                          <span className="text-[var(--rule-hairline)]" aria-hidden="true">
                            &middot;
                          </span>
                          <span className="broadsheet-meta">{readingTime.text}</span>
                        </>
                      )}
                    </div>

                    <h2 className="broadsheet-headline text-2xl leading-snug font-semibold sm:text-3xl">
                      <Link
                        href={`/${path}`}
                        className="transition-colors hover:text-[var(--editorial-accent)]"
                      >
                        {postTitle}
                      </Link>
                    </h2>

                    {summary && (
                      <p className="max-w-2xl text-[0.98rem] leading-relaxed text-[var(--ink-secondary)]">
                        {summary}
                      </p>
                    )}

                    <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                      <div className="flex flex-wrap">
                        {tags?.map((tag) => (
                          <Tag key={tag} text={tag} />
                        ))}
                      </div>
                      <Link
                        href={`/${path}`}
                        className="font-mono text-xs tracking-[0.1em] text-[var(--editorial-accent)] uppercase hover:text-[var(--editorial-accent-hover)]"
                      >
                        Read dispatch &rarr;
                      </Link>
                    </div>
                  </article>
                </li>
              )
            })}
          </ul>
          {pagination && pagination.totalPages > 1 && (
            <Pagination currentPage={pagination.currentPage} totalPages={pagination.totalPages} />
          )}
        </div>
      </div>
    </div>
  )
}
