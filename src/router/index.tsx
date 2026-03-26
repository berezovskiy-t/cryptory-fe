import { createBrowserRouter } from 'react-router-dom'

import { LoginPage } from '@/pages/auth/Login'
import { RegistrationPage } from '@/pages/auth/Registration'
import { PrivateLayout } from '@/layouts/PrivateLayout'
import { PublicLayout } from '@/layouts/PublicLayout'
import { PendingActivationPage } from '@/pages/pending-activation'
import { Dashboard } from '@/pages/Dashboard'
import { CoinPage } from '@/pages/coin/CoinPage'
import { TransactionsPage } from '@/pages/transactions/TransactionsPage'

export const router = createBrowserRouter([
  {
    element: <PublicLayout />,
    children: [
      {
        path: '/login',
        element: <LoginPage />,
      },
      {
        path: '/registration',
        element: <RegistrationPage />,
      },
    ],
  },
  {
    element: <PrivateLayout />,
    children: [
      {
        path: '/',
        element: <Dashboard />,
      },
      {
        path: '/dashboard',
        element: <Dashboard />,
      },
      {
        path: '/activate-account',
        element: <PendingActivationPage />,
      },
      {
        path: '/coin/:apiId',
        element: <CoinPage />,
      },
      {
        path: '/transactions',
        element: <TransactionsPage />,
      },
    ],
  },
])
