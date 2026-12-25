/**
 * _fi-lit-2-sivut-b.js: Finnish 2. luokka, «Lyhyt ja pitkä äänne» (G2-703, 704, 706, 709) and «Tavut ja pitkät sanat» (G2-003 to
 * G2-006, G3-445). Words: data/literacy/fi-lit-2-kesto.js. In Finnish every sound, vowel or consonant, is heard short or long by itself.
 */
'use strict';
const D = require('./_fi-lit-2-osat.js');
const { X, W, T, esc, H2, pc, third, fourth, wpick, rowCard, bank, kolonner, hull, hullskriv, skriv, rett, start, step, fri, felt, kys, oikein, parit, ring, sjekk, valg, RM } = D;
const B = require('../../../data/literacy/fi-lit-2-kesto.js');
const P2 = require('../../../data/literacy/fi-lit-2-kuvat.js');   // words that have a picture
const viiva = `<svg width="30" height="20" viewBox="0 0 30 20" style="display:block"><path d="M4 10 H26" stroke="${T.teal}" stroke-width="5" stroke-linecap="round"/></svg>`, piste = `<svg width="30" height="20" viewBox="0 0 30 20" style="display:block"><circle cx="15" cy="10" r="5" fill="${T.teal}"/></svg>`;
const kesto = (pitka, o = {}) => X.pick([{ html: viiva, text: 'viiva' }, { html: piste, text: 'piste' }], pitka ? 0 : 1, { h: 34, minW: 50, pad: 6, gap: 8, ...o });
const merkit = () => X.row([[viiva, 'viiva: nimessä kuuluu pitkä vokaali'], [piste, 'piste: vain lyhyitä vokaaleja']].map(([s, l]) => X.cream(X.row(`<div data-dk-box>${s}</div>` + X.small(l), 10), H2, 42, 'justify-content:center;')).join(''), 10);
/** a word with a box in the gap */
const aukko = (g, key, o = {}) => { const [a, b] = g.split('_'), f = o.fs || 26; return X.row((a ? X.t(a, f, { read: false }) : '') + X.ans(key, { w: o.w || 54, h: 40, calc: 'kirjain:' + g, keyText: a + key + (b || '') }) + (b ? X.t(b, f, { read: false }) : ''), 3); };
const aukot = (items, o = {}) => { const c = o.cols || 3, w = (W - (c - 1) * 8) / c; X.names(items.map((x) => x[0]).filter((w) => P2[w])); return X.grid(items.map(([wd, g, k]) => X.card(X.row((P2[wd] ? pc(wd, o.sz || 48) : '') + aukko(g, k, o), 8), w, o.h || 62, 'padding:0 8px;')), c, 7); };
/** a word to divide with a pencil: big letters with room between them */
const jaettava = (list, o = {}) => { const c = o.cols || 3, w = (W - (c - 1) * 8) / c; return X.grid(list.map((x) => { const [wd, key] = Array.isArray(x) ? x : [x.replace(/[-|]/g, ''), x]; return X.card(X.open(key.replace(/\|/g, ' | '), X.row((o.kuva ? pc(wd, 44) : '') + X.t(wd, o.fs || 24, { style: 'letter-spacing:4px' }), 10), 'tavu:' + key), w, o.h || 56, 'justify-content:center;padding:0 6px;'); }), c, 7); };
const ruudut = (n, w = n > 3 ? 27 : 30, h = 34) => `<div data-dk-box data-lc-open="1" style="display:flex;gap:4px">${Array.from({ length: n }, () => `<span style="display:block;width:${w}px;height:${h}px;border:2px solid ${T.teal};border-radius:6px;background:#FFFFFF;box-sizing:border-box"></span>`).join('')}</div>`;

/* ================================================================ G2-703 */
function lyhytpitka({ level, v }, rng) {
  const L = step(B.PITKA, v, 7, 3, 'l'), S = step(B.LYHYT, v, 7, 3, 's'), on = (w) => B.PITKA.includes(w); let h = '';
  if (level === 1) {
    h += X.sec('Sano kuvan nimi. Kuuletko pitkän vokaalin?', () => merkit());
    const it = X.unpat(rng, L.slice(0, 5).concat(S.slice(0, 5)), on); X.names(it);
    h += X.sec('Ympyröi viiva tai piste.', () => X.grid(it.map((w, i) => X.card(X.row(X.num(i) + pc(w, 54) + '<span style="flex:1"></span>' + kesto(on(w), { calc: 'kesto:' + w }), 10), H2, 70, 'padding:0 14px;')), 2, 7));
    h += X.sec('Kirjoita kaksi sanaa, joissa kuulet pitkän vokaalin.', () => X.row([0, 1].map(() => X.lines(1, { w: H2, h: 54 })).join(''), 10));
  } else if (level === 2) {
    const P = step(B.PAIKKA, v, 6, 3, 'p'), nm = (x) => x[0].replace(/-/g, ''); X.names(P.map(nm));
    h += X.sec('Taputa tavut. Väritä tavu, jossa kuulet pitkän vokaalin.', () => X.grid(X.unpat(rng, P, (x) => x[1] === 1).map((x) => X.card(X.row(pc(nm(x), x[0].split('-').length > 3 ? 48 : 56) + X.open(`${x[0]}: ${x[0].split('-')[x[1] - 1]}`, ruudut(x[0].split('-').length), 'tavu:' + x[0]), 14), third, 72, 'padding:0 12px;')), 3, 8));
    const a = step(B.PITKA.filter((w) => !P.some((x) => nm(x) === w)), v, 4, 3, 'k'), b = S.slice(0, 4), it = X.unpat(rng, a.concat(b), on); X.names(it);
    h += X.sec('Kirjoita kuvien nimet oikeaan ryhmään.', () => X.cream(it.map((w) => pc(w, 52)).join(''), W, 66, 'justify-content:space-between;padding:0 12px;') + kolonner([['pitkä vokaali', a, `<div data-dk-box>${viiva}</div>`], ['vain lyhyitä', b, `<div data-dk-box>${piste}</div>`]], 4, { h: 52 }));
  } else {
    const g = step(B.VOKAALI, v, 6, 3, 'g'), used = g.map((x) => x[0]);
    h += X.sec('Yksi kirjain vai kaksi? Kirjoita puuttuva vokaali.', () => aukot(X.unpat(rng, g, (x) => x[2].length === 2), { fs: 21, w: 46, sz: 44, h: 66 }));
    h += X.sec('Yksi ei kuulu joukkoon. Kuuntele vokaalien pituutta ja ympyröi.', () => { const Q = step(B.OUTO, v, 3, 2, 'o'), pos = X.positions(rng, 3, 4); X.names(Q.flat()); return Q.map((q, i) => rowCard(i, D.ppick(rng, q[0], q.slice(1), pos[i], { sz: 50, calc: 'outo:' + q.join('-'), gap: 62 }), 66)).join(''); }, { gap: 6 });
    h += X.sec('Kirjoita sana kuvasta. Kuuntele jokainen vokaali.', () => skriv(X.unpat(rng, fri(B.PITKA, used).filter((w) => !used.includes(w)).slice(v, v + 2).concat(S.filter((w) => !used.includes(w)).slice(0, 2)), on), { h: 66, sz: 54 }));
  }
  X.note('Vokaalit ovat a, e, i, o, u, y, ä ja ö. Pitkä vokaali kirjoitetaan kahdella kirjaimella, lyhyt yhdellä. Pitkä vokaali voi olla missä tavussa tahansa: tii-ke-ri, ba-naa-ni, suk-laa.');
  return h;
}

