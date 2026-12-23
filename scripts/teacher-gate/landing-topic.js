/**
 * A worksheet page may only promise what its worksheet has: topic, class and number range (used by free-texts-gate.js, kind TOPIC).
 *
 *   topicFindings(loc, landing)  -> ['topic: fractions in title', 'class 5 in title, the sheet is for 1', 'range 20 in title, the sheet stays within 10', ...]
 *
 * WORDS    what a title, heading or description may not name, by kind of worksheet (coordinate.type, or type/mode)
 * CLASS    the class words of each country; the class named must be the class of the sheet (one class beside it is right for the later sheet kinds,
 *          "groep 4-5", as long as the page's own heading does not say another one)
 * RANGE    landing-ranges.json: the number range (10, 20, 100) each group of calculation sheets really uses, counted from the decks; the
 *          sheets that differ from their group are listed one by one. A new calculation sheet needs no entry when it is like its group.
 */
'use strict';
const RANGES = require('./landing-ranges.json');

const CALC = /^(addition|subtraction|math-puzzle|math-worksheet|code-addition)$/;
const PICTURE = /^(shadow-match|find-objects|find-and-count|odd-one-out|grid-match|missing-pieces|big-small|more-less|pattern-worksheet|pattern-train|picture-path|picture-sort|bingo|sudoku|matching|word-guess|word-scramble|wordsearch|crossword|prepositions|alphabet-train|treasure-hunt)$/;

