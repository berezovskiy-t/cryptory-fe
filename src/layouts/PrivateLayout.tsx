import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'

import { SidebarNav } from '@/components/navigation/SidebarNav'
import {
  Sidebar,
  SidebarContent,
  SidebarProvider,
  SidebarTrigger,
  useSidebar,
} from '@/components/ui/sidebar'
import type { RootState, AppDispatch } from '@/store/store'
import { Button } from '@/components/ui/button'
import { logout } from '@/store/authSlice'

function LayoutContent() {
  const { state: sidebarState } = useSidebar()
  const { user } = useSelector((state: RootState) => state.auth)
  const dispatch = useDispatch<AppDispatch>()
  const isCollapsed = sidebarState === 'collapsed'

  const handleLogout = () => {
    dispatch(logout())
  }

  return (
    <div className="h-screen min-h-screen w-full">
      <header className="fixed top-0 left-0 right-0 z-50 flex h-16 shrink-0 items-center justify-between border-b bg-background p-4">
        <div className="flex items-center gap-2">
          <SidebarTrigger />
          <h1 className="text-lg font-bold">Cryptory</h1>
        </div>
        <div className="flex items-center gap-4">
          <p className="text-sm text-muted-foreground">{user?.email}</p>
          <Button variant="outline" size="sm" onClick={handleLogout}>
            Logout
          </Button>
        </div>
      </header>

      <div className="pt-16 flex h-[calc(100vh-4rem)]">
        <Sidebar
          collapsible="icon"
          className="hidden md:flex fixed left-0 top-0 h-full border-r z-40 bg-background"
        >
          <SidebarContent className="pt-16">
            <SidebarNav />
          </SidebarContent>
        </Sidebar>

        <main
          className={`
            flex-1 overflow-y-auto p-6 transition-all duration-300 ease-in-out
            ${isCollapsed ? 'md:ml-12' : 'md:ml-64'}
          `}
        >
          <Outlet />
        </main>
      </div>
    </div>
  )
}

export function PrivateLayout() {
  const { isAuth, user } = useSelector((state: RootState) => state.auth)
  const location = useLocation()

  if (!isAuth) {
    return <Navigate to="/login" replace />
  }

  if (!user?.isActivated) {
    if (location.pathname !== '/activate-account') {
      return <Navigate to="/activate-account" replace />
    }
  } else if (location.pathname === '/activate-account') {
    return <Navigate to="/" replace />
  }

  return (
    <SidebarProvider>
      <LayoutContent />
    </SidebarProvider>
  )
}
