import {z} from "zod";

export const passwordSchema = z
  .string()
  .min(8, "Password must be at least 8 characters")
  .regex(/[A-Z]/, "Password must contain an uppercase letter")
  .regex(/[a-z]/, "Password must contain a lowercase letter")
  .regex(/[0-9]/, "Password must contain a number")
  .regex(/[^A-Za-z0-9]/, "Password must contain a special character");

export const registerSchema = z.object({
  firstName: z.string().min(2).max(100),
  lastName: z.string().min(2).max(100),
  email: z.string().email("Enter a valid email address, such as name@example.com"),
  password: passwordSchema,
});

export const registerResultSchema = z.object({
  data: z.object({
    id: z.uuid(),
  }),
  message: z.string(),
  statusCode: z.literal(201),
  success: z.literal(true),
});

export const verifySchema = z.object({
   code:z.string().length(6, "Verification code must be 6 characters")
})

export const loginSchema = z.object({
  email: z.string().email("Enter a valid email address, such as name@example.com"),
  password: z.string().min(1, "Password is required"),
});

const optionalText = z.preprocess(
  (value) => value === '' ? undefined : value,
  z.string().min(1).max(100).optional()
)

export const editUserSchema = z.object({
  firstName: optionalText,
  lastName: optionalText,
  currentPassword: z.preprocess(
    (value) => value === '' ? undefined : value,
    z.string().optional()
  ),
  newPassword: z.preprocess(
    (value) => value === '' ? undefined : value,
    passwordSchema.optional()
  ),
}).superRefine((data, ctx) => {
  if (data.newPassword && !data.currentPassword) {
    ctx.addIssue({
      code: 'custom',
      path: ['currentPassword'],
      message: 'Current password is required when changing password',
    })
  }

  if (Object.values(data).every((value) => value === undefined)) {
    ctx.addIssue({
      code: 'custom',
      message: 'At least one setting must be supplied',
    })
  }
})

const membershipSchema = z.object({
  membershipId: z.string(),
  companyId: z.string(),
  companyName: z.string(),
  companySlug: z.string().nullable(),
  role: z.enum(['OWNER', 'ADMIN', 'MEMBER']),
  logoUrl: z.string().nullable(),
  status: z.enum(['ACTIVE', 'PENDING', 'REJECTED']),
  firstName: z.string(),
  lastName: z.string(),
  email: z.string(),
  emailVerifiedAt: z.iso.datetime(),
  createdAt: z.iso.datetime(),
})

export const sessionSchema = z.union([
  z.object({
    authenticated: z.boolean(),
    stage: z.literal('dashboard'),
    userId: z.uuid(),
    membership: membershipSchema,
  }),

  z.object({
    authenticated: z.boolean(),
    stage: z.string(),
    userId: z.uuid().optional(),
    membership: membershipSchema.optional(),
  }),
])
