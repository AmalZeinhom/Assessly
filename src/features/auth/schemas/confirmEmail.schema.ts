import z from "zod";

export const confirmEmailSchema = z.object({
  email: z.string().trim().min(1, "Invalid email address").max(100),
  code: z
    .string() //using string instead of number because the code can start with 0
    .length(6, "Verification code must be 6 digits")
    .regex(/^\d{6}$/, "Verification code must contain only numbers"),
});

export type ConfirmEmailValues = z.infer<typeof confirmEmailSchema>