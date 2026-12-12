import { Reveal } from '@/components/Reveal';
import { Seg } from '@/components/Seg';
import { Display, Eyebrow, Pill, Row, Verdict, Wrap } from '@/components/ui';
import { dc, fmt, pc, stats } from '@/lib/calc';
import { demoSorted } from '@/lib/demo';
import type { TradeLike } from '@/lib/types';

function Chrome({ title }: { title: string }) {
  return (
    <div className="flex items-center gap-1.5 border-b border-line px-3.5 py-[11px] text-xs text-muted">
      <i className="size-[9px] rounded-full bg-line" />
      <i className="size-[9px] rounded-full bg-line" />
      <i className="size-[9px] rounded-full bg-line" />
      <span className="ml-2">{title}</span>
      <em className="ml-auto rounded-full bg-accent-soft px-2 py-px font-semibold not-italic text-accent">
        Demonstration data
      </em>
    </div>
  );
}
const Dash = ({ children }: { children: React.ReactNode }) => (
  <div
    aria-hidden="true"
    className="relative rounded-[14px] border border-line bg-surface text-left text-ink shadow-[0_30px_70px_-30px_rgba(0,0,0,.5)]"
  >
    {children}
  </div>
);
const Fld = ({ k, v }: { k: string; v: string | number }) => (
  <div className="rounded-[10px] bg-flat-soft px-3 py-2 text-[13px]">
    <span className="block text-[11px] text-muted">{k}</span>
    <b>{v}</b>
  </div>
);

function SummaryDemo() {
  const n = 50,
    w = 28,
    l = 18,
    b = 4,
    aw = 210,
    al = 120;
  const gw = w * aw,
    gl = l * al,
    net = gw - gl;
  return (
    <Dash>
      <Chrome title="Summary Calculator" />
      <div className="p-4">
        <div className="grid gap-2.5 min-[520px]:grid-cols-2">
          <Fld k="Total Trades" v={n} />
          <Fld k="Winning Trades" v={w} />
          <Fld k="Losing Trades" v={l} />
          <Fld k="Breakeven Trades" v={b} />
          <Fld k="Average Winning Trade ($)" v={`$${aw}`} />
          <Fld k="Average Losing Trade ($)" v={`$${al}`} />
        </div>
        <Verdict
          tone="win"
          label="PROFITABLE"
          big={fmt(net, 'M', true)}
          sub={`Based on ${n} trades`}
        />
        <Row k="Win Rate" v={pc(w, n)} />
        <Row k="Loss Rate" v={pc(l, n)} />
        <Row k="Breakeven Rate" v={pc(b, n)} />
        <Row k="Expectancy" v={fmt(net / n, 'M', true)} />
        <Row k="Profit Factor" v={dc(gw / gl)} />
      </div>
    </Dash>
  );
}

const Line = ({ x }: { x: TradeLike }) => (
  <div className="flex flex-wrap items-center gap-2 border-b border-line py-2 text-[13px]">
    <b>{x.date}</b>
    <Pill res={x.res} />
    <span className="ml-auto font-bold">
      {fmt(x.M!, 'M', true)} · {fmt(x.R!, 'R', true)}
    </span>
  </div>
);
const MonthHead = ({ t, l }: { t: string; l: TradeLike[] }) => {
  const s = stats(l, 'M');
  return (
    <div className="mb-0.5 mt-3 flex justify-between text-sm">
      <b>{t}</b>
      <span className="text-[13px] text-muted">
        {s.n} trades · {fmt(s.net, 'M', true)}
      </span>
    </div>
  );
};

function BookDemo() {
  const all = demoSorted();
  const nov = all.filter((x) => x.date < '2026-12');
  const dec = all.filter((x) => x.date >= '2026-12');
  return (
    <Dash>
      <Chrome title="Trade Book" />
      <div className="p-4">
        <Seg
          className="mb-2"
          value="M"
          options={[
            { value: 'M', label: 'Monetary' },
            { value: 'R', label: 'R-Multiple' },
          ]}
        />
        <MonthHead t="December 2026" l={dec} />
        {dec
          .slice()
          .reverse()
          .map((x) => (
            <Line key={x.date} x={x} />
          ))}
        <MonthHead t="November 2026" l={nov} />
        {nov
          .slice(-4)
          .reverse()
          .map((x) => (
            <Line key={x.date} x={x} />
          ))}
      </div>
    </Dash>
  );
}

const Tag = ({ children }: { children: React.ReactNode }) => (
  <p className="mb-1.5 font-mono text-xs uppercase tracking-[0.12em] text-clay">
    {children}
  </p>
);
const Badge = ({
  pro,
  children,
}: {
  pro?: boolean;
  children: React.ReactNode;
}) => (
  <b
    className={`ml-1.5 rounded-full px-[9px] py-px ${pro ? 'bg-clay text-deep' : 'bg-[#d9eee9] text-[#2c5b54]'}`}
  >
    {children}
  </b>
);
const Quote = ({ children }: { children: React.ReactNode }) => (
  <p className="mb-[18px] font-serif text-[clamp(22px,2.6vw,30px)] italic leading-[1.15] text-cream">
    {children}
  </p>
);

export function Experience() {
  return (
    <section id="product" className="bg-deep py-24 text-cream">
      <Wrap>
        <Eyebrow dark>The Nugam experience</Eyebrow>
        <Display dark>A Clearer Picture of Your Trading Performance.</Display>
        <div className="mt-10 grid items-start gap-14 min-[960px]:grid-cols-[.85fr_1.15fr] min-[960px]:gap-12">
          <Reveal>
            <Tag>
              Summary <Badge>Free</Badge>
            </Tag>
            <Quote>
              Is my trading strategy profitable based on the statistics I have
              entered?
            </Quote>
            <SummaryDemo />
            <p className="mt-3 text-[13px] text-stone">
              Monetary calculations only. Enter totals and averages, get the
              verdict.
            </p>
          </Reveal>
          <Reveal className="min-[960px]:mt-[90px]">
            <Tag>
              Trade Book <Badge pro>Pro</Badge>
            </Tag>
            <Quote>How is my trading performance developing over time?</Quote>
            <BookDemo />
            <p className="mt-3 text-[13px] text-stone">
              Individual trades in money or R-Multiples, with statistics,
              history and a calendar.
            </p>
          </Reveal>
        </div>
      </Wrap>
    </section>
  );
}
