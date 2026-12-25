// Must come first: lets Pixi run under a content policy without 'unsafe-eval'.
import 'pixi.js/unsafe-eval';
import { Application } from 'pixi.js';
import { mulberry32, playRound, randomSeed } from '../engine';
import { Board, BOARD_H, BOARD_W, loadSymbolTextures } from './board';
import { Hud } from './hud';
import { initFit } from './fit';
import { chips, fmt } from './wallet';

const rng = mulberry32(randomSeed());

function loaderProgress(pct: number): void {
  const fill = document.querySelector<HTMLElement>('.loader-fill');
  if (fill) fill.style.width = `${pct}%`;
}

async function boot(): Promise<void> {
  initFit();
  loaderProgress(15);

  const app = new Application();
  await app.init({
    width: BOARD_W,
    height: BOARD_H,
    backgroundAlpha: 0,
    antialias: true,
    powerPreference: 'high-performance',
    resolution: Math.min(window.devicePixelRatio || 1, 2),
    autoDensity: true,
  });
  // autoDensity writes inline width/height styles; clear both so the
  // responsive #stage canvas CSS rules control the displayed size.
  app.canvas.style.width = '';
  app.canvas.style.height = '';
  document.getElementById('stage')!.appendChild(app.canvas);
  loaderProgress(45);

  const board = new Board(app, await loadSymbolTextures());
  loaderProgress(75);

  loaderProgress(90);

  let busy = false;

  const hud = new Hud(document.getElementById('ui')!, {
    onSpin: () => {
      if (busy) {
        board.hurry();
        return;
      }
      void play();
    },
  });
  hud.setBalance(chips.get());

  // land an opening grid so the frame never sits empty
  board.land(playRound(mulberry32(7)).baseSpin.grid);

  async function play(): Promise<void> {
    const bet = hud.bet;
    if (hud.balance < bet) {
      chips.refill();
      hud.setBalance(chips.get());
      hud.message('OUT OF CHIPS? HERE ARE 10,000 MORE, FREE');
      return;
    }

    busy = true;
    hud.setBusy(true);
    hud.setWin(0);
    hud.message('');

    // The round is settled in the wallet first, so leaving mid-spin never loses a win.
    const round = playRound(rng);
    const settledBalance = Math.round(hud.balance - bet + round.totalWin * bet);
    hud.setBalance(hud.balance - bet);
    chips.set(settledBalance);

    await board.spin(round.baseSpin.grid);

    const win = round.totalWin * bet;
    if (win > 0) {
      const show = board.presentWins(round.baseSpin);
      await hud.countWin(win);
      if (win >= bet * 20) await hud.bigWin(win);
      await show;
      hud.message(`WIN ${fmt(win)}`);
    }
    hud.setBalance(settledBalance);

    busy = false;
    hud.setBusy(false);
  }

  // loader away, then the intro waits for its click
  loaderProgress(100);
  await new Promise((r) => setTimeout(r, 350));
  const loader = document.getElementById('loader');
  if (loader) {
    loader.classList.add('done');
    setTimeout(() => loader.remove(), 600);
  }

  const intro = document.getElementById('intro');
  if (intro) {
    const dismiss = (): void => {
      intro.classList.add('done');
      setTimeout(() => intro.remove(), 500);
      window.removeEventListener('keydown', onKey, true);
    };
    const onKey = (e: KeyboardEvent): void => {
      if (e.code === 'Space' || e.code === 'Enter') {
        e.preventDefault();
        e.stopPropagation();
        dismiss();
      }
    };
    intro.addEventListener('click', dismiss, { once: true });
    window.addEventListener('keydown', onKey, true);
  }
}

void boot();
