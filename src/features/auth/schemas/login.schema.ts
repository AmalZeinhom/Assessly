import z from "zod";

export const loginSchema = z.object({
    username: z.string().trim().min(1, 'Your username is required').max(100),
    password: z.string().min(1, 'Your password is required').max(100),
});

export type LoginValues = z.infer<typeof loginSchema>