/** Topics by language. fraction / times / decimal / method = written method, plus / minus = the other operation. */
const T = {
  en: { fraction: /\bfractions?\b/i, times: /\bmultipl(y|ication|ying)|\btimes tables?\b/i, division: /\bdivi(de|sion|ding)\b/i, decimal: /\bdecimals?\b/i, method: /\b(with (regrouping|borrowing|carrying)|number line|ten frame|base ten|word problems?|bingo|color code|coloring)\b/i, plus: /\baddition\b/i, minus: /\bsubtraction\b/i, script: /\b(cursive|urdu|tracing)\b/i, foreign: /\b(for (2|3) year olds|for toddlers)\b/i },
  de: { fraction: /\bbr(u|ü)ch(e|en|rechnung|rechnen)?\b/i, times: /\bmultiplikation|\beinmaleins|\bmalnehmen/i, division: /\bdivision|\bgeteilt/i, decimal: /\bdezimal|\bkommazahl/i, method: /\b(halb)?schriftliche?\b|\bmit zehnerübergang|zahlenstrahl|rechengeschichte|verliebte zahlen/i, plus: /\baddition\b/i, minus: /\bsubtraktion\b/i, script: /handlettering|buchstabensalat|schreiben\b/i, foreign: /frau locke|zaubereinmaleins|gymnasium/i },
  sv: { fraction: /(^|\s)bråk/i, times: /multiplikation|gångertabell/i, division: /\bdivision/i, decimal: /decimaltal/i, method: /uppställning|\bmed (tiotalsövergång|växling)|upprepad/i, plus: /\baddition/i, minus: /\bsubtraktion/i, script: /skrivstil/i },
  no: { fraction: /\bbrøk/i, times: /multiplikasjon|gangetabell/i, division: /\bdivisjon/i, decimal: /desimaltall/i, method: /oppstil(t|ling)|\bmed (tierovergang|låning)|gjentatt/i, plus: /\baddisjon/i, minus: /\bsubtraksjon/i, script: /løkkeskrift/i },
  nl: { fraction: /\bbreuk/i, times: /vermenigvuldig|\btafels? van\b|\bkeersommen/i, division: /\bdeelsom|\bdelen door\b/i, decimal: /kommagetal/i, method: /\bcijferend|onder elkaar|staartdeling/i, script: /schrijfletter/i },
  da: { fraction: /\bbrøk/i, times: /multiplikation|gangetabel/i, division: /\bdivision/i, decimal: /decimaltal/i, method: /schriftliche|rechenstrategien|tauschaufgaben|kopfrechnen/i, plus: /\baddition/i, minus: /\bsubtraktion/i, foreign: /(^|\s)(arbeitsblätter|übungen|bis [12]0|klasse \d+ spiele)\b/i },
  fi: { fraction: /murtolu/i, times: /kertolasku|kertotaulu/i, division: /jakolasku/i, decimal: /desimaali/i, method: /allekkain/i, plus: /yhteenlasku|yhteen ja/i, minus: /vähennyslasku/i, script: /kaunokirjoitus/i },
  it: { fraction: /\bfrazion/i, times: /moltiplicazion|\btabelline/i, division: /\bdivision/i, decimal: /\bdecimal/i, method: /linea dei numeri|\bripetuta\b|proprietà (associativa|commutativa|invariantiva)|in colonna/i, plus: /\baddizion/i, minus: /\bsottrazion/i, script: /\bcorsivo/i, foreign: /maestra (anita|mile)|pianetabambini|raffaello|professioni sanitarie|\bautismo/i },
  es: { fraction: /\bfraccion/i, times: /multiplicaci|tablas? de multiplicar/i, division: /\bdivisi[oó]n/i, decimal: /\bdecimal/i, method: /\bresta llevando|recta numérica/i, plus: /(^|[^\p{L}])sumas?(?!\p{L})/iu, minus: /\brestas?\b/i, script: /cursiva|sopa de letras/i, foreign: /fichas chinas/i },
  pt: { fraction: /\bfraç/i, times: /multiplicação|\btabuada/i, division: /\bdivisão/i, decimal: /\bdecima(l|is)/i, method: /\bcom reserva|números inteiros|formas geométricas|sequência numérica/i, plus: /(^|\s)adiç|\bsoma\b/i, minus: /\bsubtraç/i, script: /letra cursiva|caça[- ]palavras|\bvogais\b/i, foreign: /tudo ?sala ?de ?aula|novo espaço|\beja\b|\bem word\b/i },
  fr: { fraction: /\bfractions?\b/i, times: /multiplication|tables? de \d/i, division: /\bdivision/i, decimal: /décima(l|ux)/i, method: /\b(addition|soustraction) (posée|écrite)|\bavec retenue/i, plus: /\baddition/i, minus: /\bsoustraction/i, script: /\bcursive/i, foreign: /bout de gomme|\bmemory\b/i },
};
/** What each kind of worksheet does not have. The script words are only looked for where they were wrong: find-the-letter and calculation sheets. */
const NOT = (type, mode) => {
  if (CALC.test(type)) return ['fraction', 'times', 'division', 'decimal', 'method', 'foreign', ...(type === 'addition' || type === 'code-addition' ? ['minus'] : type === 'subtraction' ? ['plus'] : [])];
  if (type === 'alphabet-train') return ['fraction', 'times', 'division', 'decimal', 'plus', 'minus', 'script', 'foreign'];
  if (PICTURE.test(type)) return ['fraction', 'times', 'division', 'decimal', 'plus', 'minus', 'foreign'];
  return [];
};
/** Three picture sheets whose pages described another sheet: pictures without a partner, two halves of one picture, first letters. */
const JOB = {
  'find-objects/find-odd': { en: /hidden objects|spot[- ]the[- ]difference/i, de: /versteckte/i, sv: /hitta sakerna/i, no: /finn forskjell|finn tingene/i, nl: /vreemde eend|zoek de dingen/i, da: /der er anderledes|find tingene/i, fi: /etsi erilainen|etsi esineet/i, it: /oggetti nascosti/i, es: /objetos escondidos/i, pt: /diferenças|ache o que pedimos/i, fr: /différences|objets cachés/i },
  'shadow-match/make-whole': { en: /\bshadows?\b/i, de: /schatten/i, sv: /skugg/i, no: /skygge/i, nl: /schaduw/i, da: /skygge/i, fi: /varjo/i, it: /\bombr[ae]\b/i, es: /\bsombras?\b/i, pt: /\bsombras?\b/i, fr: /\bombres?\b/i },
  'find-and-count/letter-spotting': { en: /\bcount\b/i, de: /\bzähle/i, sv: /\bräkna/i, no: /\btell(e)?\b/i, nl: /\btel ze\b/i, da: /\btæl/i, fi: /\blaske\b/i, it: /\bconta(re)?\b/i, es: /\bcuenta\b|\bcontar\b/i, pt: /\bconte\b|\bcontar\b/i, fr: /\bcompte/i },
};

