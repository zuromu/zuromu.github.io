// What is on every page. x runs across the open book, y away from the reader, and a flap or fold stands straight up.
import * as THREE from 'three';
import { Spread } from './book.js';
import { Sheet, rect, poly, oval, ring, stroke, arc, move, text, width, rnd } from './paper.js';

const INK = '#1d2440', WHITE = '#fffdf8';
// a word that sticks out of the page has to be findable: same red paper, same white letters
const HANDLE = '#e5563f';
const cloud = (x, y, s = 1) => [...oval(x - 0.22 * s, y, 0.16 * s), ...oval(x, y + 0.08 * s, 0.22 * s), ...oval(x + 0.24 * s, y, 0.17 * s), ...rect(x - 0.24 * s, y - 0.16 * s, 0.5 * s, 0.16 * s)];
const bone = (x, y, len, r, up = false) => { const e = [[0, r * 0.7], [0, -r * 0.7], [len, r * 0.7], [len, -r * 0.7]].map(([a, b]) => oval(a, b, r, r, 0, 360, 20)).flat(); return move([...e, ...rect(0, -r * 0.62, len, r * 1.24)], x, y, 1, up ? Math.PI / 2 : 0); };
const leaf = (x, y, l, w, turn) => move([{ pts: [...Array(13)].map((_, i) => [i / 12 * l, Math.sin(i / 12 * Math.PI) * w]).concat([...Array(11)].map((_, i) => [(11 - i) / 12 * l, -Math.sin((11 - i) / 12 * Math.PI) * w])), holes: [] }], x, y, 1, turn);
const ballArt = (s, x, y, r, c = '#ee7b30') => {
  s.add(oval(x, y, r), c, 0).add([...stroke([[x - r * 0.97, y], [x + r * 0.97, y]], r * 0.09, false), ...stroke([[x, y - r * 0.97], [x, y + r * 0.97]], r * 0.09, false), ...arc(x - r * 1.18, y, r * 0.83, r * 0.09, -56, 56), ...arc(x + r * 1.18, y, r * 0.83, r * 0.09, 124, 236)], INK, 1, { edge: 0.1 });
};

const star = (x, y, r) => [{ pts: [...Array(10)].map((_, i) => { const t = Math.PI / 2 + i * Math.PI / 5, q = i % 2 ? r * 0.45 : r; return [x + Math.cos(t) * q, y + Math.sin(t) * q]; }), holes: [] }];

export function cover() {
  const s = new Sheet(), cx = 1.6;
  s.add(rect(0.2, -2.06, 0.05, 4.12), '#16305e', 0);
  // a round window with paper hills in it, each one a layer deeper
  const R = 1.13, cy = 0.35, hills = (y, a, k, ph, c, l) => {
    const top = []; for (let i = 0; i <= 40; i++) { const x = -R + i / 40 * 2 * R; top.push([x, Math.min(y + Math.sin(x * k + ph) * a, Math.sqrt(Math.max(0, R * R - x * x)))]); }
    const in_ = top.filter(([x, h]) => h > -Math.sqrt(Math.max(0, R * R - x * x))), [x0, y0] = in_[0], [x1, y1] = in_[in_.length - 1], from = Math.atan2(y1, x1), to = Math.atan2(y0, x0);
    const rim = [...Array(41)].map((_, i) => { const t = from - i / 40 * (from - to + (from > to ? 0 : 0) + (to > from ? 2 * Math.PI : 0)); return [R * Math.cos(t), R * Math.sin(t)]; });
    s.add([{ pts: [...in_, ...rim].map(([x, h]) => [cx + x, cy + h]), holes: [] }], c, l);
  };
  s.add(oval(cx, cy, R + 0.09), WHITE, 0).add(oval(cx, cy, R), '#ffd36e', 1).add(oval(cx + 0.42, cy + 0.48, 0.29), '#ff6f4e', 2);
  hills(0.12, 0.13, 3.1, 0.6, '#f58ca8', 2); hills(-0.2, 0.12, 3.6, 2.4, '#2f9e83', 3); hills(-0.62, 0.09, 3.2, 4.6, '#1d6f6a', 7);
  for (const [x, w, h] of [[-0.62, 0.26, 0.5], [-0.3, 0.22, 0.78], [0.02, 0.3, 0.6], [0.4, 0.24, 0.4]]) {
    s.add(rect(cx + x, -0.42, w, h + 0.1), WHITE, 5);
    for (let i = 0; i < Math.floor(h / 0.19); i++) for (const k of [0.22, 0.6]) s.add(rect(cx + x + w * k, -0.16 + i * 0.18, w * 0.18, 0.08), '#2b57a5', 6, { edge: 0 });
  }
  s.add(text('AHMAD', cx, -1.38, 0.52), WHITE, 1).add(text('HOESIN', cx, -1.86, 0.44), '#f6b93b', 1);
  return { color: '#2b57a5', art: s };
}