/* ================================================================ G2-704 */
function mnrs({ level, v }, rng) {
  const RR = X.nth(B.RR, v), A = step(B.TUPLA, v, 7, 3, 'a'), E = step(B.YKSI, v, 7, 3, 'e'), kaksi = (x) => x[2].length === 2; let h = '';
  if (level === 1) {
    h += X.sec('Taputa tavut. Kuuletko saman äänteen molemmissa tavuissa?', () => X.row([['lammas', 'lam', 'mas'], ['kana', 'ka', 'na']].map(([w, a, b], i) => X.cream(X.row(pc(w, 50) + X.t(a, 26, { read: false, html: i ? 'ka' : `la<span style="${RM}">m</span>` }) + X.t('-', 26, { read: false }) + X.t(b, 26, { read: false, html: i ? `<span style="${RM}">n</span>a` : `<span style="${RM}">m</span>as` }) + X.small(i ? 'yksi n' : 'kaksi m:ää', null, 'margin-left:12px'), 4), H2, 62, 'justify-content:center;')).join(''), 10));
    const it = X.unpat(rng, fri(B.TUPLA, 'lammas').length ? step(B.TUPLA.filter((x) => x[0] !== 'lammas'), v, 4, 3, 'a').concat([RR], step(B.YKSI.filter((x) => x[0] !== 'kana'), v, 5, 3, 'e')) : [], kaksi), pos = X.positions(rng, it.length, 2);
    X.names(it.map((x) => x[0]).filter((w) => P2[w]));
    h += X.sec('Kuinka monta kirjainta puuttuu? Ympyröi.', () => X.grid(it.map(([w, g, k], i) => { const one = k[0], q = X.place(rng, k, [k.length === 2 ? one : one + one], pos[i]); return X.card(X.row((P2[w] ? pc(w, 46) : '') + X.t(g.replace('_', '__'), 20, { read: false }) + '<span style="flex:1"></span>' + X.pick(q.opts, q.right, { fs: 20, h: 34, minW: 44, pad: 8, gap: 6, calc: 'kirjain:' + g, keyText: w, read: false }), 8), H2, 62, 'padding:0 12px;'); }), 2, 7));
    h += X.sec('Kirjoita sanat kokonaan.', () => X.row(it.filter((x) => P2[x[0]]).slice(0, 2).map((x) => X.row(pc(x[0], 46) + X.lines(1, { w: H2 - 58, h: 52 }), 10)).join(''), 10));
  } else if (level === 2) {
    h += X.sec('Yksi kirjain vai kaksi? Kirjoita, mitä puuttuu.', () => aukot(X.unpat(rng, A.slice(0, 4).concat([RR], E.slice(0, 4)), kaksi), { fs: 23, w: 48, sz: 44 }));
    const t = A.slice(4, 6).concat(E.slice(4, 7)).slice(0, 4); X.names(t.map((x) => x[0]));
    h += X.sec('Kirjoita sana tavuina.', () => X.grid(t.map((x) => X.card(X.row(pc(x[0], 50) + X.open(B.SYL4[x[0]], X.row(B.SYL4[x[0]].split('-').map((s) => X.lines(1, { w: Math.floor((H2 - 100 - (B.SYL4[x[0]].split('-').length - 1) * 8) / B.SYL4[x[0]].split('-').length), h: 48 })).join(''), 8), 'tavuina:' + x[0]), 10), H2, 64, 'padding:0 12px;')), 2, 7));
    h += X.sec('Mikä on kirjoitettu oikein? Ympyröi se.', () => { const t0 = t.map((x) => x[0]), F = step(B.VIRHE4.filter((x) => !t0.includes(x[1])), v, 4, 2, 'f'), pos = X.positions(rng, 4, 2); return X.grid(F.map((x, i) => X.card(X.row(X.num(i) + wpick(rng, x[1], [x[0]], pos[i], { fs: 18, h: 34, pad: 9, gap: 10, calc: 'oikein:' + x[1], read: false }), 10), H2, 50, 'padding:0 14px;')), 2, 7); });
  } else {
    h += X.sec('Kirjoita virkkeen puuttuva kohta: yksi kirjain vai kaksi?', () => X.unpat(rng, step(B.LAUSE4, v, 3, 2, 'l').concat(step(B.LAUSE4Y, v, 2, 2, 'y')), (x) => x[1].length === 2).map(([s, k, r], i) => { const m = /(\S*)_(\S*)/.exec(s), at = m.index; return rowCard(i, X.row(X.t(s.slice(0, at + m[1].length).trim() || ' ', 19) + X.ans(k, { w: 48, h: 36, calc: 'kirjain:' + s, keyText: r }) + X.t(s.slice(at + m[1].length + 1).trim(), 19), 4), 48); }).join(''), { gap: 6 });
    const sk = A.slice(0, 2).concat(E.slice(0, 2)).map((x) => x[0]);
    h += X.sec('Kirjoita sana kuvasta.', () => skriv(X.unpat(rng, sk, (w) => A.some((x) => x[0] === w)), { h: 66, sz: 52 }));
    h += X.sec('Sanat on kirjoitettu väärin. Korjaa ne.', () => rett(step(B.VIRHE4.filter((x) => !sk.includes(x[1])), v, 4, 2, 'f')));
  }
  X.note('Kun äänne kuuluu tavun lopussa ja heti seuraavan tavun alussa (lam-mas, kan-nu, kis-sa), kirjoitetaan kaksi kirjainta. Kun se kuuluu vain toisen tavun alussa (ka-na, kä-si), kirjoitetaan yksi.');
  return h;
}

