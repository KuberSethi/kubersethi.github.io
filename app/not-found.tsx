import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="flex min-h-screen items-center justify-center px-6">
      <div className="nous-viewport-frame" aria-hidden="true" />
      <div className="max-w-lg text-center">
        <p className="font-ui text-xs text-[var(--nous-muted)] tabular-nums">404 • NOT FOUND</p>
        <h1 className="font-display mt-3 text-6xl text-[var(--nous-display)] sm:text-7xl">
          Page Not Found
        </h1>
        <div className="mt-8">
          <Link href="/" className="nous-btn-primary">
            &larr; Return Home
          </Link>
        </div>
      </div>
    </div>
  )
}
