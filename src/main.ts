import * as THREE from 'three';
import * as CANNON from 'cannon-es';
import './style.css';

const app = document.querySelector<HTMLDivElement>('#app')!;
app.innerHTML = `
<div id="game">
  <div class="topbar"><div class="brand"><span class="mark">W</span><div><b>WARZONE <i>FPV</i></b><small>FLIGHT OPERATIONS // TRAINING SECTOR 01</small></div></div><div class="topright"><span class="live"><em></em> SIM LIVE</span><button id="cam">FPV / CHASE</button><button id="reset">RESET</button></div></div>
  <div id="viewport"></div>
  <div class="hud"><div class="readouts"><div><small>ALTITUDE</small><b id="alt">000</b><span> M</span></div><div><small>GROUND SPEED</small><b id="speed">000</b><span> KM/H</span></div><div><small>BATTERY</small><b id="battery">100</b><span>%</span></div></div><div class="mission"><small>FLIGHT MODE</small><b id="mode">MANUAL / RATE</b><div class="bar"><i id="power"></i></div><small>THROTTLE</small><div class="objective"><span>CHECKPOINTS</span><b id="checkpoints">0 / 5</b></div></div></div>
  <div class="crosshair"><span></span><i></i></div>
  <div class="reticle"><span>REC</span><b>●</b></div>
  <div class="touch left"><div class="stick" id="leftStick"><div class="nub"></div></div><label>THROTTLE / YAW</label></div>
  <div class="touch right"><div class="stick" id="rightStick"><div class="nub"></div></div><label>PITCH / ROLL</label></div>
  <div class="bottom"><span>WASD MOVE · Q/E YAW · SHIFT/CTRL THROTTLE · SPACE STABILISE</span><span>WARZONE FPV // BUILD 0.1.0</span></div>
  <div class="toast" id="toast">ARMED — CLEAR TO FLY</div>
</div>`;
const viewport = document.querySelector<HTMLDivElement>('#viewport')!;
const scene = new THREE.Scene(); scene.background = new THREE.Color(0x9db5bd); scene.fog = new THREE.Fog(0x9db5bd, 90, 430);
const camera = new THREE.PerspectiveCamera(78, innerWidth/innerHeight, .1, 900);
const renderer = new THREE.WebGLRenderer({antialias:false, powerPreference:'high-performance'});
renderer.setPixelRatio(Math.min(devicePixelRatio,1.6)); renderer.setSize(innerWidth,innerHeight); renderer.shadowMap.enabled=true; renderer.shadowMap.type=THREE.PCFSoftShadowMap;
viewport.appendChild(renderer.domElement);
scene.add(new THREE.HemisphereLight(0xd9efff,0x48503d,2.0));
const sun = new THREE.DirectionalLight(0xffe3bd,2.5); sun.position.set(-80,130,60); sun.castShadow=true; scene.add(sun);
const groundMat = new THREE.MeshStandardMaterial({color:0x566b4d,roughness:1});
const ground = new THREE.Mesh(new THREE.PlaneGeometry(900,900),groundMat); ground.rotation.x=-Math.PI/2; ground.position.y=-1; ground.receiveShadow=true; scene.add(ground);
const grid = new THREE.GridHelper(900,90,0x6e8560,0x607454); grid.position.y=-.96; scene.add(grid);
// Original procedural training range: ridgeline, tree clusters, hangars and target gates.
function box(w:number,h:number,d:number,color:number,x:number,y:number,z:number){const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),new THREE.MeshStandardMaterial({color,roughness:.9}));m.position.set(x,y,z);m.castShadow=true;m.receiveShadow=true;scene.add(m);return m;}
for(let i=0;i<24;i++){const x=(Math.random()-.5)*440,z=(Math.random()-.5)*440;const h=10+Math.random()*38;const hill=new THREE.Mesh(new THREE.ConeGeometry(12+Math.random()*24,h,6),new THREE.MeshStandardMaterial({color:i%2?0x64785b:0x78866a,flatShading:true}));hill.position.set(x,h/2-1,z);scene.add(hill);}
for(let i=0;i<100;i++){const x=(Math.random()-.5)*300,z=(Math.random()-.5)*300;if(Math.abs(x)<32&&Math.abs(z)<45)continue;const trunk= new THREE.Mesh(new THREE.CylinderGeometry(.25,.45,3,5),new THREE.MeshStandardMaterial({color:0x493b2b}));trunk.position.set(x,.5,z);scene.add(trunk);const crown=new THREE.Mesh(new THREE.ConeGeometry(2.2+Math.random()*2,6+Math.random()*4,6),new THREE.MeshStandardMaterial({color:0x263f30,flatShading:true}));crown.position.set(x,4,z);scene.add(crown);}
box(22,7,15,0x777c79,-34,2.5,-28); box(22,7,15,0x777c79,34,2.5,-28);
for(let i=0;i<5;i++){const gate=new THREE.Group();const mat=new THREE.MeshStandardMaterial({color:i===0?0xff9b31:0xd6e2dd,emissive:i===0?0x4b1800:0x000000});const a=new THREE.Mesh(new THREE.BoxGeometry(.5,8,.5),mat);a.position.x=-4;const b=a.clone();b.position.x=4;const top=new THREE.Mesh(new THREE.BoxGeometry(8,.5,.5),mat);top.position.y=4;gate.add(a,b,top);gate.position.set((i-2)*23,5,-85-i*38);scene.add(gate);}
const drone = new THREE.Group(); scene.add(drone);
const carbon=new THREE.MeshStandardMaterial({color:0x171e22,metalness:.65,roughness:.35});
const accent=new THREE.MeshStandardMaterial({color:0xff6a24,metalness:.4,roughness:.4});
const body=new THREE.Mesh(new THREE.BoxGeometry(1.4,.38,1.8),carbon); body.castShadow=true; drone.add(body);
const nose=new THREE.Mesh(new THREE.ConeGeometry(.48,.8,4),accent); nose.rotation.x=Math.PI/2; nose.position.z=-1.05; drone.add(nose);
const rotors:THREE.Group[]=[];
for(const [x,z] of [[-1.5,-1.2],[1.5,-1.2],[-1.5,1.2],[1.5,1.2]]){const arm=new THREE.Mesh(new THREE.BoxGeometry(.16,.14,2.2),carbon);arm.position.set(x*.48,0,z*.45);arm.rotation.y=Math.atan2(x,z);drone.add(arm);const r=new THREE.Group();r.position.set(x,0,z);const hub=new THREE.Mesh(new THREE.CylinderGeometry(.24,.24,.22,12),accent);hub.rotation.x=Math.PI/2;r.add(hub);const blade=new THREE.Mesh(new THREE.BoxGeometry(2.5,.045,.16),carbon);blade.position.y=.15;r.add(blade);drone.add(r);rotors.push(r);}
const world=new CANNON.World({gravity:new CANNON.Vec3(0,-9.82,0)});world.broadphase=new CANNON.SAPBroadphase(world);world.allowSleep=false;world.solver.iterations=12;
const bodyPhysics=new CANNON.Body({mass:1.15,linearDamping:.035,angularDamping:.055,allowSleep:false});
bodyPhysics.addShape(new CANNON.Box(new CANNON.Vec3(.72,.2,.9)));bodyPhysics.position.set(0,5,8);bodyPhysics.fixedRotation=false;bodyPhysics.updateMassProperties();world.addBody(bodyPhysics);
// Static collision geometry mirrors the visible hangars and keeps the training range physically solid.
const groundBody=new CANNON.Body({mass:0,shape:new CANNON.Plane()});groundBody.quaternion.setFromEuler(-Math.PI/2,0,0);groundBody.position.y=-1;world.addBody(groundBody);
for(const [x,z] of [[-34,-28],[34,-28]]){const wall=new CANNON.Body({mass:0,shape:new CANNON.Box(new CANNON.Vec3(11,3.5,7.5))});wall.position.set(x,2.5,z);world.addBody(wall);}
const rotorPositions=[new CANNON.Vec3(-1.5,0,-1.2),new CANNON.Vec3(1.5,0,-1.2),new CANNON.Vec3(-1.5,0,1.2),new CANNON.Vec3(1.5,0,1.2)];
const motor=[0,0,0,0]; const motorSpin=[1,-1,-1,1]; const maxRotorThrust=7.4; const motorTau=.075;
const keys=new Set<string>();addEventListener('keydown',e=>{keys.add(e.code);if(e.code==='Space')e.preventDefault();});addEventListener('keyup',e=>keys.delete(e.code));
let throttle=.58,camMode=0,battery=100,checkpoint=0,crashed=false; const gatePoints=Array.from({length:5},(_,i)=>new THREE.Vector3((i-2)*23,5,-85-i*38));
const left={x:0,y:0},right={x:0,y:0};
function bindStick(id:string,out:{x:number,y:number}){const el=document.getElementById(id)!;const nub=el.querySelector<HTMLElement>('.nub')!;let active=false;const move=(e:PointerEvent)=>{const r=el.getBoundingClientRect(),dx=e.clientX-(r.left+r.width/2),dy=e.clientY-(r.top+r.height/2),lim=r.width*.34;out.x=Math.max(-1,Math.min(1,dx/lim));out.y=Math.max(-1,Math.min(1,dy/lim));nub.style.transform=`translate(${out.x*lim}px,${out.y*lim}px)`;};el.addEventListener('pointerdown',e=>{active=true;el.setPointerCapture(e.pointerId);move(e);});el.addEventListener('pointermove',e=>{if(active)move(e);});const end=()=>{active=false;out.x=out.y=0;nub.style.transform='translate(0,0)';};el.addEventListener('pointerup',end);el.addEventListener('pointercancel',end);}
bindStick('leftStick',left);bindStick('rightStick',right);
document.getElementById('cam')!.onclick=()=>{camMode=(camMode+1)%2;document.getElementById('cam')!.textContent=camMode?'CHASE / FPV':'FPV / CHASE';};
document.getElementById('reset')!.onclick=()=>{bodyPhysics.position.set(0,5,8);bodyPhysics.velocity.set(0,0,0);bodyPhysics.angularVelocity.set(0,0,0);bodyPhysics.quaternion.set(0,0,0,1);throttle=.58;battery=100;checkpoint=0;crashed=false;motor.fill(0);el('toast').textContent='ARMED — CLEAR TO FLY';};
const el=(id:string)=>document.getElementById(id)!;
let last=performance.now();
function animate(now:number){requestAnimationFrame(animate);const dt=Math.min((now-last)/1000,.033);last=now;
const pitch=THREE.MathUtils.clamp((keys.has('KeyW')?1:0)-(keys.has('KeyS')?1:0)-right.y,-1,1);
const roll=THREE.MathUtils.clamp((keys.has('KeyD')?1:0)-(keys.has('KeyA')?1:0)+right.x,-1,1);
const yaw=THREE.MathUtils.clamp((keys.has('KeyE')?1:0)-(keys.has('KeyQ')?1:0)+left.x,-1,1);
const up=(keys.has('ShiftLeft')||keys.has('ShiftRight')?1:0)-(keys.has('ControlLeft')||keys.has('ControlRight')?1:0)-left.y;
throttle=THREE.MathUtils.clamp(throttle+up*dt*.55,0,1);
const v=bodyPhysics.velocity,av=bodyPhysics.angularVelocity;
const stabilise=keys.has('Space');
const targetRate=new CANNON.Vec3(pitch*(stabilise?1.8:4.8),yaw*(stabilise?1.5:3.8),-roll*(stabilise?1.8:4.8));
if(stabilise){const upAxis=bodyPhysics.quaternion.vmult(new CANNON.Vec3(0,1,0));targetRate.x+=upAxis.z*2.4;targetRate.z-=upAxis.x*2.4;}
const rateError=targetRate.vsub(av);
const base=throttle*maxRotorThrust;
const mix=[base+rateError.x*1.35-rateError.y*.32-rateError.z*1.35,base+rateError.x*1.35+rateError.y*.32+rateError.z*1.35,base-rateError.x*1.35-rateError.y*.32+rateError.z*1.35,base-rateError.x*1.35+rateError.y*.32-rateError.z*1.35];
for(let i=0;i<4;i++){const target=THREE.MathUtils.clamp(mix[i],0,maxRotorThrust*1.25);motor[i]+=(target-motor[i])*Math.min(1,dt/motorTau);const force=new CANNON.Vec3(0,motor[i],0);bodyPhysics.applyLocalForce(force,rotorPositions[i]);bodyPhysics.torque.y+=motorSpin[i]*motor[i]*.012;}
el('mode').textContent=stabilise?'ANGLE / SELF LEVEL':'ACRO / RATE';
world.step(1/120,dt,8);
if(bodyPhysics.position.y<.22){bodyPhysics.position.y=.22;if(v.y<0)v.y=0;bodyPhysics.angularVelocity.scale(.78,bodyPhysics.angularVelocity);}
battery=Math.max(0,battery-dt*(.018+throttle*.045));if(battery===0){throttle=Math.min(throttle,.35);}
if(!crashed&&bodyPhysics.position.y<.55&&v.length()>5){crashed=true;el('toast').textContent='IMPACT — RESET TO REARM';}
if(checkpoint<gatePoints.length){const gp=gatePoints[checkpoint];if(new THREE.Vector3(bodyPhysics.position.x,bodyPhysics.position.y,bodyPhysics.position.z).distanceTo(gp)<5.5){checkpoint++;el('toast').textContent=checkpoint===5?'COURSE COMPLETE — EXCELLENT FLIGHT':'CHECKPOINT '+checkpoint+' CLEARED';}}

drone.position.set(bodyPhysics.position.x,bodyPhysics.position.y,bodyPhysics.position.z);drone.quaternion.set(bodyPhysics.quaternion.x,bodyPhysics.quaternion.y,bodyPhysics.quaternion.z,bodyPhysics.quaternion.w);
rotors.forEach((r,i)=>r.rotation.y+=dt*(i%2? -75:75));
if(camMode===0){const offset=new THREE.Vector3(0,.13,-.25).applyQuaternion(drone.quaternion);camera.position.copy(drone.position).add(offset);camera.quaternion.copy(drone.quaternion);camera.rotateY(Math.PI);}
else{const offset=new THREE.Vector3(0,4.2,10).applyQuaternion(drone.quaternion);camera.position.copy(drone.position).add(offset);camera.lookAt(drone.position);}
el('alt').textContent=Math.max(0,bodyPhysics.position.y).toFixed(0).padStart(3,'0');el('speed').textContent=(v.length()*3.6).toFixed(0).padStart(3,'0');el('power').style.width=(throttle*100)+'%';el('battery').textContent=battery.toFixed(0);el('checkpoints').textContent=checkpoint+' / 5';
renderer.render(scene,camera);}
requestAnimationFrame(animate);
addEventListener('resize',()=>{camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight);renderer.setPixelRatio(Math.min(devicePixelRatio,1.6));});
