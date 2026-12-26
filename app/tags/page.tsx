import Link from '@/components/Link'
import { slug } from 'github-slugger'
import tagData from 'app/tag-data.json'
import { genPageMetadata } from 'app/seo'

export const metadata = genPageMetadata({
  title: 'Topics',
  description: 'Index of topics and tags across dispatches.',
})

export default async function Page() {
  const tagCounts = tagData as Record<string, number>
  const tagKeys = Object.keys(tagCounts)
  const sortedTags = tagKeys.sort((a, b) => tagCounts[b] - tagCounts[a])

  return (
    <div className="pt-6 pb-8">
      <div className="border-b border-[var(--rule-strong)] pb-5">
        <p className="broadsheet-kicker">Index</p>
        <h1 className="broadsheet-headline mt-1 text-3xl font-semibold sm:text-4xl">Topics</h1>
      </div>

      <div className="pt-8">
        {tagKeys.length === 0 ? (
          <p className="text-[var(--ink-muted)]">No topics found.</p>
        ) : (
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-3">
            {sortedTags.map((t) => (
              <Link
                key={t}
                href={`/tags/${slug(t)}`}
                className="flex items-center justify-between border border-[var(--rule-hairline)] bg-[var(--paper-card)] px-4 py-3 transition-colors hover:border-[var(--editorial-accent)] hover:text-[var(--editorial-accent)]"
                aria-label={`View posts tagged ${t}`}
              >
                <span className="broadsheet-headline text-lg font-medium capitalize">
                  {t.replace(/-/g, ' ')}
                </span>
                <span className="broadsheet-meta text-xs">{tagCounts[t]}</span>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
