import { Phone } from "lucide-react";
import { copy } from "@/lib/copy";

export function Disclaimer() {
  return (
    <p className="flex items-center gap-1 whitespace-nowrap text-dns-14N-130 text-solid-gray-700">
      <Phone className="size-4 shrink-0" aria-hidden="true" />
      {copy.family.emergency}
    </p>
  );
}
