import { useEffect, useRef, useState } from 'react';
import { rint } from '../rng';
import { sfx } from '../sound';
import { Bet, Cta, fmt, History, pay, Seg, Shell, stake, Stat, useOutcome } from '../ui';

export default function Dice() {
  const [bet, setBet] = useState(100);
  const [target, setTarget] = useState(50);
  const [side, setSide] = useState<'over' | 'under'>('over');
  const [roll, setRoll] = useState<{ v: number; won: boolean } | null>(null);
  const [face, setFace] = useState('50.00');
  const [busy, setBusy] = useState(false);
  const [hist, setHist] = useState<{ k: number; t: string; good: boolean }[]>([]);
  const out = useOutcome(1600);
  const timer = useRef(0);
  useEffect(() => () => clearInterval(timer.current), []);

  const chance = side === 'over' ? 100 - target : target;
  const m = Math.floor((99 / chance) * 100) / 100;

  const play = () => {
    if (busy || !stake(bet)) return;
    setBusy(true);
    setRoll(null);
    out.clear();
    const v = rint(10_000) / 100; // 0.00 to 99.99
    let n = 0;
    timer.current = window.setInterval(() => {
      if (++n < 11) {
        setFace((Math.random() * 100).toFixed(2));
        return sfx.tick(0.015);
      }
      clearInterval(timer.current);
      const won = side === 'over' ? v >= target : v < target;
      const win = won ? Math.round(bet * m) : 0;
      pay(win);
      setFace(v.toFixed(2));
      setRoll({ v, won });
      setHist((h) => [{ k: performance.now(), t: v.toFixed(2), good: won }, ...h].slice(0, 9));
      if (won) sfx.win();
      else sfx.lose();
      out.show(win, won ? `${m.toFixed(2)}×` : 'No win this time');
      setBusy(false);
    }, 45);
  };

  return (
    <Shell
      title="Dice"
      help={<ul><li>Slide the marker to choose your number, and bet that the roll lands over or under it.</li><li>A smaller chance pays a bigger multiplier.</li><li>Rolls run from 0.00 to 99.99.</li><li>Long-run return to player: 99%.</li></ul>}
    >
      <main className="game">
        <section className="stage violet col">
          <History items={hist} />
          <div className={`roll ${roll ? (roll.won ? 'won' : 'lost') : ''}`} aria-live="polite">{face}</div>
          <div className="dice">
            <div className="dice-track" style={{ '--t': `${target}%`, '--l': side === 'over' ? '#e11d2e' : '#22c55e', '--r': side === 'over' ? '#22c55e' : '#e11d2e' } as React.CSSProperties}>
              {roll && <i className={roll.won ? 'won' : ''} style={{ left: `${roll.v}%` }}>{roll.v.toFixed(2)}</i>}
              <input type="range" min={2} max={98} value={target} disabled={busy} aria-label="Target number" onChange={(e) => setTarget(Number(e.target.value))} />
            </div>
            <div className="ticks" aria-hidden="true"><span>0</span><span>25</span><span>50</span><span>75</span><span>100</span></div>
          </div>
          <div className="stats three"><Stat k={side === 'over' ? 'Roll over' : 'Roll under'} v={target} /><Stat k="Win chance" v={`${chance}%`} /><Stat k="Pays" v={`${m.toFixed(2)}×`} tone="good" /></div>
          {out.node}
        </section>
        <aside className="panel">
          <Bet value={bet} onChange={setBet} disabled={busy} />
          <Seg label="Roll" options={[{ v: 'under', t: 'Under' }, { v: 'over', t: 'Over' }] as const} value={side} onChange={setSide} disabled={busy} />
          <div className="grow" />
          <Cta onClick={play} disabled={busy} sub={`${fmt(bet)} chips`}>Roll</Cta>
        </aside>
      </main>
    </Shell>
  );
}
