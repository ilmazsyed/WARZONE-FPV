// Renders the casino's square tile art. Driven by render.mjs.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

const S = 1024;
const R = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true });
R.setSize(S, S);
R.toneMapping = THREE.NeutralToneMapping;
R.toneMappingExposure = 0.95;
R.shadowMap.enabled = true;
R.shadowMap.type = THREE.PCFSoftShadowMap;
document.body.append(R.domElement);
const env = new THREE.PMREMGenerator(R).fromScene(new RoomEnvironment(), 0.03).texture;
const V = (x, y, z) => new THREE.Vector3(x, y, z);
const mat = (color, o = {}) => new THREE.MeshPhysicalMaterial({ color, roughness: 0.32, metalness: 0, clearcoat: 0.7, clearcoatRoughness: 0.18, ...o });
const GOLD = () => mat('#f2a92b', { metalness: 1, roughness: 0.24, clearcoat: 0.3, envMapIntensity: 1.6 });
const SILVER = () => mat('#dfe3ee', { metalness: 1, roughness: 0.22, clearcoat: 0.3, envMapIntensity: 1.5 });
const mesh = (g, m, p = [0, 0, 0], r = [0, 0, 0]) => {
  const o = new THREE.Mesh(g, m);
  o.position.set(...p);
  o.rotation.set(...r);
  o.castShadow = o.receiveShadow = true;
  return o;
};
const group = (...k) => { const g = new THREE.Group(); k.forEach((x) => g.add(x)); return g; };
const place = (g, p, r = [0, 0, 0], s = 1) => { g.position.set(...p); g.rotation.set(...r); g.scale.setScalar(s); return g; };
const tex = (w, h, f) => {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  f(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 16;
  return t;
};
const F = (px) => `800 ${px}px Manrope, sans-serif`;
const rr = (g, x, y, w, h, r) => { g.beginPath(); g.roundRect(x, y, w, h, r); };
let LOGO;

function card(rank, suit) {
  const red = '♥♦'.includes(suit);
  const W = 2, H = 2.8;
  const shape = new THREE.Shape();
  const r = 0.17, x = -W / 2, y = -H / 2;
  shape.moveTo(x + r, y); shape.lineTo(x + W - r, y); shape.quadraticCurveTo(x + W, y, x + W, y + r); shape.lineTo(x + W, y + H - r); shape.quadraticCurveTo(x + W, y + H, x + W - r, y + H); shape.lineTo(x + r, y + H); shape.quadraticCurveTo(x, y + H, x, y + H - r); shape.lineTo(x, y + r); shape.quadraticCurveTo(x, y, x + r, y);
  const g = new THREE.ExtrudeGeometry(shape, { depth: 0.035, bevelEnabled: false, curveSegments: 12 });
  const uv = g.attributes.uv, pos = g.attributes.position;
  for (let i = 0; i < uv.count; i++) uv.setXY(i, (pos.getX(i) + W / 2) / W, (pos.getY(i) + H / 2) / H);
  const t = tex(720, 1008, (c, w, h) => {
    const l = c.createLinearGradient(0, 0, w, h);
    l.addColorStop(0, '#fff'); l.addColorStop(1, '#ece7f5');
    c.fillStyle = l; c.fillRect(0, 0, w, h);
    c.fillStyle = red ? '#d3122b' : '#15111d';
    c.textAlign = 'center';
    c.font = F(rank.length > 1 ? 190 : 230); c.fillText(rank, 125, 225);
    c.font = '190px "DejaVu Sans", serif'; c.fillText(suit, 125, 400);
    c.font = '560px "DejaVu Sans", serif'; c.fillText(suit, w * 0.6, h * 0.9);
  });
  return mesh(g, [mat('#ffffff', { map: t, roughness: 0.4, clearcoat: 0.35, envMapIntensity: 0.55 }), mat('#e9e4f2')]);
}
function chip(color, n = 1) {
  const g = new THREE.Group();
  for (let i = 0; i < n; i++) {
    const c = new THREE.Group();
    c.add(mesh(new THREE.CylinderGeometry(1, 1, 0.26, 72), mat(color)));
    for (let k = 0; k < 8; k++) {
      const a = (k * Math.PI) / 4;
      c.add(mesh(new RoundedBoxGeometry(0.3, 0.275, 0.17, 3, 0.03), mat('#ffffff'), [Math.cos(a) * 0.87, 0, Math.sin(a) * 0.87], [0, -a, 0]));
    }
    if (i === n - 1) {
      c.add(mesh(new THREE.CylinderGeometry(0.66, 0.66, 0.285, 64), mat('#ffffff')));
      const t = tex(512, 512, (x) => { x.fillStyle = '#17091f'; x.fillRect(0, 0, 512, 512); x.drawImage(LOGO, 116, 116, 280, 280); });
      c.add(mesh(new THREE.CylinderGeometry(0.58, 0.58, 0.3, 64), [mat('#17091f'), mat('#fff', { map: t }), mat('#17091f')], [0, 0, 0], [0, Math.PI / 2, 0]));
    }
    c.position.set((i % 3 - 1) * 0.03, i * 0.275, (i % 2) * 0.03);
    c.rotation.y = i * 0.6;
    g.add(c);
  }
  return g;
}
/** White artwork on grey becomes dark ink on white, to multiply with the metal colour. */
function engrave(img, ink) {
  return tex(1024, 1024, (c) => {
    c.drawImage(img, 0, 0);
    const d = c.getImageData(0, 0, 1024, 1024), [r, g, b] = [1, 3, 5].map((i) => parseInt(ink.slice(i, i + 2), 16));
    for (let i = 0; i < d.data.length; i += 4) { const k = Math.max(0, (d.data[i] - 128) / 127); d.data[i] = 255 + (r - 255) * k; d.data[i + 1] = 255 + (g - 255) * k; d.data[i + 2] = 255 + (b - 255) * k; }
    c.putImageData(d, 0, 0);
  });
}
function coin(face, back) {
  const g = new THREE.Group();
  const t = tex(1024, 1024, (c) => {
    c.fillStyle = '#808080'; c.fillRect(0, 0, 1024, 1024);
    c.fillStyle = '#fff'; c.strokeStyle = '#fff'; c.lineWidth = 26;
    c.beginPath(); c.arc(512, 512, 400, 0, 7); c.stroke();
    if (face === 'X') {
      c.save(); c.translate(292, 292); c.scale(2.2, 2.2); c.fill(new Path2D('M8.3 11.2Q0.0 0.0 13.9 0.0L58.5 0.0Q62.0 0.0 64.1 2.8L132.9 95.8Q136.0 100.0 132.9 104.2L64.1 197.2Q62.0 200.0 58.5 200.0L13.9 200.0Q0.0 200.0 8.3 188.8L70.9 104.2Q74.0 100.0 70.9 95.8ZM136.2 2.4Q138.0 0.0 141.0 0.0L188.1 0.0Q200.0 0.0 192.9 9.6L145.3 73.9Q140.5 80.4 135.7 73.9L112.1 42.1Q109.5 38.5 112.1 34.9ZM112.1 165.1Q109.5 161.5 112.1 157.9L135.7 126.1Q140.5 119.6 145.3 126.1L192.9 190.4Q200.0 200.0 188.1 200.0L141.0 200.0Q138.0 200.0 136.2 197.6Z')); c.restore();
    } else {
      c.beginPath(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + (i * Math.PI) / 5, r = i % 2 ? 125 : 300; c.lineTo(512 + r * Math.cos(a), 530 + r * Math.sin(a)); } c.fill();
    }
  });
  t.colorSpace = THREE.NoColorSpace;
  const M = back ? SILVER : GOLD;
  const f = M(); f.bumpMap = t; f.bumpScale = 30; f.roughness = 0.34;
  f.map = engrave(t.image, back ? '#5d6580' : '#a85308');
  g.add(mesh(new THREE.CylinderGeometry(1.5, 1.5, 0.24, 120), [M(), f, f], [0, 0, 0], [0, Math.PI / 2, 0]));
  g.add(mesh(new THREE.TorusGeometry(1.5, 0.12, 20, 120), M(), [0, 0.06, 0], [Math.PI / 2, 0, 0]));
  g.add(mesh(new THREE.TorusGeometry(1.5, 0.12, 20, 120), M(), [0, -0.06, 0], [Math.PI / 2, 0, 0]));
  return g;
}
function die(color) {
  const g = group(mesh(new RoundedBoxGeometry(2, 2, 2, 10, 0.3), mat(color, { roughness: 0.16, clearcoat: 1 })));
  const P = { 1: [[0, 0]], 2: [[-1, -1], [1, 1]], 3: [[-1, -1], [0, 0], [1, 1]], 4: [[-1, -1], [1, 1], [-1, 1], [1, -1]], 5: [[-1, -1], [1, 1], [-1, 1], [1, -1], [0, 0]], 6: [[-1, -1], [1, 1], [-1, 1], [1, -1], [-1, 0], [1, 0]] };
  const faces = [[5, [0, 0, 1], [0, 0, 0]], [2, [0, 0, -1], [0, Math.PI, 0]], [6, [1, 0, 0], [0, Math.PI / 2, 0]], [1, [-1, 0, 0], [0, -Math.PI / 2, 0]], [3, [0, 1, 0], [-Math.PI / 2, 0, 0]], [4, [0, -1, 0], [Math.PI / 2, 0, 0]]];
  for (const [n, d, r] of faces) {
    const f = place(new THREE.Group(), d.map((v) => v * 0.985), r);
    for (const [x, y] of P[n]) { const s = mesh(new THREE.SphereGeometry(0.2, 32, 24), mat('#ffffff'), [x * 0.5, y * 0.5, 0]); s.scale.z = 0.16; f.add(s); }
    g.add(f);
  }
  return g;
}
function gem(color) {
  const m = mat(color, { roughness: 0.05, metalness: 0.15, clearcoat: 1, flatShading: true, envMapIntensity: 2.1, emissive: color, emissiveIntensity: 0.22 });
  return group(mesh(new THREE.CylinderGeometry(0.72, 1.25, 0.5, 8), m, [0, 0.25, 0]), mesh(new THREE.ConeGeometry(1.25, 1.4, 8), m, [0, -0.7, 0], [Math.PI, 0, 0]));
}
function mine() {
  const m = mat('#3b4157', { metalness: 0.75, roughness: 0.36 });
  const g = group(mesh(new THREE.SphereGeometry(1.25, 64, 48), m), mesh(new THREE.TorusGeometry(1.26, 0.07, 16, 90), mat('#6a7290', { metalness: 0.8 }), [0, 0, 0], [Math.PI / 2, 0, 0]));
  const dirs = [];
  for (const y of [-0.62, 0.62]) for (let k = 0; k < 5; k++) { const a = (k * Math.PI * 2) / 5 + (y > 0 ? 0.35 : 0.98), q = Math.sqrt(1 - y * y); dirs.push(V(Math.cos(a) * q, y, Math.sin(a) * q)); }
  dirs.push(V(0, 1, 0), V(0, -1, 0));
  for (const d of dirs) {
    const s = group(mesh(new THREE.CylinderGeometry(0.17, 0.23, 0.38, 24), m, [0, 1.34, 0]), mesh(new THREE.SphereGeometry(0.17, 24, 18), mat('#ff2f45', { emissive: '#ff1030', emissiveIntensity: 0.9 }), [0, 1.55, 0]));
    s.quaternion.setFromUnitVectors(V(0, 1, 0), d);
    g.add(s);
  }
  return g;
}
function ball(n, color) {
  const t = tex(1024, 512, (c) => {
    c.fillStyle = color; c.fillRect(0, 0, 1024, 512);
    for (const x of [256, 768]) { c.fillStyle = '#fff'; c.beginPath(); c.arc(x, 256, 118, 0, 7); c.fill(); c.fillStyle = '#1b0f26'; c.font = F(n > 9 ? 136 : 160); c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(n, x, 266); }
  });
  return mesh(new THREE.SphereGeometry(1, 64, 48), mat('#ffffff', { map: t, roughness: 0.14, clearcoat: 1 }), [0, 0, 0], [0, 0, 0]);
}
function disc(n, colors, label, r0, r1, depth, size) {
  const t = tex(2048, 2048, (c) => {
    c.translate(1024, 1024);
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2 - Math.PI / 2, b = ((i + 1) / n) * Math.PI * 2 - Math.PI / 2;
      c.fillStyle = colors(i); c.beginPath(); c.moveTo(0, 0); c.arc(0, 0, 1024, a, b); c.fill();
      c.strokeStyle = '#f0b63f'; c.lineWidth = n > 20 ? 6 : 12; c.beginPath(); c.moveTo(0, 0); c.lineTo(Math.cos(a) * 1024, Math.sin(a) * 1024); c.stroke();
      c.save(); c.rotate((a + b) / 2 + Math.PI / 2); c.fillStyle = '#fff'; c.font = F(size); c.textAlign = 'center'; c.fillText(label(i), 0, -1024 + size * 1.45); c.restore();
    }
  });
  return mesh(new THREE.CylinderGeometry(r1, r1, depth, 128), [GOLD(), mat('#fff', { map: t, roughness: 0.28, clearcoat: 0.9 }), GOLD()]);
}
function jet() {
  const w = mat('#eef1f8', { roughness: 0.25 }), d = mat('#c9cfdf'), red = mat('#e11d2e');
  const flat = (pts, th, m) => { const s = new THREE.Shape(); pts.forEach(([x, y], i) => (i ? s.lineTo(x, y) : s.moveTo(x, y))); return mesh(new THREE.ExtrudeGeometry(s, { depth: th, bevelEnabled: true, bevelSize: 0.03, bevelThickness: 0.03, bevelSegments: 3 }), m); };
  const body = mesh(new THREE.LatheGeometry([[0, 2.5], [0.1, 2.15], [0.24, 1.5], [0.34, 0.6], [0.37, -0.4], [0.33, -1.6], [0.25, -1.9], [0, -1.9]].map(([x, y]) => new THREE.Vector2(x, y)), 48), w);
  const canopy = mesh(new THREE.SphereGeometry(0.26, 32, 24), mat('#1b2b55', { metalness: 0.6, roughness: 0.06 }), [0, 1.15, 0.24]); canopy.scale.set(0.8, 2.1, 0.9);
  const wing = flat([[0, 0.75], [1.75, -1.15], [1.75, -1.45], [0, -1.35]], 0.05, d);
  const wing2 = flat([[0, 0.75], [-1.75, -1.15], [-1.75, -1.45], [0, -1.35]], 0.05, d);
  const tip = flat([[1.42, -0.79], [1.75, -1.15], [1.75, -1.45], [1.42, -1.42]], 0.07, red), tip2 = flat([[-1.42, -0.79], [-1.75, -1.15], [-1.75, -1.45], [-1.42, -1.42]], 0.07, red);
  const fin = flat([[0, -0.75], [0.95, -1.75], [0.95, -2.05], [0, -1.75]], 0.05, red); fin.rotation.set(0, -Math.PI / 2, 0); fin.position.set(0.03, 0, 0.2);
  const nose = mesh(new THREE.ConeGeometry(0.12, 0.42, 32), red, [0, 2.42, 0]);
  const glow = (r, h, c, y) => { const m = new THREE.Mesh(new THREE.ConeGeometry(r, h, 32, 1, true), new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: 0.85, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false })); m.rotation.x = Math.PI; m.position.y = y; return m; };
  return group(body, canopy, wing, wing2, tip, tip2, fin, nose, glow(0.3, 2.6, '#ff5a1f', -3.1), glow(0.2, 1.7, '#ffd76a', -2.7), glow(0.1, 1, '#ffffff', -2.4));
}

