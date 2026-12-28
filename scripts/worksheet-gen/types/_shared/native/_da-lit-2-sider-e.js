/**
 * _da-lit-2-sider-e.js: Danish 2. klasse: sj and ch (G2-720), poems (G2-768, G2-674, G2-675), speech and writing (G2-729), dialects (G2-182)
 * and a text in Swedish (G2-183). Words, poems and texts: data/literacy/da-lit-2-lyd.js. Batch da-lit-2, 2026-12-28.
 */
'use strict';
const D = require('./_da-lit-2-deler.js');
const { X, W, T, esc, H2, P, pc, ppick, third, fourth, step, fri, tekst, bank, hode, kolonner, velg, hull, hullskriv, farge, rett, felt, linje, huskeliste, rowCard, wpick, svgBox, sjekk, mix } = D;
const KA = require('../dk-social-k-art.js');
const B = require('../../../data/literacy/da-lit-2-lyd.js');
const abc = (a) => a.slice().sort((x, y) => x.localeCompare(y, 'da'));
const co = (w, k) => `<span style="${D.RM}">${esc(w.slice(0, k))}</span>${esc(w.slice(k))}`;

/* ================================================================ G2-720 sj and ch */
function sjch({ level, v }, rng) {
  const K = ['sj', 'ch'], of = (w) => (/^ch/.test(w) ? 'ch' : 'sj'), ALT = B.SJCH, del = (k, n, st, salt) => step(ALT.filter((x) => x[1] === k), v, n, st, salt); let h = '';
  const topp = () => X.row([['sjov', 'sj'], ['chokolade', 'ch']].map(([w, k]) => X.cream(X.row(X.t(k, 27, { style: `color:${T.coral}` }) + D.arrow + (P[w] ? pc(w, 42) : '') + X.t(w, 21, { html: co(w, 2) }), 10), H2, 54, 'justify-content:center;')).join(''), 10);
  if (level === 1) {
    const it = X.unpat(rng, del('sj', 3, 2, 'q1').concat(del('ch', 3, 1, 'q2').filter((x) => x[0] !== 'chokolade')), (x) => x[1] === 'sj'), pos = X.positions(rng, it.length, 2);
    h += X.sec('Sj og ch kan have samme lyd. Sig ordene.', topp);
    h += X.sec('Hvad mangler: sj eller ch? Sæt ring om det.', () => it.map((x, i) => rowCard(i, X.t(x[2], 20, { read: false }) + '<span style="flex:1"></span>' + wpick(rng, x[1], K.filter((k) => k !== x[1]), pos[i], { fs: 21, h: 38, minW: 56, read: false, calc: 'lydst:' + x[0] }), 56)).join(''), { gap: 6 });
    h += X.sec('Skriv to af ordene færdige.', () => X.row([it.find((x) => x[1] === 'sj'), it.find((x) => x[1] === 'ch')].map((x) => X.card(X.row(X.t('__' + x[0].slice(2), 21, { read: false }) + X.open(x[0], X.lines(1, { w: H2 - 168, h: 50, write: x[0] }), 'skriv:' + x[0]), 10, 'width:100%;justify-content:space-between'), H2, 66, 'padding:0 14px;')).join(''), 10));
    h += X.sec('Et navn at huske. Skriv det.', () => X.row(X.cream(X.t('Sjælland', 23, { html: co('Sjælland', 2) }), third, 56, 'justify-content:center;') + X.open('Sjælland', X.lines(1, { w: W - third - 10, h: 54, write: 'Sjælland' }), 'skriv:Sjælland'), 10));
  } else if (level === 2) {
    const it = X.unpat(rng, del('sj', 3, 3, 'q4').concat(del('ch', 3, 2, 'q5')), (x) => x[1] === 'sj'), i2 = it.map((x) => x[0]);
    h += X.sec('Hvad mangler? Skriv sj eller ch.', () => it.map((x, i) => rowCard(i, hulord2(x, i), 50)).join(''), { gap: 4 });
    h += X.sec('Skriv det ord, der mangler.', () => { const S = [...new Set(X.rot(X.deal(B.SJCHSETN, 99, 1, 'q7'), v * 3))].filter((x) => !i2.includes(x[1])), q = S.slice(0, 3); return bank(abc(q.map((x) => x[1]).concat([S[3][1]]))) + X.small('Ét ord bliver til overs.') + hullskriv(q, { calc: 'lydsetn', h: 54, lw: 170 }); }, { gap: 5 });
    h += X.sec('Skriv en sætning med to af ordene.', () => X.lines(1, { h: 54 }));
  } else {
    const d = K.flatMap((k) => step(B.SJCHLES[k], v, 3, 1, 'q8' + k)), o = mix(rng, d);
    h += X.sec('Læreren læser seks ord. Skriv dem på den rigtige plads.', () => kolonner(K.map((k) => [k, d.filter((w) => of(w) === k)]), 3, { h: 53 }));
    X.readAloud('Læs hvert ord to gange, og sig det i en sætning', o.map((w, i) => `${i + 1}. ${w}`).join('\n'));
    h += X.sec('Her er ordene stavet forkert. Skriv dem rigtigt.', () => rett(X.rot(B.SJCHFEJL, (v - 1) * 3).filter((x) => !d.includes(x[1])).slice(0, 4), { bw: 118 }));
    h += X.sec('Lav en skør sætning med mindst to ord med sj eller ch.', () => X.lines(2, { h: 54 }));
    h += X.sec('Hvordan husker du, hvilke ord der staves med ch? Skriv.', () => X.lines(1, { h: 54 }));
  }
  X.note('Ord med ch er tit kommet til dansk fra fransk: chokolade, chef, chauffør, chance. Dem skal man huske. Ord med sj er tit korte: sjov, sjal, sjippe. Enkelte andre ord med ch har en anden lyd: chips, check.');
  return h;
}
const hulord2 = (x, i) => { const [a, b] = x[2].split('__'); return X.row((a ? X.t(a, 20, { read: false }) : '') + X.ans(x[1], { w: 52, h: 38, calc: 'bokst:' + x[0], keyText: x[0] }) + X.t(b, 20, { read: false }), 4); };

