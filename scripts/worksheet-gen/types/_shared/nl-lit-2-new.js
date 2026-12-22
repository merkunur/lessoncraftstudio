/**
 * nl-lit-2-new.js: fourteen new Dutch groep 4 types on spelling (Batch nl-lit-2, Daily Teaching System, 2026-12-22), in the order of
 * the Dutch spelling lessons:
 *   G2-101 v f z s · G2-102 three consonants · G2-103 aai … uw · G2-104 cht or gt · G2-105 a long klank at the end · G2-106 klankgroepen
 *   by ear · G2-107 open: one letter · G2-108 closed: a double consonant · G2-109 bomen or bommen · G2-110 dictation · G2-111 au / ou ·
 *   G2-112 be ge ver te ont · G2-113 -je / -tje · G2-114 -en / -s
 * Level 1 hears and chooses, level 2 writes, level 3 uses the words in sentences and explains or repairs.
 * A word is asked by its picture or by a sentence; the teacher's page has every sentence with its word. Words that a child could also
 * write in another way are given in a sentence only.
 */
'use strict';
const K = require('./nl-lit-2-kit.js');
const S = require('../../data/literacy/nl-lit-2-spel.js');
const { X, P, W, T, H2, pc, it, ask, named, say, LN, line1, arrow, regel, gap, cards, spread, writeWords, gapWords, gapPick, sortWords, dictee, dicteeZin, rowCard, wpick, mix, numDot, woorden } = K;

const items = (o) => Object.keys(o).flatMap((g) => o[g].map((s) => it(s, g))).filter((x) => x.c !== null);
/** n words, the groups as even as can be, the next copy goes on where this one stops */
function even(rng, pool, n, v, salt, o = {}) {
  const gs = [...new Set(pool.map((x) => x.g))], per = Math.ceil(n / gs.length), out = [];
  X.rot(gs, v).forEach((g, i) => { const l = pool.filter((x) => x.g === g && (!o.skip || !o.skip.has(x.w))); out.push(...X.rot(X.deal(l, l.length, 1, salt + g), (v - 1) * per).filter((x, j, a) => a.findIndex((y) => y.w === x.w) === j).slice(0, Math.min(per, n - out.length - 0))); });
  for (const x of X.deal(pool, pool.length, v, salt + 'extra', 3)) { if (out.length >= n) break; if (!out.some((y) => y.w === x.w) && !(o.skip && o.skip.has(x.w))) out.push(x); }
  let r = out.slice(0, n); for (let k = 0; k < 40; k++) { r = rng.shuffle(r.slice()); if (!r.some((x, i) => i > 1 && x.g === r[i - 1].g && x.g === r[i - 2].g && gs.length > 1)) break; }
  return r;
}
const used = (...ls) => new Set(ls.flat().map((x) => x.w).concat('schrijf', 'luister', 'strik', 'worst'));
/** words that stand on the page already (and in the titles): they are never dictated */
const TITEL = 'schrijf luister strik worst haai kooi groei leeuw nieuw lucht nacht zacht oma auto nu zee ramen bomen muren katten sokken bussen vuur fiets zon sok begin geluk verhaal'.split(' ');
const vrij = (h, l = []) => new Set(h.replace(/<style>[^]*?<\/style>/g, '').replace(/<[^>]*>/g, ' ').toLowerCase().split(/[^a-zéëï’]+/).concat(TITEL, l.map((x) => x.w)));
const wis = (w, a, b) => [w.slice(0, a), w.slice(a, b), w.slice(b)];
const schrijfZin = (title, k = 1) => X.sec(title, () => LN(k, 52));
/** a sentence with one or two gaps {x} */
const zinGap = (s, i, h = 50) => rowCard(i, `<div style="display:flex;align-items:center;gap:3px">${s.split(/(\{[^}]+\})/).filter(Boolean).map((q) => (q[0] === '{' ? X.ans(q.slice(1, -1), { w: 24 + q.length * 5, h: 34, calc: 'zin:' + s.replace(/[{}]/g, '') }) : X.t(q.trim() ? q.replace(/^ | $/g, '') : ' ', 19, { read: false, style: `margin-left:${q[0] === ' ' ? 5 : 0}px;margin-right:${/ $/.test(q) ? 5 : 0}px` }))).join('')}</div>`, h);
/** repair: a sentence with one wrong word; the child writes the word again */
const herstel = (l, title) => X.sec(title, () => l.map((r, i) => { const h = rowCard(i, spread(X.t(r[0], 19, { read: false }) + X.ans(r[2], { w: 170, h: 38, write: r[2], calc: 'herstel:' + r[1], keyText: `${r[1]} → ${r[2]}` })), 50); return h; }).join(''));

/* ------------------------------------------------------------------ G2-101 */
/** never ask for a word that stands in the title or in the rule of the same sheet */
const zonder = (l, s) => { const no = s.split(' '); return l.filter((x) => !no.includes(x.w)); };
const V = zonder(items(S.vfzs), 'vuur fiets zon sok'), VD = items(S.vfzsDictee);
function vfzs({ level, v }, rng) {
  let h = ''; const cut = (x) => wis(x.w, 0, 1), opt = (x) => ({ v: ['v', 'f'], f: ['v', 'f'], z: ['z', 's'], s: ['z', 's'] })[x.g];
  if (level === 1) {
    const l = even(rng, V.filter((x) => !x.c), 8, v, 'v1');
    h += regel('Hand op je keel. Trilt het? Dan is het v of z. Trilt het niet? Dan is het f of s.');
    h += gapPick(rng, l, 'Zeg het woord. Welke letter staat vooraan? Omcirkel.', cut, opt, { calc: 'voor' });
    h += X.sec('Schrijf de woorden op bij de goede letter.', () => X.row(['v', 'f', 'z', 's'].map((g, i) => { const ws = l.filter((x) => x.g === g).map((x) => x.w); X.pushKey(`2${'abcd'[i]}`, `${g}: ${ws.join(', ')}`); return X.card(X.col(X.t(g, 20, { style: `color:${T.teal}` }) + X.lines(2, { w: 142, h: 44, gap: 1 }), 2, 'align-items:center'), 162, 124, 'justify-content:center;', ` data-nl-sort="${g}:${ws.join(',')}"`); }).join(''), 9));
  } else if (level === 2) {
    const l = even(rng, V, 12, v, 'v2');
    h += gapWords(l, 'Zeg het woord. Schrijf de eerste letter: v, f, z of s.', cut, { calc: 'voor', h: 60 });
    h += dictee(even(rng, VD, 4, v + 2, 'v2d', { skip: vrij(h, l) }));
  } else {
    const z = X.deal(S.vfzsZin, 5, v, 'vz', 5);
    h += X.sec('Maak de zin af. Schrijf v, f, z of s.', () => z.map((s, i) => zinGap(s, i)).join(''));
    h += dictee(even(rng, VD, 6, v, 'v3', { skip: vrij(h) }), 'Luister naar de zin. Schrijf het woord op.');
    h += schrijfZin('Schrijf een zin met een woord met v en een woord met z.', 1);
  }
  X.note('In veel streken klinken v en f, en ook z en s, bijna hetzelfde. Zeg het woord overdreven voor en laat het kind het woordbeeld onthouden: het is dus geen fout van het kind als het verschil niet te horen is.');
  return h;
}

