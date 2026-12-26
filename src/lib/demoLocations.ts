import type { Location } from "@/types/search";

/** デモ用の架空の地点。実在の人物の位置情報ではない */
const SENIOR_POSITION = { latitude: 35.6655, longitude: 139.6497, accuracy: 15 };

export type DemoStep = {
  /** 推定距離（m） */
  distance: number;
  /** 高齢者の位置からの緯度のずれ（0.0001度 ≒ 11m） */
  latitudeOffset: number;
  zoom: number;
  /** 誤差円の半径（m） */
  accuracy: number;
  message: string;
};

export const DEMO_STEPS: readonly DemoStep[] = [
  { distance: 500, latitudeOffset: 0.0045, zoom: 15, accuracy: 80, message: "捜索を開始しました" },
  { distance: 200, latitudeOffset: 0.0018, zoom: 16, accuracy: 50, message: "目的地に近づいています" },
  { distance: 50, latitudeOffset: 0.00045, zoom: 17, accuracy: 30, message: "周辺を確認しましょう" },
  { distance: 20, latitudeOffset: 0.00018, zoom: 18, accuracy: 15, message: "近くにいます。音を頼りに探しましょう" },
  { distance: 5, latitudeOffset: 0.000045, zoom: 19, accuracy: 10, message: "すぐそばにいます" },
];

export function getSeniorLocation(updatedAt = new Date().toISOString()): Location {
  return { ...SENIOR_POSITION, updatedAt };
}
