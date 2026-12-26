import { Link } from "react-router-dom";
import { PersonIcon } from "@/components/common/PersonIcon";
import { Card } from "@/components/ui/card";
import { copy } from "@/lib/copy";
import type { Role } from "@/types/search";

export function HomePage() {
  return (
    <main className="mx-auto flex min-h-dvh max-w-xl flex-col items-center justify-center gap-12 px-5 py-10">
      <h1 className="text-4xl font-black text-primary">{copy.appName}</h1>
      <nav className="grid w-full grid-cols-2 gap-4">
        <RoleCard role="senior" />
        <RoleCard role="family" />
      </nav>
    </main>
  );
}

function RoleCard({ role }: { role: Role }) {
  return (
    <Link to={`/${role}`} className="rounded-2xl focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-ring/40">
      <Card className="flex flex-col items-center gap-4 border-2 py-7 transition-colors hover:border-primary">
        <PersonIcon person={role} />
        <span className="text-2xl font-bold">{copy.home[role]}</span>
      </Card>
    </Link>
  );
}
