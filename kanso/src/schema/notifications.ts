import * as z from "zod";

export const notificationSchema = z.object({
  id: z.uuid("Notification ID must be a valid UUID"),
  recipientId: z.uuid("Recipient ID must be a valid UUID"),
  actorId: z.uuid("Actor ID must be a valid UUID").nullable(),
  companyId: z.uuid("Company ID must be a valid UUID"),
  type: z.string(),
  title: z.string(),
  message: z.string(),
  entityType: z.string().nullable(),
  entityId: z.uuid("Entity ID must be a valid UUID").nullable(),
  readAt: z.iso.datetime().nullable(),
  createdAt: z.iso.datetime(),
});

