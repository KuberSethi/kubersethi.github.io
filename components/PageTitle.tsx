import { ReactNode } from 'react'

interface Props {
  children: ReactNode
}

export default function PageTitle({ children }: Props) {
  return (
    <h1 className="broadsheet-headline text-3xl leading-tight font-semibold sm:text-4xl md:text-5xl md:leading-[1.12]">
      {children}
    </h1>
  )
}