const CLASS = {
  en: [/\bgrade (\d)\b/gi, /\b(\d)(?:st|nd|rd|th)[ -]grade/gi, /\b(first|second|third|fourth|fifth)[ -]grade/gi], de: [/\b(\d+)\.? ?klasse\b/gi, /\bklasse (\d+)\b/gi], sv: [/(?:^|[^\p{L}])åk (\d)/giu, /(?:^|[^\p{L}])årskurs (\d)/giu], no: [/\b(\d+)\.? trinn/gi], nl: [/\bgroep (\d)/gi],
  da: [/\b(\d)\.? klasse/gi, /\bklasse (\d)/gi], fi: [/\b(\d)\. ?luok/gi], it: [/\b(prima|seconda|terza|quarta|quinta)(?= (?:elementare|classe|primaria|media)\b)/gi, /\bclasse (prima|seconda|terza|quarta|quinta|\d)/gi], es: [/\b(primer|segundo|tercer|cuarto|quinto|sexto) grado/gi, /\b(primero|segundo|tercero|\d) (?:de )?primaria/gi],
  pt: [/\b(\d+)(?:[ºo°]|) ano\b/gi], fr: [/\b(CP|CE1|CE2|CM1|CM2)\b/gi],
};
const NR = { first: 1, second: 2, third: 3, fourth: 4, fifth: 5, prima: 1, seconda: 2, terza: 3, quarta: 4, quinta: 5, primer: 1, primero: 1, segundo: 2, tercer: 3, tercero: 3, cuarto: 4, quinto: 5, sexto: 6, cp: 1, ce1: 2, ce2: 3, cm1: 4, cm2: 5 };
const classes = (loc, s) => { const r = new Set(); for (const re of CLASS[loc]) for (const m of s.matchAll(re)) r.add(NR[m[1].toLowerCase()] ?? Number(m[1])); return [...r]; };
/** The class of a sheet from its level: "grade-2", "3-trinn", "ce1", "classe-prima", "primer-grado"; before school = 0. */
const classOf = (level) => { if (!level) return null; const n = String(level).match(/\d+/); if (NR[level]) return NR[level]; if (n) return Number(n[0]); for (const w of level.split('-')) if (NR[w]) return NR[w]; return 0; };

const RANGE = {
  en: /\b(?:within|up to) (10|20|100|1,?000)\b/gi, de: /\b(?:bis|zahlenraum) (10|20|100|1000)\b/gi, sv: /\b0–(10|20|100|1000)\b/g, no: /\btil (10|20|100|1000)\b/g, nl: /\btot (10|20|100|1000)\b/g, da: /\btil (10|20|100|1000)\b/g,
  fi: /\b0–(10|20|100|1000)\b/g, it: /\bentro il (10|20|100|1000)\b/g, es: /\bhasta (10|20|100|1000)\b/g, pt: /(?:^|\s)até (10|20|100|1000)\b/g, fr: /\bjusqu'à (10|20|100|1000)\b/g,
};
const rangeKey = (loc, c) => [loc, c.type, c.mode || '', c.level].join('/');
const rangeOf = (loc, x) => RANGES.except[`${loc}/${x.canonicalDeckSlug || x.slug}`] ?? RANGES.group[rangeKey(loc, x.coordinate)] ?? 0;

/** English theme names left in the descriptions of the other languages. */
const ENGLISH = /(^|[.,] )(at the supermarket|birds 2|body parts|desserts and sweets|farm animals|forest creatures|insects and bugs|kitchen tools|ocean life|post office|reptiles and amphibians|things that fly|zoo animals|around the house)(?=[,.]|$)/i;