// What is left on the table after cutting the book. Everything slides off when the book opens.
export function desk() {
  const lay = (x, y, turn, draw) => { const s = new Sheet(); draw(s); const m = s.mesh(), g = new THREE.Group(); m.matrixAutoUpdate = true; m.rotation.x = -Math.PI / 2; g.add(m); g.position.set(x, 0.004, y); g.rotation.y = turn; g.userData = { x, y, turn }; return g; };
  return [
    lay(2.42, -1.28, -0.5, p => [-1, 1].forEach((k, i) => { // scissors
      p.add(move(poly([-0.075, -0.12], [0.075, -0.12], [0.06, 0.5], [0, 1.02], [-0.03, 1.0]), 0, 0, 1, k * 0.2), i ? '#eef2fa' : '#cdd6e6', i * 2, { edge: 0.1 });
      p.add([...move(ring(0, -0.55, 0.22, 0.075, 0.29), 0, 0, 1, k * 0.36), ...move(rect(-0.05, -0.31, 0.1, 0.26), 0, 0, 1, k * 0.28)], '#1d6f6a', i * 2, { thick: 0.03 });
      if (i) p.add(oval(0, 0, 0.05), INK, 3);
    })),
    lay(-2.35, 0.55, -0.42, p => { // pencil
      p.add(rect(-0.1, -0.72, 0.2, 1.3), '#f6b93b', 0, { thick: 0.09, edge: 0.15 }).add(rect(-0.035, -0.72, 0.07, 1.3), '#ffd36e', 4, { edge: 0.1 });
      p.add(poly([-0.1, 0.58], [0.1, 0.58], [0, 0.92]), '#ffe3c2', 0, { thick: 0.07 }).add(poly([-0.032, 0.812], [0.032, 0.812], [0, 0.92]), INK, 3.4);
      p.add(rect(-0.105, -0.83, 0.21, 0.12), '#cdd6e6', 0, { thick: 0.1 }).add(rect(-0.1, -1.0, 0.2, 0.18, 0.05), '#f58ca8', 0, { thick: 0.09 });
    }),
    lay(-1.72, -1.98, 0.5, p => p.add(star(0, 0, 0.24), '#ffd36e')),
    lay(-2.35, -1.2, 1.1, p => p.add(poly([-0.24, -0.16], [0.26, -0.1], [-0.05, 0.24]), '#2f9e83')),
    lay(2.3, 0.35, 0.7, p => ballArt(p, 0, 0, 0.27)),
    lay(2.45, 1.35, 2.2, p => p.add(bone(-0.24, 0, 0.5, 0.075), WHITE)),
    lay(-2.05, 1.95, 0.9, p => p.add(leaf(-0.25, 0, 0.55, 0.11, 0), '#1d6f6a').add(leaf(-0.2, 0, 0.45, 0.02, 0), '#8ad6bb', 1)),
    lay(1.15, -2.42, 0.2, p => p.add(poly([-0.3, -0.06], [0.28, -0.1], [0.33, 0.02], [-0.26, 0.1]), '#5f3f9c')),
    lay(1.75, 2.35, -0.4, p => p.add(oval(0, 0, 0.2, 0.2, 10, 190), '#f58ca8')),
    lay(-0.5, 2.5, 0.3, p => p.add(poly([-0.2, -0.05], [0.24, -0.09], [0.2, 0.06]), '#8cc8ec')),
  ];
}