const RED = new Set([1, 3, 5, 7, 9, 12, 14, 16, 18, 19, 21, 23, 25, 27, 30, 32, 34, 36]);
const ORDER = [0, 32, 15, 19, 4, 21, 2, 25, 17, 34, 6, 27, 13, 36, 11, 30, 8, 23, 10, 5, 24, 16, 33, 1, 20, 14, 31, 9, 22, 18, 29, 7, 28, 12, 35, 3, 26];
const WHITE = () => mat('#ffffff', { roughness: 0.1, clearcoat: 1 });
// [inner colour, outer colour, contents]
const ART = {
  roulette: ['#ff5a3c', '#6a0620', (s) => {
    const w = group(mesh(new THREE.CylinderGeometry(3.15, 2.7, 0.8, 128), mat('#5a260d', { roughness: 0.25 }), [0, -0.12, 0]), mesh(new THREE.TorusGeometry(3.08, 0.13, 24, 160), GOLD(), [0, 0.3, 0], [Math.PI / 2, 0, 0]));
    const d = disc(37, (i) => (ORDER[i] === 0 ? '#0f9d58' : RED.has(ORDER[i]) ? '#dc1f37' : '#15121f'), (i) => ORDER[i], 0, 2.72, 0.2, 112); d.position.y = 0.25; w.add(d);
    w.add(mesh(new THREE.TorusGeometry(2.72, 0.06, 16, 160), GOLD(), [0, 0.36, 0], [Math.PI / 2, 0, 0]), mesh(new THREE.TorusGeometry(2.12, 0.05, 16, 160), GOLD(), [0, 0.36, 0], [Math.PI / 2, 0, 0]));
    w.add(mesh(new THREE.CylinderGeometry(0.5, 1.9, 0.55, 96), mat('#8a3f12', { roughness: 0.22 }), [0, 0.5, 0]), mesh(new THREE.CylinderGeometry(0.2, 0.42, 0.7, 48), GOLD(), [0, 1, 0]), mesh(new THREE.SphereGeometry(0.3, 48, 32), GOLD(), [0, 1.45, 0]));
    for (let k = 0; k < 4; k++) { const a = (k * Math.PI) / 2 + 0.5; w.add(mesh(new THREE.CapsuleGeometry(0.075, 1.05, 8, 20), GOLD(), [Math.cos(a) * 0.62, 1, Math.sin(a) * 0.62], [0, -a, Math.PI / 2]), mesh(new THREE.SphereGeometry(0.17, 32, 24), GOLD(), [Math.cos(a) * 1.25, 1, Math.sin(a) * 1.25])); }
    w.add(mesh(new THREE.SphereGeometry(0.2, 40, 30), WHITE(), [1.05, 0.52, 2.15]));
    s.add(place(w, [0, -0.15, 0], [0.92, 0.3, -0.12], 1.02));
  }],
  baccarat: ['#33a7ff', '#0a1e6e', (s) => {
    s.add(place(card('K', '♠'), [-0.75, 0.35, -0.3], [0.05, 0.25, 0.26], 1.32), place(card('9', '♥'), [0.75, 0.2, 0.25], [0.02, -0.14, -0.14], 1.42));
    s.add(place(chip('#e11d2e', 1), [-1.55, -2.05, 1.9], [1.1, 0.2, 0.25], 0.95), place(chip('#f0a51f', 1), [1.95, -2.2, 1.7], [1.2, 0.4, -0.35], 0.8));
  }],
  crash: ['#ff7a3d', '#3b0a55', (s) => {
    const curve = new THREE.CatmullRomCurve3([V(-3.9, -3.1, -1.4), V(-2.1, -2.75, -1), V(-0.7, -1.8, -0.6), V(0.2, -0.6, -0.4)]);
    s.add(new THREE.Mesh(new THREE.TubeGeometry(curve, 90, 0.11, 16), new THREE.MeshBasicMaterial({ color: '#ffe08a', toneMapped: false })));
    s.add(place(jet(), [0.75, 0.6, 0.6], [-0.75, 0.5, -0.72], 1.28));
  }],
  mines: ['#2fd6d0', '#08305f', (s) => { s.add(place(mine(), [-0.55, 0.55, 0], [0.25, 0.3, 0.1], 1.33), place(gem('#35e4ff'), [1.6, -1.45, 1.7], [0.42, 0.3, -0.22], 0.98)); }],
  plinko: ['#b44dff', '#2a0a6e', (s) => {
    const g = new THREE.Group();
    for (let r = 0; r < 4; r++) for (let k = 0; k <= r + 1; k++) g.add(mesh(new THREE.SphereGeometry(0.27, 32, 24), WHITE(), [(k - (r + 1) / 2) * 1.3, 2.1 - r * 1.1, 0]));
    ['#ffc83d', '#ff7a2e', '#ff2f45', '#ff7a2e', '#ffc83d'].forEach((c, i) => g.add(mesh(new RoundedBoxGeometry(1.14, 0.8, 1, 6, 0.18), mat(c, { roughness: 0.2 }), [(i - 2) * 1.3, -2.35, 0])));
    g.add(mesh(new THREE.SphereGeometry(0.72, 64, 48), mat('#ff2f45', { roughness: 0.1, clearcoat: 1 }), [0.62, 0.62, 0.75]));
    s.add(place(g, [0, 0.1, 0], [-0.16, -0.3, 0.05], 1.1));
  }],
  dice: ['#ff4d6d', '#5b0730', (s) => { s.add(place(die('#e3132c'), [-0.95, 0.75, 0], [0.55, 0.62, 0.22], 1.22), place(die('#ffffff'), [1.25, -1.15, 0.9], [0.42, -0.55, -0.2], 1.02)); s.children.at(-1).traverse((o) => o.geometry?.type === 'SphereGeometry' && (o.material = mat('#e3132c'))); }],
  wheel: ['#ffc83d', '#a3190f', (s) => {
    const C = ['#7c3aed', '#e11d2e', '#14b8a6', '#f59e0b', '#2563eb', '#16a34a', '#db2777', '#f97316', '#6d28d9', '#dc2626'];
    const d = disc(10, (i) => C[i], (i) => ['2×', '5×', '3×', '10×', '2×', '4×', '8×', '3×', '5×', '20×'][i], 0, 2.75, 0.4, 230); d.rotation.x = Math.PI / 2;
    const g = group(d, mesh(new THREE.TorusGeometry(2.82, 0.26, 32, 160), GOLD()));
    for (let k = 0; k < 20; k++) { const a = (k * Math.PI) / 10; g.add(mesh(new THREE.SphereGeometry(0.095, 20, 16), mat('#fff', { emissive: '#fff3c4', emissiveIntensity: 1 }), [Math.cos(a) * 2.82, Math.sin(a) * 2.82, 0.25])); }
    const hub = chip('#e11d2e'); hub.rotation.x = Math.PI / 2; hub.position.z = 0.3; hub.scale.setScalar(0.78); g.add(hub);
    g.rotation.z = 0.16;
    const ptr = mesh(new THREE.ConeGeometry(0.4, 1, 4), WHITE(), [0, 2.95, 0.55], [Math.PI, 0.785, 0]);
    s.add(place(group(g, ptr), [0, -0.12, 0], [-0.12, -0.36, 0.04], 1.0));
  }],
  keno: ['#7ee03c', '#0a5a3a', (s) => {
    const B = [[7, '#e11d2e', -1.35, 1.2, 0, 1.45], [21, '#7c3aed', 1.45, 0.95, -0.4, 1.3], [3, '#f59e0b', 0.35, -1.25, 1, 1.42], [38, '#2563eb', -2.0, -1.65, 0, 1.0], [14, '#db2777', 2.35, -1.55, 0.1, 0.9]];
    for (const [n, c, x, y, z, k] of B) { const b = ball(n, c); const g = place(group(b), [x, y, z], [y * 0.06, -x * 0.09, x * -0.07], k); s.add(g); }
  }],
  coinflip: ['#ffb02e', '#7a2606', (s) => { s.add(place(coin('S', true), [1.25, 1.2, -1.3], [1.15, 0.2, -0.55], 1.12), place(coin('X'), [-0.4, -0.35, 0.8], [1.33, 0, 0.32], 1.5)); }],
  poker: ['#ff4256', '#3d0418', (s) => {
    [['10', '♠'], ['J', '♠'], ['Q', '♠'], ['K', '♠'], ['A', '♠']].forEach(([r, u], i) => { const a = (2 - i) * 0.25; s.add(place(card(r, u), [-Math.sin(a) * 3.6, Math.cos(a) * 3.6 - 3.05, i * 0.09 - 0.3], [0, 0, a], 1.22)); });
    s.add(place(chip('#7c3aed', 4), [-1.75, -2.75, 1.5], [0.5, 0.2, 0.05], 0.82), place(chip('#f0a51f', 2), [0.35, -2.75, 2.2], [0.5, 0.5, 0], 0.82), place(chip('#1d9bf0', 1), [2.05, -2.2, 1.7], [1.15, 0, -0.35], 0.8));
  }],
  blackjack: ['#a855f7', '#22086b', (s) => {
    s.add(place(card('J', '♣'), [0.85, 0.55, -0.2], [0, -0.15, -0.24], 1.38), place(card('A', '♥'), [-0.75, 0.15, 0.3], [0, 0.12, 0.14], 1.46));
    s.add(place(chip('#e11d2e', 3), [1.7, -2.5, 1.7], [0.55, 0.3, -0.05], 0.88));
  }],
};

