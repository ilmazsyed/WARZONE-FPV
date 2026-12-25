/* WARZONE suite: the game list, the shelves on both pages, the game sheet and search. */
(function () {
  var A = 'Action', C = 'Casino';
  // id, title, short label, where it lives, players and place, what it is, extra line, media
  var GAMES = [
    ['frontline', 'Frontline Operations', 'Story campaign', '/warzone-fpv.html', A, 'Fight through a first-person campaign across ground missions, then stay for the arcade modes.', '1 player · Touch, keyboard and mouse', 'video'],
    ['ironhold', 'Operation Ironhold', 'Tactical shooter', '/ironhold.html', A, 'Clear a container yard room by room with four weapons, tight corners and very little cover.', '1 player · Touch, keyboard and mouse', 'video'],
    ['fire-season', 'Fire Season', 'Air combat', '/fire-season.html', A, 'Take a carrier jet low over the islands, pick your targets and get home in one piece.', '1 player · Touch, keyboard and mouse', 'video'],
    ['safed-sagar', 'Safed Sagar', 'MiG-21 over Kargil', '/safed-sagar/', A, 'Fly the MiG-21 through the high valleys of Kargil in a salute to the Indian Air Force.', '1 player · Touch, keyboard and mouse', 'poster'],
    ['stormbreakers', 'Stormbreakers', 'Naval combat', '/stormbreakers/', A, 'Work the wind, line up your broadsides and be the last ship afloat.', '1 player · Touch, keyboard and mouse', 'video'],
    ['huntersub', 'Hunter Sub', 'Submarine', '/huntersub/', A, 'Stalk convoys from periscope depth. Read the bearing, lead the target, fire.', '1 player · Touch, keyboard and mouse', 'video'],
    ['poker', 'Texas Hold’em', 'Poker', '/casino/poker/', C, 'Read the table, build the pot and bluff your way to the last stack.', 'Solo against bots, or a private table for up to 10 players', 'shot', 'tables'],
    ['blackjack', 'Blackjack', 'Cards', '/casino/blackjack/', C, 'Beat the dealer to 21. Double, split, and know when to stand.', 'Solo, with bots, or a private table for up to 7 players', 'shot', 'tables'],
    ['roulette', 'Roulette', 'Table', '/casino/roulette/', C, 'A European wheel with a single zero. Cover a number, a dozen or a colour and let it spin.', '1 player', 'shot', 'tables'],
    ['baccarat', 'Baccarat', 'Cards', '/casino/baccarat/', C, 'Player, Banker or Tie. Closest to nine takes it.', '1 player', 'shot', 'tables'],
    ['crash', 'Sky Rush', 'Crash', '/casino/crash/', C, 'The multiplier climbs with the jet. Cash out before it goes down.', '1 player', 'shot', 'quick'],
    ['mines', 'Mines', 'Quick game', '/casino/mines/', C, 'Every gem raises the prize. One mine ends it.', '1 player', 'shot', 'quick'],
    ['plinko', 'Plinko', 'Quick game', '/casino/plinko/', C, 'Drop the ball and let the pegs decide. The edges pay the most.', '1 player', 'shot', 'quick'],
    ['wheel', 'Fortune Wheel', 'Quick game', '/casino/wheel/', C, 'Pick your risk and give it a spin.', '1 player', 'shot', 'quick'],
    ['dice', 'Dice', 'Quick game', '/casino/dice/', C, 'Slide to set your own odds, then roll.', '1 player', 'shot', 'quick'],
    ['keno', 'Keno', 'Numbers', '/casino/keno/', C, 'Choose up to ten numbers and watch the draw come in.', '1 player', 'shot', 'quick'],
    ['coinflip', 'Coin Flip', 'Quick game', '/casino/coinflip/', C, 'Call it. Keep the streak alive or take the chips.', '1 player', 'shot', 'quick'],
    ['house-of-ra', 'House of Ra', 'Slot', '/casino/slots/house-of-ra/', C, 'Ten lines of Egyptian gold, with free games where the best symbol expands across the reels.', '1 player', 'shot', 'slots'],
    ['samurai', 'Samurai', 'Slot', '/casino/slots/samurai/', C, 'Twenty lines under a green moon. In the free games, a samurai turns his whole reel wild.', '1 player', 'shot', 'slots'],
    ['stellar-sevens', 'Stellar Sevens', 'Slot', '/casino/slots/stellar-sevens/', C, 'Three reels, five lines and nothing to learn. The fast one.', '1 player', 'shot', 'slots']
  ].map(function (g) { return { id: g[0], title: g[1], kind: g[2], url: g[3], cat: g[4], text: g[5], meta: g[6], media: g[7], group: g[8] }; });
  var by = {};
  GAMES.forEach(function (g) { by[g.id] = g; });
  var tile = function (id) { return '/brand/tiles/' + id + '.webp'; };
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  var calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var RECENT = 'warzone.recent';
  var recent = function () { try { return JSON.parse(localStorage.getItem(RECENT) || '[]').filter(function (i) { return by[i]; }); } catch (e) { return []; } };
  var played = function (id) { try { localStorage.setItem(RECENT, JSON.stringify([id].concat(recent().filter(function (i) { return i !== id; })).slice(0, 8))); } catch (e) { /* private mode */ } };

  var icon = function (g) { return '<a class="g" href="' + g.url + '" data-g="' + g.id + '"><img src="' + tile(g.id) + '" alt="" width="320" height="320" loading="lazy"><b>' + g.title + '</b><span>' + g.kind + '</span></a>'; };
  var poster = function (g) { return '<a class="p" href="' + g.url + '" data-g="' + g.id + '"><img src="' + (g.id === 'frontline' || g.id === 'fire-season' || g.cat === C ? tile(g.id) : '/brand/posters/' + g.id + '.jpg') + '" alt="" loading="lazy"' + (POS[g.id] ? ' style="object-position:' + POS[g.id] + '"' : '') + '><b>' + g.title + '</b></a>'; };
  var wide = function (g) { return '<a class="wide" href="' + g.url + '" data-g="' + g.id + '"><img src="' + tile(g.id) + '" alt="" loading="lazy"><div><b>' + g.title + '</b><span>' + g.text + '</span></div></a>'; };
  var POS = { 'safed-sagar': '38% 50%', 'fire-season': '70% 50%', stormbreakers: '53% 20%', ironhold: '66% 50%', samurai: '58% 50%' };

  /* ---- fill the shelves ---- */
  $$('[data-games]').forEach(function (el) {
    var q = el.getAttribute('data-games');
    var list = q === 'recent' ? recent().map(function (i) { return by[i]; }).filter(function (g) { return !el.hasAttribute('data-casino') || g.cat === C; })
      : q.indexOf(',') > 0 ? q.split(',').map(function (i) { return by[i]; })
      : GAMES.filter(function (g) { return g.cat === q || g.group === q; });
    el.innerHTML = list.map({ poster: poster, wide: wide }[el.getAttribute('data-as')] || icon).join('');
    if (q === 'recent') el.closest('section').hidden = !list.length;
  });
  $$('.wall').forEach(function (w) {
    var c = w.getAttribute('data-cat'), all = GAMES.filter(function (g) { return !c || g.cat === c; }), html = '';
    for (var col = 0; col < 5; col++) {
      html += '<div>';
      for (var k = 0; k < 7; k++) html += '<img src="' + tile(all[(col * (c ? 5 : 7) + k * 3) % all.length].id) + '" alt="" width="158" height="158">';
      html += '</div>';
    }
    w.innerHTML = html;
  });

  /* ---- arrows on wide screens ---- */
  $$('.rail').forEach(function (r) {
    var host = r.closest('.row');
    if (!host) return;
    var mk = function (dir) {
      var b = document.createElement('button');
      b.className = 'nudge' + (dir < 0 ? ' l' : '');
      b.setAttribute('aria-label', dir < 0 ? 'Scroll back' : 'Scroll on');
      b.tabIndex = -1;
      b.innerHTML = '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';
      b.onclick = function () { r.scrollBy({ left: dir * r.clientWidth * 0.8, behavior: calm ? 'auto' : 'smooth' }); };
      host.appendChild(b);
      return b;
    };
    var l = mk(-1), n = mk(1);
    var upd = function () { l.hidden = r.scrollLeft < 8 || !!host.querySelector('.say'); n.hidden = r.scrollLeft + r.clientWidth > r.scrollWidth - 8; };
    r.addEventListener('scroll', upd, { passive: true });
    addEventListener('resize', upd);
    upd();
  });

  /* ---- top bar and bottom tabs ---- */
  var top = $('.top');
  var tint = function () { top.classList.toggle('solid', scrollY > 30); };
  addEventListener('scroll', tint, { passive: true });
  tint();
  var action = $('#action');
  if (action && 'IntersectionObserver' in window) {
    new IntersectionObserver(function (es) {
      var on = es[0].isIntersecting;
      $$('[data-nav]').forEach(function (a) { if ((a.getAttribute('data-nav') === 'action') === on) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
    }, { rootMargin: '-35% 0px -45%' }).observe(action);
  }

  /* ---- game sheet ---- */
  var X = '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>';
  var sheet = document.createElement('dialog');
  sheet.className = 'sheet';
  sheet.setAttribute('aria-labelledby', 'sheet-t');
  document.body.appendChild(sheet);
  var open = function (g) {
    var still = g.media === 'shot' ? '/brand/shots/' + g.id + '.webp' : g.id === 'huntersub' ? tile(g.id) : '/brand/posters/' + g.id + '.jpg';
    sheet.innerHTML = '<div class="shot"><img src="' + still + '" alt="">' +
      (g.media === 'video' && !calm ? '<video src="/brand/video/' + g.id + '.mp4" poster="' + still + '" autoplay muted loop playsinline aria-hidden="true"></video>' : '') +
      '<button class="icb x" aria-label="Close">' + X + '</button></div>' +
      '<div class="in"><img class="ico" src="' + tile(g.id) + '" alt=""><div><h2 id="sheet-t">' + g.title + '</h2><div class="meta">' + g.cat + ' · ' + g.kind + '</div></div>' +
      '<a class="btn red" href="' + g.url + '" autofocus>Play game</a><p>' + g.text + '</p><p>' + g.meta + (g.cat === C ? ' · Free chips only' : '') + '</p></div>';
    $('.btn', sheet).addEventListener('click', function () { played(g.id); });
    $('.x', sheet).onclick = function () { sheet.close(); };
    sheet.showModal();
  };
  sheet.addEventListener('click', function (e) { if (e.target === sheet) sheet.close(); });
  sheet.addEventListener('close', function () { sheet.innerHTML = ''; });
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[data-g]');
    if (!a || e.metaKey || e.ctrlKey || e.shiftKey || e.button || !sheet.showModal) return;
    e.preventDefault();
    open(by[a.getAttribute('data-g')]);
  });

  /* ---- search ---- */
  var find = document.createElement('dialog');
  find.className = 'find';
  find.setAttribute('aria-label', 'Search games');
  find.innerHTML = '<form method="dialog"><input type="search" placeholder="Search games" aria-label="Search games" autocomplete="off" enterkeyhint="search"><button class="icb" aria-label="Close search">' + X + '</button></form><div class="grid"></div>';
  document.body.appendChild(find);
  var box = $('input', find), res = $('.grid', find);
  var look = function () {
    var q = box.value.trim().toLowerCase();
    var hit = GAMES.filter(function (g) { return !q || (g.title + ' ' + g.kind + ' ' + g.cat + ' ' + g.text).toLowerCase().replace('’', '').indexOf(q.replace(/['’]/g, '')) >= 0; });
    res.innerHTML = hit.map(icon).join('') || '<p class="none">No game matches that. Try “air”, “cards” or “slot”.</p>';
  };
  box.addEventListener('input', look);
  $('form', find).addEventListener('submit', function (e) { if (document.activeElement === box) { e.preventDefault(); var f = $('a', res); if (f && box.value) f.click(); } });
  $$('[data-search]').forEach(function (b) { b.addEventListener('click', function () { box.value = ''; look(); find.showModal(); box.focus(); }); });

  /* ---- chips, shared with the casino games ---- */
  var KEY = 'warzone.casino.chips.v1';
  var chips = function () { var n = 10000; try { var v = localStorage.getItem(KEY); if (v !== null && isFinite(+v)) n = +v; } catch (e) { /* private mode */ } return n; };
  var show = function () { $$('[data-chips]').forEach(function (e) { e.textContent = chips().toLocaleString('en-US'); }); };
  $$('[data-refill]').forEach(function (b) { b.addEventListener('click', function () { try { localStorage.setItem(KEY, String(chips() + 10000)); } catch (e) { /* private mode */ } show(); }); });
  addEventListener('storage', show);
  addEventListener('pageshow', show);
  show();
})();
