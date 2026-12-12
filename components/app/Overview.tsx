"use client";

import { Seg } from "@/components/Seg";
import { ButtonLink, Card, Metrics } from "@/components/ui";
import { MONTHS, DEV } from "@/lib/config";
import { rrOf, stats, today } from "@/lib/calc";
import { useApp } from "@/lib/store";

export function Overview() {
  const { me, plan, unit, setUnit, trades } = useApp();
  const t0 = today();
  const list = trades.filter((t) => t.date.slice(0, 7) === t0.slice(0, 7));
  const s = stats(list, unit);

  return (
    <>
      <h2>Overview</h2>
      <p className="text-muted">
        {DEV ? "Development mode — all features unlocked" : `Signed in as ${me}`} · {plan === "pro" ? "Pro" : "Free"} plan
      </p>
      {plan === "pro" ? (
        <Card>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <b>{MONTHS[+t0.slice(5, 7) - 1]} {t0.slice(0, 4)}</b>
            <Seg value={unit} onChange={setUnit} options={[{ value: "R", label: "R-Multiples" }, { value: "M", label: "Monetary" }]} />
          </div>
          <Metrics s={s} u={unit} book rr={rrOf(list)} />
          <p className="mt-3"><ButtonLink href="/book" size="sm">Open Trade Book</ButtonLink></p>
        </Card>
      ) : (
        <Card>
          <p>Use the Summary Calculator to check your strategy’s profitability.</p>
          <div className="flex flex-wrap gap-2">
            <ButtonLink href="/summary" size="sm">Open Summary Calculator</ButtonLink>
            <ButtonLink href="/subscription" size="sm" variant="ghost">Upgrade to Pro</ButtonLink>
          </div>
        </Card>
      )}
    </>
  );
}
