/**
 * nl-lit-1-new.js: eight new Dutch groep 3 types on spelling and longer words (Batch nl-lit-1, Daily Teaching System,
 * 2026-12-22), one engine per idea:
 *   G1-163 klankdictee · G1-164 melk, arm, wolk · G1-165 sch · G1-166 ng / nk · G1-167 aai ooi oei · G1-168 eer oor eur ·
 *   G1-169 eeuw ieuw uw · G1-170 two lettergrepen with the soft e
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
const cue = (it) => it.c.replace('…', '_____');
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
  return X.sec(title, () => X.grid(it.map((x, i) => { const pool = all.filter((y) => y.w !== x.w && !L.same(y.w, x.w) && (!x.c || y.noun !== x.noun)), use = pool.length >= 2 ? pool : all.filter((y) => y.w !== x.w); const ws = X.deal(use.map((y) => y.w), 2, v + i, 'rp' + x.w, 1).filter((w) => w !== x.w); return x.c ? X.card(X.col(X.p(cue(x), H2 - 30, 18, { lh: 23 }) + wpick(rng, x.w, ws, pos[i], { fs: 18, h: 34, minW: 58, pad: 8, gap: 6, calc: 'spel:' + x.w }), 4), H2, o.h || 82, 'padding:0 12px;') : X.card(X.row(pc(x.w, 60) + X.col(wpick(rng, x.w, ws, pos[i], { fs: [x.w, ...ws].join('').length > 18 ? 16.5 : 18, h: 34, minW: 52, pad: [x.w, ...ws].join('').length > 17 ? 5 : 7, gap: 5, calc: 'spel:' + x.w }), 0), 10), H2, o.h || 82, 'padding:0 10px;'); }), 2));
}
/** the child writes the whole word on a school line beside the picture or the cue */
function writeWords(it, title, o = {}) {
  named(it); say(it); return X.sec(title, () => X.grid(it.map((x, i) => { X.pushKey(`${X.page().sec}${'abcdefghijkl'[i]}`, x.w); return X.card(X.row(ask(x, 56, 138) + X.lines(1, { w: x.c ? 150 : 226, h: 52, write: x.w }), 12, 'width:100%;justify-content:space-between'), H2, o.h || 72, 'padding:0 12px;'); }), 2));
}
function sentences(it, title, o = {}) { return X.sec(title, () => { return X.cream(X.small('Kies uit:') + it.map((x) => x.w).sort().map((w) => X.t(w, 20)).join(''), W, 40, 'padding:0 14px;gap:26px;') + it.map((x, i) => { const [a, b] = x.c.split('…').map((s) => s.trim()); return rowCard(i, X.row((a ? X.t(a, 20) : '') + X.ans(x.w, { w: 150, h: 42, write: x.w, calc: 'zin:' + x.w }) + (b ? X.t(b, 20, /^[.,!?]/.test(b) ? { style: 'margin-left:-6px' } : {}) : ''), 10), o.h || 54); }).join(''); }); }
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
  X.note('Alle woorden zijn klankzuiver: je schrijft wat je hoort. Zeg het woord, laat het herhalen en hakken, en geef dan tijd. Fouten zijn informatie: welke klank ging mis? Woorden met ei of ij en ou of au zegt u met het kaartje erbij: je hoort geen verschil.');
  return h;
}
const again1 = () => `<span data-dk-box data-lc-open="1" style="display:block;width:28px;height:28px;border:2.5px solid ${T.teal};border-radius:50%;box-sizing:border-box;background:#FFFFFF"></span>`;

