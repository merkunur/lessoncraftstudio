'use strict';
// Italiano (2026-12-31, UI1): i discorsi e le parole, 5 anni (13 units, the whole year). Class 1 has its own file (place-ready-it-lit-1a.options.js). Every choice was made with the text of the pages in view.
// Two days for a proposal: the circle with everybody, then the small group with the thing in the hand (and, for those who want it, the sheet). One day where the proposal is one game.
const D1 = { planDays: 1 }, D2 = { planDays: 2 };
const K = ['itk-ita-accoglienza', 'itk-ita-orecchie', 'itk-ita-filastrocche', 'itk-ita-storie', 'itk-ita-sillabe', 'itk-ita-pregrafismo', 'itk-ita-nome', 'itk-ita-parole', 'itk-ita-teatro', 'itk-ita-suoni', 'itk-ita-libri', 'itk-ita-racconto', 'itk-ita-lingue'];
module.exports = {
  lists: ['it-literacy-k'], grade: 'K', only: K,
  UNITS: Object.fromEntries(K.map((id) => [id, { endDays: 1 }])),
  OPT: {
    // 1. accoglienza (settimane 1-2)
    'K:greet-ask-and-tell': D2, 'K:talk-rules': D2, 'K:voice-that-fits': D1, 'K:ask-for-help': D2, 'K:teach-a-game': D2,
    // 2. orecchie (3-4)
    'K:whole-body-listening': D2, 'K:listening-to-noises': D2, 'K:same-or-different-words': D2, 'K:listen-and-follow-directions': D2,
    // 3. filastrocche (5-7)
    'K:rhyme-and-beat-in-poems': D2, 'K:rhyme': { ...D2, activity: 'rhyme-shop.rhyme.rf-k-2-a', prefer: ['parole-in-rima-difficile-k352-12'] }, 'K:finish-the-rhyme': D2, 'K:finger-rhymes': D2, 'memory-delle-rime-gioco-a-coppie': D2, 'quale-non-fa-rima-trova-l': D2, 'K:make-the-sounds': D1,
    // 4. storie (8-10)
    'K:story-who-where': { ...D2, activity: 'story-spine.role.rl-k-3' }, 'K:story-sequencing': { ...D2, tool: 'story-line' }, 'K:retell-beginning-middle-end': { ...D2, activity: 'wake-up-pip.retell-story.rl-k-2' }, 'K:predict-and-find-clues': D2, 'K:problem-and-solution': D2, 'K:new-word-in-a-story': D2,
    // 5. sillabe (11-13)
    'K:long-and-short-words': D2, 'K:count-syllables': { ...D2, tool: 'syllable-splitter', prefer: ['consapevolezza-fonologica-k233-3', 'consapevolezza-fonologica-k233-5', 'consapevolezza-fonologica-k234'] }, 'batti-le-mani-quante-volte': D2, 'K:how-many-words': D2, 'K:syllable-blend-take-away-swap': D2, 'K:same-syllable': D2, 'K:two-words-make-one': D2,
    // 6. pregrafismo (14-16)
    'K:left-to-right': D2, 'K:pre-writing-strokes': { ...D2, prefer: ['pregrafismo-facile-animali-della-fattoria-k236-42', 'pregrafismo-animali-della-fattoria-k236-140', 'pregrafismo-difficile-animali-della-fattoria-k236-239', 'pregrafismo-creature-della-foresta-k236-147', 'pregrafismo-facile-cose-che-volano-k244-3', 'pregrafismo-aula-k244-3'] }, 'croci-cerchi-quadrati-e-triangoli': { ...D2, prefer: ['pregrafismo-facile-musica-k385', 'pregrafismo-mobili-k385-2', 'pregrafismo-difficile-emozioni-k385-3', 'pregrafismo-ufficio-postale-k385-4', 'pregrafismo-facile-forme-k386-5', 'pregrafismo-dinosauri-k386-2', 'pregrafismo-difficile-colazione-k386-3'] }, 'onde-occhielli-e-spirali': { ...D2, prefer: ['pregrafismo-facile-animali-dello-zoo-k245-5', 'pregrafismo-frutta-k245', 'pregrafismo-difficile-mobili-k245-5', 'pregrafismo-colazione-k245-5', 'pregrafismo-facile-rettili-e-anfibi-k246-5', 'pregrafismo-veicoli-k246', 'pregrafismo-difficile-verdure-k246'] }, 'montagne-a-zigzag-e-onde-del': D2, 'completa-e-collega-i-disegni': { ...D2, prefer: ['pregrafismo-facile-mobili-k387-5', 'pregrafismo-attivita-k387-2', 'pregrafismo-difficile-animali-domestici-k387', 'pregrafismo-parti-del-corpo-k387-4'] },
    // 7. nome (17-18)
    'K:write-my-name': D2, 'scrivo-il-mio-nome': { ...D2, tool: 'letter-studio' }, 'le-lettere-che-sono-mie': D2, 'K:type-my-name': D1, 'K:all-about-me-personal': D2,
    // 8. parole (19-21)
    'K:category-sort': { ...D2, tool: 'sorting-hoops', activity: 'mims-baskets.category-sort.l-k-5-a' }, 'K:category-odd-one-out': { ...D2, tool: 'wodb' }, 'K:opposites': { ...D2, activity: 'opposites.antonyms.k-l-5-b' }, 'K:two-meanings': D2, 'K:act-out-verbs': D2, 'K:describe-and-say-more': D2,
    // 9. teatro (22-23)
    'K:tale-characters': D2, 'K:characters-in-a-play': D2, 'K:character-feelings': D2, 'K:compare-two-stories': { ...D2, activity: 'willow-story-corner.compare-tales.rl-k-9' }, 'K:picture-talk': D1,
    // 10. suoni (24-26)
    'con-quale-suono-comincia': { ...D2, activity: 'choice-board.beginning-sound.rf-k-3-a', types: ['K-228', 'K-221'] }, 'lo-stesso-suono-all-inizio': D2, 'a-o-o-ascolto-la-prima': { ...D2, prefer: ['lettera-della-settimana-facile-k328-18-a', 'lettera-della-settimana-k328', 'lettera-della-settimana-k328-15-u'] }, 'K:onset-rime-blend': { ...D2, activity: 'choice-board.onset-rime-blend.rf-k-2-c' }, 'K:push-the-sounds': D2, 'K:label-first-sounds': D2,
    // 11. libri (27-29)
    'K:print-around-us': D2, 'K:book-parts': D2, 'K:spoken-written-words': D2, 'K:fact-book-or-story-book': D2, 'K:choose-a-book-and-read': D2, 'K:numbered-steps-how-to': D2,
    // 12. racconto (30-32)
    'K:tell-an-experience': D2, 'K:say-what-i-did': D2, 'K:dictate-a-story': D2, 'K:write-for-a-reason': D2, 'K:make-the-sentence-longer': D2,
    // 13. lingue (33-34)
    'K:bilingual-cards': D2, 'K:same-tale-two-languages': D2, 'K:share-and-celebrate': D2, 'K:class-thank-you-note': D2,
  },
  PLANS: [{
    id: 'plan-k-literacy', slug: 'programmazione-annuale-italiano-infanzia-5-anni', grade: 'K', subject: 'literacy',
    title: 'I discorsi e le parole, 5 anni: programmazione annuale di {weeks} settimane',
    metaTitle: 'Programmazione annuale infanzia 5 anni: linguaggio',
    metaDescription: 'I discorsi e le parole, 5 anni: programmazione annuale di {weeks} settimane con {units} unità, dalle rime e dalle sillabe al pregrafismo, al nome e alle storie.',
    units: K,
  }],
};
