(() => {
'use strict';
if (globalThis.__bannerKiller) return; globalThis.__bannerKiller = 1;
const BKBegun = performance.now(); // for the time of getting ready
const BKW = {"rows": 2048, "dim": 8, "h1": 16, "h2": 12, "nb": 8, "nx": 9, "es": 0.006238285917788744, "s": [0.018564794212579727, 0.017960501834750175, 0.013215480372309685, 0.013090614229440689], "data": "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"};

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
