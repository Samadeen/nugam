"use client";

import Link from "next/link";
import type { ComponentProps } from "react";
import { DEV } from "@/lib/config";
import { useApp } from "@/lib/store";
import { btn } from "./ui";

type Props = Omit<ComponentProps<typeof Link>, "href"> & {
  plan: "free" | "pro";
  variant?: "solid" | "ghost" | "clay" | "bare";
  size?: "md" | "sm" | "lg";
};

/** Where a "Get started / Get Pro" button should send this visitor. */
export function planHref(plan: "free" | "pro", signedIn: boolean) {
  if (DEV) return plan === "pro" ? "/book" : "/summary";
  return signedIn ? "/subscription" : `/auth?tab=reg&plan=${plan}`;
}

export function PlanLink({ plan, variant, size, className, ...p }: Props) {
  const { me } = useApp();
  return <Link href={planHref(plan, !!me)} className={btn({ variant, size, className })} {...p} />;
}