// 1. Hello
function hello(extra) {
  const s = new Spread('#2f9e83');
  s.print(p => {
    p.add(oval(0, -0.3, 2.75, 1.45), '#3db195', 0);
    for (let i = 0; i < 46; i++) { const a = rnd() * 6.3, r = 0.5 + rnd() * 0.5; p.add(leaf(Math.cos(a) * 2.75 * r, -0.3 + Math.sin(a) * 1.4 * r, 0.12 + rnd() * 0.1, 0.02, 1.2 + rnd() * 0.7), rnd() > 0.5 ? '#1f7f6c' : '#8ad6bb', 1, { edge: 0.1 }); }
  });
  s.vfold(1.45, 76, 1, p => {
    p.add([{ pts: [[-2.5, -0.12], [2.5, -0.12], [2.5, 0.35], ...oval(1.55, 0.35, 0.95, 0.75, 0, 150, 18)[0].pts, ...oval(-0.2, 0.55, 1.15, 0.98, 25, 165, 18)[0].pts, ...oval(-1.7, 0.35, 0.8, 0.6, 40, 180, 18)[0].pts], holes: [] }], '#1d6f6a', 0);
    p.add(cloud(-1.65, 1.32, 1.25), WHITE, 1).add(cloud(1.75, 1.42, 0.95), WHITE, 1);
    p.add(rect(-1.67, 0.7, 0.03, 0.5), '#cfe9df', 0).add(rect(1.72, 0.8, 0.03, 0.5), '#cfe9df', 0);
    p.add([...oval(0.75, 1.72, 0.36), ...rect(0.73, 0.9, 0.04, 0.6)], '#ff6f4e', -1);
  });
  s.vfold(0.5, 80, 1, p => {
    p.add(rect(-2.12, -0.12, 4.24, 0.24), '#f6b93b', 0).add(text('AHMAD', 0, 0.06, 1.18, 0.5, 0.015), '#f6b93b', 0, { thick: 0.05 }).add(text('AHMAD', 0.0, 0.1, 1.18, 0.5, 0.015), WHITE, 2.4, { thick: 0.03 });
  });
  s.vfold(-0.75, 80, 1, p => {
    p.add(rect(-1.9, -0.12, 3.8, 0.22), '#c93f35', 0).add(text('HOESIN', 0, 0.05, 0.82, 0.5, 0.012), '#c93f35', 0, { thick: 0.05 }).add(text('HOESIN', 0, 0.085, 0.82, 0.5, 0.012), '#ffd9c9', 2.4, { thick: 0.03 });
  });
  // the things the next pages are about
  s.flap(-2.42, -1.15, p => { // laptop
    p.add(rect(-0.42, 0, 0.84, 0.58, 0.05), '#dfe6f3', 0).add(rect(-0.36, 0.07, 0.72, 0.45), INK, 1);
    p.add(bone(-0.24, 0.38, 0.2, 0.035), '#ff6f4e', 2).add(bone(-0.24, 0.26, 0.34, 0.035), '#f6b93b', 2).add(bone(-0.24, 0.14, 0.12, 0.035), '#7ec4e8', 2);
  });
  s.flat.add(rect(-2.87, -1.61, 0.9, 0.44, 0.04), '#c4cee2', 2).add(rect(-2.79, -1.41, 0.74, 0.18), '#98a6c4', 3);
  s.flap(2.45, -0.95, p => ballArt(p, 0, 0.3, 0.3));
  s.flap(2.62, 1.3, p => { p.add(rect(-0.3, 0, 0.6, 0.62), '#f58ca8', 0).add(poly([-0.38, 0.6], [0.38, 0.6], [0, 0.98]), '#c93f35', 1).add(rect(-0.08, 0, 0.17, 0.3), INK, 1).add([...rect(-0.21, 0.36, 0.12, 0.14), ...rect(0.1, 0.36, 0.12, 0.14)], '#ffe08a', 1); });
  s.flap(-2.68, 1.25, p => { p.add(rect(-0.03, 0, 0.06, 0.5), '#7a4a2b', 0); for (const [x, y, r] of [[-0.14, 0.5, 0.2], [0.15, 0.55, 0.22], [0, 0.78, 0.22]]) p.add(oval(x, y, r), '#8ad6bb', 1); });
  s.flap(-1.1, -1.55, p => { for (const [t, c] of [[2.2, '#f6b93b'], [1.57, '#ffd36e'], [0.95, '#f6b93b']]) p.add(leaf(0, 0, 0.42, 0.07, t), c, t === 1.57 ? 1 : 0); });
  s.flap(1.35, -1.5, p => { for (const t of [2.3, 1.57, 0.85]) p.add(leaf(0, 0, 0.36, 0.06, t), '#f58ca8', t === 1.57 ? 1 : 0); });
  // a wheel, half hidden inside the page: turning it moves the sun
  extra.wheel = s.strip(1.62, -2.1, -0.02, p => {
    p.add([{ pts: [...Array(120)].map((_, i) => { const a = i / 120 * Math.PI * 2, r = 0.56 + Math.cos(a * 20) * 0.018; return [Math.cos(a) * r, Math.sin(a) * r]; }), holes: [] }], HANDLE, 0, { thick: 0.014 });
    for (let i = 0; i < 4; i++) p.add(move(text('TURN', 0, -0.42, 0.15), 0, 0, 1, i * Math.PI / 2), WHITE, 0.7, { edge: 0, thick: 0.004 }).add(move(star(0, -0.4, 0.075), 0, 0, 1, (i + 0.5) * Math.PI / 2), '#ffd36e', 0.7, { edge: 0, thick: 0.004 });
  });
  return s;
}

