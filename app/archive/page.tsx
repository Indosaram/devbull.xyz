import Link from '@/components/Link'
import { allBlogs } from 'contentlayer/generated'
import { genPageMetadata } from 'app/seo'
import { getArchivePosts, getKoreanEssays } from '@/lib/posts'

export const metadata = {
  ...genPageMetadata({
    title: 'Archive',
    description:
      'Legacy Korean engineering posts, algorithm notes, and CLI references preserved at devbull.xyz.',
  }),
  robots: {
    index: false,
    follow: true,
  },
}

export default async function ArchivePage() {
  const koreanPosts = getKoreanEssays(allBlogs)
  const studyNotes = getArchivePosts(allBlogs)

  return (
    <div className="space-y-12 pt-10 pb-8 sm:pt-14">
      <header className="space-y-3 border-b border-[var(--border-hairline)] pb-6">
        <h1 className="font-display text-4xl leading-tight font-bold tracking-tight text-[var(--ink-primary)] sm:text-5xl">
          Archive
        </h1>
        <p className="max-w-2xl text-base leading-relaxed text-[var(--ink-secondary)]">
          devbull.xyz now publishes new essays in English. Earlier Korean posts (
          {koreanPosts.length}) and algorithm/CLI study notes ({studyNotes.length}) remain
          accessible here without cluttering the main essay index.
        </p>
        <div className="flex flex-wrap items-center gap-4 pt-1 font-mono text-xs">
          <Link
            href="/blog"
            className="inline-flex min-h-[44px] items-center font-semibold text-[var(--accent-primary)] underline underline-offset-4"
          >
            English Essays
          </Link>
          <Link
            href="/ko"
            className="inline-flex min-h-[44px] items-center text-[var(--ink-secondary)] underline underline-offset-4 hover:text-[var(--ink-primary)]"
          >
            Korean Archive ({koreanPosts.length})
          </Link>
        </div>
      </header>

      <section aria-labelledby="ko-archive-heading" className="space-y-4">
        <h2
          id="ko-archive-heading"
          className="font-display text-xl font-bold text-[var(--ink-primary)]"
        >
          Earlier Korean Engineering Posts ({koreanPosts.length})
        </h2>
        <ul className="divide-y divide-[var(--border-hairline)] border-t border-[var(--border-hairline)]">
          {koreanPosts.slice(0, 40).map((post) => (
            <li
              key={post.slug}
              className="flex flex-col gap-1 py-2.5 sm:flex-row sm:items-center sm:justify-between sm:gap-6"
            >
              <Link
                href={`/blog/${post.slug}`}
                lang="ko"
                style={{ wordBreak: 'keep-all' }}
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
        {koreanPosts.length > 40 && (
          <Link
            href="/ko"
            className="inline-flex min-h-[44px] items-center font-mono text-xs font-semibold text-[var(--accent-primary)] underline underline-offset-4"
          >
            View all {koreanPosts.length} Korean posts
          </Link>
        )}
      </section>

      <section aria-labelledby="study-archive-heading" className="space-y-4">
        <h2
          id="study-archive-heading"
          className="font-display text-xl font-bold text-[var(--ink-primary)]"
        >
          Study &amp; Algorithm Notes ({studyNotes.length})
        </h2>
        <ul className="divide-y divide-[var(--border-hairline)] border-t border-[var(--border-hairline)]">
          {studyNotes.slice(0, 60).map((post) => (
            <li
              key={post.slug}
              className="flex flex-col gap-1 py-2.5 sm:flex-row sm:items-center sm:justify-between sm:gap-6"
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
      </section>
    </div>
  )
}
