/**
 * _no-lit-2-sider-d.js: Norwegian 2. trinn: talking and presenting (G2-727, 728, 730, 731, 732, 659, the new G2-181), word classes
 * (G2-717, G2-718) and word knowledge (G2-001, G2-724). Texts: data/literacy/no-lit-2-snakk.js.
 */
'use strict';
const D = require('./_no-lit-2-deler.js');
const { X, W, T, esc, H2, P, pc, third, fourth, step, fri, tekst, bank, velg, hull, hullskriv, valg, felt, linje, huskeliste, rowCard, wpick, sjekk, start, mix, face, spm2, svgBox } = D;
const B = require('../../../data/literacy/no-lit-2-snakk.js');
const cap = (s) => s[0].toUpperCase() + s.slice(1);
/** a child that says something: name and words in a bubble */
const sier = (n, s, o = {}) => X.cream(X.row(`<span class="no-t" data-dk-box style="font-size:17px;line-height:22px;color:${o.c || T.coral};width:${o.nw || 76}px">${esc(n)}:</span>` + X.p(`«${s}»`, (o.w || W) - (o.nw || 76) - 44, o.fs || 18, { lh: 23 }), 8), o.w || W, o.h || 48, 'padding:0 14px;');

/* ================================================================ G2-727 */
function prat({ level, v }, rng) {
  const F = X.nth(B.PRAT, v), BY = step(B.BYGG, v, 4, 2, 'by'); let h = '';
  const st = ['Jeg er enig fordi …', 'Jeg er uenig fordi …', 'Fortell mer om …'];
  const hode = () => X.row(st.map((s) => X.cream(X.p(s, third - 24, 17, { lh: 21, align: 'center' }), third, 46, 'justify-content:center;')).join(''), 8);
  if (level === 1) {
    h += X.sec('Hvilket svar bygger videre på det første? Sett ring rundt.', () => { const pos = X.positions(rng, 4, 2); return BY.map((q, i) => X.card(X.col(X.row(X.num(i) + X.t(`«${q[0]}»`, 18), 8) + `<div style="padding-left:28px">${wpick(rng, q[1], [q[2]], pos[i], { fs: 16, h: 33, pad: 10, gap: 10, calc: 'bygg:' + q[0], cls: 'no-pos' })}</div>`, 5), W, 76, 'padding:0 14px;')).join(''); }, { gap: 6 });
    h += X.sec('Hva mener du? Fargelegg ringen, og fortell hvorfor.', () => X.cream(X.t(F.p, 20) + `<div style="display:flex;gap:22px">${['enig', 'uenig', 'vet ikke'].map((s) => X.row(D.ring(26) + X.small(s), 6)).join('')}</div>`, W, 58, 'justify-content:space-between;padding:0 16px;'));
    h += X.sec('Skriv ferdig setningen.', () => start('Jeg mener det fordi', { h: 54 }) + X.lines(1, { h: 54 }), { gap: 3 });
    h += X.sec('Bruk disse når dere snakker sammen.', hode);
  } else if (level === 2) {
    h += X.sec('Les hva de to mener.', () => X.cream(X.t(F.p, 21), W, 44, 'justify-content:center;') + [F.a, F.b].map((q) => sier(q[0], `Jeg er ${q[1]} ${q[2]}.`)).join(''), { gap: 6 });
    h += X.sec('Hvem er du mest enig med? Skriv hvorfor.', () => start('Jeg er enig med', { h: 54 }) + start('fordi', { h: 54 }), { gap: 3 });
    h += X.sec(`Still et spørsmål til ${F.b[0]}.`, () => start('Kan du fortelle mer om', { h: 54 }) + X.lines(1, { h: 54 }), { gap: 3 });
    h += X.sec('Snakk sammen i gruppe. Fargelegg det du gjorde.', () => X.cream(X.t(F.ny, 19), W, 42, 'justify-content:center;') + sjekk(['Jeg sa hvorfor.', 'Jeg spurte.', 'Jeg ventet på tur.'], 46), { gap: 6 });
  } else {
    h += X.sec('Hva mener du? Skriv to grunner.', () => X.cream(X.t(F.ny, 21), W, 44, 'justify-content:center;') + start('Jeg er', { h: 54 }) + ['For det første', 'For det andre'].map((s) => start(s, { h: 54 }) + X.lines(1, { h: 52 })).join(''), { gap: 3 });
    h += X.sec('Hva kan en som er uenig, si? Skriv det.', () => X.lines(2, { h: 54 }));
    h += X.sec('Snakk sammen. Hva sa en annen som var lurt?', () => X.lines(1, { h: 54 }));
    h += X.sec('Hva mener du nå? Fargelegg.', () => sjekk(['Jeg mener det samme.', 'Jeg har endret mening.', 'Jeg er i tvil.'], 46));
  }
  X.note('Det er lov å være uenig, og det er lov å ombestemme seg. Vi er uenige i det som blir sagt, ikke i den som sier det. Si aldri hvem som «vant» samtalen.');
  return h;
}

/* ================================================================ G2-728 */
function nytt({ level, v }, rng) {
  const F = X.nth(B.NYTT, v); let h = '';
  if (level === 1) {
    h += X.sec('Les nyheten.', () => tekst(F.l, { t: F.t, p: F.p, sz: 82, fs: 18 }));
    h += X.sec('Fem spørsmål en nyhet svarer på. Sett ring rundt svaret.', () => { const pos = X.positions(rng, 5, 3); return F.sv.map((q, i) => X.card(X.col(X.t(B.FEM[i], 18, { style: `color:${T.teal}` }) + wpick(rng, q[0], q.slice(1), pos[i], { fs: 16, h: 32, pad: 10, gap: 8, calc: 'nytt:' + i + F.t, cls: 'no-pos' }), 3), W, 68, 'padding:0 14px;')).join(''); }, { gap: 6 });
    h += X.sec('Fortell nyheten til en annen uten å se på arket.', () => sjekk(['Jeg fikk med alle fem.', 'Jeg glemte noe.'], 46));
  } else if (level === 2) {
    h += X.sec('Les nyheten.', () => tekst(F.l, { t: F.t, p: F.p, sz: 82, fs: 18 }));
    h += X.sec('Skriv svaret kort. Et par ord er nok.', () => B.FEM.map((s, i) => { X.pushKey(`${X.page().sec}${'abcde'[i]}`, F.sv[i][0]); return linje(s, { lw: 158, h: 53 }); }).join(''), { gap: 1 });
    h += X.sec('Tenk på noe som har hendt deg. Skriv stikkord.', () => X.lines(2, { h: 54 }));
  } else {
    h += X.sec('Hva har hendt? Lag din egen nyhet med stikkord.', () => X.small('Forslag: ' + X.nth(['noe som ble borte, noe som luktet rart, noe du lagde', 'et dyr du møtte, noe som gikk i stykker, en tur', 'noe som fikk deg til å le, en ny venn, et uvær', 'noe du lærte, noe som var høyt, en fest', 'noe du fant, noe som var glatt, et besøk'], v)) + B.FEM.map((s) => linje(s, { lw: 158, h: 54 })).join(''), { gap: 1 });
    h += X.sec('Finn på en overskrift som gjør folk nysgjerrige.', () => X.lines(1, { h: 54 }));
    h += X.sec('Skriv den første setningen du vil si.', () => X.lines(2, { h: 54 }));
    h += X.sec('Fortell for noen. Hva spurte de om?', () => X.lines(1, { h: 54 }));
  }
  X.note('Den som forteller, trenger ikke lese opp. Fem fingre er en god huskelapp: hvem, hvor, når, hva og hvordan det gikk. Nyhetene på arket er funnet på. La ingen måtte fortelle noe privat; «Jeg vil ikke si det» er et godt svar.');
  return h;
}

