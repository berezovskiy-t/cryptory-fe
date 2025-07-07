import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'

import type { RootState, AppDispatch } from '@/store/store'
import { Button } from '@/components/ui/button'
import { logout } from '@/store/authSlice'

export function PrivateLayout() {
  const { isAuth, user } = useSelector((state: RootState) => state.auth)
  const dispatch = useDispatch<AppDispatch>()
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

  const handleLogout = () => {
    dispatch(logout())
  }

  return (
    <div className="flex flex-col min-h-screen">
      <header className="border-b">
        <div className="flex h-16 items-center justify-between px-4">
          <div>
            <p className="font-bold">Cryptory</p>
          </div>
          <div className="flex items-center gap-4">
            <p className="text-sm text-muted-foreground">{user?.email}</p>
            <Button variant="outline" size="sm" onClick={handleLogout}>
              Logout
            </Button>
          </div>
        </div>
      </header>
      <main className="container mx-auto p-4 flex-grow">
        <Outlet />
      </main>
      <footer className="border-t py-4">
        <div className="container mx-auto text-center text-sm text-muted-foreground">
          © {new Date().getFullYear()} Cryptory. All rights reserved.
        </div>
      </footer>
    </div>
  )
}
