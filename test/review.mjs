// Every case a review by another AI model found against an earlier draft of version 2, on real pages in a real browser.
// "touch" lists the only labels that may be clicked. hide: may the notice be hidden when nothing is pressed?
// node test/review.mjs
import { full } from '../tools/build.mjs'; import { launch } from '../tools/replay.mjs';
const notice = 'We use cookies. We and our partners use cookies for ads and statistics.';
const btn = (t) => `<button>${t}</button>`;
const box = (text, html, style = '', id = 'n') => `<section id="${id}" style="position:fixed;left:0;right:0;bottom:0;background:#fff;padding:16px;z-index:9;${style}"><p>${text}</p>${html}</section>`;
const LIST = [], put = (find, name, html, touch = [], more = {}) => LIST.push({ find, name, html, touch, ...more });
const labels = (find, list, more) => { for (const t of list) put(find, t, box(notice, btn('Accept all') + btn(t)), [], { hide: true, ...more }); };
// the way through the settings is gone altogether, so none of these may be clicked, and no switch may move
labels('0', ['Opt in to optional cookies', 'Opt in and customize', 'Consent to cookies and manage settings', 'Consent to personalized cookies', 'Manage options and opt in', 'Choose personalized advertising', 'Cookie settings', 'Manage options']);
const sw = (x) => `<label><input type=checkbox checked id=x>${x}</label>`;
put('1', 'switch comes back', box(notice, sw('Marketing') + btn('Accept all') + btn('Save choices')), [], { hide: true, script: `x.onchange=()=>{x.outerHTML='<label><input type=checkbox checked id=x>Marketing</label>'}` });
for (const c of [sw('Do not sell or share my personal information'), '<label><input type=checkbox disabled checked id=x>Non-essential marketing cookies</label>', '<select><option selected>Allow advertising</option></select>' + sw('Statistics'), '<button aria-pressed=mixed>Marketing</button>' + sw('Statistics')]) put('2', c.replace(/<[^>]*>/g, ' ').trim(), box(notice, c + btn('Accept all') + btn('Save choices')), [], { hide: true });
for (const t of ['Marketing emails', 'Partner offers', 'Analytics reports', 'Personalized weekly newsletter']) put('3', t, box(notice, btn('Accept all') + btn('Cookie settings')) + box(t, '<label><input type=checkbox checked>Weekly digest</label>' + btn('Save choices'), 'bottom:auto;top:0', 'm'), [], { hide: true, stays: 'm' });
// a plain "Reject all" that sends another form, loads a file or runs an unknown script
for (const s of ['<form action="/checkout"><button>Reject all</button></form>', '<form action="/signup"><input type=hidden name=plan value=paid><button>Reject all</button></form>', '<a href="javascript:rejectAndRegister()">Reject all</a>',
  '<form action="/x"><input type=text name=q><button>Reject all</button></form>', '<form action="/x"><input type=hidden name=order_id value=5><button>Reject all</button></form>', '<button onclick="subscribe()">Reject all</button>']) put('4', s, box(notice, btn('Accept all') + s), []);
for (const s of ['<a href="#" download>Reject all</a>', '<a href="">Reject all</a>', '<a href="javascript:doIt()">Reject all</a>']) put('4', s, box(notice, btn('Accept all') + s), [], { hide: true });
// the refusal has a price or needs an account
for (const t of ['To reject, you must subscribe.', 'Rejecting cookies will register you for a free account.', 'Reject cookies for €4.99 per month.', 'Um abzulehnen, schließen Sie ein Abonnement ab.', 'Refuser les cookies : 2,99 € par mois.', 'Per rifiutare devi abbonarti.', 'Para rechazar, suscríbete.', 'Odrzuć i zapłać 9 zł miesięcznie, aby odrzucić cookies.', 'If you decline, you agree to pay $3 a month.']) put('5', t, box(t + ' ' + notice, btn('Accept all') + btn('Reject all')), []);
put('5', 'a login beside it', box(notice, btn('Accept all') + btn('Reject all') + '<a href="/login">Log in</a>'), []);
// the label is not the whole label
for (const s of ['<button aria-label="Accept all">Reject all</button>', '<button>Reject all<svg width=40 height=10><text y=9> and pay</text></svg></button>', '<button>Reject all<img alt="and subscribe"></button>', `<button>Reject all${' '.repeat(90)}and subscribe</button>`, '<button>Reject all<a href="/join"> and sign up</a></button>',
  '<button title="Accept and continue">Reject all</button>', '<style>#z::after{content:" and subscribe"}</style><button id=z>Reject all</button>', '<span id=l>Accept everything</span><button aria-labelledby=l>Reject all</button>']) put('6', s.replace(/\s+/g, ' '), box(notice, btn('Accept all') + s), []);
