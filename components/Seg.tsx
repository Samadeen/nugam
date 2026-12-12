"use client";

import { cx } from "./ui";

/** Segmented toggle. Also renders as a static (non-interactive) mock when no onChange is given. */
export function Seg<T extends string>({
  value, options, onChange, className,
}: {
  value: T;
  options: { value: T; label: string }[];
  onChange?: (v: T) => void;
  className?: string;
}) {
  return (
    <div className={cx("inline-flex gap-[3px] rounded-[10px] bg-flat-soft p-[3px]", className)}>
      {options.map((o) => (
        <button
          key={o.value}
          type="button"
          aria-pressed={value === o.value}
          onClick={() => onChange?.(o.value)}
          className="rounded-lg px-3 py-[7px] text-sm font-semibold text-muted aria-pressed:bg-surface aria-pressed:text-ink aria-pressed:shadow-[0_1px_3px_rgba(20,33,61,.15)]"
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}
