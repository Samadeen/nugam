import { cmp } from "./calc";
import type { TradeLike } from "./types";

/** Sample numbers for the marketing page. Clearly labelled "demonstration data" in the UI. */
const DEMO: [string, number][] = [
  ["2026-11-02", 210], ["2026-11-03", -100], ["2026-11-04", 180], ["2026-11-05", 0],
  ["2026-11-06", 320], ["2026-11-09", -100], ["2026-11-10", 150], ["2026-11-11", -100],
  ["2026-11-12", 240], ["2026-11-13", -100], ["2026-11-16", 200], ["2026-11-17", 160],
  ["2026-11-18", -100], ["2026-11-19", 0], ["2026-11-20", 220], ["2026-11-24", -100],
  ["2026-11-25", 140], ["2026-12-01", 120], ["2026-12-02", -100],
];

export const demoTrades = (): TradeLike[] =>
  DEMO.map(([d, m]) => ({ date: d, added: d, res: m > 0 ? "W" : m < 0 ? "L" : "B", M: m, R: m / 100 }));

export const demoNov = () => demoTrades().filter((t) => t.date < "2026-12");
export const demoPeriod = (a: string, b: string) => demoTrades().filter((x) => x.date >= a && x.date <= b);
export const demoSorted = () => demoTrades().sort(cmp);
