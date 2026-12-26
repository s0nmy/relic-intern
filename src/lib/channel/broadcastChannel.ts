import { CHANNEL_NAME, PEER_TIMEOUT_MS, PING_INTERVAL_MS } from "@/lib/constants";
import type { ChannelEvent, ChannelMessage } from "@/types/events";
import type { Role } from "@/types/search";
import { createMessage } from "./createMessage";
import type { FamilyChannel } from "./types";

/** フェーズ1：同じブラウザのタブ間で通信する。相手の在席は ping で判定する */
export class LocalFamilyChannel implements FamilyChannel {
  private channel: BroadcastChannel | null = null;
  private timer: number | undefined;
  private lastPingAt = 0;
  private lastSeenAt = 0;
  private isPeerOnline = false;
  private readonly messageHandlers = new Set<(message: ChannelMessage) => void>();
  private readonly peerHandlers = new Set<(isOnline: boolean) => void>();

  constructor(private readonly role: Role) {}

  async connect() {
    this.channel = new BroadcastChannel(CHANNEL_NAME);
    this.channel.onmessage = (event: MessageEvent<ChannelMessage>) => this.receive(event.data);
    this.ping();
    this.timer = window.setInterval(() => {
      this.ping();
      if (Date.now() - this.lastSeenAt > PEER_TIMEOUT_MS) this.setPeerOnline(false);
    }, PING_INTERVAL_MS);
  }

  send(event: ChannelEvent) {
    const message = createMessage(this.role, event);
    this.channel?.postMessage(message);
    return message;
  }

  subscribe(handler: (message: ChannelMessage) => void) {
    this.messageHandlers.add(handler);
    return () => void this.messageHandlers.delete(handler);
  }

  subscribePeer(handler: (isOnline: boolean) => void) {
    this.peerHandlers.add(handler);
    return () => void this.peerHandlers.delete(handler);
  }

  disconnect() {
    window.clearInterval(this.timer);
    this.channel?.close();
    this.channel = null;
  }

  private receive(message: ChannelMessage) {
    if (message.sender === this.role) return;
    this.lastSeenAt = Date.now();
    this.setPeerOnline(true);
    if (message.type === "ping") {
      // 裏に回ったタブはタイマーが間引かれるため、受信をきっかけに応答する。
      // 間隔を空けているので、互いに応答し続けることはない
      if (Date.now() - this.lastPingAt > PING_INTERVAL_MS - 500) this.ping();
      return;
    }
    this.messageHandlers.forEach((handler) => handler(message));
  }

  private ping() {
    this.lastPingAt = Date.now();
    this.send({ type: "ping" });
  }

  private setPeerOnline(isOnline: boolean) {
    if (this.isPeerOnline === isOnline) return;
    this.isPeerOnline = isOnline;
    this.peerHandlers.forEach((handler) => handler(isOnline));
  }
}
