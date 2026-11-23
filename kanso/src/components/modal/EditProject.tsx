import type { Project, createProject, editProject } from '@/api/company'
import { createProjectSchema, editProjectSchema } from '@/schema/company'
import { zodResolver } from '@hookform/resolvers/zod'
import { Loader2 } from 'lucide-react'
import { useEffect } from 'react'
import { useForm } from 'react-hook-form'
import ModalShell from './ModalShell'
import { API } from '@/api'
import { useToast } from '@/utils/useToast'
import { useQueryClient, useMutation } from '@tanstack/react-query'

type EditProjectProps = {
  project: Project
  onClose: () => void
}

export default function EditProject({ project, onClose }: EditProjectProps) {
  const editProjectForm = useForm<editProject>({
    resolver: zodResolver(editProjectSchema),
    mode: 'onBlur',
    criteriaMode: 'all',
    defaultValues: {
      name: project.name,
      key: project.key,
      description: project.description ?? '',
      inviteCode: project.inviteCode,
    },
  })

  const { reset } = editProjectForm

  useEffect(() => {
    reset({
      name: project.name,
      key: project.key,
      description: project.description ?? '',
      inviteCode: project.inviteCode,
    })
  }, [reset, project.name, project.key, project.description, project.inviteCode])

   const queryClient = useQueryClient()
const {showToast}=useToast()

const mutationEditProject =useMutation({
    mutationFn: async (updatedProject: editProject) => {
      const response = await API.companyMe.editProject(project.projectId,updatedProject)
      return response
    },
    onSuccess:async()=>{
      onClose()
      showToast({
         kind:'success',
        message:'Project edited successfully!'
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

  return (
    <ModalShell
      title="Edit project"
      description="Review the project details below. Saving will be available when the update endpoint is connected."
      onClose={onClose}
    >
      <form
        className="flex flex-col gap-5"
        onSubmit={editProjectForm.handleSubmit((project)=>mutationEditProject.mutate(project))}
      >
        <div className="grid w-full gap-4 sm:grid-cols-2">
          <div className="flex flex-col gap-2">
            <label htmlFor="edit-project-name" className="text-sm font-medium text-copy">Project name</label>
            <input {...editProjectForm.register('name')} id="edit-project-name" autoComplete="name" type="text" className="w-full rounded-2xl border border-border bg-background px-4 py-3 text-sm text-copy outline-none transition focus:border-primary focus:ring-4 focus:ring-primary/10" />
            {editProjectForm.formState.errors.name && <p className="text-xs text-error">{editProjectForm.formState.errors.name.message}</p>}
          </div>
          <div className="flex flex-col gap-2">
            <label htmlFor="edit-project-key" className="text-sm font-medium text-copy">Project key</label>
            <input {...editProjectForm.register('key')} id="edit-project-key" autoComplete="off" type="text" className="w-full rounded-2xl border border-border bg-background px-4 py-3 text-sm text-copy outline-none transition focus:border-primary focus:ring-4 focus:ring-primary/10" />
            {editProjectForm.formState.errors.key && <p className="text-xs text-error">{editProjectForm.formState.errors.key.message}</p>}
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="edit-project-description" className="text-sm font-medium text-copy">Description <span className="text-copy-lighter">(optional)</span></label>
          <textarea {...editProjectForm.register('description')} id="edit-project-description" rows={3} className="w-full resize-y rounded-2xl border border-border bg-background px-4 py-3 text-sm text-copy outline-none transition focus:border-primary focus:ring-4 focus:ring-primary/10" />
          {editProjectForm.formState.errors.description && <p className="text-xs text-error">{editProjectForm.formState.errors.description.message}</p>}
        </div>

        <div className="flex items-end w-full gap-4 justify-between">
            <div className="flex flex-col gap-2 w-full">
          <label htmlFor="edit-project-inviteCode" className="text-sm font-medium text-copy">Invite code</label>
            <div className="min-w-0 flex-1">
             <input {...editProjectForm.register('inviteCode')} id="edit-project-inviteCode" autoComplete="off" type="text" className="w-full rounded-2xl border border-border bg-background px-4 py-3 text-sm text-copy outline-none transition focus:border-primary focus:ring-4 focus:ring-primary/10" />
            </div>
          {editProjectForm.formState.errors.inviteCode && <p className=" text-xs text-error">{editProjectForm.formState.errors.inviteCode.message}</p>}
        </div>
        <button
          type='button'
         onClick={() => {
         const bytes = crypto.getRandomValues(new Uint8Array(16))
        const code = Array.from(bytes, (byte) => byte.toString(16).padStart(2, '0')).join('')
        editProjectForm.setValue('inviteCode', code, { shouldValidate: true, shouldDirty: true })
         }}
        className='w-full shrink-0 rounded-2xl bg-primary px-4 py-3 text-sm text-primary-content transition-all duration-300 hover:bg-primary-dark cursor-pointer sm:w-auto'
     >Generate code</button>
        </div>
        <div className="flex items-center justify-between gap-3 border-t border-border pt-5">
          <p className="text-xs leading-relaxed text-copy-lighter">Changes are not saved yet.</p>
          <button disabled={mutationEditProject.isPending} type="submit" className=" inline-flex items-center justify-center gap-2 rounded-2xl bg-primary px-5 py-3 text-sm font-semibold text-primary-content cursor-pointer">
            {mutationEditProject.isPending ? <Loader2 className="animate-spin" size={18} /> : "Save Changes"}
          </button>
        </div>
      </form>
    </ModalShell>
  )
}