/* ================================================================ G2-768 */
const lin = (d, n = 3) => d.v.slice(0, n).flatMap((x) => x.concat([d.ref]));
function klang({ level, v }, rng) {
  const d = X.nth(B.KLANG, v), n = level === 1 ? 2 : 3, fire = level === 2 && v % 4 === 3; let h = '';
  const vers = (s, i) => X.cream(X.col(s.concat([d.ref]).map((l) => X.t(l, 19, { style: 'line-height:27px' })).join(''), 0), W, 92, 'padding:0 18px;', ' data-no-text="1"');
  h += X.sec(`Læs digtet højt, og klap takten: ${d.t}`, () => X.row(X.col(d.v.slice(0, n).map((s, i) => X.cream(X.col((fire && !i ? [d.ref] : []).concat(s, [d.ref]).map((l) => X.t(l, 19, { style: 'line-height:27px' })).join(''), 0), W - 126, fire && !i ? 116 : 92, 'padding:0 18px;', ' data-no-text="1"')).join(''), 6) + pc(d.p, 110), 14));
  if (level === 1) {
    h += X.sec('Hvilket ord rimer? Sæt ring om det.', () => { const pos = X.positions(rng, 2, 3); return d.rim.slice(0, 2).map(([a, b], i) => rowCard(i, X.t(a, 21) + '<span style="flex:1"></span>' + wpick(rng, b, step(d.feil, v + i, 2, 1, 'k' + i), pos[i], { fs: 19, h: 36, minW: 76, calc: 'rim:' + a }), 54)).join(''); }, { gap: 6 });
    h += X.sec('En linje kommer igen. Skriv den.', () => X.open(d.ref, X.lines(1, { h: 54, write: d.ref }), 'ref:' + d.t));
    h += X.sec('Tegn det, du ser for dig, når du hører digtet.', () => X.draw('', 130), { grow: true });
  } else if (level === 2) {
    h += X.sec('Skriv det ord, der rimer.', () => X.row(d.rim.map(([a, b]) => X.card(X.col(X.t(a, 20) + X.open(b, X.lines(1, { w: third - 28, h: 50, write: b }), 'rim:' + a), 2, 'align-items:center'), third, 86, 'justify-content:center;')).join(''), 8));
    if (v % 2) h += X.sec('Hvor mange gange står linjen i digtet?', () => X.row(X.cream(X.t(d.ref, 19), W - 90, 48, 'padding:0 16px;') + X.ans(fire ? 4 : 3, { w: 60, h: 44, calc: 'ganger:' + d.t }), 12));
    else h += X.sec('Tæl linjerne fra toppen. I hvilke linjer står den?', () => X.row(X.cream(X.t(d.ref, 19), W - 218, 48, 'padding:0 16px;') + [3, 6, 9].map((x, i) => X.ans(x, { w: 56, h: 44, calc: `reflinje:${d.t}:${i}` })).join(''), 12));
    h += X.sec('Lav en ny linje, der kunne komme igen.', () => X.lines(1, { h: fire ? 46 : 54 }));
    h += X.sec('Læs for en ven. Hvordan skal det lyde?', () => sjekk(['højt', 'lavt', 'hurtigt', 'langsomt'], fire ? 32 : 48));
  } else {
    h += X.sec('Find to rimpar i digtet. Skriv dem.', () => X.grid([0, 1].map((i) => X.row(X.num(i) + X.lines(1, { w: W - 34, h: 50 }), 8)), 1, 2)); X.pushKey(`${X.page().sec}a`, 'To af dem: ' + d.rim.map(([a, b]) => `${a} – ${b}`).join(', '));
    h += X.sec('Lav et nyt vers. De to første linjer skal rime.', () => X.lines(2, { h: 54 }) + X.t(d.ref, 20, { read: false, style: `color:${T.teal}` }), { gap: 4 });
    h += X.sec('Hvilken linje er sjovest at sige? Skriv den.', () => X.lines(1, { h: 54 }));
  }
  X.note('Klap takten, mens klassen siger digtet, og lad halvdelen af klassen sige den linje, der kommer igen. Rim er lyd, ikke bogstaver: her og især rimer, selv om de staves forskelligt. I nogle dialekter rimer andre ord end på arket.');
  return h;
}

