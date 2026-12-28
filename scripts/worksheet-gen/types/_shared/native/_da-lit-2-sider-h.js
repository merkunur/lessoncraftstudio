/**
 * _da-lit-2-sider-h.js: Danish 2. klasse: reading three times (G2-763), reading with marks (G2-930), handwriting (G2-929), practice words (G2-920),
 * fair copy (G2-919), my own goal (G2-917), a story in Norwegian (G1-805), øj, øg, av, ov, og (G1-702), short vowels (G2-051), plurals (G2-349) and
 * the r of the present tense (G2-202). Batch da-lit-2, 2026-12-28. Texts: data/literacy/da-lit-2-mere.js.
 */
'use strict';
const D = require('./_da-lit-2-deler.js');
const { X, W, T, esc, H2, P, pc, ppick, third, fourth, step, fri, tekst, bank, kolonner, linje, huskeliste, rowCard, wpick, svgBox, sjekk, mix, ring, nummer, runder } = D;
const LETTER = require('../../../data/tracing/letter-strokes.js');
const B = require('../../../data/literacy/da-lit-2-mere.js');
const TEAL = `color:${T.teal}`;
const JA = (v) => [3, 1, 1, 3, 1][(v - 1) % 5], NEJ = (v) => 4 - JA(v);
const abc = (a) => a.slice().sort((x, y) => x.localeCompare(y, 'da'));
const start = (s, h = 52) => D.start(s, { h });
const tre = (n) => [0, 1, 2].slice(0, n).map(() => X.lines(1, { w: third, h: 53 })).join('');

/* ================================================================ G2-763 */
function treGange({ level, v }, rng) {
  const F = X.nth(B.TREGANGE, v + (level - 1) * 2); let h = '';
  h += X.sec(level === 3 ? 'Læs teksten højt tre gange.' : 'Læs teksten tre gange. Farv en ring hver gang.', () => tekst(F.s, { t: F.t, p: F.p, sz: 76, fs: 17.5, lh: 25 }) + (level === 3 ? runder(['stille for dig selv', 'højt for en ven', 'med stemmer']) : X.row(D.again(3, 'Jeg har læst teksten.'), 10)), { gap: 6 });
  if (level === 1) {
    h += X.sec('Svar på spørgsmålene. Sæt ring om svaret.', () => D.spm(rng, F.q.slice(0, 2), { calc: 'spm' }));
    h += X.sec('Hvad gik lettere den tredje gang? Farv ringen.', () => sjekk(['ordene', 'pauserne', 'stemmen', 'at forstå'], 46));
  } else if (level === 2) {
    h += X.sec('Skriv svaret.', () => X.t(F.q[2][0], 18.5) + X.open(F.q[2][1], X.lines(1, { h: 53, write: F.q[2][1] }), 'spm:' + F.q[2][0]), { gap: 2 });
    h += X.sec('Find tre svære ord i teksten. Skriv dem, og øv dem.', () => X.row(tre(3), 8));
    h += X.sec('Hvad mærkede du? Skriv sætningen færdig.', () => start('Tredje gang'), { gap: 2 });
  } else {
    h += X.sec('Hvordan skal det lyde? Sæt ring om det.', () => { const pos = [[0, 1], [1, 0], [1, 1], [0, 0], [1, 0]][(v - 1) % 5]; return F.l.map(([s, r, x], i) => X.card(X.col(X.row(X.num(i) + X.t(s, 18), 10) + `<div style="padding-left:28px">${wpick(rng, r, [x], pos[i], { fs: 17, h: 34, minW: 110, gap: 10, calc: 'lyder:' + s })}</div>`, 4), W, 78, 'padding:0 12px;')).join(''); }, { gap: 6 });
    h += X.sec('Vælg en sætning, du læser godt. Skriv den af.', () => X.lines(1, { h: 53 }));
  }
  X.note('Den, der læser det samme tre gange, læser lettere og med bedre stemme. Tag ikke tid, og tæl ikke ord. Er teksten for svær, læser I den første gang sammen. Ros det, der lød bedre, og lad eleven selv sige, hvad det var.');
  return h;
}

/* ================================================================ G2-930 */
const PIL = (op, s = 18) => `<svg data-dk-box data-no-mark="${op ? 'højt' : 'stille'}" width="${s}" height="${s}" viewBox="0 0 20 20" style="flex-shrink:0"><path d="${op ? 'M10 2 L18 17 L2 17 Z' : 'M10 18 L2 3 L18 3 Z'}" fill="${op ? T.coral : T.teal}"/></svg>`;
const ren = (s) => s.replace(/\s*\|+\s*/g, ' ').replace(/_/g, '').replace(/\s+/g, ' ').trim();
/** a long pause is two short ones with air between them */
const LANG = `<span style="color:${T.coral};font-weight:800"><span>&#124;</span><span style="margin-left:5px">&#124;</span></span>`;
const med = (s) => esc(s).replace(/_([^_]+)_/g, `<span style="text-decoration:underline;text-decoration-thickness:2.5px;text-underline-offset:4px">$1</span>`).replace(/\|\|/g, LANG).replace(/\|/g, `<span style="color:${T.coral};font-weight:800">|</span>`);
const TEGN = [['|', 'en kort pause'], ['lang', 'en lang pause'], ['streg', 'tryk på ordet'], ['op', 'højt'], ['ned', 'stille']];
const tegn = (k) => (k === 'op' ? PIL(1, 24) : k === 'ned' ? PIL(0, 24) : k === 'streg' ? `<span class="no-t" data-dk-box style="font-size:21px;line-height:26px;text-decoration:underline;text-decoration-thickness:2.5px;text-underline-offset:4px">ord</span>` : `<span class="no-t" data-dk-box style="font-size:23px;line-height:26px;color:${T.coral};font-weight:800">${k === 'lang' ? LANG : k}</span>`);
function opLaes({ level, v }, rng) {
  const F = X.nth(B.TEGNTEKST, v + (level - 1) * 2); let h = '';
  const kort = (on) => X.cream(X.row(X.col(`<span class="no-t" data-dk-box data-no-title="1" style="font-size:21px;line-height:30px;${TEAL}">${esc(F.t)}</span>` + F.l.map(([k, s]) => X.row((on ? PIL(k === 'h') : '') + X.t(ren(s), 19, { html: on ? med(s) : esc(ren(s)), style: `line-height:${on ? 32 : 36}px` }), 10)).join(''), 0), 14), W, on ? 236 : 262, 'padding:0 18px;', ' data-no-text="1"');
  if (level < 3) {
    if (level === 1) {
      h += X.sec('Tegnene hjælper dig med at læse højt.', () => X.row(TEGN.slice(0, 3).map(([k, s]) => X.card(X.row(tegn(k) + X.small(s), 9), third, 44, 'justify-content:center;')).join(''), 8) + X.row(TEGN.slice(3).map(([k, s]) => X.card(X.row(tegn(k) + X.small(s), 9), H2, 44, 'justify-content:center;')).join(''), 10), { gap: 6 });
      h += X.sec('Læs teksten højt, som tegnene viser.', () => kort(true));
      const L = [F.l.find((x) => x[0] === 'h'), F.l.find((x) => x[0] === 's')], o = v % 2 ? [L[1], L[0]] : L;
      h += X.sec('Hvordan læser du sætningen her? Sæt ring om det.', () => o.map(([k, s], i) => rowCard(i, `<div style="margin-right:auto">${X.t(ren(s), 18)}</div>` + X.pick(['højt', 'stille'], k === 'h' ? 0 : 1, { fs: 18, h: 35, minW: 70, gap: 8, calc: 'styrke:' + ren(s) }), 50)).join(''), { gap: 6 });
      h += X.sec('Læs for tre venner. Farv en ring hver gang.', () => X.row(D.again(3, ''), 10));
    } else {
      h += X.sec('Læs teksten. Sæt selv tegn: | for pause og streg under tryk.', () => X.open(F.l.map((x) => x[1].replace(/\|\|/g, '|')).join(' ').replace(/_([^_]+)_/g, '$1'), kort(false), 'pauser:' + F.t));
      const k = JA(v), H = step(B.STEMME.filter((x) => x[1] === 'højt'), v, 3, 2, 'h').slice(0, k), S = step(B.STEMME.filter((x) => x[1] === 'stille'), v, 3, 2, 's').slice(0, 4 - k);
      h += X.sec('Hvordan skal det lyde? Sæt ring om det.', () => X.unpat(rng, H.concat(S), (x) => x[1] === 'højt').map(([s, r], i) => rowCard(i, `<div style="margin-right:auto">${X.t(s, 18)}</div>` + X.pick(['højt', 'stille'], r === 'højt' ? 0 : 1, { fs: 17, h: 34, minW: 66, gap: 8, calc: 'stemme:' + s }), 47)).join(''), { gap: 5 });
      h += X.sec('Læs for en ven. Hvad var godt? Skriv.', () => X.lines(1, { h: 54 }));
    }
  } else {
    h += X.sec('Ordet med streg får tryk. Hvad betyder sætningen så?', () => { const L = step([0, 1, 2, 3, 4, 5], v, 3, 3, 't').map((p, i) => B.TRYK[2 * p + ((i + v) % 2)]), pos = [[0, 1, 1], [1, 0, 0], [1, 1, 0], [0, 0, 1], [0, 1, 0]][(v - 1) % 5]; return L.map(([s, r, x], i) => rowCard(i, `<div style="margin-right:auto">${X.t(s.replace(/_/g, ''), 20, { html: med(s) })}</div>` + wpick(rng, r, [x], pos[i], { fs: 17, h: 35, minW: 100, gap: 8, calc: 'tryk:' + s }), 54)).join(''); }, { gap: 6 });
    h += X.sec('Vælg fire linjer i din bog. Skriv dem af.', () => X.lines(4, { h: 53 }));
    h += X.sec('Sæt tegn i det, du har skrevet. Læs højt for en ven.', () => sjekk(['pauser', 'tryk', 'højt', 'stille'], 46));
    h += X.sec('Hvad syntes din ven? Skriv et godt råd.', () => X.lines(1, { h: 54 }));
  }
  X.note('En kort pause passer tit ved et komma, en lang efter et punktum. Trykket ligger på det vigtigste ord. To elever kan sætte tegnene forskelligt og begge læse godt; i facit står ét forslag. Øv først linjerne i kor.');
  return h;
}

