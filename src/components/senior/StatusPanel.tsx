import type { ReactNode } from "react";
import { Distance } from "@/components/common/Distance";
import { cn } from "@/lib/utils";

type Props = {
  picture: ReactNode;
  /** 残りの距離。まだ分からなければ省く */
  distance?: number | null;
  /** 読み上げだけに使う説明 */
  spoken: string;
  /** 画面に表示する一言 */
  text?: string;
};

/** 今の状態を、絵と一言で伝える */
export function StatusPanel({ picture, distance, spoken, text }: Props) {
  return (
    <div
      role="status"
      className="flex w-full flex-1 flex-col items-center justify-center gap-6 py-4 text-center"
    >
      {picture}
      <div className={cn("flex flex-col items-center gap-2", !text && "sr-only")}>
        <h1 className="text-std-36B-140 max-[359px]:text-std-28B-150">
          <span className="sr-only">{spoken}</span>
          {text}
        </h1>
        {distance != null && <Distance meters={distance} />}
      </div>
    </div>
  );
}