/* ================================================================ G2-730 */
function presenter({ level, v }, rng) {
  const F = X.nth(B.DYR, v), K4 = B.KORT4; let h = '';
  if (level === 1) {
    const it = X.unpat(rng, F.s, (x) => x[1] === 0);
    h += X.sec(`Les om ${F.n}. Hvilket kort hører setningen til?`, () => X.card(X.row(pc(F.p, 92) + X.small('Fire kort hjelper deg å huske: slik ser dyret ut, der bor det, dette spiser det, og dette kan det.', W - 160), 16), W, 104, 'padding:0 20px;') + it.map(([s, k], i) => rowCard(i % 8, `<div style="width:290px;margin-right:auto">${X.p(s, 290, 16, { lh: 20 })}</div>` + X.pick(K4, k, { fs: 15, h: 31, pad: 7, gap: 4, minW: 34, calc: 'kort:' + s }), 50)).join(''), { gap: 5 });
    h += X.sec('Hva synes du er rarest? Fortell det til en venn.', () => sjekk(['Jeg har fortalt det.', 'Jeg så på den jeg snakket med.'], 44));
  } else if (level === 2) {
    h += X.sec(`Les om ${F.n}.`, () => tekst(F.s.map((x) => x[0]), { p: F.p, sz: 92, fs: 18 }));
    h += X.sec('Skriv bare ett eller to stikkord på hvert kort.', () => X.grid(K4.map((s, i) => { X.pushKey(`${X.page().sec}${'abcd'[i]}`, F.k[i].join(' / ')); return X.cream(X.col(X.t(s, 18, { style: `color:${T.teal}` }) + X.lines(2, { w: H2 - 28, h: 47 }), 2), H2, 134, 'padding:4px 14px;'); }), 2, 8));
    h += X.sec('Fortell med kortene. Fargelegg det du fikk til.', () => sjekk(['Jeg snakket tydelig.', 'Jeg så opp.', 'Jeg leste ikke alt.'], 46));
  } else {
    h += X.sec('Velg et dyr. Finn fakta, og skriv stikkord på kortene.', () => linje('Dyret mitt', { lw: 96, h: 54 }) + X.small('Forslag: ' + X.nth(['gaupe, kongeørn, torsk, humle', 'rein, sel, ugle, maur', 'jerv, hest, laks, edderkopp', 'rev, lundefugl, krabbe, sommerfugl', 'moskus, sau, spekkhogger, meitemark'], v)) + X.grid(K4.map((s) => X.cream(X.col(X.t(s, 18, { style: `color:${T.teal}` }) + X.lines(2, { w: H2 - 28, h: 47 }), 2), H2, 132, 'padding:4px 14px;')), 2, 8), { gap: 5 });
    h += X.sec('Hvordan begynner du, og hvordan slutter du? Skriv.', () => start('Jeg skal fortelle om', { h: 54 }) + X.lines(2, { h: 54 }), { gap: 3 });
    h += X.sec('Øv to ganger.', () => sjekk(['foran speilet', 'for en venn', 'med rolig stemme'], 46));
    h += X.sec('Hvor fant du fakta?', () => X.lines(1, { h: 54 }));
  }
  X.note('Et kort med stikkord får eleven til å snakke, mens en hel tekst får den til å lese. Hold presentasjonen kort. Den som gruer seg, kan vise fram for én eller to. Fakta om dyra er hentet fra Store norske leksikon.');
  return h;
}

/* ================================================================ G2-731 */
const TRE3 = ['Jeg likte at', 'Jeg lærte at', 'Jeg lurer på'];
function kommentar({ level, v }, rng) {
  const F = X.nth(B.TALE, v); let h = '';
  if (level === 1) {
    h += X.sec(`${F.n} forteller. Les eller lytt.`, () => tekst(F.l, { t: F.t, p: F.p, sz: 80, fs: 18 }));
    h += X.sec('Hvilken kommentar hjelper mest? Sett ring rundt den.', () => { const pos = X.positions(rng, 4, 2); return mix(rng, F.k).map((q, i) => rowCard(i, wpick(rng, q[0], [q[1]], pos[i], { fs: 15.5, h: 34, pad: 9, gap: 8, calc: 'tilbake:' + q[0], cls: 'no-pos' }), 52)).join(''); }, { gap: 6 });
    h += X.sec(`Hva vil du si til ${F.n}? Skriv ferdig.`, () => start('Jeg likte at', { h: 54 }) + X.lines(1, { h: 54 }), { gap: 3 });
  } else if (level === 2) {
    h += X.sec(`Lytt når noen leser det ${F.n} sier.`, () => tekst(F.l, { t: F.t, p: F.p, sz: 80, fs: 19 }));
    h += X.sec(`Gi ${F.n} tre kommentarer. Skriv ferdig.`, () => TRE3.map((s) => start(s, { h: 54 }) + X.lines(1, { h: 52 })).join(''), { gap: 2 });
    h += X.sec('Hvilken sier du først? Fortell hvorfor.', () => sjekk(['Jeg har valgt.', 'Jeg har fortalt hvorfor.'], 46));
  } else {
    h += X.sec('Lytt til en i klassen. Skriv etterpå.', () => linje('Navn', { lw: 56, h: 52 }) + linje('Tema', { lw: 56, h: 52 }) + TRE3.map((s) => start(s, { h: 54 }) + X.lines(1, { h: 52 })).join(''), { gap: 1 });
    h += X.sec(X.nth(['Hva er det beste rådet du har fått når du har fortalt noe?', 'Hvordan kjennes det å få en god kommentar?', 'Hva gjør du når du ikke forstår det en annen sier?', 'Hvordan kan du vise at du lytter?', 'Hvilken kommentar vil du helst få selv?'], v), () => X.lines(2, { h: 54 }));
    h += X.sec('Hva vil du prøve neste gang?', () => X.lines(1, { h: 54 }));
  }
  X.note('Vi kommenterer det som ble sagt, og måten det ble fortalt på, ikke stemmen, språket eller klærne til den som snakket. Den som får en kommentar, sier bare takk. «Jeg lurer på» viser at vi har hørt etter.');
  return h;
}

