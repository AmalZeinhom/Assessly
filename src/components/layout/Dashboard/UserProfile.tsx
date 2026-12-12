import Image from "next/image";
import { MoreVertical, UserRound } from "lucide-react";
import { User } from "@/features/dashboard/types/user.types";

interface UserProfileProps {
  user: User;
}

export default function UserProfile({ user }: UserProfileProps) {
  const fullName = `${user.firstName} ${user.lastName}`;

  return (
    <div className="flex items-center gap-2 border-t border-blue-100 pt-4">
      <div className="relative flex size-10 shrink-0 items-center justify-center overflow-hidden border border-blue-500 bg-blue-100">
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
          <UserRound size={22} className="text-blue-600" />
        )}
      </div>

      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-medium text-gray-600">
          {user.firstName}
        </p>

        <p className="truncate text-xs text-gray-500">{user.email}</p>
      </div>
      <MoreVertical size={18} className="shrink-0 text-gray-500" />
    </div>
  );
}
