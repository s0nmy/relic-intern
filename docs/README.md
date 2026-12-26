# おまもりブザー MVP ドキュメント

声を出して助けを求めにくい高齢者と、その家族のための捜索支援アプリのMVP（開発時間：90分）。
GPSで大まかな位置を把握し、近くまで来たら家族の操作で本人の端末からブザーを鳴らして見つける。

## ドキュメント一覧

| ファイル | 内容 | 主な読み手 |
| --- | --- | --- |
| [product.md](./product.md) | プロダクト概要・ゴール・スコープ・完成条件 | 全員 |
| [decisions.md](./decisions.md) | 決定事項ログ（何を・なぜ決めたか） | 全員 |
| [screens.md](./screens.md) | サイトマップ・画面仕様・文言 | 実装・デザイン |
| [state-and-events.md](./state-and-events.md) | 状態モデル・状態遷移・通信イベント・同期 | 実装 |
| [demo.md](./demo.md) | デモ用の位置データ・デモ台本・リハーサル項目 | 発表者 |
| [design.md](./design.md) | UI/UXガイドライン・カラー・文字サイズ | 実装・デザイン |
| [tech-stack.md](./tech-stack.md) | 技術スタック・バージョン・Supabaseへの切り替え方針 | 実装 |
| [directory-structure.md](./directory-structure.md) | ディレクトリ構成・各ファイルの責務 | 実装 |
| [plan-and-risks.md](./plan-and-risks.md) | 実装優先順位・スケジュール・リスクと代替案 | 全員 |

## 最優先事項

**家族側の操作で、高齢者側の端末から実際にブザー音が鳴る体験を完成させる。**
位置情報と移動はモックで表現する。SOSと遠隔ブザーの通信は実装する（フェーズ1は同じブラウザ内のBroadcastChannel、フェーズ2でSupabase Realtimeに切り替える）。
