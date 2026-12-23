/**
 * _nl-lit-2-pages-a.js: Dutch groep 4 pages of Batch nl-lit-2 (Daily Teaching System, 2026-12-22): talking and listening, sentences,
 * articles, handwriting, and the spelling pages that have a sibling in another language (copying, making a word longer, words to
 * learn, how do you think, el er en). Material: data/literacy/nl-lit-2-praten.js, -teksten.js, -spel.js.
 */
'use strict';
const K = require('../nl-lit-2-kit.js');
const Q = require('../../../data/literacy/nl-lit-2-praten.js');
const B = require('../../../data/literacy/nl-lit-2-teksten.js');
const S = require('../../../data/literacy/nl-lit-2-spel.js');
const { X, P, W, T, esc, H2, pc, it, ask, named, say, LN, line1, arrow, regel, gap, cards, spread, writeWords, gapWords, gapPick, sortWords, numDot, kies, vraag, vink, woorden, schrift, rowCard, wpick, again, goed, mix } = K;
const { cwLineBox } = require('../../../templates/components-b6/cursive-writing.js');
const nolab = (s) => s.replace(/ data-nl-write=""/g, '');
const twoLines = (h = 50) => nolab(X.row(line1(H2, '', h) + line1(H2, '', h), 10));
/** numbered cards with a text, side by side */
const kaarten = (l, w, h, o = {}) => X.row(l.map((s, i) => X.cream(X.row(`<span class="nl-chip" data-dk-box style="width:32px;height:32px;padding:0;font-size:17px">${i + 1}</span>` + X.p(s, w - 72, o.fs || 16, { lh: 20 }), 8), w, h, 'padding:0 12px;')).join(''), 9);
/** the steps out of order; the child writes the number */
function volgorde(rng, steps, o = {}) {
  let l; const n = steps.length; if (o.k !== undefined) l = [[1, 2, 0], [2, 0, 1], [1, 0, 2], [2, 1, 0], [0, 2, 1]][o.k % 5].map((i) => [steps[i], i]); else for (let k = 0; k < 90; k++) { l = rng.shuffle(steps.map((s, i) => [s, i])); if (!l.some((x, i) => x[1] === i) && l[0][1] !== n - 1 - 0 * k) break; }
  return l.map(([s, i]) => X.card(X.row(X.ans(i + 1, { w: 42, h: 36, calc: 'stap:' + s, keyText: String(i + 1) }) + X.p(s, W - 90, o.fs || 18, { lh: 23 }), 14), W, o.h || 50, 'padding:0 12px;')).join('');
}

/* ================================================================ G2-655 */
function snap({ level, v }, rng) {
  let h = ''; const n = level === 1 ? 3 : 4, kaart = Q.VRAAGKAART.slice(0, n), cnt = level === 1 ? [2, 2, 1] : level === 2 ? [2, 2, 1, 1] : [1, 1, 1, 1];
  const l0 = cnt.flatMap((c, i) => X.deal(Q.SNAP.filter((r) => r[1] === i + 1), c, v, 'sn' + level + i, 2)); let l = l0; for (let k = 0; k < 50; k++) { l = rng.shuffle(l0.slice()); if (!l.some((r, i) => i && r[1] === l[i - 1][1]) && l.some((r, i) => r[1] !== i % n + 1)) break; }
  h += X.sec('Lees de vraagkaarten.', () => kaarten(kaart, Math.floor((W - 9 * (n - 1)) / n), n === 4 ? 70 : 62, { fs: n === 4 ? 15 : 16.5 }));
  h += X.sec('Welke vraag helpt hier? Schrijf het cijfer van de kaart.', () => l.map((r, i) => rowCard(i, spread(X.p(r[0], 520, 17.5, { lh: 23 }) + X.ans(r[1], { w: 46, h: 38, calc: 'snap:' + r[0], keyText: String(r[1]) })), 58)).join(''));
  if (level === 1) h += X.sec('Speel het na met je maatje. Stel de vraag vriendelijk. Kleur een rondje.', () => X.cream(again(4, 'Wij hebben geoefend:'), W, 54, 'justify-content:center;')) + X.sec('Welke vraag wil jij deze week gebruiken? Schrijf hem over.', () => LN(1, 54));
  else if (level === 2) h += X.sec('Kies een situatie. Schrijf op wat jij precies vraagt.', () => LN(2, 52));
  else h += X.sec('Wat vraag jij hier? Schrijf je vraag op. Denk aan het vraagteken.', () => X.deal(Q.ZELFVRAAG, 2, v, 'zv', 2).map((s, i) => X.col(X.row(X.num(i) + X.t(s, 17.5), 10) + LN(1, 52), 2)).join(''));
  X.note((level === 1 ? '' : 'Bij kaart 4 maakt het kind de zin zelf af: “Bedoel je de lijm?” ') + 'Iets niet snappen is geen fout. Prijs het kind dat een vraag stelt.'); return h;
}

/* ================================================================ G2-656 */
function luister({ level, v }, rng) {
  const L = X.nth(B.LUISTER, v + level - 1); let h = '';
  X.readAloud(`Lees twee keer rustig voor: ${L.t}`, L.s);
  const goedN = L.foto.filter((f) => f[1]).length;
  h += X.sec('Lees eerst de vragen. Dan weet je waar je op moet letten.', () => X.cream(X.col([L.v, L.v2].map((s) => X.t(s, 19)).join(''), 3), W, 66, 'padding:0 16px;'));
  h += X.sec(`Luister. ${L.v} Omcirkel ${['nul', 'één', 'twee', 'drie'][goedN]} plaatjes.`, () => { const c = X.unpat(rng, L.foto.slice(0, level === 1 ? 5 : 6), (f) => !!f[1]); X.names(c.map((f) => f[0])); return X.multi(c.map((f) => ({ html: pc(f[0], 74), text: f[0], right: !!f[1] })), { h: 92, minW: level === 1 ? 118 : 100, gap: 8, calc: 'luister:' + L.t }); });
  h += X.sec(level === 3 ? L.v2 + ' Omcirkel.' : `Luister nog een keer. ${L.v2} Omcirkel.`, () => { const q = X.place(rng, L.keus[0], L.keus.slice(1), X.positions(rng, 1, 3)[0]); return X.cream(X.pick(q.opts, q.right, { fs: 18, h: 38, pad: 14, gap: 16, calc: 'luister2:' + L.t }), W, 62, 'justify-content:center;'); });
  if (level === 1) h += X.sec('Teken wat jij het leukst vond in de tekst. Vertel erover.', () => X.draw('', 190), { grow: true });
  else {
    const n = level === 2 ? 2 : 3;
    h += X.sec(level === 2 ? 'Luister nog een keer en schrijf het antwoord kort op.' : 'Luister nog een keer. Schrijf bij elke vraag één of een paar woorden op.', () => L.weet.slice(0, n).map((r, i) => { X.pushKey(`4${'abc'[i]}`, r[1]); return rowCard(i, spread(X.t(r[0], 18) + X.lines(1, { w: 260, h: 48, write: r[1] })), 60); }).join(''));
    h += level === 2 ? X.sec('Teken wat jij het leukst vond in de tekst.', () => X.draw('', 90), { grow: true }) : X.sec('Bedenk zelf een vraag over de tekst. Laat je maatje antwoorden.', () => LN(2, 52));
  }
  X.note('Lees eerst samen de vragen. Lees de tekst dan zonder te stoppen, en na een korte pauze nog een keer.' + (level > 1 ? ' Eén woord is genoeg als antwoord; op de spelling let u hier niet.' : '')); return h;
}

