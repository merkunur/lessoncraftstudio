'use strict';
// Dansk, 1. klasse (2026-12-28): 16 units. See place-ready-units.js. Every choice was made with the text of the pages in view.
const D = { // days of a lesson (default 1); 8 sessions of dansk a week are planned
  '1:letter-sound-intro': 4, 'm-r-e-og-a': 4, '1:handwriting-start-and-line': 2, 'K:beginning-sounds': 2, 'K:segment-phonemes': 2, 'K:word-picture-match': 2, '1:tricky-words-said-was-of-could': 2,
  '1:talk-rules': 2, '1:show-and-tell': 3, '1:follow-oral-instructions': 2, '1:language-portrait': 2, '1:opinion-and-reason': 2,
  'n-t-aa-og-b': 4, 'v-u-f-og-h': 4, 'K:cvc-build': 2, 'de-hyppige-ord-det-paa-ikke': 2,
  '1:rhyming': 2, '1:syllables-split': 2, '1:syllable-vowel': 2, '1:phoneme-boxes': 2, 'remser-og-smaa-digte': 2,
  'k-og-d': 3, 'g-og-p': 3, 'K:letter-identification': 2, 'j-og-oe': 3, 'y-og-ae': 3, 'de-hyppige-ord-de-den-her': 2, 'en-lyd-i-hver-rude': 3, '1:word-families-syllable-reading': 2, 'c-q-w-x-og-z': 2, 'K:alphabet-order': 2,
  '1:book-talk': 2, '1:characters-setting-events': 2, '1:story-sequencing': 3, '1:borrow-a-library-book': 3, '1:show-a-story-your-way': 3, '1:my-reading-story': 2, '1:connections-and-comments': 2,
  '1:add-change-take-away-a-sound': 3, '1:blends-start': 3, 'laesetaeppet-konsonanter-der-hoerer-sammen': 2, 'laes-ord-i-bidder': 3, 'K:sight-words-reading': 2, '1:spell-picture-words': 3, 'skriv-ordet-til-billedet': 3, 'se-daek-til-skriv-og-tjek': 3,
  'lange-ord-og-hele-saetninger': 2,
  'K:vowels-consonants': 2, '1:two-syllable-words-soft-e': 3, '1:long-or-short-vowel': 3, '1:vowel-letter-two-sounds': 4, '1:first-double-consonants': 4,
  '1:soft-d': 3, 'ng-og-nk-seng-ring-og': 2, 'de-hyppige-ord-ogsaa-mig-dig': 2, 'K:read-decodable-text': 2,
  'K:capital-letter': 2, 'laes-og-goer-to-ting': 2, '1:question-words': 2, '1:unscramble-sentence': 2, '1:read-picture-instructions': 2,
  'hvad-sker-der-bagefter': 2, 'begyndelse-midte-og-slutning': 2, '1:story-key-details': 2, '1:repeated-reading': 2, '1:retell-and-lesson': 2, '1:characters-and-setting-in-a-play': 3, 'K:read-picture-book': 3,
  'K:spaces-between-words': 2, '1:write-a-sentence': 3, '1:write-about-myself': 2, '1:list-and-note': 2, '1:story-writing': 4, '1:revise-and-edit-checklist': 3, '1:keyboard-writing': 2,
  '1:story-or-fact-text': 2, '1:info-text-key-details': 2, '1:text-features': 2, '1:fix-up-strategies': 2, '1:all-about-a-topic': 3,
  '1:opposites': 2, '1:synonyms': 2, '1:words-by-category': 2, 'K:singular-plural': 2, 'K:articles': 2,
  '1:riddles': 2, '1:recite-poem': 2, '1:greeting-card': 2, '1:spring-party-programme': 4,
};
const OPT = {
  '1:handwriting-start-and-line': { tool: 'letter-studio' },
  'm-r-e-og-a': { tool: 'letter-tiles' },
  'K:segment-phonemes': { tool: 'sound-boxes' },
  '1:tricky-words-said-was-of-could': { tool: 'heart-words' },
  'K:cvc-build': { tool: 'letter-tiles' },
  'de-hyppige-ord-det-paa-ikke': { tool: 'heart-words' },
  '1:syllables-split': { tool: 'syllable-splitter' },
  '1:phoneme-boxes': { tool: 'sound-boxes', prefer: ['lydkasser-skovdyr-g1312-2', 'lydkasser-i-supermarkedet-g1312'] },
  '1:story-sequencing': { tool: 'story-line' },
  'hvad-sker-der-bagefter': { tool: 'story-line' },
  'laes-ord-i-bidder': { tool: 'syllable-splitter' },
  'K:letter-formation': { tool: 'letter-studio', prefer: ['bogstavtraening-k238-12-k', 'bogstavtraening-let-k238-48-r', 'bogstavtraening-svaer-k238-86-ae', 'bogstavtraening-k238-8-g'] },
  'skriv-ordet-til-billedet': { tool: 'dictation-desk', prefer: ['skriv-ordet-dyr-g1258', 'skriv-ordet-let-rundt-i-huset-g1258', 'skriv-ordet-svaer-musik-g1258', 'skriv-ordet-insekter-og-kryb-g1258-3', 'skriv-ordet-tilbehor-g1260-3', 'skriv-ordet-let-zoodyr-g1260-5', 'skriv-ordet-svaer-skovdyr-g1260-3'] },
  'diktat-skriv-de-ord-du-hoerer': { tool: 'dictation-desk' },
  'de-hyppige-ord-ogsaa-mig-dig': { tool: 'heart-words' },
  'K:sight-words-reading': { titles: { 'K-390': 'En sætning med et hyppigt ord' }, prefer: ['hyppige-ord-k389-120-vi', 'hyppige-ord-let-k389-21-du', 'hyppige-ord-svaer-k389-222-kan', 'hyppige-ord-k389-123-skal', 'hyppige-ord-k390-120-vi', 'hyppige-ord-let-k390-21-du', 'hyppige-ord-svaer-k390-222-kan'] },
  'K:word-sentence-tracing': { prefer: ['hyppige-ord-k388-109-han', 'hyppige-ord-let-k388-10-hun', 'hyppige-ord-svaer-k388-211-var'] },
  'lange-ord-og-hele-saetninger': { prefer: ['hyppige-ord-k391-173-vil', 'hyppige-ord-let-k391-74-ma', 'hyppige-ord-svaer-k391-223-skal', 'hyppige-ord-k391-176-blev'] },
  // K-629: small books to fold; only the four-page ones of levels B and C fit a child of the first class
  'K:read-picture-book': { titles: { 'K-629': 'Minibog: I frikvarteret', 'K-631': 'I frikvarteret: læs og snak' }, tool: null, prefer: ['miniboeger-k629-ifrikvarteret', 'miniboeger-k631-ifrikvarteret', 'miniboeger-k629-pabiblioteket', 'miniboeger-k629-pastranden'] },
  // K-288 easy, first copy: names of dinosaurs; core, first copy: five words with en and one with et
  'K:articles': { prefer: ['en-eller-et-tilbehor-k288-5', 'en-eller-et-let-mobler-k288-3', 'en-eller-et-uddannelse-sh-k288-4', 'en-eller-et-mobler-sh-k306-6', 'en-eller-et-let-frugter-k306-5'] },
};
const F = 'da-literacy-1', LIST = require('fs').existsSync(__dirname + '/../../../frontend/content/units/lists/' + F + '.json') ? require('../../../frontend/content/units/lists/' + F + '.json') : { units: [] };
for (const u of LIST.units) for (const p of u.points) { const k = p.id || p.point; OPT[k] = { planDays: D[k] || 1, ...(OPT[k] || {}) }; }
const UNITS = Object.fromEntries(LIST.units.map((u) => [u.id, { endDays: 2 }]));
module.exports = {
  lists: [F], grade: '1', UNITS, OPT,
  PLANS: [{
    id: 'plan-1-literacy', slug: 'aarsplan-dansk-1-klasse', grade: '1', subject: 'literacy',
    title: 'Dansk i 1. klasse: årsplan for {weeks} skoleuger',
    metaTitle: 'Årsplan for dansk i 1. klasse: {units} forløb uge for uge',
    metaDescription: 'Årsplan for dansk i 1. klasse: {units} forløb fra bogstaver, lyde og de første ord til små historier og egne tekster, med lektionerne for {weeks} skoleuger.',
    units: LIST.units.map((u) => u.id),
  }],
};
