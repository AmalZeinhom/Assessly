"use client";

import Button from "@/components/ui/button/Button";
import TextInput from "@/components/ui/input/components/TextInput";
import PasswordInput from "@/components/ui/input/PasswordInput/PasswordInput";
import { loginSchema } from "@/features/auth/schemas/login.schema";
import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";
import type { z } from "zod";
import FormError from "@/components/ui/feedback/FormError";

type LoginValues = z.infer<typeof loginSchema>;


export default function LoginForm() {
  const router = useRouter();
  const [serverError, setServerError] = useState("");

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { username: "", password: "" },
  });

  async function onSubmit(values: LoginValues) {
    setServerError("");

    try {
      const res = await fetch(`/api/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      if (!res.ok) {
        switch (res.status) {
          case 401:
            setServerError("Invalid username or password");
            break;

          case 403:
            setServerError("Please verify your email first");
            break;

          default:
            setServerError("Something went wrong. Please try again.");
        }

        return;
      }
      router.replace("/dashboard");
    } catch {
      setServerError("Something went wrong. Please try again.");
    }
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="w-full max-w-sm space-y-6"
    >
      <h1 className="font-inter font-extrabold text-2xl text-gray-800">
        Login
      </h1>

      <div className="mt-6">
        <div className="space-y-5">
          <TextInput
            label="Username"
            placeholder="user123"
            autoComplete="username"
            status={errors.username ? "error" : "default"}
            errorMessage={errors.username?.message}
            {...register("username")}
          />
          <PasswordInput
            label="Password"
            placeholder="********"
            autoComplete="current-password"
            status={errors.password ? "error" : "default"}
            errorMessage={errors.password?.message}
            {...register("password")}
          />
        </div>
        <Link
          href="/forgot-password"
          className="text-xs text-blue-600 flex justify-end mt-1"
        >
          Forgot your Password?
        </Link>
      </div>

      <FormError message={serverError} />

      <Button className="w-full" type="submit" disabled={isSubmitting}>
        {isSubmitting ? "Logging in..." : "Login"}
      </Button>

      <p className="mt-6 text-center text-xs text-slate-500">
        Don&apos;t have an account?{" "}
        <Link href="/register" className="text-blue-600 hover:underline">
          Create yours
        </Link>
      </p>
    </form>
  );
}
