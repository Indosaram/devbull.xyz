import { defineDocumentType, ComputedFields, makeSource } from 'contentlayer2/source-files'
import { writeFileSync } from 'fs'
import readingTime from 'reading-time'
import { slug } from 'github-slugger'
import path from 'path'
import { fromHtmlIsomorphic } from 'hast-util-from-html-isomorphic'
import remarkGfm from 'remark-gfm'
import remarkMath from 'remark-math'
import { remarkAlert } from 'remark-github-blockquote-alert'
import {
  remarkExtractFrontmatter,
  remarkCodeTitles,
  remarkImgToJsx,
  extractTocHeadings,
} from 'pliny/mdx-plugins/index.js'
import rehypeSlug from 'rehype-slug'
import rehypeAutolinkHeadings from 'rehype-autolink-headings'
import rehypeKatex from 'rehype-katex'
import rehypeKatexNoTranslate from 'rehype-katex-notranslate'
import rehypeCitation from 'rehype-citation'
import rehypePrismPlus from 'rehype-prism-plus'
import rehypePresetMinify from 'rehype-preset-minify'
import siteMetadata from './data/siteMetadata'
import { sortPosts } from 'pliny/utils/contentlayer.js'
import prettier from 'prettier'

function absoluteAsset(src: string | undefined) {
  const fallback = siteMetadata.socialBanner
  const value = !src || src === 'None' ? fallback : src
  if (value.includes('http')) return value
  return siteMetadata.siteUrl + (value.startsWith('/') ? value : '/' + value)
}

const root = process.cwd()
const isProduction = process.env.NODE_ENV === 'production'

const DRILL_SLUG_RE = /^(leetcode|leecode|baegjun|swea|\d{3,4}-)/i
const EXCLUDED_SLUGS = new Set(['rusts-deref-coercion', 'how-to-setup-tgug-with-typora'])

function isArchiveBlog(file: {
  slug?: string
  date?: string
  tags?: string[]
  draft?: boolean
}): boolean {
  if (file.draft === true) return true
  const s = file.slug || ''
  if (EXCLUDED_SLUGS.has(s) || DRILL_SLUG_RE.test(s)) return true
  const tagSet = new Set((file.tags || []).map((t) => t.toLowerCase().trim()))
  if (
    tagSet.has('codingtest') ||
    tagSet.has('leetcode') ||
    tagSet.has('swea') ||
    tagSet.has('programmers')
  ) {
    return true
  }
  return false
}

const icon = fromHtmlIsomorphic(
  `
  <span class="content-header-link">
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5 linkicon">
  <path d="M12.232 4.232a2.5 2.5 0 0 1 3.536 3.536l-1.225 1.224a.75.75 0 0 0 1.061 1.06l1.224-1.224a4 4 0 0 0-5.656-5.656l-3 3a4 4 0 0 0 .225 5.865.75.75 0 0 0 .977-1.138 2.5 2.5 0 0 1-.142-3.667l3-3Z" />
  <path d="M11.603 7.963a.75.75 0 0 0-.977 1.138 2.5 2.5 0 0 1 .142 3.667l-3 3a2.5 2.5 0 0 1-3.536-3.536l1.225-1.224a.75.75 0 0 0-1.061-1.06l-1.224 1.224a4 4 0 1 0 5.656 5.656l3-3a4 4 0 0 0-.225-5.865Z" />
  </svg>
  </span>
`,
  { fragment: true }
)

const computedFields: ComputedFields = {
  readingTime: { type: 'json', resolve: (doc) => readingTime(doc.body.raw) },
  slug: {
    type: 'string',
    resolve: (doc) => doc._raw.flattenedPath.replace(/^.+?(\/)/, ''),
  },
  path: {
    type: 'string',
    resolve: (doc) => doc._raw.flattenedPath,
  },
  filePath: {
    type: 'string',
    resolve: (doc) => doc._raw.sourceFilePath,
  },
  toc: { type: 'json', resolve: (doc) => extractTocHeadings(doc.body.raw) },
}

function isEnglishBlog(file: {
  lang?: string
  title?: string
  summary?: string
  body?: { raw?: string }
}): boolean {
  if (file.lang === 'en') return true
  if (file.lang === 'ko') return false
  if (/[가-힣]/.test(`${file.title || ''} ${file.summary || ''}`)) return false
  const hangul = (file.body?.raw || '').match(/[가-힣]/g)
  return !hangul || hangul.length < 5
}

