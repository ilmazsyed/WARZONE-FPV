import * as THREE from 'three';
import * as CANNON from 'cannon-es';
import './style.css';

type GameState='menu'|'running'|'paused'|'crashed'|'won';
const app=document.querySelector<HTMLDivElement>('#app')!;
app.innerHTML=`
<div id="game">
  <div id="viewport"></div>
  <header class="topbar"><div class="brand"><span class="mark">W</span><div><b>WARZONE <i>FPV</i></b><small>FLIGHT OPERATIONS · SECTOR 01</small></div></div><div class="topright"><span class="live"><em></em> LIVE FLIGHT</span><button id="cameraBtn">CAMERA</button><button id="pauseBtn">PAUSE</button></div></header>
  <section class="hud"><div class="readouts"><div><small>ALTITUDE</small><b id="alt">000</b><span> M</span></div><div><small>SPEED</small><b id="speed">000</b><span> KM/H</span></div><div><small>BATTERY</small><b id="battery">100</b><span>%</span></div></div><div class="mission"><small>MISSION · GATE RUN</small><b id="progress">0 / 6 CHECKPOINTS</b><div class="bar"><i id="power"></i></div><small>THROTTLE</small><div class="statusline"><span id="flightMode">ACRO</span><span id="clock">00:00.0</span></div></div></section>
  <div class="crosshair"><i></i><b></b></div><div class="rec"><span>● REC</span><small id="gateLabel">NEXT GATE 01</small></div>
  <div class="touch left"><div class="stick" id="leftStick"><div class="nub"></div></div><label>THROTTLE / YAW</label></div><div class="touch right"><div class="stick" id="rightStick"><div class="nub"></div></div><label>PITCH / ROLL</label></div>
  <footer class="bottom"><span>WASD PITCH / ROLL · Q/E YAW · SHIFT/CTRL THROTTLE · SPACE SELF-LEVEL</span><span>WARZONE FPV · 0.2.0</span></footer>
  <div id="overlay" class="overlay"><div class="panel"><div class="eyebrow">SINGLE PLAYER · FLIGHT MISSION 01</div><h1>WARZONE <i>FPV</i></h1><p class="intro">Pilot your drone through the valley. Fly through all six glowing checkpoints. Keep low, steer smoothly and reach the extraction zone.</p><div class="brief"><div><small>OBJECTIVE</small><b>FLY THROUGH 6 GATES</b></div><div><small>CONTROLS</small><b>LEFT + RIGHT STICK</b></div><div><small>MODE</small><b>ASSISTED FLIGHT</b></div></div><div class="instructions"><b>HOW TO FLY</b><span>LEFT STICK · Up / down = throttle</span><span>LEFT STICK · Left / right = turn</span><span>RIGHT STICK · Steer drone</span><span>CAMERA · FPV / chase view</span></div><button class="primary" id="startBtn">FLY NOW <span>→</span></button><small class="hint">Tip: Small movements make smoother turns. Follow the orange gate marker.</small></div></div>
  <div id="toast" class="toast">ARMED · CLEAR TO FLY</div><aside id="commandPanel" class="command-panel"><div class="command-head"><b>TACTICAL COMMAND</b><span id="battleStatus">SECTOR CONTESTED</span></div><p>Select a friendly unit, then issue an order.</p><div id="unitList" class="unit-list"></div><div class="command-orders"><button data-order="advance">ADVANCE</button><button data-order="defend">DEFEND</button><button data-order="patrol">PATROL</button><button data-order="capture">CAPTURE</button></div><div class="objectives"><b>OBJECTIVES</b><span id="objA">A · OUTPOST — NEUTRAL</span><span id="objB">B · DEPOT — HOSTILE</span><span id="objC">C · RIDGE — NEUTRAL</span></div><small>Switch to PILOT to take direct control of your FPV drone.</small></aside><div id="modeHint" class="mode-hint">COMMAND VIEW · SELECT A UNIT</div>\n
</div>`;
const el=(id:string)=>document.getElementById(id)!;
const viewport=el('viewport');
const scene=new THREE.Scene();scene.background=new THREE.Color(0x9eb9c8);scene.fog=new THREE.FogExp2(0x9eb9c8,.00155);
const camera=new THREE.PerspectiveCamera(86,innerWidth/innerHeight,.08,1100);
const renderer=new THREE.WebGLRenderer({antialias:true,powerPreference:'high-performance'});
renderer.setPixelRatio(Math.min(devicePixelRatio,2));renderer.setSize(innerWidth,innerHeight);renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;viewport.appendChild(renderer.domElement);
scene.add(new THREE.HemisphereLight(0xd9efff,0x3b4936,2.5));
const sun=new THREE.DirectionalLight(0xffe8c9,3.1);sun.position.set(-90,150,50);sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);scene.add(sun);
const terrainGeo=new THREE.PlaneGeometry(1200,1200,180,180);terrainGeo.rotateX(-Math.PI/2);
const pos=terrainGeo.attributes.position as THREE.BufferAttribute;const colors:number[]=[];
for(let i=0;i<pos.count;i++){const x=pos.getX(i),z=pos.getZ(i);const ridge=Math.sin(x*.009)*Math.cos(z*.008)*5+Math.sin((x+z)*.018)*1.8;const valley=Math.exp(-Math.pow(x/95,2))*Math.exp(-Math.pow((z+250)/430,2));const y=ridge-valley*4;pos.setY(i,y);const shade=THREE.MathUtils.clamp(.78+y*.018+Math.sin(x*.04+z*.02)*.035,.55,1.05);colors.push(.22*shade,.34*shade,.19*shade);}
terrainGeo.computeVertexNormals();
// Procedural high-resolution ground material: layered grass, soil, stone and worn vehicle tracks.
const groundCanvas=document.createElement('canvas');groundCanvas.width=1024;groundCanvas.height=1024;
const gx=groundCanvas.getContext('2d')!;const pixels=gx.createImageData(1024,1024);
let texSeed=77231;const texRand=()=>{texSeed=(texSeed*1664525+1013904223)>>>0;return texSeed/4294967296;};
for(let y=0;y<1024;y++)for(let x=0;x<1024;x++){const n=(texRand()-.5)*34,patch=Math.sin(x*.027)*Math.cos(y*.021)*13,rock=texRand()>.986?-22:0,idx=(y*1024+x)*4;pixels.data[idx]=Math.max(0,65+n+patch+rock);pixels.data[idx+1]=Math.max(0,83+n+patch+rock);pixels.data[idx+2]=Math.max(0,48+n*.65+patch*.5+rock);pixels.data[idx+3]=255;}
gx.putImageData(pixels,0,0);
gx.globalAlpha=.23;for(let i=0;i<85;i++){gx.fillStyle=i%3?'#b1a17a':'#26352b';gx.beginPath();gx.ellipse(texRand()*1024,texRand()*1024,18+texRand()*85,8+texRand()*42,texRand()*3.14,0,Math.PI*2);gx.fill();}
const groundTexture=new THREE.CanvasTexture(groundCanvas);groundTexture.wrapS=groundTexture.wrapT=THREE.RepeatWrapping;groundTexture.repeat.set(5,5);groundTexture.colorSpace=THREE.SRGBColorSpace;groundTexture.anisotropy=Math.min(8,renderer.capabilities.getMaxAnisotropy());
const ground=new THREE.Mesh(terrainGeo,new THREE.MeshStandardMaterial({map:groundTexture,roughness:1,vertexColors:false}));ground.position.y=-1;ground.receiveShadow=true;scene.add(ground);
const sunDisc=new THREE.Mesh(new THREE.SphereGeometry(18,24,16),new THREE.MeshBasicMaterial({color:0xffe2b0}));sunDisc.position.set(-220,170,-520);scene.add(sunDisc);