/* ================================================================ G2-674 */
function vers({ level, v }, rng) {
  const d = X.nth(B.VERS, v), alle = d.v.flat(); let h = '';
  const dikt = (num) => X.cream(X.row(X.col(`<span class="no-t" data-dk-box data-no-read="1" data-no-title="1" style="font-size:21px;line-height:28px;color:${T.teal}">${esc(d.t)}</span>` + d.v.map((s, k) => s.map((l, i) => X.row(num ? X.ans(k * 4 + i + 1, { w: 34, h: 30, calc: `linjenr:${k * 4 + i + 1}` }) + X.t(l, 18, { style: 'line-height:30px' }) : X.t(l, 18.5, { style: 'line-height:27px' }), 8)).join('')).join('<span style="height:10px"></span>'), 0) + '<span style="flex:1"></span>' + pc(d.p, 84), 10, 'width:100%'), W, num ? 306 : 282, 'padding:0 18px;', ' data-no-text="1"');
  h += X.sec(level === 1 ? 'Læs digtet. Skriv nummer foran hver linje.' : 'Læs digtet.', () => dikt(level === 1));
  if (level === 1) {
    h += X.sec('Hvor mange er der? Skriv tallet.', () => X.row([['vers', 2], ['linjer i hvert vers', 4]].map(([s, n]) => X.card(X.row(X.t(s, 18.5) + X.ans(n, { w: 46, h: 38, calc: 'antall:' + s }), 14, 'width:100%;justify-content:space-between'), H2, 54, 'padding:0 14px;')).join(''), 10));
    h += X.sec('Hvilket ord rimer på det første? Sæt ring om det.', () => { const q = d.rim.slice(0, 2), pos = X.positions(rng, 2, 2); return q.map(([a, b], i) => rowCard(i, X.t(a, 20) + '<span style="flex:1"></span>' + wpick(rng, b, [d.rim[(i + 1) % 4][1]], pos[i], { fs: 18, h: 36, minW: 86, calc: 'rim:' + a }), 50)).join(''); }, { gap: 6 });
    h += X.sec(d.sp[0] + ' Sæt ring.', () => X.card(wpick(rng, d.sp[1][0], d.sp[1].slice(1), (v + 1) % 3, { fs: 18, h: 36, gap: 14, calc: 'spm:' + d.sp[0] }), W, 52, 'justify-content:center;'));
  } else if (level === 2) {
    h += X.sec('Skriv de ord, der rimer to og to.', () => X.grid(d.rim.map(([a, b], i) => X.row(`<div style="width:112px">${X.t(a, 19)}</div>` + X.open(b, X.lines(1, { w: H2 - 122, h: 50, write: b }), 'rim:' + a), 10)), 2, 4));
    h += X.sec('Svar på spørgsmålene.', () => [[d.sp[0], d.sp[1][0]], [d.sp[2], d.sp[3]]].map(([q, a]) => X.t(q, 18.5) + X.open(a, X.lines(1, { h: 52, write: a }), 'spm:' + q)).join(''), { gap: 2 });
    h += X.sec('Hvor er der en stille pause i digtet? Farv ringen.', () => X.row(['mellem versene', 'midt i en linje'].map((s, i) => X.card(X.row(X.t(s, 18) + D.ring(30), 14), H2, 50, 'justify-content:center;')).join(''), 10)); X.pushKey(`${X.page().sec}a`, 'mellem versene');
  } else {
    h += X.sec('Farv rimordene: samme farve på ord, der rimer.', () => X.small('Brug fire farver.')); X.pushKey(`${X.page().sec}a`, d.rim.map((r) => r.join(' – ')).join('; '));
    h += X.sec('Skriv svaret.', () => X.t(d.sp[4], 18.5) + X.open(d.sp[5], X.lines(1, { h: 52, write: d.sp[5] }), 'spm:' + d.sp[4]), { gap: 2 });
    h += X.sec('Hvad sker der bagefter? Skriv fire linjer mere. To og to skal rime.', () => X.lines(4, { h: 53 }));
  }
  X.note('Et digt er delt i vers, og versene er delt i linjer. Et vers kaldes også en strofe. Pausen mellem versene er en tom linje. I disse digte rimer to og to linjer. Mange digte rimer slet ikke.');
  return h;
}

