/**
 * _da-lit-2-sider-d.js: Danish 2. klasse: talking and presenting (G2-727, 728, 730, 731, 732, 659, G2-181), word classes (G2-717, G2-718) and
 * word knowledge (G2-001, G2-724). Batch da-lit-2, 2026-12-28. Texts: data/literacy/da-lit-2-snak.js.
 */
'use strict';
const D = require('./_da-lit-2-deler.js');
const { X, W, T, esc, H2, P, pc, third, fourth, step, fri, tekst, bank, velg, hull, hullskriv, valg, felt, linje, huskeliste, rowCard, wpick, sjekk, start, mix, face, spm2, svgBox } = D;
const B = require('../../../data/literacy/da-lit-2-snak.js');
const cap = (s) => s[0].toUpperCase() + s.slice(1);
/** a child that says something: name and words in a bubble */
const sier = (n, s, o = {}) => X.cream(X.row(`<span class="no-t" data-dk-box style="font-size:17px;line-height:22px;color:${o.c || T.coral};width:${o.nw || 76}px">${esc(n)}:</span>` + X.p(`»${s}«`, (o.w || W) - (o.nw || 76) - 44, o.fs || 18, { lh: 23 }), 8), o.w || W, o.h || 48, 'padding:0 14px;');

/* ================================================================ G2-727 */
function prat({ level, v }, rng) {
  const F = X.nth(B.PRAT, v + [2, 0, 3][level - 1]), BY = step(B.BYGG, v, 4, 2, 'by'); let h = '';
  const st = ['Jeg er enig, fordi …', 'Jeg er uenig, fordi …', 'Kan du fortælle mere om …?'];
  const hode = () => X.row(st.map((s) => X.cream(X.p(s, third - 24, 17, { lh: 21, align: 'center' }), third, 46, 'justify-content:center;')).join(''), 8);
  if (level === 1) {
    h += X.sec('Hvilket svar bygger videre på det første? Sæt ring om det.', () => { const pos = X.positions(rng, 4, 2); return BY.map((q, i) => X.card(X.col(X.row(X.num(i) + X.t(`»${q[0]}«`, 18), 8) + `<div style="padding-left:28px">${wpick(rng, q[1], [q[2]], pos[i], { fs: 16, h: 33, pad: 10, gap: 10, calc: 'bygg:' + q[0], cls: 'no-pos' })}</div>`, 5), W, 76, 'padding:0 14px;')).join(''); }, { gap: 6 });
    h += X.sec('Hvad mener du? Farv ringen, og fortæl hvorfor.', () => X.cream(X.t(F.p, F.p.length > 34 ? 17 : 20) + `<div style="display:flex;gap:22px">${['enig', 'uenig', 'ved ikke'].map((s) => X.row(D.ring(26) + X.small(s), 6)).join('')}</div>`, W, 58, 'justify-content:space-between;padding:0 16px;'));
    h += X.sec('Skriv sætningen færdig.', () => start('Det mener jeg, fordi', { h: 54 }) + X.lines(1, { h: 54 }), { gap: 3 });
    h += X.sec('Brug dem, når I taler sammen.', hode);
  } else if (level === 2) {
    h += X.sec('Læs, hvad de to mener.', () => X.cream(X.t(F.p, 21), W, 44, 'justify-content:center;') + [F.a, F.b].map((q) => sier(q[0], `Jeg er ${q[1]}, ${q[2]}.`)).join(''), { gap: 6 });
    h += X.sec('Hvem er du mest enig med? Skriv hvorfor.', () => start('Jeg er mest enig med', { h: 54 }) + start('fordi', { h: 54 }), { gap: 3 });
    h += X.sec(`Stil et spørgsmål til ${F.b[0]}.`, () => start('Kan du fortælle mere om', { h: 54 }) + X.lines(1, { h: 54 }), { gap: 3 });
    h += X.sec('Tal sammen i gruppen. Farv ringen ved det, du gjorde.', () => X.cream(X.t(F.ny, 19), W, 42, 'justify-content:center;') + sjekk(['Jeg sagde hvorfor.', 'Jeg spurgte.', 'Jeg ventede på min tur.'], 46), { gap: 6 });
  } else {
    h += X.sec('Hvad mener du? Skriv to grunde.', () => X.cream(X.t(F.ny, 21), W, 44, 'justify-content:center;') + start('Jeg er', { h: 54 }) + ['For det første', 'For det andet'].map((s) => start(s, { h: 54 }) + X.lines(1, { h: 52 })).join(''), { gap: 3 });
    h += X.sec('Hvad kan en, der er uenig, sige? Skriv det.', () => X.lines(2, { h: 54 }));
    h += X.sec('Tal sammen. Hvilken god idé havde en anden?', () => X.lines(1, { h: 54 }));
    h += X.sec('Hvad mener du nu? Farv ringen.', () => sjekk(['Jeg mener det samme.', 'Jeg mener noget andet nu.', 'Jeg er i tvivl.'], 46));
  }
  X.note('Man må gerne være uenig, og man må gerne skifte mening. Vi er uenige i det, der bliver sagt, ikke i den, der siger det. Sig aldrig, hvem der »vandt« samtalen.');
  return h;
}