const staticBoxes:CANNON.Body[]=[];
function addBox(w:number,h:number,d:number,color:number,x:number,y:number,z:number,collide=true){const mesh=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),new THREE.MeshStandardMaterial({color,roughness:.88}));mesh.position.set(x,y,z);mesh.castShadow=true;mesh.receiveShadow=true;scene.add(mesh);if(collide){const b=new CANNON.Body({mass:0,shape:new CANNON.Box(new CANNON.Vec3(w/2,h/2,d/2))});b.position.set(x,y,z);staticBoxes.push(b);}return mesh;}
let seed=4182;function rand(){seed=(seed*1664525+1013904223)>>>0;return seed/4294967296;}
for(let i=0;i<48;i++){const x=(rand()-.5)*820,z=-80-rand()*720;if(Math.abs(x)<105)continue;const h=35+rand()*95,r=35+rand()*65;const hill=new THREE.Mesh(new THREE.SphereGeometry(1,20,14),new THREE.MeshStandardMaterial({color:i%2?0x607c68:0x718b75,roughness:1}));hill.scale.set(r,h,r*1.25);hill.position.set(x,h*.48-1,z);scene.add(hill);}
// Dense, varied forest made from instanced geometry to keep mobile draw calls low.
const trunkGeo=new THREE.CylinderGeometry(.18,.32,3.8,7),crownGeo=new THREE.ConeGeometry(2.9,8.5,9);
const trunkMat=new THREE.MeshStandardMaterial({color:0x49392b,roughness:1}),crownMat=new THREE.MeshStandardMaterial({color:0x294b36,roughness:1});
const treeTrunks=new THREE.InstancedMesh(trunkGeo,trunkMat,310),treeCrowns=new THREE.InstancedMesh(crownGeo,crownMat,310);
const dummy=new THREE.Object3D();
for(let i=0;i<310;i++){let x=(rand()-.5)*470,z=(rand()-.5)*540;if(Math.abs(x)<34&&z<30&&z>-490)x+=x<0?-42:42;const scale=.72+rand()*.95;dummy.position.set(x,1.1*scale,z);dummy.rotation.set(0,rand()*Math.PI,0);dummy.scale.set(scale,scale,scale);dummy.updateMatrix();treeTrunks.setMatrixAt(i,dummy.matrix);dummy.position.y=6.1*scale;dummy.scale.set(scale,scale,scale);dummy.updateMatrix();treeCrowns.setMatrixAt(i,dummy.matrix);}
treeTrunks.castShadow=true;treeCrowns.castShadow=true;scene.add(treeTrunks,treeCrowns);
// Scattered boulders and scrub break up the repeated forest silhouette.
const rockGeo=new THREE.DodecahedronGeometry(1,1),rockMat=new THREE.MeshStandardMaterial({color:0x5b6258,roughness:1});
const rocks=new THREE.InstancedMesh(rockGeo,rockMat,125);
for(let i=0;i<125;i++){dummy.position.set((rand()-.5)*520,.4,(rand()-.5)*620);const s=.7+rand()*3.2;dummy.scale.set(s,s*.55,s*1.2);dummy.rotation.set(rand(),rand()*6,rand());dummy.updateMatrix();rocks.setMatrixAt(i,dummy.matrix);}rocks.castShadow=true;scene.add(rocks);
addBox(24,8,17,0x747b7c,-42,3,-22);addBox(24,8,17,0x747b7c,42,3,-22);
const world=new CANNON.World({gravity:new CANNON.Vec3(0,-9.82,0)});world.broadphase=new CANNON.SAPBroadphase(world);world.allowSleep=false;
for(const b of staticBoxes)world.addBody(b);
const floor=new CANNON.Body({mass:0,shape:new CANNON.Plane()});floor.quaternion.setFromEuler(-Math.PI/2,0,0);floor.position.y=-1;world.addBody(floor);
const drone=new THREE.Group();scene.add(drone);
const carbon=new THREE.MeshStandardMaterial({color:0x171e22,metalness:.62,roughness:.34}),orange=new THREE.MeshStandardMaterial({color:0xff702b,metalness:.3,roughness:.4});
const fuselage=new THREE.Mesh(new THREE.BoxGeometry(1.25,.34,1.7),carbon);fuselage.castShadow=true;drone.add(fuselage);
const nose=new THREE.Mesh(new THREE.ConeGeometry(.42,.72,6),orange);nose.rotation.x=Math.PI/2;nose.position.z=-1.05;drone.add(nose);
const cameraPod=new THREE.Mesh(new THREE.SphereGeometry(.24,16,12),new THREE.MeshStandardMaterial({color:0x111820,metalness:.75,roughness:.18}));cameraPod.position.set(0,-.02,-.78);drone.add(cameraPod);
const lens=new THREE.Mesh(new THREE.SphereGeometry(.105,16,12),new THREE.MeshPhysicalMaterial({color:0x1c9cba,metalness:.35,roughness:.08,clearcoat:1}));lens.position.set(0,-.02,-.985);drone.add(lens);
const ledMat=new THREE.MeshBasicMaterial({color:0xff4d32});for(const x of [-1.42,1.42]){const led=new THREE.Mesh(new THREE.SphereGeometry(.13,10,8),ledMat);led.position.set(x,.12,1.12);drone.add(led);}
const props:THREE.Group[]=[];const rotorLocal=[new CANNON.Vec3(-1.42,0,-1.12),new CANNON.Vec3(1.42,0,-1.12),new CANNON.Vec3(-1.42,0,1.12),new CANNON.Vec3(1.42,0,1.12)];
for(let i=0;i<4;i++){const p=rotorLocal[i];const arm=new THREE.Mesh(new THREE.BoxGeometry(.14,.13,2.15),carbon);arm.position.set(p.x*.48,0,p.z*.48);arm.rotation.y=Math.atan2(p.x,p.z);drone.add(arm);const g=new THREE.Group();g.position.set(p.x,0,p.z);const hub=new THREE.Mesh(new THREE.CylinderGeometry(.2,.2,.18,12),orange);g.add(hub);const blade=new THREE.Mesh(new THREE.BoxGeometry(2.25,.035,.14),carbon);blade.position.y=.13;g.add(blade);drone.add(g);props.push(g);}
const physics=new CANNON.Body({mass:1.15,linearDamping:.025,angularDamping:.045,allowSleep:false});physics.addShape(new CANNON.Box(new CANNON.Vec3(.7,.2,.85)));physics.position.set(0,5,8);world.addBody(physics);
const maxThrust=7.2,motorTau=.075,motors=[0,0,0,0],spin=[1,-1,-1,1];let throttle=.58,battery=100,camMode=0,state:GameState='menu',elapsed=0,checkpoint=0,crashReason='IMPACT';
const gatePositions=Array.from({length:6},(_,i)=>new THREE.Vector3([0,18,-15,-22,12,0][i],5,[-62,-145,-230,-315,-400,-485][i]));
const gates:THREE.Group[]=[];
gatePositions.forEach((pos,i)=>{const g=new THREE.Group(),mat=new THREE.MeshStandardMaterial({color:0xff8b36,emissive:0x3b1000,metalness:.25,roughness:.5});const left=new THREE.Mesh(new THREE.BoxGeometry(.55,9,.55),mat);left.position.x=-4.5;const right=left.clone();right.position.x=4.5;const top=new THREE.Mesh(new THREE.BoxGeometry(9.5,.55,.55),mat);top.position.y=4.5;const bottom=top.clone();bottom.position.y=-4.5;g.add(left,right,top,bottom);g.position.copy(pos);scene.add(g);gates.push(g);});
gatePositions.forEach(pos=>{const bars=[{x:-4.5,y:0,w:.55,h:9,d:.55},{x:4.5,y:0,w:.55,h:9,d:.55},{x:0,y:4.5,w:9.5,h:.55,d:.55},{x:0,y:-4.5,w:9.5,h:.55,d:.55}];for(const bar of bars){const b=new CANNON.Body({mass:0,shape:new CANNON.Box(new CANNON.Vec3(bar.w/2,bar.h/2,bar.d/2))});b.position.set(pos.x+bar.x,pos.y+bar.y,pos.z);world.addBody(b);staticBoxes.push(b);}});
physics.addEventListener('collide',(event:{body:CANNON.Body})=>{if(state==='running'&&staticBoxes.includes(event.body)&&physics.velocity.length()>2.2)crash('GATE / STRUCTURE COLLISION');});
const keys=new Set<string>();addEventListener('keydown',e=>{keys.add(e.code);if(['Space','ArrowUp','ArrowDown'].includes(e.code))e.preventDefault();if(e.code==='KeyV')toggleCamera();if(e.code==='Escape')togglePause();});addEventListener('keyup',e=>keys.delete(e.code));addEventListener('blur',()=>keys.clear());
const leftStick={x:0,y:0},rightStick={x:0,y:0};
function bindStick(id:string,out:{x:number,y:number}){const stick=el(id),nub=stick.querySelector<HTMLElement>('.nub')!;let active=false;const move=(e:PointerEvent)=>{const r=stick.getBoundingClientRect(),lim=r.width*.34;out.x=THREE.MathUtils.clamp((e.clientX-r.left-r.width/2)/lim,-1,1);out.y=THREE.MathUtils.clamp((e.clientY-r.top-r.height/2)/lim,-1,1);nub.style.transform=`translate(${out.x*lim}px,${out.y*lim}px)`;};stick.addEventListener('pointerdown',e=>{active=true;stick.setPointerCapture(e.pointerId);move(e);});stick.addEventListener('pointermove',e=>{if(active)move(e);});const end=()=>{active=false;out.x=out.y=0;nub.style.transform='translate(0,0)';};stick.addEventListener('pointerup',end);stick.addEventListener('pointercancel',end);}
bindStick('leftStick',leftStick);bindStick('rightStick',rightStick);
function showOverlay(title:string,copy:string,button:string){const overlay=el('overlay');overlay.classList.remove('hidden');overlay.querySelector('.panel')!.innerHTML=`<div class="eyebrow">WARZONE FPV / FLIGHT OPERATIONS</div><h1>${title}</h1><p class="intro">${copy}</p><div class="brief"><div><small>CHECKPOINTS</small><b>${checkpoint} / 6</b></div><div><small>TIME</small><b>${formatTime(elapsed)}</b></div><div><small>BATTERY</small><b>${battery.toFixed(0)}%</b></div></div><button class="primary" id="overlayAction">${button} <span>→</span></button><small class="hint">WASD / Q E / SHIFT CTRL · SPACE SELF-LEVEL · V CAMERA</small>`;el('overlayAction').addEventListener('click',()=>{if(state==='menu'||state==='crashed'||state==='won')resetGame();else if(state==='paused')resumeGame();});}
function formatTime(t:number){const m=Math.floor(t/60).toString().padStart(2,'0'),s=(t%60).toFixed(1).padStart(4,'0');return m+':'+s;}
function toast(message:string){el('toast').textContent=message;el('toast').classList.add('show');}
function resetGame(){objectives.forEach((o,i)=>{o.owner=i===1?'HOSTILE':'NEUTRAL';o.progress=0;});squads.forEach((u,i)=>{const p=u.team==='friendly'?new THREE.Vector3(-12+(i%3)*7,0,20+(i%3)*5):new THREE.Vector3(20+(i%4)*8,0,-500+(i%4)*8);u.pos.copy(p);u.target.copy(p);u.mesh.position.copy(p);u.order='defend';});selectedSquad=null;refreshCommandUI();setView('pilot');physics.position.set(0,5,8);physics.velocity.set(0,0,0);physics.angularVelocity.set(0,0,0);physics.quaternion.set(0,0,0,1);physics.force.set(0,0,0);physics.torque.set(0,0,0);motors.fill(0);throttle=.58;battery=100;elapsed=0;checkpoint=0;state='running';gates.forEach((g,i)=>g.children.forEach(c=>{(c as THREE.Mesh).material=(i===0?orange:new THREE.MeshStandardMaterial({color:0xe5eceb,metalness:.25,roughness:.5}));}));el('overlay').classList.add('hidden');toast('MISSION STARTED · GATE 01');}
function toggleCamera(){camMode=1-camMode;el('cameraBtn').textContent=camMode?'FPV CAM':'CHASE CAM';}
function togglePause(){if(state==='running'){state='paused';showOverlay('MISSION PAUSED','Your flight is on hold. Resume when ready.','RESUME FLIGHT');}else if(state==='paused')resumeGame();}
function resumeGame(){state='running';el('overlay').classList.add('hidden');}
el('startBtn').addEventListener('click',resetGame);el('cameraBtn').addEventListener('click',toggleCamera);el('pauseBtn').addEventListener('click',togglePause);
el('reset')?.addEventListener('click',resetGame);

