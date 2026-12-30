// Scrolling is the only truth: the scroll position says how far the pages are turned. Dragging a page,
// the buttons and the arrow keys all just scroll.
import * as THREE from 'three';
import { createStage } from './light.js';
import { createBook } from './book.js';
import { createSpreads, cover, desk, HOUSES } from './scenes.js';
import { at } from './fold.js';
import { paper, rnd } from './paper.js';
import * as sound from './sound.js';

const $ = q => document.querySelector(q), $$ = q => [...document.querySelectorAll(q)];
const root = document.documentElement, canvas = $('canvas'), sections = $$('main > section');
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const clamp = (v, a, b) => Math.min(b, Math.max(a, v)), lerp = (a, b, t) => a + (b - a) * t, smooth = t => t * t * (3 - 2 * t);

const BG = ['#ff7f5c', '#f6b93b', '#8cc8ec', '#5f3f9c', '#0f1838', '#16736a', '#f7a1b5'].map(c => new THREE.Color(c));
const LIGHT = [0, 0, 0, 1, 1, 1, 0];
const DAY = { key: 0.98, sky: 0.56, fill: 0.14, tint: new THREE.Color('#ffffff') }, DARK = { key: 0, sky: 0.13, fill: 0.045, tint: new THREE.Color('#8fa2ff') }, NIGHT = { key: 0.36, sky: 0.36, fill: 0.13, tint: new THREE.Color('#b9c8ff') };

// where a paper person would stand on each page, and what they look at
const VIEWS = [
  { at: [-1.95, 0.5, 2.05], to: [0.25, 0.68, -0.3], fov: 62 },
  { at: [0.45, 0.34, 2.4], to: [0, 1.0, 0], fov: 62 },
  { at: [-0.35, 0.5, 2.6], to: [0.05, 1.05, 0], fov: 58 },
  { at: [0.1, 0.3, 1.95], to: [0, 0.95, -0.4], fov: 62 },
  { at: [0.3, 0.42, 2.0], to: [0, 1.0, -0.6], fov: 58 },
  { at: [-1.6, 0.35, 1.95], to: [0.15, 1.05, -0.2], fov: 60 },
];