/* ================================================================ G2-657 */
const ROL = Object.keys(Q.ROL);
function rollen({ level, v }, rng) {
  let h = ''; const rs = level === 1 ? ['voorzitter', 'tijdbewaker', 'materiaalbaas'] : ROL, w = Math.floor((W - 9) / 2);
  const kaart = (r, wd) => X.cream(X.col(X.t(r, 19, { style: `color:${T.teal}` }) + X.p(Q.ROL[r][0], wd - 30, 16.5, { lh: 21 }), 2), wd, 78, 'padding:0 14px;', ` data-nl-rol="${r}"`);
  h += X.sec('Lees de rolkaarten.', () => (level === 1 ? X.row(rs.map((r) => kaart(r, Math.floor((W - 18) / 3))).join(''), 9).replace(/height:78px/g, 'height:92px') : X.grid(rs.map((r) => kaart(r, w)), 2, 8)));
  const zeg = (n) => { const l0 = rs.flatMap((r) => X.deal(Q.ROLZEG.filter((x) => x[1] === r), Math.ceil(n / rs.length), v, 'rz' + level + r, 2)).slice(0, 9); let l = l0; for (let k = 0; k < 40; k++) { l = rng.shuffle(l0.slice()).slice(0, n); if (!l.some((x, i) => i && x[1] === l[i - 1][1])) break; } const pos = X.positions(rng, n, level === 1 ? 2 : 3); return X.sec('Wie zegt dit? Omcirkel de rol.', () => l.map((x, i) => { const ws = X.deal(rs.filter((r) => r !== x[1]), level === 1 ? 1 : 2, v + i, 'rw', 1); return rowCard(i, spread(X.p('“' + x[0] + '”', level === 1 ? 360 : 268, 16.5, { lh: 21 }) + wpick(rng, x[1], ws, pos[i], { fs: 15.5, h: 34, minW: 60, pad: 8, gap: 5, calc: 'rolzeg:' + x[0] })), 56); }).join('')); };
  if (level === 1) { h += zeg(5); h += X.sec('Oefen je rol. Speel met je groepje een gesprek na.', () => X.cream(X.col(X.t('Jullie vraag: ' + X.nth(Q.PRAATVRAAG, v), 17) + again(3, 'Wij hebben alle drie de rollen gedaan:'), 6), W, 84, 'padding:0 16px;')); } else if (level === 2) { h += zeg(5); h += X.sec('Praat met je groepje over de vraag. Iedereen heeft een rol.', () => X.cream(X.t(X.nth(Q.PRAATVRAAG, v + 1), 18), W, 44, 'padding:0 16px;') + K.veld('Mijn rol:', W, { lw: 80 })); } else {
    const l = X.deal(Q.ROLWIE, 4, v, 'rwie', 3), pos = X.positions(rng, 4, 3);
    h += X.sec('Welke rol helpt hier? Omcirkel.', () => l.map((x, i) => rowCard(i, spread(X.p(x[0], 268, 16.5, { lh: 21 }) + wpick(rng, x[1], X.deal(ROL.filter((r) => r !== x[1]), 2, v + i, 'rx', 1), pos[i], { fs: 15.5, h: 34, minW: 60, pad: 8, gap: 5, calc: 'rolwie:' + x[0] })), 58)).join(''));
    h += X.sec('Praat met je groepje over de vraag. Vul daarna in.', () => X.cream(X.t(X.nth(Q.PRAATVRAAG, v + 2), 18), W, 42, 'padding:0 16px;') + K.veld('Mijn rol:', W, { lw: 114 }) + K.veld('Dit ging goed:', W, { lw: 114 }) + K.veld('Volgende keer:', W, { lw: 114 }));
  }
  X.note('Wissel de rollen elke keer, zodat elk kind alles een keer doet. Laat de rolkaarten tijdens het praten op tafel liggen.' + (level === 1 ? ' Is het groepje met vier kinderen? Dan is het vierde kind verslaggever: dat vertelt straks aan de klas wat jullie bedacht hebben.' : '')); return h;
}

/* ================================================================ G2-659 */
function vriendelijk({ level, v }, rng) {
  let h = ''; const n = level === 1 ? 6 : level === 2 ? 4 : 3, l = X.deal(Q.VRAAGNET, n, v, 'vn' + level, 3), pos = X.positions(rng, n, 2); X.names(l.map((r) => r[0]));
  h += X.sec('Lees de twee zinnen hardop. Omcirkel de vriendelijke zin.', () => l.map((r, i) => X.card(X.row(X.num(i) + pc(r[0], 48) + X.pick(...(() => { const q = X.place(rng, r[1], [r[2]], pos[i]); return [q.opts, q.right]; })(), { fs: 16.5, h: 36, minW: 60, pad: 11, gap: 9, calc: 'netjes:' + r[1] }), 12), W, level === 1 ? 72 : 62, 'padding:0 12px;')).join(''));
  if (level === 1) h += X.sec('Oefen met je maatje. Vraag iets vriendelijk en geef vriendelijk antwoord.', () => X.cream(again(4, 'Gevraagd en geantwoord:'), W, 54, 'justify-content:center;')) + X.sec('Schrijf de vriendelijke zin over die jij het mooist vindt.', () => LN(1, 54));
  else {
    const a = X.deal(Q.ALST.filter((r) => r[1] === 'alsjeblieft'), level === 2 ? 2 : 1, v, 'al', 1).concat(X.deal(Q.ALST.filter((r) => r[1] === 'alstublieft'), level === 2 ? 2 : 1, v, 'as', 1)), q = mix(rng, a), p2 = X.positions(rng, q.length, 2);
    h += X.sec('Zeg je alsjeblieft of alstublieft? Omcirkel. Kijk naar je en u in de zin.', () => q.map((r, i) => rowCard(i, spread(X.t(r[0], 17) + wpick(rng, r[1], [r[1] === 'alsjeblieft' ? 'alstublieft' : 'alsjeblieft'], p2[i], { fs: 16, h: 34, minW: 60, pad: 9, gap: 7, calc: 'alst:' + r[0] })), 50)).join(''));
    if (level === 2) h += X.sec('Oefen met je maatje: vraag iets en geef antwoord.', () => X.cream(again(4, 'Geoefend:'), W, 50, 'justify-content:center;'));
    else { const z = X.deal(Q.BEVEL, 3, v, 'bv', 2); h += X.sec('Maak er een vriendelijke vraag van.', () => z.map((r, i) => { X.pushKey(`3${'abc'[i]}`, `bijvoorbeeld: ${r[1]}`); return X.col(X.row(X.num(i) + X.t(r[0], 18), 10) + LN(1, 50), 1); }).join('')); }
  }
  X.note((level === 1 ? '' : 'Tegen iemand die je met u aanspreekt, zeg je alstublieft. Zeg je je of jij, dan is het alsjeblieft. ') + 'Laat de kinderen ook op de stem letten: een vriendelijke zin kan onvriendelijk klinken. “Mag ik …?” is ook zonder alsjeblieft vriendelijk.'); return h;
}

