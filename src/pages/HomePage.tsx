import { ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";
import { OmamoriMark } from "@/components/common/OmamoriMark";
import { PersonIcon } from "@/components/common/PersonIcon";
import { copy } from "@/lib/copy";
import type { Role } from "@/types/search";

export function HomePage() {
  return (
    <div className="flex min-h-dvh flex-col bg-key-50">
      <header className="flex flex-1 flex-col items-center justify-center gap-4 px-5 py-10">
        <OmamoriMark className="size-[min(144px,20vh)]" />
        <h1 className="text-std-36B-140 text-key-1000">{copy.appName}</h1>
      </header>
      <main className="rounded-t-32 bg-white px-5 pb-[max(2.5rem,env(safe-area-inset-bottom))] pt-10">
        <nav className="mx-auto grid max-w-3xl gap-4 md:grid-cols-2">
          <RoleCard role="senior" />
          <RoleCard role="family" />
        </nav>
      </main>
    </div>
  );
}

function RoleCard({ role }: { role: Role }) {
  return (
    <Link
      to={`/${role}`}
      className="focus-ring group flex items-center gap-5 rounded-16 border border-solid-gray-420 bg-white p-5 transition-colors hover:bg-key-50 active:bg-key-100"
    >
      <PersonIcon person={role} size="md" />
      <span className="flex-1 text-std-32B-150 underline-offset-4 group-hover:underline">{copy.home[role]}</span>
      <ChevronRight className="size-8 text-key-900" aria-hidden="true" />
    </Link>
  );
}