/* ================================================================ G2-706 */
/** the rare words of a pair are explained only when they stand on this copy */
const HARVAT = { pula: 'pula (jotakin on liian vähän)', kasa: 'kasa (läjä)', muta: 'muta (märkä, pehmeä maa)' };
const selita = (h) => { const l = Object.keys(HARVAT).filter((w) => new RegExp('(?<![a-zåäö])' + w + '(?![a-zåäö])', 'i').test(h.replace(/<[^>]*>/g, ' '))); return l.length ? ' Selitä sana, jos se on uusi: ' + l.map((w) => HARVAT[w]).join(', ') + '.' : ''; };
function sanaparit({ level, v }, rng) {
  const L = step(B.PARI, v, level === 3 ? 10 : 6, 3, 'p').slice(level === 3 ? 4 : 0), len = (a, b) => { let i = 0; while (a[i] === b[i]) i++; return b.replace(b.slice(i - 1, i + 1), `<span style="${RM}">${b.slice(i - 1, i + 1)}</span>`); }; let h = '';
  const laatikko = ([a, b]) => X.cream(X.row(X.t(a, 23) + X.t('–', 22, { read: false }) + X.t(b, 23, { html: len(a, b) }), 12), third, 46, 'justify-content:center;');
  if (level === 1) {
    h += X.sec('Lue parit ääneen. Mikä äänne muuttuu?', () => X.grid(L.slice(0, 3).map(laatikko), 3, 8));
    const it = X.unpat(rng, L.slice(0, 3).flatMap(([a, b, s, t]) => [[s, a, [b]], [t, b, [a]]]), (x) => L.some((p) => p[1] === x[1]));
    h += X.sec('Kumpi sana sopii? Ympyröi se.', () => hull(rng, it, { calc: 'pari', h: 50, w: 370, fs: 18 }), { gap: 6 });
    h += X.sec('Valitse yksi pari. Piirrä molemmat ja kirjoita sanat.', () => X.row([0, 1].map(() => X.col(felt('', H2, 90) + X.lines(1, { w: H2, h: 50 }), 3)).join(''), 10));
  } else if (level === 2) {
    h += X.sec('Kirjoita virkkeeseen sopiva sana parista.', () => L.slice(0, 4).map(([a, b, s, t], i) => X.card(X.row(X.num(i) + X.col(X.t(a, 20, { style: `color:${T.teal}` }) + X.t(b, 20, { style: `color:${T.teal}` }), 6, 'width:70px') + X.col(((i + v) % 2 ? [[s, a], [t, b]] : [[t, b], [s, a]]).map(([q, r]) => X.row(X.p(q.replace('_', '____'), 396, 17, { lh: 21 }) + X.open(r, X.lines(1, { w: 122, h: 44, write: r }), 'pari:' + q), 6)).join(''), 2), 10), W, 104, 'padding:0 12px;')).join(''), { gap: 7 });
    h += X.sec('Kuuntele opettajaa. Ympyröi sana, jonka kuulet.', () => { const q = L.slice(4, 6).concat(L.slice(0, 1)), pos = X.positions(rng, 3, 2); X.readAloud('Lue yksi sana joka parista', X.rows(q.map(([a, b], i) => (pos[i] ? b : a)))); return X.grid(q.map(([a, b], i) => X.card(X.row(X.num(i) + X.pick([a, b], pos[i], { fs: 19, h: 34, minW: 64, pad: 8, gap: 8, calc: 'kuule:' + a }), 8), third, 48, 'justify-content:center;padding:0 6px;')), 3, 8); });
  } else {
    h += X.sec('Kirjoita puuttuva sana laatikosta. Tarkista jokainen äänne.', () => X.cream(X.col([0, 1].map((k) => X.row(rng.shuffle(L.slice(0, 5).map((x, i) => x[(i + k) % 2])).map((w) => `<div style="width:120px;text-align:center">${X.t(w, 19)}</div>`).join(''), 8)).join(''), 2), W, 66, 'justify-content:center;') + hullskriv(X.unpat(rng, L.slice(0, 5).map(([a, b, s, t], i) => ((i + v) % 2 && a !== 'palo' ? [s, a] : [t, b])), (x) => L.some((p) => p[1] === x[1])), { calc: 'pari', h: 52, lw: 130, fs: 18 }), { gap: 6 });
    h += X.sec('Kirjoita yksi virke, jossa ovat parin molemmat sanat.', () => X.row(X.t(L[5][0], 22, { style: `color:${T.teal}` }) + X.t('–', 20, { read: false }) + X.t(L[5][1], 22, { style: `color:${T.teal}` }), 10) + X.lines(2, { h: 54 }), { gap: 5 });
    h += X.sec('Keksi itse pari, jossa vain äänteen pituus muuttuu.', () => X.row([0, 1].map(() => X.lines(1, { w: H2, h: 54 })).join(''), 10));
    X.note('Tehtävässä 3 molempien pitää olla oikeita sanoja. Hyviä pareja ovat esimerkiksi kato – katto, vasta – vastaa ja kuri – kuuri.');
  }
  X.note('Suomessa äänteen pituus muuttaa sanan merkityksen. Lukekaa pari ääneen peräkkäin ja näyttäkää pitkä äänne vetämällä kädet erilleen.' + selita(h));
  return h;
}

/* ================================================================ G2-709 */
function sanelu({ level, v }, rng) {
  const S = X.nth(B.SANELU, v); let h = '';
  if (level === 1) {
    h += X.sec('Kuuntele. Ympyröi sana, jonka kuulet.', () => { const q = S.pari, pos = X.positions(rng, 5, 2); X.readAloud('Tehtävä 1: lue yksi sana joka parista', X.rows(q.map((p, i) => p[pos[i]]))); return X.grid(q.map((p, i) => X.card(X.row(X.num(i) + X.pick(p, pos[i], { fs: 19, h: 34, minW: 64, pad: 8, gap: 8, calc: 'kuule:' + p[0] }), 8), third, 50, 'justify-content:center;padding:0 6px;')), 3, 8); });
    h += X.sec('Kuuntele ja kirjoita sanat.', () => { X.readAloud('Tehtävä 2: lue sanat', S.w.slice(0, 6).join(', ')); return X.grid(S.w.slice(0, 6).map((w, i) => X.row(X.num(i) + X.open(w, X.lines(1, { w: H2 - 40, h: 52, write: w }), 'sanelu:' + w), 10)), 2, 8); });
    h += X.sec('Kuuntele virke ja kirjoita se.', () => { X.readAloud('Tehtävä 3: lue virke', S.l[0]); return X.open(S.l[0], X.lines(2, { h: 54 }), 'saneluvirke'); });
    h += X.sec('Kuuntele vielä kerran ja tarkista. Väritä ympyrä.', () => sjekk(['Kuuntelin uudestaan.', 'Tarkistin pitkät äänteet.'], 48));
  } else {
    const n = 10, m = level === 2 ? 2 : 3;
    h += X.sec('Kuuntele ja kirjoita sanat.', () => { X.readAloud('Tehtävä 1: lue sanat', S.w.slice(0, n).join(', ')); return X.grid(S.w.slice(0, n).map((w, i) => X.row(X.num(i) + X.open(w, X.lines(1, { w: H2 - 40, h: 50, write: w }), 'sanelu:' + w), 10)), 2, 6); });
    h += X.sec(`Kuuntele ja kirjoita ${m === 2 ? 'kaksi' : 'kolme'} virkettä.`, () => { X.readAloud('Tehtävä 2: lue virkkeet', S.l.slice(0, m).join('\n')); return X.open(S.l.slice(0, m).join(' '), X.lines(level === 2 ? 2 : 3, { h: 54 }), 'saneluvirke'); });
    if (level === 2) h += X.sec('Tarkista kaverin kanssa. Väritä ympyrä.', () => sjekk(['yksi vai kaksi kirjainta', 'iso alkukirjain', 'piste'], 48));
    else h += X.sec('Etsi sanoistasi kaksi sellaista, joissa on', () => X.row([['kaksi samaa vokaalia peräkkäin', S.w.filter((w) => /([aeiouyäö])\1/.test(w))], ['kaksi samaa konsonanttia peräkkäin', S.w.filter((w) => /([^aeiouyäö])\1/.test(w))]].map(([l, r]) => X.col(X.t(l, 17, { style: `color:${T.teal}` }) + X.open('kaksi näistä: ' + r.join(', '), X.lines(2, { w: H2, h: 50 }), 'etsi:' + l), 3)).join(''), 10));
  }
  X.note('Lue sana ensin tavallisesti, sitten virkkeessä ja lopuksi vielä kerran. Älä venytä äänteitä: oppilas saa kuunnella ja toistaa sanan itse. Kaikki sanat on harjoiteltu edellisillä tunneilla.');
  return h;
}

