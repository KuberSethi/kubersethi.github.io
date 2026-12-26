import Link from 'next/link'
import { slug } from 'github-slugger'

interface Props {
  text: string
}

const Tag = ({ text }: Props) => {
  return (
    <Link
      href={`/tags/${slug(text)}`}
      className="mr-2 mb-1 inline-block border border-[var(--rule-hairline)] bg-[var(--paper-surface)] px-2 py-0.5 font-mono text-[11px] tracking-[0.08em] text-[var(--ink-secondary)] uppercase transition-colors hover:border-[var(--editorial-accent)] hover:text-[var(--editorial-accent)]"
    >
      {text.split(' ').join('-')}
    </Link>
  )
}

export default Tag
