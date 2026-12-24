import Image from "next/image";
import { UserRound } from "lucide-react";
import { User } from "@/features/dashboard/types/user.types";
import UserMenu from "./UserMenu";

interface UserProfileProps {
  user: User;
  accountHref: string;
  applicationHref: string;
  variant: "light" | "dark";
}

export default function UserProfile({
  user,
  accountHref,
  applicationHref,
  variant,
}: UserProfileProps) {
  const fullName = `${user.firstName} ${user.lastName}`;
  const isDark = variant === "dark";

  return (
    <div
      className={`flex items-center gap-2 border-t-0 pt-0 lg:border-t lg:pt-4 ${
        isDark ? "border-gray-700" : "border-blue-100"
      }`}
    >
      <div
        className={`relative flex size-10 shrink-0 items-center justify-center overflow-hidden border ${
          isDark
            ? "border-gray-500 bg-gray-700"
            : "border-blue-500 bg-blue-100"
        }`}
      >
        {user.profilePhoto ? (
          <Image
            src={user.profilePhoto}
            alt={fullName}
            fill
            sizes="40px"
            unoptimized
            className="object-cover"
          />
        ) : (
          <UserRound
            size={22}
            className={isDark ? "text-gray-300" : "text-blue-600"}
          />
        )}
      </div>

      <div className="min-w-0 flex-1">
        <p
          className={`hidden truncate text-sm font-medium lg:block ${
            isDark ? "text-white" : "text-gray-600"
          }`}
        >
          {user.firstName}
        </p>

        <p className={`hidden truncate text-xs lg:block ${isDark ? "text-gray-400" : "text-gray-500"}`}>
          {user.email}
        </p>
      </div>
      <UserMenu
        accountHref={accountHref}
        applicationHref={applicationHref}
      />
    </div>
  );
}
