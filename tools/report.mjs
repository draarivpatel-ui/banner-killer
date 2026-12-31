// Prints every number the README uses, from the saved results in results/. node tools/report.mjs
import { existsSync, readFileSync, readdirSync } from 'node:fs';
const has = (f) => existsSync('results/' + f), R = (f) => JSON.parse(readFileSync('results/' + f)), head = (t) => console.log('\n== ' + t);
const st = (v) => { v = [...v].sort((a, b) => a - b); const n = v.length; return `n=${n} median ${(n % 2 ? v[n >> 1] : (v[n / 2 - 1] + v[n / 2]) / 2).toFixed(3)} mean ${(v.reduce((a, b) => a + b, 0) / n).toFixed(3)} 95th ${v[Math.min(n - 1, Math.floor(n * 0.95))].toFixed(2)} ms`; };
const truth = R('truth-test.json');
function clock(name, title) {
  const files = readdirSync('results').filter((f) => new RegExp(`^clock-${name}-\\d\\.json$`).test(f)); if (!files.length) return;
  head(title); console.log((has(`clock-${name}.runs.txt`) ? readFileSync(`results/clock-${name}.runs.txt`, 'utf8').trim() : '').replace(/^/gm, '  '));
  for (const f of files) {
    const r = R(f), w = (x) => x.map((y) => y.whole); console.log(`${f}  ${r.cpu}, ${r.at?.slice(0, 10)}, ${r.load}, niceness ${r.nice ?? '?'}`);
    console.log('  all pages          ', st(w(r.rows))); const t = name === 'live' ? null : truth;
    console.log('  with a notice      ', st(w(r.rows.filter((x) => (t ? t[x.d]?.banner : x.kind !== 'none'))))); console.log('  without a notice   ', st(w(r.rows.filter((x) => (t ? t[x.d] && !t[x.d].banner : x.kind === 'none')))));
    console.log('  same page again    ', st(r.rows.map((x) => x.warm)));
    if (r.rows[0].boot) console.log('  getting ready, once', st(r.rows.map((x) => x.ready ?? x.boot)));
    if (r.rows[0].ready) { console.log('    with a notice    ', st(r.rows.filter((x) => t[x.d]?.banner).map((x) => x.ready))); console.log('    without a notice ', st(r.rows.filter((x) => t[x.d] && !t[x.d].banner).map((x) => x.ready))); }
  }
}
head('Recorded pages of unseen sites, frozen version'); console.log(Object.keys(truth).length, 'pages,', Object.values(truth).filter((t) => t.skip).length, 'without a picture and left out');
for (const [n, g] of Object.entries(R('score-test.json'))) { console.log('\n' + n); console.table(g); }
if (has('test-rows.json')) { const v = Object.values(R('test-rows.json')).filter((x) => x.notice), n = (f) => v.filter(f).length; console.log('counted again from the single pages: notices', v.length, 'refused', n((x) => x.ours === 'refused'), 'pressed, not confirmed', n((x) => /^pressed/.test(x.ours)), 'through the settings', n((x) => x.way === 'settings'), 'only a save button', n((x) => x.way === 'save'), 'hidden without any click', n((x) => x.ours === 'hidden' && !x.oursClicks), 'after a click', n((x) => x.ours === 'hidden' && x.oursClicks), 'left without any click', n((x) => /^left/.test(x.ours) && !x.oursClicks), 'after a click', n((x) => /^left/.test(x.ours) && x.oursClicks), 'autoconsent hidden after a click', n((x) => x.auto === 'hidden' && x.autoClicks), 'left after a click', n((x) => /^left/.test(x.auto) && x.autoClicks), 'new makers', n((x) => x.newMaker), 'of them missed pay walls', n((x) => x.newMaker && x.wall && /^left/.test(x.ours))); }
if (has('setup-part.json')) { head('Getting ready, how much of it is the part that presses (ms, medians, Apple M5)'); console.log(R('setup-part.json')); }
if (has('same-v21.json')) { const v = Object.values(R('same-v21.json')).filter((x) => x.frames); head('Version 2.1 against version 2'); console.log(v.length, 'pages compared,', v.reduce((a, x) => a + x.frames, 0), 'frames,', v.reduce((a, x) => a + x.different, 0), 'different'); }
if (has('autoconsent.json')) { const a = R('autoconsent.json'); head(`Odd presses of autoconsent ${a.version}`); console.log(a.build, a.settings); console.table(a.rows); }
if (has('sealed.json')) { head('Made up pages written by another model, frozen version'); console.log(R('sealed.json').counts, R('sealed-where.json').counts); }
if (has('live.json')) { const r = R('live.json'); head('Live pages, one visit each, frozen version'); console.log('visited', r.visited, 'loaded', r.loaded, r.table); }
if (has('live2.json')) { const r = R('live2.json'); head('Live pages, new sites, version 2'); console.log('visited', r.visited, 'loaded', r.loaded, r.table); }
clock('test', 'Page pass, frozen version, Apple M5, normal priority'); clock('low', 'Page pass, frozen version, Apple M5, low priority'); clock('air', 'Page pass, frozen version, Apple M1'); clock('live', 'Page pass on live pages, frozen version (clock steps of 0.1 ms)');
for (const [v, t] of [['v2', 'version 2'], ['v21', 'version 2.1']]) { clock(v, `Page pass, ${t}, Apple M5, normal priority`); clock(v + '-low', `Page pass, ${t}, Apple M5, low priority`); clock('air-' + v, `Page pass, ${t}, Apple M1`); }
for (const f of readdirSync('results').filter((x) => /^press-/.test(x))) { const r = R(f); head(`The press, ${f}, ${r.cpu}`); console.log(r.n, 'pages. Wait until the notice stands still (median, mean, 95th ms):', r.wait.join(', '), ' click:', r.click.join(', ')); }
for (const [f, v] of [['script-time.json', 'frozen version'], ['script-time-v2.json', 'version 2'], ['script-time-v21.json', 'version 2.1']]) if (has(f)) { const r = R(f); head('Script time of the whole tool, ' + v); console.log(r.what, r.machine); for (const x of r.runs) console.log('  run', x.run, 'Banner Killer', x.ours, 'autoconsent', x.auto); }
