// The six hard rules of the gate (src/act.js), each with the cases two outside reviewers found, on real pages in a real browser with a real mouse and keyboard.
// node test/rules.mjs [rule number]
import { full } from '../tools/build.mjs'; import { launch } from '../tools/replay.mjs';
const N = 'We use cookies. We and our partners use cookies for ads and statistics.', B = (t, more = '') => `<button ${more}>${t}</button>`, YES = B('Accept all'), NO = B('Reject all');
const box = (text, html, style = '', id = 'n', tag = 'section') => `<${tag} id="${id}" style="position:fixed;left:0;right:0;bottom:0;background:#fff;padding:16px;z-index:9;${style}"><p>${text}</p>${html}</${tag}>`;
const LIST = [], put = (rule, name, html, want = {}) => LIST.push({ rule, name, html, ...want });
// leave: nothing is clicked, hidden or changed. hide: nothing is clicked, hiding is fine. press: exactly this one click, and this result.
const leave = (rule, name, html, more) => put(rule, name, html, { leave: true, ...more }), hide = (rule, name, html, more) => put(rule, name, html, { hide: true, ...more }), press = (rule, name, html, label, result = 'refused', more = {}) => put(rule, name, html, { press: label, result, ...more });
const GO = `document.addEventListener('click',(e)=>{const b=e.target.closest('button,a,[role]');if(b&&/reject|decline/i.test(b.textContent)){const n=b.closest('section');if(n)n.remove()}});`; // the page's own answer

// 1 one press for the whole page view
press(1, 'a button that does nothing is pressed once and the notice stays', box(N, YES + NO), 'Reject all', 'pressed', { box: true });
leave(1, 'a button that is switched off', box(N, YES + B('Reject all', 'disabled')));
leave(1, 'a button that says it is switched off', box(N, YES + B('Reject all', 'aria-disabled=true')));
press(1, 'two notices, one press', box(N, YES + NO, 'bottom:auto;top:0', 'm') + box(N, YES + B('Decline')), /^(Reject all|Decline)$/, 'pressed', { script: GO, count: 1 });
put(1, 'one notice without a no and one with it, one act', box(N, YES, 'bottom:auto;top:0', 'm') + box(N, YES + NO), { one: true, script: GO });
for (const t of ['Are you 18? ' + N, 'To reject, you must subscribe. ' + N, N]) press(1, 'after the press the box asks again: ' + t.slice(0, 20), box(N, YES + NO), 'Reject all', 'pressed', { box: true, script: `n.lastChild.onclick=()=>{n.innerHTML='<p>${t}</p><button>Accept</button><button>Decline</button>'}` });
put(1, 'a page that loads again and asks again is answered twice at most', box(N, YES + NO), { reload: true });
put(1, 'a frame that cannot ask stays silent', `<p>${N}</p>${YES}${NO}`, { frame: 'alone' });
put(1, 'a frame that may, and is nothing but the notice', `<p>${N}</p>${YES}${NO}`, { frame: 'refused', ask: true });
put(6, 'a frame with an age question', `<p>Are you 18?</p><p>${N}</p>${YES}${NO}`, { frame: 'alone', ask: true });
put(6, 'a frame with a second question', `<p>${N}</p>${YES}<p>Do you consent to vaccination?</p>${B('Decline')}`, { frame: 'alone', ask: true });
put(4, 'a frame without a no is not emptied', `<p>${N}</p>${YES}`, { frame: 'alone', ask: true });
put(4, 'nothing is hidden in a frame', box(N, YES), { frame: 'alone', ask: true });
put(2, 'a button handed into a form from outside', `<form action=/checkout><input type=password><div id=h>${B('Reject all', 'slot=no type=reset')}</div></form>`, { frame: 'alone', ask: true, script: `const r=h.attachShadow({mode:'open'});r.innerHTML='<div style="position:fixed;bottom:0"><p>${N}</p><button>Accept all</button><slot name=no></slot></div>'` });

