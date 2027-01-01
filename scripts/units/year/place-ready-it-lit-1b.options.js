'use strict';
// Italiano, classe prima (2027-01-01, UI2): units 5 to 23 of it-literacy-1.json (school weeks 7 to 34) and the plan of the whole class (23 units).
// Eight hours of italiano a week at most are planned here; reading aloud, quaderno and free talk come on top. Corsivo runs beside the hard sounds, two or three hours a week.
// `core: { type: 1 }` = the sheet of level 1 is the main one (letters the class has met).
const D1 = { planDays: 1 }, D2 = { planDays: 2 }, D3 = { planDays: 3 }, D4 = { planDays: 4 };
// the pages of one letter group: main 1 to 5, easy 6 to 10, hard 11 to 15
const set = (type, unit, n = 5) => Array.from({ length: 3 * n }, (_, i) => `${type}${i ? '-' + (i + 1) : ''}-${unit}`);
const books = (...x) => x.map((b) => 'libretti-k628-' + b);
module.exports = {
  lists: ['it-literacy-1'], grade: '1',
  only: ['it1-ita-r-v-p-t', 'it1-ita-f-d-b-z', 'it1-ita-storie-inverno', 'it1-ita-minuscolo', 'it1-ita-c-g', 'it1-ita-corsivo', 'it1-ita-frasi', 'it1-ita-gn-gli-sc', 'it1-ita-qu-cu', 'it1-ita-doppie', 'it1-ita-gruppi', 'it1-ita-nomi', 'it1-ita-h-accento-apostrofo', 'it1-ita-leggere-storie', 'it1-ita-informazioni', 'it1-ita-parole', 'it1-ita-alfabeto', 'it1-ita-scrivo', 'it1-ita-fine-anno'],
  UNITS: {
    ...Object.fromEntries(['storie-inverno', 'minuscolo', 'corsivo', 'frasi', 'gn-gli-sc', 'qu-cu', 'doppie', 'nomi', 'h-accento-apostrofo', 'leggere-storie', 'informazioni', 'parole', 'alfabeto', 'scrivo', 'fine-anno', 'r-v-p-t', 'f-d-b-z'].map((x) => ['it1-ita-' + x, { endDays: 1 }])),
    'it1-ita-c-g': { endDays: 1, order: ['ca-co-cu-chi-che-casa', 'cerchia-la-sillaba-leggi-la-tabella', 'ga-go-gu-ghi-ghe-gatto', 'K:cvc-build', 'ci-ce-cia-cio-ciu-cesto', 'gi-ge-gia-gio-giu-gelato', '1:letters-that-change-sound', '1:dictation', 'i-miei-libretti-tappe-9-e'] },
    'it1-ita-gruppi': { endDays: 1, order: ['1:blends-start', 'unisci-le-sillabe-e-scrivi-la', 'sillabe-complesse-leggo-a-voce-alta', 'leggi-a-pezzi-e-trova-il', 'leggo-una-storia-la-festa-del', 'i-miei-libretti-tappa-14'] },
  },
  OPT: {
    // 5. R V P T (settimane 7-8)
    'r-e-v-rana-vaso': { ...D3, tool: 'letter-tiles' }, 'p-e-t-pane-topo': { ...D4, tool: 'letter-tiles' }, '1:sound-dictation': { ...D3, core: { 'G1-163': 1 } }, 'parole-da-riconoscere-in-si-con': { ...D2, tool: 'heart-words' }, 'i-miei-libretti-tappe-4-e': { ...D3, titles: { 'K-628': 'Libretti della tappa 4 e della tappa 5' }, prefer: books('illupoeiltopo', 'unapera', 'piove', 'lanaveva', 'unrumore', 'inmare', 'ilpirata', 'lamotononva', 'vieni', 'laneve') },
    // 6. F D B Z (9-11)
    'f-e-d-foglia-dado': { ...D3, tool: 'letter-tiles' }, 'b-e-z-barca-zaino': { ...D4, tool: 'letter-tiles' }, '1:similar-sounds': D3, '1:spell-picture-words': { ...D3, tool: 'dictation-desk' }, 'i-miei-libretti-tappe-6-e': { ...D3, titles: { 'K-628': 'Libretti della tappa 6 e della tappa 7' }, prefer: books('fidodovesono', 'lozaino', 'ilnido', 'labanana', 'lafoto', 'unabete', 'ilfiume', 'ebuio', 'ziiezie', 'labiro', 'ildono', 'lafata') },
    // 7. storie d’inverno (12-14)
    'K:story-questions': D2, '1:story-sequencing': { ...D2, tool: 'story-line' }, '1:retell-and-lesson': D2, '1:recite-poem': D2, '1:greeting-card': D2, '1:show-a-story-your-way': D2,
    // 8. lo stampato minuscolo (15-16)
    'K:letter-case': { ...D1, prefer: ['k222-4'], avoid: ['conoscenza-delle-lettere-k222', 'k222-2', 'k222-3', 'k222-5'] }, 'una-parola-tre-vestiti-mela-mela': { ...D2, core: { 'K-115': 1 } }, 'K:letter-identification': D2,
    'sillabe-che-si-chiudono-al-on': { ...D2, prefer: set('g1051', 'sillabechiuse'), tool: 'letter-tiles' }, 'abbina-parola-e-immagine': { ...D1, prefer: ['k225-2', 'k225-3'], avoid: ['vocabolario-illustrato-k225', 'k225-4', 'k225-5'], tool: 'picture-word-wall' }, 'i-miei-libretti-tappa-8-in': { ...D2, titles: { 'K-628': 'Libretti della tappa 8 in stampato minuscolo' }, prefer: books('ilvento', 'latalpa', 'unorso', 'ildente', 'sulponte', 'ilverme') },
    // 9. C e G (16-18)
    'ca-co-cu-chi-che-casa': { ...D3, prefer: set('g1051', 'cacocuchiche'), tool: 'letter-tiles' }, 'cerchia-la-sillaba-leggi-la-tabella': { ...D1, noHard: ['G1-330'], exitType: 'G1-332', tool: 'syllable-splitter' }, 'ga-go-gu-ghi-ghe-gatto': { ...D2, prefer: set('g1051', 'gagogughighe'), tool: 'letter-tiles' },
    'K:cvc-build': { ...D1, prefer: ['costruzione-di-parole-k231', 'k231-5', 'costruzione-di-parole-k224', 'k224-3'] }, 'ci-ce-cia-cio-ciu-cesto': { ...D2, prefer: set('g1051', 'ciceciaciociu'), tool: 'letter-tiles' }, 'gi-ge-gia-gio-giu-gelato': { ...D2, prefer: set('g1051', 'gigegiagiogiu'), tool: 'letter-tiles' },
    '1:letters-that-change-sound': D1, '1:dictation': { ...D2, prefer: set('g1053', 'cg') }, 'i-miei-libretti-tappe-9-e': { ...D2, titles: { 'K-628': 'Libretti della tappa 9 e della tappa 10' }, prefer: books('lachiave', 'ilpulcino', 'ilgufo', 'ilgelato', 'allago', 'lalumaca', 'ilmago', 'ilgirino', 'ilcamion', 'ilbacio', 'unamagia', 'lavaligia') },
    // 10. il corsivo (18-22, accanto ai suoni)
    '1:handwriting-start-and-line': { ...D1, tool: 'letter-studio' }, 'K:cursive-letters': { ...D2, prefer: set('k116', 'iutrs'), core: { 'K-116': 1 } }, 'lettere-corsive-rotonde-c-a-o': { ...D2, prefer: set('k116', 'caodgq'), core: { 'K-116': 1 } }, 'lettere-corsive-con-l-occhiello-e': { ...D2, prefer: set('k116', 'elbhf'), core: { 'K-116': 1 } }, 'lettere-corsive-a-ponti-m-n': { ...D2, prefer: set('k116', 'mnvzp'), core: { 'K-116': 1 } }, 'K:cursive-joins': D1, '1:copy-words-and-sentences': { ...D1, prefer: set('g1054', 'corsivo') },
    // 11. GN GLI SC (19-20)
    'gn-gnomo-ragno-cigno': { ...D2, prefer: set('g1051', 'gn'), tool: 'letter-tiles' }, 'gli-foglia-coniglio-maglia': { ...D2, prefer: set('g1051', 'gli'), tool: 'letter-tiles' }, 'sci-sce-o-schi-sche-pesce': { ...D2, prefer: set('g1051', 'sc'), tool: 'letter-tiles' }, '1:digraphs': { ...D1, titles: { 'G1-311': 'Suoni difficili: GN, GLI, SC' }, prefer: ['g1311-3-sc', 'g1311-2-gli', 'lettera-della-settimana-g1311'] }, 'leggo-con-gn-gli-e-sc': { ...D1, prefer: set('g1052', 'gnglisc') }, 'dettato-parole-con-gn-gli-sc': { ...D1, prefer: set('g1053', 'gnglisc') }, 'i-miei-libretti-tappa-11': { ...D1, titles: { 'K-628': 'Libretti della tappa 11' }, prefer: books('ilragno', 'lasciarpa', 'ilpesce', 'ilsogno', 'inmontagna', 'lognomo') },
    // 12. QU CU CQU (21-22)
    'qu-quadro-aquila-cinque': { ...D2, prefer: set('g1051', 'qu'), tool: 'letter-tiles' }, 'cuore-con-la-c-acqua-con': { ...D2, prefer: set('g1051', 'cucqu'), tool: 'letter-tiles' }, 'leggo-una-storia-il-cuoco-e': { ...D1, prefer: set('g1052', 'qucucqu') }, 'dettato-parole-con-qu-cu-cqu': { ...D1, prefer: set('g1053', 'qucucqu') }, 'i-miei-libretti-tappa-12': { ...D2, titles: { 'K-628': 'Libretti della tappa 12' }, prefer: books('unaquilone', 'acqua', 'unacquario', 'ilcuoco', 'laquercia', 'quandopiove') },
    // 13. le doppie (22-24)
    '1:first-double-consonants': { ...D2, core: { 'G1-806': 1 } }, '1:tuli-tuuli-tulli': D1, 'divido-in-sillabe-gat-to-pal': { ...D2, tool: 'syllable-splitter', activity: 'domino-two-part.two-syllable.rf-1-3-e', prefer: ['divisione-in-sillabe-inverno-g1305-2', 'divisione-in-sillabe-animali-g1305', 'divisione-in-sillabe-facile-in-giro-per-casa-g1305', 'divisione-in-sillabe-difficile-musica-g1305', 'divisione-in-sillabe-verdure-g1325-4', 'divisione-in-sillabe-facile-giocattoli-g1325', 'divisione-in-sillabe-difficile-al-supermercato-g1325-2'] }, 'dettato-parole-con-le-doppie': { ...D1, prefer: set('g1053', 'doppie') }, 'leggo-una-storia-pippo-e-il': { ...D1, prefer: set('g1052', 'doppie') }, 'i-miei-libretti-tappa-13': { ...D2, titles: { 'K-628': 'Libretti della tappa 13' }, prefer: books('lapizza', 'ilgattino', 'ilcappello', 'sultetto', 'ilbottone', 'lacoccinella') },
    // 14. i gruppi di consonanti (24-25)
    '1:blends-start': { ...D2, core: { 'G1-715': 1 } }, 'unisci-le-sillabe-e-scrivi-la': { ...D1, tool: 'blending-board' }, 'sillabe-complesse-leggo-a-voce-alta': { ...D1, tool: 'blending-board' }, 'leggi-a-pezzi-e-trova-il': { ...D1, tool: 'syllable-splitter' }, 'leggo-una-storia-la-festa-del': { ...D1, prefer: set('g1052', 'gruppi') }, 'i-miei-libretti-tappa-14': { ...D1, titles: { 'K-628': 'Libretti della tappa 14' }, prefer: books('ildrago', 'lestelle', 'unmostro', 'iltrenoparte', 'lafesta', 'ascuolapresto') },
    // 15. la frase (25-26)
    'K:spaces-between-words': { ...D1, core: { 'G1-730': 1 } }, 'K:capital-letter': { ...D2, core: { 'G1-718': 1 } }, '1:unscramble-sentence': D1, 'riordina-la-frase': D2, '1:read-and-follow': { ...D1, prefer: ['leggi-e-colora-animali-bn-g1242-51', 'leggi-e-colora-animali-bn-2-g1242-52'] }, '1:write-a-sentence': D2, '1:cloze': D1, '1:question-words': D1,
    // 16. nomi e articoli (26-27)
    '1:word-classes': D2, 'K:articles': { ...D1, types: ['K-307', 'K-306'], noEasy: [] }, '1:articles': { ...D1, prefer: ['articoli-determinativi-frutta-g1292', 'g1292-4'] }, 'K:singular-plural': { ...D2 }, '1:agreement-chain': { ...D2, core: { 'G1-057': 1 } }, '1:who-does-the-action': { ...D2, core: { 'G1-061': 1 } }, '1:pronouns': D1,
    // 17. H, accento, apostrofo (28-29)
    '1:accents': { ...D1, core: { 'G1-059': 1 } }, '1:to-be-and-to-have': { ...D2, core: { 'G1-062': 1 } }, '3:homophones': { ...D2, core: { 'G3-062': 1 }, prefer: set('g3062', 'hoo') }, '1:there-is-there-are': { ...D1, types: ['G1-186'], core: { 'G1-186': 1 } }, 'l-apostrofo-leggo-l-ape-l': { ...D1, prefer: set('g1052', 'apostrofo') }, 'i-miei-libretti-tappe-15-e': { ...D2, titles: { 'K-628': 'Libretti della tappa 15' }, prefer: books('lombrello', 'hounsegreto', 'unpodisale', 'dovelaltra', 'leco', 'perche', 'lelicottero', 'unavventura') },
    // 18. leggere storie (29-30)
    '1:purpose-and-prediction': D1, '1:story-key-details': { ...D2, activity: 'picture-story.read.rl-k-1' }, '1:characters-setting-events': D2, '1:fix-up-strategies': D1, '1:repeated-reading': D1, '1:connections-and-comments': D1, '1:characters-and-setting-in-a-play': D2,
    // 19. leggere per sapere (30-31)
    '1:story-or-fact-text': D1, '1:info-text-key-details': { ...D1, prefer: ['g1745-2', 'comprensione-del-testo-g1745'], activity: 'atlas-fact-files.key-detail.ri-k-1' }, '1:text-features': D1, '1:all-about-a-topic': D2,
    // 20. le parole (31-32)
    '1:opposites': { ...D1, types: ['G1-337', 'G1-307'], activity: 'opposites.antonyms.k-l-5-b' }, '1:synonyms': D1, '1:words-by-category': D1, '1:feeling-and-sense-words': { ...D1, tool: 'feelings-check-in' }, '1:root-words': D1,
    // 21. l’alfabeto (32)
    'j-k-w-x-y-le': { ...D1, tool: 'letter-studio' }, 'K:alphabet-order': D1, '1:alphabetical-order': D2, '1:flash-words': D1,
    // 22. scrivo (32-33)
    '1:write-about-myself': D1, '1:list-and-note': D1, '1:joining-words': D1, '1:story-writing': D1, 'la-mia-storia-in-tre-vignette': D2, '1:revise-and-edit-checklist': D1,
    // 23. fine anno (34)
    '1:borrow-a-library-book': D1, '1:reading-bingo': D1, '1:my-reading-story': D1, 'ascolto-e-aggiungo-la-mia-idea': D1, '1:spring-party-programme': D2,
  },
  PLANS: [{ id: 'plan-1-literacy', slug: 'programmazione-annuale-italiano-classe-prima', grade: '1', subject: 'literacy',
    title: 'Italiano in classe prima: programmazione annuale di {weeks} settimane', metaTitle: 'Programmazione annuale di italiano, classe prima',
    metaDescription: 'Programmazione annuale di italiano per la classe prima: {units} unità di apprendimento settimana per settimana, dalle vocali ai primi testi, con verifiche.',
    units: ['vocali', 'parlare', 'm-l-s-n', 'rime', 'r-v-p-t', 'f-d-b-z', 'storie-inverno', 'minuscolo', 'c-g', 'corsivo', 'gn-gli-sc', 'qu-cu', 'doppie', 'gruppi', 'frasi', 'nomi', 'h-accento-apostrofo', 'leggere-storie', 'informazioni', 'parole', 'alfabeto', 'scrivo', 'fine-anno'].map((x) => 'it1-ita-' + x) }],
};

