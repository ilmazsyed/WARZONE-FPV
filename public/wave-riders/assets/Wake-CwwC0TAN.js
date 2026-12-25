import{E as e,Ot as t,Q as n,Rt as r,X as i,a,b as o,bt as s,mt as c,o as l}from"./three.module-2qqCvHpi.js";import{a as u,f as d,s as f}from"./main-CL8g6ZRz.js";var p=48,m=4,h=.6,g=Math.tan(19.47*Math.PI/180),_=360,v=9.81,y=40,b=.1,x=24,S=3,C=.1,w=[0,.4,1],T=`
uniform sampler2D uTransmittanceLUT;
uniform vec3 uSunDir;
uniform vec3 uSunColor;
uniform float uSunIntensity;
uniform sampler2D uEnvMap;
uniform float uEnvMaxLod;
/** Radiance of sunlit white water at sea level. */
vec3 foamRadiance(out vec3 skyAmb){
  vec3 tluPos = vec3(0.0, groundRadiusMM + 0.2 * 1e-6, 0.0);
  vec3 sunTrans = getValFromTLUT(uTransmittanceLUT, tluPos, uSunDir);
  vec3 sun = uSunColor * sunTrans * uSunIntensity;
  skyAmb = skyIrradiance(uEnvMap, uEnvMaxLod);
  // Same mat the sea uses for its whitecaps (OceanMesh foam mat), evaluated
  // for an upward-facing raft, so the wake matches the breakers around it in
  // every weather instead of reading as a differently lit sticker.
  vec3 foamAlbedo = vec3(0.93, 0.96, 0.985);
  float wrapNoL = clamp((uSunDir.y + 0.45) / 1.45, 0.0, 1.0);
  vec3 c = foamAlbedo * (sun * wrapNoL * 0.30 + skyAmb * 0.95);
  // fresh aerated water is brighter than a windrow: never let it drop under
  // roughly 2.6x the sky ambient on a grey day (luminance only, so a low sun
  // keeps its warm tint instead of turning the foam lavender)
  float floorLum = luminance(skyAmb) * 2.6;
  return c * max(1.0, floorLum / max(luminance(c), 1e-3));
}
`,E=`
uniform float uFogDensity;
uniform vec3 uCamPos;
vec3 applyHaze(vec3 color, vec3 skyAmb, float dist){
  float fog = 1.0 - exp(-dist * uFogDensity * 0.0025);
  return mix(color, skyAmb * 2.2, fog * 0.8);
}
`,D=`
precision highp float;
precision highp sampler2D;
${f}
${u}
${T}
in vec3 position;
in vec4 aData;        // u (-1..1 across), age01, strength, w0/halfWidth
uniform mat4 viewMatrix;
uniform mat4 projectionMatrix;
uniform mat4 uViewProjNJ;
uniform mat4 uPrevViewProjNJ;
out vec3 vWorld;
out vec4 vData;
out vec3 vWhite;
out vec3 vSkyAmb;
out vec4 vClipNJ;
out vec4 vPrevClipNJ;
void main(){
  vWorld = position;
  vData = aData;
  vWhite = foamRadiance(vSkyAmb);
  vec4 wp = vec4(position, 1.0);
  vClipNJ = uViewProjNJ * wp;
  vPrevClipNJ = uPrevViewProjNJ * wp;
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`,O=`
precision highp float;
precision highp sampler2D;
${E}
uniform sampler2D uFoamTex;
uniform float uTime;
in vec3 vWorld;
in vec4 vData;
in vec3 vWhite;
in vec3 vSkyAmb;
in vec4 vClipNJ;
in vec4 vPrevClipNJ;
layout(location = 0) out vec4 oColor;
layout(location = 1) out vec4 oVelocity;
void main(){
  float u = abs(vData.x);
  float age = vData.y;
  float strength = vData.z;
  float core = vData.w;              // fraction of the half-width the hull churn occupies
  float ageFade = 1.0 - age;

  // Kelvin arms: two diverging foam lines near the strip edges; they lose
  // their foam within a couple of seconds while the hull churn lingers.
  float arms = smoothstep(0.64, 0.82, u) * (1.0 - smoothstep(0.90, 1.0, u)) * pow(ageFade, 2.2) * 0.95;
  // Hull churn: the aerated stripe behind the transom, hull-wide.
  float churn = (1.0 - smoothstep(core * 0.55, core * 1.25, u)) * pow(ageFade, 0.7);
  // Fresh sheet between them right behind the boat so the V has a root.
  float sheet = (1.0 - smoothstep(0.0, 0.9, u)) * 0.2 * pow(ageFade, 3.0);
  float density = (churn + arms + sheet) * strength;
  // most of the strip between the arms is open water: leave before the texture taps
  if (density < 0.19) discard;

  // Foam texture in world space so it stays put while the boat moves on.
  vec4 fx = texture(uFoamTex, vWorld.xz * 0.16 + vec2(uTime * 0.004, -uTime * 0.003));
  vec4 fx2 = texture(uFoamTex, vWorld.xz * 0.55 - vec2(uTime * 0.012, uTime * 0.009));
  float clusters = fx.r * 0.6 + fx2.r * 0.4;
  float bubbles = fx2.g * 0.6 + fx.g * 0.4;
  float dissolve = fx.a * 0.6 + fx2.a * 0.4;

  // Same recipe as the sea's own whitecaps: the deposited density is carved by
  // the raft texture and the survival threshold rises with age, so old foam
  // breaks into scattered rafts rather than fading as a flat sheet.
  float noise = smoothstep(0.22, 0.80, dissolve * 0.5 + clusters * 0.5);
  float carved = density * (0.25 + noise * 1.15);
  float onset = 0.26 + age * 0.40;
  float foam = smoothstep(onset, onset + 0.30, carved);
  // bubble rafts: the fine texture breaks the churn into froth instead of paint
  foam *= mix(0.35, 1.0, bubbles);
  if (foam < 0.004) discard;

  float dist = length(vWorld - uCamPos);
  // the dense heart of fresh churn is a touch brighter than a thinning raft
  vec3 col = vWhite * (1.0 + 0.3 * churn * ageFade + 0.25 * bubbles);
  col = applyHaze(col, vSkyAmb, dist);

  oColor = vec4(col, clamp(foam, 0.0, 1.0) * 0.96);
  vec2 cur = vClipNJ.xy / max(vClipNJ.w, 1e-6);
  vec2 prv = vPrevClipNJ.xy / max(vPrevClipNJ.w, 1e-6);
  oVelocity = vec4((cur - prv) * 0.5, dist, 1.0);
}
`,k=`
precision highp float;
precision highp sampler2D;
${f}
${u}
${T}
in vec3 position;
in vec4 aData;        // size (m), age01, seed, kind
uniform mat4 viewMatrix;
uniform mat4 projectionMatrix;
uniform mat4 uViewProjNJ;
uniform mat4 uPrevViewProjNJ;
uniform vec3 uCamPos;
uniform vec2 uResolution;
out vec3 vWorld;
out vec4 vData;
out vec3 vWhite;
out vec3 vSkyAmb;
out vec4 vClipNJ;
out vec4 vPrevClipNJ;
void main(){
  vWorld = position;
  vData = aData;
  vec3 white = foamRadiance(vSkyAmb);
  // Airborne droplets are a forward-scattering mist, not a lit surface: they
  // take the colour of the sky behind them (never darker than it, or a low sun
  // turns them into grey dirt on the glow) and flare when the sun is behind.
  vec3 look = normalize(position - uCamPos);
  vec3 skyDir = vec3(look.x, max(look.y, 0.0) * 0.6 + 0.10, look.z);
  vec3 behind = textureLod(uEnvMap, dirToEquirect(skyDir), uEnvMaxLod * 0.5).rgb;
  float mu = dot(look, uSunDir);
  vec3 tlu = vec3(0.0, groundRadiusMM + 0.2 * 1e-6, 0.0);
  vec3 sun = uSunColor * getValFromTLUT(uTransmittanceLUT, tlu, uSunDir) * uSunIntensity;
  vec3 mist = behind * 1.1 + white * 0.35 + sun * henyeyGreenstein(mu, 0.6) * 0.3;
  vWhite = max(mist, behind * 1.05);
  vec4 wp = vec4(position, 1.0);
  float dist = max(length(uCamPos - position), 0.5);
  // grow a little with age: a sheet of droplets disperses as it flies
  float size = aData.x * (1.0 + aData.y * 0.9);
  float px = size * projectionMatrix[1][1] * uResolution.y * 0.5 / dist;
  // cap in screen terms (40 px at 720p) so close sprites cannot swamp the fill budget
  gl_PointSize = clamp(px, 1.5, 40.0 * uResolution.y / 720.0);
  vClipNJ = uViewProjNJ * wp;
  vPrevClipNJ = uPrevViewProjNJ * wp;
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`,A=`
precision highp float;
${E}
in vec3 vWorld;
in vec4 vData;
in vec3 vWhite;
in vec3 vSkyAmb;
in vec4 vClipNJ;
in vec4 vPrevClipNJ;
layout(location = 0) out vec4 oColor;
layout(location = 1) out vec4 oVelocity;
void main(){
  vec2 q = gl_PointCoord * 2.0 - 1.0;
  // slightly irregular blob so a cloud of them does not read as bubbles
  float d = length(q + 0.18 * vec2(sin(vData.z * 31.0), cos(vData.z * 17.0)));
  if (d > 1.0) discard;
  float age = vData.y;
  float shape = pow(1.0 - d * d, 1.9);
  float fade = smoothstep(0.0, 0.08, age) * pow(1.0 - age, 1.1);
  float a = shape * fade * mix(0.40, 0.26, vData.w);

  float dist = length(vWorld - uCamPos);
  vec3 col = applyHaze(vWhite, vSkyAmb, dist);

  oColor = vec4(col, clamp(a, 0.0, 1.0));
  vec2 cur = vClipNJ.xy / max(vClipNJ.w, 1e-6);
  vec2 prv = vPrevClipNJ.xy / max(vPrevClipNJ.w, 1e-6);
  oVelocity = vec4((cur - prv) * 0.5, dist, 1.0);
}
`,j=`
precision highp float;
precision highp sampler2D;
${f}
${u}
${T}
in vec3 position;
in vec4 aData;        // v (0 inner .. 1 outer edge), around01 (0 bow, 0.5 stern), strength, pulse
uniform mat4 viewMatrix;
uniform mat4 projectionMatrix;
uniform mat4 uViewProjNJ;
uniform mat4 uPrevViewProjNJ;
out vec3 vWorld;
out vec4 vData;
out vec3 vWhite;
out vec3 vSkyAmb;
out vec4 vClipNJ;
out vec4 vPrevClipNJ;
void main(){
  vWorld = position;
  vData = aData;
  vWhite = foamRadiance(vSkyAmb);
  vec4 wp = vec4(position, 1.0);
  vClipNJ = uViewProjNJ * wp;
  vPrevClipNJ = uPrevViewProjNJ * wp;
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`,M=`
precision highp float;
precision highp sampler2D;
${E}
uniform sampler2D uFoamTex;
uniform float uTime;
in vec3 vWorld;
in vec4 vData;
in vec3 vWhite;
in vec3 vSkyAmb;
in vec4 vClipNJ;
in vec4 vPrevClipNJ;
layout(location = 0) out vec4 oColor;
layout(location = 1) out vec4 oVelocity;
void main(){
  float v = vData.x;
  float strength = vData.z;
  float pulse = vData.w;
  float around = cos(vData.y * 6.2831853);      // 1 at the stem, -1 at the transom
  // Solid where it tucks under the hull, dissolving outward. The bow quarter
  // throws the most water at speed; the transom churn is always there.
  float body = 1.0 - smoothstep(0.40, 1.0, v);
  float bow = smoothstep(0.2, 1.0, around) * (0.08 + 0.30 * strength);
  float stern = smoothstep(0.3, 1.0, -around) * (0.10 + 0.20 * strength);
  float density = body * (0.28 + 0.60 * strength + bow + stern + pulse * 0.6);
  if (density < 0.08) discard;

  // World-space taps: the foam stays in the water and streams aft as the hull
  // drives through it, and the transom end joins the wake ribbon seamlessly.
  vec4 fx = texture(uFoamTex, vWorld.xz * 0.30 + vec2(uTime * 0.02, -uTime * 0.015));
  vec4 fx2 = texture(uFoamTex, vWorld.xz * 0.95 - vec2(uTime * 0.05, uTime * 0.035));
  float clusters = fx.r * 0.55 + fx2.r * 0.45;
  float bubbles = fx2.g * 0.6 + fx.g * 0.4;
  float dissolve = fx.a * 0.5 + fx2.a * 0.5;

  float noise = smoothstep(0.14, 0.78, dissolve * 0.5 + clusters * 0.5);
  // Carve hard: the raft texture must open holes through the sheet or the
  // skirt reads as a white cut-out around the hull instead of froth on water.
  float carved = density * (0.18 + noise * 1.25);
  // survival threshold rises outward: a ragged, lacy outer edge instead of a ring
  float onset = 0.24 + v * 0.42;
  float foam = smoothstep(onset, onset + 0.30, carved);
  foam *= mix(0.30, 1.0, bubbles);
  // wet edge: a thin aerated veil hugging the hull that never fully clears,
  // broken up by the fine texture so it is froth rather than a painted line
  float veil = (1.0 - smoothstep(0.22, 0.60, v)) * (0.20 + 0.35 * strength) * (0.35 + 0.65 * noise);
  float a = max(foam, veil);
  if (a < 0.004) discard;

  float dist = length(vWorld - uCamPos);
  vec3 col = vWhite * (1.0 + 0.25 * bubbles + 0.25 * pulse + 0.15 * bow);
  col = applyHaze(col, vSkyAmb, dist);

  oColor = vec4(col, clamp(a, 0.0, 1.0) * 0.86);
  vec2 cur = vClipNJ.xy / max(vClipNJ.w, 1e-6);
  vec2 prv = vPrevClipNJ.xy / max(vPrevClipNJ.w, 1e-6);
  oVelocity = vec4((cur - prv) * 0.5, dist, 1.0);
}
`,N=[`uTime`,`uCamPos`,`uResolution`,`uViewProjNJ`,`uPrevViewProjNJ`,`uSunDir`,`uSunColor`,`uSunIntensity`,`uEnvMap`,`uEnvMaxLod`,`uFogDensity`,`uFoamTex`,`uAtmoTurbidity`,`uAtmoMieG`,`uAtmoGroundAlbedo`],P=T,F=E;function I(t,n,r,i){let a={};i?.bind(a);for(let e of N)a[e]=d[e];return new s({name:t,glslVersion:e,vertexShader:n,fragmentShader:r,uniforms:a,transparent:!0,depthWrite:!1,depthTest:!0,blending:1,side:2})}var L=new r,R=new r,z=new r,B=new r,V=class{constructor(e,i){this.boat=e,this.body=e.body,this.sea=i.sea;let s=this.body.hull;this.w0=s.width*.55,this.planing=(s.planing??0)>=.8,this.rows=p,this.rx=new Float32Array(p),this.rz=new Float32Array(p),this.rrx=new Float32Array(p),this.rrz=new Float32Array(p),this.rdist=new Float32Array(p),this.rtime=new Float32Array(p),this.rstr=new Float32Array(p),this.head=0,this.count=0,this.dist=0,this.lastLay=-1e9,this.time=0;let u=new l;this.rPos=new a(new Float32Array(441),3).setUsage(o),this.rData=new a(new Float32Array(588),4).setUsage(o),u.setAttribute(`position`,this.rPos),u.setAttribute(`aData`,this.rData);let d=new Uint16Array(576);for(let e=0;e<p;e++){let t=e*3,n=e*12;d[n]=t,d[n+1]=t+3,d[n+2]=t+1,d[n+3]=t+1,d[n+4]=t+3,d[n+5]=t+4,d[n+6]=t+1,d[n+7]=t+4,d[n+8]=t+2,d[n+9]=t+2,d[n+10]=t+4,d[n+11]=t+5}u.setIndex(new a(d,1)),u.setDrawRange(0,0),u.boundingSphere=new t(new r,1e5),this.ribbon=new n(u,i.ribbonMaterial),this.ribbon.frustumCulled=!1,this.ribbon.renderOrder=1,this.px=new Float32Array(_),this.py=new Float32Array(_),this.pz=new Float32Array(_),this.vx=new Float32Array(_),this.vy=new Float32Array(_),this.vz=new Float32Array(_),this.age=new Float32Array(_),this.life=new Float32Array(_),this.size=new Float32Array(_),this.seed=new Float32Array(_),this.kind=new Float32Array(_),this.alive=new Uint8Array(_),this.free=new Int32Array(_);for(let e=0;e<_;e++)this.free[e]=359-e;this.freeCount=_,this.emitAcc=0,this.roosterAcc=0,this.prevSlap=0;let f=new l;this.sPos=new a(new Float32Array(_*3),3).setUsage(o),this.sData=new a(new Float32Array(_*4),4).setUsage(o),f.setAttribute(`position`,this.sPos),f.setAttribute(`aData`,this.sData),f.setDrawRange(0,0),f.boundingSphere=new t(new r,1e5),this.spray=new c(f,i.sprayMaterial),this.spray.frustumCulled=!1,this.spray.renderOrder=2,this.oLx=new Float32Array(x),this.oLz=new Float32Array(x),this.oNx=new Float32Array(x),this.oNz=new Float32Array(x);let m=s.width*.5,h=s.length*.5;for(let e=0;e<x;e++){let t=e/x*Math.PI*2,n=Math.cos(t),r=Math.sin(t),i=2/(n>0?1.6:3),a=m*Math.sign(r)*Math.abs(r)**+i,o=h*Math.sign(n)*Math.abs(n)**+i,s=a/(m*m),c=o/(h*h),l=Math.hypot(s,c)||1;s/=l,c/=l,this.oLx[e]=a,this.oLz[e]=o,this.oNx[e]=s,this.oNz[e]=c}this.skirtBase=.4+.3*s.width,this.skirtStr=0,this.pulse=0,this.chineAcc=0;let g=new l;this.kPos=new a(new Float32Array(216),3).setUsage(o),this.kData=new a(new Float32Array(288),4).setUsage(o),g.setAttribute(`position`,this.kPos),g.setAttribute(`aData`,this.kData);let v=new Uint16Array(288),y=0;for(let e=0;e<2;e++)for(let t=0;t<x;t++){let n=(t+1)%x,r=e*x+t,i=e*x+n,a=(e+1)*x+t,o=(e+1)*x+n;v[y++]=r,v[y++]=a,v[y++]=i,v[y++]=i,v[y++]=a,v[y++]=o}g.setIndex(new a(v,1)),g.boundingSphere=new t(new r,1e5),this.skirt=new n(g,i.skirtMaterial),this.skirt.frustumCulled=!1,this.skirt.renderOrder=1.5}_lay(e,t,n,r,i){let a=(this.head+this.count)%p;this.count===p?this.head=(this.head+1)%p:this.count++,this.rx[a]=e,this.rz[a]=t,this.rrx[a]=n,this.rrz[a]=r,this.rdist[a]=this.dist,this.rtime[a]=this.time,this.rstr[a]=i}update(e){let t=this.body,n=t.hull;this.time+=e;let r=t.speed;this.dist+=r*e,L.copy(t.forward),L.y=0,L.lengthSq()<1e-6&&L.set(0,0,1),L.normalize(),R.set(L.z,0,-L.x),z.copy(t.position).addScaledVector(L,-n.length*.5);let a=Math.max(h,r*m/p),o=i.clamp(t.wakeStrength*1.6+i.smoothstep(r,.8,4)*.35,0,1)*+(t.submersion>0);for(this.dist-this.lastLay>=a&&r>.6&&o>.03&&(this._lay(z.x,z.z,R.x,R.z,o),this.lastLay=this.dist);this.count>0&&(this.time-this.rtime[this.head]>=m||this.dist-this.rdist[this.head]>90);)this.head=(this.head+1)%p,this.count--;let s=this.rPos.array,c=this.rData.array,l=0,u=this.sea;for(let e=0;e<this.count;e++){let t=(this.head+e)%p,n=(this.time-this.rtime[t])/m,r=this.dist-this.rdist[t],i=this.w0+r*g,a=Math.min(1,this.w0*1.25/i),o=this.rx[t],d=this.rz[t],f=this.rrx[t]*i,h=this.rrz[t]*i;for(let e=-1;e<=1;e++){let r=o+f*e,i=d+h*e;s[l*3]=r,s[l*3+1]=u.heightAt(r,i)+b,s[l*3+2]=i,c[l*4]=e,c[l*4+1]=n,c[l*4+2]=this.rstr[t],c[l*4+3]=a,l++}}if(this.count>0&&t.submersion>0)for(let e=-1;e<=1;e++){let t=z.x+R.x*this.w0*e,n=z.z+R.z*this.w0*e;s[l*3]=t,s[l*3+1]=u.heightAt(t,n)+b,s[l*3+2]=n,c[l*4]=e,c[l*4+1]=0,c[l*4+2]=o,c[l*4+3]=1,l++}let d=l/3;this.ribbon.geometry.setDrawRange(0,Math.max(0,d-1)*12),this.ribbon.visible=d>1,d>1&&(this.rPos.needsUpdate=!0,this.rData.needsUpdate=!0,this.rPos.updateRanges.length=0,this.rData.updateRanges.length=0,this.rPos.addUpdateRange(0,l*3),this.rData.addUpdateRange(0,l*4));let f=+(t.submersion>0),T=f*i.clamp(.22+t.wakeStrength*.9+i.smoothstep(r,1,9)*.5,0,1);this.skirtStr+=(T-this.skirtStr)*Math.min(1,e*(T<this.skirtStr?5:8)),this.pulse=Math.max(this.pulse*Math.exp(-e*3),t.slapImpulse);let E=this.skirtStr,D=Math.min(1,this.pulse);if(this.skirt.visible=E>.02,this.skirt.visible){let e=this.kPos.array,n=this.kData.array,r=this.skirtBase*(.7+.55*E+.8*D),a=Math.min(.45,C+.09*(this.hs||0)),o=i.clamp(t.forward.y,0,.4),s=t.position.x,c=t.position.z,l=0;for(let t=0;t<S;t++){let i=w[t],d=t===0?.68:1.02,f=t===2?r:0;for(let t=0;t<x;t++){let r=this.oLz[t]*d+this.oNz[t]*f,p=this.oLx[t]*d+this.oNx[t]*f;r>0&&(r*=1-o*.9);let m=s+R.x*p+L.x*r,h=c+R.z*p+L.z*r;e[l*3]=m,e[l*3+1]=u.heightAt(m,h)+a,e[l*3+2]=h,n[l*4]=i,n[l*4+1]=t/x,n[l*4+2]=E,n[l*4+3]=D,l++}}this.kPos.needsUpdate=!0,this.kData.needsUpdate=!0}let O=t.speedKmh,k=75*i.smoothstep(r,3,13)*(.5+.5*t.wakeStrength)*f;for(this.emitAcc+=k*e;this.emitAcc>=1;){--this.emitAcc;for(let e=-1;e<=1;e+=2)this._emitBow(e,r,n,0,Math.random()*.8)}for(this.chineAcc+=80*i.smoothstep(r,3.5,14)*(.6+.4*t.wakeStrength)*f*e;this.chineAcc>=1;){--this.chineAcc;for(let e=-1;e<=1;e+=2)this._emitChine(e,r,n)}if(this.planing&&O>y&&t.submersion>0)for(this.roosterAcc+=45*i.smoothstep(O,y,75)*e;this.roosterAcc>=1;)--this.roosterAcc,this._emitRooster(r,n);if(t.slapImpulse>this.prevSlap+.15){let e=Math.min(60,Math.round(28*t.slapImpulse+10));for(let t=0;t<e;t++)this._emitBow(t&1?1:-1,Math.max(r,4),n,1,t/e*1.6-.8)}this.prevSlap=t.slapImpulse;let A=this.sPos.array,j=this.sData.array,M=0,N=Math.exp(-e*.9);for(let t=0;t<_;t++){if(!this.alive[t])continue;let n=this.age[t]+=e;if(n>=this.life[t]){this.alive[t]=0,this.free[this.freeCount++]=t;continue}this.vy[t]-=v*e,this.vx[t]*=N,this.vz[t]*=N,this.px[t]+=this.vx[t]*e,this.py[t]+=this.vy[t]*e,this.pz[t]+=this.vz[t]*e,A[M*3]=this.px[t],A[M*3+1]=this.py[t],A[M*3+2]=this.pz[t],j[M*4]=this.size[t],j[M*4+1]=n/this.life[t],j[M*4+2]=this.seed[t],j[M*4+3]=this.kind[t],M++}this.spray.geometry.setDrawRange(0,M),this.spray.visible=M>0,M>0&&(this.sPos.needsUpdate=!0,this.sData.needsUpdate=!0,this.sPos.updateRanges.length=0,this.sData.updateRanges.length=0,this.sPos.addUpdateRange(0,M*3),this.sData.addUpdateRange(0,M*4))}_spawn(e,t,n,r,i,a,o,s,c){if(this.freeCount===0)return;let l=this.free[--this.freeCount];this.alive[l]=1,this.px[l]=e,this.py[l]=t,this.pz[l]=n,this.vx[l]=r,this.vy[l]=i,this.vz[l]=a,this.age[l]=0,this.life[l]=o,this.size[l]=s,this.seed[l]=Math.random(),this.kind[l]=c}_emitBow(e,t,n,r,a=0){let o=this.body,s=n.length,c=n.width,l=i.clamp(a,-.5,1),u=s*(.42-l*.9),d=c*(l<.15?.25+l*1.2:.43);B.copy(o.position).addScaledVector(L,u).addScaledVector(R,e*d),B.y=this.sea.heightAt(B.x,B.z)+.05;let f=Math.random(),p=Math.random(),m=Math.random(),h=1-Math.max(l,0)*.6,g=(1.4+t*.17)*(.6+f*.8)*(1+r*.8),_=(1.2+t*.16)*(.5+p*.9)*h*(1+r*1.2),v=t*(.5+m*.25)*(1-r*.3);this._spawn(B.x,B.y,B.z,L.x*v+R.x*e*g+(p-.5)*.8,_,L.z*v+R.z*e*g+(f-.5)*.8,.5+m*.5+r*.3,(.34+f*.42)*(1+r*.6)*Math.sqrt(c/2.3),r)}_emitChine(e,t,n){let r=this.body,i=n.length,a=n.width,o=Math.random(),s=Math.random(),c=Math.random(),l=.05+c*.55,u=i*(.42-l*.9),d=a*(l<.15?.3+l*1:.46);B.copy(r.position).addScaledVector(L,u).addScaledVector(R,e*d),B.y=this.sea.heightAt(B.x,B.z)+.03;let f=(.9+t*.11)*(.6+o*.7),p=(.35+t*.045)*(.4+s*.8),m=t*(.55+s*.2);this._spawn(B.x,B.y,B.z,L.x*m+R.x*e*f+(s-.5)*.5,p,L.z*m+R.z*e*f+(o-.5)*.5,.28+c*.3,(.28+o*.34)*Math.sqrt(a/2.3),.5)}_emitRooster(e,t){let n=this.body;B.copy(n.position).addScaledVector(L,-t.length*.52),B.y=this.sea.heightAt(B.x,B.z)+.1;let r=Math.random(),i=Math.random(),a=Math.random(),o=e*(.3+r*.2),s=3+e*.2*(.5+i),c=(a-.5)*1.6;this._spawn(B.x,B.y,B.z,L.x*o+R.x*c,s,L.z*o+R.z*c,.6+i*.4,.3+r*.35,1)}dispose(){this.ribbon.geometry.dispose(),this.spray.geometry.dispose(),this.skirt.geometry.dispose()}},H=class{constructor(e){this.game=e,this.scene=e.scene,this.sea=e.sea,this.wakes=new Map,this.ribbonMaterial=I(`WakeRibbon`,D,O,e.app.atmosphere),this.sprayMaterial=I(`WakeSpray`,k,A,e.app.atmosphere),this.sprayMaterial.side=0,this.skirtMaterial=I(`WakeSkirt`,j,M,e.app.atmosphere)}attach(e){if(!e?.body||this.wakes.has(e))return;let t=new V(e,this);this.scene.add(t.ribbon,t.spray,t.skirt),this.wakes.set(e,t)}detach(e){let t=this.wakes.get(e);t&&(this.scene.remove(t.ribbon,t.spray,t.skirt),t.dispose(),this.wakes.delete(e))}update(e){if(e<=0)return;let t=this.game.app.ocean?.significantWaveHeight||0;for(let n of this.wakes.values())n.hs=t,n.update(e)}dispose(){for(let e of[...this.wakes.keys()])this.detach(e);this.ribbonMaterial.dispose(),this.sprayMaterial.dispose(),this.skirtMaterial.dispose()}};function U(e){if(e.wake)return e.wake.attach(e.player),e.wake;let t=new H(e);t.attach(e.player);let n=e.update.bind(e);return e.update=(e,r)=>{n(e,r),t.update(e)},e.devWake=t,t}export{F as FOAM_HAZE_GLSL,P as FOAM_LIGHT_GLSL,H as Wake,U as devInstall,I as makeFoamMaterial};