/* ================================================================ G2-003 rules for syllables */
const saannot = { 1: ['Tavu alkaa konsonantista, jonka jäljessä on vokaali.', 'ka-la', 'kis-sa', 'lamp-pu'], 2: ['Kaksi vokaalia jaetaan, jos ne eivät kuulu samaan tavuun.', 'lu-ke-a', 'ra-di-o', ''], 3: ['Yhdyssana jaetaan ensin osien välistä.', 'sade | takki', 'sa-de-tak-ki', ''] };
const saanto = (n, w = W) => X.cream(X.row(X.p(saannot[n][0], w === W ? 380 : w - 138, 16, { lh: 21 }) + X.col(saannot[n].slice(1).filter(Boolean).slice(0, w === W ? 3 : 2).map((s) => X.t(s, w === W ? 18 : 16, { read: false, style: `color:${T.teal}` })).join(''), 0, w === W ? 'display:flex;flex-direction:row;gap:18px' : ''), 14), w, w === W ? 48 : 84, 'padding:0 14px;');
function saannotSivu({ level, v }, rng) {
  const A = step(B.S1.filter((x) => !['ka-la', 'kis-sa', 'lamp-pu'].includes(x)), v, 12, 4, 'a'), C = step(B.S2.filter((x) => !['lu-ke-a', 'ra-di-o'].includes(x)), v, 5, 3, 'c'), E = step(B.S2E, v, 3, 2, 'e'); let h = '';
  if (level === 1) {
    h += X.sec('Lue sääntö. Etsi tavuraja sanoista.', () => saanto(1));
    h += X.sec('Piirrä viiva jokaiseen tavurajaan.', () => { const l = A.slice(0, 8); X.names(l.map((x) => x.replace(/-/g, ''))); return jaettava(l, { cols: 2, kuva: true, h: 74, fs: 28 }); });
    h += X.sec('Mikä on jaettu oikein? Ympyröi se.', () => { const q = step(B.SV1.filter((x) => !A.slice(0, 8).includes(x[1])), v, 3, 1, 'q'), pos = X.positions(rng, q.length, 2); return X.row(q.map((x, i) => X.card(X.row(X.num(i) + wpick(rng, x[1], [x[0]], pos[i], { fs: 18, h: 34, pad: 8, gap: 8, calc: 'jako:' + x[1], read: false }), 6), (W - (q.length - 1) * 8) / q.length, 50, 'justify-content:center;padding:0 4px;')).join(''), 8); });
  } else if (level === 2) {
    h += X.sec('Lue säännöt.', () => X.row(saanto(1, H2) + saanto(2, H2), 10));
    const n = (x) => x.split('-').length, it = X.unpat(rng, A.filter((x) => n(x) === 2).slice(0, 3).concat(E.slice(0, 2), A.filter((x) => n(x) === 3).slice(0, 1), C.slice(0, 4)), (x) => n(x) === 3);
    h += X.sec('Piirrä viivat tavurajoihin.', () => jaettava(it, { cols: 4, h: 50, fs: 21 }).replace(/letter-spacing:4px/g, 'letter-spacing:3px'));
    h += X.sec('Laske tavut. Kirjoita sanat oikeaan ryhmään.', () => kolonner([['2 tavua', it.filter((x) => n(x) === 2).map((x) => x.replace(/-/g, ''))], ['3 tavua', it.filter((x) => n(x) === 3).map((x) => x.replace(/-/g, ''))]], 5, { h: 50 }));
  } else {
    const Y = step(B.S3.filter((x) => x[0] !== 'sadetakki'), v, 4, 3, 'y');
    h += X.sec('Lue säännöt.', () => X.row(saanto(2, H2) + saanto(3, H2), 10));
    h += X.sec('Piirrä viivat tavurajoihin.', () => jaettava(X.unpat(rng, C.slice(0, 3).concat(Y, E.slice(0, 2)), (x) => C.includes(x)), { cols: 3, h: 50, fs: 21 }));
    const seen = Y.map((x) => x[1]).concat(C, E), q = step(B.SV.filter((x) => !seen.includes(x[1])), v, 2, 1, 'q'), ok = A.concat(B.S2).filter((x) => !seen.includes(x) && !q.some((y) => y[1] === x)).slice(0, 3), it = X.unpat(rng, q.map((x) => [x[0], x[1]]).concat(ok.map((x) => [x, null])), (x) => x[1]);
    h += X.sec('Kaksi sanaa on jaettu väärin. Ympyröi ne ja kirjoita oikein.', () => X.multi(it.map((x) => ({ text: x[0], right: !!x[1] })), { h: 38, fs: 18, pad: 9, calc: 'vaarin' }) + X.row(it.filter((x) => x[1]).map((x) => X.open(x[1], X.lines(1, { w: H2, h: 52, write: x[1] }), 'korjaa:' + x[0])).join(''), 10), { gap: 6 });
    h += X.sec('Kirjoita tavuina oma nimesi ja kotikuntasi nimi.', () => X.row([0, 1].map(() => X.lines(1, { w: H2, h: 54 })).join(''), 10));
  }
  X.note('Tavuraja on aina konsonantin ja sitä seuraavan vokaalin edellä. Pitkä vokaali ja diftongi (ai, ei, oi, ui, yi, äi, öi, au, eu, iu, ou, ey, iy, äy, öy, ie, uo, yö) pysyvät samassa tavussa. Muut vokaaliparit jaetaan: ai-no-a. Yhdyssana jaetaan osien välistä: lin-ja-au-to. Säännöt: Kielitoimiston ohjepankki, Tavutus.');
  return h;
}

