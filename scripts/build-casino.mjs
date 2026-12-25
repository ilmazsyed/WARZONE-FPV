// Rebuilds the casino games from casino/ into public/casino/, which is committed.
//   node scripts/build-casino.mjs [originals|poker|blackjack|house-of-ra|samurai|stellar-sevens ...]
// Needs `npm install` once in casino/originals, casino/cards and each casino/slots game.
import { execFileSync } from 'node:child_process';
import { cpSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const src = join(root, 'casino');
const out = join(root, 'public/casino');
const only = process.argv.slice(2);
const wants = (name) => !only.length || only.includes(name);
const run = (cwd, env = {}) => execFileSync('npm', ['run', 'build'], { cwd, stdio: 'inherit', env: { ...process.env, ...env } });

const ORIGINALS = {
  roulette: ['Roulette', 'European roulette with a real wheel, one zero and every classic bet.'],
  baccarat: ['Baccarat', 'Player, Banker or Tie. Closest to nine wins.'],
  crash: ['Sky Rush', 'Climb as high as you dare and bail out before the jet goes down.'],
  mines: ['Mines', 'Collect gems, dodge the mines, cash out whenever you like.'],
  plinko: ['Plinko', 'Drop the ball and let the pegs decide.'],
  dice: ['Dice', 'Set your own odds, then roll.'],
  wheel: ['Fortune Wheel', 'Pick your risk and spin.'],
  keno: ['Keno', 'Choose up to ten numbers and watch the draw.'],
  coinflip: ['Coin Flip', 'Heads or tails. Keep your streak alive or cash out.'],
};

mkdirSync(out, { recursive: true });
cpSync(join(src, 'shell.js'), join(out, 'shell.js'));

if (wants('originals')) {
  run(join(src, 'originals'));
  const dist = join(src, 'originals/dist');
  rmSync(join(out, 'originals'), { recursive: true, force: true });
  cpSync(join(dist, 'assets'), join(out, 'originals/assets'), { recursive: true });
  const page = readFileSync(join(dist, 'index.html'), 'utf8');
  for (const [id, [title, desc]] of Object.entries(ORIGINALS)) {
    mkdirSync(join(out, id), { recursive: true });
    writeFileSync(join(out, id, 'index.html'), page.replace('data-game="roulette"', `data-game="${id}"`).replaceAll('%TITLE%', title).replaceAll('%DESC%', desc).replaceAll('%GAME%', id));
  }
}
const vendor = (name, dir, to, env) => {
  if (!wants(name)) return;
  run(dir, env);
  rmSync(join(out, to), { recursive: true, force: true });
  cpSync(join(dir, 'dist'), join(out, to), { recursive: true });
  const file = join(out, to, 'index.html');
  writeFileSync(file, readFileSync(file, 'utf8').replaceAll('@@SHELL@@', '/casino/shell.js').replaceAll(/https:\/\/games\.calibrex\.org(\/brand\/calibrex-games-(?:favicon|icon))/g, '$1'));
};
for (const g of ['poker', 'blackjack']) vendor(g, join(src, 'cards', g), g);
for (const g of ['house-of-ra', 'samurai', 'stellar-sevens']) vendor(g, join(src, 'slots', g), `slots/${g}`, { GAME_BASE: `/casino/slots/${g}/` });
