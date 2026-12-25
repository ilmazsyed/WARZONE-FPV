# Own synthesised sounds and music for the card room. Usage: python3 -I cardsnd.py <public/audio> [sfx|music name...]
import numpy as np,sys,os,subprocess,wave,io,glob,hashlib
from numpy.fft import rfft,irfft
SR=44100;OUT=sys.argv[1]
def bp(x,lo,hi,s=.4):
  f=np.fft.rfftfreq(len(x),1/SR);g=1/(1+(lo/np.maximum(f,1))**(2/s))/(1+(f/hi)**(2/s));return irfft(rfft(x)*g,len(x))
def T(d):return np.arange(int(d*SR))/SR
def save(path,x,peak,br):
  x=np.asarray(x,float);x=x/max(np.abs(x).max(),1e-9)*peak;st=x.ndim>1;n=min(len(x),int(.006*SR));fd=np.linspace(1,0,n);x[-n:]=x[-n:]*(fd[:,None] if st else fd)
  b=io.BytesIO();w=wave.open(b,'wb');w.setnchannels(2 if st else 1);w.setsampwidth(2);w.setframerate(SR);w.writeframes((x*32767).astype('<i2').tobytes());w.close()
  c=['-c:a','aac'] if path.endswith('m4a') else ['-c:a','libmp3lame'];subprocess.run(['ffmpeg','-y','-v','error','-i','-',*c,'-b:a',br,'-map_metadata','-1',path],input=b.getvalue(),check=True)
def hz(m):return 440*2**((m-69)/12)
def mallet(m,d=.9,v=1,h=((1,1,1),(4,.28,.25),(9.2,.08,.1))):
  t=T(d);return v*sum(a*np.sin(2*np.pi*hz(m)*k*t)*np.exp(-t/(d*.32*q)) for k,a,q in h)*np.minimum(t/.002,1)
def bell(m,d=1.2,v=1):return mallet(m,d,v,((1,1,1),(2.01,.5,.7),(3.9,.3,.35),(6.7,.12,.2)))
def pluck(m,d=1.6,v=1,br=1.):
  t=T(d);f=hz(m);x=np.zeros(len(t))
  for k in range(1,14):
    if f*k>9000:break
    x+=np.sin(2*np.pi*f*k*(1+.00012*k*k)*t+k)*(1/k**(1.5/br))*np.sin(np.pi*k*.21)*np.exp(-t*(1.6+.7*k+f/500))
  return v*x*np.minimum(t/.003,1)
def ep(m,d=1.8,v=1):
  t=T(d);f=hz(m);return v*np.sin(2*np.pi*f*t+(1.1*np.exp(-t/.35))*np.sin(2*np.pi*f*t)+.25*np.exp(-t/.05)*np.sin(2*np.pi*f*7*t))*np.exp(-t/(d*.4))*np.minimum(t/.004,1)*np.minimum((d-t)/.05,1)
def reed(m,d,v=1):
  t=T(d);f=hz(m);x=sum(np.sin(2*np.pi*f*k*t*(1+c)+k)/k**1.4 for k in(1,2,3,4,5,6) for c in(0,.0035));return v*.5*x*np.minimum(t/.05,1)*np.minimum((d-t)/.08,1)*(1+.08*np.sin(2*np.pi*5*t))
def pad(ms,d,v=1):
  t=T(d);x=np.zeros((len(t),2))
  for i,m in enumerate(ms):
    for c,s in((-.002,0),(.002,1)):
      f=hz(m)*(1+c);x[:,s]+=np.sin(2*np.pi*f*t+i)+.35*np.sin(2*np.pi*2*f*t+i*2)+.12*np.sin(2*np.pi*3*f*t)
  return v*x*(np.minimum(t/(d*.25),1)*np.minimum((d-t)/(d*.25),1))[:,None]