function start() {
  const stage = createStage(canvas, { small: innerWidth < 760 }), { camera, mood } = stage;
  const { spreads, extra } = createSpreads(), book = createBook(spreads, cover());
  const scraps = desk(); stage.scene.add(book.root, ...scraps);

  // ---- where the camera stands
  let sharp = 2;   // pixels per point, lowered once on slow devices
  let wide = true, box = { w: 1, h: 1 };
  function resize() {
    wide = !matchMedia('(max-width: 59.99rem)').matches;   // the same line as in style.css
    const w = innerWidth, h = canvas.clientHeight, turned = box.w > 1 && box.w !== w, keep = here();
    // four pictures of the whole canvas are kept in memory, so very large screens get fewer pixels
    const dpr = Math.min(sharp, devicePixelRatio, Math.sqrt(4e6 / (w * h))), left = wide ? sections[0].getBoundingClientRect().right + 24 : 0;
    if (box.w !== w || box.h !== h || box.dpr !== dpr) stage.size(w, h, dpr);
    // book: the height of the picture with the words next to it. On a phone, stepping inside makes the canvas taller
    box = { w, h, dpr, left, free: w - left, book: wide || !root.classList.contains('inside') ? h : h * 0.44 };
    measure(); wake();
    if (turned && !hold) { stopGlide(); scrollTo(0, tops[keep]); p = keep; }   // a rotated phone stays on its page
  }
  const from = new THREE.Vector3(), aimed = new THREE.Vector3(), dir = new THREE.Vector3();
  // in: how far the camera has gone down into the page, full: how far the page has filled the screen
  const eye = { in: 0, full: 0, x: 0, y: 0, tx: 0, ty: 0 }, hand = { x: 0.3, y: 0.1, tx: 0.3, ty: 0.1 };
  function stand(p) {
    const f = p - Math.floor(p), shut = 1 - smooth(clamp(p, 0, 1)), lens = Math.tan(13 * Math.PI / 180), span = 2 * lens;
    const need = Math.max(7.35 * box.book / (span * box.free), (wide ? 5.7 : 5.3) / span);
    const d = need * lerp(1, 0.92, shut), yaw = Math.sin(f * Math.PI) * 0.1 - shut * 0.32;
    from.set(Math.sin(yaw) * 0.8, lerp(0.6, 0.8, shut), Math.cos(yaw) * 0.8).normalize();
    camera.position.copy(from).multiplyScalar(d); camera.position.y += lerp(0.78, 0.1, shut);
    aimed.set(0, lerp(0.78, 0.1, shut), 0);
    const k = eye.in, v = VIEWS[clamp(Math.round(p), 1, VIEWS.length) - 1], out = 1 - eye.full;
    let open = lens * box.h / box.book;
    if (k) {
      const tall = box.h > box.w * 1.1, turned = eye.x * -0.62, nod = eye.y * 0.3;
      from.set(...v.at); from.x += eye.x * 0.3; from.y += eye.y * 0.12;
      dir.set(...v.to).sub(from); const flat = Math.hypot(dir.x, dir.z), a = Math.atan2(dir.x, -dir.z) - turned, up = Math.atan2(dir.y, flat) + nod;
      dir.set(Math.sin(a) * Math.cos(up), Math.sin(up), -Math.cos(a) * Math.cos(up)).multiplyScalar(3).add(from);
      camera.position.lerp(from, k); aimed.lerp(dir, k); open = lerp(open, Math.tan((tall ? v.fov + 14 : v.fov) / 2 * Math.PI / 180), k);
    }
    camera.fov = 2 * Math.atan(open) * 180 / Math.PI; camera.near = 0.04 ** k; stage.lens.r = k > 0.99 ? 0.02 : 0;
    stage.shift(box.left / 2 * out, wide ? 0 : (box.book * 0.02 - (box.h - box.book) / 2) * out);
    camera.lookAt(aimed); camera.updateMatrixWorld();
  }

  // ---- scroll position <-> page
  let tops = [], vh = innerHeight;   // vh: the height of one page of words, which ignores a phone's address bar
  const measure = () => { tops = sections.map(s => s.offsetTop); vh = parseFloat(getComputedStyle(sections[0]).minHeight) || innerHeight; };
  const turnFrom = i => tops[i + 1] - vh;   // the page starts to turn when its words run out
  // how far down a page can be read before it turns. The last page never turns, it just ends
  const lastLine = i => Math.max(tops[i], i < tops.length - 1 ? turnFrom(i) : root.scrollHeight - innerHeight);
  const pageAt = y => {
    let p = 0;
    for (let i = 0; i < tops.length - 1 && y > turnFrom(i); i++) p = i + Math.min(1, (y - turnFrom(i)) / vh);
    return p;
  };
  const scrollAt = p => { const i = Math.min(tops.length - 2, Math.floor(p)); return p === i ? tops[i] : turnFrom(i) + (p - i) * vh; };
  let p = 0, hold = null, glide = null, awake = true, lift = 0;
  const wake = () => { awake = true; }, here = () => glide?.i ?? Math.round(p);
  function scrollToPage(i, ms = 1150, y) {
    i = clamp(i, 0, sections.length - 1);
    const a = scrollY, b = y ?? tops[i];
    root.style.scrollSnapType = 'none';
    if (calm) { scrollTo(0, b); root.style.scrollSnapType = ''; return; }
    glide = { i, a, b, t0: performance.now(), ms };
  }
  const stopGlide = () => { if (glide) { glide = null; root.style.scrollSnapType = ''; } };
  addEventListener('wheel', stopGlide, { passive: true }); addEventListener('touchstart', stopGlide, { passive: true });
  addEventListener('scroll', wake, { passive: true });

  // ---- small animations
  const acts = new Set();
  const act = (ms, step, done) => { const a = { t0: performance.now(), ms: calm ? 1 : ms, step, done }; acts.add(a); wake(); return a; };

  // ---- a ball and a paper plane, the only two things that leave the page
  const solid = (geo, color) => {
    const g = geo.index ? geo.toNonIndexed() : geo, n = g.attributes.position.count, c = new THREE.Color(color), col = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) c.toArray(col, i * 3);
    g.setAttribute('color', new THREE.BufferAttribute(col, 3)); g.setAttribute('glow', new THREE.BufferAttribute(new Float32Array(n), 1)); g.deleteAttribute('uv'); g.computeVertexNormals();
    const m = new THREE.Mesh(g, paper()); m.castShadow = m.receiveShadow = true; return m;
  };
  const ball = new THREE.Group(), skin = 0.21;
  ball.add(solid(new THREE.IcosahedronGeometry(skin, 7), '#f08a3c'));
  for (const [r, off, ry, rx] of [[skin, 0, 0, 0], [skin, 0, Math.PI / 2, 0], [skin * 0.8, skin * 0.6, 0, Math.PI / 2], [skin * 0.8, -skin * 0.6, 0, Math.PI / 2]]) { // the seams
    const g = new THREE.TorusGeometry(r, 0.0075, 6, 48).rotateY(ry).rotateX(rx).translate(0, off, 0); ball.add(solid(g, '#1d2440'));
  }
  ball.rotation.set(0.5, 0.4, 0.3); const spin = ball.rotation.x;
  const HOME = new THREE.Vector3(0.75, 0.2, 1.35), RIM = new THREE.Vector3(0, 1.4, -0.52);
  ball.position.copy(HOME); spreads[4].group.add(ball);
  const tri = (...v) => { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(v.flat(), 3)); return g; };
  const nose = [0.62, 0, 0], tail = [-0.42, 0.0, 0], keel = [-0.42, -0.2, 0];
  const plane = new THREE.Group();
  plane.add(solid(tri(nose, tail, [-0.5, 0.09, 0.42], nose, [-0.5, 0.09, -0.42], tail), '#fffdf8'), solid(tri(nose, tail, [-0.42, 0.04, 0.09], nose, keel, tail, nose, tail, keel), '#d9e4f7'));
  const PARK = new THREE.Vector3(0.95, 0.23, 1.3); plane.position.copy(PARK); plane.rotation.set(0, 0.5, 0.12); spreads[5].group.add(plane);

  let busy = false, made = 0, shots = 0;
  const board = n => extra.score.forEach((digits, i) => digits.forEach((d, k) => { d.mesh.visible = k === Math.floor(n / (i ? 1 : 10)) % 10; }));
  function shoot() {
    if (busy) return; busy = true; sound.whoosh();
    const good = shots++ % 4 !== 2;   // even captains miss one
    const a = ball.position.clone(), b = RIM.clone().add(new THREE.Vector3(good ? 0 : 0.3, 0.12, good ? 0 : 0.12)), end = good ? new THREE.Vector3(0.05, 0.2, -0.35) : new THREE.Vector3(1.5, 0.2, 0.7);
    act(900, t => { ball.position.lerpVectors(a, b, t); ball.position.y += Math.sin(t * Math.PI) * 1.15; ball.rotation.x = spin - t * 7; }, () => {
      if (good) { made++; board(Math.min(99, made)); act(900, t => { for (const q of extra.crowd) q.lift = Math.abs(Math.sin(t * Math.PI * 3)) * 0.16 * (1 - t); }, () => { for (const q of extra.crowd) q.lift = 0; }); }
      const c = ball.position.clone(); if (good) sound.swish(); else sound.bounce();
      act(420, t => { ball.position.lerpVectors(c, end, t); ball.position.y = lerp(c.y, end.y, t * t) + (good ? 0 : Math.sin(t * Math.PI) * 0.3); }, () => sound.bounce() ||
        act(1100, t => { ball.position.lerpVectors(end, HOME, smooth(t)); ball.position.y = 0.2 + Math.abs(Math.sin(t * Math.PI * 3)) * 0.5 * (1 - t) ** 1.5; ball.rotation.x = spin - 7 + t * 7; }, () => { busy = false; }));
    });
  }
  const loop = new THREE.CatmullRomCurve3([[0.95, 0.23, 1.3], [2.3, 0.9, 0.9], [2.7, 1.9, -0.9], [0.4, 3.0, -1.7], [-2.5, 2.2, -0.6], [-2.2, 1.2, 1.4], [-0.4, 0.5, 1.7]].map(v => new THREE.Vector3(...v)), true, 'centripetal');
  const ahead = new THREE.Vector3();
  function fly() {
    if (busy) return; busy = true; sound.whoosh();
    const rest = plane.quaternion.clone(), q = new THREE.Quaternion(), X = new THREE.Vector3(1, 0, 0);
    act(3000, t => {
      const s = smooth(t); loop.getPointAt(s % 1, plane.position); loop.getTangentAt(s % 1, ahead);
      q.setFromUnitVectors(X, ahead); const near = Math.min(1, t * 8, (1 - t) * 8); plane.quaternion.slerpQuaternions(rest, q, near);
    }, () => { plane.position.copy(PARK); plane.quaternion.copy(rest); busy = false; });
  }

  let left = 4;
  function tick(row) {
    sound.tap(); const on = !row.tick.inner.visible; row.tick.inner.visible = on; left += on ? -1 : 1;
    extra.digits.forEach((d, n) => { d.inner.visible = n === left; });
    act(260, t => { row.row.inner.position.z = Math.sin(t * Math.PI) * -0.05; row.row.inner.scale.setScalar(1 - Math.sin(t * Math.PI) * 0.05); });
    if (left === 0) act(1500, t => { extra.rows.forEach((r, i) => { const k = clamp(t * 2 - i * 0.18, 0, 1); r.row.inner.rotation.z = r.tick.inner.rotation.z = Math.sin(k * Math.PI * 3) * 0.05 * (1 - k); }); });
  }
  // the tab on the calendar page: pull it and the days go by, just as the real one counts them
  const PULL = 0.07, DAYS = extra.today.length - 2; let day = -1, pulled = 0, hinted = false;
  function pull(v) {
    pulled = clamp(v, 0, DAYS); extra.tab.pull = -pulled * PULL; wake();
    const n = Math.round(pulled); if (n === day) return;
    const later = n > day && day >= 0; if (day >= 0) sound.click(); day = n;
    extra.today.forEach((q, i) => { q.mesh.visible = i === day + 1; });
    for (const b of extra.bones) {
      const d = b.i - day - 1, kind = !b.i ? 'late' : d < 0 ? 'done' : d === 0 ? 'today' : d < 3 ? 'soon' : 'later';
      for (const k in b.cuts) b.cuts[k].mesh.visible = k === kind;
      b.now = b.cuts[kind]; if (!b.i) continue;
      const a = b.up ?? 1, z = d < 0 ? 0 : 1; acts.delete(b.act);
      if (a !== z) b.act = act(420, t => { b.up = lerp(a, z, smooth(t)); for (const k in b.cuts) b.cuts[k].up = b.up; });
      if (later && d === 1) act(900, t => { extra.clock.inner.rotation.z = -0.25 + Math.sin(t * Math.PI * 10) * 0.1 * (1 - t); });   // due tomorrow: the alarm goes off
    }
  }
  let puller = null;
  const pullTo = v => { const a = pulled; acts.delete(puller); puller = act(v < a - 1 ? 900 : 380, t => pull(lerp(a, v, smooth(t)))); };
  const nextDay = () => pullTo(day < DAYS ? day + 1 : 0);
  pull(0);
  $('[data-pull]').addEventListener('click', nextDay);
  // the wheel on the first page: it carries the sun around the book, lower and warmer on the far side
  const SUN = stage.sun.clone(), EVENING = new THREE.Color('#ffb27a'); let spun = 0, spinner = null;
  const sunTo = a => { spun = a; extra.wheel.turn = a; wake(); };
  const nextHour = () => { const a = spun; acts.delete(spinner); spinner = act(1100, t => sunTo(a + smooth(t) * Math.PI / 3)); };
  $('[data-spin]').addEventListener('click', nextHour);
  function sunlight() {
    const near = smooth(clamp((1 - Math.abs(p - 1)) / 0.7, 0, 1)), turn = Math.atan2(Math.sin(spun), Math.cos(spun)) * near, low = (1 - Math.cos(turn)) / 2;   // only on its own page
    const y = lerp(SUN.y, 0.42, low), flat = Math.sqrt(1 - y * y) / Math.hypot(SUN.x, SUN.z), c = Math.cos(turn), n = Math.sin(turn);
    stage.sun.set((SUN.x * c + SUN.z * n) * flat, y, (SUN.z * c - SUN.x * n) * flat); const dusk = smooth(clamp(0.5 - stage.sun.z * 0.87, 0, 1)) * near * (1 - night);   // 0 in front of the book, 1 behind it
    mood.tint.lerp(EVENING, dusk * 0.75); mood.fill += dusk * 0.42; mood.sky += dusk * 0.16;   // light bounces back from the table, so the name stays readable against the sun
  }
  const wave = () => sound.tap() || act(1500, t => { extra.wave.inner.rotation.z = 0.35 + Math.sin(t * Math.PI * 6) * 0.28 * Math.sin(t * Math.PI); });
  const hop = (piece, h = 0.16) => sound.tap() || act(520, t => { piece.lift = Math.sin(t * Math.PI) * h; }, () => { piece.lift = 0; });
  function visit(house) {
    hop(house);
    $$('.merged .lit').forEach(e => e.classList.remove('lit'));
    const e = $(`[data-house="${house.name}"]`); e.classList.add('lit');
    if (within) return say(e);
    // keep the page open: only scroll inside the words of this page
    const y = scrollY + e.getBoundingClientRect().top - (wide ? innerHeight * 0.4 : canvas.clientHeight + 24);
    const to = clamp(y, tops[4], lastLine(4));
    if (Math.abs(to - scrollY) > 8) { root.style.scrollSnapType = 'none'; glide = { i: 4, a: scrollY, b: to, t0: performance.now(), ms: calm ? 1 : 500 }; }
  }

  // ---- what can be tapped, per page
  const taps = [[], [], [], [], [], []];
  const tap = (page, object, run) => object && object.traverse(o => { if (o.isMesh) { o.userData.tap = run; taps[page].push(o); } });
  spreads[1].pieces.forEach(q => { if (q.mesh.isGroup || q.skeleton) tap(1, q.mesh, wave); });
  extra.skeleton.forEach(q => tap(1, q.mesh, wave));
  extra.bones.forEach(b => Object.values(b.cuts).forEach(q => tap(1, q.mesh, () => hop(b.now, 0.3))));
  tap(1, extra.tab.mesh, nextDay); tap(0, extra.wheel.mesh, nextHour);
  extra.rows.forEach(r => tap(2, r.row.mesh, () => tick(r)));
  extra.houses.forEach(h => tap(3, h.mesh, () => visit(h)));
  tap(4, ball, shoot); tap(4, extra.hoop[0].mesh, shoot); tap(4, extra.hoop[1].mesh, shoot);
  tap(5, plane, fly); extra.envelope.forEach(q => tap(5, q.mesh, fly));
  const ray = new THREE.Raycaster(), mouse = new THREE.Vector2(), mouse2 = new THREE.Vector2();
  function under(e) {
    const r = canvas.getBoundingClientRect(); mouse.set((e.clientX - r.left) / r.width * 2 - 1, 1 - (e.clientY - r.top) / r.height * 2); ray.setFromCamera(mouse, camera);
    const page = Math.round(p); if (Math.abs(p - page) > 0.12) return null;
    if (page === 0) return ray.intersectObject(book.leaves[0].f, true).length ? { userData: { tap: () => scrollToPage(1) } } : null;
    const hit = () => ray.intersectObjects(taps[page - 1], false)[0]?.object, found = hit();
    if (found || e.type === 'pointermove') return found;
    // a near miss counts too: fingers are wide and the paper is thin
    const x = mouse.x, y = mouse.y, reach = e.pointerType === 'mouse' ? 8 : 20;
    for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; mouse.set(x + Math.cos(a) * reach * 2 / r.width, y + Math.sin(a) * reach * 2 / r.height); ray.setFromCamera(mouse, camera); const near = hit(); if (near) return near; }
  }

  // ---- turning a page by hand
  const point = e => { const r = canvas.getBoundingClientRect(); hand.tx = (e.clientX - r.left) / r.width * 2 - 1; hand.ty = 1 - (e.clientY - r.top) / r.height * 2; if (within || dark) wake(); };
  // inside a page the same hand looks around instead: a mouse by moving, a finger by dragging
  let drag = null, grip = null;
  const take = (e, g) => { e.stopImmediatePropagation(); stopGlide(); grip = g; canvas.setPointerCapture(e.pointerId); canvas.classList.add('held'); };
  canvas.addEventListener('pointerdown', e => {
    point(e); if (e.button || !e.isPrimary) return;
    const held = !within && under(e);
    if (held && held === extra.wheel.mesh) {   // the front of the wheel follows the hand
      const x = v => new THREE.Vector3(v, 0.2, 2.6).project(camera).x, r = canvas.getBoundingClientRect(), a = spun;
      take(e, { x: e.clientX, px: (x(2.18) - x(1.62)) / 2 * r.width, run: g => sunTo(a + (g.now.clientX - g.x) / g.px), far: g => g.now.clientX - g.x, tap: nextHour }); acts.delete(spinner);
    }
    if (held && held === extra.tab.mesh) {   // one step of pulling, measured on the screen
      const y = z => new THREE.Vector3(1.62, 0.2, z).project(camera).y, r = canvas.getBoundingClientRect();
      take(e, { y: e.clientY, v: pulled, px: (y(2.1) - y(3.1)) / 2 * r.height * PULL, run: g => pull(g.v + (g.now.clientY - g.y) / g.px), far: g => g.now.clientY - g.y, tap: nextDay, end: () => pullTo(Math.round(pulled)) }); acts.delete(puller);
    }
    if (!within) return;
    e.stopImmediatePropagation(); drag = { x: e.clientX, y: e.clientY, tx: eye.tx, ty: eye.ty, moved: false }; canvas.setPointerCapture(e.pointerId);
  });
  addEventListener('pointermove', e => {
    if (e.isPrimary) point(e);
    if (grip) { grip.now = e; if (Math.abs(grip.far(grip)) > 5) grip.moved = true; if (grip.moved) grip.run(grip); return; }
    if (!within) return;
    if (e.pointerType === 'mouse') { eye.tx = hand.tx; eye.ty = hand.ty; canvas.style.cursor = under(e) ? 'pointer' : 'default'; return; }
    if (!drag) return;
    const dx = e.clientX - drag.x, dy = e.clientY - drag.y; if (Math.hypot(dx, dy) > 8) drag.moved = true;
    if (drag.moved) { eye.tx = clamp(drag.tx - dx / box.w * 2.2, -1, 1); eye.ty = clamp(drag.ty + dy / box.h * 2.2, -1, 1); }
  });
  canvas.addEventListener('pointerup', e => { const d = drag; drag = null; if (within && d && !d.moved) { say(); under(e)?.userData.tap?.(); } });
  canvas.addEventListener('pointercancel', () => { drag = null; });
  const letGo = () => { if (!grip) return; const g = grip; grip = null; canvas.classList.remove('held'); if (g.moved) g.end?.(); else g.tap(); };
  canvas.addEventListener('pointerup', letGo); canvas.addEventListener('pointercancel', letGo);
  canvas.addEventListener('touchstart', e => { if (grip) e.preventDefault(); }, { passive: false });   // the finger moves the tab, not the page
  canvas.addEventListener('pointerdown', e => { if (e.button || !e.isPrimary || within) return; stopGlide(); hold = { y0: scrollY, x: e.clientX, y: e.clientY, p, last: e.clientX, v: 0, t: performance.now(), moved: false, id: e.pointerId }; });
  canvas.addEventListener('pointermove', e => {
    if (within || grip) return;
    if (hold && e.pointerId !== hold.id) return;
    if (hold && e.pointerType === 'mouse' && !e.buttons) return release(e);   // let go somewhere outside the page
    if (!hold) { if (e.pointerType === 'mouse') canvas.style.cursor = under(e) ? 'pointer' : 'grab'; return; }
    const dx = e.clientX - hold.x;
    if (!hold.moved && Math.abs(dx) > 7 && Math.abs(dx) > Math.abs(e.clientY - hold.y)) { hold.moved = true; canvas.setPointerCapture(hold.id); canvas.classList.add('held'); canvas.style.cursor = ''; root.style.scrollSnapType = 'none'; }
    if (!hold.moved) return;
    const now = performance.now(); hold.v = lerp(hold.v, (e.clientX - hold.last) / Math.max(1, now - hold.t), 0.5); hold.last = e.clientX; hold.t = now;
    const base = Math.round(hold.p), q = clamp(hold.p - dx / (Math.min(box.free, 1100) * 0.72), Math.max(0, base - 1), Math.min(sections.length - 1, base + 1));
    scrollTo(0, scrollAt(q)); p = q; wake();
  });
  const release = e => {
    if (!hold || e.pointerId !== hold.id) return; const h = hold; hold = null; canvas.classList.remove('held');
    if (h.moved) { 
      const base = Math.round(h.p), d = p - base, flick = performance.now() - h.t < 100 && Math.abs(h.v) > 0.45 && Math.sign(-h.v) === Math.sign(d), to = Math.abs(d) > 0.35 || flick ? base + Math.sign(d) : base;
      scrollToPage(to, 650, to === base ? clamp(h.y0, tops[base], lastLine(base)) : undefined);   // not turned: back to the line you were reading
    }
    else if (e.type === 'pointerup') under(e)?.userData.tap?.();
  };
  canvas.addEventListener('pointerup', release); canvas.addEventListener('pointercancel', release);

  // ---- stepping inside, the lamp and the sound
  const stepper = $('[data-step]'), lamp = $('[data-lamp]'), speaker = $('[data-sound]'), note = $('.note');
  let within = false, dark = false, night = 0, move = null;
  const say = e => { note.textContent = ''; note.hidden = !e; if (e) note.append(...[...e.children].map(q => q.cloneNode(true))); };
  function step(go) {
    if (go === within || (go && here() === 0)) return;
    stopGlide(); if (go && Math.abs(p - here()) > 0.001) { scrollTo(0, tops[here()]); p = here(); }
    within = go; root.classList.remove('dipping'); say(); sound.step(); $('main').inert = go; canvas.style.cursor = '';
    if (go) { root.classList.add('inside'); resize(); eye.x = eye.tx = eye.y = eye.ty = 0; }
    root.classList.toggle('leaving', !go); stepper.lastElementChild.textContent = go ? 'Step back' : 'Step inside'; stepper.setAttribute('aria-pressed', go);
    const a = eye.in, b = eye.full; if (move) acts.delete(move);
    move = act(1500, t => { const k = smooth(smooth(t)); eye.in = lerp(a, +go, k); eye.full = lerp(b, +go, k); }, () => { move = null; if (!go) { root.classList.remove('inside', 'leaving'); resize(); } });
  }
  stepper.addEventListener('click', () => step(!within));
  lamp.addEventListener('click', () => {
    dark = !dark; lamp.setAttribute('aria-pressed', dark); root.classList.toggle('dark', dark); sound.click();
    const a = night; act(500, t => { night = lerp(a, +dark, t); });
  });
  speaker.addEventListener('click', () => { speaker.setAttribute('aria-pressed', sound.toggle()); });
  // the first time the book opens you are standing in it, then you step back and see the whole page
  let dipped = calm || pageAt(scrollY) > 0;
  function dip() {
    if (dipped || within || p < 0.12) return; dipped = true; if (p > 0.6) return;
    root.classList.add('dipping');   // the words wait until you have stepped back
    move = act(3400, t => {
      eye.in = eye.full = smooth(clamp(t / 0.3, 0, 1)) * (1 - smooth(clamp((t - 0.55) / 0.45, 0, 1))) * clamp(1 - (p - 1) * 2, 0, 1);   // turning on ends it
      if (t > 0.8 || p > 1.05) root.classList.remove('dipping');
    }, () => { move = null; });
  }
  const swing = new THREE.Vector3();
  function shine() {   // the torch: a little beside the eye, so that things throw a shadow you can see
    mouse2.set(hand.x, hand.y); ray.setFromCamera(mouse2, camera);
    const r = ray.ray, far = lerp((-0.3 - r.origin.z) / Math.min(-0.01, r.direction.z), 2.6, eye.in);
    stage.torch.target.position.copy(r.origin).addScaledVector(r.direction, far); stage.torch.target.position.y = Math.max(0, stage.torch.target.position.y);
    stage.torch.position.set(1.5 - hand.x * 0.9, 1.7, 5.2).lerp(swing.set(0.55, 0.12, 0.1).applyQuaternion(camera.quaternion).add(camera.position), eye.in);
    stage.torch.angle = lerp(0.3, 0.42, eye.in); stage.torch.distance = lerp(9, 7, eye.in);   // it does not reach the table behind the book
  }

  // ---- buttons, links and keys
  $$('[data-next]').forEach(b => b.addEventListener('click', () => { step(false); scrollToPage(here() + 1); }));
  $$('[data-prev]').forEach(b => b.addEventListener('click', () => { step(false); scrollToPage(here() - 1); }));
  $$('a[href^="#"]').forEach(a => a.addEventListener('click', e => { e.preventDefault(); const i = sections.findIndex(s => '#' + s.id === a.hash); history.replaceState(null, '', a.hash); sections[i].tabIndex = -1; sections[i].focus({ preventScroll: true }); scrollToPage(i, 900 + 260 * Math.abs(i - here())); }));
  addEventListener('keydown', e => {
    if (e.repeat || e.altKey || e.metaKey || e.ctrlKey || $('dialog').open) return;
    if (e.key === 'Escape') return step(false);
    if (e.key.startsWith('Arrow')) step(false);
    if (e.key === 'ArrowRight') scrollToPage(here() + 1); else if (e.key === 'ArrowLeft') scrollToPage(here() - 1);
  });
  // the houses follow the list as well
  $$('[data-house]').forEach(e => { const h = extra.houses.find(q => q.name === e.dataset.house); e.addEventListener('pointerenter', ev => { if (ev.pointerType === 'mouse' && !h.lift) hop(h); }); });

  // ---- every frame
  const links = $$('nav a'), bg = stage.bg, prev = $('[data-prev]'), next = $('.turn [data-next]'), bar = $('.turn'), opener = $('#cover [data-next]');
  // on a short phone the round buttons would lie on "Open the book", which does the same as them, so the cover goes without them
  const crowd = () => { const a = opener.getBoundingClientRect(), b = bar.getBoundingClientRect(); root.classList.toggle('crowded', shown === 0 && a.bottom > b.top - 8 && a.right > b.left && a.left < b.right); };
  let shown = -1, lit = 0;
  // the town goes dark when you leave, and its windows come on one by one when you arrive
  function evening() {
    if (!hinted && Math.abs(p - 2) < 0.02) { hinted = true; if (!calm) act(900, t => { if (!pulled) extra.tab.pull = -(Math.sin(t * Math.PI) ** 2) * 0.12; }); }   // the tab shows once that it moves
    if (Math.abs(p - 4) > 0.9) { if (lit !== 0) lit = 0; }
    else if (!lit && Math.abs(p - 4) < 0.06) { lit = 0.01; act(1900, t => { lit = Math.max(0.01, t * extra.lights.length); }); }
    extra.lights.forEach((q, i) => { q.inner.visible = i < Math.floor(lit); });
  }
  const swatch = new THREE.Color();
  function draw() {
    const i = Math.min(BG.length - 2, Math.floor(p)), f = p - i, k = smooth(clamp((f - 0.2) / 0.6, 0, 1)), late = i === 4 ? 1 - k : i === 3 ? k : 0;
    bg.lerpColors(BG[i], BG[i + 1], k); if (night) bg.lerp(swatch.copy(bg).multiply(DARK.tint).multiplyScalar(0.2), night); root.style.setProperty('--page', `#${bg.getHexString()}`);
    for (const n of ['key', 'sky', 'fill']) mood[n] = lerp(lerp(DAY[n], NIGHT[n], late), DARK[n], night);
    mood.tint.lerpColors(DAY.tint, NIGHT.tint, late).lerp(DARK.tint, night); mood.torch = night * 1.25; sunlight();
    const swept = smooth(clamp(p / 0.7, 0, 1));
    for (const s of scraps) { const { x, y, turn } = s.userData; s.visible = p < 0.7; s.position.x = x * (1 + swept * 1.6); s.position.z = y * (1 + swept * 1.6); s.rotation.y = turn + swept * Math.sign(x) * 0.9; }
    evening(); book.turn(p + lift, eye.in);
    for (const s of spreads) for (const q of s.pieces) if (q.lift) { q.mesh.matrix.elements[13] += q.lift; }
    const open = n => smooth(clamp((1 - Math.abs(p - n) - 0.72) / 0.28, 0, 1));
    ball.scale.setScalar(Math.max(0.001, open(5))); plane.scale.setScalar(Math.max(0.001, open(6)));
    stand(p); if (night) shine();
    const now = clamp(Math.round(p), 0, sections.length - 1);
    if (now !== shown) {
      shown = now; root.classList.toggle('pale', !!LIGHT[now]); stepper.disabled = now === 0; prev.ariaDisabled = now === 0; next.ariaDisabled = now === sections.length - 1; crowd();
      links.forEach(a => a.hash === '#' + sections[now].id ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'));
      $('meta[name=theme-color]').content = `#${BG[now].getHexString()}`;
    }
  }
  // focus on whatever the pointer is on, like tapping the screen of a camera
  let sharpAt = false;
  function focus() {
    sharpAt = true; ray.setFromCamera(mouse, camera); camera.getWorldDirection(dir);
    const hit = ray.intersectObject(spreads[Math.round(p) - 1].group, true).find(q => q.object.visible), { origin, direction } = ray.ray;
    const far = Math.min(hit?.distance ?? 9, direction.y < 0 ? origin.y / -direction.y : 9);   // the thing itself, or the page under it
    stage.lens.focus.copy(camera.position).addScaledVector(dir, clamp(far === 9 ? 3 : far * direction.dot(dir), 0.5, 5));
  }
  let last = 0, slow = 0, side = -1;
  function frame(t) {
    requestAnimationFrame(frame);
    const dt = Math.min(100, t - last); last = t;
    if (glide) { const k = clamp((t - glide.t0) / glide.ms, 0, 1); scrollTo(0, lerp(glide.a, glide.b, k < 0.5 ? 4 * k ** 3 : 1 - (-2 * k + 2) ** 3 / 2)); if (k === 1) stopGlide(); awake = true; }
    let moving = awake; awake = false;
    for (const [q, on] of [[eye, within], [hand, dark]]) for (const n of ['x', 'y']) {
      const d = q['t' + n] - q[n]; if (on && d) { q[n] = Math.abs(d) < 0.002 ? q['t' + n] : q[n] + d * (1 - Math.exp(-dt / 110)); moving = true; }
    }
    if (!hold?.moved) { const to = pageAt(scrollY), d = to - p; if (Math.abs(d) > 0.0004) { p = calm || glide ? to : p + d * (1 - Math.exp(-dt / 65)); moving = true; } else if (d) { p = to; moving = true; } dip(); }
    const turned = Math.floor(p + 0.5); if (turned !== side) { if (side >= 0) sound.page(); side = turned; }
    sound.crickets(night > 0.5 || (within && side === 4));
    for (const a of [...acts]) { const k = clamp((t - a.t0) / a.ms, 0, 1); a.step(k); moving = true; if (k === 1) { acts.delete(a); a.done?.(); awake = true; } }
    if (moving) { draw(); sharpAt = false; } else if (eye.in && !sharpAt) focus();
    // a slow page turn, below 30 frames a second: fewer pixels from now on
    slow = moving && dt > 34 ? slow + dt : 0; if (slow > 700 && box.dpr >= 1) { sharp = box.dpr * 0.75; slow = 0; resize(); }
    stage.frame(moving);
  }

  board(0); addEventListener('resize', resize); addEventListener('resize', crowd); document.fonts?.ready.then(crowd); canvas.addEventListener('webglcontextrestored', wake);
  // tabbing to a link opens the page it is on and keeps it clear of the book
  $('main').addEventListener('focusin', e => {
    const i = sections.indexOf(e.target.closest('section')); if (e.target === sections[i] || !e.target.matches(':focus-visible')) return;
    const y = scrollY + e.target.getBoundingClientRect().top - (wide ? innerHeight * 0.4 : canvas.clientHeight + 24);
    scrollToPage(i, 500, clamp(y, tops[i], lastLine(i)));
  });
  new ResizeObserver(() => { measure(); wake(); }).observe($('main'));
  resize(); p = pageAt(scrollY); draw(); document.fonts?.ready.then(resize);
  // the cover breathes once, so you can see that it opens
  if (!calm && p === 0) setTimeout(() => act(1500, t => { lift = p < 0.01 ? Math.sin(t * Math.PI) ** 2 * 0.2 : 0; }, () => { lift = 0; }), 700);
  requestAnimationFrame(frame);
  if (location.search === '?lab') window.lab = { pull, sunTo, VIEWS, eye, hand, wake, step, go: i => { scrollTo(0, tops[i]); p = i; dipped = true; wake(); }, stage, extra, ball, plane, draw, set p(v) { p = v; }, acts, get p() { return p; }, scrollToPage, taps, camera, book, HOUSES };
}

const dialog = $('dialog');
$$('.photo').forEach(b => b.addEventListener('click', () => { const i = b.firstElementChild, d = dialog.firstElementChild; d.src = i.dataset.full; d.alt = i.alt; dialog.showModal(); }));
dialog.addEventListener('click', () => dialog.close());

try { start(); } catch (e) { root.classList.add('flat'); console.warn('The book needs WebGL, so this is the plain version.', e); }
