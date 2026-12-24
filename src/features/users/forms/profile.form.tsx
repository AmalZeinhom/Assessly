"use client";

import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { PenLine } from "lucide-react";

import TextInput from "@/components/ui/input/components/TextInput";
import PhoneInput from "@/components/ui/input/Phone/PhoneInput";
import FormError from "@/components/ui/feedback/FormError";

import { COUNTRIES } from "@/components/ui/input/Phone/country.data";
import type { PhoneCountry } from "@/components/ui/input/input.types";

import {
  profileSchema,
  ProfileValues,
} from "@/features/users/schema/profile.schema";
import type { UserProfile } from "@/features/users/types/profile.types";
import updateUserProfile from "../actions/updateUserProfile";
import EmailChangeDialog from "../components/EmailChangeDialog";
import DeleteProfileDialog from "../components/DeleteProfileDialog";

interface ProfilePageProps {
  user: UserProfile;
}

export default function ProfileForm({ user }: ProfilePageProps) {
  const [selectedCountry, setSelectedCountry] = useState<PhoneCountry>(
    COUNTRIES.find((country) => country.code === "EG")!,
  );

  const [isEmailDialogOpen, setIsEmailDialogOpen] = useState(false);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);

  const [currentEmail, setCurrentEmail] = useState(user.email);

  const {
    register,
    control,
    handleSubmit,
    reset,
    setError,
    formState: { errors, isSubmitting, isDirty },
  } = useForm<ProfileValues>({
    resolver: zodResolver(profileSchema),
    mode: "onTouched",
    defaultValues: {
      firstName: user.firstName,
      lastName: user.lastName,
      phone: user.phone,
    },
  });

  const onSubmit = async (values: ProfileValues) => {
    const result = await updateUserProfile(values);

    if (!result.ok) {
      setError("root.serverError", {
        type: "server",
        message: result.message,
      });

      return;
    }

    // Update React Hook Form's baseline values
   reset({
     firstName: result.user.firstName,
     lastName: result.user.lastName,
     phone: result.user.phone,
   });
  };

  async function handleClose ()  {
    setIsDeleteDialogOpen(false)
  }

  return (
    <>
      <form
        noValidate
        onSubmit={handleSubmit(onSubmit)}
        className="w-full space-y-6 px-0 font-mono sm:px-4 lg:px-10"
      >
        <div className="space-y-5">
          <div className="flex flex-col gap-5 sm:flex-row">
            <TextInput
              label="First name"
              placeholder="First name"
              autoComplete="given-name"
              {...register("firstName")}
              status={errors.firstName ? "error" : "default"}
              errorMessage={errors.firstName?.message}
            />

            <TextInput
              label="Last name"
              placeholder="Last name"
              autoComplete="family-name"
              {...register("lastName")}
              status={errors.lastName ? "error" : "default"}
              errorMessage={errors.lastName?.message}
            />
          </div>

          <TextInput label="Username" value={user.username} disabled />

          <div className="group space-y-2">
            <div className=" flex items-center justify-between">
              <label className="text-sm font-medium">Email</label>

              <button
                type="button"
                aria-label="Change Email"
                onClick={() => setIsEmailDialogOpen(true)}
                className="flex items-center gap-1 text-sm text-blue-600 cursor-pointer invisible hover:text-blue-700 group-hover:visible group-focus-within:visible"
              >
                <PenLine size={14} />
                Change
              </button>
            </div>

            <p className="text-sm text-gray-600 flex items-center border border-gray-200 h-11.5 px-3">
              {currentEmail}
            </p>
          </div>

          <Controller
            name="phone"
            control={control}
            render={({ field }) => (
              <PhoneInput
                label="Phone"
                countryCode={selectedCountry.code}
                onCountryChange={setSelectedCountry}
                value={field.value}
                onChange={field.onChange}
                onBlur={field.onBlur}
                name={field.name}
                status={errors.phone ? "error" : "default"}
                errorMessage={errors.phone?.message}
              />
            )}
          />
        </div>

        <FormError message={errors.root?.serverError?.message} />

        <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:gap-5">
          <button
            type="button"
            onClick={() => setIsDeleteDialogOpen(true)}
            className="h-11.5 w-full cursor-pointer bg-red-50 text-red-600 transition-all duration-300 hover:bg-red-100"
          >
            Delete My Account
          </button>

          <button
            type="submit"
            disabled={isSubmitting || !isDirty}
            className="h-11.5 w-full cursor-pointer bg-blue-600 text-white transition-all duration-300 hover:bg-blue-700 disabled:opacity-50"
          >
            {isSubmitting ? "Saving..." : "Save Changes"}
          </button>
        </div>
      </form>

      <EmailChangeDialog
        isOpen={isEmailDialogOpen}
        currentEmail={currentEmail}
        onEmailChange={setCurrentEmail}
        onClose={() => setIsEmailDialogOpen(false)}
      />

      <DeleteProfileDialog isOpen={isDeleteDialogOpen} onClose={handleClose} />
    </>
  );
}
