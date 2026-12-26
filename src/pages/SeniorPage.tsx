import { useEffect, useRef, useState } from "react";
import { BackLink } from "@/components/common/BackLink";
import { ConnectionBadge } from "@/components/common/ConnectionBadge";
import { AudioUnlockOverlay } from "@/components/senior/AudioUnlockOverlay";
import { SeniorStatusView } from "@/components/senior/SeniorStatusView";
import { useBuzzer } from "@/hooks/useBuzzer";
import { useSearchState } from "@/hooks/useSearchState";
import { useWakeLock } from "@/hooks/useWakeLock";
import { copy } from "@/lib/copy";
import { getSeniorLocation } from "@/lib/demoLocations";

export function SeniorPage() {
  const [isUnlocked, setIsUnlocked] = useState(false);
  /** 音を有効にする前に届いたブザーの要求。有効になった時点で鳴らす */
  const hasPendingBuzzer = useRef(false);

  const { state, stateRef, send, isPeerOnline } = useSearchState("senior", (message) => {
    switch (message.type) {
      case "buzzer_start":
        void startBuzzer();
        break;
      case "buzzer_stop":
      case "person_found":
      case "demo_reset":
        hasPendingBuzzer.current = false;
        buzzer.stop();
        break;
    }
  });
  const buzzer = useBuzzer(() => send({ type: "buzzer_stop" }));
  useWakeLock(isUnlocked);

  async function startBuzzer() {
    if (stateRef.current.status !== "searching") return;
    hasPendingBuzzer.current = true;
    if (await buzzer.start()) {
      hasPendingBuzzer.current = false;
      send({ type: "buzzer_started" });
    } else if (hasPendingBuzzer.current) {
      // 音を出せない状態なので、もう一度タップしてもらう
      setIsUnlocked(false);
    }
  }

  async function unlock() {
    const isReady = await buzzer.unlock();
    setIsUnlocked(isReady);
    if (isReady && hasPendingBuzzer.current) void startBuzzer();
    return isReady;
  }

  // 鳴動中に再読み込みすると、同期した状態は「鳴動中」でも実際には鳴っていない。家族側の表示を実態に合わせる
  useEffect(() => {
    if (!isUnlocked && state.isBuzzing) send({ type: "buzzer_stop" });
  }, [isUnlocked, state.isBuzzing, send]);

  return (
    <div className="mx-auto flex min-h-dvh max-w-[480px] flex-col px-5 pb-[max(1.5rem,env(safe-area-inset-bottom))] pt-2">
      <header>
        <BackLink />
      </header>
      {isUnlocked ? (
        <main className="flex flex-1 flex-col items-center text-center">
          <ConnectionBadge
            isOnline={isPeerOnline}
            onlineLabel={copy.senior.connected}
            className="px-4 py-2 text-xl"
          />
          <SeniorStatusView
            state={state}
            onSos={() => send({ type: "sos_sent", payload: { seniorLocation: getSeniorLocation() } })}
            onCancel={() => send({ type: "sos_cancelled" })}
            onStopBuzzer={() => {
              buzzer.stop();
              send({ type: "buzzer_stop" });
            }}
          />
        </main>
      ) : (
        <AudioUnlockOverlay onUnlock={unlock} />
      )}
    </div>
  );
}