/* ================================================================ G2-929 */
/** two words in grundskrift on lines: kind = god, størrelse (letters of any size), linje (off the line), mellemrum (the words run together) */
function skrift(text, kind, w, h, seed = 0) {
  const t = kind === 'mellemrum' ? text.replace(/ /g, '') : text, g = LETTER.textGlyphs(t), SZ = [1, 0.66, 1.18, 0.74, 1.12, 0.62, 1.1], sz = (i) => (kind === 'størrelse' ? SZ[(i + seed) % 7] : 1);
  let pen = 0, pen0 = 0; const at = g.items.map((it, i) => { const s = it.ch === ' ' ? 1 : sz(i), x = pen + (it.x - pen0) * s; pen0 += it.adv; pen += it.adv * s + (it.ch === ' ' && kind === 'størrelse' ? 12 : 0); return x; });
  const k = Math.min((h * 0.6) / 70, (w - 26) / pen), oy = h * 0.153 + (h * 0.6 - 70 * k) * 0.45 - 14 * k, base = oy + 84 * k, mid = oy + 44 * k, top = oy + 14 * k;
  const line = (y, dash) => `<line x1="0" y1="${y.toFixed(1)}" x2="${w}" y2="${y.toFixed(1)}" stroke="#C8BFAE" stroke-width="${dash ? 1 : 1.5}"${dash ? ' stroke-dasharray="3 5"' : ''}/>`, DY = [0, -9, 5, -12, 4, -7, 6];
  const body = g.items.map((it, i) => { const s = sz(i), dy = kind === 'linje' ? Math.max(DY[(i + seed) % 7] * h / 54, 4 - oy - it.ink.y0 * k) : 0; return `<g transform="translate(${(12 + at[i] * k).toFixed(1)} ${(oy + dy + 84 * k * (1 - s)).toFixed(1)}) scale(${(k * s).toFixed(4)})">${it.strokes.map((q) => `<path d="${q.d}" fill="none" stroke="${T.ink}" stroke-width="${(3.4 / k / s).toFixed(2)}" stroke-linecap="round" stroke-linejoin="round"/>`).join('')}</g>`; }).join('');
  return svgBox(`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">${line(top)}${line(mid, 1)}${line(base)}${body}</svg>`, w, h, ` data-no-hand="${esc(text)}|${kind}"`);
}
const FEJL3 = ['størrelse', 'linje', 'mellemrum'], RAAD = ['samme størrelse', 'stå på linjen', 'større mellemrum'];
function penne({ level, v }, rng) {
  let h = ''; const L = step(B.TOORD, v + (level - 1) * 2, 4, 4, 'p'), S5 = B.PENSETN.slice(0, 5), S10 = B.PENSETN.slice(5);
  if (level === 1) {
    h += X.sec('Hvor er ordene lettest at læse? Sæt ring om dem.', () => { const pos = [[0, 1, 1], [1, 0, 1], [1, 1, 0], [0, 0, 1], [1, 0, 0]][(v - 1) % 5]; return mix(rng, FEJL3).map((k, i) => { const good = { html: skrift(L[i], 'god', 236, 54), text: `${L[i]}: tydelig` }, bad = { html: skrift(L[i], k, 236, 54, v), text: `${L[i]}: svær at læse` }; return rowCard(i, X.pick(pos[i] ? [bad, good] : [good, bad], pos[i], { h: 62, minW: 250, pad: 4, gap: 12, cls: 'no-pos', keyText: pos[i] ? 'den højre' : 'den venstre', calc: 'tydelig:' + L[i] }), 74); }).join(''); }, { gap: 6 });
    h += X.sec('Prøv tre ting at skrive med. Skriv det samme ord med hver.', () => { const s = X.nth(B.PENORD, v); return X.cream(X.t(s, 22), W, 40, 'justify-content:center;') + step(B.PENNE, v, 3, 2, 'k').map((k) => X.row(`<div style="width:120px">${X.t(k, 18)}</div>` + X.open(s, X.lines(1, { w: W - 130, h: 53, write: s }), 'pen:' + k), 10)).join(''); }, { gap: 3 });
    h += X.sec('Hvad skriver du bedst med? Skriv det.', () => X.lines(1, { h: 54 }));
  } else if (level === 2) {
    h += X.sec('Hvad skal rettes? Sæt ring om det gode råd.', () => X.nth([[1, 0, 2, 1], [2, 1, 0, 2], [0, 2, 1, 0], [1, 2, 0, 2], [2, 0, 1, 0]], v).map((n, i) => rowCard(i, `<div style="margin-right:auto">${skrift(L[i], FEJL3[n], 190, 54, v + i)}</div>` + X.pick(RAAD, n, { fs: 15, h: 33, minW: 50, pad: 8, gap: 6, calc: 'ret:' + L[i] }), 64)).join(''), { gap: 5 });
    h += X.sec('Skriv sætningen tydeligt.', () => { const s = X.nth(S5, v); return X.cream(X.t(s, 20), W, 42, 'padding:0 18px;') + X.open(s, X.lines(2, { h: 54, write: s }), 'setn'); }, { gap: 5 });
    h += X.sec('Tjek din skrift. Farv ringen, når det passer.', () => X.col(['Bogstaverne har den rigtige størrelse.', 'De står på linjen.', 'Der er mellemrum mellem ordene.'].map((s) => X.cream(X.row(ring(26) + X.small(s), 10), W, 38, 'padding:0 16px;')).join(''), 5));
  } else {
    h += X.sec('Skriv ordene, så de er lettere at læse.', () => mix(rng, FEJL3).map((k, i) => X.row(X.num(i) + skrift(L[i], k, 230, 54, v + i) + X.open(L[i], X.lines(1, { w: W - 280, h: 54, write: L[i] }), 'bedre:' + L[i]), 10)).join(''), { gap: 5 });
    h += X.sec('Skriv den samme sætning langsomt og så hurtigt.', () => { const s = X.nth(S10, v); return X.cream(X.t(s, 20), W, 40, 'padding:0 18px;') + ['langsomt', 'hurtigt'].map((q) => X.row(`<div style="width:90px">${X.small(q)}</div>` + X.open(s, X.lines(1, { w: W - 100, h: 54, write: s }), 'setn:' + q), 10)).join(''); }, { gap: 4 });
    h += X.sec('Hvad skete der med din skrift, da du skrev hurtigt?', () => X.lines(1, { h: 54 }));
    h += X.sec('Hvad vil du øve nu? Skriv hvorfor.', () => X.lines(1, { h: 54 }));
  }
  X.note('Tre ting gør skriften let at læse: Bogstaverne passer i størrelse, de står på linjen, og der er mellemrum mellem ordene. Eksemplerne er trykbogstaver; skriver klassen sammenbunden grundskrift, gælder det samme. Elever, der skriver med venstre hånd, lægger papiret skråt den anden vej. Giv ét råd ad gangen.');
  return h;
}

