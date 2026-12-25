import { useEffect, useRef, useState } from 'react';
import { chips } from '../../../shared/wallet';
import { rint } from '../rng';
import { sfx } from '../sound';
import { Chip, Cta, fmt, pay, Shell, stake, useOutcome } from '../ui';

const RED = new Set([1, 3, 5, 7, 9, 12, 14, 16, 18, 19, 21, 23, 25, 27, 30, 32, 34, 36]);
const ORDER = [0, 32, 15, 19, 4, 21, 2, 25, 17, 34, 6, 27, 13, 36, 11, 30, 8, 23, 10, 5, 24, 16, 33, 1, 20, 14, 31, 9, 22, 18, 29, 7, 28, 12, 35, 3, 26];
const STEP = 360 / 37;
const color = (n: number) => (n === 0 ? 'green' : RED.has(n) ? 'red' : 'black');
const HEX = { green: '#0f9d58', red: '#d81f36', black: '#15131f' };

interface Spot { t: string; pays: number; wins: (n: number) => boolean; at: [col: number, row: number, span: number]; cls?: string }
const SPOTS: Record<string, Spot> = { n0: { t: '0', pays: 36, wins: (n) => n === 0, at: [1, 1, 1], cls: 'green zero' } };
for (let n = 1; n <= 36; n++) SPOTS[`n${n}`] = { t: String(n), pays: 36, wins: (x) => x === n, at: [Math.ceil(n / 3) + 1, 3 - ((n - 1) % 3), 1], cls: color(n) };
[3, 2, 1].forEach((r, i) => (SPOTS[`c${r}`] = { t: '2:1', pays: 3, wins: (n) => n > 0 && n % 3 === r % 3, at: [14, i + 1, 1] }));
['1st 12', '2nd 12', '3rd 12'].forEach((t, i) => (SPOTS[`d${i}`] = { t, pays: 3, wins: (n) => n > i * 12 && n <= (i + 1) * 12, at: [2 + i * 4, 4, 4] }));
([
  ['low', '1–18', (n) => n >= 1 && n <= 18],
  ['even', 'Even', (n) => n > 0 && n % 2 === 0],
  ['red', 'Red', (n) => RED.has(n), 'red'],
  ['black', 'Black', (n) => n > 0 && !RED.has(n), 'black'],
  ['odd', 'Odd', (n) => n % 2 === 1],
  ['high', '19–36', (n) => n >= 19],
] as [string, string, (n: number) => boolean, string?][]).forEach(([id, t, wins, cls], i) => (SPOTS[id] = { t, pays: 2, wins, at: [2 + i * 2, 5, 2], cls }));

const short = (n: number) => (n >= 1000 ? `${+(n / 1000).toFixed(1)}K` : String(n));
const pt = (r: number, deg: number) => `${(100 + r * Math.sin((deg * Math.PI) / 180)).toFixed(2)},${(100 - r * Math.cos((deg * Math.PI) / 180)).toFixed(2)}`;
const SPIN = 5200;
const CHIPS = [10, 50, 100, 500, 1000];

