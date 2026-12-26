import type { ChannelEvent, ChannelMessage } from "@/types/events";
import type { Role } from "@/types/search";

function createId(): string {
  // randomUUID は https か localhost でしか使えない（LAN内のスマートフォンから開く場合など）
  return typeof crypto.randomUUID === "function"
    ? crypto.randomUUID()
    : `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
}

export function createMessage(role: Role, event: ChannelEvent): ChannelMessage {
  return { ...event, id: createId(), sentAt: new Date().toISOString(), sender: role };
}
