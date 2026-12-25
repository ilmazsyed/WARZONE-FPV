// ---------------------------------------------------------------------------
// Suite additions: pause menu, start buttons, phone controls
// ---------------------------------------------------------------------------
const $id = (i) => document.getElementById(i);
const menuEl = $id('menu'), stickEl = $id('stick'), gasEl = $id('gas'), brakeEl = $id('brakeBtn');
let invert = localStorage.getItem('skyward.invert') === '1';
function setPaused(on) {
  if (!state.started) return;
  paused = on; keys.clear(); stick.x = stick.y = 0;
  menuEl.classList.toggle('on', on);
  if (audio) on ? audio.suspend() : audio.resume();
  clock.getDelta();
}
function labels() {
  $id('mSound').textContent = muted ? 'Sound: off' : 'Sound: on';
  $id('mInv').textContent = invert ? 'Stick up: climb' : 'Stick up: dive';
  stickEl.classList.toggle('inv', invert);
}
labels();
$id('sGates').addEventListener('click', (e) => { e.stopPropagation(); startGame(); });
$id('sMission').addEventListener('click', (e) => { e.stopPropagation(); startGame(); startMission(); });
$id('menuBtn').addEventListener('click', () => { labels(); setPaused(true); });
$id('viewBtn').addEventListener('click', () => { cameraMode = (cameraMode + 1) % 3; });
$id('mGo').addEventListener('click', () => setPaused(false));
$id('mMission').addEventListener('click', () => { setPaused(false); guarded('KeyB', 'B', startMission); });
$id('mGates').addEventListener('click', () => { setPaused(false); guarded('KeyN', 'N', () => { endMission(); newCourse(); }); });
$id('mBack').addEventListener('click', () => { setPaused(false); respawn(); });
$id('mLog').addEventListener('click', () => { setPaused(false); toggleLogbook(); });
$id('mSound').addEventListener('click', () => { muted = !muted; labels(); });
$id('mInv').addEventListener('click', () => { invert = !invert; localStorage.setItem('skyward.invert', invert ? '1' : '0'); labels(); });
$id('lgClose').addEventListener('click', toggleLogbook);
$id('lgReset').addEventListener('click', () => requestConfirm('KeyR', 'R', 'ERASE THE WHOLE LOGBOOK?', resetLogbook));
confirmEl.addEventListener('click', (e) => {
  const b = e.target.closest('button'); if (!b || !pendingConfirm) return;
  const p = pendingConfirm; clearConfirm(); if (b.className === 'yes') p.action();
});
addEventListener('keydown', (e) => {
  if (e.code !== 'Escape' && e.code !== 'KeyP') return;
  if (lgEl.panel.classList.contains('on')) toggleLogbook(); else setPaused(!paused);
});
document.addEventListener('visibilitychange', () => { if (document.hidden && !paused) setPaused(true); });

const touchOn = () => { if (!document.body.classList.contains('touch')) { document.body.classList.add('touch'); layoutHud(); } };
if (matchMedia('(hover:none) and (pointer:coarse)').matches) touchOn();
addEventListener('touchstart', touchOn, { once: true, passive: true });

// The stick appears under the thumb and rests in the corner.
{
  const ring = stickEl.firstElementChild, knob = ring.firstElementChild, R = 44;
  let id = null, cx = 0, cy = 0;
  const curve = (v) => Math.sign(v) * Math.abs(v) ** 1.5;
  const move = (e) => {
    let x = (e.clientX - cx) / R, y = (e.clientY - cy) / R; const l = Math.hypot(x, y); if (l > 1) { x /= l; y /= l; }
    knob.style.transform = `translate(${x * R}px,${y * R}px)`;
    stick.x = curve(x); stick.y = curve(y) * (invert ? -1 : 1);
  };
  const end = (e) => { if (e.pointerId !== id) return; id = null; stick.x = stick.y = 0; knob.style.transform = ''; ring.style.cssText = ''; };
  stickEl.addEventListener('pointerdown', (e) => {
    if (id !== null) return; e.preventDefault(); id = e.pointerId; stickEl.setPointerCapture(id);
    const b = stickEl.getBoundingClientRect(); cx = Math.max(62, e.clientX); cy = Math.min(b.bottom - 62, e.clientY);
    ring.style.left = `${cx - 56}px`; ring.style.bottom = `${b.bottom - cy - 56}px`; move(e);
  });
  stickEl.addEventListener('pointermove', (e) => { if (e.pointerId === id) move(e); });
  for (const n of ['pointerup', 'pointercancel', 'lostpointercapture']) stickEl.addEventListener(n, end);
}
{
  const set = (e) => { const b = gasEl.getBoundingClientRect(); state.throttle = Math.max(0, Math.min(1, (b.bottom - 14 - e.clientY) / (b.height - 28))); };
  gasEl.addEventListener('pointerdown', (e) => { e.preventDefault(); gasEl.setPointerCapture(e.pointerId); set(e); });
  gasEl.addEventListener('pointermove', (e) => { if (gasEl.hasPointerCapture(e.pointerId)) set(e); });
  brakeEl.addEventListener('pointerdown', (e) => { e.preventDefault(); brakeEl.setPointerCapture(e.pointerId); keys.add('Space'); brakeEl.classList.add('held'); });
  for (const n of ['pointerup', 'pointercancel']) brakeEl.addEventListener(n, () => { keys.delete('Space'); brakeEl.classList.remove('held'); });
}
$id('mapPanel').style.pointerEvents = 'auto';
$id('mapPanel').addEventListener('click', cycleMapZoom);
function touchFrame() {
  gasEl.firstElementChild.style.height = state.throttle * 100 + '%';
  gasEl.lastElementChild.textContent = Math.round(state.throttle * 100) + '%';
  if (brakeEl.hidden === state.onGround) brakeEl.hidden = !state.onGround;
}
