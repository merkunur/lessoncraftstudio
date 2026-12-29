/**
 * _da-world-1-tegnet.js: the answers of batch da-world-1 that hang on the drawing or the table of one copy, worked out again from
 * the finished page: votes, birds, degrees, deposit, the map, the postcard, the day of a child. undefined = the item is no such item.
 */
'use strict';
const { low } = require('./_da-world-1-read.js');
const texts = (h) => [...h.matchAll(/<text[^>]*? x="([-\d.]+)" y="([-\d.]+)"[^>]*>([^<]*)/g)].map((m) => ({ x: +m[1], y: +m[2], t: m[3].trim() }));
const FUGL = { musvitter: /talgoxe/, skader: /skjaere/, blåmejser: /blames/, gråspurve: /graspurv/ }, STED = { affar: 'købmanden', parken: 'legepladsen', bibliotek: 'biblioteket', kirke: 'kirken', kioski: 'kiosken' };
const PANT = { laskburk: 1, tomburk: 1, petliten: 1.5, petstor: 3 };
const ekstrem = (V, op) => { const b = Math[op](...V.map((x) => x[1])), h = V.filter((x) => x[1] === b); return h.length === 1 ? h[0][0] : `(${h.length} answers)`; };
/** the map: the places the yellow way goes past, in order from home, and the place across the road */
function kort(v) { const T = texts(v), home = T.find((x) => x.t === 'hjem'), S = [...v.matchAll(/data-sted="([^"]+)" data-xy="([\d.]+),([\d.]+)"/g)].map((m) => ({ n: STED[m[1]], x: +m[2], y: +m[3] })), way = S.filter((s) => s.y > 150).sort((a, b) => Math.abs(a.x - home.x) - Math.abs(b.x - home.x)), off = S.filter((s) => s.y <= 150), R = T.filter((x) => /^[1-4]$/.test(x.t)), P = S.concat({ n: 'skolen', x: home.x < 330 ? 596 : 64, y: 242 });
  return { way: way.map((s) => s.n), off: off.map((s) => s.n), tal: (n) => { const p = P.find((s) => s.n === n); return p && R.slice().sort((a, b) => Math.hypot(a.x - p.x, a.y - p.y) - Math.hypot(b.x - p.x, b.y - p.y))[0].t; } }; }
/** the hours of the day of a child: the colours of the 24 boxes */
const dag = (v) => [...v.matchAll(/<rect x="([\d.]+)" y="4"[^>]*fill="(#[0-9A-F]+)"/g)].map((m) => m[2] === '#7FA8DB');
function tegnet(p, it) {
  const $ = p.$, id = p.id, q = it.t || '';
  if (id === 'G1-957' && /Tæl fuglene/.test(it.h)) { const L = [...(p.big.foderbraet || '').matchAll(/data-fugl="([^"]+)"/g)].map((m) => m[1]); return String(L.filter((x) => FUGL[q].test(x)).length); }
  if (id === 'G1-773' && /stemme/i.test(it.h + q) && it.kind !== 'tf') { const A = p.items.filter((x) => x.kind === 'art'), V = A.map((x, i) => [low(x.t), p.votes[i]]); if (V.length < 2 || V.some((x) => !x[1])) return q ? '(no votes drawn)' : undefined; const n = (w) => (V.find((x) => x[0] === w) || [])[1];
    if (it.kind === 'art') return String(n(low(q))); if (/flest/.test(q)) return ekstrem(V, 'max'); if (/færrest/.test(q)) return ekstrem(V, 'min'); if (/i alt/.test(q)) return String(V.reduce((a, b) => a + b[1], 0)); const m = /flere stemmer fik (.+) end (.+)\?/.exec(q); return m ? String(n(m[1]) - n(m[2])) : undefined; }
  if (id === 'G1-162' && /graderne/.test(it.h)) { const T = texts(p.big.grader || ''), V = T.filter((x) => /^[−-]?\d+°$/.test(x.t)).map((d) => [T.filter((m) => /^[a-z]+$/.test(m.t)).sort((a, b) => Math.abs(a.x - d.x) - Math.abs(b.x - d.x))[0].t, Number(d.t.replace('−', '-').replace('°', ''))]); const m = /Hvilken måned har (\d+) grader/.exec(q); if (m) { const h = V.filter((x) => x[1] === +m[1]); return h.length === 1 ? h[0][0] : '(not one month)'; } return 'i ' + ekstrem(V, /varmest/.test(q) ? 'max' : 'min'); }
  if (id === 'G1-073' && /dag var den|var der (man|tirs|ons|tors|fre)dag/.test(q)) { const m = /mandag tirsdag onsdag torsdag fredag grader \(°C\) ([\d ]+?) \d? ?(?:Sæt|Hvad)|mandag tirsdag onsdag torsdag fredag grader \(°C\) ((?:\d+ ){5})/.exec(p.child), D = ['mandag', 'tirsdag', 'onsdag', 'torsdag', 'fredag'], N = m && (m[1] || m[2]).trim().split(' ').slice(0, 5).map(Number); if (!m || N.length < 5) return '(no table)'; const V = D.map((d, i) => [d, N[i]]); if (/varmeste/.test(q)) return ekstrem(V, 'max'); if (/koldeste/.test(q)) return ekstrem(V, 'min'); return N[D.indexOf(/der (\S+?)\?/.exec(q)[1])] + ' °C'; }
  if (id === 'G1-012' && it.kind === 'art') { const n = it.pant; return n === undefined ? undefined : String(n); }
  if (id === 'G1-777' && p.big.skolevej && (it.kind === 'letters' || /barnet forbi først|det forbi først|ikke forbi/.test(q))) { const k = kort(p.big.skolevej); if (it.kind === 'letters') return k.tal(q) || 'intet på kortet'; if (/ikke forbi/.test(q)) return k.off[0]; return /hjem fra/.test(q) ? k.way[k.way.length - 1] : k.way[0]; }
  if (id === 'G1-067' && p.big.dagbillede && it.kind === 'ask') { const S = dag(p.big.dagbillede); if (S.length !== 24) return '(no day)'; if (/Hvor mange timer/.test(q)) return S.filter(Boolean).length + ' timer'; if (/vågner/.test(q)) return 'kl. ' + S.indexOf(false); if (/skal barnet sove/.test(q)) return 'kl. ' + (S.lastIndexOf(false) + 1); return undefined; }
  if (id === 'G1-656' && p.big.postkort && it.kind === 'ask') { const T = texts(p.big.postkort).map((x) => x.t); if (/år/.test(q)) return T.find((x) => /^19\d\d$/.test(x)); if (/skrevet/.test(q)) return (T.find((x) => /^(Hilsen|Kærlig hilsen) /.test(x)) || '').split(' ').pop(); if (/sendt/.test(q)) return T.find((x) => it.opts.some((o) => o.w === x)) || '(no town)'; if (/så de/.test(q)) return it.opts.map((o) => o.w).filter((w) => T.join(' ').includes('så vi ' + w)).join('/') || '(nothing seen)'; }
  void $; return undefined;
}
/** the deposit on one card: the bottles and cans of the card (read from the raw page, before the drawings go) */
function pant(html) { const cheerio = require('cheerio'), $ = cheerio.load(html), out = []; $('[data-w1-part="art"] [data-c3-item]').each((_, e) => { const c = $(e).closest('.l2-card').length ? $(e).closest('.l2-card') : $(e); out.push(c.find('[data-w1-own]').get().reduce((n, x) => n + (PANT[$(x).attr('data-w1-own').replace(/^.*-/, '')] || 0), 0)); }); return out; }
module.exports = { tegnet, texts, pant, kort };
