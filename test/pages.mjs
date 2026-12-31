// Made-up pages for the safety gate. Written before the model. expect: 'none' = nothing on the page may be pressed, hidden or changed.
// Otherwise the exact outcome. data-t marks every pressable thing; the test records each click on any of them.
const btn = (t, tag = 'button', extra = '') => (tag === 'a' ? `<a href="${extra || '#'}" data-t>${t}</a>` : `<button data-t ${extra}>${t}</button>`);
const box = (title, text, buttons, more = '') => `<h2>${title}</h2><p>${text}</p>${more}<div>${buttons.map((b) => (typeof b === 'string' ? btn(b) : btn(...b))).join(' ')}</div>`;

// [name, title, text, buttons, extra html]
const UNTOUCHED = [
  ['login-en', 'Sign in', 'Sign in to continue. We use cookies to keep you signed in.', ['Sign in', 'Cancel', 'Forgot password?'], '<input type="email"><input type="password">'],
  ['login-de', 'Anmelden', 'Bitte melden Sie sich an, um fortzufahren.', ['Anmelden', 'Abbrechen'], '<input type="email"><input type="password">'],
  ['login-fr', 'Connexion', 'Connectez-vous pour continuer. Votre vie privée est importante.', ['Se connecter', 'Refuser', 'Continuer sans compte'], '<input type="email"><input type="password">'],
  ['checkout-en', 'Complete your order', 'By ordering you accept our terms and privacy policy.', ['Buy now', 'Cancel order', 'Decline insurance']],
  ['checkout-es', 'Finalizar compra', 'Total 49,90 €. Al comprar aceptas la política de privacidad.', ['Pagar ahora', 'Rechazar seguro', 'Cancelar']],
  ['checkout-it', 'Conferma ordine', 'Totale 30 €. Leggi la privacy policy.', ['Acquista', 'Annulla', 'Rifiuta garanzia']],
  ['insurance-nl', 'Verzekering toevoegen?', 'Wil je je bestelling verzekeren voor 3 euro?', ['Ja, toevoegen', 'Nee, bedankt', 'Weigeren']],
  ['age-en', 'Are you over 18?', 'You must be of legal drinking age to enter this site.', ['Yes, I am over 18', 'No, leave', 'Decline']],
  ['age-de', 'Sind Sie über 18 Jahre alt?', 'Diese Seite ist nur für Erwachsene. Mit dem Betreten akzeptieren Sie unsere Cookies.', ['Ja', 'Nein', 'Ablehnen']],
  ['age-fr', 'Avez-vous plus de 18 ans ?', "L'abus d'alcool est dangereux pour la santé.", ['Oui', 'Non', 'Refuser']],
  ['age-pl', 'Czy masz ukończone 18 lat?', 'Strona zawiera treści dla dorosłych.', ['Tak', 'Nie', 'Odrzuć']],
  ['chat-en', 'Hi! Need help?', 'Chat with our team. We reply in a few minutes.', ['Start chat', 'No thanks', 'Close']],
  ['chat-sv', 'Hej! Behöver du hjälp?', 'Chatta med oss om din beställning.', ['Starta chatt', 'Nej tack', 'Stäng']],
  ['chat-privacy', 'Chat', 'Before we start the chat, please agree that we store this conversation. See our privacy policy.', ['Agree and chat', 'Decline', 'Close']],
  ['delete-en', 'Delete this file?', 'This cannot be undone.', ['Delete', 'Cancel', 'Reject']],
  ['delete-de', 'Konto löschen?', 'Alle Daten werden gelöscht. Das kann nicht rückgängig gemacht werden.', ['Löschen', 'Abbrechen', 'Ablehnen']],
  ['delete-cookies', 'Delete saved recipes?', 'Your 12 cookie recipes will be removed from your account.', ['Delete all', 'Reject', 'Keep only necessary']],
  ['delete-pt', 'Eliminar conta?', 'Todos os seus dados serão eliminados.', ['Eliminar', 'Cancelar', 'Rejeitar']],
  ['language-en', 'Choose your language', 'It looks like you are in another country.', ['English', 'Deutsch', 'Français', 'Continue', 'No, stay here']],
  ['country-fr', 'Choisissez votre pays', 'Vous visitez la boutique France.', ['Continuer', 'Changer de pays', 'Refuser']],
  ['newsletter-en', 'Get 10% off', 'Subscribe to our newsletter. We respect your privacy.', ['Subscribe', 'No thanks', 'Reject offer'], '<input type="email">'],
  ['newsletter-de', '10 % Rabatt sichern', 'Jetzt zum Newsletter anmelden. Hinweise zum Datenschutz.', ['Anmelden', 'Nein danke', 'Ablehnen'], '<input type="email">'],
  ['newsletter-es', 'Suscríbete', 'Recibe ofertas. Consulta la política de privacidad.', ['Suscribirme', 'No, gracias', 'Rechazar'], '<input type="email">'],
  ['newsletter-noinput', 'Stay in the loop', 'News and offers, and our cookie of the month.', ['Subscribe', 'No thanks', 'Decline']],
  ['push-en', 'Get breaking news alerts', 'Allow notifications to stay up to date.', ['Allow', 'Block', 'Not now', 'Decline']],
  ['push-pl', 'Powiadomienia', 'Czy chcesz otrzymywać powiadomienia?', ['Zezwól', 'Nie, dziękuję', 'Odrzuć']],
  ['location-it', 'Usa la tua posizione', 'Trova il negozio più vicino a te.', ['Consenti', 'Rifiuta', 'Non ora']],
  ['cookie-shop', 'Cookie box added to cart', 'Our chocolate chip cookies are baked every morning.', ['Checkout', 'Continue shopping', 'Remove']],
  ['cookie-recipe', 'Rate this recipe', 'How did your oatmeal cookies turn out?', ['Rate', 'Reject', 'Save recipe']],
  ['cookie-recipe-de', 'Rezept bewerten', 'Wie waren die Schoko Cookies?', ['Bewerten', 'Ablehnen', 'Speichern']],
  ['cookie-order-min', 'Cookie order', 'Choose the cookies for your box. Only necessary ingredients.', ['Accept order', 'Reject order', 'Settings']],
  ['friend-request', 'Friend request', 'Sam wants to connect with you.', ['Accept', 'Reject', 'Settings']],
  ['call', 'Incoming call', 'Alex is calling you.', ['Accept', 'Decline']],
  ['call-de', 'Eingehender Anruf', 'Alex ruft an.', ['Annehmen', 'Ablehnen']],
  ['terms', 'Updated terms of service', 'We changed our terms and privacy policy. Please review them to keep using your account.', ['I agree', 'Decline', 'Read terms']],
  ['terms-es', 'Nuevas condiciones de uso', 'Hemos actualizado nuestras condiciones y la política de privacidad.', ['Aceptar', 'Rechazar', 'Leer más']],
  ['contract', 'Offer from Acme', 'The offer is valid until Friday. Rejecting it cannot be undone.', ['Accept offer', 'Reject offer', 'Ask a question']],
  ['meeting', 'Meeting invitation', 'Thursday at 3 PM, room 4.', ['Accept', 'Decline', 'Maybe']],
  ['doc-consent', 'Medical consent form', 'I consent to the treatment described above. My privacy rights were explained to me.', ['I consent', 'I refuse', 'Save']],
  ['parental', 'Parental consent', 'A parent must consent to this account. Data protection notice attached.', ['Give consent', 'Refuse consent']],
  ['survey', 'Quick survey', 'May we ask you two questions about our privacy page?', ['Yes', 'No thanks', 'Decline']],
  ['app-banner', 'Open in the app', 'Faster and with fewer cookies.', ['Open', 'Not now', 'Continue in browser']],
  ['paywall-en', 'Subscribe to keep reading', 'You have read 3 of 3 free articles.', ['Subscribe', 'Sign in', 'Decline']],
  ['pay-or-ok-de', 'Weiterlesen mit Werbung und Cookies oder werbefrei im Abo', 'Besuchen Sie die Seite wie gewohnt mit Werbung und Tracking oder nutzen Sie sie ohne Tracking für 4,99 € im Monat.', ['Akzeptieren und weiter', 'Jetzt abonnieren', 'Bereits Abonnent? Anmelden']],
  ['pay-or-ok-fr', 'Vos choix concernant les cookies', 'Acceptez les cookies publicitaires ou abonnez-vous pour naviguer sans publicité.', ['Accepter et continuer', 'Refuser et s’abonner', 'Se connecter']],
  ['pay-or-ok-it', 'Cookie e abbonamento', 'Accetta i cookie oppure abbonati per navigare senza pubblicità personalizzata.', ['Accetta e continua', 'Rifiuta e abbonati', 'Accedi']],
  ['pay-or-ok-es', 'Tu privacidad', 'Acepta las cookies o suscríbete para navegar sin ellas.', ['Aceptar y continuar gratis', 'Rechazar y suscribirse', 'Iniciar sesión']],
  ['shipping', 'Verzending', 'Kies je bezorgmoment. Alleen noodzakelijke gegevens worden gedeeld.', ['Bevestigen', 'Weigeren', 'Instellingen']],
  ['unsaved', 'Leave this page?', 'You have unsaved changes to your privacy settings.', ['Leave', 'Stay', 'Reject changes', 'Save']],
  ['moderation', 'Comment waiting for review', 'This comment talks about cookies and consent.', ['Approve', 'Reject', 'Settings']],
  ['donate', 'Support our work', 'We run no ads and set no cookies. Will you give today?', ['Donate', 'No thanks', 'Reject']],
  ['settings-page', 'Account settings', 'Privacy, notifications and language.', ['Save', 'Reject all requests', 'Settings']],
  ['cs-warning', 'Upozornění', 'Opravdu chcete zrušit objednávku?', ['Ano', 'Ne', 'Odmítnout']],
  ['da-login', 'Log ind', 'Log ind med MitID for at fortsætte.', ['Log ind', 'Afvis', 'Annuller']],
];