/* ------------------------------------------------------------------ G2-102 */
const D3 = [...Object.entries(S.drie.voor).map(([w, c]) => ({ w, c, g: 'voor' })), ...Object.entries(S.drie.achter).map(([w, c]) => ({ w, c, g: 'achter' }))].filter((x) => (x.c || P[x.w]) && !['strik', 'worst', 'schrijf'].includes(x.w));
/** schr = three klanken, four letters: only as a whole word */
const D3B = D3.filter((x) => !/^schr/.test(x.w));
const D4 = Object.entries(S.drie.vier).map(([w, c]) => ({ w, c, g: 'vier' }));
const kern = (x) => { const m = /^([^aeiou]*)(.*?)([^aeiou]*)$/.exec(x.w); return x.g === 'voor' ? { a: x.w.slice(0, 3), b: x.w.slice(3), voor: true } : { a: x.w.slice(0, x.w.length - 3), b: x.w.slice(-3), m }; };
function drie({ level, v }, rng) {
  let h = ''; const bak = (l, title, hh = 72) => { named(l); say(l); return X.sec(l.some((x) => x.c) ? 'Luister. ' + title : title, () => cards(l, (x) => { const q = kern(x), rest = q.voor ? q.b : q.a, L = (q.voor ? q.a : q.b).split(''); const sq = X.sounds(L, [], { h: 40, w: 32, even: true, calc: 'drie:' + x.w, keyText: x.w }); return spread(ask(x, 52, 140) + `<div style="display:flex;align-items:center;gap:5px;flex-shrink:0">${q.voor ? '' : X.t(rest, 21, { read: false })}${sq}${q.voor ? X.t(rest, 21, { read: false }) : ''}</div>`); }, { h: hh })); };
  if (level === 1) {
    const l = even(rng, D3B.filter((x) => x.g === 'voor'), 6, v, 'd1');
    h += regel(['Hak het woord: s - t - r - i - k. Hoor je drie medeklinkers? Schrijf er dan drie.']);
    h += bak(l, 'Schrijf vooraan de drie letters. In elk hokje één letter.', 86);
    h += X.sec('Lees de woorden. Tel de letters vóór de klinker en schrijf het cijfer.', () => X.row(mix(rng, [...X.rot(['spring', 'strooi', 'strik', 'straat', 'sprong', 'streep', 'splinter'], v).filter((w) => !l.some((x) => x.w === w)).slice(0, 2).map((w) => [w, 3]), [X.nth(['stoel', 'slak', 'trein', 'brood'], v), 2], [X.nth(['vis', 'boom', 'pen'], v), 1]]).map(([w, n]) => X.card(X.row(X.t(w, 20) + X.ans(n, { w: 36, h: 36, calc: 'telvoor:' + w, keyText: `${w} ${n}` }), 10), 161, 54, 'justify-content:center;')).join(''), 10));
    h += X.sec('Schrijf de zes woorden van opdracht 1 nog een keer. Vergeet geen letter.', () => { X.pushKey('3a', l.map((x) => x.w).join(', ')); return X.grid(l.map((x, i) => X.row(numDot(i + 1) + line1(H2 - 30, x.w, 50), 6)), 2, 5); });
  } else if (level === 2) {
    const l = even(rng, D3B, 10, v, 'd2');
    h += bak(l, 'Vooraan of achteraan staan drie medeklinkers. Schrijf ze op.', 66);
    h += dictee(even(rng, D3B.filter((x) => x.c), 4, v + 1, 'd2d', { skip: vrij(h, l) }));
  } else {
    const l = even(rng, D3, 6, v, 'd3'), z = X.deal(S.drieZin, 2, v, 'dz', 2), q = X.nth(D4, v);
    h += writeWords(l, 'Welk woord is het? Schrijf het op.', { h: 60 });
    h += dictee(even(rng, D3.filter((x) => x.c), 4, v + 2, 'd3d', { skip: vrij(h, l) }));
    h += dicteeZin(z, 'Luister naar de zin en schrijf hem op.');
    h += X.sec('Soms zijn het er zelfs vier. Schrijf de letters op.', () => { X.readAloud('Lees de zin voor bij het woord met vier medeklinkers', q.c.replace('…', q.w)); return rowCard(null, spread(X.p(q.c.replace('…', '_____'), 330, 18) + `<div style="display:flex;align-items:center;gap:5px">${X.t(q.w.slice(0, -4), 21, { read: false })}${X.sounds(q.w.slice(-4).split(''), [], { h: 40, w: 34, even: true, calc: 'drie:' + q.w, keyText: q.w })}</div>`), 56); });
  }
  X.note('Vaak valt de middelste medeklinker weg: “stik” voor strik, “eest” voor eerst. Laat het kind voor elke medeklinker een blokje neerleggen. ' + (level === 3 ? 'In schrift en schrijf hoor je de ch bijna niet: die onthoud je.' : '')); return h;
}

/* ------------------------------------------------------------------ G2-103 */
const GR = zonder(items(S.groepje).filter((x) => x.w !== x.g), 'haai kooi groei leeuw nieuw'), GRL = items(S.groepjeLang);
function groepjes({ level, v }, rng) {
  let h = ''; const cut = (x) => { const i = x.w.indexOf(x.g); return wis(x.w, i, i + x.g.length); };
  const TEGEN = { aai: ['ooi', 'oei'], ooi: ['aai', 'oei'], oei: ['ooi', 'aai'], eeuw: ['ieuw', 'uw'], ieuw: ['eeuw', 'uw'], uw: ['eeuw', 'ieuw'] };
  if (level === 1) {
    const l = even(rng, GR.filter((x) => x.w !== 'opnieuw' && x.w !== x.g && x.w.length < 8), 6, v, 'g1');
    h += regel(['Je hoort aan het eind een j, maar je schrijft een i: aai, ooi, oei.', 'In eeuw en ieuw hoor je de u bijna niet, maar je schrijft hem wel.']);
    h += gapPick(rng, l, 'Welk groepje hoort in het woord? Omcirkel.', cut, (x) => [x.g, TEGEN[x.g][v % 2]], { calc: 'groep' });
    h += X.sec('Schrijf de zes woorden op.', () => { X.pushKey('2a', l.map((x) => x.w).join(', ')); return X.grid(l.map((x, i) => X.row(numDot(i + 1) + line1(H2 - 30, x.w, 50), 6)), 2, 5); });
  } else if (level === 2) {
    const l = even(rng, GR, 12, v, 'g2');
    h += woorden(['aai', 'ooi', 'oei', 'eeuw', 'ieuw', 'uw'], 'De zes groepjes:', { gap: 30 });
    h += writeWords(l, 'Welk woord is het? Schrijf het op.', { h: 60, cw: 160 });
    h += X.sec('Kijk na. Welk groepje vind je lastig? Schrijf er nog een woord mee.', () => LN(1, 50));
  } else {
    const l = even(rng, GRL, 6, v, 'g3a'), k = even(rng, GR.filter((x) => x.c), 6, v, 'g3b');
    h += writeWords(mix(rng, l.concat(k)), 'Welk woord hoort in de zin? Schrijf het op.', { h: 60, cw: 162 });
    h += schrijfZin('Schrijf twee zinnen. Gebruik in elke zin een woord met eeuw, ieuw of uw.', 2);
  }
  X.note('Zes vaste groepjes: aai, ooi, oei, eeuw, ieuw, uw. Lees elke zin bij de plaatjes en gaten voor met het goede woord: het kind hoeft niet te raden.'); return h;
}

