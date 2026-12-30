/**
 * _it-lit-1-prime.js: first words and sounds of Italian classe prima (Batch it-lit-1, 2026-12-30): the tombola of first sounds, the vowels,
 * from two sounds to a syllable, words known by sight, first words with their picture, pairs of near sounds, b d p, hard and soft C and G,
 * double consonants, groups of consonants. Where two letters could both give a word, the picture or the sentence leaves one only.
 */
'use strict';
const P = require('./_it-lit-1-parti.js');
const { X, W, T, sec, C, pc, H2 } = P;
const w = (s) => s.split(' ');
const V = (l, k, v, s) => X.vuoro(l, k, v, s);
const hot = (word, i, n = 1, fs = 24) => `<span class="no-t" data-dk-box data-no-read="1" style="font-size:${fs}px;line-height:${fs + 9}px;white-space:nowrap">${P.esc(word.slice(0, i))}<b style="color:${T.coral}">${P.esc(word.slice(i, i + n))}</b>${P.esc(word.slice(i + n))}</span>`;
/** a sentence with a hole and its options: items = [before, right, after, wrong…] */
const sgap = (rng, items, o = {}) => { const n = Math.min(o.n || 3, items[0].length - 2), pos = X.positions(rng, items.length, n); return X.col(items.map((q, i) => P.rowOf(i, () => `<div style="flex:1 1 auto;display:flex;align-items:center;gap:4px">${q[0] ? X.t(C(q[0]), o.fs || 21) : ''}<span class="no-ans" data-dk-box data-it-gap="1" style="width:${o.wd || 62}px;height:32px;border-style:dashed;border-width:1.6px"></span>${q[2] ? X.t(C(q[2]), o.fs || 21) : ''}</div>` + P.wpick(rng, C(q[1]), q.slice(3, 2 + n).map(C), pos[i], { fs: 18, h: 34, minW: 50, pad: 9, gap: 6, calc: 'frase:' + q[0] + '_' + q[2] }), o.h || 56)).join(''), o.gap || 6); };
/** a small word in a row of look-alikes: rows = [word, looks] */
const lampo = (rng, rows, v, h = 38) => X.col(rows.map(([g, looks], i) => { const n = [g, ...looks].some((q) => q.length > 4) ? 5 : 7, k = 2 + ((v + i) % 2), num = X.num(i), cells = X.unpat(rng, Array(k).fill(0).map(() => ({ text: C(g), right: true })).concat(rng.shuffle(looks.concat(looks)).slice(0, n - k).map((x) => ({ text: C(x), right: false }))), (c) => c.right); return X.row(num + `<div style="width:92px">${X.t(C(g), 22, { read: false })}</div><div style="flex:1 1 auto">${X.multi(cells, { h, minW: 62, fs: 18, wrap: false, keyText: `${k} volte ${C(g)}` })}</div>`, 8, `width:${W}px`); }).join(''), 6);
/** put the words in order: the first one is written already */
const ordina = (rng, l) => X.col(l.map((s, i) => { const a = C(s).split(' '), rest = a.slice(1); let sh = rng.shuffle(rest.slice()); for (let k = 0; k < 40 && sh.join() === rest.join(); k++) sh = rng.shuffle(rest.slice()); const num = X.num(i), lab = X.nextLab(); X.page().keys.push([lab, a.join(' '), '']); const cells = [...a.join(' ')].map((ch, j) => (j < a[0].length ? { ch } : null)); return X.card(X.col(X.row(num + X.row([a[0], ...sh].map((q) => `<span class="no-chip" data-dk-box style="height:34px;padding:0 12px;font-size:19px;line-height:23px">${P.esc(q)}</span>`).join(''), 8), 10) + `<div data-c3-item="${lab}" data-c3-key="${P.esc(a.join(' '))}" data-no-calc="ordine">${P.caps() ? P.quadri(cells.concat(Array(Math.max(0, 17 - cells.length)).fill(null)), { write: a.join(' '), s: cells.length > 17 ? 34 : 38 }) : P.riga([{ text: a[0], x: 16 }], { w: 640, write: a.join(' ') })}</div>`, 6), W, 104, 'padding:0 12px;'); }).join(''), 7);

/* ------------------------------------------------------------------ K-571 tombola */
const INI = { a: w('ape albero aereo ananas asino'), e: w('elefante erba elicottero'), i: w('isola imbuto igloo'), o: w('orso ombrello orologio occhio'), u: w('uva uova'), m: w('mela mano moto matita melone medusa'), l: w('luna lupo libro limone leone letto'), s: w('sole sedia semaforo sale serpente'), n: w('nave naso nido nuvola') };
const nine = (v, salt) => 'aeioumlsn'.split('').map((k, i) => [k, V(INI[k], 1, v, salt + k)[0]]);
const tombola = ({ level, v }, rng) => {
  let h = ''; const cart = rng.shuffle(nine(v, 't' + level));
  const chi = X.vuoro(cart.map((q) => q[0]).sort(), level === 1 ? 4 : 5, v, 'ch' + level), board = (sz, bh) => { P.say(cart.map((q) => q[1])); return `<div style="width:${W}px">${X.multi(cart.map(([k, q]) => ({ text: q, right: chi.includes(k), html: pc(q, sz) })), { h: bh, minW: (W - 12) / 3 - 2, pad: 0, gap: 6, calc: 'tombola' })}</div>`; };
  if (level < 3) {
    h += sec('Tombola! Ascolta il suono e fai una croce sulla figura che comincia così.', () => { X.readAloud('Suoni da chiamare (il suono, non il nome della lettera)', chi.map((c) => c.toUpperCase()).join(' · ')); return board(58, 76); });
  }
  const used = cart.map((q) => q[1]);
  if (level === 1) {
    const k = X.nth('m l s n a o'.split(' '), v), like = { m: 'mucca', l: 'lago', s: 'secchio', n: 'noci', a: 'aquilone', o: 'onda' }[k], ok = P.libere(INI[k], 3, v, 'ok', used), no = P.libere(Object.keys(INI).filter((q) => q !== k).flatMap((q) => INI[q]), 4, v, 'no', used);
    h += sec('Quali figure cominciano come la prima? Cerchiale.', () => X.row(X.cream(pc(like, 60), 84, 78, 'justify-content:center;') + `<div style="flex:1 1 auto">${P.picMulti(rng, ok, no, { sz: 58, calc: 'inizia:' + k })}</div>`, 12, `width:${W}px`)); P.say([like]);
    h += sec('Con quale lettera comincia? Cerchia.', () => P.chips(rng, P.stanzeOrder(rng, V('aeioumlsn'.split(''), 4, v, 'ch').map((c, i) => [P.libere(INI[c], 1, v, 'x', used.concat(ok, no).filter((q) => INI[c].filter((z) => !used.concat(ok, no).includes(z)).length))[0], c, ...V('aeioumlsn'.split('').filter((q) => q !== c), 2, v + i, 'd')]), 3), { h: 72, fs: 22, minW: 48 }));
    X.note('Chiamiamo il suono lungo quando si può: «mmm», «sss», «lll».');
    return h;
  }
  if (level === 2) {
    const l = P.libere(Object.values(INI).flat().filter((q) => q !== 'naso'), 6, v, 'w', used);
    h += sec('Scrivi la lettera iniziale.', () => { P.say(l); return X.grid(l.map((q, i) => P.rowOf(i, () => pc(q, 56) + X.ans(q[0].toUpperCase(), { w: 48, h: 46, calc: 'iniziale:' + q }), 78, (W - 20) / 3, 'justify-content:space-between')), 3, 8); });
    h += sec('Ascolta il suono e scrivi la lettera.', () => P.dettato(V(w('A E I O U M L S N'), 4, v, 'dt'), { cols: 4, one: true, label: 'Suoni da dire' }));
    return h;
  }
  const pairs = V('m l s n a i o'.split(' '), 5, v, 'p'), pos = X.positions(rng, 5, 3);
  h += sec('Quale figura comincia come la prima? Cerchiala.', () => X.col(pairs.map((k, i) => P.rowOf(i, () => { const [a, b] = V(INI[k], 2, v, 'pa'), no = pairs.filter((q) => q !== k); P.say([a]); return pc(a, 50) + `<div style="width:60px"></div>` + P.ppick(rng, b, [V(INI[no[(i + v) % 4]], 1, v + 1, 'n1')[0], V(INI[no[(i + v + 1) % 4]], 1, v + 2, 'n2')[0]], pos[i], { sz: 48, calc: 'come:' + a }); }, 66)).join(''), 6));
  h += sec('Prepara la tua cartella: scegli sei lettere tra A, E, I, O, U, M, L, S, N e scrivile, poi giochiamo.', () => X.row(Array.from({ length: 6 }, () => `<span class="no-ans" data-dk-box style="width:98px;height:62px"></span>`).join(''), 0, `width:${W}px;justify-content:space-between`));
  h += sec('Disegna una cosa che comincia con una delle tue lettere.', () => `<div class="no-ans" data-dk-box style="width:${W}px;height:118px"></div>`);
  X.readAloud('Figure da mostrare o da nominare per giocare', Object.keys(INI).map((k) => V(INI[k], 1, v + 2, 'g')[0]).join(' · '));
  X.note('Le lettere del gioco sono nove: A, E, I, O, U, M, L, S, N; ognuno ne sceglie sei. Vince chi le copre tutte per primo. Si gioca più volte, così vincono in tanti.');
  return h;
};

