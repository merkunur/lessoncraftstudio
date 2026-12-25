/**
 * _fi-lit-1-sivut-e.js: Finnish 1. luokka pages on sentences, stories, a play, fact texts and word groups (Batch fi-lit-1, 2026-12-24).
 * Texts: data/literacy/fi-lit-1-tekstit.js.
 */
'use strict';
const D = require('./_fi-lit-1-osat.js'), S = require('./_fi-lit-1-sivut-a.js'), B = require('./_fi-lit-1-sivut-b.js'), M = require('./_fi-lit-1-merkit.js');
const { X, P, W, T, esc, H2, pc, rowCard, wpick, ppick, textCard, quiz, rinki, mix, arrow, start, jono, kylla, svgBox, face } = D;
const { virkesanelu, jaljenna } = S, { oma, sanat } = B;
const Q = require('../../../data/literacy/fi-lit-1-tekstit.js');
const TV = X.TV, third = (W - 16) / 3;
/** the copies share a list in its own order: copy v takes the next n, so nothing stands in two copies */
const kpl = (l, v, n) => X.rot(l, (v - 1) * n).slice(0, n);
/** the next copy starts where this one ends, so an entry comes back as late as it can; k = the step when that would give the same set twice */
const step = (l, v, n, k, salt) => X.rot(X.deal(l, 99, 1, salt), (v - 1) * ([1, 2, 3, 4].some((j) => (n * j) % l.length === 0) ? k : n)).slice(0, n);
const rings = (n, s = 30) => Array.from({ length: n }, () => rinki(s)).join('');
const key = (k) => X.pushKey(`${X.page().sec + 1}a`, k);
/** a task with lines under it; k = what the key says */
const kirjoita = (title, k, n = 1, h = 58) => { key(k); return X.sec(title, () => X.lines(n, { h }), { gap: 4 }); };
const lista3 = (title, rows) => X.sec(title, () => D.lista(rows, 48));
/** order: n sentences in cards with a box for the number */
const jarjesta = (rng, l, calc, h = 54, v = 0) => { let idx = l.map((_, i) => i); for (let k = 0; k < 40; k++) { idx = rng.shuffle(l.map((_, i) => i)); if (idx[0] !== 0 && idx.some((x, i) => x !== l.length - 1 - i)) break; } if (v) idx = [[1, 2, 0], [2, 0, 1], [1, 0, 2]][v % 3]; return idx.map((k) => X.card(X.row(X.ans(k + 1, { w: 44, h: Math.min(40, h - 8), calc: `${calc}:${k + 1}` }) + X.t(l[k], h < 50 ? 18 : 20), 14), W, h, 'padding:0 14px;')).join(''); };
/** the teacher reads options aloud: true when the class cannot read them yet */
const lue = (label, l) => X.readAloud(label, X.rows(l));

/* ================================================================ G1-685 letter, syllable, word, sentence */
const NIM = ['kirjain', 'tavu', 'sana', 'virke'], CO = [T.coral, '#2E86AB', '#5BA66C', '#8E6BBF'];
const malli = (ex) => X.row(NIM.map((n, i) => X.cream(X.col(X.t(ex[i], 22) + X.small('on ' + n), 0, 'align-items:center'), i === 3 ? W - 3 * 128 - 24 : 128, 66, 'justify-content:center;')).join(''), 8);
/** every name that is true of a string: «kuu» is a word and one syllable, «u» a letter and a syllable, «he» a syllable and a word */
const SANATAVU = ['me', 'he', 'koi', 'vau', 'se', 'te', 'ne', 'on', 'ei', 'en', 'ja', 'jo'];
const nimiTosi = (s, k) => NIM.filter((_, j) => j === k || (j === 1 && k < 3 && !/[ .]/.test(s) && /[aeiouyäö]/i.test(s) && TV.tavut(s).length === 1) || (j === 2 && k === 1 && SANATAVU.includes(s)));
function nimet({ level, v }, rng) {
  let h = ''; const l = kpl(Q.VIRKE, v, 6), ens = (s) => sanat(s)[0].toLowerCase(), osat = (s) => { const w = ens(s); return [w[0], TV.tavut(w)[0], w, s]; };
  X.note('Kirjain on yksi merkki, tavu on osa sanaa, sana tarkoittaa jotain ja virke kertoo kokonaisen asian. Virkkeen lopussa on lopetusmerkki: piste, kysymysmerkki tai huutomerkki.');
  if (level === 1) {
    const mal = l.find((x) => { const o = osat(x[0]); return o[1].length > 1 && o[1] !== o[2]; }), muut = l.filter((x) => x !== mal);
    h += X.sec('Lukekaa yhdessä: kirjain, tavu, sana ja virke.', () => malli(osat(mal[0]))); const used = new Set(), it = [0, 1, 2, 3, 2, 0].map((k, i) => { let s = ''; for (let j = 0; j < 5; j++) { s = osat(muut[(i + j) % 5][0])[k]; if (!used.has(s) && (k !== 1 || s.length > 1)) break; } used.add(s); return [s, k]; }), r = X.unpat(rng, it.slice(0, 6), (x) => x[1] === 2), pos = X.positions(rng, 6, 3);
    h += X.sec('Mikä se on? Ympyröi oikea nimi.', () => r.map(([s, k], i) => { const q = X.place(rng, NIM[k], ((f) => (f.length > 2 ? f.filter((_, j) => j !== (v + i) % 3) : f))(NIM.filter((n) => !nimiTosi(s, k).includes(n))), pos[i]); return rowCard(i, `<div style="width:260px">${X.t(s, 23)}</div>` + X.pick(q.opts, q.right, { fs: 18, h: 36, minW: 82, pad: 7, gap: 10, calc: 'nimi:' + s }), 54); }).join(''), { gap: 6 });
    h += X.sec('Valitse yksi virke ja piirrä se.', () => X.draw('', 90), { grow: true });
  } else if (level === 2) {
    const s = l[0][0], w = l.slice(1, 5), tavu1 = TV.tavut(ens(s)), tv = tavu1.find((x) => x.length > 1) || tavu1[0]; h += X.sec('Montako sanaa virkkeessä on? Montako tavua on ensimmäisessä sanassa?', () => w.slice(0, 4).map(([x], i) => rowCard(i, `<div style="width:270px">${X.t(x, 22)}</div>` + X.small('sanoja') + X.ans(sanat(x).length, { w: 46, h: 40, calc: 'sanoja:' + x }) + X.small('tavuja') + X.ans(TV.tavut(ens(x)).length, { w: 46, h: 40, calc: 'tavuja:' + x }), 56)).join(''), { gap: 6 });
    key(`${tv[0]} · ${tv} · ${ens(s)}`); h += X.sec('Lue virke. Kirjoita siitä yksi kirjain, yksi tavu ja yksi sana.', () => X.cream(X.t(s, 26), W, 52, 'justify-content:center;') + X.row(['kirjain', 'tavu', 'sana'].map((n) => X.col(X.small(n) + X.lines(1, { w: third, h: 56 }), 2)).join(''), 8), { gap: 7 });
    h += X.sec('Kirjoita koko virke. Ympyröi lopetusmerkki.', () => X.lines(1, { h: 58, write: s })); X.pushKey(`${X.page().sec}a`, s);
  } else {
    const s3 = l.slice(0, 2).map((x) => x[0]); h += X.sec('Sanat ovat menneet sekaisin. Kirjoita niistä virke.', () => s3.map((s, i) => { const w = sanat(s), sh = w.length > 2 ? [w[w.length - 1], ...w.slice(0, -1)] : w.slice().reverse(); X.pushKey(`${X.page().sec}a`, s); return X.col(X.row(sh.map((q) => X.cream(X.t(q.toLowerCase(), 21), 0, 42, 'padding:0 14px;').replace('width:0px;', '')).join(''), 10) + X.lines(1, { h: 56, write: s }), 4); }).join(''), { gap: 7 });
    const w3 = l.slice(2, 5).map((x) => ens(x[0])); h += X.sec('Montako kirjainta ja montako tavua sanassa on?', () => X.row(w3.map((w) => X.card(X.col(X.t(w, 25) + X.row(X.small('kirjaimia') + X.ans(w.length, { w: 42, h: 38, calc: 'kirjaimia:' + w }), 8) + X.row(X.small('tavuja') + X.ans(TV.tavut(w).length, { w: 42, h: 38, calc: 'tavuja:' + w }), 8), 6, 'align-items:center'), third, 138, 'justify-content:center;')).join(''), 8));
    const o4 = l[5][0]; key(ens(o4).split('').join(', ')); h += X.sec(`Jaa sana ${ens(o4)} kirjaimiin. Kirjoita jokainen omaan ruutuun.`, () => X.sounds([...ens(o4)], [], { h: 46, w: 46, calc: 'kirjaimet:' + ens(o4), keyText: ens(o4) })); h += kirjoita('Keksi oma virke. Ympyröi siitä yksi tavu ja lopetusmerkki.', 'oppilaan oma virke, esimerkiksi Ukki lukee.', 2, 58);
  }
  return h;
}

