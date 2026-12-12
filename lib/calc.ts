import type { Stats, TradeLike, Unit } from "./types";

/* ---------- dates ---------- */
export const pad = (n: number) => String(n).padStart(2, "0");

export const today = () => {
  const d = new Date();
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
};

/** Week-of-month, 1-based, in blocks of 7 days. */
export const weekOf = (date: string) => Math.ceil(+date.slice(8) / 7);

/* ---------- calculation core ---------- */
export const cmp = (a: TradeLike, b: TradeLike) =>
  a.date < b.date ? -1 : a.date > b.date ? 1 : a.added < b.added ? -1 : 1;

export function stats(list: TradeLike[], u: Unit): Stats {
  const t = list.filter((x) => x[u] != null).sort(cmp);
  let w = 0, l = 0, b = 0, gw = 0, gl = 0, cw = 0, cl = 0, mw = 0, ml = 0;
  let lw: number | null = null;
  let ll: number | null = null;
  t.forEach((x) => {
    const v = Math.abs(x[u] as number);
    if (x.res === "W") {
      w++; gw += v; cw++; cl = 0; lw = Math.max(lw || 0, v);
    } else if (x.res === "L") {
      l++; gl += v; cl++; cw = 0; ll = Math.max(ll || 0, v);
    } else {
      b++; cw = 0; cl = 0;
    }
    mw = Math.max(mw, cw);
    ml = Math.max(ml, cl);
  });
  return { n: t.length, w, l, b, gw, gl, net: gw - gl, mw, ml, lw, ll, skip: list.length - t.length };
}

/** Average RR = average winning R / average losing R. */
export function rrOf(list: TradeLike[]): number | null {
  const r = stats(list, "R");
  return r.w && r.l && r.gl > 0 ? r.gw / r.w / (r.gl / r.l) : null;
}

/* ---------- formatting ---------- */
export function fmt(v: number, u: Unit, signed = false) {
  const s = signed && v > 0 ? "+" : v < 0 ? "−" : "";
  const a = Math.abs(v);
  return u === "R"
    ? s + Math.round(a * 100) / 100 + "R"
    : s + "$" + a.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}
export const pc = (a: number, n: number) => Math.round((a / n) * 10000) / 100 + "%";
export const dc = (v: number) => Math.round(v * 100) / 100;

export type Tone = "win" | "loss" | "flat";
export const toneOf = (net: number): Tone => (net > 0 ? "win" : net < 0 ? "loss" : "flat");
