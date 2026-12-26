import { Phone } from "lucide-react";
import { copy } from "@/lib/copy";

export function Disclaimer() {
  return (
    <p className="flex items-center gap-1 text-xs text-muted-foreground">
      <Phone className="size-3.5" aria-hidden="true" />
      {copy.family.emergency}
    </p>
  );
}
