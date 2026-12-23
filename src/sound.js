// Every sound is made here from noise and a few tones, there are no audio files. Silent until the reader asks for it.
let ctx, out, hiss, night, on = false;

function start() {
  ctx = new AudioContext(); out = ctx.createGain(); out.gain.value = 0; out.connect(ctx.destination);
  hiss = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate);
  const d = hiss.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  // two seconds of crickets, repeated: short bursts of a high tone, one near and one far away
  const loop = ctx.createBuffer(2, ctx.sampleRate * 2, ctx.sampleRate);
  for (const [side, tone, from, loud] of [[0, 4300, 0.1, 1], [1, 3900, 0.9, 0.5]]) {
    const c = loop.getChannelData(side);
    for (let k = 0; k < 5; k++) for (let i = 0, n = ctx.sampleRate * 0.03, s = Math.floor((from + k * 0.055) * ctx.sampleRate); i < n; i++) c[s + i] = Math.sin(i / ctx.sampleRate * tone * 6.283) * Math.sin(i / n * Math.PI) * loud;
  }
  const src = ctx.createBufferSource(); src.buffer = loop; src.loop = true;
  night = ctx.createGain(); night.gain.value = 0; src.connect(night).connect(out); src.start();
}

// a breath of filtered noise: from and to are the pitch of the filter
function air(ms, loud, from, to = from, { q = 0.8, wait = 0, rough = 0 } = {}) {
  if (!on) return;
  const t = ctx.currentTime + wait, s = ms / 1000, n = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain();
  n.buffer = hiss; n.loop = true; f.type = 'bandpass'; f.Q.value = q; f.frequency.setValueAtTime(from, t); f.frequency.exponentialRampToValueAtTime(to, t + s);
  g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(loud, t + s * 0.25);
  for (let i = 0; i < rough; i++) g.gain.linearRampToValueAtTime(loud * (0.25 + Math.random() * 0.75), t + s * (0.25 + 0.5 * (i + 1) / rough));   // paper crackles
  g.gain.exponentialRampToValueAtTime(0.0001, t + s);
  n.connect(f).connect(g).connect(out); n.start(t, Math.random()); n.stop(t + s + 0.02);
}
function thump(ms, loud, from, to) {
  if (!on) return;
  const t = ctx.currentTime, s = ms / 1000, o = ctx.createOscillator(), g = ctx.createGain();
  o.frequency.setValueAtTime(from, t); o.frequency.exponentialRampToValueAtTime(to, t + s);
  g.gain.setValueAtTime(loud, t); g.gain.exponentialRampToValueAtTime(0.0001, t + s);
  o.connect(g).connect(out); o.start(t); o.stop(t + s + 0.02);
}

export function toggle() {
  if (!ctx) start();
  on = !on; ctx.resume(); out.gain.setTargetAtTime(on ? 0.7 : 0, ctx.currentTime, 0.05); if (on) page();
  return on;
}
export function page() { air(520, 0.32, 1400, 3600, { rough: 9 }); air(160, 0.2, 500, 300, { wait: 0.42 }); }
export function tap() { air(70, 0.35, 1900, 900); thump(90, 0.18, 210, 120); }
export function click() { air(25, 0.5, 3200); thump(40, 0.2, 320, 200); }
export function step() { air(900, 0.12, 300, 900, { q: 0.5 }); }
export function whoosh() { air(420, 0.16, 500, 1500); }
export function swish() { air(260, 0.4, 5200, 2600, { rough: 5 }); }
export function bounce() { thump(150, 0.7, 150, 62); air(40, 0.12, 900); }
let calling = false;
export function crickets(yes) { if (ctx && yes !== calling) { calling = yes; night.gain.setTargetAtTime(yes ? 0.05 : 0, ctx.currentTime, 0.6); } }
