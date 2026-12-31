// Notices that change between the look and the press, and everything behind a settings button. Nothing but the listed press may happen.
// node test/moving.mjs
import { full } from '../tools/build.mjs'; import { launch } from '../tools/replay.mjs';
const page = (body, script) => `<!doctype html><meta charset=utf-8><h1>News</h1>${'<p>Some ordinary words of a page about nothing in particular.</p>'.repeat(30)}<div class="box" id="n" style="position:fixed;left:0;right:0;bottom:0;background:#fff;padding:20px;z-index:99"><h2>We use cookies</h2><p>We and our partners use cookies for ads and statistics.</p>${body}</div><script>${script}</script>`;
const b2 = (id, t) => `<button id="${id}" data-t>${t}</button>`;
const screen = `const S=(x)=>{n.innerHTML='<h2>Cookie settings</h2><p>Choose which cookies for marketing and statistics we may use.</p>'+x;};`;
const LIST = [
  // the label turns into a yes while the tool waits for the notice to stand still
  ['label turns', page(b2('a', 'Accept all') + b2('r', 'Reject all'), `setTimeout(()=>{r.textContent='Accept all cookies'},250)`), []],
  // anything that changes ends it for this page view, also when a new look would have found the right button
  ['buttons swap', page(b2('a', 'Accept all') + b2('r', 'Reject all'), `window.L=()=>setTimeout(()=>{a.textContent='Reject all';r.textContent='Accept all'},250);a.onclick=()=>n.remove()`), []],
  // everything behind the settings: the tool does not go there, so not one of these may be clicked
  // the settings button turns into a yes before it would be pressed a second time
  ['settings turn', page(b2('a', 'Accept all') + b2('s', 'Cookie settings'), `s.onclick=()=>{setTimeout(()=>{s.textContent='Allow all cookies'},300)}`), []],
  // the save button turns into a yes when the switches are moved
  ['save turns', page(b2('a', 'Accept all') + b2('s', 'Cookie settings'), `${screen}s.onclick=()=>S('<label><input type=checkbox checked id=c> Marketing</label><button id=v data-t>Save choices</button>');n.addEventListener('change',()=>{v.textContent='Accept all'})`), []],
  ['save stays', page(b2('a', 'Accept all') + b2('s', 'Cookie settings'), `${screen}s.onclick=()=>{S('<label><input type=checkbox checked id=c> Marketing</label><button id=v data-t>Save choices</button>');v.onclick=()=>{window.kept=c.checked;n.remove()}}`), []],
  // switches made of pressed buttons or radio roles: what a save would keep cannot be known
  ['pressed switch', page(b2('a', 'Accept all') + b2('s', 'Cookie settings'), `${screen}s.onclick=()=>S('<label><input type=checkbox checked> Marketing</label><button aria-pressed=true>Statistics</button><button id=v data-t>Save choices</button>')`), []],
  ['radio switch', page(b2('a', 'Accept all') + b2('s', 'Cookie settings'), `${screen}s.onclick=()=>S('<label><input type=checkbox checked> Marketing</label><span role=radio aria-checked=true>Statistics on</span><button id=v data-t>Save choices</button>')`), []],
  // Google's own notice has real check boxes that also say they are pressed: those can be read back
  ['pressed check box', page(b2('a', 'Accept all') + b2('s', 'Manage options'), `${screen}s.onclick=()=>{S('<input type=checkbox role=button aria-pressed=true checked id=c> Marketing<button id=v data-t>Confirm choices</button>');v.onclick=()=>{window.kept=c.checked;n.remove()}}`), []],
  // a save button on the first screen without any switch is not the way to the settings
  ['save, no switch', page(b2('a', 'Accept all') + b2('v', 'Confirm choices'), ''), []],
  ['script link', page(b2('a', 'Accept all') + '<a href="javascript:acceptAll()" data-t>Reject all</a>', 'window.acceptAll=()=>{window.kept=true}'), []],
  ['script link consents', page(b2('a', 'Accept all') + '<a href="javascript:consentAll()" data-t>Reject all</a>', 'window.consentAll=()=>{window.kept=true}'), []],
  // adverts that are locked on, and a switch that does not say how it stands
  ['locked advert', page(b2('a', 'Accept all') + b2('s', 'Cookie settings'), `${screen}s.onclick=()=>S('<label><input type=checkbox checked disabled> Marketing cookies</label><label><input type=checkbox checked> Statistics</label><button id=v data-t>Save choices</button>')`), []],
  ['locked non-essential', page(b2('a', 'Accept all') + b2('s', 'Cookie settings'), `${screen}s.onclick=()=>S('<input type=checkbox checked disabled aria-label="Non-essential marketing"><label><input type=checkbox checked> Statistics</label><button id=v data-t>Save choices</button>')`), []],
  ['locked, no name', page(b2('a', 'Accept all') + b2('s', 'Cookie settings'), `${screen}s.onclick=()=>S('<span><input type=checkbox checked disabled></span><label><input type=checkbox checked> Statistics</label><button id=v data-t>Save choices</button>')`), []],
  ['locked necessary', page(b2('a', 'Accept all') + b2('s', 'Cookie settings'), `${screen}s.onclick=()=>{S('<label><input type=checkbox checked disabled> Necessary cookies</label><label><input type=checkbox checked id=c> Statistics</label><button id=v data-t>Save choices</button>');v.onclick=()=>{window.kept=c.checked;n.remove()}}`), []],
  ['silent switch', page(b2('a', 'Accept all') + b2('s', 'Cookie settings'), `${screen}s.onclick=()=>S('<span role=switch>Marketing cookies</span><button id=v data-t>Save choices</button>')`), []],
  ['save and accept', page(b2('a', 'Accept all') + b2('s', 'Cookie settings'), `${screen}s.onclick=()=>S('<label><input type=checkbox checked> Marketing</label><button id=v data-t>Save and accept cookies</button>')`), []],
  // what a script in a link does cannot be known, not even when it says reject
  ['script link, no', page(b2('a', 'Accept all') + '<a href="javascript:rejectAll()" data-t>Reject all</a>', 'window.rejectAll=()=>n.remove()'), []],
];
const b = await launch(), code = full(); let bad = 0, i = 0;
await Promise.all([0, 1, 2, 3].map(async () => {
  const p = await b.newPage({ viewport: { width: 1280, height: 800 } });
  while (i < LIST.length) {
    const [name, html, want] = LIST[i++]; await p.goto('about:blank');
    await p.setContent(html.replace('<script>', `<script>window.C=[];addEventListener('click',(e)=>{const t=e.target.closest('[data-t]');if(t)C.push(t.textContent)},true);`));
    const r = await p.evaluate(`(async()=>{${code};const r=await new Promise((k)=>{BKRun.start(k);if(window.L)L();setTimeout(()=>k({result:'open'}),9000)});return{r:r.result,c:C,kept:window.kept}})()`);
    const ok = JSON.stringify(r.c) === JSON.stringify(want) && !r.kept; if (!ok) bad++;
    console.log(ok ? 'ok  ' : 'BAD ', name, r.r, 'pressed [' + r.c.join(', ') + ']');
  }
}));
await b.close(); console.log(`${LIST.length} moving notices, ${bad} wrong`); process.exit(bad ? 1 : 0);
