#!/usr/bin/env python3
"""usage: python3 build.py <skyward checkout> <output folder>
Adds the pause menu and phone controls, and loads three.js from the site."""
import re, sys, pathlib
here = pathlib.Path(__file__).parent
s = (pathlib.Path(sys.argv[1]) / 'index.html').read_text('utf8')
def sub(a, b):
    global s
    assert a in s, a[:80]
    s = s.replace(a, b)
sub('https://unpkg.com/three@0.161.0/build/three.module.js', './vendor/three.module.min.js')
sub('https://unpkg.com/three@0.161.0/examples/jsm/', './vendor/')
sub('user-scalable=no"', 'user-scalable=no, viewport-fit=cover"')
sub('</style>', (here / 'touch.css').read_text() + '</style>')
sub('<div class="go">PRESS ANY KEY TO FLY</div>', '''<p class="tch">Left thumb flies: pull down to climb, push up to dive.<br>Slide the bar on the right for speed.</p>
    <div class="pick"><button type="button" class="main" id="sGates">Fly the gates</button><button type="button" id="sMission">Take a mission</button></div>''')
s = re.sub(r'<div class="sub"( style="letter-spacing:2px)', r'<div class="sub key"\1', s)
sub('<b>R</b> to reset &nbsp;&middot;&nbsp; <b>L</b> to close</span>', '<b>R</b> to reset &nbsp;&middot;&nbsp; <b>L</b> to close</span><button type="button" id="lgClose">Close</button><button type="button" id="lgReset">Reset</button>')
sub('<div id="flash"></div>', '''<div id="stick"><i><u></u></i></div>
<div id="gas"><i></i><b>0%</b></div>
<button type="button" id="brakeBtn" hidden>Brake</button>
<button type="button" id="viewBtn" aria-label="Change view"><svg viewBox="0 0 24 24"><path d="M3 8h4l2-3h6l2 3h4v11H3z"/><circle cx="12" cy="13" r="3.4"/></svg></button>
<button type="button" id="menuBtn" aria-label="Pause"><svg viewBox="0 0 24 24"><path d="M8 5v14M16 5v14"/></svg></button>
<div id="menu" role="dialog" aria-label="Paused"><div><h2>Paused</h2>
<button type="button" class="main" id="mGo">Resume</button><button type="button" id="mMission">New mission</button>
<button type="button" id="mGates">New gate course</button><button type="button" id="mBack">Back in the air</button>
<button type="button" id="mLog">Logbook</button><button type="button" id="mSound">Sound: on</button><button type="button" id="mInv" style="grid-column:1/-1">Stick up: dive</button></div></div>

<div id="flash"></div>''')
sub('ANY OTHER KEY CANCELS`', 'ANY OTHER KEY CANCELS<span class="ans"><button type="button" class="yes">Yes</button><button type="button">No</button></span>`')
sub('const keys = new Set();', 'const keys = new Set();\nconst stick = { x: 0, y: 0 };\nlet paused = false;')
sub("const pitchIn = held('KeyS') - held('KeyW');", """let pitchIn = held('KeyS') - held('KeyW');""")
sub("let   rollIn  = held('KeyA') - held('KeyD');", "let   rollIn  = held('KeyA') - held('KeyD');")
# A thumb sets an attitude rather than a rate: let go and the wings and nose come level.
sub("  if (rollIn === 0) rollIn = -right.y", """  if (document.body.classList.contains('touch') && !rollIn && !pitchIn && up.y > 0) {
    const lim = (v) => Math.max(-1, Math.min(1, v));
    rollIn = lim((-stick.x * 0.84 - right.y) * 2.4);
    pitchIn = lim((stick.y * 0.55 - fwd.y) * 2.2 + Math.abs(right.y) * 0.25);
  }
  if (rollIn === 0) rollIn = -right.y""")
sub("- (held('KeyD') + held('KeyE'));", "- (held('KeyD') + held('KeyE')) - stick.x;")
sub("state.speed > TAKEOFF_SPEED && held('KeyS')", "state.speed > TAKEOFF_SPEED && (held('KeyS') || stick.y > 0.3)")
sub("if (!state.started) { startGame(); return; }", "if (!state.started) { startGame(); return; }\n  if (paused) return;")
sub("startEl.addEventListener('click', startGame);", '')
sub("renderer.setPixelRatio(Math.min(devicePixelRatio, 2));", "const PHONE = matchMedia('(hover:none) and (pointer:coarse)').matches;\nrenderer.setPixelRatio(Math.min(devicePixelRatio, PHONE ? 1.5 : 2));")
sub("sun.shadow.mapSize.set(2048, 2048);", "sun.shadow.mapSize.set(PHONE ? 1024 : 2048, PHONE ? 1024 : 2048);")
sub("  requestAnimationFrame(tick);\n", "  requestAnimationFrame(tick);\n  if (paused) return;\n  touchFrame();\n")
i = s.rindex('// Dev handle'); s = s[:i] + (here / 'touch.js').read_text() + '\n' + s[i:]
assert not re.search(r'https?://(?!www\.w3\.org)', s)
out = pathlib.Path(sys.argv[2]); out.mkdir(parents=True, exist_ok=True)
(out / 'index.html').write_text(s, 'utf8')
