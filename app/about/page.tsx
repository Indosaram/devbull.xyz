import Image from '@/components/Image'
import Link from '@/components/Link'
import { Github, Linkedin, Mail } from '@/components/social-icons/icons'
import siteMetadata from '@/data/siteMetadata'
import { publishedBooks } from '@/data/projectsData'
import { genPageMetadata } from 'app/seo'

export const metadata = genPageMetadata({
  title: 'About Indo Yoon',
  description:
    'Indo Yoon — Systems engineer and author of Beginning Axum (Apress); creator of LogXide, Ferryx, and OpenPeach.',
})

const iconButtonClass =
  'inline-flex h-11 w-11 items-center justify-center rounded-md border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--ink-secondary)] hover:border-[var(--border-strong)] hover:bg-[var(--bg-subtle)] hover:text-[var(--accent-primary)]'

export default function AboutPage() {
  return (
    <div className="max-w-3xl space-y-12 pt-10 pb-8 sm:pt-14">
      <header className="flex flex-col gap-6 border-b border-[var(--border-hairline)] pb-8 sm:flex-row sm:items-center">
        <Image
          src="/static/images/avatar.jpg"
          alt="Indo Yoon"
          width={88}
          height={88}
          className="h-22 w-22 shrink-0 rounded-full border border-[var(--border-hairline)] object-cover"
        />
        <div className="space-y-3">
          <h1 className="font-display text-4xl leading-tight font-bold tracking-tight text-[var(--ink-primary)] sm:text-5xl">
            Indo Yoon
          </h1>
          <p className="text-base leading-relaxed text-[var(--ink-secondary)]">
            Systems engineer and technical author of <em>Beginning Axum</em> (Apress), writing about
            Rust, Python runtimes, CI infrastructure, and coding-agent tooling.
          </p>
          <div className="flex flex-wrap items-center gap-2 pt-1">
            {siteMetadata.linkedin && (
              <Link
                href={siteMetadata.linkedin}
                aria-label="LinkedIn"
                title="LinkedIn"
                className={iconButtonClass}
              >
                <Linkedin className="h-[18px] w-[18px] fill-current" aria-hidden="true" />
              </Link>
            )}
            {siteMetadata.github && (
              <Link
                href={siteMetadata.github}
                aria-label="GitHub"
                title="GitHub"
                className={iconButtonClass}
              >
                <Github className="h-[18px] w-[18px] fill-current" aria-hidden="true" />
              </Link>
            )}
            {siteMetadata.email && (
              <Link
                href={`mailto:${siteMetadata.email}`}
                aria-label="Email"
                title="Email"
                className={iconButtonClass}
              >
                <Mail className="h-[18px] w-[18px] fill-current" aria-hidden="true" />
              </Link>
            )}
          </div>
        </div>
      </header>

      <section
        aria-labelledby="bio-heading"
        className="space-y-4 text-base leading-relaxed text-[var(--ink-secondary)] sm:text-[1.0625rem]"
      >
        <h2 id="bio-heading" className="font-display text-2xl font-bold text-[var(--ink-primary)]">
          What I work on
        </h2>
        <p>
          Most of my engineering work sits at the boundary between native systems code and
          high-level developer workflows: pushing Python logging into lock-free Rust (
          <strong>LogXide</strong>), building isolated Git-worktree workspaces for parallel coding
          agents (<strong>Ferryx</strong>), running unmodified mobile apps in the browser without an
          OS VM (<strong>OpenPeach</strong>), and measuring where time and money actually leak in CI
          and LLM harnesses.
        </p>
        <p>
          Articles on <code>devbull.xyz</code> are published in English and stick to first-hand
          measurements and reproducible diffs. Older Korean notes remain accessible in the{' '}
          <Link
            href="/archive"
            className="font-medium text-[var(--accent-primary)] underline underline-offset-4"
          >
            archive
          </Link>
          .
        </p>
      </section>

      <section aria-labelledby="current-heading" className="space-y-5">
        <h2
          id="current-heading"
          className="font-display text-2xl font-bold text-[var(--ink-primary)]"
        >
          Open Source
        </h2>
        <dl className="divide-y divide-[var(--border-hairline)] border-t border-b border-[var(--border-hairline)]">
          <div className="grid gap-2 py-5 sm:grid-cols-12 sm:gap-6">
            <dt className="font-display font-bold text-[var(--ink-primary)] sm:col-span-4">
              LogXide
            </dt>
            <dd className="space-y-1.5 text-sm leading-relaxed text-[var(--ink-secondary)] sm:col-span-8">
              <p>
                Stdlib-compatible Rust logging runtime for CPython 3.12–3.15 and free-threaded
                3.15t, reaching 1.52M rec/s literal and 1.37M rec/s 2-thread no-GIL throughput with
                native Sentry and OTLP sinks.
              </p>
              <Link
                href="/blog/logxide/free-threaded-python-315t"
                className="inline-flex min-h-[44px] items-center font-mono text-xs font-semibold text-[var(--accent-primary)] underline underline-offset-4"
              >
                Read the Python 3.15t deep dive
              </Link>
            </dd>
          </div>

          <div className="grid gap-2 py-5 sm:grid-cols-12 sm:gap-6">
            <dt className="font-display font-bold text-[var(--ink-primary)] sm:col-span-4">
              Ferryx
            </dt>
            <dd className="space-y-1.5 text-sm leading-relaxed text-[var(--ink-secondary)] sm:col-span-8">
              <p>
                75-crate Rust/Tauri desktop terminal workspace (libghostty-vt + wgpu) for running
                parallel coding agents in isolated Git worktrees with persistent sessions and
                encrypted mobile remote access.
              </p>
              <Link
                href="/blog/ferryx-zero-cost-ci-optimization"
                className="inline-flex min-h-[44px] items-center font-mono text-xs font-semibold text-[var(--accent-primary)] underline underline-offset-4"
              >
                Read the zero-cost CI case study
              </Link>
            </dd>
          </div>

          <div className="grid gap-2 py-5 sm:grid-cols-12 sm:gap-6">
            <dt className="font-display font-bold text-[var(--ink-primary)] sm:col-span-4">
              OpenPeach
            </dt>
            <dd className="space-y-1.5 text-sm leading-relaxed text-[var(--ink-secondary)] sm:col-span-8">
              <p>
                MIT-licensed zero-VM mobile UI simulator in the browser and MCP for unmodified React
                Native/Expo, SwiftUI (SwiftWasm), Capacitor, and Flutter apps rendered on
                Skia/CanvasKit.
              </p>
              <Link
                href="https://github.com/Indosaram/openpeach"
                className="inline-flex min-h-[44px] items-center font-mono text-xs font-semibold text-[var(--accent-primary)] underline underline-offset-4"
              >
                View OpenPeach on GitHub
              </Link>
            </dd>
          </div>
        </dl>
      </section>

      <section aria-labelledby="about-books-heading" className="space-y-5">
        <h2
          id="about-books-heading"
          className="font-display text-2xl font-bold text-[var(--ink-primary)]"
        >
          Books
        </h2>
        <div className="divide-y divide-[var(--border-hairline)] border-t border-b border-[var(--border-hairline)]">
          {publishedBooks.map((book) => (
            <div key={book.id} className="flex items-start gap-4 py-5">
              <Image
                src={book.coverSrc}
                alt={book.titleEn}
                width={68}
                height={96}
                className="h-24 w-[68px] shrink-0 rounded border border-[var(--border-hairline)] object-cover"
              />
              <div className="space-y-1">
                <div className="font-mono text-xs text-[var(--ink-muted)] tabular-nums">
                  {book.year} · {book.publisher} · {book.edition}
                  {book.isbn ? ` · ISBN ${book.isbn}` : ''}
                </div>
                <div className="font-display text-base font-bold text-[var(--ink-primary)]">
                  <Link
                    href={book.bookUrl}
                    className="inline-flex min-h-[44px] items-center hover:text-[var(--accent-primary)]"
                  >
                    {book.titleEn}
                  </Link>
                </div>
                {book.titleKo && (
                  <div
                    lang="ko"
                    style={{ wordBreak: 'keep-all' }}
                    className="text-xs text-[var(--ink-muted)]"
                  >
                    {book.titleKo}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
