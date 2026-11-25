import { useModal } from "@/utils/useModal"
import { AnimatePresence } from "motion/react"
import CreateProject from "./CreateProject"
import GetDetails from "./GetDetails"
import EditProject from "./EditProject"
import DeleteProject from "./DeleteProject"
import CreateTask from "./CreateTask"

export default function ProjectModalHost() {
  const modal = useModal((state) => state.modal)
  const closeModal = useModal((state) => state.closeModal)

  return (
    <AnimatePresence mode="wait">
      {modal?.type === 'create' && (
        <CreateProject key="create-project-modal" onClose={closeModal} />
      )}

      {modal?.type === 'edit' && (
        <EditProject
          key={`edit-project-modal-${modal.project.projectId}`}
          project={modal.project}
          onClose={closeModal}
        />
      )}
      {modal?.type === 'delete' && (
        <DeleteProject
          key={`delete-project-modal-${modal.project.projectId}`}
          project={modal.project}
          onClose={closeModal}
        />
      )}

      {modal?.type === 'description' && (
        <GetDetails
          key="description-modal"
          details={modal.description}
          onClose={closeModal}
        />
      )}

      {modal?.type === 'members' && (
        <GetDetails
          key="members-modal"
          details={modal.members}
          onClose={closeModal}
        />
      )}

      {modal?.type === 'tasks' && (
        <CreateTask
          key="tasks-modal"
          tasks={modal.tasks}
          onClose={closeModal}
        />
      )}
    </AnimatePresence>
  )
}
