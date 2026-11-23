import type { Project } from "@/api/company"
import ModalShell from "./ModalShell"
import { useToast } from "@/utils/useToast"
import { API } from "@/api"
import { useQueryClient } from "@tanstack/react-query"

type DeleteProjectProps = {
  project: Project
  onClose: () => void
}

export default function DeleteProject({ project, onClose }: DeleteProjectProps) {
   
    const {showToast}=useToast()
    const queryClient = useQueryClient()

    async function deleteProject(projectId:string) {
       await API.companyMe.deleteProject(projectId)
       showToast({
         kind:'success',
         message:'Project deleted successfully'
       })
       await queryClient.invalidateQueries({
           queryKey: ['company-projects'],
         })
     }
    return(
        <ModalShell
              title="Delete project"
              description="Are you sure you want to delete this project,After 7 days the deletion will be permanent."
              onClose={onClose}
            >
              <div className="space-y-4">
                <div className="rounded-lg border border-error  p-4">
                  <p className="text-sm text-copy-light">Project</p>
                  <p className="mt-1 font-semibold text-copy">{project.name}</p>
                  <p className="mt-2 text-sm text-copy-lighter">
                    This project will be removed from the active & archive workspace for 7 days before permanent deletion.
                  </p>
                </div>

                <div className="flex justify-end gap-3">
                  <button
                    type="button"
                    onClick={onClose}
                    className="rounded-2xl border border-copy/30 px-4 py-2 cursor-pointer text-sm font-medium text-copy "
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    onClick={async () => {
                      await deleteProject(project.projectId)
                      onClose()
                    }}
                    className="rounded-2xl bg-error px-4 py-2 text-sm cursor-pointer font-medium text-error-content hover:bg-error/70"
                  >
                    Delete project
                  </button>
                </div>
              </div>
        </ModalShell>
    )
}