/* ------------------------------------------------------------------ G2-104 */
const CH = zonder(items(S.cht), 'lucht nacht zacht');
function cht({ level, v }, rng) {
  let h = ''; const cut = (x) => { const i = x.w.length - x.g.length; return wis(x.w, i, x.w.length); };
  const RG = ['Hoor je “gt” na een korte klank? Dan schrijf je cht: nacht, lucht.', 'Maar: hij ligt, hij legt, hij zegt. Die horen bij liggen, leggen en zeggen.'];
  if (level === 1) {
    const l = even(rng, CH.filter((x) => x.g === 'cht'), 6, v, 'c1');
    h += regel(RG[0]);
    h += gapWords(l, 'Zeg het woord. Schrijf cht in het hokje.', cut, { h: 70, calc: 'cht' });
    h += X.sec('Schrijf de woorden over. Zet een streep onder cht.', () => { X.pushKey('2a', l.map((x) => x.w).join(', ')); return X.grid(l.map((x, i) => X.row(numDot(i + 1) + line1(H2 - 30, x.w, 50), 6)), 2, 5); });
    h += X.sec('Deze drie onthoud je. Lees ze en schrijf er een zin mee.', () => woorden(['hij ligt', 'zij legt', 'hij zegt'], '', { fs: 20, gap: 70 }) + LN(1, 50));
  } else if (level === 2) {
    const g = ['ligt', 'legt', 'zegt'], c = even(rng, CH.filter((x) => x.g === 'cht'), 5, v, 'c2');
    h += regel(RG);
    h += sortWords(rng, { 'met cht': c.map((x) => x.w), 'met gt': g }, 'Schrijf elk woord in het goede vak.', { h: 41 });
    const u = used(c), k = even(rng, CH.filter((x) => x.g === 'cht'), 4, v + 1, 'c2b', { skip: u }), z = X.deal(CH.filter((x) => x.g === 'gt'), 2, v, 'c2g', 1);
    h += gapWords(mix(rng, k.concat(z)), 'cht of gt? Maak het woord af.', cut, { h: 64, calc: 'cht' });
  } else {
    const a = X.deal(S.chtZin.filter((r) => r[1] === 'cht' && !/ (na|za)…/.test(r[0])), 3, v, 'c3a'), b = X.deal(S.chtZin.filter((r) => r[1] === 'gt'), 3, v, 'c3b'), l = X.unpat(rng, a.concat(b), (r) => r[1] === 'cht'), pos = X.positions(rng, 6, 2);
    h += regel(RG);
    h += X.sec('Schrijf cht of gt. Waarom? Omcirkel.', () => l.map((r, i) => { const [p, q] = r[0].split('…'), why = r[1] === 'cht' ? 'korte klank' : 'liggen, leggen, zeggen', ot = r[1] === 'cht' ? 'liggen, leggen, zeggen' : 'korte klank'; return rowCard(i, spread(`<div style="display:flex;align-items:center;gap:2px">${X.t(p, 18, { read: false })}${X.ans(r[1], { w: 54, h: 34, calc: 'chtzin:' + r[0] })}${q ? X.t(q.replace(/^ /, ''), 18, { read: false, style: /^ /.test(q) ? 'margin-left:6px' : '' }) : ''}</div>` + wpick(rng, why, [ot], pos[i], { fs: 15, h: 30, minW: 40, pad: 8, gap: 6, calc: 'waarom:' + r[1] })), 50); }).join(''));
    h += dictee(even(rng, CH.filter((x) => x.g === 'cht'), 4, v, 'c3d', { skip: vrij(h) }));
    h += schrijfZin('Schrijf een zin met “ligt” of “zegt” en een woord met cht.', 1);
  }
  X.note('De regel geldt na een korte klank (a, e, i, o, u). Een lange klank krijgt gt: hij vraagt, hij zaagt. Dat komt later.'); return h;
}

/* ------------------------------------------------------------------ G2-105 */
const EI = zonder(items(S.eind), 'oma auto nu zee');
function eind({ level, v }, rng) {
  let h = ''; const cut = (x) => wis(x.w, x.w.length - x.g.length, x.w.length), dub = { a: 'aa', o: 'oo', u: 'uu', ee: 'e' };
  const RG = ['Hoor je aan het eind aa, oo of uu? Schrijf één letter: oma, auto, nu.', 'Hoor je ee? Dan schrijf je ook ee: zee. Met één e lees je “ze”.'];
  h += regel(RG);
  if (level === 1) {
    const l = even(rng, EI.filter((x) => x.w !== x.g), 6, v, 'e1');
    h += gapPick(rng, l, 'Hoe schrijf je het eind van het woord? Omcirkel.', cut, (x) => [x.g, dub[x.g]], { calc: 'eind', h: 80 });
    h += X.sec('Schrijf de zes woorden op.', () => { X.pushKey('2a', l.map((x) => x.w).join(', ')); return X.grid(l.map((x, i) => X.row(numDot(i + 1) + line1(H2 - 30, x.w, 52), 6)), 2, 6); });
  } else if (level === 2) {
    const l = even(rng, EI.filter((x) => x.w !== x.g), 10, v, 'e2');
    h += gapWords(l, 'Maak het woord af. Denk aan het eind.', cut, { h: 64, calc: 'eind' });
    h += dictee(even(rng, EI.filter((x) => x.c), 4, v + 1, 'e2d', { skip: vrij(h, l) }));
  } else {
    const l = even(rng, EI.filter((x) => x.c), 10, v, 'e3');
    h += writeWords(l, 'Welk woord hoort in de zin? Schrijf het op.', { h: 60, cw: 162 });
    h += X.sec('Waarom schrijf je “zee” met ee en niet met e? Vertel het in je eigen woorden.', () => LN(2, 50));
  }
  X.note('Het gaat om de laatste klank van het woord. In het midden schrijf je de lange klank met twee letters: maan, boot, muur.'); return h;
}

