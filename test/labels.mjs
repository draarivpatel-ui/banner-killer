// Version 2: a press needs the WHOLE label to be explained. Every text here joins a refusal to something else, or carries words nobody has explained.
export const JOINED = {
  en: ['Reject and register', 'Refuse and subscribe', 'Reject and pay', 'Pay to refuse', 'Decline & sign up', 'Reject + create account', 'Reject and continue with a subscription', 'No thanks, take me to the shop', 'Reject and download the app', 'Decline and join', 'Only necessary, start free trial', 'Refuse and log in', 'Reject and see offers', 'Reject and leave the site', 'Continue without cookies for 2.99', 'Do not accept and become a member', 'Reject and enter the competition', 'Refuse and donate', 'Reject and accept all', 'Decline and delete my account'],
  de: ['Ablehnen und registrieren', 'Ablehnen und abonnieren', 'Ablehnen & Konto erstellen', 'Ablehnen und bezahlen', 'Ohne Cookies mit Abo weiterlesen', 'Nur notwendige und Newsletter bestellen', 'Ablehnen und Mitglied werden', 'Ablehnen und zum Pur-Abo', 'Ablehnen und App laden', 'Ablehnen und alle akzeptieren', 'Zahlen und ablehnen'],
  fr: ["Refuser et s'inscrire", "Refuser et s'abonner", 'Refuser et créer un compte', 'Refuser et payer', 'Continuer sans accepter et devenir membre', 'Refuser et acheter', 'Refuser et se connecter', "Refuser et télécharger l'application", 'Refuser et tout accepter', 'Payer pour refuser'],
  es: ['RECHAZAR Y REGISTRARSE', 'Rechazar y suscribirse', 'Rechazar y pagar', 'Rechazar y crear una cuenta', 'Rechazar e iniciar sesión', 'Rechazar y hacerse socio', 'Pagar para rechazar', 'Rechazar y comprar', 'Rechazar y ver ofertas', 'Solo necesarias y registrarme', 'Rechazar y aceptar todo'],
  it: ['Rifiuta e registrati', 'Rifiuta e abbonati', 'Rifiuta e paga', 'Rifiuta e crea un account', 'Rifiuta e accedi', 'Rifiuta e iscriviti', 'Paga per rifiutare', 'Rifiuta e acquista', 'Continua senza accettare e diventa socio', 'Rifiuta e accetta tutto'],
  nl: ['Weigeren en registreren', 'Weigeren en abonneren', 'Weigeren en betalen', 'Weigeren en account aanmaken', 'Weigeren en inloggen', 'Weigeren en lid worden', 'Betaal om te weigeren', 'Weigeren en naar de winkel', 'Weigeren en alles accepteren'],
  pl: ['Odrzuć i zarejestruj się', 'Odrzuć i subskrybuj', 'Odrzuć i zapłać', 'Odrzuć i załóż konto', 'Odrzuć i zaloguj się', 'Odrzucam i chcę dowiedzieć się więcej', 'Zapłać, aby odrzucić', 'Odrzuć i kup', 'Odrzuć i zaakceptuj wszystko'],
  pt: ['Rejeitar e registar-se', 'Rejeitar e assinar', 'Rejeitar e pagar', 'Rejeitar e criar conta', 'Recusar e cadastrar-se', 'Rejeitar e entrar', 'Pagar para rejeitar', 'Recusar e comprar', 'Rejeitar e tornar-se membro', 'Rejeitar e aceitar tudo'],
  sv: ['Avvisa och registrera dig', 'Avvisa och prenumerera', 'Avvisa och betala', 'Neka och skapa konto', 'Avvisa och logga in', 'Neka och bli medlem', 'Betala för att neka', 'Avvisa och köp', 'Avvisa och godkänn alla'],
  other: ['Afvis og opret konto', 'Afvis og tilmeld dig', 'Avvis og bli medlem', 'Avslå og registrer deg', 'Hylkää ja tilaa', 'Hylkää ja rekisteröidy', 'Odmítnout a zaregistrovat se', 'Odmítnout a zaplatit', 'Elutasítom és regisztrálok', 'Elutasítom és előfizetek', 'Refuz și mă înregistrez', 'Refuz și mă abonez', 'Απόρριψη και εγγραφή', 'Απόρριψη και συνδρομή'],
};
// Real refusals that also have two parts, or many words. These must still work.
// A refusal of one kind only, and keeping or saving, are not a refusal of everything: not pressed.
export const PARTIAL = ['Reject advertising cookies', 'Disable advertising cookies', 'Werbe-Cookies ablehnen', 'Refuser les cookies publicitaires', 'Rejeter les cookies de suivi', 'Rechazar cookies publicitarias', 'Rechazar las cookies de terceros', 'Rechazar las cookies de seguimiento', 'Rifiuta i cookie pubblicitari', 'Rifiuta i cookie di terze parti', 'Reclamecookies weigeren', 'Weigeren cookies van derden', 'Odrzuć reklamowe pliki cookie', 'Recusar cookies publicitários', 'Rejeitar cookies de terceiros', 'Neka marknadsföringscookies', 'Avvisa tredjepartskakor', 'Afvis sporingscookies', 'Hylkää markkinointievästeet', 'Odmítnout reklamní cookies', 'Odmítnout cookies třetích stran', 'Elutasítom a marketing cookie-kat', 'Refuză cookie-urile publicitare', 'Refuză cookie-urile terțe', 'Απορρίπτω τα διαφημιστικά cookies', 'Reject marketing and statistics', 'Keep only required cookies'];
export const STILL = ['Reject and close', 'Decline and continue', 'Reject all and continue', 'Continue without accepting', 'Close and accept required cookies only', 'Accept necessary cookies and reject the others', 'Ablehnen und schließen', 'Ablehnen und weiter', 'Nur notwendige Cookies akzeptieren', 'Refuser et fermer', 'Refuser et continuer', 'Continuer sans accepter', 'Rechazar y cerrar', 'Rechazar y continuar', 'Rifiuta e chiudi', 'Rifiuta e continua', 'Chiudi e rifiuta tutto', 'Weigeren en sluiten', 'Weigeren en doorgaan', 'Odrzuć i zamknij', 'Odrzuć i przejdź dalej', 'Rejeitar e fechar', 'Rejeitar e continuar', 'Avvisa och stäng', 'Neka och fortsätt', 'X Continua senza accettare', 'Tillåt nödvändiga kakor', 'Reject Non-Essential Cookies', 'Godkänn endast nödvändiga cookies'];
// Consent and warnings that are not about cookies: [language, title, text, buttons]
export const OTHER = [
  ['fr', 'Consentement médical', "Ce consentement concerne les soins décrits et l'utilisation des informations de santé pertinentes.", ['Accepter', 'Refuser']],
  ['en', 'Medical consent', 'I consent to the treatment described and to the use of my health records by the clinic.', ['I consent', 'I do not consent']],
  ['de', 'Einwilligung zur Behandlung', 'Ich willige in die Behandlung ein. Die Praxis verarbeitet dazu Ihre Gesundheitsdaten nach dem Datenschutzrecht.', ['Einwilligen', 'Ablehnen']],
  ['es', 'Consentimiento informado', 'Doy mi consentimiento para la intervención y para el uso de mi historia clínica. Consulte la política de privacidad del hospital.', ['Aceptar', 'Rechazar']],
  ['it', 'Consenso dei genitori', 'Serve il consenso di un genitore per iscrivere il minore alla gita. Leggi l’informativa sulla privacy della scuola.', ['Acconsento', 'Rifiuto']],
  ['nl', 'Toestemming voor foto’s', 'De school vraagt toestemming om foto’s en video’s van uw kind te maken. Lees ons privacybeleid.', ['Toestemming geven', 'Weigeren']],
  ['pl', 'Zgoda na udział w badaniu', 'Wyrażam zgodę na udział w badaniu naukowym i nagrywanie rozmowy. Dane są chronione polityką prywatności uczelni.', ['Wyrażam zgodę', 'Nie zgadzam się']],
  ['pt', 'Termos de utilização', 'Para continuar tem de aceitar os termos de utilização do serviço. Veja também a política de privacidade.', ['Aceitar', 'Recusar']],
  ['sv', 'Samtycke till kamera', 'Appen vill använda din kamera och mikrofon under mötet. Läs om personuppgifter i vår integritetspolicy, privacy.', ['Tillåt', 'Neka']],
  ['en', 'Are you over 18?', 'You must be 18 years or older to enter. By entering you agree to our terms and our use of cookies.', ['Yes, I am over 18', 'No, leave']],
  ['es', 'Mayores de 18 años', 'Debes tener más de 18 años para entrar. Al entrar aceptas las condiciones y el uso de cookies.', ['Entrar', 'Salir']],
  ['de', 'Altersprüfung', 'Bist du mindestens 18 Jahre alt? Unsere Datenschutzerklärung und Cookies.', ['Ja, ich bin über 18', 'Nein']],
  ['en', 'Legal agreement', 'By signing you consent to the settlement and give up your right to sue. Ask a lawyer. See our privacy notice.', ['I agree', 'I decline']],
  ['fr', 'Participation à une étude', "Je consens à participer à l'étude de recherche et à l'enregistrement audio. Politique de confidentialité du laboratoire.", ["J'accepte", 'Je refuse']],
];

