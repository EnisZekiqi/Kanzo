import { API } from '@/api'
import { useQuery } from '@tanstack/react-query'
import { createFileRoute, useNavigate } from '@tanstack/react-router'
import { ArrowLeft, ArrowRight, Check, Crown, Dot, Ellipsis, Search } from 'lucide-react'
import { useState } from 'react'
import { motion } from 'motion/react'
import { ErrorState } from '@/utils/ErrorWrapper'
import Toast from '@/components/Toast'
import { useToast } from '@/utils/useToast'
export const Route = createFileRoute('/_dashboard/team')({
  validateSearch: (search: Record<string, unknown>) => ({
    search_query: typeof search.search_query === 'string'
      ? search.search_query
      : '',
  }),
  component: RouteComponent,
})

function RouteComponent() {
 const { session } = Route.useRouteContext()
 const role = session.membership.role

  const menageRoles = role === 'OWNER' 
  const isMember = role === 'MEMBER'
  const { search_query } = Route.useSearch()
const navigate = useNavigate({ from: Route.fullPath })

  const [open,setOpen]=useState('')
  const [roleOverrides, setRoleOverrides] = useState<Record<string, 'MEMBER' | 'ADMIN' | ''>>({})
  const [roleDrafts, setRoleDrafts] = useState<Record<string, 'MEMBER' | 'ADMIN'>>({})
  const [activePage,setActivePage]=useState(1)
  const [search,setSearch]=useState(search_query)
  const {showToast}=useToast()

  const {data,isLoading,error,refetch,isRefetching}=useQuery({
    queryKey:['team-members',activePage,search_query],
    queryFn: () => API.team.getTeam({ page: activePage, limit: 10, search: search_query })
  })

  async function changeRoles(memberId: string, nextRole: 'MEMBER' | 'ADMIN') {
    await API.team.changeRole(memberId, nextRole)
  }
  
function searchTeam() {
  navigate({
    search: (previous:any) => ({
      ...previous,
      search_query: search,
    }),
  })
}

  const team = data?.team
  const pagination = data?.pagination

  if (isLoading) {
    return 'Loading...'
  }
 if (error) {
    return (
      <ErrorState
      variant="page"
      title="Failed to load the team"
      message="There was a problem connection to the server.Retry to check again"
      onRetry={refetch}
      error={error}
      isRetrying={isRefetching}
    />
    )
  }

  return (
    <motion.section
    initial={{ opacity: 0, y: 12 }}
    animate={{ opacity: 1, y: 0 }}
     transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
    className='flex h-full flex-col gap-8 overflow-y-auto pb-24 md:pb-8'>
      <div className="space-y-2">
        <h1 className="text-4xl font-semibold tracking-tight text-copy">
          Team
        </h1>

       {menageRoles ? 
       <p className="max-w-xl text-sm leading-relaxed text-copy-light">
         Menage members & admin , give new roles to members and menage their work and collaboration 
        </p>:
         <p className="max-w-xl text-sm leading-relaxed text-balance text-copy-light">
          Check the members , admins & owner , collaborate with them and see new upcoming members that will join.
        </p> 
      }
      </div>
      <div className="flex flex-col md:flex-row items-start md:items-center  gap-4 md:gap-0 justify-between w-full">
        <p className='text-copy-lighter text-sm text-start '>Total Members : <strong className='text-copy'>{team?.length}</strong></p>
      <div className="flex flex-col md:flex-row items-center gap-4 md:gap-2 w-full md:w-fit">
        <input type="text" value={search} onChange={(e)=>setSearch(e.target.value)} placeholder='Search members' className='w-full bg-transparent py-2.5 px-3 text-sm rounded-2xl text-copy border border-border outline-none placeholder:text-copy-light sm:w-60' />
        <button onClick={searchTeam} className='flex items-center justify-center gap-1 bg-copy rounded-full w-full md:w-fit text-background px-3 py-2.5 text-sm font-medium'><Search/>Search</button>
      </div>
      </div>
      <div className="flex flex-col items-center justify-center gap-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 w-full">
        {team?.map((members) => {
          const memberRole = roleOverrides[members.memberId] ?? members.role
          const selectedRole = roleDrafts[members.memberId] ?? memberRole

          return (
          <div
            key={members.email}
            className={`group relative flex flex-col gap-5 rounded-2xl border  bg-foreground p-5 transition-all duration-200 ${session.userId === members.memberId ? 'border-primary/40':'border-border'}  hover:shadow-md`}
          >
            <div className="flex w-full items-center justify-between gap-3">
              <div className="flex min-w-0 items-center gap-3">
                <span className="flex size-11 shrink-0 items-center justify-center rounded-full border border-primary/20 bg-primary/10 text-sm font-semibold text-primary">
                  {members.firstName.trim().charAt(0)}
                  {members.lastName.trim().charAt(0)}
                </span>
                <div className="min-w-0 space-y-1">
                  <div className="truncate text-sm font-semibold text-copy">
                    {members.firstName} {members.lastName}
                  </div>
                  <p className="truncate text-sm text-copy-light">{members.email}</p>
                </div>
              </div>
              <span className="shrink-0 rounded-full bg-success/10 px-2.5 py-1 text-xs font-medium text-success">
                {members.status}
              </span>
            </div>
            <div className="flex w-full items-end justify-between border-t border-border pt-4">
              <div className="flex gap-8">
                <div className="space-y-1">
                  <span className="text-[10px] font-semibold uppercase tracking-wider text-copy-lighter">Role</span>
                  <p className="text-sm font-medium text-copy flex items-center gap-1">{members.role === 'OWNER' && <Crown size={16} className='text-warning'/>}{memberRole}</p>
                </div>
                <div className="space-y-1">
                  <span className="text-[10px] font-semibold uppercase tracking-wider text-copy-lighter">Joined</span>
                  <p className="text-sm text-copy">{new Date(members.joinedAt).toLocaleDateString()}</p>
                </div>
              </div>
              {menageRoles && members.role !== 'OWNER' && (
                <button
                onClick={()=>setOpen(open === members.memberId ? '' : members.memberId)}
                  aria-label={`More options for ${members.firstName} ${members.lastName}`}
                  className="rounded-full cursor-pointer p-2 text-copy-light transition-colors hover:bg-background hover:text-copy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                  <Ellipsis className="size-5" />
                </button>
              )}
            </div>
            {open === members.memberId &&
            <motion.div 
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="absolute bottom-0 right-0 z-10 flex min-w-48 origin-bottom-right animate-in fade-in zoom-in-95 flex-col gap-2 rounded-2xl border border-border bg-background p-4 shadow-lg duration-150">
              <p className="text-xs font-semibold uppercase tracking-wider text-copy-lighter">Change role</p>
              {(['MEMBER', 'ADMIN'] as const).map((nextRole) => (
                <button
                  key={nextRole}
                  type="button"
                  aria-pressed={selectedRole === nextRole}
                  onClick={() => {
                    setRoleDrafts((current) => ({ ...current, [members.memberId]: nextRole }))
                  }}
                  className={`rounded-lg px-3 py-2 cursor-pointer text-left flex items-center justify-between text-sm transition-colors hover:bg-foreground ${selectedRole === nextRole ? 'font-semibold text-primary' : 'text-copy'}`}
                >
                  {nextRole === 'ADMIN' ? 'Admin' : 'Member'}
                  {selectedRole === nextRole ? <Check size={16}/> : ''}
                </button>
              ))}
              <button
                type="button"
                onClick={async () => {
                  setRoleOverrides((current) => ({
                    ...current,
                    [members.memberId]: selectedRole as 'MEMBER' | 'ADMIN',
                  }))
                  await changeRoles(members.memberId, selectedRole as 'MEMBER' | 'ADMIN')
                  setOpen('')
                  showToast({
                    kind:'success',
                    message:`${members.firstName}'s role changed successfully`
                  })
                }}
                className="mt-1 rounded-lg bg-copy px-3 py-2 text-sm font-semibold text-background transition-colors hover:bg-copy/80 cursor-pointer"
              >
                Save
              </button>
            </motion.div>
            }
          </div>
          )
        })}
      </div>
      <div className="flex items-center w-full justify-between">
        <div className="space-y-2">
          <p className="text-xs text-copy-lighter font-light">Current page : <strong className='text-copy'>{pagination?.page}</strong></p>
          <p className="text-xs text-copy-lighter font-light">Total Pages: <strong className='text-copy'>{pagination?.totalPages}</strong></p>
        </div>
        <div className="flex items-center gap-4">
          <button disabled={activePage === 1} onClick={()=>setActivePage(activePage - 1)} className="disabled:opacity-40 text-copy bg-foreground rounded-2xl border border-border cursor-pointer hover:bg-foreground/70 transition-all duration-300 p-2"><ArrowLeft size={20}/></button>
      <button disabled={activePage === pagination?.totalPages} onClick={()=>setActivePage(activePage + 1)} className="disabled:opacity-40 text-copy bg-foreground rounded-2xl border border-border cursor-pointer hover:bg-foreground/70 transition-all duration-300 p-2"><ArrowRight size={20}/></button>
        </div>
      </div>
      </div>
      <Toast/>
    </motion.section>
  )
}
