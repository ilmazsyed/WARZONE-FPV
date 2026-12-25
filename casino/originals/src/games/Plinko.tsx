import { useEffect, useRef, useState } from 'react';
import { rnd } from '../rng';
import { sfx } from '../sound';
import { Bet, Cta, fmt, History, pay, Seg, Shell, stake, useOutcome } from '../ui';

type Risk = 'Low' | 'Medium' | 'High';
type Rows = 8 | 12 | 16;
const PAYS: Record<Rows, Record<Risk, number[]>> = {
  8: { Low: [5.6, 2.1, 1.1, 1, 0.5, 1, 1.1, 2.1, 5.6], Medium: [13, 3, 1.3, 0.7, 0.4, 0.7, 1.3, 3, 13], High: [29, 4, 1.5, 0.3, 0.2, 0.3, 1.5, 4, 29] },
  12: {
    Low: [10, 3, 1.6, 1.4, 1.1, 1, 0.5, 1, 1.1, 1.4, 1.6, 3, 10],
    Medium: [33, 11, 4, 2, 1.1, 0.6, 0.3, 0.6, 1.1, 2, 4, 11, 33],
    High: [170, 24, 8.1, 2, 0.7, 0.2, 0.2, 0.2, 0.7, 2, 8.1, 24, 170],
  },
  16: {
    Low: [16, 9, 2, 1.4, 1.4, 1.2, 1.1, 1, 0.5, 1, 1.1, 1.2, 1.4, 1.4, 2, 9, 16],
    Medium: [110, 41, 10, 5, 3, 1.5, 1, 0.5, 0.3, 0.5, 1, 1.5, 3, 5, 10, 41, 110],
    High: [1000, 130, 26, 9, 4, 2, 0.2, 0.2, 0.2, 0.2, 0.2, 2, 4, 9, 26, 130, 1000],
  },
};
const HOP = 125; // ms between rows
interface Ball { path: number[]; t0: number; bet: number; pays: number[]; seen: number }

