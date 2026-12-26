import type { DemoStep } from "@/lib/demoLocations";
import { copy } from "@/lib/copy";
import { cn } from "@/lib/utils";

type Props = { step: DemoStep; isNear: boolean };

export function DistanceDisplay({ step, isNear }: Props) {
  return (
    <div
      aria-live="polite"
      className={cn(
        "rounded-2xl border-2 px-4 py-3 transition-colors",
        isNear ? "border-approach bg-approach/15" : "border-border bg-card",
      )}
    >
      <div className="flex items-baseline justify-between gap-3">
        <span className="text-sm font-bold text-muted-foreground">{copy.family.distance}</span>
        <span className="font-bold leading-none">
          <span className="text-xl">約</span>
          <span className="mx-1 text-[52px] tabular-nums">{step.distance}</span>
          <span className="text-xl">m</span>
        </span>
      </div>
      <h1 className="mt-1 font-bold">{step.message}</h1>
      <p className="text-xs text-muted-foreground">{copy.family.distanceNote}</p>
    </div>
  );
}