/* ================================================================ G2-728 */
function nytt({ level, v }, rng) {
  const F = X.nth(B.NYTT, v); let h = '';
  if (level === 1) {
    h += X.sec('Læs nyheden.', () => tekst(F.l, { t: F.t, p: F.p, sz: 82, fs: 18 }));
    h += X.sec('Fem spørgsmål, en nyhed svarer på. Sæt ring om svaret.', () => { const pos = X.positions(rng, 5, 3); return F.sv.map((q, i) => X.card(X.col(X.t(B.FEM[i], 18, { style: `color:${T.teal}` }) + wpick(rng, q[0], q.slice(1), pos[i], { fs: 16, h: 32, pad: 10, gap: 8, calc: 'nytt:' + i + F.t, cls: 'no-pos' }), 3), W, 68, 'padding:0 14px;')).join(''); }, { gap: 6 });
    h += X.sec('Fortæl nyheden til en anden uden at se på papiret.', () => sjekk(['Jeg fik alle fem med.', 'Jeg glemte noget.'], 46));
  } else if (level === 2) {
    h += X.sec('Læs nyheden.', () => tekst(F.l, { t: F.t, p: F.p, sz: 82, fs: 18 }));
    h += X.sec('Skriv et kort svar. Et par ord er nok.', () => B.FEM.map((s, i) => { X.pushKey(`${X.page().sec}${'abcde'[i]}`, F.sv[i][0]); return linje(s, { lw: 158, h: 53 }); }).join(''), { gap: 1 });
    h += X.sec('Skriv stikord til noget, der er sket i skolen.', () => X.lines(2, { h: 54 }));
  } else {
    h += X.sec('Lav din egen nyhed, og skriv stikord. Den må gerne være opdigtet.', () => X.small('Forslag: ' + X.nth(['noget, der blev væk, noget, der lugtede, noget, du byggede', 'et dyr, du mødte, noget, der gik i stykker, en tur', 'noget, der fik dig til at grine, en ny ven, en storm', 'noget, du lærte, noget, der var højt, en fest', 'noget, du fandt, noget, der var glat, et besøg'], v)) + B.FEM.map((s) => linje(s, { lw: 158, h: 54 })).join(''), { gap: 1 });
    h += X.sec('Find på en overskrift, der gør andre nysgerrige.', () => X.lines(1, { h: 54 }));
    h += X.sec('Skriv den første sætning, du vil sige.', () => X.lines(2, { h: 54 }));
    h += X.sec('Fortæl den for nogen. Hvad spurgte de om?', () => X.lines(1, { h: 54 }));
  }
  X.note('Den, der fortæller, behøver ikke læse op. Fem fingre er en god huskeseddel: hvem, hvor, hvornår, hvad og hvordan det endte. Nyhederne på arket er opdigtede. Ingen skal fortælle noget privat; en opdigtet nyhed er lige så god.');
  return h;
}

/* ================================================================ G2-730 */
function presenter({ level, v }, rng) {
  const F = X.nth(B.DYR, v), K4 = B.KORT4; let h = '';
  if (level === 1) {
    const it = X.unpat(rng, F.s, (x) => x[1] === 0);
    h += X.sec(`Læs om ${F.n}. Hvilket kort passer sætningen til?`, () => X.card(X.row(pc(F.p, 92) + X.small('Fire kort hjælper dig med at huske: sådan ser dyret ud, dér bor det, det spiser det, og det kan det.', W - 160), 16), W, 104, 'padding:0 20px;') + it.map(([s, k], i) => rowCard(i % 8, `<div style="width:290px;margin-right:auto">${X.p(s, 290, 16, { lh: 20 })}</div>` + X.pick(K4, k, { fs: 15, h: 31, pad: 7, gap: 4, minW: 34, calc: 'kort:' + s }), 50)).join(''), { gap: 5 });
    h += X.sec('Hvad er mest mærkeligt, synes du? Fortæl det til en ven.', () => sjekk(['Jeg har fortalt det.', 'Jeg så på den, jeg talte med.'], 44));
  } else if (level === 2) {
    h += X.sec(`Læs om ${F.n}.`, () => tekst(F.s.map((x) => x[0]), { p: F.p, sz: 92, fs: 18 }));
    h += X.sec('Skriv kun et eller to stikord på hvert kort.', () => X.grid(K4.map((s, i) => { X.pushKey(`${X.page().sec}${'abcd'[i]}`, F.k[i].join(' / ')); return X.cream(X.col(X.t(s, 18, { style: `color:${T.teal}` }) + X.lines(2, { w: H2 - 28, h: 47 }), 2), H2, 134, 'padding:4px 14px;'); }), 2, 8));
    h += X.sec('Fortæl med kortene. Farv ringen ved det, der lykkedes.', () => sjekk(['Jeg talte tydeligt.', 'Jeg så op.', 'Jeg læste ikke det hele op.'], 46));
  } else {
    h += X.sec('Vælg et dyr. Find fakta, og skriv stikord på kortene.', () => linje('Mit dyr', { lw: 96, h: 54 }) + X.small('Forslag: ' + X.nth(['ræv, havørn, torsk, humlebi', 'sæl, ugle, myre, krondyr', 'hest, laks, edderkop, snog', 'ulv, svane, krabbe, sommerfugl', 'får, flagspætte, regnorm, marsvin'], v)) + X.grid(K4.map((s) => X.cream(X.col(X.t(s, 18, { style: `color:${T.teal}` }) + X.lines(2, { w: H2 - 28, h: 47 }), 2), H2, 132, 'padding:4px 14px;')), 2, 8), { gap: 5 });
    h += X.sec('Hvordan begynder du, og hvordan slutter du? Skriv.', () => start('Jeg vil fortælle om', { h: 54 }) + X.lines(1, { h: 54 }), { gap: 3 });
    h += X.sec('Øv dig to gange.', () => sjekk(['foran et spejl', 'for en ven', 'med rolig stemme'], 46));
    h += X.sec('Hvor fandt du fakta?', () => X.lines(1, { h: 54 }));
  }
  X.note('Et kort med stikord får eleven til at fortælle; en hel tekst får den til at læse op. Hold fremlæggelsen kort. Den, der er nervøs, kan vise sit dyr for én eller to. Fakta om dyrene er tjekket i lex.dk og andre opslagsværker.');
  return h;
}

/* ================================================================ G2-731 */
const TRE3 = ['Jeg kunne godt lide, at', 'Jeg lærte, at', 'Jeg undrer mig over'];
function kommentar({ level, v }, rng) {
  const F = X.nth(B.TALE, v); let h = '';
  if (level === 1) {
    h += X.sec(`${F.n} fortæller. Læs eller lyt.`, () => tekst(F.l, { t: F.t, p: F.p, sz: 80, fs: 18 }));
    h += X.sec('Hvilken kommentar hjælper mest? Sæt ring om den.', () => { const pos = X.positions(rng, 4, 2); return mix(rng, F.k).map((q, i) => rowCard(i, wpick(rng, q[0], [q[1]], pos[i], { fs: 15.5, h: 34, pad: 9, gap: 8, calc: 'tilbake:' + q[0], cls: 'no-pos' }), 52)).join(''); }, { gap: 6 });
    h += X.sec(`Hvad vil du sige til ${F.n}? Skriv sætningen færdig.`, () => start('Jeg kunne godt lide, at', { h: 54 }) + X.lines(1, { h: 54 }), { gap: 3 });
  } else if (level === 2) {
    h += X.sec(`Lyt, når nogen læser det, ${F.n} siger.`, () => tekst(F.l, { t: F.t, p: F.p, sz: 80, fs: 19 }));
    h += X.sec(`Giv ${F.n} tre kommentarer. Skriv dem færdige.`, () => TRE3.map((s) => start(s, { h: 54 }) + X.lines(1, { h: 52 })).join(''), { gap: 2 });
    h += X.sec('Hvilken siger du først? Fortæl hvorfor.', () => sjekk(['Jeg har valgt.', 'Jeg har fortalt hvorfor.'], 46));
  } else {
    h += X.sec('Lyt til en i klassen. Skriv bagefter.', () => linje('Navn', { lw: 56, h: 52 }) + linje('Emne', { lw: 56, h: 52 }) + TRE3.map((s) => start(s, { h: 54 }) + X.lines(1, { h: 52 })).join(''), { gap: 1 });
    h += X.sec(X.nth(['Hvilket godt råd vil du give til en, der skal fortælle noget?', 'Hvad er en god kommentar?', 'Hvad kan man gøre, når man ikke forstår det, en anden siger?', 'Hvordan kan du vise, at du lytter?', 'Hvilken kommentar vil du helst selv have?'], v), () => X.lines(2, { h: 54 }));
    h += X.sec('Hvad vil du prøve næste gang?', () => X.lines(1, { h: 54 }));
  }
  X.note('Vi siger noget om det, der blev fortalt, og måden, det blev fortalt på, ikke om stemmen, sproget eller tøjet. Den, der får en kommentar, siger bare tak. »Jeg undrer mig over« viser, at vi har hørt efter.');
  return h;
}

