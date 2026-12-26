import type { Role } from "@/types/search";
import type { FamilyChannel } from "./types";

/**
 * フェーズ2で実装する。手順は docs/tech-stack.md を参照。
 *
 * - connect       : supabase.channel(CHANNEL_NAME, { config: { broadcast: { self: false }, presence: { key: role } } })
 *                   を subscribe し、SUBSCRIBED になったら channel.track() して resolve する
 * - send          : createMessage(role, event) を
 *                   channel.send({ type: "broadcast", event: message.type, payload: message }) で送る
 * - subscribe     : channel.on("broadcast", { event: "*" }, ({ payload }) => handler(payload))
 * - subscribePeer : channel.on("presence", { event: "sync" }, ...) で相手の role の有無を渡す（ping は不要）
 * - disconnect    : supabase.removeChannel(channel)
 */
export function createSupabaseChannel(_role: Role): FamilyChannel {
  throw new Error("Supabase 版の通信は未実装です。VITE_CHANNEL=local を指定してください。");
}
