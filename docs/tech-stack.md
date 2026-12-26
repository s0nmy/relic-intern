# 技術スタック

Boltの標準テンプレート（Vite + React + TypeScript）にそのまま乗せられる構成にする。CLIの実行やバージョンの組み合わせで失敗しやすい箇所は、あらかじめ避けておく。

## 採用する技術

| 技術 | バージョン | 用途 | 補足 |
| --- | --- | --- | --- |
| Vite | 5系 | ビルド・開発サーバー | Boltの標準 |
| React | 18系 | UIと状態管理 | `useReducer` と自作フックで状態を持つ |
| TypeScript | 5系 | 型定義 | strict |
| react-router-dom | 6系 | ルーティング | **HashRouter**（D21） |
| Tailwind CSS | **3系** | スタイリング | v4はshadcn/uiの手順が変わるため避ける |
| shadcn/ui | – | UIコンポーネント | **CLIは使わず**、Buttonのソースを `src/components/ui/` に直接置く。依存は `class-variance-authority`、`clsx`、`tailwind-merge`、`@radix-ui/react-slot` |
| @digital-go-jp/tailwind-theme-plugin | 2系 | デザイントークン | デジタル庁デザインシステム（MIT）。Tailwind v3に対応 |
| @fontsource-variable/noto-sans-jp | – | フォント | 同梱するので外部への通信は不要。必要な文字の分だけ読み込まれる |
| Leaflet / react-leaflet | **1.9 / 4系** | 地図 | react-leaflet v5はReact 19が必要なので使わない |
| OpenStreetMap | – | 地図タイル | 帰属表示（attribution）を必ず出す |
| Web Audio API | – | ブザー音 | OscillatorNodeで音を作るので、音声ファイルは不要 |
| Screen Wake Lock API | – | 画面の消灯防止 | 対応していないブラウザでは何もしない |
| Vibration API | – | 振動（P1） | 対応していないブラウザでは何もしない |
| Lucide React | – | アイコン | |
| BroadcastChannel | – | **フェーズ1の通信** | 同じブラウザのタブ間で通信する |
| @supabase/supabase-js | 2系 | **フェーズ2の通信** | Realtime BroadcastとPresenceを使う |

## Leafletの注意点

- `import "leaflet/dist/leaflet.css"` を `main.tsx` に書く
- 標準のマーカー画像はViteでパスが壊れるので使わない。`CircleMarker` か `divIcon` を使う
- 地図の高さを明示する（`h-[55vh]` など）。高さがないと地図が表示されない
- ズームと中心の変更は、`useMap()` を使う子コンポーネントで `map.flyTo()` を呼ぶ

## 通信の抽象化（Supabaseを見越した設計）

```ts
// src/lib/channel/types.ts
export interface FamilyChannel {
  connect(): Promise<void>;
  send(event: ChannelEvent): ChannelMessage;  // EventMetaは内部で付け、送ったメッセージを返す
  subscribe(handler: (msg: ChannelMessage) => void): () => void;
  subscribePeer(handler: (isOnline: boolean) => void): () => void; // 相手の接続状態（D23）
  disconnect(): void;
}
```

- `createFamilyChannel(role)`（`src/lib/channel/index.ts`）が環境変数を見て、どちらの実装を返すかを切り替える
  - `VITE_CHANNEL=local`（初期値）→ `broadcastChannel.ts`
  - `VITE_CHANNEL=supabase` → `supabaseChannel.ts`
- UIは `useFamilyChannel` フックを通してだけ通信する。`supabase` や `BroadcastChannel` を直接触らない

## フェーズ2：Supabaseへの切り替え手順

1. `npm i @supabase/supabase-js`
2. `.env` に `VITE_SUPABASE_URL`、`VITE_SUPABASE_ANON_KEY`、`VITE_CHANNEL=supabase` を書く
3. `src/lib/supabase.ts` でクライアントを作る
4. `supabaseChannel.ts` を実装する
   - `supabase.channel("family-demo", { config: { broadcast: { self: false }, presence: { key: role } } })`
   - `send` → `channel.send({ type: "broadcast", event: msg.type, payload: msg })`
   - `subscribe` → `channel.on("broadcast", { event: "*" }, ({ payload }) => handler(payload))`
   - 接続状態はPresenceの `sync` イベントで、相手の役割がいるかどうかを判定し、`subscribePeer` に渡す（`ping` は送らない）
5. 2台の端末で、[demo.md](./demo.md) の台本を通しで確認する

## 環境変数

| 変数 | フェーズ | 例 |
| --- | --- | --- |
| `VITE_CHANNEL` | 1・2 | `local` / `supabase` |
| `VITE_SUPABASE_URL` | 2 | `https://xxxx.supabase.co` |
| `VITE_SUPABASE_ANON_KEY` | 2 | （コミットしない） |

`.env.example` だけをコミットし、`.env` は `.gitignore` に入れる。