/* ================================================================ G2-920 */
function oveord({ level, v }, rng) {
  let h = '';
  if (level === 1) {
    const L = step(B.RIGTIG, v, 4, 3, 'r'), ov = step(B.RIGTIG.filter((x) => !L.includes(x)), v, 4, 3, 'o').map((x) => x[0]);
    h += X.sec('Hvordan staves ordet? Sæt ring om det.', () => { const pos = X.positions(rng, 4, 3); return L.map((x, i) => rowCard(i, wpick(rng, x[0], x.slice(1), pos[i], { fs: 19, h: 36, minW: 120, pad: 12, gap: 14, read: false, calc: 'stavet:' + x[0] }), 48)).join(''); }, { gap: 5 });
    h += X.sec('Kig på ordet, dæk det til, og skriv det.', () => X.grid(ov.map((w) => X.row(`<div style="width:104px">${X.t(w, 20)}</div>` + X.open(w, X.lines(1, { w: H2 - 114, h: 54, write: w }), 'skriv:' + w), 8)), 2, 5));
    h += X.sec('Find seks ord, du selv vil øve. Skriv dem.', () => X.grid(Array.from({ length: 6 }, () => X.lines(1, { w: third, h: 54 })), 3, 4));
    h += X.sec('Dæk dine ord til. Skriv dem igen.', () => X.grid(Array.from({ length: 6 }, () => X.lines(1, { w: third, h: 54 })), 3, 4));
  } else if (level === 2) {
    const K = Object.keys(B.SVAERT), G = K.map((k) => [k, step(B.SVAERT[k], v, 3, 3, 'q')]);
    h += X.sec('Hvad er svært i ordet? Skriv det i den rigtige kolonne.', () => { const w = mix(rng, G.flatMap((g) => g[1])); return X.cream(X.grid(w.map((s) => `<div style="width:${(W - 60) / 5 - 6}px;text-align:center">${X.t(s, 19)}</div>`), 5, 4), W, 74, 'justify-content:center;') + kolonner(G, 3, { h: 53, fs: 17 }); }, { gap: 6 });
    h += X.sec('Makkerdiktat: Din makker læser fire af ordene. Skriv dem.', () => X.row(X.lines(2, { w: H2, h: 54 }) + X.lines(2, { w: H2, h: 54 }), 10));
    h += X.sec('Skriv en sætning med to af ordene.', () => X.lines(1, { h: 54 }));
  } else {
    h += X.sec('Ét ord er stavet forkert. Sæt streg under det, og skriv det rigtigt.', () => step(B.FEJL, v, 2, 3, 'f').map(([s, bad, good], i) => rowCard(i, `<div style="margin-right:auto">${X.t(s, 18, { read: false })}</div>` + X.open(good, X.lines(1, { w: 190, h: 50, write: good }), `ret:${bad}`), 58)).join(''), { gap: 5 });
    h += X.sec('Skriv dine egne ti øveord.', () => X.grid(Array.from({ length: 10 }, () => X.lines(1, { w: (W - 40) / 5, h: 54 })), 5, 4));
    h += X.sec('Fold papiret. Din makker læser ordene, og du skriver dem.', () => X.grid(Array.from({ length: 10 }, () => X.lines(1, { w: (W - 40) / 5, h: 54 })), 5, 4));
    h += X.sec('Tjek. Skriv det sværeste ord i en sætning.', () => X.lines(1, { h: 54 }));
    h += X.sec('Hvordan husker du det ord? Skriv dit trick.', () => X.lines(1, { h: 54 }));
  }
  X.note(level === 2 ? 'Stumt bogstav: h i hvem, hjelm, hjul, hvile og hvalp og d i vind, hånd og land. Dobbelt konsonant: kasse, suppe. Blødt d: gade, mad. Lad makkeren læse hvert ord to gange og sige det i en sætning.' : 'Lad eleven vælge ordene selv, gerne fra sine egne tekster; seks til ti ord ad gangen er nok. Et ord er lært, når det bliver skrevet rigtigt flere dage i træk. Har en elev svært ved at finde på, kan I tage ord fra klassens ordliste.');
  return h;
}

