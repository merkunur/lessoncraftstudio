'use strict';
/**
 * What differs per language in the unit checks, the checks of the year and the placement checks, in ONE place
 * (2026-12-21; before, the same tables stood in gates.js, year/draft.js, placement/draft.js and build-checks.js). A new
 * language gets one entry here and its strings in frontend/content/assessments/ui.<loc>.json; nothing else in the
 * programs names it. What a language's own content team decides stands in its data files, never here: lists/<loc>.json,
 * rubrics/<loc>.json, year/entry.<loc>.json (the lessons of its entry checks), placement/steps.<loc>.json (its ladders).
 *
 *   alphabet         the letters of the on-screen keyboard of a write box
 *   banned           words no string of a check may use: "free" (a download is metered), rank and diagnosis words, and the
 *                    names of the country's official tests and materials (a check of ours is a classroom check)
 *   stopRule         every pattern stands in ui.placeStop (stop after the first step in which the child misses two tasks)
 *   entryWords       every pattern stands in the strings of an entry check (what a child already knows, not what was taught)
 *   entryGrades      grades whose check of the beginning is an ENTRY check although they are not the language's first
 *   notStandardized  the honest sentence; standardized: the claim, forbidden outside that sentence
 *   yearSlug, placementSlug   the addresses of the pages
 */
const L = (words, flags = 'iu') => new RegExp('(?<!\\p{L})(?:' + words + ')(?!\\p{L})', flags);

/** the word "free" in Finnish, one rule for every gate. Not a match: ilmaisu (expression), ilmaista as a verb, maksutapa */
const FREE_FI = /(?<!\p{L})(?:ilmai(?:nen|se(?:n|na|t|en|ksi|ssa|sta|lla|lta|lle)|si(?:a|en|in|na|ksi|ssa|sta|lla|lta|lle))|maksut(?:on|ta|to\p{L}*))(?!\p{L})|(?<!\p{L})ilmaista (?:materiaali|tehtäv|moniste|arkk|tiedosto|opetusmateriaali|minikirj|pikkukirj)/iu;

const { LANGUAGES: NEWER } = require('../../daily/languages.js');