/* ------------------------------------------------------------------ K-533 vowels */
const NOMI = w('SOFIA OMAR EMMA LEONARDO IOANA NINA MATTEO AMINA LUCA DIEGO ELENA MEI GIULIA IVAN'), VOC = 'AEIOU';
const nVoc = (n) => [...n].filter((c) => VOC.includes(c)).length;
const vocali = ({ level, v }, rng) => {
  const letters = (q) => X.multi([...q].map((c) => ({ text: c, right: VOC.includes(c) })), { h: 46, minW: 46, fs: 25, pad: 4, gap: 7, justify: 'flex-start', wrap: false, calc: 'vocali:' + q });
  let h = P.regola(`${P.b('Vocali')}: A, E, I, O, U. Le altre lettere sono ${P.b('consonanti')}.`, 44);
  if (level === 1) {
    h += sec('Colora le caselle delle vocali.', () => { const c = X.unpat(rng, w('A E I O U').map((q) => ({ text: q, right: true })).concat(V(w('M L S N R T F'), 5, v, 'c').map((q) => ({ text: q, right: false }))), (q) => q.right); return X.multi(c, { h: 50, minW: 56, fs: 26, pad: 4, justify: 'space-between', wrap: false }); });
    h += sec('Questi sono nomi di bambine e bambini. Colora le vocali.', () => X.col(V(NOMI, 6, v, 'n').map((q, i) => P.rowOf(i, () => letters(q), 62)).join(''), 7));
    h += sec('Scrivi il tuo nome e colora le vocali.', () => P.writeLines(1));
    X.note('Le caselle si colorano con una matita chiara, così la lettera si legge ancora.');
    return h;
  }
  if (level === 2) {
    const l = V(NOMI, 4, v, 'm');
    h += sec('Conta le vocali di ogni nome e scrivi il numero.', () => X.grid(l.map((q, i) => P.rowOf(i, () => `<div style="flex:1 1 auto">${X.t(q, 24, { read: false })}</div>` + X.ans(String(nVoc(q)), { w: 46, h: 40, calc: 'conta:' + q }), 58, H2)), 2, 7));
    const pics = [['luna', 'L', 'U', 'NA'], ['mela', 'M', 'E', 'LA'], ['sole', 'S', 'O', 'LE'], ['mano', 'M', 'A', 'NO'], ['nido', 'N', 'I', 'DO'], ['rana', 'R', 'A', 'NA'], ['pera', 'P', 'E', 'RA'], ['dito', 'D', 'I', 'TO'], ['topo', 'T', 'O', 'PO'], ['lupo', 'L', 'U', 'PO']];
    h += sec('Quale vocale manca? Cerchiala.', () => P.gap(rng, V(pics, 6, v, 'g').map((q, i) => [...q, ...V(w('A E I O U').filter((c) => c !== q[2]), 2, v + i, 'x')]), { n: 3, h: 82 }));
    h += sec('Scrivi le cinque vocali.', () => P.writeLines(1));
    return h;
  }
  h += sec('Vocale o consonante? Cerchia.', () => P.stanze(rng, ['VOCALE', 'CONSONANTE'], V(w('A E I O U'), 3, v, 'a').map((q) => [q, 0]).concat(V(w('M L S N R P T D F'), 3, v, 'b').map((q) => [q, 1])), { h: 48, hs: 15, fs: 25 }));
  const num = 2 + (v % 2), ok = NOMI.filter((n) => nVoc(n) === num), no = NOMI.filter((n) => nVoc(n) !== num);
  h += sec(`Quali nomi hanno ${num === 2 ? 'due' : 'tre'} vocali? Cerchiali.`, () => X.multi(X.unpat(rng, V(ok, 3, v, 'o').map((q) => ({ text: q, right: true })).concat(V(no, 5, v, 'n').map((q) => ({ text: q, right: false }))), (c) => c.right), { h: 42, minW: 150, fs: 21, justify: 'space-between', gap: 8, calc: 'quante' }));
  h += sec('Ci sono solo le consonanti. Scrivi tu le vocali della figura.', () => { const l = V(w('luna mela sole mano limone rana pera moto matita topo lupo dito'), 4, v, 's'); P.say(l); return X.grid(l.map((q, i) => P.rowOf(i, () => pc(q, 56) + (() => { const lb = X.nextLab(); X.page().keys.push([lb, q.toUpperCase(), '']); return `<div data-c3-item="${lb}" data-c3-key="${q.toUpperCase()}" data-no-calc="scheletro:${q}">${P.quadri([...q.toUpperCase()].map((ch) => (VOC.includes(ch) ? null : { ch })), { write: q.toUpperCase(), s: 34 })}</div>`; })(), 76, H2)), 2, 8); });
  h += sec('Togli le vocali al tuo nome e scrivilo. Si legge ancora?', () => P.writeLines(1));
  return h;
};

/* ------------------------------------------------------------------ G1-683 syllables */
const slide = (c, vs) => X.grid(vs.map((a) => X.cream(X.col(`<span class="no-t" data-dk-box style="font-size:20px;line-height:26px;color:${T.ink}">${c}${c}${c}…${a}</span><span class="no-t" data-dk-box style="font-size:27px;line-height:32px;color:${T.teal}">${c}${a}</span>`, 0, 'align-items:center;width:100%'), (W - 40) / 5, 66, 'justify-content:center;')), 5, 8);
const SY1 = [['mela', 'ME', 'MA', 'LE'], ['mano', 'MA', 'MO', 'LA'], ['moto', 'MO', 'MU', 'LO'], ['melone', 'ME', 'MO', 'LE'], ['lumaca', 'LU', 'LI', 'MU'], ['luna', 'LU', 'LO', 'MU'], ['limone', 'LI', 'LE', 'MI'], ['leone', 'LE', 'LA', 'ME'], ['matita', 'MA', 'ME', 'LA'], ['lago', 'LA', 'LO', 'MA'], ['mulino', 'MU', 'MO', 'LU']];
const SY2 = [['sole', 'SO', 'SU', 'NO'], ['nave', 'NA', 'NE', 'SA'], ['nido', 'NI', 'NU', 'SI'], ['sedia', 'SE', 'SA', 'NE'], ['naso', 'NA', 'NO', 'SA'], ['sale', 'SA', 'SE', 'NA'], ['semaforo', 'SE', 'SI', 'NE'], ['noci', 'NO', 'NA', 'SO'], ['nuvola', 'NU', 'NI', 'SU'], ['sirena', 'SI', 'SO', 'NI']].filter((q) => P.isPic(q[0]));
const GIRA = [w('MA AM'), w('LI IL'), w('NU UN'), w('SO OS'), w('NE EN'), w('AL LA'), w('IN NI'), w('US SU'), w('EM ME'), w('ON NO')];
const sillaba = ({ level, v }, rng) => {
  let h = '';
  const vs = X.rot(w('A E I O U'), v);
  if (level < 3) {
    const [c1, c2] = level === 1 ? ['M', 'L'] : ['S', 'N'];
    h += sec('Tieni il suono finché arriva la vocale. Leggi con la classe.', () => X.col(slide(c1, w('A E I O U')) + slide(c2, w('A E I O U')), 8));
    h += sec(level === 1 ? 'Ascolta e cerchia la sillaba.' : 'Ascolta bene: quale lettera viene prima? Cerchia.', () => P.ascolta(rng, level === 1 ? V([w('MA ME LA'), w('LU LO MU'), w('MI LI ME'), w('LE ME LA'), w('MO MU LO'), w('LI LE MI'), w('MU MO LU'), w('LA MA LO')], 4, v, 'a') : V(GIRA, 4, v, 'g'), { h: 54, minW: 66, fs: 23 }));
    h += sec('Con quale sillaba comincia? Cerchia.', () => P.chips(rng, V(level === 1 ? SY1 : SY2, 6, v, 's'), { h: 78, minW: 54, fs: 21 }));
    h += sec('Scrivi le sillabe.', () => P.quadri([c1 + vs[0], c2 + vs[1], c1 + vs[2], c2 + vs[3]].flatMap((s, i) => [...(i ? [null] : []), ...[...s].map((ch) => ({ ch, mode: i ? 'trace' : 'ink' }))]).concat(Array(6).fill(null))));
    return h;
  }
  h += sec('Ascolta e scrivi la sillaba.', () => P.dettato(V(w('MU LI SO NA ME LA NO SE MI LU'), 6, v, 'd'), { cols: 3, label: 'Sillabe da dettare' }));
  const pr = V(w('mela luna sole naso mano sale lama'), 4, v, 'w');
  h += sec('Unisci due sillabe e scrivi la parola della figura.', () => { P.say(pr); return X.grid(pr.map((q, i) => P.rowOf(i, () => pc(q, 54) + (() => { const s = P.syl(q).map(C), sh = (v + i) % 2 ? [s[1], s[0]] : s, lb = X.nextLab(); X.page().keys.push([lb, C(q), '']); return X.col(X.row(sh.map((z) => `<span class="no-chip" data-dk-box style="height:30px;min-width:44px;padding:0 8px;font-size:18px;line-height:22px">${z}</span>`).join(''), 8) + `<div data-c3-item="${lb}" data-c3-key="${C(q)}" data-no-calc="unisci:${q}">${P.quadEmpty(4, { write: C(q) })}</div>`, 5); })(), 92, H2)), 2, 8); });
  h += sec('Leggi e cerchia la figura giusta.', () => { const rest = w('mela luna sole naso mano sale lama').filter((q) => !pr.includes(q)), all = w('limone leone isola mulino').concat(rest); return P.leggi(rng, V(all, 3, v, 'l').map((q, i) => [q, q, ...V(all.filter((z) => z !== q), 2, v + i, 'z')]), { h: 62, sz: 46 }); });
  X.note('Diciamo la sillaba intera, non le due lettere separate. Chi si ferma tiene lungo il primo suono.');
  return h;
};

