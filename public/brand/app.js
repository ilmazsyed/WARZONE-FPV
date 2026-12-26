/* Big games: a way back to all the games. It shows on a game's own title, pause and result screens and on the
   "turn your phone" screen, never while playing. */
(function () {
  /* Game folder or page: the screens it shows on, each with the corner that is free there ("top left" unless said). */
  var GAMES = {
    'warzone-fpv': [['#scr-main.on, #pause']],
    'ironhold': [['#startScreen, #pause, #endScreen', 'top right']],
    'fire-season': [['#title, #menu', 'top right']],
    'safed-sagar': [['#boot, .screens > [data-screen="title"], .screens > [data-screen="pause"], .screens > [data-screen="debrief"]', 'top right']],
    'huntersub': [['#title-screen, #scenario-screen, #pause-overlay, #gameover-overlay, #victory-overlay']],
    'last-rites': [['#first, .screen.title, .screen.pause, .screen.result']],
    'velocity-isle': [['#screen']],
    'voltline': [['.mn-title, .ov-pause, .ov-results', 'bottom right']],
    'volt-4wd': [['#garage, #dialog, #afterRace', 'top center']],
    'saltline': [['#title, #pause, #result']],
    'wave-riders': [['.wr-title, .wr-paused, .wr-results']],
    'akiyama-line': [['#pauseModal, #resultsModal'], ['#menu', 'top center']],
    'apex-descent': [['#pause, #results'], ['#menu', 'top center']],
    'felt-and-brass': [['#title-overlay, #pause-overlay, #end-overlay']],
    'whisker-valley': [['#menu']],
    'castle-defense': [['.screen.title, .paused, .screen.end']],
    'meridian-line': [['.screen.title.on, .screen.pause.on, .screen.gameover.on, .screen.levelcomplete.on, .screen.victory.on', 'bottom right']]
  };
  var game = GAMES[location.pathname.split('/')[1].replace(/\.html$/, '')];
  if (!game) return;
  var upright = matchMedia('(orientation: portrait) and (pointer: coarse)');
  var seen = function (el) {
    var r = el.getBoundingClientRect();
    if (r.width < 40 || r.height < 40) return false;
    if (el.checkVisibility) return el.checkVisibility({ opacityProperty: true, visibilityProperty: true });
    for (var e = el; e && e.nodeType === 1; e = e.parentElement) { var s = getComputedStyle(e); if (s.display === 'none' || s.visibility === 'hidden' || +s.opacity === 0) return false; }
    return true;
  };
  function start() {
    var a = document.createElement('a'), state = '';
    a.href = '/';
    a.id = 'all-games';
    a.setAttribute('aria-label', 'All games');
    a.innerHTML = '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg><span>Games</span>';
    var css = function (o) { Object.assign(a.style, o); };
    css({ position: 'fixed', zIndex: '2147483647', display: 'none', alignItems: 'center', gap: '4px', boxSizing: 'border-box', margin: '0', textDecoration: 'none', textTransform: 'none',
      textShadow: 'none', letterSpacing: 'normal', whiteSpace: 'nowrap', pointerEvents: 'auto', cursor: 'pointer', color: '#fff', touchAction: 'manipulation', webkitTapHighlightColor: 'transparent' });
    /* Some titles start on a touch anywhere: a touch here only leaves. */
    ['pointerdown', 'pointerup', 'mousedown', 'mouseup', 'touchstart'].forEach(function (t) { a.addEventListener(t, function (e) { e.stopPropagation(); }, { passive: true }); });
    a.addEventListener('touchend', function (e) {
      var t = e.changedTouches[0], r = a.getBoundingClientRect();
      e.stopPropagation(); e.preventDefault();
      if (t.clientX >= r.left - 8 && t.clientX <= r.right + 8 && t.clientY >= r.top - 8 && t.clientY <= r.bottom + 8) location.href = '/';
    });
    a.addEventListener('click', function (e) { e.stopPropagation(); });
    a.addEventListener('keydown', function (e) { e.stopPropagation(); });
    document.body.appendChild(a);
    var look = function () {
      var now = '';
      if (upright.matches) now = 'turn';
      else for (var i = 0; i < game.length && !now; i++) if ([].some.call(document.querySelectorAll(game[i][0]), seen)) now = game[i][1] || 'top left';
      if (now === state) return;
      state = now;
      if (!now) return css({ display: 'none' });
      if (now === 'turn') css({ display: 'flex', left: '50%', right: 'auto', top: 'auto', bottom: 'calc(48px + env(safe-area-inset-bottom))', transform: 'translateX(-50%)', minHeight: '50px', padding: '0 26px 0 18px', borderRadius: '12px', border: '0', background: '#e0162b', font: '800 17px/1.2 Manrope, system-ui, sans-serif' });
      else {
        var y = now.split(' ')[0], x = now.split(' ')[1];
        css({ display: 'flex', left: 'auto', right: 'auto', top: 'auto', bottom: 'auto', transform: 'none', minHeight: '40px', padding: '0 14px 0 9px', borderRadius: '20px', border: '1px solid rgba(255,255,255,.28)', background: 'rgba(10,8,14,.72)', font: '700 14px/1 Manrope, system-ui, sans-serif' });
        a.style[y] = 'max(10px, env(safe-area-inset-' + y + '))';
        if (x === 'center') css({ left: '50%', transform: 'translateX(-50%)' });
        else a.style[x] = 'max(12px, env(safe-area-inset-' + x + '))';
      }
    };
    upright.addEventListener('change', look);
    setInterval(look, 300);
    look();
  }
  if (document.body) start();
  else document.addEventListener('DOMContentLoaded', start);
})();
