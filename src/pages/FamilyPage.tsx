import { useEffect, useState } from "react";
import { BellOff, PartyPopper, ShieldCheck } from "lucide-react";
import { BackLink } from "@/components/common/BackLink";
import { ConnectionBadge } from "@/components/common/ConnectionBadge";
import { Disclaimer } from "@/components/common/Disclaimer";
import { DemoController } from "@/components/family/DemoController";
import { DistanceDisplay } from "@/components/family/DistanceDisplay";
import { SearchActions, type BuzzerRequest } from "@/components/family/SearchActions";
import { SearchMap } from "@/components/family/SearchMap";
import { SosBanner } from "@/components/family/SosBanner";
import { Alert } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { useDemoStep } from "@/hooks/useDemoStep";
import { useNotificationSound } from "@/hooks/useNotificationSound";
import { useSearchState } from "@/hooks/useSearchState";
import { BUZZER_RESPONSE_TIMEOUT_MS, NEAR_THRESHOLD_M } from "@/lib/constants";
import { copy } from "@/lib/copy";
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

  return (
    <div className="flex min-h-dvh flex-col md:h-dvh md:flex-row">
      <section aria-label="地図" className="relative min-h-[240px] flex-1">
        <SearchMap status={status} seniorLocation={state.seniorLocation} step={step} isNear={isNear} />
        <header className="absolute inset-x-3 top-2 flex items-center justify-between gap-2">
          <div className="shrink-0 rounded-xl bg-card pl-2 shadow">
            <BackLink />
          </div>
          <ConnectionBadge
            isOnline={isPeerOnline}
            onlineLabel={copy.family.connected}
            className="bg-card shadow"
          />
        </header>
      </section>
      <main className="relative flex shrink-0 flex-col gap-3 bg-background px-4 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 shadow-[0_-4px_20px_rgb(15_23_42/0.12)] md:w-[380px] md:overflow-y-auto md:p-5">
        {status === "idle" && (
          <div className="flex items-center gap-3">
            <ShieldCheck className="size-10 shrink-0 text-primary" aria-hidden="true" />
            <div>
              <h1 className="text-xl font-bold">{copy.family.idle}</h1>
              <p className="text-sm text-muted-foreground">
                {copy.family.updatedAt} {formatTime(state.seniorLocation.updatedAt)}
              </p>
            </div>
          </div>
        )}
        {status === "sos" && <SosBanner />}
        {status === "searching" && <DistanceDisplay step={step} isNear={isNear} />}
        {status === "found" && (
          <Alert variant="success">
            <PartyPopper className="size-10" aria-hidden="true" />
            <div>
              <h1 className="text-xl font-bold">{copy.family.found}</h1>
              <p className="text-sm">{copy.family.foundNote}</p>
            </div>
          </Alert>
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

        {!isSoundEnabled && (status === "idle" || status === "sos") && (
          // タップ自体が音を有効にする（useNotificationSound が画面全体のタップを見ている）
          <Button variant="ghost" size="sm">
            <BellOff aria-hidden="true" />
            {copy.family.enableSound}
          </Button>
        )}

        <div className="space-y-2 md:mt-auto">
          <DemoController
            step={demo.step}
            canApproach={status === "searching" && !demo.isLast}
            onApproach={demo.advance}
            onReset={() => {
              demo.reset();
              send({ type: "demo_reset" });
            }}
          />
          <Disclaimer />
        </div>
      </main>
    </div>
  );
}

function formatTime(iso: string) {
  return new Date(iso).toLocaleTimeString("ja-JP", { hour: "2-digit", minute: "2-digit", second: "2-digit" });
}