ART.huntersub = ['#1fb6c9', '#03203f', (s) => {
  const hull = mat('#39424f', { metalness: 0.55, roughness: 0.36 }), dark = mat('#1f2630', { metalness: 0.5, roughness: 0.4 });
  const g = group(mesh(new THREE.CapsuleGeometry(0.85, 4.1, 24, 64), hull, [0, 0, 0], [0, 0, Math.PI / 2]));
  const tail = mesh(new THREE.ConeGeometry(0.83, 1.7, 64), hull, [2.75, 0, 0], [0, 0, -Math.PI / 2]);
  const sail = mesh(new RoundedBoxGeometry(1.35, 1.1, 0.42, 8, 0.19), hull, [-0.55, 1.15, 0]);
  const plane = (x, y) => mesh(new RoundedBoxGeometry(0.5, 0.07, 1.9, 4, 0.03), dark, [x, y, 0]);
  g.add(tail, sail, plane(-0.6, 1.2), plane(2.85, 0), mesh(new RoundedBoxGeometry(0.5, 1.9, 0.07, 4, 0.03), dark, [2.85, 0, 0]));
  g.add(mesh(new THREE.CylinderGeometry(0.06, 0.06, 1.2, 20), dark, [-0.75, 2.1, 0]), mesh(new RoundedBoxGeometry(0.32, 0.16, 0.16, 4, 0.05), dark, [-0.85, 2.68, 0]), mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.85, 16), dark, [-0.35, 1.95, 0]));
  g.add(mesh(new THREE.TorusGeometry(0.86, 0.035, 12, 80), mat('#e11d2e'), [-1.7, 0, 0], [0, Math.PI / 2, 0]));
  for (let k = 0; k < 5; k++) { const a = (k * Math.PI * 2) / 5; g.add(mesh(new RoundedBoxGeometry(0.08, 0.72, 0.24, 3, 0.03), GOLD(), [3.65, Math.cos(a) * 0.4, Math.sin(a) * 0.4], [a, 0.5, 0])); }
  s.add(place(g, [0.15, 0.55, 0], [0.12, 0.55, 0.1], 0.98));
  const t = group(mesh(new THREE.CapsuleGeometry(0.2, 1.5, 12, 32), mat('#e11d2e'), [0, 0, 0], [0, 0, Math.PI / 2]), mesh(new THREE.TorusGeometry(0.2, 0.045, 12, 40), GOLD(), [0.55, 0, 0], [0, Math.PI / 2, 0]));
  s.add(place(t, [-1.75, -2.0, 1.6], [0.1, 0.5, 0.1]));
  [[0.1, -2.05, 1.2, 0.17], [0.75, -1.8, 1, 0.12], [1.35, -2.1, 0.8, 0.2], [2.1, -1.75, 0.5, 0.1], [3, 2.4, 0, 0.16], [2.6, 2.95, 0, 0.1]].forEach(([x, y, z, r]) => s.add(mesh(new THREE.SphereGeometry(r, 32, 24), new THREE.MeshPhysicalMaterial({ color: '#dffaff', transparent: true, opacity: 0.5, roughness: 0.05, clearcoat: 1 }), [x, y, z])));
}];

