import Image from "next/image";
import Logo from "@/assets/logo.png";
import SidebarNavigation from "./SidebarNavigation";
import UserProfile from "./UserProfile";
import { getCurrentUser } from "@/features/dashboard/api/getCurrentUser";

export default async function Sidebar() {
  const user = await getCurrentUser();

  return (
    <aside className="sticky top-0 flex h-dvh flex-col border-r border-blue-100 bg-blue-50 p-7">
      <div>
        <Image src={Logo} alt="" className="h-auto w-48" />
      </div>

      <SidebarNavigation />

      <div className="mt-auto">
        {user && (
          <UserProfile
            user={user}
            accountHref="/account/profile"
            applicationHref="/diplomas"
            variant="light"
          />
        )}
      </div>
    </aside>
  );
}