// The name a lesson gives its sheet is the title the sheet prints, where that is not the title of the type (the nine sheets of G1-051 would all be called «Sillabe inverse e chiuse»): names.js.
const NAMES = {
  '1:story-writing': { 'G1-506': 'La mappa della storia: prima penso, poi scrivo' },
  'riordina-la-frase': { 'G1-302': 'Riordina la frase: trova l’inizio' },
  'K:articles': { 'K-307': 'Gli articoli: il, lo, la o l’?' },
  'K:alphabet-order': { 'K-530': 'Il treno dell’alfabeto: le lettere in ordine' },
  'ca-co-cu-chi-che-casa': { 'G1-051': 'CA, CO, CU, CHI, CHE: il suono duro della C' },
  'ga-go-gu-ghi-ghe-gatto': { 'G1-051': 'GA, GO, GU, GHI, GHE: il suono duro della G' },
  'ci-ce-cia-cio-ciu-cesto': { 'G1-051': 'CI, CE, CIA, CIO, CIU: il suono dolce della C' },
  'gi-ge-gia-gio-giu-gelato': { 'G1-051': 'GI, GE, GIA, GIO, GIU: il suono dolce della G' },
  'lettere-corsive-rotonde-c-a-o': { 'K-116': 'Corsivo: le lettere c, a, o, d, g, q' },
  'lettere-corsive-con-l-occhiello-e': { 'K-116': 'Corsivo: le lettere e, l, b, h, f' },
  'lettere-corsive-a-ponti-m-n': { 'K-116': 'Corsivo: le lettere m, n, v, z, p' },
  'gn-gnomo-ragno-cigno': { 'G1-051': 'Parole con GN: gnomo, ragno, cigno' },
  'gli-foglia-coniglio-maglia': { 'G1-051': 'Parole con GLI: foglia, coniglio, aglio' },
  'sci-sce-o-schi-sche-pesce': { 'G1-051': 'SCI, SCE o SCHI, SCHE? Parole con SC' },
  '1:digraphs': { 'G1-311': 'Suoni difficili: il suono SC' },
  'dettato-parole-con-gn-gli-sc': { 'G1-053': 'Dettato di parole con GN, GLI e SC' },
  'qu-quadro-aquila-cinque': { 'G1-051': 'Parole con QU: quadro, cinque, aquilone' },
  'cuore-con-la-c-acqua-con': { 'G1-051': 'Parole con CU, QU e CQU: cuore, quaderno, acqua' },
  'leggo-una-storia-il-cuoco-e': { 'G1-052': 'Leggere con QU, CU e CQU: brevi storie' },
  'dettato-parole-con-qu-cu-cqu': { 'G1-053': 'Dettato di parole con QU, CU e CQU' },
  'dettato-parole-con-le-doppie': { 'G1-053': 'Dettato di parole con le doppie' },
  'leggo-una-storia-pippo-e-il': { 'G1-052': 'Brevi storie con le doppie, classe prima' },
  'leggo-una-storia-la-festa-del': { 'G1-052': 'Brevi storie con TR, DR, GR, ST e STR' },
  '3:homophones': { 'G3-062': 'Ho o «o»? Ha o «a»? L’H in classe prima' },
  'l-apostrofo-leggo-l-ape-l': { 'G1-052': 'L’apostrofo in classe prima: l’ape, l’orso, un po’' },
};
for (const [k, t] of Object.entries(NAMES)) { const o = module.exports.OPT[k]; if (!o) throw new Error('no lesson ' + k); module.exports.OPT[k] = { ...o, titles: { ...(o.titles || {}), ...t } }; }
