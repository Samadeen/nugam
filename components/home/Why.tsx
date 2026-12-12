import { Reveal } from '@/components/Reveal';
import { Display, Eyebrow, Wrap } from '@/components/ui';

export function Why() {
  return (
    <section className="bg-sand py-24">
      <Wrap>
        <Eyebrow>Why Nugam exists</Eyebrow>
        <Display>
          You Can Follow a Strategy Without Knowing Whether It <em>Works.</em>
        </Display>
        <div className="mt-[30px] grid items-start gap-10 min-[900px]:grid-cols-[.8fr_1.2fr] min-[900px]:gap-[70px]">
          <Reveal className="[&_p]:mb-4 [&_p]:text-[17px] [&_p]:text-ink">
            <p>
              A trader can spend months studying the markets, developing setups
              and taking trades, and still have no clear picture of what the
              results are saying. Following a strategy and measuring it are two
              different things.
            </p>
            <p>
              Without the numbers, they might not know whether their strategy is
              profitable, their actual win rate, their average winning and
              losing results, whether their expectancy is positive, or whether
              their performance is improving or deteriorating.
            </p>
          </Reveal>

          <Reveal className="grid grid-cols-1 border border-heading bg-surface min-[640px]:grid-cols-2">
            <div className="border-b border-heading bg-surface p-[26px] min-[640px]:border-b-0 min-[640px]:border-r">
              <span className="font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-muted">
                Assumption
              </span>
              <q className="mt-3.5 block font-serif text-[clamp(26px,3.4vw,38px)] italic leading-[1.15] text-heading [quotes:none]">
                I think my strategy is working.
              </q>
            </div>
            <div className="bg-deep p-[26px] text-cream">
              <span className="font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-clay">
                What the numbers can reveal
              </span>
              <p className="mb-4 mt-3 text-[17px]">
                Your last 50 trades produced positive expectancy, but your last
                three weeks were unprofitable.
              </p>
              <div className="grid grid-cols-2 gap-2.5">
                <div className="border-t border-bark pt-2">
                  <small className="block text-[11px] text-stone">
                    Last 50 trades · expectancy
                  </small>
                  <b className="font-mono text-[22px] font-medium text-[#6be3b0]">
                    +$18.60
                  </b>
                </div>
                <div className="border-t border-bark pt-2">
                  <small className="block text-[11px] text-stone">
                    Last 3 weeks · net
                  </small>
                  <b className="font-mono text-[22px] font-medium text-[#ff9a9d]">
                    −$445.00
                  </b>
                </div>
              </div>
              <small className="mt-3 block text-[11px] text-stone">
                Illustrative sample data
              </small>
            </div>
          </Reveal>
        </div>
      </Wrap>
    </section>
  );
}
