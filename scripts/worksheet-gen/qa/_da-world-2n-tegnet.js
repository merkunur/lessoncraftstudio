/**
 * _da-world-2n-tegnet.js: the answers of batch da-world-2n that hang on the drawing or the table of one copy, worked out again from
 * the finished page: the recipe, measures, tables of the class, the box of woodlice, the glasses, the maps. undefined = no such item.
 */
'use strict';
const texts = (h) => [...h.matchAll(/<text[^>]*? x="([-\d.]+)" y="([-\d.]+)"[^>]*>([^<]*)/g)].map((m) => ({ x: +m[1], y: +m[2], t: m[3].trim() }));
/** the places on the three pictures with letters or numbers, read once on the drawings by the author */
const STED = { norden: { Danmark: [150, 274], Sverige: [246, 176], Norge: [203, 211], Finland: [304, 176], Island: [66, 124] },
  danmarkskort: { Sjælland: [226, 260], Bornholm: [415, 264], Fyn: [136, 290], 'Lolland-Falster': [212, 334], Jylland: [80, 174], Aarhus: [176, 174], Odense: [196, 240], København: [244, 178], Aalborg: [162, 110], Esbjerg: [14, 238] },
  organer: { mavesæk: [222, 172], hjerte: [222, 110], tarme: [20, 212], nyrer: [20, 161], hjerne: [34, 32], lunger: [20, 110] } };
