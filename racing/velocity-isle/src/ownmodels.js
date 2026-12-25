// Props and traffic modelled in code for this build, so they need no model files.
// Units are metres, +Y up, front at +Z. Colour is per vertex: one draw call per part.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

const V = (z, y) => new THREE.Vector2(z, y);
const paint = (geo, hex) => {
  const g = geo.index ? geo.toNonIndexed() : geo;
  for (const k of Object.keys(g.attributes)) if (k !== 'position' && k !== 'normal') g.deleteAttribute(k);
  const c = new THREE.Color(hex), n = g.attributes.position.count, a = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) c.toArray(a, i * 3);
  g.setAttribute('color', new THREE.BufferAttribute(a, 3));
  return g;
};
const box = (w, h, d, x, y, z, hex) => paint(new THREE.BoxGeometry(w, h, d).translate(x, y, z), hex);
/** Side view outline (z, y) pushed out to width `w`, with a bevelled edge; `taper` leans the sides in above `belt`. */
function slab(pts, w, hex, { bevel = 0.05, taper = 0, belt = 0, arches = [], r = 0.4, floor = 0.3 } = {}) {
  const s = new THREE.Shape();
  pts.forEach(([z, y], i) => (i ? s.lineTo(z, y) : s.moveTo(z, y)));
  for (const z of arches) {
    const h = r - 0.02;
    s.lineTo(z + h, floor);
    s.absarc(z, floor, h, 0, Math.PI, false);
  }
  s.closePath();
  const g = new THREE.ExtrudeGeometry(s, { depth: w - bevel * 2, bevelEnabled: bevel > 0, bevelSize: bevel, bevelThickness: bevel, bevelOffset: -bevel, bevelSegments: 2, curveSegments: 10 });
  g.translate(0, 0, -(w - bevel * 2) / 2).rotateY(-Math.PI / 2);
  if (taper) {
    const p = g.attributes.position;
    for (let i = 0; i < p.count; i++) p.setX(i, p.getX(i) * (1 - taper * Math.max(0, p.getY(i) - belt)));
    g.computeVertexNormals();
  }
  return paint(g, hex);
}
const lit = (parts, opt = {}) => {
  const m = new THREE.Mesh(mergeGeometries(parts), new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.7, metalness: 0.05, ...opt }));
  return m;
};
const group = (...m) => { const g = new THREE.Group(); g.add(...m); return g; };

function wheels(g, x, front, rear, r, w) {
  const geo = mergeGeometries([
    paint(new THREE.CylinderGeometry(r, r, w, 20).rotateZ(Math.PI / 2), 0x17181b),
    paint(new THREE.CylinderGeometry(r * 0.62, r * 0.62, w + 0.02, 12).rotateZ(Math.PI / 2), 0xb9bec6),
    paint(new THREE.CylinderGeometry(r * 0.2, r * 0.2, w + 0.04, 8).rotateZ(Math.PI / 2), 0x4a4e55),
  ]);
  const mat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.75 });
  for (const [n, sx, z] of [['front-left', 1, front], ['front-right', -1, front], ['back-left', 1, rear], ['back-right', -1, rear]]) {
    const m = new THREE.Mesh(geo, mat); m.name = `wheel-${n}`; m.position.set(sx * x, r, z); g.add(m);
  }
}
const GLASS = 0x141d28, TRIM = 0x1c1f24, LAMP = 0xfff3d6, TAIL = 0xd8202a;

