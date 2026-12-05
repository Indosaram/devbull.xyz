import { slug } from 'github-slugger'
import Link from '@/components/Link'
import Tag from '@/components/Tag'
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
  translations?: Record<string, string>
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
  activeTab?: 'en' | 'ko' | 'archive' | 'tag'
  activeTag?: string
  tagCountsOverride?: Record<string, number>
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
  activeTab = 'en',
  activeTag,
  tagCountsOverride,
}: ListLayoutProps) {
  const rawCounts = (tagCountsOverride || (tagData as Record<string, number>)) ?? {}
  const sortedTags = Object.keys(rawCounts)
    .filter((k) => k && k !== 'none' && rawCounts[k] > 0)
    .sort((a, b) => rawCounts[b] - rawCounts[a])
    .slice(0, 18)

  const displayPosts = initialDisplayPosts.length > 0 ? initialDisplayPosts : posts

  const tabs = [
    { key: 'en' as const, label: 'English Essays', href: '/blog' },
    { key: 'ko' as const, label: 'Korean Essays (한국어)', href: '/ko' },
    { key: 'archive' as const, label: 'Reference Archive', href: '/archive' },
  ]

  return (
    <div className="space-y-10 pt-8 pb-8 sm:pt-12">
      {/* Visible Monograph Header on ALL viewports (fixes flat-type-hierarchy) */}
      <header className="space-y-4 border-b border-[var(--border-hairline)] pb-6">
        <div className="space-y-2">
          <h1 className="font-display text-4xl leading-tight font-bold tracking-tight text-[var(--ink-primary)] sm:text-5xl">
            {title}
          </h1>
          {subtitle && (
            <p className="max-w-3xl text-base leading-relaxed text-[var(--ink-secondary)]">
              {subtitle}
            </p>
          )}
        </div>

        {/* Language & Collection Switcher */}
        <div className="flex flex-wrap items-center gap-2 pt-1">
          {tabs.map((tab) => {
            const isCurrent = activeTab === tab.key
            return (
              <Link
                key={tab.key}
                href={tab.href}
                aria-current={isCurrent ? 'page' : undefined}
                className={
                  isCurrent
                    ? 'inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-md bg-[var(--ink-primary)] px-4 font-mono text-xs font-semibold text-[var(--bg-canvas)]'
                    : 'inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-md border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-4 font-mono text-xs font-medium text-[var(--ink-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--ink-primary)]'
                }
              >
                {tab.label}
              </Link>
            )
          })}
        </div>
      </header>

      <div className="grid gap-10 lg:grid-cols-12">
        {/* Curated Topic Filter Rail */}
        <aside aria-label="Topics" className="hidden lg:col-span-3 lg:block">
          <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4">
            <div className="mb-2 border-b border-[var(--border-hairline)] pb-2 font-mono text-xs font-semibold text-[var(--ink-primary)]">
              Topics
            </div>
            <ul className="flex flex-col gap-0.5">
              <li>
                <Link
                  href="/blog"
                  className={`flex min-h-[44px] items-center justify-between rounded-md px-3 font-mono text-xs font-medium ${
                    !activeTag && activeTab === 'en'
                      ? 'bg-[var(--bg-subtle)] font-semibold text-[var(--accent-primary)]'
                      : 'text-[var(--ink-secondary)] hover:bg-[var(--bg-subtle)] hover:text-[var(--ink-primary)]'
                  }`}
                >
                  <span>All English Essays</span>
                </Link>
              </li>
              {sortedTags.map((t) => {
                const isSelected = activeTag && slug(activeTag) === slug(t)
                return (
                  <li key={t}>
                    <Link
                      href={`/tags/${slug(t)}`}
                      aria-label={`View essays tagged ${t}`}
                      className={`flex min-h-[44px] items-center justify-between rounded-md px-3 font-mono text-xs ${
                        isSelected
                          ? 'bg-[var(--bg-subtle)] font-semibold text-[var(--accent-primary)]'
                          : 'font-medium text-[var(--ink-secondary)] hover:bg-[var(--bg-subtle)] hover:text-[var(--ink-primary)]'
                      }`}
                    >
                      <span>{t}</span>
                      <span className="text-[var(--ink-muted)] tabular-nums">{rawCounts[t]}</span>
                    </Link>
                  </li>
                )
              })}
            </ul>
          </div>
        </aside>

        {/* Essay Index */}
        <div className="lg:col-span-9">
          {displayPosts.length === 0 ? (
            <p className="py-8 text-sm text-[var(--ink-muted)]">No essays found in this view.</p>
          ) : (
            <ul className="divide-y divide-[var(--border-hairline)]">
              {displayPosts.map((post) => {
                const { path, date, title: postTitle, summary, tags, lang } = post
                const mins =
                  post.readingMinutes || Math.max(1, Math.round(post.readingTime?.minutes || 3))
                const href = path.startsWith('/') ? path : `/${path}`

                return (
                  <li key={path} className="py-6 first:pt-0">
                    <article
                      lang={lang === 'ko' ? 'ko' : 'en'}
                      style={lang === 'ko' ? { wordBreak: 'keep-all' } : undefined}
                      className="space-y-2.5"
                    >
                      <div className="flex flex-wrap items-center gap-3 font-mono text-xs text-[var(--ink-muted)] tabular-nums">
                        <time dateTime={date}>{formatIsoDate(date)}</time>
                        <span>·</span>
                        <span>{mins} min read</span>
                        {lang === 'ko' && (
                          <span className="rounded bg-[var(--bg-subtle)] px-2 py-0.5 text-[var(--ink-secondary)]">
                            KO
                          </span>
                        )}
                      </div>

                      <h2 className="font-display text-xl leading-snug font-bold tracking-tight sm:text-2xl">
                        <Link
                          href={href}
                          className="inline-flex min-h-[44px] items-center text-[var(--ink-primary)] hover:text-[var(--accent-primary)]"
                        >
                          {postTitle}
                        </Link>
                      </h2>

                      {summary && (
                        <p className="max-w-3xl text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-base">
                          {summary}
                        </p>
                      )}

                      {tags && tags.length > 0 && (
                        <div className="flex flex-wrap gap-1.5 pt-1">
                          {tags
                            .filter((t) => t && t.toLowerCase() !== 'none')
                            .slice(0, 5)
                            .map((tag) => (
                              <Tag key={tag} text={tag} interactive={false} />
                            ))}
                        </div>
                      )}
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
        </div>
      </div>
    </div>
  )
}
