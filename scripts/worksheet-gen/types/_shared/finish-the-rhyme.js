/**
 * finish-the-rhyme.js: "finish the rhyme" (point K:finish-the-rhyme), one task for every language that brings a bank
 * (Batch nl-lit-3, 2026-12-22; Dutch bank data/literacy/nl-lit-3-rijm.js, Norwegian may add its own).
 * An adult reads two lines aloud, the last word is missing. Level 1: three verses, two pictures. Level 2: four verses, three
 * pictures, one of which fits the sentence and does not rhyme. Level 3: three verses without pictures to choose from (the
 * child draws the rhyme) and a rhyme of one's own.
 *   finishTheRhyme(kit, bank) gives the page { mode, band, title, aim, hint, fn } for kit.page(page, bank, args, ctx).
 * The type file is not here: the number comes from the lead (a K number that belongs to no batch yet).
 */
'use strict';
module.exports = function finishTheRhyme(K, B) {
  const { X, W, pic, txt, t, sec, deal, nth, col } = K;
  const picture = (w, size) => ({ text: w, html: pic(w, size) });
  const fn = ({ level, v }, rng) => {
    const rows = deal(B.v, level === 2 ? 4 : 3, v + 2 * (level - 1), 'r' + level), size = level === 1 ? 132 : 80;
    const verse = (x) => `<div style="flex:1 1 0;min-width:0;display:flex;align-items:center;gap:12px">${pic(x.s, [0, 110, 56, 84][level])}<div style="flex:1 1 0;min-width:0;display:flex;flex-direction:column;gap:3px">${txt(x.a, { fs: level === 2 ? 16.5 : 17, style: 'flex:0 0 auto;' })}${txt(x.b + '\u00a0…', { fs: level === 2 ? 16.5 : 17, style: 'flex:0 0 auto;' })}</div></div>`;
    const card = (html) => K.card(html, { pad: ['', '21px 14px', '23px 10px', '9px 14px'][level], gap: 10 });
    const spot = rng.shuffle(level === 1 ? [0, 1, v % 2] : [0, 1, 2, v % 3]);
    if (level < 3) return [sec(B.t.choose, () => col(rows.map((x, i) => { const wrong = level === 1 ? [x.n] : rng.shuffle([x.n, x.f]), o = wrong.slice(); o.splice(spot[i], 0, x.r); return card(verse(x) + X.pick(o.map((w) => picture(w, size)), o.indexOf(x.r), { h: size + 14, pad: level === 1 ? 7 : 4, gap: 8, calc: 'rijm:' + x.s })); }), 14))];
    const own = nth(B.own, v), box = (w, h) => `<div data-lc-open="1" style="width:${w}px;flex-shrink:0">${K.K.drawBox(w, h, '')}</div>`;
    return [sec(B.t.draw, () => col(rows.map((x) => K.geschreven(x.r, card(verse(x) + box(190, 118)), 'rijm:' + x.s)), 9)), sec(B.t.own, () => card(`${pic(own, 92)}${t('+', 30, { teal: true })}<div data-lc-open="1" style="flex:1 1 auto">${K.K.drawBox(W - 200, 128, '')}</div>`))];
  };
  return { mode: 'maak-rijm', band: 'K', title: B.title, aim: B.aim, hint: B.hint, fn };
};
