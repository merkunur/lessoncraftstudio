'use strict';
/**
 * What the programs of the teaching products (units, checks, substitute lessons, curriculum pages, reader hubs, teacher files)
 * must know of a language, in ONE place (2026-12-28: Danish, Italian, Mexican Spanish, Brazilian Portuguese). The seven
 * languages before them keep their entries in the programs; a program puts `...each('free')` beside them, so a new language is
 * one entry here, one in scripts/assessments/lib/lang.js (its checks) and its files of strings.
 *
 *   free         a word that offers something for nothing: never near a product (a download is metered)
 *   claim        "approved by", "recommended by" …: our pages match a curriculum, nobody has approved them
 *   not          the word of the hub note that says the pages are NOT the ministry's
 *   week         how a description names a unit's length: re (group 1 = the number), say(n), mention (any length in weeks)
 *   wholeYear    a plan that would claim to fill the school year (the KIND of plan, "årsplan", stays allowed)
 *   pageForAll   what the pages call the sheet everybody gets (a week lesson never gives its answers)
 *   gradeTail    a grade inside the name of an activity, prepositions: the words before it; both go when a lesson names it
 *   holiday      the holiday words of the addresses of its pages (no sub lesson hands such a page out; a unit takes it last)
 *   seasonWords  the season words of the addresses of its pages
 *   year         the school year: first month, number of weeks, and which of its weeks lie in which month (see below)
 *   heading      how a lesson prints the heading its goal stands under, where the document prints it in capitals or with
 *                more than a lesson needs (BNCC: "LINGUAGENS – LÍNGUA PORTUGUESA, 1º ano")
 *   south        true: December to February is summer
 *   capitals     grades whose first reading is in capitals (stampato maiuscolo, letra bastão): the default of the check cards
 *                there (scripts/assessments/build-checks.js, list `capitals`)
 *   poison       a sentence that breaks each rule: the self-tests of the gates speak the language they prove
 *
 * THE SCHOOL YEAR. Weeks are school weeks counted from the first day (holidays are no weeks), so "week 12" is a month of its
 * own in each country: Danish week 12 is November, Brazilian week 12 is April. `months` gives the span of each month; the
 * dates differ by region and year, so a span is right to about a week and the pages never print a date.
 */
const W = (words, flags = 'iu') => new RegExp('(?<!\\p{L})(?:' + words + ')(?!\\p{L})', flags);
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const SEASONS = { winter: ['December', 'January', 'February'], spring: ['March', 'April', 'May'], summer: ['June', 'July', 'August'], autumn: ['September', 'October', 'November'] };
const ACROSS = { winter: 'summer', spring: 'autumn', summer: 'winter', autumn: 'spring' };

