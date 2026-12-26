import projectsData from '@/data/projectsData'
import Card from '@/components/Card'
import { genPageMetadata } from 'app/seo'

export const metadata = genPageMetadata({
  title: 'Projects',
  description:
    'Selected software engineering projects, hackathons, and experiments by Kuber Sethi.',
})

export default function Projects() {
  return (
    <div className="pt-6 pb-8">
      <div className="border-b border-[var(--rule-strong)] pb-5">
        <p className="broadsheet-kicker">Archive</p>
        <h1 className="broadsheet-headline mt-1 text-3xl font-semibold sm:text-4xl">Projects</h1>
        <p className="mt-2 max-w-2xl text-base text-[var(--ink-secondary)]">
          Selected builds, hackathon projects, and side experiments from over the years.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 pt-8 md:grid-cols-2">
        {projectsData.map((d) => (
          <Card
            key={d.title}
            title={d.title}
            description={d.description}
            imgSrc={d.imgSrc}
            href={d.href}
            meta={d.meta}
            tags={d.tags}
          />
        ))}
      </div>
    </div>
  )
}
