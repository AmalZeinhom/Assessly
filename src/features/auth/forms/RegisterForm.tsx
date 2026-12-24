"use client";

import { useRouter } from "next/navigation";
import { registerSchema, RegisterValues } from "../schemas/register.schema";
import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  registerAction,
  RegisterActionResult,
} from "../actions/register.action";
import TextInput from "@/components/ui/input/components/TextInput";
import PhoneInput from "@/components/ui/input/Phone/PhoneInput";
import PasswordInput from "@/components/ui/input/PasswordInput/PasswordInput";
import FormError from "@/components/ui/feedback/FormError";
import Button from "@/components/ui/button/Button";
import Progress2 from "@/assets/Progress 2.png";
import Progress3 from "@/assets/Progress 3.png";
import Image from "next/image";
import { ChevronRight } from "lucide-react";
import { PhoneCountry } from "@/components/ui/input/input.types";
import { COUNTRIES } from "@/components/ui/input/Phone/country.data";

const step_1_fields: (keyof RegisterValues)[] = [
  "firstName",
  "lastName",
  "username",
  "phone",
];

const ERROR_MESSAGES: Record<
  Exclude<RegisterActionResult, { ok: true }>["code"],
  string
> = {
  INVALID_INPUT: "Please check your information and try again.",
  EMAIL_NOT_VERIFIED: "Your email is not verified. Please verify your email first.",
  ALREADY_REGISTERED: "An account with these details already exists.",
  NETWORK: "Can't reach the server. Check your connection.",
  UNKNOWN: "Something went wrong. Please try again.",
};

interface RegisterFormProps {
  verifiedEmail: string;
}

export default function RegisterForm({ verifiedEmail }: RegisterFormProps) {
  const router = useRouter();
  const [step, setStep] = useState<1 | 2>(1);

  const [selectedCountry, setSelectedCountry] = useState<PhoneCountry>(
    COUNTRIES.find((country) => country.code === "EG")!,
  );

  const {
    register,
    handleSubmit,
    trigger,
    setError,
    control,
    formState: { errors, isSubmitting },
  } = useForm<RegisterValues>({
    resolver: zodResolver(registerSchema),
    mode: "onTouched",
    defaultValues: {
      firstName: "",
      lastName: "",
      username: "",
      email: verifiedEmail,
      phone: "",
      password: "",
      confirmPassword: "",
    },
  });

  async function goNext() {
    const valid = await trigger(step_1_fields);
    if (valid) setStep(2);
  }

  async function onSubmit(values: RegisterValues) {
    const result = await registerAction(values);

    if (!result.ok) {
      if (
        result.code === "ALREADY_REGISTERED" ||
        result.code === "EMAIL_NOT_VERIFIED"
      ) {
        setStep(1);
      }

      setError("root.serverError", {
        message: ERROR_MESSAGES[result.code],
      });

      return;
    }

    router.replace("/login");
  }

  function handleFormSubmit(e: React.FormEvent<HTMLFormElement>) {
    if (step === 1) {
      e.preventDefault();
      void goNext();
      return;
    }
    return handleSubmit(onSubmit)(e);
  }

  return (
    <form
      onSubmit={handleFormSubmit}
      noValidate
      className="w-full max-w-md space-y-6"
    >
      {step === 1 && (
        <>
          <Image src={Progress2} alt="" className="h-auto w-full" />

          <div>
            <h1 className="font-inter font-extrabold text-2xl text-gray-800">
              Create Account
            </h1>

            <p className="text-blue-600 font-inter font-bold text-xl">
              Tell us more about you
            </p>
          </div>

          <div className="space-y-5">
            <div className="flex flex-col gap-5 sm:flex-row">
              <TextInput
                label="First name"
                placeholder="Amal"
                required
                autoComplete="given-name"
                status={errors.firstName ? "error" : "default"}
                errorMessage={errors.firstName?.message}
                {...register("firstName")}
              />
              <TextInput
                label="Last name"
                placeholder="Nasr"
                required
                autoComplete="family-name"
                status={errors.lastName ? "error" : "default"}
                errorMessage={errors.lastName?.message}
                {...register("lastName")}
              />
            </div>

            <TextInput
              label="Username"
              placeholder="user123"
              required
              autoComplete="username"
              status={errors.username ? "error" : "default"}
              errorMessage={errors.username?.message}
              {...register("username")}
            />

            <Controller
              name="phone"
              control={control}
              render={({ field, fieldState }) => (
                <PhoneInput
                  label="Phone"
                  countryCode={selectedCountry.code}
                  onCountryChange={setSelectedCountry}
                  value={field.value}
                  onChange={field.onChange}
                  onBlur={field.onBlur}
                  name={field.name}
                  status={fieldState.error ? "error" : "default"}
                  errorMessage={fieldState.error?.message}
                  className="cursor-pointer"
                />
              )}
            />
          </div>
        </>
      )}

      {step === 2 && (
        <>
          <Image src={Progress3} alt="" className="h-auto w-full" />

          <div>
            <h1 className="font-inter font-extrabold text-2xl text-gray-800">
              Create Account
            </h1>

            <p className="text-blue-600 font-inter font-bold text-xl">
              Create a strong Password
            </p>
          </div>

          <div className="space-y-5">
            <PasswordInput
              label="Password"
              placeholder="********"
              required
              autoComplete="new-password"
              status={errors.password ? "error" : "default"}
              errorMessage={errors.password?.message}
              {...register("password")}
            />
            <PasswordInput
              label="Confirm password"
              placeholder="********"
              required
              autoComplete="new-password"
              status={errors.confirmPassword ? "error" : "default"}
              errorMessage={errors.confirmPassword?.message}
              {...register("confirmPassword")}
            />
          </div>
        </>
      )}

      <FormError message={errors.root?.serverError?.message} />

      {step === 1 ? (
        <Button
          className="w-full mt-7"
          variant="light"
          type="submit"
          disabled={isSubmitting}
        >
          {isSubmitting ? "Navigating..." : "Next"}
          <ChevronRight className={isSubmitting ? "hidden" : "size-3"} />
        </Button>
      ) : (
        <Button
          className="w-full mt-7"
          variant="default"
          type="submit"
          disabled={isSubmitting}
        >
          {isSubmitting ? "Creating..." : "Create Account"}
        </Button>
      )}
    </form>
  );
}
