import { useEffect, useMemo, useRef, useState } from 'react';
import { rint } from '../rng';
import { sfx } from '../sound';
import { Bet, Cta, fmt, History, pay, Seg, Shell, stake, useOutcome } from '../ui';

type Risk = 'Low' | 'Medium' | 'High';
/** Every wheel adds up to 0.99 x its segments, so each one returns 99% in the long run. */
const WHEELS: Record<Risk, number[]> = {
  Low: [1.5, 1.2, 1.2, 0, 1.2, 1.2, 1.2, 1.2, 0, 1.2, 1.5, 1.2, 0, 1.2, 1.2, 1.2, 0, 1.2, 1.2, 1.2],
  Medium: [3, 0, 1.5, 0, 2, 0, 2, 0, 1.8, 0, 2, 0, 1.5, 0, 2, 0, 2, 0, 2, 0],
  High: [10, 0, 0, 0, 0, 2, 0, 0, 0, 0, 5, 0, 0, 0, 0, 2.8, 0, 0, 0, 0],
};
const COLOR: Record<string, string> = { 0: '#2a2438', 1.2: '#3b82f6', 1.5: '#22c55e', 1.8: '#14b8a6', 2: '#8b5cf6', 2.8: '#a855f7', 3: '#f59e0b', 5: '#f97316', 10: '#e11d2e' };
const SPIN = 4200;
const pt = (r: number, deg: number) => `${(100 + r * Math.sin((deg * Math.PI) / 180)).toFixed(2)},${(100 - r * Math.cos((deg * Math.PI) / 180)).toFixed(2)}`;

export default function Wheel() {
  const [bet, setBet] = useState(100);
  const [risk, setRisk] = useState<Risk>('Medium');
  const [busy, setBusy] = useState(false);
  const [rot, setRot] = useState(0);
  const [hit, setHit] = useState<number | null>(null);
  const [hist, setHist] = useState<{ k: number; t: string; good: boolean }[]>([]);
  const out = useOutcome();
  const timers = useRef<number[]>([]);
  useEffect(() => () => timers.current.forEach(clearTimeout), []);
  const segs = WHEELS[risk];
  const step = 360 / segs.length;
  const prizes = useMemo(() => [...new Set(segs)].sort((a, b) => a - b), [segs]);

  const spin = () => {
    if (busy || !stake(bet)) return;
    setBusy(true);
    setHit(null);
    out.clear();
    const i = rint(segs.length);
    const inside = (Math.random() - 0.5) * step * 0.7;
    const want = 360 - (i + 0.5) * step + inside;
    setRot(rot + 360 * 6 + ((((want - rot) % 360) + 360) % 360));
    timers.current = Array.from({ length: 26 }, (_, n) => window.setTimeout(() => sfx.tick(0.02), SPIN * 0.92 * (1 - Math.pow(1 - n / 26, 0.42))));
    timers.current.push(
      window.setTimeout(() => {
        const m = segs[i];
        const win = Math.round(bet * m);
        pay(win);
        setHit(m);
        setHist((h) => [{ k: performance.now(), t: `${m}×`, good: m > 0 }, ...h].slice(0, 9));
        if (m > 0) sfx.win();
        else sfx.lose();
        out.show(win, m > 0 ? `${m}×` : 'No win this time');
        setBusy(false);
      }, SPIN),
    );
  };

  return (
    <Shell
      title="Fortune Wheel"
      help={<ul><li>Pick a risk level, place a bet and spin.</li><li>Your bet is multiplied by the segment under the pointer.</li><li>Higher risk means more empty segments and bigger prizes.</li><li>Long-run return to player: 99%.</li></ul>}
    >
      <main className="game">
        <section className="stage violet split">
          <ul className="prizes" aria-label="Prizes">
            {prizes.map((p) => <li key={p} className={hit === p ? 'on' : ''} style={{ '--c': COLOR[p] } as React.CSSProperties}><i />{p}×</li>)}
          </ul>
          <div className="wheel">
            <div className="ptr" />
            <svg viewBox="0 0 200 200" style={{ transform: `rotate(${rot}deg)`, transitionDuration: busy ? `${SPIN}ms` : '0ms' }} aria-hidden="true">
              <defs>
                <radialGradient id="hub"><stop offset="0" stopColor="#fff3cf" /><stop offset=".5" stopColor="#f0b63f" /><stop offset="1" stopColor="#8a5a10" /></radialGradient>
                <radialGradient id="shade"><stop offset=".45" stopColor="#000" stopOpacity=".42" /><stop offset="1" stopColor="#000" stopOpacity="0" /></radialGradient>
              </defs>
              <circle cx="100" cy="100" r="98" fill="#e9b246" />
              <circle cx="100" cy="100" r="93" fill="#5a3407" />
              {segs.map((m, i) => (
                <g key={i}>
                  <path d={`M100,100 L${pt(91, i * step)} A91,91 0 0,1 ${pt(91, (i + 1) * step)} Z`} fill={COLOR[m]} stroke="#120a1c" strokeWidth=".9" />
                  <text x="100" y="22" transform={`rotate(${(i + 0.5) * step} 100 100)`} textAnchor="middle" fontSize="10" fontWeight="800" fill={m ? '#fff' : '#8a819f'}>{m}×</text>
                  <circle cx="100" cy="4.500" r="1.600" fill="#fff7dc" transform={`rotate(${i * step} 100 100)`} />
                </g>
              ))}
              <circle cx="100" cy="100" r="91" fill="url(#shade)" />
              <circle cx="100" cy="100" r="22" fill="url(#hub)" stroke="#5a3407" strokeWidth="2" />
              <path d="M90 93l4 14 6-11 6 11 4-14" fill="none" stroke="#a1172a" strokeWidth="3.600" strokeLinejoin="round" strokeLinecap="round" />
            </svg>
          </div>
          {out.node}
          <History items={hist} />
        </section>
        <aside className="panel">
          <Bet value={bet} onChange={setBet} disabled={busy} />
          <Seg label="Risk" options={['Low', 'Medium', 'High'] as const} value={risk} onChange={(r) => (setRisk(r), setHit(null))} disabled={busy} />
          <div className="grow" />
          <Cta onClick={spin} disabled={busy} sub={`${fmt(bet)} chips`}>Spin</Cta>
        </aside>
      </main>
    </Shell>
  );
}
