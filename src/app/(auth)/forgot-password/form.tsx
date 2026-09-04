'use client'

import { Field, Form, useForm } from '@formisch/react'
import * as v from 'valibot'
import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { requestPasswordReset } from '@/lib/auth-client'
import Link from 'next/link'
import {
  FolderSearchIcon,
  Loader2Icon,
  MailCheckIcon,
  TicketIcon,
} from 'lucide-react'
import { toast } from 'sonner'

const ForgotPasswordSchema = v.object({
  email: v.pipe(v.string(), v.nonEmpty('Required'), v.email('Invalid email')),
})

export function ForgotPasswordForm() {
  const [sent, setSent] = useState(false)
  const form = useForm({
    schema: ForgotPasswordSchema,
    initialInput: { email: '' },
  })

  const handleSubmit = async (
    output: v.InferOutput<typeof ForgotPasswordSchema>,
  ) => {
    const result = await requestPasswordReset({
      email: output.email,
      redirectTo: '/reset-password',
    })

    if (result.error) {
      toast.error(result.error.message ?? 'Could not send reset email')
      return
    }

    setSent(true)
  }

  if (sent) {
    return (
      <Card className='w-full max-w-sm'>
        <CardHeader className='text-center'>
          <div className='bg-primary text-primary-foreground mx-auto mb-2 flex h-10 w-10 items-center justify-center rounded-full'>
            <MailCheckIcon className='h-5 w-5' />
          </div>
          <CardTitle>Check your email</CardTitle>
          <CardDescription>
            If that email is in our system, a reset link is on its way. It
            expires in 1 hour.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className='bg-muted text-muted-foreground flex items-start gap-2.5 rounded-lg p-3 text-sm'>
            <FolderSearchIcon className='mt-0.5 h-4 w-4 shrink-0' />
            <p>
              <span className='text-foreground font-medium'>
                Check your spam folder.
              </span>{' '}
              These emails often land there. Mark it{' '}
              <span className='text-foreground font-medium'>Not spam</span> so
              the next one reaches your inbox.
            </p>
          </div>
        </CardContent>
        <CardFooter className='justify-center text-sm'>
          <Link
            href='/sign-in'
            className='text-primary font-medium hover:underline'
          >
            Back to sign in
          </Link>
        </CardFooter>
      </Card>
    )
  }

  return (
    <Card className='w-full max-w-sm'>
      <CardHeader className='text-center'>
        <div className='bg-primary text-primary-foreground mx-auto mb-2 flex h-10 w-10 items-center justify-center rounded-full'>
          <TicketIcon className='h-5 w-5' />
        </div>
        <CardTitle>Forgot password</CardTitle>
        <CardDescription>
          We&apos;ll email you a link to reset it
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Form of={form} onSubmit={handleSubmit} className='space-y-4'>
          <Field of={form} path={['email']}>
            {(field) => (
              <div className='space-y-1.5'>
                <Label htmlFor='email'>Email</Label>
                <Input
                  {...field.props}
                  id='email'
                  value={field.input}
                  type='email'
                  autoComplete='email'
                />
                {field.errors && (
                  <p className='text-destructive text-xs'>{field.errors[0]}</p>
                )}
              </div>
            )}
          </Field>

          <Button type='submit' className='w-full' disabled={form.isSubmitting}>
            {form.isSubmitting ? (
              <>
                <Loader2Icon className='animate-spin' />
                Sending…
              </>
            ) : (
              'Send reset link'
            )}
          </Button>
        </Form>
      </CardContent>
      <CardFooter className='justify-center text-sm'>
        <Link
          href='/sign-in'
          className='text-primary font-medium hover:underline'
        >
          Back to sign in
        </Link>
      </CardFooter>
    </Card>
  )
}