/* ================================================================ G2-004 word monsters */
const osat = (w) => w.split('|'), koko = (w) => w.replace(/\|/g, '');
function sanahirvio({ level, v }, rng) {
  const A = step(B.H2, v, 6, 3, 'a'), C = step(B.H3, v, 10, 3, 'c'), F = step(B.H4, v, 2, 1, 'f'), L = step(B.LOPPU, v, 3, 2, 'l'), K = step(B.ALKU, v, 3, 2, 'k'); let h = '';
  if (level === 1) {
    h += X.sec('Piirrä viiva sanan osien väliin. Lue sana.', () => { X.names(A.map(koko)); return jaettava(A.map((w) => [koko(w), w]), { cols: 2, kuva: true, h: 62, fs: 23 }); });
    h += X.sec('Viimeinen osa kertoo, mikä se on. Ympyröi se.', () => { const POIS = ['pesu|karhu', 'sateen|varjo', 'pipar|kakku'], q = A.filter((w) => !POIS.includes(w)).slice(0, 4), pos = X.positions(rng, 4, 2); return X.grid(q.map((w, i) => X.card(X.row(X.num(i) + X.t(koko(w), 17) + '<span style="flex:1"></span>' + X.pick(pos[i] ? osat(w) : [osat(w)[1], osat(w)[0]], pos[i], { fs: 17, h: 34, minW: 50, pad: 8, gap: 6, calc: 'mika:' + w }), 6), H2, 50, 'padding:0 10px;')), 2, 7); });
    h += X.sec('Yhdistä osat ja kirjoita uusi sana.', () => X.row(A.slice(4, 6).map((w) => X.col(X.row(osat(w).map((s) => X.t(s, 21, { style: `color:${T.teal}` })).join(X.t('+', 20, { read: false })), 8) + X.open(koko(w), X.lines(1, { w: H2, h: 54, write: koko(w) }), 'yhdista:' + w), 3)).join(''), 10));
  } else if (level === 2) {
    h += X.sec('Piirrä viivat osien väliin. Väritä viimeinen osa.', () => X.grid(C.slice(0, 6).map(([w]) => X.card(X.open(`${osat(w).join(' | ')}; väritä: ${osat(w)[2]}`, X.t(koko(w), 21, { style: 'letter-spacing:2px;color:#8A857C' }), 'osat:' + w), H2, 50, 'justify-content:center;')), 2, 7));
    h += X.sec('Mikä sana sopii selitykseen? Kirjoita numero.', () => parit(rng, C.slice(0, 4).map(([w, s]) => [koko(w), s]), { lw: 268, fs: 17, fs2: 16, h: 44, calc: 'selitys' }));
    h += X.sec(`Piirrä, mitä sana tarkoittaa: ${koko(C[4][0])}.`, () => X.draw('', 130));
    X.note(`Tehtävän 3 sana on ${C[4][0].replace(/\|/g, ' + ')}: ${C[4][1]}.`);
  } else {
    const it = X.unpat(rng, C.slice(6, 8).map((x) => x[0]).concat(F), (x) => F.includes(x));
    h += X.sec('Kuinka monta sanaa on hirviön sisällä? Ympyröi luku.', () => { return it.map((w, i) => rowCard(i, `<div style="margin-right:auto">${X.t(koko(w), 20)}</div>` + X.pick(['2', '3', '4', '5'], osat(w).length - 2, { fs: 18, h: 34, minW: 36, pad: 6, gap: 7, calc: 'osia:' + w, keyText: `${osat(w).length} (${osat(w).join(' | ')})` }), 46)).join(''); }, { gap: 6 });
    h += X.sec('Mikä selitys sopii sanaan? Kirjoita numero.', () => parit(rng, [C[8], C[9], C[5]].map(([w, s]) => [koko(w), s]), { lw: 268, fs: 17, fs2: 16, h: 42, calc: 'selitys' }));
    h += X.sec('Rakenna oma sanahirviö osista. Kirjoita ja piirrä se.', () => X.cream(X.row(K.concat(L).map((s) => X.t(s, 18)).join(''), 0, 'width:100%;justify-content:space-around'), W, 40, 'padding:0 8px;') + X.row(X.lines(2, { w: H2 + 60, h: 52 }) + felt('', H2 - 70, 104), 10), { gap: 6 });
    h += X.sec('Selitä virkkeellä, mikä hirviösi on.', () => X.lines(1, { h: 54 }));
  }
  X.note('Lue pitkä sana osa kerrallaan. Viimeinen osa kertoo tavallisesti, mikä se on: sadevesikaivo on kaivo. Poikkeuksiakin on: pesukarhu ei ole karhu eikä sateenvarjo varjo. Oma sanahirviö saa olla hassu, kunhan sen osat ovat oikeita sanoja.');
  return h;
}

