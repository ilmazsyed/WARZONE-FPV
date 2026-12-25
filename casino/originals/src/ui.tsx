import { useCallback, useEffect, useState, useSyncExternalStore, type ReactNode } from 'react';
import { chips, fmt, START_CHIPS } from '../../shared/wallet';
import { sfx } from './sound';

export { fmt };
export const useChips = () => useSyncExternalStore(chips.subscribe, chips.get);

let askRefill: () => void = () => {};

/** Take a stake off the balance. False (and the free top-up opens) when there are not enough chips. */
export function stake(amount: number): boolean {
  if (!(amount > 0)) return false;
  if (amount > chips.get()) {
    askRefill();
    return false;
  }
  chips.add(-amount);
  sfx.bet();
  return true;
}
export const pay = (amount: number) => {
  if (amount > 0) chips.add(amount);
};

export const Chip = ({ size = 16 }: { size?: number }) => (
  <svg className="chip-i" width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
    <circle cx="12" cy="12" r="11" fill="#f0b63f" />
    <circle cx="12" cy="12" r="11" fill="none" stroke="#7a4c08" strokeWidth="2.4" strokeDasharray="4.6 4.04" />
    <circle cx="12" cy="12" r="6.4" fill="#fff3cf" />
    <path d="M8.6 9l1.7 6L12 10.4 13.7 15l1.7-6" fill="none" stroke="#a1172a" strokeWidth="1.7" strokeLinejoin="round" strokeLinecap="round" />
  </svg>
);

