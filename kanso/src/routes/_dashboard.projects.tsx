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
import { Activity, Archive, ArchiveArrowUp, ArrowLeft, ArrowRight, Check, Edit, LayoutDashboard, Loader2, Plus, X } from 'lucide-react'
import { useState, type FormEvent, type MouseEvent } from 'react'
import { useForm } from 'react-hook-form'
import { Tooltip } from 'react-tooltip'
import Toast from '@/components/Toast'

export const Route = createFileRoute('/_dashboard/projects')({
  component: RouteComponent,
})

function RouteComponent() {
    const { session } = Route.useRouteContext()
    const role = session.membership.role
     const isOwner = role === 'OWNER'
  const isAdmin = role === 'ADMIN'
  const canManageProjects = isOwner || isAdmin

const [create,setCreate]=useState(false)

  const {data:projects,isLoading,error}=useQuery({
    queryKey:['company-projects'],
    queryFn:()=>API.companyMe.getProjects()
  })
  const totalActive = projects?.filter((item)=>item.projectStatus === 'ACTIVE')

  if (isLoading) {
    return 'Loading...'
  }

  if (error) {
    return 'Error...'
  }

  return (
    <section className='space-y-6 overflow-hidden h-full'>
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
  <div className="flex items-center justify-between w-full">
    <div className="opacity-0"></div>
   {isOwner && 
    <button onClick={()=>setCreate(true)} className='rounded-full flex items-center gap-2 cursor-pointer bg-copy px-6 py-3 hover:bg-copy/80 text-sm font-medium text-primary-content transition-all'>
        <Plus size={18}/>Create Project
        </button>
   }
   <AnimatePresence>
     {create && <CreateProject goBack={()=>setCreate(false)}/>}
   </AnimatePresence>
    </div>
    {isOwner && projects.length === 0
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
    : !isOwner ? <EnterProject/> : <OwnerProjects projects={projects}/> 
    }
    <Toast/>
    </section>
  )
}
function EnterProject() {

    const [link,setLink]=useState('')
    const [createProject,setCreateProject]=useState(false)

    const {data:memberProjects,isLoading,error}=useQuery({
      queryKey:['members-project'],
      queryFn:()=>API.companyMember.getProjectMember()
    })

    async function joinProject(event: FormEvent<HTMLFormElement>) {
      event.preventDefault()
        await API.companyMember.joinProject(link)
    }

    if (isLoading) {
      return 'Loading...'
    }

    if (error) {
      return 'Error../'
    }

    return(
        <section className='flex items-center justify-center py-8'>
           <AnimatePresence mode="wait">
           {memberProjects?.length > 0 && createProject !== true ? 
           <motion.div
           key="member-projects"
           initial={{ opacity: 0, y: 16, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 16, scale: 0.98 }}
          transition={{ duration: 0.2 }}
           className="flex flex-col items-center gap-4 w-full">
            <div className="flex items-center justify-between w-full">
              <div className={`flex items-center text-sm gap-2 max-w-md`}>
              <p className='text-copy-lighter '>Active Projects </p>
              <span className='text-success'>{memberProjects?.length}</span>
            </div>
            <button onClick={()=>setCreateProject(true)} className='rounded-full flex items-center gap-2 cursor-pointer bg-copy px-6 py-3 hover:bg-copy/80 text-sm font-medium text-primary-content transition-all'><Plus size={18}/> Join a Project</button>
            </div>
             {memberProjects?.map((project) => (
            <article
              key={project.projectKey}
              className='group w-full max-w-3xl overflow-hidden rounded-2xl border border-border bg-foreground shadow-sm transition-all duration-200  hover:shadow-md'
            >
              <div className="flex items-start justify-between gap-4 border-b border-border px-5 py-5 sm:px-6">
                <div className="flex min-w-0 items-start gap-3">
                  
                  <div className="min-w-0">
                    <h3 className='truncate text-xl font-semibold tracking-tight text-copy sm:text-2xl'>
                      {project.projectName}
                    </h3>
                    <p className='mt-1 text-xs font-medium uppercase tracking-wider text-copy-lighter'>
                      Project key <strong className='ml-1 text-sm normal-case tracking-normal text-copy'>{project.projectKey}</strong>
                    </p>
                  </div>
                </div>
                <span className='shrink-0 rounded-full border border-success/20 bg-success/10 px-2.5 py-1 text-xs font-semibold text-success'>
                  {project.projectStatus}
                </span>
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
           </motion.div>
           :
           <motion.div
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
            </motion.div> 
          }
          </AnimatePresence>
        </section>
    )
}

function CreateProject({goBack}:any) {

    const projectForm = useForm<createProject>({
  resolver: zodResolver(createProjectSchema),
  mode: "onBlur",
   criteriaMode: "all", //// all of the criterias on the registerSchema need to be filled 
});
 const queryClient = useQueryClient()
const {showToast}=useToast()

const mutationProject =useMutation({
    mutationFn: async (project: createProject) => {
      const response = await API.companyMe.createProjects(project)
      return response
    },
    onSuccess:async()=>{
      goBack()
      showToast({
         kind:'success',
        message:'Project created successfully!'
      })
      await queryClient.invalidateQueries({
        queryKey: ['company-projects'],
      })
    },
    onError: (error) => {
      console.error("API Error:", error)
      return
    }
})

   return(
     <>
        <motion.div
         initial={{ opacity: 0 }}
       animate={{ opacity: 1 }}
       exit={{ opacity: 0 }}
       transition={{ duration: 0.2 }}
       onClick={goBack}
        className="fixed z-1000 inset-0 bg-background/50 backdrop-blur-lg" />
        <motion.div
          className="fixed z-2000 left-1/2 top-1/2 w-full max-w-xl -translate-x-1/2 -translate-y-1/2 bg-foreground border border-border p-4 flex flex-col items-start gap-6 rounded-2xl"
          initial={{ opacity: 0, y: 16, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 16, scale: 0.98 }}
          transition={{ duration: 0.2 }}
        >
            <div className="flex items-center justify-between w-full">
                <h3 className='text-2xl font-medium text-copy'>Create Project</h3>
                <button onClick={goBack} className='cursor-pointer text-copy'><X/></button>
            </div>
            <form className="flex flex-col items-start gap-4" 
            action=""
             onSubmit={projectForm.handleSubmit((project)=>mutationProject.mutate(project))}>
            <div className="flex items-center justify-between w-full">
                <div className="flex flex-col items-start gap-2">
               <label htmlFor="register-name" className="text-sm font-medium text-copy">Project Name</label>
              <input 
              {...projectForm.register("name")}
              autoComplete='name'
              type='text' placeholder='e.g. First Work' className=" px-4 py-3 text-sm text-copy outline-none focus:outline-0 focus:border-b focus:border-primary-dark rounded-xl border-b border-border bg-foreground" />
             {projectForm.formState.errors.name && <p className="text-xs text-error">{projectForm.formState.errors.name.message}</p>}
            </div>
            <div className="flex flex-col items-start gap-2">
               <label htmlFor="register-key" className="text-sm font-medium text-copy">Project Key</label>
              <input 
              {...projectForm.register("key")}
              autoComplete='key'
              type='text' placeholder='e.g. First Work' className=" px-4 py-3 text-sm text-copy outline-none focus:outline-0 focus:border-b focus:border-primary-dark rounded-xl border-b border-border bg-foreground" />
             {projectForm.formState.errors.key && <p className="text-xs text-error">{projectForm.formState.errors.key.message}</p>}
            </div>
            </div>
            <div className="flex flex-col items-start gap-2 w-full">
               <label htmlFor="register-description" className="text-sm font-medium text-copy">Description (optional)</label>
              <textarea 
              {...projectForm.register("description")}
              autoComplete='name'
              rows={2}
               placeholder='e.g. First Work' className="w-full px-4 py-3 text-sm text-copy outline-none focus:outline-0 focus:border-b focus:border-primary-dark rounded-xl border-b border-border bg-foreground" />
             {projectForm.formState.errors.description && <p className="text-xs text-error">{projectForm.formState.errors.description.message}</p>}
            </div>
            <div className="space-y-2">
               <label htmlFor="register-inviteCode" className="text-sm font-medium text-copy">Invite Code</label>
              <p className='text-xs font-light text-copy-lighter text-balance'>This code is used to give access members & admin on the project , each project has its own invitation code</p>
              <div className="flex w-full flex-col gap-3 sm:flex-row sm:items-start sm:gap-4">
                <div className="min-w-0 flex-1 space-y-2">
                    <input 
              {...projectForm.register("inviteCode")}
              autoComplete='inviteCode'
              type='text' placeholder='Click Generate' className="w-full px-4 py-3 text-sm text-copy outline-none focus:outline-0 focus:border-b focus:border-primary-dark rounded-xl border-b border-border bg-foreground" />
             {projectForm.formState.errors.inviteCode && <p className="text-xs text-error">{projectForm.formState.errors.inviteCode.message}</p>}
                </div>
             <button
              type='button'
              onClick={() => {
                const bytes = crypto.getRandomValues(new Uint8Array(16))
                const code = Array.from(bytes, (byte) => byte.toString(16).padStart(2, '0')).join('')
                projectForm.setValue('inviteCode', code, { shouldValidate: true, shouldDirty: true })
              }}
              className='w-full shrink-0 rounded-2xl bg-primary px-4 py-3 text-sm text-primary-content transition-all duration-300 hover:bg-primary-dark cursor-pointer sm:w-auto'
             >Generate Code</button>
              </div>
            </div>
            <button disabled={mutationProject.isPending} type='submit' className='flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-4 py-3.5 text-sm font-semibold text-primary-content transition-all duration-200 hover:bg-primary-dark focus:outline-none focus:ring-4 focus:ring-primary/20 cursor-pointer '>
                 {mutationProject.isPending ? <Loader2 className="animate-spin" size={18} /> : "Create Project"}
            </button>
            </form>
          </motion.div>
        </>
   )
}
function OwnerProjects({projects}:Project) {

    const [copy,setCopy]=useState(false)
    type Member = {
      email: string
      firstName: string
      joinedAt: string
      lastName: string
      userId: string
    }
    
    const [selectInfo,setSelectInfo]=useState<string | Member[] | null>(null)
    const [activePage,setActivePage]=useState(0)
    const [archivedPage,setArchivedPage]=useState(0)
    
    const activeProjects = projects.filter((item:any)=>item.projectStatus ==='ACTIVE')
    const archivedProjects = projects.filter((item:any)=>item.projectStatus ==='ARCHIVED')

    const PAGE_SIZE = 5

    const activePageProjects = activeProjects.slice(
      activePage * PAGE_SIZE,
      activePage * PAGE_SIZE + PAGE_SIZE
    )

    const archivedPageProjects = archivedProjects.slice(
      archivedPage * PAGE_SIZE,
      archivedPage * PAGE_SIZE + PAGE_SIZE
    )

    const disableActive = activePage + PAGE_SIZE >= activeProjects.length
    console.log(disableActive , activePage + PAGE_SIZE ,activeProjects.length)

    const handleCopy = (event: MouseEvent,inviteCode:string) => {
    event.stopPropagation();
    setCopy(true);
    navigator.clipboard.writeText(inviteCode);
    setTimeout(() => {
      setCopy(false);
    }, 3000);
  };

 const {showToast}=useToast()
  async function archiveProject(projectId:string) {
    await API.companyMe.archiveProjects(projectId)
    showToast({
      kind:'success',
      message:'Project archived successfully'
    })
  }
  async function activeProject(projectId:string) {
    await API.companyMe.activeProject(projectId)
    showToast({
      kind:'success',
      message:'Project successfully is back to active'
    })
  }

    return(
        <section className='flex w-full flex-col items-stretch gap-20'>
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
          <table className='w-full min-w-4xl text-left text-sm bg-foreground rounded-2xl'>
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
            <th scope="col" className="px-5 py-4 font-medium">
            Edit Project
            </th>
            <th scope="col" className="px-5 py-4 font-medium">
            Archive
            </th>
          </tr>
      </thead>
     <tbody className='divide-y divide-border'>
        {activePageProjects.map((project:any)=>(
          <tr key={project.id} className='transition hover:bg-background/60'>
            <td className='px-5 py-4 font-medium text-copy'>
              {project.name}
            </td>
            <td 
                data-tooltip-id='description' 
                data-tooltip-place="bottom" 
                data-tooltip-content={project.description.length === 0 ? 'No description to check': '"Click to check the full description"'} className="px-5 py-4">
            {project.description ? (
                <button
                disabled={project.description.length === 0 }
                onClick={()=>setSelectInfo(project.description)}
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
            <td onClick={(event) => handleCopy(event, project.inviteCode)} 
            data-tooltip-id='invite-link' 
                data-tooltip-place="bottom" 
                data-tooltip-content="Click to copy the invitation link"
                 className='px-5 py-4 cursor-pointer font-medium text-copy'>
              {copy ? 'Copied to Clipboard' : project.inviteCode}
            </td>
            <td onClick={()=>setSelectInfo(project.members)} data-tooltip-id='members-length' data-tooltip-place="bottom" data-tooltip-content="Click to check the members information" className='px-5 py-4 font-medium flex items-center gap-1 text-copy'>
              {project.members.length} <p className='text-copy-lighter'>Members</p>
            
            </td>
            
            <td className='px-5 py-4 font-medium '>
              <Edit size={18} className=' text-copy-lighter hover:text-copy transition-all'/>
            </td>
             <td onClick={()=>archiveProject(project.projectId)} className='cursor-pointer px-5 py-4 font-medium  '>
              <Archive size={18} className='text-copy-lighter hover:text-copy transition-all'/>
            </td>
          </tr>
        ))}
      </tbody>
      
    </table>
    <div className="flex items-center justify-end gap-4 w-full">
      <button disabled={activePage === 0} onClick={()=>setActivePage(activePage - 1)} className="disabled:opacity-40 text-copy bg-foreground rounded-2xl border border-border cursor-pointer hover:bg-foreground/70 transition-all duration-300 p-2"><ArrowLeft size={20}/></button>
      <button disabled={disableActive} onClick={()=>setActivePage(activePage + 1)} className="disabled:opacity-40 text-copy bg-foreground rounded-2xl border border-border cursor-pointer hover:bg-foreground/70 transition-all duration-300 p-2"><ArrowRight size={20}/></button>
    </div>
        </div>
        }

     {archivedPageProjects.length === 0 ? 
     <div className='w-full flex items-center justify-center'>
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
      <table className='w-full min-w-4xl text-left text-sm bg-foreground rounded-2xl'>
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
            <th scope="col" className="px-5 py-4 font-medium">
            Edit Project
            </th>
            <th scope="col" className="px-5 py-4 font-medium">
            Active 
            </th>
          </tr>
      </thead>
     <tbody className='divide-y divide-border'>
        {archivedPageProjects.map((project:any)=>(
          <tr key={project.id} className='transition hover:bg-background/60'>
            <td className='px-5 py-4 font-medium text-copy'>
              {project.name}
            </td>
            <td 
                data-tooltip-id='description' 
                data-tooltip-place="bottom" 
                data-tooltip-content={project.description.length === 0 ? 'No description to check': '"Click to check the full description"'} className="px-5 py-4">
            {project.description ? (
                <button
                disabled={project.description.length === 0 }
                onClick={()=>setSelectInfo(project.description)}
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
            <td onClick={(event) => handleCopy(event, project.inviteCode)} 
            data-tooltip-id='invite-link' 
                data-tooltip-place="bottom" 
                data-tooltip-content="Click to copy the invitation link"
                 className='px-5 py-4 cursor-pointer font-medium text-copy'>
              {copy ? 'Copied to Clipboard' : project.inviteCode}
            </td>
            <td onClick={()=>setSelectInfo(project.members)} data-tooltip-id='members-length' data-tooltip-place="bottom" data-tooltip-content="Click to check the members information" className='px-5 py-4 font-medium flex items-center gap-1 text-copy'>
              {project.members.length} <p className='text-copy-lighter'>Members</p>
            
            </td>
            
            <td className='px-5 py-4 font-medium '>
              <Edit size={18} className=' text-copy-lighter hover:text-copy transition-all'/>
            </td>
             <td onClick={()=>activeProject(project.projectId)} className='cursor-pointer px-5 py-4 font-medium  '>
              <ArchiveArrowUp  size={18} className='text-copy-lighter hover:text-copy transition-all'/>
            </td>
          </tr>
        ))}
      </tbody>
      
    </table>
    </div>
     
     }
    <AnimatePresence>
    {selectInfo !== null && <GetDetails details={selectInfo} onClose={() => setSelectInfo(null)}/>} 
    </AnimatePresence>
    <Tooltip id="members-length"/>
    <Tooltip id="description"/>
    <Tooltip id="invite-link"/>
        </section>
    )
}
function GetDetails({
  details,
  onClose,
}: {
  details: string | Array<{
    email: string
    firstName: string
    joinedAt: string
    lastName: string
    userId: string
  }>
  onClose: () => void
}) {
  return(
    <>
    <motion.div
         initial={{ opacity: 0 }}
       animate={{ opacity: 1 }}
       exit={{ opacity: 0 }}
       transition={{ duration: 0.2 }}
       onClick={onClose}
        className="fixed z-1000 inset-0 bg-background/50 backdrop-blur-lg" />
         <motion.div
          className="fixed z-2000 left-1/2 top-1/2 w-full max-w-xl -translate-x-1/2 -translate-y-1/2 bg-foreground border border-border p-4 flex flex-col items-start gap-6 rounded-2xl"
          initial={{ opacity: 0, y: 16, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 16, scale: 0.98 }}
          transition={{ duration: 0.2 }}
        >
        <div className="flex justify-between items-center w-full">
            <h2 className='text-2xl text-copy font-medium'>Members of the project</h2>
            <button type="button" onClick={onClose} className="cursor-pointer ml-auto text-copy" aria-label="Close details"><X size={18}/></button>
        </div>
        {typeof details === 'string' ? (
          <p className="text-copy">{details}</p>
        ) : (
          <div className="w-full space-y-2">
            {details.map((member) => (
              <div className="flex flex-col items-start border-b border-border py-2 gap-2">
                <div key={member.userId} className=" text-copy">
                {member.firstName} {member.lastName} — {member.email}
              </div>
              <span className='text-copy-lighter text-sm'>Joined at : <strong className='text-copy'> {new Date (member.joinedAt).toLocaleString()}</strong></span>
              </div>
            ))}
          </div>
        )}
        </motion.div>
    </>
  )
}