/* ================================================================ G2-732 */
function tegndikt({ level, v }, rng) {
  const F = X.nth(B.SCENE, v), G = X.nth(B.SCENE, v + 1); let h = '';
  if (level === 1) {
    X.readAloud('Læs én sætning ad gangen, to gange, og vent, til alle har tegnet', F.s.map((s, i) => `${i + 1}. ${s}`).join('\n'));
    h += X.sec('Lyt til læreren, og tegn det, du hører.', () => felt(F.t, W, 330));
    h += X.sec('Se på din tegning. Sæt ring om svaret.', () => spm2(rng, F.sp, { n: 3, calc: 'scene', fs: 16 }));
    h += X.sec('Vis tegningen til en anden. Hvad er ens, og hvad er forskelligt?', () => sjekk(['Vi har sammenlignet.', 'Vi fandt noget, der er forskelligt.'], 46));
  } else if (level === 2) {
    h += X.sec('Læs for en ven. Vennen tegner på et stykke papir. Sig ikke mere!', () => tekst(F.s, { t: F.t, fs: 19, numbers: true }));
    h += X.sec('Byt. Vennen læser den tekst, læreren har skrevet, og du tegner.', () => felt('', W, 200)); X.readAloud('Vennen læser dette', G.s.join('\n'));
    h += X.sec('Hvad var svært at forstå? Skriv en bedre sætning.', () => X.lines(2, { h: 54 }));
    X.note(`Den anden elev skal have sin egen tekst at læse. Skriv de fem sætninger ovenfor på tavlen eller på et kort.`);
  } else {
    h += X.sec(`Tegn et enkelt billede med fem ting: ${X.nth(['på stranden', 'i rumskibet', 'i skoven', 'i køkkenet', 'på legepladsen'], v)}. Vis det ikke!`, () => felt('', W, 176));
    h += X.sec('Skriv, hvad vennen skal tegne. Sig, hvor hver ting er.', () => X.cream(['over', 'under', 'foran', 'bag', 'til venstre', 'til højre'].map((s) => X.t(s, 18)).join(''), W, 42, 'justify-content:space-around;') + X.lines(5, { h: 53 }), { gap: 4 });
    h += X.sec('Læs for vennen, og sammenlign. Hvad blev forskelligt?', () => X.lines(1, { h: 54 }));
  }
  X.note('Her øver vi os i at sige præcis det, den anden har brug for at vide. Når tegningerne bliver forskellige, er det tit sætningen, der mangler noget. Tal om, hvilket ord der ville have hjulpet.');
  return h;
}

/* ================================================================ G2-659 */
function vennlig({ level, v }, rng) {
  const L = step(B.BE, v, 5, 3, 'be'); let h = '';
  const hode = () => X.cream(['vil du', 'må jeg', 'gider du', 'undskyld', 'tak'].map((s) => X.t(s, 19)).join(''), W, 44, 'justify-content:space-around;');
  if (level === 1) {
    h += X.sec('Hvilken sætning er venlig og tydelig? Sæt ring om den.', () => { const pos = X.positions(rng, 5, 2); return L.map((q, i) => X.card(X.col(X.row(X.num(i) + X.t(q[0], 18), 8) + `<div style="padding-left:28px">${wpick(rng, q[1], [q[2]], pos[i], { fs: 17, h: 34, pad: 11, gap: 10, calc: 'be:' + q[0], cls: 'no-pos' })}</div>`, 4), W, 76, 'padding:0 14px;')).join(''); }, { gap: 6 });
    h += X.sec('Ord, der gør det venligt. Læs dem højt.', hode);
    h += X.sec('Bed om at låne noget. Skriv.', () => start('Må jeg', { h: 56 }));
  } else if (level === 2) {
    h += X.sec('Hvad siger du? Sæt ring om den bedste sætning.', () => { const pos = X.positions(rng, 3, 3); return B.BE.filter((x) => !L.includes(x)).slice(0, 3).map((q, i) => X.card(X.col(X.row(X.num(i) + X.t(q[0], 18, { style: `color:${T.teal}` }), 8) + `<div style="padding-left:28px">${wpick(rng, q[1], [q[2], q[3]], pos[i], { fs: 16, h: 32, pad: 10, gap: 5, vertical: true, calc: 'be:' + q[0], cls: 'no-pos' })}</div>`, 4), W, 146, 'padding:4px 14px;')).join(''); }, { gap: 6 });
    h += X.sec('Sig det samme på en venlig måde. Skriv.', () => step(B.OMBE, v, 2, 1, 'om').map(([a, b]) => X.t(`»${a}«`, 19) + X.open(b + ' (andre svar kan også passe)', X.lines(1, { h: 54 }), 'ombe')).join(''), { gap: 3 });
  } else {
    h += X.sec('Sig det samme på en venlig og tydelig måde. Skriv.', () => step(B.OMBE3, v, 4, 2, 'om').map(([a, b]) => X.t(`»${a}«`, 19) + X.open(b + ' (andre svar kan også passe)', X.lines(1, { h: 54 }), 'ombe')).join(''), { gap: 3 });
    const r = X.nth(B.ROLLE, v); h += X.sec(`Spil sammen: ${r} Skriv, hvad I siger.`, () => X.row(['Du', 'Den anden'].map((s) => `<div data-dk-box style="width:${H2}px">${X.small(s, null, `font-weight:800;color:${T.teal}`)}</div>`).join(''), 10) + [0, 1].map(() => X.row(X.lines(1, { w: H2, h: 54 }) + X.lines(1, { w: H2, h: 54 }), 10)).join(''), { gap: 2 });
    h += X.sec('Hvad siger du, når svaret er nej? Skriv.', () => X.lines(1, { h: 54 }));
  }
  X.note('Dansk har ikke ét ord, der betyder det samme som »please«. Vi bruger »må jeg«, »vil du« og »tak«, og tonen betyder meget. En kort besked er ikke i sig selv uhøflig: »Stop!« er rigtigt, når noget er farligt.');
  return h;
}