/* ================================================================ G2-732 */
function tegndikt({ level, v }, rng) {
  const F = X.nth(B.SCENE, v), G = X.nth(B.SCENE, v + 1); let h = '';
  if (level === 1) {
    X.readAloud('Les én setning om gangen, to ganger, og vent til alle har tegnet', F.s.map((s, i) => `${i + 1}. ${s}`).join('\n'));
    h += X.sec('Lytt til læreren, og tegn det du hører.', () => felt(F.t, W, 330));
    h += X.sec('Se på tegningen din. Sett ring rundt svaret.', () => spm2(rng, F.sp, { n: 3, calc: 'scene', fs: 16 }));
    h += X.sec('Vis tegningen til en annen. Hva er likt, og hva er ulikt?', () => sjekk(['Vi har sammenlignet.', 'Vi fant noe som er ulikt.'], 46));
  } else if (level === 2) {
    h += X.sec('Les for en venn. Vennen tegner på et ark. Si ikke mer!', () => tekst(F.s, { t: F.t, fs: 19, numbers: true }));
    h += X.sec('Bytt. Vennen leser teksten læreren har skrevet, og du tegner.', () => felt('', W, 200)); X.readAloud('Vennen leser dette', G.s.join('\n'));
    h += X.sec('Hva var vanskelig å forstå? Skriv en bedre setning.', () => X.lines(2, { h: 54 }));
    X.note(`Den andre eleven trenger en egen tekst å lese. Skriv av denne på tavla eller et kort: ${G.s.join(' ')}`);
  } else {
    h += X.sec(`Tegn et enkelt bilde med fem ting: ${X.nth(['på stranda', 'i romskipet', 'i skogen', 'på kjøkkenet', 'på lekeplassen'], v)}. Ikke vis det!`, () => felt('', W, 176));
    h += X.sec('Skriv hva vennen skal tegne. Si hvor hver ting er.', () => X.cream(['over', 'under', 'foran', 'bak', 'til venstre', 'til høyre'].map((s) => X.t(s, 18)).join(''), W, 42, 'justify-content:space-around;') + X.lines(5, { h: 53 }), { gap: 4 });
    h += X.sec('Les for vennen, og sammenlign. Hva ble ulikt?', () => X.lines(1, { h: 54 }));
  }
  X.note('Her øver vi på å si akkurat det den andre trenger å vite. Når tegningene blir ulike, er det ofte setningen som mangler noe. Snakk om hvilket ord som ville hjulpet.');
  return h;
}

/* ================================================================ G2-659 */
function vennlig({ level, v }, rng) {
  const L = step(B.BE, v, 5, 3, 'be'); let h = '';
  const hode = () => X.cream(['kan du', 'kan jeg få', 'er du snill', 'unnskyld', 'takk'].map((s) => X.t(s, 19)).join(''), W, 44, 'justify-content:space-around;');
  if (level === 1) {
    h += X.sec('Hvilken setning er vennlig og tydelig? Sett ring rundt.', () => { const pos = X.positions(rng, 5, 2); return L.map((q, i) => X.card(X.col(X.row(X.num(i) + X.t(q[0], 18), 8) + `<div style="padding-left:28px">${wpick(rng, q[1], [q[2]], pos[i], { fs: 17, h: 34, pad: 11, gap: 10, calc: 'be:' + q[0], cls: 'no-pos' })}</div>`, 4), W, 76, 'padding:0 14px;')).join(''); }, { gap: 6 });
    h += X.sec('Ord som gjør det vennlig. Les dem høyt.', hode);
    h += X.sec('Be om noe du vil låne. Skriv.', () => start('Kan jeg få låne', { h: 56 }));
  } else if (level === 2) {
    h += X.sec('Hva sier du? Sett ring rundt den beste setningen.', () => { const pos = X.positions(rng, 3, 3); return L.slice(0, 3).map((q, i) => X.card(X.col(X.row(X.num(i) + X.t(q[0], 18, { style: `color:${T.teal}` }), 8) + `<div style="padding-left:28px">${wpick(rng, q[1], [q[2], q[3]], pos[i], { fs: 16, h: 32, pad: 10, gap: 5, vertical: true, calc: 'be:' + q[0], cls: 'no-pos' })}</div>`, 4), W, 146, 'padding:4px 14px;')).join(''); }, { gap: 6 });
    h += X.sec('Si det samme på en vennlig måte. Skriv.', () => step(B.OMBE, v, 2, 1, 'om').map(([a, b]) => X.t(`«${a}»`, 19) + X.open(b + ' (andre svar kan også passe)', X.lines(1, { h: 54 }), 'ombe')).join(''), { gap: 3 });
  } else {
    h += X.sec('Si det samme på en vennlig og tydelig måte. Skriv.', () => step(B.OMBE, v, 4, 2, 'om').map(([a, b]) => X.t(`«${a}»`, 19) + X.open(b + ' (andre svar kan også passe)', X.lines(1, { h: 54 }), 'ombe')).join(''), { gap: 3 });
    const r = X.nth(B.ROLLE, v); h += X.sec(`Spill sammen: ${r} Skriv det dere sier.`, () => X.row(['Du', 'Den andre'].map((s) => `<div data-dk-box style="width:${H2}px">${X.small(s, null, `font-weight:800;color:${T.teal}`)}</div>`).join(''), 10) + [0, 1].map(() => X.row(X.lines(1, { w: H2, h: 54 }) + X.lines(1, { w: H2, h: 54 }), 10)).join(''), { gap: 2 });
    h += X.sec('Hva sier du når svaret er nei? Skriv.', () => X.lines(1, { h: 54 }));
  }
  X.note('Norsk har ikke ett bestemt ord for å være høflig når vi ber om noe. Vi bruker «kan du …», «er du snill» og «takk», og tonen betyr mye. En kort beskjed er ikke uhøflig i seg selv: «Stopp!» er riktig når noe er farlig.');
  return h;
}

