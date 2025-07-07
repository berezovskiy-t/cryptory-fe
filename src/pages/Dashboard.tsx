import { useSelector } from 'react-redux'

import type { RootState } from '@/store/store'

export function Dashboard() {
  const { isAuth, user } = useSelector((state: RootState) => state.auth)
  console.log(isAuth, user)
  return (
    <div>
      <p>Dashboard</p>
    </div>
  )
}