const LANGUAGES = {
  da: {
    free: W('gratis|omkostningsfri\\p{L}*|vederlagsfri\\p{L}*|uden (?:beregning|betaling)'),
    claim: '(?<![\\p{L}])(?:godkendt|anbefalet|certificeret|kvalitetssikret|autoriseret) af(?![\\p{L}])',
    not: W('ikke'),
    week: { re: /\bover (\d+) uger?(?!\p{L})/iu, say: (n) => 'over ' + n + (n === 1 ? ' uge' : ' uger'), mention: /(?:\d|(?<!\p{L})(?:en|to|tre|fire|fem|seks|syv|otte|ni|ti)) uger?(?!\p{L})/iu },
    wholeYear: /(?<!ikke et )(?<!ikke hele )(?<!ikke det )(?<!\p{L})(?:hele|helt|fuldt|komplet) (?:skoleåret|skoleår|året|år)(?!\p{L})/iu,
    pageForAll: /ark(?:et)? (?:for|til) alle|fælles ark/iu,
    gradeTail: '(?:[0-9]\\. ?(?:(?:og|-|–|til) ?[0-9]\\. ?)?klasse|børnehaveklassen?|børnehaven?|indskoling(?:en)?|skolestart(?:en)?)', prepositions: 'i|til|for|fra',
    holiday: ['jul', 'juleaften', 'juletrae', 'julemand', 'paske', 'paskeaeg', 'valentinsdag', '4-juli', 'thanksgiving', 'halloween', 'fastelavn', 'grundlovsdag', 'sankt-hans', 'lucia', 'mors-dag', 'fars-dag', 'nytar', 'mortensaften'],
    seasonWords: { winter: ['vinter'], spring: ['forar'], summer: ['sommer'], autumn: ['efterar'] },
    year: { first: 'August', weeks: 40, months: { August: [1, 3], September: [4, 7], October: [8, 11], November: [12, 15], December: [16, 18], January: [19, 22], February: [23, 25], March: [26, 29], April: [30, 32], May: [33, 36], June: [37, 40] } },
    capitals: [],
    poison: { say: '»Kig på jeres ark: Her er den første linje.«', first: 'Lav den første linje på tavlen sammen med klassen, og lad så eleverne arbejde videre selv.', stuck: 'Vis den første linje en gang til, og lav den næste sammen med eleven.', picture: ' Peg på hvalrossen, en hvalros.', all: ' Svarene på arket til alle: 3 og 4.', free: ' Arket er gratis.', year: ' for hele skoleåret', weeks: ' over 19 uger', claim: ' Godkendt af Børne- og Undervisningsministeriet.', yes: 'Siderne viser, hvilke lektioner der hører til hvilke mål.' },
  },
  it: {
    free: W('gratis|gratuit[oaie]|gratuitamente|senza pagare'),
    claim: '(?<![\\p{L}])(?:approvat|validat|certificat|raccomandat|consigliat|riconosciut|autorizzat)[oaie] da(?:l|lla|llo|i|gli|lle)?(?![\\p{L}])|(?<![\\p{L}])(?:approvat|validat|certificat|raccomandat|riconosciut)[oaie] dall[’\']',
    not: W('non'),
    week: { re: /\b(?:di|in|per) (\d+) settiman[ae](?!\p{L})/iu, say: (n, t) => ((/\b(di|in|per) \d+ settiman/iu.exec(t || '') || [])[1] || 'di') + ' ' + n + (n === 1 ? ' settimana' : ' settimane'), mention: /(?:\d|(?<!\p{L})(?:una|due|tre|quattro|cinque|sei|sette|otto|nove|dieci)) settiman[ae](?!\p{L})/iu },
    wholeYear: /(?<!non )(?<!non copre )(?<!non per )(?<!\p{L})(?:tutto l[’']anno|l[’']intero anno|(?:un )?anno (?:scolastico )?(?:intero|completo))(?!\p{L})/iu,
    pageForAll: /scheda (?:comune|per tutti|di tutti)/iu,
    gradeTail: '(?:class[ei] (?:prim[ae]|second[ae]|terz[ae]|quart[ae]|quint[ae]|[1-5][ªa°]?)(?: (?:e|-|–) (?:prima|seconda|terza|quarta|quinta))?(?: (?:elementare|primaria))?|(?:prima|seconda|terza) (?:elementare|primaria)|scuola (?:dell[’\'\u2019]infanzia|primaria)|infanzia|prescolare)', prepositions: 'in|per la|per l[’\']|per|alla|della|nella|la|dalla',
    holiday: ['natale', 'albero-di-natale', 'babbo-natale', 'pasqua', 'uova-di-pasqua', 'san-valentino', 'halloween', '4-luglio', 'giorno-del-ringraziamento', 'ringraziamento', 'carnevale', 'befana', 'epifania', 'festa-della-mamma', 'festa-del-papa', 'capodanno', 'ognissanti', 'santa-lucia'],
    seasonWords: { winter: ['inverno'], spring: ['primavera'], summer: ['estate'], autumn: ['autunno'] },
    year: { first: 'September', weeks: 34, months: { September: [1, 3], October: [4, 7], November: [8, 11], December: [12, 14], January: [15, 18], February: [19, 22], March: [23, 26], April: [27, 29], May: [30, 33], June: [34, 34] } },
    capitals: ['K', '1'],
    poison: { say: '«Guardate la vostra scheda: questa è la prima riga.»', first: 'Fate la prima riga alla lavagna con tutta la classe, poi lasciate che i bambini continuino da soli.', stuck: 'Mostrate ancora una volta la prima riga e fate la seguente insieme al bambino.', picture: ' Indicate il tricheco.', all: ' Le risposte della scheda per tutti: 3 e 4.', free: ' La scheda è gratuita.', year: ' per tutto l’anno', weeks: ' di 19 settimane', claim: ' Approvata dal Ministero.', yes: 'Le pagine collegano le lezioni agli obiettivi.' },
  },
  es: {
    free: W('gratis|gratuit[oa]s?|gratuitamente|sin costo|sin pagar|regalad[oa]s?'),
    claim: '(?<![\\p{L}])(?:aprobad|avalad|certificad|validad|recomendad|autorizad|respaldad)[oa]s? por(?![\\p{L}])',
    not: W('no'),
    week: { re: /\b(?:de|en|para) (\d+) semanas?(?!\p{L})/iu, say: (n, t) => ((/\b(de|en|para) \d+ semana/iu.exec(t || '') || [])[1] || 'de') + ' ' + n + (n === 1 ? ' semana' : ' semanas'), mention: /(?:\d|(?<!\p{L})(?:una|dos|tres|cuatro|cinco|seis|siete|ocho|nueve|diez)) semanas?(?!\p{L})/iu },
    wholeYear: /(?<!no cubre )(?<!no para )(?<!\p{L})(?:todo el (?:año|ciclo)|(?:el |un )?(?:año|ciclo) (?:escolar )?(?:completo|entero))(?!\p{L})/iu,
    pageForAll: /hoja (?:común|para todos|de todos|para todo el grupo)/iu,
    gradeTail: '(?:(?:[1-6]\\.?[ºo°] ?(?:grado|año)?|primer(?:o)?|segundo|tercer(?:o)?|cuarto)(?: grado)?(?: de)? ?(?:primaria|preescolar)|[1-6]\\.?[ºo°] ?grado|(?:primer|segundo|tercer|cuarto) grado|grado [1-6]|3er grado|preescolar|kínder|(?:educación )?infantil|primaria)', prepositions: 'de|en|para|del|desde',
    holiday: ['navidad', 'arbol-de-navidad', 'pascua', 'huevos-de-pascua', 'san-valentin', 'halloween', '4-de-julio', 'dia-de-accion-de-gracias', 'accion-de-gracias', 'dia-de-muertos', 'dia-de-las-madres', 'dia-del-padre', 'dia-de-reyes', 'reyes-magos', 'ano-nuevo', 'posadas', 'dia-de-la-independencia', 'dia-del-nino'],
    seasonWords: { winter: ['invierno'], spring: ['primavera'], summer: ['verano'], autumn: ['otono'] },
    heading: (t) => t.replace(/ — (?=Fase \d)/, ', '),
    // 185 days of class = 37 full weeks (calendario SEP 2026-2027: 31 August to 9 July)
    year: { first: 'August', weeks: 37, months: { August: [1, 1], September: [1, 4], October: [5, 8], November: [9, 12], December: [13, 15], January: [16, 18], February: [19, 22], March: [23, 25], April: [26, 29], May: [30, 32], June: [33, 36], July: [37, 37] } },
    capitals: [],
    poison: { say: '“Miren su hoja: esta es la primera línea”.', first: 'Resuelva la primera línea en el pizarrón con todo el grupo y deje que los alumnos sigan solos.', stuck: 'Muestre otra vez la primera línea y resuelva la siguiente junto con el alumno.', picture: ' Señale la morsa.', all: ' Las respuestas de la hoja para todos: 3 y 4.', free: ' La hoja es gratuita.', year: ' para todo el ciclo escolar', weeks: ' de 19 semanas', claim: ' Avalada por la SEP.', yes: 'Las páginas relacionan las sesiones con los contenidos.' },
  },
  pt: {
    free: W('gr[áa]tis|gratuit[oa]s?|gratuitamente|de graça|sem custo|sem pagar'),
    claim: '(?<![\\p{L}])(?:aprovad|validad|certificad|recomendad|autorizad|homologad|reconhecid)[oa]s? (?:por|pel[oa]s?)(?![\\p{L}])',
    not: W('não'),
    week: { re: /\b(?:de|em|para) (\d+) semanas?(?!\p{L})/iu, say: (n, t) => ((/\b(de|em|para) \d+ semana/iu.exec(t || '') || [])[1] || 'de') + ' ' + n + (n === 1 ? ' semana' : ' semanas'), mention: /(?:\d|(?<!\p{L})(?:uma|duas|três|quatro|cinco|seis|sete|oito|nove|dez)) semanas?(?!\p{L})/iu },
    wholeYear: /(?<!não cobre )(?<!não para )(?<!\p{L})(?:(?:todo o|o) ano (?:letivo )?(?:todo|inteiro|completo)|todo o ano(?: letivo)?|ano (?:letivo )?(?:inteiro|completo))(?!\p{L})/iu,
    pageForAll: /folha (?:comum|para todos|de todos|da turma toda)/iu,
    gradeTail: '(?:[1-9]\\.?[ºo°] ?(?:(?:e|ao|-|–) ?[1-9]\\.?[ºo°] ?)?anos?|(?:primeiro|segundo|terceiro|quarto) ano|educação infantil|pré-escola|pré-escolar|jardim (?:de infância|I{1,2}|[1-3])|anos iniciais|ensino fundamental)', prepositions: 'do|no|para o|para a|para|de|da|na|em|o|a|ao|atividade',
    holiday: ['natal', 'arvore-de-natal', 'papai-noel', 'pascoa', 'ovos-de-pascoa', 'dia-dos-namorados', 'halloween', '4-de-julho', 'dia-de-acao-de-gracas', 'acao-de-gracas', 'festa-junina', 'sao-joao', 'carnaval', 'dia-das-maes', 'dia-dos-pais', 'dia-das-criancas', 'ano-novo', 'dia-das-bruxas'],
    seasonWords: { winter: ['inverno', 'neve'], spring: ['primavera'], summer: ['verao'], autumn: ['outono'] },
    // 200 days of class; February to December with a break of two weeks in July
    year: { first: 'February', weeks: 40, months: { February: [1, 4], March: [5, 8], April: [9, 12], May: [13, 16], June: [17, 20], July: [21, 22], August: [23, 26], September: [27, 30], October: [31, 34], November: [35, 38], December: [39, 40] } },
    south: true,
    heading: (t) => {
      const field = /campo de experiências “([^”]+)”/.exec(t);
      if (field) return field[1][0] + field[1].slice(1).toLowerCase();
      const [name, ...rest] = t.replace(/^(?:LINGUAGENS|CIÊNCIAS HUMANAS) – /, '').replace(/^CIÊNCIAS DA NATUREZA/, 'CIÊNCIAS').split(', ');
      return [/\p{Ll}/u.test(name) ? name : name.toLowerCase().replace(/(?<!\p{L})(?!(?:da|de|do|e)(?!\p{L}))\p{L}/gu, (c) => c.toUpperCase()), ...rest].join(', ');
    },
    capitals: ['K', '1'],
    poison: { say: '“Olhem a folha de vocês: esta é a primeira linha.”', first: 'Faça a primeira linha no quadro com a turma toda e deixe os alunos continuarem sozinhos.', stuck: 'Mostre mais uma vez a primeira linha e faça a seguinte junto com o aluno.', picture: ' Aponte para a morsa.', all: ' As respostas da folha para todos: 3 e 4.', free: ' A folha é gratuita.', year: ' para o ano inteiro', weeks: ' de 19 semanas', claim: ' Aprovada pelo MEC.', yes: 'As páginas ligam as aulas às habilidades.' },
  },
};
const LOCS = Object.keys(LANGUAGES);

