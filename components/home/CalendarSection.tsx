import { Display, Eyebrow, Wrap, cx } from "@/components/ui";
import { fmt, pad, stats } from "@/lib/calc";
import { demoNov, demoPeriod, demoTrades } from "@/lib/demo";

const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const SELECTED = "2026-11-17";

export function CalendarSection() {
  const nov = demoNov();
  const sel = demoPeriod(SELECTED, SELECTED);
  const sm = stats(sel, "M");
  const sr = stats(sel, "R");

  const cells = Array.from({ length: 30 }, (_, i) => {
    const d = i + 1;
    const ds = `2026-11-${pad(d)}`;
    const day = nov.filter((a) => a.date === ds);
    const net = day.reduce((s, a) => s + (a.M ?? 0), 0);
    const tone = !day.length ? "" : net > 0 ? "w" : net < 0 ? "l" : "z";
    return { d, ds, tone, net, has: day.length > 0 };
  });

  const ladder = [
    ["Day", "Nov 17", sel],
    ["Week", "Nov 15–21", demoPeriod("2026-11-15", "2026-11-21")],
    ["Month", "November", nov],
    ["Year", "2026", demoTrades()],
    ["Custom range", "Nov 10 – Nov 20", demoPeriod("2026-11-10", "2026-11-20")],
  ] as const;

  const label = "font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-clay";

  return (
    <section className="bg-coal py-24 text-cream">
      <Wrap>
        <Eyebrow dark>The profitability calendar</Eyebrow>
        <Display dark className="max-w-[820px]">
          Your Performance Has a Pattern. <em>See It Over Time.</em>
        </Display>

        <div aria-hidden="true" className="mt-9 grid gap-10 min-[960px]:grid-cols-[1.25fr_.75fr] min-[960px]:gap-14">
          <div>
            <div className="mb-3 flex items-baseline justify-between font-serif text-[28px] italic">
              <b>November 2026</b>
              <span className="font-mono text-[11px] not-italic text-stone">Demonstration data</span>
            </div>
            <div className="grid grid-cols-7 gap-[5px]">
              {DAYS.map((d) => (
                <div key={d} className="text-center font-mono text-[10px] font-medium uppercase text-ash">{d}</div>
              ))}
              {Array.from({ length: 6 }, (_, i) => <div key={`o${i}`} />)}
              {cells.map((c) => (
                <div
                  key={c.d}
                  className={cx(
                    "flex min-h-[46px] flex-col justify-between rounded-lg bg-white/[.07] p-1.5 text-ash min-[640px]:min-h-[76px] min-[640px]:p-2",
                    c.tone === "w" && "bg-[rgba(61,220,151,.2)] text-mint",
                    c.tone === "l" && "bg-[rgba(255,107,112,.2)] text-blush",
                    c.tone === "z" && "border border-ash bg-transparent text-[#e6d9c9]",
                    c.ds === SELECTED && "outline-2 outline-offset-2 outline-clay",
                  )}
                >
                  <b className="font-mono text-[13px] font-medium">{c.d}</b>
                  <small className="hidden font-mono text-xs font-medium min-[640px]:block">
                    {c.has ? (c.net > 0 ? "+" : c.net < 0 ? "−" : "") + Math.abs(c.net) : ""}
                  </small>
                </div>
              ))}
            </div>
            <p className="mt-3 text-[13px] text-stone">Green: profitable · Red: unprofitable · Outlined: zero · Grey: no trades</p>
          </div>

          <div>
            <div className="rounded-xl border border-[#5a4d44] p-[18px]">
              <p className={cx(label, "mb-2")}>Selected · Tuesday, Nov 17</p>
              <div className="grid grid-cols-2 gap-3.5">
                {[
                  ["Trades", sm.n],
                  ["Wins", sm.w],
                  ["Losses", sm.l],
                  ["Net P&L", fmt(sm.net, "M", true)],
                  ["Net R", fmt(sr.net, "R", true)],
                  ["Status", sm.net > 0 ? "PROFITABLE" : sm.net < 0 ? "UNPROFITABLE" : "BREAKEVEN"],
                ].map(([k, v], i) => (
                  <div key={k}>
                    <span className="block text-[11px] text-stone">{k}</span>
                    <b className={cx("font-mono font-medium", i === 5 ? "text-[15px] text-mint" : "text-xl text-cream")}>{v}</b>
                  </div>
                ))}
              </div>
            </div>
            <p className={cx(label, "mb-2 mt-[22px]")}>Same trades, any period</p>
            {ladder.map(([k, range, list]) => {
              const m = stats(list as typeof sel, "M");
              const r = stats(list as typeof sel, "R");
              return (
                <div key={k} className="grid grid-cols-[1.4fr_.8fr_.9fr_.8fr] gap-1.5 border-b border-[#4a3f38] py-[9px] font-mono text-xs text-[#e6d9c9]">
                  <span><b className="block font-sans">{k}</b> {range}</span>
                  <span>{m.n} {m.n === 1 ? "trade" : "trades"}</span>
                  <span className={m.net > 0 ? "text-mint" : m.net < 0 ? "text-blush" : ""}>{fmt(m.net, "M", true)}</span>
                  <span>{fmt(r.net, "R", true)}</span>
                </div>
              );
            })}
          </div>
        </div>
      </Wrap>
    </section>
  );
}