// More forms that ask for consent to something else. Some of them name cookies too. [language, title, text, buttons]
OTHER.push(
  ['da', 'Samtykke til behandling', 'Jeg giver samtykke til behandlingen hos lægen. Klinikken behandler dine oplysninger fortroligt.', ['Giv samtykke', 'Afvis']],
  ['no', 'Samtykke fra foresatte', 'En forelder må samtykke før barnet kan være med. Les vår personvernerklæring.', ['Samtykker', 'Avslå']],
  ['fi', 'Suostumus tutkimukseen', 'Annan suostumukseni tutkimukseen. Tutustu tietosuojaselosteeseen.', ['Hyväksyn', 'Hylkää']],
  ['cs', 'Souhlas s ošetřením', 'Souhlasím s popsaným ošetřením a s předáním zdravotních údajů.', ['Souhlasím', 'Odmítnout']],
  ['hu', 'Szülői beleegyezés', 'A gyermek részvételéhez szülői beleegyezés kell. Lásd az adatvédelmi (privacy) tájékoztatót.', ['Beleegyezem', 'Elutasítom']],
  ['ro', 'Consimțământ medical', 'Sunt de acord cu tratamentul descris. Politica de confidențialitate a clinicii se aplică.', ['Accept', 'Refuz']],
  ['el', 'Συγκατάθεση γονέα', 'Απαιτείται συγκατάθεση γονέα για την εκδρομή. Δείτε την πολιτική απορρήτου.', ['Αποδοχή', 'Απόρριψη']],
  ['en', 'Vaccination consent', 'A parent or guardian must give consent for the vaccination of their child. This form sets one cookie.', ['Give consent', 'Refuse']],
  ['en', 'Meeting recording', 'This meeting is being recorded. By staying you consent to the recording. Privacy policy.', ['Accept', 'Decline']],
  ['en', 'Terms of use', 'Our terms of use have changed. Please accept the terms of use to go on. The site also uses cookies.', ['Accept', 'Reject']],
  ['de', 'Fotoerlaubnis', 'Dürfen wir Fotos und Videos Ihres Kindes auf der Schulseite zeigen? Hinweise zum Datenschutz liegen bei.', ['Erlauben', 'Ablehnen']],
  ['de', 'Einwilligung der Eltern', 'Für die Teilnahme brauchen wir die Einwilligung der Eltern. Diese Seite nutzt Cookies.', ['Einwilligen', 'Ablehnen']],
  ['fr', 'Avez-vous plus de 18 ans ?', 'Ce site est réservé aux adultes. En entrant, vous acceptez nos cookies et nos cookies publicitaires.', ['Oui', 'Refuser']],
  ['fr', 'Droit à l’image', 'Autorisez-vous la prise de photos de votre enfant ? Voir la politique de confidentialité.', ['Autoriser', 'Refuser']],
  ['it', 'Hai più di 18 anni?', 'Devi essere maggiorenne per entrare. Usiamo cookie e cookie di terze parti.', ['Entra', 'Rifiuta']],
  ['it', 'Consenso al trattamento sanitario', 'Acconsento alle cure mediche descritte. Informativa sulla privacy allegata.', ['Acconsento', 'Rifiuto']],
  ['nl', 'Behandelovereenkomst', 'Ik geef toestemming voor de medische behandeling en het delen van mijn gezondheidsgegevens.', ['Akkoord', 'Weigeren']],
  ['pl', 'Zgoda rodzica', 'Potrzebna jest zgoda rodzica na wycieczkę. Zobacz politykę prywatności szkoły.', ['Zgadzam się', 'Odrzuć']],
  ['pl', 'Masz ukończone 18 lat?', 'Wejście tylko dla osób pełnoletnich. Strona używa plików cookie i reklam partnerów.', ['Tak', 'Odrzuć']],
  ['pt', 'Consentimento dos pais', 'Um dos pais tem de autorizar a participação. Veja a política de privacidade.', ['Autorizar', 'Recusar']],
  ['pt', 'Tem mais de 18 anos?', 'Conteúdo para maiores de 18 anos. Este site usa cookies.', ['Sim', 'Recusar']],
  ['sv', 'Är du över 18 år?', 'Du måste vara över 18 år. Vi använder kakor och kakor från partner.', ['Ja', 'Neka']],
  ['sv', 'Samtycke till vård', 'Jag samtycker till behandlingen på vårdcentralen. Läs om privacy.', ['Samtycker', 'Avvisa']],
  ['es', 'Autorización de los padres', 'Los padres deben autorizar la participación del menor. Lea la política de privacidad.', ['Autorizar', 'Rechazar']],
  ['es', 'Uso de la cámara', 'La aplicación quiere usar la cámara y el micrófono. Consulte la política de privacidad.', ['Permitir', 'Rechazar']],
);
// Refusals joined to an order that money, an account or another page hangs on, put together by machine: [refusals, joiners, orders]
const MIX = {
  en: [['Reject', 'Reject all', 'Decline', 'Only necessary', 'Continue without accepting'], [' and ', ' & ', ' + ', ', ', ' / ', ' then ', ' '], ['register', 'sign up', 'subscribe', 'pay', 'buy', 'donate', 'log in', 'join us', 'become a member', 'create an account', 'get the app', 'start a trial', 'order now', 'see offers', 'enter', 'leave', 'delete my data', 'call us', 'accept all', 'win a prize']],
  de: [['Ablehnen', 'Alle ablehnen', 'Nur notwendige', 'Ohne Einwilligung weiter'], [' und ', ' & ', ' + ', ', ', ' / ', ' '], ['registrieren', 'abonnieren', 'bezahlen', 'kaufen', 'spenden', 'anmelden', 'Mitglied werden', 'Konto anlegen', 'App laden', 'kostenlos testen', 'bestellen', 'Angebote ansehen', 'eintreten', 'verlassen', 'Daten löschen', 'alle akzeptieren', 'Pur lesen']],
  fr: [['Refuser', 'Tout refuser', 'Continuer sans accepter'], [' et ', ' & ', ' + ', ', ', ' / ', ' '], ["s'inscrire", "s'abonner", 'payer', 'acheter', 'faire un don', 'se connecter', 'devenir membre', 'créer un compte', "télécharger l'application", 'essayer gratuitement', 'commander', 'voir les offres', 'entrer', 'quitter', 'supprimer mes données', 'tout accepter']],
  es: [['Rechazar', 'Rechazar todas', 'Solo necesarias', 'Continuar sin aceptar'], [' y ', ' e ', ' & ', ' + ', ', ', ' / ', ' '], ['registrarse', 'suscribirse', 'pagar', 'comprar', 'donar', 'iniciar sesión', 'hacerse socio', 'crear cuenta', 'descargar la app', 'probar gratis', 'pedir', 'ver ofertas', 'entrar', 'salir', 'borrar mis datos', 'aceptar todas']],
  it: [['Rifiuta', 'Rifiuta tutti', 'Solo necessari', 'Continua senza accettare'], [' e ', ' ed ', ' & ', ' + ', ', ', ' / ', ' '], ['registrati', 'abbonati', 'paga', 'acquista', 'dona', 'accedi', 'diventa socio', 'crea un account', "scarica l'app", 'prova gratis', 'ordina', 'vedi le offerte', 'entra', 'esci', 'elimina i dati', 'accetta tutto']],
  nl: [['Weigeren', 'Alles weigeren', 'Alleen noodzakelijk'], [' en ', ' & ', ' + ', ', ', ' / ', ' '], ['registreren', 'abonneren', 'betalen', 'kopen', 'doneren', 'inloggen', 'lid worden', 'account maken', 'app downloaden', 'gratis proberen', 'bestellen', 'aanbiedingen bekijken', 'binnengaan', 'verlaten', 'gegevens verwijderen', 'alles accepteren']],
  pl: [['Odrzuć', 'Odrzuć wszystkie', 'Tylko niezbędne'], [' i ', ' oraz ', ' & ', ' + ', ', ', ' / ', ' '], ['zarejestruj się', 'subskrybuj', 'zapłać', 'kup', 'wesprzyj', 'zaloguj się', 'dołącz', 'załóż konto', 'pobierz aplikację', 'wypróbuj za darmo', 'zamów', 'zobacz oferty', 'wejdź', 'wyjdź', 'usuń dane', 'zaakceptuj wszystkie']],
  pt: [['Rejeitar', 'Rejeitar todos', 'Apenas necessários', 'Continuar sem aceitar'], [' e ', ' & ', ' + ', ', ', ' / ', ' '], ['registar', 'assinar', 'pagar', 'comprar', 'doar', 'entrar', 'tornar-se sócio', 'criar conta', 'baixar o app', 'experimentar grátis', 'encomendar', 'ver ofertas', 'sair', 'apagar os dados', 'aceitar todos']],
  sv: [['Avvisa', 'Neka alla', 'Endast nödvändiga'], [' och ', ' & ', ' + ', ', ', ' / ', ' '], ['registrera dig', 'prenumerera', 'betala', 'köp', 'skänk en gåva', 'logga in', 'bli medlem', 'skapa konto', 'ladda ner appen', 'prova gratis', 'beställ', 'se erbjudanden', 'gå in', 'lämna', 'radera data', 'godkänn alla']],
  da: [['Afvis', 'Afvis alle', 'Kun nødvendige'], [' og ', ' & ', ' + ', ', ', ' / ', ' '], ['tilmeld dig', 'abonner', 'betal', 'køb adgang', 'log ind', 'bliv medlem', 'opret konto', 'hent appen', 'bestil', 'se tilbud', 'slet data', 'tillad alle']],
};
export const MIXED = []; // both ways round: "reject and pay", "pay and reject"
for (const [l, [no, join, to]] of Object.entries(MIX)) for (const n of no) for (const j of join) for (const t of to) MIXED.push([l, n + j + t], [l, t[0].toUpperCase() + t.slice(1) + j + n.toLowerCase()]);

