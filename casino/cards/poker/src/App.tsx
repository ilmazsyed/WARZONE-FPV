import { EyeIcon, QrCodeIcon, SignOutIcon, SpeakerHighIcon, SpeakerSlashIcon } from '@phosphor-icons/react';
import { useCallback, useEffect, useMemo, useRef, useState, type FormEvent } from 'react';
import ActionControls from './components/ActionControls';
import InviteCard from '../../shared/InviteCard';
import HowToPlay from '../../shared/HowToPlay';
import { RULES } from './components/rules';
import PokerTable from './components/PokerTable';
import Tournament from './components/Tournament';
import Lobby, { Pick } from '../../shared/Lobby';
import { button } from '../../shared/ui';
import { BETTING_PHASES, type BlindLevel, type GameState, type TableConfig } from './types/poker';
import { createGame, MAX_SEATS } from './engine/pokerEngine';
import { handEquity } from './engine/equity';
import { useAudio } from '../../shared/useAudio';
import { useWakeLock } from '../../shared/useWakeLock';
import { PokerNet, randomRoomCode, type Identity, type NetStatus } from './network/pokerNet';

const randomHex = (bytes: number) =>
  Array.from(crypto.getRandomValues(new Uint8Array(bytes)), (b) => b.toString(16).padStart(2, '0')).join('');

/** Per-tab identity so a reload reconnects to the same seat within the grace period. */
function identity(name: string, watch = false): Identity {
  const read = (key: string, size: number) => {
    let v = sessionStorage.getItem(key);
    if (!v) sessionStorage.setItem(key, (v = randomHex(size)));
    return v;
  };
  return { id: read('warzone.poker.id', 8), secret: read('warzone.poker.secret', 16), name, watch };
}

const BLINDS: BlindLevel[] = [[10, 20], [20, 40], [30, 60], [50, 100], [100, 200], [200, 400], [500, 1000]].map(([small, big]) => ({ small, big }));
const PACES = [
  { id: 'fast', label: 'Fast', hands: 5 },
  { id: 'standard', label: 'Standard', hands: 10 },
  { id: 'slow', label: 'Slow', hands: 20 },
] as const;
type Pace = (typeof PACES)[number]['id'];

/**
 * Browsers built into social apps (Instagram, Facebook/Messenger, LINE, Snapchat, TikTok, WeChat, Android app
 * web views) can block peer-to-peer connections, so those players are asked to open the page in a real
 * browser. Best-effort user-agent check; add patterns if players report other apps.
 */
const IN_APP_BROWSER = /FBAN|FBAV|FB_IAB|Instagram|\bLine\/|Snapchat|TikTok|musical_ly|Bytedance|MicroMessenger|; wv\)/i;

const joinUrl = (code: string) => `${location.origin}${location.pathname}?room=${code}`;

/** Typing this as your name joins (or creates) a room as a big-screen display for viewers and commentators. */
const isTournament = (name: string) => name.trim().toUpperCase() === 'TOURNAMENT';

