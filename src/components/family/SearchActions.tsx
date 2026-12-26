import { BellRing, Check, LoaderCircle, Search, VolumeX } from "lucide-react";
import { ActionButton } from "@/components/common/ActionButton";
import { a11y, copy } from "@/lib/copy";
import { cn } from "@/lib/utils";
import type { SharedState } from "@/types/search";

type Props = {
  state: SharedState;
  isNear: boolean;
  /** ブザーを要求して、本人の端末の応答を待っているか */
  isWaiting: boolean;
  onStartSearch: () => void;
  onStartBuzzer: () => void;
  onStopBuzzer: () => void;
  onFound: () => void;
};

export function SearchActions(props: Props) {
  const { state, isNear, isWaiting } = props;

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

  return (
    <div className="grid grid-cols-[3fr_2fr] gap-3">
      <span role="status" className="sr-only">
        {state.isBuzzing && a11y.family.buzzing}
        {isWaiting && a11y.family.buzzerWaiting}
      </span>
      {state.isBuzzing ? (
        <div className="relative">
          <span
            aria-hidden="true"
            className="absolute -inset-1.5 animate-pulse rounded-16 bg-approach-400"
          />
          <ActionButton
            variant="outline"
            icon={VolumeX}
            label={copy.buzzerStop}
            className="relative text-approach-900 hover:bg-approach-50 hover:text-approach-1000 active:bg-approach-100"
            onClick={props.onStopBuzzer}
          />
        </div>
      ) : (
        <ActionButton
          variant={isNear ? "approach" : "default"}
          icon={isWaiting ? LoaderCircle : BellRing}
          isLoading={isWaiting}
          label={copy.family.buzzerStart}
          className={cn(isNear && "ring-[6px] ring-approach-200")}
          onClick={props.onStartBuzzer}
        />
      )}
      <ActionButton variant="outline" icon={Check} label={copy.family.markFound} onClick={props.onFound} />
    </div>
  );
}
