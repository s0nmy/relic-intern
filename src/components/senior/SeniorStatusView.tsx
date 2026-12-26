import type { ReactNode } from "react";
import { Undo2, Volume2, VolumeX } from "lucide-react";
import { ActionButton } from "@/components/common/ActionButton";
import { a11y, copy } from "@/lib/copy";
import type { SharedState } from "@/types/search";
import { ReunionScene } from "./ReunionScene";
import { SOSButton } from "./SOSButton";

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
        <div className="flex flex-1 items-end pb-[12vh]">
          <SOSButton onPress={onSos} />
        </div>
      );
    case "sos":
      return (
        <>
          <Status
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
          <Status
            picture={<ReunionScene stage="searching" />}
            spoken={a11y.senior.searching}
            text={copy.senior.searching}
          />
        );
      }
      return (
        <>
          <Status picture={<BuzzerRipple />} spoken={a11y.senior.buzzing} />
          <ActionButton variant="outline" icon={VolumeX} label={copy.buzzerStop} onClick={onStopBuzzer} />
        </>
      );
    case "found":
      return <Status picture={<ReunionScene stage="found" />} spoken={a11y.senior.found} text={copy.found} />;
  }
}

/** spoken は読み上げだけに使い、画面には text だけを表示する */
function Status({ picture, spoken, text }: { picture: ReactNode; spoken: string; text?: string }) {
  return (
    <div role="status" className="flex flex-1 flex-col items-center justify-center gap-10">
      {picture}
      <h1 className="text-4xl font-bold">
        <span className="sr-only">{spoken}</span>
        {text}
      </h1>
    </div>
  );
}

function BuzzerRipple() {
  return (
    <div aria-hidden="true" className="relative grid size-48 place-items-center">
      {[0, 0.5, 1].map((delay) => (
        <span
          key={delay}
          className="absolute inset-0 animate-ripple rounded-full border-[10px] border-approach"
          style={{ animationDelay: `${delay}s` }}
        />
      ))}
      <span className="relative grid size-36 place-items-center rounded-full bg-approach">
        <Volume2 className="size-20" />
      </span>
    </div>
  );
}