type ViewMode='pilot'|'command';
type Order='advance'|'defend'|'patrol'|'capture';
let viewMode:ViewMode='pilot';
type Squad={name:string;team:'friendly'|'hostile';mesh:THREE.Group;pos:THREE.Vector3;target:THREE.Vector3;order:Order;speed:number;selected:boolean;phase:number};
const squads:Squad[]=[];
const objectiveDefs=[{name:'OUTPOST',x:-48,z:-110},{name:'DEPOT',x:55,z:-275},{name:'RIDGE',x:-35,z:-425}];
const objectives=objectiveDefs.map((o,i)=>({ ...o,owner:i===1?'HOSTILE':'NEUTRAL' as string,progress:0,mesh:new THREE.Group()}));
function makeUnit(team:'friendly'|'hostile',index:number){
 const group=new THREE.Group();
 const body=new THREE.Mesh(new THREE.BoxGeometry(2.1,.75,2.8),new THREE.MeshStandardMaterial({color:team==='friendly'?0x43b8ff:0xe64d43,metalness:.35,roughness:.6}));
 body.position.y=.8;group.add(body);
 const top=new THREE.Mesh(new THREE.BoxGeometry(1.2,.28,1.4),new THREE.MeshStandardMaterial({color:team==='friendly'?0xb8eaff:0xffb0a8}));
 top.position.y=1.3;group.add(top);
 const marker=new THREE.Mesh(new THREE.CylinderGeometry(.3,.3,.2,8),new THREE.MeshBasicMaterial({color:team==='friendly'?0x42baff:0xff5549}));
 marker.position.y=1.8;group.add(marker);
 const start=team==='friendly'?new THREE.Vector3(-12+index*7,0,20+index*5):new THREE.Vector3(20+index*8,0,-500+index*8);
 group.position.copy(start);scene.add(group);
 squads.push({name:(team==='friendly'?'ALPHA ':'HOSTILE ')+(index+1),team,mesh:group,pos:start.clone(),target:start.clone(),order:'defend',speed:team==='friendly'?10:7,selected:false,phase:index});
}
for(let i=0;i<3;i++)makeUnit('friendly',i);
for(let i=0;i<4;i++)makeUnit('hostile',i);
objectives.forEach((o,i)=>{const ring=new THREE.Mesh(new THREE.TorusGeometry(12,.55,8,48),new THREE.MeshBasicMaterial({color:o.owner==='HOSTILE'?0xff5549:0xd7dfe2}));ring.rotation.x=Math.PI/2;ring.position.set(o.x,.2,o.z);o.mesh.add(ring);const pole=new THREE.Mesh(new THREE.CylinderGeometry(.22,.22,8,8),new THREE.MeshStandardMaterial({color:0x66757c}));pole.position.set(o.x,4,o.z);o.mesh.add(pole);scene.add(o.mesh);});
let selectedSquad:Squad|null=null;
function refreshCommandUI(){
 const list=el('unitList');list.innerHTML='';
 squads.filter(u=>u.team==='friendly').forEach(u=>{const b=document.createElement('button');b.className='unit-row'+(u===selectedSquad?' selected':'');b.textContent=u.name+' · '+u.order.toUpperCase();b.addEventListener('click',()=>{selectedSquad=u;squads.forEach(x=>x.selected=x===u);refreshCommandUI();});list.appendChild(b);});
 objectives.forEach((o,i)=>{el('obj'+String.fromCharCode(65+i)).textContent=String.fromCharCode(65+i)+' · '+o.name+' — '+o.owner;});
 const held=objectives.filter(o=>o.owner==='FRIENDLY').length;el('battleStatus').textContent=held+'/3 OBJECTIVES SECURED';
}
function setView(mode:ViewMode){
 viewMode=mode;const modeButton=document.getElementById('modeBtn');if(modeButton)modeButton.textContent=mode==='pilot'?'COMMAND MAP':'RETURN TO PILOT';
 el('commandPanel').classList.toggle('visible',mode==='command');
 el('modeHint').textContent=mode==='command'?'COMMAND VIEW · ISSUE ORDERS':'PILOT VIEW · FPV FLIGHT CONTROL';
 if(mode==='command'){camMode=1;el('cameraBtn').textContent='CHASE CAM';}
}
el('modeBtn')?.addEventListener('click',()=>setView(viewMode==='pilot'?'command':'pilot'));
document.querySelectorAll<HTMLButtonElement>('[data-order]').forEach(b=>b.addEventListener('click',()=>{
 if(!selectedSquad){toast('SELECT A FRIENDLY UNIT FIRST');return;}
 const order=b.dataset.order as Order;selectedSquad.order=order;
 if(order==='capture'){
  const target=objectives.filter(o=>o.owner!=='FRIENDLY').sort((a,b)=>selectedSquad!.pos.distanceTo(new THREE.Vector3(a.x,0,a.z))-selectedSquad!.pos.distanceTo(new THREE.Vector3(b.x,0,b.z)))[0];
  if(target)selectedSquad.target.set(target.x,0,target.z);
 }else if(order==='advance')selectedSquad.target.set(0,0,-500);
 else if(order==='defend')selectedSquad.target.copy(selectedSquad.pos);
 else selectedSquad.target.set(selectedSquad.pos.x+35,0,selectedSquad.pos.z-35);
 refreshCommandUI();toast(selectedSquad.name+' · '+order.toUpperCase()+' ORDER');
}));
refreshCommandUI();