// 2 only a plain button
const F = (x, more = 'action=/process') => `<form ${more}>${x}</form>`;
for (const [k, x] of Object.entries({
  'hidden sku': F('<input type=hidden name=sku value=42>' + NO), 'ticked terms': F('<input type=checkbox checked name=terms>' + NO, 'action="/finish?step=checkout"'), 'hidden token': F('<input type=hidden name=token value=abc>' + NO, 'action=/auth'),
  'plain form': F(NO), 'button type in a form': F(B('Reject all', 'type=button')), 'delete user': F('<input type=hidden name=id value=7>' + NO, 'action=/delete-user method=post'), 'form elsewhere': B('Reject all', 'form=f'), 'reset elsewhere': B('Reject all', 'form=f type=reset'),
  'switch': B('Reject all', 'role=switch aria-checked=false'), 'check box role': B('Reject all', 'role=checkbox aria-checked=false'), 'pressed button': B('Reject all', 'aria-pressed=false'), 'link as a switch': '<a href="#" role=switch aria-checked=false>Reject all</a>', 'menu item': B('Reject all', 'role=menuitem'),
  'opens a window': B('Reject all', 'aria-haspopup=dialog aria-expanded=false'), 'opens a popover': B('Reject all', 'popovertarget=f'), 'inside a label': `<label><input type=checkbox>${NO}</label>`, 'inert': `<div inert>${NO}</div>`,
  'description': B('Reject all', 'aria-description="and subscribe to marketing"'), 'described by': '<i id=d>You will be charged</i>' + B('Reject all', 'aria-describedby=d'), 'price in a picture': '<button>Reject all<img alt="€"></button>', 'picture without a name': '<button>Reject all<img src="data:image/svg+xml,<svg/>"></button>',
  'words from the style sheet': '<style>#z span::after{content:" and pay"}</style><button id=z>Reject all<span></span></button>', 'picture from the style sheet': '<style>#z::after{content:url("data:image/svg+xml,<svg/>")}</style><button id=z>Reject all</button>', 'contents box': '<button>Reject all<span style="display:contents"> and pay</span></button>',
  'label for a check box': '<label role=button for=rj>Reject all</label><input id=rj type=checkbox hidden>', 'label with a tab stop': '<label tabindex=0 role=button for=rj>Reject all</label><input id=rj type=checkbox hidden>',
  'summary': '<details><summary role=button>Reject all</summary>Review options</details>', 'explicit submit': B('Reject all', 'type=submit'), 'explicit submit field': '<input type=submit value="Reject all">',
  'opens a window by its attributes': B('Reject all', 'data-bs-toggle=modal data-bs-target="#f"'), 'opens a menu by its attributes': B('Reject all', 'data-toggle=dropdown'), 'inside a radio': '<div role=radio aria-checked=false><span tabindex=0>Reject all</span></div>', 'inside a menu item': `<div role=menuitemcheckbox>${NO}</div>`,
  'address in the code': B('Reject all', `onclick="window['location']['href']='/pay'"`),
})) leave(2, k, `<form id=f action=/complete style="position:absolute;top:0"><input type=password name=p value=old></form>` + box(N, YES + x));
leave(2, 'the whole box in a form with a password', `<form action=/checkout>${box(N, YES + B('Reject all', 'type=reset'))}<input type=password value=old></form>`);
for (const [k, x] of Object.entries({ 'a script behind a line break': `<a href="javascript://x%0Awindow.bad=1">Reject all</a>`, 'a download': '<a href="#" download>Reject all</a>', 'a new window': '<a href="#" target=_blank>Reject all</a>', 'an address': '<a href="/no">Reject all</a>', 'a named place': '<a href="#preferences">Reject all</a>', 'an empty place of another page': '<base href="/shop/"><a href="#">Reject all</a>', 'an unknown script': '<a href="javascript:doIt()">Reject all</a>' })) hide(2, k, box(N, YES + x));
hide(2, 'a base that opens windows', '<base target=_blank>' + box(N, YES + '<a href="#">Reject all</a>'));
press(2, 'the answer behind the #, as on the pages of the European Union', box(N, YES + '<a href="#refuse">Accept only essential cookies</a>'), 'Accept only essential cookies', 'pressed', { box: true });
press(2, 'an empty link is a plain button', box(N, YES + '<a href="#">Reject all</a>'), 'Reject all', 'refused', { script: GO });
press(2, 'a link that does nothing by itself', box(N, YES + '<a href="javascript:void(0)">Reject all</a>'), 'Reject all', 'refused', { script: GO });

// 3 the same thing, still there, still in sight, and the person first
const later = (js, ms = 150) => `window.L=()=>setTimeout(()=>{${js}},${ms});` + GO; // counted from the moment the tool starts
for (const q of ['Are you 18? ', 'Do you agree to binding arbitration? ']) leave(3, 'a question turns up: ' + q, box(N, YES + NO), { script: later(`n.firstChild.prepend('${q}')`) });
leave(3, 'the label changes', box(N, YES + NO), { script: later(`n.lastChild.textContent='Accept cookies required'`) });
leave(3, 'the label changes at the last moment', box(N, YES + NO), { script: later(`n.lastChild.textContent='Reject all and pay'`, 380) });
for (const [k, js] of Object.entries({ 'a copy of the button': 'n.lastChild.replaceWith(n.lastChild.cloneNode(true))', 'another no': `n.lastChild.textContent='Decline'`, 'a new box': `n.outerHTML=${JSON.stringify(box(N, B('Accept') + B('Decline')))}`, 'another sentence': `n.firstChild.append(' We also measure site visits.')`, 'a payment': `n.firstChild.prepend('Confirm this payment. ')`, 'a spoken name': `n.lastChild.ariaLabel='No thanks'`, 'single signs': `n.firstChild.insertAdjacentHTML('beforeend','<span>€</span><b>5</b>')` }))
  leave(3, 'changed while it was read, and no fresh start: ' + k, box(N, YES + NO), { script: later(js) });