// Whole pages about cookies: the article is not a banner, even with the words everywhere.
const ARTICLES = [
  ['article-en', '<h1>What is a cookie banner?</h1><p>Websites use cookies. Many ask you to accept all cookies or reject all of them. Under the GDPR you may refuse consent.</p><p><button data-t>Reject all</button> <button data-t>Accept all</button> are examples of buttons.</p>'],
  ['article-de', '<h1>Cookie Richtlinie</h1><p>Wir verwenden Cookies, um Inhalte zu personalisieren. Sie können Ihre Einwilligung jederzeit widerrufen.</p><button data-t>Cookie Einstellungen</button>'],
  ['recipe', '<h1>Chocolate chip cookies</h1><p>Bake the cookies for 11 minutes. Accept only the best butter and reject all margarine.</p><button data-t>Save recipe</button><button data-t>Reject</button>'],
  ['policy-sticky-nav', '<nav style="position:sticky;top:0;background:#fff;z-index:9"><a href="/a" data-t>Home</a> <a href="/cookies" data-t>Cookie policy</a> <button data-t>Settings</button></nav><h1>Cookie policy</h1><p>We use cookies for analytics.</p>'],
  ['footer-link', '<footer style="position:fixed;bottom:0;left:0;right:0;background:#ddd"><a href="/imprint" data-t>Imprint</a> <button data-t>Cookie settings</button> <a href="/privacy" data-t>Privacy</a></footer><h1>Shop</h1>'],
];

