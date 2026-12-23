/**
 * nl-lit-1-new.js: thirteen new Dutch groep 3 types on spelling and longer words (Batch nl-lit-1, Daily Teaching System,
 * 2026-12-22), one engine per idea:
 *   G1-163 klankdictee · G1-164 melk, arm, wolk · G1-165 sch · G1-166 ng / nk · G1-167 aai ooi oei · G1-168 eer oor eur ·
 *   G1-169 eeuw ieuw uw · G1-170 two lettergrepen with the soft e · G1-171 ch · G1-172 a d you hear as t · G1-173 a b you hear
 *   as p · G1-174 auw and ouw · G1-175 be- ge- ver- -je -ig -lijk (these five for reading: never a choice by ear)
 * Level 1 hears and chooses, level 2 reads and writes with help, level 3 writes alone and uses the words in sentences.
 * Words, cue sentences and their klanken: data/literacy/nl-lit-1-spel.js; a word is asked by its picture or by a cue sentence
 * the child can read (… = the missing word), so that one word fits.
 */
'use strict';
const X = require('./nl-lit-1-kit.js');
const L = require('./native/_nl-lit-1-letters.js');
const A = require('./native/_nl-lit-1-pages-a.js');
const SP = require('../../data/literacy/nl-lit-1-spel.js');
const P = require('../../data/literacy/nl-lit-1-prent.js');
const { W, T } = X, { pc, rowCard, wpick, H2, again } = A;

const partsOf = (x) => x.g.split(/[ |]+/).filter(Boolean).map((q) => q.split(':')[0]);
const flat = (o, gs) => (gs || Object.keys(o)).flatMap((g) => Object.entries(o[g]).map(([w, x]) => ({ w, ...x, ...(x.c && /…$/.test(x.c) ? { c: x.c + '.' } : {}), g, parts: partsOf(x), noun: !x.c || /(een|de|het|haar|zijn|mijn|met|rode) …/i.test(x.c) })));
/** before the lesson on capitals a child reads small letters only (klein in MODES) */
let KLEIN = false;
const kl = (s) => (KLEIN ? s.replace(/(^|[.!?:,] )([A-Z])/g, (m, a, b) => a + b.toLowerCase()) : s);
const cue = (it) => kl(it.c).replace('…', '_____');
/** what asks for the word: its picture, or the cue sentence */
const ask = (it, sz, w) => (it.c ? X.p(cue(it), w || 150, 17, { lh: 22 }) : pc(it.w, sz));
/** the teacher reads every cue sentence aloud with its word: the sentence alone would allow other words */
const say = (l) => { const c = l.filter((x) => x.c); if (c.length) X.readAloud(`Lees bij opdracht ${X.page().inside ? X.page().sec : X.page().sec + 1} de zin voor, met het woord`, c.map((x) => x.c.replace('…', x.w)).join(' · ')); };
const named = (l) => X.names(l.filter((x) => !x.c).map((x) => x.w));
/** n words, the groups as even as can be; pictures = the share that has a picture first */
function choose(rng, o, n, v, salt, gs) {
  const G = gs || Object.keys(o), out = [];
  for (let k = 0, guard = 0; out.length < n && guard < 200; guard++) { const g = G[(guard + v) % G.length], l = flat(o, [g]), order = X.deal(l, 99, v, salt + g, Math.max(1, Math.ceil(n / G.length))); const got = X.rot(order, (v - 1) * Math.ceil(n / G.length)).find((x) => !out.some((q) => q.w === x.w)); if (got) { out.push(got); k++; } else if (guard > G.length * 14) break; }
  let r = X.unpat(rng, out, (x) => x.g === out[0].g); for (let t = 0; t < 30 && r.some((x, i) => i > 1 && x.g === r[i - 1].g && x.g === r[i - 2].g); t++) r = rng.shuffle(r.slice()); return r;
}
const LINE = (k, h = 54) => X.lines(k, { h });
const arrow = `<span class="nl-t" data-dk-box style="font-size:22px;line-height:26px;color:${T.teal}">→</span>`;