function updateBattle(dt:number){if(state!=='running')return;for(const u of squads){
 if(u.team==='hostile'){
  const target=objectives.filter(o=>o.owner!=='HOSTILE').sort((a,b)=>u.pos.distanceTo(new THREE.Vector3(a.x,0,a.z))-u.pos.distanceTo(new THREE.Vector3(b.x,0,b.z)))[0];
  if(target)u.target.set(target.x,0,target.z);
 }
 if(u.order==='patrol'&&u.pos.distanceTo(u.target)<5)u.target.set(u.pos.x+(u.phase%2?28:-28),0,u.pos.z-35);
 const delta=u.target.clone().sub(u.pos);delta.y=0;
 if(delta.length()>1.5){delta.normalize();u.pos.addScaledVector(delta,u.speed*dt);u.mesh.rotation.y=Math.atan2(delta.x,delta.z);}
 u.mesh.position.set(u.pos.x,0,u.pos.z);
}
objectives.forEach(o=>{
 const nearFriendly=squads.some(u=>u.team==='friendly'&&u.pos.distanceTo(new THREE.Vector3(o.x,0,o.z))<15);
 const nearHostile=squads.some(u=>u.team==='hostile'&&u.pos.distanceTo(new THREE.Vector3(o.x,0,o.z))<15);
 if(nearFriendly&&!nearHostile){o.progress=Math.min(100,o.progress+dt*8);if(o.progress>=100)o.owner='FRIENDLY';}
 if(nearHostile&&!nearFriendly){o.progress=Math.max(-100,o.progress-dt*8);if(o.progress<=-100)o.owner='HOSTILE';} else if(nearFriendly&&!nearHostile&&o.owner==='HOSTILE'){o.progress=Math.max(-100,Math.min(100,o.progress+dt*8));if(o.progress>=0)o.owner='NEUTRAL';}
 const color=o.owner==='FRIENDLY'?0x42baff:o.owner==='HOSTILE'?0xff5549:0xd7dfe2;
 (o.mesh.children[0] as THREE.Mesh).material=new THREE.MeshBasicMaterial({color});
});


if(Math.floor(performance.now()/1000)!==Math.floor((performance.now()-dt*1000)/1000)){refreshCommandUI();const friendly=objectives.filter(o=>o.owner==='FRIENDLY').length;const hostile=objectives.filter(o=>o.owner==='HOSTILE').length;if(friendly===3&&state==='running'){state='won';showOverlay('SECTOR SECURED','Your squads control all three objectives.','PLAY AGAIN');}else if(hostile===3&&state==='running'){state='crashed';showOverlay('SECTOR LOST','Hostile forces secured every objective.','REDEPLOY');}}
}
let last=performance.now();
function animate(now:number){requestAnimationFrame(animate);const dt=Math.min((now-last)/1000,.04);last=now;updateBattle(dt);
if(state==='running'){elapsed+=dt;if(viewMode==='pilot'){
const pitch=THREE.MathUtils.clamp((keys.has('KeyW')?1:0)-(keys.has('KeyS')?1:0)-rightStick.y,-1,1);
const roll=THREE.MathUtils.clamp((keys.has('KeyD')?1:0)-(keys.has('KeyA')?1:0)+rightStick.x,-1,1);
const yaw=THREE.MathUtils.clamp((keys.has('KeyE')?1:0)-(keys.has('KeyQ')?1:0)+leftStick.x,-1,1);
const up=(keys.has('ShiftLeft')||keys.has('ShiftRight')?1:0)-(keys.has('ControlLeft')||keys.has('ControlRight')?1:0)-leftStick.y;
throttle=THREE.MathUtils.clamp(throttle+up*dt*.8,.2,.9);
// Stable arcade handling: automatic lift, smooth banking, predictable forward motion.
const euler=new CANNON.Vec3();physics.quaternion.toEuler(euler);
const yawRate=yaw*1.25;
euler.y+=yawRate*dt;
euler.x+=(pitch*.22-euler.x)*Math.min(1,dt*3.5);
euler.z+=(-roll*.28-euler.z)*Math.min(1,dt*3.5);
physics.quaternion.setFromEuler(euler.x,euler.y,euler.z,'YXZ');
const forward=physics.quaternion.vmult(new CANNON.Vec3(0,0,-1));
const speed=8+throttle*16;
physics.velocity.set(forward.x*speed,THREE.MathUtils.clamp((throttle-.52)*9,-3.5,3.5),forward.z*speed);
physics.position.x+=physics.velocity.x*dt;
physics.position.y=THREE.MathUtils.clamp(physics.position.y+physics.velocity.y*dt,2.5,90);
physics.position.z+=physics.velocity.z*dt;
battery=Math.max(0,battery-dt*.01);
if(Math.abs(physics.position.x)>540||Math.abs(physics.position.z)>560)crash('FLIGHT AREA EXIT');
if(checkpoint<gatePositions.length){const gp=gatePositions[checkpoint];const p=new THREE.Vector3(physics.position.x,physics.position.y,physics.position.z);if(p.distanceTo(gp)<11){checkpoint++;gates[checkpoint-1].children.forEach(c=>{(c as THREE.Mesh).material=new THREE.MeshStandardMaterial({color:0x5bdf9a,emissive:0x123d25});});toast(checkpoint===6?'COURSE COMPLETE':'CHECKPOINT '+checkpoint+' CLEARED');if(checkpoint===6){state='won';showOverlay('COURSE COMPLETE','All six gates cleared. Your flight is logged.','FLY AGAIN');}}}

}
}


drone.position.set(physics.position.x,physics.position.y,physics.position.z);drone.quaternion.set(physics.quaternion.x,physics.quaternion.y,physics.quaternion.z,physics.quaternion.w);
props.forEach((p,i)=>p.rotation.y+=dt*(i%2?-90:90));
if(viewMode==='command'){camera.position.set(0,260,-245);camera.lookAt(0,0,-245);}else {if(camMode===0){const offset=new THREE.Vector3(0,.1,-.24).applyQuaternion(drone.quaternion);camera.position.copy(drone.position).add(offset);camera.quaternion.copy(drone.quaternion);}else{const offset=new THREE.Vector3(0,4.8,10).applyQuaternion(drone.quaternion);camera.position.copy(drone.position).add(offset);camera.lookAt(drone.position);}}
el('alt').textContent=Math.max(0,physics.position.y).toFixed(0).padStart(3,'0');el('speed').textContent=(physics.velocity.length()*3.6).toFixed(0).padStart(3,'0');el('battery').textContent=battery.toFixed(0);el('progress').textContent=checkpoint+' / 6 CHECKPOINTS';el('power').style.width=(throttle*100)+'%';el('clock').textContent=formatTime(elapsed);el('gateLabel').textContent=checkpoint<6?'NEXT GATE '+String(checkpoint+1).padStart(2,'0'):'COURSE COMPLETE';el('flightMode').textContent=viewMode==='command'?'COMMAND':keys.has('Space')?'SELF-LEVEL':'ACRO';
renderer.render(scene,camera);}
function crash(reason:string){if(state!=='running')return;crashReason=reason;state='crashed';showOverlay('FLIGHT TERMINATED',reason+' · Your aircraft is down.','RESTART MISSION');}
requestAnimationFrame(animate);
addEventListener('resize',()=>{camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight);renderer.setPixelRatio(Math.min(devicePixelRatio,1.5));});