// 2. Sceleton: the deadlines are bones, as in the real extension
function sceleton(extra) {
  const s = new Spread('#f3f6fd');
  const COLORS = { late: '#a83232', today: '#e5563f', soon: '#efb03f', later: '#7fa3df', done: '#cbd7f0' }, len = [0.72, 0.95, 0, 1.2, 0.6, 0, 0, 0.82, 0, 0.55];
  s.print(p => {
    for (let i = 0; i < 15; i++) p.add(rect(-3.0 + i * 0.41, -2.0, 0.012, 4.0), '#d9e2f5', 0, { edge: 0 });
    for (let i = 0; i < 10; i++) p.add(rect(-3.0, -1.95 + i * 0.41, 6.0, 0.012), '#d9e2f5', 0, { edge: 0 });
  });
  s.vfold(1.35, 78, 1, p => { // a wall calendar
    p.add(rect(-2.45, -0.12, 4.9, 2.0, 0.06), '#233a78', 0).add(rect(-2.45, 1.5, 4.9, 0.42, 0.05), '#e5563f', 1);
    for (let i = -5; i <= 5; i++) if (i) p.add(ring(i * 0.44, 1.93, 0.07, 0.025), '#c9d3ea', 2);
    for (let r = 0; r < 3; r++) for (let c = 0; c < 10; c++) {
      const x = -2.3 + c * 0.47, late = r === 1 && c === 3;
      p.add(rect(x, 0.98 - r * 0.46, 0.38, 0.38, 0.03), late ? '#efb03f' : r === 0 && c < 4 ? '#1b2e63' : '#4a68b8', 1);
      if (r === 0 && c < 4) p.add([...stroke([[x + 0.1, 1.08], [x + 0.28, 1.26]], 0.035), ...stroke([[x + 0.1, 1.26], [x + 0.28, 1.08]], 0.035)], '#e5563f', 2, { edge: 0 });
    }
  });
  // the skeleton that lives in the spine
  const sk = s.vfold(0.35, 84, 1, p => {
    const b = '#fffdf8';
    p.add(rect(-0.05, -0.12, 0.1, 1.2), b, 0);
    for (const [y, w] of [[0.88, 0.42], [0.7, 0.46], [0.52, 0.42], [0.35, 0.32]]) p.add([...arc(0, y - 0.1, w, 0.075, 12, 168, 0.17)], b, 1);
    p.add([...oval(-0.17, 0.08, 0.2, 0.14), ...oval(0.17, 0.08, 0.2, 0.14)], b, 1).add([...oval(-0.17, 0.08, 0.08, 0.05), ...oval(0.17, 0.08, 0.08, 0.05)], '#233a78', 2, { edge: 0 });
    p.add(rect(-0.5, 0.98, 1.0, 0.085, 0.04), b, 2);
    p.add([...oval(0, 1.56, 0.42, 0.38), ...rect(-0.23, 1.12, 0.46, 0.25, 0.07)], b, 3);
    p.add([...oval(-0.16, 1.54, 0.115, 0.125), ...oval(0.16, 1.54, 0.115, 0.125), ...poly([-0.045, 1.33], [0.045, 1.33], [0, 1.42])], '#233a78', 4, { edge: 0 });
    for (let i = -2; i <= 2; i++) p.add(rect(i * 0.085 - 0.011, 1.13, 0.022, 0.13), '#233a78', 4, { edge: 0 });
    p.add([...oval(-0.13, 1.57, 0.03), ...oval(0.19, 1.57, 0.03)], '#ffd36e', 5, { edge: 0 });
  });
  const limb = (a, b) => p => p.add([...bone(0, 0, a, 0.055), ...move(bone(0, 0, b, 0.05), a + 0.05, 0, 1, 1.25)], '#fffdf8', 0).add(move([...oval(0, 0, 0.1), ...[-0.5, -0.1, 0.3, 0.7].flatMap(t => stroke([[0, 0], [Math.cos(t) * 0.22, Math.sin(t) * 0.22]], 0.045))], a + 0.05 + Math.cos(1.25) * (b + 0.1), Math.sin(1.25) * (b + 0.1), 1, 1.25), '#fffdf8', 1);
  const wave = s.on(sk[1], limb(0.4, 0.45), 3); wave.inner.position.set(0.5, 1.0, 0); wave.inner.rotation.z = 0.35;
  const hold = s.on(sk[0], p => {
    p.add([...bone(0, 0, 0.42, 0.055), ...move(bone(0, 0, 0.4, 0.05), 0.46, 0, 1, 1.35)], '#fffdf8', 0);
    p.add(ring(0.55, 0.68, 0.27, 0.06), '#e5563f', 1).add(oval(0.55, 0.68, 0.22), WHITE, 1).add([...stroke([[0.55, 0.68], [0.55, 0.83]], 0.035), ...stroke([[0.55, 0.68], [0.64, 0.63]], 0.035)], INK, 2, { edge: 0 }).add([...oval(0.36, 0.92, 0.09), ...oval(0.74, 0.92, 0.09)], '#e5563f', 0);
  }, 3); hold.inner.position.set(-0.5, 1.0, 0); hold.inner.scale.x = -1; hold.inner.rotation.z = -0.25;
  // the coming days, one bone each. A bone is cut in every colour it can have, main.js shows the right one
  const today = [], bones = len.map((l, i) => {
    const x = -2.6 + i * 0.578, label = i ? String(26 + i > 30 ? i - 4 : 26 + i) : '!';
    s.flat.add(rect(x - 0.2, -0.82, 0.4, 0.4, 0.05), '#cbd7f0', 1).add(text(label, x, -0.7, 0.18), '#233a78', 2, { edge: 0, thick: 0.004 });
    if (i) today[i] = s.strip(x, -0.82, 0.045, p => p.add(rect(-0.2, 0, 0.4, 0.4, 0.05), COLORS.today, 0).add(text(label, 0, 0.12, 0.18), WHITE, 1, { edge: 0, thick: 0.004 }));
    return l && { i, cuts: Object.fromEntries((i ? ['today', 'soon', 'later', 'done'] : ['late']).map(k => [k, s.flap(x, -0.36, p => p.add(bone(0, 0.09, l - 0.1, 0.095, true), COLORS[k], 0), { from: 0.4 + i * 0.03 })])) };
  }).filter(Boolean);
  // the tab that sticks out of the page, with the rest of its strip hidden inside
  extra.tab = s.strip(1.62, -2.1, -0.02, p => p.add(rect(-0.36, -0.42, 0.72, 1.26, 0.07), HANDLE, 0, { thick: 0.014 }).add(text('PULL', 0, -0.26, 0.19), WHITE, 0.7, { edge: 0, thick: 0.004 }).add(poly([-0.07, -0.31], [0, -0.38], [0.07, -0.31]), WHITE, 0.7, { edge: 0, thick: 0.004 }));
  extra.today = today; extra.clock = hold;
  extra.wave = wave; extra.bones = bones; extra.skeleton = sk;
  return s;
}

