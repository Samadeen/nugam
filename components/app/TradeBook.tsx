"use client";

import { useState } from "react";
import { Seg } from "@/components/Seg";
import { Alert, Button, Card, Metrics, Pill, cx } from "@/components/ui";
import { cmp, fmt, pad, rrOf, stats, today, weekOf } from "@/lib/calc";
import { MONTHS } from "@/lib/config";
import { useApp } from "@/lib/store";
import type { Trade } from "@/lib/types";
import { TradeForm, type TradeFields } from "./TradeForm";

/* ───────── period scope ───────── */
type Scope =
  | { t: "y"; y: number }
  | { t: "m"; y: number; m: number }
  | { t: "w"; y: number; m: number; w: number }
  | { t: "d"; d: string }
  | { t: "r"; from: string; to: string };

function inScope(t: Trade, k: Scope) {
  const [y, m] = t.date.split("-").map(Number);
  switch (k.t) {
    case "y": return y === k.y;
    case "m": return y === k.y && m === k.m;
    case "w": return y === k.y && m === k.m && weekOf(t.date) === k.w;
    case "d": return t.date === k.d;
    case "r": return (!k.from || t.date >= k.from) && (!k.to || t.date <= k.to);
  }
}
function scopeLabel(k: Scope) {
  switch (k.t) {
    case "y": return String(k.y);
    case "m": return `${MONTHS[k.m - 1]} ${k.y}`;
    case "w": return `Week ${k.w}, ${MONTHS[k.m - 1]} ${k.y}`;
    case "d": return k.d;
    case "r": return "Custom range";
  }
}

/* ───────── Year ▸ Month ▸ Week ▸ Day tree ───────── */
const indent = ["pl-1.5", "pl-3.5", "pl-7", "pl-[42px]"];

function Node({ level, on, open, label, onClick }: { level: 0 | 1 | 2 | 3; on: boolean; open?: boolean; label: string; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cx(
        "w-full rounded-lg py-[5px] pr-1.5 text-left text-sm",
        indent[level],
        on ? "bg-accent-soft font-bold text-accent" : "text-ink hover:bg-flat-soft",
      )}
    >
      {open === undefined ? "" : open ? "▾ " : "▸ "}
      {label}
    </button>
  );
}

function ScopeTree({
  trades, sc, exp, today: t0, onPick,
}: {
  trades: Trade[];
  sc: Scope;
  exp: Set<string>;
  today: string;
  onPick: (s: Scope, toggleKey?: string) => void;
}) {
  const ys: Record<number, Record<number, Record<string, 1>>> = {};
  const add = (y: number, m: number) => ((ys[y] ??= {})[m] ??= {});
  add(+t0.slice(0, 4), +t0.slice(5, 7));
  trades.forEach((t) => {
    const [y, m] = t.date.split("-").map(Number);
    add(y, m)[t.date] = 1;
  });

  return (
    <>
      {Object.keys(ys).map(Number).sort((a, b) => b - a).map((y) => (
        <div key={y}>
          <Node level={0} on={sc.t === "y" && sc.y === y} open={exp.has("y" + y)} label={String(y)} onClick={() => onPick({ t: "y", y }, "y" + y)} />
          {exp.has("y" + y) &&
            Object.keys(ys[y]).map(Number).sort((a, b) => b - a).map((m) => {
              const mk = `m${y}-${m}`;
              const dim = new Date(y, m, 0).getDate();
              return (
                <div key={m}>
                  <Node level={1} on={sc.t === "m" && sc.y === y && sc.m === m} open={exp.has(mk)} label={MONTHS[m - 1]} onClick={() => onPick({ t: "m", y, m }, mk)} />
                  {exp.has(mk) &&
                    Array.from({ length: Math.ceil(dim / 7) }, (_, i) => i + 1).map((w) => {
                      const wk = `w${y}-${m}-${w}`;
                      return (
                        <div key={w}>
                          <Node level={2} on={sc.t === "w" && sc.y === y && sc.m === m && sc.w === w} open={exp.has(wk)} label={`Week ${w}`} onClick={() => onPick({ t: "w", y, m, w }, wk)} />
                          {exp.has(wk) &&
                            Object.keys(ys[y][m]).sort().filter((d) => weekOf(d) === w).map((d) => (
                              <Node key={d} level={3} on={sc.t === "d" && sc.d === d} label={`${MONTHS[m - 1]} ${+d.slice(8)}`} onClick={() => onPick({ t: "d", d })} />
                            ))}
                        </div>
                      );
                    })}
                </div>
              );
            })}
        </div>
      ))}
    </>
  );
}

