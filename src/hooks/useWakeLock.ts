import { useEffect } from "react";

/** 有効な間、画面が消灯しないようにする。対応していないブラウザでは何もしない */
export function useWakeLock(isEnabled: boolean) {
  useEffect(() => {
    if (!isEnabled || !("wakeLock" in navigator)) return;
    let isActive = true;
    let sentinel: WakeLockSentinel | null = null;

    // タブが裏に回ると解除されるため、表に戻るたびに取り直す
    const acquire = async () => {
      if (document.visibilityState !== "visible") return;
      try {
        const lock = await navigator.wakeLock.request("screen");
        if (isActive) sentinel = lock;
        else void lock.release();
      } catch {
        // 省電力モードなどで拒否されることがある。なくても動作に支障はない
      }
    };
    void acquire();
    document.addEventListener("visibilitychange", acquire);
    return () => {
      isActive = false;
      document.removeEventListener("visibilitychange", acquire);
      void sentinel?.release();
    };
  }, [isEnabled]);
}
