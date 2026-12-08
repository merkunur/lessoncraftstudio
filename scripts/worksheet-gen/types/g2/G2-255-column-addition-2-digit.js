/** G2-255 — 2-Digit Column Addition. nt20-VAR variation of G2-251 (same family: column-arithmetic). */
'use strict';
const base = require('./G2-251-column-add-sub.js');
module.exports = {
  ...base,
  id: 'G2-255',
  slug: 'column-addition-2-digit',
  // Level Set 2026-10-05: real levels (level 2 = the published page); level 1 smaller numbers / 4 problems, level 3 harder / more problems
  difficulty: { 1: {"min":10,"max":59,"sumMax":79,"cards":4,"cols":2,"rows":2,"cell":64,"ops":["+"]}, 2: {"min":11,"max":88,"sumMax":99,"cards":6,"cols":3,"rows":2,"ops":["+"]}, 3: {"min":11,"max":88,"sumMax":99,"cards":9,"cols":3,"rows":3,"ops":["+"]} },
  // (Stage F-5, 2026-12-08) German check only (de3-runden-schriftlich, review de-1: "every sum stays two-digit at the level of
  // Klasse 2, "): the three-digit problems of the column family, each a card with
  // its digits (and, in the key, the 1s it carries) as answers. Every other language and every page build are as before:
  // the call goes on to the build with the context it had when this type had no checkPage.
  checkPage(args, ctx) {
    if (String((args || {}).locale || '').slice(0, 2) === 'de') {
      const d = { min: 111, max: 888, sumMax: 999, cards: 6, cols: 3, rows: 2, ops: ['+', '-'] };
      const body = base.build.call(Object.assign(Object.create(this), { difficulty: { check: d } }), { ...args, difficulty: 'check' }, { ...ctx, interactive: false, answerKey: false }).bodyHtml;
      const cards = require('../_shared/column-arithmetic.js').checkCards(body, !!(ctx && ctx.answerKey));
      if (cards.length < 6 || cards.some((c) => !/data-lcs-answer=/.test(c))) throw new Error(this.id + ' checkPage: ' + cards.length + ' problems with their answers');
      return { bodyHtml: require('../../lib/check-page.js').checkGrid(cards, { cols: 3 }), meta: {} };
    }
    return (base.checkPage || this.build).call(this, args, base.checkPage ? ctx : Object.assign({}, ctx, { check: ctx && ctx.answerKey ? false : ctx && ctx.check }));
  },
  i18n: { en: { title: "2-Digit Column Addition", instruction: "Add one place at a time. Start with the ones." } },
};
