import { Undo2, Volume2, VolumeX } from "lucide-react";
import { ActionButton } from "@/components/common/ActionButton";
import { NEAR_THRESHOLD_M } from "@/lib/constants";
import { a11y, copy } from "@/lib/copy";
import type { SharedState } from "@/types/search";
import { ApproachScene } from "./ApproachScene";
import { ReunionScene } from "./ReunionScene";
import { SOSButton } from "./SOSButton";
import { StatusPanel } from "./StatusPanel";

type Props = {
  state: SharedState;
  isOnline: boolean;
  onSos: () => void;
  onCancel: () => void;
  onStopBuzzer: () => void;
};

export function SeniorStatusView({ state, isOnline, onSos, onCancel, onStopBuzzer }: Props) {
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
    case "searching": {
      const { familyDistance: distance, isBuzzing } = state;
      const isNear = distance !== null && distance <= NEAR_THRESHOLD_M;
      // 通信が切れている間は、古い距離を「今」の情報のように見せない
      const text = !isOnline ? copy.senior.reconnecting : isNear ? copy.senior.near : copy.senior.searching;
      return (
        <>
          <StatusPanel
            tone="key"
            picture={isBuzzing ? <BuzzerRipple /> : <ApproachScene distance={distance} isOnline={isOnline} />}
            distance={isOnline ? distance : null}
            spoken={isBuzzing ? a11y.senior.buzzing : isOnline ? a11y.senior.searching : a11y.connecting}
            text={text}
          />
          {isBuzzing && (
            <ActionButton variant="outline" icon={VolumeX} label={copy.buzzerStop} onClick={onStopBuzzer} />
          )}
        </>
      );
    }
    case "found":
      return (
        <StatusPanel
          tone="key"
          picture={<ReunionScene stage="found" />}
          spoken={a11y.senior.found}
          text={copy.found}
        />
      );
  }
}

function BuzzerRipple() {
  return (
    <div aria-hidden="true" className="relative grid size-[min(224px,26vh)] place-items-center">
      {[0, 0.5, 1].map((delay) => (
        <span
          key={delay}
          className="absolute inset-0 animate-ripple rounded-full border-[12px] border-key-900/40"
          style={{ animationDelay: `${delay}s` }}
        />
      ))}
      <span className="relative grid size-[78%] place-items-center rounded-full bg-key-900 text-white">
        <Volume2 className="size-[55%]" />
      </span>
    </div>
  );
}