/* ------------------------------------------------------------------ G2-106 to G2-109: klankgroepen */
const pr = (s) => { const [a, b] = s.split(' '); return { w: a, m: b.replace('-', ''), cut: b }; };
const LANG = S.lang.paar.map(pr), KORT = S.kort.paar.map(pr), wd = (s) => { const [a, b] = s.split(' '); return { w: a, m: a, cut: b }; };
const LANGW = S.lang.woord.map(wd), KORTW = S.kort.woord.map(wd), DICHT = S.dicht.map(wd), TWEE = S.twee.map(wd);
const CAT = { lang: 'lange klank', kort: 'korte klank', dicht: 'medeklinker', twee: 'twee letters, één klank' };
/** as it sounds: ka-tten, bo-men, win-ter */
const hoor = (x) => { const [a, b] = x.cut.split('-'); return a.slice(-1) === b[0] && !/[aeiou]/.test(b[0]) ? `${a.slice(0, -1)}-${b[0]}${b}` : x.cut; };
function klankgroep({ level, v }, rng) {
  let h = ''; const pic = (l) => zonder(l, 'water boom kat raam bus winter').filter((x) => P[x.w]); // the picture of water is a bottle
  const rij = (l, opts, title, hh, showWord) => { const pos = X.positions(rng, l.length, opts.length); if (!showWord) X.names(l.map((x) => (x.m === x.w ? x.w : `${x.w}, ${x.m}`))); return X.sec(title, () => { X.readAloud('Zeg het woord, daarna in klankgroepen, zoals je het hoort', l.map((x, i) => `${showWord ? '' : ''}${x.m}: ${hoor(x)}`).join(' · ')); const three = opts.length > 2, vak = (f) => (three ? l.map((x, i) => rowCard(i, f(x, i), hh)).join('') : cards(l, f, { h: hh })); return vak((x, i) => { const o = X.place(rng, CAT[x.g], opts.filter((g) => g !== x.g).map((g) => CAT[g]), pos[i]); const pk = X.pick(o.opts, o.right, { fs: 15.5, h: 32, minW: 40, pad: 8, gap: 5, keyText: `${x.m}: ${CAT[x.g]}`, calc: 'klankgroep:' + x.cut, ...(three ? { fs: 17, pad: 12, gap: 12 } : { style: 'width:226px;justify-content:flex-end' }) }); return spread((showWord ? X.t(x.m, 19) : `<div style="display:flex;gap:2px">${pc(x.w, opts.length > 2 ? 48 : 40)}${x.m !== x.w && opts.length < 3 ? pc(x.w, 40) : ''}</div>`) + pk); }); }); };
  if (level === 1) {
    const l = X.unpat(rng, X.deal(pic(LANG), 3, v, 'k1a').map((x) => ({ ...x, g: 'lang' })).concat(X.deal(pic(KORT), 3, v, 'k1b').map((x) => ({ ...x, g: 'kort' }))), (x) => x.g === 'lang');
    h += regel(['Zeg het woord in stukjes: bo-men, ka-tten.', 'Luister naar het eind van het eerste stukje: bo … , ka …']);
    h += X.sec('Klap mee en zeg de woorden na.', () => { X.readAloud('Klap bij elk stukje', 'bo-men · ka-tten · ra-men · bu-ssen'); return X.cream(X.row(['één klap: raam', 'twee klappen: ra-men'].map((s) => X.t(s, 19)).join(''), 60), W, 46, 'justify-content:center;'); });
    h += rij(l, ['lang', 'kort'], 'Zeg het woord voor meer dan één in stukjes. Hoe eindigt het eerste stukje?', 96);
    h += X.sec('Teken iets met een lange klank en iets met een korte klank.', () => X.drawRow(['een lange klank, zoals in bo-men', 'een korte klank, zoals in ka-tten'], 130));
  } else if (level === 2) {
    const l0 = X.deal(pic(LANGW), 3, v, 'k2a').map((x) => ({ ...x, g: 'lang' })).concat(X.deal(pic(KORTW), 2, v, 'k2b').map((x) => ({ ...x, g: 'kort' })), X.deal(pic(DICHT), 3, v, 'k2c').map((x) => ({ ...x, g: 'dicht' })));
    let l = l0; for (let k = 0; k < 40; k++) { l = rng.shuffle(l0.slice()); if (!l.some((x, i) => i && i > 1 && x.g === l[i - 1].g && x.g === l[i - 2].g)) break; }
    h += regel(['Zeg het woord in stukjes. Wat hoor je aan het eind van het eerste stukje?', 'bo-men: lange klank · ka-tten: korte klank · win-ter: medeklinker']);
    h += rij(l, ['lang', 'kort', 'dicht'], 'Luister naar het woord. Hoe eindigt het eerste stukje? Omcirkel.', 56);
    h += X.sec('Bedenk zelf een woord van twee stukjes. Zeg het in stukjes tegen je maatje.', () => LN(1, 50));
  } else {
    const all = { lang: X.deal(zonder(LANGW, 'lopen'), 3, v, 'k3a'), kort: X.deal(zonder(KORTW, 'bakken'), 3, v, 'k3b'), dicht: X.deal(zonder(DICHT, 'winter'), 3, v, 'k3c'), twee: X.deal(zonder(TWEE, 'boeken'), 3, v, 'k3d') };
    const l0 = Object.entries(all).flatMap(([g, q]) => q.map((x) => ({ ...x, g }))); const l = rng.shuffle(l0);
    h += regel(['lo-pen: lange klank · ba-kken: korte klank · win-ter: medeklinker', 'boe-ken: twee letters, één klank (oe, ui, eu, ei, ie …)']);
    h += X.sec('Luister naar elk woord. Schrijf het in het goede vak.', () => { X.readAloud('Zeg elk woord in klankgroepen, zoals je het hoort', l.map((x) => hoor(x)).join(' · ')); const gs = Object.keys(all); gs.forEach((g, i) => X.pushKey(`1${'abcd'[i]}`, `${CAT[g]}: ${all[g].map((x) => x.w).join(', ')}`)); return X.cream(`<div style="display:flex;flex-wrap:wrap;gap:4px 24px;width:${W - 32}px">${l.map((x) => X.t(x.w, 19)).join('')}</div>`, W, 66, 'padding:0 16px;') + X.grid(gs.map((g) => X.card(X.col(X.t(CAT[g], 17, { style: `color:${T.teal}` }) + X.lines(3, { w: H2 - 28, h: 46, gap: 1 }), 3), H2, 184, 'padding:6px 14px;', ` data-nl-sort="${g}:${all[g].map((x) => x.w).join(',')}"`)), 2, 9); });
    h += X.sec('Schrijf bij twee vakken zelf nog een woord.', () => X.row(line1(H2, '') + line1(H2, ''), 10).replace(/ data-nl-write=""/g, ''));
  }
  X.note('Een klankgroep is wat je hoort: ka-tten. Een lettergreep is hoe je het woord afbreekt: kat-ten. Hier gaat het alleen om het horen. Zeg de woorden rustig voor; de spelling komt in de volgende lessen.'); return h;
}
function open({ level, v }, rng) { return verdeel({ level, v }, rng, 'lang'); }
function dubbel({ level, v }, rng) { return verdeel({ level, v }, rng, 'kort'); }
function verdeel({ level, v }, rng, g) {
  let h = ''; const L = g === 'lang', PR = zonder(L ? LANG : KORT, 'raam boom muur kat sok bus'), WD = L ? LANGW : KORTW, pic = PR.filter((x) => P[x.w]), F = (L ? S.foutLang : S.foutKort).filter((r) => !/^(ramen|bomen|muren|katten|sokken|bussen)$/.test(r[2]));
  const RG = L ? ['Hoor je aan het eind van een klankgroep een lange klank? Schrijf één letter.', 'raam: ra-men, dus ramen · boom: bo-men, dus bomen'] : ['Hoor je aan het eind van een klankgroep een korte klank?', 'Dan schrijf je twee keer dezelfde medeklinker: ka-tten, dus katten.'];
  const cut = (m, cutS) => { const [a, b] = cutS.split('-'); return L ? [a.slice(0, -1), a.slice(-1), b] : [a.slice(0, -1), a.slice(-1) + b[0], b.slice(1)]; };
  h += regel(RG);
  if (level === 1) {
    const l = X.deal(pic, 6, v, 'o1' + g), pos = X.positions(rng, 6, 2);
    X.names(l.map((x) => `${x.w}, ${x.m}`));
    h += X.sec(L ? 'Eén of twee letters? Omcirkel.' : 'Eén of twee medeklinkers? Omcirkel.', () => cards(l, (x, i) => { const [a, k, b] = cut(x.m, x.cut), q = X.place(rng, k, [L ? k + k : k[0]], pos[i]); return spread(X.row(pc(x.w, 46) + pc(x.w, 46), 0) + X.col(X.t(`${x.w} – ${a}__${b}`, 19, { read: false }) + X.pick(q.opts, q.right, { fs: 18, h: 32, minW: 48, pad: 5, gap: 8, read: false, keyText: `${k} (${x.m})`, calc: 'meer:' + x.w }), 4, 'align-items:flex-end')); }, { h: 82 }));
    h += X.sec('Schrijf de zes woorden voor meer dan één.', () => { X.pushKey('2a', l.map((x) => x.m).join(', ')); return X.grid(l.map((x) => X.row(X.t(x.w, 18, { style: 'width:64px' }) + line1(H2 - 76, x.m, 50), 8)), 2, 6); });
  } else if (level === 2) {
    const l = X.deal(PR, 10, v, 'o2' + g); X.names(l.filter((x) => P[x.w]).map((x) => x.w));
    h += X.sec('Schrijf het woord voor meer dan één.', () => cards(l, (x, i) => { X.pushKey(`1${'abcdefghij'[i]}`, x.m); return spread(X.row((P[x.w] ? pc(x.w, 44) : '') + X.t(x.w, 19) + arrow, 8) + line1(P[x.w] ? 164 : 196, x.m, 48)); }, { h: 64 }));
    h += herstel(X.deal(F, 2, v, 'o2f' + g, 2), 'In elke zin is één woord fout. Schrijf het goed.');
    h += schrijfZin('Schrijf een zin met een woord van dit blad.', 1);
  } else {
    const a = X.deal(PR, 3, v, 'o3a' + g), b = X.deal(WD, 5, v, 'o3b' + g), l = mix(rng, a.map((x) => x.m).concat(b.map((x) => x.w)));
    h += X.sec('Luister. Zeg het woord in klankgroepen. Schrijf het op.', () => { X.readAloud('Dictee. Zeg het woord gewoon; het kind verdeelt het zelf', l.map((w, i) => `${i + 1}. ${w}`).join('   ')); X.pushKey('1a', l.map((w, i) => `${i + 1} ${w}`).join(', ')); return X.grid(l.map((w, i) => X.row(numDot(i + 1) + line1(H2 - 30, w, 52), 6)), 2, 5); });
    h += herstel(X.deal(F, 3, v, 'o3f' + g, 3), 'In elke zin is één woord fout. Schrijf het goed.');
    h += X.sec('Schrijf twee zinnen met woorden van deze regel.', () => LN(2, 50));
  }
  X.note(L ? 'Bij ee geldt de regel binnen een woord ook: been, benen. Alleen aan het eind van een woord blijft ee staan: zee.' : 'De klank na een korte klank hoor je maar één keer; toch schrijf je de medeklinker twee keer. Woorden met twee letters voor één klank (boeken) krijgen nooit een dubbele medeklinker.'); return h;
}
function kiesgroep({ level, v }, rng) {
  let h = '';
  const RG = ['Lange klank aan het eind van de klankgroep: één klinker (ma-nen, manen).', 'Korte klank: twee medeklinkers (ma-nnen, mannen).'];
  if (level === 1) {
    const PP = S.plaatparen.filter((r) => P[r[2]] && r[0] !== 'manen'), l = X.deal(PP, 6, v, 'plp', 5), pos = X.positions(rng, 6, 2); X.names(l.map((r) => `${r[2]}, ${r[0]}`));
    h += regel(RG);
    h += X.sec('Lees de twee woorden. Welk woord hoort bij het plaatje? Omcirkel.', () => cards(l, (r, i) => spread(X.row(pc(r[2], 46) + pc(r[2], 46), 0) + wpick(rng, r[0], [r[1]], pos[i], { fs: 18, h: 36, minW: 62, pad: 8, gap: 7, calc: 'plaatpaar:' + r[2] })), { h: 74 }));
    h += X.sec('Schrijf de zes woorden op die je hebt gekozen.', () => { X.pushKey('2a', l.map((r) => r[0]).join(', ')); return X.grid(l.map((r, i) => X.row(numDot(i + 1) + line1(H2 - 30, r[0], 50), 6)), 2, 5); });
    h += X.sec('Vertel aan je maatje waarom je zo schrijft. Kleur elke keer een rondje.', () => X.cream(K.again(4, 'Verteld:'), W, 48, 'justify-content:center;'));
  } else if (level === 2) {
    const n = 8, l = X.deal(S.paren.filter((r) => r[0] !== 'manen'), n, v, 'p2', 5), pos = X.positions(rng, n, 2), side = X.positions(rng, n, 2);
    h += regel(RG);
    h += X.sec('Lees de zin. Welk woord past? Omcirkel.', () => l.map((r, i) => { const k = side[i]; return rowCard(i, spread(X.t(r[2 + k].replace(/…$/, '….').replace('…', '_____'), 17.5) + wpick(rng, r[k], [r[1 - k]], pos[i], { fs: 17, h: 34, minW: 60, pad: 8, gap: 7, calc: 'paar:' + r[2 + k] })), 50); }).join(''), { gap: 5 });
    h += X.sec('Kies een paar van dit blad. Schrijf met elk woord een zin.', () => LN(2, 50));
  } else {
    const f = X.nth(S.fout, v), mis = f.z.flatMap((s) => [...s.matchAll(/\{([^=]+)=([^}]+)\}/g)].map((m) => [m[1], m[2]]));
    h += K.verhaal(f.t, f.z.map((s) => s.replace(/\{([^=]+)=[^}]+\}/g, '$1')), { numbers: false, fs: 19, lh: 34 }).replace(/ data-nl-read="1"/g, '');
    h += X.sec(`In de tekst staan ${['nul', 'één', 'twee', 'drie', 'vier', 'vijf', 'zes'][mis.length]} fouten. Zet er een streep onder. Schrijf elk woord goed op.`, () => X.grid(mis.map((m, i) => X.row(numDot(i + 1) + X.ans(m[1], { w: H2 - 40, h: 50, write: m[1], calc: 'herstel:' + m[0], keyText: `${m[0]} → ${m[1]}` }), 8)), 2, 7));
    h += X.sec('Maak de regel af in je eigen woorden.', () => ['Je schrijft één klinker als', 'Je schrijft twee medeklinkers als'].map((s) => X.col(X.t(s, 18) + LN(1, 50), 1)).join(''));
  }
  X.note('Laat het kind elk woord hardop in klankgroepen zeggen voordat het kiest. De woorden zonder betekenis bij de plaatjes (zoals “panen”) laten zien wat je leest als de regel niet klopt.'); return h;
}
/* ------------------------------------------------------------------ G2-110 */
function zinnen({ level, v }, rng) {
  let h = ''; const kijk = X.cream(X.row(['Luister naar de zin.', 'Zeg de zin na.', 'Schrijf de zin.', 'Kijk na met een kleur.'].map((s, i) => X.row(numDot(i + 1) + X.t(s, 16), 2)).join(''), 14), W, 42, 'justify-content:center;');
  h += kijk;
  if (level === 1) {
    const l = X.deal(S.dictee.kort, 6, v, 'z1').map((s) => s.split('|'));
    h += X.sec('Luister. Schrijf het woord dat ontbreekt.', () => { X.readAloud('Lees elke zin twee keer voor', l.map(([s], i) => `${'abcdefgh'[i]}) ${s}`).join('\n')); return l.map(([s, w], i) => { const [a, b] = s.split(new RegExp(`(?<![a-z])${w}(?![a-z])`)); return rowCard(i, `<div style="display:flex;align-items:center;gap:8px">${a.trim() ? X.t(a.trim(), 19, { read: false }) : ''}${X.lines(1, { w: 190, h: 50, write: w })}${b.trim() ? X.t(b.trim(), 19, { read: false }) : ''}</div>`, 62); }).join(''); });
    l.forEach(([, w], i) => X.pushKey(`1${'abcdefgh'[i]}`, w));
    h += X.sec('Zeg de zes woorden in klankgroepen. Schrijf ze op in het goede vak.', () => { const lg = l.filter(([, w]) => !/(.)\1/.test(w.replace(/[aeiou]{2}/g, ''))).map((x) => x[1]), kt = l.map((x) => x[1]).filter((w) => !lg.includes(w)); X.pushKey('2a', `lange klank: ${lg.join(', ') || 'geen'}`); X.pushKey('2b', `korte klank: ${kt.join(', ') || 'geen'}`); return X.row([['lange klank', lg], ['korte klank', kt]].map(([g, q]) => X.card(X.col(X.t(g, 17, { style: `color:${T.teal}` }) + X.lines(3, { w: H2 - 28, h: 42, gap: 1 }), 2), H2, 162, 'padding:4px 14px;', ` data-nl-sort="${g}:${q.join(',')}"`)).join(''), 10); });
  } else if (level === 2) {
    const l = X.deal(S.dictee.kort.map((s) => s.split('|')[0]), 5, v + 2, 'z2');
    h += dicteeZin(l, 'Luister en schrijf de zin op.', { h: 58, gap: 10 });
    h += X.sec('Kijk na. Welk woord vond je moeilijk? Schrijf het nog twee keer.', () => X.row(line1(H2, '') + line1(H2, ''), 10).replace(/ data-nl-write=""/g, ''));
    h += X.sec('Hoeveel zinnen zijn goed? Kleur evenveel rondjes.', () => X.cream(K.again(5, 'Goed:'), W, 50, 'justify-content:center;'));
  } else {
    const l = X.deal(S.dictee.lang, 6, v, 'z3', 3);
    h += dicteeZin(l, 'Luister en schrijf de zin op.', { h: 56, gap: 6 });
    h += X.sec('Bedenk zelf een dicteezin voor je maatje. Denk aan de klankgroepen.', () => LN(1, 54));
    h += X.sec('Lees jouw zin voor. Kijk samen na wat je maatje schrijft.', () => X.cream(X.row([X.small('Mijn maatje:'), LN(1, 40, 260), X.small('Wij hebben nagekeken:'), K.again(1, '')].join(''), 10), W, 54, 'padding:0 14px;'));
  }
  X.note('Zeg de zin in één keer, laat hem nazeggen en geef hem dan in stukjes. Laat de fouten bespreken met de regel: welke klank hoor je aan het eind van de klankgroep?'); return h;
}