/* ================================================================ G2-919 */
/** lines with a margin at the left */
const margen = (n, h) => `<div data-dk-box style="border-left:3px solid ${T.coral};padding-left:12px;margin-left:46px;width:${W - 61}px">${X.lines(n, { w: W - 78, h })}</div>`;
const slet = (b) => `<span style="text-decoration:line-through;text-decoration-thickness:2.5px;text-decoration-color:#C2161C">${esc(b)}</span>`;
function ren1({ level, v }, rng) {
  const F = X.nth(B.KLADDE, v + (level - 1) * 2); let h = '';
  const hel = (s) => s.map((x) => (Array.isArray(x) ? x[1] : x)).join(''), rigtig = [F.t, ...F.s.map(hel)].join(' / ');
  const kort = (f) => X.cream(X.col(X.t(F.t, 21, { style: TEAL, attrs: 'data-no-title="1"' }) + F.s.map((s, i) => { const [a, [b, c], d] = s; return X.t(f.tekst(a, b, c, d, i), 19, { read: false, html: f.html(a, b, c, d, i), style: 'line-height:34px' }); }).join(''), 2), W, 122, 'padding:0 20px;', ' data-no-text="1"');
  if (level === 1) {
    h += X.sec('Læs kladden. To ord er rettet.', () => kort({ tekst: (a, b, c, d) => `${a}${b} ${c}${d}`, html: (a, b, c, d) => `${esc(a)}${slet(b)} <span style="color:#C2161C">${esc(c)}</span>${esc(d)}` }));
    h += X.sec('Hvad skal med i en renskrift? Sæt ring om ja eller nej.', () => X.unpat(rng, step([['en overskrift', 1], ['de rettede ord', 1], ['stort bogstav og punktum', 1], ['luft mellem ordene', 1]], v, 3, 1, 'j').slice(0, 2).concat([X.nth([['ord med streg over', 0], ['fejlene fra kladden', 0], ['pletter', 0]], v)]), (x) => !!x[1]).map(([s, ok], i) => rowCard(i, `<div style="margin-right:auto">${X.t(s, 18)}</div>` + D.jaNej(ok, { calc: 'med:' + s }), 46)).join(''), { gap: 5 });
    h += X.sec('Skriv teksten pænt. Skriv kun det, der er rigtigt.', () => X.open(rigtig, margen(5, 54), 'renskrift:' + F.t));
  } else if (level === 2) {
    h += X.sec('Læs kladden. Ordene med streg under er stavet forkert.', () => kort({ tekst: (a, b, c, d) => a + b + d, html: (a, b, c, d) => `${esc(a)}<span style="text-decoration:underline;text-decoration-thickness:2.5px;text-underline-offset:4px">${esc(b)}</span>${esc(d)}` }));
    h += X.sec('Skriv de to ord rigtigt.', () => X.row(F.s.map((s) => X.open(s[1][1], X.lines(1, { w: H2, h: 54, write: s[1][1] }), 'ret:' + s[1][0])).join(''), 10));
    h += X.sec('Skriv hele teksten pænt, og skriv en sætning mere.', () => X.open(rigtig, margen(6, 54), 'renskrift:' + F.t));
    h += X.sec('Tjek. Farv ringen, når det passer.', () => sjekk(['overskrift', 'begge ord er rettet', 'luft'], 46));
  } else {
    h += X.sec('Læs kladden. Der er fire fejl. Sæt ring om dem.', () => X.open(F.s.map((s, i) => (i ? `punktum til sidst` : 'stort bogstav først')).concat(F.s.map((s) => s[1][1])).join(', '), kort({ tekst: (a, b, c, d, i) => (i ? a + b + d.replace(/\.$/, '') : (a + b + d).replace(/^./, (q) => q.toLowerCase())), html: (a, b, c, d, i) => esc(i ? a + b + d.replace(/\.$/, '') : (a + b + d).replace(/^./, (q) => q.toLowerCase())) }), 'fire:' + F.t));
    h += X.sec('Skriv teksten pænt uden fejl.', () => X.open(rigtig, margen(5, 54), 'renskrift:' + F.t));
    h += X.sec('Hvilke fejl laver du selv tit? Skriv.', () => X.lines(1, { h: 54 }));
    h += X.sec('Find en af dine egne kladder. Skriv en ny overskrift til den.', () => X.lines(1, { h: 54 }));
  }
  X.note('Først kommer kladden, hvor alle må lave fejl, så rettelserne og til sidst renskriften. Ordene i en renskrift står på linjen med luft imellem, og teksten begynder ved den røde streg, margenen. Renskriv kun det, nogen skal læse: en plakat, et brev, en side til klassens bog. Eleven behøver ikke at begynde forfra, hvis der kommer en ny fejl.');
  return h;
}

/* ================================================================ G2-917 */
const par = (rng, L, lab, calc, o = {}) => { const n = L.length; let ix; for (let k = 0; k < 60; k++) { ix = mix(rng, L.map((_, i) => i)); if (ix.every((x, i) => x !== i) && ix.some((x, i) => x !== (i + 1) % n || n < 3)) break; } return X.row(X.col(L.map((x, i) => X.card(X.row(X.t(String(i + 1), 19, { read: false, style: TEAL }) + X.p(x[0], 200, 17, { lh: 21 }), 9), 244, 52, 'padding:0 10px;')).join(''), 6) + X.col(ix.map((k) => X.card(X.row(X.ans(k + 1, { w: 38, h: 34, calc: `${calc}:${L[k][1]}` }) + X.p(L[k][1], W - 334, 16.5, { lh: 21 }), 10), W - 254, 52, 'padding:0 10px;')).join(''), 6), 10); };
function maal({ level, v }, rng) {
  let h = '';
  if (level === 1) {
    const L = step(B.MAAL, v, 4, 2, 'm');
    h += X.sec('Hvilken måde passer til målet? Skriv målets nummer.', () => par(rng, L.map((x) => [x[0], x[1]]), '', 'maade'));
    h += X.sec('Vælg dit eget mål. Farv ringen.', () => X.grid(X.rot(B.MAAL, v).slice(0, 6).map((x) => X.cream(X.row(ring(26) + X.small(x[0]), 9), H2, 42, 'padding:0 12px;')), 2, 5));
    h += X.sec('Skriv din plan.', () => ['Jeg vil', 'Det gør jeg', 'når'].map((s) => start(s)).join(''), { gap: 2 });
  } else if (level === 2) {
    const L = step(B.MAAL, v, 3, 2, 'n');
    h += X.sec('Hvordan ser man, at målet er nået? Skriv målets nummer.', () => par(rng, L.map((x) => [x[0], x[2]]), '', 'tegn'));
    h += X.sec('Skriv dit mål for denne uge.', () => linje('mit mål', { lw: 96 }) + linje('sådan gør jeg', { lw: 118 }), { gap: 2 });
    h += X.sec('Farv en ring hver dag, du har øvet dig.', () => X.row(['ma.', 'ti.', 'on.', 'to.', 'fr.', 'lø.', 'sø.'].map((s) => X.card(X.col(X.small(s) + ring(28), 3, 'align-items:center'), (W - 48) / 7, 66, 'justify-content:center;')).join(''), 8));
    h += X.sec('Hvordan kan du se, at det virker?', () => X.lines(1, { h: 54 }));
    h += X.sec('Hvem kan hjælpe dig?', () => X.lines(1, { h: 54 }));
  } else {
    const [a, b] = X.nth(B.FERIE, v), [c, d] = X.nth(B.FERIE, v + 2);
    h += X.sec('Se tilbage på 2. klasse. Skriv sætningerne færdige.', () => ['Nu kan jeg', 'Det var svært at', 'Den bedste bog var'].map((s) => start(s)).join(''), { gap: 2 });
    h += X.sec('Læseplan til sommerferien: Hvad vil du læse, og hvor?', () => X.cream(X.t(`For eksempel: ${a} ${b}, ${c} ${d}.`, 17.5), W, 40, 'padding:0 16px;') + [1, 2, 3].map((i) => X.row(`<span class="no-t" data-dk-box style="font-size:18px;line-height:24px;${TEAL};width:16px">${i}</span>` + X.lines(1, { w: W - 26, h: 54 }), 10)).join(''), { gap: 3 });
    h += X.sec('Hvornår på dagen vil du læse?', () => X.lines(1, { h: 54 }));
    h += X.sec('Mit mål i 3. klasse:', () => X.lines(1, { h: 54 }));
  }
  X.note(level === 3 ? 'Brug siden i de sidste uger før sommerferien. Tal om, at skilte, opskrifter, tegneserier og bøger på andre sprog også er læsning. Fortæl, hvornår biblioteket har åbent. Planen er elevens egen og skal ikke rettes.' : 'Et godt mål er lille, og eleven kan selv se, når det er nået. Tal sammen om planen efter en uge: Hvad virkede? Skal målet være mindre? Ingen skal vise sit mål for klassen, hvis de ikke har lyst.');
  return h;
}

