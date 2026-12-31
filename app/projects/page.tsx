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
    <div className="space-y-16 pt-10 pb-8 sm:pt-14">
      <ChartLightboxListener />

      <header className="border-b border-[var(--border-hairline)] pb-8">
        <div className="max-w-3xl space-y-3">
          <h1 className="font-display text-4xl leading-tight font-bold tracking-tight text-[var(--ink-primary)] sm:text-5xl">
            Projects &amp; Books
          </h1>
          <p className="text-base leading-relaxed text-[var(--ink-secondary)] sm:text-lg">
            Open-source Rust extensions for Python, workspace and simulator tooling for coding
            agents, and three published books on Rust backend and systems programming.
          </p>
        </div>
      </header>

      {/* Flagship Software */}
      <section aria-labelledby="flagship-heading" className="space-y-8">
        <h2
          id="flagship-heading"
          className="font-display text-2xl font-bold tracking-tight text-[var(--ink-primary)]"
        >
          Primary Projects
        </h2>

        <div className="grid gap-10 lg:grid-cols-2">
          {featured.map((proj) => (
            <article
              key={proj.id}
              className="flex flex-col justify-between space-y-5 border-t border-[var(--border-hairline)] pt-6"
            >
              <div className="space-y-3">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <div className="flex items-baseline gap-2.5">
                    <h3 className="font-display text-2xl font-bold text-[var(--ink-primary)]">
                      {proj.name}
                    </h3>
                    {proj.version && (
                      <span className="font-mono text-xs font-semibold text-[var(--accent-secondary)]">
                        {proj.version}
                      </span>
                    )}
                  </div>
                  <span className="font-mono text-xs text-[var(--ink-muted)] tabular-nums">
                    {proj.stack.slice(0, 3).join(' · ')}
                  </span>
                </div>

                <p className="text-base leading-relaxed text-[var(--ink-secondary)]">
                  {proj.summary}
                </p>

                <ul className="list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-[var(--ink-secondary)]">
                  {proj.highlights.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap items-center gap-4 pt-2 font-mono text-xs">
                <Link
                  href={proj.repoUrl}
                  className="inline-flex min-h-[44px] min-w-[44px] items-center font-semibold text-[var(--accent-primary)] underline underline-offset-4 hover:text-[var(--accent-primary-hover)]"
                >
                  GitHub
                </Link>
                {proj.packageUrl && (
                  <Link
                    href={proj.packageUrl}
                    className="inline-flex min-h-[44px] min-w-[44px] items-center text-[var(--ink-secondary)] underline underline-offset-4 hover:text-[var(--ink-primary)]"
                  >
                    {proj.packageLabel || 'Package'}
                  </Link>
                )}
                {proj.docsUrl && (
                  <Link
                    href={proj.docsUrl}
                    className="inline-flex min-h-[44px] min-w-[44px] items-center text-[var(--ink-secondary)] underline underline-offset-4 hover:text-[var(--ink-primary)]"
                  >
                    Case study
                  </Link>
                )}
              </div>
            </article>
          ))}
        </div>

        {/* Measured SVG Benchmark Figure */}
        <figure className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 sm:p-6">
          <Chart id="logxide315t" lang="en" />
          <figcaption className="mt-3 text-xs leading-relaxed text-[var(--ink-muted)]">
            Sink-verified 2-thread %-formatted FileHandler throughput before and after replacing
            CPython str.__mod__ re-entry with LogXide v0.4.0&apos;s pure-Rust FMT_SCRATCH + itoa
            fast path.
          </figcaption>
        </figure>
      </section>

      {/* Complete Repository Index */}
      <section aria-labelledby="matrix-heading" className="space-y-4">
        <h2
          id="matrix-heading"
          className="font-display text-2xl font-bold tracking-tight text-[var(--ink-primary)]"
        >
          All Repositories
        </h2>

        <div className="overflow-x-auto border-t border-b border-[var(--border-hairline)]">
          <table className="w-full border-collapse text-left text-sm tabular-nums">
            <thead>
              <tr className="border-b border-[var(--border-hairline)] font-mono text-xs text-[var(--ink-muted)]">
                <th className="py-3.5 pr-4 font-semibold">Project</th>
                <th className="px-4 py-3.5 font-semibold">Stack</th>
                <th className="px-4 py-3.5 font-semibold">Focus</th>
                <th className="py-3.5 pl-4 font-semibold">Source</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border-hairline)]">
              {flagshipProjects.map((proj) => (
                <tr key={proj.id} className="align-top">
                  <td className="font-display py-3.5 pr-4 font-semibold whitespace-nowrap text-[var(--ink-primary)]">
                    {proj.name}
                    {proj.version && (
                      <span className="ml-1.5 font-mono text-xs font-normal text-[var(--ink-muted)]">
                        {proj.version}
                      </span>
                    )}
                  </td>
                  <td className="px-4 py-3.5 font-mono text-xs whitespace-nowrap text-[var(--ink-muted)]">
                    {proj.stack.slice(0, 3).join(' · ')}
                  </td>
                  <td className="px-4 py-3.5 text-[var(--ink-secondary)]">{proj.tagline}</td>
                  <td className="py-3.5 pl-4 whitespace-nowrap">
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
          className="font-display text-2xl font-bold tracking-tight text-[var(--ink-primary)]"
        >
          Published Books
        </h2>

        <div className="divide-y divide-[var(--border-hairline)] border-t border-b border-[var(--border-hairline)]">
          {publishedBooks.map((book) => (
            <article key={book.id} className="flex flex-col gap-5 py-6 sm:flex-row">
              <Image
                src={book.coverSrc}
                alt={book.titleEn}
                width={104}
                height={148}
                className="h-36 w-[104px] shrink-0 rounded border border-[var(--border-hairline)] object-cover"
              />
              <div className="flex min-w-0 flex-col justify-between space-y-3">
                <div className="space-y-1.5">
                  <div className="font-mono text-xs text-[var(--ink-muted)] tabular-nums">
                    {book.year} · {book.publisher} · {book.edition}
                    {book.isbn ? ` · ISBN ${book.isbn}` : ''}
                  </div>
                  <h3 className="font-display text-xl font-bold text-[var(--ink-primary)]">
                    {book.titleEn}
                  </h3>
                  {book.titleKo && (
                    <p lang="ko" className="text-xs font-medium text-[var(--ink-muted)]">
                      {book.titleKo}
                    </p>
                  )}
                  <p className="max-w-3xl text-sm leading-relaxed text-[var(--ink-secondary)]">
                    {book.summary}
                  </p>
                </div>
                <div className="flex flex-wrap gap-4 font-mono text-xs">
                  <Link
                    href={book.bookUrl}
                    className="inline-flex min-h-[44px] min-w-[44px] items-center font-semibold text-[var(--accent-primary)] underline underline-offset-4"
                  >
                    Book details
                  </Link>
                  {book.courseUrl && (
                    <Link
                      href={book.courseUrl}
                      className="inline-flex min-h-[44px] min-w-[44px] items-center text-[var(--ink-secondary)] underline underline-offset-4 hover:text-[var(--ink-primary)]"
                    >
                      Companion course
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
