/**
 * _nl-world-1-read.js: reads a finished page of batch nl-world-1 back from its markup (child page and page for the teacher):
 * parts, items, answer stamps, pictures, big drawings with their letters. Used by verify-nl-world-1.js and by the author's dump.
 */
'use strict';
const cheerio = require('cheerio');
const norm = (s) => String(s).replace(/[\u00A0\u202f]/g, ' ').replace(/\s+/g, ' ').trim(), low = (s) => norm(s).toLowerCase();
const PICS = ['data-w1-own', 'data-w1-scene', 'data-swk-scene', 'data-c3-pic', 'data-s1-art', 'data-swk-obj'];
function read(html, extra) {
  const $ = cheerio.load(`<div id="c">${html.replace(/<style>[\s\S]*?<\/style>/g, '')}</div><div id="t">${extra}</div>`), tx = (e) => norm($(e).text()), root = $('#c [data-dk]');
  const picOf = (c) => { const e = c.find(PICS.map((a) => `[${a}]`).join()).first(); return PICS.map((a) => e.attr(a)).find(Boolean) || ''; };
  const bigs = $('#c [data-w1-big]').get().map((b) => { const v = $(b).find('svg').first(), vb = (v.attr('viewBox') || '0 0 1 1').split(/[ ,]+/).map(Number); return { name: $(b).attr('data-w1-big'), vb, svg: $.html(v), texts: v.find('text').get().map((e) => { let x = Number($(e).attr('x')) || 0, y = Number($(e).attr('y')) || 0; $(e).parentsUntil(v).each((_, g) => { const m = /translate\((-?[\d.]+)[ ,]+(-?[\d.]+)\)/.exec($(g).attr('transform') || ''); if (m) { x += +m[1]; y += +m[2]; } }); return [norm($(e).text()), x, y]; }) }; });
  const words = $('#c').clone(); words.find('*').append(' '); const child = norm(words.text());
  const items = [];
  $('#c [data-w1-part]').each((pi, p) => { const h = tx($(p).find('.l2-head').first()), kind = $(p).attr('data-w1-part');
    $(p).find('[data-c3-item]').each((__, e) => {
      const id = $(e).attr('data-c3-item'), key = norm($(e).attr('data-c3-key') || ''), opts = $(e).find('.c3-opt').get().map((x) => ({ w: norm($(x).attr('data-c3-opt')), right: $(x).attr('data-c3-right') === '1', el: x }));
      if ($(e).attr('data-c3-multi')) { opts.forEach((o) => { const c = $(o.el).closest('.l2-card'), q = picOf(c); o.q = o.w + (q ? ' #' + q : ''); }); items.push({ kind, pi, h, id, key, multi: true, opts }); return; }
      const card = ($(e).closest('.l2-card').length ? $(e).closest('.l2-card') : $(e)).clone(); card.find('.c3-opt').remove(); const pic = picOf(card); card.find('.s1-letter,.c3-letter,.l2-letter').first().remove(); card.find('svg').remove(); card.find('*').append(' ');
      items.push({ kind, pi, h, id, key, opts, pic, t: norm(card.text()), q: (norm(card.text()) + (pic ? ' #' + pic : '')).trim(), el: e }); }); });
  const parts = {}; let lab = ''; $('#t [data-c3-teacherpage]').children().each((_, e) => { if ($(e).attr('data-c3-teacherlabel')) { lab = tx(e); parts[lab] = ''; } else if (lab) parts[lab] += (parts[lab] ? '\n' : '') + $(e).text().replace(/\u00A0/g, ' '); });
  const pt = $('#c [data-w1-part]').get().map((e) => ({ kind: $(e).attr('data-w1-part'), h: tx($(e).find('.l2-head').first()), el: e, t: norm((() => { const c = $(e).clone(); c.find('svg').remove(); c.find('*').append(' '); return c.text(); })()) }));
  return { $, tx, root, bigs, pt, items, parts, id: String(root.attr('data-dk') || '').replace('c3-s1-noso-w1-nl-', '').toUpperCase(), lv: Number(root.attr('data-c3-level')), raw: html, child, teacher: norm(Object.entries(parts).map((x) => x.join(' ¶ ')).join(' ¶ ')) };
}
module.exports = { read, norm, low, PICS };