/* ------------------------------------------------------------------ G1-712, G1-717 words known by sight */
const VISTA = {
  'G1-712': { words: w('È IL UN NON MAMMA C’È'), rows: [['IL', w('LI IN AL')], ['UN', w('NU IN UNA')], ['NON', w('NO NONO UN')], ['È', w('E A I')], ['MAMMA', w('MAMME MANNA MIMMA')], ['C’È', w('CE È CI')]],
    gaps: [['LA MELA', 'È', 'MIA.', 'IL', 'UN'], ['', 'IL', 'LEONE È SOLO.', 'È', 'NON'], ['C’È', 'UN', 'LIMONE.', 'È', 'NON'], ['IL MULO', 'NON', 'È UN LEONE.', 'IL', 'UN'], ['NINO', 'NON', 'SUONA.', 'UN', 'IL'], ['', 'IL', 'SALE È MIO.', 'NON', 'È'], ['LA LUNA NON', 'È', 'SOLA.', 'UN', 'IL'], ['', 'NON', 'È UNA MELA.', 'IL', 'UN']],
    testi: [['IL LEONE NON È UN MULO.', 'IL MULO È MIO.', 'NON È UN LEONE.'], ['MAMMA, C’È UN LIMONE!', 'NON È UN MELONE.', 'IL LIMONE È MIO.'], ['È UN MELO?', 'NON È UN MELO.', 'IL MELO È LÌ.'], ['IL NANO NON È SOLO.', 'C’È UN MULO.', 'IL NANO È LÌ.'], ['C’È LA LUNA.', 'IL SOLE NON C’È.', 'È IL SOLE, NON UN LIMONE.']], seek: ['È', 'NON', 'IL', 'UN'],
    ord: ['IL LEONE È SOLO.', 'È UN MULO.', 'NON È UN LIMONE.', 'LA MELA È MIA.', 'C’È UN MELONE.', 'IL MULO È LÌ.'], free: 'Scrivi una frase con È.' },
  'G1-717': { words: w('IN SÌ CON PAPÀ'), rows: [['IN', w('NI IL UN')], ['SÌ', w('IS SI SE')], ['CON', w('NON CO CONO')], ['PAPÀ', w('PAPA PUPA PIPA')], ['NON', w('CON NONO UN')]],
    gaps: [['IL LUPO È', 'IN', 'TANA.', 'CON', 'SÌ'], ['PANE', 'CON', 'OLIO.', 'IN', 'SÌ'], ['LA NAVE È', 'IN', 'MARE.', 'CON', 'SÌ'], ['IL TOPO È', 'CON', 'UN TOPO.', 'SÌ', 'PAPÀ'], ['', 'PAPÀ', 'È SERENO.', 'IN', 'CON'], ['', 'SÌ', ', LA RETE È PIENA!', 'IN', 'CON'], ['', 'PAPÀ', 'TIRA LA RETE.', 'CON', 'IN'], ['TITO SUONA', 'CON', 'NINA.', 'IN', 'SÌ']],
    testi: [['PAPÀ È IN MARE CON TITO.', 'SÌ, LA RETE È PIENA!', 'PAPÀ TIRA CON TITO.'], ['PAPÀ È IN PINETA.', 'È CON NINA.', 'C’È UN TOPO IN TANA?', 'SÌ!'], ['IL LUPO È IN TANA.', 'È CON UN LUPO NERO.', 'È SERA IN PINETA.'], ['PAPÀ, IL PANE È CON OLIO?', 'SÌ, CON OLIO E SALE.', 'IL SALE È IN MANO A PAPÀ.'], ['NINA È IN PINETA?', 'SÌ!', 'PAPÀ È CON TITO.']], seek: ['IN', 'CON', 'PAPÀ', 'SÌ'],
    ord: ['IL LUPO È IN TANA.', 'PAPÀ È CON NINA.', 'NINA È IN PINETA.', 'SÌ, È UN TOPO.', 'TITO È CON PAPÀ.', 'LA RETE È PIENA.'], free: 'Scrivi una frase con CON.' },
};
const count = (txt, s) => txt.join(' ').split(/[\s.,!?]+/).filter((q) => q === s).length;
const vista = (key) => ({ level, v }, rng) => {
  const D = VISTA[key]; let h = '';
  if (level === 1) {
    h += sec('Leggi insieme alla classe.', () => P.leggiInsieme(D.words, { fs: 28, h: 72 }));
    h += sec('Cerca la parola nella riga e cerchiala tutte le volte.', () => lampo(rng, V(D.rows, 5, v, 'r'), v, 44));
    h += sec('Ripassa e copia le parole.', () => X.col(V(D.words.filter((q) => !/’/.test(q)), 4, v, 'c').map((q) => P.quadri([...q].map((ch) => ({ ch })).concat([null], [...q].map((ch) => ({ ch, mode: 'trace' })), [null], Array(Math.max(0, 17 - 2 * q.length - 2)).fill(null)))).join(''), 7));
    X.note('Queste parole si riconoscono in un colpo d’occhio: sono piccole e tornano sempre.');
    return h;
  }
  if (level === 2) {
    const tx = X.nth(D.testi, v), ap = tx.join(' ').split(/[\s.,!?]+/).filter((q) => /’/.test(q)).flatMap((q) => q.split('’')), sk = D.seek.filter((s) => !ap.includes(s)).map((s) => [s, count(tx, s)]).filter((q) => q[1] > 0).slice(0, 3);
    h += sec('Leggi il testo.', () => P.testo(tx, { fs: 23, lh: 36, sz: 0 })); // È is not asked for where the text has C’È too
    h += sec('Quante volte c’è? Cerchia le parole nel testo e scrivi il numero.', () => X.row(sk.map(([s, n], i) => P.rowOf(i, () => X.t(s, 23, { read: false }) + X.ans(String(n), { w: 46, h: 40, calc: 'volte:' + s }), 58, (W - 20) / sk.length, 'justify-content:space-between')).join(''), 10));
    h += sec('Quale parola manca? Cerchiala.', () => sgap(rng, V(D.gaps, 5, v, 'g')));
    return h;
  }
  const od = V(D.ord, 3, v, 'o');
  h += sec('Metti in ordine le parole e scrivi la frase.', () => ordina(rng, od));
  h += sec('Quale parola manca? Cerchiala.', () => sgap(rng, V(D.gaps.filter((q) => !od.includes([q[0], q[1], q[2]].filter(Boolean).join(' '))), 3, v + 1, 'h')));
  h += sec(D.free, () => P.quadEmpty(17));
  X.note('La prima parola della frase è già scritta. L’ultima frase è libera.');
  return h;
};

