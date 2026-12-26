import type { ChannelEvent, ChannelMessage } from "@/types/events";

/**
 * 端末間の通信を抽象化したインターフェース。
 * 画面側はこの型にだけ依存し、BroadcastChannel や Supabase を直接触らない。
 */
export interface FamilyChannel {
  connect(): Promise<void>;
  /** EventMeta を付けて送信し、送ったメッセージを返す（自分の状態への反映に使う） */
  send(event: ChannelEvent): ChannelMessage;
  subscribe(handler: (message: ChannelMessage) => void): () => void;
  /** 相手の端末とつながっているかの変化を受け取る。判定方法は実装ごとに異なる */
  subscribePeer(handler: (isOnline: boolean) => void): () => void;
  disconnect(): void;
}
