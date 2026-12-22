/**
 * _no-lit-2-sider-e.js: Norwegian 2. trinn: the sj and the kj sound (G2-719, G2-720, G2-721, G2-723), poems (G2-768, G2-674, G2-675),
 * speech and writing (G2-729), dialects (G2-182) and nynorsk (G2-183). Words, poems and texts: data/literacy/no-lit-2-lyd.js.
 */
'use strict';
const D = require('./_no-lit-2-deler.js');
const { X, W, T, esc, H2, P, pc, ppick, third, fourth, step, fri, tekst, bank, hode, kolonner, velg, hull, hullskriv, farge, rett, felt, linje, huskeliste, rowCard, wpick, svgBox, sjekk, mix } = D;
const KA = require('../dk-social-k-art.js');
const B = require('../../../data/literacy/no-lit-2-lyd.js');
const { hulord } = require('./_no-lit-2-sider-b.js');
const abc = (a) => a.slice().sort((x, y) => x.localeCompare(y, 'no'));
const co = (w, k) => `<span style="${D.RM}">${esc(w.slice(0, k))}</span>${esc(w.slice(k))}`;

/* ================================================================ G2-719 */
const MOD = { k: ['katt', 'kylling'], g: ['gås', 'gi'], sk: ['sko', 'ski'] };
function nylyd({ level, v }, rng) {
  const KS = ['k', 'g', 'sk'], ny = (w) => KS.some((k) => B.NY[k].includes(w)), kOf = (w) => (/^sk/.test(w) ? 'sk' : w[0]); let h = '';
  const regel = () => X.row(KS.map((k) => X.cream(X.row(X.t(MOD[k][0], 20, { html: co(MOD[k][0], k.length) }) + D.arrow + X.t(MOD[k][1], 20, { html: co(MOD[k][1], k.length) }) + (P[MOD[k][1]] ? pc(MOD[k][1], 40) : ''), 5), third, 54, 'justify-content:center;padding:0 4px;')).join(''), 8);
  if (level === 1) {
    h += X.sec('Foran i og y får k, g og sk en ny lyd. Si ordene.', regel);
    h += X.sec('Hører du lyden i katt eller lyden i kylling? Sett ring.', () => { const it = X.unpat(rng, step(B.NY.k.filter((w) => P[w] && w !== 'kino'), v, 3, 1, 'n1').concat(step(B.VANLIG.k.filter((w) => P[w]), v, 3, 1, 'n2')), ny), pos = X.positions(rng, 6, 2); X.names(it); return X.grid(it.map((w, i) => X.card(X.row(pc(w, 48) + X.t(w, 19) + '<span style="flex:1"></span>' + ppick(rng, ny(w) ? 'kylling' : 'katt', [ny(w) ? 'katt' : 'kylling'], pos[i], { sz: 40, gap: 6, minW: 46, calc: 'nylyd:' + w }), 8), H2, 60, 'padding:0 10px;')), 2, 6); });
    h += X.sec('Hører du lyden i sko eller lyden i ski? Sett ring.', () => { const it = X.unpat(rng, step(['sky', 'skip', 'skinke'], v, 2, 1, 'n3').concat(step(['skog', 'skap'], v, 2, 1, 'n4')), ny), pos = X.positions(rng, 4, 2); X.names(it); return X.grid(it.map((w, i) => X.card(X.row(pc(w, 48) + X.t(w, 19) + '<span style="flex:1"></span>' + ppick(rng, ny(w) ? 'ski' : 'sko', [ny(w) ? 'sko' : 'ski'], pos[i], { sz: 40, gap: 6, minW: 46, calc: 'nylyd:' + w }), 8), H2, 60, 'padding:0 10px;')), 2, 6); });
    h += X.sec('Fargelegg bokstaven rett etter k, g og sk.', () => farge([X.nth(['kino', 'kiste', 'kyss'], v), X.nth(['gift', 'gikk', 'gyllen'], v), X.nth(['skilt', 'skyve', 'skinne'], v), X.nth(['gave', 'kost', 'skole'], v)].map((w) => [w, w[kOf(w).length]]), { cols: 4, h: 54, fs: 24 }));
    h += X.sec('Skriv et ord der k har ny lyd.', () => X.lines(1, { h: 54 }));
  } else if (level === 2) {
    const a = KS.flatMap((k, i) => step(B.NY[k], v, i ? (i === 1 ? 1 : 2) : 2, 1, 'n5' + k)), b = KS.flatMap((k, i) => step(B.VANLIG[k].filter((w) => w !== X.nth(['skog', 'skap'], v)), v, i === 1 ? 1 : 2, 1, 'n6' + k)), it = X.unpat(rng, a.concat(b), ny);
    h += X.sec('Les ordene. Hvilken lyd har k, g og sk?', () => X.grid(it.map((w) => X.cream(X.t(w, 20), (W - 32) / 5, 40, 'justify-content:center;')), 5, 6));
    h += X.sec('Skriv ordene på riktig plass.', () => kolonner([['lyden i katt, gås, sko', it.filter((w) => !ny(w))], ['lyden i kylling, gi, ski', it.filter(ny)]], 5, { h: 51 }));
    h += X.sec('Hva mangler? Skriv k, g eller sk.', () => { const ut = (l) => X.nth(l.filter((w) => !it.includes(w)), v), q = [ut(['kirke', 'kikkert', 'kirsebær', 'kinn']), ut(['skip', 'sky', 'skinke']), ut(['gulrot', 'gutt']), ut(['skog', 'skap']), ut(['kake', 'kam', 'kopp', 'ku']), ut(['gaffel', 'gave'])]; const o = mix(rng, q); X.names(o); return X.grid(o.map((w) => { const k = kOf(w); return X.card(X.row(pc(w, 48) + hulord('_' + w.slice(k.length), k, { fs: 22, w: 48 }), 8), third, 62, 'padding:0 8px;'); }), 3, 6); });
    h += X.sec('Skriv en setning med to av ordene.', () => X.lines(1, { h: 54 }));
  } else {
    const q = step(B.NYSETN, v, 4, 2, 'n7'), d = [X.nth(['kikke', 'kyst', 'kysse', 'kilde'], v), X.nth(['skole', 'skatt', 'skål', 'skap', 'skuldre'], v), X.nth(['gikk', 'gynge', 'gitt', 'gyllen'], v), X.nth(['skitt', 'skyve', 'skitten', 'skygge'], v)];
    h += X.sec('Fortell regelen til en venn. Skriv to ord til som følger den.', () => X.row([['kylling', 1], ['kinn', 1], ['ski', 2], ['sky', 2]].map(([w, k]) => X.row(pc(w, 42) + X.t(w, 18, { html: co(w, k) }), 5)).join(''), 26) + X.row(X.lines(1, { w: H2, h: 54 }) + X.lines(1, { w: H2, h: 54 }), 10), { gap: 5 }); X.pushKey(`${X.page().sec}a`, 'k, g og sk får ny lyd foran i og y. Ord til er for eksempel kiste, gynge og skitt.');
    h += X.sec('Skriv ordet som mangler.', () => bank(abc(q.map((x) => x[1]).concat([X.nth(['kiste', 'gutt', 'skinke', 'kikkert', 'skuffe'], v)]))) + hullskriv(q, { calc: 'nysetn', h: 54, lw: 150 }), { gap: 6 });
    h += X.sec('Læreren leser fire ord. Skriv dem.', () => X.grid(d.map((w, i) => X.row(X.num(i) + X.open(w, X.lines(1, { w: H2 - 34, h: 52, write: w }), 'diktat:' + w), 8)), 2, 4));
    X.readAloud('Les hvert ord to ganger, og si det i en setning', d.map((w, i) => `${i + 1}. ${w}`).join('\n'));
  }
  X.note('Regelen gjelder k, g og sk foran i og y. I geit har g også j-lyd, og i skøyter har sk også ny lyd: Det er foran ei og øy. Foran andre vokaler er lyden vanlig: kø, gate, skog. «Gøy» har også vanlig g. Noen lånord følger ikke regelen: gitar, skippertak. Uttalen varierer: Noen sier hard g i «gi» og «gift», og det er riktig dialekt.');
  return h;
}