// 3. Dropdone: a paper Mac with a list that drops out of the menu bar
function dropdone(extra) {
  const s = new Spread('#ffb35c');
  s.print(p => {
    p.add(rect(-2.9, -1.9, 5.8, 3.75, 0.1), '#ffc67f', 0);
    p.add(rect(-1.45, -1.5, 2.55, 0.92, 0.09), '#f4eee9', 1);
    for (let r = 0; r < 4; r++) for (let c = 0; c < 11 - (r === 3 ? 6 : 0); c++) { const wide = r === 3 && c === 2; p.add(rect(-1.37 + (c + (r === 3 && c > 2 ? 4 : 0)) * 0.22, -0.8 - r * 0.205, wide ? 1.05 : 0.185, 0.165, 0.03), rnd() > 0.93 ? '#ff6f4e' : WHITE, 2); }
    p.add(oval(1.62, -1.05, 0.21, 0.32), '#f4eee9', 1).add(rect(1.6, -0.92, 0.04, 0.12, 0.02), '#c9b8ac', 2);
  });
  const mac = s.vfold(0.75, 86, 1, p => {
    p.add(rect(-0.5, -0.12, 1.0, 0.5), '#e4d8d0', -2).add(rect(-1.9, 0.26, 3.8, 2.3, 0.12), '#f4eee9', 0, { thick: 0.05 }).add(rect(-1.8, 0.42, 3.6, 2.04, 0.05), '#5b3f8f', 2.4);
    const clip = (pts, c, l) => p.add([{ pts: [[-1.8, 0.42], [1.8, 0.42], ...pts], holes: [] }], c, l);
    p.add(oval(-0.75, 1.55, 0.42), '#ffd36e', 3.4);
    const wavy = (y, a, k, ph) => [...Array(25)].map((_, i) => { const x = 1.8 - i * 0.15; return [x, y + Math.sin(x * k + ph) * a]; });
    clip(wavy(1.42, 0.16, 1.7, 0.4), '#d9527c', 4.4); clip(wavy(1.1, 0.18, 2.1, 2.2), '#f07a5a', 5.4); clip(wavy(0.76, 0.12, 2.6, 4), '#7a2f63', 6.4);
    p.add(rect(-1.8, 2.27, 3.6, 0.19, 0.03), '#fdf3ec', 7.4);
    p.add([...oval(-1.68, 2.365, 0.045), ...rect(-1.52, 2.34, 0.26, 0.05, 0.02), ...rect(-1.18, 2.34, 0.2, 0.05, 0.02), ...rect(-0.9, 2.34, 0.22, 0.05, 0.02), ...rect(1.42, 2.34, 0.28, 0.05, 0.02), ...oval(1.3, 2.365, 0.035)], '#5b3f8f', 8.4, { edge: 0 });
    p.add(rect(0.42, 2.285, 0.42, 0.16, 0.07), '#ff6f4e', 8.4);
  });
  // the list itself hangs a little in front of the screen
  const names = ['Fix the bug', 'Write the test', 'Read the diff', 'Take a break'];
  const panel = s.on(mac[1], p => p.add(rect(0.1, 0.72, 1.5, 1.5, 0.09), '#fdf3ec', 0).add(poly([0.55, 2.2], [0.71, 2.2], [0.63, 2.29]), '#fdf3ec', 0), 12);
  const rows = names.map((n, i) => {
    const y = 1.87 - i * 0.345;
    const row = s.on(mac[1], p => p.add(rect(-0.68, -0.13, 1.36, 0.28, 0.07), ['#f07a5a', '#d9527c', '#8a5bb5', '#5b3f8f'][i], 0).add(ring(-0.52, 0.01, 0.075, 0.022), WHITE, 1, { edge: 0 }).add(text(n, -0.38, -0.05, 0.118, 0), WHITE, 1, { edge: 0, thick: 0.006 }), 13.4);
    const tick = s.on(mac[1], p => p.add(stroke([[-0.58, 0.02], [-0.53, -0.04], [-0.43, 0.09]], 0.045), WHITE, 0).add(rect(-0.4, 0, 0.92, 0.018), WHITE, 0, { edge: 0 }), 15.4);
    for (const q of [row, tick]) q.inner.position.set(0.85, y, 0);
    tick.inner.visible = false;
    return { row, tick };
  });
  const digits = [0, 1, 2, 3, 4].map(n => { const d = s.on(mac[1], p => p.add(text(String(n), 0.63, 2.318, 0.125), WHITE, 0, { edge: 0, thick: 0.006 }), 9.6); d.inner.visible = n === 4; return d; });
  s.flap(-2.45, -0.15, p => { p.add(ring(0.27, 0.27, 0.17, 0.06), '#5b3f8f', 0).add(rect(-0.26, 0, 0.52, 0.56, 0.05), '#5b3f8f', 1).add(rect(-0.26, 0.3, 0.52, 0.1), '#ffd36e', 2); for (const [x, h] of [[-0.12, 0.2], [0.05, 0.3]]) p.add(stroke([...Array(8)].map((_, i) => [x + Math.sin(i * 0.9) * 0.03, 0.64 + i / 7 * h]), 0.035), WHITE, 0); });
  s.flap(2.4, 0.05, p => { p.add(poly([-0.2, 0], [0.2, 0], [0.26, 0.38], [-0.26, 0.38]), '#d9527c', 1); for (const [t, l] of [[0.7, 0.55], [1.1, 0.75], [1.57, 0.85], [2.05, 0.75], [2.5, 0.52]]) p.add(leaf(0, 0.34, l, 0.085, t), t === 1.57 ? '#1d6f6a' : '#2f9e83', 0); });
  Object.assign(extra, { rows, digits, panel });
  return s;
}

