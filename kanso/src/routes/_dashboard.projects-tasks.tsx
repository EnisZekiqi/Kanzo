import { API } from '@/api'
import ProjectModalHost from '@/components/modal/ProjectModalHost'
import { useModal } from '@/utils/useModal'
import { useQuery } from '@tanstack/react-query'
import { createFileRoute } from '@tanstack/react-router'
import { ChevronDown, Plus } from 'lucide-react'
import { useState } from 'react'
import { motion } from 'motion/react'
import {
  FolderKanban,
  ListTodo,
  Clock3,
  CheckCircle2,
  Search,
  ArrowUpRight,
  UserRound,
} from "lucide-react";

type TaskStatus = "TODO" | "IN_PROGRESS" | "COMPLETED";
type TaskPriority = "LOW" | "MEDIUM" | "HIGH";

export const Route = createFileRoute('/_dashboard/projects-tasks')({
  component: RouteComponent,
})

function RouteComponent() {
  const openModal = useModal((state) => state.openModal)
  const [openProject,setOpenProject]=useState('')
  const { session } = Route.useRouteContext()
 const role = session.membership.role
  const canManageTasks = role === 'OWNER' || role === 'ADMIN'
const isMember = role === 'MEMBER'



  if (canManageTasks) {
    return (
    newFunction()
    )
  }
  if (isMember) {
    return(
      memberFunction()
    )
  }

  
function memberFunction() {
const {data:projects,isLoading,error}=useQuery({
    queryKey:['project-tasks'],
    queryFn:()=>API.task.getProjectsMember()

  })
 const allTasks = projects?.flatMap((project) => project.tasks ?? []) ?? [];
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("ALL");

  const stats = {
    total: allTasks.length,
    inProgress: allTasks.filter(
      (task) => task.taskStatus === "IN_PROGRESS"
    ).length,
    completed: allTasks.filter(
      (task) => task.taskStatus === "COMPLETED"
    ).length,
  };
  if (isLoading) {
    return 'Loading...'
  }
  if (error) {
    return 'ERROR...'
  }
  
  
  return(
    <section className='flex min-h-0 flex-col gap-8 overflow-visible pb-8'>
        <div className="space-y-2">
        <h1 className="text-4xl font-semibold tracking-tight text-copy">
          Tasks
        </h1>

        <p className="max-w-xl text-sm leading-relaxed text-copy-light text-balance">
          Tasks that has been given by Owner & Admin , change the progress and notify them and see how much the project is completed 
        </p>
      </div>
       <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">

        <StatCard
          title="Total tasks"
          value={stats.total}
          icon={<ListTodo size={19} />}
        />

        <StatCard
          title="In progress"
          value={stats.inProgress}
          icon={<Clock3 size={19} />}
        />

        <StatCard
          title="Completed"
          value={stats.completed}
          icon={<CheckCircle2 size={19} />}
        />

      </div>

      {/* Tasks heading and filters */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">

        <div className="space-y-1">
          <h2 className="text-xl font-semibold text-copy">
            Assigned to me
          </h2>

          <p className="text-sm text-copy-light">
            Your tasks across all active projects.
          </p>
        </div>

        <div className="flex flex-col gap-2 sm:flex-row">

          <div className="flex items-center gap-2 rounded-xl border border-border bg-background px-3">
            <Search size={16} className="text-copy-light" />

            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search tasks..."
              className="w-full bg-transparent py-2.5 text-sm text-copy outline-none placeholder:text-copy-light sm:w-40"
            />
          </div>

          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="rounded-xl border border-border bg-background px-3 py-2.5 text-sm text-copy outline-none"
          >
            <option value="ALL">All statuses</option>
            <option value="TODO">To do</option>
            <option value="IN_PROGRESS">In progress</option>
            <option value="COMPLETED">Completed</option>
          </select>

        </div>
      </div>

      {/* Project groups */}
      <div className="flex flex-col gap-5">

        {projects?.map((project) => {
          return (
            <div
              key={project.projectId}
              className="overflow-hidden rounded-2xl border border-border bg-foreground"
            >

              {/* Project information */}
              <div className="flex flex-col justify-between gap-4 border-b border-border p-5 sm:flex-row sm:items-center">

                <div className="flex items-start gap-3">

                  <div className="rounded-xl border border-border bg-surface p-3 text-copy">
                    <FolderKanban size={20} />
                  </div>

                  <div className="space-y-1">
                    <h3 className="font-semibold text-copy">
                      {project.projectName}
                    </h3>

                    <p className="text-sm text-copy-light">
                      {project.projectDescription}
                    </p>
                  </div>

                </div>

                <div className="flex items-center gap-3">


                  <span className="rounded-full bg-surface px-3 py-1 text-xs font-medium text-copy-light">
                    Assigned project
                  </span>

                </div>

              </div>

              {/* Task list */}
              <div className="divide-y divide-border bg-background">

                {(project.tasks ?? [])
                  .filter((task) => {
                    const matchesStatus = filter === "ALL" || task.taskStatus === filter;
                    const query = search.trim().toLowerCase();
                    const matchesSearch = !query ||
                      task.taskTitle.toLowerCase().includes(query) ||
                      task.taskDescription?.toLowerCase().includes(query);

                    return matchesStatus && matchesSearch;
                  })
                  .map((task, index) => {

                  const statusStyle = {
                    TODO: "bg-amber-500/10 text-amber-600",
                    IN_PROGRESS: "bg-blue-500/10 text-blue-500",
                    COMPLETED: "bg-emerald-500/10 text-emerald-600",
                  }[task.taskStatus as TaskStatus] ?? "bg-surface text-copy";

                  const priorityStyle = {
                    LOW: "bg-surface text-copy-light",
                    MEDIUM: "bg-orange-500/10 text-orange-600",
                    HIGH: "bg-red-500/10 text-red-500",
                  }[task.taskPriority] ?? "bg-surface text-copy";

                  return (
                    <div
                      key={task.taskId ?? `${project.projectId}-${index}`}
                      className="group flex flex-col gap-4 p-5 transition-colors hover:bg-surface/50 sm:flex-row sm:items-center sm:justify-between"
                    >

                      <div className="min-w-0 flex-1 space-y-2">

                        <div className="flex flex-wrap items-center gap-2">

                          <h4 className="font-semibold text-copy">
                            {task.taskTitle}
                          </h4>

                          <span className={`rounded-full px-2.5 py-1 text-[11px] font-semibold ${priorityStyle}`}>
                            {task.taskPriority}
                          </span>

                        </div>

                        <p className="max-w-2xl text-sm leading-relaxed text-copy-light">
                          {task.taskDescription}
                        </p>

                        <div className="flex items-center gap-2 pt-1">

                          <div className="flex h-7 w-7 items-center justify-center rounded-full bg-surface text-xs font-semibold text-copy">
                            {project.assignedMember.firstName[0]}
                            {project.assignedMember.lastName[0]}
                          </div>

                          <span className="text-xs font-medium text-copy">
                            {project.assignedMember.firstName}{" "}
                            {project.assignedMember.lastName}
                          </span>

                          <span className="text-xs text-copy-light">
                            · Assigned to you
                          </span>

                        </div>

                      </div>

                      <div className="flex items-center justify-between gap-4 sm:justify-end">

                        <span className={`rounded-full px-3 py-1.5 text-xs font-semibold ${statusStyle}`}>
                          {task.taskStatus.replace("_", " ")}
                        </span>

                        <button
                          type="button"
                          className="rounded-lg p-2 text-copy-light transition hover:bg-surface hover:text-copy"
                          aria-label={`View ${task.taskTitle}`}
                        >
                          <ArrowUpRight size={18} />
                        </button>

                      </div>

                    </div>
                  );
                })}

              </div>

            </div>
          );
        })}

        {/* Empty state */}
        {allTasks.length === 0 && (
          <div className="rounded-2xl border border-dashed border-border px-6 py-16 text-center">

            <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-surface text-copy-light">
              <ListTodo size={23} />
            </div>

            <h3 className="font-semibold text-copy">
              No tasks assigned yet
            </h3>

            <p className="mx-auto mt-2 max-w-sm text-sm text-copy-light">
              When an Owner or Admin assigns you a task,
              it will appear here.
            </p>

          </div>
        )}

      </div>
  </section>
  )
}

function StatCard({
  title,
  value,
  icon,
}: {
  title: string;
  value: number;
  icon: React.ReactNode;
}) {
  return (
    <div className="rounded-2xl border border-border bg-foreground p-5">

      <div className="flex items-center justify-between">

        <p className="text-sm font-medium text-copy-light">
          {title}
        </p>

        <div className="rounded-lg bg-surface p-2 text-copy-light">
          {icon}
        </div>

      </div>

      <p className="mt-4 text-3xl font-semibold tracking-tight text-copy">
        {value}
      </p>

    </div>
  );
}

  function newFunction() {
const {data:projects,isLoading,error}=useQuery({
    queryKey:['project-tasks'],
    queryFn:()=>API.task.getProjects()

  })

  const tasks = projects?.filter((project) => project.tasks.length > 0)
  const taskCount = projects?.reduce(
    (count, project) => count + project.tasks.length,
    0,
  )
  const work = tasks?.map((task)=>task.tasks)
  const inProgress = work?.filter((work:any)=>work.taskStatus === 'IN_PROGRESS')

  const progressBadge ={
    TODO:{bg:'bg-primary/20',title:'text-primary'},
    IN_PROGRESS:{bg:'bg-primary',title:'text-primary-content'},
    DONE:{bg:'bg-success/20',title:'text-success'}
  }
if (isLoading) {
    return 'Loading...'
  }
  if (error) {
    return 'ERROR...'
  }

    return <section className='flex min-h-0 flex-col gap-8 overflow-visible pb-8'>
      <div className="space-y-2">
        <h1 className="text-4xl font-semibold tracking-tight text-copy">
          Tasks
        </h1>

        <p className="max-w-xl text-sm leading-relaxed text-copy-light text-balance">
          Manage your projects that has tasks here, for each member that is joined in a project ,create tasks for them to complete.
        </p>
      </div>
      <div className="flex items-center justify-between w-full ">
        <div className="flex items-center gap-2">
          <span className='text-copy-lighter bg-foreground rounded-full p-2 border border-border text-sm flex items-center gap-2'>Tasks <strong className='text-copy'>{taskCount}</strong></span>
          <span className='text-copy-lighter bg-foreground rounded-full p-2 border border-border text-sm flex items-center gap-2'>Projects <strong className='text-copy'>{projects?.length}</strong></span>
          <span className='text-copy-lighter bg-foreground rounded-full p-2 border border-border text-sm flex items-center gap-2'>In Progress <strong className='text-copy'>{inProgress?.length}</strong></span>

        </div>
        <button onClick={() => openModal({
          type: 'tasks',
          tasks: projects ?? [],
        })}
          className='rounded-full flex items-center gap-2 cursor-pointer bg-copy px-6 py-3 hover:bg-copy/80 text-sm font-medium text-primary-content transition-all'>
          <Plus size={18} />Create Task
        </button>
      </div>
      <div className="grid grid-cols-2 lg:grid-cols-2 gap-4 justify-items-center">
        {projects?.map((items) => (
          <motion.div
            key={items.projectId}
            className={`bg-foreground flex min-h-0 w-full max-w-xl flex-col rounded-2xl border border-border p-4 space-y-4 ${openProject === items.projectId && items.tasks.length !== 0
                ? 'h-[310px] overflow-hidden'
                : 'h-fit'}`}
          >
            <button
              type="button"
              onClick={() => setOpenProject((current) => current === items.projectId ? '' : items.projectId)}
              className="flex hover:bg-background/50 transition-all duration-100 w-full cursor-pointer items-start justify-between text-left"
              aria-expanded={openProject === items.projectId}
            >
              <div className="flex w-full items-start justify-between">
                <div className="min-w-0">
                  <h3 className="truncate text-xl font-semibold text-copy">
                    {items.projectName}
                  </h3>

                  <p className="mt-1 line-clamp-2 text-sm text-copy-lighter">
                    {items.projectDescription || 'No description provided'}
                  </p>
                </div>

                <ChevronDown
                  className={`transition-transform text-copy ${openProject === items.projectId ? 'rotate-180' : ''}`}
                  size={18} />
              </div>
            </button>
            <div className="flex items-center gap-2 text-xs text-copy-lighter">
              <span>{items.tasks.length} tasks</span>
              <span>·</span>
              <span>{items.members.length} members</span>
            </div>

            {openProject === items.projectId && (
              <motion.div
                data-lenis-prevent
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.18, ease: 'easeOut' }}
                className="min-h-0 w-full flex-1 scrollbar-thumb-primary-dark scrollbar-track-transparent  space-y-4 overflow-y-auto pr-1"
              >
                {items.tasks.length === 0 ? (
                  <div className="w-full rounded-xl border border-dashed border-border p-6 text-center">
                    <p className="text-sm text-copy-lighter">No tasks yet</p>
                    <button
                      type="button"
                      onClick={() => openModal({ type: 'tasks', tasks: projects ?? [] })}
                      className="mt-2 cursor-pointer text-sm font-medium text-primary hover:underline"
                    >
                      Create the first task
                    </button>
                  </div>
                ) : items.tasks.map((tasks) => {
                  const style = progressBadge[tasks.taskStatus as keyof typeof progressBadge] ?? progressBadge.TODO
                  const assignedMember = tasks.taskAssigned
                    ? items.members.find(
                      (member) => member.memberId === tasks.taskAssigned
                    )
                    : undefined
                  const completedTasks = items.tasks.filter(
                    (task) => task.taskStatus === 'DONE'
                  ).length

                  const progress = items.tasks.length > 0
                    ? Math.round((completedTasks / items.tasks.length) * 100)
                    : 0
                  return (
                    <div key={tasks.taskTitle} className='bg-background border border-dashed border-primary/30 w-full p-2 rounded-xl flex flex-col items-start gap-2'>
                      <h3 className='text-xl text-copy-light font-medium '>{tasks.taskTitle}</h3>
                      <p className='text-copy-lighter text-sm'>{tasks.taskDescription}</p>
                      <span className={`${style.bg} ${style.title} rounded-2xl p-1 text-xs`}>{tasks.taskStatus}</span>
                      <span className="text-sm text-copy-lighter">
                        {assignedMember ? (
                          <>
                            Assigned to:{' '}
                            <strong className="text-copy">
                              {assignedMember.memberFirstName}{' '}
                              {assignedMember.memberLastName}
                            </strong>
                          </>
                        ) : (
                          'Unassigned'
                        )}
                      </span>
                      <div className="w-full space-y-1">
                        <div className="flex justify-between text-xs text-copy-lighter">
                          <span>Progress</span>
                          <span>{progress}%</span>
                        </div>

                        <div className="h-1.5 overflow-hidden rounded-full bg-background">
                          <div
                            className="h-full rounded-full bg-primary transition-all"
                            style={{ width: `${progress}%` }} />
                        </div>
                      </div>
                    </div>
                  )
                })}
              </motion.div>
            )}
          </motion.div>
        ))}
      </div>
      <ProjectModalHost />
    </section>
  }
}