/* ================================================================ G2-720, G2-721 */
const SIDE = {
  sj: { K: ['sj', 'skj', 'sk'], T: B.SJ, L: B.SJLES, F: B.SJFEIL, S: B.SJSETN, hv: ['sjiraff', 'skje', 'ski'], husk: ['stjerne', 'st'], ny: 'sj-lyden', wr: (w, k) => ['sj', 'skj', 'sk'].filter((x) => x !== k), sp: 'sj, skj eller sk' },
  kj: { K: ['kj', 'k', 'tj'], T: B.KJ, L: B.KJLES, F: B.KJFEIL, S: B.KJSETN, hv: ['kjole', 'kylling', 'tjue'], husk: ['tjern', 'tj'], ny: 'kj-lyden', wr: (w, k) => ['kj', 'k', 'tj'].filter((x) => x !== k), sp: 'kj, k eller tj' },
};
const tall20 = (s) => `<span class="no-t" data-dk-box style="font-size:${s}px;line-height:${s + 6}px;color:${T.teal}">20</span>`;
const bilde = (w, sz) => (w === 'tjue' ? tall20(Math.round(sz * 0.62)) : w === 'tjern' ? X.fig(P.innsjø.p, sz) : pc(w, sz));
function lydside(key) {
  const M = SIDE[key];
  return ({ level, v }, rng) => {
    const of = (w) => M.K.find((k) => (M.T[k] || []).includes(w) || M.L[k].includes(w)) || M.K.find((k) => w.startsWith(k)); let h = '';
    const topp = () => X.row(M.K.map((k, i) => X.cream(X.row(X.t(k, 27, { style: `color:${T.coral}` }) + bilde(M.hv[i], 46) + X.t(M.hv[i], 19), 9), third, 56, 'justify-content:center;')).join(''), 8);
    if (level === 1) {
      const it = X.unpat(rng, key === 'sj' ? step(M.T.sj.filter((w) => w !== 'sjiraff'), v, 2, 1, 'q1').concat(step(M.T.skj.filter((w) => w !== 'skje'), v, 2, 1, 'q2'), step(M.T.sk, v, 2, 1, 'q3')) : step(M.T.kj.filter((w) => w !== 'kjole'), v, 3, 1, 'q1').concat(step(M.T.k.filter((w) => w !== 'kylling'), v, 2, 1, 'q2'), ['tjern']), (w) => of(w) === M.K[0]), pos = X.positions(rng, 6, 3);
      h += X.sec(`Tre måter å skrive ${M.ny} på. Si ordene.`, topp);
      h += X.sec(`Hva mangler: ${M.sp}? Sett ring rundt.`, () => { X.names(it); return it.map((w, i) => rowCard(i, bilde(w, 50) + X.t('__' + w.slice(of(w).length), 24, { read: false }) + '<span style="flex:1"></span>' + wpick(rng, of(w), M.wr(w, of(w)), pos[i], { fs: 21, h: 38, minW: 56, read: false, calc: 'lydst:' + w }), 57)).join(''); }, { gap: 6 });
      h += X.sec('Skriv to av ordene ferdig.', () => X.row(it.slice(0, 2).map((w) => X.card(X.row(bilde(w, 48) + X.open(w, X.lines(1, { w: H2 - 86, h: 50, write: w }), 'skriv:' + w), 10), H2, 66, 'padding:0 12px;')).join(''), 10));
      if (key === 'sj') h += X.sec('Et ord å huske: Her er det stj. Skriv ordet.', () => X.row(X.cream(X.row(pc('stjerne', 40) + X.t('stjerne', 22, { html: co('stjerne', 3) }), 10), third, 56, 'justify-content:center;') + X.lines(1, { w: W - third - 10, h: 54 }), 10));
      else h += X.sec('Dekk til oppgave 1. Skriv tallordet for 20.', () => X.row(X.cream(tall20(28), 90, 56, 'justify-content:center;') + X.open('tjue', X.lines(1, { w: W - 100, h: 54, write: 'tjue' }), 'skriv:tjue'), 10));
    } else if (level === 2) {
      const it = X.unpat(rng, step(M.T[M.K[0]], v, 3, 1, 'q4').concat(step(M.T[M.K[1]], v, 3, 1, 'q5'), key === 'sj' ? step(M.T.sk, v, 2, 1, 'q6') : ['tjern', 'tjue']), (w) => of(w) === M.K[0]);
      h += X.sec(`Hva mangler? Skriv ${M.sp}.`, () => { X.names(it); return X.grid(it.map((w) => X.card(X.row(bilde(w, 54) + hulord('_' + w.slice(of(w).length), of(w), { fs: 23 }), 12), H2, 66, 'padding:0 14px;')), 2, 7); });
      h += X.sec('Skriv ordet som mangler.', () => { const S = [...new Set(fri(step(M.S, v, 7, 3, 'q7'), it).concat(fri(M.S, it)))], q = S.slice(0, 3); return bank(abc(q.map((x) => x[1]).concat([S[3][1]]))) + hullskriv(q, { calc: 'lydsetn', h: 54, lw: 170 }); }, { gap: 6 });
      h += X.sec(`Skriv en setning med to ord som har ${M.ny}.`, () => X.lines(1, { h: 54 }));
    } else {
      const d = M.K.flatMap((k) => step(M.L[k], v, 2, 1, 'q8' + k)), o = mix(rng, d);
      h += X.sec('Læreren leser seks ord. Skriv dem på riktig plass.', () => kolonner(M.K.map((k) => [k, d.filter((w) => of(w) === k)]), 2, { h: 53 }));
      X.readAloud('Les hvert ord to ganger, og si det i en setning', o.map((w, i) => `${i + 1}. ${w}`).join('\n'));
      h += X.sec('Her er ordene skrevet feil. Skriv dem riktig.', () => rett(step(M.F, v, 4, 2, 'q9'), { bw: 118 }));
      h += X.sec('Skriv ordet som mangler.', () => hullskriv(step(M.S, v, 2, 3, 'qa'), { calc: 'lydsetn', h: 54, lw: 180 }) + X.small(`Alle ordene har ${M.ny}.`), { gap: 6 });
      h += X.sec(`Lag en tullete setning med tre ord som har ${M.ny}.`, () => X.lines(2, { h: 54 }));
    }
    X.note(key === 'sj' ? 'Foran i, y og øy skriver vi oftest sk: ski, sky, skøyter. Ellers er skj vanligst, og ord med sj må vi huske: sjø, sjelden, sjokolade. «Rs» høres også som sj på Østlandet (norsk, vers), men det er ikke med her. «Skjørt» og «skjorte» sies med sj-lyd i de fleste dialekter.' : 'Foran i og y skriver vi nesten alltid k: kino, kylling. Ellers skriver vi kj: kjole, kjøre. Bare noen få ord har tj: tjue, tjern, tjære, tjene. Mange barn sier kj og sj likt. Det er ikke feil, men de trenger å huske skrivemåten: «kj-ord» på en egen vegg hjelper.');
    return h;
  };
}