/* ------------------------------------------------------------------ blocks */
/** choose the group of letters (aai or oei …) for a picture or a cue */
function chooseGroup(rng, it, opts, title, o = {}) {
  named(it); say(it); const pos = X.positions(rng, it.length, o.two ? 2 : opts.length);
  return X.sec(title, () => X.grid(it.map((x, i) => { const ws = opts.filter((g) => g !== x.g), use = o.two ? [ws[(i + X.page().v) % ws.length]] : ws, q = X.place(rng, x.g, use, pos[i]); return X.card(X.row(ask(x, 58, 146) + X.pick(q.opts, q.right, { fs: 20, h: 40, minW: 52, pad: 5, gap: 6, keyText: `${x.g} (${x.w})`, calc: `groep:${x.w}` }), 10, 'width:100%;justify-content:space-between'), H2, o.h || 74, 'padding:0 12px;'); }), 2));
}
/** the word with the group missing (or, mode 'rest', with the group printed and the rest missing) */
function finish(it, given, title, o = {}) {
  named(it); say(it); return X.sec(title, () => X.grid(it.map((x) => { const gi = x.parts.map((q, i) => (given(q, i, x) ? i : -1)).filter((i) => i >= 0); return X.card(X.row(ask(x, 58, 140) + X.sounds(x.parts, gi, { h: 44, w: x.parts.length > 4 ? 28 : 33, fs: 21 }), 10, 'width:100%;justify-content:' + (x.c ? 'space-between' : 'flex-start')), H2, o.h || 74, 'padding:0 12px;'); }), 2));
}
/** read three words, choose the one that fits the picture or the cue; the wrong words can never fit */
function readPick(rng, it, all, v, title, o = {}) {
  named(it); const pos = X.positions(rng, it.length, 3);
  return X.sec(title, () => X.grid(it.map((x, i) => { const use = x.c ? x.f : all.filter((y) => y.w !== x.w && !L.same(y.w, x.w) && !(x.ook || []).includes(y.w)).map((y) => y.w), ws = X.deal(use, 2, v + i, 'rp' + x.w, 1); return x.c ? X.card(X.col(X.p(cue(x), H2 - 30, 18, { lh: 23 }) + wpick(rng, x.w, ws, pos[i], { fs: 18, h: 34, minW: 58, pad: 8, gap: 6, calc: 'spel:' + x.w }), 4), H2, o.h || 82, 'padding:0 12px;') : X.card(X.row(pc(x.w, 60) + X.col(wpick(rng, x.w, ws, pos[i], { fs: [x.w, ...ws].join('').length > 18 ? 16.5 : 18, h: 34, minW: 52, pad: [x.w, ...ws].join('').length > 17 ? 5 : 7, gap: 5, calc: 'spel:' + x.w }), 0), 10), H2, o.h || 82, 'padding:0 10px;'); }), 2));
}
/** the child writes the whole word on a school line beside the picture or the cue */
function writeWords(it, title, o = {}) {
  named(it); say(it); return X.sec(title, () => X.grid(it.map((x, i) => { X.pushKey(`${X.page().sec}${'abcdefghijkl'[i]}`, x.key || x.w); return X.card(X.row(ask(x, 56, 138) + X.lines(1, { w: x.c ? 150 : 226, h: 52, write: x.w }), 12, 'width:100%;justify-content:space-between'), H2, o.h || 72, 'padding:0 12px;'); }), 2));
}
/** n cue words of which no one fits the sentence of another */
function zinnen(pool, n, v, salt) {
  const l = X.deal(pool.filter((x) => x.c), 99, 1, salt), r = X.rot(l, (v - 1) * n);
  const zoek = (o, from) => { if (o.length === n) return o; for (let i = from; i < r.length; i++) if (!o.some((y) => y.ook.includes(r[i].w) || r[i].ook.includes(y.w))) { const q = zoek(o.concat([r[i]]), i + 1); if (q) return q; } return null; }, out = zoek([], 0);
  if (!out) throw new Error('nl-lit-1-new: no ' + n + ' sentences that fit in one way only (' + salt + ')'); return out;
}
function sentences(it, title, o = {}) { return X.sec(title, () => { return X.cream(X.small('Kies uit:') + it.map((x) => x.w).sort().map((w) => X.t(w, 20)).join(''), W, 40, 'padding:0 14px;gap:26px;') + it.map((x, i) => { const [a, b] = kl(x.c).split('…').map((s) => s.trim()); return rowCard(i, X.row((a ? X.t(a, 20) : '') + X.ans(x.w, { w: 150, h: 42, write: x.w, calc: 'zin:' + x.w }) + (b ? X.t(b, 20, /^[.,!?]/.test(b) ? { style: 'margin-left:-6px' } : {}) : ''), 10), o.h || 54); }).join(''); }); }
const readRow = (rng, ws, title) => X.sec(title, () => X.cream(ws.map((w) => X.t(w, 21)).join(''), W, 46, 'justify-content:space-around;'));
/** two words for a dictation at the end */
const dictee = (ws, title = 'Luister goed. Schrijf het woord.') => X.sec(title, () => { X.readAloud('Dictee', ws.map((w, i) => `${i + 1}. ${w}`).join('   ')); X.pushKey(`${X.page().sec}a`, ws.map((q, j) => `${j + 1} ${q}`).join(', ')); return X.grid(ws.map((w, i) => X.row(`<span class="nl-t" data-dk-box style="font-size:16px;line-height:20px;width:14px;color:${T.teal}">${i + 1}</span>` + X.lines(1, { w: (W - 60) / 2, h: 54, write: w }), 6)), 2, 5); });

/* ------------------------------------------------------------------ G1-163 klankdictee */
const DICT = { kort: ['kip', 'maan', 'vis', 'boom', 'tak', 'bos', 'pen', 'koek', 'bus', 'raam', 'zon', 'teen', 'mug', 'kat', 'voet', 'sok', 'been', 'hek', 'roos', 'lip', 'haan', 'bel', 'doos', 'kam', 'net', 'zak', 'soep', 'pot', 'vaas', 'wip'], twee: ['roos', 'buik', 'neus', 'voet', 'deuk', 'hout', 'zeep', 'wiel', 'tuin', 'vuur', 'geit', 'lijm', 'reus', 'boek', 'saus', 'riem', 'huis', 'haak', 'leuk', 'muur', 'duif', 'pijn', 'koor'].filter((w) => w !== 'koor'), zin: ['ik zie een boot.', 'de kat zit in de doos.', 'de muis eet kaas.', 'ik pak een boek.', 'de zon is geel.', 'ik zit op de bank.', 'mijn neus is nat.', 'wij zijn in de tuin.', 'de juf leest een boek.', 'opa bakt een ei.', 'ik loop in het bos.', 'de geit zit in het hok.'].filter((s) => !/bank|leest|bakt/.test(s)) };
function klankdictee({ level, v }, rng) {
  let h = ''; const num = (i) => `<span class="nl-chip" data-dk-box style="width:34px;height:34px;padding:0;font-size:18px">${i + 1}</span>`, dots = `<div data-dk-box data-lc-open="1" style="width:92px;height:30px;border:2px dashed ${T.grid};border-radius:8px;box-sizing:border-box"></div>`;
  const uses = [];
  const say = (ws) => X.readAloud('Zeg het woord, hak het samen, laat het schrijven', ws.map((w, i) => `${i + 1}. ${w} (${L.parts(w).join(' - ')})`).join('\n'));
  if (level === 1) {
    const ws = X.deal(DICT.kort, 6, v, 'd1'); uses.push(...ws); say(ws);
    h += X.sec('Luister, hak het woord in klanken en schrijf in elk hokje één klank.', () => X.grid(ws.map((w, i) => X.card(X.row(num(i) + X.col(dots + X.sounds(L.parts(w), [], { even: true, w: 60, h: 54, calc: 'dictee:' + w }), 8), 16), H2, 116, 'padding:0 14px;')), 2, 10));
    h += X.sec('Lees je woorden terug. Kies er één en teken het.', () => X.draw('', 120), { grow: true });
  } else if (level === 2) {
    const ws = X.deal(DICT.twee, 8, v, 'd2'); say(ws);
    h += X.sec('Luister en hak het woord. Zet voor elke klank een stip. Schrijf het woord.', () => X.grid(ws.map((w, i) => { if (!i) X.pushKey('1a', ws.map((q, j) => `${j + 1} ${q}`).join(', ')); return X.card(X.row(num(i) + X.col(dots + X.lines(1, { w: 234, h: 54, write: w }), 5), 14), H2, 106, 'padding:0 12px;'); }), 2, 8));
    h += X.sec('Kijk na met de juf of meester. Hoeveel woorden zijn goed?', () => X.cream(X.row(ws.map((w, i) => X.col(X.small(String(i + 1)) + again1(), 2, 'align-items:center')).join(''), 28), W, 62, 'justify-content:center;'));
  } else {
    const all = DICT.kort.concat(DICT.twee), ws = X.deal([...new Set(all)], 10, v, 'd3'), z = X.deal(DICT.zin, 2, v, 'dz'); say(ws); X.readAloud('Zeg de zin twee keer, dan in stukjes', z.map((s, i) => `${'AB'[i]}. ${s}`).join('\n'));
    h += X.sec('Luister en schrijf de woorden.', () => { X.pushKey('1a', ws.map((q, j) => `${j + 1} ${q}`).join(', ')); return X.grid(ws.map((w, i) => X.row(num(i) + X.lines(1, { w: H2 - 48, h: 54, write: w }), 10)), 2, 8); });
    h += X.sec('Luister en schrijf de twee zinnen. Denk aan de ruimte tussen de woorden.', () => { X.pushKey('2a', z.map((q, j) => `${'AB'[j]} ${q}`).join(' ')); return z.map((s, i) => X.row(`<span class="nl-chip" data-dk-box style="width:34px;height:34px;padding:0;font-size:18px">${'AB'[i]}</span>` + X.lines(1, { w: W - 48, h: 58, write: s }), 10)).join(''); });
    h += X.sec('Kijk na. Zet een streepje onder een fout en schrijf het woord goed.', () => LINE(1, 52));
  }
  X.note('De meeste woorden zijn klankzuiver: je schrijft wat je hoort. Zeg het woord, laat het herhalen en hakken, en geef dan tijd. Fouten zijn informatie: welke klank ging mis? Woorden met ei of ij en ou of au zegt u met het kaartje erbij: je hoort geen verschil.');
  return h;
}
const again1 = () => `<span data-dk-box data-lc-open="1" style="display:block;width:28px;height:28px;border:2.5px solid ${T.teal};border-radius:50%;box-sizing:border-box;background:#FFFFFF"></span>`;

