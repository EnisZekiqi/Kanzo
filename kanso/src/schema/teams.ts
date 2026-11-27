import * as z from "zod";

const paginationSchema=z.object({
  page:z.number(),
  limit:z.number(),
  total:z.number(),
  totalPages:z.number()
})

const teamMemberSchema = z.object({
  memberId: z.string(),
  companyId: z.string(),

  firstName: z.string(),
  lastName: z.string(),
  email: z.string().email(),

  role: z.enum(["OWNER","ADMIN","MEMBER"]),

  status: z.enum(["ACTIVE","PENDING","REJECTED"]),

  joinedAt: z.string().datetime(),
});

export const teamSchema = z.array(teamMemberSchema);
export const wholeSchema = z.object({
  team:teamSchema,
  pagination:paginationSchema
})

const completitionSchema = z.object({
    statusCounts: z.array(z.object({
      taskStatus: z.enum(['TODO', 'IN_PROGRESS', 'DONE']),
      count: z.number(),
    })),
  })

const deadline = z.object({
taskId:z.string(),
taskTitle:z.string(),
taskDescription:z.string(),
taskStatus:z.enum(['TODO','IN_PROGRESS','DONE']),
taskPriority:z.enum(["LOW", "MEDIUM", "HIGH", "URGENT"]),
taskAssigned:z.string(),
taskDueDate:z.string(),
taskPosition:z.number()
}) 
const projects = z.object({
  projectId: z.string(),
  projectName: z.string(),
  projectsDescription: z.string(),
  joinedAt: z.string().nullable(),
  taskCount:z.number(),
})
const deadlineSchemaArray = z.array(deadline)
const projectsSchemaArray = z.array(projects)

export const memberDashboardSchema = z.object({
  completion: completitionSchema,
  deadlines:deadlineSchemaArray,
  projects:projectsSchemaArray
})

const adminTaskSchema = z.object({
  id: z.string(),
  projectId: z.string(),
  title: z.string(),
  description: z.string(),
  status: z.enum(['TODO', 'IN_PROGRESS', 'DONE']),
  priority: z.enum(['LOW', 'MEDIUM', 'HIGH', 'URGENT']),
  createdBy: z.string(),
  assigneeId: z.string(),
  dueDate: z.string(),
  position: z.number(),
  completedAt: z.string().nullable(),
  createdAt: z.string(),
  updatedAt: z.string(),
})

const companyMemberSchema = z.object({
  id: z.string(),
  companyId: z.string(),
  userId: z.string(),
  role: z.enum(['OWNER', 'ADMIN', 'MEMBER']),
  status: z.enum(['ACTIVE', 'PENDING', 'REJECTED']),
  joinedAt: z.string(),
  createdAt: z.string(),
  updatedAt: z.string(),
})

export const adminDashboardSchema = z.object({
  completion: z.array(z.object({
    tasks: adminTaskSchema,
    company_members: companyMemberSchema,
  })),
  attention: z.array(z.object({
    projectName: z.string(),
    projectStatus: z.string(),
    tasksTitle: z.string(),
    taskStatus: z.enum(['TODO', 'IN_PROGRESS', 'DONE']),
    tasksDueDate: z.string(),
    companyId: z.string(),
  })),
  activity: z.array(z.object({
    taskId: z.string(),
    taskTitle: z.string(),
    taskStatus: z.enum(['TODO', 'IN_PROGRESS', 'DONE']),
    taskUpdatedAt: z.string(),
    projectName: z.string(),
    companyId: z.string(),
  })),
})
