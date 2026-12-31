import { allBlogs } from 'contentlayer/generated'
import { getEnglishEssays } from '@/lib/posts'
import Main from './Main'

export default async function Page() {
  const englishPosts = getEnglishEssays(allBlogs)
  return <Main posts={englishPosts} />
}