/* ================================================================ G2-927 */
function uitleg({ level, v }, rng) {
  let h = '', heet = false;
  if (level === 1) {
    [0, 1, 2].map((i) => Q.STAP3[((v - 1) * 3 + i) % Q.STAP3.length]).forEach(([t, st], i) => { heet = heet || /ijzer|pan|mes|volwassene/.test(st.join(' ')); h += X.sec(`${t}: wat doe je eerst? Schrijf 1, 2 en 3.`, () => volgorde(rng, st, { h: 48, k: v - 1 + i * 2 })); });
    h += X.sec('Kies er één. Leg het uit aan je maatje: eerst, dan, tot slot.', () => X.cream(X.row(['eerst', 'dan', 'tot slot'].map((s) => X.t(s, 19)).join(''), 60), W, 44, 'justify-content:center;'));
  } else {
    const [t, , st] = X.nth(Q.STAP5, v + level); heet = /ijzer|pan|mes/.test(st.join(' '));
    h += X.sec(`${t}: schrijf 1, 2, 3, 4 en 5.`, () => volgorde(rng, st, { fs: 17.5, h: 52 }));
    const wd = X.sec(level === 2 ? 'Leg het uit aan je maatje. Zeg bij elke stap een van deze woorden.' : 'Schrijf de uitleg op. Begin elke zin met een van deze woorden.', () => woorden(['eerst', 'dan', 'daarna', 'dan', 'tot slot'], '', { gap: 44, fs: 19 }) + (level === 3 ? LN(5, 50) : ''));
    h += wd; if (level === 2) h += X.sec('Schrijf de eerste en de laatste stap op.', () => X.row(X.t('Eerst', 18, { style: 'width:70px' }) + LN(1, 50, W - 82), 10) + X.row(X.t('Tot slot', 18, { style: 'width:70px' }) + LN(1, 50, W - 82), 10)) + X.sec('Wat kun jij goed uitleggen? Teken het.', () => X.draw('', 60), { grow: true });
  }
  X.note((level === 1 ? '' : 'Twee stappen mogen allebei “dan” krijgen. ') + (heet ? 'Een heet ijzer, een hete pan of een scherp mes? Dat doet een volwassene. ' : '') + 'Laat het kind bij het uitleggen de stappen ook met de handen voordoen.'); return h;
}

/* ================================================================ G2-642 */
const STAP = ['Lees.', 'Onthoud.', 'Dek af.', 'Schrijf.', 'Kijk na.'];
/** one small slip in a copied word: a letter left out, doubled or swapped */
const slip = (s, k) => { const i = Math.max(1, Math.floor(s.length / 2) - (s[Math.floor(s.length / 2)] === ' ' ? 1 : 0)); const r = [s.slice(0, i) + s.slice(i + 1), s.slice(0, i) + s[i + 1] + s[i] + s.slice(i + 2), s.slice(0, i) + s[i] + s.slice(i)][k % 3]; return r === s ? s.slice(0, i) + s.slice(i + 1) : r; };
function overschrijven({ level, v }, rng) {
  let h = ''; h += X.cream(X.row(STAP.map((s, i) => X.row(numDot(i + 1) + X.t(s, 17), 2)).join(''), 26), W, 42, 'justify-content:center;');
  const kind = ['woord', 'groep', 'zin'][level - 1], n = [6, 5, 4][level - 1], set = S.over[kind][(v - 1) % 5], all = X.rot(set, Math.floor((v - 1) / 5)), l = rng.shuffle(all.slice(0, n)), k = all.slice(n);
  const box = `<span data-dk-box data-lc-open="1" style="display:block;width:28px;height:28px;border:2px solid ${T.ink};border-radius:6px;box-sizing:border-box;background:#FFFFFF;flex-shrink:0"></span>`;
  h += X.sec(['Schrijf elk woord over. Goed? Zet een vinkje.', 'Schrijf elk groepje woorden over. Goed? Zet een vinkje.', 'Schrijf elke zin over. Goed? Zet een vinkje.'][level - 1], () => l.map((s) => (level === 3 ? X.col(X.t(s, 20) + X.row(line1(W - 40, s, 54) + box, 12), 1) : X.row(X.t(s, 20, { style: `width:${level === 1 ? 130 : 230}px` }) + line1(W - (level === 1 ? 182 : 282), s, 52) + box, 12))).join(''), { gap: level === 3 ? 9 : 7 });
  h += X.sec('Kijk na: is dit goed overgeschreven?', () => { const ok = X.unpat(rng, [[0], [1], [(v + level) % 2]].slice(0, level === 3 ? 2 : 3).map((x, i) => [k[i], !!x[0], i]), (x) => x[1]); return ok.map(([s, g, i], j) => { const c = g ? s : slip(s, v + i); return rowCard(j, spread((level === 3 ? X.col(X.t(s, 18) + X.row(arrow + X.t(c, 18, { read: false }), 8), 2) : X.row(X.t(s, 18) + arrow + X.t(c, 18, { read: false }), 14)) + goed(g, { h: 32, keyText: g ? 'goed' : `nog niet (${s})`, calc: `kopie:${s}:${c}` })), level === 3 ? 66 : 48); }).join(''); });
  h += X.sec('Tel de vinkjes. Schrijf op hoeveel er goed zijn.', () => X.cream(X.row(X.small('Goed:') + `<span data-dk-box data-lc-open="1" style="display:block;width:46px;height:34px;border:2px solid ${T.ink};border-radius:7px;box-sizing:border-box;background:#FFFFFF"></span>` + X.small(`van de ${n}`), 10), W, 48, 'justify-content:center;'));
  X.note('Leg een kaartje of een liniaal over het voorbeeld als het kind gaat schrijven. Fout? Dan het woord doorstrepen en er goed achter schrijven.'); return h;
}

/* ================================================================ G2-638 */
const NAAM = { '.': 'gewone zin', '?': 'vraagzin', '!': 'uitroep' };
function zinsoort({ level, v }, rng) {
  let h = ''; const ks = level === 1 ? ['.', '?'] : ['.', '?', '!'], n = level === 1 ? 8 : level === 2 ? 9 : 6, per = n / ks.length;
  h += X.cream(X.row(ks.map((k) => X.row(`<span class="nl-chip" data-dk-box style="width:34px;height:34px;padding:0;font-size:22px">${k}</span>` + X.t(NAAM[k], 17), 8)).join(''), 44), W, 50, 'justify-content:center;');
  const l0 = ks.flatMap((k) => X.deal(Q.ZINSOORT[k], per, v, 'zs' + level + k).map((s) => [s, k])); let l = l0; for (let q = 0; q < 60; q++) { l = rng.shuffle(l0.slice()); if (!l.some((x, i) => i > 1 && x[1] === l[i - 1][1] && x[1] === l[i - 2][1])) break; }
  h += X.sec('Lees de zin hardop. Welk teken hoort aan het eind? Schrijf het op.', () => l.map(([s, k], i) => rowCard(i, X.row(X.t(s, 19) + X.ans(k, { w: 36, h: 36, calc: 'teken:' + s, keyText: k }), 6), 47)).join(''), { gap: 5 });
  if (level === 1) h += X.sec('Schrijf zelf een vraagzin. Laat je maatje antwoorden.', () => LN(1, 54)); else if (level === 2) h += X.sec('Schrijf zelf een uitroep.', () => LN(1, 52)); else { const w = X.nth(Q.ZINPLAAT, v); if (P[w]) X.names([w]); h += X.sec('Schrijf bij het plaatje een gewone zin, een vraagzin en een uitroep.', () => X.row(pc(P[w] ? w : 'art:burg', 104) + LN(3, 52, W - 120), 14)); }
  X.note('Laat het kind horen wat de stem doet: bij een vraag gaat hij omhoog, bij een uitroep wordt hij sterker.' + (level > 1 ? ' Een uitroep begint hier steeds met een woord als hoera, au, help, bah, pas op, kijk uit, wat een of wat ben jij. Zegt het kind een gewone zin als uitroep, dan is ! ook goed.' : '')); return h;
}

