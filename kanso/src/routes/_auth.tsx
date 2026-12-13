import { API } from '@/api'
import { createFileRoute, Link, Outlet,redirect,useMatchRoute  } from '@tanstack/react-router'
import { ArrowDown } from 'lucide-react'

export const Route = createFileRoute('/_auth')({
  beforeLoad: async ({ context }) => {
      const session = await context.queryClient.ensureQueryData({
        queryKey: ['auth-session'],
        queryFn: API.auth.getSession,
        
      })
    
      switch (session.stage) {
      case 'dashboard':
        throw redirect({ to: '/dashboard' })

      case 'verify-email':
        throw redirect({ to: '/verify-email' })

      case 'company-onboarding':
        throw redirect({ to: '/create-company' })
    }
      return {session}
    },
  component: RouteComponent,
})

function RouteComponent() {

     const matchRoute = useMatchRoute()
  const isLogin = Boolean(matchRoute({ to: '/login' }))

   return (
    <section className="grid min-h-svh w-full grid-cols-1 gap-8 px-5 py-5 text-copy sm:px-8 lg:mx-auto lg:max-w-[1440px] lg:grid-cols-[minmax(0,1.1fr)_minmax(360px,0.9fr)] lg:items-center lg:gap-16 lg:px-12 lg:py-12">
     <div className="flex md:hidden items-center justify-between gap-4">
         <div className="flex items-center gap-2">
            <svg viewBox="0 0 24 24" className="w-8 h-8 fill-copy" xmlns="http://www.w3.org/2000/svg" fill="#000000"><g id="SVGRepo_bgCarrier" stroke-width="0"></g><g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round"></g><g id="SVGRepo_iconCarrier"> <title>atlassian_jira</title> <rect width="24" height="24" fill="none"></rect> <path d="M11.53,2a4.37,4.37,0,0,0,4.35,4.35h1.78v1.7A4.35,4.35,0,0,0,22,12.4V2.84A.85.85,0,0,0,21.16,2H11.53M6.77,6.8a4.36,4.36,0,0,0,4.34,4.34h1.8v1.72a4.36,4.36,0,0,0,4.34,4.34V7.63a.84.84,0,0,0-.83-.83H6.77M2,11.6a4.34,4.34,0,0,0,4.35,4.34H8.13v1.72A4.36,4.36,0,0,0,12.47,22V12.43a.85.85,0,0,0-.84-.84H2Z"></path> </g></svg>
            <h3 className="text-copy font-medium text-2xl">Kanzo</h3>
        </div>
          <Link
            to="/"
            className="group flex items-center gap-2 rounded-full border border-border bg-foreground/80 px-4 py-2 text-sm text-copy-light transition-colors hover:border-copy-lighter hover:text-copy"
          >
            Back to website
            <ArrowDown size={17} className="-rotate-45 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </Link>
        </div>
      
        <div
        style={{
          backgroundImage:
            'radial-gradient(ellipse at center, transparent 45%, var(--background) 100%), radial-gradient(circle, var(--border) 1px, transparent 1px)',
          backgroundSize: '100% 100%, 24px 24px',
          backgroundRepeat: 'no-repeat, repeat',
        }}
        className="relative hidden min-h-[520px] flex-col overflow-hidden rounded-[2rem] border border-border/70 bg-foreground/30 p-6 shadow-2xl shadow-foreground/20 md:flex sm:p-8 lg:h-[clamp(520px,calc(100svh-6rem),760px)] lg:min-h-0"
      >
        <div className="flex items-center justify-between gap-4">
          <h3 className="text-2xl font-medium tracking-tight">Kanzo</h3>
          <Link
            to="/"
            className="group flex items-center gap-2 rounded-full border border-border bg-foreground/80 px-4 py-2 text-sm text-copy-light transition-colors hover:border-copy-lighter hover:text-copy"
          >
            Back to website
            <ArrowDown size={17} className="-rotate-45 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </Link>
        </div>

        <div className="flex flex-1 items-center justify-center">
          <img src="/3dLogo.png" className="w-44 drop-shadow-2xl sm:w-56 drop-shadow-copy/30" alt="Kanzo logo" />
        </div>

        <div className="relative z-10 max-w-sm">
          <p className="mb-2 text-sm uppercase tracking-[0.25em] text-copy-lighter">{isLogin ? 'Welcome Back':'Let`s Work Together'}</p>
          <p className="text-lg leading-relaxed text-copy-light text-balance">A calmer workspace for thoughtful digital experiences.</p>
        </div>
      </div>
      
      <Outlet />
      
    </section>
        
)
}
