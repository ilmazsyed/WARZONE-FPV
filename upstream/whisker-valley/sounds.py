# Our own sounds and music for Whisker Valley. Usage: python3 -I sounds.py <folder for the mp3 files>
# Borrows the instruments and the music writer of ../cards/sounds.py.
import os,sys
here=os.path.dirname(os.path.abspath(__file__));dest=sys.argv[1];os.makedirs(dest,exist_ok=True)
src=open(os.path.join(here,'../cards/sounds.py'),encoding='utf8').read().split("if sys.argv[2]=='sfx'")[0]
exec(compile(src,'cards-sounds','exec'))
rng=np.random.default_rng(77);nz=lambda d:rng.standard_normal(int(d*SR))
def mix(d,*parts):
  o=np.zeros(int(d*SR))
  for at,x in parts:
    k=int(at*SR);m=min(len(x),len(o)-k)
    if m>0:o[k:k+m]+=x[:m]
  return o
def swish(d,lo,hi,v=1,p=.55):t=T(d);return v*bp(nz(d),lo,hi)*np.sin(np.pi*(t/d)**p)**2*3
def boom(d,f,v=1,air=900):t=T(d);return v*(np.sin(2*np.pi*(f*t+1.8*(1-np.exp(-t/.05))))*np.exp(-t/(d*.2))+1.3*bp(nz(d),50,air)*np.exp(-t/(d*.14))+.7*bp(nz(d),900,4500)*np.exp(-t/.04))
def rubble(d,n,lo,hi,v=1):
  parts=[]
  for _ in range(n):
    at=d*rng.random()**1.7*.8;q=rng.uniform(.03,.09);t=T(q*3);f=rng.uniform(lo,hi);parts.append((at,(1-at/d)*rng.uniform(.3,1)*(np.sin(2*np.pi*f*t)*np.exp(-t/(q*.3))+bp(nz(q*3),lo,hi*3)*np.exp(-t/(q*.5))*2)))
  return v*mix(d,*parts)
def ring(ms,d,v=1):return v*sum(bell(m,d,1/(i+1)) for i,m in enumerate(ms))
def out(n,x,peak=.8,br='96k'):save(os.path.join(dest,n+'.mp3'),x,peak,br)
for i in(1,2):
  out(f'cleave_{i}',mix(.7,(0,swish(.28,1500+300*i,9000,1.2)),(.05,ring([88+i,95+i],.6,.22))))
  out(f'fireball_explode_{i}',mix(1.8,(0,boom(1.7,54-6*i,1.2)),(.05,rubble(1.4,16,200,900,.25)),(.02,swish(.9,200,2600,.5,.35))),.95)
  out(f'stone_break_{i}',mix(1.2,(0,boom(.5,92-14*i,.8,1500)),(0,rubble(1.1,26,240,1100,.7))))
  out(f'wood_break_{i}',mix(.9,(0,rubble(.16,5,300+60*i,900,1.3)),(.05,rubble(.8,14,350,1300,.6)),(0,swish(.1,900,5000,.8))))
out('debris',rubble(.8,14,500,2200),.6)
out('fireball_cast',mix(.8,(0,swish(.7,260,3200,1.2,.4)),(0,boom(.5,110,.35))))
out('force_push',mix(1.1,(0,boom(1,64,.9,500)),(0,swish(.6,300,2400,1.1,.4))))
t=T(1.4);out('meteor_incoming',bp(nz(1.4),180,2600)*(t/1.4)**2.2*3+.5*np.sin(2*np.pi*np.cumsum(620-330*t/1.4)/SR)*(t/1.4)**2)
out('meteor_impact',mix(3.2,(0,boom(3,38,1.5,700)),(.08,rubble(2.6,46,130,800,.5)),(0,swish(1.4,90,1500,.7,.3))),.97,'112k')
out('chime',mix(1.4,*[(i*.07,bell(m,1.2,.6)) for i,m in enumerate((76,81,88))]),.6)
def loop(x,sec): # cross-fade the end over the start, so it repeats without a seam
  n=int(sec*SR);w=np.linspace(0,1,n);w=w[:,None] if x.ndim>1 else w;y=x[:-n].copy();y[:n]=y[:n]*w**.5+x[-n:]*(1-w)**.5;return y
def saveloop(n,x,peak,br):
  global save;k=x/np.abs(x).max()*peak;b=io.BytesIO();w=wave.open(b,'wb');w.setnchannels(2 if x.ndim>1 else 1);w.setsampwidth(2);w.setframerate(SR);w.writeframes((k*32767).astype('<i2').tobytes());w.close()
  subprocess.run(['ffmpeg','-y','-v','error','-i','-','-c:a','libmp3lame','-b:a',br,'-map_metadata','-1',os.path.join(dest,n+'.mp3')],input=b.getvalue(),check=True)
f=bp(nz(4.5),120,900)*(1+.3*np.sin(2*np.pi*1.5*T(4.5)))
for _ in range(60):
  k=int(rng.random()*(len(f)-3000));f[k:k+2000]+=bp(nz(2000/SR+1e-6)[:2000],1500,7000)*np.exp(-np.arange(2000)/160)*rng.uniform(1,3.5)
saveloop('fire_loop',loop(f,.5),.7,'80k')
# meadow: a slow breeze and a few birds
d=32.;t=T(d);air=np.stack([bp(nz(d),150,1100)*(1+.55*np.sin(2*np.pi*t/16+c)+.3*np.sin(2*np.pi*t/8+2*c)) for c in(0,1.1)],1)*.5
for _ in range(16):
  at=rng.uniform(0,d-2.2);base=rng.uniform(2600,4300);pan=rng.uniform(.15,.85);v=rng.uniform(.05,.16)
  for j in range(int(rng.integers(2,6))):
    q=T(rng.uniform(.07,.15));u=q/q[-1];x=v*np.sin(2*np.pi*np.cumsum(base*(1+rng.uniform(-.12,.18)*np.sin(np.pi*u))+0*q)/SR)*np.sin(np.pi*u)**1.5;k=int((at+j*.17)*SR);air[k:k+len(x),0]+=x*(1-pan);air[k:k+len(x),1]+=x*pan
saveloop('ambience',loop(air,2.),.5,'80k')
A['whisker']=('folk',76,3,'G D Em C G D C D','Em C G D Am C D D',(0,2,4,7,9),7,41)
OUT=dest;os.makedirs(dest+'/music',exist_ok=True);music('whisker')
subprocess.run(['ffmpeg','-y','-v','error','-i',dest+'/music/music-whisker.m4a','-c:a','libmp3lame','-b:a','112k','-map_metadata','-1',dest+'/music.mp3'],check=True)
os.remove(dest+'/music/music-whisker.m4a');os.rmdir(dest+'/music')
