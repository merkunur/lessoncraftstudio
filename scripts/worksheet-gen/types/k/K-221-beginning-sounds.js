/** K-221 — Write the beginning sound (initial grapheme) of each picture. LITERACY sound-match. */
'use strict';
const { makeLitSoundMatch } = require('../_shared/lit-sound-match.js');
module.exports = makeLitSoundMatch({
  id: 'K-221', slug: 'beginning-sounds', gradeBand: 'K', exerciseType: 'beginning-sounds', mode: 'beginning',
  spread: true,
  data: require('../../data/literacy/beginning-sounds.json'),
  // live fix 2026-11-30 (a German teacher, Klasse 1): two pictures of the June list, retired in every language; then the
  // native review REVIEW-2: pictures a child of ONE language names with another word, retired there only (`locales`)
  retired: {
    'around the house/glass': { at: '2026-11-30', why: 'a red wine glass: alcohol on a sheet for six-year-olds, and Glas (G) or Wein (W): two answers' },
    'vehicles/jeep': { at: '2026-11-30', why: 'a jeep: a child says Auto (A) or Jeep with dsch, not the J the page wants' },
    'beach/boat': { at: '2026-11-30', locales: ['da', 'fi', 'no', 'it'], why: 'a ship with a cabin and portholes: da «skib» (S) beside båd (B), fi «laiva» (L) beside vene (V) (REVIEW-2), no «skip» (S) beside båt (B) (REVIEW-3), it «nave» (N) beside barca (B) (REVIEW-5): two answers' },
    'vegetables/cabbage': { at: '2026-11-30', locales: ['da'], why: 'a white cabbage read as «hvidkål» or «salat» beside kål (K) (REVIEW-3)' },
    'animals/dog': { at: '2026-11-30', locales: ['en'], why: 'a puppy: «puppy» (P) beside dog (D) (REVIEW-4)' },
    'around the house/mop': { at: '2026-11-30', locales: ['en'], why: 'read as a «broom» (B) beside mop (M) (REVIEW-4)' },
    'Things That Fly/duck': { at: '2026-11-30', locales: ['da', 'no'], why: 'a yellow duckling: «kylling» (K) beside and (A) (REVIEW-4)' },
    'body parts/face': { at: '2026-11-30', locales: ['en', 'no', 'da', 'sv'], why: 'a boy\'s head: en «boy» (B) or «head» (H) beside face (F); no «gutt», «hode» or «fjes» beside ansikt (A) (REVIEW-2); da «dreng» or «hoved» beside ansigt (A), with «dør» on the same page (REVIEW-3); sv «pojke» or «huvud» beside ansikte (A) (REVIEW-5)' },
    'At the Supermarket/lettuce': { at: '2026-11-30', locales: ['nl'], why: 'the Chinese cabbage: «kool» (K) beside sla (S): two answers (REVIEW-2)' },
    'around the house/sink': { at: '2026-11-30', locales: ['da'], why: 'a washbasin is a «håndvask» (H) beside vask (V) (REVIEW-2)' },
    'easter/duckling': { at: '2026-11-30', locales: ['da', 'de'], why: 'da often «and» (A) or «kylling» (K) beside ælling (Æ); de «Küken» (K) as often as «Ente» beside Entchen (E) (REVIEW-2)' },
    'around the house/oven': { at: '2026-11-30', locales: ['fi', 'no'], why: 'a whole cooker: fi «hella» (H) or «liesi» (L) beside uuni (U) (REVIEW-2); no «komfyr» (K) beside ovn (O) (REVIEW-5)' },
    'Things That Fly/bird': { at: '2026-11-30', locales: ['de'], why: 'Vogel begins with the sound /f/: V for Vogel is a spelling fact, not a beginning sound (and a page may hold Fuchs for F) (REVIEW-2)' },
    'spring/birdhouse': { at: '2026-11-30', locales: ['de'], why: 'Vogelhaus begins with /f/ like Vogel (REVIEW-2); a w-sound V word (Vase) is heard as W, so German keeps no V picture' },
    // REVIEW-5: the full read of every drawable picture (2026-11-30)
    'body parts/arm': { at: '2026-11-30', locales: ['de', 'nl', 'sv', 'da', 'no'], why: 'an arm with a hand: «Hand» / «hand» (H) beside Arm / arm (A) (REVIEW-5)' },
    'At the Supermarket/mushroom': { at: '2026-11-30', locales: ['de'], why: 'a red toadstool: «Fliegenpilz» (F) beside Pilz (P) (REVIEW-5)' },
    'easter/flower': { at: '2026-11-30', locales: ['es', 'fr', 'pt'], why: 'a sunflower: «girasol» / «tournesol» / «girassol» beside flor / fleur (F) (REVIEW-5)' },
    'toys/girl': { at: '2026-11-30', locales: ['es', 'no'], why: 'a doll: es «muñeca» (M) beside niña (N); no «dukke» (D) beside jente (J) (REVIEW-5)' },
    'forest creatures/hedgehog': { at: '2026-11-30', locales: ['es'], why: 'read as a «puercoespín» (P) beside erizo (E) (REVIEW-5)' },
    'bakery/waffle': { at: '2026-11-30', locales: ['es'], why: 'waffle: a loan word whose W a Mexican child does not hear as one letter (REVIEW-5)' },
    'toys/car': { at: '2026-11-30', locales: ['en'], why: 'one letter per sound: the /k/ of car is keyed C while key, kite and kiwi key K (REVIEW-5; the C picture goes, the larger K set stays)' },
    'music/xylophone': { at: '2026-11-30', locales: ['fr', 'nl'], why: 'xylophone does not begin with the sound X says (REVIEW-5)' },
    'hospital/tissue': { at: '2026-11-30', locales: ['sv'], why: 'a tissue box: «papper» (P) beside näsduk (N) (REVIEW-5)' },
    'insects and bugs/worm': { at: '2026-11-30', locales: ['da', 'en', 'fr', 'it', 'fi', 'no'], why: 'reads as a snake: «slange» / «snake» / «serpent» / «serpente» / «käärme» beside the worm word (REVIEW-5)' },
    'around the house/pen': { at: '2026-11-30', locales: ['da'], why: 'read as a «kuglepen» (K) or «blyant» (B) beside pen (P) (REVIEW-5)' },
    'At the Supermarket/milk': { at: '2026-11-30', locales: ['da', 'fr'], why: 'a milk bottle: da «flaske» (F) beside mælk (M); fr «bouteille» (B) beside lait (L) (REVIEW-5)' },
    'animals/sheep': { at: '2026-11-30', locales: ['da', 'no', 'sv'], why: 'a lamb: da «lam» (L) beside får (F); no «lam» (L) beside sau (S); sv «lamm» (L) beside får (F) (REVIEW-5)' },
    'body parts/finger': { at: '2026-11-30', locales: ['es', 'fr', 'it', 'pt'], why: 'a pointing hand: «mano» / «main» / «mão» (M) beside dedo / doigt / dito (D) (REVIEW-5)' },
    'toys/ball': { at: '2026-11-30', locales: ['de', 'nl'], why: 'a football: «Fußball» / «voetbal» (F / V) beside Ball / bal (B) (REVIEW-5)' },
    'spring/nest': { at: '2026-11-30', locales: ['en', 'es', 'fr', 'it', 'pt', 'nl', 'no', 'fi'], why: 'a nest with a bird or eggs: the bird or the eggs name it as often as the nest (REVIEW-5)' },
    'around the house/pan': { at: '2026-11-30', locales: ['en'], why: 'read as a «pot» (P) or a «frying pan» (F) (REVIEW-5)' },
    'camping/deer': { at: '2026-11-30', locales: ['en'], why: 'read as a «reindeer» (R) beside deer (D) (REVIEW-5)' },
    'beach/bucket': { at: '2026-11-30', locales: ['fi'], why: 'a sand bucket: «sanko» (S) beside ämpäri (Ä) (REVIEW-5)' },
    'beach/cloud': { at: '2026-11-30', locales: ['es'], why: 'the pink cloud: «algodón de azúcar» (A) beside nube (N) (REVIEW-4-SIBLINGS, ruled)' },
    'breakfast/honey': { at: '2026-11-30', locales: ['es'], why: 'a jar of honey: «frasco» (F) beside miel (M) (REVIEW-4-SIBLINGS, ruled)' },
  },
  // REVIEW-5: every picture keyed with these letters, per language — the sound does not give the letter
  retiredLetters: {
    es: { V: 'b and v are one sound in Mexican Spanish', Z: 'z is said s in Mexican Spanish', K: 'the /k/ of kiwi is keyed C elsewhere' },
    nl: { V: 'an initial v is said f', Z: 'an initial z is said s' },
    fr: { 'É': 'é is the e sound, keyed E elsewhere: one letter per sound', K: 'the /k/ of kiwi and kangourou is keyed C elsewhere' },
    pt: { K: 'the /k/ of kiwi is keyed C elsewhere' },
  },
  i18n: { en: { title: 'Beginning Sounds', instruction: 'Write the letter that each picture begins with.' } },
});
