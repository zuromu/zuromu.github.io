import test from 'node:test';
import assert from 'node:assert/strict';
import * as F from '../src/fold.js';

const near = (a, b, m) => assert.ok(Math.abs(a - b) < 1e-9, `${m}: ${a} vs ${b}`);
const angles = [1e-6, 0.3, 1, 2, 3, Math.PI];

test('a V-fold stays rigid and glued at every page angle', () => {
  for (const toward of [1, -1]) for (const beta of [1.0, 1.3, 1.5]) for (const open of angles) for (const right of [0, 0.4]) {
    const left = Math.min(Math.PI, right + open);
    const R = F.vfold(1, right, left, 0.5, beta, toward), L = F.vfold(-1, right, left, 0.5, beta, toward);
    for (const f of [R, L]) { near(F.dot(f.x, f.x), 1, 'x length'); near(F.dot(f.y, f.y), 1, 'y length'); near(F.dot(f.x, f.y), 0, 'square'); }
    for (let i = 0; i < 3; i++) near(R.y[i], L.y[i], 'both halves share one crease');
    const n = F.page(1, right, left).z;
    near(F.dot(R.x, n), 0, 'the glue line lies on the page');
  }
});

test('a V-fold stands straight up in an open book and lies flat in a closed one', () => {
  const open = F.vfold(1, 0, Math.PI, 0, 1.3, 1);
  near(open.y[1], 1, 'upright');
  const shut = F.vfold(1, 0, 0, 0, 1.3, 1);
  near(shut.y[1], 0, 'flat'); near(shut.x[1], 0, 'flat');
});

test('floating sheets and flaps close flat', () => {
  const f = F.float(1, 0, 0, 1.5);
  near(f.o[1], 0, 'flat'); near(f.z[1], 1, 'parallel');
  near(F.flap(1, 0, 0, 1, 0).y[1], 0, 'flap flat');
  near(F.flap(1, 0, Math.PI, 1, 0).y[1], 1, 'flap up');
});
