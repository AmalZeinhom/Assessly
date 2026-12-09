"use client";

import Button from "@/components/ui/button/Button";
import FormError from "@/components/ui/feedback/FormError";
import TextInput from "@/components/ui/input/components/TextInput";
import { ChevronRight } from "lucide-react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import {
  forgotPasswordSchema,
  forgotPasswordValues,
} from "../schemas/forgotPassword.schema";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { forgotPassword } from "../api/forgotPassword";
import toast from "react-hot-toast";
import Toast from "@/components/ui/toast/Toast";

export default function ForgotEmailForm() {
  const router = useRouter();
  const [serverError, setServerError] = useState("");

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<forgotPasswordValues>({
    resolver: zodResolver(forgotPasswordSchema),
    defaultValues: { email: "" },
  });

  async function onSubmit(values: forgotPasswordValues) {
    setServerError("")

    const result = await forgotPassword(values)

    if(result.ok) {
      toast.custom((t) => (
        <Toast message={"If account exists, reset instructions sent"} visible= {t.visible} />
      ));

      router.push(`/verify-otp?email=${encodeURIComponent(values.email)}`);

      return;
    }

    if(!result.ok){
      setServerError("Something went wrong. Please try again.");
      return;
    }
  }

  return (
    <form noValidate className="w-full max-w-sm space-y-6" onSubmit={handleSubmit(onSubmit)}>
      <div>
        <h1 className="font-inter font-extrabold text-2xl text-gray-800">
          Forgot Password
        </h1>

        <p className="font-mono text-gray-500 font-light text-sm">
          Don&apos;t worry, we will help you recover your account.
        </p>
      </div>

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
        variant="default"
        type="submit"
        disabled={isSubmitting}
      >
        {isSubmitting ? "Sending..." : "Next"}
        <ChevronRight className={isSubmitting ? "hidden" : "size-3"} />
      </Button>

      <p className="mt-6 text-center text-xs text-slate-500">
        Don&apos;t have an account?{" "}
        <Link href="/send-email" className="text-blue-600 hover:underline">
          Create yours
        </Link>
      </p>
    </form>
  );
}
