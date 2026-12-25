#!/usr/bin/env python3
"""usage: python3 build.py <saltline checkout> <output folder>
Writes the suite build of Saltline: local library and fonts, no links out,
and phone controls that leave the road clear."""
import re, sys, pathlib
src, out = map(pathlib.Path, sys.argv[1:3])
s = (src / 'index.html').read_text('utf8')
def sub(a, b, n=1):
    global s
    assert s.count(a) >= 1, a[:80]
    s = s.replace(a, b)
s = re.sub(r'<meta property="og:[^>]*>\n|<meta name="twitter[^>]*>\n|<link rel="apple-touch-icon"[^>]*>\n|<link rel="preconnect"[^>]*>\n?|<link rel="manifest"[^>]*>\n', '', s)
s = re.sub(r'<link rel="stylesheet" href="https://fonts[^>]*>', '''<style>
@font-face{font-family:Anybody;src:url(fonts/anybody.woff2) format("woff2");font-weight:100 900;font-stretch:50% 150%;font-style:normal;font-display:swap}
@font-face{font-family:Anybody;src:url(fonts/anybody-italic.woff2) format("woff2");font-weight:100 900;font-stretch:50% 150%;font-style:italic;font-display:swap}
@font-face{font-family:Figtree;src:url(fonts/figtree.woff2) format("woff2");font-weight:300 900;font-display:swap}
</style>''', s)
sub('https://cdn.jsdelivr.net/npm/three@0.158.0/build/three.min.js', 'vendor/three.min.js')
if 'viewport-fit' not in s: s = re.sub(r'(<meta name="viewport" content="[^"]*)"', r'\1,viewport-fit=cover"', s)
# phone: readouts in the corners, thumbs at the edges, speed small at the top
sub('@media(prefers-reduced-motion:reduce)', '''body.touch{--sl:max(14px,env(safe-area-inset-left));--sr:max(14px,env(safe-area-inset-right));--sb:max(14px,env(safe-area-inset-bottom))}
body.touch #pos{left:var(--sl);top:8px;font-size:46px;-webkit-text-stroke-width:7px}body.touch #pos small{font-size:18px}
body.touch #order{display:none}
body.touch #clock{right:var(--sr);top:10px;min-width:0;padding:6px 11px}body.touch #clock .num{font-size:17px}body.touch #clock div{font-size:12px}body.touch #best{display:none}
body.touch #map{right:var(--sr);top:70px;width:74px;height:66px;opacity:.9}
body.touch #gauge{left:50%;right:auto;bottom:12px;transform:translateX(-50%);text-align:center}body.touch #kmh{font-size:34px;-webkit-text-stroke-width:7px}body.touch #gauge small{font-size:12px;padding:2px 6px}body.touch #tank{width:132px;height:13px;padding:3px;margin:5px auto 0}body.touch #tank .fl{width:20px;height:20px;top:-4px}
body.touch #pz{left:calc(var(--sl) + 92px);top:10px;transform:none;min-width:42px;min-height:42px;width:42px;border-radius:50%;background:#0b3440b0;color:#fff}
body.touch #lights{top:9%;padding:8px 12px;gap:8px}body.touch #lights i{width:28px;height:28px}
body.touch #msg{font-size:clamp(26px,5vw,44px);-webkit-text-stroke-width:8px;top:20%}
#touch{padding:0 var(--sr) var(--sb) var(--sl)}
#touch button{background:#0b344059;color:#fff;box-shadow:inset 0 0 0 2px #ffffff8c;font-size:12px}#touch button.on{background:var(--lemon);color:var(--ink)}
#touch #tl,#touch #tr{width:72px;height:72px}#touch #tk{width:56px;height:56px}#touch #tb{width:64px;height:64px;margin-bottom:58px}#touch #td{width:80px;height:80px;margin:0 -30px 0 -4px;order:3}
#touch div:last-child{gap:8px;padding-right:30px}#touch #tk .i{width:22px;height:22px}
body.touch #title p{font-size:14px}
@media(max-height:560px){.scr{padding-left:var(--sl,16px);padding-right:var(--sr,16px)}#setup{align-items:stretch!important;overflow:hidden}#setup .panel{max-height:100%;overflow:auto;align-content:end}#garage{width:30vw!important;align-self:end}#event{align-self:end}#result .panel,#pause .panel,#help .panel{padding:14px;gap:8px}td{padding:4px 8px}#pause .panel{grid-template-columns:1fr 1fr}#pause h2{grid-column:1/-1;font-size:26px}#pause button{min-height:44px}#pause .go{font-size:18px}}
@media(max-height:560px){#help .panel{font-size:14px;line-height:1.3}#help h2{font-size:24px}#help dl{gap:3px 14px}}
@media(prefers-reduced-motion:reduce)''')
# one thumb steers: slide between the two arrows without lifting
sub("for(const[i,k]of[['tl','l'],['tr','r'],['tk','k'],", '''{const pad=$('tl').parentNode;let id=null;const set=v=>{TI.l=v<0?1:0;TI.r=v>0?1:0;$('tl').classList.toggle('on',v<0);$('tr').classList.toggle('on',v>0)};
 const at=e=>{const r=pad.getBoundingClientRect();set(e.clientX<r.left+r.width/2?-1:1)};
 pad.style.pointerEvents='auto';pad.style.touchAction='none';
 pad.addEventListener('pointerdown',e=>{e.preventDefault();id=e.pointerId;pad.setPointerCapture(id);at(e)});pad.addEventListener('pointermove',e=>{if(e.pointerId===id)at(e)});
 for(const n of['pointerup','pointercancel','lostpointercapture'])pad.addEventListener(n,e=>{if(e.pointerId===id){id=null;set(0)}})}
for(const[i,k]of[['tk','k'],''')
sub("addEventListener('touchstart',()=>document.body.classList.add('touch')", "if(matchMedia('(hover:none) and (pointer:coarse)').matches)document.body.classList.add('touch');addEventListener('touchstart',()=>document.body.classList.add('touch')")
assert not re.search(r'https?://(?!www\.w3\.org)', s)
out.mkdir(parents=True, exist_ok=True)
(out / 'index.html').write_text(s, 'utf8')
