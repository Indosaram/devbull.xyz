import { allBlogs } from 'contentlayer/generated'
import { getEnglishEssays, getKoreanEssays } from '@/lib/posts'
import Main from './Main'

export default async function Page() {
  const englishPosts = getEnglishEssays(allBlogs)
  const koreanCount = getKoreanEssays(allBlogs).length
  return <Main posts={englishPosts} koreanEssayCount={koreanCount} />
}
