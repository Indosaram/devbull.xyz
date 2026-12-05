import Link from '@/components/Link'
import { allBlogs } from 'contentlayer/generated'
import { genPageMetadata } from 'app/seo'
import { getArchivePosts } from '@/lib/posts'

export const metadata = {
  ...genPageMetadata({
    title: 'Reference & Study Archive',
    description: 'Legacy algorithm notes, SQL solutions, and Linux/cloud quick-reference entries.',
  }),
  robots: {
    index: false,
    follow: true,
  },
}

export default async function ArchivePage() {
  const archivePosts = getArchivePosts(allBlogs)

  return (
    <div className="space-y-8 pt-8 pb-8 sm:pt-12">
      <header className="space-y-4 border-b border-[var(--border-hairline)] pb-6">
        <h1 className="font-display text-4xl leading-tight font-bold tracking-tight text-[var(--ink-primary)] sm:text-5xl">
          Reference Archive
        </h1>
        <p className="max-w-3xl text-base leading-relaxed text-[var(--ink-secondary)]">
          Historical algorithm practice notes, SQL exercises, and quick CLI references (
          {archivePosts.length} entries). Separated from primary feeds to keep the main essay index
          focused on first-hand engineering research.
        </p>
        <div className="flex flex-wrap gap-2 pt-1">
          <Link
            href="/blog"
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-md border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-4 font-mono text-xs font-medium text-[var(--ink-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--ink-primary)]"
          >
            English Essays
          </Link>
          <Link
            href="/ko"
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-md border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-4 font-mono text-xs font-medium text-[var(--ink-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--ink-primary)]"
          >
            Korean Essays (한국어)
          </Link>
          <span
            aria-current="page"
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-md bg-[var(--ink-primary)] px-4 font-mono text-xs font-semibold text-[var(--bg-canvas)]"
          >
            Reference Archive
          </span>
        </div>
      </header>

      <ul className="divide-y divide-[var(--border-hairline)]">
        {archivePosts.slice(0, 80).map((post) => (
          <li
            key={post.slug}
            className="flex flex-col gap-1 py-3 sm:flex-row sm:items-center sm:justify-between"
          >
            <Link
              href={`/blog/${post.slug}`}
              lang={post.lang}
              style={post.lang === 'ko' ? { wordBreak: 'keep-all' } : undefined}
              className="font-display inline-flex min-h-[44px] items-center text-base font-medium text-[var(--ink-primary)] hover:text-[var(--accent-primary)]"
            >
              {post.title}
            </Link>
            <time
              dateTime={post.date}
              className="shrink-0 font-mono text-xs text-[var(--ink-muted)] tabular-nums"
            >
              {String(post.date).slice(0, 10)}
            </time>
          </li>
        ))}
      </ul>
    </div>
  )
}