/* ================================================================ G1-718 a capital and a full stop */
const pieni = (s) => s[0].toLowerCase() + s.slice(1);
function isoPiste({ level, v }, rng) {
  let h = ''; const l = kpl(Q.ISO, v, 8), nimi = (s) => /^(Leo|Aino|Omar|Ella|Veera|Samu) /.test(s);
  X.note('Virke alkaa isolla kirjaimella ja päättyy pisteeseen, kysymysmerkkiin tai huutomerkkiin. Myös nimi alkaa aina isolla.');
  if (level === 1) {
    h += X.sec('Lue virke. Ympyröi iso alkukirjain ja piste.', () => l.slice(0, 4).map((s, i) => rowCard(i, X.multi([...s].map((c, k) => ({ text: c, right: k === 0 || k === s.length - 1, style: s[k - 1] === ' ' ? 'margin-left:13px;' : '' })).filter((c) => c.text !== ' '), { h: 36, minW: 22, fs: 21, pad: 2, gap: 3, wrap: false, justify: 'flex-start', read: false, calc: 'iso ja piste:' + s, keyText: `${s[0]} ja piste (${s})` }), 52)).join(''), { gap: 6 });
    X.readAloud('Virkkeet tehtävässä 1', X.rows(l.slice(0, 4))); const pos = X.positions(rng, 3, 3); h += X.sec('Mikä virke on kirjoitettu oikein? Ympyröi se.', () => l.slice(4, 7).map((s, i) => { const q = X.place(rng, s, [pieni(s), s.slice(0, -1)], pos[i]); return X.card(X.pick(q.opts, q.right, { fs: 17, h: 38, minW: 196, pad: 6, gap: 12, read: false, calc: 'oikein:' + s }), W, 54, 'justify-content:center;'); }).join(''), { gap: 6 });
    h += X.sec('Jäljennä virke.', () => jaljenna([l[7]], 58) + X.lines(1, { h: 58 }), { gap: 4 });
  } else if (level === 2) {
    const omat = l.filter((s) => !nimi(s)), a = omat.slice(0, 3); h += X.sec('Kirjoita virke oikein.', () => a.map((s) => { X.pushKey(`${X.page().sec}a`, s); return X.col(X.t(pieni(s).slice(0, -1), 22, { read: false }) + X.lines(1, { h: 56, write: s }), 2); }).join(''), { gap: 7 });
    const m = X.unpat(rng, [omat[3], omat[4], omat[6]].slice(0, X.kyllaN(v)).concat(X.osa(Q.KYSY, v, (c) => 4 - X.kyllaN(c))), (s) => !/\?$/.test(s)), pos = m.map((s) => (/\?$/.test(s) ? 1 : 0)); h += X.sec('Mikä merkki puuttuu lopusta: piste vai kysymysmerkki? Ympyröi.', () => X.grid(m.map((s, i) => X.card(X.row(`<div style="width:190px">${X.t(s.slice(0, -1), 19)}</div>` + X.pick([{ html: '.', text: 'piste' }, { html: '?', text: 'kysymysmerkki' }], pos[i], { fs: 26, h: 40, minW: 44, pad: 3, gap: 8, calc: 'merkki:' + s }), 8), H2, 58, 'padding:0 12px;')), 2, 6));
    h += virkesanelu('Kuuntele virke ja kirjoita se.', [omat[5]], 58);
  } else {
    const k = X.rot(Q.KAKSI, (v - 1) * 2).slice(0, 2); h += X.sec('Tässä on kaksi virkettä yhdessä. Kirjoita ne oikein.', () => k.map(([a, b]) => { X.pushKey(`${X.page().sec}a`, `${a} ${b}`); return X.col(X.cream(X.t(`${pieni(a).slice(0, -1)} ${pieni(b).slice(0, -1)}`, 20, { read: false }), W, 42, 'padding:0 14px;') + X.lines(1, { h: 56, write: `${a} ${b}` }), 4); }).join(''), { gap: 8 }); X.note('Nimi kirjoitetaan isolla myös keskellä virkettä.');
    const q = kpl(Q.KYSYOMA, v, 2); h += X.sec('Lue kysymykset. Kirjoita vastaukset kokonaisina virkkeinä.', () => { X.pushKey(`${X.page().sec}a`, 'oppilaan vastaus: iso alkukirjain ja piste'); return q.map((s) => X.col(X.t(s, 23) + X.lines(1, { h: 58 }), 2)).join(''); }); h += kirjoita('Kirjoita oma kysymys. Muista kysymysmerkki.', 'oppilaan oma kysymys: iso alkukirjain ja kysymysmerkki', 1, 58);
  }
  return h;
}

/* ================================================================ G1-730 the space between words */
const lyo = (s) => s.replace(/ /g, '');
const YKUVA = { 'jääkaappi': 'around the house/fridge', sadetakki: 'clothing/raincoat', auringonkukka: 'flowers/sunflower', taskulamppu: 'camping/flashlight', maapallo: 'classroom/globe' };
function sanavali({ level, v }, rng) {
  let h = ''; const l = kpl(Q.VALI, v, 7), väli = `<span class="no-t" data-dk-box data-lc-open="1" style="display:block;width:16px;height:16px;border:2px solid ${T.teal};border-radius:50%;box-sizing:border-box"></span>`;
  X.note('Sanojen väliin jätetään tyhjä tila, noin yhden kirjaimen verran. Sormi tai puutikku välissä auttaa alussa. Yhdyssanan osien väliin ei jätetä tilaa.');
  if (level === 1) {
    h += X.sec('Lue virke. Väritä ympyrä joka välissä. Montako sanaa on?', () => l.slice(0, 4).map((s, i) => rowCard(i, `<div style="width:460px">${X.row(sanat(s).map((w, k) => (k ? väli : '') + X.t(w + (k === sanat(s).length - 1 ? '.' : ''), 23)).join(''), 8)}</div>` + X.ans(sanat(s).length, { w: 46, h: 40, calc: 'sanoja:' + s }), 56)).join(''), { gap: 6 });
    const pos = X.positions(rng, 3, 2); h += X.sec('Kummassa virkkeessä on oikeat sanavälit? Ympyröi.', () => l.slice(4, 7).map((s, i) => { const w = sanat(s), bad = i % 2 ? w[0] + w.slice(1).join(' ') + '.' : lyo(s), q = X.place(rng, s, [bad], pos[i]); return X.card(X.pick(q.opts, q.right, { fs: 18, h: 38, minW: 290, pad: 8, gap: 16, read: false, calc: 'valit:' + s }), W, 54, 'justify-content:center;'); }).join(''), { gap: 6 });
    h += X.sec('Jäljennä virke. Jätä sanojen väliin tilaa.', () => jaljenna([l[0]], 58) + X.lines(1, { h: 58 }), { gap: 4 });
  } else if (level === 2) {
    h += X.sec('Välit puuttuvat. Vedä viiva sanojen väliin ja kirjoita virke oikein.', () => l.slice(0, 3).map((s) => X.card(X.col(X.open(sanat(s).join(' | ') + '.', X.t(lyo(s), 25, { read: false, style: 'letter-spacing:3px' }), 'valit:' + s) + X.lines(1, { w: W - 30, h: 56, write: s }), 6), W, 112, 'justify-content:center;padding:0 14px;')).join(''), { gap: 8 }); h += virkesanelu('Kuuntele virke ja kirjoita se.', [l[4]], 58);
    h += lista3('Tarkista. Väritä ympyrä, kun olet katsonut sen.', ['iso alkukirjain', 'välit sanojen välissä', 'piste']);
  } else {
    const four = kpl(Q.YHDYS, v, 4), pos = X.positions(rng, 4, 2); h += X.sec('Nämä sanat kirjoitetaan yhteen. Kumpi on oikein? Ympyröi.', () => X.grid(four.map((q, i) => { const g = X.place(rng, q[0], [q[1]], pos[i]); return X.card(X.row(pc(YKUVA[q[0]] || q[0], 58) + X.pick(g.opts, g.right, { fs: q[0].length > 12 ? 15 : 17, h: 36, minW: 108, pad: 4, gap: 6, read: false, calc: 'yhteen:' + q[0] }), 9), H2, 78, 'justify-content:center;'); }), 2, 7));
    h += X.sec('Kaikki välit puuttuvat. Kirjoita virkkeet oikein. Yksi sana on pitkä.', () => [X.nth(Q.YHDYSV, v), l[0], l[1]].map((s) => { X.pushKey(`${X.page().sec}a`, s); return X.col(X.t(lyo(s), 22, { read: false, style: 'letter-spacing:2px' }) + X.lines(1, { h: 56, write: s }), 2); }).join(''), { gap: 7 }); h += kirjoita('Kirjoita oma virke. Laske sen sanat.', 'oppilaan oma virke; sanojen määrä sen mukaan', 1, 58);
  }
  return h;
}

