import { useCallback, useEffect, useRef, useState } from "react";
import { resumeAudio } from "@/lib/audio";
import { vibrate } from "@/lib/utils";

const NOTES_HZ = [880, 1175, 880, 1175];
const NOTE_S = 0.18;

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
    NOTES_HZ.forEach((frequency, i) => {
      const startAt = context.currentTime + i * NOTE_S;
      const oscillator = context.createOscillator();
      const gain = context.createGain();
      oscillator.frequency.value = frequency;
      gain.gain.setValueAtTime(0.4, startAt);
      gain.gain.exponentialRampToValueAtTime(0.001, startAt + NOTE_S);
      oscillator.connect(gain).connect(context.destination);
      oscillator.start(startAt);
      oscillator.stop(startAt + NOTE_S);
    });
  }, []);

  return { isEnabled, notify };
}