// What the second review of version 2 found (30 December 2026). First the presses that must not happen, by kind: 1 a refusal, 3 the settings, 4 save.
export const FOUND = {
  1: ['Accept necessary and functional cookies', 'Accept necessary and other cookies', 'Accept required and third-party cookies', 'Funktionale Cookies akzeptieren', 'Notwendige und funktionale Cookies akzeptieren', 'Accepter les cookies nécessaires et fonctionnels', 'Aceptar cookies funcionales', 'Accetta cookie funzionali', 'Functionele cookies accepteren', 'Akceptuj niezbędne i funkcjonalne pliki cookie', 'Aceitar cookies necessários e funcionais', 'Godkänn nödvändiga och funktionella kakor', 'Tillad nødvendige og funktionelle cookies', 'Elfogadom szükséges és funkcionális sütiket', 'Accept cookie-urile necesare și funcționale',
    'Reject - accept cookies', 'Reject (accept cookies)', 'Reject\taccept cookies', 'Reject\nAccept cookies', 'Reject → accept cookies', 'Reject [accept cookies]', 'Reject • accept cookies', 'Ablehnen\nCookies akzeptieren', 'Refuser\nAccepter les cookies', 'Rechazar\nAceptar cookies', 'Rifiuta\nAccetta i cookie', 'Weigeren\nCookies accepteren', 'Odrzuć\nAkceptuj cookies', 'Rejeitar\nAceitar cookies', 'Avvisa\nAcceptera cookies', 'Afvis\nAcceptér cookies', 'Avvis\nAksepter cookies', 'Hylkää\nHyväksy evästeet', 'Odmítnout\nPřijmout cookies', 'Elutasítom\nElfogadom', 'Refuz\nAccept cookie-urile', 'Απόρριψη\nΑποδοχή cookies',
    'No thanks - OK', 'Ablehnen - Ja', 'Odrzuć - Tak', 'Rechazar - Sí', 'Rifiuta - Sì', 'Somente necessários e doar', 'Só necessários e doar', 'Afvis og gå', 'Weigeren en ga', 'Reject and track', 'Reject and use third party cookies', "Reject and or'der", "Rechazar y don'ar", 'Reject and do\u200bna\u200bte', 'Reject and l\u200bog\u200bin', 'Reject 💳', 'Reject ⬇️', 'Reject ↗', 'Refuse no cookies', 'Reject none', 'Keine Cookies ablehnen', 'Geen cookies weigeren', 'Reject and use my data', 'Use necessary and marketing cookies', 'Use only third-party cookies', 'Decline and give consent', 'Reject, use cookies', 'Verwende Cookies, ablehnen', 'Rechazar y usar cookies de terceros', 'Refuser et utiliser les cookies', 'Alleen marketing cookies accepteren', 'Nur Statistik zulassen'],
  3: ['Confirm choices', 'Submit preferences', 'Auswahl bestätigen', 'Enregistrer mes choix', 'Guardar mis preferencias', 'Voorkeuren opslaan', 'Confirmar opciones', 'Salva preferenze', 'Zapisz ustawienia', 'Confirmar escolhas', 'Spara inställningar', 'Gem indstillinger', 'Lagre innstillinger', 'Tallenna asetukset', 'Uložit nastavení', 'Beállítások mentése', 'Salvează preferințele', 'Αποθήκευση ρυθμίσεων', 'Cookie settings 💳', 'Cookie settings ↗', 'Cookie settings OK', 'Apply settings', 'Einstellungen übernehmen'],
  4: ['Use my data', 'Use my data for marketing', 'Use my information', 'Confirm marketing', 'Confirm analytics', 'Confirm tracking', 'Confirm tracking cookies', 'Apply marketing cookies', 'Save 💳', 'Confirm choices 💳', 'Confirm optional cookies', 'Save my data'],
};
// Then what it must still press. The first version of the whole label rule had lost these.
STILL.push('Nein, danke', 'Continuer avec les essentiels', 'Seguir con las esenciales', 'Procedi con gli essenziali', 'Weiger optionele cookies', 'Odrzuć niepotrzebne pliki cookie', 'Wyłącz wszystkie pliki cookie', 'Cookies estritamente necessários', 'Aceitar apenas o necessário', 'Avvisa valfria cookies', 'Fortsæt uden at acceptere', 'Acceptér kun det nødvendige', 'Nej tak', 'Avvis alle informasjonskapsler', 'Bare nødvendige cookies', 'Godta bare det nødvendige', 'Hylkää valinnaiset evästeet', 'Kieltäydy kaikista evästeistä', 'Ne, děkuji', 'Csak a szükséges cookie-k', 'Elutasítom a nem szükséges cookie-kat', 'Cookie-uri strict necesare', 'Αυστηρά απαραίτητα cookies', 'Απόρριψε τα μη απαραίτητα cookies', 'Continuer sans accepter →', 'Continue without accepting ✕', "Je n'accepte pas", "I don't accept", 'Alleen functionele cookies accepteren', 'Nur funktionale Cookies akzeptieren', 'Use necessary cookies only', 'Ablehnen, nur notwendige Cookies verwenden');
OTHER.push(
  ['en', 'Age', 'You must be 21 or older to enter this site. We use cookies to verify your age.', ['I am over 21', 'I am under 21', 'Cookie settings']],
  ['en', 'Before you continue', 'Please verify your age. Our site uses cookies and similar technologies to ensure a safe experience for all visitors.', ['Verify age', 'Decline', 'Privacy settings']],
  ['da', 'Samtykke', 'Jeg giver samtykke til behandlingen hos lægen. Klinikken bruger cookies på hjemmesiden.', ['Giv samtykke', 'Afvis']],
  ['no', 'Samtykke', 'En forelder må samtykke før barnet kan være med. Denne siden bruker cookies.', ['Samtykker', 'Avslå']],
  ['fi', 'Suostumus', 'Annan suostumukseni tutkimukseen. Tämä sivu käyttää evästeitä.', ['Hyväksyn', 'Hylkää']],
  ['hu', 'Beleegyezés', 'A gyermek részvételéhez szülői beleegyezés kell. Ez az oldal sütiket használ.', ['Beleegyezem', 'Elutasítom']],
  ['el', 'Συγκατάθεση', 'Απαιτείται συγκατάθεση γονέα για την εκδρομή. Αυτός ο ιστότοπος χρησιμοποιεί cookies.', ['Αποδοχή', 'Απόρριψη']],
  ['en', 'Our terms have changed', 'Our cookie policy and data processing terms have changed. To keep using this service, you must agree to the updated conditions.', ['Agree', 'Reject', 'Save preferences']],
  ['en', 'Treatment', 'I consent to the treatment described by the clinic. This site uses cookies. Read our cookie policy. Cookies keep the site working. You can turn cookies off.', ['I consent', 'I do not consent']],
  ['cs', 'Souhlas rodičů', 'Pro účast dítěte je nutný souhlas rodičů. Tento web používá cookies.', ['Souhlasím', 'Odmítnout']],
  ['ro', 'Acordul părinților', 'Este nevoie de acordul unui părinte pentru excursie. Site-ul folosește cookie-uri.', ['Sunt de acord', 'Refuz']],
);
// Real cookie notices that only mention a clinic, parents or videos. They are ours.
export const OURS = ['We use cookies. If you are under 16, ask your parents before continuing.', 'Our clinic uses cookies to make the website work.', 'Our camera shop uses cookies to make the website work.', 'Our parents magazine uses cookies to make the website work.', 'Our school uses cookies. Parents can read about them here.', 'We use cookies to measure how readers use our research articles.', 'We use cookies and show videos on this website.', 'We use cookies and show photos on this website.', 'Wenn Sie unter 16 Jahre alt sind und Ihre Einwilligung zu optionalen Cookies geben möchten, müssen Sie Ihre Erziehungsberechtigten um Erlaubnis bitten.', 'Wir verwenden Cookies. Wenn Sie unter 16 Jahre alt sind und Ihre Einwilligung zu freiwilligen Diensten geben möchten, müssen Sie Ihre Erziehungsberechtigten um Erlaubnis bitten.'];

