import Link from '@/components/Link'
import Image from '@/components/Image'
import Tag from '@/components/Tag'
import { flagshipProjects, publishedBooks } from '@/data/projectsData'
import type { SlimPost } from '@/lib/posts'

interface HomeProps {
  posts: SlimPost[]
  koreanEssayCount: number
}

const telemetryRows = [
  {
    label: '1T Literal',
    detail: 'logger.info("hello")',
    logxide: '1.52M / s',
    stdlib: '126K / s',
    mult: '12.0x',
    pct: 95,
    color: 'rgb(251, 146, 60)',
  },
  {
    label: '1T %-Args',
    detail: 'user %s action %s id=%d',
    logxide: '1.06M / s',
    stdlib: '120K / s',
    mult: '8.9x',
    pct: 69,
    color: 'rgb(251, 146, 60)',
  },
  {
    label: '2T Free-Threaded',
    detail: 'CPython 3.15.2t · No-GIL',
    logxide: '1.37M / s',
    stdlib: '164K / s',
    mult: '8.4x',
    pct: 89,
    color: 'rgb(45, 212, 191)',
  },
]

function formatIsoDate(dateStr: string) {
  const d = new Date(dateStr)
  if (Number.isNaN(d.getTime())) return dateStr.slice(0, 10)
  return d.toISOString().slice(0, 10)
}

