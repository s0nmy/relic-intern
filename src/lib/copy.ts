import { SENIOR_NAME } from "./constants";

const senior = `${SENIOR_NAME}さん`;

/**
 * 画面に表示する文字。絵で伝わるものは文字にせず、ここには最小限の一言だけを置く。
 * 絵だけの要素の説明は a11y にまとめる
 */
export const copy = {
  appName: "おまもりブザー",
  /** 両方の画面で使う */
  buzzerStop: "止める",
  found: "会えました",
  home: { senior: "本人", family: "家族" },
  senior: {
    unlock: "はじめる",
    unlockFailed: "もう一度",
    sos: "SOS",
    delivered: "届きました",
    cancel: "取り消す",
    searching: "向かっています",
    near: "すぐ近くです",
    reconnecting: "つなぎ直し中",
  },
  family: {
    sos: `${senior} SOS`,
    startSearch: "探す",
    buzzerStart: "鳴らす",
    buzzerTimeout: "応答なし",
    markFound: "発見",
    emergency: "緊急時は 119・110",
  },
  demo: { badge: "デモ" },
} as const;

/** 読み上げ用の説明（画面には表示しない） */
export const a11y = {
  back: "戻る",
  connecting: "接続を確認中",
  distance: "推定距離",
  senior: {
    connected: "ご家族とつながっています",
    unlock: "音が鳴るようにします",
    sending: "助けを求めています。ご家族に知らせています",
    delivered: "助けを求めています。ご家族に",
    searching: "ご家族が迎えに来ています",
    buzzing: "ご家族がブザーを鳴らしました。音で場所を知らせています",
    found: "ご家族と",
  },
  family: {
    connected: `${senior}とつながっています`,
    map: "地図",
    updatedAt: "最終更新",
    enableSound: "通知音をオンにする",
    buzzing: "ブザーが鳴っています",
    buzzerWaiting: "ブザーを呼び出しています",
    tileError: "地図の画像を読み込めません",
  },
  demo: { approach: "デモ用：近づく", reset: "デモ用：リセット" },
} as const;