const FIELDS = ['title', 'h1', 'metaDescription'];
function topicFindings(loc, x) {
  const c = x.coordinate; if (!c || !c.type) return [];
  const out = []; const level = classOf(c.level);
  const job = (JOB[`${c.type}/${c.mode}`] || {})[loc];
  for (const f of FIELDS) {
    const s = x[f]; if (!s) continue;
    for (const k of NOT(c.type, c.mode)) { const re = T[loc][k]; const m = re && s.match(re); if (m) out.push(`${f}: "${m[0].trim()}" on a ${c.type} sheet`); }
    const j = job && s.match(job); if (j) out.push(`${f}: "${j[0]}" on a ${c.type}/${c.mode} sheet`);
    const named = classes(loc, s);
    if (level !== null && c.level !== 'language-beginner') for (const n of named) {
      const early = level === 0; const strict = CALC.test(c.type) || (PICTURE.test(c.type) && !early);
      if (named.includes(level) && Math.abs(n - level) === 1) continue; // "du CP au CE1"
      if (strict ? n !== level : Math.abs(n - (early && loc === 'nl' ? 2 : early ? 1 : level)) > 1) out.push(`${f}: class ${n}, the sheet is for ${c.level}`);
    }
    if (CALC.test(c.type)) { const r = rangeOf(loc, x); if (r) for (const m of s.matchAll(RANGE[loc])) if (Number(m[1].replace(',', '')) !== r) out.push(`${f}: numbers to ${m[1]}, the sheet stays within ${r}`); }
    if (/\{[A-Za-z_]+\}| (de|con|com|di|mit|med|met) null\b/.test(s)) out.push(`${f}: an unfilled slot`);
  }
  const e = loc !== 'en' && !/engl|angl|ingl|engels/i.test(x.metaDescription || '') && (x.metaDescription || '').match(ENGLISH); if (e) out.push(`metaDescription: English "${e[2]}"`);
  for (const f of ['p1', 'p2', 'p3']) if (/\{[A-Z_a-z]+\}| (de|con|com|di) null\b/.test(x[f] || '')) out.push(`${f}: an unfilled slot`);
  return out;
}

