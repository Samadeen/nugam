"use client";

import { useState } from "react";
import { Alert, Button, Card, Metrics } from "@/components/ui";
import type { Stats } from "@/lib/types";

const FIELDS = [
  ["tt", "Total Trades", "1"],
  ["tw", "Winning Trades", "1"],
  ["tl", "Losing Trades", "1"],
  ["tb", "Breakeven Trades", "1"],
  ["aw", "Average Winning Trade ($)", "any"],
  ["al", "Average Losing Trade ($) — positive number", "any"],
] as const;
type Key = (typeof FIELDS)[number][0];

const num = (s: string) => (s.trim() === "" ? null : Number(s));

export function SummaryCalc() {
  const [f, setF] = useState<Record<Key, string>>({ tt: "", tw: "", tl: "", tb: "", aw: "", al: "" });
  const [out, setOut] = useState<Stats | null>(null);
  const [err, setErr] = useState("");

  function calc(e: React.FormEvent) {
    e.preventDefault();
    setOut(null);
    const n = num(f.tt), w = num(f.tw), l = num(f.tl), b = num(f.tb), aw = num(f.aw), al = num(f.al);
    const ints = ([[n, "Total Trades"], [w, "Winning Trades"], [l, "Losing Trades"], [b, "Breakeven Trades"]] as const).find(
      ([v]) => v == null || v < 0 || !Number.isInteger(v),
    );
    if (ints) return setErr(`${ints[1]} must be a whole number, 0 or more.`);
    // all four are validated non-null integers past this point
    const [N, W, L, B] = [n!, w!, l!, b!];
    if (N < 1) return setErr("Total Trades must be at least 1.");
    if (W + L + B !== N) return setErr(`Winning (${W}) + Losing (${L}) + Breakeven (${B}) = ${W + L + B}, but Total Trades is ${N}.`);
    if (W > 0 && (aw == null || aw < 0)) return setErr("Enter the Average Winning Trade.");
    if (L > 0 && (al == null || al < 0)) return setErr("Enter the Average Losing Trade as a positive number.");
    const gw = W * (aw || 0), gl = L * (al || 0);
    setErr("");
    setOut({ n: N, w: W, l: L, b: B, gw, gl, net: gw - gl, mw: 0, ml: 0, lw: null, ll: null, skip: 0 });
  }

  return (
    <>
      <h2>Summary Calculator</h2>
      <Card>
        <p className="mt-0 text-[13px] text-muted">Monetary results only.</p>
        <form onSubmit={calc} noValidate>
          <div className="grid gap-2.5 min-[520px]:grid-cols-2">
            {FIELDS.map(([id, label, step]) => (
              <div key={id}>
                <label htmlFor={id}>{label}</label>
                <input
                  id={id}
                  type="number"
                  min="0"
                  step={step}
                  inputMode="decimal"
                  value={f[id]}
                  onChange={(e) => setF({ ...f, [id]: e.target.value })}
                />
              </div>
            ))}
          </div>
          {err && <Alert>{err}</Alert>}
          <p className="mt-3.5"><Button type="submit" className="w-full">Calculate Results</Button></p>
        </form>
        {out && <Metrics s={out} u="M" />}
        <p className="mt-3 text-[13px] text-muted">
          Streaks, largest wins/losses and Average RR need individual trades or R values, so they are not estimated here.
        </p>
      </Card>
    </>
  );
}
