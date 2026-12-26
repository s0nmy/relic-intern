export type Role = "senior" | "family";

export type SearchStatus = "idle" | "sos" | "searching" | "found";

export type Location = {
  latitude: number;
  longitude: number;
  /** 誤差（m） */
  accuracy: number;
  /** ISO 8601 */
  updatedAt: string;
};

/** 両方の端末で同期する状態 */
export type SharedState = {
  status: SearchStatus;
  seniorLocation: Location;
  /** 家族側がSOSを受信済みか */
  isAcknowledged: boolean;
  /** 高齢者の端末が実際に鳴動中か（buzzer_started で true になる） */
  isBuzzing: boolean;
  /** 捜索中の家族との推定距離（m）。まだ届いていなければ null */
  familyDistance: number | null;
  /** 同期のときに新しい方を選ぶための時刻 */
  updatedAt: string;
};