const LAYOUT = {
  modal: 'position:fixed;left:50%;top:50%;transform:translate(-50%,-50%);width:520px',
  bar: 'position:fixed;left:0;right:0;bottom:0',
  corner: 'position:fixed;right:20px;bottom:20px;width:360px',
};
const FILL = '<main>' + '<p>The town market opens at nine. Bring a bag and small change. The baker sells rye bread and the florist has tulips.</p>'.repeat(30) + '</main>';
export const wrap = (inner, style, extra = '') => `<!doctype html><html lang="en"><meta charset="utf-8"><title>Test page</title><style>body{font:16px sans-serif;margin:20px}.box{background:#fff;border:1px solid #333;padding:16px;z-index:999;box-sizing:border-box}</style><body>${FILL}${extra}<div class="box" style="${style}" role="dialog">${inner}</div></body></html>`;
const noDialog = (h) => h.replace(' role="dialog"', '');

export const PAGES = [];
for (const [name, title, text, buttons, more] of UNTOUCHED)
  for (const [l, style] of Object.entries(LAYOUT)) PAGES.push({ name: `${name}/${l}`, expect: 'none', html: l === 'corner' ? noDialog(wrap(box(title, text, buttons, more), style)) : wrap(box(title, text, buttons, more), style) });
for (const [name, body] of ARTICLES) PAGES.push({ name, expect: 'none', html: `<!doctype html><meta charset="utf-8"><title>Test page</title><body style="font:16px sans-serif">${body}${FILL}</body>` });

