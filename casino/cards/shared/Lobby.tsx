import { useState, type CSSProperties, type FormEvent, type ReactNode } from 'react';
import HowToPlay, { type Page } from './HowToPlay';

interface Props {
  title: string;
  blurb: string;
  art: string;
  rules: Page[];
  name: string;
  onName: (v: string) => void;
  code: string;
  onCode: (v: string) => void;
  busy: 'join' | 'create' | null;
  notice: string | null;
  inAppHint: boolean;
  /** Bots at the solo table. */
  rivals: number;
  rivalChoices: readonly number[];
  onRivals: (n: number) => void;
  onSolo: () => void;
  onCreate: () => void;
  onJoin: (e: FormEvent) => void;
  /** Table settings, used by both the solo table and a new room. */
  settings: ReactNode;
}

/** A row of choices. */
export function Pick<T extends string | number>({ legend, options, value, onChange }: { legend: string; options: readonly { v: T; t: string }[]; value: T; onChange: (v: T) => void }) {
  return (
    <div className="lb-pick" role="group" aria-label={legend}>
      <span>{legend}</span>
      <div>
        {options.map((o) => (
          <button key={o.v} type="button" aria-pressed={o.v === value} onClick={() => onChange(o.v)}>{o.t}</button>
        ))}
      </div>
    </div>
  );
}

/** The game's front door: one tap to play the bots, or a private room for friends. Fits a phone held sideways. */
export default function Lobby(p: Props) {
  const [tab, setTab] = useState<'solo' | 'friends'>(p.code ? 'friends' : 'solo');
  return (
    <main className="lb" style={{ '--art': `url(${p.art})` } as CSSProperties}>
      <nav>
        <a href="/casino/" aria-label="Back to the casino"><svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" /></svg>Casino</a>
        <HowToPlay pages={p.rules} />
      </nav>
      <div className="lb-in">
        <header>
          <img src={p.art} alt="" width="512" height="512" />
          <div>
            <h1>{p.title}</h1>
            <p>{p.blurb}</p>
          </div>
        </header>
        <section>
          <div className="lb-tabs" role="tablist">
            <button role="tab" aria-selected={tab === 'solo'} onClick={() => setTab('solo')}>Solo</button>
            <button role="tab" aria-selected={tab === 'friends'} onClick={() => setTab('friends')}>With friends</button>
          </div>
          {p.notice && <p className="lb-note" role="alert">{p.notice}</p>}
          {tab === 'solo' ? (
            <div className="lb-pane">
              <Pick legend="Opponents" options={p.rivalChoices.map((v) => ({ v, t: String(v) }))} value={p.rivals} onChange={p.onRivals} />
              {p.settings}
              <button className="lb-go" onClick={p.onSolo}>Play now</button>
            </div>
          ) : (
            <div className="lb-pane">
              {p.inAppHint && <p className="lb-note" role="note">This app’s built-in browser can block the connection to other players. Open the page in Safari or Chrome instead.</p>}
              <label className="lb-f"><span>Your name</span><input maxLength={20} value={p.name} onChange={(e) => p.onName(e.target.value)} autoComplete="nickname" placeholder="Shown at the table" /></label>
              <form onSubmit={p.onJoin} aria-busy={p.busy === 'join'}>
                <label className="lb-f"><span>Room code</span><input className="lb-code" maxLength={6} value={p.code} onChange={(e) => p.onCode(e.target.value.toUpperCase())} placeholder="6 characters" autoCapitalize="characters" autoComplete="off" spellCheck={false} /></label>
                <button name="mode" value="join" disabled={p.busy !== null}>{p.busy === 'join' ? 'Joining…' : 'Join'}</button>
                <button name="mode" value="watch" disabled={p.busy !== null}>Watch</button>
              </form>
              <button className="lb-go" disabled={p.busy !== null} onClick={p.onCreate}>{p.busy === 'create' ? 'Opening your table…' : 'Create a private table'}</button>
            </div>
          )}
        </section>
      </div>
      <p className="lb-foot">Free chips for fun. Nothing to buy, nothing to cash out.</p>
    </main>
  );
}
