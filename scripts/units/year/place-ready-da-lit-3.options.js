'use strict';
// Dansk, 3. klasse (2026-12-28): 19 units. See place-ready-units.js. Every choice was made with the text of the pages in view.
const D = { // days of a lesson (default 1); 7-8 sessions of dansk a week are planned
  '3:find-a-book-in-the-library': 2, '3:prepare-reading-aloud': 2, '3:story-evidence': 2, '3:central-message': 2, '3:chapter-book-log': 2,
  '3:prior-knowledge': 2, '3:mark-key-words': 2, '3:main-idea-key-details': 2, '3:mind-map': 2, '3:events-cause-effect': 2, '3:opinion-and-reasons': 2,
  'navneord-udsagnsord-og-tillaegsord': 2, '3:noun-four-forms': 2, '3:plural-nouns': 2, '3:endings-that-agree': 2, '3:comparing-adjectives-adverbs': 2, '3:parts-of-speech': 2,
  'nu-og-i-gaar-nutid-og': 3, '3:infinitive-or-present': 3, '3:past-tense-endings': 3, 'skema-over-udsagnsord-at-laese-laeser': 3, '3:perfect-tense': 3, '3:future-tense': 2, '3:transform-a-text': 3,
  '3:story-opening': 2, '3:describe-the-setting': 2, '3:write-story-from-plan': 4, '3:time-words-in-stories': 2, '3:paragraphs': 2, '3:story-endings': 2, '3:revise-a-story': 3, 'to-stjerner-og-et-oenske-respons': 3,
  '3:och-or-att': 2, '3:words-that-sound-alike': 3, '3:e-or-ae': 3, '3:double-consonant-before-ending': 3, '3:spell-common-words': 2, '3:dictionary-glossary': 2, '3:sentence-dictation': 3, '3:proofread-own-text': 2,
  '3:folk-tale-features': 3, '3:kinds-of-traditional-tales': 3, '3:tales-from-around-the-world': 3, '3:norse-myths': 4, '3:know-an-author': 3, '3:write-a-fairy-tale': 4,
  'hvem-er-hun-stedord-i-saetninger': 2, '3:sin-or-hans': 2, '3:de-or-dem': 2, '3:nogen-or-nogle': 2, '3:ligge-or-laegge': 2, '3:ending-ende-or-ene': 2,
  '3:answer-with-evidence': 2, '3:text-features-search-tools': 2, '3:search-words': 2, '3:who-wrote-it-and-why': 2, '3:take-notes-and-sort': 3, '3:maps-diagrams-photos': 2, '3:interview': 3, '3:write-a-fact-text': 4,
  '3:end-marks-own-texts': 2, '3:predicate': 2, '3:subject': 2, '3:comma-before-men': 2, '3:dialogue-and-description': 2,
  '3:poem-rhyme-simile-repetition': 3, '3:write-a-poem': 3, '3:song-lyrics': 2, '3:wordplay': 2, '3:chapters-scenes-stanzas': 3,
  '3:group-discussion': 2, '3:give-and-follow-directions': 2, '3:short-talk': 2, '3:feedback-on-a-talk': 3,
  '2:root-words': 2, '2:prefixes': 2, '3:root-words-in-context': 2, '3:compound-nouns-and-linking-letters': 2, '3:literal-nonliteral': 2,
  '3:measure-reading-fluency': 2,
  '3:comics-and-picture-books': 2, 'lav-en-tegneserie-af-en-fabel': 3, '3:make-a-poster': 2, '3:perform-a-play': 3, '3:read-aloud-to-an-audience': 2,
  '3:write-a-letter-or-invitation': 2, '3:write-for-a-reader': 2, '3:book-review': 2, '3:write-a-report': 3, 'jeg-mener-at-skriv-og-begrund': 2, '3:describe-an-object': 2,
  '3:nordic-neighbours': 2, '3:bokmaal-nynorsk-words': 2, '3:read-nynorsk': 2, '3:dialect-colloquial-standard': 2, '3:compare-languages': 2, '3:spoken-and-written': 2,
};
const OPT = {
  '3:prepare-reading-aloud': { tool: 'reading-easel' },
  '3:sentence-dictation': { tool: 'dictation-desk' },
};
const F = 'da-literacy-3', LIST = require('fs').existsSync(__dirname + '/../../../frontend/content/units/lists/' + F + '.json') ? require('../../../frontend/content/units/lists/' + F + '.json') : { units: [] };
for (const u of LIST.units) for (const p of u.points) { const k = p.id || p.point; OPT[k] = { planDays: D[k] || 1, ...(OPT[k] || {}) }; }
const UNITS = Object.fromEntries(LIST.units.map((u) => [u.id, { endDays: 2 }]));
module.exports = {
  lists: [F], grade: '3', UNITS, OPT,
  PLANS: [{
    id: 'plan-3-literacy', slug: 'aarsplan-dansk-3-klasse', grade: '3', subject: 'literacy',
    title: 'Dansk i 3. klasse: årsplan for {weeks} skoleuger',
    metaTitle: 'Årsplan for dansk i 3. klasse: {units} forløb uge for uge',
    metaDescription: 'Årsplan for dansk i 3. klasse: {units} forløb med bøger, fagtekster, ordklasser, retskrivning, eventyr, komma, digte, fremlæggelse og nabosprog fordelt på {weeks} skoleuger.',
    units: LIST.units.map((u) => u.id),
  }],
};
