import Link from 'next/link';
import { PlanLink } from '@/components/PlanLink';
import { Reveal } from '@/components/Reveal';
import { CheckList, Display, Eyebrow, Wrap } from '@/components/ui';
import { DEV, PRO_PRICE } from '@/lib/config';

const KNOW = [
  'What is working.',
  'What is not working.',
  'Whether your results are consistent.',
  'Whether your strategy deserves further testing.',
  'Whether your performance is improving.',
];

export function Value() {
  return (
    <section className="py-24">
      <Wrap className="grid items-start gap-10 min-[900px]:grid-cols-[1.1fr_.9fr] min-[900px]:gap-20">
        <div>
          <Eyebrow>The value of knowing your edge</Eyebrow>
          <Display>
            Trade With a Better Understanding of Your Own Performance.
          </Display>
          <p className="text-muted">
            Nugam does not tell you what to trade, and it does not promise
            profitability. It shows you what your trading history is revealing,
            so your decisions rest on numbers rather than impressions.
          </p>
        </div>
        <Reveal>
          <p className="mb-1.5 text-[13px] text-muted">
            With your actual statistics, you can start to identify:
          </p>
          {KNOW.map((k) => (
            <p
              key={k}
              className="m-0 border-b border-line py-3.5 font-serif text-[clamp(24px,3vw,34px)] italic leading-[1.2] text-heading"
            >
              {k}
            </p>
          ))}
        </Reveal>
      </Wrap>
    </section>
  );
}

const tag = 'mb-1.5 font-mono text-xs uppercase tracking-[0.12em] text-clay';

export function Pricing() {
  return (
    <section id="pricing" className="bg-sand py-24">
      <Wrap>
        <Eyebrow>Pricing</Eyebrow>
        <Display>Start with the numbers. Keep the history.</Display>
        <div className="mt-9 grid gap-[18px] min-[900px]:grid-cols-[.7fr_1.3fr]">
          <Reveal className="border border-heading bg-bg p-7">
            <p className={tag}>Free · Summary</p>
            <div className="mb-3 mt-0.5 font-serif text-[clamp(40px,5vw,60px)]">
              $0
            </div>
            <CheckList
              items={[
                'Monetary Summary Calculator',
                'Win rate, loss rate, breakeven rate',
                'Net monetary P&L',
                'Expectancy and profit factor',
                'Average winning and losing trade',
              ]}
            />
            <p className="mt-[18px]">
              <PlanLink plan="free" variant="ghost">
                Get Started Free
              </PlanLink>
            </p>
          </Reveal>

          <Reveal className="rounded-sm bg-deep p-8 text-cream shadow-[12px_12px_0_var(--tc)]">
            <p className={tag}>Pro · Trade Book</p>
            <div className="mb-3 mt-0.5 font-serif text-[clamp(40px,5vw,60px)]">
              {PRO_PRICE ?? 'Price to be set'}
            </div>
            <p className="text-[13px] text-[#d8cabb]">
              Everything in Free, plus:
            </p>
            <div className="grid gap-x-6 min-[640px]:grid-cols-2">
              <CheckList
                dark
                items={[
                  'Individual trade records',
                  'Monetary and R-Multiple calculations',
                  'Automatic performance calculations',
                  'Maximum consecutive wins and losses',
                  'Largest winning and losing trades',
                ]}
              />
              <CheckList
                dark
                items={[
                  'Monthly trade organisation',
                  'Historical trade records',
                  'Profitability calendar',
                  'Daily, weekly, monthly and yearly analysis',
                  'Custom date-range analysis',
                ]}
              />
            </div>
            <p className="mt-3 border-t border-bark pt-3.5 text-[15px] text-[#d8cabb]">
              Free tells you whether the numbers you enter are profitable. Pro
              records every trade with its date, so you can see how your
              performance develops and when it changed.
            </p>
            <p>
              <PlanLink plan="pro" variant="clay">
                Get Pro
              </PlanLink>
            </p>
          </Reveal>
        </div>
      </Wrap>
    </section>
  );
}

export function Founder() {
  return (
    <section className="border-t border-line bg-surface py-24">
      <Wrap className="grid gap-9 min-[900px]:grid-cols-2 min-[900px]:gap-20">
        <Reveal>
          <span className="block h-[70px] font-serif text-[150px] leading-[0.7] text-terra">
            “
          </span>
          <Display>
            I Built the Tool I Wish I Had When I Started Measuring My Trading.
          </Display>
        </Reveal>
        <Reveal className="dropcap font-sans text-[17px] [&_p]:mb-4">
          <p>
            I realised that having a trading strategy and understanding its
            performance are two different things.
          </p>
          <p>
            I could study the markets, follow my system and take trades, but I
            didn’t have a clear picture of what my results were telling me.
          </p>
          <p>
            I wanted to understand my actual statistics, identify my edge and
            stop making decisions without knowing what was working.
          </p>
          <p>Nugam came from that realisation.</p>
          <p>
            <b>
              A simple tool to help traders understand their numbers and make
              more informed decisions about their performance.
            </b>
          </p>
          <p className="text-[13px] text-muted">— Founder, Nugam </p>
        </Reveal>
      </Wrap>
    </section>
  );
}

export function Cta() {
  return (
    <section className="bg-deep py-[110px] text-cream">
      <Wrap>
        <Display
          dark
          className="max-w-[1000px] text-[clamp(44px,10vw,130px)] leading-[0.95] tracking-[-0.03em]"
        >
          Your Strategy Deserves More Than <em>Guesswork.</em>
        </Display>
        <p className="mb-5 max-w-[640px] text-lg text-stone">
          Start measuring your results. Understand your performance. Discover
          what your numbers reveal.
        </p>
        <p>
          <PlanLink plan="free" size="lg" variant="clay">
            Start with Nugam{' '}
          </PlanLink>
        </p>
      </Wrap>
    </section>
  );
}

const fl = 'block py-1 text-left text-stone no-underline';

export function Footer() {
  return (
    <footer className="bg-espresso pb-14 pt-11 text-cream">
      <Wrap className="grid gap-7 min-[760px]:grid-cols-[2fr_1fr_1fr]">
        <div>
          <div className="font-serif text-[26px] leading-none tracking-[-0.02em]">
            Nugam
          </div>
          <p className="mt-2 max-w-[300px] text-stone">
            A trading performance measurement platform. Not signals, not advice.
          </p>
        </div>
        <div>
          <Link className={fl} href="/#product">
            Product
          </Link>
          <Link className={fl} href="/#tradebook">
            Trade Book
          </Link>
          <Link className={fl} href="/#pricing">
            Pricing
          </Link>
          <Link className={fl} href={DEV ? '/overview' : '/auth?tab=in'}>
            Sign In
          </Link>
          <PlanLink plan="free" variant="bare" className={fl}>
            Get Started
          </PlanLink>
        </div>
        <div>
          <a className={fl} href="#">
            Privacy Policy
          </a>
          <a className={fl} href="#">
            Terms of Service
          </a>
          <a className={fl} href="#">
            Contact
          </a>
        </div>
      </Wrap>
    </footer>
  );
}
