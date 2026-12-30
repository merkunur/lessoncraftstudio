/**
 * _da-world-3s-tegnet.js: the answers of batch da-world-3s that hang on the numbers of one copy, worked out again from the finished
 * page: the budgets of G3-894. undefined = the item is no such item.
 */
'use strict';
const texts = (h) => [...h.matchAll(/<text[^>]*? x="([-\d.]+)" y="([-\d.]+)"[^>]*>([^<]*)/g)].map((m) => ({ x: +m[1], y: +m[2], t: m[3].trim() }));
const path = require('path'), NAT = path.join(__dirname, '../types/_shared/native/'), DS = (h) => [...String(h).matchAll(/ d="([^"]+)"/g)].map((m) => m[1]).join('|');
function tegnet(p, it) {
  /* the runes on the page are the word of the key, sign by sign (the sixteen signs: lex.dk/runer) */
  if (it.runer) { const B = require(NAT + '_da-world-3s-art.js').big, SOM = { gorm: 'kurm', harald: 'haralt', olaf: 'ulaf', sigrid: 'sikrit', gunnar: 'kunnar', astrid: 'astrit' }, R = p.items.filter((x) => x.runer), D = [...new Set(R.map((x) => x.part))], W = R.filter((x) => x.part === it.part).map((x) => x.key.toLowerCase()).map((w) => (/^To navne/.test(p.runeH[D.indexOf(it.part)]) || /Hvilke navne/.test(it.h) ? SOM[w] || w : w)); let w2; try { w2 = DS(B.runetekst.fn(W)); } catch (e) { w2 = ''; } return DS(p.runeB[D.indexOf(it.part)]) === w2 ? it.key : 'the runes say another word'; }
  /* the votes: strokes counted, sum, first and last place */
  if (p.id === 'G3-709' && it.kind === 'table') return (/@(\d+) streger/.exec(it.q) || [])[1];
  if (p.id === 'G3-709' && ['ask', 'fill'].includes(it.kind)) {
    let V = p.items.filter((x) => x.kind === 'table').map((x) => [x.q.split(' · ')[0], +(/@(\d+) streger/.exec(x.q) || [])[1]]); if (!V.length) V = p.items.filter((x) => x.kind === 'letters').map((x) => [x.q, +x.key]); if (!V.length) return undefined;
    const S = V.slice().sort((a, b) => b[1] - a[1]), n = (w) => (V.find((x) => x[0] === w) || [])[1]; let m;
    if (/Hvad vandt/.test(it.t)) return S[0][0]; if (/andenpladsen/.test(it.t)) return S[1][0]; if (/færrest/.test(it.t)) return S[S.length - 1][0];
    if (/stemte i alt/.test(it.t)) { const so = (L) => L.map(Number).sort((a, b) => a - b).join(), k = it.key.match(/^(\d+) \((.+)\)$/), sum = V.reduce((a, x) => a + x[1], 0); return k && +k[1] === sum && so(k[2].split(' + ')) === so(V.map((x) => x[1])) ? it.key : String(sum); } if ((m = /flere stemte på (.+?) end på (.+?)\?/.exec(it.t))) return String(n(m[1]) - n(m[2]));
  }
  if (p.id === 'G3-426' && it.kind === 'fill') { const H = [...p.child.split('Regn')[0].matchAll(/(\d+) timer?/g)].map((m) => +m[1]).slice(-4), t = (n) => n + (n === 1 ? ' time' : ' timer'); return /i alt/.test(it.q) ? t(H.reduce((a, b) => a + b, 0)) : t(H[1] - H[3]); }
  if (p.id === 'G3-894' && it.kind === 'table') { const N = [...p.child.matchAll(/(\d+) kr\./g)].map((m) => +m[1]), ind = N[0] + N[1], ud = N[2] + N[3]; return (/^indtægter/.test(it.q) ? ind : /^udgifter/.test(it.q) ? ud : ind - ud) + ' kr.'; }
  if (p.id === 'G3-894' && it.kind === 'fill') { const N = [...(/^Du har/.test(it.t) ? it.t : p.child).matchAll(/(\d+) kr\./g)].map((m) => +m[1]); if (/ og får /.test(it.t)) return N[0] + N[1] + ' kr.'; if (/ og bruger /.test(it.t)) return N[0] - N[1] + ' kr.'; if (/Hvor mange uger/.test(it.t)) return N[0] / N[1] + ' uger'; if (/efter 2 uger/.test(it.t)) return 2 * N[1] + ' kr.'; }
  return undefined;
}
module.exports = { texts, pant: () => [], tegnet };
