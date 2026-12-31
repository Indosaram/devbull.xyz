import { slug } from 'github-slugger'
import Link from '@/components/Link'
import tagData from 'app/tag-data.json'

interface DisplayPost {
  path: string
  slug?: string
  date: string
  title: string
  summary?: string
  tags?: string[]
  lang?: string
  readingMinutes?: number
  readingTime?: { minutes?: number }
}

interface PaginationProps {
  totalPages: number
  currentPage: number
}

interface ListLayoutProps {
  posts?: DisplayPost[]
  title: string
  subtitle?: string
  initialDisplayPosts?: DisplayPost[]
  pagination?: PaginationProps
  basePath?: string
  activeTag?: string
  tagCountsOverride?: Record<string, number>
  showArchiveNote?: boolean
}

function formatIsoDate(dateStr: string) {
  const d = new Date(dateStr)
  if (Number.isNaN(d.getTime())) return String(dateStr).slice(0, 10)
  return d.toISOString().slice(0, 10)
}

function Pagination({
  totalPages,
  currentPage,
  basePath = 'blog',
}: PaginationProps & { basePath?: string }) {
  const prevPage = currentPage - 1 > 0
  const nextPage = currentPage + 1 <= totalPages

  return (
    <nav
      aria-label="Pagination"
      className="mt-8 flex items-center justify-between border-t border-[var(--border-hairline)] pt-6"
    >
      {prevPage ? (
        <Link
          href={currentPage - 1 === 1 ? `/${basePath}` : `/${basePath}/page/${currentPage - 1}`}
          rel="prev"
          className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-md border border-[var(--border-strong)] bg-[var(--bg-surface)] px-4 font-mono text-xs font-semibold text-[var(--ink-primary)] hover:bg-[var(--bg-subtle)]"
        >
          Previous
        </Link>
      ) : (
        <span className="inline-flex min-h-[44px] items-center px-4 font-mono text-xs text-[var(--ink-muted)]">
          Previous
        </span>
      )}

      <span className="font-mono text-xs font-medium text-[var(--ink-muted)] tabular-nums">
        Page {currentPage} of {totalPages}
      </span>

      {nextPage ? (
        <Link
          href={`/${basePath}/page/${currentPage + 1}`}
          rel="next"
          className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-md border border-[var(--border-strong)] bg-[var(--bg-surface)] px-4 font-mono text-xs font-semibold text-[var(--ink-primary)] hover:bg-[var(--bg-subtle)]"
        >
          Next
        </Link>
      ) : (
        <span className="inline-flex min-h-[44px] items-center px-4 font-mono text-xs text-[var(--ink-muted)]">
          Next
        </span>
      )}
    </nav>
  )
}