async function createTagCount(allBlogs) {
  const tagCount: Record<string, number> = {}
  allBlogs.forEach((file) => {
    if (
      file.tags &&
      (!isProduction || file.draft !== true) &&
      !isArchiveBlog(file) &&
      isEnglishBlog(file)
    ) {
      file.tags.forEach((tag) => {
        const formattedTag = slug(tag)
        if (!formattedTag || formattedTag === 'none') return
        tagCount[formattedTag] = (tagCount[formattedTag] || 0) + 1
      })
    }
  })
  const formatted = await prettier.format(JSON.stringify(tagCount, null, 2), { parser: 'json' })
  writeFileSync('./app/tag-data.json', formatted)
}

function createSearchIndex(allBlogs) {
  if (
    siteMetadata?.search?.provider === 'kbar' &&
    siteMetadata.search.kbarConfig.searchDocumentsPath
  ) {
    const curated = sortPosts(
      allBlogs.filter((p) => !p.draft && !isArchiveBlog(p) && isEnglishBlog(p))
    ).map((p) => ({
      title: p.title,
      summary: p.summary || p.description || '',
      date: p.date,
      path: p.path,
      tags: p.tags || [],
    }))
    writeFileSync(
      `public/${path.basename(siteMetadata.search.kbarConfig.searchDocumentsPath)}`,
      JSON.stringify(curated)
    )
    console.log(`Local search index generated (${curated.length} English essays)...`)
  }
}

export const Blog = defineDocumentType(() => ({
  name: 'Blog',
  filePathPattern: 'blog/**/*.mdx',
  contentType: 'mdx',
  fields: {
    title: { type: 'string', required: true },
    date: { type: 'date', required: true },
    tags: { type: 'list', of: { type: 'string' }, default: [] },
    lastmod: { type: 'date' },
    draft: { type: 'boolean' },
    summary: { type: 'string' },
    description: { type: 'string' },
    sources: { type: 'list', of: { type: 'string' }, default: [] },
    firstHand: { type: 'json' },
    images: { type: 'json' },
    authors: { type: 'list', of: { type: 'string' } },
    layout: { type: 'string' },
    bibliography: { type: 'string' },
    canonicalUrl: { type: 'string' },
    lang: { type: 'string' },
    translations: { type: 'json' },
  },
  computedFields: {
    ...computedFields,
    structuredData: {
      type: 'json',
      resolve: (doc) => ({
        '@context': 'https://schema.org',
        '@type': 'BlogPosting',
        headline: doc.title,
        datePublished: doc.date,
        dateModified: doc.lastmod || doc.date,
        description: doc.summary || doc.description,
        inLanguage: doc.lang === 'ko' ? 'ko-KR' : 'en-US',
        image: absoluteAsset(doc.images ? doc.images[0] : siteMetadata.socialBanner),
        url: `${siteMetadata.siteUrl}/${doc._raw.flattenedPath}`,
      }),
    },
  },
}))

export const Authors = defineDocumentType(() => ({
  name: 'Authors',
  filePathPattern: 'authors/**/*.mdx',
  contentType: 'mdx',
  fields: {
    name: { type: 'string', required: true },
    avatar: { type: 'string' },
    occupation: { type: 'string' },
    company: { type: 'string' },
    email: { type: 'string' },
    twitter: { type: 'string' },
    bluesky: { type: 'string' },
    linkedin: { type: 'string' },
    github: { type: 'string' },
    layout: { type: 'string' },
  },
  computedFields,
}))

export default makeSource({
  contentDirPath: 'data',
  documentTypes: [Blog, Authors],
  mdx: {
    cwd: process.cwd(),
    remarkPlugins: [
      remarkExtractFrontmatter,
      remarkGfm,
      remarkCodeTitles,
      remarkMath,
      remarkImgToJsx,
      remarkAlert,
    ],
    rehypePlugins: [
      rehypeSlug,
      [
        rehypeAutolinkHeadings,
        {
          behavior: 'prepend',
          headingProperties: {
            className: ['content-header'],
          },
          content: icon,
        },
      ],
      rehypeKatex,
      rehypeKatexNoTranslate,
      [rehypeCitation, { path: path.join(root, 'data') }],
      [rehypePrismPlus, { defaultLanguage: 'js', ignoreMissing: true }],
      rehypePresetMinify,
    ],
  },
  onSuccess: async (importData) => {
    const { allBlogs } = await importData()
    await createTagCount(allBlogs)
    createSearchIndex(allBlogs)
  },
})