/* ================================================================ G2-675 */
function utenat({ level, v }, rng) {
  const d = X.nth(B.UTENAT, v), n = level === 1 ? 4 : 6, L = d.l.slice(0, n); let h = '';
  const skjul = (l) => l.split(' ').map((w, i) => (i === 0 ? w : '__')).join(' '), siste = (l) => l.replace(/[a-zæøå’]+(?=[.,!?]*$)/i, '____');
  h += X.sec(`Læs digtet tre gange: ${d.t}`, () => X.cream(X.row(X.col(L.map((l, i) => X.t(l, 19.5, { style: `line-height:30px;${i % 2 === 0 && i ? 'margin-top:7px' : ''}` })).join(''), 0) + '<span style="flex:1"></span>' + X.col(d.b.slice(0, n / 2).map((p) => pc(p, 54)).join(''), 9), 12, 'width:100%'), W, n / 2 * 68 + 16, 'padding:0 20px;', ' data-no-text="1"'));
  if (level === 1) {
    h += X.sec('Dæk digtet til. Hvilket ord mangler? Sæt ring.', () => { const q = [L[1], L[3]], pos = X.positions(rng, 2, 2), wr = [d.b[0], d.b[1]]; return q.map((l, i) => rowCard(i, `<div style="width:380px;margin-right:auto">${X.t(siste(l), 18)}</div>` + wpick(rng, d.r[i], [wr[i]], pos[i], { fs: 18, h: 36, minW: 66, calc: 'sisteord:' + l }), 52)).join(''); }, { gap: 6 });
    h += X.sec('Tegn et billede til hver del. Billederne hjælper dig med at huske.', () => X.row([1, 2].map((i) => X.col(X.small('linje ' + (i * 2 - 1) + ' og ' + i * 2) + felt('', H2, 128), 3)).join(''), 10));
    h += X.sec('Farv ringen, når du har gjort det.', () => X.col([['Jeg har læst digtet.', 'Jeg har sagt det med billederne.'], ['Jeg har sagt det uden at se.', 'Jeg har sagt det for en anden.']].map((r) => X.row(r.map((s) => X.cream(X.row(D.ring(26) + X.small(s), 8), H2, 44, 'padding:0 12px;')).join(''), 10)).join(''), 6));
  } else if (level === 2) {
    h += X.sec('Dæk digtet til. Skriv det sidste ord i linjerne.', () => [1, 3, 5].map((k, i) => rowCard(i, `<div style="width:${W - 230}px;margin-right:auto">${X.t(siste(L[k]), 18)}</div>` + X.open(d.r[i], X.lines(1, { w: 150, h: 48, write: d.r[i] }), 'sisteord:' + L[k]), 56)).join(''), { gap: 6 });
    h += X.sec('Sig digtet. Kun begyndelsen af linjen hjælper dig nu.', () => X.cream(X.grid(L.map((l) => X.t(l.split(' ').slice(0, l.startsWith('»') ? 1 : 2).join(' ') + ' …', 18.5, { read: false })), 2, 2), W, 96, 'padding:0 40px;'));
    h += X.sec('Farv ringen, når du har gjort det.', () => X.col([['Jeg har sagt det uden hjælp.', 'Jeg har sagt det for en anden.']].map((r) => X.row(r.map((s) => X.cream(X.row(D.ring(26) + X.small(s), 8), H2, 44, 'padding:0 12px;')).join(''), 10)).join(''), 6));
  } else {
    h += X.sec('Dæk digtet til. Skriv det.', () => X.lines(6, { h: 50 }), { gap: 0 }); X.pushKey(`${X.page().sec}a`, L.join(' / '));
    h += X.sec('Planlæg, hvordan du vil sige det. Farv ringen.', () => sjekk(['stå roligt', 'se op', 'bruge hænderne', 'holde pauser'], 48));
  }
  X.note('Lad eleverne lære digtet over flere dage, nogle linjer ad gangen, med bevægelser til. Ingen skal sige det alene: To og to eller hele klassen sammen er lige så godt. Digtet må gerne siges på elevens egen dialekt.');
  return h;
}