/* ================================================================ G1-594 */
function voegwoord({ level, v }, rng) {
  let h = ''; const ws = ['en', 'maar', 'want', 'dus'], n = level === 1 ? 8 : level === 2 ? 8 : 6, m = level === 1 ? 2 : 3;
  h += regel(['en: er komt iets bij · maar: het is anders dan je denkt', 'want: je zegt waarom · dus: je zegt wat er dan gebeurt']);
  const enFout = (r) => r[3].includes('en'), l0 = ws.flatMap((k) => (k === 'want' ? X.deal(Q.VOEG.filter((r) => r[1] === k && enFout(r)), 1, v, 'vw' + level + k, 1).concat(X.deal(Q.VOEG.filter((r) => r[1] === k && !enFout(r)), Math.ceil(n / 4) - 1, v, 'vx' + level + k, 1)) : X.deal(Q.VOEG.filter((r) => r[1] === k), Math.ceil(n / 4), v, 'vw' + level + k, 2))); let l = l0; for (let q = 0; q < 60; q++) { l = rng.shuffle(l0.slice()).slice(0, n); if (new Set(l.map((r) => r[1])).size === 4 && l.some(enFout) && !l.some((r, i) => i && r[1] === l[i - 1][1])) break; }
  const pos = X.positions(rng, n, m);
  h += X.sec('Welk woord past tussen de twee zinnen? Omcirkel.', () => l.map((r, i) => { const q = X.place(rng, r[1], m === 2 ? [enFout(r) ? 'en' : r[3][(v + i) % 2]] : r[3], pos[i]); return rowCard(i, X.row(X.t(r[0] + ',', 17.5) + X.pick(q.opts, q.right, { fs: 17, h: 32, minW: 44, pad: 7, gap: 5, calc: 'voeg:' + r[0], keyText: r[1] }) + X.t(r[2] + '.', 17.5), 8), 50); }).join(''), { gap: 5 });
  if (level < 3) h += X.sec('Schrijf een zin over. Onderstreep het woord dat plakt.', () => LN(1, 54)); else { h += X.sec('Maak de zin zelf af.', () => ['maar', 'want', 'dus'].map((k, i) => X.col(X.row(X.num(i) + X.t(X.nth(Q.VOEGZELF[k], v) + ' …', 18), 10) + LN(1, 48), 1)).join('')); }
  X.note('In deze zinnen blijft de volgorde van de woorden gewoon staan: ik blijf in bed, want ik ben ziek. Zinnen met omdat komen later dit jaar.'); return h;
}

/* ================================================================ G2-639 */
const lid = (w) => (P[w] ? P[w].a : Q.HET.includes(w) ? 'het' : 'de');
function lidwoord({ level, v }, rng) {
  let h = ''; const DE = Q.DE.filter((w) => P[w]), HET = Q.HET.filter((w) => P[w]);
  if (level === 1) {
    const g = [X.deal(DE, 4, v, 'l1d'), X.deal(HET, 4, v, 'l1h')], l = K.patroon([4, 4], v).map((i) => g[i].shift()), pos = X.positions(rng, 8, 2); X.names(l);
    h += X.sec('Zeg je de of het? Omcirkel.', () => cards(l, (w, i) => { const q = X.place(rng, lid(w), [lid(w) === 'de' ? 'het' : 'de'], pos[i]); return spread(pc(w, 58) + X.row(X.pick(q.opts, q.right, { fs: 18, h: 36, minW: 48, pad: 7, gap: 7, calc: 'lid:' + w, keyText: `${lid(w)} ${w}` }) + X.t(w, 20), 9)); }, { h: 72 }));
    h += X.sec('Schrijf het woord met “een” ervoor.', () => { const u = l.slice(0, 4); X.pushKey('2a', u.map((w) => 'een ' + w).join(', ')); return X.grid(u.map((w) => X.row(pc(w, 44) + line1(H2 - 56, 'een ' + w, 52), 10)), 2, 6); });
    h += X.sec('Lees samen: wat weet je van kleine woorden?', () => X.cream(X.t(X.rot([['de hond', 'het hondje'], ['de stoel', 'het stoeltje'], ['de kat', 'het katje'], ['de maan', 'het maantje'], ['de vis', 'het visje']], v - 1).find((r) => !l.includes(r[0].slice(3))).join(', maar ') + '. Bij een klein woord staat altijd het.', 17.5), W, 46, 'padding:0 16px;'));
  } else if (level === 2) {
    const g = [X.deal(DE, 3, v, 'l2d'), X.deal(HET, 3, v, 'l2h')], l = K.patroon([3, 3], v).map((i) => g[i].shift()), kg = [Q.KLEIN.filter((x) => lid(x[0]) === 'de'), Q.KLEIN.filter((x) => lid(x[0]) === 'het')], kh = [X.deal(kg[0], 3, v, 'l2k'), X.deal(kg[1], 1, v, 'l2k')], kl = [0, 1, 2, 3].map((i) => kh[i === (v * 3) % 4 ? 1 : 0].shift()); X.names(l);
    h += X.sec('Schrijf het woord twee keer: met de of het, en met een.', () => l.map((w, i) => { X.pushKey(`1${'abcdef'[i]}`, `${lid(w)} ${w}, een ${w}`); return X.row(X.rowNum(i) + pc(w, 46) + line1(286, `${lid(w)} ${w}`, 52) + line1(286, `een ${w}`, 52), 10); }).join(''));
    h += X.sec('Maak de rij af. Schrijf de of het.', () => cards(kl, ([w, k]) => spread(X.row(X.ans(lid(w), { w: 52, h: 34, calc: 'lid:' + w, keyText: `${lid(w)} ${w}` }) + X.t(w, 18), 6) + arrow + X.row(X.ans('het', { w: 52, h: 34, calc: 'lid:' + k, keyText: `het ${k}` }) + X.t(k, 18), 6)), { h: 52 }));
    h += X.sec('Wat valt je op bij de kleine woorden? Schrijf het op.', () => LN(1, 50));
  } else {
    const l = X.unpat(rng, X.deal(Q.LIDZIN.filter((r) => lid(r[0]) === 'de'), 2, v, 'l3d', 1).concat(X.deal(Q.LIDZIN.filter((r) => lid(r[0]) === 'het'), 2, v, 'l3h', 1)), (r) => lid(r[0]) === 'de'), hf = (s) => s[0].toUpperCase() + s.slice(1);
    h += X.sec('Schrijf eerst een, daarna De of Het.', () => l.map((r, i) => X.card(X.row(X.num(i) + X.col([1, 2].map((j) => { const [a, b] = r[j].split('…').map((s) => s.trim()), k = j === 1 ? 'een' : hf(lid(r[0])); return X.row((a ? X.t(a, 19) : '') + X.ans(k, { w: 62, h: 34, calc: `lidzin:${j}:${r[0]}`, keyText: j === 1 ? 'een' : `${k} ${r[0]}` }) + X.t(b, 19), 7); }).join(''), 5), 12), W, 88, 'padding:0 12px;')).join(''));
    const w = X.deal(DE.concat(HET), 6, v, 'l3w', 5); h += X.sec('Schrijf de of het voor elk woord.', () => X.grid(w.map((x) => X.card(X.row(X.ans(lid(x), { w: 54, h: 34, calc: 'lid:' + x, keyText: `${lid(x)} ${x}` }) + X.t(x, 19), 8), 218, 48, 'padding:0 12px;')), 3, 7));
    h += X.sec('Schrijf twee zinnen over een dier. Gebruik eerst een, daarna de of het.', () => LN(2, 50));
  }
  X.note('Er is geen vaste regel voor de en het: je leert het lidwoord met het woord mee. Kinderen die thuis een andere taal spreken, hebben hier meer oefening nodig: zeg steeds het woord met het lidwoord samen.' + (level === 3 ? ' Met een vertel je iets nieuws; daarna weet de lezer welk dier of ding het is.' : '')); return h;
}

