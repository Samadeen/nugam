import { Reveal } from "@/components/Reveal";
import { Display, Eyebrow, Wrap, cx } from "@/components/ui";
import { cmp, dc, fmt, pc, rrOf, stats } from "@/lib/calc";
import { demoNov } from "@/lib/demo";

const Big = ({ v, k }: { v: React.ReactNode; k: string }) => (
  <div>
    <b className="block font-mono text-[clamp(32px,5vw,56px)] font-medium leading-[1.05] tracking-[-0.04em] text-heading tabular-nums">{v}</b>
    <span className="text-[13px] text-muted">{k}</span>
  </div>
);

function Block({ i, title, note, children }: { i: string; title: string; note: string; children: React.ReactNode }) {
  return (
    <Reveal className="grid gap-3 border-t border-heading py-[30px] min-[860px]:grid-cols-[240px_1fr] min-[860px]:gap-10">
      <div>
        <span className="font-mono text-xs text-terra-text">{i}</span>
        <h3 className="mb-0 mt-1 font-serif text-[36px] font-normal normal-case italic leading-normal tracking-normal text-heading">{title}</h3>
      </div>
      <div>
        {children}
        <p className="mt-3 text-[13px] text-muted">{note}</p>
      </div>
    </Reveal>
  );
}

export function Numbers() {
  const nov = demoNov();
  const s = stats(nov, "M");
  const r = stats(nov, "R");
  const aw = s.gw / s.w;
  const al = s.gl / s.l;
  const rr = rrOf(nov)!;
  const seq = nov.slice().sort(cmp);
  const row = "flex flex-wrap gap-x-11 gap-y-[18px]";
  return (
    <section className="py-24">
      <Wrap>
        <Eyebrow>A closer look at the numbers</Eyebrow>
        <Display className="max-w-[820px]">
          Behind Every Result Is a Number <em>Worth Understanding.</em>
        </Display>
        <div className="mt-10">
          <Block i="01" title="Performance" note="How often trades win, lose or finish flat.">
            <div className={row}>
              <Big v={pc(s.w, s.n)} k="Win rate" />
              <Big v={pc(s.l, s.n)} k="Loss rate" />
              <Big v={pc(s.b, s.n)} k="Breakeven rate" />
            </div>
            <div className="mt-5 flex h-2.5 gap-[3px]">
              <i className="rounded-[5px] bg-accent" style={{ flex: s.w }} />
              <i className="rounded-[5px] bg-terra" style={{ flex: s.l }} />
              <i className="rounded-[5px] bg-line" style={{ flex: s.b }} />
            </div>
          </Block>
          <Block i="02" title="Profitability" note="What the strategy produced, and what an average trade is worth.">
            <div className={row}>
              <Big v={fmt(s.net, "M", true)} k="Net P&L" />
              <Big v={fmt(r.net, "R", true)} k="Net R" />
              <Big v={fmt(s.net / s.n, "M", true)} k="Expectancy" />
              <Big v={dc(s.gw / s.gl)} k="Profit factor" />
            </div>
          </Block>
          <Block i="03" title="Consistency" note="Streaks follow trade order. A breakeven trade breaks a streak.">
            <div className={row}>
              <Big v={s.mw} k="Max consecutive wins" />
              <Big v={s.ml} k="Max consecutive losses" />
            </div>
            <div className="mt-[18px] flex flex-wrap gap-1">
              {seq.map((x) => (
                <i key={x.date} className={cx("size-3.5 rounded-[3px]", x.res === "W" ? "bg-pos" : x.res === "L" ? "bg-neg" : "bg-line")} />
              ))}
            </div>
          </Block>
          <Block i="04" title="Trade performance" note="Whether the wins are large enough to pay for the losses.">
            <div className={row}>
              <Big v={fmt(aw, "M")} k="Average win" />
              <Big v={fmt(al, "M")} k="Average loss" />
              <Big v={dc(rr)} k="Average RR" />
              <Big v={fmt(s.lw ?? 0, "M")} k="Largest win" />
              <Big v={fmt(s.ll ?? 0, "M")} k="Largest loss" />
            </div>
          </Block>
        </div>
        <p className="text-[13px] text-muted">Demonstration data from sample trades, not customer results.</p>
      </Wrap>
    </section>
  );
}
