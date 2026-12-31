import { allBlogs } from 'contentlayer/generated'
import { genPageMetadata } from 'app/seo'
import ListLayoutWithTags from '@/layouts/ListLayoutWithTags'
import { getEnglishEssays, getTagCounts } from '@/lib/posts'

const POSTS_PER_PAGE = 15

export const metadata = genPageMetadata({
  title: 'Essays',
  description:
    'First-hand systems, Rust/Python runtime, CI infrastructure, and AI agent engineering essays by Indo Yoon.',
})

export default async function BlogPage() {
  const posts = getEnglishEssays(allBlogs)
  const tagMap = getTagCounts(posts)
  const tagCountsOverride = Object.fromEntries(Object.entries(tagMap).map(([k, v]) => [k, v.count]))
  const totalPages = Math.max(1, Math.ceil(posts.length / POSTS_PER_PAGE))
  const initialDisplayPosts = posts.slice(0, POSTS_PER_PAGE)

  return (
    <ListLayoutWithTags
      initialDisplayPosts={initialDisplayPosts}
      pagination={{ currentPage: 1, totalPages }}
      title="Essays"
      subtitle="Benchmarks, postmortems, and implementation notes on Rust, CPython internals, and developer infrastructure."
      basePath="blog"
      tagCountsOverride={tagCountsOverride}
    />
  )
}