export default function Roulette() {
  const [chip, setChip] = useState(100);
  const [bets, setBets] = useState<{ id: string; n: number }[]>([]); // in the order placed, for undo
  const [busy, setBusy] = useState(false);
  const [last, setLast] = useState<number | null>(null);
  const [hist, setHist] = useState<number[]>([]);
  const out = useOutcome(3000);
  const rotor = useRef<SVGGElement>(null);
  const ball = useRef<SVGCircleElement>(null);
  const spin = useRef<{ t0: number; from: number; to: number; done: () => void } | null>(null);
  const rest = useRef(0); // the pocket angle the ball sits in, relative to the rotor

  const on: Record<string, number> = {};
  for (const b of bets) on[b.id] = (on[b.id] ?? 0) + b.n;
  const total = bets.reduce((a, b) => a + b.n, 0);

  useEffect(() => {
    let raf = 0;
    let lastTick = 0;
    const frame = (now: number) => {
      const wheel = (now * 0.018) % 360;
      let a = wheel + rest.current;
      let r = 62;
      const s = spin.current;
      if (s) {
        const p = Math.min(1, (now - s.t0) / SPIN);
        // The ball runs against the wheel, slows, drops from the rim and rattles into its pocket.
        const e = 1 - Math.pow(1 - p, 2.6);
        a = wheel + s.from + (s.to - s.from) * e;
        const fall = Math.max(0, (p - 0.62) / 0.38);
        r = 90 - 28 * Math.min(1, fall * 1.15) + (fall > 0 && fall < 1 ? Math.abs(Math.sin(fall * 17)) * 7 * (1 - fall) : 0);
        const rel = Math.floor(((s.to - s.from) * e) / (STEP * 3));
        if (rel !== lastTick && p < 0.97) {
          lastTick = rel;
          sfx.tick(0.012);
        }
        if (p === 1) {
          rest.current = s.to % 360;
          spin.current = null;
          s.done();
        }
      }
      rotor.current?.setAttribute('transform', `rotate(${wheel} 100 100)`);
      ball.current?.setAttribute('cx', String(100 + r * Math.sin((a * Math.PI) / 180)));
      ball.current?.setAttribute('cy', String(100 - r * Math.cos((a * Math.PI) / 180)));
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  }, []);

  const place = (id: string) => {
    if (busy) return;
    if (total + chip > chips.get()) return out.show(0, 'Not enough chips for that bet');
    sfx.chip();
    setBets([...bets, { id, n: chip }]);
  };
  const go = () => {
    if (busy || !total || !stake(total)) return;
    setBusy(true);
    setLast(null);
    out.clear();
    const n = rint(37);
    const pocket = (ORDER.indexOf(n) + 0.5) * STEP;
    const from = rest.current;
    const back = (((from - pocket) % 360) + 360) % 360;
    spin.current = {
      t0: performance.now(),
      from,
      to: from - back - 360 * 7,
      done: () => {
        const win = Object.entries(on).reduce((a, [id, amt]) => a + (SPOTS[id].wins(n) ? amt * SPOTS[id].pays : 0), 0);
        pay(win);
        setLast(n);
        setHist((h) => [n, ...h].slice(0, 10));
        if (win) sfx.win();
        else sfx.lose();
        out.show(win, `${n} ${color(n)}`);
        setBusy(false);
      },
    };
  };
  const button = (f: () => void) => () => {
    sfx.click();
    f();
  };

  return (
    <Shell
      title="Roulette"
      help={<ul><li>Choose a chip, then tap the table to place it. Tap again to add more.</li><li>A single number pays 35 to 1, a dozen or column 2 to 1, and red, black, odd, even and halves pay even money.</li><li>Your chips stay on the table for the next spin until you clear them.</li><li>European wheel with one zero. Long-run return to player: 97.3%.</li></ul>}
    >
      <main className="game wide">
        <section className="stage felt rl">
          <div className="rl-wheel">
            <svg viewBox="0 0 200 200" role="img" aria-label={last === null ? 'Roulette wheel' : `Winning number ${last}`}>
              <defs>
                <radialGradient id="wood"><stop offset=".8" stopColor="#6b3512" /><stop offset="1" stopColor="#2e1406" /></radialGradient>
                <radialGradient id="cone"><stop offset="0" stopColor="#ffe6a6" /><stop offset=".25" stopColor="#c98f2b" /><stop offset="1" stopColor="#4a260b" /></radialGradient>
                <radialGradient id="ballg" cx=".35" cy=".3"><stop offset="0" stopColor="#fff" /><stop offset="1" stopColor="#b9bcc9" /></radialGradient>
              </defs>
              <circle cx="100" cy="100" r="99" fill="url(#wood)" stroke="#e2ab4a" strokeWidth="1.600" />
              <circle cx="100" cy="100" r="84" fill="#1a0d06" stroke="#e2ab4a" strokeWidth="1.200" />
              <g ref={rotor}>
                {ORDER.map((n, i) => (
                  <g key={n}>
                    <path d={`M100,100 L${pt(82, i * STEP)} A82,82 0 0,1 ${pt(82, (i + 1) * STEP)} Z`} fill={HEX[color(n)]} stroke="#e2ab4a" strokeWidth=".5" />
                    <text x="100" y="25.500" transform={`rotate(${(i + 0.5) * STEP} 100 100)`} textAnchor="middle" fontSize="7.600" fontWeight="800" fill="#fff">{n}</text>
                  </g>
                ))}
                <circle cx="100" cy="100" r="69" fill="none" stroke="#e2ab4a" strokeWidth=".7" />
                <circle cx="100" cy="100" r="69" fill="#000" opacity=".22" />
                <circle cx="100" cy="100" r="54" fill="url(#cone)" stroke="#e2ab4a" />
                {[0, 90, 180, 270].map((d) => <g key={d} transform={`rotate(${d} 100 100)`}><path d="M98 100l1-34h2l1 34z" fill="#ffe6a6" /><circle cx="100" cy="66" r="3.600" fill="#ffe6a6" /></g>)}
              </g>
              <circle cx="100" cy="100" r="10" fill="#ffe6a6" stroke="#8a5a10" />
              <circle ref={ball} r="4" fill="url(#ballg)" stroke="#777" strokeWidth=".3" />
            </svg>
            {last !== null && <div className={`rl-hit ${color(last)}`}>{last}</div>}
          </div>
          <div className="rl-right">
            <div className="rl-hist" aria-label="Recent numbers">{hist.length ? hist.map((n, i) => <span key={hist.length - i} className={color(n)}>{n}</span>) : <em>Place your chips</em>}</div>
            <div className="rl-board">
              {Object.entries(SPOTS).map(([id, s]) => (
                <button
                  key={id}
                  onClick={() => place(id)}
                  className={`${s.cls ?? ''} ${last !== null && s.wins(last) ? 'win' : ''}`}
                  style={{ gridColumn: `${s.at[0]} / span ${s.at[2]}`, gridRow: id === 'n0' ? '1 / span 3' : s.at[1] }}
                  aria-label={`${s.t}${id[0] === 'c' ? ` column ${id[1]}` : ''}${on[id] ? `, ${on[id]} chips` : ''}`}
                >
                  {s.t}
                  {on[id] ? <i className="stk">{short(on[id])}</i> : null}
                </button>
              ))}
            </div>
          </div>
          {out.node}
        </section>
        <aside className="dock">
          <div className="rack" role="group" aria-label="Chip value">
            {CHIPS.map((c, i) => <button key={c} aria-pressed={c === chip} className={`disc d${i} ${c === chip ? 'on' : ''}`} onClick={button(() => setChip(c))}>{short(c)}</button>)}
          </div>
          <div className="tools">
            <button className="ghost" disabled={busy || !total} onClick={button(() => setBets(bets.slice(0, -1)))}>Undo</button>
            <button className="ghost" disabled={busy || !total} onClick={button(() => total * 2 <= chips.get() ? setBets([...bets, ...bets]) : out.show(0, 'Not enough chips to double'))}>Double</button>
            <button className="ghost" disabled={busy || !total} onClick={button(() => setBets([]))}>Clear</button>
          </div>
          <div className="tot"><span>Total bet</span><b><Chip /> {fmt(total)}</b></div>
          <Cta onClick={go} disabled={busy || !total}>Spin</Cta>
        </aside>
      </main>
    </Shell>
  );
}
