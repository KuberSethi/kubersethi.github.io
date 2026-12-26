import Link from './Link'
import siteMetadata from '@/data/siteMetadata'
import SocialIcon from '@/components/social-icons'

export default function Footer() {
  return (
    <footer className="mt-16 pb-10">
      <div className="broadsheet-rule-double mb-8" />
      <div className="flex flex-col items-center justify-between gap-6 sm:flex-row">
        <div className="text-center sm:text-left">
          <Link href="/" className="broadsheet-headline text-xl font-semibold">
            {siteMetadata.title}
          </Link>
          <div className="broadsheet-meta mt-1 flex flex-wrap items-center justify-center gap-x-2 text-[11px] sm:justify-start">
            <span>New York, NY</span>
            <span aria-hidden="true">&middot;</span>
            <span>&copy; {new Date().getFullYear()}</span>
            <span aria-hidden="true">&middot;</span>
            <a href="/feed.xml" className="hover:text-[var(--editorial-accent)]">
              RSS Feed
            </a>
            <span aria-hidden="true">&middot;</span>
            <a
              href="/Kuber_Sethi_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[var(--editorial-accent)]"
            >
              Resume (PDF)
            </a>
          </div>
        </div>

        <div className="flex items-center space-x-5">
          <SocialIcon kind="github" href={siteMetadata.github} size={5} />
          <SocialIcon kind="linkedin" href={siteMetadata.linkedin} size={5} />
          <SocialIcon kind="instagram" href={siteMetadata.instagram} size={5} />
          <SocialIcon kind="facebook" href={siteMetadata.facebook} size={5} />
        </div>
      </div>
    </footer>
  )
}
