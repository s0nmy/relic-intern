import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

const TONES = {
  key: "bg-key-50",
  sos: "bg-sos-50",
  approach: "bg-approach-50",
  success: "bg-success-50",
};

type Props = {
  tone: keyof typeof TONES;
  picture: ReactNode;
  /** 読み上げだけに使う説明 */
  spoken: string;
  /** 画面に表示する一言 */
  text?: string;
};

/** 今の状態を、面の色・絵・一言で伝える */
export function StatusPanel({ tone, picture, spoken, text }: Props) {
  return (
    <div
      role="status"
      className={cn(
        "flex w-full flex-1 flex-col items-center justify-center gap-6 overflow-hidden rounded-24 px-4 py-4 text-center transition-colors duration-500",
        TONES[tone],
      )}
    >
      {picture}
      <h1 className={cn(text ? "text-std-36B-140" : "sr-only")}>
        <span className="sr-only">{spoken}</span>
        {text}
      </h1>
    </div>
  );
}
