/** _it-world-1-read.js: reads a finished sheet of batch it-world-1 (and its page for the insegnante) back into parts, items, options, keys and pictures. */
'use strict';
const path = require('path'), WG = path.join(__dirname, '..');
const cheerio = require(require.resolve('cheerio', { paths: [WG] }));
const clean = (s) => String(s).replace(/\u00a0/g, ' ').replace(/\s+/g, ' ').trim();
/** the texts of a node in reading order, one entry a box; words inside drawings only with `svg` */
function boxes($, root, svg = false) {
  const out = []; (function go(n) { $(n).contents().each((_, c) => { if (c.type === 'text') { const t = clean(c.data); if (t) out.push(t); } else if (c.type === 'tag' && c.name !== 'style' && (svg || c.name !== 'svg')) go(c); }); })(root); return out;
}
const pics = ($, root) => { const out = []; const one = (e) => { const a = $(e); const k = a.attr('data-s1-art') || a.attr('data-c3-pic') || a.attr('data-w1-own') || a.attr('data-w1-scene') || a.attr('data-w1-big') || a.attr('data-ns-obj') || a.attr('data-ns-scene') || (e.name === 'img' ? (a.attr('src') || '').replace(/.*themes-512\//, '').replace(/@.*/, '') : ''); if (k) out.push(k.replace(/^it1-/, '')); };
  $(root).find('img,[data-w1-own],[data-w1-scene],[data-w1-big]').addBack('[data-w1-big]').each((_, e) => { if (!$(e).parents('svg').length) one(e); }); return out; };
function read(r) {
  const $ = cheerio.load(`<div id="c">${r.bodyHtml.replace(/<style>[\s\S]*?<\/style>/g, '')}</div>`), parts = [];
  $('#c [data-w1-part]').each((_, e) => {
    const hd = $(e).children().filter((i, x) => $(x).find('.l2-head').length && !$(x).hasClass('w1-body')).first(), body = $(e).find('.w1-body').first();
    const p = { kind: $(e).attr('data-w1-part'), h: clean(hd.find('.l2-head').text()), n: clean(hd.find('.c3-num').text()), items: [], texts: boxes($, body), art: boxes($, body, true), pics: pics($, body), left: [], right: [] };
    const cardOf = (x) => { const a = $(x); if (a.hasClass('l2-card')) return a; const c = a.closest('.l2-card'); return c.length ? c : a; };
    body.find('[data-c3-item]').addBack('[data-c3-item]').each((_i, x) => {
      const multi = $(x).attr('data-c3-multi') === '1', c = cardOf(x), opts = $(x).find('[data-c3-opt]').addBack('[data-c3-opt]').map((_j, o) => ({ t: $(o).attr('data-c3-opt'), right: $(o).attr('data-c3-right') === '1', shown: boxes($, o).join(' '), pics: pics($, multi && $(o).hasClass('c3-opt') ? $(o).closest('.l2-card') : o) })).get();
      const all = boxes($, c), ot = opts.map((o) => o.shown).filter(Boolean); let t = multi ? [] : all.slice(); ot.forEach((o) => { const i = t.indexOf(o); if (i >= 0) t.splice(i, 1); });
      p.items.push({ id: $(x).attr('data-c3-item'), multi, key: multi ? opts.filter((o) => o.right).map((o) => o.t).join(', ') : clean($(x).attr('data-c3-key') || ''), text: t.filter((s) => !/^[a-h]$/.test(s)).join(' '), opts, pics: opts.some((o) => o.pics.length) ? [] : pics($, c), box: !!($(x).hasClass('s1-numbox') || $(x).find('.s1-numbox').length), write: c.find('[data-dk-writerow]').length > 0 });
    });
    if (p.kind === 'match') body.children().each((_i, row) => { const k = $(row).children('.l2-card'); if (k.length === 2) { p.left.push({ t: boxes($, k[0]).join(' '), p: pics($, k[0]) }); p.right.push({ t: boxes($, k[1]).join(' '), p: pics($, k[1]) }); } });
    parts.push(p);
  });
  const tea = {}; const T = cheerio.load(`<div id="t">${((r.extraPages || [])[0] || { bodyHtml: '' }).bodyHtml}</div>`); T('#t [data-c3-teacherlabel]').each((_, e) => { const n = T(e).next(); tea[clean(T(e).text())] = String(n.html() || '').replace(/<br\s*\/?>/g, '\n').replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/\u00a0/g, ' ').trim(); });
  return { parts, tea, sheet: boxes($, $('#c')), withArt: boxes($, $('#c'), true) };
}
/** an item in one line, options in alphabetical order, the right one in capitals marks */
const line = (p, it) => `${p.h} | ${it.text}${it.pics.length ? ' {' + it.pics.join(', ') + '}' : ''}${it.opts.length ? ' [' + it.opts.map((o) => (o.right ? '*' : '') + (o.t || o.shown) + (o.pics.length ? ' {' + o.pics.join(',') + '}' : '')).sort((a, b) => a.replace('*', '').localeCompare(b.replace('*', ''))).join(' / ') + ']' : ''} = ${it.key}`;
module.exports = { read, line, clean, boxes };