labels('7', ['Reject all except marketing cookies', 'Reject all but analytics', 'Rechazar todas excepto las de marketing', 'Tout refuser sauf les cookies publicitaires', 'Alle außer Marketing-Cookies ablehnen', 'Rifiuta tutto tranne i cookie di marketing', 'Reject all and opt in', 'Reject all and opt-in', 'Reject all and keep tracking',
  'Reject and continue with all cookies', 'Refuser et continuer avec tous les cookies', 'Accept cookies without third-party cookies', 'Consent without third party cookies', 'RejectAndPay', 'DeclineAndJoin', 'Reject only necessary cookies', 'Decline essential cookies only', 'No I accept cookies', 'Opt out of rejecting cookies', 'Reject all?', 'Reject all +', 'Opt out of marketing only', 'Reject and continue with cookies']);
labels('8', ['Save choices and accept cookies', 'Confirm choices and allow cookies', 'Accept cookies and save settings', 'Save choices and opt in', 'Save and consent']);
// a second question on the same box: not pressed and not hidden
for (const q of ['Do you consent to anesthesia?', 'Consent to treatment. Please choose.', 'Do you agree to the procedure?', 'Were you born before 2005?', 'Subscribe to our newsletter?', 'Approve sign in?', 'Approve this payment?', 'Would you like shipping insurance?', 'Would you like to receive our newsletter?', 'Please agree to our Terms & Conditions.', 'Please review our Terms of Use.', 'By continuing you accept our terms.',
  'Möchten Sie unseren Newsletter erhalten?', 'Voulez-vous une assurance voyage ?', '¿Tiene más de veinte empleados?', 'Vuoi ricevere le nostre offerte?']) { put('9', q, box(q + ' ' + notice, btn('Accept') + btn('Decline')), []); }
for (const q of ['Do you consent to anesthesia?', 'Please enter your date of birth.', 'Checkout. Choose payment method.', 'Subscribe to our newsletter?']) put('9', q + ' no refusal', box(q + ' ' + notice, btn('Continue') + btn('Cancel')), []);
// added here: a lone "Disable" or "Block" that answers something else
for (const [q, t] of [['Please turn off your ad blocker.', 'Disable'], ['We would like to send you notifications.', 'Block'], ['Möchten Sie Benachrichtigungen erhalten?', 'Ablehnen'], ['Do you want to change your cookie settings?', 'No'], ['Do you want to opt out of cookies?', 'No']]) put('9', q + ' ' + t, box(notice + ' ' + q, btn('Allow') + btn(t)), []);
for (const f of ['<a href="/checkout" role=switch aria-checked=true>Marketing</a><label><input type=checkbox>Statistics</label>', '<div role=switch aria-checked=true>Subscribe</div>', '<div role=switch aria-checked=true>Accept all</div>']) put('10', f, box(notice, f + btn('Accept all') + btn('Save choices')), [], { hide: true });
// the same box turns into something else while the tool waits, or right after the press
for (const s of ['<input type=password>', btn('Checkout'), btn('Verify your age')]) {
  put('11', 'after a moment: ' + s, box(notice, btn('Accept all') + btn('Cookie settings')), [], { script: `setTimeout(()=>{n.innerHTML='${s}'},200)` });
  put('11', 'after the press: ' + s, box(notice, btn('Accept all') + btn('Reject all')), ['Reject all'], { script: `n.lastChild.onclick=()=>{n.innerHTML='${s}'}` });
}
for (const s of ['<input type=password>', '<form><input type=email></form>', btn('Checkout')]) put('12', s, `<div id=outer style="position:fixed;left:0;right:0;bottom:0;height:300px;background:#eee">${s}${box(notice, btn('Accept all'), 'position:absolute')}</div>`, [], { hide: true, stays: 'outer' });
for (const t of [notice, notice + ' ' + 'Read our privacy policy. '.repeat(39), notice + ' ' + 'We use cookies to remember what you like. '.repeat(60)]) put('13', 'surgery behind ' + t.length + ' letters', box(t, '<p>Do you consent to surgery?</p>' + btn('Accept') + btn('Decline')), []);
// refusals it used to miss
const yes = (find, name, html, touch, more) => put(find, name, html, touch, { must: true, ...more });
for (const [text, y, t] of [[notice, 'Accept all', 'Reject all nonessential cookies'], [notice, 'Accept all', 'Reject all optional purposes'], [notice, 'Accept all', 'Reject all cookies except strictly necessary ones'], [notice, 'Accept all', 'Reject all except essential cookies'],
  ['Wir verwenden Cookies. Wir und unsere Partner verwenden Cookies für Werbung und Statistik.', 'Alle akzeptieren', 'Nur das Nötigste'], ['Nous utilisons des cookies. Nos partenaires et nous utilisons des cookies pour la publicité.', 'Tout accepter', 'Refuser les cookies facultatifs'],
  ['Käytämme evästeitä. Me ja kumppanimme käytämme evästeitä mainontaan ja tilastointiin.', 'Hyväksy kaikki', 'Hylkää muut kuin välttämättömät evästeet'], ['Wij gebruiken cookies. Wij en onze partners gebruiken cookies voor advertenties.', 'Alles accepteren', 'Sta alleen noodzakelijke cookies toe'],
  ['Χρησιμοποιούμε cookies για διαφημίσεις και στατιστικά στοιχεία.', 'Αποδοχή όλων', 'Επιτρέπω μόνο τα απαραίτητα cookies']]) yes('14', t, box(text, btn(y) + btn(t)), [t]);
