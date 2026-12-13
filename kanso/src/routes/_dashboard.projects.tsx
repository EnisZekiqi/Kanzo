import { API } from '@/api'
import type { createProject, Project } from '@/api/company'
import type { RegisterUser } from '@/api/users'
import { createProjectSchema } from '@/schema/company'
import { registerSchema } from '@/schema/users'
import { useToast } from '@/utils/useToast'
import { zodResolver } from '@hookform/resolvers/zod'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { createFileRoute } from '@tanstack/react-router'
import { AnimatePresence, motion } from 'framer-motion'
import { Activity, Archive, ArchiveArrowUp, ArrowLeft, ArrowRight, Check, Delete, Edit, LayoutDashboard, Loader2, Plus, RefreshCw, Trash, X } from 'lucide-react'
import { useState, type FormEvent, type MouseEvent, type ReactNode } from 'react'
import { useForm } from 'react-hook-form'
import { Tooltip } from 'react-tooltip'
import Toast from '@/components/Toast'
import { useModal } from '@/utils/useModal'
import ProjectModalHost from '@/components/modal/ProjectModalHost'
import { ErrorState } from '@/utils/ErrorWrapper'

export const Route = createFileRoute('/_dashboard/projects')({
  component: RouteComponent,
})

function RouteComponent() {
    const { session } = Route.useRouteContext()
    const role = session.membership.role
     const isOwner = role === 'OWNER'
  const isAdmin = role === 'ADMIN'
  const canManageProjects = isOwner || isAdmin


const openModal = useModal((state) => state.openModal)

  const {data:projects,isLoading,error,refetch,isRefetching}=useQuery({
    queryKey:['company-projects'],
    queryFn:()=>API.companyMe.getProjects()
  })
  const totalActive = projects?.filter((item)=>item.projectStatus === 'ACTIVE')

  if (isLoading) {
    return 'Loading...'
  }

  if (error) {
    return (
          <ErrorState
          variant="page"
          title="Failed to load projects"
          message="There was a problem connection to the server.Retry to check again"
          onRetry={refetch}
          error={error}
          isRetrying={isRefetching}
        />
        )
  }

  return (
    <section className='flex h-full flex-col gap-8 overflow-hidden pb-24 md:pb-8'>
     <div className="space-y-1.5">
    <h1 className="text-4xl font-semibold tracking-tight text-copy">
      Projects
    </h1>
    {isOwner ? 
  <p className="max-w-xl text-sm leading-relaxed text-copy-light text-balance">
     Check <strong className='text-primary'>ADMINS </strong> 
     or <strong className='text-primary'>MEMBERS </strong>
    on their projects , create projects put the employees roles on those projects
    </p> :
    <p className='max-w-xl text-sm leading-relaxed text-copy-light text-balance'>Check in which projects you are in , if you are not in one , join by asking the Admin for the invitation link</p>  
  }
  </div>
  <div className={`flex ${!isOwner && 'hidden md:block'} items-center justify-between w-full`}>
    <div className="opacity-0 "></div>
   {isOwner && 
    <button onClick={() => openModal({ type: 'create' })} className='rounded-full flex items-center gap-2 cursor-pointer bg-copy px-6 py-3 hover:bg-copy/80 text-sm font-medium text-primary-content transition-all'>
        <Plus size={18}/>Create Project
        </button>
   }
    </div>
    {isOwner && projects?.length === 0
    ? <section className='flex flex-col items-center justify-center h-full'>
        
     <div className="max-w-xl w-full flex flex-col items-center justify-center rounded-2xl border border-border bg-foreground px-6 py-10 text-center">
    <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-primary/10 text-primary ring-8 ring-primary/5">
      <LayoutDashboard className="h-7 w-7" strokeWidth={2} />
    </div>
    <h3 className="text-xl font-semibold tracking-tight text-copy">
      No projects yet
    </h3>
    <p className="mt-1.5 max-w-sm text-sm text-copy-light">
      Create projects , add members and see how processes goes with those projects 
    </p>
  </div>
    </section>
    : !canManageProjects ? <EnterProject/> : <OwnerProjects projects={projects ?? []} owner={isOwner}/> 
    }
    <ProjectModalHost />
    <Toast/>
    </section>
  )
}
function EnterProject() {

    const [link,setLink]=useState('')
    const [createProject,setCreateProject]=useState(false)
    const {showToast}=useToast()
    const {data:memberProjects,isLoading,error,refetch,isRefetching}=useQuery({
      queryKey:['members-project'],
      queryFn:()=>API.companyMember.getProjectMember()
    })

    async function joinProject(event: FormEvent<HTMLFormElement>) {
      event.preventDefault()
        await API.companyMember.joinProject(link)
      showToast({
        kind:'success',
        message:'You joined a project successfully'
      })
        setCreateProject(false)
    }

    if (isLoading) {
      return 'Loading...'
    }

    if (error) {
       return (
          <ErrorState
            variant="page"
            title="Failed to load projects"
            message="There was a problem connection to the server.Retry to check again"
            onRetry={refetch}
            error={error}
            isRetrying={isRefetching}
          />
          )
    }

    return(
        <section className='flex items-center justify-center'>
           <AnimatePresence mode="wait">
           {(memberProjects?.length ?? 0) > 0 && createProject !== true ? ( 
           <motion.div
           key="member-projects"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
           className="flex flex-col items-center gap-4 w-full">
            <div className="flex flex-col md:flex-row gap-4 md:gap-0 items-start md:items-center justify-between w-full">
              <div className={`flex items-center text-sm gap-2 max-w-md`}>
              <p className='text-copy-lighter '>Active Projects </p>
              <span className='text-success'>{memberProjects?.length}</span>
            </div>
            <button onClick={()=>setCreateProject(true)} className='rounded-full w-full md:w-fit text-center justify-center flex items-center gap-2 cursor-pointer bg-copy px-6 py-3 hover:bg-copy/80 text-sm font-medium text-primary-content transition-all'><Plus size={18}/> Join a Project</button>
            </div>
             <div className={`grid ${(memberProjects?.length ?? 0) > 1 ?'grid-cols-1 md:grid-cols-2':'grid-cols-1'} grid-cols-1 md:grid-cols-2 w-full gap-8`}>
              {memberProjects?.map((project) => (
            <article
              key={project.projectId}
              className='group w-full max-w-3xl overflow-hidden rounded-2xl border border-border bg-foreground shadow-sm transition-all duration-200  hover:shadow-md'
            >
              <div className="flex items-start justify-between gap-4 border-b border-border px-5 py-5 sm:px-6">
                <div className="flex min-w-0 items-start gap-3">
                  
                  <div className="min-w-0">
                    <h3 className='truncate text-xl font-semibold tracking-tight text-copy sm:text-2xl'>
                      {project.projectName}
                    </h3>
                    <p className='mt-2 flex items-center justify-between w-full text-xs font-medium uppercase tracking-wider text-copy-lighter'>
                      <p className=''>Joined At</p> 
                    </p>
                  </div>
                </div>
                <div className="flex flex-col-reverse items-end gap-4">
                  <strong className='ml-1 text-sm normal-case tracking-normal text-copy'>{new Date(project.joinedAt).toLocaleString()}</strong>
                <span className='shrink-0 rounded-full border border-success/20 bg-success/10 px-2.5 py-1 text-xs font-semibold text-success'>
                  {project.projectStatus}
                </span>
                </div>
              </div>

              <div className="flex items-end justify-between gap-5 px-5 py-5 sm:px-6">
                <div className="min-w-0">
                  <p className='mb-1 text-xs font-medium text-copy-lighter'>Description</p>
                  <p className='line-clamp-2 text-sm leading-relaxed text-copy'>
                    {project.projectDescription ? project.projectDescription : 'No description added'}
                  </p>
                </div>
                <div className="shrink-0 text-center">
                  <p className='mb-1 text-xs font-medium text-copy-lighter'>Your role</p>
                  <span className='inline-flex rounded-lg bg-background px-2.5 py-1.5 text-xs font-semibold text-copy ring-1 ring-border'>
                    {project.role}
                  </span>
                </div>
              </div>
            </article>
          ))}
             </div>
           </motion.div>)
           :
          ( <motion.div
           initial={{ opacity: 0, y: 16, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 16, scale: 0.98 }}
          transition={{ duration: 0.2 }}
           className="w-full max-w-xl overflow-hidden rounded-3xl border border-border bg-foreground shadow-sm">
              <div className="border-b border-border bg-gradient-to-br from-primary/10 via-primary/5 to-transparent px-6 py-8 sm:px-8">
                <div className="flex items-center justify-between w-full">
                  <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-primary text-primary-content shadow-lg shadow-primary/20">
                  <LayoutDashboard className="h-6 w-6" strokeWidth={2} />
                </div>
               {createProject &&  
               <button onClick={()=>setCreateProject(false)} className='text-copy flex items-center gap-2 cursor-pointer hover:-translate-y-0.5 hover:text-copy transition-all duration-300'> <ArrowLeft size={18}/>Back</button>
               }
                </div>
                <h3 className='text-2xl font-semibold tracking-tight text-copy'>Join a project</h3>
                <p className='mt-2 max-w-md text-sm leading-relaxed text-copy-light text-balance'>You do not belong to any projects yet. Paste the invitation link shared by an admin to get started.</p>
              </div>

              <form className="space-y-5 p-6 sm:p-8" onSubmit={joinProject}>
                <div className="space-y-2">
                  <label htmlFor='invitation-link' className="text-sm font-medium text-copy">Invitation link</label>
                  <input
                    id='invitation-link'
                    name='invitationLink'
                    autoComplete='link'
                    type='text'
                    value={link}
                    onChange={(e)=>setLink(e.target.value)}
                    placeholder='https://...'
                    className="w-full rounded-xl border border-border bg-background px-4 py-3.5 text-sm text-copy placeholder:text-copy-lighter outline-none transition-all duration-200 focus:border-primary focus:ring-4 focus:ring-primary/10"
                  />
                </div>
                <button type='submit' className='flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-4 py-3.5 text-sm font-semibold text-primary-content transition-all duration-200 hover:bg-primary-dark focus:outline-none focus:ring-4 focus:ring-primary/20 cursor-pointer'>
                  <Plus size={18} />
                  Join Project
                </button>
              </form>
            </motion.div> )
          }
          </AnimatePresence>
        </section>
    )
}


