"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { DEV } from "@/lib/config";
import { useApp } from "@/lib/store";
import { TradeBook } from "./TradeBook";

/** Trade Book is a Pro feature (always open in DEVELOPMENT). */
export function BookGate() {
  const { plan, setFlash } = useApp();
  const router = useRouter();
  const blocked = !DEV && plan !== "pro";
  useEffect(() => {
    if (blocked) {
      setFlash("Trade Book requires an active Pro plan.");
      router.replace("/subscription");
    }
  }, [blocked, router, setFlash]);
  return blocked ? null : <TradeBook />;
}
