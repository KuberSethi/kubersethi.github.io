import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { allBlogs } from 'contentlayer/generated'
import BlogPostView from '@/components/BlogPostView'
import siteMetadata from '@/data/siteMetadata'

export function generateStaticParams() {
  return allBlogs
    .filter((post) => !post.draft)
    .map((post) => ({
      slug: post.slug,
    }))
}

export async function generateMetadata(props: {
  params: Promise<{ slug: string }>
}): Promise<Metadata | undefined> {
  const { slug } = await props.params
  const post = allBlogs.find((p) => p.slug === slug && !p.draft)
  if (!post) return undefined

  return {
    title: `${post.title} — ${siteMetadata.title}`,
    description: post.summary || siteMetadata.description,
    openGraph: {
      title: post.title,
      description: post.summary || siteMetadata.description,
      type: 'article',
      publishedTime: post.date,
      url: `${siteMetadata.siteUrl}/blog/${post.slug}`,
    },
  }
}

export default async function BlogPostPage(props: { params: Promise<{ slug: string }> }) {
  const { slug } = await props.params
  const post = allBlogs.find((p) => p.slug === slug && !p.draft)

  if (!post) {
    notFound()
  }

  return (
    <BlogPostView
      title={post.title}
      date={post.date}
      summary={post.summary}
      readingTime={post.readingTime?.text || '5 min read'}
      bodyCode={post.body.code}
    />
  )
}
