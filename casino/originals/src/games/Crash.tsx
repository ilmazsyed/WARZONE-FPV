import { useEffect, useRef, useState } from 'react';
import { rnd } from '../rng';
import { sfx } from '../sound';
import { Bet, Cta, fmt, History, pay, Shell, stake, useOutcome } from '../ui';

const EDGE = 0.01;
const GROWTH = 0.14; // multiplier = e^(GROWTH * seconds)
const crashPoint = () => {
  const r = rnd();
  return r < EDGE ? 1 : Math.min(10_000, Math.max(1, Math.floor(((1 - EDGE) / (1 - r)) * 100) / 100));
};

type Phase = 'idle' | 'flying' | 'crashed';
interface Flight { t0: number; end: number; bet: number; target: number | null; cashed: number | null }
interface Bit { x: number; y: number; vx: number; vy: number; r: number; hot: boolean }

const STARS = Array.from({ length: 90 }, (_, i) => ({ x: ((i * 7919) % 997) / 997, y: ((i * 6131) % 991) / 991, s: 0.4 + ((i * 31) % 10) / 9 }));

export default function Crash() {
  const [bet, setBet] = useState(100);
  const [auto, setAuto] = useState(false);
  const [autoAt, setAutoAt] = useState('2.00');
  const [phase, setPhase] = useState<Phase>('idle');
  const [mult, setMult] = useState(1);
  const [cashed, setCashed] = useState<number | null>(null);
  const [hist, setHist] = useState<{ k: number; t: string; good: boolean }[]>([]);
  const out = useOutcome();
  const canvas = useRef<HTMLCanvasElement>(null);
  const flight = useRef<Flight | null>(null);
  const crash = useRef<{ at: number; m: number; secs: number; bits: Bit[] } | null>(null);

  const cashOut = (at?: number) => {
    const f = flight.current;
    if (!f || f.cashed !== null) return;
    const now = Math.exp((GROWTH * (performance.now() - f.t0)) / 1000);
    const m = Math.floor(Math.min(at ?? now, f.end) * 100) / 100;
    if (now >= f.end && at === undefined) return; // too late: the jet is already down
    f.cashed = m;
    const win = Math.round(f.bet * m);
    pay(win);
    setCashed(m);
    sfx.win();
    out.show(win, `Cashed out at ${m.toFixed(2)}×`);
  };

  const launch = () => {
    if (flight.current || !stake(bet)) return;
    const target = auto ? Math.max(1.01, Number(autoAt) || 2) : null;
    flight.current = { t0: performance.now(), end: crashPoint(), bet, target, cashed: null };
    crash.current = null;
    out.clear();
    setCashed(null);
    setMult(1);
    setPhase('flying');
  };

  const step = useRef<(now: number) => void>(() => {});
  step.current = (now) => {
    const f = flight.current;
    if (f) {
      const secs = (now - f.t0) / 1000;
      const m = Math.exp(GROWTH * Math.max(0, secs));
      if (f.target !== null && f.cashed === null && m >= f.target && f.target <= f.end) cashOut(f.target);
      if (m >= f.end) {
        flight.current = null;
        const bits = Array.from({ length: 46 }, (_, i) => {
          const a = Math.random() * Math.PI * 2;
          const v = 30 + Math.random() * 190;
          return { x: 0, y: 0, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 40, r: 1.5 + Math.random() * 5, hot: i % 3 !== 0 };
        });
        crash.current = { at: now, m: f.end, secs: Math.log(Math.max(1, f.end)) / GROWTH, bits };
        setMult(f.end);
        setPhase('crashed');
        setHist((h) => [{ k: now, t: `${f.end.toFixed(2)}×`, good: f.end >= 2 }, ...h].slice(0, 9));
        sfx.boom();
        if (f.cashed === null) out.show(0, `Jet down at ${f.end.toFixed(2)}×`);
      } else setMult(m);
    }
    draw(canvas.current, now, f && flight.current ? { secs: (now - f.t0) / 1000, cashed: f.cashed !== null } : null, crash.current);
  };
  useEffect(() => {
    let id = 0;
    const loop = (now: number) => {
      step.current(now);
      id = requestAnimationFrame(loop);
    };
    id = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(id);
  }, []);

  const flying = phase === 'flying';
  const riding = flying && cashed === null;
  return (
    <Shell
      title="Sky Rush"
      help={<ul><li>Place a bet and launch. The multiplier climbs while the jet flies.</li><li>Cash out before the jet goes down to win your bet × the multiplier.</li><li>Set an automatic cash-out to bail at a fixed multiplier.</li><li>Long-run return to player: 99%.</li></ul>}
    >
      <main className="game">
        <section className="stage sky">
          <canvas ref={canvas} aria-hidden="true" />
          <History items={hist} />
          <div className={`mult ${phase} ${cashed !== null ? 'safe' : ''}`} aria-live="off">
            {mult.toFixed(2)}<i>×</i>
          </div>
          {out.node}
        </section>
        <aside className="panel">
          <Bet value={bet} onChange={setBet} disabled={flying} />
          <div className="fld">
            <span className="lab">Auto cash-out</span>
            <div className="row">
              <button className={`switch ${auto ? 'on' : ''}`} role="switch" aria-checked={auto} aria-label="Auto cash-out" disabled={flying} onClick={() => (sfx.click(), setAuto(!auto))}><i /></button>
              <span className={`num ${auto ? '' : 'off'}`}>
                <input inputMode="decimal" aria-label="Cash out at" value={autoAt} disabled={flying || !auto} onChange={(e) => setAutoAt(e.target.value.replace(/[^\d.]/g, ''))} onBlur={() => setAutoAt(Math.max(1.01, Number(autoAt) || 2).toFixed(2))} />×
              </span>
            </div>
          </div>
          <div className="grow" />
          {riding ? (
            <Cta tone="green" onClick={() => cashOut()} sub={<>{fmt(bet * mult)} chips</>}>Cash out</Cta>
          ) : (
            <Cta onClick={launch} disabled={flying} sub={flying ? 'Banked. Watch it fly' : `${fmt(bet)} chips`}>{flying ? `${cashed?.toFixed(2)}×` : 'Launch'}</Cta>
          )}
        </aside>
      </main>
    </Shell>
  );
}

