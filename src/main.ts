import * as THREE from 'three';
import './style.css';

type Mode = 'menu'|'playing'|'paused'|'complete';
const root = document.querySelector<HTMLDivElement>('#app')!;
root.innerHTML = `
<div id="game"><div id="viewport"></div>
<header class="bar"><div class="brand"><span class="sigil">W</span><div><b>WARZONE <i>FPV</i></b><small>FLIGHT OPERATIONS / SECTOR 01</small></div></div><div class="bar-actions"><span class="live">● LIVE</span><button id="viewBtn">CHASE CAM</button><button id="pauseBtn">PAUSE</button></div></header>
<div class="hud"><div class="stat"><small>ALTITUDE</small><b id="alt">08</b><em>m</em></div><div class="stat"><small>AIRSPEED</small><b id="spd">00</b><em>km/h</em></div><div class="objective"><small>MISSION OBJECTIVE</small><b id="goal">FLY THROUGH THE GATES</b><div class="progress"><i id="progress"></i></div><small id="count">GATE 01 / 06</small></div></div>
<div class="reticle"><i></i><b></b></div><div class="toast" id="toast"></div>
<div class="mobile-controls"><div class="pad" id="leftPad"><i></i></div><label>TURN</label><div class="pad" id="rightPad"><i></i></div><label>ALTITUDE</label></div>
<div class="overlay" id="overlay"><div class="menu-card"><div class="eyebrow">SINGLE PLAYER · CAMPAIGN</div><h1>WARZONE <i>FPV</i></h1><p>Take control of an FPV aircraft. Fly a clean route through a detailed training valley and complete your mission.</p><div class="mission-choice"><div><small>MISSION 01</small><b>VALLEY RUN</b><span>6 checkpoints · Beginner</span></div><div class="locked"><small>MISSION 02</small><b>RECON SWEEP</b><span>Complete Valley Run to unlock</span></div></div><div class="controls"><span><b>W / S</b> Pitch</span><span><b>A / D</b> Turn</span><span><b>↑ / ↓</b> Altitude</span><span><b>V</b> Camera</span></div><button id="startBtn" class="primary">START MISSION <span>→</span></button><small class="footnote">Arcade flight · Assisted stability · No aircraft damage</small></div></div>
</div>`;

const el=(id:string)=>document.getElementById(id)!;
const viewport=el('viewport');
const scene=new THREE.Scene();
scene.background=new THREE.Color(0x9bb9c9);
scene.fog=new THREE.FogExp2(0x9bb9c9,.00165);
const camera=new THREE.PerspectiveCamera(72,innerWidth/innerHeight,.1,1400);
const renderer=new THREE.WebGLRenderer({antialias:true,powerPreference:'high-performance'});
renderer.setPixelRatio(Math.min(devicePixelRatio,1.6));renderer.setSize(innerWidth,innerHeight);
renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;
renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.12;
viewport.appendChild(renderer.domElement);
scene.add(new THREE.HemisphereLight(0xd9edff,0x394b37,2.0));
const sun=new THREE.DirectionalLight(0xffe2bd,3.2);sun.position.set(-140,190,100);sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);scene.add(sun);
const fill=new THREE.DirectionalLight(0x91b6ce,.7);fill.position.set(100,60,-160);scene.add(fill);