# ---------- effects ----------
def sfx(names):
  for p in names:
    rel=os.path.relpath(p,OUT);n=os.path.basename(p).rsplit('.',1)[0];rng=np.random.default_rng(int(hashlib.md5(rel.encode()).hexdigest()[:8],16))
    nz=lambda d:rng.standard_normal(int(d*SR));v=.7
    def mix(d,*parts):
      o=np.zeros(int(d*SR))
      for at,x in parts:
        k=int(at*SR);m=min(len(x),len(o)-k)
        if m>0:o[k:k+m]+=x[:m]
      return o
    def swish(d=.18,lo=900,hi=6000,v=1,up=False):
      t=T(d);e=np.sin(np.pi*(t/d)**(1.6 if up else .55))**2;return v*bp(nz(d),lo,hi)*e*3
    def tap(d=.12,f=190,v=1):t=T(d);return v*(np.sin(2*np.pi*f*t*(1-.25*t/d))*np.exp(-t/.018)+1.6*bp(nz(d),700,4200)*np.exp(-t/.007))
    def knock(v=1,f=165):t=T(.2);return v*(np.sin(2*np.pi*f*t)*np.exp(-t/.03)+.6*np.sin(2*np.pi*f*2.76*t)*np.exp(-t/.014)+.9*bp(nz(.2),300,2200)*np.exp(-t/.01))
    def boom(d=2,f=52,v=1):t=T(d);return v*(np.sin(2*np.pi*(f*t+1.6*(1-np.exp(-t/.05))))*np.exp(-t/(d*.22))+.9*bp(nz(d),60,900)*np.exp(-t/.12))
    def chip(v=1):t=T(.16);f=rng.uniform(3600,4400);return v*(sum(np.sin(2*np.pi*f*k*t)*np.exp(-t/q)*a for k,a,q in((1,.6,.022),(1.47,.45,.015),(2.1,.25,.01)))+.6*bp(nz(.16),1500,7000)*np.exp(-t/.004))
    def arp(ms,g=.07,d=.6,i=mallet,v=1):return mix(g*len(ms)+d,*[(k*g,i(m,d,v)) for k,m in enumerate(ms)])
    def gliss(a,b,d,v=1):t=T(d);f=hz(a+(b-a)*t/d);return v*np.sin(2*np.pi*np.cumsum(f)/SR)*np.sin(np.pi*t/d)**.7
    def flutter(k,span,acc=.0):
      return mix(span+.3,*[(span*(1-(1-i/k)**(1+acc)),tap(.07,240,rng.uniform(.5,1))) for i in range(k)])
    C=[60,64,67,72,76,79,84]
    if n in('card-draw-stock','card-draw-discard','card-discard-flight','president-exchange-swish','poker-fold','crib-slide','skip-swipe','president-pass'):x=swish(.2 if 'draw' in n else .24,1100,6500);v=.45
    elif n in('deal-card','card-flip','euchre-dealer-pickup','flip-down'):x=mix(.26,(0,swish(.13,1300,7000,.9)),(.1,tap(.1,230,.8)));v=.5
    elif n in('card-land-table','tripeaks-play','freecell-park','spider-row-deal','president-set-slam','durak-beat','hearts-queen-drop'):x=mix(.4,(0,tap(.16,{'president-set-slam':110,'durak-beat':130,'hearts-queen-drop':105}.get(n,185))),*([(i*.045+.05,tap(.08,210,.6)) for i in range(7)] if n=='spider-row-deal' else []));v=.6
    elif n in('stock-shuffle',):x=np.concatenate([flutter(26,.6),mix(.6,(.05,swish(.3,900,5000,.8)),(.33,tap(.1,170)))]);v=.55
    elif 'pickup' in n or n in('draw-stack','euchre-trick-collect','hearts-trick-sweep','scoop','president-pile-clear','hearts-pass-commit','durak-transfer'):x=mix(.55,(0,swish(.3,700,4800,1,True)),*[(.03+i*.05,tap(.07,220,.45)) for i in range(5)]);v=.5
    elif n in('knock-thud','gin-knock-rap','go-knock','poker-check'):x=mix(.45,(0,knock()),*([(.13,knock(.9))] if n!='knock-thud' else []));v=.75
    elif n in('clock-tick','cue-tick-clock','cue-tick-clave','window-open'):x=mix(.12,(0,tap(.1,1500 if 'clave' not in n else 2300,.7)),(0,mallet(96 if 'clave' not in n else 100,.1,.6)));v=.4
    elif n in('ui-press','peg-move'):x=mix(.14,(0,mallet(84,.12,.8)),(0,tap(.05,500,.4)));v=.32
    elif n in('turn-ready','life-chip-loss','color-select'):x={'turn-ready':arp([79,84],.09,.35),'color-select':arp([76,81],.06,.3),'life-chip-loss':mix(.8,(0,chip()),(.07,chip(.7)),(.1,gliss(70,58,.35,.6)))}[n];v=.45
    elif 'chips' in n or n in('poker-pot','poker-award'):x=mix(.6,*[(i*.045,chip(rng.uniform(.5,1))) for i in range({'poker-chips-soft':2,'poker-chips-hard':4}.get(n,8))]);v=.5
    elif 'voice' in rel: # short called-out phrases, played on a bell
      ph={'red':[72],'yellow':[76],'green':[79],'blue':[83],'wild':[72,76,79,83,88],'draw-two':[67,67],'draw-four':[67,67,67,67],'skip':[79,72],'reverse':[79,76,72,76,79],'last-card':[84,84,91],'stacked':[60,67,72],'cue-voice-a':[84,79],'cue-voice-b':[79,84],'cue-voice-c':[76,84],'cue-voice-d':[84,76],'cue-voice-e':[72,79,84],'cue-voice-f':[84,79,72]}[n];x=arp(ph,.1,.5,bell);v=.5
    elif 'boom' in n:x=boom(2.4,{'a':52,'b':44,'c':60,'d':48,'e':56}[n[-1]])+0;x=x+mix(2.4,(0,bell(36+'abcde'.index(n[-1])*2,2.3,.18)));v=.85
    elif 'flutter' in n or 'riffle' in n or 'cascade' in n:x=flutter(46 if 'full' in n else 30,2.6 if 'full' in n else 1.4,.5);x=mix(len(x)/SR+.5,(0,x),(len(x)/SR-.25,boom(.7,70,1.1) if 'drama' in n else tap(.2,120,1.4)));v=.65
    elif n=='cue-end-gong':t=T(2.2);x=sum(np.sin(2*np.pi*98*k*t+k)*np.exp(-t/(1.1/k**.4))/k**.6 for k in(1,1.48,2.11,2.74,3.6,4.9))*np.minimum(t/.01,1)
    elif n=='cue-end-horn':x=mix(1.8,(0,reed(60,1.5)),(0,reed(64,1.5)),(0,reed(67,1.5)));v=.55
    elif n=='cue-end-bell' or n=='cards-time-up':x=arp([88,88,88],.22,1.2,bell);v=.55
    elif n in('burn','blitz-burst','gin-burst','wild-surge'):d=1.1;t=T(d);x=mix(1.9,(0,gliss(48,84,.35,.35)),(0,swish(.35,500,7000,1,True)),(.33,boom(1.2,66,1)),(.33,arp([72,79,84,88],.04,.7,bell,.35)));v=.75
    elif n=='reverse-whoosh':x=np.concatenate([swish(.35,500,3500,1,True),swish(.4,700,6000)]);v=.55
    elif n in('challenge','slap-win'):x=mix(.35,(0,tap(.2,120,1.3)),*([(.05,arp([79,84],.06,.2,mallet,.7))] if n=='slap-win' else []));v=.7
    elif any(k in n for k in('lose','bust','scum','skunk','euchre-sting','undercut','mislap','caught','pinochle-set','broken','euchre-pass')):x=arp([67,63,60,55] if 'lose' in n else [64,60,57],.16 if 'lose' in n else .09,.7,pluck);v=.6
    elif any(k in n for k in('win-celeb','fanfare','moon-shoot','big-gin','crown','flourish','hole-out','suit-clear')):x=arp(C if 'win' in n else C[2:],.09 if 'win' in n else .07,1.5 if 'win' in n else .7,bell);v=.6
    elif any(k in n for k in('score','fifteen','pair','run','thirtyone','reveal','meld','bid','home','king','chime','trump','order','alone','comeback','blinds','board','heart')):
      s=rng.choice([0,2,4,5,7]);k=4 if 'run' in n else 2 if n.endswith(('pair','bid','home')) else 3;x=arp([72+s+i for i in(0,4,7,12)][:k],.06,.4);v=.5
    else:print('no recipe',rel);x=arp([72,76],.07,.3);v=.45
    save(p,x,v,'96k' if p.endswith('m4a') else '80k')