/* ================================================================ G2-181 the same message, other words */
function beskjed({ level, v }, rng) {
  const L = step(B.BESKJED, v, 6, 3, 'bk'); let h = '';
  if (level === 1) {
    const N = step(B.TONER, v, 5, 2, 'to'), it = X.unpat(rng, N, (x) => x[1] === 0);
    h += X.sec('Bliver man glad eller ked af det, når man hører det? Sæt ring.', () => it.map(([s, k], i) => rowCard(i, `<div style="width:380px;margin-right:auto">${X.p(`»${s}«`, 380, 19, { lh: 24 })}</div>` + X.pick([{ html: face(0, 40), text: 'glad' }, { html: face(2, 40), text: 'ked af det' }], k, { h: 46, minW: 58, pad: 3, gap: 10, cls: 'no-pos', calc: 'tone:' + s }), 60, W, 'justify-content:space-between')).join(''), { gap: 6 });
    h += X.sec('Vælg en af de sætninger, der gør nogen glad. Skriv den.', () => X.lines(1, { h: 56 }));
    h += X.sec('Tegn en, der siger noget rart til en anden.', () => X.draw('', 130), { grow: true });
  } else if (level === 2) {
    h += X.sec('Hvilken sætning siger det på en bedre måde? Sæt ring om den.', () => { const pos = X.positions(rng, 6, 2); return L.map((q, i) => X.card(X.col(X.row(X.num(i) + X.t(`»${q[0]}«`, 18), 8) + `<div style="padding-left:28px">${wpick(rng, q[1], [q[2]], pos[i], { fs: 16, h: 32, pad: 9, gap: 8, calc: 'beskjed:' + q[0], cls: 'no-pos' })}</div>`, 3), W, 72, 'padding:0 14px;')).join(''); }, { gap: 6 });
    h += X.sec('Skriv noget, man gerne vil høre fra andre.', () => X.lines(1, { h: 56 }));
    h += X.sec('Hvorfor kan den samme besked gøre en glad eller ked af det?', () => sjekk(['Vi har talt om det.'], 44));
  } else {
    h += X.sec('Sig det på en bedre måde. Den anden skal stadig forstå, hvad du vil.', () => step(B.OMSKRIV, v, 4, 2, 'ok').map(([a, b]) => X.t(`»${a}«`, 19) + X.open(b + ' (andre svar kan også passe)', X.lines(1, { h: 54 }), 'omskriv')).join(''), { gap: 3 });
    h += X.sec('Sig sætningen på to måder: først venligt, så drillende.', () => X.cream(X.row(face(0, 40) + X.t(`»${X.nth(B.TONE, v)}«`, 22) + face(1, 40), 26), W, 58, 'justify-content:center;'));
    h += X.sec('Ordene var de samme. Hvad var forskellen? Skriv.', () => X.lines(2, { h: 54 }));
  }
  X.note('Det handler om ordene, ikke om at finde ud af, hvem der er ond. Brug kun sætningerne på arket, aldrig noget, der er sket i klassen. Nogle vil være uenige om, hvad der sårer; det er en god samtale. Man må altid sige tydeligt til, når noget er galt.');
  return h;
}

