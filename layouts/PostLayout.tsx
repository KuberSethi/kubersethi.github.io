import { ReactNode } from 'react'
import { CoreContent } from 'pliny/utils/contentlayer'
import type { Blog, Authors } from 'contentlayer/generated'
import Link from '@/components/Link'
import PageTitle from '@/components/PageTitle'
import Image from '@/components/Image'
import Tag from '@/components/Tag'
import siteMetadata from '@/data/siteMetadata'
import ScrollTopAndComment from '@/components/ScrollTopAndComment'

const editUrl = (path: string) => `${siteMetadata.siteRepo}/blob/master/data/${path}`

const postDateTemplate: Intl.DateTimeFormatOptions = {
  weekday: 'long',
  year: 'numeric',
  month: 'long',
  day: 'numeric',
}

interface LayoutProps {
  content: CoreContent<Blog>
  authorDetails: CoreContent<Authors>[]
  next?: { path: string; title: string }
  prev?: { path: string; title: string }
  children: ReactNode
}

export default function PostLayout({ content, authorDetails, next, prev, children }: LayoutProps) {
  const { filePath, path, date, title, summary, tags, readingTime } = content
  const basePath = path.split('/')[0]

  return (
    <>
      <ScrollTopAndComment />
      <article className="pt-6 pb-8">
        {/* Broadsheet Article Header */}
        <header className="border-b border-[var(--rule-strong)] pb-7 text-center">
          <div className="mb-3 flex flex-wrap items-center justify-center gap-x-3 gap-y-1">
            <span className="broadsheet-kicker">Dispatch</span>
            <span className="text-[var(--rule-hairline)]" aria-hidden="true">
              |
            </span>
            <time dateTime={date} className="broadsheet-meta">
              {new Date(date).toLocaleDateString(siteMetadata.locale, postDateTemplate)}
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

          <div className="mx-auto max-w-3xl">
            <PageTitle>{title}</PageTitle>
            {summary && (
              <p className="mt-4 text-lg leading-relaxed text-[var(--ink-secondary)] italic">
                {summary}
              </p>
            )}
          </div>
        </header>

        {/* Two-Column Editorial Reading Layout */}
        <div className="grid grid-cols-1 gap-10 pt-8 xl:grid-cols-12 xl:gap-0">
          {/* Left Margin Rail (Byline, Tags, Folio Navigation) */}
          <aside className="order-2 border-t border-[var(--rule-hairline)] pt-6 xl:order-1 xl:col-span-3 xl:border-t-0 xl:border-r xl:border-[var(--rule-hairline)] xl:pt-2 xl:pr-8">
            <div className="space-y-7 xl:sticky xl:top-8">
              <div>
                <p className="broadsheet-kicker mb-3">Byline</p>
                <ul className="space-y-4">
                  {authorDetails.map((author) => (
                    <li className="flex items-center space-x-3" key={author.name}>
                      {author.avatar && (
                        <Image
                          src={author.avatar}
                          width={44}
                          height={44}
                          alt={author.name}
                          className="editorial-photo h-11 w-11 border border-[var(--rule-hairline)] object-cover"
                        />
                      )}
                      <div>
                        <Link
                          href="/about"
                          className="broadsheet-headline block text-base font-semibold hover:text-[var(--editorial-accent)]"
                        >
                          {author.name}
                        </Link>
                        {author.occupation && (
                          <span className="broadsheet-meta block text-[10px]">
                            {author.occupation}
                          </span>
                        )}
                      </div>
                    </li>
                  ))}
                </ul>
              </div>

              {tags && tags.length > 0 && (
                <div className="border-t border-[var(--rule-subtle)] pt-5">
                  <h2 className="broadsheet-kicker mb-3">Filed Under</h2>
                  <div className="flex flex-wrap">
                    {tags.map((tag) => (
                      <Tag key={tag} text={tag} />
                    ))}
                  </div>
                </div>
              )}

              {(next || prev) && (
                <div className="space-y-5 border-t border-[var(--rule-subtle)] pt-5">
                  {prev && prev.path && (
                    <div>
                      <h2 className="broadsheet-meta mb-1 text-[10px]">&larr; Earlier Dispatch</h2>
                      <Link
                        href={`/${prev.path}`}
                        className="broadsheet-headline text-base font-medium text-[var(--ink-primary)] transition-colors hover:text-[var(--editorial-accent)]"
                      >
                        {prev.title}
                      </Link>
                    </div>
                  )}
                  {next && next.path && (
                    <div>
                      <h2 className="broadsheet-meta mb-1 text-[10px]">Newer Dispatch &rarr;</h2>
                      <Link
                        href={`/${next.path}`}
                        className="broadsheet-headline text-base font-medium text-[var(--ink-primary)] transition-colors hover:text-[var(--editorial-accent)]"
                      >
                        {next.title}
                      </Link>
                    </div>
                  )}
                </div>
              )}

              <div className="border-t border-[var(--rule-subtle)] pt-5">
                <Link
                  href={`/${basePath}`}
                  className="font-mono text-xs tracking-[0.1em] text-[var(--editorial-accent)] uppercase hover:text-[var(--editorial-accent-hover)]"
                  aria-label="Back to all dispatches"
                >
                  &larr; All dispatches
                </Link>
              </div>
            </div>
          </aside>

          {/* Main Reading Column */}
          <div className="order-1 xl:order-2 xl:col-span-9 xl:pl-10">
            <div className="prose editorial-prose dark:prose-invert mx-auto max-w-[68ch] pb-8">
              {children}
            </div>

            <div className="mx-auto flex max-w-[68ch] flex-wrap items-center justify-between gap-4 border-t border-[var(--rule-hairline)] pt-5 font-mono text-xs text-[var(--ink-muted)]">
              <Link
                href={`/${basePath}`}
                className="tracking-[0.08em] text-[var(--editorial-accent)] uppercase hover:text-[var(--editorial-accent-hover)]"
              >
                &larr; Return to Blog
              </Link>
              <Link
                href={editUrl(filePath)}
                className="tracking-[0.08em] uppercase hover:text-[var(--editorial-accent)]"
              >
                View source on GitHub &#8599;
              </Link>
            </div>
          </div>
        </div>
      </article>
    </>
  )
}