function sedan(body, { extra = [], roof = body } = {}) {
  const A = [1.42, -1.38];
  const p = [
    slab([[-2.24, 0.3], [-2.3, 0.55], [-2.28, 0.86], [-2.14, 0.98], [-1.4, 1.01], [1.0, 0.99], [1.95, 0.86], [2.24, 0.72], [2.3, 0.5], [2.24, 0.3]], 1.84, body, { bevel: 0.07, taper: 0.12, belt: 0.6, arches: A }),
    slab([[-1.62, 0.96], [-1.0, 1.42], [0.2, 1.45], [1.12, 0.96]], 1.6, GLASS, { bevel: 0.04, taper: 0.42, belt: 0.96 }),
    slab([[-1.06, 1.4], [-0.96, 1.475], [0.16, 1.495], [0.28, 1.42]], 1.6, roof, { bevel: 0.03, taper: 0.42, belt: 0.96 }),
    // pillars
    slab([[-1.72, 0.97], [-1.1, 1.44], [-0.86, 1.44], [-1.3, 0.97]], 1.63, roof, { bevel: 0.01, taper: 0.42, belt: 0.96 }),
    slab([[-0.36, 0.97], [-0.36, 1.45], [-0.26, 1.45], [-0.24, 0.97]], 1.63, roof, { bevel: 0.01, taper: 0.42, belt: 0.96 }),
    slab([[1.02, 0.97], [0.14, 1.46], [0.24, 1.46], [1.14, 0.97]], 1.63, roof, { bevel: 0.01, taper: 0.42, belt: 0.96 }),
    slab([[-1.55, 1.0], [-1.04, 1.4], [-1.02, 1.42], [-1.6, 1.0]], 1.2, GLASS, { bevel: 0 }),
    // screens sit on top of the pillars so the glass reads from front and back
    paint(new THREE.PlaneGeometry(1.16, 0.66).rotateX(-Math.PI / 2 + 0.52).translate(0, 1.225, 0.69), GLASS),
    paint(new THREE.PlaneGeometry(1.14, 0.58).rotateX(-Math.PI / 2 - 0.64).rotateY(0).translate(0, 1.235, -1.42), GLASS),
    box(1.8, 0.2, 0.1, 0, 0.42, 2.27, TRIM), box(1.8, 0.2, 0.1, 0, 0.44, -2.27, TRIM),
    box(0.86, 0.12, 0.05, 0, 0.64, 2.28, TRIM),
    box(1.86, 0.035, 2.0, 0, 0.36, 0.02, TRIM),
  ];
  for (const s of [1, -1]) p.push(
    box(0.42, 0.13, 0.08, s * 0.64, 0.68, 2.235, LAMP), box(0.44, 0.14, 0.07, s * 0.64, 0.8, -2.26, TAIL),
    box(0.16, 0.11, 0.1, s * 0.95, 1.04, 0.78, body), box(0.012, 0.03, 0.18, s * 0.915, 0.83, -0.05, TRIM), box(0.012, 0.03, 0.18, s * 0.915, 0.83, -1.0 + 0.2, TRIM),
    box(0.008, 0.5, 0.012, s * 0.918, 0.66, 0.88, TRIM), box(0.008, 0.5, 0.012, s * 0.918, 0.66, -0.28, TRIM));
  p.push(...extra);
  const b = lit(p, { roughness: 0.42, metalness: 0.15 }); b.name = 'body';
  const g = group(b); wheels(g, 0.8, A[0], A[1], 0.34, 0.24); return g;
}
const townCar = () => sedan(0x2f6f8f);
const yellowCab = () => sedan(0xf5b80a, { extra: [
  box(0.62, 0.16, 0.2, 0, 1.57, -0.3, 0xfff6d8), box(0.66, 0.05, 0.24, 0, 1.5, -0.3, TRIM),
  ...[1, -1].flatMap((s) => Array.from({ length: 14 }, (_, i) => box(0.01, 0.07, 0.11, s * 0.922, 0.7 - (i % 2) * 0.07, -0.72 + i * 0.11, 0x15171a))),
] });
const police = () => sedan(0x15181d, { roof: 0xf2f4f7, extra: [
  ...[1, -1].map((s) => box(0.014, 0.5, 1.9, s * 0.912, 0.68, -0.05, 0xf2f4f7)),
  ...[1, -1].map((s) => box(0.02, 0.07, 1.9, s * 0.913, 0.6, -0.05, 0x1f5fd0)),
  box(1.0, 0.05, 0.26, 0, 1.51, -0.25, TRIM), box(0.44, 0.12, 0.22, 0.26, 1.58, -0.25, 0xe5202e), box(0.44, 0.12, 0.22, -0.26, 1.58, -0.25, 0x2468ff),
  box(1.1, 0.34, 0.06, 0, 0.6, 2.35, TRIM),
] });

