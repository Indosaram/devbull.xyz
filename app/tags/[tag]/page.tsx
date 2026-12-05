import { slug } from 'github-slugger'
import siteMetadata from '@/data/siteMetadata'
import ListLayoutWithTags from '@/layouts/ListLayoutWithTags'
import { allBlogs } from 'contentlayer/generated'
import { genPageMetadata } from 'app/seo'
import { Metadata } from 'next'
import { isArchivePost, sortBlogsDesc, toSlimPost } from '@/lib/posts'

const POSTS_PER_PAGE = 15

function getAllUniqueTagSlugs() {
  const set = new Set<string>()
  for (const post of allBlogs) {
    if (post.draft) continue
    for (const raw of post.tags || []) {
      const s = slug(raw)
      if (s) set.add(s)
    }
  }
  return Array.from(set)
}

export async function generateMetadata(props: {
  params: Promise<{ tag: string }>
}): Promise<Metadata> {
  const params = await props.params
  const tag = decodeURI(params.tag)
  return genPageMetadata({
    title: `Topic: ${tag}`,
    description: `${siteMetadata.author} — essays tagged ${tag}`,
    alternates: {
      canonical: `${siteMetadata.siteUrl}/tags/${tag}`,
    },
  })
}

export const generateStaticParams = async () => {
  return getAllUniqueTagSlugs().map((tag) => ({ tag }))
}

export default async function TagPage(props: { params: Promise<{ tag: string }> }) {
  const params = await props.params
  const tag = decodeURI(params.tag)
  const matching = sortBlogsDesc(
    allBlogs.filter(
      (post) => !post.draft && post.tags && post.tags.map((t) => slug(t)).includes(tag)
    )
  )
  const curatedFirst = matching.filter((p) => !isArchivePost(p))
  const effectiveList = (curatedFirst.length > 0 ? curatedFirst : matching).map(toSlimPost)

  const totalPages = Math.max(1, Math.ceil(effectiveList.length / POSTS_PER_PAGE))
  const initialDisplayPosts = effectiveList.slice(0, POSTS_PER_PAGE)

  return (
    <ListLayoutWithTags
      initialDisplayPosts={initialDisplayPosts}
      pagination={{ currentPage: 1, totalPages }}
      title={`Topic · ${tag}`}
      basePath={`tags/${tag}`}
      activeTab="tag"
      activeTag={tag}
    />
  )
}
