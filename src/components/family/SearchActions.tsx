import { BellRing, Check, LoaderCircle, Search, VolumeX } from "lucide-react";
import { ActionButton } from "@/components/common/ActionButton";
import { a11y, copy } from "@/lib/copy";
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
      <ActionButton
        variant={state.status === "sos" ? "sos" : "default"}
        icon={Search}
        label={copy.family.startSearch}
        onClick={props.onStartSearch}
      />
    );
  }

  const isWaiting = buzzerRequest === "waiting";

  return (
    <div>
      <div role="status">
        {state.isBuzzing && <span className="sr-only">{a11y.family.buzzing}</span>}
        {isWaiting && <span className="sr-only">{a11y.family.buzzerWaiting}</span>}
        {!state.isBuzzing && buzzerRequest === "timeout" && (
          <p className="mb-2 text-center font-bold text-sos">{copy.family.buzzerTimeout}</p>
        )}
      </div>
      {/* 近距離では、ブザーのボタンを広げて強調する */}
      <div className={cn("grid gap-3", isNear ? "grid-cols-[3fr_2fr]" : "grid-cols-2")}>
        {state.isBuzzing ? (
          <div className="relative">
            <span
              aria-hidden="true"
              className="absolute inset-0 animate-pulse rounded-xl shadow-[0_0_0_6px_rgb(var(--approach)/0.6)]"
            />
            <ActionButton
              variant="outline"
              icon={VolumeX}
              label={copy.buzzerStop}
              className="relative border-approach"
              onClick={props.onStopBuzzer}
            />
          </div>
        ) : (
          <ActionButton
            variant={isNear ? "approach" : "default"}
            icon={isWaiting ? LoaderCircle : BellRing}
            isLoading={isWaiting}
            label={copy.family.buzzerStart}
            className={cn(isNear && "shadow-[0_0_0_6px_rgb(var(--approach)/0.25)]")}
            onClick={props.onStartBuzzer}
          />
        )}
        <ActionButton variant="outline" icon={Check} label={copy.family.markFound} onClick={props.onFound} />
      </div>
    </div>
  );
}
