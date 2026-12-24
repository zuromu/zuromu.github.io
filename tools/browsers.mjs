// Opens the book in real browsers and looks at every page: pictures, slow frames, things cut off or too small to tap,
// and where the keyboard goes. Run it against a local server:  python3 -m http.server 4173 & node tools/browsers.mjs chromium
// It writes pictures and report.json to out/<browser>/.
import { chromium, firefox, webkit } from 'playwright';
import { mkdirSync, writeFileSync } from 'node:fs';

const NAME = process.argv[2] ?? 'chromium';
const ONLY = process.argv[3];   // a mode, to run just that one
const ENGINE = { chromium, firefox, webkit }[NAME];
const URL = process.env.BOOK_URL ?? 'http://localhost:4173/?lab';
const OUT = `out/${NAME}`;
const SIZES = [
  { name: '320', width: 320, height: 568, phone: true },
  { name: '390', width: 390, height: 844, phone: true },
  { name: '768', width: 768, height: 1024, phone: true },
  { name: '1440', width: 1440, height: 900, phone: false },
];
// the slow processor modes only work in Chromium, which can slow its own processor down
const MODES = ['normal', 'reduced', 'nowebgl', 'keyboard', ...(NAME === 'chromium' ? ['slow4', 'slow6'] : [])];

const wait = ms => new Promise(r => setTimeout(r, ms));

