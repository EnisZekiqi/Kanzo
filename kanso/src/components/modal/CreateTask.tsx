import { API } from "@/api";
import { useToast } from "@/utils/useToast";
import { zodResolver } from "@hookform/resolvers/zod";
import { useQueryClient, useMutation } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import type { z } from "zod";
import ModalShell from "./ModalShell";
import { createTaskSchema } from "@/schema/tasks";
import type { CreateTask as CreateTaskPayload, GetActiveProjects } from "@/api/tasks";
import { useState } from "react";

type CreateTaskProps = {
  tasks: GetActiveProjects
  onClose: () => void
}

type CreateTaskFormInput = z.input<typeof createTaskSchema>

const CreateTask = ({tasks,onClose}: CreateTaskProps) => {
    const [choosen,setChoosen]=useState(tasks[0]?.projectName ?? '')
     const taskForm = useForm<CreateTaskFormInput, unknown, CreateTaskPayload>({
  resolver: zodResolver(createTaskSchema),
  mode: "onBlur",
   criteriaMode: "all", 
});
 const queryClient = useQueryClient()
const {showToast}=useToast()
console.log(tasks)
const mutationTask =useMutation({
    mutationFn: async (task: CreateTaskPayload) => {
      const response = await API.task.createTask(task)
      return response
    },
    onSuccess:async()=>{
      onClose()
      showToast({
         kind:'success',
        message:'Task created successfully!'
      })
      await queryClient.invalidateQueries({
        queryKey: ['project-tasks'],
      })
    },
    onError: (error) => {
      console.error("API Error:", error)
      return
    }
})


const members = tasks.find((task) => task.projectName === choosen)?.members ?? []
const projectIdField = taskForm.register("projectId")
const uniqueMembers = Array.from(new Set(members))
console.log(uniqueMembers)

    return ( 
     <ModalShell
  title="Create Task"
  description="Select an active project and assign a team member to this task."
  onClose={onClose}
>
  <form
    onSubmit={taskForm.handleSubmit((task) => mutationTask.mutate(task))}
    className="flex w-full flex-col gap-5"
  >
    {/* Project Selection */}
    <div className="flex flex-col gap-1.5">
      <label htmlFor="select-project-name" className="text-sm font-medium text-copy">
        Select Active Project
      </label>
      <select
        id="select-project-name"
        {...projectIdField}
        onChange={(event) => {
          projectIdField.onChange(event);
          const selectedProject = tasks.find((task) => task.projectId === event.target.value);
          setChoosen(selectedProject?.projectName ?? "");
        }}
        className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm text-copy outline-none transition focus:border-primary focus:ring-4 focus:ring-primary/10"
      >
        <option value="" disabled>
          Choose a project...
        </option>
        {tasks.map((task) => (
          <option key={task.projectId} value={task.projectId}>
            {task.projectName}
          </option>
        ))}
      </select>
    </div>

    {/* Task Title */}
    <div className="flex flex-col gap-1.5">
      <label htmlFor="create-task-title" className="text-sm font-medium text-copy">
        Task Title
      </label>
      <input
        {...taskForm.register("title")}
        autoComplete="off"
        id="create-task-title"
        type="text"
        placeholder="e.g. Design landing page wireframe"
        className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm text-copy outline-none transition focus:border-primary focus:ring-4 focus:ring-primary/10"
      />
      {taskForm.formState.errors.title && (
        <p className="text-xs text-error">{taskForm.formState.errors.title.message}</p>
      )}
    </div>

    {/* Task Description */}
    <div className="flex flex-col gap-1.5">
      <label htmlFor="create-task-description" className="text-sm font-medium text-copy">
        Task Description
      </label>
      <textarea
        {...taskForm.register("description")}
        id="create-task-description"
        rows={3}
        placeholder="Add details, acceptance criteria, or notes..."
        className="w-full resize-none rounded-xl border border-border bg-background px-4 py-3 text-sm text-copy outline-none transition focus:border-primary focus:ring-4 focus:ring-primary/10"
      />
    </div>

    {/* Status & Priority (2-Column Grid) */}
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
      <div className="flex flex-col gap-1.5">
        <label htmlFor="create-task-status" className="text-sm font-medium text-copy">
          Status
        </label>
        <select
          id="create-task-status"
          {...taskForm.register("status")}
          className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm text-copy outline-none transition focus:border-primary focus:ring-4 focus:ring-primary/10"
        >
          <option value="TODO">To Do</option>
          <option value="IN_PROGRESS">In Progress</option>
          <option value="DONE">Done</option>
        </select>
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="create-task-priority" className="text-sm font-medium text-copy">
          Priority
        </label>
        <select
          id="create-task-priority"
          {...taskForm.register("priority")}
          className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm text-copy outline-none transition focus:border-primary focus:ring-4 focus:ring-primary/10"
        >
          <option value="LOW">Low</option>
          <option value="MEDIUM">Medium</option>
          <option value="HIGH">High</option>
          <option value="URGENT">Urgent</option>
        </select>
      </div>
    </div>

    {/* Assignee & Due Date (2-Column Grid) */}
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
      <div className="flex flex-col gap-1.5">
        <label htmlFor="create-task-assignee" className="text-sm font-medium text-copy">
          Assign To
        </label>
        <select
          id="create-task-assignee"
          {...taskForm.register("assigneeId")}
          className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm text-copy outline-none transition focus:border-primary focus:ring-4 focus:ring-primary/10"
        >
          <option value="">Unassigned</option>
          {uniqueMembers.map((member) => (
            <option key={member.memberId} value={member.memberId}>
              {member.memberFirstName} {member.memberLastName}
            </option>
          ))}
        </select>
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="create-task-due-date" className="text-sm font-medium text-copy">
          Due Date
        </label>
        <input
          id="create-task-due-date"
          type="date"
          {...taskForm.register("dueDate")}
          className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm text-copy outline-none transition focus:border-primary focus:ring-4 focus:ring-primary/10"
        />
      </div>
    </div>

    {/* Action Footer */}
    <div className="mt-2 flex items-center justify-end gap-3 border-t border-border pt-4">
      <button
        type="button"
        onClick={onClose}
        className="rounded-xl border border-border bg-background px-4 py-2.5 text-sm font-medium text-copy transition hover:bg-border/40"
      >
        Cancel
      </button>
      <button
        type="submit"
        disabled={mutationTask.isPending}
        className="rounded-xl bg-primary px-5 py-2.5 text-sm font-medium text-white transition hover:opacity-90 disabled:opacity-50"
      >
        {mutationTask.isPending ? "Creating..." : "Create Task"}
      </button>
    </div>
  </form>
</ModalShell>
     );
}
 
export default CreateTask;
