/* WARZONE suite: the game list, the shelves on both pages, the game sheet and search. */
(function () {
  var A = 'Action', R = 'Racing', T = 'Trains & Flight', S = 'Sports', V = 'Adventure & Strategy', K = 'Cards', C = 'Casino';
  // id, title, short label, where it lives, players and place, what it is, extra line, media
  var GAMES = [
    ['frontline', 'Frontline Operations', 'Story campaign', '/warzone-fpv.html', A, 'Fight through a first-person campaign across ground missions, then stay for the arcade modes.', '1 player · Touch, keyboard and mouse', 'video'],
    ['ironhold', 'Operation Ironhold', 'Tactical shooter', '/ironhold.html', A, 'Clear a container yard room by room with four weapons, tight corners and very little cover.', '1 player · Touch, keyboard and mouse', 'video'],
    ['fire-season', 'Fire Season', 'Air combat', '/fire-season.html', A, 'Take a carrier jet low over the islands, pick your targets and get home in one piece.', '1 player · Touch, keyboard and mouse', 'video'],
    ['safed-sagar', 'Safed Sagar', 'MiG-21 over Kargil', '/safed-sagar/', A, 'Fly the MiG-21 through the high valleys of Kargil in a salute to the Indian Air Force.', '1 player · Touch, keyboard and mouse', 'poster'],
    ['huntersub', 'Hunter Sub', 'Submarine', '/huntersub/', A, 'Stalk convoys from periscope depth. Read the bearing, lead the target, fire.', '1 player · Touch, keyboard and mouse', 'video'],
    ['last-rites', 'Last Rites', 'Fighting', '/last-rites/', A, 'Two fighters, one steelworks floor. Learn the moves, read your rival and finish the round.', '1 or 2 players · Touch, keyboard and gamepad', 'poster'],
    ['velocity-isle', 'Velocity Isle', 'Open-world racing', '/velocity-isle/', R, 'Explore a whole island at speed, or line up for a quick race. Drift, use nitro and outrun the police.', '1 player · Touch, keyboard and gamepad', 'poster'],
    ['voltline', 'Voltline', 'Combat racing', '/voltline/', R, 'Five rivals, five tracks and a gun on the roof. Drift to charge your nitro, then open fire.', '1 player · Touch, keyboard and gamepad', 'poster'],
    ['volt-4wd', 'Volt 4WD', 'Model car racing', '/volt-4wd/', R, 'Build a pocket-size electric racer and send it round neon tracks. Boost on the straights, hold on in the bends.', '1 player · Touch and keyboard', 'poster'],
    ['saltline', 'Saltline', 'Comic-book racing', '/saltline/', R, 'Eight cars, sunny coast roads and a drawn world. Drift, slipstream and climb the grid.', '1 player · Touch and keyboard', 'poster'],
    ['wave-riders', 'Wave Riders', 'Boat racing', '/wave-riders/', R, 'Real swell, real spray. Pick a boat, time your jumps and race out of the harbour.', '1 player · Touch and keyboard', 'poster'],
    ['akiyama-line', 'Akiyama Line', 'Train driving', '/akiyama-line/', T, 'Take a commuter train round a lake in autumn. Read the signals, brake early and stop right on the mark.', '1 player · Touch, keyboard and gamepad', 'poster'],
    ['skyward', 'Skyward', 'Free flight', '/skyward/', T, 'Fly a light aircraft between islands, thread the gates, then bring it home and land.', '1 player · Touch and keyboard', 'poster'],
    ['apex-descent', 'Apex Descent', 'Snowboarding', '/apex-descent/', S, 'Drop in, carve hard and throw tricks off every kicker on the way down a two-kilometre mountain.', '1 player · Touch and keyboard', 'poster'],
    ['felt-and-brass', 'Felt &amp; Brass', 'Billiards', '/felt-and-brass/', S, 'Pool in a candle-lit parlour. Pocket balls for chips, collect lucky relics and beat eight tables.', '1 player · Touch and mouse', 'poster'],
    ['whisker-valley', 'Whisker Valley', 'Wizard adventure', '/whisker-valley/', V, 'Walk a storybook valley with seven spells in your hands. Everything can be knocked down, and the cats do not mind.', '1 player · Touch, keyboard and mouse', 'poster'],
    ['castle-defense', 'Castle Defense', 'Tower defense', '/castle-defense/', V, 'Raise towers along the road and hold the gate for fifteen waves, on three battlefields.', '1 player · Touch, keyboard and mouse', 'poster'],
    ['meridian-line', 'Meridian Line', 'Space shooter', '/meridian-line/', V, 'Fly a fighter through three hostile worlds. Lock on, roll through the gunfire and bring down the core.', '1 player · Touch, keyboard and gamepad', 'poster'],
    ['hearts', 'Hearts', 'Trick-taking', '/cards/hearts/', K, 'Dodge every heart and the queen of spades, or take them all and shoot the moon.', '4 players · Solo against bots, or with friends by room code', 'shot'],
    ['spades', 'Spades', 'Trick-taking', '/cards/spades/', K, 'Bid your tricks with a partner, then make them. Spades are always trump.', '4 players · Solo against bots, or with friends by room code', 'shot'],
    ['klondike', 'Klondike', 'Solitaire', '/cards/klondike/', K, 'The solitaire everyone knows, with a fresh deal every day.', '1 player · New deal every day', 'shot'],
    ['spider', 'Spider', 'Solitaire', '/cards/spider/', K, 'Two decks, ten columns. Build runs from king to ace and clear them off.', '1 player · New deal every day', 'shot'],
    ['gin', 'Gin Rummy', 'Rummy', '/cards/gin/', K, 'Build sets and runs, then knock before your rival does.', '2 players · Solo against bots, or with friends by room code', 'shot'],
    ['wild', 'Wild', 'Shedding', '/cards/wild/', K, 'Match colours, stack the penalties and be first to empty your hand.', '2 to 4 players · Solo against bots, or with friends by room code', 'shot'],
    ['eights', 'Crazy Eights', 'Shedding', '/cards/eights/', K, 'Follow suit or rank. An eight goes on anything and changes the suit.', '2 to 6 players · Solo against bots, or with friends by room code', 'shot'],
    ['freecell', 'FreeCell', 'Solitaire', '/cards/freecell/', K, 'Every card is face up and four free cells help you out. Pure planning.', '1 player · New deal every day', 'shot'],
    ['cribbage', 'Cribbage', 'Pegging', '/cards/cribbage/', K, 'Count fifteens, pairs and runs, and race your pegs to 121.', '2 players · Solo against bots, or with friends by room code', 'shot'],
    ['euchre', 'Euchre', 'Trick-taking', '/cards/euchre/', K, 'Fast tricks for two teams, with jacks as the top trumps.', '4 players · Solo against bots, or with friends by room code', 'shot'],
    ['president', 'President', 'Climbing', '/cards/president/', K, 'Shed your hand first and wear the crown. The loser pays tribute.', '4 to 8 players · Solo against bots, or with friends by room code', 'shot'],
    ['ratscrew', 'Rat Screw', 'Slap game', '/cards/ratscrew/', K, 'Flip, watch and slap the pile before anyone else.', '2 to 4 players · Solo against bots, or with friends by room code', 'shot'],
    ['blitz', 'Blitz', 'Draw and knock', '/cards/play/', K, 'Get as close to 31 in one suit as you can, then knock.', '2 to 4 players · Solo against bots, or with friends by room code', 'shot'],
    ['pinochle', 'Pinochle', 'Trick-taking', '/cards/pinochle/', K, 'Bid, lay down your melds and win tricks with a double deck.', '4 players · Solo against bots, or with friends by room code', 'shot'],
    ['ohhell', 'Oh Hell', 'Trick-taking', '/cards/ohhell/', K, 'Call exactly how many tricks you will take. One too many costs you.', '3 to 7 players · Solo against bots, or with friends by room code', 'shot'],
    ['durak', 'Durak', 'Attack and defend', '/cards/durak/', K, 'Beat every attack. The last player holding cards is the fool.', '2 to 6 players · Solo against bots, or with friends by room code', 'shot'],
    ['palace', 'Palace', 'Shedding', '/cards/palace/', K, 'Clear your hand, then the cards on the table, then the ones you cannot see.', '2 to 6 players · Solo against bots, or with friends by room code', 'shot'],
    ['scopa', 'Scopa', 'Capture', '/cards/scopa/', K, 'Match the values to sweep the table in this Italian classic.', '2 to 6 players · Solo against bots, or with friends by room code', 'shot'],
    ['spite', 'Spite &amp; Malice', 'Race', '/cards/spite/', K, 'Empty your payoff pile before your rival empties theirs.', '2 to 4 players · Solo against bots, or with friends by room code', 'shot'],
    ['golf', 'Golf', 'Solitaire', '/cards/golf/', K, 'One up or one down. Clear the seven columns onto a single pile.', '1 player · New deal every day', 'shot'],
    ['pyramid', 'Pyramid', 'Solitaire', '/cards/pyramid/', K, 'Pair cards that add up to thirteen and take the pyramid apart.', '1 player · New deal every day', 'shot'],
    ['tripeaks', 'TriPeaks', 'Solitaire', '/cards/tripeaks/', K, 'Run up and down the ranks to clear all three peaks.', '1 player · New deal every day', 'shot'],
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
  var poster = function (g) { return '<a class="p" href="' + g.url + '" data-g="' + g.id + '"><img src="' + (g.id === 'frontline' || g.id === 'fire-season' || g.media === 'shot' ? tile(g.id) : '/brand/posters/' + g.id + '.jpg') + '" alt="" loading="lazy"' + (POS[g.id] ? ' style="object-position:' + POS[g.id] + '"' : '') + '><b>' + g.title + '</b></a>'; };
  var wide = function (g) { return '<a class="wide" href="' + g.url + '" data-g="' + g.id + '"><img src="' + tile(g.id) + '" alt="" loading="lazy"><div><b>' + g.title + '</b><span>' + g.text + '</span></div></a>'; };
  var POS = { 'safed-sagar': '38% 50%', 'fire-season': '70% 50%', ironhold: '66% 50%', samurai: '58% 50%' };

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
    var c = w.getAttribute('data-cat'), all = [], html = '';
    /* on the main page, one from each section in turn, so no section crowds out the rest */
    var sets = (c ? [c] : [A, C, R, V, K, S, T]).map(function (k) { return GAMES.filter(function (g) { return g.cat === k; }); });
    for (var n = 0; all.length < 35; n++) { var set = sets[n % sets.length]; all.push(set[(Math.floor(n / sets.length) * (c || set.length < 3 ? 1 : 2) + (c ? 0 : n % sets.length)) % set.length]); }
    for (var col = 0; col < 5; col++) {
      html += '<div>';
      for (var k = 0; k < 7; k++) html += '<img src="' + tile(all[c ? (col * 5 + k * 3) % GAMES.filter(function (g) { return g.cat === c; }).length : col * 7 + (k + col * 2) % 7].id) + '" alt="" width="158" height="158">';
      html += '</div>';
    }
    w.innerHTML = html;
  });

  /* ---- the featured slideshow on the home page ----
     Safed Sagar always opens it. The other places go to the best-looking games in LOOKERS: a new line-up every day, by itself.
     To feature another game, add its id to LOOKERS and a 1600 x 900 picture at brand/hero/<id>.webp. */
  var STAR = 'safed-sagar', EACH = 3000, PLACES = 5;
  var LOOKERS = ['last-rites', 'akiyama-line', 'whisker-valley', 'volt-4wd', 'meridian-line', 'apex-descent', 'felt-and-brass', 'saltline'];
  // where to centre the picture on a phone, which only shows the middle part of it
  var FOCUS = { 'last-rites': 50, 'akiyama-line': 86, 'whisker-valley': 54, 'volt-4wd': 72, 'meridian-line': 66, 'apex-descent': 72, 'felt-and-brass': 56, saltline: 50 };
  $$('.show').forEach(function (el) {
    var now = new Date(), day = Math.floor(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) / 864e5);
    var list = [STAR];
    for (var i = 0; i < PLACES; i++) list.push(LOOKERS[(day * PLACES + i) % LOOKERS.length]);
    var box = $('.slides', el);
    list.slice(1).forEach(function (id) {
      var g = by[id];
      box.insertAdjacentHTML('beforeend', '<div class="slide" role="group" aria-roledescription="slide" aria-label="' + g.title + '"><img data-src="/brand/hero/' + id + '.webp" alt="" width="1600" height="900" style="object-position:' + (FOCUS[id] || 50) + '% 50%"><a class="over" href="' + g.url + '" data-g="' + id + '" aria-label="About ' + g.title + '"></a>' +
        '<div class="cap"><h2>' + g.title + '</h2><p class="kind">' + g.kind + '</p><p class="txt">' + g.text + '</p><a class="btn red" href="' + g.url + '" data-play="' + id + '">Play now</a></div></div>');
    });
    var bar = document.createElement('div');
    bar.className = 'dots';
    bar.innerHTML = '<button class="hold"></button>' + list.map(function (id) { return '<button class="dot" aria-label="Show ' + by[id].title + '"><i></i></button>'; }).join('');
    el.appendChild(bar);
    var slides = $$('.slide', box), dots = $$('.dot', bar), hold = $('.hold', bar), at = 0, timer = 0, stopped = calm, near = true, turn = 0;
    var PAUSE = '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M8 5v14M16 5v14" stroke="currentColor" stroke-width="3.4" stroke-linecap="round"/></svg>';
    var GO = '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M8 5l11 7-11 7z" fill="currentColor"/></svg>';
    var load = function (n) { var m = $('img', slides[n]); if (m.dataset.src) { m.src = m.dataset.src; delete m.dataset.src; } return m; };
    var next = function (n) { return (n + slides.length) % slides.length; };
    // the 3 seconds only count while someone can see the slideshow
    var idle = function () { return stopped || !near || document.hidden || !!$('dialog[open]') || !!el.querySelector('.slides :focus-visible'); };
    var run = function () {
      clearTimeout(timer);
      var wait = idle();
      dots.forEach(function (d, n) { d.className = 'dot' + (n === at ? ' on' : ''); if (n === at) d.setAttribute('aria-current', 'true'); else d.removeAttribute('aria-current'); });
      el.classList.toggle('still', wait);
      hold.innerHTML = stopped ? GO : PAUSE;
      hold.setAttribute('aria-label', stopped ? 'Play the slideshow' : 'Pause the slideshow');
      if (wait) return;
      void dots[at].offsetWidth; // start the line again from nothing
      dots[at].classList.add('go');
      load(next(at + 1));
      timer = setTimeout(function () { go(at + 1); }, EACH);
    };
    var go = function (n) {
      n = next(n);
      var mine = ++turn, m = load(n);
      clearTimeout(timer);
      var show = function () {
        if (mine !== turn) return;
        at = n;
        slides.forEach(function (s, k) { s.classList.toggle('on', k === at); s.inert = k !== at; });
        run();
      };
      // never fade to a picture that has not arrived; one that cannot be loaded is passed over
      if (m.complete && m.naturalWidth) show();
      else if (m.decode) m.decode().then(show, function () { if (mine === turn && !m.naturalWidth && n !== 0) go(n + 1); else show(); });
      else show();
    };
    slides.forEach(function (s, k) { s.inert = k !== 0; });
    dots.forEach(function (d, n) { d.onclick = function () { go(n); }; });
    hold.onclick = function () { stopped = !stopped; run(); };
    var x0 = null, y0 = 0, swiped = false;
    box.addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; swiped = false; }, { passive: true });
    box.addEventListener('touchend', function (e) {
      if (x0 === null) return;
      var dx = e.changedTouches[0].clientX - x0, dy = e.changedTouches[0].clientY - y0;
      x0 = null;
      if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.4) { swiped = true; go(at + (dx < 0 ? 1 : -1)); }
    }, { passive: true });
    box.addEventListener('click', function (e) { if (swiped) { e.preventDefault(); e.stopPropagation(); swiped = false; } }, true);
    $$('[data-play]', box).forEach(function (a) { a.addEventListener('click', function () { played(a.getAttribute('data-play')); }); });
    document.addEventListener('visibilitychange', run);
    document.addEventListener('close', function () { setTimeout(run); }, true);
    document.addEventListener('click', function () { setTimeout(function () { if ($('dialog[open]')) run(); }); });
    box.addEventListener('focusin', run);
    box.addEventListener('focusout', function () { setTimeout(run); });
    if ('IntersectionObserver' in window) new IntersectionObserver(function (es) { var on = es[es.length - 1].intersectionRatio > 0.3; if (on !== near) { near = on; run(); } }, { threshold: [0, 0.3, 0.6] }).observe(el);
    run();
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
  // the phone's tab bar slides along with the page
  var follow = function (a) { var t = a.closest('.tabs'); if (t) t.scrollTo({ left: a.offsetLeft - (t.clientWidth - a.offsetWidth) / 2, behavior: calm ? 'auto' : 'smooth' }); };
  if ($('.tabs [aria-current]')) follow($('.tabs [aria-current]'));
  var shelves = $$('.shelf[id]').filter(function (s) { return $('[data-nav="' + s.id + '"]'); });
  if (shelves.length && 'IntersectionObserver' in window) {
    var seen = {};
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { seen[e.target.id] = e.isIntersecting; });
      var on = shelves.filter(function (s) { return seen[s.id]; })[0];
      $$('[data-nav]').forEach(function (a) { if (a.getAttribute('data-nav') === (on ? on.id : 'home')) { a.setAttribute('aria-current', 'page'); follow(a); } else a.removeAttribute('aria-current'); });
    }, { rootMargin: '-45% 0px -45%' });
    shelves.forEach(function (s) { io.observe(s); });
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
    res.innerHTML = hit.map(icon).join('') || '<p class="none">No game matches that. Try “racing”, “strategy” or “solitaire”.</p>';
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
