// Turns the model's numbers into one safe decision: press the refusal, hide the notice, or nothing. Unsure means nothing.
// There is no way through the settings: opening them, moving switches and saving needs the page to keep its word at every step.
const BKDecide = (() => {
  const REFUSE = 1, ACCEPT = 2;
  const { TALK } = BK, { plain, judge } = BKLabel;
  // low: a label that is a refusal word for word needs only this much from the model
  const T = { box: 0.5, refuse: 0.6, low: 0.1, ...(BKW.t || {}) };

  // A box that offers money or an account as the other way out is a pay or accept wall, and one with a cart or an order is a shop. Both are left alone.
  const WALL = /purchas|\bbuy\b|\bpay\b|\bkaufen|acheter|payer\b|premium|ad.?free|remove ads|(without|ohne|sans|sin|senza|zonder|sem|utan|uten|uden|bez|ilman) (ads|werbung|pub|publicite|publicidad|publicidade|anuncios|pubblicita|reclames?|reklame?r?|reklam|mainoksia)\b|check.?out|shopping|\b(shopping )?cart\b|\bbasket|warenkorb|\bpanier|carrito|carrello|winkelwagen|winkelmand|koszyk|varukorg|\bkurv\b|\border\b|bestell|\bpedido|subscri|abonn|suscri|abbona|assinatura|assine|prenumer|\babo\b|probeabo|werbefrei|\bpur\b|contentpass|\bkup\b|\bkob\b|\bkopa?\b|\bbetal|\bzaplac|\bplace\b|zaplat|elofiz|predplat|\bmaksa|\btilaa|\bpagar?\b|πληρω|συνδρομ/;
  const JOINUP = /connexion|\bacced|\bacceso\b|inicia\w* ses|\b(become|join|sign.?(in|up)|register|log.?in|create (an? )?(free )?account)\b|mitglied|registrier|anmelden|einloggen|konto|inscri|connect(er|ez)|compte|regist|iniciar sesion|cuenta|\bsocio\b(?!s)|iscriv|\baccedi\b|account|inloggen|lid worden|zaloguj|zarejestr|entrar|conta\b|logga in|bli medlem|log ind|logg inn|bliv medlem|kirjaudu|prihlasit|bejelentkez|autentific|συνδεση|εγγραφ/;
  const wall = (c) => { for (const b of c.btns) if (b.w > 0 && (WALL.test(b.t ??= plain(b.text)) || JOINUP.test(b.t))) return true; return false; };

  // Consent is asked for in many places: a doctor, a school trip, a camera, a door for adults. Ours is about cookies and adverts, and says so.
  const COOK = /cookie|spårning|sporing|(additional|optional|zusätzliche|optionale|weitere) (services|dienste)|services (supplémentaires|optionnels|additionnels)|(lagra|lagre|spara) information|kakor|ciastecz|eväste|\bsüti|\bsütik|informasjonskaps|informationskaps|tracking|tracker|traceur|tracciament|rastread|seguimiento|śledz|werbung|werbe|anzeigen|advert|\bads\b|publicit|publicid|pubblicit|reklam|annons|annonce|anunci|annunci|mainon|market|analy[st]|análi|anali[st]|statisti|estadíst|tilasto|partner|partenaire|parceir|vendor|anbieter|διαφημ|διαφήμ|(store|access)[^.]{0,30}information|endgerät|on (a|your) device|dispositivo|apparaat|urządzeni/gi;
  const ADULT = /\b18\s*(\+|years|yrs|jahre|ans\b|años|anni\b|jaar|lat\b|anos|år|vuo|let\b|éves|ani\b|ετ)|(over|above|under|mayor(es)? de|mehr als|über|unter|plus de|moins de|maggior[ie] di|meno di|ouder dan|jonger dan|powyżej|poniżej|maior(es)? de|menor(es)? de|över|yli|alle)\s*18\b|\b(18|21)\s*(\+|years|or (older|over|above))|(at least|over|under|above|mindestens) (18|21)\b(?! (month|day|partner|monat|tage))|(verify|confirm|check) (your|that you are of) (legal )?age|\bage (verification|check|gate|restrict)|alters(prüf|verif|beschränk|nachweis)|vérif\w* (de )?(votre |l.)âge|verifica\w* (de |de la |de tu |la tua |a sua |da )?(edad|età|idade)|leeftijds(check|verif|controle)|ålders(kontroll|gräns|verif)|weryfikacj\w* wieku|volljährig|maggiorenn|pełnoletn|mayor(es)? de edad|maior(es)? de idade|of legal (drinking )?age|legal drinking age|\b(are|if) you (are )?(an adult|old enough)|adults only|only for adults|erwachsene?r?\b|\badultes?\b|\badult[oi]s?\b|volwassen|dorosł|vuxen|\bvoksen|täysikäi|dospěl|felnőtt|ενήλικ|\bmyndig\b|täysi-ikäi/i;
  const CROWD = /\b(18|21)\s+(other |weiteren? |autres |otros |altri |andere )?(partner|partenaire|parceir|socios|vendor|anbieter|fournisseur|proveedor|fornitor|leveranc|leverant|dostawc|drittanb|third|compan)/gi; // "we and over 18 partners"
  const FORM = /medical|medicin|surgery|treatment (described|plan)|patient|health record|\bclinic|medizin|gesundheit|\barzt|ärztlich|(in|zur) (die )?behandlung|médic|médec|\bsoins\b|\bsanté|clínic|cirug|intervención|sanitari|\bcure mediche|medisch|gezondheid|medyczn|leczen|zdrow|pacjent|saúde|sjukvård|\bvård|lääke|terveys|\blæge|\blege(n|ns)?\b|klinik|κλινικ|ιατρ|părint|\blékař|ošetřen|zdravot|\borvos|műtét|\bparent|\bguardian|\beltern|erziehungsberecht|genitor|\btutor|ouder(s|lijk)|rodzic|opiekun|\bpais\b|vårdnadshav|\bförälder|\bforæld|\bforeld|foresatt|huoltaj|vanhem|\brodič|\bszülő|γονέ|γονι|\bminor[ei]?\b|your child|ihr(es)? kind|votre enfant|su hijo|uw kind|dziec|gyermek|barnet\b|camera|cámara|câmera|kamera|\bcaméra|microphone|mikrofon|micrófono|microfon|recording|(being|be|is) recorded|enregistrement|nagryw|terms (of|and)|(updated|new|following) (terms|conditions)|nutzungsbedingung|\bagb\b|conditions générales|condiciones|condizioni|voorwaarden|regulamin|termos de|användarvillkor|käyttöeh|lawsuit|settlement|lawyer|\bsue\b|anwalt|avocat|abogad|avvocat|\bpadres\b/gi;
  // Apart, because nearly every notice of the advert business asks for "audience research".
  const STUDY = /research|forschung|forskning|\bétude|estudio|\bstudio\b|onderzoek|badani|estudo|studie|tutkimuk|kutatás|výzkum|cercetare|έρευν/gi;
  const SHOW = /\bfotos?\b|\bphotos?\b|photograph|\bvideos?\b/i;
  // "If you are under 16, ask your parents" stands in many real cookie notices.
  const YOUNG = /(under|unter|moins de|menos de|menor(es)? de|minder dan|jonger dan|onder de|meno di|poniżej|under|alle|mladší)( the age of)? ?(13|14|15|16)\b|\b(13|14|15|16) (years|jahre|ans|años|anni|jaar|lat|anos|år)/i;
  // "I consent to the operation": a person signs for something that is neither cookies nor data.
  const SIGN = /\bI (hereby |do )?(consent|agree) (to|that)\b|\bich (willige|stimme)\b|\bje (consens|donne mon (accord|consentement)|soussign)|\bdoy mi consentimiento|\b(yo )?autorizo\b|\bacconsento a|\b(do|presto) il (mio )?consenso|\bik (geef|ga akkoord)|\bwyrażam zgodę|\bzgadzam się na\b|\bautorizo\b|\bdou o meu consentimento|\bjag (samtycker|godkänner)|\bjeg (samtykker|giver samtykke|gir samtykke)|\bannan suostumu|\bsouhlasím s\b|\bhozzájárulok|\bsunt de acord\b|\bσυναινώ/i;
  const DATA = /\bdata\b|daten|données|\bdatos|\bdati\b|gegevens|\bdan(e|ych)\b|\bdados|uppgifter|oplysninger|opplysninger|tietoj|údaj|adat|\bdate(le|lor)?\b|δεδομ|service|dienst|technolog|privacy|datenschutz|tool|website|webseite|site\b/i;
  // Named together with cookies these still make it a different question: "accept our terms and cookie policy".
  const HARD = /medical|surgery|\bterms (of|and)|\bagb\b|nutzungsbedingung|conditions (générales|d.utilisation)|(términos|condiciones|termini|condizioni|termos|algemene voorwaarden|regulamin|användarvillkor|käyttöehdo)/i;
  const ASK = /accept|akzept|\bagree|\ballow|zulass|erlaub|zustimm|stimme|willige|einwillig|einverst|autoris|autoriz|acept|accett|acconsent|aceit|akkoord|toestem|akcept|zgod|zgadz|wyraż|souhlas|samty|suostu|hyväks|beleegy|consen[ts]|consien|tillåt|tillat|permit|permet|acord|συγκατ|αποδ/i;
  // The same lists without counting, for the places that only ask whether a word is there.
  const [anyCook, anyForm, anyStudy] = [COOK, FORM, STUDY].map((r) => new RegExp(r.source, 'i'));
  const count = (t, r, max) => { r.lastIndex = 0; let n = 0; while (n < max && r.test(t)) n++; r.lastIndex = 0; return n; };
  // Sentence by sentence: "our clinic uses cookies" is about cookies, "I consent to the treatment. This site uses cookies." is not.
  // Labels are taken out first, or "Accept" would stand beside the link to the terms.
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
  // Rule 6. Everything the notice says is read once more before anything is touched. Whatever asks for more than cookies, names a price, ties the refusal to something, or leaves it open what a no would mean: hands off.
  // Asked besides the cookies, in the words of the page: an operation, a payment, a birthday, a newsletter, an insurance, the terms.
  const SECOND = /ad.?block|werbeblocker|bloqueur de pub|bloqueador de (anuncios|publicidad)|(show|send|allow|enable|receive|get) (you |our )?(\w+ )?(push )?notifications|(push.?)?benachrichtigungen (senden|erhalten|aktiv|erlaub)|recevoir (des|nos) notifications|recibir notificaciones|an(a)?esthe|narkose|\b(consent|agree) to (the |this |your )?(\w+ )?(procedure|treatment|surgery|operation|test|recording|photo)|approve (this|the|your)? ?(payment|sign|log|purchase|order|transfer|request)|(choose|select|enter) (a |your )?(payment|card|delivery|date of birth|birth)|payment method|date of birth|geburtsdatum|date de naissance|fecha de nacimiento|data di nascita|geboortedatum|data urodzenia|data de nascimento|fodelsedatum|fodselsdato|born (before|after|in)|(shipping|travel|delivery) insurance|versicherung abschl|(subscribe|sign up) (to|for) |(receive|get) (our |the |a )?(\w+ )?(newsletter|updates|offers) (by|via|in your)|newsletter (abonn|anmeld)|(review|agree to|accept|accepting|read) (our |the |these |its )*(updated |new )*terms|terms (&|and) conditions|ich akzeptiere die agb|(accepte[rz]?|acceptez) (les|nos) (conditions|cgu|cgv)|(send|receive|get|want) (you |to )?(our |the |some |any )?(\w+ )?(e-?mails?|text messages|sms)\b|(updated|changed|updates? to|changes to) (our|the|its) (privacy|terms|policies|policy)|(unsere|neue) (datenschutzerklarung|nutzungsbedingungen) (wurde|aktualisiert|geandert)|mis a jour (notre|nos) (politique|conditions)|actualizado (nuestra|nuestras) (politica|condiciones)|friend request|(share|allow|enable|use|know|access to) (your )?(current |exact )?location\b|standort (freigeben|teilen|verwenden)|partager votre position|compartir tu ubicacion|(allow|show|send|enable|turn on|get) (\w+ )?notifications|special offers? (by|via)|please (enter|choose|select) your|(confirm|enter) your (e.?mail|age|phone|name|address)|\bcaptcha|not a robot/;
  const DENY = /\breject|\brefus|\bdeclin|\bdeny|\bopt.?out|ablehn|abzulehn|verweiger|rejet|rechaz|rifiut|weiger|afwij|odrzuc|odmow|rejeit|recus|\bavvis|\bafvis|\bavsla|\bneka|hylk|kielt|odmit|elutas|refuz|resping|απορρ|(without|ohne|sans|sin|senza|zonder|bez|sem|utan|uden|uten) (accept|zustimm|einwillig|aceptar|accett|acceptatie|toestemming|zgod|aceit|samtyck|samtykke)/;
  // A price or a payment anywhere in the notice.
  const PRICE = /[€$£]\s?\d|\d\s?(€|\$|£|\b(eur|euros?|usd|dollars?|gbp|pounds?|chf|zl|kr|kc|ft|lei)\b)|\b(eur|usd|gbp|chf|pln|sek|nok|dkk)\s?\d|\bpay\b|\bbezahl|kostenpflicht|\bpayer\b|\bpayant|\bpagar\b|\bbetal(en|a|e)\b|zaplac|subscri|\babonn|suscri|abbona|assinatura|prenumer|\b(for|a) (small )?fee\b|gebuhr|be charged|credit card|free trial/;
  // Tied to the refusal itself, in the same sentence: an account, an order, something that gets lost or loaded.
  const LOSE = /delet|\beras|\bremov|download|herunterlad|losch|supprim|telecharg|elimin|descarg|scaric|verwijder|usun|pobier|\bfee\b|\bcosts?\b|\bkostet|\b(close|leave) (the|this) (web)?(site|page|tab)|\bcancel/;
  // "To refuse you need a membership": a no with a condition, whatever the condition is.
  const MUST = /\bmust\b|\bneeds?( to| an?)?\b|\bmembers?(hip)?\b|\blog.?on\b|\brequire[sd]?\b|\bmuss(t|en)?\b|\bmitglied|\bdevez\b|\bil faut\b|\bmembre|\bdebes?\b|\btienes que\b|\bmiembro|\bdeve\b|\bdevi\b|\bmembro|\bmoet(en)?\b|\blid\b|\bmusisz\b|\bmusi\b|\bczlonk|\bmaste\b|\bmedlem|\bskal du\b|\bdu skal\b/;
  // Not a notice at all: a browser that refuses cookies, a help page, a bakery.
  const BROKEN = /(?<!if )(?<!if your )(?<!when )\bcookies? (are|is|have been|must be|need to be|seem to be) (currently |not )?(disabled|blocked|turned off|switched off|enabled|turned on)|\b(enable|turn on|activate) (your )?(browser )?cookies|(?<!if you )(?<!when you )(clear|delete) your (browser |browsing )?(cookies|cache|history)|cookies sind (deaktiviert|ausgeschaltet|nicht aktiviert)|aktivieren sie (bitte )?cookies|cookies sont desactives|activez? (les |vos )?cookies|cookies estan desactivadas|active las cookies|cookie sono disabilitati|abilita(re)? i cookie/;
  const BAKED = /\bbak(e|ed|ery|ing)\b|recipe|\bdough|chocolate|gebacken|backerei|rezept|recette|receta|ricetta/, WEB = /website|webseite|\bsite\b|browser|\bdata\b|daten|donnees|datos|\bdati\b|track|privacy|analy|partner|advert|\bads\b/;
  // A question has to name the cookies. One that turns the answer around ("Do you want to reject cookies?") is none of ours.
  const COOKIES = /cookie|kakor|evast|ciast|\bsuti|informa(s|t)(j|i)onskaps|privacy|privatliv|privatsph|privacid|tracking|datenschutz|personvern|confidentialit/;
  const TURN = /\b(not|don'?t|never|only|just|without|essential|necessary|required|disabl\w*|stop\w*|remov\w*|delet\w*|block\w*|limit\w*|withdraw\w*|(turn|switch)(ing|ed)? off|deactivat\w*|object|nicht|nur|keine?|ohne|notwendig\w*|deaktiv\w*|ablehn\w*|pas|sans|seulement|uniquement|no|sin|solo|soltanto|senza|non|niet|geen|alleen|zonder|nie|tylko|bez|nao|sem|apenas|inte|endast|utan|bara|ikke|kun|uden|uten|bare|vain|ilman)\b/;
  // Small questions that go with a notice, and "do you agree?" right behind a sentence about cookies.
  const SMALL = /(meer weten|know more|more information|learn more|find out more|mehr (erfahren|wissen)|en savoir plus|saber mas|saperne di piu|gedachten|keuze aanpassen|(change|withdraw|update|manage) (my|your) (mind|consent|preferences|settings|choices?)|varfor gor vi det|why do we do (this|that))\s*\?$/;
  const FINE = /(do you (agree|accept|consent)|is (this|that) ok(ay)?( with you)?|are you ok(ay)? with (this|that)|samtycker du till det|er det (ok(ay)?|i orden)( med dig)?|ar det ok(ej)?( for dig)?|einverstanden|accepteer je|d'accord|estas de acuerdo|sei d'accordo|akkoord|samtykker du)\s*\?$/;
  const ASKED = new RegExp(plain(ASK.source));
  function sound(c, soft) {
    if (c.cut) return '6 too long to read';
    let t = c.all; // everything a person can read, link words and single signs included, only the buttons are taken out
    if (other({ text: t, btns: [] })) return '6 asks for something else';
    // "access information on a device" and "take into account" have nothing to do with an account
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

  // The refusal on this box, or null. A button counts when its whole label is a refusal, and it stands up to the last look.
  // why.odd is set when there was a refusal that did not: then the box is left alone.
  const yes = (c) => c.btns.some((b) => b.p[ACCEPT] > 0.5);
  function best(c, why = {}) {
    const list = [], root = c.root;
    for (const b of c.btns) {
      const k = judge(b.t ??= plain(b.text)), p = b.p[REFUSE]; if (!k) continue;
      // the bare name of the necessary cookies is often only a heading, so there the model has to be sure, and there must be no switches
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

  // A button that sounds like a no, or like a condition, but is not understood word for word: "Consent required to continue", "Reject marketing cookies". Then the box is not hidden either, the choice is the person's.
  const NEED = /\b(required|needed|mandatory|erforderlich|notwendig|necessari[oa]|necessaire|necesari[oa]|obligator\w*|obligatoire|verplicht|vereist|noodzakelijk|wymagan\w*|konieczn\w*|obrigatori[oa]|kravs|nodvandig\w*|nodvendig\w*|pakollinen|nutn[ey]|szukseges|necesar\w*|απαραιτητ\w*)(?!\p{L})/u;
  const murky = (c) => c.btns.some((b) => b.w > 0 && b.h > 0 && !judge(b.t ??= plain(b.text)) && b.text.length < 60 && (b.p[REFUSE] >= 0.5 || DENY.test(b.t) || NEED.test(b.t)));

  // One pass over the page: { kind: 'none' | 'refuse' | 'hide', why, box, btn }.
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
  // One dry run on made-up text while the page is idle, so the browser has compiled everything before it counts.
  (() => {
    const n = [0, 0, 0, 0, 0, 0, 0, 0, 0], b = (text) => ({ text, num: n, w: 1, h: 1, gone: false });
    for (let i = 0; i < 4; i++) {
      const odd = i % 2 ? ' ’λ' : '', c = { text: 'We use cookies and similar tools. You can refuse them or change the settings. Do you agree?' + odd, rest: 'More about it' + odd, all: 'We use cookies and similar tools. You can refuse them or change the settings. Do you agree?' + odd, toggles: [], num: n, fields: 0, btns: [b('Accept'), b('Accept only necessary'), b('Cookie settings')] };
      keep(c); BKNet.score(c); wall(c); best(c); sound(c, true);
      // the browser prepares every word list twice, once for plain letters and once for all others
      const t = plain(i % 2 ? 'όχι λ' : 'No thing'); for (const r of [WALL, JOINUP, ADULT, YOUNG, ASK, HARD, SIGN, DATA, SHOW, SECOND, DENY, PRICE, LOSE, MUST, BROKEN, BAKED, WEB, COOKIES, TURN, SMALL, FINE, NEED]) r.test(t); judge(t); ours({ text: t + ' cookie medical. We accept', btns: [] });
    }
    BK.dry(pass);
    if (BK.rehearse) BK.rehearse(plain, judge);
  })();
  return { pass, best, keep, other, wall, sound, judge, plain, T, REFUSE, ACCEPT };
})();
