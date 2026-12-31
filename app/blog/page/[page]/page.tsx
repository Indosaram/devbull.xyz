import ListLayoutWithTags from '@/layouts/ListLayoutWithTags'
import { allBlogs } from 'contentlayer/generated'
import { getEnglishEssays, getTagCounts } from '@/lib/posts'
import { notFound } from 'next/navigation'

const POSTS_PER_PAGE = 15

export const generateStaticParams = async () => {
  const posts = getEnglishEssays(allBlogs)
  const totalPages = Math.max(1, Math.ceil(posts.length / POSTS_PER_PAGE))
  return Array.from({ length: totalPages }, (_, i) => ({ page: (i + 1).toString() }))
}

export default async function Page(props: { params: Promise<{ page: string }> }) {
  const params = await props.params
  const posts = getEnglishEssays(allBlogs)
  const tagMap = getTagCounts(posts)
  const tagCountsOverride = Object.fromEntries(Object.entries(tagMap).map(([k, v]) => [k, v.count]))
  const pageNumber = parseInt(params.page as string, 10)
  const totalPages = Math.max(1, Math.ceil(posts.length / POSTS_PER_PAGE))

  if (pageNumber <= 0 || pageNumber > totalPages || Number.isNaN(pageNumber)) {
    return notFound()
  }

  const initialDisplayPosts = posts.slice(
    POSTS_PER_PAGE * (pageNumber - 1),
    POSTS_PER_PAGE * pageNumber
  )

  return (
    <ListLayoutWithTags
      initialDisplayPosts={initialDisplayPosts}
      pagination={{ currentPage: pageNumber, totalPages }}
      title="Essays"
      subtitle="Benchmarks, postmortems, and implementation notes on Rust, CPython internals, and developer infrastructure."
      basePath="blog"
      tagCountsOverride={tagCountsOverride}
    />
  )
}