/* ================================================================ G2-005 nk or ng */
const NKNG = (r) => (/ng/.test(r) ? 'ng' : 'nk'), nkaukko = (w) => w.replace(/n[kg]/, '_');
function nkng({ level, v }, rng) {
  const A = B.NK.slice(), P = step(A, v, 4, 1, 'p'), N = step(B.NG, v, 4, 1, 'n'), K = step(B.NKS, v, 4, 1, 'k'); let h = '';
  const saan = X.row([['kenkä', 'nk', 'Lyhyt äänne ennen k:ta: nk'], ['kengät', 'ng', 'Pitkä äänne vokaalien välissä: ng']].map(([w, p, s]) => X.cream(X.row(X.t(w, 24, { html: w.replace(p, `<span style="${RM}">${p}</span>`) }) + X.small(s, 210), 12), H2, 54, 'justify-content:center;')).join(''), 10);
  if (level === 1) {
    h += X.sec('Lue sanat ääneen ja vertaa.', () => saan);
    const MONTA = X.nth([['sängyt', 'sänky', 2], ['kaupungit', 'kaupunki', 2], ['auringot', 'aurinko', 2]], v), pics = step(B.NKKUVA.filter((w) => w !== 'kenkä' && w !== MONTA[1]), v, 3, 1, 'g').map((w) => [w, w, 1]).concat([MONTA]).concat(step(B.NG.filter((x) => !/kengät|sängy|aurin|kaupun/.test(x[0])), v, 4, 2, 'q').map((x) => [x[0], null, x[1]]));
    const it = X.unpat(rng, pics, (x) => NKNG(x[0]) === 'ng'), pos = it.map((x) => (NKNG(x[0]) === 'nk' ? 0 : 1)); X.names(it.filter((x) => x[1]).map((x) => x[0]));
    h += X.sec('Kumpi puuttuu? Ympyröi nk tai ng.', () => X.grid(it.map((x, i) => X.card(X.row(X.num(i) + (x[1] ? X.row(Array.from({ length: x[2] }, () => pc(x[1], x[2] > 1 ? 40 : 46)).join(''), 2) : '') + X.t(nkaukko(x[0]).replace('_', '__'), 21, { read: false }) + '<span style="flex:1"></span>' + X.pick(['nk', 'ng'], pos[i], { fs: 18, h: 34, minW: 42, pad: 6, gap: 6, calc: 'nkng:' + x[0], keyText: x[0] }), 7), H2, 58, 'padding:0 10px;')), 2, 7));
    h += X.sec('Kirjoita sanat: yksi ja monta.', () => X.row(['kenkä', 'kengät'].map((w) => X.row(X.t(w, 23, { style: `color:${T.teal};width:78px` }) + X.lines(1, { w: H2 - 90, h: 54 }), 10)).join(''), 10));
  } else if (level === 2) {
    h += X.sec('Lue sanat ääneen ja vertaa.', () => saan);
    h += X.sec('Yksi ja monta. Kirjoita puuttuvat kirjaimet.', () => X.col(P.filter((x) => !/kenkä|tanko/.test(x[0])).concat(A.filter((x) => !P.includes(x) && !/kenkä|tanko/.test(x[0]))).slice(0, 4).map(([a, b], i) => X.card(X.row(X.num(i) + X.small('yksi') + aukko(nkaukko(a), 'nk') + '<span style="flex:1"></span>' + D.arrow + '<span style="flex:1"></span>' + X.small('monta') + aukko(nkaukko(b), 'ng') + '<span style="width:20px"></span>', 12), W, 58, 'padding:0 14px;')).join(''), 6));
    const it = X.unpat(rng, N.slice(0, 3).concat(K.slice(0, 3)), (x) => B.NG.includes(x)); const ps = X.positions(rng, 6, 2);
    h += X.sec('Kumpi on oikein kirjoitettu? Ympyröi se.', () => X.grid(it.map(([w], i) => { const bad = NKNG(w) === 'ng' ? w.replace('ng', 'nk') : w.replace(/nkk?/, 'ng'), q = X.place(rng, w, [bad], ps[i]); return X.card(X.row(X.num(i) + X.pick(q.opts, q.right, { fs: 18, h: 34, pad: 9, gap: 10, calc: 'oikein:' + w, read: false }), 10), H2, 48, 'padding:0 14px;'); }), 2, 7));
  } else {
    const S = P.flatMap(([a, b, s, t], i) => ((i + v) % 2 ? [[s, a]] : [[t, b]])).concat(N.slice(0, 3).map((x) => [x[1], x[0]])).concat(K.slice(0, 1).map((x) => [x[1], x[0]]));
    h += X.sec('Kirjoita virkkeeseen nk tai ng.', () => X.unpat(rng, S, (x) => NKNG(x[1]) === 'ng').map(([s, w], i) => { const [a, b] = s.split('_'), [p, q] = nkaukko(w).split('_'); return rowCard(i, X.row((a.trim() ? X.t(a.trim(), 18) : '') + X.row(X.t(p, 18, { read: false }) + X.ans(NKNG(w), { w: 46, h: 33, calc: 'nkng:' + w, keyText: w }) + X.t(q + (/^[.,!?]/.test(b) ? b[0] : ''), 18, { read: false }), 2) + (b.replace(/^[.,!?]/, '').trim() ? X.t(b.replace(/^[.,!?]/, '').trim(), 18) : ''), 8), 42); }).join(''), { gap: 5 });
    h += X.sec('Yksi ja monta: kirjoita monta.', () => { const q = [X.nth(B.MONIKKO, v), X.nth(B.MONIKKO, v + 2)]; return X.row(q.map(([a, b]) => X.row(X.t(a, 20, { style: 'width:92px' }) + X.open(b, X.lines(1, { w: H2 - 104, h: 52, write: b }), 'monta:' + a), 10)).join(''), 10); });
    h += X.sec('Näissä sanoissa käy toisin päin: ng muuttuu nk:ksi. Kirjoita monta.', () => X.row([X.nth(B.MONIKKO2, v), X.nth(B.MONIKKO2, v + 1)].map(([a, b]) => X.row(X.t(a, 20, { style: 'width:92px' }) + X.open(b, X.lines(1, { w: H2 - 104, h: 52, write: b }), 'monta:' + a), 10)).join(''), 10));
    X.note('Sanoissa kuningas, rengas ja kangas vaihtelu kulkee toiseen suuntaan: kuningas – kuninkaat, rengas – renkaat, kangas – kankaat. Antakaa ensin yhteinen malli ääneen.');
  }
  X.note('Äng-äänteelle ei ole omaa kirjainta. Lyhyt äng-äänne on k:n edellä, ja se kirjoitetaan n: kenkä. Pitkä äng-äänne on vokaalien välissä, ja se kirjoitetaan ng: kengät.');
  return h;
}

