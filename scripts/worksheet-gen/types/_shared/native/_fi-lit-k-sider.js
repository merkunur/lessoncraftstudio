/**
 * _fi-lit-k-sider.js: all pages of batch fi-lit-k in one list. NATIVE = the Finnish page of a type other languages have too,
 * NEW = the three types this year needed (K-169 to K-171). root() builds one level with its page for the adult.
 */
'use strict';
const fs = require('fs'), path = require('path');
const K = require('./_fi-lit-k-kit.js');
const { side } = require('./_fi-lit-k-deler.js');
const ALL = {};
for (const part of ['a', 'b', 'c', 'd', 'e', 'f']) if (fs.existsSync(path.join(__dirname, `_fi-lit-k-sider-${part}.js`))) for (const [id, p] of Object.entries(require(`./_fi-lit-k-sider-${part}.js`))) { if (ALL[id]) throw new Error('fi-lit-k: two pages for ' + id); ALL[id] = { id, ...p }; }
const NEWIDS = ['K-169', 'K-170', 'K-171'].filter((id) => ALL[id]), pick = (f) => Object.fromEntries(Object.entries(ALL).filter(([id]) => f(id)));
const NEW = pick((id) => NEWIDS.includes(id)), NATIVE = pick((id) => !NEWIDS.includes(id));
/** what only a new type needs: slug, kind of exercise, the goal in the teaching graph, the English title and level lines */
const META = {
  'K-169': { slug: 'my-name-on-the-keyboard', exerciseType: 'letter-knowledge', point: 'K:type-my-name', needs: 'fi-literacy-31', strand: 'Writing', skillEn: 'Find the letters of one\'s own name on a keyboard and type the name', en: ['My Name on the Keyboard', 'Find the keys and colour them. Then find the first letter of your name.', 'Write your name on the keys. Colour the same letters on the keyboard.', 'Write your name and a friend\'s name. Which letters do you both have?'] },
  'K-170': { slug: 'finger-rhyme', exerciseType: 'rhyming-words', point: 'K:finger-rhymes', needs: 'fi-literacy-32', strand: 'Foundational Skills', skillEn: 'Say a finger rhyme, move one finger at a time and name the five fingers', en: ['Finger Rhyme: From Thumb to Little Finger', 'Listen to the rhyme and move your fingers. Colour the fingers.', 'Listen. Which finger comes first? Write 1, 2, 3, 4 and 5 in the boxes.', 'Make your own finger rhyme. Draw a picture for each finger.'] },
  'K-171': { slug: 'is-it-true-in-media', exerciseType: 'sorting-categories', point: 'K:is-it-true-in-media', needs: 'fi-literacy-34', strand: 'Speaking and Listening', skillEn: 'Decide whether a picture, a video or an advertisement shows something true or made up, and know whom to ask', en: ['Is It True? Picture, Video and Advert', 'Can this really happen? Colour the ring: yes or no.', 'Is it true, made up or an advert? Colour the ring.', 'Look at the screen. Draw the same so that it is not true any more.'] },
};
for (const id of NEWIDS) Object.assign(NEW[id], META[id]);
const build = (id, difficulty, ctx) => K.root(ALL[id].mode, (lv, rng, c) => side(ALL[id], lv, rng, c), difficulty, ctx);
module.exports = { ALL, NATIVE, NEW, build };