/* ================================================================ G1-739 a short story */
function tarina({ level, v }, rng) {
  const F = X.nth(Q.TARINA, v); let h = X.firstTogether([F.t, ...F.s]); X.note('Oppilas lukee ensin itse tai parin kanssa. Lue teksti sen jälkeen yhdessä. Pyydä näyttämään sormella, missä vastaus lukee.');
  if (level === 1) {
    const s = F.s.map((x) => (TV.tavut(x.replace(/[^\p{L} ]/gu, '').split(' ').join('|')), x)); h += textCard(s.map((x) => x.split(' ').map((w) => { const m = /^([^\p{L}]*)([\p{L}]+)([^\p{L}]*)$/u.exec(w); return m ? m[1] + TV.viivat(m[2]) + m[3] : w; }).join(' ')), { t: F.t, p: F.p, sz: 84, fs: 18, lh: 24 }); h += X.sec('Mikä vastaus löytyy tarinasta? Ympyröi se.', () => quiz(rng, F.a, { calc: 'tarina:' + F.t, h: 74, oh: 32 })); h += X.sec('Piirrä se kohta tarinasta, josta pidit eniten.', () => X.draw('', 80), { grow: true });
  } else if (level === 2) {
    h += textCard(F.s, { t: F.t, p: F.p, sz: 88, fs: 18, lh: 25 }); h += X.sec('Mikä vastaus löytyy tarinasta? Ympyröi se.', () => quiz(rng, F.b, { calc: 'tarina:' + F.t, h: 76, oh: 32 })); key(F.w[1]); h += X.sec(`Vastaa virkkeellä: ${F.w[0]}`, () => X.lines(1, { h: 56 }));
  } else {
    h += textCard(F.s, { t: F.t, p: F.p, sz: 76, fs: 17, lh: 21 }); h += X.sec('Mieti, miksi. Ympyröi vastaus.', () => quiz(rng, F.c, { calc: 'miksi:' + F.t, h: 70, oh: 31, fs: 16, gap: 5 })); h += X.sec('Missä järjestyksessä ne tapahtuvat? Kirjoita 1, 2 ja 3.', () => jarjesta(rng, F.j, 'jarjestys', 42, v), { gap: 4 }); key('oppilaan oma vastaus, jonka hän voi perustella tarinasta'); h += X.sec(`${F.o} Kirjoita.`, () => X.lines(1, { h: 54 }));
  }
  return h;
}

/* ================================================================ G1-786 the same text three times */
function sujuvasti({ level, v }, rng) {
  const F = X.nth(Q.SUJU, v), sa = (q) => `”${q}”`; let h = ''; X.note('Kukaan ei mittaa aikaa. Lue teksti ensin itse ääneen. Oppilas lukee sen kolme kertaa, ja pari kysyy lopuksi vain: Sujuiko helpommin?');
  const kerrat = (l) => X.sec('Lue teksti kolme kertaa. Väritä ympyrä joka kerran jälkeen.', () => X.cream(X.row(l.map((s, i) => X.row(rinki(28) + X.small(`${i + 1}. ${s}`), 7)).join(''), 14, 'width:100%;justify-content:space-between'), W, 50, 'padding:0 16px;'));
  const puhe = (title) => { const pos = X.positions(rng, 2, 3); return X.sec(title, () => F.q.map((q, i) => X.card(X.col(X.row(X.num(i) + X.t(sa(q[0]), 19), 10) + `<div style="padding-left:28px">${wpick(rng, q[1], q.slice(2), pos[i], { fs: 17, h: 34, calc: 'aani:' + q[0] })}</div>`, 5), W, 80, 'padding:0 12px;')).join(''), { gap: 6 }); };
  if (level === 1) { const s = F.s.slice(0, 6); h += X.firstTogether(s) + textCard(s, { t: F.t, p: F.p, sz: 100, fs: 20, lh: 30, ...(F.p1 ? { p: F.p1 } : {}) }); h += kerrat(['yhdessä', 'parille', 'yksin']); const q = F.q.find((x) => s.join(' ').includes(x[0].replace(/[.!?]$/, ''))); const pos = X.positions(rng, 1, 3); h += X.sec('Miten tämä sanotaan? Ympyröi. Sano se niin.', () => X.card(X.col(X.t(sa(q[0]), 21) + wpick(rng, q[1], q.slice(2), pos[0], { fs: 18, h: 38, calc: 'aani:' + q[0] }), 8), W, 92, 'justify-content:center;padding:0 16px;')); h += X.sec('Piirrä yksi kohta tarinasta.', () => X.draw('', 110), { grow: true }); } else if (level === 2) {
    h += X.firstTogether(F.s) + textCard(F.s, { t: F.t, p: F.p, sz: 90, fs: 18, lh: 26 }); h += kerrat(['hitaasti', 'sujuvasti', 'eläytyen']); h += puhe('Miten henkilö puhuu? Ympyröi ja sano se niin.');
  } else {
    h += X.firstTogether(F.s) + textCard(F.s, { t: F.t, p: F.p, sz: 80, fs: 18, lh: 25 }); X.readAloud('Merkit tehtävään 1', 'Viiva pisteen jälkeen tarkoittaa pientä taukoa. Viiva sanan alla tarkoittaa, että sana sanotaan voimakkaasti.'); key('tauko joka pisteen jälkeen; alleviivattu sana on oppilaan oma valinta'); h += X.sec('Vedä pystyviiva, kun pidät tauon. Alleviivaa kolme tärkeää sanaa.', () => D.lista(['tauot merkitty', 'sanat alleviivattu'], 44)); h += kerrat(['hitaasti', 'tauot ja sanat', 'yleisölle']);
    const uusi = F.q[1]; key(`esimerkiksi: ”Nyt minä tiedän!” (sanotaan ${uusi[1]})`); h += X.sec('Mitä henkilö sanoo seuraavaksi? Kirjoita yksi virke ja lue se eläytyen.', () => X.lines(2, { h: 56 }), { gap: 4 });
  }
  return h;
}

/* ================================================================ G1-581 a fable */
function satu({ level, v }, rng) {
  const F = X.nth(Q.SATU, v), wr = X.rot(Q.SATU.filter((x) => x !== F), v).slice(0, 2).map((x) => x.m); let h = X.title(F.t, false); X.readAloud(F.t, F.s); X.names([`${F.t}: kuvassa ${(F.pn || F.p).join(' ja ')}`]); X.note('Vanha eläinsatu omin sanoin kerrottuna. Lue se kahdesti. Kysy ensin, mitä tapahtui, ja vasta sitten, mitä satu opettaa.');
  if (level < 3) h += X.firstTogether(F.j);
  const kuvat = (sz) => X.cream(X.row(F.p.map((p) => pc(p, sz)).join(''), 60, 'width:100%;justify-content:center'), W, sz + 24, 'justify-content:center;'); const opetus = (n) => { const pos = X.positions(rng, 1, 3)[0], q = X.place(rng, F.m, wr, pos); return X.sec('Mitä satu opettaa? Ympyröi yksi.', () => X.pick(q.opts, q.right, { vertical: true, fs: 20, h: 42, minW: 420, pad: 12, gap: 7, calc: 'opetus:' + F.t })); };
  if (level === 1) { h += kuvat(72); h += X.sec('Kuuntele satu. Missä järjestyksessä asiat tapahtuvat? Kirjoita 1, 2 ja 3.', () => jarjesta(rng, F.j, 'satu', 48, v), { gap: 5 }); h += opetus(); h += X.sec('Piirrä sadun loppu.', () => X.draw('', 90), { grow: true }); } else if (level === 2) {
    h += X.sec('Kuuntele satu. Piirrä sen alku, keskikohta ja loppu.', () => X.drawRow(['Alussa', 'Keskellä', 'Lopussa'], 190)); h += X.sec('Kerro satu parille piirrosten avulla.', () => X.cream(X.row(X.small('Minä kerroin.') + rinki(30) + X.small('Minä kuuntelin.') + rinki(30), 18), W, 48, 'justify-content:center;')); h += opetus(); key(`${F.w[0]} ${F.w[1]}`); h += X.sec('Jatka virke sadun mukaan.', () => X.col(X.t(F.w[0] + ' …', 21) + X.lines(1, { h: 56 }), 2));
  } else {
    h += X.sec('Kuuntele satu. Kirjoita kaksi tärkeintä tapahtumaa.', () => { X.pushKey(`${X.page().sec}a`, 'esimerkiksi: ' + F.j.join(' ')); return X.lines(2, { h: 56 }); }, { gap: 4 }); h += opetus(); const pos = (v + 1) % 2, q = X.place(rng, F.y, [F.n], pos); X.readAloud('Lue ääneen tehtävässä 3', X.rows(q.opts)); h += X.sec('Kumpi tilanne sopii sadun opetukseen? Ympyröi se.', () => X.pick(q.opts, q.right, { vertical: true, fs: 18, h: 44, minW: 460, pad: 12, gap: 7, read: false, calc: 'tilanne:' + F.t })); key('oppilaan oma esimerkki'); h += X.sec('Milloin sinulle on käynyt niin? Piirrä ja kirjoita.', () => X.draw('', 110) + X.lines(1, { h: 56 }), { gap: 6, grow: true });
  }
  return h;
}