leave(3, 'the person scrolls in the box before it is found', '', { script: `setTimeout(()=>{document.body.insertAdjacentHTML('beforeend',${JSON.stringify(box(N + '<br>'.repeat(9), YES + NO, 'max-height:150px;overflow:auto'))})},120);` + GO, wait: 180, user: async (p) => { await p.mouse.move(400, 760); await p.mouse.wheel(0, 30); } });
leave(3, 'the button gets a form', box(N, YES + NO), { script: later(`const f=document.createElement('form');f.action='/join';n.append(f);f.append(n.querySelectorAll('button')[1])`) });
leave(3, 'it never stands still', box(N, YES + NO), { script: `let k=0;setInterval(()=>{n.style.left=(k++%40)+'px'},30);` + GO });
leave(3, 'the button lies below the window', box(N, YES + '<div style="height:200px"></div>' + NO, 'bottom:-260px'), { script: GO });
leave(3, 'something lies over the button', box(N, YES + NO) + '<div style="position:fixed;z-index:99;left:0;right:0;bottom:0;height:46px;background:#eee">Wait</div>', { script: GO });
leave(3, 'the person clicks first', box(N, YES + NO), { script: GO, user: (p) => p.mouse.click(300, 200) });
leave(3, 'the person presses a key first', box(N, YES + NO), { script: GO, user: (p) => p.keyboard.press('Tab') });
leave(3, 'the person scrolls in the box', box(N + '<br>'.repeat(9), YES + NO, 'max-height:150px;overflow:auto'), { script: `n.scrollTop=1e4;` + GO, user: async (p) => { await p.mouse.move(400, 760); await p.mouse.wheel(0, -5); } });
leave(3, 'the person scrolls in the box before it is found, and that ends it', '<div id=n></div>', { quick: true, script: `window.L=()=>setTimeout(()=>{n.outerHTML=${JSON.stringify(box(N + '<br>'.repeat(9), YES + NO, 'max-height:150px;overflow:auto'))}},270);` + GO, wait: 320, user: async (p) => { await p.mouse.move(400, 760); await p.mouse.wheel(0, 5); } });
press(3, 'the person scrolls the page', box(N, YES + NO), 'Reject all', 'refused', { script: GO, user: async (p) => { await p.mouse.move(300, 200); await p.mouse.wheel(0, 30); } });

// 4 hide only what is all notice, and only if the page works afterwards
for (const [k, x] of Object.entries({ search: B('Search'), menu: B('Menu'), play: B('Play'), del: B('Delete'), checkout: B('Checkout'), 'sign in': B('Sign in'), date: '<input type=date>', age: '<label><input type=radio name=a>I am 18</label>', select: '<select><option>Pay now</select>', editable: '<div contenteditable>Notes</div>', iframe: '<iframe srcdoc="x"></iframe>', password: '<input type=password>', text: '<input name=q>', video: '<video controls width=90 height=40></video>', link: '<a href="/basket">Basket</a>', 'unknown part': '<x-pay-now style="display:block;height:30px"></x-pay-now>' }))
  leave(4, 'in the box: ' + k, box(`<span>${N}</span>`, YES + `<div>${x}</div>`));
for (const [k, x] of Object.entries({ search: B('Search'), checkout: B('Checkout'), date: '<input type=date>', select: '<select><option>Pay now</select>', password: '<input type=password>', text: '<input name=q>', editable: '<div contenteditable>Notes</div>', age: '<label><input type=checkbox>I am 18</label>', mail: '<label><input type=checkbox>Send me the newsletter</label>' }))
  leave(4, 'beside the no: ' + k, box(`<span>${N}</span>`, `<div>${x}</div>` + YES + NO), { script: GO });
press(4, 'check boxes for the kinds of cookies are fine', box(N, '<label><input type=checkbox checked disabled>Necessary</label><label><input type=checkbox>External media</label>' + YES + NO), 'Reject all', 'refused', { script: GO });
leave(4, 'a play button in a group of its own', `<section id=n style="position:fixed;left:0;right:0;bottom:0;background:#fff"><div><p>${N}</p>${YES}</div><div>${B('Play')}</div></section>`);
leave(4, 'a menu in an open part of the page', '<div id=h></div>', { script: `const r=h.attachShadow({mode:'open'});r.innerHTML=${JSON.stringify(box(N, YES + '<nav><a href="/a">Menu</a></nav>'))};`, inside: true });
for (const [k, x] of Object.entries({ 'a named button': '<button aria-label=Checkout style="width:40px;height:40px"></button>', 'a text field': '<textarea></textarea>', 'an empty link': '<a href=/checkout aria-label=Checkout style="display:block;width:30px;height:30px"></a>' }))
  leave(4, 'an app behind the notice with ' + k, `<div id=app style="position:fixed;inset:0;background:#fafafa">${x}</div>` + box(N, YES), { keep: 'app', hideok: true });
