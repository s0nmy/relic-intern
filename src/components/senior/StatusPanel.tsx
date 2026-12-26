import type { ReactNode } from "react";
import { Distance } from "@/components/common/Distance";
import { cn } from "@/lib/utils";

const TONES = {
  key: "bg-key-50",
  sos: "bg-sos-50",
};

type Props = {
  tone: keyof typeof TONES;
  picture: ReactNode;
  /** 残りの距離。まだ分からなければ省く */
  distance?: number | null;
  /** 読み上げだけに使う説明 */
  spoken: string;
  /** 画面に表示する一言 */
  text?: string;
};

/** 今の状態を、面の色・絵・一言で伝える */
export function StatusPanel({ tone, picture, distance, spoken, text }: Props) {
  return (
    <div
      role="status"
      className={cn(
        "flex w-full flex-1 flex-col items-center justify-center gap-6 overflow-hidden rounded-24 px-4 py-4 text-center transition-colors duration-500",
        TONES[tone],
      )}
    >
      {picture}
      <div className={cn("flex flex-col items-center gap-2", !text && "sr-only")}>
        <h1 className="text-std-36B-140 max-[359px]:text-std-28B-150">
          <span className="sr-only">{spoken}</span>
          {text}
        </h1>
        {distance != null && <Distance meters={distance} className="text-key-900" />}
      </div>
    </div>
  );
}
