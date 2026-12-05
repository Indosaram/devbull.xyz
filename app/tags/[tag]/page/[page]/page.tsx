import { slug } from 'github-slugger'
import ListLayoutWithTags from '@/layouts/ListLayoutWithTags'
import { allBlogs } from 'contentlayer/generated'
import { notFound } from 'next/navigation'
import { isArchivePost, sortBlogsDesc, toSlimPost } from '@/lib/posts'

const POSTS_PER_PAGE = 15

export const generateStaticParams = async () => {
  const tagBuckets: Record<string, typeof allBlogs> = {}
  for (const post of allBlogs) {
    if (post.draft) continue
    for (const raw of post.tags || []) {
      const s = slug(raw)
      if (!s) continue
      if (!tagBuckets[s]) tagBuckets[s] = []
      tagBuckets[s].push(post)
    }
  }

  return Object.entries(tagBuckets).flatMap(([tag, posts]) => {
    const curated = posts.filter((p) => !isArchivePost(p))
    const count = (curated.length > 0 ? curated : posts).length
    const totalPages = Math.max(1, Math.ceil(count / POSTS_PER_PAGE))
    return Array.from({ length: totalPages }, (_, i) => ({
      tag,
      page: (i + 1).toString(),
    }))
  })
}

export default async function TagPage(props: { params: Promise<{ tag: string; page: string }> }) {
  const params = await props.params
  const tag = decodeURI(params.tag)
  const pageNumber = parseInt(params.page, 10)

  const matching = sortBlogsDesc(
    allBlogs.filter(
      (post) => !post.draft && post.tags && post.tags.map((t) => slug(t)).includes(tag)
    )
  )
  const curatedFirst = matching.filter((p) => !isArchivePost(p))
  const effectiveList = (curatedFirst.length > 0 ? curatedFirst : matching).map(toSlimPost)
  const totalPages = Math.max(1, Math.ceil(effectiveList.length / POSTS_PER_PAGE))

  if (pageNumber <= 0 || pageNumber > totalPages || Number.isNaN(pageNumber)) {
    return notFound()
  }

  const initialDisplayPosts = effectiveList.slice(
    POSTS_PER_PAGE * (pageNumber - 1),
    POSTS_PER_PAGE * pageNumber
  )

  return (
    <ListLayoutWithTags
      initialDisplayPosts={initialDisplayPosts}
      pagination={{ currentPage: pageNumber, totalPages }}
      title={`Topic · ${tag}`}
      basePath={`tags/${tag}`}
      activeTab="tag"
      activeTag={tag}
    />
  )
}