# ---------- music ----------
CH={'':(0,4,7),'m':(0,3,7),'7':(0,4,7,10),'M7':(0,4,7,11),'m7':(0,3,7,10),'6':(0,4,7,9),'m9':(0,3,7,10,14),'9':(0,4,7,10,14),'M9':(0,4,7,11,14)}
N={'C':0,'Db':1,'D':2,'Eb':3,'E':4,'F':5,'Gb':6,'G':7,'Ab':8,'A':9,'Bb':10,'B':11}
def ch(s):
  r=s[:2] if s[:2] in N else s[:1];return N[r],CH[s[len(r):]]
A={ # style, bpm, beats per bar, A section, B section, scale, seed
'campfire-1':('folk',84,4,'G Em C D G Em C G','Em C G D Em C D D',(0,2,4,7,9),7,1),
'campfire-2':('folk',72,4,'D Bm G A D Bm G A','G D Em A G D A A',(0,2,4,7,9),2,2),
'campfire-3':('folk',92,3,'C Am F G C Am F G','F C Dm G F C G G',(0,2,4,7,9),0,3),
'casino-1':('jazz',104,4,'Dm7 G7 CM7 A7 Dm7 G7 CM7 CM7','FM7 Bb7 CM7 A7 Dm7 D7 G7 G7',(0,2,4,5,7,9,11),0,4),
'casino-2':('jazz',122,4,'Cm7 F7 BbM7 EbM7 Am7 D7 Gm7 Gm7','EbM7 F7 Dm7 G7 Cm7 F7 BbM7 G7',(0,2,4,5,7,9,11),10,5),
'casino-3':('jazz',88,4,'FM7 D7 Gm7 C7 FM7 D7 Gm7 C7','BbM7 Bm7 Am7 D7 Gm7 C7 FM7 C7',(0,2,4,5,7,9,11),5,6),
'snug-1':('reel',104,3,'D G D A D G A D','Bm G D A Bm G A A',(0,2,4,5,7,9,11),2,7),
'snug-2':('reel',90,3,'G C G D Em C D G','C G Am D C G D D',(0,2,4,5,7,9,11),7,8),
'snug-3':('reel',78,4,'A D A E A D E A','F D A E Bm D E E'.replace('F ','D '),(0,2,4,7,9),9,9),
'beach-1':('house',108,4,'FM7 G Am7 Em7 FM7 G Am7 C','Dm7 Em7 FM7 G Dm7 Em7 FM7 G',(0,2,4,7,9),0,10),
'beach-2':('house',114,4,'BbM7 C Dm7 Am7 BbM7 C Dm7 F','Gm7 Am7 BbM7 C Gm7 Am7 BbM7 C',(0,2,4,7,9),5,11),
'beach-3':('house',102,4,'EbM7 Cm7 AbM7 Bb EbM7 Cm7 AbM7 Bb','AbM7 Bb Gm7 Cm7 AbM7 Bb EbM7 Bb',(0,2,4,7,9),3,12),
'title':('reel',96,3,'C Am F G C Am F G','F G Em Am F Dm G G',(0,2,4,5,7,9,11),0,13),
'tense-campfire':('tense',126,4,'Em Em C D Em Em C B7','Am Em C B7 Am Em C B7',(0,2,3,5,7,8,10),4,14),
'tense-casino':('tense',138,4,'Cm7 Cm7 AbM7 G7 Cm7 Cm7 AbM7 G7','Fm7 Cm7 AbM7 G7 Fm7 Cm7 AbM7 G7',(0,2,3,5,7,8,10),0,15),
'tense-snug':('tense',132,4,'Dm Dm Bb A7 Dm Dm Bb A7','Gm Dm Bb A7 Gm Dm Bb A7',(0,2,3,5,7,8,10),2,16),
'tense-beach':('tense',124,4,'Am7 Am7 FM7 E7 Am7 Am7 FM7 E7','Dm7 Am7 FM7 E7 Dm7 Am7 FM7 E7',(0,2,3,5,7,8,10),9,17)}
def music(name):
  st,bpm,bb,a,b,scale,key,seed=A[name];rng=np.random.default_rng(seed);beat=60/bpm;a=a.split();b=b.split();ten=st=='tense';form=a+b if ten else a+a+b+a+b+a;L=len(form)*bb*beat;tail=3.;o=np.zeros((int((L+tail)*SR),2));sw=.17*beat if st=='jazz' else 0
  def put(at,x,pan=0,v=1):
    k=int((at+rng.normal(0,.004 if st!='house' else .0015))*SR);k=max(k,0);m=min(len(x),len(o)-k)
    if m<=0:return
    if x.ndim>1:o[k:k+m]+=x[:m]*v
    else:o[k:k+m,0]+=x[:m]*v*(1-pan)**.5;o[k:k+m,1]+=x[:m]*v*(1+pan)**.5
  t=T(.3);kick=np.sin(2*np.pi*(46*t+2.6*(1-np.exp(-t/.022))))*np.exp(-t/.085)
  nz=lambda d,lo,hi,q:bp(rng.standard_normal(int(d*SR)),lo,hi)*np.exp(-T(d)/q)*3
  hat=nz(.08,6500,14000,.016);shk=nz(.09,4500,11000,.028);brush=nz(.22,1800,8000,.07);clap=nz(.2,900,4500,.05);ride=nz(.35,5000,12000,.11);block=mallet(93,.09)
  # melody: a two-bar rhythm and contour, carried through the changes
  rh=[[0,1,1.5,2.5],[0,1.5,2,3],[.5,1,2,2.5,3],[0,.5,1.5,3]] if bb==4 else [[0,1,2],[0,2],[0,1,1.5,2],[0,1.5,2]]
  motif={s:[(rh[rng.integers(4)],[int(rng.integers(-2,3)) for _ in range(5)]) for _ in range(4)] for s in 'ab'}
  deg=[key+s+12*k for k in range(3,8) for s in scale];cur=int(np.argmin([abs(d-76) for d in deg]))
  for i,c in enumerate(form):
    r,iv=ch(c);t0=i*bb*beat;sec=i//8;s='b' if form[(i//8)*8:(i//8)*8+8]==b and a!=b else 'a';low=36+(r+(0 if r>=4 else 12))%12+ (0);low=low if low>=40 else low+0;voic=[52+(r+x-52)%12 for x in iv];voic.sort();last=i>=len(form)-8;first=i<4 and not ten
    if st=='folk':
      pat=[0,1,2,1.5,2.5,3,3.5][:7] if bb==4 else [0,.5,1,1.5,2,2.5];seq=[voic[0],voic[1],voic[2],voic[1]+12,voic[2],voic[0]+12,voic[1]+12]
      put(t0,pluck(low+(12 if low<40 else 0),2.2,.9),-.1)
      if bb==4:put(t0+2*beat,pluck(low+7,1.8,.6),-.1)
      for q,m in zip(sorted(pat),seq):put(t0+q*beat,pluck(m,1.7,rng.uniform(.38,.52)),-.35)
      if not first:put(t0,pad([v+0 for v in voic],bb*beat*1.25,.035))
      if sec>0 and bb==4:
        for q in(1,3):put(t0+q*beat,shk,.3,.09)
      inst=lambda m,d:pluck(m,1.6,.62,1.15);mv=.95
    elif st=='jazz':
      nx=ch(form[(i+1)%len(form)])[0];nl=36+(nx+(0 if nx>=4 else 12))%12;w=[low,low+iv[1],low+iv[2],nl+(1 if rng.random()<.5 else -1)]
      for q in range(4):put(t0+q*beat,pluck(w[q],.75,1.,.75),0,1.05)
      for q in((0,1.5) if i%2 else (.5,2.5)):
        for j,m in enumerate(voic):put(t0+q*beat+(sw if q%1 else 0),ep(m,1.1,.15),-.3+j*.1)
      for q in range(4):put(t0+q*beat,ride,.35,.10 if q%2 else .07);q%2 and (put(t0+q*beat,brush,-.15,.13),put(t0+(q+.5)*beat+sw,ride,.35,.05))
      inst=lambda m,d:mallet(m,1.5,.34,((1,1,1),(4,.16,.2)));mv=1
    elif st=='reel':
      put(t0,pluck(low+(12 if low<40 else 0),1.8,.95),-.1)
      for q in range(1,bb):
        for j,m in enumerate(voic):put(t0+q*beat+j*.012,pluck(m,.8,.27),-.35)
      if sec>0:
        for q in range(bb):put(t0+q*beat,shk,.35,.05 if q else .08)
      put(t0,pad(voic,bb*beat*1.2,.028));inst=(lambda m,d:reed(m,max(d*beat*.95,.2),.17)) if name!='title' else (lambda m,d:mallet(m,1.3,.42));mv=1
    elif st=='house':
      for q in range(4):
        if not first:put(t0+q*beat,kick,0,.75)
        put(t0+(q+.5)*beat,hat,.25,.13);put(t0+(q+.25)*beat,shk,-.3,.05);put(t0+(q+.75)*beat,shk,-.3,.06)
        if q%2 and not first:put(t0+q*beat,clap,.05,.16)
      for q,d in((.5,.4),(1.5,.4),(2.75,.3),(3.5,.4)):
        tt=T(d*beat);f=hz(low if low>=40 else low);put(t0+q*beat,np.tanh(1.4*np.sin(2*np.pi*f*tt)+.4*np.sin(4*np.pi*f*tt))*np.minimum(tt/.006,1)*np.minimum((d*beat-tt)/.03,1),0,.4)
      put(t0,pad(voic,bb*beat*1.15,.05))
      for q in(0,.75,1.5,2.5,3.25):
        for m in voic[-3:]:put(t0+q*beat,mallet(m+12,.5,.12),-.25)
      inst=lambda m,d:mallet(m,.9,.42);mv=1
    else:
      put(t0,kick,0,.85);put(t0+2*beat,kick,0,.7);put(t0+2.5*beat,kick,0,.4)
      for q in range(8):
        put(t0+q*beat/2,pluck(low+(12 if q%2 else 0),.45,.75,.85),0);put(t0+q*beat/2,hat,.3,.12 if q%2 else .07)
      for q in range(4):put(t0+q*beat,block,-.4,.09)
      put(t0,pad(voic,bb*beat*1.1,.055))
      ar=[voic[0],voic[1],voic[2],voic[1]]*4
      for q,m in enumerate(ar):put(t0+q*beat/4,(mallet if 'beach' in name or 'casino' in name else pluck)(m+12,.4,.17),.3)
      inst=lambda m,d:pluck(m,1,.4,1.2);mv=.8
    if first or (sec==1 and i%8<2 and not ten):continue
    rr,cc=motif[s][(i%4)];tones=[(r+x)%12 for x in iv]
    if (i%8)==7:rr=rr[:1]
    for j,q in enumerate(rr):
      cur=int(np.clip(cur+cc[j%5],0,len(deg)-1))
      while not 67<=deg[cur]<=86:cur+=1 if deg[cur]<67 else -1
      if q%1==0:
        for dlt in(0,1,-1,2,-2):
          if 0<=cur+dlt<len(deg) and deg[cur+dlt]%12 in tones:cur+=dlt;break
      nxt=rr[j+1] if j+1<len(rr) else bb;put(t0+q*beat+(sw if q%1 else 0),inst(deg[cur],nxt-q),.2,mv*rng.uniform(.8,1))
  # room: short diffuse tail
  n=int(1.5*SR);ir=rng.standard_normal((n,2))*np.exp(-np.arange(n)/SR/.38)[:,None];ir[:int(.012*SR)]=0
  for c in(0,1):
    m=len(o)+n;w=irfft(rfft(bp(o[:,c],250,5500),m)*rfft(bp(ir[:,c],200,5000),m),m)[:len(o)];o[:,c]+=w/np.abs(w).max()*np.abs(o[:,c]).max()*(.3 if st in('folk','reel') else .2)
  o=np.tanh(o/np.abs(o).max()*1.7);n=int(1.8*SR);o[-n:]*=np.linspace(1,0,n)[:,None]**1.5
  if ten:o=o[:int(L*SR)]
  save(f'{OUT}/music/music-{name}.m4a',o,.8,'112k')
if sys.argv[2]=='sfx':sfx(sorted(glob.glob(OUT+'/sfx/**/*.mp3',recursive=True)+glob.glob(OUT+'/cribbage/*.mp3')+glob.glob(OUT+'/cues/*.m4a')))
else:
  for n in(A if sys.argv[2]=='all' else sys.argv[2:]):music(n)
