import Link from './Link'
import siteMetadata from '@/data/siteMetadata'

export default function Footer() {
  return (
    <footer className="mt-20 border-t border-[var(--border-hairline)] py-10">
      <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-1">
          <div className="font-display text-sm font-semibold text-[var(--ink-primary)]">
            {siteMetadata.author} · Systems, Rust &amp; AI Engineering
          </div>
          <p className="text-xs text-[var(--ink-muted)]">
            © {new Date().getFullYear()} {siteMetadata.author}. First-hand benchmarks and
            open-source engineering notes.
          </p>
        </div>

        <nav aria-label="Footer links" className="flex flex-wrap items-center gap-1">
          {siteMetadata.github && (
            <Link
              href={siteMetadata.github}
              className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-md px-3 font-mono text-xs font-medium text-[var(--ink-secondary)] hover:bg-[var(--bg-subtle)] hover:text-[var(--accent-primary)]"
            >
              GitHub
            </Link>
          )}
          {siteMetadata.linkedin && (
            <Link
              href={siteMetadata.linkedin}
              className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-md px-3 font-mono text-xs font-medium text-[var(--ink-secondary)] hover:bg-[var(--bg-subtle)] hover:text-[var(--accent-primary)]"
            >
              LinkedIn
            </Link>
          )}
          <Link
            href={`mailto:${siteMetadata.email}`}
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-md px-3 font-mono text-xs font-medium text-[var(--ink-secondary)] hover:bg-[var(--bg-subtle)] hover:text-[var(--accent-primary)]"
          >
            Email
          </Link>
          <Link
            href="/feed.xml"
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-md px-3 font-mono text-xs font-medium text-[var(--ink-secondary)] hover:bg-[var(--bg-subtle)] hover:text-[var(--accent-primary)]"
          >
            RSS (EN)
          </Link>
          <Link
            href="/feed-ko.xml"
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-md px-3 font-mono text-xs font-medium text-[var(--ink-secondary)] hover:bg-[var(--bg-subtle)] hover:text-[var(--accent-primary)]"
          >
            RSS (KO)
          </Link>
        </nav>
      </div>
    </footer>
  )
}
