import { clsx, type ClassValue } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

/** DADS の文字スタイル（text-std-24B-150 など）を、文字色と取り違えないようにする */
const twMerge = extendTailwindMerge({
  extend: {
    classGroups: {
      "font-size": [{ text: [(value: string) => /^(dsp|std|dns|oln|mono)-/.test(value)] }],
    },
  },
});

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/** 対応していない端末や、まだ画面が操作されていないとき（ブラウザに拒否される）は何もしない */
export function vibrate(pattern: number | number[]) {
  if (navigator.userActivation?.hasBeenActive === false) return;
  navigator.vibrate?.(pattern);
}
