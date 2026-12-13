import { API } from '@/api'
import ProjectModalHost from '@/components/modal/ProjectModalHost'
import { useModal } from '@/utils/useModal'
import { useQuery, useQueryClient } from '@tanstack/react-query'
import { createFileRoute } from '@tanstack/react-router'
import { Check, ChevronDown, FolderGit2, Plus, Projector, X } from 'lucide-react'
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import {
  FolderKanban,
  ListTodo,
  Clock3,
  CheckCircle2,
  Search,
  ArrowUpRight,
  UserRound,
} from "lucide-react";
import { useToast } from '@/utils/useToast'
import Toast from '@/components/Toast'
import { ErrorState } from '@/utils/ErrorWrapper'

type TaskStatus = "TODO" | "IN_PROGRESS" | "DONE";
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
const {data:projects,isLoading,error,refetch,isRefetching}=useQuery({
    queryKey:['project-tasks'],
    queryFn:()=>API.task.getProjectsMember()

  })
  const queryClient = useQueryClient()
  const {showToast}=useToast()
 const allTasks = projects?.flatMap((project) => project.tasks ?? []) ?? [];
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("ALL");
  const [openStatus,setOpenStatus]=useState('')
  const [chooseStatus,setChooseStatus]=useState('')
  const [openProject,setOpenProject]=useState('')

  const stats = {
    total: allTasks.length,
    inProgress: allTasks.filter(
      (task) => task.taskStatus === "IN_PROGRESS"
    ).length,
    completed: allTasks.filter(
      (task) => task.taskStatus === "DONE"
    ).length,
  };
  const gatherStrikes = allTasks.reduce((sum, task) => sum + task.taskPosition, 0)
