import Link from '@/components/Link'

export default function NotFound() {
  return (
    <div className="flex flex-col items-start gap-6 py-20 md:flex-row md:items-center md:gap-10">
      <h1 className="font-display text-6xl font-bold tracking-tight text-[var(--ink-primary)] md:border-r md:border-[var(--border-hairline)] md:pr-10 md:text-7xl">
        404
      </h1>
      <div className="max-w-md space-y-4">
        <p className="font-display text-xl font-bold text-[var(--ink-primary)]">Page not found.</p>
        <p className="text-sm leading-relaxed text-[var(--ink-secondary)]">
          The requested path does not exist. Browse English essays, open-source projects, or return
          to the homepage.
        </p>
        <div className="flex flex-wrap gap-3 pt-1">
          <Link
            href="/"
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-md bg-[var(--accent-primary)] px-4 font-mono text-xs font-semibold text-white hover:bg-[var(--accent-primary-hover)] dark:text-[rgb(11,15,20)]"
          >
            Homepage
          </Link>
          <Link
            href="/blog"
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-md border border-[var(--border-strong)] bg-[var(--bg-surface)] px-4 font-mono text-xs font-semibold text-[var(--ink-primary)] hover:bg-[var(--bg-subtle)]"
          >
            English Essays
          </Link>
        </div>
      </div>
    </div>
  )
}