window.names = Object.keys(ART);
window.shoot = (name) => {
  const [a, b, f] = ART[name];
  const s = new THREE.Scene();
  s.environment = env;
  s.environmentIntensity = 0.5;
  s.background = tex(S, S, (c) => {
    const g = c.createRadialGradient(S * 0.5, S * 0.4, 0, S * 0.5, S * 0.45, S * 0.8);
    g.addColorStop(0, a); g.addColorStop(1, b);
    c.fillStyle = g; c.fillRect(0, 0, S, S);
  });
  s.backgroundIntensity = 1;
  const cam = new THREE.PerspectiveCamera(28, 1, 0.1, 100);
  cam.position.set(0, 0, 15.4);
  const key = new THREE.DirectionalLight('#fff4e4', 1.9);
  key.position.set(-5, 8, 9);
  key.castShadow = true;
  key.shadow.mapSize.set(2048, 2048); key.shadow.radius = 9; key.shadow.bias = -0.0006; key.shadow.normalBias = 0.03;
  Object.assign(key.shadow.camera, { left: -6, right: 6, top: 6, bottom: -6 });
  const rim = new THREE.DirectionalLight(a, 2.4);
  rim.position.set(6, 1, -4);
  // A soft contact shadow behind the object ties it to the backdrop.
  const wall = new THREE.Mesh(new THREE.PlaneGeometry(40, 40), new THREE.ShadowMaterial({ opacity: 0.3 }));
  wall.position.z = -2.6; wall.receiveShadow = true;
  s.add(key, rim, wall);
  f(s);
  R.render(s, cam);
};
const img = new Image();
img.src = '/public/brand/calibrex-games-mark.svg';
await img.decode();
LOGO = img;
await document.fonts.load('800 40px Manrope', 'AJQK×');
window.ready = true;
