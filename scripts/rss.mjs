import { writeFileSync, mkdirSync, copyFileSync, existsSync } from 'fs'
import path from 'path'
import { slug } from 'github-slugger'
import { escape } from 'pliny/utils/htmlEscaper.js'
import siteMetadata from '../data/siteMetadata.js'
import tagData from '../app/tag-data.json' with { type: 'json' }
import { allBlogs } from '../.contentlayer/generated/index.mjs'
import { sortPosts } from 'pliny/utils/contentlayer.js'

const outputFolder = process.env.EXPORT ? 'out' : 'public'

const DRILL_SLUG_RE = /^(leetcode|leecode|baegjun|swea|\d{3,4}-)/i
const EXCLUDED_SLUGS = new Set(['rusts-deref-coercion', 'how-to-setup-tgug-with-typora'])

function getPostLang(post) {
  if (post.lang === 'en') return 'en'
  if (post.lang === 'ko') return 'ko'
  return /[가-힣]/.test(`${post.title || ''} ${post.summary || ''}`) ? 'ko' : 'en'
}

function isArchivePost(post) {
  if (post.draft === true) return true
  if (EXCLUDED_SLUGS.has(post.slug) || DRILL_SLUG_RE.test(post.slug)) return true
  const tagSet = new Set((post.tags || []).map((t) => t.toLowerCase().trim()))
  if (
    tagSet.has('codingtest') ||
    tagSet.has('leetcode') ||
    tagSet.has('swea') ||
    tagSet.has('programmers')
  ) {
    return true
  }
  if (typeof post.date === 'string' && post.date.startsWith('2026-11-02')) {
    return true
  }
  return false
}

const generateRssItem = (config, post) => `
  <item>
    <guid>${config.siteUrl}/blog/${post.slug}</guid>
    <title>${escape(post.title)}</title>
    <link>${config.siteUrl}/blog/${post.slug}</link>
    ${post.summary || post.description ? `<description>${escape(post.summary || post.description)}</description>` : ''}
    <pubDate>${new Date(post.date).toUTCString()}</pubDate>
    <author>${config.email} (${config.author})</author>
    ${(post.tags || [])
      .filter((t) => t && t.toLowerCase() !== 'none')
      .map((t) => `<category>${escape(t)}</category>`)
      .join('')}
  </item>
`

const generateRss = (
  config,
  posts,
  { page = 'feed.xml', lang = 'en-US', titleSuffix = '' } = {}
) => `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escape(config.title + titleSuffix)}</title>
    <link>${config.siteUrl}/${lang.startsWith('ko') ? 'ko' : 'blog'}</link>
    <description>${escape(config.description)}</description>
    <language>${lang}</language>
    <managingEditor>${config.email} (${config.author})</managingEditor>
    <webMaster>${config.email} (${config.author})</webMaster>
    <lastBuildDate>${new Date(posts[0]?.date || Date.now()).toUTCString()}</lastBuildDate>
    <atom:link href="${config.siteUrl}/${page}" rel="self" type="application/rss+xml"/>
    ${posts.map((post) => generateRssItem(config, post)).join('')}
  </channel>
</rss>
`

async function generateRSS(config, blogs) {
  const curated = sortPosts(blogs.filter((post) => !isArchivePost(post)))
  const enPosts = curated.filter((post) => getPostLang(post) === 'en')
  const koPosts = curated.filter((post) => getPostLang(post) === 'ko')

  mkdirSync(outputFolder, { recursive: true })

  if (enPosts.length > 0) {
    writeFileSync(
      path.join(outputFolder, 'feed.xml'),
      generateRss(config, enPosts, { page: 'feed.xml', lang: 'en-US' })
    )
  }

  if (koPosts.length > 0) {
    writeFileSync(
      path.join(outputFolder, 'feed-ko.xml'),
      generateRss(config, koPosts, { page: 'feed-ko.xml', lang: 'ko-KR', titleSuffix: ' (Korean)' })
    )
  }

  for (const tag of Object.keys(tagData)) {
    const filteredPosts = curated.filter(
      (post) => post.tags && post.tags.map((t) => slug(t)).includes(tag)
    )
    if (filteredPosts.length === 0) continue
    const rssXml = generateRss(config, filteredPosts, {
      page: `tags/${tag}/feed.xml`,
      lang: 'en-US',
    })
    const rssPath = path.join(outputFolder, 'tags', tag)
    mkdirSync(rssPath, { recursive: true })
    writeFileSync(path.join(rssPath, 'feed.xml'), rssXml)
  }

  if (process.env.EXPORT && existsSync('./CNAME')) {
    copyFileSync('./CNAME', path.join(outputFolder, 'CNAME'))
  }
}

const rss = async () => {
  await generateRSS(siteMetadata, allBlogs)
  console.log('English (feed.xml) & Korean (feed-ko.xml) RSS feeds generated...')
}

export default rss
