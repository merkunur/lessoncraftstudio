/** _it-civica-13-disegno.js: works out again, from the finished drawing, the printed table or the text of a page of batch it-civica-13, what a child would count, see or look up. */
'use strict';
const { grandi, parte } = require('./_it-world-1-disegno.js');
/** the words printed in a drawing: [text, x, y] */
const scritte = (s) => [...String(s || '').matchAll(/<text[^>]*? x="([-\d.]+)" y="([-\d.]+)"[^>]*>([^<]+)<\/text>/g)].map((m) => [m[3].replace(/\u00a0/g, ' '), +m[1], +m[2]]);
/** the letters of a drawing: letter -> [x, y] */
const posti = (html) => Object.fromEntries(Object.entries(grandi(html)).map(([b, s]) => [b, Object.fromEntries(scritte(s).filter((x) => /^[a-h]$/.test(x[0])).map((x) => [x[0], [Math.round(x[1]), Math.round(x[2])]]))]));
const n = (s, re) => (s.match(re) || []).length, low = (s) => String(s).toLowerCase(), nb = (s) => String(s).replace(/\u00a0/g, ' ');
const ORD = { PRIMA: 0, SECONDA: 1, TERZA: 2 };
/** the plan of the school: rooms on the left hand (above the corridor) and on the right hand (below it), as met by who walks in */
const pianta = (html) => { const R = scritte(grandi(html).pianta).filter((x) => !/^(INGRESSO|A SINISTRA|A DESTRA|WC)$/.test(x[0])).sort((a, b) => a[1] - b[1]); return { sin: R.filter((x) => x[2] < 134), des: R.filter((x) => x[2] > 134) }; };
/** how well a child is seen in the dark: strips of the reflecting kind, else how light the coat is */
const LUCE = { 'il giubbino riflettente': 3, 'lo zaino con le strisce': 3, 'la giacca bianca': 2, 'la giacca chiara': 2, 'la giacca nera': 1, 'la giacca blu scuro': 1 };
function disegno(id, lv, p, it, r, html) {
  const T = nb(it.text), opt = it.opts.map((o) => o.t), G = grandi(html), art = r.parts.filter((x) => x.kind === 'art'), A = art.flatMap((x) => x.art).map(nb), tutto = r.parts.flatMap((x) => x.art).map(nb);
  if (id === 'G1-084' && lv === 1 && p.kind === 'art') return [...p.h.matchAll(/di (\p{L}+) (?:l’|la |i |le |il )([^.]+)\./gu)].map((m) => nb(m[2]).toUpperCase() + ' ' + m[1]).join(' ');
  if (id === 'G1-084' && p.kind === 'ask') { const q = pianta(html), nome = (x) => (x ? low(x[0]).replace(/1a|1b|2a/, (y) => y.toUpperCase()) : 'nessuna');
    let m = T.match(/(PRIMA|SECONDA|TERZA) PORTA A (DESTRA|SINISTRA)/); if (m) return nome(q[m[2] === 'DESTRA' ? 'des' : 'sin'][ORD[m[1]]]);
    m = T.match(/ULTIMA PORTA A (DESTRA|SINISTRA)/); if (m) { const L = q[m[1] === 'DESTRA' ? 'des' : 'sin']; return nome(L[L.length - 1]); }
    m = T.match(/DI FRONTE AL(?:LA |L’)(.+)\?/); if (m) { const a = q.sin.concat(q.des).find((x) => x[0] === m[1]); return a ? nome((a[2] < 134 ? q.des : q.sin).find((x) => Math.abs(x[1] - a[1]) < 20)) : 'nessuna'; } }
  if (id === 'G1-852' && lv === 1 && p.kind === 'ask') { const g = [...(G.aula || '').matchAll(/translate\(([\d.]+) ([\d.]+)\)/g)].map((m) => [+m[1], +m[2]]), at = (y, a, b) => g.find((x) => x[1] === y && x[0] >= a && x[0] <= b), box = g.find((x) => x[1] === 190), pia = g.find((x) => x[1] === 178), z = g.find((x) => x[0] === 261);
    return /CESTINO/.test(T) ? (box[0] < 260 ? 'alla porta' : 'alla finestra') : /PIANTA/.test(T) ? (pia[0] > 260 ? 'a destra della cattedra' : 'a sinistra della cattedra') : z ? (z[1] > 205 ? 'sotto il banco' : 'sopra il banco') : 'zaino?' + JSON.stringify(g); }
  if (id === 'G1-852' && lv === 2 && p.kind === 'art') { const L = r.parts.find((x) => x.kind === 'elenco').art.map(nb), o = []; for (let i = 0; i < L.length; i += 2) o.push(L[i] + '-' + (/FONDO/.test(L[i + 1]) ? 'fondo' : /PORTA/.test(L[i + 1]) ? 'porta' : /FINESTRA/.test(L[i + 1]) ? 'finestra' : /DESTRA/.test(L[i + 1]) ? 'destra' : 'sinistra')); return o.join(' '); }
  if (id === 'G1-852' && lv === 3 && p.kind === 'art') { const L = r.parts.find((x) => x.kind === 'elenco').art.map(nb), Q = { }, cap = (s) => s[0] + low(s.slice(1)), chi = art[0].art.map(nb).find((x) => x !== 'LAVAGNA'), fill = [...G.quattro.matchAll(/<rect x="(80|290)" y="(58|134)" width="150" height="50" rx="5" fill="([^"]+)"/g)].map((m) => m[3]); Q[chi] = fill.indexOf('#F3DDB3');
    for (let k = 0; k < 4; k++) for (const s of L) { const m = s.match(/^(\S+) È (DIETRO|DAVANTI AD?|A DESTRA DI|A SINISTRA DI) (\S+?)\.$/); if (m && Q[m[3]] !== undefined && Q[m[1]] === undefined) Q[m[1]] = Q[m[3]] + { DIETRO: 2, 'DAVANTI A': -2, 'A DESTRA DI': 1, 'A SINISTRA DI': -1 }[m[2].replace(/ AD$/, ' A')]; }
    return it.key.split(' ').map((x) => cap(x.split('-')[0]) + '-' + Q[x.split('-')[0].toUpperCase()]).join(' '); }
  if (id === 'G1-654' && lv === 2 && p.kind === 'ask') return cartellone(r.parts.find((x) => x.kind === 'tabella').art.map(nb), T);
  if (p.kind === 'voti') { const i = p.items.indexOf(it), h = parte(html, 'voti').split('data-c3-item=').slice(0, -1)[i] || ''; return String(n(h, /M11,6 L21,16/g)); }
  if (id === 'G1-773' && lv === 3 && /ha vinto/.test(p.h)) { const v = r.parts.find((x) => x.kind === 'voti').items.slice().sort((a, b) => b.key - a.key); return +v[0].key > +v[1].key ? low(v[0].text) : 'pari'; }
  if (id === 'G1-777' && lv === 1) { const s = scritte(G.borgo), y = (s.find((x) => x[0] === art[0].h.match(/vicino al(?:la |l’| )(\w+)/)[1].toUpperCase()) || [])[2]; if (p.kind === 'art') return low(art[0].h.match(/vicino al(?:la |l’| )(\w+)/)[1]); return opt.filter((o) => s.some((x) => low(x[0]) === o.replace(/^(?:il|la|lo) |^l’/, '') && Math.abs(x[2] - y) < 30)).sort().join(', '); }
  if (id === 'G1-777' && lv === 3 && /PIÙ SICURA/.test(T)) { const g = G.duestrade.split(/(?=<g transform="translate\((?:0|266) 0\))/).slice(1), i = g.findIndex((x) => n(x, /width="30" height="5"/g) >= 4 && /#5DD35A/.test(x)); return 'strada ' + 'AB'[i]; }
  if (id === 'G1-758' && lv === 1 && p.kind === 'scegli') { const v = opt.map((o) => LUCE[o]), m = Math.max(...v); return v.filter((x) => x === m).length === 1 ? opt[v.indexOf(m)] : 'pari'; }
  if (id === 'G1-758' && lv === 3 && p.kind === 'numeri') return String(n(G.strisce, /height="9" rx="1" fill="#FFFFFF"|height="7" rx="1" fill="#FFFFFF"|height="11" rx="1" fill="#FFFFFF"/g));
  if (id === 'G1-650' && lv === 1 && p.kind === 'art') return [...new Set((p.h.match(/\d+/) || [''])[0])].sort().join(' ');
  if (id === 'G1-835' && lv === 3 && p.kind === 'art') { const t = r.parts[0].texts.concat(r.parts[0].art).map(nb).join(' '); const c = [...t.matchAll(/(?:arriva a|sale a|è a|scende a|a) (\d)/g)].map((m) => m[1]); return T === 'prima' ? c[0] : c[c.length - 1]; }
  if (id === 'G2-747' && lv === 1 && p.kind === 'ask') { const v = r.parts[0].items.slice().sort((a, b) => b.key - a.key), w = v[0].text.replace(/^(?:il|la|lo) |^l’/, ''), h = opt.filter((o) => o.endsWith(w)); return +v[0].key > +v[1].key && h.length === 1 ? h[0] : 'pari'; }
  if (id === 'G2-747' && lv === 2) { const t = r.parts.find((x) => x.kind === 'tabella').art.map(nb), k = (t.length - 2) / 2, N = t.slice(1, 1 + k), V = t.slice(2 + k).map(Number), som = V.reduce((a, b) => a + b, 0), mx = V.indexOf(Math.max(...V)); if (p.kind === 'art') return V.join(' '); if (/in tutto/.test(T)) return String(som); if (/non hanno votato/.test(T)) return String(som - V[N.findIndex((x) => T.includes(x.replace(/^(?:il|la|lo) |^l’/, '')))]); if (/maggioranza/.test(T)) return V[mx] * 2 > som ? N[mx] : 'nessuna'; }
  if (id === 'G3-079' && lv === 2) { const t = r.parts[0].texts.map(nb).join(' '), y = [...t.matchAll(/Nel (\d{4})/g)].map((m) => +m[1]); if (p.kind === 'art') return y.join(' · '); if (p.kind === 'numeri') return String((T.match(/al (\d{4})/) || [])[1] - y[0]); if (p.kind === 'tf') { const eta = +T.match(/(\d+) anni/)[1], anno = +p.h.match(/È il (\d{4})/)[1]; return eta >= (anno >= y[1] ? 12 : anno >= y[0] ? 9 : 0) ? 'sì' : 'no'; } }
  if (id === 'G2-680' && lv === 3 && p.kind === 'tf') { const m = T.match(/1 metro e (\d+)/); return +m[1] < 50 ? 'sì' : 'no'; }
  if (id === 'G3-882' && lv === 3 && p.kind === 'sort') return T.length >= 15 && /\d/.test(T) && !/sofia/i.test(T) ? 'forte' : 'debole';
  if (id === 'G3-708' && lv === 2 && p.kind === 'letters') { const t = r.parts[0].art.map(nb), W = [[/chiede .* che cosa ne pensa|ascolta/, 'dire la propria opinione'], [/medico|ospedale|malat|febbre|vaccin/, 'avere le cure'], [/nome/, 'avere un nome'], [/cuce|lavora|fabbrica|raccoglie|porta mattoni/, 'non essere sfruttati nel lavoro'], [/scuola|leggere|maestri|aule/, 'andare a scuola'], [/gioc|ripos|un’ora libera/, 'giocare e riposare']].filter((x) => x[0].test(T)); const h = W.map((x) => t[t.indexOf(x[1]) - 1]); return h.includes(it.key) && h.length ? (h.length === 1 ? h[0] : 'due articoli: ' + h) : 'nessuno'; }
  return undefined;
}
/** the job chart: five days, then the names of one job, then those of the other */
function cartellone(t, T) {
  const D = 'LUNEDÌ MARTEDÌ MERCOLEDÌ GIOVEDÌ VENERDÌ'.split(' '), W = t.filter((x) => !/^\d/.test(x)), R = (k) => { const i = W.indexOf(k); return W.slice(i + 1, i + 6); }, job = R(/PIANTA/.test(T) ? 'PIANTA' : 'FILA'), g = D.findIndex((x) => T.includes(x)), cap = (s) => s[0] + low(s.slice(1));
  if (g >= 0) return cap(job[g]); const chi = job.filter((x) => T.includes(x)); return chi.length === 1 ? low(D[job.indexOf(chi[0])]) : 'nessuno';
}
module.exports = { disegno, posti, grandi, parte, scritte };
