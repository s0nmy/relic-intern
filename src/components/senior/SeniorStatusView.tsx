import type { ReactNode } from "react";
import { BellRing, CircleCheck, Undo2 } from "lucide-react";
import { OmamoriMark } from "@/components/common/OmamoriMark";
import { Button } from "@/components/ui/button";
import { copy } from "@/lib/copy";
import type { SharedState } from "@/types/search";
import { BuzzerRipple } from "./BuzzerRipple";
import { SOSButton } from "./SOSButton";

type Props = {
  state: SharedState;
  onSos: () => void;
  onCancel: () => void;
  onStopBuzzer: () => void;
};

export function SeniorStatusView({ state, onSos, onCancel, onStopBuzzer }: Props) {
  if (state.status === "searching" && state.isBuzzing) return <BuzzerRipple onStop={onStopBuzzer} />;

  switch (state.status) {
    case "idle":
      return (
        <>
          <h1 className="flex flex-1 items-center text-[32px] font-bold leading-snug">{copy.senior.idle}</h1>
          <div className="pb-10 pt-4">
            <SOSButton onPress={onSos} />
          </div>
        </>
      );
    case "sos":
      return (
        <>
          <Message
            icon={
              <span className="grid size-40 place-items-center rounded-full bg-sos text-white">
                <BellRing className="size-20" aria-hidden="true" />
              </span>
            }
            title={copy.senior.sosTitle}
          >
            {state.isAcknowledged ? (
              <span className="inline-flex items-center gap-2 text-2xl font-bold text-primary">
                <CircleCheck className="size-8 shrink-0" aria-hidden="true" />
                {copy.senior.sosDelivered}
              </span>
            ) : (
              copy.senior.sosSending
            )}
          </Message>
          <Button variant="outline" size="lg" className="min-h-20 w-full px-3 text-2xl" onClick={onCancel}>
            <Undo2 aria-hidden="true" />
            {copy.senior.sosCancel}
          </Button>
        </>
      );
    case "searching":
      return (
        <Message
          icon={
            <span className="relative grid size-56 place-items-center">
              <span className="absolute inset-0 animate-glow rounded-full bg-primary/15" />
              <OmamoriMark className="relative size-32" />
            </span>
          }
          title={copy.senior.searchingTitle}
        >
          {copy.senior.searchingNote}
        </Message>
      );
    case "found":
      return (
        <Message
          icon={<CircleCheck className="size-40 text-success" strokeWidth={1.75} aria-hidden="true" />}
          title={copy.senior.found}
        >
          {copy.senior.foundNote}
        </Message>
      );
  }
}

function Message({ icon, title, children }: { icon: ReactNode; title: string; children: ReactNode }) {
  return (
    <div role="status" className="flex flex-1 flex-col items-center justify-center gap-6">
      {icon}
      <h1 className="text-[32px] font-bold leading-snug">{title}</h1>
      <p className="text-xl leading-relaxed">{children}</p>
    </div>
  );
}