/* ================================================================ G2-006 vowel harmony */
const pari2 = (e) => (/a$/.test(e) ? [e, e.replace(/a$/, 'ä')] : [e.replace(/ä$/, 'a'), e]);
function sointu({ level, v }, rng) {
  let h = ''; const taka = (e) => /a$/.test(e);
  const apu = X.row([['Jos sanassa on a, o tai u:', '-ssa, -lla', 'talo – talossa'], ['Jos sanassa ei ole niitä:', '-ssä, -llä', 'metsä – metsässä']].map(([a, b, c]) => X.cream(X.col(X.small(a) + X.row(X.t(b, 20, { style: `color:${T.teal}` }) + X.t(c, 17), 12), 2), H2, 60, 'justify-content:center;')).join(''), 10);
  if (level === 1) {
    h += X.sec('Lue, miten pääte valitaan.', () => apu);
    const it = X.unpat(rng, step(B.SOINTU.filter((x) => taka(x[2]) && x[0] !== 'talo'), v, 4, 2, 'a').concat(step(B.SOINTU.filter((x) => !taka(x[2]) && x[0] !== 'metsä'), v, 4, 2, 'b')), (x) => taka(x[2])), pos = X.positions(rng, 8, 2); X.names(it.map((x) => x[0]));
    h += X.sec('Kumpi on oikein? Ympyröi se.', () => X.grid(it.map(([w, st, e], i) => { const [a, b] = pari2(e), q = X.place(rng, st + e, [st + (e === a ? b : a)], pos[i]); return X.card(X.row(pc(w, 46) + X.pick(q.opts, q.right, { fs: 17, h: 34, minW: 60, pad: 8, gap: 6, calc: 'paate:' + w }), 8), H2, 62, 'padding:0 10px;'); }), 2, 7));
    h += X.sec('Missä olet nyt? Kirjoita kaksi sanaa.', () => X.row([0, 1].map(() => X.lines(1, { w: H2, h: 54 })).join(''), 10));
    X.note('Esimerkkejä tehtävään 3: koulussa, luokassa, tuolilla, Suomessa.');
  } else if (level === 2) {
    const osio = (list) => X.unpat(rng, list, (x) => taka(x[1])).map(([s, e], i) => paateRivi(s, e, i)).join('');
    h += X.sec('Kirjoita pääte: -ssa vai -ssä?', () => osio(step(B.SOINTUS.filter((x) => taka(x[1])), v, 2, 1, 'a').concat(step(B.SOINTUS.filter((x) => !taka(x[1])), v, 3, 1, 'b'))), { gap: 5 });
    h += X.sec('Kirjoita pääte: -lla vai -llä?', () => osio(step(B.SOINTUL.filter((x) => taka(x[1])), v, 3, 1, 'a').concat(step(B.SOINTUL.filter((x) => !taka(x[1])), v, 2, 1, 'b'))), { gap: 5 });
    h += X.sec('Kirjoita virke, jossa on sana kotona tai pihalla.', () => X.lines(1, { h: 54 }));
  } else {
    h += X.sec('Valitse oikea pääte ja kirjoita se.', () => X.unpat(rng, step(B.SOINTU3.filter((x) => taka(x[1])), v, 3, 2, 'a').concat(step(B.SOINTU3.filter((x) => !taka(x[1])), v, 3, 2, 'b')), (x) => taka(x[1])).map(([s, e], i) => paateRivi(s, e, i, true)).join(''), { gap: 5 });
    h += X.sec('Yhdyssanassa viimeinen osa määrää päätteen.', () => step(B.SOINTUY.filter((x) => taka(x[1])), v, 1, 1, 'a').concat(step(B.SOINTUY.filter((x) => !taka(x[1])), v, 1, 1, 'b')).map(([s, e], i) => paateRivi(s, e, i, true)).join(''), { gap: 5 });
    h += X.sec('Korjaa päätteet.', () => rett(step(B.SOINTUV, v, 4, 2, 'v'), { bw: 104 }));
  }
  X.note('Vokaalisointu: jos sanassa on a, o tai u, pääte saa a:n (talossa, autolla). Jos sanassa on vain vokaaleja ä, ö, y, e ja i, pääte saa ä:n (kylässä, tiellä). E ja i sopivat molempiin. Yhdyssanassa ratkaisee viimeinen osa: hiekkakentällä.');
  return h;
}
const paateRivi = (s, e, i, vaihto) => { const [a, b] = s.split('_'), cut = a.lastIndexOf(' ') + 1; return rowCard(i, X.row(X.t((a.slice(0, cut) + a.slice(cut)).trim(), 18) + X.ans(e, { w: 62, h: 34, calc: 'paate:' + s, keyText: a.slice(cut) + e }) + (b.trim() ? X.t(b.trim(), 18) : ''), 4, 'margin-right:auto') + (vaihto ? X.small(pari2(e).join(' / ')) : ''), 44); };

/* ================================================================ G3-445 a word divided at the end of a line */
const LETT = (s) => s.replace(/-/g, '');
/** boxes for the first row: the child writes as many syllables as fit and the tavuviiva */
/** a compound is divided at its seam */
const SAUMA = /^(sa-teen|sa-de|len-to|met-sä|tau-lu|jal-ka|kou-lu|po-ro|ke-sä|kaup-pa)-/;
function rivitys(syl, k0, i) {
  const P = syl.split('-'), k = SAUMA.test(syl) ? 2 : k0, a = P.slice(0, k).join(''), b = P.slice(k).join(''), n = a.length + 1;
  return X.card(X.row(X.num(i) + X.t(LETT(syl), 20, { style: 'width:132px' }) + X.open(`${a}- / ${b}`, X.row(ruudut(n, 27, 34) + X.lines(1, { w: 610 - 200 - n * 31, h: 46 }), 12), 'rivi:' + syl + k), 8), W, 52, 'padding:0 12px;');
}
function rivi({ level, v }, rng) {
  let h = ''; const malli = (a, b, s) => X.cream(X.row(X.col([a, b].map((x) => X.t(x, 19, { read: false })).join(''), 0, 'width:84px') + X.small(s, H2 - 130), 12), H2, 66, 'padding:0 14px;');
  const V = step(B.RIVIV, v, level === 1 ? 6 : 3, 2, 'q');
  if (level === 1) {
    h += X.sec('Sana ei mahdu riville. Tavuviiva jää rivin loppuun.', () => X.row(malli('hevo-', 'nen', 'Jaa sana tavurajasta.') + malli('ome-', 'na', 'Yksi vokaali ei jää yksin riville.'), 10));
    h += X.sec('Mikä on jaettu oikein? Ympyröi se.', () => { const pos = X.positions(rng, 6, 3), q = V.filter((x) => !/^(ome|hevo)/.test(x[0])).concat(B.RIVIV.filter((x) => !V.includes(x) && !/^(ome|hevo)/.test(x[0]))).slice(0, 6); return q.map((x, i) => rowCard(i, X.t(LETT(x[0]).replace('/', ''), 20, { style: 'width:120px;margin-right:auto' }) + wpick(rng, x[0].replace('/', ' / '), x.slice(1).map((s) => s.replace('/', ' / ')), pos[i], { fs: 17, h: 34, pad: 9, gap: 8, read: false, calc: 'jako:' + x[0] }), 48)).join(''); }, { gap: 6 });
    h += X.sec('Kirjoita sanan loppu seuraavalle riville.', () => X.row(step(['kis-sa', 'koi-ra', 'kel-lo', 'ket-tu', 'kir-ja', 'kar-hu', 'hir-vi', 'nor-su', 'hat-tu', 'leh-mä'], v, 2, 2, 'l').map((s) => [s.split('-')[0] + '-', s.split('-')[1], s.replace('-', '')]).map(([a, b, w]) => X.cream(X.row(X.col(X.t(a, 22, { read: false }) + X.open(b, X.lines(1, { w: 110, h: 46, write: b }), 'loppu:' + a), 2) + pc(w, 56), 24), H2, 90, 'justify-content:center;')).join(''), 10));
  } else if (level === 2) {
    h += X.sec('Lue mallit.', () => X.row(malli('hevo-', 'nen', 'Jaa sana tavurajasta.') + malli('ome-', 'na', 'Yksi vokaali ei jää yksin riville.'), 10));
    const R = step(B.RIVI, v, 5, 3, 'r');
    h += X.sec('Kirjoita ruutuihin alku ja tavuviiva. Yksi kirjain yhteen ruutuun.', () => R.map((s, i) => { const n = s.split('-').length; return rivitys(s, n === 2 ? 1 : 1 + ((i + v) % (n - 1)) || 1, i); }).join(''), { gap: 6 });
    h += X.sec('Onko sana jaettu oikein? Kirjoita O (oikein) tai V (väärin).', () => { const it = X.unpat(rng, V.map((x, i) => (i === (v % 3) ? [x[0], 1] : [x[1 + (i % 2)], 0])), (x) => x[1]); return X.row(it.map((x, i) => X.card(X.col(X.row(X.num(i) + X.t(x[0].replace('/', ' / '), 18, { read: false }), 8) + X.ans(x[1] ? 'O' : 'V', { w: 52, h: 36, calc: 'jaettu:' + x[0] }), 5), third, 84, 'justify-content:center;')).join(''), 8); });
  } else {
    const F = X.nth(B.RIVIT, v), R = step(B.RIVI, v, 3, 2, 'r');
    h += X.sec('Lue teksti. Kaksi sanaa on jaettu väärin. Ympyröi ne.', () => X.open(F.v.map((x) => x[0]).join(', '), X.cream(X.col(X.t(F.t, 21, { style: `color:${T.teal}`, attrs: 'data-no-title="1"' }) + F.l.map((s) => X.t(s, 19, { read: false, style: 'line-height:28px' })).join(''), 0, 'width:240px;margin:0 auto'), W, F.l.length * 28 + 48, 'justify-content:center;', ' data-no-text="1"'), 'vaarat'));
    h += X.sec('Kirjoita nämä kaksi sanaa oikein tavuina.', () => X.row(F.v.map((x) => X.open(x[1], X.lines(1, { w: H2, h: 52, write: x[1] }), 'tavuina:' + x[0])).join(''), 10));
    h += X.sec('Kirjoita ruutuihin niin monta tavua kuin mahtuu.', () => R.map((s, i) => { const n = s.split('-').length; return rivitys(s, n === 2 ? 1 : Math.max(1, n - 1 - ((i + v) % 2)), i); }).join(''), { gap: 6 });
  }
  X.note('Sana jaetaan rivin lopussa tavurajasta, ja tavuviiva jää ylemmälle riville. Yhtä vokaalia ei jätetä yksin rivin alkuun eikä loppuun (ome-na, ei o-mena). Yhdyssana on selvintä jakaa osien välistä: koulu-kirja. Ohje: Kielitoimiston ohjepankki, Tavutus.');
  return h;
}

