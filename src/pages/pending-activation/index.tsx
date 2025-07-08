import { useDispatch } from 'react-redux'

import { Button } from '@/components/ui/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { logout } from '@/store/authSlice'
import type { AppDispatch } from '@/store/store'

export function PendingActivationPage() {
  const dispatch = useDispatch<AppDispatch>()

  const handleLogout = () => {
    dispatch(logout())
  }

  return (
    <div className="flex h-full items-center justify-center">
      <Card className="w-[450px]">
        <CardHeader>
          <CardTitle>Confirm your email</CardTitle>
          <CardDescription>
            We&apos;ve sent an email to you. Please check your inbox and follow
            the instructions to activate your account.
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-4">
          <p className="text-sm text-muted-foreground">
            Can&apos;t find the email? Check your spam folder.
          </p>
          <Button variant="link" onClick={handleLogout}>
            Log out and try another account
          </Button>
        </CardContent>
      </Card>
    </div>
  )
}
