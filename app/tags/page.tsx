import Link from '@/components/Link'
import { slug } from 'github-slugger'
import { allBlogs } from 'contentlayer/generated'
import { getEnglishEssays, getTagCounts } from '@/lib/posts'
import { genPageMetadata } from 'app/seo'

export const metadata = genPageMetadata({
  title: 'Topics',
  description: 'Engineering essay topics across Rust, Python, PyO3, CI/CD, and AI agents.',
})

export default async function Page() {
  const posts = getEnglishEssays(allBlogs)
  const tagMap = getTagCounts(posts)
  const sortedTags = Object.keys(tagMap).sort((a, b) => tagMap[b].count - tagMap[a].count)

  return (
    <div className="space-y-8 pt-10 pb-8 sm:pt-14">
      <header className="space-y-2 border-b border-[var(--border-hairline)] pb-6">
        <h1 className="font-display text-4xl leading-tight font-bold tracking-tight text-[var(--ink-primary)] sm:text-5xl">
          Topics
        </h1>
        <p className="text-base text-[var(--ink-secondary)]">
          Browse essays by topic ({sortedTags.length} topics).
        </p>
      </header>

      <div className="flex flex-wrap gap-2">
        {sortedTags.length === 0 && (
          <p className="text-sm text-[var(--ink-muted)]">No topics found.</p>
        )}
        {sortedTags.map((key) => (
          <Link
            key={key}
            href={`/tags/${slug(key)}`}
            aria-label={`View essays tagged ${tagMap[key].label}`}
            className="inline-flex min-h-[44px] min-w-[44px] items-center gap-2 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3.5 font-mono text-xs font-medium text-[var(--ink-primary)] hover:border-[var(--border-strong)] hover:text-[var(--accent-primary)]"
          >
            <span>{tagMap[key].label}</span>
            <span className="text-[var(--ink-muted)] tabular-nums">{tagMap[key].count}</span>
          </Link>
        ))}
      </div>
    </div>
  )
}
