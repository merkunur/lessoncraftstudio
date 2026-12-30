/**
 * da-world-2s-new.js: the factory of the nine types that the Danish 2. klasse needed for religion, first aid and work and no type had (batch
 * da-world-2s, Daily Teaching System, 2026-12-30): G2-198 first aid in four steps, G2-197 Joseph, G2-196 Jonah, G2-195 the wise men and the
 * hymn, G2-194 the nativity play, G2-193 the good Samaritan, G2-192 Zacchaeus, G2-191 Pentecost, G2-190 interview a worker. Printed in
 * Danish only until another language adds its own page as a native entry (types/_shared/native/<loc>.*.js).
 */
'use strict';
const K = require('./native/_da-world-2s-kit.js');
const { NEW } = require('./native/_da-world-2s-pages.js');
const EX = { 'G2-198': 'story-sequencing', 'G2-197': 'story-sequencing', 'G2-196': 'story-sequencing', 'G2-195': 'story-sequencing', 'G2-194': 'science-match', 'G2-193': 'story-sequencing', 'G2-192': 'story-sequencing', 'G2-191': 'story-sequencing', 'G2-190': 'family' };
function makeDaWorld2sType(id) {
  const q = NEW[id];
  if (!q) throw new Error('da-world-2s-new: unknown type ' + id);
  return {
    id, slug: q.slug, gradeBand: '2', assetClass: 'icon-placement', exerciseType: EX[id], themeAxis: { applicable: false }, onlyLocales: ['da'],
    difficulty: { 1: {}, 2: {}, 3: {} }, ageRangeByLocale: { da: '7-9' },
    i18n: { en: { title: q.en.title, instruction: q.en.instruction } },
    skillSentence: { da: { full: K.ty(q.full), short: K.ty(q.short) } },
    build(args, ctx) { if (String(args.locale || 'en').slice(0, 2) !== 'da') throw new Error(`${id}: printed in Danish only (no ${args.locale} page yet)`); return K.buildPage(q, args.difficulty, ctx); },
    levelSetWords: K.levelSetWords, verify: K.verify,
  };
}
module.exports = { makeDaWorld2sType };