export function Shell({ title, help, children }: { title: string; help: ReactNode; children: ReactNode }) {
  const balance = useChips();
  const [sound, setSound] = useState(sfx.isOn);
  const [modal, setModal] = useState<'help' | 'refill' | null>(null);
  useEffect(() => {
    askRefill = () => setModal('refill');
    const key = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setModal(null);
      if (e.code !== 'Space' || e.repeat || (e.target as HTMLElement).closest('input,button,a,select')) return;
      e.preventDefault();
      document.querySelector<HTMLButtonElement>('.cta:not(:disabled)')?.click();
    };
    window.addEventListener('keydown', key);
    return () => window.removeEventListener('keydown', key);
  }, []);
  return (
    <div className="shell">
      <header className="bar">
        <a className="back" href="/casino/" aria-label="Back to the casino">
          <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" /></svg>
          <span>Casino</span>
        </a>
        <h1>{title}</h1>
        <div className="bar-r">
          <button className="ic" onClick={() => setModal('help')} aria-label="How to play">?</button>
          <button className="ic" onClick={() => setSound(sfx.toggle())} aria-label={sound ? 'Turn sound off' : 'Turn sound on'} aria-pressed={sound}>
            <svg viewBox="0 0 24 24" width="17" height="17" aria-hidden="true">
              <path d="M4 9.5h4L13 5v14l-5-4.500H4z" fill="currentColor" />
              <path d={sound ? 'M16.200 9q2 3 0 6M18.800 6.500q4 5.500 0 11' : 'M16.500 9.500l5 5m0-5l-5 5'} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </button>
          <button className="wallet" onClick={() => setModal('refill')} aria-label={`${fmt(balance)} chips. Get free chips`}>
            <Chip /> <b>{fmt(balance)}</b> <i>+</i>
          </button>
        </div>
      </header>
      {children}
      {modal && (
        <div className="modal" role="dialog" aria-modal="true" aria-label={modal === 'help' ? 'How to play' : 'Free chips'} onClick={(e) => e.target === e.currentTarget && setModal(null)}>
          <div className="sheet">
            {modal === 'help' ? (
              <>
                <h2>How to play</h2>
                <div className="help">{help}</div>
                <button className="cta-lite" onClick={() => setModal(null)}>Got it</button>
              </>
            ) : (
              <>
                <h2>Free chips</h2>
                <p>Chips are free and only for play. They can’t be bought, won for real or cashed out.</p>
                <button
                  className="cta-lite"
                  onClick={() => {
                    chips.refill();
                    sfx.chip();
                    setModal(null);
                  }}
                >
                  Add {fmt(START_CHIPS)} chips
                </button>
                <button className="ghost" onClick={() => setModal(null)}>Not now</button>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

const MIN = 10;
export function Bet({ value, onChange, disabled }: { value: number; onChange: (n: number) => void; disabled?: boolean }) {
  const balance = useChips();
  const set = (n: number) => {
    sfx.chip();
    onChange(Math.max(MIN, Math.round(n)));
  };
  return (
    <div className="fld">
      <label className="lab" htmlFor="bet">Bet</label>
      <div className="bet">
        <button disabled={disabled} onClick={() => set(value / 2)} aria-label="Halve the bet">½</button>
        <span className="bet-in">
          <Chip />
          <input
            id="bet"
            inputMode="numeric"
            value={value || ''}
            disabled={disabled}
            onChange={(e) => onChange(Math.min(10_000_000, Number(e.target.value.replace(/\D/g, '')) || 0))}
            onBlur={() => value < MIN && onChange(MIN)}
          />
        </span>
        <button disabled={disabled} onClick={() => set(value * 2)} aria-label="Double the bet">2×</button>
      </div>
      <div className="presets">
        {[50, 100, 500, 1000].map((n) => (
          <button key={n} disabled={disabled} className={value === n ? 'on' : ''} onClick={() => set(n)}>{n >= 1000 ? `${n / 1000}K` : n}</button>
        ))}
        <button disabled={disabled} onClick={() => set(balance)}>Max</button>
      </div>
    </div>
  );
}

export function Seg<T extends string | number>({ label, options, value, onChange, disabled }: {
  label: string;
  options: readonly (T | { v: T; t: ReactNode })[];
  value: T;
  onChange: (v: T) => void;
  disabled?: boolean;
}) {
  return (
    <div className="fld">
      <span className="lab">{label}</span>
      <div className="seg" role="group" aria-label={label}>
        {options.map((o) => {
          const { v, t } = (typeof o === 'object' ? o : { v: o, t: o }) as { v: T; t: ReactNode };
          return (
            <button key={v} disabled={disabled} aria-pressed={v === value} className={v === value ? 'on' : ''} onClick={() => (sfx.click(), onChange(v))}>{t}</button>
          );
        })}
      </div>
    </div>
  );
}

export function Cta({ children, sub, onClick, disabled, tone = 'red' }: { children: ReactNode; sub?: ReactNode; onClick: () => void; disabled?: boolean; tone?: 'red' | 'green' }) {
  return (
    <button className={`cta ${tone}`} onClick={onClick} disabled={disabled}>
      <span>{children}</span>
      {sub && <small>{sub}</small>}
    </button>
  );
}

export const Stat = ({ k, v, tone }: { k: string; v: ReactNode; tone?: string }) => (
  <div className={`stat ${tone ?? ''}`}><span>{k}</span><b>{v}</b></div>
);

export interface Outcome { win: number; text: string; id: number }
/** The result banner over the stage; clears itself. */
export function useOutcome(ms = 2200) {
  const [o, set] = useState<Outcome | null>(null);
  useEffect(() => {
    if (!o) return;
    const t = setTimeout(() => set(null), ms);
    return () => clearTimeout(t);
  }, [o, ms]);
  const show = useCallback((win: number, text: string) => set({ win, text, id: Math.random() }), []);
  const clear = useCallback(() => set(null), []);
  const node = o && (
    <div key={o.id} className={`out ${o.win > 0 ? 'won' : ''}`} role="status">
      {o.win > 0 && <b><Chip size={22} /> +{fmt(o.win)}</b>}
      <span>{o.text}</span>
    </div>
  );
  return { show, clear, node };
}

export function History({ items }: { items: { k: number; t: string; good: boolean }[] }) {
  return (
    <div className="hist" aria-label="Recent results">
      {items.map((h) => <span key={h.k} className={h.good ? 'good' : ''}>{h.t}</span>)}
    </div>
  );
}