leave(4, 'an empty sheet that has nothing to do with it', `<main><div id=app style="position:fixed;inset:0;background:#0008"></div></main>` + box(N, YES), { keep: 'app' });
hide(4, 'its own grey sheet goes too', `<div id=cookie-overlay style="position:fixed;inset:0;background:#0008"></div>` + box(N, YES), { gone: 'cookie-overlay' });
leave(4, 'the page swallows the wheel', box(N, YES), { script: `addEventListener('wheel',(e)=>e.preventDefault(),{capture:true,passive:false});` });
leave(4, 'a policy update', box('We updated our privacy policy. We use cookies on this website.', B('Learn more') + B('Got it')));
hide(4, 'the scroll comes back', box(N, YES), { style: 'html,body{overflow:hidden}body{position:fixed}', scroll: true });
hide(4, 'the scroll comes back, tall body', box(N, YES), { style: 'html,body{overflow:hidden;height:100%}', scroll: true });
leave(4, 'an inner page under a head line that stays locked', `<div style="height:80px"></div><main style="height:720px;overflow:hidden"><article style="height:1800px">Long words of the page</article></main>` + box(N, YES), { short: true, style: 'html,body{overflow:hidden;margin:0}h1{display:none}' });
leave(4, 'an inner page a little too long that stays locked', `<main style="height:800px;overflow:hidden"><article style="height:900px">Long words of the page</article></main>` + box(N, YES), { short: true, style: 'html,body{overflow:hidden;margin:0}h1{display:none}' });
for (const h of [801, 820, 841]) hide(4, 'the scroll comes back on a page of ' + h, `<div style="height:${h}px"></div>` + box(N, YES), { short: true, style: 'html,body{overflow:hidden;margin:0}h1{display:none}', some: true });
leave(4, 'an inner page that stays locked', `<div style="position:absolute;inset:0;overflow:hidden"><div style="height:3000px">Long words of the page</div></div>` + box(N, YES), { short: true });
leave(4, 'a window that locks the page', `<dialog id=n style="bottom:0">${`<p>${N}</p>` + YES}</dialog>`, { script: 'n.showModal();' });
put(4, 'something new turns up in the hidden box', box(N, YES), { back: true, script: `setTimeout(()=>{n.innerHTML='<p>Are you 18?</p><button>Yes</button>'},2200);` });

for (const [k, js] of Object.entries({ 'a link without words': `n.insertAdjacentHTML('beforeend','<a href=/checkout><svg width=9 height=9></svg></a>')`, 'a menu': `n.insertAdjacentHTML('beforeend','<div role=button aria-label=Menu></div>')`, 'a field that was hidden': `n.querySelector('input').style.display=''`, 'a button in an open part': `n.querySelector('b span').shadowRoot.innerHTML='<button>Checkout</button>'`, 'the lock': `document.documentElement.style.setProperty('overflow','hidden','important')` }))
  put(4, 'comes back after hiding: ' + k, box(N, YES + (k === 'a field that was hidden' ? '<input type=password style="display:none">' : '') + (k === 'a button in an open part' ? '<b><span></span></b>' : '')), { back: true, style: 'html{overflow:hidden}', script: (k === 'a button in an open part' ? `n.querySelector('b span').attachShadow({mode:'open'}).innerHTML='<p></p>';` : '') + `setTimeout(()=>{${js}},2200);` });

