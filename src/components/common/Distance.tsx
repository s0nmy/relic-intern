import { a11y } from "@/lib/copy";
import { cn } from "@/lib/utils";

/** 「約200m」。両方の画面で同じ見た目にする */
export function Distance({ meters, className }: { meters: number; className?: string }) {
  return (
    <span className={cn("block shrink-0 font-bold leading-none", className)}>
      <span className="sr-only">{a11y.distance}</span>
      <span className="text-std-20B-150">約</span>
      <span className="mx-1 text-[4rem] tabular-nums leading-none tracking-tight">{meters}</span>
      <span className="text-std-28B-150">m</span>
    </span>
  );
}
