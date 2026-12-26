import { ChevronLeft } from "lucide-react";
import { Link } from "react-router-dom";
import { copy } from "@/lib/copy";

export function BackLink() {
  return (
    <Link
      to="/"
      className="-ml-2 inline-flex h-11 shrink-0 items-center gap-1 rounded-lg px-2 text-base text-muted-foreground hover:bg-muted"
    >
      <ChevronLeft className="size-5" aria-hidden="true" />
      {copy.common.back}
    </Link>
  );
}
