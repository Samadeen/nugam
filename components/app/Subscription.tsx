"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { PlanLink } from "@/components/PlanLink";
import { Alert, Button, Card, CheckList } from "@/components/ui";
import { DEV, price } from "@/lib/config";
import { useApp } from "@/lib/store";

export function Subscription() {
  const router = useRouter();
  const { plan, setPlan, flash, setFlash } = useApp();
  const [note] = useState(flash); // capture the one-shot message, then clear it
  useEffect(() => { if (flash) setFlash(""); }, [flash, setFlash]);

  return (
    <>
      <h2>Subscription</h2>
      <Card className="mb-3.5">
        {DEV && (
          <Alert tone="ok">APP_ENV = DEVELOPMENT: all Free and Pro features are unlocked and plan checks are off.</Alert>
        )}
        <p className={DEV ? "mt-3" : ""}>Current plan: <b>{plan === "pro" ? "Pro" : "Free"}</b></p>
        {note && <Alert tone={note.startsWith("ok:") ? "ok" : "err"}>{note.replace(/^ok:/, "")}</Alert>}
        {plan === "pro" ? (
          <Button size="sm" variant="ghost" className="mt-3" onClick={() => setPlan("free")}>Switch to Free</Button>
        ) : (
          <>
            <p className="mt-3 text-[13px] text-muted">
              Pro: {price()}. Payment is not connected in this prototype; the button below simulates activation.
            </p>
            <Button size="sm" onClick={() => { setPlan("pro"); router.push("/book"); }}>Activate Pro (demo)</Button>
          </>
        )}
      </Card>

      <div className="grid gap-3.5 min-[720px]:grid-cols-2">
        <Card>
          <h2>Free <span className="text-base font-normal text-muted">$0</span></h2>
          <CheckList
            items={[
              "Summary Calculator",
              "Monetary calculations",
              "Win, loss and breakeven rate",
              "Net profit/loss, expectancy, profit factor",
              "Average win and average loss",
            ]}
          />
          <p className="mt-3.5"><PlanLink plan="free" variant="ghost">Get Started Free</PlanLink></p>
        </Card>
        <Card className="border-2 border-accent">
          <h2>
            Pro
            <span className="ml-1.5 inline-block rounded-full bg-accent-soft px-2 py-px align-middle text-[11px] font-bold text-accent">Advanced</span>
          </h2>
          <p className="-mt-1.5 text-muted">{price()}</p>
          <p className="text-[13px] text-muted">Everything in Free, plus:</p>
          <CheckList
            items={[
              "Trade Book with individual trades, in R-Multiple or Monetary mode",
              "Max consecutive wins and losses",
              "Largest winning and losing trade",
              "Profitability calendar",
              "Daily, weekly, monthly, yearly and custom-range performance",
              "Historical records",
            ]}
          />
          <p className="mt-3.5"><PlanLink plan="pro">Get Pro</PlanLink></p>
        </Card>
      </div>
    </>
  );
}