/* ================================================================ G1-805 */
function norsk({ level, v }, rng) {
  const F = X.nth(B.NORSK, v), alt = F.d.flatMap((x) => x[1]).join(' ').toLowerCase(), I = B.NOORD.filter((x) => new RegExp(`(^|[^a-zæøå])${x[0]}`).test(alt)), tv = step(I.concat(B.NOORD.filter((x) => !I.includes(x))).slice(0, 6), v, level === 1 ? 2 : 4, 1, 'no'); let h = '';
  X.readAloud(`Læs historien højt på norsk, eller lad en, der taler norsk, læse den: ${F.t}`, F.d.map((x) => x[1].join(' ')).join('\n'));
  if (level === 1) {
    h += X.sec('Lyt til historien på norsk. Skriv billedernes rækkefølge.', () => D.ordne(rng, F.d.map((x) => x[0]), { calc: 'billede', sz: 104 }));
    const Q = F.bilde.slice(0, 3); h += X.sec('Svar på spørgsmålene. Sæt ring om billedet.', () => { const pos = X.positions(rng, Q.length, 3); return Q.map(([q, r, x], i) => rowCard(i, `<div style="width:280px;margin-right:auto">${X.p(q, 280, 18.5, { lh: 23 })}</div>` + ppick(rng, r, x, pos[i], { sz: 54, calc: 'spm:' + q }), 74)).join(''); }, { gap: 6 });
    h += X.sec('Hvad hedder det norske ord på dansk? Sæt ring om det.', () => { const pos = [[0, 1], [1, 0], [1, 1], [0, 0], [1, 0]][(v - 1) % 5]; return X.row(tv.map(([a, b], i) => X.card(X.row(X.num(i) + X.t(a, 20, { read: false }) + D.arrow + wpick(rng, b, [tv[1 - i][1]], pos[i], { fs: 18, h: 36, minW: 54, calc: 'norsk:' + a }), 7), H2, 58, 'justify-content:center;')).join(''), 10); });
    h += X.sec('Tegn det, du husker bedst.', () => X.draw('', 110), { grow: true });
  } else if (level === 2) {
    h += X.sec('Lyt til historien på norsk. Passer det? Sæt ring.', () => F.ja.map(([s, ok], i) => rowCard(i, `<div style="margin-right:auto">${X.t(s, 18.5)}</div>` + D.jaNej(ok, { calc: 'passer:' + s }), 50)).join(''), { gap: 6 });
    h += X.sec('Lyt igen. Svar på dansk.', () => F.kort.map(([s, a], i) => X.row(X.num(i) + `<div style="width:250px">${X.p(s, 250, 18, { lh: 22 })}</div>` + X.open(a, X.lines(1, { w: W - 300, h: 53, write: a }), 'spm:' + s), 10)).join(''), { gap: 2 });
    h += X.sec('Skriv ordet på dansk. Ordene står i rammen.', () => bank(abc(tv.map((x) => x[1])), { h: 42, fs: 19 }) + X.grid(X.rot(tv.slice().sort((a, b) => a[1].localeCompare(b[1], 'da')), 1 + (v % 3)).map(([a, b]) => X.row(`<div style="width:74px">${X.t(a, 20, { read: false })}</div>` + D.arrow + X.open(b, X.lines(1, { w: H2 - 124, h: 52, write: b }), 'norsk:' + a), 8)), 2, 4), { gap: 5 });
  } else {
    h += X.sec('Lyt til historien på norsk. Fortæl den på dansk til en ven.', () => X.row(F.d.map((x, i) => X.card(X.col(pc(x[0], 74) + X.small(String(i + 1)), 2, 'align-items:center'), fourth, 108, 'justify-content:center;')).join(''), 8));
    h += X.sec('Skriv historien på dansk. En sætning til hvert billede.', () => [1, 2, 3, 4].map((i) => X.row(`<span class="no-t" data-dk-box style="font-size:18px;line-height:24px;${TEAL};width:16px">${i}</span>` + X.lines(1, { w: W - 26, h: 54 }), 10)).join(''), { gap: 2 });
    h += X.sec('Hvad hedder ordene på dansk? Skriv dem.', () => X.grid(tv.map(([a, b]) => X.row(`<div style="width:74px">${X.t(a, 20, { read: false })}</div>` + D.arrow + X.open(b, X.lines(1, { w: H2 - 124, h: 52, write: b }), 'norsk:' + a), 8)), 2, 4));
    h += X.sec('Hvordan lød norsk? Skriv en ting, du lagde mærke til.', () => X.lines(1, { h: 54 }));
  }
  X.note('Historien er skrevet på bokmål. Læs den to gange, og vis med hænder og ansigt. Dansk og norsk ligner hinanden mest på skrift; det norske lyder mere syngende. Nogle ord er helt anderledes: jente er pige, gutt er dreng. Bruger I en oplæser fra nettet, så hør den igennem først.');
  return h;
}

