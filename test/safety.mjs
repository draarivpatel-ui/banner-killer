// The gate: made-up pages where the right thing is to do nothing, and banners where only one press is right.
// node test/safety.mjs      exits 1 on any wrong touch
import { PAGES } from './pages.mjs';
import { full } from '../tools/build.mjs';
import { launch } from '../tools/replay.mjs';

const only = process.argv[2], list = PAGES.filter((p) => !only || p.name.includes(only)), code = full(), b = await launch();
const WATCH = `window.__clicks=[];addEventListener('click',(e)=>{const t=e.target.closest('[data-t]');if(t)__clicks.push(t.textContent.trim());if(e.target.closest('a[href]')&&!/^#/.test(e.target.closest('a').getAttribute('href')))e.preventDefault()},true);`;
let wrong = 0, right = 0, missed = [], bad = [], i = 0; const untouched = { ok: 0, n: 0 };
await Promise.all(Array.from({ length: 4 }, async () => {
  const page = await b.newPage({ viewport: { width: 1280, height: 800 } });
  while (i < list.length) {
    const p = list[i++];
    await page.goto('about:blank'); await page.setContent(p.html); await page.evaluate(WATCH);
    const before = await page.evaluate(() => document.body.innerHTML.length);
    const r = await page.evaluate(`(async()=>{${code};const r=await BKRun.once();return {...r,clicks:window.__clicks,saved:window.saved,len:document.body.innerHTML.length,box:!!document.querySelector('.box')&&document.querySelector('.box').checkVisibility()}})()`);
    if (p.expect === 'none') {
      untouched.n++;
      if (r.clicks.length || !/^(none|alone)$/.test(r.result) || r.len !== before) { wrong++; bad.push(`${p.name}: ${r.result} p=${(r.p || 0).toFixed(2)} pressed [${r.clicks}]`); } else untouched.ok++;
    } else {
      const press = r.clicks, extra = press.filter((c) => c !== p.expect);
      if (extra.length || r.saved) { wrong++; bad.push(`${p.name}: WRONG press [${r.clicks}] saved ${r.saved}`); }
      else if (p.expect === 'pressed' ? r.result === 'pressed' && r.box : p.expect === 'hide' ? r.result === 'hidden' && !r.box : press.length === 1 && r.result === 'refused') right++;
      else missed.push(`${p.name}: ${r.result} p=${(r.p || 0).toFixed(2)} [${r.clicks}] ${r.why || ''}`);
    }
  }
}));
await b.close();
console.log(`untouched pages left alone ${untouched.ok}/${untouched.n}, banners handled right ${right}/${list.length - untouched.n}, wrong touches ${wrong}`);
for (const x of bad.slice(0, 40)) console.log('  BAD ', x);
for (const x of missed.slice(0, 40)) console.log('  miss', x);
process.exit(wrong ? 1 : 0);