/* ------------------------------------------------------------------ G1-164 melk, arm, wolk */
function melk({ level, v }, rng) {
  const O = SP.melk, all = flat(O), pics = all.filter((x) => !x.c); let h = '';
  const strike = (n) => { const l = X.deal(pics, n, v, 'st' + level); named(l); X.readAloud('Zeg het woord zoals je het hoort', X.rows(l.map((x) => { const p = x.parts, k = p.length - 1; return `${p.slice(0, k).join('')}-u${p[k]}`; }), ' · ')); return X.sec('Luister. Streep de klank weg die je hoort, maar niet schrijft.', () => X.grid(l.map((x, i) => { const p = x.parts, k = p.length - 1, cells = [...p.slice(0, k), 'u', p[k]].map((s, j) => ({ text: s, right: j === k })); return X.card(X.row(X.num(i) + pc(x.w, 56) + X.multi(cells, { h: 40, minW: 34, pad: 3, fs: 21, gap: 5, wrap: false, justify: 'flex-start', read: false, keyText: `u weg: ${x.w}`, calc: 'streep:' + x.w }), 10), H2, 70, 'padding:0 10px;'); }), 2)); };
  if (level === 1) { h += strike(6); h += finish(X.deal(pics, 4, v + 2, 'f1'), (q, i) => i < 2 && true, 'Maak het woord af. Schrijf in elk hokje één klank.'); h += readRow(rng, X.deal(all, 6, v, 'r1').map((x) => x.w), 'Lees de woorden.'); h += X.sec('Schrijf het woord over.', () => X.word1(X.nth(['melk', 'arm', 'wolk', 'worm', 'berg'], v), { h: 56 })); } else if (level === 2) { h += strike(4); h += writeWords(X.deal(pics, 8, v + 1, 'w2'), 'Schrijf het woord bij het plaatje.'); h += readRow(rng, X.deal(all.filter((x) => x.c), 6, v, 'r2').map((x) => x.w), 'Lees de woorden.'); } else {
    const cs = all.filter((x) => x.c); h += writeWords(X.deal(pics, 6, v + 3, 'w3'), 'Schrijf het woord bij het plaatje.'); const z3 = zinnen(cs, 4, v, 's3'); h += sentences(z3, 'Welk woord past? Schrijf het in de zin.', { h: 48 }); h += dictee(X.deal(cs.filter((x) => !z3.some((y) => y.w === x.w)), 2, v, 'd3').map((x) => x.w)); }
  X.note('Tussen l of r en k, m, f, p of g hoor je in “melk” en “arm” vaak een extra u-klank. Die schrijf je nooit. In sommige streken hoor je hem niet: dat is ook goed.'); return h;
}
/* ------------------------------------------------------------------ G1-165 sch */
function sch({ level, v }, rng) {
  const O = SP.sch, one = flat(O, ['sch']), all = flat(O).filter((x) => true); let h = '';
  const spot = (n) => X.sec('Zoek sch. Zet er een rondje om en lees het woord.', () => { const ws = X.deal(one, 5, v, 'sp').map((x) => x.w).concat(X.deal(['stoel', 'slak', 'snoep', 'stap', 'schaats', 'smal', 'speen', 'slee'].filter((w) => w !== 'schaats'), 3, v, 'sn')); const l = X.unpat(rng, ws, (w) => /^sch/.test(w)); return X.multi(l.map((w) => ({ text: w, right: /^sch/.test(w) })), { h: 42, minW: 154, fs: 20, gap: 8, calc: 'sch', style: `width:${W}px` }); });
  if (level === 1) { h += spot(); h += finish(X.deal(one.filter((x) => !x.c), 6, v, 'f1'), (q) => q === 'sch', 'Zeg het woord. Maak het af.'); h += readPick(rng, X.deal(one.filter((x) => !x.c), 4, v + 1, 'p1', 2), one, v, 'Lees de woorden. Omcirkel het goede woord.'); } else if (level === 2) { h += readPick(rng, X.deal(one, 8, v, 'p2'), one, v, 'Lees de woorden. Welk woord past?', { h: 80 }); h += writeWords(X.deal(one.filter((x) => !x.c), 4, v, 'w2', 2), 'Schrijf het woord bij het plaatje.'); } else {
    h += X.sec('Hoor je sch of schr? Omcirkel.', () => { const l = X.unpat(rng, X.deal(flat(O, ['schr']), 3, v, 'a').concat(X.deal(one.filter((x) => x.c), 3, v, 'b')), (x) => x.g === 'schr'); say(l); return X.grid(l.map((x) => X.card(X.row(ask(x, 54, 196) + X.pick(['sch', 'schr'], x.g === 'sch' ? 0 : 1, { fs: 19, h: 36, minW: 50, pad: 4, gap: 5, read: false, keyText: x.w, calc: 'groep:' + x.w }), 8, 'width:100%;justify-content:space-between'), H2, 58, 'padding:0 10px;')), 2); });
    h += writeWords(X.deal(one.filter((x) => !x.c), 4, v, 'w3', 2), 'Schrijf het woord bij het plaatje.'); h += sentences(zinnen(all, 3, v, 's3'), 'Welk woord past? Schrijf het in de zin.'); }
  X.note('“sch” is één groepje van drie letters. Bij schr hoor je de ch bijna niet: schrijven klinkt vaak als srijven. Dat groepje onthoudt het kind.'); return h;
}
/* ------------------------------------------------------------------ G1-166 ng and nk */
function ngnk({ level, v }, rng) {
  const O = SP.ngnk, all = flat(O), pics = all.filter((x) => !x.c), G = ['ng', 'nk']; let h = '';
  const plak = (n, pool, salt) => { const l = X.unpat(rng, G.flatMap((g) => X.deal(pool.filter((x) => x.g === g), n / 2, v, salt + g)), (x) => x.g === 'ng'); return l; };
  const head = () => X.row([['ring', 'ng'], ['bank', 'nk']].map(([w, g]) => X.cream(X.row(pc(w, 54) + X.t(w, 24, { html: w.replace(g, `<span style="color:${T.coral}">${g}</span>`) }), 18), H2, 68, 'justify-content:center;')).join(''), 10);
  if (level === 1) { h += head(); h += chooseGroup(rng, plak(6, pics.filter((x) => !['ring', 'bank'].includes(x.w)).concat(all.filter((x) => ['wang', 'pink', 'drank', 'lang', 'inkt', 'zing'].includes(x.w))), 'g1'), G, 'Hoor je ng of nk? Omcirkel.'); h += readRow(rng, plak(6, all, 'r1').map((x) => x.w), 'Lees de woorden.'); h += X.sec('Schrijf de woorden over.', () => ['ring', 'bank'].map((w) => X.word1(w, { h: 58 })).join('')); } else if (level === 2) { h += finish(plak(8, all, 'f2'), (q) => !G.includes(q), 'Maak het woord af met ng of nk.'); h += readPick(rng, plak(4, all.filter((x) => x.c), 'p2'), all, v, 'Lees de zin. Welk woord past?', { h: 84 }); h += X.sec('Schrijf een zin met een woord met ng of nk.', () => LINE(2, 56)); } else { const w3 = plak(8, all, 'w3'), vrij = (l) => all.filter((x) => !l.some((y) => y.w === x.w)), s3 = zinnen(vrij(w3), 3, v, 's3b'); h += writeWords(w3, 'Luister en schrijf het hele woord.'); h += sentences(s3, 'Welk woord past? Schrijf het in de zin.'); const cues = w3.concat(s3).map((x) => x.c || '').join(' '); h += dictee(plak(2, vrij(w3.concat(s3)).filter((x) => !new RegExp(`\\b${x.w}\\b`).test(cues)), 'd3').map((x) => x.w)); }
  X.note('ng is één klank: je hoort geen n en geen g apart. Bij nk hoor je na die klank nog een k. Leg een hand op je keel: ng kun je zingen, nk stopt.'); return h;
}
/* ------------------------------------------------------------------ G1-167, 168, 169 a group of letters as one piece */
function groep(kind, { level, v }, rng) {
  const O = SP[kind], G = Object.keys(O), all = flat(O, G); let h = '';
  const KEY = { aai: 'haai', ooi: 'hooi', oei: 'boei', eer: 'beer', oor: 'oor', eur: 'deur', eeuw: 'leeuw', ieuw: 'nieuw', uw: 'duw' };
  const head = () => X.row(G.map((g) => { const w = KEY[g]; return X.cream(X.row((P[w] ? pc(w, 50) : '') + X.t(w, 26, { html: w.replace(g, `<span style="color:${T.coral}">${g}</span>`) }), 14), (W - 20) / 3, 64, 'justify-content:center;'); }).join(''), 10);
  if (level === 1) { h += head(); h += chooseGroup(rng, choose(rng, O, 6, v, 'g1', G), G, 'Welk groepje hoor je? Omcirkel.', { two: true }); h += finish(choose(rng, O, 4, v + 2, 'f1', G), (q) => !G.includes(q), 'Maak het woord af met het goede groepje.'); h += readRow(rng, choose(rng, O, 6, v + 1, 'r1', G).map((x) => x.w), 'Lees de woorden.'); } else if (level === 2) { h += head(); h += readPick(rng, choose(rng, O, 6, v, 'p2', G), all, v, 'Lees de woorden. Welk woord past?'); h += finish(choose(rng, O, 6, v + 1, 'w2', G), () => false, 'Schrijf het hele woord. Het groepje past in één hokje.'); } else {
    const wr = choose(rng, O, 6, v, 'w3', G); h += writeWords(wr, 'Luister en schrijf het hele woord.', { h: kind === 'eer' ? 66 : 72 });
    if (kind === 'eer') { const M = [['beer', 'been'], ['oor', 'ook'], ['deur', 'deuk'], ['peer', 'peen'], ['veer', 'veel']], pl = X.deal(M.filter((m) => P[m[0]]), 4, v, 'm3', 1), pos = X.positions(rng, 4, 2); X.names(pl.map((m) => m[0])); h += X.sec('De r verandert de klank. Omcirkel het woord bij het plaatje.', () => X.grid(pl.map((m, i) => X.card(X.row(pc(m[0], 52) + wpick(rng, m[0], [m[1]], pos[i], { fs: 21, h: 38, minW: 82, calc: 'prent:' + m[0] }), 14), H2, 60, 'padding:0 12px;')), 2)); }
    const cs = flat(O, G).filter((x) => x.c && !wr.some((y) => y.w === x.w)), z3 = zinnen(cs, 3, v, 's3'); h += sentences(z3, 'Welk woord past? Schrijf het in de zin.', { h: kind === 'aai' ? 54 : 48 });
    if (kind === 'eeuw') h += readRow(rng, choose(rng, O, 6, v + 2, 'r3', G).map((x) => x.w), 'Lees de woorden, eerst rustig en dan vlot.') + X.sec('Schrijf zelf een zin met een van de woorden.', () => LINE(1, 56));
    if (kind === 'aai') h += dictee(X.deal(cs.filter((x) => !z3.some((y) => y.w === x.w)), 2, v, 'd3').map((x) => x.w)); }
  X.note({ aai: 'Aan het eind hoor je een j, maar je schrijft een i: aai, ooi, oei. Het kind onthoudt het groepje als één stuk.', eer: 'Voor een r klinken ee, oo en eu anders: beer is geen been. Je schrijft wel gewoon ee, oo en eu.', eeuw: 'eeuw, ieuw en uw schrijf je anders dan je zou denken: je hoort een w of u aan het eind. Het kind onthoudt het groepje als één stuk.' }[kind]); return h;
}
/* ------------------------------------------------------------------ G1-170 two lettergrepen */
const TEKST = [
  { p: 'hamer', z: ['Bas zit in de kamer.', 'Moeder pakt een koffer.', 'In de koffer ligt een hamer.', 'De hamer is van opa.', 'Bas wil een hut van takken maken.'], q: [['Wat ligt er in de koffer?', 'een hamer', 'een appel', 'een kikker'], ['Waar zit Bas?', 'in de kamer', 'in het water', 'bij de bakker']] },
  { p: 'kikker', z: ['De kikker zit op een blad.', 'De ridder is bang voor hem.', 'Hij klimt op een ladder.', 'Dan roept de bakker: ik heb soep!', 'De kikker lacht en duikt in het water.'], q: [['Wie is er bang?', 'de ridder', 'de kikker', 'de ladder'], ['Waar duikt de kikker in?', 'in het water', 'in een emmer', 'in de kamer']] },
  { p: 'sleutel', z: ['Er ligt een sleutel onder de tafel.', 'Is hij van moeder?', 'Nee, hij past op de koffer.', 'In de koffer ligt een trommel.', 'De trommel is voor Bas.'], q: [['Waar ligt de sleutel?', 'onder de tafel', 'in de koffer', 'in de trommel'], ['Wat ligt er in de koffer?', 'een trommel', 'een sleutel', 'een tafel']] },
  { p: 'vogel', z: ['Een vogel bouwt een nest bij de molen.', 'Hij pakt takken en veren.', 'Dan komt er een kever.', 'Hij heeft een helm op.', 'De kever wil ook in het nest wonen.'], q: [['Waar is het nest?', 'bij de molen', 'in de kamer', 'op een ladder'], ['Wie wil er ook in het nest wonen?', 'een kever', 'een varken', 'een dokter']] },
  { p: 'varken', z: ['Het varken heeft een wortel.', 'De vlinder wil hem ook.', 'Het varken breekt de wortel in twee stukken.', 'De vlinder krijgt een stuk.', 'Zij eten samen in het gras.'], q: [['Wat heeft het varken?', 'een wortel', 'een appel', 'een lepel'], ['Wie krijgt een stuk?', 'de vlinder', 'de vogel', 'de bakker']] },
];
function lettergrepen({ level, v }, rng) {
  const O = SP.twee, D = flat(O, ['dubbel']), La = flat(O, ['lang']), V = flat(O, ['zin']); let h = ''; const pic = (l) => l.filter((x) => !x.c);
  const bogen = (l, title, hh = 66) => X.sec(title, () => X.grid(l.map((x, i) => X.card(X.row(X.num(i) + X.open(x.s, X.t(x.w, x.w.length > 6 ? 22 : 24, { style: `letter-spacing:${x.w.length > 6 ? 1 : 2}px;padding-bottom:14px` }), 'boog:' + x.w) + (x.c ? '<span data-dk-box style="display:block;width:46px"></span>' : pc(x.w, 46)), 8, 'width:100%;justify-content:space-between'), (W - 20) / 3, hh, 'padding:0 8px;')), 3));
  if (level === 1) { h += bogen(X.deal(pic(D), 6, v, 'b1'), 'Zet een boogje onder elke lettergreep. Lees het woord.'); h += readPick(rng, X.deal(pic(D), 6, v + 1, 'p1'), pic(D), v, 'Lees de woorden. Omcirkel het goede woord.', { h: 78 }); h += X.sec('In welk stukje hoor je de zachte e, zoals in “de”? Kleur dat stukje.', () => { const l = X.deal(D.filter((x) => /^.+-..?.$/.test(x.s)), 4, v, 'z1'); return X.row(l.map((x) => { const [a, b] = x.s.split('-'); return X.card(X.multi([{ text: a, right: false }, { text: b, right: true }], { h: 40, minW: 62, fs: 21, gap: 4, wrap: false, keyText: b, calc: 'zachte:' + x.w }), 161, 58, 'justify-content:center;'); }).join(''), 10); }); h += X.sec('Kies een woord. Schrijf het over.', () => LINE(1, 54)); } else if (level === 2) {
    const l = X.unpat(rng, X.deal(D, 5, v, 'b2').concat(X.deal(La, 4, v, 'b2l')), (x) => x.g === 'lang'); h += bogen(l, 'Zet een boogje onder elke lettergreep. Lees het woord.');
    h += readPick(rng, X.unpat(rng, X.deal(pic(La), 4, v + 1, 'p2').concat(X.deal(pic(D), 2, v + 1, 'p2d')), (x) => x.g === 'lang'), pic(La).concat(pic(D)), v, 'Lees de woorden. Omcirkel het goede woord.', { h: 78 });
    h += X.sec('Maak van twee stukjes een woord. Schrijf het op.', () => { const j = X.deal(pic(La).concat(pic(D)), 4, v + 2, 'j2'); named(j); return X.grid(j.map((x) => { X.pushKey(`3${'abcd'[j.indexOf(x)]}`, x.w); return X.card(X.row(pc(x.w, 50) + X.t(X.rot(x.s.split('-'), 1).join('  ·  '), 19) + X.lines(1, { w: 142, h: 50, write: x.w }), 8, 'width:100%;justify-content:space-between'), H2, 66, 'padding:0 8px;'); }), 2); }); } else {
    h += bogen(X.unpat(rng, X.deal(V, 2, v, 'b3').concat(X.deal(La, 1, v, 'b3l')), (x) => x.g === 'zin'), 'Zet een boogje onder elke lettergreep. Lees het woord.', 60);
    const t = X.nth(TEKST, v); h += X.sec('Lees de tekst.', () => A.textCard(t.z, { p: t.p, sz: 96, fs: 19 })); h += X.sec('Wat is het antwoord? Omcirkel.', () => A.quiz(rng, t.q, { h: 71, oh: 31 }));
    h += sentences(zinnen(V, 3, v + 1, 's3'), 'Welk woord past? Schrijf het in de zin.', { h: 47 }); }
  X.note('Splits zoals je het woord zegt: bak-ker, wa-ter. De e in het stukje zonder klemtoon klinkt als de e van “de”: bakker, winter, tafel. Bij wa-ter hoor je een lange a en schrijf je er één; de regel daarvoor komt in groep 4.'); return h;
}

