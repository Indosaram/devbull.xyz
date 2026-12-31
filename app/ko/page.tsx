import Link from '@/components/Link'
import { allBlogs } from 'contentlayer/generated'
import { genPageMetadata } from 'app/seo'
import { getKoreanEssays } from '@/lib/posts'

export const metadata = {
  ...genPageMetadata({
    title: 'Korean Archive (한국어 아카이브)',
    description: 'Legacy Korean engineering posts preserved at devbull.xyz.',
  }),
  robots: {
    index: false,
    follow: true,
  },
}

export default async function KoreanArchivePage() {
  const posts = getKoreanEssays(allBlogs)

  return (
    <div lang="ko" style={{ wordBreak: 'keep-all' }} className="space-y-8 pt-10 pb-8 sm:pt-14">
      <header className="space-y-3 border-b border-[var(--border-hairline)] pb-6">
        <h1 className="font-display text-4xl leading-tight font-bold tracking-tight text-[var(--ink-primary)] sm:text-5xl">
          Korean Archive
        </h1>
        <p className="max-w-2xl text-base leading-relaxed text-[var(--ink-secondary)]">
          New articles on devbull.xyz are published in English. All {posts.length} earlier Korean
          engineering posts remain preserved here.{' '}
          <Link
            href="/blog"
            className="inline-flex min-h-[44px] items-center font-medium text-[var(--accent-primary)] underline underline-offset-4"
          >
            Read current English essays
          </Link>
        </p>
      </header>

      <ul className="divide-y divide-[var(--border-hairline)]">
        {posts.map((post) => (
          <li
            key={post.slug}
            className="flex flex-col gap-1 py-3 sm:flex-row sm:items-center sm:justify-between sm:gap-6"
          >
            <Link
              href={`/blog/${post.slug}`}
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