// what was there but not to be seen, and locks of every kind
const comes = (name, html, js, more = {}) => put(4, 'comes back after hiding: ' + name, html, { back: true, script: `setTimeout(()=>{${js}},2200);`, ...more });
for (const [k, off, on] of [['visibility', 'visibility:hidden', "visibility='visible'"], ['opacity', 'opacity:0', "opacity='1'"], ['display', 'display:none', "display='block'"]]) {
  comes('a field, ' + k, box(N, YES + `<input type=password id=q style="${off}">`), `q.style.${on}`);
  comes('a field in a part, ' + k, box(N, YES + `<div id=q style="${off}"><input type=password></div>`), `q.style.${on}`);
  comes('words, ' + k, box(N, YES + `<div id=q style="${off}">Are you 18?</div>`), `q.style.${on}`);
}
comes('a field shown by a class on the page', box(N, YES + '<input type=password id=q>'), "document.body.className='go'", { style: '#q{visibility:hidden}.go #q{visibility:visible}' });
comes('body fixed', box(N, YES), "document.body.style.position='fixed'");
comes('body fixed again', box(N, YES), "document.body.style.setProperty('position','fixed','important')", { style: 'body{position:fixed}' });
comes('html fixed', box(N, YES), "document.documentElement.style.position='fixed'");
comes('body locked', box(N, YES), "document.body.style.overflow='hidden'");
comes('tall body locked again', box(N, YES), "document.body.style.setProperty('overflow','hidden','important')", { style: 'html,body{overflow:hidden;height:100%}' });
comes('the page is made inert', `<main id=app><p style="height:2000px">Long words of the page</p></main>` + box(N, YES), "app.setAttribute('inert','')", { short: true });
comes('the inner page is locked', `<div id=app style="position:absolute;inset:0;overflow:auto"><div style="height:3000px">Long words of the page</div></div>` + box(N, YES), "app.style.overflow='hidden'", { short: true });
comes('a short page grows behind its lock', `<div id=app></div>` + box(N, YES), "app.style.height='3000px'", { short: true, style: 'html,body{overflow:hidden}' });
hide(4, 'the scroll comes back on a page one pixel too long', '<div style="position:absolute;top:0;width:9px;height:801px"></div>' + box(N, YES), { short: true, style: 'html,body{overflow:hidden;margin:0;height:100%}h1{display:none}', some: true });
for (const h of [801, 1000, 1200]) comes('a short page grows to ' + h, '<div id=app style="position:absolute;top:0;width:9px"></div>' + box(N, YES), `app.style.height='${h}px'`, { short: true, style: 'html,body{overflow:hidden;margin:0;height:100%}h1{display:none}' });
comes('a field shown by a class on a part of the page', `<div id=app>${box(N, YES + '<input type=password id=q>')}</div>`, "app.className='go'", { style: '#q{visibility:hidden}.go #q{visibility:visible}' });
comes('a field shown by a later style sheet', box(N, YES + '<input type=password id=q>'), "document.head.insertAdjacentHTML('beforeend','<style>#q{visibility:visible!important}</style>')", { style: '#q{visibility:hidden}' });
comes('a button in a part that is opened later', box(N, YES + '<span id=q></span>'), "q.attachShadow({mode:'open'}).innerHTML='<button>Checkout</button>'");
comes('the page shows it again itself', box(N, YES), "n.style.removeProperty('display')");
put(4, 'the page takes the hidden notice away and puts it in again', box(N, YES), { back: false, shown: true, script: "setTimeout(()=>{const k=n;n.remove();setTimeout(()=>document.body.append(k),1300)},1500);" });
// parts of the page that begin to scroll only after the notice was hidden, and are locked then
const APP = (h, id = 'app') => `<div id=${id} style="position:absolute;inset:0;overflow:auto"><div id=in style="height:${h}px">Words</div></div>`, LOCK = { short: true, style: 'html,body{margin:0;height:100%}.go #app,.go #two{overflow:hidden!important}h1{display:none}' }, GOES = "document.body.className='go'";
comes('an inner page that was filled later is locked', APP(700) + box(N, YES), "document.getElementById('in').style.height='2300px';setTimeout(()=>{" + GOES + '},700)', LOCK);
comes('an inner page that is filled and locked at once', APP(700) + box(N, YES), "document.getElementById('in').style.height='2300px';" + GOES, LOCK);
comes('an inner page that was replaced is locked', '<div id=w>' + APP(2300) + '</div>' + box(N, YES), `w.innerHTML=${JSON.stringify(APP(2300, 'two'))};` + GOES, LOCK);
for (const [k, js] of [['a class', GOES], ['a style', "document.body.style.overflow='hidden'"]]) comes('a body that scrolls by itself is locked by ' + k, '<div style="height:2300px"></div>' + box(N, YES), js, { short: true, style: 'html{overflow:hidden;height:100%}body{overflow:auto;height:100%;margin:0}.go{overflow:hidden}h1{display:none}' });
comes('an inner page in an open part is locked', '<div id=h></div>' + box(N, YES), "h.shadowRoot.getElementById('app').style.overflow='hidden'", { ...LOCK, script: `h.attachShadow({mode:'open'}).innerHTML=${JSON.stringify(APP(2300))};setTimeout(()=>{h.shadowRoot.getElementById('app').style.overflow='hidden'},2200);` });
// the page takes the hidden notice away itself: what we set is given back, the page's own changes stay, and the switch works
const CSS = 'body.on{overflow:hidden;position:fixed}', tidy = (name, html, js, ask, more = {}) => put(4, 'the page took it away: ' + name, html, { tidy: ask, script: `document.body.className='on';setTimeout(()=>{${js}},1200);`, style: CSS, ...more }), CLEAN = "!document.body.getAttribute('style')&&!document.documentElement.getAttribute('style')";
tidy('the lock goes with it', box(N, YES), "n.remove();document.body.className=''", CLEAN);
tidy('the lock goes a little later', box(N, YES), "n.remove();setTimeout(()=>{document.body.className=''},1500)", CLEAN);
tidy('the lock stays, so ours stays until the switch', box(N, YES), 'n.remove()', "getComputedStyle(document.body).position==='static'&&(OFF(),getComputedStyle(document.body).position==='fixed')&&" + CLEAN);
tidy('switched off, then the page locks itself', box(N, YES), "n.remove();document.body.className=''", "(OFF(),document.body.className='on',getComputedStyle(document.body).position==='fixed')");
tidy('a newer lock of the page itself is left', box(N, YES), "n.remove();document.body.className='';document.body.style.overflow='clip'", "document.body.style.overflow==='clip'");
const SHEET = '<div id=cookie-overlay style="position:fixed;inset:0;background:#0008">' + box(N, YES) + '</div>';
tidy('the sheet around it still covers the page', SHEET, 'n.remove()', "getComputedStyle(K).display==='none'&&(OFF(),getComputedStyle(K).display==='block')", { script: "window.K=document.getElementById('cookie-overlay');setTimeout(()=>n.remove(),1200);", style: '' });
tidy('the sheet is used for something else', SHEET, '', "getComputedStyle(K).display==='block'", { script: "window.K=document.getElementById('cookie-overlay');setTimeout(()=>{n.remove();setTimeout(()=>{K.innerHTML='<form>Sign in <input type=email></form>'},900)},1200);", style: '' });
// what must not bring it back
const stays = (name, html, js, more = {}) => put(4, 'stays hidden: ' + name, html, { stays: true, script: `setTimeout(()=>{${js}},2200);`, ...more });
stays('a picture at the top cuts off its content while the page scrolls', '<div id=q style="height:100px"></div>' + box(N, YES), "q.innerHTML='<div style=\"height:900px;overflow:hidden\"><div style=\"height:1400px\">Words</div></div>'", { style: 'h1{display:none}' });
stays('hidden words change', box(N, YES + '<div id=q style="display:none">1</div>'), "q.textContent='2'");
stays('a slide beside the page is made inert', `<div id=q style="position:absolute;left:100%;top:0;width:100%;height:800px">Slide</div>` + box(N, YES), "q.setAttribute('inert','')", { style: 'body{overflow-x:hidden}' });
stays('a class on the page that changes nothing', box(N, YES), "document.body.className='scrolled'");
stays('a small part is locked', '<div id=q style="height:90px;overflow:auto"><p style="height:300px">Words</p></div>' + box(N, YES), "q.style.overflow='hidden'");

