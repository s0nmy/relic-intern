import { useCallback, useRef, useState } from "react";
import { createInitialState, searchReducer, type LocalAction } from "@/lib/searchReducer";
import type { ChannelEvent, ChannelMessage } from "@/types/events";
import type { Role } from "@/types/search";
import { useAutoReset } from "./useAutoReset";
import { useFamilyChannel } from "./useFamilyChannel";

/**
 * 共有状態と通信をつなぐ。送信したイベントは、相手の応答を待たずに自分の状態にも反映する。
 * onReceive は、音を鳴らすなど状態以外の処理に使う（状態に反映した後に呼ばれる）
 */
export function useSearchState(role: Role, onReceive?: (message: ChannelMessage) => void) {
  const [state, setState] = useState(() => createInitialState());
  // 受信処理の中で常に最新の状態を参照できるよう、refを正とする
  const stateRef = useRef(state);

  const apply = useCallback((message: ChannelMessage | LocalAction) => {
    stateRef.current = searchReducer(stateRef.current, message);
    setState(stateRef.current);
  }, []);

  const { send: sendToPeer, isPeerOnline } = useFamilyChannel(role, (message) => {
    if (message.type === "state_request") {
      sendToPeer({ type: "state_sync", payload: { state: stateRef.current } });
      return;
    }
    apply(message);
    onReceive?.(message);
  });

  const send = useCallback(
    (event: ChannelEvent) => {
      const message = sendToPeer(event);
      if (message) apply(message);
    },
    [sendToPeer, apply],
  );

  useAutoReset(state, () => apply({ type: "auto_reset" }));

  return { state, stateRef, send, isPeerOnline };
}
