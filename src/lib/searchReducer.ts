import type { ChannelMessage } from "@/types/events";
import type { SharedState } from "@/types/search";
import { AUTO_RESET_MS } from "./constants";
import { getSeniorLocation } from "./demoLocations";

/** 通信を介さず、各端末のタイマーで発生する操作 */
export type LocalAction = { type: "auto_reset" };

/** 起動直後の状態。相手の状態を必ず優先できるよう、updatedAt は最も古い時刻にする */
export function createInitialState(updatedAt = new Date(0).toISOString()): SharedState {
  return {
    status: "idle",
    seniorLocation: getSeniorLocation(),
    isAcknowledged: false,
    isBuzzing: false,
    familyDistance: null,
    updatedAt,
  };
}

export function searchReducer(state: SharedState, message: ChannelMessage | LocalAction): SharedState {
  switch (message.type) {
    case "sos_sent":
      // 発見後の自動リセットは端末ごとに少しずれるため、found の間もSOSを取りこぼさない
      if (state.status !== "idle" && state.status !== "found") return state;
      return {
        status: "sos",
        seniorLocation: message.payload.seniorLocation,
        isAcknowledged: false,
        isBuzzing: false,
        familyDistance: null,
        updatedAt: message.sentAt,
      };
    case "sos_received":
      if (state.status !== "sos") return state;
      return { ...state, isAcknowledged: true, updatedAt: message.sentAt };
    case "sos_cancelled":
      if (state.status !== "sos") return state;
      return { ...state, status: "idle", isAcknowledged: false, updatedAt: message.sentAt };
    case "search_started":
      if (state.status === "searching") return state;
      return { ...state, status: "searching", isBuzzing: false, familyDistance: null, updatedAt: message.sentAt };
    case "family_moved":
      if (state.status !== "searching") return state;
      return { ...state, familyDistance: message.payload.distance, updatedAt: message.sentAt };
    case "buzzer_started":
      if (state.status !== "searching") return state;
      return { ...state, isBuzzing: true, updatedAt: message.sentAt };
    case "buzzer_stop":
      if (!state.isBuzzing) return state;
      return { ...state, isBuzzing: false, updatedAt: message.sentAt };
    case "person_found":
      if (state.status !== "searching") return state;
      return { ...state, status: "found", isBuzzing: false, updatedAt: message.sentAt };
    case "demo_reset":
      return createInitialState(message.sentAt);
    case "auto_reset":
      if (state.status !== "found") return state;
      // 両端末で同じ値になるよう、現在時刻ではなく発見時刻から求める
      return createInitialState(new Date(Date.parse(state.updatedAt) + AUTO_RESET_MS).toISOString());
    case "state_sync":
      return message.payload.state.updatedAt > state.updatedAt ? message.payload.state : state;
    case "buzzer_start":
    case "state_request":
    case "ping":
      return state;
  }
}