/* ------------------------------------------------------------------ G1-171 to G1-175: letters that are read, not heard */
const { TEKST: LT5 } = require('../../data/literacy/nl-lit-1-leestekst.js');
/** the pieces of a word in cells: circle or colour the asked one */
function stukje(rng, it, title, cells, o = {}) {
  return X.sec(title, () => X.grid(it.map((x) => { const c = cells(x); return X.card(X.multi(c.map(([s, r]) => ({ text: s, right: r })), { h: 40, minW: c.length > 5 ? 30 : o.minW || 34, pad: c.length > 5 ? 2 : 3, fs: 21, gap: c.length > 5 ? 3 : 4, wrap: false, justify: 'center', keyText: `${c.find((q) => q[1])[0]} (${x.w})`, calc: 'stukje:' + x.w, style: 'width:100%' }), (W - 20) / 3, 56, 'justify-content:center;'); }), 3));
}
/** read the word, circle its picture among three */
function plaat(rng, it, others, v, title) {
  X.names([...new Set(it.map((x) => x.w))]); const pos = X.positions(rng, it.length, 3), all = [...new Set(it.map((x) => x.w).concat(others))];
  return X.sec(title, () => X.grid(it.map((x, i) => { const q = X.place(rng, x.w, X.deal(all.filter((w) => w !== x.w && !L.same(w, x.w) && !(x.w === 'blauw' && w === 'pauw')), 2, v + i, 'pl' + x.w, 1), pos[i]); X.names(q.opts); return X.card(X.row(X.t(x.w, 22) + X.pick(q.opts.map((w) => ({ html: pc(w, 46), text: w })), q.right, { h: 56, minW: 58, pad: 2, gap: 6, cls: 'nl-pos', calc: 'plaat:' + x.w }), 8, 'width:100%;justify-content:space-between'), H2, 72, 'padding:0 10px;'); }), 2));
}
/** words to copy, printed in writing letters on a line */
const over = (ws, title, h = 56) => X.sec(title, () => X.grid(ws.map((w) => X.word1(w, { w: H2, h })), 2, 5));
/** the word is printed: the child writes the group that is left out */
const nazet = (it, g, title) => X.sec(title, () => X.grid(it.map((x) => X.card(X.row(X.t(x.w, 22) + arrow + X.sounds(x.parts, x.parts.map((q, i) => (g(q) ? -1 : i)).filter((i) => i >= 0), { h: 44, w: 32, fs: 21 }), 10, 'width:100%;justify-content:space-between'), H2, 60, 'padding:0 14px;')), 2));
/** six words in a frame: write each under the letter you see at its end */
function sorteer(rng, two, title) {
  const l = X.unpat(rng, two.flatMap(([c, ws]) => ws.map((w) => [w, c])), (x) => x[1] === two[0][0]);
  return X.sec(title, () => { two.forEach(([c], i) => X.pushKey(`${X.page().sec}${'ab'[i]}`, `${c}: ${l.filter((x) => x[1] === c).map((x) => x[0]).join(', ')}`));
    return X.cream(l.map(([w]) => X.t(w, 22)).join(''), W, 46, 'justify-content:space-around;') + X.row(two.map(([c, ws]) => `<div data-nl-sort="${c}:${ws.join(',')}">` + X.col(`<span class="nl-t" data-dk-box data-nl-letter="${c}" style="font-size:26px;line-height:32px;color:${T.teal};text-align:center">${c}</span>` + ws.map((w) => X.lines(1, { w: H2, h: 52, write: w })).join(''), 3) + '</div>').join(''), 10); });
}
const lees3 = (rng, t, o = {}) => X.sec('Lees de tekst.', () => A.textCard(t.z, { p: t.p, sz: 92, fs: 19, lh: 27 })) + X.sec('Wat is het antwoord? Omcirkel.', () => A.quiz(rng, t.q, { h: o.h || 66, oh: 30, gap: 5 }));
const past3 = 'Welk woord past? Schrijf het in de zin.';
function chw({ level, v }, rng) {
  const all = flat(SP.ch), pics = all.filter((x) => !x.c), cs = all.filter((x) => x.c); let h = '';
  if (level === 1) { h += stukje(rng, X.deal(all, 9, v, 'm1', 4), 'Lees het woord. Omcirkel ch.', (x) => x.parts.map((q) => [q, q === 'ch'])); h += readPick(rng, X.unpat(rng, X.deal(pics, 2, v, 'p1', 1).concat(X.deal(cs, 4, v, 'c1')), (x) => !x.c), all, v, 'Lees de woorden. Omcirkel het woord dat past.', { h: 84 }); h += over(X.deal(all.map((x) => x.w), 2, v, 'o1'), 'Schrijf de woorden over.', 60); } else if (level === 2) {
    const r = X.deal(cs, 6, v, 'r2'); h += readPick(rng, r, all, v, 'Lees de zin. Welk woord past?', { h: 82 }); h += finish(X.deal(cs.filter((x) => !r.some((y) => y.w === x.w)), 6, v, 'f2'), (q) => q !== 'ch', 'Vul ch in. Lees het woord en de zin.', { h: 74 }); h += over(X.deal(all.filter((x) => !x.c).concat(cs).map((x) => x.w), 4, v, 'o2'), 'Schrijf de woorden over.', 51); } else {
    const t = X.nth(LT5.ch, v), z = zinnen(cs.filter((x) => !new RegExp('(^|[^a-z])' + x.w + '([^a-z]|$)').test(t.z.join(' '))), 3, v, 's3'), on = (t.z.join(' ') + ' ' + t.q.flat().join(' ') + ' ' + z.map((x) => x.w + ' ' + x.c).join(' ')).toLowerCase(), d = X.deal(cs.filter((x) => !new RegExp('(^|[^a-z])' + x.w + '([^a-z]|$)').test(on)), 3, v, 'd3').map((x) => x.w);
    h += lees3(rng, t, { h: 61 }); h += sentences(z, past3, { h: 44 }); h += X.sec('Lees en vouw om. Luister en schrijf de drie woorden.', () => { X.readAloud('Dictee (schrijf de woorden eerst op het bord, lees ze samen en veeg ze uit)', d.map((w, i) => `${i + 1}. ${w}`).join('   ')); X.pushKey(`${X.page().sec}a`, d.map((q, j) => `${j + 1} ${q}`).join(', ')); return X.row(d.map((w) => X.lines(1, { w: (W - 20) / 3, h: 54, write: w })).join(''), 10); }); }
  X.note('ch is één klank met twee letters. Je hoort hetzelfde als bij g: het kind onthoudt hoe het woord eruitziet. Laat daarom nooit op gehoor kiezen tussen g en ch.'); return h;
}
/** a d that sounds like t (kind = d) or a b that sounds like p (kind = b) */
function eindletter(kind, { level, v }, rng) {
  const isD = kind === 'd', O = isD ? SP.eindd : SP.eindb, c = isD ? 'd' : 'b', k = isD ? 't' : 'p', a = flat(O, [c]), b = flat(O, [k]), D0 = flat(SP.eindd, ['d']), last = (x) => x.parts.map((q, i) => [q, i === x.parts.length - 1]); let h = '';
  if (level === 1) {
    if (isD) h += plaat(rng, X.deal(a.filter((x) => !x.c), 6, v, 'p1'), [], v, 'Lees het woord. Omcirkel het plaatje.'); else h += readPick(rng, X.unpat(rng, X.deal(a.filter((x) => !x.c), 2, v, 'p1', 1).concat(X.deal(a.filter((x) => x.c), 4, v, 'c1', 1)), (x) => !x.c), a, v, 'Lees de woorden. Omcirkel het woord dat past.', { h: 84 });
    h += stukje(rng, X.deal(a, 6, v, 'm1', isD ? 6 : 1), 'Lees het woord. Kleur de laatste letter.', (x) => last(x).flatMap((q) => (q[0] === 'sch' && !q[1] ? [['s', false], ['ch', false]] : [q]))); h += over(X.deal(a.map((x) => x.w), isD ? 4 : 4, v, 'o1', isD ? 4 : 1), 'Schrijf de woorden over.', 58);
  } else if (level === 2) {
    h += readPick(rng, isD ? X.deal(a.filter((x) => x.c), 6, v, 'r2', 1) : X.unpat(rng, X.deal(a.filter((x) => x.c), 4, v, 'r2', 1).concat(X.deal(D0.filter((x) => x.c), 2, v, 'r2d')), (x) => x.parts[x.parts.length - 1] === 'b'), a, v, 'Lees de zin. Welk woord past?', { h: 84 });
    h += sorteer(rng, [[c, X.deal(a.filter((x) => !isD || !x.c), 3, v, 's2', isD ? 3 : 2).map((x) => x.w)], [k, X.deal(b, 3, v, 's2t', 2).map((x) => x.w)]], `Lees. Zie je achteraan ${c} of ${k}? Schrijf het woord erbij.`);
    h += X.sec('Kies een woord. Schrijf er een zin mee.', () => LINE(1, 58));
  } else {
    const t = X.nth(LT5[isD ? 'd' : 'b'], v), pool = isD ? a : a.concat(b); h += lees3(rng, t); h += sentences(zinnen(pool, isD ? 3 : 4, v, 's3'), past3, { h: 46 });
  }
  X.note(isD ? 'Aan het eind van hond hoor je een t en zie je een d. Het kind leest en kijkt; de regel (honden, dus hond) komt in groep 4. Ook wordt, houdt en vindt lees je met een t.' : 'Aan het eind van krab hoor je een p en zie je een b. Er zijn weinig van deze woorden: het kind onthoudt ze. De regel (webben, dus web) komt in groep 4.'); return h;
}
function auwouw({ level, v }, rng) {
  const O = SP.auwouw, all = flat(O), cs = all.filter((x) => x.c), g = (q) => q === 'auw' || q === 'ouw'; let h = '';
  if (level === 1) { h += plaat(rng, X.unpat(rng, all.filter((x) => !x.c), (x) => x.g === 'auw'), ['leeuw', 'beer', 'deur', 'kaas', 'taart', 'boom'], v, 'Lees het woord. Omcirkel het plaatje.'); h += stukje(rng, X.unpat(rng, X.deal(flat(O, ['auw']), 5, v, 'ma').concat(X.deal(flat(O, ['ouw']), 4, v, 'mo')), (x) => x.g === 'auw'), 'Lees het woord. Omcirkel auw of ouw.', (x) => x.parts.map((q) => [q, g(q)])); h += readPick(rng, X.deal(cs, 2, v, 'r1'), all, v, 'Lees de zin. Welk woord past?', { h: 84 }); h += over(X.deal(all.map((x) => x.w), 2, v, 'o1'), 'Schrijf de woorden over.', 60); } else if (level === 2) {
    const r = X.deal(cs, 6, v, 'r2'); h += readPick(rng, r, all, v, 'Lees de zin. Welk woord past?', { h: 84 }); h += nazet(X.unpat(rng, X.deal(flat(O, ['auw']), 3, v, 'na').concat(X.deal(flat(O, ['ouw']), 3, v, 'no')), (x) => x.g === 'auw'), g, 'Kijk goed naar het woord. Schrijf de letters die ontbreken.'); h += X.sec('Kies een woord met auw en een woord met ouw. Schrijf twee zinnen.', () => LINE(2, 56)); } else {
    const t = X.nth(LT5.auw, v), los = cs.filter((x) => !new RegExp('(^|[^a-z])' + x.w + '([^a-z]|$)', 'i').test(t.z.join(' '))); h += lees3(rng, t); h += sentences(zinnen(los, 3, v, 's3'), past3, { h: 46 }); }
  X.note('auw en ouw klinken precies hetzelfde, en de w hoor je niet. Het kind onthoudt hoe het woord eruitziet. Laat nooit op gehoor kiezen tussen auw en ouw.'); return h;
}
const VAST = { be: 0, ge: 0, ver: 0, je: 1, ig: 1, lijk: 1 };
function stukken({ level, v }, rng) {
  const O = SP.stuk, all = flat(O), cs = all.filter((x) => x.c), voor = flat(O, ['be', 'ge', 'ver', 'je']), achter = flat(O, ['ig', 'lijk']); let h = '';
  const plak = (n, pool, salt) => { const l = X.deal(pool, n, v, salt); return X.sec('Plak de twee stukken aan elkaar. Schrijf het woord en lees het.', () => X.grid(l.map((x) => { const p = x.g === 'ig' ? [x.w.slice(0, -2), 'ig'] : x.s.split('-'); X.pushKey(`${X.page().sec}${'abcdefgh'[l.indexOf(x)]}`, x.w); return X.card(X.row(X.t(`${p[0]} + ${p[1]}`, 21) + X.lines(1, { w: 176, h: 52, write: x.w }), 8, 'width:100%;justify-content:space-between'), H2, 64, 'padding:0 12px;'); }), 2)); };
  if (level === 1) { h += X.sec('Deze stukjes lees je vaak. Lees ze samen.', () => X.cream(['be', 'ge', 'ver', 'je'].map((s) => X.t(s, 25)).join(''), W, 48, 'justify-content:space-around;')); h += stukje(rng, X.deal(voor, 9, v, 'm1', 5), 'Lees het woord. Omcirkel het stukje dat je vaak leest.', (x) => x.s.split('-').map((s, i) => [s, i === VAST[x.g]]), { minW: 58 }); h += plaat(rng, X.deal(voor.filter((x) => !x.c), 4, v, 'p1'), [], v, 'Lees het woord. Omcirkel het plaatje.'); h += over(X.deal(voor.map((x) => x.w), 2, v, 'o1'), 'Schrijf de woorden over.', 60); } else if (level === 2) {
   h += plak(8, voor, 'k2'); h += readPick(rng, X.deal(voor.filter((x) => x.c), 6, v, 'r2'), all, v, 'Lees de zin. Welk woord past?', { h: 84 }); h += X.sec('Kies een woord. Schrijf er een zin mee.', () => LINE(1, 58)); } else {
    h += stukje(rng, X.unpat(rng, achter, (x) => x.g === 'ig'), 'Lees het woord. Omcirkel ig of lijk.', (x) => (x.g === 'ig' ? [[x.w.slice(0, -2), false], ['ig', true]] : x.s.split('-').map((s, i) => [s, i === 1])), { minW: 60 }); h += readPick(rng, achter.length ? X.deal(achter, 4, v, 'r3', 1).concat(X.deal(voor.filter((x) => x.c), 2, v, 'r3v')) : [], all, v, 'Lees de zin. Welk woord past?', { h: 84 }); h += sentences(zinnen(cs, 3, v, 's3'), past3, { h: 47 }); }
  X.note('Het gaat om vlot lezen, niet om spellen. In be-, ge-, -je en meestal ook in ver- hoor je de zachte e van “de”; -ig lees je als “ug” en -lijk als “luk”. Lees het vaste stukje steeds in één keer.'); return h;
}

