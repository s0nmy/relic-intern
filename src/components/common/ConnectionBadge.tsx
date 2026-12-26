import { Link2, LoaderCircle } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { copy } from "@/lib/copy";

type Props = { isOnline: boolean; onlineLabel: string; className?: string };

export function ConnectionBadge({ isOnline, onlineLabel, className }: Props) {
  return (
    <Badge role="status" variant={isOnline ? "default" : "muted"} className={className}>
      {isOnline ? (
        <Link2 className="size-[1.2em]" aria-hidden="true" />
      ) : (
        <LoaderCircle className="size-[1.2em] animate-spin" aria-hidden="true" />
      )}
      {isOnline ? onlineLabel : copy.common.connecting}
    </Badge>
  );
}