/* ------------------------------------------------------------------ G1-713 */
const PP = { mela: w('mele mola'), luna: w('lana lune'), sole: w('sale solo'), naso: w('nasi nano'), mano: w('nano mani'), leone: w('leoni limone'), limone: w('limoni leone'), sale: w('sole sala'), mulino: w('mulini mulo'), lama: w('lana lame'), isola: w('isole sola') };
const PK = Object.keys(PP), PLU = { mela: ['LA MELA', 'LE MELE'], limone: ['IL LIMONE', 'I LIMONI'], leone: ['IL LEONE', 'I LEONI'], mano: ['LA MANO', 'LE MANI'], mulino: ['IL MULINO', 'I MULINI'] };
const PLk = w('mela limone leone mano mulino');
const mult = (q, n, sz) => `<div style="display:flex;gap:2px;align-items:center">${Array.from({ length: n }, () => pc(q, sz)).join('')}</div>`;
const prime = ({ level, v }, rng) => {
  let h = '';
  if (level === 1) {
    const l = V(PK, 5, v, 'a'), rest = P.libere(PK, 4, v, 'b', l);
    h += sec('Leggi la parola e cerchia la figura giusta.', () => P.leggi(rng, l.map((q, i) => [q, q, ...V(PK.filter((z) => z !== q), 2, v + i, 'z')]), { h: 66, sz: 50 }));
    h += sec('Leggi le due parole. Quale dice la figura? Cerchia.', () => P.nomi(rng, rest.map((q) => [q, q, PK.filter((z) => z !== q)[(v + q.length) % 10]]), { n: 2, h: 74, minW: 96 }));
    return h;
  }
  if (level === 2) {
    const l = V(PK, 6, v, 'c');
    h += sec('Attenzione, le parole si somigliano! Cerchia la parola della figura.', () => P.nomi(rng, l.map((q) => [q, q, ...PP[q]]), { n: 3, cols: 1, h: 62, minW: 120, fs: 20, og: 14, sz: 48, gap: 6 }));
    h += sec('Scrivi la parola nelle caselle: una casella, una sillaba.', () => P.scrivi(P.libere(PK.filter((q) => q !== 'naso'), 2, v, 'd', l.concat(l.flatMap((q) => PP[q])))));
    h += sec('Copia la parola che ti piace di più.', () => P.quadEmpty(17));
    return h;
  }
  const l = V(PLk, 4, v, 'e'), pos = X.positions(rng, 4, 3), many = X.rot([1, 0, 1, 0], v), all = PLk;
  h += sec('Leggi le due parole e cerchia la figura giusta.', () => X.col(l.map((q, i) => P.rowOf(i, () => { const o = all.filter((z) => z !== q)[(v + i) % 4], cand = [{ q, n: many[i] ? 3 : 1 }, { q, n: many[i] ? 1 : 3 }, { q: o, n: many[i] ? 3 : 1 }], pl = X.place(rng, cand[0], cand.slice(1), pos[i]); P.say([q, o]); return `<div style="flex:1 1 auto">${X.t(PLU[q][many[i]], 23)}</div>` + X.pick(pl.opts.map((c) => ({ html: mult(c.q, c.n, 40), text: `${c.n} × ${c.q}` })), pl.right, { h: 52, minW: 130, pad: 2, gap: 8, cls: 'no-pos', calc: 'uno-tanti:' + q }); }, 64)).join(''), 6));
  const VE = [['È UNA MELA.', 'mela', true], ['È UN LEONE.', 'limone', false], ['È LA LUNA.', 'luna', true], ['È IL SOLE.', 'sale', false], ['È UN LIMONE.', 'limone', true], ['È UNA MANO.', 'mulino', false], ['È UN LAMA.', 'lama', true], ['È UN MULINO.', 'isola', false]], nt = 1 + (v % 3), ver = V(VE.filter((q) => q[2]), nt, v, 'v').concat(V(VE.filter((q) => !q[2]), 4 - nt, v, 'vf'));
  h += sec('Leggi e cerchia: sì o no?', () => P.vero(rng, ver, { h: 58, sz: 46 }));
  h += sec('Scrivi: che cosa c’è?', () => { const q = P.libere(PK.filter((q) => q !== 'naso' && q !== 'sale'), 1, v, 'f', PLk.concat(ver.map((z) => z[0].replace(/[.]/g, ''))))[0]; P.say([q]); return X.row(pc(q, 60) + (() => { const lb = X.nextLab(); X.page().keys.push([lb, q.toUpperCase(), '']); return `<div data-c3-item="${lb}" data-c3-key="${q.toUpperCase()}" data-no-calc="scrivi:${q}">${P.quadEmpty(8, { write: q.toUpperCase() })}</div>`; })(), 16); });
  return h;
};

/* ------------------------------------------------------------------ G1-699 near sounds */
const NEAR = { VF: [w('vaso volpe violino vestito'), w('fata fiore fungo foca farfalla')], PB: [w('pane pera penna pizza polpo'), w('balena banana barca borsa')], TD: [w('topo torta tenda tavolo telefono'), w('dado dito delfino dente')], MN: [w('mela mano moto matita'), w('nave naso nido nuvola')] };
const START2 = [['vaso', '', 'V', 'ASO', 'F'], ['fiore', '', 'F', 'IORE', 'V'], ['pane', '', 'P', 'ANE', 'B'], ['balena', '', 'B', 'ALENA', 'P'], ['nuvola', '', 'N', 'UVOLA', 'M'], ['mela', '', 'M', 'ELA', 'N'], ['tenda', '', 'T', 'ENDA', 'D'], ['delfino', '', 'D', 'ELFINO', 'T'], ['pera', '', 'P', 'ERA', 'B'], ['foca', '', 'F', 'OCA', 'V'], ['volpe', '', 'V', 'OLPE', 'F'], ['matita', '', 'M', 'ATITA', 'N'], ['nave', '', 'N', 'AVE', 'M'], ['barca', '', 'B', 'ARCA', 'P']];
const MID = [['tavolo', 'TA', 'V', 'OLO', 'F'], ['lupo', 'LU', 'P', 'O', 'B'], ['nido', 'NI', 'D', 'O', 'T'], ['nave', 'NA', 'V', 'E', 'F'], ['matita', 'MATI', 'T', 'A', 'D'], ['limone', 'LI', 'M', 'ONE', 'N'], ['luna', 'LU', 'N', 'A', 'M'], ['robot', 'RO', 'B', 'OT', 'P'], ['radio', 'RA', 'D', 'IO', 'T'], ['semaforo', 'SEMA', 'F', 'ORO', 'V'], ['vestito', 'VESTI', 'T', 'O', 'D'], ['uva', 'U', 'V', 'A', 'F']];
const vicini = ({ level, v }, rng) => {
  let h = ''; const say = X.rot(Object.keys(NEAR), v);
  if (level === 1) {
    h += P.regola(`Mano sulla gola: con ${P.b('V')}, ${P.b('B')}, ${P.b('D')} la gola trema; con ${P.b('F')}, ${P.b('P')}, ${P.b('T')} no.`, 44);
    const s8 = X.unpat(rng, say.concat(say).map((k, i) => ({ k, side: (i + (i > 3 ? 1 : 0) + v) % 2 })), (q) => q.side), pos = X.positions(rng, 8, 2);
    h += sec('Quale figura comincia con questo suono? Cerchiala.', () => X.grid(s8.map((q, i) => P.rowOf(i, () => { const g = q.k[q.side], r = V(NEAR[q.k][q.side], 1, v + i, 'r')[0], x = V(NEAR[q.k][1 - q.side], 1, v + i, 'x')[0]; return `<div style="flex:1 1 auto">${X.snd(g, 32)}</div>` + P.ppick(rng, r, [x], pos[i], { sz: 58, calc: 'suono:' + g }); }, 82, H2)), 2, 7));
    h += sec('Ascolta il suono e scrivi la lettera.', () => P.dettato(V(w('V F P B T D M N'), 4, v, 'd'), { cols: 4, one: true, label: 'Suoni da dire (il suono, non il nome)' }));
    X.note('Diciamo i due nomi ad alta voce con la mano sulla gola. M e N: con M le labbra si chiudono, con N no.');
    return h;
  }
  if (level === 2) {
    const l = V(START2, 8, v, 's');
    h += sec('Quale lettera manca all’inizio? Cerchiala.', () => P.gap(rng, l, { h: 94 }));
    h += sec('Scrivi la lettera iniziale.', () => { const m = P.libere(w('vaso fata pane balena topo dado mela nave volpe foca pera barca torta dito mano nido'), 4, v, 'w', l.map((q) => q[0])); P.say(m); return X.row(m.map((q, i) => P.rowOf(i, () => pc(q, 54) + X.ans(q[0].toUpperCase(), { w: 46, h: 44, calc: 'iniziale:' + q }), 74, (W - 30) / 4, 'justify-content:space-between')).join(''), 10); });
    return h;
  }
  h += sec('La lettera nascosta è in mezzo. Cerchiala.', () => P.gap(rng, V(MID, 6, v, 'm'), { h: 86 }));
  h += sec('Ascolta: quale delle due parole dico? Cerchiala.', () => P.ascolta(rng, V([w('DITO TITO'), w('MANO NANO'), w('TOPO DOPO'), w('VARI FARI'), w('BERE PERE'), w('DUE TUE'), w('REMO RENO'), w('NOTO MOTO')], 6, v, 'c').map((q, i) => ((v + i) % 2 ? [q[1], q[0]] : q)), { h: 52, minW: 88 }));
  h += sec('Scrivi la parola della figura.', () => P.scrivi(P.libere(w('vaso pane dado mano topo nave pera fata'), 2, v, 'z', w('dito tito mano nano topo dopo noto moto'))));
  return h;
};

