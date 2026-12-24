// The light. While something moves, one ordinary frame is drawn. As soon as the book is still, the same view is
// drawn again and again with the lamp and the sky moved a little each time, and the pictures are averaged.
// That gives real soft shadows and smooth edges without a heavy effect stack, and then rendering stops completely.
import * as THREE from 'three';
import { dress } from './paper.js';

const FLAT = `varying vec2 uvv; void main() { uvv = position.xy * .5 + .5; gl_Position = vec4(position.xy, 0., 1.); }`;
const quad = (fragmentShader, uniforms) => {
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute([-1, -1, 0, 3, -1, 0, -1, 3, 0], 3));
  const m = new THREE.Mesh(g, new THREE.ShaderMaterial({ vertexShader: FLAT, fragmentShader: 'varying vec2 uvv;' + fragmentShader, uniforms, depthTest: false, depthWrite: false, blending: THREE.NoBlending }));
  m.frustumCulled = false;
  const s = new THREE.Scene(); s.add(m); s.u = uniforms;
  return s;
};

// Soft shadows let the graphics chip compare depths. Where it can't (the iPhone simulator), it says "in shadow" everywhere
// without an error, so ask it once with a known answer.
function compares(g) {
  const p = g.createProgram(), add = (type, body) => { const s = g.createShader(type); g.shaderSource(s, '#version 300 es\nprecision highp float; ' + body); g.compileShader(s); g.attachShader(p, s); g.deleteShader(s); };
  add(g.VERTEX_SHADER, 'void main() { gl_Position = vec4(vec2((gl_VertexID << 1) & 2, gl_VertexID & 2) * 2. - 1., 0., 1.); }');
  add(g.FRAGMENT_SHADER, 'uniform highp sampler2DShadow s; out vec4 c; void main() { c = vec4(texture(s, vec3(.5, .5, .2))); }');
  g.linkProgram(p); g.useProgram(p);
  const map = g.createTexture(), out = new Uint8Array(4); g.activeTexture(g.TEXTURE0); g.bindTexture(g.TEXTURE_2D, map);
  g.texImage2D(g.TEXTURE_2D, 0, g.DEPTH_COMPONENT32F, 1, 1, 0, g.DEPTH_COMPONENT, g.FLOAT, new Float32Array([0.5]));
  for (const [k, v] of [[g.TEXTURE_MIN_FILTER, g.NEAREST], [g.TEXTURE_MAG_FILTER, g.NEAREST], [g.TEXTURE_COMPARE_MODE, g.COMPARE_REF_TO_TEXTURE], [g.TEXTURE_COMPARE_FUNC, g.LEQUAL]]) g.texParameteri(g.TEXTURE_2D, k, v);
  g.drawArrays(g.TRIANGLES, 0, 3); g.readPixels(0, 0, 1, 1, g.RGBA, g.UNSIGNED_BYTE, out);
  g.deleteTexture(map); g.deleteProgram(p); return out[0] > 0;
}