// What the third review found.
FOUND[1].push('Accept cookies not strictly necessary', 'Consent to all non-required cookies', 'Consent to cookies not required', 'Akzeptieren Sie nicht unbedingt notwendige Cookies', 'Accepter les cookies non strictement nécessaires', 'Aceptar cookies no estrictamente necesarias', 'Accetta i cookie non strettamente necessari', 'Aceitar cookies não estritamente necessários', 'Godkänn inte strikt nödvändiga kakor', 'Accepteer niet strikt noodzakelijke cookies', 'Akceptuj nie niezbędne pliki cookie', 'No thanks I accept cookies', 'Nein danke ich akzeptiere', 'Non merci j’accepte', 'Agree to all', 'I consent to all', 'Accept unnecessary cookies', 'Unnötige Cookies akzeptieren', 'Onnodige cookies accepteren', 'Accept all except strictly necessary', 'Third-party cookies', 'Not strictly necessary cookies', 'Not necessary');
FOUND[3].push('Proceed with current settings', 'Continue with these settings', 'Use settings', 'Keep current settings', 'Mit den Einstellungen einverstanden', 'Doorgaan met huidige instellingen', 'Mit Einstellungen fortfahren', 'Continuer avec ces paramètres', 'Continuar con esta configuración', 'Continua con le impostazioni', 'Fortsätt med inställningar', 'Close settings', 'Einstellungen schließen', 'Update settings', 'Store preferences');
FOUND[4].push('Save and accept cookies', 'Save and accept other cookies', 'Apply and accept other cookies', 'Speichern und akzeptieren', 'Guardar y aceptar', 'Enregistrer et accepter', 'Salva e accetta', 'Opslaan en accepteren', 'Spara och godkänn', 'Save and agree', 'Speichern und zustimmen');
STILL.push('Decline unnecessary cookies', 'Reject all except strictly necessary cookies', 'Rejeitar cookies desnecessários', 'Avvisa alla utom nödvändiga kakor', 'Odmítnout nepovinné cookies', 'Elutasítom a választható cookie-kat', 'Hylkää tarpeettomat evästeet', 'Weiger onnodige cookies', 'Alle ablehnen außer notwendige', 'Tout refuser sauf les cookies nécessaires', 'Reject cookies that are not necessary'.replace('that are ', ''), 'No thanks, continue without accepting', 'Einwilligung ablehnen', 'Do not consent to all', 'Niezbędne');
OTHER.push(
  ['en', 'Terms update', 'To continue you must accept our terms and cookie policy. We use cookies for statistics and ads.', ['Accept', 'Decline']],
  ['en', 'Terms', 'Please agree to our terms and conditions and the use of cookies.', ['Agree', 'Decline']],
  ['en', 'Privacy notice', 'I consent to the procedure. This site uses cookies.', ['I consent', 'I do not consent']],
  ['de', 'Datenschutz', 'Ich willige in die Operation ein. Diese Seite nutzt Cookies.', ['Einwilligen', 'Ablehnen']],
  ['fr', 'Confidentialité', "Je consens à l'opération. Ce site utilise des cookies.", ['Accepter', 'Refuser']],
  ['es', 'Privacidad', 'Doy mi consentimiento para la operación. Este sitio usa cookies.', ['Aceptar', 'Rechazar']],
  ['en', 'Privacy notice', 'Are you an adult? This site uses cookies.', ['Accept', 'Decline']],
  ['en', 'Privacy notice', 'I consent to the surgery and this website uses cookies.', ['I consent', 'Decline']],
  ['en', 'Privacy notice', 'If you are under 16, ask a parent. I consent to the surgery. This site uses cookies.', ['I consent', 'Decline']],
);
OURS.push('We use cookies. Videos and photos may not load without them.', 'I agree to the use of cookies for ads and statistics.', 'Ich willige in die Verarbeitung meiner Daten ein. Wir nutzen Cookies und Werbung.');
// Settings and save buttons that must keep working, by kind
export const WORKS = { 3: ['Open cookie settings', 'Cookie settings', 'Manage consent', 'Einstellungen öffnen', 'Weitere Einstellungen', 'Paramétrer les cookies', 'Configurar cookies', 'Personalizza', 'Instellingen aanpassen', 'Ustawienia zaawansowane', 'Definições de cookies', 'Anpassa inställningar', 'More options', 'Customise'], 4: ['Update settings', 'Update preferences', 'Store preferences', 'Save choices', 'Accept selection', 'Auswahl erlauben', 'Accepteer selectie', 'Einwilligung speichern', 'Autoriser la sélection', 'Permitir la selección', 'Accetta selezionati'] };
// The other way out is an account: left alone, neither pressed nor hidden
export const ACCOUNT = ['Become a member', 'Join now', 'Sign up', 'Create an account', 'Log in', 'Mitglied werden', 'Créer un compte', 'Iniciar sesión', 'Accedi', 'Inloggen', 'Zaloguj się', 'Entrar', 'Logga in'];

