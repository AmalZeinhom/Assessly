"use client";

import Image from "next/image";
import Progress from "@/assets/Progress.png";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import OTPInput from "@/components/ui/input/OTPInput/OTPInput";
import { Controller, useForm } from "react-hook-form";
import {
  confirmEmailSchema,
  ConfirmEmailValues,
} from "../schemas/confirmEmail.schema";
import { zodResolver } from "@hookform/resolvers/zod";
import FormError from "@/components/ui/feedback/FormError";
import Button from "@/components/ui/button/Button";
import { useState } from "react";
import { confirmEmail } from "../api/confirmEmail";
import toast from "react-hot-toast";
import Toast from "@/components/ui/toast/Toast";
import ResendOTP from "../components/ResendOTP";

export default function ConfirmEmailForm() {
  const searchParams = useSearchParams();
  const email = searchParams.get("email") ?? "";

  const router = useRouter();
  const [serverError, setServerError] = useState("");

  const {
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ConfirmEmailValues>({
    resolver: zodResolver(confirmEmailSchema),
    defaultValues: { email, code: "" },
  });

  async function onSubmit(values: ConfirmEmailValues) {
    setServerError("");

    const result = await confirmEmail(values);

    if (result.ok) {
      toast.custom((t) => (
        <Toast message={"Email Verified successfully"} visible={t.visible} />
      ));

      router.push(`/register?email=${encodeURIComponent(values.email)}`);

      return;
    }

    if (!result.ok) {
      switch (result.code) {
        case "NETWORK":
          setServerError(
            "Unable to connect. Please check your internet connection.",
          );
          break;

        default:
          setServerError("Invalid or expired verification code.");
      }

      return;
    }
  }

  return (
    <form className="space-y-6" noValidate onSubmit={handleSubmit(onSubmit)}>
      <Image src={Progress} alt="" width={510} />

      <h1 className="font-inter font-extrabold text-2xl text-gray-800">
        Create Account
      </h1>

      <div>
        <h2 className="text-blue-600 font-inter font-bold text-2xl">
          Verify OTP
        </h2>

        <p className="text-gray-500 font-mono text-lg max-w-lg">
          Please enter the 6-digits code we have sent to:{" "}
          <span className="font-mono text-gray-800">{email}. </span>
          <Link href="/send-email" className="text-blue-600 underline">
            Edit
          </Link>
        </p>
      </div>

        <Controller
          name="code"
          control={control}
          render={({ field }) => (
            <OTPInput
              value={field.value}
              onChange={field.onChange}
              onBlur={field.onBlur}
              status={errors.code ? "error" : "default"}
              errorMessage={errors.code?.message}
              length={6}
              disabled={isSubmitting}
              className="flex justify-center"
            />
          )}
        />

        <ResendOTP email={email} />

      <FormError message={serverError} />

      <Button
        type="submit"
        variant="light"
        className="w-full"
        disabled={isSubmitting}
      >
        {isSubmitting ? "Verifying..." : "Verify Code"}
      </Button>
    </form>
  );
}