/* ================================================================ G2-723 */
function sjkj({ level, v }, rng) {
  const ut = (l) => l.filter((x) => level > 1 || !['kjeks', 'skje'].includes(x[0])), kj = step(ut(B.SKORD.kj), v, 4, 2, 'z1'), sj = step(ut(B.SKORD.sj), v, 4, 2, 'z2'), nK = kj.map((x) => x[0]), st = (w) => kj.concat(sj).find((x) => x[0] === w)[1]; let h = '';
  const topp = () => X.row([['kj, tj, k foran i og y', 'kjeks', 'kj'], ['skj, sj, sk foran i og y', 'skje', 'sj']].map(([s, w]) => X.cream(X.row(pc(w, 44) + X.t(s, 18.5, { style: `color:${T.teal}` }), 10), H2, 56, 'justify-content:center;')).join(''), 10), par = step(B.SKPAR, v, level === 1 ? 2 : 3, 1, 'z3');
  const setn = (n) => { const l = []; par.slice(0, n).forEach((p) => { l.push([p[2], p[0], [p[1]]]); l.push([p[3], p[1], [p[0]]]); }); return l; };
  if (level === 1) {
    const it = X.unpat(rng, kj.concat(sj).map((x) => x[0]), (w) => nK.includes(w)), pos = X.positions(rng, 8, 2);
    h += X.sec('Se på bokstavene. De viser hvilken lyd det er.', topp);
    h += X.sec('Er det et kj-ord eller et sj-ord? Sett ring rundt.', () => { X.names(it); return X.grid(it.map((w) => X.card(X.row(bilde(w, 48) + X.t(w, 19, { html: co(w, st(w).length) }) + '<span style="flex:1"></span>' + X.pick(['kj', 'sj'], nK.includes(w) ? 0 : 1, { fs: 18, h: 34, minW: 40, gap: 6, calc: 'sjkj:' + w }), 8), H2, 58, 'padding:0 10px;')), 2, 6); });
    h += X.sec('Hvilket ord passer? Sett ring rundt det.', () => hull(rng, setn(2).slice(0, 3), { calc: 'skpar', h: 50, w: 360, ofs: 18, minW: 74 }), { gap: 6 });
    h += X.sec('Skriv ett kj-ord og ett sj-ord.', () => X.row(['kj', 'sj'].map((k) => linje(k, { w: H2, lw: 42, h: 54 })).join(''), 10));
  } else if (level === 2) {
    const it = X.unpat(rng, kj.concat(sj).map((x) => x[0]), (w) => nK.includes(w));
    h += X.sec('Les ordene. Se på bokstavene i starten.', () => X.grid(it.map((w) => X.cream(X.t(w, 20), fourth, 42, 'justify-content:center;')), 4, 6));
    h += X.sec('Skriv ordene på riktig plass.', () => kolonner([['kj-lyd', nK], ['sj-lyd', sj.map((x) => x[0])]], 4, { h: 52 }));
    h += X.sec('Ordene ligner. Hvilket passer? Sett ring rundt.', () => hull(rng, setn(3).filter((_, i) => i % 2 === (v + (i >> 1)) % 2), { calc: 'skpar', h: 50, w: 360, ofs: 18, minW: 74 }), { gap: 6 });
  } else {
    h += X.sec('Ordene ligner. Skriv det som passer.', () => X.row(par.map((p) => X.cream(X.t(`${p[0]}   ${p[1]}`.replace('   ', ' – '), 19), third, 42, 'justify-content:center;')).join(''), 8) + hullskriv(X.unpat(rng, setn(3).slice(0, 5), (x) => par.some((p) => p[0] === x[1])), { calc: 'skpar', h: 54, lw: 160 }), { gap: 6 });
    h += X.sec('Her er ordene skrevet feil. Skriv dem riktig.', () => rett(step(fri(B.KJFEIL, par), v, 2, 2, 'z4').concat(step(fri(B.SJFEIL, par), v, 2, 2, 'z5')), { bw: 118 }));
    h += X.sec('Skriv to setninger. Bruk begge ordene i et par.', () => X.lines(2, { h: 54 }));
  }
  X.note('Mange barn og voksne sier kj og sj likt. Det er ikke uttalefeil, så rett ikke på uttalen. Siden bygger på bokstavene: Eleven ser på starten av ordet og husker skrivemåten.');
  return h;
}

