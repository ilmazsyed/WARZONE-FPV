import { EyeIcon, QrCodeIcon, SignOutIcon, SpeakerHighIcon, SpeakerSlashIcon } from '@phosphor-icons/react';
import { useCallback, useEffect, useRef, useState, type FormEvent } from 'react';
import { BetControls, PlayControls } from './components/ActionControls';
import BlackjackTable from './components/BlackjackTable';
import InviteCard from '../../shared/InviteCard';
import HowToPlay from '../../shared/HowToPlay';
import { RULES } from './components/rules';
import Tournament from './components/Tournament';
import Lobby, { Pick } from '../../shared/Lobby';
import { button } from '../../shared/ui';
import type { GameState, TableConfig } from './types/blackjack';
import { createGame, isBroke, MAX_SEATS } from './engine/blackjackEngine';
import { standProfitChance } from './engine/odds';
import { useAudio } from '../../shared/useAudio';
import { useWakeLock } from '../../shared/useWakeLock';
import { randomRoomCode, TableNet, type Identity, type NetStatus } from './network/tableNet';

const randomHex = (bytes: number) =>
  Array.from(crypto.getRandomValues(new Uint8Array(bytes)), (b) => b.toString(16).padStart(2, '0')).join('');

/** Per-tab identity so a reload reconnects to the same seat within the grace period. */
function identity(name: string, watch = false): Identity {
  const read = (key: string, size: number) => {
    let v = sessionStorage.getItem(key);
    if (!v) sessionStorage.setItem(key, (v = randomHex(size)));
    return v;
  };
  return { id: read('warzone.blackjack.id', 8), secret: read('warzone.blackjack.secret', 16), name, watch };
}