const PAGES = {
  'G2-703': { fn: lyhytpitka, mode: 'vokaalit', short: 'lyhyt ja pitkä vokaali', aim: ['', 'Oppilas kuulee kuvan nimestä, onko siinä pitkä vokaali.', 'Oppilas kuulee, missä tavussa pitkä vokaali on.', 'Oppilas kuulee vokaalin pituuden ja kirjoittaa yhden tai kaksi kirjainta.'], hint: 'Näyttäkää pitkä vokaali vetämällä kädet erilleen ja lyhyt napauttamalla pöytää.' },
  'G2-704': { fn: mnrs, mode: 'mnrs', short: 'yksi vai kaksi m, n, r tai s', aim: 'Oppilas kuulee tavuista, onko m, n, r tai s lyhyt vai pitkä, ja kirjoittaa yhden tai kaksi kirjainta.', hint: 'Taputtakaa sana tavuina. Pysähtykää tavurajalle: lam – mas.' },
  'G2-706': { fn: sanaparit, mode: 'sanaparit', short: 'kesto muuttaa merkityksen', aim: 'Oppilas huomaa, että äänteen pituus muuttaa sanan merkityksen, ja valitsee virkkeeseen sopivan sanan.', hint: 'Yksi oppilas näyttää sanan eleellä, muut sanovat, kumpi parin sana se oli.' },
  'G2-709': { fn: sanelu, mode: 'sanelu', short: 'sanelu', aim: 'Oppilas kuuntelee sanan ja virkkeen, kirjoittaa ne ja tarkistaa äänteiden pituudet.', hint: 'Kirjoituksen jälkeen oppilaat lukevat sanansa toisilleen. Silloin puuttuva kirjain usein kuuluu.' },
  'G2-003': { fn: saannotSivu, mode: 'tavusaannot', short: 'tavutuksen säännöt', aim: ['', 'Oppilas jakaa sanoja tavuiksi säännöllä: tavu alkaa konsonantista, jonka jäljessä on vokaali.', 'Oppilas jakaa tavuiksi myös sanoja, joissa kaksi vokaalia kuuluu eri tavuihin.', 'Oppilas käyttää kolmea tavutuksen sääntöä ja löytää väärin jaetut sanat.'], hint: 'Sanokaa sana ensin robottina tavu kerrallaan. Piirtäkää viivat vasta sitten.' },
  'G2-004': { fn: sanahirvio, mode: 'sanahirvio', short: 'pitkät sanat', aim: 'Oppilas etsii pitkästä sanasta sen osat, lukee ne ja ymmärtää, mitä koko sana tarkoittaa.', hint: 'Peitä sanan loppu paperilla ja paljasta yksi osa kerrallaan.' },
  'G2-005': { fn: nkng, mode: 'nkng', short: 'nk vai ng', aim: 'Oppilas kuulee äng-äänteen pituuden ja kirjoittaa nk tai ng, myös kun sana taipuu.', hint: 'Sanokaa pari ääneen: kenkä – kengät. Kädet vedetään erilleen, kun äänne on pitkä.' },
  'G2-006': { fn: sointu, mode: 'vokaalisointu', short: 'päätteen a vai ä', aim: 'Oppilas etsii sanan vokaalit ja valitsee niiden mukaan päätteen, jossa on a tai ä.', hint: 'Ympyröikää sanasta ensin a, o ja u. Jos yhtään ei löydy, pääte saa ä:n.' },
  'G3-445': { fn: rivi, mode: 'tavuviiva', short: 'tavuviiva rivin lopussa', aim: 'Oppilas jakaa sanan tavurajasta, kun se ei mahdu riville, ja kirjoittaa tavuviivan rivin loppuun.', hint: 'Sanan saa myös kirjoittaa kokonaan seuraavalle riville. Jakaa pitää vain silloin, kun rivi loppuu kesken.' },
};
for (const k in PAGES) { const a = PAGES[k].aim; if (Array.isArray(a)) PAGES[k].aim = (l) => a[l]; }
module.exports = { PAGES, build: D.builder(PAGES) };
