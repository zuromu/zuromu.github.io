// Turns the letters used in the book into outlines, so the site can cut them from paper without loading a font file for them.
import { readFileSync, writeFileSync } from 'node:fs';
import opentype from 'opentype.js';

const file = 'node_modules/@fontsource/dela-gothic-one/files/dela-gothic-one-latin-400-normal.woff';
const buf = readFileSync(file);
const font = opentype.parse(buf.buffer.slice(buf.byteOffset, buf.byteOffset + buf.length));
const out = {};
for (const ch of 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789.,!?-:’&/') {
  const g = font.charToGlyph(ch);
  const n = v => Math.round(v / font.unitsPerEm * 1000) / 1000;
  out[ch] = { w: n(g.advanceWidth), d: g.path.commands.map(c => [c.type, ...['x1', 'y1', 'x2', 'y2', 'x', 'y'].filter(k => k in c).map(k => n(c[k]))]) };
}
out[' '] = { w: 0.3, d: [] };
writeFileSync('src/letters.json', JSON.stringify(out));
console.log(Object.keys(out).length, 'letters');
