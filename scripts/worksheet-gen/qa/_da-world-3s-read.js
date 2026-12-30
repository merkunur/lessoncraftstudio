/**
 * _da-world-3s-read.js: reads a finished page of batch da-world-3s into its tasks, rows, pictures, answers and marks (the reader of
 * the sister batch fi-world-1: the same kit). Then every closed item gets a question that stands on its own:
 *   a cell of a table = its row and column; a gap in a text = the words before it; a letter that points to a picture card or to a
 *   list "A: ... B: ..." = the thing the letter stands for (it.raw keeps the letter); an answer that hangs on the text of the copy
 *   = the question and the start of that text.
 */
'use strict';
const cheerio = require('cheerio'), R = require('./_fi-world-1-read.js'), { norm } = R;
const TEKST = new Set(['G3-038', 'G3-426', 'G3-733', 'G3-894', 'G2-049']);
const PIC = ['data-w1-own', 'data-w1-scene', 'data-c3-pic', 'data-s1-art', 'data-swk-scene', 'data-swk-obj'];
const kort = (s) => String(s).replace(/^da3sx-x/, '').replace(/^.*\//, '');
function read(html, extra) {
  const p = R.read(html.replace(/data-da1-ring=/g, 'data-fi1-ring='), extra); p.id = String(p.root.attr('data-dk') || '').toUpperCase().match(/(?:K|G[123])-\d+$/)?.[0] || '';
  const $ = cheerio.load(html.replace(/<style>[\s\S]*?<\/style>/g, '')), els = $('[data-w1-part] [data-c3-item]').get(); if (els.length !== p.items.length) throw new Error('reader: ' + els.length + ' items, ' + p.items.length + ' read');
  /* the cards with a letter under or in them, and the lists with letters */
  const kortet = {}; $('.w1-cap').each((_, e) => { const t = norm($(e).text()), m = t.match(/^([A-H])(?:[: ]+(.+))?$/); if (!m) return; const c = $(e).parent(), a = PIC.map((k) => c.find('[' + k + ']').first().attr(k)).find(Boolean); const n = c.children().get().indexOf(e), under = c.next().children().eq(n); if (m[2]) kortet[m[1]] = m[2]; else if (c.children('.w1-cap').length > 1 && under.length) kortet[m[1]] = norm(under.text()); else if (a) kortet[m[1]] = kort(a); });
  for (const m of p.child.matchAll(/(?:^| )([A-H]): (.+?)(?= [A-H]: | \d [A-ZÆØÅ]|$)/g)) if (!kortet[m[1]]) kortet[m[1]] = m[2];
  p.runeB = $('[data-w1-big="runetekst"]').get().map((e) => $(e).html()); p.runeH = $('[data-w1-big="runetekst"]').get().map((e) => norm($(e).closest('[data-w1-part]').find('.l2-head').first().text()));
  const helt = norm($('.w1-read').get().map((e) => $(e).text()).join(' ')), laes = helt.slice(0, 80) + (p.id === 'G3-426' ? ' ' + (helt.match(/\d[\d.]*/g) || []).join(' ') : '');
  if (p.id === 'G3-416' && p.big.tidslinje) [...p.big.tidslinje.matchAll(/<text[^>]*? x="([-\d.]+)"[^>]*>([A-E])</g)].sort((a, b) => a[1] - b[1]).forEach((m, i) => { kortet[m[2]] = ['købstad', 'brand', 'jernbane', 'fabrik', 'lukning'][i]; });
  p.items.forEach((it, i) => { const e = $(els[i]); it.raw = it.key; if (it.multi) { if (p.big.reklamefoto) { const v = [...p.big.reklamefoto.matchAll(/<text[^>]*>([^<]{4,})/g)].map((m) => m[1]).join(' '); it.opts.forEach((o) => { o.q += ' @' + v; }); } return; }
    if (it.kind === 'art' && /^[A-H]$/.test(it.key)) it.kind = 'letters';
    const tab = e.closest('[data-da3s-table]'); if (tab.length) { const row = e.parent(), C = row.children().get().map((x) => norm($(x).text())), at = row.children().get().indexOf(els[i]), H = tab.children().first().children().get().map((x) => norm($(x).text())); it.q = [C[0] || C.slice(0, at).filter(Boolean)[0] || 'række ' + tab.children().index(row), H[at]].join(' · ') + (/G3-709/.test(p.id) ? ' @' + (C.join('').match(/I/g) || []).length + ' streger' : ''); it.t = it.q; if (p.id === 'G3-894' || p.id === 'G3-078') it.q += ' @' + laes; return; }
    if (e.attr('data-da3s-gap')) { const w = (/nowrap/.test(e.parent().attr('style') || '') ? e.parent().parent() : e.parent()).clone(); const T = []; const go = (n) => { for (const c of n.childNodes || []) { if (c.type === 'text') T.push(c.data); else if ($(c).attr && $(c).attr('data-c3-item')) T.push('\u0001' + $(c).attr('data-c3-item') + '\u0002'); else go(c); } }; go(w[0]); const all = T.join(''), at = all.indexOf('\u0001' + it.id + '\u0002'); it.q = norm(all.slice(0, at).replace(/\u2060/g, '').replace(/\u0001[^\u0002]*\u0002/g, '…')).slice(-60) + ' ___ ' + norm(all.slice(at).replace(/\u2060/g, '').replace(/^\u0001[^\u0002]*\u0002/, '').replace(/\u0001[^\u0002]*\u0002/g, '…')).slice(0, 30); it.t = it.q; return; }
    if (it.kind === 'letters' && /^[A-H]$/.test(it.key) && kortet[it.key]) { it.ting = kortet[it.key]; return; }
    if (TEKST.has(p.id) && it.kind === 'fill') it.q += ' @' + laes;
    
    if (p.id === 'G3-234' && it.kind === 'fill') it.runer = true;
  });
  /* a list to number from 1 is printed with the boxes of the letters */
  p.items.forEach((it) => { if (it.kind === 'letters' && /^\d$/.test(it.key) && /[Ss]kriv 1 til/.test(it.h)) { it.kind = 'order'; p.parts[it.part].kind = 'order'; } });
  return p;
}
module.exports = { ...R, read };
