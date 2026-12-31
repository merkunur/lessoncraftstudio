/** _it-world-2s-read.js: reads a finished sheet of batch it-world-2s back (the reader of batch it-world-1, plus the cells of a table and the strips of boxes, which get their row and column as text). */
'use strict';
const path = require('path'), WG = path.join(__dirname, '..');
const cheerio = require(require.resolve('cheerio', { paths: [WG] })), R1 = require('./_it-world-1-read.js');
const { clean, boxes, line } = R1;
function read(r) {
  const x = R1.read(r), $ = cheerio.load(`<div id="c">${r.bodyHtml.replace(/<style>[\s\S]*?<\/style>/g, '')}</div>`);
  $('#c [data-w1-part]').each((k, e) => { const p = x.parts[k]; if (!['tab', 'barre'].includes(p.kind)) return; p.items = []; p.righe = [];
    const B = $(e).find('.w1-body').first().children('div').first().children(); const H = p.kind === 'tab' ? $(B[0]).children().map((_, h) => clean($(h).text())).get() : [];
    B.each((i, row) => { if (p.kind === 'tab' && !i) return; const C = $(row).children(), lab = clean($(C[0]).text()), pic = $(C[0]).html(); const cells = [lab]; C.each((j, c) => { if (!j) return; const it = $(c).find('[data-c3-item]').addBack('[data-c3-item]').first(); if (it.length) { const text = p.kind === 'barre' || H.length < 3 ? lab : `${lab} · ${H[j]}`; p.items.push({ id: it.attr('data-c3-item'), multi: false, key: clean(it.attr('data-c3-key') || ''), text, opts: [], pics: [], box: true, col: j, riga: p.righe.length }); cells.push(null); } else cells.push(clean($(c).text())); }); void pic; p.righe.push(cells); }); p.testa = H; });
  for (const k of Object.keys(x.tea)) x.tea[k] = x.tea[k].replace(/&nbsp;/g, ' ');
  return x;
}
module.exports = { read, line, clean, boxes };