/* ───────── month calendar ───────── */
function MonthCalendar({
  cm, trades, unit, selected, onShift, onPickDay,
}: {
  cm: { y: number; m: number };
  trades: Trade[];
  unit: "R" | "M";
  selected: string | null;
  onShift: (d: -1 | 1) => void;
  onPickDay: (ds: string) => void;
}) {
  const { y, m } = cm;
  const off = (new Date(y, m - 1, 1).getDay() + 6) % 7;
  const dim = new Date(y, m, 0).getDate();
  return (
    <>
      <div className="mt-3 flex items-center justify-between">
        <Button size="sm" variant="ghost" onClick={() => onShift(-1)}>‹ Prev</Button>
        <b>{MONTHS[m - 1]} {y}</b>
        <Button size="sm" variant="ghost" onClick={() => onShift(1)}>Next ›</Button>
      </div>
      <div className="mt-2.5 grid grid-cols-7 gap-1">
        {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((d) => (
          <div key={d} className="text-center text-[11px] text-muted">{d}</div>
        ))}
        {Array.from({ length: off }, (_, i) => <div key={`o${i}`} />)}
        {Array.from({ length: dim }, (_, i) => i + 1).map((d) => {
          const ds = `${y}-${pad(m)}-${pad(d)}`;
          const day = trades.filter((t) => t.date === ds);
          const s = stats(day, unit);
          const has = day.length > 0 && s.n > 0;
          return (
            <button
              key={d}
              type="button"
              onClick={() => onPickDay(ds)}
              title={day.length ? `${s.n} trades, ${fmt(s.net, unit, true)}` : "No trades"}
              className={cx(
                "aspect-square rounded-lg border-2 border-transparent p-0.5 text-[13px] font-semibold",
                !has && "bg-flat-soft text-muted",
                has && s.net > 0 && "bg-pos-soft text-pos",
                has && s.net < 0 && "bg-neg-soft text-neg",
                has && s.net === 0 && "border-flat bg-surface text-flat",
                selected === ds && "outline-2 outline-accent",
              )}
            >
              {d}
            </button>
          );
        })}
      </div>
      <p className="mt-2 text-[13px] text-muted">Green: positive · Red: negative · Outlined: exactly zero · Grey: no trades</p>
    </>
  );
}