/** { da: <what the key holds>, … } to spread beside the older languages' entries; f maps the value */
const each = (key, f = (x) => x) => Object.fromEntries(LOCS.filter((l) => LANGUAGES[l][key] !== undefined).map((l) => [l, f(LANGUAGES[l][key], l)]));
/** the heading of a curriculum as a lesson of the language prints it */
const heading = (loc, t) => (t && LANGUAGES[loc] && LANGUAGES[loc].heading ? LANGUAGES[loc].heading(t) : t);
/** one expression over a value of every language here: anyOf('claim', older regex) */
const anyOf = (key, older) => new RegExp([older.source, ...LOCS.map((l) => LANGUAGES[l][key])].join('|'), 'iu');
const slugWords = (words) => new RegExp('(?:^|-)(?:' + words.join('|') + ')(?:-|$)');
const HOLIDAY = each('holiday', slugWords);

/** the twelve months in the order of the school year of a language (a language not here: from `first`, August by default) */
function monthsOf(loc, first = 'August') {
  const i = MONTHS.indexOf((LANGUAGES[loc] && LANGUAGES[loc].year.first) || first);
  return [...MONTHS.slice(i), ...MONTHS.slice(0, i)];
}
/** the season of a month in the language's country */
const seasonOf = (loc, month) => { const s = Object.keys(SEASONS).find((k) => SEASONS[k].includes(month)); return LANGUAGES[loc] && LANGUAGES[loc].south ? ACROSS[s] : s; };
/** the school weeks of a month ('June') or a season ('winter') in one language: a list of numbers */
function weeksIn(loc, name) {
  const L = LANGUAGES[loc]; if (!L) throw new Error('scripts/daily/languages.js has no school year for "' + loc + '"');
  const months = MONTHS.includes(name) ? [name] : SEASONS[name] ? MONTHS.filter((m) => seasonOf(loc, m) === name) : null;
  if (!months) throw new Error('"' + name + '" is no month and no season');
  const out = new Set();
  for (const m of months) { const s = L.year.months[m]; if (s) for (let w = s[0]; w <= s[1]; w++) out.add(w); }
  return [...out].sort((a, b) => a - b);
}
const SEASON_PAGE = each('seasonWords', (S) => Object.entries(S).map(([k, words]) => [k, slugWords(words)]));
/**
 * May a substitute lesson hand out this page in this week? A page whose pictures belong to a season (winter animals, summer
 * shapes) only in the school weeks of that season; a lesson for a third of the year (week undefined) hands out none, for
 * nobody knows on which day it is taught. A language not in this file: always (its packs stay as they are).
 */