/* ------------------------------------------------------------------ G1-726 b d p */
const BDP = [['dado', '', 'd', 'ado', 'b', 'p'], ['pane', '', 'p', 'ane', 'b', 'd'], ['banana', '', 'b', 'anana', 'd', 'p'], ['dito', '', 'd', 'ito', 'b', 'p'], ['pera', '', 'p', 'era', 'd', 'b'], ['balena', '', 'b', 'alena', 'p', 'd'], ['lupo', 'lu', 'p', 'o', 'b', 'd'], ['nido', 'ni', 'd', 'o', 'b', 'p'], ['abete', 'a', 'b', 'ete', 'd', 'p'], ['robot', 'ro', 'b', 'ot', 'd', 'p'], ['topo', 'to', 'p', 'o', 'd', 'b'], ['sedia', 'se', 'd', 'ia', 'b', 'p'], ['barca', '', 'b', 'arca', 'd', 'p'], ['dente', '', 'd', 'ente', 'b', 'p']];
const FALSE = { dado: 'bado', lupo: 'lubo', nido: 'nibo', pera: 'dera', abete: 'adete', banana: 'danana', balena: 'dalena', robot: 'rodot', topo: 'tobo', dito: 'bito', pane: 'dane', sedia: 'sebia', barca: 'darca', dente: 'bente' };
const bdp = ({ level, v }, rng) => {
  let h = '';
  if (level === 1) {
    h += sec('Guarda come si scrivono.', () => X.row([['b', 'prima l’asta, poi la pancia', 'banana'], ['d', 'prima la pancia, poi l’asta', 'dado'], ['p', 'l’asta scende sotto la riga', 'pane']].map(([c, s, q]) => { P.say([q]); return X.cream(X.row(X.col(X.snd(c, 40) + pc(q, 42), 2, 'align-items:center;width:56px') + `<div class="no-p" data-dk-box data-c3-fit="1" style="font-size:16px;line-height:22px;width:118px">${s}</div>`, 8), (W - 20) / 3, 104, 'padding:0 10px;'); }).join(''), 10));
    h += sec('Cerca nella riga la lettera uguale alla prima e cerchiala tutte le volte.', () => P.trova(rng, X.rot(['b', 'd', 'p'], v).concat([X.nth(['d', 'p', 'b'], v), X.nth(['p', 'b', 'd'], v)]).map((g, i) => [g, w('b d p q').filter((q) => q !== g), 4 + ((v + i) % 2)]), { n: 11, h: 40 }));
    h += sec('Ripassa e scrivi.', () => X.col(X.rot(['b', 'd', 'p'], v).map((c) => P.rigaLetter(c)).join(''), 4));
    X.note('Aiuto con le mani: pugni chiusi e pollici in su, la sinistra fa la b, la destra fa la d.');
    return h;
  }
  if (level === 2) {
    h += sec('Quale lettera manca? Cerchiala.', () => P.gap(rng, V(BDP, 8, v, 'g'), { n: 3, h: 86 }));
    h += sec('Scrivi le lettere sotto dettatura.', () => P.dettato(X.rot(w('b d p d'), v), { cols: 4, one: true, label: 'Suoni da dire' }));
    return h;
  }
  const l = V(Object.keys(FALSE), 6, v, 'f');
  h += sec('Quale delle due è la parola della figura? Cerchiala.', () => P.nomi(rng, l.map((q) => [q, q, FALSE[q]]), { n: 2, h: 76, minW: 92 }));
  const fs3 = V(['Il lupo dorme al buio.', 'Il topo vede una pera.', 'La barca porta due leoni.', 'Il robot parla piano.', 'La banana è del bimbo.'], 3, v, 's');
  h += sec('Cerca b, d e p nella frase. Quante sono in tutto? Scrivi il numero.', () => X.col(fs3.map((s, i) => P.rowOf(i, () => `<div style="flex:1 1 auto">${X.t(s, 22)}</div>` + X.ans(String([...s.toLowerCase()].filter((c) => 'bdp'.includes(c)).length), { w: 48, h: 40, calc: 'bdp:' + s }), 56)).join(''), 6));
  h += sec('Scrivi la parola della figura.', () => P.scrivi(P.libere(w('dado lupo nido pera topo dito pane sedia divano pala panda polpo'), 2, v, 'z', l.concat(fs3))));
  return h;
};

/* ------------------------------------------------------------------ G1-056 C and G */
const CG1 = [['cane', 0, 'casa', 'cena', 'cibo'], ['cena', 0, 'cesto', 'coda', 'cubo'], ['gatto', 0, 'gola', 'gelo', 'giro'], ['gelato', 0, 'pagina', 'lago', 'gufo'], ['cubo', 0, 'amico', 'dolce', 'cinema'], ['cibo', 0, 'luce', 'cose', 'fuoco'], ['gufo', 0, 'riga', 'magia', 'gelo'], ['giro', 0, 'gelo', 'gara', 'fungo'], ['coda', 0, 'foca', 'noce', 'cielo'], ['gola', 0, 'lago', 'gita', 'pagina']];
const CG2 = [['chiodo', 0, 'oche', 'cinema', 'bacio'], ['ghiro', 0, 'gara', 'giro', 'gente'], ['chiave', 0, 'cane', 'cena', 'luce'], ['righe', 2, 'gola', 'gelo', 'gita'], ['oche', 1, 'fuochi', 'dolci', 'cibo'], ['funghi', 3, 'laghi', 'magia', 'gelo'], ['chilo', 0, 'cubo', 'cielo', 'noce'], ['laghi', 2, 'gufo', 'pagina', 'giro']];
const ROOM = { cd: w('cubo oche chiave casa amico foca fuochi coda'), cm: w('cena bacio cinema luce cibo dolce cielo noce'), gd: w('lago funghi riga gara gufo gola ghiro righe'), gm: w('giro pagina gente gelo magia gita gelato gentile') };
const suonoCG = ({ level, v }, rng) => {
  const D = level === 1 ? CG1 : CG2; let h = '';
  const head = (t, i) => ({ html: hot(t, i, 1, 18), text: t });
  if (level < 3) {
    const l = V(D, 6, v, 'c' + level), pos = X.positions(rng, 6, 3);
    h += P.regola(level === 1 ? `${P.b('C')} e ${P.b('G')} cambiano suono: guarda la vocale che viene dopo.` : `Con ${P.b('H')} il suono resta duro: ${P.b('chi, che, ghi, ghe')}.`, 44);
    h += sec('In quale parola la C o la G ha lo stesso suono della lettera arancione?', () => X.col(l.map((q, i) => P.rowOf(i, () => `<div style="width:130px">${hot(q[0], q[1])}</div>` + P.wpick(rng, q[2], q.slice(3), pos[i], { fs: 21, h: 38, minW: 112, gap: 12, calc: 'suono:' + q[0] }), 58)).join(''), 6));
    const pg = level === 1 ? [['casa', 0], ['cubo', 0], ['gatto', 0], ['gufo', 0], ['gonna', 0], ['cuore', 0], ['cestino', 1], ['ciliegie', 1], ['gelato', 1], ['giraffa', 1], ['girasole', 1]] : [['chiave', 0], ['chiodo', 0], ['chitarra', 0], ['ghianda', 0], ['gelato', 1], ['giraffa', 1], ['ciliegie', 1], ['cestino', 1]];
    h += sec('Di’ il nome. Il primo suono è duro o dolce? Cerchia.', () => P.stanze(rng, ['duro', 'dolce'], V(pg.filter((q) => !q[1]), 3, v, 'p').concat(V(pg.filter((q) => q[1]), 3, v, 'q')), { pics: true, h: 64, sz: 52, minW: 60 }));
    X.note('Duro: come in «casa» e «gatto». Dolce: come in «cena» e «gelato».');
    return h;
  }
  const use = [];
  const two = (a, b2, ha, hb, salt) => { const x = V(ROOM[a], 3, v, salt), y = V(ROOM[b2], 3, v, salt); use.push(...x, ...y); return P.stanze(rng, [ha, hb], x.map((q) => [q, 0]).concat(y.map((q) => [q, 1])), { h: 54, minW: 66 }); };
  h += sec('La C: come in «cane» o come in «cena»? Cerchia.', () => two('cd', 'cm', head('cane', 0), head('cena', 0), 'r'));
  h += sec('La G: come in «gatto» o come in «gelo»? Cerchia.', () => two('gd', 'gm', head('gatto', 0), head('gelo', 0), 's'));
  h += sec('Ascolta e scrivi le parole.', () => P.dettato(P.libere(w('cera gara ciao chilo gita ghiro cura vicino gelati fuoco maghi oca'), 4, v, 'd', use.concat(w('cane cena gatto gelo'))), { label: 'Dettato' }));
  X.note('Prima si legge la parola, poi si sceglie: è l’orecchio che decide.');
  return h;
};