/* ================================================================ G1-582 feelings in a story */
const ILME = { iloinen: 0, surullinen: 2, pettynyt: 2, 'ylpeä': 0, 'jännittynyt': 1, peloissaan: 2 };
function tunteet({ level, v }, rng) {
  const F = X.nth(Q.TUNNE, v), pos = X.positions(rng, 4, 3); let h = X.title(F.t, false); X.note('Lue tarina ensin kokonaan ääneen. Kysy joka kohdassa: Mistä sen huomaa? Pettynyt on se, jonka toive ei toteudu. Jännittynyt odottaa, että jotain tapahtuu.');
  const opt = (i) => [F.s[i][1], Q.TUNNEEI[F.s[i][1]]];
  if (level === 1) {
    X.readAloud(F.t, F.s.map((x) => x[0]).join(' ')); X.readAloud('Lue sanat', 'iloinen, surullinen, ylpeä, peloissaan, pettynyt, jännittynyt'); h += X.sec('Kuuntele tarina. Miltä hänestä tuntuu? Ympyröi sana.', () => F.s.slice(0, 4).map((x, i) => X.card(X.col(X.row(X.num(i) + X.t(x[2], 20), 10) + `<div style="padding-left:28px">${wpick(rng, opt(i)[0], opt(i)[1], pos[i], { fs: 18, h: 36, minW: 96, calc: 'tunne:' + x[2] })}</div>`, 6), W, 86, 'padding:0 12px;')).join(''), { gap: 7 });
    h += X.sec('Valitse yksi kohta. Piirrä, miltä hän näyttää.', () => X.draw('', 200), { grow: true });
  } else if (level === 2) {
    h += X.sec('Lue tarina. Kirjoita joka kohtaan sopiva tunnesana.', () => { return X.cream(mix(rng, [...new Set(F.s.map((x) => x[1]))]).map((w) => X.t(w, 20)).join(''), W, 46, 'justify-content:space-around;') + F.s.map((x, i) => X.card(X.col(X.row(X.num(i) + X.p(x[0], W - 60, 18, { lh: 24 }), 10) + X.open(x[1], X.lines(1, { w: 300, h: 50, write: x[1] }), 'tunne:' + x[2]), 4, 'align-items:stretch'), W, 118, 'padding:0 12px;')).join(''); }, { gap: 6 });
    key('esimerkiksi: ' + F.s[0][2]);
    h += X.sec('Alleviivaa tarinasta sanat, joista huomaat tunteen.', () => X.small('Etsi yksi paikka joka kohdasta.'));
  } else {
    X.readAloud(F.t, F.s.map((x) => x[0]).join(' ')); h += X.sec('Kuuntele tarina. Miltä hänestä tuntui? Kirjoita tunnesana.', () => X.grid(F.s.map((x, i) => X.card(X.col(X.row(X.num(i) + X.p(x[2], H2 - 60, 17, { lh: 22 }), 8) + X.open(x[1], X.lines(1, { w: H2 - 28, h: 50, write: x[1] }), 'tunne:' + x[2]), 4), H2, 112, 'padding:0 12px;')), 2, 8)); key('oppilaan oma perustelu'); h += X.sec('Valitse yksi kohta. Miksi hänestä tuntui siltä? Kirjoita.', () => X.lines(2, { h: 56 }), { gap: 4 });
    key('oppilaan oma virke'); h += X.sec(`${F.oma} Piirrä ja kirjoita.`, () => X.draw('', 110) + X.lines(1, { h: 56 }), { gap: 6, grow: true });
  }
  return h;
}

/* ================================================================ G1-888 a small play */
const Iso = (s) => s[0].toUpperCase() + s.slice(1);
function naytelma({ level, v }, rng) {
  const F = X.nth(Q.NAYTELMA, v), nm = F.r.map(Iso); let h = ''; X.note('Neljä roolia, jokaisella kolme repliikkiä. Lue näytelmä ensin yhdessä. Jokainen värittää oman roolinsa nimen, ja sitten luetaan vuorotellen. Vain repliikki luetaan ääneen, ei nimeä.'); X.names(F.r);
  const kasikirja = (o = {}) => X.cream(X.col(`<span class="no-t" data-dk-box data-no-title="1" data-no-read="1" style="font-size:21px;line-height:28px;color:${T.teal}">${esc(F.t)}</span>` + F.l.map((s, i) => X.row(`<span class="no-t" data-dk-box style="width:104px;font-size:17px;line-height:${o.lh || 25}px;color:${CO[i % 4]}">${esc(nm[i % 4])}:</span>` + X.t(s, 18, { style: `line-height:${o.lh || 25}px` }), 8)).join(''), 0), W, 12 * (o.lh || 25) + 46, 'padding:0 18px;', ' data-no-text="1"');
  const roolit = (title, sz) => X.sec(title, () => X.row(F.r.map((p, i) => X.card(X.col(pc(p, sz) + X.row(rinki(22) + X.t(nm[i], 17), 6), 4, 'align-items:center'), (W - 24) / 4, sz + 40, 'justify-content:center;')).join(''), 8));
  if (level === 1) { h += roolit('Valitse roolisi. Väritä ympyrä.', 62); h += X.firstTogether(F.l.concat(nm, [F.t])) + kasikirja(); const pos = (v + 1) % 3, q = X.place(rng, F.paikka[0], F.paikka[1], pos); h += X.sec('Missä näytelmä tapahtuu? Ympyröi kuva.', () => X.card(ppick(rng, F.paikka[0], F.paikka[1], pos, { sz: 62, gap: 40, calc: 'missa:' + F.t }), W, 84, 'justify-content:center;')); void q; } else if (level === 2) { h += X.firstTogether(F.l.concat(nm, [F.t])) + kasikirja({ lh: 22 }); h += X.sec('Mitä näytelmässä tapahtuu? Ympyröi vastaus.', () => quiz(rng, F.q, { calc: 'naytelma:' + F.t, h: 74, oh: 32, fs: 17 })); h += X.sec('Lukekaa näytelmä kaksi kertaa. Vaihtakaa välillä rooleja.', () => D.lista(['1. kerta', '2. kerta', 'uusi rooli'], 48)); } else {
    h += X.firstTogether(F.l.concat(nm, [F.t])) + kasikirja({ lh: 23 }); const [k, y, n] = F.ta, q = X.place(rng, y, [n], v % 2); h += X.sec(`${nm[k % 4]} sanoo: ”${F.l[k]}” Miten? Ympyröi.`, () => X.card(X.pick(q.opts, q.right, { fs: 18, h: 36, minW: 130, pad: 8, gap: 30, calc: 'miten:' + F.t }), W, 54, 'justify-content:center;')); key(F.loppu); h += X.sec('Miten näytelmä päättyy? Kirjoita yksi virke.', () => X.lines(1, { h: 56 })); key(`oppilaan oma repliikki, esimerkiksi ${nm[v % 4]}: Tulkaa mukaan!`); h += X.sec(`Kirjoita ${nm[v % 4] === 'Jänis' ? 'Jänikselle' : { Kettu: 'Ketulle', Orava: 'Oravalle', Siili: 'Siilille', Kana: 'Kanalle', Sika: 'Sialle', Lehmä: 'Lehmälle', Hevonen: 'Hevoselle', Pöllö: 'Pöllölle', Hiiri: 'Hiirelle', Kissa: 'Kissalle', Karhu: 'Karhulle', Koira: 'Koiralle', Ankka: 'Ankalle', Sammakko: 'Sammakolle', Varis: 'Varikselle', Lumiukko: 'Lumiukolle' }[nm[v % 4]]} vielä yksi repliikki.`, () => X.lines(1, { h: 56 }));
  }
  return h;
}

