/**
 * _no-lit-k-sider.js: all pages of batch no-lit-k in one list. NATIVE = the Norwegian page of a type other languages have too,
 * NEW = the three types this year needed (K-855 to K-857). root() builds one level with its page for the adult.
 */
'use strict';
const K = require('./_no-lit-k-kit.js');
const { side } = require('./_no-lit-k-deler.js');
const ALL = {};
for (const part of ['a', 'b', 'c', 'd', 'e']) for (const [id, p] of Object.entries(require(`./_no-lit-k-sider-${part}.js`))) { if (ALL[id]) throw new Error('no-lit-k: two pages for ' + id); ALL[id] = { id, ...p }; }
const NEWIDS = ['K-855', 'K-856', 'K-857'], pick = (f) => Object.fromEntries(Object.entries(ALL).filter(([id]) => f(id)));
const NEW = pick((id) => NEWIDS.includes(id)), NATIVE = pick((id) => !NEWIDS.includes(id));
/** what only a new type needs: slug, kind of exercise, the goal in the teaching graph, the English title and level lines */
const META = {
  'K-855': { slug: 'one-rhyme-two-ways', exerciseType: 'rhyming-words', point: 'K:one-rhyme-two-ways', needs: 'no-literacy-2', strand: 'Foundational Skills', skillEn: 'Say one rhyme in two forms of the language and hear which words sound the same and which sound different', en: ['One Rhyme, Two Ways', 'Listen to the rhyme. How many fish does each one get? Colour them.', 'Listen to a word in two ways. Same or different? Colour the ring.', 'Draw who gets a fish in your home, and say the rhyme your way.'] },
  'K-856': { slug: 'ways-of-speaking', exerciseType: 'sorting-categories', point: 'K:ways-of-speaking', needs: 'no-literacy-3', strand: 'Speaking and Listening', skillEn: 'Notice that people speak the same language in different ways and that every way is a good one', en: ['We Speak in Many Ways', 'Listen for the word for "I". Which of the two children speaks?', 'Listen for the word for "I". Which of the three children speaks?', 'Listen and colour. Then draw someone who speaks another way.'] },
  'K-857': { slug: 'secret-message-first-words', exerciseType: 'secret-code', point: '1:secret-code', en: ['Secret Message: Pictures Become Letters', 'Find the picture at the top. Write its letter under the picture.', 'Solve the code. Write the letters. Which three words are they?', 'Solve the code and find the secret message.'] },
};
for (const id of NEWIDS) Object.assign(NEW[id], META[id]);
const build = (id, difficulty, ctx) => K.root(ALL[id].mode, (lv, rng, c) => side(ALL[id], lv, rng, c), difficulty, ctx);
module.exports = { ALL, NATIVE, NEW, build };
