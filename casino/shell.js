/* Casino shell: landscape gate, optional back button, and full-screen landscape on phones that allow it. */
(function () {
  var me = document.currentScript;
  var back = me && me.getAttribute('data-back');
  var css =
    '.wzg{display:none}' +
    '@media (orientation:portrait) and (pointer:coarse){html,body{overflow:hidden!important;max-width:100vw}body>#root{width:100vw;height:100vh;overflow:hidden!important}.wzg{position:fixed;inset:0;z-index:2147483000;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;text-align:center;padding:32px;color:#fff;background:radial-gradient(90% 60% at 50% 38%,#4a0d2c,#0a0710 78%);font:600 15px/1.45 Manrope,system-ui,sans-serif}' +
    '.wzg i{width:92px;height:52px;border:4px solid #fff;border-radius:12px;margin-bottom:26px;transform:rotate(-90deg);animation:wzg 2.4s ease-in-out infinite}' +
    '.wzg b{font-size:24px;font-weight:800;letter-spacing:-.02em}.wzg span{color:#cfc3da;max-width:26ch}.wzg a{margin-top:14px;color:#fff;padding:12px 20px;border-radius:12px;background:rgba(255,255,255,.12);text-decoration:none}}' +
    '@keyframes wzg{0%,35%{transform:rotate(-90deg)}65%,100%{transform:rotate(0)}}' +
    '@media (prefers-reduced-motion:reduce){.wzg i{animation:none;transform:none}}' +
    '.wz-back{position:fixed;z-index:44;top:calc(10px + env(safe-area-inset-top));left:calc(10px + env(safe-area-inset-left));display:inline-flex;align-items:center;gap:4px;height:40px;padding:0 14px 0 8px;border-radius:99px;background:rgba(10,7,16,.72);color:#fff;font:700 14px Manrope,system-ui,sans-serif;text-decoration:none;box-shadow:inset 0 0 0 1px rgba(255,255,255,.18)}' +
    '@media (max-height:520px){.wz-back{height:36px;padding:0 9px 0 8px}.wz-back span{display:none}}';
  function start() {
    var style = document.createElement('style');
    style.textContent = css;
    document.head.appendChild(style);
    var g = document.createElement('div');
    g.className = 'wzg';
    g.setAttribute('role', 'alert');
    g.innerHTML = '<i></i><b>Turn your phone sideways</b><span>Casino games play in landscape.</span><a href="/casino/">Back to the casino</a>';
    document.body.appendChild(g);
    if (back !== 'none') {
      var a = document.createElement('a');
      a.className = 'wz-back';
      a.href = '/casino/';
      a.setAttribute('aria-label', 'Back to the casino');
      a.innerHTML = '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg><span>Casino</span>';
      document.body.appendChild(a);
    }
    // Android browsers can go full screen and hold landscape after a tap; iPhones ignore this.
    if (matchMedia('(pointer:coarse)').matches && document.documentElement.requestFullscreen) {
      var once = function (e) {
        if (e.target.closest && e.target.closest('a,input,select')) return;
        document.removeEventListener('click', once, true);
        document.documentElement.requestFullscreen({ navigationUI: 'hide' }).then(function () {
          return screen.orientation && screen.orientation.lock && screen.orientation.lock('landscape');
        }).catch(function () {});
      };
      document.addEventListener('click', once, true);
    }
  }
  if (document.body) start();
  else document.addEventListener('DOMContentLoaded', start);
})();