const MIN_BETS = [5, 10, 25, 100] as const;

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
  const [minBet, setMinBet] = useState<(typeof MIN_BETS)[number]>(10);
  const [rivals, setRivals] = useState(2);
  const [busy, setBusy] = useState<'join' | 'create' | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  const [net, setNet] = useState<TableNet | null>(null);
  const [game, setGame] = useState<GameState | null>(null);
  const [status, setStatus] = useState<NetStatus>('connecting');
  const [toast, setToast] = useState<{ text: string; error: boolean } | null>(null);
  const [muted, setMuted] = useState(() => localStorage.getItem('warzone.casino.muted') === '1');
  const [inAppHint] = useState(() => IN_APP_BROWSER.test(navigator.userAgent));
  const [confirmRemove, setConfirmRemove] = useState<string | null>(null); // host: first tap on Remove
  const { chime } = useAudio();
  const netRef = useRef<TableNet | null>(null);
  const inviteRef = useRef<HTMLDialogElement>(null);
  const autoJoined = useRef(false); // StrictMode runs mount effects twice; join once

  const leaveToHome = useCallback((message: string | null) => {
    netRef.current?.destroy();
    netRef.current = null;
    setNet(null);
    setGame(null);
    setNotice(message);
    sessionStorage.removeItem('warzone.blackjack.room');
    sessionStorage.removeItem('warzone.blackjack.watch');
    history.replaceState(null, '', location.pathname);
  }, []);

  const events = {
    onState: setGame,
    onStatus: setStatus,
    onError: (text: string) => setToast({ text, error: true }),
    onClosed: (message: string) => leaveToHome(message),
  };

  const enter = (n: TableNet) => {
    netRef.current = n;
    setNet(n);
    if (n.isSolo) return;
    sessionStorage.setItem('warzone.blackjack.room', n.roomCode);
    if (n.me.watch) sessionStorage.setItem('warzone.blackjack.watch', '1');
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

  const config: TableConfig = { startingStack: 1000, minBet, decks: 6 };
  const playSolo = () => {
    setNotice(null);
    enter(TableNet.solo(identity(name.trim().slice(0, 20) || 'You'), createGame('SOLO', config, Date.now()), events, rivals));
  };

  const createRoom = async () => {
    const player = validName();
    if (!player) return;
    setBusy('create');
    setNotice(null);
    for (let attempt = 0; attempt < 3; attempt++) {
      const roomCode = randomRoomCode();
      try {
        enter(await TableNet.host(roomCode, identity(player, isTournament(player)), createGame(roomCode, config, Date.now()), events));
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
      enter(await TableNet.join(roomCode, identity(player, watch || isTournament(player)), events));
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
    if (!autoJoined.current && urlRoom && stored && sessionStorage.getItem('warzone.blackjack.room') === urlRoom) {
      void joinRoom(urlRoom, stored, sessionStorage.getItem('warzone.blackjack.watch') === '1');
    }
    autoJoined.current = true;
    return () => netRef.current?.destroy();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const me = game && net ? game.players.find((p) => p.id === net.me.id) : undefined;
  const myTurn = !!game && !!me && game.phase === 'playing' && game.activeId === me.id;
  const myBet = !!game && !!me && game.phase === 'betting' && me.hands.length === 0;

  // Chime once when betting opens for us and once per decision.
  const chimeKey = myTurn || myBet ? `${game!.round}-${game!.phase}-${game!.activeHand}` : null;
  useEffect(() => {
    if (chimeKey && !muted) chime();
  }, [chimeKey, muted, chime]);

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
        title="Blackjack"
        blurb="Beat the dealer to 21. Double, split, and know when to stand."
        art="/brand/tiles/blackjack.webp"
        rules={RULES}
        name={name}
        onName={setName}
        code={code}
        onCode={setCode}
        busy={busy}
        notice={notice}
        inAppHint={inAppHint}
        rivals={rivals}
        rivalChoices={[0, 1, 2, 3]}
        onRivals={setRivals}
        onSolo={playSolo}
        onCreate={() => void createRoom()}
        onJoin={onJoin}
        settings={<Pick legend="Minimum bet" options={MIN_BETS.map((v) => ({ v, t: String(v) }))} value={minBet} onChange={setMinBet} />}
      />
    );
  }

  // ------------------------------------------------ table
  const isHost = net.role === 'host';
  const queuePos = game.queue.findIndex((q) => q.id === net.me.id);
  const watching = game.spectators.some((w) => w.id === net.me.id);
  const display = watching && isTournament(net.me.name);
  const chances = watching ? standProfitChance(game) : {};
  const broke = game.started && !watching && (!me || isBroke(game, me));
  const seated = game.players.length;
  const url = joinUrl(game.roomCode);
  const statusColor = { hosting: 'bg-blue-400', connected: 'bg-blue-400', connecting: 'bg-amber-300', reconnecting: 'bg-rose-400' }[status];
  const share = async () => {
    try {
      if (navigator.share) await navigator.share({ title: 'Games.calibrex', text: `Join my blackjack table ${game.roomCode}`, url });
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
  const activeName = game.players.find((p) => p.id === game.activeId)?.name ?? 'another player';

  return (
    <main className="table-room flex h-dvh flex-col overflow-hidden" data-game="blackjack">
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
            game.round > 0 && (
              <>
                <span>Round {game.round}</span>
                <span>
                  Min bet <span className="font-mono text-slate-200">{game.config.minBet}</span>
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
        <section className={`relative flex-1 px-1 sm:px-4 ${display ? 'min-h-[60dvh] shrink-0 lg:min-h-0 lg:shrink lg:py-10' : 'min-h-0'}`} aria-label="Blackjack table">
          <BlackjackTable state={game} heroId={net.me.id} chances={chances} invite={<InviteCard compact code={game.roomCode} url={url} onShare={share} />} />
        </section>
        {display && <Tournament state={game} url={url} chances={chances} />}
      </div>

      {(!display || (isHost && !game.started)) && <footer className="table-foot">
        {myTurn ? (
          <PlayControls key={`${game.round}-${game.activeHand}-${game.deadline}`} state={game} heroId={net.me.id} onAction={(a) => net.act(a)} />
        ) : myBet ? (
          <BetControls key={game.round} state={game} heroId={net.me.id} onAction={(a) => net.act(a)} />
        ) : isHost && !game.started ? (
          <div className="mx-auto flex max-w-2xl gap-2 px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] sm:px-5">
            <button disabled={seated < 1} onClick={() => net.startGame()} className={`${button.primary} min-h-12 flex-1 text-base sm:min-h-14 sm:text-lg`}>
              {seated === 0 ? 'Waiting for players' : seated === 1 && !watching ? 'Start playing alone' : `Start game with ${seated} player${seated === 1 ? '' : 's'}`}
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
        ) : broke ? (
          <div className="mx-auto flex max-w-2xl flex-wrap items-center justify-center gap-x-4 gap-y-2 px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] sm:px-5">
            <p className="text-sm text-slate-300 sm:text-base">You're out of chips.</p>
            <button onClick={() => net.rejoinQueue()} className={`${button.primary} min-h-11 px-5`}>
              Rejoin with {game.config.startingStack}
            </button>
          </div>
        ) : (
          <p className="px-3 pb-3 text-center text-sm text-slate-400 sm:text-base" aria-live="polite">
            {game.phase === 'playing'
              ? `Waiting for ${activeName}…`
              : game.phase === 'betting'
                ? 'Waiting for the other bets…'
                : game.phase === 'settled'
                  ? 'Next round starts in a few seconds'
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
