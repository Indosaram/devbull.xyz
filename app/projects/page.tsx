import Link from '@/components/Link'
import Image from '@/components/Image'
import { Chart } from '@/components/charts/Chart'
import { ChartLightboxListener } from '@/components/MediaLightbox'
import { flagshipProjects, publishedBooks } from '@/data/projectsData'
import { genPageMetadata } from 'app/seo'

export const metadata = genPageMetadata({
  title: 'Projects & Books',
  description:
    'Open-source Rust/Python runtimes, AI coding agent infrastructure, and published Rust books by Indo Yoon.',
})

export default function ProjectsPage() {
  const featured = flagshipProjects.filter((p) => p.featured)

  return (
    <div className="space-y-16 pt-8 pb-8 sm:pt-12">
      <ChartLightboxListener />
      {/* Header */}
      <header className="grid items-end gap-6 border-b border-[var(--border-hairline)] pb-8 lg:grid-cols-12">
        <div className="space-y-3 lg:col-span-7">
          <div className="font-mono text-xs font-semibold text-[var(--accent-primary)]">
            Open Source &amp; Bibliography
          </div>
          <h1 className="font-display text-4xl leading-tight font-bold tracking-tight text-[var(--ink-primary)] sm:text-5xl">
            Systems Software &amp; Books
          </h1>
          <p className="max-w-2xl text-base leading-relaxed text-[var(--ink-secondary)] sm:text-lg">
            Production Rust extensions for Python, isolated workspace tooling for parallel coding
            agents, and two published books on Rust systems &amp; backend engineering.
          </p>
        </div>

        <div
          data-gestalt-frame="true"
          className="rounded-xl border border-[rgb(36,47,62)] bg-[rgb(15,20,27)] p-4 font-mono text-xs text-[rgb(241,245,249)] lg:col-span-5"
        >
          <div className="flex items-center justify-between border-b border-[rgb(36,47,62)] pb-2">
            <span className="font-semibold text-[rgb(251,146,60)]">Latest Release · PyPI</span>
            <span className="text-[rgb(45,212,191)]">logxide 0.4.0</span>
          </div>
          <div className="mt-2.5 space-y-1 text-[rgb(203,213,225)]">
            <div>
              <span className="text-[rgb(163,177,196)]">$</span> pip install --upgrade logxide
            </div>
            <div>
              <span className="text-[rgb(45,212,191)]">wheels:</span> 43 artifacts (cp312–cp315 +
              cp315t no-GIL)
            </div>
            <div>
              <span className="text-[rgb(251,146,60)]">2T 3.15t:</span> 1,374,814 rec/s (8.41x
              stdlib)
            </div>
          </div>
        </div>
      </header>

      {/* Flagship Deep Dives */}
      <section aria-labelledby="flagship-heading" className="space-y-8">
        <h2
          id="flagship-heading"
          className="font-display text-2xl font-bold text-[var(--ink-primary)]"
        >
          Flagship Open Source
        </h2>

        <div className="grid gap-6 lg:grid-cols-2">
          {featured.map((proj) => (
            <article
              key={proj.id}
              className="flex flex-col justify-between rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 sm:p-7"
            >
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <h3 className="font-display text-2xl font-bold text-[var(--ink-primary)]">
                      {proj.name}
                    </h3>
                    {proj.version && (
                      <span className="rounded border border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-2.5 py-0.5 font-mono text-xs font-semibold text-[var(--accent-secondary)]">
                        {proj.version}
                      </span>
                    )}
                  </div>
                  {proj.stars && (
                    <span className="font-mono text-xs font-medium text-[var(--ink-muted)] tabular-nums">
                      GitHub · {proj.stars} stars
                    </span>
                  )}
                </div>

                <p className="font-display text-base font-semibold text-[var(--ink-primary)]">
                  {proj.tagline}
                </p>

                <p className="text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-base">
                  {proj.summary}
                </p>

                <ul className="space-y-2 border-t border-[var(--border-hairline)] pt-4 text-sm text-[var(--ink-secondary)]">
                  {proj.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full"
                        style={{ backgroundColor: 'var(--accent-primary)' }}
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-[var(--border-hairline)] pt-4">
                <Link
                  href={proj.repoUrl}
                  className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-md bg-[var(--accent-primary)] px-4 font-mono text-xs font-semibold text-white hover:bg-[var(--accent-primary-hover)] dark:text-[rgb(11,15,20)]"
                >
                  GitHub Repository
                </Link>
                {proj.packageUrl && (
                  <Link
                    href={proj.packageUrl}
                    className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-md border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-4 font-mono text-xs font-semibold text-[var(--ink-primary)] hover:bg-[var(--bg-subtle)]"
                  >
                    {proj.packageLabel || 'Package'}
                  </Link>
                )}
                {proj.docsUrl && (
                  <Link
                    href={proj.docsUrl}
                    className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-md px-3 font-mono text-xs font-semibold text-[var(--accent-primary)] underline underline-offset-4"
                  >
                    Read 3.15t Benchmark Deep Dive
                  </Link>
                )}
              </div>
            </article>
          ))}
        </div>

        {/* Calibrated SVG Benchmark Figure */}
        <figure className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 sm:p-6">
          <Chart id="logxide315t" lang="en" />
          <figcaption className="mt-3 text-xs leading-relaxed text-[var(--ink-muted)]">
            Sink-verified 2-thread %-formatted FileHandler throughput before and after replacing
            CPython str.__mod__ re-entry with LogXide v0.4.0&apos;s pure-Rust FMT_SCRATCH + itoa
            fast path.
          </figcaption>
        </figure>
      </section>

      {/* Complete Repository Matrix Table */}
      <section aria-labelledby="matrix-heading" className="space-y-4">
        <h2
          id="matrix-heading"
          className="font-display text-2xl font-bold text-[var(--ink-primary)]"
        >
          Repository Index
        </h2>

        <div className="overflow-x-auto rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)]">
          <table className="w-full border-collapse text-left text-sm tabular-nums">
            <thead>
              <tr className="border-b border-[var(--border-hairline)] bg-[var(--bg-subtle)] font-mono text-xs text-[var(--ink-primary)]">
                <th className="px-4 py-3.5 font-semibold">Project</th>
                <th className="px-4 py-3.5 font-semibold">Primary Stack</th>
                <th className="px-4 py-3.5 font-semibold">Focus</th>
                <th className="px-4 py-3.5 font-semibold">Source</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border-hairline)]">
              {flagshipProjects.map((proj) => (
                <tr key={proj.id} className="align-top">
                  <td className="font-display px-4 py-3.5 font-semibold whitespace-nowrap text-[var(--ink-primary)]">
                    {proj.name}{' '}
                    {proj.version && (
                      <span className="ml-1 font-mono text-xs font-normal text-[var(--ink-muted)]">
                        {proj.version}
                      </span>
                    )}
                  </td>
                  <td className="px-4 py-3.5 font-mono text-xs whitespace-nowrap text-[var(--ink-muted)]">
                    {proj.stack.slice(0, 3).join(' · ')}
                  </td>
                  <td className="px-4 py-3.5 text-[var(--ink-secondary)]">{proj.tagline}</td>
                  <td className="px-4 py-3.5 whitespace-nowrap">
                    <Link
                      href={proj.repoUrl}
                      className="inline-flex min-h-[44px] min-w-[44px] items-center font-mono text-xs font-semibold text-[var(--accent-primary)] underline underline-offset-4"
                    >
                      GitHub
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Published Books */}
      <section aria-labelledby="books-heading" className="space-y-6">
        <h2
          id="books-heading"
          className="font-display text-2xl font-bold text-[var(--ink-primary)]"
        >
          Published Books (Korean)
        </h2>

        <div className="grid gap-6 md:grid-cols-2">
          {publishedBooks.map((book) => (
            <article
              key={book.id}
              className="flex flex-col gap-5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 sm:flex-row"
            >
              <Image
                src={book.coverSrc}
                alt={book.titleEn}
                width={112}
                height={148}
                className="h-36 w-28 shrink-0 rounded border border-[var(--border-hairline)] object-cover"
              />
              <div className="flex flex-col justify-between space-y-3">
                <div className="space-y-1.5">
                  <div className="font-mono text-xs text-[var(--ink-muted)] tabular-nums">
                    {book.year} · {book.publisher}
                  </div>
                  <h3 className="font-display text-xl font-bold text-[var(--ink-primary)]">
                    {book.titleEn}
                  </h3>
                  <p lang="ko" className="text-sm font-medium text-[var(--ink-muted)]">
                    {book.titleKo}
                  </p>
                  <p className="text-sm leading-relaxed text-[var(--ink-secondary)]">
                    {book.summary}
                  </p>
                </div>
                <div className="flex flex-wrap gap-3 pt-1">
                  <Link
                    href={book.bookUrl}
                    className="inline-flex min-h-[44px] min-w-[44px] items-center font-mono text-xs font-semibold text-[var(--accent-primary)] underline underline-offset-4"
                  >
                    Book Page
                  </Link>
                  {book.courseUrl && (
                    <Link
                      href={book.courseUrl}
                      className="inline-flex min-h-[44px] min-w-[44px] items-center font-mono text-xs font-semibold text-[var(--ink-secondary)] underline underline-offset-4 hover:text-[var(--accent-primary)]"
                    >
                      Video Companion Course
                    </Link>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  )
}