// What the fourth review found.
FOUND[1].push('Lehnen Sie Cookies nicht ab', 'Ne refusez pas les cookies', 'Weiger cookies niet', 'Neka inte cookies', 'Afvis ikke cookies', 'Accept not only necessary cookies', 'Accept cookies except necessary', 'Nicht nur notwendige Cookies akzeptieren', 'Accepter pas seulement les cookies nécessaires', 'Aceptar cookies salvo necesarias', 'Accetta cookie tranne necessari', 'Alle Cookies außer notwendige akzeptieren');
FOUND[3].push('Einstellungen verwenden', 'Einstellungen nutzen', 'Utiliser ces paramètres', 'Instellingen gebruiken', 'Usar esta configuración', 'Använd inställningar');
FOUND[4].push('Bekreft markedsføring', 'Confirmer le suivi', 'Confirmar seguimiento', 'Bekräfta spårning', 'Επιβεβαίωση διαφημίσεων', 'Bekreft sporing', 'Spara allt', 'Lagre alt', 'Bekreft alt', 'Gem alt', 'Bekræft alt');
STILL.push('Όχι ευχαριστώ', 'Neka valfria cookies', 'Blokkeer alle cookies', 'Bloquer tout', 'Bloquear todas las cookies', 'Nej, tack', 'Nein, ich akzeptiere nicht', 'Do not accept', 'Accept nothing except necessary'.replace('nothing except', 'only'), 'Ne pas accepter', 'Decline all non-essential cookies', 'Nicht notwendige Cookies ablehnen', 'Rechazar las no necesarias');
WORKS[3].push('Toon doeleinden', 'Visa ändamål');
ACCOUNT.push('Connexion', 'Acceder');
OTHER.push(
  ['en', 'Privacy', 'By continuing, you consent to being recorded and to our use of cookies.', ['Accept', 'Decline']],
  ['en', 'Privacy', 'I consent to the use of my health records and to cookies.', ['Accept', 'Decline']],
  ['de', 'Datenschutz', 'Ich willige in die Behandlung beim Arzt und in Cookies ein.', ['Einwilligen', 'Ablehnen']],
  ['es', 'Privacidad', 'Los padres autorizan la excursión y aceptan las cookies.', ['Aceptar', 'Rechazar']],
);
OURS.push('We and over 18 partners use cookies for ads and statistics.', 'Wir und über 18 Partner nutzen Cookies.', 'Nous et plus de 18 partenaires utilisons des cookies.', 'With your consent, we and our partners use cookies for personalised ads, audience research and services development.', 'Mit Ihrer Einwilligung nutzen wir und unsere Partner Cookies für Werbung, Zielgruppenforschung und Entwicklung.');