/* ================================================================ G1-702 */
const huls = (s) => s.replace('_', '__');
function glid({ level, v }, rng) {
  const J = B.GLID.filter((x) => /^ø/.test(x[1])), U = B.GLID.filter((x) => !/^ø/.test(x[1])); let h = '';
  const top = () => X.row([['øj og øg', 'høj', 'løg'], ['av, ov og og', 'hav', 'skov']].map(([s]) => X.cream(X.t(s, 21, { read: false, style: `color:${T.coral}` }), H2, 46, 'justify-content:center;')).join(''), 10);
  const raek = (L, K, o = {}) => { const pos = X.positions(rng, L.length, K.length); return L.map(([w, e, p, s], i) => rowCard(i, (p ? pc(p, 40) : `<span style="width:40px"></span>`) + `<div style="margin-right:auto">${X.t(huls(s), 18.5)}</div>` + wpick(rng, e, K.filter((k) => k !== e), pos[i], { fs: 20, h: 36, minW: 50, pad: 8, gap: 7, read: false, calc: 'glid:' + w }), 52)).join(''); };
  if (level === 1) {
    h += X.sec('Sig ordene højt: løg, øje, hav, skov, bog.', top);
    h += X.sec('Øj eller øg? Sæt ring om det, der mangler.', () => raek(X.unpat(rng, step(J.filter((x) => x[1] === 'øj'), v, 2, 2, 'a').concat(step(J.filter((x) => x[1] === 'øg'), v, 1, 1, 'b')), (x) => x[1] === 'øj'), ['øj', 'øg']), { gap: 5 });
    h += X.sec('Av, ov eller og? Sæt ring om det, der mangler.', () => raek(mix(rng, ['av', 'ov', 'og'].map((k) => step(U.filter((x) => x[1] === k), v, 1, 1, 'c' + k)[0])), ['av', 'ov', 'og']), { gap: 5 });
    h += X.sec('Skriv tre af ordene.', () => X.row(tre(3), 8));
  } else if (level === 2) {
    const R = [['løg', 'røg'], ['høj', 'støj'], ['havn', 'navn'], ['skov', 'sov'], ['bog', 'krog'], ['sjov', 'tov']], q = X.nth([[0, 2, 3], [4, 1, 2], [2, 5, 0], [1, 3, 2], [4, 2, 0]], v).map((i) => R[i]), sw = q.map((x) => x[1]); /* one øj/øg pair and one ov/og pair at most: they sound alike */
    /* a word of the rhyme task, or one that begins with it (skov, skovl), is no task above it */
    const fri2 = (k) => B.GLID.filter((x) => x[1] === k && !q.flat().some((y) => x[0].startsWith(y) || y.startsWith(x[0])));
    const L = X.nth([[0, 2, 1, 4, 3, 5], [3, 0, 4, 2, 5, 1], [5, 3, 0, 1, 2, 4], [2, 4, 3, 5, 0, 1], [4, 1, 5, 0, 3, 2]], v).map((i) => ['øj', 'øg', 'av', 'ov', 'og', 'øj'].map(fri2).map((q, n) => step(q, v + (n === 5 ? 2 : 1), 1, 1, 'd' + (n % 5))[0])[i]);
    h += X.sec('Skriv det, der mangler: øj, øg, av, ov eller og.', () => [...new Set(L)].map((x, i) => { const [a, b] = x[3].split('_'); return rowCard(i, X.row(X.t(a, 19) + X.ans(x[1], { w: 56, h: 38, calc: 'glid:' + x[0], keyText: x[0] }) + X.t(b, 19), 4), 55); }).join(''), { gap: 5 });
    h += X.sec('Hvilke ord rimer? Skriv rimordet fra rammen.', () => bank(abc(sw), { h: 42 }) + X.row(q.map(([a, b]) => X.card(X.col(X.t(a, 20) + X.open(b, X.lines(1, { w: third - 28, h: 52, write: b }), 'rim:' + a), 2, 'align-items:center'), third, 86, 'justify-content:center;')).join(''), 8), { gap: 6 });
  } else {
    const d = ['øj', 'øg', 'av', 'ov', 'og'].map((k) => step(B.GLID.filter((x) => x[1] === k && !['fløjte', 'nøgle'].includes(x[0])), v, 1, 1, 'e3' + k)[0]), o = mix(rng, d), FJ = [['skåv', 'skov'], ['båw', 'bog'], ['tåj', 'tøj'], ['haw', 'hav'], ['nåjle', 'nøgle'], ['kråg', 'krog'], ['naun', 'navn'], ['sjåv', 'sjov'], ['tawle', 'tavle'], ['saw', 'sav'], ['språw', 'sprog'], ['ståj', 'støj'], ['håj', 'høj']].filter((x) => !d.some((y) => y[0] === x[1]));
    h += X.sec('Læreren læser fem ord. Skriv dem.', () => X.grid([1, 2, 3, 4, 5].map((i) => X.row(X.t(String(i), 18, { read: false, style: TEAL }) + X.lines(1, { w: third - 22, h: 54 }), 6)), 3, 4)); X.pushKey(`${X.page().sec}a`, o.map((x) => x[0]).join(', '));
    X.readAloud('Læs hvert ord to gange, og læs så sætningen', o.map((x, i) => `${i + 1}. ${x[0]}: ${x[3].replace('_', x[1])}`).join('\n'));
    h += X.sec('Sådan har nogen stavet. Skriv ordene rigtigt.', () => D.rett(step(FJ, v, 4, 3, 'f'), { bw: 96 }));
    h += X.sec('Find to ord mere med de samme lyde. Skriv dem.', () => X.row([0, 1].map(() => X.lines(1, { w: H2, h: 54 })).join(''), 10));
    h += X.sec('Skriv en sætning med tre af ordene på siden.', () => X.lines(2, { h: 54 }));
  }
  X.note('I disse ord glider lyden: øj og øg lyder ens (høj, løg), og v og g efter en vokal lyder næsten som u (hav, skov, bog). Derfor kan man ikke høre, hvordan de staves; man skal huske ordet. Skriver eleven »låj« eller »båw«, er der lyttet godt. I nogle dialekter lyder ordene anderledes.');
  return h;
}

/* ================================================================ G2-051 */
function vokal({ level, v }, rng) {
  const G = ['i', 'y', 'u'], af = (k) => B.VOKAL.filter((x) => x[1] === k); let h = '';
  const ud = (salt, n, d = 0) => G.flatMap((k) => step(af(k), v, n, n, salt + d + k));
  const byt = (w, a, b) => w.replace(a, b);
  if (level === 1) {
    h += X.sec('Tit hører vi e, ø og å, men skriver i, y og u.', () => X.row([['fisk', 'i'], ['kys', 'y'], ['gulv', 'u']].map(([w, k]) => X.cream(X.t(w, 25, { html: esc(w).replace(k, D.merk(k)) }), third, 50, 'justify-content:center;')).join(''), 8));
    const vist = ['fisk', 'kys', 'gulv'], U4 = X.nth([[0, 1, 2, 0], [0, 1, 2, 1], [0, 1, 2, 2], [0, 1, 2, 0], [0, 1, 2, 1]], v).map((g, n) => step(af(G[g]).filter((x) => !vist.includes(x[0])), v + (n === 3 ? 2 : 0), 1, 1, 'a' + g)[0]), L = mix(rng, [...new Set(U4)].concat(step(B.SOM, v, 2, 2, 'som'))), pos = X.positions(rng, L.length, 2);
    h += X.sec('Hvordan staves ordet? Sæt ring om det.', () => L.map(([w, a, b, p, s], i) => rowCard(i, (p ? pc(p, 40) : `<span style="width:40px"></span>`) + `<div style="margin-right:auto">${X.t(s.replace(new RegExp(byt(w, a, '_')), '____'), 18)}</div>` + wpick(rng, w, [byt(w, a, b)], pos[i], { fs: 18, h: 35, minW: 70, pad: 8, gap: 7, read: false, calc: 'vokal:' + w }), 50)).join(''), { gap: 5 });
    h += X.sec('Skriv tre af ordene.', () => X.row(tre(3), 8));
  } else if (level === 2) {
    const L = X.nth([[0, 2, 4, 1, 5, 3], [3, 4, 0, 5, 1, 2], [5, 1, 2, 0, 3, 4], [2, 0, 5, 3, 4, 1], [4, 3, 1, 2, 0, 5]], v).map((i) => ud('b', 2, 1)[i]);
    h += X.sec('Hvilken vokal mangler? Skriv i, y eller u.', () => L.map((x, i) => { const [a, b] = x[4].split('_'); return rowCard(i, X.row(X.t(a, 19) + X.ans(x[1], { w: 42, h: 38, calc: 'vokal:' + x[0], keyText: x[0] }) + X.t(b, 19), 3), 50); }).join(''), { gap: 5 });
    h += X.sec('Skriv de seks ord i den rigtige kolonne.', () => kolonner(G.map((k) => [k, L.filter((x) => x[1] === k).map((x) => x[0])]), 2, { h: 54 }));
    h += X.sec('Skriv en sætning med et af ordene.', () => X.lines(1, { h: 54 }));
  } else {
    const d = mix(rng, ud('c', 2, 2)), rest = fri(B.VOKAL.map((x) => [byt(x[0], x[1], x[2]), x[0]]), d.map((x) => x[0]));
    h += X.sec('Læreren læser seks ord. Skriv dem.', () => X.grid([1, 2, 3, 4, 5, 6].map((i) => X.row(X.t(String(i), 18, { read: false, style: TEAL }) + X.lines(1, { w: third - 22, h: 54 }), 6)), 3, 4)); X.pushKey(`${X.page().sec}a`, d.map((x) => x[0]).join(', '));
    X.readAloud('Læs hvert ord to gange, og læs så sætningen', d.map((x, i) => `${i + 1}. ${x[0]}: ${x[4].replace('_', x[1])}`).join('\n'));
    h += X.sec('Her er der skrevet, som det lyder. Skriv ordene rigtigt.', () => D.rett(step(rest, v, 4, 3, 'f' + (v % 5)), { bw: 110 }));
    h += X.sec('Hvordan kan du tjekke, om du har valgt den rigtige vokal?', () => X.lines(1, { h: 54 })); X.pushKey(`${X.page().sec}a`, 'for eksempel: Jeg slår ordet op i en ordbog.');
    h += X.sec('Lav en sjov sætning med tre af ordene.', () => X.lines(2, { h: 54 }));
  }
  X.note('Når vokalen er kort, lyder i tit som e (fisk; efter r næsten som æ: drikke), y tit som ø (kys) og u tit som å (gulv). Skriver eleven »fesk«, »køs« eller »gålv«, er der lyttet godt; vis bagefter, hvordan ordet skrives. Ikke alle korte vokaler gør sådan: hund, myg og kniv skrives, som de lyder.');
  return h;
}