function draw(c: HTMLCanvasElement | null, now: number, fly: { secs: number; cashed: boolean } | null, down: { at: number; m: number; secs: number; bits: Bit[] } | null) {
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
  const sky = g.createLinearGradient(0, 0, 0, h);
  sky.addColorStop(0, '#0b0620');
  sky.addColorStop(0.55, '#3a0f3f');
  sky.addColorStop(0.86, '#a31d33');
  sky.addColorStop(1, '#f07a35');
  g.fillStyle = sky;
  g.fillRect(0, 0, w, h);

  const secs = fly?.secs ?? down?.secs ?? 0;
  const drift = (fly ? secs : down ? secs : now / 9000) * 0.05;
  for (const s of STARS) {
    const x = (((s.x - drift * s.s) % 1) + 1) % 1;
    g.globalAlpha = (1 - s.y) * 0.9;
    g.fillStyle = '#fff';
    g.fillRect(x * w, s.y * h * 0.75, s.s * 1.4, s.s * 1.4);
  }
  g.globalAlpha = 1;
  // Two mountain ranges, the near one sliding faster.
  const range = (base: number, amp: number, speed: number, fill: string) => {
    g.beginPath();
    g.moveTo(0, h);
    for (let x = 0; x <= w + 8; x += 8) {
      const u = x / 150 + drift * speed;
      g.lineTo(x, h - base * h - amp * h * (0.55 * Math.abs(Math.sin(u)) + 0.3 * Math.abs(Math.sin(u * 2.3 + 1)) + 0.15 * Math.sin(u * 5.1)));
    }
    g.lineTo(w, h);
    g.fillStyle = fill;
    g.fill();
  };
  range(0.05, 0.2, 9, '#4c1335');
  range(0.0, 0.14, 22, '#17081c');

  if (!fly && !down) return jet(g, w * 0.16, h * 0.72, -0.16, Math.min(w, h * 2) * 0.05, now, false);

  // Flight path: eases to the upper right, then holds there while the sky slides past.
  const k = 1 - Math.exp(-Math.max(0, secs) / 4.2);
  const x0 = w * 0.08;
  const y0 = h * 0.82;
  const x1 = x0 + k * w * 0.72;
  const y1 = y0 - Math.pow(k, 1.35) * h * 0.58;
  const cx = x0 + (x1 - x0) * 0.62;
  const cy = y0;
  const tone = down ? '255,82,92' : fly?.cashed ? '74,222,128' : '255,214,120';
  const trail = g.createLinearGradient(x0, 0, x1, 0);
  trail.addColorStop(0, `rgba(${tone},0)`);
  trail.addColorStop(1, `rgba(${tone},1)`);
  g.beginPath();
  g.moveTo(x0, y0);
  g.quadraticCurveTo(cx, cy, x1, y1);
  g.lineTo(x1, h);
  g.lineTo(x0, h);
  const under = g.createLinearGradient(0, y1, 0, h);
  under.addColorStop(0, `rgba(${tone},.22)`);
  under.addColorStop(1, `rgba(${tone},0)`);
  g.fillStyle = under;
  g.fill();
  g.beginPath();
  g.moveTo(x0, y0);
  g.quadraticCurveTo(cx, cy, x1, y1);
  g.strokeStyle = trail;
  g.lineWidth = 4;
  g.lineCap = 'round';
  g.shadowColor = `rgba(${tone},.9)`;
  g.shadowBlur = 16;
  g.stroke();
  g.shadowBlur = 0;

  if (down) {
    const t = (now - down.at) / 1000;
    if (t < 1.6) {
      const flash = Math.max(0, 1 - t * 2.2);
      const r = 30 + t * 130;
      const glow = g.createRadialGradient(x1, y1, 0, x1, y1, r);
      glow.addColorStop(0, `rgba(255,240,190,${flash})`);
      glow.addColorStop(0.4, `rgba(255,120,40,${flash * 0.8})`);
      glow.addColorStop(1, 'rgba(255,60,40,0)');
      g.fillStyle = glow;
      g.fillRect(x1 - r, y1 - r, r * 2, r * 2);
      for (const b of down.bits) {
        g.globalAlpha = Math.max(0, 1 - t / 1.6);
        g.fillStyle = b.hot ? '#ffb347' : '#3a2630';
        g.beginPath();
        g.arc(x1 + b.vx * t, y1 + b.vy * t + 110 * t * t, b.r * (1 + t * 0.5), 0, 7);
        g.fill();
      }
      g.globalAlpha = 1;
    }
    return;
  }
  jet(g, x1, y1 + Math.sin(now / 260) * 2, Math.atan2(y1 - cy, x1 - cx) * 0.75, Math.min(w, h * 2) * 0.05, now, !!fly?.cashed);
}