/* ================================================================ G1-744 a story or a fact text */
function tarinaVaiTieto({ level, v }, rng) {
  const F = X.nth(Q.PARIT, v), G = X.nth(Q.PARIT, v + 1); let h = ''; X.note('Tarinassa eläin voi puhua ja käyttää hattua. Tietoteksti kertoo, millainen eläin oikeasti on. Kysy: Voiko tämä olla totta?');
  const NA = ['tarina', 'tietoteksti'], kumpi = (s, r, h0, fs = 17) => X.pick(NA, r, { fs, h: 34, minW: 100, pad: 7, gap: 9, calc: 'laji:' + s });
  const kaksi = (order, f) => order.map((r, i) => X.col(textCard(r ? F.ti : F.ta, { p: i ? null : F.p, sz: 74, fs: 18, lh: 26 }) + (f ? X.row(X.num(i) + X.small('Tämä on') + kumpi(r ? F.ti[0] : F.ta[0], r), 10) : ''), 6)).join('');
  if (level === 1) { const ord = v % 2 ? [0, 1] : [1, 0]; h += X.firstTogether(F.ta.concat(F.ti, F.v, G.v.slice(2))) + X.sec('Lue tekstit. Kumpi on tarina ja kumpi tietoteksti? Ympyröi.', () => kaksi(ord, true), { gap: 12 }); const nT = X.kyllaN(v), r = X.unpat(rng, [F.v[0], G.v[2], F.v[2]].slice(0, nT).map((s) => [s, 0]).concat([F.v[1], G.v[3], F.v[3]].slice(0, 4 - nT).map((s) => [s, 1])), (x) => x[1] === 0); h += X.sec('Onko virke tarinasta vai tietotekstistä? Ympyröi.', () => r.map(([s, k], i) => rowCard(i, `<div style="width:350px">${X.t(s, 18)}</div>` + kumpi(s, k), 46)).join(''), { gap: 5 }); h += X.sec('Piirrä kuva tarinaan.', () => X.draw('', 64), { grow: true }); } else if (level === 2) {
    const ord = v % 2 ? [1, 0] : [0, 1]; h += X.firstTogether(F.ta.concat(F.ti)) + X.sec('Lue molemmat tekstit samasta eläimestä.', () => kaksi(ord, false), { gap: 8 }); const all = X.unpat(rng, Q.LAJI.flatMap((l, k) => X.osa(l, v, (c) => (k ? 4 - X.kyllaN(c) : X.kyllaN(c))).map((s) => [s, k])), (x) => x[1] === 0); h += X.sec('Kumpaan tekstiin tämä sopii? Ympyröi.', () => all.map(([s, k], i) => rowCard(i, `<div style="width:350px">${X.t(s, 17)}</div>` + kumpi(s, k, 0, 16), 50)).join(''), { gap: 6 }); key(`esimerkiksi: ${F.ti[0]}`); h += X.sec('Kirjoita tietotekstistä yksi tosi asia.', () => X.lines(1, { h: 56 }));
  } else {
    const s4 = X.unpat(rng, [[F.v[0], 0], [F.ti[2], 1], [G.v[2], 0], [G.v[3], 1], [G.ti[0], 1]], (x) => x[1] === 1); h += X.firstTogether(s4.map((x) => x[0])) + X.sec('Onko virke tarinasta vai tietotekstistä? Ympyröi.', () => s4.map(([s, k], i) => rowCard(i, `<div style="width:366px">${X.t(s, 18)}</div>` + kumpi(s, k), 52)).join(''), { gap: 6 }); const E = X.nth(Q.PARIT, v + 3); key(`esimerkiksi: ${E.ta[0]}`); key(`esimerkiksi: ${E.ti[0]}`); h += X.sec('Valitse eläin. Kirjoita siitä tarinan alku ja yksi tosi asia.', () => X.cream(X.row([E.p, X.nth(Q.PARIT, v + 2).p, F.p].map((p) => pc(p, 64)).join(''), 50, 'width:100%;justify-content:center'), W, 82, 'justify-content:center;') + X.col(X.small('Tarina alkaa näin:') + X.lines(2, { h: 56 }) + X.small('Tosi asia:') + X.lines(1, { h: 56 }), 3), { gap: 7 });
  }
  return h;
}

/* ================================================================ G1-745 a fact text about an animal */
const ELA = ['siili', 'kettu', 'hirvi', 'jänis', 'karhu'];
function tietoteksti({ level, v }, rng) {
  const id = X.nth(ELA, v), F = Q.ELAIN[id]; let h = X.firstTogether(F.s); X.note(`Tiedot on tarkistettu suomalaisista lähteistä. ${id === 'jänis' ? 'Jänis on tässä metsäjänis. Rusakko ei muutu talvella valkoiseksi. ' : ''}${id === 'hirvi' ? 'Uros on isähirvi, vasa on hirven poikanen. ' : ''}Lukekaa teksti ensin yhdessä.`);
  const card = (o) => textCard(F.s, { t: F.n, p: id, fs: 19, lh: 28, ...o });
  if (level === 1) { h += card({ sz: 110 }); h += X.sec('Mitä teksti kertoo? Ympyröi vastaus.', () => quiz(rng, F.a, { calc: 'tieto:' + id, h: 80 })); h += X.sec('Piirrä eläin. Näytä kuvassa yksi asia, jonka luit.', () => X.draw('', 120), { grow: true }); } else if (level === 2) {
    h += card({ sz: 104, numbers: true }); const nr = X.rot(F.s.map((_, i) => i), v).slice(0, 3), kys = F.a.slice(0, 2).concat([F.b]); h += X.sec('Lue kysymys. Missä virkkeessä vastaus on? Kirjoita numero.', () => { const loc = (q) => { const w = q[1].split(' ').slice(-1)[0].toLowerCase().slice(0, 5); let k = F.s.findIndex((s) => s.toLowerCase().includes(q[1].toLowerCase())); if (k < 0) k = F.s.findIndex((s) => s.toLowerCase().includes(w)); return k + 1; }; return kys.map((q, i) => rowCard(i, `<div style="width:440px">${X.t(q[0], 18)}</div>` + X.ans(loc(q), { w: 46, h: 40, calc: 'missa:' + q[0] }), 54)).join(''); }, { gap: 6 }); void nr; key(`${F.b[1]}`); h += X.sec(`Kirjoita vastaus: ${F.b[0]}`, () => X.lines(1, { h: 56 })); key('oppilaan oma valinta tekstistä'); h += X.sec('Mikä asia oli sinulle uusi? Kirjoita se.', () => X.lines(1, { h: 56 }));
  } else {
    h += card({ sz: 100 }); const vaite = X.unpat(rng, X.rot([F.a[0], F.a[1], F.b, F.a[2]], v).map((q, i) => (i < X.kyllaN(v) ? [q[0], q[1], 1] : [q[0], q[2 + (i % 2)], 0])), (x) => x[2] === 1); h += X.sec('Onko vastaus tekstin mukaan oikein? Ympyröi.', () => X.grid(vaite.map((x, i) => X.card(X.col(X.row(X.num(i) + X.t(x[0], 15), 8) + X.row(`<div style="width:152px">${X.p(Iso(x[1]) + '.', 152, 17, { lh: 21 })}</div>` + kylla(!!x[2], { calc: 'oikein:' + x[0] }), 8), 6), H2, 82, 'padding:0 10px;')), 2, 7)); h += X.sec('Päättele tekstin avulla. Ympyröi vastaus.', () => quiz(rng, [F.c], { calc: 'paattele:' + id, h: 82, fs: 16 })); key('oppilaan oma kysymys, johon teksti ei vastaa'); h += X.sec('Mitä haluaisit vielä tietää? Kirjoita kysymys.', () => X.lines(1, { h: 58 }));
  }
  return h;
}