const statusPopupRef = useRef<HTMLDivElement | null>(null)
    useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        openStatus &&
        !statusPopupRef.current?.contains(event.target as Node)
      ) {
        setOpenStatus('')
        setChooseStatus('');
      }
    };

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpenStatus('')
        setChooseStatus('')
      }
    }; 
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, []);

  async function changeStatus(projectId:string,taskId:string) {
    await API.task.changeStatus(chooseStatus,projectId,taskId)
    setOpenStatus('')
    showToast({
      kind:'success',
      message:'Task Status changed successfully'
    })
    await queryClient.invalidateQueries({
        queryKey: ['project-tasks'],
      })
  }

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
  
  
  return(
    <motion.section
    data-lenis-prevent
    initial={{ opacity: 0, y: 12 }}
    animate={{ opacity: 1, y: 0 }}
     transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
    className='flex h-full flex-col gap-8 overflow-visible pb-24 md:pb-8 '>
        <div className="space-y-2">
        <h1 className="text-4xl font-semibold tracking-tight text-copy">
          Tasks
        </h1>

        <p className="max-w-xl text-sm leading-relaxed text-copy-light text-balance">
          Tasks that has been given by Owner & Admin , change the progress and notify them and see how much the project is completed 
        </p>
      </div>
       <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">

        <StatCard
          title="Total tasks"
          value={stats.total}
          icon={<ListTodo size={19} className=''/>}
        />

        <StatCard
          title="In progress"
          value={stats.inProgress}
          icon={<Clock3 size={19} className='text-primary'/>}
        />

        <StatCard
          title="Completed"
          value={stats.completed}
          icon={<CheckCircle2 size={19} className='text-success'/>}
        />
        <StatCard
          title="Strikes"
          value={gatherStrikes}
          icon={<X size={19} className='text-error'/>}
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
            <option value="DONE">Completed</option>
          </select>

        </div>
      </div>

      {/* Project groups */}
      <div className="flex flex-col gap-5">

        {projects?.map((project) => {
          return (
            <div
            onClick={()=>setOpenProject(project.projectId)}
              key={project.projectId}
              className="overflow-visible rounded-2xl border border-border bg-foreground"
            >

              {/* Project information */}
              <div className="flex flex-col justify-between gap-4 border-b border-border p-5 sm:flex-row sm:items-center">

                <div className="flex items-start gap-3">

                  <div className="rounded-xl border border-border bg-background p-3 text-copy">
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


                  <span className="rounded-full  px-3 py-1 text-xs font-medium text-copy-light">
                    Assigned Tasks
                  </span>

                </div>

              </div>

              {/* Task list */}
              <AnimatePresence initial={false}>
              {openProject === project.projectId && (
              <motion.div
                key={project.projectId}
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.25, ease: 'easeInOut' }}
                style={{ overflow: 'hidden' }}
                className="divide-y divide-border bg-background"
              >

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
                    DONE: "bg-emerald-500/10 text-emerald-600",
                  }[task.taskStatus as TaskStatus] ?? "bg-surface text-copy";

                  const priorityStyle = {
                    LOW: "bg-foreground text-copy-light",
                    MEDIUM: "bg-orange-500/10 text-orange-600",
                    HIGH: "bg-red-500/10 text-red-400",
                    URGENT: "bg-red-500/10 text-red-600 border-error",
                  }[task.taskPriority] ?? "bg-surface text-copy";

                  return (
                    <div
                      key={task.taskId ?? `${project.projectId}-${index}`}
                      className="group flex flex-col gap-4 p-5 transition-colors hover:bg-foreground/50 sm:flex-row sm:items-center sm:justify-between"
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
                          <span className="text-xs font-medium text-copy">
                            {project.assignedMember.memberFirstName}{" "}
                            {project.assignedMember.memberLastName}
                          </span>

                          <span className="text-xs text-copy-light">
                            · {task.taskDueDate}
                          </span>

                        </div>

                      </div>

                      <div className="flex items-center relative justify-between gap-4 sm:justify-end">

                        <span className={`rounded-full px-3 py-1.5 text-xs font-semibold ${statusStyle}`}>
                          {task.taskStatus.replace("_", " ")}
                        </span>

                        <button
                        
                          onClick={() => {
                            setOpenStatus(task.taskId)
                            setChooseStatus(task.taskStatus)
                          }}
                          type="button"
                          className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-copy-light transition hover:bg-background hover:text-copy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-copy/30"
                          aria-label={`Change status for ${task.taskTitle}`}
                          aria-expanded={openStatus === task.taskId}
                        >
                          <span className="text-copy-lighter group-hover:text-copy">Change status</span>
                          <ArrowUpRight className="transition-transform duration-200 group-hover:rotate-45" size={18} />
                        </button>
                      <AnimatePresence>
                          {openStatus === task.taskId && (
                            <>
                              
                              <motion.div
                                ref={statusPopupRef}
                                initial={{ opacity: 0, y: -6, scale: 0.98 }}
                                animate={{ opacity: 1, y: 0, scale: 1 }}
                                exit={{ opacity: 0, y: -6, scale: 0.98 }}
                                transition={{ duration: 0.18 }}
                                className="absolute right-0 top-full z-[1000] mt-2 w-48 rounded-xl border border-border bg-background p-2 shadow-xl"
                              >
                                <p className="px-2 pb-2 pt-1 text-xs font-semibold uppercase tracking-wide text-copy-light">
                                  Set task status for <strong className='text-primary font-medium'>{task.taskTitle}</strong>
                                </p>
                                {[
                                  { value: 'TODO', label: 'To do' },
                                  { value: 'IN_PROGRESS', label: 'In progress' },
                                  { value: 'DONE', label: 'Completed' },
                                ].map((status) => (
                                  <button
                                    key={status.value}
                                    type="button"
                                    onClick={() => setChooseStatus(status.value)}
                                    className={`w-full rounded-lg px-3 ${status.value === task.taskStatus && chooseStatus === status.value ? 'bg-foreground ':''} cursor-pointer flex items-center justify-between w-full py-2 text-left text-sm transition hover:bg-foreground ${chooseStatus === status.value ? 'bg-foreground font-semibold text-copy' : 'text-copy-light'}`}
                                  >
                                    {status.label}
                                    { chooseStatus === status.value ? <Check size={16}/>:''}
                                  </button>
                                ))}
                                <div className="mt-2 border-t border-border pt-2">
                                  <button
                                    type="button"
                                    onClick={() => changeStatus(project.projectId,task.taskId)}
                                    className="w-full rounded-lg bg-copy px-3 py-2 text-sm font-semibold text-background transition hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-copy/30"
                                  >
                                    Save status
                                  </button>
                                </div>
                              </motion.div>
                            </>
                          )}
                        </AnimatePresence>
                      </div>

                    </div>
                  );
                })}

              </motion.div>
              )}
              </AnimatePresence>

            </div>
          );
        })}

        {/* Empty state */}
        {allTasks.length === 0 && (
          <div className="rounded-2xl border border-dashed border-border px-6 py-16 text-center">

            <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-foreground text-copy-light">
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
      <Toast/>
  </motion.section>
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

        <div className="rounded-lg bg-background p-2 text-copy-light">
          {icon}
        </div>

      </div>

      <p className="mt-4 text-3xl font-semibold tracking-tight text-copy">
        {value}
      </p>

    </div>
  );
}