/* ------------------------------------------------------------------ G1-164 melk, arm, wolk */
function melk({ level, v }, rng) {
  const O = SP.melk, all = flat(O), pics = all.filter((x) => !x.c); let h = '';
  const strike = (n) => { const l = X.deal(pics, n, v, 'st' + level); named(l); X.readAloud('Zeg het woord zoals je het hoort', X.rows(l.map((x) => { const p = x.parts, k = p.length - 1; return `${p.slice(0, k).join('')}-u${p[k]}`; }), ' · ')); return X.sec('Luister. Streep de klank weg die je hoort, maar niet schrijft.', () => X.grid(l.map((x, i) => { const p = x.parts, k = p.length - 1, cells = [...p.slice(0, k), 'u', p[k]].map((s, j) => ({ text: s, right: j === k })); return X.card(X.row(X.num(i) + pc(x.w, 56) + X.multi(cells, { h: 40, minW: 34, pad: 3, fs: 21, gap: 5, wrap: false, justify: 'flex-start', read: false, keyText: `u weg: ${x.w}`, calc: 'streep:' + x.w }), 10), H2, 70, 'padding:0 10px;'); }), 2)); };
  if (level === 1) { h += strike(6); h += finish(X.deal(pics, 4, v + 2, 'f1'), (q, i) => i < 2 && true, 'Maak het woord af. Schrijf in elk hokje één klank.'); h += readRow(rng, X.deal(all, 6, v, 'r1').map((x) => x.w), 'Lees de woorden.'); h += X.sec('Schrijf het woord over.', () => X.word1(X.nth(['melk', 'arm', 'wolk', 'worm', 'berg'], v), { h: 56 })); } else if (level === 2) { h += strike(4); h += writeWords(X.deal(pics, 8, v + 1, 'w2'), 'Schrijf het woord bij het plaatje.'); h += readRow(rng, X.deal(all.filter((x) => x.c), 6, v, 'r2').map((x) => x.w), 'Lees de woorden.'); } else {
    const cs = all.filter((x) => x.c); h += writeWords(X.deal(pics, 6, v + 3, 'w3'), 'Schrijf het woord bij het plaatje.'); h += sentences(X.deal(cs, 4, v, 's3'), 'Welk woord past? Schrijf het in de zin.', { h: 48 }); h += dictee(X.deal(cs, 4, v, 's3').length ? X.deal(cs.filter((x) => !X.deal(cs, 4, v, 's3').some((y) => y.w === x.w)), 2, v, 'd3').map((x) => x.w) : []); }
  X.note('Tussen l of r en k, m, f, p of g hoor je in “melk” en “arm” vaak een extra u-klank. Die schrijf je nooit. In sommige streken hoor je hem niet: dat is ook goed.'); return h;
}
/* ------------------------------------------------------------------ G1-165 sch */
function sch({ level, v }, rng) {
  const O = SP.sch, one = flat(O, ['sch']), all = flat(O).filter((x) => true); let h = '';
  const spot = (n) => X.sec('Zoek sch. Zet er een rondje om en lees het woord.', () => { const ws = X.deal(one, 5, v, 'sp').map((x) => x.w).concat(X.deal(['stoel', 'slak', 'snoep', 'stap', 'schaats', 'smal', 'speen', 'slee'].filter((w) => w !== 'schaats'), 3, v, 'sn')); const l = X.unpat(rng, ws, (w) => /^sch/.test(w)); return X.multi(l.map((w) => ({ text: w, right: /^sch/.test(w) })), { h: 42, minW: 154, fs: 20, gap: 8, calc: 'sch', style: `width:${W}px` }); });
  if (level === 1) { h += spot(); h += finish(X.deal(one.filter((x) => !x.c), 6, v, 'f1'), (q) => q === 'sch', 'Zeg het woord. Maak het af.'); h += readPick(rng, X.deal(one.filter((x) => !x.c), 4, v + 1, 'p1', 2), one, v, 'Lees de woorden. Omcirkel het goede woord.'); } else if (level === 2) { h += readPick(rng, X.deal(one, 8, v, 'p2'), one, v, 'Lees de woorden. Welk woord past?', { h: 80 }); h += writeWords(X.deal(one.filter((x) => !x.c), 4, v, 'w2', 2), 'Schrijf het woord bij het plaatje.'); } else {
    h += X.sec('Hoor je sch of schr? Omcirkel.', () => { const l = X.unpat(rng, X.deal(flat(O, ['schr']), 3, v, 'a').concat(X.deal(one.filter((x) => x.c), 3, v, 'b')), (x) => x.g === 'schr'); say(l); return X.grid(l.map((x) => X.card(X.row(ask(x, 54, 196) + X.pick(['sch', 'schr'], x.g === 'sch' ? 0 : 1, { fs: 19, h: 36, minW: 50, pad: 4, gap: 5, read: false, keyText: x.w, calc: 'groep:' + x.w }), 8, 'width:100%;justify-content:space-between'), H2, 58, 'padding:0 10px;')), 2); });
    h += writeWords(X.deal(one.filter((x) => !x.c), 4, v, 'w3', 2), 'Schrijf het woord bij het plaatje.'); h += sentences(X.deal(all.filter((x) => x.c), 3, v, 's3'), 'Welk woord past? Schrijf het in de zin.'); }
  X.note('“sch” is één groepje van drie letters. Bij schr hoor je de ch bijna niet: schrijven klinkt vaak als srijven. Dat groepje onthoudt het kind.'); return h;
}
/* ------------------------------------------------------------------ G1-166 ng and nk */
function ngnk({ level, v }, rng) {
  const O = SP.ngnk, all = flat(O), pics = all.filter((x) => !x.c), G = ['ng', 'nk']; let h = '';
  const plak = (n, pool, salt) => { const l = X.unpat(rng, G.flatMap((g) => X.deal(pool.filter((x) => x.g === g), n / 2, v, salt + g)), (x) => x.g === 'ng'); return l; };
  const head = () => X.row([['ring', 'ng'], ['bank', 'nk']].map(([w, g]) => X.cream(X.row(pc(w, 54) + X.t(w, 24, { html: w.replace(g, `<span style="color:${T.coral}">${g}</span>`) }), 18), H2, 68, 'justify-content:center;')).join(''), 10);
  if (level === 1) { h += head(); h += chooseGroup(rng, plak(6, pics.filter((x) => !['ring', 'bank'].includes(x.w)).concat(all.filter((x) => ['wang', 'pink', 'drank', 'lang', 'inkt', 'zing'].includes(x.w))), 'g1'), G, 'Hoor je ng of nk? Omcirkel.'); h += readRow(rng, plak(6, all, 'r1').map((x) => x.w), 'Lees de woorden.'); h += X.sec('Schrijf de woorden over.', () => ['ring', 'bank'].map((w) => X.word1(w, { h: 58 })).join('')); } else if (level === 2) { h += finish(plak(8, all, 'f2'), (q) => !G.includes(q), 'Maak het woord af met ng of nk.'); h += readPick(rng, plak(4, all.filter((x) => x.c), 'p2'), all, v, 'Lees de zin. Welk woord past?', { h: 84 }); h += X.sec('Schrijf een zin met een woord met ng of nk.', () => LINE(2, 56)); } else { const w3 = plak(8, all, 'w3'), vrij = (l) => all.filter((x) => !l.some((y) => y.w === x.w)), s3 = plak(4, vrij(w3).filter((x) => x.c), 's3b'); h += writeWords(w3, 'Luister en schrijf het hele woord.'); h += sentences(s3.slice(0, 3), 'Welk woord past? Schrijf het in de zin.'); const cues = w3.concat(s3.slice(0, 3)).map((x) => x.c || '').join(' '); h += dictee(plak(2, vrij(w3.concat(s3.slice(0, 3))).filter((x) => !new RegExp(`\\b${x.w}\\b`).test(cues)), 'd3').map((x) => x.w)); }
  X.note('ng is één klank: je hoort geen n en geen g apart. Bij nk hoor je na die klank nog een k. Leg een hand op je keel: ng kun je zingen, nk stopt.'); return h;
}
/* ------------------------------------------------------------------ G1-167, 168, 169 a group of letters as one piece */
function groep(kind, { level, v }, rng) {
  const O = SP[kind], G0 = Object.keys(O), lees = kind === 'eeuw' ? ['auw', 'ouw'] : [], G = G0.filter((g) => !lees.includes(g)), all = flat(O, G); let h = '';
  const KEY = { aai: 'haai', ooi: 'hooi', oei: 'boei', eer: 'beer', oor: 'oor', eur: 'deur', eeuw: 'leeuw', ieuw: 'nieuw', uw: 'duw' };
  const head = () => X.row(G.map((g) => { const w = KEY[g]; return X.cream(X.row((P[w] ? pc(w, 50) : '') + X.t(w, 26, { html: w.replace(g, `<span style="color:${T.coral}">${g}</span>`) }), 14), (W - 20) / 3, 64, 'justify-content:center;'); }).join(''), 10);
  if (level === 1) { h += head(); h += chooseGroup(rng, choose(rng, O, 6, v, 'g1', G), G, 'Welk groepje hoor je? Omcirkel.', { two: true }); h += finish(choose(rng, O, 4, v + 2, 'f1', G), (q) => !G.includes(q), 'Maak het woord af met het goede groepje.'); h += readRow(rng, choose(rng, O, 6, v + 1, 'r1', G).map((x) => x.w), 'Lees de woorden.'); } else if (level === 2) { h += head(); h += readPick(rng, choose(rng, O, 6, v, 'p2', G), all, v, 'Lees de woorden. Welk woord past?'); h += finish(choose(rng, O, 6, v + 1, 'w2', G), () => false, 'Schrijf het hele woord. Het groepje past in één hokje.'); } else {
    const wr = choose(rng, O, 6, v, 'w3', G); h += writeWords(wr, 'Luister en schrijf het hele woord.', { h: kind === 'aai' ? 72 : 66 });
    if (lees.length) h += readPick(rng, choose(rng, O, 4, v, 'l3', lees), flat(O, lees), v, 'Lees nu woorden met auw en ouw. Welk woord past?', { h: 76 });
    if (kind === 'eer') { const M = [['beer', 'been'], ['oor', 'ook'], ['deur', 'deuk'], ['peer', 'peen'], ['veer', 'veel']], pl = X.deal(M.filter((m) => P[m[0]]), 4, v, 'm3', 1), pos = X.positions(rng, 4, 2); X.names(pl.map((m) => m[0])); h += X.sec('De r verandert de klank. Omcirkel het woord bij het plaatje.', () => X.grid(pl.map((m, i) => X.card(X.row(pc(m[0], 52) + wpick(rng, m[0], [m[1]], pos[i], { fs: 21, h: 38, minW: 82, calc: 'prent:' + m[0] }), 14), H2, 60, 'padding:0 12px;')), 2)); }
    const cs = flat(O, G).filter((x) => x.c && !wr.some((y) => y.w === x.w)); h += sentences(X.deal(cs, 3, v, 's3'), 'Welk woord past? Schrijf het in de zin.', { h: kind === 'aai' ? 54 : 48 });
    if (kind === 'aai') h += dictee(X.deal(cs.filter((x) => !X.deal(cs, 3, v, 's3').some((y) => y.w === x.w)), 2, v, 'd3').map((x) => x.w)); }
  X.note({ aai: 'Aan het eind hoor je een j, maar je schrijft een i: aai, ooi, oei. Het kind onthoudt het groepje als één stuk.', eer: 'Voor een r klinken ee, oo en eu anders: beer is geen been. Je schrijft wel gewoon ee, oo en eu.', eeuw: 'eeuw, ieuw en uw schrijf je anders dan je zou denken: je hoort een w of u aan het eind. Het kind onthoudt het groepje als één stuk. auw en ouw klinken gelijk: die woorden leest het kind hier alleen.' }[kind]); return h;
}
/* ------------------------------------------------------------------ G1-170 two lettergrepen */
const TEKST = [
  { p: 'hamer', z: ['Bas zit in de kamer.', 'Moeder pakt een koffer.', 'In de koffer ligt een hamer.', 'De hamer is van opa.', 'Bas wil een hut van takken maken.'], q: [['Wat ligt er in de koffer?', 'een hamer', 'een appel', 'een kikker'], ['Waar zit Bas?', 'in de kamer', 'in het water', 'bij de bakker']] },
  { p: 'kikker', z: ['De kikker zit op een blad.', 'De ridder is bang voor hem.', 'Hij klimt op een ladder.', 'Wat een verhaal!', 'De kikker lacht en duikt in het water.'], q: [['Wie is er bang?', 'de ridder', 'de kikker', 'de ladder'], ['Waar duikt de kikker in?', 'in het water', 'in een emmer', 'in de kamer']] },
  { p: 'sleutel', z: ['Er ligt een sleutel onder de tafel.', 'Is hij van moeder?', 'Nee, hij past op de koffer.', 'In de koffer ligt een trommel.', 'Wat een geluk!'], q: [['Waar ligt de sleutel?', 'onder de tafel', 'in de koffer', 'in de trommel'], ['Wat ligt er in de koffer?', 'een trommel', 'een sleutel', 'een tafel']] },
  { p: 'vogel', z: ['Een vogel bouwt een nest bij de molen.', 'Hij pakt takken en veren.', 'Dan komt er bezoek.', 'Het is een kever met een helm op.', 'De kever wil er ook wonen.'], q: [['Waar is het nest?', 'bij de molen', 'in de kamer', 'op een ladder'], ['Wie komt er op bezoek?', 'een kever', 'een varken', 'een dokter']] },
  { p: 'varken', z: ['Het varken heeft een wortel.', 'De vlinder wil hem ook.', 'Het varken breekt de wortel in twee stukken.', 'De vlinder krijgt een stuk.', 'Dat is een goed begin.'], q: [['Wat heeft het varken?', 'een wortel', 'een appel', 'een lepel'], ['Wie krijgt een stuk?', 'de vlinder', 'de vogel', 'de bakker']] },
];
function lettergrepen({ level, v }, rng) {
  const O = SP.twee, D = flat(O, ['dubbel']), La = flat(O, ['lang']), V = flat(O, ['voor']); let h = ''; const pic = (l) => l.filter((x) => !x.c);
  const bogen = (l, title, hh = 66) => X.sec(title, () => X.grid(l.map((x, i) => X.card(X.row(X.num(i) + X.open(x.s, X.t(x.w, x.w.length > 6 ? 22 : 24, { style: `letter-spacing:${x.w.length > 6 ? 1 : 2}px;padding-bottom:14px` }), 'boog:' + x.w) + (x.c ? '<span data-dk-box style="display:block;width:46px"></span>' : pc(x.w, 46)), 8, 'width:100%;justify-content:space-between'), (W - 20) / 3, hh, 'padding:0 8px;')), 3));
  const eerst = () => X.together(['mam', 'pap']);
  void eerst;
  if (level === 1) { h += bogen(X.deal(pic(D), 6, v, 'b1'), 'Zet een boogje onder elke lettergreep. Lees het woord.'); h += readPick(rng, X.deal(pic(D), 6, v + 1, 'p1'), pic(D), v, 'Lees de woorden. Omcirkel het goede woord.', { h: 78 }); h += X.sec('In welk stukje hoor je de zachte e van “de”? Kleur dat stukje.', () => { const l = X.deal(D.filter((x) => /^.+-..?.$/.test(x.s)), 4, v, 'z1'); return X.row(l.map((x) => { const [a, b] = x.s.split('-'); return X.card(X.multi([{ text: a, right: false }, { text: b, right: true }], { h: 40, minW: 62, fs: 21, gap: 4, wrap: false, keyText: b, calc: 'zachte:' + x.w }), 161, 58, 'justify-content:center;'); }).join(''), 10); }); h += X.sec('Kies een woord. Schrijf het over.', () => LINE(1, 54)); } else if (level === 2) {
    const l = X.unpat(rng, X.deal(D, 5, v, 'b2').concat(X.deal(La, 4, v, 'b2l')), (x) => x.g === 'lang'); h += bogen(l, 'Zet een boogje onder elke lettergreep. Lees het woord.');
    h += readPick(rng, X.unpat(rng, X.deal(pic(La), 4, v + 1, 'p2').concat(X.deal(pic(D), 2, v + 1, 'p2d')), (x) => x.g === 'lang'), pic(La).concat(pic(D)), v, 'Lees de woorden. Omcirkel het goede woord.', { h: 78 });
    h += X.sec('Maak van twee stukjes een woord. Schrijf het op.', () => { const j = X.deal(pic(La).concat(pic(D)), 4, v + 2, 'j2'); named(j); return X.grid(j.map((x) => { X.pushKey(`3${'abcd'[j.indexOf(x)]}`, x.w); return X.card(X.row(pc(x.w, 50) + X.t(X.rot(x.s.split('-'), 1).join('  ·  '), 19) + X.lines(1, { w: 142, h: 50, write: x.w }), 8, 'width:100%;justify-content:space-between'), H2, 66, 'padding:0 8px;'); }), 2); }); } else {
    h += bogen(X.unpat(rng, X.deal(V, 2, v, 'b3').concat(X.deal(La, 1, v, 'b3l')), (x) => x.g === 'voor'), 'Zet een boogje onder elke lettergreep. Lees het woord.', 60);
    const t = X.nth(TEKST, v); h += X.sec('Lees de tekst.', () => A.textCard(t.z, { p: t.p, sz: 96, fs: 19 })); h += X.sec('Wat is het antwoord? Omcirkel.', () => A.quiz(rng, t.q, { h: 71, oh: 31 }));
    h += sentences(X.deal(V, 3, v + 1, 's3'), 'Welk woord past? Schrijf het in de zin.', { h: 47 }); }
  X.note('Splits zoals je het woord zegt: bak-ker, wa-ter. De e in het stukje zonder klemtoon klinkt als de e van “de”: bakker, geluk, verhaal. Bij wa-ter hoor je een lange a en schrijf je er één; de regel daarvoor komt in groep 4.'); return h;
}

