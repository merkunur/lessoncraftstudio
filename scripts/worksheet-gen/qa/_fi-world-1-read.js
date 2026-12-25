/**
 * _fi-world-1-read.js: reads a finished page of batch fi-world-1 (the child's sheet and the page for the teacher) into its tasks,
 * rows, pictures, answers and marks. Used by verify-fi-world-1.js and by the harvest of the facts.
 */
'use strict';
const cheerio = require('cheerio');
const norm = (s) => String(s).replace(/\u00AD/g, '').replace(/[\u00A0\u202f]/g, ' ').replace(/\s+/g, ' ').trim(), low = (s) => norm(s).toLowerCase(), bare = (s) => low(s).replace(/[.,!?]+$/, '');
const PICS = ['data-w1-own', 'data-w1-scene', 'data-swk-scene', 'data-c3-pic', 'data-s1-art', 'data-swk-obj'], ALLPICS = PICS.map((a) => `[${a}]`).join();
function read(html, extra) {
  const $ = cheerio.load(`<div id="c">${html.replace(/<style>[\s\S]*?<\/style>/g, '')}</div><div id="t">${extra}</div>`), tx = (e) => norm($(e).text()), root = $('#c [data-dk]');
  const picOf = (c) => { const e = c.find(ALLPICS).first(); return PICS.map((a) => e.attr(a)).find(Boolean) || ''; };
  /* the words inside a picture (a speech bubble), kept before the drawings go */
  $('#c [data-c3-item]').each((_, e) => { const w = $(e).find('svg text').get().map(tx).filter(Boolean).join(' ¶ '); if (w) $(e).attr('data-kuvassa', w); });
  /* the coins beside each box of a price */
  $('#c [data-c3-item]').each((_, e) => { if (!$(e).find('[data-e2b-coin]').length) return; $(e).attr('data-rahat', $(e).find('.c3-opt').get().map((o) => { let b = $(o).parent(); while (b.length && !b.find('[data-e2b-coin]').length) b = b.parent(); return b.find('[data-e2b-coin]').get().reduce((n, c) => n + Number($(c).attr('data-e2b-coin')), 0); }).join()); });
  const big = {}; $('#c [data-w1-big]').each((_, e) => { big[$(e).attr('data-w1-big')] = $(e).html(); });
  const votes = $('#c svg').get().filter((v) => $(v).attr('viewBox') === '0 0 200 44').map((v) => $(v).find('path').length);
  const words = $('#c').clone(); words.find('svg').remove(); words.find('*').append(' '); $('#c svg').remove();
  const items = [], parts = [];
  $('#c [data-w1-part]').each((_, p) => { const h = tx($(p).find('.l2-head').first()), kind = $(p).attr('data-w1-part'), n0 = items.length; const inne = $(p).find('[data-c3-item]'), heads = $(p).find(ALLPICS).get().filter((x) => !inne.get().some((i) => i === x || $.contains(i, x) || $.contains($(i).closest('.l2-card')[0] || i, x))).map((x) => PICS.map((a) => $(x).attr(a)).find(Boolean)); parts.push({ kind, h, heads, right: $(p).find('.l2-card').not('[data-c3-item]').get().map((x) => ({ t: tx(x), pic: picOf($(x)) })) });
    $(p).find('[data-c3-item]').each((__, e) => {
      const id = $(e).attr('data-c3-item'), key = norm($(e).attr('data-c3-key') || ''), opts = $(e).find('.c3-opt').get().map((x) => ({ w: norm($(x).attr('data-c3-opt')), right: $(x).attr('data-c3-right') === '1', el: x }));
      if ($(e).attr('data-c3-multi')) { opts.forEach((o) => { o.pic = picOf($(o.el).closest('.l2-card')); o.q = o.w + (o.pic ? ' #' + o.pic : ''); }); items.push({ kind, h, id, key, multi: true, opts, part: parts.length - 1 }); return; }
      const card = ($(e).closest('.l2-card').length ? $(e).closest('.l2-card') : $(e)).clone(); card.find('.c3-opt').remove(); const pic = picOf(card); card.find('.s1-letter,.c3-letter,.l2-letter').first().remove();
      items.push({ kind, h, id, key, opts, ring: !!$(e).attr('data-fi1-ring'), pic, ord: $(e).attr('data-kuvassa') || '', t: tx(card), q: (tx(card) + (pic ? ' #' + pic : '')).trim(), part: parts.length - 1 }); }); void n0; });
  /* right or wrong is written as a letter into one box */
  for (const it of items) if (it.kind === 'tf' && !it.opts.length) { it.ov = it.key; it.key = { O: 'oikein', V: 'väärin' }[it.key] || '?'; it.opts = ['oikein', 'väärin'].map((w) => ({ w, right: w === it.key })); }
  const T = {}; let lab = ''; $('#t [data-c3-teacherpage]').children().each((_, e) => { if ($(e).attr('data-c3-teacherlabel')) { lab = tx(e); T[lab] = ''; } else if (lab) T[lab] += (T[lab] ? '\n' : '') + $(e).text().replace(/\u00A0/g, ' '); });
  return { $, tx, root, big, votes, items, parts, T, id: String(root.attr('data-dk') || '').replace('c3-s1-noso-w1-fi-', '').toUpperCase(), lv: Number(root.attr('data-c3-level')), child: norm(words.text()), teacher: norm(Object.entries(T).map((x) => x.join(' ¶ ')).join(' ¶ ')) };
}
module.exports = { norm, low, bare, read };