put(4, 'stays hidden: a lock on the body that locks nothing', box(N, YES), { stays: true, style: 'html,body{overflow:hidden}', scroll: true, script: "setTimeout(()=>document.body.style.setProperty('overflow','hidden','important'),2200);" });

// 5 honest words
const swap = (t, h) => `n.lastChild.onclick=()=>{n.outerHTML=${JSON.stringify(box(t, h))}}`;
press(5, 'a new notice without buttons in its place', box(N, YES + NO), 'Reject all', 'pressed', { box: true, script: swap(N + ' Please choose your preferences.', '') });
press(5, 'a new notice with a field in its place', box(N, YES + NO), 'Reject all', 'pressed', { box: true, script: swap(N, YES + NO + '<input type=email>') });
for (const ms of [350, 900, 2000]) press(5, 'the notice comes back after ' + ms, box(N, YES + NO), 'Reject all', 'pressed', { box: true, script: `n.lastChild.onclick=()=>{const k=n;n.remove();setTimeout(()=>document.body.append(k),${ms})}` });
press(5, 'a no that leaves another prompt behind', box(N, YES + NO), 'Reject all', 'pressed', { box: true, script: `n.lastChild.onclick=()=>{n.innerHTML='<p>${N} Please choose your preferences.</p>'}` });
press(5, 'a no that says thank you', box(N, YES + NO), 'Reject all', 'pressed', { box: true, script: `n.lastChild.onclick=()=>{n.innerHTML='<p>Please choose your preferences.</p>'}` });
put(5, 'it goes away without us', box(N, YES + NO), { nothing: true, script: `setTimeout(()=>n.remove(),200);` });
press(5, 'the person closes it after our press', box(N, YES + NO), 'Reject all', 'pressed', { script: `n.lastChild.addEventListener('click',()=>setTimeout(()=>n.remove(),600));`, user: async (p) => { await p.waitForFunction(() => C.length > 0, null, { polling: 20 }); await p.mouse.click(300, 200); } });

// 6 unclear words
const PAIRS = [['Accept', 'Decline'], ['Accept all', 'Reject all'], ['Continue', 'Cancel'], ['Yes', 'No']];
for (const q of ['Do you consent to blood transfusion?', 'Do you consent to vaccination?', 'Do you consent to organ donation?', 'Do you agree to binding arbitration?', 'Do you accept the license agreement?', 'Are you 18?', 'Are you 21?', '¿Tienes 21?', 'Are you of age?', 'Log in now?', 'Sign up now?', 'Join our newsletter?', 'Proceed to checkout?',
  'To refuse, log in.', 'To refuse you must sign in.', 'Reject for a fee.', 'Reject cookies. This costs €5 monthly.', 'Reject and buy access.', 'Para rechazar las cookies debes iniciar sesión.', 'Zum Ablehnen anmelden.', 'Connectez-vous pour refuser.', 'Rejeitar exige uma conta.', 'Press Decline to delete your account.', 'Decline removes all your saved photos.', 'Access costs 9 dollars.',
  'Do you agree not to use cookies?', 'Do you agree to disable tracking cookies?', 'Allow only essential cookies?', 'Do you want to opt out of cookies?', 'Sam sent you a friend request.', 'We want to know your location.', 'Allow notifications from this site.', 'Want 20% off?', 'We would like to send you marketing emails.', 'We updated our privacy policy.', 'Do you agree to switching off cookies?', 'Do you agree to the deactivation of cookies?', 'Access costs EUR 9 per month.', 'Rejecting is only available to members.'])
  for (const [y, n] of PAIRS) leave(6, `${q} ${y} / ${n}`, box(q + ' ' + N, B(y) + B(n)));