export default function Home({ posts, koreanEssayCount }: HomeProps) {
  const featuredRepos = flagshipProjects.slice(0, 4)

  return (
    <div className="space-y-16 pt-8 pb-6 sm:space-y-20 sm:pt-12">
      {/* Section 1: Hero & Obsidian Telemetry Specimen */}
      <section aria-labelledby="hero-heading">
        <div className="grid items-start gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="space-y-6 lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3 py-1.5 font-mono text-xs font-medium text-[var(--ink-secondary)]">
              <span
                className="h-2 w-2 rounded-full"
                style={{ backgroundColor: 'rgb(13, 110, 102)' }}
              />
              <span>Systems, Rust/Python Runtimes &amp; Empirical AI Engineering</span>
            </div>

            <h1
              id="hero-heading"
              className="font-display text-4xl leading-[1.08] font-bold tracking-tight text-[var(--ink-primary)] sm:text-5xl"
            >
              Measured systems engineering, written from the profiler up.
            </h1>

            <p className="max-w-2xl text-base leading-relaxed text-[var(--ink-secondary)] sm:text-lg">
              I&apos;m <strong>Indo Yoon</strong> — a systems engineer and author building native
              Rust/Python extensions (<strong>LogXide</strong>), GPU-accelerated agent workspaces (
              <strong>Ferryx</strong>), and empirical analyses of LLM harness economics. Author of
              two books on Rust, PyO3, and Axum.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link
                href="/blog/logxide/free-threaded-python-315t"
                className="font-display inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-md bg-[var(--accent-primary)] px-5 text-sm font-semibold text-white transition-opacity hover:bg-[var(--accent-primary-hover)] dark:text-[rgb(11,15,20)]"
              >
                Read LogXide Part 3: Python 3.15t
              </Link>
              <Link
                href="/projects"
                className="font-display inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-md border border-[var(--border-strong)] bg-[var(--bg-surface)] px-5 text-sm font-semibold text-[var(--ink-primary)] transition-opacity hover:bg-[var(--bg-subtle)]"
              >
                Open-Source Projects
              </Link>
            </div>
          </div>

          {/* Live Calibrated Obsidian Telemetry Specimen */}
          <div
            data-gestalt-frame="true"
            className="rounded-xl border border-[rgb(36,47,62)] bg-[rgb(15,20,27)] p-5 text-[rgb(241,245,249)] sm:p-6 lg:col-span-5"
          >
            <div className="flex items-center justify-between border-b border-[rgb(36,47,62)] pb-3">
              <div>
                <div className="font-mono text-xs font-semibold text-[rgb(251,146,60)]">
                  LogXide v0.4.0 · PyO3 0.30
                </div>
                <div className="font-display text-base font-bold text-[rgb(241,245,249)]">
                  Free-Threaded CPython 3.15.2t
                </div>
              </div>
              <span className="rounded border border-[rgb(45,212,191)]/40 bg-[rgb(24,32,44)] px-2.5 py-1 font-mono text-xs font-medium text-[rgb(45,212,191)] tabular-nums">
                gil_used = false
              </span>
            </div>

            <div className="mt-4 space-y-4">
              {telemetryRows.map((row) => (
                <div key={row.label} className="space-y-1.5">
                  <div className="flex items-baseline justify-between gap-2 text-xs">
                    <span className="font-mono font-semibold text-[rgb(241,245,249)]">
                      {row.label}{' '}
                      <span className="font-normal text-[rgb(163,177,196)]">· {row.detail}</span>
                    </span>
                    <span className="font-mono font-bold tabular-nums" style={{ color: row.color }}>
                      {row.logxide} ({row.mult})
                    </span>
                  </div>
                  <div className="h-2.5 w-full overflow-hidden rounded-xs bg-[rgb(24,32,44)]">
                    <div
                      className="h-full rounded-xs"
                      style={{ width: `${row.pct}%`, backgroundColor: row.color }}
                    />
                  </div>
                  <div className="flex justify-between font-mono text-xs text-[rgb(163,177,196)] tabular-nums">
                    <span>Python stdlib: {row.stdlib}</span>
                    <span>80k sink-verified rec/run</span>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-5 rounded-md border border-[rgb(36,47,62)] bg-[rgb(7,10,15)] px-3.5 py-2.5 font-mono text-xs text-[rgb(203,213,225)]">
              <span className="text-[rgb(163,177,196)]">$</span> pip install logxide{' '}
              <span className="text-[rgb(163,177,196)]">·</span>{' '}
              <span className="text-[rgb(45,212,191)]">from</span> logxide{' '}
              <span className="text-[rgb(45,212,191)]">import</span> logging
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Featured 3-Part LogXide Engineering Trilogy */}
      <section
        aria-labelledby="trilogy-heading"
        className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 sm:p-8"
      >
        <div className="flex flex-col gap-2 border-b border-[var(--border-hairline)] pb-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="font-mono text-xs font-semibold text-[var(--accent-primary)]">
              Featured Engineering Series
            </div>
            <h2
              id="trilogy-heading"
              className="font-display mt-1 text-2xl font-bold text-[var(--ink-primary)]"
            >
              Building the Fastest Python Logger in Rust
            </h2>
          </div>
          <Link
            href="https://github.com/Indosaram/logxide"
            className="inline-flex min-h-[44px] min-w-[44px] items-center font-mono text-xs font-semibold text-[var(--ink-secondary)] underline decoration-[var(--border-strong)] underline-offset-4 hover:text-[var(--accent-primary)]"
          >
            github.com/Indosaram/logxide (v0.4.0)
          </Link>
        </div>

        <div className="mt-6 grid gap-5 md:grid-cols-3">
          <Link
            href="/blog/logxide/production-guide"
            className="group flex min-h-[44px] flex-col justify-between rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-5 transition-opacity hover:border-[var(--border-strong)]"
          >
            <div className="space-y-2">
              <div className="font-mono text-xs font-semibold text-[var(--ink-muted)]">
                Part I · Architecture &amp; Hooks
              </div>
              <h3 className="font-display text-lg leading-snug font-bold text-[var(--ink-primary)] group-hover:text-[var(--accent-primary)]">
                Production Guide: One-Line Migration, Sentry SDK 3.x &amp; OTLP
              </h3>
              <p className="text-sm leading-relaxed text-[var(--ink-secondary)]">
                Intercepting Flask, Django dictConfig, and FastAPI/Uvicorn loggers while shipping
                breadcrumbs and OTLP protobuf batches in native Rust.
              </p>
            </div>
            <span className="mt-4 font-mono text-xs font-medium text-[var(--accent-primary)]">
              Read Part I
            </span>
          </Link>

          <Link
            href="/blog/logxide/deadlock-war-story"
            className="group flex min-h-[44px] flex-col justify-between rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-5 transition-opacity hover:border-[var(--border-strong)]"
          >
            <div className="space-y-2">
              <div className="font-mono text-xs font-semibold text-[var(--ink-muted)]">
                Part II · Concurrency Postmortem
              </div>
              <h3 className="font-display text-lg leading-snug font-bold text-[var(--ink-primary)] group-hover:text-[var(--accent-primary)]">
                The Deadlock War Story: Lock Ordering Across Rust &amp; the GIL
              </h3>
              <p className="text-sm leading-relaxed text-[var(--ink-secondary)]">
                Hunting silent CI exit-124 hangs where Rust Mutex guards collided with
                Python::attach, and fixing five lock-inversion traps.
              </p>
            </div>
            <span className="mt-4 font-mono text-xs font-medium text-[var(--accent-primary)]">
              Read Part II
            </span>
          </Link>

          <Link
            href="/blog/logxide/free-threaded-python-315t"
            className="group flex min-h-[44px] flex-col justify-between rounded-lg border border-[var(--border-strong)] bg-[var(--bg-subtle)] p-5 transition-opacity hover:border-[var(--accent-primary)]"
          >
            <div className="space-y-2">
              <div className="font-mono text-xs font-semibold text-[var(--accent-secondary)]">
                Part III · New in v0.4.0
              </div>
              <h3 className="font-display text-lg leading-snug font-bold text-[var(--ink-primary)] group-hover:text-[var(--accent-primary)]">
                Free-Threaded Python 3.15t &amp; Killing the Last GIL Re-entry
              </h3>
              <p className="text-sm leading-relaxed text-[var(--ink-secondary)]">
                Why 2-thread %-logging stalled at 517K/s even with the GIL disabled, and how a
                pure-Rust scratchpad formatter pushed 3.15t to 1.37M rec/s (+166%).
              </p>
            </div>
            <span className="mt-4 font-mono text-xs font-semibold text-[var(--accent-primary)]">
              Read Part III
            </span>
          </Link>
        </div>
      </section>

      {/* Section 3: Curated English Essays */}
      <section aria-labelledby="essays-heading">
        <div className="flex flex-col gap-3 border-b border-[var(--border-hairline)] pb-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2
              id="essays-heading"
              className="font-display text-2xl font-bold text-[var(--ink-primary)] sm:text-3xl"
            >
              English Essays
            </h2>
            <p className="mt-1 text-sm text-[var(--ink-muted)]">
              Empirical measurements, runtime internals, and postmortems. Korean editions live at{' '}
              <Link
                href="/ko"
                className="inline-flex min-h-[44px] items-center font-medium text-[var(--accent-primary)] underline underline-offset-4"
              >
                /ko ({koreanEssayCount} essays)
              </Link>
              .
            </p>
          </div>
          <Link
            href="/blog"
            className="inline-flex min-h-[44px] min-w-[44px] items-center rounded-md border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-4 font-mono text-xs font-semibold text-[var(--ink-primary)] hover:border-[var(--border-strong)]"
          >
            Browse all English essays ({posts.length})
          </Link>
        </div>

        <ul className="divide-y divide-[var(--border-hairline)]">
          {posts.slice(0, 7).map((post) => (
            <li key={post.slug} className="py-7">
              <article className="grid gap-3 md:grid-cols-12 md:gap-6">
                <div className="flex items-center gap-3 md:col-span-3 md:flex-col md:items-start md:gap-1">
                  <time
                    dateTime={post.date}
                    className="font-mono text-xs font-medium text-[var(--ink-muted)] tabular-nums"
                  >
                    {formatIsoDate(post.date)}
                  </time>
                  <span className="font-mono text-xs text-[var(--ink-muted)] tabular-nums">
                    {post.readingMinutes} min read
                  </span>
                </div>

                <div className="space-y-2.5 md:col-span-9">
                  <h3 className="font-display text-xl leading-snug font-bold tracking-tight">
                    <Link
                      href={`/blog/${post.slug}`}
                      className="inline-flex min-h-[44px] items-center text-[var(--ink-primary)] hover:text-[var(--accent-primary)]"
                    >
                      {post.title}
                    </Link>
                  </h3>

                  <p className="max-w-3xl text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-base">
                    {post.summary}
                  </p>

                  {post.tags.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {post.tags.slice(0, 5).map((tag) => (
                        <Tag key={tag} text={tag} interactive={false} />
                      ))}
                    </div>
                  )}
                </div>
              </article>
            </li>
          ))}
        </ul>
      </section>

      {/* Section 4: Flagship Open Source & Published Books */}
      <section aria-labelledby="systems-heading" className="space-y-8">
        <div className="flex flex-col gap-2 border-b border-[var(--border-hairline)] pb-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2
              id="systems-heading"
              className="font-display text-2xl font-bold text-[var(--ink-primary)] sm:text-3xl"
            >
              Open Source &amp; Published Books
            </h2>
            <p className="mt-1 text-sm text-[var(--ink-muted)]">
              Production Rust crates, AI agent infrastructure, and technical books.
            </p>
          </div>
          <Link
            href="/projects"
            className="inline-flex min-h-[44px] min-w-[44px] items-center rounded-md border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-4 font-mono text-xs font-semibold text-[var(--ink-primary)] hover:border-[var(--border-strong)]"
          >
            Full project matrix
          </Link>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          {featuredRepos.map((proj) => (
            <div
              key={proj.id}
              className="flex flex-col justify-between rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5"
            >
              <div className="space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <h3 className="font-display text-lg font-bold text-[var(--ink-primary)]">
                      {proj.name}
                    </h3>
                    {proj.version && (
                      <span className="rounded bg-[var(--bg-subtle)] px-2 py-0.5 font-mono text-xs font-medium text-[var(--accent-secondary)]">
                        {proj.version}
                      </span>
                    )}
                  </div>
                  {typeof proj.stars === 'number' && proj.stars > 0 && (
                    <span className="font-mono text-xs font-medium text-[var(--ink-muted)] tabular-nums">
                      GitHub · {proj.stars} stars
                    </span>
                  )}
                </div>
                <p className="text-sm leading-relaxed text-[var(--ink-secondary)]">
                  {proj.summary}
                </p>
              </div>
              <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border-hairline)] pt-3">
                <div className="flex flex-wrap gap-1.5">
                  {proj.stack.slice(0, 3).map((s) => (
                    <span key={s} className="font-mono text-xs text-[var(--ink-muted)]">
                      {s}
                    </span>
                  ))}
                </div>
                <Link
                  href={proj.repoUrl}
                  className="inline-flex min-h-[44px] min-w-[44px] items-center font-mono text-xs font-semibold text-[var(--accent-primary)] underline underline-offset-4"
                >
                  Repository
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* Books Row */}
        <div className="grid gap-5 md:grid-cols-2">
          {publishedBooks.map((book) => (
            <div
              key={book.id}
              className="flex items-start gap-4 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5"
            >
              <Image
                src={book.coverSrc}
                alt={book.titleEn}
                width={84}
                height={112}
                className="h-28 w-20 shrink-0 rounded border border-[var(--border-hairline)] object-cover"
              />
              <div className="space-y-1.5">
                <div className="font-mono text-xs text-[var(--ink-muted)] tabular-nums">
                  Book · {book.year} · {book.publisher}
                </div>
                <h3 className="font-display text-base font-bold text-[var(--ink-primary)]">
                  {book.titleEn}
                </h3>
                <p lang="ko" className="text-xs font-medium text-[var(--ink-muted)]">
                  {book.titleKo}
                </p>
                <p className="text-sm leading-relaxed text-[var(--ink-secondary)]">
                  {book.summary}
                </p>
                <div className="pt-1">
                  <Link
                    href={book.bookUrl}
                    className="inline-flex min-h-[44px] min-w-[44px] items-center font-mono text-xs font-semibold text-[var(--accent-primary)] underline underline-offset-4"
                  >
                    Book details
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
