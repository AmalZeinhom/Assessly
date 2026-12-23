import { getCurrentUser } from "@/features/dashboard/api/getCurrentUser";
import Image from "next/image";
import Logo from "@/assets/logo.png";
import UserProfile from "../../../components/layout/Dashboard/UserProfile";
import AdminNavigation from "./AdminNavigation";

export default async function AdminSidebar() {
  const user = await getCurrentUser();
  return (
    <aside className="sticky top-0 flex h-dvh flex-col border-r bg-gray-800 p-10">
      <div>
        <Image src={Logo} alt="" className="h-auto w-48" />
      </div>

      <AdminNavigation />

      <div className="mt-auto">
        {user && (
          <UserProfile
            user={user}
            accountHref="/accountSettings"
            applicationHref="/examsList"
            variant="dark"
          />
        )}
      </div>
    </aside>
  );
}
