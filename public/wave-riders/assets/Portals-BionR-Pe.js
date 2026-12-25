import{D as e,E as t,Lt as n,Nt as r,Ot as i,Q as a,Rt as o,S as s,Tt as c,a as l,bt as u,c as d,f,h as p,i as m,kt as h,mt as g,o as _,u as v}from"./three.module-2qqCvHpi.js";import{a as y,f as b,l as x,r as S}from"./main-CL8g6ZRz.js";import{l as C,s as w}from"./Game-DIv9hE5k.js";var T=6,E=.5,D=4.6,O=14.5,k=26,A=T*1.35,j=3,M={hub:{tint:16771496,deep:16757575,label:`Harbour`},lagoon:{tint:16767053,deep:16747034,label:`Sunny Lagoon`},swell:{tint:5239039,deep:1731839,label:`Rolling Swell`},storm:{tint:12614911,deep:6958079,label:`Storm Run`},giant:{tint:4029439,deep:731804,label:`Titan Swell`},tempest:{tint:11832575,deep:1443618,label:`The Perfect Storm`},deep:{tint:4187858,deep:739962,label:`The Deep Run`}},N=`
precision highp float;
precision highp sampler2D;
${y}
in vec3 position;
in vec3 normal;
in vec2 uv;
uniform mat4 modelMatrix;
uniform mat4 viewMatrix;
uniform mat4 projectionMatrix;
uniform mat4 uViewProjNJ;
uniform mat4 uPrevViewProjNJ;
uniform sampler2D uEnvMap;
uniform float uEnvMaxLod;
out vec3 vWorld;
out vec3 vNormal;
out vec2 vUv;
out vec3 vLocal;
out vec3 vAmb;
out vec4 vClipNJ;
out vec4 vPrevClipNJ;
void main(){
  // sky ambient for the haze mix, once per vertex rather than nine taps per pixel
  vAmb = skyIrradiance(uEnvMap, uEnvMaxLod);
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vWorld = wp.xyz;
  vNormal = normalize(mat3(modelMatrix) * normal);
  vUv = uv;
  vLocal = position;
  vClipNJ = uViewProjNJ * wp;
  vPrevClipNJ = uPrevViewProjNJ * wp;
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`,P=`
precision highp float;
${x}
uniform vec3 uCamPos;
uniform float uTime;
uniform vec3 uTint;
uniform vec3 uDeep;
uniform float uPhase;
uniform float uFogDensity;
in vec3 vWorld;
in vec3 vNormal;
in vec2 vUv;
in vec3 vLocal;
in vec3 vAmb;
in vec4 vClipNJ;
in vec4 vPrevClipNJ;
layout(location = 0) out vec4 oColor;
layout(location = 1) out vec4 oVelocity;
void writeOut(vec3 color, float alpha){
  float dist = length(vWorld - uCamPos);
  // storm haze, same falloff as the props so the portal sits in the weather
  float fog = 1.0 - exp(-dist * uFogDensity * 0.0025);
  color = mix(color, vAmb * 2.2, fog * 0.8);
  oColor = vec4(color, alpha);
  vec2 cur = vClipNJ.xy / max(vClipNJ.w, 1e-6);
  vec2 prv = vPrevClipNJ.xy / max(vPrevClipNJ.w, 1e-6);
  oVelocity = vec4((cur - prv) * 0.5, dist, 1.0);
}
`,F=`
${P}
void main(){
  vec2 p = vLocal.xy / ${T.toFixed(1)};
  float r = length(p);
  if (r > 1.0) discard;
  float t = uTime * 0.8 + uPhase;
  float ang = atan(p.y, p.x);
  // domain-warped swirl: the angle advances with radius so the field twists
  float swirl = ang + r * 2.6 - t * 0.3;
  vec2 q = vec2(cos(swirl), sin(swirl)) * (0.6 + r * 2.2);
  float n1 = vnoise2(q * 1.7 + vec2(t * 0.25, -t * 0.2));
  // second octave as a swirl-warped sine: one value-noise per pixel is all the disc can afford
  float n2 = 0.5 + 0.5 * sin(swirl * 5.0 + r * 9.0 - t * 1.2 + n1 * 3.5);
  float fil = smoothstep(0.42, 0.62, n1 * 0.55 + n2 * 0.45);            // bright liquid filaments
  float rip = pow(sin(r * 14.0 - t * 2.4 + n1 * 3.0) * 0.5 + 0.5, 4.0);  // a few soft ripples
  float rim = smoothstep(0.60, 0.97, r);
  float rimCore = smoothstep(0.90, 0.99, r);
  vec3 col = mix(uDeep, uTint, clamp(r * 0.45 + fil * 0.7 - 0.1, 0.0, 1.0)) * (2.2 + fil * 6.5 + rip * 3.0);
  col += uTint * rim * 6.0 + vec3(1.0) * rimCore * 4.0;
  // see-through in the middle so the world behind shimmers through the light
  float alpha = 0.16 + fil * 0.42 + rip * 0.18 + rim * 0.45;
  alpha = clamp(alpha, 0.0, 0.85) * (1.0 - smoothstep(0.985, 1.0, r));
  writeOut(col, alpha);
}
`,I=`
${P}
void main(){
  vec2 p = vLocal.xy / ${A.toFixed(2)};
  float r = length(p);
  if (r > 1.0) discard;
  float shimmer = vnoise2(vLocal.xy * 0.9 + vec2(uTime * 0.35, -uTime * 0.27) + uPhase) * 0.6 + 0.7;
  float fall = pow(1.0 - r, 2.2);
  vec3 col = mix(uDeep, uTint, 0.5 + 0.5 * fall) * 6.0 * shimmer;
  writeOut(col, fall * 0.6);
}
`,L=`
${P}
void main(){
  float h = clamp(vLocal.y / ${k.toFixed(1)} + 0.5, 0.0, 1.0);
  vec3 V = normalize(uCamPos - vWorld);
  vec3 N = normalize(vNormal);
  // a cylinder of glowing haze is thickest through its middle
  float thick = pow(abs(dot(N, V)), 1.4);
  float ang = atan(vLocal.z, vLocal.x);
  float haze = vnoise2(vec2(ang * 1.5 + uPhase, h * 9.0 - uTime * 0.55));
  haze = 0.55 + 0.9 * haze;
  float fade = pow(1.0 - h, 1.8) * smoothstep(0.0, 0.08, h);
  float pulse = 0.9 + 0.1 * sin(uTime * 2.0 + uPhase);
  vec3 col = mix(uDeep, uTint, 0.6 + 0.4 * h) * 6.5 * haze * pulse;
  float alpha = fade * thick * 0.42 * haze;
  if (alpha < 0.01) discard;   // skip the MRT blend where the haze has thinned to nothing
  writeOut(col, alpha);
}
`,R=`
precision highp float;
in vec3 aSeed;
uniform mat4 modelMatrix;
uniform mat4 viewMatrix;
uniform mat4 projectionMatrix;
uniform mat4 uViewProjNJ;
uniform mat4 uPrevViewProjNJ;
uniform vec3 uCamPos;
uniform vec2 uResolution;
uniform float uTime;
uniform float uPhase;
out float vFade;
out float vTwinkle;
out vec3 vWorld;
out vec4 vClipNJ;
out vec4 vPrevClipNJ;
void main(){
  // Each sparkle rises through the ring on its own loop; nothing is stored.
  float speed = mix(0.9, 1.9, aSeed.z);
  float life = fract(uTime * speed * 0.14 + aSeed.x * 7.0 + uPhase);
  float rad = ${T.toFixed(1)} * 0.92 * sqrt(aSeed.x);
  float ang = aSeed.y * 6.2831853 + life * 2.2 + uTime * 0.15;
  vec3 local = vec3(cos(ang) * rad, mix(-1.5, ${15 .toFixed(1)}, life), (aSeed.z - 0.5) * 2.4);
  // pull them toward the ring's centre as they climb so the cloud reads as a fountain
  local.xz *= mix(1.0, 0.35, life * life);
  local.y += ${D.toFixed(1)} - ${T.toFixed(1)};
  vec4 wp = modelMatrix * vec4(local, 1.0);
  vWorld = wp.xyz;
  vFade = smoothstep(0.0, 0.12, life) * (1.0 - smoothstep(0.7, 1.0, life));
  vTwinkle = 0.55 + 0.45 * sin(uTime * mix(5.0, 11.0, aSeed.y) + aSeed.x * 40.0);
  float dist = length(uCamPos - wp.xyz);
  float px = mix(0.16, 0.30, aSeed.y) * uResolution.y / max(dist, 1.0);
  gl_PointSize = clamp(px, 1.5, 18.0);
  vClipNJ = uViewProjNJ * wp;
  vPrevClipNJ = uPrevViewProjNJ * wp;
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`,z=`
precision highp float;
uniform vec3 uCamPos;
uniform vec3 uTint;
in float vFade;
in float vTwinkle;
in vec3 vWorld;
in vec4 vClipNJ;
in vec4 vPrevClipNJ;
layout(location = 0) out vec4 oColor;
layout(location = 1) out vec4 oVelocity;
void main(){
  vec2 q = gl_PointCoord * 2.0 - 1.0;
  float d = length(q);
  if (d > 1.0) discard;
  // soft core plus a four-point star
  float core = pow(1.0 - d, 2.2);
  // four tapering arms: bright at the centre, gone before the sprite edge
  float ax = pow(max(1.0 - abs(q.y), 0.0), 10.0) * pow(max(1.0 - abs(q.x), 0.0), 1.5);
  float ay = pow(max(1.0 - abs(q.x), 0.0), 10.0) * pow(max(1.0 - abs(q.y), 0.0), 1.5);
  float a = (core + max(ax, ay) * 0.6) * vFade * vTwinkle;
  vec3 col = mix(uTint, vec3(1.0), core * 0.7) * 16.0;
  oColor = vec4(col, clamp(a, 0.0, 1.0));
  float dist = length(vWorld - uCamPos);
  vec2 cur = vClipNJ.xy / max(vClipNJ.w, 1e-6);
  vec2 prv = vPrevClipNJ.xy / max(vPrevClipNJ.w, 1e-6);
  oVelocity = vec4((cur - prv) * 0.5, dist, 1.0);
}
`;function B(e,n,r,i,a={}){return new u({name:`PortalGlow`,glslVersion:t,vertexShader:N,fragmentShader:e,uniforms:{uCamPos:b.uCamPos,uTime:b.uTime,uViewProjNJ:b.uViewProjNJ,uPrevViewProjNJ:b.uPrevViewProjNJ,uFogDensity:b.uFogDensity,uEnvMap:b.uEnvMap,uEnvMaxLod:b.uEnvMaxLod,uTint:{value:n},uDeep:{value:r},uPhase:{value:i}},transparent:!0,depthWrite:!1,depthTest:!0,blending:1,side:2,...a})}var V=new f;function H(e,t){let n=e.index?e.toNonIndexed():e,r=n.attributes.position.count,i=new Float32Array(r*3);V.set(t);for(let e=0;e<r;e++)i[e*3]=V.r,i[e*3+1]=V.g,i[e*3+2]=V.b;return n.setAttribute(`color`,new l(i,3)),n!==e&&e.dispose(),n}function U(){let e=[H(new h(1.15,20,14),16769354)];for(let t=0;t<8;t++){let n=new m(.34,1.15,.34);n.translate(0,2.05,0),n.rotateZ(t*Math.PI/4),e.push(H(n,16751130))}return[{geom:S(e,!1)}]}function W(){let e=new c,t=4.6,n=.62,r=.62;for(let r=0;r<=28;r++){let i=-4.6/2+t*r/28,a=Math.sin(i*2.2)*n;r===0?e.moveTo(i,a):e.lineTo(i,a)}for(let i=28;i>=0;i--){let a=-4.6/2+t*i/28;e.lineTo(a,Math.sin(a*2.2)*n-r)}e.closePath();let i=new s(e,{depth:.5,bevelEnabled:!1});i.translate(0,r*.5,-.25);let a=new h(.42,12,8);return a.translate(-4.6/2+.55,Math.sin((-4.6/2+.55)*2.2)*n+.35,0),[{geom:S([H(i,5498623),H(a,16777215)],!1)}]}function G(){let e=[[0,0,0,1],[-1.1,-.2,.1,.75],[1.05,-.15,-.1,.8],[.25,.5,.25,.7]].map(([e,t,n,r])=>{let i=new h(r,16,12);return i.translate(e,t+1.4,n),H(i,13350655)}),t=new c;[[.5,.3],[-.7,-1.3],[.15,-1.3],[-.75,-3.1],[1.05,-1.05],[.25,-1.05],[1.15,.3]].forEach(([e,n],r)=>r===0?t.moveTo(e,n):t.lineTo(e,n)),t.closePath();let n=new s(t,{depth:.45,bevelEnabled:!1});return n.translate(-.2,.55,-.22),[{geom:S(e,!1)},{geom:H(n,16773995),emissive:16764992}]}function K(){let e=[],t=new r(1.55,.55,12,28,Math.PI*1.25);t.rotateZ(Math.PI*.55),t.translate(.35,1.05,0),e.push(H(t,3107839));let n=new c;[[-2.7,-1.35],[1.9,-1.35],[1.9,-.5],[.4,.95],[-.9,.35],[-2.7,-.55]].forEach(([e,t],r)=>r===0?n.moveTo(e,t):n.lineTo(e,t)),n.closePath();let i=new s(n,{depth:.6,bevelEnabled:!1});i.translate(0,0,-.3),e.push(H(i,1986518));let a=[[-.95,2.05,.42],[-.3,2.45,.5],[.45,2.6,.5],[1.15,2.4,.42],[1.7,1.95,.36]].map(([e,t,n])=>{let r=new h(n,12,8);return r.translate(e,t,0),H(r,16777215)});return[{geom:S(e,!1)},{geom:S(a,!1),emissive:14674175}]}function q(){let e=[[0,0,0,1.1],[-1.25,-.2,.1,.8],[1.2,-.15,-.1,.85],[.3,.6,.25,.75],[-.5,.45,-.2,.6]].map(([e,t,n,r])=>{let i=new h(r,16,12);return i.translate(e,t+1.5,n),H(i,3811932)}),t=(e,t)=>{let n=new c;[[.5,.3],[-.7,-1.3],[.15,-1.3],[-.75,-3.1],[1.05,-1.05],[.25,-1.05],[1.15,.3]].forEach(([r,i],a)=>a===0?n.moveTo(r*t+e,i*t):n.lineTo(r*t+e,i*t)),n.closePath();let r=new s(n,{depth:.45,bevelEnabled:!1});return r.translate(0,.6,-.22),r},n=S([H(t(-.95,.95),16773995),H(t(.75,.75),15129855)],!1);return[{geom:S(e,!1)},{geom:n,emissive:16769126}]}function J(){let e=[],t=new d(.75,2.6,6,16);t.rotateZ(Math.PI/2),e.push(H(t,16757820));let n=new m(1,.75,.7);n.translate(.15,.95,0),e.push(H(n,16751130));let r=new p(.09,.09,.8,8);r.translate(.35,1.7,0),e.push(H(r,4213340));let i=new m(.42,.16,.16);i.translate(.5,2.05,0),e.push(H(i,4213340));let a=new m(.5,1.3,.14);a.translate(-1.85,.1,0),e.push(H(a,16751130));let o=new m(.5,.14,1.3);o.translate(-1.85,0,0),e.push(H(o,16751130));let s=new p(.22,.22,.2,12);s.rotateX(Math.PI/2),s.translate(.9,.05,.72),e.push(H(s,9434111));let c=[[2.2,.9,.22],[2.55,1.5,.16],[2.75,2.05,.12]].map(([e,t,n])=>{let r=new h(n,10,8);return r.translate(e,t,0),H(r,16777215)});return[{geom:S(e,!1)},{geom:S(c,!1),emissive:10484991}]}var Y={lagoon:U,swell:W,storm:G,hub:U,giant:K,tempest:q,deep:J};new o;var X=class{constructor(t){this.game=t,this.scene=t.scene,this.sea=t.sea,this.atmosphere=t.app.atmosphere,this.group=new e,this.group.name=`portals`,this.scene.add(this.group),this.portals=[],this.transitioning=!1,this.lastDest=void 0,this._overlay=null,this._geo=null}_sharedGeometry(){if(this._geo)return this._geo;let e=new v(T,56),t=new v(A,40),n=new p(.9,T*.55,k,20,1,!0),a=new Float32Array(480);for(let e=0;e<a.length;e++)a[e]=Math.random();let s=new _;return s.setAttribute(`position`,new l(new Float32Array(480),3)),s.setAttribute(`aSeed`,new l(a,3)),s.boundingSphere=new i(new o(0,D,0),T*2.5),this._geo={torus:new r(T,E,12,72),disc:e,column:n,pool:t,sparkles:s,icons:{}},this._geo}build(r){this.dispose(!1);let i=this._sharedGeometry();r.forEach((r,o)=>{let s=M[r.dest]||M.hub,c=new f(s.tint),l=new f(s.deep),d=o*2.39996,p=new e;p.position.set(r.x,this.sea.heightAt(r.x,r.z),r.z),p.rotation.y=r.heading;let m=new w({color:16774876,emissive:c.clone().multiplyScalar(1.8),roughness:.28,metal:.45},this.atmosphere),h=new a(i.torus,m);h.position.y=D,C(h);let _=new a(i.disc,B(F,c,l,d));_.position.y=D,_.renderOrder=3;let v=new a(i.column,B(L,c,l,d,{side:0}));v.position.y=k*.5-1.5,v.renderOrder=2;let y=new a(i.pool,B(I,c,l,d));y.rotation.x=-Math.PI/2,y.position.y=.45,y.renderOrder=1,i.icons[r.dest]||(i.icons[r.dest]=(Y[r.dest]||U)());let x=new e,S=[];for(let e of i.icons[r.dest]){let t=new w({color:16777215,roughness:.4,metal:.1,vertexColors:!0,emissive:e.emissive===void 0?c.clone().multiplyScalar(2.6):new f(e.emissive).multiplyScalar(3)},this.atmosphere);S.push(t),x.add(C(new a(e.geom,t)))}x.position.y=O,x.scale.setScalar(1.7);let T=new u({name:`PortalSparkles`,glslVersion:t,vertexShader:R,fragmentShader:z,uniforms:{uCamPos:b.uCamPos,uResolution:b.uResolution,uTime:b.uTime,uViewProjNJ:b.uViewProjNJ,uPrevViewProjNJ:b.uPrevViewProjNJ,uTint:{value:c},uPhase:{value:d}},transparent:!0,depthWrite:!1,depthTest:!0,blending:1}),E=new g(i.sparkles,T);E.renderOrder=4,p.add(h,_,v,y,x,E),this.group.add(p),this.portals.push({def:r,dest:r.dest,root:p,ring:h,disc:_,column:v,icon:x,sparkles:E,normal:new n(Math.sin(r.heading),Math.cos(r.heading)),right:new n(Math.cos(r.heading),-Math.sin(r.heading)),side:0,cooldown:0,bobY:p.position.y,phase:d,materials:[m,_.material,v.material,y.material,...S,T]})})}update(e){let t=this.game.time;for(let n of this.portals){let r=this.sea.heightAt(n.def.x,n.def.z)*.7;n.bobY+=(r-n.bobY)*(1-Math.exp(-e*1.6)),n.root.position.y=n.bobY,n.icon.rotation.y+=e*.7,n.icon.position.y=O+Math.sin(t*1.1+n.phase)*.35,n.ring.rotation.z=Math.sin(t*.5+n.phase)*.02,n.cooldown>0&&(n.cooldown-=e)}}test(e){if(this.transitioning)return null;let t=e.position;for(let e of this.portals){let n=t.x-e.def.x,r=t.z-e.def.z,i=n*e.normal.x+r*e.normal.y,a=i>0?1:-1;if(e.side===0){e.side=a;continue}if(a!==e.side&&(e.side=a,!(e.cooldown>0)&&Math.abs(n*e.right.x+r*e.right.y)<T-E*.5&&Math.abs(i)<12&&Math.abs(t.y-e.root.position.y)<T))return e.cooldown=j,this.lastDest=e.dest,e.dest}return null}async transition(e,t=this.lastDest){let n=M[t]||M.hub,r=this._ensureOverlay();this.transitioning=!0,r.style.setProperty(`--portal-tint`,`#`+n.tint.toString(16).padStart(6,`0`)),r.classList.remove(`wr-portal-in`),this.game.audio?.portal?.(),r.offsetWidth,r.classList.add(`wr-portal-out`),await Z(620);try{await e?.()}catch(e){console.error(`[portals] transition callback failed`,e)}r.classList.remove(`wr-portal-out`),r.classList.add(`wr-portal-in`),await Z(820),r.classList.remove(`wr-portal-in`),this.transitioning=!1}_ensureOverlay(){if(this._overlay)return this._overlay;if(!document.getElementById(`wr-portal-style`)){let e=document.createElement(`style`);e.id=`wr-portal-style`,e.textContent=`
#hud .wr-portal { position: absolute; inset: 0; pointer-events: none; opacity: 0; --portal-tint: #ffd84d;
  background: radial-gradient(circle at 50% 50%, #ffffff 0%, #ffffff 28%, var(--portal-tint) 62%, #ffffff 100%);
  clip-path: circle(0% at 50% 50%); }
#hud .wr-portal.wr-portal-out { opacity: 1; clip-path: circle(80% at 50% 50%);
  transition: clip-path 0.6s cubic-bezier(0.2, 0.8, 0.3, 1), opacity 0.2s ease-out; }
#hud .wr-portal.wr-portal-in { opacity: 0; clip-path: circle(80% at 50% 50%); transition: opacity 0.8s ease-in-out; }
#hud .wr-portal .wr-portal-rings { position: absolute; inset: 0; opacity: 0; }
#hud .wr-portal.wr-portal-out .wr-portal-rings { opacity: 1; animation: wr-portal-rings 0.6s ease-out forwards; }
#hud .wr-portal .wr-portal-rings::before, #hud .wr-portal .wr-portal-rings::after { content: ''; position: absolute;
  left: 50%; top: 50%; width: 30vmax; height: 30vmax; margin: -15vmax 0 0 -15vmax; border-radius: 50%;
  border: 2.5vmax solid var(--portal-tint); opacity: 0.55; box-shadow: 0 0 6vmax var(--portal-tint) inset; }
#hud .wr-portal .wr-portal-rings::after { width: 60vmax; height: 60vmax; margin: -30vmax 0 0 -30vmax; border-width: 1vmax; opacity: 0.35; }
@keyframes wr-portal-rings { from { transform: scale(0.1); } to { transform: scale(2.4); } }`,document.head.appendChild(e)}let e=document.createElement(`div`);e.className=`wr-portal`;let t=document.createElement(`div`);return t.className=`wr-portal-rings`,e.appendChild(t),(document.getElementById(`hud`)||document.body).appendChild(e),this._overlay=e,e}dispose(e=!0){for(let e of this.portals){this.group.remove(e.root);for(let t of e.materials)t.dispose()}if(this.portals.length=0,e){if(this._geo){let e=this._geo;e.torus.dispose(),e.disc.dispose(),e.column.dispose(),e.pool.dispose(),e.sparkles.dispose();for(let t in e.icons)for(let n of e.icons[t])n.geom.dispose();this._geo=null}this.scene.remove(this.group),this._overlay?.remove(),this._overlay=null}}};function Z(e){return new Promise(t=>setTimeout(t,e))}function Q(e){let t=new X(e),n=e.player.body,r=Math.sin(n.heading),i=Math.cos(n.heading),a=Math.cos(n.heading),o=-Math.sin(n.heading),s=[-20,0,20].map((e,t)=>({x:n.position.x+r*40+a*e,z:n.position.z+i*40+o*e,heading:n.heading,dest:[`lagoon`,`swell`,`storm`][t]}));t.build(s);let c=e.update.bind(e);return e.update=(n,r)=>{c(n,r),t.update(n);let i=t.test(e.player.body);i&&(console.log(`[portals] entered`,i),t.transition(async()=>{console.log(`[portals] swapping world ->`,i)},i))},e.devPortals=t,t}export{M as PORTAL_TINTS,X as Portals,Q as devInstall};