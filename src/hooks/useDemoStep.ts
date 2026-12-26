import { useCallback, useState } from "react";
import { DEMO_STEPS } from "@/lib/demoLocations";

const STORAGE_KEY = "omamori-demo-step";
const LAST_STEP = DEMO_STEPS.length - 1;

/** 家族側だけが持つ、移動シミュレーションの進み具合。再読み込みしても続きから再開できる */
export function useDemoStep() {
  const [step, setStep] = useState(() => {
    const saved = Number(sessionStorage.getItem(STORAGE_KEY));
    return Number.isInteger(saved) && saved >= 0 && saved <= LAST_STEP ? saved : 0;
  });

  const update = useCallback((next: number) => {
    sessionStorage.setItem(STORAGE_KEY, String(next));
    setStep(next);
  }, []);

  return {
    step,
    isLast: step === LAST_STEP,
    advance: () => update(Math.min(step + 1, LAST_STEP)),
    reset: () => update(0),
  };
}
