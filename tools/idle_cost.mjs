// How much the watch after hiding costs: style reads and time in our own code on a page that changes a style value 50 times a second. node tools/idle_cost.mjs [tag or commit to compare with]
import { execFileSync } from 'node:child_process'; import { mkdtempSync } from 'node:fs'; import { tmpdir } from 'node:os'; import { launch } from './replay.mjs';
let code; const at = process.argv[2];
if (at) { const d = mkdtempSync(tmpdir() + '/bk-cost-'); execFileSync('sh', ['-c', `git archive ${at} src tools/build.mjs | tar -x -C ${d}`]); code = (await import(d + '/tools/build.mjs')).full(); } else code = (await import('./build.mjs')).full();
const b = await launch(), p = await b.newPage({ viewport: { width: 1280, height: 800 } });
await p.route('https://page.test/**', (r) => r.fulfill({ contentType: 'text/html', body: `<!doctype html><title>x</title>${'<p>Ordinary words of a page.</p>'.repeat(60)}<section id=n style="position:fixed;left:0;right:0;bottom:0;background:#fff;padding:16px"><p>We use cookies. We and our partners use cookies for ads and statistics.</p>${'<span>These cookies help us and our partners to measure visits.</span> '.repeat(60)}<button>Accept all</button></section>` }));
await p.goto('https://page.test/');
console.log(at || 'now', await p.evaluate(`(async()=>{let n=0,ms=0;const g=window.getComputedStyle.bind(window);window.getComputedStyle=(...a)=>{n++;return g(...a)};
const timed=(f)=>(...a)=>{const t=performance.now();try{return f(...a)}finally{ms+=performance.now()-t}},T=setTimeout,I=setInterval;window.setTimeout=(f,m,...a)=>T(timed(f),m,...a);window.setInterval=(f,m,...a)=>I(timed(f),m,...a);
${code};const r=await new Promise((k)=>BKRun.start(k));const wait=(m)=>new Promise((k)=>T(k,m)),out={result:r.result,why:r.why,log:r.log},see=async(name,f)=>{n=0;ms=0;const t=I(f||(()=>{}),20);await wait(5000);clearInterval(t);out[name]={'style reads a second':n/5,'ms a second':+(ms/5).toFixed(2)}};
let y=0;await see('quiet page');await see('style value on html 50 times a second',()=>document.documentElement.style.setProperty('--y',y++));Object.defineProperty(document,'hidden',{value:true});await see('the same in a hidden tab',()=>document.documentElement.style.setProperty('--y',y++));return out})()`));
await b.close();
