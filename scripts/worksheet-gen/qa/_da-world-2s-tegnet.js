/**
 * _da-world-2s-tegnet.js: the answers of batch da-world-2s that hang on the drawing or the table of one copy, worked out again from
 * the finished page: the votes on the board, the births on the timeline, the savings in the text. undefined = the item is no such item.
 */
'use strict';
const { low } = require('./_da-world-2s-read.js');
const texts = (h) => [...h.matchAll(/<text[^>]*? x="([-\d.]+)" y="([-\d.]+)"[^>]*>([^<]*)/g)].map((m) => ({ x: +m[1], y: +m[2], t: m[3].trim() }));
const ekstrem = (V, op) => { const b = Math[op](...V.map((x) => x[1])), h = V.filter((x) => x[1] === b); return h.length === 1 ? h[0][0] : `(${h.length} answers)`; };
/** the board of votes: [name, strokes] for the two rows, counted stroke by stroke */
function stemmer(svg) {
  const M = [...svg.matchAll(/<path d="M([-\d.]+),([-\d.]+) L[^"]*"[^>]*stroke="(#FFF7E3|#F6D36B)"/g)].map((m) => +m[2]);
  return texts(svg).sort((x, y) => x.y - y.y).map((x) => [x.t, M.filter((y) => Math.abs(y - (x.y - 8)) < 24).length]);
}
/** the timeline: { 1930: 'Oldefar Svend bliver født', … }, the words over each year */
function linje90(svg) {
  const T = texts(svg), o = {}; for (const y of T.filter((x) => x.y > 100 && /^(1930|1960|1990|2020)$/.test(x.t))) { const X = Math.max(77, Math.min(583, y.x)); o[y.t] = T.filter((x) => x.y < 64 && Math.abs(x.x - X) < 12).sort((p, q) => p.y - q.y).map((x) => x.t).join(' '); } return o;
}
const same = (it, w) => { const o = it.opts.find((x) => low(x.w) === low(w)); return o ? o.w : `(${w})`; };
function tegnet(p, it) {
  const id = p.id, q = it.t || '';
  if (id === 'G2-747' && p.big.stemmetavle) {
    const V = stemmer(p.big.stemmetavle), hi = ekstrem(V, 'max'), n = V.map((x) => x[1]), top = Math.max(...n), low1 = Math.min(...n), m = /^Hvor mange stemte på »(.+)«\?$/.exec(q);
    if (V.length !== 2) return '(no board)';
    if (q === 'Hvad ville flertallet helst?') return hi;
    if (m) return String((V.find((x) => x[0] === m[1]) || [0, '?'])[1]);
    if (q === 'Hvor mange stemte i alt?' || q === 'I alt:') return String(top + low1);
    if (q === 'Hvor mange flere stemmer fik flertallet?' || q === 'Forskellen:') return String(top - low1);
    if (q === 'Flertallet:') return String(top); if (q === 'Mindretallet:') return String(low1);
  }
  if (id === 'G2-912' && p.lv === 1 && it.kind === 'ask') {
    const L = linje90(p.big.tidslinje90), who = (y) => (L[y] || '?').replace(/ bliver født$/, '');
    if (q === 'Hvem blev født først?') return same(it, who(1930)); if (q === 'Hvem er yngst?') return same(it, who(2020)); if (q === 'Hvem blev født i 1960?') return same(it, who(1960)); if (q === 'Hvad skete i 1990?') return same(it, who(1990) + ' blev født.');
  }
  if (id === 'G2-676' && p.lv === 3 && it.kind === 'fill') {
    const m = /har fået (\d+) kr\..* til (\d+) kr\. Hver uge sparer \S+ (\d+) kr\..* en tur koster (\d+) kr\./.exec(p.child.replace(/\u00A0/g, ' ')); if (!m) return '(no text)'; const [, st, pr, uge, tur] = m.map(Number);
    if (/^Så mange penge/.test(q)) return `${pr - st} kr.`; if (/^Så mange uger skal/.test(q)) return `${(pr - st) / uge} uger`; if (/tager én tur/.test(q)) return `${(pr - st + tur) / uge} uger`;
  }
  return undefined;
}
const pant = () => [];
module.exports = { tegnet, texts, pant };
