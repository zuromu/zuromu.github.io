import test from 'node:test';
import assert from 'node:assert/strict';
import * as THREE from 'three';
import { Spread } from '../src/book.js';
import { page, LEAF } from '../src/fold.js';
import { rect } from '../src/paper.js';

// the paper's grain is drawn on a canvas, and there is none here
const pen = new Proxy({}, { get: () => () => {}, set: () => true });
globalThis.document = { createElement: () => ({ getContext: () => pen }) };

test('thick paper never comes out through the back of a turning page', () => {
  const s = new Spread('#fff'), wings = s.vfold(0.5, 80, 1, p => p.add(rect(-2, 0, 4, 1), '#fff', 10, { thick: 0.05 })), v = new THREE.Vector3();
  s.tilt = 0.15;   // near the front of the book the right page lies much higher than the left one
  for (const left of [0.1, 0.33, 0.6, 1, 1.4, 1.7]) {
    s.pose(0, left);
    for (const { mesh, side } of wings) {
      const n = page(side, 0, left).z, at = mesh.geometry.attributes.position;
      for (let i = 0; i < at.count; i++) {
        v.fromBufferAttribute(at, i).applyMatrix4(mesh.matrix); v.y -= side * s.tilt;
        assert.ok(v.x * n[0] + v.y * n[1] + v.z * n[2] > -LEAF / 2, `side ${side}, open ${left}`);
      }
    }
  }
});
