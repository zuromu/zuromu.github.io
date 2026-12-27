// The book: a cover, stiff leaves, and one pop-up scene per spread, all driven by a single number (which page we are on).
import * as THREE from 'three';
import * as F from './fold.js';
import { Sheet, rect } from './paper.js';

const { W, D, LEAF } = F;
const put = (mesh, f) => { mesh.matrix.fromArray([...f.x, 0, ...f.y, 0, ...f.z, 0, ...f.o, 1]); mesh.matrixWorldNeedsUpdate = true; };

export class Spread {
  constructor(paperColor) { this.paper = paperColor; this.group = new THREE.Group(); this.tilt = 0; this.pieces = []; this.art = { '-1': new Sheet(), 1: new Sheet() }; }
  #piece(mesh, place, side = 0) { if (!mesh) return null; this.group.add(mesh); const p = { mesh, place, side }; this.pieces.push(p); return p; }
  #sheet(draw) { const s = new Sheet(); draw(s); return s; }
  // Printed on, or glued flat to, the two pages. Belongs to the leaves, so it is cut at the spine.
  print(draw) { this.flat = this.#sheet(draw); return this; }
  vfold(y, deg, toward, draw) {
    const s = this.#sheet(draw), b = deg * Math.PI / 180;
    return [-1, 1].map(side => this.#piece(s.mesh(side), (r, l) => F.vfold(side, r, l, y, b, toward), side));
  }
  float(h, draw, posts = []) {
    const s = this.#sheet(draw);
    for (const [x, y, w, c] of posts) this.#piece(this.#sheet(p => p.add(rect(-y, 0, w, h), c)).mesh(), (r, l) => F.post(Math.sign(x) || 1, r, l, x));
    return [-1, 1].map(side => this.#piece(s.mesh(side), (r, l) => F.float(side, r, l, h), side));
  }
  flap(x, y, draw, { from = 0.35, lift = 0 } = {}) {
    const mesh = draw.isObject3D ? draw : this.#sheet(draw).mesh();
    if (mesh.isMesh) mesh.matrixAutoUpdate = false;
    const p = this.#piece(mesh, (r, l) => F.flap(Math.sign(x) || 1, r, l, x, y, from, lift ? F.float(Math.sign(x) || 1, r, l, lift) : null, p.up), Math.sign(x) || 1);
    p.up = 1; return p;   // up: 0 lies down on the page again
  }
  // A loose strip that stays flat: on a page, or sticking out from under it (that kind slides in as the page closes). `pull` moves it away from the reader, `turn` spins it
  strip(x, y, z, draw) {
    const p = this.#piece(this.#sheet(draw).mesh(), (r, l) => { const f = F.page(Math.sign(x) || 1, r, l), c = Math.cos(p.turn), n = Math.sin(p.turn), mix = (a, b) => f.x.map((v, i) => v * a + f.y[i] * b); return { ...f, x: mix(c, n), y: mix(-n, c), o: F.at(f, [x, y + p.pull + (y < -2 ? Math.max(0, 1 - (l - r) / 0.9) * 0.7 : 0), z + (Math.sign(x) || 1) * this.tilt]) }; });
    p.pull = p.turn = 0; return p;
  }
  // Ride along on another piece, moved inside its plane
  on(piece, draw, z = 1) {
    const g = new THREE.Group(), m = draw.isObject3D ? draw : this.#sheet(draw).mesh(); g.add(m); g.matrixAutoUpdate = false; m.matrixAutoUpdate = true;
    this.group.add(g);
    const p = { mesh: g, inner: m, side: piece.side, get lift() { return piece.lift; }, place: piece.place, above: z * 0.021 };
    this.pieces.push(p); return p;
  }
  pose(right, left) {
    const open = left - right; this.group.visible = open > 0.03;
    if (!this.group.visible) return;
    // While a page turns, everything is pressed flat and stays on the inside of its own page, or it would come out
    // through the back. Beyond a right angle nobody can see that back any more, and the paper gets its thickness.
    const k = Math.min(1, Math.max(0, (open - 1.7) / 1.2)), thick = 0.08 + 0.92 * k * k * (3 - 2 * k), turning = 1 - (open / Math.PI) ** 4;
    for (const { mesh, place, side, above = 0 } of this.pieces) {
      const f = place(right, left), n = F.page(side || 1, right, left).z, up = side * this.tilt * turning, inside = side ? LEAF * 0.6 * turning : 0;
      put(mesh, { ...f, z: f.z.map(v => v * thick), o: f.o.map((v, i) => v + f.z[i] * above * thick + n[i] * inside + (i === 1 ? up : 0)) });
    }
  }
}

const board = (color, w, d, t, side) => {
  // side 1: from the spine to the right, -1: to the left
  const g = new Sheet().add(rect(side > 0 ? 0 : -w, -d / 2, w, d, 0.05), color, 0, { thick: t, edge: 0.25 });
  return g.mesh();
};

export function createBook(spreads, cover) {
  const root = new THREE.Group(), N = spreads.length, bottom = 0.05, T = LEAF;
  spreads.forEach(s => root.add(s.group));
  // leaf i carries the right half of spread i-1 on its front and the left half of spread i on its back
  const leaves = [];
  for (let i = 0; i < N; i++) {
    const g = new THREE.Group(), first = i === 0;
    const front = board(first ? cover.color : spreads[i - 1].paper, W + (first ? 0.08 : 0), D + (first ? 0.16 : 0), T / 2, 1);
    const back = board(spreads[i].paper, W, D, T / 2, -1);
    const f = new THREE.Group(), b = new THREE.Group(); f.add(front); b.add(back);
    const fa = first ? cover.art.mesh() : spreads[i - 1].flat?.mesh(1), ba = spreads[i].flat?.mesh(-1);
    if (fa) { fa.matrixAutoUpdate = true; fa.position.z = T / 2; f.add(fa); }
    if (ba) { ba.matrixAutoUpdate = true; ba.position.z = T / 2; b.add(ba); }
    for (const m of [front, back, fa, ba]) if (m) m.matrixAutoUpdate = true;
    f.matrixAutoUpdate = b.matrixAutoUpdate = false; g.add(f, b); g.matrixAutoUpdate = true; root.add(g);
    leaves.push({ g, f, b, fa, ba });
  }
  // the last page and the back cover never move
  const last = new THREE.Group(), lb = board(spreads[N - 1].paper, W, D, T, 1), la = spreads[N - 1].flat?.mesh(1), bc = board(cover.color, W + 0.08, D + 0.16, bottom, 1);
  for (const m of [lb, la, bc]) if (m) { m.matrixAutoUpdate = true; last.add(m); }
  lb.position.z = bottom; if (la) la.position.z = bottom + T; last.rotation.x = -Math.PI / 2; root.add(last);
  // the back of the book: stands up while the book is shut, folds flat under the left cover when it opens
  const tall = bottom + T * (N + 1.5), spine = new Sheet().add(rect(-D / 2 - 0.08, 0, D + 0.16, tall, 0.02), cover.color, 0, { thick: 0.03, edge: 0.25 }).mesh();
  root.add(spine);

  const ease = t => t * t * (3 - 2 * t), rightY = i => bottom + T * (N - i + 1), leftY = i => T * (i + 1) + 0.004;
  return {
    root, leaves, count: N,
    // p: 0 is closed, k is spread k lying open. level: 1 brings both pages to the same height
    turn(p, level = 0) {
      const angle = i => ease(Math.min(1, Math.max(0, p - i))) * Math.PI;
      leaves.forEach(({ g, f, b }, i) => {
        const a = angle(i), k = ease(Math.max(0, a / Math.PI * 2 - 1));   // it only sinks to the left pile once it is past upright
        g.position.y = rightY(i) * (1 - k) + leftY(i) * k;
        put(f, F.page(1, a, Math.PI)); put(b, F.page(-1, 0, a));
      });
      // only the art on pages you can see: glued paper is thicker than the gap between closed leaves
      leaves.forEach(({ fa, ba }, i) => {
        if (fa) fa.visible = angle(i) < Math.PI - 0.02 && (i === 0 || angle(i - 1) > 0.02);
        if (ba) ba.visible = angle(i) > 0.02 && (i === N - 1 || angle(i + 1) < Math.PI - 0.02);
      });
      if (la) la.visible = angle(N - 1) > 0.02;
      spreads.forEach((s, i) => {
        // open between leaf i (left) and leaf i+1 (right)
        const left = angle(i), right = i + 1 < N ? angle(i + 1) : 0;
        const L = leaves[i].g.position, R = i + 1 < N ? leaves[i + 1].g.position : last.position, base = i + 1 < N ? 0 : bottom + T / 2;
        if (i + 1 === N) R.y = 0;
        if (level && i === Math.round(p) - 1) { const d = (L.y - R.y - base) * level; if (d < 0) L.y -= d; else R.y += d; }   // the lower one comes up
        const yl = L.y, yr = R.y + base;
        s.group.position.y = (yl + yr + T) / 2; s.tilt = (yr - yl) / 2;   // the right page is this much above the middle
        s.pose(right, left);
      });
      const lean = Math.PI / 2 * ease(Math.min(1, p));
      put(spine, { o: [0, 0.002, 0], x: [0, 0, 1], y: [-Math.sin(lean), Math.cos(lean), 0], z: F.cross([0, 0, 1], [-Math.sin(lean), Math.cos(lean), 0]) });
      root.position.x = -W / 2 * (1 - ease(Math.min(1, p)));
    },
  };
}
