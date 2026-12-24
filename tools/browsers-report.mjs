// Puts the reports of tools/browsers.mjs from every browser into one table, out/summary.md.
import { existsSync, readFileSync, writeFileSync } from 'node:fs';

const rows = [];
for (const name of ['chromium', 'firefox', 'webkit']) {
  const file = `out/${name}/report.json`;
  if (existsSync(file)) rows.push(...JSON.parse(readFileSync(file, 'utf8')));
}
const lines = ['| browser | size | mode | ready ms | plain page | turn median / p95 / worst ms | frames over 50 ms | problems |', '|---|---|---|---|---|---|---|---|'];
for (const r of rows) {
  if (r.failed) { lines.push(`| ${r.browser} | ${r.size} | ${r.mode} | | | | | failed: ${r.failed.slice(0, 120)} |`); continue; }
  const turns = r.pages.map(p => p.turn).filter(Boolean);
  const worst = k => turns.length ? Math.max(...turns.map(t => t[k])) : '';
  const problems = [];
  for (const p of r.pages) {
    if (p.wide) problems.push(`page ${p.page} is ${p.wide} px wide`);
    for (const c of p.cut) problems.push(`page ${p.page} cut off: ${c.name}`);
    for (const u of p.under) problems.push(`page ${p.page} under the book: ${u.name}`);
    if (p.end && p.end.bottom > p.end.clear) problems.push(`page ${p.page} its end is under the buttons (${p.end.bottom} > ${p.end.clear}): ${p.end.name}`);
    for (const b of p.behind ?? []) problems.push(`page ${p.page} behind the buttons at y ${b.top}: ${b.name}`);
    for (const s of p.small) problems.push(`page ${p.page} small target ${s.w}x${s.h}: ${s.name}`);
  }
  for (const f of r.focus) {
    const away = f.book !== null && f.page >= 0 && Math.abs(f.book - f.page) > 0.5;   // the book shows another page than the one with the focus
    if (!f.onScreen || f.covered || !f.ring || away) problems.push(`focus ${f.onScreen ? '' : 'off screen '}${f.covered ? `under ${f.under} ` : ''}${f.ring ? '' : 'no ring '}${away ? `book on page ${f.book} at y ${f.scrollY} ` : ''}on page ${f.page} ${f.name}`);
  }
  if (r.letGo && Math.abs(r.letGo.book - r.letGo.want) > 0.05) problems.push(`let go of the last page and the book went to page ${r.letGo.book} at y ${r.letGo.scrollY}`);
  for (const e of r.errors) problems.push(`error: ${e.slice(0, 120)}`);
  const unique = [...new Set(problems)];
  lines.push(`| ${r.browser} | ${r.size} | ${r.mode} | ${r.readyMs} | ${r.flat ? 'yes' : 'no'} | ${turns.length ? `${worst('median')} / ${worst('p95')} / ${worst('worst')}` : ''} | ${turns.length ? turns.reduce((a, t) => a + t.over50, 0) : ''} | ${unique.slice(0, 30).join('; ').replace(/\|/g, '/')}${unique.length > 30 ? `; and ${unique.length - 30} more` : ''} |`);
}
writeFileSync('out/summary.md', lines.join('\n') + '\n');
console.log(lines.join('\n'));