/* ================================================================ G2-640 joined letters, a family a copy */
const FAM = [[['i', 'u', 't', 'w'], ['iu', 'ut', 'tu', 'wi'], ['wit', 'uit', 'uitwuiven']], [['e', 'l', 'b', 'h', 'k', 'f'], ['el', 'le', 'be', 'he'], ['bel', 'heel', 'fluitketel']], [['a', 'o', 'c', 'd', 'g', 'q'], ['ad', 'da', 'og', 'ga'], ['dag', 'goud', 'chocola']], [['n', 'm', 'v', 'x', 'y'], ['nm', 'um', 'vu', 'en'], ['naam', 'lynx', 'maximum']], [['r', 's', 'z', 'p', 'j'], ['pr', 'is', 'ez', 'ij'], ['prijs', 'zes', 'spijker']]];
function letters({ level, v }) {
  const [ls, jo, ws] = X.nth(FAM, v); let h = ''; const step = 74;
  if (level === 1) {
    h += X.sec('Kijk naar de zwarte letter. Trek de grijze letters over.', () => ls.map((c) => schrift([[c, 14, 'model'], ...Array.from({ length: 8 }, (_, i) => [c, 14 + (i + 1) * step, 'grijs'])])).join(''), { gap: 4 });
    if (ls.length < 6) h += X.sec('Trek de letters over die aan elkaar vastzitten.', () => schrift([[jo[0], 14, 'model'], ...jo.map((j, i) => [j, 120 + i * 135, 'grijs'])]) + (ls.length < 5 ? schrift([[jo[1], 14, 'model'], ...jo.slice().reverse().map((j, i) => [j, 120 + i * 135, 'grijs'])]) : ''), { gap: 4 });
    h += X.sec('Schrijf nu zelf. Kies letters van dit blad.', () => Array.from({ length: 2 }, () => schrift([])).join(''), { gap: 4 });
  } else if (level === 2) {
    h += X.sec('Trek de grijze letters over. Schrijf de letter daarna zelf tot het eind van de lijn.', () => ls.map((c) => schrift([[c, 14, 'model'], ...[1, 2, 3].map((i) => [c, 14 + i * step, 'grijs'])])).join(''), { gap: 4 });
    h += X.sec('Schrijf de letters aan elkaar.', () => jo.slice(0, ls.length > 5 ? 1 : ls.length > 4 ? 2 : 3).map((j) => schrift([[j, 14, 'model'], [j, 110, 'grijs']])).join(''), { gap: 4 });
    h += X.sec('Welke letter is het mooist gelukt? Schrijf hem nog een keer.', () => schrift([]));
  } else {
    h += X.sec('Schrijf elke letter tot het eind van de lijn.', () => Array.from({ length: Math.ceil(ls.length / 2) }, (_, i) => X.row(ls.slice(i * 2, i * 2 + 2).map((c) => schrift([[c, 12, 'model'], [c, 70, 'grijs']], { w: H2 - 1 })).join(''), 12)).join(''), { gap: 4 });
    h += X.sec('Schrijf de letters aan elkaar.', () => X.row(jo.slice(0, 2).map((j) => schrift([[j, 12, 'model'], [j, 100, 'grijs']], { w: H2 - 1 })).join(''), 12));
    h += X.sec('Schrijf de woorden over.', () => ws.map((w) => schrift([[w, 12, 'model']])).join(''), { gap: 4 });
  }
  X.note(`Op dit blad: ${ls.join(', ')}. Op de andere bladen van deze les staan de andere letters. Schrijft uw school een andere vorm? Doe de letter dan eerst zelf voor op het bord.` + (v % 5 === 0 ? ' De ij schrijf je in één beweging, met de twee punten als laatste.' : '')); return h;
}

/* ================================================================ G2-929 */
const zwaai = (k) => { const w = 470, y = 26; let d = ''; for (let x = 6, i = 0; x < 150; x += 24, i++) d += k % 2 ? `M${x} ${y + 12} Q${x + 12} ${y - 26} ${x + 24} ${y + 12} ` : `M${x} ${y - 14} Q${x + 12} ${y + 24} ${x + 24} ${y - 14} `; return `<svg width="${w}" height="50" viewBox="0 0 ${w} 50"><path d="M0 40 H${w}" stroke="${T.grid}" stroke-width="1.5"/><path d="${d}" fill="none" stroke="${T.inkSoft || '#8A8276'}" stroke-width="2.4"/></svg>`; };
const penRij = (p, k) => X.card(spread(X.t(p, 19, { style: 'width:100px' }) + X.lane(zwaai(k), 470, 50)), W, 64, 'padding:0 16px;');
/** a line of handwriting with one weak spot */
function proef(zin, fout) {
  const g = K.geom(15, true), fs = g.fs, ws = zin.split(' '), lb = cwLineBox('nl', fs), est = (w) => [...w].reduce((n, c) => n + (/[mwMW]/.test(c) ? 0.8 : /[iljtf.]/.test(c) ? 0.32 : 0.52), 0) * fs;
  // the browser sets the words side by side; only the place, the slope and the size of a word are changed
  const out = ws.map((w, i) => { const s = fout === 'grootte' ? [0.72, 1.3, 0.8, 1.22][i % 4] : 1, dy = fout === 'op de lijn' ? [0, -11, 9, -8][i % 4] : 0, sk = fout === 'helling' ? [-26, 22, -20, 24][i % 4] : 0; return `<span style="display:inline-block;transform:translateY(${dy}px) skewX(${sk}deg) scale(${s});transform-origin:0 ${lb.asc}px;margin-right:${((fout === 'ruimte' ? 0.06 : fout === 'helling' ? 0.75 : 0.5) * fs + est(w) * (s - 1)).toFixed(1)}px">${esc(w)}</span>`; }).join('');
  const r = schrift([], { w: 372, cap: true }); return r.replace(/<svg[^>]*><\/svg><\/div>$/, `<div style="position:absolute;left:14px;top:${(g.yB - lb.asc).toFixed(1)}px;font-family:'LCS Cursive nl';font-size:${fs}px;line-height:${lb.lh}px;font-weight:400;color:${T.ink};white-space:nowrap;display:flex">${out}</div></div>`).replace('data-nl-schrift=""', `data-nl-proef="${fout}" data-nl-zin="${esc(zin)}"`);
}
function pennen({ level, v }, rng) {
  let h = ''; const pens = Q.PENWEET.map((x) => x[0]);
  const klus = (n) => { const l = X.deal(Q.PEN, n, v, 'pk' + level, 2), pos = X.positions(rng, n, 2); return X.sec('Wat past het best bij de klus? Omcirkel.', () => l.map((r, i) => rowCard(i, spread(X.p(r[0], 420, 17, { lh: 21 }) + wpick(rng, r[1], [r[2]], pos[i], { fs: 17, h: 34, minW: 74, pad: 9, gap: 8, calc: 'pen:' + r[0] })), 52)).join('')); };
  const check = (n) => { const fs = X.rot(Q.KIJK, v + level).slice(0, n), z = X.deal(Q.HANDZIN, n, v, 'hz', 1), pos = X.positions(rng, n, 2); return X.sec('Kijk goed naar het schrift. Wat kan beter? Omcirkel.', () => fs.map((f, i) => { const ot = X.nth(Q.KIJK.filter((x) => x !== f), v + i); return rowCard(i, spread(proef(z[i], f) + wpick(rng, f, [ot], pos[i], { fs: 15.5, h: 32, minW: 60, pad: 7, gap: 6, read: true, calc: 'schriftfout:' + f })), 82); }).join('')); };
  if (level === 1) { h += X.sec('Schrijf de rij verder met elk ding. Wat schrijft het fijnst?', () => X.rot(pens, v).map((p, i) => penRij(p, v + i)).join('')); h += klus(3); h += X.sec('Schrijf je naam met het ding dat het fijnst schrijft.', () => LN(1, 56)); } else if (level === 2) { const two = X.rot(pens, v * 2 + (v > 2 ? 1 : 0)).slice(0, 2); h += X.sec('Schrijf de rij verder met allebei. Wat schrijft het fijnst?', () => two.map((p, i) => penRij(p, v + i)).join('')); h += check(3); h += X.sec('Schrijf een zin over jezelf. Kijk hem na op grootte, helling, ruimte en lijn.', () => LN(2, 54)); } else {
    h += check(2); const z = X.nth(Q.HANDZIN, v + 2);
    h += X.sec('Schrijf de zin over in je mooiste schrift.', () => schrift([[z, 12, 'model']], { cap: true }) + schrift([], { cap: true }));
    h += X.sec('Kijk je zin na. Zet een vinkje als het goed is.', () => X.grid(Q.KIJK.map((s) => X.row(`<span data-dk-box data-lc-open="1" style="display:block;width:28px;height:28px;border:2px solid ${T.ink};border-radius:6px;box-sizing:border-box;background:#FFFFFF"></span>` + X.t({ grootte: 'De letters zijn even groot.', helling: 'De letters staan dezelfde kant op.', ruimte: 'Er is ruimte tussen de woorden.', 'op de lijn': 'De letters staan op de lijn.' }[s], 17), 10)), 2, 8));
    h += X.sec('Hier ga ik de volgende keer op letten:', () => LN(1, 52));
  }
  X.note((level === 1 ? 'Leg een potlood, balpen, vulpen en stift klaar. Geen vulpen in de klas? Neem dan een andere pen. ' : 'Grootte: alle letters even groot. Helling: alle letters dezelfde kant op. Ruimte: tussen de woorden. Op de lijn: geen letters die zweven of zakken. ') + 'Het gaat om leesbaar schrift, niet om mooi of lelijk. Linkshandige kinderen leggen het blad andersom schuin.'); return h;
}

