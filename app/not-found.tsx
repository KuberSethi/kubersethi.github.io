import Link from '@/components/Link'

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center py-20 text-center">
      <p className="broadsheet-kicker">Error 404</p>
      <h1 className="broadsheet-headline mt-2 text-5xl font-semibold sm:text-6xl">
        Page Not Found
      </h1>
      <div className="broadsheet-rule-thin my-6 w-24" />
      <p className="max-w-md text-base leading-relaxed text-[var(--ink-secondary)]">
        That dispatch could not be located in this edition. You can return to the front page or
        browse the archive.
      </p>
      <Link
        href="/"
        className="mt-7 border border-[var(--rule-strong)] px-5 py-2.5 font-mono text-xs tracking-[0.12em] text-[var(--ink-primary)] uppercase transition-colors hover:border-[var(--editorial-accent)] hover:bg-[var(--editorial-accent)] hover:text-[#f5f0e6]"
      >
        &larr; Return to Front Page
      </Link>
    </div>
  )
}
