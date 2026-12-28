/**
 * _da-lit-1-sider-f.js: Danish 1. klasse pages of June: remser, riddles, reading bingo, a poem by heart, a card and the summer
 * party (Batch da-lit-1, Daily Teaching System, 2026-12-28). Texts: data/literacy/da-lit-1-leg.js. Page forms after the accepted
 * Finnish pages, words and rules Danish.
 */
'use strict';
const D = require('./_da-lit-1-deler.js'), Z = require('./_fi-lit-1-merkit.js');
const { X, P, W, T, H2, pc, rowCard, wpick, ppick, textCard, quiz, ring, mix, face, sjekk, start } = D;
const N = require('../../../data/literacy/da-lit-1-leg.js');
P['nøgle'] = P['nøgle'] || { p: 'around the house/key', g: '', n: 99 };
const third = (W - 16) / 3, step = X.vuoro;
const rings = (n, s = 34) => Array.from({ length: n }, () => ring(s)).join('');
const box = (w, h, lab = '') => `<div data-lc-open="1" style="display:flex">${X.K.drawBox(w, h, lab)}</div>`;
const key = (s) => X.pushKey(`${X.page().sec + 1}a`, s);
const foer = (l) => X.firstTogether(l.flat(3).filter((x) => typeof x === 'string'), ['kl']);
const spm = (rng, q, o = {}) => quiz(rng, q, { fs: 18, qs: 18, h: 74, oh: 32, gap: 6, ...o });