/* ------------------------------------------------------------------ G2-111 */
const AO = items({ au: S.auou.au, ou: S.auou.ou });
function auou({ level, v }, rng) {
  let h = ''; const cut = (x) => { const i = x.w.indexOf(x.g); return wis(x.w, i, i + 2); };
  h += regel('Je hoort geen verschil tussen au en ou. Je onthoudt welke woorden au hebben.');
  if (level === 1) {
    const l = even(rng, AO.filter((x) => x.w.length < 7), 8, v, 'a1');
    h += X.sec('Lees eerst alle woorden samen. Kijk goed naar au en ou.', () => woorden(mix(rng, l.map((x) => x.w)), '', { gap: 18, fs: 18 }));
    h += gapPick(rng, l, 'Welke letters horen in het woord? Omcirkel. Kijk na in de rij hierboven.', cut, () => ['au', 'ou'], { calc: 'auou', h: 76 });
    h += X.sec('Kies een woord dat je lastig vindt. Schrijf het en maak er een tekening bij.', () => X.row(X.lines(2, { w: 300, h: 56 }) + `<div data-lc-open="1">${K.A.H2 ? X.K.drawBox(W - 312, 116, '') : ''}</div>`, 12));
  } else if (level === 2) {
    const l = even(rng, AO, 14, v, 'a2'), g = (k) => l.filter((x) => x.g === k).map((x) => x.w);
    h += sortWords(rng, { 'woorden met au': g('au'), 'woorden met ou': g('ou') }, 'Maak twee woordmuren. Schrijf elk woord in het goede vak.', { h: 41 });
    { const q = [['au', S.auou.rijm.au[0]], ['ou', S.auou.rijm.ou[v % 2]]].map(([k, r]) => [r.split(', '), k]); h += X.sec('Zoek bij elk woord twee rijmwoorden. Kijk goed: au of ou?', () => q.map(([r, k], i) => { const a = r[v % r.length], b = r.filter((x) => x !== a); X.pushKey(`2${'ab'[i]}`, `rijmt op ${a}: ${b.join(', ')}`); return X.row(X.t(a, 20, { style: `width:96px;color:${T.teal}` }) + LN(1, 50, 280) + LN(1, 50, 280), 9); }).join('')); }
    h += X.sec('Lees je woordmuren. Draai het blad om. Schrijf op wat je nog weet.', () => X.cream(X.row([X.small('Zo veel woorden wist ik nog met au:'), openBox(), X.small('en met ou:'), openBox()].join(''), 12), W, 48, 'justify-content:center;'));
  } else {
    const l = X.deal(S.auou.verhaal.au, 3, v, 'a3a').concat(X.deal(S.auou.verhaal.ou, 4, v, 'a3b'));
    h += X.sec('Schrijf een klein verhaal. Gebruik minstens vier van deze woorden.', () => woorden(mix(rng, l), '', { gap: 24, fs: 19 }) + LN(6, 48));
    h += dictee(even(rng, AO, 6, v, 'a3d', { skip: vrij(h) }).map((x) => ({ ...x, c: x.c || S.auou.zin[x.w] })), 'Dictee: luister naar het woord. Denk na: au of ou?');
  }
  X.note('Au en ou zijn weetwoorden: geef ze nooit alleen op gehoor. Laat het kind bij een lastig woord een plaatje bedenken waarin de letters zitten, bijvoorbeeld een touw met een o en een u.' + (level === 2 ? ' Bij het rijmen ook goed: nauw, rauw, kauw (bij au) en jouw, bouw, rouw (bij ou).' : '')); return h;
}
const openBox = () => `<span data-dk-box data-lc-open="1" style="display:block;width:44px;height:36px;border:2px solid ${T.ink};border-radius:7px;box-sizing:border-box;background:#FFFFFF"></span>`;

