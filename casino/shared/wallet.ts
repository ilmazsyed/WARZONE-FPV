/**
 * One chip balance for the solo casino tables and the slots. Chips are free, live only in this browser
 * and have no monetary value: there is no way to buy them, cash them out or trade them.
 */
const KEY = 'warzone.casino.chips.v1';
export const START_CHIPS = 10_000;

type Listener = (chips: number) => void;
const listeners = new Set<Listener>();

function read(): number {
  try {
    const raw = localStorage.getItem(KEY);
    const n = raw === null ? NaN : Number(raw);
    if (Number.isFinite(n) && n >= 0) return Math.round(n);
  } catch {
    /* private mode: chips last for this visit only */
  }
  return START_CHIPS;
}

let value = read();
const emit = () => listeners.forEach((l) => l(value));

export const chips = {
  get: () => value,
  set(n: number) {
    value = Math.max(0, Math.round(n));
    try {
      localStorage.setItem(KEY, String(value));
    } catch {
      /* ignore */
    }
    emit();
  },
  add(n: number) {
    chips.set(value + n);
  },
  /** Free top-up, always available. */
  refill() {
    chips.set(Math.max(value, 0) + START_CHIPS);
  },
  subscribe(l: Listener) {
    listeners.add(l);
    return () => void listeners.delete(l);
  },
};

if (typeof window !== 'undefined') {
  window.addEventListener('storage', (e) => {
    if (e.key !== KEY) return;
    value = read();
    emit();
  });
}

export const fmt = (n: number) => Math.round(n).toLocaleString('en-US');
