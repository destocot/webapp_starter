import type { Metadata } from 'next'
import Link from 'next/link'
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { ResetPasswordForm } from './form'

export const metadata: Metadata = { title: 'Reset Password' }

export default async function ResetPasswordPage({
  searchParams,
}: {
  searchParams: Promise<{ token?: string; error?: string }>
}) {
  const { token, error } = await searchParams

  if (error || !token) {
    return (
      <Card className='w-full max-w-sm'>
        <CardHeader className='text-center'>
          <CardTitle>Link expired</CardTitle>
          <CardDescription>
            This reset link is invalid or has already been used. Request a new
            one.
          </CardDescription>
        </CardHeader>
        <CardFooter className='justify-center text-sm'>
          <Link
            href='/forgot-password'
            className='text-primary font-medium hover:underline'
          >
            Send a new link
          </Link>
        </CardFooter>
      </Card>
    )
  }

  return <ResetPasswordForm token={token} />
}
