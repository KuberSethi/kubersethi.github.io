import Link from '@/components/Link'
import Image from '@/components/Image'
import Tag from '@/components/Tag'
import SocialIcon from '@/components/social-icons'
import siteMetadata from '@/data/siteMetadata'
import projectsData from '@/data/projectsData'
import tagData from 'app/tag-data.json'
import { slug as slugify } from 'github-slugger'
import { formatDate } from 'pliny/utils/formatDate'
import type { CoreContent } from 'pliny/utils/contentlayer'
import type { Blog } from 'contentlayer/generated'

const MAX_SECONDARY = 4

interface HomeProps {
  posts: CoreContent<Blog>[]
}

export default function Home({ posts }: HomeProps) {
  const leadPost = posts[0]
  const secondaryPosts = posts.slice(1, 1 + MAX_SECONDARY)
  const featuredProjects = projectsData.slice(0, 4)

  const tagCounts = tagData as Record<string, number>
  const sortedTags = Object.keys(tagCounts)
    .sort((a, b) => tagCounts[b] - tagCounts[a])
    .slice(0, 8)

  return (
    <div className="pt-6 pb-4">
      {/* Main Broadsheet Asymmetric Grid */}
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-0">
        {/* Primary Editorial Column (8 cols) */}
        <div className="lg:col-span-8 lg:border-r lg:border-[var(--rule-hairline)] lg:pr-9">
          {/* Lead Dispatch */}
          {leadPost ? (
            <article className="pb-8">
              <div className="mb-3 flex flex-wrap items-center gap-x-3 gap-y-1">
                <span className="broadsheet-kicker">Lead Dispatch</span>
                <span className="text-[var(--rule-hairline)]" aria-hidden="true">
                  |
                </span>
                <time dateTime={leadPost.date} className="broadsheet-meta">
                  {formatDate(leadPost.date, siteMetadata.locale)}
                </time>
                {leadPost.readingTime?.text && (
                  <>
                    <span className="text-[var(--rule-hairline)]" aria-hidden="true">
                      &middot;
                    </span>
                    <span className="broadsheet-meta">{leadPost.readingTime.text}</span>
                  </>
                )}
              </div>

              <h1 className="broadsheet-headline text-3xl leading-tight font-semibold sm:text-4xl md:text-[2.65rem] md:leading-[1.12]">
                <Link
                  href={`/blog/${leadPost.slug}`}
                  className="transition-colors hover:text-[var(--editorial-accent)]"
                >
                  {leadPost.title}
                </Link>
              </h1>

              {leadPost.summary && (
                <p className="mt-4 text-lg leading-relaxed text-[var(--ink-secondary)]">
                  {leadPost.summary}
                </p>
              )}

              <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
                <div className="flex flex-wrap">
                  {leadPost.tags?.map((tag) => (
                    <Tag key={tag} text={tag} />
                  ))}
                </div>
                <Link
                  href={`/blog/${leadPost.slug}`}
                  className="font-mono text-xs tracking-[0.12em] text-[var(--editorial-accent)] uppercase transition-colors hover:text-[var(--editorial-accent-hover)]"
                  aria-label={`Continue reading "${leadPost.title}"`}
                >
                  Continue reading &rarr;
                </Link>
              </div>
            </article>
          ) : (
            <div className="py-10 text-[var(--ink-muted)]">No dispatches published yet.</div>
          )}

          {/* Secondary Dispatches */}
          {secondaryPosts.length > 0 && (
            <section className="border-t border-[var(--rule-strong)] pt-7 pb-8">
              <div className="mb-5 flex items-baseline justify-between">
                <h2 className="broadsheet-kicker">Recent Dispatches</h2>
                <Link
                  href="/blog"
                  className="font-mono text-[11px] tracking-[0.1em] text-[var(--ink-muted)] uppercase transition-colors hover:text-[var(--editorial-accent)]"
                >
                  All dispatches &rarr;
                </Link>
              </div>

              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 sm:gap-8">
                {secondaryPosts.map((post, idx) => (
                  <article
                    key={post.slug}
                    className={`flex flex-col justify-between ${
                      idx % 2 === 1 ? 'sm:border-l sm:border-[var(--rule-hairline)] sm:pl-8' : ''
                    }`}
                  >
                    <div>
                      <time dateTime={post.date} className="broadsheet-meta block">
                        {formatDate(post.date, siteMetadata.locale)}
                      </time>
                      <h3 className="broadsheet-headline mt-2 text-xl leading-snug font-semibold sm:text-2xl">
                        <Link
                          href={`/blog/${post.slug}`}
                          className="transition-colors hover:text-[var(--editorial-accent)]"
                        >
                          {post.title}
                        </Link>
                      </h3>
                      {post.summary && (
                        <p className="mt-2.5 text-[0.95rem] leading-relaxed text-[var(--ink-secondary)]">
                          {post.summary}
                        </p>
                      )}
                    </div>
                    <div className="mt-4 flex flex-wrap items-center justify-between gap-2 pt-2">
                      <div className="flex flex-wrap">
                        {post.tags?.slice(0, 2).map((tag) => (
                          <Tag key={tag} text={tag} />
                        ))}
                      </div>
                      <Link
                        href={`/blog/${post.slug}`}
                        className="font-mono text-[11px] tracking-[0.1em] text-[var(--editorial-accent)] uppercase hover:text-[var(--editorial-accent-hover)]"
                      >
                        Read &rarr;
                      </Link>
                    </div>
                  </article>
                ))}
              </div>
            </section>
          )}

          {/* Selected Projects Below the Fold */}
          <section className="border-t border-[var(--rule-strong)] pt-7">
            <div className="mb-5 flex items-baseline justify-between">
              <h2 className="broadsheet-kicker">From the Projects Desk</h2>
              <Link
                href="/projects"
                className="font-mono text-[11px] tracking-[0.1em] text-[var(--ink-muted)] uppercase transition-colors hover:text-[var(--editorial-accent)]"
              >
                Full archive &rarr;
              </Link>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              {featuredProjects.map((project) => (
                <article
                  key={project.title}
                  className="border-t border-[var(--rule-hairline)] pt-4"
                >
                  {project.meta && (
                    <span className="broadsheet-meta block text-[10px]">{project.meta}</span>
                  )}
                  <h3 className="broadsheet-headline mt-1 text-lg font-semibold">
                    {project.href ? (
                      <Link
                        href={project.href}
                        className="transition-colors hover:text-[var(--editorial-accent)]"
                      >
                        {project.title}
                      </Link>
                    ) : (
                      project.title
                    )}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
                    {project.description}
                  </p>
                </article>
              ))}
            </div>
          </section>
        </div>

        {/* Right Editorial Sidebar (4 cols) */}
        <aside className="space-y-8 lg:col-span-4 lg:pl-9">
          {/* About Card on Folded Paper Stock */}
          <section className="group border border-[var(--rule-hairline)] bg-[var(--paper-surface)] p-5">
            <p className="broadsheet-kicker mb-3">About the Author</p>
            <div className="flex items-start gap-4">
              <Image
                src="/static/images/kub.jpg"
                alt="Kuber Sethi"
                width={84}
                height={84}
                className="editorial-photo h-20 w-20 shrink-0 border border-[var(--rule-hairline)] object-cover"
              />
              <div>
                <h2 className="broadsheet-headline text-xl font-semibold">Kuber Sethi</h2>
                <p className="broadsheet-meta mt-0.5 text-[10px]">New York City</p>
              </div>
            </div>

            <p className="mt-4 text-[0.95rem] leading-relaxed text-[var(--ink-secondary)]">
              Hi! I&apos;m Kuber Sethi, a Software Engineer living in New York City. I&apos;m
              currently working at Yext, and in the past I&apos;ve worked at startups like Forward
              as well as larger companies like AWS and Ancestry.
            </p>

            <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-[var(--rule-hairline)] pt-3 font-mono text-xs tracking-[0.08em] uppercase">
              <Link
                href="/about"
                className="text-[var(--editorial-accent)] hover:text-[var(--editorial-accent-hover)]"
              >
                Full bio &rarr;
              </Link>
              <a
                href="/Kuber_Sethi_Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[var(--ink-secondary)] hover:text-[var(--editorial-accent)]"
              >
                Resume &#8599;
              </a>
            </div>
          </section>

          {/* Topics Index */}
          {sortedTags.length > 0 && (
            <section className="border-t border-[var(--rule-strong)] pt-5">
              <div className="mb-3 flex items-baseline justify-between">
                <h2 className="broadsheet-kicker">Index &amp; Topics</h2>
                <Link
                  href="/tags"
                  className="font-mono text-[10px] tracking-[0.1em] text-[var(--ink-muted)] uppercase hover:text-[var(--editorial-accent)]"
                >
                  All &rarr;
                </Link>
              </div>
              <ul className="divide-y divide-[var(--rule-subtle)]">
                {sortedTags.map((t) => (
                  <li key={t} className="flex items-center justify-between py-2 text-sm">
                    <Link
                      href={`/tags/${slugify(t)}`}
                      className="text-[var(--ink-primary)] capitalize transition-colors hover:text-[var(--editorial-accent)]"
                    >
                      {t.replace(/-/g, ' ')}
                    </Link>
                    <span className="broadsheet-meta text-[11px]">{tagCounts[t]}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {/* Elsewhere / Social Directory */}
          <section className="border-t border-[var(--rule-strong)] pt-5">
            <h2 className="broadsheet-kicker mb-3">Elsewhere</h2>
            <p className="mb-4 text-sm leading-relaxed text-[var(--ink-secondary)]">
              Find me around the web or follow along via RSS.
            </p>
            <div className="flex items-center space-x-5">
              <SocialIcon kind="github" href={siteMetadata.github} size={5} />
              <SocialIcon kind="linkedin" href={siteMetadata.linkedin} size={5} />
              <SocialIcon kind="instagram" href={siteMetadata.instagram} size={5} />
              <SocialIcon kind="facebook" href={siteMetadata.facebook} size={5} />
            </div>
          </section>
        </aside>
      </div>
    </div>
  )
}