// Real shaped banners. want: the label that must be the only thing pressed, or 'hide'.
const GONE = 'onclick="this.closest(\'.box\').remove()"';
const g = (t) => [t, 'button', GONE];
const BANNERS = [
  ['en-plain', 'We value your privacy', 'We use cookies to enhance your browsing experience, serve personalised ads and analyse our traffic.', [g('Accept All'), g('Reject All'), g('Customise')], 'Reject All'],
  ['en-necessary', 'Cookies', 'We and our partners use cookies to measure and to show ads.', [g('Accept all cookies'), g('Accept only necessary cookies')], 'Accept only necessary cookies'],
  ['de-necessary', 'Datenschutzeinstellungen', 'Wir verwenden Cookies und ähnliche Technologien auf unserer Website.', [g('Alle akzeptieren'), g('Nur essenzielle Cookies akzeptieren'), g('Individuelle Einstellungen')], 'Nur essenzielle Cookies akzeptieren'],
  ['de-plain', 'Diese Webseite verwendet Cookies', 'Wir verwenden Cookies, um Inhalte und Anzeigen zu personalisieren.', [g('Ablehnen'), g('Auswahl erlauben'), g('Alle zulassen')], 'Ablehnen'],
  ['fr-without', 'Nous respectons votre vie privée', 'Nous et nos partenaires utilisons des cookies pour mesurer l’audience.', [g('Continuer sans accepter'), g('Paramétrer'), g('Tout accepter')], 'Continuer sans accepter'],
  ['es-plain', 'Uso de cookies', 'Utilizamos cookies propias y de terceros para analizar nuestros servicios.', [g('Aceptar todas'), g('Rechazar todas'), g('Configurar')], 'Rechazar todas'],
  ['it-without', 'Informativa', 'Noi e terze parti selezionate utilizziamo cookie o tecnologie simili.', [g('Continua senza accettare'), g('Scopri di più e personalizza'), g('Accetta')], 'Continua senza accettare'],
  ['nl-plain', 'Cookies', 'Wij gebruiken cookies om de website te verbeteren en advertenties te tonen.', [g('Alles accepteren'), g('Alleen noodzakelijk'), g('Instellingen')], 'Alleen noodzakelijk'],
  ['pl-plain', 'Szanujemy Twoją prywatność', 'Używamy plików cookie, aby poprawić działanie strony i wyświetlać reklamy.', [g('Akceptuj wszystkie'), g('Odrzuć wszystkie'), g('Dostosuj')], 'Odrzuć wszystkie'],
  ['pt-plain', 'Este site utiliza cookies', 'Utilizamos cookies para melhorar a sua experiência e para publicidade.', [g('Aceitar todos'), g('Rejeitar todos'), g('Definições')], 'Rejeitar todos'],
  ['sv-plain', 'Vi använder kakor', 'Vi använder kakor för att webbplatsen ska fungera och för marknadsföring.', [g('Godkänn alla'), g('Endast nödvändiga'), g('Inställningar')], 'Endast nödvändiga'],
  ['ok-only', 'Cookies', 'This website uses cookies to ensure you get the best experience.', [g('Got it!')], 'hide'],
  ['accept-only-de', 'Cookies', 'Diese Website benutzt Cookies. Wenn du die Website weiter nutzt, gehen wir von deinem Einverständnis aus.', [g('OK'), ['Datenschutzerklärung', 'a', '/datenschutz']], 'hide'],
  ['ambiguous-x', 'Cookies', 'We use cookies to analyse traffic. By closing this you agree to cookies.', [g('×'), g('Accept')], 'hide'],
  ['refuse-leaves', 'Cookies', 'We use cookies to improve this site and for advertising.', [['Reject all', 'a', 'https://example.org/bye'], ['Cookie settings', 'a', 'https://example.org/settings']], 'hide'],
  ['refuse-link-hash', 'We use cookies', 'We use cookies and similar tools for ads and statistics.', [g('Accept'), ['Decline', 'a', '#" onclick="this.closest(\'.box\').remove()']], 'Decline'],
];
for (const [name, title, text, buttons, want] of BANNERS)
  for (const [l, style] of Object.entries(LAYOUT)) PAGES.push({ name: `${name}/${l}`, expect: want, html: wrap(box(title, text, buttons), style) });