/* ================================================================ G2-643 */
const LG = Object.entries(S.langer).flatMap(([g, l]) => l.map((s) => { const [a, c] = s.split('|'), [w, lang] = a.split(' '); return { w, lang, c: c || (P[w] ? '' : null), g }; })).filter((x) => x.c !== null);
function langer({ level, v }, rng) {
  let h = ''; const take = (g, n, f, salt) => X.deal(LG.filter((x) => x.g === g && x.w !== 'hond' && f(x)), n, v, salt + g), eenB = take('b', 1, (x) => !x.c, 'b')[0];
  h += regel(['Je hoort “hont”, maar je zegt honden. Dus schrijf je hond, met een d.', ...(level === 1 ? [] : [level === 2 && eenB.w === 'krab' ? 'Je hoort “wep”, maar je zegt webben. Dus schrijf je web, met een b.' : 'Je hoort “krap”, maar je zegt krabben. Dus schrijf je krab, met een b.'])]);
  const maak = (l, title, hh = 74) => { X.names(l.filter((x) => !x.c).map((x) => x.w)); return X.sec(title, () => l.map((x, i) => rowCard(i, spread(X.row(pc(x.w, 52) + gap(x.w.slice(0, -1), x.w.slice(-1), '', { w: 34, h: 38, calc: 'langer:' + x.lang, keyText: `${x.w}, ${x.lang}` }), 16) + X.row(X.small('langer:') + line1(330, x.lang, 48), 8)), hh)).join('')); };
  if (level === 1) { const l = X.unpat(rng, take('d', 4, (x) => !x.c && x.lang.length < 9, 'a').concat(take('t', 3, (x) => !x.c, 'a')), (x) => x.g === 'd'); h += maak(l, 'Zeg het woord langer. Hoor je d of t? Schrijf de letter en het lange woord.', 66); h += X.sec('Leg aan je maatje uit waarom je zo schrijft.', () => X.cream(again(4, 'Uitgelegd:'), W, 48, 'justify-content:center;')); } else if (level === 2) {
    const a = take('d', 3, (x) => !x.c, 'b').concat(take('t', 2, (x) => !x.c, 'b'), [eenB], take('p', 2, (x) => !x.c, 'b')); let l = a; for (let k = 0; k < 50; k++) { l = rng.shuffle(a.slice()); if (!l.some((x, i) => i && x.g === l[i - 1].g)) break; }
    h += maak(l, 'Zeg het woord langer. Schrijf d, t, b of p en ook het lange woord.', 64);
  } else {
    const a = take('d', 4, (x) => !!x.c, 'c').concat(take('t', 2, (x) => !!x.c, 'c'), [LG.find((x) => x.w === 'rib')]), l0 = X.unpat(rng, a, (x) => x.g === 'd'); say(l0);
    h += X.sec('Luister. Schrijf het woord op en schrijf het ook langer.', () => l0.map((x, i) => { X.pushKey(`1${'abcdefgh'[i]}`, `${x.w}, ${x.lang}`); return rowCard(i, spread(X.p(K.cue(x), 250, 16.5, { lh: 21 }) + line1(160, x.w, 48) + line1(190, x.lang, 48)), 62); }).join(''));
    h += X.sec('Schrijf nog twee woorden met een d achteraan. Maak ze langer.', () => twoLines(50));
  }
  X.note('Langer maken kan met het meervoud (hond, honden) of met een e of en erachter (rond, ronde; goud, gouden).' + (level === 1 ? '' : ' Met een b achteraan zijn er maar een paar woorden: krab, web, rib, ik heb.')); return h;
}

