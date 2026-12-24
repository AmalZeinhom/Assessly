"use client";

import { useForm } from "react-hook-form";
import {
  changePasswordSchema,
  ChangePasswordValues,
} from "../schema/changePassword.schema";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { passwordFields } from "../types/passwordChange.types";
import PasswordInput from "@/components/ui/input/PasswordInput/PasswordInput";
import Button from "@/components/ui/button/Button";
import { changePassword } from "../actions/changePassword";
import toast from "react-hot-toast";
import Toast from "@/components/ui/toast/Toast";
import FormError from "@/components/ui/feedback/FormError";

export default function ChangePasswordForm() {
  const [serverError, setServerError] = useState("");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ChangePasswordValues>({
    resolver: zodResolver(changePasswordSchema),
    defaultValues: {
      currentPassword: "",
      newPassword: "",
      confirmPassword: "",
    },
  });

  async function onSubmit(values: ChangePasswordValues) {
    setServerError("");

    const result = await changePassword(values);

    if (!result.ok) {
      setServerError(result.message);
      return;
    }


    toast.custom((t) => <Toast message={result.message} visible={t.visible} />);
    reset();
  }

  return (
    <form
      noValidate
      className="w-full space-y-6 px-0 font-mono sm:px-4 lg:px-10"
      onSubmit={handleSubmit(onSubmit)}
    >
      {passwordFields.map((field) => {
        const error = errors[field.name];

        return (
          <PasswordInput
            key={field.name}
            label={field.label}
            placeholder="********"
            autoComplete={field.autoComplete}
            required
            status={error ? "error" : "default"}
            errorMessage={error?.message}
            {...register(field.name)}
          />
        );
      })}

      <FormError message={serverError} />

      <Button type="submit" fullWidth disabled={isSubmitting}>
        {isSubmitting ? "Updating..." : "Update Password"}
      </Button>
    </form>
  );
}
