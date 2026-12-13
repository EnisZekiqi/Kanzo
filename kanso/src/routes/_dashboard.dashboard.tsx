import { API } from '@/api'
import { useQuery } from '@tanstack/react-query'
import { createFileRoute, Link } from '@tanstack/react-router'
import { motion } from 'motion/react'
import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts'
import { ArrowRight, CheckCircle2, CircleAlert, FolderGit2, ListTodo, Timer, Activity } from 'lucide-react'
import { ErrorState } from '@/utils/ErrorWrapper'
export const Route = createFileRoute('/_dashboard/dashboard')({
  component: RouteComponent,
})

function RouteComponent() {

  const { session } = Route.useRouteContext()
  const user = session?.membership
  const role = session?.membership.role

  return (
    <motion.section
    initial={{ opacity: 0, y: 12 }}
    animate={{ opacity: 1, y: 0 }}
     transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
    className="flex h-full flex-col gap-8 overflow-y-auto pb-8">
      <div className="space-y-1.5">
    <h1 className="text-4xl font-semibold tracking-tight text-copy">
      Welcome back, <strong className='font-semibold text-copy'>{user.firstName} {user.lastName}</strong>
    </h1>
    <p className="max-w-xl text-sm leading-relaxed text-copy-light text-balance">
      Here’s what’s happening across your workspace today.
    </p>
  </div>
    {role === 'OWNER' ? <AdminDashboard/> : <MemberDashboard/>}
    </motion.section>
  )
}
function MemberDashboard() {

  const {data:member,isLoading,error}=useQuery({
    queryKey:['member-dashboard'],
    queryFn:()=>API.team.getMemberDashboard()
  })

  const deadlines = member?.deadlines
  const projects = member?.projects

  const style = {
    LOW:{bg:'bg-background',text:'text-copy-light'},
    MEDIUM:{bg:'bg-orange-500/10',text:'text-orange-600'},
    HIGH:{bg:'bg-red-500/10',text:'text-red-400'},
    URGENT:{bg:'bg-red-500/10',text:'text-red-600 border-error'},
  }

  if (isLoading) {
    return 'Loading...'
  }
  if (error) {
  return (
    <p className="text-error">
      Failed to load your dashboard. Please try again.
    </p>
  )
}

  const statusCounts = member?.completion?.statusCounts ?? []
  const totalAssigned = statusCounts.reduce((total, item) => total + item.count, 0)
  const completed = statusCounts.find((item) => item.taskStatus === 'DONE')?.count ?? 0
  const inProgress = statusCounts.find((item) => item.taskStatus === 'IN_PROGRESS')?.count ?? 0
  const todo = statusCounts.find((item) => item.taskStatus === 'TODO')?.count ?? 0
  const completionRate = totalAssigned === 0
    ? 0
    : Math.round((completed / totalAssigned) * 100)

  const chartData = statusCounts.map((item) => ({
    name: item.taskStatus === 'TODO'
      ? 'To do'
      : item.taskStatus === 'IN_PROGRESS'
        ? 'In progress'
        : 'Completed',
    value: item.count,
    color: item.taskStatus === 'TODO'
      ? '#94a3b8'
      : item.taskStatus === 'IN_PROGRESS'
        ? '#f59e0b'
        : '#22c55e',
  }))

  return(
    <motion.section
     initial={{ opacity: 0, y: 12 }}
    animate={{ opacity: 1, y: 0 }}
     transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
    className='flex flex-col items-start gap-8'>
      <div className="w-full rounded-3xl border border-border bg-foreground p-6 shadow-sm">
        <div className="mb-6">
          <h2 className="text-lg font-semibold text-copy">Your task overview</h2>
          <p className="text-sm text-copy-light">A quick look at your assigned work.</p>
        </div>

        <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
          <div className="flex flex-col items-center gap-8 sm:flex-row sm:items-center">
            <div className="relative h-56 w-56 shrink-0">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={chartData}
                  dataKey="value"
                  nameKey="name"
                  innerRadius={68}
                  outerRadius={94}
                  paddingAngle={4}
                  stroke="none"
                >
                  {chartData.map((entry) => (
                    <Cell key={entry.name} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    borderRadius: '12px',
                    border: '1px solid var(--color-border)',
                    backgroundColor: 'var(--color-foreground)',
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
            <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
              <strong className="text-3xl font-semibold text-copy">{totalAssigned}</strong>
              <span className="text-xs text-copy-light">assigned</span>
            </div>
            </div>

            <div className="grid w-full gap-3 sm:max-w-sm">
              <div className="flex items-center justify-between rounded-2xl bg-background p-4">
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="text-success" size={20} />
                  <span className="text-sm text-copy">Completed</span>
                </div>
                <strong className="text-copy">{completed}</strong>
              </div>
              <div className="flex items-center justify-between rounded-2xl bg-background p-4">
                <div className="flex items-center gap-3">
                  <Timer className="text-warning" size={20} />
                  <span className="text-sm text-copy">In progress</span>
                </div>
                <strong className="text-copy">{inProgress}</strong>
              </div>
              <div className="flex items-center justify-between rounded-2xl bg-background p-4">
                <div className="flex items-center gap-3">
                  <ListTodo className="text-copy-light" size={20} />
                  <span className="text-sm text-copy">Total assigned</span>
                </div>
                <strong className="text-copy">{totalAssigned}</strong>
              </div>
            </div>
          </div>

          <aside className="rounded-2xl bg-background p-5">
            <div className="mb-6 flex items-start justify-between gap-4">
              <div>
                <h3 className="font-semibold text-copy">Your progress</h3>
                <p className="mt-1 text-sm text-copy-light">Keep moving forward.</p>
              </div>
              <span className="text-2xl font-semibold text-copy">{completionRate}%</span>
            </div>

            <div className="mb-6 h-3 overflow-hidden rounded-full bg-foreground">
              <div
                className="h-full rounded-full bg-success transition-all duration-500"
                style={{ width: `${completionRate}%` }}
              />
            </div>

            <div className="space-y-4 text-sm">
              <div className="flex items-center justify-between text-copy-light">
                <span>Completed tasks</span>
                <strong className="text-copy">{completed} of {totalAssigned}</strong>
              </div>
              <div className="flex items-center justify-between text-copy-light">
                <span>Remaining tasks</span>
                <strong className="text-copy">{Math.max(totalAssigned - completed, 0)}</strong>
              </div>
              <div className="flex items-center justify-between text-copy-light">
                <span>To do</span>
                <strong className="text-copy">{todo}</strong>
              </div>
            </div>
          </aside>
        </div>
      </div>
      <div className="flex w-full flex-col items-start gap-5 rounded-3xl border border-border bg-foreground p-6 shadow-sm">
        <div className="flex w-full items-center justify-between">
          <div>
            <h3 className="text-xl font-semibold text-copy">Upcoming deadlines</h3>
            <p className="mt-1 text-sm text-copy-light">Stay on top of your next tasks.</p>
          </div>
          <Link className="text-sm group text-copy-lighter flex transition-all duration-300 items-center gap-1 transition-colors duration-300 hover:text-copy" to="/tasks">
            View all
            <ArrowRight size={16} className='roat group-hover:rotate-40'/>
          </Link>
        </div>
        {deadlines?.length ? deadlines.map((task) => {
          const colors = style[task.taskPriority]

          return (
            <div key={task.taskId} className="flex w-full items-center justify-between gap-4 rounded-2xl bg-background p-4">
              <div className="flex min-w-0 items-center gap-4">
                <span className="shrink-0 rounded-xl  p-1.5 text-copy">
                  <FolderGit2 size={16} />
                </span>
                <div className="min-w-0 space-y-1">
                  <h4 className="truncate text-base font-semibold text-copy">{task.taskTitle}</h4>
                  <p className="truncate text-sm text-copy-lighter">
                    {task.taskDescription || 'No description provided.'}
                  </p>
                </div>
              </div>
              <div className="shrink-0 space-y-2 text-right">
                <span className={`${colors.bg} ${colors.text} inline-block rounded-full px-2.5 py-1 text-xs font-medium`}>
                  {task.taskPriority}
                </span>
                <p className="text-xs text-copy-lighter">
                  {new Date(task.taskDueDate).toLocaleDateString()}
                </p>
              </div>
            </div>
          )
        }) : (
          <div className="w-full rounded-2xl bg-background p-6 text-center">
            <p className="text-sm text-copy-light">You have no upcoming deadlines.</p>
          </div>
        )}
      </div>
      <div className="flex w-full flex-col items-start gap-5 rounded-3xl border border-border bg-foreground p-6 shadow-sm">
        <div className="flex w-full items-center justify-between">
          <div>
            <h3 className="text-xl font-semibold text-copy">My projects</h3>
            <p className="mt-1 text-sm text-copy-light">Check your current projects</p>
          </div>
          <Link className="text-sm group text-copy-lighter flex transition-all duration-300 items-center gap-1 transition-colors duration-300 hover:text-copy" to="/projects">
            View all
            <ArrowRight size={16} className='roat group-hover:rotate-40'/>
          </Link>
        </div>
        {projects?.length ? projects.map((project) => {
          return (
            <div key={project.projectId} className="flex w-full items-center justify-between gap-4 rounded-2xl bg-background p-4">
              <div className="flex min-w-0 items-center gap-4">
                <span className="shrink-0 rounded-xl  p-1.5 text-copy">
                  <FolderGit2 size={16} />
                </span>
                <div className="min-w-0 space-y-1">
                  <h4 className="truncate text-base font-semibold text-copy">{project.projectName}</h4>
                  <p className="truncate text-sm text-copy-lighter">
                    {project.projectsDescription || 'No description provided.'}
                  </p>
                  <span className='flex items-center text-copy-lighter text-xs gap-2'>
                    <strong className='text-copy'>{project.taskCount} </strong>tasks
                  </span>
                </div>
              </div>
              <div className="shrink-0 space-y-2 text-right">
                <span className={` bg-success/10 text-success inline-block rounded-full px-2.5 py-1 text-xs font-medium`}>
                  Active
                </span>
                <p className="text-xs flex items-center gap-2 text-copy-lighter">
                  Joined at: <strong className='text-copy'>{project.joinedAt ? new Date(project.joinedAt).toLocaleDateString() : '—'}</strong>
                </p>
              </div>
            </div>
          )
        }) : (
          <div className="w-full rounded-2xl bg-background p-6 text-center">
            <p className="text-sm text-copy-light">You haven't joined on any projects.</p>
          </div>
        )}
      </div>
    </motion.section>
  )
}
function AdminDashboard() {

  const {data:admin,isLoading,error,refetch,isRefetching}=useQuery({
    queryKey:['admin-dashboard'],
    queryFn:()=>API.team.getAdminDashboard()
  })
  if (isLoading) {
    return 'Loading...'
  }
  if (error) {
  return (
     <ErrorState
          variant="page"
          title="Failed to load the dashboard"
          message="There was a problem connection to the server.Retry to check again"
          onRetry={refetch}
          error={error}
          isRetrying={isRefetching}
        />
  )
}

  const completedTasks = admin?.completion.filter(({ tasks }) => tasks.status === 'DONE').length ?? 0
  const inProgressTasks = admin?.completion.filter(({ tasks }) => tasks.status === 'IN_PROGRESS').length ?? 0
  const todoTasks = admin?.completion.filter(({ tasks }) => tasks.status === 'TODO').length ?? 0
  const totalTasks = completedTasks + inProgressTasks + todoTasks
  const completionRate = totalTasks === 0 ? 0 : Math.round((completedTasks / totalTasks) * 100)

  const formatDate = (date: string) => new Date(date).toLocaleDateString(undefined, {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  })

  const statusStyles = {
    TODO: 'bg-amber-500/10 text-amber-600',
    IN_PROGRESS: 'bg-primary/15 text-primary',
    DONE: 'bg-success/15 text-success',
  }

  return(
    <motion.section 
     initial={{ opacity: 0, y: 12 }}
    animate={{ opacity: 1, y: 0 }}
     transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
    className="flex w-full flex-col gap-8">
      <div className="rounded-3xl border border-border bg-foreground p-6 shadow-sm">
        <div className="mb-6 flex items-start justify-between gap-4">
          <div>
            <h2 className="text-xl font-semibold text-copy">Completion this month</h2>
            <p className="mt-1 text-sm text-copy-light">A quick overview of workspace task progress.</p>
          </div>
          <span className="text-3xl font-semibold text-copy">{completionRate}%</span>
        </div>

        <div className="mb-6 h-3 overflow-hidden rounded-full bg-background">
          <div className="h-full rounded-full bg-success transition-all duration-500" style={{ width: `${completionRate}%` }} />
        </div>

        <div className="grid gap-3 sm:grid-cols-3">
          {[
            { label: 'Completed', value: completedTasks, icon: CheckCircle2, color: 'text-success' },
            { label: 'In progress', value: inProgressTasks, icon: Timer, color: 'text-warning' },
            { label: 'To do', value: todoTasks, icon: ListTodo, color: 'text-copy-light' },
          ].map(({ label, value, icon: Icon, color }) => (
            <div key={label} className="rounded-2xl bg-background p-4">
              <div className="mb-3 flex items-center gap-2">
                <Icon size={18} className={color} />
                <span className="text-sm text-copy-light">{label}</span>
              </div>
              <strong className="text-2xl text-copy">{value}</strong>
            </div>
          ))}
        </div>
      </div>

      <div className="grid gap-8 xl:grid-cols-2">
        <div className="rounded-3xl border border-border bg-foreground p-6 shadow-sm">
          <div className="mb-5 flex items-center gap-3">
            <CircleAlert className="text-warning" size={20} />
            <div>
              <h2 className="text-xl font-semibold text-copy">Projects requiring attention</h2>
              <p className="mt-1 text-sm text-copy-light">Tasks that may need a closer look.</p>
            </div>
          </div>

          <div className="space-y-3">
            {admin?.attention.length ? admin.attention.slice(0,5).map((item) => (
              <div key={`${item.companyId}-${item.tasksTitle}`} className="flex items-center justify-between gap-4 rounded-2xl bg-background p-4">
                <div className="min-w-0">
                  <p className="truncate font-medium text-copy">{item.tasksTitle}</p>
                  <p className="mt-1 truncate text-sm text-copy-light">{item.projectName}</p>
                </div>
                <div className="shrink-0 text-right">
                  <span className={`${statusStyles[item.taskStatus]} inline-block rounded-full px-2.5 py-1 text-xs font-medium`}>
                    {item.taskStatus.replace('_', ' ')}
                  </span>
                  <p className="mt-2 text-xs text-copy-lighter">Due {formatDate(item.tasksDueDate)}</p>
                </div>
              </div>
            )) : (
              <p className="rounded-2xl bg-background p-6 text-center text-sm text-copy-light">Everything is on track.</p>
            )}
          </div>
        </div>

        <div className="rounded-3xl border border-border bg-foreground p-6 shadow-sm">
          <div className="mb-5 flex items-center gap-3">
            <Activity className="text-primary" size={20} />
            <div>
              <h2 className="text-xl font-semibold text-copy">Recent workspace activity</h2>
              <p className="mt-1 text-sm text-copy-light">The latest task updates from your workspace.</p>
            </div>
          </div>

          <div className="space-y-3">
            {admin?.activity.length ? admin.activity.slice(0,5).map((item) => (
              <div key={`${item.taskId}-${item.taskUpdatedAt}`} className="flex items-start justify-between gap-4 rounded-2xl bg-background p-4">
                <div className="min-w-0">
                  <p className="truncate font-medium text-copy">{item.taskTitle}</p>
                  <p className="mt-1 truncate text-sm text-copy-light">{item.projectName}</p>
                </div>
                <div className="shrink-0 text-right">
                  <span className={`${statusStyles[item.taskStatus]} inline-block rounded-full px-2.5 py-1 text-xs font-medium`}>
                    {item.taskStatus.replace('_', ' ')}
                  </span>
                  <p className="mt-2 text-xs text-copy-lighter flex items-center gap-2">Updated At:<strong>{formatDate(item.taskUpdatedAt)}</strong></p>
                </div>
              </div>
            )) : (
              <p className="rounded-2xl bg-background p-6 text-center text-sm text-copy-light">No recent activity yet.</p>
            )}
          </div>
        </div>
      </div>
    </motion.section>
  )
}