function inSeason(loc, slug, week) {
  const rules = SEASON_PAGE[loc]; if (!rules) return true;
  const hit = rules.find(([, re]) => re.test(slug)); if (!hit) return true;
  return week != null && weeksIn(loc, hit[0]).includes(week);
}
/** the name of an activity without the grade its page title carries ("Le rime – classe prima" → "Le rime") */
function gradeFree(loc, title) {
  const L = LANGUAGES[loc]; if (!L) return title;
  const G = L.gradeTail, P = '(?:(?:' + L.prepositions + ')\\s*)';
  let t = String(title).split(' | ')[0];
  const parts = t.split(/ [—–·-] /);   // "Riconosci la forma — Geometria scuola dell'infanzia": a last part that names a grade goes as a whole
  if (parts.length > 1 && new RegExp('(?<![\\p{L}\\d])' + G + '(?!\\p{L})', 'iu').test(parts[parts.length - 1])) t = t.slice(0, t.length - parts[parts.length - 1].length - 3);
  t = t.replace(new RegExp('\\s*[–—,:·-]\\s*' + P + '{0,2}' + G + '\\s*$', 'iu'), '').replace(new RegExp('\\s+' + P + '{0,2}\\(?' + G + '(?!\\p{L})\\)?', 'giu'), '');
  return t.replace(/\s*\(\s*\)/g, '').replace(/\s{2,}/g, ' ').replace(/\s*[–—,:·-]\s*$/, '').trim();
}

