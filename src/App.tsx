import './App.css'
import { RouterProvider } from 'react-router-dom'
import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'

import { router } from './router'
import { checkAuth, setInitialized } from './store/authSlice'
import type { AppDispatch, RootState } from './store/store'

function App() {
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

  return <RouterProvider router={router} />
}

export default App