/* ================================================================ G2-181 the same message, other words */
function beskjed({ level, v }, rng) {
  const L = step(B.BESKJED, v, 6, 3, 'bk'); let h = '';
  if (level === 1) {
    const N = step(B.TONER, v, 5, 2, 'to'), it = X.unpat(rng, N, (x) => x[1] === 0);
    h += X.sec('Hva tror du den som hører det, føler? Sett ring.', () => it.map(([s, k], i) => rowCard(i, `<div style="width:380px;margin-right:auto">${X.p(`«${s}»`, 380, 19, { lh: 24 })}</div>` + X.pick([{ html: face(0, 40), text: 'glad' }, { html: face(2, 40), text: 'lei seg' }], k, { h: 46, minW: 58, pad: 3, gap: 10, cls: 'no-pos', calc: 'tone:' + s }), 60, W, 'justify-content:space-between')).join(''), { gap: 6 });
    h += X.sec('Velg en av setningene som gjør noen glad. Skriv den.', () => X.lines(1, { h: 56 }));
    h += X.sec('Tegn en som sier noe fint til en annen.', () => X.draw('', 130), { grow: true });
  } else if (level === 2) {
    h += X.sec('Hvilken setning sier det på en bedre måte? Sett ring rundt.', () => { const pos = X.positions(rng, 6, 2); return L.map((q, i) => X.card(X.col(X.row(X.num(i) + X.t(`«${q[0]}»`, 18), 8) + `<div style="padding-left:28px">${wpick(rng, q[1], [q[2]], pos[i], { fs: 16, h: 32, pad: 9, gap: 8, calc: 'beskjed:' + q[0], cls: 'no-pos' })}</div>`, 3), W, 72, 'padding:0 14px;')).join(''); }, { gap: 6 });
    h += X.sec('Skriv noe du vil at andre skal si til deg.', () => X.lines(1, { h: 56 }));
    h += X.sec('Hvorfor kan samme beskjed gjøre en glad eller lei seg?', () => sjekk(['Vi har snakket om det.'], 44));
  } else {
    h += X.sec('Si det på en bedre måte. Den andre skal fortsatt forstå hva du vil.', () => step(B.OMSKRIV, v, 4, 2, 'ok').map(([a, b]) => X.t(`«${a}»`, 19) + X.open(b + ' (andre svar kan også passe)', X.lines(1, { h: 54 }), 'omskriv')).join(''), { gap: 3 });
    h += X.sec('Si setningen på to måter: først vennlig, så ertende.', () => X.cream(X.row(face(0, 40) + X.t(`«${X.nth(B.TONE, v)}»`, 22) + face(1, 40), 26), W, 58, 'justify-content:center;'));
    h += X.sec('Ordene var like. Hva var forskjellen? Skriv.', () => X.lines(2, { h: 54 }));
  }
  X.note('Dette handler om ordene, ikke om å finne ut hvem som er slem. Bruk bare setningene på arket, aldri noe som har skjedd i klassen. Noen vil være uenige om hva som sårer; det er en god samtale. Å si tydelig fra når noe er galt, er alltid lov.');
  return h;
}

