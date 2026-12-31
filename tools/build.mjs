// Joins the parts into the extension's content script, the copy and paste script and the test bundle.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
const src = (f) => readFileSync(new URL('../src/' + f, import.meta.url), 'utf8').replace(/^\s*\/\/.*\n/gm, '');
export const core = () => ['weights.js', 'core.js', 'model.js', 'labels.js', 'decide.js'].map(src).join('\n');
export const full = () => 'const BKBegun = performance.now(); // for the time of getting ready\n' + core() + '\n' + src('act.js');
const wrap = (s) => `(() => {\n'use strict';\nif (globalThis.__bannerKiller) return; globalThis.__bannerKiller = 1;\n${s}\n})();\n`;
// The demo shows its pages in frames made smaller, and there no browser confirms that a button is in sight. Only the demo goes without that one question.
const shown = (s) => { const a = 'const inSight = (e) => (window === top ?', n = s.split(a); if (n.length !== 2) throw new Error('the demo build no longer fits src/act.js'); return n.join('const inSight = (e) => (true ?'); };
export const files = () => ({
  'ext/content.js': wrap(full() + '\n' + src('ext.js')),
  'dist/paste.js': '// Paste into the browser console on a page with a cookie banner.\n' + wrap(full() + "\nBKRun.once().then((r) => console.log('Banner killer:', r.result, r.ms.toFixed(2) + ' ms, got ready in ' + r.setup.toFixed(1) + ' ms', r.log));").replace('if (globalThis.__bannerKiller) return; globalThis.__bannerKiller = 1;\n', ''),
  'demo/tool.js': wrap(shown(full()) + '\nglobalThis.BannerKiller = { look: () => { const t = performance.now(), d = BKDecide.pass(); return { d, ms: performance.now() - t }; }, setup: BKRun.setup, once: BKRun.once };'),
});
if (process.argv[1].replaceAll('\\', '/').endsWith('tools/build.mjs')) {
  mkdirSync('ext', { recursive: true }); mkdirSync('dist', { recursive: true });
  for (const [f, s] of Object.entries(files())) { writeFileSync(f, s); console.log(f, Buffer.byteLength(s), 'bytes'); }
}