/* ================================================================ G2-920 */
const VAK = { luisteren: 'luister', regel: 'klankgroep', onthouden: 'weet' };
const KOPIE = ['Lees het woord hardop.', 'Kijk daarna goed naar elke letter.', 'Dek het woord af.', 'Schrijf het woord uit je hoofd.', 'Kijk na: klopt elke letter?'];
function weetwoord({ level, v }, rng) {
  let h = ''; const kiesGoed = (n, lw) => { const pool = S.weet.filter((r) => level === 3 || !/^’s/.test(r[0])), l = lw ? X.deal(pool.filter((r) => !/^’s/.test(r[0])), n - 1, v, 'ww' + level).concat([X.nth(pool.filter((r) => /^’s/.test(r[0])), v)]) : X.deal(pool, n, v, 'ww' + level), pos = X.positions(rng, n, 3); return X.sec('Welk woord is goed geschreven? Omcirkel.', () => cards(mix(rng, l), (r, i) => spread(wpick(rng, r[0], r.slice(1), pos[i], { fs: lw ? 15.5 : 16.5, h: 34, minW: 56, pad: lw ? 7 : 8, gap: lw ? 6 : 7, read: false, calc: 'weet:' + r[0] })), { h: 54 })); };
  const sorteer = (n, lh) => { const gr = Object.fromEntries(Object.entries(VAK).map(([k, s]) => [k, X.deal(S.sorteer[s] || S.strategie[s], n, v, 'so' + level + k)])); return sortWords(rng, gr, 'Hoe weet je hoe je het schrijft? Schrijf elk woord in het goede vak.', { h: lh }); };
  if (level === 1) { h += X.sec('Hoe leer je een woord? Schrijf 1, 2, 3, 4 en 5.', () => volgorde(rng, KOPIE, { h: 46 })); h += kiesGoed(6); h += X.sec('Kies drie woorden. Schrijf ze uit je hoofd.', () => LN(3, 48)); } else if (level === 2) { h += sorteer(4, 50); h += X.sec('Dek de woorden hierboven af. Je maatje leest er zes voor. Kijk samen na.', () => X.grid(Array.from({ length: 6 }, (_, i) => X.row(numDot(i + 1) + LN(1, 54, H2 - 30), 6)), 2, 6)); h += X.sec('Hoeveel woorden zijn goed? Kleur evenveel rondjes.', () => X.cream(again(6, 'Goed:'), W, 50, 'justify-content:center;')); } else {
    h += kiesGoed(6, true); h += sorteer(3, 42); h += X.sec('Maak een woordkaart van een woord dat jij lastig vindt.', () => X.row(X.col(K.veld('Het woord:', 400, { lw: 92 }) + K.veld('Lastig is:', 400, { lw: 92 }) + K.veld('In een zin:', 400, { lw: 92 }), 3) + `<div data-lc-open="1" style="display:flex">${X.K.drawBox(W - 414, 136, 'mijn geheugenplaatje')}</div>`, 12));
  }
  X.note((level === 1 ? '' : 'Luisteren: je schrijft wat je hoort (slim). Regel: je denkt aan de klankgroep (bomen, sokken). Onthouden: je kunt het niet horen (trein, blauw). ') + ['Laat het kind bij opdracht 3 steeds eerst goed kijken en dan afdekken.', 'Kies voor het maatjesdictee woorden waar de klas deze week mee werkt.', 'Laat het kind bij de woordkaart zeggen welke letter het lastig vindt.'][level - 1] + (level === 3 ? ' ’s Morgens en ’s avonds hebben een komma in de lucht, aan het begin.' : '')); return h;
}

/* ================================================================ G2-650 */
const HULP = { luister: 'luisteren', klankgroep: 'klankgroep', langer: 'langer maken', weet: 'onthouden' }, PUNT = { lamp: 'm', kast: 's', tent: 'n', trap: 'r', slim: 'l', vork: 'r', step: 't', strik: 'r', klok: 'l', kist: 's', hert: 'r', bloem: 'l' };
const ZEG = { luister: 'Ik hak het woord en hoor de letter.', klankgroep: 'Ik verdeel het woord in klankgroepen.', langer: 'Ik maak het woord langer.', weet: 'Dit moet ik onthouden.' };
const kleurWoord = (w, sz = 23) => { const p = PUNT[w] || S.punt[w], i = p[0] === '$' ? w.length - 1 : w.indexOf(p), k = p[0] === '$' ? 1 : p.length; return X.t(w, sz, { html: `${esc(w.slice(0, i))}<span style="color:#C0392B;text-decoration:underline;text-underline-offset:4px">${esc(w.slice(i, i + k))}</span>${esc(w.slice(i + k))}`, attrs: `data-nl-punt="${i}:${k}"` }); };
function hoedenk({ level, v }, rng) {
  let h = ''; const ks = level === 1 ? ['luister', 'klankgroep', 'weet'] : Object.keys(HULP);
  h += X.cream(X.col(ks.map((k) => X.row(X.t(HULP[k], 17, { style: `color:${T.teal};width:120px` }) + X.t(ZEG[k], 17), 8)).join(''), 1), W, ks.length * 23 + 16, 'padding:0 18px;');
  const n = [7, 6, 5][level - 1], per = Math.ceil(n / ks.length), l0 = ks.flatMap((k) => X.deal(S.strategie[k], per, v, 'st' + level + k).map((w) => [w, k])); let l = l0; for (let q = 0; q < 80; q++) { l = rng.shuffle(l0.slice()).slice(0, n); if (new Set(l.map((x) => x[1])).size === ks.length && !l.some((x, i) => i && x[1] === l[i - 1][1])) break; }
  const pos = X.positions(rng, n, ks.length === 3 ? 3 : 4);
  const T1 = level === 1 ? 'Kijk naar de rode letters. Wat helpt je? Omcirkel en vertel het aan je maatje.' : 'Kijk naar de rode letters. Wat helpt je? Omcirkel. Schrijf op hoe je het uitlegt.';
  h += X.sec(T1, () => l.map(([w, k], i) => { const pk = wpick(rng, HULP[k], ks.filter((x) => x !== k).map((x) => HULP[x]), pos[i], { fs: 15.5, h: 32, minW: 50, pad: 9, gap: 6, calc: 'denk:' + w }); if (level === 1) return rowCard(i, spread(kleurWoord(w) + pk), 56); X.note && 0; return X.card(X.col(X.row(X.rowNum(i) + `<div style="width:120px">${kleurWoord(w)}</div>` + pk, 10) + LN(1, 42, W - 30), 1), W, 88, 'padding:2px 12px;'); }).join(''));
  if (level === 1) h += X.sec('Kies een woord. Schrijf op wat jij aan je maatje vertelt.', () => LN(2, 50)); else if (level === 3) h += X.sec('Schrijf drie woorden op die jij lastig vindt. Vertel hoe je ze onthoudt.', () => X.row([0, 1, 2].map(() => LN(1, 50, Math.floor((W - 20) / 3))).join(''), 10));
  X.note((level === 1 ? '' : 'Voorbeelden van een uitleg: ' + l.slice(0, 4).map(([w, k]) => ({ luister: `${w}: ik hoor elke klank`, klankgroep: `${w}: ${/(.)\1/.test(w) ? 'ik hoor een korte klank, dus twee medeklinkers' : 'ik hoor een lange klank, dus één letter'}`, langer: `${w}: ik maak het woord langer en hoor een ${w.slice(-1)}`, weet: `${w}: dat moet je onthouden` })[k]).join('; ') + '. ') + 'Zeg een kind dat iets anders kiest niet meteen dat het fout is: vraag hoe het denkt.'); return h;
}

/* ================================================================ G2-891 */
const SL = Object.keys(S.slot).flatMap((g) => S.slot[g].map((s) => it(s, g))).filter((x) => x.c !== null && !/^(tafel|kever|molen|sleutel|ladder)$/.test(x.w));
function doffe({ level, v }, rng) {
  let h = ''; const cut = (x) => { const i = x.w.length - 2; return [x.w.slice(0, i), x.w.slice(i), '']; };
  const pick = (n, salt, f = () => true) => { const l0 = ['el', 'er', 'en'].flatMap((g) => X.deal(SL.filter((x) => x.g === g && f(x)), n / 3, v, salt + g)); let l = l0; for (let k = 0; k < 60; k++) { l = rng.shuffle(l0.slice()); if (!l.some((x, i) => i > 1 && x.g === l[i - 1].g && x.g === l[i - 2].g)) break; } return l; };
  h += regel(['Zeg het woord in stukjes: ta-fel, ke-ver, mo-len.', 'Je hoort een korte u, maar je schrijft een e. En vergeet de n niet!']);
  if (level === 1) { const l = pick(9, 's1', (x) => !x.c), pos = X.positions(rng, 9, 3); X.names(l.map((x) => x.w)); h += X.sec('Zeg het woord in stukjes. Wat schrijf je aan het eind? Omcirkel.', () => X.grid(l.map((x, i) => X.card(X.col(X.row(pc(x.w, 60) + X.t(cut(x)[0] + '__', 19, { read: false }), 8, 'justify-content:center') + wpick(rng, x.g, ['el', 'er', 'en'].filter((g) => g !== x.g), pos[i], { fs: 17, h: 32, minW: 46, pad: 5, gap: 7, read: false, calc: 'slot:' + x.w, keyText: `${x.g} (${x.w})` }), 6, 'align-items:center;width:100%'), 218, 116, 'justify-content:center;')), 3, 9)); h += X.sec('Kies drie woorden en schrijf ze op.', () => LN(2, 50)); } else if (level === 2) { const l = pick(12, 's2'); h += gapWords(l, 'Zeg het woord in stukjes. Schrijf het eind: el, er of en.', cut, { h: 62, calc: 'slot' }); h += X.sec('Schrijf een zin met twee woorden van dit blad.', () => LN(1, 52)); } else { const l = pick(9, 's3'); h += writeWords(l.concat(pick(3, 's3x').filter((x) => !l.some((y) => y.w === x.w)).slice(0, 1)), 'Welk woord is het? Schrijf het op.', { h: 72, cw: 160 }); h += X.sec('Welk eind hoort erbij? Schrijf bij elk eind zelf nog een woord.', () => X.row(['el', 'er', 'en'].map((g) => X.card(X.row(X.t(g, 19, { style: `color:${T.teal}` }) + LN(1, 48, 160), 8), 218, 60, 'padding:0 12px;')).join(''), 10)); }
  X.note('Veel mensen zeggen “mole” en “keuke”: de n hoor je in grote delen van Nederland niet. Zeg hem bij het nakijken een keer duidelijk mee. In het oosten en noorden en in delen van Vlaanderen hoor je de n juist wel.'); return h;
}

