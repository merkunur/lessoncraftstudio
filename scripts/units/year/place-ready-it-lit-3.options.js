'use strict';
// Italiano, classe terza (2027-01-01, UI4): the 17 units of it-literacy-3.json and the plan of the class (34 weeks, seven hours a week at most are planned; reading aloud and free writing come on top).
// Every choice was made with the pages in view. `core: { type: 1 }` = the sheet of level 1 is the main one.
const D1 = { planDays: 1 }, D2 = { planDays: 2 }, D3 = { planDays: 3 };
// the pages of one spelling or verb group: main 1 to 5, easy 6 to 10, hard 11 to 15
const set = (type, unit, n = 5) => Array.from({ length: 3 * n }, (_, i) => `${type}${i ? '-' + (i + 1) : ''}-${unit}`);
const IDS = ['libri', 'racconto', 'ortografia', 'nomi', 'verbi', 'frase', 'punteggiatura', 'scrivere-racconto', 'tradizione', 'lessico', 'poesia-teatro', 'autori', 'studiare', 'informare', 'corrispondenza', 'esporre', 'lingue-corsivo'].map((x) => 'it3-ita-' + x);
module.exports = {
  lists: ['it-literacy-3'], grade: '3', only: IDS,
  UNITS: Object.fromEntries(IDS.map((id) => [id, { endDays: 1 }])),
  OPT: {
    // 1. libri (settimane 1-2)
    '3:choose-a-book': D2, '3:find-a-book-in-the-library': D2, '3:chapter-book-log': D2, '3:prepare-reading-aloud': { ...D2, tool: 'reading-easel' }, '3:story-discussion': D2, '3:read-aloud-to-an-audience': D2,
    // 2. capire un racconto (3-4)
    '3:story-evidence': D2, '3:characters-actions': D2, '3:context-clues': D2, '3:central-message': D2, '3:events-cause-effect': D2,
    // 3. ortografia (4-6)
    '3:spell-common-words': D2, 'zione-e-gione-cie-e-gie': { ...D2, prefer: set('g2051', 'zionegioneciegie') }, '3:plural-nouns': { ...D2, prefer: set('g3057', 'ciagia') }, 'ce-n-e-l-ha-gliel': { ...D2, prefer: set('g3062', 'ceneha') },
    '3:practise-with-a-word-card-file': D2, '3:dictation': { ...D2, prefer: set('g3055', 'ortografia') }, '3:sentence-dictation': { ...D2, tool: 'dictation-desk' },
    // 4. nomi, articoli, aggettivi (6-8)
    '3:parts-of-speech': D3, '3:abstract-nouns': D2, 'medici-fuochi-uova-plurali-difficili': { ...D2, prefer: set('g3057', 'cogodifficili') }, '3:endings-that-agree': D2, '2:pronouns': { ...D2, prefer: ['pronomi-personali-soggetto-g2354-3', 'pronomi-personali-soggetto-g2354-4', 'pronomi-personali-soggetto-facile-g2354-9', 'pronomi-personali-soggetto-facile-g2354-8', 'pronomi-personali-soggetto-difficile-g2354-12', 'pronomi-personali-soggetto-difficile-g2354-13', 'pronomi-personali-soggetto-difficile-g2354-14'] }, '3:comparing-adjectives-adverbs': D2, '3:joined-prepositions': D2,
    // 5. verbi (9-11)
    '3:past-tense-verbs': D2, '3:third-group-verbs': { ...D2, prefer: set('g3054', 'presenteirregolare') }, '3:perfect-tense': D2, 'l-imperfetto-com-era-che-cosa': { ...D2, prefer: set('g2059', 'imperfetto') }, 'il-futuro-domani-faro': { ...D2, prefer: set('g2059', 'futuro') }, 'c-era-una-volta-il-passato': { ...D2, prefer: set('g2059', 'passatoremoto') }, '3:transform-a-text': D2, '3:subject-verb-agreement': { ...D2, prefer: set('g3061', 'base') },
    // 6. soggetto e predicato (11-12)
    '3:predicate': D2, '3:subject': D2, '3:sentence-parts': { ...D2, tool: 'reading-easel' }, '3:joining-words': D2, '3:sentence-types-and-effect': D2,
    // 7. punteggiatura (13-14)
    '3:end-marks-own-texts': D2, '3:commas-in-lists': D2, '3:colon-and-semicolon': D2, '3:dialogue-and-description': D2, 'dal-discorso-diretto-all-indiretto': D2,
    // 8. scrivo un racconto (15-17)
    '3:collect-ideas-before-writing': D2, '3:plan-a-story': D2, '3:story-opening': D2, '3:describe-the-setting': D2, '3:time-words-in-stories': D2, '3:write-story-from-plan': D3, '3:revise-a-story': D3,
    // 9. fiaba, favola, leggenda, mito (17-19)
    '3:kinds-of-traditional-tales': D2, 'la-morale-della-favola-esopo': D2, '3:tales-from-around-the-world': D2, '3:greek-myth-icarus': D2, '3:write-a-fairy-tale': D3, '3:comics-and-picture-books': D2,
    // 10. parole (19-21)
    '3:word-fields': D2, '3:person-words': D1, '3:root-words-in-context': D1, '3:prefix-stem-suffix': D2, '3:superordinate-words': D2, 'cerco-nel-dizionario-quale-significato': D2, '3:words-that-sound-alike': D2, '3:literal-nonliteral': D2,
    // 11. poesia, teatro, fumetto (21-23)
    '3:chapters-scenes-stanzas': D2, '3:poem-rhyme-simile-repetition': D2, '3:write-a-poem': D2, '3:perform-a-play': D2, 'i-segreti-del-fumetto': D2, '3:freeze-frames': D1,
    // 12. autori (23-24)
    '3:know-an-author': D2, '3:interview': D2, '3:two-books-one-author': D1, '3:book-review': D2,
    // 13. leggo per studiare (24-26)
    '3:prior-knowledge': D2, '3:mark-key-words': D2, '3:main-idea-key-details': D2, '3:mind-map': D2, '3:write-a-summary': D3, '3:take-notes-and-sort': D2, '3:maps-diagrams-photos': D2, '3:check-sources': D2,
    // 14. informare e descrivere (27-28)
    '3:describe-an-object': D2, '3:paragraphs': D2, '3:write-a-fact-text': D3, '3:write-instructions': D2, '3:write-a-report': D2,
    // 15. diario, lettera, messaggi (29-30)
    '3:diary-page': D2, '3:write-a-letter-or-invitation': D2, '3:write-for-a-reader': D2, '3:write-on-a-computer': D2, 'chi-legge-il-mio-messaggio-scrivo': D2,
    // 16. discuto, ascolto, presento (31-32)
    '3:opinion-and-reason-in-talk': D2, '3:group-discussion': D2, '3:ask-and-summarize': D2, '3:give-and-follow-directions': D2, '3:short-talk': D2, '3:feedback-on-a-talk': D2,
    // 17. lingue, dialetti, percorso (33-34)
    '3:dialect-colloquial-standard': D1, '3:compare-languages': D1, '3:old-and-new-words': D1, '3:cursive-sentences': D1, '3:final-copy': D1, '3:reflect-on-learning': D1,
  },
  PLANS: [{ id: 'plan-3-literacy', slug: 'programmazione-annuale-italiano-classe-terza', grade: '3', subject: 'literacy',
    title: 'Italiano in classe terza: programmazione annuale di {weeks} settimane', metaTitle: 'Programmazione annuale di italiano, classe terza',
    metaDescription: 'Programmazione annuale di italiano per la classe terza: {units} unità di apprendimento settimana per settimana, dai tempi verbali al riassunto, con verifiche.',
    units: IDS }],
};
// The name a lesson gives its sheet is the title the sheet prints, where that is not the title of the type: names.js.
const NAMES = {
  'medici-fuochi-uova-plurali-difficili': { 'G3-057': 'Plurali irregolari e in CO e GO: classe terza' },
  'ce-n-e-l-ha-gliel': { 'G3-062': 'L’ha o la, l’ho o lo, c’è o ce n’è: classe terza' },
  'l-imperfetto-com-era-che-cosa': { 'G2-059': 'L’imperfetto indicativo: schede classe terza' },
  'il-futuro-domani-faro': { 'G2-059': 'Il futuro semplice: schede classe terza' },
  'c-era-una-volta-il-passato': { 'G2-059': 'Il passato remoto nelle fiabe: classe terza' },
  '3:cursive-sentences': { 'G2-480': 'Frasi in corsivo da copiare: classe terza' },
};
for (const [k, t] of Object.entries(NAMES)) { const o = module.exports.OPT[k]; if (!o) throw new Error('no lesson ' + k); module.exports.OPT[k] = { ...o, titles: { ...(o.titles || {}), ...t } }; }