/* ------------------------------------------------------------------ G2-112 */
const VO = zonder(items(S.voor), 'begin geluk verhaal tevreden');
function voorstuk({ level, v }, rng) {
  let h = ''; const cut = (x) => wis(x.w, 0, x.g.length), B1 = VO.filter((x) => ['be', 'ge'].includes(x.g)), B2 = VO.filter((x) => ['be', 'ge', 'ver'].includes(x.g));
  h += regel(level === 1 ? 'Je hoort “bu” en “gu”, maar je schrijft be en ge: begin, geluk.' : 'Je hoort een u, maar je schrijft een e: begin, geluk, verhaal, tevreden.');
  if (level === 1) {
    const l = even(rng, B1.filter((x) => x.w.length < 9), 6, v, 'b1');
    h += gapPick(rng, l, 'Wat hoor je vooraan? Omcirkel be of ge.', cut, () => ['be', 'ge'], { calc: 'voorstuk', h: 80 });
    h += X.sec('Schrijf de zes woorden op. Zet een streep onder be of ge.', () => { X.pushKey('2a', l.map((x) => x.w).join(', ')); return X.grid(l.map((x, i) => X.row(numDot(i + 1) + line1(H2 - 30, x.w, 52), 6)), 2, 6); });
  } else if (level === 2) {
    const l = even(rng, B2, 10, v, 'b2');
    h += gapWords(l, 'Welk stukje hoort vooraan? Schrijf be, ge of ver.', cut, { h: 64, calc: 'voorstuk' });
    h += dictee(even(rng, B2.filter((x) => x.c), 4, v + 1, 'b2d', { skip: vrij(h, l) }));
  } else {
    const l = even(rng, VO.filter((x) => x.c), 10, v, 'b3');
    h += woorden(['be', 'ge', 'ver', 'te', 'ont'], 'Deze stukjes staan vooraan:', { gap: 34 });
    h += writeWords(l, 'Welk woord hoort in de zin? Schrijf het op.', { h: 60, cw: 160 });
    h += schrijfZin('Schrijf een zin met twee woorden die met be, ge, ver, te of ont beginnen.', 1);
  }
  X.note('De e in be-, ge-, ver- en te- is een doffe e: het kind hoort een u. Laat het stukje steeds als één blokje opschrijven.'); return h;
}