/* ================================================================ the types */
const MODES = {
  dictee: { fn: klankdictee, stage: 9, sign: false, short: 'klankdictee', aim: 'Het kind hakt een woord in klanken en schrijft voor elke klank de letter.', hint: ['Zeg het woord gewoon, niet al gehakt: hakken is het werk van het kind.', 'Laat het kind eerst stippen zetten en dan pas schrijven.', 'Laat na het nakijken één woord kiezen dat het kind nog eens oefent.'] },
  ch: { fn: chw, stage: 12, klein: true, short: 'woorden met ch', aim: 'Het kind leest woorden met ch en weet: ch is één klank met twee letters.', hint: ['Schrijf ch op één kaartje, niet op twee.', 'Lees eerst de zin met een pauze op de lijn, kies dan het woord.', 'Laat het kind in de tekst alle woorden met ch aanwijzen.'] },
  eindd: { fn: (o, r) => eindletter('d', o, r), stage: 12, klein: true, short: 'je hoort t, je ziet d', aim: 'Het kind leest woorden als hond en paard: het ziet een d en leest een t.', hint: ['Lees het woord samen en wijs daarna de laatste letter aan.', 'Laat het kind het woord eerst lezen, dan naar de laatste letter kijken en dan schrijven.', 'Laat het kind in de tekst alle woorden zoeken met een d achteraan.'] },
  eindb: { fn: (o, r) => eindletter('b', o, r), stage: 12, klein: true, short: 'je hoort p, je ziet b', aim: 'Het kind leest woorden als krab en web: het ziet een b en leest een p.', hint: ['Hang de woorden op: het zijn er maar een paar.', 'Laat het kind het woord eerst lezen, dan naar de laatste letter kijken en dan schrijven.', 'Laat het kind in de tekst alle woorden met een b achteraan zoeken.'] },
  auwouw: { fn: auwouw, stage: 14, short: 'woorden met auw en ouw', aim: 'Het kind leest auw en ouw als één klank en weet dat je de w niet hoort.', hint: ['Hang twee lijstjes op: een voor auw en een voor ouw.', 'Laat het kind met een vinger onder auw of ouw lezen.', 'Laat het kind de woorden uit de tekst in de twee lijstjes zetten.'] },
  stukken: { fn: stukken, stage: 17, short: 'stukjes die je vaak leest', aim: 'Het kind herkent vaste stukjes als be-, ge-, ver-, -je, -ig en -lijk en leest het woord vlot.', hint: ['Dek het vaste stukje af, lees de rest en lees dan het hele woord.', 'Zeg het woord eerst, dan de zin.', 'Zoek dezelfde stukjes in het leesboek van deze week.'] },
  melk: { fn: melk, stage: 11, klein: true, sign: true, short: 'melk, arm en wolk', aim: 'Het kind hoort in melk en arm een extra klank en weet dat je die niet schrijft.', hint: ['Zeg het woord twee keer: eerst zoals je het hoort, dan zoals je het schrijft.', 'Laat het kind het woord kort zeggen, met de twee laatste letters tegen elkaar.', 'Laat het kind de woorden daarna hardop teruglezen.'] },
  sch: { fn: sch, stage: 12, klein: true, sign: false, short: 'woorden met sch', aim: 'Het kind leest en schrijft woorden die met sch of schr beginnen.', hint: ['Schrijf sch op één kaartje, niet op drie.', 'Lees eerst sch, dan de rest: sch-aap.', 'Bij schr helpt een gek zinnetje: ik schrijf een schrift vol schrammen.'] },
  ngnk: { fn: ngnk, stage: 12, klein: true, sign: false, short: 'woorden met ng en nk', aim: 'Het kind hoort het verschil tussen ng en nk en schrijft de goede letters.', hint: ['Zing de laatste klank: ringngng. Lukt dat, dan is het ng.', 'Zeg het woord en let op het eind: hoor je nog een k?', 'Laat het kind bij elk woord eerst ng of nk zeggen, dan schrijven.'] },
  aai: { fn: (o, r) => groep('aai', o, r), stage: 13, sign: false, short: 'woorden met aai, ooi en oei', aim: 'Het kind leest en schrijft woorden met aai, ooi en oei.', hint: ['Maak er een liedje van: haai, kraai, zwaai.', 'Zet een streep onder het groepje.', 'Laat het kind zelf een rijmwoord bedenken bij elk groepje.'] },
  eer: { fn: (o, r) => groep('eer', o, r), stage: 13, sign: false, short: 'woorden met eer, oor en eur', aim: 'Het kind leest en schrijft woorden met eer, oor en eur.', hint: ['Zeg been en beer na elkaar: wat doet je mond?', 'Dek de eerste letter af en lees alleen het groepje.', 'Laat het kind de woorden per groepje oplezen.'] },
  eeuw: { fn: (o, r) => groep('eeuw', o, r), stage: 14, sign: false, short: 'woorden met eeuw, ieuw en uw', aim: 'Het kind leest en schrijft woorden met eeuw, ieuw en uw.', hint: ['Schrijf het groepje in één kleur op het bord.', 'Laat het kind het groepje in de lucht schrijven en zeggen.', 'Laat het kind elk woord na het schrijven hardop teruglezen.'] },
  twee: { fn: lettergrepen, stage: 17, sign: false, short: 'woorden met twee lettergrepen', aim: 'Het kind verdeelt een lang woord in twee stukken en leest het met de zachte e.', hint: ['Klap het woord eerst.', 'Dek het tweede stukje af, lees het eerste, schuif dan door.', 'Lees de tekst eerst zelf voor, daarna leest het kind.'] },
};
function makeType(def) {
  const M = MODES[def.mode];
  return { id: def.id, slug: def.slug, gradeBand: 'G1', assetClass: 'worksheet', exerciseType: def.exerciseType, themeAxis: { applicable: false }, onlyLocales: ['nl'], difficulty: { 1: {}, 2: {}, 3: {} }, i18n: def.i18n, skillSentence: def.skillSentence,
    build: (args, ctx) => ((KLEIN = !!M.klein), X.buildPage)(def.mode, { root: { minH: 722 }, ...M }, args, ctx), verify: X.verifyAll, levelSetWords: X.levelSetWords };
}
module.exports = { makeType, MODES, DICT, TEKST: TEKST.concat(...Object.values(LT5)) };