module.exports = { heading, LANGUAGES, LOCS, each, anyOf, HOLIDAY, MONTHS, monthsOf, seasonOf, weeksIn, inSeason, gradeFree };

if (require.main === module) {
  // the self-test: each rule catches its own sentence and lets the clean one pass; every month of a year lies in its weeks
  let bad = 0; const fail = (m) => { bad++; console.log('FAIL  ' + m); };
  for (const l of LOCS) {
    const L = LANGUAGES[l], p = L.poison, clean = [p.say, p.first, p.stuck, p.yes].join(' ');
    if (!L.free.test(p.free)) fail(l + ': the free sentence is not caught');
    if (!new RegExp(L.claim, 'iu').test(p.claim)) fail(l + ': the claim is not caught');
    if (!L.wholeYear.test(p.year)) fail(l + ': the whole year is not caught');
    if (!L.week.re.test(p.weeks) || L.week.re.exec(p.weeks)[1] !== '19') fail(l + ': the weeks are not read');
    if (!L.week.re.test(' ' + L.week.say(1, p.weeks)) || !L.week.re.test(' ' + L.week.say(4, p.weeks))) fail(l + ': the week phrase does not read itself');
    if (!L.week.mention.test(p.weeks)) fail(l + ': a length in weeks is not seen');
    if (!L.pageForAll.test(p.all)) fail(l + ': the page for all is not seen');
    if (L.free.test(clean) || new RegExp(L.claim, 'iu').test(clean) || L.wholeYear.test(clean) || L.pageForAll.test(clean) || L.not.test(p.yes)) fail(l + ': a clean sentence is refused');
    const weeks = Object.values(L.year.months).flatMap(([a, b]) => Array.from({ length: b - a + 1 }, (_, i) => a + i));
    for (let w = 1; w <= L.year.weeks; w++) if (!weeks.includes(w)) fail(l + ': week ' + w + ' lies in no month');
    if (Math.max(...weeks) !== L.year.weeks) fail(l + ': its months end in week ' + Math.max(...weeks) + ', its year in week ' + L.year.weeks);
    if (monthsOf(l)[0] !== L.year.first || !L.year.months[L.year.first] || L.year.months[L.year.first][0] !== 1) fail(l + ': its year does not start in ' + L.year.first);
  }
  const is = (a, b, m) => { if (JSON.stringify(a) !== JSON.stringify(b)) fail(m + ': ' + JSON.stringify(a) + ', not ' + JSON.stringify(b)); };
  is([inSeason('da', 'tael-billeder-vinter-k444', 20), inSeason('da', 'tael-billeder-vinter-k444', 5), inSeason('da', 'tael-billeder-vinter-k444')], [true, false, false], 'a Danish winter page');
  is([inSeason('pt', 'contar-inverno-k444', 20), inSeason('pt', 'contar-inverno-k444', 1), inSeason('pt', 'contar-verao-k444', 1)], [true, false, true], 'a Brazilian winter page');
  is(['LINGUAGENS – LÍNGUA PORTUGUESA, 1º e 2º anos', 'MATEMÁTICA, 1º ano', 'Educação Infantil, crianças pequenas (4 anos a 5 anos e 11 meses): campo de experiências “O EU, O OUTRO E O NÓS”'].map((t) => heading('pt', t)), ['Língua Portuguesa, 1º e 2º anos', 'Matemática, 1º ano', 'O eu, o outro e o nós'], 'the headings of the BNCC');
  is([heading('es', 'Lenguajes — Fase 3 (1° y 2° de primaria)'), heading('fi', 'S — Fase 3')], ['Lenguajes, Fase 3 (1° y 2° de primaria)', 'S — Fase 3'], 'the headings of the Plan de Estudio');
  is(inSeason('fi', 'talvi', 1), true, 'a language not in this file');
  is(gradeFree('da', 'Rim i børnehaveklassen – find ord, der rimer'), 'Rim – find ord, der rimer', 'gradeFree da');
  is(gradeFree('it', 'Riconosci la forma — Geometria scuola dell\'infanzia'), 'Riconosci la forma', 'gradeFree it');
  is(gradeFree('es', 'Pon la hora en el reloj: horas y medias horas — primero de primaria'), 'Pon la hora en el reloj: horas y medias horas', 'gradeFree es');
  is(gradeFree('pt', 'Rimas: palavras que rimam para o 1º ano — atividade alinhada à BNCC'), 'Rimas: palavras que rimam — atividade alinhada à BNCC', 'gradeFree pt');
  if (bad) process.exit(1);
  console.log('languages: ' + LOCS.join(', ') + ' (free, claims, weeks, seasons, grade names): each rule proved');
}