/* ================================================================ G2-768 */
const lin = (d, n = 3) => d.v.slice(0, n).flatMap((x) => x.concat([d.ref]));
function klang({ level, v }, rng) {
  const d = X.nth(B.KLANG, v), n = level === 1 ? 2 : 3, fire = level === 2 && v % 4 === 3; let h = '';
  const vers = (s, i) => X.cream(X.col(s.concat([d.ref]).map((l) => X.t(l, 19, { style: 'line-height:27px' })).join(''), 0), W, 92, 'padding:0 18px;', ' data-no-text="1"');
  h += X.sec(`Les diktet høyt, og klapp takten: ${d.t}`, () => X.row(X.col(d.v.slice(0, n).map((s, i) => X.cream(X.col((fire && !i ? [d.ref] : []).concat(s, [d.ref]).map((l) => X.t(l, 19, { style: 'line-height:27px' })).join(''), 0), W - 126, fire && !i ? 116 : 92, 'padding:0 18px;', ' data-no-text="1"')).join(''), 6) + pc(d.p, 110), 14));
  if (level === 1) {
    h += X.sec('Hvilket ord rimer? Sett ring rundt det.', () => { const pos = X.positions(rng, 2, 3); return d.rim.slice(0, 2).map(([a, b], i) => rowCard(i, X.t(a, 21) + '<span style="flex:1"></span>' + wpick(rng, b, step(d.feil, v + i, 2, 1, 'k' + i), pos[i], { fs: 19, h: 36, minW: 76, calc: 'rim:' + a }), 54)).join(''); }, { gap: 6 });
    h += X.sec('En linje kommer igjen. Skriv den.', () => X.open(d.ref, X.lines(1, { h: 54, write: d.ref }), 'ref:' + d.t));
    h += X.sec('Tegn det du ser når du hører diktet.', () => X.draw('', 130), { grow: true });
  } else if (level === 2) {
    h += X.sec('Skriv ordet som rimer.', () => X.row(d.rim.map(([a, b]) => X.card(X.col(X.t(a, 20) + X.open(b, X.lines(1, { w: third - 28, h: 50, write: b }), 'rim:' + a), 2, 'align-items:center'), third, 86, 'justify-content:center;')).join(''), 8));
    if (v % 2) h += X.sec('Hvor mange ganger står denne linja i diktet?', () => X.row(X.cream(X.t(d.ref, 19), W - 90, 48, 'padding:0 16px;') + X.ans(fire ? 4 : 3, { w: 60, h: 44, calc: 'ganger:' + d.t }), 12));
    else h += X.sec('Tell linjene fra toppen. I hvilke linjer står den?', () => X.row(X.cream(X.t(d.ref, 19), W - 218, 48, 'padding:0 16px;') + [3, 6, 9].map((x, i) => X.ans(x, { w: 56, h: 44, calc: `reflinje:${d.t}:${i}` })).join(''), 12));
    h += X.sec('Lag en ny linje som kunne komme igjen.', () => X.lines(1, { h: fire ? 46 : 54 }));
    h += X.sec('Les for en venn. Hvordan skal det høres ut?', () => sjekk(['sterkt', 'svakt', 'fort', 'sakte'], fire ? 32 : 48));
  } else {
    h += X.sec('Finn to rimpar i diktet. Skriv dem.', () => X.grid([0, 1].map((i) => X.row(X.num(i) + X.lines(1, { w: W - 34, h: 50 }), 8)), 1, 2)); X.pushKey(`${X.page().sec}a`, 'To av disse: ' + d.rim.map(([a, b]) => `${a} – ${b}`).join(', '));
    h += X.sec('Lag et nytt vers. De to første linjene skal rime.', () => X.lines(2, { h: 54 }) + X.t(d.ref, 20, { read: false, style: `color:${T.teal}` }), { gap: 4 });
    h += X.sec('Hvilken linje liker du best? Skriv den.', () => X.lines(1, { h: 54 }));
  }
  X.note('Klapp takten mens klassen sier diktet, og la halve klassen si linja som kommer igjen. Et rim er lyd, ikke bokstaver: trill og vil rimer selv om de skrives ulikt. I noen dialekter rimer andre ord enn på arket. Snakk gjerne om det.');
  return h;
}

