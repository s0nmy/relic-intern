import { BellRing, Check, LoaderCircle, Search, VolumeX } from "lucide-react";
import { ActionButton } from "@/components/common/ActionButton";
import { a11y, copy } from "@/lib/copy";
import type { SharedState } from "@/types/search";

type Props = {
  state: SharedState;
  /** ブザーを要求して、本人の端末の応答を待っているか */
  isWaiting: boolean;
  onStartSearch: () => void;
  onStartBuzzer: () => void;
  onStopBuzzer: () => void;
  onFound: () => void;
};

export function SearchActions(props: Props) {
  const { state, isWaiting } = props;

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
        <ActionButton icon={VolumeX} label={copy.buzzerStop} onClick={props.onStopBuzzer} />
      ) : (
        <ActionButton
          icon={isWaiting ? LoaderCircle : BellRing}
          isLoading={isWaiting}
          label={copy.family.buzzerStart}
          onClick={props.onStartBuzzer}
        />
      )}
      <ActionButton variant="soft" icon={Check} label={copy.family.markFound} onClick={props.onFound} />
    </div>
  );
}
