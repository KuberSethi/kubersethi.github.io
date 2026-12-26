export interface HeaderNavLink {
  href: string
  title: string
  external?: boolean
}

const headerNavLinks: HeaderNavLink[] = [
  { href: '/', title: 'Front Page' },
  { href: '/blog', title: 'Blog' },
  { href: '/projects', title: 'Projects' },
  { href: '/about', title: 'About' },
  { href: '/Kuber_Sethi_Resume.pdf', title: 'Resume', external: true },
]

export default headerNavLinks