async function launch(mode) {
  const nowebgl = mode === 'nowebgl';
  if (NAME === 'chromium') return chromium.launch({ args: nowebgl ? ['--disable-webgl', '--disable-webgl2', '--disable-3d-apis'] : ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  // headless Firefox has no WebGL on a machine without a graphics chip, so it runs in a screen of its own (xvfb-run)
  if (NAME === 'firefox') return firefox.launch({ headless: !process.env.DISPLAY, firefoxUserPrefs: nowebgl ? { 'webgl.disabled': true } : { 'webgl.force-enabled': true } });
  return webkit.launch();
}

async function run(size, mode) {
  const browser = await launch(mode);
  const touch = size.phone && NAME !== 'firefox';   // Firefox has no phone mode
  const context = await browser.newContext({
    viewport: { width: size.width, height: size.height },
    deviceScaleFactor: size.phone ? 2 : 1,
    ...(touch ? { hasTouch: true, isMobile: NAME === 'chromium' } : {}),
    reducedMotion: mode === 'reduced' ? 'reduce' : 'no-preference',
  });
  if (mode === 'nowebgl' && NAME === 'webkit') {
    // WebKit can't switch WebGL off from outside, so hide it the way a browser without it would look
    await context.addInitScript(() => { delete window.WebGL2RenderingContext; delete window.WebGLRenderingContext; HTMLCanvasElement.prototype.getContext = function () { return null; }; });
  }
  const page = await context.newPage();
  const errors = [];
  page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  page.on('pageerror', e => errors.push(String(e)));
  if (mode.startsWith('slow')) {
    const cdp = await context.newCDPSession(page);
    await cdp.send('Emulation.setCPUThrottlingRate', { rate: Number(mode.slice(4)) });
  }

  const t0 = Date.now();
  await page.goto(URL, { waitUntil: 'load', timeout: 120000 });
  const loadMs = Date.now() - t0;
  // the book is ready when the page sets window.lab at the end of start(), or it fell back to the plain page
  await page.waitForFunction(() => window.lab || document.documentElement.classList.contains('flat'), null, { timeout: 120000 }).catch(() => {});
  const readyMs = Date.now() - t0;
  await page.evaluate(() => document.fonts?.ready);
  const flat = await page.evaluate(() => document.documentElement.classList.contains('flat'));
  const dir = `${OUT}/${size.name}/${mode}`;
  mkdirSync(dir, { recursive: true });
  const result = { browser: NAME, size: size.name, mode, loadMs, readyMs, flat, errors, pages: [], focus: [] };

  const count = await page.evaluate(() => document.querySelectorAll('main > section').length);
  if (mode === 'keyboard') {
    result.focus = await walkKeys(page, dir);
  } else {
    for (let i = 0; i < count; i++) {
      if (flat) await page.evaluate(i => document.querySelectorAll('main > section')[i].scrollIntoView(), i);
      else await page.evaluate(i => window.lab.go(i), i);
      await wait(flat ? 300 : 2500);   // the soft shadows build up once the book is still
      await page.screenshot({ path: `${dir}/page-${i}.png` });
      if (process.env.LOG_PICTURES && size.phone && size.width < 700 && mode === 'normal') {
        const jpg = await page.screenshot({ type: 'jpeg', quality: 55, scale: 'css' });
        console.log(`PICTURE ${NAME}/${size.name}/${mode}/page-${i} ${jpg.toString('base64')}`);
      }
      const look = await page.evaluate(check, i);
      if (!flat && size.phone) look.end = await page.evaluate(endOfPage, i);
      const turn = flat || i === count - 1 ? null : await page.evaluate(turnFrames, i);
      result.pages.push({ page: i, ...look, turn });
    }
    if (!flat && !size.phone) result.letGo = await letGo(page, count - 1);
  }
  writeFileSync(`${dir}/report.json`, JSON.stringify(result, null, 2));
  await browser.close();
  return result;
}

// What is wrong on the page in view: wider than the screen, cut off at the edges, under the book, or too small to tap.
function check(i) {
  const section = document.querySelectorAll('main > section')[i], canvas = document.querySelector('canvas');
  const W = innerWidth, H = innerHeight, small = [], cut = [], under = [], behind = [];
  // the round buttons at the bottom right: words must not show between them where neither can be read
  const keys = [...document.querySelectorAll('.turn button')].filter(b => getComputedStyle(b).display !== 'none' && getComputedStyle(b).visibility !== 'hidden').map(b => b.getBoundingClientRect());
  // on a phone a strip of paper lies behind them, and words under the strip are hidden, not mixed with the buttons
  const turn = document.querySelector('.turn'), strip = getComputedStyle(turn, '::before');
  const stripTop = keys.length && strip.content !== 'none' && strip.display !== 'none' ? H - parseFloat(strip.height) : null;
  const book = getComputedStyle(canvas).display === 'none' ? null : canvas.getBoundingClientRect();
  const name = e => (e.getAttribute('aria-label') || e.textContent || e.tagName).trim().replace(/\s+/g, ' ').slice(0, 50);
  const shown = e => { const s = getComputedStyle(e); return s.display !== 'none' && s.visibility !== 'hidden' && e.getClientRects().length > 0; };
  for (const e of [...section.querySelectorAll('a, button'), ...document.querySelectorAll('.turn button, nav a')]) {
    if (!shown(e)) continue;
    const r = e.getBoundingClientRect(), inline = getComputedStyle(e).display === 'inline';
    // a link in a sentence may be as small as its line, anything on its own needs a finger's width
    if (r.width < 24 || r.height < (inline ? 20 : 24) || (!inline && e.tagName === 'BUTTON' && (r.width < 44 || r.height < 44) && !e.classList.contains('link'))) small.push({ name: name(e), w: Math.round(r.width), h: Math.round(r.height) });
  }
  for (const e of section.querySelectorAll('h1, h2, p, a, button, img, dl, ul')) {
    if (!shown(e)) continue;
    const r = e.getBoundingClientRect();
    if (r.bottom < 0 || r.top > H) continue;   // not on screen now, the page scrolls
    if (r.left < -1 || r.right > W + 1) cut.push({ name: name(e), left: Math.round(r.left), right: Math.round(r.right) });
    // on a phone the book lies on top of the words: words must not slide under it while their page is open
    if (book && book.height < H && r.top < book.bottom - 1 && r.bottom > book.top) under.push({ name: name(e), top: Math.round(r.top), book: Math.round(book.bottom) });
    if (stripTop === null && ['P', 'H1', 'H2', 'A', 'BUTTON'].includes(e.tagName)) {
      // each line on its own, so a short last line next to the buttons does not count
      const range = document.createRange(); range.selectNodeContents(e);
      for (const line of range.getClientRects()) if (line.width > 1 && keys.some(k => line.left < k.right && line.right > k.left && line.top < k.bottom && line.bottom > k.top)) { behind.push({ name: name(e), top: Math.round(line.top) }); break; }
    }
  }
  return { wide: document.documentElement.scrollWidth > W + 1 ? document.documentElement.scrollWidth : 0, small, cut, under, behind, strip: stripTop === null ? null : Math.round(stripTop) };
}

// Scrolls to the last line of a page's words, the furthest it goes before it turns, and says whether the last thing
// on it is clear of the round buttons and the strip behind them.
async function endOfPage(i) {
  const all = [...document.querySelectorAll('main > section')], section = all[i];
  const vh = parseFloat(getComputedStyle(all[0]).minHeight) || innerHeight;
  const y = i < all.length - 1 ? all[i + 1].offsetTop - vh : document.documentElement.scrollHeight - innerHeight;
  if (y <= section.offsetTop) return null;   // all of it fits without scrolling
  window.scrollTo(0, y);
  await new Promise(r => setTimeout(r, 400));
  const shown = e => getComputedStyle(e).display !== 'none' && e.getClientRects().length > 0;
  const last = [...section.children].filter(shown).at(-1), r = last.getBoundingClientRect();
  const keys = [...document.querySelectorAll('.turn button')].filter(b => getComputedStyle(b).display !== 'none' && getComputedStyle(b).visibility !== 'hidden').map(b => b.getBoundingClientRect().top);
  const strip = getComputedStyle(document.querySelector('.turn'), '::before'), top = keys.length ? (strip.content !== 'none' && strip.display !== 'none' ? innerHeight - parseFloat(strip.height) : Math.min(...keys)) : innerHeight;
  const out = { name: (last.textContent || last.tagName).trim().replace(/\s+/g, ' ').slice(0, 40), bottom: Math.round(r.bottom), clear: Math.round(top) };
  window.lab.go(i);
  await new Promise(r => setTimeout(r, 400));
  return out;
}

// Turns to the next page and times every frame while it turns.
async function turnFrames(i) {
  const times = [];
  let last = performance.now(), on = true;
  const tick = t => { times.push(t - last); last = t; if (on) requestAnimationFrame(tick); };
  requestAnimationFrame(t => { last = t; requestAnimationFrame(tick); });
  window.lab.scrollToPage(i + 1);
  await new Promise(r => setTimeout(r, 1600));
  on = false;
  window.lab.go(i);   // back, so the next picture starts from the same place
  const sorted = [...times].sort((a, b) => a - b), q = f => Math.round(sorted[Math.min(sorted.length - 1, Math.floor(sorted.length * f))] ?? 0);
  return { frames: times.length, median: q(0.5), p95: q(0.95), worst: Math.round(sorted.at(-1) ?? 0), over50: times.filter(t => t > 50).length };
}

// Grabs the last page, moves it a little and lets go: it should fall back to where it was, not to another page.
async function letGo(page, last) {
  await page.evaluate(last => window.lab.go(last), last);
  await wait(1500);
  const { width, height } = page.viewportSize(), x = width * 0.7, y = height * 0.5;
  await page.mouse.move(x, y); await page.mouse.down();
  for (let k = 1; k <= 6; k++) { await page.mouse.move(x + k * 10, y); await wait(30); }
  await page.mouse.up();
  await wait(2000);
  return page.evaluate(last => ({ want: last, book: Math.round(window.lab.p * 100) / 100, scrollY: Math.round(scrollY) }), last);
}

// Presses Tab through the page and notes where the focus lands, and whether it can be seen there.
async function walkKeys(page, dir) {
  const seen = [];
  for (let n = 0; n < 45; n++) {
    await page.keyboard.press('Tab');
    await wait(900);   // a link on another page turns the book there
    const f = await page.evaluate(() => {
      const e = document.activeElement;
      if (!e || e === document.body) return null;
      // a link that wraps onto two lines has a gap in the middle of its box, so look at the middle of its first line
      const r = e.getBoundingClientRect(), line = e.getClientRects()[0] ?? r, x = line.left + Math.min(line.width / 2, 8), y = line.top + line.height / 2;
      const top = document.elementFromPoint(Math.min(innerWidth - 1, Math.max(0, x)), Math.min(innerHeight - 1, Math.max(0, y)));
      const s = getComputedStyle(e), ring = s.outlineStyle !== 'none' && parseFloat(s.outlineWidth) > 0;
      return {
        name: (e.getAttribute('aria-label') || e.textContent || e.tagName).trim().replace(/\s+/g, ' ').slice(0, 50),
        onScreen: r.bottom > 0 && r.top < innerHeight && r.right > 0 && r.left < innerWidth,
        covered: !!top && top !== e && !e.contains(top),
        ring, page: [...document.querySelectorAll('main > section')].indexOf(e.closest('section')),
        book: window.lab ? Math.round(window.lab.p * 100) / 100 : null, scrollY: Math.round(scrollY), under: top ? top.tagName.toLowerCase() + (top.className ? '.' + top.className : '') : '',
      };
    });
    if (!f) continue;
    if (seen.length && seen.at(-1).name === f.name) break;
    if (seen.some(s => s.name === f.name && s.page === f.page)) break;   // back at the start
    seen.push(f);
    if (!f.onScreen || f.covered || !f.ring) await page.screenshot({ path: `${dir}/focus-${seen.length}.png` });
  }
  return seen;
}

const all = [];
for (const size of SIZES) for (const mode of MODES) {
  if (ONLY && mode !== ONLY) continue;
  try { all.push(await run(size, mode)); console.log(`${NAME} ${size.name} ${mode}: done`); }
  catch (e) { all.push({ browser: NAME, size: size.name, mode, failed: String(e) }); console.log(`${NAME} ${size.name} ${mode}: failed, ${e}`); }
}
mkdirSync(OUT, { recursive: true });
writeFileSync(`${OUT}/report.json`, JSON.stringify(all, null, 2));
