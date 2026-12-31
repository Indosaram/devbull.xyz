import Link from '@/components/Link'
import Image from '@/components/Image'
import { Github, Linkedin, Mail } from '@/components/social-icons/icons'
import siteMetadata from '@/data/siteMetadata'
import { flagshipProjects, publishedBooks } from '@/data/projectsData'
import type { SlimPost } from '@/lib/posts'

interface HomeProps {
  posts: SlimPost[]
}

function formatIsoDate(dateStr: string) {
  const d = new Date(dateStr)
  if (Number.isNaN(d.getTime())) return dateStr.slice(0, 10)
  return d.toISOString().slice(0, 10)
}

export default function Home({ posts }: HomeProps) {
  const featuredRepos = flagshipProjects.slice(0, 4)

  return (
    <div className="space-y-16 pt-10 pb-8 sm:space-y-20 sm:pt-14">
      {/* Editorial Opening */}
      <section
        aria-labelledby="home-heading"
        className="border-b border-[var(--border-hairline)] pb-10"
      >
        <div className="max-w-3xl space-y-4">
          <h1
            id="home-heading"
            className="font-display text-3xl leading-[1.12] font-bold tracking-tight text-[var(--ink-primary)] sm:text-5xl"
          >
            Notes on Rust, Python runtimes, and systems engineering.
          </h1>
          <p className="text-base leading-relaxed text-[var(--ink-secondary)] sm:text-lg">
            I&apos;m Indo Yoon — author of{' '}
            <Link
              href="https://link.springer.com/book/10.1007/979-8-8688-2631-3"
              className="font-medium text-[var(--ink-primary)] underline decoration-[var(--border-strong)] underline-offset-4 hover:text-[var(--accent-primary)] hover:decoration-[var(--accent-primary)]"
            >
              <em>Beginning Axum</em>
            </Link>{' '}
            (Apress) and creator of{' '}
            <Link
              href="https://github.com/Indosaram/logxide"
              className="font-medium text-[var(--ink-primary)] underline decoration-[var(--border-strong)] underline-offset-4 hover:text-[var(--accent-primary)] hover:decoration-[var(--accent-primary)]"
            >
              LogXide
            </Link>
            ,{' '}
            <Link
              href="https://github.com/Indosaram/ferryx"
              className="font-medium text-[var(--ink-primary)] underline decoration-[var(--border-strong)] underline-offset-4 hover:text-[var(--accent-primary)] hover:decoration-[var(--accent-primary)]"
            >
              Ferryx
            </Link>
            , and{' '}
            <Link
              href="https://github.com/Indosaram/openpeach"
              className="font-medium text-[var(--ink-primary)] underline decoration-[var(--border-strong)] underline-offset-4 hover:text-[var(--accent-primary)] hover:decoration-[var(--accent-primary)]"
            >
              OpenPeach
            </Link>
            .
          </p>
          <div className="flex flex-wrap items-center gap-2 pt-1">
            {siteMetadata.linkedin && (
              <Link
                href={siteMetadata.linkedin}
                aria-label="LinkedIn"
                title="LinkedIn"
                className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--ink-secondary)] hover:border-[var(--border-strong)] hover:bg-[var(--bg-subtle)] hover:text-[var(--accent-primary)]"
              >
                <Linkedin className="h-[18px] w-[18px] fill-current" aria-hidden="true" />
              </Link>
            )}
            {siteMetadata.github && (
              <Link
                href={siteMetadata.github}
                aria-label="GitHub"
                title="GitHub"
                className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--ink-secondary)] hover:border-[var(--border-strong)] hover:bg-[var(--bg-subtle)] hover:text-[var(--accent-primary)]"
              >
                <Github className="h-[18px] w-[18px] fill-current" aria-hidden="true" />
              </Link>
            )}
            {siteMetadata.email && (
              <Link
                href={`mailto:${siteMetadata.email}`}
                aria-label="Email"
                title="Email"
                className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--ink-secondary)] hover:border-[var(--border-strong)] hover:bg-[var(--bg-subtle)] hover:text-[var(--accent-primary)]"
              >
                <Mail className="h-[18px] w-[18px] fill-current" aria-hidden="true" />
              </Link>
            )}
          </div>
        </div>
      </section>

      {/* Latest Essays — Above the Fold */}
      <section aria-labelledby="writing-heading" className="space-y-6">
        <div className="flex flex-wrap items-baseline justify-between gap-4">
          <h2
            id="writing-heading"
            className="font-display text-2xl font-bold tracking-tight text-[var(--ink-primary)]"
          >
            Essays
          </h2>
          <Link
            href="/blog"
            className="inline-flex min-h-[44px] min-w-[44px] items-center font-mono text-xs font-medium text-[var(--accent-primary)] underline underline-offset-4 hover:text-[var(--accent-primary-hover)]"
          >
            All essays ({posts.length})
          </Link>
        </div>

        <ul className="divide-y divide-[var(--border-hairline)] border-t border-b border-[var(--border-hairline)]">
          {posts.map((post) => (
            <li key={post.slug} className="py-6">
              <article className="grid gap-2 md:grid-cols-12 md:gap-8">
                <div className="flex items-center gap-3 pt-1 font-mono text-xs text-[var(--ink-muted)] tabular-nums md:col-span-3 md:flex-col md:items-start md:gap-1">
                  <time dateTime={post.date}>{formatIsoDate(post.date)}</time>
                  <span>{post.readingMinutes} min read</span>
                </div>

                <div className="min-w-0 space-y-2 md:col-span-9">
                  <h3 className="font-display text-xl leading-snug font-bold tracking-tight">
                    <Link
                      href={`/blog/${post.slug}`}
                      className="inline-flex min-h-[44px] items-center text-[var(--ink-primary)] hover:text-[var(--accent-primary)]"
                    >
                      {post.title}
                    </Link>
                  </h3>
                  <p className="max-w-3xl text-sm leading-relaxed break-words text-[var(--ink-secondary)] sm:text-base">
                    {post.summary}
                  </p>
                </div>
              </article>
            </li>
          ))}
        </ul>
      </section>

      {/* Open Source Ledger */}
      <section aria-labelledby="software-heading" className="space-y-6">
        <div className="flex flex-wrap items-baseline justify-between gap-4">
          <h2
            id="software-heading"
            className="font-display text-2xl font-bold tracking-tight text-[var(--ink-primary)]"
          >
            Selected Software
          </h2>
          <Link
            href="/projects"
            className="inline-flex min-h-[44px] min-w-[44px] items-center font-mono text-xs font-medium text-[var(--accent-primary)] underline underline-offset-4 hover:text-[var(--accent-primary-hover)]"
          >
            All projects &amp; books
          </Link>
        </div>

        <div className="grid gap-x-10 gap-y-8 border-t border-[var(--border-hairline)] pt-6 sm:grid-cols-2">
          {featuredRepos.map((proj) => (
            <div
              key={proj.id}
              className="flex flex-col justify-between space-y-3 border-b border-[var(--border-hairline)] pb-6"
            >
              <div className="space-y-2">
                <div className="flex items-baseline justify-between gap-2">
                  <h3 className="font-display text-lg font-bold text-[var(--ink-primary)]">
                    <Link
                      href={proj.repoUrl}
                      className="inline-flex min-h-[44px] items-center hover:text-[var(--accent-primary)]"
                    >
                      {proj.name}
                    </Link>
                  </h3>
                  <span className="font-mono text-xs text-[var(--ink-muted)] tabular-nums">
                    {proj.version ? `${proj.version} · ` : ''}
                    {proj.stack.slice(0, 2).join(' / ')}
                  </span>
                </div>
                <p className="text-sm leading-relaxed text-[var(--ink-secondary)]">
                  {proj.summary}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Published Books */}
      <section aria-labelledby="books-home-heading" className="space-y-6">
        <h2
          id="books-home-heading"
          className="font-display text-2xl font-bold tracking-tight text-[var(--ink-primary)]"
        >
          Books
        </h2>
        <div className="divide-y divide-[var(--border-hairline)] border-t border-b border-[var(--border-hairline)]">
          {publishedBooks.map((book) => (
            <div key={book.id} className="flex items-start gap-5 py-6">
              <Image
                src={book.coverSrc}
                alt={book.titleEn}
                width={76}
                height={108}
                className="h-28 w-[76px] shrink-0 rounded border border-[var(--border-hairline)] object-cover"
              />
              <div className="min-w-0 space-y-1.5">
                <div className="font-mono text-xs text-[var(--ink-muted)] tabular-nums">
                  {book.year} · {book.publisher} · {book.edition}
                </div>
                <h3 className="font-display text-lg leading-snug font-bold text-[var(--ink-primary)]">
                  <Link
                    href={book.bookUrl}
                    className="inline-flex min-h-[44px] items-center hover:text-[var(--accent-primary)]"
                  >
                    {book.titleEn}
                  </Link>
                </h3>
                <p className="max-w-3xl text-sm leading-relaxed text-[var(--ink-secondary)]">
                  {book.summary}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
