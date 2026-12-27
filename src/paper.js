// Cutting paper: outlines go in, thick little sheets with a pale cut edge come out.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import letters from './letters.json' with { type: 'json' };

const THICK = 0.018;
export const STEP = 0.021;   // one layer of paper glued on top of another

let seed = 7;
export const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
const wobble = () => (rnd() - 0.5) * 0.011;   // scissors are not a laser

// Outlines are { pts: [[x, y]], holes: [[[x, y]]] }
export const poly = (...pts) => [{ pts: pts.map(([x, y]) => [x + wobble(), y + wobble()]), holes: [] }];
export const rect = (x, y, w, h, r = 0) => r ? rounded(x, y, w, h, r) : poly([x, y], [x + w, y], [x + w, y + h], [x, y + h]);
function rounded(x, y, w, h, r) {
  const pts = [];
  for (const [cx, cy, a] of [[x + w - r, y + r, -90], [x + w - r, y + h - r, 0], [x + r, y + h - r, 90], [x + r, y + r, 180]])
    for (let i = 0; i <= 6; i++) { const t = (a + i * 15) * Math.PI / 180; pts.push([cx + r * Math.cos(t), cy + r * Math.sin(t)]); }
  return [{ pts, holes: [] }];
}
export const oval = (x, y, rx, ry = rx, from = 0, to = 360, n = 40) => {
  const pts = [];
  for (let i = 0; i <= n; i++) { const t = (from + (to - from) * i / n) * Math.PI / 180; pts.push([x + rx * Math.cos(t), y + ry * Math.sin(t)]); }
  if (to - from === 360) pts.pop();
  return [{ pts, holes: [] }];
};
export const ring = (x, y, r, w, ry = r) => [{ pts: oval(x, y, r, ry)[0].pts, holes: [oval(x, y, r - w, ry - w)[0].pts] }];
// A line with a width, for limbs, wires and court lines
export function stroke(pts, w, round = true) {
  const l = [], r = [];
  pts.forEach(([x, y], i) => {
    const a = pts[Math.max(0, i - 1)], b = pts[Math.min(pts.length - 1, i + 1)];
    const len = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, nx = -(b[1] - a[1]) / len * w / 2, ny = (b[0] - a[0]) / len * w / 2;
    l.push([x + nx, y + ny]); r.unshift([x - nx, y - ny]);
  });
  const out = [{ pts: [...r, ...l].reverse(), holes: [] }];
  if (round) for (const p of [pts[0], pts[pts.length - 1]]) out.push(...oval(p[0], p[1], w / 2, w / 2, 0, 360, 16));
  return out;
}
export const arc = (x, y, r, w, from, to, ry = r) => {
  const pts = []; for (let i = 0; i <= 28; i++) { const t = (from + (to - from) * i / 28) * Math.PI / 180; pts.push([x + r * Math.cos(t), y + ry * Math.sin(t)]); }
  return stroke(pts, w, false);
};
export const move = (shape, dx, dy, s = 1, turn = 0) => {
  const c = Math.cos(turn), n = Math.sin(turn), f = ([x, y]) => [dx + s * (x * c - y * n), dy + s * (x * n + y * c)];
  return shape.map(o => ({ pts: o.pts.map(f), holes: o.holes.map(h => h.map(f)) }));
};

export const width = (str, size = 1, gap = 0) => [...str].reduce((s, c) => s + letters[c].w * size + gap, -gap);
// align: 0 left, 0.5 centre, 1 right
export function text(str, x, y, size, align = 0.5, gap = 0) {
  let pen = x - width(str, size, gap) * align;
  const out = [];
  for (const ch of str) {
    const path = new THREE.ShapePath(), X = v => pen + v * size, Y = v => y + v * size;
    for (const [c, ...a] of letters[ch].d) {
      if (c === 'M') path.moveTo(X(a[0]), Y(a[1]));
      else if (c === 'L') path.lineTo(X(a[0]), Y(a[1]));
      else if (c === 'Q') path.quadraticCurveTo(X(a[0]), Y(a[1]), X(a[2]), Y(a[3]));
      else if (c === 'C') path.bezierCurveTo(X(a[0]), Y(a[1]), X(a[2]), Y(a[3]), X(a[4]), Y(a[5]));
    }
    for (const s of path.toShapes()) {
      const p = s.extractPoints(size > 0.4 ? 8 : 4), v = q => q.map(k => [k.x, k.y]);
      out.push({ pts: v(p.shape), holes: p.holes.map(v) });
    }
    pen += letters[ch].w * size + gap;
  }
  return out;
}

