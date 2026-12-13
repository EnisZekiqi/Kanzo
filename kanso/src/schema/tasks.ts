import * as z from "zod";
export const createTaskSchema = z.object({
  projectId:z.uuid("Project ID must be a valid UUID"),
  title: z.string()
    .trim()
    .min(1, "Task title is required")
    .max(200, "Task title must be 200 characters or less"),

  description: z.string()
    .trim()
    .max(1000, "Task description must be 1000 characters or less")
    .nullable().optional(),

  status :z.enum(["TODO", "IN_PROGRESS", "DONE"]).default("TODO"),

  priority: z.enum(["LOW", "MEDIUM", "HIGH", "URGENT"]).default("MEDIUM"),

  assigneeId: z.uuid("Assignee ID must be a valid UUID")
    .optional(),

  dueDate: z.iso.date("Due date must be a valid date")
    .optional(),
});
export const getActiveProjects = z.array(z.object({
    projectId:z.uuid("Project ID must be a valid UUID"),
    projectName:z.string(),
    projectDescription:z.string(),
  members:z.array(z.object({
     memberId:z.string(),
     memberFirstName: z.string(),
     memberLastName: z.string(),
    memberEmail: z.string()
  })),
  tasks:z.array(z.object({
    taskId:z.string(),
    taskTitle:z.string(),
    taskDescription:z.string(),
    taskStatus:z.string(),
    taskPriority:z.string(),
    taskAssigned:z.string().nullable()
  }))
}))
export const getActiveMemberProjects = z.array(z.object({
    projectId:z.uuid("Project ID must be a valid UUID"),
    projectName:z.string(),
    projectDescription:z.string(),
  assignedMember:z.object({
     memberId:z.string(),
     memberFirstName: z.string(),
     memberLastName: z.string(),
    memberEmail: z.string()
  }),
  tasks:z.array(z.object({
    taskId:z.string(),
    taskTitle:z.string(),
    taskDescription:z.string(),
    taskStatus:z.string(),
    taskPriority:z.string(),
    taskAssigned:z.string().nullable(),
    taskDueDate:z.string(),
    taskPosition:z.number()
  }))
}))