import { ArrowLeftRight, Home } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

export interface NavigationItem {
  id: string
  label: string
  to: string
  icon: LucideIcon
  activePattern?: string | ((pathname: string) => boolean)
}

export const sidebarNavigation: NavigationItem[] = [
  {
    id: 'dashboard',
    label: 'Dashboard',
    to: '/',
    icon: Home,
    activePattern: (pathname: string) =>
      pathname === '/' || pathname === '/dashboard',
  },
  {
    id: 'transactions',
    label: 'Transactions',
    to: '/transactions',
    icon: ArrowLeftRight,
    activePattern: (pathname: string) => pathname.startsWith('/transactions'),
  },
]
