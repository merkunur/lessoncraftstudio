#!/usr/bin/env node
/**
 * What the site says about free use must match what the site does, in all 11 languages.
 *
 *   node scripts/teacher-gate/free-texts-gate.js             reads the texts, exit 1 on any finding
 *   node scripts/teacher-gate/free-texts-gate.js --poison    proves that every kind of finding is caught, in every language
 *
 * Reads frontend/lib/quota.ts for the numbers (downloads a month, plays a day, worksheets made a month) and checks:
 *   1 NUMBER   a number of downloads / plays / made worksheets that differs from quota.ts
 *   2 PROMISE  "no account needed", "always free", "free for everyone": playing and printing need a free account
 *              (true for children who open a class link, so sentences about the children are not looked at)
 *   3 LETTERS  words that lost their accents or special letters (för → for, être → etre), from the list below;
 *              in English: British spellings (colour, practise, centimetre), because the English site is American
 *   4 TOPIC    a worksheet page (seo-landing) that names a topic, a class or a number range its worksheet does not have ("multiplication",
 *              "klasse 4", "entro il 100" on an addition sheet to 10), or shows an unfilled slot: landing-topic.js + landing-ranges.json
 *   5 WORDING  what native teachers corrected ("everything is free", sentences that lost a word, "1 klasse", old sheet and theme names,
 *              descriptions that stop in the middle): the table in landing-wording.js; add a row with a wrong line for each new pattern
 * Its neighbour scan-no-account.js also reads the code; this one adds the numbers, "always free" and the letters.
 * Search titles and descriptions are read like every other text. The landing pages (seo-landing, topic-seo-overrides) are
 * read for 2 and 3 only: their numbers are the numbers of the worksheet ("6 drops a day"), not of the account.
 */
'use strict';
const fs = require('fs');
const path = require('path');
const { topicFindings, topicPoison } = require('./landing-topic.js');
const { wordingFindings, siteFindings, wordingPoison } = require('./landing-wording.js');
const FE = path.join(__dirname, '..', '..', 'frontend');
const LOCALES = ['en', 'de', 'sv', 'no', 'nl', 'da', 'fi', 'it', 'es', 'pt', 'fr'];

const quota = fs.readFileSync(path.join(FE, 'lib', 'quota.ts'), 'utf8');
const cap = (name) => { const m = quota.match(new RegExp(`export const ${name} = (\\d+)`)); if (!m) throw new Error(`${name} not found in quota.ts`); return Number(m[1]); };
const CAP = { download: cap('DOWNLOADS_PER_MONTH'), play: cap('PLAYS_PER_DAY'), make: cap('MAKES_PER_MONTH') };

/** Texts that no page shows any more (kept in the files), and the legal texts, which have their own review. */
const NOT_SHOWN = /^(faq|about|billing|dashboard|terms|license(?!\.meta)|privacy|homepageV2|homepage\.(freeExperience|subscription|embedViralityCTA|languageProof))\b/;
/** Not text for a reader: notes to ourselves, addresses, ids, search phrases. */
const NOT_TEXT = /(^|\.)(_\w+|\$comment|slug|url|href|id|coordinate\.\w+|phrases\.\d+)$/;
/** Pages about one worksheet: only the promises and the letters are read there. */
const LANDING = /^content\/(seo-landing|topic-seo-overrides)\//;

