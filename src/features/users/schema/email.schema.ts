import { z } from "zod";

export const emailSchema = z.object({
  newEmail: z.string().trim().email("Please enter a valid email address."),
});

export const verificationCodeSchema = z.object({
  code: z
    .string()
    .trim()
    .length(6, "Verification code must be exactly 6 digits.")
    .regex(/^\d{6}$/, "Verification code must contain only numbers."),
});

export type EmailValues = z.infer<typeof emailSchema>;
export type VerificationCodeValues = z.infer<typeof verificationCodeSchema>;
