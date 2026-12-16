import { z } from "zod";

export const profileSchema = z.object({
  firstName: z.string().trim().min(2, "First name is required"),
  lastName: z.string().trim().min(2, "Last name is required"),
  phone: z.string().trim().min(1, "Phone number is required"),
});

export type ProfileValues = z.infer<typeof profileSchema>;