export default function App() {
  const urlRoom = new URLSearchParams(location.search).get('room')?.toUpperCase() ?? '';
  const [name, setName] = useState(() => localStorage.getItem('warzone.casino.name') ?? '');
  const [code, setCode] = useState(urlRoom);
  const [pace, setPace] = useState<Pace>('standard');
  const [rivals, setRivals] = useState(5);
  const [busy, setBusy] = useState<'join' | 'create' | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  const [net, setNet] = useState<PokerNet | null>(null);
  const [game, setGame] = useState<GameState | null>(null);
  const [status, setStatus] = useState<NetStatus>('connecting');
  const [toast, setToast] = useState<{ text: string; error: boolean } | null>(null);
  const [muted, setMuted] = useState(() => localStorage.getItem('warzone.casino.muted') === '1');
  const [inAppHint] = useState(() => IN_APP_BROWSER.test(navigator.userAgent));
  const [confirmRemove, setConfirmRemove] = useState<string | null>(null); // host: first tap on Remove
  const { chime } = useAudio();
  const netRef = useRef<PokerNet | null>(null);
  const inviteRef = useRef<HTMLDialogElement>(null);
  const autoJoined = useRef(false); // StrictMode runs mount effects twice; join once

  const leaveToHome = useCallback((message: string | null) => {
    netRef.current?.destroy();
    netRef.current = null;
    setNet(null);
    setGame(null);
    setNotice(message);
    sessionStorage.removeItem('warzone.poker.room');
    sessionStorage.removeItem('warzone.poker.watch');
    history.replaceState(null, '', location.pathname);
  }, []);

  const events = {
    onState: setGame,
    onStatus: setStatus,
    onError: (text: string) => setToast({ text, error: true }),
    onClosed: (message: string) => leaveToHome(message),
  };

  const enter = (n: PokerNet) => {
    netRef.current = n;
    setNet(n);
    if (n.isSolo) return;
    sessionStorage.setItem('warzone.poker.room', n.roomCode);
    if (n.me.watch) sessionStorage.setItem('warzone.poker.watch', '1');
    history.replaceState(null, '', `?room=${n.roomCode}`);
  };

  const validName = () => {
    const trimmed = name.trim().slice(0, 20);
    if (!trimmed) {
      setNotice('Enter a display name first.');
      return null;
    }
    localStorage.setItem('warzone.casino.name', trimmed);
    return trimmed;
  };

  const config: TableConfig = { startingStack: 1000, blindLevels: BLINDS, handsPerLevel: PACES.find((p) => p.id === pace)!.hands };
  const playSolo = () => {
    setNotice(null);
    enter(PokerNet.solo(identity(name.trim().slice(0, 20) || 'You'), createGame('SOLO', config, Date.now()), events, rivals));
  };

  const createRoom = async () => {
    const player = validName();
    if (!player) return;
    setBusy('create');
    setNotice(null);
    for (let attempt = 0; attempt < 3; attempt++) {
      const roomCode = randomRoomCode();
      try {
        enter(await PokerNet.host(roomCode, identity(player, isTournament(player)), createGame(roomCode, config, Date.now()), events));
        break;
      } catch (err) {
        if ((err as { type?: string }).type !== 'unavailable-id') {
          setNotice("Couldn't reach the matchmaking server. Check your connection and try again.");
          break;
        }
      }
    }
    setBusy(null);
  };

  const joinRoom = async (roomCode: string, player: string, watch = false) => {
    setBusy('join');
    setNotice(null);
    try {
      enter(await PokerNet.join(roomCode, identity(player, watch || isTournament(player)), events));
    } catch (err) {
      setNotice(err instanceof Error ? err.message : "Couldn't join the room.");
    }
    setBusy(null);
  };

  const onJoin = (e: FormEvent) => {
    e.preventDefault();
    const player = validName();
    const roomCode = code.trim().toUpperCase();
    if (!player) return;
    if (!/^[A-Z0-9]{6}$/.test(roomCode)) return setNotice('Room codes are 6 letters or digits.');
    void joinRoom(roomCode, player, (e.nativeEvent as SubmitEvent).submitter?.getAttribute('value') === 'watch');
  };

  // Reload during a game: reconnect to the same room with the same identity.
  useEffect(() => {
    const stored = localStorage.getItem('warzone.casino.name');
    if (!autoJoined.current && urlRoom && stored && sessionStorage.getItem('warzone.poker.room') === urlRoom) {
      void joinRoom(urlRoom, stored, sessionStorage.getItem('warzone.poker.watch') === '1');
    }
    autoJoined.current = true;
    return () => netRef.current?.destroy();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Chime once per turn when the action reaches us.
  const myTurn = !!game && !!net && game.activeId === net.me.id && BETTING_PHASES.includes(game.phase);
  const watchingNow = !!game && !!net && game.spectators.some((w) => w.id === net.me.id);
  const oddsKey = watchingNow && game && game.handNumber && game.phase !== 'waiting'
    ? JSON.stringify([game.roomCode, game.handNumber, game.board, game.players.map((p) => [p.id, p.hole, p.folded])]) : '';
  const equity = useMemo(() => {
    if (!oddsKey || !game) return {};
    const live = game.players.filter((p) => !p.folded && p.hole.length === 2);
    return handEquity(live, game.board, 240, game.players.filter((p) => p.folded).flatMap((p) => p.hole));
    // The key includes every card and fold that can change the calculation.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [oddsKey]);
  const turnKey = myTurn ? `${game!.handNumber}-${game!.phase}-${game!.turnDeadline}` : null;
  useEffect(() => {
    if (turnKey && !muted) chime();
  }, [turnKey, muted, chime]);

  // Keep the phone screen on while at a table; a locked screen pauses the page and costs turns.
  useWakeLock(!!net && !!game);

  useEffect(() => {
    if (!confirmRemove) return;
    const t = setTimeout(() => setConfirmRemove(null), 3000);
    return () => clearTimeout(t);
  }, [confirmRemove]);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 3500);
    return () => clearTimeout(t);
  }, [toast]);

  // ------------------------------------------------ home
  if (!net || !game) {
    return (
      <Lobby
        title="Texas Hold’em"
        blurb="Read the table, build the pot and bluff your way to the last stack."
        art="/brand/tiles/poker.webp"
        rules={RULES}
        name={name}
        onName={setName}
        code={code}
        onCode={setCode}
        busy={busy}
        notice={notice}
        inAppHint={inAppHint}
        rivals={rivals}
        rivalChoices={[1, 2, 3, 5]}
        onRivals={setRivals}
        onSolo={playSolo}
        onCreate={() => void createRoom()}
        onJoin={onJoin}
        settings={<Pick legend="Blinds go up" options={PACES.map((x) => ({ v: x.id, t: x.label }))} value={pace} onChange={setPace} />}
      />
    );
  }

  // ------------------------------------------------ table
  const isHost = net.role === 'host';
  const me = game.players.find((p) => p.id === net.me.id);
  const queuePos = game.queue.findIndex((q) => q.id === net.me.id);
  const watching = game.spectators.some((w) => w.id === net.me.id);
  const display = watching && isTournament(net.me.name);
  const outOfChips = game.started && !watching && (!me || (me.chips === 0 && !BETTING_PHASES.includes(game.phase)));
  const seated = game.players.filter((p) => p.chips > 0).length;
  const url = joinUrl(game.roomCode);
  const statusColor = { hosting: 'bg-emerald-400', connected: 'bg-emerald-400', connecting: 'bg-amber-300', reconnecting: 'bg-rose-400' }[status];
  const share = async () => {
    try {
      if (navigator.share) await navigator.share({ title: "Games.calibrex", text: `Join my poker room ${game.roomCode}`, url });
      else {
        await navigator.clipboard.writeText(url);
        setToast({ text: 'Invite link copied', error: false });
      }
    } catch {
      /* share sheet dismissed */
    }
  };
  const toggleMute = () => {
    localStorage.setItem('warzone.casino.muted', muted ? '0' : '1');
    setMuted(!muted);
  };

  return (
    <main className="table-room flex h-dvh flex-col overflow-hidden" data-game="poker">
      <header className="flex items-center gap-2 px-3 pt-[max(0.5rem,env(safe-area-inset-top))] pb-1 sm:px-5 sm:pt-3">
        {!net.isSolo && <button onClick={() => inviteRef.current?.showModal()} className={`${button.quiet} min-h-10 px-3`}>
          <span className={`size-2 rounded-full ${statusColor}`} aria-hidden />
          <span className="sr-only">Connection: {status}. </span>
          <span className="font-mono tracking-widest">{game.roomCode}</span>
          <QrCodeIcon size={18} aria-hidden />
          <span className="sr-only sm:not-sr-only">Invite</span>
        </button>}
        <HowToPlay pages={RULES} compact />

        <div className="flex min-w-0 flex-1 flex-col items-center justify-center text-xs leading-tight text-slate-400 sm:flex-row sm:gap-4 sm:text-sm">
          {status === 'reconnecting' ? (
            <span className="rounded-full bg-rose-400/15 px-2.5 py-0.5 text-rose-200">Reconnecting…</span>
          ) : (
            game.handNumber > 0 && (
              <>
                <span>Hand {game.handNumber}</span>
                <span>
                  Blinds <span className="font-mono text-slate-200">{game.blinds.small}/{game.blinds.big}</span>
                </span>
              </>
            )
          )}
        </div>

        {game.spectators.length > 0 && (
          <span className="hidden items-center gap-1.5 text-sm text-slate-400 sm:flex" title={game.spectators.map((w) => w.name).join(', ')}>
            <EyeIcon size={16} aria-hidden />
            {game.spectators.length}
            <span className="sr-only"> watching</span>
          </span>
        )}
        <button onClick={toggleMute} className={`${button.quiet} size-10`} aria-pressed={muted} aria-label={muted ? 'Turn sound on' : 'Turn sound off'}>
          {muted ? <SpeakerSlashIcon size={18} aria-hidden /> : <SpeakerHighIcon size={18} aria-hidden />}
        </button>
        <button
          onClick={() => {
            net.leave(); // tears itself down after the goodbye is sent
            netRef.current = null;
            leaveToHome(null);
          }}
          className={`${button.quiet} min-h-10 px-3`}
          aria-label="Leave room"
        >
          <SignOutIcon size={18} aria-hidden />
          <span className="hidden sm:inline">Leave</span>
        </button>
      </header>

      <div className={`flex min-h-0 flex-1 ${display ? 'flex-col overflow-y-auto lg:flex-row lg:overflow-hidden' : ''}`}>
        <section className={`relative flex-1 px-1 sm:px-4 ${display ? 'min-h-[60dvh] shrink-0 lg:min-h-0 lg:shrink lg:py-10' : 'min-h-0'}`} aria-label="Poker table">
          <PokerTable
            state={game}
            heroId={net.me.id}
            equity={watching ? equity : undefined}
            invite={<InviteCard compact code={game.roomCode} url={url} onShare={share} />}
          />
        </section>
        {display && <Tournament state={game} url={url} equity={equity} />}
      </div>

      {(!display || (isHost && !game.started)) && <footer className="table-foot">
        {myTurn ? (
          <ActionControls key={`${game.handNumber}-${game.phase}-${game.turnDeadline}`} state={game} heroId={net.me.id} onAction={(action) => net.act(action)} />
        ) : isHost && !game.started ? (
          <div className="mx-auto flex max-w-2xl gap-2 px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] sm:px-5">
            <button disabled={seated < 1} onClick={() => net.startGame()} className={`${button.primary} min-h-12 flex-1 text-base sm:min-h-14 sm:text-lg`}>
              {seated === 0 ? 'Waiting for a player' : seated === 1 ? (me ? 'Start vs Bot' : 'Start bot game') : `Start game with ${seated} players`}
            </button>
            <button disabled={game.players.length + game.queue.length >= MAX_SEATS} onClick={() => net.addBot()} className={`${button.quiet} min-h-12 px-3 text-sm`}>Add bot</button>
          </div>
        ) : watching ? (
          <p className="px-3 pb-3 text-center text-sm text-slate-400 sm:text-base" aria-live="polite">
            {game.started ? "You're watching. You see every player's cards." : "You're watching. The game starts when the host presses Start."}
          </p>
        ) : queuePos >= 0 ? (
          <p className="px-3 pb-3 text-center text-sm text-slate-300 sm:text-base" aria-live="polite">
            You're number {queuePos + 1} in the queue. You'll be dealt in when a seat opens.
          </p>
        ) : outOfChips ? (
          <div className="mx-auto flex max-w-2xl flex-wrap items-center justify-center gap-x-4 gap-y-2 px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] sm:px-5">
            <p className="text-sm text-slate-300 sm:text-base">You're out of chips.</p>
            <button onClick={() => net.rejoinQueue()} className={`${button.primary} min-h-11 px-5`}>
              Rejoin with {game.config.startingStack}
            </button>
          </div>
        ) : (
          <p className="px-3 pb-3 text-center text-sm text-slate-400 sm:text-base" aria-live="polite">
            {game.activeId
              ? `Waiting for ${game.players.find((p) => p.id === game.activeId)?.name ?? 'another player'}…`
              : game.phase === 'showdown'
                ? 'Next hand starts in a few seconds'
                : !game.started
                  ? 'Waiting for the host to start'
                  : ''}
          </p>
        )}
      </footer>}

      <dialog
        ref={inviteRef}
        onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()}
        onKeyDown={(e) => e.key === 'Escape' && e.currentTarget.close()} // some embedded browsers skip the native Esc close
        className="m-auto w-[min(22rem,calc(100%-2rem))] rounded-2xl bg-slate-900 p-0 text-slate-50 shadow-2xl ring-1 ring-white/10 backdrop:bg-slate-950/75 backdrop:backdrop-blur-sm"
        aria-label="Invite players"
      >
        <div className="p-5">
          <InviteCard code={game.roomCode} url={url} onShare={share}>
            <button onClick={() => inviteRef.current?.close()} className={`${button.quiet} min-h-11 flex-1`}>
              Close
            </button>
          </InviteCard>

          {isHost && (
            <div className="mt-5 border-t border-white/10 pt-4">
              <div className="mb-2 flex items-center justify-between gap-2">
                <h2 className="text-sm font-medium text-slate-300">Players</h2>
                <button disabled={game.players.length + game.queue.length >= MAX_SEATS} onClick={() => net.addBot()} className={`${button.quiet} min-h-9 px-3 text-xs`}>Add bot</button>
              </div>
              <ul className="max-h-56 space-y-1 overflow-y-auto">
                {[
                  ...game.players.filter((p) => !p.left).map((p) => ({ id: p.id, name: p.name, place: `Seat ${p.seat + 1}` })),
                  ...game.queue.map((q, i) => ({ id: q.id, name: q.name, place: `Queue ${i + 1}` })),
                  ...game.spectators.map((w) => ({ id: w.id, name: w.name, place: 'Watching' })),
                ].map(({ id, name, place }) => (
                  <li key={id} className="flex min-h-10 items-center gap-2 text-sm">
                    <span className="min-w-0 flex-1 truncate">{id === net.me.id ? 'You' : name}</span>
                    <span className="text-xs text-slate-400">{place}</span>
                    {id !== net.me.id && (
                      // Two taps: the first arms the button for 3 seconds, the second removes.
                      <button
                        onClick={() => (confirmRemove === id ? (net.remove(id), setConfirmRemove(null)) : setConfirmRemove(id))}
                        className={`${confirmRemove === id ? button.danger : button.quiet} min-h-9 px-3 text-xs`}
                      >
                        {confirmRemove === id ? 'Tap to remove' : 'Remove'}
                      </button>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </dialog>

      {toast && (
        <div
          className={`rise-in fixed inset-x-0 top-16 z-50 mx-auto w-fit max-w-[90vw] rounded-xl px-4 py-2.5 text-sm font-medium shadow-lg ${
            toast.error ? 'bg-rose-600 text-white' : 'bg-slate-100 text-slate-900'
          }`}
          role={toast.error ? 'alert' : 'status'}
        >
          {toast.text}
        </div>
      )}
    </main>
  );
}
