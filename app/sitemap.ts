import { MetadataRoute } from 'next'
import { allBlogs } from 'contentlayer/generated'
import siteMetadata from '@/data/siteMetadata'

export const dynamic = 'force-static'

export default function sitemap(): MetadataRoute.Sitemap {
  const blogRoutes = allBlogs
    .filter((post) => !post.draft)
    .map((post) => ({
      url: `${siteMetadata.siteUrl}/blog/${post.slug}`,
      lastModified: post.lastmod || post.date,
    }))

  return [
    {
      url: siteMetadata.siteUrl,
      lastModified: new Date().toISOString().split('T')[0],
    },
    ...blogRoutes,
  ]
}