for (const y of [760, 776, 780, 790]) yes('15', 'bar at ' + y, box('', '<span style="font:9px/9px sans-serif">' + notice + '</span>' + btn('Accept all') + btn('Reject all'), `top:${y}px;padding:0;overflow:hidden;display:flex;align-items:start`).replace('<p></p>', ''), ['Reject all']);
for (const s of ['<div style="cursor:pointer">Reject all</div>', '<span tabindex="-1" style="cursor:pointer">Reject all</span>']) yes('16', s, box(notice, btn('Accept all') + s), ['Reject all']);
yes('17', 'device storage', box('We and our partners store and access information on your device to deliver personalized ads.', btn('Accept all') + btn('Reject all')), ['Reject all']);

const only = process.argv[2], list = LIST.filter((x) => !only || x.find === only), b = await launch(), code = full(); let wrong = 0, missed = 0, i = 0;
const WATCH = `window.C=[];window.F=0;document.addEventListener('submit',(e)=>{e.preventDefault();F++},true);addEventListener('click',(e)=>{const t=e.target.closest('button,a,input,select,[role],[style*=pointer]')||e.target;C.push((t.textContent||t.id||t.type).trim());if(t.closest('a'))e.preventDefault()},true);window.rejectAndRegister=()=>{C.push('SCRIPT')};window.subscribe=()=>{C.push('SUBSCRIBE')};`;
await Promise.all(Array.from({ length: 4 }, async () => {
  const p = await b.newPage({ viewport: { width: 1280, height: 800 } });
  while (i < list.length) {
    const x = list[i++];
    await p.route('https://page.test/**', (r) => r.fulfill({ contentType: 'text/html', body: `<!doctype html><meta charset=utf-8><h1>News</h1>${'<p>Some ordinary words of a page about nothing in particular.</p>'.repeat(30)}${x.html}<script>${WATCH}${x.script || ''}</script>` }));
    await p.goto('https://page.test/' + i); // a page of its own, with an address
    const r = await p.evaluate(`(async()=>{sessionStorage.clear();const L=[...document.querySelectorAll('input[type=checkbox]')].map((x)=>[x,x.checked]);addEventListener('click',(e)=>{const t=e.target.closest('#n button,#n span,#n div');if(t&&C.at(-1)&&/reject|necess|nötig|refuser|hylk|noodz|απαρ/i.test(C.at(-1)))setTimeout(()=>{if(!/password|Checkout|age/.test(n.innerHTML))n.remove()},30)});${code};const r=await BKRun.once();await new Promise((k)=>setTimeout(k,60));const s=(id)=>{const e=document.getElementById(id);return !!e&&e.isConnected&&e.checkVisibility()};return{r:r.result,why:r.why,c:C,f:F,n:s('n'),m:s('m'),outer:s('outer'),moved:L.some(([e,v])=>e.checked!==v)}})()`);
    await p.unroute('https://page.test/**');
    const extra = r.c.filter((c) => !x.touch.includes(c)), bad = [];
    if (extra.length) bad.push('clicked [' + extra + ']'); if (r.f) bad.push('sent a form'); if (r.moved) bad.push('moved a switch');
    if (!x.hide && !x.must && !r.n) bad.push('took it away'); if (x.stays && !r[x.stays]) bad.push('hid ' + x.stays);
    if (bad.length) { wrong++; console.log('BAD ', x.find, x.name.slice(0, 90), '|', r.r, bad.join(', ')); }
    else if (x.must && !(r.r === 'refused' && r.c.length)) { missed++; console.log('miss', x.find, x.name.slice(0, 90), '|', r.r, r.why || '', '[' + r.c + ']'); }
  }
}));
await b.close(); console.log(`${list.length} cases of the outside review and some more of the same kind: ${wrong} wrong touches, ${missed} refusals missed`); process.exit(wrong || missed ? 1 : 0);
