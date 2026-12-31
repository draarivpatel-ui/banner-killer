// The page pass: where could a banner be, what does it say, what can be pressed. Reads only, never writes.
// Plain script on purpose: tools/build.mjs joins it with the weights for the extension and the copy and paste version,
// and the training data is collected by this same file, so training and shipping can never see different features.
const BK = (() => {
  const D = document, MAXTEXT = 900;
  const MAXNODES = 1200, MAXBTN = 40, MAXREST = 20000;
  // Without one of these words in the box it is not a cookie notice, whatever the model thinks.
  const TALK = /cookie|spårning|sporing|(lagra|lagre|spara) information|consent|gdpr|dsgvo|rgpd|tracking|tracker|traceur|datenschutz|einwillig|privacy|privatsph|vie privée|confidentialit|privacid|riservatezza|consenso|toestemming|ciastecz|prywatno|kakor|samtyck|samtykke|informasjonskaps|personvern|eväste|tietosuoj|soukrom|souhlas|süti|sütik|απορρήτ|confidențial|danych osobowych|personenbezogen|verarbeitung ihrer daten|access(ed|ing)? information on (a|your) device|informationen auf (einem|ihrem|deinem) (end)?gerät/i;
  // How often the first 500 letters talk about cookies, 0 to 1. The model learned with these words, so the list above can grow without changing what it sees.
  const OFTEN = /cookie|consent|gdpr|dsgvo|rgpd|tracking|tracker|traceur|datenschutz|einwillig|privacy|privatsph|vie privée|confidentialit|privacid|riservatezza|consenso|toestemming|ciastecz|prywatno|kakor|samtyck|samtykke|informasjonskaps|personvern|eväste|tietosuoj|soukrom|souhlas|süti|sütik|απορρήτ|confidențial|danych osobowych|personenbezogen|verarbeitung ihrer daten/gi, talk = (t) => Math.min(1, (t.slice(0, 500).match(OFTEN) || []).length / 5);

  // Screen points where banners sit: bottom middle, centre, lower corners, a card above the bottom, upper middle, upper corners, top edge.
  const PX = [0.5, 0.5, 0.9, 0.1, 0.5, 0.5, 0.1, 0.9, 0.5], PY = [0.95, 0.5, 0.91, 0.91, 0.76, 0.27, 0.2, 0.2, 0.03];
  let POINTS = 9;
  const SKIP = { SCRIPT: 1, STYLE: 1, NOSCRIPT: 1, TEMPLATE: 1, SVG: 1, svg: 1, IFRAME: 1, VIDEO: 1, CANVAS: 1, OPTION: 1, SELECT: 1 };

  const VIS = { visibilityProperty: true, opacityProperty: true };

  // A closed shadow root opens only for extensions. On a page this is just the open one.
  const chromeDom = typeof chrome !== 'undefined' && chrome.dom && chrome.dom.openOrClosedShadowRoot;
  // Asked only for custom elements and plain boxes, the ones that can have one.
  const inner = (e) => e.shadowRoot || (chromeDom && (e.nodeName === 'DIV' || e.nodeName.indexOf('-') > 0) ? safeRoot(e) : null);
  const safeRoot = (e) => { try { return chrome.dom.openOrClosedShadowRoot(e); } catch { return null; } };
  // Read through the prototype: a form with a field called parentNode would answer with that field.
  const parentOf = Object.getOwnPropertyDescriptor(Node.prototype, 'parentNode').get;
  // Some component kits answer "no children" for their own elements, so those are asked through the prototype too.
  const firstOf = Object.getOwnPropertyDescriptor(Node.prototype, 'firstChild').get;
  const first = (e) => (e.nodeType === 1 && e.nodeName.indexOf('-') > 0 ? firstOf.call(e) : e.firstChild);
  const XML = D.contentType === 'application/xhtml+xml'; // there the names are in small letters
  const up = (e) => { const p = e.assignedSlot || parentOf.call(e); return p && p.nodeType === 11 ? p.host : p; };

  // The browser's own hit test already knows what is on top, so nothing has to be searched for.
  function hit(x, y) {
    let e = D.elementFromPoint(x, y);
    for (let i = 0; e && i < 6; i++) {
      const r = inner(e); if (!r || !r.elementFromPoint) break;
      const d = r.elementFromPoint(x, y); if (!d || d === e) break;
      e = d;
    }
    return e;
  }

  // Floating boxes at test point i, innermost first, each one once. flat collects what was hit without any floating box.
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
          // an empty sheet over the page: the box it belongs to is a neighbour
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

  // Some notices are simply part of the page, above the header or at the bottom edge: climb to the first block that talks about cookies
  // and has something to press. A block taller than three quarters of the window is the page itself.
  const REAL = 'button,[role=button],input[type=button],input[type=submit]';
  function strips(flat) {
    const H = innerHeight, out = [], seen = new Set();
    for (const f of flat) {
      const way = [];
      for (let e = f; e && e.nodeType === 1 && e !== D.body && e !== D.documentElement && !seen.has(e) && e.offsetHeight <= H * 0.75; e = up(e)) { seen.add(e); way.push(e); }
      // most pages are done here: the largest block does not talk about cookies at all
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

  // Text and pressable things of one box, in one walk. Hidden parts are skipped whole.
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
  // Some sites build buttons from plain boxes with a hand cursor. Looked for only when a cookie text has no real button.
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

  // The label a person would read on it.
  function label(b) {
    let t = b.text.trim();
    if (!t) { const e = b.el; t = e.value && e.nodeName === 'INPUT' ? e.value : e.ariaLabel || e.title || (e.querySelector && e.querySelector('img[alt]') || {}).alt || ''; }
    return t.length > 90 ? t.slice(0, 90) : t;
  }

  // Does this look like a link to another page? The model learned with this simple answer, so it stays as it was. Whether something may be pressed is asked below.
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

  // Up through the page as a person sees it, also out of components.
  const above = (e, test) => { for (let p = up(e); p && p.nodeType === 1; p = up(p)) if (test(p)) return p; return null; };
  const NOLINK = /^#(refuse|reject|decline|deny|no)$/i; // the European Union's own notice writes the answer behind the #
  const EMPTY = /^\s*(#|javascript:\s*(void\s*\(?\s*0?\s*\)?)?\s*;*)?\s*$/i; // no address at all
  // A link with an address, or a button whose own code loads a page. The notice may still be hidden then.
  function leaves(e) {
    if (/\blocation\b|\bopen\s*\(|\bhref\b|\.submit\s*\(|\bnavigat/i.test((e.getAttribute('onclick') || '').replace(/(window\.|document\.)?location\.reload\((true)?\)/g, ''))) return true;
    const a = e.nodeName.toUpperCase() === 'A' ? e : above(e, (p) => p.nodeName.toUpperCase() === 'A');
    if (!a) return false;
    const h = a.getAttribute('href'), base = D.querySelector('base[target]');
    return a.hasAttribute('download') || (h !== null && (!h || !(EMPTY.test(h) || NOLINK.test(h)) || (h[0] === '#' && D.baseURI.split('#')[0] !== location.href.split('#')[0]) || !/^(_self)?$/.test(a.target || (base ? base.target : ''))));
  }

  // Rule 2: only a plain button may be pressed. No form, no switch, no menu, nothing that is switched off, nothing inside another control.
  // Everything a person could read or hear on it has to be a refusal as well. Returns all that is wrong.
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
    // a description that points back into the notice says nothing new: that text is judged with the whole box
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

  // Rule 3: what stands there now, to be compared with what stands there a moment later. And is the button really in sight?
  const print = (c, b) => { const e = b && b.el; return (e ? [e.textContent, b.text, e.ariaLabel, e.title, e.getAttribute('aria-labelledby'), e.getAttribute('aria-describedby'), e.getAttribute('href')].join('|') : '') + '\n' + c.all; };
  function covered(e) {
    const r = e.getClientRects()[0]; if (!r) return '3 not in sight';
    const l = Math.max(0, r.left), t = Math.max(0, r.top), w = Math.min(innerWidth, r.right) - l, k = Math.min(innerHeight, r.bottom) - t, x = l + w / 2, y = t + k / 2;
    if (!(w > 5 && k > 5 && w * k > r.width * r.height * 0.4)) return '3 not in sight';
    for (let h = hit(x, y); h; h = up(h)) if (h === e) return '';
    return '3 something lies over it';
  }

  // Rule 4: the first control in the box that has nothing to do with a cookie notice, or ''. links: plain links count too (needed before hiding).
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
  // "Reject all" made of a plain box beside a real "Accept all" button: a single word box with a hand cursor, right beside a button.
  function beside(c, judge, plain) {
    for (const b of c.btns.slice(0, 6)) for (const e of [b.el.nextElementSibling, b.el.previousElementSibling]) {
      if (!e || !/^(DIV|SPAN|P)$/.test(e.nodeName) || e.firstElementChild || e.textContent.length > 60 || c.btns.some((x) => x.el === e) || judge(plain(e.textContent)) !== 1) continue;
      if (e.checkVisibility(VIS) && getComputedStyle(e).cursor === 'pointer' && !e.closest('a,button,form,label,[role=button],[role=link]')) { const q = e.getBoundingClientRect(); return { el: e, kind: 3, text: e.textContent.trim(), w: q.width, h: q.height, gone: leaves(e), p: [0, 1, 0, 0, 0, 0] }; }
    }
    return null;
  }

  // Fill in the layout numbers. All reads, no writes in between, so the browser computes layout at most once.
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

  // Everything the model gets to see. keep(c) drops a box before its layout is read, test(c) may stop the search.
  // Point by point, so a page with a clear answer at the first point costs almost nothing.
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
  // One small dry run on a loose element while the page loads, so the browser has read this code before it counts. Nothing touches the page.
  (() => {
    const box = D.createElement('div'), p = D.createElement('p'), b = D.createElement('button'), a = D.createElement('a');
    p.append('We use cookies'); b.append('Reject all'); a.append('Policy'); a.href = '#'; box.append(p, b, a);
    for (let i = 0; i < 4; i++) {
      const c = read(box); c.btns.push({ el: b, kind: 1, text: 'Reject all' }, { el: a, kind: 2, text: 'Policy' }); measure(c); pointers(c);
      climb(p, [], [], new Map()); strips([p]); up(p); inner(box);
      const t = i % 2 ? 'Διαχείριση ’ cookie' : 'cookie'; TALK.test(t + p.textContent); talk(t); // word lists are prepared twice, for plain letters and for all others
    }
  })();
  // The same for the last look at a button, once the word lists are there.
  const rehearse = (plain, judge) => {
    const f = D.createElement('form'), b = D.createElement('button'), i = D.createElement('input'), x = D.createElement('div');
    b.append('Reject all'); b.ariaLabel = 'Reject all'; i.type = 'hidden'; x.append('More'); f.append(i, b, x);
    for (let k = 0; k < 4; k++) { odd({ el: b, text: k % 2 ? 'Reject all' : 'Απόρριψη' }, plain, judge); beside({ btns: [{ el: b }] }, judge, plain); leaves(b); }
  };
  // Runs f while the search has no points to look at, only so that the browser has seen the code.
  const dry = (f) => { POINTS = 0; try { f(); f(); } finally { POINTS = 9; } };
  return { scan, read, dry, rehearse, odd, beside, print, covered, foreign, above, parentOf, floats, up, inner, talk, VIS, TALK };
})();