/* ================================================================ G1-002: counting-out rhymes */
const beats = (R) => R.l.join('').split('*').length - 1;
/** a line of the rhyme with a mark under each beat: ring = a circle to colour, dot = a small dot, '' = nothing */
const linje = (l, mark, fs) => `<div data-dk-box style="display:flex;gap:0;align-items:flex-end">${l.split('*').map((s) => (s ? `<span class="no-t" data-dk-box style="display:inline-flex;flex-direction:column;align-items:flex-start;gap:3px;font-size:${fs}px;line-height:${fs + 5}px;padding-right:${/ $/.test(s) ? 9 : 0}px">${X.esc(s.trim())}${mark === 'ring' ? ring(19) : mark === 'dot' ? `<span style="display:block;width:8px;height:8px;border-radius:50%;background:${T.coral}"></span>` : ''}</span>` : '')).join('')}</div>`;
const remseKort = (R, mark, w, fs = 21) => X.cream(X.col(`<span class="no-t" data-dk-box data-no-title="1" style="font-size:19px;line-height:25px;color:${T.teal}">${X.esc(R.t)}</span>` + R.l.map((l) => linje(l, mark, fs)).join(''), 7), w, 44 + R.l.length * (fs + (mark === 'ring' ? 36 : mark ? 25 : 14)), 'padding:0 16px;', ' data-no-text="1"');
const STJERNE = `<svg width="22" height="22" viewBox="0 0 24 24"><path d="M12 1.8 L15.1 8.6 L22.4 9.4 L16.9 14.3 L18.5 21.6 L12 17.8 L5.5 21.6 L7.1 14.3 L1.6 9.4 L8.9 8.6 Z" fill="${T.coral}"/></svg>`;
/** animals in a ring: the star shows who is number one, the arrow which way to count */
function rundkreds(names, R, w, hh, sz) {
  const n = names.length, cx = w / 2, cy = hh / 2, rx = w / 2 - sz / 2 - 16, ry = hh / 2 - sz / 2 - 8, at = names.map((_, i) => { const a = -Math.PI / 2 + i * 2 * Math.PI / n; return [cx + rx * Math.cos(a), cy + ry * Math.sin(a)]; }), k = (beats(R) - 1) % n;
  const arc = `<svg width="${w}" height="${hh}" style="position:absolute;left:0;top:0"><path d="M${cx + 10} ${cy - 26} A34 26 0 0 1 ${cx + 30} ${cy + 14}" fill="none" stroke="${T.coral}" stroke-width="3" stroke-linecap="round"/><path d="M${cx + 24} ${cy + 6} L${cx + 29} ${cy + 17} L${cx + 40} ${cy + 9}" fill="none" stroke="${T.coral}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  return X.open(names[k], `<div data-dk-box data-no-rinki="${n}" style="position:relative;width:${w}px;height:${hh}px">${arc}<div style="position:absolute;left:${at[0][0] - sz / 2 - 24}px;top:${at[0][1] - 11}px">${STJERNE}</div>${at.map(([x, y], i) => `<div style="position:absolute;left:${x - sz / 2}px;top:${y - sz / 2}px">${pc(names[i], sz)}</div>`).join('')}</div>`, `rundkreds:${beats(R)}:${n}`);
}
const RUNDT = ['kat', 'hund', 'bjørn', 'ræv', 'egern', 'kanin', 'pindsvin', 'mus', 'høne', 'får', 'gris', 'ko', 'hest', 'ugle'];
function remser({ level, v }, rng) {
  let h = ''; const src = (R) => { if (R.k) X.note('»Okker gokker« er en gammel remse (ordlyd efter lex.dk). Den siges lidt forskelligt rundt om i landet.'); }, R0 = N.REMSE;
  if (level === 1) {
    const R = X.nth(R0, v), last = R.l[R.l.length - 1], b = last.split('*').length - 1, q = X.place(rng, b, [b - 1, b + 1], (v + 1) % 3); src(R); X.readAloud('Remsen', R.l.map((l) => l.replace(/\*/g, '')).join('\n')); X.readAloud('Klap på hver linje', R.l.map((l) => l.split('*').length - 1).join(', '));
    h += X.sec('Sig remsen, og klap. Farv en ring for hvert klap.', () => remseKort(R, 'ring', W, 24)); h += X.sec('Hvor mange klap er der på den sidste linje? Sæt ring om tallet.', () => X.card(X.pick(q.opts.map(String), q.right, { fs: 24, h: 44, minW: 66, gap: 18, calc: 'klap:' + R.t }), W, 64, 'justify-content:center;'));
    h += X.sec('Brug remsen i en leg. Tegn legen.', () => X.draw('', 120), { grow: true });
  } else if (level === 2) {
    const two = [X.nth(R0.slice(1), v), v % 2 ? R0[0] : X.nth(X.rot(R0.slice(1), 2), v)], who = X.vuoro(RUNDT, 12, v, 'rk'); two.forEach(src); X.readAloud('Remserne', two.map((R) => `${R.t}: ${beats(R)} klap`).join(' · '));
    h += X.sec('Sig remsen. Peg på et dyr for hver prik, og begynd ved stjernen.', () => X.row(two.map((R) => remseKort(R, 'dot', H2, 18)).join(''), 10, 'align-items:stretch'));
    h += X.sec('Hvem slutter remsen på? Sæt ring om dyret i hver rundkreds.', () => (X.names(who), X.row(two.map((R, i) => X.card(rundkreds(who.slice(i * 6, i * 6 + 6), R, H2 - 24, 320, 66), H2, 338, 'justify-content:center;')).join(''), 10)));
    h += X.sec('Tæl ud tre gange med en remse. Farv en ring for hver gang.', () => X.cream(rings(3), W, 54, 'justify-content:center;gap:30px;'));
  } else {
    const R = X.nth(X.rot(R0.slice(1), 3), v), who = X.vuoro(RUNDT, 11, v, 'rk3'); src(R); X.readAloud('Klappene', `${R.l.map((l) => l.replace(/\*/g, '|')).join(' / ')}\nStregen viser, hvor der er et klap: ${beats(R)} klap i alt.`);
    h += X.sec('Sig remsen, og klap. Hvor mange klap er der i alt? Skriv tallet.', () => X.row(remseKort(R, '', W - 130, 21) + X.card(X.ans(beats(R), { w: 64, h: 52, calc: 'klapialt:' + R.t }), 120, 110, 'justify-content:center;'), 10, 'align-items:stretch'));
    h += X.sec('Begynd ved stjernen. Hvem slutter remsen på? Sæt ring om dyret.', () => (X.names(who), X.row([X.card(rundkreds(who.slice(0, 4), R, 250, 214, 62), 274, 232, 'justify-content:center;'), X.card(rundkreds(who.slice(4), R, W - 308, 214, 56), W - 284, 232, 'justify-content:center;')].join(''), 10)));
    h += X.sec('Spørg en voksen om en gammel remse. Skriv den. Hvem lærte dig den?', () => X.lines(2, { h: 56 }) + X.row(`<div style="width:120px">${X.small('Jeg lærte den af')}</div>` + X.lines(1, { w: W - 132, h: 54 }), 12), { gap: 4 });
  }
  X.note('Ordene i en tælleremse behøver ikke betyde noget. Spørg eleverne, hvilke remser de kender, også på andre sprog. Tæl fra den, der står ved stjernen, og gå pilens vej rundt. Skift, hvem der begynder, så er legen fair.');
  return h;
}

/* ================================================================ G1-003: riddles */
function gaader({ level, v }, rng) {
  let h = ''; const GA = N.GAADE;
  if (level === 1) {
    const it = step(GA, 4, v, 'g1'), pos = X.positions(rng, 4, 2); X.readAloud('Læs gåderne to gange', X.rows(it.map((a) => a.k + ' Hvad er jeg?'))); X.names(it.flatMap((a, i) => [a.v, a.w[(v + i) % 3]]));
    h += X.sec('Lyt til gåden. Hvad er det? Sæt ring om billedet.', () => X.grid(it.map((a, i) => X.card(X.row(X.num(i) + ppick(rng, a.v, [a.w[(v + i) % 3]], pos[i], { sz: 98, gap: 18, minW: 128, calc: 'gaade:' + a.k }), 12), H2, 122, 'padding:0 14px;')), 2, 8)); h += X.sec('Hvilken gåde var bedst? Tegn svaret.', () => X.draw('', 100), { grow: true }); h += X.sec('Sig en gåde til andre. Farv en ring for hver gang.', () => X.cream(rings(4), W, 54, 'justify-content:center;gap:28px;'));
  } else if (level === 2) {
    const it = step(GA, 5, v, 'g2'); let r; for (let g = 0; g < 200; g++) { r = mix(rng, [0, 1, 2, 3, 4]); if (!r.some((x, i) => x === i || x === 4 - i)) break; } X.names(r.map((k) => it[k].v)); h += foer(it.map((a) => a.r)) + X.sec('Læs gåden. Sæt streg til det rigtige billede.', () => X.open(it.map((a, i) => `${X.SIGN[i]} – ${a.v}`).join(', '), X.row(X.col(it.map((a, i) => X.card(X.row(X.shape(i) + X.p(a.r, 330, 19, { lh: 26 }), 12), 398, 82, 'padding:0 12px;')).join(''), 8) + `<div style="width:${W - 398 - 120}px"></div>` + X.col(r.map((k) => X.card(pc(it[k].v, 70), 120, 82, 'justify-content:center;')).join(''), 8), 0), 'gaader'));
    h += X.sec('Tegn svaret på din egen gåde. Sig to ting om det til en ven.', () => X.draw('', 90), { grow: true });
  } else {
    const L = step(N.SVAR, 3, v, 'g3').map((w) => GA.find((a) => a.v === w)); h += foer(L.map((a) => a.r));
    h += X.sec('Læs gåden. Skriv svaret: ét bogstav i hver rude.', () => mix(rng, L).map((a, i) => rowCard(i, `<div style="flex:1">${X.p(a.r, 360, 19, { lh: 26 })}</div>` + X.sounds([...a.v], [], { h: 42, w: 42, even: true, calc: 'gaadesvar:' + a.v }), 78, W, 'justify-content:space-between')).join(''), { gap: 7 });
    const two = step(GA.filter((a) => !N.SVAR.includes(a.v)), 2, v, 'g4'), pos = X.positions(rng, 2, 3); X.readAloud('To gåder til at lytte til', X.rows(two.map((a) => a.k + ' Hvad er jeg?'))); X.names(two.flatMap((a) => [a.v, ...a.w.slice(0, 2)]));
    h += X.sec('Lyt til to gåder. Sæt ring om svaret.', () => X.row(two.map((a, i) => X.card(X.row(X.num(i) + ppick(rng, a.v, a.w.slice(0, 2), pos[i], { sz: 64, gap: 8, minW: 80, calc: 'gaade:' + a.k }), 10), H2, 86, 'padding:0 12px;')).join(''), 10));
    h += X.sec('Vælg en ting i klassen. Skriv en gåde: to sætninger om den.', () => X.lines(2, { h: 54 }) + box(W, 84, 'Svaret er hemmeligt: Tegn det her, og fold papiret.'), { gap: 5 });
  }
  X.note('En god gåde har mindst to spor, og alle sporene passer til svaret. Finder en elev et andet svar, så prøv det sammen: Passer det til alle sporene?');
  return h;
}

/* ================================================================ G1-004 */
const boble = (s) => Z.rit(`<path d="M5 7 H35 V26 H20 L12 34 V26 H5 Z" fill="${T.tealSoft}" stroke="${T.ink}" stroke-width="2.4" stroke-linejoin="round"/><text x="20" y="21" text-anchor="middle" font-family="Nunito" font-weight="800" font-size="12" fill="${T.ink}">Hola</text>`, s, s);
const TO = (s, f) => Z.rit(`<circle cx="13" cy="${f ? 11 : 15}" r="${f ? 6 : 5}" ${Z.line}/><path d="M3 35 C4 ${f ? 21 : 25} 22 ${f ? 21 : 25} 23 35" ${Z.line}/><circle cx="28" cy="15" r="5" ${Z.line}/><path d="M22 27 C30 21 37 27 37 35" ${Z.line}/>`, s, s);
const signs = (k, s) => ({ voksen: () => TO(s, true), ven: () => TO(s, false), serie: () => Z.MED.sarjakuva.html(s), lydbog: () => Z.MED['äänikirja'].html(s), sprog: () => boble(s), node: () => Z.signSvg('synge', s), grin: () => face(0, s).replace(' data-lc-open="1"', '') }[k]());
const bingoTegn = (b, s) => (b[1].startsWith('sign:') ? `<div data-dk-box style="line-height:0;flex-shrink:0">${signs(b[1].slice(5), s)}</div>` : b[1].includes('/') ? `<div data-dk-box style="line-height:0;flex-shrink:0">${X.fig(b[1], s)}</div>` : pc(b[1], s));
function bingo({ level, v }) {
  const n = level === 3 ? 16 : 9, c = level === 3 ? 4 : 3, l = X.vuoro(level === 1 ? N.BINGO.slice(0, 13) : N.BINGO, n, v, 'bi' + level); let h = ''; const w = (W - (c - 1) * 8) / c;
  X.readAloud('Ruderne fra venstre mod højre', l.map((b) => b[0]).join(', '));
  const plade = (hh) => (level === 3 ? X.grid(l.map((b) => X.card(X.col(X.row(bingoTegn(b, 40) + ring(28), 0, 'width:100%;justify-content:space-between') + X.small(b[0], w - 24, 'min-height:19px'), 4, 'width:100%'), w, hh, 'padding:0 12px;')), 4, 7) : X.grid(l.map((b) => X.card(X.row(bingoTegn(b, 54) + X.small(b[0], w - 126) + ring(30), 8, 'width:100%;justify-content:space-between'), w, hh, 'padding:0 8px;')), c, 7));
  if (level === 1) { h += X.sec('Hvor og hvordan læste eller lyttede du? Farv tre ringe om ugen.', () => plade(96)); h += X.sec('Tegn en bog, du læste eller lyttede til.', () => X.draw('', 240), { grow: true }); } else if (level === 2) {
    h += X.sec('Hvor og hvordan læste eller lyttede du? Farv ringen.', () => plade(92)); h += X.sec('Skriv titlen på tre bøger. Skriv af fra forsiden.', () => X.lines(3, { h: 60 }), { gap: 5 }); h += X.sec('Hvilken rude var den sjoveste? Tegn.', () => X.draw('', 110), { grow: true });
  } else { h += X.sec('Hvor og hvordan læste eller lyttede du? Farv ringen.', () => plade(94)); h += X.sec('Skriv titlen på to bøger, og hvad du kunne lide. En voksen må hjælpe.', () => [1, 2].map(() => X.row(`<div style="width:100px">${X.small('Titel')}</div>` + X.lines(1, { w: W - 112, h: 50 }), 12) + X.row(`<div style="width:100px">${X.small('Det var godt')}</div>` + X.lines(1, { w: W - 112, h: 50 }), 12)).join(''), { gap: 5 }); }
  X.note('Al læsning tæller: at lytte, at se på billeder, tegneserier, opskrifter og alle sprog. Der er ingen vinder og ingen præmie, og siderne tælles ikke. Giv pladen med hjem i cirka en måned, og giv også tid til at læse i skolen, så alle får farvet ruder.');
  return h;
}

/* ================================================================ G1-692: a poem by heart */
const TAVLE = [['læs', 'auki'], ['dæk til', 'kiinni'], ['husk', 'kuka'], ['sig det højt', null]];
function udenad({ level, v }, rng) {
  const R = X.nth(N.DIGT, v); let h = X.sec(level === 3 ? 'Læs digtet sammen. Læg så hånden over det.' : 'Lyt til digtet. Sig det sammen, én linje ad gangen.', () => textCard(R.l, { t: R.t, fs: level === 1 ? 23 : 20, sz: 0, read: false }));
  X.readAloud(R.t, R.l.join('\n')); X.readAloud('Bevægelser, én til hver linje', R.goer); const oev = (n) => X.sec('Læs, dæk til, husk, og sig det højt. Farv en ring, hver gang du har øvet.', () => X.row(TAVLE.map(([s, k]) => X.cream(X.col(X.row((k ? Z.TEGN[k] : Z.signSvg('spille teater', 38)) + X.small(s), 8) + X.row(rings(n, 26), 8), 6, 'align-items:center'), (W - 24) / 4, 92, 'justify-content:center;')).join(''), 8));
  const sidste = (s) => s.replace(/[,.!?«»]+$/, '');
  if (level === 1) {
    const no = X.vuoro(['bil', 'æble', 'båd', 'lampe', 'and', 'sko', 'bog', 'blomst'], 6 - R.k.length, v, 'nej'), l = X.unpat(rng, R.k.concat(no), (w) => R.k.includes(w)); X.names(l); h += X.sec('Hvad er med i digtet? Sæt ring om billederne.', () => X.multi(l.map((w) => ({ html: pc(w, 74), text: w, right: R.k.includes(w) })), { h: 88, minW: 98, pad: 2, wrap: false, calc: 'digt:' + R.t, style: `width:${W}px` }));
    h += oev(3); h += X.sec('Tegn et billede, der hjælper dig med at huske digtet.', () => X.draw('', 130), { grow: true });
  } else if (level === 2) {
    const last = R.l.map((s) => sidste(s).split(' ').pop()), it = [0, 1, 2, 3], pos = X.positions(rng, 4, 3), rs = it.map((i) => ({ r: last[i], w: X.deal(last.filter((x, j) => j !== i), 2, v + i, 'lw'), a: sidste(R.l[i]).split(' ').slice(0, -1).join(' ') + ' …' }));
    X.readAloud('Læs begyndelsen af linjen og de tre ord', X.rows(rs.map((q, i) => { const o = X.place(rng, q.r, q.w, pos[i]).opts; q.o = o; return `${q.a} ${o.join(', ')}`; }))); h += X.sec('Dæk digtet til. Hvad er det sidste ord i linjen? Sæt ring om det.', () => rs.map((q, i) => rowCard(i, `<div style="width:290px">${X.t(q.a, 18, { read: false })}</div>` + X.pick(q.o, q.o.indexOf(q.r), { read: false, fs: 18, h: 34, minW: 84, pad: 9, gap: 8, calc: 'linjeslut:' + q.a }), 46)).join(''), { gap: 6 });
    h += oev(3); h += X.sec('Tegn et lille billede til hver linje. Det hjælper dig med at huske.', () => X.row([1, 2, 3, 4].map((n) => box((W - 24) / 4, 96, String(n))).join(''), 8));
  } else {
    const r = (() => { let q; let g = 0; do q = mix(rng, [0, 1, 2, 3]); while ((q.filter((x, i) => x === i).length > 1 || q.every((x, i) => x === 3 - i)) && g++ < 99); return q; })(); X.readAloud('Linjerne er blandet', X.rows(r.map((k) => R.l[k])));
    h += X.sec('Hold hånden over digtet. Hvilken rækkefølge har linjerne? Skriv 1, 2, 3 og 4.', () => r.map((k, i) => rowCard(i, `<div style="flex:1">${X.t(R.l[k], 19, { read: false })}</div>` + X.ans(k + 1, { w: 46, h: 38, calc: 'digtlinje:' + R.l[k] }), 50)).join(''), { gap: 6 });
    h += X.sec('Skriv én linje, du kan huske.', () => X.lines(1, { h: 60 })); const MAADE = ['hviskende', 'langsomt', 'glad', 'med høj stemme', 'som et dyr', 'med bevægelser']; X.readAloud('Ordene i ruderne', X.rot(MAADE, v).join(', ')); h += X.sec('Hvordan vil du sige digtet for andre? Farv en eller to ringe.', () => X.grid(X.rot(MAADE, v).map((s) => X.cream(X.row(ring(28) + X.small(s), 10), third, 46, 'padding:0 14px;')), 3, 7));
  }
  X.note('Digtet er skrevet til denne side. Øv et par minutter om dagen i en uge. Eleven må sige digtet for hele klassen, for en ven eller for læreren alene, og en ven må hviske, hvis et ord er glemt.');
  return h;
}

/* ================================================================ G1-006 a card */
function kort({ level, v }, rng) {
  let h = ''; const l = X.vuoro(N.HILSEN, 3, v, 'hi'), G = X.nth(N.HILSEN, v), wr = (x, i) => [x[3][(v + i) % 2]], eks = (x) => `for eksempel: Kære Freja! ${x[0]} ${N.LINJE[x[0]]} Hilsen Emil`;
  X.note('Eleven vælger selv, hvem kortet er til: en ven, en nabo, en voksen derhjemme eller en på skolen. Ikke alle holder de samme fester; »God sommerferie!« passer til alle.');
  if (level === 1) {
    const pos = X.positions(rng, 3, 2); X.names(l.map((x) => x[1])); h += foer(l.map((x, i) => [x[0], wr(x, i)])) + X.sec('Hvad passer til kortet? Sæt ring om det.', () => l.map((x, i) => rowCard(i, pc(x[1], 78) + wpick(rng, x[0], wr(x, i), pos[i], { fs: 19, h: 40, minW: 200, gap: 16, calc: 'kort:' + x[1] }), 94)).join(''), { gap: 7 }); h += X.sec('Hvem vil du give et kort? Skriv navnet.', () => X.lines(1, { h: 60 })); h += X.sec('Tegn kortets billede. Skriv en hilsen under det.', () => X.draw('', 118) + X.lines(1, { h: 56 }), { gap: 6, grow: true });
  } else if (level === 2) {
    const pos = X.positions(rng, 3, 2); h += foer(l.map((x, i) => [x[0], x[2], wr(x, i)])) + X.sec('Hvad skriver du på kortet? Sæt ring om det.', () => l.map((x, i) => X.card(X.col(X.row(X.num(i) + X.t(x[2], 18), 10) + `<div style="padding-left:28px">${wpick(rng, x[0], wr(x, i), pos[i], { fs: 19, h: 40, minW: 200, gap: 16, calc: 'anledning:' + x[2] })}</div>`, 7), W, 92, 'padding:0 12px;')).join(''), { gap: 6 }); key(eks(G)); h += X.sec('Skriv et kort: en hilsen, en sætning og dit navn.', () => X.card(X.col(start('Kære', { h: 53, w: W - 38 }) + X.lines(2, { w: W - 38, h: 53 }) + start('Hilsen', { h: 53, w: W - 38 }), 4), W, 240, 'justify-content:center;padding:0 18px;'));
  } else {
    const [a, b] = X.nth([[0, 1], [2, 3], [4, 5], [1, 3], [0, 4]], v).map((i) => N.HILSEN[i]); h += foer([a[2], b[2]]); [a, b].forEach((x) => { key(eks(x)); h += X.sec(`${x[2]} Skriv et kort.`, () => X.lines(3, { h: 54 }), { gap: 3 }); }); key('navn; vej og nummer; postnummer og by'); h += X.sec('Hvem skal have kortet? Skriv adressen på kuverten.', () => X.card(X.row(X.col(['navn', 'vej og nummer', 'postnummer og by'].map((s) => X.row(`<div style="width:150px">${X.small(s)}</div>` + X.lines(1, { w: 440, h: 54 }), 8)).join(''), 3), 14), W, 186, 'justify-content:center;padding:0 14px;')); X.note('Et eksempel på en adresse: Freja Holm, Skovvej 4, 4000 Roskilde. En adresse, eleven selv finder på, er god nok til øvelsen. Et kort kan også afleveres i hånden.');
  }
  return h;
}

/* ================================================================ G1-007 the programme of the summer party */
function sommerfest({ level, v }, rng) {
  let h = ''; const PR = X.nth(N.PROGRAM, v), J = X.rot(N.JOB, v), acts = PR.slice(1), low = (s) => s.toLowerCase(), i0 = v % 4, i1 = (v + 1) % 4, i2 = (v + 2) % 3;
  X.note('»kl.« læses »klokken«. Der er en opgave til alle, og ingen skal optræde, hvis de ikke har lyst. Tal først om, hvad klassen gerne vil have med på programmet. Tjek allergier, før I vælger boller og saft.');
  const andre = (w, k) => X.deal(acts.map((x) => low(x[1])).filter((x) => x !== w), 2, v + k, 'an'), tider = (w, k) => X.deal(PR.map((x) => x[0]).filter((x) => x !== w), 2, v + k, 'ti');
  const Q = [[`Hvad sker der ${acts[i0][0]}?`, low(acts[i0][1]), ...andre(low(acts[i0][1]), 0)], [`Hvornår er der ${low(acts[i1][1])}?`, acts[i1][0], ...tider(acts[i1][0], 1)], [`Hvad kommer lige efter ${{ sang: 'sangen', digt: 'digtet', leg: 'legen', 'saft og boller': 'saft og boller' }[low(acts[i2][1])]}?`, low(acts[i2 + 1][1]), ...X.deal(['velkommen', ...acts.map((x) => low(x[1]))].filter((x) => x !== low(acts[i2 + 1][1]) && x !== low(acts[i2][1])), 2, v, 'ef')]];
  const plakat = (fs) => X.cream(X.col(`<span class="no-t" data-dk-box data-no-title="1" style="font-size:22px;line-height:28px;color:${T.teal}">Program til sommerfest</span>` + PR.map(([a, b]) => X.row(`<div style="width:110px">${X.t(a, fs, { read: false })}</div>` + X.t(b, fs), 10)).join(''), 4), W, 44 + PR.length * (fs + 13), 'padding:0 24px;', ' data-no-text="1"');
  const job = (title) => X.sec(title, () => X.grid(J.slice(0, 4).map(([a, b]) => X.card(X.row(ring(28) + `<div style="width:88px">${X.t(a, 19)}</div>` + X.t(b, 17), 10), H2, 46, 'padding:0 12px;')), 2, 6), { gap: 5 });
  if (level === 1) {
    h += foer([PR.map((x) => x[1]), J.slice(0, 4).map((x) => x.slice(0, 2)), Q.slice(0, 2).map((q) => q[0])]) + X.sec('Læs programmet.', () => plakat(19)); h += X.sec('Find svaret i programmet. Sæt ring om det.', () => spm(rng, Q.slice(0, 2), { n: 2 })); h += job('Hvad vil du være? Farv én ring.');
    key('Velkommen til sommerfest!'); h += X.sec('Skriv plakatens tekst af.', () => X.word1('Velkommen til sommerfest!', { h: 54 }), { gap: 4 });
  } else if (level === 2) {
    h += foer([PR.map((x) => x[1]), J.slice(0, 4).map((x) => x[0]), [Q[v % 2], Q[2]].map((q) => q[0])]) + X.sec('Læs programmet. Sæt ring om svaret.', () => plakat(19) + spm(rng, [Q[v % 2], Q[2]], { n: 3 }), { gap: 6 });
    key(`for eksempel: ${J[0][0]}, ${J[0][2]}`); h += X.sec('Hvad vil du være til festen, og hvad skal du bruge?', () => X.cream(J.slice(0, 4).map((x) => X.t(x[0], 18)).join(''), W, 42, 'justify-content:space-around;') + X.row(['jeg er', 'jeg skal bruge'].map((s) => X.col(X.small(s) + X.lines(1, { w: H2, h: 56 }), 2)).join(''), 10), { gap: 5 });
    const nu = X.nth([['Nu kommer et digt.', 'Nu skal vi høre et digt.'], ['Nu kommer en sang.', 'Nu skal vi synge en sang.'], ['Nu kommer en leg.', 'Nu skal vi lege en leg.'], ['Nu er der saft og boller.', 'Nu skal vi spise boller.'], ['Festen er slut.', 'Nu skal vi hjem. Tak for i dag.']], v); key(`for eksempel: ${nu[1]}`); h += X.sec(`Du er vært. ${nu[0]} Skriv, hvad du siger.`, () => start('Nu skal vi', { h: 58 }));
  } else {
    const F = X.nth(N.PUSLE, v), sh = mix(rng, F.n); h += foer([F.v, F.n]) + X.sec('Læs sætningerne. Skriv programmet i den rigtige rækkefølge.', () => X.cream(X.col(F.v.map((s) => X.t(s, 19)).join(''), 3), W, 96, 'padding:0 18px;') + X.cream(sh.map((w) => X.t(w, 19)).join(''), W, 42, 'justify-content:space-around;') + X.grid(F.n.map((s, i) => X.row(X.t(String(i + 1), 22, { read: false }) + X.open(s, X.lines(1, { w: H2 - 30, h: 58, write: s }), 'program:' + (i + 1)), 8)), 2, 5), { gap: 7 }); key('klassens egne navne'); h += X.sec('Hvem gør hvad? Skriv tre navne og tre opgaver.', () => X.lines(3, { h: 56 }), { gap: 4 }); key('for eksempel: Kom til sommerfest fredag kl. 17!'); h += X.sec('Skriv en invitation. Husk dag og klokkeslæt.', () => X.lines(2, { h: 58 }), { gap: 4 });
  }
  return h;
}

const PAGES = {
  'G1-002': { fn: remser, mode: 'remser', short: 'okker gokker og andre tælleremser', stage: 14, aim: 'Eleven siger en remse med rytme, klapper på de tunge slag og tæller ud med den.', hint: 'Sig remsen langsomt første gang, og lad alle klappe med.' },
  'G1-003': { fn: gaader, mode: 'gaader', short: 'gåder', stage: 14, aim: 'Eleven gætter en gåde ved at bruge alle sporene og laver selv en gåde.', hint: 'Spørg efter hvert gæt: Passer det til alt, hvad gåden siger?' },
  'G1-004': { fn: bingo, mode: 'bingo', short: 'læsebingo', stage: 14, aim: 'Eleven læser, ser i og lytter til bøger på mange måder og finder ud af, hvad den selv bedst kan lide.', hint: 'Vis din egen læsebingo: Hvor læste du i denne uge?' },
  'G1-692': { fn: udenad, mode: 'udenad', short: 'lær et digt udenad', stage: 14, aim: 'Eleven lærer et lille digt udenad, linje for linje og med bevægelser, og siger det for andre.', hint: 'Lad eleverne sige hver anden linje, og byt så.' },
  'G1-006': { fn: kort, mode: 'kort', short: 'skriv et kort', stage: 14, aim: 'Eleven vælger en hilsen, der passer, og skriver et kort til nogen.', hint: 'Læg rigtige kort frem, og lad eleverne finde hilsenen, sætningen og navnet.' },
  'G1-007': { fn: sommerfest, mode: 'sommerfest', short: 'program til sommerfesten', stage: 14, aim: 'Eleven læser et program, vælger en opgave til festen og skriver sin egen tekst.', hint: 'Hæng programmet op i klassen, og ret det sammen, når planen bliver ændret.' },
};
module.exports = { PAGES, build: D.builder(PAGES), B: N, beats };
