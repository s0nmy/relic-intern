import { useLayoutEffect, useRef } from "react";

/** 購読やタイマーを張り直さずに、最新の値やコールバックを参照する */
export function useLatest<T>(value: T) {
  const ref = useRef(value);
  useLayoutEffect(() => {
    ref.current = value;
  });
  return ref;
}
