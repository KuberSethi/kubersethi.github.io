import Image from './Image'
import Link from './Link'

interface CardProps {
  title: string
  description: string
  imgSrc?: string
  href?: string
  meta?: string
  tags?: string[]
}

const Card = ({ title, description, imgSrc, href, meta, tags }: CardProps) => (
  <article className="group flex h-full flex-col justify-between border border-[var(--rule-hairline)] bg-[var(--paper-card)] p-6 transition-colors duration-200 hover:border-[var(--rule-strong)]">
    <div>
      {imgSrc && (
        <div className="mb-4 overflow-hidden border border-[var(--rule-hairline)]">
          {href ? (
            <Link href={href} aria-label={`Link to ${title}`}>
              <Image
                alt={title}
                src={imgSrc}
                className="editorial-photo h-44 w-full object-cover object-center"
                width={544}
                height={306}
              />
            </Link>
          ) : (
            <Image
              alt={title}
              src={imgSrc}
              className="editorial-photo h-44 w-full object-cover object-center"
              width={544}
              height={306}
            />
          )}
        </div>
      )}

      {meta && <p className="broadsheet-kicker mb-2">{meta}</p>}

      <h2 className="broadsheet-headline mb-2.5 text-2xl leading-snug font-semibold">
        {href ? (
          <Link
            href={href}
            aria-label={`Link to ${title}`}
            className="transition-colors hover:text-[var(--editorial-accent)]"
          >
            {title}
          </Link>
        ) : (
          title
        )}
      </h2>

      <p className="text-[0.98rem] leading-relaxed text-[var(--ink-secondary)]">{description}</p>
    </div>

    <div className="mt-5 border-t border-[var(--rule-subtle)] pt-3.5">
      {tags && tags.length > 0 && (
        <div className="mb-2 flex flex-wrap gap-1.5">
          {tags.map((t) => (
            <span
              key={t}
              className="font-mono text-[10px] tracking-[0.08em] text-[var(--ink-muted)] uppercase"
            >
              {t}
              {t !== tags[tags.length - 1] ? ' ·' : ''}
            </span>
          ))}
        </div>
      )}
      {href && (
        <Link
          href={href}
          className="font-mono text-xs tracking-[0.1em] text-[var(--editorial-accent)] uppercase transition-colors hover:text-[var(--editorial-accent-hover)]"
          aria-label={`Read more about ${title}`}
        >
          Inspect dispatch &rarr;
        </Link>
      )}
    </div>
  </article>
)

export default Card
