import { getCurrentUser } from "@/features/dashboard/api/getCurrentUser";
import Image from "next/image";
import Logo from "@/assets/logo.png";
import UserProfile from "../../../components/layout/Dashboard/UserProfile";
import AdminNavigation from "./AdminNavigation";

export default async function AdminSidebar() {
  const user = await getCurrentUser();
  return (
    <aside className="sticky top-0 z-40 grid w-full grid-cols-[minmax(0,1fr)_auto] items-center gap-x-3 gap-y-2 border-b border-gray-700 bg-gray-800 p-3 sm:px-5 lg:flex lg:h-dvh lg:w-auto lg:flex-col lg:items-stretch lg:gap-0 lg:border-b-0 lg:border-r lg:p-7">
      <div className="min-w-0">
        <Image src={Logo} alt="Assessly" className="h-auto w-32 sm:w-40 lg:w-48" />
      </div>

      <AdminNavigation />

      <div className="col-start-2 row-start-1 min-w-0 lg:mt-auto">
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