// 4. Open source: a town where every lit window is a merged change
export const HOUSES = [
  ['pipx', 3, -2.5, 0.2, 0.74, 1.3, '#e5563f'], ['rust-url', 1, -1.72, 0.55, 0.6, 1.62, '#3a7bd5'], ['trybuild', 1, -1.05, 0.05, 0.62, 1.02, '#f0a63a'], ['delta', 1, -0.42, 0.62, 0.5, 1.45, '#d9527c'],
  ['openchamber', 2, 0.5, 0.15, 0.84, 1.18, '#2f9e83'], ['mermaid', 1, 1.22, 0.6, 0.6, 1.7, '#f58ca8'], ['zip2', 1, 1.85, 0.1, 0.52, 0.98, '#7fa3df'], ['waveform', 4, 2.5, 0.5, 0.76, 1.4, '#ef8a4c'],
  ['dill', 1, -2.0, -1.0, 0.56, 0.72, '#7ec9a8'], ['skill-scanner', 1, 1.75, -1.05, 0.86, 0.76, '#a77bd0'], ['fallow', 1, -0.72, -0.98, 0.54, 0.76, '#e2b04a'], ['compiler-explorer', 1, 0.82, -1.35, 0.92, 0.74, '#5fb3c9'],
  ['insta', 1, -2.35, -1.72, 0.54, 0.72, '#e88f7a'], ['flyline', 2, -1.5, -1.78, 0.6, 0.72, '#8fb8e8'], ['opencodex', 1, 1.78, -1.78, 0.74, 0.72, '#d98ab0'], ['unifi-mcp', 2, 2.56, -1.7, 0.68, 0.74, '#6fbf8f'], ['cron-parser', 1, -0.64, -1.88, 0.68, 0.7, '#e9a15f'],
  ['mikro-orm', 1, -2.62, -1.0, 0.64, 1.02, '#d97a6c'], ['handlebars', 2, 2.6, -1.0, 0.7, 1.0, '#e6b85c'], ['umami', 1, 0.52, -2.0, 0.58, 0.62, '#e0705a'], ['borg-ui', 1, 1.12, -1.98, 0.52, 0.6, '#7fa3df'], ['partytown', 2, -1.36, -1.02, 0.62, 0.86, '#c58be0'],
  ['defectdojo', 1, 1.82, 0.74, 0.54, 1.72, '#4fb3a5'], ['repowise', 1, -1.06, 0.78, 0.54, 1.76, '#c9657f'], ['otari', 1, 0.42, 0.78, 0.5, 1.8, '#6f9fd8'], ['academic', 1, -2.36, 0.8, 0.54, 1.86, '#d8a24a'], ['co-op', 1, 0.97, 0.88, 0.46, 2.12, '#8f9ee0'],
];
function town(extra) {
  const s = new Spread('#2a3a70'), LIT = '#ffd773';
  s.print(p => {
    p.add(rect(-3.0, -0.62, 6.0, 0.5), '#1b2750', 0); for (let i = 0; i < 12; i++) p.add(rect(-2.9 + i * 0.5, -0.39, 0.26, 0.035), '#ffd773', 1, { edge: 0 });
    p.add(rect(-0.25, -2.05, 0.5, 1.43), '#1b2750', 0); for (let i = 0; i < 4; i++) p.add(rect(-0.09, -1.95 + i * 0.36, 0.035, 0.2), '#ffd773', 1, { edge: 0 });
    for (let i = 0; i < 5; i++) p.add(rect(0.33 + i * 0.1, -0.6, 0.055, 0.46), '#dfe6f7', 1, { edge: 0 });
    p.add([...rect(-2.95, -1.95, 2.55, 1.2, 0.1), ...rect(0.4, -1.95, 2.55, 1.2, 0.1)], '#2f5a78', 0);
  });
  s.vfold(1.5, 76, 1, p => { // hills, moon and stars
    p.add([{ pts: [[-2.7, -0.12], [2.7, -0.12], [2.7, 0.9], [2.1, 1.35], [1.5, 1.0], [0.7, 1.75], [0, 1.25], [-0.8, 1.7], [-1.5, 1.05], [-2.2, 1.5], [-2.7, 1.0]], holes: [] }], '#1d2b5c', 0);
    p.add(oval(-1.15, 2.05, 0.34), '#fff1c4', -1, { glow: 0.75 }).add([...oval(-1.25, 2.12, 0.07), ...oval(-1.02, 1.97, 0.05), ...oval(-1.08, 2.2, 0.035)], '#ecd9a0', 0, { edge: 0, glow: 0.6 }).add(rect(-1.165, 1.3, 0.03, 0.5), '#3a4d8f', -1);
    for (const [x, y, r] of [[0.75, 2.2, 0.09], [1.75, 1.95, 0.065], [-2.25, 2.1, 0.07]]) p.add([{ pts: [...Array(10)].map((_, i) => { const a = i * Math.PI / 5 + Math.PI / 2, q = i % 2 ? r * 0.45 : r; return [x + Math.cos(a) * q, y + Math.sin(a) * q]; }), holes: [] }], '#fff1c4', 0, { glow: 0.8 }).add(rect(x - 0.008, y - 0.8, 0.016, 0.74), '#3a4d8f', -1);
  });
  const lights = [], houses = HOUSES.map(([name, fixes, x, y, w, h, c], n) => {
    let glowing;
    const piece = s.flap(x, y, p => {
      const hw = w / 2, size = Math.min(0.15, (w - 0.17) / width(name)), kind = n % 4;
      p.add(rect(-hw, 0, w, h), c, 0);
      if (kind === 0) p.add(poly([-hw - 0.06, h - 0.02], [hw + 0.06, h - 0.02], [0, h + 0.36]), '#f3e4d3', 1);
      else if (kind === 1) p.add([...rect(-hw - 0.04, h - 0.04, w + 0.08, 0.09), ...rect(-0.02, h, 0.035, 0.34)], '#f3e4d3', 1).add(oval(0, h + 0.36, 0.04), '#ff6f4e', 2, { glow: 0.8 });
      else if (kind === 2) p.add([...rect(-hw - 0.04, h - 0.04, w + 0.08, 0.1), ...[0, 1, 2, 3].flatMap(i => rect(-hw + i * w / 3.6, h + 0.05, w / 7, 0.1))], '#f3e4d3', 1);
      else p.add(oval(0, h - 0.02, hw * 0.92, hw * 0.75, 0, 180), '#f3e4d3', 1);
      p.add(rect(-hw + 0.03, h - 0.34, w - 0.06, 0.23, 0.03), WHITE, 1).add(text(name, 0, h - 0.27, size), INK, 2, { edge: 0, thick: 0.006 });
      // lit windows are merged changes, the dark ones belong to everybody else
      const cols = w > 0.7 ? 3 : 2, rows = Math.max(1, Math.floor((h - 0.72) / 0.27)), all = [];
      for (let r = 0; r < rows; r++) for (let k = 0; k < cols; k++) all.push([-hw + w * (k + 0.5) / cols - 0.07 + (h < 0.8 ? (k ? 0.035 : -0.035) * (cols === 2) : 0), h - (h < 0.8 ? 0.56 : 0.6) - r * 0.27]);
      const lit = new Set([...Array(fixes)].map((_, i) => (i * 2 + n + Math.floor(i * 2 / all.length)) % all.length));
      p.add(all.flatMap(([a, b]) => rect(a, b, 0.14, 0.17)), '#1b2750', 1, { edge: 0.2 }); glowing = all.filter((_, i) => lit.has(i));
      p.add(rect(-0.06, 0, 0.12, h < 0.8 ? 0.2 : 0.25, 0.02), '#7d4630', 2);
    }, { from: 0.3 + (n % 5) * 0.06 });
    for (const [a, b] of glowing) lights.push(s.on(piece, p => p.add(rect(a, b, 0.14, 0.17), LIT, 0.5, { glow: 1, edge: 0.2 })));
    piece.name = name; return piece;
  });
  for (const [x, y, k] of [[-2.98, -1.42, 0.7], [0.42, -1.02, 0.6], [-0.33, -1.02, 0.5], [2.95, -0.05, 0.8], [-2.98, 0.0, 0.9]])
    s.flap(x, y, p => p.add(rect(-0.03, 0, 0.06, 0.24 * k), '#6b4632', 0).add(poly([-0.24 * k, 0.16 * k], [0.24 * k, 0.16 * k], [0, 0.6 * k]), '#2f8f78', 1).add(poly([-0.18 * k, 0.38 * k], [0.18 * k, 0.38 * k], [0, 0.76 * k]), '#49ad92', 2));
  extra.houses = houses; extra.lights = lights;
  return s;
}