/* ================================================================ G2-674 */
function vers({ level, v }, rng) {
  const d = X.nth(B.VERS, v), alle = d.v.flat(); let h = '';
  const dikt = (num) => X.cream(X.row(X.col(`<span class="no-t" data-dk-box data-no-read="1" data-no-title="1" style="font-size:21px;line-height:28px;color:${T.teal}">${esc(d.t)}</span>` + d.v.map((s, k) => s.map((l, i) => X.row(num ? X.ans(k * 4 + i + 1, { w: 34, h: 30, calc: `linjenr:${k * 4 + i + 1}` }) + X.t(l, 18, { style: 'line-height:30px' }) : X.t(l, 18.5, { style: 'line-height:27px' }), 8)).join('')).join('<span style="height:10px"></span>'), 0) + '<span style="flex:1"></span>' + pc(d.p, 84), 10, 'width:100%'), W, num ? 306 : 282, 'padding:0 18px;', ' data-no-text="1"');
  h += X.sec(level === 1 ? 'Les diktet. Skriv nummer foran hver linje.' : 'Les diktet.', () => dikt(level === 1));
  if (level === 1) {
    h += X.sec('Hvor mange er det? Skriv tallet.', () => X.row([['vers', 2], ['linjer i hvert vers', 4]].map(([s, n]) => X.card(X.row(X.t(s, 18.5) + X.ans(n, { w: 46, h: 38, calc: 'antall:' + s }), 14, 'width:100%;justify-content:space-between'), H2, 54, 'padding:0 14px;')).join(''), 10));
    h += X.sec('Hvilket ord rimer på det første? Sett ring rundt.', () => { const q = d.rim.slice(0, 2), pos = X.positions(rng, 2, 2); return q.map(([a, b], i) => rowCard(i, X.t(a, 20) + '<span style="flex:1"></span>' + wpick(rng, b, [d.rim[(i + 1) % 4][1]], pos[i], { fs: 18, h: 36, minW: 86, calc: 'rim:' + a }), 50)).join(''); }, { gap: 6 });
    h += X.sec(d.sp[0] + ' Sett ring.', () => X.card(wpick(rng, d.sp[1][0], d.sp[1].slice(1), (v + 1) % 3, { fs: 18, h: 36, gap: 14, calc: 'spm:' + d.sp[0] }), W, 52, 'justify-content:center;'));
  } else if (level === 2) {
    h += X.sec('Skriv ordene som rimer to og to.', () => X.grid(d.rim.map(([a, b], i) => X.row(`<div style="width:112px">${X.t(a, 19)}</div>` + X.open(b, X.lines(1, { w: H2 - 122, h: 50, write: b }), 'rim:' + a), 10)), 2, 4));
    h += X.sec('Svar på spørsmålene.', () => [[d.sp[0], d.sp[1][0]], [d.sp[2], d.sp[3]]].map(([q, a]) => X.t(q, 18.5) + X.open(a, X.lines(1, { h: 52, write: a }), 'spm:' + q)).join(''), { gap: 2 });
    h += X.sec('Hvor er det en stille pause i diktet? Fargelegg ringen.', () => X.row(['mellom versene', 'midt i en linje'].map((s, i) => X.card(X.row(X.t(s, 18) + D.ring(30), 14), H2, 50, 'justify-content:center;')).join(''), 10)); X.pushKey(`${X.page().sec}a`, 'mellom versene');
  } else {
    h += X.sec('Fargelegg rimordene: samme farge på ord som rimer.', () => X.cream(X.small('Bruk fire farger.') , W, 34, 'justify-content:center;')); X.pushKey(`${X.page().sec}a`, d.rim.map((r) => r.join(' – ')).join('; '));
    h += X.sec('Skriv svaret.', () => X.t(d.sp[2], 18.5) + X.open(d.sp[3], X.lines(1, { h: 52, write: d.sp[3] }), 'spm:' + d.sp[2]), { gap: 2 });
    h += X.sec('Hva skjer etterpå? Skriv fire linjer til. To og to skal rime.', () => X.lines(4, { h: 53 }));
  }
  X.note('Et dikt er delt i vers, og versene er delt i linjer. Pausen mellom versene er en tom linje. I disse diktene rimer to og to linjer. Mange dikt rimer ikke. «Likevel» og «kveld» rimer fordi d-en er stum.');
  return h;
}

/* ================================================================ G2-675 */
function utenat({ level, v }, rng) {
  const d = X.nth(B.UTENAT, v), n = level === 1 ? 4 : 6, L = d.l.slice(0, n); let h = '';
  const skjul = (l) => l.split(' ').map((w, i) => (i === 0 ? w : '__')).join(' '), siste = (l) => l.replace(/[a-zæøå]+(?=[.,!?]*$)/i, '____');
  h += X.sec(`Les diktet tre ganger: ${d.t}`, () => X.cream(X.row(X.col(L.map((l, i) => X.t(l, 19.5, { style: `line-height:30px;${i % 2 === 0 && i ? 'margin-top:7px' : ''}` })).join(''), 0) + '<span style="flex:1"></span>' + X.col(d.b.slice(0, n / 2).map((p) => pc(p, 54)).join(''), 9), 12, 'width:100%'), W, n / 2 * 68 + 16, 'padding:0 20px;', ' data-no-text="1"'));
  if (level === 1) {
    h += X.sec('Dekk til diktet. Hvilket ord mangler? Sett ring.', () => { const q = [L[1], L[3]], pos = X.positions(rng, 2, 2), wr = [d.b[0], d.b[1]]; return q.map((l, i) => rowCard(i, `<div style="width:380px;margin-right:auto">${X.t(siste(l), 18)}</div>` + wpick(rng, d.r[i], [wr[i]], pos[i], { fs: 18, h: 36, minW: 66, calc: 'sisteord:' + l }), 52)).join(''); }, { gap: 6 });
    h += X.sec('Tegn et bilde til hver del. Bildene hjelper deg å huske.', () => X.row([1, 2].map((i) => X.col(X.small('linje ' + (i * 2 - 1) + ' og ' + i * 2) + felt('', H2, 128), 3)).join(''), 10));
    h += X.sec('Fargelegg når du har gjort det.', () => X.col([['Jeg har lest diktet.', 'Jeg har sagt det med bildene.'], ['Jeg har sagt det uten å se.', 'Jeg har sagt det for en annen.']].map((r) => X.row(r.map((s) => X.cream(X.row(D.ring(26) + X.small(s), 8), H2, 44, 'padding:0 12px;')).join(''), 10)).join(''), 6));
  } else if (level === 2) {
    h += X.sec('Dekk til diktet. Skriv det siste ordet i linjene.', () => [1, 3, 5].map((k, i) => rowCard(i, `<div style="width:${W - 230}px;margin-right:auto">${X.t(siste(L[k]), 18)}</div>` + X.open(d.r[i], X.lines(1, { w: 150, h: 48, write: d.r[i] }), 'sisteord:' + L[k]), 56)).join(''), { gap: 6 });
    h += X.sec('Si diktet. Bare begynnelsen av linja hjelper deg nå.', () => X.cream(X.grid(L.map((l) => X.t(l.split(' ').slice(0, l.startsWith('«') ? 1 : 2).join(' ') + ' …', 18.5, { read: false })), 2, 2), W, 96, 'padding:0 40px;'));
    h += X.sec('Fargelegg når du har gjort det.', () => X.col([['Jeg har sagt det uten hjelp.', 'Jeg har sagt det for en annen.']].map((r) => X.row(r.map((s) => X.cream(X.row(D.ring(26) + X.small(s), 8), H2, 44, 'padding:0 12px;')).join(''), 10)).join(''), 6));
  } else {
    h += X.sec('Dekk til diktet. Skriv det.', () => X.lines(6, { h: 50 }), { gap: 0 }); X.pushKey(`${X.page().sec}a`, L.join(' / '));
    h += X.sec('Planlegg framføringen. Fargelegg det du vil gjøre.', () => sjekk(['stå rolig', 'se opp', 'bruke hendene', 'ta pauser'], 48));
  }
  X.note('La elevene lære diktet over flere dager, noen linjer om gangen, med bevegelser til. Ingen må framføre alene: To og to eller hele gruppa sammen er like bra. Diktet kan sies på elevens egen dialekt.');
  return h;
}

