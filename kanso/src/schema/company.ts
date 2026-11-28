import {z} from "zod";

export const companyMe = z.object({
    firstName:z.string(),
    lastName:z.string(),
    email:z.string(),
    companyRecommendation:z.object({
        shouldSuggestCompany:z.boolean(),
        suggestedCompanyName:z.string().nullable()
    }).nullable()
})

export const createCompanySchema = z.object({
  name: z.string()
    .min(1, "Name is required")
    .max(150, "Name must be 150 characters or less"),
    
  slug: z.string()
    .min(1, "Slug is required")
    .max(150, "Slug must be 150 characters or less")
    .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Slug must be lowercase alphanumeric with hyphens"),
    
  domain: z.string()
    .max(255, "Domain must be 255 characters or less"),
    
  description: z.string()
    .optional(),
    
  logoUrl: z.string()
    .url("Must be a valid URL")
    .optional(),
})

export const joinCompanySchema = z.object({
  tokenHash:z.string().min(1,"Invitation Link is required").max(64,'The invitation link must be 64 characters or less')
})


export const projectMemberSchema = z.object({
  userId: z.string(),
  firstName: z.string().nullable(),
  lastName: z.string().nullable(),
  email: z.string().nullable(),
  joinedAt: z.coerce.date().nullable(),
})

export const projectSchema = z.object({
  companyId: z.string(),
  projectId: z.string(),
  name: z.string(),
  description: z.string().nullable(),
  projectStatus: z.enum(['ACTIVE', 'ARCHIVED','PENDING_DELETION']),
  createdBy: z.string(),
  key: z.string(),
  inviteCode:z.string(),
  deletionAt:z.string().nullable(),
  members: z.array(projectMemberSchema),
})

export const createProjectSchema = z.object({
  name: z.string().min(1).max(150),
  description: z.string().nullable().optional(),
  inviteCode: z.string().min(1).max(32),
  key: z.string().min(1).max(10),
});
export const editProjectSchema = createProjectSchema.partial();

export const getMembersProject = z.array(
  z.object({
    company: z.string(),
    role: z.enum(['OWNER', 'ADMIN', 'MEMBER']),
    status: z.enum(['ACTIVE', 'PENDING', 'REJECTED']),
    projectName: z.string().nullable(),
    projectDescription: z.string().nullable(),
    projectStatus: z.enum(['ACTIVE', 'ARCHIVED']).nullable(),
    projectId:z.string(),
    joinedAt:z.string()
  })
)
export const editCompanySchema = z.object({
   slug: z.string()
    .min(1, "Slug is required")
    .max(150, "Slug must be 150 characters or less")
    .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Slug must be lowercase alphanumeric with hyphens").optional(),
  domain:z.string().max(255).optional(),
  description:z.string().optional(),
   logoUrl: z.string()
    .url("Must be a valid URL")
    .optional() 
})
const pendingMembers = z.object({
  userId:z.uuid(),
  status: z.enum(['ACTIVE', 'PENDING', 'REJECTED']),
  role: z.enum(['OWNER', 'ADMIN', 'MEMBER']),
  lastName:z.string().nullable(),
  firstName:z.string().nullable(),
  email:z.string().nullable(),
  emailVerifiedAt:z.string()
})
export const linkSchema = z.object({
  pendingMembers:z.array(pendingMembers),
  invitationLink:z.string(),
  expiresAt:z.string()
})