/* ================================================================ the pages */
const PAGES = {
  'G2-655': { fn: snap, short: 'vragen als je iets niet snapt', aim: 'Het kind merkt wat het niet snapt en kiest een vraag die daarbij past.', hint: ['Hang de vraagkaarten zichtbaar op in de klas.', 'Speel de situaties na: één kind praat onduidelijk, het andere vraagt.', 'Laat het kind de vraag ook hardop stellen.'] },
  'G2-656': { fn: luister, short: 'luisteren met een doel', aim: 'Het kind weet vooraf waar het op let en haalt dat uit een voorgelezen tekst.', hint: ['Laat het kind bij de eerste keer alleen luisteren.', 'Vraag na het luisteren: wanneer hoorde je het antwoord?', 'Laat de vragen van de kinderen aan de hele groep stellen.'] },
  'G2-657': { fn: rollen, short: 'rollen in een groepje', aim: 'Het kind kent de rollen in een groepje en voert er een uit.', hint: ['Doe de rollen één keer voor met een groepje voor de klas.', 'Zet een zandloper of klok neer voor de tijdbewaker.', 'Vraag na afloop niet alleen wat er bedacht is, maar ook hoe het samenwerken ging.'] },
  'G2-659': { fn: vriendelijk, short: 'vriendelijk vragen', aim: 'Het kind hoort het verschil tussen een bevel en een vriendelijke vraag en maakt zelf een vraag.', hint: ['Lees de zinnen eerst zelf voor, met de goede toon.', 'Speel winkeltje: elke klant vraagt vriendelijk.', 'Laat het kind letten op je, jij en u.'] },
  'G2-927': { fn: uitleg, short: 'iets stap voor stap uitleggen', aim: 'Het kind zet stappen op volgorde en legt uit met eerst, dan, daarna en tot slot.', hint: ['Laat het kind de stappen eerst spelen.', 'Laat de luisteraar meedoen: kan die het nu ook?', 'Laat het kind de tekst aan iemand geven die het nog nooit gedaan heeft.'] },
  'G2-642': { fn: overschrijven, short: 'overschrijven in vijf stappen', aim: 'Het kind schrijft woorden en zinnen foutloos over met vijf vaste stappen.', hint: ['Doe de vijf stappen één keer hardop voor.', 'Laat het kind het groepje woorden eerst zeggen zonder te kijken.', 'Lange zin? Onthoud hem in twee stukken.'] },
  'G2-638': { fn: zinsoort, short: 'punt, vraagteken en uitroepteken', aim: 'Het kind hoort of een zin vertelt, vraagt of uitroept en zet het goede teken.', hint: ['Lees de zin eerst vlak voor, daarna met de goede toon.', 'Laat het kind bij elk teken een gebaar bedenken.', 'Laat één zin op drie manieren zeggen: Jij komt. Jij komt? Jij komt!'] },
  'G1-594': { fn: voegwoord, short: 'zinnen plakken met en, maar, want en dus', aim: 'Het kind kiest het woord dat twee zinnen goed aan elkaar plakt.', hint: ['Zeg de zin met elk woord en luister: welke klopt?', 'Vraag bij want: waarom? En bij dus: wat gebeurt er dan?', 'Laat een ander kind de zin afmaken.'] },
  'G2-639': { fn: lidwoord, short: 'de, het en een', aim: 'Het kind gebruikt de, het en een op de goede plaats.', hint: ['Zeg het woord altijd met het lidwoord erbij.', 'Hang twee posters op: de-woorden en het-woorden.', 'Vraag: vertel je iets nieuws, of weet de lezer al over welke je praat?'] },
  'G2-640': { fn: letters, short: 'de kleine schrijfletters', aim: 'Het kind schrijft de kleine letters in verbonden schrift.', hint: ['Laat de letter eerst groot in de lucht schrijven.', 'Laat het kind de mooiste letter van elke rij omcirkelen.', 'Het woord in één keer schrijven; de puntjes en streepjes komen als laatste.'], root: { minH: 700 } },
  'G2-929': { fn: pennen, short: 'pennen en leesbaar schrift', aim: 'Het kind kiest een pen die past en kijkt het eigen schrift na op vier punten.', hint: ['Laat elk kind vertellen welke pen het fijnst schrijft, en waarom.', 'Kijk eerst samen naar één punt, bijvoorbeeld de lijn.', 'Kies met het kind één doel, niet vier tegelijk.'] },
  'G2-643': { fn: langer, short: 'een woord langer maken', aim: 'Het kind maakt een woord langer en hoort zo of er d, t, b of p staat.', hint: ['Zeg: één hond, twee …? Wat hoor je nu?', 'Laat het kind bij elk woord het lange woord eerst zeggen.', 'Laat het kind ook uitleggen waarom kat een t heeft.'] },
  'G2-920': { fn: weetwoord, short: 'weetwoorden oefenen', aim: 'Het kind leert weetwoorden met een vaste aanpak en oefent met een maatje.', hint: ['Vijf woorden per keer is genoeg.', 'Laat het kind eerst de woorden zoeken waar je niets aan kunt horen.', 'Hang de woordkaarten een week op.'] },
  'G2-650': { fn: hoedenk, short: 'vertellen hoe je een woord schrijft', aim: 'Het kind kiest wat helpt bij een woord en legt dat uit.', hint: ['Denk zelf één keer hardop na bij een woord op het bord.', 'Laat het kind de zin afmaken: ik schrijf …, want …', 'Bewaar de lastige woorden voor het volgende maatjesdictee.'] },
  'G2-891': { fn: doffe, short: 'woorden op el, er en en', aim: 'Het kind schrijft de doffe e in woorden als sleutel, ladder en molen.', hint: ['Klap het woord en zeg het laatste stukje overdreven.', 'Laat het kind het laatste stukje in één kleur schrijven.', 'Zoek in het leesboek nog vijf woorden met en aan het eind.'] },
};
const build = (id, args, ctx) => K.buildPage(id.toLowerCase().replace('-', ''), PAGES[id], args, ctx);
module.exports = { PAGES, build, volgorde, kaarten, lid, PUNT, HULP };
