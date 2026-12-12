export type Unit = "R" | "M";
export type Result = "W" | "L" | "B";
export type Plan = "free" | "pro";

/** The minimum a trade needs for the statistics engine. */
export interface TradeLike {
  date: string; // YYYY-MM-DD
  added: string; // ISO timestamp, tie-breaker for same-day ordering
  res: Result;
  R: number | null;
  M: number | null;
}

export interface Trade extends TradeLike {
  id: string;
  risk: number | null;
  /** whether R / P&L were typed in by the user (vs derived from risk) */
  eR: boolean;
  eM: boolean;
}

export interface UserRecord {
  plan: Plan;
  trades: Trade[];
}

export interface Stats {
  n: number;
  w: number;
  l: number;
  b: number;
  gw: number;
  gl: number;
  net: number;
  mw: number;
  ml: number;
  lw: number | null;
  ll: number | null;
  skip: number;
}
