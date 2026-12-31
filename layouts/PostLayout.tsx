import { ReactNode } from 'react'
import { CoreContent } from 'pliny/utils/contentlayer'
import type { Blog, Authors } from 'contentlayer/generated'
import Comments from '@/components/Comments'
import Link from '@/components/Link'
import Image from '@/components/Image'
import Tag from '@/components/Tag'
import { Github, Linkedin, Mail } from '@/components/social-icons/icons'
import siteMetadata from '@/data/siteMetadata'
import ScrollTopAndComment from '@/components/ScrollTopAndComment'
import { ChartLightboxListener } from '@/components/MediaLightbox'
import { getPostLang } from '@/lib/posts'

const editUrl = (path: string) => `${siteMetadata.siteRepo}/blob/main/data/${path}`

interface LayoutProps {
  content: CoreContent<Blog> & {
    readingTime?: { text?: string; minutes?: number }
    translations?: Record<string, string>
    firstHand?: { type?: string; evidence?: string }
  }
  authorDetails: CoreContent<Authors>[]
  next?: { path: string; title: string }
  prev?: { path: string; title: string }
  children: ReactNode
}

function formatReadableDate(dateStr: string) {
  const d = new Date(dateStr)
  if (Number.isNaN(d.getTime())) return String(dateStr).slice(0, 10)
  return d.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  })
}

