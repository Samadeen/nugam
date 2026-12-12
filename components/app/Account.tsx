"use client";

import { Button, Card } from "@/components/ui";
import { DEV } from "@/lib/config";
import { useApp } from "@/lib/store";

export function Account() {
  const { me, plan, signOut } = useApp();
  return (
    <>
      <h2>Account Settings</h2>
      <Card>
        {DEV ? (
          <p className="mb-0">
            Development mode: no account is needed. Set <code>NEXT_PUBLIC_APP_ENV=PRODUCTION</code> in <code>.env.local</code> to turn
            on registration, sign-in and plan checks.
          </p>
        ) : (
          <>
            <p>Email: <b>{me}</b></p>
            <p>Plan: <b>{plan === "pro" ? "Pro" : "Free"}</b></p>
            <Button size="sm" variant="ghost" onClick={signOut}>Sign out</Button>
          </>
        )}
      </Card>
    </>
  );
}
