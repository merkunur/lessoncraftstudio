/**
 * _nl-world-3-read.js: reads a finished page of batch nl-world-3 back from its markup: everything _nl-world-1-read.js reads, and
 * the parts of this batch: the gaps of a text (with the sentence they stand in), the cells of a table (row and column) and the
 * tick boxes of a table. Used by verify-nl-world-3.js and by the author's dump.
 */
'use strict';
const R1 = require('./_nl-world-1-read.js'), { norm, low } = R1;
const GAT = '…';
function read(html, extra) {
  const p = R1.read(html, extra), { $ } = p;
  /* a text with gaps: the sentence with every gap as …; the number of the gap in that sentence stands in front */
  const gaps = $('#c [data-nl2-gap]').get();
  for (const it of p.items) {
    if (it.el && $(it.el).attr('data-nl2-gap')) { const line = $(it.el).closest('div'), g = line.find('[data-nl2-gap]').get(), c = line.clone(); c.find('[data-nl2-gap]').replaceWith(GAT); it.kind = 'gap'; it.t = norm(c.text()).replace(/\u2060/g, ''); it.i = g.indexOf(it.el); it.q = `${it.i + 1}| ${it.t}`; it.bank = $(it.el).closest('.w1-body').find('.l2-tile,[data-l2-tile]').get().map((e) => norm($(e).text())); }
    else if (it.el && /^c\d+$/.test(it.id) && $(it.el).closest('[data-nl2-table]').length) { const row = $(it.el).parent(), cells = row.children().get(), tab = $(it.el).closest('[data-nl2-table]'), kop = tab.children().first().children().get(); const name = (e) => { const c = $(e).clone(); c.find('svg').remove(); return norm(c.text()); }; it.kind = 'cell'; it.t = `${name(cells[0]) || name(cells[1])} – ${norm($(kop[cells.indexOf(it.el)]).text())}`; it.pic = pic($, cells[0]); it.q = it.t + (it.pic ? ' #' + it.pic : ''); }
  }
  /* tables as plain values: { heads, rows: [[…]] } */
  p.tables = $('#c [data-nl2-table]').get().map((t) => { const k = $(t).children().get(), txt = (e) => { const c = $(e).clone(); c.find('svg').remove(); return norm(c.text()); }; return { h: norm($(t).closest('[data-w1-part]').find('.l2-head').first().text()), heads: $(k[0]).children().get().map(txt), rows: k.slice(1).map((r) => $(r).children().get().map((c) => (txt(c) || ($(c).find('.c3-opt').length ? ($(c).find('.c3-opt').attr('data-c3-right') === '1' ? '[x]' : '[ ]') : '')))), pics: k.slice(1).map((r) => pic($, $(r).children().get()[0])) }; });
  $('#c [data-nl2-table]').each((ti, t) => { const T = p.tables[ti]; $(t).children().slice(1).each((ri, r) => { const o = $(r).find('.c3-opt').get(); if (!o.length) return; const opts = $(r).children().get().map((c, j) => [$(c).find('.c3-opt').first(), j]).filter((x) => x[0].length).map(([e, j]) => ({ w: T.heads[j], right: e.attr('data-c3-right') === '1' })); const pi = $('#c [data-w1-part]').get().indexOf($(t).closest('[data-w1-part]').get(0)), g = opts.filter((x) => x.right).map((x) => x.w); p.items.push({ kind: 'tick', pi, h: T.h, id: `r${ri + 1}`, key: g.join(), opts, pic: T.pics[ri], t: T.rows[ri][0], q: (T.rows[ri].slice(0, 2).filter((x) => !/^\[/.test(x)).join(' ') + (T.pics[ri] ? ' #' + T.pics[ri] : '')).trim() }); }); });
  void gaps; return p;
}
function pic($, e) { const a = R1.PICS, x = $(e).find(a.map((k) => `[${k}]`).join()).first(); return a.map((k) => x.attr(k)).find(Boolean) || ''; }
module.exports = { read, norm, low, PICS: R1.PICS, GAT };
