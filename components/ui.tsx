import Link from "next/link";
import { twMerge } from "tailwind-merge";
import type { ComponentProps, ReactNode } from "react";
import { dc, fmt, pc, toneOf, type Tone } from "@/lib/calc";
import type { Stats, Unit } from "@/lib/types";

/** Joins class names and resolves Tailwind conflicts (last one wins). */
export const cx = (...c: Array<string | false | null | undefined>) => twMerge(c.filter(Boolean).join(" "));

/* ───────── layout ───────── */
export const Wrap = ({ className, ...p }: ComponentProps<"div">) => (
  <div className={cx("mx-auto max-w-[1180px] px-5", className)} {...p} />
);

/* ───────── buttons ───────── */
type BtnOpts = { variant?: "solid" | "ghost" | "clay" | "bare"; size?: "md" | "sm" | "lg"; className?: string };
export function btn({ variant = "solid", size = "md", className }: BtnOpts = {}) {
  if (variant === "bare") return className ?? "";
  return cx(
    "inline-block rounded-[10px] border text-center font-semibold no-underline",
    size === "md" && "px-[18px] py-[11px] text-[15px]",
    size === "sm" && "px-3 py-[7px] text-sm",
    size === "lg" && "rounded-full px-[26px] py-[14px] text-base",
    variant === "solid" && "border-transparent bg-accent text-on-accent",
    variant === "ghost" && "border-line bg-transparent text-ink",
    variant === "clay" && "border-transparent bg-clay text-deep",
    className,
  );
}
export const Button = ({ variant, size, className, ...p }: ComponentProps<"button"> & BtnOpts) => (
  <button type="button" className={btn({ variant, size, className })} {...p} />
);
export const ButtonLink = ({ variant, size, className, ...p }: ComponentProps<typeof Link> & BtnOpts) => (
  <Link className={btn({ variant, size, className })} {...p} />
);

/* ───────── surfaces & forms ───────── */
export const Card = ({ className, ...p }: ComponentProps<"div">) => (
  <div className={cx("rounded-2xl border border-line bg-surface p-5", className)} {...p} />
);

export const Alert = ({ tone = "err", children }: { tone?: "err" | "ok"; children: ReactNode }) => (
  <div
    role={tone === "err" ? "alert" : "status"}
    className={cx("mt-2.5 rounded-[10px] px-3 py-2.5 text-sm", tone === "err" ? "bg-neg-soft text-neg" : "bg-pos-soft text-pos")}
  >
    {children}
  </div>
);

/* ───────── result display ───────── */
const toneBox: Record<Tone, string> = {
  win: "border-pos bg-pos-soft text-pos",
  loss: "border-neg bg-neg-soft text-neg",
  flat: "border-line bg-flat-soft text-flat",
};

export function Verdict({ tone, label, big, sub }: { tone: Tone; label: string; big: ReactNode; sub: ReactNode }) {
  return (
    <div className={cx("mt-4 rounded-2xl border px-3.5 py-[22px] text-center", toneBox[tone])}>
      <div className="text-xs font-extrabold tracking-[0.14em]">{label}</div>
      <div className="my-1 text-[clamp(40px,10vw,60px)] font-extrabold leading-[1.1] tracking-[-0.03em]">{big}</div>
      <div className="text-sm text-muted">{sub}</div>
    </div>
  );
}

export function Pill({ res, className }: { res: "W" | "L" | "B"; className?: string }) {
  const tone: Tone = res === "W" ? "win" : res === "L" ? "loss" : "flat";
  return (
    <span className={cx("inline-block rounded-md border px-2 py-px text-center text-xs font-bold", toneBox[tone], className)}>
      {res === "W" ? "Win" : res === "L" ? "Loss" : "BE"}
    </span>
  );
}

export function Row({ k, v }: { k: string; v: ReactNode | null }) {
  return (
    <div className="flex justify-between gap-3 border-b border-line py-[9px] text-[15px] last:border-0">
      <span className="text-muted">{k}</span>
      <span className={cx("text-right", v == null ? "font-normal text-muted" : "font-bold")}>{v == null ? "Unavailable" : v}</span>
    </div>
  );
}

/** Verdict + the full metrics list. `book` adds streaks and largest win/loss; `rr` adds Average RR. */
export function Metrics({ s, u, book, rr }: { s: Stats; u: Unit; book?: boolean; rr?: number | null }) {
  if (!s.n) return <p className="mt-3 text-muted">No trades in this period.</p>;
  const aw = s.w ? s.gw / s.w : null;
  const al = s.l ? s.gl / s.l : null;
  const pf = s.gl === 0 ? (s.gw > 0 ? "∞" : null) : String(dc(s.gw / s.gl));
  const label = s.net > 0 ? "PROFITABLE" : s.net < 0 ? "UNPROFITABLE" : "BREAKEVEN";
  const unit = u === "R" ? "R" : "P&L";
  return (
    <>
      <Verdict
        tone={toneOf(s.net)}
        label={label}
        big={fmt(s.net, u, true)}
        sub={`Based on ${s.n} trade${s.n === 1 ? "" : "s"}${s.skip ? ` · ${s.skip} without ${unit} values excluded` : ""}`}
      />
      <h3>Performance</h3>
      <Row k="Win Rate" v={pc(s.w, s.n)} />
      <Row k="Loss Rate" v={pc(s.l, s.n)} />
      <Row k="Breakeven Rate" v={pc(s.b, s.n)} />
      <h3>Profitability</h3>
      <Row k={u === "R" ? "Net R" : "Net P&L"} v={fmt(s.net, u, true)} />
      <Row k="Expectancy" v={fmt(s.net / s.n, u, true)} />
      <Row k="Profit Factor" v={pf} />
      {book && (
        <>
          <h3>Consistency</h3>
          <Row k="Maximum Consecutive Wins" v={s.mw} />
          <Row k="Maximum Consecutive Losses" v={s.ml} />
        </>
      )}
      <h3>Trade Performance</h3>
      <Row k="Average Winning Trade" v={aw == null ? null : fmt(aw, u)} />
      <Row k="Average Losing Trade" v={al == null ? null : fmt(al, u)} />
      {rr !== undefined && <Row k="Average RR" v={rr == null ? null : dc(rr)} />}
      {book && (
        <>
          <Row k="Largest Winning Trade" v={s.lw == null ? null : fmt(s.lw, u)} />
          <Row k="Largest Losing Trade" v={s.ll == null ? null : fmt(s.ll, u)} />
        </>
      )}
    </>
  );
}

/* ───────── small typographic helpers for the marketing pages ───────── */
export const Eyebrow = ({ dark, className, ...p }: ComponentProps<"p"> & { dark?: boolean }) => (
  <p
    className={cx("mb-3.5 font-mono text-xs font-medium uppercase tracking-[0.14em]", dark ? "text-clay" : "text-terra-text", className)}
    {...p}
  />
);

export const Display = ({ dark, className, ...p }: ComponentProps<"h2"> & { dark?: boolean }) => (
  <h2
    className={cx(
      "mb-5 text-[clamp(34px,6vw,72px)] leading-[1.02] tracking-[-0.02em]",
      dark && "text-cream [&_em]:text-clay",
      className,
    )}
    {...p}
  />
);

export const CheckList = ({ items, dark, className }: { items: string[]; dark?: boolean; className?: string }) => (
  <ul className={cx("m-0 list-none p-0", className)}>
    {items.map((x) => (
      <li
        key={x}
        className={cx("py-[3px] text-[15px] before:content-['✓_']", dark ? "before:text-clay" : "before:text-pos")}
      >
        {x}
      </li>
    ))}
  </ul>
);