/* ================================================================ G2-729 */
const sak = (s) => X.cream(X.p(`»${s}«`, 300, 20, { lh: 25, read: false }), 330, 46, 'padding:0 14px;border-radius:22px 22px 22px 4px;');
/** a word is heard in a sentence: alone, maj, daj and saj are other words too */
const sagt = (a, s) => { const w = s.startsWith('_') ? a[0].toUpperCase() + a.slice(1) : a; return X.t(`»${s.replace('_', w)}«`, 19, { read: false, attrs: `data-no-sagt="${esc(a)}"`, html: '»' + esc(s).replace('_', D.merk(esc(w))) + '«' }); };
function taleskrift({ level, v }, rng) {
  const NJ = B.SIER.filter((x) => x[0] !== 'jaj'), A10 = step(NJ, v, 10, 10, 't1'), A = A10.slice(0, 6), S = level === 3 ? step(fri(B.SIERSETN, step(B.SIERSETN, v, 4, 3, 't2').map((x) => x[1])), v, 3, 2, 't3') : step(B.SIERSETN, v, 4, 3, 't2'); let h = '';
  if (level === 1) {
    h += X.sec('Mange siger »jaj«. Vi skriver jeg.', () => X.cream(X.row(X.t('Vi siger: »jaj«', 20, { read: false }) + D.arrow + X.t('Vi skriver: jeg', 20), 18), W, 50, 'justify-content:center;'));
    h += X.sec('Hvordan skriver vi ordet med streg under? Sæt ring om det.', () => { const pos = X.positions(rng, 6, 3); return X.grid(A.map(([a, b, c, s], i) => X.card(X.col(sagt(a, s) + wpick(rng, b, [a, c], pos[i], { fs: 17.5, h: 36, minW: 60, gap: 8, read: false, calc: 'tale:' + a }), 3), H2, 82, 'padding:0 12px;')), 2, 7); });
    h += X.sec('Skriv ordet med streg under, sådan som vi skriver det.', () => X.grid(A10.slice(6).map(([a, b, , s]) => X.card(X.col(sagt(a, s) + X.open(b, X.lines(1, { w: H2 - 28, h: 48, write: b }), 'tale:' + a), 1), H2, 82, 'padding:0 12px;')), 2, 7));
    h += X.sec('Hvordan siger du ordet jeg? Skriv det, som det lyder.', () => X.lines(1, { h: 54 }));
  } else if (level === 2) {
    h += X.sec('Sådan siger Ida det. Skriv sætningen, sådan som vi skriver den.', () => S.map(([a, b]) => X.col(sak(a) + X.open(b, X.lines(1, { h: 54, write: b }), 'talesetn:' + a), 2)).join(''), { gap: 7 });
    h += X.sec('Hvad hjælper dig med at skrive rigtigt? Farv ringen.', () => sjekk(['Jeg kan ordet.', 'Jeg bøjer det.', 'Jeg slår det op.', 'Jeg spørger.'], 48));
    h += X.sec('Skriv et ord, som du siger på en anden måde.', () => X.lines(1, { h: 54 }));
  } else {
    h += X.sec('Læs det, Ida siger. Skriv sætningerne rigtigt.', () => X.cream(X.col(S.slice(0, 3).map((x) => X.t(`»${x[0]}«`, 20, { read: false, style: 'line-height:29px' })).join(''), 0), W, 104, 'padding:0 18px;') + S.slice(0, 3).map(([a, b]) => X.open(b, X.lines(1, { h: 54, write: b }), 'talesetn:' + a)).join(''), { gap: 4 });
    h += X.sec('Skriv præcis det, en ven siger.', () => X.lines(1, { h: 54 }));
    h += X.sec('Skriv det samme, sådan som det skal stå i en bog.', () => X.lines(1, { h: 54 }));
    h += X.sec('Hvorfor skriver vi ikke altid, som vi taler?', () => X.lines(2, { h: 54 })); X.pushKey(`${X.page().sec}a`, 'for eksempel: Vi taler forskelligt, men alle skal kunne læse det samme.');
  }
  X.note('Sådan siger mange det i København og andre steder; hos jer siger man det måske anderledes. Alle måder at tale på er lige gode, og ingen udtale er forkert. Skriften er fælles, så vi kan læse hinandens ord. Skift gerne boblerne ud med det, klassen selv siger.');
  return h;
}