let seed=90210;const rnd=()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296;};
function makeGround(){
 const geo=new THREE.PlaneGeometry(1200,1400,180,210);geo.rotateX(-Math.PI/2);
 const p=geo.attributes.position as THREE.BufferAttribute;
 for(let i=0;i<p.count;i++){const x=p.getX(i),z=p.getZ(i);const hills=Math.sin(x*.008)*Math.cos(z*.006)*7+Math.sin((x+z)*.019)*1.4;const valley=Math.exp(-(x*x)/18000)*4;p.setY(i,hills-valley);}
 geo.computeVertexNormals();
 const c=document.createElement('canvas');c.width=c.height=512;const ctx=c.getContext('2d')!;
 ctx.fillStyle='#526b43';ctx.fillRect(0,0,512,512);
 for(let i=0;i<21000;i++){const v=Math.floor(rnd()*65);ctx.fillStyle=`rgba(${40+v},${55+v},${28+v*.4},.34)`;ctx.fillRect(rnd()*512,rnd()*512,1+rnd()*3,1+rnd()*3);}
 for(let i=0;i<70;i++){ctx.fillStyle=i%2?'#6e6a50':'#343f31';ctx.globalAlpha=.12;ctx.beginPath();ctx.ellipse(rnd()*512,rnd()*512,8+rnd()*35,4+rnd()*18,rnd()*3,0,Math.PI*2);ctx.fill();}
 const tex=new THREE.CanvasTexture(c);tex.wrapS=tex.wrapT=THREE.RepeatWrapping;tex.repeat.set(5,6);tex.colorSpace=THREE.SRGBColorSpace;tex.anisotropy=4;
 const mesh=new THREE.Mesh(geo,new THREE.MeshStandardMaterial({map:tex,roughness:1}));mesh.receiveShadow=true;scene.add(mesh);
}
makeGround();
const mats={
 bark:new THREE.MeshStandardMaterial({color:0x49382b,roughness:1}),
 pine:new THREE.MeshStandardMaterial({color:0x294b35,roughness:1}),
 pine2:new THREE.MeshStandardMaterial({color:0x3d6041,roughness:1}),
 rock:new THREE.MeshStandardMaterial({color:0x62665d,roughness:1}),
 concrete:new THREE.MeshStandardMaterial({color:0x777c78,roughness:.92}),
 dark:new THREE.MeshStandardMaterial({color:0x20282b,metalness:.5,roughness:.35}),
 orange:new THREE.MeshStandardMaterial({color:0xff762e,emissive:0x54200a,metalness:.25,roughness:.38}),
};
const trunkGeo=new THREE.CylinderGeometry(.2,.36,4,7),crownGeo=new THREE.ConeGeometry(3.3,9,9);
const trunks=new THREE.InstancedMesh(trunkGeo,mats.bark,420),crowns=new THREE.InstancedMesh(crownGeo,mats.pine,420);
const obj=new THREE.Object3D();
for(let i=0;i<420;i++){let x=(rnd()-.5)*490,z=(rnd()-.5)*690;if(Math.abs(x)<43)x+=x<0?-48:48;const s=.7+rnd()*.9;obj.position.set(x,2*s,z);obj.rotation.y=rnd()*6.28;obj.scale.setScalar(s);obj.updateMatrix();trunks.setMatrixAt(i,obj.matrix);obj.position.y=7*s;obj.scale.setScalar(s);obj.updateMatrix();crowns.setMatrixAt(i,obj.matrix);}
trunks.castShadow=true;crowns.castShadow=true;scene.add(trunks,crowns);
const rockGeo=new THREE.DodecahedronGeometry(1,1),rocks=new THREE.InstancedMesh(rockGeo,mats.rock,170);
for(let i=0;i<170;i++){obj.position.set((rnd()-.5)*540,.5,(rnd()-.5)*720);obj.scale.set(1+rnd()*4,.6+rnd()*1.8,1+rnd()*3);obj.rotation.set(rnd(),rnd()*6,rnd());obj.updateMatrix();rocks.setMatrixAt(i,obj.matrix);}scene.add(rocks);
function building(x:number,z:number,w:number,h:number,d:number){
 const group=new THREE.Group();const base=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),mats.concrete);base.position.y=h/2;base.castShadow=true;base.receiveShadow=true;group.add(base);
 const roof=new THREE.Mesh(new THREE.BoxGeometry(w+1,.45,d+1),mats.dark);roof.position.y=h+.22;roof.castShadow=true;group.add(roof);
 const door=new THREE.Mesh(new THREE.BoxGeometry(w*.32,h*.72,.12),new THREE.MeshStandardMaterial({color:0x202a2e}));door.position.set(0,h*.36,d/2+.07);group.add(door);group.position.set(x,0,z);scene.add(group);
}
building(-58,-32,24,9,18);building(58,-32,24,9,18);building(-85,-205,35,12,25);building(90,-350,30,10,22);
for(let i=0;i<4;i++){const tower=new THREE.Mesh(new THREE.CylinderGeometry(1.4,1.8,11,8),mats.dark);tower.position.set(-110+i*72,5.5,-270-rnd()*90);tower.castShadow=true;scene.add(tower);}

