/** _it-world-2s-disegno.js: works out again, from the finished drawing, the printed table or the text of a page of batch it-world-2s, what a child would count, read or reckon. */
'use strict';
const { posti, grandi, parte } = require('./_it-world-1-disegno.js');
const nbsp = (s) => String(s).replace(/\u00a0/g, ' '), low = (s) => nbsp(s).toLowerCase(), n = (s, re) => (s.match(re) || []).length, num = (s) => { const m = nbsp(s).match(/-?\d+/); return m ? Number(m[0]) : NaN; };
const nude = (h) => h.replace(/<style>[\s\S]*?<\/style>/g, '');
const UNO = { una: 1, uno: 1, un: 1, due: 2, tre: 3 };
/** how much rots away in two months: what is left, in words, from nothing to all */
const RESTA = ['niente', 'quasi niente', 'pochi pezzetti', 'metà', 'quasi tutto', 'tutto'];
const LUCE = { 1: ['sì', 'sì'], 2: ['sì', 'no'], 3: ['no', 'sì'], 4: ['no', 'no'] };
const CATENA = [['ghianda', 'topo selvatico', 'civetta'], ['foglia', 'bruco', 'cinciarella'], ['erba', 'coniglio', 'volpe'], ['erba', 'cavalletta', 'rana'], ['grano', 'topo selvatico', 'gufo'], ['grano', 'cavalletta', 'rana'], ['grano', 'topo selvatico', 'civetta'], ['ghianda', 'topo selvatico', 'gufo']];
/** the first printed table: row label -> numbers */
const tavola = (r, k = 0) => { const t = r.parts.filter((p) => p.kind === 'tab')[k]; return t ? Object.fromEntries(t.righe.map((c) => [low(c[0]), c.slice(1).map((x) => (x === null ? null : nbsp(x)))])) : {}; };
/** strips: name -> printed value */
const strisce = (r) => { const p = r.parts.find((x) => x.kind === 'barre'); return p ? Object.fromEntries(p.items.map((it) => { const m = nbsp(it.text).match(/^(.*?):? (\d+)(?: \p{L}+)?$/u); return m ? [low(m[1].replace(/:$/, '')), Number(m[2])] : [it.text, NaN]; })) : {}; };
const extreme = (o, big) => { const e = Object.entries(o), m = (big ? Math.max : Math.min)(...e.map((x) => x[1])), w = e.filter((x) => x[1] === m); return w.length === 1 ? w[0][0] : 'pari ' + JSON.stringify(o); };
/** every answer here is read off the finished sheet; undefined = the list of read answers decides */
function disegno(id, lv, p, it, r, html) {
  const T = nbsp(it.text), t = low(T), H = nbsp(p.h), G = grandi(html), opt = it.opts.map((o) => o.t), righe = tavola(r), S = strisce(r), testo = nbsp(r.parts.filter((x) => x.kind === 'text').flatMap((x) => x.texts).join(' '));
  if (p.kind === 'barre') { const v = num(T.replace(/^.*?(\d+)(?=\D*$)/, '$1')), u = /dieci (?:minuti|centimetri)|10 ml/.test(H) ? 10 : /un quadretto è un’ora|una casella per ogni/.test(H) ? 1 : NaN; return String(v / u); }
  if (id === 'G2-063' && lv === 1 && p.kind === 'tab') { const f = [...(G.metro || nude(html)).matchAll(/data-w2-metro="(\d+)"/g)].map((m) => m[1]); return f[p.items.indexOf(it)]; }
  if (id === 'G2-063' && lv === 2) { const d = Object.fromEntries(Object.entries(righe).map(([k, v]) => [k, num(v[1]) - num(v[0])])); if (p.kind === 'tab') return String(d[t.replace(/ · .*/, '')]); const A = { altezza: 'l’altezza', piede: 'il piede', mano: 'la mano' }; if (/rimasto uguale/.test(T)) { const z = Object.keys(d).filter((k) => d[k] === 0); return z.length === 1 ? A[z[0]] : 'nessuno: ' + JSON.stringify(d); } if (/di più/.test(T)) return A[extreme(d, true)] || extreme(d, true); if (/di meno/.test(T)) return A[extreme(d, false)] || extreme(d, false); }
  if (id === 'G2-064' && lv === 3 && p.kind === 'tab') { const s = G.bocca || '', c = { 'posti vuoti': n(s, /data-w2-posto="vuoto"/g), 'denti permanenti': n(s, /data-w2-posto="permanente"/g), 'denti da latte ancora in bocca': n(s, /data-w2-posto="latte"/g) }; return String(c[t]); }
  if (id === 'G2-019' && lv === 2) { const O = Object.fromEntries(Object.entries(righe).map(([k, v]) => [k, 24 - num(v[0]) + num(v[1])])); if (p.kind === 'tab') return String(O[t.replace(/ · .*/, '')]); if (/ha dormito di più/.test(T)) return opt.find((o) => low(o) === extreme(O, true)); }
  if (id === 'G2-019' && lv === 3 && /troppo corta/.test(T)) return extreme(S, false);
  if (id === 'G2-595') { if (p.kind === 'order') return String(Object.entries(S).sort((a, b) => a[1] - b[1]).findIndex(([k]) => k === t) + 1);
    if (lv === 1 && p.kind === 'ask') { const v = Object.fromEntries(Object.entries(righe).map(([k, x]) => [k, num(x[0])])), m = num(T); if (/minuti/.test(T)) { const w = Object.keys(v).filter((k) => v[k] === m); return w.length === 1 ? w[0].replace(/^avvolto /, '') : 'più posti: ' + w; } return extreme(v, !/per primo/.test(T)).replace(/^avvolto /, ''); } }
  if (id === 'G2-744' && lv === 2 && p.kind === 'tab') { const c = r.parts.find((x) => x.kind === 'tab').righe.map((x) => num(x[/aperto/.test(T) ? 1 : 2])); return String(c[0] - c[c.length - 1]); }
  if (id === 'G2-744' && lv === 1 && p.kind === 'order') { const f = p.items.map((x) => x.pics[0]).sort(); return String(f.indexOf(it.pics[0]) + 1); }
  if (id === 'G2-902') { const g = [...(G.termometri || '').matchAll(/data-w2-gradi="(\d+)"/g)].map((m) => Number(m[1])), L = Object.fromEntries('ABCD'.split('').slice(0, g.length).map((k, i) => [k, g[i]]));
    if (lv === 2 && p.kind === 'tab') return String(L[T.slice(-1)]); if (lv === 2 && /più (?:bassa|alta)/.test(T)) return extreme(L, /alta/.test(T));
    if (lv === 3) { const d = Object.fromEntries(Object.entries(righe).map(([k, v]) => [k, num(v[0])])); if (p.kind === 'tab') { const m = t.match(/tra (\p{L}+) e (\p{L}+)/u); return String(Math.abs(d[m[1]] - d[m[2]])); } if (/l’acqua gela/.test(T)) return extreme(d, false) && Math.min(...Object.values(d)) <= 0 ? extreme(d, false) : 'nessuno'; if (/meno fredda/.test(T)) return extreme(d, true); if (/più fredda/.test(T)) return extreme(d, false); }
    if (lv === 1 && /giornata è più/.test(T)) return opt.slice().sort((a, b) => num(a) - num(b))[/calda/.test(T) ? 2 : 0]; }
  if (id === 'G2-136' && lv === 2 && p.kind === 'tab') return String(n(G.controlli || '', /indovinato/.test(T) ? /data-w2-esito="1"/g : /data-w2-esito="0"/g));
  if (id === 'G2-071' && /freccia rossa|Il vento viene da …/.test(T)) { const m = (it.pics[0] || '').match(/^ov-(\d+)-b-banderuola/), d = { 0: 'nord', 90: 'est', 180: 'sud', 270: 'ovest' }[m && m[1]]; return p.kind === 'ask' ? opt.find((o) => low(o) === d || low(o).endsWith(' ' + d)) : d; }
  if (id === 'G2-700' && lv === 2) { if (p.kind === 'tab') { const m = t.match(/(prova \d) e la (prova \d)/); return String(Math.abs(S[m[1]] - S[m[2]])); } if (/più alta/.test(T)) return extreme(S, true); }
  if (id === 'G2-701' && lv === 2) { if (p.kind === 'order') return String(Object.entries(S).sort((a, b) => b[1] - a[1]).findIndex(([k]) => k === t) + 1); if (p.kind === 'tab') { const m = t.match(/tra il (\p{L}+) e il (\p{L}+)/u); return String(Math.abs(S['veicolo ' + m[1]] - S['veicolo ' + m[2]])); } }
  if (id === 'G2-694' && lv === 2 && p.kind === 'tab') { const m = testo.match(/escono (\d+) litri/), k = testo.match(/per (\d+) minuti/), u = testo.match(/usa solo (\d+) litri/), a = m[1] * k[1]; return String(/sempre aperto/.test(T) ? a : /chiuso/.test(T) ? u[1] : a - u[1]); }
  if (id === 'G2-694' && lv === 3 && p.kind === 'tab') { const v = Object.values(righe).map((x) => x[0]); return String(v.filter((x) => x === (/accesa/.test(T) ? 'sì' : 'no')).length); }
  if (id === 'G2-693' && lv === 2) { const h = nude(html), a = h.split(/merenda (?=[ABC]<)|merenda&nbsp;(?=[ABC]<)|merenda\u00a0(?=[ABC]<)/).slice(1, 4), v = Object.fromEntries(a.map((x) => [x[0], [...x.matchAll(/data-w2-rifiuti="(\d)"/g)].reduce((q, m) => q + Number(m[1]), 0)])); if (p.kind === 'tab') return String(v[T.slice(-1)]); if (/meno rifiuti/.test(T)) return opt.find((o) => o.slice(-1) === extreme(v, false)); }
  if (id === 'G2-693' && lv === 3 && p.kind === 'tab') return String(S['lunedì'] - S['venerdì']);
  if (id === 'G2-903' && p.kind === 'tab') return LUCE[num(T)][/luce/.test(T) ? 0 : 1];
  if (id === 'G2-696' && lv === 3) { const v = Object.fromEntries(Object.entries(righe).map(([k, x]) => [k, num(x[0])])); if (p.kind === 'order') return String(Object.entries(v).sort((a, b) => b[1] - a[1]).findIndex(([k]) => k === t) + 1); if (p.kind === 'tab') { const m = t.match(/(\p{L}+) e (\p{L}+) insieme/u); return String(v[m[1]] + v[m[2]]); } }
  if (id === 'G2-743' && lv === 3 && p.kind === 'tab') return String([...t.matchAll(/(una|un|due|tre) (formic|ragn)/g)].reduce((a, m) => a + UNO[m[1]] * (m[2] === 'ragn' ? 8 : 6), 0));
  if (id === 'G2-066' && p.kind === 'tab') { const s = G.scatola || '', c = [n(s, /data-w2-onisco="asciutto"/g), n(s, /data-w2-onisco="umido"/g)], u = /umid[ao]$/.test(T) ? 1 : 0; return String(/insieme/.test(T) ? c[u] + num(righe['seconda prova'][u]) : c[u]); }
  if (id === 'G2-023' && lv === 2 && p.kind === 'order') { const v = Object.entries(righe).map(([k, x]) => [k, RESTA.indexOf(x[0])]); if (v.some((x) => x[1] < 0)) return 'parola sconosciuta'; return String(v.sort((a, b) => a[1] - b[1]).findIndex(([k]) => k === t) + 1); }
  if (id === 'G2-803' && lv === 3 && p.kind === 'tocca') { const g = { energia: /past|pane|riso|patat/, crescere: /uov|ceci|fagiol|lenticch|pesce|formagg|latte|pollo|carne/, vitamine: /insalat|carot|mel[ae]|zucchin|pomodor|aranci|broccol|pera|frutta/ }, C = r.parts.find((x) => x.kind === 'text').texts.join(' '), manca = Object.keys(g).filter((k) => !g[k].test(low(C.split('.')[0]))); if (manca.length !== 2) return 'mancano ' + manca; return opt.filter((o) => manca.some((k) => g[k].test(low(o)))).sort().join(', '); }
  if (id === 'G2-702' && lv === 3 && p.kind === 'ask') { const A = r.parts[0].art.map(nbsp), m = opt.filter((o) => !A.includes(nbsp(o))); return m.length === 1 ? m[0] : 'più passi: ' + m; }
  if (id === 'G2-081' && lv === 2 && p.kind === 'ask') { const m = opt.filter((o) => low(testo).includes(low(o).replace(/^(?:il|la|un|una) /, '')) || low(testo).includes(low(o))); return m.length === 1 ? m[0] : 'nel testo: ' + m; }
  if (id === 'G2-857' && lv === 3 && /Quale uccello/.test(T)) { const b = /largo e piatto/.test(testo) ? /anatra/ : /lungo e appuntito/.test(testo) ? /airone/ : /uncino/.test(testo) ? /poiana|aquila/ : /corto e robusto/.test(testo) ? /passero/ : /$^/, m = opt.filter((o) => b.test(o)); return m.length === 1 ? m[0] : 'più uccelli: ' + m; }
  if (id === 'G2-698' && p.kind === 'order') { const L = p.items.map((x) => low(x.text)), c = CATENA.find((x) => L.every((y) => x.includes(y))); return c ? String(c.indexOf(t) + 1) : 'catena sconosciuta: ' + L; }
  return undefined;
}
module.exports = { disegno, posti, grandi, parte };
