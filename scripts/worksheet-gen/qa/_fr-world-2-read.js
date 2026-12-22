/**
 * _fr-world-2-read.js: reads a finished page of batch fr-world-2 back into its questions (used by verify-fr-world-2.js).
 * A question gets a name of its own (kind | heading | words #picture), so that qa/_fr-world-2-facts.js can say what is true.
 */
'use strict';
const cheerio = require('cheerio');
const norm = (s) => String(s).replace(/[\u00A0\u202f]/g, ' ').replace(/\s+/g, ' ').trim(), low = (s) => norm(s).toLowerCase();
const PICS = ['data-w1-own', 'data-w1-scene', 'data-swk-scene', 'data-c3-pic', 'data-s1-art', 'data-swk-obj'];
function read(html, extra) {
  const $ = cheerio.load(`<div id="c">${html.replace(/<style>[\s\S]*?<\/style>/g, '')}</div><div id="t">${extra}</div>`), tx = (e) => norm($(e).text()), root = $('#c [data-dk]');
  const picOf = (c) => { const e = c.find(PICS.map((a) => `[${a}]`).join()).first(); return PICS.map((a) => e.attr(a)).find(Boolean) || ''; };
  const svgs = $('#c [data-w1-big] svg').get().filter((v) => !$(v).parents('svg').length), marks = {};
  svgs.forEach((v) => { const vb = ($(v).attr('viewBox') || '0 0 1 1').split(/[ ,]+/).map(Number); $(v).find('text').each((_, e) => { const x = $(e).text().trim(); if (/^[A-H]$/.test(x)) (marks[x] = marks[x] || []).push([$(e).attr('x') / vb[2], $(e).attr('y') / vb[3]]); }); });
  const big = svgs.map((v) => $.html(v)).join('');
  const words = $('#c').clone(); words.find('svg').remove(); words.find('*').append(' '); const child = norm(words.text()), svgText = svgs.map((v) => $(v).find('text').get().map(tx).join(' ')).join(' ');
  $('#c svg text').remove();
  const items = [], parts = [];
  $('#c [data-w1-part]').each((pi, p) => {
    const h = tx($(p).find('.l2-head').first()), kind = $(p).attr('data-w1-part'), body = $(p).find('.w1-body').first();
    const plain = body.clone(); plain.find('[data-c3-item] .c3-opt').remove(); plain.find('*').append(' '); parts.push({ kind, h, text: norm(plain.text()) });
    if ($(p).find('[data-fr2-gap]').length) { $(p).find('.w1-read > div > div').each((_, d) => { const all = $(d).find('[data-fr2-gap]').get(); all.forEach((g, gi) => { const c = $(d).clone(); c.find('[data-fr2-gap]').each((k, x) => { $(x).replaceWith(k === gi ? '___' : '…'); }); items.push({ part: pi, kind: 'gap', h, id: $(g).attr('data-c3-item'), key: norm($(g).attr('data-c3-key')), t: tx(c), q: tx(c), opts: [], el: g }); }); }); return; }
    if ($(p).find('[data-fr2-table]').length) { const rows = $(p).find('[data-fr2-table]').children('div').get(), head = $(rows[0]).children().get().map(tx); rows.slice(1).forEach((r) => { const C = $(r).children().get(), pic = picOf($(r)), name = C.filter((c) => !$(c).attr('data-c3-item')).map(tx).filter(Boolean).join(' / ') + (pic ? ' #' + pic : ''); C.forEach((c, j) => { if ($(c).attr('data-c3-item')) items.push({ part: pi, kind: 'cell', h, id: $(c).attr('data-c3-item'), key: norm($(c).attr('data-c3-key')), t: name, q: `${name} → ${head[j]}`, col: head[j], opts: [], el: c }); }); }); return; }
    $(p).find('[data-c3-item]').each((__, e) => {
      const id = $(e).attr('data-c3-item'), key = norm($(e).attr('data-c3-key') || ''), opts = $(e).find('.c3-opt').get().map((x) => ({ w: norm($(x).attr('data-c3-opt')), right: $(x).attr('data-c3-right') === '1', el: x }));
      if ($(e).attr('data-c3-multi')) { opts.forEach((o) => { const c = $(o.el).closest('.l2-card'), q = picOf(c); o.q = o.w + (q ? ' #' + q : ''); }); items.push({ part: pi, kind, h, id, key, multi: true, opts }); return; }
      const card = ($(e).closest('.l2-card').length ? $(e).closest('.l2-card') : $(e)).clone(); card.find('.c3-opt').remove(); const pic = picOf(card); card.find('.s1-letter,.c3-letter,.l2-letter').first().remove();
      items.push({ part: pi, kind, h, id, key, opts, pic, t: tx(card), q: (tx(card) + (pic ? ' #' + pic : '')).trim(), el: e });
    });
  });
  const T = {}; let lab = ''; $('#t [data-c3-teacherpage]').children().each((_, e) => { if ($(e).attr('data-c3-teacherlabel')) { lab = tx(e); T[lab] = ''; } else if (lab) T[lab] += (T[lab] ? '\n' : '') + $(e).text().replace(/\u00A0/g, ' '); });
  return { $, tx, root, big, marks, svgText, items, blocks: parts, parts: T, id: String(root.attr('data-dk') || '').replace('c3-s1-noso-w1-fr-', '').toUpperCase(), lv: Number(root.attr('data-c3-level')), raw: html, child, teacher: norm(Object.entries(T).map((x) => x.join(' ¶ ')).join(' ¶ ')) };
}
module.exports = { read, norm, low, PICS };
