import { Navigate, Outlet, Link, useLocation } from 'react-router-dom'
import { useSelector } from 'react-redux'

import type { RootState } from '@/store/store'
import { Button } from '@/components/ui/button'

export function PublicLayout() {
  const { isAuth } = useSelector((state: RootState) => state.auth)
  const location = useLocation()

  if (isAuth) {
    return <Navigate to="/" />
  }

  return (
    <div className="flex min-h-screen flex-col">
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="flex h-16 items-center justify-between px-4">
          <p className="font-bold">Cryptory</p>
          <div>
            {location.pathname === '/login' && (
              <Button asChild variant="ghost">
                <Link to="/registration">Sign Up</Link>
              </Button>
            )}
            {location.pathname === '/registration' && (
              <Button asChild variant="ghost">
                <Link to="/login">Sign In</Link>
              </Button>
            )}
          </div>
        </div>
      </header>
      <main className="flex-grow flex items-center justify-center">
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