/* ------------------------------------------------------------------ G1-806 doubles */
const DUE = w('gatto palla pizza letto mucca cavallo farfalla bottone cappello penna gonna zucca trattore gallo'), UNA = w('luna topo cane matita limone patata banana pera carota rana nave sole');
const DD = [['gatto', 'ga', 'tt', 'o'], ['palla', 'pa', 'll', 'a'], ['pizza', 'pi', 'zz', 'a'], ['mucca', 'mu', 'cc', 'a'], ['cappello', 'ca', 'pp', 'ello'], ['bottone', 'bo', 'tt', 'one'], ['penna', 'pe', 'nn', 'a'], ['gonna', 'go', 'nn', 'a'], ['zucca', 'zu', 'cc', 'a'], ['gallo', 'ga', 'll', 'o'], ['letto', 'le', 'tt', 'o'], ['cavallo', 'cava', 'll', 'o']];
const wrongD = (d, i) => V(w('tt ll zz cc pp nn ss mm').filter((q) => q !== d), 2, i + 1, 'wd' + d);
const LA = [['matita', 'ma', 't', 'ita', 'tt'], ['gonna', 'go', 'nn', 'a', 'n'], ['patata', 'pa', 't', 'ata', 'tt'], ['gallina', 'ga', 'll', 'ina', 'l'], ['carota', 'ca', 'r', 'ota', 'rr'], ['pizza', 'pi', 'zz', 'a', 'z'], ['limone', 'li', 'm', 'one', 'mm'], ['mucca', 'mu', 'cc', 'a', 'c'], ['banana', 'ba', 'n', 'ana', 'nn'], ['tetto', 'te', 'tt', 'o', 't'], ['telefono', 'te', 'l', 'efono', 'll'], ['cavallo', 'cava', 'll', 'o', 'l']];
const doppie = ({ level, v }, rng) => {
  let h = '';
  if (level === 1) {
    h += P.regola(`Sulla doppia la voce si ferma un momento: ${P.b('gat-to')}, ${P.b('pal-la')}.`, 44);
    const d = V(DUE.filter((q) => !/gatto|palla/.test(q)), 5, v, 'd'), u = V(UNA, 5, v, 'u');
    h += sec('Di’ il nome. Senti la doppia? Cerchia sì o no.', () => P.stanze(rng, ['sì', 'no'], d.map((q) => [q, 0]).concat(u.map((q) => [q, 1])), { pics: true, h: 72, sz: 58, minW: 54, hs: 18 }));
    h += sec('Batti le mani e scrivi quante sillabe ci sono.', () => { const l = P.libere(DUE.concat(UNA), 3, v, 'b', d.concat(u, ['gatto', 'palla'])); P.say(l); return X.row(l.map((q, i) => P.rowOf(i, () => pc(q, 54) + X.ans(String(P.syl(q).length), { w: 46, h: 42, calc: 'sillabe:' + q }), 74, (W - 20) / 3, 'justify-content:space-between')).join(''), 10); });
    X.note('Diciamo il nome due volte: prima normale, poi lento, fermandoci sulla doppia. Dove in casa si parla diversamente, ascoltiamo la parola detta dall’insegnante.');
    return h;
  }
  if (level === 2) {
    const l = V(DD, 6, v, 'g');
    h += sec('Quale doppia manca? Cerchiala.', () => P.gap(rng, l.map((q, i) => [...q, ...wrongD(q[2], v + i)]), { n: 3, h: 88 }));
    h += sec('Dividi le parole in sillabe: scrivi una sillaba in ogni casella.', () => P.scrivi(P.libere(w('pizza palla mucca penna gatto zucca gallo letto gonna bottone cavallo cappello'), 4, v, 's', l.map((q) => q[0]))));
    return h;
  }
  const l = V(LA, 6, v, 'l'); 
  h += sec('Una lettera o due? Guarda la figura e cerchia.', () => P.gap(rng, l, { n: 2, h: 86 }));
  h += sec('Leggi la frase. Quante parole hanno una doppia? Scrivi il numero.', () => X.col(V(['Il gatto dorme sul tetto.', 'La mucca è bella.', 'Il nonno mangia la pizza.', 'La farfalla è gialla e rossa.', 'La rana salta nel lago.', 'La mamma cuce il cappello.', 'Il topo mangia una noce.'], 3, v, 'f').map((s, i) => P.rowOf(i, () => `<div style="flex:1 1 auto">${X.t(s, 22)}</div>` + X.ans(String(s.split(' ').filter((q) => /([bcdfglmnprstvz])\1/.test(q)).length), { w: 48, h: 40, calc: 'doppie:' + s }), 56)).join(''), 6));
  h += sec('Ascolta e scrivi due parole.', () => P.dettato(P.libere(w('notte rosso sella latte tappo'), 1, v, 'd', []).concat(P.libere(w('mela mano luna tetto palla'), 1, v, 'd1', [])), {}));
  return h;
};

/* ------------------------------------------------------------------ G1-005 pala / palla */
const PAIR = [['pala', 'palla'], ['palla', 'pala'], ['casa', 'cassa'], ['cassa', 'casa'], ['penna', 'pena'], ['sette', 'sete'], ['rosa', 'rossa'], ['cane', 'canne'], ['tonno', 'tono'], ['cappello', 'capello']];
const HEAR = [w('nono nonno'), w('note notte'), w('sete sette'), w('caro carro'), w('copia coppia'), w('tufo tuffo'), w('pena penna'), w('rosa rossa'), w('fato fatto'), w('sano sanno'), w('papa pappa'), w('dona donna')];
const SEN = [['Ho molta', 'sete', ': bevo.', 'sette'], ['Dopo il sei viene il', 'sette', '.', 'sete'], ['Il', 'capello', 'è lungo e sottile.', 'cappello'], ['Piove: metto il', 'cappello', '.', 'capello'], ['Di', 'notte', 'vedo le stelle.', 'note'], ['Suono le', 'note', 'con il flauto.', 'notte'], ['Scavo con la', 'pala', '.', 'palla'], ['La', 'palla', 'rotola lontano.', 'pala'], ['Scrivo con la', 'penna', '.', 'pena'], ['La', 'rosa', 'è un fiore.', 'rossa'], ['Entro in', 'casa', 'con la chiave.', 'cassa'], ['Il', 'nonno', 'racconta una storia.', 'nono'], ['Arrivo', 'nono', 'su dieci.', 'nonno'], ['Il', 'carro', 'ha due ruote.', 'caro']];
const NUOVE = 'Prima di leggere spieghiamo le parole nuove: il tufo è una pietra, il fato è il destino, la pena è un dispiacere, nono viene dopo ottavo.';
const coppie = ({ level, v }, rng) => {
  let h = ''; if (level > 1) X.note(NUOVE);
  if (level === 1) {
    h += sec('Leggi le due parole. Quale dice la figura? Cerchia.', () => P.nomi(rng, V(PAIR, 6, v, 'p').map((q) => [q[0], q[0], q[1]]), { n: 2, h: 80, minW: 100 }));
    h += sec('Ascolta: quale parola dico? Cerchiala.', () => P.ascolta(rng, V(HEAR, 6, v, 'h').map((q, i) => ((v + i) % 2 ? [q[1], q[0]] : q)), { h: 54, minW: 92 }));
    h += sec('Leggi piano, poi veloce.', () => P.leggiInsieme(V(HEAR, 2, v + 1, 'k').flat(), { read: true }));
    X.note('Sulla doppia la voce si ferma un momento. Leggiamo le coppie anche cambiando l’ordine.'); X.note(NUOVE);
    return h;
  }
  if (level === 2) {
    const l = V(PAIR.map((q) => q[0]).filter((q) => !/^(tonno|cassa)$/.test(q)), 6, v, 'w'); // a child may write «pesce» or «scatola» for these two
    h += sec('Una lettera o due? Scrivi la parola della figura.', () => { P.say(l); return X.grid(l.map((q, i) => P.rowOf(i, () => pc(q, 54) + (() => { const lb = X.nextLab(); X.page().keys.push([lb, q, '']); return `<div data-c3-item="${lb}" data-c3-key="${q}" data-no-calc="scrivi:${q}">${P.riga([], { w: 212, write: q })}</div>`; })(), 78, H2)), 2, 8); });
    const hp = P.libere(HEAR, 4, v, 'q', l.concat(PAIR.filter((q) => l.includes(q[0])).map((q) => q[1])), (q) => q.join(' '));
    h += sec('Quale parola ha la doppia? Cerchiala.', () => X.grid(hp.map((q, i, a) => P.rowOf(i, () => P.wpick(rng, q[1], [q[0]], X.positions(rng, 4, 2)[i], { fs: 21, minW: 96, calc: 'doppia:' + q[1] }), 56, H2)), 2, 8));
    h += sec('Raddoppia la lettera arancione e scrivi la parola nuova.', () => { const RD = [['nono', 2], ['note', 2], ['caro', 2], ['tufo', 2], ['fato', 2], ['sano', 2], ['dona', 2]], m = P.libere(RD, 2, v, 'r', l.concat(hp.flat())); return X.grid(m.map(([q, k], i) => P.rowOf(i, () => { const z = q.slice(0, k) + q[k] + q.slice(k), lb = X.nextLab(); X.page().keys.push([lb, z, '']); return `<div style="width:66px">${hot(q, k, 1, 22)}</div><div data-c3-item="${lb}" data-c3-key="${z}" data-no-calc="raddoppia:${q}">${P.riga([], { w: 210, write: z })}</div>`; }, 74, H2)), 2, 8); });
    return h;
  }
  const s = V(SEN, 6, v, 's');
  h += sec('Quale parola serve alla frase? Cerchiala.', () => sgap(rng, s, { n: 2, wd: 84, h: 60 }));
  h += sec('Scrivi una frase con ognuna delle due parole.', () => { const q = P.libere(HEAR.concat([w('pala palla'), w('casa cassa')]).filter((z) => !/fato|papa|tufo|tono|dona|sano/.test(z.join())), 1, v, 'z', s.flatMap((z) => [z[1], z[3]]), (z) => z.join(' '))[0]; return X.col(q.map((z) => X.row(X.t(z, 22, { style: 'width:84px' }) + P.righe(2, { w: 590 }), 10)).join(''), 6); });
  X.note(`Le frasi libere: va bene ogni frase in cui la parola ha il suo significato giusto.`);
  return h;
};

