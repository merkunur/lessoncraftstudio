'use strict';
// Italiano, classe seconda (2027-01-01, UI3): the 20 units of it-literacy-2.json and the plan of the class (34 weeks, seven hours a week at most are planned; reading aloud and free writing come on top).
// Every choice was made with the pages in view. `core: { type: 1 }` = the sheet of level 1 is the main one.
const D1 = { planDays: 1 }, D2 = { planDays: 2 }, D3 = { planDays: 3 };
// the pages of one spelling group: main 1 to 5, easy 6 to 10, hard 11 to 15
const set = (type, unit, n = 5) => Array.from({ length: 3 * n }, (_, i) => `${type}${i ? '-' + (i + 1) : ''}-${unit}`);
const books = (...x) => x.map((b) => 'libretti-k628-' + b);
const IDS = ['ripartiamo', 'leggere-meglio', 'c-g', 'mp-qu-doppie', 'h-apostrofo', 'parlare', 'racconti', 'frase', 'nomi', 'corsivo', 'verbi', 'aggettivi', 'fiabe', 'poesie', 'parole', 'animali', 'istruzioni', 'storie', 'dizionario', 'lingue'].map((x) => 'it2-ita-' + x);
module.exports = {
  lists: ['it-literacy-2'], grade: '2', only: IDS,
  UNITS: Object.fromEntries(IDS.map((id) => [id, { endDays: 1 }])),
  OPT: {
    // 1. sillabe e parole lunghe (settimane 1-2)
    '2:tell-an-event-orally': { ...D2, tool: 'story-line' }, '2:syllable-rules': D2, 'sillabe-in-disordine-parole-di-due': { ...D1, tool: 'syllable-splitter' }, '3:hyphenate-at-line-end': D2, '2:word-monsters': D1,
    'i-miei-libretti-tappa-17': { ...D2, titles: { 'K-628': 'Libretti della tappa 17' }, prefer: books('lippopotamo', 'lelicottero', 'ilfotografo', 'lemeraviglie', 'lascensore', 'unavventura') },
    // 2. leggere ad alta voce (2-4)
    '2:reading-in-phrases': { ...D2, tool: 'reading-easel' }, '1:read-with-punctuation': D2, '2:partner-reading': D2, '2:repeated-reading': D2, '2:read-aloud-with-marks': D2,
    // 3. C G GN GLI SC (4-6)
    '2:spelling-rules': { ...D2, exitType: 'G2-326', prefer: ['g2315-6-cch', 'g2315-10-cch', 'g2315-11-cch', 'g2315-15-cch', 'g2315-16-cch', 'g2326', 'g2326-2', 'g2326-3-cch', 'g2326-7', 'g2326-8', 'g2326-12', 'g2326-13'] }, 'g-o-gh-il-detective-dell': { ...D1, types: ['G2-326'], prefer: ['g2326-5-ggh', 'g2326-6-ggh', 'g2326-15-ggh'], noEasy: ['G2-326'] }, 'gn-o-gli-scegli-le-lettere': { ...D1, types: ['G2-324'], prefer: ['g2324-6-gngli', 'g2324-10-gngli'], noEasy: ['G2-324'], avoid: ['g2324', 'g2324-2', 'g2324-3', 'g2324-4-cch', 'g2324-5-cch'] },
    'sc-o-sch-scivolo-e-maschera': { ...D2, prefer: set('g2315', 'scsch').concat(set('g2326', 'scsch')) }, '2:one-sound-several-spellings': { ...D2, prefer: set('g2051', 'glilignni') }, 'il-plurale-con-l-h-lago': { ...D1, prefer: ['g2328', 'g2328-2', 'g2328-3-chighi', 'g2328-4', 'g2328-5', 'g2328-9'] }, '2:sentence-dictation': D1,
    // 4. doppie, MP MB, QU CU CQU (6-8)
    'le-doppie-scrivi-la-parola-intera': { ...D2, prefer: ['g2315', 'g2315-2', 'g2315-3-doppie', 'g2315-7', 'g2315-8', 'g2315-12', 'g2315-13', 'g2327', 'g2327-2', 'g2327-7', 'g2327-9', 'g2327-10'] }, 'm-prima-di-p-e-b': { ...D2, prefer: set('g2315', 'mpmb').concat(set('g2326', 'mpmb')) }, 'qu-cu-o-cqu-quercia-cuoco': { ...D2, prefer: set('g2051', 'qucucqu') },
    '2:practise-learning-words': D2, '2:dictation': D2,
    // 5. H, apostrofo, accento (8-9)
    'hai-o-ai-hanno-o-anno': { ...D2, prefer: set('g3062', 'haiaihannoanno') }, 'c-e-ci-sono-c-era': { ...D2, prefer: set('g3062', 'cecera') }, 'una-parola-piccola-con-o-senza': { ...D2, prefer: set('g3062', 'monosillabi') }, '2:elision-apostrophe': { ...D2, types: ['G2-204'] },
    // 6. ascoltare e parlare (10-11)
    '2:discussion-roles': D2, '2:build-on-others-talk': D2, '2:polite-requests': D1, '2:listen-with-a-purpose': D2, '2:give-oral-instructions': D1, '2:listen-and-comment': D1,
    // 7. racconti (12-14)
    '2:predict-and-check': D2, '2:read-and-answer': D2, '2:hard-words-detective': D2, '2:questions-on-and-between-lines': D2, '2:pictures-in-the-head': D1, 'leggi-e-rispondi-neve-mercato-montagna': D3, '2:reading-journal': D1, '2:book-profile': D1,
    // 8. frase e punteggiatura (15-16)
    '2:sentence-boundaries': { ...D2, types: ['G2-274', 'G2-307'] }, '2:sentence-types': D2, '2:question-words': D2, '1:commas-dates-lists': D1, '2:expansion-test': D2, '1:negative-sentences': D1,
    // 9. nomi (17-18)
    '2:capitals-special-names': D2, 'un-gatto-due-gatti-il-plurale': D1, '2:plural-nouns': D1, '2:articles-definite-indefinite': D2, '2:noun-group-agreement': D2, '2:collective-nouns': D1,
    // 10. corsivo (18-19)
    '2:cursive-writing': D2, 'maiuscole-in-corsivo-e-parole-con': D2, '2:read-cursive': { ...D1, types: ['G2-482'] }, '2:copy-correctly': D1, '2:fair-copy': D1,
    // 11. verbi (19-21)
    '2:verb-forms': D2, 'il-presente-io-tu-lui-noi': { ...D2, types: ['G2-317', 'G2-335'] }, 'essere-e-avere-al-presente': D1, 'coniugo-i-verbi-in-are-ere': D2, '2:verb-tenses': { ...D2, prefer: set('g2059', 'passatoprossimo') }, '2:change-the-tense': D2,
    // 12. aggettivi e descrizioni (21-22)
    '2:describe-precisely-with-adjectives': D1, '2:word-classes': D2, 'l-aggettivo-va-d-accordo-con': D1, '2:compare-with-adjectives': D2, '2:describe-a-picture': { ...D2, types: ['G2-299', 'G2-300'], prefer: ['animali-g2299', 'aula-g2299-3', 'facile-cose-che-volano-g2299-3', 'difficile-insetti-e-scarafaggi-g2299-3', 'accessori-g2300-3', 'facile-primavera-g2300-3', 'difficile-mobili-g2300-5'] }, '2:describe-a-character': D2, 'descrivo-una-persona-aspetto-e-carattere': D2,
    // 13. fiabe (23-24)
    '2:fairy-tale-features': D2, '2:two-versions-of-a-tale': D2, '2:retell-with-starters': { ...D2, tool: 'story-line' }, '2:play-a-character': D2, '2:write-short-fairy-tale': D3,
    // 14. poesie (25)
    '2:poem-parts': D2, '2:rhyme-repeat-and-beat': D1, 'imparo-la-poesia-di-marzo-a': D1, '2:tongue-twisters': D1,
    // 15. parole (26-27)
    '2:synonyms': { ...D1, types: ['G2-358'] }, '2:synonyms~doing-stage': D1, '2:two-meanings-in-sentences': D2, '2:root-words': D1, '2:compound-words': D2, 'grande-piccolo-o-falso-il-bottone': D2, 'le-parole-composte-capogiro-segnalibro': D1, '2:prefixes': D2,
    // 16. animali (28-29)
    '2:animal-fact-file': D2, '2:compare-two-animals': D1, '2:text-features': D2, 'indice-e-sommario-trovo-la-pagina': D1, '2:draft-facts-closing': D3, '2:present-with-cue-cards': D2,
    // 17. istruzioni, inviti, lettere (30-31)
    '2:steps-in-order': D1, '2:write-an-instruction': D2, '2:short-message': D1, '2:write-an-invitation': D2, '2:friendly-letter': D2, '2:animal-poster': D2,
    // 18. racconti (31-33)
    '2:story-beginning-ending': D1, '2:plan-story-map': D2, '2:write-story-three-parts': D3, '2:revise-edit-story': D2, '2:publish-and-share': D2,
    // 19. dizionario (33)
    'ordine-alfabetico-anche-con-la-stessa': { ...D1, types: ['G1-264'] }, '3:dictionary-glossary': D2, '2:research-questions-and-sources': D1, '2:typing-fluency': D1,
    // 20. lingue (34)
    '2:languages-around-us': D1, '2:spoken-and-written-language': D1, '2:dialects-ikke': D1, '2:talk-about-a-film': D1, '2:my-practice-plan': D1,
  },
  PLANS: [{ id: 'plan-2-literacy', slug: 'programmazione-annuale-italiano-classe-seconda', grade: '2', subject: 'literacy',
    title: 'Italiano in classe seconda: programmazione annuale di {weeks} settimane', metaTitle: 'Programmazione annuale di italiano, classe seconda',
    metaDescription: 'Programmazione annuale di italiano per la classe seconda: {units} unità di apprendimento settimana per settimana, dall’ortografia ai racconti, con verifiche.',
    units: IDS }],
};
// The name a lesson gives its sheet is the title the sheet prints, where that is not the title of the type (QU, CU, CQU would be called «Zione, gione, cie: ortografia in classe terza»): names.js.
const NAMES = {
  '2:spelling-rules': { 'G2-315': 'Regole di ortografia: ce, ci, che, chi', 'G2-326': 'Classifica le parole: c o ch' },
  'g-o-gh-il-detective-dell': { 'G2-326': 'Classifica le parole: g o gh' },
  'sc-o-sch-scivolo-e-maschera': { 'G2-315': 'Parole con SC e SCH: schede classe seconda', 'G2-326': 'Suono dolce e suono duro di SC: tabella' },
  '2:one-sound-several-spellings': { 'G2-051': 'GLI o LI, GN o NI: schede classe seconda' },
  'il-plurale-con-l-h-lago': { 'G2-328': 'Il plurale dei nomi: -chi, -ghi, -che, -ghe' },
  'le-doppie-scrivi-la-parola-intera': { 'G2-315': 'Regole di ortografia: le doppie' },
  'm-prima-di-p-e-b': { 'G2-315': 'MP e MB: schede classe seconda', 'G2-326': 'Parole con MP, MB, NT, ND in tabella' },
  'qu-cu-o-cqu-quercia-cuoco': { 'G2-051': 'QU, CU, CQU: schede classe seconda' },
  'c-e-ci-sono-c-era': { 'G3-062': 'C’è, ci sono, c’era, c’erano: schede' },
  'una-parola-piccola-con-o-senza': { 'G3-062': 'Monosillabi con e senza accento: classe seconda' },
  '2:read-cursive': { 'G2-482': 'Lettura in corsivo: schede per classe seconda' },
  'coniugo-i-verbi-in-are-ere': { 'G2-485': 'Le tre coniugazioni dei verbi: classe seconda' },
  'l-aggettivo-va-d-accordo-con': { 'G2-486': 'Aggettivi al singolare e al plurale: schede' },
  'le-parole-composte-capogiro-segnalibro': { 'G2-487': 'Parole composte: schede per classe seconda' },
};
for (const [k, t] of Object.entries(NAMES)) { const o = module.exports.OPT[k]; if (!o) throw new Error('no lesson ' + k); module.exports.OPT[k] = { ...o, titles: { ...(o.titles || {}), ...t } }; }