/** One untrue page of every kind in every language; each must be caught, and the true page must pass. */
const SAMPLE = {
  en: { level: 'grade-1', ok: 'Addition within 10 – Grade 1', fraction: 'Addition of fractions', times: 'Multiplication worksheets', other: 'Subtraction with pictures', cls: 'Addition for grade 4', range: 'Addition within 100' },
  de: { level: '1-klasse', ok: 'Addition bis 10 – 1. Klasse', fraction: 'Addition Brüche', times: 'Multiplikation üben', other: 'Subtraktion mit Bildern', cls: 'Addition 4. Klasse', range: 'Addition bis 100' },
  sv: { level: 'åk-1', ok: 'Addition 0–10 – Åk 1', fraction: 'Addition med bråk', times: 'Multiplikation med bilder', other: 'Subtraktion med bilder', cls: 'Addition åk 4', range: 'Addition 0–100' },
  no: { level: '1-trinn', ok: 'Addisjon til 10 – 1. trinn', fraction: 'Addisjon med brøk', times: 'Multiplikasjon med bilder', other: 'Subtraksjon med bilder', cls: 'Addisjon 5. trinn', range: 'Addisjon til 100' },
  nl: { level: 'groep-3', ok: 'Optellen tot 10 – groep 3', fraction: 'Breuken optellen', times: 'Vermenigvuldigen met plaatjes', other: 'Cijferend optellen', cls: 'Optellen groep 7', range: 'Optellen tot 100' },
  da: { level: '1-klasse', ok: 'Addition til 10 – 1. klasse', fraction: 'Addition med brøker', times: 'Multiplikation med billeder', other: 'Subtraktion med billeder', cls: 'Addition 4. klasse', range: 'Addition til 100' },
  fi: { level: '1-luokka', ok: 'Yhteenlasku 0–10 – 1. luokka', fraction: 'Murtolukujen yhteenlasku', times: 'Kertolasku kuvilla', other: 'Vähennyslasku kuvilla', cls: 'Yhteenlasku 4. luokka', range: 'Yhteenlasku 0–100' },
  it: { level: 'classe-prima', ok: 'Addizioni entro il 10 – classe prima', fraction: 'Addizioni di frazioni', times: 'Moltiplicazioni con le immagini', other: 'Sottrazioni con le immagini', cls: 'Addizioni classe quarta', range: 'Addizioni entro il 100' },
  es: { level: 'primer-grado', ok: 'Sumas hasta 10 para primer grado', fraction: 'Suma de fracciones', times: 'Multiplicaciones con dibujos', other: 'Restas con dibujos', cls: 'Sumas para cuarto grado', range: 'Sumas hasta 100' },
  pt: { level: '1-ano', ok: 'Adição até 10 – para o 1º ano', fraction: 'Adição de frações', times: 'Tabuada de adição', other: 'Subtração com imagens', cls: 'Adição 6 ano', range: 'Adição até 100' },
  fr: { level: 'cp', ok: "Addition jusqu'à 10 – CP", fraction: 'Addition de fractions', times: 'Multiplication en images', other: 'Soustraction en images', cls: 'Addition CM2', range: "Addition jusqu'à 100" },
};
const JOBTEXT = {
  en: ['Spot the hidden objects', 'Match the shadow', 'Find and count'], de: ['Suche die versteckten Objekte', 'Schatten zuordnen', 'Suche und zähle'], sv: ['Hitta sakerna i bilden', 'Para ihop med rätt skugga', 'Hitta och räkna'], no: ['Finn forskjellen', 'Finn riktig skygge', 'Finn og tell'],
  nl: ['Zoek de vreemde eend', 'Zoek de schaduw', 'Zoek de plaatjes en tel ze'], da: ['Find det, der er anderledes', 'Find den rigtige skygge', 'Find og tæl'], fi: ['Etsi erilainen', 'Yhdistä varjot', 'Etsi ja laske'], it: ['Trova gli oggetti nascosti', "Trova l'ombra", 'Cerca e conta'],
  es: ['Busca los objetos escondidos', 'Busca la sombra', 'Busca y cuenta'], pt: ['Ache as diferenças', 'Ache a sombra', 'Ache e conte'], fr: ['Trouve les différences', "Relie l'image à son ombre", 'Cherche et compte'],
};
/** -> [number of cases, texts that were not caught or wrongly caught] */
function topicPoison() {
  let n = 0; const bad = [];
  for (const loc of Object.keys(SAMPLE)) {
    const s = SAMPLE[loc]; const page = (title, type = 'addition', mode = 'image-image', extra = {}) => ({ slug: 'poison', coordinate: { type, mode, level: s.level }, title, ...extra });
    const run = (what, x, want) => { n++; RANGES.except[`${loc}/poison`] = 10; const got = topicFindings(loc, x).length > 0; delete RANGES.except[`${loc}/poison`]; if (got !== want) bad.push(`${loc} ${what}`); };
    run('ok', page(s.ok), false);
    for (const k of ['fraction', 'times', 'other', 'cls', 'range']) for (const f of FIELDS) run(`${k} ${f}`, { ...page(s.ok), [f]: s[k] }, true);
    ['find-objects/find-odd', 'shadow-match/make-whole', 'find-and-count/letter-spotting'].forEach((k, i) => run(k, page(JOBTEXT[loc][i], ...k.split('/')), true));
    run('slot', page(s.ok, 'addition', 'image-image', { p3: 'x {N_PL} y' }), true);
    if (loc !== 'en') run('english words', page(s.ok, 'addition', 'image-image', { metaDescription: `${s.ok}. x, around the house, y` }), true);
    for (const w of [T[loc].foreign].filter(Boolean)) run('foreign', page({ en: 'Addition for 3 year olds', de: 'Addition Frau Locke', da: 'Addition übungen', it: 'Addizioni maestra anita', es: 'Sumas fichas chinas', pt: 'Adição tudo sala de aula', fr: 'Addition bout de gomme' }[loc]), true);
  }
  return [n, bad];
}
module.exports = { topicFindings, topicPoison };