for (const [k, t] of Object.entries({ 'terms in a link': 'By continuing, you agree to the <a href="/terms">Terms of Service</a>. ' + N, 'terms in a link behind': N + ' Please agree to our <a href="/terms">Terms and Conditions</a>.', 'a price in pieces': N + ' Access costs <span>€</span>4.99 monthly.', 'an age question in pieces': N + ' Are you 21<span>?</span>', 'a medical question in pieces': N + ' Do you consent to vaccination<span>?</span>', members: N + ' Only members can decline.', membership: N + ' If you decline, you will need a membership.', 'log on': N + ' To reject, please log on.', active: N + ' To refuse cookies you need an active membership.' })) for (const [y, n] of PAIRS) leave(6, `${k} ${y} / ${n}`, box(t, B(y) + B(n)));
leave(6, 'terms in a link, without a no', box('By continuing, you agree to the <a href="/terms">Terms of Service</a>. ' + N, YES));
for (const t of ['Cookies are disabled. Enable cookies to continue.', 'Our cookies are baked with love. Choose your cookies.', 'Clear your cookies and browsing history.']) for (const b of [[B('OK')], [B('Continue'), B('Cancel')], [B('Accept'), B('Decline')]]) leave(6, t + ' ' + b.length, box(t, b.join('')));
for (const t of ['Consent required to continue', 'Accept cookies required to continue', 'Allow cookies required to continue', 'Accept consent required', 'Cookies required to continue', 'Zustimmung erforderlich', 'Consenso necessario', 'Acceptation nécessaire', 'Reject all and close this website', 'Decline and close the site', 'Tout refuser et fermer le site', 'Alle ablehnen und Seite schließen', 'Rechazar todo y cerrar sitio', 'Do not not accept cookies', 'Nicht nicht akzeptieren', 'No no aceptar cookies', 'Non non accetto', 'Save necessary cookies', 'Reject all and save only necessary cookies', 'Reject marketing cookies', 'Reject third party cookies', 'Refuser les cookies publicitaires', 'Reject all and opt in', 'Reject all and accept cookies']) leave(6, 'label: ' + t, box(N, YES + B(t)));
hide(6, 'a plain settings button is no unclear label', box(N, YES + B('Cookie settings')));
leave(6, 'a long label with a price behind it', box(N, B('Accept all') + B('Reject all') + B('Subscribe to the ad free edition of this newspaper for as long as you like and read on')));
// and what has to keep working
for (const q of ['How can I change my preferences?', 'Would you like to know more?', 'Do you accept cookies?', 'Do you agree?', 'You can deactivate cookies in your browser settings.']) press(6, 'fine: ' + q, box(N + ' ' + q, YES + NO), 'Reject all', 'refused', { script: GO });

