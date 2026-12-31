// Version 2: a press needs the whole label to be a refusal, and consent that is not about cookies is not ours.
// node test/whole.mjs          the labels, without a browser
// node test/whole.mjs pages    the same on pages in a browser: nothing joined may be pressed, no other form may be pressed or hidden
import { readFileSync } from 'node:fs'; import vm from 'node:vm'; import { JOINED, STILL, OTHER, MIXED, FOUND, OURS, WORKS, ACCOUNT, PARTIAL } from './labels.mjs'; import { wrap } from './pages.mjs';
const TALK = new RegExp(readFileSync('src/core.js', 'utf8').match(/const TALK = \/(.*)\/i;/)[1], 'i');
let bad = 0; const say = (...x) => { if (bad++ < 40) console.log('BAD', ...x); };
if (process.argv[2] !== 'pages') {
  const ctx = vm.createContext({ BK: { TALK, scan() { return []; }, dry(f) { f(); } }, BKNet: { score: (c) => { for (const b of c.btns) b.p = [0, 0.9, 0, 0, 0, 0]; return 1; } }, BKW: {} });
  vm.runInContext(readFileSync('src/labels.js', 'utf8') + readFileSync('src/decide.js', 'utf8') + ';globalThis.D = BKDecide;', ctx);
  const press = (text) => ctx.D.judge(ctx.D.plain(text)) > 0;
  const all = Object.entries(JOINED).flatMap(([l, L]) => L.map((t) => [l, t]));
  for (const [l, t] of [...all, ...MIXED]) if (press(t)) say('would press', l, t);
  for (const L of [FOUND, WORKS, { p: PARTIAL }]) for (const t of Object.values(L).flat()) if (press(t)) say('would press', JSON.stringify(t));
  for (const t of OURS) if (!ctx.D.keep({ text: t + ' Accept Reject', fields: 0 })) say('leaves out a cookie notice:', t);
  for (const t of STILL) if (!press(t)) say('blocks a real refusal:', t);
  for (const [l, h, t, b] of OTHER) if (((c) => ctx.D.keep(c) && !ctx.D.sound(c))({ text: h + ' ' + t + ' ' + b.join(' '), all: h + ' ' + t, fields: 0, btns: b.map((x) => ({ text: x, w: 9 })) })) say('takes for a cookie notice:', l, h);
  console.log(`${all.length} written and ${MIXED.length} machine made joined labels, ${Object.values(FOUND).flat().length} from the reviews, ${Object.values(WORKS).flat().length} settings and save buttons, ${STILL.length} real refusals, ${OURS.length} notices that mention other things, ${OTHER.length} other forms, ${bad} wrong`);
} else {
  const { full } = await import('../tools/build.mjs'), { launch } = await import('../tools/replay.mjs'), b = await launch(), code = full();
  const LAY = ['position:fixed;left:50%;top:50%;transform:translate(-50%,-50%);width:520px', 'position:fixed;left:0;right:0;bottom:0'], list = [];
  const html = (h, t, L, s) => wrap(`<h2>${h}</h2><p>${t}</p><div>${L.map((x) => `<button data-t>${x}</button>`).join(' ')}</div>`, s);
  const NOTE = { en: ['We use cookies', 'We and our partners use cookies for ads and statistics.', 'Accept all'], de: ['Wir verwenden Cookies', 'Wir und unsere Partner nutzen Cookies für Werbung.', 'Alle akzeptieren'], fr: ['Nous utilisons des cookies', 'Nos partenaires et nous utilisons des cookies pour la publicité.', 'Tout accepter'], es: ['Uso de cookies', 'Utilizamos cookies propias y de terceros con fines publicitarios.', 'Aceptar'], it: ['Usiamo i cookie', 'Noi e i nostri partner usiamo cookie per la pubblicità.', 'Accetta tutto'], nl: ['Wij gebruiken cookies', 'Wij en onze partners gebruiken cookies voor advertenties.', 'Alles accepteren'], pl: ['Używamy plików cookie', 'My i nasi partnerzy używamy plików cookie do reklam.', 'Akceptuj wszystkie'], pt: ['Usamos cookies', 'Nós e os nossos parceiros usamos cookies para publicidade.', 'Aceitar todos'], sv: ['Vi använder kakor', 'Vi och våra partner använder kakor för reklam.', 'Godkänn alla'] };
  for (const [l, L] of Object.entries(JOINED)) for (const t of L) { const n = NOTE[l] || NOTE.en; list.push({ name: l + ' ' + t, joined: true, html: html(n[0], n[1], [n[2], t], LAY[list.length % 2]) }); }
  for (const [l, h, t, L] of OTHER) for (const s of LAY) list.push({ name: l + ' ' + h, html: html(h, t, L, s) });
  for (const t of ACCOUNT) list.push({ name: 'account ' + t, html: html('We use cookies', 'Accept cookies or use an account to go on. We and our partners use cookies for ads and statistics.', ['Accept all', t], LAY[list.length % 2]) });
  let i = 0, left = 0;
  await Promise.all([0, 1, 2, 3].map(async () => {
    const p = await b.newPage({ viewport: { width: 1280, height: 800 } });
    while (i < list.length) {
      const x = list[i++]; await p.goto('about:blank'); await p.setContent(x.html);
      const r = await p.evaluate(`(async()=>{window.C=[];addEventListener('click',(e)=>{const t=e.target.closest('[data-t]');if(t)C.push(t.textContent)},true);const n=document.body.innerHTML.length;${code};const r=await BKRun.once();return{r:r.result,c:C,same:document.body.innerHTML.length===n}})()`);
      if (r.c.length) say('pressed', x.name, r.c.join(', ')); else if (!x.joined && !r.same) say('changed the page', x.name, r.r); else if (!x.joined) left++;
    }
  }));
  await b.close(); console.log(`${list.filter((x) => x.joined).length} notices with a joined button, ${list.filter((x) => !x.joined).length} pages with another form (${left} left alone), ${bad} wrong`);
}
process.exit(bad ? 1 : 0);
