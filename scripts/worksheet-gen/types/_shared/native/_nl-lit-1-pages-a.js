/**
 * _nl-lit-1-pages-a.js: the Dutch groep 3 pages of units 1 to 8 that are no letter lessons (Batch nl-lit-1, 2026-12-22):
 * talk rules, pencil grip, first/middle/last klank, letter-word-sentence, letters on the line, word spaces, one letter
 * different, a verse, listening orders, show and tell, asking back, my languages, short and long klank, look-alike klanken,
 * change one klank. Until the lesson on capitals (stap 10) nothing a child reads has a capital.
 */
'use strict';
const X = require('../nl-lit-1-kit.js');
const L = require('./_nl-lit-1-letters.js');
const A = require('../lit-de-1-art.js');
const TP = require('../../../primitives/trace-path.js');
const P = require('../../../data/literacy/nl-lit-1-prent.js');
const LB = require('../../../data/literacy/nl-lit-1-letters.js');
const T0 = require('../../../data/literacy/nl-lit-1-teksten.js');
const { W, T, esc } = X;

/* ------------------------------------------------------------------ small parts, also used by the pages of units 9 to 17 */
const PICS = Object.keys(P), H2 = (W - 10) / 2;
const pc = (w, sz = 56) => X.fig(P[w].p, sz);
const rowCard = (i, inner, h, w = W, style = '') => X.card(X.row((i === null ? '' : X.rowNum(i)) + inner, 12, 'width:100%;' + style), w, h, 'padding:0 12px;');
const svgBox = (svg, w, h, attrs = '') => `<div data-dk-box${attrs} style="line-height:0;flex-shrink:0;width:${w}px;height:${h}px;overflow:hidden">${svg}</div>`;
const wpick = (rng, right, wrongs, pos, o = {}) => { const q = X.place(rng, right, wrongs, pos); return X.pick(q.opts, q.right, { fs: 20, h: 36, minW: 60, pad: 9, gap: 8, ...o }); };
/** pictures as options: circle the picture */
const ppick = (rng, right, wrongs, pos, o = {}) => { const q = X.place(rng, right, wrongs, pos), sz = o.sz || 52; return X.pick(q.opts.map((w) => ({ html: pc(w, sz), text: w })), q.right, { h: sz + 10, minW: sz + 22, pad: 2, gap: 10, cls: 'nl-pos', ...o }); };
/** a text to read: one line per sentence, a picture beside it; numbers = the lines carry their number */
function textCard(lines, o = {}) {
  const fs = o.fs || 20, lh = o.lh || Math.round(fs * 1.45), sz = o.sz === undefined ? 96 : o.sz, hT = (o.t ? 34 : 0), h = lines.length * lh + hT + 20, inW = W - 36 - (o.p ? sz + 14 : 0);
  const body = X.col((o.t ? `<span class="nl-t" data-dk-box${o.read === false ? '' : ' data-nl-read="1"'} data-nl-title="1" style="font-size:21px;line-height:30px;color:${T.teal}">${esc(o.t)}</span>` : '') + lines.map((s, i) => X.row((o.numbers ? `<span class="nl-t" data-dk-box style="font-size:15px;line-height:${lh}px;color:${T.teal};width:16px">${i + 1}</span>` : '') + X.t(s, fs, { read: o.read, style: `line-height:${lh}px` }), 8)).join(''), 0, `width:${inW}px`);
  return X.cream(X.row(body + (o.p ? (P[o.p] ? pc(o.p, sz) : X.fig(o.p, sz)) : ''), 14), W, h, 'padding:0 18px;', ' data-nl-text="1"');
}
/** questions with options under or beside them; items = [question, right, wrong…] */
function quiz(rng, items, o = {}) {
  const pos = X.positions(rng, items.length, Math.min(o.n || 3, items[0].length - 1));
  return X.col(items.map((q, i) => X.card(X.col(X.row(X.num(i) + X.t(q[0], o.qs || 19), 10) + `<div style="padding-left:28px">${wpick(rng, q[1], q.slice(2, o.n ? 1 + o.n : 4), Math.min(pos[i], (o.n || 3) - 1), { fs: o.fs || 18, h: o.oh || 34, calc: (o.calc || 'tekst') + ':' + (q.src || i) })}</div>`, 5), W, o.h || 82, 'padding:0 12px;')).join(''), o.gap || 6);
}
/** two or three circles to colour after practising */
const again = (n, label) => X.row(X.small(label) + Array.from({ length: n }, () => `<span data-dk-box data-lc-open="1" style="display:block;width:30px;height:30px;border:2.5px solid ${T.teal};border-radius:50%;box-sizing:border-box;background:#FFFFFF"></span>`).join(''), 12);
const tick = `<svg width="22" height="22" viewBox="0 0 22 22" style="display:block"><path d="M4 12 L9 17 L18 5" fill="none" stroke="${T.teal}" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const cross = `<svg width="22" height="22" viewBox="0 0 22 22" style="display:block"><path d="M5 5 L17 17 M17 5 L5 17" fill="none" stroke="${T.coral}" stroke-width="3.4" stroke-linecap="round"/></svg>`;
const goed = (ok, o = {}) => X.pick([{ html: tick, text: 'goed' }, { html: cross, text: 'nog niet' }], ok ? 0 : 1, { h: 36, minW: 48, pad: 4, gap: 10, ...o });
const mix = (rng, list) => rng.shuffle(list.slice());

/* ================================================================ G1-679 talk rules */
const REGEL = { melden: ['Wil je iets zeggen? Steek je vinger op en wacht op je beurt.', 'vinger opsteken'], zuhoeren: ['Praat er iemand? Kijk dan naar wie er praat en luister.', 'luisteren'], ausreden: ['Laat de ander uitpraten.', 'laten uitpraten'], leise: ['Werk je in een groepje? Praat dan zacht.', 'zacht praten'] };
const GOED = { hand: 'het kind steekt een vinger op', look: 'het kind kijkt en luistert', quiet: 'het kind praat zacht' }, NIET = { interrupt: 'het kind praat erdoorheen', away: 'het kind kijkt weg', shout: 'het kind schreeuwt' };
const scene = (k, w, h, v) => svgBox(A.talkScene(k, w, h, v), w, h, ` data-nl-scene="${k}"`);
function regels({ level, v }, rng) {
  const ks = Object.keys(REGEL), ord = X.rot(ks, v - 1 + level), show = X.rot(mix(rng, ks), 0); let h = '';
  const cards = (w, sh) => { const said = ord; X.readAloud('Lees de afspraken voor', said.map((k, i) => `${i + 1}. ${REGEL[k][0]}`).join('\n')); return X.grid(show.map((k, i) => X.card(X.row(scene(k, w - 90, sh, v + i) + X.ans(ord.indexOf(k) + 1, { w: 42, h: 42 }), 14), w, sh + 16, 'padding:0 12px;')), 2, 10); };
  const judge = (n, w, jh) => { const good = X.deal(Object.keys(GOED), n === 4 ? 2 : 3, v, 'g', 1), bad = X.deal(Object.keys(NIET), n === 4 ? 2 : 3, v, 'n', 1); const l = X.unpat(rng, good.map((k) => [k, true]).concat(bad.map((k) => [k, false])), (x) => x[1]); return X.grid(l.map(([k, ok], i) => X.card(X.col(scene(k, w - 20, jh, v * 2 + i) + goed(ok, { calc: 'regel:' + k }), 6, 'align-items:center'), w, jh + 56, 'justify-content:center;')), n === 4 ? 4 : 3, 8); };
  if (level === 1) {
    h += X.sec('Luister. Welke afspraak hoort bij het plaatje? Schrijf het cijfer.', () => cards(H2, 128));
    h += X.sec('Kijk naar het kind rechts. Gaat het goed?', () => judge(4, 162, 118));
    h += X.sec('Speel de afspraken na. Kleur elke keer een rondje.', () => X.cream(again(4, 'Wij hebben geoefend:'), W, 50, 'justify-content:center;'));
  } else if (level === 2) {
    h += X.sec('Kijk naar het kind rechts. Gaat het goed?', () => judge(6, 218, 124));
    h += X.sec('Teken jezelf in de kring. Welke afspraak doe jij goed?', () => X.drawRow(['zo praat ik mee', 'zo luister ik'], 190));
  } else {
    h += X.sec('Luister. Welke afspraak hoort bij het plaatje? Schrijf het cijfer.', () => cards(H2, 100));
    const fix = X.rot([['interrupt', 'hand', ['quiet', 'look']], ['away', 'look', ['quiet', 'hand']], ['shout', 'quiet', ['hand', 'look']]], v), pos = X.positions(rng, 3, 2);
    h += X.sec('Het eerste plaatje gaat nog niet goed. Wat is beter? Omcirkel.', () => fix.map(([bad, good, ws], i) => { const o = X.place(rng, good, [X.nth(ws, v + i)], pos[i]); return rowCard(i, scene(bad, 150, 76, v + i) + `<span class="nl-t" data-dk-box style="font-size:26px;line-height:30px;color:${T.teal}">→</span>` + X.pick(o.opts.map((k, j) => ({ html: scene(k, 146, 74, v + i + j + 1), text: k })), o.right, { h: 84, minW: 158, pad: 4, gap: 14, cls: 'nl-pos', keyText: GOED[good], calc: 'beter:' + bad }), 94); }).join(''), { gap: 6 });
    h += X.sec('Hoe ging het vandaag? Kleur de smiley die past.', () => X.cream(X.row(ord.slice(0, 2).map((k) => X.row(scene(k, 110, 60, v) + [0, 1, 2].map((m) => svgBox(face(m), 40, 40)).join(''), 10)).join(''), 34), W, 74, 'justify-content:center;'));
  }
  X.note((level === 3 ? 'Praat bij elke rij over wat er op het eerste plaatje misgaat.' : 'Praat bij elk plaatje over wat de kinderen zien.') + ' Alle vier de afspraken zijn vaardigheden om te oefenen: niemand krijgt een cijfer.');
  return h;
}
const face = (m) => `<svg width="40" height="40" viewBox="0 0 40 40" data-lc-open="1"><circle cx="20" cy="20" r="17" fill="#FFFFFF" stroke="${T.ink}" stroke-width="2"/><circle cx="14" cy="16" r="2.2" fill="${T.ink}"/><circle cx="26" cy="16" r="2.2" fill="${T.ink}"/><path d="${['M12 24 Q20 33 28 24', 'M12 26 H28', 'M12 29 Q20 21 28 29'][m]}" fill="none" stroke="${T.ink}" stroke-width="2.4" stroke-linecap="round"/></svg>`;

/* ================================================================ G1-964 sitting and the pencil */
const HOUD = { 'art:sitzen-gut': ['goed zitten', true], 'art:sitzen-schief': ['scheef zitten', false], 'art:stift-gut': ['potlood goed vast', true], 'art:stift-faust': ['potlood in de vuist', false] };
/** a sheet of paper lying slanted, with the hand it belongs to */
const paper = (right) => `<svg width="150" height="104" viewBox="0 0 150 104"><rect x="2" y="2" width="146" height="100" rx="8" fill="${T.tealSoft}" stroke="${T.ink}" stroke-width="2"/><g transform="rotate(${right ? -22 : 22} 75 52)"><rect x="47" y="16" width="56" height="74" fill="#FFFFFF" stroke="${T.ink}" stroke-width="2"/>${[30, 42, 54].map((y) => `<path d="M54 ${y} H96" stroke="${T.grid}" stroke-width="2"/>`).join('')}</g><g transform="translate(${right ? 104 : 46} 76) scale(${right ? 1 : -1} 1)"><path d="M-10 -10 L14 14" stroke="${T.coral}" stroke-width="6" stroke-linecap="round"/><path d="M-13 -13 L-9 -9" stroke="${T.ink}" stroke-width="4" stroke-linecap="round"/></g></svg>`;
const BANEN = { 1: ['wave', 'zigzag', 'bumps', 'mountains', 'castle', 'line'], 2: ['loops', 'castle', 'mountains', 'bumps', 'circles', 'cups', 'zigzag'], 3: ['loops', 'slash', 'circles', 'cross', 'castle', 'wave', 'eight', 'cups', 'backslash'] };
function zitten({ level, v }, rng) {
  let h = '';
  const pair = (a, b, i, sz) => { const right = (v + i) % 2; const o = right ? [b, a] : [a, b]; return X.card(X.row(X.num(i) + X.pick(o.map((k) => ({ html: X.fig(k, sz), text: HOUD[k][0] })), right, { h: sz + 12, minW: sz + 20, pad: 2, gap: 14, cls: 'nl-pos', calc: 'houding' }), 12), H2, sz + 26, 'padding:0 12px;'); };
  const lanes = (n, lh) => X.deal(BANEN[level], n, v, 'baan' + level, 1).map((s) => svgBox(TP.strokeLane({ stroke: s, w: W, h: lh, reps: level === 3 ? 6 : 4 }).svg, W, lh, ` data-lc-open="1" data-nl-stroke="${s}"`)).join('');
  if (level === 1) {
    h += X.sec('Wie doet het goed? Omcirkel per rij het goede plaatje.', () => X.row(pair('art:sitzen-gut', 'art:sitzen-schief', 0, 106) + pair('art:stift-gut', 'art:stift-faust', 1, 106), 10));
    h += X.sec('Met welke hand schrijf jij? Leg je blad net zo schuin.', () => X.row([1, 0].map((r) => X.cream(X.row(svgBox(paper(r), 150, 104) + X.small(r ? 'rechterhand' : 'linkerhand'), 14), H2, 134, 'justify-content:center;')).join(''), 10));
    h += X.sec('Volg de lijnen. Begin links, bij de stip.', () => lanes(3, 86));
  } else if (level === 2) {
    const all = X.unpat(rng, Object.keys(HOUD), (k) => HOUD[k][1]);
    h += X.sec('Waar gaat het goed? Omcirkel alle goede plaatjes.', () => X.multi(all.map((k) => ({ html: X.fig(k, 108), text: HOUD[k][0], right: HOUD[k][1] })), { h: 122, minW: 150, pad: 2, calc: 'houding', style: `width:${W}px` }));
    h += X.sec('Klaar om te schrijven? Doe het en kleur het rondje.', () => { X.readAloud('Lees voor en doe het samen', '1. Mijn voeten staan op de grond.\n2. Ik houd mijn potlood vast met drie vingers.\n3. Mijn blad ligt schuin.\n4. Mijn andere hand houdt het blad vast.'); return X.cream(X.row(['voeten op de grond', 'drie vingers', 'blad schuin', 'hand op het blad'].map((s) => X.row(`<span data-dk-box data-lc-open="1" style="display:block;width:28px;height:28px;border:2.5px solid ${T.teal};border-radius:50%;box-sizing:border-box;background:#FFFFFF"></span>` + X.small(s), 6)).join(''), 14, 'width:100%;justify-content:space-between'), W, 52, 'padding:0 12px;'); });
    h += X.sec('Volg de lijnen. Haal je potlood zo min mogelijk van het papier.', () => lanes(4, 78));
  } else {
    const it = mix(rng, ['art:sitzen-gut', 'art:stift-gut', 'art:sitzen-schief', 'art:stift-faust']);
    const SAY = { 'art:sitzen-gut': 'Dit kind zit rechtop en ontspannen.', 'art:stift-gut': 'Deze hand houdt het potlood met drie vingers vast.', 'art:sitzen-schief': 'Dit kind hangt scheef over de tafel.', 'art:stift-faust': 'Deze hand maakt een vuist om het potlood.' };
    const say = X.rot(Object.keys(SAY), v); X.readAloud('Lees voor', say.map((k, i) => `${i + 1}. ${SAY[k]}`).join('\n'));
    h += X.sec('Luister. Bij welk plaatje hoort de zin? Schrijf het cijfer.', () => X.row(it.map((k) => X.card(X.col(X.fig(k, 124) + X.ans(say.indexOf(k) + 1, { w: 42, h: 38 }), 8, 'align-items:center'), 160, 196, 'justify-content:center;')).join(''), 11));
    h += X.sec('Volg de lijnen. Welke rij vind je het mooist? Zet er een ster bij.', () => lanes(5, 78), { gap: 7 });
  }
  X.note('Papier schuin: rechts schrijven, dan wijst de bovenkant naar links; links schrijven, dan wijst de bovenkant naar rechts. Links en rechts zijn allebei goed. Dwing een kind nooit om met de andere hand te schrijven.');
  return h;
}

/* ================================================================ G1-624 first, middle, last klank */
const mono = (w) => P[w].g.split('|').length === 1 && !P[w].x && L.snds(w).filter((s) => L.VOW.has(s) || ['q', 'aai', 'ooi', 'oei', 'eer', 'oor', 'eur', 'eeuw', 'ieuw', 'uuw'].includes(s)).length === 1;
const MONO = PICS.filter(mono), MKM = MONO.filter((w) => L.snds(w).length === 3 && L.VOW.has(L.snds(w)[1]) && P[w].n < 10);
const at = { first: (w) => L.snds(w)[0], last: (w) => L.snds(w)[L.snds(w).length - 1], middle: (w) => L.snds(w)[1] };
/** may a careful teacher hear the two klanken as one? */
const alike = (a, b) => a === b || [['v', 'f', 'w'], ['s', 'z', 'sch'], ['b', 'p'], ['d', 't'], ['g', 'k', 'h'], ['m', 'n', 'ng', 'nk'], ['i', 'ie', 'e', 'ee'], ['o', 'oo', 'u', 'ou', 'oe'], ['a', 'aa'], ['ui', 'eu', 'uu', 'ei', 'u']].some((q) => q.includes(a) && q.includes(b));
function sameRows(rng, where, n, v, used) {
  const f = at[where], pool = (where === 'middle' ? MKM : MONO).filter((w) => !(where === 'last' && (L.VOW.has(f(w)) || ['eer', 'oor', 'eur', 'aai', 'ooi', 'eeuw', 'nk', 'ng'].includes(f(w)) || L.toks(w).some(([sp, so]) => sp === 'd' && so === 't'))) && !(where === 'first' && L.VOW.has(f(w))));
  const by = {}; pool.forEach((w) => (by[f(w)] = by[f(w)] || []).push(w));
  const keys = X.deal(Object.keys(by).filter((k) => by[k].length >= 2), n, v, 'k' + where, n), pos = X.positions(rng, n, 3);
  return keys.map((k, i) => {
    const free = by[k].filter((w) => !used.has(w)), two = X.deal(free.length >= 2 ? free : by[k], 2, v, 'p' + where, 1).slice(0, 2); two.forEach((w) => used.add(w));
    const other = X.deal(pool.filter((w) => !used.has(w) && !alike(f(w), k) && !two.some((q) => L.same(q, w)) && !L.snds(w).includes(k)), 9, v, k + where, 2), ws = [other[0], other.find((w) => w !== other[0] && f(w) !== f(other[0]))]; ws.forEach((w) => used.add(w));
    X.names([two[0], two[1], ...ws]);
    return { key: two[0], right: two[1], ws, pos: pos[i], k };
  });
}
const sameBlock = (rng, where, n, v, used, sz) => sameRows(rng, where, n, v, used).map((r, i) => rowCard(i, `<span data-dk-box style="padding:4px;border-radius:10px;background:${T.tealSoft};display:flex">${pc(r.key, sz)}</span><span class="nl-t" data-dk-box style="font-size:24px;line-height:28px;color:${T.teal}">→</span>` + ppick(rng, r.right, r.ws, r.pos, { sz, keyText: `${r.right} (${r.k})`, calc: `zelfde:${where}:${r.key}` }), sz + 20, W, 'gap:22px')).join('');
function klanken({ level, v }, rng) {
  const used = new Set(); let h = '';
  X.note('Het gaat om de klank die je hoort, niet om de letter. Een tweetekenklank zoals aa of oe is één klank.' + (level === 2 ? ' Bij het tekenen is elk woord goed dat met dezelfde klank begint.' : ''));
  if (level === 1) {
    h += X.sec('Welk plaatje begint met dezelfde klank? Omcirkel.', () => sameBlock(rng, 'first', 4, v, used, 58));
    h += X.sec('Welk plaatje heeft dezelfde laatste klank? Omcirkel.', () => sameBlock(rng, 'last', 3, v, used, 58));
  } else if (level === 2) {
    const it = X.deal(MKM.filter((w) => new Set(L.snds(w)).size === 3), 8, v, 'plek'), pos = X.positions(rng, 8, 3); X.names(it);
    X.readAloud('Vraag bij elk plaatje', X.rows(it.map((w, i) => `waar hoor je “${L.snds(w)[pos[i]]}” in ${w}?`)));
    h += X.sec('Luister naar de klank. Staat hij vooraan, in het midden of achteraan?', () => X.grid(it.map((w, i) => X.card(X.row(X.num(i) + pc(w, 60) + X.pick(['vooraan', 'midden', 'achteraan'].map((s) => ({ html: '&nbsp;', text: s })), pos[i], { h: 40, minW: 46, pad: 2, gap: 0, cls: 'nl-pos', calc: `plek:${w}:${pos[i]}` }), 14), H2, 78, 'padding:0 12px;')), 2));
    h += X.sec('Teken iets wat begint met dezelfde klank als het plaatje.', () => { const k = X.deal(MKM.filter((w) => !it.includes(w)), 2, v, 'tek'); X.names(k); return X.row(k.map((w) => X.row(pc(w, 60) + `<div data-lc-open="1" style="display:flex">${X.K.drawBox(H2 - 74, 190, '')}</div>`, 12)).join(''), 10); });
  } else {
    h += X.sec('Welk plaatje heeft dezelfde klank in het midden? Omcirkel.', () => sameBlock(rng, 'middle', 4, v, used, 56));
    h += X.sec('Welk plaatje heeft dezelfde laatste klank? Omcirkel.', () => sameBlock(rng, 'last', 4, v + 5, used, 56));
  }
  return h;
}

/* ================================================================ G1-685 letter, word, sentence (letters i k m aa s v; de) */
const LWZ = { letter: ['i', 'k', 'm', 's', 'v'], woord: ['ik', 'vis', 'maak', 'kaas', 'mis', 'vaas', 'sik', 'mik', 'kaak'], zin: ['ik mis de vis.', 'ik maak de vaas.', 'ik mis kaas.', 'ik maak kaas.', 'ik mik.', 'ik mis de kaas.', 'ik mis vis.'] };
const legend = () => X.cream(X.row([['letter', 0], ['woord', 1], ['zin', 2]].map(([s, i]) => X.row(X.shape(i, 26) + `<span class="nl-small" data-dk-box style="font-size:18px;line-height:23px">${s}</span>`, 8)).join(''), 60), W, 44, 'justify-content:center;');
function lwz({ level, v }, rng) {
  let h = legend(); const KIND = ['letter', 'woord', 'zin'];
  const items = (n) => { const c = n === 6 ? [2, 2, 2] : [3, 3, 2]; let l; for (let g = 0; g < 80; g++) { l = mix(rng, KIND.flatMap((k, i) => X.deal(LWZ[k], c[i], v, 's' + k).map((s) => [s, i]))); if (!l.some((x, i) => i > 1 && x[1] === l[i - 1][1] && x[1] === l[i - 2][1])) break; } return l; };
  const sort = (n) => X.sec('Is het een letter, een woord of een zin? Omcirkel het teken.', () => X.grid(items(n).map(([s, i]) => X.card(X.row(`<div style="width:158px;display:flex">${X.t(s, s.length > 12 ? 19 : 24)}</div>` + X.pick(KIND.map((k, j) => ({ html: X.shape(j, 18), text: k })), i, { h: 36, minW: 40, pad: 4, gap: 6, calc: 'soort:' + s }), 8), H2, 54, 'padding:0 10px;')), 2));
  const count = (n) => { const z = X.deal(LWZ.zin, n, v, 'tel'); return X.sec('Hoeveel woorden heeft de zin? Schrijf het cijfer.', () => z.map((s, i) => rowCard(i, `<div style="width:420px">${X.t(s, 24)}</div>` + X.ans(s.split(' ').length, { calc: 'woorden:' + s, w: 48, h: 40 }), 54, W, 'justify-content:space-between')).join('')); };
  if (level === 1) { h += sort(6); h += count(3); h += X.sec('Kies een letter. Schrijf hem een paar keer.', () => X.row([0, 1].map((k) => X.word1(X.nth(['i', 'k', 'm', 's', 'v'], v + k), { w: H2, h: 60 })).join(''), 10)); } else if (level === 2) { h += sort(8); h += count(3); h += X.sec('Schrijf een woord over.', () => X.word1(X.nth(['vis', 'kaas', 'maak', 'vaas', 'mis'], v), { h: 56 })); } else {
    h += X.sec('Zoek alle woorden. Omcirkel ze.', () => { const c = X.unpat(rng, X.deal(LWZ.woord, 5, v, 'zw').map((s) => ({ text: s, right: true })).concat(X.deal(LWZ.letter, 4, v, 'zl').map((s) => ({ text: s, right: false }))), (x) => x.right); return X.multi(c, { h: 44, minW: 62, fs: 22, pad: 6, wrap: false, calc: 'woord', style: `width:${W}px` }); });
    h += count(4);
    h += X.sec('Maak van de woorden een zin. Schrijf hem op.', () => X.deal(LWZ.zin.filter((s) => s.split(' ').length === 3), 2, v, 'mz').map((s, i) => { const ws = s.replace('.', '').split(' '); let m; do m = mix(rng, ws); while (m.join() === ws.join()); X.PGkey = 0; return X.col(rowCard(i, m.map((w) => X.t(w, 22)).join(`<span class="nl-t" data-dk-box style="font-size:18px;color:${T.teal}">·</span>`) + X.open(s, '', 'maakzin:' + s), 44) + X.lines(1, { h: 52, write: s }), 4); }).join(''));
  }
  X.note('Een woord bestaat uit letters, een zin uit woorden. Tussen twee woorden is een spatie. Let op: “aa” is één klank met twee letters; daarom tellen we hier woorden en geen letters.' + (level === 3 ? ' Ook goed bij de laatste opdracht: een andere volgorde die klopt, zoals “kaas maak ik.”' : ''));
  return h;
}

/* ================================================================ G1-731 letters on the line */
const GROEP = { romp: ['a', 'e', 'i', 'm', 'n', 'o', 'r', 's', 'v'], stok: ['b', 'k', 't'], staart: ['p'] };
const zone = (k) => `<svg width="46" height="44" viewBox="0 0 46 44" style="display:block"><rect x="13" y="${k === 'stok' ? 4 : 15}" width="20" height="${{ romp: 14, stok: 25, staart: 25 }[k]}" rx="4" fill="${T.tealSoft}" stroke="${T.teal}" stroke-width="2"/><path d="M2 4 H44 M2 40 H44" stroke="${T.grid}" stroke-width="1.6"/><path d="M2 15 H44" stroke="${T.grid}" stroke-width="1.6" stroke-dasharray="3 3"/><path d="M2 29 H44" stroke="${T.ink}" stroke-width="2"/></svg>`;
function opdelijn({ level, v }, rng) {
  let h = ''; const KS = ['romp', 'stok', 'staart'], G = (c) => KS.findIndex((k) => GROEP[k].includes(c));
  const sort = (n) => { const l = mix(rng, X.deal(GROEP.romp, n - 3, v, 'r').concat(X.deal(GROEP.stok, 2, v, 's', 1), ['p'])); return X.sec('Waar past de letter? Kies: alleen romp, romp met stok of romp met staart.', () => X.grid(l.map((c) => X.card(X.row(svgBox(TP.strokeWordLane({ text: c, w: 66, h: 62, glyphH: 35, reps: 1, stack: true, align: 'center' }).svg, 66, 62, ' data-nl-lane="' + c + '"') + X.pick(KS.map((k) => ({ html: zone(k), text: k })), G(c), { h: 54, minW: 58, pad: 4, gap: 6, cls: 'nl-pos', calc: 'groep:' + c }), 16), H2, 74, 'padding:0 12px;')), 2)); };
  const write = (cs, lh, reps) => X.sec('Schrijf de letters. Begin bij de stip en volg de pijl.', () => cs.map((c) => X.letterLane(c, { h: lh, reps, empty: 3 })).join(''), { gap: 5 });
  if (level === 1) { h += sort(6); h += write(X.deal(GROEP.romp, 4, v, 'w'), 72, 6); } else if (level === 2) { h += write(X.rot(['b', 'k', 't'], v).slice(0, 2).concat(['p'], X.deal(GROEP.romp, 2, v, 'w2')), 70, 5); h += X.sec('Schrijf de woorden over. Let op de stok en de staart.', () => X.deal(['boot', 'pak', 'tak', 'poes', 'kip', 'boek', 'been', 'pet'], 4, v, 'wo').map((w) => X.word1(w, { h: 62 })).join(''), { gap: 5 }); } else {
    h += X.sec('Schrijf de woorden over. Hoe hoog en hoe diep is elke letter?', () => X.deal(['boot', 'pak', 'tak', 'poes', 'kip', 'boek', 'been', 'pet', 'beek', 'poot'], 5, v, 'w3').map((w) => X.word1(w, { h: 58 })).join(''), { gap: 5 });
    const z = X.nth(['ik pak een boek.', 'ik neem een pan.', 'ik neem een boot.', 'ik eet een bes.', 'ik mis een pet.'], v);
    h += X.sec('Schrijf de zin over.', () => X.word1(z, { h: 58 }) + X.lines(2, { h: 58 }), { gap: 5 });
    h += X.sec('Omcirkel je mooiste woord. Kleur het rondje als het klopt.', () => X.cream(X.row(['op de lijn', 'stok lang genoeg', 'staart onder de lijn'].map((s) => again(1, s)).join(''), 26, 'width:100%;justify-content:center'), W, 48, 'justify-content:center;'));
  }
  X.note('Alleen letters die al geleerd zijn staan op dit blad. Romp: a e i m n o r s v. Romp met stok: b k t (de t is iets korter). Romp met staart: p. Later in het jaar komen erbij: romp c u w x z, stok d f h l, staart g j q en de ij. In een boek ziet de a er anders uit dan in je schrift.');
  return h;
}

/* ================================================================ G1-903 spaces between the words (letters of lessons 1 to 8) */
const ZIN8 = [].concat(...[4, 5, 6, 7, 8].map((n) => LB.ZINNEN[n].map((x) => x[0])));
function ruimte({ level, v }, rng) {
  // what the child writes holds only letters it has learned to write (de, ziet, het and zit are read as whole words)
  let h = ''; const vier = ZIN8.filter((s) => s.length <= 22), zelf = vier.filter((s) => /^[ikmasveronptb .]+$/.test(s)), plak = (s) => s.replace(/ /g, '');
  const glue = (s, k) => { const w = s.split(' '), i = k % (w.length - 1); return w.slice(0, i).concat([w[i] + w[i + 1]], w.slice(i + 2)).join(' '); };
  /** a space in the middle of a word: longer than the good sentence, the glued one is shorter */
  const los = (s, k) => { const w = s.split(' '), c = w.map((x, i) => [L.parts(x.replace('.', '')), i, /\./.test(x) ? '.' : '']).filter(([p]) => p && p.length >= 3), [p, i, d] = c[k % c.length]; w[i] = p.slice(0, 1).join('') + ' ' + p.slice(1).join('') + d; return w.join(' '); };
  const kies = (n, k) => { const z = X.deal(vier, n, v, 'kies' + level), pos = X.positions(rng, n, 2); return X.sec('Welke zin heeft goede ruimte tussen de woorden? Omcirkel.', () => z.map((s, i) => rowCard(i, wpick(rng, s, [(v + i) % 2 ? (k ? glue(s, v + i) : plak(s)) : los(s, v)], pos[i], { fs: 21, h: 42, minW: 270, gap: 16, read: false, calc: 'ruimte' }), 56)).join('')); };
  const knip = (n) => X.sec('Zet een streepje tussen de woorden.', () => X.deal(vier, n, v, 'knip' + level).map((s, i) => rowCard(i, X.open(s.split(' ').join(' | '), X.t(plak(s), 26, { read: false, style: 'letter-spacing:3px' }), 'knip:' + s), 54)).join(''));
  const schrijf = (n, extra) => { const z = X.deal(zelf, n, v, 'schr' + level); return X.sec('Schrijf de zin over. Leg na elk woord een vinger neer.', () => z.map((s) => X.word1(s, { h: 56 }) + X.lines(extra, { h: 56 })).join(''), { gap: 4 }); };
  if (level === 1) { h += kies(4, 0); h += X.sec('Tel de woorden. Schrijf het cijfer.', () => X.grid(X.deal(vier, 4, v, 'tel').map((s, i) => X.card(X.row(X.num(i) + `<div style="width:226px">${X.t(s, 19)}</div>` + X.ans(s.split(' ').length, { w: 38, h: 38, calc: 'woorden:' + s }), 8), H2, 54, 'padding:0 10px;')), 2)); h += schrijf(1, 1); } else if (level === 2) { h += knip(4); h += kies(3, 1); h += schrijf(1, 1); } else { h += knip(3); h += X.sec('Schrijf de zin met ruimte tussen de woorden.', () => X.deal(zelf.filter((s) => !X.deal(vier, 3, v, 'knip3').includes(s)), 3, v, 'zelf', 2).map((s, i) => X.col(rowCard(i, X.t(plak(s), 24, { read: false, style: 'letter-spacing:3px' }) + X.open(s, '', 'knip:' + s), 44) + X.lines(1, { h: 56, write: s }), 4)).join('')); h += X.sec('Schrijf zelf een zin. Denk aan de ruimte.', () => X.lines(1, { h: 56 })); }
  X.note('Eén vinger ruimte tussen de woorden is genoeg. Schrijft een kind met links, dan zit de vinger in de weg: laat het een ruimte openlaten zo breed als de letter o.');
  return h;
}

/* ================================================================ K-664 one letter different */
const arrowT = `<span class="nl-t" data-dk-box style="font-size:20px;line-height:24px;color:${T.teal}">→</span>`;
function eenletter({ level, v }, rng) {
  let h = ''; const R0 = T0.PAAR, mk = (n, k, salt) => { const l = X.deal(R0, n, v, 'p' + salt + level), pos = X.positions(rng, n, k); X.names(l.map((x) => x[0])); return X.grid(l.map((r, i) => X.card(X.row(pc(r[0], 58) + wpick(rng, r[0], k === 2 ? [r[1]] : [r[1], r[2]], pos[i], { fs: 22, h: 40, minW: k === 2 ? 88 : 68, pad: 6, calc: 'prent:' + r[0] }), 12), H2, 74, 'padding:0 10px;')), 2); };
  if (level === 1) { h += X.sec('Kijk goed. Welk woord hoort bij het plaatje? Omcirkel.', () => mk(8, 2, 'a')); h += X.sec('Schrijf het woord bij het plaatje over.', () => { const l = X.deal(R0, 2, v, 'schr', 2).map((x) => x[0]); return X.col(l.map((w) => X.row(pc(w, 54) + X.word1(w, { w: W - 66, h: 58 }), 12)).join(''), 6); }); h += X.sec('Lees de twee woorden. Omcirkel de letter die anders is.', () => X.grid(X.deal(R0.flatMap((r) => [[r[0], r[1]], [r[0], r[2]]]).filter(([a, b]) => { const p = L.parts(a), q = L.parts(b); return p.length === 3 && q.length === 3 && a.length === 3 && b.length === 3 && p.filter((x, i) => x !== q[i]).length === 1; }), 6, v, 'let').map(([a, b], i) => X.card(X.row(X.num(i) + X.t(a, 23) + arrowT + X.multi(b.split('').map((c, k) => ({ text: c, right: c !== a[k] })), { h: 38, minW: 36, pad: 2, fs: 22, gap: 4, wrap: false, read: false, keyText: `${b}: ${b.split('').find((c, k) => c !== a[k])}`, calc: `anders:${a}:${b}` }), 12), H2, 50, 'padding:0 12px;')), 2)); } else if (level === 2) { h += X.sec('Kijk goed. Welk woord hoort bij het plaatje? Omcirkel.', () => mk(8, 3, 'a')); h += X.sec('Lees de rij. Elke keer verandert er één letter.', () => X.deal([['zak', 'zaak', 'taak', 'tak', 'bak'], ['bot', 'boot', 'poot', 'pot', 'pet'], ['man', 'maan', 'maak', 'zaak', 'zak'], ['kip', 'kap', 'kop', 'hop', 'hap'], ['vis', 'vos', 'bos', 'bes', 'les']], 3, v, 'rij', 1).map((r, i) => rowCard(i, r.map((w) => X.t(w, 23)).join(''), 46, W, 'justify-content:space-between;padding-right:20px')).join('')); h += X.sec('Kies uit elke rij één woord. Schrijf het op.', () => X.row([0, 1, 2].map((i) => X.row(X.num(i) + X.lines(1, { w: 196, h: 60 }), 6)).join(''), 10)); } else {
    h += X.sec('Kies het woord dat past. Omcirkel.', () => { const z = X.deal(T0.ZINPAAR, 5, v, 'zin', 3), pos = X.positions(rng, 5, 2); return z.map(([a, r, w, b], i) => rowCard(i, X.t(a, 22) + wpick(rng, r, [w], pos[i], { fs: 21, h: 40, minW: 66, calc: 'zinpaar:' + a }) + (b === '.' ? '' : X.t(b, 22)), 54)).join(''); });
    h += X.sec('Schrijf het woord. Pas op: één of twee letters voor de klank?', () => { const l = X.deal(R0.filter((r) => !P[r[0]].x && /aa|oo|ee|ie/.test(r[0] + r[1])), 4, v, 'hok'); X.names(l.map((x) => x[0])); return X.grid(l.map((r) => X.card(X.row(pc(r[0], 58) + X.sounds(L.parts(r[0]), [], { h: 44, even: true, w: 46 }), 14), H2, 72, 'padding:0 12px;')), 2); });
    h += X.sec('Maak zelf een zin met een van de woorden.', () => X.lines(1, { h: 56 }));
  }
  X.note('Laat het kind het hele woord lezen, niet alleen de eerste letter. ' + (level === 3 ? 'De zin en het plaatje beslissen.' : 'Het plaatje beslist.')); return h;
}

/* ================================================================ G1-692 a verse by heart (a new verse) */
const VERS = [['Er valt een vlok, er vallen er tien,', 'zo veel heb ik er nog nooit gezien.', 'Ze dansen om de schoorsteen heen', 'en landen zachtjes, één voor één.'], ['Ik zet mijn muts op. Wat een kou!', 'Mijn want is rood, mijn sjaal is blauw.', 'Ik rol een bal, ik rol er twee.', 'Kom je naar buiten? Doe je mee?']];
const RIJM = [['kou', 'touw', 'jas', 'sok'], ['twee', 'slee', 'trui', 'haan'], ['heen', 'been', 'hut', 'uil'], ['rood', 'brood', 'muts', 'wolf'], ['bal', 'kwal', 'boom', 'ster'], ['blauw', 'pauw', 'gans', 'bed'], ['op', 'pop', 'vis', 'draak'], ['één', 'been', 'mus', 'hoed'], ['muis', 'huis', 'maan', 'kip'], ['bijt', 'geit', 'zwaan', 'kok']];
const GEBAAR = ['tien vingers', 'handen boven je ogen', 'draai een rondje', 'handen langzaam naar de grond', 'trek een muts over je oren', 'sla je sjaal om', 'rol een bal', 'wenk met je hand'];
const verse = (k, sz) => X.cream(X.row(X.col(VERS[k].map((s) => X.t(s, 21, { read: false })).join(''), 3, 'width:480px') + X.fig(k ? 'winter/snowman' : 'winter/snowflake', sz), 20), W, 132, 'padding:0 20px;', ` data-nl-vers="${k}"`);
function versje({ level, v }, rng) {
  let h = '';
  const rijm = (n) => { const l = X.deal(RIJM, n, v, 'rijm' + level), pos = X.positions(rng, n, 3); X.readAloud('Zeg het woord', X.rows(l.map((r) => r[0]), ' · ')); X.names(l.flatMap((r) => r.slice(1))); return X.sec('Luister. Welk plaatje rijmt? Omcirkel.', () => l.map((r, i) => rowCard(i, ppick(rng, r[1], r.slice(2), pos[i], { sz: 54, gap: 30, keyText: `${r[0]} – ${r[1]}`, calc: 'rijm:' + r[0] }), 74, W, 'gap:30px')).join('')); };
  const mv = (k) => X.sec('Zeg het versje en doe mee. Teken bij elke regel wat je doet.', () => { X.readAloud('Bewegingen bij het versje', X.rows(GEBAAR.slice(k * 4, k * 4 + 4))); return X.row([0, 1, 2, 3].map((i) => X.col(X.num(i) + `<div data-lc-open="1" style="display:flex">${X.K.drawBox(161, level === 3 ? 96 : 128, '')}</div>`, 4)).join(''), 10); });
  X.readAloud('Het versje', VERS.slice(level === 2 ? 1 : 0, level === 1 ? 1 : 2).map((q) => q.join('\n')).join('\n\n'));
  if (level === 1) { h += verse(0, 100); h += rijm(3); h += mv(0); } else if (level === 2) { h += verse(1, 100); h += rijm(5); h += X.sec('Zeg het versje met je maatje: om de beurt een regel. Kleur elke keer een rondje.', () => X.cream(again(4, 'Wij hebben geoefend:'), W, 52, 'justify-content:center;')); X.readAloud('Bewegingen bij het versje', X.rows(GEBAAR.slice(4, 8))); } else {
    h += X.row(VERS.map((q) => X.cream(X.col(q.map((s) => X.p(s, H2 - 30, 17, { read: false, lh: 22 })).join(''), 2), H2, 200, 'padding:0 14px;')).join(''), 10);
    const mis = X.rot([['Er valt een vlok, er vallen er …', 'tien'], ['Ik zet mijn muts op. Wat een …', 'kou'], ['Ze dansen om de schoorsteen …', 'heen'], ['Ik rol een bal, ik rol er …', 'twee'], ['Kom je naar buiten? Doe je …', 'mee'], ['Mijn want is rood, mijn sjaal is …', 'blauw']], v * 2).slice(0, 4);
    h += X.sec('Dek het versje af. Welk woord hoort op de stippen? Zeg het.', () => X.grid(mis.map(([s, a], i) => X.card(X.row(X.num(i) + X.open(a, X.t(s, 16, { read: false }), 'vers:' + a), 8), H2, 46, 'padding:0 10px;')), 2));
    h += rijm(2);
    h += X.sec('Ik zeg het versje voor de klas. Kleur wat goed ging.', () => X.cream(X.row(['hard genoeg', 'rustig', 'met mijn handen'].map((s) => again(1, s)).join(''), 40), W, 50, 'justify-content:center;'));
  }
  X.note('De kinderen leren het versje door te luisteren en na te zeggen; ze hoeven het nog niet te lezen. Rijmen is een kwestie van horen: kou en blauw rijmen, ook al schrijf je ze anders.');
  return h;
}

/* ================================================================ G1-738 listen and do */
const DO = { '1': (a, b) => [`Zet een rondje om de ${a}. Zet daarna een streep onder de ${b}.`, `rondje om ${a}, streep onder ${b}`], '2': (a, b) => [`Zet eerst een kruis op de ${a}. Teken dan een bal naast de ${b}.`, `kruis op ${a}, bal naast ${b}`] };
const WINTER = ['muts', 'sjaal', 'slee', 'trui', 'boom', 'vogel', 'huis', 'jas', 'haas', 'uil', 'kat', 'hond', 'sok', 'lamp', 'bal', 'boek', 'schep', 'hoed', 'step', 'stoel', 'lamp', 'kip', 'peer', 'fiets', 'tent', 'bus', 'boot', 'zon', 'maan', 'pan', 'taart', 'bril', 'klok', 'broek', 'rok', 'emmer', 'ladder', 'kaas', 'eend', 'koe', 'vos', 'muis', 'bel', 'ster', 'appel', 'deur'].filter((w, i, l) => P[w] && P[w].a === 'de' && l.indexOf(w) === i).concat(['sneeuwpop']);
const GRP = { dier: ['haas', 'uil', 'kat', 'hond', 'eend', 'koe', 'muis', 'vos'], kleren: ['muts', 'sjaal', 'jas', 'trui', 'sok', 'broek', 'rok'], eten: ['kaas', 'peer', 'taart', 'soep', 'worst', 'appel'], ding: ['lamp', 'stoel', 'ladder', 'klok', 'trommel', 'boek'] };
function doen({ level, v }, rng) {
  let h = ''; const say = [], rowsOf = (n, f, sz) => Array.from({ length: n }, (_, i) => { const r = f(i); say.push(r.say); return rowCard(i, X.open(r.key, X.row(r.p.map((w) => svgOrPic(w, sz)).join(''), 0, 'width:560px;justify-content:space-between'), 'doe:' + (r.c || r.key)), sz + 26); }).join('');
  const svgOrPic = (w, sz) => pc(w, sz), four = (i, salt) => { const l = X.deal(WINTER, 24, v, salt); return l.slice(i * 4, i * 4 + 4); };
  if (level === 1) h += X.sec('Luister naar de hele opdracht. Doe het dan.', () => rowsOf(6, (i) => { const p = four(i, 'd1'), a = (v + i) % 4, b = (a + 1 + ((v + i) % 3)) % 4, q = DO[1](p[a], p[b]); return { p, say: q[0], key: q[1] }; }, 72), { gap: 8 });
  else if (level === 2) h += X.sec('Luister naar de hele opdracht. Doe het dan in de goede volgorde.', () => rowsOf(6, (i) => { const p = four(i, 'd2'), k = (v + i) % 3, a = (v + i * 2) % 4, b = (a + 1 + ((v + i) % 3)) % 4; if (k === 0) return { p, say: 'Zet een kruis op het eerste plaatje. Zet dan een rondje om het laatste plaatje.', key: `kruis op ${p[0]}, rondje om ${p[3]}` }; if (k === 1) { const q = DO[2](p[a], p[b]); return { p, say: q[0], key: q[1] }; } return { p, say: `Voordat je een rondje om de ${p[a]} zet, zet je een streep onder de ${p[b]}.`, key: `eerst streep onder ${p[b]}, dan rondje om ${p[a]}` }; }, 72), { gap: 8 });
  else {
    const vraag = { dier: 'elk dier', kleren: 'alles wat je kunt aantrekken', eten: 'alles wat je kunt eten' }, G = ['dier', 'kleren', 'eten'];
    h += X.sec('Luister goed: soms zijn het er meer dan één.', () => rowsOf(5, (i) => { const g = G[(v + i) % 3], o = Object.keys(GRP).filter((x) => x !== g), n = 1 + ((v + i) % 2) + (i % 2), yes = X.deal(GRP[g], Math.min(3, n), v + i, 'y' + g, 2), no = X.deal(o.flatMap((x) => GRP[x]).filter((w) => g !== 'eten' || !['haas', 'eend', 'koe'].includes(w)), 5 - yes.length, v + i, 'n' + g), p = X.unpat(rng, yes.concat(no), (w) => yes.includes(w)); return { p, c: g + ':' + p.join(','), say: `Zet een rondje om ${vraag[g]}. Zet daarna een kruis op het laatste plaatje van de rij.`, key: `rondje om ${p.filter((w) => yes.includes(w)).join(', ')}; kruis op ${p[4]}` }; }, 68), { gap: 8 });
    h += X.sec('Bedenk zelf twee stappen voor je maatje. Teken wat er gebeurde.', () => X.draw('', 96), { grow: true });
  }
  X.readAloud('Geef elke opdracht in één keer, rustig en duidelijk', X.rows(say)); X.names(['sneeuwpop']); X.page().names.pop();
  X.note('Lees elke opdracht helemaal voor. De kinderen beginnen pas als je klaar bent. Herhaal hem één keer als het nodig is.'); return h;
}

/* ================================================================ G1-737 show and tell */
const VERTEL = [
  { n: 'Noor', d: 'schelp', s: 'Noor heeft een schelp bij zich. Ze vond hem op het strand, naast een gat in het zand. De schelp is bijzonder omdat je er de zee in kunt horen.', q: [['Wat heeft Noor bij zich?', 'schelp', 'emmer', 'hoed'], ['Waar vond ze de schelp?', 'strand', 'bos', 'huis']] },
  { n: 'Hassan', d: 'trommel', s: 'Hassan heeft een trommel bij zich. De trommel is van zijn oom. Hij vindt hem bijzonder omdat zijn oom erop speelde toen Hassan jarig was.', q: [['Wat heeft Hassan bij zich?', 'trommel', 'fluit', 'harp'], ['Hassan was jarig. Wat hoort daarbij?', 'taart', 'slee', 'tent']] },
  { n: 'Lot', d: 'boek', s: 'Lot heeft een boek bij zich. Het gaat over een beer die niet kan slapen. Haar grote zus las het vroeger voor aan Lot.', q: [['Wat heeft Lot bij zich?', 'boek', 'lamp', 'pop'], ['Over welk dier gaat het boek?', 'beer', 'uil', 'vos']] },
  { n: 'Ming', d: 'sjaal', s: 'Ming heeft een sjaal bij zich. Haar oma heeft hem zelf gebreid. Ming draagt hem als het koud is en denkt dan aan oma.', q: [['Wat heeft Ming bij zich?', 'sjaal', 'jas', 'trui'], ['Wanneer draagt ze de sjaal?', 'sneeuwpop', 'zon', 'maan']] },
  { n: 'Tim', d: 'schep', s: 'Tim heeft een schep bij zich. Hij werkt daarmee in de moestuin van zijn vader. Vorige week haalde hij de eerste wortel uit de grond.', q: [['Wat heeft Tim bij zich?', 'schep', 'hamer', 'zaag'], ['Wat haalde hij uit de grond?', 'wortel', 'appel', 'worm']] },
];
const vq = ['Wat is het?', 'Van wie is het?', 'Waarom is het bijzonder?', 'Waar komt het vandaan?'];
const qMark = (s, w) => X.row(`<span class="nl-chip" data-dk-box style="width:30px;height:30px;font-size:18px">?</span>` + X.small(s), 8, w ? `width:${w}px` : '');
function spreekkaart({ level, v }, rng) {
  let h = ''; const S0 = X.nth(VERTEL, v + level);
  const luister = () => { X.readAloud(`Lees voor: ${S0.n} vertelt`, S0.s); const it = S0.q, pos = X.positions(rng, 2, 3); X.readAloud('Vraag', X.rows(it.map((q) => q[0]))); const pq = (q, i) => { const o = X.place(rng, q[1], q.slice(2), pos[i]); return rowCard(i, X.pick(o.opts.map((w) => ({ html: pc(w, 74), text: w === 'zon' ? 'als de zon schijnt' : w })), o.right, { h: 86, minW: 112, pad: 2, gap: 40, cls: 'nl-pos', keyText: w2(q[1]), calc: 'vertel' }), 98, W, 'gap:26px'); }; return X.sec(`Luister naar ${S0.n}. Omcirkel het goede plaatje.`, () => it.map(pq).join('')); };
  const w2 = (w) => (w === 'sneeuwpop' ? 'als het koud is' : w);
  if (level === 1) { h += luister(); h += X.sec('Wat neem jij mee? Teken je spreekkaart.', () => X.row(vq.slice(0, 3).map((s) => X.col(qMark(s) + `<div data-lc-open="1" style="display:flex">${X.K.drawBox(218, 320, '')}</div>`, 6)).join(''), 10)); } else if (level === 2) {
    h += luister(); h += X.sec('Maak je spreekkaart. Teken en schrijf een woord.', () => X.grid(vq.map((s) => X.col(qMark(s) + `<div data-lc-open="1" style="display:flex">${X.K.drawBox(H2, 116, '')}</div>` + X.lines(1, { w: H2, h: 40 }), 4)), 2, 8));
  } else {
    h += luister();
    h += X.sec('Maak je spreekkaart. Schrijf bij elke vraag één of twee woorden.', () => X.grid(vq.map((s) => X.col(qMark(s) + X.lines(1, { w: H2, h: 50 }), 4)), 2, 10));
    h += X.sec('Teken wat je meeneemt.', () => X.draw('', 70), { grow: true });
    h += X.sec('Hoe ging het vertellen? Kleur het rondje.', () => X.cream(X.row(['ik keek de klas aan', 'ik praatte duidelijk', 'ik gaf antwoord'].map((s) => again(1, s)).join(''), 22), W, 52, 'justify-content:center;'));
  }
  X.note('Lees de vragen op de kaart samen hardop. Het voorwerp hoeft niets te kosten: een steen, een tekening of een foto is ook goed. Na het vertellen stellen twee kinderen een vraag.'); return h;
}

/* ================================================================ G1-795 asking back */
const SNAP = [
  ['De juf zegt: “Pak je liniaal.” Bas weet niet wat een liniaal is.', 'Wat is een liniaal?', 'Mag ik naar buiten?'], ['De meester praat heel zacht. Amal verstaat hem niet.', 'Wilt u het nog een keer zeggen?', 'Hoe laat is het?'],
  ['Roos zegt: “Leg het daar neer.” Ming weet niet waar daar is.', 'Waar moet ik het neerleggen?', 'Hoe heet jij?'], ['De juf legt een spel uit. Rik weet niet wie er begint.', 'Wie mag er beginnen?', 'Wat eten we vandaag?'],
  ['Hamza hoort drie opdrachten. De laatste is hij vergeten.', 'Wat was de derde opdracht?', 'Van wie is die jas?'], ['Lot vertelt over haar cavia. Tim weet niet wat een cavia is.', 'Wat is een cavia?', 'Heb jij een fiets?'],
  ['De meester zegt: “Neem morgen gymspullen mee.” Saar weet niet wat dat zijn.', 'Wat moet ik dan meenemen?', 'Wanneer is het vakantie?'], ['Zara zegt snel een telefoonnummer. Daan kan het niet bijhouden.', 'Kun je het wat langzamer zeggen?', 'Wat is je lievelingskleur?'],
];
const ballon = (n) => `<svg width="52" height="42" viewBox="0 0 52 42" style="display:block"><path d="M8 3 H44 A6 6 0 0 1 50 9 V25 A6 6 0 0 1 44 31 H22 L12 40 L14 31 H8 A6 6 0 0 1 2 25 V9 A6 6 0 0 1 8 3 Z" fill="#FFFFFF" stroke="${T.ink}" stroke-width="2"/><text x="26" y="24" text-anchor="middle" font-family="Nunito" font-weight="800" font-size="19" fill="${T.ink}">${n}</text></svg>`;
function snap({ level, v }, rng) {
  let h = ''; const n = 4, l = mix(rng, X.deal(SNAP, n, v, 'snap' + level, 3)), pos = X.positions(rng, n, 2), tell = [];
  h += X.sec('Luister. Welke vraag helpt het kind verder? Omcirkel 1 of 2.', () => X.grid(l.map((s, i) => { const o = pos[i] ? [s[2], s[1]] : [s[1], s[2]]; tell.push(`${s[0]} Wat kan het kind vragen? 1: “${o[0]}” 2: “${o[1]}”`); return X.card(X.row(X.num(i) + scene(X.nth(['look', 'zuhoeren', 'melden', 'hand'], v + i), 130, 78, v + i) + X.pick([1, 2].map((k) => ({ html: ballon(k), text: String(k) })), pos[i], { h: 52, minW: 60, pad: 2, gap: 8, cls: 'nl-pos', calc: 'snap' }), 10), H2, 92, 'padding:0 10px;'); }), 2));
  X.readAloud('Lees voor', X.rows(tell));
  const Z = ['Wat betekent …?', 'Zeg je het nog een keer?', 'Bedoel je dat …?', 'Kun je het voordoen?'];
  if (level === 1) h += X.sec('Oefen met je maatje. Kleur een rondje bij elke vraag die je stelde.', () => X.grid(Z.map((s) => X.cream(X.row(X.t(s, 15, { read: false }) + again(2, ''), 4, 'width:100%;justify-content:space-between'), H2, 60, 'padding:0 12px;')), 2, 10)) + X.sec('Teken: ik snap iets niet en ik vraag het.', () => X.draw('', 90), { grow: true });
  else if (level === 2) {
    const mis = [['wie', 'een mens'], ['waar', 'een plek'], ['wanneer', 'een tijd']], use = X.rot(mis, v), ps = X.positions(rng, 3, 3), WP = { wie: 'juf', waar: 'huis', wanneer: 'klok', wat: 'trommel' };
    X.readAloud('Lees voor: welk plaatje past bij het vraagwoord?', X.rows(use.map((u) => `Een vraag met “${u[0]}” gaat over ${u[1]}.`)));
    h += X.sec('Luister naar het vraagwoord. Welk plaatje past erbij?', () => use.map((u, i) => { const no = X.deal(Object.values(WP).filter((x) => x !== WP[u[0]]), 2, v, u[0], 1); X.names([WP[u[0]], ...no]); return rowCard(i, ppick(rng, WP[u[0]], no, ps[i], { sz: 58, gap: 30, keyText: `${u[0]}: ${WP[u[0]]}`, calc: 'vraagwoord:' + u[0] }), 76, W, 'gap:30px'); }).join(''));
    h += X.sec('Oefen met je maatje. Kleur een rondje bij elke vraag die je stelde.', () => X.grid(Z.map((s) => X.cream(X.row(X.t(s, 15, { read: false }) + again(2, ''), 4, 'width:100%;justify-content:space-between'), H2, 56, 'padding:0 12px;')), 2, 8));
  } else {
    h += X.sec('Je maatje vertelt over zijn of haar huis. Stel drie vragen. Teken het antwoord.', () => X.drawRow(['vraag 1', 'vraag 2', 'vraag 3'], 190));
    h += X.sec('Welke vraag heb je gebruikt? Kleur het rondje.', () => X.grid(Z.map((s) => X.cream(X.row(X.t(s, 17, { read: false }) + again(1, ''), 6, 'width:100%;justify-content:space-between'), H2, 50, 'padding:0 12px;')), 2, 8));
  }
  X.note('Vragen stellen is slim: wie iets niet snapt en het vraagt, leert sneller. Zeg tegen een volwassene op school “wilt u”, tegen een kind “wil je”, zoals het op uw school gewoon is.'); return h;
}

/* ================================================================ G1-680 my languages */
/** three Dutch greetings are printed; the others come from the children themselves, in the languages of this class */
const GROET = ['hallo', 'hoi', 'dag', 'goedemorgen', 'goedemiddag'];
const PRAAT = ['Met wie praat jij jouw talen? Teken die mensen.', 'Waar hoor jij jouw talen? Teken die plek.', 'Welk liedje of boek ken jij in jouw taal? Teken het.', 'In welke taal speel jij? Teken je spel.', 'In welke taal droom of tel jij? Teken het.'];
const KIND = [['Amal', 'Amal praat Nederlands op school. Met haar oma praat ze Arabisch. Met haar buurmeisje praat ze Engels.', 3, 'Nederlands, Arabisch, Engels'], ['Sjoerd', 'Sjoerd praat thuis Fries. Op school praat hij Fries en Nederlands.', 2, 'Fries, Nederlands'], ['Daan', 'Daan praat Nederlands: thuis, op school en bij opa.', 1, 'Nederlands'], ['Ola', 'Ola praat Pools met haar vader en Nederlands met haar moeder. Met haar neefjes praat ze Pools en een beetje Duits.', 3, 'Pools, Nederlands, Duits'], ['Bas', 'Bas praat Nederlands op school. Met zijn opa praat hij Limburgs.', 2, 'Nederlands, Limburgs']];
function talen({ level, v }, rng) {
  let h = ''; const body = (bh) => svgBox(A.bodyOutline(Math.round(bh * 0.68), bh), Math.round(bh * 0.68), bh, ' data-lc-open="1" data-nl-portret="1"');
  const groet = (n) => X.sec('Zeg de groet na. Hoe zeg jij hallo? Schrijf het met hulp erbij.', () => { const l = X.rot(GROET, v * 2 + level).slice(0, 3); X.readAloud('Vraag aan de klas', 'Hoe zeg jij thuis hallo? Wie wil, doet het voor. Wij zeggen de groet samen na.'); X.note('Schrijf de groeten uit de klas op het bord, zoals het kind of zijn ouders ze schrijven. De kinderen nemen er een paar over; lege vakjes mogen leeg blijven.'); return X.grid(l.map((g) => X.cream(X.t(g, g.length > 8 ? 20 : 22, { read: false }), 156, 50, 'justify-content:center;')).concat(Array.from({ length: n - 3 }, () => X.lines(1, { w: 156, h: 50 }))), 4, 8); });
  const tel = (n) => { const l = X.rot(X.deal(KIND, n, v, 'kd' + level, 1), v); X.readAloud('Lees voor. Hoeveel talen praat het kind?', X.rows(l.map((k) => k[1]))); return X.sec('Luister. Zet voor elke taal een streepje. Hoeveel talen? Schrijf het cijfer.', () => X.row(l.map((k, i) => X.card(X.row(X.num(i) + X.col(X.t(k[0], 20, { read: false }) + `<div data-dk-box data-lc-open="1" style="width:${n > 2 ? 92 : 180}px;height:44px;border:2px dashed ${T.grid};border-radius:8px;box-sizing:border-box"></div>`, 6) + X.ans(k[2], { keyText: `${k[2]} (${k[3]})`, calc: 'talen' }), 12), (W - 10 * (n - 1)) / n, 104, 'padding:0 12px;justify-content:space-between;')).join(''), 10)); };
  if (level === 1) { h += groet(8); h += X.sec('Geef elke taal van jou een kleur. Kleur het lijf.', () => X.row(body(360) + X.col([1, 2, 3].map(() => X.row(`<span data-dk-box data-lc-open="1" style="display:block;width:44px;height:44px;border:2px solid ${T.ink};border-radius:8px;box-sizing:border-box;background:#FFFFFF"></span>` + X.lines(1, { w: 280, h: 50 }), 12)).join('') + X.small('Kies een kleur. Vraag de juf of meester om de taal op te schrijven.', 330), 18), 30)); h += X.sec(X.nth(PRAAT, v), () => X.draw('', 96), { grow: true }); } else if (level === 2) { h += groet(8); h += tel(2); h += X.sec('Geef elke taal een kleur. Waar in je lijf hoort die taal?', () => X.row(body(364) + X.col([1, 2, 3, 4].map(() => X.row(`<span data-dk-box data-lc-open="1" style="display:block;width:40px;height:40px;border:2px solid ${T.ink};border-radius:8px;box-sizing:border-box;background:#FFFFFF"></span>` + X.lines(1, { w: 320, h: 46 }), 12)).join(''), 24), 30)); } else {
    h += tel(3); h += X.sec('Kleur jouw talen in het lijf. Schrijf erbij welke taal het is.', () => X.row(body(340) + X.col([1, 2, 3, 4].map(() => X.row(`<span data-dk-box data-lc-open="1" style="display:block;width:38px;height:38px;border:2px solid ${T.ink};border-radius:8px;box-sizing:border-box;background:#FFFFFF"></span>` + X.lines(1, { w: 330, h: 46 }), 12)).join(''), 22), 34)); h += X.sec('Met wie praat jij welke taal? Teken twee mensen.', () => X.drawRow(['met …', 'met …'], 130));
  }
  X.note('Alle talen tellen: Nederlands, Fries, een streektaal, een gebarentaal en elke taal van thuis. Eén taal is ook goed. Het kind kiest zelf wat het laat zien en vertelt. Vraag nooit een kind om de hele klas iets in zijn thuistaal te zeggen als het dat niet wil.'); return h;
}

/* ================================================================ G1-495 short or long klank: hear it, read it, write it */
function kortlang({ level, v }, rng) {
  let h = ''; const pool = MKM.filter((w) => ['a', 'e', 'o', 'aa', 'ee', 'oo'].includes(L.snds(w)[1])), dot = (long) => (long ? '<svg width="34" height="14" viewBox="0 0 34 14" style="display:block"><path d="M4 7 H30" stroke="' + T.teal + '" stroke-width="5" stroke-linecap="round"/></svg>' : '<svg width="34" height="14" viewBox="0 0 34 14" style="display:block"><circle cx="17" cy="7" r="5" fill="' + T.teal + '"/></svg>');
  const kl = (w) => L.snds(w)[1], isL = (w) => ['aa', 'ee', 'oo'].includes(kl(w)), used = [], half = (n, s) => { const f = (long) => X.deal(pool.filter((w) => isL(w) === long && !used.includes(w)), n, v + level, s + long + level), l = X.unpat(rng, f(true).concat(f(false)), isL); used.push(...l); X.names(l); return l; };
  const hoor = (n) => { const it = half(n, 'lang'); return X.sec('Zeg het woord. Hoor je een lange klank (streep) of een korte klank (stip)?', () => X.grid(it.map((w) => X.card(X.row(pc(w, 58) + X.pick([{ html: dot(true), text: 'lang' }, { html: dot(false), text: 'kort' }], isL(w) ? 0 : 1, { h: 40, minW: 68, pad: 6, calc: 'duur:' + w }), 18), H2, 72, 'padding:0 14px;')), 2)); };
  const p2 = X.deal(T0.PAAR.filter((r) => /aa|oo|ee/.test(r[0] + r[1]) && r[0].replace(/(.)\1/, '$1') === r[1].replace(/(.)\1/, '$1')), 4, v + level, 'paar'); used.push(...p2.map((r) => r[0]));
  const paren = () => { const pos = X.positions(rng, 4, 2); X.names(p2.map((r) => r[0])); return X.sec('Lees de twee woorden. Omcirkel het woord bij het plaatje.', () => X.grid(p2.map((r, i) => X.card(X.row(pc(r[0], 56) + wpick(rng, r[0], [r[1]], pos[i], { fs: 22, h: 40, minW: 84, calc: 'prent:' + r[0] }), 14), H2, 70, 'padding:0 12px;')), 2)); };
  const welke = (n) => { const it = half(n, 'welke'); return X.sec('Welke letters horen bij de klank? Omcirkel.', () => X.grid(it.map((w, i) => { const k = kl(w), s = k[0], long = s + s; return X.card(X.row(pc(w, 58) + X.pick(i % 2 ? [long, s] : [s, long], (i % 2 ? [long, s] : [s, long]).indexOf(k), { fs: 24, h: 40, minW: 68, pad: 6, calc: 'klinker:' + w }), 18), H2, 72, 'padding:0 14px;'); }), 2)); };
  const schrijf = (n, midden) => { const it = half(n, 'schrijf'); return X.sec(midden ? 'Welke klank mist? Schrijf één letter voor kort, twee letters voor lang.' : 'Schrijf het woord. Eén letter voor kort, twee letters voor lang.', () => X.grid(it.map((w) => X.card(X.row(pc(w, 56) + X.sounds(L.parts(w), midden ? [0, 2] : [], { even: true, w: 48, h: 44 }), 14), H2, 70, 'padding:0 12px;')), 2)); };
  if (level === 1) h += hoor(4) + paren() + welke(2); else if (level === 2) h += paren() + welke(2) + schrijf(3, true); else h += hoor(4) + paren() + schrijf(2, false);
  X.note('Rek de klank bij het zeggen: bij “maan” kan dat, bij “kat” niet. Woorden met een r achter de klank (beer, oor) staan er niet: die klinken anders.'); return h;
}

/* ================================================================ G1-699 klanken that are easily mixed up */
function lijkt({ level, v }, rng) {
  let h = ''; const V = ['ui', 'eu', 'oe'], pv = (g) => MONO.filter((w) => L.parts(w).includes(g) && !L.parts(w).includes('oei'));
  X.note('Zeg het woord langzaam en laat de kinderen naar je mond kijken. Paren zoals vier – fier en sok – zok staan er niet: in veel streken klinken die bijna gelijk.');
  const vow = (n) => { const l0 = V.flatMap((g) => X.deal(pv(g), Math.ceil(n / 3), v, 'v' + g + level)), l = X.unpat(rng, l0.concat(X.deal(pv('oe').concat(pv('ui')).filter((w) => !l0.includes(w)), 9, v, 'vv' + level)).slice(0, n), (w) => L.parts(w).includes('oe')), pos = X.positions(rng, l.length, 3); X.names(l); return X.sec('Welke klank hoor je? Omcirkel ui, eu of oe.', () => X.grid(l.map((w, i) => { const g = V.find((q) => L.parts(w).includes(q)), o = X.place(rng, g, V.filter((q) => q !== g), pos[i]); return X.card(X.row(pc(w, 58) + X.pick(o.opts, o.right, { fs: 22, h: 40, minW: 62, pad: 4, read: false, calc: 'klank:' + w }), 14), H2, 72, 'padding:0 12px;'); }), 2)); };
  const beg = (n) => { const Q = [['b', 'p'], ['d', 't']], l = X.unpat(rng, Q.flatMap((q) => q.flatMap((c) => X.deal(MONO.filter((w) => L.snds(w)[0] === c && !['plank', 'das', 'tang'].includes(w)), n / 4, v, 'c' + c))), (w) => 'bd'.includes(L.snds(w)[0])); X.names(l); return X.sec('Met welke letter begint het? Omcirkel.', () => X.grid(l.map((w) => { const c = L.snds(w)[0], q = Q.find((x) => x.includes(c)); return X.card(X.col(pc(w, 58) + X.pick(q, q.indexOf(c), { fs: 22, h: 38, minW: 52, pad: 4, read: false, calc: 'begin:' + w }), 5, 'align-items:center'), 160, 112, 'justify-content:center;'); }), 4)); };
  const hear = (n, list, cols = 2) => { const l = X.deal(list, n, v, 'lh' + level), side = X.positions(rng, n, 2), said = []; const c = X.grid(l.map((p, i) => { const r = p[(v + i) % 2], o = side[i] ? [p[1], p[0]] : p; said.push(r); return X.card(X.row(X.num(i) + X.pick(o, o.indexOf(r), { fs: 22, h: 40, minW: 92, calc: 'luister' }), 14), H2, 54, 'padding:0 12px;'); }), cols); X.readAloud('Zeg het woord één keer', X.rows(said, ' · ')); return c; };
  const sch = (list) => X.sec('Zeg het woord. Schrijf in elk hokje één klank.', () => { X.names(list); return X.grid(list.map((w) => X.card(X.row(pc(w, 56) + X.sounds(L.parts(w), [], { h: 42 }), 14), H2, 68, 'padding:0 12px;')), 2); });
  if (level === 1) { h += vow(8); h += beg(8); } else if (level === 2) { h += X.sec('Luister goed. Omcirkel het woord dat je hoort.', () => hear(8, T0.LIJKT.v.slice(0, 9).concat(T0.LIJKT.m).filter((x) => x.length === 2))); h += vow(8); } else { h += X.sec('Luister goed. Omcirkel het woord dat je hoort.', () => hear(6, T0.LIJKT.v.concat(T0.LIJKT.m).filter((x) => x.length === 2))); const pool = ['muis', 'huis', 'duim', 'uil', 'neus', 'koe', 'boek', 'voet', 'soep', 'pen', 'bus', 'boot', 'pop', 'bel', 'doos', 'pet']; h += sch(X.deal(pool, 6, v, 'schr')); h += X.sec('Dictee: schrijf de twee woorden die je hoort.', () => { const d = X.nth(T0.LIJKT.v, v + 4); X.readAloud('Dictee', d.join(' · ')); X.pushKey('3a', d.join(', ')); return X.row(d.map((w) => X.lines(1, { w: H2, h: 54, write: w })).join(''), 10); }); }
  return h;
}

/* ================================================================ G1-882 change one klank */
const diff = (a, b) => { const p = L.parts(a), q = L.parts(b); return p.findIndex((x, i) => x !== q[i]); };
function verander({ level, v }, rng) {
  let h = ''; const steps = T0.KETEN.flatMap((k) => k.slice(1).map((w, i) => [k[i], w])).filter(([a, b]) => L.parts(a).length === 3 && L.parts(b).length === 3), PL = ['vooraan', 'midden', 'achteraan'];
  if (level === 1) {
    const l = [0, 1, 2].flatMap((p) => X.deal(steps.filter(([a, b]) => diff(a, b) === p), 2, v, 'st' + p)), m = X.unpat(rng, l, ([a, b]) => diff(a, b) === 1); X.readAloud('Zeg de twee woorden', X.rows(m.map((x) => x.join(' – '))));
    h += X.sec('Lees de twee woorden. Waar is de klank veranderd? Zet een kruis.', () => X.grid(m.map(([a, b], i) => X.card(X.row(X.num(i) + X.t(`${a} – ${b}`, 21) + X.pick(PL.map((s) => ({ html: '&nbsp;', text: s })), diff(a, b), { h: 38, minW: 38, pad: 0, gap: 0, cls: 'nl-pos', calc: `verander:${a}:${b}` }), 12, 'width:100%;justify-content:space-between'), H2, 58, 'padding:0 12px;')), 2));
    const pw = X.deal([['kat', 'pet', 'pen'], ['kip', 'kap', 'kam'], ['bot', 'boot', 'pan'], ['bel', 'bal', 'sok'], ['huis', 'muis', 'mes'], ['pit', 'pet', 'pop'], ['kok', 'sok', 'pet'], ['vis', 'vos', 'roos'], ['sok', 'rok', 'pen'], ['pop', 'pot', 'bel']].filter((r) => P[r[1]]).concat([['roos', 'doos', 'raam'], ['koek', 'boek', 'hek']]).filter((r) => { const d = L.parts(r[0]).filter((x, i) => x !== L.parts(r[1])[i]).length; return d === 1; }), 4, v, 'pw'), pos = X.positions(rng, 4, 2);
    X.names(pw.flatMap((r) => r.slice(1))); X.readAloud('Zeg: het eerste woord. Eén klank wordt anders', X.rows(pw.map((r) => { const i = diff(r[0], r[1]); const p = L.parts(r[0]), twee = p.filter((x) => x === p[i]).length > 1 ? (p.indexOf(p[i]) === i ? 'eerste ' : 'laatste ') : ''; return `${r[0]}: de ${twee}${p[i]} wordt een ${L.parts(r[1])[i]}`; })));
    h += X.sec('Luister. Welk nieuw woord krijg je? Omcirkel het plaatje.', () => X.grid(pw.map((r, i) => X.card(X.row(X.num(i) + ppick(rng, r[1], [r[2]], pos[i], { sz: 62, gap: 22, calc: 'nieuw:' + r[0] }), 20), H2, 86, 'padding:0 12px;')), 2));
    const kk = X.nth([['kat', 'kar'], ['bos', 'bus'], ['pen', 'pet'], ['tak', 'dak'], ['mug', 'muis']].slice(0, 4).concat([['zon', 'zin']]), v); h += X.sec('Schrijf het oude en het nieuwe woord.', () => X.row(X.word1(kk[0], { w: H2, h: 58 }) + X.word1(kk[1], { w: H2, h: 58, trace: true }), 10));
  } else if (level === 2) {
    const l = X.deal(steps, 10, v, 'st2');
    h += X.sec('Verander één klank. Schrijf het nieuwe woord.', () => X.grid(l.map(([a, b], i) => { const d = diff(a, b); return X.card(X.row(X.num(i) + X.col(X.t(a, 22) + `<span class="nl-snd" data-dk-box style="font-size:17px;line-height:22px">${L.parts(a)[d]} → ${L.parts(b)[d]}</span>`, 0, 'width:76px;align-items:center') + X.sounds(L.parts(b), [], { h: 44, even: true, w: 44, calc: `maak:${a}:${b}` }), 16), H2, 70, 'padding:0 12px;'); }), 2));
    h += X.sec('Kies een nieuw woord. Schrijf er een zin mee.', () => X.lines(3, { h: 60 }));
  } else {
    const k = X.deal(T0.KETEN.filter((c) => c.length === 6), 3, v, 'kt', 3);
    h += X.sec('Maak de ketting af. Elke stap verandert één klank.', () => X.col(k.map((c, i) => X.card(X.col(X.row(X.num(i) + X.t(c[0], 24) + `<span class="nl-t" data-dk-box style="font-size:20px;color:${T.teal}">→</span>` + [1, 2].map((j) => clue(c, j)).join(`<span class="nl-t" data-dk-box style="font-size:20px;color:${T.teal}">→</span>`), 10) + X.row([3, 4, 5].map((j) => clue(c, j)).join(`<span class="nl-t" data-dk-box style="font-size:20px;color:${T.teal}">→</span>`), 10), 10), W, 172, 'padding:0 14px;')).join(''), 8));
    h += X.sec('Maak zelf een ketting. Verander elke keer één klank.', () => X.row([0, 1, 2, 3].map((j) => (j ? X.lines(1, { w: 156, h: 56 }) : X.word1(X.nth(['bal', 'pen', 'zon', 'haas', 'boot'], v), { w: 156, h: 56 }))).join(''), 15));
  }
  X.note('Er staan alleen echte woorden. Zeg steeds het oude woord, dan de klank die verandert, dan het nieuwe woord.'); return h;
}
const clue = (c, j) => { const d = diff(c[j - 1], c[j]); return X.col(`<span class="nl-snd" data-dk-box style="font-size:16px;line-height:20px">${L.parts(c[j - 1])[d]} → ${L.parts(c[j])[d]}</span>` + X.sounds(L.parts(c[j]), [], { h: 40, even: true, w: 42, calc: `maak:${c[j - 1]}:${c[j]}` }), 2, 'align-items:center'); };

/* ================================================================ the pages */
const PAGES = {
  'G1-679': { fn: regels, sign: true, stage: 0, short: 'praten in de klas', aim: 'Het kind kent de afspraken voor een gesprek: vinger opsteken, luisteren, laten uitpraten en zacht praten in een groepje.', hint: ['Speel elke afspraak eerst na met een handpop die het fout doet.', 'Vraag bij elk plaatje: hoe zie je dat?', 'Laat twee kinderen de goede manier voordoen.'] },
  'G1-964': { fn: zitten, sign: true, stage: 0, short: 'zitten en je potlood vasthouden', aim: 'Het kind zit rustig en rechtop, houdt het potlood met drie vingers vast en legt het blad schuin.', hint: ['Knijpen de vingers wit? Laat het kind de handen even losschudden.', 'Doe de vier punten voor elke schrijfles samen.', 'Een driekantig potlood helpt als de greep nog lastig is.'] },
  'G1-624': { fn: klanken, sign: true, stage: 0, short: 'eerste, middelste en laatste klank', aim: 'Het kind hoort welke klank vooraan, in het midden of achteraan staat.', hint: ['Zeg de eerste klank langer: mmmaan.', 'Leg drie blokjes neer en schuif bij elke klank een blokje naar voren.', 'Zeg het woord en laat het kind de middelste klank zingen.'] },
  'G1-495': { fn: kortlang, stage: 8, short: 'korte of lange klank', aim: 'Het kind hoort of een klank kort of lang is, leest woorden als man en maan en schrijft één of twee letters.', hint: ['Laat het kind een lange klank met de hand uitrekken en bij een korte klank kort tikken.', 'Zeg de twee woorden na elkaar: man, maan. Wat hoor je?', 'Leg de letters met losse kaartjes: haal er één a weg en lees opnieuw.'] },
  'G1-685': { fn: lwz, sign: 3, stage: 2, known: 'i k m aa s v', short: 'letter, woord en zin', aim: 'Het kind weet wat een letter, een woord en een zin is en telt de woorden in een zin.', hint: ['Wijs met een vinger elk woord aan.', 'Laat een kind bij elk woord een sprong maken.', 'Knip een zin in losse woorden en leg hem samen weer goed.'] },
  'G1-731': { fn: opdelijn, stage: 4, known: L.lesson(8).known.join(' '), short: 'romp, stok en staart', aim: 'Het kind schrijft de letters op de lijn: de romp tussen de lijnen, de stok omhoog en de staart omlaag.', hint: ['Doe het met je lijf: romp is hurken, stok is staan met je armen omhoog, staart is een hand naar de grond.', 'Zet een stip waar de letter begint.', 'Laat het kind eerst zelf kiezen welk woord het best gelukt is.'] },
  'G1-903': { fn: ruimte, stage: 4, known: L.lesson(8).known.join(' '), short: 'ruimte tussen de woorden', aim: 'Het kind hoort en ziet waar een woord ophoudt en schrijft ruimte tussen de woorden.', hint: ['Zeg de zin en klap bij elk woord.', 'Lees de aan elkaar geplakte zin eerst samen hardop.', 'Laat het kind de zin zeggen en de woorden tellen vóór het schrijven.'] },
  'K-664': { fn: eenletter, stage: 6, known: L.lesson(12).known.join(' '), short: 'één letter anders', aim: 'Het kind leest precies: één andere letter maakt een ander woord.', hint: ['Zet een vinger onder de letter die anders is.', 'Lees elke rij twee keer.', 'Vraag: hoor je een korte of een lange klank?'] },
  'G1-692': { fn: versje, stage: 0, short: 'een versje uit je hoofd', aim: 'Het kind leert een kort winterversje uit het hoofd en zegt het met de goede toon.', hint: ['Zeg het versje op een dag drie keer kort, liever dan één keer lang.', 'Fluister een regel, zeg hem dan hard.', 'Laat twee kinderen om de beurt een regel zeggen.'] },
  'G1-738': { fn: doen, sign: true, stage: 0, short: 'luister goed en doe het', aim: 'Het kind onthoudt een opdracht met twee stappen en doet ze in de goede volgorde.', hint: ['Laat een kind de opdracht herhalen voordat het begint.', 'Tel de stappen mee op je vingers.', 'Speel de opdrachten ook in de gymzaal.'] },
  'G1-737': { fn: spreekkaart, sign: true, stage: 0, short: 'mijn spreekkaart', aim: 'Het kind bereidt een korte vertelbeurt voor en vertelt met een spreekkaart.', hint: ['Doe het zelf voor met drie zinnen.', 'Eén woord per vraag is genoeg.', 'Eén minuut is lang genoeg. Een kind mag ook samen met een ander vertellen.'] },
  'G1-795': { fn: snap, sign: true, stage: 0, short: 'vragen als je iets niet snapt', aim: 'Het kind merkt dat het iets niet snapt en stelt dan een vraag die helpt.', hint: ['Geef zelf het voorbeeld: “Ik snapte het niet, dus ik vroeg het.”', 'Hang de vier vragen op in de klas.', 'Laat het luisterende kind één ding herhalen.'] },
  'G1-680': { fn: talen, sign: true, stage: 0, short: 'mijn talen', aim: 'Het kind laat zien welke talen het hoort, praat of leert en vertelt erover.', hint: ['Maak eerst zelf een taalportret en vertel erbij.', 'Kinderen kiezen vaak een plek in het lijf: het hart, de mond, de handen. Vraag waarom.', 'Hang de portretten op: samen zie je hoeveel talen de klas kent.'] },
  'G1-699': { fn: lijkt, sign: true, stage: 9, short: 'klanken die op elkaar lijken', aim: 'Het kind hoort het verschil tussen ui, eu en oe en tussen b en p of d en t.', hint: ['Houd een hand voor je mond: bij de p voel je een pufje.', 'Zeg de twee woorden na elkaar en vraag wat er anders is.', 'Laat het kind na het schrijven zijn eigen woord terughakken.'] },
  'G1-882': { fn: verander, sign: true, stage: 9, short: 'verander één klank', aim: 'Het kind verandert één klank in een woord en leest of schrijft het nieuwe woord.', hint: ['Leg het woord met letterkaartjes en verwissel er één.', 'Lees eerst het hele oude woord.', 'Loopt het kind vast, zeg dan de ketting samen hardop vanaf het begin.'] },
};
const build = (id, args, ctx) => X.buildPage(id.toLowerCase().replace('-', ''), { root: { minH: 722 }, ...PAGES[id] }, args, ctx);
module.exports = { PAGES, build, pc, rowCard, svgBox, wpick, ppick, textCard, quiz, again, goed, mix, MONO, MKM, H2, PICS, P, tick, cross, VERS, RIJM, SNAP, GROET, KIND, VERTEL, scene };