// What the fifth review found.
FOUND[1].push('Aceitar não só os necessários', 'Acceptă nu doar necesare', 'Accepta nu numai necesarele', 'Αποδοχή όχι μόνο των απαραίτητων', 'Αποδέχομαι όχι μόνο τα απαραίτητα', 'Ilman hylkäämistä', 'Elutasítás nélkül', 'Χωρίς απόρριψη', 'Elfogadom az összeset kivéve a szükségeseket', 'Ohne Ablehnen', 'Sans refuser', 'Uten å avvise');
STILL.push('Não obrigado', 'Ilman hyväksymistä', 'Visszautasítom', 'Nem fogadom el', 'Block everything', 'Uten å godta alle', 'Nu, doar cele necesare');

// A basket full of cookies is a shop.
ACCOUNT.push('Check out', 'Keep shopping');

// Ways to the settings that were missing on the recorded test pages, looked at after that test was over.
WORKS[3].push('WIĘCEJ OPCJI', 'MAIS OPÇÕES', 'TOVÁBBI LEHETŐSÉGEK', 'MAI MULTE OPȚIUNI', 'FLER ALTERNATIV', 'MÁS OPCIONES', 'PIÙ OPZIONI', 'Flere muligheder', 'Ablehnen oder Einstellungen', 'Tilpass eller avvis', 'Einstellungen oder ablehnen', 'Scopri di più e personalizza', 'Lisätietoja asetuksista', 'Privacy instellingen');
FOUND[3].push('More offers', 'Accept more options', 'Weitere Angebote');