function ProjectSummaryCard({
  icon,
  label,
  count,
  tone,
}: {
  icon: ReactNode
  label: string |undefined
  count: number | undefined
  tone: 'completed' | 'neutral' 
}) {
  const toneClasses = {
    completed: 'bg-success/10 text-success',
    neutral: 'bg-primary/10 text-primary',
  }

  return (
    <div className="flex items-center justify-between rounded-2xl border border-border bg-foreground px-4 py-4 shadow-sm sm:px-5">
      <div className="flex items-center gap-3">
        <div className={`flex h-10 w-10 items-center justify-center rounded-xl ${toneClasses[tone]}`}>
          {icon}
        </div>
        <div>
          <p className="text-[10px] md:text-xs font-medium uppercase tracking-wider text-copy-lighter">{label}</p>
          <p className="mt-0.5 text-2xl font-semibold tracking-tight text-copy">{count}</p>
        </div>
      </div>
    </div>
  )
}

  function newFunction() {
const {data:projects,isLoading,error}=useQuery({
    queryKey:['project-tasks'],
    queryFn:()=>API.task.getProjects()

  })

  type ProjectTask = NonNullable<typeof projects>[number]['tasks'][number]
  const { work, taskCount } = projects?.reduce<{
    work: ProjectTask[]
    taskCount: number
  }>((summary, project) => {
    const projectTasks = project.tasks ?? []
    summary.work.push(...projectTasks)
    summary.taskCount += projectTasks.length
    return summary
  }, { work: [], taskCount: 0 }) ?? { work: [], taskCount: 0 }

  const completed = work?.filter((task) => task.taskStatus === 'DONE')
  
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

    return <motion.section
    initial={{ opacity: 0, y: 12 }}
    animate={{ opacity: 1, y: 0 }}
     transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
    className='flex min-h-0 flex-col gap-8 overflow-visible pb-24 md:pb-8'>
      <div className="space-y-2">
        <h1 className="text-4xl font-semibold tracking-tight text-copy">
          Tasks
        </h1>

        <p className="max-w-xl text-sm leading-relaxed text-copy-light text-balance">
          Manage your projects that has tasks here, for each member that is joined in a project ,create tasks for them to complete.
        </p>
        <p className='text-xs text-copy-lighter font-light flex items-center gap-2'>
          <span className='w-1 h-1 bg-primary rounded-full'></span>
          Completed tasks are automatically removed after their due date period,check them and be cautious 
        </p>
      </div>
      <div className="flex w-full flex-col gap-3 xl:flex-row xl:items-center xl:justify-between">
        <div className="grid w-full grid-cols-2 gap-3 md:grid-cols-3 xl:w-auto">
          <ProjectSummaryCard
            label="Total tasks"
            count={taskCount}
            tone="neutral"
            icon={<ListTodo size={19} />}
          />
          <ProjectSummaryCard
            label="Active projects"
            count={projects?.length}
            tone="neutral"
            icon={<FolderGit2 size={19} />}
          />
          <ProjectSummaryCard
            label="Completed"
            tone="completed"
            count={completed?.length}
            icon={<CheckCircle2 size={19} />}
          />
        </div>
        <button
          type="button"
          onClick={() => openModal({
            type: 'tasks',
            tasks: projects ?? [],
          })}
          className="flex w-full shrink-0 items-center justify-center gap-2 rounded-full bg-copy px-5 py-3 text-sm font-semibold text-primary-content shadow-sm transition-all hover:bg-copy/85 hover:shadow-md xl:w-auto"
        >
          <Plus size={18} />Create Task
        </button>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {projects?.map((items) => {
          const completedTasks = items.tasks.filter(
            (task) => task.taskStatus === 'DONE'
          ).length

          const progress = items.tasks.length > 0
            ? Math.round((completedTasks / items.tasks.length) * 100)
            : 0

          return (
            <motion.div
              layout
              key={items.projectId}
              className={`flex min-h-0 w-full flex-col overflow-hidden rounded-2xl border border-border bg-foreground shadow-sm transition-shadow hover:shadow-lg ${openProject === items.projectId && items.tasks.length !== 0
                ? 'h-[340px]'
                : 'h-fit'}`}
            >
              <button
                type="button"
                onClick={() => setOpenProject((current) => current === items.projectId ? '' : items.projectId)}
                className="group flex w-full cursor-pointer items-start justify-between gap-4 p-5 text-left transition-colors hover:bg-background/40"
                aria-expanded={openProject === items.projectId}
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <FolderKanban size={18} className="shrink-0 text-primary" />
                    <h3 className="truncate text-lg font-semibold text-copy">
                      {items.projectName}
                    </h3>
                  </div>

                  <p className="mt-2 line-clamp-2 min-h-10 text-sm leading-5 text-copy-lighter">
                    {items.projectDescription || 'No description provided'}
                  </p>

                  <div className="mt-3 flex items-center gap-2 text-xs text-copy-lighter">
                    <span className="rounded-full bg-background px-2.5 py-1">{items.tasks.length} tasks</span>
                    <span className="rounded-full bg-background px-2.5 py-1">{items.members.length} members</span>
                  </div>
                </div>

                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-border bg-background text-copy-light transition-colors group-hover:text-copy">
                  <ChevronDown
                    className={`transition-transform duration-200 ${openProject === items.projectId ? 'rotate-180' : ''}`}
                    size={17}
                  />
                </div>
              </button>

              <div className="px-5 pb-5">
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-medium text-copy-light">Project progress</span>
                    <span className="font-semibold text-copy">{progress}%</span>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-background">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${progress}%` }}
                      transition={{ duration: 0.5, ease: 'easeOut' }}
                      className="h-full rounded-full bg-primary"
                    />
                  </div>
                </div>
              </div>

              {openProject === items.projectId && (
                <motion.div
                  data-lenis-prevent
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.18, ease: 'easeOut' }}
                  className="min-h-0 w-full flex-1 space-y-3 overflow-y-auto border-t border-border p-4 scrollbar-thumb-primary-dark scrollbar-track-transparent"
                >
                  {items.tasks.length === 0 ? (
                    <div className="w-full rounded-xl border border-dashed border-border bg-background/40 p-6 text-center">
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

                    return (
                      <div
                        key={tasks.taskId ?? `${items.projectId}-${tasks.taskTitle}`}
                        className="w-full rounded-xl border border-border bg-background p-4 transition-colors hover:border-primary/30"
                      >
                        <div className="flex items-start justify-between gap-3">
                          <div className="min-w-0">
                            <h3 className="truncate font-semibold text-copy">{tasks.taskTitle}</h3>
                            {tasks.taskDescription && (
                              <p className="mt-1 line-clamp-2 text-sm leading-relaxed text-copy-lighter">{tasks.taskDescription}</p>
                            )}
                          </div>
                          <span className={`${style.bg} ${style.title} shrink-0 rounded-full px-2.5 py-1 text-[11px] font-semibold`}>
                            {tasks.taskStatus.replace('_', ' ')}
                          </span>
                        </div>

                        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-border pt-3 text-xs">
                          <span className="text-copy-lighter">
                            Priority <strong className="ml-1 text-copy-light">{tasks.taskPriority}</strong>
                          </span>
                          <span className="flex items-center gap-1.5 text-copy-lighter">
                            <UserRound size={13} />
                            {assignedMember ? (
                              <strong className="text-copy-light">
                                {assignedMember.memberFirstName} {assignedMember.memberLastName}
                              </strong>
                            ) : 'Unassigned'}
                          </span>
                        </div>
                      </div>
                    )
                  })}
                </motion.div>
              )}
            </motion.div>
          )
        })}
      </div>
      <Toast/>
      <ProjectModalHost />
    </motion.section>
  }
}
