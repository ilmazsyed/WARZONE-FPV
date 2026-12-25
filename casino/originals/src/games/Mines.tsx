import { useState } from 'react';
import { shuffled } from '../rng';
import { sfx } from '../sound';
import { Bet, Cta, fmt, pay, Seg, Shell, stake, Stat, useOutcome } from '../ui';

const mult = (mines: number, gems: number) => {
  let p = 1;
  for (let i = 0; i < gems; i++) p *= (25 - mines - i) / (25 - i);
  return gems === 0 ? 1 : Math.floor((0.99 / p) * 100) / 100;
};

const Gem = () => (
  <svg viewBox="0 0 64 64" aria-hidden="true">
    <path d="M18 12h28l12 15H6z" fill="#8ff5ff" />
    <path d="M6 27h20l6 29z" fill="#2bb9e8" />
    <path d="M58 27H38l-6 29z" fill="#1576b8" />
    <path d="M26 27h12l-6 29z" fill="#58dcf7" />
    <path d="M18 12l8 15 6-15zM46 12l-8 15-6-15z" fill="#fff" opacity=".45" />
  </svg>
);
const Mine = () => (
  <svg viewBox="0 0 64 64" aria-hidden="true">
    <g stroke="#c9ccd6" strokeWidth="5" strokeLinecap="round"><path d="M32 6v52M6 32h52M14 14l36 36M50 14L14 50" /></g>
    <circle cx="32" cy="32" r="18" fill="#22242f" stroke="#5d6274" strokeWidth="2" />
    <circle cx="26" cy="25" r="5" fill="#8a90a5" />
    <circle cx="32" cy="33" r="5.500" fill="#ff3346" />
  </svg>
);

export default function Mines() {
  const [bet, setBet] = useState(100);
  const [mines, setMines] = useState(3);
  const [field, setField] = useState<Set<number>>(new Set());
  const [open, setOpen] = useState<number[]>([]);
  const [state, setState] = useState<'idle' | 'live' | 'lost' | 'won'>('idle');
  const out = useOutcome();
  const live = state === 'live';
  const gems = open.filter((i) => !field.has(i)).length;
  const now = mult(mines, gems);

  const start = () => {
    if (!stake(bet)) return;
    setField(new Set(shuffled(25).slice(0, mines)));
    setOpen([]);
    out.clear();
    setState('live');
  };
  const finish = (m: number) => {
    const win = Math.round(bet * m);
    pay(win);
    sfx.win();
    out.show(win, `Cashed out at ${m.toFixed(2)}×`);
    setState('won');
  };
  const pick = (i: number) => {
    if (!live || open.includes(i)) return;
    setOpen([...open, i]);
    if (field.has(i)) {
      sfx.boom();
      out.show(0, 'You hit a mine');
      return setState('lost');
    }
    sfx.gem(gems + 1);
    if (gems + 1 === 25 - mines) finish(mult(mines, gems + 1));
  };
  const steps = Array.from({ length: Math.min(6, 25 - mines - Math.max(0, gems - 1)) }, (_, i) => Math.max(1, gems) + i).filter((n) => n <= 25 - mines);

  return (
    <Shell
      title="Mines"
      help={<ul><li>Choose how many mines are buried in the 25 tiles, then start.</li><li>Every gem you uncover raises the multiplier. More mines, bigger steps.</li><li>Cash out any time. Hit a mine and the bet is lost.</li><li>Long-run return to player: 99%.</li></ul>}
    >
      <main className="game">
        <section className="stage split">
          <ol className="ladder" aria-label="Multipliers">
            {steps.map((n) => <li key={n} className={live && n === gems ? 'on' : live && n === gems + 1 ? 'next' : ''}><span>{n} gem{n > 1 ? 's' : ''}</span><b>{mult(mines, n).toFixed(2)}×</b></li>)}
          </ol>
          <div className="mines-w"><div className={`mines ${state}`}>
            {Array.from({ length: 25 }, (_, i) => {
              const shown = open.includes(i) || state === 'lost' || state === 'won';
              const isMine = field.has(i);
              return (
                <button key={i} disabled={!live || shown} onClick={() => pick(i)} aria-label={shown ? (isMine ? 'Mine' : 'Gem') : `Tile ${i + 1}`} className={shown ? `${isMine ? 'bad' : 'good'} ${open.includes(i) ? 'hit' : 'rest'}` : ''}>
                  {shown && (isMine ? <Mine /> : <Gem />)}
                </button>
              );
            })}
          </div></div>
          {out.node}
        </section>
        <aside className="panel">
          <Bet value={bet} onChange={setBet} disabled={live} />
          {live ? (
            <div className="stats"><Stat k="Now" v={`${now.toFixed(2)}×`} tone="good" /><Stat k="Next gem" v={`${mult(mines, gems + 1).toFixed(2)}×`} /></div>
          ) : (
            <Seg label="Mines" options={[1, 3, 5, 10, 20]} value={mines} onChange={(n) => (setMines(n), setState('idle'), setOpen([]), setField(new Set()))} />
          )}
          <div className="grow" />
          {live ? (
            <Cta tone="green" disabled={gems === 0} onClick={() => finish(now)} sub={gems ? `${fmt(bet * now)} chips` : undefined}>{gems ? 'Cash out' : 'Pick a tile'}</Cta>
          ) : (
            <Cta onClick={start} sub={`${fmt(bet)} chips`}>{state === 'idle' ? 'Start' : 'Play again'}</Cta>
          )}
        </aside>
      </main>
    </Shell>
  );
}