/* ================================================================ G2-729 */
const sak = (s) => X.cream(X.p(`«${s}»`, 300, 20, { lh: 25, read: false }), 330, 46, 'padding:0 14px;border-radius:22px 22px 22px 4px;');
function taleskrift({ level, v }, rng) {
  const NJ = B.SIER.filter((x) => x[0] !== 'jæi'), A10 = step(NJ, v, 10, 10, 't1'), A = A10.slice(0, 6), S = step(B.SIERSETN, v, 4, 3, 't2'); let h = '';
  if (level === 1) {
    h += X.sec('Mange sier «jæi». På bokmål skriver vi jeg.', () => X.cream(X.row(X.t('Vi sier: «jæi»', 20, { read: false }) + D.arrow + X.t('Vi skriver: jeg', 20), 18), W, 50, 'justify-content:center;'));
    h += X.sec('Hvordan skriver vi ordet? Sett ring rundt.', () => { const pos = X.positions(rng, 6, 3); return X.grid(A.map(([a, b, c], i) => X.card(X.col(X.t(`«${a}»`, 19, { read: false }) + wpick(rng, b, [a, c], pos[i], { fs: 17.5, h: 36, minW: 60, gap: 8, read: false, calc: 'tale:' + a }), 3), H2, 82, 'padding:0 12px;')), 2, 7); });
    h += X.sec('Skriv ordene slik vi skriver dem.', () => X.grid(A10.slice(6).map(([a, b]) => X.card(X.row(`<div style="width:92px">${X.t(`«${a}»`, 19, { read: false })}</div>` + X.open(b, X.lines(1, { w: H2 - 136, h: 48, write: b }), 'tale:' + a), 8), H2, 60, 'padding:0 12px;')), 2, 7));
    h += X.sec('Hvordan sier du ordet jeg?', () => X.lines(1, { h: 54 }));
  } else if (level === 2) {
    h += X.sec('Slik sier Ada det. Skriv setningen slik vi skriver den.', () => S.map(([a, b]) => X.col(sak(a) + X.open(b, X.lines(1, { h: 54, write: b }), 'talesetn:' + a), 2)).join(''), { gap: 7 });
    h += X.sec('Hva hjelper deg å skrive riktig? Fargelegg.', () => sjekk(['Jeg kan ordet.', 'Jeg bøyer det.', 'Jeg slår opp.', 'Jeg spør.'], 48));
    h += X.sec('Skriv et ord som du sier på en annen måte.', () => X.lines(1, { h: 54 }));
  } else {
    h += X.sec('Les det Ada sier. Skriv setningene riktig.', () => X.cream(X.col(S.slice(0, 3).map((x) => X.t(`«${x[0]}»`, 20, { read: false, style: 'line-height:29px' })).join(''), 0), W, 104, 'padding:0 18px;') + S.slice(0, 3).map(([a, b]) => X.open(b, X.lines(1, { h: 54, write: b }), 'talesetn:' + a)).join(''), { gap: 4 });
    h += X.sec('Skriv ned nøyaktig hva en venn sier.', () => X.lines(1, { h: 54 }));
    h += X.sec('Skriv det samme slik det skal stå i en bok.', () => X.lines(1, { h: 54 }));
    h += X.sec('Hvorfor skriver vi ikke alltid slik vi snakker?', () => X.lines(2, { h: 54 })); X.pushKey(`${X.page().sec}a`, 'for eksempel: Vi snakker ulikt, men alle skal kunne lese det samme.');
  }
  X.note('Talen på arket er vanlig på Østlandet. Andre steder heter det «eg», «æ» eller «e». Alle måter å snakke på er like gode, og ingen uttale er feil. Skriften er felles, så vi kan lese hverandre. Bytt gjerne ut boblene med det klassen selv sier.');
  return h;
}