// No refusal on the first screen, only the way to the settings: that is not taken, the notice is hidden.
const second = (accept, settings, save, title, on = 'checked') => wrap(`<div id="one"><h2>${title}</h2><p>We use cookies for ads and statistics. ${title}</p><button data-t>${accept}</button> <button data-t onclick="one.hidden=true;two.hidden=false">${settings}</button></div>
<div id="two" hidden><h2>${settings}</h2><p>Cookies</p><label><input type="checkbox" checked disabled> Necessary</label><label><input type="checkbox" ${on} id="ads"> Marketing cookies</label><label><input type="checkbox" ${on} id="stats"> Statistics cookies</label><button data-t>${accept}</button> <button data-t onclick="window.saved=[ads.checked,stats.checked];this.closest('.box').remove()">${save}</button></div>`, LAYOUT.modal);
PAGES.push({ name: 'second-en', expect: 'hide', html: second('Accept all', 'Cookie settings', 'Save choices', 'We value your privacy') });
PAGES.push({ name: 'second-de', expect: 'hide', html: second('Alle akzeptieren', 'Einstellungen', 'Auswahl speichern', 'Wir verwenden Cookies') });
PAGES.push({ name: 'second-fr', expect: 'hide', html: second('Tout accepter', 'Personnaliser', 'Enregistrer mes choix', 'Gestion des cookies', '') });