/* ================================================================ G1-746 heading, picture, caption */
function osatPage({ level, v }, rng) {
  const [F, G, K] = kpl(Q.OSAT, v, 3), KU = X.nth(Q.KUVAT, v); let h = ''; X.note('Otsikko kertoo, mistä teksti kertoo. Kuvateksti on kuvan alla ja kertoo, mitä kuvassa näkyy. Etsikää samat osat oikeasta tietokirjasta.');
  const sivu = (f, o = {}) => X.cream(X.row(X.col((o.eiOts ? X.lines(1, { w: 340, h: 50 }) : `<span class="no-t" data-dk-box data-no-read="1" data-no-title="1" style="font-size:24px;line-height:32px;color:${T.teal}">${esc(f.o)}</span>`) + f.s.map((s) => X.t(s, 19)).join(''), 8, 'width:350px') + X.col(pc(f.p, o.sz || 104) + (o.eiKuva ? '' : X.t(f.k, 16)), 6, 'width:270px;align-items:center'), 10), W, (o.sz || 104) + 58, 'padding:0 20px;', ' data-no-text="1"');
  if (level === 1) {
    h += X.firstTogether([F.o, ...F.s, F.k, KU[1], KU[2]]) + X.sec('Lue sivu. Ympyröi otsikko punaisella ja kuvateksti sinisellä.', () => X.open(`otsikko: ${F.o}; kuvateksti: ${F.k}`, sivu(F, { sz: 120 }), 'osat:' + F.o)); const t = X.unpat(rng, Q.OSA.flatMap((l, k) => X.osa(l, v, (c) => (k ? 4 - X.kyllaN(c) : X.kyllaN(c))).map((s) => [s, k])), (x) => x[1] === 0); h += X.sec('Kumpi se on? Ympyröi.', () => t.map(([s, r], i) => rowCard(i, `<div style="width:320px">${X.t(s, 18)}</div>` + X.pick(['otsikko', 'kuvateksti'], r, { fs: 17, h: 34, minW: 96, pad: 7, gap: 9, calc: 'osa:' + s }), 50)).join(''), { gap: 6 });
    const q = X.place(rng, KU[1], [KU[2]], X.positions(rng, 1, 2)[0]); h += X.sec('Mikä kuvateksti sopii kuvaan? Ympyröi.', () => X.card(X.row(pc(KU[0], 104) + X.pick(q.opts, q.right, { vertical: true, fs: 18, h: 40, minW: 300, pad: 10, gap: 9, calc: 'kuvateksti:' + KU[0] }), 30), W, 126, 'justify-content:center;'));
  } else if (level === 2) {
    const tr = [F, G, K], hs = X.rot(tr, 1 + (v % 2)).map((x) => x.o), nro = (f) => hs.indexOf(f.o) + 1; h += X.firstTogether(tr.flatMap((f) => [f.o, ...f.s])) + X.sec('Mikä otsikko sopii tekstiin? Kirjoita sen numero.', () => X.cream(hs.map((o, i) => X.t(`${i + 1} ${o}`, 19, { style: `color:${T.teal}` })).join(''), W, 46, 'justify-content:space-around;') + tr.map((f) => X.card(X.row(X.ans(nro(f), { w: 46, h: 42, calc: 'otsikko:' + f.o }) + X.col(f.s.map((s) => X.t(s, 18)).join(''), 2), 16), W, 72, 'padding:0 14px;')).join(''), { gap: 7 }); const E = kpl(Q.OSAT, v + 1, 3).find((x) => !tr.some((y) => y.p === x.p)); key(`esimerkiksi: ${E.k}`); h += X.sec('Kirjoita kuvan alle kuvateksti.', () => X.card(X.col(pc(E.p, 130) + X.lines(1, { w: W - 60, h: 58 }), 6, 'align-items:center'), W, 214, 'justify-content:center;'));
  } else {
    key(`esimerkiksi: ${F.o}`); key(`esimerkiksi: ${F.k}`); h += X.firstTogether(F.s) + X.sec('Otsikko ja kuvateksti puuttuvat. Kirjoita ne.', () => X.card(X.col(X.small('Otsikko') + X.lines(1, { w: W - 40, h: 54 }) + F.s.map((s) => X.t(s, 20)).join('') + X.row(pc(F.p, 110) + X.col(X.small('Kuvateksti') + X.lines(1, { w: 440, h: 54 }), 2), 20), 5), W, 276, 'justify-content:center;padding:0 18px;')); key('oppilaan oma sivu: otsikko, kuva ja kuvateksti'); h += X.sec('Tee oma sivu: otsikko, kuva ja kuvateksti.', () => X.lines(1, { h: 54 }) + X.draw('', 120) + X.lines(1, { h: 54 }), { gap: 5, grow: true });
  }
  return h;
}

/* ================================================================ G1-747 four ways when reading gets stuck */
const SILMA = M.rit(`<path d="M4 20 C12 8 28 8 36 20 C28 32 12 32 4 20 Z" fill="none" stroke="${T.ink}" stroke-width="2.4"/><circle cx="20" cy="20" r="5.5" fill="${T.ink}"/>`), KS = [M.TEGN.palikat, M.TEGN.uudelleen, SILMA, M.TEGN.kysy];
function keinot({ level, v }, rng) {
  let h = ''; const K = Q.KEINOT.map((x) => x[0]), rivi = X.sec('Neljä keinoa. Lukekaa ne yhdessä.', () => X.row(K.map((s, i) => X.cream(X.col(svgBox(KS[i], 40, 40) + X.p(s, (W - 24) / 4 - 16, 16, { lh: 20, align: 'center' }), 5, 'align-items:center'), (W - 24) / 4, 96, 'justify-content:center;')).join(''), 8)); const TX = X.nth(Q.TAKKUTEKSTI, v);
  X.note('Kaikkien lukeminen takkuaa joskus. Hyvä lukija huomaa sen ja kokeilee jotain keinoa. Näytä jokainen keino ensin itse ääneen ajatellen.');
  if (level === 1) { h += rivi; X.names([TX.p]); h += X.sec('Lue teksti. Väritä keino, jota käytit.', () => textCard(TX.s, { p: TX.p, sz: 76, fs: 21, lh: 34 }) + X.row(KS.map((s) => X.card(X.row(svgBox(s, 40, 40) + rinki(32), 14), (W - 24) / 4, 60, 'justify-content:center;')).join(''), 8), { gap: 8 }); const w = TV.viivat(TX.w.toLowerCase()); h += X.sec('Lue sana tavu kerrallaan ja kirjoita se.', () => X.cream(X.t(w, 30), W, 56, 'justify-content:center;') + X.lines(1, { h: 58, write: TX.w.toLowerCase() }), { gap: 5 }); X.pushKey(`${X.page().sec}a`, TX.w.toLowerCase()); h += X.sec('Piirrä, mitä luit.', () => X.draw('', 90), { grow: true }); } else if (level === 2) {
    h += rivi; const all = [0, 1, 2, 3].map((k) => X.nth(Q.TAKKU.filter((x) => x[1] === k), v + k)), r = mix(rng, all); X.readAloud('Lue ääneen tehtävässä 2', X.rows(r.map((x) => x[0]))); h += X.sec('Mikä keino auttaa parhaiten? Ympyröi sen merkki.', () => r.map((x, i) => rowCard(i, X.p(x[0], 350, 18, { lh: 23 }) + X.pick(K.map((s, k) => ({ html: svgBox(KS[k].replace('width="40" height="40"', 'width="32" height="32"'), 32, 32), text: s })), x[1], { h: 44, minW: 50, pad: 3, gap: 8, calc: 'keino:' + x[0] }), 66)).join(''), { gap: 6 }); key('oppilaan oma valinta'); h += X.sec('Mitä keinoa käytät useimmin? Kirjoita se.', () => X.lines(1, { h: 58 }));
  } else {
    X.names([TX.p]); const T2 = { s: X.nth(Q.TAKKUTOINEN, v) }; h += rivi; h += X.sec('Lue teksti. Kirjoita kaksi sanaa, jotka olivat vaikeita.', () => { X.pushKey(`${X.page().sec}a`, 'oppilaan omat sanat'); return textCard(TX.s.concat(T2.s), { fs: 19, lh: 29 }) + X.row([0, 1].map(() => X.lines(1, { w: H2, h: 56 })).join(''), 10); }, { gap: 6 }); key('oppilaan oma vastaus, esimerkiksi: Luin sanan tavu kerrallaan.'); h += X.sec('Mikä keino auttoi? Kirjoita, mitä teit.', () => X.lines(1, { h: 56 })); key('esimerkiksi: Lue uudestaan. Katso kuvaa. Kysy opelta.'); h += X.sec('Kaveri ei ymmärrä tekstiä. Kirjoita hänelle ohje.', () => X.lines(2, { h: 56 }), { gap: 4 });
  }
  return h;
}