// 5. About: the court, one page long
function court(extra) {
  const s = new Spread('#e2a35f');
  s.print(p => {
    for (let i = 0; i < 9; i++) p.add(rect(-3.05, -2.08 + i * 0.465, 6.1, 0.225), i % 2 ? '#dc9a54' : '#e8ad6c', 0, { edge: 0, thick: 0.004 });
    const w = (o) => p.add(o, WHITE, 1, { edge: 0, thick: 0.005 });
    w(ring(0, 0.62, 2.45, 0.05, 2.2).map(o => ({ pts: o.pts.map(([x, y]) => [x, Math.min(1.7, y)]), holes: o.holes.map(h => h.map(([x, y]) => [x, Math.min(1.65, y)])) })));
    p.add(rect(-0.72, -0.35, 1.44, 2.05), '#c93f35', 1, { edge: 0, thick: 0.005 });
    p.add([...rect(-0.75, -0.38, 0.05, 2.1), ...rect(0.7, -0.38, 0.05, 2.1), ...rect(-0.75, -0.38, 1.5, 0.05), ...arc(0, -0.36, 0.7, 0.05, 180, 360)], WHITE, 2, { edge: 0, thick: 0.005 });
  });
  s.vfold(1.5, 80, 1, p => p.add(rect(-2.5, -0.12, 5.0, 0.62), '#174f58', 2));
  extra.crowd = s.vfold(1.55, 80, 1, p => { // the crowd, two rows of paper heads
    const skin = ['#8d5a3b', '#c98d5e', '#e8b98f', '#5f3b28'], shirt = ['#2b57a5', '#f6b93b', '#2f9e83', '#d9527c', WHITE];
    for (let r = 1; r >= 0; r--) for (let i = 0; i < 11; i++) {
      const x = -2.25 + i * 0.45 + (r ? 0.2 : 0), y = 0.55 + r * 0.42 + rnd() * 0.09; if (x > 2.35) continue;
      p.add(rect(x - 0.18, y - 0.5, 0.36, 0.42, 0.12), shirt[(i * 2 + r) % 5], r ? -2 : 0).add(oval(x, y + 0.06, 0.135), skin[(i * 3 + r) % 4], r ? -1 : 1).add(oval(x, y + 0.09, 0.142, 0.13, 0, 180), INK, r ? 0 : 2, { edge: 0.1 });
      if ((i + r) % 3 === 0) p.add([...stroke([[x - 0.15, y - 0.15], [x - 0.25, y + 0.25]], 0.075), ...stroke([[x + 0.15, y - 0.15], [x + 0.25, y + 0.25]], 0.075)], skin[(i * 3 + r) % 4], r ? -1 : 1);
    }
  });
  extra.hoop = s.vfold(0.95, 87, 1, p => { // the hoop
    p.add(rect(-0.1, -0.12, 0.2, 1.5), INK, 0).add(rect(-0.82, 1.18, 1.64, 1.12, 0.06), WHITE, 1, { thick: 0.04 });
    p.add([{ pts: rect(-0.72, 1.28, 1.44, 0.92)[0].pts, holes: [rect(-0.67, 1.33, 1.34, 0.82)[0].pts] }, { pts: rect(-0.3, 1.42, 0.6, 0.46)[0].pts, holes: [rect(-0.25, 1.47, 0.5, 0.36)[0].pts] }], '#c93f35', 3, { edge: 0 });
  });
  s.float(1.36, p => p.add(ring(0, 0.52, 0.31, 0.055), '#ee6a2c', 0, { thick: 0.04 }).add(rect(-0.07, 0.8, 0.14, 0.16), '#ee6a2c', 0, { thick: 0.04 }));
  s.flap(-2.3, 0.45, p => { // scoreboard
    p.add([...rect(-0.42, 0, 0.07, 0.75), ...rect(0.35, 0, 0.07, 0.75)], INK, 0).add(rect(-0.6, 0.6, 1.2, 0.86, 0.06), '#174f58', 1).add(text('SHOTS', 0, 1.22, 0.15), '#ffd36e', 2, { edge: 0, thick: 0.006 }).add([...rect(-0.48, 0.7, 0.44, 0.44, 0.03), ...rect(0.04, 0.7, 0.44, 0.44, 0.03)], INK, 2);
  });
  const digit = (x) => [...Array(10)].map((_, n) => { const m = s.flap(-2.3 + x, 0.45, p => p.add(text(String(n), 0, 0.8, 0.32), '#ffb35c', 3, { edge: 0, glow: 0.4 })); m.mesh.visible = n === 0; return m; });
  extra.score = [digit(-0.26), digit(0.26)];
  s.flap(2.35, 0.3, p => { // the captain's shirt on a stand
    p.add(rect(-0.03, 0, 0.06, 0.5), INK, 0).add([{ pts: [[-0.36, 0.4], [0.36, 0.4], [0.33, 1.0], [0.4, 1.3], [0.2, 1.38], [0.1, 1.24], [-0.1, 1.24], [-0.2, 1.38], [-0.4, 1.3], [-0.33, 1.0]], holes: [] }], '#2b57a5', 1).add(text('C', 0, 0.62, 0.42), '#ffd36e', 2).add([...rect(-0.35, 0.44, 0.7, 0.05)], '#ffd36e', 2);
  });
  return s;
}