const drone=new THREE.Group();scene.add(drone);
const body=new THREE.Mesh(new THREE.BoxGeometry(1.4,.36,1.85),mats.dark);body.castShadow=true;drone.add(body);
const nose=new THREE.Mesh(new THREE.ConeGeometry(.4,.7,8),mats.orange);nose.rotation.x=Math.PI/2;nose.position.z=-1.1;drone.add(nose);
const lens=new THREE.Mesh(new THREE.SphereGeometry(.13,16,12),new THREE.MeshPhysicalMaterial({color:0x1b9fbd,metalness:.3,roughness:.08,clearcoat:1}));lens.position.set(0,-.04,-.95);drone.add(lens);
const rotors:THREE.Group[]=[];
for(const [x,z] of [[-1.45,-1.12],[1.45,-1.12],[-1.45,1.12],[1.45,1.12]]){const arm=new THREE.Mesh(new THREE.BoxGeometry(.15,.14,2.25),mats.dark);arm.position.set(x*.48,0,z*.48);arm.rotation.y=Math.atan2(x,z);drone.add(arm);const g=new THREE.Group();g.position.set(x,0,z);const hub=new THREE.Mesh(new THREE.CylinderGeometry(.2,.2,.18,12),mats.orange);g.add(hub);const blade=new THREE.Mesh(new THREE.BoxGeometry(2.3,.035,.13),mats.dark);blade.position.y=.12;g.add(blade);drone.add(g);rotors.push(g);}
const gates:THREE.Group[]=[];const gateZ=[-70,-155,-240,-325,-410,-495];
gateZ.forEach((z,i)=>{const g=new THREE.Group();const material=new THREE.MeshStandardMaterial({color:0xff8a3d,emissive:0x6b2608,emissiveIntensity:1.5,metalness:.25,roughness:.35});const pieces=[[-5,0,0,.5,10,.5],[5,0,0,.5,10,.5],[0,5,0,10.5,.5,.5],[0,-5,0,10.5,.5,.5]];for(const [x,y,zz,w,h,d] of pieces){const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),material);m.position.set(x,y,zz);g.add(m);}g.position.set([0,18,-12,-18,14,0][i],7,z);scene.add(g);gates.push(g);});
const beacon=new THREE.PointLight(0xff762e,25,55);scene.add(beacon);
const position=new THREE.Vector3(0,8,10),velocity=new THREE.Vector3(),rotation=new THREE.Euler(0,0,0,'YXZ');
let mode:Mode='menu',mission=0,gate=0,elapsed=0,cam=0,throttle=.5;
const keys=new Set<string>();let steer=0,lift=0;
addEventListener('keydown',e=>{keys.add(e.code);if(['ArrowUp','ArrowDown','Space'].includes(e.code))e.preventDefault();if(e.code==='KeyV')toggleView();if(e.code==='Escape')togglePause();});
addEventListener('keyup',e=>keys.delete(e.code));addEventListener('blur',()=>keys.clear());
function setMode(m:Mode){mode=m;el('overlay').classList.toggle('hidden',m==='playing');if(m==='paused')showCard('PAUSED','Your aircraft is holding position.','RESUME');if(m==='complete')showCard('MISSION COMPLETE','All six route gates cleared. Mission data secured.','FLY AGAIN');}
function showCard(title:string,copy:string,button:string){const card=el('overlay').querySelector('.menu-card')!;card.innerHTML=`<div class="eyebrow">WARZONE FPV / FLIGHT OPERATIONS</div><h1>${title}</h1><p>${copy}</p><button class="primary" id="actionBtn">${button} <span>→</span></button>`;el('actionBtn').addEventListener('click',()=>title==='PAUSED'?setMode('playing'):startMission());}
function startMission(){position.set(0,8,10);velocity.set(0,0,0);rotation.set(0,0,0);gate=0;elapsed=0;throttle=.5;mission=0;gates.forEach((g,i)=>{g.visible=true;(g.children as THREE.Mesh[]).forEach(m=>(m.material as THREE.MeshStandardMaterial).color.set(i===0?0xff762e:0xffa45f));});el('goal').textContent='FLY THROUGH THE GATES';updateHud();setMode('playing');notify('MISSION START · GATE 01');}
function notify(s:string){const t=el('toast');t.textContent=s;t.classList.add('show');setTimeout(()=>t.classList.remove('show'),1500);}
function toggleView(){cam=1-cam;el('viewBtn').textContent=cam?'FPV CAM':'CHASE CAM';}
function togglePause(){if(mode==='playing')setMode('paused');else if(mode==='paused')setMode('playing');}
el('startBtn').addEventListener('click',startMission);el('pauseBtn').addEventListener('click',togglePause);el('viewBtn').addEventListener('click',toggleView);
function bindPad(id:string,axis:'steer'|'lift'){const pad=el(id),nub=pad.querySelector('i') as HTMLElement;let active=false;const move=(e:PointerEvent)=>{const r=pad.getBoundingClientRect();const v=THREE.MathUtils.clamp((e.clientY-r.top-r.height/2)/(r.height*.38),-1,1);if(axis==='steer')steer=THREE.MathUtils.clamp((e.clientX-r.left-r.width/2)/(r.width*.38),-1,1);else lift=-v;nub.style.transform=`translate(${axis==='steer'?steer*34:0}px,${axis==='lift'?v*34:0}px)`;};pad.addEventListener('pointerdown',e=>{active=true;pad.setPointerCapture(e.pointerId);move(e);});pad.addEventListener('pointermove',e=>{if(active)move(e);});const end=()=>{active=false;if(axis==='steer')steer=0;else lift=0;nub.style.transform='translate(0,0)';};pad.addEventListener('pointerup',end);pad.addEventListener('pointercancel',end);}
bindPad('leftPad','steer');bindPad('rightPad','lift');
function updateHud(){el('alt').textContent=position.y.toFixed(0).padStart(2,'0');el('spd').textContent=(velocity.length()*3.6).toFixed(0).padStart(2,'0');el('count').textContent=gate<6?'GATE '+String(gate+1).padStart(2,'0')+' / 06':'ROUTE COMPLETE';el('progress').style.width=(gate/6*100)+'%';}
let last=performance.now();
function animate(now:number){requestAnimationFrame(animate);const dt=Math.min((now-last)/1000,.033);last=now;
 if(mode==='playing'){
  elapsed+=dt;
  const yaw=steer+(keys.has('KeyA')?-1:0)+(keys.has('KeyD')?1:0);
  const pitch=(keys.has('KeyW')?1:0)-(keys.has('KeyS')?1:0);
  const altitude=lift+(keys.has('ArrowUp')?1:0)-(keys.has('ArrowDown')?1:0);
  rotation.y-=yaw*1.05*dt;
  rotation.x+=(pitch*.18-rotation.x)*Math.min(1,dt*3);
  rotation.z+=(-yaw*.24-rotation.z)*Math.min(1,dt*3);
  const forward=new THREE.Vector3(0,0,-1).applyEuler(rotation);
  const speed=15+Math.max(0,pitch)*8;
  velocity.set(forward.x*speed,THREE.MathUtils.clamp(altitude*7,-3,3),forward.z*speed);
  position.addScaledVector(velocity,dt);position.y=THREE.MathUtils.clamp(position.y,3,70);
  if(gate<6&&position.distanceTo(gates[gate].position)<12){gates[gate].visible=false;gate++;updateHud();notify('CHECKPOINT '+gate+' CLEARED');if(gate===6)setMode('complete');}
  drone.position.copy(position);drone.rotation.copy(rotation);rotors.forEach((r,i)=>r.rotation.y+=dt*(i%2?85:-85));
  beacon.position.copy(gates[Math.min(gate,5)].position);
 }
 if(cam===0){const offset=new THREE.Vector3(0,5.2,13).applyEuler(rotation);camera.position.copy(position).add(offset);camera.lookAt(position.clone().add(new THREE.Vector3(0,1,-12).applyEuler(rotation)));}else{camera.position.copy(position).add(new THREE.Vector3(0,.12,-.35).applyEuler(rotation));camera.rotation.copy(rotation);}
 updateHud();renderer.render(scene,camera);
}
camera.position.set(0,14,24);camera.lookAt(0,4,-30);requestAnimationFrame(animate);
addEventListener('resize',()=>{camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight);renderer.setPixelRatio(Math.min(devicePixelRatio,1.6));});
