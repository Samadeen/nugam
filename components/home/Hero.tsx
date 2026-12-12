import { ButtonLink, Eyebrow, Wrap } from '@/components/ui';
import { dc, fmt, pc, stats } from '@/lib/calc';
import { demoNov } from '@/lib/demo';

function Stat({ n, k, v }: { n: number; k: string; v: string }) {
  return (
    <div className="border-b border-line px-2.5 py-3 odd:border-r">
      <i className="mr-1.5 inline-block size-4 rounded-full bg-terra text-center font-mono text-[10px] font-bold not-italic leading-4 text-white">
        {n}
      </i>
      <span className="block text-xs text-muted">{k}</span>
      <b className="font-mono text-[clamp(20px,3vw,26px)] font-medium tabular-nums">
        {v}
      </b>
    </div>
  );
}

/** The sample "performance report" sheet in the hero. */
function ReportCard() {
  const s = stats(demoNov(), 'M');
  const r = stats(demoNov(), 'R');
  return (
    <div className="relative px-3.5 pb-[30px] pt-5">
      <div className="relative" aria-hidden="true">
        <div className="absolute inset-[18px_-14px_-18px_18px] rotate-[2.5deg] rounded-md border border-line bg-sand" />
        <div className="paper relative rounded-md border border-line p-[22px] shadow-[0_30px_60px_-34px_rgba(48,32,25,.45)] *:relative">
          <div className="flex justify-between border-b-2 border-heading pb-2.5 font-mono text-[11px] font-medium tracking-[0.1em] text-muted">
            <span>PERFORMANCE REPORT</span>
            <span>Sample · Nov 2026</span>
          </div>
          <div className="mt-4 flex items-center gap-2 font-mono text-xs font-medium tracking-[0.14em] text-pos">
            <i className="size-[9px] rounded-full bg-pos" />
            PROFITABLE
            <span className="ml-auto tracking-[0.04em] text-muted">
              {s.n} trades analysed
            </span>
          </div>
          <div className="inline-block bg-surface pr-2 font-mono text-[clamp(46px,8.4vw,84px)] font-medium leading-[1.05] tracking-[-0.04em] text-pos tabular-nums">
            {fmt(s.net, 'M', true)}
          </div>
          <div className="mb-3.5 block w-fit bg-surface text-[13px] text-muted">
            Net monetary result
          </div>
          <div className="grid grid-cols-2 border-t border-heading bg-surface">
            <Stat n={1} k="Win rate" v={pc(s.w, s.n)} />
            <Stat n={2} k="Expectancy" v={fmt(s.net / s.n, 'M', true)} />
            <Stat n={3} k="Profit factor" v={String(dc(s.gw / s.gl))} />
            <Stat n={4} k="Net R" v={fmt(r.net, 'R', true)} />
          </div>
          <div className="mt-3 block w-fit bg-surface text-[11px] text-muted">
            Sample trades for demonstration. Not customer results.
          </div>
        </div>
        <div className="absolute -right-[18px] top-[92px] hidden border-l-2 border-terra bg-bg pl-2 font-mono text-[11px] font-medium text-terra-text min-[1100px]:block">
          Net result across all trades
        </div>
        <div className="absolute -left-[34px] bottom-[150px] hidden border-l-2 border-terra bg-bg pl-2 font-mono text-[11px] font-medium text-terra-text min-[1100px]:block">
          Average edge per trade
        </div>
      </div>
    </div>
  );
}

export function Hero() {
  return (
    <header className="hero-grid relative overflow-hidden pb-20 pt-[30px]">
      <Wrap className="relative grid items-center gap-12 min-[960px]:grid-cols-[1.05fr_.95fr]">
        <div>
          <Eyebrow>Trading performance measurement</Eyebrow>
          <h1 className="mb-6 text-[clamp(46px,9vw,104px)] leading-[0.95] tracking-[-0.03em]">
            You Have a Strategy. <em>What Do Your Results Say?</em>
          </h1>
          <p className="max-w-[520px] text-[clamp(16px,2vw,19px)] text-muted">
            Nugam turns your trading results into measurable performance.
            Understand your profitability, examine your consistency and discover
            what your numbers reveal about your strategy.
          </p>
          <div className="mt-7 flex flex-wrap gap-2.5">
            <ButtonLink href="/#product" size="lg">
              Explore Nugam{' '}
            </ButtonLink>
            <ButtonLink href="/#pricing" size="lg" variant="ghost">
              View Pricing
            </ButtonLink>
          </div>
        </div>
        <ReportCard />
      </Wrap>
    </header>
  );
}