/* ------------------------------------------------------------------ G1-715 groups */
const GR = [['treno', 'tr', 'st'], ['trattore', 'tr', 'dr'], ['bruco', 'br', 'pr'], ['braccio', 'br', 'dr'], ['drago', 'dr', 'tr'], ['grillo', 'gr', 'cr'], ['fragola', 'fr', 'br'], ['stella', 'st', 'sp'], ['stivali', 'st', 'sp'], ['spada', 'sp', 'st'], ['spugna', 'sp', 'st'], ['crostata', 'cr', 'gr'], ['scala', 'sc', 'st'], ['scuola', 'sc', 'sp'], ['tromba', 'tr', 'br'], ['granchio', 'gr', 'dr'], ['broccolo', 'br', 'cr']];
const G3W = [['strega', 'str', 'sp', 'tr'], ['strada', 'str', 'sp', 'tr'], ['stella', 'st', 'str', 'tr'], ['spada', 'sp', 'str', 'st'], ['treno', 'tr', 'str', 'st'], ['stivali', 'st', 'str', 'sp'], ['scala', 'sc', 'str', 'st'], ['spugna', 'sp', 'str', 'sc'], ['spazzolino', 'sp', 'st', 'str'], ['tromba', 'tr', 'str', 'br']];
const NOCON = 'treno teno tereno;strega sterga stega;strada stada starda;drago dargo dago;bruco buco burco;stella sella strella;fragola fagola fargola;finestra finesta frinesta;spada pada sprada;grillo gillo glillo;scala sala scrala'.split(';').map((q) => [q.split(' ')[0], ...q.split(' ')]); // one wrong word misses a letter, one has it in the wrong place or one too many
const gruppi = ({ level, v }, rng) => {
  let h = ''; const gapOf = (q) => [q[0], '', q[1], q[0].slice(q[1].length), q[2]];
  if (level === 1) {
    h += P.regola(`Senti tutte le consonanti, una dopo l’altra: ${P.b('t-r-eno')}, ${P.b('s-t-ella')}.`, 44);
    const ear = GR.filter((q) => !/crostata|scuola/.test(q[0])), l = V(ear.filter((q) => !/treno|stella/.test(q[0])), 6, v, 'g'); // «torta», «casa»: said by a child, they begin otherwise
    h += sec('Con quali due lettere comincia? Cerchia.', () => P.chips(rng, l.map((q) => [q[0], q[1], q[2]]), { n: 2, h: 80, minW: 64, fs: 22 }));
    h += sec('Quali figure cominciano con due consonanti? Cerchiale.', () => { const ok = P.libere(ear.map((q) => q[0]), 4, v, 'o', l.map((q) => q[0])), no = V(w('luna topo mela cane rana pera sole nave'), 3, v, 'n'); return P.picMulti(rng, ok, no, { sz: 70, calc: 'dueconsonanti' }); });
    h += sec('Leggi piano, poi veloce.', () => P.leggiInsieme(V(w('tra tre tri bra bru dra dro gri gra fra fre sta sto spa spi'), 8, v, 's'), { fs: 23, h: 46 }));
    return h;
  }
  if (level === 2) {
    const l = V(GR, 8, v, 'k');
    h += sec('Quali lettere mancano? Cerchiale.', () => P.gap(rng, l.map(gapOf), { h: 94 }));
    h += sec('Scrivi le due lettere iniziali.', () => { const m = P.libere(GR.filter((q) => !/crostata|scuola/.test(q[0])).map((q) => [q[0], q[1]]), 4, v, 'i', l.map((q) => q[0])); P.say(m.map((q) => q[0])); return X.row(m.map(([q, g], i) => P.rowOf(i, () => pc(q, 50) + X.ans(g, { w: 44, h: 44, calc: 'gruppo:' + q }), 74, (W - 30) / 4, 'justify-content:space-between')).join(''), 10); });
    return h;
  }
  h += sec('Due consonanti o tre? Cerchia l’inizio giusto.', () => P.chips(rng, V(G3W, 4, v, 'x'), { n: 3, h: 78, minW: 58, fs: 20 }));
  const nc = V(NOCON, 4, v, 'n');
  h += sec('Quale parola è scritta bene? Cerchia la parola della figura.', () => X.col(nc.map((q, i) => P.rowOf(i, () => { P.say([q[0]]); return pc(q[0], 48) + `<div style="width:14px"></div>` + P.wpick(rng, q[1], q.slice(2), X.positions(rng, 4, 3)[i], { fs: 21, h: 38, minW: 124, gap: 12, calc: 'intera:' + q[0] }); }, 62)).join(''), 6));
  h += sec('Scrivi la parola della figura.', () => { const m = P.libere(w('strega strada treno drago stella scala bruco spada'), 2, v, 'w', nc.map((q) => q[0])); P.say(m); return X.grid(m.map((q, i) => P.rowOf(i, () => pc(q, 54) + (() => { const lb = X.nextLab(); X.page().keys.push([lb, q, '']); return `<div data-c3-item="${lb}" data-c3-key="${q}" data-no-calc="scrivi:${q}">${P.riga([], { w: 212, write: q })}</div>`; })(), 78, H2)), 2, 8); });
  X.note('Chi salta una consonante la batte sul banco: s, t, r. Poi ripete la parola intera.');
  return h;
};

