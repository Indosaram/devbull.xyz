import { allBlogs } from 'contentlayer/generated'
import { genPageMetadata } from 'app/seo'
import ListLayoutWithTags from '@/layouts/ListLayoutWithTags'
import { getKoreanEssays, getTagCounts } from '@/lib/posts'

export const metadata = genPageMetadata({
  title: 'Korean Essays (한국어 에세이)',
  description: 'Rust, 백엔드 아키텍처, AI 에이전트 비용 분석 및 엔지니어링 에세이 모음.',
})

export default async function KoreanEssaysPage() {
  const posts = getKoreanEssays(allBlogs)
  const tagMap = getTagCounts(posts)
  const tagCountsOverride = Object.fromEntries(Object.entries(tagMap).map(([k, v]) => [k, v.count]))

  return (
    <div style={{ wordBreak: 'keep-all' }}>
      <ListLayoutWithTags
        initialDisplayPosts={posts.slice(0, 30)}
        title="Korean Essays"
        subtitle="Curated Korean engineering essays, system postmortems, and book notes (excluding legacy coding-test drills)."
        basePath="ko"
        activeTab="ko"
        tagCountsOverride={tagCountsOverride}
      />
    </div>
  )
}