/* ================================================================ G2-717 */
function kjonn({ level, v }, rng) {
  const uten = (l) => l.filter((w) => !['katt', 'bok', 'hus'].includes(w)), M = step(uten(B.HANKJ), v, 3, 1, 'ma'), F = step(uten(B.HUNKJ), v, 3, 2, 'fe'), N = step(uten(B.INTET), v, 3, 2, 'ne'), art = (w) => (B.INTET.includes(w) ? 'et' : 'en'), kj = (w) => (B.INTET.includes(w) ? 2 : B.HUNKJ.includes(w) ? 1 : 0); let h = '';
  const ENDE = ['-en', '-a', '-et'], mark = (w) => { const b = B.FORM[w].b; for (const e of ['en', 'et', 'a', 'n', 't']) if (b.endsWith(e) && (w + e === b || w.slice(0, -1) + e === b)) return `${b.slice(0, -e.length)}<span style="${D.RM}">${e}</span>`; return b; };
  const hode = () => X.row([['hankjønn', 'katt', 'en katt – katten'], ['hunkjønn', 'bok', 'en bok – boka'], ['intetkjønn', 'hus', 'et hus – huset']].map(([a, p, s]) => { const [x, y] = s.split(' – '); return X.cream(X.col(X.small(a, null, `font-weight:800;color:${T.teal}`) + X.row(pc(p, 42) + X.t(x + ' –', 16) + X.t(y, 16, { html: mark(p) }), 6), 1, 'align-items:center'), third, 74, 'justify-content:center;'); }).join(''), 8);
  const wrong = { 0: (w) => w + 'et', 1: (w) => (/e$/.test(w) ? w.slice(0, -1) + 'et' : w + 'et'), 2: (w) => (/e$/.test(w) ? w + 'n' : w + 'en') };
  const all = X.unpat(rng, M.concat(F, N), (w) => kj(w) === 2);
  if (level === 1) {
    h += X.sec('Ordet får en ny slutt når vi peker på akkurat den ene.', hode);
    h += X.sec('En eller et? Sett ring rundt.', () => { X.names(all.slice(0, 6)); return X.grid(all.slice(0, 6).map((w) => X.card(X.row(X.pick(['en', 'et'], art(w) === 'en' ? 0 : 1, { fs: 17, h: 34, minW: 36, pad: 4, gap: 4, calc: 'art:' + w }) + pc(w, 44) + X.t(w, 17), 6), third, 66, 'padding:0 8px;')), 3, 6); });
    h += X.sec('Hvilket ord betyr den ene vi peker på? Sett ring rundt.', () => { const q = X.unpat(rng, [M[0], F[0], N[0], M[1], F[1], N[1]], (w) => kj(w) === 2), pos = X.positions(rng, 6, 2); X.names(q); return X.grid(q.map((w, i) => X.card(X.row(pc(w, 50) + wpick(rng, B.FORM[w].b, [wrong[kj(w)](w)], pos[i], { fs: 18, h: 35, pad: 8, gap: 6, calc: 'bform:' + w }), 9), H2, 66, 'padding:0 12px;')), 2, 6); });
    h += X.sec('Skriv to ord til på samme måte: en katt – katten.', () => X.row(X.lines(1, { w: H2, h: 54 }) + X.lines(1, { w: H2, h: 54 }), 10)); X.pushKey(`${X.page().sec}a`, 'for eksempel: en stol – stolen, et bord – bordet');
  } else if (level === 2) {
    h += X.sec('Tre kjønn: hankjønn, hunkjønn og intetkjønn.', hode);
    h += X.sec('Skriv en eller et, og så ordet når du peker på det.', () => { X.names(all.slice(0, 8)); return X.grid(all.slice(0, 8).map((w) => X.card(X.row(pc(w, 46) + X.ans(art(w), { w: 46, h: 36, calc: 'art:' + w }) + `<div style="width:58px">${X.t(w, 16.5)}</div>` + X.open(B.FORM[w].b, X.lines(1, { w: H2 - 192, h: 46, write: B.FORM[w].b }), 'bform:' + w), 6), H2, 64, 'padding:0 8px;')), 2, 6); });
    h += X.sec('Skriv en setning om noe i rommet. Bruk ordet to ganger.', () => X.cream(X.t('Jeg ser et vindu. Vinduet er åpent.', 19), W, 42, 'justify-content:center;') + X.lines(2, { h: 54 }), { gap: 4 });
  } else {
    const q = [M[0], F[0], N[0], M[1], F[1]]; h += X.sec('Skriv de fire formene.', () => X.row(['', 'en eller et', 'akkurat den', 'flere', 'akkurat de'].map((s, i) => `<div data-dk-box style="width:${i ? (W - 84) / 4 : 44}px">${s ? X.small(s, null, `font-weight:800;color:${T.teal}`) : ''}</div>`).join(''), 8) + X.row(pc('katt', 42) + ['en katt', 'katten', 'katter', 'kattene'].map((s) => `<div style="width:${(W - 84) / 4}px">${X.t(s, 19)}</div>`).join(''), 8) + q.map((w) => X.row(pc(w, 42) + [`${art(w)} ${w}`, B.FORM[w].b, B.FORM[w].fl, B.FORM[w].bf].map((s, k) => X.open(s, X.lines(1, { w: (W - 84) / 4, h: 52, write: s }), `form${k}:${w}`)).join(''), 8)).join(''), { gap: 4 });
    h += X.sec('Et hus, to hus: Noen ord er like. Skriv to andre slike ord.', () => X.row(X.lines(1, { w: H2, h: 54 }) + X.lines(1, { w: H2, h: 54 }), 10)); X.pushKey(`${X.page().sec}a`, 'for eksempel: tog, bord, egg, flagg, skip, dyr, barn');
    h += X.sec('Skriv to setninger om det ene bildet.', () => X.lines(2, { h: 54 }));
  }
  { const vist = level === 1 ? [...new Set(all.slice(0, 6).concat(F.slice(0, 2)))] : level === 2 ? all.slice(0, 8) : F.slice(0, 2), fem = vist.filter((w) => kj(w) === 1); if (fem.length) X.readAloud('Også riktig for hunkjønnsordene', fem.map((w) => `en (ei) ${w} · ${B.FORM[w].b} (${/e$/.test(w) ? w + 'n' : w + 'en'})`).join('\n')); }
  X.note('I bokmål er det lov med både «ei bok» og «en bok», og med «boka» og «boken». Her skriver vi «en» og «boka». Godta det eleven sier og skriver hjemme, så lenge den bruker det likt. I mange dialekter høres «ei» tydelig.');
  return h;
}

