// The paper engineering. Everything in the book is a stiff flat piece glued to one or two pages,
// and where it stands follows from one number: how far the two pages are open.
//
// Book space: the spine runs along z, the right page points to +x, up is +y, the reader sits at +z.
// Page space (used by the scenes): x across the open book, y away from the reader, z off the paper.

export const W = 3.1;   // one page, spine to edge
export const D = 4.2;   // one page, front to back
export const LEAF = 0.034;

const add = (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
const mul = (a, k) => [a[0] * k, a[1] * k, a[2] * k];
export const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
export const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const BACK = [0, 0, -1];

const frame = (o, x, y) => ({ o, x, y, z: cross(x, y) });
export const at = (f, [x, y, z = 0]) => add(f.o, add(mul(f.x, x), add(mul(f.y, y), mul(f.z, z))));

// Angles: 0 is a page lying open on the right, PI is a page lying open on the left.
export function page(side, right, left) {
  const a = side > 0 ? right : left;
  return frame([0, 0, 0], [side * Math.cos(a), side * Math.sin(a), 0], BACK);
}

const middle = (right, left) => { const m = (right + left) / 2; return [Math.cos(m), Math.sin(m), 0]; };

// V-fold: two panels that meet in a crease above the spine. `beta` is the angle between spine and glue line,
// `toward` is 1 when the wings point away from the reader and -1 when they point at the reader.
export function vfold(side, right, left, y0, beta, toward) {
  const a = side > 0 ? right : left;
  const half = (left - right) / 2;
  const A = Math.sin(beta) * Math.cos(half), B = Math.cos(beta), L = Math.hypot(A, B);
  const glue = add(mul([Math.cos(a), Math.sin(a), 0], Math.sin(beta)), mul(BACK, toward * B));
  const crease = add(mul(middle(right, left), B / L), mul(BACK, -toward * A / L));
  return frame(mul(BACK, y0), mul(glue, side), crease);
}

// A sheet that floats above a page on posts, always parallel to it.
export function float(side, right, left, h) {
  const f = page(side, right, left);
  return { ...f, o: mul(middle(right, left), h) };
}

// The posts that carry it: walls running along the spine.
export function post(side, right, left, x) {
  const f = page(side, right, left);
  return frame(mul(f.x, x), mul(BACK, -1), middle(right, left));
}

// A flap hinged on one page that a hidden strut pulls upright during the last part of the opening.
export function flap(side, right, left, x, y, from = 0.35, base = null, up = 1) {
  const f = base || page(side, right, left);
  const t = Math.min(1, Math.max(0, ((left - right) / Math.PI - from) / (1 - from)));
  const a = (t * t * (3 - 2 * t)) * Math.PI / 2 * up;
  return frame(at(f, [x, y]), f.x, add(mul(f.y, Math.cos(a)), mul(f.z, Math.sin(a))));
}