function cityBus() {
  const A = [3.35, -2.7], C = 0x1f8a70, W = 0xf3f1ea;
  const p = [
    slab([[-5.45, 0.36], [-5.5, 1.3], [5.5, 1.3], [5.44, 0.36]], 2.5, C, { bevel: 0.06, arches: A, r: 0.62, floor: 0.36 }),
    slab([[-5.48, 1.2], [-5.42, 2.95], [-5.25, 3.08], [5.2, 3.08], [5.4, 2.9], [5.5, 1.2]], 2.5, W, { bevel: 0.07 }),
    box(1.5, 0.22, 3.2, 0, 3.12, -1.6, 0xd4d2cb),
    box(2.52, 0.06, 10.6, 0, 1.3, 0, 0xffc43d),
    box(2.2, 1.25, 0.08, 0, 1.95, 5.44, GLASS), box(1.7, 0.28, 0.08, 0, 2.8, 5.42, 0x111111), box(1.3, 0.15, 0.1, 0, 2.8, 5.43, 0xffa826),
    box(1.9, 0.8, 0.06, 0, 2.2, -5.47, GLASS), box(1.7, 0.36, 0.06, 0, 0.9, -5.49, TRIM),
    box(2.4, 0.22, 0.12, 0, 0.5, 5.48, TRIM), box(2.4, 0.22, 0.12, 0, 0.5, -5.48, TRIM),
  ];
  for (const s of [1, -1]) {
    for (let i = 0; i < 7; i++) if (s > 0 || (i !== 6 && i !== 3)) p.push(box(0.04, 0.95, 1.28, s * 1.245, 2.1, -4.55 + i * 1.42, GLASS));
    p.push(box(0.42, 0.18, 0.08, s * 0.85, 0.88, 5.49, LAMP), box(0.2, 0.4, 0.06, s * 1.02, 1.0, -5.5, TAIL), box(0.1, 0.4, 0.2, s * 1.34, 2.35, 5.3, TRIM));
  }
  for (const z of [4.05 + 0.2, -0.29]) for (const d of [-0.33, 0.33]) p.push(box(0.05, 1.95, 0.6, -1.245, 1.5, z + d, GLASS), box(0.06, 1.95, 0.05, -1.25, 1.5, z + d, TRIM));
  const b = lit(p, { roughness: 0.5 }); b.name = 'body';
  const g = group(b); wheels(g, 1.08, A[0], A[1], 0.5, 0.3); return g;
}
function deliveryTruck() {
  const A = [2.0, -1.55], C = 0xe4572e;
  const p = [
    slab([[1.05, 0.4], [1.05, 2.3], [2.15, 2.3], [2.75, 1.4], [2.96, 1.25], [3.0, 0.4]], 2.3, C, { bevel: 0.07, arches: [2.0], r: 0.56, floor: 0.4 }),
    slab([[-3.0, 0.72], [-3.0, 3.0], [0.98, 3.0], [0.98, 0.72]], 2.5, 0xf4f2ec, { bevel: 0.05 }),
    box(2.52, 0.34, 3.9, 0, 1.7, -1.0, C), box(2.53, 0.08, 3.9, 0, 1.44, -1.0, 0xffc43d),
    box(1.0, 0.24, 6.0, 0, 0.62, 0, TRIM), box(2.3, 0.18, 0.12, 0, 0.5, -2.98, TRIM), box(2.24, 0.24, 0.14, 0, 0.5, 2.98, TRIM),
    box(2.0, 2.0, 0.05, 0, 1.85, -3.0, 0xdedbd2), box(0.04, 2.0, 0.07, 0, 1.85, -3.01, TRIM), box(1.1, 0.3, 0.06, 0, 1.0, 2.98, TRIM),
    paint(new THREE.PlaneGeometry(1.94, 0.98).rotateX(-0.588).translate(0, 1.86, 2.5), GLASS),
  ];
  for (const s of [1, -1]) p.push(box(0.03, 0.62, 0.85, s * 1.15, 1.85, 1.68, GLASS), box(0.36, 0.18, 0.08, s * 0.84, 1.0, 2.98, LAMP),
    box(0.16, 0.3, 0.06, s * 1.02, 0.95, -3.02, TAIL), box(0.12, 0.4, 0.16, s * 1.26, 1.7, 2.3, TRIM));
  const b = lit(p, { roughness: 0.5 }); b.name = 'body';
  const g = group(b); wheels(g, 1.0, A[0], A[1], 0.45, 0.28); return g;
}

