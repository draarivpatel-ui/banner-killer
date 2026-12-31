// Loads the real extension into a throwaway Chromium and checks the cases only an extension can reach.
import { chromium } from 'playwright-core';
import { mkdtempSync, rmSync } from 'node:fs'; import { tmpdir } from 'node:os'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
import { stale } from './build.mjs'; if (stale().length) { console.log('OLD, run node tools/build.mjs:', stale().join(', ')); process.exit(1); }
const dir = mkdtempSync(path.join(tmpdir(), 'bk-ext-')), ext = fileURLToPath(new URL('../ext', import.meta.url));
const ctx = await chromium.launchPersistentContext(dir, { channel: 'chromium', headless: true, viewport: { width: 1280, height: 800 }, acceptDownloads: false, args: ['--mute-audio', `--disable-extensions-except=${ext}`, `--load-extension=${ext}`] });
const BOX = `<div class="box" style="position:fixed;left:0;right:0;bottom:0;background:#fff;z-index:99;padding:20px"><h2>We value your privacy</h2><p>We use cookies to enhance your browsing experience, serve personalised ads and analyse our traffic.</p><button id="yes">Accept All</button> <button id="no">Reject All</button> <button id="more">Customise</button></div>`;
const WIRE = `for (const b of root.querySelectorAll('button')) b.onclick = () => { if (parent !== window) parent.postMessage({ pressed: b.textContent }, '*'); (window.pressed ||= []).push(b.textContent); root.querySelector('.box').remove(); };`;
const page = (body, script = '') => `<!doctype html><meta charset="utf-8"><title>t</title><body><h1>Market</h1><p>${'Bread and tulips. '.repeat(200)}</p>${body}<script>window.pressed=[];addEventListener('message',(e)=>{if(e.data.pressed){pressed.push(e.data.pressed);document.querySelector('iframe')?.remove()}});${script}</script></body>`;
const P = {
  'https://plain.test/': page(BOX, `{const root=document;${WIRE}}`),
  'https://late.test/': page('', `setTimeout(()=>{document.body.insertAdjacentHTML('beforeend', ${JSON.stringify(BOX)});const root=document;${WIRE}},1800)`),
  'https://open.test/': page('<div id="h"></div>', `const root=h.attachShadow({mode:'open'});root.innerHTML=${JSON.stringify(BOX)};${WIRE}`),
  'https://closed.test/': page('<div id="h"></div>', `const root=h.attachShadow({mode:'closed'});root.innerHTML=${JSON.stringify(BOX)};${WIRE}`),
  'https://frame.test/': page('<iframe src="https://cmp.example/" style="position:fixed;left:200px;top:150px;width:800px;height:400px;z-index:999;border:0"></iframe>'),
  'https://cmp.example/': `<!doctype html><meta charset="utf-8"><body>${BOX}<script>const root=document;${WIRE}</script></body>`,
  // one act for the whole page: the page and two frames ask at the same moment
  'https://three.test/': page(BOX + ['a', 'b'].map((x, i) => `<iframe src="https://cmp${x}.example/" style="position:fixed;left:${60 + i * 600}px;top:20px;width:560px;height:400px;z-index:999;border:0"></iframe>`).join(''), `{const root=document;${WIRE}}`),
  'https://cmpa.example/': `<!doctype html><meta charset="utf-8"><body>${BOX}<script>const root=document;${WIRE}</script></body>`,
  'https://cmpb.example/': `<!doctype html><meta charset="utf-8"><body>${BOX}<script>const root=document;${WIRE}</script></body>`,
  // the person clicks in the page around the frame: the frame is not touched either
  'https://userframe.test/': page('', `setTimeout(()=>{document.body.insertAdjacentHTML('beforeend','<iframe src="https://cmp.example/" style="position:fixed;left:200px;top:150px;width:800px;height:400px;z-index:999;border:0"></iframe>')},1500)`),
  'https://user.test/': page('', `setTimeout(()=>{document.body.insertAdjacentHTML('beforeend', ${JSON.stringify(BOX)});const root=document;${WIRE}},1500)`),
  'https://quiet.test/': page('<div style="position:fixed;bottom:0" role="dialog"><p>Rate our cookies</p><button>Reject</button></div>', `document.querySelector('button').onclick=()=>pressed.push('Reject')`),
};
await ctx.route('**/*', (r) => { const h = P[r.request().url()]; return h ? r.fulfill({ contentType: 'text/html', body: h }) : r.abort(); });
const cases = [['plain.test', 'Reject All'], ['late.test', 'Reject All'], ['open.test', 'Reject All'], ['closed.test', 'Reject All'], ['frame.test', 'Reject All'], ['three.test', 'Reject All'], ['userframe.test', ''], ['user.test', ''], ['quiet.test', '']];
let bad = 0;
await Promise.all(cases.map(async ([host, want]) => {
  const p = await ctx.newPage(); await p.goto(`https://${host}/`);
  if (/^user/.test(host)) { await p.waitForTimeout(600); await p.mouse.click(400, 300); } // the person clicked first: hands off
  await p.waitForTimeout(4500);
  const got = (await p.evaluate(() => window.pressed)).join(); if (got !== want) bad++;
  console.log(got === want ? 'ok  ' : 'FAIL', host, 'pressed:', got || 'nothing');
}));
await ctx.close(); rmSync(dir, { recursive: true, force: true });
process.exit(bad ? 1 : 0);
