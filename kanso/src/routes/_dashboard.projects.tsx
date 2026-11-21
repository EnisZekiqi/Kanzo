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
import { Archive, Check, Edit, LayoutDashboard, Loader2, Plus, X } from 'lucide-react'
import { useState, type FormEvent, type MouseEvent } from 'react'
import { useForm } from 'react-hook-form'
import { Tooltip } from 'react-tooltip'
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
    <p className="max-w-xl text-sm leading-relaxed text-copy-light text-balance">
     Check <strong className='text-primary'>ADMINS </strong> 
     or <strong className='text-primary'>MEMBERS </strong>
    on their projects , create projects put the employees roles on those projects
    </p>
  </div>
  <div className="flex items-center justify-between w-full">
    <div className='space-y-2 rounded-2xl border border-border p-4 max-w-md'>
    <span className='text-xs font-light text-copy-light flex items-center gap-2'><strong className='text-copy'>Admin:</strong> Responsible and leads the projects that is selected</span>
     <span className='text-xs font-light text-copy-light flex items-center gap-2'><strong className='text-copy'>Member:</strong> Responsible for the projects task the admin selects to do </span>
  </div>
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
    
    </section>
  )
}
function EnterProject() {

    const [link,setLink]=useState('')

    async function joinProject(event: FormEvent<HTMLFormElement>) {
      event.preventDefault()
        await API.companyMember.joinProject(link)
    }

    return(
        <section className='flex items-center justify-center py-8'>
            <div className="w-full max-w-xl overflow-hidden rounded-3xl border border-border bg-foreground shadow-sm">
              <div className="border-b border-border bg-gradient-to-br from-primary/10 via-primary/5 to-transparent px-6 py-8 sm:px-8">
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-primary text-primary-content shadow-lg shadow-primary/20">
                  <LayoutDashboard className="h-6 w-6" strokeWidth={2} />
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
            </div>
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
     <motion.section
       className='fixed inset-0'
       initial={{ opacity: 0 }}
       animate={{ opacity: 1 }}
       exit={{ opacity: 0 }}
       transition={{ duration: 0.2 }}
     >
        <motion.div className="fixed z-1000 inset-0 bg-background/50 backdrop-blur-lg" />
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
        </motion.section>
   )
}
function OwnerProjects({projects}:Project) {

    const [copy,setCopy]=useState(false)

    const handleCopy = (event: MouseEvent,inviteCode) => {
    
    event.stopPropagation();
    setCopy(true);
    navigator.clipboard.writeText(inviteCode);
    setTimeout(() => {
      setCopy(false);
    }, 3000);
  };

    return(
        <>
        <table className='w-full min-w-4xl text-left text-sm bg-foreground rounded-2x;'>
      <caption className='sr-only'>
        Pending users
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
            Archive Project
            </th>
          </tr>
      </thead>
     <tbody className='divide-y divide-border'>
        {projects.map((project:any)=>(
          <tr key={project.id} className='transition hover:bg-background/60'>
            <td className='px-5 py-4 font-medium text-copy'>
              {project.name}
            </td>
            <td 
                data-tooltip-id='description' 
                data-tooltip-place="bottom" 
                data-tooltip-content="Click to check the full description" className="px-5 py-4">
            {project.description ? (
                <button
                disabled={project.description.length === 0 }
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
            <td data-tooltip-id='members-length' data-tooltip-place="bottom" data-tooltip-content="Click to check the members information" className='px-5 py-4 font-medium flex items-center gap-1 text-copy'>
              {project.members.length} <p className='text-copy-lighter'>Members</p>
            
            </td>
            <td className='px-5 py-4 font-medium '>
              <Edit size={18} className=' text-copy-lighter hover:text-copy transition-all'/>
            </td>
             <td className='px-5 py-4 font-medium  '>
              <Archive size={18} className='text-copy-lighter hover:text-copy transition-all'/>
            </td>
          </tr>
        ))}
      </tbody>
      
    </table>
    <Tooltip id="members-length"/>
    <Tooltip id="description"/>
    <Tooltip id="invite-link"/>
        </>
    )
}
