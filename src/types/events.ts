import type { Location, Role, SharedState } from "./search";

export type EventMeta = {
  id: string;
  /** ISO 8601 */
  sentAt: string;
  sender: Role;
};

export type ChannelEvent =
  | { type: "sos_sent"; payload: { seniorLocation: Location } }
  | { type: "sos_received" }
  | { type: "sos_cancelled" }
  | { type: "search_started" }
  | { type: "family_moved"; payload: { distance: number } }
  | { type: "buzzer_start" }
  | { type: "buzzer_started" }
  | { type: "buzzer_stop" }
  | { type: "person_found" }
  | { type: "demo_reset" }
  | { type: "state_request" }
  | { type: "state_sync"; payload: { state: SharedState } }
  | { type: "ping" };

export type ChannelMessage = EventMeta & ChannelEvent;
