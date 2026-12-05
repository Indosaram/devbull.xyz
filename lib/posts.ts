import { slug as slugify } from 'github-slugger'
import type { Blog } from 'contentlayer/generated'

export type PostLang = 'en' | 'ko'

export interface SlimPost {
  slug: string
  path: string
  title: string
  date: string
  summary: string
  tags: string[]
  lang: PostLang
  readingMinutes: number
  isArchive: boolean
  translations?: Record<string, string>
}

const DRILL_TAGS = new Set(['codingtest', 'leetcode', 'swea', 'programmers', 'sql', 'none'])
const DRILL_SLUG_RE = /^(leetcode|leecode|baegjun|swea|\d{3,4}-)/i
const EXCLUDED_TINY_SLUGS = new Set(['rusts-deref-coercion', 'how-to-setup-tgug-with-typora'])

export function getPostLang(post: Pick<Blog, 'lang' | 'title' | 'summary'>): PostLang {
  if (post.lang === 'en') return 'en'
  if (post.lang === 'ko') return 'ko'
  const probe = `${post.title || ''} ${post.summary || ''}`
  return /[가-힣]/.test(probe) ? 'ko' : 'en'
}

export function isArchivePost(post: Pick<Blog, 'slug' | 'date' | 'tags' | 'draft'>): boolean {
  if (post.draft) return true
  if (EXCLUDED_TINY_SLUGS.has(post.slug)) return true
  if (DRILL_SLUG_RE.test(post.slug)) return true
  const tagSet = new Set((post.tags || []).map((t) => t.toLowerCase().trim()))
  for (const dt of DRILL_TAGS) {
    if (
      tagSet.has(dt) &&
      (tagSet.size === 1 || tagSet.has('codingtest') || DRILL_SLUG_RE.test(post.slug))
    ) {
      return true
    }
  }
  if (
    tagSet.has('codingtest') ||
    tagSet.has('leetcode') ||
    tagSet.has('swea') ||
    tagSet.has('programmers')
  ) {
    return true
  }
  // Bulk reference/SEO stubs generated on 2026-11-02 live in /archive, keeping primary feeds strictly first-hand
  if (typeof post.date === 'string' && post.date.startsWith('2026-11-02')) {
    return true
  }
  return false
}

export function sortBlogsDesc<T extends { date: string }>(posts: T[]): T[] {
  return [...posts].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
}

export function toSlimPost(post: Blog): SlimPost {
  const rt = (post.readingTime as { minutes?: number } | undefined)?.minutes
  const cleanTags = (post.tags || []).filter((t) => t && t.toLowerCase() !== 'none')
  const rawBody = post.body?.raw || ''
  const fallbackSummary = rawBody
    .replace(/^import\s+.*$/gm, '')
    .replace(/<[^>]+>/g, '')
    .replace(/[#>*`[\]]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 200)

  return {
    slug: post.slug,
    path: post.path,
    title: post.title,
    date: post.date,
    summary: post.summary || post.description || fallbackSummary,
    tags: cleanTags,
    lang: getPostLang(post),
    readingMinutes: Math.max(1, Math.round(rt || 3)),
    isArchive: isArchivePost(post),
    translations: (post.translations as Record<string, string> | undefined) || undefined,
  }
}

export function getEnglishEssays(allBlogs: Blog[]): SlimPost[] {
  return sortBlogsDesc(allBlogs)
    .filter((p) => !p.draft && !isArchivePost(p) && getPostLang(p) === 'en')
    .map(toSlimPost)
}

export function getKoreanEssays(allBlogs: Blog[]): SlimPost[] {
  return sortBlogsDesc(allBlogs)
    .filter((p) => !p.draft && !isArchivePost(p) && getPostLang(p) === 'ko')
    .map(toSlimPost)
}

export function getArchivePosts(allBlogs: Blog[]): SlimPost[] {
  return sortBlogsDesc(allBlogs)
    .filter((p) => !p.draft && isArchivePost(p))
    .map(toSlimPost)
}

export function getTagCounts(posts: SlimPost[]): Record<string, { label: string; count: number }> {
  const counts: Record<string, { label: string; count: number }> = {}
  for (const post of posts) {
    for (const rawTag of post.tags) {
      const key = slugify(rawTag)
      if (!key || key === 'none') continue
      if (!counts[key]) {
        counts[key] = { label: rawTag, count: 0 }
      }
      counts[key].count += 1
    }
  }
  return counts
}