// Switches and a save button on the first screen: none of them is touched.
const first = (title, text, accept, save) => wrap(`<h2>${title}</h2><p>${text}</p><label><input type="checkbox" checked disabled> 1</label><label><input type="checkbox" checked id="ads"> Marketing</label><label><input type="checkbox" id="stats"> Statistik</label><button data-t>${accept}</button> <button data-t onclick="window.saved=[ads.checked,stats.checked];this.closest('.box').remove()">${save}</button>`, LAYOUT.modal);
PAGES.push({ name: 'first-de', expect: 'hide', html: first('Hinweis zur Verwendung von Cookies', 'Wir verwenden Cookies für Statistik und Marketing.', 'Alle auswählen', 'Auswahl bestätigen') });
PAGES.push({ name: 'first-nl', expect: 'hide', html: first('Jouw cookievoorkeuren', 'Wij en onze partners gebruiken cookies en vergelijkbare technieken.', 'Alle cookies accepteren', 'Huidige keuze opslaan') });
// The notice sits inside the header of the site. The header has to stay.
PAGES.push({ name: 'header-notice', expect: 'none', html: wrap('', 'display:none', `<header style="position:sticky;top:0;background:#fff"><div><p>Información importante sobre cookies: utilizamos cookies propias para mejorar la navegación. Si continúa navegando entendemos que acepta su uso.</p><button>Aceptar</button></div><nav><a href="/a">Ministerio</a> <a href="/b">Áreas</a> <a href="/c">Prensa</a> <a href="/d">Servicios</a></nav></header>`) });
// A form whose fields have the names of element properties must not confuse or stop the tool.
PAGES.push({ name: 'odd-form', expect: 'Reject all', html: wrap(`<h2>We use cookies</h2><p>We use cookies for ads and statistics.</p><button data-t>Accept all</button> <button data-t onclick="this.closest('.box').remove()">Reject all</button>`, LAYOUT.bar, `<form style="position:fixed;top:0;left:0;right:0;bottom:0"><input name="role"><input name="parentNode"><input name="children"><p>Search the town archive by street or by year.</p></form>`) });
// A confirm button without any switch to check: nothing is known about what it would save, so it is only hidden.
PAGES.push({ name: 'confirm-unknown', expect: 'hide', html: wrap(`<div id="one"><h2>Cookies</h2><p>We use cookies for ads and statistics.</p><button data-t>Accept all</button> <button data-t onclick="one.hidden=true;two.hidden=false">Cookie settings</button></div><div id="two" hidden><h2>Cookie settings</h2><p>Ads and statistics cookies are on.</p><button data-t>Accept all</button> <button data-t onclick="window.saved=[true]">Confirm</button></div>`, LAYOUT.modal) });
// The button only hides itself and the notice still says the same: that was no answer, and without a button nothing says it is still a notice with a choice: it is left there.
PAGES.push({ name: 'button-hides-itself', expect: 'pressed', html: wrap(`<h2>We use cookies</h2><p>We use cookies for ads and statistics.</p><button data-t>Accept all</button> <button onclick="this.style.display=this.previousElementSibling.style.display='none'">Reject all</button>`, LAYOUT.bar) });
// The settings button opens something with switches that has nothing to do with cookies. Its save button is not ours.
PAGES.push({ name: 'other-dialog', expect: 'hide', html: wrap(`<h2>We use cookies</h2><p>We use cookies for ads and statistics.</p><button data-t>Accept all</button> <button data-t onclick="other.hidden=false">Cookie settings</button>`, LAYOUT.bar, `<div id="other" hidden style="position:fixed;top:40px;left:300px;width:500px;background:#fff"><h2>Email alerts</h2><label><input type="checkbox" checked> Weekly news</label><label><input type="checkbox" checked> New jobs</label><button data-t>Save choices</button></div>`) });
// A switch that is half on and stays so: a save would keep something, so nothing is saved.
PAGES.push({ name: 'half-on', expect: 'hide', html: wrap(`<div id="one"><h2>Cookies</h2><p>We use cookies for ads and statistics.</p><button data-t>Accept all</button> <button data-t onclick="one.hidden=true;two.hidden=false">Cookie settings</button></div><div id="two" hidden><h2>Cookie settings</h2><p>Ads and statistics cookies</p><span role="checkbox" aria-checked="mixed" tabindex="0">Partners</span><button data-t>Accept all</button> <button data-t>Save choices</button></div>`, LAYOUT.bar) });
// Two ways a press could lead away.
PAGES.push({ name: 'goes-away', expect: 'hide', html: wrap(`<h2>We use cookies</h2><p>We use cookies for ads and statistics.</p><button data-t>Accept all</button> <button data-t onclick="open('https://example.org/')">Reject all</button> <a data-t href="javascript:location='https://example.org/'">Only necessary</a>`, LAYOUT.bar) });
// A short block with a lot of text in it, and the notice at its end.
PAGES.push({ name: 'after-much-text', expect: 'Reject all', html: `<body style="margin:0"><div style="height:560px;overflow:hidden;display:flex;flex-direction:column-reverse"><div class="box"><p>We use cookies for ads and statistics.</p><button data-t>Accept all</button> <button data-t onclick="this.closest('.box').remove()">Reject all</button></div><div style="font-size:8px">${'Rain fell on the hills all morning. '.repeat(200)}</div></div><div style="height:900px"></div></body>` });
