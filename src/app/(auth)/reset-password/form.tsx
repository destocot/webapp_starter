'use client'

import { Field, Form, useForm } from '@formisch/react'
import * as v from 'valibot'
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
import { resetPassword } from '@/lib/auth-client'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { Loader2Icon, TicketIcon } from 'lucide-react'
import { toast } from 'sonner'

const ResetPasswordSchema = v.pipe(
  v.object({
    password: v.pipe(
      v.string(),
      v.nonEmpty('Required'),
      v.minLength(6, 'At least 6 characters'),
    ),
    confirmPassword: v.pipe(v.string(), v.nonEmpty('Required')),
  }),
  v.forward(
    v.partialCheck(
      [['password'], ['confirmPassword']],
      (input) => input.password === input.confirmPassword,
      'Passwords do not match',
    ),
    ['confirmPassword'],
  ),
)

interface ResetPasswordFormProps {
  token: string
}

export function ResetPasswordForm({ token }: ResetPasswordFormProps) {
  const router = useRouter()
  const form = useForm({
    schema: ResetPasswordSchema,
    initialInput: { password: '', confirmPassword: '' },
  })

  const handleSubmit = async (
    output: v.InferOutput<typeof ResetPasswordSchema>,
  ) => {
    const result = await resetPassword({
      newPassword: output.password,
      token,
    })

    if (result.error) {
      toast.error(result.error.message ?? 'Could not reset password')
      return
    }

    toast.success('Password updated — sign in with it')
    router.push('/sign-in')
  }

  return (
    <Card className='w-full max-w-sm'>
      <CardHeader className='text-center'>
        <div className='bg-primary text-primary-foreground mx-auto mb-2 flex h-10 w-10 items-center justify-center rounded-full'>
          <TicketIcon className='h-5 w-5' />
        </div>
        <CardTitle>Set a new password</CardTitle>
        <CardDescription>This signs you out everywhere else</CardDescription>
      </CardHeader>
      <CardContent>
        <Form of={form} onSubmit={handleSubmit} className='space-y-4'>
          <Field of={form} path={['password']}>
            {(field) => (
              <div className='space-y-1.5'>
                <Label htmlFor='password'>New password</Label>
                <Input
                  {...field.props}
                  id='password'
                  value={field.input}
                  type='password'
                  autoComplete='new-password'
                />
                {field.errors && (
                  <p className='text-destructive text-xs'>{field.errors[0]}</p>
                )}
              </div>
            )}
          </Field>

          <Field of={form} path={['confirmPassword']}>
            {(field) => (
              <div className='space-y-1.5'>
                <Label htmlFor='confirmPassword'>Confirm password</Label>
                <Input
                  {...field.props}
                  id='confirmPassword'
                  value={field.input}
                  type='password'
                  autoComplete='new-password'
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
                Updating…
              </>
            ) : (
              'Reset password'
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
