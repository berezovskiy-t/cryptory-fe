import './App.css'
import { RouterProvider } from 'react-router-dom'
import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Toaster } from 'sonner'

import { router } from './router'
import { checkAuth, setInitialized } from './store/authSlice'
import type { AppDispatch, RootState } from './store/store'
import { useWebSocket } from './hooks/use-web-socket'

function App() {
  useWebSocket()

  const dispatch = useDispatch<AppDispatch>()
  const { isInitializing } = useSelector((state: RootState) => state.auth)

  useEffect(() => {
    if (localStorage.getItem('token')) {
      dispatch(checkAuth())
    } else {
      dispatch(setInitialized())
    }
  }, [dispatch])

  if (isInitializing) {
    return (
      <div className="flex h-screen items-center justify-center">
        <div>Loading...</div>
      </div>
    )
  }

  return (
    <>
      <RouterProvider router={router} />
      <Toaster />
    </>
  )
}

export default App
