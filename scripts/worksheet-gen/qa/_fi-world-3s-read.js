/**
 * _fi-world-3s-read.js: reads a finished page of batch fi-world-3s back from its markup (made from _no-world-2-read.js): the questions,
 * the gaps of a text with their sentence, the cells of a table, the letters in a big drawing (art). Used by verify-fi-world-3s.js.
 */
'use strict';
const cheerio = require('cheerio');
const norm = (s) => String(s).replace(/[\u00A0\u202f]/g, ' ').replace(/\s+/g, ' ').trim(), low = (s) => norm(s).toLowerCase(), bare = (s) => low(s).replace(/[.,!?]+$/, '');
const PICS = ['data-w1-own', 'data-w1-scene', 'data-swk-scene', 'data-c3-pic', 'data-s1-art', 'data-swk-obj'], ALLPICS = PICS.map((a) => `[${a}]`).join();
function read(html, extra) {
  const $ = cheerio.load(`<div id="c">${html.replace(/<style>[\s\S]*?<\/style>/g, '')}</div><div id="t">${extra}</div>`), tx = (e) => norm($(e).text()), root = $('#c [data-dk]');
  const picOf = (c) => { const e = c.find(ALLPICS).first(); return PICS.map((a) => e.attr(a)).find(Boolean) || ''; };
  /* the words inside a picture (a speech bubble), kept before the drawings go */
  $('#c [data-c3-item]').each((_, e) => { const w = $(e).find('svg text').get().map(tx).filter(Boolean).join(' ¶ '); if (w) $(e).attr('data-i-bildet', w); });
  const big = {}; $('#c [data-w1-big]').each((_, e) => { big[$(e).attr('data-w1-big')] = $(e).html(); });
  const votes = $('#c svg').get().filter((v) => $(v).attr('viewBox') === '0 0 200 44').map((v) => $(v).find('path').length);
  const art = $('#c [data-w1-part="art"] svg').get().map((v) => $.html(v)).join('\n').replace(/&#x([0-9a-f]+);/gi, (_, x) => String.fromCodePoint(parseInt(x, 16))); const words = $('#c').clone(); words.find('svg').remove(); words.find('*').append(' '); $('#c svg').remove();
  const items = [], parts = [];
  $('#c [data-w1-part]').each((_, p) => { const h = tx($(p).find('.l2-head').first()), kind = $(p).attr('data-w1-part'), n0 = items.length; const inne = $(p).find('[data-c3-item]'), heads = $(p).find(ALLPICS).get().filter((x) => !inne.get().some((i) => i === x || $.contains(i, x) || $.contains($(i).closest('.l2-card')[0] || i, x))).map((x) => PICS.map((a) => $(x).attr(a)).find(Boolean)); parts.push({ kind, h, heads, right: $(p).find('.l2-card').not('[data-c3-item]').get().map((x) => ({ t: tx(x), pic: picOf($(x)) })) });
    $(p).find('[data-c3-item]').each((__, e) => {
      const id = $(e).attr('data-c3-item'), key = norm($(e).attr('data-c3-key') || ''), opts = $(e).find('.c3-opt').get().map((x) => ({ w: norm($(x).attr('data-c3-opt')), right: $(x).attr('data-c3-right') === '1', el: x }));
      if ($(e).attr('data-c3-multi')) { opts.forEach((o) => { o.pic = picOf($(o.el).closest('.l2-card')); o.q = o.w + (o.pic ? ' #' + o.pic : ''); }); items.push({ kind, h, id, key, multi: true, opts, part: parts.length - 1 }); return; }
      const card = ($(e).closest('.l2-card').length ? $(e).closest('.l2-card') : $(e)).clone(); card.find('.c3-opt').remove(); const pic = picOf(card); card.find('.s1-letter,.c3-letter,.l2-letter').first().remove();
      items.push({ kind, h, id, key, opts, pic, ord: $(e).attr('data-i-bildet') || '', t: tx(card), q: (tx(card) + (pic ? ' #' + pic : '')).trim(), part: parts.length - 1 }); }); void n0; });
  const T = {}; let lab = ''; $('#t [data-c3-teacherpage]').children().each((_, e) => { if ($(e).attr('data-c3-teacherlabel')) { lab = tx(e); T[lab] = ''; } else if (lab) T[lab] += (T[lab] ? '\n' : '') + $(e).text().replace(/\u00A0/g, ' '); });
  return { $, tx, root, big, art, votes, items, parts, T, id: String(root.attr('data-dk') || '').replace('c3-s1-noso-w1-fi-', '').toUpperCase(), lv: Number(root.attr('data-c3-level')), child: norm(words.text()), teacher: norm(Object.entries(T).map((x) => x.join(' ¶ ')).join(' ¶ ')) };
}
const texts = (svg) => [...String(svg || '').matchAll(/<text[^>]*?x="(-?[\d.]+)"[^>]*?y="(-?[\d.]+)"[^>]*>([^<]*)</g)].map((m) => ({ x: +m[1], y: +m[2], t: norm(m[3]) }));
function read2(html, extra) {
  const pre = cheerio.load(`<div id="c">${html.replace(/<style>[\s\S]*?<\/style>/g, '')}</div>`), svgs = pre('#c svg').length, p = read(html, extra), { $ } = p, name = (e) => norm($(e).text()); p.svgs = svgs; p.html = html; for (const k in p.big) p.big[k] = String(p.big[k]).replace(/&#x([0-9a-f]+);/gi, (_, x) => String.fromCodePoint(parseInt(x, 16))).replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&');
  const pic = (e) => { const x = $(e).find(ALLPICS).first(); return PICS.map((a) => x.attr(a)).find(Boolean) || ''; };
  const els = $('#c [data-w1-part]').get().flatMap((q) => $(q).find('[data-c3-item]').get()); p.items.forEach((it, i) => { it.el = els[i]; });
  for (const it of p.items) {
    const e = $(it.el), tab = e.closest('[data-fi3s-table]');
    if (e.attr('data-fi3s-gap')) {
      const line = e.closest('div').clone(), g = e.closest('div').find('[data-fi3s-gap]').get(), i = g.indexOf(it.el); line.find('[data-fi3s-gap]').each((j, x) => { $(x).replaceWith(j === i ? '___' : $(x).attr('data-c3-key')); });
      const s = norm(line.text()).replace(/\u2060/g, ''); it.kind = 'gap'; it.t = (s.split(/(?<=[.!?]) /).find((x) => x.includes('___')) || s); it.q = it.t;
    } else if (tab.length) { const row = e.parent(), cells = row.children().get(), cols = tab.attr('data-fi3s-cols'), head = tab.children().first().children().get(), hn = (j) => (cols === undefined ? name(head[j]) : cols.split('|')[j]); it.kind = 'cell'; const at = cells.indexOf(it.el), earlier = cells.slice(0, at).some((x) => $(x).attr('data-c3-item')), pair = cells.slice(0, at).reverse().find((x) => name(x) && !$(x).attr('data-c3-item')), left = (earlier && pair !== cells[0] ? pair : null) || (name(cells[0]) ? cells[0] : cells[1]); it.t = `${name(left)} – ${hn(at)}`; it.row = cells.map((x) => ($(x).attr('data-c3-item') ? null : name(x))); it.pic = pic(cells[0]); it.q = it.t + (it.pic ? ' #' + it.pic : ''); }
  }
  /* a table of one question has no header row: its column names stand in an attribute */
  const kopf = (t) => ($(t).attr('data-fi3s-cols') === undefined ? null : $(t).attr('data-fi3s-cols').split('|'));
  p.tables = $('#c [data-fi3s-table]').get().map((t) => { const k = $(t).children().get(); return { h: name($(t).closest('[data-w1-part]').find('.l2-head').first()), heads: kopf(t) || $(k[0]).children().get().map(name), rows: k.slice(kopf(t) ? 0 : 1).map((r) => $(r).children().get().map((c) => { const o = $(c).find('.c3-opt'); return o.length ? (o.attr('data-c3-right') === '1' ? '[x]' : '[ ]') : name(c); })) }; });
  /* tick boxes in a table: one answer a row, or none that is right (an opinion) */
  $('#c [data-fi3s-table]').each((ti, t) => { const T = p.tables[ti], part = $('#c [data-w1-part]').get().indexOf($(t).closest('[data-w1-part]').get(0)); $(t).children().slice(kopf(t) ? 0 : 1).each((ri, r) => { const opts = $(r).children().get().map((c, j) => [$(c).find('.c3-opt').first(), j]).filter((x) => x[0].length).map(([o, j]) => ({ w: T.heads[j], right: o.attr('data-c3-right') === '1' })); if (opts.some((o) => o.right)) p.items.push({ kind: 'tick', h: T.h, id: 'r' + ri, key: opts.filter((o) => o.right).map((o) => o.w).join(), opts, pic: pic(r), ord: '', t: T.rows[ri][0], q: (T.rows[ri][0] + ' #' + pic(r)).trim(), part }); }); });
  return p;
}
module.exports = { read: read2, norm, low, bare, texts, PICS };
