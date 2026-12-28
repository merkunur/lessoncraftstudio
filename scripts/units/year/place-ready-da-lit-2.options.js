'use strict';
// Dansk, 2. klasse (2026-12-28): 17 units. See place-ready-units.js. Every choice was made with the text of the pages in view.
const D = { // days of a lesson (default 1); 7-8 sessions of dansk a week are planned
  '2:reading-in-phrases': 2, '2:predict-and-check': 2, '2:hard-words-detective': 2, '2:pictures-in-the-head': 1, '2:questions-on-and-between-lines': 2, '2:tell-the-most-important': 2, '2:partner-reading': 2,
  '2:short-or-long-vowel': 3, '2:spelling-rules': 3, 'kort-vokal-foran-to-forskellige-konsonanter': 3, '2:vowel-length-word-pairs': 3, '2:m-or-mm': 3, 'ugens-staveregel': 3, '2:dictation-vowel-length': 2,
  'saetning-eller-ej': 3, '2:sentence-boundaries': 3, '2:sentence-types': 2, 'hvilket-tegn-passer-til-sidst': 2, '2:capitals-special-names': 3, '2:question-words': 2, '1:joining-words': 3, '2:expansion-test': 2,
  '2:hv-words': 3, '2:j-sound': 3, '2:silent-letters': 4, '2:silent-t-and-g': 4, 'stavedetektiven': 3, '2:sentence-dictation': 3,
  '2:ei-sound-eg-egn': 3, 'hoej-hav-og-skov-oej-av': 3, '2:short-o-for-aa': 3, '2:one-sound-several-spellings': 3, '2:sj-sound': 3, '2:spell-frequent-words': 3, '2:practise-learning-words': 2,
  '2:read-and-answer': 3, 'laes-og-svar-biblioteket-og-kaelkedagen': 3, 'laes-og-svar-bageren-og-skovturen': 3, 'rigtigt-eller-forkert-find-det-i': 3, '2:cloze-context': 3, '2:library-visit': 2, '2:reading-journal': 3,
  '2:fairy-tale-features': 3, '2:two-versions-of-a-tale': 3, '2:play-a-character': 3, '2:write-short-fairy-tale': 4,
  '2:describe-a-picture': 2, '2:retell-with-starters': 3, '2:story-beginning-ending': 2, '2:describe-a-character': 3, '2:plan-story-map': 3, '2:write-story-three-parts': 4, '2:revise-edit-story': 3,
  '2:build-on-others-talk': 2, '2:tell-an-event-orally': 2, '2:present-with-cue-cards': 3, '2:listen-and-comment': 2, '2:give-oral-instructions': 2, '2:polite-requests': 1, '2:words-do-something': 1,
  '1:word-classes': 2, '1:articles': 2, '2:articles-definite-indefinite': 2, '2:plural-nouns': 2, '2:compare-with-adjectives': 2, '2:word-classes': 3,
  '2:verb-forms': 3, '2:present-tense-r': 3, 'nutid-og-datid-i-saetninger': 3, '1:pronouns': 2, '2:pronouns': 2,
  '1:alphabetical-order': 2, '2:synonyms': 2, '2:compound-words': 2, 'orddetektiven': 1, '2:compound-or-two-words': 2, '1:root-words': 1, '2:two-meanings-in-sentences': 2, '2:synonyms~doing-stage': 1,
  '2:rhyme-repeat-and-beat': 2, '2:poem-parts': 1, 'laer-et-digt-udenad': 2, '2:tongue-twisters': 1, '2:spoken-and-written-language': 2, '2:dialects-ikke': 2, '1:listen-to-nynorsk': 1, '2:read-nynorsk-text': 2,
  '2:repeated-reading': 2, '2:read-aloud-with-marks': 3, '2:copy-correctly': 2, '2:writing-tools-and-legible-script': 2, '2:fair-copy': 2, '2:typing-fluency': 2,
  '2:mystery-animal': 2, '2:animal-fact-file': 2, 'fra-faktakort-til-egne-saetninger': 2, '2:text-features': 3, '1:parts-of-digital-texts': 2, '2:draft-facts-closing': 4, '2:steps-in-order': 2, '2:write-an-instruction': 3,
  '2:write-an-invitation': 3, '2:friendly-letter': 3, '2:short-message': 2, '2:animal-poster': 3, '2:book-profile': 2,
};
const OPT = {
  // no carnival story in December, no garden story in November, no snowmen in October
  'laes-og-svar-biblioteket-og-kaelkedagen': { prefer: ['laeseforstaaelse-g2270', 'laeseforstaaelse-g2271', 'laeseforstaaelse-g2270-2', 'laeseforstaaelse-g2270-4'] },
  '2:read-and-answer': { prefer: ['laeseforstaaelse-g2254', 'laeseforstaaelse-g2269', 'laeseforstaaelse-g2254-2', 'laeseforstaaelse-g2254-4'] },
  'hvilket-tegn-passer-til-sidst': { prefer: ['stort-bogstav-og-punktum-dyr-g2281', 'stort-bogstav-og-punktum-frugter-g2311', 'stort-bogstav-og-punktum-mobler-sh-g2281-3', 'stort-bogstav-og-punktum-toj-g2281-6'] },
  '1:word-classes': { prefer: ['ordklasser-legetoj-g1293', 'ordklasser-dyr-g1300', 'ordklasser-kropsdele-g1293-2', 'ordklasser-kokkenredskaber-g1293-6'] },
  '2:reading-in-phrases': { tool: 'reading-easel' },
  '2:retell-with-starters': { tool: 'story-line' },
  '2:tell-an-event-orally': { tool: 'story-line' },
  '2:articles-definite-indefinite': { tool: 'picture-word-wall' },
  'stavedetektiven': { titles: { 'G2-324': 'Hvilken stavemåde er rigtig?' } },
  '2:animal-fact-file': { titles: { 'G2-339': 'Faktakort: sæt ring om det rigtige' } },
  'fra-faktakort-til-egne-saetninger': { titles: { 'G2-341': 'Faktakort: skriv tre sætninger' } },
};
const F = 'da-literacy-2', LIST = require('fs').existsSync(__dirname + '/../../../frontend/content/units/lists/' + F + '.json') ? require('../../../frontend/content/units/lists/' + F + '.json') : { units: [] };
for (const u of LIST.units) for (const p of u.points) { const k = p.id || p.point; OPT[k] = { planDays: D[k] || 1, ...(OPT[k] || {}) }; }
const UNITS = Object.fromEntries(LIST.units.map((u) => [u.id, { endDays: 2 }]));
module.exports = {
  lists: [F], grade: '2', UNITS, OPT,
  PLANS: [{
    id: 'plan-2-literacy', slug: 'aarsplan-dansk-2-klasse', grade: '2', subject: 'literacy',
    title: 'Dansk i 2. klasse: årsplan for {weeks} skoleuger',
    metaTitle: 'Årsplan for dansk i 2. klasse: {units} forløb uge for uge',
    metaDescription: 'Årsplan for dansk i 2. klasse: {units} forløb med læsestrategier, dobbeltkonsonant, stumme bogstaver, ordklasser, historier, digte og fagtekster fordelt på {weeks} skoleuger.',
    units: LIST.units.map((u) => u.id),
  }],
};