// ------------------------------------------------------------------ roadside
function guardrail() {
  // W-beam: a folded strip along X
  const prof = [[0, 0.52], [0.08, 0.57], [0.08, 0.64], [0, 0.7], [0, 0.74], [0.08, 0.8], [0.08, 0.87], [0, 0.9]], pos = [];
  for (let i = 0; i < prof.length - 1; i++) {
    const [z0, y0] = prof[i], [z1, y1] = prof[i + 1];
    for (const o of [0, -0.02]) { const q = [[-2, y0, z0 + o], [2, y0, z0 + o], [2, y1, z1 + o], [-2, y1, z1 + o]]; for (const k of o ? [0, 2, 1, 0, 3, 2] : [0, 1, 2, 0, 2, 3]) pos.push(...q[k]); }
  }
  const beam = new THREE.BufferGeometry(); beam.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); beam.computeVertexNormals();
  const p = [paint(beam, 0xc3c9cf)];
  for (const x of [-1, 1]) p.push(box(0.1, 0.86, 0.12, x, 0.43, -0.09, 0x8c949b), box(0.06, 0.08, 0.02, x, 0.72, 0.09, 0xff8a1f));
  return group(lit(p, { roughness: 0.42, metalness: 0.4 }));
}
function crashBarrier() {
  const p = [], s = [[-0.32, 0], [-0.32, 0.12], [-0.17, 0.42], [-0.11, 1.12], [0.11, 1.12], [0.17, 0.42], [0.32, 0.12], [0.32, 0]];
  for (let i = 0; i < 4; i++) { const g = slab(s, 0.99, i % 2 ? 0xf3f3ef : 0xd9342b, { bevel: 0.015 }); g.translate(-1.5 + i, 0, 0); p.push(g); }
  p.push(paint(new THREE.CylinderGeometry(0.07, 0.08, 0.12, 10).translate(1.7, 1.18, 0), 0xffb021), paint(new THREE.CylinderGeometry(0.07, 0.08, 0.12, 10).translate(-1.7, 1.18, 0), 0xffb021));
  return group(lit(p, { roughness: 0.8 }));
}
function checkeredFlag() {
  const p = [paint(new THREE.CylinderGeometry(0.02, 0.026, 1.83, 8).translate(0, 0.915, 0), 0xd9dde2), paint(new THREE.SphereGeometry(0.035, 8, 6).translate(0, 1.82, 0), 0xffb021)];
  const nx = 8, ny = 5, w = 0.92, h = 0.58, z = (u) => Math.sin(u * 6.5) * 0.07 * u;
  for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) {
    const a = i / nx, b = (i + 1) / nx, y0 = 1.2 + (j / ny) * h, y1 = 1.2 + ((j + 1) / ny) * h, q = [[a * w, y0, z(a)], [b * w, y0, z(b)], [b * w, y1, z(b)], [a * w, y1, z(a)]];
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute([0, 1, 2, 0, 2, 3].flatMap((k) => q[k]), 3)); g.computeVertexNormals();
    p.push(paint(g, (i + j) % 2 ? 0x121316 : 0xf6f6f3));
  }
  return group(lit(p));
}
function billboard() {
  const c = document.createElement('canvas'); c.width = 1024; c.height = 448; const x = c.getContext('2d');
  const g = x.createLinearGradient(0, 0, 1024, 448); g.addColorStop(0, '#ff6b1a'); g.addColorStop(0.55, '#f0316a'); g.addColorStop(1, '#5a2bd8'); x.fillStyle = g; x.fillRect(0, 0, 1024, 448);
  x.fillStyle = 'rgba(255,255,255,.13)'; for (let i = 0; i < 7; i++) { x.beginPath(); x.moveTo(620 + i * 70, 448); x.lineTo(790 + i * 70, 0); x.lineTo(822 + i * 70, 0); x.lineTo(652 + i * 70, 448); x.fill(); }
  x.fillStyle = '#fff'; x.textBaseline = 'alphabetic'; x.font = 'italic 800 158px Lexend, "Arial Black", Arial, sans-serif'; x.fillText('VELOCITY', 54, 214, 860); x.fillText('ISLE', 54, 366);
  x.font = '600 44px "Instrument Sans", Arial, sans-serif'; x.fillText('games.calibrex.org', 520, 356);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
  const face = (s) => new THREE.PlaneGeometry(8, 3.5).rotateY(s > 0 ? 0 : Math.PI).translate(0, 4.8, s * 0.13);
  const ad = new THREE.Mesh(mergeGeometries([face(1), face(-1)]), new THREE.MeshStandardMaterial({ map: t, roughness: 0.75 }));
  const p = [box(8.24, 3.74, 0.2, 0, 4.8, 0, 0x30343b), box(8.24, 0.08, 0.7, 0, 2.9, 0.2, 0x4b515a)];
  for (const s of [-2.6, 2.6]) p.push(box(0.26, 5, 0.26, s, 2.5, -0.2, 0x4b515a));
  return group(lit(p), ad);
}
function streetSign() {
  const p = [paint(new THREE.CylinderGeometry(0.035, 0.035, 2.4, 10).translate(0, 1.2, 0), 0x9aa1a8), box(0.74, 0.74, 0.025, 0, 1.98, 0.05, 0xf6f6f3), box(0.68, 0.68, 0.03, 0, 1.98, 0.052, 0xffb400)];
  for (const s of [0.12, -0.12]) for (const m of [1, -1]) p.push(paint(new THREE.BoxGeometry(0.09, 0.3, 0.012).rotateZ(m * 0.72).translate(s, 1.98 + m * 0.1, 0.071), 0x17181b));
  return group(lit(p));
}
/** Ring-by-ring cone with a jagged hem, so tiers read as branches. */
function tier(y, r, h, hex, seed, n = 11) {
  const pos = [], rnd = (i) => { const s = Math.sin(seed * 91.7 + i * 47.3) * 9301; return s - Math.floor(s); };
  const hem = Array.from({ length: n }, (_, i) => { const a = (i / n) * Math.PI * 2 + seed, q = r * (0.78 + rnd(i) * 0.36); return [Math.cos(a) * q, y - rnd(i + 20) * h * 0.14, Math.sin(a) * q]; });
  for (let i = 0; i < n; i++) { const a = hem[i], b = hem[(i + 1) % n]; pos.push(0, y + h, 0, ...b, ...a, 0, y + h * 0.18, 0, ...a, ...b); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.computeVertexNormals(); return paint(g, hex);
}
function pine() {
  const p = [paint(new THREE.CylinderGeometry(0.13, 0.22, 1.7, 7).translate(0, 0.85, 0), 0x6b4a31)];
  [[1.1, 1.75, 2.1, 0x21583a], [2.1, 1.5, 1.95, 0x276644], [3.1, 1.22, 1.75, 0x2e744d], [4.1, 0.93, 1.55, 0x378357], [5.05, 0.62, 1.95, 0x439263]].forEach(([y, r, h, c], i) => p.push(tier(y, r, h, c, i + 1)));
  return group(lit(p, { roughness: 0.92, metalness: 0 }));
}
function cactus() {
  const rib = (r, h) => { const g = new THREE.CapsuleGeometry(r, h, 4, 12); const q = g.attributes.position; for (let i = 0; i < q.count; i++) { const a = Math.atan2(q.getZ(i), q.getX(i)), k = 1 + 0.1 * Math.cos(a * 6); q.setX(i, q.getX(i) * k); q.setZ(i, q.getZ(i) * k); } g.computeVertexNormals(); return g; };
  const G = 0x4f8a4b, L = 0x5c9a55, p = [paint(rib(0.27, 3.4).translate(0, 1.97, 0), G)];
  for (const [s, y, up, len] of [[1, 1.55, 1.15, 0.62], [-1, 2.05, 0.9, 0.56]]) p.push(paint(rib(0.17, len).rotateZ(Math.PI / 2).translate(s * (0.2 + len / 2), y, 0), G), paint(rib(0.17, up).translate(s * (0.25 + len), y + up / 2, 0), L));
  p.push(paint(new THREE.SphereGeometry(0.1, 7, 5).translate(0, 3.98, 0), 0xf07aa0));
  return group(lit(p, { roughness: 0.9, metalness: 0 }));
}

export const OWN_MODELS = { townCar, yellowCab, police, cityBus, deliveryTruck, guardrail, crashBarrier, checkeredFlag, billboard, streetSign, pine, cactus };