/* ================================================================ G2-718 */
/** three drawn things that grow: towers, pencils, snakes */
function rekke3(k, order) {
  const h = [34, 62, 92], f = `stroke="${T.ink}" stroke-width="2.6" stroke-linejoin="round"`;
  return X.row(order.map((o, i) => { const s = k === 0 ? `<svg width="120" height="104" viewBox="0 0 120 104" style="display:block"><rect x="38" y="${100 - h[o]}" width="44" height="${h[o]}" rx="3" fill="${[T.coral, T.teal, T.creamDeep][i]}" ${f}/>${Array.from({ length: [1, 2, 3][o] }, (_, j) => `<rect x="54" y="${100 - h[o] + 9 + j * 26}" width="12" height="13" fill="#FFFFFF" ${f}/>`).join('')}</svg>` : k === 1 ? `<svg width="120" height="104" viewBox="0 0 120 104" style="display:block"><path d="M10 52 H${40 + o * 28} l14 8 l-14 8 H10 Z" fill="${[T.teal, T.creamDeep, T.coral][i]}" ${f}/><path d="M${40 + o * 28} 52 l14 8 l-14 8 Z" fill="#FFFFFF" ${f}/></svg>` : `<svg width="120" height="104" viewBox="0 0 120 104" style="display:block"><circle cx="60" cy="${100 - [16, 28, 42][o]}" r="${[16, 28, 42][o]}" fill="${[T.creamDeep, T.coral, T.teal][i]}" ${f}/><path d="M${60 - [16, 28, 42][o] * 0.6} ${100 - [16, 28, 42][o] * 1.2} q${[6, 10, 16][o]} -${[7, 12, 18][o]} ${[12, 20, 30][o]} 0" fill="none" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round"/></svg>`; return X.col(svgBox(s, 120, 104) + `<span class="no-t" data-dk-box style="font-size:19px;line-height:24px;color:${T.teal}">${'ABC'[i]}</span>`, 1, 'align-items:center'); }).join(''), 26);
}
const REK = [['høy', 'høyere', 'høyest', 'tårnet', 'tårn'], ['lang', 'lengre', 'lengst', 'blyanten', 'blyant'], ['stor', 'større', 'størst', 'ballen', 'ball']];
function grader({ level, v }, rng) {
  const G = step(B.GRAD, v, 4, 2, 'gr'), UR = B.UREG.filter((x) => x[0] !== 'stor'), U = step(UR, v, 2, 1, 'ur'), kx = (v - 1) % 3, R = REK[kx], orders = [[1, 0, 2], [2, 0, 1], [0, 2, 1], [1, 2, 0], [2, 1, 0]], o = orders[(v - 1) % 5]; let h = '';
  const at = (k) => 'ABC'[o.indexOf(k)];
  if (level === 1) {
    h += X.sec('Vi sammenligner. Les ordene.', () => X.cream(X.row(X.t('rask', 21) + D.arrow + X.t('raskere', 21) + D.arrow + X.t('raskest', 21), 16), W, 42, 'justify-content:center;'));
    h += X.sec('Se på bildet. Skriv A, B eller C.', () => X.card(rekke3(kx, o), W, 138, 'justify-content:center;') + X.grid([[`Hvilken ${R[4]} er ${R[1]} enn begge de andre?`.replace('Hvilken tårn', 'Hvilket tårn'), at(2)], [`Hvilken ${R[4]} er ${R[1]} enn bare én av de andre?`.replace('Hvilken tårn', 'Hvilket tårn').replace('én', kx ? 'én' : 'ett'), at(1)]].map(([q, a]) => X.card(X.row(X.p(q, H2 - 92, 18, { lh: 22 }) + X.ans(a, { w: 44, h: 38, calc: 'abc:' + q }), 10), H2, 56, 'padding:0 12px;')), 2, 6), { gap: 7 });
    h += X.sec('Hvilket ord passer? Sett ring rundt det.', () => { const big = o.indexOf(2) , sm = o.indexOf(0), md = o.indexOf(1), LO = [['lavere', 'lavest'], ['kortere', 'kortest'], ['mindre', 'minst']][kx], q = [[`${cap(R[4])} ${'ABC'[sm]} er _ enn ${R[4]} ${'ABC'[md]}.`, LO[0], [LO[1]]], [`${cap(R[4])} ${'ABC'[big]} er _ av alle.`, R[2], [R[1]]]].concat(step(B.GSETN.filter((x) => !/te$/.test(x[1]) && x[1] !== 'større' && ![R[1], LO[0]].includes(x[1])), v, 3, 2, 'gs').map((x) => [x[0], x[1], [x[2][1]]])); return hull(rng, q, { calc: 'grad', h: 50, minW: 78, ofs: 18 }); }, { gap: 6 });
    h += X.sec('Skriv ferdig setningen.', () => start('Jeg er eldre enn', { h: 54 }));
  } else if (level === 2) {
    const t = X.unpat(rng, G.concat(U), (x) => G.includes(x)), w3 = (W - 40) / 3;
    h += X.sec('Skriv ordet som mangler i hver rad.', () => X.row(['', 'mer', 'mest'].map((s, i) => `<div data-dk-box style="width:${w3}px">${s ? X.small(s, null, `font-weight:800;color:${T.teal}`) : ''}</div>`).join(''), 12) + t.map((x, i) => X.row(x.map((w, k) => (k === 1 + (i % 2) ? X.open(w, X.lines(1, { w: w3, h: 53, write: w }), 'bgrad:' + x[0] + ':' + k) : `<div style="width:${w3}px">${X.t(w, 22)}</div>`)).join(''), 12)).join(''), { gap: 2 });
    h += X.sec('Hvilket ord passer? Sett ring rundt det.', () => hull(rng, step(fri(B.GSETN, t, 'større'), v, 4, 2, 'gs'), { calc: 'grad', h: 50, w: 290, minW: 62, ofs: 17 }), { gap: 6 });
    h += X.sec('Sammenlign to dyr. Skriv en setning.', () => X.lines(1, { h: 54 }));
  } else {
    const U4 = step(UR, v, 4, 1, 'ur'); h += X.sec('Noen ord blir helt annerledes. Skriv dem.', () => X.row(['', 'mer', 'mest'].map((s, i) => `<div data-dk-box style="width:${i ? (W - 116) / 2 : 96}px">${s ? X.small(s, null, `font-weight:800;color:${T.teal}`) : ''}</div>`).join(''), 10) + U4.map((x) => X.row(`<div style="width:96px">${X.t(x[0], 22)}</div>` + [1, 2].map((k) => X.open(x[k], X.lines(1, { w: (W - 116) / 2, h: 53, write: x[k] }), 'bgrad:' + x[0] + ':' + k)).join(''), 10)).join(''), { gap: 2 });
    h += X.sec('Skriv ordet i riktig form.', () => step(fri(B.GSETN, U4, 'større'), v, 3, 2, 'gt').map(([s, r, x], i) => rowCard(i, `<div style="width:360px;margin-right:auto">${X.p(s.replace('_', '____'), 360, 18, { lh: 22 })}</div>` + X.small('(' + x[0].replace(/^(ung|høy)e$/, '$1') + ')') + X.open(r, X.lines(1, { w: 140, h: 48, write: r }), 'grad:' + s), 56, W, 'justify-content:space-between')).join(''), { gap: 6 });
    h += X.sec('Finn tre ting i rommet. Sammenlign dem i to setninger.', () => X.lines(3, { h: 54 }));
  }
  X.note('Ord som rask, raskere, raskest heter adjektiv, og vi sier at vi gradbøyer dem. Lange ord får «mer» og «mest»: mer spennende, mest spennende. «Lengre» er en form av ordet lang: lengre hår, lengre tid. «Lenger» sier hvor eller hvor lenge: lenger borte, vente lenger.');
  return h;
}

