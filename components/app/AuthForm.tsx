"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { Seg } from "@/components/Seg";
import { Alert, Button, Card } from "@/components/ui";
import { price } from "@/lib/config";
import { useApp } from "@/lib/store";

type Tab = "reg" | "in";
type PlanChoice = "free" | "pro";

function Form({ initialTab, initialPlan }: { initialTab: Tab; initialPlan: PlanChoice }) {
  const router = useRouter();
  const app = useApp();
  const [tab, setTab] = useState<Tab>(initialTab);
  const [plan, setPlan] = useState<PlanChoice>(initialPlan);
  const [email, setEmail] = useState("");
  const [pw, setPw] = useState("");
  const [msg, setMsg] = useState("");

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const em = email.trim().toLowerCase();
    if (!/^\S+@\S+\.\S+$/.test(em)) return setMsg("Enter a valid email.");
    if (pw.length < 8) return setMsg("Password must be at least 8 characters.");
    if (tab === "reg") {
      if (app.emailTaken(em)) return setMsg("That email is already registered. Sign in instead.");
      app.register(em);
      if (plan === "pro") {
        app.setFlash("ok:Account created. Complete the Pro payment below to activate Pro.");
        router.push("/subscription");
      } else router.push("/overview");
    } else {
      if (!app.userExists(em)) return setMsg("No account with that email.");
      app.signIn(em);
      router.push("/overview");
    }
  }

  const switchTab = (t: Tab) => { setTab(t); setMsg(""); };

  return (
    <div className="mx-auto mb-2.5 mt-[30px] max-w-[420px]">
      <Card>
        <Seg<Tab>
          value={tab}
          onChange={switchTab}
          options={[{ value: "reg", label: "Create account" }, { value: "in", label: "Sign in" }]}
        />
        <form onSubmit={submit} noValidate>
          <div className="mt-3.5">
            <label htmlFor="em">Email</label>
            <input id="em" type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} />
          </div>
          <div className="mt-2.5">
            <label htmlFor="pw">Password (8+ characters)</label>
            <input
              id="pw"
              type="password"
              autoComplete={tab === "reg" ? "new-password" : "current-password"}
              value={pw}
              onChange={(e) => setPw(e.target.value)}
            />
          </div>
          {tab === "reg" && (
            <div className="mt-2.5">
              <label htmlFor="pl">Plan</label>
              <select id="pl" value={plan} onChange={(e) => setPlan(e.target.value as PlanChoice)}>
                <option value="free">Free — $0</option>
                <option value="pro">Pro — {price()}</option>
              </select>
            </div>
          )}
          {msg && <Alert tone={msg.startsWith("ok:") ? "ok" : "err"}>{msg.replace(/^ok:/, "")}</Alert>}
          <p className="mt-3.5">
            <Button type="submit" className="w-full">{tab === "reg" ? "Create account" : "Sign in"}</Button>
          </p>
        </form>
        <p className="mb-0 text-center text-[13px] text-muted">
          <button
            type="button"
            className="p-[3px_5px] text-[13px] text-muted hover:text-accent"
            onClick={() => setMsg("ok:Prototype notice: no email is sent. A real backend would email a reset link.")}
          >
            Forgot password?
          </button>
        </p>
      </Card>
    </div>
  );
}

/** Reads ?tab=reg|in&plan=free|pro. Re-keyed so a new link resets the form. */
export function AuthForm() {
  const sp = useSearchParams();
  const tab: Tab = sp.get("tab") === "in" ? "in" : "reg";
  const plan: PlanChoice = sp.get("plan") === "pro" ? "pro" : "free";
  return <Form key={`${tab}-${plan}`} initialTab={tab} initialPlan={plan} />;
}
