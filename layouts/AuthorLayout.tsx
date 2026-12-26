import { ReactNode } from 'react'
import type { Authors } from 'contentlayer/generated'
import SocialIcon from '@/components/social-icons'
import Image from '@/components/Image'
import siteMetadata from '@/data/siteMetadata'

interface Props {
  children: ReactNode
  content: Omit<Authors, '_id' | '_raw' | 'body'>
}

export default function AuthorLayout({ children, content }: Props) {
  const { name, avatar, occupation, company, linkedin, github, facebook, instagram } = content

  return (
    <div className="pt-6 pb-8">
      <div className="border-b border-[var(--rule-strong)] pb-5">
        <p className="broadsheet-kicker">Profile</p>
        <h1 className="broadsheet-headline mt-1 text-3xl font-semibold sm:text-4xl">About Me</h1>
      </div>

      <div className="grid grid-cols-1 gap-10 pt-8 md:grid-cols-12 md:gap-0">
        <aside className="md:col-span-4 md:border-r md:border-[var(--rule-hairline)] md:pr-8">
          <div className="group border border-[var(--rule-hairline)] bg-[var(--paper-surface)] p-6">
            {avatar && (
              <div className="overflow-hidden border border-[var(--rule-hairline)]">
                <Image
                  src={avatar}
                  alt={name}
                  width={320}
                  height={320}
                  className="editorial-photo aspect-square w-full object-cover"
                />
              </div>
            )}
            <h2 className="broadsheet-headline mt-4 text-2xl font-semibold">{name}</h2>
            {occupation && <p className="mt-1 text-sm text-[var(--ink-secondary)]">{occupation}</p>}
            {company && <p className="broadsheet-meta mt-0.5 text-[11px]">{company}</p>}

            <div className="mt-5 flex items-center space-x-5 border-t border-[var(--rule-hairline)] pt-4">
              <SocialIcon kind="github" href={github || siteMetadata.github} size={5} />
              <SocialIcon kind="linkedin" href={linkedin || siteMetadata.linkedin} size={5} />
              <SocialIcon kind="instagram" href={instagram || siteMetadata.instagram} size={5} />
              <SocialIcon kind="facebook" href={facebook || siteMetadata.facebook} size={5} />
            </div>

            <div className="mt-4 border-t border-[var(--rule-subtle)] pt-4">
              <a
                href="/Kuber_Sethi_Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block border border-[var(--rule-strong)] px-3.5 py-2 font-mono text-xs tracking-[0.1em] text-[var(--ink-primary)] uppercase transition-colors hover:border-[var(--editorial-accent)] hover:bg-[var(--editorial-accent)] hover:text-[#f5f0e6]"
              >
                Download Resume (PDF) &#8599;
              </a>
            </div>
          </div>
        </aside>

        <div className="md:col-span-8 md:pl-10">
          <div className="prose editorial-prose dark:prose-invert max-w-[65ch]">{children}</div>
        </div>
      </div>
    </div>
  )
}
