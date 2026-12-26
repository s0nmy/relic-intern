import { copy } from "@/lib/copy";

export function Disclaimer() {
  return <p className="text-center text-[11px] text-muted-foreground">{copy.family.disclaimer}</p>;
}