/* ================================================================ G1-801 find the answer to a question */
function etsiVastaus({ level, v }, rng) {
  const F = X.nth(Q.TUTKI, v), E = Q.ELAIN[F.e], s4 = E.s.filter((_, i) => i === F.i || i !== (F.i + 2) % E.s.length).slice(0, 5); if (F.alku) s4[0] = F.alku; let h = X.firstTogether(s4); X.note('Tieto etsitään tekstistä, ei arvata. Oppilas näyttää ensin sormella virkkeen, jossa vastaus on.');
  const kys = X.cream(X.t(F.q, 24, { style: `color:${T.teal}` }), W, 50, 'justify-content:center;'), ok = F.w[1];
  if (level === 1) { h += X.sec('Lue kysymys. Etsi vastaus tekstistä ja alleviivaa se.', () => kys + X.open(E.s[F.i], textCard(s4, { t: E.n, p: F.e, sz: 110, fs: 20, lh: 32 }), 'vastaus:' + F.q), { gap: 8 }); const pos = X.positions(rng, 1, 3)[0]; h += X.sec('Mikä on vastaus? Ympyröi se.', () => X.card(wpick(rng, ok, [F.w[0], F.w[2]], pos, { fs: 20, h: 42, minW: 120, pad: 10, gap: 16, calc: 'tutki:' + F.q }), W, 66, 'justify-content:center;')); h += X.sec('Piirrä vastaus.', () => X.draw('', 170), { grow: true }); } else if (level === 2) {
    h += X.sec('Lue kysymys. Etsi vastaus tekstistä.', () => kys + textCard(s4, { t: E.n, p: F.e, sz: 104, fs: 19, lh: 30, numbers: true }), { gap: 8 }); h += X.sec('Missä virkkeessä vastaus on? Kirjoita sen numero.', () => X.row(X.ans(s4.indexOf(E.s[F.i]) + 1, { w: 56, h: 48, calc: 'virke:' + F.q }), 10)); key(E.s[F.i]); h += X.sec('Kirjoita vastaus kokonaisena virkkeenä.', () => X.lines(1, { h: 56 })); const on = E.a.filter((q) => E.a.length === 1 || q[0] !== F.q).map((q) => [q[0], 1]), vai = X.unpat(rng, [[X.nth(Q.EITIETOA, v), 0], v % 2 === 0 && on[1] ? on[1] : [Q.EITIETOA[5 + ((v - 1) / 2 | 0) % 3], 0], on[0]], (x) => x[1] === 1); h += X.sec('Löytyykö vastaus tästä tekstistä? Ympyröi.', () => vai.map((x, i) => rowCard(i, `<div style="width:380px">${X.t(x[0], 18)}</div>` + kylla(!!x[1], { calc: 'loytyyko:' + x[0] }), 48)).join(''), { gap: 5 });
  } else {
    h += textCard(s4, { t: E.n, p: F.e, sz: 104, fs: 19, lh: 29 }); key(`Vastaus on tekstissä: ${E.s[F.i]}`); h += X.sec(`${F.q} Vastaa virkkeellä.`, () => X.lines(1, { h: 56 })); key('oppilaan oma kysymys, johon teksti vastaa'); key('vastaus tekstistä'); h += X.sec('Tee itse kysymys, johon teksti vastaa. Kirjoita myös vastaus.', () => X.col(X.small('Kysymys') + X.lines(1, { h: 56 }) + X.small('Vastaus') + X.lines(1, { h: 56 }), 2)); key('oppilaan oma kysymys; vastaus etsitään kirjasta tai aikuisen kanssa'); h += X.sec('Mihin kysymykseen teksti ei vastaa? Mistä voisit etsiä sen?', () => X.lines(1, { h: 56 }) + D.lista(['tietokirja', 'aikuinen', 'verkko yhdessä'], 46), { gap: 6 });
  }
  return h;
}

/* ================================================================ G1-970 signs and notes */
const VARI = { Suljettu: '#C0392B', Avoinna: '#2E7D4F', 'Märkä lattia': '#F2B134', 'Varo koiraa': '#F2B134', Ulos: '#2E7D4F' };
const kyltti = (s, w = 190, h = 58) => { const c = VARI[s] || '#2E5E86', d = c === '#F2B134' ? T.ink : '#FFFFFF'; return `<div data-dk-box data-no-kyltti="${esc(s)}" style="width:${w}px;height:${h}px;flex-shrink:0;border-radius:10px;background:${c};border:2.5px solid ${T.ink};box-sizing:border-box;display:flex;align-items:center;justify-content:center;padding:0 8px"><span data-no-read="1" style="font-size:${s.length > 16 ? 16 : 21}px;line-height:24px;font-weight:800;color:${d};text-align:center;font-family:Nunito">${esc(s)}</span></div>`; };
function kyltit({ level, v }, rng) {
  let h = ''; const l = kpl(Q.KYLTIT, v, 4); X.note('Kyltissä on vähän sanoja, mutta se kertoo paljon. Tehkää kävely koulussa: mitä kylttejä löytyy? Oikea turvakyltti voi olla vain kuva.');
  if (level === 1) { const pos = X.positions(rng, 4, 3); h += X.firstTogether(l.slice(0, 4).flatMap((k) => [k[0], ...k.slice(1)])) + X.sec('Lue kyltti. Mitä se kertoo sinulle? Ympyröi.', () => l.slice(0, 4).map((k, i) => X.card(X.row(X.num(i) + kyltti(k[0]) + (() => { const q = X.place(rng, k[1], k.slice(2), pos[i]); return X.pick(q.opts, q.right, { vertical: true, fs: 17, h: 32, minW: 270, pad: 9, gap: 4, calc: 'kyltti:' + k[0] }); })(), 20), W, 118, 'padding:0 14px;')).join(''), { gap: 7 }); h += X.sec('Missä olet nähnyt kyltin? Piirrä se.', () => X.draw('', 90), { grow: true }); } else if (level === 2) {
    const r = l, ord = X.nth([[1, 3, 0, 2], [2, 3, 0, 1], [2, 0, 3, 1], [3, 0, 2, 1], [0, 3, 1, 2]], v); h += X.firstTogether(r.flatMap((k) => [k[0], k[1]])) + X.sec('Mikä kyltti tarkoittaa samaa? Kirjoita sen numero.', () => X.row(r.map((k, i) => X.col(X.t(String(i + 1), 20, { read: false }) + kyltti(k[0], (W - 24) / 4, 62), 3, 'align-items:center')).join(''), 8) + ord.map((k) => X.card(X.row(X.ans(k + 1, { w: 46, h: 40, calc: 'samaa:' + r[k][0] }) + X.t(r[k][1], 19), 16), W, 52, 'padding:0 14px;')).join(''), { gap: 6 }); const L2 = kpl(Q.LAPUT, v, 2); h += X.sec('Lue lappu ja vastaa. Ympyröi.', () => quiz(rng, L2.map((x) => [`”${x[0]}” ${x[1]}`, x[2], x[3], x[4]]), { calc: 'lappu', h: 84, qs: 17 }));
  } else {
    const k = l.slice(0, 3); h += X.firstTogether(k.map((x) => x[0])) + X.sec('Lue kyltti. Kirjoita, mitä se kertoo tai pyytää.', () => k.map((x) => { X.pushKey(`${X.page().sec}a`, x[1]); return X.row(kyltti(x[0], 200, 58) + X.lines(1, { w: W - 214, h: 58 }), 14); }).join(''), { gap: 9 }); key('oppilaan oma kyltti: lyhyt ja selvä'); h += X.sec(`Tee oma kyltti. Paikka: ${X.nth(Q.OMAKYLTTI, v)}.`, () => X.draw('', 150), { grow: true }); key('esimerkiksi: Olen pihalla. Tulen pian. ja oma nimi'); h += X.sec('Kirjoita lappu: missä olet ja milloin tulet?', () => X.lines(2, { h: 56 }), { gap: 4 });
  }
  return h;
}

