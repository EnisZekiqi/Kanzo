import { createFileRoute, redirect, useNavigate } from '@tanstack/react-router'
import { API } from '@/api'
import { Controller, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { verifySchema } from '@/schema/users';
import type { verifyUser } from '@/api/users';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useRef } from 'react';
import { Loader2 } from 'lucide-react';
import type { QueryClient } from '@tanstack/react-query';

export const Route = createFileRoute('/verify-email')({
  beforeLoad: async ({ context }) => {
  const session = await context.queryClient.ensureQueryData({
    queryKey: ['auth-session'],
    queryFn: API.auth.getSession,
    staleTime: 60_000,
  })
  
  if (session?.stage !== 'verify-email') {
    throw redirect({ to: '/signup' })
  }
},
  component: RouteComponent,
})

function RouteComponent() {

    const navigate = useNavigate()
   const queryClient = useQueryClient()
    const verifyForm = useForm<verifyUser>({
      resolver: zodResolver(verifySchema),
      mode: "onBlur",
       criteriaMode: "all", 
       defaultValues: { code: '' },
    });
    const mutationVerify = useMutation({
        mutationFn:async (user:verifyUser) => {
            return API.users.verifyUser(user)
        },
        onSuccess: async () => {
        queryClient.removeQueries({
          queryKey: ['auth-session'],
        })

        await navigate({
          to: '/create-company',
        })
      },
        onError: (error) => console.error("API Error:", error),
    })

    const codeInputRefs = useRef<Array<HTMLInputElement | null>>([])

  return (
    <section
    style={{
          backgroundImage:
            'radial-gradient(ellipse at center, transparent 45%, var(--background) 100%), radial-gradient(circle, var(--border) 1px, transparent 1px)',
          backgroundSize: '100% 100%, 24px 24px',
          backgroundRepeat: 'no-repeat, repeat',
        }}
    className='flex flex-col h-screen items-center justify-center '>
    <div className="verify p-4 rounded-2xl border border-border bg-foreground flex flex-col gap-4 items-center justify-center">
        <h1 className='text-4xl font-medium text-copy '>Verify Email</h1>
        <p className='text-copy-lighter text-sm'>We have sent a code in the email you want to sign up,write the code here to continue</p>
        <form
          onSubmit={verifyForm.handleSubmit((user) => mutationVerify.mutate(user))}
          className='flex flex-col items-center gap-5'
        >
          <Controller
            name='code'
            control={verifyForm.control}
            render={({ field, fieldState }) => (
              <div className='flex flex-col items-center gap-2'>
                <div className='flex gap-2' onPaste={(event) => {
                  event.preventDefault()
                  const pastedCode = event.clipboardData
                    .getData('text')
                    .replace(/[^a-zA-Z0-9]/g, '')
                    .slice(0, 6)

                  if (!pastedCode) return

                  field.onChange(pastedCode)
                  codeInputRefs.current[Math.min(pastedCode.length, 6) - 1]?.focus()
                }}>
                  {Array.from({ length: 6 }, (_, index) => (
                    <input
                      key={index}
                      ref={(element) => {
                        codeInputRefs.current[index] = element
                      }}
                      value={field.value?.[index] ?? ''}
                      onChange={(event) => {
                        const character = event.target.value
                          .replace(/[^a-zA-Z0-9]/g, '')
                          .slice(-1)
                        const code = (field.value ?? '').padEnd(6, ' ').split('')
                        code[index] = character
                        field.onChange(code.join('').trimEnd())

                        if (character && index < 5) {
                          codeInputRefs.current[index + 1]?.focus()
                        }
                      }}
                      onKeyDown={(event) => {
                        if (event.key === 'Backspace' && !field.value?.[index] && index > 0) {
                          codeInputRefs.current[index - 1]?.focus()
                        }
                      }}
                      onBlur={field.onBlur}
                      maxLength={1}
                      inputMode='text'
                      autoComplete={index === 0 ? 'one-time-code' : 'off'}
                      aria-label={`Verification character ${index + 1}`}
                      className='h-14 w-12 rounded-xl border border-border bg-background text-center text-xl font-medium text-copy outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20'
                    />
                  ))}
                </div>
                {fieldState.error && (
                  <p className='text-xs text-error'>{fieldState.error.message}</p>
                )}
              </div>
            )}
          />
          <button
            disabled={mutationVerify.isPending}
            type='submit'
            className='flex w-full cursor-pointer items-center justify-center rounded-2xl bg-primary px-4 py-3 text-center text-primary-content transition-all duration-300 hover:bg-primary-dark disabled:cursor-not-allowed disabled:opacity-60'
          >
            {mutationVerify.isPending ? <Loader2 className='animate-spin' size={18} /> : 'Verify Email'}
          </button>
        </form>
    </div>
  </section>
  )
}