export function createStage(canvas, { small }) {
  const gl = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance' });
  gl.shadowMap.enabled = true; gl.shadowMap.type = compares(gl.getContext()) ? THREE.PCFShadowMap : THREE.BasicShadowMap; gl.resetState();
  gl.toneMapping = THREE.NoToneMapping; gl.setClearColor(0x000000, 1);

  const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(26, 1, 1, 60);
  const lamp = (size) => {
    const l = new THREE.DirectionalLight(0xffffff, 1), c = l.shadow.camera;
    l.castShadow = true; l.shadow.mapSize.set(size, size);
    c.left = c.bottom = -4.9; c.right = c.top = 4.9; c.near = 1; c.far = 24;
    l.shadow.normalBias = 0.012; l.shadow.bias = -0.0006;
    l.target.position.set(0, 0.6, 0); scene.add(l, l.target); return l;
  };
  const key = lamp(small ? 1536 : 2048), sky = lamp(1024);
  // a torch in the reader's hand, for when the lamp is off
  const torch = new THREE.SpotLight('#ffdca6', 1, 0, 0.4, 0.9, 0), held = new THREE.Vector3(); torch.castShadow = true; torch.visible = false;
  torch.shadow.mapSize.set(small ? 1024 : 2048, small ? 1024 : 2048); torch.shadow.camera.near = 0.1; torch.shadow.camera.far = 14; torch.shadow.normalBias = 0.012; torch.shadow.bias = -0.0006;
  scene.add(torch, torch.target);
  const hemi = new THREE.HemisphereLight(0xffffff, 0xffffff, 1), fill = new THREE.AmbientLight(0xffffff, 1);
  scene.add(hemi, fill);
  const KEY = new THREE.Vector3(-3.4, 5.6, 4.6).normalize(), PI = Math.PI;
  const mood = { key: 0.98, sky: 0.56, fill: 0.14, torch: 0, tint: new THREE.Color('#ffffff') };
  const ref = { value: 1 };
  // a lens instead of a pinhole: how wide it is, and the point it is focused on
  const lens = { r: 0, focus: new THREE.Vector3() }, eye = new THREE.Vector3(), turn = new THREE.Quaternion(), side = new THREE.Vector3();

  const table = new THREE.Mesh(new THREE.PlaneGeometry(80, 80).rotateX(-PI / 2), dress(new THREE.MeshLambertMaterial({ color: 0xffffff }), ref));
  table.receiveShadow = true; scene.add(table);

  const opt = { type: THREE.HalfFloatType, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter };
  const live = new THREE.WebGLRenderTarget(4, 4, { ...opt, samples: 4 }), one = new THREE.WebGLRenderTarget(4, 4, opt);
  let sum = new THREE.WebGLRenderTarget(4, 4, { ...opt, depthBuffer: false }), next = sum.clone();
  const mix = quad(`uniform sampler2D a, b; uniform float k; void main() { gl_FragColor = mix(texture2D(a, uvv), texture2D(b, uvv), k); }`, { a: { value: null }, b: { value: null }, k: { value: 1 } });
  const show = quad(`uniform sampler2D a, b; uniform float k, most; uniform vec3 bg;
    void main() {
      vec4 c = mix(texture2D(a, uvv), texture2D(b, uvv), k);
      vec3 l = c.rgb + bg * pow(vec3(min(c.a, most)), vec3(1.) + (1. - bg) * .25);
      vec3 s = mix(l * 12.92, 1.055 * pow(max(l, 0.), vec3(1. / 2.4)) - .055, step(.0031308, l));
      gl_FragColor = vec4(s + (fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) - .5) / 255., 1.);
    }`, { a: { value: live.texture }, b: { value: null }, k: { value: 0 }, bg: { value: new THREE.Color() }, most: { value: 1.02 } });
  const flat = new THREE.Camera();

  const TOTAL = small ? 72 : 110, QUIET = 20;
  const total = () => lens.r ? TOTAL * 1.6 : TOTAL, quiet = () => lens.r ? 44 : QUIET;   // blur needs more pictures than shadows do
  let n = 0, w = 1, h = 1, dots = 1, view = [0, 0];
  const aim = (l, v) => { l.position.copy(v).multiplyScalar(11).add(l.target.position); };
  const look = (jx, jy) => camera.setViewOffset(w, h, view[0] + jx, view[1] + jy, w, h);
  const v = new THREE.Vector3(), v0 = new THREE.Vector3(), r2 = i => [(0.5 + i * 0.7548776662) % 1, (0.5 + i * 0.5698402910) % 1];

  function lights() {
    const m = mood;
    key.color.copy(m.tint); sky.color.copy(m.tint); hemi.color.copy(m.tint); hemi.groundColor.copy(m.tint).multiplyScalar(0.05); fill.color.copy(m.tint);
    key.intensity = m.key * PI; fill.intensity = m.fill * PI;
    torch.intensity = m.torch * PI; torch.visible = m.torch > 0; key.visible = m.key > 0; held.copy(torch.position);
    show.u.most.value = 1.02 + m.torch * 6;   // the torch makes the table brighter than the page colour
  }
  // how bright an empty table is under these exact lights, so the page background stays its true colour
  const empty = (k, s) => { ref.value = (mood.key * k + mood.sky * s + mood.fill) * mood.tint.g; };
  return {
    gl, scene, camera, mood, sun: KEY, table, lens, torch, bg: show.u.bg.value,
    shift(x, y) { view = [-x * dots, -y * dots]; },
    size(cw, ch, dpr) {
      dots = dpr; w = Math.round(cw * dpr); h = Math.round(ch * dpr);
      gl.setSize(w, h, false); for (const t of [live, one, sum, next]) t.setSize(w, h);
      camera.aspect = w / h; n = 0;
    },
    frame(moving) {
      if (moving) n = 0;
      if (n >= total()) return false;
      lights();
      if (n === 0) {
        aim(key, KEY); sky.visible = false; hemi.intensity = mood.sky * 2 / 3 * PI; look(0, 0); empty(KEY.y, 2 / 3);
        gl.setRenderTarget(live); gl.render(scene, camera); show.u.k.value = 0; n = 1;
      } else for (let j = small ? 1 : 2; j--;) {
        const [a, b] = r2(n), [c, d] = r2(n + 311);
        // the lamp is a disc, not a point
        const q = a * 2 * PI, s = Math.sqrt(b) * 0.085;
        aim(key, v0.set(KEY.x + Math.cos(q) * s, KEY.y, KEY.z + Math.sin(q) * s).normalize());
        if (torch.visible) torch.position.set(held.x + Math.cos(q) * s * 0.8, held.y + Math.sin(q) * s * 0.8, held.z);
        // one random piece of sky, more often from above
        const p = c * 2 * PI, e = Math.sqrt(d * 0.985);
        sky.visible = true; sky.intensity = mood.sky * PI; hemi.intensity = 0;
        aim(sky, v.set(Math.cos(p) * e, Math.sqrt(1 - e * e), Math.sin(p) * e));
        empty(v0.y, v.y);
        look(r2(n + 77)[0] - 0.5, r2(n + 77)[1] - 0.5);
        if (lens.r) {   // look at the same point from another spot on the glass
          const g = r2(n + 153), a = g[0] * 2 * PI, far = Math.sqrt(g[1]) * lens.r;
          eye.copy(camera.position); turn.copy(camera.quaternion);
          camera.position.add(side.set(Math.cos(a) * far, Math.sin(a) * far, 0).applyQuaternion(turn)); camera.lookAt(lens.focus); camera.updateMatrixWorld();
        }
        gl.setRenderTarget(one); gl.render(scene, camera);
        if (torch.visible) torch.position.copy(held);
        if (lens.r) { camera.position.copy(eye); camera.quaternion.copy(turn); camera.updateMatrixWorld(); }
        mix.u.a.value = sum.texture; mix.u.b.value = one.texture; mix.u.k.value = 1 / n;
        gl.setRenderTarget(next); gl.render(mix, flat); [sum, next] = [next, sum];
        n++;
      }
      show.u.b.value = sum.texture;
      const t = Math.min(1, Math.max(0, (n - quiet()) / 40)); show.u.k.value = t * t * (3 - 2 * t);
      gl.setRenderTarget(null); gl.render(show, flat);
      return true;
    },
    wake() { n = 0; },
    read(which) { const b = new Uint16Array(4), t = which ? sum : live; gl.readRenderTargetPixels(t, 60, h - 60, 1, 1, b); return [...b].map(THREE.DataUtils.fromHalfFloat); },
    get settled() { return n >= total(); },
  };
}
