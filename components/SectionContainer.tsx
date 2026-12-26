import { ReactNode } from 'react'

interface Props {
  children: ReactNode
}

export default function SectionContainer({ children }: Props) {
  return <div className="mx-auto max-w-4xl px-5 sm:px-8 xl:max-w-[1120px] xl:px-10">{children}</div>
}
