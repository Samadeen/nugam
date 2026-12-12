import { Display, Eyebrow, Pill, Wrap, cx } from "@/components/ui";
import { fmt, stats, weekOf } from "@/lib/calc";
import { demoSorted } from "@/lib/demo";
import type { TradeLike } from "@/lib/types";

const node = "rounded-md px-2 py-[5px] text-muted";
const Count = ({ children }: { children?: React.ReactNode }) => <small className="float-right font-mono">{children}</small>;

const cols = "grid grid-cols-[1.2fr_.7fr_1fr_.7fr] items-center gap-2 border-b border-line py-2";

function GroupHead({ t, l }: { t: string; l: TradeLike[] }) {
  const s = stats(l, "M");
  return (
    <div className="mb-1 mt-3.5 flex justify-between font-sans text-[15px] font-semibold text-heading">
      <b>{t}</b>
      <span className="font-mono text-xs font-normal text-muted">{s.n} trades · {fmt(s.net, "M", true)}</span>
    </div>
  );
}
function DayRow({ x }: { x: TradeLike }) {
  return (
    <div className={cols}>
      <span>{x.date}</span>
      <Pill res={x.res} className="justify-self-start" />
      <span>{fmt(x.M!, "M", true)}</span>
      <span>{fmt(x.R!, "R", true)}</span>
    </div>
  );
}

function TimeDemo() {
  const all = demoSorted();
  const nov = all.filter((x) => x.date < "2026-12");
  const dec = all.filter((x) => x.date >= "2026-12");
  const week3 = nov.filter((x) => weekOf(x.date) === 3);

  return (
    <div aria-hidden="true" className="mt-9 grid gap-7 border border-heading bg-bg min-[860px]:grid-cols-[280px_1fr]">
      <div className="border-b border-heading p-[18px] text-sm min-[860px]:border-0 min-[860px]:border-r">
        <div className={cx(node, "font-semibold text-heading")}>2026 ▾ <Count>{all.length}</Count></div>
        <div className={cx(node, "pl-5")}>December ▸ <Count>{dec.length}</Count></div>
        <div className={cx(node, "pl-5 bg-accent-soft font-bold text-accent")}>November ▾ <Count>{nov.length}</Count></div>
        {[1, 2, 3, 4, 5].map((w) => (
          <div key={w}>
            <div className={cx(node, "pl-[34px]", w === 3 && "bg-accent-soft font-bold text-accent")}>
              Week {w}{w === 3 ? " ▾" : " ▸"} <Count>{nov.filter((x) => weekOf(x.date) === w).length}</Count>
            </div>
            {w === 3 && week3.map((x) => <div key={x.date} className={cx(node, "pl-[50px] text-[13px]")}>Nov {+x.date.slice(8)}</div>)}
          </div>
        ))}
        <div className={cx(node, "font-semibold text-heading")}>2025 ▸</div>
      </div>

      <div className="px-[18px] pb-[18px] font-mono text-[13px] min-[860px]:p-[18px_18px_18px_0]">
        <GroupHead t="December 2026" l={dec} />
        <div className={cx(cols, "text-[11px] uppercase tracking-[0.08em] text-muted")}>
          <span>Trade date</span><span>Result</span><span>P&amp;L</span><span>R</span>
        </div>
        {dec.slice().reverse().map((x) => <DayRow key={x.date} x={x} />)}
        <GroupHead t="November 2026" l={nov} />
        {nov.slice(-6).reverse().map((x) => <DayRow key={x.date} x={x} />)}
        <p className="mb-0 mt-2.5 text-[13px] text-muted">…and every earlier trade, one click away.</p>
      </div>
    </div>
  );
}

export function TradeBookSection() {
  return (
    <section id="tradebook" className="border-y border-line bg-surface py-24">
      <Wrap>
        <Eyebrow>The Trade Book</Eyebrow>
        <Display className="max-w-[860px]">
          Don’t Just Know Your Total Results. <em>Know When They Happened.</em>
        </Display>
        <p className="mb-5 max-w-[640px] text-lg text-muted">
          Every trade is stored once, with its own trade date. Trade Book files it under Year, Month, Week and Day automatically, so
          November’s trades stay in November, December starts its own list, and any earlier period can be reopened at any time.
        </p>
        <TimeDemo />
      </Wrap>
    </section>
  );
}
