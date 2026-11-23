import { API } from "@/api";
import type { createProject } from "@/api/company";
import { createProjectSchema } from "@/schema/company";
import { useToast } from "@/utils/useToast";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Loader2 } from "lucide-react";
import { useForm } from "react-hook-form";
import ModalShell from './ModalShell';

export default function CreateProject({onClose}:any) {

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
      onClose()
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
     <ModalShell
       title="Create project"
       description="Set up a project and generate an invitation code for its members."
       onClose={onClose}
     >
            <form className="flex flex-col items-start gap-4" 
            action=""
             onSubmit={projectForm.handleSubmit((project)=>mutationProject.mutate(project))}>
            <div className="grid w-full gap-4 sm:grid-cols-2">
                <div className="flex flex-col items-start gap-2">
               <label htmlFor="create-project-name" className="text-sm font-medium text-copy">Project name</label>
              <input 
              {...projectForm.register("name")}
              autoComplete='name'
              id="create-project-name" type='text' placeholder='e.g. First Work' className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm text-copy outline-none transition focus:border-primary focus:ring-4 focus:ring-primary/10" />
             {projectForm.formState.errors.name && <p className="text-xs text-error">{projectForm.formState.errors.name.message}</p>}
            </div>
            <div className="flex flex-col items-start gap-2">
               <label htmlFor="create-project-key" className="text-sm font-medium text-copy">Project key</label>
              <input 
              {...projectForm.register("key")}
              autoComplete='key'
              id="create-project-key" type='text' placeholder='e.g. FIRST' className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm text-copy outline-none transition focus:border-primary focus:ring-4 focus:ring-primary/10" />
             {projectForm.formState.errors.key && <p className="text-xs text-error">{projectForm.formState.errors.key.message}</p>}
            </div>
            </div>
            <div className="flex flex-col items-start gap-2 w-full">
               <label htmlFor="create-project-description" className="text-sm font-medium text-copy">Description <span className="text-copy-lighter">(optional)</span></label>
              <textarea 
              {...projectForm.register("description")}
              autoComplete='name'
              rows={2}
               id="create-project-description" placeholder='What is this project about?' className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm text-copy outline-none transition focus:border-primary focus:ring-4 focus:ring-primary/10" />
             {projectForm.formState.errors.description && <p className="text-xs text-error">{projectForm.formState.errors.description.message}</p>}
            </div>
            <div className="space-y-2 w-full">
               <label htmlFor="create-project-inviteCode" className="text-sm font-medium text-copy">Invite code</label>
              <p className='text-xs leading-relaxed text-copy-lighter'>Members and admins can use this code to join the project.</p>
              <div className="flex w-full flex-col gap-3 sm:flex-row sm:items-start sm:gap-4">
                <div className="min-w-0 flex-1 space-y-2">
                    <input 
              {...projectForm.register("inviteCode")}
              autoComplete='inviteCode'
              id="create-project-inviteCode" type='text' placeholder='Generate an invite code' className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm text-copy outline-none transition focus:border-primary focus:ring-4 focus:ring-primary/10" />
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
             >Generate code</button>
              </div>
            </div>
            <button disabled={mutationProject.isPending} type='submit' className='flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-4 py-3.5 text-sm font-semibold text-primary-content transition-all duration-200 hover:bg-primary-dark focus:outline-none focus:ring-4 focus:ring-primary/20 cursor-pointer '>
                 {mutationProject.isPending ? <Loader2 className="animate-spin" size={18} /> : "Create Project"}
            </button>
            </form>
     </ModalShell>
   )
}
