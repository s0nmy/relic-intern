import { ChevronRight, HeartHandshake, MapPin, type LucideIcon } from "lucide-react";
import { Link } from "react-router-dom";
import { OmamoriMark } from "@/components/common/OmamoriMark";
import { Card } from "@/components/ui/card";
import { copy } from "@/lib/copy";

export function HomePage() {
  return (
    <main className="mx-auto flex min-h-dvh max-w-3xl flex-col justify-center gap-10 px-5 py-10">
      <header className="flex flex-col items-center gap-3 text-center">
        <OmamoriMark className="size-28" />
        <h1 className="text-4xl font-black text-primary">{copy.common.appName}</h1>
        <p className="text-lg">{copy.home.catch}</p>
      </header>
      <nav className="grid gap-4 md:grid-cols-2">
        <RoleCard to="/senior" icon={HeartHandshake} title={copy.home.senior} note={copy.home.seniorNote} />
        <RoleCard to="/family" icon={MapPin} title={copy.home.family} note={copy.home.familyNote} />
      </nav>
      <p className="text-center text-sm text-muted-foreground">{copy.home.demoNote}</p>
    </main>
  );
}

type RoleCardProps = { to: string; icon: LucideIcon; title: string; note: string };

function RoleCard({ to, icon: Icon, title, note }: RoleCardProps) {
  return (
    <Link to={to} className="rounded-2xl focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-ring/40">
      <Card className="flex min-h-28 items-center gap-4 border-2 p-5 transition-colors hover:border-primary">
        <span className="grid size-14 shrink-0 place-items-center rounded-full bg-primary/10 text-primary">
          <Icon className="size-8" aria-hidden="true" />
        </span>
        <span className="flex-1">
          <span className="block text-xl font-bold">{title}</span>
          <span className="block text-sm text-muted-foreground">{note}</span>
        </span>
        <ChevronRight className="size-6 text-muted-foreground" aria-hidden="true" />
      </Card>
    </Link>
  );
}