/* ================================================================ G2-717 two genders, the definite form */
function koen({ level, v }, rng) {
  const O = B.ORD, alle = Object.keys(O).filter((w) => !['kat', 'hus'].includes(w)), art = (w) => O[w][0], best = (w) => O[w][1]; let h = '';
  const N = level === 1 ? 6 : level === 2 ? 4 : 3, E = step(alle.filter((w) => art(w) === 'en'), v, N, 3, 'en'), T2 = step(alle.filter((w) => art(w) === 'et'), v, N, 2, 'et');
  const all = X.unpat(rng, E.concat(T2), (w) => art(w) === 'et');
  const mark = (w) => { const b = best(w), e = b.endsWith('en') ? 'en' : 'et', k = /e$/.test(w) ? 1 : 2; return `${b.slice(0, -k)}<span style="${D.RM}">${e.slice(-k)}</span>`; };
  const hode = () => X.row([['kat', 'en kat'], ['hus', 'et hus']].map(([p, s]) => X.cream(X.row(pc(p, 46) + X.t(s, 21) + D.arrow + X.t(best(p), 23, { html: mark(p) }), 12), H2, 60, 'justify-content:center;')).join(''), 10);
  /* the wrong ending: et for en and the other way round */
  const forkert = (w) => best(w).slice(0, -1) + (art(w) === 'en' ? 't' : 'n');
  if (level === 1) {
    h += X.sec('Ordet får en endelse, når vi peger på netop den ene.', hode);
    h += X.sec('En eller et? Sæt ring om det rigtige.', () => { const q = X.unpat(rng, E.slice(0, 3).concat(T2.slice(0, 3)), (w) => art(w) === 'et'); X.names(q); return X.grid(q.map((w) => X.card(X.row(X.pick(['en', 'et'], art(w) === 'en' ? 0 : 1, { fs: 17, h: 34, minW: 36, pad: 4, gap: 4, calc: 'art:' + w }) + pc(w, 44) + X.t(w, 17), 6), third, 66, 'padding:0 8px;')), 3, 6); });
    h += X.sec('Hvilket ord er rigtigt, når vi peger? Sæt ring om det.', () => { const q = X.unpat(rng, E.slice(3, 6).concat(T2.slice(3, 6)), (w) => art(w) === 'et'), pos = X.positions(rng, 6, 2); X.names(q); return X.grid(q.map((w, i) => X.card(X.row(pc(w, 50) + wpick(rng, best(w), [forkert(w)], pos[i], { fs: 18, h: 35, pad: 8, gap: 6, calc: 'bform:' + w }), 9), H2, 66, 'padding:0 12px;')), 2, 6); });
    h += X.sec('Skriv to ord mere på samme måde: en kat – katten.', () => X.row(X.lines(1, { w: H2, h: 54 }) + X.lines(1, { w: H2, h: 54 }), 10)); X.pushKey(`${X.page().sec}a`, 'for eksempel: en stol – stolen, et bord – bordet');
  } else if (level === 2) {
    h += X.sec('Nogle ord har en, andre har et. Læs.', hode);
    h += X.sec('Skriv en eller et og så ordet, når du peger på det.', () => { X.names(all); return X.grid(all.map((w) => X.card(X.row(pc(w, 46) + X.ans(art(w), { w: 46, h: 36, calc: 'art:' + w }) + `<div style="width:58px">${X.t(w, 16.5)}</div>` + X.open(best(w), X.lines(1, { w: H2 - 192, h: 46, write: best(w) }), 'bform:' + w), 6), H2, 64, 'padding:0 8px;')), 2, 6); });
    h += X.sec('Skriv en sætning om noget i klassen. Brug ordet to gange.', () => X.cream(X.t('Jeg ser et vindue. Vinduet er åbent.', 19), W, 42, 'justify-content:center;') + X.lines(2, { h: 54 }), { gap: 4 });
  } else {
    const q = all.slice(0, 4), rest = step(['kop', 'sæk', 'bus', 'hat', 'sok', 'top'], v, 2, 1, 'd2').concat(step(['stol', 'bil', 'ko', 'sten', 'måne'], v, 2, 1, 'd1')), bf = { kop: 'koppen', 'sæk': 'sækken', bus: 'bussen', hat: 'hatten', sok: 'sokken', top: 'toppen', stol: 'stolen', bil: 'bilen', ko: 'koen', sten: 'stenen', 'måne': 'månen' };
    h += X.sec('Se på billedet. Skriv de to ord, der mangler, hver gang.', () => { X.names(q); X.pushKey; return q.map((w) => X.card(X.row(pc(w, 50) + X.t('Jeg ser', 18) + X.open(`${art(w)} ${w}`, X.lines(1, { w: 146, h: 48, write: `${art(w)} ${w}` }), 'ubest:' + w) + X.t('.', 18, { read: false }) + X.open(cap(best(w)), X.lines(1, { w: 124, h: 48, write: cap(best(w)) }), 'best:' + w) + X.t(O[w][2] + '.', 17), 7), W, 66, 'padding:0 12px;')).join(''); }, { gap: 6 });
    h += X.sec('Skriv ordene, når du peger på dem. To af dem får to ens konsonanter.', () => X.grid(X.unpat(rng, rest, (w) => /(.)\1/.test(bf[w])).map((w) => X.row(`<div style="width:74px">${X.t(w, 22)}</div>` + D.arrow + X.open(bf[w], X.lines(1, { w: H2 - 134, h: 52, write: bf[w] }), 'bform:' + w), 8)), 2, 4));
    h += X.sec('Skriv to sætninger om et af billederne.', () => X.lines(2, { h: 54 }));
  }
  X.note('Dansk har to køn: fælleskøn med en og intetkøn med et. Endelsen er den samme som det lille ord: en kat – katten, et hus – huset. Man kan ikke høre på et nyt ord, om det er en eller et; derfor lærer vi det sammen med ordet. T i huset siges som et blødt d.');
  return h;
}

