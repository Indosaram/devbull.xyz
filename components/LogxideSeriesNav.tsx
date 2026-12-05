import Link from '@/components/Link'

interface SeriesNavProps {
  current: 1 | 2 | 3
}

const parts = [
  {
    num: 1 as const,
    kicker: 'Part I · Integration',
    title: 'Production Guide: Zero-Config Sentry, OTLP & Framework Hooks',
    href: '/blog/logxide/production-guide',
  },
  {
    num: 2 as const,
    kicker: 'Part II · Concurrency',
    title: 'The Deadlock War Story: Lock Ordering Across Rust & the GIL',
    href: '/blog/logxide/deadlock-war-story',
  },
  {
    num: 3 as const,
    kicker: 'Part III · Python 3.15t',
    title: 'Free-Threaded Python 3.15t & Killing the Last GIL Re-entry',
    href: '/blog/logxide/free-threaded-python-315t',
  },
]

export default function LogxideSeriesNav({ current }: SeriesNavProps) {
  return (
    <nav
      aria-label="LogXide engineering series"
      className="not-prose my-8 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4 sm:p-5"
    >
      <div className="mb-3 flex items-center justify-between gap-2 border-b border-[var(--border-hairline)] pb-2.5">
        <span className="font-mono text-xs font-semibold tracking-tight text-[var(--ink-primary)]">
          Series · Building the Fastest Python Logger in Rust (LogXide v0.4.0)
        </span>
        <span className="font-mono text-xs text-[var(--ink-muted)] tabular-nums">
          {current} / 3
        </span>
      </div>
      <ol className="grid gap-2 sm:grid-cols-3">
        {parts.map((part) => {
          const active = part.num === current
          if (active) {
            return (
              <li
                key={part.num}
                aria-current="page"
                className="flex min-h-[44px] flex-col justify-between rounded-md border border-[var(--border-strong)] bg-[var(--bg-subtle)] p-3"
              >
                <span className="font-mono text-xs font-semibold text-[var(--accent-primary)]">
                  {part.kicker} · Reading
                </span>
                <span className="font-display mt-1 text-sm leading-snug font-semibold text-[var(--ink-primary)]">
                  {part.title}
                </span>
              </li>
            )
          }
          return (
            <li key={part.num}>
              <Link
                href={part.href}
                className="flex h-full min-h-[44px] flex-col justify-between rounded-md border border-[var(--border-hairline)] p-3 transition-opacity hover:border-[var(--border-strong)] hover:bg-[var(--bg-subtle)]"
              >
                <span className="font-mono text-xs font-medium text-[var(--ink-muted)]">
                  {part.kicker}
                </span>
                <span className="font-display mt-1 text-sm leading-snug font-semibold text-[var(--ink-primary)]">
                  {part.title}
                </span>
              </Link>
            </li>
          )
        })}
      </ol>
    </nav>
  )
}