/* ================================================================ G2-182 */
const BARN = { Ella: { skin: 's2', hair: 'pony', hairColor: 'brown', top: 'yellow' }, Malthe: { skin: 's1', hair: 'short', hairColor: 'blond', top: 'blue' }, Storm: { skin: 's2', hair: 'spiky', hairColor: 'red', top: 'green', glasses: true }, Aya: { skin: 's4', hair: 'hijab', hairColor: 'purple', top: 'coral' }, Agnes: { skin: 's1', hair: 'braids', hairColor: 'dark', top: 'teal' }, Yusuf: { skin: 's3', hair: 'curly', hairColor: 'dark', top: 'yellow' } };
const barn = (n, sz = 74) => { const p = KA.person({ age: 'child', x: 40, y: 128, s: 1.75, mood: 'smile', bottom: 'pants', bottomColor: 'denim', id: 'b' + n, ...BARN[n] }); return svgBox(`<svg data-lcs-prim="sk-art" width="${sz}" height="${sz}" viewBox="0 0 80 80" style="display:block;overflow:hidden">${p.svg}</svg>`, sz, sz); };
const boble = (s, w, html) => X.cream(X.t(`»${s}«`, s.length > 18 ? 18 : 21, { read: false, html: `»${html || esc(s)}«` }), w, 48, 'padding:0 14px;border-radius:20px 20px 20px 4px;');
function dialekt({ level, v }, rng) {
  const A = B.DIALEKT, ix = (level === 1 ? [[0, 1, 2], [3, 5, 6], [4, 7, 8], [9, 1, 5], [0, 6, 2]] : level === 2 ? [[3, 4, 5, 6], [0, 7, 1, 8], [9, 3, 6, 2], [4, 7, 1, 5], [9, 8, 1, 3]] : [[7, 8, 9], [0, 2, 1], [3, 5, 4], [6, 8, 0], [7, 5, 4]])[(v - 1) % 5], L = ix.map((i) => A[i]), N = X.rot(Object.keys(BARN), v); let h = '';
  const m = (x) => esc(x[1]).replace(esc(x[2]), D.merk(esc(x[2])));
  const rad = (x, i, extra, html) => X.card(X.row(barn(N[i]) + X.col(X.small(`${N[i]} fra ${x[0]}`, null, `font-weight:800;color:${T.teal}`) + boble(x[1], 262, html), 3) + (extra || ''), 12, 'width:100%'), W, 92, 'padding:0 12px;');
  if (level === 1) {
    h += X.sec('Hvad betyder ordet med streg under? Sæt ring om det.', () => L.map((x, i) => rad(x, i, '<span style="flex:1"></span>' + wpick(rng, x[3], x[4], [2, 0, 1][(i + v) % 3], { fs: 17.5, h: 38, minW: 50, gap: 6, calc: 'dial:' + x[1] }), m(x))).join(''), { gap: 7 });
    h += X.sec('Skriv ét af ordene, som man siger det dér, og på rigsdansk.', () => X.row(['som man siger det dér', 'på rigsdansk'].map((a) => X.col(X.small(a) + X.lines(1, { w: H2, h: 54 }), 1)).join(''), 10)); X.pushKey(`${X.page().sec}a`, L.map((x) => x[2] + ' – ' + x[3]).join(', '));
    h += X.sec('Hvad siger man, hvor du bor? Sig et ord til en ven.', () => sjekk(['Jeg har sagt et ord.', 'Jeg har hørt et ord.'], 48));
  } else if (level === 2) {
    h += X.sec('Find ordet på dialekt. Sæt ring om det.', () => L.map((x, i) => rad(x, i, `<div style="flex:1">${X.col(X.small(`Hvilket ord betyder ${x[3]}?`) + wpick(rng, x[2], x[6], [2, 0, 1, 2, 0][(i + v) % 5], { fs: 17.5, h: 36, minW: 46, gap: 7, pad: 8, vertical: false, read: false, calc: 'dialord:' + x[1] }), 5)}</div>`)).join(''), { gap: 6 });
    h += X.sec('Dæk opgave 1 til. Skriv ordene på rigsdansk.', () => X.grid(L.map((x) => X.row(`<div style="width:88px">${X.t(x[2], 19, { read: false })}</div>` + D.arrow + X.open(x[3], X.lines(1, { w: H2 - 138, h: 52, write: x[3] }), 'dialskriv:' + x[2] + x[0]), 8)), 2, 4));
  } else {
    h += X.sec('Læs højt. Skriv sætningen på rigsdansk.', () => L.map((x, i) => X.row(barn(N[i], 60) + X.col(X.small(`${N[i]} fra ${x[0]}`, null, `font-weight:800;color:${T.teal}`) + boble(x[1], 250), 2) + X.open(x[5], X.lines(1, { w: W - 338, h: 54, write: x[5] }), 'dialsetn:' + x[1]), 10)).join(''), { gap: 7 });
    const kol = [118, (W - 118 - 24) / 3];
    h += X.sec('Spørg tre personer: Hvordan siger du »Jeg ved ikke, hvad det er«?', () => X.small('Skriv ordene, som du hører dem.') + X.row(['navn', 'jeg', 'ikke', 'hvad'].map((s, i) => `<div style="width:${kol[i ? 1 : 0]}px">${X.t(s, 18, { style: `color:${T.teal}` })}</div>`).join(''), 8) + [1, 2, 3].map(() => X.row([0, 1, 2, 3].map((i) => X.lines(1, { w: kol[i ? 1 : 0], h: 52 })).join(''), 8)).join(''), { gap: 2 });
    h += X.sec(X.nth(['Hvad lagde du mærke til? Skriv.', 'Hvilket ord var der flest måder at sige på? Skriv.', 'Hvad overraskede dig? Skriv.', 'Hvem taler mest som dig? Skriv.', 'Hvilket ord var ens hos alle? Skriv det, eller skriv nej.'], v), () => X.lines(1, { h: 54 }));
  }
  X.note('Kun nogle ord i boblerne er dialekt; resten er skrevet som rigsdansk, så eleverne kan læse det. Folk fra det samme sted kan tale forskelligt, og mange taler rigsdansk. Ingen dialekt er sjovere eller mere forkert end en anden. Lad gerne elever og voksne fra andre steder i landet sige sætningerne på deres måde.');
  return h;
}

