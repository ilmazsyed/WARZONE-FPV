import{Ot as e,Q as t,Rt as n,X as r,a as i,b as a,o}from"./three.module-2qqCvHpi.js";import{a as s,s as c}from"./main-CL8g6ZRz.js";import{FOAM_HAZE_GLSL as l,FOAM_LIGHT_GLSL as u,makeFoamMaterial as d}from"./Wake-CwwC0TAN.js";var f=96,p=4,m=[0,.22,.58,1],h=2,g=8,_=-.1,v=.14,y=.15,b=`
precision highp float;
precision highp sampler2D;
${c}
${s}
${u}
in vec3 position;
in vec4 aData;        // t across (0 beach .. 1 sea), island seed, outward normal xz
uniform mat4 viewMatrix;
uniform mat4 projectionMatrix;
uniform mat4 uViewProjNJ;
uniform mat4 uPrevViewProjNJ;
uniform vec3 uCamPos;
out vec3 vWorld;
out vec4 vData;
out vec3 vWhite;
out vec3 vSkyAmb;
out vec4 vClipNJ;
out vec4 vPrevClipNJ;
out float vFade;
out float vFar;
void main(){
  vWorld = position;
  vData = aData;
  vWhite = foamRadiance(vSkyAmb);
  float dist = length(position - uCamPos);
  vFade = 1.0 - smoothstep(${520 .toFixed(1)}, ${720 .toFixed(1)}, dist);
  // a 10 m band is a pixel wide at 300 m: broaden the swash with distance so
  // the surf line stays legible on a far beach instead of dithering away
  vFar = smoothstep(60.0, 350.0, dist);
  vec4 wp = vec4(position, 1.0);
  vClipNJ = uViewProjNJ * wp;
  vPrevClipNJ = uPrevViewProjNJ * wp;
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`,x=`
precision highp float;
precision highp sampler2D;
${l}
uniform sampler2D uFoamTex;
uniform float uTime;
uniform float uSurf;          // 1 = calm lagoon .. ~1.8 = storm surf
in vec3 vWorld;
in vec4 vData;
in vec3 vWhite;
in vec3 vSkyAmb;
in vec4 vClipNJ;
in vec4 vPrevClipNJ;
in float vFade;
in float vFar;
layout(location = 0) out vec4 oColor;
layout(location = 1) out vec4 oVelocity;
void main(){
  if (vFade < 0.01) discard;
  float t = vData.x;
  float seed = vData.y;
  vec2 n = vData.zw;
  // along-shore phase from world position: no seam where a loop closes
  float along = vWorld.x * 0.71 + vWorld.z * 0.43 + seed * 13.7;

  // Swash: the standing foam line at the waterline, surging up and down the
  // beach with two incommensurate periods so it never loops visibly.
  float surge = sin(uTime * 0.75 + along * 0.045) * 0.6 + sin(uTime * 0.31 - along * 0.021) * 0.4;
  float line = 0.24 + surge * 0.09 * uSurf;
  float swash = exp(-pow((t - line) / (0.22 * uSurf * (1.0 + vFar)), 2.0)) * (1.1 + 0.2 * surge + 0.5 * vFar);

  // Breakers: a foam pulse born at the seaward edge every ~6.5 s that runs up
  // the shelf, whitens as it breaks and dies on the sand.
  float ph = fract(uTime / 6.5 + along * 0.0035 + sin(along * 0.11) * 0.06 + seed * 0.37);
  float tw = mix(1.0, 0.24, ph);
  float pulse = exp(-pow((t - tw) / 0.15, 2.0)) * smoothstep(0.0, 0.35, ph) * (1.0 - smoothstep(0.72, 1.0, ph)) * (0.8 + 0.6 * uSurf);
  // second, offset train so the surf line is never empty between pulses
  float ph2 = fract(ph + 0.5 + sin(along * 0.05) * 0.1);
  float tw2 = mix(1.0, 0.24, ph2);
  pulse += exp(-pow((t - tw2) / 0.12, 2.0)) * smoothstep(0.0, 0.35, ph2) * (1.0 - smoothstep(0.72, 1.0, ph2)) * 0.6 * uSurf;

  // thinning streaks of spent foam drifting seaward
  float fringe = (1.0 - smoothstep(0.30, 1.0, t)) * 0.30;
  float density = (swash + pulse + fringe) * smoothstep(0.0, 0.10, t) * (1.0 - smoothstep(0.78, 1.0, t));
  if (density < 0.06) discard;

  // Foam texture in world space, drifting shoreward (against the normal).
  vec4 fx = texture(uFoamTex, vWorld.xz * 0.11 - n * uTime * 0.055 + vec2(uTime * 0.004, 0.0));
  vec4 fx2 = texture(uFoamTex, vWorld.xz * 0.42 - n * uTime * 0.11);
  float clusters = fx.r * 0.55 + fx2.r * 0.45;
  float bubbles = fx2.g * 0.6 + fx.g * 0.4;
  float dissolve = fx.a * 0.5 + fx2.a * 0.5;

  float noise = smoothstep(0.18, 0.80, dissolve * 0.5 + clusters * 0.5);
  float carved = density * (0.30 + noise * 1.15 + 0.5 * vFar);
  float onset = 0.20 + t * 0.30;
  float foam = smoothstep(onset, onset + 0.30, carved);
  foam *= mix(0.45, 1.0, bubbles);
  if (foam < 0.004) discard;

  float dist = length(vWorld - uCamPos);
  vec3 col = vWhite * (1.0 + 0.25 * bubbles + 0.2 * pulse);
  col = applyHaze(col, vSkyAmb, dist);

  oColor = vec4(col, clamp(foam, 0.0, 1.0) * 0.92 * vFade);
  vec2 cur = vClipNJ.xy / max(vClipNJ.w, 1e-6);
  vec2 prv = vPrevClipNJ.xy / max(vPrevClipNJ.w, 1e-6);
  oVelocity = vec4((cur - prv) * 0.5, dist, 1.0);
}
`;function S(e,t,n,r,i,a,o,s){let c=a,l=e(t+r*a,n+i*a);if(l<_)return-1;for(let u=a+s;u<=o+1e-6;u+=s){let a=e(t+r*u,n+i*u);if(a<_){let a=c,o=u;for(let s=0;s<7;s++){let s=(a+o)*.5;e(t+r*s,n+i*s)<_?o=s:a=s}return(a+o)*.5}c=u,l=a}return-1}function C(e,t){let n=[],r=e.radius*.3,i=e.radius*1.9;for(let a=0;a<f;a++){let o=a/f*Math.PI*2,s=Math.cos(o),c=Math.sin(o),l=S(t,e.x,e.z,s,c,r,i,2.5);l<0||n.push({x:e.x+s*l,z:e.z+c*l,nx:s,nz:c})}return n}function w(e,t){let n=e.arc,r=1.6*n.thick/n.r,i=n.a0-r,a=n.a1+r,o=[],s=[],c=Math.min(n.thick*2.2,n.r-1);for(let r=0;r<=f;r++){let l=i+(a-i)*(r/f),u=Math.cos(l),d=Math.sin(l),p=e.x+u*n.r,m=e.z+d*n.r,h=S(t,p,m,u,d,0,c,2.5),g=S(t,p,m,-u,-d,0,c,2.5);h<0||g<0||(o.push({x:p+u*h,z:m+d*h,nx:u,nz:d}),s.push({x:p-u*g,z:m-d*g,nx:-u,nz:-d}))}return s.reverse(),o.concat(s)}var T=class{constructor(e){this.game=e,this.scene=e.scene,this.sea=e.sea,this.material=d(`ShoreFoam`,b,x,e.app.atmosphere),this.material.uniforms.uSurf={value:1},this.mesh=null,this.islands=[],this.seaward=g,this.frame=0}build(s){this._clear();let c=s?.def?.islands,l=s?.terrainAt;if(!c?.length||typeof l!=`function`)return;let u=s.def.weather?.patch?.swellHs??.5;this.seaward=g+u*2.5,this.material.uniforms.uSurf.value=r.clamp(.9+u*.4,.9,1.8),this.offsets=m.map(e=>-2+e*(h+this.seaward));let d=[],f=0;for(let e of c){let t=e.shape===`crescent`&&e.arc?w(e,l):C(e,l);if(t.length<3)continue;let n=new Float32Array(t.length*p),r=0,i=0;for(let e=0;e<t.length;e++){let a=t[e];r+=a.x,i+=a.z;for(let t=0;t<p;t++){let r=this.offsets[t];n[e*p+t]=l(a.x+a.nx*r,a.z+a.nz*r)}}r/=t.length,i/=t.length;let a=0;for(let e of t)a=Math.max(a,Math.hypot(e.x-r,e.z-i));d.push({start:f,count:t.length,pts:t,terrain:n,seed:d.length,cx:r,cz:i,r:a+this.seaward,far:!0,dirty:!0}),f+=t.length}if(!f)return;let _=f*p,v=new o;this.pos=new i(new Float32Array(_*3),3).setUsage(a);let y=new Float32Array(_*4),b=new(_>65535?Uint32Array:Uint16Array)(f*3*6),x=0;for(let e of d)for(let t=0;t<e.count;t++){let n=e.pts[t],r=(t+1)%e.count;for(let i=0;i<p;i++){let a=(e.start+t)*p+i;if(y[a*4]=m[i],y[a*4+1]=e.seed,y[a*4+2]=n.nx,y[a*4+3]=n.nz,i<3){let t=a,n=(e.start+r)*p+i,o=a+1,s=n+1;b[x++]=t,b[x++]=n,b[x++]=o,b[x++]=o,b[x++]=n,b[x++]=s}}}v.setAttribute(`position`,this.pos),v.setAttribute(`aData`,new i(y,4)),v.setIndex(new i(b,1)),v.boundingSphere=new e(new n,1e5),this.mesh=new t(v,this.material),this.mesh.name=`shore-foam`,this.mesh.frustumCulled=!1,this.mesh.renderOrder=1,this.islands=d;for(let e of d)this._layIsland(e,!1);this.pos.needsUpdate=!0,this.scene.add(this.mesh),this.vertices=_,this.triangles=f*3*2}get grid(){return this.sea.coarse||this.sea}_layIsland(e,t){let n=this.pos.array,r=this.sea,i=this.grid,a=t&&i.ready,o=this.game.app.ocean?.significantWaveHeight||0,s=a?v+o*.25:.64+o*.4;for(let t=0;t<e.count;t++){let o=e.pts[t];for(let c=0;c<p;c++){let l=this.offsets[c],u=o.x+o.nx*l,d=o.z+o.nz*l,f=(a&&i.contains(u,d)?r.heightAt(u,d):r.meanHeight(u,d))+s,m=(e.start+t)*p+c;n[m*3]=u,n[m*3+1]=Math.max(e.terrain[t*p+c]+y,f),n[m*3+2]=d}}}update(e){if(!this.mesh||e<=0)return;let t=this.grid,n=this.frame++,r=t.origin.x+t.span*.5,i=t.origin.y+t.span*.5,a=t.span*.5;this.pos.updateRanges.length=0;let o=!1;for(let e=0;e<this.islands.length;e++){let t=this.islands[e],s=Math.abs(t.cx-r)<a+t.r&&Math.abs(t.cz-i)<a+t.r;(s?(n&1)==(e&1):n%24==e%24||t.far!==s)&&(t.far=!s,this._layIsland(t,s),this.pos.addUpdateRange(t.start*p*3,t.count*p*3),o=!0)}o&&(this.pos.needsUpdate=!0)}_clear(){this.mesh&&=(this.scene.remove(this.mesh),this.mesh.geometry.dispose(),null),this.islands=[],this.pos=null}dispose(){this._clear(),this.material.dispose()}};function E(e){if(e.shoreFoam)return e.shoreFoam;let t=new T(e);t.build(e.world);let n=e.loadWorld.bind(e);e.loadWorld=async(r,i)=>{await n(r,i),t.build(e.world)};let r=e.update.bind(e),i=e.params?.get(`skip`),a=!1;return e.update=(n,o)=>{r(n,o),t.update(n),!a&&i&&i!==`title`&&e.state===`hub`&&!e._transitioning&&e.world?.id!==i&&e.mods?.Worlds?.WORLDS?.[i]&&(a=!0,e.enterWorld(i))},e.devShoreFoam=t,console.log(`[ShoreFoam] ${t.islands.length} islands, ${t.triangles||0} triangles`),t}export{T as ShoreFoam,E as devInstall};