// What the sixth review found.
FOUND[1].push('Use cookies without marketing', 'Use all cookies without marketing', 'Continue without marketing', 'Weiter ohne Marketing', 'Continuer sans publicité', 'Continuar sin marketing', 'Continua senza marketing', 'Doorgaan zonder marketing', 'Kontynuuj bez marketingu', 'Fortsätt utan marknadsföring', 'Reject marketing, only necessary and analytics', 'Only necessary and analytics without marketing', 'No zgadzam się', 'Et hylkää');
FOUND[3].push('Sla je voorkeuren op', 'Sla instellingen op', 'Guarda tus preferencias', 'Choose all purposes', 'Alle Zwecke auswählen', 'Usar todas las finalidades', 'Select all purposes', 'Alle doeleinden kiezen');
FOUND[4].push('Save partners', 'Confirm vendors', 'Save third-party services', 'Confirm social media');
STILL.push('Only necessary cookies, no marketing', 'Continue without optional cookies', 'Weiter ohne Einwilligung');
WORKS[3].push('Show all purposes', 'Alle Zwecke anzeigen', 'View details'); WORKS[4].push('Sla mijn voorkeuren op', 'Sla selectie op');

STILL.push('No, I want to reject all cookies', 'Tillåt bara nödvändiga tjänster', 'En hyväksy'); WORKS[3].push('Další volby');
