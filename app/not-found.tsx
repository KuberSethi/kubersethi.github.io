import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="flex min-h-screen items-center justify-center px-4">
      <div className="newspaper-sheet max-w-lg px-8 py-10 text-center">
        <div className="rule-double mb-6" />
        <h1 className="font-headline text-4xl font-black uppercase">Page Not Found</h1>
        <div className="rule-thin my-5" />
        <Link
          href="/"
          className="text-xs font-bold tracking-[0.14em] uppercase underline underline-offset-4"
        >
          &larr; Front Page
        </Link>
      </div>
    </div>
  )
}
