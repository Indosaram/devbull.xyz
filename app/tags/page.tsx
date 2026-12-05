import Link from '@/components/Link'
import { slug } from 'github-slugger'
import tagData from 'app/tag-data.json'
import { genPageMetadata } from 'app/seo'

export const metadata = genPageMetadata({
  title: 'Topics',
  description: 'Engineering essay topics across Rust, Python, PyO3, observability, and AI agents.',
})

export default async function Page() {
  const tagCounts = tagData as Record<string, number>
  const sortedTags = Object.keys(tagCounts)
    .filter((k) => k && k !== 'none' && tagCounts[k] > 0)
    .sort((a, b) => tagCounts[b] - tagCounts[a])

  return (
    <div className="space-y-8 pt-8 pb-8 sm:pt-12">
      <header className="space-y-2 border-b border-[var(--border-hairline)] pb-6">
        <h1 className="font-display text-4xl leading-tight font-bold tracking-tight text-[var(--ink-primary)] sm:text-5xl">
          Topics
        </h1>
        <p className="text-base text-[var(--ink-secondary)]">
          Curated engineering topics across English and Korean essays.
        </p>
      </header>

      <div className="flex flex-wrap gap-2.5">
        {sortedTags.length === 0 && (
          <p className="text-sm text-[var(--ink-muted)]">No tags found.</p>
        )}
        {sortedTags.map((t) => (
          <Link
            key={t}
            href={`/tags/${slug(t)}`}
            aria-label={`View essays tagged ${t}`}
            className="inline-flex min-h-[44px] min-w-[44px] items-center gap-2 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3.5 font-mono text-xs font-medium text-[var(--ink-primary)] hover:border-[var(--border-strong)] hover:text-[var(--accent-primary)]"
          >
            <span>{t}</span>
            <span className="text-[var(--ink-muted)] tabular-nums">({tagCounts[t]})</span>
          </Link>
        ))}
      </div>
    </div>
  )
}
