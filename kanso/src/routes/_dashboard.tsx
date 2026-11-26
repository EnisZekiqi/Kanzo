import { API } from '@/api'
import { useQueryClient } from '@tanstack/react-query'
import { createFileRoute, Link, MatchRoute, Outlet, redirect, useMatchRoute, useNavigate, useParams } from '@tanstack/react-router'
import { BuildingComplex, FolderGit2, LayoutGrid, Link2, ListTodo, LogOut, Settings, Users } from 'lucide-react'
import { useState } from 'react'
export const Route = createFileRoute('/_dashboard')({

   beforeLoad: async ({ context }) => {
    const session = await context.queryClient.ensureQueryData({
      queryKey: ['auth-session'],
      queryFn: API.auth.getSession,
      
    })
  
    if (session.stage !== 'dashboard') {
      throw redirect({ to: '/login' })
    }
    return {session}
  },
  component: RouteComponent,
})

function RouteComponent() {
  const { session } = Route.useRouteContext()

   const matchRoute = useMatchRoute()
  const navigate = useNavigate()
 const queryClient = useQueryClient()
 
  async function logOut() {
    await API.users.logOutUser()
     queryClient.removeQueries({
    queryKey: ['auth-session'],
  })
    navigate({to:'/'})
  }

  const navigationAdminItems = [
    { id: 1, title: 'Dashboard', icon: <LayoutGrid size={20}/>, url: '/dashboard' },
    { id: 2, title: 'Projects', icon: <FolderGit2 size={20}/>, url: '/projects' },
    { id: 3, title: 'Team', icon: <Users size={20}/>, url: '/team' },
    { id: 4, title: 'Tasks', icon: <ListTodo size={20}/>, url: '/projects-tasks' },
    { id: 5, title: 'Invitation Link', icon: <Link2 size={20}/>, url: '/invitation-link' },
    { id: 6, title: 'Settings', icon: <Settings size={20}/>, url: '/settings' },
  ]
  const navigationMemberItems =[
    { id: 1, title: 'Dashboard', icon: <LayoutGrid size={20}/>, url: '/dashboard' },
    { id: 2, title: 'Projects', icon: <FolderGit2 size={20}/>, url: '/projects' },
    { id: 3, title: 'Team', icon: <Users size={20}/>, url: '/team' },
    { id: 4, title: 'Tasks', icon: <ListTodo size={20}/>, url: '/projects-tasks' },
    { id: 6, title: 'Settings', icon: <Settings size={20}/>, url: '/settings' }
  ]
  

  return (
    <section className='flex h-full bg-background'>
      <aside className="z-20 hidden w-56 shrink-0 flex-col border-r border-border bg-foreground md:sticky md:top-0 md:flex md:h-screen">
        <div className="flex items-center gap-3 border-b border-border px-3 py-2.5">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-primary-dark p-1">
            <img
              src={session.membership.logoUrl}
              alt={session.membership.companyName}
              className="h-8 w-8 rounded-xl object-cover"
            />
          </span>
          <div className="flex min-w-0 flex-col gap-1 items-start">
            <h3 className="w-full truncate text-sm font-medium leading-tight text-copy">
              {session.membership.companyName}
            </h3>
            <span className="w-full truncate text-xs leading-tight text-copy-lighter">
              {session.membership.role}
            </span>
          </div>
        </div>

      <div className="flex flex-col justify-between h-full">
        <nav aria-label="Sidebar navigation" className="flex flex-col gap-1 p-2">
        {session.membership.role === 'OWNER' ? 
         navigationAdminItems.map((item) => {
          const isActive = Boolean(matchRoute({ to: item.url }))
          return(
            <Link
            to={item.url}
            key={item.id}
            className={`group flex w-full items-center gap-2.5 ${isActive ? 'text-copy bg-background' : 'text-copy-lighter'} rounded-xl px-2.5 py-2 text-sm font-medium  transition-colors duration-200 hover:bg-background/70 hover:text-copy/80 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary`}
          >
            <span className={`shrink-0 text-copy-lighter ${isActive && 'text-primary'} transition-colors duration-200 group-hover:text-primary`}>
              {item.icon}
            </span>
            <span className="truncate">{item.title}</span>
          </Link>
          )
        }) 
        :
        navigationMemberItems.map((item) => (
          <Link
            to={item.url}
            key={item.id}
            className="group flex w-full items-center gap-2.5 rounded-xl px-2.5 py-2 text-sm font-medium text-copy-lighter transition-colors duration-200 hover:bg-background hover:text-copy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <span className="shrink-0 text-copy-lighter transition-colors duration-200 group-hover:text-primary">
              {item.icon}
            </span>
            <span className="truncate">{item.title}</span>
          </Link>
        )) 
      }
      </nav>
      <button onClick={logOut} className='flex items-center gap-2 px-4 py-2 text-sm font-medium text-copy-lighter hover:text-error-content cursor-pointer transition-all duration-300 hover:bg-error/70'><LogOut size={18}/>Log Out</button>
      </div>
    </aside>
     <main className='flex-1 min-h-0 scrollbar-thumb-background scrollbar-track-background overflow-y-auto bg-background px-4 pt-16 md:pt-6 md:px-6'>
       <Outlet />
     </main>
    </section>
  )
}
