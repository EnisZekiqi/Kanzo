import * as z from "zod";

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