export default function ListLayoutWithTags({
  posts = [],
  title,
  subtitle,
  initialDisplayPosts = [],
  pagination,
  basePath = 'blog',
  activeTag,
  tagCountsOverride,
  showArchiveNote = true,
}: ListLayoutProps) {
  const rawCounts = (tagCountsOverride || (tagData as Record<string, number>)) ?? {}
  const multiTags = Object.keys(rawCounts)
    .filter((k) => k && k !== 'none' && rawCounts[k] >= 2)
    .sort((a, b) => rawCounts[b] - rawCounts[a])
  const sortedTags = (
    multiTags.length >= 4
      ? multiTags
      : Object.keys(rawCounts)
          .filter((k) => k && k !== 'none' && rawCounts[k] > 0)
          .sort((a, b) => rawCounts[b] - rawCounts[a])
  ).slice(0, 9)

  const displayPosts = initialDisplayPosts.length > 0 ? initialDisplayPosts : posts

  return (
    <div className="space-y-10 pt-10 pb-8 sm:pt-14">
      <header className="space-y-4 border-b border-[var(--border-hairline)] pb-6">
        <h1 className="font-display text-4xl leading-tight font-bold tracking-tight text-[var(--ink-primary)] sm:text-5xl">
          {title}
        </h1>
        {subtitle && (
          <p className="max-w-2xl text-base leading-relaxed text-[var(--ink-secondary)]">
            {subtitle}
          </p>
        )}

        {sortedTags.length > 0 && (
          <nav aria-label="Topics" className="flex flex-wrap items-center gap-1.5 pt-2">
            <Link
              href="/blog"
              aria-current={!activeTag ? 'page' : undefined}
              className={
                !activeTag
                  ? 'inline-flex min-h-[44px] min-w-[44px] items-center rounded-md bg-[var(--ink-primary)] px-3.5 font-mono text-xs font-semibold text-[var(--bg-canvas)]'
                  : 'inline-flex min-h-[44px] min-w-[44px] items-center rounded-md border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3.5 font-mono text-xs font-medium text-[var(--ink-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--ink-primary)]'
              }
            >
              All
            </Link>
            {sortedTags.map((t) => {
              const isSelected = Boolean(activeTag && slug(activeTag) === slug(t))
              return (
                <Link
                  key={t}
                  href={`/tags/${slug(t)}`}
                  aria-current={isSelected ? 'page' : undefined}
                  aria-label={`View essays tagged ${t}`}
                  className={
                    isSelected
                      ? 'inline-flex min-h-[44px] min-w-[44px] items-center gap-1.5 rounded-md bg-[var(--ink-primary)] px-3.5 font-mono text-xs font-semibold text-[var(--bg-canvas)]'
                      : 'inline-flex min-h-[44px] min-w-[44px] items-center gap-1.5 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3.5 font-mono text-xs font-medium text-[var(--ink-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--ink-primary)]'
                  }
                >
                  <span>{t}</span>
                  <span className="tabular-nums opacity-70">{rawCounts[t]}</span>
                </Link>
              )
            })}
          </nav>
        )}
      </header>

      <div>
        {displayPosts.length === 0 ? (
          <p className="py-8 text-sm text-[var(--ink-muted)]">No essays found in this topic.</p>
        ) : (
          <ul className="divide-y divide-[var(--border-hairline)]">
            {displayPosts.map((post) => {
              const { path, date, title: postTitle, summary, lang } = post
              const mins =
                post.readingMinutes || Math.max(1, Math.round(post.readingTime?.minutes || 3))
              const href = path.startsWith('/') ? path : `/${path}`

              return (
                <li key={path} className="py-7 first:pt-0">
                  <article
                    lang={lang === 'ko' ? 'ko' : 'en'}
                    style={lang === 'ko' ? { wordBreak: 'keep-all' } : undefined}
                    className="grid gap-2 md:grid-cols-12 md:gap-8"
                  >
                    <div className="flex items-center gap-3 pt-1 font-mono text-xs text-[var(--ink-muted)] tabular-nums md:col-span-3 md:flex-col md:items-start md:gap-1">
                      <time dateTime={date}>{formatIsoDate(date)}</time>
                      <span>{mins} min read</span>
                    </div>

                    <div className="min-w-0 space-y-2 md:col-span-9">
                      <h2 className="font-display text-xl leading-snug font-bold tracking-tight sm:text-2xl">
                        <Link
                          href={href}
                          className="inline-flex min-h-[44px] items-center text-[var(--ink-primary)] hover:text-[var(--accent-primary)]"
                        >
                          {postTitle}
                        </Link>
                      </h2>

                      {summary && (
                        <p className="max-w-3xl text-sm leading-relaxed break-words text-[var(--ink-secondary)] sm:text-base">
                          {summary}
                        </p>
                      )}
                    </div>
                  </article>
                </li>
              )
            })}
          </ul>
        )}

        {pagination && pagination.totalPages > 1 && (
          <Pagination
            currentPage={pagination.currentPage}
            totalPages={pagination.totalPages}
            basePath={basePath}
          />
        )}

        {showArchiveNote && (
          <p className="mt-10 border-t border-[var(--border-hairline)] pt-6 text-xs text-[var(--ink-muted)]">
            Older Korean engineering notes and study references are kept in the{' '}
            <Link
              href="/archive"
              className="inline-flex min-h-[44px] items-center text-[var(--ink-secondary)] underline underline-offset-4 hover:text-[var(--accent-primary)]"
            >
              archive
            </Link>
            .
          </p>
        )}
      </div>
    </div>
  )
}