/* ================================================================ the types */
const MODES = {
  dictee: { fn: klankdictee, stage: 9, sign: false, short: 'klankdictee', aim: 'Het kind hakt een woord in klanken en schrijft voor elke klank de letter.', hint: ['Zeg het woord gewoon, niet al gehakt: hakken is het werk van het kind.', 'Laat het kind eerst stippen zetten en dan pas schrijven.', 'Laat na het nakijken één woord kiezen dat het kind nog eens oefent.'] },
  melk: { fn: melk, stage: 11, sign: true, short: 'melk, arm en wolk', aim: 'Het kind hoort in melk en arm een extra klank en weet dat je die niet schrijft.', hint: ['Zeg het woord twee keer: eerst zoals je het hoort, dan zoals je het schrijft.', 'Laat het kind het woord kort zeggen, met de twee laatste letters tegen elkaar.', 'Laat het kind de woorden daarna hardop teruglezen.'] },
  sch: { fn: sch, stage: 12, sign: false, short: 'woorden met sch', aim: 'Het kind leest en schrijft woorden die met sch of schr beginnen.', hint: ['Schrijf sch op één kaartje, niet op drie.', 'Lees eerst sch, dan de rest: sch-aap.', 'Bij schr helpt een gek zinnetje: ik schrijf een schrift vol schrammen.'] },
  ngnk: { fn: ngnk, stage: 12, sign: false, short: 'woorden met ng en nk', aim: 'Het kind hoort het verschil tussen ng en nk en schrijft de goede letters.', hint: ['Zing de laatste klank: ringngng. Lukt dat, dan is het ng.', 'Zeg het woord en let op het eind: hoor je nog een k?', 'Laat het kind bij elk woord eerst ng of nk zeggen, dan schrijven.'] },
  aai: { fn: (o, r) => groep('aai', o, r), stage: 13, sign: false, short: 'woorden met aai, ooi en oei', aim: 'Het kind leest en schrijft woorden met aai, ooi en oei.', hint: ['Maak er een liedje van: haai, kraai, zwaai.', 'Zet een streep onder het groepje.', 'Laat het kind zelf een rijmwoord bedenken bij elk groepje.'] },
  eer: { fn: (o, r) => groep('eer', o, r), stage: 13, sign: false, short: 'woorden met eer, oor en eur', aim: 'Het kind leest en schrijft woorden met eer, oor en eur.', hint: ['Zeg been en beer na elkaar: wat doet je mond?', 'Dek de eerste letter af en lees alleen het groepje.', 'Laat het kind de woorden per groepje oplezen.'] },
  eeuw: { fn: (o, r) => groep('eeuw', o, r), stage: 14, sign: false, short: 'woorden met eeuw, ieuw en uw', aim: 'Het kind leest en schrijft woorden met eeuw, ieuw en uw.', hint: ['Schrijf het groepje in één kleur op het bord.', 'Laat het kind het groepje in de lucht schrijven en zeggen.', 'Lees de woorden met auw en ouw samen; schrijven komt later.'] },
  twee: { fn: lettergrepen, stage: 17, sign: false, short: 'woorden met twee lettergrepen', aim: 'Het kind verdeelt een lang woord in twee stukken en leest het met de zachte e.', hint: ['Klap het woord eerst.', 'Dek het tweede stukje af, lees het eerste, schuif dan door.', 'Lees de tekst eerst zelf voor, daarna leest het kind.'] },
};
function makeType(def) {
  const M = MODES[def.mode];
  return { id: def.id, slug: def.slug, gradeBand: 'G1', assetClass: 'worksheet', exerciseType: def.exerciseType, themeAxis: { applicable: false }, onlyLocales: ['nl'], difficulty: { 1: {}, 2: {}, 3: {} }, i18n: def.i18n, skillSentence: def.skillSentence,
    build: (args, ctx) => X.buildPage(def.mode, { root: { minH: 722 }, ...M }, args, ctx), verify: X.verifyAll, levelSetWords: X.levelSetWords };
}
module.exports = { makeType, MODES, DICT, TEKST };
