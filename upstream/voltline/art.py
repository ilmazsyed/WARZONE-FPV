# New artwork for the logo spots, written into the models (and the loose textures) by picture fingerprint.
import json,struct,glob,os,hashlib,io
from PIL import Image,ImageDraw,ImageFont
from fontTools.ttLib import TTFont
S='/tmp/claude-0/s/161430361563/scratchpad/';R='/home/user/trung-tlt/arcade-racing/public/assets/'
f=TTFont(glob.glob(S+'fonts/x-*space-grotesk*/package/files/space-grotesk-latin-wght-normal.woff2')[0]);f.flavor=None;f.save(S+'sg.ttf')
def F(z):
  t=ImageFont.truetype(S+'sg.ttf',z);t.set_variation_by_axes([700]);return t
def text(d,xy,s,size,fill,w=None,anchor='mm'):
  t=F(size)
  while w and d.textlength(s,font=t)>w: size-=2;t=F(size)
  d.text(xy,s,font=t,fill=fill,anchor=anchor)
def chev(d,x,y,h,c,n=2,g=.62):
  for i in range(n):
    a=x+i*h*g;k=h*.36;d.polygon([(a,y),(a+k,y),(a+k+h*.42,y+h/2),(a+k,y+h),(a,y+h),(a+h*.42,y+h/2)],fill=c)
def mark(c):
  im=Image.new('RGBA',(1024,600),(0,0,0,0));chev(ImageDraw.Draw(im),190,90,420,c);return im
def patch(bg,fg,ac,s):
  im=Image.new('RGBA',(1024,320),(0,0,0,0));d=ImageDraw.Draw(im);d.rounded_rectangle((4,4,1019,315),44,fill=bg,outline=ac,width=10);chev(d,60,95,130,ac);text(d,(630,158),s,150,fg,690);return im
def stacked():
  im=Image.new('RGBA',(1024,626),(0,0,0,0));d=ImageDraw.Draw(im);chev(d,335,20,320,'white');text(d,(512,460),'CALIBREX',190,'white',980);text(d,(512,585),'GAMES',76,'white');return im
def banners():
  im=Image.new('RGBA',(1024,1024));d=ImageDraw.Draw(im)
  for i,(bg,fg,ac,s) in enumerate([('#0e1116','#fff','#ff6a1a','CALIBREX'),('#f3f1ea','#0e1116','#e5243b','GAMES.CALIBREX'),('#e5243b','#fff','#fff','RACE NIGHT'),('#ff6a1a','#0e1116','#0e1116','VOLTLINE')]):
    y=i*256;d.rectangle((0,y,1024,y+256),fill=bg);chev(d,50,y+64,128,ac);text(d,(610,y+126),s,170,fg,760)
  return im
def boards(old):
  im=old.convert('RGBA').copy();d=ImageDraw.Draw(im);h=427
  for y0,y1,bg,fg,ac,a,b in [(0,427,'#0e1116','#fff','#ff6a1a','CALIBREX','ONE SUITE OF GAMES'),(1708,2135,'#f3f1ea','#0e1116','#e5243b','GAMES','games.calibrex.org'),(2135,2562,'#e5243b','#fff','#fff','RACE NIGHT','FIVE TRACKS · LIGHTS OUT')]:
    d.rectangle((0,y0,1024,y1),fill=bg);d.rectangle((0,y1-28,1024,y1),fill=ac);chev(d,56,y0+115,170,ac);text(d,(640,y0+165),a,170,fg,700);text(d,(640,y0+290),b,58,fg,700)
  return im
flip=lambda i:i.transpose(Image.FLIP_TOP_BOTTOM)
def md(b):return hashlib.md5(b).hexdigest()
def png(i,rgb=False):
  o=io.BytesIO();(i.convert('RGB') if rgb else i).save(o,'PNG',optimize=True);return o.getvalue()
T=R+'textures/'
ix=[h for h,_ in json.load(open(S+'vimg/idx.json'))];ub=[u for _,u in json.load(open(S+'vimg/idx.json'))];print([ub[k][:2] for k in(103,108,104,105,113,121,123,140)])
new={ix[103]:png(flip(mark('#ff6a1a'))),ix[108]:png(flip(mark('#23262c'))),ix[104]:png(flip(patch('#0e1116','#fff','#ff6a1a','CALIBREX'))),ix[105]:png(flip(patch('#f3f1ea','#0e1116','#e5243b','VOLTLINE'))),ix[113]:png(flip(stacked())),ix[121]:png(flip(mark('#23262c'))),ix[123]:png(flip(banners()),1),ix[140]:png(flip(boards(Image.open(T+'xalo_billboards.png'))),1)}
import collections;n=collections.Counter()
for p in sorted(glob.glob(R+'models/**/*.glb',recursive=True)):
  b=open(p,'rb').read();k=struct.unpack('<I',b[12:16])[0];g=json.loads(b[20:20+k]);B=b[20+k+8:];iv={i['bufferView']:i for i in g.get('images',[])};out=bytearray();hit=0
  for vi,v in enumerate(g['bufferViews']):
    x=B[v.get('byteOffset',0):v.get('byteOffset',0)+v['byteLength']]
    if vi in iv and md(x) in new: n[md(x)[:5]]+=1;x=new[md(x)];hit=1
    while len(out)%4: out.append(0)
    v['byteOffset']=len(out);v['byteLength']=len(x);out+=x
  if not hit: continue
  while len(out)%4: out.append(0)
  g['buffers'][0]['byteLength']=len(out);js=json.dumps(g,separators=(',',':')).replace('emesoft','calibrex').replace('capturemann','gamesite').replace('craftmann','racenight').encode();js+=b' '*(-len(js)%4)
  open(p,'wb').write(struct.pack('<4sII',b'glTF',2,28+len(js)+len(out))+struct.pack('<I4s',len(js),b'JSON')+js+struct.pack('<I4s',len(out),b'BIN\0')+out)
print(n)
im=Image.new('RGB',(1100,900),'#777');y=0
for i in (stacked(),patch('#0e1116','#fff','#ff6a1a','CALIBREX'),patch('#f3f1ea','#0e1116','#e5243b','VOLTLINE'),mark('#ff6a1a')): i.thumbnail((360,220));im.paste(i,(10,y),i);y+=220
q=banners();q.thumbnail((360,360));im.paste(q.convert('RGB'),(380,10));q=boards(Image.open(T+'xalo_billboards.png'));q.thumbnail((350,880));im.paste(q.convert('RGB'),(745,10));im.save(S+'vimg/new.png')
