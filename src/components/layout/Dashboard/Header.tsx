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
          className="flex w-9.5 h-15 shrink-0 items-center justify-center border border-blue-500 text-blue-600 hover:bg-blue-50 transition-colors rounded-lg"
        >
          <ChevronLeft size={20} />
        </Link>
      ) : backButton ? (
        <BackButton fallbackHref="/diplomas"/>
      ) : null}


      <div className="flex min-h-15 flex-1 items-center gap-3 bg-blue-600 px-4 text-white rounded-lg">
        <Icon className="w-8 h-8" />

        <h1 className="text-xl font-semibold font-inter">{title}</h1>
      </div>
    </header>
  );
}
