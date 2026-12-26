import { BellRing, CircleCheck, Footprints, VolumeX } from "lucide-react";
import { Button } from "@/components/ui/button";
import { copy } from "@/lib/copy";
import { cn } from "@/lib/utils";
import type { SharedState } from "@/types/search";

export type BuzzerRequest = "none" | "waiting" | "timeout";

type Props = {
  state: SharedState;
  isNear: boolean;
  buzzerRequest: BuzzerRequest;
  onStartSearch: () => void;
  onStartBuzzer: () => void;
  onStopBuzzer: () => void;
  onFound: () => void;
};

export function SearchActions(props: Props) {
  const { state, isNear, buzzerRequest } = props;

  if (state.status === "found") return null;
  if (state.status !== "searching") {
    return (
      <Button
        size="lg"
        variant={state.status === "sos" ? "sos" : "default"}
        className="w-full"
        onClick={props.onStartSearch}
      >
        <Footprints aria-hidden="true" />
        {copy.family.startSearch}
      </Button>
    );
  }

  return (
    <div className="space-y-2">
      <div role="status" className="empty:hidden">
        {state.isBuzzing && (
          <p className="flex items-center justify-center gap-2 font-bold">
            <BellRing className="size-5 animate-pulse" aria-hidden="true" />
            {copy.family.buzzing}
          </p>
        )}
        {!state.isBuzzing && buzzerRequest === "timeout" && (
          <p className="text-sm font-bold text-sos">{copy.family.buzzerTimeout}</p>
        )}
      </div>
      <div className={cn("grid gap-2", isNear ? "grid-cols-1" : "grid-cols-2")}>
        {state.isBuzzing ? (
          <Button
            variant="outline"
            size={isNear ? "lg" : "default"}
            className="border-approach"
            onClick={props.onStopBuzzer}
          >
            <VolumeX aria-hidden="true" />
            {copy.family.buzzerStop}
          </Button>
        ) : (
          <Button
            variant={isNear ? "approach" : "default"}
            size={isNear ? "lg" : "default"}
            className={cn(isNear && "text-2xl shadow-[0_0_0_6px_rgb(var(--approach)/0.25)]")}
            onClick={props.onStartBuzzer}
          >
            <BellRing aria-hidden="true" />
            {buzzerRequest === "waiting" ? copy.family.buzzerWaiting : copy.family.buzzerStart}
          </Button>
        )}
        <Button variant="outline" className={cn(isNear && "mt-1")} onClick={props.onFound}>
          <CircleCheck className="text-success" aria-hidden="true" />
          {copy.family.markFound}
        </Button>
      </div>
    </div>
  );
}