/* ================================================================ G2-001 */
/** a white onion, drawn for the page: the library has only a brown and a red one */
const HVITLOK = `<svg width="50" height="50" viewBox="0 0 50 50" style="display:block"><g stroke="${T.ink}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M22 13 Q20 6 15 3 M25 12 Q25 5 26 1 M28 13 Q30 7 35 4" fill="none" stroke="${T.teal}" stroke-width="2.6"/><path d="M25 11 C28 16 44 18 44 31 C44 41 34 45 25 45 C16 45 6 41 6 31 C6 18 22 16 25 11 Z" fill="#FFFFFF"/><path d="M25 13 C19 22 17 34 23 44 M25 13 C31 22 33 34 27 44 M23 14 C12 22 10 34 16 42 M27 14 C38 22 40 34 34 42" fill="none" stroke="${T.inkSoft}" stroke-width="1.3"/><path d="M21 45 l-2 4 M25 45 v4 M29 45 l2 4" fill="none"/></g></svg>`;
function sammensatt({ level, v }, rng) {
  const S = step(B.SAERSKR, v, level === 1 ? 4 : 1, 2, 'ss'), M = step(B.SETTSAM, v, 4, 2, 'sm'); let h = '';
  const deler = (a) => (P[a] ? pc(a, 44) : '');
  if (level === 1) {
    h += X.sec('Si ordet. Ett ord har ett trykk, to ord har to.', () => X.row([['hvitløk', 'hvitløk'], ['', 'hvit løk']].map(([p, s]) => X.cream(X.row((p ? pc(p, 50) : HVITLOK) + X.t(s, 24), 14), H2, 60, 'justify-content:center;')).join(''), 10));
    h += X.sec('Hva betyr det? Sett ring rundt svaret.', () => { const q = X.unpat(rng, S.map((x, i) => ((i + v) % 2 ? [x[0], x[2], x[3]] : [x[1], x[3], x[2]])), (x) => !/ /.test(x[0])), pos = X.positions(rng, 4, 2); return q.map((x, i) => X.card(X.col(X.row(X.num(i) + X.t(x[0], 21, { style: `color:${T.coral}` }), 8) + `<div style="padding-left:28px">${wpick(rng, x[1], [x[2]], pos[i], { fs: 16, h: 32, pad: 9, gap: 8, calc: 'sbet:' + x[0], cls: 'no-pos' })}</div>`, 3), W, 74, 'padding:0 14px;')).join(''); }, { gap: 6 });
    h += X.sec('Sett sammen til ett ord. Skriv det.', () => X.grid(M.map(([a, b, r]) => X.card(X.row(deler(a) + `<div style="width:${P[a] ? 92 : 138}px">${X.p(`${a} + ${b}`, P[a] ? 92 : 138, 17, { lh: 21 })}</div>` + X.open(r, X.lines(1, { w: H2 - (P[a] ? 178 : 178), h: 48, write: undefined }), 'sett:' + r), 8), H2, 64, 'padding:0 10px;')), 2, 6));
  } else if (level === 2) {
    h += X.sec('Sett sammen til ett ord. Skriv det.', () => X.grid(M.map(([a, b, r]) => X.card(X.row(deler(a) + `<div style="width:${P[a] ? 92 : 138}px">${X.p(`${a} + ${b}`, P[a] ? 92 : 138, 17, { lh: 21 })}</div>` + X.open(r, X.lines(1, { w: H2 - 178, h: 48 }), 'sett:' + r), 8), H2, 64, 'padding:0 10px;')), 2, 6));
    h += X.sec('Hvilket ord passer i setningen? Sett ring rundt.', () => hull(rng, step([['Jeg har fått _ i pastaen.', 'hvitløk', ['hvit løk']], ['Elsa er min _. Hun er tolv år.', 'storesøster', ['store søster']], ['Lillebror kjører med en rød _.', 'lekebil', ['leke bil']], ['Pappa spiser et _ med reker.', 'smørbrød', ['smør brød']], ['Vi har _ på pizzaen.', 'ananasbiter', ['ananas biter']], ['Rør deigen i en stor _.', 'bakebolle', ['bake bolle']], ['Hun lærer oss å skrive. Hun er _.', 'norsklærer', ['norsk lærer']]], v, 4, 2, 'sh'), { calc: 'sset', h: 50, w: 330, ofs: 17, minW: 80 }), { gap: 6 });
    h += X.sec('Finn feilen på lappen. Skriv ordet riktig.', () => X.grid(step(B.SKILT, v, 4, 2, 'sk').map(([s, r]) => X.card(X.col(X.t(s, 17, { read: false }) + X.open(r, X.lines(1, { w: H2 - 28, h: 47, write: r }), 'skilt'), 2), H2, 82, 'padding:4px 14px;')), 2, 6));
  } else {
    h += X.sec('Finn feilen på hver lapp. Skriv ordet riktig.', () => X.grid(step(B.SKILT, v, 6, 3, 'sk').map(([s, r]) => X.card(X.col(X.t(s, 17, { read: false }) + X.open(r, X.lines(1, { w: H2 - 28, h: 47, write: r }), 'skilt'), 2), H2, 80, 'padding:4px 14px;')), 2, 6));
    const q = S[0]; h += X.sec('Hva er forskjellen? Tegn begge.', () => X.row([q[0], q[1]].map((s) => X.col(X.t(s, 20, { style: `color:${T.coral}` }) + felt('', H2, 110), 3)).join(''), 10)); X.pushKey(`${X.page().sec}a`, `${q[0]}: ${q[2]}`); X.pushKey(`${X.page().sec}b`, `${q[1]}: ${q[3]}`);
    h += X.sec('Lag tre nye ord med ordet ball eller bok. Skriv dem.', () => X.row([0, 1, 2].map(() => X.lines(1, { w: third, h: 54 })).join(''), 8)); X.pushKey(`${X.page().sec}a`, 'for eksempel: fotball, snøball, ballspill; kokebok, bokhylle, bokstav');
    h += X.sec('Skriv en morsom setning med et av ordene.', () => X.lines(1, { h: 54 }));
  }
  X.note('Når to ord blir ett, sier vi dem uten pause og med ett trykk: HVITløk. Hører du to trykk, er det to ord: hvit LØK. Noen ord får en s eller en e imellom: landsby, barnebok. Buss + stopp blir busstopp: Vi skriver aldri tre like konsonanter etter hverandre.');
  return h;
}

