// Pages that are built in a way the reader once could not read. Each one stands for a real site where the notice was missed.
// node test/reading.mjs
import { full } from '../tools/build.mjs'; import { launch } from '../tools/replay.mjs';
const filler = '<p>Some ordinary words of a page about nothing in particular.</p>'.repeat(30), gap = ('<!-- -->' + ' '.repeat(60)).repeat(30);
const bar = (x) => `<div id="n" style="position:fixed;left:0;right:0;bottom:0;background:#fff;padding:20px;z-index:9">${x}</div>`, two = '<button>Accept all</button> <button id="no">Reject all</button>';
const P = {
  // thousands of blanks between the elements used up the room for words
  padding: `<h1>News</h1>${filler}${bar(`<h2>Hello${gap}</h2>${gap}<p>We and our partners use cookies for ads and statistics. You can choose what you allow.</p>${gap}${two}`)}`,
  // a component kit that hides the children of its own elements from scripts
  'silent component': `<script>customElements.define('x-box',class extends HTMLElement{get firstChild(){return null}get childNodes(){return []}})</script><h1>News</h1>${filler}${bar(`<x-box><p>We and our partners use cookies for ads and statistics. You can choose what you allow.</p>${two}</x-box>`)}`,
  // a page served as XML, where the names of elements are in small letters
  xhtml: `<h1>News</h1>${filler}${bar(`<p>We and our partners use cookies for ads and statistics. You can choose what you allow.</p>${two}`)}`,
  // a notice that is part of the page, where the row of buttons also says "cookies"
  'row of buttons': `<div style="background:#eee"><p style="margin:0;padding:10px">We use some necessary cookies to make this service work. We would like to set additional cookies to understand how you use it and to remember your settings.</p><div style="padding:60px 40px;text-align:center"><button style="width:30%;height:90px">Accept all</button> <button id="no" style="width:30%;height:90px">Reject all</button> <a href="/cookies">Cookie policy</a></div></div><h1>News</h1>${filler}`,
  // Swedish without the word cookie or kakor
  'Swedish storage': `<h1>Nyheter</h1>${filler}${bar(`<p>Vi vill lagra information på din enhet för statistik och marknadsföring. Du kan välja om du tillåter spårning.</p><button>Tillåt alla</button> <button id="no">Endast nödvändiga</button>`)}`,
  // the notice stands behind more text than the model reads
  'long text first': `<h1>News</h1>${filler}${bar(`<p>We and our partners use cookies for ads and statistics. You can choose what you allow.</p><div style="height:60px;overflow:auto">${'<p>We use cookies to remember what you like to read on this site.</p>'.repeat(40)}</div>${two}`)}`,
};
const b = await launch(), code = full(); let bad = 0;
await Promise.all(Object.entries(P).map(async ([name, body], i) => {
  const p = await b.newPage({ viewport: { width: 1280, height: 800 } }), xml = name === 'xhtml';
  await p.route('**/*', (r) => r.fulfill(xml ? { contentType: 'application/xhtml+xml', body: `<html xmlns="http://www.w3.org/1999/xhtml"><head><title>t</title></head><body>${body}</body></html>` } : { contentType: 'text/html', body: `<!doctype html><meta charset=utf-8><body>${body}` }));
  await p.goto(`https://p${i}.test/`);
  const r = await p.evaluate(`(async()=>{window.C=[];for(const b of document.querySelectorAll('button'))b.addEventListener('click',()=>{C.push(b.id||b.textContent);(document.getElementById('n')||b.parentNode.parentNode).remove()});${code};const r=await BKRun.once();return{r:r.result,why:r.why,c:C}})()`);
  const ok = r.r === 'refused' && r.c.join() === 'no'; if (!ok) bad++; console.log(ok ? 'ok  ' : 'BAD ', name, r.r, r.why || '', '[' + r.c + ']');
}));
await b.close(); console.log(`${Object.keys(P).length} hard to read pages, ${bad} wrong`); process.exit(bad ? 1 : 0);
