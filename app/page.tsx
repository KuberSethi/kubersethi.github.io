import { sortPosts } from 'pliny/utils/contentlayer'
import { allBlogs, allAuthors } from 'contentlayer/generated'
import Newspaper from '@/components/Newspaper'
import projectsData from '@/data/projectsData'

export default function Page() {
  const sortedPosts = sortPosts(allBlogs)
    .filter((post) => !post.draft)
    .map((post) => ({
      slug: post.slug,
      title: post.title,
      date: post.date,
      summary: post.summary,
      bodyCode: post.body.code,
    }))

  const author = allAuthors.find((a) => a.slug === 'default')
  const bioParagraphs = (author?.body.raw || '')
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean)

  return <Newspaper posts={sortedPosts} bioParagraphs={bioParagraphs} projects={projectsData} />
}
