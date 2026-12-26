# ディレクトリ構成

方針：

- 90分で作り切れるよう、深い階層は作らない
- コンポーネントは**利用者ごとにフォルダを分け**、どちらの画面のものかがすぐ分かるようにする
- 通信は `lib/channel/` に閉じ込め、Supabaseに切り替えるときの影響範囲をこのフォルダだけにする
- 状態遷移のロジックは純粋関数の reducer にまとめ、両方の画面で共有する

```
relic-intern/
├── docs/                         # 本ドキュメント
├── public/
│   └── favicon.svg
├── src/
│   ├── main.tsx                  # エントリ。leaflet.css と index.css を読み込む
│   ├── App.tsx                   # HashRouter とルート定義（/, /senior, /family）
│   ├── index.css                 # Tailwind の読み込み、CSS変数、波紋アニメーションのkeyframes
│   │
│   ├── pages/                    # ルート単位の画面。フックと部品を組み合わせるだけにする
│   │   ├── HomePage.tsx
│   │   ├── SeniorPage.tsx
│   │   └── FamilyPage.tsx
│   │
│   ├── components/
│   │   ├── ui/                   # shadcn/ui（手動で配置）
│   │   │   └── button.tsx
│   │   ├── common/               # 両方の画面で使う部品
│   │   │   ├── OmamoriMark.tsx       # お守りのマーク
│   │   │   ├── PageHeader.tsx        # 「戻る」と接続状態
│   │   │   ├── ActionButton.tsx      # 「アイコン＋一言」の操作ボタン
│   │   │   ├── Distance.tsx          # 「約200m」
│   │   │   ├── PersonIcon.tsx        # 本人（お守り）と家族のアイコン
│   │   │   └── Disclaimer.tsx        # 免責表示
│   │   ├── senior/
│   │   │   ├── AudioUnlockOverlay.tsx  # 「はじめる」オーバーレイ（音声の有効化とWake Lock）
│   │   │   ├── SOSButton.tsx
│   │   │   ├── StatusPanel.tsx         # 状態を示す色付きのパネル
│   │   │   ├── ApproachScene.tsx       # 家族が近づいてくる絵
│   │   │   ├── ReunionScene.tsx        # 本人と家族の間で起きていることを表す絵
│   │   │   └── SeniorStatusView.tsx    # 状態ごとの表示
│   │   └── family/
│   │       ├── SearchMap.tsx           # 地図、マーカー、誤差円、flyTo
│   │       ├── DistanceDisplay.tsx     # 「約200m」と近距離の強調
│   │       ├── SearchActions.tsx       # 捜索開始、ブザー、発見のボタン
│   │       └── DemoController.tsx      # 「近づく」「リセット」と「デモ用」バッジ
│   │
│   ├── hooks/
│   │   ├── useFamilyChannel.ts   # チャンネルの接続、送受信、重複の除外、state_requestとstate_sync
│   │   ├── useSearchState.ts     # searchReducer と useFamilyChannel をつなぐ。送信時に自分の状態にも反映する
│   │   ├── useBuzzer.ts          # Web Audioの断続音、unlock、start、stop、60秒の自動停止
│   │   ├── useWakeLock.ts
│   │   ├── useNotificationSound.ts # 家族側のSOS通知音
│   │   ├── useDemoStep.ts        # 移動シミュレーションの進み具合（sessionStorageに保存）
│   │   ├── useLatest.ts          # 最新の値をrefで参照する
│   │   └── useAutoReset.ts       # found から5秒で idle に戻す
│   │
│   ├── lib/
│   │   ├── channel/
│   │   │   ├── types.ts          # FamilyChannel インターフェース
│   │   │   ├── createMessage.ts  # EventMeta（id, sentAt, sender）を付ける
│   │   │   ├── broadcastChannel.ts   # フェーズ1
│   │   │   ├── supabaseChannel.ts    # フェーズ2（フェーズ1では未実装のスタブ）
│   │   │   └── index.ts          # createFamilyChannel(role)。VITE_CHANNEL で切り替える
│   │   ├── supabase.ts           # フェーズ2で追加するクライアント
│   │   ├── audio.ts              # AudioContextの有効化
│   │   ├── searchReducer.ts      # (SharedState, ChannelMessage) => SharedState の純粋関数
│   │   ├── demoLocations.ts      # 高齢者の位置とDEMO_STEPS
│   │   ├── constants.ts          # SENIOR_NAME="ハナコ"、NEAR_THRESHOLD_M=30、タイマーの秒数など
│   │   ├── copy.ts               # UIの文言
│   │   └── utils.ts              # cn() などのユーティリティ
│   │
│   └── types/
│       ├── search.ts             # Role, SearchStatus, Location, SharedState
│       └── events.ts             # ChannelEvent, ChannelMessage, EventMeta
│
├── .env.example
├── index.html                    # lang="ja"、viewport、theme-color
├── package.json
├── tailwind.config.js            # カラートークン、フォント
├── postcss.config.js
├── tsconfig.json                 # パスエイリアス "@/*" → "src/*"
└── vite.config.ts                # パスエイリアスの設定
```

## 依存の向き

```
pages → components → hooks → lib → types
               └──────────────→ lib/copy, lib/constants
```

- `components/` から `lib/channel` を直接 import しない。必ず `hooks/useFamilyChannel` を経由する
- `lib/searchReducer.ts` はReactに依存しない。単体テストしやすくするため

## 元の要件書の構成との対応

| 元 | この構成 | 変更の理由 |
| --- | --- | --- |
| `components/SOSButton.tsx` など | `components/senior/`、`components/family/` に分けた | どちらの画面の部品かを明確にするため |
| `components/SearchStatus.tsx` | `senior/SeniorStatusView.tsx` と `family/DistanceDisplay.tsx` に分けた | 画面ごとに表示内容が大きく違うため |
| `BuzzerButton.tsx` | `family/SearchActions.tsx` に含めた | 家族側の操作ボタンをまとめるため |
| `lib/supabase.ts` | `lib/channel/` を追加した | Supabaseに切り替えられるようにするため |
| なし | `searchReducer.ts`、`useSearchState.ts`、`copy.ts`、`constants.ts` を追加した | 状態遷移と文言を一か所で管理するため |