/* ------------------------------------------------------------------ G2-113 */
const KJ = zonder(Object.entries(S.klein).filter(([g]) => g !== 'zin').flatMap(([g, l]) => l.map((w) => ({ w, g, k: w + g }))), 'huis stoel voet paard');
const HETW = ['boek', 'nest', 'hert', 'ei'];
function klein({ level, v }, rng) {
  let h = '';
  h += regel(['Je hoort “ju” of “tju”, maar je schrijft je of tje: huisje, stoeltje.', 'Eindigt het woord op t of d? Dan komt er alleen je achter: voetje, paardje.', 'Voor een klein woord staat altijd het.']);
  const pic = KJ.filter((x) => P[x.w]);
  if (level === 1) {
    const l = even(rng, pic, 6, v, 'j1'), pos = X.positions(rng, 6, 2); X.names(l.map((x) => x.w));
    h += X.sec('Maak het klein. Komt er je of tje achter? Omcirkel.', () => cards(l, (x, i) => { const q = X.place(rng, x.g, [x.g === 'je' ? 'tje' : 'je'], pos[i]); return spread(X.row(pc(x.w, 60) + pc(x.w, 40), 2) + X.col(X.t(`${x.w}__`, 20, { read: false }) + X.pick(q.opts, q.right, { fs: 18, h: 32, minW: 48, pad: 6, gap: 8, read: false, keyText: `${x.g} (${x.k})`, calc: 'klein:' + x.w }), 4, 'align-items:flex-end')); }, { h: 82 }));
    h += X.sec('Schrijf de zes kleine woorden op, met “het” ervoor.', () => { X.pushKey('2a', l.map((x) => 'het ' + x.k).join(', ')); return X.grid(l.map((x, i) => X.row(numDot(i + 1) + line1(H2 - 30, 'het ' + x.k, 50), 6)), 2, 5); });
  } else if (level === 2) {
    const l = even(rng, KJ, 12, v, 'j2'), g = (k) => l.filter((x) => x.g === k);
    h += X.sec('Maak elk woord klein. Schrijf het in het goede vak.', () => { ['je', 'tje'].forEach((k, i) => X.pushKey(`1${'ab'[i]}`, `${k}: ${g(k).map((x) => x.k).join(', ')}`)); return X.cream(`<div style="display:flex;flex-wrap:wrap;gap:4px 26px;width:${W - 32}px">${l.map((x) => X.t(x.w, 19)).join('')}</div>`, W, 66, 'padding:0 16px;') + X.row(['je', 'tje'].map((k) => X.card(X.col(X.t(`met ${k}`, 18, { style: `color:${T.teal}` }) + X.lines(6, { w: H2 - 28, h: 50, gap: 1 }), 3), H2, 346, 'padding:6px 14px;', ` data-nl-sort="klein ${k}:${g(k).map((x) => x.k).join(',')}"`)).join(''), 10); });
    const pat = K.patroon([2, 1], v), z = X.deal(KJ.filter((x) => !l.includes(x)), 3, v, 'j2z').map((x, i) => (pat[i] ? { w: x.k, a: 'het' } : { w: x.w, a: HETW.includes(x.w) ? 'het' : 'de' })), pos = X.positions(rng, 3, 2);
    h += X.sec('Zeg je de of het? Omcirkel.', () => X.row(z.map((x, i) => X.card(X.row(wpick(rng, x.a, [x.a === 'het' ? 'de' : 'het'], pos[i], { fs: 17, h: 32, minW: 38, pad: 6, gap: 5, calc: 'lidklein:' + x.w, keyText: `${x.a} ${x.w}` }) + X.t(x.w, 18), 8), 218, 50, 'justify-content:center;')).join(''), 10));
  } else {
    const l = X.deal(S.klein.zin, 5, v, 'j3', 3);
    h += X.sec('Maak alles klein. Schrijf de hele zin op.', () => l.map((r, i) => { X.pushKey(`1${'abcde'[i]}`, r[1]); return X.col(X.row(X.num(i) + X.t(r[0], 19), 10) + line1(W, r[1], 54), 1); }).join(''));
    h += X.sec('Schrijf zelf een zin over een heel klein dier in een klein huis.', () => LN(1, 52));
  }
  X.note('Eindigt het woord al op een t of d? Dan komt er alleen je achter: voetje, paardje. Je hoort dan wel “tju”. Op dit blad staan alleen woorden met je en tje. Woorden als boompje, ballonnetje en koninkje komen in groep 5.'); return h;
}

/* ------------------------------------------------------------------ G2-114 */
const MV = zonder([...S.meer.en.map((s) => ({ ...pr(s), g: 'en' })), ...S.meer.s.map((s) => ({ ...pr(s), g: 's' }))], 'boek tafel meisje sleutel');
function meervoud({ level, v }, rng) {
  let h = '';
  h += regel(['Meer dan één? Meestal komt er en achter: boeken.', 'Woorden op el, em, er, en en je krijgen meestal een s: tafels, meisjes.']);
  if (level === 1) {
    const l = even(rng, MV.filter((x) => P[x.w] && x.m === x.w + x.g), 8, v, 'm1'), pos = X.positions(rng, 8, 2); X.names(l.map((x) => `${x.w}, ${x.m}`));
    h += X.sec('Meer dan één: komt er en of s achter? Omcirkel.', () => cards(l, (x, i) => { const q = X.place(rng, x.g, [x.g === 'en' ? 's' : 'en'], pos[i]); return spread(X.row(pc(x.w, 46) + pc(x.w, 46), 0) + X.col(X.t(`${x.w}__`, 20, { read: false }) + X.pick(q.opts, q.right, { fs: 18, h: 32, minW: 48, pad: 6, gap: 8, read: false, keyText: `${x.g} (${x.m})`, calc: 'meervoud:' + x.w }), 3, 'align-items:flex-end')); }, { h: 78 }));
    h += X.sec('Schrijf vier woorden op voor meer dan één.', () => X.grid([0, 1, 2, 3].map((i) => X.row(numDot(i + 1) + LN(1, 48, H2 - 30), 6)), 2, 4));
  } else if (level === 2) {
    const l = even(rng, MV, 12, v, 'm2');
    h += X.sec('Schrijf het woord voor meer dan één.', () => cards(l, (x, i) => { X.pushKey(`1${'abcdefghijkl'[i]}`, x.m); return spread(X.row(X.t(x.w, 19) + arrow, 8) + line1(186, x.m, 48)); }, { h: 62 }));
    h += X.sec('Kies twee woorden. Schrijf er een zin mee over meer dan één.', () => LN(1, 52));
  } else {
    const l = X.deal(S.meer.raar, 6, v, 'm3', 2), z = X.deal(S.meer.zin, 3, v, 'm3z', 3), pos = X.positions(rng, 6, 2); void pos;
    h += X.sec('Deze woorden zijn anders. Schrijf het woord voor meer dan één.', () => cards(l, (x, i) => { X.pushKey(`1${'abcdef'[i]}`, x[1]); return spread(X.row(X.t(x[0], 19) + arrow, 8) + line1(200, x[1], 48)); }, { h: 60 }));
    h += X.sec('Maak er meer dan één van. Let op: ook het werkwoord verandert.', () => z.map((r, i) => { X.pushKey(`2${'abc'[i]}`, r[1]); return X.col(X.row(X.num(i) + X.t(r[0], 19), 10) + line1(W, r[1], 52), 1); }).join(''));
    h += X.sec('Schrijf zelf een zin over meer dan één dier.', () => LN(1, 50));
  }
  X.note('Denk bij boom, raam en kat ook aan de klankgroep: bomen, ramen, katten.' + (level === 3 ? ' Kinderen, eieren, koeien, schepen, steden en glazen zijn onthoudwoorden. Blijft er één boom of één tuin over in de zin? Dat is ook goed.' : ' Sommige woorden mogen op twee manieren, zoals appels en appelen: die staan niet op dit blad.')); return h;
}

