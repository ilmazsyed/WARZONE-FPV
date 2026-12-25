# Synthesised car sounds: engine layers, wind, tyres, impact, gear shift.
import numpy as np,wave,os
from numpy.fft import rfft,irfft
SR=44100;O='/home/user/trung-tlt/arcade-racing/public/assets/sfx/car/';os.makedirs(O,exist_ok=True);rng=np.random.default_rng(7)
def bp(x,lo,hi,s=.35):
  f=np.fft.rfftfreq(len(x),1/SR);g=1/(1+(lo/np.maximum(f,1))**(2/s))/(1+(f/hi)**(2/s));return irfft(rfft(x)*g,len(x))
def noise(t):return rng.standard_normal(int(t*SR))
def T(t):return np.arange(int(t*SR))/SR
def out(n,x,p=.8):
  x=np.asarray(x);x=x/np.abs(x).max()*p;w=wave.open(O+n+'.wav','wb');w.setnchannels(1);w.setsampwidth(2);w.setframerate(SR);w.writeframes((x*32767).astype('<i2').tobytes());w.close()
def env(t,a,d):return np.minimum(t/a,1)*np.exp(-np.maximum(t-a,0)/d)
def engine(dur,rpm,cyl,bright,rough):
  """Firing pulses of a multi-cylinder engine through an exhaust body."""
  t=T(dur);wob=1+rough*bp(noise(dur),.5,6)*12;ph=np.cumsum(rpm/60*wob)/SR;x=np.zeros_like(t);amps=1+rough*3*rng.standard_normal(cyl)
  for c in range(cyl):
    p=(ph/2+c/cyl+rng.normal(0,.004))%1*2/(rpm/60);x+=amps[c]*np.exp(-p*bright)*np.sin(2*np.pi*p*bright*.55)
  x+=.25*bp(noise(dur),80,1800)*np.abs(bp(x,20,400))*1.5
  y=bp(x,45,5200);return np.tanh(1.6*(y+.7*bp(x,70,170)+.4*bp(x,420,900))/np.std(y))
out('idle',engine(6,880,6,520,.02))
out('engine_roar',engine(6,4300,8,1500,.008))
t=T(6);f=5200+260*np.sin(2*np.pi*.33*t);out('turbo',.5*np.sin(2*np.pi*np.cumsum(f)/SR)*(1+.2*bp(noise(6),2,12)*8)+.18*np.sin(2*np.pi*np.cumsum(f*1.5)/SR)+.5*bp(noise(6),2500,9000),.6)
x=np.zeros(6*SR)
for s in np.sort(rng.uniform(.02,5.8,60)):
  n=int(.09*SR);k=int(s*SR);n=min(n,len(x)-k);q=T(.09)[:n];x[k:k+n]+=rng.uniform(.3,1)*np.exp(-q/rng.uniform(.006,.022))*rng.standard_normal(n)
out('crackle',np.tanh(3*bp(x,90,2600)/np.abs(x).max())+.02*bp(noise(6),200,900))
# far crowd: many soft voices
y=np.zeros(6*SR);t=T(6)
for i in range(70):
  f0=rng.uniform(110,260);a=np.clip(bp(noise(6),.8,5)*14,0,None);v=sum(np.sin(2*np.pi*f0*h*t*(1+.003*np.sin(2*np.pi*rng.uniform(3,6)*t))+rng.uniform(0,6))*np.exp(-((f0*h-rng.choice([500,700,1100,1800]))/300)**2) for h in range(1,12));y+=a*v
out('pit_chatter',bp(y,250,2600)/y.std()+.35*bp(noise(6),200,1600)/.2*.2,.6)
w=noise(6);g=1+.5*bp(noise(6),.2,1.4)*30;out('wind',bp(w,120,900)*np.clip(g,.4,1.8)+.35*bp(w,900,3600))
def tyre(d,f0,b):
  t=T(d);f=f0*(1+.05*np.sin(2*np.pi*3.1*t)+.05*bp(noise(d),4,40)*6);p=2*np.pi*np.cumsum(f)/SR;s=np.sin(p+1.4*np.sin(p))+.5*np.sin(2.02*p)+.25*np.sin(3.01*p);return (s*(1+.6*bp(noise(d),20,120)*5)+b*bp(noise(d),700,4200)*3)*np.minimum(t/.08,1)*np.minimum((d-t)/.4,1)
out('screech',tyre(2,780,.8),.7);out('brake_squeal',tyre(1.9,1450,.35),.55)
t=T(1);h=np.exp(-t/.05)*np.sin(2*np.pi*(62+70*np.exp(-t/.03))*t)*1.6+bp(noise(1),150,5000)*3*np.exp(-t/.07)
for f in(412,687,1130,1874,2630):h+=.22*np.sin(2*np.pi*f*t+rng.uniform(0,6))*np.exp(-t/rng.uniform(.08,.3))
for s in(.12,.21,.33,.47):k=int(s*SR);n=len(t)-k;h[k:]+=.35*bp(rng.standard_normal(n),1200,7000)*np.exp(-t[:n]/.03)*3
out('collision',np.tanh(1.4*h),.9)
t=T(1.6);e=np.minimum(t/.12,1)*np.exp(-np.maximum(t-.5,0)/.5);out('accel_rush',(engine(1.6,3000,8,1300,.01)*.6+bp(noise(1.6),200,2600)*2.2)*e)
t=T(.6);out('gear_shift',env(t,.002,.02)*bp(noise(.6),900,6000)*3+env(np.maximum(t-.055,0),.002,.045)*(np.sin(2*np.pi*150*t)+bp(noise(.6),300,2200)*3)+.25*env(np.maximum(t-.06,0),.01,.1)*bp(noise(.6),2500,8000)*3,.16)
