"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { useApp } from "@/lib/store";

/** Wraps the signed-in area: waits for the store to load, bounces visitors who aren't signed in. */
export function AppGate({ children }: { children: React.ReactNode }) {
  const { ready, me, signedOut } = useApp();
  const router = useRouter();
  useEffect(() => {
    if (ready && !me) router.replace(signedOut ? "/" : "/auth");
  }, [ready, me, signedOut, router]);
  if (!ready || !me) return null;
  return <main className="mx-auto max-w-[1180px] px-5 pb-2.5">{children}</main>;
}