/** One language: day / month = the unit words, dl = words for a download, promise = what is not true, child = about children. */
const L = {
  en: { day: /\b(a|per) day\b|\bdaily\b/i, month: /\b(a|per) month\b|\bmonthly\b/i, dl: /download/i,
    promise: /\b(no|without (an?|any|creating an)|needs? no|nor an?) (account|sign-?up|login|log-?in|registration)\b|\b(always|forever) free\b|\bfree (forever|for everyone|for good)\b|\bstays? free\b/i, really: /free for everyone with a free account/gi, child: /child|student|pupil|class link|kids/i,
    ok: 'With a free account you play 10 times a day.', bad: 'Free forever, no account needed.', plays: '7 plays a day', dls: '3 downloads a month', makes: '9 worksheets a month',
    more: ['Always free, no sign-up.', 'You can print it without creating an account.'],
    letters: 'colour colours coloured colouring colourful colourless favourite favourites neighbour neighbours neighbouring neighbourhood behaviour flavour harbour honour labour humour rumour practise practised practises practising recognise recognised recognises recognising memorise memorised memorising organise organised organiser organising organisation categorise categorised categorising capitalise capitalised capitalisation realise realised apologise analyse analysed analysing emphasise summarise personalise personalised customise customised centre centres centred theatre centimetre centimetres metre metres millimetre millimetres kilometre kilometres litre litres millilitre millilitres fibre grey greys greyed greyer maths labelled labelling unlabelled modelled modelling travelled travelling traveller cancelled pencilled dialled fuelled levelled signalling jewellery judgement catalogue dialogue learnt spelt cosy pyjamas aeroplane aeroplanes anticlockwise ladybird ladybirds postman postbox postboxes lorry lorries kerb programme programmes whilst fulfil tyre tyres plough ploughs sceptical storey storeys mum mummy' },
  de: { day: /\b(pro|am) Tag\b|\btäglich\b/i, month: /\b(pro|im) Monat\b|\bmonatlich/i, dl: /download|herunterladen|\blade?\b/i,
    promise: /\bohne (ein )?(\S+ )?(Konto|Anmeldung|Registrierung|Login)\b|\bkein(e)? (Konto|Anmeldung|Registrierung)\b|\b(immer|dauerhaft|für immer) (kostenlos|gratis)\b|\bbleib(t|en) (kostenlos|gratis)\b|\bfür alle kostenlos\b|\b(Anmeldung|Registrierung) (braucht es|gibt es|ist) nicht\b|\b(keinerlei|ohne jede) (Anmeldung|Registrierung)\b/i, child: /Kind|Schüler|Lernende|Klassenlink/i,
    ok: 'Mit einem kostenlosen Konto 10-mal am Tag.', bad: 'Dauerhaft kostenlos, ohne Anmeldung.', plays: '7 Runden pro Tag', dls: '3 Downloads pro Monat', makes: '9 Arbeitsblätter pro Monat',
    more: ['Eine Anmeldung braucht es nicht.', 'Drucken Sie es ohne jede Anmeldung.', 'Es bleibt kostenlos.'],
    letters: 'fur fuer ueber uber uben ueben uebung uebungen koennen konnen worter woerter zaehlen arbeitsblatter arbeitsblaetter kastchen funf fuenf gehort stuck stueck horen hoeren ubung ubungen prufen pruefen praepositionen lucke ratsel raetsel grossen spass grosse korper erzahlen heisst wortern zuruck zurueck hort fruchte daruber darueber backerei gemuse baume fuhrt lucken pruft erzahlt spater spaeter gehoren dafur dafuer losung loesung hande schlussel erklaren erklaeren gefuhle erganzen ergaenzen fuhlt zehneruebergang' },
  sv: { day: /\bom dagen\b|\bper dag\b|\bdagligen\b/i, month: /\bi månaden\b|\bper månad\b|\bmånatlig/i, dl: /nedladdning|laddar? ner/i,
    promise: /\butan (ett |att skapa )?(konto|inloggning|registrering|att logga in)\b|\b(inget|inga) (konto|konton|inloggning)\b|\binloggning krävs\b|\balltid gratis\b|\bgratis för (alla|alltid)\b|\bförblir gratis\b|\butan att (behöva )?registrera (sig|dig)\b/i, child: /barn|elev|klasslänk/i,
    ok: 'Med ett gratiskonto spelar du 10 gånger per dag.', bad: 'Alltid gratis, utan konto.', plays: '7 övningar om dagen', dls: '3 nedladdningar i månaden', makes: '9 arbetsblad i månaden',
    more: ['Skriv ut utan att registrera dig.', 'Klart utan att behöva registrera sig.'],
    letters: 'tva nar fran forsta manga fraga nagot sager gang raknar behover upptacka bokstaverna forskolan borjar noje sjalv nagon farre nasta ocksa nagra lattare jamfor poang monstertag lagger forskoleklass folja raknas foljer faglar sma gora maste borja lagga tankande beratta valjer berattar gladjen varfor kraver' },
  no: { day: /\bom dagen\b|\bper dag\b|\bdaglig\b/i, month: /\bi måneden\b|\bper måned\b|\bmånedlig/i, dl: /nedlasting|laste? ned/i,
    promise: /\buten (en |å lage )?(konto|innlogging|registrering|å logge inn)\b|\bingen (konto|innlogging|registrering|påmelding)\b|\b(krav om|trenger å|må) (innlogging|logge inn)\b|\balltid gratis\b|\bgratis for (alle|alltid)\b|\bforblir gratis\b|\buten å (måtte )?(registrere|logge)\b/i, child: /barn|elev|klasselenk/i,
    ok: 'Med en gratis konto løser du 10 ark om dagen.', bad: 'Alltid gratis, uten konto.', plays: '7 øvinger om dagen', dls: '3 nedlastinger i måneden', makes: '9 arbeidsark i måneden',
    more: ['Skriv ut uten å registrere deg.', 'Arkene er gratis for alle.', 'Ingen påmelding, ingen poeng.'],
    letters: 'nar forste gjor ogsa horer hoyt rekkefolge vaere monstertog faerrest sma etterpa sprak monsteret gjore kjoretoy kompetansemal folger storrelse hoyre oynene laert gronnsaker storst sporsmal tallforstaelse noye tilbehor kjokkenredskaper mobler laerer folelser faerre rekkefolgen klaer paske laereren nokkelen storste storre noyaktig handa apner' },
  nl: { day: /\bper dag\b|\bdagelijks\b/i, month: /\bper maand\b|\bmaandelijks/i, dl: /download/i,
    promise: /\bzonder (een )?(account|inlog\w*|registratie|aanmeld\w*|in te loggen)\b|\bgeen (account|inlog|registratie|aanmelding)( nodig)?\b(?! van)|\binloggen nodig\b|\baltijd gratis\b|\bgratis voor (iedereen|altijd)\b|\bblijft gratis\b|\bzonder (je|u|zich) te (hoeven )?(registreren|aanmelden)\b|\bzonder dat je een account hoeft\b|\bgeen aanmelden\b/i, child: /kind|leerling|klaslink/i,
    ok: 'Met een gratis account speel je 10 keer per dag.', bad: 'Altijd gratis, zonder account.', plays: '7 keer per dag', dls: '3 downloads per maand', makes: '9 werkbladen per maand',
    more: ['Print zonder je te hoeven registreren.', 'Speel zonder dat je een account hoeft te maken.'],
    letters: 'amfibieen wereldorientatie orientatie coordinaten knieen handcoordinatie tweeen drieendertig scene categorieen ideeen' },
  da: { day: /\bom dagen\b|\b(pr\.|per) dag\b|\bdagligt\b/i, month: /\bom måneden\b|\b(pr\.|per) måned\b|\bmånedlig/i, dl: /download|hente ned/i,
    promise: /\buden (en |at oprette )?(konto|login|registrering|tilmelding|at logge ind)\b|\b(ingen|intet) (konto|login|registrering|tilmelding)\b|\bkrav om login\b|\bhverken (login|konto|have konto)\b|\baltid gratis\b|\bgratis for (alle|altid)\b|\bforbliver gratis\b|\buden at (skulle )?(oprette|registrere)\b(?! (en )?ny)|\buden (noget|nogen) (login|konto)\b/i, child: /børn|barn|elev|klasselink/i,
    ok: 'Med en gratis konto spiller du 10 gange om dagen.', bad: 'Altid gratis, uden konto.', plays: '7 øvelser om dagen', dls: '3 downloads om måneden', makes: '9 arbejdsark om måneden',
    more: ['Print uden at oprette en konto.', 'Klar uden at skulle registrere sig.'],
    letters: 'sadan nar gor bornehaveklassen born opmaerksomhed horer monstertog kokkenbordet forste faerrest vaere raekkefolge vaelg ogsa glaeden taenkning koretojer laese raekke taeller hojt naeste laengere laegge laegger praecis faelles laesning faerdigt raekker laeser bornehaveklasse traenger skaermen kaeledyr grontsager bondegardsdyr mobler traeer vaelger laerer faerdige bornene storst folger legetoj folelser storrelse kraever fortaeller vaerelser' },
  fi: { day: /päivässä|päivittäin/i, month: /kuukaudessa|kuukausittai/i, dl: /lataus|latausta|lataa(?!mista)/i,
    promise: /\bilman \S*\s?(tiliä|tunnusta|kirjautumista|rekisteröitymistä)|\b(tiliä|tunnusta|kirjautumista|rekisteröitymistä)\b[^.]{0,30}\bei (tarvita|vaadita)|\bei(kä)? (vaadi|tarvita?|tarvitse) [^.]{0,25}(tunnusta|kirjautu|tiliä|rekister)|\b(tunnusta|tiliä) ei\b|\baina (ilmai|maksu)|\bilmai\S+ kaikille|kaikille ilmai|\bpysyy (ilmai|maksut)|\beikä (rekisteröitymistä|kirjautumista) tarvita\b|\beikä se vaadi (rekisteröitymistä|kirjautumista)/i, child: /laps|lapse|oppila|luokkalink/i,
    ok: 'Ilmaisella tilillä harjoittelet 10 kertaa päivässä.', bad: 'Aina ilmainen, ilman kirjautumista.', plays: '7 kertaa päivässä', dls: '3 latausta kuukaudessa', makes: '9 tehtävää kuukaudessa',
    more: ['Tulosta heti, eikä rekisteröitymistä tarvita.', 'Se ei maksa mitään eikä se vaadi rekisteröitymistä.'],
    letters: 'tehtava tehtavia netissa tama eika elaimet etta tehtavat pisteita yhta tassa viela loytaa niita esikouluikaisille yhdista riittaa edeta myos jalkeen siita pitaa aaneen nakee hanen nayttaa lisaa taalla tehtavilla talla tehtavassa tehtavan nelja yhdistaa mikaan eteenpain aaressa hedelmat ryhmaan ensimmaisen taman ymparilla tehtavasta elainten hyonteiset jarjestyksessa kaytava kaytavaa kaytavan ykkoset' },
  it: { day: /\bal giorno\b|\bogni giorno\b/i, month: /\bal mese\b|\bmensil/i, dl: /download|scaric/i,
    promise: /\bsenza (alcun |un |creare un |dover creare un |bisogno di un )?(account|registrazione|registrarsi|iscrizione|login|accesso)\b|\b(nessun account|nessuna registrazione)\b|\bnon (chiede|serve|richiede) (un |alcun |la )?(account|registrazione|login)\b|\bsempre gratui?t\w*|\bgratui?t\w* (per sempre|per tutti)\b|\brest(a|ano) grat|\bsenza (bisogno di |dover(si|ti)? )?(registrarti|registrarsi|registrare|iscriversi|iscriverti)\b|\bnon serve creare un account\b/i, child: /bambin|alunn|student|link della classe/i,
    ok: 'Con un account gratuito giochi 10 volte al giorno.', bad: 'Sempre gratuito, senza account.', plays: '7 utilizzi al giorno', dls: '3 download al mese', makes: '9 schede al mese',
    more: ['Stampa senza bisogno di registrarti.', 'Per giocare non serve creare un account.'],
    letters: 'poiche tranquillita velocita varieta flessibilita perche piu cosi puo attivita citta difficolta quantita abilita possibilita finche' },
  es: { day: /\bal día\b|\bpor día\b/i, month: /\bal mes\b|\bpor mes\b|\bmensual/i, dl: /descarg/i,
    promise: /\bsin (crear )?(una |ninguna )?(cuentas?|registro|registrarse|iniciar sesión)\b(?! (roja|azul))|\b(ninguna|ni) cuenta (que crear|nueva)|\bno (pide|requiere|necesita|hace falta) (una |ninguna )?(cuenta|registro)\b(?!:)|\bsiempre (es |son )?grat(is|uit)|\bgrat(is|uit\w+) (para )?(siempre|para siempre|para todos|para todo el mundo)\b|\b(sigue|seguirá) siendo grat|\bsin (necesidad de )?(crear (una |ninguna )?cuenta|registrar(te|se))\b|\bno (piden|se necesita|necesitan|hace falta) (ningún |ninguna )?(registro|cuenta)\b/i, really: /\breconocer sin cuenta\b|\bsin cifras, sin cuentas y sin reloj/gi, child: /niñ|alumn|estudiant|enlace del grupo/i,
    ok: 'Con una cuenta gratuita juegas 10 veces al día.', bad: 'Gratis para siempre, sin cuenta.', plays: '7 usos al día', dls: '3 descargas al mes', makes: '9 fichas al mes',
    more: ['Imprime sin necesidad de crear una cuenta.', 'Son fichas que no piden registro.', 'Aquí no se necesita registro.'],
    letters: 'nino ninos nina ninas anos cientifico portugues patron aqui version cronometros verguenza despues estan atencion tamano tamanos oracion vehiculos observacion operacion zoologico accion alegria panaderia arboles musica alfabetico percepcion tambien educacion pequenos pequena pequenas coleccion ningun acompana miscelaneo exploracion caracteristicas rapido posicion espanol renglon todavia comunicacion senala segun numeros pagina' },
  pt: { day: /\bpor dia\b|\bao dia\b/i, month: /\bpor mês\b|\bmensa(l|is)\b/i, dl: /download|\bbaix(e|a|ar|ou|ando)\b/i,
    promise: /\bsem (criar |precisar criar |precisar de )?(uma |nenhuma )?(contas?|cadastro|login|registro|registo)\b(?! de)|\bnenhuma conta\b|\bnão (há|precisa de|pede|exige) (cadastro|conta|login)\b|\bsempre (é |são )?gr(á|a)t|\b(grátis|gratuit\w+) (para sempre|para todo mundo|para todos)\b|\bcontinua (sendo )?gr(á|a)t|\bsem (precisar )?(se cadastrar|fazer cadastro)\b/i, really: /\bnenhuma conta (de erros|curta|exige|pede truque|repete|se repete)|\bsem conta se desfaz/gi, child: /criança|aluno|estudante|link da turma/i,
    ok: 'Com uma conta gratuita você joga 10 vezes por dia.', bad: 'Grátis para sempre, sem cadastro.', plays: '7 usos por dia', dls: '3 downloads por mês', makes: '9 fichas por mês',
    more: ['Imprima sem precisar se cadastrar.', 'Ferramenta livre, sem registo.'],
    letters: 'crianca criancas educacao cronometro sao tres colecao entao voce cabeca espaco pressao peca tambem atencao passaros vocabulario posicao estao acessorios lapis confianca facil observacao manha veiculos acao zoologico cafe matematico gracas utensilios pontuacao exercicio codigo estimacao arvores raciocinio profissoes vagao repteis anfibios alfabetizacao moveis adicoes percepcao comeco cartoes cartao proximo seguranca subtracoes dificil verao mantem saida atras constroi variacao nao numeros gratis' },
  fr: { day: /\bpar jour\b/i, month: /\bpar mois\b|\bmensuel/i, dl: /télécharg/i,
    promise: /\bsans (créer de |avoir de )?(compte|inscription|connexion)\b(?! à)|\b(aucun compte|ni compte|aucune inscription)\b|\b(pas|ni) (de |d')?(compte|inscription) (à créer|requise?|nécessaire)\b|\btoujours gratuit|\bgratuit\w* (pour toujours|pour tous|pour tout le monde)\b|\breste(nt|ra)? gratuit|\bsans (avoir à )?(vous |s'|t')?inscrire\b/i, child: /enfant|élève|lien de (la )?classe/i,
    ok: 'Avec un compte gratuit, vous jouez 10 fois par jour.', bad: 'Toujours gratuit, sans inscription.', plays: '7 utilisations par jour', dls: '3 téléchargements par mois', makes: '9 fiches par mois',
    more: ['Imprimez sans vous inscrire.', 'Cette fiche reste gratuite.'],
    letters: 'meme eleves apres premiere ecrit ecrivez ecris reponse etre eleve decouvrir deja debut completer mathematiques francais reperer revision problemes resultat metiers vehicules cle depart vetements legumes activite activites tres boite deuxieme fleche facon moitie verifier ecrivent alphabetique foret chronometre etape resoudre decouvre entiere verifie quantite reponses ecoute codees reflechir modele ecrire melangees developpe entraine reconnaitre apparaitront entrainement entrainent' },
};

/** True statements about an account that are not about playing: looking around, the children's link, the names on the device. */
const TRUE_THERE = /^content\/(class-links|schools|maker-landings)\/|^messages\/classes\/| (auth\.signIn\.noAccount|homepageV4\.(share|makers|activities)\.\S+|pricingPage\.(free\.title|faq\.q1)|name-sticks\.about\.2|home-language-bridge\.about\.2|story-line\.classroomIdeas\.3|draw-bag\.classroomIdeas\.0|our-day\.about\.0)$/;
/** Words that look wrong and are right where they stand: a printed sheet title, and two texts that quote a child's misspelling. */
const RIGHT_THERE = new Set(['content/seo-landing/pt.json landings.3030.p2 sao', 'content/seo-landing/fr.json landings.2824.p2 eleve']);
const AND = /\d|:(?!\p{L})|[;.!?,«»„“”"—–]|\s(and|und|och|og|en|ja|e|y|et)\s/u;
const isPrice = (s, i, n) => /[$€£]\s?$|\bkr\s?$/.test(s.slice(Math.max(0, i - 4), i)) || /^([.,]\d+)?\s?([$€£%]|kr\b|euro|USD)/i.test(s.slice(i + n.length)) || /[.,]$/.test(s.slice(0, i)) && /\d[.,]$/.test(s.slice(0, i));
/** All findings of one text. landing = the text belongs to a worksheet's own page: no numbers are checked, and English words in capitals are words printed on the sheet (POSTMAN on a Danish one). `really` = true sentences (sums, "with a free account"). */
function check(loc, text, landing) {
  const c = L[loc]; const out = [];
  for (const s of text.split(/(?<=[.?!])\s+/)) {
    if (!landing) for (const m of s.matchAll(/\d+/g)) {
      if (isPrice(s, m.index, m[0])) continue;
      const after = s.slice(m.index + m[0].length); const n = Number(m[0]);
      const span = after.slice(0, 60).split(AND)[0]; const near = span.match(/^.{0,26}\p{L}*/su)[0];
      const before = s.slice(Math.max(0, m.index - 22), m.index).split(AND).pop();
      if (/^[\s-]*(min\b|minut|Uhr|Minut|sek|sec|seg|°|cm|mm|år|Jahre|jaar|anni|años|anos|ans\b)/i.test(after)) continue;
      const u = [['day', span.search(c.day)], ['month', span.search(c.month)]].filter((x) => x[1] >= 0).sort((a, b) => a[1] - b[1])[0];
      const download = c.dl.test(near) || (u && (c.dl.test(span.slice(0, u[1])) || c.dl.test(before) || /\bPDF/i.test(span.slice(0, u[1]))));
      let kind = null;
      if (download && !(u && u[0] === 'day')) kind = 'download'; else if (u) kind = u[0] === 'day' ? 'play' : 'make';
      if (kind && n !== CAP[kind]) out.push(['NUMBER', `${n} instead of ${CAP[kind]} (${kind})`, s]);
    }
    const said = c.really ? s.replace(c.really, ' ') : s;
    if (c.promise.test(said) && !c.child.test(s)) out.push(['PROMISE', said.match(c.promise)[0], s]);
  }
  if (c.words === undefined) c.words = new Set((c.letters || '').split(' ').filter((w) => w && !w.includes('_')));
  if (c.words.size && / /.test(text)) for (const m of text.matchAll(/(?<![\p{L}\d{$/_:.-])\p{L}+(?![\p{L}\d}_]|[-:/]\p{L})/gu)) if (c.words.has(m[0].toLowerCase()) && !(landing && loc === 'en' && m[0] === m[0].toUpperCase())) out.push(['LETTERS', m[0], text.slice(Math.max(0, m.index - 40), m.index + 40)]);
  return out;
}

/** The wrong lines that were on the site until December 2026: each must be caught. */
const WAS = {
  en: 'Your free account includes 10 downloads per month', de: 'Ihr kostenloses Konto beinhaltet 10 monatliche Downloads', sv: 'Ladda ner 3 utskrivbara PDF:er per månad — gratis konto, utan kort',
  no: 'Din gratis konto inkluderer 10 nedlastinger per måned', nl: 'Je hebt je 3 downloads voor deze maand gebruikt.', da: "Download 3 PDF'er til print om måneden — gratis konto, uden kort",
  fi: 'Lataa 3 tulostettavaa PDF:ää kuukaudessa – ilmainen tili, ei korttia', it: 'Il tuo account gratuito include 10 download mensili', es: 'Tu cuenta gratuita incluye 10 descargas mensuales',
  pt: 'Baixe 3 PDFs para imprimir por mês — conta gratuita, sem cartão', fr: 'Téléchargez 3 PDF à imprimer par mois — compte gratuit, sans carte bancaire',
};

function filesOf(loc) {
  const list = ['', 'makers/', 'tool-content/', 'classes/', 'activity-content/'].map((d) => `messages/${d}${loc}.json`);
  for (const d of ['subject-hub-copy', 'seasonal-hub-copy']) list.push(`content/${d}/${loc}.json`);
  for (const d of ['my-teaching', 'class-links', 'teacher-gate', 'schools', 'maker-landings']) list.push(`content/${d}/ui.${loc}.json`);
  for (const d of ['play-wall', 'verify-email']) list.push(`content/${d}/ui.json`);
  for (const d of ['seo-landing', 'topic-seo-overrides', 'seo-landing-hubs']) list.push(`content/${d}/${loc}.json`);
  list.push(`messages/maker-content/${loc}.json`);
  return list.filter((f) => fs.existsSync(path.join(FE, f)));
}
function walk(o, fn, p) { if (typeof o === 'string') fn(p.join('.'), o); else if (o && typeof o === 'object') for (const k of Object.keys(o)) walk(o[k], fn, [...p, k]); }

if (process.argv.includes('--poison')) {
  let missed = 0; let n = 0;
  const expect = (loc, text, kind) => { n += 1; const r = check(loc, text); const ok = kind ? r.some((x) => x[0] === kind) : r.length === 0; if (!ok) { missed += 1; console.log(`MISSED ${loc} ${kind || 'clean text'}: ${text} ${JSON.stringify(r)}`); } };
  for (const loc of LOCALES) {
    const c = L[loc];
    expect(loc, c.ok, null); expect(loc, c.bad, 'PROMISE');
    for (const k of ['plays', 'dls', 'makes']) expect(loc, `X ${c[k]}.`, 'NUMBER');
    expect(loc, `X ${c.plays.replace('7', CAP.play)}, ${c.makes.replace('9', CAP.make)}.`, null);
    expect(loc, WAS[loc], 'NUMBER');
    for (const x of c.more) { expect(loc, x, 'PROMISE'); n += 1; if (!check(loc, x, true).some((y) => y[0] === 'PROMISE')) { missed += 1; console.log(`MISSED ${loc} on a landing page: ${x}`); } }
    if (check(loc, `X ${c.plays}.`, true).length) { missed += 1; console.log(`${loc}: a number on a landing page is not about the account`); }
    if (c.letters) for (const w of c.letters.split(' ').filter((x) => !x.includes('_'))) expect(loc, `x ${w} x`, 'LETTERS');
  }
  const [tn, tbad] = topicPoison(); n += tn; missed += tbad.length; for (const t of tbad) console.log(`MISSED TOPIC ${t}`);
  const [wn, wbad] = wordingPoison(); n += wn; missed += wbad.length; for (const t of wbad) console.log(`MISSED WORDING ${t}`);
  console.log(`poison: ${n} cases, ${missed} missed`);
  process.exit(missed ? 1 : 0);
}

let bad = 0; let texts = 0;
for (const loc of LOCALES) for (const f of filesOf(loc)) {
  let o = JSON.parse(fs.readFileSync(path.join(FE, f), 'utf8').replace(/^\uFEFF/, ''));
  if (/\/ui\.json$/.test(f)) o = o[loc] || {};
  const main = f === `messages/${loc}.json`;
  walk(o, (k, v) => {
    if ((main && NOT_SHOWN.test(k)) || NOT_TEXT.test(k)) return;
    texts += 1;
    if (!/^content\/seo-landing\//.test(f)) for (const w of siteFindings(loc, `${f} ${k}`, v)) { bad += 1; console.log(`${loc} ${f} ${k}: WORDING ${w}`); }
    for (const [kind, what, where] of check(loc, v, LANDING.test(f))) {
      if (kind === 'PROMISE' && TRUE_THERE.test(`${f} ${k}`)) continue;
      if (kind === 'LETTERS' && RIGHT_THERE.has(`${f} ${k} ${what}`)) continue;
      bad += 1; console.log(`${loc} ${f} ${k}: ${kind} "${what}" | ${where.slice(0, 200)}`);
    }
  }, []);
  if (/^content\/seo-landing\//.test(f)) for (const x of o.landings) {
    for (const t of topicFindings(loc, x)) { bad += 1; console.log(`${loc} ${f} ${x.slug}: TOPIC ${t}`); }
    for (const t of wordingFindings(loc, x)) { bad += 1; console.log(`${loc} ${f} ${x.slug}: WORDING ${t}`); }
  }
}
console.log(`free-texts gate: ${texts} texts in 11 languages (quota.ts: ${CAP.download} download a month, ${CAP.play} plays a day, ${CAP.make} made a month): ${bad} findings`);
process.exit(bad ? 1 : 0);