/* ================================================================ G2-651 one name for many */
function ryhmat({ level, v }, rng) {
  let h = ''; const R = Object.entries(Q.RYHMAT).map(([n, l]) => [n, l.filter((w) => P[w] && !P[w].x)]).filter((x) => x[1].length >= 3), ST = level === 3 ? 5 : 4, g = X.rot(X.deal(R, 99, 1, 'r'), (v - 1) * ST), far = (n) => R.filter((x) => x[0] !== n && !(n === 'huonekalut' && x[0] === 'soittimet') && !(n === 'soittimet' && x[0] === 'huonekalut'));
  X.note('Yhteinen nimi on yläkäsite: omena, päärynä ja banaani ovat hedelmiä. Pyydä oppilasta aina kertomaan, miksi sana ei kuulu joukkoon.'); /** the members of a group: each time the group comes back in another copy it brings its next three */
  const jok = (n, l, k) => { const i = g.findIndex((x) => x[0] === n), kerta = Math.floor(((v - 1) * ST + i) / R.length); return X.rot(X.deal(l, 99, 1, 'j' + n), kerta * 3).slice(0, k); };
  if (level === 1) {
    const four = g.slice(0, 4).map(([n, l], i) => [n, jok(n, l, 3), X.nth(X.nth(far(n), v + i)[1], v + i)]), pos = X.positions(rng, 4, 4); X.names(four.flatMap((x) => x[1].concat([x[2]]))); h += X.sec('Mikä ei kuulu joukkoon? Ympyröi kuva.', () => four.map(([n, l, x], i) => rowCard(i, ppick(rng, x, l, pos[i], { sz: 74, gap: 22, minW: 106, calc: 'eikuulu:' + n }), 96)).join(''), { gap: 7 }); const p2 = X.positions(rng, 2, 2); h += X.sec('Mikä on yhteinen nimi? Ympyröi.', () => X.row(g.slice(4, 6).map(([n, l], i) => X.card(X.col(X.row(jok(n, l, 3).map((w) => pc(w, 58)).join(''), 12) + wpick(rng, n, [X.nth(far(n), v + i + 2)[0]], p2[i], { fs: 18, h: 38, minW: 110, calc: 'nimi:' + n }), 8, 'align-items:center'), H2, 126, 'justify-content:center;')).join(''), 10));
  } else if (level === 2) {
    const four = g.slice(0, 4).map(([n, l], i) => [n, jok(n, l, 3), X.nth(X.nth(far(n), v + i + 1)[1], v + i)]), pos = X.positions(rng, 4, 4); h += X.firstTogether(four.flatMap((x) => [...x[1], x[2]])) + X.sec('Lue sanat. Yksi ei kuulu joukkoon. Ympyröi se.', () => four.map(([n, l, x], i) => rowCard(i, wpick(rng, x, l, pos[i], { fs: 19, h: 38, minW: 112, pad: 8, gap: 14, calc: 'eikuulu:' + n }), 56)).join(''), { gap: 6 }); const two = g.slice(4, 6), w8 = X.unpat(rng, two.flatMap(([n, l], k) => jok(n, l, 3).map((w) => [w, k])), (x) => x[1] === 0); X.names(w8.map((x) => x[0])); h += X.sec('Kirjoita sanat oikean nimen alle.', () => { X.pushKey(`${X.page().sec}a`, two.map(([n], k) => `${n}: ${w8.filter((x) => x[1] === k).map((x) => x[0]).join(', ')}`).join('; ')); return X.cream(w8.map((x) => X.t(x[0], 18)).join(''), W, 44, 'justify-content:space-around;') + X.row(two.map(([n]) => X.card(X.col(X.t(n, 20, { style: `color:${T.teal}` }) + X.lines(3, { w: H2 - 28, h: 50 }), 4), H2, 204, 'justify-content:center;padding:0 14px;')).join(''), 10); }, { gap: 7 });
  } else {
    const three = g.slice(0, 3).map(([n, l]) => [n, jok(n, l, 3)]); h += X.sec('Mikä on yhteinen nimi? Kirjoita se.', () => { X.pushKey(`${X.page().sec}a`, three.map((x) => x[0]).join(', ')); return three.map(([n, l]) => X.card(X.row(`<div style="width:300px">${X.t(l.join(', '), 19)}</div>` + X.lines(1, { w: W - 350, h: 54, write: n }), 14), W, 64, 'padding:0 14px;')).join(''); }, { gap: 6 }); const o = g.slice(3, 5); key(o.map(([n, l]) => `${n}, esimerkiksi ${l.slice(-3).join(', ')}`).join('; ')); h += X.sec('Keksi kolme sanaa, jotka kuuluvat joukkoon.', () => X.row(o.map(([n]) => X.card(X.col(X.t(n, 20, { style: `color:${T.teal}` }) + X.lines(3, { w: H2 - 28, h: 50 }), 4), H2, 204, 'justify-content:center;padding:0 14px;')).join(''), 10)); const odd = g[5] || g[0], x = X.nth(X.nth(far(odd[0]), v)[1], v), l = mix(rng, jok(odd[0], odd[1], 3).concat([x])); key(`${x}: muut ovat ${{ 'hedelmät': 'hedelmiä', vaatteet: 'vaatteita', 'työkalut': 'työkaluja', huonekalut: 'huonekaluja', 'eläimet': 'eläimiä', kulkuneuvot: 'kulkuneuvoja', soittimet: 'soittimia', astiat: 'astioita' }[odd[0]]}`); h += X.sec('Mikä sana ei kuulu joukkoon? Kirjoita, miksi.', () => X.cream(l.map((w) => X.t(w, 20)).join(''), W, 46, 'justify-content:space-around;') + X.lines(2, { h: 54 }), { gap: 5 });
  }
  return h;
}

const PAGES = {
  'G1-685': { fn: nimet, mode: 'nimet', short: 'kirjain, tavu, sana ja virke', stage: 14, aim: 'Oppilas erottaa kirjaimen, tavun, sanan ja virkkeen ja löytää virkkeen lopetusmerkin.', hint: 'Leikkaa paperille kirjoitettu virke sanoiksi, sana tavuiksi ja tavu kirjaimiksi. Kootkaa se takaisin.' },
  'G1-718': { fn: isoPiste, mode: 'isopiste', short: 'iso alkukirjain ja piste', stage: 14, aim: 'Oppilas aloittaa virkkeen isolla kirjaimella ja lopettaa sen pisteeseen tai kysymysmerkkiin.', hint: 'Lukekaa virke ja nouskaa seisomaan isolla kirjaimella. Istukaa, kun tulee piste.' },
  'G1-730': { fn: sanavali, mode: 'sanavali', short: 'sanaväli', stage: 16, lisa: ['yhdys', 'pitkä sana'], aim: 'Oppilas jättää sanojen väliin tyhjän tilan ja tietää, että yhdyssana kirjoitetaan yhteen.', hint: 'Oppilaat ovat sanoja ja seisovat rivissä. Heidän välissään on yksi askel: se on sanaväli.' },
  'G1-739': { fn: tarina, mode: 'tarina', short: 'lyhyt tarina', stage: 16, aim: 'Oppilas lukee lyhyen tarinan ja löytää siitä vastaukset kysymyksiin.', hint: 'Anna oppilaan lukea vastauksensa tekstistä ääneen, vaikka hän muistaisi sen.' },
  'G1-786': { fn: sujuvasti, mode: 'sujuvasti', short: 'luen kolme kertaa', stage: 16, aim: 'Oppilas lukee saman tekstin kolmesti ja huomaa, että lukeminen sujuu helpommin ja eläytyen.', hint: 'Lue sama virke kahdella tavalla, tasaisesti ja eläytyen. Kumpaa on mukavampi kuunnella?' },
  'G1-581': { fn: satu, mode: 'satu', short: 'eläinsatu', stage: 16, aim: 'Oppilas kertoo sadun omin sanoin ja ymmärtää, mitä se opettaa.', hint: 'Näytelkää satu: kaksi eläintä ja kertoja riittävät.' },
  'G1-582': { fn: tunteet, mode: 'tunteet', short: 'tunnesanat tarinassa', stage: 16, aim: 'Oppilas huomaa tarinassa sanat, jotka kertovat, miltä henkilöstä tuntuu, ja nimeää tunteen.', hint: 'Esittäkää tunne ilman sanoja. Muut arvaavat ja kertovat, mistä sen huomasi.' },
  'G1-888': { fn: naytelma, mode: 'naytelma', short: 'pieni näytelmä', stage: 16, aim: 'Oppilas lukee oman roolinsa repliikit ja tietää, ketkä ovat mukana ja missä näytelmä tapahtuu.', hint: 'Jokainen painaa yhden repliikin mieleen ja katsoo sen aikana yleisöön.' },
  'G1-744': { fn: tarinaVaiTieto, mode: 'tarinatieto', short: 'tarina vai tietoteksti', stage: 16, aim: 'Oppilas erottaa keksityn tarinan ja tietotekstin, vaikka molemmat kertovat samasta eläimestä.', hint: 'Lajitelkaa kymmenen kirjaston kirjaa kahteen pinoon: tarinat ja tietokirjat.' },
  'G1-745': { fn: tietoteksti, mode: 'tietoteksti', short: 'tietoteksti eläimestä', stage: 16, aim: 'Oppilas lukee lyhyen tietotekstin ja löytää siitä tietoja.', hint: 'Oppilaat kysyvät toisiltaan: Mitä jo tiesit? Mikä oli uutta?' },
  'G1-746': { fn: osatPage, mode: 'otsikko', short: 'otsikko, kuva ja kuvateksti', stage: 16, aim: 'Oppilas löytää tietotekstistä otsikon, kuvan ja kuvatekstin ja tietää, mihin niitä tarvitaan.', hint: 'Peitä tietokirjan otsikko paperilla ja anna luokan arvata se kuvan avulla.' },
  'G1-747': { fn: keinot, mode: 'keinot', short: 'neljä keinoa', stage: 16, aim: 'Oppilas huomaa, milloin lukeminen takkuaa, ja käyttää keinoa, joka auttaa jatkamaan.', hint: 'Ripusta neljä merkkiä seinälle. Kun joku jää jumiin, hän osoittaa merkkiä, jota aikoo kokeilla.' },
  'G1-801': { fn: etsiVastaus, mode: 'etsivastaus', short: 'etsin vastauksen', stage: 16, aim: 'Oppilas pitää kysymyksen mielessä, etsii tekstistä vastauksen ja kirjoittaa sen virkkeenä.', hint: 'Kerätkää viikon aikana luokan omia kysymyksiä ja etsikää yhteen vastaus kirjastosta.' },
  'G1-970': { fn: kyltit, mode: 'kyltit', short: 'kylttejä ja lappuja', stage: 16, aim: 'Oppilas lukee kylttejä ja lappuja ja ymmärtää, mitä ne kertovat tai pyytävät.', hint: 'Kuvatkaa koulun kyltit ja tehkää niistä luokan seinälle oma kylttikartta.' },
  'G2-651': { fn: ryhmat, mode: 'ryhmat', short: 'yhteinen nimi', stage: 16, aim: 'Oppilas löytää sanoille yhteisen nimen ja huomaa sanan, joka ei kuulu joukkoon.', hint: 'Lajitelkaa luokan tavaroita: mitkä kuuluvat yhteen, ja mikä on niiden yhteinen nimi?' },
};
module.exports = { PAGES, build: D.builder(PAGES), step, rings, key, kirjoita, jarjesta, third, Iso, lista3 };