// Keep the part of an outline on one side of the crease
function half(outline, side) {
  const cut = pts => {
    const out = [];
    pts.forEach((p, i) => {
      const q = pts[(i + 1) % pts.length], a = p[0] * side >= 0, b = q[0] * side >= 0;
      if (a) out.push(p);
      if (a !== b) { const t = p[0] / (p[0] - q[0]); out.push([0, p[1] + t * (q[1] - p[1])]); }
    });
    return out;
  };
  const pts = cut(outline.pts);
  return pts.length < 3 ? null : { pts, holes: outline.holes.map(cut).filter(h => h.length > 2) };
}

const tmp = new THREE.Color();
export class Sheet {
  constructor() { this.parts = []; }
  // edge: how much paler the cut edge is than the dyed face
  add(outlines, color, layer = 0, { thick = THICK, edge = 0.5, glow = 0 } = {}) {
    for (const o of outlines) this.parts.push({ o, color, z: layer * STEP, thick, edge, glow });
    return this;
  }
  mesh(side = 0) {
    const geos = [];
    for (const { o, color, z, thick, edge, glow } of this.parts) {
      const cut = side ? half(o, side) : o;
      if (!cut) continue;
      const s = new THREE.Shape(cut.pts.map(p => new THREE.Vector2(...p)));
      s.holes = cut.holes.map(h => new THREE.Path(h.map(p => new THREE.Vector2(...p))));
      const g = new THREE.ExtrudeGeometry(s, { depth: thick, bevelEnabled: false });
      g.translate(0, 0, z);
      const n = g.attributes.position.count, col = new Float32Array(n * 3), glo = new Float32Array(n).fill(glow);
      const face = new THREE.Color(color), rim = face.clone().lerp(tmp.set('#ffffff'), edge);
      for (const { start, count, materialIndex } of g.groups) for (let i = start; i < start + count; i++) (materialIndex ? rim : face).toArray(col, i * 3);
      g.setAttribute('color', new THREE.BufferAttribute(col, 3));
      g.setAttribute('glow', new THREE.BufferAttribute(glo, 1));
      g.deleteAttribute('uv'); g.clearGroups();
      geos.push(g);
    }
    if (!geos.length) return null;
    const m = new THREE.Mesh(mergeGeometries(geos), paper());
    m.castShadow = m.receiveShadow = true; m.matrixAutoUpdate = false;
    geos.forEach(g => g.dispose());
    return m;
  }
}

// Fibres and flecks, drawn once and used on every sheet
function grain() {
  const n = 256, c = Object.assign(document.createElement('canvas'), { width: n, height: n }), g = c.getContext('2d');
  g.fillStyle = '#808080'; g.fillRect(0, 0, n, n);
  for (let i = 0; i < 5200; i++) {
    const v = rnd() > 0.5 ? 255 : 0, x = rnd() * n, y = rnd() * n, a = rnd() * 6.3, l = 2 + rnd() * 9;
    g.strokeStyle = `rgba(${v},${v},${v},${0.05 + rnd() * 0.1})`; g.lineWidth = 0.6 + rnd() * 0.9;
    for (const [dx, dy] of [[0, 0], [n, 0], [-n, 0], [0, n], [0, -n]]) { g.beginPath(); g.moveTo(x + dx, y + dy); g.quadraticCurveTo(x + dx + l * Math.cos(a) / 2 + rnd() * 2, y + dy + l * Math.sin(a) / 2, x + dx + l * Math.cos(a), y + dy + l * Math.sin(a)); g.stroke(); }
  }
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 4;
  return t;
}
const shared = { grain: { value: null } };
export function dress(mat, table = null) {
  shared.grain.value ||= grain();
  mat.onBeforeCompile = s => {
    s.uniforms.uGrain = shared.grain;
    if (table) s.uniforms.uRef = table;
    s.vertexShader = s.vertexShader
      .replace('#include <common>', `#include <common>\nvarying vec3 vAt;${table ? '' : ' attribute float glow; varying float vGlow;'}`)
      .replace('#include <begin_vertex>', `#include <begin_vertex>\nvAt = position;${table ? '' : ' vGlow = glow;'}`);
    s.fragmentShader = s.fragmentShader
      .replace('#include <common>', `#include <common>\nvarying vec3 vAt; uniform sampler2D uGrain;${table ? ' uniform float uRef;' : ' varying float vGlow;'}`)
      // the table is not a colour, only "how much light arrives here": the page background shines through it
      .replace('#include <opaque_fragment>', table
        ? 'gl_FragColor = vec4(0., 0., 0., outgoingLight.g / uRef);'
        : `float fleck = texture2D(uGrain, vAt.xy * .8 + vAt.z).g - .5;
           outgoingLight *= 1. + fleck * .2;
           outgoingLight = mix(outgoingLight, diffuseColor.rgb, vGlow);
           gl_FragColor = vec4(outgoingLight, 0.);`);
  };
  return mat;
}
let mat;
export const paper = () => mat ||= dress(new THREE.MeshLambertMaterial({ vertexColors: true, side: THREE.DoubleSide }));