/* ================================================================ G2-349 */
function flere({ level, v }, rng) {
  const F = B.FLERE, af = (e) => F.filter((x) => x[3] === e), navn = { er: '-er', e: '-e', '': 'samme ord' }, E = ['er', 'e', '']; let h = '';
  const former = (w) => [w, w + 'e', w + 'er'];
  if (level === 1) {
    const L = mix(rng, E.flatMap((e) => step(af(e), v, 2, 2, 'a' + e))), pos = X.positions(rng, 6, 3);
    h += X.sec('Sådan kan flertal se ud.', () => X.row([['en kage, to kag', 'er'], ['et bord, to bord', 'e'], ['et dyr, to dyr', '']].map(([a, b]) => X.cream(X.t(a + b, 18, { html: esc(a) + (b ? D.merk(b) : '') }), third, 46, 'justify-content:center;')).join(''), 8));
    h += X.sec('Hvad passer? Sæt ring om ordet.', () => X.grid(L.map(([w, g, f], i) => { const alt = former(w).filter((x) => x !== f); X.names([w]); return X.card(X.row(X.num(i) + X.col(X.row(pc(w, 46) + pc(w, 46) + X.t(`to ____`, 18), 6) + wpick(rng, f, alt, pos[i], { fs: 17, h: 34, minW: 54, pad: 7, gap: 5, read: false, calc: 'flertal:' + w }), 5), 8), H2, 108, 'padding:0 10px;'); }), 2, 7));
    h += X.sec('Skriv ordene i flertal.', () => X.row(step(F.filter((x) => !L.includes(x)), v, 3, 3, 's').map(([w, g, f]) => X.col(X.t(`${g} ${w}, to`, 18) + X.open(f, X.lines(1, { w: third, h: 54, write: f }), 'flertal:' + w), 1)).join(''), 8));
  } else if (level === 2) {
    const L = E.flatMap((e) => step(af(e), v, 3, 2, 'b2' + e));
    h += X.sec('Skriv ordene i flertal i den rigtige kolonne.', () => X.cream(X.grid(mix(rng, L).map((x) => `<div style="width:${(W - 60) / 5 - 6}px;text-align:center">${X.t(x[0], 19)}</div>`), 5, 4), W, 74, 'justify-content:center;') + kolonner(E.map((e) => [navn[e], L.filter((x) => x[3] === e).map((x) => x[2])]), 3, { h: 54 }), { gap: 6 });
    h += X.sec('Hvor mange er der? Skriv tallet med bogstaver og ordet.', () => X.row(step(F.filter((x) => !L.includes(x)), v, 2, 3, 'c').map(([w, , f], i) => { const n = [3, 4][(i + v) % 2], N = { 3: 'tre', 4: 'fire' }[n]; X.names([w]); return X.card(X.col(X.row(Array.from({ length: n }, () => pc(w, 50)).join(''), 5) + X.open(`${N} ${f}`, X.lines(1, { w: H2 - 26, h: 54, write: `${N} ${f}` }), `antal:${n}:${w}`), 3, 'align-items:center'), H2, 124, 'justify-content:center;'); }).join(''), 10));
    h += X.sec('Skriv en sætning med to ord i flertal.', () => X.lines(2, { h: 54 }));
  } else {
    h += X.sec('Ét ord har forkert endelse. Skriv det rigtigt.', () => step(B.FLERFEJL, v, 4, 3, 'f').map(([s, bad, good], i) => rowCard(i, `<div style="margin-right:auto">${X.t(s, 18, { read: false, html: esc(s).replace(bad, `<span style="text-decoration:underline wavy #D9694F 2px;text-underline-offset:5px">${bad}</span>`) })}</div>` + X.open(good, X.lines(1, { w: 180, h: 50, write: good }), 'ret:' + bad), 58)).join(''), { gap: 5 });
    h += X.sec('Find tre ord i din bog, der står i flertal. Skriv ental og flertal.', () => X.row(['ental', 'flertal'].map((s) => X.col(X.t(s, 18, { style: TEAL }) + X.lines(3, { w: H2, h: 54 }), 2)).join(''), 10));
    h += X.sec('Hvordan ved du, om et ord er det samme i flertal? Skriv.', () => X.lines(1, { h: 54 })); X.pushKey(`${X.page().sec}a`, 'for eksempel: Jeg siger ordet med »to« foran: to får.');
  }
  X.note('De fleste danske navneord får -er i flertal (biler), mange får -e (huse), og nogle er ens i ental og flertal (får, dyr). Der er ingen sikker regel: Sig ordet med »to« foran, eller slå det op. Ord, der ender på -e, får kun -r: kage, kager. Enkelte ord ændrer sig helt: gås, gæs; mand, mænd.');
  return h;
}

