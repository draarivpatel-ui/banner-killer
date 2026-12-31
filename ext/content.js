(() => {
'use strict';
if (globalThis.__bannerKiller) return; globalThis.__bannerKiller = 1;
const BKBegun = performance.now(); // for the time of getting ready
const BKW = {"rows": 2048, "dim": 8, "h1": 16, "h2": 12, "nb": 8, "nx": 9, "es": 0.007144520524889231, "s": [0.02363482676446438, 0.015445579774677753, 0.024980226531624794, 0.017871633172035217], "data": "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"};

const BK = (() => {
  const D = document, MAXTEXT = 900;
  const MAXNODES = 1200, MAXBTN = 40, MAXREST = 20000;
  const TALK = /cookie|spårning|sporing|(lagra|lagre|spara) information|consent|gdpr|dsgvo|rgpd|tracking|tracker|traceur|datenschutz|einwillig|privacy|privatsph|vie privée|confidentialit|privacid|riservatezza|consenso|toestemming|ciastecz|prywatno|kakor|samtyck|samtykke|informasjonskaps|personvern|eväste|tietosuoj|soukrom|souhlas|süti|sütik|απορρήτ|confidențial|danych osobowych|personenbezogen|verarbeitung ihrer daten|access(ed|ing)? information on (a|your) device|informationen auf (einem|ihrem|deinem) (end)?gerät/i;
  const OFTEN = /cookie|consent|gdpr|dsgvo|rgpd|tracking|tracker|traceur|datenschutz|einwillig|privacy|privatsph|vie privée|confidentialit|privacid|riservatezza|consenso|toestemming|ciastecz|prywatno|kakor|samtyck|samtykke|informasjonskaps|personvern|eväste|tietosuoj|soukrom|souhlas|süti|sütik|απορρήτ|confidențial|danych osobowych|personenbezogen|verarbeitung ihrer daten/gi, talk = (t) => Math.min(1, (t.slice(0, 500).match(OFTEN) || []).length / 5);
  const PX = [0.5, 0.5, 0.9, 0.1, 0.5, 0.5, 0.1, 0.9, 0.5], PY = [0.95, 0.5, 0.91, 0.91, 0.76, 0.27, 0.2, 0.2, 0.03];
  let POINTS = 9;
  const SKIP = { SCRIPT: 1, STYLE: 1, NOSCRIPT: 1, TEMPLATE: 1, SVG: 1, svg: 1, IFRAME: 1, VIDEO: 1, CANVAS: 1, OPTION: 1, SELECT: 1 };

  const VIS = { visibilityProperty: true, opacityProperty: true };
  const chromeDom = typeof chrome !== 'undefined' && chrome.dom && chrome.dom.openOrClosedShadowRoot;
  const inner = (e) => e.shadowRoot || (chromeDom && (e.nodeName === 'DIV' || e.nodeName.indexOf('-') > 0) ? safeRoot(e) : null);
  const safeRoot = (e) => { try { return chrome.dom.openOrClosedShadowRoot(e); } catch { return null; } };
  const parentOf = Object.getOwnPropertyDescriptor(Node.prototype, 'parentNode').get;
  const firstOf = Object.getOwnPropertyDescriptor(Node.prototype, 'firstChild').get;
  const first = (e) => (e.nodeType === 1 && e.nodeName.indexOf('-') > 0 ? firstOf.call(e) : e.firstChild);
  const XML = D.contentType === 'application/xhtml+xml'; // there the names are in small letters
  const up = (e) => { const p = e.assignedSlot || parentOf.call(e); return p && p.nodeType === 11 ? p.host : p; };
  function hit(x, y) {
    let e = D.elementFromPoint(x, y);
    for (let i = 0; e && i < 6; i++) {
      const r = inner(e); if (!r || !r.elementFromPoint) break;
      const d = r.elementFromPoint(x, y); if (!d || d === e) break;
      e = d;
    }
    return e;
  }
  const look = (i, out, flat, seen) => climb(hit(innerWidth * PX[i], innerHeight * PY[i]), out, flat, seen);
  function climb(first, out, flat, seen) {
    const H = innerHeight, body = D.body, html = D.documentElement;
    let e = first, any = false; const way = [];
    while (e && e !== body && e !== html) {
      if (seen.has(e)) { any = any || seen.get(e); break; } // the rest of the way up is known, and so is whether it floats
      seen.set(e, false); way.push(e);
      if (e.nodeType === 1) {
        const s = getComputedStyle(e), p = s.position;
        if (p === 'fixed' || p === 'sticky' || (p === 'absolute' && s.zIndex > 0) || e.nodeName === 'DIALOG' || e.ariaModal === 'true' || (typeof e.role === 'string' && e.role.endsWith('dialog'))) {
          any = true; out.push(e);
          if (e === first && !e.firstElementChild && p === 'fixed' && e.offsetHeight > H * 0.9 && parentOf.call(e)) {
            let k = 0;
            for (const x of parentOf.call(e).children) if (x !== e && k < 12 && !SKIP[x.nodeName] && !seen.has(x) && x.checkVisibility(VIS) && x.firstElementChild) { const q = getComputedStyle(x).position; if (q === 'fixed' || q === 'absolute') { k++; seen.set(x, true); out.push(x); } }
          }
        }
      }
      e = up(e);
    }
    if (any) for (const x of way) seen.set(x, true);
    else if (first && first !== body && first !== html) flat.push(first);
  }
  function floats() { const out = [], seen = new Map(); for (let i = 0; i < POINTS; i++) look(i, out, [], seen); return out; }
  const REAL = 'button,[role=button],input[type=button],input[type=submit]';
  function strips(flat) {
    const H = innerHeight, out = [], seen = new Set();
    for (const f of flat) {
      const way = [];
      for (let e = f; e && e.nodeType === 1 && e !== D.body && e !== D.documentElement && !seen.has(e) && e.offsetHeight <= H * 0.75; e = up(e)) { seen.add(e); way.push(e); }
      const top = way[way.length - 1]; if (!top) continue;
      const all = (inner(top) || top).textContent; if (!TALK.test(all.length > 6000 ? all.slice(0, 4000) + all.slice(-2000) : all)) continue;
      let links = null;
      for (const e of way) {
        const r = inner(e) || e;
        if (!r.childElementCount || (e !== top && !TALK.test(r.textContent.slice(0, 3000)))) continue;
        if (r.querySelector(REAL) && (e === top || r.textContent.trim().length > 60)) { out.push(e); links = null; break; } // not just the wrapper of a button that says "cookies"
        if (!links && r.querySelectorAll('a').length > 1) links = e;
      }
      if (links) out.push(links);
    }
    return out;
  }
  function read(root) {
    const c = { root, text: '', btns: [], toggles: [], fields: 0, links: 0, nodes: 0, box: null, rest: '', all: '', cut: false };
    let text = '', rest = '', all = '', open = null, openDepth = 0;
    const walk = (n, depth) => { for (; n && c.nodes <= MAXNODES; n = n.nextSibling) visit(n, depth); };
    const visit = (n, depth) => {
      const t = n.nodeType;
      if (t === 3) {
        let v = n.data; if (v.length > 1 && (v.charCodeAt(0) < 33 || v.charCodeAt(v.length - 1) < 33)) v = v.trim(); // padding must not use up the room for words
        if (!v) return;
        if (open && open.text.length < 90) open.text += v + ' ';
        if (open && !open.far) ; else if (all.length < MAXREST + MAXTEXT) all += v + ' '; else c.cut = true; // the safety rules read all of it, also a single sign like €
        if (v.length < 2) return;
        if (text.length < MAXTEXT) { if (v.length > MAXTEXT) { text += v.slice(0, MAXTEXT) + ' '; rest = v.slice(MAXTEXT, MAXREST) + ' '; if (v.length > MAXREST) c.cut = true; } else text += v + ' '; } // the model reads the beginning
        else if (rest.length < MAXREST) rest += v + ' '; else c.cut = true; // the safety rules read the rest too
        return;
      }
      if (t !== 1) return;
      const name = XML ? n.nodeName.toUpperCase() : n.nodeName;
      if (SKIP[name]) return;
      if (name === 'SLOT') { const a = n.assignedNodes(); if (a.length) { for (const x of a) visit(x, depth + 1); return; } } // content handed into a component
      c.nodes++;
      if (name !== 'INPUT' && name !== 'SLOT' && !n.checkVisibility(VIS) && getComputedStyle(n).display !== 'contents') return; // a 'contents' box counts as not visible, its children may be
      let b = 0;
      if (name === 'BUTTON') b = 1;
      else if (name === 'A') { b = 2; c.links++; }
      else if (name === 'INPUT') {
        const y = n.type;
        if (y === 'button' || y === 'submit') b = n.checkVisibility(VIS) ? 1 : 0;
        else if (y === 'checkbox') c.toggles.push(n);
        else if ((y === 'password' || y === 'email' || y === 'tel' || y === 'text' || y === 'number') && n.checkVisibility(VIS)) c.fields |= y === 'text' || y === 'number' ? 1 : 2;
      } else if (name === 'TEXTAREA') c.fields |= 1;
      else {
        const r = n.role;
        if (r === 'button') b = 1;
        else if (r === 'link') b = 2;
        else if (r === 'switch' || r === 'checkbox') c.toggles.push(n);
        else if (n !== root && r !== 'dialog' && (n.hasAttribute('onclick') || (n.tabIndex >= 0 && n.hasAttribute('tabindex')))) b = 3;
      }
      const was = open;
      if (b && c.btns.length < MAXBTN && !(open && b === 3)) { const x = { el: n, kind: b, text: '', far: b === 2 && !EMPTY.test(n.getAttribute('href') || '') }; c.btns.push(x); open = x; if (!x.far) all += ' . '; }
      if (depth < 60) walk(first(inner(n) || n), depth + 1); else c.cut = true;
      if (open !== was && !open.far) all += ' . ';
      open = was;
    };
    walk(first(inner(root) || root), 0);
    c.text = text; c.rest = rest; c.all = all;
    if (c.nodes > MAXNODES || c.btns.length >= MAXBTN) c.cut = true; // too long to be read to the end
    return c;
  }
  function pointers(c) {
    const s = inner(c.root), all = (s || c.root).querySelectorAll('div,span,p,li,b,strong');
    if (all.length > 300) return;
    for (const e of all) {
      const t = e.textContent.trim();
      if (!t || t.length > 50 || !e.checkVisibility(VIS) || getComputedStyle(e).cursor !== 'pointer' || c.btns.some((b) => b.el.contains(e))) continue;
      c.btns.push({ el: e, kind: 3, text: t });
      if (c.btns.length >= MAXBTN) return;
    }
  }
  function label(b) {
    let t = b.text.trim();
    if (!t) { const e = b.el; t = e.value && e.nodeName === 'INPUT' ? e.value : e.ariaLabel || e.title || (e.querySelector && e.querySelector('img[alt]') || {}).alt || ''; }
    return t.length > 90 ? t.slice(0, 90) : t;
  }
  const GOES = /location(\.href)?\s*=[^=]|location\.(assign|replace)|window\.open|(^|[^.\w])open\(/;
  function away(e) {
    const go = e.getAttribute('onclick'); if (go && GOES.test(go)) return true;
    const a = e.nodeName === 'A' ? e : e.closest && e.closest('a[href]');
    if (!a) return false;
    const h = a.getAttribute('href');
    if (h === null || h === '' || h[0] === '#') return false;
    if (/^javascript:/i.test(h)) return GOES.test(h);
    return !(a.hash && a.href.split('#')[0] === location.href.split('#')[0]);
  }
  const above = (e, test) => { for (let p = up(e); p && p.nodeType === 1; p = up(p)) if (test(p)) return p; return null; };
  const NOLINK = /^#(refuse|reject|decline|deny|no)$/i; // the European Union's own notice writes the answer behind the #
  const EMPTY = /^\s*(#|javascript:\s*(void\s*\(?\s*0?\s*\)?)?\s*;*)?\s*$/i; // no address at all
  function leaves(e) {
    if (/\blocation\b|\bopen\s*\(|\bhref\b|\.submit\s*\(|\bnavigat/i.test((e.getAttribute('onclick') || '').replace(/(window\.|document\.)?location\.reload\((true)?\)/g, ''))) return true;
    const a = e.nodeName.toUpperCase() === 'A' ? e : above(e, (p) => p.nodeName.toUpperCase() === 'A');
    if (!a) return false;
    const h = a.getAttribute('href'), base = D.querySelector('base[target]');
    return a.hasAttribute('download') || (h !== null && (!h || !(EMPTY.test(h) || NOLINK.test(h)) || (h[0] === '#' && D.baseURI.split('#')[0] !== location.href.split('#')[0]) || !/^(_self)?$/.test(a.target || (base ? base.target : ''))));
  }
  const CONTROL = 'a,button,input,select,textarea,summary,label,iframe,video,audio,object,embed,canvas,[role=button],[role=link],[role=switch],[role=checkbox],[contenteditable]';
  const ROLE = /^\s*(switch|checkbox|radio|menuitem\w*|tab|option|combobox|listbox|textbox|searchbox|slider|spinbutton|treeitem|gridcell)\b/;
  const BAD = /check.?out|\bcart\b|basket|\border|sign.?(up|in)\b|\blog.?(in|on)\b|regist|subscri|account|payment|\bpay|\bplan\b|pric(e|ing)|purchas|\bbuy|member|donat|newsletter|delet|eras|download/i;
  const drawn = (e, k) => { const c = getComputedStyle(e, k).content; return c === 'none' || c === 'normal' ? '' : (c.match(/"((?:[^"\\]|\\.)*)"/g) || (/url|attr|counter/.test(c) ? ['"picture"'] : [])).join(' ').replace(/"/g, ''); };
  function odd(b, plain, judge, root) {
    const e = b.el, out = [], s = inner(e) || e, name = e.nodeName.toUpperCase(), role = e.getAttribute('role');
    if (e.disabled || e.ariaDisabled === 'true' || e.closest('[inert],fieldset[disabled]')) out.push('2 switched off');
    if (ROLE.test(role || '')) out.push('2 role ' + role);
    if (name === 'LABEL' || e.control) out.push('2 a label'); if (name === 'SUMMARY') out.push('2 folds something open'); // both do something else on their own
    for (let p = e, i = 0; p && p.nodeType === 1 && i < 8; p = up(p), i++) if (/modal|dropdown|collapse|popover|offcanvas|tab|menu/i.test(p.getAttribute('data-bs-toggle') || p.getAttribute('data-toggle') || '')) out.push('2 opens something');
    for (const a of ['aria-pressed', 'aria-expanded', 'aria-checked', 'aria-selected', 'popovertarget', 'commandfor']) if (e.hasAttribute(a)) out.push('2 ' + a);
    if (e.hasAttribute('aria-haspopup') && e.getAttribute('aria-haspopup') !== 'false') out.push('2 opens something');
    if (name === 'INPUT' ? e.type !== 'button' : /^(submit|reset|menu)$/i.test((e.getAttribute('type') || '').trim())) out.push('2 sends or resets something');
    const f = e.form || above(e, (p) => p.nodeName.toUpperCase() === 'FORM'); if (f || e.hasAttribute('form')) out.push('2 form');
    if (s.querySelector(CONTROL)) out.push('2 holds another control');
    if (above(e, (p) => p.matches('a,button,label,summary,[role=button],[role=link]') || ROLE.test(p.getAttribute('role') || '') || p.hasAttribute('aria-pressed') || p.hasAttribute('aria-checked'))) out.push('2 part of another control');
    if (BAD.test(e.getAttribute('onclick') || '') || BAD.test(e.name || '') || BAD.test((e.getAttribute('href') || '').slice(0, 200))) out.push('2 does something else');
    const tight = (t) => plain(t).replace(/ /g, ''), own = tight(b.text), ok = (t) => { t = plain(t || ''); return !/[\p{L}\p{N}\p{Sc}]/u.test(t) || tight(t) === own || judge(t) > 0; };
    const by = (a, home) => (e.getAttribute(a) || '').trim().split(/\s+/).map((id) => { const x = id && e.getRootNode().getElementById(id); return !x || (home && home.contains(x) && x.checkVisibility(VIS) && x.textContent.length > 60 && TALK.test(x.textContent)) ? '' : x.textContent; }).join(' ');
    const names = [e.ariaLabel, e.title, name === 'INPUT' ? e.value : '', by('aria-labelledby'), e.getAttribute('aria-description'), by('aria-describedby', root)];
    for (const x of s.querySelectorAll('img,svg title,svg image,[aria-label],[title]')) names.push(x.alt || x.ariaLabel || x.getAttribute('title') || (x.nodeName === 'title' ? x.textContent : x.nodeName === 'IMG' && !x.hasAttribute('alt') || x.nodeName === 'image' ? 'a picture without a name' : ''));
    let all = ''; const w = D.createTreeWalker(s, 4); // also what the reader left out: long labels, words in a drawing
    for (let n; (n = w.nextNode());) { const q = parentOf.call(n), k = q.nodeName; if (k !== 'STYLE' && k !== 'SCRIPT' && k !== 'title' && (q.nodeType !== 1 || q.checkVisibility(VIS) || getComputedStyle(q).display === 'contents')) all += n.data + ' '; }
    names.push(all);
    let k = 0; for (const x of [e, ...s.querySelectorAll('*')]) { if (k++ > 12) break; names.push(drawn(x, '::before'), drawn(x, '::after')); }
    for (const t of names) if (!ok(t)) { out.push('2 says "' + t.replace(/\s+/g, ' ').trim().slice(0, 60) + '"'); break; }
    return out;
  }
  const print = (c, b) => { const e = b && b.el; return (e ? [e.textContent, b.text, e.ariaLabel, e.title, e.getAttribute('aria-labelledby'), e.getAttribute('aria-describedby'), e.getAttribute('href')].join('|') : '') + '\n' + c.all; };
  function covered(e) {
    const r = e.getClientRects()[0]; if (!r) return '3 not in sight';
    const l = Math.max(0, r.left), t = Math.max(0, r.top), w = Math.min(innerWidth, r.right) - l, k = Math.min(innerHeight, r.bottom) - t, x = l + w / 2, y = t + k / 2;
    if (!(w > 5 && k > 5 && w * k > r.width * r.height * 0.4)) return '3 not in sight';
    for (let h = hit(x, y); h; h = up(h)) if (h === e) return '';
    return '3 something lies over it';
  }
  const MINE = /cookie|kakor|kakpol|evast|\bsuti|ciastecz|informasjonskaps|informationskaps|priva[ct]|prywat|dataskydd|personvern|persondat|personuppg|datens|datenn|confidential|integritet|tietosuo|tieto|gdpr|rgpd|consent|consens|consentim|samtyck|samtykke|suostum|toestemm|zustimm|einwillig|zgod|zgad|συγκατ|hozzajar|fogad|agree|yhteistyo|podmiot|third.?part|dritt|terz[ei]|terceir|tercer|\btiers\b|derde.?part|tredje.?part|kolman|partner|partenair|parceir|asociad|\bsocios\b|doeleind|barrierefrei|accessib|accesib|toegankelijk|tilgjengel|tillgangl|saavutett|vendor|vendit|anbieter|lieferant|leverand|leverant|leveranc|fornit|dostawc|proveedor|fornecedor|furnizor|\biab\b|impress|imprint|legal|rechtlich|\bagb\b|\bterms\b|aviso|\b(vice|vise|dozvedet|viac|more|mehr|info\w*|detail\w*|detal\w*|dettagl\w*|mais|plus|meer|mer|wiecej|saber|savoir|scopri|learn|read|les|las|lue|laes|about|over|om|uber|here|hier|her|aqui|aici|qui|ici|tutaj|tassa|zde|itt|back|zuruck|retour|show|view|anzeigen|toon|visa|vis|nayta|pokaz|zobraz|mostra|ver|voir|expand|collapse|close|luk|lukk|stang|schliessen|zamknij|cerrar|fermer|chiudi|sluit|sluiten|fechar|kiinni|sulje|zavrit|bezaras|inchide|valda|valgte|auswahl|selection|seleccion|selezione|selectie|utvalg|wybor)\b|purpose|zweck|\bcel\b|yksityiskoh|overzicht|overview|ubersicht|μαθετε|necess|notwend|erforderl|noodz|nodv|valttam|niezb|nezbyt|szuks|essen|esenc|market|statist|tilasto|analy|anali|funk|func|fonct|funz|toiminn|prefer|perform|prestat|targeting|advert|annons|annonc|anunci|annunci|mainos|werb|reklam|publicit|publicid|pubblicit|mainon|personali|setting|einstell|instell|installn|innstill|indstill|asetuk|ustaw|nastav|beallit|setari|configur|gestion|manage|ρυθμ|πληροφ|διαφων|tilpass|anpass|customi|language|langue|idioma|lingua|sprak|kieli|απορρ|συνεργ|cookiebot|usercentric|onetrust|powered by|language|sprache|jezyk|taal|^(cs|da|de|el|en|es|et|fi|fr|hu|it|lt|lv|nb|nl|no|pl|pt|ro|sk|sl|sv|english|deutsch|francais|nederlands|espanol|italiano|polski|svenska|suomi|dansk|norsk)$|^https?:|^[↓\d\W]*\d* ?(service|dienst)/;
  const OWN = /\b(1[2-9]|2[01])\b|\bage\b|\balter\b|adult|\bmenu|\bsearch|\bsuche|\bcart|\blanguage|\bagree|\baccept|\bterms|\boffer|e-?mail|\bsms\b|remember|robot|\bplay\b|newsletter|\bpost\b/; // a check box or a fold with one of these is about something else
  const ALIEN = /\bmenu|\bsearch|\bsuche|\bcart\b|\bplay\b|newsletter|e-?mail|\bpost\b/;
  function foreign(c, plain, links) {
    const known = new Map(c.btns.map((b) => [b.el, b])), named = (e) => ((e.labels && e.labels[0] ? e.labels[0].textContent : '') + ' ' + (e.ariaLabel || '') + ' ' + (e.textContent || '') + ' ' + (e.title || '') + ' ' + (e.nodeName === 'INPUT' && /^(button|submit)$/.test(e.type) ? e.value : '')).replace(/\s+/g, ' ').trim();
    const mine = (e) => {
      const b = known.get(e), t = named(e) || (e.querySelector('img[alt]') || {}).alt || '', p = plain(t); let h = ''; if (e.nodeName === 'A') try { h = new URL(e.href, location.href).pathname; } catch { /* no address */ }
      if (e.nodeName === 'INPUT' && /^(checkbox|radio)$/.test(e.type)) return !BAD.test(p) && !OWN.test(p); // the kinds of cookies
      if (p.length < 60 && (BAD.test(p) || ALIEN.test(p))) return false;
      if (b && b.p && Math.max(...b.p.slice(1)) >= 0.5) return true;
      if (!links) return !BAD.test(p); // before a press only a button that clearly wants something else counts
      if ((e.nodeName === 'SUMMARY' || e.hasAttribute('aria-expanded')) && c.p >= 0.9) return !BAD.test(p) && !OWN.test(p); // what folds open in the notice
      return (MINE.test(p) || MINE.test(plain(h).slice(0, 200)) || !/\p{L}/u.test(t)) && !(p.length < 40 && BAD.test(p));
    };
    let n = 0, bad = '';
    const say = (e, k) => { bad = '4 ' + k + ' ' + named(e).slice(0, 30); };
    const go = (x) => { for (; x && !bad; x = x.nextSibling) {
      if (x.nodeType !== 1) continue;
      const k = x.nodeName.toUpperCase(); if (/^(STYLE|SCRIPT|NOSCRIPT|TEMPLATE|LINK|META|SVG|PATH|OPTION)$/.test(k)) continue;
      if (++n > 3000) { bad = '4 too many parts'; return; }
      if (k === 'SLOT') { const a = x.assignedNodes(); for (const y of a) if (y.nodeType === 1) one(y, y.nodeName.toUpperCase()); if (a.length) continue; }
      one(x, k);
    } };
    const one = (x, k) => {
      if (!x.checkVisibility(VIS) && getComputedStyle(x).display !== 'contents') return;
      const r = x.getAttribute('role') || '', type = k === 'INPUT' ? x.type : '';
      if (/^(IFRAME|VIDEO|AUDIO|OBJECT|EMBED|SELECT|TEXTAREA|CANVAS)$/.test(k) || x.isContentEditable || /^(textbox|searchbox|combobox|listbox|slider|spinbutton|menu|menubar)$/.test(r)) return say(x, k.toLowerCase());
      if (k === 'INPUT' && !/^(button|submit|hidden)$/.test(type)) { if (!/^(checkbox|radio)$/.test(type) || !mine(x)) say(x, 'field ' + type); return; }
      if (type === 'hidden') return;
      const link = k === 'A' && x.hasAttribute('href') || r === 'link', press = k === 'BUTTON' || k === 'INPUT' || k === 'SUMMARY' || /^(button|switch|checkbox|tab|menuitem|option|radio)$/.test(r) || x.hasAttribute('onclick') || (/^DIV$|-/.test(k) && x.tabIndex >= 0 && x.hasAttribute('tabindex') && !/dialog|document|region|tabpanel|group/.test(r) && !x.querySelector('button,a'));
      if ((press || (link && links)) && !mine(x)) return say(x, link ? 'link' : 'button');
      const s = inner(x);
      if (links && !s && k.includes('-') && !x.childNodes.length) return say(x, 'closed part ' + k.toLowerCase());
      go(first(s || x));
    };
    go(first(inner(c.root) || c.root));
    return bad;
  }
  function beside(c, judge, plain) {
    for (const b of c.btns.slice(0, 6)) for (const e of [b.el.nextElementSibling, b.el.previousElementSibling]) {
      if (!e || !/^(DIV|SPAN|P)$/.test(e.nodeName) || e.firstElementChild || e.textContent.length > 60 || c.btns.some((x) => x.el === e) || judge(plain(e.textContent)) !== 1) continue;
      if (e.checkVisibility(VIS) && getComputedStyle(e).cursor === 'pointer' && !e.closest('a,button,form,label,[role=button],[role=link]')) { const q = e.getBoundingClientRect(); return { el: e, kind: 3, text: e.textContent.trim(), w: q.width, h: q.height, gone: leaves(e), p: [0, 1, 0, 0, 0, 0] }; }
    }
    return null;
  }
  function measure(c) {
    const r = c.root.getBoundingClientRect(), W = innerWidth, H = innerHeight;
    c.box = [r.left, r.top, r.width, r.height];
    const area = (Math.min(r.right, W) - Math.max(r.left, 0)) * (Math.min(r.bottom, H) - Math.max(r.top, 0)) / (W * H), n = c.btns.length;
    c.num = [Math.max(0, Math.min(1, area)), r.bottom > H * 0.9 ? 1 : 0, r.top < H * 0.1 ? 1 : 0, r.width > W * 0.9 ? 1 : 0, Math.min(1, n / 10), Math.min(1, c.text.length / MAXTEXT), c.fields ? 1 : 0, 0, talk(c.text)];
    for (let i = 0; i < n; i++) {
      const b = c.btns[i], q = b.el.getBoundingClientRect();
      b.text = label(b);
      b.w = q.width; b.h = q.height;
      b.gone = leaves(b.el);
      b.num = [b.kind === 1 ? 1 : 0, b.kind === 2 ? 1 : 0, away(b.el) ? 1 : 0, Math.min(1, b.text.length / 40), n > 1 ? i / (n - 1) : 0, Math.min(1, q.width / (r.width || 1)), Math.min(1, q.height / 60), q.width > 0 && q.width < 60 && q.height < 60 ? 1 : 0];
    }
    return c;
  }
  function scan(keep, test) {
    const out = [], f = [], flat = [], seen = new Map(), lean = new Set();
    if (!D.body) return out;
    let i = 0;
    const each = () => { // true when the search is over
      for (; i < f.length; i++) {
        if (out.length >= 10) return true;
        const c = read(f[i]);
        if (c.text.length < 8) continue;
        if (!c.btns.some((b) => b.kind !== 2) && TALK.test(c.text)) pointers(c);
        if (!c.btns.length || (keep && !keep(c))) continue;
        measure(c); c.thin = lean.has(f[i]); out.push(c);
        if (test && test(c)) return true;
      }
      return false;
    };
    for (let p = 0; p < POINTS; p++) { look(p, f, flat, seen); if (each()) return out; }
    if (POINTS && !out.length) { // a thin bar at the very bottom lies below the lowest point
      const thin = [], H = innerHeight; climb(hit(innerWidth / 2, H - 4), thin, [], seen);
      for (const e of thin) if (getComputedStyle(e).position === 'fixed' && e.getBoundingClientRect().top > H * 0.9) { f.push(e); lean.add(e); }
      if (each()) return out;
    }
    if (POINTS && window !== top && innerWidth > 250 && innerHeight > 60) f.push(D.body); // a consent box that lives in its own frame
    if (!each() && flat.length) { f.push(...strips(flat)); each(); }
    return out;
  }
  (() => {
    const box = D.createElement('div'), p = D.createElement('p'), b = D.createElement('button'), a = D.createElement('a');
    p.append('We use cookies'); b.append('Reject all'); a.append('Policy'); a.href = '#'; box.append(p, b, a);
    for (let i = 0; i < 4; i++) {
      const c = read(box); c.btns.push({ el: b, kind: 1, text: 'Reject all' }, { el: a, kind: 2, text: 'Policy' }); measure(c); pointers(c);
      climb(p, [], [], new Map()); strips([p]); up(p); inner(box);
      const t = i % 2 ? 'Διαχείριση ’ cookie' : 'cookie'; TALK.test(t + p.textContent); talk(t); // word lists are prepared twice, for plain letters and for all others
    }
  })();
  const rehearse = (plain, judge) => {
    const f = D.createElement('form'), b = D.createElement('button'), i = D.createElement('input'), x = D.createElement('div');
    b.append('Reject all'); b.ariaLabel = 'Reject all'; i.type = 'hidden'; x.append('More'); f.append(i, b, x);
    for (let k = 0; k < 4; k++) { odd({ el: b, text: k % 2 ? 'Reject all' : 'Απόρριψη' }, plain, judge); beside({ btns: [{ el: b }] }, judge, plain); leaves(b); }
  };
  const dry = (f) => { POINTS = 0; try { f(); f(); } finally { POINTS = 9; } };
  return { scan, read, dry, rehearse, odd, beside, print, covered, foreign, above, parentOf, floats, up, inner, talk, VIS, TALK };
})();

const BKNet = ((W) => {
  const raw = Uint8Array.fromBase64 ? Uint8Array.fromBase64(W.data) : Uint8Array.from(atob(W.data), (c) => c.charCodeAt(0)), D = W.dim, MASK = W.rows - 1;
  const E = new Int8Array(raw.buffer, 0, W.rows * D);
  let at = W.rows * D;
  const layer = (rows, cols, s) => { const m = new Float32Array(rows * cols); for (let i = 0; i < m.length; i++) m[i] = ((raw[at + i] << 24) >> 24) * s; at += m.length; return m; };
  const [H1, H2, NB, NX, C] = [W.h1, W.h2, W.nb, W.nx, 6];
  const b1 = layer(H1, 2 * D + NB + 1, W.s[0]), b2 = layer(C, H1 + 1, W.s[1]), x1 = layer(H2, D + NX + 5, W.s[2]), x2 = layer(1, H2 + 1, W.s[3]);
  const es = W.es;
  const ids = new Int32Array(2400);
  function tokens(text) {
    const t = text.toLowerCase().normalize('NFD') + ' ';
    let h = 7, n = 0, prev = 1, m = 0, h3 = 0, h5 = 0;
    for (let i = 0; i < t.length && m < 2390; i++) {
      let c = t.charCodeAt(i);
      if (c >= 0x300 && c < 0x370) continue;
      if (c >= 48 && c < 58) c = 48;
      if ((c >= 97 && c < 123) || c === 48 || (c > 0xbf && c < 0x2000)) { h = Math.imul(h ^ c, 16777619); n++; if (n === 3) h3 = h; else if (n === 5) h5 = h; continue; }
      if (n) {
        ids[m++] = h;
        if (n > 5) ids[m++] = h5 ^ 0x5555;
        if (n > 3) ids[m++] = h3 ^ 0x3333;
        ids[m++] = Math.imul(prev, 31) ^ h;
        prev = h; h = 7; n = 0;
      }
      if ((c > 0x2000 && c !== 0x2019) || c === 0xa3 || c === 0x24 || c === 0xd7) ids[m++] = c * 7919; // money signs, crosses, ticks
    }
    for (let i = 0; i < m; i++) { const x = ids[i] ^ (ids[i] >>> 15); ids[i] = Math.imul(x, 0x2c1b3c6d) >>> 12 & MASK; }
    return m;
  }
  function embed(text, out) {
    out.fill(0);
    const m = tokens(text);
    if (D === 8) for (let i = 0; i < m; i++) { // written out, because this is the innermost loop of the whole pass
      const r = ids[i] * 8;
      out[0] += E[r]; out[1] += E[r + 1]; out[2] += E[r + 2]; out[3] += E[r + 3]; out[4] += E[r + 4]; out[5] += E[r + 5]; out[6] += E[r + 6]; out[7] += E[r + 7];
    } else for (let i = 0; i < m; i++) { let r = ids[i] * D; for (let k = 0; k < D; k++) out[k] += E[r++]; }
    const s = es / Math.sqrt(m || 1);
    for (let k = 0; k < D; k++) out[k] *= s;
    return out;
  }
  const box = new Float32Array(D), btn = new Float32Array(D), h1 = new Float32Array(H1), h2 = new Float32Array(H2), y = new Float32Array(C);
  function score(c) {
    embed(c.text.slice(0, 500), box);
    let refuse = 0, accept = 0, settings = 0;
    for (const b of c.btns) {
      embed(b.text, btn);
      for (let j = 0, w = 0; j < H1; j++) {
        let s = 0;
        for (let k = 0; k < D; k++) s += b1[w++] * btn[k];
        for (let k = 0; k < D; k++) s += b1[w++] * box[k];
        for (let k = 0; k < NB; k++) s += b1[w++] * b.num[k];
        s += b1[w++];
        h1[j] = s > 0 ? s : 0;
      }
      let z = 0;
      for (let j = 0, w = 0; j < C; j++) { let s = 0; for (let k = 0; k < H1; k++) s += b2[w++] * h1[k]; y[j] = Math.exp(s + b2[w++]); z += y[j]; }
      b.p = [y[0] / z, y[1] / z, y[2] / z, y[3] / z, y[4] / z, y[5] / z];
      if (b.p[1] > refuse) refuse = b.p[1]; if (b.p[2] > accept) accept = b.p[2]; if (b.p[3] > settings) settings = b.p[3];
    }
    let s = 0;
    for (let j = 0, w = 0; j < H2; j++) {
      let v = 0;
      for (let k = 0; k < D; k++) v += x1[w++] * box[k];
      for (let k = 0; k < NX; k++) v += x1[w++] * c.num[k];
      v += x1[w++] * refuse + x1[w++] * accept + x1[w++] * settings + x1[w++] * refuse * accept + x1[w++];
      h2[j] = v > 0 ? v : 0;
    }
    for (let k = 0; k < H2; k++) s += x2[k] * h2[k];
    c.p = 1 / (1 + Math.exp(-s - x2[H2]));
    return c.p;
  }
  return { score, embed, ids: (t) => Array.from(ids.subarray(0, tokens(t))) };
})(BKW);

const BKLabel = (() => {
  const FLAT = { ß: 'ss', ł: 'l', ø: 'o', æ: 'ae', œ: 'oe', đ: 'd', ı: 'i', '’': "'", '‘': "'", '´': "'", '`': "'" };
  const UNSEEN = /[\u00ad\u200b-\u200f\u2028-\u202e\u2060-\u2064\ufeff\ufe0e\ufe0f]/g; // characters nobody can see, which could cut a word in two
  const plain = (t) => t.replace(UNSEEN, '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[ßłøæœđı’‘´`]/g, (x) => FLAT[x]).replace(/\s+/g, ' ').trim();
  const TABLE = [
    'R reject decline refuse deny disagree block disable;r opt turn;b out off;Y accept allow agree permit accepting agreeing allowing authorise authorize ok okay;V consent consenting;U use;N necessary essential essentials technical;S strictly technically absolutely;F functional;Q optional nonessential nonnecessary unnecessary additional other others rest;M marketing analytics analytical analysis advertising advertisement ad ads targeting tracking statistics statistical performance social media personalization personalisation personalized personalised profiling third party parties;C cookie cookies tracker trackers technologies services purposes ones vendors categories;A all any everything;D the to of for our your these this my from with that are;L only just;W without;X not none;h non;K no;T thanks thank you please;G continue proceed;Z close;B banner dialog dialogue popup notice;E except but;J and;I i we do want;s site website;n required needed',
    'R ablehnen ablehne abgelehnt verweigern verweigere verbieten verbiete untersagen blockieren deaktivieren;r lehne opt;b ab out;Y akzeptieren akzeptiere zulassen erlauben erlaube zustimmen zuzustimmen gestatten genehmigen annehmen einverstanden einwilligen einzuwilligen stimme;V einwilligung zustimmung einverstandnis akzeptierung;U verwenden verwende nutzen benutzen;N notwendige notwendigen notwendiges notigste notigsten erforderliche erforderlichen essenzielle essenziellen essentielle essentiellen technische technischen benotigte benotigten;S unbedingt technisch zwingend absolut strikt;F funktional funktionale funktionalen funktionelle funktionellen funktionscookies;Q optional optionale optionalen zusatzliche zusatzlichen andere anderen weitere weiteren ubrige ubrigen unnotige unnotigen;M marketing marketingcookies werbung werbe werbecookies statistik statistiken statistikcookies analyse analysecookies tracking trackingcookies drittanbieter drittanbietern drittanbietercookies;C cookie cookies dienste technologien zwecke partner kategorien tracker;A alle alles allen samtliche ganz;D die der das den dem zu zur unsere unseren von mit fur diese diesen;L nur ausschliesslich lediglich bloss;W ohne;X nicht keine kein keinen keiner;K nein;T danke vielen dank;G weiter fortfahren fortsetzen;Z schliessen;B banner dialog hinweis;E ausser;J und;I ich bin wir bitte mochte;P geben erteilen gebe erteile;s webseite website seite;n notwendig erforderlich essenziell essentiell',
    'R refuser refuse refusez refus rejeter rejette rejetez interdire decliner bloquer desactiver;Y accepter accepte acceptez autoriser autorise autorisez accord permettre consentir consens;V consentement acceptation;U utiliser;N necessaires essentiels essentielles technique techniques indispensables requis obligatoires;S strictement techniquement absolument;F fonctionnel fonctionnels;Q optionnel optionnels facultatif facultatifs supplementaires autre autres additionnels superflus reste;M marketing publicitaire publicitaires publicite analytiques statistiques suivi analyse tiers;C cookie cookies traceur traceurs services finalites partenaires technologies;A tout tous toute toutes;D le la les l de d du des a nos vos ces mes avec;L uniquement seulement seuls que;W sans;X pas aucun aucune;h non;T merci;G continuer continuez poursuivre;Z fermer fermez;B banniere bandeau;E sauf hormis excepte;J et;I je j veux;s site;x ne n;n necessaire essentiel',
    'R rechazar rechazarlas rechazarlos rechazo rechaza denegar denegarlas deniego bloquear desactivar rexeitar;Y aceptar acepto acepta aceptarlas permitir permito autorizar autorizo consentir consiento acuerdo;V consentimiento;U usar utilizar;N necesarias necesarios esenciales imprescindibles indispensables tecnicas tecnicos obligatorias requeridas;S estrictamente tecnicamente;F funcionales;Q opcional opcionales adicionales otras otros resto innecesarias;M marketing publicidad publicitarias analitica analiticas estadisticas seguimiento terceros;C cookie cookies servicios finalidades rastreadores tecnologias;A todo todos toda todas;D las los la el lo de del a con mis sus nuestras estas para estoy;L solo solamente unicamente exclusivamente;W sin;H no;X ninguna ningun;T gracias;G continuar seguir;Z cerrar;B banner aviso;E excepto salvo menos;J y e;I yo quiero;s sitio web;n necesaria esencial imprescindible',
    'R rifiuta rifiutare rifiuto rifiutali nega negare blocca disattiva;Y accetta accettare accetto consenti consentire acconsento acconsentire autorizza accordo;V consenso;U usa usare utilizza;N necessari necessarie essenziali tecnici obbligatori indispensabili;S strettamente tecnicamente;F funzionali;Q opzionali facoltativi altri aggiuntivi;M marketing profilazione statistici statistiche analitici pubblicitari pubblicita tracciamento terze parti;C cookie cookies servizi finalita tracciatori tecnologie;A tutti tutto tutte;D i il la le gli lo l d di dei del delle a con nostri questi sono;L solo soltanto solamente unicamente esclusivamente;W senza;X non;K no;T grazie;G continua continuare prosegui procedi;Z chiudi chiudere;B banner avviso;E tranne eccetto salvo;J e ed;I io voglio;s sito;n necessario tecnico',
    'R weigeren weiger afwijzen verwerpen blokkeren blokkeer uitschakelen;r wijs;b af toe;Y accepteren accepteer akkoord toestaan sta aanvaarden aanvaard toelaten;V toestemming;U gebruik gebruiken;N noodzakelijke essentiele vereiste verplichte technische nodige;S strikt technisch absoluut;F functioneel functionele;Q optionele andere overige extra onnodige aanvullende;M marketing analytische tracking statistische statistieken advertentie advertenties reclamecookies marketingcookies derden;C cookie cookies diensten doeleinden partners technologieen trackers;A alle alles;D de het een met van voor onze te mijn deze die;L alleen enkel uitsluitend slechts;W zonder;X niet geen;K nee neen;T bedankt dank je u wel;G doorgaan verder door;Z sluiten sluit;B banner melding;E behalve;J en;I ik wij ga;P geven geef;s website site;n noodzakelijk essentieel',
    'R odrzuc odrzucam odrzucenie odmow odmawiam odmowa zablokuj wylacz;Y akceptuj akceptuje zaakceptuj zgadzam zezwol zezwalam zezwalaj;V zgoda zgody zgode akceptacja akceptacji akceptowania;U uzyj uzywaj;N niezbedne niezbednych wymagane konieczne techniczne potrzebne;S scisle technicznie absolutnie;F funkcjonalne;Q opcjonalne opcjonalnych niewymagane niepotrzebne zbedne dodatkowe inne pozostale;M marketingowe analityczne statystyczne reklamowe;C cookie cookies pliki plikow ciasteczka ciasteczek uslugi cele;A wszystkie wszystko wszystkich;D na sie te do nasze z;L tylko jedynie wylacznie;W bez;H nie;T dziekuje;G kontynuuj przejdz dalej;Z zamknij;B baner;E oprocz poza wyjatkiem;J i oraz;I ja;P wyrazam',
    'R rejeitar rejeito recusar recuso recusa negar nego bloquear desativar;Y aceitar aceito aceita permitir permito autorizar autorizo consentir consinto concordo;V consentimento;U usar utilizar;N necessarios necessarias essenciais tecnicos obrigatorios indispensaveis;S estritamente tecnicamente;F funcionais;Q opcional opcionais adicionais outros outras desnecessarios restantes;M marketing publicidade publicitarios analiticos analise estatisticos estatistica rastreamento terceiros;C cookie cookies servicos finalidades tecnologias;A todos todas tudo;D os as o a de do dos das com nossos estes para;L apenas somente so unicamente exclusivamente;W sem;H nao;T obrigado obrigada;G continuar prosseguir;Z fechar;B banner aviso;E exceto salvo menos;J e;I eu quero;s site;n necessario essencial',
    'R avvisa avvisar neka nekar avboj avbojer blockera inaktivera avsla;Y acceptera accepterar godkann godkanner tillat tillater samtycker samtycka godta;V samtycke;U anvand;N nodvandiga obligatoriska tekniska;S strikt absolut tekniskt helt;F funktionella;Q valfri valfria ovriga andra onodvandiga ytterligare;M marknadsforing marknadsforingskakor marknadsforingscookies analys analyskakor statistik reklam tredje part tredjepartscookies tredjepartskakor;C cookie cookies kakor kakorna tjanster andamal;A alla allt;D de med att for till mina fran dessa den det;L endast bara enbart;W utan;X inte ej;h icke;K nej;T tack;G fortsatt vidare;Z stang;B banner ruta;E utom forutom;J och;I jag vi;P ge ger;n nodvandig nodvandigt',
    'R afvis afviser fravaelg afsla bloker;Y accepter accepterer acceptere tillad tillader godkend godkender ok;V samtykke;U brug anvend;N nodvendige tekniske kraevede pakraevede essentielle;S strengt absolut teknisk helt;F funktionelle;Q valgfrie ovrige andre unodvendige yderligere;M marketing marketingcookies markedsforing statistik statistikcookies sporing sporingscookies tredjeparts tredjepartscookies;C cookie cookies tjenester formal;A alle alt;D de det til med at for mit mine den vores fra;L kun udelukkende;W uden;X ikke;K nej;T tak;G fortsaet;Z luk;B banner;E undtagen bortset;J og;I jeg vi;P giv giver;n nodvendig',
    'R avvis avviser avsla avslar nekt nekter blokker;Y godta godtar tillat tillater aksepter aksepterer samtykker godkjenn godkjenner;V samtykke;U bruk;N nodvendige tekniske pakrevde essensielle;S strengt teknisk absolutt helt;F funksjonelle;Q valgfrie ovrige andre unodvendige;M markedsforing markedsforingscookies statistikk analyse;C cookie cookies informasjonskapsler informasjonskapslene kapsler tjenester formal;A alle alt;D de det til med a for mine dine fra;L kun bare;W uten;X ikke;K nei;T takk;G fortsett;Z lukk;B banner;E unntatt bortsett;J og;I jeg vi;P gi gir;n nodvendig',
    'R hylkaa hylkaan kiella kiellan esta kieltaydy kieltaydyn;Y hyvaksy hyvaksyn hyvaksya salli sallin suostu;V suostumus suostumusta hyvaksymista hyvaksyntaa;w hyvaksymatta;U kayta;N valttamattomat valttamattomilla valttamattomia pakolliset tarvittavat tekniset;S ehdottoman teknisesti taysin;F toiminnalliset;Q valinnaiset muut tarpeettomat;M markkinointi markkinointievasteet mainosevasteet kavijatilastointi tilastointi analytiikka kolmannen osapuolen;C evasteet evasteita evasteilla evasteista cookies palvelut;A kaikki kaikkia kaikista;L vain ainoastaan;W ilman;X en ala;H ei;T kiitos;G jatka jatkan;Z sulje;B ilmoitus;E paitsi;J ja;I voit myos mina',
    'R odmitnout odmitam odmitnuti zamitnout zakazat nesouhlasim neprijmout neprijimam nepovolit blokovat;Y prijmout prijimam povolit souhlasim;V souhlas souhlasu prijeti;U pouzit;N nezbytne nutne potrebne technicke vyzadovane;S striktne technicky;F funkcni;Q volitelne nepotrebne nepovinne ostatni dalsi;M marketingove analyticke statisticke reklamni tretich stran;C cookie cookies soubory sluzby;A vsechny vse vsechno vsech;D s na se;L pouze jen;W bez;K ne;T dekuji;G pokracovat;Z zavrit;E krome;J a',
    'R odmietnut odmietam zamietnut nesuhlasim neprijat;Y prijat povolit suhlasim;V suhlas suhlasu prijatia;U pouzit;N nevyhnutne potrebne technicke;F funkcne;Q volitelne nepotrebne ostatne;M marketingove analyticke statisticke reklamne;C cookie cookies subory sluzby;A vsetko vsetky;D s na sa;L iba len;W bez;K nie;T dakujem;G pokracovat;Z zavriet;E okrem;J a',
    'R elutasitom elutasitas elutasit elutasitasa letiltom letiltas letiltasa visszautasitom megtagadom;Y elfogadom elfogad elfogadas elfogadasa fogadom engedelyezem engedelyezes engedelyezese;V beleegyezes hozzajarulas;U hasznalja hasznalata;N szuksegesek elengedhetetlenek alapveto;S feltetlenul technikailag;F funkcionalis;Q opcionalis valaszthato tobbi;M marketing statisztikai hirdetesi analitikai;C cookie cookies cookiek cookiekat suti sutik sutiket sutit;A osszes osszeset mindet mindent minden;D az a el k t kat ket;L csak kizarolag;O nelkul;H nem;T koszonom;G folytatas folytatom tovabb;Z bezaras;E kiveve;J es;n szukseges elengedhetetlen',
    'R refuza refuz refuzati refuzare respinge resping respingeti blocheaza dezactiveaza;Y accept accepta acceptati permite permit permiteti acord;V consimtamant consimtamantul acceptare;U foloseste;N necesare esentiale obligatorii tehnice;S strict absolut;F functionale;Q optionale neesentiale altele;M marketing analiza publicitate publicitare statistice terte;C cookie cookies cookieuri cookieurile;A toate tot toti;D a de sunt cu pe cele uri urile urilor;L doar numai;W fara;H nu;T multumesc;G continua continuati;Z inchide;E exceptand exceptia;J si;I eu;n necesar',
    'R απορριψη απορριπτω απορριψτε απορριψε διαφωνω αρνηση αρνουμαι απενεργοποιηση;Y αποδοχη αποδεχομαι επιτρεπω επιτρεψτε συμφωνω συναινω;V συγκαταθεση συγκαταθεσης;U χρηση;N απαραιτητα απαραιτητων αναγκαια αναγκαιων;S αυστηρως αυστηρα απολυτως τεχνικα;F λειτουργικα;Q προαιρετικα προαιρετικων;M μαρκετινγκ διαφημιστικα διαφημιστικων στατιστικα τριτων;C cookie cookies;A ολα ολων ολες;D τα των τη την η απο;L μονο;W χωρις;X δεν;h μη;K οχι;T ευχαριστω;G συνεχεια;Z κλεισιμο;E εκτος;J και',
  ];
  const WHOLE = new Set(('liever niet|i do not consent to the use of cookies|i do not agree to the use of cookies|cancella il consenso|hylkaa muut kuin valttamattomat|hylkaa muut kuin valttamattomat evasteet|' +
    'rebutja|rebutjar|rebutjar tot|rebutja ho tot|rebutjar totes|zavrni|zavrni vse|odbij|odbij sve|odbaci|odbaci sve|отказвам|отхвърляне|отхвърляне на всички|отхвърли всички|' +
    'keeldu|keeldu koigist|atmesti|atmesti visus|noraidit|noraidit visus|hafna|hafna ollum').split('|'));
  const DICT = new Map();
  TABLE.forEach((row, l) => { for (const g of row.split(';')) { const [k, ...w] = g.split(' '); for (const x of w) { let a = DICT.get(x); if (!a) DICT.set(x, a = []); a[l] = k; } } });

  const OB = '(?:[DACQV]+(?:J[DACQV]+)*)?', NP = 'D*S*N+(?:C+D?)?', EX = '(?:D*E[DAL]*(?:S*N+(?:C+D?)?|C+D*S*N+))?'; // M is not in here: refusing one kind is not refusing
  const NO = new RegExp('^(?:' + [
    `(?:ID*)*R${OB}${EX}`, `(?:ID*)*${OB}${EX}R${EX}`, `I*r(?:${OB}b|b${OB})`, 'RD*Q+C?L', // refuse all cookies, except the necessary ones
    `(?:[IG]*|G+D*s)WD*[YV]${OB}G*`, '[IG]*W[DAQ]*CG*', `[IG]*w${OB}`, `G*${OB}[YV]OG*`, 'G*[DAQ]*COG*', // continue without accepting, without cookies
    `I*(?:[XH]|xX)D*[YU]${OB}`, `I*x[YU]X${OB}`, '[DAC]*[XH][YU]', '[IP]*[YU]D*X[DC]*', `[IP]*[XHK]P?[DA]*VP?(?:D+${OB})?`, 'KD+A?C', // do not accept, no consent, no to all cookies
  ].join('|') + ')$');
  const least = (np) => new RegExp('^(?:' + [`I*L?[YU]b?D*L?${np}L?b?`, `I*L?${np}L?D*[YU]`, `I*L${np}`, `${np}L`, `GD*L?${np}L?`, `I*LD+${np}G`].join('|') + ')$');
  const LEAST = least(`(?:${NP})`), LEAST2 = least(`(?:${NP}|D*C+D*S*N+)`), BARE = /^S*N+C*$/, BARE2 = /^(?:S*N+C*|C+D*S*N+)$/, ROMANCE = { 2: 1, 3: 1, 4: 1, 7: 1, 15: 1, 6: 1 }; // there the word for necessary may stand behind
  const POLITE = /^[KHh][TKh]*$|^[KHX][DQ]*C$/, FILLER = /^(?:T+|I*[GZ]+[DB]*|GD*s)$/, REST = new RegExp(`^${EX}$`);
  const LESS = /^[KHX][DQMC]*M[DQMC]*$/; // "no marketing", as an addition to a refusal
  function sentence(s, l) {
    s = s.replace(/[XHh]S*[Nn]/g, 'Q'); // "not necessary" is one thing: extra
    if (s.includes('L') || /^S*n$/.test(s)) s = s.replace(/n/g, 'N'); else s = s.replace(/n(?=C)/g, 'N'); // "accepting is necessary" is not "only necessary"
    if (FILLER.test(s)) return s.includes('G') ? 6 : 4;
    if (/^C+$/.test(s)) return 7;
    if (LESS.test(s) || (s.includes('E') && REST.test(s))) return 5;
    s = s.replace(/^I*[GZ]+[DB]*J/, '').replace(/J(?:[GZ]+[DB]*|G+D*s|[DB]+Z)$/, '');
    if (!POLITE.test(s)) s = s.replace(/^T+|T+$/g, '');
    s = s.replace(/^KT*(?=I*X)/, '');
    if (NO.test(s)) return 1;
    if (POLITE.test(s)) return 3;
    const m = s.includes('F') ? (s.includes('L') ? s.replace(/N+F/g, 'N').replace(/F/g, 'N') : '') : s, back = ROMANCE[l]; // functional cookies only with an "only"
    if ((back ? LEAST2 : LEAST).test(m)) return 1;
    if ((back ? BARE2 : BARE).test(m)) return 2;
    for (let i = s.indexOf('J'); i > 0; i = s.indexOf('J', i + 1)) { // two orders on one button: each has to be a refusal of its own
      const a = s.slice(0, i), b = s.slice(i + 1);
      if (/[RrYU]/.test(a) && /[RrYU]/.test(b) && sentence(a, l) === 1 && sentence(b, l) === 1) return 1;
    }
    return 0;
  }
  function part(t) {
    const w = t.trim().split(' '), rows = [];
    if (WHOLE.has(t.trim())) return 1;
    for (const x of w) { const r = DICT.get(x); if (!r) return 0; rows.push(r); }
    let best = 0;
    for (let l = 0; l < TABLE.length; l++) {
      let s = ''; for (const r of rows) { if (!r[l]) { s = ''; break; } s += r[l]; }
      if (!s) continue;
      const k = sentence(s, l); if (k && (!best || k < best)) best = k;
    }
    return best;
  }
  function judge(t) {
    if (!t || t.length > 96) return 0;
    t = t.replace(/^[\s✕×✗✖✘❌xX→>›»*•-]+(?=\s|$)|[\s✕×✗✖✘❌→>›»*•.!]+$/gu, '').replace(/^[✕×✗✖✘❌→›»]+/u, '').trim();
    if (!t || t.length > 88) return 0;
    t = t.replace(/n't\b/g, ' not').replace(/^(je )?n'accepter? que /, 'accepter uniquement ').replace(/\bbis auf\b/, 'ausser').replace(/["“”„«»]/g, ' ').replace(/(\p{L})['-](?=\p{L})/gu, '$1 ').replace(/&/g, ' and ');
    if (/[^\p{L} ,;/|()–—•:.-]/u.test(t)) return 0; // a price, a question mark, a plus, a picture: not for us
    let no = 0, bare = 0, soft = 0, on = 0;
    for (const x of t.split(/[,;/|()–—•:.-]+/)) {
      const y = x.replace(/\s+/g, ' ').trim(); if (!y) continue;
      const k = part(y);
      if (k === 1) no++; else if (k === 2) bare++; else if (k === 3) soft++; else if (k === 6) on++; else if (k === 7 && !no && !bare && !soft) { /* "Cookies: reject all" */ } else if ((k !== 4 || y === 'tak') && !(k === 5 && (no || bare))) return 0; // "tak" is thanks in Danish and yes in Polish
    }
    return no ? 1 : bare ? 2 : soft && !on ? 3 : 0; // "no, continue" could mean anything
  }
  return { plain, judge };
})();

const BKDecide = (() => {
  const REFUSE = 1, ACCEPT = 2;
  const { TALK } = BK, { plain, judge } = BKLabel;
  const T = { box: 0.5, refuse: 0.6, low: 0.1, ...(BKW.t || {}) };
  const WALL = /purchas|\bbuy\b|\bpay\b|\bkaufen|acheter|payer\b|premium|ad.?free|remove ads|(without|ohne|sans|sin|senza|zonder|sem|utan|uten|uden|bez|ilman) (ads|werbung|pub|publicite|publicidad|publicidade|anuncios|pubblicita|reclames?|reklame?r?|reklam|mainoksia)\b|check.?out|shopping|\b(shopping )?cart\b|\bbasket|warenkorb|\bpanier|carrito|carrello|winkelwagen|winkelmand|koszyk|varukorg|\bkurv\b|\border\b|bestell|\bpedido|subscri|abonn|suscri|abbona|assinatura|assine|prenumer|\babo\b|probeabo|werbefrei|\bpur\b|contentpass|\bkup\b|\bkob\b|\bkopa?\b|\bbetal|\bzaplac|\bplace\b|zaplat|elofiz|predplat|\bmaksa|\btilaa|\bpagar?\b|πληρω|συνδρομ/;
  const JOINUP = /connexion|\bacced|\bacceso\b|inicia\w* ses|\b(become|join|sign.?(in|up)|register|log.?in|create (an? )?(free )?account)\b|mitglied|registrier|anmelden|einloggen|konto|inscri|connect(er|ez)|compte|regist|iniciar sesion|cuenta|\bsocio\b(?!s)|iscriv|\baccedi\b|account|inloggen|lid worden|zaloguj|zarejestr|entrar|conta\b|logga in|bli medlem|log ind|logg inn|bliv medlem|kirjaudu|prihlasit|bejelentkez|autentific|συνδεση|εγγραφ/;
  const wall = (c) => { for (const b of c.btns) if (b.w > 0 && (WALL.test(b.t ??= plain(b.text)) || JOINUP.test(b.t))) return true; return false; };
  const COOK = /cookie|spårning|sporing|(additional|optional|zusätzliche|optionale|weitere) (services|dienste)|services (supplémentaires|optionnels|additionnels)|(lagra|lagre|spara) information|kakor|ciastecz|eväste|\bsüti|\bsütik|informasjonskaps|informationskaps|tracking|tracker|traceur|tracciament|rastread|seguimiento|śledz|werbung|werbe|anzeigen|advert|\bads\b|publicit|publicid|pubblicit|reklam|annons|annonce|anunci|annunci|mainon|market|analy[st]|análi|anali[st]|statisti|estadíst|tilasto|partner|partenaire|parceir|vendor|anbieter|διαφημ|διαφήμ|(store|access)[^.]{0,30}information|endgerät|on (a|your) device|dispositivo|apparaat|urządzeni/gi;
  const ADULT = /\b18\s*(\+|years|yrs|jahre|ans\b|años|anni\b|jaar|lat\b|anos|år|vuo|let\b|éves|ani\b|ετ)|(over|above|under|mayor(es)? de|mehr als|über|unter|plus de|moins de|maggior[ie] di|meno di|ouder dan|jonger dan|powyżej|poniżej|maior(es)? de|menor(es)? de|över|yli|alle)\s*18\b|\b(18|21)\s*(\+|years|or (older|over|above))|(at least|over|under|above|mindestens) (18|21)\b(?! (month|day|partner|monat|tage))|(verify|confirm|check) (your|that you are of) (legal )?age|\bage (verification|check|gate|restrict)|alters(prüf|verif|beschränk|nachweis)|vérif\w* (de )?(votre |l.)âge|verifica\w* (de |de la |de tu |la tua |a sua |da )?(edad|età|idade)|leeftijds(check|verif|controle)|ålders(kontroll|gräns|verif)|weryfikacj\w* wieku|volljährig|maggiorenn|pełnoletn|mayor(es)? de edad|maior(es)? de idade|of legal (drinking )?age|legal drinking age|\b(are|if) you (are )?(an adult|old enough)|adults only|only for adults|erwachsene?r?\b|\badultes?\b|\badult[oi]s?\b|volwassen|dorosł|vuxen|\bvoksen|täysikäi|dospěl|felnőtt|ενήλικ|\bmyndig\b|täysi-ikäi/i;
  const CROWD = /\b(18|21)\s+(other |weiteren? |autres |otros |altri |andere )?(partner|partenaire|parceir|socios|vendor|anbieter|fournisseur|proveedor|fornitor|leveranc|leverant|dostawc|drittanb|third|compan)/gi; // "we and over 18 partners"
  const FORM = /medical|medicin|surgery|treatment (described|plan)|patient|health record|\bclinic|medizin|gesundheit|\barzt|ärztlich|(in|zur) (die )?behandlung|médic|médec|\bsoins\b|\bsanté|clínic|cirug|intervención|sanitari|\bcure mediche|medisch|gezondheid|medyczn|leczen|zdrow|pacjent|saúde|sjukvård|\bvård|lääke|terveys|\blæge|\blege(n|ns)?\b|klinik|κλινικ|ιατρ|părint|\blékař|ošetřen|zdravot|\borvos|műtét|\bparent|\bguardian|\beltern|erziehungsberecht|genitor|\btutor|ouder(s|lijk)|rodzic|opiekun|\bpais\b|vårdnadshav|\bförälder|\bforæld|\bforeld|foresatt|huoltaj|vanhem|\brodič|\bszülő|γονέ|γονι|\bminor[ei]?\b|your child|ihr(es)? kind|votre enfant|su hijo|uw kind|dziec|gyermek|barnet\b|camera|cámara|câmera|kamera|\bcaméra|microphone|mikrofon|micrófono|microfon|recording|(being|be|is) recorded|enregistrement|nagryw|terms (of|and)|(updated|new|following) (terms|conditions)|nutzungsbedingung|\bagb\b|conditions générales|condiciones|condizioni|voorwaarden|regulamin|termos de|användarvillkor|käyttöeh|lawsuit|settlement|lawyer|\bsue\b|anwalt|avocat|abogad|avvocat|\bpadres\b/gi;
  const STUDY = /research|forschung|forskning|\bétude|estudio|\bstudio\b|onderzoek|badani|estudo|studie|tutkimuk|kutatás|výzkum|cercetare|έρευν/gi;
  const SHOW = /\bfotos?\b|\bphotos?\b|photograph|\bvideos?\b/i;
  const YOUNG = /(under|unter|moins de|menos de|menor(es)? de|minder dan|jonger dan|onder de|meno di|poniżej|under|alle|mladší)( the age of)? ?(13|14|15|16)\b|\b(13|14|15|16) (years|jahre|ans|años|anni|jaar|lat|anos|år)/i;
  const SIGN = /\bI (hereby |do )?(consent|agree) (to|that)\b|\bich (willige|stimme)\b|\bje (consens|donne mon (accord|consentement)|soussign)|\bdoy mi consentimiento|\b(yo )?autorizo\b|\bacconsento a|\b(do|presto) il (mio )?consenso|\bik (geef|ga akkoord)|\bwyrażam zgodę|\bzgadzam się na\b|\bautorizo\b|\bdou o meu consentimento|\bjag (samtycker|godkänner)|\bjeg (samtykker|giver samtykke|gir samtykke)|\bannan suostumu|\bsouhlasím s\b|\bhozzájárulok|\bsunt de acord\b|\bσυναινώ/i;
  const DATA = /\bdata\b|daten|données|\bdatos|\bdati\b|gegevens|\bdan(e|ych)\b|\bdados|uppgifter|oplysninger|opplysninger|tietoj|údaj|adat|\bdate(le|lor)?\b|δεδομ|service|dienst|technolog|privacy|datenschutz|tool|website|webseite|site\b/i;
  const HARD = /medical|surgery|\bterms (of|and)|\bagb\b|nutzungsbedingung|conditions (générales|d.utilisation)|(términos|condiciones|termini|condizioni|termos|algemene voorwaarden|regulamin|användarvillkor|käyttöehdo)/i;
  const ASK = /accept|akzept|\bagree|\ballow|zulass|erlaub|zustimm|stimme|willige|einwillig|einverst|autoris|autoriz|acept|accett|acconsent|aceit|akkoord|toestem|akcept|zgod|zgadz|wyraż|souhlas|samty|suostu|hyväks|beleegy|consen[ts]|consien|tillåt|tillat|permit|permet|acord|συγκατ|αποδ/i;
  const [anyCook, anyForm, anyStudy] = [COOK, FORM, STUDY].map((r) => new RegExp(r.source, 'i'));
  const count = (t, r, max) => { r.lastIndex = 0; let n = 0; while (n < max && r.test(t)) n++; r.lastIndex = 0; return n; };
  const other = (c, n = count(c.text, COOK, 4)) => {
    let t = c.text, out = 0, young = false;
    if (ADULT.test(t.replace(CROWD, ' '))) return true;
    if (!anyForm.test(t) && !anyStudy.test(t) && !SHOW.test(t) && !SIGN.test(t)) return false;
    for (const b of c.btns || []) { const i = b.text.length > 1 ? t.lastIndexOf(b.text) : -1; if (i >= 0) t = t.slice(0, i) + ' . ' + t.slice(i + b.text.length); }
    for (const s of t.split(/[.!?;]+/)) {
      const max = n < 4 ? 99 : 1, h = count(s, FORM, max), f = h + count(s, STUDY, max), m = f + (SHOW.test(s) ? 1 : 0), was = young, age = YOUNG.test(s);
      young = age && s.length < 30; // "Under 16? Ask your parents."
      if (age || was) continue;
      if ((h || HARD.test(s)) && ASK.test(s)) return true;
      if (anyCook.test(s)) continue;
      const at = s.search(SIGN); if (at >= 0 && !DATA.test(s.slice(at))) return true;
      if (!m) continue;
      if (f && ASK.test(s)) return true;
      out += m;
    }
    return n < 4 && out > Math.max(1, n);
  };
  const ours = (c) => { const n = count(c.text, COOK, 4); return n > 0 && !other(c, n); };
  const keep = (c) => TALK.test(c.text) && !c.fields && ours(c);
  const SECOND = /ad.?block|werbeblocker|bloqueur de pub|bloqueador de (anuncios|publicidad)|(show|send|allow|enable|receive|get) (you |our )?(\w+ )?(push )?notifications|(push.?)?benachrichtigungen (senden|erhalten|aktiv|erlaub)|recevoir (des|nos) notifications|recibir notificaciones|an(a)?esthe|narkose|\b(consent|agree) to (the |this |your )?(\w+ )?(procedure|treatment|surgery|operation|test|recording|photo)|approve (this|the|your)? ?(payment|sign|log|purchase|order|transfer|request)|(choose|select|enter) (a |your )?(payment|card|delivery|date of birth|birth)|payment method|date of birth|geburtsdatum|date de naissance|fecha de nacimiento|data di nascita|geboortedatum|data urodzenia|data de nascimento|fodelsedatum|fodselsdato|born (before|after|in)|(shipping|travel|delivery) insurance|versicherung abschl|(subscribe|sign up) (to|for) |(receive|get) (our |the |a )?(\w+ )?(newsletter|updates|offers) (by|via|in your)|newsletter (abonn|anmeld)|(review|agree to|accept|accepting|read) (our |the |these |its )*(updated |new )*terms|terms (&|and) conditions|ich akzeptiere die agb|(accepte[rz]?|acceptez) (les|nos) (conditions|cgu|cgv)|(send|receive|get|want) (you |to )?(our |the |some |any )?(\w+ )?(e-?mails?|text messages|sms)\b|(updated|changed|updates? to|changes to) (our|the|its) (privacy|terms|policies|policy)|(unsere|neue) (datenschutzerklarung|nutzungsbedingungen) (wurde|aktualisiert|geandert)|mis a jour (notre|nos) (politique|conditions)|actualizado (nuestra|nuestras) (politica|condiciones)|friend request|(share|allow|enable|use|know|access to) (your )?(current |exact )?location\b|standort (freigeben|teilen|verwenden)|partager votre position|compartir tu ubicacion|(allow|show|send|enable|turn on|get) (\w+ )?notifications|special offers? (by|via)|please (enter|choose|select) your|(confirm|enter) your (e.?mail|age|phone|name|address)|\bcaptcha|not a robot/;
  const DENY = /\breject|\brefus|\bdeclin|\bdeny|\bopt.?out|ablehn|abzulehn|verweiger|rejet|rechaz|rifiut|weiger|afwij|odrzuc|odmow|rejeit|recus|\bavvis|\bafvis|\bavsla|\bneka|hylk|kielt|odmit|elutas|refuz|resping|απορρ|(without|ohne|sans|sin|senza|zonder|bez|sem|utan|uden|uten) (accept|zustimm|einwillig|aceptar|accett|acceptatie|toestemming|zgod|aceit|samtyck|samtykke)/;
  const PRICE = /[€$£]\s?\d|\d\s?(€|\$|£|\b(eur|euros?|usd|dollars?|gbp|pounds?|chf|zl|kr|kc|ft|lei)\b)|\b(eur|usd|gbp|chf|pln|sek|nok|dkk)\s?\d|\bpay\b|\bbezahl|kostenpflicht|\bpayer\b|\bpayant|\bpagar\b|\bbetal(en|a|e)\b|zaplac|subscri|\babonn|suscri|abbona|assinatura|prenumer|\b(for|a) (small )?fee\b|gebuhr|be charged|credit card|free trial/;
  const LOSE = /delet|\beras|\bremov|download|herunterlad|losch|supprim|telecharg|elimin|descarg|scaric|verwijder|usun|pobier|\bfee\b|\bcosts?\b|\bkostet|\b(close|leave) (the|this) (web)?(site|page|tab)|\bcancel/;
  const MUST = /\bmust\b|\bneeds?( to| an?)?\b|\bmembers?(hip)?\b|\blog.?on\b|\brequire[sd]?\b|\bmuss(t|en)?\b|\bmitglied|\bdevez\b|\bil faut\b|\bmembre|\bdebes?\b|\btienes que\b|\bmiembro|\bdeve\b|\bdevi\b|\bmembro|\bmoet(en)?\b|\blid\b|\bmusisz\b|\bmusi\b|\bczlonk|\bmaste\b|\bmedlem|\bskal du\b|\bdu skal\b/;
  const BROKEN = /(?<!if )(?<!if your )(?<!when )\bcookies? (are|is|have been|must be|need to be|seem to be) (currently |not )?(disabled|blocked|turned off|switched off|enabled|turned on)|\b(enable|turn on|activate) (your )?(browser )?cookies|(?<!if you )(?<!when you )(clear|delete) your (browser |browsing )?(cookies|cache|history)|cookies sind (deaktiviert|ausgeschaltet|nicht aktiviert)|aktivieren sie (bitte )?cookies|cookies sont desactives|activez? (les |vos )?cookies|cookies estan desactivadas|active las cookies|cookie sono disabilitati|abilita(re)? i cookie/;
  const BAKED = /\bbak(e|ed|ery|ing)\b|recipe|\bdough|chocolate|gebacken|backerei|rezept|recette|receta|ricetta/, WEB = /website|webseite|\bsite\b|browser|\bdata\b|daten|donnees|datos|\bdati\b|track|privacy|analy|partner|advert|\bads\b/;
  const COOKIES = /cookie|kakor|evast|ciast|\bsuti|informa(s|t)(j|i)onskaps|privacy|privatliv|privatsph|privacid|tracking|datenschutz|personvern|confidentialit/;
  const TURN = /\b(not|don'?t|never|only|just|without|essential|necessary|required|disabl\w*|stop\w*|remov\w*|delet\w*|block\w*|limit\w*|withdraw\w*|(turn|switch)(ing|ed)? off|deactivat\w*|object|nicht|nur|keine?|ohne|notwendig\w*|deaktiv\w*|ablehn\w*|pas|sans|seulement|uniquement|no|sin|solo|soltanto|senza|non|niet|geen|alleen|zonder|nie|tylko|bez|nao|sem|apenas|inte|endast|utan|bara|ikke|kun|uden|uten|bare|vain|ilman)\b/;
  const SMALL = /(meer weten|know more|more information|learn more|find out more|mehr (erfahren|wissen)|en savoir plus|saber mas|saperne di piu|gedachten|keuze aanpassen|(change|withdraw|update|manage) (my|your) (mind|consent|preferences|settings|choices?)|varfor gor vi det|why do we do (this|that))\s*\?$/;
  const FINE = /(do you (agree|accept|consent)|is (this|that) ok(ay)?( with you)?|are you ok(ay)? with (this|that)|samtycker du till det|er det (ok(ay)?|i orden)( med dig)?|ar det ok(ej)?( for dig)?|einverstanden|accepteer je|d'accord|estas de acuerdo|sei d'accordo|akkoord|samtykker du)\s*\?$/;
  const ASKED = new RegExp(plain(ASK.source));
  function sound(c, soft) {
    if (c.cut) return '6 too long to read';
    let t = c.all; // everything a person can read, link words and single signs included, only the buttons are taken out
    if (other({ text: t, btns: [] })) return '6 asks for something else';
    t = plain(t).replace(/\bacced(ere|endo|er|iendo)\b|\b(ten\w*|tomar|tomando) en cuenta|take[ns]? into account|taking into account|tien\w* conto/g, ' ');
    if (SECOND.test(t)) return '6 asks for something else';
    if (PRICE.test(t)) return '6 names a price';
    if (BROKEN.test(t) || (BAKED.test(t) && !WEB.test(t))) return '6 not a cookie notice';
    let was = '';
    for (const s of t.split(/(?<=[.!?…])\s/)) {
      if (DENY.test(s) && (MUST.test(s) || JOINUP.test(s) || WALL.test(s) || LOSE.test(s))) return '6 the no has a condition';
      if (s.endsWith('?')) {
        const own = COOKIES.test(s);
        if (own ? DENY.test(s) || TURN.test(s) : !(SMALL.test(s) || (FINE.test(s) && COOKIES.test(was + s)))) return '6 a second question';
        if (soft && !ASKED.test(s)) return '6 a second question'; // "Change the settings?" No.
      }
      if (/\p{L}/u.test(s)) was = s;
    }
    return '';
  }
  const yes = (c) => c.btns.some((b) => b.p[ACCEPT] > 0.5);
  function best(c, why = {}) {
    const list = [], root = c.root;
    for (const b of c.btns) {
      const k = judge(b.t ??= plain(b.text)), p = b.p[REFUSE]; if (!k) continue;
      if (k === 2 ? p < T.refuse || c.toggles.length || !yes(c) || b.el && b.el.ariaExpanded : p < T.low && c.p < 0.9) continue;
      if (!(b.w > 0 && b.h > 0)) continue;
      list.push({ b, k, p: p - (k > 1 ? 1 : 0) });
    }
    list.sort((x, y) => y.p - x.p);
    for (const { b, k } of list) {
      const bad = b.el && BK.odd ? BK.odd(b, plain, judge, root).join(', ') : '';
      if (!bad && !b.gone) { b.soft = k === 3; return b; } // a link that loads another page is not pressed, but the notice is still a notice
      why.odd = why.odd || bad;
    }
    return null;
  }
  const NEED = /\b(required|needed|mandatory|erforderlich|notwendig|necessari[oa]|necessaire|necesari[oa]|obligator\w*|obligatoire|verplicht|vereist|noodzakelijk|wymagan\w*|konieczn\w*|obrigatori[oa]|kravs|nodvandig\w*|nodvendig\w*|pakollinen|nutn[ey]|szukseges|necesar\w*|απαραιτητ\w*)(?!\p{L})/u;
  const murky = (c) => c.btns.some((b) => b.w > 0 && b.h > 0 && !judge(b.t ??= plain(b.text)) && b.text.length < 60 && (b.p[REFUSE] >= 0.5 || DENY.test(b.t) || NEED.test(b.t)));
  function pass() {
    let found = null, no = null, why = null;
    BK.scan(keep, (c) => {
      if (BKNet.score(c) < T.box) return false;
      const w = {}, n = best(c, w);
      if (c.thin && !(n && !n.soft)) return false; // the thin bar at the bottom edge: only with a clear refusal on it
      if (!found || n || c.p > found.p) { found = c; no = n; why = w; }
      return !!n;
    });
    if (!found) return { kind: 'none' };
    if (wall(found)) return { kind: 'none', why: '6 pay or sign in', box: found };
    if (!no && !why.odd && found.p >= 0.9) { const b = BK.beside(found, judge, plain); if (b && b.w > 0 && !b.gone && !BK.odd(b, plain, judge, found.root).length) no = b; }
    const bad = sound(found, no && no.soft) || (!no && (why.odd || (murky(found) && '6 the label is not clear')));
    if (bad) return { kind: 'none', why: bad, box: found };
    return no ? { kind: 'refuse', box: found, btn: no } : { kind: 'hide', box: found };
  }
  (() => {
    const n = [0, 0, 0, 0, 0, 0, 0, 0, 0], b = (text) => ({ text, num: n, w: 1, h: 1, gone: false });
    for (let i = 0; i < 4; i++) {
      const odd = i % 2 ? ' ’λ' : '', c = { text: 'We use cookies and similar tools. You can refuse them or change the settings. Do you agree?' + odd, rest: 'More about it' + odd, all: 'We use cookies and similar tools. You can refuse them or change the settings. Do you agree?' + odd, toggles: [], num: n, fields: 0, btns: [b('Accept'), b('Accept only necessary'), b('Cookie settings')] };
      keep(c); BKNet.score(c); wall(c); best(c); sound(c, true);
      const t = plain(i % 2 ? 'όχι λ' : 'No thing'); for (const r of [WALL, JOINUP, ADULT, YOUNG, ASK, HARD, SIGN, DATA, SHOW, SECOND, DENY, PRICE, LOSE, MUST, BROKEN, BAKED, WEB, COOKIES, TURN, SMALL, FINE, NEED]) r.test(t); judge(t); ours({ text: t + ' cookie medical. We accept', btns: [] });
    }
    BK.dry(pass);
    if (BK.rehearse) BK.rehearse(plain, judge);
  })();
  return { pass, best, keep, other, wall, sound, judge, plain, T, REFUSE, ACCEPT };
})();

const BKRun = (() => {
  const { pass, plain, judge } = BKDecide, D = document;
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  const calm = () => new Promise((r) => requestAnimationFrame(() => setTimeout(r, 0)));
  const log = [];
  const shown = (e) => { if (!e.isConnected || !e.checkVisibility(BK.VIS)) return false; const r = e.getBoundingClientRect(); return r.width > 1 && r.height > 1 && r.bottom > 0 && r.top < innerHeight && r.right > 0 && r.left < innerWidth; };
  const words = (t) => t.replace(/\s+/g, ' ').trim();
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
  let spent = false;
  const take = () => !spent && !hands && (spent = true);
  const own = () => (window === top ? take() : null); // a frame that cannot ask stays silent
  const KEY = 'bk-pressed ' + (window === top ? '' : 'frame ') + location.pathname;
  const tries = () => { try { return +(sessionStorage.getItem(KEY) || 0); } catch { return (performance.getEntriesByType('navigation')[0] || {}).type === 'reload' ? 9 : 0; } }; // without that memory a page that was loaded again gets no press
  const count = () => { try { sessionStorage.setItem(KEY, tries() + 1); } catch { /* no storage here */ } };
  const snap = (d) => ({ kind: d.kind, root: d.box.root, btn: d.btn && d.btn.el, says: BK.print(d.box, d.btn) });
  const same = (a, b) => a.kind === b.kind && a.root === b.root && a.btn === b.btn && a.says === b.says;
  let kept = null;
  const place = (d) => { const r = (d.btn ? d.btn.el : d.box.root).getBoundingClientRect(); return [r.x, r.y, r.width, r.height].map(Math.round).join(); };
  function against(d) {
    const out = [];
    if (hands || touched.has(d.box.root)) out.push('3 the person is using the page');
    if (d.kind === 'refuse') { const o = BK.covered(d.btn.el); if (o) out.push(o); if (tries() >= 2) out.push('1 it asked again after two answers'); } else out.push(...unfit(d.box));
    const f = BK.foreign(d.box, plain, d.kind === 'hide'); if (f) out.push(f);
    return out;
  }
  function unfit(c) {
    const e = c.root, out = [];
    if ((c.btns.length > 10 || c.p < 0.9) && /static|relative/.test(getComputedStyle(e).position)) out.push('4 part of the page'); // only when it is surely a notice and nothing else
    if (/^(HEADER|NAV|MAIN|FORM)$/.test(e.nodeName) || (BK.inner(e) || e).querySelector('nav,main,[role=navigation],[role=main]')) out.push('4 holds the menu or the text of the page');
    if (window !== top) out.push('4 a frame of another page'); // the sheet and the lock around it belong to that page, and nobody in here can see them
    if (e.matches(':modal') || BK.above(e, (p) => p.matches(':modal'))) out.push('4 a window that locks the page'); // the page would stay locked
    return out;
  }
  const THING = /^(A|BUTTON|INPUT|SELECT|TEXTAREA|IMG|VIDEO|AUDIO|CANVAS|IFRAME|OBJECT|EMBED|SVG)$/i;
  const bare = (x) => {
    if (x.nodeType === 3) return !x.data.trim();
    if (x.nodeType !== 1 || /^(STYLE|SCRIPT|LINK|TEMPLATE|NOSCRIPT)$/.test(x.nodeName) || !x.checkVisibility(BK.VIS)) return true;
    if (THING.test(x.nodeName) || x.hasAttribute('onclick') || x.hasAttribute('tabindex') && x.tabIndex >= 0 && x.nodeName !== 'DIV' || x.isContentEditable || getComputedStyle(x).backgroundImage !== 'none') return false;
    const s = BK.inner(x); if (!s && x.nodeName.includes('-') && !x.firstChild) return false;
    return [...(s || x).childNodes].every(bare);
  };
  const covers = (x) => { const r = x.getBoundingClientRect(); return r.width >= innerWidth * 0.95 && r.height >= innerHeight * 0.95; };
  const NAMED = /cookie|consent|gdpr|dsgvo|rgpd|\bcmp\b|cmp-|-cmp|privacy|onetrust|notice|banner|overlay|backdrop|modal|dialog|popup|mask|fancybox|curtain|dimmer|scrim|dark.?filter/i, id = (x) => x.id + ' ' + (x.getAttribute('class') || '');
  const tied = (x, root) => { for (let p = root; p; p = BK.up(p)) if (p === x) return true; const stem = ((root.id || (BK.up(root) || {}).id || '').match(/^[a-z]{4,}/i) || [])[0]; return NAMED.test(id(x)) || (stem && id(x).toLowerCase().includes(stem.toLowerCase())) || (BK.up(x) === BK.up(root) && BK.up(x) !== D.body); };

  let undo = null; // puts back what was hidden
  function hide(c) {
    const done = []; let watch = null, clock = 0;
    const set = (x, k, v) => { done.push([x, k, x.style.getPropertyValue(k), x.style.getPropertyPriority(k), v]); x.style.setProperty(k, v, 'important'); };
    const free = ([x, k, v, p, our]) => { if (x.style.getPropertyValue(k) !== our || !x.style.getPropertyPriority(k)) return; if (v) x.style.setProperty(k, v, p); else x.style.removeProperty(k); }; // what the page has changed since is the page's
    const back = (why) => { if (watch) watch.disconnect(); clearInterval(clock); done.reverse().forEach(free); done.length = 0; undo = null; return why; };
    const root = c.root, html = D.documentElement, body = D.body;
    set(root, 'display', 'none');
    if (shown(root)) return back('4 it could not be hidden');
    for (let i = 0; i < 5; i++) {
      const s = BK.floats().find((x) => covers(x) && !(getComputedStyle(x).zIndex < 0) && bare(x)); if (!s) break;
      if (i > 3 || !tied(s, root)) return back('4 something still covers the page');
      set(s, 'display', 'none');
    }
    for (const x of D.querySelectorAll('[inert]')) { const r = x.getBoundingClientRect(); if (r.width * r.height > innerWidth * innerHeight / 2) return back('4 the page would stay locked'); }
    const S = D.scrollingElement || html, shut = (x) => /hidden|clip/.test(getComputedStyle(x).overflowY), fixed = (x) => getComputedStyle(x).position === 'fixed', from = done.length, more = (x) => (x === S ? x.scrollHeight - innerHeight > 0 : x.scrollHeight - x.clientHeight > 1);
    const a = shut(html), z = shut(body), f = fixed(body), F = fixed(html);
    if (a) set(html, 'overflow', 'auto');
    if (z) set(body, 'overflow', a ? 'visible' : 'auto');
    if (f) set(body, 'position', 'static');
    if (F) set(html, 'position', 'static');
    const moves = () => { const y = S.scrollTop, go = (t) => S.scrollTo({ top: t, left: S.scrollLeft, behavior: 'instant' }); go(y ? y - 1 : y + 8); const ok = S.scrollTop !== y; go(y); return ok; };
    const long = more(S), wheel = () => (D.elementFromPoint(innerWidth / 2, innerHeight / 2) || body).dispatchEvent(new WheelEvent('wheel', { bubbles: true, cancelable: true, deltaY: 1 })); // false: the page swallows the wheel
    if (long) { if (!moves() || !wheel()) return back('4 the page would not scroll'); } else while (done.length > from) free(done.pop()); // nothing to scroll to: leave the page as it is
    const range = S.scrollHeight - innerHeight, open = new Set();
    const way = () => {
      const x = innerWidth / 2, y = innerHeight / 2, out = []; let e = D.elementFromPoint(x, y);
      for (let t; e && (t = BK.inner(e));) { const q = t.elementFromPoint(x, y); if (!q || q === e || q.getRootNode() !== t) break; e = q; }
      for (; e && e !== html && e !== D; e = BK.up(e)) { const r = e.getBoundingClientRect(); if (r.width > x && r.height > y) out.push(e); }
      return out;
    };
    const inner = (now) => {
      for (const x of way()) if (!shut(x)) { if (/auto|scroll/.test(getComputedStyle(x).overflowY)) open.add(x); } else if ((now || !more(S)) && more(x) && [...(BK.inner(x) || x).children].some((y) => y.getBoundingClientRect().bottom > x.getBoundingClientRect().bottom + 1)) return true;
      for (const x of open) if (!x.isConnected) open.delete(x); else if (shut(x) && more(x)) return true;
      return false;
    };
    if (inner(true)) return back('4 the page would not scroll');
    const locked = () => (long || S.scrollHeight > innerHeight) && (shut(html) || fixed(html) || fixed(body) || (shut(body) && (!a || S.scrollHeight - innerHeight < range / 2))) || inner(false) ||
      [...D.querySelectorAll('[inert]')].some((x) => { const r = x.getBoundingClientRect(), X = innerWidth / 2, Y = innerHeight / 2; return r.width * r.height > X * innerHeight && r.left < X && r.right > X && r.top < Y && r.bottom > Y && x.checkVisibility(BK.VIS); });
    const roots = [], CTL = 'a,button,input,select,textarea,summary,iframe,video,[role],[onclick],[tabindex],[contenteditable]';
    const off = (x) => { const s = getComputedStyle(x); return s.display === 'none' || s.opacity === '0'; }, dark = (x) => getComputedStyle(x).visibility !== 'visible';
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
  const STILL = 4;
  async function steady(d) {
    const e = d.btn ? d.btn.el : d.box.root, now = () => { const r = e.getBoundingClientRect(); return [r.x, r.y, r.width, r.height, getComputedStyle(d.box.root).opacity].join(); };
    for (let n = 0, was = now(), i = 0; i < 20; i++) { await wait(100); if (hands) return false; const x = now(); n = x === was ? n + 1 : 0; was = x; if (n >= STILL) return true; }
    return false;
  }
  let patient = 50;
  async function loaded() { for (; D.readyState !== 'complete' && patient > 0 && !hands; patient--) await wait(100); }
  const all = (c) => words(c.text + ' ' + c.rest).split(' ');
  function quiet(c, e) {
    if (!shown(c.root)) return true;
    if (shown(e)) return false;
    const now = all(BK.read(c.root)), old = all(c); let i = 0; for (const w of old) if (w === now[i]) i++;
    return i >= now.length && !BK.TALK.test(now.join(' ')) || !now.join('');
  }
  const ABOUT = /cookie|kakor|evast|ciasteczk|\bsuti|informasjonskaps|informationskaps|consent|einwillig|consentement|consentimiento|consenso/;
  const notice = () => {
    if (!D.body) return false; if (pass().box) return true;
    const say = (x) => { const c = BK.read(x), t = plain(c.text); return t.length >= 40 && ABOUT.test(t) && c.all.length < 4000; };
    return window !== top ? innerWidth > 250 && innerHeight > 60 && shown(D.body) && say(D.body) : BK.floats().some((x) => shown(x) && say(x));
  };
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
  const inSight = (e) => (window === top ? true : new Promise((ok) => {
    const t = setTimeout(ok, 1000, false), o = new IntersectionObserver((l) => { clearTimeout(t); o.disconnect(); ok(l[0].isVisible === true && l[0].intersectionRatio >= 0.4); }, { trackVisibility: true, delay: 100, threshold: 0 }); o.observe(e);
  }));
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
    n = pass(); if (n.kind === 'none' || !same(snap(n), kept) || place(n) !== at || against(n).length) return moved();
    if (n.kind === 'hide') { const bad = hide(n.box); return bad ? out('alone', bad) : out('hidden'); }
    const e = n.btn.el, label = words(n.btn.text).slice(0, 80);
    if (!e.isConnected || e.matches(':disabled')) return out('alone', '2 switched off'); // the browser sends no click to such a button, to any other it always does
    count(); HTMLElement.prototype.click.call(e);
    log.push(['refuse', label]); if (onPress) onPress(label);
    return (await outcome(n.box, e)) ? out('refused') : out('pressed', hands ? '3 the person took over' : '5 the notice did not go away');
  }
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

(() => {
  const main = window === top, up = location.ancestorOrigins, host = (() => { try { return main ? location.hostname : new URL(up[up.length - 1]).hostname; } catch { return ''; } })();
  const send = (m) => { try { return chrome.runtime.sendMessage(m).catch(() => null); } catch { return Promise.resolve(null); } }; // null: the extension was reloaded meanwhile
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  const WHY = [[/^3 the person/, 'You were faster'], [/^3 the frame/, 'The notice is not in sight'], [/^1/, 'One act per page'], [/pay or sign/, 'Pay or sign in'], [/price|condition/, 'The no has a condition'], [/question|something else/, 'It asks for more'], [/^4/, 'Not safe to hide'], [/^3/, 'It kept changing'], [/^2/, 'Not a plain button'], [/too long/, 'Too long to read']];
  let halt = null;
  const RANK = { nothing: 1, looking: 2, alone: 3, hidden: 4, pressed: 5, refused: 6, off: 7 };
  let rec = null, still = 0;
  const show = (m, force) => { if (!force && rec && RANK[m.state] < RANK[rec.state] && !(m.state === 'nothing' && rec.state === 'looking')) return; rec = { ...rec, ...m, host }; send({ save: rec }); };
  const clean = async () => { still = 0; send({ all: 1 }); await wait(500); return !still && !BKRun.notice(); };
  async function told(m, frame) {
    if (m.state === 'refused') return void (show({ ...m, state: (await clean()) ? 'refused' : 'pressed' }));
    show(m, m.back && rec && rec.state === 'hidden');
    if (m.state !== 'pressed' || !frame || m.ms !== undefined) return;
    await wait(3000); // a notice in its own frame often goes away together with that frame, then nobody in there is left to say so
    if (rec.state === 'pressed' && !(await send({ alive: frame })) && await clean()) show({ state: 'refused' });
  }
  const tell = (m) => (main ? told(m) : send({ up: m }));

  chrome.runtime.onMessage.addListener((m, from, reply) => {
    if (from.id !== chrome.runtime.id || from.tab) return;
    if (m.alive) return reply(true);
    if (m.all) { if (!main && BKRun.notice()) send({ still: 1 }); return; }
    if (!main) return;
    if (m.take) reply(halt ? BKRun.take() : false);
    if (m.still) still++;
    if (m.hands) BKRun.stop(); // the person is busy in one of the frames
    if (m.up) told(m.up, m.frame);
  });

  const ask = main ? undefined : () => Promise.race([send({ ask: 1 }), wait(3000).then(() => null)]); // no answer within three seconds means no
  const go = () => {
    if (main) show({ state: 'looking', label: undefined, why: undefined, ms: undefined, setup: undefined }, true);
    halt = BKRun.start((r) => {
      const p = r.log.filter((x) => x[0] === 'refuse').pop(), label = p && p[1], ms = r.ms, setup = r.setup;
      if (!main && /^3 the person/.test(r.why || '')) send({ hands: 1 });
      if (/^(refused|pressed|hidden)$/.test(r.result)) tell({ state: r.result, label, ms, setup });
      else if (r.result === 'alone') tell({ state: 'alone', why: (WHY.find(([x]) => x.test(r.why)) || [0, 'The button is not clear'])[1], ms, setup, back: r.why === '4 it changed after it was hidden' });
      else if (main && r.why !== 'off') tell({ state: 'nothing', ms, setup });
    }, (label) => tell({ state: 'pressed', label }), ask);
  };
  const stop = () => { if (halt) halt(); halt = null; };
  chrome.storage.local.get('off').then(({ off = {} }) => { if (!off[host]) go(); else if (main) show({ state: 'off' }, true); });
  chrome.storage.onChanged.addListener((c) => {
    const on = c.off && !(c.off.newValue || {})[host]; if (!c.off || on === !(c.off.oldValue || {})[host]) return;
    stop(); if (on) go(); else if (main) show({ state: 'off', label: undefined, why: undefined, ms: undefined, setup: undefined }, true);
  });
})();

})();
