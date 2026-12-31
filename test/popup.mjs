// The small window of the extension: does it say what really happened, and does the switch for a site work? In the real extension with a throwaway profile.
// node test/popup.mjs [folder for pictures]
import { chromium } from 'playwright-core'; import { mkdtempSync, rmSync } from 'node:fs'; import { tmpdir } from 'node:os'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
import { stale } from './build.mjs'; if (stale().length) { console.log('OLD, run node tools/build.mjs:', stale().join(', ')); process.exit(1); }
const dir = mkdtempSync(path.join(tmpdir(), 'bk-pop-')), ext = fileURLToPath(new URL('../ext', import.meta.url)), pics = process.argv[2];
const ctx = await chromium.launchPersistentContext(dir, { channel: 'chromium', headless: true, viewport: { width: 1280, height: 800 }, acceptDownloads: false, args: ['--mute-audio', `--disable-extensions-except=${ext}`, `--load-extension=${ext}`] });
const text = '<h2>We value your privacy</h2><p>We and our partners use cookies to serve personalised ads and analyse our traffic.</p>', b = (t, on = "this.closest('.box').remove()") => `<button onclick="${on}">${t}</button> `;
const box = (x, t = text) => `<div class="box" style="position:fixed;left:0;right:0;bottom:0;background:#fff;z-index:99;padding:20px">${t}${x}</div>`, page = (x) => `<!doctype html><meta charset=utf-8><title>t</title><h1>Market</h1><p>${'Bread and tulips. '.repeat(200)}</p>${x}`;
const P = {
  'refused.test': [page(box(b('Accept all') + b('Reject all'))), 'Refused', ['Reject all']],
  'hidden.test': [page(box(b('Accept all') + b('Cookie settings'))), 'Hidden', ['got no answer']],
  'paywall.test': [page(box(b('Accept all') + b('Reject and subscribe'))), 'Left alone', ['Pay or sign in']],
  'price.test': [page(box(b('Accept all') + b('Reject all'), text + '<p>To reject, you must subscribe.</p>')), 'Left alone', ['The no has a condition']],
  // the frame is gone in the same moment, so the worker looks whether the page around it is clean
  'frame.test': [page('<iframe src="https://cmp.example/" style="position:fixed;left:200px;top:150px;width:800px;height:400px;border:0;z-index:9"></iframe><script>onmessage=()=>document.querySelector("iframe").remove()</script>'), 'Refused', ['Reject all']],
  // the button does nothing: a press, and no more than that
  'stays.test': [page(box(b('Accept all') + b('Reject all', ''))), 'Pressed, not confirmed', ['Reject all']],
  'form.test': [page(box(b('Accept all') + '<form>' + b('Reject all') + '</form>')), 'Left alone', ['Not a plain button']],
  // a record belongs to one page: after the page has loaded itself again there is a new one
  'reload.test': [page('<script>if(!localStorage.no)document.write(' + JSON.stringify(box(b('Accept all') + b('Reject all', 'localStorage.no=1;location.reload()'))) + ')</script>'), 'Still looking', []],
};
const FRAME = `<!doctype html><body>${box(b('Accept all') + b('Reject all', "parent.postMessage(1,'*')"))}`;
await ctx.route('**/*', (r) => { if (r.request().url().startsWith('chrome-extension:')) return r.continue(); const h = new URL(r.request().url()).hostname; return P[h] ? r.fulfill({ contentType: 'text/html', body: P[h][0] }) : h === 'cmp.example' ? r.fulfill({ contentType: 'text/html', body: FRAME }) : r.abort(); });
const sw = ctx.serviceWorkers()[0] || await ctx.waitForEvent('serviceworker'), id = new URL(sw.url()).hostname; let bad = 0;
const tab = (host) => sw.evaluate(async (h) => { const all = await chrome.storage.session.get(null); return Object.keys(all).find((k) => all[k].host === h)?.slice(1); }, host);
const say = async (host, pic) => { const n = await tab(host), p = await ctx.newPage(); await p.setViewportSize({ width: 300, height: 260 }); await p.goto(`chrome-extension://${id}/popup.html?tab=${n}`); await p.waitForTimeout(150); const r = await p.evaluate(() => ({ h: document.querySelector('h1').textContent, t: document.querySelector('dl').innerText.replace(/\s+/g, ' '), host: document.getElementById('host').textContent, on: document.getElementById('on').checked, wide: document.documentElement.scrollWidth })); if (pics) await p.screenshot({ path: `${pics}/pop-${pic || host.split('.')[0]}.png` }); return [p, r]; };
await Promise.all(Object.keys(P).map(async (h) => { const p = await ctx.newPage(); await p.goto(`https://${h}/`); }));
await new Promise((r) => setTimeout(r, 8500));
for (const [h, [, title, words]] of Object.entries(P)) { const [p, r] = await say(h), ok = r.h === title && words.every((w) => r.t.includes(w)) && r.host === 'Run on ' + h && r.on && r.wide <= 300; if (!ok) bad++; console.log(ok ? 'ok  ' : 'BAD ', h, '|', r.h, '|', r.t); await p.close(); }
// switched off for one site: nothing happens there, also after loading again, and other sites go on
{ const [p] = await say('refused.test'); await p.click('#on', { timeout: 2000 }); await p.waitForTimeout(200); await p.close();
  const q = await ctx.newPage(); await q.goto('https://refused.test/'); await q.waitForTimeout(3000); const stays = await q.evaluate(() => !!document.querySelector('.box')); await ctx.pages().find((x) => x.url() === 'https://refused.test/' && x !== q)?.close(); await q.waitForTimeout(200);
  const [o, r] = await say('refused.test', 'off'); const ok = stays && r.h === 'Switched off' && !r.on; if (!ok) bad++; console.log(ok ? 'ok  ' : 'BAD ', 'switched off |', r.h, '| notice still there', stays);
  await o.click('#on'); await o.waitForTimeout(5500); const gone = await q.evaluate(() => !document.querySelector('.box')), h = await o.evaluate(() => document.querySelector('h1').textContent); if (!gone || h !== 'Refused') bad++; console.log(gone && h === 'Refused' ? 'ok  ' : 'BAD ', 'switched on again |', h); }
await ctx.close(); rmSync(dir, { recursive: true, force: true }); console.log(`${Object.keys(P).length + 2} checks of the small window, ${bad} wrong`); process.exit(bad ? 1 : 0);
