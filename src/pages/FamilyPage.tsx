import { useEffect, useState } from "react";
import { BellOff, CircleCheck, Clock, Siren } from "lucide-react";
import { Disclaimer } from "@/components/common/Disclaimer";
import { PageHeader } from "@/components/common/PageHeader";
import { PersonIcon } from "@/components/common/PersonIcon";
import { DemoController } from "@/components/family/DemoController";
import { DistanceDisplay } from "@/components/family/DistanceDisplay";
import { SearchActions } from "@/components/family/SearchActions";
import { SearchMap } from "@/components/family/SearchMap";
import { Button } from "@/components/ui/button";
import { useDemoStep } from "@/hooks/useDemoStep";
import { useNotificationSound } from "@/hooks/useNotificationSound";
import { useSearchState } from "@/hooks/useSearchState";
import { BUZZER_RESPONSE_TIMEOUT_MS, NEAR_THRESHOLD_M } from "@/lib/constants";
import { a11y, copy } from "@/lib/copy";
import { DEMO_STEPS } from "@/lib/demoLocations";

type BuzzerRequest = "none" | "waiting" | "timeout";

export function FamilyPage() {
  const { state, send, isPeerOnline } = useSearchState("family");
  const { isEnabled: isSoundEnabled, notify } = useNotificationSound();
  const demo = useDemoStep();
  const [buzzerRequest, setBuzzerRequest] = useState<BuzzerRequest>("none");

  const { status, isAcknowledged, isBuzzing, familyDistance } = state;
  const step = DEMO_STEPS[demo.step];
  const isNear = status === "searching" && step.distance <= NEAR_THRESHOLD_M;

  // 受信確認は自動で返す。後から開いて同期で知った場合も同じ
  useEffect(() => {
    if (status === "sos" && !isAcknowledged) send({ type: "sos_received" });
  }, [status, isAcknowledged, send]);

  // 本人が「本当に来ているか」を確かめられるよう、移動するたびに距離を伝える
  useEffect(() => {
    if (status === "searching" && familyDistance !== step.distance) {
      send({ type: "family_moved", payload: { distance: step.distance } });
    }
  }, [status, familyDistance, step.distance, send]);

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
            <Button variant="icon" size="icon" aria-label={a11y.family.enableSound}>
              <BellOff aria-hidden="true" />
            </Button>
          )}
        </PageHeader>
      </section>
      <main className="relative -mt-4 flex shrink-0 flex-col gap-4 rounded-t-24 bg-white px-4 pb-[max(1rem,env(safe-area-inset-bottom))] pt-5 shadow-3 md:mt-0 md:w-[400px] md:overflow-y-auto md:rounded-none md:p-6">
        {/* 状態が変わっても地図とボタンが動かないよう、どの状態でも同じ高さの2段にする */}
        <div className="grid grid-rows-[4.5rem_5rem] gap-4 md:my-auto">
          {status === "idle" && (
            <h1 className="flex items-center gap-4">
              <PersonIcon person="senior" size="sm" />
              <span className="flex items-center gap-2 text-std-28B-150 tabular-nums">
                <Clock className="size-7 text-solid-gray-600" aria-hidden="true" />
                <span className="sr-only">{a11y.family.updatedAt}</span>
                {formatTime(state.seniorLocation.updatedAt)}
              </span>
            </h1>
          )}
          {status === "sos" && (
            <h1
              role="alert"
              className="flex items-center justify-center gap-3 rounded-12 border-[6px] border-sos-900 text-std-26B-150 text-sos-900"
            >
              <Siren className="size-9 animate-pulse" aria-hidden="true" />
              {copy.family.sos}
            </h1>
          )}
          {status === "searching" && (
            <DistanceDisplay
              stepIndex={demo.step}
              isNear={isNear}
              hasNoResponse={!isBuzzing && buzzerRequest === "timeout"}
            />
          )}
          {status === "found" ? (
            <h1
              role="status"
              className="row-span-2 flex items-center justify-center gap-3 rounded-12 bg-key-50 text-std-32B-150"
            >
              <CircleCheck className="size-12 fill-key-900 text-key-50" aria-hidden="true" />
              {copy.found}
            </h1>
          ) : (
            <SearchActions
              state={state}
              isNear={isNear}
              isWaiting={buzzerRequest === "waiting"}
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
          )}
        </div>

        <footer className="flex flex-wrap items-center justify-between gap-x-2 gap-y-3">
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