/* ───────── page ───────── */
export function TradeBook() {
  const { trades, unit, setUnit, addTrade, updateTrade, deleteTrade } = useApp();

  const [t0] = useState(today);
  const [sc, setSc] = useState<Scope>(() => ({ t: "m", y: +t0.slice(0, 4), m: +t0.slice(5, 7) }));
  const [cm, setCm] = useState(() => ({ y: +t0.slice(0, 4), m: +t0.slice(5, 7) }));
  const [exp, setExp] = useState(() => new Set(["y" + t0.slice(0, 4), `m${t0.slice(0, 4)}-${+t0.slice(5, 7)}`]));
  const [bookView, setBookView] = useState<"list" | "cal">("list");
  const [showForm, setShowForm] = useState(false);
  const [editId, setEditId] = useState<string | null>(null);
  const [rf, setRf] = useState("");
  const [rt, setRt] = useState("");
  const [rangeErr, setRangeErr] = useState("");

  const expand = (...keys: string[]) => setExp((p) => new Set([...p, ...keys]));
  const toggle = (k: string) => setExp((p) => { const n = new Set(p); if (n.has(k)) n.delete(k); else n.add(k); return n; });

  function pick(s: Scope, key?: string) {
    setSc(s);
    setRangeErr("");
    setRf(""); setRt("");
    if (s.t === "m" || s.t === "w") setCm({ y: s.y, m: s.m });
    if (s.t === "d") setCm({ y: +s.d.slice(0, 4), m: +s.d.slice(5, 7) });
    if (key) toggle(key);
  }
  function shiftMonth(delta: -1 | 1) {
    let m = cm.m + delta, y = cm.y;
    if (m < 1) { m = 12; y--; }
    if (m > 12) { m = 1; y++; }
    setCm({ y, m });
    setSc({ t: "m", y, m });
    expand("y" + y, `m${y}-${m}`);
  }
  function applyRange() {
    if (rf && rt && rf > rt) return setRangeErr("Start date must be before end date.");
    setRangeErr("");
    setSc({ t: "r", from: rf, to: rt });
  }
  function save(f: TradeFields) {
    if (editId) updateTrade(editId, f);
    else addTrade({ id: Date.now().toString(36) + Math.random().toString(36).slice(2, 5), added: new Date().toISOString(), ...f });
    const [y, m] = f.date.split("-").map(Number);
    expand("y" + y, `m${y}-${m}`);
    setCm({ y, m });
    if (sc.t === "m" || sc.t === "y") setSc({ t: "m", y, m });
    setShowForm(false);
    setEditId(null);
  }

  const list = trades.filter((t) => inScope(t, sc));
  const s = stats(list, unit);
  const editing = editId ? trades.find((t) => t.id === editId) ?? null : null;

  return (
    <>
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <h2 className="m-0">Trade Book</h2>
        <div className="flex flex-wrap gap-2">
          <Seg value={unit} onChange={setUnit} options={[{ value: "R", label: "R-Multiples" }, { value: "M", label: "Monetary" }]} />
          <Seg value={bookView} onChange={setBookView} options={[{ value: "list", label: "List" }, { value: "cal", label: "Calendar" }]} />
          <Button size="sm" onClick={() => { setShowForm(true); setEditId(null); }}>+ Add Trade</Button>
        </div>
      </div>

      {showForm && (
        <TradeForm key={editId ?? "new"} editing={editing} onSave={save} onCancel={() => { setShowForm(false); setEditId(null); }} />
      )}

      <div className="grid gap-4 min-[860px]:grid-cols-[260px_1fr]">
        <Card className="self-start">
          <ScopeTree trades={trades} sc={sc} exp={exp} today={t0} onPick={pick} />
          <h3>Custom range</h3>
          <label htmlFor="rf">From</label>
          <input id="rf" type="date" value={rf} onChange={(e) => setRf(e.target.value)} />
          <label htmlFor="rt" className="mt-1.5">To</label>
          <input id="rt" type="date" value={rt} onChange={(e) => setRt(e.target.value)} />
          {rangeErr && <Alert>{rangeErr}</Alert>}
          <p className="mt-2"><Button size="sm" variant="ghost" onClick={applyRange}>Apply range</Button></p>
        </Card>

        <Card>
          <b>{scopeLabel(sc)}</b>
          {bookView === "cal" && (
            <MonthCalendar
              cm={cm}
              trades={trades}
              unit={unit}
              selected={sc.t === "d" ? sc.d : null}
              onShift={shiftMonth}
              onPickDay={(ds) => pick({ t: "d", d: ds })}
            />
          )}
          <Metrics s={s} u={unit} book rr={rrOf(list)} />
          {list.length > 0 && (
            <>
              <h3>Trades · Trade Date shown first</h3>
              {list.slice().sort((a, b) => -cmp(a, b)).map((t) => (
                <div key={t.id} className="flex flex-wrap items-center gap-2 border-b border-line py-2 text-sm">
                  <b>{t.date}</b>
                  <Pill res={t.res} />
                  <span>{t.R != null ? fmt(t.R, "R", true) : "—"} · {t.M != null ? fmt(t.M, "M", true) : "—"}</span>
                  <span className="text-[13px] text-muted">added {t.added.slice(0, 10)}</span>
                  <span className="ml-auto font-bold">
                    <button type="button" className="p-[3px_5px] text-[13px] font-normal text-muted hover:text-accent" onClick={() => { setShowForm(true); setEditId(t.id); }}>Edit</button>
                    <button type="button" className="p-[3px_5px] text-[13px] font-normal text-muted hover:text-accent" onClick={() => deleteTrade(t.id)}>Delete</button>
                  </span>
                </div>
              ))}
            </>
          )}
        </Card>
      </div>
    </>
  );
}
