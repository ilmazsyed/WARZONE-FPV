import { useEffect, useRef, useState } from 'react';
import { rnd } from '../rng';
import { sfx } from '../sound';
import { Bet, Cta, fmt, pay, Seg, Shell, stake, useOutcome } from '../ui';

type Side = 'heads' | 'tails';
const mult = (s: number) => (s ? Math.round(0.99 * 2 ** s * 100) / 100 : 1);
const MAX = 10;

const Face = ({ side }: { side: Side }) => (
  <svg viewBox="0 0 200 200" className={side} aria-hidden="true">
    <defs>
      <radialGradient id={`m-${side}`} cx=".35" cy=".28" r=".9">
        {side === 'heads' ? (<><stop offset="0" stopColor="#fff2c4" /><stop offset=".45" stopColor="#f2b73c" /><stop offset="1" stopColor="#8f5a0c" /></>) : (<><stop offset="0" stopColor="#fff" /><stop offset=".45" stopColor="#b9bfcf" /><stop offset="1" stopColor="#525a70" /></>)}
      </radialGradient>
    </defs>
    <circle cx="100" cy="100" r="98" fill={side === 'heads' ? '#b57a1c' : '#7b8297'} />
    <circle cx="100" cy="100" r="96" fill="none" stroke={side === 'heads' ? '#f7d27a' : '#e4e8f2'} strokeWidth="5" strokeDasharray="3 4" />
    <circle cx="100" cy="100" r="86" fill={`url(#m-${side})`} stroke={side === 'heads' ? '#8f5a0c' : '#525a70'} strokeWidth="3" />
    {side === 'heads' ? (
      <path d="M8.3 11.2Q0.0 0.0 13.9 0.0L58.5 0.0Q62.0 0.0 64.1 2.8L132.9 95.8Q136.0 100.0 132.9 104.2L64.1 197.2Q62.0 200.0 58.5 200.0L13.9 200.0Q0.0 200.0 8.3 188.8L70.9 104.2Q74.0 100.0 70.9 95.8ZM136.2 2.4Q138.0 0.0 141.0 0.0L188.1 0.0Q200.0 0.0 192.9 9.6L145.3 73.9Q140.5 80.4 135.7 73.9L112.1 42.1Q109.5 38.5 112.1 34.9ZM112.1 165.1Q109.5 161.5 112.1 157.9L135.7 126.1Q140.5 119.6 145.3 126.1L192.9 190.4Q200.0 200.0 188.1 200.0L141.0 200.0Q138.0 200.0 136.2 197.6Z" transform="translate(54 54) scale(.46)" fill="#7a4708" />
    ) : (
      <path d="M100 38l16 41 44 3-34 28 11 43-37-24-37 24 11-43-34-28 44-3z" fill="none" stroke="#434a5e" strokeWidth="9" strokeLinejoin="round" />
    )}
  </svg>
);

export default function Coinflip() {
  const [bet, setBet] = useState(100);
  const [pick, setPick] = useState<Side>('heads');
  const [streak, setStreak] = useState(0);
  const [turn, setTurn] = useState(0); // half turns so far; even shows heads
  const [busy, setBusy] = useState(false);
  const out = useOutcome();
  const timer = useRef(0);
  useEffect(() => () => clearTimeout(timer.current), []);

  const cash = (s: number) => {
    const win = Math.round(bet * mult(s));
    pay(win);
    sfx.win();
    out.show(win, `${s} in a row · ${mult(s)}×`);
    setStreak(0);
  };
  const flip = () => {
    if (busy || (streak === 0 && !stake(bet))) return;
    if (streak) sfx.bet();
    out.clear();
    setBusy(true);
    const side: Side = rnd() < 0.5 ? 'heads' : 'tails';
    const next = turn + 10;
    setTurn(next + ((next % 2 === 0) === (side === 'heads') ? 0 : 1));
    timer.current = window.setTimeout(() => {
      setBusy(false);
      if (side !== pick) {
        sfx.lose();
        out.show(0, `${side === 'heads' ? 'Heads' : 'Tails'}. No win this time`);
        return setStreak(0);
      }
      const s = streak + 1;
      if (s >= MAX) return cash(s);
      sfx.gem(s * 2);
      setStreak(s);
    }, 1150);
  };

  return (
    <Shell
      title="Coin Flip"
      help={<ul><li>Call heads or tails and flip.</li><li>Guess right and you can cash out, or flip again to double up.</li><li>One wrong call and the bet is lost. Ten in a row pays {mult(MAX)}×.</li><li>Long-run return to player: 99% on a single flip.</li></ul>}
    >
      <main className="game">
        <section className="stage violet split">
          <ol className="ladder" aria-label="Streak">
            {Array.from({ length: 6 }, (_, i) => Math.max(1, streak - 1) + i).filter((n) => n <= MAX).map((n) => <li key={n} className={n === streak ? 'on' : n === streak + 1 ? 'next' : ''}><span>{n} right</span><b>{mult(n)}×</b></li>)}
          </ol>
          <div className="coin-w">
            <div className={`coin ${busy ? 'up' : ''}`}><div style={{ transform: `rotateX(${turn * 180}deg)` }}><Face side="heads" /><Face side="tails" /></div></div>
            <div className="coin-s" />
          </div>
          {out.node}
        </section>
        <aside className="panel">
          <Bet value={bet} onChange={setBet} disabled={busy || streak > 0} />
          <Seg label="Call" options={[{ v: 'heads', t: 'Heads' }, { v: 'tails', t: 'Tails' }] as const} value={pick} onChange={setPick} disabled={busy} />
          <div className="grow" />
          {streak > 0 && !busy && <button className="cta-lite" onClick={() => cash(streak)}>Cash out {fmt(bet * mult(streak))}</button>}
          <Cta onClick={flip} disabled={busy} sub={streak ? `for ${mult(streak + 1)}×` : `${fmt(bet)} chips`}>{streak ? 'Flip again' : 'Flip'}</Cta>
        </aside>
      </main>
    </Shell>
  );
}
