'use strict';
// Italiano, classe prima (2026-12-31, UI1): only the first four units of it-literacy-1.json (school weeks 1 to 6). The other 19 and the plan of the year belong to UI2 (FOR-UI2.md).
// About eight hours of italiano a week are planned here; the rest is reading aloud, quaderno and free talk.
const D1 = { planDays: 1 }, D2 = { planDays: 2 };
module.exports = {
  lists: ['it-literacy-1'], grade: '1', only: ['it1-ita-vocali', 'it1-ita-parlare', 'it1-ita-m-l-s-n', 'it1-ita-rime'],
  UNITS: { 'it1-ita-vocali': { endDays: 1 }, 'it1-ita-parlare': { endDays: 1 }, 'it1-ita-m-l-s-n': { endDays: 1 }, 'it1-ita-rime': { endDays: 1 } },
  OPT: {
    // 1. le vocali (settimane 1-2)
    '1:talk-rules': D2, '1:sit-and-hold-the-pencil': D2, '1:letter-sound-intro': { planDays: 3, tool: 'letter-studio' }, 'le-vocali-i-e-u': { ...D2, tool: 'letter-studio' }, 'K:beginning-sounds': { ...D2, core: { 'K-571': 1 } }, 'K:letter-formation': { ...D2, tool: 'letter-studio' }, 'K:vowels-consonants': D2,
    // 2. ascoltare e parlare (3)
    '1:show-and-tell': D2, '1:follow-oral-instructions': D1, '1:language-portrait': D1, '1:ask-to-clear-it-up': D1, '1:book-talk': D2,
    // 3. M, L, S, N (4-5)
    'm-e-l-mela-luna': { ...D2, tool: 'letter-tiles' }, '1:word-families-syllable-reading': { ...D2, core: { 'G1-683': 1 }, noHard: ['G1-683'], titles: { 'G1-683': 'Dai suoni alla sillaba: MA, LA' }, tool: 'blending-board' }, 's-e-n-sole-nave': { ...D2, tool: 'letter-tiles' }, 'K:segment-phonemes': { ...D2, tool: 'sound-boxes', prefer: ['scatole-dei-suoni-facile-primavera-k318-2', 'scatole-dei-suoni-parti-del-corpo-k318-4', 'scatole-dei-suoni-giocattoli-k318-3', 'scatole-dei-suoni-campeggio-k318-5'] }, '1:tricky-words-said-was-of-could': { ...D2, tool: 'heart-words' }, 'K:word-picture-match': { ...D2, tool: 'picture-word-wall' },
    'K:read-decodable-text': { planDays: 3, titles: { 'K-628': 'I miei primi libretti' }, prefer: ['libretti-k628-lamela', 'libretti-k628-nina', 'libretti-k628-solesole'] },
    // 4. rime (6)
    '1:rhyming': { ...D1, activity: 'rhyme-shop.rhyme.rf-k-2-a', prefer: ['parole-in-rima-difficile-g1309-12'] }, 'completa-la-filastrocca': D1, '1:counting-out-rhymes': { ...D1, core: { 'G1-002': 1 } }, '1:riddles': { ...D1, core: { 'G1-003': 1 } }, '1:syllables-split': { ...D1, tool: 'syllable-splitter', prefer: ['scatole-dei-suoni-primavera-g1313-5', 'scatole-dei-suoni-animali-dello-zoo-g1313-2'] }, 'piove-piove-leggo-e-recito-una': D2,
  },
  PLANS: [],
};