/* ================================================================ G2-183 */
function nynorsk({ level, v }, rng) {
  const F = X.nth(B.SVENSK, v), alt = F.d.flatMap((x) => x[1]).join(' ').toLowerCase(), tv = step(B.TVILLING, v, level === 1 ? 2 : level === 2 ? 4 : 6, 3, 'nn'); let h = '';
  h += X.sec('Læs teksten på svensk. Lyt først, og læs så sammen.', () => X.grid(F.d.map(([p, l]) => X.cream(X.row(pc(p, 58) + X.col(D.bryt([l.join(' ')], 29).map((s) => X.t(s, 16, { read: false, style: 'line-height:23px' })).join(''), 0), 10), H2, 124, 'padding:0 10px;', ' data-no-text="1" data-no-nn="1"')), 2, 7));
  X.readAloud('Læs teksten højt, eller lad en, der taler svensk, læse den', F.d.map((x) => x[1].join(' ')).join('\n'));
  if (level === 1) {
    h += X.sec('Svar på spørgsmålene. Sæt ring om billedet.', () => { const pos = X.positions(rng, 3, 3); return F.bilde.map(([q, r, x], i) => rowCard(i, `<div style="width:280px;margin-right:auto">${X.p(q, 280, 18.5, { lh: 23 })}</div>` + ppick(rng, r, x, pos[i], { sz: 54, calc: 'spm:' + q }), 74)).join(''); }, { gap: 6 });
    h += X.sec('Det samme ord på dansk. Sæt ring om det.', () => X.row(tv.map(([a, b], i) => X.card(X.row(X.t(a, 20, { read: false }) + D.arrow + wpick(rng, b, [B.TVILLING.find((x) => !tv.includes(x) && x[0] !== a)[1]], (i + v) % 2, { fs: 18, h: 36, minW: 54, calc: 'tvilling:' + a }), 9), H2, 56, 'justify-content:center;')).join(''), 10));
  } else if (level === 2) {
    const q = X.rot(F.kort, v).slice(0, 4), so = tv.slice().sort((a, b) => a[1].localeCompare(b[1], 'da')), rx = [[2, 0, 3, 1], [1, 3, 0, 2], [3, 1, 0, 2]][v % 3].map((i) => so[i]);
    h += X.sec('Svar på dansk. Et par ord er nok.', () => q.map(([s, a], i) => X.row(X.num(i) + `<div style="width:290px">${X.p(s, 290, 18, { lh: 22 })}</div>` + X.open(a, X.lines(1, { w: W - 340, h: 52, write: a }), 'spm:' + s), 10)).join(''), { gap: 2 });
    h += X.sec('Skriv ordet på dansk. Ordene står i rammen.', () => bank(abc(tv.map((x) => x[1])), { h: 40, fs: 19 }) + X.grid(rx.map(([a, b]) => X.row(`<div style="width:74px">${X.t(a, 20, { read: false })}</div>` + D.arrow + X.open(b, X.lines(1, { w: H2 - 124, h: 50, write: b }), 'tvilling:' + a), 8)), 2, 4), { gap: 5 });
  } else {
    h += X.sec('Svar på dansk. Et par ord er nok.', () => F.kort.map(([s, a], i) => X.row(X.num(i) + `<div style="width:290px">${X.p(s, 290, 18, { lh: 22 })}</div>` + X.open(a, X.lines(1, { w: W - 340, h: 50, write: a }), 'spm:' + s), 10)).join(''), { gap: 1 });
    h += X.sec('Find ordene i den svenske tekst. Skriv dem.', () => X.grid(tv.map(([a, b]) => X.row(`<div style="width:50px">${X.t(b, 19)}</div>` + D.arrow + X.open(a, X.lines(1, { w: third - 98, h: 50, write: a }), 'tvilling:' + b), 6)), 3, 3));
  }
  X.note('Svensk og dansk ligner hinanden så meget, at vi kan forstå meget, når vi læser sammen. Svensk har ä og ö, hvor dansk har æ og ø. Nogle ord snyder: Rolig betyder sjov på svensk. Er der elever, der taler svensk, så lad dem læse højt.');
  return h;
}

