import 'css/prism.css'
import 'katex/dist/katex.css'

import { components } from '@/components/MDXComponents'
import { MDXLayoutRenderer } from 'pliny/mdx-components'
import { sortPosts, coreContent, allCoreContent } from 'pliny/utils/contentlayer'
import { allBlogs, allAuthors } from 'contentlayer/generated'
import type { Authors, Blog } from 'contentlayer/generated'
import PostSimple from '@/layouts/PostSimple'
import PostLayout from '@/layouts/PostLayout'
import PostBanner from '@/layouts/PostBanner'
import { Metadata } from 'next'
import siteMetadata from '@/data/siteMetadata'
import { notFound } from 'next/navigation'
import { getPostLang, isArchivePost } from '@/lib/posts'

const defaultLayout = 'PostLayout'
const layouts = {
  PostSimple,
  PostLayout,
  PostBanner,
}

export async function generateMetadata(props: {
  params: Promise<{ slug: string[] }>
}): Promise<Metadata | undefined> {
  const params = await props.params
  const slug = decodeURI(params.slug.join('/'))
  const post = allBlogs.find((p) => p.slug === slug)
  const authorList = post?.authors || ['default']
  const authorDetails = authorList.map((author) => {
    const authorResults = allAuthors.find((p) => p.slug === author)
    return coreContent(authorResults as Authors)
  })
  if (!post) {
    return
  }

  const publishedAt = new Date(post.date).toISOString()
  const modifiedAt = new Date(post.lastmod || post.date).toISOString()
  const authors = authorDetails.map((author) => author.name)
  const postLang = getPostLang(post)
  const archived = isArchivePost(post)

  let imageList = [siteMetadata.socialBanner]
  if (post.images) {
    imageList = typeof post.images === 'string' ? [post.images] : post.images
  }
  const translations = post.translations as Record<string, string> | undefined
  const alternates = translations
    ? {
        canonical: `${siteMetadata.siteUrl}/blog/${post.slug}`,
        types: { 'application/rss+xml': `${siteMetadata.siteUrl}/feed.xml` },
        languages: {
          ...Object.fromEntries(
            Object.entries(translations).map(([lang, s]) => [
              lang,
              `${siteMetadata.siteUrl}/blog/${s}`,
            ])
          ),
          ...(translations.en
            ? { 'x-default': `${siteMetadata.siteUrl}/blog/${translations.en}` }
            : {}),
        },
      }
    : {
        canonical: `${siteMetadata.siteUrl}/blog/${post.slug}`,
      }

  const ogImages = imageList.map((img) => ({
    url: img.includes('http') ? img : siteMetadata.siteUrl + img,
  }))

  const desc = post.description || post.summary || siteMetadata.description

  return {
    title: post.title,
    description: desc,
    alternates,
    ...(archived
      ? {
          robots: {
            index: false,
            follow: true,
          },
        }
      : {}),
    openGraph: {
      title: post.title,
      description: desc,
      siteName: siteMetadata.title,
      locale: postLang === 'en' ? 'en_US' : 'ko_KR',
      type: 'article',
      publishedTime: publishedAt,
      modifiedTime: modifiedAt,
      url: `${siteMetadata.siteUrl}/blog/${post.slug}`,
      images: ogImages,
      authors: authors.length > 0 ? authors : [siteMetadata.author],
    },
    twitter: {
      card: 'summary_large_image',
      title: post.title,
      description: desc,
      images: imageList,
    },
  }
}

export const generateStaticParams = async () => {
  return allBlogs.map((p) => ({ slug: p.slug.split('/').map((name) => decodeURI(name)) }))
}

export default async function Page(props: { params: Promise<{ slug: string[] }> }) {
  const params = await props.params
  const slug = decodeURI(params.slug.join('/'))
  const post = allBlogs.find((p) => p.slug === slug && !p.draft) as Blog | undefined
  if (!post) {
    return notFound()
  }

  const currentLang = getPostLang(post)
  const currentArchived = isArchivePost(post)

  // Keep prev/next navigation strictly inside the same language & curation tier
  const peerBlogs = sortPosts(
    allBlogs.filter(
      (p) => !p.draft && getPostLang(p) === currentLang && isArchivePost(p) === currentArchived
    )
  )
  const peerContents = allCoreContent(peerBlogs)
  const peerIndex = peerContents.findIndex((p) => p.slug === slug)
  const prev = peerIndex >= 0 ? peerContents[peerIndex + 1] : undefined
  const next = peerIndex > 0 ? peerContents[peerIndex - 1] : undefined

  const authorList = post?.authors || ['default']
  const authorDetails = authorList.map((author) => {
    const authorResults = allAuthors.find((p) => p.slug === author)
    return coreContent(authorResults as Authors)
  })
  const mainContent = coreContent(post)
  const jsonLd = {
    ...post.structuredData,
    author: authorDetails.map((author) => ({
      '@type': 'Person',
      name: author.name,
    })),
  }

  const Layout = layouts[post.layout || defaultLayout]

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Layout
        content={mainContent}
        authorDetails={authorDetails}
        next={next ? { path: next.path, title: next.title } : undefined}
        prev={prev ? { path: prev.path, title: prev.title } : undefined}
      >
        <MDXLayoutRenderer code={post.body.code} components={components} toc={post.toc} />
      </Layout>
    </>
  )
}
