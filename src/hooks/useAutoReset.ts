import { useEffect } from "react";
import { AUTO_RESET_MS } from "@/lib/constants";
import type { SharedState } from "@/types/search";
import { useLatest } from "./useLatest";

/** 発見から一定時間たったら通常画面に戻す。各端末がそれぞれのタイマーで戻る */
export function useAutoReset({ status, updatedAt }: SharedState, onReset: () => void) {
  const onResetRef = useLatest(onReset);

  useEffect(() => {
    if (status !== "found") return;
    const remaining = Date.parse(updatedAt) + AUTO_RESET_MS - Date.now();
    const timer = window.setTimeout(
      () => onResetRef.current(),
      Math.min(Math.max(remaining, 0), AUTO_RESET_MS),
    );
    return () => window.clearTimeout(timer);
  }, [status, updatedAt, onResetRef]);
}
