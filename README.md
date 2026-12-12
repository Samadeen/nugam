# Nugam — Next.js + Tailwind

Port of the single-file `Nugam .html` prototype to **Next.js 16 (App Router) + TypeScript + Tailwind CSS v4**.

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start
```

## Config

Copy `.env.example` → `.env.local`.

| Variable                | Effect                                                                                                                                                                     |
| ----------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `NEXT_PUBLIC_APP_ENV`   | `DEVELOPMENT` (default): everything unlocked, no sign-in/payment. `PRODUCTION`: registration, sign-in and Pro gating. (Replaces the `APP_ENV` constant in the old script.) |
| `NEXT_PUBLIC_PRO_PRICE` | e.g. `$19 / month`. Empty → "Price to be set".                                                                                                                             |

## Routes

`/` marketing page · `/auth?tab=reg|in&plan=free|pro` · `/overview` · `/summary` · `/book` (Pro) · `/subscription` · `/account`
The signed-in routes live in `app/(app)/` behind `AppGate`.

## Structure

```
lib/calc.ts        stats engine, formatting (pure, shared by demo + app)
lib/store.ts       users/session/unit state, localStorage-backed (prototype, NOT a backend)
lib/demo.ts        sample trades for the marketing page
components/ui.tsx  Button, Card, Metrics, Verdict, Row, Pill, …
components/home/   marketing sections (server components)
components/app/    Overview, SummaryCalc, TradeBook, TradeForm, Subscription, Account, AuthForm
app/globals.css    design tokens (light/dark) → Tailwind theme colours
```

Theme colours are CSS variables mapped in `@theme`, so `bg-surface`, `text-muted`, `border-line`, `bg-pos-soft`… follow light/dark automatically.

## Still a prototype

Accounts, passwords and trades live in the browser's `localStorage`; "payment" is a demo button. Replace `lib/store.ts` with real auth/DB/Stripe before shipping.
