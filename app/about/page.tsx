import Image from '@/components/Image'
import Link from '@/components/Link'
import siteMetadata from '@/data/siteMetadata'
import { publishedBooks } from '@/data/projectsData'
import { genPageMetadata } from 'app/seo'

export const metadata = genPageMetadata({
  title: 'About Indo Yoon',
  description:
    'Indo Yoon — Software Engineer at SAP Labs Korea; author of Beginning Axum (Apress); creator of LogXide, Ferryx, and OpenPeach.',
})

const experience = [
  {
    company: 'SAP',
    role: 'Software Engineer',
    period: 'Jul 2021 – Present',
    detail: 'South Korea · Cloud infrastructure, CI/CD, Linux, Python, Rust',
  },
  {
    company: 'Upennsolution',
    role: 'Research Engineer',
    period: 'Mar 2021 – Jul 2021',
    detail: 'Linux, Python, backend & cloud infrastructure',
  },
  {
    company: 'Mars Auto, Inc.',
    role: 'Researcher',
    period: 'Sep 2020 – Jan 2021',
    detail: 'Linux, Python',
  },
  {
    company: 'Hanwha Corporation',
    role: 'Junior Software Engineer',
    period: 'Dec 2018 – Feb 2020',
    detail: 'SW Development for Embedded Systems',
  },
]

const education = [
  {
    school: 'Seoul National University',
    degree: 'M.Eng., Mechanical & Aerospace Engineering',
    period: '2016 – 2018',
  },
  {
    school: 'Seoul National University',
    degree: 'B.E., Mechanical & Aerospace Engineering',
    period: '2010 – 2016',
  },
]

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
        <div className="space-y-2">
          <h1 className="font-display text-4xl leading-tight font-bold tracking-tight text-[var(--ink-primary)] sm:text-5xl">
            Indo Yoon
          </h1>
          <p className="text-base leading-relaxed text-[var(--ink-secondary)]">
            Software Engineer at SAP Labs Korea and author of <em>Beginning Axum</em> (Apress).
            Interested in cloud infrastructure, containers, and systems tooling in Rust, Python, Go,
            and TypeScript.
          </p>
          <div className="flex flex-wrap items-center gap-2 pt-1 font-mono text-xs">
            {siteMetadata.github && (
              <Link
                href={siteMetadata.github}
                className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-md px-2 font-semibold text-[var(--accent-primary)] underline underline-offset-4 hover:text-[var(--accent-primary-hover)]"
              >
                GitHub
              </Link>
            )}
            {siteMetadata.linkedin && (
              <Link
                href={siteMetadata.linkedin}
                className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-md px-2 font-semibold text-[var(--accent-primary)] underline underline-offset-4 hover:text-[var(--accent-primary-hover)]"
              >
                LinkedIn
              </Link>
            )}
            <Link
              href="https://indosaram.notion.site/Indo-Yoon-9e70420f108e4b0f825b911fc6b1ad7f"
              className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-md px-2 text-[var(--ink-secondary)] underline underline-offset-4 hover:text-[var(--ink-primary)]"
            >
              CV
            </Link>
            <Link
              href={`mailto:${siteMetadata.email}`}
              className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-md px-2 text-[var(--ink-secondary)] underline underline-offset-4 hover:text-[var(--ink-primary)]"
            >
              Email
            </Link>
          </div>
        </div>
      </header>

      <section
        aria-labelledby="bio-heading"
        className="space-y-4 text-base leading-relaxed text-[var(--ink-secondary)] sm:text-[1.0625rem]"
      >
        <h2 id="bio-heading" className="font-display text-2xl font-bold text-[var(--ink-primary)]">
          Bio
        </h2>
        <p>
          I&apos;m a backend and infrastructure engineer working at <strong>SAP Labs Korea</strong>{' '}
          with a focus on cloud infrastructure, containers (Kubernetes, Mesos, Docker), and polyglot
          systems written in Python, Rust, Go, and JavaScript/TypeScript.
        </p>
        <p>
          Outside day-to-day infrastructure work, I enjoy learning and sharing through technical
          books and open source — pushing Python logging into lock-free Rust (
          <strong>LogXide</strong>), building isolated Git-worktree workspaces for coding agents (
          <strong>Ferryx</strong>), and running unmodified mobile apps directly in the browser
          without an OS VM (<strong>OpenPeach</strong>).
        </p>
        <p>
          New articles on <code>devbull.xyz</code> are published in English and stick to first-hand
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

      <section aria-labelledby="experience-heading" className="space-y-5">
        <div className="flex flex-wrap items-baseline justify-between gap-4">
          <h2
            id="experience-heading"
            className="font-display text-2xl font-bold text-[var(--ink-primary)]"
          >
            Experience
          </h2>
          {siteMetadata.linkedin && (
            <Link
              href={siteMetadata.linkedin}
              className="inline-flex min-h-[44px] min-w-[44px] items-center font-mono text-xs font-semibold text-[var(--accent-primary)] underline underline-offset-4 hover:text-[var(--accent-primary-hover)]"
            >
              LinkedIn profile
            </Link>
          )}
        </div>
        <ol className="divide-y divide-[var(--border-hairline)] border-t border-b border-[var(--border-hairline)]">
          {experience.map((item) => (
            <li
              key={`${item.company}-${item.period}`}
              className="grid gap-1 py-4 sm:grid-cols-12 sm:gap-6"
            >
              <div className="font-mono text-xs text-[var(--ink-muted)] tabular-nums sm:col-span-4 sm:pt-1">
                {item.period}
              </div>
              <div className="space-y-1 sm:col-span-8">
                <div className="font-display text-base font-bold text-[var(--ink-primary)]">
                  {item.role} · {item.company}
                </div>
                <p className="text-sm text-[var(--ink-secondary)]">{item.detail}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="education-heading" className="space-y-5">
        <h2
          id="education-heading"
          className="font-display text-2xl font-bold text-[var(--ink-primary)]"
        >
          Education
        </h2>
        <ol className="divide-y divide-[var(--border-hairline)] border-t border-b border-[var(--border-hairline)]">
          {education.map((ed) => (
            <li
              key={`${ed.school}-${ed.period}`}
              className="grid gap-1 py-4 sm:grid-cols-12 sm:gap-6"
            >
              <div className="font-mono text-xs text-[var(--ink-muted)] tabular-nums sm:col-span-4 sm:pt-1">
                {ed.period}
              </div>
              <div className="space-y-0.5 sm:col-span-8">
                <div className="font-display text-base font-bold text-[var(--ink-primary)]">
                  {ed.school}
                </div>
                <p className="text-sm text-[var(--ink-secondary)]">{ed.degree}</p>
              </div>
            </li>
          ))}
        </ol>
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
