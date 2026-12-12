"use client";

import { useState } from "react";
import { Alert, Button, Card } from "@/components/ui";
import { today } from "@/lib/calc";
import type { Result, Trade } from "@/lib/types";

export type TradeFields = Pick<Trade, "date" | "res" | "R" | "M" | "risk" | "eR" | "eM">;

const num = (s: string) => (s.trim() === "" ? null : Number(s));

export function TradeForm({
  editing, onSave, onCancel,
}: {
  editing: Trade | null;
  onSave: (t: TradeFields) => void;
  onCancel: () => void;
}) {
  const e = editing;
  const [date, setDate] = useState(e ? e.date : today());
  const [res, setRes] = useState<Result>(e ? e.res : "W");
  const [R, setR] = useState(e && e.R != null && e.eR !== false ? String(Math.abs(e.R)) : "");
  const [M, setM] = useState(e && e.M != null && e.eM !== false ? String(Math.abs(e.M)) : "");
  const [risk, setRisk] = useState(e?.risk ? String(e.risk) : "");
  const [msg, setMsg] = useState("");

  function submit(ev: React.FormEvent) {
    ev.preventDefault();
    let r = num(R), m = num(M);
    const k = num(risk);
    if (!date) return setMsg("Choose the trade date.");
    if (res !== "B" && r == null && m == null) return setMsg("Enter a realised R, a P&L, or both.");
    if ((r != null && r < 0) || (m != null && m < 0) || (k != null && k < 0))
      return setMsg("Enter sizes as positive numbers; the result sets the sign.");
    const eR = r != null, eM = m != null;
    if (r == null && m != null && k != null && k > 0) r = m / k;
    else if (m == null && r != null && k != null && k > 0) m = r * k;
    const sg = res === "W" ? 1 : res === "L" ? -1 : 0;
    onSave({
      date,
      res,
      R: r == null ? (res === "B" ? 0 : null) : r * sg,
      M: m == null ? (res === "B" ? 0 : null) : m * sg,
      risk: k != null && k > 0 ? k : null,
      eR,
      eM,
    });
  }

  return (
    <Card className="mb-3.5">
      <b>{e ? "Edit Trade" : "Add Trade"}</b>
      <form onSubmit={submit} noValidate>
        <div className="mt-2.5 grid gap-2.5 min-[520px]:grid-cols-2">
          <div>
            <label htmlFor="fd">Trade Date</label>
            <input id="fd" type="date" value={date} onChange={(x) => setDate(x.target.value)} />
          </div>
          <div>
            <label htmlFor="fr">Result</label>
            <select id="fr" value={res} onChange={(x) => setRes(x.target.value as Result)}>
              <option value="W">Win</option>
              <option value="L">Loss</option>
              <option value="B">Breakeven</option>
            </select>
          </div>
          <div>
            <label htmlFor="fR">Realised R (positive)</label>
            <input id="fR" type="number" min="0" step="any" value={R} onChange={(x) => setR(x.target.value)} />
          </div>
          <div>
            <label htmlFor="fM">Realised P&amp;L $ (after costs, positive)</label>
            <input id="fM" type="number" min="0" step="any" value={M} onChange={(x) => setM(x.target.value)} />
          </div>
          <div>
            <label htmlFor="fk">Initial Risk $ (enter R or P&amp;L; risk fills in the other)</label>
            <input id="fk" type="number" min="0" step="any" value={risk} onChange={(x) => setRisk(x.target.value)} />
          </div>
        </div>
        {msg && <Alert>{msg}</Alert>}
        <div className="mt-3 flex gap-2">
          <Button type="submit" size="sm">{e ? "Update" : "Add Trade"}</Button>
          <Button size="sm" variant="ghost" onClick={onCancel}>Cancel</Button>
        </div>
      </form>
    </Card>
  );
}
