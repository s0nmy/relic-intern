import { useEffect, useState } from "react";
import { BellOff, CircleCheck, Clock, Siren } from "lucide-react";
import { Disclaimer } from "@/components/common/Disclaimer";
import { PageHeader } from "@/components/common/PageHeader";
import { DemoController } from "@/components/family/DemoController";
import { DistanceDisplay } from "@/components/family/DistanceDisplay";
import { SearchActions, type BuzzerRequest } from "@/components/family/SearchActions";
import { SearchMap } from "@/components/family/SearchMap";
import { Button } from "@/components/ui/button";
import { useDemoStep } from "@/hooks/useDemoStep";
import { useNotificationSound } from "@/hooks/useNotificationSound";
import { useSearchState } from "@/hooks/useSearchState";
import { BUZZER_RESPONSE_TIMEOUT_MS, NEAR_THRESHOLD_M } from "@/lib/constants";
import { a11y, copy } from "@/lib/copy";
import { DEMO_STEPS } from "@/lib/demoLocations";

export function FamilyPage() {
  const { state, send, isPeerOnline } = useSearchState("family");
  const { isEnabled: isSoundEnabled, notify } = useNotificationSound();
  const demo = useDemoStep();
  const [buzzerRequest, setBuzzerRequest] = useState<BuzzerRequest>("none");

  const { status, isAcknowledged, isBuzzing } = state;
  const step = DEMO_STEPS[demo.step];
  const isNear = status === "searching" && step.distance <= NEAR_THRESHOLD_M;

  // 受信確認は自動で返す。後から開いて同期で知った場合も同じ
  useEffect(() => {
    if (status === "sos" && !isAcknowledged) send({ type: "sos_received" });
  }, [status, isAcknowledged, send]);

  useEffect(() => {
    if (status === "sos") notify();
  }, [status, notify]);

  useEffect(() => {
    if (isBuzzing || status !== "searching") setBuzzerRequest("none");
  }, [isBuzzing, status]);

  useEffect(() => {
    if (buzzerRequest !== "waiting") return;
    const timer = window.setTimeout(() => setBuzzerRequest("timeout"), BUZZER_RESPONSE_TIMEOUT_MS);
    return () => window.clearTimeout(timer);
  }, [buzzerRequest]);

  const isWatching = status === "idle" || status === "sos";

  return (
    <div className="flex min-h-dvh flex-col md:h-dvh md:flex-row">
      <section aria-label={a11y.family.map} className="relative min-h-[240px] flex-1">
        <SearchMap status={status} seniorLocation={state.seniorLocation} step={step} isNear={isNear} />
        <PageHeader
          isOnline={isPeerOnline}
          onlineLabel={a11y.family.connected}
          className="absolute inset-x-3 top-3"
        >
          {isWatching && !isSoundEnabled && (
            // タップ自体が音を有効にする（useNotificationSound が画面全体のタップを見ている）
            <Button variant="floating" size="icon" aria-label={a11y.family.enableSound}>
              <BellOff aria-hidden="true" />
            </Button>
          )}
        </PageHeader>
        {isWatching && (
          <p className="absolute bottom-7 left-3 flex items-center gap-1.5 rounded-full bg-card px-3 py-1.5 text-sm font-bold tabular-nums shadow">
            <Clock className="size-4" aria-hidden="true" />
            <span className="sr-only">{a11y.family.updatedAt}</span>
            {formatTime(state.seniorLocation.updatedAt)}
          </p>
        )}
      </section>
      <main className="relative flex shrink-0 flex-col gap-4 bg-background px-4 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-4 shadow-[0_-4px_20px_rgb(15_23_42/0.12)] md:w-[340px] md:justify-center md:overflow-y-auto md:p-5">
        {status === "sos" && (
          <h1 role="alert" className="flex items-center justify-center gap-3 text-2xl font-black text-sos">
            <Siren className="size-10 animate-pulse" aria-hidden="true" />
            {copy.family.sos}
          </h1>
        )}
        {status === "searching" && <DistanceDisplay stepIndex={demo.step} isNear={isNear} />}
        {status === "found" && (
          <h1 role="status" className="flex items-center justify-center gap-3 py-5 text-2xl font-bold">
            <CircleCheck className="size-12 text-success" aria-hidden="true" />
            {copy.found}
          </h1>
        )}

        <SearchActions
          state={state}
          isNear={isNear}
          buzzerRequest={buzzerRequest}
          onStartSearch={() => {
            demo.reset();
            send({ type: "search_started" });
          }}
          onStartBuzzer={() => {
            setBuzzerRequest("waiting");
            send({ type: "buzzer_start" });
          }}
          onStopBuzzer={() => send({ type: "buzzer_stop" })}
          onFound={() => send({ type: "person_found" })}
        />

        <footer className="flex items-center justify-between gap-2">
          <DemoController
            canApproach={status === "searching" && !demo.isLast}
            onApproach={demo.advance}
            onReset={() => {
              demo.reset();
              send({ type: "demo_reset" });
            }}
          />
          <Disclaimer />
        </footer>
      </main>
    </div>
  );
}

function formatTime(iso: string) {
  return new Date(iso).toLocaleTimeString("ja-JP", { hour: "2-digit", minute: "2-digit" });
}