function ProjectSummaryCard({
  icon,
  label,
  count,
  tone,
}: {
  icon: ReactNode
  label: string
  count: number
  tone: 'success' | 'neutral' | 'warning'
}) {
  const toneClasses = {
    success: 'bg-success/10 text-success',
    neutral: 'bg-primary/10 text-primary',
    warning: 'bg-error/10 text-error',
  }

  return (
    <div className="flex items-center justify-between rounded-2xl border border-border bg-foreground px-4 py-4 shadow-sm sm:px-5">
      <div className="flex items-center gap-3">
        <div className={`flex h-10 w-10 items-center justify-center rounded-xl ${toneClasses[tone]}`}>
          {icon}
        </div>
        <div>
          <p className="text-xs font-medium uppercase tracking-wider text-copy-lighter">{label}</p>
          <p className="mt-0.5 text-2xl font-semibold tracking-tight text-copy">{count}</p>
        </div>
      </div>
      <span className="text-xs text-copy-lighter">of 10 max</span>
    </div>
  )
}

function OwnerProjects({projects,owner}: { projects: Project[],owner:boolean }) {

    const [copiedProjectId,setCopiedProjectId]=useState<string | null>(null)
    const queryClient = useQueryClient()

    const [activePage,setActivePage]=useState(0)
    const [archivedPage,setArchivedPage]=useState(0)
    const [deletePage,setDeletePage]=useState(0)

    const activeProjects = projects.filter((item:any)=>item.projectStatus ==='ACTIVE')
    const archivedProjects = projects.filter((item:any)=>item.projectStatus ==='ARCHIVED')
    const deletedProject = projects.filter((item:any)=>item.projectStatus === 'PENDING_DELETION')

    const PAGE_SIZE = 5

    const activePageProjects = activeProjects.slice(
      activePage * PAGE_SIZE,
      activePage * PAGE_SIZE + PAGE_SIZE
    )

    const archivedPageProjects = archivedProjects.slice(
      archivedPage * PAGE_SIZE,
      archivedPage * PAGE_SIZE + PAGE_SIZE
    )

    const deletePageProjects = deletedProject.slice(
      deletePage * PAGE_SIZE,
      deletePage * PAGE_SIZE + PAGE_SIZE
    )
    

    const disableActive = activePage + PAGE_SIZE >= activeProjects.length
    const disableArchive = archivedPage + PAGE_SIZE >= archivedProjects.length
    const disableDelete = deletePage + PAGE_SIZE >= deletedProject.length 

    const handleCopy = (event: MouseEvent, projectId:string, inviteCode:string) => {
    event.stopPropagation();
    setCopiedProjectId(projectId);
    navigator.clipboard.writeText(inviteCode);
    setTimeout(() => {
      setCopiedProjectId(null);
    }, 3000);
  };
  

 const {showToast}=useToast()
 const openModal = useModal((state) => state.openModal)


  async function archiveProject(projectId:string) {
    await API.companyMe.archiveProjects(projectId)
    showToast({
      kind:'success',
      message:'Project archived successfully'
    })
    await queryClient.invalidateQueries({
        queryKey: ['company-projects'],
      })
  }
  async function activeProject(projectId:string) {
    await API.companyMe.activeProject(projectId)
    showToast({
      kind:'success',
      message:'Project successfully is back to active'
    })
    await queryClient.invalidateQueries({
        queryKey: ['company-projects'],
      })
  }
async function reArchive(projectId:string) {
  await API.companyMe.reArchive(projectId)
  showToast({
      kind:'success',
      message:'Project added back to archived'
    })
    await queryClient.invalidateQueries({
        queryKey: ['company-projects'],
      })
}
    return(
        <motion.section
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        className='flex w-full flex-col items-stretch gap-10 sm:gap-14'>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          <ProjectSummaryCard icon={<Activity size={18} />} label="Active projects" count={activeProjects.length} tone="success" />
          <ProjectSummaryCard icon={<Archive size={18} />} label="Archived projects" count={archivedProjects.length} tone="neutral" />
          <ProjectSummaryCard icon={<Trash size={18} />} label="Pending deletion" count={deletedProject.length} tone="warning" />
        </div>
        {activePageProjects.length === 0 ? 
        <div className='w-full flex items-center justify-center'>
          <div className="max-w-xl w-full flex flex-col items-center justify-center rounded-2xl border border-border bg-foreground px-6 py-10 text-center">
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-primary/10 text-primary ring-8 ring-primary/5">
                <Activity className="h-7 w-7" strokeWidth={2} />
              </div>
              <h3 className="text-xl font-semibold tracking-tight text-copy">
                No active projects yet
              </h3>
              <p className="mt-1.5 max-w-sm text-sm text-copy-light">
                Create new projects or if unfinished return the archived projects to active.
              </p>
            </div>
        </div>
        : 
        <div className="flex flex-col items-start gap-4">
        <div className="space-y-2">
            <h1 className='text-xl font-medium text-copy'>Active Projects</h1>
          <span className='text-copy-lighter text-sm'> Total active projects : <strong className='text-copy'>{activeProjects.length}</strong></span>
        </div>
          <div className="w-full overflow-x-auto rounded-2xl border border-border bg-foreground">
          <table className='w-full min-w-[980px] text-left text-sm'>
      <caption className='sr-only'>
       Active Projects
      </caption>
      <thead className='border-b border-border bg-foreground/70 text-xs uppercase tracking-wider text-copy-light'>
      <tr>
            <th scope="col" className="px-5 py-4 font-medium">
              Project Name
            </th>
            <th scope="col" className="px-5 py-4 font-medium">
              Description
            </th>
            <th scope="col" className="px-5 py-4 font-medium">
              Key
            </th>
            <th scope="col" className="px-5 py-4 font-medium">
              Status
            </th>
            <th scope="col" className="px-5 py-4 font-medium">
              Invite Code
            </th>
            <th scope="col" className="px-5 py-4 font-medium">
            Project Members
            </th>
            <th scope="col" className={`${owner ?' ':'hidden'} px-5 py-4 font-medium`}>
            Edit 
            </th>
            <th scope="col" className={`${owner ?' ':'hidden'} px-5 py-4 font-medium`}>
            Archive
            </th>
          </tr>
      </thead>
     <tbody className='divide-y divide-border'>
        {activePageProjects.map((project:any)=>(
          <tr key={project.projectId} className='transition hover:bg-background/60'>
            <td className='px-5 py-4 font-medium text-copy'>
              {project.name}
            </td>
            <td 
                data-tooltip-id='description' 
                data-tooltip-place="bottom" 
                data-tooltip-content={project.description.length === 0 ? 'No description to check': 'Click to check the full description'} className="px-5 py-4">
            {project.description ? (
                <button
                disabled={project.description.length === 0 }
                onClick={() =>
                  openModal({
                    type: 'description',
                    description: project.description,
                  })
                }
                type="button"
                className="max-w-48 disabled:opacity-50 disabled:cursor-not-allowed truncate text-left text-copy hover:text-primary"
                title="View full description"
                >
                {project.description.length > 35
                    ? `${project.description.slice(0, 35)}...`
                    : project.description}
                </button>
            ) : (
                <span className="text-copy-light">No description</span>
            )}
            </td>
            <td className='px-5 py-4 font-medium text-copy'>
              {project.key}
            </td>
            <td className={`px-5 py-4 font-medium ${project.projectStatus === 'ACTIVE' ? 'text-success' : 'text-copy-lighter'}`}>
              {project.projectStatus}
            </td>
            <td onClick={(event) => handleCopy(event, project.projectId, project.inviteCode)} 
            data-tooltip-id='invite-link' 
                data-tooltip-place="bottom" 
                data-tooltip-content="Click to copy the invitation link"
                 className='px-5 py-4 cursor-pointer font-medium text-copy'>
              {copiedProjectId === project.projectId ? 'Copied to clipboard' : project.inviteCode}
            </td>
            <td onClick={project.members.length === 0 ? undefined :
             () =>
            openModal({
              type: 'members',
              members: project.members,
            })} 
            data-tooltip-id='members-length' 
            data-tooltip-place="bottom" 
            data-tooltip-content={project.members.length === 0 ? 'No members to check': 'Click to check the members information'} 
            className='px-5 py-4 font-medium flex items-center gap-1 text-copy'>
              {project.members.length} <p className='text-copy-lighter'>Members</p>
            
            </td>
            
            <td onClick={() =>
                openModal({
                  type: 'edit',
                  project,
                })
              } className={`${owner ?' ':'hidden'} px-5 py-4 font-medium `}>
              <Edit size={18} className=' text-copy-lighter hover:text-copy transition-all'/>
            </td>
             <td onClick={()=>archiveProject(project.projectId)} className={`${owner ?' ':'hidden'} cursor-pointer px-5 py-4 font-medium  `}>
              <Archive size={18} className='text-copy-lighter hover:text-copy transition-all'/>
            </td>
          </tr>
        ))}
      </tbody>
      
    </table>
    </div>
    <div className="flex items-center justify-end gap-4 w-full">
      <button disabled={activePage === 0} onClick={()=>setActivePage(activePage - 1)} className="disabled:opacity-40 text-copy bg-foreground rounded-2xl border border-border cursor-pointer hover:bg-foreground/70 transition-all duration-300 p-2"><ArrowLeft size={20}/></button>
      <button disabled={disableActive} onClick={()=>setActivePage(activePage + 1)} className="disabled:opacity-40 text-copy bg-foreground rounded-2xl border border-border cursor-pointer hover:bg-foreground/70 transition-all duration-300 p-2"><ArrowRight size={20}/></button>
    </div>
        </div>
        }

     {archivedPageProjects.length === 0 ? 
     <div className='w-full flex items-center justify-center pb-4'>
          <div className="max-w-xl w-full flex flex-col items-center justify-center rounded-2xl border border-border bg-foreground px-6 py-10 text-center">
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-primary/10 text-primary ring-8 ring-primary/5">
                <Archive className="h-7 w-7" strokeWidth={2} />
              </div>
              <h3 className="text-xl font-semibold tracking-tight text-copy">
                No archived projects yet
              </h3>
              <p className="mt-1.5 max-w-sm text-sm text-copy-light">
                If any project that is active is finished bring it to archive table.
              </p>
            </div>
        </div>
     : 
     <div className="flex flex-col items-start gap-4">
      <div className="space-y-2">
            <h1 className='text-xl font-medium text-copy'>Archive Projects</h1>
          <span className='text-copy-lighter text-sm'> Total archived projects : <strong className='text-copy'>{archivedProjects.length}</strong></span>
        </div>
      <div className="w-full overflow-x-auto rounded-2xl border border-border bg-foreground">
      <table className='w-full min-w-[980px] text-left text-sm'>
      <caption className='sr-only'>
       Archived Projects
      </caption>
      <thead className='border-b border-border bg-foreground/70 text-xs uppercase tracking-wider text-copy-light'>
      <tr>
            <th scope="col" className="px-5 py-4 font-medium">
              Project Name
            </th>
            <th scope="col" className="px-5 py-4 font-medium">
              Description
            </th>
            <th scope="col" className="px-5 py-4 font-medium">
              Key
            </th>
            <th scope="col" className="px-5 py-4 font-medium">
              Status
            </th>
            <th scope="col" className="px-5 py-4 font-medium">
              Invite Code
            </th>
            <th scope="col" className="px-5 py-4 font-medium">
            Project Members
            </th>
          
            <th scope="col" className={`${owner ?' ':'hidden'} px-5 py-4 font-medium`}>
            Active 
            </th>
            <th scope="col" className={`${owner ?' ':'hidden'} px-5 py-4 font-medium`}>
            Delete 
            </th>
          </tr>
      </thead>
     <tbody className='divide-y divide-border'>
        {archivedPageProjects.map((project:any)=>(
          <tr key={project.projectId} className='transition hover:bg-background/60'>
            <td className='px-5 py-4 font-medium text-copy'>
              {project.name}
            </td>
            <td 
                data-tooltip-id='description' 
                data-tooltip-place="bottom" 
                data-tooltip-content={project.description.length === 0 ? 'No description to check': 'Click to check the full description'} className="px-5 py-4">
            {project.description ? (
                <button
                disabled={project.description.length === 0 }
                 onClick={() =>
                  openModal({
                    type: 'description',
                    description: project.description,
                  })
                }
                type="button"
                className="max-w-48 disabled:opacity-50 disabled:cursor-not-allowed truncate text-left text-copy hover:text-primary"
                title="View full description"
                >
                {project.description.length > 35
                    ? `${project.description.slice(0, 35)}...`
                    : project.description}
                </button>
            ) : (
                <span className="text-copy-light">No description</span>
            )}
            </td>
            <td className='px-5 py-4 font-medium text-copy'>
              {project.key}
            </td>
            <td className={`px-5 py-4 font-medium ${project.projectStatus === 'ACTIVE' ? 'text-success' : 'text-copy-lighter'}`}>
              {project.projectStatus}
            </td>
            <td onClick={(event) => handleCopy(event, project.projectId, project.inviteCode)} 
            data-tooltip-id='invite-link' 
                data-tooltip-place="bottom" 
                data-tooltip-content="Click to copy the invitation link"
                 className='px-5 py-4 cursor-pointer font-medium text-copy'>
              {copiedProjectId === project.projectId ? 'Copied to clipboard' : project.inviteCode}
            </td>
            <td onClick={project.members.length === 0 ? undefined :
             () =>
            openModal({
              type: 'members',
              members: project.members,
            })} 
             data-tooltip-id='members-length'
              data-tooltip-place="bottom" 
               data-tooltip-content={project.members.length === 0 ? 'No members to check': 'Click to check the members information'} 
               className='px-5 py-4 font-medium flex items-center gap-1 text-copy'>
              {project.members.length} <p className='text-copy-lighter'>Members</p>
            
            </td>
             <td onClick={()=>activeProject(project.projectId)} className={`${owner ?' ':'hidden'} cursor-pointer px-5 py-4 font-medium  `}>
              <ArchiveArrowUp  size={18} className='text-copy-lighter hover:text-success transition-all'/>
            </td>
            <td onClick={()=> openModal({
              type: 'delete',
              project,
            })} 
            className={`${owner ?' ':'hidden'}  cursor-pointer px-5 py-4 font-medium  `}>
              <Trash size={18} className='text-copy-lighter hover:text-error transition-all'/>
            </td>
          </tr>
        ))}
      </tbody>
      
    </table>
    </div>
    <div className="flex items-center justify-end gap-4 w-full pb-4">
      <button disabled={archivedPage === 0} onClick={()=>setArchivedPage(archivedPage - 1)} className="disabled:opacity-40 text-copy bg-foreground rounded-2xl border border-border cursor-pointer hover:bg-foreground/70 transition-all duration-300 p-2"><ArrowLeft size={20}/></button>
      <button disabled={disableArchive} onClick={()=>setArchivedPage(archivedPage + 1)} className="disabled:opacity-40 text-copy bg-foreground rounded-2xl border border-border cursor-pointer hover:bg-foreground/70 transition-all duration-300 p-2"><ArrowRight size={20}/></button>
    </div>
    </div>
     
     }

     
     {deletePageProjects.length === 0 ? 
        <div className='w-full flex items-center justify-center'>
          <div className="max-w-xl w-full flex flex-col items-center justify-center rounded-2xl border border-border bg-foreground px-6 py-10 text-center">
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-error/10 text-error-content ring-8 ring-error/5">
                <Trash className="h-7 w-7" strokeWidth={2} />
              </div>
              <h3 className="text-xl font-semibold tracking-tight text-copy">
                No deleted projects yet
              </h3>
              <p className="mt-1.5 max-w-sm text-sm text-copy-light">
                Any archived projects that is not needed and eats up space, put into deletion , you can bring back to active them later
              </p>
            </div>
        </div>
        : 
        <div className="flex flex-col items-start gap-4">
        <div className="space-y-2">
            <h1 className='text-xl font-medium text-copy'>Pending Deletion</h1>
          <span className='text-copy-lighter text-sm'> Pending deletion : <strong className='text-copy'>{deletedProject.length}</strong></span>
        </div>
          <div className="w-full overflow-x-auto rounded-2xl border border-border bg-foreground">
          <table className='w-full min-w-[980px] text-left text-sm'>
      <caption className='sr-only'>
       Deleted Projects
      </caption>
      <thead className='border-b border-border bg-foreground/70 text-xs uppercase tracking-wider text-copy-light'>
      <tr>
            <th scope="col" className="px-5 py-4 font-medium">
              Project Name
            </th>
            <th scope="col" className="px-5 py-4 font-medium">
              Description
            </th>
            <th scope="col" className="px-5 py-4 font-medium">
              Key
            </th>
            <th scope="col" className="px-5 py-4 font-medium">
              Status
            </th>
            <th scope="col" className="px-5 py-4 font-medium">
              Deletes In
            </th>
            <th scope="col" className="px-5 py-4 font-medium">
            Project Members
            </th>
            <th scope="col" className={`${owner ?' ':'hidden'} px-5 py-4 font-medium`}>
            Re-Archive
            </th>
          </tr>
      </thead>
     <tbody className='divide-y divide-border'>
        {deletePageProjects.map((project:any)=>(
          <tr key={project.projectId} className='transition hover:bg-background/60'>
            <td className='px-5 py-4 font-medium text-copy'>
              {project.name}
            </td>
            <td 
                data-tooltip-id='description' 
                data-tooltip-place="bottom" 
                data-tooltip-content={project.description.length === 0 ? 'No description to check': 'Click to check the full description'} className="px-5 py-4">
            {project.description ? (
                <button
                disabled={project.description.length === 0 }
                onClick={() =>
                  openModal({
                    type: 'description',
                    description: project.description,
                  })
                }
                type="button"
                className="max-w-48 disabled:opacity-50 disabled:cursor-not-allowed truncate text-left text-copy hover:text-primary"
                title="View full description"
                >
                {project.description.length > 35
                    ? `${project.description.slice(0, 35)}...`
                    : project.description}
                </button>
            ) : (
                <span className="text-copy-light">No description</span>
            )}
            </td>
            <td className='px-5 py-4 font-medium text-copy'>
              {project.key}
            </td>
            <td className={`px-5 py-4 font-medium ${project.projectStatus === 'PENDING_DELETION' ? 'text-error' : 'text-copy-lighter'}`}>
              {project.projectStatus === 'PENDING_DELETION' && 'DELETED'}
            </td>
            <td className='px-5 py-4 cursor-pointer font-medium text-copy'>
             {new Date(project.deletionAt).toLocaleString()}
            </td>
            <td onClick={project.members.length === 0 ? undefined :
             () =>
            openModal({
              type: 'members',
              members: project.members,
            })} 
            data-tooltip-id='members-length' 
            data-tooltip-place="bottom" 
            data-tooltip-content={project.members.length === 0 ? 'No members to check': 'Click to check the members information'} 
            className='px-5 py-4 font-medium flex items-center gap-1 text-copy'>
              {project.members.length} <p className='text-copy-lighter'>Members</p>
            
            </td>
            
             <td onClick={()=>reArchive(project.projectId)} className={`${owner ?' ':'hidden'} cursor-pointer px-5 py-4 font-medium  `}>
              <RefreshCw  size={18} className='text-copy-lighter hover:text-copy transition-all'/>
            </td>
          </tr>
        ))}
      </tbody>
      
    </table>
    </div>
    <div className="flex items-center justify-end gap-4 w-full">
      <button disabled={deletePage === 0} onClick={()=>setDeletePage(deletePage - 1)} className="disabled:opacity-40 text-copy bg-foreground rounded-2xl border border-border cursor-pointer hover:bg-foreground/70 transition-all duration-300 p-2"><ArrowLeft size={20}/></button>
      <button disabled={disableDelete} onClick={()=>setDeletePage(deletePage + 1)} className="disabled:opacity-40 text-copy bg-foreground rounded-2xl border border-border cursor-pointer hover:bg-foreground/70 transition-all duration-300 p-2"><ArrowRight size={20}/></button>
    </div>
        </div>
        }
    <Tooltip id="members-length"/>
    <Tooltip id="description"/>
    <Tooltip id="invite-link"/>
        </motion.section>
    )
}

