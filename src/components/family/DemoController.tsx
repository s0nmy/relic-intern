import { ChevronDown, Footprints, RotateCcw } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { copy } from "@/lib/copy";
import { DEMO_STEPS } from "@/lib/demoLocations";
import { cn } from "@/lib/utils";

type Props = {
  step: number;
  canApproach: boolean;
  onApproach: () => void;
  onReset: () => void;
};

export function DemoController({ step, canApproach, onApproach, onReset }: Props) {
  return (
    <details open className="group rounded-2xl border-2 border-dashed border-slate-300 bg-muted px-3">
      <summary className="flex min-h-11 cursor-pointer list-none items-center gap-2 text-sm font-bold [&::-webkit-details-marker]:hidden">
        <Badge variant="demo" className="px-2 py-0.5 text-xs">
          {copy.demo.badge}
        </Badge>
        {copy.demo.title}
        <ChevronDown className="ml-auto size-5 transition-transform group-open:rotate-180" aria-hidden="true" />
      </summary>
      <div className="space-y-2 pb-3">
        <ol className="flex gap-1">
          {DEMO_STEPS.map(({ distance }, i) => (
            <li
              key={distance}
              aria-current={i === step ? "step" : undefined}
              className={cn(
                "flex-1 border-t-4 pt-1 text-center text-xs tabular-nums",
                i <= step ? "border-family" : "border-slate-300 text-muted-foreground",
                i === step && "font-bold",
              )}
            >
              {distance}m
            </li>
          ))}
        </ol>
        <div className="grid grid-cols-2 gap-2">
          <Button size="sm" className="bg-family hover:bg-family/90" disabled={!canApproach} onClick={onApproach}>
            <Footprints aria-hidden="true" />
            {copy.demo.approach}
          </Button>
          <Button size="sm" variant="outline" onClick={onReset}>
            <RotateCcw aria-hidden="true" />
            {copy.demo.reset}
          </Button>
        </div>
      </div>
    </details>
  );
}
