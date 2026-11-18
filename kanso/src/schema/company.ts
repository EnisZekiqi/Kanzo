import {z} from "zod";

export const companyMe = z.object({
    firstName:z.string(),
    lastName:z.string(),
    email:z.string(),
    companyRecommendation:z.object({
        shouldSuggestCompany:z.boolean(),
        suggestedCompanyName:z.string()
    })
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
