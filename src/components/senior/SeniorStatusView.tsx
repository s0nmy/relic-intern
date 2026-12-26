import { Undo2, Volume2, VolumeX } from "lucide-react";
import { ActionButton } from "@/components/common/ActionButton";
import { a11y, copy } from "@/lib/copy";
import type { SharedState } from "@/types/search";
import { ReunionScene } from "./ReunionScene";
import { SOSButton } from "./SOSButton";
import { StatusPanel } from "./StatusPanel";

type Props = {
  state: SharedState;
  onSos: () => void;
  onCancel: () => void;
  onStopBuzzer: () => void;
};

export function SeniorStatusView({ state, onSos, onCancel, onStopBuzzer }: Props) {
  switch (state.status) {
    case "idle":
      return (
        <div className="flex flex-1 items-center justify-center pt-[8vh]">
          <SOSButton onPress={onSos} />
        </div>
      );
    case "sos":
      return (
        <>
          <StatusPanel
            tone="sos"
            picture={<ReunionScene stage={state.isAcknowledged ? "delivered" : "sending"} />}
            spoken={state.isAcknowledged ? a11y.senior.delivered : a11y.senior.sending}
            text={state.isAcknowledged ? copy.senior.delivered : undefined}
          />
          <ActionButton variant="outline" icon={Undo2} label={copy.senior.cancel} onClick={onCancel} />
        </>
      );
    case "searching":
      if (!state.isBuzzing) {
        return (
          <StatusPanel
            tone="key"
            picture={<ReunionScene stage="searching" />}
            spoken={a11y.senior.searching}
            text={copy.senior.searching}
          />
        );
      }
      return (
        <>
          <StatusPanel tone="approach" picture={<BuzzerRipple />} spoken={a11y.senior.buzzing} />
          <ActionButton variant="outline" icon={VolumeX} label={copy.buzzerStop} onClick={onStopBuzzer} />
        </>
      );
    case "found":
      return (
        <StatusPanel
          tone="success"
          picture={<ReunionScene stage="found" />}
          spoken={a11y.senior.found}
          text={copy.found}
        />
      );
  }
}

function BuzzerRipple() {
  return (
    <div aria-hidden="true" className="relative grid size-56 place-items-center">
      {[0, 0.5, 1].map((delay) => (
        <span
          key={delay}
          className="absolute inset-0 animate-ripple rounded-full border-[12px] border-approach-500"
          style={{ animationDelay: `${delay}s` }}
        />
      ))}
      <span className="relative grid size-44 place-items-center rounded-full bg-approach-800 text-white">
        <Volume2 className="size-24" />
      </span>
    </div>
  );
}