/** Side view of a delta-wing fighter, nose to the right. `s` is half its length. */
function jet(g: CanvasRenderingContext2D, x: number, y: number, a: number, s: number, now: number, safe: boolean) {
  g.save();
  g.translate(x, y);
  g.rotate(a);
  g.scale(s, s);
  const f = 0.9 + Math.sin(now / 28) * 0.25;
  const fl = g.createLinearGradient(-0.95, 0, -0.95 - f, 0);
  fl.addColorStop(0, '#fff6cf');
  fl.addColorStop(0.35, '#ffae3d');
  fl.addColorStop(1, 'rgba(255,70,40,0)');
  g.fillStyle = fl;
  g.beginPath();
  g.moveTo(-0.92, -0.1);
  g.quadraticCurveTo(-1.2, -0.13, -0.95 - f, 0);
  g.quadraticCurveTo(-1.2, 0.13, -0.92, 0.1);
  g.fill();
  const body = g.createLinearGradient(0, -0.25, 0, 0.22);
  body.addColorStop(0, safe ? '#d9ffe6' : '#eef1f7');
  body.addColorStop(1, safe ? '#3d8d5b' : '#6a7286');
  g.fillStyle = body;
  g.beginPath(); // tail fin
  g.moveTo(-0.9, -0.08);
  g.lineTo(-1.02, -0.56);
  g.lineTo(-0.78, -0.56);
  g.lineTo(-0.36, -0.1);
  g.fill();
  g.beginPath(); // fuselage
  g.moveTo(1.15, 0.02);
  g.quadraticCurveTo(0.75, -0.16, 0.2, -0.17);
  g.lineTo(-0.92, -0.12);
  g.lineTo(-0.94, 0.12);
  g.lineTo(0.1, 0.16);
  g.quadraticCurveTo(0.8, 0.13, 1.15, 0.02);
  g.fill();
  g.fillStyle = '#1b2340'; // canopy
  g.beginPath();
  g.moveTo(0.62, -0.11);
  g.quadraticCurveTo(0.42, -0.29, 0.1, -0.17);
  g.fill();
  g.fillStyle = safe ? '#2c6f45' : '#454c60'; // near wing
  g.beginPath();
  g.moveTo(0.28, 0.05);
  g.lineTo(-0.78, 0.36);
  g.lineTo(-0.84, 0.28);
  g.lineTo(-0.62, 0.04);
  g.fill();
  g.fillStyle = '#e11d2e';
  g.fillRect(-0.98, -0.5, 0.2, 0.09);
  g.restore();
}
