import { createFileRoute, Link, useNavigate } from '@tanstack/react-router'
import { useForm } from "react-hook-form";
import { API } from '@/api';
import { zodResolver } from '@hookform/resolvers/zod';
import { registerSchema } from '@/schema/users';
import type { RegisterUser } from '@/api/users';
import {useMutation} from "@tanstack/react-query"
import { Check, X, Eye,EyeClosed, Loader2 } from 'lucide-react';
import Toast from '@/components/Toast';
import { useState } from 'react';
import { useToast } from '@/utils/useToast';
import { useQueryClient } from '@tanstack/react-query'
export const Route = createFileRoute('/_auth/signup')({
  component: RouteComponent,
})

function RouteComponent() {

   const registerForm = useForm<RegisterUser>({
  resolver: zodResolver(registerSchema),
  mode: "onBlur",
   criteriaMode: "all", //// all of the criterias on the registerSchema need to be filled 
});

  const navigate = useNavigate()
  const [lookPw,setLookPw]=useState(false)
  const {showToast}=useToast()
const queryClient = useQueryClient()
  const mutationRegister =useMutation({
    mutationFn: async (user: RegisterUser) => {
      const response = await API.users.createUser(user)
      return response
    },
    onSuccess: async () => {
    showToast({
      kind: 'success',
      message: 'Account created successfully! Verify will begin shortly.',
    })

    await new Promise((resolve) => setTimeout(resolve, 2000))

    queryClient.removeQueries({
      queryKey: ['auth-session'],
    })

    await navigate({ to: '/verify-email' })
  },
    onError: (error) => {
       showToast({
         kind:'error',
        message: error instanceof Error ? error.message : String(error)
      })
      return
    },
  })

  const passwordValue = registerForm.watch('password') ?? '';

  const passwordChecks=[
    { label: '8+ characters', valid: passwordValue.length >= 8 },
    { label: 'Uppercase letter', valid: /[A-Z]/.test(passwordValue) },
    { label: 'Lowercase letter', valid: /[a-z]/.test(passwordValue) },
    { label: 'Number', valid: /\d/.test(passwordValue) },
    { label: 'Special symbol', valid: /[@$!%*?&]/.test(passwordValue) },
  ]

  return (
    <div className="flex items-center justify-center py-8 lg:py-0">
      <div className="w-full max-w-lg rounded-[2rem]  p-7  backdrop-blur-sm sm:p-10">
        <div className="mb-8">
          <p className="mb-3 text-sm font-medium uppercase tracking-[0.2em] text-primary">Sign up</p>
          <h1 className="text-3xl font-medium tracking-tight sm:text-4xl">Create your account.</h1>
          <p className="mt-3 text-copy-lighter">Start creating thoughtful digital experiences with Kanzo.</p>
        </div>

        <form 
        onSubmit={registerForm.handleSubmit((user)=>mutationRegister.mutate(user))}
        className="flex flex-col items-start gap-4">
          <div className="flex items-center gap-4">
            <div className="space-y-2">
               <label htmlFor="register-firstName" className="text-sm font-medium text-copy">First Name</label>
              <input 
              {...registerForm.register("firstName")}
              autoComplete='firstName'
              type='text' placeholder='e.g. Jane' className=" px-4 py-3 text-sm text-copy outline-none focus:outline-0 focus:border-b focus:border-primary-dark rounded-xl border-b border-border bg-foreground" />
             {registerForm.formState.errors.firstName && <p className="text-xs text-error">{registerForm.formState.errors.firstName.message}</p>}
            </div>
            <div className="space-y-2">
               <label htmlFor="register-LastName" className="text-sm font-medium text-copy">Last Name</label>
              <input 
              {...registerForm.register("lastName")}
              autoComplete='lastName'
              type='text' placeholder='e.g Smith' className="px-4 py-3 text-sm text-copy outline-none focus:outline-0 focus:border-b focus:border-primary-dark rounded-xl border-b border-border bg-foreground" />
             {registerForm.formState.errors.lastName && <p className="text-xs text-error">{registerForm.formState.errors.lastName.message}</p>}
            </div>
          </div>
          <div className="flex flex-col items-start gap-2 w-full">
               <label htmlFor="register-email" className="text-sm font-medium text-copy">Email</label>
              <input 
              {...registerForm.register("email")}
              autoComplete='email'
              type='text' placeholder='e.g jane@hotmail.com' className="px-4 w-full py-3 text-sm text-copy outline-none focus:outline-0 focus:border-b focus:border-primary-dark rounded-xl border-b border-border bg-foreground" />
            {registerForm.formState.errors.email && <p className="text-xs text-error">{registerForm.formState.errors.email.message}</p>}
          </div>
          <div className="flex flex-col items-start gap-2 w-full">
               <label htmlFor="register-password" className="text-sm font-medium text-copy">Password</label>
              <input 
              {...registerForm.register("password")}
              autoComplete='password'
              type={lookPw ? 'text':'password'} placeholder='Enter your password' className="relative px-4 w-full py-3 text-sm text-copy outline-none focus:outline-0 focus:border-b focus:border-primary-dark rounded-xl border-b border-border bg-foreground" />
              <button type='button' 
               aria-label={lookPw ? "Hide password" : "Show password"}
              className={`cursor-pointer absolute right-12 translate-y-10 ${lookPw ? 'text-primary-dark':'text-copy-lighter'}`}
               onClick={()=>setLookPw(prev => !prev)}>
                {lookPw ? <Eye size={18}/>:<EyeClosed size={18}/>}
                </button>
            <div className="grid grid-cols-2 mt-2 border border-border/30 justify-items-start p-3 rounded-2xl bg-foreground w-full">
            {passwordChecks.map((rule)=>(
              <p key={rule.label} className={rule.valid ? 'text-success':'text-error'}>
                <span className='mr-1 text-xs inline-flex gap-1.5 font-medium align-middle'>
                {rule.valid ? <Check size={14}/>:<X  size={14}/>}
                {rule.label}
                </span>
                
              </p>
            ))}
            </div>
          </div>
          <button disabled={mutationRegister.isPending} type='submit' className='px-4 py-3 rounded-2xl flex items-center justify-center text-center hover:bg-primary-dark transition-all duration-300 w-full bg-primary text-primary-content cursor-pointer'>
             {mutationRegister.isPending ? <Loader2 className="animate-spin" size={18} /> : "Sign Up"}
            </button>
        </form>

        <p className="mt-6 text-center text-sm text-copy-lighter">
          Already have an account?{' '}
          <Link to="/login" className="text-primary-dark underline">
            Log in
          </Link>
        </p>
      </div>
      <Toast/>
    </div>
  )
}
