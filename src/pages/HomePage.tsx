import { ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";
import { OmamoriMark } from "@/components/common/OmamoriMark";
import { PersonIcon } from "@/components/common/PersonIcon";
import { copy } from "@/lib/copy";
import type { Role } from "@/types/search";

export function HomePage() {
  return (
    <main className="flex min-h-dvh flex-col items-center justify-center gap-12 bg-key-50 px-5 py-10">
      <header className="flex flex-col items-center gap-4">
        <OmamoriMark className="size-[min(144px,20vh)]" />
        <h1 className="text-std-36B-140 text-key-1000">{copy.appName}</h1>
      </header>
      <nav className="grid w-full max-w-md gap-3 md:max-w-3xl md:grid-cols-2">
        <RoleCard role="senior" />
        <RoleCard role="family" />
      </nav>
    </main>
  );
}

function RoleCard({ role }: { role: Role }) {
  return (
    <Link
      to={`/${role}`}
      className="focus-ring group flex items-center gap-5 rounded-24 bg-white p-4 pr-5 text-key-1000 transition-colors hover:bg-key-100 active:bg-key-200"
    >
      <PersonIcon person={role} size="md" />
      <span className="flex-1 text-std-32B-150 underline-offset-4 group-hover:underline">{copy.home[role]}</span>
      <ChevronRight className="size-8 text-key-900" aria-hidden="true" />
    </Link>
  );
}
