import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/** 対応していない端末や、まだ画面が操作されていないとき（ブラウザに拒否される）は何もしない */
export function vibrate(pattern: number | number[]) {
  if (navigator.userActivation?.hasBeenActive === false) return;
  navigator.vibrate?.(pattern);
}
