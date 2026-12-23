/**
 * Wrong wordings that a review by native teachers found on the worksheet pages (December 2026) and that must not come back.
 *
 * Used by free-texts-gate.js (kind WORDING). Every row = [name, pattern, a wrong line that must be caught, where?].
 * where: '' = every shown field of a worksheet page, 't' = title, 'd' = description, 'td' = both, 'type:x' = only pages of that sheet type,
 * 'site' = the other texts of the site too (messages, topic pages, hubs). Add a row for each new pattern; the wrong line is its test.
 */
'use strict';
const W = (s, f = 'iu') => new RegExp(`(?<![\\p{L}\\d])(?:${s})(?![\\p{L}\\d])`, f);

/** The same mistakes in every language: a sentence that lost its last word, a doubled sign, a broken character, an unfilled place. */
const ALL = [
  ['BROKEN', /,\s*,|\(\s*\)|\s,(?=\s)|(?<!\.)\.\.(?!\.|\p{L})|\uFFFD|\s–\s*\./u, 'The sheet is ready, , to print.'],
  ['DOUBLE NUMBER', /\(2\).*\(2\)/u, 'Fruits (2) puzzles (2)', 't'],
  ['UNFINISHED', /[\p{Ll}\d,–]$/u, 'A sheet for the first class. fruits, first class', 'd'],
  ['LOWER START', /^\p{Ll}/u, 'addition worksheets – with pictures', 'td'],
];
const L = {
  sv: [
    ['FREE', W('helt gratis|allt är gratis|alla är gratis|hela samlingen[^.]{0,60} är gratis|kostar (?:ingenting|inget)|utan (?:kostnad|att betala)|(?:skriv|spela|ladda|hämta)[^.]{0,50} (?:så ofta|hur många (?:gånger )?) ?(?:ni|du) vill'), 'Alla blad är helt gratis.', 'site'],
    ['BROKEN', /(?:^|[.!?] )(?:Helt|Allt är|Bladet är|Arket är)\s*[.,:]/u, 'Bladet är, precis som det andra.'],
    ['SHEET NAME', W('hitta det udda|gör helheten(?! lite)'), 'Arbetsblad Hitta det udda – Tillbehör'],
    ['HOSPITAL', W('(?:med|av|på|så många) sprutor(?=\\s*(?:$|[.,–:?]))'), 'Bildrutnät med sprutor'],
    ['SMALL LETTER', /(?<!\b(?:t\.ex|bl\.a|kl|ca|nr|s)|\d|\.\.)\. (?=\p{Ll}{3,})(?!och |eller )\p{Ll}+/u, 'Varje bild har en silhuett. djuren visar sig i färg.'],
    ['DOUBLED', W('följ med med|saknad bit en bit|labyrint klassisk labyrint'), 'Följ med med vänliga frågor'],
    ['ONE PICTURES', W('ett (?:\\p{L}+)bilder'), 'Det är ett väderbilder.'],
    ['K-3', W('K-3'), 'ett K-3-klassrum', 'site'],
  ],
  no: [
    ['FREE', W('helt gratis|alle er gratis|hele samlingen[^.]{0,60} er gratis|koster (?:ingenting|ikke noe)|uten (?:kostnad|å betale)|(?:skriv|spill|last|hent)[^.]{0,50} så (?:mange|ofte)(?: ganger)? (?:dere|du) vil'), 'Alle arkene er helt gratis.', 'site'],
    ['BROKEN', /(?:^|[.!?] )(?:Helt|PDF-filen er|Arket er|Alle arkene er)\s*[.,:]/u, 'Arket er, og klart til bruk.'],
    ['CLASS', W('[1-7] trinn'), 'Frukter subtraksjon 2 trinn', 'td'],
    ['DOUBLED', W('brikken én brikke|brikken to brikker|labyrint klassisk labyrint'), 'Den manglende brikken én brikke mangler'],
    ['BEAT TIME', W('(?:tid|klokke|klokka) å slå'), 'Det er ingen tid å slå.'],
    ['CIRCLE', W('ring(?:e|er) rundt'), 'Barnet ringer rundt hvert funn.'],
    ['ENGLISH', W('readiness|readiness-\\p{L}+'), 'en fin start på readiness'],
    ['FORM', W('tilbehørene|kan det ting som flyr'), 'Finn alle tilbehørene.'],
    ['HOSPITAL', W('(?:med|av|på|så mange) sprøyter(?=\\s*(?:$|[.,–:?]))'), 'Para sammen bilder av sprøyter'],
    ['HALVES', W('[Hh]alve (?:Tilbehør|Frokost|Musikk)', 'u'), 'Halve Tilbehør til venstre, halve til høyre'],
    ['K-3', W('K-3'), 'laget for K-3-klasserom', 'site'],
  ],
  da: [
    ['FREE', W('helt gratis|alt er gratis|det hele er gratis|hele samlingen[^.]{0,60} er gratis|koster (?:ikke noget|ingenting)|betaler ikke noget|uden (?:betaling|udgifter|at betale)|(?:print|spil|hent|udskriv)\\p{L}*[^.]{0,50} så (?:mange|ofte)(?: gange)? (?:I|du) vil'), 'Hele samlingen med dyr er gratis.', 'site'],
    ['BROKEN', /(?:^|[.!?] )(?:Helt|PDF-filen er|Arket er|Alle arkene er)\s*[.,:]/u, 'PDF-filen er, og klar til brug.'],
    ['CLASS', W('[0-9] klasse'), 'Dyr addition 1 klasse til 10', 'td'],
    ['DOUBLED', W('brik én brik|brik to brikker|labyrint klassisk labyrint'), 'Den manglende brik én brik mangler'],
    ['BEAT TIME', W('tid at slå'), 'Der er ingen tid at slå.'],
    ['TERMS', W('tre led'), 'Regn med billeder (tre led) til 20'],
    ['RELATIVE', W('ting der flyver'), 'Billedbrikker – Ting der flyver'],
    ['HOSPITAL', W('(?:med|af|på|så mange) sprøjter(?=\\s*(?:$|[.,–:?]))'), 'Billedbrikker med sprøjter'],
    ['WRONG SHEET', W('lege med skygger og former'), 'Kan dit barn lide at lege med skygger og former?', 'type:make-whole'],
    ['K-3', W('K-3'), 'Gratis interaktive K-3-aktiviteter', 'site'],
  ],
  nl: [
    ['FREE', W('helemaal gratis|volledig gratis|alles is gratis|allemaal gratis|hele verzameling[^.]{0,60} is gratis|kost (?:niets|niks)|zonder kosten|(?:print|speel|download)\\p{L}*[^.]{0,50} zo(?: vaak|veel)(?: als)? (?:je|jullie|u) wilt?'), 'Onze hele verzameling met dieren is gratis.', 'site'],
    ['BROKEN', /(?:^|[.!?] )(?:Helemaal|En de pdf is|Het werkblad is)\s*[.,:]|en de pdf is\./u, 'Het blad is klaar en de pdf is.'],
    ['SHEET NAME', W('maak het geheel|maak het beeld heel'), 'Maak het geheel – Meubels'],
    ['HOSPITAL', W('(?:met|van|zoek|zoveel) spuiten(?=\\s*(?:$|[.,–:?]))'), 'Beeldrooster met spuiten'],
    ['FORM', W('speelgoedjes|gereedschappen|(?:alle|de) vruchten op het blad|boswezens|met spullen(?= [–.])'), 'Zoek alle speelgoedjes.'],
    ['DOUBLED', W('gebakjes en gebakjes|stukje één stukje|stukje twee stukjes|doolhof klassiek doolhof'), 'met broodjes en gebakjes en gebakjes'],
    ['ARTICLE', W('dit (?:\\p{L}+ )?(?:beeld|beginner)?s?sudoku'), 'Dit makkelijke sudoku is voor kleuters.'],
    ['WRONG SHEET', W('dit schaduwspel'), 'Vindt jouw kind dit schaduwspel leuk?', 'type:make-whole'],
    ['K-3', W('K-3'), 'gemaakt voor K-3-klassen', 'site'],
  ],
  de: [
    ['FREE', W('(?:völlig|vollständig|komplett|ganz) (?:kostenlos|gratis)|alles (?:ist )?(?:kostenlos|gratis)|kostet nichts|ohne Kosten|kostenlosen Sammlung|ohne zu bezahlen|(?:druck|spiel|lad)\\p{L}*[^.]{0,50} so oft (?:ihr|du|Sie) (?:wollt|willst|wollen|möchtet|möchtest|möchten)'), 'In unserer kostenlosen Sammlung findest du mehr.', 'site'],
    ['BROKEN', /(?:das PDF|die PDF|das Blatt|Arbeitsblatt) ist (?:und|,)|(?:^|[.!?] )(?:Völlig|Ganz)\s*[.,:]/iu, 'Das Blatt kommt mit Lösung, das PDF ist und bleibt.'],
    ['CLASS', W('(?:1|2|3|4) klasse|klasse 1 bis 10', 'u'), 'Accessoires übungen addition klasse 1 bis 10', 'td'],
    ['LOWER NOUN', W('arbeitsblätter|arbeitsblatt|subtraktion|kindergarten|mathe|übungen|rätsel|klasse|vorschule', 'u'), 'Dinosaurier subtraktion bis 10', 't'],
    ['SHEET NAME', W('Passendes Ganzes|Objekte suchen'), 'Passendes Ganzes – Möbel'],
    ['FORM', W('Laufbilder|Springbilder|Tanzbilder|Weingesichter|Velociraptore|Dinge die fliegen'), 'Laufbilder, Springbilder und Tanzbilder'],
    ['WRONG TASK', W('(?:einigt euch auf|legt zusammen|gemeinsam wählt ihr|wählt gemeinsam) (?:einen|den) An(?:laut|fangslaut)'), 'Ihr einigt euch auf einen Anfangslaut.'],
    ['K-3', W('K-3'), 'Ideen für Ihre K-3-Klasse', 'site'],
  ],
  en: [
    ['FREE', W('completely free|all free|everything is free|free to (?:print|play)|(?:plays?|print) (?:it )?online for free|costs? nothing to print|at no charge|(?:print|play|download)[^.]{0,50} as (?:often|many times|many) as you (?:like|want)'), 'The whole collection is completely free.'],
    ['BROKEN', /(?:is|are) (?:and|,|to print)(?= )(?= (?:ready|easy))|(?:^|[.!?] )(?:Completely|Everything is)\s*[.,:]/u, 'The page is and ready to print. Everything is.'],
    ['HOLIDAY', W('christmas|easter|thanksgiving|fourth of july|halloween|valentine', 'u'), 'Count the christmas things.'],
    ['DOUBLED', W('the the|words words'), 'the picture of the the sun'],
    ['LETTER', W('for kindergarten letter [a-z]', 'iu'), 'Beginning Sounds for Kindergarten letter k – Animals', 'td'],
    ['FORM', W('in spot the odd one with|each \\p{L}+ things'), 'look for the odd one in spot the odd one with flowers'],
    ['BRITISH', W('full stops?'), 'Each sentence ends with a full stop.', 'site'],
  ],
  fi: [
    ['FREE', W('täysin (?:ilmai\\p{L}+|maksut\\p{L}+)|kaikki[^.]{0,40} on ilmaista|(?:se )?ei maksa (?:yhtään )?mitään|(?:tulosta|pelaa|lataa)\\p{L}*[^.]{0,50} niin (?:monta kertaa|usein|monta) kuin (?:haluatte|haluat)'), 'Kaikki tehtävät ovat täysin ilmaisia.', 'site'],
    ['BROKEN', /(?:^|[.!?] )(?:Täysin|Tehtävä on|Kaikki on)\s*[.,:]/u, 'Tehtävä on, ja se on valmis.'],
    ['COMPOUND', W('vähennyslasku tehtävi?ä|yhteenlasku tehtävi?ä|enemmän vähemmän tehtävi?ä|yhteen ja vähennyslasku'), 'vähennyslasku tehtäviä – 0–10', 'td'],
    ['SHEET NAME', W('pariton kuva|parittomat? kuvat?'), 'Etsi pariton kuva'],
    ['WRONG SHEET', W('ylärivi\\p{L}*'), 'ylärivin puolikasta, sitten etsitään alhaalta', 'type:make-whole'],
    ['K-3', W('K-3'), 'K-3-luokkaan', 'site'],
  ],
  it: [
    ['FREE', W('(?:tutto|tutta|tutte|tutti)(?: è| sono)? (?:completamente |totalmente )?(?:gratis|gratuit[oaei])|(?:completamente|totalmente|interamente) (?:gratis|gratuit[oaei])|raccolta gratuita|non costa (?:nulla|niente)|senza (?:costi|pagare)|(?:stamp|gioc|scaric)\\p{L}*[^.]{0,50} (?:tutte le|quante) volte (?:che )?vo(?:lete|i|gli)\\p{L}*'), 'Tutta la raccolta: tutte gratuite e pronte.', 'site'],
    ['BROKEN', /(?<!\p{L})è e (?:pronto|pronta|si)(?!\p{L})|(?:^|[.!?] )(?:Tutto è|Completamente)\s*[.,:]/u, 'Il PDF è e pronto da stampare.'],
    ['THEME', W('insetti e scarafaggi|vita oceanica|creature della foresta'), 'Addizioni – Vita oceanica', 'site'],
    ['CON IN', W('con (?:In giro per casa|Al supermercato)', 'u'), 'Addizioni entro il 10 con In giro per casa'],
    ['CALQUE', W('tempi (?:distesi|morbidi|calmi)'), 'con tempi distesi'],
    ['WRONG TASK', W('suono scelto|scegliete insieme un suono(?: iniziale)?'), 'Scegliete insieme un suono iniziale.'],
    ['TOOL WORD', W('apparato'), "Sull'apparato non c'è niente da leggere.", 'site'],
    ['K-3', W('K-3'), 'classi K-3', 'site'],
  ],
  es: [
    ['FREE', W('completamente grat(?:is|uit[oa]s?)|totalmente grat(?:is|uit[oa]s?)|todo es gratis|tod[oa]s (?:son )?grat(?:is|uit[oa]s)|no cuesta nada|sin (?:costo|pagar)|(?:imprim|jueg|jug|descarg)\\p{L}*[^.]{0,50} (?:cuantas|tantas) veces (?:como )?(?:quieran?|quieras)'), 'Es completamente gratis.', 'site'],
    ['BROKEN', /(?:hoja|ficha|PDF|actividad) es\s*[:.,]|(?:^|[.!?] )Completamente\s*[.,:]/u, 'La hoja es: puedes imprimir el PDF.'],
    ['SHEET NAME', W('Imagen-Número'), 'Flores Imagen-Número restas con dibujos'],
    ['OLD NAME', W('busca los objetos para|encuentra el diferente'), 'Encuentra el diferente con Accesorios', 'type:find-odd'],
    ['CROSS OUT', W('Tachar', 'u'), 'Criaturas del bosque Tachar (2)', 't'],
    ['CON EN', W('(?:con|de) (?:En el supermercado|Alrededor de la casa)', 'u'), 'Mapa del tesoro de En el supermercado'],
    ['FORM', W('las (?:Oficina|Panadería|Campamento)', 'u'), 'las Panadería se esconden'],
    ['K-3', W('K-3'), 'aulas K-3', 'site'],
  ],
  pt: [
    ['FREE', W('(?:totalmente|completamente) (?:grátis|gratuit[oa]s?)|tod[oa]s(?: são)? (?:grátis|gratuit[oa]s)|tudo (?:é )?(?:grátis|gratuito)|coleção[^.]{0,60} é (?:grátis|gratuita)|cada folha é grátis|não custa nada|de graça|sem (?:custo|pagar)|(?:imprim|baix)\\p{L}*[^.]{0,50} quantas vezes (?:quiser(?:em)?)'), 'Todas as atividades são grátis, todas gratuitas.', 'site'],
    ['BROKEN', /(?:totalmente|folha é|atividade é)\s*[:.,]|\bé, para imprimir/u, 'A atividade é, para imprimir.'],
    ['CLASS', W('[1-5]o? ano'), 'Pássaros adição 1 ano', 'td'],
    ['THEME', W('vegetais'), 'Ligue as imagens – Vegetais', 'site'],
    ['BEAT TIME', W('tempos? para bater'), 'sem tempo para bater'],
    ['CALQUE', W('tempos calmos|se pertencem'), 'Duas partes que se pertencem'],
    ['K-3', W('K-3'), 'crianças de K-3', 'site'],
  ],
  fr: [
    ['FREE', W("(?:entièrement|totalement|complètement) gratuit(?:e|s|es)?|tout est gratuit|toutes gratuites|(?:toute|notre) (?:la |notre )?collection[^.]{0,60} est gratuite|(?<!perdre )ne coûte rien|sans (?:frais|rien payer)|(?:imprim|jou|télécharg)\\p{L}*[^.]{0,50} (?:autant de fois|aussi souvent) que (?:vous|tu) (?:voulez|veux|souhait\\p{L}+)"), 'Toute la collection avec les animaux est gratuite.', 'site'],
    ['BROKEN', /(?:fiche|activité|collection|PDF) est\s*[:.,]|(?:^|[.!?] )(?:Entièrement|Totalement)\s*[.,:]/u, 'Cette fiche est, comme les autres.'],
    ['THEME', W('vie océanique'), 'Vie océanique pour la maternelle', 'site'],
    ['DOUBLED', W('pièce manquante (?:une|deux) pièces?'), 'Pièce manquante une pièce manque'],
    ['BEAT TIME', W('temps à battre'), 'Aucun temps à battre'],
    ['SHEET NAME', W("l'image sans paire"), "Trouve l'image sans paire"],
    ['BARE THEME', W('avec (?:activités|métiers|mains|oiseaux|animaux|fleurs|fruits)(?=,)|(?:passez à|cap avec|essayez aussi) (?:activités|métiers|mains|oiseaux|animaux|fleurs|fruits)'), 'ou passez à oiseaux'],
    ['TU VOUS', W("ton enfant aime[^?]{0,120}\\? essayez"), 'Ton enfant aime observer ? Essayez la suite.'],
    ['GENDER', W('(?:accessoires|produits) incomplètes|(?:cadeaux|insectes) à moitié dessinées|les celles'), 'les accessoires incomplètes'],
    ['K-3', W('K-3'), 'une classe K-3', 'site'],
  ],
};
/** Words that are right where they stand (another meaning), checked by hand: [locale, pattern name, slug or "file key"]. */
const RIGHT = new Set(require('./landing-wording-right.json'));
const FIELDS = ['title', 'h1', 'eyebrow', 'metaDescription', 'p1', 'p2', 'p3'];
const inField = (where, f) => !where || where === 'site' || where.startsWith('type:') || (where.includes('t') && f === 'title') || (where.includes('d') && f === 'metaDescription');

