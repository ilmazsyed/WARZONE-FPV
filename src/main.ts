import * as THREE from 'three';
import * as CANNON from 'cannon-es';
import './style.css';

type GameState='menu'|'running'|'paused'|'crashed'|'won';
const app=document.querySelector<HTMLDivElement>('#app')!;
app.innerHTML=`
<div id="game">
  <div id="viewport"></div>
  <header class="topbar"><div class="brand"><span class="mark">W</span><div><b>WARZONE <i>FPV</i></b><small>FLIGHT OPERATIONS · SECTOR 01</small></div></div><div class="topright"><span class="live"><em></em> SIMULATION</span><button id="cameraBtn">CHASE CAM</button><button id="pauseBtn">PAUSE</button></div></header>
  <section class="hud"><div class="readouts"><div><small>ALTITUDE</small><b id="alt">000</b><span> M</span></div><div><small>SPEED</small><b id="speed">000</b><span> KM/H</span></div><div><small>BATTERY</small><b id="battery">100</b><span>%</span></div></div><div class="mission"><small>MISSION · GATE RUN</small><b id="progress">0 / 6 CHECKPOINTS</b><div class="bar"><i id="power"></i></div><small>THROTTLE</small><div class="statusline"><span id="flightMode">ACRO</span><span id="clock">00:00.0</span></div></div></section>
  <div class="crosshair"><i></i><b></b></div><div class="rec"><span>● REC</span><small id="gateLabel">NEXT GATE 01</small></div>
  <div class="touch left"><div class="stick" id="leftStick"><div class="nub"></div></div><label>THROTTLE / YAW</label></div><div class="touch right"><div class="stick" id="rightStick"><div class="nub"></div></div><label>PITCH / ROLL</label></div>
  <footer class="bottom"><span>WASD PITCH / ROLL · Q/E YAW · SHIFT/CTRL THROTTLE · SPACE SELF-LEVEL</span><span>WARZONE FPV · 0.2.0</span></footer>
  <div id="overlay" class="overlay"><div class="panel"><div class="eyebrow">FLIGHT OPERATIONS / TRAINING</div><h1>WARZONE <i>FPV</i></h1><p class="intro">A first-person drone flight challenge. Fly the course, thread every gate and beat the clock.</p><div class="brief"><div><small>MISSION</small><b>CHECKPOINT RUN</b></div><div><small>COURSE</small><b>6 GATES · 1.2 KM</b></div><div><small>FLIGHT MODEL</small><b>4-ROTOR PHYSICS</b></div></div><div class="instructions"><b>CONTROLS</b><span>W / S · Pitch</span><span>A / D · Roll</span><span>Q / E · Yaw</span><span>Shift / Ctrl · Throttle</span><span>Space · Self-level</span><span>V · Camera</span></div><button class="primary" id="startBtn">START MISSION <span>→</span></button><small class="hint">TIP: Build speed smoothly. Sharp turns bleed momentum.</small></div></div>
  <div id="toast" class="toast">ARMED · CLEAR TO FLY</div>
</div>`;
const el=(id:string)=>document.getElementById(id)!;
const viewport=el('viewport');
const scene=new THREE.Scene();scene.background=new THREE.Color(0x8da6ad);scene.fog=new THREE.Fog(0x8da6ad,140,620);
const camera=new THREE.PerspectiveCamera(86,innerWidth/innerHeight,.08,1100);
const renderer=new THREE.WebGLRenderer({antialias:false,powerPreference:'high-performance'});
renderer.setPixelRatio(Math.min(devicePixelRatio,1.5));renderer.setSize(innerWidth,innerHeight);renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;viewport.appendChild(renderer.domElement);
scene.add(new THREE.HemisphereLight(0xd9efff,0x394b35,2.0));
const sun=new THREE.DirectionalLight(0xffe3c3,2.4);sun.position.set(-90,150,50);sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);scene.add(sun);
const ground=new THREE.Mesh(new THREE.PlaneGeometry(1200,1200),new THREE.MeshStandardMaterial({color:0x526a4b,roughness:1}));ground.rotation.x=-Math.PI/2;ground.position.y=-1;ground.receiveShadow=true;scene.add(ground);
const grid=new THREE.GridHelper(1200,120,0x718765,0x607653);grid.position.y=-.97;scene.add(grid);
const staticBoxes:CANNON.Body[]=[];
function addBox(w:number,h:number,d:number,color:number,x:number,y:number,z:number,collide=true){const mesh=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),new THREE.MeshStandardMaterial({color,roughness:.88}));mesh.position.set(x,y,z);mesh.castShadow=true;mesh.receiveShadow=true;scene.add(mesh);if(collide){const b=new CANNON.Body({mass:0,shape:new CANNON.Box(new CANNON.Vec3(w/2,h/2,d/2))});b.position.set(x,y,z);staticBoxes.push(b);}return mesh;}
let seed=4182;function rand(){seed=(seed*1664525+1013904223)>>>0;return seed/4294967296;}
for(let i=0;i<34;i++){const x=(rand()-.5)*540,z=(rand()-.5)*540;if(Math.abs(x)<45&&z<15&&z>-250)continue;const h=12+rand()*48;const hill=new THREE.Mesh(new THREE.ConeGeometry(14+rand()*28,h,6),new THREE.MeshStandardMaterial({color:i%2?0x647a5b:0x7b896b,flatShading:true}));hill.position.set(x,h/2-1,z);scene.add(hill);}
for(let i=0;i<190;i++){const x=(rand()-.5)*450,z=(rand()-.5)*480;if(Math.abs(x)<28&&z<25&&z>-300)continue;const trunk=new THREE.Mesh(new THREE.CylinderGeometry(.2,.38,3,5),new THREE.MeshStandardMaterial({color:0x493b2c}));trunk.position.set(x,.5,z);scene.add(trunk);const crown=new THREE.Mesh(new THREE.ConeGeometry(2+rand()*2.2,6+rand()*5,6),new THREE.MeshStandardMaterial({color:0x263e2e,flatShading:true}));crown.position.set(x,4,z);scene.add(crown);}
addBox(24,8,17,0x747b7c,-42,3,-22);addBox(24,8,17,0x747b7c,42,3,-22);
const world=new CANNON.World({gravity:new CANNON.Vec3(0,-9.82,0)});world.broadphase=new CANNON.SAPBroadphase(world);world.solver.iterations=12;world.allowSleep=false;
for(const b of staticBoxes)world.addBody(b);
const floor=new CANNON.Body({mass:0,shape:new CANNON.Plane()});floor.quaternion.setFromEuler(-Math.PI/2,0,0);floor.position.y=-1;world.addBody(floor);
const drone=new THREE.Group();scene.add(drone);
const carbon=new THREE.MeshStandardMaterial({color:0x171e22,metalness:.62,roughness:.34}),orange=new THREE.MeshStandardMaterial({color:0xff702b,metalness:.3,roughness:.4});
const fuselage=new THREE.Mesh(new THREE.BoxGeometry(1.25,.34,1.7),carbon);fuselage.castShadow=true;drone.add(fuselage);
const nose=new THREE.Mesh(new THREE.ConeGeometry(.42,.72,4),orange);nose.rotation.x=Math.PI/2;nose.position.z=-1.05;drone.add(nose);
const props:THREE.Group[]=[];const rotorLocal=[new CANNON.Vec3(-1.42,0,-1.12),new CANNON.Vec3(1.42,0,-1.12),new CANNON.Vec3(-1.42,0,1.12),new CANNON.Vec3(1.42,0,1.12)];
for(let i=0;i<4;i++){const p=rotorLocal[i];const arm=new THREE.Mesh(new THREE.BoxGeometry(.14,.13,2.15),carbon);arm.position.set(p.x*.48,0,p.z*.48);arm.rotation.y=Math.atan2(p.x,p.z);drone.add(arm);const g=new THREE.Group();g.position.set(p.x,0,p.z);const hub=new THREE.Mesh(new THREE.CylinderGeometry(.2,.2,.18,12),orange);g.add(hub);const blade=new THREE.Mesh(new THREE.BoxGeometry(2.25,.035,.14),carbon);blade.position.y=.13;g.add(blade);drone.add(g);props.push(g);}
const physics=new CANNON.Body({mass:1.15,linearDamping:.025,angularDamping:.045,allowSleep:false});physics.addShape(new CANNON.Box(new CANNON.Vec3(.7,.2,.85)));physics.position.set(0,5,8);world.addBody(physics);
const maxThrust=7.2,motorTau=.075,motors=[0,0,0,0],spin=[1,-1,-1,1];let throttle=.58,battery=100,camMode=0,state:GameState='menu',elapsed=0,checkpoint=0,crashReason='IMPACT';
const gatePositions=Array.from({length:6},(_,i)=>new THREE.Vector3([0,18,-15,-22,12,0][i],5,[-62,-145,-230,-315,-400,-485][i]));
const gates:THREE.Group[]=[];
gatePositions.forEach((pos,i)=>{const g=new THREE.Group(),mat=new THREE.MeshStandardMaterial({color:i===0?0xff8b36:0xe5eceb,emissive:i===0?0x3b1000:0x000000,metalness:.25,roughness:.5});const left=new THREE.Mesh(new THREE.BoxGeometry(.55,9,.55),mat);left.position.x=-4.5;const right=left.clone();right.position.x=4.5;const top=new THREE.Mesh(new THREE.BoxGeometry(9.5,.55,.55),mat);top.position.y=4.5;const bottom=top.clone();bottom.position.y=-4.5;g.add(left,right,top,bottom);g.position.copy(pos);scene.add(g);gates.push(g);});
gatePositions.forEach(pos=>{const bars=[{x:-4.5,y:0,w:.55,h:9,d:.55},{x:4.5,y:0,w:.55,h:9,d:.55},{x:0,y:4.5,w:9.5,h:.55,d:.55},{x:0,y:-4.5,w:9.5,h:.55,d:.55}];for(const bar of bars){const b=new CANNON.Body({mass:0,shape:new CANNON.Box(new CANNON.Vec3(bar.w/2,bar.h/2,bar.d/2))});b.position.set(pos.x+bar.x,pos.y+bar.y,pos.z);world.addBody(b);staticBoxes.push(b);}});
physics.addEventListener('collide',(event:{body:CANNON.Body})=>{if(state==='running'&&staticBoxes.includes(event.body)&&physics.velocity.length()>2.2)crash('GATE / STRUCTURE COLLISION');});
const keys=new Set<string>();addEventListener('keydown',e=>{keys.add(e.code);if(['Space','ArrowUp','ArrowDown'].includes(e.code))e.preventDefault();if(e.code==='KeyV')toggleCamera();if(e.code==='Escape')togglePause();});addEventListener('keyup',e=>keys.delete(e.code));addEventListener('blur',()=>keys.clear());
const leftStick={x:0,y:0},rightStick={x:0,y:0};
function bindStick(id:string,out:{x:number,y:number}){const stick=el(id),nub=stick.querySelector<HTMLElement>('.nub')!;let active=false;const move=(e:PointerEvent)=>{const r=stick.getBoundingClientRect(),lim=r.width*.34;out.x=THREE.MathUtils.clamp((e.clientX-r.left-r.width/2)/lim,-1,1);out.y=THREE.MathUtils.clamp((e.clientY-r.top-r.height/2)/lim,-1,1);nub.style.transform=`translate(${out.x*lim}px,${out.y*lim}px)`;};stick.addEventListener('pointerdown',e=>{active=true;stick.setPointerCapture(e.pointerId);move(e);});stick.addEventListener('pointermove',e=>{if(active)move(e);});const end=()=>{active=false;out.x=out.y=0;nub.style.transform='translate(0,0)';};stick.addEventListener('pointerup',end);stick.addEventListener('pointercancel',end);}
bindStick('leftStick',leftStick);bindStick('rightStick',rightStick);
function showOverlay(title:string,copy:string,button:string){const overlay=el('overlay');overlay.classList.remove('hidden');overlay.querySelector('.panel')!.innerHTML=`<div class="eyebrow">WARZONE FPV / FLIGHT OPERATIONS</div><h1>${title}</h1><p class="intro">${copy}</p><div class="brief"><div><small>CHECKPOINTS</small><b>${checkpoint} / 6</b></div><div><small>TIME</small><b>${formatTime(elapsed)}</b></div><div><small>BATTERY</small><b>${battery.toFixed(0)}%</b></div></div><button class="primary" id="overlayAction">${button} <span>→</span></button><small class="hint">WASD / Q E / SHIFT CTRL · SPACE SELF-LEVEL · V CAMERA</small>`;el('overlayAction').addEventListener('click',()=>{if(state==='menu'||state==='crashed'||state==='won')resetGame();else if(state==='paused')resumeGame();});}
function formatTime(t:number){const m=Math.floor(t/60).toString().padStart(2,'0'),s=(t%60).toFixed(1).padStart(4,'0');return m+':'+s;}
function toast(message:string){el('toast').textContent=message;el('toast').classList.add('show');}
function resetGame(){physics.position.set(0,5,8);physics.velocity.set(0,0,0);physics.angularVelocity.set(0,0,0);physics.quaternion.set(0,0,0,1);physics.force.set(0,0,0);physics.torque.set(0,0,0);motors.fill(0);throttle=.58;battery=100;elapsed=0;checkpoint=0;state='running';gates.forEach((g,i)=>g.children.forEach(c=>{(c as THREE.Mesh).material=(i===0?orange:new THREE.MeshStandardMaterial({color:0xe5eceb,metalness:.25,roughness:.5}));}));el('overlay').classList.add('hidden');toast('MISSION STARTED · GATE 01');}
function toggleCamera(){camMode=1-camMode;el('cameraBtn').textContent=camMode?'FPV CAM':'CHASE CAM';}
function togglePause(){if(state==='running'){state='paused';showOverlay('MISSION PAUSED','Your flight is on hold. Resume when ready.','RESUME FLIGHT');}else if(state==='paused')resumeGame();}
function resumeGame(){state='running';el('overlay').classList.add('hidden');}
el('startBtn').addEventListener('click',resetGame);el('cameraBtn').addEventListener('click',toggleCamera);el('pauseBtn').addEventListener('click',togglePause);
el('reset')?.addEventListener('click',resetGame);
let last=performance.now();
function animate(now:number){requestAnimationFrame(animate);const dt=Math.min((now-last)/1000,.04);last=now;
if(state==='running'){
elapsed+=dt;
const pitch=THREE.MathUtils.clamp((keys.has('KeyW')?1:0)-(keys.has('KeyS')?1:0)-rightStick.y,-1,1);
const roll=THREE.MathUtils.clamp((keys.has('KeyD')?1:0)-(keys.has('KeyA')?1:0)+rightStick.x,-1,1);
const yaw=THREE.MathUtils.clamp((keys.has('KeyE')?1:0)-(keys.has('KeyQ')?1:0)+leftStick.x,-1,1);
const up=(keys.has('ShiftLeft')||keys.has('ShiftRight')?1:0)-(keys.has('ControlLeft')||keys.has('ControlRight')?1:0)-leftStick.y;
throttle=THREE.MathUtils.clamp(throttle+up*dt*.62,0,1);
const av=physics.angularVelocity,stabilise=keys.has('Space');
const target=new CANNON.Vec3(pitch*(stabilise?1.7:4.4),yaw*(stabilise?1.4:3.5),-roll*(stabilise?1.7:4.4));
if(stabilise){const upAxis=physics.quaternion.vmult(new CANNON.Vec3(0,1,0));target.x+=upAxis.z*2.0;target.z-=upAxis.x*2.0;}
const err=target.vsub(av),base=throttle*maxThrust;
const mix=[base+err.x*1.25-err.y*.25-err.z*1.25,base+err.x*1.25+err.y*.25+err.z*1.25,base-err.x*1.25-err.y*.25+err.z*1.25,base-err.x*1.25+err.y*.25-err.z*1.25];
for(let i=0;i<4;i++){const targetMotor=THREE.MathUtils.clamp(mix[i],0,maxThrust*1.25);motors[i]+=(targetMotor-motors[i])*Math.min(1,dt/motorTau);physics.applyLocalForce(new CANNON.Vec3(0,motors[i],0),rotorLocal[i]);physics.torque.y+=spin[i]*motors[i]*.009;}
world.step(1/120,dt,8);
battery=Math.max(0,battery-dt*(.02+throttle*.055));if(battery===0&&physics.position.y<1.5)crash('BATTERY DEPLETED');
if(physics.position.y<.35&&physics.velocity.length()>4)crash('GROUND IMPACT');
if(physics.position.y>180||Math.abs(physics.position.x)>540||Math.abs(physics.position.z)>560)crash('OUT OF FLIGHT ZONE');
if(checkpoint<gatePositions.length){const gp=gatePositions[checkpoint];const pos=new THREE.Vector3(physics.position.x,physics.position.y,physics.position.z);if(pos.distanceTo(gp)<5.3){checkpoint++;gates[checkpoint-1].children.forEach(c=>{(c as THREE.Mesh).material=new THREE.MeshStandardMaterial({color:0x5bdf9a,emissive:0x123d25});});toast(checkpoint===6?'COURSE COMPLETE':'CHECKPOINT '+checkpoint+' CLEARED');if(checkpoint===6){state='won';showOverlay('COURSE COMPLETE','All six gates cleared. Your flight is logged.','FLY AGAIN');}}}
if(state==='running'&&physics.position.y<.35&&physics.velocity.length()<4){physics.position.y=.35;physics.velocity.y=Math.max(0,physics.velocity.y);}
}
drone.position.set(physics.position.x,physics.position.y,physics.position.z);drone.quaternion.set(physics.quaternion.x,physics.quaternion.y,physics.quaternion.z,physics.quaternion.w);
props.forEach((p,i)=>p.rotation.y+=dt*(i%2?-90:90));
if(camMode===0){const offset=new THREE.Vector3(0,.1,-.24).applyQuaternion(drone.quaternion);camera.position.copy(drone.position).add(offset);camera.quaternion.copy(drone.quaternion);}else{const offset=new THREE.Vector3(0,4.8,10).applyQuaternion(drone.quaternion);camera.position.copy(drone.position).add(offset);camera.lookAt(drone.position);}
el('alt').textContent=Math.max(0,physics.position.y).toFixed(0).padStart(3,'0');el('speed').textContent=(physics.velocity.length()*3.6).toFixed(0).padStart(3,'0');el('battery').textContent=battery.toFixed(0);el('progress').textContent=checkpoint+' / 6 CHECKPOINTS';el('power').style.width=(throttle*100)+'%';el('clock').textContent=formatTime(elapsed);el('gateLabel').textContent=checkpoint<6?'NEXT GATE '+String(checkpoint+1).padStart(2,'0'):'COURSE COMPLETE';el('flightMode').textContent=keys.has('Space')?'SELF-LEVEL':'ACRO';
renderer.render(scene,camera);}
function crash(reason:string){if(state!=='running')return;crashReason=reason;state='crashed';showOverlay('FLIGHT TERMINATED',reason+' · Your aircraft is down.','RESTART MISSION');}
requestAnimationFrame(animate);
addEventListener('resize',()=>{camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight);renderer.setPixelRatio(Math.min(devicePixelRatio,1.5));});
