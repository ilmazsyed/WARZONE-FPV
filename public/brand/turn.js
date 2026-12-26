/* Games without a "turn your phone" screen of their own: phones held upright see this one until they are turned. */
(function () {
  var css = '#turn-phone{position:fixed;inset:0;z-index:2147483600;display:none;place-content:center;justify-items:center;gap:18px;background:#0b0810;color:#fff;font:700 19px/1.35 Manrope,system-ui,sans-serif;text-align:center;touch-action:none}' +
    '#turn-phone svg{width:84px!important;height:84px!important;stroke:#e0162b!important;stroke-width:2.6!important;animation:turn-phone 2.6s ease-in-out infinite}@keyframes turn-phone{0%,25%{transform:rotate(0)}60%,100%{transform:rotate(90deg)}}' +
    '@media (prefers-reduced-motion:reduce){#turn-phone svg{animation:none;transform:rotate(90deg)}}' +
    '@media (orientation:portrait) and (pointer:coarse){#turn-phone{display:grid}}';
  function start() {
    var s = document.createElement('style'); s.textContent = css; document.head.appendChild(s);
    var d = document.createElement('div'); d.id = 'turn-phone'; d.setAttribute('role', 'alert');
    d.innerHTML = '<svg viewBox="0 0 48 48" width="84" height="84" fill="none" stroke="#e0162b" stroke-width="2.6" aria-hidden="true"><rect x="14" y="5" width="20" height="38" rx="4"/><path d="M21 38h6" stroke-linecap="round"/></svg>Turn your phone sideways to play';
    ['touchstart', 'pointerdown', 'click'].forEach(function (t) { d.addEventListener(t, function (e) { e.stopPropagation(); }); });
    document.body.appendChild(d);
  }
  if (document.body) start(); else document.addEventListener('DOMContentLoaded', start);
})();
