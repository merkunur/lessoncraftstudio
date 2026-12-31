/** _it-world-1-disegno.js: works out again, from the finished drawing or the printed table of a page of batch it-world-1, what a child would count or see. */
'use strict';
const nude = (h) => h.replace(/<style>[\s\S]*?<\/style>/g, '');
/** the big drawings of a page: name -> html */
const grandi = (html) => { const h = nude(html), out = {}; for (const m of h.matchAll(/data-w1-big="([^"]+)"/g)) { const j = h.indexOf('</svg>', m.index); out[m[1].replace(/#.*/, '')] = h.slice(m.index, j < 0 ? undefined : j); } return out; };
/** the letters and figures printed in a drawing: letter -> [x, y] */
const posti = (html) => Object.fromEntries(Object.entries(grandi(html)).map(([b, s]) => [b, Object.fromEntries([...s.matchAll(/<text[^>]*? x="([-\d.]+)" y="([-\d.]+)"[^>]*>([A-H1-4])<\/text>/g)].map((m) => [m[3], [Math.round(m[1]), Math.round(m[2])]]))]));
const n = (s, re) => (s.match(re) || []).length, low = (s) => String(s).toLowerCase(), nbsp = (s) => String(s).replace(/\u00a0/g, ' ');
/** the piece of html of one part, by its kind and order */
const parte = (html, kind, k = 0) => { const h = nude(html), a = [...h.matchAll(/data-w1-part="([^"]+)"/g)], i = a.map((m, x) => [m[1], x]).filter((x) => x[0] === kind)[k]; return i ? h.slice(a[i[1]].index, a[i[1] + 1] ? a[i[1] + 1].index : undefined) : ''; };
const VEDI = { // what must stand in the drawing when the thing is there
  'il sassolino': 'fill="#B9BBB6"', 'il lombrico': 'd="M-26,6 Q-18,-10 -6,0', 'il guscio vuoto': 'spring/snail', 'la radice': 'd="M-4,-26 Q2,-6 -2,10', 'la foglia secca': 'd="M-24,0 Q0,-20 24,0', 'la ghianda': 'miscellaneous/acorn',
  'l’albero': 'height="18"', 'il negozio': 'width="27.6"', 'la panchina': 'width="30"', 'il campanile': 'height="88"', 'la fontana': 'd="M0,-22 Q-9,-34 -12,-17', 'la vasca con la sabbia': 'd="M-26,-12 H26 L22,0 H-22 Z"', 'il cestino': 'd="M-10,-26 H10 L8,0 H-8 Z"', 'lo scivolo': 'd="M-12,-36 L18,-2 L24,-2 L24,-6 L-4,-38 Z"', 'il semaforo': 'SEMAFORO', 'la cassetta della posta': 'width="3.2" height="12"' };
const DURATA = ['un battito di mani', 'uno starnuto', 'lavarsi i denti', 'la lezione di ginnastica', 'una partita di pallone', 'una notte', 'l’estate'];
const MESI = 'GENNAIO FEBBRAIO MARZO APRILE MAGGIO GIUGNO LUGLIO AGOSTO SETTEMBRE OTTOBRE NOVEMBRE DICEMBRE'.split(' ');
const REGOLA = { BIGLIA: null, 'BIGLIA·SASSO·RIGHELLO': 'duro o morbido', 'BOTTONE·MONETA·PALLA': 'rotondo o non rotondo', 'SPECCHIO·BIGLIA·BICCHIERE': 'liscio o ruvido', 'ASSE·CUCCHIAIO DI LEGNO·RAMO': 'di legno o di metallo', 'CUSCINO·ORSETTO·SCIARPA': 'morbido o duro' };
const COLORE = { colazione: 'rosso', pranzo: 'rosso', cena: 'rosso', merenda: 'rosso', 'a letto': 'blu' };
/** the rows of drops of G1-162: month -> days of rain */
const gocce = (html) => Object.fromEntries([...nude(html).matchAll(/>(GENNAIO|APRILE|LUGLIO|OTTOBRE)<\/span><span[^>]*><svg([\s\S]*?)<\/svg>/g)].map((m) => [m[1], n(m[2], /q-12,18 0,24/g)]));
const caselle = (html) => Object.fromEntries([...parte(html, 'art').matchAll(/>(MARZO|GIUGNO|SETTEMBRE|DICEMBRE)<\/div>([\s\S]*?)<\/div>/g)].map((m) => [m[1], n(m[2], /background:#F5D04F/g)]));
/**
 * What the drawing says. it: item, p: its part, r: the read page, html: the sheet. Returns undefined when nothing is worked out for this item,
 * else the right answer (for several right answers: the names in alphabetical order joined by a comma).
 */
function disegno(id, lv, p, it, r, html) {
  const T = it.text, art = r.parts.filter((x) => x.kind === 'art'), A = art.flatMap((x) => x.art).map(nbsp), G = grandi(html), opt = it.opts.map((o) => o.t);
  const best = (o, big) => { const e = Object.entries(o).filter(([k]) => opt.map(low).includes(low(k))), v = e.map((x) => x[1]), m = big ? Math.max(...v) : Math.min(...v), w = e.filter((x) => x[1] === m); return w.length === 1 ? low(w[0][0]) : 'pari: ' + JSON.stringify(o); };
  const presenti = (s, not) => opt.filter((o) => VEDI[o] && s.includes(VEDI[o]) !== !!not).sort().join(', ');
  if (id === 'G1-162' && lv === 3) { const g = gocce(html); if (p.kind === 'numeri') return String(g[T]); if (/DI PIÙ/.test(T)) return best(g, true); if (/DI MENO/.test(T)) return best(g, false); }
  if (id === 'G1-637' && lv === 3 && p.kind === 'numeri') return String(caselle(html)[T.replace(/ ORE$/, '')]);
  if (id === 'G1-637' && lv === 2 && p.kind === 'art') { const i = p.items.indexOf(it), m = p.art[i] || ''; return (m.match(/: (\d+) /) || [])[1] + ' caselle gialle'; }
  if (id === 'G1-073') { const g = (l) => { const i = A.indexOf(l); return A.slice(i + 1, i + 6).map(Number); };
    if (lv === 1 && p.kind === 'ask') { const t = Object.fromEntries(A.map((x, i) => [x, A[i + 1]]).filter((x) => /^TERMOMETRO/.test(x[0])).map(([a, b]) => ['il termometro ' + a.slice(-1), parseInt(b, 10)])); return Object.keys(t).sort((a, b) => t[b] - t[a])[0]; }
    if (lv === 1 && p.kind === 'art') return (T.match(/(\d+) GRADI/) || [])[1];
    if (lv === 3) { const D = A.slice(0, 5), F = g('IN CORTILE'), C = g('IN CLASSE'); if (p.kind === 'numeri') return String(F[D.indexOf(T.split(' ')[0])]); if (/PIÙ FREDDO/.test(T)) return best(Object.fromEntries(D.map((d, i) => [d, F[i]])), false); if (/MENO FREDDO/.test(T)) return best(Object.fromEntries(D.map((d, i) => [d, F[i]])), true); if (/TUTTA LA SETTIMANA/.test(T)) return C.every((x, i) => x > F[i]) ? 'in classe' : 'no'; } }
  if (id === 'G1-957' && lv === 2 && G.mangiatoia) { const s = G.mangiatoia, c = { PETTIROSSO: n(s, /birds%202\/robin/g), PASSERO: n(s, /birds%202\/sparrow/g), MERLO: n(s, /\/amsel@/g), CINCIALLEGRA: n(s, /L94,64 L92,71 L60,62 Z/g) }; return p.kind === 'art' ? String(c[T]) : best(c, true); }
  if (id === 'G1-761' && lv === 2 && p.kind === 'ask') { const d = A.slice(0, 3), chi = A.slice(4, 7), cosa = A.slice(8, 11), w = /acqua/.test(T) ? 'acqua' : /spazzola/.test(T) ? 'spazzola' : 'passeggiata', i = cosa.indexOf(w); return /giorno/.test(T) ? d[i] : chi[i]; }
  if (id === 'G1-898' && lv === 3 && p.kind === 'ask') return REGOLA[A.filter((x) => !/^\d/.test(x)).slice(1, 4).join('·')] || 'gruppo ' + A.slice(1, 4);
  if (id === 'G1-954' && lv === 2 && p.kind === 'tocca') return opt.filter((o) => !A.includes(o)).sort().join(', ');
  if (id === 'G1-874' && lv === 1 && p.kind === 'tocca') return presenti(G.zolla || '');
  if (id === 'G1-778' && lv === 1 && p.kind === 'tocca') return presenti(G.borgo || '');
  if (id === 'G1-778' && lv === 2 && p.kind === 'numeri') return String(n(G.borgo, T === 'negozi' ? /width="27\.6"/g : T === 'alberi' ? /height="18"/g : /width="30"/g) / (T === 'panchine' ? 2 : 1));
  if (id === 'G2-695' && lv === 1 && p.kind === 'tocca') return presenti(G.cortile || '', true);
  if (id === 'G2-695' && lv === 2) { const h = parte(html, 'art'), c = Object.fromEntries([...h.matchAll(/class="s1-word"[^>]*>([^<]+)<\/span><span[^>]*><svg([\s\S]*?)<\/svg>/g)].map((m) => [nbsp(m[1]), n(m[2], /<path/g)])); return p.kind === 'art' ? String(c[T]) : best(c, true); }
  if (id === 'G1-091' && lv === 1 && p.kind === 'scegli') { const o = opt.slice().sort((a, b) => DURATA.indexOf(b) - DURATA.indexOf(a)); return opt.every((x) => DURATA.includes(x)) ? o[0] : 'una durata sconosciuta'; }
  if (id === 'G1-090' && lv === 3 && /MANCA/.test(T)) return ['primavera', 'estate', 'autunno', 'inverno'].find((x) => !A.map(low).includes(x));
  if (id === 'G1-193' && lv === 1 && p.kind === 'art') return String(n(p0(html), /Q-13,-24 0,-24 Q13,-24 13,-2 Z/g));
  if (id === 'G1-642' && lv === 3 && p.kind === 'numeri') return String(Math.max(...art[0].pics.map((x, i) => (/AFFONDA/.test(A[i]) ? 0 : Number(x.split('-')[1])))));
  if (id === 'G1-876' && lv === 3 && p.kind === 'numeri') { const i = A.indexOf('foglie'); return A[i + 1 + A.slice(1, i).indexOf(T.replace(/ giorno$/, ''))]; }
  if (id === 'G1-955' && lv === 3 && A.length) { const v = (k) => A[A.indexOf(k) + 1]; if (p.kind === 'numeri') return String(parseInt(/profondo/.test(T) ? v('profondità') : v('distanza'), 10)); if (/quale mese/.test(T)) return v('mese'); }
  if (id === 'G2-076' && lv === 3 && p.kind === 'numeri') { const h = Object.fromEntries(A.map((x, i) => [A[i + 1], parseInt(x, 10)]).filter((x) => /^giorno/.test(x[0]))); return String(/^giorno/.test(T) ? h[T.replace(/ cm$/, '')] : h['giorno 10'] - h['giorno 5']); }
  if (id === 'G1-752' && lv === 3 && p.kind === 'numeri') { const s = parte(html, 'numeri'), pic = s.slice(s.indexOf('boccabuchi'), s.indexOf('</svg>', s.indexOf('boccabuchi'))); return String(8 - n(pic, /h7\.4 v11/g)); }
  if (id === 'G1-085' && lv === 2 && p.kind === 'letters') { const D = 'LUNEDÌ MARTEDÌ MERCOLEDÌ GIOVEDÌ VENERDÌ SABATO DOMENICA'.split(' '), W = A.slice(0, 7); return W[D.indexOf(T)]; }
  if (id === 'G1-085' && lv === 3) { const D = 'LUN MAR MER GIO VEN SAB DOM'.split(' '), N = { LUN: 'lunedì', MAR: 'martedì', MER: 'mercoledì', GIO: 'giovedì', VEN: 'venerdì', SAB: 'sabato', DOM: 'domenica' }, k = A.filter((x) => /^\d+$/.test(x)).map(Number); if (p.kind === 'numeri') { if (/IN TUTTO/.test(T)) return String(k.length); const d = Object.keys(N).find((x) => low(T).includes(low(N[x]).slice(0, 5))); return String(k.filter((q) => (q - 1) % 7 === D.indexOf(d)).length); } if (p.kind === 'ask') return N[D[(Number(T.match(/\d+/)[0]) - 1) % 7]]; }
  if (id === 'G1-658' && lv === 2 && p.kind === 'numeri') return String(r.parts.flatMap((x) => (x.kind === 'sort' ? x.items : [])).filter((x) => x.key === 'una volta').length);
  if (id === 'G1-766' && lv === 2 && p.kind === 'numeri') { const m = MESI.find((x) => T.includes(x)); return A[A.indexOf(m) - 1]; }
  if (id === 'G1-775' && lv === 2 && p.kind === 'numeri') { const m = T.match(/(\d+)°? AL (\d+)/); return String(m[2] - m[1]); }
  if (id === 'G1-958' && lv === 2 && p.kind === 'numeri') return String(art.filter((x) => x.items.length)[0].art.filter((x) => nbsp(x) === T).length);
  if (id === 'G1-029' && lv === 1 && p.kind === 'scegli') { const t = low(r.parts.flatMap((x) => (x.kind === 'read' || x.kind === 'art' ? x.texts.concat(x.art) : [])).concat(r.sheet).join(' ')), S = { 'la panchina sotto l’albero': /panchina/, 'il letto con la tenda': /letto|tenda/, 'la riva del fiume': /fiume/, 'le scale di casa': /scale/ }; const h = opt.filter((o) => S[o] && S[o].test(low(testo(r)))); return h.length === 1 ? h[0] : 'nel testo: ' + h; }
  if (id === 'G1-772' && lv === 3 && p.kind === 'scegli') { const s = G.sentiero || '', at = Object.entries({ gatto: /data-orma="gatto"/, volpe: /data-orma="volpe"/, merlo: /data-orma="merlo"/ }); const L = [...s.matchAll(/data-orma="(\w+)"/g)].map((m) => m[1]); if (!L.length) return undefined; return /ULTIMO/.test(T) ? L[L.length - 1] : L[0]; }
  if (id === 'G1-073' && lv === 2 && p.kind === 'art') { const Y = [...parte(html, 'art').matchAll(/<rect x="46.4" y="([\d.]+)"/g)].map((m) => Math.round((76 - m[1]) / 2.7)); return String(Y[p.items.indexOf(it)]); }
  if (id === 'G1-067' && lv === 2 && p.kind === 'art') { const t = T.replace(/^[\d.]+ /, ''); return COLORE[t] || (/corsa|giochi al parco|palla|palestra|bicicletta|piscina|corda|ballo|danza|nuoto/.test(t) ? 'verde' : /italiano|lettura|scrittura|numeri|matematica|storia|scienze|musica|disegno|inglese/.test(t) ? 'giallo' : 'nessun colore'); }
  if (id === 'G1-194' && lv === 1 && p.kind === 'numeri') return '1';
  if (id === 'G1-765' && lv === 3 && p.kind === 'numeri') return '4';
  if (id === 'G1-195' && lv === 2 && p.kind === 'letters') return String(['Troia', 'Cartagine', 'Sicilia', 'Lazio'].indexOf(T) + 1);
  if (id === 'G1-756' && lv === 3 && p.kind === 'ask') return undefined;
  if (id === 'G1-778' && lv === 3 && p.kind === 'scegli') { const h = it.opts.filter((o) => /bisnonna/.test(o.shown)); return h.length === 1 ? h[0].t : 'più di una: ' + h.length; }
  if (id === 'G1-067' && lv === 3 && /va a letto/.test(T)) { const i = A.indexOf('a letto'); return 'alle ' + A[i - 1]; }
  if (id === 'G1-847' && lv === 3 && p.kind === 'order') { const L = A.filter((x) => /^1[89]\d\d$/.test(x)).map(Number), y = Number((T.match(/1[89]\d\d/) || [])[0]); return String(L.indexOf(y) + 1); }
  return undefined;
}
const p0 = (html) => parte(html, 'art'), testo = (r) => r.parts.filter((x) => x.kind === 'lis' || x.kind === 'read' || !x.items.length).flatMap((x) => x.texts).join(' ');
module.exports = { disegno, posti, grandi, parte };
