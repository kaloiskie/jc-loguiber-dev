export interface NavItem {
  to: string
  label: string
}

export const navItems: NavItem[] = [
  { to: '/services', label: 'Services' },
  { to: '/projects', label: 'Selected work' },
  { to: '/experience', label: 'How I work' },
  { to: '/about', label: 'About' },
  { to: '/cv', label: 'CV' },
]