const PAGES = {
  'G2-720': { fn: sjch, mode: 'sjch', short: 'sj og ch', stage: 17, aim: 'Eleven skriver ord, hvor den samme lyd staves med sj eller ch.', hint: 'Saml ord fra klassens bøger, og sæt dem på to kort: sj og ch.' },
  'G2-768': { fn: klang, mode: 'klang', short: 'rim, rytme og gentagelse', stage: 17, aim: 'Eleven hører rim, takt og en linje, der kommer igen, i et digt.', hint: 'Gå takten på gangen, mens I siger digtet.' },
  'G2-674': { fn: vers, mode: 'vers', short: 'vers, linje og rim', stage: 17, aim: 'Eleven bruger ordene vers, linje og rim om et digt.', hint: 'Find et digt i en bog, og lad eleverne tælle vers og linjer.' },
  'G2-675': { fn: utenat, mode: 'utenat', short: 'lær et digt udenad', stage: 17, aim: 'Eleven lærer et kort digt og siger det højt for andre.', hint: 'Visk ét ord ud ad gangen på tavlen, mens klassen siger digtet.' },
  'G2-729': { fn: taleskrift, mode: 'taleskrift', short: 'tale og skrift', stage: 17, aim: 'Eleven ved, at vi tit siger ord på en anden måde, end vi skriver dem.', hint: 'Skriv det, en elev siger, præcis som det lyder, og skriv det så på almindelig måde.' },
  'G2-182': { fn: dialekt, mode: 'dialekt', short: 'dialekter', stage: 17, aim: 'Eleven hører og læser dialekter og ved, at alle er lige meget værd.', hint: 'Hør korte optagelser fra flere steder i landet på dialekt.ku.dk.' },
  'G2-183': { fn: nynorsk, mode: 'svensk', short: 'en tekst på svensk', stage: 17, aim: 'Eleven forstår en kort tekst på svensk og genkender nogle almindelige ord.', hint: 'Find en billedbog på svensk på biblioteket, og læs den højt.' },
};
module.exports = { PAGES, build: D.builder(PAGES) };