export default function Plinko() {
  const [bet, setBet] = useState(100);
  const [risk, setRisk] = useState<Risk>('Medium');
  const [rows, setRows] = useState<Rows>(12);
  const [inPlay, setInPlay] = useState(0);
  const [hist, setHist] = useState<{ k: number; t: string; good: boolean }[]>([]);
  const out = useOutcome(1500);
  const canvas = useRef<HTMLCanvasElement>(null);
  const balls = useRef<Ball[]>([]);
  const pegs = useRef(new Map<string, number>());
  const slots = useRef(new Map<number, number>());

  const drop = () => {
    if (balls.current.length >= 20 || !stake(bet)) return;
    balls.current.push({ path: Array.from({ length: rows }, () => (rnd() < 0.5 ? 0 : 1)), t0: performance.now(), bet, pays: PAYS[rows][risk], seen: -1 });
    setInPlay(balls.current.length);
  };
  const land = (b: Ball, now: number) => {
    const slot = b.path.reduce((a, v) => a + v, 0);
    const m = b.pays[slot];
    const win = Math.round(b.bet * m);
    pay(win);
    slots.current.set(slot, now);
    if (m >= 1.5) sfx.win();
    else sfx.gem(1);
    if (m >= 3) out.show(win, `${m}×`);
    setHist((h) => [{ k: now + Math.random(), t: `${m}×`, good: m >= 1 }, ...h].slice(0, 9));
  };

  const frame = useRef<(now: number) => void>(() => {});
  frame.current = (now) => {
    const c = canvas.current;
    if (!c) return;
    const dpr = Math.min(2, devicePixelRatio || 1);
    const w = c.clientWidth;
    const h = c.clientHeight;
    if (c.width !== Math.round(w * dpr) || c.height !== Math.round(h * dpr)) {
      c.width = Math.round(w * dpr);
      c.height = Math.round(h * dpr);
    }
    const g = c.getContext('2d')!;
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
    g.clearRect(0, 0, w, h);
    const slotH = Math.min(34, Math.max(22, h * 0.075));
    const top = Math.max(26, h * 0.08);
    const dy = (h - top - slotH - 14) / rows;
    const dx = Math.min((w - 20) / (rows + 1), dy * 1.7);
    const cx = w / 2;
    const px = (r: number, i: number) => cx + (i - (r + 2) / 2) * dx;
    const py = (r: number) => top + r * dy;
    const R = Math.max(2.2, Math.min(5, dy * 0.13));

    for (let r = 0; r < rows; r++)
      for (let i = 0; i <= r + 2; i++) {
        const lit = Math.max(0, 1 - (now - (pegs.current.get(`${r}-${i}`) ?? -1e9)) / 320);
        if (lit > 0) {
          g.fillStyle = `rgba(255,190,70,${lit * 0.35})`;
          g.beginPath();
          g.arc(px(r, i), py(r), R * (2 + lit * 2), 0, 7);
          g.fill();
        }
        g.fillStyle = lit > 0 ? '#ffd98a' : '#d9d3ea';
        g.beginPath();
        g.arc(px(r, i), py(r), R, 0, 7);
        g.fill();
      }

    const pays = PAYS[rows][risk];
    const yS = py(rows) - dy * 0.12;
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    pays.forEach((m, i) => {
      const x = cx + (i - rows / 2) * dx;
      const far = Math.abs(i - rows / 2) / (rows / 2);
      const pop = Math.max(0, 1 - (now - (slots.current.get(i) ?? -1e9)) / 420);
      const bw = dx - Math.max(2, dx * 0.08);
      const y = yS + pop * 6;
      g.fillStyle = `hsl(${46 - far * 52 + (far > 0.88 ? 0 : 0)} 92% ${54 - far * 6 + pop * 14}%)`;
      g.beginPath();
      g.roundRect(x - bw / 2, y, bw, slotH, 6);
      g.fill();
      g.fillStyle = far > 0.6 ? '#fff' : '#2a1303';
      g.font = `800 ${Math.max(8, Math.min(14, dx * (m >= 100 ? 0.36 : 0.4)))}px Manrope, system-ui, sans-serif`;
      g.fillText(m >= 100 ? String(m) : `${m}×`, x, y + slotH / 2 + 0.5);
    });

    const before = balls.current.length;
    balls.current = balls.current.filter((b) => {
      const t = (now - b.t0) / HOP;
      const r = Math.floor(t); // row the ball last touched; row -1 is the drop
      if (r > rows) {
        land(b, now);
        return false;
      }
      const at = (row: number) => cx + (b.path.slice(0, row).reduce((a, v) => a + v, 0) - row / 2) * dx;
      const f = t - r;
      let x: number;
      let y: number;
      if (r === 0) {
        x = cx;
        y = top - dy * 1.1 + f * f * (dy * 1.1 - R * 2);
      } else {
        const row = r - 1;
        if (b.seen !== row && row < rows) {
          b.seen = row;
          pegs.current.set(`${row}-${b.path.slice(0, row).reduce((a, v) => a + v, 0) + 1}`, now);
          sfx.tick(0.012);
        }
        x = at(row) + (at(Math.min(rows, row + 1)) - at(row)) * f;
        const y0 = py(row) - R * 2;
        y = y0 + dy * (1.9 * f * f - 0.9 * f);
      }
      const br = Math.max(4, Math.min(9, dy * 0.26));
      const gr = g.createRadialGradient(x - br * 0.35, y - br * 0.4, br * 0.1, x, y, br);
      gr.addColorStop(0, '#fff');
      gr.addColorStop(0.35, '#ff6b78');
      gr.addColorStop(1, '#c1121f');
      g.shadowColor = 'rgba(255,60,80,.9)';
      g.shadowBlur = 14;
      g.fillStyle = gr;
      g.beginPath();
      g.arc(x, y, br, 0, 7);
      g.fill();
      g.shadowBlur = 0;
      return true;
    });
    if (balls.current.length !== before) setInPlay(balls.current.length);
  };
  useEffect(() => {
    let id = 0;
    const loop = (t: number) => {
      frame.current(t);
      id = requestAnimationFrame(loop);
    };
    id = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(id);
  }, []);

  return (
    <Shell
      title="Plinko"
      help={<ul><li>Drop a ball. It bounces left or right off every peg and lands in a pocket.</li><li>Your bet is multiplied by the number on the pocket. The edges pay the most.</li><li>Drop as many balls as you like, one after another.</li><li>Long-run return to player: about 99%.</li></ul>}
    >
      <main className="game">
        <section className="stage violet">
          <canvas ref={canvas} aria-hidden="true" />
          <History items={hist} />
          {out.node}
        </section>
        <aside className="panel">
          <Bet value={bet} onChange={setBet} />
          <Seg label="Risk" options={['Low', 'Medium', 'High'] as const} value={risk} onChange={setRisk} disabled={inPlay > 0} />
          <Seg label="Rows" options={[8, 12, 16] as const} value={rows} onChange={setRows} disabled={inPlay > 0} />
          <div className="grow" />
          <Cta onClick={drop} disabled={inPlay >= 20} sub={`${fmt(bet)} chips`}>Drop ball</Cta>
        </aside>
      </main>
    </Shell>
  );
}
