import { MetadataRoute } from 'next'
import { allBlogs } from 'contentlayer/generated'
import siteMetadata from '@/data/siteMetadata'
import { getPostLang, isArchivePost } from '@/lib/posts'

export const dynamic = 'force-static'

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = siteMetadata.siteUrl
  const today = new Date().toISOString().split('T')[0]

  const coreRoutes: MetadataRoute.Sitemap = [
    { url: `${siteUrl}/`, lastModified: today, priority: 1.0 },
    { url: `${siteUrl}/blog`, lastModified: today, priority: 0.95 },
    { url: `${siteUrl}/projects`, lastModified: today, priority: 0.9 },
    { url: `${siteUrl}/ko`, lastModified: today, priority: 0.8 },
    { url: `${siteUrl}/about`, lastModified: today, priority: 0.75 },
    { url: `${siteUrl}/tags`, lastModified: today, priority: 0.6 },
  ]

  const blogRoutes: MetadataRoute.Sitemap = allBlogs
    .filter((post) => !post.draft && !isArchivePost(post))
    .map((post) => {
      const isEn = getPostLang(post) === 'en'
      return {
        url: `${siteUrl}/${post.path}`,
        lastModified: (post.lastmod || post.date).split('T')[0],
        priority: isEn ? 0.9 : 0.7,
      }
    })

  return [...coreRoutes, ...blogRoutes]
}
