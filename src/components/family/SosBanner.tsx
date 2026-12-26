import { Siren } from "lucide-react";
import { Alert } from "@/components/ui/alert";
import { copy } from "@/lib/copy";

export function SosBanner() {
  return (
    <Alert variant="sos">
      <Siren className="size-9" aria-hidden="true" />
      <div>
        <h1 className="text-lg font-bold leading-snug">{copy.family.sos}</h1>
        <p className="text-sm">{copy.family.sosNote}</p>
      </div>
    </Alert>
  );
}