/* ================================================================ G2-182 */
const BARN = { Ella: { skin: 's2', hair: 'pony', hairColor: 'brown', top: 'yellow' }, Lars: { skin: 's1', hair: 'short', hairColor: 'blond', top: 'blue' }, Ola: { skin: 's2', hair: 'spiky', hairColor: 'red', top: 'green', glasses: true }, Amina: { skin: 's4', hair: 'hijab', hairColor: 'purple', top: 'coral' }, Inga: { skin: 's1', hair: 'braids', hairColor: 'dark', top: 'teal' }, Jakob: { skin: 's3', hair: 'curly', hairColor: 'dark', top: 'yellow' } };
const barn = (n, sz = 74) => { const p = KA.person({ age: 'child', x: 40, y: 128, s: 1.75, mood: 'smile', bottom: 'pants', bottomColor: 'denim', id: 'b' + n, ...BARN[n] }); return svgBox(`<svg data-lcs-prim="sk-art" width="${sz}" height="${sz}" viewBox="0 0 80 80" style="display:block;overflow:hidden">${p.svg}</svg>`, sz, sz); };
const boble = (s, w, html) => X.cream(X.t(`«${s}»`, 21, { read: false, html: `«${html || esc(s)}»` }), w, 48, 'padding:0 14px;border-radius:20px 20px 20px 4px;');
function dialekt({ level, v }, rng) {
  const L = (level === 1 ? [[0, 1, 2], [3, 4, 5], [0, 4, 1], [2, 5, 3], [1, 3, 0]] : [[0, 1, 2, 3], [4, 5, 2, 3], [0, 4, 1, 5], [2, 5, 3, 1], [3, 0, 4, 1]])[(v - 1) % 5].map((i) => B.IKKE[i]); let h = '';
  const rad = (x, i, extra) => X.card(X.row(barn(x[4]) + X.col(X.small(`${x[4]} fra ${x[0]}`, null, `font-weight:800;color:${T.teal}`) + boble(x[1], 250), 3) + (extra || ''), 12, 'width:100%'), W, 92, 'padding:0 12px;');
  if (level === 1) {
    h += X.sec('Alle sier: Jeg vet ikke. Sett ring rundt ordet for ikke.', () => L.map((x, i) => rad(x, i, '<span style="flex:1"></span>' + wpick(rng, x[2], x[1].replace('.', '').split(' ').slice(0, 2), [2, 0, 1][(i + v) % 3], { fs: 19, h: 38, minW: 54, gap: 7, read: false, calc: 'ikkeord:' + x[0] }))).join(''), { gap: 7 });
    h += X.sec('Slik skriver vi. Skriv av.', () => X.row([['bokmål', 'ikke'], ['nynorsk', 'ikkje']].map(([a, b]) => X.card(X.col(X.row(X.small(a) + X.t(b, 22, { read: false }), 12) + X.open(b, X.lines(1, { w: H2 - 30, h: 54, write: b }), 'skriv:' + b), 2), H2, 100, 'padding:0 14px;')).join(''), 10));
    h += X.sec('Hvordan sier du det? Si det til en venn.', () => sjekk(['Jeg har sagt det.', 'Jeg har hørt en annen måte.'], 48));
  } else if (level === 2) {
    h += X.sec('Alle sier det samme. Sett ring rundt ordet som betyr ikke.', () => L.map((x, i) => rad(x, i, '<span style="flex:1"></span>' + wpick(rng, x[2], x[1].replace('.', '').split(' ').slice(0, 2), [2, 0, 1, 0, 2][(i + v) % 5], { fs: 19, h: 38, minW: 54, gap: 7, read: false, calc: 'ikkeord:' + x[0] }))).join(''), { gap: 6 });
    h += X.sec('Hvem snakker mest likt deg? Skriv navnet.', () => X.lines(1, { h: 52 }));
    h += X.sec('Hvordan sier du «Jeg vet ikke»? Skriv det slik det høres ut.', () => X.lines(1, { h: 52 }));
  } else {
    const kol = [118, (W - 118 - 24) / 3];
    h += X.sec('Samme mening, ulike måter å si det på. Les høyt.', () => X.grid(L.slice(0, 4).map((x) => X.cream(X.row(barn(x[4], 60) + X.col(X.small(x[0]) + X.t(`«${x[1]}»`, 18, { read: false }), 1), 10), H2, 70, 'padding:0 10px;')), 2, 6));
    h += X.sec('Spør tre personer: Hvordan sier du «Jeg vet ikke hva det er»?', () => X.small('Skriv ordene slik du hører dem.') + X.row(['navn', 'jeg', 'ikke', 'hva'].map((s, i) => `<div style="width:${kol[i ? 1 : 0]}px">${X.t(s, 18, { style: `color:${T.teal}` })}</div>`).join(''), 8) + [1, 2, 3].map(() => X.row([0, 1, 2, 3].map((i) => X.lines(1, { w: kol[i ? 1 : 0], h: 54 })).join(''), 8)).join(''), { gap: 2 });
    h += X.sec('Sett ring rundt det som er ulikt skriften.', () => X.cream(X.t('Vi skriver: jeg, ikke, hva', 19), W, 44, 'justify-content:center;'));
    h += X.sec(X.nth(['Hva la du merke til? Skriv.', 'Hvilket ord hadde flest måter? Skriv.', 'Hva overrasket deg? Skriv.', 'Hvem snakket mest likt deg? Skriv.', 'Var noe ord likt hos alle? Skriv det, eller skriv nei.'], v), () => X.lines(1, { h: 54 }));
  }
  X.note('Setningene viser én vanlig måte å si det på hvert sted. Folk fra samme sted kan snakke ulikt: I Oslo sier noen «jæ» og andre «jæi». Ingen dialekt er morsom eller feil. Har klassen elever eller voksne med andre dialekter eller språk, spør om de vil si setningen på sin måte. Bokmål skriver «ikke», nynorsk skriver «ikkje».');
  return h;
}

