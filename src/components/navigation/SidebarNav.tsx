import * as React from 'react'
import { Link, useLocation } from 'react-router-dom'

import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '@/components/ui/tooltip'
import { cn } from '@/lib/utils'
import { sidebarNavigation } from '@/constants/navigation'
import { isNavigationItemActive } from '@/lib/navigation'

export const SidebarNavLink = React.forwardRef<
  HTMLAnchorElement,
  React.ComponentProps<'a'> & {
    to: string
    icon: React.ReactNode
    active: boolean
  }
>(({ to, icon, active, className, ...props }, ref) => {
  return (
    <Link
      to={to}
      ref={ref}
      className={cn(
        'flex items-center gap-2 overflow-hidden rounded-md p-2 text-left text-sm outline-none ring-sidebar-ring transition-all hover:bg-sidebar-accent hover:text-sidebar-accent-foreground focus-visible:ring-2 active:bg-sidebar-accent active:text-sidebar-accent-foreground disabled:pointer-events-none disabled:opacity-50 data-[active=true]:bg-sidebar-accent data-[active=true]:font-medium data-[active=true]:text-sidebar-accent-foreground group-data-[state=collapsed]:justify-center group-data-[state=collapsed]:px-2 group-data-[state=collapsed]:py-2',
        active && 'bg-sidebar-accent text-sidebar-accent-foreground',
        className,
      )}
      {...props}
    >
      {icon}
      <span
        className={cn(
          'truncate transition-all',
          'group-data-[state=collapsed]:hidden group-data-[state=collapsed]:opacity-0',
        )}
      >
        {props.children}
      </span>
    </Link>
  )
})
SidebarNavLink.displayName = 'SidebarNavLink'

export const SidebarNav = React.forwardRef<
  HTMLDivElement,
  React.ComponentProps<'div'>
>(({ className, ...props }, ref) => {
  const location = useLocation()

  return (
    <nav
      ref={ref}
      className={cn(
        'flex flex-col gap-2 overflow-hidden p-2 transition-all',
        className,
      )}
      {...props}
    >
      {sidebarNavigation.map((item) => {
        const Icon = item.icon
        const isActive = isNavigationItemActive(item, location.pathname)

        return (
          <Tooltip key={item.id}>
            <TooltipTrigger asChild>
              <SidebarNavLink
                to={item.to}
                icon={<Icon className="size-5" />}
                active={isActive}
              >
                {item.label}
              </SidebarNavLink>
            </TooltipTrigger>
            <TooltipContent side="right" sideOffset={5}>
              {item.label}
            </TooltipContent>
          </Tooltip>
        )
      })}
    </nav>
  )
})
SidebarNav.displayName = 'SidebarNav'

export const SidebarNavHeader = React.forwardRef<
  HTMLDivElement,
  React.ComponentProps<'div'>
>(({ className, ...props }, ref) => {
  return (
    <div
      ref={ref}
      data-slot="sidebar-nav-header"
      data-sidebar="nav-header"
      className={cn('flex flex-col gap-2 p-2', className)}
      {...props}
    />
  )
})
SidebarNavHeader.displayName = 'SidebarNavHeader'
