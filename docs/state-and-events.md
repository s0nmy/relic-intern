# 状態モデル・通信イベント

## 状態の持ち方

両方の端末が同じ **共有状態（SharedState）** を持ち、受け取ったイベントを同じ reducer（`src/lib/searchReducer.ts`）で反映する。家族側だけが使うデモ用の状態は、別に持つ（FamilyLocalState）。

```ts
// src/types/search.ts
export type Role = "senior" | "family";

export type SearchStatus = "idle" | "sos" | "searching" | "found";

export type Location = {
  latitude: number;
  longitude: number;
  accuracy: number;   // m
  updatedAt: string;  // ISO 8601
};

/** 両方の端末で同期する状態 */
export type SharedState = {
  status: SearchStatus;
  seniorLocation: Location;
  isAcknowledged: boolean; // 家族側がSOSを受信済みか
  isBuzzing: boolean;      // 高齢者の端末が鳴動中か（buzzer_startedで true）
  familyDistance: number | null; // 捜索中の家族との推定距離（m）。未受信なら null
  updatedAt: string;       // 同期のときに新しい方を選ぶための時刻
};

/** 家族側だけの状態（デモ用） */
export type FamilyLocalState = {
  demoStep: number;        // 0〜4（demo.md のステップ1〜5）
  familyLocation: Location;
};
```

### 導出する値（状態としては持たない）

| 値 | 求め方 |
| --- | --- |
| 近距離か | `status === "searching" && distance <= 30` |
| 推定距離 | `DEMO_STEPS[demoStep].distance` |
| ブザーボタンを押せるか | `status === "searching"`（D2） |
| キャンセルボタンを出すか | `status === "sos"`（D13） |

## 状態遷移

```mermaid
stateDiagram-v2
    [*] --> idle
    idle --> sos: sos_sent
    idle --> searching: search_started（SOSなしで開始）
    sos --> searching: search_started
    sos --> idle: sos_cancelled
    searching --> found: person_found
    found --> idle: 5秒後（各端末のタイマー）
    note right of searching
      近距離 = distance <= 30（導出）
      鳴動 = isBuzzing（フラグ）
      buzzer_start/stop は searching 中なら何度でも
    end note
```

どの状態でも `demo_reset` を受けたら初期状態に戻る。

## 通信イベント

| イベント | 送信元 | ペイロード | 受信側の処理 |
| --- | --- | --- | --- |
| `sos_sent` | 高齢者 | `{ seniorLocation }` | `status=sos`, `isAcknowledged=false`。家族側は自動で `sos_received` を返し、通知音を鳴らす |
| `sos_received` | 家族 | – | `isAcknowledged=true` |
| `sos_cancelled` | 高齢者 | – | `sos` のときだけ `idle` に戻す |
| `search_started` | 家族 | – | `status=searching` |
| `family_moved` | 家族 | `{ distance }` | `searching` のときだけ `familyDistance` を更新する。前より近づいたら、本人の端末でやさしい音と振動を出す |
| `buzzer_start` | 家族 | – | 高齢者側でブザーを鳴らし、`buzzer_started` を返す |
| `buzzer_started` | 高齢者 | – | `isBuzzing=true` |
| `buzzer_stop` | 双方 | – | ブザーを止め、`isBuzzing=false`。60秒の自動停止のときも高齢者側から送る |
| `person_found` | 家族 | – | `status=found`、ブザーを止め、5秒のタイマーを開始 |
| `demo_reset` | 家族 | – | 初期状態に戻す。ブザーも止める |
| `state_request` | 双方 | – | 自分の `SharedState` を `state_sync` で返す |
| `state_sync` | 双方 | `{ state: SharedState }` | `state.updatedAt` が自分の状態より新しければ置き換える |
| `ping` | 双方 | – | 接続状態の判定だけに使う（フェーズ2ではPresenceに置き換える） |

### 共通のエンベロープ

```ts
// src/types/events.ts
export type EventMeta = {
  id: string;       // crypto.randomUUID()。重複して受信したら無視する
  sentAt: string;   // ISO 8601
  sender: Role;     // 自分が送ったものは無視する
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
```

## 同期と接続状態

- **送信側も自分の状態に反映する**：イベントを送ったら、送った側も同じ reducer で自分の状態を更新する（相手の応答を待たない）
- **起動時と再接続時**：`state_request` を送る。応答があり、`updatedAt` が新しければその状態を採用する
- **接続状態**：`ping` を3秒ごとに送る。相手の役割からのメッセージ（種類は問わない）を最後に受け取ってから8秒以内なら「接続中」とする
- **タイマー**（`found` から5秒で `idle`、ブザーの60秒自動停止）は、各端末でローカルに動かす
