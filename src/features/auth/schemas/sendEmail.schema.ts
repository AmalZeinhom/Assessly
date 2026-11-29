import z from "zod";

export const sendEmailSchema = z.object({
    email: z.string().trim().min(1, 'Email address is required').max(100),
})

export type SendEmailValues = z.infer<typeof sendEmailSchema>