/* ================================================================ G2-724 */
function toord({ level, v }, rng) {
  const L = step(B.TO, v, 5, 2, 'to2'); let h = '';
  if (level === 1) {
    h += X.sec('Samme ord, to ting. Les.', () => X.row(['Vi klatrer i et tre.', 'Jeg har tre søsken.'].map((s) => X.cream(X.t(s, 19, { html: esc(s).replace(/(?<= )tre/, `<span style="${D.RM}">tre</span>`) }), H2, 46, 'justify-content:center;')).join(''), 10));
    h += X.sec('Hva betyr ordet med strek under? Sett ring rundt svaret.', () => { const q = L.filter((x) => x[0] !== 'tre').slice(0, 4).map((x, i) => { const a = (i + v) % 2; return [x[0], x[1 + a][0], x[1 + a][1], x[2 - a][1]]; }), pos = X.positions(rng, q.length, 2); return q.map(([w, s, r, x], i) => X.card(X.col(X.row(X.num(i) + X.t(s, 19, { html: esc(s).replace(new RegExp(`(?<!\\p{L})(${w}\\p{L}*)`, 'u'), `<span style="${D.RM}">$1</span>`) }), 8) + `<div style="padding-left:28px">${wpick(rng, r, [x], pos[i], { fs: 15.5, h: 32, pad: 8, gap: 7, calc: 'tobet:' + s, cls: 'no-pos' })}</div>`, 4), W, 80, 'padding:0 14px;')).join(''); }, { gap: 7 });
    const w = ['krone', 'fluer', 'bein', 'ris', 'rot'].map((k) => B.TO.find((x) => x[0] === k))[(v + 1) % 5]; h += X.sec(`Tegn to ulike ting som ordet «${w[0]}» kan bety.`, () => X.row([0, 1].map(() => felt('', H2, 140)).join(''), 10)); X.pushKey(`${X.page().sec}a`, `${w[1][1]}; ${w[2][1]}`);
  } else if (level === 2) {
    h += X.sec('Samme ord mangler i begge setninger. Skriv det.', () => L.slice(0, 4).map((x, i) => { const g = (s) => s.replace(new RegExp(`(?<!\\p{L})${x[0]}`, 'u'), '____'); return X.card(X.row(X.num(i) + X.col([x[1][0], x[2][0]].map((s) => X.p(g(s), 380, 18, { lh: 23 })).join(''), 3, 'margin-right:auto') + X.open(x[0], X.lines(1, { w: 130, h: 50, write: x[0] }), 'tohull:' + x[0]), 10), W, 80, 'padding:0 14px;'); }).join('') + X.cream(L.slice(0, 5).map((x) => x[0]).slice().sort((a, b) => a.localeCompare(b, 'no')).map((s) => X.t(s, 19)).join(''), W, 42, 'justify-content:space-around;') + X.small('Ett ord blir til overs.'), { gap: 6 });
    h += X.sec('Skriv en setning med ordet som ble til overs.', () => X.lines(1, { h: 54 }));
    h += X.sec('Finn på en gåte til en venn. Ordet skal bety to ting.', () => X.lines(2, { h: 54 }));
  } else {
    h += X.sec('Skriv to setninger til hvert ord. Ordet skal bety to ulike ting.', () => L.slice(0, 3).map((x, i) => { X.pushKey(`${X.page().sec}${'abc'[i]}`, `${x[0]}: ${x[1][1]}; ${x[2][1]}`); return X.row(`<div style="width:76px">${X.t(x[0], 22, { style: `color:${T.coral}` })}</div>` + X.col(X.lines(2, { w: W - 86, h: 53 }), 0), 10); }).join(''), { gap: 6 });
    h += X.sec('Lag en vits eller en gåte med et av ordene.', () => X.cream(X.p('Hvilken krone kan du ikke ha på hodet? Den du betaler med!', W - 40, 18, { lh: 23, align: 'center' }), W, 48, 'justify-content:center;') + X.lines(2, { h: 54 }), { gap: 4 });
    h += X.sec('Tegn vitsen.', () => X.draw('', 96), { grow: true });
  }
  X.note('Setningen rundt viser hva ordet betyr. Noen av ordene uttales med ulik tone, for eksempel «løper» og «vår»; hør etter forskjellen der dere bor. La gjerne elever som kan flere språk, fortelle om slike ord på sitt språk.');
  return h;
}

const PAGES = {
  'G2-727': { fn: prat, mode: 'prat', short: 'samtale i gruppe', stage: 17, aim: 'Eleven sier hva den mener, gir en grunn og bygger videre på det andre sier.', hint: 'La elevene legge en brikke på bordet hver gang de har sagt noe. Da ser alle hvem som ikke har snakket.' },
  'G2-728': { fn: nytt, mode: 'nytt', short: 'fortell en nyhet', stage: 17, aim: 'Eleven forteller en nyhet slik at de som lytter, får vite hvem, hvor, når, hva og hvordan det gikk.', hint: 'Ha en fast dag i uka der to elever forteller.' },
  'G2-730': { fn: presenter, mode: 'presenter', short: 'fortell om et dyr', stage: 17, aim: 'Eleven lager stikkord om et dyr og forteller med dem foran andre.', hint: 'Vis forskjellen: Les først opp en tekst, og fortell så det samme med fire kort.' },
  'G2-731': { fn: kommentar, mode: 'kommentar', short: 'lytt og gi en kommentar', stage: 17, aim: 'Eleven lytter til en annen og gir en kommentar som hjelper.', hint: 'Heng de tre startene opp på veggen: Jeg likte at, jeg lærte at, jeg lurer på.' },
  'G2-732': { fn: tegndikt, mode: 'tegndikt', short: 'tegn det jeg sier', stage: 17, aim: 'Eleven gir og følger muntlige beskjeder om hvor ting er.', hint: 'Sett en bok på høykant mellom de to, så ingen ser den andres ark.' },
  'G2-659': { fn: vennlig, mode: 'vennlig', short: 'vennlig og tydelig', stage: 17, aim: 'Eleven ber om noe på en måte som er både vennlig og tydelig.', hint: 'Si «Kan du lukke døra?» med tre ulike stemmer, og snakk om forskjellen.' },
  'G2-181': { fn: beskjed, mode: 'beskjed', short: 'samme beskjed, andre ord', stage: 17, aim: 'Eleven ser at ord og tone kan såre eller glede, og finner en bedre måte å si det samme på.', hint: 'Spill setningene med dukker eller figurer, ikke med navn på elever.' },
  'G2-717': { fn: kjonn, mode: 'kjonn', short: 'en, et og bestemt form', stage: 17, aim: 'Eleven bruker en og et og setter riktig slutt på ordet når den peker på akkurat den ene.', hint: 'Gå rundt og pek: «en stol, stolen; en bok, boka; et bord, bordet».' },
  'G2-718': { fn: grader, mode: 'grader', short: 'rask, raskere, raskest', stage: 17, aim: 'Eleven sammenligner ting og bruker riktig form av ordet, også når ordet er uregelmessig.', hint: 'Still opp tre blyanter, tre bøker eller tre tårn av klosser, og sammenlign.' },
  'G2-001': { fn: sammensatt, mode: 'sammensatt2', short: 'ett ord eller to?', stage: 17, aim: 'Eleven skriver sammensatte ord i ett og hører forskjell på ett ord og to.', hint: 'Samle morsomme skilt med særskriving fra byen eller nettet.' },
  'G2-724': { fn: toord, mode: 'toord', short: 'ett ord, to betydninger', stage: 17, aim: 'Eleven finner ut hva et ord betyr ved å se på setningen rundt.', hint: 'Lag en liste på veggen over ord som betyr to ting.' },
};
module.exports = { PAGES, build: D.builder(PAGES) };
