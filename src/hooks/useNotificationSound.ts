import { useCallback, useEffect, useRef, useState } from "react";
import { playNotes, resumeAudio } from "@/lib/audio";
import { vibrate } from "@/lib/utils";

const NOTES_HZ = [880, 1175, 880, 1175];

/** 家族側のSOS通知音。画面のどこかを最初にタップしたときに有効になる */
export function useNotificationSound() {
  const contextRef = useRef<AudioContext | null>(null);
  const [isEnabled, setIsEnabled] = useState(false);

  useEffect(() => {
    const enable = async () => {
      contextRef.current ??= new AudioContext();
      if (await resumeAudio(contextRef.current)) setIsEnabled(true);
    };
    window.addEventListener("click", enable);
    return () => {
      window.removeEventListener("click", enable);
      void contextRef.current?.close();
      contextRef.current = null;
    };
  }, []);

  const notify = useCallback(() => {
    vibrate([300, 150, 300]);
    const context = contextRef.current;
    if (context?.state !== "running") return;
    playNotes(context, NOTES_HZ, 0.4);
  }, []);

  return { isEnabled, notify };
}
