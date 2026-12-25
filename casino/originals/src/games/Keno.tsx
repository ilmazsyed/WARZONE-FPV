import { useEffect, useRef, useState } from 'react';
import { shuffled } from '../rng';
import { sfx } from '../sound';
import { Bet, Cta, fmt, pay, Seg, Shell, stake, useOutcome } from '../ui';

type Risk = 'Low' | 'Medium' | 'High';
/** PAYS[risk][numbers picked][hits]; every row returns about 99%. */
const PAYS: Record<Risk, number[][]> = {
  Low: [[], [0.7, 1.85], [0, 2, 3.8], [0, 1.1, 1.38, 26], [0, 0, 2.2, 7.9, 90], [0, 0, 1.5, 4.2, 13, 300], [0, 0, 1.1, 2, 6.2, 100, 700], [0, 0, 1.1, 1.6, 3.5, 15, 225, 700], [0, 0, 1.1, 1.5, 2, 5.5, 39, 100, 800], [0, 0, 1.1, 1.3, 1.7, 2.5, 7.5, 50, 250, 1000], [0, 0, 1.1, 1.2, 1.3, 1.8, 3.5, 13, 50, 250, 1000]],
  Medium: [[], [0.4, 2.75], [0, 1.8, 5.1], [0, 0, 2.8, 50], [0, 0, 1.7, 10, 100], [0, 0, 1.4, 4, 14, 390], [0, 0, 0, 3, 9, 180, 710], [0, 0, 0, 2, 7, 30, 400, 800], [0, 0, 0, 2, 4, 11, 67, 400, 900], [0, 0, 0, 2, 2.5, 5, 15, 100, 500, 1000], [0, 0, 0, 1.6, 2, 4, 7, 26, 100, 500, 1000]],
  High: [[], [0, 3.96], [0, 0, 17.1], [0, 0, 0, 81.5], [0, 0, 0, 10, 259], [0, 0, 0, 4.5, 48, 450], [0, 0, 0, 0, 11, 350, 710], [0, 0, 0, 0, 7, 90, 400, 800], [0, 0, 0, 0, 5, 20, 270, 600, 900], [0, 0, 0, 0, 4, 11, 56, 500, 800, 1000], [0, 0, 0, 0, 3.5, 8, 13, 63, 500, 800, 1000]],
};

export default function Keno() {
  const [bet, setBet] = useState(100);
  const [risk, setRisk] = useState<Risk>('Medium');
  const [picks, setPicks] = useState<number[]>([]);
  const [drawn, setDrawn] = useState<number[]>([]);
  const [busy, setBusy] = useState(false);
  const out = useOutcome();
  const timer = useRef(0);
  useEffect(() => () => clearInterval(timer.current), []);
  const table = PAYS[risk][picks.length] ?? [];
  const hits = picks.filter((n) => drawn.includes(n)).length;

  const toggle = (n: number) => {
    if (busy) return;
    sfx.click();
    setDrawn([]);
    setPicks((p) => (p.includes(n) ? p.filter((x) => x !== n) : p.length < 10 ? [...p, n] : p));
  };
  const play = () => {
    if (busy || !picks.length || !stake(bet)) return;
    setBusy(true);
    setDrawn([]);
    out.clear();
    const balls = shuffled(40, 1).slice(0, 10);
    let i = 0;
    let got = 0;
    timer.current = window.setInterval(() => {
      const n = balls[i++];
      setDrawn(balls.slice(0, i));
      if (picks.includes(n)) sfx.gem(++got * 2);
      else sfx.tick();
      if (i < 10) return;
      clearInterval(timer.current);
      const m = table[got] ?? 0;
      const win = Math.round(bet * m);
      pay(win);
      window.setTimeout(() => (m >= 1 ? sfx.win() : sfx.lose()), 150);
      out.show(win, `${got} hit${got === 1 ? '' : 's'}${m ? ` · ${m}×` : ''}`);
      setBusy(false);
    }, 170);
  };

  return (
    <Shell
      title="Keno"
      help={<ul><li>Pick 1 to 10 numbers, or let Quick pick choose for you.</li><li>Ten balls are drawn from 40. The more of your numbers come up, the more you win.</li><li>The row under the board shows what each number of hits pays.</li><li>Long-run return to player: about 99%.</li></ul>}
    >
      <main className="game">
        <section className="stage violet col">
          <div className="keno-w"><div className="keno">
            {Array.from({ length: 40 }, (_, i) => i + 1).map((n) => {
              const p = picks.includes(n);
              const d = drawn.includes(n);
              return <button key={n} aria-pressed={p} onClick={() => toggle(n)} className={`${p ? 'pick' : ''} ${d ? 'drawn' : ''}`}>{n}</button>;
            })}
          </div></div>
          <ol className="pays" aria-label="Payouts">
            {table.length ? table.map((m, h) => <li key={h} className={drawn.length > 0 && h === hits ? 'on' : ''}><span>{h}</span><b>{m}×</b></li>) : <li className="msg">Pick up to 10 numbers</li>}
          </ol>
          {out.node}
        </section>
        <aside className="panel">
          <Bet value={bet} onChange={setBet} disabled={busy} />
          <Seg label="Risk" options={['Low', 'Medium', 'High'] as const} value={risk} onChange={setRisk} disabled={busy} />
          <div className="row two">
            <button className="ghost" disabled={busy} onClick={() => (sfx.click(), setDrawn([]), setPicks(shuffled(40, 1).slice(0, 8)))}>Quick pick</button>
            <button className="ghost" disabled={busy || !picks.length} onClick={() => (sfx.click(), setDrawn([]), setPicks([]))}>Clear</button>
          </div>
          <div className="grow" />
          <Cta onClick={play} disabled={busy || !picks.length} sub={picks.length ? `${fmt(bet)} chips` : undefined}>{picks.length ? 'Draw' : 'Pick numbers'}</Cta>
        </aside>
      </main>
    </Shell>
  );
}