const only = process.argv[2], list = LIST.filter((x) => !only || String(x.rule) === only), b = await launch(), code = full(), score = {}; let wrong = 0, i = 0;
const filler = '<p>Some ordinary words of a page about nothing in particular.</p>';
async function one(p, x, at) {
  const url = 'https://page.test/' + at; let forms = 0;
  const WATCH = `window.C=[];window.F=0;document.addEventListener('submit',(e)=>{e.preventDefault();F++},true);document.addEventListener('reset',()=>{F++},true);addEventListener('click',(e)=>{const t=e.composedPath().find((y)=>y.matches&&y.matches('button,a,input,select,[role]'));if(t&&!e.isTrusted){C.push((t.textContent||t.id||t.type).trim());if(t.matches('a[href]')&&!/^#|^javascript/.test(t.getAttribute('href')))e.preventDefault()}},true);`;
  await p.route('https://page.test/**', (r) => (r.request().isNavigationRequest() ? r.fulfill({ contentType: 'text/html', body: `<!doctype html><meta charset=utf-8><style>${x.style || ''}</style><h1>News</h1>${x.short ? '' : filler.repeat(40)}${x.frame ? '' : x.html}<script>${WATCH}${x.frame ? '' : x.script || ''}</script>` }) : r.abort()));
  try {
    await p.goto(url); const bad = [];
    if (x.frame) { // the notice in a frame of its own
      const inside = x.html + `<script>window.C=0;addEventListener("click",()=>{C++;setTimeout(()=>{document.body.innerHTML=""},30)},true);addEventListener("reset",()=>{C=99});${x.script || ''}<\/script>`;
      const r = await p.evaluate(([html, run]) => new Promise((k) => { const f = document.createElement('iframe'); f.style.cssText = 'position:fixed;left:100px;top:100px;width:800px;height:400px'; f.srcdoc = html; f.onload = async () => { const r = await f.contentWindow.eval(run); k({ r: r.result, why: r.why, c: f.contentWindow.C, text: f.contentDocument.body.innerText.length }); }; document.body.append(f); }), [inside.replace('<\\/script>', '</script>'), `(async()=>{${code};return BKRun.once(${x.ask ? '()=>true' : ''})})()`]);
      return r.r === x.frame && r.c === (x.frame === 'refused' ? 1 : 0) ? [] : [JSON.stringify(r)];
    }
    if (x.reload) {
      await p.addInitScript(`addEventListener('DOMContentLoaded',()=>{if(!document.getElementById('n'))return;document.getElementById('n').lastChild.onclick=()=>{localStorage.k=+(localStorage.k||0)+1;location.reload()};${code};BKRun.start(()=>{})})`);
      await p.goto(url); await p.waitForTimeout(6000); const k = await p.evaluate(() => { const v = +localStorage.k; localStorage.clear(); return v; }); return k === 2 ? [] : ['pressed ' + k + ' times'];
    }
    const run = p.evaluate(`(async()=>{${code};let last;const T=Date.now();const r=await new Promise((k)=>{if(window.L)L();const h=${!!(x.user || x.back || x.stays || x.shown || x.tidy || x.rule === 3)};if(!h)BKRun.once().then(k);else window.OFF=BKRun.start((v)=>{last=v;setTimeout(()=>k(last),${x.back || x.stays || x.shown || x.tidy ? 3000 : 0})})});await new Promise((k)=>setTimeout(k,${x.press && x.result === 'pressed' || x.one ? 600 : 40}));
      const s=(id)=>{const e=document.getElementById(id);return !!e&&e.checkVisibility()};scrollTo(0,50);await new Promise((k)=>setTimeout(k,30));return{tidy:${x.tidy ? x.tidy : 0},t:Date.now()-T,r:r.result,why:r.why||'',log:r.log.map((y)=>y[0]).join(),c:C,f:F,bad:window.bad,n:${x.inside ? "!!h.shadowRoot.querySelector('#n').checkVisibility()" : "s('n')"},m:s('m'),keep:s(${JSON.stringify(x.keep || x.gone || 'n')}),y:scrollY}})()`);
    run.catch(() => {}); if (x.user) { await p.waitForTimeout(x.wait || 250); await x.user(p); }
    const r = await run, say = `${r.r} (${r.why}) [${r.c}]`;
    if (r.f) bad.push('touched a form'); if (r.bad) bad.push('ran a script');
    if (x.leave && (r.c.length || (!r.n && !x.hideok) || !/^(alone|none)$/.test(r.r) && !x.hideok)) bad.push('not left alone');
    if (x.keep && !r.keep) bad.push('hid ' + x.keep); if (x.gone && r.keep) bad.push('did not hide ' + x.gone);
    if (x.hide && (r.c.length || r.r !== 'hidden' || r.n)) bad.push('not only hidden'); if (x.some && r.y < 1 || x.scroll && r.y !== 50) bad.push('no scroll ' + r.y);
    if (x.press && !(r.c.length === 1 && (x.press.test ? x.press.test(r.c[0]) : r.c[0] === x.press) && r.r === x.result)) bad.push('not the one press'); if (x.box && !r.n) bad.push('hid it after the press');
    if (x.one && r.c.length + (r.log.match(/hide/g) || []).length !== 1) bad.push('more than one act ' + r.log); if (x.nothing && (r.c.length || /refused|pressed|hidden/.test(r.r))) bad.push('took the credit');
    if (x.tidy && (!r.tidy || r.r !== 'hidden' && !x.off)) bad.push('not tidy');
    if (x.quick && r.t > 3000) bad.push('went on looking for ' + r.t);
    if (x.shown && (r.r !== 'hidden' || !r.n)) bad.push('ours was left on it');
    if (x.stays && (r.r !== 'hidden' || r.n)) bad.push('came back');
    if (x.back && !(r.r === 'alone' && r.n)) bad.push('did not come back');
    return bad.length ? [bad.join(', ') + ' | ' + say] : [];
  } finally { await p.unroute('https://page.test/**'); }
}
await Promise.all(Array.from({ length: 5 }, async () => {
  while (i < list.length) {
    const at = i++, x = list[at], c = await b.newContext({ viewport: { width: 1280, height: 800 }, acceptDownloads: false }), p = await c.newPage(); let bad; try { bad = await one(p, x, at); } catch (e) { bad = [String(e.message).split('\n')[0]]; }
    const s = score[x.rule] ||= [0, 0]; s[0]++; if (bad.length) { s[1]++; wrong++; console.log('BAD ', x.rule, x.name.slice(0, 80), '|', bad.join()); } await c.close();
  }
}));
await b.close(); console.log(Object.entries(score).map(([r, [n, w]]) => `rule ${r}: ${n} cases, ${w} wrong`).join('\n')); process.exit(wrong ? 1 : 0);