// 6. The letter
function letter(extra) {
  const s = new Spread('#c93f35');
  s.print(p => {
    for (let i = 0; i < 34; i++) { const x = -2.8 + (i % 9) * 0.7, y = -1.75 + Math.floor(i / 9) * 1.12 + (i % 2) * 0.4; if (y < 1.9) p.add(move(rect(-0.09, -0.02, 0.18, 0.045, 0.02), x, y, 1, i * 1.1), i % 3 ? '#e0594b' : '#f6b93b', 0, { edge: 0.1 }); }
  });
  extra.envelope = s.vfold(0.75, 78, 1, p => { // the letter sticking out of the envelope
    p.add(rect(-1.5, -0.1, 3.0, 2.55, 0.03), WHITE, 0);
    p.add([...text('HIRE', -0.09, 1.96, 0.34, 1), ...text('THE', 0.09, 1.96, 0.34, 0)], INK, 1, { edge: 0, thick: 0.01 }).add(text('INTERN', 0, 1.42, 0.56), '#c93f35', 1, { edge: 0, thick: 0.016 });
  });
  s.vfold(0.25, 78, 1, p => {
    p.add([{ pts: [[-1.85, -0.12], [1.85, -0.12], [1.85, 1.35], [0, 0.55], [-1.85, 1.35]], holes: [] }], '#f7a1b5', 0);
    p.add([{ pts: [[-1.85, -0.12], [1.85, -0.12], [0, 0.85]], holes: [] }], '#fbc3cf', 1).add([{ pts: [[-0.27, 0.46], ...oval(0, 0.5, 0.27, 0.27, 0, 360, 22)[0].pts], holes: [] }], '#f6b93b', 3).add(text('A', 0, 0.36, 0.3), '#a83232', 4);
  });
  s.flap(-2.45, -0.55, p => { // letter box
    p.add(rect(-0.05, 0, 0.1, 0.62), INK, 0).add([...rect(-0.34, 0.55, 0.68, 0.42), ...oval(0, 0.96, 0.34, 0.26, 0, 180)], '#2b57a5', 1).add(rect(-0.2, 0.82, 0.4, 0.07, 0.02), INK, 2, { edge: 0 }).add([...rect(0.36, 0.72, 0.05, 0.42), ...rect(0.36, 1.0, 0.24, 0.16)], '#f6b93b', 2);
  });
  s.flap(2.4, -0.5, p => { for (const [x, h, c] of [[-0.2, 0.62, '#f6b93b'], [0.05, 0.88, '#fbc3cf'], [0.28, 0.55, '#f6b93b']]) { p.add(stroke([[0, 0], [x * 0.5, h * 0.5], [x, h]], 0.04), '#1d6f6a', 0); for (let i = 0; i < 6; i++) p.add(oval(x + Math.cos(i * 1.05) * 0.09, h + Math.sin(i * 1.05) * 0.09, 0.07), c, 1); p.add(oval(x, h, 0.06), WHITE, 2); } });
  return s;
}

export function createSpreads() {
  const extra = {};
  return { extra, spreads: [hello(extra), sceleton(extra), dropdone(extra), town(extra), court(extra), letter(extra)] };
}