const PAGES = {
  'K-571': { stage: 3, short: 'tombola dei suoni iniziali', fn: tombola, aim: ['Riconosce il suono con cui comincia una parola.', 'Collega il suono iniziale alla sua lettera e la scrive.', 'Trova parole che cominciano con lo stesso suono e prepara la sua cartella.'], hint: ['Ritagliamo la cartella e giochiamo ancora con altri suoni.', 'Cerchiamo in aula oggetti che cominciano con lo stesso suono.', 'A turno un bambino chiama i suoni.'] },
  'K-533': { stage: 7, lisa: w('VOCALE CONSONANTE').concat(NOMI), short: 'vocali e consonanti', fn: vocali, aim: ['Riconosce le cinque vocali e le colora.', 'Conta le vocali di un nome e mette la vocale che manca.', 'Distingue vocali e consonanti e completa le parole.'], hint: ['Cantiamo i nomi della classe usando solo le vocali.', 'Mettiamo in fila i nomi: chi ha più vocali?', 'Proviamo a dire una parola senza vocali: che cosa succede?'] },
  'G1-683': { stage: 3, lisa: w('AL IN ISOLA'), short: 'dai suoni alla sillaba', fn: sillaba, aim: ['Unisce M e L con le vocali e legge la sillaba.', 'Unisce S e N con le vocali e distingue coppie come NU e UN.', 'Scrive sillabe ascoltate e le unisce in una parola.'], hint: ['Un bambino fa la consonante, uno la vocale: si avvicinano e nasce la sillaba.', 'Giriamo i cartellini: MA, AM. Che cosa cambia?', 'Componiamo parole con i cartellini delle sillabe.'] },
  'G1-712': { stage: 3, lisa: w('È IL UN NON MAMMA C’È LÌ CE CI AL LI NU IN MAMME MANNA MIMMA'), short: 'parole a prima vista', fn: vista('G1-712'), aim: ['Riconosce a prima vista È, IL, UN, NON, MAMMA, C’È.', 'Trova le piccole parole in un testo e completa una frase.', 'Mette in ordine una frase e ne scrive una con È.'], hint: ['Cartellini sul banco: chi trova per primo NON?', 'Contiamo le stesse parole in una pagina del libro di lettura.', 'Leggiamo le frasi scritte e le appendiamo.'] },
  'G1-713': { stage: 3, lisa: w('È UN IL I SÌ NO ISOLA ISOLE'), short: 'le mie prime parole', fn: prime, aim: ['Legge una parola e la collega alla sua figura.', 'Distingue parole che si somigliano e le scrive per sillabe.', 'Legge articolo e nome e distingue uno da tanti.'], hint: ['Il bambino legge, il compagno indica la figura.', 'Cambiamo una lettera a MANO: che parola nasce?', 'Mettiamo etichette alle cose dell’aula.'] },
  'G1-717': { stage: 5, lisa: w('IN SÌ CON PAPÀ NON SI CO CONO PAPA PUPA PIPA'), short: 'parole a prima vista', fn: vista('G1-717'), aim: ['Riconosce a prima vista IN, SÌ, CON, PAPÀ.', 'Trova le piccole parole in un testo e completa una frase.', 'Mette in ordine una frase e ne scrive una con CON.'], hint: ['L’accento dice: voce forte sull’ultima lettera. Diciamo PAPÀ, SÌ.', 'Dove sei? Rispondiamo con IN: in aula, in palestra.', 'Leggiamo le frasi scritte e le appendiamo.'] },
  'G1-699': { stage: 7, short: 'suoni vicini', fn: vicini, aim: ['Distingue suoni vicini all’inizio della parola.', 'Sceglie e scrive la lettera iniziale giusta.', 'Distingue i suoni vicini dentro la parola.'], hint: ['Mano sulla gola, poi davanti alla bocca: sentiamo la voce e il soffio.', 'Diciamo la parola con la lettera sbagliata: fa ridere, e si sente la differenza.', 'A coppie: uno dice la parola, l’altro indica la lettera.'] },
  'G1-726': { stage: 8, lisa: w('barca robot').concat(Object.values(FALSE)), short: 'b, d, p', fn: bdp, aim: ['Distingue b, d e p e le scrive nel verso giusto.', 'Sceglie b, d o p per completare la parola.', 'Riconosce la parola scritta bene e la scrive.'], hint: ['Tracciamo la lettera grande in aria e diciamo il gesto.', 'Un cartellino con b, d, p resta sul banco finché serve.', 'Cerchiamo b, d e p in una pagina del libro di lettura.'] },
};
Object.assign(PAGES, {
  'G1-056': { stage: 10, lisa: w('cesto gatto gonna gente giraffa'), short: 'C e G, suono duro e dolce', fn: suonoCG, aim: ['Sente se C e G hanno il suono duro o dolce davanti alle vocali.', 'Sa che con H il suono di C e G resta duro.', 'Ordina le parole secondo il suono di C e G e le scrive.'], hint: ['Due angoli dell’aula, duro e dolce: ascolto la parola e scelgo l’angolo.', 'Togliamo la H a «ghiro»: che parola diventa?', 'Cerchiamo nel libro una parola per ogni suono.'] },
  'G1-806': { stage: 13, lisa: w('prato'), short: 'le doppie', fn: doppie, aim: ['Sente se in una parola c’è una consonante doppia.', 'Sceglie la doppia che manca e divide la parola in sillabe.', 'Decide se serve una lettera o due e legge brevi frasi.'], hint: ['Sulla doppia facciamo un piccolo salto sul posto.', 'Battiamo le mani: gat-to. La doppia si divide.', 'Una scatola delle doppie: ogni giorno una parola nuova.'] },
  'G1-005': { stage: 13, lisa: w('storia flauto stelle scrivo entro scavo'), short: 'pala o palla', fn: coppie, aim: ['Distingue parole che cambiano per una doppia, lette e ascoltate.', 'Scrive la parola giusta, con una consonante o con la doppia.', 'Sceglie la parola che serve alla frase.'], hint: ['Disegniamo le coppie: una pala, una palla.', 'Un bambino dice la parola, l’altro alza uno o due dita.', 'Inventiamo una frase con tutte e due le parole.'] },
  'G1-715': { stage: 14, lisa: NOCON.flatMap((q) => q.slice(1)), short: 'gruppi di consonanti', fn: gruppi, aim: ['Sente due consonanti all’inizio della parola.', 'Sceglie e scrive il gruppo di consonanti che manca.', 'Distingue due consonanti da tre e scrive la parola intera.'], hint: ['Diciamo la parola lentissima, come una lumaca.', 'Cerchiamo nomi di compagni e compagne con due consonanti vicine: Bruno, Stella, Francesco.', 'Scioglilingua: tre tigri contro tre tigri.'] },
});

/* ------------------------------------------------------------------ G1-967 flash words */
const CARD = [w('è e il la un una non c’è'), w('in con per su da di sì no'), w('che chi ho ha più ora poi qui'), w('perché quando questo sono sei siamo tutti molto')];
const LOOK = { 'non': w('no nono nome'), 'una': w('uno uva un'), 'il': w('li la in'), 'un': w('una in uno'), 'con': w('non come cono'), 'per': w('pera pere poi'), 'su': w('sì so sul'), 'di': w('da il dito'), 'sì': w('su so se'), 'che': w('chi c’è anche'), 'chi': w('che ci qui'), 'ho': w('ha oca no'), 'più': w('piume poi giù'), 'poi': w('noi più per'), 'qui': w('chi qua quadro'), 'ora': w('oro oca ore'), 'perché': w('per pesce parco'), 'quando': w('quanto quadro grande'), 'questo': w('questa quello cesto'), 'sono': w('solo suono sogno'), 'siamo': w('sono amo remo'), 'tutti': w('tutto tutte tuffi'), 'molto': w('molti monte moto'), 'c’è': w('che è cibo') };
const LG = [['Il gatto', 'non', 'vola.', 'con', 'per'], ['Il pesce vive', 'in', 'mare.', 'un', 'chi'], ['Mangio la pasta', 'con', 'la forchetta.', 'non', 'che'], ['Il regalo è', 'per', 'te.', 'più', 'poi'], ['Mi copro', 'perché', 'ho freddo.', 'chi', 'questo'], ['', 'Chi', 'suona alla porta?', 'Più', 'Molto'], ['Il gatto', 'è', 'nero.', 'e', 'ho'], ['Luca', 'ha', 'sei anni.', 'ho', 'chi'], ['Io', 'ho', 'due mani.', 'ha', 'è'], ['Prima leggo,', 'poi', 'scrivo.', 'più', 'per'], ['Noi', 'siamo', 'in classe.', 'sono', 'sei'], ['Tu', 'sei', 'alto.', 'siamo', 'è'], ['', 'Quando', 'piove, apro l’ombrello.', 'Questo', 'Molto'], ['', 'C’è', 'una mela nel cesto.', 'Che', 'Chi'], ['L’elefante è', 'più', 'grande del topo.', 'poi', 'per'], ['La mela', 'e', 'la pera sono frutti.', 'è', 'ha'], ['Il libro è', 'su', 'un tavolo.', 'sì', 'chi'], ['', 'Tutti', 'i bambini giocano.', 'Molto', 'Più']];
const flash = ({ level, v }, rng) => {
  let h = '';
  if (level === 1) {
    h += sec('Cerca la parola nella riga e cerchiala tutte le volte.', () => lampo(rng, V(Object.keys(LOOK), 8, v, 'r').map((k) => [k, LOOK[k]]), v));
    h += sec('Leggi le parole in un colpo d’occhio.', () => P.leggiInsieme(X.nth(CARD, v), { fs: 24, h: 52, read: true }));
    h += sec('Copia le parole che ancora non riconosci subito.', () => P.righe(2));
    X.note('Senza orologio e senza gara: ognuno lavora con le sue parole.');
    return h;
  }
  if (level === 2) {
    const card = X.nth(CARD, v), day = (s) => `<div style="display:flex;gap:7px">${[0, 1, 2].map(() => P.ring(24)).join('')}</div>`;
    h += sec('Leggi la tabella per tre giorni. Colora un cerchio se la leggi subito.', () => X.grid(card.map((s) => X.card(X.row(`<div style="flex:1 1 auto">${X.t(s, 24)}</div>` + day(s), 10, 'width:100%'), H2, 52, 'padding:0 16px;')), 2, 6));
    h += sec('Quale parola manca? Cerchiala.', () => sgap(rng, V(LG, 5, v, 'g'), { wd: 78 }));
    X.note('Un cerchio al giorno. Le parole che restano bianche tornano domani, insieme a parole facili.');
    return h;
  }
  const g = V(LG, 5, v + 1, 'h');
  h += sec('Quale parola manca? Cerchiala.', () => sgap(rng, g, { wd: 78 }));
  const u = g.flatMap((q) => [q[1], ...q.slice(3)]), tr = X.rot(CARD, v).slice(0, 3).map((c, i) => P.libere(c, 1, v, 'u' + i, u.slice(0, 6))[0]);
  h += sec('Scrivi una frase con ogni parola.', () => X.col(tr.map((s) => X.row(X.t(s, 24, { style: 'width:88px' }) + P.riga([], { w: 584 }), 10)).join(''), 6));
  h += sec('Leggi le tue frasi a un compagno o a una compagna.', () => P.controllo(['Ho letto senza fermarmi.', 'Ho messo i punti.', 'Ho capito la frase.']));
  X.note('Le frasi sono libere.');
  return h;
};
PAGES['G1-967'] = { stage: 15, lisa: w('forchetta elefante giù cui'), short: 'parole lampo', fn: flash, aim: ['Riconosce una piccola parola tra parole simili.', 'Legge subito le parole della tabella e completa una frase.', 'Usa le piccole parole per scrivere frasi sue.'], hint: ['Cartellini nella tasca: ne peschiamo tre prima di uscire.', 'Ogni giorno la tabella cambia ordine.', 'Raccogliamo le frasi in un libretto.'] };

for (const M of Object.values(PAGES)) if (M.lisa) M.lisa = M.lisa.map((q) => q.toLowerCase());
module.exports = { PAGES, build: P.builder(PAGES), sgap, lampo, ordina, hot, VISTA, SEN, LG };
