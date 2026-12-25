const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./Director-D8JNAo83.js","./three.module-2qqCvHpi.js","./Game-DIv9hE5k.js"])))=>i.map(i=>d[i]);
import{A as e,Ct as t,D as n,E as r,Ft as i,Ht as a,It as o,K as s,Lt as c,M as l,O as u,Ot as d,Pt as f,Q as p,R as m,Rt as h,T as g,U as _,Vt as v,W as y,X as b,Z as x,_ as S,_t as C,a as w,b as T,bt as E,ct as D,d as ee,dt as te,et as ne,f as O,ft as re,g as ie,h as ae,i as oe,it as k,j as se,kt as A,l as j,mt as ce,o as M,ut as le,v as ue,w as N,wt as de,xt as P,yt as fe,zt as F}from"./three.module-2qqCvHpi.js";var pe=Object.defineProperty,me=(e,t)=>{let n={};for(var r in e)pe(n,r,{get:e[r],enumerable:!0});return t||pe(n,Symbol.toStringTag,{value:`Module`}),n};(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var I={uTime:{value:0},uDt:{value:1/60},uFrame:{value:0},uResolution:{value:new c(1,1)},uInvResolution:{value:new c(1,1)},uCamPos:{value:new h},uPrevCamPos:{value:new h},uViewProj:{value:new x},uPrevViewProj:{value:new x},uInvViewProj:{value:new x},uViewProjNJ:{value:new x},uPrevViewProjNJ:{value:new x},uInvViewProjNJ:{value:new x},uJitter:{value:new c},uPrevJitter:{value:new c},uNear:{value:.1},uFar:{value:12e4},uSunDir:{value:new h(.3,.4,-.86)},uSunColor:{value:new h(1,.96,.9)},uSunIntensity:{value:22},uMoonDir:{value:new h(-.3,.5,.8)},uAtmoTurbidity:{value:1},uAtmoMieG:{value:.78},uAtmoGroundAlbedo:{value:new h(.06,.09,.12)},uAmbientColor:{value:new h(.1,.2,.35)},uWindDir:{value:new c(1,0)},uWindSpeed:{value:8},uGustiness:{value:.3},uRain:{value:0},uFogDensity:{value:0},uSprayAmount:{value:0},uWhitecapCoverage:{value:0},uStormFactor:{value:0},uSeaLevel:{value:0},uLightning0:{value:new F(0,0,0,0)},uLightning1:{value:new F(0,0,0,0)},uLightningColor:{value:new h(.75,.85,1)},uAmbientFlash:{value:0},uVortex0:{value:new F(0,0,0,0)},uVortex1:{value:new F(0,0,0,0)},uVortex2:{value:new F(0,0,0,0)},uVortex3:{value:new F(0,0,0,0)},uSoliton0:{value:new F(0,0,0,0)},uSoliton0b:{value:new F(0,0,0,0)},uSoliton1:{value:new F(0,0,0,0)},uSoliton1b:{value:new F(0,0,0,0)},uRogue:{value:new F(0,0,0,0)},uRogueB:{value:new F(0,0,0,0)},uHurricane:{value:new F(0,0,0,0)},uFoamTex:{value:null},uRippleTex:{value:null},uCurlTex:{value:null},uEnvMap:{value:null},uEnvMaxLod:{value:6},uEnvWidth:{value:256},uExposure:{value:1},uEarthCurvature:{value:1},uWaterTint:{value:new h(.012,.2,.27)},uExtinction:{value:new h(.049,.02,.016)},uDiveLight:{value:1},uDiveNight:{value:0},uDiveDeep:{value:0},uCurrent:{value:.3},uClarity:{value:1},uBioStrength:{value:1},uLamp:{value:0},uDiveForward:{value:new h(0,0,-1)},uReefShadow:{value:null},uReefShadowMatrix:{value:new x},uUnderwaterShadowMode:{value:0},uCascadeGain:{value:new h(1,1,1)},uDeepOrigin:{value:new c(0,-782)},uDeepPulse:{value:new F(0,-782,1e3,0)},uUpwelling:{value:.65},uNutrientBloom:{value:.2},uSurfaceMixing:{value:0},uCurrentScale:{value:1},uFlowForcing:{value:new F(1,0,.25,1)},uSediment:{value:0},uCameraWaterDepth:{value:20},uBottomVisible:{value:0},uCausticSlope:{value:null},uCausticSpan:{value:128},uSubmerged:{value:0},uSubFog:{value:new F(.13,.4,.42,.038)},uSubAbsorb:{value:new h(.045,.015,.006)}};function he(e,t,n,r,i){I.uTime.value=r,I.uDt.value=n,I.uFrame.value=i,I.uPrevViewProj.value.copy(I.uViewProj.value),I.uPrevViewProjNJ.value.copy(I.uViewProjNJ.value),I.uPrevCamPos.value.copy(I.uCamPos.value),e.updateMatrixWorld(),I.uViewProj.value.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),I.uInvViewProj.value.copy(I.uViewProj.value).invert(),I.uViewProjNJ.value.multiplyMatrices(t,e.matrixWorldInverse),I.uInvViewProjNJ.value.copy(I.uViewProjNJ.value).invert(),I.uCamPos.value.setFromMatrixPosition(e.matrixWorld),I.uNear.value=e.near,I.uFar.value=e.far}var ge={potato:{label:`POTATO`,renderScale:.6,maxPixelRatio:1,oceanGridX:128,oceanGridY:84,fftSize:128,cloudScale:.32,cloudSteps:34,cloudLightSteps:4,cloudEnabled:!0,sprayCount:6e3,rainCount:9e3,dof:!1,motionBlur:!1,taa:!0,envSize:128,envCloudSteps:12,spoutSteps:32},low:{label:`LOW`,renderScale:.72,maxPixelRatio:1,oceanGridX:176,oceanGridY:110,fftSize:128,cloudScale:.36,cloudSteps:48,cloudLightSteps:5,cloudEnabled:!0,sprayCount:16e3,rainCount:22e3,dof:!0,motionBlur:!0,taa:!0,envSize:128,envCloudSteps:14,spoutSteps:44},medium:{label:`MEDIUM`,renderScale:.85,maxPixelRatio:1.25,oceanGridX:240,oceanGridY:150,fftSize:256,cloudScale:.45,cloudSteps:66,cloudLightSteps:6,cloudEnabled:!0,sprayCount:4e4,rainCount:48e3,dof:!0,motionBlur:!0,taa:!0,envSize:256,envCloudSteps:16,spoutSteps:56},high:{label:`HIGH`,renderScale:1,maxPixelRatio:1.5,oceanGridX:340,oceanGridY:210,fftSize:256,cloudScale:.5,cloudSteps:96,cloudLightSteps:7,cloudEnabled:!0,sprayCount:8e4,rainCount:96e3,dof:!0,motionBlur:!0,taa:!0,envSize:256,envCloudSteps:20,spoutSteps:72},ultra:{label:`ULTRA`,renderScale:1,maxPixelRatio:2,oceanGridX:480,oceanGridY:300,fftSize:256,cloudScale:.62,cloudSteps:148,cloudLightSteps:8,cloudEnabled:!0,sprayCount:15e4,rainCount:18e4,dof:!0,motionBlur:!0,taa:!0,envSize:512,envCloudSteps:26,spoutSteps:96},game:{label:`GAME`,renderScale:.9,maxPixelRatio:1,oceanGridX:160,oceanGridY:100,oceanRings:176,oceanAngles:192,fftSize:128,cloudScale:.3,cloudRowScale:.52,cloudSteps:20,cloudLightSteps:3,cloudEnabled:!0,sprayCount:6e3,rainCount:14e3,dof:!1,motionBlur:!1,taa:!0,envSize:128,envCloudSteps:8,spoutSteps:24},gamelow:{label:`GAME LOW`,renderScale:1,maxPixelRatio:1,oceanGridX:128,oceanGridY:84,oceanRings:136,oceanAngles:160,fftSize:128,cloudScale:.25,cloudRowScale:.52,cloudSteps:16,cloudLightSteps:2,cloudEnabled:!0,sprayCount:3e3,rainCount:9e3,dof:!1,motionBlur:!1,taa:!0,envSize:128,envCloudSteps:6,spoutSteps:16}},_e=[`ultra`,`high`,`medium`,`low`,`potato`],ve=[`game`,`gamelow`],ye=24,be=400,xe=4,Se=.5,Ce=4,we=class{constructor(e=`high`){this.setPreset(e),this.adaptive=!0,this.targetMs=17.5,this.dynamicScale=1,this._acc=0,this._count=0,this._cooldown=0,this._window=new Float32Array(ye),this._scratch=new Float32Array(ye),this.history=new Float32Array(90),this.historyIndex=0,this.onDowngrade=null,this.minScale=Se,this.canUpgrade=!1}setPreset(e,t=1){this.presetName=ge[e]?e:`high`,Object.assign(this,ge[this.presetName]),this.dynamicScale=t,this._cooldown=2}get effectiveScale(){return this.renderScale*this.dynamicScale}tierAbove(){let e=ve.includes(this.presetName)?ve:_e,t=e.indexOf(this.presetName);return t>0?e[t-1]:null}tierBelow(e){let t=ve.includes(this.presetName)?ve:_e,n=t.indexOf(this.presetName);if(n<0)return null;let r=Math.min(n+e,t.length-1);return r>n?t[r]:null}_median(e){let t=this._scratch.subarray(0,e);return t.set(this._window.subarray(0,e)),t.sort(),e&1?t[e-1>>1]:(t[e/2-1]+t[e/2])*.5}_shed(e){let t=this.tierBelow(Math.max(1,Math.round(Math.log2(e/this.targetMs))));if(t&&this.onDowngrade)return this.onDowngrade(t,this.minScale),this._cooldown=3,!0;let n=this.dynamicScale;return this.dynamicScale=this.minScale,this._cooldown=2,Math.abs(n-this.dynamicScale)>1e-4}tick(e){if(this.history[this.historyIndex%this.history.length]=e,this.historyIndex++,!this.adaptive||(this._count<ye&&(this._window[this._count]=e),this._acc+=e,this._count++,this._cooldown-=e/1e3,this._count<xe)||this._count<ye&&this._acc<be)return!1;let t=this._count,n=this._acc/t,r=this._median(t);if(this._acc=0,this._count=0,this._cooldown>0)return!1;if(r>this.targetMs*Ce)return this._shed(r);let i=this.dynamicScale;if(n>this.targetMs*1.25){let e=this.tierBelow(1);if(this.dynamicScale<=this.minScale+.06&&e&&this.onDowngrade)return this.onDowngrade(e,1),this._cooldown=4,!0;this.dynamicScale=Math.max(this.minScale,this.dynamicScale-.09),this._cooldown=.9}else if(n<this.targetMs*.68){if(this.dynamicScale>=.999&&this.canUpgrade){let e=this.tierAbove();if(e&&this.onDowngrade)return this.onDowngrade(e,.8),this._cooldown=5,!0}this.dynamicScale=Math.min(1,this.dynamicScale+.045),this._cooldown=1.5}return Math.abs(i-this.dynamicScale)>1e-4}get averageMs(){let e=Math.min(this.historyIndex,this.history.length);if(!e)return 0;let t=0;for(let n=0;n<e;n++)t+=this.history[n];return t/e}};function Te(e=``){let t=navigator.userAgent;if(/Android|iPhone|iPad|iPod|Mobile/i.test(t))return`low`;let n=String(e).toLowerCase(),r=(...e)=>e.some(e=>n.includes(e));if(r(`swiftshader`,`llvmpipe`,`software`))return`potato`;if(/rtx\s*(40|50)\d\d/.test(n)||r(`rtx 4090`,`rtx 4080`,`rtx 5090`,`rtx 5080`))return`ultra`;if(r(`rtx`,`radeon rx 7`,`radeon rx 6`,`radeon rx 9`,`apple m3`,`apple m4`,`apple m2 max`,`apple m1 max`,`apple m2 pro`,`apple m3 pro`)||r(`geforce`,`radeon`,`apple m1`,`apple m2`,`arc a`))return`high`;if(r(`uhd graphics`,`hd graphics`,`iris`,`vega 3`,`vega 8`,`adreno`,`mali`))return`low`;if(r(`intel`))return`medium`;let i=navigator.deviceMemory||8,a=navigator.hardwareConcurrency||8;return i>=8&&a>=12?`high`:i>=8&&a>=6?`medium`:`low`}var Ee=new M;Ee.setAttribute(`position`,new w(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3)),Ee.setAttribute(`uv`,new w(new Float32Array([0,0,2,0,0,2]),2)),Ee.boundingSphere=new d(new h,4);var De=new le(-1,1,1,-1,0,1),Oe=`
out vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4( position.xy, 0.0, 1.0 );
}`,L=class{constructor(e,n={},i={}){this.material=new E({name:i.name||`FullScreenPass`,glslVersion:r,vertexShader:`precision highp float;\nprecision highp int;\nin vec3 position;\nin vec2 uv;\n${Oe}`,fragmentShader:`precision highp float;\nprecision highp int;\nprecision highp sampler2D;\nprecision highp sampler3D;\nprecision highp sampler2DArray;\n${e}`,uniforms:n,defines:i.defines||{},depthTest:!1,depthWrite:!1,blending:i.blending===void 0?0:i.blending,transparent:i.blending!==void 0&&i.blending!==0}),this.mesh=new p(Ee,this.material),this.mesh.frustumCulled=!1,this.scene=new t,this.scene.add(this.mesh)}get uniforms(){return this.material.uniforms}set(e,t){let n=this.material.uniforms[e];return n&&(n.value=t),this}define(e,t){return this.material.defines[e]!==t&&(this.material.defines[e]=t,this.material.needsUpdate=!0),this}render(e,t=null,n=!1){let r=e.getRenderTarget(),i=e.autoClear;e.autoClear=n,e.setRenderTarget(t),e.render(this.scene,De),e.setRenderTarget(r),e.autoClear=i}dispose(){this.material.dispose()}};function R(e,t,n={}){let r=new v(Math.max(1,e|0),Math.max(1,t|0),{type:n.type||1016,format:n.format||1023,minFilter:n.minFilter||1006,magFilter:n.magFilter||1006,wrapS:n.wrap||1001,wrapT:n.wrap||1001,depthBuffer:!!n.depthBuffer,stencilBuffer:!1,generateMipmaps:!!n.mipmaps,count:n.count||1});if(r.texture.name=n.name||`rt`,n.anisotropy&&(r.texture.anisotropy=n.anisotropy),n.count>1)for(let e=0;e<n.count;e++)r.textures[e].name=`${n.name||`rt`}[${e}]`,r.textures[e].minFilter=n.minFilter||1006,r.textures[e].magFilter=n.magFilter||1006,r.textures[e].wrapS=n.wrap||1001,r.textures[e].wrapT=n.wrap||1001,r.textures[e].generateMipmaps=!!n.mipmaps,n.anisotropy&&(r.textures[e].anisotropy=n.anisotropy);return r}var ke=class{constructor(e,t,n={}){this.a=R(e,t,{...n,name:(n.name||`pp`)+`A`}),this.b=R(e,t,{...n,name:(n.name||`pp`)+`B`})}swap(){let e=this.a;this.a=this.b,this.b=e}get read(){return this.a}get write(){return this.b}setSize(e,t){this.a.setSize(e,t),this.b.setSize(e,t)}dispose(){this.a.dispose(),this.b.dispose()}},z=`
#ifndef NOISE_GLSL
#define NOISE_GLSL 1

float hash11(float p){ p = fract(p * 0.1031); p *= p + 33.33; p *= p + p; return fract(p); }
float hash12(vec2 p){ vec3 p3 = fract(vec3(p.xyx) * 0.1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }
float hash13(vec3 p3){ p3 = fract(p3 * 0.1031); p3 += dot(p3, p3.zyx + 31.32); return fract((p3.x + p3.y) * p3.z); }
vec2 hash22(vec2 p){ vec3 p3 = fract(vec3(p.xyx) * vec3(0.1031, 0.1030, 0.0973)); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.xx + p3.yz) * p3.zy); }
vec3 hash33(vec3 p3){ p3 = fract(p3 * vec3(0.1031, 0.1030, 0.0973)); p3 += dot(p3, p3.yxz + 33.33); return fract((p3.xxy + p3.yxx) * p3.zyx); }
vec3 hash32(vec2 p){ vec3 p3 = fract(vec3(p.xyx) * vec3(0.1031, 0.1030, 0.0973)); p3 += dot(p3, p3.yxz + 33.33); return fract((p3.xxy + p3.yzz) * p3.zyx); }

// ------------------------------------------------------------- value noise
float vnoise2(vec2 x){
  vec2 i = floor(x), f = fract(x);
  vec2 u = f * f * (3.0 - 2.0 * f);
  float a = hash12(i), b = hash12(i + vec2(1,0)), c = hash12(i + vec2(0,1)), d = hash12(i + vec2(1,1));
  return mix(mix(a,b,u.x), mix(c,d,u.x), u.y);
}
float vnoise3(vec3 x){
  vec3 i = floor(x), f = fract(x);
  vec3 u = f * f * (3.0 - 2.0 * f);
  float n000 = hash13(i + vec3(0,0,0)), n100 = hash13(i + vec3(1,0,0));
  float n010 = hash13(i + vec3(0,1,0)), n110 = hash13(i + vec3(1,1,0));
  float n001 = hash13(i + vec3(0,0,1)), n101 = hash13(i + vec3(1,0,1));
  float n011 = hash13(i + vec3(0,1,1)), n111 = hash13(i + vec3(1,1,1));
  return mix(mix(mix(n000,n100,u.x), mix(n010,n110,u.x), u.y),
             mix(mix(n001,n101,u.x), mix(n011,n111,u.x), u.y), u.z);
}

// ----------------------------------------------------- tileable perlin 3D
vec3 tileHash33(vec3 p, float period){
  p = mod(p, vec3(period));
  return normalize(hash33(p) * 2.0 - 1.0);
}
float perlin3Tiled(vec3 x, float period){
  vec3 i = floor(x), f = fract(x);
  vec3 u = f*f*f*(f*(f*6.0-15.0)+10.0);
  float n = 0.0;
  for (int dz = 0; dz <= 1; dz++)
  for (int dy = 0; dy <= 1; dy++)
  for (int dx = 0; dx <= 1; dx++) {
    vec3 o = vec3(float(dx), float(dy), float(dz));
    vec3 g = tileHash33(i + o, period);
    float w = mix(1.0-u.x, u.x, o.x) * mix(1.0-u.y, u.y, o.y) * mix(1.0-u.z, u.z, o.z);
    n += w * dot(g, f - o);
  }
  return n;
}
float perlinFbm3(vec3 p, float period, int octaves){
  float f = 0.0, amp = 0.5, per = period;
  for (int i = 0; i < 8; i++) {
    if (i >= octaves) break;
    f += amp * perlin3Tiled(p, per);
    p *= 2.0; per *= 2.0; amp *= 0.5;
  }
  return f;
}

// ------------------------------------------------------ tileable worley 3D
float worley3Tiled(vec3 p, float cells){
  p *= cells;
  vec3 i = floor(p), f = fract(p);
  float minDist = 1e9;
  for (int z = -1; z <= 1; z++)
  for (int y = -1; y <= 1; y++)
  for (int x = -1; x <= 1; x++) {
    vec3 o = vec3(float(x), float(y), float(z));
    vec3 cell = mod(i + o, vec3(cells));
    vec3 pt = o + hash33(cell);
    minDist = min(minDist, dot(pt - f, pt - f));
  }
  return clamp(sqrt(minDist), 0.0, 1.0);
}
float worleyFbm3(vec3 p, float cells){
  return worley3Tiled(p, cells) * 0.625
       + worley3Tiled(p, cells * 2.0) * 0.25
       + worley3Tiled(p, cells * 4.0) * 0.125;
}

// -------------------------------------------------------- tileable worley 2D
float worley2Tiled(vec2 p, float cells){
  p *= cells;
  vec2 i = floor(p), f = fract(p);
  float minDist = 1e9;
  for (int y = -1; y <= 1; y++)
  for (int x = -1; x <= 1; x++) {
    vec2 o = vec2(float(x), float(y));
    vec2 cell = mod(i + o, vec2(cells));
    vec2 pt = o + hash22(cell);
    minDist = min(minDist, dot(pt - f, pt - f));
  }
  return clamp(sqrt(minDist), 0.0, 1.0);
}
float vnoise2Tiled(vec2 x, float period){
  vec2 i = floor(x), f = fract(x);
  vec2 u = f*f*(3.0-2.0*f);
  float a = hash12(mod(i, period));
  float b = hash12(mod(i + vec2(1,0), period));
  float c = hash12(mod(i + vec2(0,1), period));
  float d = hash12(mod(i + vec2(1,1), period));
  return mix(mix(a,b,u.x), mix(c,d,u.x), u.y);
}
float fbm2Tiled(vec2 p, float period, int octaves){
  float f = 0.0, amp = 0.5, per = period;
  for (int i = 0; i < 8; i++) {
    if (i >= octaves) break;
    f += amp * vnoise2Tiled(p * per / period, per);
    per *= 2.0; amp *= 0.5;
  }
  return f;
}

// Interleaved gradient noise — cheap per-pixel dithering
float ign(vec2 p){ return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))); }

// Ordered 4x4 dither. Every 4x4 tile carries the sixteen values of [0,1) once,
// so averaging a tile is a stratified estimate rather than a random one.
float bayer4(vec2 p){
  ivec2 i = ivec2(mod(floor(p), 4.0));
  int b = ((i.x & 1) << 3) | ((i.y & 1) << 2) | (i.x & 2) | ((i.y & 2) >> 1);
  return (float(b) + 0.5) / 16.0;
}
float ignTemporal(vec2 p, float frame){
  p += 5.588238 * fract(frame * 0.6180339887);
  return ign(p);
}

#endif
`,Ae=`
${z}
in vec2 vUv;
layout(location = 0) out vec4 oCol;
void main(){
  vec2 p = vUv;
  // clustered bubble rafts
  float w1 = 1.0 - worley2Tiled(p, 6.0);
  float w2 = 1.0 - worley2Tiled(p, 14.0);
  float w3 = 1.0 - worley2Tiled(p, 32.0);
  float w4 = 1.0 - worley2Tiled(p, 72.0);

  float clusters = clamp(w1 * 0.55 + w2 * 0.3 + w3 * 0.18, 0.0, 1.0);
  clusters = pow(clusters, 1.35);

  float bubbles = clamp(w3 * 0.5 + w4 * 0.7, 0.0, 1.0);
  bubbles = smoothstep(0.32, 0.92, bubbles);

  float fbm = fbm2Tiled(p, 8.0, 6);
  float streak = fbm2Tiled(vec2(p.x * 0.35, p.y * 3.0), 8.0, 5);

  // dissolve mask drives foam erosion over time
  float dissolve = clamp(fbm * 0.6 + w2 * 0.4, 0.0, 1.0);

  oCol = vec4(clusters, bubbles, clamp(fbm * 1.15, 0.0, 1.0), dissolve * 0.75 + streak * 0.25);
}
`,je=`
${z}
uniform float uRes;
uniform float uSlope;
in vec2 vUv;
layout(location = 0) out vec4 oCol;
float h(vec2 p){
  float a = fbm2Tiled(p, 11.0, 5);
  float b = fbm2Tiled(p + vec2(3.71, 1.29), 26.0, 4);
  // A trace of cellular structure for the dimpled look of a wind-ruffled
  // surface, rounded off hard so it contributes shape and not creases.
  float c = smoothstep(0.10, 0.95, 1.0 - worley2Tiled(p, 30.0));
  return a * 0.56 + b * 0.30 + c * 0.14;
}
void main(){
  vec2 p = vUv;
  float e = 1.5 / uRes;
  float gx = (h(p + vec2(e, 0.0)) - h(p - vec2(e, 0.0))) / (2.0 * e);
  float gy = (h(p + vec2(0.0, e)) - h(p - vec2(0.0, e))) / (2.0 * e);
  vec3 n = normalize(vec3(-gx * uSlope, 1.0, -gy * uSlope));
  oCol = vec4(n * 0.5 + 0.5, h(p));
}
`,Me=`
${z}
uniform float uRes;
uniform float uTilesX;
in vec2 vUv;
layout(location = 0) out vec4 oCol;
void main(){
  // The atlas has several rows of depth slices. Scaling vUv.y by only uRes
  // repeats the first row through the volume and makes the sky into slabs.
  vec2 px = floor(gl_FragCoord.xy);
  float tileX = floor(px.x / uRes);
  float tileY = floor(px.y / uRes);
  float z = tileX + tileY * uTilesX;
  vec3 uvw = vec3((mod(px.x, uRes) + 0.5) / uRes, (mod(px.y, uRes) + 0.5) / uRes, (z + 0.5) / uRes);

  // Five octaves from 4 tops out at frequency 64, which is Nyquist for a 128^3
  // volume. Seven ran to 256: the last two octaves alias into per-texel grit,
  // and once the coverage threshold slices that field the grit becomes
  // single-voxel blobs — a sky of little cubes no erosion pass can smooth.
  float freq = 4.0;
  float perlin = clamp(perlinFbm3(uvw * freq, freq, 5) * 0.5 + 0.5, 0.0, 1.0);

  // billowy worley octaves (inverted so high == dense)
  float w0 = 1.0 - worleyFbm3(uvw, 4.0);
  float w1 = 1.0 - worleyFbm3(uvw, 8.0);
  float w2 = 1.0 - worleyFbm3(uvw, 14.0);
  float w3 = 1.0 - worleyFbm3(uvw, 22.0);

  // Schneider's perlin-worley: dilate the perlin field by the low worley so the
  // result keeps perlin's connectedness with worley's cauliflower edges.
  float perlinWorley = w0 + perlin * (1.0 - w0);

  oCol = vec4(clamp(perlinWorley, 0.0, 1.0), w1, w2, w3);
}
`,Ne=`
${z}
uniform float uRes;
uniform float uTilesX;
in vec2 vUv;
layout(location = 0) out vec4 oCol;
void main(){
  vec2 px = floor(gl_FragCoord.xy);
  float tileX = floor(px.x / uRes);
  float tileY = floor(px.y / uRes);
  float z = tileX + tileY * uTilesX;
  vec3 uvw = vec3((mod(px.x, uRes) + 0.5) / uRes, (mod(px.y, uRes) + 0.5) / uRes, (z + 0.5) / uRes);
  float w0 = 1.0 - worleyFbm3(uvw, 3.0);
  float w1 = 1.0 - worleyFbm3(uvw, 6.0);
  float w2 = 1.0 - worleyFbm3(uvw, 11.0);
  oCol = vec4(w0, w1, w2, (w0 + w1 + w2) / 3.0);
}
`,Pe=`
${z}
in vec2 vUv;
layout(location = 0) out vec4 oCol;

void main(){
  vec2 p = vUv;

  // Synoptic scale: broad fronts and clear lanes. Ridged noise gives the long
  // filamentary bands a satellite image actually shows, rather than the
  // isotropic blobs a plain fbm produces. The ridge is smoothed because a bare
  // absolute value has a crease along its zero set, and a crease in coverage
  // becomes a dead-straight edge to the cloud deck kilometres long.
  float f1 = fbm2Tiled(p, 4.0, 5);
  float f2 = fbm2Tiled(p + vec2(3.7, 1.3), 6.0, 5);
  float r = f2 * 2.0 - 1.0;
  float band = 1.0 - sqrt(r * r + 0.035);
  float synoptic = clamp(f1 * 0.62 + band * 0.55 - 0.10, 0.0, 1.0);

  // Mesoscale cells inside a system, with worley to give them discrete edges.
  float cells = 1.0 - worley2Tiled(p + vec2(0.41, 0.77), 9.0);
  float meso = clamp(fbm2Tiled(p * 1.0 + vec2(9.1, 4.4), 11.0, 4) * 0.7 + cells * 0.5, 0.0, 1.0);

  // Type: the deepest, most persistent parts of a system grow towers.
  float type = clamp(smoothstep(0.42, 0.86, synoptic) * 0.8
                   + fbm2Tiled(p + vec2(6.3, 2.9), 7.0, 3) * 0.5, 0.0, 1.0);

  // Convective cores: sparse, small, and only inside an active region.
  float core = smoothstep(0.55, 0.95, 1.0 - worley2Tiled(p + vec2(2.2, 8.8), 14.0));
  core *= smoothstep(0.35, 0.8, synoptic);

  oCol = vec4(synoptic, meso, type, core);
}
`,Fe=`
${z}
in vec2 vUv;
layout(location = 0) out vec4 oCol;
void main(){
  float e = 1.0 / 256.0;
  float n1 = fbm2Tiled(vUv + vec2(0.0, e), 6.0, 4);
  float n2 = fbm2Tiled(vUv - vec2(0.0, e), 6.0, 4);
  float n3 = fbm2Tiled(vUv + vec2(e, 0.0), 6.0, 4);
  float n4 = fbm2Tiled(vUv - vec2(e, 0.0), 6.0, 4);
  vec2 curl = vec2(n1 - n2, n4 - n3) / (2.0 * e);
  curl = normalize(curl + 1e-6) * 0.5 + 0.5;
  oCol = vec4(curl, fbm2Tiled(vUv, 12.0, 5), fbm2Tiled(vUv, 3.0, 4));
}
`;function Ie(e,t,n,r,a={},o=i,s={}){let c=R(n,r,{type:o,wrap:P,name:`bake`,...s}),l=new L(t,a,{name:`bake`});return l.render(e,c),l.dispose(),c}function Le(e,t,n=.02){let r=[],i=[];for(let a=0;a<4;a++){let o=new Uint32Array(256);for(let n=0;n<t;n++)o[e[n*4+a]]++;let s=0,c=0,l=255;for(let e=0;e<256;e++)if(s+=o[e],s>=t*n){c=e;break}s=0;for(let e=255;e>=0;e--)if(s+=o[e],s>=t*n){l=e;break}l<=c&&(l=Math.min(255,c+1)),r.push(c/255),i.push(l/255)}return{lo:r,hi:i}}function Re(e,t,n,r,a){let o=n*r,s=n*a,c=new Uint8Array(o*s*4);e.readRenderTargetPixels(t,0,0,o,s,c);let l=Le(c,o*s),u=new Uint8Array(n*n*n*4);for(let e=0;e<n;e++){let t=e%r,i=Math.floor(e/r);for(let r=0;r<n;r++){let a=((i*n+r)*o+t*n)*4,s=(e*n+r)*n*4;u.set(c.subarray(a,a+n*4),s)}}let d=new ie(u,n,n,n);return d.format=fe,d.type=i,d.minFilter=_,d.magFilter=_,d.wrapS=d.wrapT=d.wrapR=P,d.unpackAlignment=1,d.needsUpdate=!0,d.userData.percentiles=l,d}async function ze(e,t=()=>{},n=16){let r={},a=()=>new Promise(e=>setTimeout(e,0)),o=Math.min(n,e.capabilities.getMaxAnisotropy()),s={mipmaps:!0,minFilter:y,anisotropy:o};t(`baking foam & bubble rafts`),await a();let c=Ie(e,Ae,2048,2048,{},i,s);c.texture.wrapS=c.texture.wrapT=P,c.texture.minFilter=y,c.texture.generateMipmaps=!0,c.texture.anisotropy=o,c.texture.needsUpdate=!0,r.foam=c.texture,r._foamRT=c,t(`baking micro-ripple normals`),await a();let l=1024,u=Ie(e,je,l,l,{uRes:{value:l},uSlope:{value:.03}},i,s);u.texture.wrapS=u.texture.wrapT=P,u.texture.minFilter=y,u.texture.generateMipmaps=!0,u.texture.anisotropy=o,u.texture.needsUpdate=!0,r.ripple=u.texture,r._rippleRT=u,t(`baking curl turbulence field`),await a();let d=Ie(e,Fe,256,256);d.texture.wrapS=d.texture.wrapT=P,r.curl=d.texture,r._curlRT=d,t(`baking synoptic weather map`),await a();let f=Ie(e,Pe,1024,1024);f.texture.wrapS=f.texture.wrapT=P,f.texture.minFilter=y,f.texture.generateMipmaps=!0,f.texture.needsUpdate=!0,r.weather=f.texture,r._weatherRT=f,t(`baking volumetric cloud shape (128³)`),await a();let p=Ie(e,Me,2048,1024,{uRes:{value:128},uTilesX:{value:16}});r.cloudShape=Re(e,p,128,16,8),p.dispose(),t(`baking volumetric cloud detail (32³)`),await a();let m=Ie(e,Ne,256,128,{uRes:{value:32},uTilesX:{value:8}});return r.cloudDetail=Re(e,m,32,8,4),m.dispose(),r}var Be=9.80665,Ve=`
vec2 cmul(vec2 a, vec2 b){ return vec2(a.x*b.x - a.y*b.y, a.x*b.y + a.y*b.x); }
vec2 cconj(vec2 a){ return vec2(a.x, -a.y); }
const float PI = 3.14159265358979323846;
`;function He(e,t=1337){let n=t>>>0,r=()=>(n^=n<<13,n>>>=0,n^=n>>>17,n^=n<<5,n>>>=0,(n>>>8)/16777216),i=e*e*4,a=new Float32Array(i);for(let e=0;e<i;e+=2){let t=Math.max(r(),1e-7),n=r(),i=Math.sqrt(-2*Math.log(t));a[e]=i*Math.cos(2*Math.PI*n),a[e+1]=i*Math.sin(2*Math.PI*n)}let o=new S(a,e,e,fe,g);return o.minFilter=o.magFilter=k,o.wrapS=o.wrapT=P,o.needsUpdate=!0,o}function Ue(e){let t=Math.log2(e)|0,n=new Float32Array(t*e*4),r=t,i=e=>{let t=0;for(let n=0;n<r;n++)t|=(e>>n&1)<<r-1-n;return t};for(let r=0;r<t;r++)for(let a=0;a<e;a++){let o=1<<r,s=a*(e>>r+1)%e,c=Math.cos(2*Math.PI*s/e),l=Math.sin(2*Math.PI*s/e),u=a%(1<<r+1)<o,d,f;r===0?u?(d=i(a),f=i(a+1)):(d=i(a-1),f=i(a)):u?(d=a,f=a+o):(d=a-o,f=a);let p=(r+a*t)*4;n[p]=c,n[p+1]=l,n[p+2]=d,n[p+3]=f}let a=new S(n,t,e,fe,g);return a.minFilter=a.magFilter=k,a.needsUpdate=!0,a}var We=`
${Ve}
uniform sampler2D uNoise;
uniform float uN;
uniform float uLengthScale;
uniform float uCutoffLow;
uniform float uCutoffHigh;
uniform float uDepth;
// per-spectrum: (scale, angle, spreadBlend, swell)
uniform vec4 uS0a;  // scale, angle, spreadBlend, swell
uniform vec4 uS0b;  // alpha, peakOmega, gamma, shortWavesFade
uniform vec4 uS1a;
uniform vec4 uS1b;
in vec2 vUv;
layout(location = 0) out vec4 oH0;

float freq(float k){ return sqrt(9.80665 * k * tanh(min(k * uDepth, 20.0))); }
float freqDeriv(float k){
  float th = tanh(min(k * uDepth, 20.0));
  float ch = cosh(k * uDepth);
  return 9.80665 * (uDepth * k / (ch*ch) + th) / max(2.0 * sqrt(9.80665 * k * th), 1e-9);
}
float normFactor(float s){
  float s2=s*s, s3=s2*s, s4=s3*s;
  if (s < 5.0) return -0.000564*s4 + 0.00776*s3 - 0.044*s2 + 0.192*s + 0.163;
  return -4.80e-8*s4 + 1.07e-5*s3 - 9.53e-4*s2 + 5.90e-2*s + 3.93e-1;
}
float cos2s(float theta, float s){ return normFactor(s) * pow(max(abs(cos(0.5*theta)), 1e-5), 2.0*s); }
float spreadPower(float omega, float peak){
  return omega > peak ? 9.77 * pow(max(omega/peak,1e-5), -2.5)
                      : 6.97 * pow(max(omega/peak,1e-5),  5.0);
}
float tmaCorrection(float omega){
  float oh = omega * sqrt(uDepth / 9.80665);
  if (oh <= 1.0) return 0.5 * oh * oh;
  if (oh <  2.0) return 1.0 - 0.5 * (2.0 - oh) * (2.0 - oh);
  return 1.0;
}
float jonswap(float omega, vec4 sb){
  float alpha = sb.x, peak = sb.y, gamma = sb.z;
  float sigma = omega <= peak ? 0.07 : 0.09;
  float r = exp(-(omega-peak)*(omega-peak) / (2.0*sigma*sigma*peak*peak));
  float invO = 1.0 / max(omega, 1e-5);
  float invO5 = invO*invO*invO*invO*invO;
  return tmaCorrection(omega) * alpha * 9.80665 * 9.80665 * invO5
       * exp(-1.25 * pow(peak * invO, 4.0)) * pow(abs(gamma), r);
}
float directional(float theta, float omega, vec4 sa, vec4 sb){
  float s = spreadPower(omega, sb.y) + 16.0 * tanh(min(omega / max(sb.y,1e-4), 20.0)) * sa.w * sa.w;
  float d = mix(2.0 / PI * cos(theta) * cos(theta), cos2s(theta - sa.y, s), sa.z);
  return d;
}
float shortWaveFade(float k, float fade){ return exp(-fade*fade*k*k); }

float spectrumAt(float kLen, float kAngle, vec4 sa, vec4 sb){
  if (sa.x <= 1e-6) return 0.0;
  float omega = freq(kLen);
  float dOdk  = freqDeriv(kLen);
  return sa.x * jonswap(omega, sb) * directional(kAngle, omega, sa, sb)
       * shortWaveFade(kLen, sb.w) * abs(dOdk) / max(kLen, 1e-6);
}

void main(){
  float N = uN;
  vec2 xy = floor(vUv * N);
  float dk = 2.0 * PI / uLengthScale;
  vec2 k = (xy - N * 0.5) * dk;
  float kLen = length(k);

  vec2 h0 = vec2(0.0);
  if (kLen >= uCutoffLow && kLen <= uCutoffHigh && kLen > 1e-6) {
    float kAngle = atan(k.y, k.x);
    float S = spectrumAt(kLen, kAngle, uS0a, uS0b) + spectrumAt(kLen, kAngle, uS1a, uS1b);
    vec4 g = texture(uNoise, (xy + 0.5) / N);
    h0 = g.xy * sqrt(2.0 * max(S, 0.0) * dk * dk);
  }
  oH0 = vec4(h0, 0.0, 0.0);
}
`,Ge=`
uniform sampler2D uH0;
uniform float uN;
in vec2 vUv;
layout(location = 0) out vec4 oH0;
void main(){
  ivec2 p = ivec2(floor(vUv * uN));
  int N = int(uN);
  ivec2 m = ivec2((N - p.x) % N, (N - p.y) % N);
  vec2 h0k  = texelFetch(uH0, p, 0).xy;
  vec2 h0mk = texelFetch(uH0, m, 0).xy;
  oH0 = vec4(h0k, h0mk.x, -h0mk.y);
}
`,Ke=`
${Ve}
uniform sampler2D uH0;
uniform float uN;
uniform float uLengthScale;
uniform float uTime;
uniform float uDepth;
in vec2 vUv;
layout(location = 0) out vec4 oBuf0;
layout(location = 1) out vec4 oBuf1;

void main(){
  ivec2 p = ivec2(floor(vUv * uN));
  vec4 h0 = texelFetch(uH0, p, 0);
  float dk = 2.0 * PI / uLengthScale;
  vec2 k = (vec2(p) - uN * 0.5) * dk;
  float kLen = max(length(k), 1e-5);
  vec2 kn = k / kLen;

  float omega = sqrt(9.80665 * kLen * tanh(min(kLen * uDepth, 20.0)));
  // quantise to the fundamental frequency so the field loops seamlessly in time
  float phase = omega * uTime;
  vec2 e  = vec2(cos(phase), sin(phase));
  vec2 ec = vec2(e.x, -e.y);

  vec2 h  = cmul(h0.xy, e) + cmul(h0.zw, ec);
  vec2 ih = vec2(-h.y, h.x);

  vec2 Dx    = ih * kn.x;
  vec2 Dz    = ih * kn.y;
  vec2 Dy    = h;
  vec2 DyDx  = ih * k.x;
  vec2 DyDz  = ih * k.y;
  vec2 DxDx  = -h * k.x * kn.x;
  vec2 DzDz  = -h * k.y * kn.y;
  vec2 DxDz  = -h * k.y * kn.x;

  // pack pairs of real fields as f + i*g
  oBuf0 = vec4(Dx.x - Dz.y,    Dx.y + Dz.x,    Dy.x   - DyDx.y, Dy.y   + DyDx.x);
  oBuf1 = vec4(DyDz.x - DxDx.y, DyDz.y + DxDx.x, DzDz.x - DxDz.y, DzDz.y + DxDz.x);
}
`,qe=`
${Ve}
uniform sampler2D uButterfly;
uniform sampler2D uSrc0;
uniform sampler2D uSrc1;
uniform int uStage;
uniform int uVertical;
layout(location = 0) out vec4 o0;
layout(location = 1) out vec4 o1;

void main(){
  ivec2 p = ivec2(gl_FragCoord.xy);
  int idx = (uVertical == 1) ? p.y : p.x;
  vec4 bf = texelFetch(uButterfly, ivec2(uStage, idx), 0);
  ivec2 a, b;
  if (uVertical == 1) { a = ivec2(p.x, int(bf.z)); b = ivec2(p.x, int(bf.w)); }
  else                { a = ivec2(int(bf.z), p.y); b = ivec2(int(bf.w), p.y); }
  vec2 w = bf.xy;

  vec4 pa = texelFetch(uSrc0, a, 0);
  vec4 pb = texelFetch(uSrc0, b, 0);
  o0 = vec4(pa.rg + cmul(w, pb.rg), pa.ba + cmul(w, pb.ba));

  vec4 qa = texelFetch(uSrc1, a, 0);
  vec4 qb = texelFetch(uSrc1, b, 0);
  o1 = vec4(qa.rg + cmul(w, qb.rg), qa.ba + cmul(w, qb.ba));
}
`,Je=`
uniform sampler2D uBuf0;
uniform sampler2D uBuf1;
uniform sampler2D uPrevTurb;
uniform float uLambda;
uniform float uFoamBias;
uniform float uSteepBias;
uniform float uCrestK;
uniform vec2  uWindDir;
uniform float uFoamMul;
uniform float uFoamDecay;
uniform float uBubbleDecay;
uniform float uDt;
uniform float uN;
uniform float uLengthScale;
in vec2 vUv;
layout(location = 0) out vec4 oDisp;
layout(location = 1) out vec4 oDeriv;
layout(location = 2) out vec4 oTurb;

void main(){
  ivec2 p = ivec2(gl_FragCoord.xy);
  float perm = ((p.x + p.y) % 2 == 0) ? 1.0 : -1.0;

  vec4 b0 = texelFetch(uBuf0, p, 0) * perm;
  vec4 b1 = texelFetch(uBuf1, p, 0) * perm;

  float Dx   = b0.x, Dz   = b0.y, Dy   = b0.z, DyDx = b0.w;
  float DyDz = b1.x, DxDx = b1.y, DzDz = b1.z, DxDz = b1.w;

  float lx = uLambda * DxDx;
  float lz = uLambda * DzDz;
  float lxz = uLambda * DxDz;
  float jacobian = (1.0 + lx) * (1.0 + lz) - lxz * lxz;

  oDisp  = vec4(uLambda * Dx, Dy, uLambda * Dz, jacobian);
  oDeriv = vec4(DyDx, DyDz, lx, lz);

  // ---- turbulence / foam accumulation (world-tiled, so it wraps naturally)
  //
  // Two independent breaking criteria, because neither alone covers the sea.
  //
  // Folding (Jacobian near zero) catches the plunging breaker whose face has
  // gone vertical, but it only fires when the horizontal displacement is pushed
  // past the point of self-intersection — which a physically-scaled chop never
  // reaches, so on its own it leaves a gale looking glassy.
  //
  // Steepness is what actually limits an ocean wave: past roughly H/L = 1/7 the
  // crest can no longer support itself and spills. That threshold lives in the
  // surface slope, which the FFT gives us directly, and it fires on the whole
  // spilling-breaker population that folding misses.
  vec4 prev = texture(uPrevTurb, vUv);
  float fold = smoothstep(uFoamBias, uFoamBias - 0.30, jacobian);

  vec2 grad = vec2(DyDx, DyDz);
  float slope = length(grad);
  // Waves spill down their leeward face, so weight the injection toward crests
  // whose front is turned away from the wind rather than ringing the whole crest.
  float lee = 0.55 + 0.45 * clamp(dot(grad / max(slope, 1e-4), uWindDir), -1.0, 1.0);
  // Steepness alone also fires on the steep flank halfway down a big wave, which
  // paints broad blobs. Air is only entrained at the top, so require the water
  // to be high in its own band as well. uCrestK turns the cascade's elevation
  // into the same units as its slope, making the gate scale-free.
  float above = smoothstep(0.10, 0.75, Dy * uCrestK);
  float steep = smoothstep(uSteepBias, uSteepBias + 0.30, slope) * lee * above;

  fold = max(fold, steep);

  // Entrainment is a *rate*, not a level. Snapping the accumulator to 1 the
  // instant a texel folds means every texel the wave field sweeps over pins at
  // full white and the decay never gets ahead of it, which turns a storm sea
  // into a snowfield. Integrating a rate instead gives an equilibrium coverage
  // of rate*dutyCycle/decay, so only water that breaks repeatedly goes white.
  float foam = prev.r * exp(-uDt * uFoamDecay) + fold * uFoamMul * uDt;
  foam = max(foam - uDt * 0.015, 0.0);
  float bub  = prev.g * exp(-uDt * uBubbleDecay) + fold * uFoamMul * uDt * 0.55;
  // crest energy is the instantaneous folding, used for spray emission
  float crest = fold;
  float spray = max(prev.a * exp(-uDt * 6.0), smoothstep(0.45, 0.95, fold));

  oTurb = vec4(clamp(foam, 0.0, 1.0), clamp(bub, 0.0, 1.0), crest, spray);
}
`,Ye=[.55,1,.22],Xe=[.55,.9,1.1],Ze=class{constructor(e,t,n,r,i,a,o){this.N=t,this.lengthScale=n,this.cutLow=r,this.cutHigh=i;let s={type:g,minFilter:k,magFilter:k};this.h0=R(t,t,{...s,name:`h0`}),this.h0k=R(t,t,{...s,name:`h0k`}),this.pp0=new ke(t,t,{...s,name:`fft0`}),this.pp1=new ke(t,t,{...s,name:`fft1`}),this.mrtA=R(t,t,{...s,name:`mrtA`,count:2}),this.mrtB=R(t,t,{...s,name:`mrtB`,count:2});let l=Math.min(16,e.capabilities.getMaxAnisotropy()),d={type:u,wrap:P,minFilter:y,magFilter:_,mipmaps:!0,anisotropy:l};this.out=R(t,t,{...d,name:`oceanOut`,count:3}),this.turbPrev=R(t,t,{type:u,wrap:P,minFilter:_,magFilter:_,name:`turbPrev`}),this.spectrumPass=new L(We,{uNoise:{value:a},uN:{value:t},uLengthScale:{value:n},uCutoffLow:{value:r},uCutoffHigh:{value:i},uDepth:{value:500},uS0a:{value:new F},uS0b:{value:new F},uS1a:{value:new F},uS1b:{value:new F}},{name:`spectrum`}),this.conjPass=new L(Ge,{uH0:{value:this.h0.texture},uN:{value:t}},{name:`conjugate`}),this.timePass=new L(Ke,{uH0:{value:this.h0k.texture},uN:{value:t},uLengthScale:{value:n},uTime:{value:0},uDepth:{value:500}},{name:`timeSpectrum`}),this.butterflyPass=new L(qe,{uButterfly:{value:o},uSrc0:{value:null},uSrc1:{value:null},uStage:{value:0},uVertical:{value:0}},{name:`butterfly`}),this.assemblePass=new L(Je,{uBuf0:{value:null},uBuf1:{value:null},uPrevTurb:{value:this.turbPrev.texture},uLambda:{value:1},uFoamBias:{value:.85},uSteepBias:{value:.5},uCrestK:{value:16*Math.PI/n},uWindDir:{value:new c(1,0)},uFoamMul:{value:1.2},uFoamDecay:{value:.35},uBubbleDecay:{value:.14},uDt:{value:.016},uN:{value:t},uLengthScale:{value:n}},{name:`assemble`}),this.copyTurb=new L(`
      uniform sampler2D uSrc; in vec2 vUv; layout(location=0) out vec4 o;
      void main(){ o = texture(uSrc, vUv); }`,{uSrc:{value:this.out.textures[2]}},{name:`copyTurb`}),this.stages=Math.log2(t)|0}get displacement(){return this.out.textures[0]}get derivatives(){return this.out.textures[1]}get turbulence(){return this.out.textures[2]}updateSpectrum(e,t,n,r,i,a){let o=this.spectrumPass.uniforms;o.uS0a.value.copy(t),o.uS0b.value.copy(n),o.uS1a.value.copy(r),o.uS1b.value.copy(i),o.uDepth.value=a,this.timePass.uniforms.uDepth.value=a,this.spectrumPass.render(e,this.h0),this.conjPass.render(e,this.h0k)}step(e,t,n,r,i,a=1){this.timePass.set(`uTime`,t).render(e,this.mrtA);let o=this.mrtA,s=this.mrtB,c=this.butterflyPass;for(let t=0;t<2;t++){c.set(`uVertical`,t);for(let t=0;t<this.stages;t++){c.set(`uStage`,t),c.set(`uSrc0`,o.textures[0]),c.set(`uSrc1`,o.textures[1]),c.render(e,s);let n=o;o=s,s=n}}let l=this.assemblePass;l.set(`uBuf0`,o.textures[0]),l.set(`uBuf1`,o.textures[1]),l.set(`uLambda`,r),l.set(`uFoamBias`,i.bias),l.set(`uSteepBias`,i.steepBias/Math.max(a,.35)),l.uniforms.uWindDir.value.copy(i.windDir),l.set(`uFoamMul`,i.mul*a),l.set(`uFoamDecay`,i.decay/Math.max(a,.15)),l.set(`uBubbleDecay`,i.bubbleDecay),l.set(`uDt`,n),l.render(e,this.out),this.copyTurb.render(e,this.turbPrev)}dispose(){[this.h0,this.h0k,this.mrtA,this.mrtB,this.out,this.turbPrev].forEach(e=>e.dispose()),this.pp0.dispose(),this.pp1.dispose(),[this.spectrumPass,this.conjPass,this.timePass,this.butterflyPass,this.assemblePass,this.copyTurb].forEach(e=>e.dispose())}},Qe=class e{constructor(e,t={}){this.renderer=e,this.N=t.size||256,this.lengthScales=t.lengthScales||[4099,389,41.3],this.depth=900,this.time=0,this.timeScale=1,this.anisotropy=Math.min(16,e.capabilities.getMaxAnisotropy()),this.noise=He(this.N,12648430),this.butterfly=Ue(this.N),this._windDir=new c(1,0);let n=2*Math.PI/this.lengthScales[1]*4,r=2*Math.PI/this.lengthScales[2]*4,i=[[1e-4,n],[n,r],[r,9999]];this.cascades=this.lengthScales.map((t,n)=>new Ze(e,this.N,t,i[n][0],i[n][1],this.noise,this.butterfly)),this.params={windSpeed:9,windDir:.6,fetch:22e4,swellHs:1.4,swellPeriod:11,swellDir:.9,swellGamma:6,swellCutoff:14,spread:.72,choppiness:1.35,amplitude:1,shortWaveFade:.0065,peakEnhancement:3.3,foamBias:.5,foamMul:1.35,foamDecay:.35,bubbleDecay:.12},this._s=[new F,new F,new F,new F],this._dirty=!0,this._sig=``}markDirty(){this._dirty=!0}get significantWaveHeight(){return this.hs||0}static _jonswapParams(e,t){let n=Be,r=Math.max(e,.5),i=22e3*r*r/n,a=Math.max(Math.min(t,i),400);return{alpha:.076*(r*r/(a*n))**.22,peakOmega:Math.max(22*(n*n/(r*a))**(1/3),.3)}}static _m0(e,t,n){let r=Be,i=0,a=.08,o=Math.log(14/a);for(let s=0;s<128;s++){let c=a*Math.exp(o*(s+.5)/128),l=c*o/128,u=c<=t?.07:.09,d=Math.exp(-((c-t)**2)/(2*u*u*t*t)),f=e*r*r/c**5*Math.exp(-1.25*(t/c)**4)*n**+d;i+=f*l}return i}_buildSpectra(){let t=this.params,n=e._jonswapParams(t.windSpeed,t.fetch),r=Math.max(t.swellPeriod,3),i=Math.max(t.swellGamma,1),a=Math.max(t.swellHs,0),o=5.061*(a*a/(r*r*r*r))*(1-.287*Math.log(i)),s=2*Math.PI/r,c=e._m0(n.alpha,n.peakOmega,t.peakEnhancement)*t.amplitude,l=e._m0(o,s,i)*t.amplitude;this.hs=4*Math.sqrt(Math.max(c+l,1e-9)),this.windHs=4*Math.sqrt(Math.max(c,1e-9)),this.swellHsActual=4*Math.sqrt(Math.max(l,1e-9)),this.peakPeriod=2*Math.PI/n.peakOmega,this._s[0].set(t.amplitude,t.windDir,t.spread,0),this._s[1].set(n.alpha,n.peakOmega,t.peakEnhancement,t.shortWaveFade),this._s[2].set(a>.001?t.amplitude:0,t.swellDir,1,1),this._s[3].set(o,s,i,t.swellCutoff)}update(e){let t=this.renderer;this.time+=e*this.timeScale;let n=this.params,r=`${n.windSpeed.toFixed(2)}|${n.windDir.toFixed(3)}|${n.swellHs.toFixed(3)}|${n.swellDir.toFixed(3)}|${n.swellPeriod.toFixed(2)}|${n.swellGamma.toFixed(2)}|${n.swellCutoff.toFixed(2)}|${n.spread.toFixed(3)}|${n.amplitude.toFixed(3)}|${n.shortWaveFade.toFixed(4)}|${n.peakEnhancement.toFixed(2)}|${n.fetch.toFixed(0)}`;if(this._dirty||r!==this._sig){this._sig=r,this._dirty=!1,this._buildSpectra();for(let e of this.cascades)e.updateSpectrum(t,this._s[0],this._s[1],this._s[2],this._s[3],this.depth)}let i={bias:n.foamBias,mul:n.foamMul,decay:n.foamDecay,bubbleDecay:n.bubbleDecay,steepBias:n.steepBias??.5,windDir:this._windDir.set(Math.cos(n.windDir??0),Math.sin(n.windDir??0))};for(let r=0;r<this.cascades.length;r++)this.cascades[r].step(t,this.time,e,n.choppiness*(Xe[r]??1),i,Ye[r]??1)}bind(e){return e.uOceanDisp0={value:this.cascades[0].displacement},e.uOceanDisp1={value:this.cascades[1].displacement},e.uOceanDisp2={value:this.cascades[2].displacement},e.uOceanDeriv0={value:this.cascades[0].derivatives},e.uOceanDeriv1={value:this.cascades[1].derivatives},e.uOceanDeriv2={value:this.cascades[2].derivatives},e.uOceanTurb0={value:this.cascades[0].turbulence},e.uOceanTurb1={value:this.cascades[1].turbulence},e.uOceanTurb2={value:this.cascades[2].turbulence},e.uOceanScales={value:new h(...this.lengthScales)},e.uOceanTexels={value:this.N},e.uOceanAniso={value:this.anisotropy},e}dispose(){this.cascades.forEach(e=>e.dispose()),this.noise.dispose(),this.butterfly.dispose()}},$e=`
#ifndef OCEAN_COUPLING_GLSL
#define OCEAN_COUPLING_GLSL
uniform vec4 uDeepPulse;
uniform vec2 uDeepOrigin;
uniform float uUpwelling;
uniform float uNutrientBloom;
uniform float uSurfaceMixing;
uniform float uCurrentScale;
uniform vec4 uFlowForcing;
uniform vec4 uVortex0,uVortex1,uVortex2,uVortex3;
uniform vec4 uSoliton0,uSoliton0b,uSoliton1,uSoliton1b;

vec3 vortexCurrent(vec3 p,vec4 v){
  if(v.w<.001)return vec3(0.0);
  vec2 d=p.xz-v.xy;float r=max(1.0,length(d)),R=max(1.0,v.z);
  float envelope=exp(-r*r/(R*R*3.0))*exp(min(0.0,p.y)/(R*1.8));
  return vec3(-d.y/r*v.w*.08,-v.w*.028,d.x/r*v.w*.08)*envelope;
}
vec3 solitonCurrent(vec3 p,vec4 s,vec4 sb){
  if(s.w<.001)return vec3(0.0);
  vec2 direction=normalize(s.xy);float width=max(1.0,sb.x);
  float x=(dot(p.xz,direction)-s.z)/width;
  float envelope=exp(-x*x)*exp(min(0.0,p.y)/(width*2.0));
  return vec3(direction.x*s.w*.055,-x*s.w*.012,direction.y*s.w*.055)*envelope;
}

float deepSurfaceWave(vec2 p) {
  if(uDeepPulse.z<1.4||uDeepPulse.z>135.4||uDeepPulse.w<=0.0)return 0.0;
  float r=length(p-uDeepPulse.xy);
  float height=0.0;
  for(int packet=0;packet<3;packet++){
    float age=uDeepPulse.z-1.4-float(packet)*12.0;
    if(age<0.0||age>110.0)continue;
    float front=r-age*22.0;
    height+=cos(front*.105)*exp(-front*front/2100.0)*7.5*uDeepPulse.w
      *exp(-age*.018)*smoothstep(0.0,2.0,age)*(1.0-float(packet)*.22);
  }
  return height;
}
float plumeDensity(vec3 p) {
  vec2 d=p.xz-uDeepOrigin;
  return exp(-dot(d,d)/(10000.0+max(0.0,-p.y)*42.0))*uUpwelling;
}
vec3 oceanFlow(vec3 p,float time) {
  float depth=max(0.0,-p.y),shelter=exp(-depth/65.0);
  float surf=uFlowForcing.z*shelter;
  float swell=uFlowForcing.w*0.022;
  float orbit=sin(time*0.7+p.x*0.04+p.z*0.027)*swell*shelter;
  vec2 d=p.xz-uDeepOrigin;
  float r=max(25.0,length(d)),plume=plumeDensity(p);
  vec3 flow=vec3(uFlowForcing.x*surf+sin(time*0.05+p.z*0.012)*0.055+orbit-d.y/r*plume*0.12,
    cos(time*0.72+p.x*0.06)*swell*shelter+plume*0.22*(0.4+depth/1420.0),
    uFlowForcing.y*surf+cos(time*0.04+p.x*0.01)*0.055+d.x/r*plume*0.12);
  flow+=vortexCurrent(p,uVortex0)+vortexCurrent(p,uVortex1)+vortexCurrent(p,uVortex2)+vortexCurrent(p,uVortex3);
  flow+=solitonCurrent(p,uSoliton0,uSoliton0b)+solitonCurrent(p,uSoliton1,uSoliton1b);
  return flow*uCurrentScale;
}
#endif
`,et=`
#ifndef OCEAN_SAMPLE_GLSL
#define OCEAN_SAMPLE_GLSL 1
${$e}

uniform sampler2D uOceanDisp0, uOceanDisp1, uOceanDisp2;
uniform sampler2D uOceanDeriv0, uOceanDeriv1, uOceanDeriv2;
uniform sampler2D uOceanTurb0, uOceanTurb1, uOceanTurb2;
uniform vec3 uOceanScales;
uniform float uOceanTexels;
uniform float uOceanAniso;
uniform vec3 uCascadeGain;
uniform sampler2D uCurlTex;

uniform vec4 uRogue, uRogueB;
uniform vec4 uHurricane;
uniform vec2 uWindDir;
uniform float uWindSpeed;
uniform float uGustiness;
uniform float uEarthCurvature;
uniform float uSeaLevel;

const float EARTH_R = 6371000.0;

// ------------------------------------------------------------ current field
// Slowly varying divergence-free-ish flow used to advect the small cascades.
vec2 currentAt(vec2 p, float t) {
  vec2 uv = p * 0.00022 + vec2(t * 0.0009, -t * 0.0006);
  vec4 c = textureLod(uCurlTex, uv, 0.0);
  vec2 f = (c.xy * 2.0 - 1.0);
  vec2 uv2 = p * 0.0009 - vec2(t * 0.0021, t * 0.0013);
  vec4 c2 = textureLod(uCurlTex, uv2, 0.0);
  f += (c2.xy * 2.0 - 1.0) * 0.45;
  vec2 d=p-uDeepOrigin;
  float plume=exp(-dot(d,d)/64000.0)*uUpwelling;
  f+=vec2(-d.y,d.x)/max(30.0,length(d))*plume*0.18;
  return f;
}

// ------------------------------------------------------------------ vortex
// Returns swirl rotation angle at p and writes the funnel depression.
float vortexField(vec2 p, vec4 v, inout float depression, inout float shear) {
  if (v.w <= 0.0001) return 0.0;
  vec2 d = p - v.xy;
  float r = length(d) + 1e-3;
  float R = max(v.z, 1.0);
  float x = r / R;
  // Rankine-like vortex: solid body inside the core, 1/r outside
  float vt = (x < 1.0) ? x : 1.0 / (x * x * 0.65 + 0.35);
  float env = exp(-x * x * 0.55);
  depression -= v.w * (1.0 / (1.0 + x * x * 2.2)) * 1.0;
  // Foam from shear saturates rather than tracking strength linearly: past a
  // point the surface is already fully broken and cannot get whiter. Without
  // the ceiling a forty metre maelstrom asks for four times full coverage and
  // the spiral arms merge into one disc of white paint.
  shear += vt * env * min(v.w * 0.022, 0.62);
  return vt * env * v.w * 0.09;
}

// ---------------------------------------------------------------- soliton
/**
 * Crest profile of the travelling solitary wave, normalised to a peak of one.
 *
 * x runs along the direction of travel, measured from the crest, so x > 0 is
 * the water the wave has not reached yet and the flank facing that way is the
 * one that breaks.
 *
 * A deep-water soliton is a symmetric sech^2 mound. At the amplitude a tsunami
 * really carries offshore that is a 1-in-40 slope — invisible from any camera
 * you would want to put in the shot, which is exactly why ships ride them out
 * without noticing. What everybody pictures is the shoaling form: the front has
 * run out of depth and stood up while the back is still in deep water.
 * Compressing the leading half of the coordinate reproduces that asymmetry
 * while staying a single smooth function of x, so normals, foam and the CPU
 * mirror all follow from it for free.
 *
 * Keep this in step with Director.eventHeight(), which evaluates the same
 * profile on the CPU for the camera to ride.
 */
float solitonProfile(float x, float w, float steep) {
  float xf = x > 0.0 ? x * (1.0 + steep * 1.35) : x;
  float s = 1.0 / cosh(clamp(xf / w, -12.0, 12.0));
  // Drawdown ahead of the face. The volume standing up in the crest has to come
  // from somewhere, and it comes from the water immediately in front — which is
  // the sea running out before it lands.
  float d = 1.0 / cosh(clamp((x - w * 1.6) / (w * 1.1), -12.0, 12.0));
  return s * s - d * d * 0.16 * steep;
}

float solitonHeight(vec2 p, vec4 s, vec4 sb, out vec2 pushDir, out float crest) {
  pushDir = vec2(0.0); crest = 0.0;
  if (s.w <= 0.001) return 0.0;
  vec2 dir = normalize(s.xy);
  float x = dot(p, dir) - s.z;
  float w = max(sb.x, 1.0);
  // lateral extent so the wave is a finite front, not infinite
  float lateral = dot(p, vec2(-dir.y, dir.x));
  float latEnv = exp(-lateral * lateral / (sb.z * sb.z + 1.0));

  float steep = sb.y;
  float prof = solitonProfile(x, w, steep);
  float h = s.w * prof * latEnv;

  // Overhang. Water near the crest is thrown forward over the face, which is
  // what a wave about to break looks like and what stops the wall reading as a
  // smooth ramp. Concentrating it in the top of the crest — prof squared, which
  // falls to nothing within a wave length — is what keeps it from translating
  // the whole neighbourhood bodily and tearing a hole under the camera.
  float top = clamp(prof, 0.0, 1.0);
  pushDir = dir * (top * top * min(s.w, w * 0.4) * steep * 0.28 * latEnv);

  // Foam belongs on the breaking lip and in the wash running down the face —
  // not spread over the whole shoulder, which reads as a painted slab rather
  // than as water. Keep it to the top of the profile and bias it forward.
  float faceBias = mix(0.25, 1.0, smoothstep(-w * 0.35, w * 0.2, x));
  crest = smoothstep(0.80, 0.985, prof) * latEnv * faceBias;
  return h;
}

// -------------------------------------------------------------- rogue group
float rogueGroup(vec2 p, out vec2 push, out float crest) {
  push = vec2(0.0); crest = 0.0;
  if (uRogue.w <= 0.001) return 0.0;
  vec2 d = p - uRogue.xy;
  float R = max(uRogue.z, 1.0);
  float env = exp(-dot(d, d) / (R * R));
  vec2 dir = normalize(uRogueB.xy + 1e-6);
  float k = 6.28318530718 / max(uRogueB.z, 4.0);
  float phase = dot(d, dir) * k + uRogueB.w;
  float h = 0.0;
  // three-mode Gerstner group -> peaky crest, flat trough
  h += cos(phase) * 1.0;
  h += cos(phase * 1.87 + 1.1) * 0.42;
  h += cos(phase * 0.61 - 0.7) * 0.55;
  h = h / 1.97;
  float peaky = sign(h) * pow(abs(h), 0.72);
  push = dir * (-sin(phase) * env * uRogue.w * 0.45);
  crest = smoothstep(0.55, 1.0, peaky) * env;
  return peaky * env * uRogue.w;
}

// ------------------------------------------------------------- hurricane
// Large rotating swell plus an eye of glassy calm.
float hurricaneField(vec2 p, out vec2 swirl, out float calm) {
  swirl = vec2(0.0); calm = 0.0;
  if (uHurricane.w <= 0.001) return 0.0;
  vec2 d = p - uHurricane.xy;
  float r = length(d) + 1e-3;
  float eye = max(uHurricane.z, 50.0);
  float x = r / eye;
  calm = exp(-x * x * 1.6);
  vec2 tang = vec2(-d.y, d.x) / r;
  float vt = (x < 1.0) ? x * 1.05 : 1.0 / pow(x, 0.55);
  swirl = tang * vt * uHurricane.w;
  // eyewall swell ring
  float ring = exp(-pow((x - 1.25) * 1.4, 2.0));
  return ring * uHurricane.w * 3.0 - calm * uHurricane.w * 0.4;
}

/**
 * Vertical-only disaster displacement. Mirrors oceanModifiers().y, minus the
 * horizontal push and the crest/calm outputs.
 *
 * The projected grid places samples by intersecting view rays with a flat
 * plane. That is a fine approximation for wind waves, which are metres tall,
 * and a terrible one for events that lift the surface by tens of metres: the
 * band of rays that lands on a tsunami is then a fraction of a degree wide, so
 * the wall is drawn by a handful of vertex rows however dense the grid is.
 * Iterating the intersection against this height restores a uniform
 * screen-space distribution, so it needs to be cheap.
 */
float oceanEventHeight(vec2 p) {
  float h = deepSurfaceWave(p);

  vec4 vs[4];
  vs[0] = uVortex0; vs[1] = uVortex1; vs[2] = uVortex2; vs[3] = uVortex3;
  for (int i = 0; i < 4; i++) {
    if (vs[i].w <= 0.0001) continue;
    float x = (length(p - vs[i].xy) + 1e-3) / max(vs[i].z, 1.0);
    h -= vs[i].w / (1.0 + x * x * 2.2);
  }

  vec4 ss[2]; vec4 sbs[2];
  ss[0] = uSoliton0; sbs[0] = uSoliton0b;
  ss[1] = uSoliton1; sbs[1] = uSoliton1b;
  for (int i = 0; i < 2; i++) {
    if (ss[i].w <= 0.001) continue;
    vec2 dir = normalize(ss[i].xy);
    float x = dot(p, dir) - ss[i].z;
    float w = max(sbs[i].x, 1.0);
    float lateral = dot(p, vec2(-dir.y, dir.x));
    float latEnv = exp(-lateral * lateral / (sbs[i].z * sbs[i].z + 1.0));
    h += ss[i].w * solitonProfile(x, w, sbs[i].y) * latEnv;
  }

  if (uRogue.w > 0.001) {
    vec2 d = p - uRogue.xy;
    float R = max(uRogue.z, 1.0);
    float env = exp(-dot(d, d) / (R * R));
    vec2 dir = normalize(uRogueB.xy + 1e-6);
    float phase = dot(d, dir) * (6.28318530718 / max(uRogueB.z, 4.0)) + uRogueB.w;
    float g = (cos(phase) + cos(phase * 1.87 + 1.1) * 0.42 + cos(phase * 0.61 - 0.7) * 0.55) / 1.97;
    h += sign(g) * pow(abs(g), 0.72) * env * uRogue.w;
  }

  if (uHurricane.w > 0.001) {
    vec2 d = p - uHurricane.xy;
    float x = (length(d) + 1e-3) / max(uHurricane.z, 50.0);
    float ring = exp(-pow((x - 1.25) * 1.4, 2.0));
    h += ring * uHurricane.w * 3.0 - exp(-x * x * 1.6) * uHurricane.w * 0.4;
  }

  return h;
}

// ------------------------------------------------------- cascade fetching
struct OceanSample {
  vec3 disp;
  float jacobian;
  vec4 turb;       // foam, bubbles, crest, spray
  vec4 deriv;      // dYdx, dYdz, lambdaDxDx, lambdaDzDz
};

vec2 warpCoord(vec2 p, float t, float amount) {
  vec2 flow = currentAt(p, t);
  return p + flow * amount;
}

/** Vertex-side displacement with explicit LOD. */
vec3 oceanDisplacementLod(vec2 p, vec3 lods, out float foamHint) {
  vec3 d = vec3(0.0);
  foamHint = 0.0;
  if (uCascadeGain.x > 0.001) {
    vec4 s = textureLod(uOceanDisp0, p / uOceanScales.x, lods.x);
    d += s.xyz * uCascadeGain.x;
  }
  if (uCascadeGain.y > 0.001 && lods.y < 7.5) {
    vec4 s = textureLod(uOceanDisp1, p / uOceanScales.y, lods.y);
    d += s.xyz * uCascadeGain.y;
  }
  if (uCascadeGain.z > 0.001 && lods.z < 7.5) {
    vec4 s = textureLod(uOceanDisp2, p / uOceanScales.z, lods.z);
    d += s.xyz * uCascadeGain.z;
  }
  return d;
}

/** Full analytic modifier stack, shared by vertex + CPU-side probes. */
vec3 oceanModifiers(vec2 p, float t, out float crestOut, out float calmOut) {
  vec3 d = vec3(0.0,deepSurfaceWave(p),0.0);
  crestOut = min(abs(d.y)*0.07,0.55);
  calmOut = 0.0;

  float depression = 0.0, shear = 0.0;
  float a0 = vortexField(p, uVortex0, depression, shear);
  float a1 = vortexField(p, uVortex1, depression, shear);
  float a2 = vortexField(p, uVortex2, depression, shear);
  float a3 = vortexField(p, uVortex3, depression, shear);
  d.y += depression;
  crestOut += shear;

  vec2 push; float crest;
  d.y += solitonHeight(p, uSoliton0, uSoliton0b, push, crest);
  d.xz += push; crestOut = max(crestOut, crest);
  d.y += solitonHeight(p, uSoliton1, uSoliton1b, push, crest);
  d.xz += push; crestOut = max(crestOut, crest);

  d.y += rogueGroup(p, push, crest);
  d.xz += push; crestOut = max(crestOut, crest);

  vec2 swirl; float calm;
  d.y += hurricaneField(p, swirl, calm);
  calmOut = calm;

  return d;
}

/** Rotation applied to cascade lookups so vortices actually swirl the water. */
vec2 swirlCoords(vec2 p, float t) {
  vec2 q = p;
  vec4 vs[4];
  vs[0] = uVortex0; vs[1] = uVortex1; vs[2] = uVortex2; vs[3] = uVortex3;
  for (int i = 0; i < 4; i++) {
    vec4 v = vs[i];
    if (v.w <= 0.0001) continue;
    vec2 d = q - v.xy;
    float r = length(d) + 1e-3;
    float R = max(v.z, 1.0);
    float x = r / R;
    float vt = (x < 1.0) ? x : 1.0 / (x * x * 0.6 + 0.4);
    float ang = vt * exp(-x * x * 0.5) * v.w * 0.05 * t;
    float c = cos(ang), s = sin(ang);
    q = v.xy + mat2(c, -s, s, c) * d;
  }
  if (uHurricane.w > 0.001) {
    vec2 d = q - uHurricane.xy;
    float r = length(d) + 1e-3;
    float x = r / max(uHurricane.z, 50.0);
    float vt = (x < 1.0) ? x : 1.0 / pow(max(x, 1e-3), 0.6);
    float ang = vt * uHurricane.w * 0.0015 * t;
    float c = cos(ang), s = sin(ang);
    q = uHurricane.xy + mat2(c, -s, s, c) * d;
  }
  return q;
}

float earthDrop(vec2 p, vec3 camPos) {
  float r2 = dot(p - camPos.xz, p - camPos.xz);
  return uEarthCurvature * r2 / (2.0 * EARTH_R);
}

// Invert horizontal displacement near the lens. This samples every FFT
// cascade and every live disaster, just as the visible ocean mesh does.
float surfaceHeightAt(vec2 world,float time) {
  vec2 planePoint=world;
  vec3 displacement=vec3(0.0);
  for(int i=0;i<3;i++) {
    vec2 q=warpCoord(swirlCoords(planePoint,time),time,26.0);
    float hint,crest,calm;
    vec3 waves=oceanDisplacementLod(q,vec3(0.0),hint);
    vec3 event=oceanModifiers(planePoint,time,crest,calm);
    displacement=waves*(1.0-calm*0.8)+event;
    planePoint=world-displacement.xz;
  }
  return uSeaLevel+displacement.y;
}

#endif
`,B=`
#ifndef ATMO_COMMON
#define ATMO_COMMON 1

#define PI_A 3.14159265358979323846

const float groundRadiusMM = 6.360;
const float atmosphereRadiusMM = 6.460;

// per-megametre coefficients
const vec3  rayleighScatteringBase = vec3(5.802, 13.558, 33.100);
const float rayleighAbsorptionBase = 0.0;
const float mieScatteringBase = 3.996;
const float mieAbsorptionBase = 4.40;
const vec3  ozoneAbsorptionBase = vec3(0.650, 1.881, 0.085);

uniform float uAtmoTurbidity;   // 1 = clear, up to ~12 in a storm
uniform float uAtmoMieG;
uniform vec3  uAtmoGroundAlbedo;

float rayIntersectSphere(vec3 ro, vec3 rd, float rad) {
  float b = dot(ro, rd);
  float c = dot(ro, ro) - rad * rad;
  if (c > 0.0 && b > 0.0) return -1.0;
  float disc = b * b - c;
  if (disc < 0.0) return -1.0;
  if (disc > b * b) return (-b + sqrt(disc));
  return -b - sqrt(disc);
}

void scatteringValues(vec3 pos, out vec3 rayleighScattering, out float mieScattering, out vec3 extinction) {
  float altitudeKM = (length(pos) - groundRadiusMM) * 1000.0;
  float rayleighDensity = exp(-altitudeKM / 8.0);
  float mieDensity = exp(-altitudeKM / 1.2);

  float turb = uAtmoTurbidity;
  rayleighScattering = rayleighScatteringBase * rayleighDensity;
  float rayleighAbsorption = rayleighAbsorptionBase * rayleighDensity;

  mieScattering = mieScatteringBase * turb * mieDensity;
  float mieAbsorption = mieAbsorptionBase * turb * mieDensity;

  vec3 ozoneAbsorption = ozoneAbsorptionBase * max(0.0, 1.0 - abs(altitudeKM - 25.0) / 15.0);

  extinction = rayleighScattering + rayleighAbsorption + mieScattering + mieAbsorption + ozoneAbsorption;
}

float miePhase(float cosTheta) {
  const float scale = 3.0 / (8.0 * PI_A);
  float g = uAtmoMieG;
  float g2 = g * g;
  float num = (1.0 - g2) * (1.0 + cosTheta * cosTheta);
  float denom = (2.0 + g2) * pow(max(1.0 + g2 - 2.0 * g * cosTheta, 1e-4), 1.5);
  return scale * num / denom;
}

float rayleighPhase(float cosTheta) {
  const float k = 3.0 / (16.0 * PI_A);
  return k * (1.0 + cosTheta * cosTheta);
}

// ------------------------------------------------- transmittance LUT lookup
vec3 getValFromTLUT(sampler2D tex, vec3 pos, vec3 sunDir) {
  float height = length(pos);
  vec3 up = pos / height;
  float sunCosZenithAngle = dot(sunDir, up);
  vec2 uv = vec2(
    clamp(0.5 + 0.5 * sunCosZenithAngle, 0.0, 1.0),
    clamp((height - groundRadiusMM) / (atmosphereRadiusMM - groundRadiusMM), 0.0, 1.0));
  return texture(tex, uv).rgb;
}

vec3 getValFromMultiScattLUT(sampler2D tex, vec3 pos, vec3 sunDir) {
  float height = length(pos);
  vec3 up = pos / height;
  float sunCosZenithAngle = dot(sunDir, up);
  vec2 uv = vec2(
    clamp(0.5 + 0.5 * sunCosZenithAngle, 0.0, 1.0),
    clamp((height - groundRadiusMM) / (atmosphereRadiusMM - groundRadiusMM), 0.0, 1.0));
  return texture(tex, uv).rgb;
}

// --------------------------------------------------- sky-view LUT mapping
// Non-linear in view zenith so the horizon keeps its detail.
vec2 skyViewUV(vec3 viewPos, vec3 rayDir, vec3 sunDir) {
  float height = length(viewPos);
  vec3 up = viewPos / height;
  float horizonAngle = acos(clamp(sqrt(max(height * height - groundRadiusMM * groundRadiusMM, 0.0)) / height, -1.0, 1.0)) - 0.5 * PI_A;
  float altitudeAngle = asin(clamp(dot(rayDir, up), -1.0, 1.0)) - horizonAngle;

  vec3 right = normalize(cross(sunDir, up));
  vec3 forward = normalize(cross(up, right));
  vec3 projected = normalize(rayDir - up * dot(rayDir, up));
  float sinTheta = dot(projected, right);
  float cosTheta = dot(projected, forward);
  float azimuth = atan(sinTheta, cosTheta) + PI_A;

  float v;
  if (altitudeAngle < 0.0) {
    v = 0.5 - 0.5 * sqrt(max(-altitudeAngle / (0.5 * PI_A + horizonAngle), 0.0));
  } else {
    v = 0.5 + 0.5 * sqrt(max(altitudeAngle / (0.5 * PI_A - horizonAngle), 0.0));
  }
  return vec2(azimuth / (2.0 * PI_A), clamp(v, 0.0, 1.0));
}

vec3 getValFromSkyLUT(sampler2D tex, vec3 viewPos, vec3 rayDir, vec3 sunDir) {
  // Explicit LOD, always. The azimuth coordinate wraps from 1 back to 0 in the
  // span of one pixel, so an implicit lookup sees a screen-space derivative of
  // ~1 there and jumps to the top of the mip chain — a hairline dark column
  // running from the zenith to the horizon on whichever bearing the wrap lands.
  return textureLod(tex, skyViewUV(viewPos, rayDir, sunDir), 0.0).rgb;
}
vec3 getValFromSkyLUTLod(sampler2D tex, vec3 viewPos, vec3 rayDir, vec3 sunDir, float lod) {
  return textureLod(tex, skyViewUV(viewPos, rayDir, sunDir), lod).rgb;
}

#endif
`,tt=`
vec3 raymarchScattering(sampler2D tLUT, sampler2D msLUT, vec3 pos, vec3 rayDir, vec3 sunDir,
                        float tMax, float numSteps) {
  float cosTheta = dot(rayDir, sunDir);
  float miePhaseValue = miePhase(cosTheta);
  float rayleighPhaseValue = rayleighPhase(-cosTheta);

  vec3 lum = vec3(0.0);
  vec3 transmittance = vec3(1.0);
  float t = 0.0;
  for (float i = 0.0; i < numSteps; i += 1.0) {
    float newT = ((i + 0.3) / numSteps) * tMax;
    float dt = newT - t;
    t = newT;

    vec3 newPos = pos + t * rayDir;

    vec3 rayleighScattering, extinction;
    float mieScattering;
    scatteringValues(newPos, rayleighScattering, mieScattering, extinction);

    vec3 sampleTransmittance = exp(-dt * extinction);

    vec3 sunTransmittance = getValFromTLUT(tLUT, newPos, sunDir);
    vec3 psiMS = getValFromMultiScattLUT(msLUT, newPos, sunDir);

    vec3 rayleighInScattering = rayleighScattering * (rayleighPhaseValue * sunTransmittance + psiMS);
    vec3 mieInScattering = vec3(mieScattering) * (miePhaseValue * sunTransmittance + psiMS);
    vec3 inScattering = rayleighInScattering + mieInScattering;

    vec3 scatteringIntegral = (inScattering - inScattering * sampleTransmittance) / max(extinction, vec3(1e-7));

    lum += scatteringIntegral * transmittance;
    transmittance *= sampleTransmittance;
  }
  return lum;
}
`,nt=256,rt=64,it=32,at=200,ot=128,st=32,ct=32,lt=`
${B}
in vec2 vUv;
layout(location = 0) out vec4 oCol;
const float sunTransmittanceSteps = 40.0;

vec3 getSunTransmittance(vec3 pos, vec3 sunDir) {
  if (rayIntersectSphere(pos, sunDir, groundRadiusMM) > 0.0) return vec3(0.0);
  float atmoDist = rayIntersectSphere(pos, sunDir, atmosphereRadiusMM);
  float t = 0.0;
  vec3 transmittance = vec3(1.0);
  for (float i = 0.0; i < sunTransmittanceSteps; i += 1.0) {
    float newT = ((i + 0.3) / sunTransmittanceSteps) * atmoDist;
    float dt = newT - t; t = newT;
    vec3 newPos = pos + t * sunDir;
    vec3 rs, ext; float ms;
    scatteringValues(newPos, rs, ms, ext);
    transmittance *= exp(-dt * ext);
  }
  return transmittance;
}

void main(){
  float u = vUv.x, v = vUv.y;
  float sunCosTheta = 2.0 * u - 1.0;
  float sunTheta = acos(clamp(sunCosTheta, -1.0, 1.0));
  float height = mix(groundRadiusMM, atmosphereRadiusMM, v);
  vec3 pos = vec3(0.0, height, 0.0);
  vec3 sunDir = normalize(vec3(0.0, sunCosTheta, -sin(sunTheta)));
  oCol = vec4(getSunTransmittance(pos, sunDir), 1.0);
}
`,ut=`
${B}
uniform sampler2D uTransmittance;
in vec2 vUv;
layout(location = 0) out vec4 oCol;

const float mulScattSteps = 20.0;
const int sqrtSamples = 8;

vec3 getSphericalDir(float theta, float phi) {
  float cosPhi = cos(phi), sinPhi = sin(phi);
  float cosTheta = cos(theta), sinTheta = sin(theta);
  return vec3(sinPhi * sinTheta, cosPhi, sinPhi * cosTheta);
}

void getMulScattValues(vec3 pos, vec3 sunDir, out vec3 lumTotal, out vec3 fms) {
  lumTotal = vec3(0.0); fms = vec3(0.0);
  float invSamples = 1.0 / float(sqrtSamples * sqrtSamples);
  for (int i = 0; i < sqrtSamples; i++) {
    for (int j = 0; j < sqrtSamples; j++) {
      float theta = PI_A * (float(i) + 0.5) / float(sqrtSamples);
      float phi = acos(1.0 - 2.0 * (float(j) + 0.5) / float(sqrtSamples));
      vec3 rayDir = getSphericalDir(theta, phi);

      float atmoDist = rayIntersectSphere(pos, rayDir, atmosphereRadiusMM);
      float groundDist = rayIntersectSphere(pos, rayDir, groundRadiusMM);
      float tMax = atmoDist;
      if (groundDist > 0.0) tMax = groundDist;

      float cosTheta = dot(rayDir, sunDir);
      float miePhaseValue = miePhase(cosTheta);
      float rayleighPhaseValue = rayleighPhase(-cosTheta);

      vec3 lum = vec3(0.0), lumFactor = vec3(0.0), transmittance = vec3(1.0);
      float t = 0.0;
      for (float stepI = 0.0; stepI < mulScattSteps; stepI += 1.0) {
        float newT = ((stepI + 0.3) / mulScattSteps) * tMax;
        float dt = newT - t; t = newT;
        vec3 newPos = pos + t * rayDir;

        vec3 rayleighScattering, extinction; float mieScattering;
        scatteringValues(newPos, rayleighScattering, mieScattering, extinction);
        vec3 sampleTransmittance = exp(-dt * extinction);

        vec3 scatteringNoPhase = rayleighScattering + vec3(mieScattering);
        vec3 scatteringF = (scatteringNoPhase - scatteringNoPhase * sampleTransmittance) / max(extinction, vec3(1e-7));
        lumFactor += transmittance * scatteringF;

        vec3 sunTransmittance = getValFromTLUT(uTransmittance, newPos, sunDir);
        vec3 rayleighInScattering = rayleighScattering * rayleighPhaseValue;
        vec3 mieInScattering = vec3(mieScattering * miePhaseValue);
        vec3 inScattering = (rayleighInScattering + mieInScattering) * sunTransmittance;

        vec3 scatteringIntegral = (inScattering - inScattering * sampleTransmittance) / max(extinction, vec3(1e-7));
        lum += scatteringIntegral * transmittance;
        transmittance *= sampleTransmittance;
      }

      if (groundDist > 0.0) {
        vec3 hitPos = pos + groundDist * rayDir;
        if (dot(pos, sunDir) > 0.0) {
          hitPos = normalize(hitPos) * groundRadiusMM;
          lum += transmittance * uAtmoGroundAlbedo * getValFromTLUT(uTransmittance, hitPos, sunDir);
        }
      }
      fms += lumFactor * invSamples;
      lumTotal += lum * invSamples;
    }
  }
}

void main(){
  float sunCosTheta = 2.0 * vUv.x - 1.0;
  float sunTheta = acos(clamp(sunCosTheta, -1.0, 1.0));
  float height = mix(groundRadiusMM, atmosphereRadiusMM, vUv.y);
  vec3 pos = vec3(0.0, height, 0.0);
  vec3 sunDir = normalize(vec3(0.0, sunCosTheta, -sin(sunTheta)));
  vec3 lum, f_ms;
  getMulScattValues(pos, sunDir, lum, f_ms);
  vec3 psi = lum / max(1.0 - f_ms, vec3(1e-5));
  oCol = vec4(psi, 1.0);
}
`,dt=`
${B}
${tt}
uniform sampler2D uTransmittance;
uniform sampler2D uMultiScatter;
uniform vec3 uSunDir;
uniform float uViewHeightMM;
in vec2 vUv;
layout(location = 0) out vec4 oCol;

void main(){
  float u = vUv.x, v = vUv.y;
  vec3 viewPos = vec3(0.0, uViewHeightMM, 0.0);
  float azimuthAngle = (u - 0.5) * 2.0 * PI_A;
  float adjV;
  if (v < 0.5) { float c = 1.0 - 2.0 * v; adjV = -c * c; }
  else { float c = v * 2.0 - 1.0; adjV = c * c; }

  float height = length(viewPos);
  vec3 up = viewPos / height;
  float horizonAngle = acos(clamp(sqrt(max(height*height - groundRadiusMM*groundRadiusMM, 0.0)) / height, -1.0, 1.0)) - 0.5 * PI_A;
  float altitudeAngle = adjV * 0.5 * PI_A - horizonAngle;

  float cosAltitude = cos(altitudeAngle);
  vec3 rayDir = vec3(cosAltitude * sin(azimuthAngle), sin(altitudeAngle), -cosAltitude * cos(azimuthAngle));

  float sunAltitude = (0.5 * PI_A) - acos(clamp(dot(uSunDir, up), -1.0, 1.0));
  vec3 sunDir = vec3(0.0, sin(sunAltitude), -cos(sunAltitude));

  float atmoDist = rayIntersectSphere(viewPos, rayDir, atmosphereRadiusMM);
  float groundDist = rayIntersectSphere(viewPos, rayDir, groundRadiusMM);
  float tMax = (groundDist < 0.0) ? atmoDist : groundDist;

  vec3 lum = raymarchScattering(uTransmittance, uMultiScatter, viewPos, rayDir, sunDir, tMax, 32.0);
  oCol = vec4(lum, 1.0);
}
`,ft=`
${B}
${tt}
uniform sampler2D uTransmittance;
uniform sampler2D uMultiScatter;
uniform vec3 uSunDir;
uniform vec3 uCamPos;          // world metres
uniform mat4 uInvViewProj;
uniform float uMaxDistance;    // metres
uniform float uSlices;
uniform float uRes;
in vec2 vUv;
layout(location = 0) out vec4 oCol;

void main(){
  float sliceX = floor(vUv.x * uSlices * uRes) ;
  float slice = floor(sliceX / uRes);
  float localX = (mod(sliceX, uRes) + 0.5) / uRes;
  vec2 ndc = vec2(localX, vUv.y) * 2.0 - 1.0;

  vec4 p0 = uInvViewProj * vec4(ndc, -1.0, 1.0); p0 /= p0.w;
  vec4 p1 = uInvViewProj * vec4(ndc,  1.0, 1.0); p1 /= p1.w;
  vec3 rayDir = normalize(p1.xyz - p0.xyz);

  float dist = uMaxDistance * pow((slice + 1.0) / uSlices, 2.0);

  vec3 viewPos = vec3(0.0, groundRadiusMM + max(uCamPos.y, 0.5) * 1e-6, 0.0);
  float tMaxMM = dist * 1e-6;
  float atmoDist = rayIntersectSphere(viewPos, rayDir, atmosphereRadiusMM);
  tMaxMM = min(tMaxMM, atmoDist);

  vec3 lum = raymarchScattering(uTransmittance, uMultiScatter, viewPos, rayDir, uSunDir, tMaxMM, 12.0);

  // transmittance along the same segment
  vec3 transmittance = vec3(1.0);
  float t = 0.0;
  const float N = 8.0;
  for (float i = 0.0; i < N; i += 1.0) {
    float newT = ((i + 0.5) / N) * tMaxMM;
    float dt = newT - t; t = newT;
    vec3 rs, ext; float ms;
    scatteringValues(viewPos + rayDir * t, rs, ms, ext);
    transmittance *= exp(-dt * ext);
  }
  oCol = vec4(lum, dot(transmittance, vec3(0.3333)));
}
`,pt=class{constructor(e){this.renderer=e,this.sunDir=new h(.3,.35,-.9).normalize(),this.turbidity=1,this.mieG=.8,this.groundAlbedo=new O(.06,.09,.12),this.sunIntensity=22,this.viewHeightMM=6.36+2e-4;let t={type:u};this.transmittanceRT=R(nt,rt,{...t,name:`tLUT`}),this.multiScatterRT=R(it,it,{...t,name:`msLUT`}),this.skyViewRT=R(at,ot,{...t,name:`skyLUT`,wrap:P,minFilter:y,mipmaps:!0}),this.aerialRT=R(1024,ct,{...t,name:`apLUT`});let n=()=>({uAtmoTurbidity:{value:this.turbidity},uAtmoMieG:{value:this.mieG},uAtmoGroundAlbedo:{value:new h(.06,.09,.12)}});this.tPass=new L(lt,n(),{name:`transmittanceLUT`}),this.msPass=new L(ut,{...n(),uTransmittance:{value:this.transmittanceRT.texture}},{name:`multiScatterLUT`}),this.skyPass=new L(dt,{...n(),uTransmittance:{value:this.transmittanceRT.texture},uMultiScatter:{value:this.multiScatterRT.texture},uSunDir:{value:this.sunDir},uViewHeightMM:{value:this.viewHeightMM}},{name:`skyViewLUT`}),this.apPass=new L(ft,{...n(),uTransmittance:{value:this.transmittanceRT.texture},uMultiScatter:{value:this.multiScatterRT.texture},uSunDir:{value:this.sunDir},uCamPos:{value:new h},uInvViewProj:{value:new x},uMaxDistance:{value:9e4},uSlices:{value:st},uRes:{value:ct}},{name:`aerialLUT`}),this._lutTurbidity=-1,this.sunColor=new O(1,1,1),this.ambientColor=new O(.1,.2,.35),this._readBuf=new Float32Array(4)}_syncCommon(e){e.uniforms.uAtmoTurbidity.value=this.turbidity,e.uniforms.uAtmoMieG.value=this.mieG,e.uniforms.uAtmoGroundAlbedo.value.set(this.groundAlbedo.r,this.groundAlbedo.g,this.groundAlbedo.b)}buildStaticLUTs(e=!1){!e&&Math.abs(this.turbidity-this._lutTurbidity)<.02||(this._lutTurbidity=this.turbidity,this._syncCommon(this.tPass),this._syncCommon(this.msPass),this.tPass.render(this.renderer,this.transmittanceRT),this.msPass.render(this.renderer,this.multiScatterRT))}update(e,t){this.buildStaticLUTs(),this._syncCommon(this.skyPass),this.skyPass.uniforms.uSunDir.value.copy(this.sunDir),this.skyPass.uniforms.uViewHeightMM.value=6.36+Math.max(t.y,.4)*1e-6,this.skyPass.render(this.renderer,this.skyViewRT),this._syncCommon(this.apPass),this.apPass.uniforms.uSunDir.value.copy(this.sunDir),this.apPass.uniforms.uCamPos.value.copy(t),this.apPass.uniforms.uInvViewProj.value.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse).invert(),this.apPass.render(this.renderer,this.aerialRT),this._updateLightColors()}_updateLightColors(){let e=Math.max(this.sunDir.y,-.12),t=Math.max(e,0),n=1/(t+.15*Math.max(93.885-Math.acos(Math.min(t,1))*57.29578,1)**-1.253),r=this.turbidity,i=[.005802,.013558,.0331],a=.003996*r+.0044*r,o=[65e-5,.001881,85e-6],s=[0,0,0];for(let e=0;e<3;e++){let t=(i[e]*8+a*1.2+o[e]*15)*n;s[e]=Math.exp(-t)}let c=b.smoothstep(this.sunDir.y,-.1,.12);this.sunColor.setRGB(s[0],s[1],s[2]).multiplyScalar(c);let l=.02+.5*Math.max(this.sunDir.y+.12,0);this.ambientColor.setRGB(.28*l,.42*l,.65*l)}bind(e){return e.uTransmittanceLUT={value:this.transmittanceRT.texture},e.uMultiScatterLUT={value:this.multiScatterRT.texture},e.uSkyViewLUT={value:this.skyViewRT.texture},e.uAerialLUT={value:this.aerialRT.texture},e.uAerialSlices={value:st},e.uAerialRes={value:ct},e.uAerialMaxDist={value:9e4},e.uSunDir={value:this.sunDir},e.uSunColor={value:new h(1,1,1)},e.uSunIntensity={value:this.sunIntensity},e.uAtmoTurbidity={value:this.turbidity},e.uAtmoMieG={value:this.mieG},e.uAtmoGroundAlbedo={value:new h(.06,.09,.12)},e}syncUniforms(e){e.uSunDir&&e.uSunDir.value.copy(this.sunDir),e.uSunColor&&e.uSunColor.value.set(this.sunColor.r,this.sunColor.g,this.sunColor.b),e.uSunIntensity&&(e.uSunIntensity.value=this.sunIntensity),e.uAtmoTurbidity&&(e.uAtmoTurbidity.value=this.turbidity),e.uAtmoMieG&&(e.uAtmoMieG.value=this.mieG)}},mt=`
uniform sampler2D uAerialLUT;
uniform float uAerialSlices;
uniform float uAerialRes;
uniform float uAerialMaxDist;

vec4 sampleAerial(vec2 screenUv, float distMeters) {
  float s = sqrt(clamp(distMeters / uAerialMaxDist, 0.0, 1.0)) * uAerialSlices - 1.0;
  float s0 = clamp(floor(s), 0.0, uAerialSlices - 1.0);
  float s1 = clamp(s0 + 1.0, 0.0, uAerialSlices - 1.0);
  float f = clamp(s - s0, 0.0, 1.0);
  vec2 uvIn = vec2(clamp(screenUv.x, 0.5 / uAerialRes, 1.0 - 0.5 / uAerialRes), screenUv.y);
  vec4 a = texture(uAerialLUT, vec2((s0 + uvIn.x) / uAerialSlices, uvIn.y));
  vec4 b = texture(uAerialLUT, vec2((s1 + uvIn.x) / uAerialSlices, uvIn.y));
  return mix(a, b, f);
}
`,V=`
#ifndef SHADING_GLSL
#define SHADING_GLSL 1

#define PI_S 3.14159265358979323846
#define TAU_S 6.28318530717958647692

vec2 dirToEquirect(vec3 d) {
  return vec2(atan(d.z, d.x) / TAU_S + 0.5, acos(clamp(d.y, -1.0, 1.0)) / PI_S);
}
vec3 equirectToDir(vec2 uv) {
  float phi = (uv.x - 0.5) * TAU_S;
  float theta = uv.y * PI_S;
  float st = sin(theta);
  return vec3(st * cos(phi), cos(theta), st * sin(phi));
}

/**
 * Mean cosine-weighted radiance of the upper hemisphere of an equirect probe.
 *
 * Nine taps on a heavily blurred mip: enough for an ambient term, and because
 * it reads the same probe the reflections use, an overcast deck darkens the
 * water and a break in the clouds brightens it with no extra bookkeeping.
 * Multiply by an albedo to get the diffuse response (the 1/pi and the pi in the
 * irradiance cancel).
 */
vec3 skyIrradiance(sampler2D env, float maxLod) {
  float lod = max(maxLod - 1.0, 0.0);
  vec3 sum = textureLod(env, vec2(0.5, 0.02), lod).rgb;
  float w = 1.0;
  for (int i = 0; i < 4; i++) {
    float a = (float(i) + 0.5) * 0.25;
    sum += textureLod(env, vec2(a, 0.25), lod).rgb * 0.7071;          // 45 deg
    sum += textureLod(env, vec2(a + 0.125, 0.40), lod).rgb * 0.3090;  // 18 deg
    w += 1.0161;
  }
  return sum / w;
}

float ggxD(float NoH, float a) {
  float a2 = a * a;
  float d = (NoH * a2 - NoH) * NoH + 1.0;
  return a2 / max(PI_S * d * d, 1e-8);
}

float smithGGXCorrelated(float NoV, float NoL, float a) {
  float a2 = a * a;
  float gv = NoL * sqrt(NoV * NoV * (1.0 - a2) + a2);
  float gl = NoV * sqrt(NoL * NoL * (1.0 - a2) + a2);
  return 0.5 / max(gv + gl, 1e-6);
}

float fresnelWater(float NoV, float roughness) {
  float f = 0.02 + 0.98 * pow(clamp(1.0 - NoV, 0.0, 1.0), 5.0);
  // rough surfaces lose the sharp grazing peak
  return mix(f, clamp(f * 0.72 + 0.06, 0.0, 1.0), clamp(roughness * 1.5, 0.0, 1.0));
}

float schlick(float cosTheta, float f0) {
  return f0 + (1.0 - f0) * pow(clamp(1.0 - cosTheta, 0.0, 1.0), 5.0);
}

float henyeyGreenstein(float cosT, float g) {
  float g2 = g * g;
  return (1.0 - g2) / (4.0 * PI_S * pow(max(1.0 + g2 - 2.0 * g * cosT, 1e-4), 1.5));
}
float dualHG(float cosT, float g0, float g1, float w) {
  return mix(henyeyGreenstein(cosT, g0), henyeyGreenstein(cosT, g1), w);
}

float luminance(vec3 c) { return dot(c, vec3(0.2126, 0.7152, 0.0722)); }

// ---------------------------------------------------------------- lightning
// Two concurrent strokes, inverse-square with a soft core; used by every
// surface shader so a bolt lights the whole scene consistently.
vec3 lightningContribution(vec3 worldPos, vec3 N, vec3 V, vec4 l0, vec4 l1, vec3 tint) {
  vec3 sum = vec3(0.0);
  for (int i = 0; i < 2; i++) {
    vec4 l = (i == 0) ? l0 : l1;
    if (l.w <= 0.0001) continue;
    vec3 d = l.xyz - worldPos;
    float dist2 = dot(d, d);
    vec3 Ld = d * inversesqrt(max(dist2, 1e-4));
    float atten = l.w * 4.0e5 / max(dist2, 900.0);
    float ndl = clamp(dot(N, Ld) * 0.65 + 0.35, 0.0, 1.0);
    vec3 H = normalize(Ld + V);
    float spec = pow(max(dot(N, H), 0.0), 220.0) * 2.4;
    sum += tint * atten * (ndl + spec);
  }
  return sum;
}

// --------------------------------------------------------------- tonemapping
vec3 agxDefaultContrastApprox(vec3 x) {
  vec3 x2 = x * x;
  vec3 x4 = x2 * x2;
  return  15.5 * x4 * x2
        - 40.14 * x4 * x
        + 31.96 * x4
        - 6.868 * x2 * x
        + 0.4298 * x2
        + 0.1191 * x
        - 0.00232;
}

vec3 agx(vec3 val) {
  const mat3 agx_mat = mat3(
    0.842479062253094, 0.0423282422610123, 0.0423756549057051,
    0.0784335999999992, 0.878468636469772, 0.0784336,
    0.0792237451477643, 0.0791661274605434, 0.879142973793104);
  const float min_ev = -12.47393;
  const float max_ev = 4.026069;
  val = agx_mat * val;
  val = clamp(log2(max(val, 1e-10)), min_ev, max_ev);
  val = (val - min_ev) / (max_ev - min_ev);
  return agxDefaultContrastApprox(val);
}
vec3 agxEotf(vec3 val) {
  const mat3 agx_mat_inv = mat3(
     1.19687900512017, -0.0528968517574562, -0.0529716355144438,
    -0.0980208811401368, 1.15190312990417, -0.0980434501171241,
    -0.0990297440797205, -0.0989611768448433, 1.15107367264116);
  return agx_mat_inv * val;
}
vec3 agxLook(vec3 val, float sat, vec3 slope, vec3 power, float offset) {
  float luma = luminance(val);
  val = pow(max(val * slope + offset, vec3(0.0)), power);
  return luma + sat * (val - luma);
}

vec3 acesFitted(vec3 x) {
  const mat3 ACESInputMat = mat3(
    0.59719, 0.07600, 0.02840,
    0.35458, 0.90834, 0.13383,
    0.04823, 0.01566, 0.83777);
  const mat3 ACESOutputMat = mat3(
     1.60475, -0.10208, -0.00327,
    -0.53108,  1.10813, -0.07276,
    -0.07367, -0.00605,  1.07602);
  x = ACESInputMat * x;
  vec3 a = x * (x + 0.0245786) - 0.000090537;
  vec3 b = x * (0.983729 * x + 0.4329510) + 0.238081;
  x = a / b;
  return clamp(ACESOutputMat * x, 0.0, 1.0);
}

vec3 linearToSrgb(vec3 c) {
  return mix(c * 12.92, 1.055 * pow(max(c, vec3(1e-5)), vec3(1.0 / 2.4)) - 0.055, step(0.0031308, c));
}

/**
 * Submarine mode (game): radiance of the water column itself, the colour the
 * sky background, the sea seen from below and the post composite all fog
 * toward, so the frame reads as one body of water. Scaled by the sky
 * ambient (subAmbient) so it follows exposure and time of day; darker and bluer the
 * deeper the lens (red dies first); brighter looking up toward the surface
 * than down into the deep.
 * fog = (r, g, b, density), absorb = per-metre loss, lensDepth in metres.
 */
vec3 subAmbient(sampler2D env, float maxLod) {
  // One tap on the probe's top mip: the whole-sphere mean, which tracks the sky
  // irradiance closely enough for a fog colour and costs a ninth of it.
  return textureLod(env, vec2(0.5), maxLod).rgb * 1.7;
}
vec3 subFogRadiance(vec4 fog, vec3 absorb, vec3 skyAmb, float lensDepth, float dirY) {
  vec3 tint = fog.rgb * exp(-absorb * max(lensDepth, 0.0));
  float up = mix(0.55, 1.5, smoothstep(-0.6, 0.7, dirY));
  return tint * skyAmb * up;
}

#endif
`;function ht(e,t){let n=(e+1)*(t+1),r=new Float32Array(n*2),i=0;for(let n=0;n<=t;n++)for(let a=0;a<=e;a++)r[i++]=a/e,r[i++]=n/t;let a=new Uint32Array(e*t*6),o=0;for(let n=0;n<t;n++)for(let t=0;t<e;t++){let r=n*(e+1)+t,i=r+1,s=r+(e+1),c=s+1;a[o++]=r,a[o++]=s,a[o++]=c,a[o++]=r,a[o++]=c,a[o++]=i}let s=new M;return s.setAttribute(`aGrid`,new w(r,2)),s.setIndex(new w(a,1)),s.boundingSphere=new d(new h,1e9),s}function gt(e,t,n,r){let i=r*e,a=8;for(let e=0;e<60;e++)a=Math.log(1+n*a/i);let o=i/a,s=t=>o*(Math.exp(a*t/e)-1),c=2*Math.PI/t,l=(e+1)*t,u=new Float32Array(l*4),f=0;for(let n=0;n<=e;n++){let r=s(n),i=Math.max(n-1,0),a=Math.min(n+1,e),o=(s(a)-s(i))/(a-i),l=Math.max(o,r*c);for(let e=0;e<t;e++){let t=e*c;u[f++]=Math.cos(t),u[f++]=Math.sin(t),u[f++]=r,u[f++]=l}}let p=new Uint32Array(e*t*6),m=0;for(let n=0;n<e;n++)for(let e=0;e<t;e++){let r=n*t+e,i=n*t+(e+1)%t,a=r+t,o=i+t;p[m++]=r,p[m++]=a,p[m++]=o,p[m++]=r,p[m++]=o,p[m++]=i}let g=new M;return g.setAttribute(`aPolar`,new w(u,4)),g.setIndex(new w(p,1)),g.boundingSphere=new d(new h,1e9),g}var _t=.3,vt=176,yt=192,bt=4,xt=`
precision highp float;
precision highp int;
precision highp sampler2D;

#ifdef RADIAL_GRID
in vec4 aPolar;   // (cos a, sin a, ring radius, local cell size) — see buildRadialGrid
#else
in vec2 aGrid;
#endif

uniform mat4 projectionMatrix;
uniform mat4 viewMatrix;
uniform mat4 uViewProjNJ;
uniform mat4 uPrevViewProjNJ;
uniform mat4 uInvViewProjNJ;
uniform vec3 uCamPos;
uniform float uTime;
uniform float uRMax;
uniform vec2 uGridSize;
uniform float uGridMargin;
uniform float uSkirt;
uniform float uGridPlane;
uniform float uCurrentStrength;
uniform float uDisplaceScale;
uniform float uNearPatch;
uniform vec2 uPatchOrigin;
uniform float uPatchCell;
// Loop bounds, deliberately not compile-time constants. With literals the
// driver unrolls the ray search into forty inlined copies of the event field
// and the HLSL translation never finishes compiling.
uniform int uEventSteps;
uniform int uEventBisect;

${et}

out vec3 vWorldPos;
out vec2 vFlatPos;
out vec3 vDisp;
out float vDist;
out float vCrest;
out float vCalm;
out float vWaveY;
out float vEventY;
out vec3 vLods;
out vec4 vClipNJ;
out vec4 vPrevClipNJ;

vec3 rayFor(vec2 ndc) {
  vec4 a = uInvViewProjNJ * vec4(ndc, -1.0, 1.0);
  vec4 b = uInvViewProjNJ * vec4(ndc,  1.0, 1.0);
  return normalize(b.xyz / b.w - a.xyz / a.w);
}

// -------------------------------------------------------- disaster brackets
// The stretch of a ray in which a given event can possibly reach it. Marching
// blind is hopeless: a degree above the horizon the water occupies kilometres
// of ray, and a hundred-and-fifty-metre crest falls clean between two samples.
// Every event is analytic though, so its footprint solves in closed form — a
// solitary wave is a band in its own front coordinate, everything else is a
// disc — and sixteen samples inside a tight bracket find what a hundred spread
// over the whole slab would miss. Distances are horizontal; the caller divides.
void bandSoliton(vec4 s, vec4 sb, vec2 o, vec2 d, inout vec2 span) {
  if (s.w <= 0.001) return;
  vec2 sd = normalize(s.xy);
  float w = max(sb.x, 1.0) * 3.0;
  float x0 = dot(o, sd) - s.z;
  float k = dot(d, sd);
  vec2 seg;
  if (abs(k) < 1e-5) {
    if (abs(x0) > w) return;      // running along the front, never crosses it
    seg = vec2(0.0, 1e7);
  } else {
    float a = (-w - x0) / k, b = (w - x0) / k;
    seg = vec2(min(a, b), max(a, b));
  }
  span = vec2(min(span.x, seg.x), max(span.y, seg.y));
}

void bandDisc(vec2 c, float r, float amp, vec2 o, vec2 d, inout vec2 span) {
  if (amp <= 0.001) return;
  vec2 m = o - c;
  float b = dot(m, d);
  float cc = dot(m, m) - r * r;
  float disc = b * b - cc;
  if (disc < 0.0) return;
  float sq = sqrt(disc);
  span = vec2(min(span.x, -b - sq), max(span.y, -b + sq));
}

/**
 * First crossing of a view ray with the analytic disaster field inside
 * [lo, hi], or -1 if the ray clears it. The tested quantity is the ray's
 * height above the surface, so the crossing is where it first goes negative.
 *
 * Two passes, and the second one is not optional. Where the ray is nearly
 * tangent to a crest — which is the silhouette, the one part of the wave the
 * eye is actually reading — the stretch in which the ray is below the surface
 * narrows towards nothing, and a single coarse march catches it on one row and
 * steps clean over it on the next. Adjacent vertices then land on different
 * branches, the mesh folds back on itself and the crest comes out as a zipper.
 * Re-marching the cell around the closest approach costs sixteen more samples
 * of a pure-ALU function and turns that rip back into an edge.
 */
float eventRayHit(vec3 dir, vec2 o2, float eye, float lo, float hi) {
  float a = lo, b = hi;
  float ta = -1.0, tb = 0.0;

  for (int pass = 0; pass < 2; pass++) {
    float dt = (b - a) / float(uEventSteps);
    float tPrev = a;
    float gPrev = eye + dir.y * a - oceanEventHeight(o2 + dir.xz * a);
    float gMin = gPrev, tMin = a;
    for (int i = 1; i <= uEventSteps; i++) {
      float tc = a + dt * float(i);
      float gc = eye + dir.y * tc - oceanEventHeight(o2 + dir.xz * tc);
      if (ta < 0.0 && gPrev > 0.0 && gc <= 0.0) { ta = tPrev; tb = tc; }
      if (gc < gMin) { gMin = gc; tMin = tc; }
      tPrev = tc; gPrev = gc;
    }
    if (ta > 0.0) break;
    // Nothing crossed. Re-march the cell around the closest approach in case
    // the coarse pass stepped over a narrow one.
    a = max(tMin - dt, lo);
    b = min(tMin + dt, hi);
  }
  if (ta < 0.0) return -1.0;

  for (int i = 0; i < uEventBisect; i++) {
    float tm = 0.5 * (ta + tb);
    if (eye + dir.y * tm - oceanEventHeight(o2 + dir.xz * tm) > 0.0) ta = tm; else tb = tm;
  }
  return 0.5 * (ta + tb);
}

/** Intersect a view ray with the parabolic (spherical) sea surface. */
vec2 seaHit(vec3 dir, float eyeHeight) {
  float curv = uEarthCurvature / (2.0 * EARTH_R);
  float a = max((1.0 - dir.y * dir.y) * curv, 1e-14);
  float b = dir.y;
  float c = eyeHeight;
  float disc = b * b - 4.0 * a * c;
  float t = 0.0;
  bool miss = true;
  if (disc >= 0.0) {
    // Citardauq form. The textbook (-b ± sqrt(disc)) / 2a is unusable here: the
    // sea sphere has planetary radius, so a ~ 1e-8 and for any ray steeper than
    // a few degrees 4ac is a part in ten million of b*b. The subtraction then
    // cancels to float noise and gets amplified by 1/2a ~ 1e7, which scatters
    // near-field vertices to random distances and tears a hole in the mesh
    // wherever the camera looks down.
    float sq = sqrt(disc);
    float qq = -0.5 * (b + (b >= 0.0 ? sq : -sq));
    float r1 = qq / a;
    float r2 = abs(qq) > 1e-20 ? c / qq : -1.0;
    float lo = min(r1, r2), hi = max(r1, r2);
    t = lo > 0.02 ? lo : hi;
    miss = t <= 0.02;
  }
  if (miss || t > uRMax) {
    // snap to the azimuthal tangent point => lands exactly on the horizon
    float rh = sqrt(max(2.0 * EARTH_R * max(abs(c), 0.05) * uEarthCurvature, 1.0));
    rh = min(rh, uRMax);
    if (uEarthCurvature < 0.5) rh = uRMax;
    float horiz = max(length(dir.xz), 1e-5);
    t = rh / horiz;
    return vec2(t, 1.0);
  }
  return vec2(t, 0.0);
}

void placeSurface(vec2 world,vec3 lods,float horizonFade){
  vec2 q=warpCoord(swirlCoords(world,uTime),uTime,uCurrentStrength);
  float foamHint,crest,calm;
  vec3 disp=oceanDisplacementLod(q,lods,foamHint)*uDisplaceScale;
  vec3 mods=oceanModifiers(world,uTime,crest,calm);
  disp*=1.0-calm*.8;
  vWaveY=disp.y*horizonFade;
  vEventY=mods.y*horizonFade;
  disp=(disp+mods)*horizonFade;
  vec3 wp=vec3(world.x+disp.x,uSeaLevel+disp.y,world.y+disp.z);
  wp.y-=earthDrop(world,uCamPos);
  vWorldPos=wp;vFlatPos=world;vDisp=disp;vDist=length(wp-uCamPos);
  vCrest=crest;vCalm=calm;vLods=lods;
  vClipNJ=uViewProjNJ*vec4(wp,1.0);
  vPrevClipNJ=uPrevViewProjNJ*vec4(wp,1.0);
  gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.0);
}

void main(){
#ifdef RADIAL_GRID
  // Game mode: a world-space disc of rings around the lens (buildRadialGrid).
  // The vertex is a fixed polar offset from the camera's xz, so the mesh
  // slides through the wave field as the boat moves and every vertex samples
  // whatever water happens to be there. No ray, no reference plane, no horizon
  // snap and no fade: a crest that stands above the geometric horizon is
  // simply drawn there, with the rings behind it filling in down to the true
  // horizon, which the outer rings (out to uRMax) reach past for any lens
  // below a few hundred metres. The centre is continuous rather than snapped:
  // a radial pattern is not translation-invariant, so snapping would only
  // trade a slow flow for pops every cell, and the mip chosen from the cell
  // size below keeps the field smooth at the scale the vertices move over.
  //
  // Angles are fixed in world space, so yawing the camera moves no vertex.
  // The previous-frame clip position in placeSurface uses this same world
  // point with last frame's matrices, i.e. the velocity is that of a static
  // surface under a moving camera, exactly as the projected grid reports it.
  vec2 world = uCamPos.xz + aPolar.xy * aPolar.z;
  // Never sample finer than the mesh can resolve: the cell is the ring
  // spacing or the arc between neighbouring angles, whichever is larger.
  vec3 texel = uOceanScales / uOceanTexels;
  vec3 lods = log2(max(vec3(aPolar.w) / texel, vec3(1.0)));
  placeSurface(world, lods, 1.0);
#else
  // A regular local grid continues behind and below a lens in a wave trough.
  // The distant projected grid alone cannot cover that view: its near rows
  // can be displaced through the camera, exposing the ends of triangles.
  if(uNearPatch>.5){
    vec2 grid=aGrid*2.0-1.0;
    vec2 world=uPatchOrigin+grid*abs(grid)*96.0;
    float cell=uPatchCell*(2.0*max(abs(grid.x),abs(grid.y))+uPatchCell/192.0);
    vec3 lods=log2(max(vec3(cell)/(uOceanScales/uOceanTexels),vec3(1.0)));
    placeSurface(world,lods,1.0);
    return;
  }
  // A flat margin cannot guarantee coverage. Every vertex is placed on the
  // *undisplaced* sea and then moved by up to a few metres horizontally, and
  // for the bottom row — water eight metres from the lens — a few metres is a
  // large fraction of the frame. The boundary of the mesh then walks inward and
  // tears a wedge out of the corner of the screen. So the outermost ring is
  // thrown far outside the frustum: one ring of vertices, effectively free,
  // whose stretched triangles guarantee the visible area is always covered.
  vec2 cellIdx = aGrid * uGridSize;
  vec2 atMin = step(cellIdx, vec2(0.5));
  vec2 atMax = step(uGridSize - 0.5, cellIdx);
  vec2 ndc = (aGrid * 2.0 - 1.0) * uGridMargin + (atMax - atMin) * uSkirt;
  vec3 dir = rayFor(ndc);
  // Aim the rays at the water actually under the lens, not at mean sea level.
  //
  // A tsunami lifts the whole neighbourhood by tens of metres. Intersect the
  // flat plane instead and the near rows land on points that displacement then
  // throws above the sight line, uncovering the bottom third of the frame; no
  // amount of margin can reach far enough down to cover it, because the
  // geometry that belongs there is metres from the lens.
  //
  // The offset has to be constant across the grid. Re-intersecting per vertex
  // against the sampled height — by fixed point or by Newton — diverges for
  // grazing rays, where a wavy surface offers many intersections and adjacent
  // rays converge on different ones. The mesh comes apart into contour
  // terraces. A constant is continuous by construction.
  float eyeRel = uCamPos.y - (uSeaLevel + uGridPlane);
#ifdef GAME_LITE
  // Submarine mode: the lens is under the sea and the surface is a ceiling.
  // update() then puts the reference plane on the surface itself, so eyeRel
  // is negative. Mirror the projection about that plane — a ray at pitch +p
  // from d metres below meets it at the same xz as a ray at pitch -p from d
  // metres above — and the grid lands on exactly the stretch of ceiling the
  // frame is looking at, instead of every ray missing the plane upward and
  // collapsing onto the horizon ring.
  float mirror = eyeRel < 0.0 ? -1.0 : 1.0;
  dir.y *= mirror;
  eyeRel = abs(eyeRel);
#endif
  float eyeHeight = max(eyeRel, 0.35);

  vec2 hit = seaHit(dir, eyeHeight);
  float t = hit.x;
  float snapped = hit.y;

  // ---------------------------------------------- re-aim at the disasters
  // A flat reference plane is exactly right for a wind sea a few metres tall
  // and useless for a forty metre one. Every ray that points at a distant
  // tsunami either grazes the plane or misses it upward, so all of them are
  // snapped to the horizon ring and the wall is not drawn coarsely — it is not
  // drawn at all. Re-intersecting against the analytic event field puts those
  // rows back onto the face, and the density then takes care of itself: a wall
  // covering six degrees of the frame collects every row inside six degrees.
  //
  // The FFT relief is deliberately excluded. A metre-scale surface offers a
  // grazing ray dozens of intersections, adjacent vertices settle on different
  // ones, and the mesh comes apart into contour terraces.
  float horiz = length(dir.xz);
  // World distance covered by one radian of pitch on whatever surface the
  // vertex ended up on. Zero means "use the flat-plane estimate".
  float eventSpread = 0.0;
  if (horiz > 1e-5) {
    vec2 d2 = dir.xz / horiz;
    vec2 o2 = uCamPos.xz;
    vec2 span = vec2(1e9, -1e9);
    bandSoliton(uSoliton0, uSoliton0b, o2, d2, span);
    bandSoliton(uSoliton1, uSoliton1b, o2, d2, span);
    bandDisc(uRogue.xy, uRogue.z * 2.4, uRogue.w, o2, d2, span);
    bandDisc(uHurricane.xy, uHurricane.z * 3.0, uHurricane.w, o2, d2, span);
    bandDisc(uVortex0.xy, uVortex0.z * 3.0, uVortex0.w, o2, d2, span);
    bandDisc(uVortex1.xy, uVortex1.z * 3.0, uVortex1.w, o2, d2, span);
    bandDisc(uVortex2.xy, uVortex2.z * 3.0, uVortex2.w, o2, d2, span);
    bandDisc(uVortex3.xy, uVortex3.z * 3.0, uVortex3.w, o2, d2, span);
    if(uDeepPulse.z>1.4&&uDeepPulse.z<135.4)bandDisc(uDeepPulse.xy,(uDeepPulse.z-1.4)*22.0+100.0,uDeepPulse.w,o2,d2,span);

    if (span.y > span.x) {
      float lo = max(span.x / horiz, 0.05);
      float hi = min(span.y / horiz, uRMax);
      // A ray that already found flat water cannot be answered by an event
      // behind that water — it is occluded. The slack is for the opposite
      // case, the drawdown ahead of a crest, where the sea the ray wants is
      // *below* the plane and therefore slightly further out.
      if (snapped < 0.5) hi = min(hi, t * 1.06 + 60.0);
      hi = min(hi, lo + 8000.0);

      if (hi > lo) {
        float tHit = eventRayHit(dir, o2, uCamPos.y - uSeaLevel, lo, hi);
        if (tHit > 0.0) {
          t = clamp(tHit, 0.05, uRMax);
          snapped = 0.0;

          // How far apart consecutive rows land on this face. Where the ray
          // grazes the surface it is tens of metres even though the rows are a
          // fraction of a degree apart, and a footprint that still believes
          // the flat-plane spacing point-samples the cascade and serrates the
          // crest into a mountain ridge. Differentiating the intersection
          // itself: dt/dtheta = -t / (dir.y - dE/dt).
          float hs = max(t * 0.02, 0.5);
          float dEdt = (oceanEventHeight(o2 + dir.xz * (t + hs))
                      - oceanEventHeight(o2 + dir.xz * t)) / hs;
          eventSpread = t / max(abs(dir.y - dEdt), 2e-3);
        }
      }
    }
  }

  vec2 world = uCamPos.xz + dir.xz * t;

  // footprint from the neighbouring grid cells (uniform in screen space)
  vec2 ndcDu = (vec2(aGrid.x + 1.0 / uGridSize.x, aGrid.y) * 2.0 - 1.0) * uGridMargin;
  vec2 ndcDv = (vec2(aGrid.x, aGrid.y + 1.0 / uGridSize.y) * 2.0 - 1.0) * uGridMargin;
  vec3 dirU = rayFor(ndcDu);
  vec3 dirV = rayFor(ndcDv);
#ifdef GAME_LITE
  dirU.y *= mirror;
  dirV.y *= mirror;
#endif
  // Scale the neighbours by however far the refinement moved this vertex.
  // Re-solving for each of them costs three times the search; the ratio is
  // accurate wherever the two rays land on the same face, which is the only
  // place the footprint matters.
  float tScale = t / max(hit.x, 1e-3);
  vec2 wu = uCamPos.xz + dirU.xz * (seaHit(dirU, eyeHeight).x * tScale);
  vec2 wv = uCamPos.xz + dirV.xz * (seaHit(dirV, eyeHeight).x * tScale);
  // Never finer than the cell subtends at this range. Rays that missed the
  // reference plane were all snapped to the same tangent ring, so their
  // neighbour footprints differ by nothing and the lookup collapses to the
  // sharpest mip — which is how a wave face four hundred metres out ends up
  // sampled per-texel and rendered as crumpled foil.
  float angU = length(dirU - dir), angV = length(dirV - dir);
  float pixel = max(t * angU, eventSpread * angV);
  float cell = max(max(length(wu - world), length(wv - world)), max(0.015, pixel));

  vec3 texel = uOceanScales / uOceanTexels;
  vec3 lods = log2(max(vec3(cell) / texel, vec3(1.0)));
  placeSurface(world,lods,1.0-snapped*.92);
#endif
}
`,St=`
precision highp float;
precision highp int;
precision highp sampler2D;

uniform vec3 uCamPos;
uniform float uTime;
uniform vec2 uResolution;
uniform vec3 uSunDir;
uniform vec3 uSunColor;
uniform float uSunIntensity;
uniform vec3 uAmbientColor;
uniform sampler2D uTransmittanceLUT;
uniform sampler2D uWeatherMap;
uniform float uWeatherScaleM;
uniform float uCoverage;
uniform float uCloudContrast;
uniform float uCloudDensity;
uniform float uCloudBottom;
uniform vec2 uCloudWind;
uniform float uCloudTime;
uniform sampler2D uEnvMap;
uniform float uEnvMaxLod;
uniform float uEnvWidth;
uniform sampler2D uFoamTex;
uniform sampler2D uRippleTex;
uniform float uRain;
uniform float uWhitecapCoverage;
uniform float uStormFactor;
uniform vec3 uWaterScatter;
uniform vec3 uWaterAbsorb;
uniform float uFoamStrength;
uniform float uCurrentStrength;
uniform vec4 uLightning0;
uniform vec4 uLightning1;
uniform vec3 uLightningColor;
uniform float uAmbientFlash;
uniform float uExposure;
uniform float uUnderwater;
uniform vec4 uSubFog;
uniform vec3 uSubAbsorb;
uniform float uDebugMode;
uniform float uBottomVisible;
uniform float uBioStrength;
uniform float uDiveNight;
uniform float uNearPatch;
uniform float uNearPatchEnabled;
uniform vec2 uPatchOrigin;

${B}
${mt}
${z}
${et}
${V}

in vec3 vWorldPos;
in vec2 vFlatPos;
in vec3 vDisp;
in float vDist;
in float vCrest;
in float vCalm;
in float vWaveY;
in float vEventY;
in vec3 vLods;
in vec4 vClipNJ;
in vec4 vPrevClipNJ;

layout(location = 0) out vec4 oColor;
layout(location = 1) out vec4 oVelocity;

vec4 sampleCascadeGrad(sampler2D tex, vec2 p, float scale, vec2 ddx, vec2 ddy) {
#ifdef GAME_LITE
  // The explicit gradients here are exactly what the hardware derives for the
  // same coordinate, so in uniform control flow texture() is the same lookup
  // through the fast sampler path: on Intel an explicit-gradient sample runs
  // at a fraction of the rate. Measured 0.35 ms across the ten taps.
  return texture(tex, p / scale);
#else
  return textureGrad(tex, p / scale, ddx / scale, ddy / scale);
#endif
}

/**
 * How much of the direct beam survives the cloud deck on its way to this patch
 * of water. Reads the same weather map the deck is built from, at the point
 * where the beam crosses the cloud base, so the shadows are the actual clouds
 * overhead and they drift with them. Without this the sea kept a full midday
 * sun and a hard specular glint underneath a violent storm.
 */
float cloudShadow(vec3 p, vec3 L) {
  if (uCoverage <= 0.001) return 1.0;
  // Grazing sun would throw the sample kilometres away and swim; past this the
  // deck is edge-on and the beam is inside cloud the whole way regardless.
  float up = max(L.y, 0.22);
  vec2 xz = p.xz + L.xz / up * max(uCloudBottom - p.y, 0.0);

  vec2 w = xz + uCloudWind * uCloudTime * 0.6;
  vec4 m = textureLod(uWeatherMap, w / uWeatherScaleM, 0.0);
#ifdef GAME_LITE
  // The detail octave is a sixteen-percent modulation of a field that is
  // smoothstepped straight afterwards; from a boat it is the same shadow with
  // a slightly softer edge. Stand in its mean and save the tap.
  float field = m.r * 0.62 + m.g * 0.22 + 0.08;
#else
  vec4 n = textureLod(uWeatherMap, w / (uWeatherScaleM * 0.27)
                 + vec2(0.37, 0.11) - uCloudWind * uCloudTime * 0.00002, 0.0);
  float field = m.r * 0.62 + m.g * 0.22 + n.g * 0.16;
#endif
  float cov = clamp((field - 0.5) * uCloudContrast + uCoverage, 0.0, 1.0);

  // Thin edges of a cell shadow far less than its core, and a slanted beam
  // takes a longer path through the same deck.
  float od = smoothstep(0.04, 0.62, cov) * uCloudDensity * 4.2 / up;
  return exp(-od);
}

void main(){
#ifndef RADIAL_GRID
  // The radial grid is one closed mesh, so it has no seam to hide and no
  // near patch to clip against; the test is compiled out there.
  if(uNearPatchEnabled>.5){
    float radius=length(vFlatPos-uPatchOrigin);
    // The two meshes overlap by 4 m so their slightly different sampling never
    // opens a hairline gap along the seam (it showed as a dark line in big seas).
    if((uNearPatch>.5&&radius>80.0)||(uNearPatch<.5&&radius<=76.0))discard;
  }
#endif
  vec2 q = swirlCoords(vFlatPos, uTime);
  q = warpCoord(q, uTime, uCurrentStrength);

  vec2 ddx = dFdx(q);
  vec2 ddy = dFdy(q);

  // The two axes of this pixel's footprint on the water, in metres. You look at
  // an ocean almost edge-on, so they differ by orders of magnitude: at the
  // horizon a pixel is centimetres across and kilometres deep. The major axis
  // is what an unfiltered tap would alias on; the minor axis is the detail
  // anisotropic sampling still resolves, and it is the one that decides whether
  // a wavelength is worth shading or belongs in the roughness lobe instead.
  float fpA = length(ddx), fpB = length(ddy);
  float fpMajor = max(fpA, fpB);
  float fpMinor = max(max(min(fpA, fpB), fpMajor / max(uOceanAniso, 1.0)), 1e-5);
  // Roughness answers to the whole pixel, not to the one axis the anisotropic
  // taps sharpen. Charge it for the minor axis alone and the far sea stays
  // nearly mirror-smooth at grazing incidence: every wavelet the filter kept
  // becomes its own specular highlight, and the horizon turns into a field of
  // white speckle. The geometric mean is the isotropic footprint of equal area,
  // so detail stays sharp while the light it reflects is averaged honestly.
  float fpShade = sqrt(fpMinor * fpMajor);

  // ---------------------------------------------------------- surface normal
  vec4 d0 = sampleCascadeGrad(uOceanDeriv0, q, uOceanScales.x, ddx, ddy) * uCascadeGain.x;
  vec4 d1 = sampleCascadeGrad(uOceanDeriv1, q, uOceanScales.y, ddx, ddy) * uCascadeGain.y;
  vec4 d2 = sampleCascadeGrad(uOceanDeriv2, q, uOceanScales.z, ddx, ddy) * uCascadeGain.z;
  vec4 dsum = d0 + d1 + d2;

  vec2 slope = vec2(dsum.x / max(1.0 + dsum.z, 0.05), dsum.y / max(1.0 + dsum.w, 0.05));
  slope *= (1.0 - vCalm * 0.85);
  vec3 N = normalize(vec3(-slope.x, 1.0, -slope.y));

  // Capillary detail on top of the spectrum. This used to fade on raw distance,
  // which threw it away past a few hundred metres however much of the frame the
  // water covered — from any high vantage the sea turned to plastic halfway up
  // the image. It fades on footprint now, and the taps are gradient-filtered so
  // the layer can live all the way to where it genuinely stops resolving
  // instead of being cut early to hide its own aliasing.
  float microFade = 1.0 - smoothstep(0.35, 2.2, fpShade);
#ifdef GAME_LITE
  // Unconditional: from a boat nearly every water pixel is inside the fade,
  // so the branch saved nothing, and outside a branch the taps can use
  // implicit gradients (see sampleCascadeGrad). The fade still applies.
  {
#else
  if (microFade > 0.004) {
#endif
    vec2 wdir = normalize(uWindDir + 1e-5);
    vec2 drift = wdir * uTime;
    // Three taps of the one tile at incommensurate scales, each turned to its
    // own angle. Axis-aligned layers print their lattice across the whole sea
    // now that the detail survives to the horizon — the old pair repeated every
    // ten metres and read as a crosshatch scratched into the water. Rotations
    // mean the repeats never line up, so the eye finds no grid to lock onto.
    mat2 rotA = mat2( 0.8339, 0.5519, -0.5519, 0.8339);
    mat2 rotB = mat2(-0.2225, 0.9749, -0.9749, -0.2225);
    vec2 qA = rotA * q, qB = rotB * q;
#ifdef GAME_LITE
    // Two layers. The finest tile repeats every seven metres and its wavelets
    // are centimetres across: from the deck of a boat at 720p, upscaled and
    // temporally filtered, that layer is sub-pixel a few metres out and what it
    // contributes is already charged to the roughness lobe via microFade.
    vec3 r0 = texture(uRippleTex, q * 0.0131 + drift * 0.0075).xyz * 2.0 - 1.0;
    vec3 r1 = texture(uRippleTex, qA * 0.0474 - drift * 0.019).xyz * 2.0 - 1.0;
    vec2 micro = r0.xz * 0.58 + (r1.xz * rotA) * 0.42;
#else
    vec3 r0 = textureGrad(uRippleTex, q * 0.0131 + drift * 0.0075,
                          ddx * 0.0131, ddy * 0.0131).xyz * 2.0 - 1.0;
    vec3 r1 = textureGrad(uRippleTex, qA * 0.0474 - drift * 0.019,
                          rotA * ddx * 0.0474, rotA * ddy * 0.0474).xyz * 2.0 - 1.0;
    vec3 r2 = textureGrad(uRippleTex, qB * 0.1327 + drift * 0.041,
                          rotB * ddx * 0.1327, rotB * ddy * 0.1327).xyz * 2.0 - 1.0;
    // Each layer's slope lives in its own rotated frame; carry it back with the
    // transpose before adding, or the ripples all lean the same wrong way.
    vec2 micro = r0.xz * 0.46 + (r1.xz * rotA) * 0.33 + (r2.xz * rotB) * 0.21;
#endif
    micro *= microFade * (0.05 + 0.011 * uWindSpeed);
    N = normalize(N + vec3(micro.x, 0.0, micro.y));
  }

  // rain impact ripples
  float rainRip = 0.0;
  if (uRain > 0.01) {
    float f = exp(-vDist * 0.012);
    if (f > 0.004) {
      vec2 cellUv = q * 2.2;
      vec2 ci = floor(cellUv);
      vec2 cf = fract(cellUv) - 0.5;
      float rnd = hash12(ci);
      float phase = fract(uTime * (0.9 + rnd * 0.6) + rnd);
      float rad = phase * 0.48;
      float dd = length(cf);
      float ring = exp(-pow((dd - rad) * 26.0, 2.0)) * (1.0 - phase) * step(rnd, uRain * 0.85);
      vec2 dir = normalize(cf + 1e-5);
      N = normalize(N + vec3(dir.x, 0.0, dir.y) * ring * 1.35 * f);
      rainRip = ring * f;
    }
  }

  vec3 Nflat = N;
  bool underwater = uUnderwater > 0.5;
  vec3 V = normalize(uCamPos - vWorldPos);
  // Seeing the underside of the surface means the eye is inside the water — in
  // the trough of a wave that has closed over it, or behind the face of a
  // tsunami. The mesh is double-sided so the geometry is there, but with the
  // normal pointing away every lighting term collapses and the wall renders as
  // a black hole in the middle of the frame. Flip it and mark the fragment so
  // it can be shaded as a thick, backlit body of water instead.
  bool backLit = dot(N, V) < 0.0;
  if (backLit) N = -N;
  underwater = underwater || backLit;

  // -------------------------------------------------------------- roughness
  // Cox & Munk mean-square slope; only the sub-pixel part becomes roughness.
  float mssTotal = 0.003 + 0.00512 * max(uWindSpeed, 0.5);
  vec3 share = vec3(0.06, 0.30, 0.64);
  vec3 sampledLod = log2(max(vec3(fpShade) * (uOceanTexels / uOceanScales), vec3(1.0)));
  float lost = share.x * clamp(sampledLod.x / 6.0, 0.0, 1.0)
             + share.y * clamp(sampledLod.y / 6.0, 0.0, 1.0)
             + share.z * clamp(sampledLod.z / 6.0, 0.0, 1.0);
  lost = max(lost, 1.0 - microFade * 0.9);
  float mssUnres = mssTotal * lost + 0.0009;
  float alpha = clamp(sqrt(2.0 * mssUnres), 0.012, 0.62);
  float roughness = clamp(sqrt(alpha), 0.02, 0.86);

  // ------------------------------------------------------------------- foam
  vec4 t0 = sampleCascadeGrad(uOceanTurb0, q, uOceanScales.x, ddx, ddy);
  vec4 t1 = sampleCascadeGrad(uOceanTurb1, q, uOceanScales.y, ddx, ddy);
#ifdef GAME_LITE
  // No underwater world in game mode, so the fine slot always holds foam.
  vec4 t2 = sampleCascadeGrad(uOceanTurb2,q,uOceanScales.z,ddx,ddy);
#else
  vec4 t2 = uBottomVisible>.001?t1:sampleCascadeGrad(uOceanTurb2,q,uOceanScales.z,ddx,ddy);
#endif
  // The cascades overlap in space, so take the strongest raft rather than the
  // sum — adding them triple-counts a crest that all three see.
  float rawFoam = max(max(t0.r * 0.75, t1.r), t2.r * 0.45);
  float bubbles = t0.g * 0.35 + t1.g * 0.7 + t2.g * 0.3;
#ifdef GAME_LITE
  // The crest channel is the *instantaneous* breaking criterion (Jacobian fold
  // or Stokes-limit steepness on the lee face, OceanFFT ASSEMBLE_FRAG), before
  // any accumulation. The accumulated foam integrates a rate and in a gale
  // equilibrates near 0.05-0.3, so a whitecap keyed off it alone is either
  // late or, with the gain turned up, a snowfield; the fold marks the crest
  // that is breaking this frame and rawFoam the one that broke a second ago.
  float fold = max(max(t0.b * 0.75, t1.b), t2.b * 0.6);
#endif

  float foamMask = (rawFoam * uFoamStrength + vCrest * 0.8) * (1.0 - vCalm * 0.9);

  // Erode with baked bubble rafts. The lookup is stretched along the wind
  // because Langmuir cells organise surface foam into windrows: long streaks
  // running downwind, tens of metres apart. Sampling isotropic noise instead
  // gives a spatter that reads as wet sand once it covers a whole wave face.
  vec2 wd = normalize(uWindDir + vec2(1e-5, 0.0));
  mat2 windFrame = mat2(wd.x, -wd.y, wd.y, wd.x);
  vec2 qs = windFrame * q;
  vec2 stretch = vec2(0.22, 1.0);   // long downwind, narrow across
  float t = uTime;
  vec2 gx = windFrame * ddx, gy = windFrame * ddy;
#ifdef GAME_LITE
  vec4 fx1 = texture(uFoamTex, qs * 0.145 * stretch - vec2(t * 0.011, t * 0.008));
  vec4 fx2 = texture(uFoamTex, q * 0.62 + vec2(-t * 0.03, t * 0.021));
#else
  vec4 fx1 = textureGrad(uFoamTex, qs * 0.145 * stretch - vec2(t * 0.011, t * 0.008),
                         gx * 0.145 * stretch, gy * 0.145 * stretch);
  vec4 fx2 = textureGrad(uFoamTex, q * 0.62 + vec2(-t * 0.03, t * 0.021), ddx * 0.62, ddy * 0.62);
#endif
  float foamFine = fx2.g * 0.6 + fx1.g * 0.4;
#ifdef GAME_LITE
  // ------------------------------------------------------ froth (game mode)
  // Three kinds of white water, each keyed to the stage of a break the
  // turbulence texture records, instead of one grey smear thresholded from
  // the accumulated coverage.
  //
  // The windrow octave (fx0 in the explorer) is not sampled here; in its place
  // one fine tap stretched six times along the wind. Its tile is 12 m downwind
  // by 2 m across, so every feature in it is a streak, and it costs what the
  // omitted tap did.
  vec4 fx3 = texture(uFoamTex, qs * vec2(0.085, 0.50) - vec2(t * 0.016, t * 0.006));
  float covN = clamp(uWhitecapCoverage / 0.16, 0.0, 1.0);
  float calmK = 1.0 - vCalm * 0.9;

  // 1. Whitecap. The spectrum here travels against uWindDir (positive
  //    exponent in both the time step and the inverse transform), so the face
  //    ahead of a crest -- the one that steepens and spills -- has its height
  //    gradient along the wind, which is also the face the simulation injects
  //    foam on. Weight the cap onto it, with the lip (slope ~ 0) getting a bit
  //    over half so the cap wraps the crest line rather than stopping at it.
  float fdn = dot(slope, wd) / (length(slope) + 0.06);
  // Per-pixel breaking. The derivative taps carry the horizontal displacement
  // gradients (lx, lz), so their sum is the surface convergence -- the trace
  // of the same Jacobian the simulation folds on, at pixel rather than texel
  // resolution and continuous in time where the sim's fold is a duty cycle
  // that covers a few percent of a 23 m/s sea. In that sea convergence above
  // 0.8 marks ~10% of the surface in ragged crest-line streaks, above 1.4 ~1%.
  // The knee slides with Monahan coverage: in a trade wind only the most
  // compressed crest in sight spills (a few scattered caps), in a full gale
  // every crest past the storm knee does; a light breeze breaks nothing.
  float conv = -(dsum.z + dsum.w);
  float spillKnee = mix(1.9, 0.95, smoothstep(0.0, 0.9, covN));
  float spill = smoothstep(spillKnee, spillKnee + 0.6, conv) * smoothstep(0.003, 0.02, covN);
  float capFace = clamp(0.62 + 0.55 * fdn, 0.0, 1.0);
  // Gains are set from the simulation's steady state in a 23 m/s sea: the
  // fold runs 0.25-0.75 in short crest-line streaks, the accumulated foam
  // 0.02-0.10 and the bubble raft 0.02-0.07 (fold duty is a few percent, and
  // both channels integrate a rate), so the accumulated channels are read at
  // roughly ten times the gain of the instantaneous one.
  // A knee on the fold: a texel that is only starting to steepen (fold 0.1-0.2)
  // must not seed a cap through a bright texel of the tile, or the sea fills
  // with confetti between the real breakers.
  float foldS = smoothstep(0.12, 0.60, fold);
  float capSrc = (foldS * 1.3 + spill * 0.85 + rawFoam * 9.0 * uFoamStrength) * capFace * calmK
               + vCrest * 0.9 * calmK;
  // Ragged edges from the raft clusters at two scales: fx1 is the metre-scale
  // rafts stretched along the wind, fx2 the 10-30 cm cells.
  float capTex = fx1.r * 0.55 + fx2.r * 0.45;
  float capCarve = capSrc * (0.40 + capTex * 1.15);
  // Monahan coverage decides how readily a break goes white: near-nothing in
  // a light breeze, every fold in a full gale.
  float capOn = mix(0.60, 0.34, covN);
  float cap = smoothstep(capOn, capOn + 0.20, capCarve);
  // opaque core where the carve is well over the threshold, textured rim outside
  float capCore = smoothstep(capOn + 0.28, capOn + 0.62, capCarve);

  // 2. Wind streaks. Foam the last few breaks left behind (rawFoam, ~2 s) and
  //    the older raft (bubbles, tens of seconds) pulled into lines along the
  //    wind by the stretched tile; as the source decays the threshold breaks
  //    the sheet into thinner and fewer streaks.
  // The bubble channel never drains to zero (exponential decay only), so
  // after the world's start-up transient it carries a diffuse floor of ~0.01
  // everywhere; every reading of it goes through a knee just above that.
  float raft = smoothstep(0.02, 0.065, bubbles);
  float streakSrc = (rawFoam * 7.0 + raft * 0.6) * uFoamStrength * calmK
                  * smoothstep(0.02, 0.30, covN);
  float streakPat = smoothstep(0.50, 0.80, fx3.b * 0.6 + fx3.a * 0.4);
  float streak = smoothstep(0.24, 0.55, streakSrc * 1.4) * streakPat * (0.55 + 0.45 * fx3.r);

  // 3. Bubble rafts in the wake of a break: a low-coverage lace of specks
  //    (the 10-30 cm cluster cells) with dark holes between, on the slow
  //    bubble channel, so it outlives the streaks by tens of seconds. Past a
  //    footprint of a few tens of centimetres the specks cannot resolve and
  //    the lace stands at its mean, a light texture rather than a shimmer.
  float raftMask = raft * uFoamStrength * calmK * smoothstep(0.01, 0.20, covN);
  float lacePat = smoothstep(0.50, 0.72, fx2.r * (0.7 + 0.5 * fx2.g) * (0.8 + 0.4 * fx3.r));
  lacePat = mix(lacePat, 0.28, smoothstep(0.12, 0.60, fpShade));
  float lace = lacePat * raftMask;

  // 4. Aerated water around and under the froth: entrained bubbles turn the
  //    body's few-percent blue reflectance into a brighter, greyer one. Used
  //    in the scattering term below; no taps of its own.
  float aer = clamp(rawFoam * 8.0 + raft * 0.8 + foldS * 0.5 + spill * 0.3, 0.0, 1.0)
            * calmK * smoothstep(0.01, 0.20, covN);

  float foam = max(cap, streak * 0.8);
  float foamThin = max(streak, lace);
#else
  vec4 fx0 = textureGrad(uFoamTex, qs * 0.031 * stretch + vec2(t * 0.004, -t * 0.003),
                         gx * 0.031 * stretch, gy * 0.031 * stretch);
  float foamNoise = fx0.a * 0.5 + fx1.a * 0.42 + fx2.a * 0.22;
  float foamDetail = fx1.r * 0.55 + fx2.r * 0.45;

  // Monahan whitecap coverage sets how easily a raft survives: a light breeze
  // leaves nothing behind, a storm keeps the sea streaked between breakers.
  // The noise multiplies rather than merely modulates, so where the windrow
  // pattern is empty the water stays water no matter how much foam the
  // simulation deposited there.
  float onset = mix(0.62, 0.26, clamp(uWhitecapCoverage / 0.16, 0.0, 1.0));
  float carved = foamMask * (0.10 + foamNoise * 1.55);
  float foam = smoothstep(onset, onset + 0.30, carved);
  foam *= mix(0.35, 1.0, foamDetail);
  float foamThin = smoothstep(onset * 0.55, onset + 0.30, carved);
#endif

  // foam perturbs the normal too
  N = normalize(N + vec3(fx2.r - fx2.b, 0.0, fx2.g - fx2.a) * foam * 0.35 * microFade);

  float NoV = max(dot(N, V), 1e-4);
  vec3 L = normalize(uSunDir);
  float NoL = dot(N, L);

  // --------------------------------------------------------------- lighting
  // The sky, the clouds and the spout all take the sun through the atmospheric
  // transmittance LUT; the sea used to take it raw, so at low elevations the
  // water kept a white midday sun while everything above it went red.
  vec3 tluPos = vec3(0.0, groundRadiusMM + max(uCamPos.y, 0.2) * 1e-6, 0.0);
  vec3 sunTrans = getValFromTLUT(uTransmittanceLUT, tluPos, uSunDir);
  vec3 sun = uSunColor * sunTrans * uSunIntensity * cloudShadow(vWorldPos, L);
  vec3 R = reflect(-V, N);

  // bend reflections that dive below the horizon back up along the surface
  float rUp = R.y;
  if (rUp < 0.0) R = normalize(vec3(R.x, mix(0.02, 0.35, roughness) - rUp * 0.15, R.z));

  // The GGX lobe half-angle is ~alpha radians; an equirect probe covers 2pi
  // across its width, so match the mip to the lobe instead of over-blurring —
  // the bright band just above the horizon is most of the water's reflection.
  float lobeTexels = alpha * 0.5 / (6.2831853 / max(uEnvWidth, 8.0));
  float envLod = clamp(log2(max(lobeTexels, 1.0)), 0.0, uEnvMaxLod);
  vec3 env = textureLod(uEnvMap, dirToEquirect(R), envLod).rgb;
  vec3 skyAmb = skyIrradiance(uEnvMap, uEnvMaxLod);

  float F = fresnelWater(NoV, roughness);

  // sun specular (disc-widened GGX)
  vec3 spec = vec3(0.0);
  if (NoL > 0.0) {
    vec3 H = normalize(L + V);
    float NoH = max(dot(N, H), 0.0);
    float VoH = max(dot(V, H), 1e-4);
    float a = alpha;
    float aP = clamp(a + 0.00465 / 2.0, 0.0, 1.0);
    float norm = (a * a) / (aP * aP);
    float D = ggxD(NoH, aP);
    float Vis = smithGGXCorrelated(NoV, max(NoL, 1e-4), a);
    float Fs = 0.02 + 0.98 * pow(1.0 - VoH, 5.0);
    spec = sun * D * Vis * Fs * NoL * norm;
  }
  spec += env * F * 0.0;   // (env already carries the mirror term below)

  // --------------------------------------------------- subsurface scattering
  // Everything the eye sees that did NOT reflect off the surface comes out of
  // the water body. Open ocean has a volume reflectance of a few percent that
  // peaks in the blue-green, and it is driven by the whole downwelling
  // irradiance, so it tracks the cloud deck through the probe.
  vec3 bodyR = uWaterScatter;

  // Light that entered a wave and left toward the eye: peaks looking into a
  // backlit crest, which is what makes a breaking wave glow. Only the wind-wave
  // relief counts — a crest is thin, which is the whole reason it lights up.
  float heightNorm = clamp(vWaveY * 0.35 + 0.35, 0.0, 1.5);
  // A tsunami face is not a backlit sheet, it is tens of metres of opaque
  // water, so the deeper the body behind the surface the less gets through.
  float thinness = 1.0 / (1.0 + max(vEventY, 0.0) * 0.075);
#ifdef GAME_LITE
  // Same lobes as integer products: four multiplies instead of two pow()s.
  float bl4 = clamp(dot(L, -V), 0.0, 1.0); bl4 *= bl4; bl4 *= bl4;
  float bl3 = 0.5 - 0.5 * dot(L, N); bl3 = bl3 * bl3 * bl3;
  float backlit = heightNorm * thinness * bl4 * bl3;
#else
  float backlit = heightNorm * thinness
                * pow(clamp(dot(L, -V), 0.0, 1.0), 4.0)
                * pow(0.5 - 0.5 * dot(L, N), 3.0);
#endif
  vec3 scatter = bodyR * sun * backlit * 3.4 / (1.0 + max(0.0, -L.y) * 4.0);

  // Downwelling irradiance just under the surface: the direct beam landing on a
  // horizontal plane, plus the diffuse sky. skyIrradiance already returns E/pi,
  // so the beam needs its own 1/pi to sit on the same scale, and what the
  // surface reflects away never enters the volume.
  float sunUp = max(L.y, 0.0);
  vec3 beam = sun * sunUp * (1.0 - fresnelWater(max(sunUp, 1e-3), 0.0)) / PI_S;
  scatter += bodyR * (beam + skyAmb * 0.94);

  // Entrained bubbles keep scattering for a while after the crest has broken.
  scatter += bodyR * bubbles * 0.55 * (skyAmb * 1.6 + sun * 0.10);
#ifdef GAME_LITE
  // Aerated water. A raft of bubbles a few centimetres down scatters the
  // downwelling light back out nearly white, so the body under and around
  // thick foam brightens several-fold and loses most of its colour; that
  // halo is what makes a whitecap read as a volume rather than a decal.
  vec3 milk = (beam * 0.45 + skyAmb) * vec3(0.16, 0.20, 0.23);
  scatter = mix(scatter, milk, aer * 0.5);
#endif

  // Whatever little climbs back out of the deep water below.
  vec3 deep = uWaterAbsorb * skyAmb * 0.8;
  vec3 refracted = scatter + deep;
#ifndef GAME_LITE
  // The reef seen through clear shallows and the nutrient plume over the deep
  // vent belong to the underwater world, which game mode never builds. The
  // plume alone is a 3D value noise per pixel, evaluated everywhere for a tint
  // that only exists within a few hundred metres of the vent.
  if(uBottomVisible>.001){
    vec2 refUV=gl_FragCoord.xy/uResolution+N.xz*0.009/(1.0+vDist*.012);
    refUV=clamp(refUV,vec2(.001),vec2(.999));
    vec4 below=texture(uOceanTurb2,refUV);
    float hasBed=1.0-smoothstep(190.0,320.0,below.a*400.0);
    refracted=mix(refracted,below.rgb,hasBed*.87*uBottomVisible);
  }
  vec2 plumeAt=vWorldPos.xz-uDeepOrigin;
  float bloom=uNutrientBloom*exp(-dot(plumeAt,plumeAt)/100000.0);
  float eddies=.45+.55*vnoise3(vec3(vWorldPos.xz*.025,uTime*.028));
  refracted+=vec3(.008,.044,.021)*bloom*eddies*(beam+skyAmb)*2.2;
#endif

  // ------------------------------------------------------------- combine
  vec3 color = mix(refracted, env, F) + spec;

  if (backLit) {
    // Looking out through the body of the wave. Almost nothing specular
    // survives — past the critical angle the surface is a mirror pointing back
    // into the dark water — but a great deal of light diffuses through the
    // sheet, which is why the inside of a breaking wave glows green.
    float thickness = clamp(0.35 + vWaveY * 0.04, 0.15, 1.0);
    // What reaches the eye through a sheet of water is the light behind it cut
    // down by absorption — not the two or three percent that backscatters.
    // Driving this off the volume reflectance instead makes the inside of every
    // wave a black hole, which is exactly what a tsunami face used to look like.
    vec3 through = (sun * max(L.y, 0.05) * 0.45 + skyAmb * 1.15)
                 * uWaterAbsorb / (1.0 + thickness * 2.0);
    // plus the light that genuinely scattered inside the body, and the bubbles
    // entrained in it, which is what gives a breaking wave its green core —
    // over a metre or two of water. Through the shoulder of a solitary wave the
    // same term is a wall of jade, so it dies with the depth behind the surface.
    through += bodyR * (sun * 2.2 + skyAmb * 1.8) * thinness;
    through += bodyR * bubbles * skyAmb * 1.4;
    color = mix(through, color, 0.18);
  }

#ifdef GAME_LITE
  // Submarine mode, lens under the sea: the surface is a ceiling. Straight up
  // it is Snell's window — the sky refracted through the ripples, bright
  // enough to blow out — and past the critical angle (~48 deg, NoV < 0.66) it
  // is a mirror pointing back into the water, so it fades to the same fog
  // colour the composite blends everything toward. N already faces the lens
  // (backLit flipped it), which is the convention refract() wants. The env
  // probe at a coarse mip carries a softened sun, so the ripples throw
  // dancing glitter without fireflies.
  if (uUnderwater > 0.5) {
    vec3 T = refract(-V, N, 1.333);
    if (dot(T, T) < 0.5) T = normalize(vec3(N.x, 0.2, N.z) + vec3(1e-4, 0.0, 0.0));
    float window = smoothstep(0.58, 0.78, NoV);
    vec3 through = textureLod(uEnvMap, dirToEquirect(T), 2.0).rgb * 0.5;
    vec3 mirrorCol = subFogRadiance(uSubFog, uSubAbsorb, subAmbient(uEnvMap, uEnvMaxLod), uSeaLevel - uCamPos.y, -0.3);
    color = mix(mirrorCol, through, window);
  }
#endif

  // ---------------------------------------------------------------- foam mat
#ifdef GAME_LITE
  if (foam > 0.002 || foamThin > 0.002) {
    // The same Lambert mat the explorer and the boat wake use: bright albedo
    // under sun (wrapped, a raft is not flat) plus sky; nothing here exceeds
    // the full-albedo raft.
    vec3 foamAlbedo = vec3(0.93, 0.96, 0.985);
    float wrapNoL = clamp((dot(N, L) + 0.45) / 1.45, 0.0, 1.0);
    vec3 foamLit = foamAlbedo * (sun * wrapNoL * 0.30 + skyAmb * 0.95);
    // Whitecap: opaque white core, the rim shaded by the raft texture (the
    // clusters self-shadow), a little sun forward-scattered through the rim.
    vec3 capCol = foamLit * mix(mix(0.62, 1.0, foamFine), 1.0, capCore);
    float fwd = clamp(dot(V, -L), 0.0, 1.0); fwd = fwd * fwd * fwd;
    capCol += foamAlbedo * sun * fwd * 0.10 * foamFine * (1.0 - capCore);
    vec3 fspec = vec3(0.0);
    if (NoL > 0.0) {
      vec3 H = normalize(L + V);
      float NoH = max(dot(N, H), 0.0);
      float aF = 0.55;
      fspec = sun * ggxD(NoH, aF) * smithGGXCorrelated(NoV, max(NoL, 1e-4), aF) * 0.04 * NoL;
    }
    color = mix(color, capCol + fspec, cap);
    // Wind streaks: a thin sheet, most of the way to white, over the water.
    color = mix(color, foamLit * 0.90, streak * (1.0 - cap) * 0.85);
    // Bubble lace: translucent specks that lift the water and dull its
    // mirror without painting it.
    color = mix(color, foamLit * 0.82, lace * (1.0 - cap) * (1.0 - streak * 0.5) * 0.62);
  }
#else
  if (foam > 0.002 || foamThin > 0.002) {
    float foamAO = mix(0.62, 1.0, foamFine);
    vec3 foamAlbedo = vec3(0.93, 0.96, 0.985) * foamAO;
    float wrapNoL = clamp((dot(N, L) + 0.45) / 1.45, 0.0, 1.0);
    vec3 foamLit = foamAlbedo * (sun * wrapNoL * 0.30 + skyAmb * 0.95);
    // bubbles scatter the sun through the raft
    foamLit += foamAlbedo * sun * pow(clamp(dot(V, -L), 0.0, 1.0), 3.0) * 0.10 * foamFine;
    vec3 fspec = vec3(0.0);
    if (NoL > 0.0) {
      vec3 H = normalize(L + V);
      float NoH = max(dot(N, H), 0.0);
      float aF = 0.55;
      fspec = sun * ggxD(NoH, aF) * smithGGXCorrelated(NoV, max(NoL, 1e-4), aF) * 0.04 * NoL;
    }
    color = mix(color, foamLit + fspec, foam);
    // The bubble slick trailing a breaker is translucent, not paint: it lifts
    // the water a little and kills the specular, it does not turn it white.
    color = mix(color, mix(color, foamLit, 0.20), foamThin * (1.0 - foam));
  }
#endif

  // Living light is emitted by the disturbed water and foam. Applying it
  // before the foam layer would cover it with unlit foam on a moonless night.
#ifndef GAME_LITE
  float livingCrests=pow(clamp(foam*.8+max(vWaveY,0.0)*.17,0.0,1.0),1.65);
  float livingDetail=.35+pow(foamFine,.7)*1.5;
  color+=vec3(.034,.75,1.17)*bloom*eddies*uBioStrength*uDiveNight*(.018+livingCrests*livingDetail*2.2);
#endif
  color += vec3(rainRip) * sun * 0.02;
  vec3 preLightning = color;

  // ----------------------------------------------------------- lightning
#ifdef GAME_LITE
  // Both strokes idle is the common case; one uniform test skips the lot.
  if (uLightning0.w + uLightning1.w > 0.0001) {
    color += lightningContribution(vWorldPos, N, V, uLightning0, uLightning1, uLightningColor)
           * (0.55 + foam * 1.6);
  }
#else
  color += lightningContribution(vWorldPos, N, V, uLightning0, uLightning1, uLightningColor)
         * (0.55 + foam * 1.6);
#endif
  color += uAmbientFlash * uLightningColor * (0.02 + foam * 0.35 + F * 0.25);

#ifdef MATTE
  {
    // Matte topography view (settings toggle): a grey Lambert surface with no
    // reflections or foam, plus faint 2 m contour bands so wave shapes read.
    float nl = max(dot(N, L), 0.0);
    vec3 grey = vec3(0.62, 0.64, 0.66);
    color = grey * (sun * nl / PI_S + skyAmb * 1.1);
    color *= 0.92 + 0.08 * smoothstep(0.45, 0.55, fract(vWorldPos.y * 0.5));
    #if MATTE == 2
    #ifdef RADIAL_GRID
    // diagnostics: band the rings by the mip their displacement was read at,
    // so the tessellation and its LOD steps can be checked by eye
    color *= mix(vec3(1.0, 0.82, 0.82), vec3(0.82, 1.0, 0.82), fract(vLods.y));
    #else
    if (uNearPatch > 0.5) color *= vec3(1.0, 0.8, 0.8);   // diagnostics: tint the near patch
    #endif
    #endif
  }
#endif
  // ------------------------------------------------------ aerial perspective
  vec2 screenUv = gl_FragCoord.xy / uResolution;
  vec4 ap = sampleAerial(screenUv, vDist);
#ifdef GAME_LITE
  // The per-channel exponents warm the far haze by a few percent. A blend
  // towards the square is within two percent of them over the whole range
  // and costs three multiplies instead of three pow()s.
  float apT = clamp(ap.a, 0.0, 1.0);
  vec3 tr = mix(vec3(apT), vec3(apT * apT), vec3(0.0, 0.06, 0.16));
#else
  vec3 tr = pow(vec3(clamp(ap.a, 0.0, 1.0)), vec3(1.0, 1.06, 1.16));
#endif
  color = color * tr + ap.rgb * uSunIntensity;

#ifndef GAME_LITE
  // Compiled out in game mode: a dead uniform branch still keeps every
  // intermediate it names alive to the end of the shader.
  if (uDebugMode > 0.5) {
    vec3 dbg = vec3(0.0);
    int m = int(uDebugMode + 0.5);
    if (m == 1) dbg = N * 0.5 + 0.5;
    else if (m == 2) dbg = vec3(foam, foamThin, foamMask * 0.3);
    else if (m == 3) dbg = env * 0.05;
    else if (m == 4) dbg = vec3(F);
    else if (m == 5) dbg = abs(vDisp) * 0.1;
    else if (m == 6) dbg = ap.rgb * uSunIntensity * 0.1;
    else if (m == 7) dbg = vec3(t1.r, t1.g, t1.b);
    else if (m == 8) dbg = vec3(roughness);
    else if (m == 9) dbg = refracted * 0.5;
    else if (m == 10) dbg = spec * 0.02;
    else if (m == 11) dbg = vec3(vLods / 8.0);
    else if (m == 12) dbg = vec3(fract(vDist * 0.001), fract(vDist * 0.01), 0.0);
    else if (m == 13) dbg = preLightning / 3.0;
    else if (m == 14) dbg = (color - preLightning * tr) / 3.0;
    else if (m == 15) dbg = vec3(sun) / 3.0;
    else if (m == 16) dbg = color / 3.0;
    else if (m == 17) dbg = lightningContribution(vWorldPos, N, V, uLightning0, uLightning1, uLightningColor) / 3.0;
    else if (m == 18) dbg = vec3(uAmbientFlash, uLightning0.w, uLightning1.w) / 3.0;
    oColor = vec4(dbg * 3.0, 1.0);
    oVelocity = vec4(0.0, 0.0, vDist, 1.0);
    return;
  }
#endif

  oColor = vec4(max(color, vec3(0.0)), 1.0);

  vec2 cur = vClipNJ.xy / max(vClipNJ.w, 1e-6);
  vec2 prv = vPrevClipNJ.xy / max(vPrevClipNJ.w, 1e-6);
  oVelocity = vec4((cur - prv) * 0.5, vDist, foam);
}
`,Ct=class{constructor(e,t,n,i=null,a={}){this.fft=e,this.gridX=0,this.gridY=0,this.rings=0,this.angles=0,this.lite=!1,this.radial=!1,this._gridGeom=null,this._radialGeom=null;let o={uRMax:{value:68e3},uGridSize:{value:new c(1,1)},uGridMargin:{value:1.04},uSkirt:{value:1.1},uGridPlane:{value:0},uEventSteps:{value:16},uEventBisect:{value:8},uCurrentStrength:{value:26},uDisplaceScale:{value:1},uNearPatch:{value:0},uNearPatchEnabled:{value:0},uPatchOrigin:{value:new c},uPatchCell:{value:1},uCascadeGain:{value:new h(1,1,1)},uWaterScatter:{value:new h(.018,.075,.088)},uWaterAbsorb:{value:new h(.004,.021,.036)},uFoamStrength:{value:1},uUnderwater:{value:0},uDebugMode:{value:0},...I};e.bind(o),t.bind(o),o.uSunDir=I.uSunDir,o.uSunColor=I.uSunColor,o.uSunIntensity=I.uSunIntensity,o.uAtmoTurbidity=I.uAtmoTurbidity,o.uAtmoMieG=I.uAtmoMieG,o.uAtmoGroundAlbedo=I.uAtmoGroundAlbedo,o.uInvViewProjNJ=I.uInvViewProjNJ;let s=i;o.uWeatherMap=s?.uWeatherMap??{value:null},o.uWeatherScaleM=s?.uWeatherScaleM??{value:58e3},o.uCoverage=s?.uCoverage??{value:0},o.uCloudContrast=s?.uCloudContrast??{value:1.6},o.uCloudDensity=s?.uCloudDensity??{value:.6},o.uCloudBottom=s?.uCloudBottom??{value:1200},o.uCloudWind=s?.uCloudWind??{value:new c},o.uCloudTime=s?.uCloudTime??{value:0},this.uniforms=o,this.material=new E({name:`OceanSurface`,glslVersion:r,vertexShader:xt,fragmentShader:St,uniforms:o,side:2,transparent:!1,depthWrite:!0,depthTest:!0}),this.mesh=new p(new M,this.material),this.mesh.frustumCulled=!1,this.mesh.renderOrder=0,this.nearMaterial=new E({name:`OceanSurfaceNearLens`,glslVersion:r,vertexShader:xt,fragmentShader:St,uniforms:{...o,uNearPatch:{value:1}},side:2,depthWrite:!0,depthTest:!0}),this.nearMesh=new p(new M,this.nearMaterial),this.nearMesh.frustumCulled=!1,this.nearMesh.visible=!1,this.mesh.add(this.nearMesh),this._tilesFixed=!1,this.mesh.onBeforeRender=e=>{this.lite&&!this._tilesFixed&&this._fixTileSamplers(e)},a.lite&&this.setLite(!0),(a.radial??a.lite)&&this.setRadial(!0),this.setResolution(n.oceanGridX,n.oceanGridY,n.oceanRings,n.oceanAngles)}setRadial(e){if(e=!!e,this.radial!==e){this.radial=e;for(let t of[this.material,this.nearMaterial])e?t.defines.RADIAL_GRID=1:delete t.defines.RADIAL_GRID,t.needsUpdate=!0;e?this.mesh.remove(this.nearMesh):this.mesh.add(this.nearMesh),this.nearMesh.visible=!1,this.uniforms.uNearPatchEnabled.value=0,this._applyGeometry()}}_applyGeometry(){this.radial?(!this._radialGeom&&this.rings&&(this._radialGeom=gt(this.rings,this.angles,this.uniforms.uRMax.value,_t)),this._radialGeom&&(this.mesh.geometry=this._radialGeom),this.triangles=this.rings*this.angles*2):(this._gridGeom&&(this.mesh.geometry=this._gridGeom),this.triangles=this.gridX*this.gridY*2)}setMatte(e){let t=e===!0?1:e|0;if((this.matte|0)!==t){this.matte=t;for(let e of[this.material,this.nearMaterial])t?e.defines.MATTE=t:delete e.defines.MATTE,e.needsUpdate=!0}}setLite(e){if(e=!!e,this.lite!==e){this.lite=e;for(let t of[this.material,this.nearMaterial])e?t.defines.GAME_LITE=1:delete t.defines.GAME_LITE,t.needsUpdate=!0}}_fixTileSamplers(e){let t=e.getContext(),n=e.extensions.get(`EXT_texture_filter_anisotropic`),r=n?Math.min(bt,e.capabilities.getMaxAnisotropy()):1,i=!0;for(let a of[I.uFoamTex.value,I.uRippleTex.value]){let o=a&&e.properties.get(a).__webglTexture;if(!o){i=!1;continue}e.state.bindTexture(t.TEXTURE_2D,o),t.getTexParameter(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER)!==t.LINEAR_MIPMAP_LINEAR&&(t.generateMipmap(t.TEXTURE_2D),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR_MIPMAP_LINEAR),n&&r>1&&t.texParameterf(t.TEXTURE_2D,n.TEXTURE_MAX_ANISOTROPY_EXT,r)),e.state.unbindTexture()}this._tilesFixed=i}setResolution(e,t,n=vt,r=yt){if(e=Math.max(16,e|0),t=Math.max(12,t|0),n=Math.max(24,n|0),r=Math.max(24,r|0),this.gridX!==e||this.gridY!==t){this.gridX=e,this.gridY=t,this._gridGeom?.dispose(),this._gridGeom=ht(e,t),this.uniforms.uGridSize.value.set(e,t);let n=Math.max(96,Math.min(320,Math.round(e*.75)));this.nearMesh.geometry.dispose(),this.nearMesh.geometry=ht(n,n),this.uniforms.uPatchCell.value=192/n}(this.rings!==n||this.angles!==r)&&(this.rings=n,this.angles=r,this._radialGeom?.dispose(),this._radialGeom=null),this._applyGeometry()}update(e,t=0){let n=e.y<t;this.uniforms.uUnderwater.value=+!!n,this.lite&&n&&(this.uniforms.uGridPlane.value=t-I.uSeaLevel.value),!this.radial&&(this.nearMesh.visible=Math.abs(e.y-t)<35,this.uniforms.uNearPatchEnabled.value=+!!this.nearMesh.visible,this.uniforms.uPatchOrigin.value.set(e.x,e.z))}dispose(){this._gridGeom?.dispose(),this._radialGeom?.dispose(),this.material.dispose(),this.nearMesh.geometry.dispose(),this.nearMaterial.dispose()}},wt=`
uniform sampler2D uSkyViewLUT;
uniform sampler2D uTransmittanceLUT;
uniform vec3 uSunDir;
uniform vec3 uMoonDir;
uniform vec3 uSunColor;
uniform float uSunIntensity;
uniform float uStarIntensity;
uniform float uAmbientFlash;
uniform vec3 uLightningColor;
uniform vec4 uLightning0;
uniform vec4 uLightning1;
uniform vec3 uCamPos;

const float SUN_ANGULAR_RADIUS = 0.00465;

vec3 sunDisc(vec3 dir, vec3 sunDir, vec3 transmittance) {
  float cosT = dot(dir, sunDir);
  float ang = acos(clamp(cosT, -1.0, 1.0));
  if (ang > SUN_ANGULAR_RADIUS * 1.6) return vec3(0.0);
  float r = clamp(ang / SUN_ANGULAR_RADIUS, 0.0, 1.0);
  // Limb darkening (Hestroffer & Magnan coefficients)
  float mu = sqrt(max(1.0 - r * r, 0.0));
  vec3 u = vec3(1.0);
  vec3 a = vec3(0.397, 0.503, 0.652);
  vec3 factor = 1.0 - u * (1.0 - pow(vec3(mu), a));
  float edge = 1.0 - smoothstep(1.0, 1.35, ang / SUN_ANGULAR_RADIUS);
  return transmittance * factor * edge * 18000.0;
}

vec3 starField(vec3 dir, float intensity) {
  if (intensity < 0.001) return vec3(0.0);
  vec3 col = vec3(0.0);
  for (int oct = 0; oct < 2; oct++) {
    float scale = (oct == 0) ? 340.0 : 780.0;
    vec3 p = dir * scale;
    vec3 i = floor(p);
    vec3 f = fract(p) - 0.5;
    vec3 h = hash33(i);
    if (h.x > (oct == 0 ? 0.982 : 0.9955)) {
      vec3 off = (hash33(i + 7.31) - 0.5) * 0.7;
      float d = length(f - off);
      float mag = pow(h.y, 3.0);
      float twinkle = 0.75 + 0.25 * sin(h.z * 90.0 + uTimeStars * (1.2 + h.z * 2.5));
      float s = exp(-d * d * 900.0) * mag * twinkle;
      vec3 tint = mix(vec3(0.68, 0.78, 1.0), vec3(1.0, 0.82, 0.62), h.z);
      col += tint * s;
    }
  }
  // milky way band
  float band = exp(-pow(dot(normalize(dir), normalize(vec3(0.42, 0.28, -0.86))) * 2.6, 2.0));
  float mw = fbm2Tiled(dirToEquirect(dir) * 26.0, 26.0, 5);
  col += vec3(0.55, 0.62, 0.86) * band * mw * 0.055;
  return col * intensity * 8.0;
}
`,Tt=`
vec3 renderSky(vec3 dir, vec3 camPos) {
  vec3 viewPos = vec3(0.0, groundRadiusMM + max(camPos.y, 0.2) * 1e-6, 0.0);
  vec3 lum = getValFromSkyLUT(uSkyViewLUT, viewPos, dir, uSunDir);

  vec3 tr = getValFromTLUT(uTransmittanceLUT, viewPos, dir);
  if (dir.y > -0.02) {
    lum += sunDisc(dir, uSunDir, tr) * 0.00025;
  }

  // night sky
  float night = clamp(1.0 - (uSunDir.y + 0.12) * 6.0, 0.0, 1.0);
  lum += starField(dir, uStarIntensity * night) * 0.07;
  float moonAngle=acos(clamp(dot(dir,uMoonDir),-1.0,1.0));
  float moon=1.0-smoothstep(.0045,.0054,moonAngle);
  float halo=exp(-moonAngle*moonAngle/0.012);
  lum+=vec3(.23,.27,.32)*moon*night;
  lum+=vec3(.003,.007,.018)*night*(.4+max(dir.y,0.0)*.6+halo*1.2);

  return lum;
}
`,Et=`
precision highp float;
in vec3 position;
in vec2 uv;
out vec2 vUv;
void main(){ vUv = uv; gl_Position = vec4(position.xy, 1.0, 1.0); }
`,Dt=`
precision highp float;
precision highp int;
precision highp sampler2D;

uniform mat4 uInvViewProj;
uniform mat4 uPrevViewProjNJ;
uniform mat4 uViewProjNJ;
uniform vec2 uResolution;
uniform sampler2D uCloudTex;
uniform float uCloudEnabled;
uniform float uTimeStars;
uniform float uFogDensity;
// Surface-only mode (the boat game): with no submerged view to composite,
// rays that slip between wave rows would show the atmosphere's black ground.
// Stand in a mirrored, water-tinted sky instead, as the env probe does.
uniform float uSeaFill;
uniform vec3 uSeaFillTint;
// Submarine mode (game): the lens is under the sea, so any ray that misses the
// surface mesh is looking through water. Paint it the water colour so auto
// exposure meters the dive and not a sky nobody can see.
uniform float uSubmerged;
uniform vec4 uSubFog;
uniform vec3 uSubAbsorb;
uniform float uSeaLevel;
uniform sampler2D uEnvMap;
uniform float uEnvMaxLod;

${B}
${V}
${z}
${wt}
${Tt}

in vec2 vUv;
layout(location = 0) out vec4 oColor;
layout(location = 1) out vec4 oVelocity;

void main(){
  vec2 ndc = vUv * 2.0 - 1.0;
  vec4 p0 = uInvViewProj * vec4(ndc, -1.0, 1.0); p0 /= p0.w;
  vec4 p1 = uInvViewProj * vec4(ndc,  1.0, 1.0); p1 /= p1.w;
  vec3 dir = normalize(p1.xyz - p0.xyz);

  vec3 sky;
  if (uSubmerged > 0.5) {
    sky = subFogRadiance(uSubFog, uSubAbsorb, subAmbient(uEnvMap, uEnvMaxLod), uSeaLevel - uCamPos.y, dir.y);
  } else {
    // The LUTs store radiance per unit solar irradiance, so the sun's strength is
    // applied here. The cloud layer already carries it — folding it in before the
    // composite instead of after is the difference between a lit deck and one
    // that is a hundred times too bright.
    sky = renderSky(dir, uCamPos) * uSunIntensity;

    if (uCloudEnabled > 0.5) {
      vec4 cl = texture(uCloudTex, vUv);
      sky = sky * cl.a + cl.rgb;
    }

    sky += uAmbientFlash * uLightningColor * 0.012 * max(0.0, 1.0 - abs(dir.y));

    if (uSeaFill > 0.5 && dir.y < 0.0) {
      float below = smoothstep(0.0, -0.03, dir.y);
      vec3 lookDir = normalize(vec3(dir.x, abs(dir.y) * 0.35 + 0.02, dir.z));
      vec3 mirrored = renderSky(lookDir, uCamPos) * uSunIntensity;
      sky = mix(sky, mirrored * uSeaFillTint, below);
    }
  }

  oColor = vec4(sky, 1.0);

  vec3 farPt = uCamPos + dir * 40000.0;
  vec4 cur = uViewProjNJ * vec4(farPt, 1.0);
  vec4 prv = uPrevViewProjNJ * vec4(farPt, 1.0);
  // z is the linear view distance the depth-of-field and fog passes read; the
  // sky is at infinity, and leaving it at zero makes the CoC solver treat the
  // whole dome as if it were pressed against the lens.
  oVelocity = vec4((cur.xy / cur.w - prv.xy / prv.w) * 0.5, 40000.0, 1.0);
}
`,Ot=`
precision highp float;
precision highp int;
precision highp sampler2D;

uniform sampler2D uCloudEnvTex;
uniform float uCloudEnabled;
uniform float uTimeStars;

${B}
${V}
${z}
${wt}
${Tt}

in vec2 vUv;
layout(location = 0) out vec4 oColor;

void main(){
  vec3 dir = equirectToDir(vUv);

  // Below the horizon the probe stands in for the sea itself. Leaving it black
  // would drain every rough reflection, so mirror the sky and tint it with the
  // water's own colour — that is very close to what a wave actually sees.
  float below = smoothstep(0.0, -0.22, dir.y);
  vec3 lookDir = mix(dir, vec3(dir.x, abs(dir.y) * 0.35 + 0.02, dir.z), below);

  vec3 sky = renderSky(normalize(lookDir), uCamPos) * uSunIntensity;
  if (uCloudEnabled > 0.5) {
    vec4 cl = texture(uCloudEnvTex, vUv);
    sky = sky * cl.a + cl.rgb;
  }
  sky += uAmbientFlash * uLightningColor * 0.012;
  sky = mix(sky, sky * vec3(0.16, 0.30, 0.38), below);
  oColor = vec4(sky, 1.0);
}
`,kt=class{constructor(e,t){this.renderer=e,this.atmosphere=t,this.starIntensity=1;let n={uSkyViewLUT:{value:t.skyViewRT.texture},uTransmittanceLUT:{value:t.transmittanceRT.texture},uSunDir:I.uSunDir,uMoonDir:I.uMoonDir,uSunColor:I.uSunColor,uSunIntensity:I.uSunIntensity,uCamPos:I.uCamPos,uStarIntensity:{value:1},uAmbientFlash:I.uAmbientFlash,uLightningColor:I.uLightningColor,uLightning0:I.uLightning0,uLightning1:I.uLightning1,uAtmoTurbidity:I.uAtmoTurbidity,uAtmoMieG:I.uAtmoMieG,uAtmoGroundAlbedo:I.uAtmoGroundAlbedo,uTimeStars:{value:0},uCloudEnabled:{value:0}};this.shared=n;let i=new M;i.setAttribute(`position`,new w(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3)),i.setAttribute(`uv`,new w(new Float32Array([0,0,2,0,0,2]),2)),i.boundingSphere=new d(new h,4),this.bgMaterial=new E({name:`SkyBackground`,glslVersion:r,vertexShader:Et,fragmentShader:Dt,uniforms:{...n,uInvViewProj:I.uInvViewProj,uViewProjNJ:I.uViewProjNJ,uPrevViewProjNJ:I.uPrevViewProjNJ,uResolution:I.uResolution,uFogDensity:I.uFogDensity,uCloudTex:{value:null},uSeaFill:{value:0},uSeaFillTint:{value:new h(.16,.3,.38)},uSubmerged:I.uSubmerged,uSubFog:I.uSubFog,uSubAbsorb:I.uSubAbsorb,uSeaLevel:I.uSeaLevel,uEnvMap:I.uEnvMap,uEnvMaxLod:I.uEnvMaxLod},depthTest:!0,depthWrite:!1}),this.mesh=new p(i,this.bgMaterial),this.mesh.frustumCulled=!1,this.mesh.renderOrder=1e3,this.envRT=R(256,128,{type:u,name:`envProbe`,wrap:P,minFilter:y,mipmaps:!0}),this.envRT.texture.wrapS=P,this.envRT.texture.wrapT=ee,this.envPass=new L(Ot,{...n,uCloudEnvTex:{value:null}},{name:`envProbe`}),I.uEnvMap.value=this.envRT.texture,I.uEnvMaxLod.value=Math.log2(256),I.uEnvWidth.value=256}setCloudTextures(e,t){this.bgMaterial.uniforms.uCloudTex.value=e,this.envPass.uniforms.uCloudEnvTex.value=t;let n=+!!e;this.bgMaterial.uniforms.uCloudEnabled.value=n,this.envPass.uniforms.uCloudEnabled.value=n}update(e){this.shared.uTimeStars.value=e,this.bgMaterial.uniforms.uTimeStars.value=e,this.envPass.uniforms.uTimeStars.value=e,this.bgMaterial.uniforms.uStarIntensity.value=this.starIntensity,this.envPass.uniforms.uStarIntensity.value=this.starIntensity}renderEnv(){this.envPass.render(this.renderer,this.envRT)}},At=[[0,0],[-1,-1],[1,-1],[-1,1],[1,1]],jt=new h,H=new h,Mt=[-.05,.1,.3],Nt=[.06,2,1.25,1];function Pt(e,t,n){let r=(t,n,r,i)=>r+(e-t)*(i-r)/Math.max(n-t,1e-6);return e<t.x?r(0,t.x,0,n.x):e<t.y?r(t.x,t.y,n.x,n.y):e<t.z?r(t.y,t.z,n.y,n.z):r(t.z,1,n.z,1)}var Ft=`
uniform sampler3D uCloudShape;
uniform sampler3D uCloudDetail;
uniform sampler2D uCurlTex;
uniform sampler2D uWeatherMap;
uniform float uWeatherScaleM;   // metres per weather-map repeat
uniform vec4 uShapeLo;
uniform vec4 uShapeHi;
uniform vec4 uDetailLo;
uniform vec4 uDetailHi;

uniform float uCoverage;
uniform float uCloudDensity;
uniform float uCloudBottom;
uniform float uCloudTop;
uniform float uAnvil;
uniform float uStorm;
uniform vec2  uCloudWind;
uniform float uCloudTime;
uniform float uCloudScaleM;    // metres per shape-texture repeat
uniform float uCloudAspect;    // vertical squash: how many cells fit in the deck
uniform float uCloudContrast;  // how hard the weather map breaks the deck up
uniform float uSunIntensity;
uniform vec3  uSunDir;
uniform float uAmbientFlash;

// Skylight reaching the deck, in the same units as everything else in the
// frame. Written once per fragment from the sky LUT rather than carried as a
// uniform, because an ad-hoc ambient constant is impossible to keep in step
// with the sun's intensity and leaves storm cloud undersides pure black.
vec3 gAmbTop = vec3(0.0);
vec3 gAmbBottom = vec3(0.0);
uniform vec3  uLightningColor;
uniform vec4  uLightning0;
uniform vec4  uLightning1;

const float PLANET_R = 6360000.0;

float remap(float v, float a, float b, float c, float d) {
  return c + (v - a) * (d - c) / max(b - a, 1e-5);
}

// normalise a baked channel onto its measured 2..98 percentile range
vec4 shapeTex(vec3 uvw) {
  return clamp((textureLod(uCloudShape, uvw, 0.0) - uShapeLo) / (uShapeHi - uShapeLo), 0.0, 1.0);
}
vec4 detailTex(vec3 uvw) {
  return clamp((textureLod(uCloudDetail, uvw, 0.0) - uDetailLo) / (uDetailHi - uDetailLo), 0.0, 1.0);
}

/**
 * Vertical density profile. The type parameter runs 0 = flat stratus slab,
 * 0.5 = fair weather cumulus, 1 = full cumulonimbus tower with an anvil.
 */
float heightProfile(float h, float type) {
  // Blend where the profile rises and falls, not two already-evaluated curves.
  // Averaging a low stratus slab against a taller cumulus gives a curve that
  // never reaches 1 — above h=0.38 the old blend capped at 0.6, and since the
  // coverage threshold sits near 0.9 that made cloud *impossible* up there. The
  // deck collapsed into flat-lidded slabs all topping out at one altitude,
  // because the only thing still clearing the threshold was the narrow band
  // where both curves happened to overlap.
  float t = clamp(type * 2.0, 0.0, 1.0);
  float rise = mix(0.05, 0.13, t);       // stratus base is crisper than cumulus
  float fallFrom = mix(0.16, 0.48, t);   // where the shoulders start eroding
  float fallTo = mix(0.38, 0.95, t);     // and where nothing is left
  float lo = smoothstep(0.0, rise, h) * (1.0 - smoothstep(fallFrom, fallTo, h));

  // column that punches the whole deck and flares into an anvil
  float tower = smoothstep(0.0, 0.04, h) * (1.0 - smoothstep(0.88, 1.0, h));
  float anvil = smoothstep(0.58, 0.74, h) * (1.0 - smoothstep(0.90, 1.0, h));
  float cb = max(tower * 0.9, anvil);

  return mix(lo, cb, clamp(type * 2.0 - 1.0, 0.0, 1.0));
}

/**
 * Large-scale organisation. A real sky is never statistically uniform: cells
 * come in clusters and bands tens of kilometres across with clear lanes
 * between them, and that structure is most of what the eye uses to judge
 * whether a cloudscape is real. Returns (coverage, type, base lift).
 */
vec3 weatherAt(vec2 xz) {
  // The map drifts as a whole and the cells inside it drift again, so a system
  // evolves as it crosses the sky instead of sliding past rigidly.
  // Explicit level, always. Screen-space derivatives inside a raymarch loop are
  // meaningless — neighbouring fragments are at different steps, or have exited
  // entirely — and letting the hardware pick a mip from them tears the deck
  // along hard seams wherever the chosen level happens to change.
  vec2 w = xz + uCloudWind * uCloudTime * 0.6;
  vec4 m = textureLod(uWeatherMap, w / uWeatherScaleM, 0.0);
  vec4 n = textureLod(uWeatherMap, w / (uWeatherScaleM * 0.27)
                 + vec2(0.37, 0.11) - uCloudWind * uCloudTime * 0.00002, 0.0);

  float field = m.r * 0.62 + m.g * 0.22 + n.g * 0.16;
  // Contrast pivots about the requested coverage: uCoverage says how much sky
  // is cloud, the field says where. Narrowing that spread near the ends is
  // tempting but wrong — it starves exactly the light-coverage case, where each
  // surviving cell is already only a few shape voxels across and turns to
  // cubes. Instead only the zero itself is gated, because the pivot alone lets
  // an above-average field manufacture cloud out of a request for none, and
  // "clear sky" has to actually clear.
  float cover = clamp((field - 0.5) * uCloudContrast + uCoverage, 0.0, 1.0)
              * smoothstep(0.0, 0.05, uCoverage);
  // Cloud type: 0 is a flat stratus slab, 0.5 a fair-weather cumulus, 1 a
  // cumulonimbus tower. Fair weather is made of cumulus, so the floor sits
  // there and the storm control lifts the deepest cells into towers. Running
  // the whole range off uAnvil meant a clear day was drawn as a field of
  // stratus pancakes — the right density in entirely the wrong shape.
  float type = clamp(0.30 + 0.20 * m.b + uAnvil * (0.34 + 0.55 * m.b + 0.6 * m.a), 0.0, 1.0);
  // How far this column's whole profile rides above or below the nominal deck.
  // Without it the base is a geometric plane at a constant altitude, and once
  // coverage is high enough to close the gaps an observer underneath sees a
  // featureless grey ceiling — which is why an overcast storm can end up
  // reading as flat haze while the same cloud model looks fine at a distance.
  float lift = (n.r * 0.6 + m.g * 0.4 - 0.5) * 0.34;
  return vec3(cover, type, lift);
}

// diagnostics: last raw shape value / post-threshold base, read by the probe
float gShapeR = 0.0;
float gBase = 0.0;
// march internals, written unconditionally and only read when uCloudDebug asks
float gT0 = 0.0, gT1 = 0.0, gIters = 0.0, gSpent = 0.0, gCov = 0.0;

/**
 * @param detail how much erosion to apply, 0..2. Continuous on purpose: a hard
 *   LOD switch changes the density, not just its frequency content, and since
 *   the switch happens at a fixed distance it stamps a sharp arc across the sky
 *   wherever the deck crosses it.
 */
float cloudDensity(vec3 p, float h, float detail) {
  // Higher layers outrun the base: the shear is what tilts a tower downwind
  // and smears its anvil, and it costs nothing.
  vec3 q = p;
  q.xz += uCloudWind * uCloudTime * (0.6 + h * 1.5);

  vec3 wm = weatherAt(q.xz);
  float type = wm.y;
  // Anvils spread aloft, so the top of a mature cell covers far more sky — but
  // only a mature cell does. Keyed on plain cumulus this lays a translucent
  // sheet across the entire top of the deck and the sky hazes over.
  float anvilness = smoothstep(0.62, 1.0, type);
  float cov = mix(wm.x, min(wm.x * 1.8 + 0.24, 1.0), smoothstep(0.55, 0.88, h) * anvilness);
  gCov = max(gCov, cov);
  if (cov <= 0.01) return 0.0;

  // Ride the whole profile up or down with the system. heightProfile is zero
  // outside the unit interval, so this carves a ragged base and top rather than
  // merely fading the slab.
  float hs = h - wm.z;
  if (hs <= 0.0 || hs >= 1.0) return 0.0;

  vec3 uvw = q / uCloudScaleM;
  uvw.y *= uCloudAspect;
  // Scattered cloud slices the top few percent of the shape field, and the
  // maxima of a trilinearly interpolated 128^3 volume are its own voxel corners
  // — so at low coverage the sky came out as a field of axis-aligned bricks. A
  // domain warp finer than that lattice moves the isosurface off it without
  // touching the value distribution, so coverage still means what it says.
  vec3 warp = (detailTex(uvw * 11.0).rgb - 0.5) * 0.011;
  vec4 shape = shapeTex(uvw + warp);

  float fbmLow = shape.g * 0.625 + shape.b * 0.25 + shape.a * 0.125;
  // Schneider's dilation: widen the perlin-worley field by its own fbm so the
  // billows stay connected instead of breaking into popcorn
  float base = remap(shape.r, fbmLow * 0.92 - 1.0, 1.0, 0.0, 1.0);
  base *= heightProfile(hs, type);
  gShapeR = max(gShapeR, shape.r);
  gBase = max(gBase, base);

  // Coverage sweeps a threshold across the base distribution. The dilation
  // above lifts the mean of base well past 0.5, so the sweep still has to start
  // near 1.0 for zero coverage to mean a genuinely empty sky. What it must not
  // do is spend the low end of its travel up in the tail: sliced above ~0.85 a
  // cell is only three or four shape-texture voxels across, and a trilinear
  // blob that small is a rounded box that no amount of erosion can rescue. The
  // gamma keeps both endpoints exact and gets off the tail quickly, so light
  // coverage means a few real cumulus rather than a field of bricks.
  float d = remap(base, mix(0.99, 0.20, pow(cov, 0.67)), 1.0, 0.0, 1.0);
  if (d <= 0.0) return 0.0;

  // A cloud is not a soft blob: liquid water content ramps up fast just inside
  // the boundary. The smoothstep puts that hard edge back, which is most of
  // what separates "convincing cumulus" from "grey smudge".
  d = d * d * (3.0 - 2.0 * d);

  float w1 = clamp(detail, 0.0, 1.0);
  if (w1 > 0.001) {
    // Curl-distorted erosion: wispy tendrils at the base where the updraught
    // shears, cauliflower billows at the top where it punches through.
    vec2 curl = textureLod(uCurlTex, uvw.xz * 3.1, 0.0).rg * 2.0 - 1.0;
    vec3 dp = q / (uCloudScaleM * 0.2);
    dp.xz += curl * (1.0 - h) * 3.5;
    vec3 det = detailTex(dp).rgb;
    float detFbm = det.r * 0.625 + det.g * 0.25 + det.b * 0.125;
    float mod3 = mix(1.0 - detFbm, detFbm, clamp(h * 4.0, 0.0, 1.0));
    // Erosion bites hardest at the silhouette and barely at all in the core,
    // which is what turns a smooth blob into billows. It used to be capped low
    // so the boundary could not flicker between amortisation phases — but the
    // cure for that belongs in the resolve, and paying for it here meant never
    // carving a shape in the first place.
    float bite = mix(0.78, 0.14, smoothstep(0.20, 0.78, d));
    d = mix(d, remap(d, mod3 * bite, 1.0, 0.0, 1.0), w1);
    if (d <= 0.0) return 0.0;

    float w2 = clamp(detail - 1.0, 0.0, 1.0);
    if (w2 > 0.001) {
      // The octave that actually reads as cauliflower: tens of metres across,
      // on the lit shoulders. Warped by the curl again at a different rate so
      // it never sits in register with the octave above it.
      vec3 fp = dp * 3.1;
      fp.xz += curl * 0.9;
      vec3 fine = detailTex(fp).rgb;
      float f = fine.r * 0.62 + fine.g * 0.26 + fine.b * 0.12;
      float fbite = mix(0.46, 0.08, smoothstep(0.25, 0.85, d));
      d = mix(d, remap(d, f * fbite, 1.0, 0.0, 1.0), w2);
      if (d <= 0.0) return 0.0;
    }
  }

  return clamp(d, 0.0, 1.0) * uCloudDensity;
}

/** Intersect a ray with a sphere of radius r centred at the planet core. */
vec2 shellIntersect(vec3 ro, vec3 rd, float r) {
  float b = dot(ro, rd);
  float c = dot(ro, ro) - r * r;
  float disc = b * b - c;
  if (disc < 0.0) return vec2(-1.0);
  float s = sqrt(disc);
  return vec2(-b - s, -b + s);
}

/**
 * Folds atmospheric extinction between the eye and the cloud into the layer,
 * so distant cells wash out into the horizon haze exactly like the real thing.
 * Returns the premultiplied layer colour for "sky * a + rgb" compositing.
 */
vec3 applyAerial(vec3 scatter, float transmittance, float dist, vec3 hazeColor) {
  if (dist <= 0.0) return scatter;
  // sea-level extinction, thinned a little for the altitude of the deck
  vec3 beta = (vec3(5.802e-6, 13.558e-6, 33.1e-6)
             + vec3(3.996e-6) * uAtmoTurbidity) * 0.72;
  vec3 Ta = exp(-beta * dist);
  return scatter * Ta + hazeColor * (1.0 - Ta) * (1.0 - transmittance);
}

vec3 lightningGlow(vec3 p) {
  vec3 sum = vec3(0.0);
  for (int i = 0; i < 2; i++) {
    vec4 l = (i == 0) ? uLightning0 : uLightning1;
    if (l.w <= 0.0001) continue;
    float d2 = dot(l.xyz - p, l.xyz - p);
    sum += uLightningColor * l.w * 6.0e6 / max(d2, 4.0e4);
  }
  return sum;
}
`,It=`
uniform vec4 uRowV;   // screen-v knots of the row map (interior, ascending)
uniform vec4 uRowS;   // matching knots in low-buffer row space

float segMap(float x, float a0, float a1, float b0, float b1) {
  return b0 + (x - a0) * (b1 - b0) / max(a1 - a0, 1e-6);
}
float pwlMap(float x, vec4 A, vec4 B) {
  if (x < A.x) return segMap(x, 0.0, A.x, 0.0, B.x);
  if (x < A.y) return segMap(x, A.x, A.y, B.x, B.y);
  if (x < A.z) return segMap(x, A.y, A.z, B.y, B.z);
  return segMap(x, A.z, 1.0, B.z, 1.0);
}
float rowToScreen(float s) { return pwlMap(s, uRowS, uRowV); }
float screenToRow(float v) { return pwlMap(v, uRowV, uRowS); }

// Catmull-Rom over the nine nearest texels of one mip level, gathered as four
// bilinear taps. Straight bilinear magnification turns a half-resolution
// cumulus into a lattice of diamonds; the cubic keeps an edge an edge.
vec4 bicubicLod(sampler2D tex, vec2 uv, vec2 res, float lod) {
  vec2 inv = 1.0 / res;
  vec2 pos = uv * res - 0.5;
  vec2 base = floor(pos);
  vec2 f = pos - base;
  vec2 f2 = f * f, f3 = f2 * f;
  vec2 w0 = f2 - 0.5 * (f3 + f);
  vec2 w1 = 1.5 * f3 - 2.5 * f2 + 1.0;
  vec2 w3 = 0.5 * (f3 - f2);
  vec2 w2 = 1.0 - w0 - w1 - w3;
  vec2 s0 = w0 + w1, s1 = w2 + w3;
  vec2 t0 = (base - 0.5 + w1 / s0) * inv;
  vec2 t1 = (base + 1.5 + w3 / s1) * inv;
  return textureLod(tex, vec2(t0.x, t0.y), lod) * (s0.x * s0.y)
       + textureLod(tex, vec2(t1.x, t0.y), lod) * (s1.x * s0.y)
       + textureLod(tex, vec2(t0.x, t1.y), lod) * (s0.x * s1.y)
       + textureLod(tex, vec2(t1.x, t1.y), lod) * (s1.x * s1.y);
}
`,Lt=`
uniform int uSteps;
uniform int uLightSteps;
uniform sampler2D uSkyAmbLUT;
// Ranges over which the two erosion octaves fade out, in metres along the ray.
uniform vec3 uDetailFade;

/**
 * Skylight arriving at the deck, split into what reaches the tops and what
 * crawls in under the base. Both come straight out of the sky LUT so they
 * track sunset, overcast and night without any hand-tuned constants.
 */
void skyAmbient(vec3 viewPos, vec3 rd) {
  vec3 up = getValFromSkyLUT(uSkyAmbLUT, viewPos, vec3(0.0, 1.0, 0.0), uSunDir);
  // Under a deck the only light comes in sideways from the bright ring at the
  // horizon, then bounces once off the water on its way up.
  vec3 side = getValFromSkyLUT(uSkyAmbLUT, viewPos,
                normalize(vec3(rd.x, 0.07, rd.z)), uSunDir);
  // Skylight is blue and comes from everywhere, so it is also the term that
  // flattens a cloud. Too much of it and a sunlit cumulus reads as a pale blue
  // smudge with no lit side and no shaded side — which is not a lighting bug
  // you can tonemap your way out of, it is the shape disappearing.
  gAmbTop = up * uSunIntensity * 1.45;
  // Still generous. A deck kilometres thick is optically opaque, so a strictly
  // single-scattering base integrates to black and the overcast stops reading
  // as weather and starts reading as night. The light is really there: it
  // arrives sideways from the bright ring under the deck edge and is piped
  // through the cloud by high-order scattering the light march truncates.
  gAmbBottom = (side * 0.50 + up * 0.15) * uSunIntensity * vec3(0.80, 0.88, 1.0);
  // The sun LUT reaches zero at night; the visible moon and sky still light
  // cloud. Keep that weak fill so a night deck retains shape against the stars.
  float night=1.0-smoothstep(-.10,.06,uSunDir.y);
  gAmbTop+=vec3(.006,.012,.024)*night;
  gAmbBottom+=vec3(.002,.004,.009)*night;
}

// Extinction per unit density per metre. Real cumulus sit around 0.05/m, which
// makes a 500 m cell optically thick enough to hide the sun completely; we run
// a little under that because the raymarch cannot afford steps short enough to
// resolve the ~20 m skin where all the visible shading actually happens.
const float SIGMA = 0.022;

/**
 * Energy-conserving multiple-scattering approximation (Wrenninge octaves).
 * Light taps grow exponentially so a handful of samples still cover the deck.
 */
vec3 sampleLight(vec3 p, float mu, vec3 sunColor, float selfDensity, float jitter, int steps) {
  vec3 ld = uSunDir;
  float thickness = uCloudTop - uCloudBottom;
  float stepLen = thickness * 0.045;
  float depth = 0.0;
  // Small: the shadow march is smooth, so jitter here buys almost no banding
  // relief and costs visible noise in the lighting.
  float travelled = stepLen * (0.25 + 0.3 * jitter);
  for (int i = 0; i < 8; i++) {
    if (i >= steps) break;
    travelled += stepLen;
    vec3 sp = p + ld * travelled;
    float sh = clamp((length(sp) - (PLANET_R + uCloudBottom)) / thickness, 0.0, 1.0);
    // base octave only: the shadow of a wisp is not worth a 3D texture fetch
    depth += cloudDensity(sp, sh, 0.0) * stepLen;
    stepLen *= 1.62;
  }

  vec3 lum = vec3(0.0);
  float a = 1.0, b = 1.0, c = 1.0;
  for (int o = 0; o < 3; o++) {
    float beer = exp(-depth * SIGMA * b);
    // Powder: light that scattered back out of a dense edge before it could be
    // absorbed. It is the thing that makes a sunlit cumulus edge read as solid
    // rather than translucent, and it must key off the LOCAL density, not the
    // path integral, or it darkens the whole cloud instead of its rim.
    float powder = 1.0 - exp(-selfDensity * 14.0);
    float phase = dualHG(mu, 0.82 * c, -0.32 * c, 0.55);
    lum += sunColor * a * phase * beer * mix(1.0, powder, 0.6);
    // Successive octaves stand for light that has already bounced: each one is
    // dimmer but penetrates much further, and it is that long tail that keeps
    // the inside of a thick cell luminous grey instead of black. The tail has
    // to keep decaying though — at b = 0.09 the third octave barely attenuates
    // at all, so it acts as a second flat ambient and erases the very gradient
    // between the lit shoulder and the shaded flank it exists to soften.
    a *= 0.5; b *= 0.42; c *= 0.68;
  }
  return lum;
}

/**
 * Two-speed raymarch: long cheap strides (no detail octave) hunt for the cloud
 * boundary, then we back up and integrate with short detailed steps. Leaving a
 * cell reverts to striding. This is what makes a 4 km deck affordable at
 * horizon distances where the ray can cover 200 km inside the shell.
 *
 * @return vec4(scattered radiance, transmittance)
 */
vec4 marchClouds(vec3 ro, vec3 rd, float rayJitter, vec3 sunColor, out vec4 diag) {
  // diag = (first-hit distance, peak raw shape, peak density, taps inside cloud)
  diag = vec4(-1.0, 0.0, 0.0, 0.0);
  float depthOut = -1.0;
  float peakDensity = 0.0;
  vec3 center = vec3(0.0, -PLANET_R, 0.0);
  vec3 o = ro - center;

  float thickness = uCloudTop - uCloudBottom;
  float rInner = PLANET_R + uCloudBottom;
  float rOuter = PLANET_R + uCloudTop;
  vec2 tOuter = shellIntersect(o, rd, rOuter);
  if (tOuter.y < 0.0) return vec4(0.0, 0.0, 0.0, 1.0);
  vec2 tInner = shellIntersect(o, rd, rInner);

  float t0, t1;
  float ro_r = length(o);
  if (ro_r < rInner) {
    if (tInner.y < 0.0) return vec4(0.0, 0.0, 0.0, 1.0);
    t0 = tInner.y; t1 = tOuter.y;
  } else if (ro_r < rOuter) {
    t0 = 0.0;
    t1 = (tInner.x > 0.0) ? tInner.x : tOuter.y;
  } else {
    t0 = max(tOuter.x, 0.0);
    t1 = (tInner.x > 0.0) ? tInner.x : tOuter.y;
  }
  if (t1 <= t0) return vec4(0.0, 0.0, 0.0, 1.0);

  // Beyond this the deck is a few pixels tall on the horizon and the aerial
  // perspective has already washed it into the haze, so marching further only
  // buys banding.
  float maxDist = 140000.0;
  t1 = min(t1, t0 + maxDist);
  float span = t1 - t0;
  gT0 = t0; gT1 = t1;

  // Fine steps resolve the cell; they have to stay short enough that a single
  // step cannot swallow the whole optical depth, or the visible skin of the
  // cloud collapses to one flat sample. Tying this to the deck thickness would
  // make a 12 km storm deck step in 250 m chunks, which is exactly the case
  // where the skin matters most. Distance relaxes it because a far cell is a
  // pixel wide anyway.
  float nearFine = clamp(thickness * 0.005, 22.0, 48.0);

  float mu = dot(rd, uSunDir);
  vec3 scatter = vec3(0.0);
  float transmittance = 1.0;

  float t = t0 + nearFine * rayJitter;
  bool inside = false;
  int emptyRun = 0;
  // Budget spent, in lit samples. An empty fine step — the rewind before a
  // boundary, the run-out after one — is a single density fetch with no light
  // march behind it, well under half the cost of a lit sample, and is charged
  // as such. Charging it a whole step meant a horizon ray crossing two cells could
  // burn most of a 24-step budget on empty air and then stretch what was left
  // eightfold: the far deck was drawn from a handful of samples kilometres
  // apart, which is what made it mushy long before the upsample blurred it.
  float spent = 0.0;
  float steps = float(uSteps);

  for (int i = 0; i < 512; i++) {
    gIters = float(i);
    if (spent >= steps || t > t1 || transmittance < 0.004) break;
    // Sample spacing is a quality decision and must not be stretched to make
    // the ray reach the far shell: a 500 m step swallows the whole optical
    // depth of a storm cell in one go, which flattens its skin to a single
    // sample and turns the ray-start jitter into salt-and-pepper noise.
    // Instead the step only grows once the budget is nearly gone, smoothly,
    // so a ray that runs long fades out rather than cutting off.
    float budget = (steps - spent) / steps;
    float fine = nearFine * clamp(1.0 + t / 9000.0, 1.0, 22.0)
               * (1.0 + 7.0 * (1.0 - smoothstep(0.0, 0.35, budget)));
    // The stride is what hunts for the cloud boundary, so it cannot be longer
    // than the features it is hunting for: stride past a wisp and the ray
    // reports empty, and whether it does depends on the jitter, which is
    // precisely how a cloud edge turns into salt-and-pepper. Distance growth
    // is compounding, so this still reaches 140 km in about 120 taps.
    float stride = fine * 3.0;
    vec3 p = o + rd * t;
    float h = clamp((length(p) - rInner) / thickness, 0.0, 1.0);

    if (!inside) {
      if (cloudDensity(p, h, 0.0) > 0.0) {
        // Rewind to just before the boundary. The rewind lands on a grid that
        // is nearly identical for neighbouring rays, so without re-jittering
        // here the sample phase correlates across the screen and prints a comb
        // of stripes across every cloud face. One fine step of jitter is enough
        // to break that up; a whole stride just turns the comb into noise.
        t = max(t - stride + fine * rayJitter, t0);
        inside = true;
        emptyRun = 0;
      } else {
        t += stride;
      }
      continue;
    }

    // Detail octaves retire when what they carve stops resolving. Retiring the
    // fine octave at a kilometre and a bit — nearer than the cloud base itself
    // — meant every cloud in the sky was drawn from the base shape alone, and a
    // 128-cell volume stretched over seven kilometres holds nothing smaller
    // than a three-hundred-metre blob. That, and not the march resolution, is
    // what made the deck read as cotton wool.
    float detail = 2.0 - smoothstep(uDetailFade.x, uDetailFade.y, t)
                       - smoothstep(uDetailFade.y, uDetailFade.z, t);
    float dens = cloudDensity(p, h, detail);
    peakDensity = max(peakDensity, dens);
    if (dens > 0.0005) {
      spent += 1.0;
      diag.w += 1.0;
      emptyRun = 0;
      if (depthOut < 0.0) depthOut = t;

      // Once the cloud in front has eaten most of the light, nothing behind it
      // is resolvable, so the light march can drop to a couple of taps. The
      // same goes past the second detail fade, where a cell is a few texels
      // and mostly haze: two taps still give it a lit and a shaded side.
      int ls = (transmittance > 0.25 && t < uDetailFade.y) ? uLightSteps : 2;
      vec3 lum = sampleLight(p, mu, sunColor, dens, rayJitter, ls);
      // Ambient: sky from above, ocean-tinted bounce from below, attenuated by
      // how deep inside the deck we are — that vertical gradient is what gives
      // a cloud its dark base and bright shoulders.
      // Skylight has to fight its way down through whatever cloud stands above
      // this sample. Without this the ambient term is the same everywhere along
      // the base and an overcast deck integrates to a flat grey sheet: the
      // relief is all there in the geometry, but nothing shades it. Two coarse
      // taps are enough, because what matters is the difference between a
      // sample under two hundred metres of cloud and one under two kilometres.
      float above = 0.0;
      {
        float span = max(uCloudTop - uCloudBottom, 200.0);
        vec3 up = normalize(p);
        if (t < uDetailFade.x) {
          above += cloudDensity(p + up * span * 0.10, min(h + 0.10, 1.0), 0.0) * span * 0.22;
          above += cloudDensity(p + up * span * 0.34, min(h + 0.34, 1.0), 0.0) * span * 0.46;
        } else {
          // Past the first detail fade a cell is a few texels tall on screen;
          // one tap still separates its base from its shoulder, and the second
          // was a third of the cost of every far sample.
          above += cloudDensity(p + up * span * 0.20, min(h + 0.20, 1.0), 0.0) * span * 0.68;
        }
      }
      float skyVis = exp(-above * SIGMA * 0.55);

      vec3 amb = mix(gAmbBottom, gAmbTop, h);
      lum += amb * mix(0.55, 1.0, h) * mix(0.16, 1.0, skyVis);
      lum += lightningGlow(p + center);
      lum += uAmbientFlash * uLightningColor * 0.25;

      float tr = exp(-dens * SIGMA * fine);
      // analytic slab integration keeps banding away at low step counts
      scatter += lum * transmittance * (1.0 - tr);
      transmittance *= tr;
    } else {
      spent += 0.4;
      // Five, not fewer: the stride hunts with the base shape, the fine steps
      // with the eroded one, and the band just inside the base envelope is
      // empty to the fine steps. Rewind (one stride) plus five empties carries
      // the ray two fine steps past where the stride hit; exit any sooner and
      // it lands back on that hit, rewinds again, and stalls there until the
      // budget is gone — a cloud that is found sixteen ways and never drawn.
      if (++emptyRun > 4) inside = false;
    }
    t += fine;
  }

  // The history target is half-float: more than 65 km would become infinity
  // and poison the next frame's reprojection near the horizon.
  diag.x = clamp(depthOut, -1.0, 64000.0);
  diag.y = gShapeR;
  diag.z = max(gBase, peakDensity);
  gSpent = spent;
  return vec4(scatter, transmittance);
}
`,Rt=`
precision highp float;
precision highp int;
precision highp sampler2D;
precision highp sampler3D;

uniform mat4 uInvViewProj;
uniform vec3 uCamPos;
uniform vec2 uLowRes;
uniform vec2 uSlotOffset;
uniform int uInterleave;
uniform float uFrame;
// Temporary instrument: writes a march internal instead of radiance so the
// buffer can be blitted and read. 0 = off.
uniform int uCloudDebug;

${B}
${V}
${z}
${Ft}
${Lt}
${It}

uniform sampler2D uTransmittanceLUT;
uniform sampler2D uSkyViewLUT;

in vec2 vUv;
layout(location = 0) out vec4 oColor;
layout(location = 1) out vec4 oDepth;

void main(){
  vec2 lowPix = floor(gl_FragCoord.xy) * float(uInterleave) + uSlotOffset + 0.5;
  vec2 uv = lowPix / uLowRes;
  uv.y = rowToScreen(uv.y);

  vec2 ndc = uv * 2.0 - 1.0;
  vec4 p0 = uInvViewProj * vec4(ndc, -1.0, 1.0); p0 /= p0.w;
  vec4 p1 = uInvViewProj * vec4(ndc,  1.0, 1.0); p1 /= p1.w;
  vec3 rd = normalize(p1.xyz - p0.xyz);

  // Anything below the horizon is covered by the (spherical) ocean, so the
  // cloud march there is pure waste — that is nearly half the frame.
  float dip = -sqrt(2.0 * max(uCamPos.y, 0.0) / 6360000.0) - 0.003;
  if (rd.y < dip) {
    oColor = vec4(0.0, 0.0, 0.0, 1.0);
    oDepth = vec4(-1.0, 0.0, 0.0, 0.0);
    return;
  }

  vec3 viewPos = vec3(0.0, groundRadiusMM + max(uCamPos.y, 0.2) * 1e-6, 0.0);
  vec3 sunColor = getValFromTLUT(uTransmittanceLUT, viewPos, uSunDir) * uSunIntensity;
  skyAmbient(viewPos, rd);

  vec4 diag;
  // Bayer offsets stratify the ray samples spatially. Rotate them once per
  // refresh cycle so the resolve can average independent estimates instead of
  // preserving a fixed sampling pattern inside each interleaving cell.
  float cycle = floor(uFrame / float(uInterleave * uInterleave));
  vec4 cl = marchClouds(uCamPos, rd, fract(bayer4(lowPix) + 0.6180339887 * cycle),
                        sunColor, diag);

  vec3 haze = getValFromSkyLUT(uSkyViewLUT, viewPos, rd, uSunDir) * uSunIntensity;
  cl.rgb = applyAerial(cl.rgb, cl.a, diag.x, haze);

  if (uCloudDebug > 0) {
    // Three internals per pass so one capture answers three questions.
    vec3 v = (uCloudDebug == 1)
      ? vec3(gT0 / 40000.0, gIters / 512.0, gCov)             // entry, budget, weather
      : vec3(gSpent / float(uSteps), diag.z, diag.x / 60000.0); // steps, density, hit
    oColor = vec4(clamp(v, 0.0, 1.0), 1.0);
    oDepth = diag;
    return;
  }

  oColor = cl;
  oDepth = diag;
}
`,zt=`
precision highp float;
precision highp int;
uniform sampler2D uQuarter;      // freshly marched slice
uniform sampler2D uQuarterDiag;
uniform sampler2D uHistory;
uniform sampler2D uHistoryDiag;
uniform mat4 uPrevViewProj;
uniform mat4 uInvViewProj;
uniform vec3 uCamPos;
uniform vec2 uSlotOffset;
uniform int uInterleave;
uniform float uReset;
uniform float uBlend;
uniform float uShellMid;
uniform vec4 uPrevRowV;      // last frame's row map, for the history lookup
uniform vec4 uPrevRowS;
in vec2 vUv;
layout(location = 0) out vec4 oColor;
layout(location = 1) out vec4 oDiag;

${It}

void main(){
  ivec2 lp = ivec2(gl_FragCoord.xy);
  ivec2 qp = lp / uInterleave;
  ivec2 slot = ivec2(uSlotOffset);
  bool fresh = (lp.x % uInterleave) == slot.x && (lp.y % uInterleave) == slot.y;

  vec4 cur = texelFetch(uQuarter, qp, 0);
  vec4 curDiag = texelFetch(uQuarterDiag, qp, 0);

  // Where there is no history to blend against, seed from a bilinear read of
  // the marched buffer rather than the nearest texel: point-sampling it hands
  // every pixel of an amortisation cell the same value, so the sky prints as
  // hard rectangles until all slots have been revisited. Soft and
  // low-resolution converges to sharp; blocky reads as broken.
  vec4 smooth_ = texture(uQuarter, vUv);

  // The depth channel, on the other hand, is never filtered. Its "no hit" value
  // is a sentinel (-1) sitting next to real hits of kilometres, and a bilinear
  // tap that straddles a cloud silhouette returns their weighted mean: a few
  // metres, which the validity test below accepts as a hit. Reprojecting a sky
  // ray through a point a few metres from the eye throws it most of a screen
  // sideways the moment the camera translates, and whatever it fetches there
  // (colour and depth alike) is written here to be fetched again next frame.
  // Driving at speed that is self-sustaining: every column that entered the
  // screen during a turn was seeded with blended depths and stayed a blurred
  // white veil, hard-edged against the converged history beside it. Nearest
  // reads keep every stored depth one the march actually produced.
  if (uReset > 0.5) {
    oColor = fresh ? cur : smooth_;
    oDiag = curDiag;
    return;
  }

  // reproject using this pixel's own history depth; fall back to the shell mid
  float dist = texelFetch(uHistoryDiag, lp, 0).x;
  if (!(dist > 0.0 && dist < 65000.0)) dist = uShellMid;

  vec2 ndc = vec2(vUv.x, rowToScreen(vUv.y)) * 2.0 - 1.0;
  vec4 p0 = uInvViewProj * vec4(ndc, -1.0, 1.0); p0 /= p0.w;
  vec4 p1 = uInvViewProj * vec4(ndc,  1.0, 1.0); p1 /= p1.w;
  vec3 rd = normalize(p1.xyz - p0.xyz);
  vec4 prevClip = uPrevViewProj * vec4(uCamPos + rd * dist, 1.0);
  vec2 prevUv = (prevClip.xy / max(prevClip.w, 1e-6)) * 0.5 + 0.5;

  // Disoccluded at the edge the camera is panning into — same story as a reset.
  if (any(lessThan(prevUv, vec2(0.0))) || any(greaterThan(prevUv, vec2(1.0)))) {
    oColor = fresh ? cur : smooth_;
    oDiag = curDiag;
    return;
  }

  // The history was laid out with last frame's row map — the horizon moves
  // with the camera's pitch — so the screen position is converted with that.
  vec2 histUv = vec2(prevUv.x, pwlMap(prevUv.y, uPrevRowV, uPrevRowS));
  ivec2 hsize = textureSize(uHistoryDiag, 0);
  // Cubic rather than bilinear: a texel that is dragged a fraction of a texel
  // per frame and refreshed only once in sixteen is resampled fifteen times
  // between marches, and fifteen bilinear taps in a row turn a cumulus into
  // fog. Catmull-Rom loses almost nothing per resample, which is what keeps
  // the deck sharp through a long turn of the chase camera.
  vec4 hist = bicubicLod(uHistory, histUv, vec2(hsize), 0.0);
  vec4 histDiag = texelFetch(uHistoryDiag,
      clamp(ivec2(histUv * vec2(hsize)), ivec2(0), hsize - 1), 0);

  // Reject stale history the same way TAA does: the 3x3 block of freshly
  // marched samples around this pixel bounds what it can plausibly be. Without
  // this, whole regions can hold onto pre-camera-cut content indefinitely.
  vec4 lo = cur, hi = cur;
  ivec2 qmax = textureSize(uQuarter, 0) - 1;
  for (int y = -1; y <= 1; y++)
  for (int x = -1; x <= 1; x++) {
    vec4 s = texelFetch(uQuarter, clamp(qp + ivec2(x, y), ivec2(0), qmax), 0);
    lo = min(lo, s); hi = max(hi, s);
  }
  // Generous: this exists to catch history that survived a camera cut, not to
  // police detail. Clamping tightly against a 4x-coarser neighbourhood drags
  // every pixel back toward the marched resolution and prints its blocks.
  vec4 tol = (hi - lo) * 1.5 + vec4(0.06, 0.06, 0.06, 0.12);
  hist = clamp(hist, lo - tol, hi + tol);

  if (fresh) {
    oColor = mix(hist, cur, uBlend);
    oDiag = curDiag;
  } else {
    oColor = hist;
    oDiag = histDiag;
  }
}
`,Bt=`
precision highp float;
uniform sampler2D uSrc;
uniform vec2 uSrcRes;
uniform float uSharpen;   // 0 = trust the low buffer, 1 = hide the block grid
uniform int uInterleave;
in vec2 vUv;
layout(location = 0) out vec4 oColor;

${It}

void main(){
  vec2 luv = vec2(vUv.x, screenToRow(vUv.y));
  vec4 c = bicubicLod(uSrc, luv, uSrcRes, 0.0);
  if (uSharpen > 0.002) {
    // The box that matches the amortisation cell is the history's own mip: one
    // level per doubling of the interleave. It used to be built here from
    // bilinear taps snapped to texel corners, which does average the right
    // texels but is then constant across each texel of the low buffer — so
    // while the chase camera was pitching on the swell (which is always) every
    // far cloud was drawn as a nearest-neighbour magnified box filter: soft
    // blobs with hard, texel-sized rectangular edges. Cubic interpolation of
    // the mip has the same frequency response and no grid of its own.
    float lod = uInterleave == 2 ? 1.0 : 2.0;
    vec4 wide = bicubicLod(uSrc, luv, uSrcRes / exp2(lod), lod);
    c = mix(c, wide, uSharpen);
  }
  c.a = clamp(c.a, 0.0, 1.0);
  oColor = max(c, vec4(0.0));
}
`,Vt=`
precision highp float;
precision highp int;
precision highp sampler2D;
precision highp sampler3D;

uniform vec3 uCamPos;
uniform float uFrame;

${B}
${V}
${z}
${Ft}
${Lt}

uniform sampler2D uTransmittanceLUT;
uniform sampler2D uSkyViewLUT;

in vec2 vUv;
layout(location = 0) out vec4 oColor;

void main(){
  vec3 rd = equirectToDir(vUv);
  if (rd.y < -0.02) { oColor = vec4(0.0, 0.0, 0.0, 1.0); return; }

  vec3 viewPos = vec3(0.0, groundRadiusMM + max(uCamPos.y, 0.2) * 1e-6, 0.0);
  vec3 sunColor = getValFromTLUT(uTransmittanceLUT, viewPos, uSunDir) * uSunIntensity;
  skyAmbient(viewPos, rd);

  vec4 diag;
  vec4 cl = marchClouds(uCamPos, rd, hash12(gl_FragCoord.xy + uFrame), sunColor, diag);
  vec3 haze = getValFromSkyLUT(uSkyViewLUT, viewPos, rd, uSunDir) * uSunIntensity;
  cl.rgb = applyAerial(cl.rgb, cl.a, diag.x, haze);
  oColor = cl;
}
`,Ht=class{constructor(e,t,n,r){this.renderer=e,this.atmosphere=t,this.enabled=!0,this.frame=0,this.reset=!0;let i=e=>{let t=e?.userData?.percentiles;return t?[new F(...t.lo),new F(...t.hi)]:[new F(0,0,0,0),new F(1,1,1,1)]},[a,o]=i(n.cloudShape),[s,l]=i(n.cloudDetail);this.shared={uCloudShape:{value:n.cloudShape},uCloudDetail:{value:n.cloudDetail},uShapeLo:{value:a},uShapeHi:{value:o},uDetailLo:{value:s},uDetailHi:{value:l},uCurlTex:I.uCurlTex,uWeatherMap:{value:n.weather},uWeatherScaleM:{value:58e3},uCoverage:{value:.4},uCloudDensity:{value:.6},uCloudBottom:{value:1200},uCloudTop:{value:5200},uAnvil:{value:0},uStorm:I.uStormFactor,uCloudWind:{value:new c(6,2)},uCloudTime:{value:0},uCloudScaleM:{value:15e3},uCloudAspect:{value:2.6},uCloudContrast:{value:1.6},uSunIntensity:I.uSunIntensity,uSunDir:I.uSunDir,uSkyAmbLUT:{value:t.skyViewRT.texture},uAmbientFlash:I.uAmbientFlash,uLightningColor:I.uLightningColor,uLightning0:I.uLightning0,uLightning1:I.uLightning1,uTransmittanceLUT:{value:t.transmittanceRT.texture},uSkyViewLUT:{value:t.skyViewRT.texture},uAtmoTurbidity:I.uAtmoTurbidity,uAtmoMieG:I.uAtmoMieG,uAtmoGroundAlbedo:I.uAtmoGroundAlbedo,uSteps:{value:64},uLightSteps:{value:6}};let u=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5];this.slots=Array(16);for(let e=0;e<16;e++)this.slots[u[e]]=[e%4,e/4|0];this.rowV=new F(.25,.5,.75,0),this.rowS=new F(.25,.5,.75,0),this.prevRowV=this.rowV.clone(),this.prevRowS=this.rowS.clone();let d={uRowV:{value:this.rowV},uRowS:{value:this.rowS}};this.marchPass=new L(Rt,{...this.shared,...d,uInvViewProj:I.uInvViewProjNJ,uCamPos:I.uCamPos,uLowRes:{value:new c(1,1)},uSlotOffset:{value:new c},uInterleave:{value:4},uFrame:I.uFrame,uDetailFade:{value:new h(9e3,34e3,95e3)},uCloudDebug:{value:0}},{name:`cloudMarch`}),this.reprojPass=new L(zt,{...d,uPrevRowV:{value:this.prevRowV},uPrevRowS:{value:this.prevRowS},uQuarter:{value:null},uQuarterDiag:{value:null},uHistory:{value:null},uHistoryDiag:{value:null},uPrevViewProj:I.uPrevViewProjNJ,uInvViewProj:I.uInvViewProjNJ,uCamPos:I.uCamPos,uSlotOffset:{value:new c},uInterleave:{value:4},uReset:{value:1},uBlend:{value:.4},uShellMid:{value:2e4}},{name:`cloudReproj`}),this.upsamplePass=new L(Bt,{...d,uSrc:{value:null},uSrcRes:{value:new c},uSharpen:{value:0},uInterleave:{value:4}},{name:`cloudUpsample`}),this._blockHide=0,this.envPass=new L(Vt,{...this.shared,uCamPos:I.uCamPos,uFrame:I.uFrame,uSteps:{value:18},uLightSteps:{value:3},uDetailFade:{value:new h(1500,4e3,12e3)}},{name:`cloudEnv`}),this.setQuality(r)}setQuality(e){this.scale=e.cloudScale,this.warpRows=e.cloudRowScale!==void 0,this.rowScale=e.cloudRowScale??1,this.interleave=e.cloudSteps>=96?2:4,this.activeSlots=this.interleave===2?this.slots.filter(([e,t])=>e<2&&t<2):this.slots;for(let e of[this.marchPass,this.reprojPass,this.upsamplePass])e.set(`uInterleave`,this.interleave);this.enabled=e.cloudEnabled,this.marchPass.uniforms.uSteps.value=e.cloudSteps,this.marchPass.uniforms.uLightSteps.value=e.cloudLightSteps,this.envPass.uniforms.uSteps.value=e.envCloudSteps,this.envSize=Math.max(64,Math.floor(e.envSize/2)),this.envRT&&this.envRT.width!==this.envSize&&(this.envRT.dispose(),this.envRT=null),this.envRT||(this.envRT=R(this.envSize,this.envSize/2,{type:u,name:`cloudEnv`,wrap:P}),this.envRT.texture.wrapS=P,this.envRT.texture.wrapT=ee),this.fullW&&this.setSize(this.fullW,this.fullH,!0)}setSize(e,t,n=!1){let r=Math.max(16,Math.ceil(e*this.scale/4)*4),i=Math.max(16,Math.ceil(t*this.scale*this.rowScale/4)*4);if(!(!n&&this.lowW===r&&this.lowH===i)){this.fullW=e,this.fullH=t,this.lowW=r,this.lowH=i,this.quarterRT?.dispose(),this.history?.dispose(),this.fullRT?.dispose(),this.quarterRT=R(r/this.interleave,i/this.interleave,{type:u,count:2,name:`cloudQuarter`,minFilter:_,magFilter:_}),this.history=new ke(r,i,{type:u,count:2,name:`cloudHist`});for(let e of[this.history.a,this.history.b])e.textures[0].generateMipmaps=!0,e.textures[0].minFilter=y;this.fullRT=R(e,t,{type:u,name:`cloudFull`}),this.marchPass.uniforms.uLowRes.value.set(r,i),this.reset=!0}}_reprojectionShift(e){let t=I.uInvViewProjNJ.value,n=I.uPrevViewProjNJ.value,r=I.uCamPos.value,i=e=>Pt(e*.5+.5,this.rowV,this.rowS)*this.lowH,a=0;for(let o of At){if(jt.set(o[0],o[1],-1).applyMatrix4(t),H.set(o[0],o[1],1).applyMatrix4(t),H.sub(jt).normalize().multiplyScalar(e).add(r).applyMatrix4(n),!Number.isFinite(H.x)||!Number.isFinite(H.y))return 1e3;let s=(H.x-o[0])*.5*this.lowW,c=i(H.y)-i(o[1]);a=Math.max(a,Math.hypot(s,c))}return a}_updateRowMap(){if(!this.warpRows){this.rowV.set(.25,.5,.75,0),this.rowS.copy(this.rowV);return}let e=I.uInvViewProjNJ.value,t=I.uViewProjNJ.value,n=I.uCamPos.value;jt.set(0,0,-1).applyMatrix4(e),H.set(0,0,1).applyMatrix4(e).sub(jt);let r=Math.hypot(H.x,H.z),i=H.y>0?-1:2;if(r>1e-5){let e=-Math.sqrt(2*Math.max(n.y,0)/636e4)-.003,a=Math.cos(e);jt.set(H.x/r*a,Math.sin(e),H.z/r*a).multiplyScalar(5e4).add(n);let o=t.elements;o[3]*jt.x+o[7]*jt.y+o[11]*jt.z+o[15]>1e-6&&(i=jt.applyMatrix4(t).y*.5+.5)}let a=Mt.map(e=>b.clamp(i+e,0,1)),o=[a[0],a[1]-a[0],a[2]-a[1],1-a[2]],s=0;for(let e=0;e<4;e++)s+=o[e]*Nt[e];if(this.rowV.set(a[0],a[1],a[2],0),s<1e-6){this.rowS.copy(this.rowV);return}let c=o[0]*Nt[0]/s,l=c+o[1]*Nt[1]/s,u=l+o[2]*Nt[2]/s;this.rowS.set(c,l,u,0)}update(e,t){if(!this.enabled)return;let n=this.renderer,r=this.shared;r.uCloudTime.value=e;let i=Math.max(r.uCloudTop.value-r.uCloudBottom.value,200);r.uCloudAspect.value=b.clamp(r.uCloudScaleM.value/(i*4.4),.8,1.7),this.lastUpdateFrame!==void 0&&I.uFrame.value-this.lastUpdateFrame>2&&(this.reset=!0),this.lastUpdateFrame=I.uFrame.value;let a=this.activeSlots[this.frame%this.activeSlots.length];this.marchPass.uniforms.uSlotOffset.value.set(a[0],a[1]),this.reprojPass.uniforms.uSlotOffset.value.set(a[0],a[1]),this.frame++,this.prevRowV.copy(this.rowV),this.prevRowS.copy(this.rowS),this._updateRowMap(),(this.reset||this.forceReset)&&(this.prevRowV.copy(this.rowV),this.prevRowS.copy(this.rowS)),this.marchPass.render(n,this.quarterRT);let o=(r.uCloudBottom.value+r.uCloudTop.value)*.5;this.reprojPass.set(`uQuarter`,this.quarterRT.textures[0]).set(`uQuarterDiag`,this.quarterRT.textures[1]).set(`uHistory`,this.history.read.textures[0]).set(`uHistoryDiag`,this.history.read.textures[1]).set(`uReset`,this.reset||this.forceReset?1:0).set(`uShellMid`,Math.max(o,500)*6),this.reprojPass.render(n,this.history.write),this.history.swap();let s=this._reprojectionShift(Math.max(300,r.uCloudBottom.value-I.uCamPos.value.y)),c=b.clamp((s-.3)/1.8,0,1);this._blockHide+=(c-this._blockHide)*(c>this._blockHide?.55:.045),this.upsamplePass.set(`uSrc`,this.history.read.textures[0]),this.upsamplePass.set(`uSharpen`,this._blockHide*.85),this.upsamplePass.uniforms.uSrcRes.value.set(this.lowW,this.lowH),this.upsamplePass.render(n,this.fullRT),(this.frame%8==0||this.reset)&&this.envPass.render(n,this.envRT),this.reset=!1}get screenTexture(){return this.enabled?this.fullRT.texture:null}get envTexture(){return this.enabled?this.envRT.texture:null}dispose(){this.quarterRT?.dispose(),this.history?.dispose(),this.fullRT?.dispose(),this.envRT?.dispose()}},Ut=2048,Wt=`
precision highp float;
in vec3 position;
in vec3 aStart;
in vec3 aEnd;
in vec2 aWidth;       // (core width, glow width)
in vec2 aLife;        // (bolt index, branch fade)

uniform mat4 modelViewMatrix;
uniform mat4 projectionMatrix;
uniform vec3 uCamPos;
uniform vec4 uBoltState[4];   // xyz unused, w = current intensity

out vec2 vUv;
out float vIntensity;
out float vGlow;

void main(){
  int bi = int(aLife.x + 0.5);
  float intensity = uBoltState[bi].w * aLife.y;
  vIntensity = intensity;

  vec3 seg = aEnd - aStart;
  vec3 mid = mix(aStart, aEnd, 0.5);
  vec3 toEye = normalize(uCamPos - mid);
  vec3 side = normalize(cross(normalize(seg), toEye));

  // widen with distance so a far bolt never falls below a pixel
  float dist = length(uCamPos - mid);
  float widen = 1.0 + dist * 0.0016;
  float w = mix(aWidth.x, aWidth.y, position.z) * widen * (intensity > 0.001 ? 1.0 : 0.0);
  vGlow = position.z;

  vec3 p = aStart + seg * position.y + side * (position.x * w);
  vUv = vec2(position.x, position.y);
  gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
}
`,Gt=`
precision highp float;
in vec2 vUv;
in float vIntensity;
in float vGlow;
uniform vec3 uColor;
layout(location = 0) out vec4 oColor;
layout(location = 1) out vec4 oVelocity;

void main(){
  float r = abs(vUv.x);
  // core is a hot near-white filament, glow is a wide soft halo
  float core = exp(-r * r * 26.0);
  float halo = exp(-r * r * 2.4);
  vec3 c = mix(uColor * halo * 0.55, vec3(1.0, 0.98, 0.95) * core, 1.0 - vGlow);
  float ends = smoothstep(0.0, 0.06, vUv.y) * (1.0 - smoothstep(0.94, 1.0, vUv.y));
  oColor = vec4(c * vIntensity * 420.0 * ends, 1.0);
  oVelocity = vec4(0.0, 0.0, 1e5, 0.0);
}
`,Kt=class{constructor(){this.bolts=[],this.time=0,this.ambientFlash=0,this._tmp=new h;let t=new se,n=new Float32Array([-1,0,0,1,0,0,1,1,0,-1,0,0,1,1,0,-1,1,0,-1,0,1,1,0,1,1,1,1,-1,0,1,1,1,1,-1,1,1]);t.setAttribute(`position`,new w(n,3)),this.aStart=new e(new Float32Array(Ut*3),3),this.aEnd=new e(new Float32Array(Ut*3),3),this.aWidth=new e(new Float32Array(Ut*2),2),this.aLife=new e(new Float32Array(Ut*2),2);for(let e of[this.aStart,this.aEnd,this.aWidth,this.aLife])e.setUsage(T);t.setAttribute(`aStart`,this.aStart),t.setAttribute(`aEnd`,this.aEnd),t.setAttribute(`aWidth`,this.aWidth),t.setAttribute(`aLife`,this.aLife),t.instanceCount=0,t.boundingSphere=new d(new h,1e6),this.material=new E({name:`Lightning`,glslVersion:r,vertexShader:Wt,fragmentShader:Gt,uniforms:{uCamPos:I.uCamPos,uColor:I.uLightningColor,uBoltState:{value:[new F,new F,new F,new F]}},transparent:!0,blending:2,depthWrite:!1,depthTest:!0}),this.mesh=new p(t,this.material),this.mesh.frustumCulled=!1,this.mesh.renderOrder=10,this.geom=t,this.segCount=0}burst(e,t={}){let n=t.radius??3200,r=t.cloudBase??1400;for(let i=0;i<e;i++){let e=Math.random()*(t.window??3),i=Math.random()*Math.PI*2,a=n*(.25+Math.random()*.95);this.schedule(Math.cos(i)*a,Math.sin(i)*a,r*(.85+Math.random()*.5),e)}}schedule(e,t,n,r){this._pending=this._pending||[],this._pending.push({x:e,z:t,top:n,at:this.time+r})}strike(e,t,n){this.bolts.length>=3&&this.bolts.shift();let r=[],i=new h(e,n,t),a=new h(e+(Math.random()-.5)*n*.5,0,t+(Math.random()-.5)*n*.5);this._grow(r,i,a,n*.42,0,1);let o=2+(Math.random()*3|0);for(let i=0;i<o;i++){let i=Math.random()*Math.PI*2,a=n*(.5+Math.random()),o=new h(e,n*(1+Math.random()*.25),t),s=new h(e+Math.cos(i)*a,n*(1.05+Math.random()*.3),t+Math.sin(i)*a);this._grow(r,o,s,a*.3,2,.45)}let s=1+(Math.random()*3|0),c=[],l=0;for(let e=0;e<s;e++)c.push({at:l,dur:.035+Math.random()*.09,amp:.62**e}),l+=.04+Math.random()*.11;this.bolts.push({segments:r,flashes:c,born:this.time,life:l+.35,pos:new h(e,n*.35,t),intensity:0}),this._dirty=!0}_grow(e,t,n,r,i,a){if(e.length>2040)return;if(i>5||t.distanceTo(n)<40){e.push({a:t.clone(),b:n.clone(),fade:a});return}let o=t.clone().add(n).multiplyScalar(.5),s=n.clone().sub(t).normalize(),c=new h(-s.z,0,s.x);c.lengthSq()<1e-6&&c.set(1,0,0),c.normalize();let l=new h().crossVectors(s,c);if(o.addScaledVector(c,(Math.random()-.5)*r),o.addScaledVector(l,(Math.random()-.5)*r),this._grow(e,t,o,r*.55,i+1,a),this._grow(e,o,n,r*.55,i+1,a),i<3&&Math.random()<.42){let u=t.distanceTo(n)*(.35+Math.random()*.45),d=s.clone().addScaledVector(c,(Math.random()-.5)*1.5).addScaledVector(l,(Math.random()-.5)*1.5).normalize(),f=o.clone().addScaledVector(d,u);this._grow(e,o,f,r*.5,i+2,a*.5)}}update(e,t,n){if(this.time=t,this._pending?.length){for(let e=this._pending.length-1;e>=0;e--)if(this._pending[e].at<=t){let t=this._pending.splice(e,1)[0];this.strike(t.x,t.z,t.top)}}let r=n?.lightningRate??0;r>0&&Math.random()<r*e*.9&&(this.ambientFlash=Math.max(this.ambientFlash,.35+Math.random()*.9)),this.ambientFlash*=Math.exp(-e*5.5);let i=!1;for(let e=this.bolts.length-1;e>=0;e--){let n=this.bolts[e],r=t-n.born;if(r>n.life){this.bolts.splice(e,1),i=!0;continue}let a=0;for(let e of n.flashes){let t=(r-e.at)/e.dur;if(t>=0&&t<=1){let n=(1-t)**1.7*(.75+.25*Math.sin(t*61));a=Math.max(a,e.amp*n)}}a=Math.max(a,Math.exp(-r*7)*.05),n.intensity=a}i&&(this._dirty=!0),this._dirty&&this._rebuild();let a=this.material.uniforms.uBoltState.value;for(let e=0;e<4;e++){let t=this.bolts[e];a[e].set(0,0,0,t?t.intensity:0)}let o=[...this.bolts].sort((e,t)=>t.intensity-e.intensity);for(let e=0;e<2;e++){let t=e===0?I.uLightning0:I.uLightning1,n=o[e];n&&n.intensity>.001?t.value.set(n.pos.x,n.pos.y,n.pos.z,n.intensity):t.value.set(0,0,0,0)}I.uAmbientFlash.value=this.ambientFlash+(o[0]?.intensity??0)*.55,this.mesh.visible=this.bolts.length>0}_rebuild(){this._dirty=!1;let e=0,t=this.aStart.array,n=this.aEnd.array,r=this.aWidth.array,i=this.aLife.array;for(let a=0;a<this.bolts.length&&a<4;a++)for(let o of this.bolts[a].segments){if(e>=Ut)break;t[e*3]=o.a.x,t[e*3+1]=o.a.y,t[e*3+2]=o.a.z,n[e*3]=o.b.x,n[e*3+1]=o.b.y,n[e*3+2]=o.b.z,r[e*2]=2.2*o.fade,r[e*2+1]=26*o.fade,i[e*2]=a,i[e*2+1]=o.fade,e++}this.segCount=e,this.geom.instanceCount=e;for(let e of[this.aStart,this.aEnd,this.aWidth,this.aLife])e.needsUpdate=!0}},qt=`
precision highp float;

in vec3 position;
uniform mat4 modelMatrix;
uniform mat4 modelViewMatrix;
uniform mat4 projectionMatrix;

out vec3 vWorld;

void main(){
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vWorld = wp.xyz;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`,Jt=`
precision highp float;

${B}
${V}
${z}

in vec3 vWorld;

uniform vec3  uCamPos;
uniform float uTime;
uniform vec3  uSunDir;
uniform float uSunIntensity;
uniform sampler2D uTransmittanceLUT;
uniform sampler2D uSkyViewLUT;
uniform vec3  uLightningColor;
uniform float uAmbientFlash;
uniform vec2  uWindDir;

// xy = base position on the sea (world x, z), z = intensity 0..1, w = height
uniform vec4  uSpout;
#define SPOUT_XZ (uSpout.xy)
#define SPOUT_AMP (uSpout.z)
// x = base radius, y = top flare, z = lean, w = age in seconds
uniform vec4  uShape;
uniform int   uSteps;
uniform float uDebug;

layout(location = 0) out vec4 oColor;
layout(location = 1) out vec4 oVelocity;

const float PLANET_R = 6360000.0;

// --------------------------------------------------------------- funnel form
// Where the axis sits at a given height. Real funnels lean downwind and snake:
// the vortex is embedded in a sheared flow, so each level is displaced a little
// further than the one below it and the whole column writhes on a slow period.
// A straight cone reads as a traffic cone no matter how well it is lit.
vec2 axisAt(float h){
  float t = uTime * 0.45;
  float lean = uShape.z * h * h;
  vec2 downwind = normalize(uWindDir + 1e-5);
  vec2 wander = vec2(
    sin(h * 3.1 + t * 1.1) * 0.55 + sin(h * 6.7 - t * 0.7) * 0.22,
    cos(h * 2.6 - t * 0.9) * 0.55 + cos(h * 5.3 + t * 1.3) * 0.22
  );
  return SPOUT_XZ + downwind * lean + wander * (14.0 + 30.0 * h);
}

// Sheath radius: a rope that necks down toward the water and opens out into the
// parent cloud at the top. The wobble matters as much as the taper — a perfect
// surface of revolution reads as turned metal however well it is shaded.
float radiusAt(float h){
  float tube = uShape.x * (0.48 + 0.85 * pow(h, 1.5));
  float flare = uShape.y * pow(smoothstep(0.58, 1.0, h), 2.6);
  float wob = 1.0 + 0.30 * sin(h * 7.3 - uTime * 0.9) * sin(h * 3.1 + uTime * 0.55)
                  + 0.14 * sin(h * 17.0 + uTime * 1.7);
  return tube * wob + flare;
}

/**
 * The analytic envelope of the column: sheath, hollow core and the spray
 * cascade at the waterline, with no noise at all.
 *
 * Kept separate from the textured density because it answers the two questions
 * that dominate the cost — "is this sample anywhere near the funnel" and "how
 * much water is between here and the sun" — and neither needs the detail. The
 * noise is only paid for on samples that actually contribute to the image.
 */
float funnelShape(vec3 p, float h, out float rn, out float ang, out float cascade){
  rn = 9.0; ang = 0.0; cascade = 0.0;
  vec2 d = p.xz - axisAt(h);
  float r = length(d);
  float R = radiusAt(h);
  if (r > R * 2.9 + 30.0) return 0.0;

  rn = r / max(R, 1.0);
  ang = atan(d.y, d.x);

  // Dense wall, hollow-ish core. Condensation tracks the steepest pressure
  // gradient, which sits at the radius of maximum wind rather than on the axis,
  // and that hollow is what gives a spout its glassy translucent edge.
  float wall = smoothstep(1.06, 0.80, rn) * smoothstep(0.10, 0.46, rn);
  float core = smoothstep(0.62, 0.0, rn) * 0.55;
  float body = wall + core;

  // ragged where it meets the water, dissolving into the parent cloud on top
  body *= mix(0.55, 1.0, smoothstep(0.0, 0.16, h));
  body *= 1.0 - smoothstep(0.86, 1.0, h) * 0.55;

  // Where the circulation reaches the sea it tears a cascade of spray off the
  // surface: far wider than the funnel, only tens of metres tall, and brighter
  // than the sheath because it is dense liquid water rather than vapour. It has
  // to stay low, or it stops reading as spray and becomes a plinth.
  float cascH = 22.0 + uShape.x * 0.7;
  if (p.y < cascH * 3.5) {
    float cr = r / (R * 3.4 + 34.0);
    cascade = exp(-p.y / cascH)
            * smoothstep(1.0, 0.30, cr)
            * smoothstep(0.0, 0.22, cr);
  }

  return max(body, 0.0);
}

// Textured density. Sampled in the rotating frame of the vortex so the noise
// resolves into helical striations climbing the column instead of a static
// crust. Angular speed rises as the radius drops — conservation of angular
// momentum, and the reason the neck of a spout always looks the most violent.
float funnelDetail(float shape, float cascade, float rn, float ang, float h, float y){
  float R = radiusAt(h);
  float omega = 3.4 * uShape.x / max(R, 4.0);
  float phase = ang + uTime * omega + h * 5.5;

  float n = vnoise3(vec3(phase * 1.7, h * 11.0 - uTime * 0.85, rn * 2.2));
  n = n * 0.62 + vnoise3(vec3(phase * 4.1, h * 26.0 - uTime * 1.7, rn * 4.0)) * 0.38;

  // Wide swing, because the striations are the only thing that keeps the sheath
  // from reading as a moulded surface, and a gentle modulation vanishes the
  // moment the column is optically thick.
  float body = shape * mix(0.10, 1.75, n);
  if (cascade > 0.001) {
    float cn = vnoise3(vec3(ang * 3.1 + uTime * 1.9, y * 0.10 - uTime * 0.8, rn * 2.4));
    cn = cn * 0.7 + vnoise3(vec3(ang * 7.0 - uTime * 2.6, y * 0.22, rn * 5.0)) * 0.3;
    // squared: spray is lumpy, with dense knots and torn gaps between them
    body += cascade * cn * cn * 3.4;
  }
  return max(body, 0.0) * SPOUT_AMP;
}

// Shadowing along the sun direction, so the column has a lit and an unlit side
// instead of glowing uniformly. The envelope alone is enough here: the light
// march only needs the bulk optical depth, and the striations average out.
float lightTransmittance(vec3 p, float top){
  float acc = 0.0;
  float step = max(top * 0.06, 8.0);
  for (int i = 1; i <= 2; ++i) {
    vec3 q = p + uSunDir * step * float(i);
    float h = clamp(q.y / top, 0.0, 1.0);
    float rn, ang, casc;
    acc += (funnelShape(q, h, rn, ang, casc) + casc * 1.2) * SPOUT_AMP;
  }
  return exp(-acc * step * 0.055);
}

void main(){
  // uDebug 3: paint every rasterised fragment of the proxy box, before any
  // analytic rejection, to separate "the box never draws" from "the march
  // rejects everything".
  if (uDebug > 2.5) {
    oColor = vec4(0.0, 0.0, 3.0, 0.4);
    oVelocity = vec4(0.0);
    return;
  }
  if (SPOUT_AMP <= 0.001) discard;

  vec3 ro = uCamPos;
  vec3 rd = normalize(vWorld - ro);
  float top = uSpout.w;

  // Bound the march to a vertical cylinder around the whole swept column. This
  // is far tighter than the proxy box and costs one quadratic.
  float Rmax = radiusAt(1.0) + 60.0;
  vec2 oc = ro.xz - SPOUT_XZ;
  float a = dot(rd.xz, rd.xz);
  float b = dot(oc, rd.xz);
  float c = dot(oc, oc) - Rmax * Rmax;
  float disc = b * b - a * c;
  if (disc <= 0.0 || a < 1e-6) discard;
  float sq = sqrt(disc);
  float t0 = (-b - sq) / a;
  float t1 = (-b + sq) / a;
  if (t1 <= 0.0) discard;
  t0 = max(t0, 0.0);

  // clip to the slab between the sea and the cloud base
  if (abs(rd.y) > 1e-5) {
    float ta = (0.0 - ro.y) / rd.y;
    float tb = (top - ro.y) / rd.y;
    float lo = min(ta, tb), hi = max(ta, tb);
    t0 = max(t0, lo); t1 = min(t1, hi);
  } else if (ro.y < 0.0 || ro.y > top) {
    discard;
  }
  if (t1 <= t0) discard;

  // The sea hides everything behind it. Cutting the ray at the water line stops
  // the funnel from painting over the ocean on the far side of the horizon.
  float seaT = 1e9;
  if (rd.y < -1e-5) seaT = (0.0 - ro.y) / rd.y;
  t1 = min(t1, seaT);
  if (t1 <= t0) discard;

  // uDebug 2: paint the bounding volume, so a missing funnel can be told apart
  // from a funnel that is simply too thin to see.
  if (uDebug > 1.5) {
    oColor = vec4(0.0, 3.0, 0.0, 0.35);
    oVelocity = vec4(0.0);
    return;
  }

  float span = t1 - t0;
  int steps = uSteps;
  float dt = span / float(steps);
  float jitter = bayer4(gl_FragCoord.xy);

  vec3 viewPos = vec3(0.0, groundRadiusMM + max(uCamPos.y, 0.2) * 1e-6, 0.0);
  vec3 sunCol = getValFromTLUT(uTransmittanceLUT, viewPos, uSunDir) * uSunIntensity;
  vec3 ambTop = getValFromSkyLUT(uSkyViewLUT, viewPos, vec3(0.0, 1.0, 0.0), uSunDir) * uSunIntensity;
  vec3 ambSide = getValFromSkyLUT(uSkyViewLUT, viewPos, normalize(vec3(rd.x, 0.08, rd.z)), uSunDir) * uSunIntensity;

  float cosT = dot(rd, uSunDir);
  // Water droplets throw most light forward; the strong forward lobe is why a
  // spout between you and the sun turns into a bright pillar.
  float phase = dualHG(cosT, 0.72, -0.15, 0.35) * 4.0;

  vec3 scatter = vec3(0.0);
  float transmit = 1.0;

  for (int i = 0; i < 96; ++i) {
    if (i >= steps || transmit < 0.012) break;
    float t = t0 + (float(i) + jitter) * dt;
    vec3 p = ro + rd * t;
    float h = clamp(p.y / top, 0.0, 1.0);

    float rn, ang, casc;
    float shape = funnelShape(p, h, rn, ang, casc);
    if (shape + casc < 0.004) continue;

    float dens = funnelDetail(shape, casc, rn, ang, h, p.y);
    if (dens > 0.002) {
      float lt = lightTransmittance(p, top);
      // Direct sun has to carry the form. Skylight is nearly isotropic, so
      // leaning on it flattens the column into a paper cut-out; the lit and
      // shadowed sides of the rope are what make it read as a solid volume.
      vec3 lum = sunCol * lt * phase * 1.6;
      lum += mix(ambSide * 0.9, ambTop * 1.15, h) * 0.26;
      // Deeper into the sheath is darker, because less skylight gets in.
      lum *= mix(1.0, 0.45, clamp(dens * 0.7, 0.0, 1.0));
      lum += uLightningColor * uAmbientFlash * 1.4;

      // Dense enough that the rope is solid where the sheath is thick, thin
      // enough that the march still resolves structure through it. Push this up
      // and every ray saturates on its first sample, which throws away the
      // striations and leaves a white plastic tube.
      float sigma = 0.042;
      float tr = exp(-dens * sigma * dt);
      scatter += lum * transmit * (1.0 - tr);
      transmit *= tr;
    }
  }

  float alpha = clamp(1.0 - transmit, 0.0, 1.0);
  if (alpha < 0.003) discard;

  if (uDebug > 0.5) {
    oColor = vec4(vec3(6.0, 0.0, 6.0) * alpha, alpha);
    oVelocity = vec4(0.0);
    return;
  }

  oColor = vec4(scatter, alpha);
  oVelocity = vec4(0.0);
}
`,Yt=class{constructor(){this.active=!1,this.x=0,this.z=0,this.age=0,this.life=0,this.maxLife=34,this.strength=1,this.uniforms={uCamPos:I.uCamPos,uTime:I.uTime,uSunDir:I.uSunDir,uSunIntensity:I.uSunIntensity,uTransmittanceLUT:{value:null},uSkyViewLUT:{value:null},uLightningColor:I.uLightningColor,uAmbientFlash:I.uAmbientFlash,uWindDir:I.uWindDir,uAtmoTurbidity:I.uAtmoTurbidity,uAtmoMieG:I.uAtmoMieG,uAtmoGroundAlbedo:I.uAtmoGroundAlbedo,uSpout:{value:new F(0,0,0,900)},uShape:{value:new F(26,150,90,0)},uSteps:{value:56},uDebug:{value:0}},this.material=new E({name:`Waterspout`,glslVersion:r,vertexShader:qt,fragmentShader:Jt,uniforms:this.uniforms,transparent:!0,depthWrite:!1,depthTest:!0,side:1,blending:5,blendSrc:201,blendDst:205}),this.mesh=new p(new oe(1,1,1),this.material),this.mesh.frustumCulled=!1,this.mesh.renderOrder=5,this.mesh.visible=!1}setLUTs(e){this.uniforms.uTransmittanceLUT.value=e.transmittanceRT.texture,this.uniforms.uSkyViewLUT.value=e.skyViewRT.texture}setQuality(e){this.uniforms.uSteps.value=e.spoutSteps??56}spawn(e,t,n=30){this.active=!0,this.x=e,this.z=t,this.life=0,this.strength=n,this.maxLife=34}clear(){this.active=!1,this.mesh.visible=!1}update(e,t){if(!this.active){this.mesh.visible=!1;return}this.life+=e;let n=this.life/this.maxLife;if(n>=1){this.clear();return}let r=Math.min(1,this.life/4.5),i=1-Math.max(0,(n-.72)/.28)**1.6,a=Math.max(0,r*i),o=Math.max(300,Math.min(t??900,1500)),s=this.strength/30,c=(9+9*s)*(.7+.3*r),l=30+45*s;this.uniforms.uSpout.value.set(this.x,this.z,a,o),this.uniforms.uShape.value.set(c,l,(30+55*s)*r,this.life);let u=c*1.4+l+60+60;this.mesh.position.set(this.x,o*.5,this.z),this.mesh.scale.set(u*2,o,u*2),this.mesh.visible=!0}},Xt=`
precision highp float;
in vec3 position;
in vec2 uv;
in float aIndex;

uniform mat4 modelViewMatrix;
uniform mat4 projectionMatrix;
uniform vec3 uCamPos;
uniform vec3 uCamFwd;
uniform float uTime;
uniform float uRain;
uniform vec2 uWindDir;
uniform float uWindSpeed;
uniform float uGustiness;
uniform vec2 uBox;          // (half extent, height)
uniform float uCount;
uniform float uStreak;      // shutter length in seconds
uniform float uSeaLevel;
uniform float uPixelScale;  // world units per pixel at one metre of depth
uniform float uDebug;

out vec2 vUv;
out float vFade;
out float vSeed;
out float vThin;
out vec3 vWorld;

${z}

void main(){
  float id = aIndex;
  vec3 h = hash33(vec3(id * 0.0013, id * 0.0071, id * 0.0037));
  vSeed = h.z;

  // Only a fraction of the slots are live at low rain rates. Fading a drop in
  // rather than popping it keeps the onset of a squall smooth.
  float live = step(h.x, clamp(uRain * 1.15, 0.0, 1.0));

  // Bias the field toward the camera's view direction: rain behind the lens is
  // wasted geometry, so the box is pushed forward along the look vector.
  vec3 anchor = uCamPos + uCamFwd * uBox.x * 0.45;
  anchor.y = uCamPos.y;

  // terminal velocity of a raindrop, 4 m/s for drizzle to 9 m/s for a downpour
  float size = mix(0.35, 1.0, h.y);
  float vy = mix(4.2, 9.4, size) * mix(0.85, 1.15, h.z);
  vec2 gust = uWindDir * uWindSpeed * (0.78 + uGustiness * 0.5 * sin(uTime * 0.7 + h.z * 6.28));

  // wrap the fall so the slot recycles without any state
  float fall = mod(h.z * uBox.y + uTime * vy, uBox.y);
  vec3 wp;
  wp.y = anchor.y + uBox.y * 0.55 - fall;

  // Uniform density in space wastes almost every drop: at 80 m a raindrop is
  // far under a pixel. Biasing the radius toward the camera gives roughly
  // uniform density on screen instead, which is what the eye reads as rain.
  float ang = h.x * 6.2831853;
  float rad = uBox.x * pow(h.y, 1.7);
  vec2 drift = gust * (fall / max(vy, 0.1));
  wp.xz = anchor.xz + vec2(cos(ang), sin(ang)) * rad + drift;
  // keep the slab centred on the camera as the drift carries it away
  wp.xz -= floor((wp.xz - anchor.xz) / (2.0 * uBox.x) + 0.5) * (2.0 * uBox.x);

  vec3 vel = vec3(gust.x, -vy, gust.y);
  float speed = length(vel);
  vec3 dir = vel / max(speed, 1e-4);

  vec3 toEye = uCamPos - wp;
  float dist = length(toEye);
  toEye /= max(dist, 1e-4);
  vec3 side = normalize(cross(dir, toEye));

  // The streak is what the shutter integrates: the drop's own length is
  // irrelevant, only how far it travels while the frame is open.
  float len = clamp(speed * uStreak, 0.30, 3.2) * mix(0.7, 1.3, size);

  // A raindrop is a few millimetres across, which is far under a pixel at any
  // useful distance. Rasterising that honestly gives a flickering dotted mess,
  // so the quad is held at a floor of about one pixel and the opacity is scaled
  // down by exactly the factor it was widened. That keeps the total light the
  // streak contributes correct, and it is what makes distant rain settle into a
  // grey veil instead of a swarm of confetti.
  float worldPerPx = uPixelScale * dist;
  float trueWide = mix(0.006, 0.016, size);
  float wide = max(trueWide, worldPerPx * 1.15);
  vThin = clamp(trueWide / wide, 0.10, 1.0);

  vec3 p = wp + dir * (position.y - 0.5) * len + side * position.x * wide;

  // Rain arrives in curtains, not as a uniform field. A slow noise sheet
  // drifting downwind gates whole swathes of the box, which is most of what
  // sells a squall — and it means the near field breathes as gusts pass.
  vec2 curtainUv = (wp.xz - uWindDir * uTime * 9.0) * 0.0055;
  float curtain = fbm2Tiled(curtainUv, 64.0, 3) * 0.5 + 0.55;
  curtain = smoothstep(0.30, 0.72, curtain + uRain * 0.35);

  // fade at the box edges and kill anything that has fallen into the sea
  float edge = 1.0 - smoothstep(uBox.x * 0.72, uBox.x, length(wp.xz - anchor.xz));
  float above = smoothstep(-0.5, 2.0, wp.y - uSeaLevel);
  vFade = live * edge * above * curtain * clamp(uRain * 1.6, 0.0, 1.0);

  vUv = vec2(position.x, position.y);
  vWorld = wp;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
  if (vFade <= 0.001) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); }
}
`,Zt=`
precision highp float;
precision highp sampler2D;
in vec2 vUv;
in float vFade;
in float vSeed;
in float vThin;
in vec3 vWorld;

uniform sampler2D uEnvMap;
uniform float uEnvMaxLod;
uniform vec3 uSunDir;
uniform vec3 uSunColor;
uniform float uSunIntensity;
uniform vec3 uCamPos;
uniform vec3 uLightningColor;
uniform float uAmbientFlash;
uniform float uDebug;

${V}

layout(location = 0) out vec4 oColor;
layout(location = 1) out vec4 oVelocity;

void main(){
  // cylindrical cross-section: bright core falling off to the edges
  float r = vUv.x * 2.0;
  float body = sqrt(max(1.0 - r * r, 0.0));
  float ends = smoothstep(0.0, 0.12, vUv.y) * (1.0 - smoothstep(0.88, 1.0, vUv.y));
  if (uDebug > 0.5) {
    float ad = vFade * body * ends;
    oColor = vec4(vec3(30.0, 0.0, 30.0) * ad, ad);
    oVelocity = vec4(0.0);
    return;
  }

  // A drop is a lens. It gathers light from a wide cone and concentrates it
  // toward the eye, which is why rain reads bright against a dark sea even
  // under a flat grey sky — the streak is far brighter than the sky behind it.
  vec3 up = vec3(0.0, 1.0, 0.0);
  vec3 look = normalize(vWorld - uCamPos);
  vec3 refr = normalize(mix(look, up, 0.55 + r * 0.25));
  vec3 lens = textureLod(uEnvMap, dirToEquirect(refr), uEnvMaxLod * 0.45).rgb;

  // total internal reflection puts a hard glint on the sun side of the drop
  float glint = pow(max(dot(refr, uSunDir), 0.0), 24.0);
  vec3 col = lens * (1.15 + body * 0.7) + uSunColor * uSunIntensity * glint * 0.9;
  col += uLightningColor * uAmbientFlash * 2.5;

  float a = vFade * body * ends * vThin * 0.7;
  oColor = vec4(col * a, a);
  // leave the velocity/depth buffer alone: these are transparent overlays and
  // should inherit the motion of whatever they are drawn over
  oVelocity = vec4(0.0);
}
`,Qt=class{constructor(t){let n=new se,i=new Float32Array([-.5,0,0,.5,0,0,.5,1,0,-.5,0,0,.5,1,0,-.5,1,0]),a=new Float32Array([0,0,1,0,1,1,0,0,1,1,0,1]);n.setAttribute(`position`,new w(i,3)),n.setAttribute(`uv`,new w(a,2)),this.max=t.rainCount??24e3;let o=new Float32Array(this.max);for(let e=0;e<this.max;e++)o[e]=e;n.setAttribute(`aIndex`,new e(o,1)),n.instanceCount=0,n.boundingSphere=new d(new h,1e6),this.material=new E({name:`Rain`,glslVersion:r,vertexShader:Xt,fragmentShader:Zt,uniforms:{uCamPos:I.uCamPos,uCamFwd:{value:new h(0,0,-1)},uTime:I.uTime,uRain:I.uRain,uWindDir:I.uWindDir,uWindSpeed:I.uWindSpeed,uGustiness:I.uGustiness,uSeaLevel:I.uSeaLevel,uBox:{value:new c(80,52)},uCount:{value:this.max},uStreak:{value:.042},uPixelScale:{value:.002},uEnvMap:I.uEnvMap,uEnvMaxLod:I.uEnvMaxLod,uSunDir:I.uSunDir,uSunColor:I.uSunColor,uSunIntensity:I.uSunIntensity,uLightningColor:I.uLightningColor,uAmbientFlash:I.uAmbientFlash,uDebug:{value:0}},transparent:!0,depthWrite:!1,depthTest:!0,side:2,blending:5,blendSrc:201,blendDst:205}),this.mesh=new p(n,this.material),this.mesh.frustumCulled=!1,this.mesh.renderOrder=6,this.geom=n}setQuality(e){this.max=Math.min(this.max,e.rainCount??this.max),this.budget=e.rainCount??this.max}update(e,t,n){let r=Math.min(this.max,Math.ceil((this.budget??this.max)*Math.min(t*1.2,1)));if(this.geom.instanceCount=r,this.mesh.visible=r>0,r===0)return;e.getWorldDirection(this.material.uniforms.uCamFwd.value);let i=Math.max(n||720,16);this.material.uniforms.uPixelScale.value=2*Math.tan(e.fov*.5*Math.PI/180)/i}},$t=`
precision highp float;
precision highp sampler2D;

uniform sampler2D uPos;      // xyz = world position, w = age
uniform sampler2D uVel;      // xyz = velocity, w = seed
uniform float uDt;
uniform float uTime;
uniform vec3 uCamPos;
uniform float uSprayAmount;
uniform float uRadius;
uniform float uFrame;

${z}
OCEAN_SAMPLE_PLACEHOLDER

in vec2 vUv;
layout(location = 0) out vec4 oPos;
layout(location = 1) out vec4 oVel;

/**
 * Sea surface height under a world xz, including the analytic modifiers.
 * The cascades have no mip chain, so every fetch has to be level 0.
 */
float seaHeight(vec2 xz, out float breaking) {
  float foamHint;
  vec2 q = swirlCoords(xz, uTime);
  vec3 d = oceanDisplacementLod(q, vec3(0.0), foamHint);
  float crest, calm;
  vec3 m = oceanModifiers(xz, uTime, crest, calm);
  // spray is torn where the wind sea breaks; the swell cascade contributes the
  // big plunging crests and the capillary one is far too fine to matter
  vec4 t0 = texture(uOceanTurb0, q / uOceanScales.x);
  vec4 t1 = texture(uOceanTurb1, q / uOceanScales.y);
  breaking = max(max(t1.a, t0.a * 0.7), crest);
  return d.y + m.y + uSeaLevel;
}

void main(){
  vec4 P = texture(uPos, vUv);
  vec4 V = texture(uVel, vUv);
  float age = P.w;
  float seed = V.w;

  // NaN never compares true, so a texel that started as uninitialised garbage
  // would stay "alive" forever with a position that never rasterises.
  bool dead = !(age > 0.0) || any(isnan(P.xyz)) || any(isnan(V.xyz));
  if (!dead) {
    // drag toward the local wind, gravity, and a little turbulent jitter
    vec3 wind = vec3(uWindDir.x, 0.0, uWindDir.y) * uWindSpeed;
    vec3 rel = wind - V.xyz;
    // small droplets couple to the air much faster than large ones
    float drag = mix(0.35, 2.6, seed);
    V.xyz += (rel * drag - vec3(0.0, 9.81, 0.0)) * uDt;
    V.xyz += (hash33(P.xyz * 0.7 + uTime) - 0.5) * uWindSpeed * 0.35 * uDt;
    P.xyz += V.xyz * uDt;
    age -= uDt;

    float breaking;
    float sea = seaHeight(P.xz, breaking);
    if (P.y < sea - 0.15) age = 0.0;
    if (length(P.xz - uCamPos.xz) > uRadius * 1.35) age = 0.0;
    dead = age <= 0.0;
  }

  if (dead) {
    // Look for a breaking crest to be born on. Whitecaps cover a few percent of
    // the sea even in a gale, so a single blind candidate per frame would take
    // a hundred frames to fill the budget; three keeps the refill snappy while
    // the cost stays a fixed handful of taps.
    P = vec4(0.0, -1e6, 0.0, 0.0);
    V = vec4(0.0);
    for (int k = 0; k < 3; k++) {
      vec3 r = hash33(vec3(vUv * 512.0, uFrame * 0.017 + float(k) * 7.31));
      float ang = r.x * 6.2831853;
      // Uniform area sampling puts almost every droplet in the far ring where
      // it is sub-pixel. Bias the radius inward so screen density is even.
      float rad = uRadius * pow(r.y, 1.55) + 4.0;
      vec2 xz = uCamPos.xz + vec2(cos(ang), sin(ang)) * rad;
      float breaking;
      float sea = seaHeight(xz, breaking);

      if (r.z < breaking * uSprayAmount * 2.2) {
        vec3 wind = vec3(uWindDir.x, 0.0, uWindDir.y) * uWindSpeed;
        P = vec4(xz.x, sea + 0.3, xz.y, mix(1.1, 3.4, r.z));
        // torn off the crest: mostly downwind, with an upward kick
        vec3 kick = wind * mix(0.45, 1.05, r.x)
                  + vec3(0.0, 1.0, 0.0) * (3.5 + breaking * 9.0) * mix(0.6, 1.5, r.y);
        // splash out sideways as well, so a crest reads as a bursting sheet
        vec2 lat = vec2(-uWindDir.y, uWindDir.x) * (r.x - 0.5) * uWindSpeed * 0.35;
        V = vec4(kick + vec3(lat.x, 0.0, lat.y), r.y);
        break;
      }
    }
  } else {
    P.w = age;
  }

  oPos = P;
  oVel = V;
}
`,en=`
precision highp float;
precision highp sampler2D;
in vec3 position;
in vec2 aTexel;

uniform mat4 modelViewMatrix;
uniform mat4 projectionMatrix;
uniform sampler2D uPos;
uniform sampler2D uVel;
uniform vec3 uCamPos;
uniform float uSize;
uniform float uDebug;

out vec2 vUv;
out float vAlpha;
out float vSeed;
out vec3 vWorld;

void main(){
  // explicit level: a vertex stage has no derivatives to pick one from
  vec4 P = textureLod(uPos, aTexel, 0.0);
  vec4 V = textureLod(uVel, aTexel, 0.0);
  vUv = position.xy;

  if (uDebug > 1.5) {
    vAlpha = P.w > 0.0 ? 1.0 : 0.0; vSeed = 0.5;
    vec3 c = P.xyz;
    vWorld = c;
    vec3 te = normalize(uCamPos - c);
    vec3 sd = normalize(cross(vec3(0.0, 1.0, 0.0), te));
    vec3 upv = cross(te, sd);
    gl_Position = projectionMatrix * modelViewMatrix
                * vec4(c + sd * position.x * 2.0 + upv * position.y * 2.0, 1.0);
    return;
  }
  vSeed = V.w;

  if (P.w <= 0.0) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); vAlpha = 0.0; return; }

  // fade in as it is torn off, fade out as the droplet evaporates or falls
  float life = clamp(P.w / 2.6, 0.0, 1.0);
  vAlpha = smoothstep(0.0, 0.12, 1.0 - life) * smoothstep(0.0, 0.35, life);

  vec3 toEye = uCamPos - P.xyz;
  float dist = length(toEye);
  toEye /= max(dist, 1e-4);
  vec3 side = normalize(cross(vec3(0.0, 1.0, 0.0), toEye));
  vec3 up = cross(toEye, side);

  // stretch along the direction of travel: fast droplets read as streaks
  float speed = length(V.xyz);
  vec3 dir = V.xyz / max(speed, 1e-4);
  float stretch = 1.0 + clamp(speed * 0.05, 0.0, 2.2);
  vec3 axis = normalize(dir - toEye * dot(dir, toEye) + side * 1e-5);
  vec3 perp = cross(toEye, axis);

  // grow with distance so a far plume keeps a few pixels instead of aliasing
  float s = uSize * mix(0.55, 1.9, vSeed) * (1.0 + dist * 0.018);
  vec3 wp = P.xyz + axis * (position.y * s * stretch) + perp * (position.x * s);

  vWorld = wp;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(wp, 1.0);
}
`,tn=`
precision highp float;
precision highp sampler2D;
in vec2 vUv;
in float vAlpha;
in float vSeed;
in vec3 vWorld;

uniform sampler2D uEnvMap;
uniform float uEnvMaxLod;
uniform vec3 uSunDir;
uniform vec3 uSunColor;
uniform float uSunIntensity;
uniform vec3 uCamPos;
uniform vec3 uLightningColor;
uniform float uAmbientFlash;
uniform float uDebug;

${V}

layout(location = 0) out vec4 oColor;
layout(location = 1) out vec4 oVelocity;

void main(){
  float d = length(vUv);
  if (d > 1.0) discard;
  // soft droplet cluster, denser in the middle
  float a = pow(1.0 - d, 1.6) * vAlpha;
  if (uDebug > 0.5) {
    oColor = vec4(vec3(0.0, 30.0, 10.0) * a, a);
    oVelocity = vec4(0.0);
    return;
  }

  vec3 look = normalize(vWorld - uCamPos);
  // A droplet cloud scatters mostly forward: it lights up when the sun is
  // behind it, which is what makes wind-torn spray glow off a wave crest.
  float mu = dot(look, uSunDir);
  float phase = 0.55 + 1.9 * pow(max(mu, 0.0), 6.0);

  vec3 sky = textureLod(uEnvMap, dirToEquirect(vec3(look.x, abs(look.y) * 0.5 + 0.2, look.z)), uEnvMaxLod * 0.6).rgb;
  vec3 col = sky * 0.85 + uSunColor * uSunIntensity * phase * 0.12;
  col += uLightningColor * uAmbientFlash * 0.5;

  oColor = vec4(col * a, a * 0.85);
  oVelocity = vec4(0.0);
}
`,nn=class{constructor(e,t,n,i,a,o,s){this.renderer=e,this.size=0,this._FullScreenPass=i,this._makeRT=a,this._PingPong=o,this.oceanFFT=t;let c=$t.replace(`OCEAN_SAMPLE_PLACEHOLDER`,s);this.simUniforms={uPos:{value:null},uVel:{value:null},uDt:{value:.016},uTime:I.uTime,uFrame:I.uFrame,uCamPos:I.uCamPos,uSprayAmount:I.uSprayAmount,uRadius:{value:420},...I},t.bind(this.simUniforms),this.simPass=new i(c,this.simUniforms,{name:`spraySim`}),this.material=new E({name:`Spray`,glslVersion:r,vertexShader:en,fragmentShader:tn,uniforms:{uPos:{value:null},uVel:{value:null},uCamPos:I.uCamPos,uSize:{value:.55},uDebug:{value:0},uEnvMap:I.uEnvMap,uEnvMaxLod:I.uEnvMaxLod,uSunDir:I.uSunDir,uSunColor:I.uSunColor,uSunIntensity:I.uSunIntensity,uLightningColor:I.uLightningColor,uAmbientFlash:I.uAmbientFlash},transparent:!0,depthWrite:!1,depthTest:!0,blending:5,blendSrc:201,blendDst:205});let l=new se;l.setAttribute(`position`,new w(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,-1,0,1,1,0,-1,1,0]),3)),l.boundingSphere=new d(new h,1e6),this.geom=l,this.mesh=new p(l,this.material),this.mesh.frustumCulled=!1,this.mesh.renderOrder=7,this.setQuality(n)}setQuality(t){let n=Math.max(8,Math.round(Math.sqrt(t.sprayCount??4096)));if(n===this.size)return;this.size=n,this.state?.dispose(),this.state=new this._PingPong(n,n,{type:g,minFilter:k,magFilter:k,count:2,name:`sprayState`});let r=new Float32Array(n*n*2);for(let e=0,t=0;e<n;e++)for(let i=0;i<n;i++,t+=2)r[t]=(i+.5)/n,r[t+1]=(e+.5)/n;this.geom.setAttribute(`aTexel`,new e(r,2)),this.geom.instanceCount=n*n,this.reset=!0}update(e,t){let n=t>.005;if(this.mesh.visible=n,!n)return;let r=this.state;this.simPass.set(`uPos`,r.read.textures[0]),this.simPass.set(`uVel`,r.read.textures[1]),this.simPass.uniforms.uDt.value=Math.min(e,.05),this.simPass.uniforms.uRadius.value=420,this.simPass.render(this.renderer,r.write),r.swap(),this.material.uniforms.uPos.value=r.read.textures[0],this.material.uniforms.uVel.value=r.read.textures[1]}dispose(){this.state?.dispose(),this.simPass?.dispose()}},rn=`
${z}
${V}
uniform sampler2D uCurrent;
uniform sampler2D uHistory;
uniform sampler2D uVelocity;
uniform vec2 uInvResolution;
uniform vec2 uJitter;
uniform float uBlend;
uniform float uReset;
in vec2 vUv;
layout(location = 0) out vec4 oColor;

vec3 rgbToYcocg(vec3 c){ return vec3(0.25*c.r+0.5*c.g+0.25*c.b, 0.5*c.r-0.5*c.b, -0.25*c.r+0.5*c.g-0.25*c.b); }
vec3 ycocgToRgb(vec3 c){ float t = c.x - c.z; return vec3(t + c.y, c.x + c.z, t - c.y); }

vec3 sampleCatmullRom(sampler2D tex, vec2 uv, vec2 texSize) {
  vec2 samplePos = uv * texSize;
  vec2 texPos1 = floor(samplePos - 0.5) + 0.5;
  vec2 f = samplePos - texPos1;
  vec2 w0 = f * (-0.5 + f * (1.0 - 0.5 * f));
  vec2 w1 = 1.0 + f * f * (-2.5 + 1.5 * f);
  vec2 w2 = f * (0.5 + f * (2.0 - 1.5 * f));
  vec2 w3 = f * f * (-0.5 + 0.5 * f);
  vec2 w12 = w1 + w2;
  vec2 offset12 = w2 / max(w12, vec2(1e-5));
  vec2 texPos0 = (texPos1 - 1.0) / texSize;
  vec2 texPos3 = (texPos1 + 2.0) / texSize;
  vec2 texPos12 = (texPos1 + offset12) / texSize;
  vec3 result = vec3(0.0);
#ifdef LITE
  // Five taps: the four corner samples carry the product of two edge weights,
  // a couple of percent of the filter, and are dropped with the remainder
  // renormalised (the usual games trade for Catmull-Rom history).
  result += texture(tex, vec2(texPos12.x, texPos0.y)).rgb * w12.x * w0.y;
  result += texture(tex, vec2(texPos0.x, texPos12.y)).rgb * w0.x * w12.y;
  result += texture(tex, vec2(texPos12.x, texPos12.y)).rgb * w12.x * w12.y;
  result += texture(tex, vec2(texPos3.x, texPos12.y)).rgb * w3.x * w12.y;
  result += texture(tex, vec2(texPos12.x, texPos3.y)).rgb * w12.x * w3.y;
  float wsum = w12.x * w0.y + w0.x * w12.y + w12.x * w12.y + w3.x * w12.y + w12.x * w3.y;
  result /= max(wsum, 1e-5);
#else
  result += texture(tex, vec2(texPos0.x, texPos0.y)).rgb * w0.x * w0.y;
  result += texture(tex, vec2(texPos12.x, texPos0.y)).rgb * w12.x * w0.y;
  result += texture(tex, vec2(texPos3.x, texPos0.y)).rgb * w3.x * w0.y;
  result += texture(tex, vec2(texPos0.x, texPos12.y)).rgb * w0.x * w12.y;
  result += texture(tex, vec2(texPos12.x, texPos12.y)).rgb * w12.x * w12.y;
  result += texture(tex, vec2(texPos3.x, texPos12.y)).rgb * w3.x * w12.y;
  result += texture(tex, vec2(texPos0.x, texPos3.y)).rgb * w0.x * w3.y;
  result += texture(tex, vec2(texPos12.x, texPos3.y)).rgb * w12.x * w3.y;
  result += texture(tex, vec2(texPos3.x, texPos3.y)).rgb * w3.x * w3.y;
#endif
  return max(result, vec3(0.0));
}

void main(){
  vec2 texSize = 1.0 / uInvResolution;

  // velocity dilation: pick the closest fragment in the neighbourhood
  vec4 v0 = texture(uVelocity, vUv);
  vec2 bestVel = v0.xy;
  float bestDepth = v0.z;
#ifdef LITE
  // A cross instead of the full 3x3: the dilation only has to reach one pixel
  // past a silhouette, which the four edge neighbours do.
  for (int i = 0; i < 4; i++) {
    vec2 o = (i == 0) ? vec2(-1.0, 0.0) : (i == 1) ? vec2(1.0, 0.0) : (i == 2) ? vec2(0.0, -1.0) : vec2(0.0, 1.0);
    vec4 s = texture(uVelocity, vUv + o * uInvResolution);
    if (s.z < bestDepth) { bestDepth = s.z; bestVel = s.xy; }
  }
#else
  for (int y = -1; y <= 1; y++)
  for (int x = -1; x <= 1; x++) {
    if (x == 0 && y == 0) continue;
    vec4 s = texture(uVelocity, vUv + vec2(float(x), float(y)) * uInvResolution);
    if (s.z < bestDepth) { bestDepth = s.z; bestVel = s.xy; }
  }
#endif

  vec3 cur = texture(uCurrent, vUv).rgb;

  vec2 histUv = vUv - bestVel;
  if (uReset > 0.5 || histUv.x < 0.0 || histUv.x > 1.0 || histUv.y < 0.0 || histUv.y > 1.0) {
    oColor = vec4(cur, 1.0);
    return;
  }

  // neighbourhood statistics in YCoCg for variance clipping
  vec3 m1 = vec3(0.0), m2 = vec3(0.0);
  vec3 minC = vec3(1e9), maxC = vec3(-1e9);
  for (int y = -1; y <= 1; y++)
  for (int x = -1; x <= 1; x++) {
    vec3 c = rgbToYcocg(texture(uCurrent, vUv + vec2(float(x), float(y)) * uInvResolution).rgb);
    m1 += c; m2 += c * c;
    minC = min(minC, c); maxC = max(maxC, c);
  }
  vec3 mu = m1 / 9.0;
  vec3 sigma = sqrt(max(m2 / 9.0 - mu * mu, vec3(0.0)));
  float gamma = 1.35;
  vec3 lo = max(mu - gamma * sigma, minC);
  vec3 hi = min(mu + gamma * sigma, maxC);

  vec3 hist = sampleCatmullRom(uHistory, histUv, texSize);
  vec3 histY = rgbToYcocg(hist);
  histY = clamp(histY, lo, hi);
  hist = ycocgToRgb(histY);

  // luminance weighting kills the "flicker then smear" of HDR fireflies
  float lumCur = luminance(cur), lumHist = luminance(hist);
  float wCur = 1.0 / (1.0 + lumCur);
  float wHist = 1.0 / (1.0 + lumHist);
  float blend = uBlend;
  float velLen = length(bestVel * texSize);
  blend = mix(blend, 0.72, clamp(velLen / 22.0, 0.0, 1.0));

  vec3 result = (cur * wCur * blend + hist * wHist * (1.0 - blend)) /
                max(wCur * blend + wHist * (1.0 - blend), 1e-5);
  oColor = vec4(max(result, vec3(0.0)), 1.0);
}
`,an=`
${V}
uniform sampler2D uSrc;
uniform vec2 uInvSrc;
uniform float uFirst;
uniform float uOffset;
in vec2 vUv;
layout(location = 0) out vec4 oColor;
void main(){
  vec4 acc = vec4(0.0);
  for (int y = 0; y < 2; y++)
  for (int x = 0; x < 2; x++) {
    vec2 uv = vUv + (vec2(float(x), float(y)) - 0.5) * uInvSrc * uOffset;
    vec4 s = texture(uSrc, uv);
    if (uFirst > 0.5) acc += vec4(log(clamp(luminance(s.rgb), 3e-4, 6.0e4)));
    else acc += s;
  }
  oColor = acc * 0.25;
}
`,on=`
uniform sampler2D uLum;
uniform sampler2D uPrev;
uniform float uDt;
uniform float uSpeedUp;
uniform float uSpeedDown;
uniform float uCompensation;
uniform float uFixedExposure;
uniform float uFixedExposureMix;
uniform float uMinEV;
uniform float uMaxEV;
uniform float uReset;
in vec2 vUv;
layout(location = 0) out vec4 oColor;
void main(){
  float logLum = texture(uLum, vec2(0.5)).r;
  float avg = exp(logLum);
  // EV100 from average luminance (ISO 100, K = 12.5)
  float ev = log2(max(avg, 1e-4) * 100.0 / 12.5);
  ev = clamp(ev + uCompensation, uMinEV, uMaxEV);
  float automatic=1.0/(1.2*exp2(ev));
  float target = uFixedExposure > 0.0 ? mix(automatic,uFixedExposure,uFixedExposureMix) : automatic;
  float prev = texture(uPrev, vec2(0.5)).r;
  if (uReset > 0.5 || prev <= 0.0) { oColor = vec4(target); return; }
  float speed = (target < prev) ? uSpeedDown : uSpeedUp;
  float v = prev + (target - prev) * (1.0 - exp(-uDt * speed));
  oColor = vec4(v);
}
`,sn=`
${V}
uniform sampler2D uSrc;
uniform vec2 uInvSrc;
uniform float uFirstMip;
uniform float uThreshold;
uniform float uSoftKnee;
in vec2 vUv;
layout(location = 0) out vec4 oColor;

vec3 fetch(vec2 uv){ return texture(uSrc, uv).rgb; }
float karisWeight(vec3 c){ return 1.0 / (1.0 + luminance(c)); }

void main(){
  vec2 t = uInvSrc;
  vec3 a = fetch(vUv + vec2(-2.0, 2.0) * t);
  vec3 b = fetch(vUv + vec2( 0.0, 2.0) * t);
  vec3 c = fetch(vUv + vec2( 2.0, 2.0) * t);
  vec3 d = fetch(vUv + vec2(-2.0, 0.0) * t);
  vec3 e = fetch(vUv);
  vec3 f = fetch(vUv + vec2( 2.0, 0.0) * t);
  vec3 g = fetch(vUv + vec2(-2.0,-2.0) * t);
  vec3 h = fetch(vUv + vec2( 0.0,-2.0) * t);
  vec3 i = fetch(vUv + vec2( 2.0,-2.0) * t);
  vec3 j = fetch(vUv + vec2(-1.0, 1.0) * t);
  vec3 k = fetch(vUv + vec2( 1.0, 1.0) * t);
  vec3 l = fetch(vUv + vec2(-1.0,-1.0) * t);
  vec3 m = fetch(vUv + vec2( 1.0,-1.0) * t);

  vec3 result;
  if (uFirstMip > 0.5) {
    vec3 g0 = (a + b + d + e) * 0.25;
    vec3 g1 = (b + c + e + f) * 0.25;
    vec3 g2 = (d + e + g + h) * 0.25;
    vec3 g3 = (e + f + h + i) * 0.25;
    vec3 g4 = (j + k + l + m) * 0.25;
    float w0 = karisWeight(g0), w1 = karisWeight(g1), w2 = karisWeight(g2), w3 = karisWeight(g3), w4 = karisWeight(g4);
    float wsum = w0 * 0.125 + w1 * 0.125 + w2 * 0.125 + w3 * 0.125 + w4 * 0.5;
    result = (g0 * w0 * 0.125 + g1 * w1 * 0.125 + g2 * w2 * 0.125 + g3 * w3 * 0.125 + g4 * w4 * 0.5) / max(wsum, 1e-5);
    float lum = luminance(result);
    float knee = uThreshold * uSoftKnee + 1e-5;
    float soft = clamp(lum - uThreshold + knee, 0.0, 2.0 * knee);
    soft = soft * soft / (4.0 * knee);
    float contrib = max(soft, lum - uThreshold) / max(lum, 1e-5);
    result *= contrib;
  } else {
    result = e * 0.125;
    result += (a + c + g + i) * 0.03125;
    result += (b + d + f + h) * 0.0625;
    result += (j + k + l + m) * 0.125;
  }
  oColor = vec4(max(result, vec3(0.0)), 1.0);
}
`,cn=`
uniform sampler2D uSrc;
uniform sampler2D uBase;
uniform vec2 uInvSrc;
uniform float uRadius;
in vec2 vUv;
layout(location = 0) out vec4 oColor;
void main(){
  vec2 t = uInvSrc * uRadius;
  vec3 s = texture(uSrc, vUv + vec2(-1, 1) * t).rgb * 1.0;
  s += texture(uSrc, vUv + vec2( 0, 1) * t).rgb * 2.0;
  s += texture(uSrc, vUv + vec2( 1, 1) * t).rgb * 1.0;
  s += texture(uSrc, vUv + vec2(-1, 0) * t).rgb * 2.0;
  s += texture(uSrc, vUv).rgb * 4.0;
  s += texture(uSrc, vUv + vec2( 1, 0) * t).rgb * 2.0;
  s += texture(uSrc, vUv + vec2(-1,-1) * t).rgb * 1.0;
  s += texture(uSrc, vUv + vec2( 0,-1) * t).rgb * 2.0;
  s += texture(uSrc, vUv + vec2( 1,-1) * t).rgb * 1.0;
  s /= 16.0;
  oColor = vec4(texture(uBase, vUv).rgb + s, 1.0);
}
`,ln=`
uniform sampler2D uVelocity;
uniform float uFocusDist;
uniform float uFocalLength;
uniform float uAperture;
uniform float uMaxCoc;
in vec2 vUv;
layout(location = 0) out vec4 oColor;
void main(){
  // anything that did not write a distance is background, i.e. at infinity
  float z = texture(uVelocity, vUv).z;
  if (!(z > 0.0)) z = 1.0e5;
  float f = uFocalLength;
  float s = max(uFocusDist, f * 1.02 + 1e-3);
  float apertureDiameter = f / max(uAperture, 0.7);
  // thin-lens CoC in metres on the sensor, normalised by sensor height (24mm)
  float coc = (apertureDiameter * f * (z - s)) / max(z * (s - f), 1e-6);
  coc = clamp(coc / 0.024, -1.0, 1.0) * uMaxCoc;
  oColor = vec4(coc, abs(coc), z, 1.0);
}
`,un=`
${V}
uniform sampler2D uColor;
uniform sampler2D uCoc;
uniform vec2 uInvResolution;
uniform float uMaxCoc;
uniform float uBokehRotation;
uniform float uBokehBlades;
in vec2 vUv;
layout(location = 0) out vec4 oColor;

const int TAPS = 43;

void main(){
  vec4 cc = texture(uCoc, vUv);
  float coc = cc.x;
  vec3 center = texture(uColor, vUv).rgb;
  float aCoc = abs(coc);
  if (aCoc < 0.0015) { oColor = vec4(center, 1.0); return; }

  float radius = aCoc * uMaxCoc;
  vec3 acc = center / (1.0 + luminance(center));
  float wsum = 1.0 / (1.0 + luminance(center));

  float golden = 2.39996323;
  for (int i = 1; i < TAPS; i++) {
    float fi = float(i);
    float r = sqrt(fi / float(TAPS - 1));
    float ang = fi * golden + uBokehRotation;
    // slight aperture-blade polygonalisation
    float blade = cos(PI_S / uBokehBlades) / max(cos(mod(ang, TAU_S / uBokehBlades) - PI_S / uBokehBlades), 1e-3);
    vec2 off = vec2(cos(ang), sin(ang)) * r * blade * radius;
    vec2 uv = vUv + off * uInvResolution;
    vec4 sc = texture(uCoc, uv);
    vec3 s = texture(uColor, uv).rgb;
    // reject background samples bleeding onto sharp foreground
    float sampleR = abs(sc.x) * uMaxCoc;
    float w = clamp((sampleR - length(off) + 1.0) * 0.5, 0.0, 1.0);
    if (sc.x < 0.0 && coc > 0.0) w *= 0.15;
    w /= (1.0 + luminance(s));
    acc += s * w;
    wsum += w;
  }
  oColor = vec4(acc / max(wsum, 1e-5), 1.0);
}
`,dn=`
uniform sampler2D uSharp;
uniform sampler2D uBlur;
uniform sampler2D uCoc;
uniform vec2 uInvResolution;
in vec2 vUv;
layout(location = 0) out vec4 oColor;
void main(){
  vec3 sharp = texture(uSharp, vUv).rgb;
  // 4-tap tent on the half-res bokeh buffer hides its resolution
  vec2 o = uInvResolution;
  vec3 blur = texture(uBlur, vUv + vec2(-o.x, -o.y)).rgb
            + texture(uBlur, vUv + vec2( o.x, -o.y)).rgb
            + texture(uBlur, vUv + vec2(-o.x,  o.y)).rgb
            + texture(uBlur, vUv + vec2( o.x,  o.y)).rgb;
  blur *= 0.25;
  float coc = abs(texture(uCoc, vUv).x);
  float t = smoothstep(0.012, 0.16, coc);
  oColor = vec4(mix(sharp, blur, t), 1.0);
}
`,fn=`
${z}
uniform sampler2D uColor;
uniform sampler2D uVelocity;
uniform vec2 uInvResolution;
uniform float uStrength;
uniform float uFrame;
uniform float uMaxRadius;
in vec2 vUv;
layout(location = 0) out vec4 oColor;

const int MB_TAPS = 13;

void main(){
  vec2 texSize = 1.0 / uInvResolution;
  vec2 vel = texture(uVelocity, vUv).xy * uStrength;
  // dilate
  for (int i = -2; i <= 2; i++) {
    vec2 o = vec2(float(i)) * uInvResolution * 3.0;
    vec2 v = texture(uVelocity, vUv + o).xy * uStrength;
    if (dot(v, v) > dot(vel, vel)) vel = v;
    v = texture(uVelocity, vUv + o.yx).xy * uStrength;
    if (dot(v, v) > dot(vel, vel)) vel = v;
  }
  float lenPx = length(vel * texSize);
  if (lenPx < 0.6) { oColor = texture(uColor, vUv); return; }
  float scale = min(1.0, uMaxRadius / lenPx);
  vel *= scale;

  float jitter = ignTemporal(gl_FragCoord.xy, uFrame) - 0.5;
  vec3 acc = vec3(0.0);
  float wsum = 0.0;
  for (int i = 0; i < MB_TAPS; i++) {
    float t = (float(i) + 0.5 + jitter) / float(MB_TAPS) - 0.5;
    vec2 uv = vUv - vel * t;
    float w = 1.0;
    acc += texture(uColor, clamp(uv, vec2(0.0), vec2(1.0))).rgb * w;
    wsum += w;
  }
  oColor = vec4(acc / wsum, 1.0);
}
`,pn=`
${V}
${z}
uniform sampler2D uColor;
uniform sampler2D uBloom;
uniform sampler2D uExposure;
uniform vec2 uResolution;
uniform float uBloomStrength;
uniform float uTime;
uniform float uFrame;
uniform float uVignette;
uniform float uGrain;
uniform float uChromatic;
uniform float uSaturation;
uniform float uContrast;
uniform float uLift;
uniform float uWetLens;
uniform float uRainStreaks;
uniform float uFlash;
uniform vec3 uFlashColor;
uniform float uTonemapMode;
uniform float uExposureBias;
uniform float uDebugPass;
// Submarine mode (game): fog by the velocity buffer's view distance toward the
// water colour. Uniform-gated; costs nothing on the surface.
uniform sampler2D uVelocity;
uniform mat4 uInvViewProj;
uniform vec3 uCamPos;
uniform float uSeaLevel;
uniform sampler2D uEnvMap;
uniform float uEnvMaxLod;
uniform float uSubmerged;
uniform vec4 uSubFog;
uniform vec3 uSubAbsorb;
in vec2 vUv;
layout(location = 0) out vec4 oColor;

vec3 sampleChromatic(vec2 uv, float amount) {
  vec2 c = uv - 0.5;
  float r2 = dot(c, c);
  vec2 dir = c * (r2 * amount * 0.006);
  vec3 col;
  col.r = texture(uColor, uv - dir * 1.0).r;
  col.g = texture(uColor, uv).g;
  col.b = texture(uColor, uv + dir * 1.0).b;
  return col;
}

// procedural lens dirt / water beading
float lensDirt(vec2 uv) {
  float d = 0.0;
  d += smoothstep(0.55, 1.0, fbm2Tiled(uv * 6.0, 6.0, 4)) * 0.6;
  d += (1.0 - worley2Tiled(uv * vec2(1.0, uResolution.y / uResolution.x) * 3.0, 8.0)) * 0.35;
  d += smoothstep(0.7, 1.0, vnoise2(uv * 22.0)) * 0.25;
  return clamp(d, 0.0, 1.0);
}

void main(){
  if (uDebugPass > 0.5) {
    oColor = vec4(linearToSrgb(max(texture(uColor, vUv).rgb, vec3(0.0))), 1.0);
    return;
  }
  float exposure = texture(uExposure, vec2(0.5)).r * uExposureBias;

  // A real branch, not a select: with the fetches in both arms of a ternary the
  // HLSL compiler is free to issue all four taps and pick afterwards.
  vec3 col;
  if (uChromatic > 0.0001) col = sampleChromatic(vUv, uChromatic);
  else col = texture(uColor, vUv).rgb;

  // The dirt mask is thirty-odd hashes of procedural noise per pixel and it is
  // multiplied by uWetLens, which is zero except for a few seconds after the
  // lens has been under water. Only evaluate it when it can change the pixel;
  // the result is identical, dirt * 0 being 0.
  if (uBloomStrength > 0.0) {
    vec3 bloom = texture(uBloom, vUv).rgb;
    float dirt = uWetLens > 0.0001 ? lensDirt(vUv) : 0.0;
    col += bloom * uBloomStrength * (1.0 + dirt * uWetLens * 3.0);
  }

  if (uSubmerged > 0.5) {
    // Every pass writes its linear view distance to velocity.z (sky = 40 km),
    // so one exponential here fogs the seabed, the props, the ceiling and the
    // sky alike. The fog colour is in scene radiance, hence before exposure.
    float dist = texture(uVelocity, vUv).z;
    vec4 far = uInvViewProj * vec4(vUv * 2.0 - 1.0, 1.0, 1.0);
    vec3 dir = normalize(far.xyz / far.w - uCamPos);
    vec3 fogCol = subFogRadiance(uSubFog, uSubAbsorb, subAmbient(uEnvMap, uEnvMaxLod), uSeaLevel - uCamPos.y, dir.y);
    col = mix(col, fogCol, 1.0 - exp(-max(dist, 0.0) * uSubFog.w));
  }

  col *= exposure;
  col += uFlash * uFlashColor * exposure;

  // ---- grade
  col = max(col, vec3(0.0));
  float lum = luminance(col);
  col = mix(vec3(lum), col, uSaturation);
  col = (col - 0.5) * uContrast + 0.5 + uLift;
  col = max(col, vec3(0.0));

  // ---- tonemap (returns display-linear 0..1)
  vec3 mapped;
  if (uTonemapMode < 0.5) {
    mapped = agx(col);
    mapped = agxLook(mapped, 1.0, vec3(1.0), vec3(1.04, 1.01, 1.0), 0.0);
    mapped = agxEotf(mapped);
    // AgX's contrast curve is display-encoded; linearise before the OETF
    mapped = pow(max(mapped, vec3(0.0)), vec3(2.2));
  } else {
    mapped = acesFitted(col);
  }
  mapped = clamp(mapped, 0.0, 1.0);

  // ---- vignette
  vec2 vc = (vUv - 0.5) * vec2(uResolution.x / uResolution.y, 1.0);
  float v = 1.0 - uVignette * dot(vc, vc) * 1.1;
  mapped *= clamp(v, 0.0, 1.0);

  vec3 srgb = linearToSrgb(max(mapped, vec3(0.0)));

  // ---- film grain (luma-dependent) + 8-bit dither
  float g = ignTemporal(gl_FragCoord.xy, uFrame) - 0.5;
  srgb += g * uGrain * mix(1.0, 0.3, luminance(srgb));
  srgb += (hash12(gl_FragCoord.xy + uFrame) - 0.5) / 255.0;

  oColor = vec4(clamp(srgb, 0.0, 1.0), 1.0);
}
`,mn=`
uniform sampler2D uSrc;
uniform vec2 uInvResolution;
uniform float uSharpness;
in vec2 vUv;
layout(location = 0) out vec4 oColor;
void main(){
  vec2 t = uInvResolution;
  vec3 a = texture(uSrc, vUv + vec2(0.0, -t.y)).rgb;
  vec3 b = texture(uSrc, vUv + vec2(-t.x, 0.0)).rgb;
  vec3 c = texture(uSrc, vUv).rgb;
  vec3 d = texture(uSrc, vUv + vec2(t.x, 0.0)).rgb;
  vec3 e = texture(uSrc, vUv + vec2(0.0, t.y)).rgb;
  vec3 mn = min(min(min(a, b), min(d, e)), c);
  vec3 mx = max(max(max(a, b), max(d, e)), c);
  vec3 amp = clamp(min(mn, 1.0 - mx) / max(mx, vec3(1e-4)), 0.0, 1.0);
  amp = sqrt(amp);
  vec3 w = -amp * (uSharpness * 0.2 + 0.03);
  vec3 res = (c + (a + b + d + e) * w) / (1.0 + 4.0 * w);
  oColor = vec4(clamp(res, 0.0, 1.0), 1.0);
}
`,hn=[[.5,.333333],[.25,.666667],[.75,.111111],[.125,.444444],[.625,.777778],[.375,.222222],[.875,.555556],[.0625,.888889],[.5625,.037037],[.3125,.37037],[.8125,.703704],[.1875,.148148],[.6875,.481481],[.4375,.814815],[.9375,.259259],[.03125,.592593]],gn=class{constructor(e,t,n,r={}){this.renderer=e,this.width=t,this.height=n,this.frame=0,this.lite=!!r.lite,this.settings={taa:!0,taaBlend:.1,bloom:!0,bloomStrength:.055,bloomThreshold:1.1,bloomRadius:1.15,dof:!0,focusDistance:60,focalLength:.055,aperture:2.2,maxCoc:22,motionBlur:!0,motionBlurStrength:.55,exposureCompensation:-.5,exposureSpeedUp:1.4,exposureSpeedDown:.7,vignette:.42,grain:.022,chromatic:.55,saturation:1.06,contrast:1.04,lift:0,wetLens:0,flash:0,tonemap:0,exposureBias:1,fixedExposure:0,fixedExposureMix:1,sharpen:.45},this.lite&&(this.settings.dof=!1,this.settings.motionBlur=!1),this.flashColor=new h(.8,.88,1),this._build(t,n)}_build(e,t){let n={type:u};this.taaHistory=new ke(e,t,{...n,name:`taaHist`}),this.sceneResolved=R(e,t,{...n,name:`resolved`}),this.dofW=Math.max(2,e>>1),this.dofH=Math.max(2,t>>1),this.lite?this.tmpA=this.tmpB=this.cocRT=this.dofRT=null:(this.tmpA=R(e,t,{...n,name:`tmpA`}),this.tmpB=R(e,t,{...n,name:`tmpB`}),this.cocRT=R(e,t,{...n,name:`coc`,minFilter:_}),this.dofRT=R(this.dofW,this.dofH,{...n,name:`dof`})),this.ldrRT=R(e,t,{type:i,name:`ldr`}),this.lumChain=[];let r=Math.max(1,Math.floor(e/8)),a=Math.max(1,Math.floor(t/8));for(;this.lumChain.push(R(r,a,{type:g,minFilter:_,name:`lum${r}`})),r!==1||a!==1;)r=Math.max(1,r>>2),a=Math.max(1,a>>2);this.exposureRT||=new ke(1,1,{type:g,minFilter:k,magFilter:k,name:`exposure`}),this.bloomChain=[];let o=e>>1,s=t>>1;for(let e=0;e<7&&o>4&&s>4;e++)this.bloomChain.push(R(o,s,{...n,name:`bloom${e}`})),o=Math.max(1,o>>1),s=Math.max(1,s>>1);this.bloomUp=this.bloomChain.map((e,t)=>R(e.width,e.height,{...n,name:`bloomUp${t}`})),this.passes||(this.passes={taa:new L(rn,{uCurrent:{value:null},uHistory:{value:null},uVelocity:{value:null},uInvResolution:{value:new c},uJitter:{value:new c},uBlend:{value:.1},uReset:{value:1}},{name:`taa`}),lumDown:new L(an,{uSrc:{value:null},uInvSrc:{value:new c},uFirst:{value:0},uOffset:{value:1}},{name:`lumDown`}),exposure:new L(on,{uLum:{value:null},uPrev:{value:null},uDt:{value:.016},uSpeedUp:{value:1.4},uSpeedDown:{value:.7},uCompensation:{value:.4},uMinEV:{value:-5},uMaxEV:{value:17},uReset:{value:1},uFixedExposure:{value:0},uFixedExposureMix:{value:1}},{name:`exposure`}),bloomDown:new L(sn,{uSrc:{value:null},uInvSrc:{value:new c},uFirstMip:{value:0},uThreshold:{value:1},uSoftKnee:{value:.6}},{name:`bloomDown`}),bloomUp:new L(cn,{uSrc:{value:null},uBase:{value:null},uInvSrc:{value:new c},uRadius:{value:1}},{name:`bloomUp`}),coc:new L(ln,{uVelocity:{value:null},uFocusDist:{value:50},uFocalLength:{value:.05},uAperture:{value:2.8},uMaxCoc:{value:1}},{name:`coc`}),dof:new L(un,{uColor:{value:null},uCoc:{value:null},uInvResolution:{value:new c},uMaxCoc:{value:20},uBokehRotation:{value:0},uBokehBlades:{value:7}},{name:`dof`}),dofComposite:new L(dn,{uSharp:{value:null},uBlur:{value:null},uCoc:{value:null},uInvResolution:{value:new c}},{name:`dofComposite`}),motionBlur:new L(fn,{uColor:{value:null},uVelocity:{value:null},uInvResolution:{value:new c},uStrength:{value:.5},uFrame:{value:0},uMaxRadius:{value:48}},{name:`motionBlur`}),composite:new L(pn,{uColor:{value:null},uBloom:{value:null},uExposure:{value:null},uResolution:{value:new c},uBloomStrength:{value:.06},uTime:{value:0},uFrame:{value:0},uVignette:{value:.4},uGrain:{value:.02},uChromatic:{value:.5},uSaturation:{value:1.05},uContrast:{value:1.03},uLift:{value:0},uWetLens:{value:0},uRainStreaks:{value:0},uFlash:{value:0},uFlashColor:{value:this.flashColor},uTonemapMode:{value:0},uExposureBias:{value:1},uDebugPass:{value:0},uVelocity:{value:null},uInvViewProj:I.uInvViewProj,uCamPos:I.uCamPos,uSeaLevel:I.uSeaLevel,uEnvMap:I.uEnvMap,uEnvMaxLod:I.uEnvMaxLod,uSubmerged:I.uSubmerged,uSubFog:I.uSubFog,uSubAbsorb:I.uSubAbsorb},{name:`composite`}),cas:new L(mn,{uSrc:{value:null},uInvResolution:{value:new c},uSharpness:{value:.5}},{name:`cas`})},this.lite&&this.passes.taa.define(`LITE`,1)),this.reset=!0}setSize(e,t){(e!==this.width||t!==this.height)&&(this.width=e,this.height=t,[this.sceneResolved,this.tmpA,this.tmpB,this.cocRT,this.dofRT,this.ldrRT].forEach(e=>e&&e.dispose()),this.taaHistory.dispose(),this.lumChain.forEach(e=>e.dispose()),this.bloomChain.forEach(e=>e.dispose()),this.bloomUp.forEach(e=>e.dispose()),this._build(e,t))}getJitter(e){let[t,n]=hn[e%hn.length];return[(t-.5)*2/this.width,(n-.5)*2/this.height]}render(e,t,n=null){let r=this.renderer,i=this.settings,a=this.passes,o=this.width,s=this.height,c=[1/o,1/s];this.frame++;let l;i.taa?(a.taa.set(`uCurrent`,e).set(`uHistory`,this.taaHistory.read.texture).set(`uVelocity`,t).set(`uBlend`,i.taaBlend).set(`uReset`,+!!this.reset),a.taa.uniforms.uInvResolution.value.set(c[0],c[1]),a.taa.render(r,this.taaHistory.write),this.taaHistory.swap(),l=this.taaHistory.read.texture):l=e,a.lumDown.set(`uSrc`,l).set(`uFirst`,1).set(`uOffset`,4),a.lumDown.uniforms.uInvSrc.value.set(c[0],c[1]),a.lumDown.render(r,this.lumChain[0]);for(let e=1;e<this.lumChain.length;e++){let t=this.lumChain[e-1];a.lumDown.set(`uSrc`,t.texture).set(`uFirst`,0).set(`uOffset`,2),a.lumDown.uniforms.uInvSrc.value.set(1/t.width,1/t.height),a.lumDown.render(r,this.lumChain[e])}a.exposure.set(`uLum`,this.lumChain[this.lumChain.length-1].texture).set(`uPrev`,this.exposureRT.read.texture).set(`uDt`,Math.min(I.uDt.value,.1)).set(`uSpeedUp`,i.exposureSpeedUp).set(`uSpeedDown`,i.exposureSpeedDown).set(`uCompensation`,i.exposureCompensation).set(`uFixedExposure`,i.fixedExposure||0).set(`uFixedExposureMix`,i.fixedExposureMix??1).set(`uReset`,+!!this.reset),a.exposure.render(r,this.exposureRT.write),this.exposureRT.swap(),i.motionBlur&&i.motionBlurStrength>.001&&this.tmpA&&(a.motionBlur.set(`uColor`,l).set(`uVelocity`,t).set(`uStrength`,i.motionBlurStrength).set(`uFrame`,this.frame),a.motionBlur.uniforms.uInvResolution.value.set(c[0],c[1]),a.motionBlur.render(r,this.tmpA),l=this.tmpA.texture),i.dof&&this.cocRT&&(a.coc.set(`uVelocity`,t).set(`uFocusDist`,i.focusDistance).set(`uFocalLength`,i.focalLength).set(`uAperture`,i.aperture).set(`uMaxCoc`,1),a.coc.render(r,this.cocRT),a.dof.set(`uColor`,l).set(`uCoc`,this.cocRT.texture).set(`uMaxCoc`,i.maxCoc*(s/1080)*.5).set(`uBokehRotation`,this.frame*.31),a.dof.uniforms.uInvResolution.value.set(1/this.dofW,1/this.dofH),a.dof.render(r,this.dofRT),a.dofComposite.set(`uSharp`,l).set(`uBlur`,this.dofRT.texture).set(`uCoc`,this.cocRT.texture),a.dofComposite.uniforms.uInvResolution.value.set(1/this.dofW,1/this.dofH),a.dofComposite.render(r,this.tmpB),l=this.tmpB.texture);let u=null;if(i.bloom&&this.bloomChain.length){for(let e=0;e<this.bloomChain.length;e++){let t=e===0?l:this.bloomChain[e-1].texture,n=e===0?o:this.bloomChain[e-1].width,c=e===0?s:this.bloomChain[e-1].height;a.bloomDown.set(`uSrc`,t).set(`uFirstMip`,+(e===0)).set(`uThreshold`,i.bloomThreshold),a.bloomDown.uniforms.uInvSrc.value.set(1/n,1/c),a.bloomDown.render(r,this.bloomChain[e])}let e=this.bloomChain.length-1;a.bloomUp.set(`uSrc`,this.bloomChain[e].texture).set(`uBase`,this.bloomChain[e].texture).set(`uRadius`,0),a.bloomUp.uniforms.uInvSrc.value.set(1/this.bloomChain[e].width,1/this.bloomChain[e].height),a.bloomUp.render(r,this.bloomUp[e]);for(let t=e-1;t>=0;t--)a.bloomUp.set(`uSrc`,this.bloomUp[t+1].texture).set(`uBase`,this.bloomChain[t].texture).set(`uRadius`,i.bloomRadius),a.bloomUp.uniforms.uInvSrc.value.set(1/this.bloomUp[t+1].width,1/this.bloomUp[t+1].height),a.bloomUp.render(r,this.bloomUp[t]);u=this.bloomUp[0].texture}let d=a.composite;d.set(`uColor`,l).set(`uBloom`,u||this.bloomChain[0]?.texture||l).set(`uExposure`,this.exposureRT.read.texture).set(`uBloomStrength`,u?i.bloomStrength:0).set(`uTime`,I.uTime.value).set(`uFrame`,this.frame).set(`uVignette`,i.vignette).set(`uGrain`,i.grain).set(`uChromatic`,i.chromatic).set(`uSaturation`,i.saturation).set(`uContrast`,i.contrast).set(`uLift`,i.lift).set(`uWetLens`,i.wetLens).set(`uFlash`,i.flash).set(`uTonemapMode`,i.tonemap).set(`uExposureBias`,i.exposureBias).set(`uDebugPass`,+!!i.debugPassthrough).set(`uVelocity`,t),d.uniforms.uResolution.value.set(o,s),d.uniforms.uFlashColor.value.copy(this.flashColor),i.sharpen>.001?(d.render(r,this.ldrRT),a.cas.set(`uSrc`,this.ldrRT.texture).set(`uSharpness`,i.sharpen),a.cas.uniforms.uInvResolution.value.set(c[0],c[1]),a.cas.render(r,n)):d.render(r,n),this.reset=!1}},U=new h,_n=new C,vn=new x,yn=new h(0,1,0);function bn(e,t){return(Math.sin(e*1.13+t*12.9898)*.5+Math.sin(e*2.31+t*78.233)*.28+Math.sin(e*4.77+t*43.512)*.14+Math.sin(e*9.13+t*19.371)*.07)/.99}var xn=class{constructor(e){this.camera=new te(38,e,.25,1e5),this.camera.position.set(0,14,60),this.target=new h(0,2,0),this.free=!1,this.shot=null,this.shotTime=0,this.shotIndex=0,this.shake=1,this.shakeBoost=0,this.focusDistance=60,this.focusTarget=60,this.fovTarget=38,this.roll=0,this.rollTarget=0,this._pos=new h().copy(this.camera.position),this._look=new h().copy(this.target),this._smoothPos=new h().copy(this.camera.position),this._smoothLook=new h().copy(this.target),this._first=!0,this.keys=new Set,this.yaw=0,this.pitch=0,this.freeSpeed=40,this.sensitivity=.0022,this.invertY=!1,this._dragging=!1,this._locked=!1,this._vel=new h,this._freePos=new h().copy(this.camera.position),this._lastCamPos=new h().copy(this.camera.position),this._touches=new Map,this._pinchDist=0,this.freeFov=55,this.minFov=9,this.maxFov=90,this.seaLevelFn=()=>0,this.eventFloorFn=()=>0,this.waveFloor=0,this.onLockChange=null}get pointerLocked(){return this._locked}requestPointerLock(){let e=this._dom;if(!(!e||!e.requestPointerLock))try{let t=e.requestPointerLock();t&&typeof t.catch==`function`&&t.catch(()=>{})}catch{}}attachInput(e){this._dom=e;let t=(e,t)=>{this.yaw-=e*this.sensitivity;let n=this.invertY?-1:1;this.pitch=b.clamp(this.pitch-t*this.sensitivity*n,-1.52,1.52)};document.addEventListener(`pointerlockchange`,()=>{this._locked=document.pointerLockElement===e,this.onLockChange?.(this._locked)}),e.addEventListener(`pointerdown`,t=>{if(this.free){if(t.pointerType===`touch`){this._touches.set(t.pointerId,{x:t.clientX,y:t.clientY});return}!this._locked&&!this.diveController&&this.requestPointerLock(),this._dragging=!0;try{e.setPointerCapture(t.pointerId)}catch{}}});let n=t=>{this._touches.delete(t.pointerId),this._touches.size<2&&(this._pinchDist=0),this._dragging=!1;try{e.releasePointerCapture(t.pointerId)}catch{}};e.addEventListener(`pointerup`,n),e.addEventListener(`pointercancel`,n),e.addEventListener(`pointermove`,e=>{if(this.free){if(e.pointerType===`touch`){let n=this._touches.get(e.pointerId);if(!n)return;if(this._touches.set(e.pointerId,{x:e.clientX,y:e.clientY}),this._touches.size>=2){let e=[...this._touches.values()],t=Math.hypot(e[0].x-e[1].x,e[0].y-e[1].y);this._pinchDist>0&&this.zoomBy(this._pinchDist/Math.max(t,1)),this._pinchDist=t}else t(e.clientX-n.x,e.clientY-n.y);return}(this._locked||this._dragging)&&t(e.movementX,e.movementY)}}),window.addEventListener(`wheel`,e=>{if(this.free){for(let t=e.target;t&&t!==document.body;t=t.parentElement)if(t.scrollHeight>t.clientHeight+2){let e=getComputedStyle(t).overflowY;if(e===`auto`||e===`scroll`)return}e.preventDefault(),e.ctrlKey||e.altKey?this.freeSpeed=b.clamp(this.freeSpeed*(e.deltaY>0?.84:1.19),.5,6e3):this.zoomBy(e.deltaY>0?1.11:1/1.11)}},{passive:!1}),window.addEventListener(`keydown`,e=>{e.target?.matches?.(`input,select,textarea`)||document.querySelector(`dialog[open]`)||e.target?.matches?.(`button`)&&[`Space`,`Enter`].includes(e.code)||(this.keys.add(e.code),this.free&&[`Space`,`ArrowUp`,`ArrowDown`,`ArrowLeft`,`ArrowRight`].includes(e.code)&&e.preventDefault())}),window.addEventListener(`keyup`,e=>this.keys.delete(e.code)),window.addEventListener(`blur`,()=>this.keys.clear())}riseTo(e,t=6){this._vantage={y:e,hold:t},this._ceiling=null}dropTo(e,t=6){this._ceiling={y:e,hold:t},this._vantage=null}zoomBy(e){this.freeFov=b.clamp(this.freeFov*e,this.minFov,this.maxFov),this.free&&(this.fovTarget=this.freeFov)}setZoom(e){this.freeFov=b.clamp(e,this.minFov,this.maxFov),this.free&&(this.fovTarget=this.freeFov)}aimPoint(e=700){let t=this.camera;U.set(0,0,-1).applyQuaternion(t.quaternion);let n=t.position,r=n.x,i=n.z,a=e,o=!1;for(let e=0;e<2;e++){let e=this.seaLevelFn(r,i)+this.eventFloorFn(r,i),t=n.y-e;if(U.y>=-.02||t<=.5){o=!1;break}a=Math.min(t/-U.y,26e3),r=n.x+U.x*a,i=n.z+U.z*a,o=!0}if(o)return{x:r,z:i,dist:a};let s=Math.hypot(U.x,U.z)||1e-4;return{x:n.x+U.x/s*e,z:n.z+U.z/s*e,dist:e}}setFree(e){if(this.free=e,e){let e=this.camera.getWorldDirection(U);this.yaw=Math.atan2(-e.x,-e.z),this.pitch=Math.asin(b.clamp(e.y,-1,1)),this._vel.set(0,0,0),this._freePos.copy(this.camera.position),this._lastCamPos.copy(this.camera.position),this._floor=void 0,this.freeFov=b.clamp(this.camera.fov,this.minFov,this.maxFov),this.fovTarget=this.freeFov}else document.pointerLockElement&&document.exitPointerLock();this._first=!0}playShot(e){this.shot=e,this.shotTime=0,this.shotIndex++,e.fov&&(this.fovTarget=e.fov),this.shake=e.shake===void 0?1:e.shake,this.rollTarget=e.roll||0,e.cut!==!1&&(this._first=!0)}_evalShot(e,t,n){let r=this.shot,i=r.ease?r.ease(e):e,a=r.center||{x:0,z:0};switch(r.type){case`orbit`:{let e=(r.angle0||0)+(r.angleSpan||Math.PI*.6)*i,o=b.lerp(r.radius0??120,r.radius1??90,i),s=b.lerp(r.height0??25,r.height1??18,i);t.set(a.x+Math.cos(e)*o,s,a.z+Math.sin(e)*o),n.set(a.x+(r.lookOffset?.x||0),r.lookY??4,a.z+(r.lookOffset?.z||0));break}case`dolly`:t.lerpVectors(r.from,r.to,i),r.lookFrom&&r.lookTo?n.lerpVectors(r.lookFrom,r.lookTo,i):n.copy(r.lookAt||this.target);break;case`crane`:{let e=(r.angle0||0)+(r.angleSpan||.4)*i,o=b.lerp(r.radius0??60,r.radius1??60,i),s=b.lerp(r.height0??3,r.height1??220,i**+(r.heightEase??1.7));t.set(a.x+Math.cos(e)*o,s,a.z+Math.sin(e)*o),n.set(a.x,b.lerp(r.lookY0??2,r.lookY1??-30,i),a.z);break}case`skim`:{let e=r.dir||{x:0,z:-1},i=(r.speed??26)*this.shotTime;t.set(a.x+e.x*i,r.height??2.4,a.z+e.z*i);let o=r.lookAhead??60;n.set(t.x+e.x*o,r.lookY??3,t.z+e.z*o);break}case`chase`:{let e=r.follow?r.follow(this.shotTime):{x:0,y:0,z:0},i=r.offset||{x:0,y:40,z:120};t.set(e.x+i.x,i.y,e.z+i.z),n.set(e.x,e.y||0,e.z);break}case`static`:{let e=r.drift??1;t.copy(r.pos),t.x+=Math.sin(this.shotTime*.11)*e,t.y+=Math.sin(this.shotTime*.17+1)*e*.35,n.copy(r.lookAt);break}case`underwater`:{let e=r.dir||{x:0,z:-1},o=(r.speed??5)*this.shotTime;t.set(a.x+e.x*o,b.lerp(r.depth0??-8,r.depth1??-1.2,i),a.z+e.z*o),n.set(t.x+e.x*30,b.lerp(r.lookY0??-2,r.lookY1??22,i),t.z+e.z*30);break}default:t.copy(this.camera.position),n.copy(this.target)}}update(e,t){let n=this.camera;if(this.freeze)return;if(this.diveController&&!this.free){this.diveController.updateCamera(e,t);return}if(this.free){n.position.distanceToSquared(this._lastCamPos)>.01&&this._freePos.copy(n.position);let r=this.keys,i=r.has(`ShiftLeft`)||r.has(`ShiftRight`)?5:1,a=r.has(`ControlLeft`)||r.has(`ControlRight`)?.18:1,o=Math.tan(n.fov*.5*Math.PI/180)/Math.tan(27.5*Math.PI/180),s=this.freeSpeed*i*a*b.clamp(o,.12,1.6),c=Math.cos(this.pitch),l=U.set(-Math.sin(this.yaw)*c,Math.sin(this.pitch),-Math.cos(this.yaw)*c).clone(),u=new h().crossVectors(l,yn).normalize(),d=new h;(r.has(`KeyW`)||r.has(`ArrowUp`))&&d.add(l),(r.has(`KeyS`)||r.has(`ArrowDown`))&&d.sub(l),(r.has(`KeyD`)||r.has(`ArrowRight`))&&d.add(u),(r.has(`KeyA`)||r.has(`ArrowLeft`))&&d.sub(u),(r.has(`KeyE`)||r.has(`Space`))&&d.add(yn),r.has(`KeyQ`)&&d.sub(yn),d.lengthSq()>0&&d.normalize().multiplyScalar(s);let f=this._freePos,p=1-Math.exp(-e*(d.lengthSq()>0?9:6));if(this._vel.lerp(d,p),f.addScaledVector(this._vel,e),this.diveController)this.diveController.applyFlow?.(f,e),this.diveController.constrain(f);else{let t=this.seaLevelFn(f.x,f.z)+this.eventFloorFn(f.x,f.z)+1.6+this.waveFloor,n=this._vantage;n&&(n.hold-=e,n.hold<=0||f.y>n.y+40?this._vantage=null:t=Math.max(t,n.y));let i=this._ceiling;if(i){if(i.hold-=e,i.hold<=0||r.has(`Space`)||r.has(`KeyE`))this._ceiling=null;else{let n=Math.max(i.y+t,t);f.y>n&&(f.y+=(n-f.y)*(1-Math.exp(-e*1.3)))}}let a=this._floor??t,o=f.y<=a+3,s=t>a?6:1.2;this._floor=b.lerp(a,t,1-Math.exp(-e*s)),this._floor=Math.max(this._floor,this.seaLevelFn(f.x,f.z)+this.eventFloorFn(f.x,f.z)+1.2),o&&this._floor<a&&this._vel.y<=0&&(f.y=Math.max(this._floor,f.y+(this._floor-a))),f.y<this._floor&&(f.y=this._floor,this._vel.y<0&&(this._vel.y=0))}let m=this.shakeBoost*.5;n.position.copy(f).add(U.set(bn(t*.7,7),bn(t*.9,8),bn(t*.6,9)).multiplyScalar(m)),this.shakeBoost*=Math.exp(-e*1.6),vn.lookAt(n.position,U.copy(n.position).add(l),yn),n.quaternion.setFromRotationMatrix(vn);let g=this.aimPoint(900);this._smoothLook.set(g.x,this.seaLevelFn(g.x,g.z),g.z),this.diveController&&this._smoothLook.copy(n.position).addScaledVector(l,40),this.focusTarget=b.clamp(g.dist,6,2e4),this.focusDistance+=(this.focusTarget-this.focusDistance)*Math.min(1,e*2.2),n.fov+=(this.fovTarget-n.fov)*Math.min(1,e*7),n.updateProjectionMatrix(),this._lastCamPos.copy(n.position);return}if(this.shot){this.shotTime+=e;let t=b.clamp(this.shotTime/Math.max(this.shot.duration||8,.01),0,1);this._evalShot(t,this._pos,this._look)}let r=this._first?1:Math.min(1,e*(this.shot?.responsiveness??4));this._first&&=(this._smoothPos.copy(this._pos),this._smoothLook.copy(this._look),!1),this._smoothPos.lerp(this._pos,r),this._smoothLook.lerp(this._look,Math.min(1,e*(this.shot?.lookResponsiveness??3)));let i=this.shake*(.16+this.shakeBoost),a=bn(t*.9,1)*i,o=bn(t*1.1,2)*i*.8,s=bn(t*.7,3)*i*.5,c=bn(t*1.4,4)*i*.0022,l=bn(t*1.2,5)*i*.0026;if(n.position.copy(this._smoothPos).add(U.set(a,o,s)),!this.shot||this.shot.type!==`underwater`){let e=this.seaLevelFn(n.position.x,n.position.z)+(this.shot?.minHeight??1.4);n.position.y<e&&(n.position.y=e)}vn.lookAt(n.position,U.copy(this._smoothLook).add(U.clone().set(c*40,l*40,0)),yn),_n.setFromRotationMatrix(vn),this.roll+=(this.rollTarget+bn(t*.6,6)*i*.004-this.roll)*Math.min(1,e*2),_n.multiply(new C().setFromAxisAngle(new h(0,0,1),this.roll)),n.quaternion.copy(_n),this.focusTarget=Math.max(2,n.position.distanceTo(this._smoothLook)),this.focusDistance+=(this.focusTarget-this.focusDistance)*Math.min(1,e*(this.shot?.focusSpeed??1.6)),n.fov+=(this.fovTarget-n.fov)*Math.min(1,e*1.6),this.shakeBoost*=Math.exp(-e*1.6),n.updateProjectionMatrix()}impulse(e){this.shakeBoost=Math.min(this.shakeBoost+e,4)}},Sn=class{constructor(e){this.renderer=e,this.gl=e.getContext(),this.ext=this.gl.getExtension(`EXT_disjoint_timer_query_webgl2`),this.zones=new Map,this.enabled=!1,this.cpuFallback=!this.ext,this._active=null,this._order=[]}_zone(e){let t=this.zones.get(e);return t||(t={name:e,pending:[],ms:0,ema:0,cpuMs:0},this.zones.set(e,t),this._order.push(e)),t}begin(e){if(!this.enabled)return;let t=this._zone(e);if(this.cpuFallback){t._t0=performance.now();return}if(this._active)return;let n=this.gl,r=n.createQuery();n.beginQuery(this.ext.TIME_ELAPSED_EXT,r),this._active={z:t,q:r}}end(e){if(!this.enabled)return;let t=this._zone(e);if(this.cpuFallback){this.gl.finish(),t.cpuMs=performance.now()-t._t0,t.ema=t.ema?t.ema*.9+t.cpuMs*.1:t.cpuMs;return}!this._active||this._active.z!==t||(this.gl.endQuery(this.ext.TIME_ELAPSED_EXT),t.pending.push(this._active.q),this._active=null)}collect(){if(!this.enabled||this.cpuFallback)return;let e=this.gl,t=e.getParameter(this.ext.GPU_DISJOINT_EXT);for(let n of this.zones.values()){for(;n.pending.length;){let r=n.pending[0];if(t){e.deleteQuery(r),n.pending.shift();continue}if(!e.getQueryParameter(r,e.QUERY_RESULT_AVAILABLE))break;let i=e.getQueryParameter(r,e.QUERY_RESULT);e.deleteQuery(r),n.pending.shift(),n.ms=i/1e6,n.ema=n.ema?n.ema*.85+n.ms*.15:n.ms}for(;n.pending.length>8;)e.deleteQuery(n.pending.shift())}}report(){let e=[];for(let t of this._order){let n=this.zones.get(t);e.push({name:t,ms:+(n.ema||n.ms||n.cpuMs).toFixed(3)})}return e.sort((e,t)=>t.ms-e.ms),{mode:this.cpuFallback?`cpu-finish`:`gpu-timer`,zones:e}}reset(){for(let e of this.zones.values())e.ema=0,e.ms=0}},Cn=e=>e*e*(3-2*e);function wn(e,t,n=713,r=0){let i=Math.imul(e^2654435769,2246822507)^Math.imul(t^r,3266489909)^n>>>0;return i=Math.imul(i^i>>>16,2146121005),i=Math.imul(i^i>>>15,2221713035),(i^i>>>16)>>>0}function Tn(e,t,n=713){let r=Math.floor(e),i=Math.floor(t),a=Cn(e-r),o=Cn(t-i),s=(e,t)=>wn(r+e,i+t,n)/4294967295,c=s(0,0)*(1-a)+s(1,0)*a,l=s(0,1)*(1-a)+s(1,1)*a;return c*(1-o)+l*o}var En={reef:[-140,140],kelp:[150,110],blue:[0,-170],deep:[0,-760]},Dn=1419,On=2200,W=(e,t,n)=>Math.max(t,Math.min(n,e)),G=(e,t,n)=>{let r=W((n-e)/(t-e),0,1);return r*r*(3-2*r)};function K(e,t,n={}){let r=n.worldSeed??n.seed??713,i=r%997*.003,a=n.relief??1,o=-t,s=28+G(-240,220,e)*6,c=G(20,190,o),l=G(190,670,o),u=s*(1-c)+90*c+1344*l,d=e+140,f=t-140,p=Math.sin(d*.039+i)*Math.cos(f*.036+i*.5)*2,m=Math.sin(d*.105+Math.sin(f*.075+i)*1.3)*.72,h=Math.exp(-(((d-Math.sin(f*.055)*5)/10)**2)),g=Math.sin(e*.043+Math.sin(t*.026)*2.7+i)*Math.sin(t*.062+i)*11*Math.sin(l*Math.PI),_=G(19,77,Math.abs(e-Math.sin(t*.006)*7))*Math.sin(l*Math.PI)*340,v=Math.min(Math.hypot(e+140,t-140),Math.hypot(e-150,t-110),Math.hypot(e,t+170),Math.hypot(e,t+760)),y=n.habitatScale??1,b=e/y,x=t/y,S=Tn(b/140,x/180,r+903),C=Math.max(0,Math.sin(b*.039+Math.sin(x*.013)*2+i))**3,w=((1-c)*(C*(3+S*5)-S*1.4)+l*(C*2.8+(S-.5)*5))*G(95,155,v);return-u+_+(p*(1+l*.5)+m+g-h*1.5*(1-l)+w)*a}function kn(e,t,n={}){let r=En[e.id],i=[e.eye[0]+r[0],e.eye[1],e.eye[2]+r[1]],a=[e.look[0]+r[0],e.look[1],e.look[2]+r[1]];return(e.id===`reef`||e.id===`kelp`)&&(i[1]=K(i[0],i[2],{...n,seed:t})+(e.id===`reef`?4.3:6.5),a[1]=K(a[0],a[2],{...n,seed:t})+(e.id===`reef`?4:10)),e.id===`deep`&&(i[1]=K(i[0],i[2],{...n,seed:t})+3.2,a[2]=r[1]+10,a[1]=K(a[0],a[2],{...n,seed:t})+1),{...e,...n,seed:t+{reef:0,kelp:5106,blue:278,deep:81304}[e.id]>>>0,worldSeed:t,connected:!0,origin:r,eye:i,look:a}}function An(e,t={}){if(e=W(e,0,Dn),e>1390)return{eye:[0,-e,-724],look:[0,-1425,-771]};if(e<2)return{eye:[0,9,-690],look:[0,2,-1100]};let n=-690,r=60,i=Math.sin(e*.008)*12,a=e+(e<70?28:42);for(let e=0;e<28;e++){let e=(n+r)/2;-K(i,e,t)>a?n=e:r=e}let o=(n+r)/2;return{eye:[i,-e,o],look:[i+(e>120?24:7),-e-(e>120?14:9),o-(e>120?38:48)]}}var q=Math.PI*2,jn={relief:1,life:1,height:1,shoal:1,clarity:1,current:1,glow:1,upwelling:.65,predators:1,benthos:1,jellies:.65,habitatScale:1};function Mn(e={}){let t={relief:[.2,2.2],life:[0,1.8],height:[.3,1.4],shoal:[0,2],clarity:[.35,2],current:[0,3],glow:[0,3],upwelling:[0,3],predators:[0,2],benthos:[0,2],jellies:[0,2],habitatScale:[.5,2]},n={};for(let[r,i]of Object.entries(jn)){let a=Number(e[r]);n[r]=e[r]!==void 0&&Number.isFinite(a)?Math.max(t[r][0],Math.min(t[r][1],a)):i}return n}function Nn(e,t=713){if(e==null||e===``)return t;if(/^\d+$/.test(String(e)))return Number(e)>>>0;let n=2166136261;for(let t of String(e))n^=t.charCodeAt(0),n=Math.imul(n,16777619);return n>>>0}function J(e=73129){let t=e>>>0;return()=>{t+=1831565813;let e=Math.imul(t^t>>>15,1|t);return e^=e+Math.imul(e^e>>>7,61|e),((e^e>>>14)>>>0)/4294967296}}var Pn=[{id:`reef`,name:`Coral cathedral`,short:`The reef`,number:`01`,subtitle:`A world beneath the waves.`,description:`Follow a sandy channel between weathered limestone shelves. Shoals turn above branching coral, sponges and encrusted rock.`,depth:28,color:`#c9e4d7`,tint:[.006,.105,.145],extinction:[.027,.016,.011],eye:[-1,-19,28],look:[3,-20,-17],seed:713,species:`ANTHIAS · BUTTERFLYFISH · MANTA RAYS`},{id:`kelp`,name:`The sunken forest`,short:`Kelp forest`,number:`02`,subtitle:`The forest moves with the sea.`,description:`Long ribbons of kelp reach for the surface. Swim between the stems as the whole forest leans into the current.`,depth:34,color:`#e5d6a0`,tint:[.025,.085,.065],extinction:[.032,.021,.028],eye:[2,-18,33],look:[0,-17,-8],seed:5819,species:`GIANT KELP · SILVER SHOALS · SEA TURTLES`},{id:`blue`,name:`Into the blue`,short:`Open ocean`,number:`03`,subtitle:`Small, in the company of giants.`,description:`The reef falls away. A whale crosses the open water, and a river of silver fish folds around the last stone pinnacles.`,depth:91,color:`#b4dcf3`,tint:[.003,.055,.14],extinction:[.03,.012,.008],eye:[0,-43,41],look:[0,-42,-18],seed:991,species:`HUMPBACK WHALE · SARDINE SHOALS · JELLYFISH`},{id:`deep`,name:`The midnight garden`,short:`The deep`,number:`04`,subtitle:`Life, after the light.`,description:`Anglerfish wait above the mineral chimneys. Pale octopuses paddle through the dark, while crabs, isopods and sea cucumbers work the seafloor.`,depth:1434,color:`#a2e7de`,tint:[.002,.008,.018],extinction:[.039,.025,.02],eye:[0,-1419,36],look:[0,-1432,-11],seed:82017,species:`ANGLERFISH · FLAPJACK OCTOPUSES · VENT SHRIMP`}];function Fn(e){return Pn.find(t=>t.id===e)||Pn[0]}function Y(e,t,n=Pn[0]){let r=typeof n==`string`?Fn(n):n;if(r.connected)return K(e+r.origin[0],t+r.origin[1],r);let i=(r.seed??713)%997*.003,a=r.relief??1,o=Math.sin(e*.039+i)*Math.cos(t*.036+i*.5)*2*a,s=Math.sin(e*.105+Math.sin(t*.075+i)*1.3)*.72*a,c=Math.sin(e*.22+t*.09)*Math.cos(t*.16)*.25;if(r.id===`blue`)return-r.depth+o*3+Math.max(0,1-Math.hypot(e+31,t+15)/39)**2*30;if(r.id===`deep`)return-r.depth+o*1.6+s*1.5+c;let l=Math.exp(-(((e-Math.sin(t*.055)*5)/10)**2));return-r.depth+o+s+c-l*1.7*a}function In(e,t,n,r=0){let i=Math.exp(-Math.max(0,t)/48);return(.22+n*.022+r*.7)*(.22+i*.78)*(.88+Math.sin(e*.23)*.12)}var Ln=`
${$e}
uniform float uTime;
uniform vec3 uCamPos;
uniform vec3 uSunDir;
uniform vec3 uSunColor;
uniform float uStormFactor;
uniform float uAmbientFlash;
uniform vec3 uWaterTint;
uniform vec3 uExtinction;
uniform float uDiveLight;
uniform float uDiveNight;
uniform float uDiveDeep;
uniform float uCurrent;
uniform float uLamp;
uniform vec3 uDiveForward;
uniform float uClarity;
uniform float uBioStrength;
uniform sampler2D uReefShadow;
uniform mat4 uReefShadowMatrix;
uniform float uUnderwaterShadowMode;
uniform float uSediment;
uniform sampler2D uCausticSlope;
uniform float uCausticSpan;

float reefShadow(vec3 world,vec3 n) {
  vec4 p=uReefShadowMatrix*vec4(world+n*(uUnderwaterShadowMode>.5?.004:.045),1.0);
  vec3 q=p.xyz/p.w*0.5+0.5;
  if(q.x<0.0||q.x>1.0||q.y<0.0||q.y>1.0||q.z>1.0)return 1.0;
  float light=0.0;
  for(int x=-1;x<=1;x++)for(int y=-1;y<=1;y++) {
    float d=textureLod(uReefShadow,q.xy+vec2(float(x),float(y))/1536.0,0.0).r;
    light+=step(q.z-(uUnderwaterShadowMode>.5?.000025:.0013),d);
  }
  return light/9.0;
}

float hash31(vec3 p) {
  p = fract(p * 0.1031); p += dot(p, p.yzx + 33.33);
  return fract((p.x + p.y) * p.z);
}
float noise3(vec3 p) {
  vec3 i = floor(p), f = fract(p); f = f*f*(3.0-2.0*f);
  return mix(mix(mix(hash31(i),hash31(i+vec3(1,0,0)),f.x),
                 mix(hash31(i+vec3(0,1,0)),hash31(i+vec3(1,1,0)),f.x),f.y),
             mix(mix(hash31(i+vec3(0,0,1)),hash31(i+vec3(1,0,1)),f.x),
                 mix(hash31(i+vec3(0,1,1)),hash31(i+vec3(1,1,1)),f.x),f.y),f.z);
}
float fbm3(vec3 p) { return noise3(p)*0.57 + noise3(p*2.03+4.7)*0.28 + noise3(p*4.07+9.2)*0.15; }

// Interfering refracted wavefronts produce moving cellular caustics, not a sliding image.
float caustic(vec3 p) {
  vec2 q = p.xz * 0.56 + p.y * vec2(0.13,0.08);
  vec2 slope=textureLod(uCausticSlope,p.xz/uCausticSpan,0.0).xy;
  q+=slope*2.7;
  float t = uTime * 0.32;
  q += vec2(sin(q.y*1.14+t),sin(q.x*0.83-t*0.8))*0.8;
  float a = abs(sin(q.x*1.7 + sin(q.y*1.5+t)*1.7) + sin(q.y*1.8 - sin(q.x+t*0.63)*1.4));
  float b = abs(sin(q.x*2.3 - t*0.7) + sin(q.y*2.5 + t*0.5));
  return pow(1.0-clamp(a*0.62,0.0,1.0),12.0)*0.8 + pow(1.0-clamp(b*0.56,0.0,1.0),17.0)*0.35;
}
vec3 waterHaze(vec3 direction) {
  float up = smoothstep(-0.7,0.85,direction.y);
  vec3 col = uWaterTint * mix(0.22,1.65,up);
  float sun = pow(max(dot(direction,normalize(vec3(uSunDir.x*0.6,max(0.4,uSunDir.y),uSunDir.z*0.6))),0.0),24.0);
  col += vec3(0.18,0.33,0.30)*sun*uDiveLight*(1.0-uDiveDeep);
  col *= mix(1.0,0.22,uDiveNight);
  return col * (0.64 + 0.36*uDiveLight) + vec3(0.05,0.11,0.16)*uAmbientFlash*(1.0-uDiveDeep);
}
vec3 underwaterFog(vec3 color, vec3 p, float dist) {
  vec3 direction = normalize(p-uCamPos);
  float waterDistance=dist;
  if(uCamPos.y>0.0)waterDistance*=clamp(-p.y/max(0.01,uCamPos.y-p.y),0.0,1.0);
  float depth=max(0.0,-(p.y+min(uCamPos.y,0.0))*0.5);
  float sediment=uSediment*exp(-abs(p.y+1420.0)*0.014);
  vec3 extinction = uExtinction * (1.0 + uSurfaceMixing*exp(-depth/100.0)*1.2 + sediment*1.8) / max(uClarity,0.3);
  vec3 transmission = exp(-extinction*waterDistance);
  return color*transmission + waterHaze(direction)*(1.0-transmission);
}
`,Rn=`
${$e}
attribute vec3 color;
attribute float aFlex;
#ifdef ANIMAL_MOTION
  #ifdef USE_INSTANCING
    attribute vec4 aAnimalMotion;
  #else
    uniform vec4 uAnimalMotion;
  #endif
#endif
#ifdef FAUNA
attribute float aGlow;
attribute float aPart;
attribute float aPhase;
attribute float aTissue;
varying float vGlow;
varying float vTissue;
uniform float uAnchored;
#endif
varying vec3 vWorld;
varying vec3 vNormal;
varying vec3 vColor;
varying vec3 vLocal;
varying vec2 vUv;
uniform float uTime;
uniform float uCurrent;
uniform float uMotion;
uniform float uKind;
uniform mat4 uViewProjNJ;
uniform mat4 uPrevViewProjNJ;
varying vec4 vClip;
varying vec4 vPrev;
float smoothSlope(float low,float high,float value){float t=clamp((value-low)/(high-low),0.0,1.0);return 6.0*t*(1.0-t)/(high-low);}
void main() {
  vec3 p = position;
  vec3 n = normal;
  float clock=uTime,effort=1.0,turn=0.0,feeding=0.0;
  #ifdef ANIMAL_MOTION
    #ifdef USE_INSTANCING
      vec4 motion=aAnimalMotion;
    #else
      vec4 motion=uAnimalMotion;
    #endif
    clock=motion.x;effort=motion.y;turn=motion.z;feeding=motion.w;
  #endif
  if (uMotion > 0.5 && uMotion < 1.5) {
    float tail = 1.0-smoothstep(-0.65,0.2,p.x);
    float amplitude=.025+effort*.095,bend=sin(clock+p.x*5.4)*amplitude+turn*.045;
    n.x-=n.z*(cos(clock+p.x*5.4)*5.4*amplitude*tail-bend*smoothSlope(-.65,.2,p.x));
    p.z += bend*tail;
    float fin=smoothstep(.16,.34,abs(p.z));
    p.y+=sin(clock*.7+sign(p.z)*.6)*fin*.04*(.35+effort);
  }
  if (uMotion > 1.5 && uMotion < 2.5) {
    float wing = abs(p.x);
    float amplitude=.045+effort*.18,phase=clock-wing*.6;
    n.x-=n.y*sign(p.x)*amplitude*(sin(phase)-wing*.6*cos(phase));
    p.y += sin(phase)*wing*amplitude;
  }
  if (uMotion > 2.5 && uMotion < 3.5) {
    float pulse = sin(uTime*1.8);
    p.xz *= 1.0 + pulse*0.075*smoothstep(-1.0,1.0,p.y);
    p.y += pulse*0.05;
  }
  if (uMotion > 3.5 && uMotion < 4.5) {
    float tail=1.0-smoothstep(-7.0,0.0,p.x),amplitude=.08+effort*.42,phase=clock+p.x*.35;
    n.x-=n.y*amplitude*(cos(phase)*.35*tail-sin(phase)*smoothSlope(-7.0,0.0,p.x));
    p.y += sin(phase)*tail*amplitude;
  }
  if (uMotion > 13.5 && uMotion < 14.5) {
    // Paddle the turtle's flippers about their roots; the shell stays rigid.
    float flipper=smoothstep(.90,2.1,abs(p.z));
    float front=smoothstep(-1.1,-.3,p.x);
    float bendSlope=sign(p.z)*smoothSlope(.90,2.1,abs(p.z));
    n.z-=bendSlope*(n.y*sin(clock+front*.6)*(.06+effort*.40)+n.x*cos(clock+front*.6)*(.04+effort*.15));
    p.y+=sin(clock+front*.6)*flipper*(.06+effort*.40);
    p.x+=cos(clock+front*.6)*flipper*(.04+effort*.15);
  }
  #ifdef FAUNA
    clock+=aPhase;
    if(uMotion>4.5&&uMotion<5.5){
      float tail=1.0-smoothstep(-1.15,.3,p.x);
      float amplitude=.018+effort*.12,bend=sin(clock+p.x*3.8)*amplitude+turn*.055;
      n.x-=n.z*(cos(clock+p.x*3.8)*3.8*amplitude*tail-bend*smoothSlope(-1.15,.3,p.x))*(1.0-feeding*.6);
      p.z+=bend*tail*(1.0-feeding*.6);
      if(aPart>1.5&&aPart<2.5)p.y+=sin(clock*.7)*abs(p.z)*(.025+effort*.075);
    }
    if(uMotion>5.5&&uMotion<6.5){
      float pulse=(1.0-cos(clock))*.5;
      p.yz*=1.0-pulse*.10*(1.0-smoothstep(.2,1.1,p.x));
      if(aPart>2.5&&aPart<3.5){
        float arm=smoothstep(1.15,2.4,p.x);
        p.y+=sin(clock-p.x*2.2)*.07*arm;p.z+=cos(clock-p.x*1.7)*.06*arm;
      }
      if(aPart>1.5&&aPart<2.5)p.y+=sin(clock*1.4-abs(p.z)*3.0)*abs(p.z)*.12;
    }
    if(uMotion>6.5&&uMotion<7.5){
      if(aPart>1.5&&aPart<2.5)p.y+=sin(clock)*smoothstep(.40,.85,abs(p.z))*(.05+effort*.13);
      if(aPart>2.5&&aPart<3.5){
        float arm=length(p.xz),root=smoothstep(.29,.8,arm);
        float softClock=clock-aPhase+sin(atan(p.z,p.x)*3.0)*.18;
        float armStrength=mix(.4+effort*.6,effort,uAnchored);
        p.y+=sin(softClock+arm*3.0)*.045*root*armStrength;
        p.xz*=1.0+sin(softClock)*.025*root*armStrength;
      }
    }
    if(uMotion>7.5&&uMotion<8.5){
      float tail=max(0.0,-p.x);
      p.z+=(sin(clock+p.x*2.2)*(.25+effort*.75)+turn*.10)*min(tail*.22,.65);
      p.y+=cos(clock*.65+p.x*1.6)*min(tail*.055,.12)*effort;
    }
    if(uMotion>8.5&&uMotion<9.5&&aPart>3.5&&aPart<4.5){
      float tip=smoothstep(.50,1.1,abs(p.z))*(1.0-smoothstep(.38,.70,p.y));
      p.x+=sin(clock)*.075*tip*effort;
      p.y+=max(0.0,cos(clock))*.065*tip*effort;
    }
    if(uMotion>9.5&&uMotion<10.5){
      float tail=1.0-smoothstep(-1.2,.25,p.x),phase=clock+p.x*2.2,amplitude=.02+effort*.14;
      n.x-=n.y*amplitude*(cos(phase)*2.2*tail-sin(phase)*smoothSlope(-1.2,.25,p.x));
      p.y+=sin(phase)*tail*amplitude;
      if(aPart>1.5&&aPart<2.5)p.y+=sin(clock)*abs(p.z)*.06*effort;
    }
    if(uMotion>10.5&&uMotion<11.5){
      p.x+=sin(uTime*.6+p.y*1.8)*max(p.y-.3,0.0)*.05;
    }
    if(uMotion>11.5&&uMotion<12.5){
      if(aPart>.5&&aPart<1.5)p.y+=(1.0-cos(clock))*.5*max(-p.x,0.0)*.14*effort;
      if(aPart>3.5&&aPart<4.5){float root=smoothstep(.14,.4,abs(p.z));p.x+=sin(clock)*.04*root*effort;p.y+=max(0.0,cos(clock))*.025*root*effort;}
    }
    if(uMotion>12.5&&uMotion<13.5){
      // Sunfish propel themselves with the tall dorsal and anal fins.
      if(aPart>1.5&&aPart<2.5){float tip=smoothstep(.72,2.1,abs(p.y)),amplitude=.12+effort*.32;n.y-=n.z*sin(clock)*amplitude*sign(p.y)*smoothSlope(.72,2.1,abs(p.y));p.z+=sin(clock)*tip*amplitude;}
    }
    if(uMotion>14.5&&uMotion<15.5){
      // True seals sweep their hindquarters laterally; dolphins flex vertically.
      float rear=1.0-smoothstep(-1.2,.25,p.x);
      float phase=clock+p.x*1.8,amplitude=.025+effort*.18;
      n.x-=n.z*amplitude*(cos(phase)*1.8*rear-sin(phase)*smoothSlope(-1.2,.25,p.x));
      p.z+=sin(phase)*rear*amplitude;
      if(aPart>1.5&&aPart<2.5)p.y+=sin(clock*.5)*abs(p.z)*.025;
    }
    if(aPart>4.5&&aPart<5.5)p.z+=sin(uTime*.6+p.y)*.018*smoothstep(.5,1.2,p.y);
    vGlow=aGlow;
    vTissue=aTissue;
  #endif
  vLocal = p; vUv = uv; vColor = color;
  #ifdef USE_INSTANCING_COLOR
    vColor *= instanceColor;
  #endif
  vec4 wp = vec4(p,1.0);
  #ifdef USE_INSTANCING
    wp = instanceMatrix * wp;
    n /= vec3(dot(instanceMatrix[0].xyz,instanceMatrix[0].xyz),dot(instanceMatrix[1].xyz,instanceMatrix[1].xyz),dot(instanceMatrix[2].xyz,instanceMatrix[2].xyz));
    n = mat3(instanceMatrix) * n;
  #endif
  wp = modelMatrix * wp;
  n = normalize(mat3(modelMatrix) * n);
  float phase = wp.x*0.19+wp.z*0.14;
  vec3 flow=oceanFlow(wp.xyz,uTime);
  float current=length(flow)*1.3;
  float advection=1.0;
  #ifdef FAUNA
    advection=1.0-uAnchored;
  #endif
  #ifndef ANIMAL_MOTION
    if(uMotion>.5){wp.xz+=flow.xz*sin(uTime*.21+phase*.2)*2.2*advection;wp.y+=flow.y*cos(uTime*.32+phase)*.7*advection;}
  #endif
  wp.x += aFlex * (sin(uTime*(0.64+current*0.25)+phase) + sin(uTime*0.31+phase*0.7)*0.5) * current*1.45;
  wp.z += aFlex * sin(uTime*0.49+phase*1.13)*current*0.85;
  if(uKind>2.5&&uKind<3.5) {
    wp.y+=sin(uv.y*11.0+uTime*1.8+phase)*uv.y*uv.y*aFlex*0.10*min(current*2.0,1.5);
    wp.x+=sin(uv.y*7.0-uTime*1.4+phase)*uv.y*aFlex*0.15*min(current*2.0,1.5);
  }
  float quake=uDeepPulse.w*exp(-uDeepPulse.z*0.55)*exp(-length(wp.xz-uDeepOrigin)/180.0);
  wp.y+=sin(uTime*24.0+wp.x*.1)*quake*.32*clamp((-wp.y-1100.0)/200.0,0.0,1.0);
  vWorld = wp.xyz; vNormal = n;
  vClip = uViewProjNJ*wp;
  vPrev = uPrevViewProjNJ*wp;
  gl_Position = projectionMatrix*viewMatrix*wp;
}
`,zn=`
${Ln}
uniform float uKind;
uniform float uGlow;
uniform float uOpacity;
uniform float uPattern;
uniform float uMotion;
#ifdef FAR_SEABED
uniform vec4 uFloorWindow;
#endif
#ifdef BIOME_SCENERY
uniform float uSceneryRange;
#endif
#ifdef FAUNA
varying float vGlow;
varying float vTissue;
uniform float uSkinKind;
#endif
varying vec3 vWorld;
varying vec3 vNormal;
varying vec3 vColor;
varying vec3 vLocal;
varying vec2 vUv;
varying vec4 vClip;
varying vec4 vPrev;
layout(location=0) out vec4 outColor;
layout(location=1) out vec4 outVelocity;

vec3 surfaceNormal(vec3 n,float height,float strength) {
  vec3 dx=dFdx(vWorld),dy=dFdy(vWorld),r1=cross(dy,n),r2=cross(n,dx);
  float determinant=dot(dx,r1);
  vec3 gradient=sign(determinant)*(dFdx(height)*r1+dFdy(height)*r2);
  return normalize(max(abs(determinant),.0000001)*n-gradient*strength);
}
float waterSpecular(vec3 n,vec3 v,vec3 l,float roughness,float f0) {
  vec3 h=normalize(v+l);float nv=max(dot(n,v),.001),nl=max(dot(n,l),.001),nh=max(dot(n,h),.0);
  float a=roughness*roughness,a2=a*a,d=nh*nh*(a2-1.0)+1.0;
  float distribution=a2/(3.141593*d*d),k=(roughness+1.0)*(roughness+1.0)*.125;
  float visibility=nv/(nv*(1.0-k)+k)*nl/(nl*(1.0-k)+k);
  float fresnel=f0+(1.0-f0)*pow(1.0-max(dot(v,h),.0),5.0);
  return min(5.0,distribution*visibility*fresnel/max(.004,4.0*nv*nl))*nl;
}
void main() {
  #ifdef FAR_SEABED
    if(vWorld.x>=uFloorWindow.x&&vWorld.z>=uFloorWindow.y&&vWorld.x<uFloorWindow.z&&vWorld.z<uFloorWindow.w)discard;
  #endif
  #ifdef BIOME_SCENERY
    float fade=smoothstep(uSceneryRange-24.0,uSceneryRange,length(vWorld-uCamPos));
    if(fract(sin(dot(floor(gl_FragCoord.xy),vec2(12.9898,78.233)))*43758.5453)<fade)discard;
  #endif
  vec3 n = normalize(vNormal) * (gl_FrontFacing ? 1.0 : -1.0);
  vec3 viewDir = normalize(uCamPos-vWorld);
  float dist = length(vWorld-uCamPos);
  float grain = fbm3(vWorld*2.1);
  float rough = noise3(vWorld*21.0);
  vec3 base = vColor;
  float relief=0.0,roughness=.78,f0=.018;
  if (uKind < 0.5) {
    float resolved=1.0-smoothstep(.6,3.0,length(fwidth(vWorld))*130.0);
    float mineral=noise3(vWorld*130.0),shallow=1.0-smoothstep(80.0,250.0,-vWorld.y);
    float ripplePhase=vWorld.x*24.0+sin(vWorld.z*.32)*4.8+sin(vWorld.z*1.5+vWorld.x*.13)*.9+noise3(vWorld*.38)*3.0;
    float ripple=sin(ripplePhase)*(1.0-smoothstep(.75,3.0,fwidth(ripplePhase)));
    float ripplePatch=smoothstep(.24,.68,noise3(vWorld*.19));
    base*=.68+grain*.38+mineral*resolved*.12+ripple*shallow*ripplePatch*.034;
    relief=ripple*shallow*ripplePatch*.007+grain*.032+mineral*resolved*.001;
    float cliff=smoothstep(.30,.75,1.0-abs(n.y));
    float layers=sin(vWorld.y*1.65+fbm3(vWorld*.12)*5.4);
    float seams=pow(abs(sin(vWorld.y*.51+noise3(vWorld*.22)*2.2)),28.0);
    vec3 rock=vec3(.18,.175,.155)*(.60+grain*.70+layers*.12-seams*.36);
    base=mix(base,rock,cliff);
    relief+=cliff*(layers*.022+rough*.045-seams*.07);
  } else if (uKind < 1.5) {
    float strata=sin(vWorld.y*3.4+grain*6.0),pores=pow(noise3(vWorld*19.0),3.0);
    float fracture=pow(abs(sin(vWorld.y*1.8+fbm3(vWorld*.6)*5.0)),22.0);
    base*=.43+grain*.82+strata*.065+rough*.16-pores*.25-fracture*.14;
    float encrust=smoothstep(.47,.75,fbm3(vWorld*.8));
    base=mix(base,base*vec3(.64,.77,.49),encrust*.30*(1.0-smoothstep(80.0,180.0,-vWorld.y)));
    if(uPattern>1.5){
      float mineral=smoothstep(.44,.68,fbm3(vWorld*2.6));
      base=mix(base,vec3(.39,.32,.18),mineral*.65);
    }
    relief=strata*.014+grain*.095+pores*.025-fracture*.055;
  } else if (uKind < 2.5) {
    float polyp=pow(noise3(vWorld*47.0),3.0);
    base*=.58+grain*.44+polyp*.31;
    relief=polyp*.012+rough*.006;
    if(uPattern>0.5){
      vec3 q=vWorld*26.0;
      float ridge=abs(sin(q.x+sin(q.z*.71+q.y*.52)*2.4+sin(q.z*1.72-q.x*.24)*.65));
      float crest=smoothstep(.16,.72,ridge);
      base*=.74+crest*.27;relief+=crest*.016;
    }
  } else if (uKind < 3.5) {
    float vein = pow(abs(sin(vUv.x*3.14159)),0.35);
    base*=.65+vein*.35+sin(vUv.y*89.0+vUv.x*14.0)*.045;
    relief=sin(vUv.y*100.0+vUv.x*7.0)*.0015;roughness=.48;
  } else if (uKind < 4.5) {
    roughness=.38;f0=.035;
    float mottling=fbm3(vLocal*5.7);
    base*=.77+mottling*.36;relief=noise3(vLocal*90.0)*.0008;
    if(uMotion>3.5&&uMotion<4.5)base*=0.78+fbm3(vLocal*1.4)*0.40;
    #ifdef FAUNA
      if(uSkinKind<.5){
        vec2 q=vec2(vLocal.x*48.0,vLocal.y*63.0);q.x+=mod(floor(q.y),2.0)*.5;
        vec2 cell=fract(q)-.5;float scaleRim=smoothstep(.37,.47,length(cell*vec2(.78,1.0)));
        float resolved=1.0-smoothstep(.6,2.0,max(fwidth(q.x),fwidth(q.y)));
        base*=1.0-scaleRim*resolved*.12;relief+=scaleRim*resolved*.0013;
        roughness=.29+mottling*.12;
      }else if(uSkinKind<1.5){
        float dots=smoothstep(.55,.73,noise3(vLocal*105.0));
        base*=.74+fbm3(vLocal*17.0)*.42-dots*.24;
        relief+=noise3(vLocal*38.0)*.0016;roughness=.40;
      }else if(uSkinKind<2.5){
        base*=.76+noise3(vLocal*26.0)*.33;relief+=noise3(vLocal*47.0)*.002;roughness=.42;
      }else if(uSkinKind<3.5){
        relief+=noise3(vLocal*56.0)*.007;roughness=.75;
      }else if(uSkinKind<4.5){
        base*=.84+fbm3(vLocal*12.0)*.25;roughness=.42;f0=.018;
      }else{
        base*=.61+fbm3(vLocal*23.0)*.41;roughness=.61;f0=.01;
        relief+=noise3(vLocal*35.0)*.002;
      }
      if(vTissue>.5&&vTissue<1.5){
        float rays=pow(abs(sin(vUv.x*150.0)),9.0);
        base*=.75+rays*.20;relief=rays*.0006;roughness=.47;
      }
      if(vTissue>1.5&&vTissue<2.5){relief=0.0;roughness=.13;f0=.045;}
      if(vTissue>2.5){relief=0.0;roughness=.82;f0=.007;}
    #endif
  }
  n=surfaceNormal(n,relief,1.0);
  vec3 sun = normalize(vec3(uSunDir.x*0.6,max(0.45,uSunDir.y),uSunDir.z*0.6));
  float lambert = max(dot(n,sun),0.0);
  float hemi = n.y*0.5+0.5;
  float depth = max(0.0,-vWorld.y);
  float localDeep=smoothstep(100.0,700.0,depth);
  float sunlight = uDiveLight*exp(-depth*0.011)*(1.0-localDeep);
  float shadow = depth>220.0||uUnderwaterShadowMode>.5 ? 1.0 : reefShadow(vWorld,n);
  vec3 spectrum=mix(vec3(1.0),uSunColor/max(max(uSunColor.r,uSunColor.g),max(uSunColor.b,0.001)),0.65);
  float ambient=mix(.20,.001,localDeep)*exp(-depth*.004)*mix(1.0,.10,uDiveNight*(1.0-localDeep));
  vec3 irradiance=vec3(.48,.68,.75)*ambient*(.35+hemi*.9);
  vec3 sunEnergy=spectrum*uDiveLight*exp(-vec3(.032,.014,.010)*depth/max(.35,sun.y))*(1.0-localDeep);
  irradiance+=sunEnergy*lambert*1.65*shadow;
  irradiance+=vec3(.09,.14,.10)*sunlight*(1.0-hemi)*.30;
  if(uKind>1.5&&uKind<2.5)irradiance+=sunEnergy*(.24+max(.0,dot(-n,sun))*.15)+vec3(.38,.39,.34)*sunlight*.45;
  float ca = caustic(vWorld)*sunlight*max(0.0,n.y*0.75+0.25)*shadow;
  irradiance+=sunEnergy*ca*.80;
  float fresnel = pow(1.0-max(dot(n,viewDir),0.0),3.0);
  if(uKind>2.5&&uKind<3.5)irradiance+=vec3(.43,.43,.17)*sunlight*max(0.0,dot(-n,sun))*.85;
  vec3 right=normalize(cross(uDiveForward,vec3(.0001,1.0,0.0)));
  vec3 lampDirection=normalize(uCamPos+right*.75+vec3(0,.18,0)-vWorld);
  vec3 fillDirection=normalize(uCamPos-right*.70+vec3(0,.12,0)-vWorld);
  float lampCone=pow(max(dot(-viewDir,uDiveForward),0.0),5.0);
  float lamp=uLamp*lampCone*7.5/(1.0+dist*dist*.045);
  float lampShadow=uUnderwaterShadowMode>.5?reefShadow(vWorld,n):1.0;
  irradiance+=vec3(.94,.96,1.0)*lamp*(max(.0,dot(n,lampDirection))*(.16+.84*lampShadow)+max(.0,dot(n,fillDirection))*.38);
  irradiance += vec3(0.4,0.6,0.8)*uAmbientFlash*exp(-depth*0.028)*(1.0-uDiveDeep);
  vec3 col = base*irradiance;
  // A modest photographic white balance recovers near-field coral color;
  // the distance-dependent water transmission still removes red in the blue.
  col.r*=1.0+.12*(1.0-uDiveDeep)*(1.0-exp(-dist*.08));
  if (uKind > 3.5 && uKind < 4.5) {
    col+=sunEnergy*waterSpecular(n,viewDir,sun,roughness,f0)*shadow;
    col+=vec3(.93,.96,1.0)*waterSpecular(n,viewDir,lampDirection,roughness,f0)*lamp*lampShadow;
    #ifdef FAUNA
      if(vTissue>.5&&vTissue<1.5)col+=base*(sunEnergy*max(.0,dot(-n,sun))*.32+lamp*max(.0,dot(-n,viewDir))*.08);
    #endif
  }
  float bio = uGlow*uBioStrength*(0.24+uDiveNight*(1.0-localDeep)*1.6+localDeep*1.4);
  if (uKind > 4.5) {
    float ribs = pow(abs(sin(atan(vLocal.z,vLocal.x)*10.0)),10.0);
    bio *= 0.25 + fresnel*1.8+ribs*0.33;
    col += base*bio;
  } else col += base*bio*(0.7+sin(uTime*1.3+vWorld.y*3.0)*0.3);
  #ifdef FAUNA
    col+=vColor*vGlow*uBioStrength*(.42+localDeep*1.6+uDiveNight*.8)*(.94+sin(uTime*1.5+vWorld.x)*.06);
  #endif
  col = underwaterFog(col,vWorld,dist);
  float alpha = uOpacity;
  if (uKind > 4.5) alpha *= 0.22+fresnel*0.64;
  // Opaque colour alpha carries range for the surface refraction pass. The
  // main post stack uses RGB; translucent animals keep ordinary opacity.
  float packedAlpha=uOpacity>.999?min(dist/400.0,.999):alpha;
  outColor = vec4(max(col,vec3(0.0)),packedAlpha);
  vec2 velocity = (vClip.xy/vClip.w - vPrev.xy/vPrev.w)*0.5;
  outVelocity = vec4(velocity,dist,1.0);
}
`;function X(e=1,t={}){return new de({name:`underwater-${t.name||e}`,glslVersion:r,vertexShader:Rn,fragmentShader:zn,uniforms:{...I,uKind:{value:e},uPattern:{value:t.pattern||0},uMotion:{value:t.motion||0},uGlow:{value:t.glow||0},uOpacity:{value:t.opacity??1},uAnchored:{value:+!!t.anchored},uSkinKind:{value:t.skin??0},uAnimalMotion:{value:new F(0,1,0,0)}},defines:{...t.fauna?{FAUNA:1}:{},...t.animalMotion?{ANIMAL_MOTION:1}:{},...t.biome?{BIOME_SCENERY:1}:{},...t.farSeabed?{FAR_SEABED:1}:{}},side:t.side??2,transparent:t.transparent||!1,depthWrite:t.depthWrite??!t.transparent})}var Bn=`
${Ln}
${et}
uniform sampler2D uEnvMap;
uniform mat4 uInvViewProj;
uniform mat4 uPrevViewProjNJ;
uniform mat4 uViewProjNJ;
in vec2 vUv;
layout(location=0) out vec4 outColor;
layout(location=1) out vec4 outVelocity;
void main() {
  vec4 w = uInvViewProj * vec4(vUv*2.0-1.0,1.0,1.0);
  vec3 rd = normalize(w.xyz/w.w-uCamPos);
  vec3 col = waterHaze(rd);
  // Long shafts converge on the actual sun; the ceiling is an undulating Snell window.
  if (rd.y > 0.015 && uCamPos.y < 0.5 && uDiveDeep < 0.95) {
    float t = max(0.1,uSeaLevel-uCamPos.y)/rd.y;
    vec3 p = uCamPos+rd*t;
    float wave=surfaceHeightAt(p.xz,uTime);
    t=max(0.1,wave-uCamPos.y)/rd.y;
    p=uCamPos+rd*t;
    vec2 waveSlope=textureLod(uOceanDeriv1,p.xz/uOceanScales.y,0.0).xy+textureLod(uOceanDeriv2,p.xz/uOceanScales.z,0.0).xy*0.4;
    float ripple = fbm3(vec3(p.xz*0.16,uTime*0.14));
    float ca = caustic(vec3(p.x,0.0,p.z));
    float ceilingFade=exp(-t*0.012);
    vec3 normal=normalize(vec3(waveSlope.x,-1.0,waveSlope.y));
    vec3 skyRay=refract(rd,normal,1.333);
    float window=smoothstep(0.0,0.18,length(skyRay));
    vec2 envUV=vec2(atan(skyRay.z,skyRay.x)/6.2831853+0.5,acos(clamp(skyRay.y,-1.0,1.0))/3.14159265);
    vec3 sky=textureLod(uEnvMap,envUV,1.0).rgb;
    float transmission=ceilingFade*window*(1.0-uDiveDeep);
    col=mix(col,sky*vec3(0.44,0.69,0.73),transmission*0.64);
    col += vec3(0.11,0.23,0.23)*window*uDiveLight*ceilingFade;
    col += vec3(0.065,0.15,0.14)*ca*pow(rd.y,0.7)*uDiveLight*ceilingFade;
    col += vec3(0.05,0.10,0.09)*ripple*rd.y*uDiveLight*ceilingFade;
    col *= 1.0 + (noise3(vec3(p.xz*0.4,uTime*0.24))-0.5)*0.035*ceilingFade;
    col+=vec3(0.06,0.10,0.08)*max(0.0,waveSlope.x+waveSlope.y)*ceilingFade*uDiveLight;
  }
  vec3 farPoint = uCamPos+rd*300.0;
  vec4 cur = uViewProjNJ*vec4(farPoint,1.0);
  vec4 prv = uPrevViewProjNJ*vec4(farPoint,1.0);
  outColor = vec4(col,1.0);
  outVelocity = vec4((cur.xy/cur.w-prv.xy/prv.w)*0.5,400.0,1.0);
}
`,Vn=new h(0,1,0),Hn=new D;function Un(e,t=`#ffffff`,n=()=>.5,r=null){let i=e.attributes.position,a=t instanceof O?t:new O(t),o=new Float32Array(i.count*3),s=new Float32Array(i.count);for(let e=0;e<i.count;e++){let t=.92+n()*.16;o[e*3]=a.r*t,o[e*3+1]=a.g*t,o[e*3+2]=a.b*t,s[e]=r?r(i.getX(e),i.getY(e),i.getZ(e)):0}return e.setAttribute(`color`,new w(o,3)),e.setAttribute(`aFlex`,new w(s,1)),e.attributes.uv||e.setAttribute(`uv`,new w(new Float32Array(i.count*2),2)),e}function Wn(e){if(e.length===1)return e[0];let t=e.reduce((e,t)=>e+t.attributes.position.count,0),n=e.reduce((e,t)=>e+t.index.count,0),r=new M;for(let[n,i]of Object.entries(e[0].attributes)){let a=new i.array.constructor(t*i.itemSize),o=0;for(let t of e){let e=t.attributes[n].array;a.set(e,o),o+=e.length}let s=new w(a,i.itemSize,i.normalized);s.gpuType=i.gpuType,r.setAttribute(n,s)}let i=t<=65535?new Uint16Array(n):new Uint32Array(n),a=0,o=0;for(let t of e){for(let e of t.index.array)i[a++]=e+o;o+=t.attributes.position.count,t.dispose()}return r.setIndex(new w(i,1)),r}var Z=class{constructor(e,t=null){this.material=e,this.parts=[],this.chunks=[],this.vertices=0,this.colliders=t}add(e,t,n,r=null){if(this.colliders){e.computeBoundingBox();let t=e.boundingBox,n=(t.min.x+t.max.x)/2,r=(t.min.y+t.max.y)/2,i=(t.min.z+t.max.z)/2,a=(t.max.x-t.min.x)/2,o=(t.max.y-t.min.y)/2,s=(t.max.z-t.min.z)/2;if(Math.max(a,s)>.6){let c=[[0,0],[.3,.15],[-.3,-.15]].map(([r,o])=>{let c=n+r*a,l=i+o*s;return{x:c,y:qn(e,c,l,t.min.y),z:l}});this.colliders.push({x:n,y:r,z:i,rx:Math.max(.1,a),ry:Math.max(.1,o),rz:Math.max(.1,s),feedingPoints:c})}}let i=e.attributes.position.count;if(this.vertices&&this.vertices+i>65535&&this.flush(),Un(e,t,n,r),!e.index){let t=i<=65535?new Uint16Array(i):new Uint32Array(i);for(let e=0;e<i;e++)t[e]=e;e.setIndex(new w(t,1))}this.parts.push(e),this.vertices+=i}flush(){this.parts.length&&(this.chunks.push(Wn(this.parts)),this.parts=[],this.vertices=0)}finish(e,t){this.flush();let n=null;for(let[r,i]of this.chunks.entries()){i.computeBoundingSphere();let a=new p(i,this.material);a.name=r?`${t} ${r+1}`:t,e.add(a),n??=a}return this.chunks=[],n}};function Gn(e,t,n=[1,1,1],r=[0,0,0]){return Hn.position.set(...t),Hn.scale.set(...n),Hn.rotation.set(...r),Hn.updateMatrix(),e.applyMatrix4(Hn.matrix)}function Q(e,t,n,r,i=6){let a=new h().subVectors(t,e),o=new ae(r,n,a.length(),i,1,!1),s=new C().setFromUnitVectors(Vn,a.clone().normalize());return o.applyQuaternion(s),o.translate((e.x+t.x)/2,(e.y+t.y)/2,(e.z+t.z)/2),o}function Kn(e=1){let t=new A(1,22,14),n=t.attributes.position;for(let t=0;t<n.count;t++){let r=n.getX(t),i=n.getY(t),a=n.getZ(t),o=1+Math.sin(r*3.9+e)*Math.sin(i*3.1+3)*Math.cos(a*4.2)*.18+Math.sin(r*12.3+a*8.1+e)*Math.sin(i*10.7)*.075+Math.sin(r*27.1+i*18.4)*Math.cos(a*23.7+e)*.022;n.setXYZ(t,r*o,i*o,a*o)}return t.computeVertexNormals(),t}function qn(e,t,n,r=0){let i=e.attributes.position,a=e.index,o=a?a.count:i.count,s=-1/0;for(let e=0;e<o;e+=3){let r=a?a.getX(e):e,o=a?a.getX(e+1):e+1,c=a?a.getX(e+2):e+2,l=i.getX(r),u=i.getZ(r),d=i.getX(o)-l,f=i.getZ(o)-u,p=i.getX(c)-l,m=i.getZ(c)-u,h=d*m-p*f;if(Math.abs(h)<1e-9)continue;let g=t-l,_=n-u,v=(g*m-p*_)/h,y=(d*_-g*f)/h;if(v<-1e-5||y<-1e-5||v+y>1.00001)continue;let b=i.getY(r);s=Math.max(s,b+v*(i.getY(o)-b)+y*(i.getY(c)-b))}return Number.isFinite(s)?Math.max(r,s):r}function Jn(e,t,n){let r=new re(360,360,168,168);r.rotateX(-Math.PI/2);let i=r.attributes.position,a=new Float32Array(i.count*3),o=new O(t.id===`deep`?`#283d43`:t.id===`blue`?`#516d73`:`#d7cca1`),s=new O(t.id===`deep`?`#172830`:`#628777`);for(let e=0;e<i.count;e++){let r=i.getX(e),c=i.getZ(e);i.setY(e,Y(r,c,t));let l=Math.max(0,Math.sin(r*.17)*Math.cos(c*.13+1.2))*.28,u=o.clone().lerp(s,l).multiplyScalar(.93+n()*.08);a.set([u.r,u.g,u.b],e*3)}r.computeVertexNormals(),r.setAttribute(`color`,new w(a,3)),r.setAttribute(`aFlex`,new w(new Float32Array(i.count),1));let c=new p(r,X(0,{name:`rippled-seabed`}));c.name=`Rippled seabed`,e.add(c)}var Yn=new Map;function Xn(e,t,n,r,i,a,o,s=!1){let c=Math.floor(o()*12),l=(s?`fan:`:`bush:`)+c;if(!Yn.has(l)){let e=new Z(null);Zn(e,0,0,0,1,`#ffffff`,J(18031+c*571+(s?9311:0)),s),e.flush();let t=Wn(e.chunks);Yn.set(l,t)}let u=Yn.get(l),d=u.clone(),f=i*(.86+o()*.28);Gn(d,[t,n,r],[f,i,f*(.87+o()*.23)],[0,o()*q,0]),e.add(d,a,o);let p=d.attributes.color,m=u.attributes.color;for(let e=0;e<p.count;e++)p.setXYZ(e,p.getX(e)*m.getX(e),p.getY(e)*m.getY(e),p.getZ(e)*m.getZ(e))}function Zn(e,t,n,r,i,a,o,s=!1,c=4){let l=new h(t,n,r),u=o()*q,d=(t,n,r,i,c)=>{let l=t.clone().addScaledVector(n,r),p=t.clone().lerp(l,.52).add(new h((o()-.5)*r*.1,0,(o()-.5)*r*.1)),m=new j([t,p,l]),g=i>.013?7:5,_=i>.02?4:3,v=new f(m,_,i,g,!1),y=v.attributes.position;for(let e=0;e<y.count;e++){let t=Math.floor(e/(g+1))/_,n=m.getPointAt(t),r=1-t*.48;y.setXYZ(e,n.x+(y.getX(e)-n.x)*r,n.y+(y.getY(e)-n.y)*r,n.z+(y.getZ(e)-n.z)*r)}if(v.computeVertexNormals(),e.add(v,a,o),c<=0){let t=l.clone().addScaledVector(n,r*.12);e.add(Q(l,t,i*.54,i*.18,7),`#c2bba2`,o);return}let b=c>1?3:2;for(let e=0;e<b;e++){let e;if(s){let t=(o()-.5)*1.8;e=new h(Math.sin(u)*t,.5+o()*.6,Math.cos(u)*t)}else e=new h((o()-.5)*1.5,.5+o()*.7,(o()-.5)*1.5);e.addScaledVector(n,.5).normalize(),d(l,e,r*(.63+o()*.1),i*(s?.6:.69),c-1)}},p=l.clone().add(new h(0,i*.12,0));e.add(Q(l,p,i*.07,i*.05,7),a,o);let m=s?3:i>1.8?4:3;for(let e=0;e<m;e++){let t=u+e/m*q;d(p,(s?new h(Math.sin(u)*(e-1)*.8,1,Math.cos(u)*(e-1)*.8):new h(Math.cos(t)*.55,.7+o()*.35,Math.sin(t)*.55)).normalize(),i*(s?.28:.27),i*(s?.025:.041),c)}}function Qn(e,t=0){let n=[],r=[],i=[];for(let a=0;a<=12;a++)for(let o=0;o<=72;o++){let s=o/72*q,c=a/12,l=e*c*(1+Math.sin(s*5+t)*c*.15+Math.sin(s*11+t)*c*.045);if(n.push(Math.cos(s)*l,c*c*e*.1+Math.sin(s*5+t)*e*c*.05+Math.sin(c*14+s*3)*c*.014,Math.sin(s)*l),r.push(c,s/q),a<12&&o<72){let e=a*73+o;i.push(e,e+72+1,e+1,e+1,e+72+1,e+72+2)}}let a=new M;return a.setAttribute(`position`,new N(n,3)),a.setAttribute(`uv`,new N(r,2)),a.setIndex(i),a.computeVertexNormals(),a}function $n(e,t,n,r,i=.25){let a=[],o=[],s=[],c=new h().subVectors(t,e),l=new h(Math.cos(r),.1,Math.sin(r));for(let t=0;t<=16;t++)for(let r=0;r<=6;r++){let u=t/16,d=r/6*2-1,f=Math.sin(u*Math.PI)**.65*n,p=e.clone().addScaledVector(c,u).addScaledVector(l,d*f);if(p.y+=Math.sin(u*Math.PI)*i+Math.abs(d)*f*.2+Math.sin(u*18+d*2)*f*.13,a.push(p.x,p.y,p.z),o.push(r/6,u),r<6&&t<16){let e=t*7+r;s.push(e,e+1,e+6+1,e+1,e+6+2,e+6+1)}}let u=new M;return u.setAttribute(`position`,new N(a,3)),u.setAttribute(`uv`,new N(o,2)),u.setIndex(s),u.computeVertexNormals(),u}function er(e,t,n,r,i,a,o=!1){let s=a()*q,c=e=>new h(t+Math.sin(e*4+s)*e*.9+Math.sin(s)*e*e*e*i*.24,n+e*i,r+Math.cos(e*3+s)*e*.9+Math.cos(s)*e*e*e*i*.19),l=new j(Array.from({length:20},(e,t)=>c(t/19))),u=(e,t)=>(Math.max(0,t-n)/i)**1.4*(o?.22:1.1);e.add(new f(l,36,o?.012:.03,7,!1),`#53533a`,a,u);let d=o?9:Math.floor(i*1.9);for(let t=1;t<d;t++){let n=(t+Math.sin(t*2.3)*.22)/d,r=t*2.39996+s+(a()-.5)*.28,i=c(n),l=(o?.25:.65)+a()*(o?.5:1.05),f=i.clone().add(new h(Math.cos(r)*l,-l*.7+a()*.55,Math.sin(r)*l)),p=new O().setHSL(.125+a()*.03,.3+a()*.19,.19+a()*.095);if(e.add($n(i,f,l*.095,r+Math.PI/2,l*.38),p,a,u),!o){let t=new A(.05+a()*.015,9,7);t.scale(1,1.4,1),t.translate(i.x,i.y,i.z),e.add(t,`#71633d`,a,u)}}}function tr(e,t,n,r){let i=[],a=[],o=[];for(let s=0;s<=8;s++){let c=s/8,l=n*c*c,u=t*(1-.85*c*c),d=e*(c-.19*c*c*c);for(let e of[-1,1])i.push(Math.cos(r)*l-Math.sin(r)*u*e,d,Math.sin(r)*l+Math.cos(r)*u*e),a.push((e+1)/2,c);if(s<8){let e=s*2;o.push(e,e+1,e+2,e+1,e+3,e+2)}}let s=new M;return s.setAttribute(`position`,new N(i,3)),s.setAttribute(`uv`,new N(a,2)),s.setIndex(o),s.computeVertexNormals(),s}function nr(e,t,n){let r=J(t.seed+16381),i=t.life??1,a=new Z(X(3,{name:`seagrass`}));for(let[e,o,s]of[[-4,27,3.5],[6,27,4],[-5,13,3],[6,1,4],[-11,-9,4],[15,32,5],[-19,37,6],[24,-18,6]])for(let c=0;c<Math.round(65*i);c++){let i=r()*q,c=Math.sqrt(r())*s,l=e+Math.cos(i)*c,u=o+Math.sin(i)*c;if(Math.abs(l-Math.sin(u*.055)*5)<2.5)continue;let d=Y(l,u,t);if(n.some(e=>((l-e.x)/(e.rx+.2))**2+((d+.25-e.y)/(e.ry+.2))**2+((u-e.z)/(e.rz+.2))**2<1.12))continue;let f=.26+r()*.45,p=r()*q;for(let e=0;e<5+Math.floor(r()*4);e++){let e=f*(.6+r()*.65),t=tr(e,.013+r()*.018,e*(.2+r()*.6),p+(r()-.5)*1.6);t.translate(l+(r()-.5)*.035,d-.014,u+(r()-.5)*.035),a.add(t,new O().setHSL(.19+r()*.035,.25+r()*.13,.2+r()*.12),r,(t,n)=>Math.max(0,(n-d)/e)**2*.1)}}a.finish(e,`Seagrass meadows`)}function rr(e){let t=J(e.seed),r=new n;r.name=e.name;let i=e.life??1,a=e.relief??1,o=[],s=new Z(X(1,{name:`reef-limestone`}),o),u=new Z(X(2,{name:`coral`})),d=new Z(X(3,{name:`kelp`})),p=new Z(X(2,{name:`brain-coral`,pattern:1})),g=new Z(X(2,{name:`benthic-invertebrates`})),_=new Z(X(1,{name:`mineral-chimneys`,pattern:2}));e.connected||Jn(r,e,t);let v=e.id===`deep`,y=e.id===`blue`,b=e.id===`kelp`,x=[`#b7996b`,`#cab79b`,`#ba8f76`,`#97889e`,`#8b9571`,`#ac897e`],S=y?95:200,C=Kn(4);for(let n=0;n<S;n++){let r=(t()-.5)*170,i=(t()-.5)*160;Math.abs(r-Math.sin(i*.055)*5)<6&&i>-35&&i<45&&(r+=13*(r<0?-1:1));let o=(.6+t()**2*5.6)*(.5+a*.5);n<18&&(o*=1.7),v&&(o*=.48);let c=Y(r,i,e)-o*.4;s.add(Gn(C.clone(),[r,c,i],[o*1.4,o*(v?.48:.65),o],[t(),t()*q,t()*.4]),v?`#6f7069`:`#9e9b87`,t)}if(C.dispose(),e.id===`reef`){for(let n=0;n<12;n++){let r=(n%2?1:-1)*(16+t()*8),a=-9-Math.floor(n/2)*11,o=6+t()*5,c=2.5+t()*3.8,l=Gn(Kn(e.seed+n*97),[r,Y(r,a,e)-c*.3,a],[o,c,o*.7],[0,t()*q,.1]);s.add(l,`#949580`,t);for(let s=0;s<Math.round(9*i);s++){let i=t()*q,c=Math.sqrt(t())*.7,d=r+Math.cos(i)*c*o,f=a+Math.sin(i)*c*o*.7,m=qn(l,d,f,Y(d,f,e))-.012,h=.6+t()*1.3;s%5==0?p.add(Gn(Kn(s+n),[d,m+h*.23,f],[h,h*.5,h*.88]),`#b9b18a`,t):Xn(u,d,m,f,h,x[s%x.length],t,s%4==0)}}for(let[n,r,i]of[[-22,3,8],[20,7,7],[-17,-29,7],[28,-29,9]]){let a=Y(n,r,e);s.add(Gn(Kn(n),[n,a-1.4,r],[i,i*.42,i*.65]),`#829c89`,t)}for(let[n,r,a]of[[-10,8,4.7],[13,6,5.7],[-18,-12,4],[20,-10,5],[-7,19,2.6],[9,20,2.8]]){let o=Y(n,r,e)+.15,c=Gn(Kn(n+r),[n,o,r],[a,a*.44,a*.8]);s.add(c,`#9ca489`,t);for(let o=0;o<Math.round(18*i);o++){let i=t()*q,s=Math.sqrt(t())*.88,l=n+Math.cos(i)*s*a,d=r+Math.sin(i)*s*a*.8,f=qn(c,l,d,Y(l,d,e))-.012,m=x[o%x.length];if(o%4==0){let e=.35+t()*.8;p.add(Gn(Kn(o),[l,f+e*.3,d],[e,e*.65,e*.88]),`#b9b18a`,t)}else if(o%4==1){let e=.3+t()*.85;u.add(Q(new h(l,f,d),new h(l,f+.25,d),e*.1,e*.05,7),m,t);for(let n=0;n<2;n++){let r=Qn(e*(1-n*.21),t()*5);r.rotateZ((t()-.5)*.25),r.translate(l,f+.08+n*.15,d),u.add(r,m,t)}}else Xn(u,l,f,d,1.1+t()*1.8,m,t,o%7==0)}}}if(y)for(let[n,r,i]of[[-34,-9,38],[-55,-35,31],[55,-65,43]]){let a=Y(n,r,e);s.add(Gn(Kn(i),[n,a+i*.25,r],[9,i*.65,8]),`#5e797d`,t)}if(!y&&!b&&!v){let n=Math.floor((v?88:200)*i);for(let r=0;r<n;r++){let n=(t()-.5)*112,r=(t()-.5)*114-5;Math.abs(n-Math.sin(r*.055)*5)<7&&r>-34&&(n+=n<0?-8:8);let i=Y(n,r,e),a=.45+t()**1.4*1.8,o=x[Math.floor(t()*x.length)],s=t(),l=v?g:u;if(s<.46)Xn(l,n,i,r,a,o,t,s<.12);else if(s<.7){let e=2+Math.floor(t()*3);for(let s=0;s<e;s++){l.add(Q(new h(n,i,r),new h(n+s*.2,i+.4+s*a*.3,r),a*.1,a*.045,7),o,t);let e=Qn(a*(1-s*.15),t()*5);e.translate(n+s*.2,i+.4+s*a*.3,r),l.add(e,o,t)}}else{let e=[new c(.3,0),new c(.48,.3),new c(.64,1.3),new c(.6,1.65),new c(.44,1.7),new c(.39,1.36),new c(.27,.28)],s=new m(e,38),u=s.attributes.position;for(let e=0;e<u.count;e++){let t=u.getY(e),n=Math.atan2(u.getZ(e),u.getX(e)),r=1+Math.sin(n*6+t*2)*.08+Math.cos(n*11-t*4)*.035+Math.sin(n*2-t)*.13;u.setX(e,u.getX(e)*r+Math.sin(t*1.6)*t*.1),u.setZ(e,u.getZ(e)*r+Math.cos(t*1.2)*t*.06),u.setY(e,t+Math.max(0,(t-.9)/.8)*(Math.sin(n*3+t)*.1+Math.cos(n*7)*.035))}s.computeVertexNormals(),l.add(Gn(s,[n,i,r],[a*.8,a*.58,a*.8],[t()*.14,t(),t()*.12]),o,t)}}}if(b)for(let n=0;n<Math.floor(76*i);n++){let n=(t()-.5)*120,r=(t()-.5)*130-12;Math.abs(n)<5&&r>-20&&(n+=n<0?-10:10);let i=Y(n,r,e),a=2+Math.floor(t()*3);for(let o=0;o<a;o++)er(d,n+(t()-.5)*.35,i,r+(t()-.5)*.35,Math.min(-i-1.7,(18+t()*15)*(e.height??1)),t);for(let e=0;e<8;e++){let a=e/8*q,o=new h(n+Math.cos(a)*(.35+t()*.3),i+.04,r+Math.sin(a)*(.35+t()*.3)),s=new j([o,new h(n+Math.cos(a)*.18,i+.24,r+Math.sin(a)*.18),new h(n,i+.45,r)]);d.add(new f(s,6,.027,5,!1),`#5b5034`,t)}}if(!v&&!y)for(let n=0;n<Math.floor((b?240:160)*i);n++){let n=(t()-.5)*110,r=(t()-.5)*115;Math.abs(n)<5||er(d,n,Y(n,r,e),r,1+t()*2.3,t,!0)}let w=[];if(v){for(let[n,r,a]of[[-8,14,.85],[11,-9,1.1],[-23,-38,.8],[19,21,.55],[1,-55,1.4]]){Y(n,r,e);for(let o=0;o<4;o++){let s=t()*q,l=t()*3.7*a,d=n+Math.cos(s)*l,f=r+Math.sin(s)*l,p=(2.5+t()*5)*a,v=Y(d,f,e)-.1,y=Array.from({length:32},(e,t)=>{let n=t/31;return new c((.85*(1-n)**.7+.13+Math.sin(n*27+o)*.095+Math.sin(n*53+o)*.036)*a,n*p)}),b=new m(y,36),x=b.attributes.position;for(let e=0;e<x.count;e++){let t=x.getY(e),n=Math.atan2(x.getZ(e),x.getX(e)),r=1+Math.sin(n*7+t*3.2)*.12+Math.cos(n*13-t*7.2)*.07;x.setX(e,x.getX(e)*r+Math.sin(t*.8+o)*t*.025),x.setZ(e,x.getZ(e)*r)}b.computeVertexNormals(),b.translate(d,v,f),_.add(b,`#777260`,t),w.push([d,v+p,f]);for(let n=0;n<Math.floor(20*i);n++){let n=t()*q,r=(2+t()*3)*a,i=d+Math.cos(n)*r,o=f+Math.sin(n)*r,s=new h(i,Y(i,o,e),o),c=s.clone().add(new h((t()-.5)*.18,.3+t()*.8,(t()-.5)*.18));u.add(Q(s,c,.021,.015,8),`#b4afa0`,t),g.add(Gn(new A(.041,12,9),c.toArray(),[1,1.9,1]),`#894a3b`,t)}}for(let a=0;a<Math.round(11*i);a++){let i=t()*q,a=.8+t()*4.4,o=n+Math.cos(i)*a,s=r+Math.sin(i)*a,c=Qn(.22+t()*.75,t()*9),l=c.attributes.position;for(let t=0;t<l.count;t++){let n=l.getX(t)+o,r=l.getZ(t)+s;l.setXYZ(t,n,Y(n,r,e)+.012,r)}c.computeVertexNormals(),u.add(c,`#b0b1a1`,t)}}for(let n=0;n<Math.round(17*i);n++){let r=(t()-.5)*90,i=(t()-.5)*92,a=Y(r,i,e);n%3==0&&Xn(u,r,a,i,.65+t()*.7,`#c0b8a5`,t,!0)}}let T=y?240:v?980:800,E=Un(Kn(e.seed+27),v?`#939184`:`#aba48e`),D=new l(E,s.material,T);D.name=`Shell grit and rock fragments`;for(let n=0;n<T;n++){let r=(t()-.5)*125,i=(t()-.5)*130,a=.025+t()**2.8*.29;Hn.position.set(r,Y(r,i,e)+a*.08,i),Hn.scale.set(a*(.7+t()),a*.35,a*(.6+t())),Hn.rotation.set(t(),t()*q,t()),Hn.updateMatrix(),D.setMatrixAt(n,Hn.matrix)}return D.computeBoundingSphere(),r.add(D),!v&&!y&&nr(r,e,o),s.finish(r,`Eroded limestone`),u.finish(r,`Coral colonies`),p.finish(r,`Brain coral gardens`),d.finish(r,`Swaying forest`),g.finish(r,`Tube-worm crowns`),_.finish(r,`Sulfide chimneys`),{group:r,ventPositions:w,rocks:o}}function ir(e,t=0){let n=J(76031+t*977+e.length*513),r=new Z(null),i=2,a=0;if(e===`rock`||e===`brain`){let r=Kn(21+t*79);return Un(r,`#ffffff`,n),{geometry:r,kind:e===`rock`?1:2,pattern:+(e===`brain`)}}if((e===`coral`||e===`fan`)&&Zn(r,0,0,0,1,`#ffffff`,n,e===`fan`,3),e===`plate`)for(let e=0;e<3;e++){let t=.18+e*.22;r.add(Q(new h(0,0,0),new h(e*.1,t,0),.09,.04,7),`#ded7c4`,n);let i=Qn(1-e*.16,n()*6);i.translate(e*.1,t,0),r.add(i,`#ffffff`,n)}if(e===`kelp`){i=3;for(let e=0;e<2;e++)er(r,(n()-.5)*.25,0,(n()-.5)*.25,24*(.86+n()*.14),n);for(let e=0;e<7;e++){let t=e/7*q;r.add(Q(new h(Math.cos(t)*.5,.02,Math.sin(t)*.5),new h(0,.35,0),.03,.02,5),`#655438`,n)}}if(e===`algae`&&(i=3,er(r,0,0,0,1.6,n,!0)),e===`grass`){i=3;for(let e=0;e<7;e++){let e=n()*q,t=n()*.27,i=Math.cos(e)*t,a=Math.sin(e)*t;for(let t=0;t<5;t++){let t=.3+n()*.32,o=tr(t,.018+n()*.009,t*(.3+n()*.5),e+(n()-.5));o.translate(i,0,a),r.add(o,new O().setHSL(.2+n()*.03,.28,.26+n()*.07),n,(e,n)=>Math.max(0,n/t)**2*.11)}}}if(e===`chimney`){i=1,a=2;let e=Array.from({length:24},(e,n)=>{let r=n/23;return new c(.12+(1-r)**.8*.8+Math.sin(r*29+t)*.07,r*5)}),o=new m(e,24),s=o.attributes.position;for(let e=0;e<s.count;e++){let n=s.getY(e),r=Math.atan2(s.getZ(e),s.getX(e)),i=1+Math.sin(r*7+n*3.2)*.13+Math.cos(r*11-n*5)*.06;s.setXYZ(e,s.getX(e)*i+Math.sin(n*.8+t)*n*.03,n,s.getZ(e)*i)}o.computeVertexNormals(),r.add(o,`#b4aa8e`,n)}if(e===`worms`)for(let e=0;e<18;e++){let e=n()*q,t=Math.sqrt(n())*.55,i=new h(Math.cos(e)*t,0,Math.sin(e)*t),a=i.clone().add(new h((n()-.5)*.16,.3+n()*.7,(n()-.5)*.16));r.add(Q(i,a,.025,.016,6),`#bcb6a7`,n);let o=new A(.045,8,6);o.scale(1,1.8,1),o.translate(a.x,a.y,a.z),r.add(o,`#854836`,n)}r.flush();let o=Wn(r.chunks);return o.computeBoundingSphere(),o.computeBoundingBox(),{geometry:o,kind:i,pattern:a}}function ar(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new M,l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let e in d.morphAttributes){if(!i.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;o[e]===void 0&&(o[e]=[]),o[e].push(d.morphAttributes[e])}if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=or(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=or(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}return c}function or(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;if(i===-1&&(i=s.gpuType),i!==s.gpuType)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new w(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}function sr(e,t){if(t===0)return console.warn(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles.`),e;if(t===2||t===1){let n=e.getIndex();if(n===null){let t=[],r=e.getAttribute(`position`);if(r!==void 0){for(let e=0;e<r.count;e++)t.push(e);e.setIndex(t),n=e.getIndex()}else return console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible.`),e}let r=n.count-2,i=[];if(t===2)for(let e=1;e<=r;e++)i.push(n.getX(0)),i.push(n.getX(e)),i.push(n.getX(e+1));else for(let e=0;e<r;e++)e%2==0?(i.push(n.getX(e)),i.push(n.getX(e+1)),i.push(n.getX(e+2))):(i.push(n.getX(e+2)),i.push(n.getX(e+1)),i.push(n.getX(e)));i.length/3!==r&&console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.`);let a=e.clone();return a.setIndex(i),a.clearGroups(),a}return console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:`,t),e}var cr=1/30,lr=8,ur=Math.PI*2,dr=(e,t)=>Math.atan2(Math.sin(t-e),Math.cos(t-e)),fr=(e,t,n)=>e+(t-e)*n,pr=(e,t,n)=>(e&1023)*1048576+(t&1023)*1024+(n&1023),mr=[`x`,`y`,`z`,`vx`,`vy`,`vz`,`pitch`,`roll`,`stroke`,`effort`,`alarm`,`feeding`,`turn`,`speed`];function hr(e,t){let n=.35,r=(t(e.x+n,e.z)-t(e.x-n,e.z))/(2*n),i=(t(e.x,e.z+n)-t(e.x,e.z-n))/(2*n);e.pitch=W(Math.atan(r*Math.cos(e.heading)-i*Math.sin(e.heading)),-.6,.6),e.roll=W(-Math.atan(r*Math.sin(e.heading)+i*Math.cos(e.heading)),-.6,.6)}var gr=class{constructor(e=lr){this.size=e,this.cells=new Map,this.bounds={}}build(e){this.cells.clear();let t=this.bounds;t.minX=t.minY=t.minZ=1/0,t.maxX=t.maxY=t.maxZ=-1/0;for(let n=0;n<e.length;n++){let r=e[n],i=pr(Math.floor(r.x/this.size),Math.floor(r.y/this.size),Math.floor(r.z/this.size));t.minX=Math.min(t.minX,r.x),t.maxX=Math.max(t.maxX,r.x),t.minY=Math.min(t.minY,r.y),t.maxY=Math.max(t.maxY,r.y),t.minZ=Math.min(t.minZ,r.z),t.maxZ=Math.max(t.maxZ,r.z);let a=this.cells.get(i);a||this.cells.set(i,a=[]),a.push(n)}}visit(e,t){let n=Math.floor(e.x/this.size),r=Math.floor(e.y/this.size),i=Math.floor(e.z/this.size);for(let e=n-1;e<=n+1;e++)for(let n=r-1;n<=r+1;n++)for(let r=i-1;r<=i+1;r++){let i=this.cells.get(pr(e,n,r));if(i)for(let e of i)t(e)}}},_r=class{constructor(e=[]){this.rocks=e,this.cells=new Map;for(let t of e)for(let e=Math.floor((t.x-t.rx-3)/lr);e<=Math.floor((t.x+t.rx+3)/lr);e++)for(let n=Math.floor((t.z-t.rz-3)/lr);n<=Math.floor((t.z+t.rz+3)/lr);n++){let r=`${e},${n}`,i=this.cells.get(r);i||this.cells.set(r,i=[]),i.push(t)}}near(e,t){return this.cells.get(`${Math.floor(e/lr)},${Math.floor(t/lr)}`)||[]}roof(e,t,n=.85){let r=-1/0;for(let i of this.near(e,t)){let a=((e-i.x)/(i.rx+n))**2+((t-i.z)/(i.rz+n))**2;a<1&&(r=Math.max(r,i.y+(i.ry+n)*Math.sqrt(1-a)+n))}return r}project(e,t,n=!1){for(let r=0;r<2;r++)for(let r of this.near(e.x,e.z)){let i=r.rx+t,a=r.ry+t,o=r.rz+t,s=(e.x-r.x)/i,c=(e.y-r.y)/a,l=(e.z-r.z)/o,u=s*s+c*c+l*l;if(!(u>=1)){if(n){let t=Math.hypot(s,l)||1e-4,n=Math.sqrt(Math.max(0,1-c*c))+.012;e.x=r.x+(t<.001?1:s/t)*n*i,e.z=r.z+(t<.001?0:l/t)*n*o}else{let t=Math.sqrt(u)||1e-4;e.x=r.x+s/t*i*1.012,e.y=r.y+(t<.001?1:c/t)*a*1.012,e.z=r.z+l/t*o*1.012}}}}},vr=class{constructor(e,t,{floor:n,rocks:r=[],perception:i=8}={}){this.animals=e,this.targetAt=t,this.floor=n,this.rocks=r instanceof _r?r:new _r(r),this.grid=new gr(i),this.perception2=i*i,this.targets=e.map(()=>({})),this.states=e.map(()=>({})),this.previous=e.map(()=>({})),this.next=e.map(()=>({})),this.poses=e.map(()=>({})),this.social=e.map(()=>({valid:!1})),this.tick=0,this.lastTime=0,this.reset(0)}reset(e){this.tick=Math.floor(e/cr),this.lastTime=e;for(let e=0;e<this.animals.length;e++){let t=this.animals[e],n=this.targetAt(t,this.tick*cr,this.targets[e]),r=this.states[e];Object.assign(r,{x:n.x,y:n.y,z:n.z,vx:n.vx||0,vy:n.vy||0,vz:n.vz||0,heading:n.heading??t.heading??0,pitch:n.pitch||0,roll:0,stroke:n.stroke??t.phase??0,effort:W(n.activity??.4,0,1),alarm:0,feeding:n.feeding||0,turn:0,waterX:0,waterY:0,waterZ:0,speed:0}),t.benthic&&(r.vy=0);let i=Math.hypot(r.vx,r.vy,r.vz),a=t.maxSpeed??.4;if(i>a){let e=a/i;r.vx*=e,r.vy*=e,r.vz*=e}this.rocks.project(r,t.radius??t.scale*.5,t.benthic);let o=this.floor(r.x,r.z);r.y=t.benthic?o+.012:Math.max(o+(t.radius??t.scale*.5)+.14,Math.min(-.45,r.y)),t.benthic&&hr(r,this.floor),t.behavior===`settled`&&(r.effort=0),this.social[e].valid=!1,Object.assign(this.previous[e],r),Object.assign(this.poses[e],r)}}advance(e,t={}){let n=Math.floor((e+1e-9)/cr);for((e<this.lastTime||n-this.tick>120)&&this.reset(Math.max(0,e-cr*6));this.tick<n;)this.tick++,this.step(this.tick*cr,t);let r=W(e/cr-this.tick,0,1);for(let e=0;e<this.states.length;e++){let t=this.states[e],n=this.previous[e],i=this.poses[e];for(let e of mr)i[e]=fr(n[e],t[e],r);i.heading=n.heading+dr(n.heading,t.heading)*r}return this.lastTime=e,this.poses}step(e,t){let n=cr,r=this.states,i=this.animals;this.grid.build(r);let a=this.grid.bounds,o=(t.hunters||[]).filter(e=>e.x>a.minX-7&&e.x<a.maxX+7&&e.y>a.minY-7&&e.y<a.maxY+7&&e.z>a.minZ-7&&e.z<a.maxZ+7);for(let a=0;a<i.length;a++){let s=i[a],c=r[a],l=this.next[a];if(s.behavior===`settled`)continue;let u=this.targetAt(s,e,this.targets[a]),d=s.maxSpeed??.4,f=s.radius??s.scale*.5,p=s.behavior===`hover`?.32:s.benthic?1.1:.68,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0,S=0,C=0,w=0,T=null,E=64,D=(e,t,n)=>{let r=c.x-e.x,i=c.y-e.y,o=c.z-e.z,l=r*r+i*i+o*o;if(l>=t*t)return;if(l<1e-10){let e=(s.phase||0)+a*2.4;r=Math.cos(e)*.12,o=Math.sin(e)*.12}let u=Math.sqrt(l),f=(1-u/t)**2,p=f*d*n/Math.max(.12,u);m+=r*p,h+=i*p*.45,g+=o*p,w=Math.max(w,f)},ee=this.social[a];if(!ee.valid||(this.tick+a)%2==0){if(this.grid.visit(c,e=>{if(a===e)return;let t=i[e],n=r[e],o=c.x-n.x,l=c.y-n.y,u=c.z-n.z,p=o*o+l*l+u*u;if(p>this.perception2||(!s.hunter&&t.hunter&&!s.benthic&&D(n,t.pursuer?7:3.5,6.5),s.pursuer&&!t.hunter&&!t.benthic&&t.scale<s.scale*.8&&p<E&&(E=p,T=n),!!s.benthic!=!!t.benthic))return;let ee=(s.personalSpace??f)+(t.personalSpace??t.radius??t.scale*.5)+.1;if(p<ee*ee*2.25){if(p<1e-10){let t=a<e?1:-1;o=t*.08,u=t*.025}let t=Math.sqrt(p),n=(1-t/(ee*1.5))*d*(s.behavior===`hover`?5:2.4)/Math.max(.08,t);m+=o*n,h+=l*n*.7,g+=u*n}s.behavior===`school`&&t.school===s.school&&p<36&&(_+=n.x,v+=n.y,y+=n.z,b+=n.vx,x+=n.vy,S+=n.vz,C++,w=Math.max(w,n.alarm*.75))}),C&&(m+=(_/C-c.x)*.1+(b/C-c.vx)*.42,h+=(v/C-c.y)*.09+(x/C-c.vy)*.32,g+=(y/C-c.z)*.1+(S/C-c.vz)*.42),T&&Math.sin(e*.13+(s.phase||0))>.72){let e=.9*d/Math.max(.4,Math.sqrt(E));m+=(T.x+T.vx*.4-c.x)*e,h+=(T.y-c.y)*e*.65,g+=(T.z+T.vz*.4-c.z)*e}Object.assign(ee,{dx:m,dy:h,dz:g,alarm:w,valid:!0})}else m=ee.dx,h=ee.dy,g=ee.dz,w=ee.alarm;if(m+=(u.vx||0)+(u.x-c.x)*p,h+=(u.vy||0)+(u.y-c.y)*p,g+=(u.vz||0)+(u.z-c.z)*p,!s.hunter&&!s.benthic)for(let e of o)D(e,6.5,6);t.diver&&D(t.diver,s.benthic?1.7:s.hunter?2.7:3.8,s.benthic?2:4);let te=c.x+c.vx*.9,ne=c.y+c.vy*.9,O=c.z+c.vz*.9;for(let e of this.rocks.near(te,O)){if(s.feedingPoint?.rock===e&&u.feeding>.25)continue;let t=e.rx+f+.25,n=e.ry+f+.2,r=e.rz+f+.25,i=(te-e.x)/t,o=(ne-e.y)/n,l=(O-e.z)/r,p=Math.hypot(i,o,l);if(p<1.6){let e=Math.max(0,1.4-p)*d*4.5/Math.max(.1,p);m+=i*e,g+=l*e,s.benthic||(h+=o*e*.65);let t=Math.hypot(i,l),n=-(c.vx*i+c.vz*l);if(t>.01&&n>0){let e=(s.id??a)%2?1:-1,n=(1.6-p)*d*2.8*e/t;m-=l*n,g+=i*n}}}let re=t.flow?.(c,e)||{x:0,y:0,z:0},ie=s.benthic?0:s.behavior===`hover`?.9:.6,ae=1-Math.exp(-.06666666666666667);c.waterX+=((re.x||0)*ie-c.waterX)*ae,c.waterY+=((re.y||0)*ie-c.waterY)*ae,c.waterZ+=((re.z||0)*ie-c.waterZ)*ae,m-=c.waterX*.8,h-=c.waterY*.8,g-=c.waterZ*.8;let oe=d*(1+w*1.8),k=Math.hypot(m,h,g);if(k>oe){let e=oe/k;m*=e,h*=e,g*=e}let se=m-c.vx,A=h-c.vy,j=g-c.vz,ce=Math.hypot(se,A,j),M=(s.benthic?.35:1.6)*d*(1+w*2),le=ce>0?Math.min(1,M*n/ce):1;if(Object.assign(l,{vx:c.vx+se*le,vy:c.vy+A*le,vz:c.vz+j*le,alarm:Math.max(w,c.alarm*Math.exp(-.043333333333333335)),feeding:(u.feeding||0)*W(1-Math.hypot(u.x-c.x,u.y-c.y,u.z-c.z)/1.5,0,1)}),s.behavior!==`hover`){let e=Math.hypot(l.vx,l.vz),t=(s.reverse?Math.PI:0)+(s.sideways?Math.PI/2:0),r=-Math.atan2(l.vz,l.vx)+t,i=(s.turnRate??1.4)*n,a=c.heading+W(dr(c.heading,r),-i,i)-t;l.vx=Math.cos(a)*e,l.vz=-Math.sin(a)*e}}for(let e=0;e<i.length;e++){let t=i[e],a=r[e],o=this.next[e],s=this.targets[e],c=this.previous[e];if(Object.assign(c,a),t.behavior===`settled`)continue;Object.assign(a,o),t.behavior!==`settled`&&(a.x+=(a.vx+a.waterX)*n,a.z+=(a.vz+a.waterZ)*n,t.benthic||(a.y+=(a.vy+a.waterY)*n),this.rocks.project(a,t.radius??t.scale*.5,t.benthic));let l=this.floor(a.x,a.z),u=(t.radius??t.scale*.5)+.14;t.benthic?a.y=l+.012:a.y<l+u?(a.y=l+u,a.vy=Math.max(0,a.vy)):a.y>-.45&&(a.y=-.45,a.vy=Math.min(0,a.vy));let d=Math.hypot(a.vx,t.benthic?0:a.vy,a.vz),f=Math.hypot(a.vx,a.vz);a.speed=d;let p=a.heading;f>(t.benthic?5e-5:.006)&&(p=-Math.atan2(a.vz,a.vx)+(t.reverse?Math.PI:0)+(t.sideways?Math.PI/2:0));let m=W(dr(a.heading,p),-(t.turnRate??1.4)*n,(t.turnRate??1.4)*n);if(a.heading+=m,a.turn=m/n,t.benthic)hr(a,this.floor);else{let e=(t.reverse?-1:1)*Math.atan2(a.vy,Math.max(.025,f))*(t.behavior===`hover`?.3:.7)-a.feeding*.55;a.pitch=fr(a.pitch,W(e,-.7,.7),1-Math.exp(-.1)),a.roll=fr(a.roll,W(-a.turn*d*.22,-.28,.28),1-Math.exp(-.1))}let h=W(d/Math.max(.01,t.maxSpeed??.4),0,1),g=t.benthic?W(h*1.5,0,1):.12+h*.75;a.effort=fr(a.effort,g,1-Math.exp(-.13333333333333333)),t.behavior===`jet`?a.stroke=s.stroke:t.benthic?a.stroke+=d/Math.max(.015,t.scale*.55)*ur*n:a.stroke+=(t.beat??2.5)*ur*(.25+h*.85+a.alarm*.35)*n}}},yr={dolphin:[118,.33,.91],seal:[164,.37,.93],turtle:[212,.46,.94],whale:[240,.34,.94]},br=e=>{let t=W(e,0,1);return t*t*t*(t*(t*6-15)+10)};function xr(e,t,n=0){let r=yr[e];if(!r)return 0;let[i,a,o]=r,s=((t/i+n*.037)%1+1)%1;return br((s-a)/.25)*(1-br((s-(o-.25))/.25))}function Sr(e,t,n,r){return r+((e===`whale`?-1.15:e===`turtle`?-.28:-.35)-r)*xr(e,t,n)}var Cr=new h(0,0,-1),wr=new D,Tr=new h;function Er(e){let t=e.map(e=>e.index?e.toNonIndexed():e),n=ar(t,!1);return new Set([...t,...e]).forEach(e=>e.dispose()),n}function Dr(e,t){return Un(e,t)}function $(e,t,n,r=18,i=12){let a=new A(1,r,i);return a.scale(...t),a.translate(...e),Dr(a,n)}function Or(e,t){let n=new M;return n.setAttribute(`position`,new N(e.flat(),3)),n.computeVertexNormals(),Dr(n,t)}function kr(e,t,n=.055){let r=e.map(e=>new h(...e)),i=new j(r,!0,`centripetal`),a=r.reduce((e,t)=>e.add(t),new h).multiplyScalar(1/r.length),o=new h().crossVectors(r[1].clone().sub(r[0]),r.at(-1).clone().sub(r[0])).normalize(),s=[],c=[],l=[];for(let e=0;e<2;e++)for(let t=0;t<=8;t++)for(let r=0;r<=64;r++){let u=t/8,d=a.clone().lerp(i.getPoint(r/64),u).addScaledVector(o,(e?1:-1)*n*Math.sqrt(1-u*u));if(s.push(d.x,d.y,d.z),c.push(r/64,u),t<8&&r<64){let n=e*585+t*65+r;e?l.push(n,n+1,n+64+1,n+1,n+64+2,n+64+1):l.push(n,n+64+1,n+1,n+1,n+64+1,n+64+2)}}let u=new M;return u.setAttribute(`position`,new N(s,3)),u.setAttribute(`uv`,new N(c,2)),u.setIndex(l),u.computeVertexNormals(),Dr(u,t)}function Ar(e,t,n,r,i,a){let o=new j([new h(...e),new h(...t),new h(...n)]),s=[],c=[],l=[];for(let e=0;e<=22;e++){let t=e/22,n=o.getPoint(t),a=Math.sin(Math.PI*t)**.65*r+.015;for(let r=0;r<=12;r++){let o=r/12*q;if(s.push(n.x+Math.cos(o)*a,n.y+Math.sin(o)*a*i,n.z),c.push(t,r/12),e<22&&r<12){let t=e*13+r;l.push(t,t+1,t+12+1,t+1,t+12+2,t+12+1)}}}let u=new M;return u.setAttribute(`position`,new N(s,3)),u.setAttribute(`uv`,new N(c,2)),u.setIndex(l),u.computeVertexNormals(),Dr(u,a)}function jr(){let e=new A(1,18,10),t=e.attributes.position;for(let e=0;e<t.count;e++){let n=t.getX(e),r=t.getY(e),i=t.getZ(e);t.setXYZ(e,n*.69,r*.25*(.85+n*.15),i*.14)}e.computeVertexNormals(),Dr(e,`#eaf0da`);let n=e.attributes.color;for(let e=0;e<t.count;e++){let r=t.getY(e)>0?.69:1;n.setXYZ(e,n.getX(e)*r,n.getY(e)*r,n.getZ(e)*r)}let r=[e,Or([[-.57,0,0],[-1.06,.32,0],[-.93,0,0],[-.57,0,0],[-.93,0,0],[-1.06,-.32,0]],`#b2c6ac`),Or([[-.35,.18,0],[-.43,.43,0],[.35,.2,0]],`#bacaae`),Or([[.17,-.05,.12],[-.09,-.18,.39],[-.2,-.06,.08]],`#d6dabd`),Or([[.17,-.05,-.12],[-.2,-.06,-.08],[-.09,-.18,-.39]],`#d6dabd`)];for(let e of[-.118,.118])r.push($([.43,.062,e],[.062,.062,.018],`#e6dba1`,9,6)),r.push($([.445,.062,e*1.15],[.034,.04,.012],`#070e15`,8,6));return Er(r)}function Mr(){let e=[],t=[],n=[],r=[],i=new O(`#254c5b`);for(let a=0;a<=52;a++){let o=a/52*2-1,s=o*5.4,c=Math.abs(o),l=(1-c**1.15)*1.5+.055,u=c**1.6*1.9;for(let o=0;o<=14;o++){let d=o/14*2-1;if(e.push(s,(1-c)*.18-d*d*.1,u+d*l),t.push(a/52,o/14),r.push(i.r,i.g,i.b),a<52&&o<14){let e=a*15+o;n.push(e,e+1,e+14+1,e+1,e+14+2,e+14+1)}}}let a=new M;a.setAttribute(`position`,new N(e,3)),a.setAttribute(`uv`,new N(t,2)),a.setIndex(n),a.computeVertexNormals(),Dr(a,`#323b3c`);let o=[a,$([0,.03,0],[.82,.3,1.8],`#39423f`),$([0,-.16,-.1],[.68,.13,1.3],`#c9c8b9`)];o.push(Dr(Q(new h(0,0,1.3),new h(0,-.25,7.5),.1,.008,7),`#294e59`));for(let e of[-.65,.65])o.push($([e,.1,-1],[.11,.08,.13],`#101f2b`,9,6)),o.push($([e*.75,-.05,-1.63],[.15,.14,.38],`#476d74`,10,6));return Er(o)}function Nr(){let e=$([0,.1,0],[1.4,.65,1],`#7a8a64`,32,18),t=e.attributes.position,n=e.attributes.color;for(let e=0;e<t.count;e++){let r=Math.abs(Math.sin(t.getX(e)*4.2+Math.cos(t.getZ(e)*5)))<.13?.5:1;n.setXYZ(e,n.getX(e)*r,n.getY(e)*r,n.getZ(e)*r)}let r=[e,$([0,-.22,0],[1.27,.24,.9],`#d1c69b`),$([1.6,0,0],[.62,.3,.37],`#9ca885`)];for(let e of[-1,1])r.push(kr([[.9,-.1,e*.65],[.65,-.3,e*1.65],[.03,-.51,e*2.42],[-.28,-.48,e*2.3],[-.59,-.24,e*1.62],[-.2,-.1,e*.75]],`#899375`)),r.push(kr([[-.7,-.2,e*.5],[-1.2,-.29,e*1.17],[-1.63,-.28,e*1.38],[-1.53,-.2,e*.63],[-1.25,-.16,e*.45]],`#7e8b6d`,.045)),r.push($([1.91,.1,e*.23],[.057,.062,.04],`#111c1b`,8,6));return Er(r)}function Pr(){let e=[.06,.26,.4,.62,1.06,1.6,2.16,2.6,2.72,2.65,2.5,2.3,2.14,1.92,1.57,.04],t=[],n=[],r=[],i=[],a=new O(`#303a3e`),o=new O(`#adb5af`);for(let s=0;s<=96;s++){let c=s/96,l=-12+c*20,u=c*(e.length-1),d=Math.floor(u),f=b.lerp(e[d],e[Math.min(d+1,e.length-1)],u-d);c>.9&&(f=1.9*Math.sqrt(Math.max(0,1-((c-.9)/.1)**2)));for(let e=0;e<=36;e++){let u=e/36*q,d=Math.cos(u),p=Math.sin(u);t.push(l,d*f*.76,p*f),n.push(c,e/36);let m=b.smoothstep(-d,.1,.8)*b.smoothstep(l,-7,1),h=.75+.25*Math.sin(l*1.2+p*7)*Math.sin(u*9+l*.4),g=a.clone().lerp(o,m*h);if(g.multiplyScalar(.89+Math.sin(l*4.1+u*12)*Math.cos(l*1.4-u*21)*.07),d<0&&l>-5&&g.multiplyScalar(.86+Math.sin(u*38)*.12),i.push(g.r,g.g,g.b),s<96&&e<36){let t=s*37+e;r.push(t,t+36+1,t+1,t+1,t+36+1,t+36+2)}}}let s=new M;s.setAttribute(`position`,new N(t,3)),s.setAttribute(`uv`,new N(n,2)),s.setIndex(r),s.computeVertexNormals(),s.setAttribute(`color`,new N(i,3)),s.setAttribute(`aFlex`,new N(new Float32Array(t.length/3),1));let c=[s];for(let t of[-1,1]){c.push(kr([[-10.55,0,0],[-10.9,.06,t*1.6],[-11.7,.17,t*3.4],[-12.5,.16,t*2.95],[-12.85,.1,t*1.8],[-12.1,0,0]],`#3b4446`,.075));let n=Ar([3,-.6,t*1.9],[1.1,-2.6,t*4.1],[-1,-4.6,t*6.3],.72,.17,`#a3ada7`),r=n.attributes.color,i=n.attributes.normal;for(let e=0;e<r.count;e++){let t=i.getY(e)>.2?.57:1;r.setXYZ(e,r.getX(e)*t,r.getY(e)*t,r.getZ(e)*t)}c.push(n),c.push($([5.8,-.25,t*1.88],[.13,.11,.08],`#041720`,10,7));for(let n=0;n<7;n++){let r=4.5+n*.43,i=(r+12)/20,a=i*(e.length-1),o=Math.floor(a),s=b.lerp(e[o],e[Math.min(o+1,e.length-1)],a-o);i>.9&&(s=1.9*Math.sqrt(Math.max(0,1-((i-.9)/.1)**2))),c.push($([r,s*.66+.05,t*s*.5],[.11,.11,.15],`#58615d`,12,8))}}let l=new j([[3.5,-.83,2.1],[6,-.64,1.8],[7.65,-.5,.6],[7.97,-.43,0],[7.65,-.5,-.6],[6,-.64,-1.8],[3.5,-.83,-2.1]].map(e=>new h(...e)));return c.push(Dr(new f(l,56,.048,5,!1),`#244753`)),c.push(kr([[-5.8,.95,0],[-5.4,1.5,0],[-5.4,2.1,0],[-4.6,1.88,0],[-3.7,1.33,0],[-2.5,1.23,0]],`#354044`,.075)),Er(c)}function Fr(e,t=1){let n=[],r=new A(1,Math.round(32*t),Math.round(20*t),0,q,0,Math.PI*.59);r.scale(1.15,.8,1.15),Dr(r,`#8ae9e3`),n.push(r);for(let r=0;r<18;r++){let i=r/18*q,a=2.4+e()*3.7,o=Array.from({length:22},(e,t)=>{let n=t/21;return new h(Math.cos(i)*(.99-n*.45)+Math.sin(n*10+i)*n*.27,-.23-n*a,Math.sin(i)*(.99-n*.45)+Math.cos(n*9+i)*n*.22)}),s=new f(new j(o),Math.round(32*t),r%3==0?.027:.012,4,!1);Un(s,r%3==0?`#cbb8e8`:`#78dacf`,e,(e,t)=>Math.max(0,-t)*.2),n.push(s)}for(let e=0;e<4;e++){let t=e/4*q,r=Array.from({length:18},(e,n)=>{let r=n/17;return new h(Math.cos(t+r*10)*.22*(1+r),.2-r*2.5,Math.sin(t+r*10)*.22*(1+r))}),i=new f(new j(r),24,.075,5,!1);Un(i,`#d2bceb`),n.push(i)}return Er(n)}var Ir=class{constructor(t,r=[]){this.habitat=t,this.group=new n,this.group.name=`Marine life`,this.rng=J(t.seed+407),this.animals=[];let i=this.rng,a=t.shoal??1,o=t.id===`deep`,s=t.id===`blue`,c=t.id===`kelp`;this.fishCount=Math.round((o?0:s?1050:c?520:610)*a),this.origin=t.origin||[0,0],this.fish=new l(jr(),X(4,{name:`schooling-fish`,motion:1,animalMotion:!0,glow:o?.12:0}),Math.max(1,this.fishCount)),this.fishMotion=new e(new Float32Array(Math.max(1,this.fishCount)*4),4),this.fishMotion.setUsage(T),this.fish.geometry.setAttribute(`aAnimalMotion`,this.fishMotion),this.fish.count=this.fishCount,this.fish.frustumCulled=!1,this.fish.instanceMatrix.setUsage(T),this.group.add(this.fish),this.fishData=[];for(let e=0;e<this.fishCount;e++){let t=e%5;this.fishData.push({school:t,phase:i()*.7,ox:(i()+i()+i()-1.5)*7,oy:(i()+i()-1)*3.1,oz:(i()+i()-1)*5,scale:(.1+i()*.14)*(s?1.15:1),speed:.025+i()*.012});let n=new O;o?n.set(`#75cddd`):s||c?n.setHSL(.51+i()*.04,.1+i()*.16,.68+i()*.22):t<2?n.setHSL(.065+i()*.045,.8,.57+i()*.15):t===2?n.setHSL(.44+i()*.1,.45,.63):n.setHSL(.105+i()*.025,.48,.7),this.fish.setColorAt(e,n)}for(let[e,t]of this.fishData.entries())Object.assign(t,{id:e,behavior:`school`,maxSpeed:.72+t.school*.035,radius:t.scale*.44,beat:3.8+t.phase,turnRate:2.1});if(this.schoolMotion=new vr(this.fishData,(e,n,r)=>{let i=e.school,a=.018+i*.002,o=n*a+i*1.256,c=12+i*3.3,l=Math.sin(o)*c+e.ox,u=Math.cos(o)*c+e.oz-8-i*4,d=n*.23+e.phase*6+e.ox,f=s?-42:-24,p=Math.max(Y(l,u,t)+.5,f-i*(s?1.4:.45)+e.oy+Math.sin(d)*.1);return Object.assign(r,{x:l+this.origin[0],y:p,z:u+this.origin[1],vx:Math.cos(o)*c*a,vy:Math.cos(d)*.023,vz:-Math.sin(o)*c*a,heading:o,activity:.55,stroke:n*e.beat*q+e.phase*q}),r},{floor:(e,n)=>Y(e-this.origin[0],n-this.origin[1],t),rocks:r,perception:1.5}),a>0){if(!o&&!c)for(let e=0;e<2;e++)this.addAnimal(`manta`,Mr(),X(4,{motion:2,animalMotion:!0}),e);if(c)for(let e=0;e<3;e++)this.addAnimal(`turtle`,Nr(),X(4,{motion:14,animalMotion:!0}),e);if(s&&this.addAnimal(`whale`,Pr(),X(4,{motion:4,animalMotion:!0}),0),o||s)for(let e=0;e<Math.round((o?5:2)*Math.min(1.5,a)*(t.jellies??.65));e++){let t=X(5,{motion:3,glow:o?1.1:.6,opacity:.8,transparent:!0,depthWrite:!1});this.addAnimal(`jelly`,Fr(i),t,e)}}this.update(0,new h(0,0,100))}addAnimal(e,t,n,r){let i=new p(t,n);i.name=e,this.group.add(i);let a=this.rng;this.animals.push({mesh:i,type:e,index:r,phase:a()*q,x:(a()-.5)*75,z:(a()-.5)*80-8,y:.2+a()*.8,scale:e===`jelly`?.12+a()*.2:1})}update(e,t,n={}){let r=this.habitat;r.id;let i=r.id===`blue`;if(r.id,n.visible!==!1){this.schoolMotion.advance(e,n);for(let e=0;e<this.fishCount;e++){let t=this.fishData[e],n=this.schoolMotion.poses[e];wr.position.set(n.x-this.origin[0],n.y,n.z-this.origin[1]),wr.rotation.set(0,n.heading,0),wr.rotateZ(n.pitch),wr.rotateX(n.roll),wr.scale.setScalar(t.scale),wr.updateMatrix(),this.fish.setMatrixAt(e,wr.matrix),this.fishMotion.setXYZW(e,n.stroke,n.effort,n.turn,n.feeding)}this.fish.instanceMatrix.needsUpdate=!0,this.fishMotion.needsUpdate=!0;for(let t of this.animals){let{mesh:n,type:a,index:o}=t;if(a===`manta`){let t=e*.032+o*2.7;n.position.set(Math.sin(t)*24+7,i?-33:-8-o*3,Math.cos(t)*17-13),Tr.set(Math.cos(t)*24,0,-Math.sin(t)*17).normalize(),n.quaternion.setFromUnitVectors(Cr,Tr),n.rotateZ(Math.sin(t)*.07),n.scale.setScalar(o===0?.58:.4)}else if(a===`turtle`){let r=e*.04+o*2.3,i=Sr(a,e,t.phase,-15-o*3+Math.sin(r*2)*1.4),s=Sr(a,e+.1,t.phase,-15-o*3+Math.sin((r+.004)*2)*1.4);n.position.set(Math.sin(r)*16,i,Math.cos(r)*19-4),Tr.set(Math.cos(r)*16,(s-i)/.004,-Math.sin(r)*19).normalize(),n.rotation.set(0,-Math.atan2(Tr.z,Tr.x),0),n.rotateZ(Math.asin(Tr.y)),n.rotateX(Math.sin(r)*.07),n.scale.setScalar(.35+o*.055)}else if(a===`whale`){let r=e*.018,i=Sr(a,e,t.phase,-35+Math.sin(r*1.3)*2.5),o=Sr(a,e+.1,t.phase,-35+Math.sin((r+.0018)*1.3)*2.5);n.position.set(Math.sin(r)*36,i,-11+Math.cos(r)*20),Tr.set(Math.cos(r)*36,(o-i)/.0018,-Math.sin(r)*20).normalize(),n.rotation.set(0,-Math.atan2(Tr.z,Tr.x),0),n.rotateZ(Math.asin(Tr.y)),n.rotateX(Math.sin(r)*.07),n.scale.setScalar(.74)}else a===`jelly`&&(n.position.set(t.x+Math.sin(e*.07+t.phase)*2.5,-r.depth+5+t.y*23+Math.sin(e*.23+t.phase)*1.3,t.z),n.scale.setScalar(t.scale),n.rotation.y=t.phase+e*.018);if(a!==`jelly`){let r=.25+.75*(.5+.5*Math.sin(e*.19+t.phase))**2;n.material.uniforms.uAnimalMotion.value.set(e*(a===`whale`?.9:a===`manta`?1.4:1.7)+t.phase,r,0,0);let i=e-(t.previousTime??e),o=t.pose||={},s=i>0?(n.position.x-(o.x??n.position.x))/i:0,c=i>0?(n.position.y-(o.y??n.position.y))/i:0,l=i>0?(n.position.z-(o.z??n.position.z))/i:0;Object.assign(o,{x:n.position.x,y:n.position.y,z:n.position.z,vx:s,vy:c,vz:l,speed:Math.hypot(s,c,l),effort:r}),t.previousTime=e}}}}},Lr={x:En.deep[0],z:En.deep[1]-22,depth:1420};function Rr(e,t,n,r=1){if(n<1.4||n>135.4||r<=0)return 0;let i=Math.hypot(e-Lr.x,t-Lr.z),a=0;for(let e=0;e<3;e++){let t=n-1.4-e*12;if(t<0||t>110)continue;let o=i-t*22;a+=Math.cos(o*.105)*Math.exp(-o*o/2100)*7.5*r*Math.exp(-t*.018)*G(0,2,t)*(1-e*.22)}return a}function zr(e,t,n={},r={},i={}){let a=Math.max(0,-e.y),o=r.current??1,s=n.windSpeed??5,c=n.storm??0,l=n.windAngle??0,u=Math.exp(-a/65),d=(n.swellHs??1)*.022,f=(.16+s*.018+c*.75)*u,p=Math.sin(t*.7+e.x*.04+e.z*.027)*d*u,m=e.x-Lr.x,h=e.z-Lr.z,g=Math.hypot(m,h),_=Math.exp(-g*g/(1e4+a*42))*(r.upwelling??.65),v={x:(Math.cos(l)*f+Math.sin(t*.05+e.z*.012)*.055+p-h/Math.max(25,g)*_*.12)*o,y:(Math.cos(t*.72+e.x*.06)*d*u+_*.22*(.4+a/1420))*o,z:(Math.sin(l)*f+Math.cos(t*.04+e.x*.01)*.055+m/Math.max(25,g)*_*.12)*o,mixing:(i.mixing??c)*u};for(let t of i.vortices||[]){if(t.w<.001)continue;let n=e.x-t.x,r=e.z-t.y,i=Math.max(1,Math.hypot(n,r)),s=Math.max(1,t.z),c=Math.exp(-i*i/(s*s*3))*Math.exp(-a/(s*1.8))*o;v.x-=r/i*t.w*.08*c,v.y-=t.w*.028*c,v.z+=n/i*t.w*.08*c}for(let[t,n]of i.solitons||[]){if(t.w<.001)continue;let r=Math.hypot(t.x,t.y)||1,i=t.x/r,s=t.y/r,c=Math.max(1,n.x),l=(e.x*i+e.z*s-t.z)/c,u=Math.exp(-l*l)*Math.exp(-a/(c*2))*o;v.x+=i*t.w*.055*u,v.y-=l*t.w*.012*u,v.z+=s*t.w*.055*u}return v}var Br=class{constructor(){this.time=0,this.mixing=0,this.nutrients=.2,this.pulseAge=1e3,this.pulseStrength=0,this.tremors=0}tremor(e=1){this.pulseAge=0,this.pulseStrength=W(e,0,2),this.tremors++}update(e,t={},n={}){if(e<=0)return;this.time+=e,this.pulseAge+=e;let r=W((t.storm??0)*.8+(t.windSpeed??5)/90+(t.swellHs??1)/60,0,1.5);this.mixing+=(r-this.mixing)*(1-Math.exp(-e/4));let i=(n.upwelling??.65)*.48+(this.pulseAge<18?this.pulseStrength*.5:0);this.nutrients+=(W(i*(.8+this.mixing*.35),0,1.4)-this.nutrients)*(1-Math.exp(-e/14))}get sediment(){return this.pulseStrength*Math.exp(-this.pulseAge/14)}get waveActive(){return this.pulseAge>=1.4&&this.pulseAge<135.4&&this.pulseStrength>0}surfaceHeight(e,t){return Rr(e,t,this.pulseAge,this.pulseStrength)}};function Vr(e,t,n={}){let r=n.worldSeed??n.seed??713,i=n.habitatScale??1,a=K(e,t,n),o=-a,s=e/i,c=t/i,l=Math.sin(c*.0031+.4)*95+(Tn(0,c/260,r+37)-.5)*100,u=1-G(48,90,o),d=G(-65,90,e-l),f=u*(1-d),p=u*d,m=G(950,1330,o),h=Tn(s/78,c/78,r+151)*.66+Tn(s/29,c/29,r+883)*.34,g=(.5+.5*Math.sin(s*.04+Math.sin(c*.016)*1.9+Tn(s/190,c/190,r)*3))**10,_=G(.5,.79,h),v=f*(.58+h*.62)*(1-g*.86),y=p*(.45+h*.85)*(1-_*.82),b=u*Math.max(g*.86,_*.72,.12),x=m*(.5+.5*Math.sin((s+Math.sin(c*.012)*42)*.034))**14*(.36+.64*G(.32,.64,Tn(s/130,c/180,r+501))),S=0;for(let[n,[r,i]]of Object.entries(En)){let a=Math.hypot(e-r,t-i);S=Math.max(S,1-G(n===`blue`?55:36,n===`blue`?115:88,a))}return{id:u>.5?p>f?`kelp`:`reef`:o>1100?`deep`:`blue`,y:a,depth:o,reef:f,kelp:p,deep:m,coral:v,canopy:y,meadow:b,vents:x,channel:g,clearing:_,outer:1-S,mosaic:h,inside:Math.hypot(e,t)<=On+64}}function Hr(e,t=3,n=64){let r=Math.floor(e.x/n),i=Math.floor(e.z/n),a=[];for(let e=-t;e<=t;e++)for(let o=-t;o<=t;o++){let t=r+o,s=i+e;Math.hypot((t+.5)*n,(s+.5)*n)>2200+n*2||a.push({x:t,z:s,key:`${t},${s}`,distance:Math.hypot(o,e)})}return a.sort((e,t)=>e.distance-t.distance)}function Ur(e,t,n,r,i){let a=r+1,o=a*a,s=new Float32Array(o*3),c=new Float32Array(o*3),l=new Float32Array(o*3),u=new Float32Array(o*2),d=o>65535?new Uint32Array(r*r*6):new Uint16Array(r*r*6),f=new O(`#b9b29a`),p=new O(`#85857a`),m=new O,g=new h,_=0;for(let o=0;o<=r;o++)for(let h=0;h<=r;h++){let v=o*a+h,y=e+h/r*n,x=t+o/r*n,S=K(y,x,i);s.set([y,S,x],v*3),u.set([y*.01,x*.01],v*2),g.set(K(y-.4,x,i)-K(y+.4,x,i),.8,K(y,x-.4,i)-K(y,x+.4,i)).normalize(),c.set(g.toArray(),v*3),m.copy(f).lerp(p,b.smoothstep(-S,70,420)).multiplyScalar(.93+Math.sin(y*.11)*Math.cos(x*.12)*.045),l.set([m.r,m.g,m.b],v*3),h<r&&o<r&&(d.set([v,v+a,v+1,v+1,v+a,v+a+1],_),_+=6)}let v=new M;for(let[e,t,n]of[[`position`,s,3],[`normal`,c,3],[`color`,l,3],[`uv`,u,2],[`aFlex`,new Float32Array(o),1]])v.setAttribute(e,new w(t,n));return v.setIndex(new w(d,1)),v.computeBoundingSphere(),v}var Wr=class{constructor(e,t,n){this.group=e,this.recipe=t,this.window=n,this.tiles=new Map,this.key=null,this.material=X(0,{name:`local-bathymetry`})}update(e){let t=Math.floor(e.x/64),n=Math.floor(e.z/64),r=`${t},${n}`;if(r===this.key)return!1;let i=new Set;for(let e=-3;e<=3;e++)for(let r=-3;r<=3;r++){let a=t+r,o=n+e,s=`${a},${o}`;if(i.add(s),this.tiles.has(s))continue;let c=new p(Ur(a*64,o*64,64,32,this.recipe),this.material);c.name=`Detailed seabed ${s}`,this.tiles.set(s,c),this.group.add(c)}for(let[e,t]of this.tiles)i.has(e)||(this.group.remove(t),t.geometry.dispose(),this.tiles.delete(e));return this.window.value.set((t-3)*64,(n-3)*64,(t+4)*64,(n+4)*64),this.key=r,!0}};function Gr(e){let t=new n;t.name=`Continuous continental shelf and trench`;let r=X(0,{name:`continental-bathymetry`,farSeabed:!0}),i={value:new F(1,1,0,0)};r.uniforms.uFloorWindow=i;let a=new p(Ur(-2624,-2624,5248,328,e),r);a.name=`Unbroken seabed`,t.add(a),t.floorDetail=new Wr(t,e,i);let o=J(e.seed+918),s=new Z(X(1,{name:`basalt-escarpment`})),c=new Z(X(2,{name:`cold-water-colonies`})),l=Kn(e.seed);for(let t=0;t<160;t++){let n=-210-o()*435,r=(o()-.5)*260,i=K(r,n,e),a=(4+o()**2*32)*(.6+(e.relief??1)*.4),u=l.clone();if(u.scale(3+o()*7,a,3+o()*6),u.rotateY(o()*q),u.translate(r,i+a*.35,n),s.add(u,`#53686d`,o),t%3==0)for(let s=0;s<Math.round(7*(e.life??1));s++){let e=o()*q,s=r+Math.cos(e)*4,l=n+Math.sin(e)*4,u=new h(s,i+a*.8,l),d=u.clone().add(new h((o()-.5)*2,2+o()*3,(o()-.5)*2));c.add(Q(u,d,.06,.025,5),t%2?`#95b8b8`:`#e4c79f`,o);let f=new A(.14,6,4);f.translate(d.x,d.y,d.z),c.add(f,`#d6e9d5`,o)}}for(let t=135;t<1320;t+=48)for(let n=0;n<Math.round(4*(e.life??1));n++){let n=An(t,e).eye[2]-12+(o()-.5)*22,r=14,i=90;for(let a=0;a<20;a++){let a=(r+i)/2;K(a,n,e)<-t?r=a:i=a}let a=(r+i)/2,s=K(a,n,e),l=.9+o()*1.4,u=new h(a-.1,s+.15,n),d=u.clone().add(new h(-l*1.6,l*.5,0));c.add(Q(u,d,.1,.045,6),t<350?`#cdbfb0`:`#759f9e`,o);for(let e=0;e<6;e++){let n=(e/5-.5)*2.3,r=d.clone().add(new h(-Math.cos(n)*l,Math.sin(n)*l*.5,Math.sin(n)*l));c.add(Q(d,r,.04,.012,5),t<350?`#e5c3b1`:`#9bcebf`,o);let i=new A(.1,7,5);i.translate(r.x,r.y,r.z),c.add(i,`#c9dcca`,o)}}return l.dispose(),s.finish(t,`Weathered canyon walls`),c.finish(t,`Cold-water polyps`),t}function Kr(e){let t=new n;t.name=`Life between the surface and the abyss`;let r=[],i=J(e.seed+611),a=(e.shoal??1)*(e.jellies??.65),o=Math.round(14*a),s=Math.round(18*a),c=o+s,u=Fr(i,.65),d=X(5,{name:`twilight-jellies`,motion:3,glow:.85,opacity:.8,transparent:!0}),p=new l(u,d,Math.max(1,c));p.count=c;let m=new D,g=[];for(let t=0;t<c;t++){let n=t>=o,a=n?85+(t-o)/Math.max(1,s-1)*1255+(i()-.5)*5:100+i()*1240,c=n?{eye:[0,-a,-738]}:An(a,e),l=i()*q,u=8+i()*22,d=n?(i()-.5)*24:c.eye[0]+Math.cos(l)*u+8,f=n?-749+(i()-.5)*15:c.eye[2]+Math.sin(l)*u-12;g.push({x:d,y:Math.max(-a,K(d,f,e)+5),z:f,phase:i()*q,size:.14+i()*.24}),r.push({id:`pelagic-jelly-${t}`,type:`jelly`,x:d,y:g[t].y,z:f,span:g[t].size*3.5,visible:!1})}t.add(p),p.frustumCulled=!1;let _=new Z(X(5,{name:`siphonophores`,glow:.9,opacity:.7,transparent:!0})),v=new Z(X(2,{name:`siphonophore-bells`,glow:.8})),y=Math.round(4*a),b=[[330,0],[740,0],[1140,1]];for(let t=0;t<y;t++){let[n,a]=b[t]||[180+t*137%1100,t%2],o=a?{eye:[0,-n,-738]}:An(n,e),s=[],c=14+i()*8;for(let t=0;t<65;t++){let r=t/64,a=new h(o.eye[0]+c+Math.sin(r*5.7)*4,-n+8-r*17,o.eye[2]-16+Math.cos(r*5.7)*3);for(let t=0;t<30&&a.y<K(a.x,a.z,e)+2;t++)a.x-=.7;if(s.push(a),t%2==0){let e=new A(.18+Math.sin(r*Math.PI)*.16,9,7);e.scale(1,1.7,1),e.translate(a.x,a.y,a.z),v.add(e,t%4?`#9edbd7`:`#ebc3a5`,i)}}let l=new f(new j(s),96,.055,5,!1);_.add(l,`#90cfd4`,i),r.push({id:`siphonophore-${t}`,type:`siphonophore`,x:s[32].x,y:s[32].y,z:s[32].z,span:17,visible:!0})}return _.finish(t,`Drifting siphonophore ribbons`),v.finish(t,`Living lantern chains`),{group:t,count:c+y,jellyCount:c,chainCount:y,observables:r,update(e,t){let n=0;for(let i=0;i<c;i++){let a=g[i];r[i].visible=!1,!(t&&(Math.abs(a.y-t.y)>150||Math.hypot(a.x-t.x,a.z-t.z)>145))&&(m.position.set(a.x+Math.sin(e*.08+a.phase)*1.6,a.y+Math.sin(e*.21+a.phase)*1.2,a.z),Object.assign(r[i],{x:m.position.x,y:m.position.y,z:m.position.z,visible:!0}),m.rotation.set(.05*Math.sin(e*.2+a.phase),a.phase+e*.01,0),m.scale.setScalar(a.size),m.updateMatrix(),p.setMatrixAt(n++,m.matrix))}p.count=n,p.instanceMatrix.needsUpdate=!0}}}var qr=[`butterflyfish`,`parrotfish`,`reefshark`,`tuna`,`sunfish`,`dolphin`,`seal`,`lanternfish`,`hatchetfish`,`dragonfish`,`anglerfish`,`gulpereel`,`squid`,`vampire`,`flapjack`,`octopus`,`crab`,`shrimp`,`ventshrimp`,`starfish`,`brittlestar`,`urchin`,`isopod`,`cucumber`,`seapen`];function Jr(e,t=713){if(!qr.includes(e))throw Error(`Unknown creature: `+e);let n=J(t),r=[],i=(e,t=.08)=>new O(e).multiplyScalar(1+(n()-.5)*t);function a(e,t,i=0,a=0,o=0,s=0){Un(e,t,n);let c=e.attributes.position.count;return e.setAttribute(`aGlow`,new N(new Float32Array(c).fill(a),1)),e.setAttribute(`aPart`,new N(new Float32Array(c).fill(i),1)),e.setAttribute(`aPhase`,new N(new Float32Array(c).fill(o),1)),e.setAttribute(`aTissue`,new N(new Float32Array(c).fill(s),1)),e.index||e.setIndex(Array.from({length:c},(e,t)=>t)),r.push(e),e}function o(e,t,n,r=0,i=0,o=24){let s=new A(1,o,Math.max(6,Math.round(o*.65)));return s.scale(...t),s.translate(...e),a(s,n,r,i)}function s(e,t,n=0,r=0,i=0){let o=e.map(e=>new h(...e)),s=new j(o,!0,`centripetal`),c=o.reduce((e,t)=>e.add(t),new h).multiplyScalar(1/o.length),l=new h().crossVectors(o[1].clone().sub(o[0]),o.at(-1).clone().sub(o[0])).normalize(),u=[],d=[],f=[],p=Math.max(36,e.length*9),m=Math.max(...o.map(e=>e.distanceTo(c)));for(let e=0;e<=7;e++)for(let t=0;t<=p;t++){let n=e/7,r=s.getPoint(t/p),i=c.clone().lerp(r,n).addScaledVector(l,Math.sin(n*Math.PI)*m*.045);if(u.push(i.x,i.y,i.z),d.push(t/p,n),e<7&&t<p){let n=e*(p+1)+t;f.push(n,n+1,n+p+1,n+1,n+p+2,n+p+1)}}let g=new M;return g.setAttribute(`position`,new N(u,3)),g.setAttribute(`uv`,new N(d,2)),g.setIndex(f),g.computeVertexNormals(),a(g,t,n,r,i,1)}function c(e,t,n,r=0,i=0,o=.12){let s=new j(e.map(e=>new h(...e))),c=s.computeFrenetFrames(28,!1),l=[],u=[],d=[];for(let e=0;e<=28;e++){let n=e/28,r=s.getPointAt(n),i=t*(o+(1-o)*(1-n)**.7);for(let t=0;t<=9;t++){let a=t/9*q,o=r.clone().addScaledVector(c.normals[e],Math.cos(a)*i).addScaledVector(c.binormals[e],Math.sin(a)*i);if(l.push(o.x,o.y,o.z),u.push(n,t/9),e<28&&t<9){let n=e*10+t;d.push(n,n+1,n+9+1,n+1,n+9+2,n+9+1)}}}let f=new M;return f.setAttribute(`position`,new N(l,3)),f.setAttribute(`uv`,new N(u,2)),f.setIndex(d),f.computeVertexNormals(),a(f,n,r,0,i)}function l(e,t){let n=[],r=[],i=[];for(let t=0;t<=16;t++)for(let a=0;a<=128;a++){let o=t/16,s=a/128*q;if(n.push(...e(s,o)),r.push(a/128,o),t<16&&a<128){let e=t*129+a;i.push(e,e+1,e+128+1,e+1,e+128+2,e+128+1)}}let o=new M;return o.setAttribute(`position`,new N(n,3)),o.setAttribute(`uv`,new N(r,2)),o.setIndex(i),o.computeVertexNormals(),a(o,t,3,0,0,1)}function u(e,t,n,r,i,o=0,s=0,c=0){return a(Q(new h(...e),new h(...t),n,r,6),i,o,s,c)}function d(t,n,r,i=.11,a=`#dfd3a4`){i*=[`lanternfish`,`hatchetfish`,`vampire`].includes(e)?.8:.59;let s=new O(a).lerp(new O(`#493e2b`),.72);for(let e of[-1,1]){let a=o([t,n,r*e],[i,i*.94,i*.22],s,0,0,20),c=o([t+i*.03,n,r*e+e*i*.17],[i*.79,i*.82,i*.18],`#090c0c`,0,0,20);for(let e of[a,c])e.attributes.aTissue.array.fill(2)}}function f(e,t,n=0){let r=[],i=[],o=[],s=(t,n,r)=>{let i=e[Math.max(0,t-1)][r]||0,a=e[t][r]||0,o=e[Math.min(t+1,e.length-1)][r]||0,s=e[Math.min(t+2,e.length-1)][r]||0;return .5*(2*a+(-i+o)*n+(2*i-5*a+4*o-s)*n*n+(-i+3*a-3*o+s)*n*n*n)};for(let t=0;t<=64;t++){let n=t/64,a=n*(e.length-1),c=Math.min(e.length-2,Math.floor(a)),l=a-c,u=s(c,l,0),d=Math.max(.002,s(c,l,1)),f=Math.max(.002,s(c,l,2)),p=s(c,l,3);for(let e=0;e<=36;e++){let a=e/36*q,s=1+Math.sin(u*8.2+a*3)*Math.sin(a*5+u*3.7)*.009;if(r.push(u,p+Math.cos(a)*d*s,Math.sin(a)*f*s),i.push(n,e/36),t<64&&e<36){let n=t*37+e;o.push(n,n+1,n+36+1,n+1,n+36+2,n+36+1)}}}let c=new M;return c.setAttribute(`position`,new N(r,3)),c.setAttribute(`uv`,new N(i,2)),c.setIndex(o),c.computeVertexNormals(),a(c,t,n)}function p(t,r,i,a,o,s=`plain`){let c=r*(.97+n()*.06),l=[`seal`,`dolphin`].includes(e),u=[`parrotfish`,`sunfish`,`vampire`].includes(e),d=f((e===`reefshark`?[[-1.12,.06,.09],[-.9,.24,.29],[-.55,.7,.7],[-.1,1,1],[.4,.88,.94],[.7,.65,.78],[.91,.37,.66],[1.14,.07,.2]]:l?[[-1.15,.045,.07],[-.9,.25,.28],[-.5,.7,.75],[-.1,.99,1],[.35,.97,.98],[.7,.77,.8],[1,.25,.35],[1.05,.02,.03]]:[[-1.12,.035,.04],[-.92,.18,.19],[-.65,.54,.5],[-.25,.96,.93],[.12,1,1],[.49,.88,.87],[.79,u?.63:.57,u?.66:.61],[1,u?.29:.13,u?.32:.18],[1.06,.025,.035]]).map(e=>[e[0]*t,e[1]*c,e[2]*i,0]),a),p=d.attributes.position,m=d.attributes.color,h=new O(a),g=new O(o);for(let e=0;e<p.count;e++){let n=p.getX(e),i=p.getY(e),a=p.getZ(e),o=h.clone().lerp(g,b.smoothstep(-i/r,-.3,.75));s===`bands`&&o.multiplyScalar(.18+.82*b.smoothstep(Math.cos((n+.11)*9.4),.08,.47)),s===`parrot`&&(o.lerp(new O(`#e5a37e`),b.smoothstep(n/t,.3,.9)*.55),Math.sin(n*18+a*14)>.7&&o.multiplyScalar(.7)),s===`spots`&&o.multiplyScalar(.66+.34*b.smoothstep(Math.sin(n*17+a*4)*Math.cos(a*19+i*7)*Math.sin(i*23-n*2),.1,.55)),s===`stripes`&&i>0&&Math.sin(n*18+a*8)>.4&&o.multiplyScalar(.53),m.setXYZ(e,o.r,o.g,o.b)}return d}function m(t,n,r,i=!1){let a=e===`reefshark`?n*1.15:n,o=e===`reefshark`?n*.57:n,c=[[t+.24,0,0],[t-.26,a*.8,0],[t-.68,a,0],[t-.45,a*.3,0],[t-.29,0,0],[t-.46,-o*.32,0],[t-.68,-o,0],[t-.22,-o*.72,0]];s(i?c.map(e=>[e[0],e[2],e[1]]):c,r,1)}function g(e,t,n,r){s([[-e*.55,t*.68,0],[-e*.22,t*2,0],[e*.35,t*.72,0]],r,2);for(let i of[-1,1])s([[e*.3,0,i*n*.75],[-e*.16,-t*.55,i*n*3],[-e*.34,-t*.2,i*n*.65]],r,2,0,i)}function _(e,t,n,r,i,a=`#83e6dd`,s=.035){for(let c=0;c<e;c++)for(let l of[-1,1])o([b.lerp(t,n,c/Math.max(1,e-1)),r,i*l],[s,s,s*.7],a,0,1,8)}function v(e,t,r,i,a,o,s=21){f([[e-a,.018,.015,t],[e-a*.75,r*.35,i*.4,t],[e-a*.3,r*.78,i*.83,t],[e,r,i,t]],`#0b0908`).attributes.aTissue.array.fill(3),c(Array.from({length:41},(n,a)=>{let o=a/40*q;return[e+.008*Math.sin(o*5),t+Math.cos(o)*r,Math.sin(o)*i]}),.025,o,0,0,1);for(let a=0;a<s;a++){let o=(a+.1+n()*.35)/s*q,l=Math.cos(o),u=Math.sin(o),d=.22+n()*.27;c([[e+.012,t+l*r,u*i],[e+.07,t+l*r*(1-d*.5),u*i*(1-d*.35)],[e+.1,t+l*r*(1-d),u*i*(1-d*.7)]],.009+n()*.005,`#c5bca7`,0,0,.015)}}if(e===`butterflyfish`)p(.75,.72,.14,i(`#e7c45c`),`#fff2be`,`bands`),o([.72,-.08,0],[.25,.11,.1],`#d6b663`),m(-.79,.38,`#ecd870`),s([[-.6,.32,0],[-.46,1.18,0],[.17,.7,0],[.57,.4,0]],`#f5dc8a`,2),s([[-.51,-.35,0],[-.32,-.95,0],[.46,-.44,0]],`#eaca65`,2),d(.49,.23,.135,.09);else if(e===`parrotfish`)p(1,.43,.28,i(`#347e70`),`#a5b8a0`,`parrot`),m(-1.08,.48,`#789a78`),g(1,.31,.2,`#557e83`),o([1,-.03,0],[.11,.12,.13],`#a79e83`),u([1.085,-.04,-.105],[1.085,-.04,.105],.009,.009,`#41453a`),d(.7,.19,.245,.105);else if(e===`reefshark`){p(1.72,.38,.42,i(`#7f9195`),`#e5e4cd`),m(-1.93,.83,`#687777`),s([[-.5,.26,0],[-.55,1.2,0],[.5,.27,0]],`#71858a`,2);for(let e of[-1,1]){s([[.75,-.14,e*.3],[-.18,-.48,e*1.46],[-.6,-.18,e*.32]],`#aebcb2`,2),s([[-1.08,-.17,e*.16],[-1.58,-.42,e*.52],[-1.5,-.12,e*.1]],`#71858a`,2);for(let t=0;t<5;t++)u([.77-t*.1,.12,e*.365],[.7-t*.1,-.12,e*.375],.014,.012,`#354f58`)}d(1.45,.07,.286,.06),c([[1.4,-.15,-.27],[1.6,-.19,0],[1.4,-.15,.27]],.018,`#496265`)}else if(e===`tuna`){p(1.2,.39,.31,i(`#3e6273`),`#c5d4d1`),m(-1.4,.74,`#64777e`),g(1.1,.26,.24,`#9d9c79`);for(let e=0;e<6;e++)s([[-.6-e*.1,.18-e*.021,0],[-.71-e*.1,.31-e*.033,0],[-.8-e*.1,.16-e*.021,0]],`#e6cf72`,1);d(.89,.1,.25,.09)}else if(e===`sunfish`){p(.74,1.13,.36,i(`#7b9294`),`#d6d3b7`,`spots`),s([[-.34,.79,0],[-.4,2.33,0],[.22,1.26,0],[.5,.7,0]],`#afbfbb`,2),s([[-.4,-.69,0],[-.45,-2.15,0],[.2,-1.23,0],[.43,-.7,0]],`#c1c4ab`,2),s([[-.63,.78,0],[-1.1,.6,0],[-1.13,-.52,0],[-.62,-.86,0]],`#bfc6b1`,1),o([.79,-.02,0],[.075,.09,.095],`#9c9f90`),d(.49,.38,.31,.09);for(let e of[-1,1])c([[.15,.25,e*.36],[.02,.03,e*.37],[.11,-.15,e*.36]],.014,`#526368`)}else if(e===`dolphin`){p(1.42,.36,.4,i(`#789eab`),`#d8e4d9`),o([1.15,.01,0],[.5,.33,.34],`#8eadb4`),o([1.7,-.075,0],[.45,.1,.12],`#b6cbc7`),m(-1.7,.92,`#839fa8`,!0),s([[-.4,.26,0],[-.54,1,0],[.35,.58,0],[.58,.2,0]],`#789ba5`,2);for(let e of[-1,1])s([[.75,-.16,e*.28],[.08,-.7,e*.88],[-.25,-.26,e*.4]],`#b1c6c5`,2);d(1.2,.075,.32,.064)}else if(e===`seal`){p(1.38,.49,.5,i(`#9a9987`),`#d3c7ab`,`spots`),o([1.22,.15,0],[.54,.41,.37],`#a8aa91`),o([1.64,.05,0],[.21,.23,.27],`#d4cdb2`),o([1.84,.17,0],[.055,.07,.1],`#354747`);for(let e of[-1,1]){s([[.52,-.13,e*.34],[-.16,-.48,e*1.18],[-.52,-.2,e*.7]],`#b7b39a`,2),s([[-1.12,-.05,e*.15],[-1.93,-.12,e*.6],[-1.87,.06,e*.1]],`#9d9f8b`,1);for(let t=0;t<4;t++)c([[1.71,.02-t*.04,e*.18],[1.85,.03-t*.05,e*.43],[1.72,.08-t*.1,e*.67]],.008,`#e9e5d3`)}d(1.46,.3,.27,.087)}else if(e===`lanternfish`)p(.82,.23,.19,i(`#698b9c`),`#c1d5d0`),m(-.9,.29,`#729faf`),g(.78,.19,.13,`#82a4b3`),d(.56,.04,.17,.13,`#b3d6c4`),_(10,-.65,.59,-.16,.16,`#91f4d8`,.032);else if(e===`hatchetfish`)f([[-.92,.035,.023,.12],[-.64,.17,.044,.08],[-.36,.39,.076,-.12],[.02,.59,.1,-.12],[.4,.57,.13,-.025],[.69,.36,.14,.15],[.86,.045,.043,.28]],i(`#89979c`)),m(-.99,.2,`#77878f`),d(.56,.29,.13,.13,`#9da490`),_(8,-.38,.48,-.54,.072,`#a1ccd5`,.019);else if(e===`dragonfish`)f([[-1.18,.025,.02,0],[-.82,.1,.08,0],[-.3,.15,.13,0],[.25,.15,.14,0],[.7,.17,.17,0],[1.05,.18,.18,.01],[1.28,.115,.14,-.025]],i(`#373a38`)),m(-1.22,.24,`#535e5d`),v(1.285,-.025,.11,.135,.2,`#5a5c52`,17),c([[1.04,-.15,0],[1.24,-.73,.04],[1.78,-.78,0]],.02,`#91b2aa`,5),o([1.78,-.78,0],[.034,.038,.033],`#d3e3c7`,5,1),d(1.02,.11,.14,.073),_(12,-.94,.7,-.1,.14,`#c9e8ce`,.015),g(.85,.1,.1,`#718b91`);else if(e===`anglerfish`){let e=i(`#38332d`);f([[-1,.04,.035,.04],[-.73,.14,.12,.07],[-.4,.41,.36,.12],[-.02,.59,.48,.14],[.3,.66,.51,.13],[.58,.58,.46,.075],[.74,.49,.41,.025]],e),v(.748,.025,.48,.4,.48,e,29),d(.52,.48,.411,.067,`#6b5940`),m(-1.03,.27,`#4b443b`);for(let e of[-1,1])s([[-.2,-.08,e*.38],[-.41,-.4,e*.69],[-.78,-.28,e*.46],[-.62,-.1,e*.26]],`#574e43`,2);s([[-.72,.2,0],[-.57,.58,0],[-.36,.47,0],[-.3,.36,0]],`#4c443a`,2),c([[.18,.76,0],[.28,1.38,.02],[.79,1.46,.035],[1.04,1.08,0]],.013,`#6d6654`,5),o([1.04,1.08,0],[.05,.059,.045],`#d8e9d0`,5,1)}else if(e===`gulpereel`)f([[-4.7,.004,.004,-.15],[-3.4,.025,.02,-.17],[-2.1,.06,.05,-.09],[-.9,.11,.095,-.06],[-.1,.19,.18,-.05],[.5,.32,.32,-.13],[1.06,.37,.35,-.16],[1.49,.32,.31,-.1]],i(`#302e2c`),1),v(1.49,-.1,.315,.3,.67,`#4b4438`,13),s([[-.2,.11,0],[-1.1,.22,0],[-3.7,-.04,0],[-4.2,-.17,0],[-1.9,-.1,0]],`#494640`,1),d(1.02,.21,.23,.044),o([-4.67,-.15,0],[.018,.018,.018],`#b9d9be`,1,1,8);else if(e===`squid`){p(1.24,.28,.27,i(`#aa8a7c`),`#d3c6b2`,`spots`),o([.96,-.02,0],[.32,.23,.29],`#b8a091`),d(1.05,.02,.265,.17,`#b3aa8d`);for(let e of[-1,1])s([[-1.32,0,0],[-.65,.02,e*.92],[.02,0,e*.3]],`#c89483`,2);for(let e=0;e<8;e++){let t=e/8*q,n=Math.sin(t),r=Math.cos(t);c([[1.12,r*.19,n*.23],[1.83,r*.44-.1,n*.54],[2.45,r*.55-.22,n*.66]],.075,`#ceac99`,3,t)}for(let e of[-1,1])c([[1.09,-.13,e*.2],[2,-.5,e*.36],[3,-.55,e*.6],[3.6,-.21,e*.8]],.045,`#d9c6a4`,3,e),o([3.58,-.22,e*.8],[.23,.07,.085],`#d9c3a3`,3)}else if(e===`vampire`){p(.77,.43,.42,i(`#583331`),`#79483e`),d(.47,.13,.35,.15,`#877d6a`);for(let e of[-1,1])s([[-.64,.22,e*.24],[-.83,.3,e*.84],[-.4,.38,e*.91],[.13,.14,e*.38]],`#70443d`,2);l((e,t)=>{let n=.35+t*(.44+Math.cos(e*8)*.055);return[.36+t*(.91+Math.cos(e*8)*.16),Math.cos(e)*n,Math.sin(e)*n]},`#603834`);for(let e=0;e<8;e++){let t=e/8*q;(e+1)/8*q;let n=[.39,Math.cos(t)*.36,Math.sin(t)*.36],r=[1.44,Math.cos(t)*.85,Math.sin(t)*.85];c([n,[.95,Math.cos(t)*.71,Math.sin(t)*.71],r],.049,`#75473e`,3,t),o(r,[.017,.017,.017],`#b7ced1`,3,.55,8)}}else if(e===`flapjack`||e===`octopus`){let t=e===`flapjack`,r=i(t?`#ac6541`:`#87735a`);f(t?[[-.66,.025,.04,.26],[-.51,.21,.38,.3],[-.24,.31,.58,.33],[.06,.29,.59,.32],[.31,.22,.49,.29],[.49,.13,.3,.25],[.57,.025,.04,.2]]:[[-1.2,.045,.05,.4],[-.89,.28,.32,.42],[-.29,.38,.52,.42],[.04,.33,.41,.35],[.31,.24,.34,.29],[.56,.17,.25,.26],[.67,.035,.05,.21]],r),d(t?.34:.42,t?.35:.38,t?.46:.31,.11,`#7d6144`),t&&l((e,t)=>{let n=.24+t*(.74+Math.cos(e*8)*.09);return[Math.cos(e)*n,.2*(1-t)*(1-t)+.068+Math.cos(e*8)*t*.014,Math.sin(e)*n]},`#ac6c49`);for(let e=0;e<8;e++){let i=e/8*q+(t?0:(n()-.5)*.1),a=t?1.1:1.6+n()*.62,s=[Math.cos(i)*a,.055,Math.sin(i)*a];if(c([[Math.cos(i)*.29,.19,Math.sin(i)*.29],[Math.cos(i+.025)*a*.59,.1,Math.sin(i+.025)*a*.59],s,[s[0]*1.015,t?.073:.1+n()*.11,s[2]*1.015]],t?.062:.12,r,3,i,.055),!t)for(let e=1;e<9;e++)for(let t of[-1,1]){let n=e*a*.088,r=.033*(1-e/13);o([Math.cos(i)*n-Math.sin(i)*t*r,.08,Math.sin(i)*n+Math.cos(i)*t*r],[r,.018,r],`#b49e85`,3,0,8)}}if(t)for(let e of[-1,1])s([[-.35,.46,e*.34],[-.52,.57,e*.62],[-.49,.68,e*.83],[-.25,.7,e*.91],[-.08,.61,e*.71],[-.06,.43,e*.42]],`#b97850`,2)}else if(e===`crab`||e===`isopod`){let t=e===`isopod`,n=i(t?`#b7b5a4`:`#bd967b`);if(t){f([[-1.04,.05,.1,.24],[-.78,.21,.39,.26],[-.23,.27,.49,.27],[.38,.25,.48,.27],[.88,.15,.35,.29],[1.15,.035,.1,.31]],n);for(let e=0;e<8;e++){let t=-.84+e*.24,r=.42+Math.sin(e/7*Math.PI)*.12;o([t,.43,0],[.21,.13,r],e%2?n:`#969589`)}o([1.03,.35,0],[.29,.24,.39],n),d(1.1,.46,.34,.057)}else{o([0,.43,0],[.65,.26,.69],n,0,0,24);for(let e of[-1,1])u([.42,.57,e*.31],[.57,.87,e*.36],.045,.028,n),o([.57,.87,e*.36],[.07,.065,.06],`#263c45`),c([[.48,.43,e*.42],[.95,.78,e*.96],[1.34,.52,e*.86]],.1,n,4,e),o([1.33,.52,e*.84],[.25,.15,.21],`#dcc2a0`,4),c([[1.46,.55,e*.78],[1.72,.57,e*.7],[1.77,.53,e*.82]],.065,`#d8c4a7`,4,e),c([[1.46,.48,e*.99],[1.71,.47,e*1.03],[1.77,.53,e*.87]],.055,`#ccad91`,4,e)}let r=t?7:4;for(let e=0;e<r;e++)for(let i of[-1,1]){let a=(e/(r-1)-.5)*(t?1.6:1.05),o=t?.42:.53;c([[a,t?.27:.41,i*o],[a-.18,t?.21:.6,i*(o+(t?.18:.43))],[a-.32,t?.035:.085,i*(o+(t?.38:.78))]],t?.034:.061,n,4,e*Math.PI*.8+i)}if(t)for(let e of[-1,1])c([[1.1,.43,e*.19],[1.64,.5,e*.32],[2,.28,e*.64]],.022,`#c8c8b0`,4,e)}else if(e===`shrimp`||e===`ventshrimp`){let t=e===`ventshrimp`,n=i(t?`#e4d9bf`:`#ca8f79`);f([[-1.09,.025,.025,.16],[-.85,.075,.08,.21],[-.57,.13,.13,.28],[-.26,.17,.15,.35],[.08,.18,.17,.37],[.43,.17,.2,.34],[.73,.13,.18,.33],[.92,.03,.03,.38]],n,1);for(let e=0;e<6;e++){let n=-.87+e*.25,r=.23+Math.sin(e/6*Math.PI)*.13,i=.08+Math.sin(e/6*Math.PI)*.11;c(Array.from({length:13},(e,t)=>{let a=t/12*Math.PI;return[n,r+Math.sin(a)*i,Math.cos(a)*i]}),.009,t?`#aaa593`:`#8d6558`,1,0,1)}u([.62,.46,0],[1.17,.5,0],.03,.001,n);for(let e of[-1,1]){o([.81,.41,e*.2],[.053,.063,.04],`#354c54`),c([[.8,.42,e*.15],[1.33,.79,e*.38],[1.77,.68,e*.78]],.012,n,3,e),s([[-.92,.17,0],[-1.47,.08,e*.42],[-1.29,.2,0]],n,1);for(let t=0;t<5;t++)c([[.56-t*.18,.2,e*.09],[.4-t*.18,.09,e*.3],[.61-t*.19,.03,e*.42]],.014,n,4,t+e)}}else if(e===`starfish`||e===`brittlestar`){let t=e===`brittlestar`,n=i(t?`#c9bf9f`:`#d98b6d`),r=t?6:5;o([0,.14,0],[t?.27:.4,.14,t?.27:.4],n);for(let e=0;e<r;e++){let i=e/r*q,a=t?1.6:1.2;if(c([[0,.13,0],[Math.cos(i)*a*.43,.19,Math.sin(i)*a*.43],[Math.cos(i+.12)*a,.08,Math.sin(i+.12)*a]],t?.052:.23,n,3,i,.06),t)for(let e=1;e<7;e++)for(let t of[-1,1]){let n=Math.cos(i)*e*.2,r=Math.sin(i)*e*.2;u([n,.15,r],[n+Math.cos(i+t*Math.PI/2)*.095,.17,r+Math.sin(i+t*Math.PI/2)*.095],.009,.002,`#e0d6b7`,3)}}}else if(e===`urchin`){o([0,.34,0],[.4,.32,.4],i(`#69677e`),0,0,22);for(let e=0;e<90;e++){let t=e/89*1.3-.3,r=e*2.399963,i=Math.sqrt(1-t*t),a=[Math.cos(r)*i,t,Math.sin(r)*i],o=.36+n()*.24;u([a[0]*.36,.34+a[1]*.29,a[2]*.36],[a[0]*(.36+o),.34+a[1]*(.29+o),a[2]*(.36+o)],.019,.001,e%3?`#9c94aa`:`#d0c5bd`)}}else if(e===`cucumber`){o([0,.35,0],[1.05,.34,.43],i(`#b69a92`),0,0,26);for(let e=0;e<6;e++)for(let t of[-1,1]){let n=-.76+e*.3;c([[n,.27,t*.25],[n,.14,t*.5],[n+.08,.05,t*.59]],.054,`#d4b3a0`,4,e+t),c([[n,.59,t*.14],[n-.04,.71,t*.19],[n-.08,.77,t*.22]],.032,`#b79e8c`,3,e+t)}o([1.02,.36,0],[.06,.15,.17],`#7d7775`)}else if(e===`seapen`){u([0,0,0],[0,2.1,0],.085,.025,i(`#cab6a7`),3);for(let e=0;e<14;e++)for(let t of[-1,1]){let n=.36+e*.115,r=Math.sin((e+2)/17*Math.PI)*.67;c([[0,n,0],[t*r*.6,n+.12,0],[t*r,n+.2,.03]],.055,`#d3b9ad`,3,e*.2+t);for(let e=1;e<5;e++)u([t*r*e/5,n+e*.03,0],[t*r*e/5,n+.16+e*.03,.04],.02,.005,`#e7d1b9`,3)}}let y=ar(r,!1);return r.forEach(e=>e.dispose()),y.scale(.94+n()*.12,.94+n()*.12,.94+n()*.12),y.computeBoundingBox(),y.computeBoundingSphere(),y.userData.creature=e,y}var Yr={butterflyfish:{name:`Butterflyfish`,motion:5,behavior:`forage`,size:.15,skin:0},parrotfish:{name:`Parrotfish`,motion:5,behavior:`forage`,size:.27,skin:0},reefshark:{name:`Reef sharks`,motion:5,behavior:`cruise`,size:.55,hunter:!0,skin:4},tuna:{name:`Tuna`,motion:5,behavior:`school`,size:.49,hunter:!0,skin:0},sunfish:{name:`Ocean sunfish`,motion:13,behavior:`hover`,size:.6,skin:4},dolphin:{name:`Dolphins`,motion:10,behavior:`cruise`,size:.68,skin:4},seal:{name:`Seals`,motion:15,behavior:`cruise`,size:.5,skin:4},lanternfish:{name:`Lanternfish`,motion:5,behavior:`school`,size:.105,skin:0},hatchetfish:{name:`Hatchetfish`,motion:5,behavior:`school`,size:.09,skin:0},dragonfish:{name:`Dragonfish`,motion:8,behavior:`hover`,size:.22,hunter:!0,skin:5},anglerfish:{name:`Anglerfish`,motion:5,behavior:`hover`,size:.29,hunter:!0,skin:5},gulpereel:{name:`Gulper eels`,motion:8,behavior:`hover`,size:.2,hunter:!0,skin:5},squid:{name:`Squid`,motion:6,behavior:`jet`,size:.24,skin:1},vampire:{name:`Vampire squid`,motion:7,behavior:`hover`,size:.23,skin:1},flapjack:{name:`Flapjack octopuses`,motion:7,behavior:`hover`,size:.22,skin:1},octopus:{name:`Octopuses`,motion:7,behavior:`crawl`,size:.36,benthic:!0,skin:1},crab:{name:`Crabs`,motion:9,behavior:`crawl`,size:.17,benthic:!0,skin:2},shrimp:{name:`Midwater shrimp`,motion:12,behavior:`jet`,size:.066,skin:2},ventshrimp:{name:`Vent shrimp`,motion:12,behavior:`crawl`,size:.038,benthic:!0,skin:2},starfish:{name:`Sea stars`,motion:11,behavior:`settled`,size:.16,benthic:!0,skin:3},brittlestar:{name:`Brittle stars`,motion:11,behavior:`settled`,size:.13,benthic:!0,skin:3},urchin:{name:`Sea urchins`,motion:0,behavior:`settled`,size:.13,benthic:!0,skin:3},isopod:{name:`Giant isopods`,motion:9,behavior:`crawl`,size:.19,benthic:!0,skin:2},cucumber:{name:`Sea cucumbers`,motion:9,behavior:`crawl`,size:.26,benthic:!0,skin:3},seapen:{name:`Sea pens`,motion:11,behavior:`settled`,size:.46,benthic:!0,skin:3}},Xr={butterflyfish:[.3,2.8],parrotfish:[.45,1.8],reefshark:[1.15,.85],tuna:[1.35,1.7],sunfish:[.24,.55],dolphin:[1.55,.75],seal:[.9,.85],lanternfish:[.18,3.2],hatchetfish:[.13,3],dragonfish:[.12,.65],anglerfish:[.065,.5],gulpereel:[.16,.65],squid:[.62,.6],vampire:[.07,.28],flapjack:[.085,.4],octopus:[.05,.4],crab:[.085,.5],shrimp:[.13,1.5],ventshrimp:[.026,.5],isopod:[.022,.35],cucumber:[.004,.1]},Zr={butterflyfish:1,parrotfish:1.05,reefshark:1.5,tuna:1.3,sunfish:1.55,dolphin:1.5,seal:1.4,vampire:1.8,flapjack:1.9,octopus:1.7,crab:1.2},Qr=[{min:70,max:200,types:[`tuna`,`squid`,`shrimp`]},{min:200,max:530,types:[`lanternfish`,`hatchetfish`,`squid`,`shrimp`]},{min:530,max:930,types:[`vampire`,`dragonfish`,`lanternfish`,`hatchetfish`,`shrimp`]},{min:930,max:1450,types:[`anglerfish`,`gulpereel`,`dragonfish`,`flapjack`,`shrimp`]}];function $r(e){return Qr.find(t=>e>=t.min&&e<t.max)||Qr[0]}function ei(e={}){let t={...e,...Mn(e),seed:Nn(e.seed,713)},n=t.seed,r=[],i=J(n+90217),a=0,o=0;function s(e,n,s,c,l=8,u=0,d=0){let f=Yr[e],p=t.shoal*(f.benthic?t.benthos:f.hunter?t.predators:1),m=Math.round(n*p),h=o++,g=d||i()*q;for(let n=0;n<m;n++){let o=n===0,d=i()*q,p=o?0:Math.sqrt(i())*l,m=s[0]+Math.cos(d)*p,_=s[2]+Math.sin(d)*p,v=f.size*(.78+i()*.43),y=f.benthic?K(m,_,t):s[1]+(o?0:(i()-.5)*l*.52);if(!f.benthic&&y<-100)for(let e=0;e<18&&!(y>Math.max(K(m-6,_,t),K(m+6,_,t),K(m,_+4,t))+3);e++)m*=.75;r.push({id:a++,type:e,zone:c,benthic:!!f.benthic,hunter:!!f.hunter,x:m,y,z:_,phase:o?0:i()*q,cohort:g,school:h,anchorX:s[0],anchorY:s[1],anchorZ:s[2],behavior:f.behavior,maxSpeed:Xr[e]?.[0]??0,beat:Xr[e]?.[1]??0,pursuer:e===`reefshark`||e===`tuna`,reverse:f.behavior===`jet`,sideways:e===`crab`,radius:v*(e===`sunfish`?.85:f.benthic?.45:.5),turnRate:f.behavior===`cruise`?.85:1.4,personalSpace:v*(Zr[e]??.7),scale:v,variant:n%2,heading:u+(i()-.5)*.5,speed:(.72+i()*.55)*(f.behavior===`cruise`?1.4:1),orbit:f.behavior===`school`?1.2:f.behavior===`cruise`?7:.45})}}function c(e,t,n,r,i,a,o=9,c=0){let l=En[e];s(t,n,[l[0]+r,i,l[1]+a],e,o,c)}c(`reef`,`butterflyfish`,30,-4,-27,19,7),c(`reef`,`parrotfish`,18,6,-27,16,7,Math.PI),c(`reef`,`reefshark`,3,-9,-16,-2,15),c(`reef`,`octopus`,5,-7,0,17,13),c(`reef`,`crab`,12,7,0,22,17),c(`reef`,`starfish`,24,-3,0,21,26),c(`reef`,`urchin`,21,12,0,9,23),c(`kelp`,`seal`,4,-5,-21,15,17),c(`kelp`,`crab`,18,3,0,20,21),c(`kelp`,`octopus`,5,-7,0,12,20),c(`kelp`,`starfish`,26,-6,0,18,24),c(`kelp`,`urchin`,35,9,0,16,27),c(`blue`,`sunfish`,3,10,-43,21,15,Math.PI),c(`blue`,`tuna`,18,-12,-47,12,15),c(`blue`,`dolphin`,5,-10,-24,1,19),c(`blue`,`squid`,9,6,-53,13,17,Math.PI),c(`blue`,`reefshark`,2,-15,-56,-12,18);for(let e of[105,200,315,445,600,750,890,1e3,1120,1250,1360])for(let n of[!1,!0]){let r=n?{eye:[0,-e,-724],look:[0,-e-6,-764]}:An(e,t),i=r.look[0]-r.eye[0],a=r.look[2]-r.eye[2],o=Math.hypot(i,a),c=[i/o,a/o],l=[-c[1],c[0]],u=$r(e).types,d=e<200?`slope`:e<530?`upper-twilight`:e<930?`lower-twilight`:`midnight`;for(let i=0;i<u.length;i++){let a=u[i],o=Yr[a],f=(i-(u.length-1)/2)*1.8,p=5.5+i%2*4.5;if(n&&a===`flapjack`)continue;let m=r.eye[0]+c[0]*p+l[0]*f,h=r.eye[2]+c[1]*p+l[1]*f,g=a===`flapjack`?K(m,h,t)+1:-e-.9+(i%3-1)*1.05;s(a,o.behavior===`school`?17:a===`shrimp`?7:1,[m,g,h],d,2.4,i%2?Math.PI:0,e*.01+i)}if(!n&&e>180){let e=K(r.eye[0]+9,r.eye[2]-5,t);s(`seapen`,7,[r.eye[0]+9,e,r.eye[2]-5],d,10),s(`brittlestar`,5,[r.eye[0]+6,e,r.eye[2]-6],d,9)}}let l=(e,n)=>K(e,n+En.deep[1],t);return c(`deep`,`anglerfish`,1,2,l(2,26)+3.6,26,5,Math.PI),c(`deep`,`gulpereel`,1,7,l(7,18)+4,18,7),c(`deep`,`flapjack`,2,-2,l(-2,28)+.8,28,5),c(`deep`,`isopod`,5,-1,0,28,9),c(`deep`,`crab`,8,4,0,24,15),c(`deep`,`ventshrimp`,52,-8,0,14,8),c(`deep`,`ventshrimp`,35,11,0,-9,7),c(`deep`,`brittlestar`,27,-5,0,22,19),c(`deep`,`cucumber`,12,5,0,24,15),c(`deep`,`seapen`,17,-10,0,6,21),r}function ti(e,t,n,r={}){let i=Yr[e.type],a=e.phase,o=t*e.speed,s=e.x,c=e.y,l=e.z,u=0,d=.5,f=o*2+a;if(i.behavior===`cruise`){let t=o*.037+a,n=e.orbit*1.6;s+=Math.sin(t)*n+Math.sin(t*.63)*1.3,l+=(Math.cos(t)-1)*n*.7,c+=Math.sin(o*.065+a)*(e.type===`reefshark`?3.2:1.8)}else if(i.behavior===`school`){let n=t*.052+e.cohort,r=e.type===`tuna`?5:1.7;s+=(Math.sin(n)-Math.sin(e.cohort))*r,l+=(Math.cos(n*.81)-Math.cos(e.cohort*.81))*r*.65,c+=Math.sin(t*.18+e.cohort)*.14+Math.sin(o*.37+a)*.07}else if(i.behavior===`forage`){let t=(o*.025+a/q)%1,r=e=>(e=Math.max(0,Math.min(1,e)),e*e*(3-2*e));u=r((t-.2)/.18)*(1-r((t-.65)/.18));let i=e.feedingPoint||{x:e.x+Math.cos(e.heading)*1.2,z:e.z-Math.sin(e.heading)*1.2},f=i.y??K(i.x,i.z,n);s+=(i.x-e.x)*u+Math.sin(o*.15+a)*.7*(1-u),l+=(i.z-e.z)*u+Math.cos(o*.11+a)*.45*(1-u),c+=(f+Math.max(.16,e.scale*.6)-c)*u,d=1-u*.85}else if(i.behavior===`jet`){let t=o*(e.type===`shrimp`?2.4:1.7)+a,n=(t-.8*Math.sin(t))*.07,r=Math.min(2.5,e.scale*5);s+=Math.sin(n)*r,l+=(Math.cos(n)-1)*r*.65,c+=Math.sin(n*.7)*e.scale*.4,f=t,d=.2+.8*(1-Math.cos(t))*.5}else if(i.behavior===`hover`)s+=Math.sin(o*.16+a)*e.orbit,l+=Math.cos(o*.14+a)*e.orbit*.6,c+=Math.sin(o*.21+a)*e.scale*.35,d=.15;else if(i.behavior===`crawl`){let t=(o+a*3)/22,n=Math.floor(t),r=Math.max(0,Math.min(1,(t-n-.22)/.52)),i=(n+r*r*(3-2*r))*.48+a,c=Math.min(.75,e.maxSpeed*6);s+=(Math.sin(i)-Math.sin(a))*c,l+=(Math.cos(i)-Math.cos(a))*c*.73,d=r>0&&r<1?6*r*(1-r):0}(e.type===`dolphin`||e.type===`seal`)&&(c=Sr(e.type,t,a,c));let p=K(s,l,n);return e.benthic?c=p+.012:(c=Math.max(c,p+Math.max(.32,e.scale*1.2)),c=Math.min(e.type===`dolphin`||e.type===`seal`?-.35:-2.5,c)),Object.assign(r,{x:s,y:c,z:l,feeding:u,activity:d,stroke:f}),r}var ni={};function ri(e,t,n,r={}){ti(e,t,n,r),ti(e,t+.04,n,ni);let i=(ni.x-r.x)/.04,a=(ni.y-r.y)/.04,o=(ni.z-r.z)/.04,s=Math.hypot(i,o),c=s>1e-4?-Math.atan2(o,i)+(e.reverse?Math.PI:0)+(e.sideways?Math.PI/2:0):e.heading;return Object.assign(r,{vx:i,vy:a,vz:o,heading:c,pitch:Math.atan2(a,Math.max(.025,s))*.6-r.feeding*.55,roll:0}),r}var ii=class{constructor(t,r=[]){this.recipe={...t,...Mn(t),seed:Nn(t.seed,713)},this.group=new n,this.group.name=`Depth communities`,this.population=ei(this.recipe),this.pools=[];let i=r.flatMap(e=>(e.feedingPoints||[]).map(t=>({...t,rock:e}))).filter(e=>e.y>K(e.x,e.z,this.recipe)+.12);for(let e of this.population)if(e.behavior===`forage`){let t=null,n=144;for(let r of i){let i=(r.x-e.x)**2+(r.z-e.z)**2;i<n&&(n=i,t=r)}t&&(e.feedingPoint=t)}this.motion=new vr(this.population,(e,t,n)=>ri(e,t,this.recipe,n),{floor:(e,t)=>K(e,t,this.recipe),rocks:r,perception:4}),this.poses=this.motion.poses,this.nearbySpecies=[],this.hunters=[],this.visibleCount=0;let a=[...new Set(this.population.map(e=>e.type))];for(let t of a)for(let n of[0,1]){let r=this.population.filter(e=>e.type===t&&e.variant===n);if(!r.length)continue;let i=Yr[t],a=Jr(t,this.recipe.seed+t.length*7919+n*313),o=a.boundingBox,s=o.getSize(new h);for(let e of r)e.span=Math.max(s.x,s.y,s.z)*e.scale,e.centerY=(o.min.y+o.max.y)*.5*e.scale;let c=new e(new Float32Array(r.length*4),4);c.setUsage(T),a.setAttribute(`aAnimalMotion`,c);let u=X(4,{name:t,fauna:!0,animalMotion:!0,motion:i.motion,skin:i.skin,anchored:!!i.benthic}),d=new l(a,u,r.length);d.name=i.name,d.frustumCulled=!1,d.instanceMatrix.setUsage(T),d.count=0,this.group.add(d),this.pools.push({mesh:d,members:r,spec:i,motion:c})}this.dummy=new D,this.count=this.population.length,this.typeCount=a.length}update(e,t,n={}){this.motion.advance(e,n),this.hunters.length=0;for(let e of this.population){let t=this.poses[e.id];e.hunter&&this.hunters.push(t)}let r=new Map;this.visibleCount=0;for(let e of this.pools){let n=0;for(let i of e.members){let a=this.poses[i.id],o=t?Math.hypot(a.x-t.x,a.y-t.y,a.z-t.z):0;if(o>135)continue;let s=this.dummy;s.position.set(a.x,a.y,a.z),s.rotation.set(0,a.heading,0),s.rotateZ(a.pitch),s.rotateX(a.roll),s.scale.setScalar(i.scale),s.updateMatrix(),e.motion.setXYZW(n,a.stroke,a.effort,a.turn,a.feeding),e.mesh.setMatrixAt(n++,s.matrix),o<65&&r.set(i.type,Math.min(r.get(i.type)??1/0,o))}e.mesh.count=n,e.mesh.instanceMatrix.needsUpdate=!0,e.motion.needsUpdate=!0,this.visibleCount+=n}this.nearbySpecies=[...r].sort((e,t)=>e[1]-t[1]).slice(0,4).map(([e])=>Yr[e].name)}},ai=[`#b7996b`,`#c4b49b`,`#b28c77`,`#968a9b`,`#8c9473`,`#ad8b7e`];function oi(e,t,n,r){let i=J(wn(e,t,n.seed,72013)),a=[],o=[],s=[],c=n.life??1,l=.5+(n.relief??1)*.5,u=(e,t,n,r,o,s,c=s,l=s,u=`#ffffff`,d=i()*q)=>{let f={type:e,variant:t,key:`${e}:${t}`,x:n,y:r,z:o,sx:s,sy:c,sz:l,color:u,rotation:d};return a.push(f),f};for(let a=0;a<8;a++)for(let d=0;d<8;d++){let f=(e+(d+.15+i()*.7)/8)*64,p=(t+(a+.15+i()*.7)/8)*64,m=Vr(f,p,n);if(!m.inside||i()>m.outer)continue;let h=m.y,g=m.reef+m.kelp,_=Math.floor(i()*4),v=null;if(i()<.22+m.coral*.45+m.canopy*.2+m.deep*.12){let e=(.6+i()**2*3.2)*l,t=e*(m.deep>.5?.5:.65),n=e*1.35,a=e,s=i()*q,c=u(`rock`,_,f,h-t*.25,p,n,t,a,m.deep>.5?`#7b7d73`:`#9a9c87`,s),d=r(`rock`,_),g=d.geometry.boundingBox,y=Math.cos(s),b=Math.sin(s),x=(g.max.x-g.min.x)/2*n,S=(g.max.z-g.min.z)/2*a,C=d.anchors.map(e=>({x:f+e.x*n*y+e.z*a*b,y:c.y+e.y*t,z:p-e.x*n*b+e.z*a*y}));o.push({x:f,y:c.y,z:p,rx:Math.abs(y)*x+Math.abs(b)*S,ry:(g.max.y-g.min.y)/2*t,rz:Math.abs(b)*x+Math.abs(y)*S,feedingPoints:C}),v=C}let y=m.coral*c*(.8+(v?.length?3.2:0)),b=Math.floor(y)+ +(i()<y%1);for(let e=0;e<b;e++){let t=v?.[e%v.length]||{x:f+(i()-.5)*2,y:h,z:p+(i()-.5)*2};v||(t.y=K(t.x,t.z,n));let r=i(),a=r<.43?`coral`:r<.63?`fan`:r<.84?`plate`:`brain`,o=.45+i()**.7*1.45;u(a,_,t.x,t.y-.012+(a===`brain`?o*.23:0),t.z,o,o*(a===`brain`?.43:1),o,ai[Math.floor(i()*ai.length)])}if(i()<m.canopy*c*.48){let e=Math.min(-h-1.7,(19+i()*13)*(n.height??1));u(`kelp`,_,f,h,p,.75+i()*.65,e/24,.8+i()*.5)}if(g>.5&&i()<c*.47){let e=f+3.2,t=p+1.8;u(`algae`,_%2,e,K(e,t,n),t,.55+i()*.65)}if(i()<m.meadow*c*.85)for(let e=0;e<5;e++){let e=i()*q,t=Math.sqrt(i())*2.2,r=f+Math.cos(e)*t,a=p+Math.sin(e)*t;u(`grass`,_%2,r,K(r,a,n)-.015,a,.65+i()*.75)}if(g<.25&&i()<c*(m.deep>.5?.13:.26)){let e=f+3,t=p-2;u(`fan`,_,e,K(e,t,n),t,.45+i()*.95,1+i()*.8,.55,`#b8b4a0`)}if(m.depth>55&&m.depth<600&&i()<.035){let e=(5+i()*13)*l;u(`rock`,_,f,h+e*.2,p,3+i()*3,e*.65,3+i()*3,`#7b8580`),o.push({x:f,y:h+e*.2,z:p,rx:6.5,ry:e*.8,rz:6.5,feedingPoints:[]})}if(i()<m.vents*.8){let e=2.3+i()*5.5,t=.65+i()*.6;u(`chimney`,_,f,h-.08,p,t,e/5,t,`#a3a18f`),o.push({x:f,y:h+e*.45,z:p,rx:t*1.2,ry:e*.56,rz:t*1.2,feedingPoints:[]}),s.push([f,h+e,p]);for(let e=0;e<Math.round(6*c);e++){let e=i()*q,t=1.1+i()*2.4,r=f+Math.cos(e)*t,a=p+Math.sin(e)*t;u(`worms`,_%2,r,K(r,a,n),a,.7+i()*.7)}}}return{key:`${e},${t}`,x:e,z:t,instances:a,rocks:o,vents:s}}var si=class{constructor(e){this.recipe=e,this.group=new n,this.group.name=`Living biomes`,this.cells=new Map,this.forms=new Map,this.pools=new Map,this.rocks=[],this.vents=[],this.last=new h(1e7,1e7,1e7),this.focusKey=null,this.revision=0,this.visibleInstances=0,this.dummy=new D,this.color=new O,this.range=190}form(e,t){let n=`${e}:${t}`;if(!this.forms.has(n)){let r=ir(e,t);r.geometry.computeBoundingBox(),e===`rock`&&(r.anchors=[[0,0],[.4,.2],[-.4,-.2],[.3,-.43],[-.3,.43],[.6,-.1],[-.6,.1]].map(([e,t])=>({x:e,y:qn(r.geometry,e,t,0),z:t}))),this.forms.set(n,r)}return this.forms.get(n)}update(e){let t=Hr(e),n=`${Math.floor(e.x/64)},${Math.floor(e.z/64)}`,r=!1;if(this.focusKey!==n){let e=new Set(t.map(e=>e.key));for(let e of t)this.cells.has(e.key)||this.cells.set(e.key,oi(e.x,e.z,this.recipe,(e,t)=>this.form(e,t)));for(let t of this.cells.keys())e.has(t)||this.cells.delete(t);this.rocks=[...this.cells.values()].flatMap(e=>e.rocks),this.vents=[...this.cells.values()].flatMap(e=>e.vents),this.focusKey=n,this.revision++,r=!0}return(r||this.packedRange!==this.range||this.last.distanceToSquared(e)>100)&&(this.pack(e),this.last.copy(e),this.packedRange=this.range),r}pack(e){let t=new Map;this.visibleInstances=0;for(let n of this.cells.values())for(let r of n.instances){let n=r.type===`kelp`?28:Math.max(r.sx,r.sy,r.sz)*2,i=this.detailRange(r.type);if(Math.hypot(r.x-e.x,r.y+n*.4-e.y,r.z-e.z)>i+n+12)continue;let a=t.get(r.key);a||t.set(r.key,a=[]),a.push(r)}for(let[e,n]of this.pools)t.has(e)||(n.mesh.count=0,n.mesh.visible=!1);for(let[e,n]of t){let t=this.pools.get(e);if(!t||t.capacity<n.length){let r=this.form(n[0].type,n[0].variant),i=2**Math.ceil(Math.log2(Math.max(64,n.length))),a=t?.mesh.material||X(r.kind,{name:`biome-${e}`,pattern:r.pattern,biome:!0});a.uniforms.uSceneryRange={value:this.detailRange(n[0].type)},t&&(this.group.remove(t.mesh),t.mesh.dispose());let o=new l(r.geometry,a,i);o.name=`Biome ${e}`,o.frustumCulled=!1,t={mesh:o,capacity:i},this.pools.set(e,t),this.group.add(o)}let r=0;t.mesh.visible=!0,t.mesh.material.uniforms.uSceneryRange.value=this.detailRange(n[0].type);for(let e of n)this.dummy.position.set(e.x,e.y,e.z),this.dummy.scale.set(e.sx,e.sy,e.sz),this.dummy.rotation.set(0,e.rotation,0),this.dummy.updateMatrix(),t.mesh.setMatrixAt(r,this.dummy.matrix),t.mesh.setColorAt(r,this.color.set(e.color)),r++;t.mesh.count=r,t.mesh.instanceMatrix.needsUpdate=!0,t.mesh.instanceColor.needsUpdate=!0,this.visibleInstances+=r}}detailRange(e){return(e===`grass`?82:e===`algae`?105:e===`worms`?120:[`coral`,`fan`,`plate`,`brain`].includes(e)?155:190)*this.range/190}},ci={name:`Schooling fish`,motion:1,behavior:`school`,size:.15,skin:0},li=e=>e===`shoal`?ci:Yr[e];function ui(e,t,n,r=null){let i=r===null?`bed:${e},${t}`:`water:${e},${r},${t}`,a=r===null?64:128,o=J(wn(e,t,n.seed,52037+(r??-17)*7919)),s=(e+.22+o()*.56)*a,c=(t+.22+o()*.56)*a,l=Vr(s,c,n),u=[];if(!l.inside||!(n.shoal>0))return u;let d=(e,t,a,d=9)=>{let f=li(e),p=t*(n.shoal*(f.benthic?n.benthos:f.hunter?n.predators:1)*(r===null?l.outer:1)),m=Math.floor(p)+ +(o()<p%1),h=o()*q;for(let t=0;t<m;t++){let t=o()*q,r=Math.sqrt(o())*d,p=s+Math.cos(t)*r,m=c+Math.sin(t)*r,g=K(p,m,n),_=f.size*(.8+o()*.4),v=f.benthic?g:a+(o()-.5)*Math.min(5,d*.4);if(!f.benthic&&(v<g+.5||v>-.5))continue;let y=u.length;u.push({id:y,uid:`${i}:${y}`,type:e,zone:l.id,benthic:!!f.benthic,hunter:!!f.hunter,x:p,y:v,z:m,anchorX:s,anchorY:a,anchorZ:c,phase:o()*q,cohort:h,school:h,behavior:f.behavior,maxSpeed:e===`shoal`?.66:Xr[e]?.[0]??0,beat:e===`shoal`?3.8:Xr[e]?.[1]??0,pursuer:e===`reefshark`||e===`tuna`,reverse:f.behavior===`jet`,sideways:e===`crab`,radius:_*(e===`sunfish`?.85:f.benthic?.45:.5),personalSpace:_*(Zr[e]??.7),turnRate:f.behavior===`cruise`?.85:1.4,scale:_,variant:Math.floor(o()*2),heading:o()*q,speed:.72+o()*.55,orbit:f.behavior===`school`?1.2:f.behavior===`cruise`?7:.45})}};if(r!==null){let e=r===0?36:(r+.5)*128,t=-e;if(e>l.depth-18||o()<.34)return u;let n=$r(e).types,i=e<80&&o()<.6?`shoal`:n[Math.floor(o()*n.length)];return i===`flapjack`?u:(d(i,li(i).behavior===`school`?18:i===`shrimp`?4:1.2,t,6),e<180&&o()<.25&&d(`dolphin`,2,-18,12),u)}if(l.id===`reef`)d(`shoal`,19,l.y+5.5,10),d(`butterflyfish`,5,l.y+2.8,12),d(`parrotfish`,3,l.y+2.5,11),d(`reefshark`,.22,l.y+10,15),d(`octopus`,.65,0,13),d(`crab`,2.5,0,19),d(`starfish`,3,0,18),d(`urchin`,3,0,16);else if(l.id===`kelp`)d(`shoal`,23,l.y+7,11),d(`seal`,.2,l.y+14,14),d(`octopus`,.5,0,14),d(`crab`,3,0,17),d(`starfish`,3,0,19),d(`urchin`,4,0,18);else if(l.id===`deep`)d(`anglerfish`,.35,l.y+3.5,11),d(`flapjack`,.32,l.y+1.5,10),d(`isopod`,1.3,0,16),d(`crab`,1.8,0,16),d(`brittlestar`,2.6,0,21),d(`cucumber`,2,0,18),d(`seapen`,3,0,20),l.vents>.08&&d(`ventshrimp`,12*l.vents+2,0,10);else{if(l.depth<180)d(`shoal`,16,l.y+10,12),d(`tuna`,2,l.y+20,16),d(`sunfish`,.2,l.y+14,10);else{let e=$r(l.depth-12).types,t=e[Math.floor(o()*e.length)];d(t,Yr[t].behavior===`school`?8:t===`shrimp`?3:.6,l.y+10,8)}d(`seapen`,3.5,0,17),d(`brittlestar`,2.5,0,18),d(`crab`,1.4,0,16)}return u}function di(e,t,n,r){if(e.type!==`shoal`)return ri(e,t,n,r);let i=t*.048+e.cohort,a=(Math.sin(i)-Math.sin(e.cohort))*5,o=(Math.cos(i)-Math.cos(e.cohort))*4,s=e.x+a,c=e.z+o,l=Math.max(K(s,c,n)+.65,e.y+Math.sin(t*.3+e.phase)*.16);return Object.assign(r,{x:s,y:l,z:c,vx:Math.cos(i)*.24,vy:0,vz:-Math.sin(i)*.192,heading:i,activity:.55,stroke:t*e.beat*q+e.phase})}var fi=class{constructor(e){this.recipe=e,this.group=new n,this.group.name=`Wildlife across the biomes`,this.cells=new Map,this.pools=new Map,this.focus=null,this.rockField=null,this.population=[],this.observables=[],this.hunters=[],this.nearbySpecies=[],this.visibleCount=0,this.dummy=new D,this.color=new O}updateCells(e,t,n){let r=`${Math.floor(e.x/64)},${Math.floor(e.y/64)},${Math.floor(e.z/64)}`;if(r===this.focus&&n===this.rockField)return;let i=new Map;for(let t of Hr(e,3)){let n=(t.x+.5)*64,r=(t.z+.5)*64,a=K(n,r,this.recipe);Math.hypot(n-e.x,r-e.z)<190&&e.y-a>-18&&e.y-a<105&&i.set(`bed:${t.key}`,{x:t.x,z:t.z,layer:null})}let a=Math.floor(-e.y/128);if(e.y<30)for(let t of Hr(e,2,128))for(let n=Math.max(0,a-1);n<=a+1;n++){let r=n===0?-36:-(n+.5)*128,a=(t.x+.5)*128,o=(t.z+.5)*128;Math.hypot(a-e.x,r-e.y,o-e.z)<200&&i.set(`water:${t.x},${n},${t.z}`,{x:t.x,z:t.z,layer:n})}for(let[e,t]of this.cells)i.has(e)||this.cells.delete(e);for(let[e,r]of i){let i=this.cells.get(e);if(!i){let a=ui(r.x,r.z,this.recipe,r.layer);for(let e of a)if(e.behavior===`forage`){let t=225;for(let r of n.near(e.x,e.z))for(let n of r.feedingPoints||[]){let i=(e.x-n.x)**2+(e.z-n.z)**2;i<t&&(t=i,e.feedingPoint={...n,rock:r})}}let o=new vr(a,(e,t,n)=>di(e,t,this.recipe,n),{floor:(e,t)=>K(e,t,this.recipe),rocks:n,perception:2.5});o.reset(t),i={animals:a,motion:o},this.cells.set(e,i);for(let e of a)e.pose=o.poses[e.id]}i.motion.rocks=n}this.population=[...this.cells.values()].flatMap(e=>e.animals),this.focus=r,this.rockField=n}pool(t,n,r){let i=`${t}:${n}`,a=this.pools.get(i);if(a&&a.capacity>=r)return a;let o=li(t),s=2**Math.ceil(Math.log2(Math.max(32,r))),c=a?.mesh.geometry||(t===`shoal`?jr():Jr(t,this.recipe.seed+t.length*7919+n*313));c.computeBoundingBox();let u=c.boundingBox,d=u.getSize(new h),f=a?.mesh.material||X(4,{name:`regional-${t}`,fauna:t!==`shoal`,animalMotion:!0,motion:o.motion,skin:o.skin,anchored:!!o.benthic}),p=new e(new Float32Array(s*4),4);p.setUsage(T),c.setAttribute(`aAnimalMotion`,p),a&&(this.group.remove(a.mesh),a.mesh.dispose());let m=new l(c,f,s);return m.name=`Regional ${o.name}`,m.frustumCulled=!1,m.instanceMatrix.setUsage(T),a={mesh:m,motion:p,capacity:s,span:Math.max(d.x,d.y,d.z),centerY:(u.min.y+u.max.y)*.5},this.pools.set(i,a),this.group.add(m),a}update(e,t,n,r){this.updateCells(t,e,r),this.hunters.length=0,this.observables.length=0,this.visibleCount=0;let i=new Map,a=new Map;for(let r of this.cells.values()){r.motion.advance(e,n);for(let e of r.animals){let n=e.pose,r=Math.hypot(n.x-t.x,n.y-t.y,n.z-t.z);if(r>150)continue;let o=`${e.type}:${e.variant}`,s=i.get(o);s||i.set(o,s=[]),s.push(e),e.hunter&&this.hunters.push(n),r<65&&a.set(e.type,Math.min(a.get(e.type)??1/0,r))}}for(let[e,t]of this.pools)i.has(e)||(t.mesh.count=0);for(let e of i.values()){let t=this.pool(e[0].type,e[0].variant,e.length),n=0;for(let r of e){let e=r.pose;this.dummy.position.set(e.x,e.y,e.z),this.dummy.rotation.set(0,e.heading,0),this.dummy.rotateZ(e.pitch),this.dummy.rotateX(e.roll),this.dummy.scale.setScalar(r.scale),this.dummy.updateMatrix(),t.mesh.setMatrixAt(n,this.dummy.matrix),t.motion.setXYZW(n,e.stroke,e.effort,e.turn,e.feeding),this.color.set(r.type===`shoal`?r.zone===`reef`?r.variant?`#bdc9bd`:`#d9a56d`:`#9db1b5`:`#ffffff`),t.mesh.setColorAt(n,this.color),r.span=t.span*r.scale,r.centerY=t.centerY*r.scale,(r.type!==`shoal`||n%8==0)&&this.observables.push(r),n++}t.mesh.count=n,t.mesh.instanceMatrix.needsUpdate=!0,t.mesh.instanceColor.needsUpdate=!0,t.motion.needsUpdate=!0,this.visibleCount+=n}this.nearbySpecies=[...a].sort((e,t)=>e[1]-t[1]).slice(0,4).map(([e])=>li(e).name)}},pi=`
${Ln}
uniform sampler2D uScene;
uniform sampler2D uDepth;
uniform mat4 uInvViewProj;
uniform int uShaftSteps;
in vec2 vUv;
layout(location=0) out vec4 outColor;
layout(location=1) out vec4 outVelocity;
void main() {
  vec4 data = texture(uDepth,vUv);
  vec3 col = texture(uScene,vUv).rgb;
  vec4 w = uInvViewProj*vec4(vUv*2.0-1.0,1.0,1.0);
  vec3 rd = normalize(w.xyz/w.w-uCamPos);
  float lengthRay = min(data.z,90.0);
  if (uDiveDeep<0.5 && uDiveLight>0.03) {
    float jitter = 0.5;
    vec3 sun = normalize(vec3(uSunDir.x*0.6,max(0.45,uSunDir.y),uSunDir.z*0.6));
    float shaft = 0.0;
    float stepSize = lengthRay/float(uShaftSteps);
    for (int i=0;i<uShaftSteps;i++) {
      float d=(float(i)+jitter)*stepSize;
      vec3 p=uCamPos+rd*d;
      vec2 at=p.xz-sun.xz*p.y/sun.y;
      float beam=noise3(vec3(at*0.065,uTime*0.025));
      beam=pow(smoothstep(0.44,0.75,beam),4.0);
      beam*=0.55+caustic(vec3(at*0.34,0.0).xzy)*0.4;
      shaft+=beam*exp(-d*0.027)*exp(min(0.0,p.y)*0.018)*stepSize;
    }
    float facing=0.45+pow(max(dot(rd,sun),0.0),3.0)*0.9;
    col+=vec3(0.24,0.36,0.27)*shaft*0.080*uDiveLight*facing*(1.0-uDiveNight);
  }
  float lampBeam=pow(max(dot(rd,uDiveForward),0.0),25.0)*uLamp;
  col+=vec3(.016,.023,.026)*lampBeam*(1.0-exp(-lengthRay*.021))*uDiveDeep;
  outColor=vec4(col,1.0);outVelocity=data;
}
`,mi=`
${$e}
attribute float aSeed;
attribute float aSize;
uniform float uTime;
uniform float uCurrent;
uniform vec3 uCamPos;
uniform float uSmoke;
uniform float uPixelHeight;
uniform float uSediment;
varying float vAlpha;
varying float vDist;
varying vec3 vPos;
void main() {
  vec3 p=position;
  if (uSmoke>0.5) {
    float activity=uUpwelling*(1.0+uSediment);
    float age=fract(aSeed+uTime*(0.016+aSeed*0.008)*activity);
    p.y+=age*(22.0+activity*14.0);
    p.x+=sin(age*8.0+aSeed*30.0)*age*4.0+age*age*activity*5.0;
    p.z+=cos(age*9.0+aSeed*12.0)*age*3.0;
    vAlpha=sin(age*3.14159)*0.16*min(activity,2.0);
  } else {
    vec3 flow=oceanFlow(uCamPos,uTime);
    p.x+=uTime*flow.x;
    p.y+=uTime*(flow.y-0.05-uSurfaceMixing*0.06);
    p.z+=sin(uTime*0.06+aSeed*40.0)*0.55;
    p=mod(p-uCamPos+vec3(60.0,35.0,60.0),vec3(120.0,70.0,120.0))-vec3(60.0,35.0,60.0)+uCamPos;
    vAlpha=0.17+uSurfaceMixing*exp(min(0.0,uCamPos.y)/80.0)*0.16+uSediment*exp(-abs(uCamPos.y+1420.0)*.012)*.12;
  }
  vec4 v=viewMatrix*vec4(p,1.0);vDist=length(v.xyz);vPos=p;
  gl_Position=projectionMatrix*v;
  gl_PointSize=clamp(aSize*uPixelHeight/max(2.0,-v.z),1.0,uSmoke>0.5?90.0:6.0);
  if(p.y>0.0)gl_PointSize=0.0;
  vAlpha*=smoothstep(1.0,3.0,vDist)*(1.0-smoothstep(40.0,65.0,vDist));
}
`,hi=`
${Ln}
uniform float uSmoke;
varying float vAlpha;
varying float vDist;
varying vec3 vPos;
layout(location=0) out vec4 outColor;
layout(location=1) out vec4 outVelocity;
void main(){
  vec2 p=gl_PointCoord*2.0-1.0;float r=dot(p,p);if(r>1.0)discard;
  float a=pow(1.0-r,uSmoke>0.5?2.5:1.5)*vAlpha;
  vec3 col=uSmoke>0.5?vec3(0.09,0.17,0.19):vec3(0.27,0.49,0.44)*(0.2+uDiveLight*0.8);
  if(uDiveDeep>0.5&&uSmoke<0.5){
    float beam=pow(max(dot(normalize(vPos-uCamPos),uDiveForward),0.0),6.0)*uLamp;
    col=vec3(.59,.63,.63)*(.012+beam*1.5/(1.0+vDist*vDist*.018));
    a*=.25+beam*.75;
  }
  if(uSmoke>0.5)a*=0.5+noise3(vec3(p*4.0,uTime*0.2))*0.5;
  outColor=vec4(col,a);outVelocity=vec4(0.0,0.0,vDist,a);
}
`;function gi(e){let t=new Set,n=new Set;e.traverse(e=>{if(e.geometry&&t.add(e.geometry),e.material)for(let t of Array.isArray(e.material)?e.material:[e.material])n.add(t);e.isInstancedMesh&&e.dispose()}),t.forEach(e=>e.dispose()),n.forEach(e=>e.dispose())}var _i=class{constructor(e){this.app=e,this.scene=new t,this.generation=0,this.dynamics=new Br,this.localCamera=new h,this.shadowTarget=new v(1536,1536,{depthBuffer:!0,minFilter:k,magFilter:k}),this.shadowTarget.depthTexture=new ue(1536,1536,o),this.shadowCamera=new le(-86,86,86,-86,1,260),this.diveShadowCamera=new te(78,1,.2,140),this.shadowMaterial=new ne({side:2}),this.shadowFrame=0,this.shadowDirection=new h(9,9,9),this.shadowCenter=new h(1e6,1e6,1e6),this.background=new L(Bn,e.ocean.bind({...I}),{name:`submerged-sky`}),this.volume=new L(pi,{...I,uScene:{value:null},uDepth:{value:null},uShaftSteps:{value:12}},{name:`underwater-light-shafts`});let n=e.params;I.uCausticSlope.value=e.ocean.cascades[1].derivatives,I.uCausticSpan.value=e.ocean.lengthScales[1],this.settings=Mn(Object.fromEntries(n.entries())),this.generate(n.get(`site`)||`reef`,Nn(n.get(`seed`),713),this.settings)}generate(e,t,r=this.settings){let i=Mn(r);t=Nn(t,713);let a={...i,seed:t,worldSeed:t},o=new Map,s=[],c=this.root&&t===this.seed&&[`relief`,`life`,`height`,`habitatScale`].every(e=>i[e]===this.recipe[e]),l=c?this.root:new n,u=[],d,f,p,m,h,g;try{m=c?this.terrain:Gr(a),h=c?this.scenery:new si(a),c||(l.name=`One connected ocean`,l.add(m,h.group));for(let e of Pn){let n=kn(e,t,i),r=c?{group:this.sites.get(e.id).group,ventPositions:[],rocks:this.sites.get(e.id).localRocks}:rr(n);c||(r.group.position.set(n.origin[0],0,n.origin[1]),l.add(r.group));let a=(r.rocks||[]).map(e=>({...e,x:e.x+n.origin[0],z:e.z+n.origin[1],feedingPoints:e.feedingPoints.map(e=>({...e,x:e.x+n.origin[0],z:e.z+n.origin[1]}))}));s.push(...a);let d=new Ir(n,a);if(c?u.push(d.group):r.group.add(d.group),r.ventPositions.length){let e=r.ventPositions.map(e=>[e[0]+n.origin[0],e[1],e[2]+n.origin[1]]);l.add(this.makeParticles(n,e,!0))}o.set(e.id,{habitat:n,group:r.group,life:d,localRocks:r.rocks||[]})}d=c?this.snow:this.makeParticles(a,[],!1),c||l.add(d),f=Kr(a),u.push(f.group),p=new ii(a,s),u.push(p.group),g=new fi(a),u.push(g.group)}catch(e){throw u.forEach(gi),c||gi(l),e}if(c){for(let[e,t]of o){let n=this.sites.get(e).life.group;t.group.remove(n),gi(n),t.group.add(t.life.group)}for(let e of[this.pelagic.group,this.fauna.group,this.regionalLife.group])l.remove(e),gi(e)}else this.root&&(this.scene.remove(this.root),gi(this.root));l.add(f.group,p.group,g.group),this.app.renderer.renderLists.dispose(),this.root=l,this.scene.add(l),this.sites=o,this.snow=d,this.pelagic=f,this.fauna=p,this.terrain=m,this.scenery=h,this.regionalLife=g,this.baseRocks=s,this.rockRevision=-1,c||(this.biomeSmoke=null),this.shadowDirty=!0,this.settings=i,this.seed=t,this.recipe=a,this.habitat=o.get(e)?.habitat||o.get(`reef`).habitat,this.generation++,this.life=o.get(this.habitat.id).life,this.bornAt=this.app.time,this.app.post&&(this.app.post.reset=!0),this.update(this.app.time,this.app.camera),this.stats={fish:0,animals:f.count+p.count,forms:p.typeCount,vertices:0,seed:t,generation:this.generation};let _=new Set;for(let e of o.values())this.stats.fish+=e.life.fishCount,this.stats.animals+=e.life.animals.length;for(let e of o.values()){e.life.fishCount&&_.add(`shoal`);for(let t of e.life.animals)_.add(t.type)}f.jellyCount&&_.add(`jelly`),f.chainCount&&_.add(`siphonophore`),this.stats.forms+=_.size,this.root.traverse(e=>{e.geometry&&(this.stats.vertices+=e.geometry.attributes.position.count)})}select(e){let t=this.sites.get(e);return t&&(this.habitat=t.habitat,this.life=t.life),this.habitat}floor(e,t){return K(e,t,{...this.settings,seed:this.seed})}flow(e){return zr(e,this.app.time,this.app.weather?.state,this.settings,{mixing:this.dynamics.mixing,vortices:[I.uVortex0.value,I.uVortex1.value,I.uVortex2.value,I.uVortex3.value],solitons:[[I.uSoliton0.value,I.uSoliton0b.value],[I.uSoliton1.value,I.uSoliton1b.value]]})}tremor(){this.dynamics.tremor(),this.app.camera.position.y<-900&&this.app.cine.impulse(.75)}tick(e){let t=this.app.weather?.state||{};this.dynamics.update(e,t,this.settings),I.uDeepPulse.value.set(Lr.x,Lr.z,this.dynamics.pulseAge,this.dynamics.pulseStrength),I.uUpwelling.value=this.settings.upwelling,I.uNutrientBloom.value=this.dynamics.nutrients,I.uSurfaceMixing.value=this.dynamics.mixing,I.uSediment.value=this.dynamics.sediment,I.uCurrentScale.value=this.settings.current,I.uFlowForcing.value.set(Math.cos(t.windAngle??0),Math.sin(t.windAngle??0),.16+(t.windSpeed??5)*.018+(t.storm??0)*.75,t.swellHs??1)}makeParticles(e,t,n){let i=J(e.seed+71),a=n?t.length*55:1800,o=new Float32Array(a*3),s=new Float32Array(a),c=new Float32Array(a);for(let e=0;e<a;e++){let r=n?t[e%t.length]:[(i()-.5)*120,(i()-.5)*70,(i()-.5)*120];o.set(r,e*3),s[e]=i(),c[e]=n?.3+i()*.65:.012+i()*.035}let l=new M;l.setAttribute(`position`,new w(o,3)),l.setAttribute(`aSeed`,new w(s,1)),l.setAttribute(`aSize`,new w(c,1));let u=new de({name:n?`vent-plumes`:`marine-snow`,glslVersion:r,vertexShader:mi,fragmentShader:hi,uniforms:{...I,uSmoke:{value:+!!n},uPixelHeight:{value:this.app.renderHeight||720}},transparent:!0,depthWrite:!1}),d=new ce(l,u);return d.frustumCulled=!1,d.renderOrder=n?8:10,d}update(e,t){if(!t)return;if(this.terrain.floorDetail.update(t.position)&&(this.shadowDirty=!0),this.scenery.range={potato:112,low:132,medium:155,high:180,ultra:190}[this.app.quality.presetName]??190,this.scenery.update(t.position)&&(this.shadowDirty=!0),this.rockRevision!==this.scenery.revision){this.rockField=new _r([...this.baseRocks,...this.scenery.rocks]),this.fauna.motion.rocks=this.rockField;for(let e of this.sites.values())e.life.schoolMotion.rocks=this.rockField;this.biomeSmoke&&=(this.root.remove(this.biomeSmoke),gi(this.biomeSmoke),null),this.scenery.vents.length&&(this.biomeSmoke=this.makeParticles(this.recipe,this.scenery.vents,!0),this.root.add(this.biomeSmoke)),this.rockRevision=this.scenery.revision}let n=this.app.weather?.state,r=n?.sunElevation??.66,i=n?.cloudCoverage??.12,a=n?.storm??0,o=Math.max(0,-t.position.y),s=G(100,900,o),c=Vr(t.position.x,t.position.z,this.recipe);this.localBiome=c;let l=c.kelp*(1-G(40,110,o)),u=c.reef*(1-G(40,110,o));I.uWaterTint.value.set(.004+l*.021+u*.002,.06+l*.025+u*.045,.13-l*.065+u*.015).lerp(new h(7e-5,15e-5,24e-5),s),I.uWaterTint.value.multiplyScalar(Math.exp(-Math.max(0,o-85)*.012)),I.uExtinction.value.set(.027+l*.005,.012+l*.009+u*.004,.009+l*.019+u*.002).lerp(new h(.031,.019,.015),s),I.uDiveDeep.value=s,I.uDiveNight.value=1-b.smoothstep(r,-.13,.07),I.uDiveLight.value=(.22+Math.sqrt(Math.max(0,Math.sin(r)))*.9)*(1-i*.6)*(1-a*.35)*(1-I.uDiveNight.value*.95),I.uCurrent.value=In(e,Math.max(0,-t.position.y),n?.windSpeed??5,a)*this.settings.current,I.uClarity.value=this.settings.clarity,I.uBioStrength.value=this.settings.glow,t.getWorldDirection(I.uDiveForward.value);let d={mixing:this.dynamics.mixing,vortices:[I.uVortex0.value,I.uVortex1.value,I.uVortex2.value,I.uVortex3.value],solitons:[[I.uSoliton0.value,I.uSoliton0b.value],[I.uSoliton1.value,I.uSoliton1b.value]]},f={diver:this.app.cine?.free?t.position:null,flow:(e,t)=>zr(e,t+this.bornAt,n,this.settings,d)};this.fauna.update(e-this.bornAt,t.position,f),f.hunters=this.fauna.hunters,this.regionalLife.update(e-this.bornAt,t.position,f,this.rockField),f.hunters=[...this.fauna.hunters,...this.regionalLife.hunters];for(let n of this.sites.values()){let[r,i]=n.habitat.origin;this.localCamera.set(t.position.x-r,t.position.y,t.position.z-i),n.group.visible=Math.hypot(t.position.x-r,t.position.z-i)<250&&Math.abs(t.position.y-n.habitat.eye[1])<180,f.visible=n.group.visible,n.life.update(e-this.bornAt,this.localCamera,f)}this.pelagic.update(e-this.bornAt,t.position),this.root.traverse(e=>{e.material?.uniforms?.uPixelHeight&&(e.material.uniforms.uPixelHeight.value=this.app.renderHeight)})}render(e,t,n=!0){let r=this.app.renderer,i=I.uLamp.value>.05&&(e.position.y<-160||I.uDiveNight.value>.7);this.shadowFrame++;let a=this.shadowCenter.distanceToSquared(e.position)>(i?.1:1600);return(e.position.y>-220||i)&&(this.shadowDirty||Number(i)!==I.uUnderwaterShadowMode.value||a||this.shadowDirection.distanceToSquared(I.uSunDir.value)>4e-4||this.shadowFrame%(i?4:18)==0)&&this.renderShadow(e,i),(!this.composite||this.composite.width!==t.width||this.composite.height!==t.height)&&(this.composite?.dispose(),this.composite=R(t.width,t.height,{count:2,name:`underwater-volume`})),r.setRenderTarget(t),r.setClearColor(4120,1),r.clear(!0,!0,!1),this.background.render(r,t),r.render(this.scene,e),n?(this.volume.set(`uScene`,t.textures[0]).set(`uDepth`,t.textures[1]),this.volume.set(`uShaftSteps`,[`potato`,`low`].includes(this.app.quality.presetName)?8:18),this.volume.render(r,this.composite),r.setRenderTarget(null),this.composite):(r.setRenderTarget(null),t)}renderShadow(e,t=!1){let n=this.app.renderer,r=t?this.diveShadowCamera:this.shadowCamera,i=new h(e.position.x,this.floor(e.position.x,e.position.z)+12,e.position.z-18),a=I.uSunDir.value.clone();if(a.y=Math.max(.45,a.y),a.normalize(),t){let t=new h().crossVectors(I.uDiveForward.value,new h(1e-4,1,0)).normalize();r.position.copy(e.position).addScaledVector(t,.75),r.position.y+=.18,r.lookAt(i.copy(e.position).addScaledVector(I.uDiveForward.value,30))}else{let e=this.app.expedition?.watch?.following?36:86;r.left=r.bottom=-e,r.right=r.top=e,r.updateProjectionMatrix(),r.position.copy(i).addScaledVector(a,120),r.lookAt(i)}r.updateMatrixWorld(),I.uUnderwaterShadowMode.value=+!!t,I.uReefShadowMatrix.value.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse);let o=[];this.root.traverse(e=>{(e.isPoints||e.name===`Marine life`||e.name===`Unbroken seabed`||e===this.pelagic.group)&&(o.push([e,e.visible]),e.visible=!1)}),this.scene.overrideMaterial=this.shadowMaterial,n.setRenderTarget(this.shadowTarget),n.setClearColor(16777215,1),n.clear(),n.render(this.scene,r),this.scene.overrideMaterial=null,o.forEach(([e,t])=>e.visible=t),I.uReefShadow.value=this.shadowTarget.depthTexture,this.shadowDirection.copy(I.uSunDir.value),this.shadowCenter.copy(e.position),this.shadowDirty=!1,n.setRenderTarget(null)}},vi=`
${et}
uniform float uTime;
uniform vec2 uProbePosition;
layout(location=0) out vec4 outColor;
void main(){outColor=vec4(surfaceHeightAt(uProbePosition,uTime),0.0,0.0,1.0);}
`,yi=`
${et}
uniform float uTime;
uniform vec3 uCamPos;
uniform mat4 uInvViewProj;
uniform sampler2D uAirColor,uAirDepth,uWaterColor,uWaterDepth;
in vec2 vUv;
layout(location=0) out vec4 outColor;
layout(location=1) out vec4 outVelocity;
void main(){
  vec4 world=uInvViewProj*vec4(vUv*2.0-1.0,1.0,1.0);
  vec3 rd=normalize(world.xyz/world.w-uCamPos);
  vec3 lens=uCamPos+rd*0.68;
  float height=surfaceHeightAt(lens.xz,uTime);
  float distanceToWater=height-lens.y;
  float water=smoothstep(-0.075,0.075,distanceToWater);
  vec2 bend=vec2(sin(vUv.y*38.0+uTime*1.3),cos(vUv.x*32.0-uTime))*0.0015;
  float meniscus=exp(-abs(distanceToWater)*26.0);
  vec2 uv=clamp(vUv+bend*water*(0.3+meniscus),vec2(.001),vec2(.999));
  vec3 air=texture(uAirColor,vUv).rgb,sea=texture(uWaterColor,uv).rgb;
  vec4 airDepth=texture(uAirDepth,vUv),waterDepth=texture(uWaterDepth,uv);
  // At a wave trough the lens can be below mean sea level but still in air.
  // The projected surface grid may then leave downward rays on the sky's
  // ground hemisphere. Those rays enter the water: use the submerged view,
  // not the black atmospheric ground. Surface fragments keep their shading.
  float skyPixel=step(39999.0,airDepth.z)*step(airDepth.z,40001.0);
  float throughWater=skyPixel*(1.0-smoothstep(-0.035,-0.001,rd.y));
  air=mix(air,sea,throughWater);
  airDepth=mix(airDepth,waterDepth,throughWater);
  vec3 color=mix(air,sea,water);
  color=mix(color,color*.65+vec3(.012,.04,.042),meniscus*.55);
  outColor=vec4(color,1.0);
  outVelocity=mix(airDepth,waterDepth,water);
}
`,bi=class{constructor(e){this.app=e,this.samples=new Float32Array(4),this.counter=0,this.height=0,this.probeTarget=R(1,1,{type:g,name:`surface-height-probe`}),this.probe=new L(vi,e.ocean.bind({...I,uProbePosition:{value:new c}}),{name:`actual-wave-height`}),this.pass=new L(yi,e.ocean.bind({...I,uAirColor:{value:null},uAirDepth:{value:null},uWaterColor:{value:null},uWaterDepth:{value:null}}),{name:`continuous-waterline`})}sample(e){let t=this.app,n=e.position,r=(t.director?.eventHeight(n.x,n.z)||0)+(t.underwater?.dynamics.surfaceHeight(n.x,n.z)||0),i=I.uSeaLevel.value+r;return Math.abs(n.y-i)>85?(this.height=i,this.counter=0):this.counter++%3==0&&(this.probe.uniforms.uProbePosition.value.set(n.x,n.z),this.probe.render(t.renderer,this.probeTarget),t.renderer.readRenderTargetPixels(this.probeTarget,0,0,1,1,this.samples),Number.isFinite(this.samples[0])&&(this.height=this.samples[0])),I.uCameraWaterDepth.value=this.height-n.y,this.height}render(e,t){return(!this.target||this.target.width!==e.width||this.target.height!==e.height)&&(this.target?.dispose(),this.target=R(e.width,e.height,{count:2,name:`air-water-interface`})),this.pass.set(`uAirColor`,e.textures[0]).set(`uAirDepth`,e.textures[1]).set(`uWaterColor`,t.textures[0]).set(`uWaterDepth`,t.textures[1]),this.pass.render(this.app.renderer,this.target),this.target}},xi=class{constructor(e,t=()=>{},n={}){this.canvas=e,this.surfaceOnly=!!n.surfaceOnly,this.presetOverride=n.preset||null,this.onProgress=t,this.time=0,this.frame=0,this.running=!1,this.paused=!1,this._lastT=0,this._projNoJitter=new x}async init(){let e=this.canvas,n=new a({canvas:e,antialias:!1,alpha:!1,stencil:!1,depth:!0,powerPreference:`high-performance`,preserveDrawingBuffer:!1,failIfMajorPerformanceCaveat:!1});n.autoClear=!1,n.outputColorSpace=s,n.toneMapping=0,n.debug.checkShaderErrors=!0,this.renderer=n;let r=n.getContext();if(!n.capabilities.isWebGL2)throw Error(`WebGL2 is required for this demo.`);if(!r.getExtension(`EXT_color_buffer_float`))throw Error(`EXT_color_buffer_float is required (float render targets).`);r.getExtension(`OES_texture_float_linear`),r.getExtension(`EXT_float_blend`),this.caps={maxTexture:n.capabilities.maxTextureSize,anisotropy:n.capabilities.getMaxAnisotropy(),drawBuffers:r.getParameter(r.MAX_DRAW_BUFFERS),renderer:(()=>{let e=r.getExtension(`WEBGL_debug_renderer_info`);return e?r.getParameter(e.UNMASKED_RENDERER_WEBGL):`unknown`})(),webgpu:typeof navigator<`u`&&!!navigator.gpu};let i=new URLSearchParams(location.search);this.params=i,this.profiler=new Sn(n),this.profiler.enabled=i.get(`profile`)===`1`,this.quality=new we(i.get(`preset`)||this.presetOverride||Te(this.caps.renderer)),i.get(`adaptive`)===`0`&&(this.quality.adaptive=!1),this.quality.onDowngrade=(e,t)=>this.setQualityPreset(e,t),this.onProgress(`baking procedural textures`,.08),this.textures=await ze(n,e=>this.onProgress(e,.1),this.surfaceOnly?4:16),I.uFoamTex.value=this.textures.foam,I.uRippleTex.value=this.textures.ripple,I.uCurlTex.value=this.textures.curl,this.onProgress(`solving wave spectrum`,.42),this.ocean=new Qe(n,{size:this.quality.fftSize}),this.onProgress(`integrating atmosphere`,.55),this.atmosphere=new pt(n),this.atmosphere.buildStaticLUTs(!0),this.onProgress(`building sky`,.62),this.sky=new kt(n,this.atmosphere),this.onProgress(`seeding cloud volume`,.66),this.clouds=new Ht(n,this.atmosphere,this.textures,this.quality),this.onProgress(`tessellating ocean`,.7),this.oceanMesh=new Ct(this.ocean,this.atmosphere,this.quality,this.clouds.shared,{lite:this.surfaceOnly,radial:this.surfaceOnly&&this.params.get(`radial`)!==`0`}),this.lightning=new Kt,this.waterspout=new Yt,this.waterspout.setLUTs(this.atmosphere),this.waterspout.setQuality(this.quality),this.onProgress(`seeding spray`,.76),this.rain=new Qt(this.quality),this.spray=new nn(this.renderer,this.ocean,this.quality,L,R,ke,et),this.scene=new t,this.scene.add(this.sky.mesh),this.scene.add(this.oceanMesh.mesh),this.scene.add(this.waterspout.mesh),this.scene.add(this.spray.mesh),this.scene.add(this.rain.mesh),this.scene.add(this.lightning.mesh),this.onProgress(`setting up camera`,.8),this.cine=new xn(window.innerWidth/window.innerHeight),this.cine.attachInput(e),this.cine.seaLevelFn=()=>I.uSeaLevel.value,this.cine.eventFloorFn=(e,t)=>this.director?.eventHeight(e,t)||0,this.camera=this.cine.camera,this.onProgress(`compiling post stack`,.86),this._resize(!0),window.addEventListener(`resize`,()=>this._resize()),this.surfaceOnly?this.underwater=null:(this.onProgress(`growing the underwater world`,.9),this.underwater=new _i(this)),this.waterInterface=new bi(this),this.onProgress(`warming shaders`,.94),this.ocean.update(1/60),(!this.surfaceOnly||!(this.frame&1)||this.frame<10)&&this.atmosphere.update(this.camera,this.camera.position),this.sky.renderEnv(),n.compile(this.surfaceOnly||this.params.get(`surface`)===`1`?this.scene:this.underwater.scene,this.camera),this.onProgress(`ready`,1)}setQualityPreset(e,t=1){this.quality.setPreset(e,t),this.oceanMesh?.setResolution(this.quality.oceanGridX,this.quality.oceanGridY,this.quality.oceanRings,this.quality.oceanAngles),this.clouds?.setQuality(this.quality),this.rain?.setQuality(this.quality),this.spray?.setQuality(this.quality),this.waterspout?.setQuality(this.quality),this._resize(!0),this.onQualityChange?.(this.quality.presetName)}_resize(e=!1){let t=Math.min(window.devicePixelRatio||1,this.quality.maxPixelRatio),n=window.innerWidth,r=window.innerHeight,i=Math.max(2,Math.floor(n*t*this.quality.effectiveScale)),a=Math.max(2,Math.floor(r*t*this.quality.effectiveScale));!e&&this.renderWidth===i&&this.renderHeight===a||(this.renderWidth=i,this.renderHeight=a,this.renderer.setPixelRatio(1),this.renderer.setSize(n,r,!0),this.hdrRT&&this.hdrRT.dispose(),this.hdrRT=R(i,a,{type:u,count:2,depthBuffer:!0,minFilter:_,magFilter:_,name:`hdrMRT`}),this.waterRT?.dispose(),this.waterRT=R(i,a,{type:u,count:2,depthBuffer:!0,name:`connected-underwater`}),this.post?this.post.setSize(i,a):this.post=new gn(this.renderer,i,a,{lite:this.surfaceOnly}),this.clouds?.setSize(i,a),this.camera.aspect=n/r,this.camera.updateProjectionMatrix(),I.uResolution.value.set(i,a),I.uInvResolution.value.set(1/i,1/a))}start(){this.running=!0,this._lastT=performance.now();let e=t=>{if(!this.running)return;requestAnimationFrame(e);let n=this.discardNextFrameTiming?1/60:(t-this._lastT)/1e3;this.discardNextFrameTiming=!1,this._lastT=t;let r=Math.min(Math.max(n,1e-4),.05);this.frameMs=n*1e3,this.render(r)};requestAnimationFrame(e)}render(e){let t=this.paused?0:e*(this.timeScale??1);this.time+=t,this.frame++,this.quality.tick(this.frameMs)&&this._resize(),this.beforeUpdate?.(t,e),this.underwater?.tick(t);let n=this.profiler;this.cine.update(e,this.time),n.begin(`oceanFFT`),this.ocean.update(t),n.end(`oceanFFT`),n.begin(`atmoLUT`),this.atmosphere.update(this.camera,this.camera.position),n.end(`atmoLUT`),this.atmosphere.syncUniforms(I),I.uAmbientColor.value.set(this.atmosphere.ambientColor.r,this.atmosphere.ambientColor.g,this.atmosphere.ambientColor.b),this.sky.update(this.time),this.lightning.update(t,this.time,this.weather?.state),this.waterspout.update(t,this.weather?.state?.cloudBottom),this.cine.waveFloor=(this.ocean?.significantWaveHeight||0)*.75;let r=this.camera.position.y-I.uSeaLevel.value,i=(this.director?.eventHeight(this.camera.position.x,this.camera.position.z)||0)+(this.underwater?.dynamics.surfaceHeight(this.camera.position.x,this.camera.position.z)||0),a=this.surfaceOnly&&!this.oceanMesh.radial?(this.ocean.significantWaveHeight||0)*.45:0;if(this.oceanMesh.material.uniforms.uGridPlane.value=Math.min(i+a,r-.5),this.camera.updateProjectionMatrix(),this._projNoJitter.copy(this.camera.projectionMatrix),this.post.settings.taa){let[e,t]=this.post.getJitter(this.frame);this.camera.projectionMatrix.elements[8]+=e,this.camera.projectionMatrix.elements[9]+=t,this.camera.projectionMatrixInverse.copy(this.camera.projectionMatrix).invert(),I.uJitter.value.set(e,t)}he(this.camera,this._projNoJitter,e,this.time,this.frame);let o=this.waterInterface.sample(this.camera);this.oceanMesh.update(this.camera.position,o);let s=o-this.camera.position.y;this.submerged=s>0;let c=Math.max(3,(this.ocean.significantWaveHeight||0)*1.5),l=Math.abs(s)<c,u=s<0||l||!this.underwater,d=this.underwater,f=d?(1-b.smoothstep(-d.floor(this.camera.position.x,this.camera.position.z),85,160))*(1-b.smoothstep(this.camera.position.y,100,200))*(1-b.smoothstep(d.dynamics.mixing,.5,.95)):0,p=!!d&&(s>0||l||f>.001);d?.update(this.time,this.camera),this.afterUpdate?.(t,e),n.begin(`particles`),u&&(this.rain.update(this.camera,I.uRain.value,this.hdrRT.height),this.spray.update(t,I.uSprayAmount.value)),n.end(`particles`),n.begin(`clouds`),(u||s<140&&this.frame%8==0)&&this.clouds.update(this.time,e),n.end(`clouds`),this.sky.setCloudTextures(this.clouds.screenTexture,this.clouds.envTexture),n.begin(`envProbe`),(u||this.frame%8==0)&&this.sky.renderEnv(),n.end(`envProbe`);let m=this.renderer,h;I.uBottomVisible.value=0,p&&(n.begin(`underwater`),h=this.underwater.render(this.camera,this.waterRT,s>-.5),n.end(`underwater`),I.uBottomVisible.value=f),this.oceanMesh.uniforms.uOceanTurb2.value=f>.001&&h?h.textures[0]:this.ocean.cascades[2].turbulence,n.begin(`scene`),u&&(m.setRenderTarget(this.hdrRT),m.setClearColor(0,1),m.clear(!0,!0,!1),m.render(this.scene,this.camera)),m.setRenderTarget(null),n.end(`scene`),this.post.settings.focusDistance=this.cine.focusDistance,n.begin(`post`);let g=l&&h?this.waterInterface.render(this.hdrRT,h):u||!h?this.hdrRT:h;this.post.render(g.textures[0],g.textures[1],null),n.end(`post`),n.collect(),this._debugTex&&this._blit&&this._blit.render(m,null)}setBenchmarkPose(e=0){let t=[{pos:[0,18,0],look:[220,12,-120],fov:45},{pos:[0,240,0],look:[400,40,-260],fov:50},{pos:[0,6,0],look:[60,30,-40],fov:60}],n=t[e%t.length];this.cine.mode=`static`,this.cine.director=null,this.camera.position.set(...n.pos),this.camera.lookAt(...n.look),this.camera.fov=n.fov,this.camera.updateProjectionMatrix(),this.camera.updateMatrixWorld(),this.cine.freeze=!0,this.quality.adaptive=!1,this.profiler.enabled=!0,this.profiler.reset(),this.post.reset=!0}setDebugTexture(e,t=`rgb`,n=1){this._debugTex=e,!this._blit&&e&&(this._blit=new L(`
        uniform sampler2D uSrc;
        uniform float uMode;
        uniform float uScale;
        in vec2 vUv;
        layout(location = 0) out vec4 oColor;
        void main(){
          vec4 s = texture(uSrc, vUv) * uScale;
          vec3 c = (uMode < 0.5) ? s.rgb
                 : (uMode < 1.5) ? vec3(s.a)
                 : vec3(dot(s.rgb, vec3(0.2126, 0.7152, 0.0722)));
          oColor = vec4(pow(max(c, 0.0), vec3(1.0 / 2.2)), 1.0);
        }`,{uSrc:{value:null},uMode:{value:0},uScale:{value:1}},{name:`debugBlit`})),this._blit&&this._blit.set(`uSrc`,e).set(`uScale`,n).set(`uMode`,t===`alpha`?1:t===`lum`?2:0)}setDebugMode(e){this.debugMode=e,this.oceanMesh&&(this.oceanMesh.uniforms.uDebugMode.value=e),this.post&&(this.post.settings.dof=!e&&this.quality.dof,this.post.settings.bloom=!e,this.post.settings.exposureBias=1,this.post.settings.debugPassthrough=e>0)}sampleFrame(e=8,t=5){let n=this.renderer.getContext(),r=this.canvas.width,i=this.canvas.height,a=new Uint8Array(4),o=[];for(let s=0;s<t;s++){let c=[];for(let o=0;o<e;o++){let l=Math.floor((o+.5)/e*r),u=Math.floor((s+.5)/t*i);n.readPixels(l,u,1,1,n.RGBA,n.UNSIGNED_BYTE,a),c.push([a[0],a[1],a[2]])}o.push(c)}return o}probeOcean(e=64){let t=this.renderer,n=e=>{let t=(e&32768)>>15,n=(e&31744)>>10,r=e&1023;return n===0?(t?-1:1)*2**-14*(r/1024):n===31?r?NaN:t?-1/0:1/0:(t?-1:1)*2**(n-15)*(1+r/1024)},r=t.getContext(),i=t.properties,a=(a,o,s)=>{let c=Math.min(e,a.width),l=Math.min(e,a.height),u=new Uint16Array(c*l*4);try{let e=i.get(a).__webglFramebuffer;r.bindFramebuffer(r.FRAMEBUFFER,e),r.readBuffer(r.COLOR_ATTACHMENT0+o),r.readPixels(0,0,c,l,r.RGBA,r.HALF_FLOAT,u),r.readBuffer(r.COLOR_ATTACHMENT0),r.bindFramebuffer(r.FRAMEBUFFER,null),t.state.reset()}catch(e){return{label:s,error:String(e)}}let d=[1e9,1e9,1e9,1e9],f=[-1e9,-1e9,-1e9,-1e9],p=[0,0,0,0];for(let e=0;e<c*l;e++)for(let t=0;t<4;t++){let r=n(u[e*4+t]);r<d[t]&&(d[t]=r),r>f[t]&&(f[t]=r),p[t]+=r}let m=c*l;return{label:s,min:d.map(e=>+e.toFixed(4)),max:f.map(e=>+e.toFixed(4)),avg:p.map(e=>+(e/m).toFixed(4))}},o=[];return this.ocean.cascades.forEach((e,t)=>{o.push(a(e.out,0,`c${t}.disp(xyz,J)`)),o.push(a(e.out,1,`c${t}.deriv`)),o.push(a(e.out,2,`c${t}.turb(foam,bub,crest,spray)`))}),o}probeHDR(e=9,t=7){let n=this.renderer,r=this.hdrRT,i=e=>{let t=(e&32768)>>15,n=(e&31744)>>10,r=e&1023;return n===0?(t?-1:1)*2**-14*(r/1024):n===31?r?NaN:t?-1/0:1/0:(t?-1:1)*2**(n-15)*(1+r/1024)},a=new Uint16Array(4),o=[];for(let s=t-1;s>=0;s--){let c=[];for(let o=0;o<e;o++){let l=Math.floor((o+.5)/e*r.width),u=Math.floor((s+.5)/t*r.height);try{n.readRenderTargetPixels(r,l,u,1,1,a)}catch{c.push(`   err`);continue}let d=i(a[0]),f=i(a[1]),p=i(a[2]),m=.2126*d+.7152*f+.0722*p;c.push(m>=1e4?m.toExponential(1).padStart(7):m.toFixed(m<10?3:1).padStart(7))}o.push(c.join(` `))}return o}probeClouds(e=7,t=5){let n=this.clouds;if(!n?.history)return null;let r=this.renderer,i=r.getContext(),a=r.properties.get(n.history.read).__webglFramebuffer,o=e=>{let t=(e&32768)>>15,n=(e&31744)>>10,r=e&1023;return n===0?(t?-1:1)*2**-14*(r/1024):n===31?r?NaN:t?-1/0:1/0:(t?-1:1)*2**(n-15)*(1+r/1024)},s=new Uint16Array(4),c=[];i.bindFramebuffer(i.FRAMEBUFFER,a),i.readBuffer(i.COLOR_ATTACHMENT1);for(let r=t-1;r>=0;r--){let a=[];for(let c=0;c<e;c++){let l=Math.floor((c+.5)/e*n.lowW),u=Math.floor((r+.5)/t*n.lowH);i.readPixels(l,u,1,1,i.RGBA,i.HALF_FLOAT,s);let d=o(s[0]),f=o(s[1]),p=o(s[2]),m=o(s[3]);a.push(`${(d>0?(d/1e3).toFixed(0):`-`).padStart(4)}k s${f.toFixed(2)} b${p.toFixed(2)} n${m|0}`)}c.push(a.join(` `))}return i.readBuffer(i.COLOR_ATTACHMENT0),i.bindFramebuffer(i.FRAMEBUFFER,null),r.state.reset(),c}probeSpray(){let e=this.spray?.state;if(!e)return null;let t=this.spray.size,n=new Float32Array(t*t*4),r=new Float32Array(t*t*4),i=this.renderer.getContext(),a=this.renderer.properties.get(e.read).__webglFramebuffer;if(!a)return{error:`no framebuffer`};try{i.bindFramebuffer(i.FRAMEBUFFER,a),i.readBuffer(i.COLOR_ATTACHMENT0),i.readPixels(0,0,t,t,i.RGBA,i.FLOAT,n),i.readBuffer(i.COLOR_ATTACHMENT1),i.readPixels(0,0,t,t,i.RGBA,i.FLOAT,r)}catch(e){return{error:String(e)}}finally{i.readBuffer(i.COLOR_ATTACHMENT0),i.bindFramebuffer(i.FRAMEBUFFER,null),this.renderer.state.reset()}let o=0,s=0,c=0,l=0,u=1e9,d=-1e9,f=0,p=I.uCamPos.value;for(let e=0;e<t*t;e++){let t=n[e*4],i=n[e*4+1],a=n[e*4+2],m=n[e*4+3];if(!Number.isFinite(t+i+a+m)){s++;continue}m>0&&(o++,c+=i,u=Math.min(u,i),d=Math.max(d,i),f=Math.max(f,Math.hypot(t-p.x,a-p.z)),l+=Math.hypot(r[e*4],r[e*4+1],r[e*4+2]))}return{total:t*t,live:o,nan:s,pct:+(100*o/(t*t)).toFixed(1),avgY:o?+(c/o).toFixed(2):0,minY:o?+u.toFixed(2):0,maxY:o?+d.toFixed(2):0,maxDist:+f.toFixed(0),avgSpeed:o?+(l/o).toFixed(2):0,camY:+p.y.toFixed(2)}}debugStats(){let e=this.renderer,t=new Float32Array(4);try{e.readRenderTargetPixels(this.post.exposureRT.read,0,0,1,1,t)}catch{}let n=new Float32Array(4);try{let t=this.post.lumChain[this.post.lumChain.length-1];e.readRenderTargetPixels(t,0,0,1,1,n)}catch{}return{exposure:t[0],logLum:n[0],avgLum:Math.exp(n[0]),oceanTris:this.oceanMesh?.triangles,preset:this.quality.presetName,dyn:this.quality.dynamicScale,rain:+I.uRain.value.toFixed(3),rainDrops:this.rain?.geom.instanceCount??0,spray:+I.uSprayAmount.value.toFixed(3),sprayLive:this.spray?.mesh.visible?this.spray.size**2:0,spout:this.waterspout?{on:this.waterspout.active,vis:this.waterspout.mesh.visible,life:+this.waterspout.life.toFixed(1),u:[...this.waterspout.uniforms.uSpout.value.toArray()].map(e=>+e.toFixed(1)),shape:[...this.waterspout.uniforms.uShape.value.toArray()].map(e=>+e.toFixed(1)),dbg:this.waterspout.uniforms.uDebug.value,inScene:this.scene.children.includes(this.waterspout.mesh),matDbg:this.waterspout.material.uniforms.uDebug.value}:null,cloudBase:this.weather?.state?.cloudBottom,cam:[this.camera.position.x,this.camera.position.y,this.camera.position.z].map(e=>+e.toFixed(1)),camFloor:+(this.cine._floor??0).toFixed(1),free:this.cine.free,sandboxOn:!!this.sandbox?.active,dirOn:this.director?.enabled,eventH:+(this.director?.eventHeight(this.camera.position.x,this.camera.position.z)||0).toFixed(1),soliton:this.director?._solitons?.map(e=>({d:+e.dist.toFixed(0),a:+e.amp.toFixed(1),w:e.width})),eventProfile:(()=>{let e=new h(0,0,-1).applyQuaternion(this.camera.quaternion),t=Math.hypot(e.x,e.z)||1,n=this.camera.position;return[40,80,120,160,220,300,420].map(r=>+(this.director?.eventHeight(n.x+e.x/t*r,n.z+e.z/t*r)||0).toFixed(1))})()}}},Si=`modulepreload`,Ci=function(e,t){return new URL(e,t).href},wi={},Ti=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e=document.getElementsByTagName(`link`),i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);function o(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}function s(e){return import.meta.resolve?import.meta.resolve(e):new URL(e,import.meta.url).href}r=o(t.map(t=>{if(t=Ci(t,n),t=s(t),t in wi)return;wi[t]=!0;let r=t.endsWith(`.css`);for(let n=e.length-1;n>=0;n--){let i=e[n];if(i.href===t&&(!r||i.rel===`stylesheet`))return}let i=document.createElement(`link`);if(i.rel=r?`stylesheet`:Si,r||(i.as=`script`),i.crossOrigin=``,i.href=t,a&&i.setAttribute(`nonce`,a),document.head.appendChild(i),r)return new Promise((e,n)=>{i.addEventListener(`load`,e),i.addEventListener(`error`,()=>n(Error(`Unable to preload CSS for ${t}`)))})}))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},Ei=me({}),Di=document.getElementById(`boot`),Oi=document.querySelector(`#bootbar i`),ki=document.getElementById(`bootmsg`),Ai=document.getElementById(`booterr`),ji={"baking procedural textures":`Mixing the sea foam`,"solving wave spectrum":`Stirring up waves`,"integrating atmosphere":`Painting the sky`,"building sky":`Hanging the sun`,"seeding cloud volume":`Fluffing the clouds`,"tessellating ocean":`Filling the ocean`,"seeding spray":`Splashing about`,"setting up camera":`Finding the boats`,"compiling post stack":`Polishing the view`,"warming shaders":`Warming up engines`,ready:`Ready!`};function Mi(e,t){ki.textContent=ji[e]||e,t!==void 0&&(Oi.style.width=`${Math.round(t*100)}%`)}function Ni(e){console.error(e),Di.isConnected||document.body.appendChild(Di),Di.classList.remove(`hidden`),ki.textContent=`The ocean could not start in this browser.`,Ai.replaceChildren();let t=document.createElement(`p`);t.textContent=`This game needs WebGL2 with hardware acceleration. Try a current Chrome, Edge, Safari or Firefox, close other heavy tabs, and reload.`;let n=document.createElement(`button`);n.textContent=`Try again`,n.onclick=()=>location.reload();let r=document.createElement(`details`),i=document.createElement(`summary`),a=document.createElement(`pre`);i.textContent=`Technical details`,a.textContent=String(e?.message||e),r.append(i,a),Ai.append(t,n,r)}async function Pi(){let e=document.getElementById(`gl`),t=new xi(e,Mi,{surfaceOnly:new URLSearchParams(location.search).get(`dive`)!==`1`,preset:`game`});e.addEventListener(`webglcontextlost`,e=>{e.preventDefault(),t.running=!1,Ni(Error(`The graphics context was interrupted. Reload to get back on the water.`))}),window.__app=t;try{await t.init()}catch(e){Ni(e);return}let{installDirector:n}=await Ti(async()=>{let{installDirector:e}=await import(`./Director-D8JNAo83.js`);return{installDirector:e}},__vite__mapDeps([0,1]),import.meta.url),r=n(t);r.enabled=!1;let{Game:i}=await Ti(async()=>{let{Game:e}=await import(`./Game-DIv9hE5k.js`);return{Game:e}},__vite__mapDeps([2,1]),import.meta.url),a=new i(t);window.__game=a;try{await a.init()}catch(e){Ni(e);return}t.start(),setTimeout(()=>{Di.classList.add(`hidden`),Di.setAttribute(`aria-hidden`,`true`),setTimeout(()=>Di.remove(),900),a.start()},300),window.addEventListener(`error`,e=>console.error(`[runtime]`,e.error||e.message)),window.addEventListener(`unhandledrejection`,e=>console.error(`[promise]`,e.reason))}Pi();export{V as a,et as c,R as d,I as f,sr as i,z as l,Ti as n,mt as o,me as p,ar as r,B as s,Ei as t,L as u};