import { useCallback, useEffect, useRef, useState } from "react";
import { createFamilyChannel, type FamilyChannel } from "@/lib/channel";
import type { ChannelEvent, ChannelMessage } from "@/types/events";
import type { Role } from "@/types/search";
import { useLatest } from "./useLatest";

const MAX_REMEMBERED_IDS = 200;

/** チャンネルの接続、送受信、重複の除外、接続状態の管理 */
export function useFamilyChannel(role: Role, onMessage: (message: ChannelMessage) => void) {
  const channelRef = useRef<FamilyChannel | null>(null);
  const onMessageRef = useLatest(onMessage);
  const [isPeerOnline, setIsPeerOnline] = useState(false);

  useEffect(() => {
    const channel = createFamilyChannel(role);
    const seenIds = new Set<string>();
    let isActive = true;
    channelRef.current = channel;

    channel.subscribe((message) => {
      if (message.sender === role || seenIds.has(message.id)) return;
      seenIds.add(message.id);
      if (seenIds.size > MAX_REMEMBERED_IDS) seenIds.delete(seenIds.values().next().value!);
      onMessageRef.current(message);
    });
    channel.subscribePeer((isOnline) => {
      setIsPeerOnline(isOnline);
      // 再接続したときに、途切れていた間の変化を取り込む
      if (isOnline) channel.send({ type: "state_request" });
    });
    channel
      .connect()
      .then(() => {
        if (isActive) channel.send({ type: "state_request" });
      })
      .catch((error) => console.error("通信の接続に失敗しました", error));

    return () => {
      isActive = false;
      channel.disconnect();
      channelRef.current = null;
      setIsPeerOnline(false);
    };
  }, [role, onMessageRef]);

  const send = useCallback((event: ChannelEvent) => channelRef.current?.send(event) ?? null, []);

  return { send, isPeerOnline };
}
