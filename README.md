# おまもりブザー

声を出して助けを求めにくい高齢者と、その家族のための捜索支援アプリ（MVP）。
要件と設計は [docs/](./docs/README.md) を参照。

## 起動

```bash
npm install
npm run dev
```

同じブラウザの2つのタブ（ウィンドウを左右に並べると見やすい）で開く。

| URL | 画面 |
| --- | --- |
| `/#/` | 利用者選択 |
| `/#/senior` | おまもり画面（高齢者）。最初に「はじめる」を押すと音が有効になる |
| `/#/family` | 見守り・捜索画面（家族） |

デモの進め方は [docs/demo.md](./docs/demo.md) を参照。ブザーは大きな音が鳴るので、音量に注意する。

## 現在の状態

フェーズ1（UIと、同じブラウザのタブ間通信）まで実装済み。別々の端末の間ではまだ通信できない。
Supabaseへの切り替えは [docs/tech-stack.md](./docs/tech-stack.md) の手順に従い、`src/lib/supabase.ts` を追加して `src/lib/channel/supabaseChannel.ts` を実装する。画面側の変更は不要。
