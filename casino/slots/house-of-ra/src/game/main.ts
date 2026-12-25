// Must come first: lets Pixi run under a content policy without 'unsafe-eval'.
import 'pixi.js/unsafe-eval';
import { Application } from 'pixi.js';
import { mulberry32, playRound, randomSeed, type RoundResult } from '../engine';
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

  /**
   * The free games, spin by spin: the ceremony, the counter, every grid with
   * its wins, retrigger flashes, the closing tally. The outcome is already
   * decided; this only lets the player watch it, and SKIP jumps to the end
   * of a session that can easily run past a hundred spins.
   */
  async function playOutBonus(round: RoundResult, bet: number): Promise<void> {
    const bonus = round.bonus!;
    hud.resetSkip();
    await hud.bonusIntro();

    let remaining = round.baseSpin.freeSpinsWon;
    let shown = round.baseSpin.totalWin * bet;
    hud.setFreeSpins(remaining);

    for (let i = 0; i < bonus.spins.length; i++) {
      const spin = bonus.spins[i];
      remaining--;
      if (spin.freeSpinsWon > 0) remaining += spin.freeSpinsWon;

      if (hud.skipping) {
        // Straight to the end: land only the last grid, keep the meters true.
        shown += spin.totalWin * bet;
        if (i === bonus.spins.length - 1) {
          board.land(spin.grid);
          hud.setFreeSpins(remaining);
          hud.setWin(shown);
        }
        continue;
      }

      hud.setFreeSpins(remaining);
      await board.spin(spin.grid, true);
      if (spin.freeSpinsWon > 0) await hud.retriggerFlash();
      if (spin.totalWin > 0) {
        const show = board.presentWins(spin, true);
        shown += spin.totalWin * bet;
        await hud.countWin(shown, 350);
        await show;
      }
    }

    hud.setFreeSpins(null);
    await hud.bonusEnd(bonus.totalWin * bet);
  }

  /**
   * Present one settled round from the base spin on: reels, wins, and the
   * whole bonus when there is one. `settle` runs after everything has been
   * watched and returns the balance to show (for real play it delivers the
   * held win and returns the server's answer).
   */
  async function presentRound(
    round: RoundResult,
    bet: number,
    landBase: boolean,
    settle: () => Promise<number>,
  ): Promise<void> {
    if (landBase) await board.spin(round.baseSpin.grid);

    const baseWin = round.baseSpin.totalWin * bet;
    if (baseWin > 0) {
      const show = board.presentWins(round.baseSpin);
      await hud.countWin(baseWin);
      await show;
    }

    if (round.bonus) await playOutBonus(round, bet);

    const win = round.totalWin * bet;
    if (win > 0) {
      hud.setWin(win);
      if (win >= bet * 20) await hud.bigWin(win);
      hud.message(`WIN ${fmt(win)}`);
    }
    hud.setBalance(await settle());
  }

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

    try {
      // The round is settled in the wallet first, so leaving mid-spin never loses a win.
      const round = playRound(rng);
      const after = Math.round(hud.balance - bet + round.totalWin * bet);
      hud.setBalance(hud.balance - bet);
      chips.set(after);
      await presentRound(round, bet, true, async () => after);
    } catch (err) {
      console.error(err);
      hud.message('SOMETHING WENT WRONG. RELOAD TO CARRY ON');
    } finally {
      busy = false;
      hud.setBusy(false);
    }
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
    await new Promise<void>((resolve) => {
      const dismiss = (): void => {
        intro.classList.add('done');
        setTimeout(() => intro.remove(), 500);
        window.removeEventListener('keydown', onKey, true);
        resolve();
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
    });
  }
}

void boot();