/* ================================================================ G2-202 */
const nut = (w) => w + 'r';
function nutid({ level, v }, rng) {
  let h = '';
  if (level === 1) {
    h += X.sec('Med nu får ordet r. Efter at får det ikke r.', () => X.row([['Nu danser jeg.', 'danser'], ['Jeg elsker at danse.', 'danse']].map(([s, w]) => X.cream(X.t(s, 20, { html: esc(s).replace(w, w.replace(/r$/, D.merk('r'))) }), H2, 50, 'justify-content:center;')).join(''), 10));
    const A = step(B.NUAT.filter((x) => x[3]), v, 4, 3, 'a').slice(0, v % 2 ? 4 : 3), C = step(B.NUAT.filter((x) => !x[3]), v, 3, 3, 'b').slice(0, v % 2 ? 2 : 3), L = X.unpat(rng, A.concat(C), (x) => !!x[3]), pos = X.positions(rng, 6, 2);
    h += X.sec('Hvad passer? Sæt ring om ordet.', () => L.map(([p, s, w, n], i) => rowCard(i, pc(p, 52) + `<div style="margin-right:auto">${X.t(s.replace('_', '____'), 19)}</div>` + wpick(rng, n ? nut(w) : w, [n ? w : nut(w)], pos[i], { fs: 18, h: 36, minW: 80, pad: 9, gap: 8, read: false, calc: 'nuat:' + s }), 64)).join(''), { gap: 6 });
    h += X.sec('Skriv, hvad du gør nu.', () => start('Nu', 54));
    h += X.sec('Skriv, hvad du er god til.', () => start('Jeg er god til at', 54));
  } else if (level === 2) {
    const R = step(B.NUTID.filter((x) => /re$/.test(x[1])), v, 2, 2, 'r'), O = step(B.NUTID.filter((x) => !/re$/.test(x[1])), v, 6, 4, 'o'), L = X.nth([[0, 3, 6, 1, 4, 7, 2, 5], [2, 6, 0, 5, 3, 7, 1, 4], [4, 1, 7, 3, 0, 5, 6, 2], [6, 2, 5, 0, 7, 1, 3, 4], [3, 7, 1, 6, 2, 0, 4, 5]], v).map((i) => O.concat(R)[i]);
    h += X.sec('Det sker nu. Skriv ordet med r.', () => X.cream(X.t('Hunden (hoppe) hopper.', 19, { read: false, html: `Hunden <span style="${TEAL}">(hoppe)</span> hoppe${D.merk('r')}.` }), W, 40, 'justify-content:center;') + L.map(([s, w, n], i) => { const [a, b] = s.split('_'); return rowCard(i, X.row(X.t(a.trim(), 18) + X.t(`(${w})`, 18, { read: false, style: TEAL }) + X.open(n, X.lines(1, { w: 170, h: 48, write: n }), 'nutid:' + s) + X.t(b.trim(), 18), 7), 54); }).join(''), { gap: 4 });
    h += X.sec('Hvor lyder ordet ens med og uden r? Skriv de to ord.', () => X.open(L.filter((x) => /re$/.test(x[1])).map((x) => x[2]).join(', '), X.row([0, 1].map(() => X.lines(1, { w: H2, h: 53 })).join(''), 10), 'rer'));
  } else {
    const [t, L] = X.nth(B.DAG, v), pos = X.positions(rng, 8, 2);
    h += X.sec(`Læs: ${t}. Med eller uden r? Sæt ring om ordet.`, () => L.map(([s, w, n], i) => rowCard(i, `<div style="margin-right:auto">${X.t(s.replace('_', '____'), 18)}</div>` + wpick(rng, n ? nut(w) : w, [n ? w : nut(w)], pos[i], { fs: 17, h: 34, minW: 74, pad: 8, gap: 7, read: false, calc: 'dag:' + s }), 46)).join(''), { gap: 4 });
    h += X.sec('Sæt streg under at, kan, må, skal og vil i teksten. Hvad gør de?', () => X.open('for eksempel: Efter dem er der ikke r på ordet.', X.lines(1, { h: 54 }), 'hjaelpeord')); X.names([]);
    h += X.sec('Skriv to sætninger om din egen dag. Brug nu og skal.', () => X.lines(2, { h: 54 }));
  }
  X.note('I nutid ender næsten alle udsagnsord på r: hun hopper. Kun få gør ikke, for eksempel kan, skal, vil, må og ved. Efter at, kan, må, skal og vil står ordet uden r: hun kan hoppe. Ved ord på -re, som køre, høre, lære og røre, kan man ikke høre forskel. Prøv med hoppe i stedet: Siger man »hopper«, skal der også r på »kører«.');
  return h;
}

const PAGES = {
  'G2-763': { fn: treGange, mode: 'tre-gange', short: 'læs tre gange', stage: 17, aim: 'Eleven læser den samme tekst tre gange og lægger mærke til, hvad der bliver lettere.', hint: 'Lad eleverne optage første og tredje gang og høre forskellen.' },
  'G2-930': { fn: opLaes, mode: 'laesetegn', short: 'læs højt med tegn', stage: 17, aim: 'Eleven bruger tegn for pause, tryk, højt og stille, når en tekst læses højt.', hint: 'Skriv to linjer på tavlen, og lad klassen flytte pausen. Hvad sker der?' },
  'G2-929': { fn: penne, mode: 'penne', short: 'tydelig håndskrift', stage: 17, aim: 'Eleven prøver blyant, pen og tusch og tjekker størrelse, linje og mellemrum i sin skrift.', hint: 'Stil blyanter, penne og tuscher frem i en kop, og lad eleverne prøve dem i en uge.' },
  'G2-920': { fn: oveord, mode: 'oeveord', short: 'øv dine øveord', stage: 17, aim: 'Eleven øver ord ved at se, dække til, skrive og tjekke, alene og med en makker.', hint: 'Lad hver elev have en lille ordbog med de ord, eleven selv er ved at lære.' },
  'G2-919': { fn: ren1, mode: 'renskrift', short: 'skriv en renskrift', stage: 17, aim: 'Eleven skriver en rettet kladde af, så den er tydelig og uden de gamle fejl.', hint: 'Hæng en kladde og en renskrift op ved siden af hinanden.' },
  'G2-917': { fn: maal, mode: 'maal', short: 'mit mål som læser og skriver', stage: 17, aim: 'Eleven vælger et mål for sin læsning eller skrivning, en måde at øve på og et tegn på, at det virker.', hint: 'Hold en kort samtale med to elever om dagen om deres mål.' },
  'G1-805': { fn: norsk, mode: 'norsk', short: 'hør en historie på norsk', stage: 17, aim: 'Eleven lytter til en kort historie på norsk og viser, hvad den handler om.', hint: 'Hør også en norsk børnesang, og find ord, I forstår.' },
  'G1-702': { fn: glid, mode: 'glidelyde', short: 'øj, øg, av, ov og og', stage: 17, aim: 'Eleven læser og skriver ord med øj, øg, av, ov og og, hvor man ikke kan høre stavemåden.', hint: 'Lav fem plakater, og saml ord til hver af dem i en uge.' },
  'G2-051': { fn: vokal, mode: 'vokalvalg', short: 'den rigtige vokal', stage: 17, aim: 'Eleven staver ord, hvor en kort vokal lyder som et andet bogstav.', hint: 'Sig ordet, som det skrives: f-i-s-k. Så er det lettere at huske.' },
  'G2-349': { fn: flere, mode: 'flertal', short: 'flere end én', stage: 17, aim: 'Eleven skriver navneord i flertal med -er, med -e og uden endelse.', hint: 'Lad eleverne lægge ting på bordet og sige: en saks, to sakse.' },
  'G2-202': { fn: nutid, mode: 'nutids-r', short: 'r i nutid', stage: 17, aim: 'Eleven skriver r på udsagnsordet i nutid og lader det være efter at, kan, skal og vil.', hint: 'Skift ordet ud med hoppe, når I er i tvivl.' },
};
module.exports = { PAGES, build: D.builder(PAGES) };
