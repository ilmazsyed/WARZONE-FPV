import { useEffect, useRef, useState } from 'react';
import { rint } from '../rng';
import { sfx } from '../sound';
import { Bet, Chip, Cta, fmt, pay, Seg, Shell, stake, useOutcome } from '../ui';

type Side = 'player' | 'tie' | 'banker';
interface Card { r: number; s: number }
const RANK = ['A', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K'];
const SUIT = ['♠', '♥', '♦', '♣'];
const PAYS: Record<Side, number> = { player: 2, tie: 9, banker: 1.95 };
const NAME: Record<Side, string> = { player: 'Player', tie: 'Tie', banker: 'Banker' };
const val = (c: Card) => (c.r >= 9 ? 0 : c.r + 1);
const score = (h: Card[]) => h.reduce((a, c) => a + val(c), 0) % 10;

/** Eight-deck shoe, reshuffled every hand. */
function dealer() {
  const used = new Set<number>();
  return (): Card => {
    let i = rint(416);
    while (used.has(i)) i = rint(416);
    used.add(i);
    return { r: i % 13, s: Math.floor(i / 13) % 4 };
  };
}
/** Punto banco: standard third-card rules. */
function deal() {
  const draw = dealer();
  const p = [draw(), draw()];
  const b = [draw(), draw()];
  if (score(p) < 8 && score(b) < 8) {
    const bs = score(b);
    if (score(p) <= 5) {
      const c = draw();
      p.push(c);
      const t = val(c);
      if (bs <= 2 || (bs === 3 && t !== 8) || (bs === 4 && t >= 2 && t <= 7) || (bs === 5 && t >= 4 && t <= 7) || (bs === 6 && (t === 6 || t === 7))) b.push(draw());
    } else if (bs <= 5) b.push(draw());
  }
  return { p, b };
}

const CardView = ({ c, up }: { c?: Card; up: boolean }) => (
  <div className={`card ${up ? 'up' : ''} ${c && (c.s === 1 || c.s === 2) ? 'redc' : ''}`}>
    <div className="back-f"><img src="/brand/calibrex-games-mark.svg" alt="" /></div>
    <div className="front-f">{c && <><b>{RANK[c.r]}<i>{SUIT[c.s]}</i></b><em>{SUIT[c.s]}</em></>}</div>
  </div>
);

export default function Baccarat() {
  const [bet, setBet] = useState(100);
  const [side, setSide] = useState<Side>('player');
  const [pair, setPair] = useState<'off' | 'player' | 'banker'>('off');
  const [hand, setHand] = useState<{ p: Card[]; b: Card[] } | null>(null);
  const [shown, setShown] = useState(0); // cards turned over: P B P B, then thirds
  const [busy, setBusy] = useState(false);
  const [won, setWon] = useState<Side | null>(null);
  const [road, setRoad] = useState<{ k: number; w: Side }[]>([]);
  const out = useOutcome(3000);
  const timer = useRef(0);
  useEffect(() => () => clearTimeout(timer.current), []);

  const extra = pair === 'off' ? 0 : Math.max(1, Math.round(bet / 4));
  const total = bet + extra;
  // The order each card is turned: player's third comes before the banker's.
  const order = hand ? [['p', 0], ['b', 0], ['p', 1], ['b', 1], ...(hand.p[2] ? [['p', 2]] : []), ...(hand.b[2] ? [['b', 2]] : [])] : [];
  const isUp = (h: 'p' | 'b', i: number) => order.findIndex(([a, n]) => a === h && n === i) < shown && !!hand;
  const visible = (h: 'p' | 'b') => (hand ? hand[h].filter((_, i) => isUp(h, i)) : []);

  const play = () => {
    if (busy || !stake(total)) return;
    const h = deal();
    const n = h.p.length + h.b.length;
    setHand(h);
    setShown(0);
    setWon(null);
    setBusy(true);
    out.clear();
    let i = 0;
    const next = () => {
      setShown(++i);
      sfx.card();
      if (i < n) return void (timer.current = window.setTimeout(next, i >= 4 ? 700 : 380));
      timer.current = window.setTimeout(() => {
        const ps = score(h.p);
        const bs = score(h.b);
        const w: Side = ps > bs ? 'player' : bs > ps ? 'banker' : 'tie';
        let back = side === w ? Math.round(bet * PAYS[w]) : w === 'tie' ? bet : 0;
        const pc = pair === 'player' ? h.p : h.b;
        const hit = pair !== 'off' && pc[0].r === pc[1].r;
        if (hit) back += extra * 12;
        pay(back);
        setWon(w);
        setRoad((r) => [{ k: performance.now(), w }, ...r].slice(0, 14));
        if (back > total) sfx.win();
        else if (!back) sfx.lose();
        const text = `${w === 'tie' ? 'Tie' : `${NAME[w]} wins`} ${Math.max(ps, bs)}–${Math.min(ps, bs)}${hit ? ' · Pair!' : ''}`;
        out.show(back, back && back === bet && w === 'tie' && side !== 'tie' ? `${text} · bet returned` : text);
        setBusy(false);
      }, 550);
    };
    timer.current = window.setTimeout(next, 250);
  };

  const Hand = ({ h, who }: { h: 'p' | 'b'; who: Side }) => (
    <div className={`hand ${won === who ? 'win' : ''}`}>
      <div className="hand-t"><span>{NAME[who]}</span><b>{visible(h).length ? score(visible(h)) : '–'}</b></div>
      <div className="cards">
        <CardView c={hand?.[h][0]} up={isUp(h, 0)} />
        <CardView c={hand?.[h][1]} up={isUp(h, 1)} />
        {hand?.[h][2] && shown >= 4 && <CardView c={hand[h][2]} up={isUp(h, 2)} />}
      </div>
    </div>
  );

  return (
    <Shell
      title="Baccarat"
      help={<ul><li>Bet on the hand you think will finish closer to 9: Player, Banker or a Tie.</li><li>Tens and face cards count 0, aces 1. Only the last digit of the total counts.</li><li>Third cards are drawn by the standard punto banco rules.</li><li>Player pays 1 to 1, Banker 0.95 to 1, Tie 8 to 1. On a tie, Player and Banker bets are returned. The pair side bet pays 11 to 1.</li></ul>}
    >
      <main className="game">
        <section className="stage felt col bac">
          <div className="road" aria-label="Recent winners">{road.length ? road.map((r) => <span key={r.k} className={r.w}>{r.w[0].toUpperCase()}</span>) : <em>Pick a side and deal</em>}</div>
          <div className="hands">{Hand({ h: 'p', who: 'player' })}{Hand({ h: 'b', who: 'banker' })}</div>
          <div className="spots" role="group" aria-label="Bet on">
            {(['player', 'tie', 'banker'] as Side[]).map((s) => (
              <button key={s} disabled={busy} aria-pressed={side === s} className={`${s} ${side === s ? 'on' : ''}`} onClick={() => (sfx.chip(), setSide(s))}>
                <b>{NAME[s]}</b><span>pays {s === 'tie' ? '8:1' : s === 'banker' ? '0.95:1' : '1:1'}</span>
                {side === s && <i><Chip size={18} /> {fmt(bet)}</i>}
              </button>
            ))}
          </div>
          {out.node}
        </section>
        <aside className="panel">
          <Bet value={bet} onChange={setBet} disabled={busy} />
          <Seg label="Pair side bet (+¼)" options={[{ v: 'off', t: 'Off' }, { v: 'player', t: 'Player' }, { v: 'banker', t: 'Banker' }] as const} value={pair} onChange={setPair} disabled={busy} />
          <div className="grow" />
          <Cta onClick={play} disabled={busy} sub={`${fmt(total)} chips`}>Deal</Cta>
        </aside>
      </main>
    </Shell>
  );
}
