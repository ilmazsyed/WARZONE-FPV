// Touch layout: two sliding levers, a tray for the less used switches, and wording without keyboard keys.
if (window.matchMedia('(pointer: coarse)').matches || 'ontouchstart' in window) {
  const $ = (id) => document.getElementById(id);
  const root = document.documentElement;
  root.classList.add('touch-ui');
  const press = (code, key) => ['keydown', 'keyup'].forEach((type) => window.dispatchEvent(new KeyboardEvent(type, { code, key, bubbles: true })));
  const tap = (action) => {
    const b = document.querySelector(`#touch [data-touch="${action}"]`);
    for (const type of ['pointerdown', 'pointerup']) b.dispatchEvent(new PointerEvent(type, { bubbles: true, cancelable: true }));
  };

  const lever = (cls, label, max, read, up, down) => {
    const el = document.createElement('div');
    el.className = `lever ${cls}`;
    el.innerHTML = `<em>${label}</em><div class="slot">${'<i></i>'.repeat(max)}<b>0</b></div>`;
    $('touch').append(el);
    const slot = el.querySelector('.slot'), knob = el.querySelector('b'), marks = [...el.querySelectorAll('i')];
    let id = null, notch = 0;
    const show = () => {
      const text = $(read).textContent;
      const n = text === 'EB' ? max : Number(text) || 0;
      el.style.setProperty('--v', n / max);
      if (knob.textContent !== text) knob.textContent = text;
      marks.forEach((m, k) => m.classList.toggle('on', k < n));
      if (id === null) notch = n;
    };
    const move = (event) => {
      const r = slot.getBoundingClientRect();
      const want = Math.round(Math.max(0, Math.min(1, (r.bottom - 21 - event.clientY) / (r.height - 42))) * max);
      while (notch < want) { tap(up); notch++; }
      if (want && cls === 'brake') for (let n = Number($('touchTraction').textContent) || 0; n > 0; n--) tap('tractionDown'); // braking takes the power off
      while (notch > want) { tap(down); notch--; }
    };
    el.addEventListener('pointerdown', (event) => {
      event.preventDefault(); id = event.pointerId; notch = Number($(read).textContent) || 0; el.setPointerCapture(id); el.classList.add('held'); move(event);
    });
    el.addEventListener('pointermove', (event) => { if (event.pointerId === id) move(event); });
    for (const type of ['pointerup', 'pointercancel', 'lostpointercapture']) el.addEventListener(type, () => { id = null; el.classList.remove('held'); });
    new MutationObserver(show).observe($(read), { childList: true, characterData: true, subtree: true });
    show();
  };
  lever('brake', 'Brake', 7, 'touchBrake', 'brakeUp', 'brakeDown');
  lever('power', 'Power', 8, 'touchTraction', 'tractionUp', 'tractionDown');

  const tray = $('cabSwitches');
  const more = document.createElement('button');
  more.type = 'button'; more.className = 'more'; more.textContent = '⋯'; more.setAttribute('aria-label', 'More switches');
  const close = () => tray.classList.remove('open');
  more.addEventListener('click', () => tray.classList.toggle('open'));
  document.querySelector('.touch-mid').append(more);
  for (const [text, code, key] of [['Reset fault', 'KeyF', 'f'], ['Call for help', 'KeyY', 'y'], ['Apologise', 'KeyB', 'b'], ['Control desk', 'KeyG', 'g'], ['Hide screen', '', '']]) {
    const b = document.createElement('button');
    b.type = 'button'; b.textContent = text;
    b.addEventListener('click', () => { close(); if (code) press(code, key); else root.classList.add('bare'); });
    tray.append(b);
  }
  tray.querySelector('[data-cab-switch="tip"]').addEventListener('click', close);
  $('scene').addEventListener('pointerdown', () => { close(); root.classList.remove('bare'); });

  const say = [
    ['Hold W to set off', 'Setting off'],
    ['Hold W for power and let go at about 5 km/h. S takes power off.', 'Slide Power up with your right thumb. Slide it down to take power off.'],
    ['Near a station, brake with A and release with D.', 'Near a station, slide Brake up with your left thumb, then down to release.'],
    ['Once stopped, open the doors with T and watch the boarding time.', 'Once stopped, the doors open by themselves. Watch the boarding time.'],
    ['When boarding is done, close the doors with T, then add power with W. Press ? for tips.', 'When boarding is done, tap Close doors, then add power. Tips are under ⋯.'],
    ['Set off gently with W. When the stopping guide appears, brake with A and put the front of the train by the mark. Press T for the doors.', 'Set off gently. When the stopping guide appears, brake and put the front of the train by the mark.'],
    ['W power / A brake / T doors · ? or Tip for help', 'Right lever for power, left lever to brake'],
    ['W for power, A to brake, T for the doors.', 'Right lever for power, left lever to brake.'],
    [/W for power, A to brake/, 'Right lever for power, left lever to brake'],
    ['learn to reset with F', 'learn to reset them'], ['with F.', 'with Reset fault, under ⋯.'], ['press Y to call them', 'tap Call for help under ⋯'],
    [/R for reverse, then W/, 'tap Direction for reverse, then add power'], [/R for forward, then W/, 'tap Direction for forward, then add power'], [/^tap /, 'Tap '],
    [/^W to roll up/, 'Roll up'], ['then R to reverse', 'then change direction'], ['R changes direction', 'Direction changes the way you go'], ['U connects the hose', 'The button connects the hose'],
    [/ ?· press U (to|or) /, ' · tap the button to '], ['press Space again', 'tap Stop again'], [' (T)', ''], [', T opens them (automatic in 1.6 s)', ''], ['T closes the doors', 'close the doors'],
    [/ with [WAT]\b/g, ''], ['R + W back', 'Reverse'], ['R + W forward', 'Forward'], ['W forward', 'Forward'], ['U connect', 'Connect'], ['A ≥ notch 3', 'Brake 3 or more'],
  ];
  const fix = (node) => {
    let t = node.data;
    if (!/\b[WASDTRUFY]\b|\?|Space|1\.6 s/.test(t)) return;
    for (const [a, b] of say) t = t.replace(a, b);
    if (t !== node.data) node.data = t;
  };
  const walk = (n) => { if (n.nodeType === 3) fix(n); else if (n.nodeType === 1 && n.id !== 'touch') { const w = document.createTreeWalker(n, 4); while (w.nextNode()) fix(w.currentNode); } };
  new MutationObserver((list) => { for (const m of list) { if (m.type === 'characterData') fix(m.target); else m.addedNodes.forEach(walk); } }).observe($('app'), { childList: true, characterData: true, subtree: true });
  walk($('app'));

  const steps = (list) => list.map(([a, b]) => `<div><b>${a}</b><p>${b}</p></div>`).join('');
  document.querySelector('.help-scroll').innerHTML = `<div class="touch-help">${steps([
    ['Power', 'Slide the right lever up to speed up and down to coast. It takes a moment to build.'],
    ['Brake', 'Slide the left lever up. Brake early: the air takes time to act and to release.'],
    ['Stations', 'Stop with the front of the train on the mark. The doors open by themselves. Tap Close doors when everyone is aboard.'],
    ['Signals', 'Green means go, yellow means slow down, red means stop. Keep to the limit in the red circle.'],
    ['Look around', 'Drag the screen. The eye button changes the view.'],
    ['More', 'Lights, wipers, fault reset and tips are under the ⋯ button.'],
  ])}</div>`;
}
