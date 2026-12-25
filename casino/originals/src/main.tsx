import { lazy, StrictMode, Suspense, type JSX } from 'react';
import { createRoot } from 'react-dom/client';
import './style.css';

const games: Record<string, import("react").LazyExoticComponent<() => JSX.Element>> = {
  roulette: lazy(() => import('./games/Roulette')),
  baccarat: lazy(() => import('./games/Baccarat')),
  crash: lazy(() => import('./games/Crash')),
  mines: lazy(() => import('./games/Mines')),
  plinko: lazy(() => import('./games/Plinko')),
  dice: lazy(() => import('./games/Dice')),
  wheel: lazy(() => import('./games/Wheel')),
  keno: lazy(() => import('./games/Keno')),
  coinflip: lazy(() => import('./games/Coinflip')),
};
const Game = games[document.documentElement.dataset.game ?? ''] ?? games.roulette;

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Suspense fallback={<div className="boot"><img src="/brand/calibrex-games-mark.svg" alt="" /></div>}>
      <Game />
    </Suspense>
  </StrictMode>,
);
