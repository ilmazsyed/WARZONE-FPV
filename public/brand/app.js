/* Action games: a way back to the suite on the "turn your phone" screen. The installed app has no browser back button. */
(function () {
  if (!navigator.standalone && !matchMedia('(display-mode: standalone), (display-mode: fullscreen)').matches) return;
  var upright = matchMedia('(orientation: portrait) and (pointer: coarse)');
  function start() {
    var a = document.createElement('a');
    a.href = '/';
    a.textContent = 'All games';
    Object.assign(a.style, {
      position: 'fixed', zIndex: '2147483647', left: '50%', bottom: 'calc(48px + env(safe-area-inset-bottom))', transform: 'translateX(-50%)',
      padding: '14px 26px', borderRadius: '12px', background: '#e0162b', color: '#fff', textDecoration: 'none',
      font: '800 17px/1.2 Manrope, system-ui, sans-serif', letterSpacing: 'normal', whiteSpace: 'nowrap', pointerEvents: 'auto'
    });
    var show = function () { a.style.display = upright.matches ? 'block' : 'none'; };
    document.body.appendChild(a);
    upright.addEventListener('change', show);
    show();
  }
  if (document.body) start();
  else document.addEventListener('DOMContentLoaded', start);
})();
