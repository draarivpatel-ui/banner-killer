// The gate: the only place that presses or hides anything. Six hard rules, checked in the same moment as the act.
//  1 One press for the whole page view, all frames together, counted before the click is sent. Never a second try, never a second target.
//  2 Only a plain button: no form, no switch, no menu, no download, no link with an address. (BK.odd)
//  3 Right before the act everything is read again: same button, same label, same words, in sight, nothing over it. Any difference means no act, for this whole page view. Once the person has clicked, typed or scrolled in the box it is theirs.
//  4 A box is hidden only when every control in it belongs to the notice, and only if the page can be used and scrolled afterwards. Otherwise everything is put back.
//  5 An honest record: "refused" only when a click was sent, the notice went away and stayed away, else "pressed" (not confirmed), "hidden", "alone" (left alone) or "none" (no notice).
//  6 An unclear label, a price, a condition or a second question: left alone. (src/labels.js, sound() in src/decide.js)
const BKRun = (() => {
  const { pass, plain, judge } = BKDecide, D = document;
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  // After the next painted frame the browser has just finished layout, so reading it costs nothing extra.
  const calm = () => new Promise((r) => requestAnimationFrame(() => setTimeout(r, 0)));
  const log = [];
  const shown = (e) => { if (!e.isConnected || !e.checkVisibility(BK.VIS)) return false; const r = e.getBoundingClientRect(); return r.width > 1 && r.height > 1 && r.bottom > 0 && r.top < innerHeight && r.right > 0 && r.left < innerWidth; };
  const words = (t) => t.replace(/\s+/g, ' ').trim();

  // Rule 3, the person. Real clicks, keys and typing anywhere, scrolling only inside a box. What was scrolled is remembered, because the notice may be found only a moment later.
  let hands = false, onHands = null; const touched = new WeakSet();
  const mine = () => { hands = true; if (onHands) onHands(); };
  let box = null; // the notice that is being looked at
  const user = (e) => {
    if (!e.isTrusted) return;
    if (!/wheel|touchmove|scroll/.test(e.type)) return mine();
    if (e.target === D) return; // the page itself, also when the tool tests the scrolling
    const way = e.type === 'scroll' ? (() => { const w = []; for (let p = e.composedPath()[0]; p; p = BK.up(p)) w.push(p); return w; })() : e.composedPath();
    for (const x of way) if (x.nodeType === 1 && x !== D.documentElement && (x !== D.body || window !== top)) touched.add(x);
    if (box && touched.has(box)) mine();
  };
  for (const t of ['pointerdown', 'click', 'keydown', 'input', 'wheel', 'touchmove', 'scroll']) addEventListener(t, user, { capture: true, passive: true });

  // Rule 1, the one act of this page view. Frames ask the top page for it (src/ext.js). Taken before anything happens, never given back.
  let spent = false;
  const take = () => !spent && !hands && (spent = true);
  const own = () => (window === top ? take() : null); // a frame that cannot ask stays silent
  // A page that loads itself again after the no and asks again gets one more no, then it is left alone.
  const KEY = 'bk-pressed ' + (window === top ? '' : 'frame ') + location.pathname;
  const tries = () => { try { return +(sessionStorage.getItem(KEY) || 0); } catch { return (performance.getEntriesByType('navigation')[0] || {}).type === 'reload' ? 9 : 0; } }; // without that memory a page that was loaded again gets no press
  const count = () => { try { sessionStorage.setItem(KEY, tries() + 1); } catch { /* no storage here */ } };

  // Rule 3: the same verdict about the same things? The first notice that was read is kept, and nothing but that one may be acted on.
  const snap = (d) => ({ kind: d.kind, root: d.box.root, btn: d.btn && d.btn.el, says: BK.print(d.box, d.btn) });
  const same = (a, b) => a.kind === b.kind && a.root === b.root && a.btn === b.btn && a.says === b.says;
  let kept = null;
  const place = (d) => { const r = (d.btn ? d.btn.el : d.box.root).getBoundingClientRect(); return [r.x, r.y, r.width, r.height].map(Math.round).join(); };
  // Everything that speaks against the act right now, rule number first. Empty means go.
  function against(d) {
    const out = [];
    if (hands || touched.has(d.box.root)) out.push('3 the person is using the page');
    if (d.kind === 'refuse') { const o = BK.covered(d.btn.el); if (o) out.push(o); if (tries() >= 2) out.push('1 it asked again after two answers'); } else out.push(...unfit(d.box));
    const f = BK.foreign(d.box, plain, d.kind === 'hide'); if (f) out.push(f);
    return out;
  }

  // Rule 4. Boxes that are never hidden, whatever they say.
  function unfit(c) {
    const e = c.root, out = [];
    if ((c.btns.length > 10 || c.p < 0.9) && /static|relative/.test(getComputedStyle(e).position)) out.push('4 part of the page'); // only when it is surely a notice and nothing else
    if (/^(HEADER|NAV|MAIN|FORM)$/.test(e.nodeName) || (BK.inner(e) || e).querySelector('nav,main,[role=navigation],[role=main]')) out.push('4 holds the menu or the text of the page');
    if (window !== top) out.push('4 a frame of another page'); // the sheet and the lock around it belong to that page, and nobody in here can see them
    if (e.matches(':modal') || BK.above(e, (p) => p.matches(':modal'))) out.push('4 a window that locks the page'); // the page would stay locked
    return out;
  }
  const THING = /^(A|BUTTON|INPUT|SELECT|TEXTAREA|IMG|VIDEO|AUDIO|CANVAS|IFRAME|OBJECT|EMBED|SVG)$/i;
  // Nothing in it that a person could see or use.
  const bare = (x) => {
    if (x.nodeType === 3) return !x.data.trim();
    if (x.nodeType !== 1 || /^(STYLE|SCRIPT|LINK|TEMPLATE|NOSCRIPT)$/.test(x.nodeName) || !x.checkVisibility(BK.VIS)) return true;
    if (THING.test(x.nodeName) || x.hasAttribute('onclick') || x.hasAttribute('tabindex') && x.tabIndex >= 0 && x.nodeName !== 'DIV' || x.isContentEditable || getComputedStyle(x).backgroundImage !== 'none') return false;
    const s = BK.inner(x); if (!s && x.nodeName.includes('-') && !x.firstChild) return false;
    return [...(s || x).childNodes].every(bare);
  };
  const covers = (x) => { const r = x.getBoundingClientRect(); return r.width >= innerWidth * 0.95 && r.height >= innerHeight * 0.95; };
  const NAMED = /cookie|consent|gdpr|dsgvo|rgpd|\bcmp\b|cmp-|-cmp|privacy|onetrust|notice|banner|overlay|backdrop|modal|dialog|popup|mask|fancybox|curtain|dimmer|scrim|dark.?filter/i, id = (x) => x.id + ' ' + (x.getAttribute('class') || '');
  // Is this empty sheet the background of the notice? It has to hold it, stand beside it, or say so in its name.
  const tied = (x, root) => { for (let p = root; p; p = BK.up(p)) if (p === x) return true; const stem = ((root.id || (BK.up(root) || {}).id || '').match(/^[a-z]{4,}/i) || [])[0]; return NAMED.test(id(x)) || (stem && id(x).toLowerCase().includes(stem.toLowerCase())) || (BK.up(x) === BK.up(root) && BK.up(x) !== D.body); };

  let undo = null; // puts back what was hidden
  // Take the notice away without answering it, and give the scroll back. All or nothing. Returns '' or what went wrong.
  function hide(c) {
    const done = []; let watch = null, clock = 0;
    const set = (x, k, v) => { done.push([x, k, x.style.getPropertyValue(k), x.style.getPropertyPriority(k), v]); x.style.setProperty(k, v, 'important'); };
    const free = ([x, k, v, p, our]) => { if (x.style.getPropertyValue(k) !== our || !x.style.getPropertyPriority(k)) return; if (v) x.style.setProperty(k, v, p); else x.style.removeProperty(k); }; // what the page has changed since is the page's
    const back = (why) => { if (watch) watch.disconnect(); clearInterval(clock); done.reverse().forEach(free); done.length = 0; undo = null; return why; };
    const root = c.root, html = D.documentElement, body = D.body;
    set(root, 'display', 'none');
    if (shown(root)) return back('4 it could not be hidden');
    // the grey sheet behind it
    for (let i = 0; i < 5; i++) {
      const s = BK.floats().find((x) => covers(x) && !(getComputedStyle(x).zIndex < 0) && bare(x)); if (!s) break;
      if (i > 3 || !tied(s, root)) return back('4 something still covers the page');
      set(s, 'display', 'none');
    }
    for (const x of D.querySelectorAll('[inert]')) { const r = x.getBoundingClientRect(); if (r.width * r.height > innerWidth * innerHeight / 2) return back('4 the page would stay locked'); }
    // the scroll: every lock on the way from the middle of the page up is opened if there is something to scroll to, and then it is really tried
    const S = D.scrollingElement || html, shut = (x) => /hidden|clip/.test(getComputedStyle(x).overflowY), fixed = (x) => getComputedStyle(x).position === 'fixed', from = done.length, more = (x) => (x === S ? x.scrollHeight - innerHeight > 0 : x.scrollHeight - x.clientHeight > 1);
    const a = shut(html), z = shut(body), f = fixed(body), F = fixed(html);
    if (a) set(html, 'overflow', 'auto');
    if (z) set(body, 'overflow', a ? 'visible' : 'auto');
    if (f) set(body, 'position', 'static');
    if (F) set(html, 'position', 'static');
    const moves = () => { const y = S.scrollTop, go = (t) => S.scrollTo({ top: t, left: S.scrollLeft, behavior: 'instant' }); go(y ? y - 1 : y + 8); const ok = S.scrollTop !== y; go(y); return ok; };
    const long = more(S), wheel = () => (D.elementFromPoint(innerWidth / 2, innerHeight / 2) || body).dispatchEvent(new WheelEvent('wheel', { bubbles: true, cancelable: true, deltaY: 1 })); // false: the page swallows the wheel
    if (long) { if (!moves() || !wheel()) return back('4 the page would not scroll'); } else while (done.length > from) free(done.pop()); // nothing to scroll to: leave the page as it is
    // The large parts of the page under the middle of the window, from the inside out, also through open parts of the page that have a tree of their own.
    const range = S.scrollHeight - innerHeight, open = new Set();
    const way = () => {
      const x = innerWidth / 2, y = innerHeight / 2, out = []; let e = D.elementFromPoint(x, y);
      for (let t; e && (t = BK.inner(e));) { const q = t.elementFromPoint(x, y); if (!q || q === e || q.getRootNode() !== t) break; e = q; }
      for (; e && e !== html && e !== D; e = BK.up(e)) { const r = e.getBoundingClientRect(); if (r.width > x && r.height > y) out.push(e); }
      return out;
    };
    // One of them holds more than it shows and is locked itself. Later on that counts for a part that could be scrolled before, or if the page as a whole cannot be scrolled either.
    const inner = (now) => {
      for (const x of way()) if (!shut(x)) { if (/auto|scroll/.test(getComputedStyle(x).overflowY)) open.add(x); } else if ((now || !more(S)) && more(x) && [...(BK.inner(x) || x).children].some((y) => y.getBoundingClientRect().bottom > x.getBoundingClientRect().bottom + 1)) return true;
      for (const x of open) if (!x.isConnected) open.delete(x); else if (shut(x) && more(x)) return true;
      return false;
    };
    if (inner(true)) return back('4 the page would not scroll');
    // The same locks, looked for again later. A page that was short may have grown long behind its lock. A lock on the body alone does nothing while the page itself scrolls and keeps its length.
    const locked = () => (long || S.scrollHeight > innerHeight) && (shut(html) || fixed(html) || fixed(body) || (shut(body) && (!a || S.scrollHeight - innerHeight < range / 2))) || inner(false) ||
      [...D.querySelectorAll('[inert]')].some((x) => { const r = x.getBoundingClientRect(), X = innerWidth / 2, Y = innerHeight / 2; return r.width * r.height > X * innerHeight && r.left < X && r.right > X && r.top < Y && r.bottom > Y && x.checkVisibility(BK.VIS); });
    // Watched for as long as the page is open. If another control or other words turn up in the hidden box, or the lock comes back, so does the notice.
    const roots = [], CTL = 'a,button,input,select,textarea,summary,iframe,video,[role],[onclick],[tabindex],[contenteditable]';
    const off = (x) => { const s = getComputedStyle(x); return s.display === 'none' || s.opacity === '0'; }, dark = (x) => getComputedStyle(x).visibility !== 'visible';
    // Everything in the box that would be seen if the box were back: its words and its controls.
    const list = (t, out) => {
      if (t.nodeType !== 1) roots.push(t);
      for (const x of t.childNodes) {
        if (x.nodeType === 3) { if (x.data.trim() && !(t.nodeType === 1 && dark(t))) out.push(words(x.data)); continue; }
        if (x.nodeType !== 1 || off(x)) continue;
        if (x.matches(CTL) && !dark(x)) out.push([x.nodeName, x.type, x.getAttribute('href'), x.getAttribute('role'), x.ariaLabel, x.title].join('|'));
        const s = BK.inner(x); if (s) list(s, out); list(x, out);
      }
      return out;
    };
    const sign = () => { roots.length = 0; roots.push(root); const s = BK.inner(root), out = s ? list(s, []) : []; return list(root, out).join('\n'); };
    const was = sign(), ret = () => { back(); if (onBack) onBack(); };
    // The page took the notice away itself. Everything of ours is given back too, except a sheet that would cover the page again or a lock that would shut it again: those are tried once a second while the page still changes, and switching the tool off gives them back in any case.
    let left = 0, news = false;
    const release = () => {
      if (left-- < 1 && !news) return; news = false; if (left < 0) left = 0;
      for (const d of done.splice(0).reverse()) {
        const [x, k, , , our] = d; if (x.style.getPropertyValue(k) !== our || !x.style.getPropertyPriority(k)) continue;
        free(d); if (k === 'display' ? x.isConnected && covers(x) && bare(x) : shut(x) || fixed(x)) { x.style.setProperty(k, our, 'important'); done.unshift(d); }
      }
      watch.takeRecords(); if (!done.length) { watch.disconnect(); clearInterval(clock); undo = null; }
    };
    const gone = () => {
      watch.disconnect(); clearInterval(clock); free(done.shift()); left = 10; news = false;
      watch = new MutationObserver(() => { news = true; });
      for (const x of new Set(done.map((d) => d[0]))) watch.observe(x, { attributes: true, childList: x !== html && x !== body, subtree: x !== html && x !== body });
      clock = setInterval(() => { if (!D.hidden) release(); }, 1000); release();
    };
    const check = () => {
      if (!undo || D.hidden) return; // no work while nobody looks, the clock comes by again
      if (!root.isConnected) return gone();
      if (getComputedStyle(root).display !== 'none' || locked() || (!dark(root) && sign() !== was)) ret();
    };
    let due = 0;
    watch = new MutationObserver(() => { if (!due && !D.hidden) due = setTimeout(() => { due = 0; if (root.isConnected) check(); }, 60); });
    for (const x of roots) watch.observe(x, { childList: true, subtree: true, characterData: true, attributes: true });
    clock = setInterval(check, 1000); // locks, style sheets and changes around the box have no other sign
    undo = back; log.push(['hide', root.id || root.nodeName]);
    return '';
  }
  let onBack = null;

  // Still for 4 looks in a row? Some notices get stuck for good when they are answered while they slide in. One that never stands still is left.
  const STILL = 4;
  async function steady(d) {
    const e = d.btn ? d.btn.el : d.box.root, now = () => { const r = e.getBoundingClientRect(); return [r.x, r.y, r.width, r.height, getComputedStyle(d.box.root).opacity].join(); };
    for (let n = 0, was = now(), i = 0; i < 20; i++) { await wait(100); if (hands) return false; const x = now(); n = x === was ? n + 1 : 0; was = x; if (n >= STILL) return true; }
    return false;
  }
  // The page is often slower than we are, and a button that does nothing yet would waste the one press. So wait until everything is loaded, at most 5 seconds.
  let patient = 50;
  async function loaded() { for (; D.readyState !== 'complete' && patient > 0 && !hands; patient--) await wait(100); }

  // Did it work? Only watched, never touched again.
  // Gone means the whole box is out of sight. If the box is a part of the page or a frame of its own it may stay, but then the button and every word about cookies must be gone, and nothing new may stand there.
  const all = (c) => words(c.text + ' ' + c.rest).split(' ');
  function quiet(c, e) {
    if (!shown(c.root)) return true;
    if (shown(e)) return false;
    const now = all(BK.read(c.root)), old = all(c); let i = 0; for (const w of old) if (w === now[i]) i++;
    return i >= now.length && !BK.TALK.test(now.join(' ')) || !now.join('');
  }
  // Is any cookie notice in sight, also one that this tool would never touch, without buttons for example?
  const ABOUT = /cookie|kakor|evast|ciasteczk|\bsuti|informasjonskaps|informationskaps|consent|einwillig|consentement|consentimiento|consenso/;
  const notice = () => {
    if (!D.body) return false; if (pass().box) return true;
    const say = (x) => { const c = BK.read(x), t = plain(c.text); return t.length >= 40 && ABOUT.test(t) && c.all.length < 4000; };
    return window !== top ? innerWidth > 250 && innerHeight > 60 && shown(D.body) && say(D.body) : BK.floats().some((x) => shown(x) && say(x));
  };
  // Watched for three seconds after the press. Gone has to stay gone, and nothing new may come in its place.
  async function outcome(c, e) {
    let gone = false;
    for (const end = performance.now() + 3000; performance.now() < end;) {
      await wait(100); const now = quiet(c, e) && !notice();
      if (gone && !now) return false;
      if (!gone && hands) return false; // from here on the person may have closed it
      gone = now;
    }
    return gone;
  }
  // A frame does not know whether the page around it shows it at all. The browser does. If it cannot say so for certain, nothing is pressed.
  const inSight = (e) => (window === top ? true : new Promise((ok) => {
    const t = setTimeout(ok, 1000, false), o = new IntersectionObserver((l) => { clearTimeout(t); o.disconnect(); ok(l[0].isVisible === true && l[0].intersectionRatio >= 0.4); }, { trackVisibility: true, delay: 100, threshold: 0 }); o.observe(e);
  }));

  // Look once, act at most once. result: 'none' no notice, 'alone' left alone (why says why), 'pressed' sent but not confirmed, 'refused', 'hidden'.
  // later: true means a new look may come to another answer, because nothing has been done yet.
  async function once(ask = own, onPress) {
    await calm();
    const t0 = performance.now(); let d = pass(); const ms = performance.now() - t0;
    const out = (result, why, later) => { box = null; return { result, why, later: later || undefined, ms, setup, p: d.box && d.box.p, log: log.slice() }; };
    const theirs = () => out('alone', '3 the person is using the page'), moved = () => out('alone', '3 it changed while it was read');
    if (hands) return theirs();
    if (d.kind === 'none') return kept ? moved() : d.why ? out('alone', d.why) : out('none', undefined, true);
    if (!kept && D.readyState !== 'complete') { await loaded(); if (hands) return theirs(); d = pass(); if (d.kind === 'none') return d.why ? out('alone', d.why) : out('none', undefined, true); } // the page was still being built
    box = d.box.root; kept = kept || snap(d);
    if (touched.has(box)) { mine(); return theirs(); } // it was scrolled before it was found
    if (!same(snap(d), kept)) return moved();
    if (!(await steady(d))) return hands ? theirs() : out('alone', '3 it does not stand still', true);
    let n = pass(); if (n.kind === 'none' || !same(snap(n), kept)) return moved();
    const no = against(n); if (no.length) return out('alone', no.join('; '), no.every((x) => x[0] === '3') && !hands);
    const at = place(n);
    if (n.btn && !(await inSight(n.btn.el))) return out('alone', '3 the frame is not in sight', true);
    const yes = await ask(); // rule 1
    if (yes === false) return out('alone', hands ? '3 the person is using the page' : '1 the one act of this page is used up');
    if (yes !== true) return out('alone', '1 nobody could be asked', true);
    // From here to the click nothing waits: what is judged is what is pressed.
    n = pass(); if (n.kind === 'none' || !same(snap(n), kept) || place(n) !== at || against(n).length) return moved();
    if (n.kind === 'hide') { const bad = hide(n.box); return bad ? out('alone', bad) : out('hidden'); }
    const e = n.btn.el, label = words(n.btn.text).slice(0, 80);
    if (!e.isConnected || e.matches(':disabled')) return out('alone', '2 switched off'); // the browser sends no click to such a button, to any other it always does
    count(); HTMLElement.prototype.click.call(e);
    log.push(['refuse', label]); if (onPress) onPress(label);
    return (await outcome(n.box, e)) ? out('refused') : out('pressed', hands ? '3 the person took over' : '5 the notice did not go away');
  }

  // Watch a page: look when it is ready and again when it changes, at most every 250 ms, and stop for good after an act,
  // after 20 seconds, or as soon as the person does something. Returns a function that stops it at once and puts back what was hidden.
  function start(done, onPress, ask) {
    hands = false; log.length = 0;
    const begun = Date.now(); let busy = false, dirty = true, ended = false, last = { result: 'none', log: [] };
    const seen = new MutationObserver(() => { dirty = true; seen.disconnect(); });
    const stop = (r) => { if (ended) return; ended = true; seen.disconnect(); clearInterval(tick); onHands = null; if (done) done(r); };
    onHands = () => { if (!busy) stop({ ...last, result: last.result === 'none' ? 'none' : 'alone', why: '3 the person is using the page' }); };
    onBack = () => { if (done) done({ ...last, result: 'alone', why: '4 it changed after it was hidden', log: [] }); };
    const look = async () => {
      if (ended || busy || D.hidden || !D.body) return;
      const small = window !== top && (innerWidth < 250 || innerHeight < 60); // frames for adverts and counters
      if (Date.now() - begun > 20000) return stop(last);
      if (small) return;
      if (!dirty && (Date.now() - begun) % 1000 > 250) return; // styles can change without new elements, so look once a second anyway
      busy = true; dirty = false;
      try { last = await once(ask, onPress); } catch (e) { return stop({ result: 'none', why: 'error', log: [String(e && e.message).slice(0, 80)] }); } // an odd page: leave it alone
      busy = false;
      if (ended) return;
      if (!last.later || hands) return stop(last);
      seen.observe(D.documentElement, { childList: true, subtree: true });
    };
    const tick = setInterval(look, 250);
    look();
    return () => { hands = true; if (undo) undo(); stop({ result: 'none', why: 'off', log: [] }); };
  }
  const setup = performance.now() - BKBegun; // ms, setting up the script and preparing its word lists, once per page
  return { setup, once, start, take, log, notice, stop: mine };
})();
