import { z } from "zod";

export const deletionRequestInputSchema = z.object({
  email: z.string().trim().email("Please provide a valid email address"),
  reason: z.string().trim().max(1000).optional(),
});

export type DeletionRequestInput = z.infer<typeof deletionRequestInputSchema>;