/* ================================================================ G2-718 */
/** three drawn things that grow: towers, pencils, snakes */
function rekke3(k, order) {
  const h = [34, 62, 92], f = `stroke="${T.ink}" stroke-width="2.6" stroke-linejoin="round"`;
  return X.row(order.map((o, i) => { const s = k === 0 ? `<svg width="120" height="104" viewBox="0 0 120 104" style="display:block"><rect x="38" y="${100 - h[o]}" width="44" height="${h[o]}" rx="3" fill="${[T.coral, T.teal, T.creamDeep][i]}" ${f}/>${Array.from({ length: [1, 2, 3][o] }, (_, j) => `<rect x="54" y="${100 - h[o] + 9 + j * 26}" width="12" height="13" fill="#FFFFFF" ${f}/>`).join('')}</svg>` : k === 1 ? `<svg width="120" height="104" viewBox="0 0 120 104" style="display:block"><path d="M10 52 H${40 + o * 28} l14 8 l-14 8 H10 Z" fill="${[T.teal, T.creamDeep, T.coral][i]}" ${f}/><path d="M${40 + o * 28} 52 l14 8 l-14 8 Z" fill="#FFFFFF" ${f}/></svg>` : `<svg width="120" height="104" viewBox="0 0 120 104" style="display:block"><circle cx="60" cy="${100 - [16, 28, 42][o]}" r="${[16, 28, 42][o]}" fill="${[T.creamDeep, T.coral, T.teal][i]}" ${f}/><path d="M${60 - [16, 28, 42][o] * 0.6} ${100 - [16, 28, 42][o] * 1.2} q${[6, 10, 16][o]} -${[7, 12, 18][o]} ${[12, 20, 30][o]} 0" fill="none" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round"/></svg>`; return X.col(svgBox(s, 120, 104) + `<span class="no-t" data-dk-box style="font-size:19px;line-height:24px;color:${T.teal}">${'ABC'[i]}</span>`, 1, 'align-items:center'); }).join(''), 26);
}
const REK = [['høj', 'højere', 'højest', 'tårnet', 'tårn'], ['lang', 'længere', 'længst', 'blyanten', 'blyant'], ['stor', 'større', 'størst', 'bolden', 'bold']];
function grader({ level, v }, rng) {
  const G = step(B.GRAD, v, 4, 2, 'gr'), UR = B.UREG, U = step(UR, v, 2, 1, 'ur'), kx = (v - 1) % 3, R = REK[kx], orders = [[1, 0, 2], [2, 0, 1], [0, 2, 1], [1, 2, 0], [2, 1, 0]], o = orders[(v - 1) % 5]; let h = '';
  const at = (k) => 'ABC'[o.indexOf(k)];
  if (level === 1) {
    h += X.sec('Vi sammenligner. Læs ordene.', () => X.cream(X.row(X.t('hurtig', 21) + D.arrow + X.t('hurtigere', 21) + D.arrow + X.t('hurtigst', 21), 16), W, 42, 'justify-content:center;'));
    h += X.sec('Se på billedet. Skriv A, B eller C.', () => X.card(rekke3(kx, o), W, 138, 'justify-content:center;') + X.grid([[`Hvilken ${R[4]} er ${R[1]} end begge de andre?`.replace('Hvilken tårn', 'Hvilket tårn'), at(2)], [`Hvilken ${R[4]} er ${R[1]} end kun én af de andre?`.replace('Hvilken tårn', 'Hvilket tårn').replace('én', kx ? 'én' : 'ét'), at(1)]].map(([q, a]) => X.card(X.row(X.p(q, H2 - 92, 18, { lh: 22 }) + X.ans(a, { w: 44, h: 38, calc: 'abc:' + q }), 10), H2, 56, 'padding:0 12px;')), 2, 6), { gap: 7 });
    h += X.sec('Hvilket ord passer? Sæt ring om det.', () => { const big = o.indexOf(2) , sm = o.indexOf(0), md = o.indexOf(1), LO = [['lavere', 'lavest'], ['kortere', 'kortest'], ['mindre', 'mindst']][kx], q = [[`${cap(R[4])} ${'ABC'[sm]} er _ end ${R[4]} ${'ABC'[md]}.`, LO[0], [LO[1]]], [`${cap(R[4])} ${'ABC'[big]} er _ af alle.`, R[2], [R[1]]]].concat(step(B.GSETN.filter((x) => !/te$/.test(x[1]) && x[1] !== 'større' && ![R[1], LO[0]].includes(x[1])), v, 3, 2, 'gs').map((x) => [x[0], x[1], [x[2][1]]])); return hull(rng, q, { calc: 'grad', h: 50, minW: 78, ofs: 18 }); }, { gap: 6 });
    h += X.sec('Skriv sætningen færdig.', () => start('Jeg er ældre end', { h: 54 }));
  } else if (level === 2) {
    const t = X.unpat(rng, G.concat(U), (x) => G.includes(x)), w3 = (W - 40) / 3;
    h += X.sec('Skriv det ord, der mangler i hver række.', () => X.row(['', 'mere', 'mest'].map((s, i) => `<div data-dk-box style="width:${w3}px">${s ? X.small(s, null, `font-weight:800;color:${T.teal}`) : ''}</div>`).join(''), 12) + t.map((x, i) => X.row(x.map((w, k) => (k === 1 + (i % 2) ? X.open(w, X.lines(1, { w: w3, h: 53, write: w }), 'bgrad:' + x[0] + ':' + k) : `<div style="width:${w3}px">${X.t(w, 22)}</div>`)).join(''), 12)).join(''), { gap: 2 });
    h += X.sec('Hvilket ord passer? Sæt ring om det.', () => hull(rng, step(fri(B.GSETN, t, 'større'), v, 4, 2, 'g2'), { calc: 'grad', h: 50, w: 290, minW: 62, ofs: 17 }), { gap: 6 });
    h += X.sec('Sammenlign to dyr. Skriv en sætning.', () => X.lines(1, { h: 54 }));
  } else {
    const REG = step(B.GRAD, v, 2, 2, 'g3'), IR = [[0, 1], [2, 3], [0, 2], [1, 3], [0, 3]][(v - 1) % 5].map((i) => UR[i]), U4 = X.unpat(rng, REG.concat(IR), (x) => IR.includes(x)); h += X.sec('To af ordene bliver helt anderledes. Skriv alle.', () => X.row(['', 'mere', 'mest'].map((s, i) => `<div data-dk-box style="width:${i ? (W - 116) / 2 : 96}px">${s ? X.small(s, null, `font-weight:800;color:${T.teal}`) : ''}</div>`).join(''), 10) + U4.map((x) => X.row(`<div style="width:96px">${X.t(x[0], 22)}</div>` + [1, 2].map((k) => X.open(x[k], X.lines(1, { w: (W - 116) / 2, h: 53, write: x[k] }), 'bgrad:' + x[0] + ':' + k)).join(''), 10)).join(''), { gap: 2 });
    h += X.sec('Skriv ordet i den rigtige form.', () => step(fri(B.GSETN3.filter((x) => !IR.some((y) => y.includes(x[1])) && !REG.some((y) => y.includes(x[1]))), []), v, 3, 2, 'gt').map(([s, r, x], i) => rowCard(i, `<div style="width:360px;margin-right:auto">${X.p(s.replace('_', '____'), 360, 18, { lh: 22 })}</div>` + X.small('(' + x[0] + ')') + X.open(r, X.lines(1, { w: 140, h: 48, write: r }), 'grad:' + s), 56, W, 'justify-content:space-between')).join(''), { gap: 6 });
    h += X.sec('Find tre ting i klassen. Sammenlign dem i to sætninger.', () => X.lines(3, { h: 54 }));
  }
  X.note('Ord som sød, sødere, sødest er tillægsord, og vi siger, at vi gradbøjer dem. Lange ord får tit mere og mest: mere spændende, mest spændende. De fire på arkene, der bliver helt anderledes, er stor, lille, god og gammel. Lang bliver til længere og længst.');
  return h;
}

