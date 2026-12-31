/** _it-world-3-read.js: reads a finished sheet of batch it-world-3 back: the reader of batch it-world-2s, plus the parts of class 3 (a text with gaps, short questions with lines of their own, a time line). */
'use strict';
const path = require('path'), WG = path.join(__dirname, '..');
const cheerio = require(require.resolve('cheerio', { paths: [WG] })), R2 = require('./_it-world-2s-read.js');
const { clean, boxes, line } = R2;
function read(r) {
  const x = R2.read(r), $ = cheerio.load(`<div id="c">${r.bodyHtml.replace(/<style>[\s\S]*?<\/style>/g, '')}</div>`);
  $('#c [data-w1-part]').each((k, e) => { const p = x.parts[k], b = $(e).find('.w1-body').first(); p.righeScritte = b.find('[data-dk-writerow]').length;
    if (p.kind === 'buchi') { p.items = []; const T = b.find('[data-w3-testo]'); p.parole = b.find('[data-w3-parole]').length ? boxes($, b.find('[data-w3-parole]')).filter((t) => t !== 'Parole:') : [];
      T.find('[data-w3-buco]').each((_, g) => { p.items.push({ id: $(g).attr('data-c3-item'), multi: false, key: clean($(g).attr('data-c3-key')), opts: [], pics: [], box: true }); $(g).text('\u0001'); });
      const t = T.children('div').map((_, d) => clean($(d).text())).get().join(' '), S = t.split(/(?<=[.!?:;]»?)\s+(?=[\p{Lu}«\u0001])/u); let i = 0; p.texts = [t.replace(/\u0001/g, () => `☐${++i}`)]; i = 0;
      S.forEach((s) => { const n = (s.match(/\u0001/g) || []).length; for (let j = 0; j < n; j++) { let q = -1; p.items[i++].text = s.replace(/\u0001/g, () => (++q === j ? '☐' : '…')); } }); p.art = p.texts.concat(p.parole); }
    if (p.kind === 'aperte') { p.items = b.find('[data-w3-domanda]').map((i, d) => ({ id: 'd' + (i + 1), multi: false, key: clean($(d).attr('data-w3-key')), text: boxes($, d).filter((s) => !/^[a-h]$/.test(s)).join(' '), opts: [], pics: [], write: true, aperta: true, righe: $(d).find('[data-dk-writerow]').length })).get(); p.texts = p.items.map((i) => i.text); }
    if (p.kind === 'linea') { const ev = {}; b.find('[data-w3-evento]').each((_, d) => { const B = boxes($, d); ev[B[0]] = B.slice(1).join(' '); }); p.eventi = ev; p.tacche = b.find('[data-w3-linea] .w1-cap').map((_, d) => clean($(d).text())).get(); p.sotto = b.children('.w1-cap').map((_, d) => clean($(d).text())).get().join(' ');
      p.items = b.find('[data-c3-item]').map((_, d) => { const L = $(d).attr('data-c3-key'); return { id: $(d).attr('data-c3-item'), multi: false, key: ev[L] || '?', lettera: L, text: clean($(d).parent().find('.w1-cap').text()), opts: [], pics: [], box: true }; }).get(); }
  });
  return x;
}
module.exports = { read, line, clean, boxes };
