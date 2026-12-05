import Image from '@/components/Image'
import Link from '@/components/Link'
import siteMetadata from '@/data/siteMetadata'
import { publishedBooks } from '@/data/projectsData'
import { genPageMetadata } from 'app/seo'

export const metadata = genPageMetadata({
  title: 'About Indo Yoon',
  description:
    'Indo Yoon — Systems, Rust/Python runtime, and AI infrastructure engineer; creator of LogXide and Ferryx; author of two books on Rust and Axum.',
})

export default function AboutPage() {
  return (
    <div className="space-y-14 pt-8 pb-8 sm:pt-12">
      {/* Header + Obsidian Engineering Profile Specimen */}
      <section aria-labelledby="about-heading">
        <div className="grid items-start gap-8 border-b border-[var(--border-hairline)] pb-10 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-7">
            <div className="flex items-center gap-4">
              <Image
                src="/static/images/avatar.jpg"
                alt="Indo Yoon"
                width={72}
                height={72}
                className="h-18 w-18 rounded-full border border-[var(--border-hairline)] object-cover"
              />
              <div>
                <div className="font-mono text-xs font-semibold text-[var(--accent-primary)]">
                  Author &amp; Maintainer
                </div>
                <h1
                  id="about-heading"
                  className="font-display text-3xl leading-tight font-bold tracking-tight text-[var(--ink-primary)] sm:text-5xl"
                >
                  Indo Yoon
                </h1>
              </div>
            </div>

            <p className="max-w-2xl text-base leading-relaxed text-[var(--ink-secondary)] sm:text-lg">
              Systems engineer and technical author focused on Rust-powered Python extensions,
              free-threaded CPython runtimes, isolated execution workspaces for parallel coding
              agents, and empirical analyses of LLM harness costs.
            </p>

            <div className="flex flex-wrap gap-3 pt-1">
              {siteMetadata.github && (
                <Link
                  href={siteMetadata.github}
                  className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-md bg-[var(--accent-primary)] px-4 font-mono text-xs font-semibold text-white hover:bg-[var(--accent-primary-hover)] dark:text-[rgb(11,15,20)]"
                >
                  GitHub (@Indosaram)
                </Link>
              )}
              {siteMetadata.linkedin && (
                <Link
                  href={siteMetadata.linkedin}
                  className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-md border border-[var(--border-strong)] bg-[var(--bg-surface)] px-4 font-mono text-xs font-semibold text-[var(--ink-primary)] hover:bg-[var(--bg-subtle)]"
                >
                  LinkedIn
                </Link>
              )}
              <Link
                href="https://indosaram.notion.site/Indo-Yoon-9e70420f108e4b0f825b911fc6b1ad7f"
                className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-md border border-[var(--border-strong)] bg-[var(--bg-surface)] px-4 font-mono text-xs font-semibold text-[var(--ink-primary)] hover:bg-[var(--bg-subtle)]"
              >
                Curriculum Vitae
              </Link>
            </div>
          </div>

          <div
            data-gestalt-frame="true"
            className="rounded-xl border border-[rgb(36,47,62)] bg-[rgb(15,20,27)] p-5 font-mono text-xs text-[rgb(241,245,249)] lg:col-span-5"
          >
            <div className="flex items-center justify-between border-b border-[rgb(36,47,62)] pb-3">
              <span className="font-semibold text-[rgb(251,146,60)]">
                Primary Engineering Focus
              </span>
              <span className="text-[rgb(45,212,191)]">Seoul · Global EN</span>
            </div>
            <dl className="mt-4 space-y-3">
              <div>
                <dt className="text-[rgb(163,177,196)]">Runtimes &amp; FFI</dt>
                <dd className="mt-0.5 text-[rgb(241,245,249)]">
                  Rust · PyO3 0.30 · Free-Threaded CPython 3.15t · Tokio / Axum
                </dd>
              </div>
              <div>
                <dt className="text-[rgb(163,177,196)]">Agent Infrastructure</dt>
                <dd className="mt-0.5 text-[rgb(241,245,249)]">
                  Git worktree isolation (Ferryx) · Zero-exposure secret brokers (KeyFerryx)
                </dd>
              </div>
              <div>
                <dt className="text-[rgb(163,177,196)]">Observability</dt>
                <dd className="mt-0.5 text-[rgb(241,245,249)]">
                  OpenTelemetry OTLP · Sentry SDK 3.x · Lock-free hot paths
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      {/* Core Work */}
      <section aria-labelledby="work-heading" className="space-y-6">
        <h2 id="work-heading" className="font-display text-2xl font-bold text-[var(--ink-primary)]">
          Selected Systems &amp; Publications
        </h2>

        <div className="grid gap-5 md:grid-cols-3">
          <div className="flex flex-col justify-between rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5">
            <div className="space-y-2">
              <div className="font-mono text-xs font-semibold text-[var(--accent-secondary)]">
                Rust + PyO3
              </div>
              <h3 className="font-display text-lg font-bold text-[var(--ink-primary)]">
                LogXide v0.4.0
              </h3>
              <p className="text-sm leading-relaxed text-[var(--ink-secondary)]">
                Stdlib-compatible Python logging runtime delivering 1.52M rec/s literal and 1.37M
                rec/s 2-thread 3.15t throughput with Sentry and OTLP built in.
              </p>
            </div>
            <div className="pt-4">
              <Link
                href="/blog/logxide/free-threaded-python-315t"
                className="inline-flex min-h-[44px] min-w-[44px] items-center font-mono text-xs font-semibold text-[var(--accent-primary)] underline underline-offset-4"
              >
                Read the 3.15t architecture essay
              </Link>
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5">
            <div className="space-y-2">
              <div className="font-mono text-xs font-semibold text-[var(--accent-primary)]">
                Rust + Tauri + wgpu
              </div>
              <h3 className="font-display text-lg font-bold text-[var(--ink-primary)]">
                Ferryx &amp; KeyFerryx
              </h3>
              <p className="text-sm leading-relaxed text-[var(--ink-secondary)]">
                GPU-rendered Ghostty terminal workspace for parallel coding agents paired with a
                local credential broker that keeps raw API secrets out of agent context.
              </p>
            </div>
            <div className="pt-4">
              <Link
                href="/projects"
                className="inline-flex min-h-[44px] min-w-[44px] items-center font-mono text-xs font-semibold text-[var(--accent-primary)] underline underline-offset-4"
              >
                Explore open-source tools
              </Link>
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5">
            <div className="space-y-2">
              <div className="font-mono text-xs font-semibold text-[var(--ink-muted)]">
                Books · 2024–2025
              </div>
              <h3 className="font-display text-lg font-bold text-[var(--ink-primary)]">
                Two Published Rust Books
              </h3>
              <p className="text-sm leading-relaxed text-[var(--ink-secondary)]">
                Author of Production Backend Rust with Axum (2025) and Rust Programming for Python
                Developers (2024), alongside companion video courses.
              </p>
            </div>
            <div className="pt-4">
              <Link
                href="/projects#books-heading"
                className="inline-flex min-h-[44px] min-w-[44px] items-center font-mono text-xs font-semibold text-[var(--accent-primary)] underline underline-offset-4"
              >
                View bibliography
              </Link>
            </div>
          </div>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          {publishedBooks.map((book) => (
            <div
              key={book.id}
              className="flex items-center gap-4 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4"
            >
              <Image
                src={book.coverSrc}
                alt={book.titleEn}
                width={68}
                height={92}
                className="h-24 w-18 shrink-0 rounded border border-[var(--border-hairline)] object-cover"
              />
              <div>
                <div className="font-mono text-xs text-[var(--ink-muted)] tabular-nums">
                  {book.year} · {book.publisher}
                </div>
                <div className="font-display text-base font-bold text-[var(--ink-primary)]">
                  {book.titleEn}
                </div>
                <div
                  lang="ko"
                  style={{ wordBreak: 'keep-all' }}
                  className="text-xs text-[var(--ink-muted)]"
                >
                  {book.titleKo}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