/* ================================================================ G2-001 */
/** a white onion, drawn for the page: the library has only a brown and a red one */
const HVIDTLOEG = `<svg width="50" height="50" viewBox="0 0 50 50" style="display:block"><g stroke="${T.ink}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M22 13 Q20 6 15 3 M25 12 Q25 5 26 1 M28 13 Q30 7 35 4" fill="none" stroke="${T.teal}" stroke-width="2.6"/><path d="M25 11 C28 16 44 18 44 31 C44 41 34 45 25 45 C16 45 6 41 6 31 C6 18 22 16 25 11 Z" fill="#FFFFFF"/><path d="M25 13 C19 22 17 34 23 44 M25 13 C31 22 33 34 27 44 M23 14 C12 22 10 34 16 42 M27 14 C38 22 40 34 34 42" fill="none" stroke="${T.inkSoft}" stroke-width="1.3"/><path d="M21 45 l-2 4 M25 45 v4 M29 45 l2 4" fill="none"/></g></svg>`;
function sammensatt({ level, v }, rng) {
  const S = step(B.SAERSKR, v, level === 1 ? 4 : 1, 2, 'ss'), M = step(B.SETTSAM, v, 4, 2, 'sm'); let h = '';
  const deler = (a) => (P[a] ? pc(a, 44) : '');
  if (level === 1) {
    h += X.sec('Sig ordet. Læg mærke til, at ét ord siges uden pause.', () => X.row([['hvidløg', 'hvidløg'], ['', 'hvidt løg']].map(([p, s]) => X.cream(X.row((p ? pc(p, 50) : HVIDTLOEG) + X.t(s, 24), 14), H2, 60, 'justify-content:center;')).join(''), 10));
    h += X.sec('Hvad betyder det? Sæt ring om svaret.', () => { const q = X.unpat(rng, S.map((x, i) => ((i + v) % 2 ? [x[0], x[2], x[3]] : [x[1], x[3], x[2]])), (x) => !/ /.test(x[0])), pos = X.positions(rng, 4, 2); return q.map((x, i) => X.card(X.col(X.row(X.num(i) + X.t(x[0], 21, { style: `color:${T.coral}` }), 8) + `<div style="padding-left:28px">${wpick(rng, x[1], [x[2]], pos[i], { fs: 16, h: 32, pad: 9, gap: 8, calc: 'sbet:' + x[0], cls: 'no-pos' })}</div>`, 3), W, 74, 'padding:0 14px;')).join(''); }, { gap: 6 });
    h += X.sec('Sæt sammen til ét ord. Skriv det.', () => X.grid(M.map(([a, b, r]) => X.card(X.row(deler(a) + `<div style="width:${P[a] ? 92 : 138}px">${X.p(`${a} + ${b}`, P[a] ? 92 : 138, 17, { lh: 21 })}</div>` + X.open(r, X.lines(1, { w: H2 - (P[a] ? 178 : 178), h: 48, write: undefined }), 'sett:' + r), 8), H2, 64, 'padding:0 10px;')), 2, 6));
  } else if (level === 2) {
    h += X.sec('Sæt sammen til ét ord. Skriv det.', () => X.grid(M.map(([a, b, r]) => X.card(X.row(deler(a) + `<div style="width:${P[a] ? 92 : 138}px">${X.p(`${a} + ${b}`, P[a] ? 92 : 138, 17, { lh: 21 })}</div>` + X.open(r, X.lines(1, { w: H2 - 178, h: 48 }), 'sett:' + r), 8), H2, 64, 'padding:0 10px;')), 2, 6));
    h += X.sec('Hvilket ord passer i sætningen? Sæt ring om det.', () => hull(rng, step([['Der er _ i suppen.', 'hvidløg', ['hvid løg']], ['Jonas sparker til en _.', 'fodbold', ['fod bold']], ['Lillebror leger med en rød _.', 'legebil', ['lege bil']], ['Far spiser _ med rejer.', 'smørrebrød', ['smørre brød']], ['Vi har _ på pizzaen.', 'ananasringe', ['ananas ringe']], ['Bland mel og æg i en stor _.', 'røreskål', ['røre skål']], ['Hun lærer os at læse. Hun er vores _.', 'dansklærer', ['dansk lærer']]], v, 4, 2, 'sh'), { calc: 'sset', h: 50, w: 330, ofs: 17, minW: 80 }), { gap: 6 });
    h += X.sec('Find fejlen på sedlen. Skriv ordet rigtigt.', () => X.grid(step(B.SKILT, v, 4, 2, 'sk').map(([s, r]) => X.card(X.col(X.t(s, 17, { read: false }) + X.open(r, X.lines(1, { w: H2 - 28, h: 47, write: r }), 'skilt'), 2), H2, 82, 'padding:4px 14px;')), 2, 6));
  } else {
    h += X.sec('Find fejlen på hver seddel. Skriv ordet rigtigt.', () => X.grid(step(B.SKILT3, v, 6, 3, 's3').map(([s, r]) => X.card(X.col(X.t(s, 17, { read: false }) + X.open(r, X.lines(1, { w: H2 - 28, h: 47, write: r }), 'skilt'), 2), H2, 80, 'padding:4px 14px;')), 2, 6));
    const q = S[0]; h += X.sec('Hvad er forskellen? Tegn begge.', () => X.row([q[0], q[1]].map((s) => X.col(X.t(s, 20, { style: `color:${T.coral}` }) + felt('', H2, 110), 3)).join(''), 10)); X.pushKey(`${X.page().sec}a`, `${q[0]}: ${q[2]}`); X.pushKey(`${X.page().sec}b`, `${q[1]}: ${q[3]}`);
    h += X.sec('Lav tre nye ord med ordet bold eller bog. Skriv dem.', () => X.row([0, 1, 2].map(() => X.lines(1, { w: third, h: 54 })).join(''), 8)); X.pushKey(`${X.page().sec}a`, 'for eksempel: fodbold, snebold, boldspil; kogebog, bogreol, bogstav');
    h += X.sec('Skriv en sjov sætning med et af ordene.', () => X.lines(1, { h: 54 }));
  }
  X.note('Når to ord bliver til ét, siger vi dem uden pause og med mest tryk på det første: HVIDløg. Er der tryk på begge, er det to ord: HVIDT LØG. Nogle ord får et s eller et e imellem: landsby, hundehus. På dansk skriver vi sammensatte ord i ét ord, også de lange.');
  return h;
}