export default function PostLayout({ content, authorDetails, next, prev, children }: LayoutProps) {
  const { filePath, slug, date, lastmod, title, summary, tags, lang, translations, firstHand } =
    content
  const effectiveLang = getPostLang({ lang, title, summary })
  const readingMins = Math.max(1, Math.round(content.readingTime?.minutes || 4))
  const counterpartSlug = effectiveLang === 'en' ? translations?.ko : translations?.en
  const counterpartLabel = effectiveLang === 'en' ? 'Korean edition (한국어)' : 'Read in English'
  const backHref = effectiveLang === 'ko' ? '/ko' : '/blog'
  const backLabel = effectiveLang === 'ko' ? 'Korean Archive' : 'All Essays'

  return (
    <div className="pt-8 pb-10 sm:pt-12">
      <ScrollTopAndComment />
      <ChartLightboxListener />
      <article
        lang={effectiveLang}
        style={effectiveLang === 'ko' ? { wordBreak: 'keep-all' } : undefined}
      >
        {/* Monograph Header */}
        <header className="space-y-5 border-b border-[var(--border-hairline)] pb-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2.5 font-mono text-xs text-[var(--ink-muted)] tabular-nums">
              <time dateTime={date}>{formatReadableDate(date)}</time>
              {lastmod && lastmod.slice(0, 10) !== date.slice(0, 10) && (
                <>
                  <span>·</span>
                  <span>Updated {formatReadableDate(lastmod)}</span>
                </>
              )}
              <span>·</span>
              <span>{readingMins} min read</span>
            </div>

            {counterpartSlug && (
              <Link
                href={`/blog/${counterpartSlug}`}
                className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-md border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3.5 font-mono text-xs font-semibold text-[var(--ink-primary)] hover:bg-[var(--bg-subtle)] hover:text-[var(--accent-primary)]"
              >
                {counterpartLabel}
              </Link>
            )}
          </div>

          <h1 className="font-display max-w-4xl text-3xl leading-[1.12] font-bold tracking-tight text-[var(--ink-primary)] sm:text-4xl lg:text-[2.65rem]">
            {title}
          </h1>

          {summary && (
            <p className="max-w-3xl text-base leading-relaxed text-[var(--ink-secondary)] sm:text-lg">
              {summary}
            </p>
          )}

          {firstHand?.evidence && (
            <div className="max-w-3xl rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-4 py-3 text-xs leading-relaxed text-[var(--ink-secondary)]">
              <span className="font-mono font-semibold text-[var(--accent-secondary)]">
                Empirical Provenance:{' '}
              </span>
              {firstHand.evidence}
            </div>
          )}
        </header>

        {/* Single-column reading flow: 68ch prose with full-width breakout for figures, charts, code, and tables */}
        <div className="mt-10 min-w-0">
          <div className="prose prose-article dark:prose-invert max-w-none">{children}</div>

          <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border-hairline)] pt-6 font-mono text-xs text-[var(--ink-muted)]">
            <Link
              href={backHref}
              className="inline-flex min-h-[44px] min-w-[44px] items-center font-semibold text-[var(--accent-primary)] underline underline-offset-4"
            >
              {backLabel}
            </Link>
            <Link
              href={editUrl(filePath)}
              className="inline-flex min-h-[44px] min-w-[44px] items-center text-[var(--ink-secondary)] underline underline-offset-4 hover:text-[var(--accent-primary)]"
            >
              Source on GitHub
            </Link>
          </div>

          {/* Footer Metadata & Adjacent Essay Ledger */}
          <aside className="mt-8 grid gap-6 md:grid-cols-2">
            <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5">
              <div className="mb-3 font-mono text-xs font-semibold text-[var(--ink-muted)]">
                Author
              </div>
              {authorDetails.map((author) => {
                const linkedinUrl = author.linkedin || siteMetadata.linkedin
                const githubUrl = author.github || siteMetadata.github
                const emailAddress = author.email || siteMetadata.email
                return (
                  <div className="space-y-3" key={author.name}>
                    <div className="flex items-center gap-3">
                      {author.avatar && (
                        <Image
                          src={author.avatar}
                          width={44}
                          height={44}
                          alt={author.name}
                          className="h-11 w-11 rounded-full border border-[var(--border-hairline)] object-cover"
                        />
                      )}
                      <div>
                        <div className="font-display text-sm font-bold text-[var(--ink-primary)]">
                          {author.name}
                        </div>
                        <div className="text-xs text-[var(--ink-muted)]">
                          {author.occupation || 'Systems Engineer & Technical Author'}
                        </div>
                      </div>
                    </div>
                    <div className="flex flex-wrap items-center gap-2">
                      {linkedinUrl && (
                        <Link
                          href={linkedinUrl}
                          aria-label="LinkedIn"
                          title="LinkedIn"
                          className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-secondary)] hover:border-[var(--border-strong)] hover:bg-[var(--bg-subtle)] hover:text-[var(--accent-primary)]"
                        >
                          <Linkedin className="h-[18px] w-[18px] fill-current" aria-hidden="true" />
                        </Link>
                      )}
                      {githubUrl && (
                        <Link
                          href={githubUrl}
                          aria-label="GitHub"
                          title="GitHub"
                          className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-secondary)] hover:border-[var(--border-strong)] hover:bg-[var(--bg-subtle)] hover:text-[var(--accent-primary)]"
                        >
                          <Github className="h-[18px] w-[18px] fill-current" aria-hidden="true" />
                        </Link>
                      )}
                      {emailAddress && (
                        <Link
                          href={`mailto:${emailAddress}`}
                          aria-label="Email"
                          title="Email"
                          className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-secondary)] hover:border-[var(--border-strong)] hover:bg-[var(--bg-subtle)] hover:text-[var(--accent-primary)]"
                        >
                          <Mail className="h-[18px] w-[18px] fill-current" aria-hidden="true" />
                        </Link>
                      )}
                    </div>
                  </div>
                )
              })}

              {tags && tags.filter((t) => t && t.toLowerCase() !== 'none').length > 0 && (
                <div className="mt-5 border-t border-[var(--border-hairline)] pt-4">
                  <div className="mb-2 font-mono text-xs font-semibold text-[var(--ink-muted)]">
                    Topics
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {tags
                      .filter((t) => t && t.toLowerCase() !== 'none')
                      .map((tag) => (
                        <Tag key={tag} text={tag} interactive={false} />
                      ))}
                  </div>
                </div>
              )}
            </div>

            {(prev || next) && (
              <nav
                aria-label="Adjacent essays"
                className="flex flex-col justify-center space-y-4 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5"
              >
                {next && next.path && (
                  <div className="space-y-1">
                    <div className="font-mono text-xs text-[var(--ink-muted)]">Next Essay</div>
                    <Link
                      href={`/${next.path}`}
                      className="font-display inline-flex min-h-[44px] items-center text-sm leading-snug font-semibold text-[var(--ink-primary)] hover:text-[var(--accent-primary)]"
                    >
                      {next.title}
                    </Link>
                  </div>
                )}
                {prev && prev.path && (
                  <div
                    className={`space-y-1 ${next && next.path ? 'border-t border-[var(--border-hairline)] pt-4' : ''}`}
                  >
                    <div className="font-mono text-xs text-[var(--ink-muted)]">Previous Essay</div>
                    <Link
                      href={`/${prev.path}`}
                      className="font-display inline-flex min-h-[44px] items-center text-sm leading-snug font-semibold text-[var(--ink-primary)] hover:text-[var(--accent-primary)]"
                    >
                      {prev.title}
                    </Link>
                  </div>
                )}
              </nav>
            )}
          </aside>

          {siteMetadata.comments && (
            <div
              className="mt-10 border-t border-[var(--border-hairline)] pt-8 text-[var(--ink-secondary)]"
              id="comment"
            >
              <Comments slug={slug} />
            </div>
          )}
        </div>
      </article>
    </div>
  )
}