const LANG = {
  en: {
    alphabet: 'abcdefghijklmnopqrstuvwxyz',
    banned: /\b(free|percentile\w*|mastery|diagnos\w*|norm-referenced|grade equivalent)\b/i,
    stopRule: [/stop after the first step/i, /two tasks/i],
    entryWords: [/already knows/i, /not what was taught/i],
    entryGrades: [],
    notStandardized: /\bnot a standardized test\b/i,
    standardized: /\bstandardi[sz]ed\b/gi,
    yearSlug: { grade: { K: 'kindergarten', 1: 'grade-1', 2: 'grade-2', 3: 'grade-3' }, subject: { math: 'math', literacy: 'ela', science: 'science', social: 'social-studies' }, of: (g, s) => g + '-' + s + '-beginning-middle-end-of-year' },
  },
  de: {
    alphabet: 'abcdefghijklmnopqrstuvwxyzäöüß',
    // no "kostenlos / gratis", no rank or diagnosis words, and none of the names of the official tests (VERA,
    // Vergleichsarbeiten, Lernstandserhebung, Kompetenztest)
    banned: /(?<!\p{L})(kostenlos\p{L}*|gratis|prozentrang\p{L}*|diagnos\p{L}*|vera|vergleichsarbeit\p{L}*|lernstandserhebung\p{L}*|kompetenztest\p{L}*)(?!\p{L})/iu,
    stopRule: [L('nach dem ersten Schritt auf'), L('zwei Aufgaben')],
    entryWords: [L('was ein Kind schon kann'), L('nicht, was im Unterricht schon dran war')],
    // Klasse 1 opens with an ENTRY check: the year before school is not compulsory (Vorschule, 2026-12-17: many children
    // come to Klasse 1 straight from the Kita)
    entryGrades: ['1'],
    notStandardized: L('kein standardisierter Test'),
    standardized: /standardisiert\p{L}*/giu,
    yearSlug: { grade: { K: 'vorschule', 1: 'klasse-1', 2: 'klasse-2', 3: 'klasse-3' }, subject: { math: 'mathe', literacy: 'deutsch', sachunterricht: 'sachunterricht' }, of: (g, s) => 'lernstand-' + s + '-' + g },
  },
  sv: {
    alphabet: 'abcdefghijklmnopqrstuvwxyzåäö',
    // also the names of Skolverket's own materials, and "avstämning": "Avstämning A / B / C" are the points of Skolverket's
    // bedömningsstöd in reading and writing, so a page of ours with that name reads as a part of it (review sv.review-1;
    // the check is called "kunskapskoll")
    banned: /(?<!\p{L})(gratis|kostnadsfri\p{L}*|percentil\p{L}*|diagnos\p{L}*|nationell\p{L}* prov\p{L}*|bedömningsstöd\p{L}*|kartläggning\p{L}*|avstämning\p{L}*)(?!\p{L})/iu,
    // … except where a text of the förskoleklass tells the teacher that our check does not replace it (review 2026-12-22)
    notReplaces: /ersätter inte Skolverkets obligatoriska kartläggning i förskoleklassen|komplement mellan kartläggningarna/gu,
    stopRule: [L('efter det första steget'), L('två uppgifter')],
    entryWords: [L('vad barnet redan kan'), L('inte vad ni har arbetat med')],
    // årskurs 1: its beginning check asks the first lessons of åk 1, what a child brings from förskoleklass
    entryGrades: ['1'],
    notStandardized: L('inget standardiserat test'),
    standardized: /standardisera\p{L}*/giu,
    yearSlug: { grade: { K: 'forskoleklass', 1: 'ak-1', 2: 'ak-2', 3: 'ak-3' }, subject: { math: 'matematik', literacy: 'svenska', science: 'no', social: 'so' }, of: (g, s) => 'kunskapskoll-' + s + '-' + g },
  },
  fr: {
    alphabet: 'abcdefghijklmnopqrstuvwxyzàâæçéèêëîïôœùûüÿ',
    // the ministry's own tests are the "évaluations nationales" (CP, CE1, CE2 …), given with "repères": a page of ours
    // never borrows either name. "Évaluation diagnostique" is ordinary school French, but the word would promise more than
    // a page of exercises can show: the check says "avant la séquence".
    banned: L('gratuit\\p{L}*|gratis|sans frais|percentile\\p{L}*|diagnosti\\p{L}*|évaluations? nationales?|test de repérage|éduscol|eduscol|officiel\\p{L}*'),
    stopRule: [L('après la première étape'), L('deux exercices')],
    entryWords: [L('sait déjà'), L('et non ce que vous avez enseigné')],
    // none: school is compulsory from the age of three, so every child arrives in CP from a grande section
    entryGrades: [],
    notStandardized: L('pas un test standardisé'),
    standardized: /standardisé\p{L}*|étalonné\p{L}*/giu,
    yearSlug: { grade: { K: 'grande-section', 1: 'cp', 2: 'ce1', 3: 'ce2' }, subject: { math: 'maths', literacy: 'francais', science: 'sciences', social: 'histoire-geographie-emc' }, of: (g, s) => 'evaluations-' + ((g === 'grande-section' && { sciences: 'explorer-le-monde', 'histoire-geographie-emc': 'temps-espace-vivre-ensemble' }[s]) || s) + '-' + g },
    placementSlug: {
      'counting-number-sense': 'evaluation-de-positionnement-nombres',
      'addition-subtraction-facts': 'evaluation-de-positionnement-additions-soustractions',
      'place-value': 'evaluation-de-positionnement-numeration',
      'multiplication-facts': 'evaluation-de-positionnement-tables-de-multiplication',
      'letters-sounds': 'evaluation-de-positionnement-lettres-et-sons',
      'blending-decoding': 'evaluation-de-positionnement-dechiffrage',
      'sight-words': 'evaluation-de-positionnement-mots-outils',
      'spelling-patterns': 'evaluation-de-positionnement-orthographe',
      'sentence-writing': 'evaluation-de-positionnement-ecrire-des-phrases',
    },
  },
  nl: {
    alphabet: 'abcdefghijklmnopqrstuvwxyzéëïöü',
    // the names of the tests of the leerlingvolgsysteem and of the reading levels are brands or official (Cito, IEP, Boom,
    // DMT, AVI, doorstroomtoets, eindtoets, "de M-toets / de E-toets"); "kleutertoets" is the test schools may no longer give
    banned: L('gratis|kosteloos|kosteloze|percentiel\\p{L}*|diagnos\\p{L}*|diagnostisch\\p{L}*|cito\\p{L}*|iep|dmt|avi|leerlingvolgsysteem|doorstroomtoets\\p{L}*|eindtoets\\p{L}*|kleutertoets\\p{L}*|officieel|officiële'),
    stopRule: [L('na de eerste stap'), L('twee opgaven')],
    entryWords: [L('wat het kind al kan'), L('niet wat al aan bod is geweest')],
    // none: groep 2 is compulsory school (from the age of five), so every child arrives in groep 3 from groep 2
    entryGrades: [],
    notStandardized: L('geen gestandaardiseerde toets'),
    standardized: /gestandaardiseerd\p{L}*|genormeerd\p{L}*/giu,
    yearSlug: { grade: { K: 'groep-2', 1: 'groep-3', 2: 'groep-4', 3: 'groep-5' }, subject: { math: 'rekenen', literacy: 'taal-en-lezen', science: 'natuur-en-techniek', social: 'mens-en-maatschappij' }, of: (g, s) => 'toets-' + s + '-' + g },
    placementSlug: {
      'counting-number-sense': 'instaptoets-rekenen-getallen-en-tellen',
      'addition-subtraction-facts': 'instaptoets-rekenen-plus-en-min',
      'place-value': 'instaptoets-rekenen-tientallen-en-eenheden',
      'multiplication-facts': 'instaptoets-tafels',
      'letters-sounds': 'instaptoets-letters-en-klanken',
      'blending-decoding': 'instaptoets-woorden-lezen',
      'sight-words': 'instaptoets-globaalwoorden',
      'spelling-patterns': 'instaptoets-spelling',
      'sentence-writing': 'instaptoets-zinnen-schrijven',
    },
  },
  no: {
    alphabet: 'abcdefghijklmnopqrstuvwxyzæøåéò',
    // "kartlegging" is the everyday word; "kartleggingsprøve", "læringsstøttende prøve" and "nasjonale prøver" are the names
    // of Utdanningsdirektoratet's own tests, and "bekymringsgrense" is their cut score: never on a page of ours
    banned: L('gratis|kostnadsfri\\p{L}*|vederlagsfri\\p{L}*|persentil\\p{L}*|diagnos\\p{L}*|kartleggingsprøve\\p{L}*|læringsstøttende prøve\\p{L}*|nasjonale? prøve\\p{L}*|bekymringsgrense\\p{L}*|udir|utdanningsdirektoratet|offisiel\\p{L}*'),
    stopRule: [L('etter det første steget'), L('to oppgaver')],
    entryWords: [L('hva eleven kan fra før'), L('ikke hva dere har arbeidet med')],
    // 1. trinn is the first year of compulsory school: "Skolestart" is the preparation before it, and not every child has it
    entryGrades: ['1'],
    notStandardized: L('ingen standardisert prøve'),
    standardized: /standardiser\p{L}*|normert\p{L}*/giu,
    yearSlug: { grade: { K: 'skolestart', 1: '1-trinn', 2: '2-trinn', 3: '3-trinn' }, subject: { math: 'matematikk', literacy: 'norsk', science: 'naturfag', social: 'samfunnsfag' }, of: (g, s) => 'kartlegging-' + s + '-' + g },
    placementSlug: {
      'counting-number-sense': 'nivakartlegging-matematikk-tall-og-telling',
      'addition-subtraction-facts': 'nivakartlegging-matematikk-pluss-og-minus',
      'place-value': 'nivakartlegging-matematikk-plassverdi',
      'multiplication-facts': 'nivakartlegging-gangetabellen',
      'letters-sounds': 'nivakartlegging-bokstaver-og-lyder',
      'blending-decoding': 'nivakartlegging-lese-ord',
      'sight-words': 'nivakartlegging-hoyfrekvente-ord',
      'spelling-patterns': 'nivakartlegging-rettskriving',
      'sentence-writing': 'nivakartlegging-skrive-setninger',
    },
  },
  fi: {
    // å stands in names only (the Swedish o); the words of a check are written with a-z, ä and ö
    alphabet: 'abcdefghijklmnopqrstuvwxyzåäö',
    // "kartoitus" is the everyday word of the teacher. The names of the tests and materials of others (ALLU, LukiMat, MAKEKO,
    // KTLT, Lukiva, the assessments of Karvi and of the Niilo Mäki Institute) and the words of a screening (seula, seulonta,
    // diagnoosi, persentiili) never stand on a page of ours, nor "virallinen" or the name of Opetushallitus
    banned: new RegExp(FREE_FI.source + '|' + L('diagno\\p{L}*|persentiil\\p{L}*|prosenttipiste\\p{L}*|seulo\\p{L}*|seula\\p{L}*|allu|lukimat\\p{L}*|makeko\\p{L}*|ktlt\\p{L}*|lukiva\\p{L}*|niilo mäe\\p{L}*|niilo mäki\\p{L}*|karvi|karvin|valtakunnalli\\p{L}* (?:koe|kokee\\p{L}*|kokei\\p{L}*|testi\\p{L}*)|virallinen|viralli(?:se|si)\\p{L}*|opetushallitu\\p{L}*').source, 'iu'),
    stopRule: [L('siihen portaaseen'), L('kaksi virhettä')],
    entryWords: [L('mitä (?:oppilas|lapsi) jo osaa'), L('ei sitä, mitä on opetettu')],
    // 1. luokka: the goals of esiopetus bind the teaching and not the child, so the check of August asks the first lessons of
    // the year itself, as in Sweden and Norway
    entryGrades: ['1'],
    notStandardized: L('ei ole standardoitu testi'),
    standardized: /standardoi\p{L}*|normitet\p{L}*/giu,
    yearSlug: { grade: { K: 'esiopetus', 1: '1-luokka', 2: '2-luokka', 3: '3-luokka' }, subject: { math: 'matematiikka', literacy: 'aidinkieli', science: 'ymparistooppi', social: 'yhteiskunta-ja-katsomusaineet' },
      // esiopetus has areas, not school subjects (ui.fi.json yearSubject_<subject>_K)
      of: (g, s) => 'kartoitus-' + ((g === 'esiopetus' && { aidinkieli: 'kieli', ymparistooppi: 'ymparisto-ja-luonto', 'yhteiskunta-ja-katsomusaineet': 'mina-ja-yhteiso' }[s]) || s) + '-' + g },
    placementSlug: {
      'counting-number-sense': 'lahtotasokartoitus-luvut-ja-laskeminen',
      'addition-subtraction-facts': 'lahtotasokartoitus-yhteen-ja-vahennyslasku',
      'place-value': 'lahtotasokartoitus-ykkoset-kymmenet-sadat',
      'multiplication-facts': 'lahtotasokartoitus-kertotaulut',
      'letters-sounds': 'lahtotasokartoitus-kirjaimet-ja-aanteet',
      'blending-decoding': 'lahtotasokartoitus-tavut-ja-sanat',
      'sight-words': 'lahtotasokartoitus-tavalliset-sanat',
      'spelling-patterns': 'lahtotasokartoitus-oikeinkirjoitus',
      'sentence-writing': 'lahtotasokartoitus-lauseiden-kirjoittaminen',
    },
  },
  // ---- 2026-12-28: Danish, Italian, Mexican Spanish, Brazilian Portuguese. "Free" is the word list of scripts/daily/languages.js ----
  da: {
    alphabet: 'abcdefghijklmnopqrstuvwxyzæøåé',
    // "tjek", "evaluering" and "niveautjek" are everyday words. "Nationale test", "Folkeskolens Nationale Færdighedstest", "sprogvurdering"
    // and the risk tests of the first class are tests the law names, and DVO, ST and SL are the readers' tests of a publisher
    banned: new RegExp(NEWER.da.free.source + '|' + L('percentil\\p{L}*|diagnos\\p{L}*|diagnostisk\\p{L}*|nationale?t? (?:test\\p{L}*|prøve\\p{L}*)|færdighedstest\\p{L}*|sprogvurdering\\p{L}*|risikotest\\p{L}*|ordblindetest\\p{L}*|bekymringsgrænse\\p{L}*|officiel\\p{L}*').source, 'iu'),
    stopRule: [L('efter det første trin'), L('to opgaver')],
    entryWords: [L('hvad (?:barnet|eleven) kan i forvejen'), L('ikke det, I har arbejdet med')],
    // børnehaveklassen is compulsory, but it has areas and no subjects: the check of August in 1. klasse asks what a child knows, not what was taught
    entryGrades: ['1'],
    notStandardized: L('ikke en standardiseret test'),
    notReplaces: /erstatter ikke den obligatoriske sprogvurdering/gu,
    standardized: /standardiser\p{L}*|normeret?\p{L}*/giu,
    yearSlug: { grade: { K: 'boernehaveklassen', 1: '1-klasse', 2: '2-klasse', 3: '3-klasse' }, subject: { math: 'matematik', literacy: 'dansk', science: 'natur-teknologi', social: 'historie-kristendom-samfund' },
      of: (g, s) => 'evaluering-' + ((g === 'boernehaveklassen' && { dansk: 'sprog', 'natur-teknologi': 'natur', 'historie-kristendom-samfund': 'faellesskab-og-hverdag' }[s]) || s) + '-' + g },
    placementSlug: {
      'counting-number-sense': 'niveautjek-tal-og-taelling',
      'addition-subtraction-facts': 'niveautjek-plus-og-minus',
      'place-value': 'niveautjek-enere-tiere-hundreder',
      'multiplication-facts': 'niveautjek-gangetabeller',
      'letters-sounds': 'niveautjek-bogstaver-og-lyde',
      'blending-decoding': 'niveautjek-laese-ord',
      'sight-words': 'niveautjek-hyppige-ord',
      'spelling-patterns': 'niveautjek-stavning',
      'sentence-writing': 'niveautjek-skrive-saetninger',
    },
  },
  it: {
    alphabet: 'abcdefghijklmnopqrstuvwxyzàèéìòù',
    // "prove d'ingresso, intermedie, finali" and "verifica" are the school's own words; INVALSI (with its "prove nazionali") and the names of the
    // reading tests of the clinic (MT, DDE) are others', and a diagnosis is no word for a page of exercises
    banned: new RegExp(NEWER.it.free.source + '|' + L('percentil\\p{L}*|diagnos\\p{L}*|diagnostic\\p{L}*|invalsi|prov[ae] nazional[ei]|prove mt|screening|ufficial[ei]|ministerial[ei]').source, 'iu'),
    stopRule: [L('dopo il primo gradino'), L('due esercizi')],
    entryWords: [L('che cosa (?:il bambino|l[’\']alunno) sa già'), L('non ciò che avete (?:già )?insegnato')],
    // the scuola dell'infanzia is not compulsory: the check of September in the first class asks what a child brings
    entryGrades: ['1'],
    notStandardized: L('non (?:è|sono) (?:una prova|un test|prove) standardizzat[aoe]'),
    standardized: /standardizzat\p{L}*|normat[aoie](?!\p{L})/giu,
    yearSlug: { grade: { K: 'infanzia-5-anni', 1: 'classe-prima', 2: 'classe-seconda', 3: 'classe-terza' }, subject: { math: 'matematica', literacy: 'italiano', science: 'scienze', social: 'storia-e-geografia' },
      of: (g, s) => (g === 'infanzia-5-anni' ? 'osservazioni-' + ({ italiano: 'discorsi-e-parole', scienze: 'conoscenza-del-mondo', 'storia-e-geografia': 'il-se-e-l-altro' }[s] || s) : 'prove-di-ingresso-intermedie-finali-' + s) + '-' + g },
    placementSlug: {
      'counting-number-sense': 'prova-di-livello-numeri-e-conteggio',
      'addition-subtraction-facts': 'prova-di-livello-addizioni-e-sottrazioni',
      'place-value': 'prova-di-livello-decine-e-unita',
      'multiplication-facts': 'prova-di-livello-tabelline',
      'letters-sounds': 'prova-di-livello-lettere-e-suoni',
      'blending-decoding': 'prova-di-livello-sillabe-e-parole',
      'sight-words': 'prova-di-livello-parole-frequenti',
      'spelling-patterns': 'prova-di-livello-ortografia',
      'sentence-writing': 'prova-di-livello-scrivere-frasi',
    },
  },
  es: {
    alphabet: 'abcdefghijklmnopqrstuvwxyzáéíóúüñ',
    // Mexico: "evaluación diagnóstica" is the everyday name of the test of the first weeks, so the adjective stays; a diagnosis (noun), PLANEA,
    // SisAT, MEJOREDU, "Evaluación Diagnóstica Nacional" and the national tests never stand on a page of ours
    banned: new RegExp(NEWER.es.free.source + '|' + L('percentil\\p{L}*|diagnóstico clínico|diagnosticar\\p{L}*|trastorno\\p{L}*|prueba planea|sisat|prueba enlace|excale|mejoredu|inee|pruebas? nacional(?:es)?|evaluaci(?:ón|ones) (?:diagnósticas? )?nacional(?:es)?|oficial(?:es)?|tamizaje').source, 'iu'),
    stopRule: [L('después del primer escalón'), L('dos ejercicios')],
    entryWords: [L('lo que (?:el niño|el alumno|la niña o el niño) ya sabe'), L('no lo que ya (?:enseñó|vieron)')],
    // none: preescolar is compulsory in Mexico
    entryGrades: [],
    notStandardized: L('no (?:es|son) (?:una prueba|pruebas|un examen) estandarizad[ao]s?'),
    standardized: /estandarizad\p{L}*|baremad\p{L}*/giu,
    yearSlug: { grade: { K: 'preescolar-3', 1: 'primer-grado', 2: 'segundo-grado', 3: 'tercer-grado' }, subject: { math: 'matematicas', literacy: 'lenguajes', science: 'ciencias-naturales', social: 'etica-y-sociedades' },
      of: (g, s) => (g === 'preescolar-3' ? 'observacion-' + ({ 'ciencias-naturales': 'naturaleza', 'etica-y-sociedades': 'convivencia' }[s] || s) : 'evaluacion-diagnostica-intermedia-y-final-' + s) + '-' + g },
    placementSlug: {
      'counting-number-sense': 'prueba-de-nivel-numeros-y-conteo',
      'addition-subtraction-facts': 'prueba-de-nivel-sumas-y-restas',
      'place-value': 'prueba-de-nivel-unidades-decenas-centenas',
      'multiplication-facts': 'prueba-de-nivel-tablas-de-multiplicar',
      'letters-sounds': 'prueba-de-nivel-letras-y-sonidos',
      'blending-decoding': 'prueba-de-nivel-silabas-y-palabras',
      'sight-words': 'prueba-de-nivel-palabras-frecuentes',
      'spelling-patterns': 'prueba-de-nivel-ortografia',
      'sentence-writing': 'prueba-de-nivel-escribir-oraciones',
    },
  },
  pt: {
    alphabet: 'abcdefghijklmnopqrstuvwxyzáâãàçéêíóôõú',
    // Brazil: "avaliação diagnóstica" and "sondagem" are the teacher's everyday words, so the adjective stays; a diagnosis, Saeb, Provinha
    // Brasil, ANA, Inep, "Avalia" and the national and state tests never stand on a page of ours
    banned: new RegExp(NEWER.pt.free.source + '|' + L('percentil\\p{L}*|percentis|diagnóstico clínico|diagnosticar\\p{L}*|transtorno\\p{L}*|saeb|saresp|provinha brasil|prova brasil|inep|avaliaç(?:ão|ões) (?:nacional|nacionais|estadual|estaduais)|prova nacional|provas nacionais|oficia(?:l|is)|rastreamento|rastreio').source, 'iu'),
    stopRule: [L('depois do primeiro degrau'), L('duas atividades')],
    entryWords: [L('o que (?:a criança|o aluno|o estudante) já sabe'), L('não o que (?:você )?já ensinou')],
    // none: school is compulsory from the age of four
    entryGrades: [],
    notStandardized: L('não (?:é|são) (?:uma prova|provas|um teste) padronizad[ao]s?'),
    standardized: /padronizad\p{L}*|normatizad\p{L}*/giu,
    yearSlug: { grade: { K: 'educacao-infantil-5-anos', 1: '1-ano', 2: '2-ano', 3: '3-ano' }, subject: { math: 'matematica', literacy: 'lingua-portuguesa', science: 'ciencias', social: 'historia-e-geografia' },
      of: (g, s) => (g === 'educacao-infantil-5-anos' ? 'observacao-' + ({ 'lingua-portuguesa': 'linguagem', ciencias: 'natureza', 'historia-e-geografia': 'convivencia' }[s] || s) : 'avaliacao-diagnostica-' + s) + '-' + g },
    placementSlug: {
      'counting-number-sense': 'sondagem-numeros-e-contagem',
      'addition-subtraction-facts': 'sondagem-adicao-e-subtracao',
      'place-value': 'sondagem-unidades-dezenas-centenas',
      'multiplication-facts': 'sondagem-tabuada',
      'letters-sounds': 'sondagem-letras-e-sons',
      'blending-decoding': 'sondagem-silabas-e-palavras',
      'sight-words': 'sondagem-palavras-frequentes',
      'spelling-patterns': 'sondagem-ortografia',
      'sentence-writing': 'sondagem-escrita-de-frases',
    },
  },
};

/** the entry of a language; a language without one stops the program that asks for it (never English in its place) */
function langOf(loc) {
  if (!LANG[loc]) throw new Error('scripts/assessments/lib/lang.js has no entry for the language "' + loc + '"');
  return LANG[loc];
}

/**
 * The grade of a unit id: 'K', '1', '2' or '3' ('P' preschool, '' unknown). English k-…, g1-…; German g1-…, de1-…, su1-…
 * (and k-…); Swedish sv-f-…, sv-1-…; every language since: <loc><grade>-… (frk-…, fr1-…, nlp-…).
 */
function gradeOf(unitId) {
  const id = String(unitId || '');
  if (id.startsWith('k-') || id.startsWith('sv-f-')) return 'K';
  const own = /^(?:fr|es|pt|it|nl|da|no|fi)([pk123])-/.exec(id);
  if (own) return own[1].toUpperCase();
  return (/^(?:g|de|sv-|sv|su)(\d)-/.exec(id) || [])[1] || '';
}

module.exports = { LANG, langOf, gradeOf, FREE_FI };