/** One landing page. */
function wordingFindings(loc, x) {
  const out = []; const c = x.coordinate || {}; const mode = `${c.type || ''}/${c.mode || ''}`;
  const texts = FIELDS.filter((f) => typeof x[f] === 'string').map((f) => [f, x[f]]);
  (x.faq || []).forEach((q, i) => { for (const k of ['q', 'a']) if (typeof q[k] === 'string') texts.push([`faq.${i}.${k}`, q[k]]); });
  (x.carousel || []).forEach((q, i) => { if (typeof q.label === 'string') texts.push([`carousel.${i}`, q.label]); });
  for (const [f, s] of texts) for (const [name, re, , where] of [...ALL, ...L[loc]]) {
    if (!inField(where || '', f) || (where && where.startsWith('type:') && !mode.includes(where.slice(5)))) continue;
    const m = s.match(re); if (m && !RIGHT.has(`${loc} ${name} ${x.slug}`)) out.push(`${f} ${name} "${m[0]}" | ${s.slice(Math.max(0, m.index - 50), m.index + 60)}`);
  }
  return out;
}
/** Texts that say what one tool or plan holds ("in this tool everything is free: both depths, the three posts"): checked against the tiers by hand. */
const TIERS = /^messages\/tool-content\/|^content\/maker-landings\/|(pricingPage|homepageV4\.close)\.|topicFaq\.overrides\.spring\.1\.a/;
/** Any other text of the site: only the rows marked 'site'. */
function siteFindings(loc, key, s) {
  return L[loc].filter((r) => r[3] === 'site' && !(r[0] === 'FREE' && TIERS.test(key)) && r[1].test(s) && !RIGHT.has(`${loc} ${r[0]} ${key}`)).map((r) => `${r[0]} "${s.match(r[1])[0]}" | ${s.slice(Math.max(0, s.match(r[1]).index - 50), s.match(r[1]).index + 60)}`);
}
/** Puts every wrong line into an otherwise empty page, in every field where it is forbidden. */
function wordingPoison() {
  const missed = []; let n = 0;
  for (const loc of Object.keys(L)) for (const [name, , bad, where] of [...ALL, ...L[loc]]) {
    const w = where || ''; const mode = w.startsWith('type:') ? w.slice(5) : 'x';
    for (const f of FIELDS.filter((g) => inField(w, g))) { n += 1; if (!wordingFindings(loc, { slug: 'poison', coordinate: { type: 'x', mode }, [f]: bad }).some((r) => r.startsWith(`${f} ${name} `))) missed.push(`${loc} ${f} ${name}: ${bad}`); }
    if (w === 'site') { n += 1; if (!siteFindings(loc, 'poison', bad).length) missed.push(`${loc} site ${name}: ${bad}`); }
  }
  return [n, missed];
}
module.exports = { wordingFindings, siteFindings, wordingPoison };
