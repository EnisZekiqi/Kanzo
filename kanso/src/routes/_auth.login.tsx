import { API } from '@/api'
import type { loginUser, RegisterUser } from '@/api/users'
import Toast from '@/components/Toast'
import { loginSchema, registerSchema } from '@/schema/users'
import { useToast } from '@/utils/useToast'
import { zodResolver } from '@hookform/resolvers/zod'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { createFileRoute, Link, useNavigate } from '@tanstack/react-router'
import { Eye, EyeClosed, Loader2 } from 'lucide-react'
import { useState } from 'react'
import { useForm } from 'react-hook-form'

export const Route = createFileRoute('/_auth/login')({
  component: RouteComponent,
})

function RouteComponent() {

  const loginForm = useForm<loginUser>({
  resolver: zodResolver(loginSchema),
  mode: "onBlur",
   criteriaMode: "all", //// all of the criterias on the registerSchema need to be filled 
});

const navigate = useNavigate()
  const queryClient = useQueryClient()
  const [lookPw,setLookPw]=useState(false)
  const {showToast}=useToast()

  const mutationLogin = useMutation({
    mutationFn: API.users.logInUser,

    onSuccess: async (response) => {
      await queryClient.invalidateQueries({
        queryKey: ['auth-session'],
      })
      window.location.reload()
      switch (response.next) {
        case 'verify-email':
          await navigate({ to: '/verify-email' })
          break
        case 'company-onboarding':
          await navigate({ to: '/create-company' })
          break
        case 'dashboard':
          await navigate({ to: '/dashboard' })
          break
        default:
          await navigate({ to: '/login' })
      }
    },
    onError: () => {
      showToast({
        kind:'error',
        message:'Login was unsuccessful , try again'
      })
    }
  })

  return (
    <div className="flex items-center justify-center py-8 lg:py-0">
      <div className="w-full max-w-lg rounded-[2rem]  p-7  sm:p-10">
        <div className="mb-8">
          <p className="mb-3 text-sm font-medium uppercase tracking-[0.2em] text-primary">Log in</p>
          <h1 className="text-3xl font-medium tracking-tight sm:text-4xl">Welcome back.</h1>
          <p className="mt-3 text-copy-lighter">Enter your details to continue to your workspace.</p>
        </div>

        <form 
        onSubmit={loginForm.handleSubmit((login)=>mutationLogin.mutate(login))}
        className="flex flex-col items-start gap-4">
          <div className="flex flex-col items-start gap-2 w-full">
               <label htmlFor="register-email" className="text-sm font-medium text-copy">Email</label>
              <input 
              {...loginForm.register("email")}
              autoComplete='email'
              type='text' placeholder='e.g jane@hotmail.com' className="px-4 w-full py-3 text-sm text-copy outline-none focus:outline-0 focus:border-b focus:border-primary-dark rounded-xl border-b border-border bg-foreground" />
            {loginForm.formState.errors.email && <p className="text-xs text-error">{loginForm.formState.errors.email.message}</p>}
          </div>
          <div className="flex flex-col items-start gap-2 w-full">
               <label htmlFor="register-password" className="text-sm font-medium text-copy">Password</label>
              <input 
              {...loginForm.register("password")}
              autoComplete='password'
              type={lookPw ? 'text':'password'} placeholder='Enter your password' className="relative px-4 w-full py-3 text-sm text-copy outline-none focus:outline-0 focus:border-b focus:border-primary-dark rounded-xl border-b border-border bg-foreground" />
              <button type='button' 
               aria-label={lookPw ? "Hide password" : "Show password"}
              className={`cursor-pointer absolute right-[13.5%] translate-y-10 ${lookPw ? 'text-primary-dark':'text-copy-lighter'}`}
               onClick={()=>setLookPw(prev => !prev)}>
                {lookPw ? <Eye size={18}/>:<EyeClosed size={18}/>}
                </button>
          </div>
          <button disabled={mutationLogin.isPending} type='submit' className='px-4 py-3 rounded-2xl text-center flex items-center justify-center hover:bg-primary-dark transition-all duration-300 w-full bg-primary text-primary-content cursor-pointer'>
             {mutationLogin.isPending ? <Loader2 className="animate-spin" size={18} /> : "Log In"}
            </button>
        </form>

        <p className="mt-6 text-center text-sm text-copy-lighter">
          New to the platform?{' '}
          <Link to="/signup" className="text-primary-dark underline">
            Sign up
          </Link>
        </p>
      </div>
      <Toast/>
    </div>
  )
}
