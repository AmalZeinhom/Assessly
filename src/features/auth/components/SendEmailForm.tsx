"use client";

import Button from "@/components/ui/button/Button";
import TextInput from "@/components/ui/input/components/TextInput";
import { ChevronRight } from "lucide-react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import {
  sendEmailSchema,
  type SendEmailValues,
} from "../schemas/sendEmail.schema";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import FormError from "@/components/ui/feedback/FormError";
import { useRouter } from "next/navigation";
import { sendEmailVerification } from "../api/sendEmail";
import toast from "react-hot-toast";
import Toast from "@/components/ui/toast/Toast";

export default function SendEmailForm() {
  const router = useRouter();
  const [serverError, setServerError] = useState("");

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<SendEmailValues>({
    resolver: zodResolver(sendEmailSchema),
    defaultValues: { email: "" },
  });

  async function onSubmit(values: SendEmailValues) {
    setServerError("");

    const result = await sendEmailVerification(values);

    if (result.ok) {
      toast.custom((t) => (
        <Toast message={"Verification email sent successfully"} visible={t.visible} />
      ));

      // Navigate to the confirm email page with the email as a query parameter, so that the OTP Page can see the email.
      router.push(`/confirm-email?email=${encodeURIComponent(values.email)}`);

      return;
    }

    if (!result.ok) {
      switch (result.code) {
        case "EMAIL_EXISTS":
          setServerError("Email Already Exists");
          break;
        case "NETWORK":
        case "UNKNOWN":
          setServerError("Something went wrong. Please try again.");
          break;
      }
      return;
    }
  }

  return (
    <form
      noValidate
      className="w-full max-w-sm space-y-6"
      onSubmit={handleSubmit(onSubmit)}
    >
      <h1 className="font-inter font-extrabold text-2xl text-gray-800">
        Create Account
      </h1>

      <TextInput
        label="Email"
        type="email"
        placeholder="user@example.com"
        autoComplete="email"
        status={errors.email ? "error" : "default"}
        errorMessage={errors.email?.message}
        {...register("email")}
      />

      <FormError message={serverError} />

      <Button
        className="w-full"
        variant="light"
        type="submit"
        disabled={isSubmitting}
      >
        {isSubmitting ? "Sending Email...." : "Next"}
        <ChevronRight className={isSubmitting ? "hidden" : "size-3"} />
      </Button>

      <p className="mt-6 text-center text-xs text-slate-500">
        Already have an account?{" "}
        <Link href="/login" className="text-blue-600 hover:underline">
          Login
        </Link>
      </p>
    </form>
  );
}
