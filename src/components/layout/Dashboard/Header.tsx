import { ChevronLeft, LucideIcon } from "lucide-react"
import Link from "next/link";

type DashboardHeaderProps = {
    title: string,
    icon: LucideIcon,
    backHref?: string,
}
export default function Header({title, icon: Icon, backHref} : DashboardHeaderProps) {
  return (
    <header className="flex items-center gap-2 mx-3">
      {backHref && (
        <Link
          href={backHref}
          aria-label="Go Back"
          className="flex w-9.5 h-19.25 shrink-0 items-center justify-center border border-blue-500 text-blue-600"
        >
          <ChevronLeft size={20} />
        </Link>
      )}

      <div className="flex min-h-19.25 flex-1 items-center gap-3 bg-blue-600 px-4 text-white">
        <Icon className="w-6 h-6" />

        <h1 className="text-xl font-semibold font-inter">{title}</h1>
      </div>
    </header>
  );
}
