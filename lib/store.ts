"use client";

import { useSyncExternalStore } from "react";
import { DEV } from "./config";
import type { Plan, Trade, Unit, UserRecord } from "./types";

/**
 * Prototype persistence: browser localStorage only. NOT a real backend.
 * Swap `persist()` / `load()` for API calls when you add one.
 */
interface State {
  ready: boolean; // false on the server and during hydration
  users: Record<string, UserRecord>;
  me: string | null;
  unit: Unit;
  flash: string; // one-shot message handed from one page to the next
  signedOut: boolean; // true right after an explicit sign-out (so the guard sends you home, not to /auth)
}

const DEV_USER = "dev@local";
const EMPTY: Trade[] = [];
const SERVER_STATE: State = { ready: false, users: {}, me: null, unit: "R", flash: "", signedOut: false };

let state: State = SERVER_STATE;
let initialised = false;
const listeners = new Set<() => void>();
const mem: Record<string, string> = {};

/* ---------- storage ---------- */
function read<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key) ?? mem[key];
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return mem[key] ? (JSON.parse(mem[key]) as T) : fallback;
  }
}
function write(key: string, value: unknown) {
  const s = JSON.stringify(value);
  try {
    window.localStorage.setItem(key, s);
  } catch {
    mem[key] = s;
  }
}

function init() {
  initialised = true;
  const users = read<Record<string, UserRecord>>("sc_users", {});
  const me = DEV ? DEV_USER : read<string | null>("sc_me", null);
  if (DEV && !users[DEV_USER]) users[DEV_USER] = { plan: "pro", trades: [] };
  state = { ...SERVER_STATE, ready: true, users, me };
}

function set(patch: Partial<State>, persist: Array<"users" | "me"> = []) {
  state = { ...state, ...patch };
  if (persist.includes("users")) write("sc_users", state.users);
  if (persist.includes("me")) write("sc_me", state.me);
  listeners.forEach((l) => l());
}

const subscribe = (cb: () => void) => {
  listeners.add(cb);
  return () => listeners.delete(cb);
};
const getSnapshot = () => {
  if (!initialised && typeof window !== "undefined") init();
  return state;
};
const getServerSnapshot = () => SERVER_STATE;

/* ---------- actions ---------- */
const patchUser = (fn: (u: UserRecord) => UserRecord) => {
  const me = state.me;
  if (!me || !state.users[me]) return;
  set({ users: { ...state.users, [me]: fn(state.users[me]) } }, ["users"]);
};

export const actions = {
  setUnit: (unit: Unit) => set({ unit }),
  setFlash: (flash: string) => set({ flash }),
  emailTaken: (email: string) => !!state.users[email],
  register(email: string) {
    set({ users: { ...state.users, [email]: { plan: "free", trades: [] } }, me: email, signedOut: false }, ["users", "me"]);
  },
  signIn: (email: string) => set({ me: email, signedOut: false }, ["me"]),
  signOut: () => set({ me: null, signedOut: true }, ["me"]),
  setPlan: (plan: Plan) => patchUser((u) => ({ ...u, plan })),
  addTrade: (t: Trade) => patchUser((u) => ({ ...u, trades: [...u.trades, t] })),
  updateTrade: (id: string, patch: Partial<Trade>) =>
    patchUser((u) => ({ ...u, trades: u.trades.map((t) => (t.id === id ? { ...t, ...patch } : t)) })),
  deleteTrade: (id: string) => patchUser((u) => ({ ...u, trades: u.trades.filter((t) => t.id !== id) })),
  userExists: (email: string) => !!state.users[email],
};

/* ---------- hook ---------- */
export function useApp() {
  const s = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const user = s.me ? s.users[s.me] ?? null : null;
  const plan: Plan = DEV ? "pro" : user?.plan ?? "free";
  return { ...s, user, plan, trades: user?.trades ?? EMPTY, ...actions };
}
