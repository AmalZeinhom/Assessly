"use client";

import Button from "@/components/ui/button/Button";
import FormError from "@/components/ui/feedback/FormError";
import PasswordInput from "@/components/ui/input/PasswordInput/PasswordInput";
import Link from "next/link";
import { useForm } from "react-hook-form";
import {
  resetPasswordSchema,
  ResetPasswordValues,
} from "../schemas/resetPassword.schema";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { resetPassword } from "../api/resetPassword";
import toast from "react-hot-toast";
import Toast from "@/components/ui/toast/Toast";

export default function ResetPasswordForm() {
  const router = useRouter();
  const [serverError, setServerError] = useState("");

  const searchParams = useSearchParams();
  const token = searchParams.get("token");

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ResetPasswordValues>({
    resolver: zodResolver(resetPasswordSchema),
    defaultValues: { newPassword: "", confirmPassword: "" },
  });

  async function onSubmit(values: ResetPasswordValues) {
    setServerError("");

    if (!token) {
      return;
    }

    const result = await resetPassword(values, token);

    if (result.ok) {
      toast.custom((t) => (
        <Toast
          message={"Password reset; sign in with new password"}
          visible={t.visible}
        />
      ));

      router.push(`/login`);

      return;
    }

    if (!result.ok) {
      setServerError("Something went wrong. Please try again.");
      return;
    }
  }

  return (
    <form
      noValidate
      className="w-full max-w-sm space-y-6"
      onSubmit={handleSubmit(onSubmit)}
    >
      <div>
        <h1 className="font-inter font-extrabold text-2xl text-gray-800">
          Create a New Password
        </h1>

        <p className="text-gray-500 font-mono text-sm">
          Create a new strong password for your account
        </p>
      </div>

      <div className="space-y-5">
        <PasswordInput
          label="New Password"
          placeholder="********"
          autoComplete="new-password"
          status={errors.newPassword ? "error" : "default"}
          errorMessage={errors.newPassword?.message}
          {...register("newPassword")}
        />
        <PasswordInput
          label="Confirm New Password"
          placeholder="********"
          autoComplete="confirm-new-password"
          status={errors.confirmPassword ? "error" : "default"}
          errorMessage={errors.confirmPassword?.message}
          {...register("confirmPassword")}
        />

        <FormError message={serverError} />

        <Button className="w-full mt-6" type="submit" disabled={isSubmitting}>
          {isSubmitting ? "Creating..." : "Reset Password"}
        </Button>

        <p className="mt-6 text-center text-xs text-slate-500">
          Don&apos;t have an account?{" "}
          <Link href="/send-email" className="text-blue-600 hover:underline">
            Create yours
          </Link>
        </p>
      </div>
    </form>
  );
}
