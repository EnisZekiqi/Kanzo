import { createFileRoute, redirect, useNavigate } from '@tanstack/react-router'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { API } from '@/api'
import { AnimatePresence, motion } from 'motion/react'
import { useState } from 'react'
import { ArrowLeft, ArrowUpRight, Building2, Loader2, Users } from "lucide-react";
import type { RegisterUser } from '@/api/users'
import { useToast } from '@/utils/useToast'
import { registerSchema } from '@/schema/users'
import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import type { CreateCompany, joinCompany, RegisterCompany } from '@/api/company'
import { createCompanySchema } from '@/schema/company'
import PendingApprovalScreen from '@/components/PendingApprovalScreen'
import Toast from '@/components/Toast'

type CreateCompanySession = {
  stage: string
}

export const Route = createFileRoute('/create-company')({
  beforeLoad: async ({ context }) => {
  const session = await context.queryClient.ensureQueryData({
    queryKey: ['auth-session'],
    queryFn: API.auth.getSession,
    staleTime: 60_000,
  }) as CreateCompanySession

  if (session.stage !== 'company-onboarding' && session.stage !== 'join-pending') {
    throw redirect({ to: '/signup' })
  }
  return { session }
},
  component: RouteComponent,
})

function RouteComponent() {
  const { session } = Route.useRouteContext()
  const [choose, setChoose] = useState<'create' | 'join' | 'other'>('other')

  if (session.stage === 'join-pending') {
    return (
      <PendingApprovalScreen
        session={session}
        text="Your request to join this workspace is awaiting approval."
      />
    )
  }
  
  const text = {
    create:{title:'Create a Workspace',describe:'If you have a company create the company information and details'},
    join:{title:'Join a Workspace',describe:'Ask the Admin for the companies invite code,after that you need to wait for their approval to join'},
    other:{title:'Welcome to Kanzo',describe:'How would you like to get started?'}
  }

  const choosenItem = text[choose]

  return (
  <section
  style={{
    backgroundImage:
     'radial-gradient(ellipse at center, transparent 45%, var(--background) 100%), radial-gradient(circle, var(--border) 1px, transparent 1px)',
    backgroundSize: '100% 100%, 24px 24px',
     backgroundRepeat: 'no-repeat, repeat',
      }}
  className="flex min-h-screen w-full items-center justify-center p-6 md:p-8">
      <div className="w-full max-w-3xl space-y-8">
        <AnimatePresence mode="wait">
        <div className="flex items-center justify-between w-full">
          
          <motion.div
            key={choosenItem.title}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
            className="space-y-2"
          >
            <h1 className="text-3xl font-semibold tracking-tight text-copy md:text-4xl">
              {choosenItem.title}
            </h1>
            <p className="text-base text-copy-light text-balance">
              {choosenItem.describe}
            </p>
          </motion.div>
       
       {choose !== 'other' && 
        <motion.button
         key={choose}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
        onClick={()=>setChoose('other')} className='rounded-full flex items-center gap-2 cursor-pointer border border-copy/30 px-6 py-3 text-sm font-medium text-copy transition-colors hover:border-copy'>
        <ArrowLeft/> Back
        </motion.button>
       }
        </div> 
        </AnimatePresence>

        
       <div className="relative overflow-hidden">
      <AnimatePresence mode="popLayout" initial={false}>
        {choose === 'other' ? (
          <motion.div
            key="workspace-options"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="grid grid-cols-1 gap-5 md:grid-cols-2"
          >
            <CreateWork setChoose={setChoose} />
            <JoinWork setChoose={setChoose} />
          </motion.div>
        ) : (
          <motion.div
            key={choosenItem.title}
            initial={{ opacity: 0, scale: 0.96, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -8 }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
          >
            {choose === 'create' ? <CreateWorkForm /> : <JoinWorkForm />}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
      </div>
    </section>
  )
}

function CreateWorkForm() {

const {data:info,isLoading,error}=useQuery({
    queryKey:['create-company'],
    queryFn:()=>API.companyMe.getDetails(),
   
    retry:false
    
  })
  const recommendation = info?.companyRecommendation



  const navigate = useNavigate()
  const {showToast}=useToast()
 const queryClient = useQueryClient()
  const registerCompanyForm = useForm<CreateCompany>({
  resolver: zodResolver(createCompanySchema),
  mode: "onBlur",
   criteriaMode: "all", //// all of the criterias on the registerSchema need to be filled 
});
  
  const RegisterCompany =useMutation({
    mutationFn: async (company: CreateCompany) => {
      const response = await API.companyMe.createCompany(company)
      return response
    },
    onSuccess: async (response) => {
      await queryClient.invalidateQueries({
        queryKey: ['auth-session'],
      })
      showToast({
         kind:'success',
        message:'Company created successfully!'
      })
       navigate({to:'/dashboard'})
    },
    onError: (error) => {
      console.error("API Error:", error)
      return
    },
  })

    if (isLoading) {
    return 'Loading..'
  }

  if (error) {
  console.error('Company onboarding query failed:', error)

  return (
    <p className="text-error">
      {error instanceof Error ? error.message : 'Unknown error'}
    </p>
  )
}

  return (
    <>
    <form 
        onSubmit={registerCompanyForm.handleSubmit((company)=>RegisterCompany.mutate(company))}
        className="flex flex-col items-start gap-4">
          {recommendation?.shouldSuggestCompany && recommendation?.suggestedCompanyName && 
          <h4 className='text-copy-lighter text-base mb-4'>Suggested Company name <strong className='text-primary'>{recommendation?.suggestedCompanyName}</strong></h4>
          }
          <div className="flex items-center gap-4 w-full">
            <div className="flex flex-col items-start gap-2 w-full">
               <label htmlFor="Name" className="text-sm font-medium text-copy">Company Name</label>
              <input 
              {...registerCompanyForm.register("name")}
              autoComplete='name'
              type='text' placeholder='e.g. Jane' className=" px-4 py-3 w-full text-sm text-copy outline-none focus:outline-0 focus:border-b focus:border-primary-dark rounded-xl border-b border-border bg-foreground" />
             {registerCompanyForm.formState.errors.name && <p className="text-xs text-error">{registerCompanyForm.formState.errors.name.message}</p>}
            </div>
            <div className="flex flex-col items-start gap-2 w-full">
               <label htmlFor="slug" className="text-sm font-medium text-copy">Company Slug</label>
              <input 
              {...registerCompanyForm.register("slug")}
              autoComplete='slug'
              type='text' placeholder='e.g Smith' className="px-4 py-3 w-full text-sm text-copy outline-none focus:outline-0 focus:border-b focus:border-primary-dark rounded-xl border-b border-border bg-foreground" />
             {registerCompanyForm.formState.errors.slug && <p className="text-xs text-error">{registerCompanyForm.formState.errors.slug.message}</p>}
            </div>
          </div>
          <div className="flex flex-col items-start gap-2 w-full">
               <label htmlFor="domain" className="text-sm font-medium text-copy">Domain <strong className='text-copy-lighter text-sm font-light'>(Important)</strong></label>
              <input 
              {...registerCompanyForm.register("domain")}
              autoComplete='email'
              type='text' placeholder='e.g sunrise.com' className="px-4 w-full py-3 text-sm text-copy outline-none focus:outline-0 focus:border-b focus:border-primary-dark rounded-xl border-b border-border bg-foreground" />
            {registerCompanyForm.formState.errors.domain && <p className="text-xs text-error">{registerCompanyForm.formState.errors.domain.message}</p>}
          </div>
          <div className="flex flex-col items-start gap-2 w-full">
               <label htmlFor="description" className="text-sm font-medium text-copy">Description <strong className='text-copy-lighter text-sm font-light'>(Optional)</strong></label>
              <textarea
              rows={2} 
              {...registerCompanyForm.register("description")}
              autoComplete='password'
              placeholder='e.g This Company has ...' className=" px-4 w-full py-3 text-sm text-copy outline-none focus:outline-0 focus:border-b focus:border-primary-dark rounded-xl border-b border-border bg-foreground" />

          </div>
          <div className="flex flex-col items-start gap-2 w-full">
               <label htmlFor="logo-url" className="text-sm font-medium text-copy">Logo Url <strong className='text-copy-lighter text-sm font-light'>(Optional)</strong></label>
              <input 
              {...registerCompanyForm.register("logoUrl")}
              autoComplete='password'
              type='text' placeholder='https://..' className=" px-4 w-full py-3 text-sm text-copy outline-none focus:outline-0 focus:border-b focus:border-primary-dark rounded-xl border-b border-border bg-foreground" />
          {registerCompanyForm.formState.errors.logoUrl && <p className="text-xs text-error">{registerCompanyForm.formState.errors.logoUrl.message}</p>}
          </div>
          <button disabled={RegisterCompany.isPending} type='submit' className='px-4 py-3 rounded-2xl text-center hover:bg-primary-dark transition-all duration-300 w-full bg-primary text-primary-content cursor-pointer'>
             {RegisterCompany.isPending ? <Loader2 className="animate-spin" size={18} /> : "Create Company"}
            </button>
        </form>
    </>
  )
}
function JoinWorkForm() {
  const [invitation, setInvitation] = useState('')
  const {showToast}=useToast()
  const queryClient = useQueryClient()

  async function submitInvitation(payload: joinCompany) {
  try {
    const result = await API.companyMe.joinCompany(payload)

    if (result.error) {
      showToast({
        kind: 'error',
        message: result.error,
      })
      return
    }

    await queryClient.invalidateQueries({
      queryKey: ['invitation-link'],
    })

    window.location.reload()
  } catch (error) {
    showToast({
      kind: 'error',
      message: error instanceof Error
        ? error.message
        : 'Unable to submit invitation request.',
    })
  }
}
  return (
    <form onSubmit={(event) => { event.preventDefault(); void submitInvitation({ tokenHash: invitation }) }} className=''>
      <div className="space-y-1.5 ">
      <label className="text-xs font-medium text-copy-lighter">
        Invitation Link
      </label>
      <div className="flex items-center justify-between gap-2 rounded-xl border border-border bg-background px-3 py-2">
        <input type='text' value={invitation} onChange={(event) => setInvitation(event.target.value)} className="truncate w-full focus:outline-0 font-mono text-sm text-copy"/>

        <button
          type="submit"
          className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-lg bg-primary px-2.5 py-1.5 text-xs font-medium text-primary-content transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
        >
          Submit
        </button>
      </div>
    </div>
    <Toast/>
    </form>
  )
}

 function CreateWork({setChoose}:any) {
      return (
      <button onClick={()=>setChoose('create')} type="button" className="group cursor-pointer relative flex flex-col items-start justify-between gap-6 rounded-2xl border border-border bg-foreground/60 p-6 text-left transition-all duration-300  hover:border-primary/50 hover:bg-foreground hover:shadow-lg hover:shadow-primary/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary">
            <div className="flex w-full items-center justify-between">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/15 text-primary ring-1 ring-primary/25 transition-colors duration-300 group-hover:bg-primary group-hover:text-primary-content">
                <Building2 size={20} />
              </div>

              <div className="flex h-8 w-8 items-center justify-center rounded-full text-copy-light transition-all duration-300 group-hover:bg-primary/10 group-hover:text-primary">
                <ArrowUpRight size={18} className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </div>
            </div>

            <div className="space-y-1.5">
              <h2 className="text-xl font-medium tracking-tight text-copy">
                Create Workspace
              </h2>
              <p className="text-sm leading-relaxed text-copy-lighter">
                Set up a new workspace for your company and become its owner.
              </p>
            </div>
          </button>
          );  
}
  
function JoinWork({setChoose}:any) {
      return (
      <button onClick={()=>setChoose('join')} type="button" className="group cursor-pointer relative flex flex-col items-start justify-between gap-6 rounded-2xl border border-border bg-foreground/60 p-6 text-left transition-all duration-300  hover:border-primary/50 hover:bg-foreground hover:shadow-lg hover:shadow-primary/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary">
            <div className="flex w-full items-center justify-between">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/15 text-primary ring-1 ring-primary/25 transition-colors duration-300 group-hover:bg-primary group-hover:text-primary-content">
                <Users size={20} />
              </div>

              <div className="flex h-8 w-8 items-center justify-center rounded-full text-copy-light transition-all duration-300 group-hover:bg-primary/10 group-hover:text-primary">
                <ArrowUpRight size={18} className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </div>
            </div>

            <div className="space-y-1.5">
              <h2 className="text-xl font-medium tracking-tight text-copy">
                Join an existing workspace
              </h2>
              <p className="text-sm leading-relaxed text-copy-lighter">
                Search for your company or join using an invitation link.
              </p>
            </div>
       </button>);
}
  