/** the name of the place where the letter stands */
const ved = (v, m, L) => { const T = texts(v).filter((x) => x.t === L); if (T.length !== 1) return `(${L} stands ${T.length} times)`; const h = Object.entries(STED[m]).filter(([, [x, y]]) => Math.hypot(x - T[0].x, y - T[0].y) < 14); return h.length === 1 ? h[0][0] : `(nothing at ${L})`; };
const n = (s) => Number(String(s).replace('−', '-').replace(',', '.'));
const VIND = { vindnord: 'nord', vindoest: 'øst', vindsyd: 'syd', vindvest: 'vest' };
function tegnet(p, it) {
  const id = p.id, q = it.t || '', C = p.child, h = it.h, num = (re) => { const m = re.exec(C); return m ? n(m[1]) : NaN; }, D = (a, b, u = '') => (Number.isNaN(a - b) ? '(no numbers)' : `${a - b}${u}`);
  if (id === 'G2-134' && it.kind === 'letters' && /opskriften/.test(h)) { const w = /^(\S+)/.exec(q)[1]; return String(num(new RegExp(w + ' (\\d+) (?:stk|liter|tsk)'))); }
  if (id === 'G2-134' && it.kind === 'table') { const L = p.items.filter((x) => x.part === it.part), w = ['løg', 'gulerødder', 'kartofler', 'porrer', 'vand'][L.indexOf(it)]; return `${2 * num(new RegExp(w + ' (\\d+) (?:stk|liter)'))} ${w === 'vand' ? 'liter' : 'stk.'}`; }
  if (id === 'G2-693' && it.kind === 'letters') { const a = /plastposer (\d+) (\d+)/.exec(C), b = /papirservietter (\d+) (\d+)/.exec(C); return /i alt/.test(q) ? String(+a[1] + +b[1]) : D(+a[1], +a[2]); }
  if (id === 'G2-018' && p.big.organ && it.kind === 'fill') return ved(p.big.organ, 'organer', q[0]);
  if (id === 'G2-063' && it.kind === 'table' && /mål\. Hvor meget/.test(h)) { const L = p.items.filter((x) => x.part === it.part), w = ['højde', 'fod', 'hånd'][L.indexOf(it)], m = new RegExp(w + ' (\\d+) cm (\\d+) cm').exec(C); return D(+m[2], +m[1], ' cm'); }
  if (id === 'G2-136' && it.kind === 'letters') { const L = [...C.split(' 1 Tæl')[0].matchAll(/(?:man|tirs|ons|tors|fre)dag (ja|nej)/g)].map((m) => m[1]); return L.length !== 5 ? '(no table)' : String(L.filter((x) => x === (/ikke/.test(q) ? 'nej' : 'ja')).length); }
  if (id === 'G2-595' && it.kind === 'letters') { const A = { radiatoren: num(/ved radiatoren (\d+)/), vindueskarmen: num(/i vindueskarmen (\d+)/), bordet: num(/på bordet (\d+)/), vanten: num(/inde i en vante (\d+)/) }, m = /længere holdt den (?:på|i) (\S+) end (?:på|i) (\S+)\?/.exec(q), e = /minutter holdt isen (?:ved|i|på) (\S+)\?/.exec(q); return m ? D(A[m[1]], A[m[2]]) : e ? String(A[e[1]]) : '(no rule)'; }
  if (id === 'G2-744' && p.big.glas3 && it.kind === 'letters') { const i = /1\. dag/.test(q) ? 0 : /1 uge/.test(q) ? 1 : 2, x = 36 + 140 * i, m = new RegExp(`M${x},([\\d.]+) L${x + 64},\\1`).exec(p.big.glas3); return m ? String(Math.round((160 - m[1]) / 11.4)) : '(no water)'; }
  if (id === 'G2-744' && it.kind === 'letters' && /fordampede/.test(q)) return D(num(/første dag (\d+) cm/), /to uger/.test(q) ? num(/efter to uger (\d+) cm/) : num(/efter en uge (\d+) cm/));
  if (id === 'G2-902' && it.kind === 'ask' && /viser termometeret/.test(q)) { const m = /om-t(-?\d+)$/.exec(it.pic); return m ? m[1].replace('-', '−') + ' °C' : undefined; }
  if (id === 'G2-902' && it.kind === 'letters') { const m = /mandag ([−-]?\d+) °C tirsdag ([−-]?\d+) °C onsdag ([−-]?\d+) °C/.exec(C), V = [1, 2, 3].map((i) => n(m[i])); return /tirsdag end mandag/.test(q) ? D(V[1], V[0]) : D(V[2], V[1]); }
  if (id === 'G2-585' && it.kind === 'letters') { const u = num(/uld (\d+)/), b = num(/bomuld (\d+)/); return /ikke gennem ulden/.test(q) ? D(10, num(/tyk uld (\d+)/) || u) : D(b, num(/tyk uld (\d+)/)); }
  if (id === 'G2-700' && it.kind === 'letters') { const g = (i) => num(new RegExp(`gruppe ${i} (\\d+) cm`)), m = /gruppe (\d) end tårnet fra gruppe (\d)/.exec(q); return /lavere/.test(q) ? D(g(m[2]), g(m[1]), ' cm') : D(g(m[1]), g(m[2]), ' cm'); }
  if (id === 'G2-701' && it.kind === 'letters') { const a = num(/første forsøg (\d+) cm/), r = num(/da hjulene var rettet (\d+) cm/), s = num(/da rampen var stejlere (\d+) cm/); return D(/sidste/.test(q) ? s : r, a, ' cm'); }
  if (id === 'G2-066' && (p.big.kasse || p.big.kasse2) && it.kind === 'letters') { const V = p.big.kasse || p.big.kasse2, X = [...V.matchAll(/translate\((\d+) (\d+)\) rotate/g)].map((m) => +m[1]), T = texts(V), s = T.find((t) => ({ tørt: 'tørre', vådt: 'våde', lyst: 'lyse', mørkt: 'mørke' }[t.t] === /den (\S+) side/.exec(q)[1])); return s ? String(X.filter((x) => (x < 310) === (s.x < 310)).length) : '(no such side)'; }
  if (id === 'G2-602' && it.kind === 'letters') { const N = {}; for (const m of C.matchAll(/(mælkebøtter|myrer|regnorme|hvidkløvere) (\d+)/g)) if (N[m[1]] === undefined) N[m[1]] = +m[2]; if (N[q] !== undefined) return String(N[q]); if (/forskellige arter/.test(q)) return String(Object.keys(N).length); if (/i alt/.test(q)) return String(N.myrer + N.regnorme); if (/end hvidkløvere/.test(q)) return D(N.mælkebøtter, N.hvidkløvere); return D(num(/ved muren (\d+)/), num(/midt på græsset (\d+)/)); }
  if (id === 'G2-885' && it.kind === 'table') { const L = p.items.filter((x) => x.part === it.part), i = L.indexOf(it), R = [...C.matchAll(/(\d+) (?:\S+ )?(?:dåser?|flasker?) med pant ([ABC])/g)].map((m) => +m[1] * { A: 1, B: 1.5, C: 3 }[m[2]]); const v = i < R.length ? R[i] : R.reduce((a, b) => a + b, 0); return String(v).replace(/\.5$/, ',50') + ' kr.'; }
  if (id === 'G2-885' && it.kind === 'letters') { const a = num(/har (\d+) stykker/), m = /får (\d+) af dem/.exec(C); return m ? D(a, +m[1]) : '(no numbers)'; }
  if (id === 'G2-071' && it.kind === 'fill' && /vind(nord|oest|syd|vest)$/.test(it.pic)) return VIND[/vind\w+$/.exec(it.pic)[0]];
  if (id === 'G2-028' && p.big.norden && (it.kind === 'letters' || (it.kind === 'fill' && /^[A-E]$/.test(q)))) return /^[A-E]$/.test(it.key) ? (ved(p.big.norden, 'norden', it.key) === q ? it.key : '(another land)') : ved(p.big.norden, 'norden', q[0]);
  if (id === 'G2-199' && p.big.danmarkskort && ['letters', 'fill'].includes(it.kind)) return /^[A-E]$/.test(it.key) ? (ved(p.big.danmarkskort, 'danmarkskort', it.key) === q ? it.key : '(another part)') : ved(p.big.danmarkskort, 'danmarkskort', q[0]);
  if (id === 'G2-833' && p.big.bykort) { const T = texts(p.big.bykort), at = (w) => T.find((t) => t.t === w), OE = at('Station').x < at('Svømmehal').x ? 'øst' : 'vest', SY = at('Station').y < at('Svømmehal').y ? 'syd' : 'nord', om = { øst: 'vest', vest: 'øst', nord: 'syd', syd: 'nord' };
    if (it.kind === 'fill' && /mod \[\?\]/.test(it.q)) return /Ved rundkørslen går du mod \[\?\]|mod \[\?\] (?:ad Kirkegade|til Søvej)/.test(it.q) ? SY : OE;
    if (/fra stationen ad Stationsvej/.test(q)) return 'mod ' + OE; if (/ad Kirkegade til Søvej|løber åen/.test(q)) return 'mod ' + SY; if (/vil til stationen/.test(q)) return 'mod ' + om[OE]; if (/Du går fra Søvej mod/.test(q)) return q.includes('mod ' + om[SY]) ? 'rundkørslen' : '(the wrong way)'; }
  return undefined;
}
module.exports = { tegnet, texts, pant: () => [], STED };