/* ================================================================ G2-183 */
function nynorsk({ level, v }, rng) {
  const F = X.nth(B.FJORA, v), alt = F.d.flatMap((x) => x[1]).join(' ').toLowerCase(), tv = step(B.TVILLING, v, level === 1 ? 2 : level === 2 ? 4 : 6, 3, 'nn'); let h = '';
  h += X.sec('Ein tur i fjøra. Lytt først, og les så sammen.', () => X.grid(F.d.map(([p, l]) => X.cream(X.row(pc(p, 58) + X.col(D.bryt([l.join(' ')], 29).map((s) => X.t(s, 16.5, { read: false, style: 'line-height:23px' })).join(''), 0), 10), H2, 124, 'padding:0 10px;', ' data-no-text="1" data-no-nn="1"')), 2, 7));
  X.readAloud('Les teksten høyt, eller la en som bruker nynorsk eller har en dialekt nær nynorsk, lese den', F.d.map((x) => x[1].join(' ')).join('\n'));
  if (level === 1) {
    h += X.sec('Svar på spørsmålene. Sett ring rundt bildet.', () => { const pos = X.positions(rng, 3, 3); return F.bilde.map(([q, r, x], i) => rowCard(i, `<div style="width:280px;margin-right:auto">${X.p(q, 280, 18.5, { lh: 23 })}</div>` + ppick(rng, r, x, pos[i], { sz: 54, calc: 'spm:' + q }), 74)).join(''); }, { gap: 6 });
    h += X.sec('Samme ord på bokmål. Sett ring rundt det.', () => X.row(tv.map(([a, b], i) => X.card(X.row(X.t(a, 20, { read: false }) + D.arrow + wpick(rng, b, [B.TVILLING.find((x) => !tv.includes(x) && x[0] !== a)[1]], (i + v) % 2, { fs: 18, h: 36, minW: 54, calc: 'tvilling:' + a }), 9), H2, 56, 'justify-content:center;')).join(''), 10));
  } else if (level === 2) {
    const q = X.rot(F.kort, v).slice(0, 4), so = tv.slice().sort((a, b) => a[1].localeCompare(b[1], 'no')), rx = [[2, 0, 3, 1], [1, 3, 0, 2], [3, 1, 0, 2]][v % 3].map((i) => so[i]);
    h += X.sec('Svar på bokmål. Et par ord er nok.', () => q.map(([s, a], i) => X.row(X.num(i) + `<div style="width:290px">${X.p(s, 290, 18, { lh: 22 })}</div>` + X.open(a, X.lines(1, { w: W - 340, h: 52, write: a }), 'spm:' + s), 10)).join(''), { gap: 2 });
    h += X.sec('Skriv ordet på bokmål. Ordene står i ruta.', () => bank(abc(tv.map((x) => x[1])), { h: 40, fs: 19 }) + X.grid(rx.map(([a, b]) => X.row(`<div style="width:74px">${X.t(a, 20, { read: false })}</div>` + D.arrow + X.open(b, X.lines(1, { w: H2 - 124, h: 50, write: b }), 'tvilling:' + a), 8)), 2, 4), { gap: 5 });
  } else {
    h += X.sec('Svar på bokmål. Et par ord er nok.', () => F.kort.map(([s, a], i) => X.row(X.num(i) + `<div style="width:290px">${X.p(s, 290, 18, { lh: 22 })}</div>` + X.open(a, X.lines(1, { w: W - 340, h: 50, write: a }), 'spm:' + s), 10)).join(''), { gap: 1 });
    h += X.sec('Finn ordene i teksten på nynorsk. Skriv dem.', () => X.grid(tv.map(([a, b]) => X.row(`<div style="width:50px">${X.t(b, 19)}</div>` + D.arrow + X.open(a, X.lines(1, { w: third - 98, h: 50, write: a }), 'tvilling:' + b), 6)), 3, 3));
  }
  X.note('Norge har to norske skriftspråk, bokmål og nynorsk, og de er likestilte. Er klassen en nynorskklasse, svarer elevene på nynorsk. La gjerne en som snakker en dialekt nær nynorsk, lese teksten høyt.');
  return h;
}

const PAGES = {
  'G2-719': { fn: nylyd, mode: 'nylyd', short: 'k, g og sk foran i og y', stage: 16, aim: 'Eleven vet at k, g og sk får en ny lyd foran i og y, og bruker det når den leser og skriver.', hint: 'Lag to ordlister på veggen: ord som katt og ord som kylling.' },
  'G2-720': { fn: lydside('sj'), mode: 'sjlyd', short: 'sj, skj og sk', stage: 14, aim: 'Eleven skriver ord der sj-lyden staves sj, skj eller sk.', hint: 'Samle ord fra bøkene i klassen, og sett dem på tre kort: sj, skj og sk.' },
  'G2-721': { fn: lydside('kj'), mode: 'kjlyd', short: 'kj, k og tj', stage: 15, aim: 'Eleven skriver ord der kj-lyden staves kj, k eller tj.', hint: 'Lek kims lek med ting som begynner med kj: kjeks, kjele, kikkert.' },
  'G2-723': { fn: sjkj, mode: 'sjkj', short: 'kj-ord og sj-ord', stage: 15, aim: 'Eleven ser på bokstavene og vet om ordet er et kj-ord eller et sj-ord.', hint: 'Les parene høyt sammen: kinn og skinn, kyss og skyss.' },
  'G2-768': { fn: klang, mode: 'klang', short: 'rim, rytme og gjentakelse', stage: 17, aim: 'Eleven hører rim, takt og en linje som kommer igjen i et dikt.', hint: 'Gå takten i gangen mens dere sier diktet.' },
  'G2-674': { fn: vers, mode: 'vers', short: 'vers, linje og rim', stage: 17, aim: 'Eleven bruker ordene vers, linje og rim om et dikt.', hint: 'Finn et dikt i en bok, og la elevene telle vers og linjer.' },
  'G2-675': { fn: utenat, mode: 'utenat', short: 'lære et dikt', stage: 17, aim: 'Eleven lærer et kort dikt og sier det høyt for andre.', hint: 'Visk ut ett ord om gangen på tavla mens klassen sier diktet.' },
  'G2-729': { fn: taleskrift, mode: 'taleskrift', short: 'tale og skrift', stage: 17, aim: 'Eleven vet at vi ofte sier ord på en annen måte enn vi skriver dem.', hint: 'Skriv ned det en elev sier, akkurat slik det høres ut, og skriv det så på vanlig måte.' },
  'G2-182': { fn: dialekt, mode: 'dialekt', short: 'dialekter', stage: 17, aim: 'Eleven hører og leser dialekter og vet at alle er like mye verdt.', hint: 'Spill av korte opptak med barn fra flere steder i landet.' },
  'G2-183': { fn: nynorsk, mode: 'nynorsk', short: 'en tekst på nynorsk', stage: 17, aim: 'Eleven forstår en kort tekst på nynorsk og kjenner igjen noen vanlige ord.', hint: 'Finn en bildebok på nynorsk på biblioteket, og les den høyt.' },
};
module.exports = { PAGES, build: D.builder(PAGES) };