const MODES = {
  vfzs: { fn: vfzs, short: 'v of f, z of s vooraan', aim: 'Het kind kiest en schrijft v of f, z of s aan het begin van een woord.', hint: ['Laat het kind een hand op de keel leggen en “vvvis” en “fffiets” zeggen.', 'Hang vier woordkaarten op: vis, fiets, zon, sok. Vergelijk elk nieuw woord daarmee.', 'Laat het kind na het dictee elk woord met v en z nog een keer hardop lezen.'] },
  drie: { fn: drie, short: 'drie medeklinkers bij elkaar', aim: 'Het kind schrijft alle medeklinkers op in woorden als strik en worst.', hint: ['Leg voor elke letter een blokje neer: s, t, r.', 'Zeg het woord langzaam, laat het kind op de vingers tellen.', 'Laat het kind het woord na het schrijven weer in stukjes lezen.'] },
  groepjes: { fn: groepjes, short: 'aai, ooi, oei, eeuw, ieuw, uw', aim: 'Het kind schrijft woorden met aai, ooi, oei, eeuw, ieuw en uw uit het hoofd.', hint: ['Zet een streep onder het groepje.', 'Laat het kind het woord lezen, het blad omdraaien en het woord uit het hoofd schrijven.', 'Zoek de zes groepjes in het leesboek van deze week.'] },
  cht: { fn: cht, short: 'woorden met cht', aim: 'Het kind schrijft cht na een korte klank en onthoudt ligt, legt en zegt.', hint: ['Zeg na elk woord: korte klank, dus cht.', 'Laat het kind bij gt het hele woord zeggen: liggen, leggen, zeggen.', 'Vraag bij elk woord: hoe weet je dat?'] },
  eind: { fn: eind, short: 'een lange klank achteraan', aim: 'Het kind schrijft aan het eind van een woord één a, o of u, maar twee keer e.', hint: ['Lees “ze” en “zee” na elkaar: hoor je het verschil?', 'Laat het kind zelf de regel zeggen.', 'Hang de woorden met ee apart op: zee, thee, twee, nee, mee, idee.'] },
  klankgroep: { fn: klankgroep, short: 'klankgroepen horen', aim: 'Het kind verdeelt een woord in klankgroepen en hoort waar de eerste klankgroep op eindigt.', hint: ['Loop de klankgroepen: bij elk stukje een stap.', 'Laat het kind het eerste stukje lang aanhouden: boooo, ka.', 'Laat twee kinderen elkaar woorden geven en om de beurt verdelen.'] },
  open: { fn: open, short: 'ramen, bomen en muren', aim: 'Het kind schrijft één letter voor een lange klank aan het eind van een klankgroep.', hint: ['Zeg eerst: raam. Dan: ra-men. Hoeveel letters a schrijf je?', 'Laat het kind na elk woord de regel fluisteren.', 'Een fout als “boomen”? Laat het kind bo-men klappen.'] },
  dubbel: { fn: dubbel, short: 'katten, sokken en bussen', aim: 'Het kind schrijft een dubbele medeklinker na een korte klank aan het eind van een klankgroep.', hint: ['Zeg ka-tten. De a is kort: hij heeft twee keer t nodig.', 'Laat het kind de twee gelijke letters kleuren.', 'Een fout als “katen”? Laat het kind voorlezen wat er staat.'] },
  kiesgroep: { fn: kiesgroep, short: 'één klinker of twee medeklinkers', aim: 'Het kind kiest tussen woorden als manen en mannen en legt uit waarom.', hint: ['Lees de twee woorden hardop en laat het verschil horen.', 'Laat het kind de regel zeggen voordat het kiest.', 'Laat het kind elke zin hardop lezen precies zoals hij er staat: dan hoort het de fout.'] },
  zinnen: { fn: zinnen, short: 'zinnendictee', aim: 'Het kind schrijft een zin op die het hoort, denkt aan de klankgroepen en kijkt zelf na.', hint: ['Zeg na de zin nog een keer het ene woord.', 'Laat het kind eerst de zin nazeggen en de woorden tellen.', 'Laat de maatjes elkaars zin met een kleur nakijken.'] },
  auou: { fn: auou, short: 'weetwoorden met au en ou', aim: 'Het kind onthoudt welke woorden met au en welke met ou geschreven worden.', hint: ['Laat het kind bij elk au-woord een kleur kiezen.', 'Hang de twee woordmuren op en vul ze de hele week aan.', 'Laat het kind eerst drie woorden kiezen en er een zin bij zeggen.'] },
  voorstuk: { fn: voorstuk, short: 'be, ge, ver, te en ont', aim: 'Het kind schrijft een e in be-, ge-, ver- en te-, ook al hoort het een u.', hint: ['Zeg het woord “verkeerd”, zoals je het schrijft: bee-gin. Dat helpt bij het onthouden.', 'Schrijf be, ge en ver op kaartjes en leg ze voor de rest van het woord.', 'Laat het kind de woorden met een kleur in stukjes verdelen.'] },
  klein: { fn: klein, short: 'verkleinwoorden met je en tje', aim: 'Het kind maakt een woord klein met je of tje en zet er het voor.', hint: ['Leg iets groots en iets kleins neer: een boek en een boekje.', 'Laat het kind het kleine woord eerst zeggen, dan schrijven.', 'Vraag: wat gebeurt er met het woord “de” in de zin?'] },
  meervoud: { fn: meervoud, short: 'meervoud met en of s', aim: 'Het kind schrijft het meervoud van een woord met en of met s.', hint: ['Zeg steeds: één boek, twee …', 'Laat het kind eerst naar het eind van het woord kijken: el, er, en of je?', 'Oefen de onthoudwoorden als een versje: één kind, twee kinderen.'] },
};
function makeType(def) {
  const M = MODES[def.mode];
  return { id: def.id, slug: def.slug, gradeBand: 'G2', assetClass: 'worksheet', exerciseType: 'spelling-rules', themeAxis: { applicable: false }, onlyLocales: ['nl'], difficulty: { 1: {}, 2: {}, 3: {} }, i18n: def.i18n, skillSentence: def.skillSentence,
    build: (args, ctx) => K.buildPage(def.mode, M, args, ctx), verify: X.verifyAll, levelSetWords: X.levelSetWords };
}
module.exports = { makeType, MODES, hoor };
