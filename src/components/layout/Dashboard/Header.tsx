import BackButton from "@/components/ui/button/BackButton";
import { ChevronLeft, LucideIcon } from "lucide-react"
import Link from "next/link";

type DashboardHeaderProps = {
  title: string;
  icon: LucideIcon;
  backHref?: string;
  backButton?: boolean;
};
export default function Header({title, icon: Icon, backHref, backButton} : DashboardHeaderProps) {
  return (
    <header className="flex items-center gap-2 mx-3">
      {backHref ? (
        <Link
          href={backHref}
          aria-label="Go Back"
          className="flex h-14 w-10 shrink-0 items-center justify-center rounded-lg border border-blue-500 text-blue-600 transition-colors hover:bg-blue-50"
        >
          <ChevronLeft size={20} />
        </Link>
      ) : backButton ? (
        <BackButton fallbackHref="/diplomas"/>
      ) : null}


      <div className="flex min-h-14 min-w-0 flex-1 items-center gap-2 rounded-lg bg-blue-600 px-3 text-white sm:gap-3 sm:px-4">
        <Icon className="w-8 h-8" />

        <h1 className="min-w-0 break-words text-lg font-semibold font-inter sm:text-xl">
          {title}
        </h1>
      </div>
    </header>
  );
}