/* ================================================================ G2-724 */
function toord({ level, v }, rng) {
  const L = step(B.TO, v, 5, 2, 'to2'); let h = '';
  if (level === 1) {
    h += X.sec('Det samme ord, to ting. Læs.', () => X.row(['Vi leger på en bakke.', 'Maden står på en bakke.'].map((s) => X.cream(X.t(s, 19, { html: esc(s).replace(/(?<= )bakke/, `<span style="${D.RM}">bakke</span>`) }), H2, 46, 'justify-content:center;')).join(''), 10));
    h += X.sec('Hvad betyder ordet med streg under? Sæt ring om svaret.', () => { const q = L.filter((x) => x[0] !== 'bakke').slice(0, 4).map((x, i) => { const a = (i + v) % 2; return [x[0], x[1 + a][0], x[1 + a][1], x[2 - a][1]]; }), pos = X.positions(rng, q.length, 2); return q.map(([w, s, r, x], i) => X.card(X.col(X.row(X.num(i) + X.t(s, 19, { html: esc(s).replace(new RegExp(`(?<!\\p{L})(${w}\\p{L}*)`, 'u'), `<span style="${D.RM}">$1</span>`) }), 8) + `<div style="padding-left:28px">${wpick(rng, r, [x], pos[i], { fs: 15.5, h: 32, pad: 8, gap: 7, calc: 'tobet:' + s, cls: 'no-pos' })}</div>`, 4), W, 80, 'padding:0 14px;')).join(''); }, { gap: 7 });
    const w = ['krone', 'fluer', 'ben', 'ris', 'rod'].map((k) => B.TO.find((x) => x[0] === k))[(v + 1) % 5]; h += X.sec(`Tegn to forskellige ting, som ordet »${w[0]}« kan betyde.`, () => X.row([0, 1].map(() => felt('', H2, 140)).join(''), 10)); X.pushKey(`${X.page().sec}a`, `${w[1][1]}; ${w[2][1]}`);
  } else if (level === 2) {
    h += X.sec('Det samme ord mangler i begge sætninger. Skriv det.', () => L.slice(0, 4).map((x, i) => { const g = (s) => s.replace(new RegExp(`(?<!\\p{L})${x[0]}`, 'u'), '____'); return X.card(X.row(X.num(i) + X.col([x[1][0], x[2][0]].map((s) => X.p(g(s), 380, 18, { lh: 23 })).join(''), 3, 'margin-right:auto') + X.open(x[0], X.lines(1, { w: 130, h: 50, write: x[0] }), 'tohull:' + x[0]), 10), W, 80, 'padding:0 14px;'); }).join('') + X.cream(L.slice(0, 5).map((x) => x[0]).slice().sort((a, b) => a.localeCompare(b, 'da')).map((s) => X.t(s, 19)).join(''), W, 42, 'justify-content:space-around;') + X.small('Ét ord bliver til overs.'), { gap: 6 });
    h += X.sec('Skriv en sætning med det ord, der blev til overs.', () => X.lines(1, { h: 54 }));
    h += X.sec('Find på en gåde til en ven. Ordet skal betyde to ting.', () => X.lines(2, { h: 54 }));
  } else {
    h += X.sec('Skriv to sætninger til hvert ord. Ordet skal betyde to forskellige ting.', () => L.slice(0, 3).map((x, i) => { X.pushKey(`${X.page().sec}${'abc'[i]}`, `${x[0]}: ${x[1][1]}; ${x[2][1]}`); return X.row(`<div style="width:76px">${X.t(x[0], 22, { style: `color:${T.coral}` })}</div>` + X.col(X.lines(2, { w: W - 86, h: 53 }), 0), 10); }).join(''), { gap: 6 });
    h += X.sec('Lav en vittighed eller en gåde med et af ordene.', () => X.cream(X.p('Hvilken mus spiser aldrig ost? Den, der ligger ved computeren!', W - 40, 18, { lh: 23, align: 'center' }), W, 48, 'justify-content:center;') + X.lines(2, { h: 54 }), { gap: 4 });
    h += X.sec('Tegn vittigheden.', () => X.draw('', 96), { grow: true });
  }
  X.note('Ordene staves ens, og de fleste lyder også ens; det er sætningen, der viser, hvad de betyder. Lad gerne elever, der kan flere sprog, fortælle om sådanne ord på deres sprog.');
  return h;
}

const PAGES = {
  'G2-727': { fn: prat, mode: 'prat', short: 'samtale i gruppen', stage: 17, aim: 'Eleven siger, hvad den mener, giver en grund og bygger videre på det, andre siger.', hint: 'Lad eleverne lægge en brik på bordet, hver gang de har sagt noget. Så ser alle, hvem der ikke har talt endnu.' },
  'G2-728': { fn: nytt, mode: 'nytt', short: 'fortæl en nyhed', stage: 17, aim: 'Eleven fortæller en nyhed, så de, der lytter, får at vide hvem, hvor, hvornår, hvad og hvordan det endte.', hint: 'Hav en fast dag om ugen, hvor to elever fortæller.' },
  'G2-730': { fn: presenter, mode: 'presenter', short: 'fortæl om et dyr', stage: 17, aim: 'Eleven laver stikord om et dyr og fortæller ud fra dem foran andre.', hint: 'Vis forskellen: Læs først en tekst op, og fortæl så det samme med fire kort.' },
  'G2-731': { fn: kommentar, mode: 'kommentar', short: 'lyt, og giv en kommentar', stage: 17, aim: 'Eleven lytter til en anden og giver en kommentar, der hjælper.', hint: 'Hæng de tre begyndelser op på væggen: Jeg kunne godt lide, at … Jeg lærte, at … Jeg undrer mig over …' },
  'G2-732': { fn: tegndikt, mode: 'tegndikt', short: 'tegn det, jeg siger', stage: 17, aim: 'Eleven giver og følger mundtlige beskeder om, hvor ting er.', hint: 'Stil en bog op mellem de to, så ingen kan se den andens papir.' },
  'G2-659': { fn: vennlig, mode: 'vennlig', short: 'venligt og tydeligt', stage: 17, aim: 'Eleven beder om noget på en måde, der er både venlig og tydelig.', hint: 'Sig »Vil du lukke døren?« med tre forskellige stemmer, og tal om forskellen.' },
  'G2-181': { fn: beskjed, mode: 'beskjed', short: 'samme besked, andre ord', stage: 17, aim: 'Eleven ser, at ord og tone kan såre eller glæde, og finder en bedre måde at sige det samme på.', hint: 'Spil sætningerne med dukker eller figurer, ikke med navne på elever.' },
  'G2-717': { fn: koen, mode: 'koen', short: 'en, et og bestemt form', stage: 17, aim: 'Eleven bruger en og et og giver ordet den rigtige endelse, når den peger på netop den ene.', hint: 'Gå rundt, og peg: »en stol, stolen; en bog, bogen; et bord, bordet«.' },
  'G2-718': { fn: grader, mode: 'grader', short: 'sød, sødere, sødest', stage: 17, aim: 'Eleven sammenligner ting og bruger den rigtige form af ordet, også når det bliver helt anderledes.', hint: 'Stil tre blyanter, tre bøger eller tre tårne af klodser op, og sammenlign.' },
  'G2-001': { fn: sammensatt, mode: 'sammensatt2', short: 'ét ord eller to?', stage: 17, aim: 'Eleven skriver sammensatte ord i ét ord og hører forskel på ét ord og to.', hint: 'Saml på sjove skilte, hvor et ord er delt.' },
  'G2-724': { fn: toord, mode: 'toord', short: 'ét ord, to betydninger', stage: 17, aim: 'Eleven finder ud af, hvad et ord betyder, ved at se på sætningen rundt om det.', hint: 'Lav en liste på væggen over ord, der betyder to ting.' },
};
module.exports = { PAGES, build: D.builder(PAGES) };
