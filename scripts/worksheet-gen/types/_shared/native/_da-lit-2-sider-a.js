/**
 * _da-lit-2-sider-a.js: Danish 2. klasse, reading: the reading strategies (G2-710 to G2-715, G2-654), two versions of a tale (G2-889), playing
 * a figure (G2-982), the library (G2-663) and the reading log (G2-665). Batch da-lit-2, 2026-12-28. Texts: data/literacy/da-lit-2-laese.js
 * and da-lit-2-bog.js.
 */
'use strict';
const D = require('./_da-lit-2-deler.js');
const { X, W, T, esc, H2, pc, ppick, third, step, tekst, spm, spm2, bank, valg, runder, nummer, felt, linje, huskeliste, rowCard, wpick, ring, sjekk, start, mix } = D;
const B = require('../../../data/literacy/da-lit-2-laese.js'), K = require('../../../data/literacy/da-lit-2-bog.js');

/* ================================================================ G2-710 reading in arcs */
const bue = (s, on, fs) => `<span data-dk-box data-no-bue="${on ? 1 : 0}" style="display:inline-flex;flex-direction:column;align-items:stretch;margin-right:7px"><span class="no-t" data-no-read="1" style="font-size:${fs}px;line-height:${fs + 5}px">${esc(s)}</span><span style="display:block;height:9px;${on ? `border:2.5px solid ${T.coral};border-top:none;border-radius:0 0 50% 50%/0 0 100% 100%;` : ''}"></span></span>`;
function buer({ level, v }, rng) {
  const F = X.nth(B.BUER, v), n = F.l.length, on = (i) => level === 1 || (level === 2 && i < Math.ceil(n / 2)); let h = '';
  const lh = level === 3 ? 34 : 38, card = X.cream(X.row(X.col(`<span class="no-t" data-dk-box data-no-read="1" data-no-title="1" style="font-size:21px;line-height:30px;color:${T.teal}">${esc(F.t)}</span>` + F.l.map((l, i) => `<div style="display:flex;height:${lh}px;align-items:flex-end">${l.split('|').map((s) => bue(s, on(i), 20)).join('')}</div>`).join(''), 0, `width:${W - 150}px`) + pc(F.p, 92), 14), W, n * lh + 54, 'padding:0 18px;', ' data-no-text="1"');
  const deling = F.l.filter((l) => l.includes('|')).map((l) => l.replace(/\|/g, ' / ')).join('\n');
  if (level === 1) {
    h += X.sec('Læs én bue ad gangen. Lad fingeren følge buen.', () => card);
    h += X.sec('Læs tre gange. Farv en ring for hver gang.', () => runder(['Jeg læser bue for bue.', 'Jeg læser hele linjen.', 'Jeg læser for en anden.']));
    h += X.sec('Hvad står der i teksten? Sæt ring om svaret.', () => spm2(rng, F.q, { n: F.q[1].length - 1 }));
  } else if (level === 2) {
    h += X.sec('Læs. Tegn selv buer under de sidste linjer.', () => X.open('se »Teksten i buer«', card, 'buer'));
    h += X.sec('Læs to gange. Farv en ring for hver gang.', () => X.cream(X.row(X.small('med buer') + ring(30) + X.small('for en anden', null, 'margin-left:40px') + ring(30), 12), W, 48, 'justify-content:center;'));
    h += X.sec('Hvad hører sammen? Sæt ring om den bedste måde at dele på.', () => valg(rng, F.del[0], F.del.slice(1), (v + 1) % 3, { calc: 'del:' + F.t }));
  } else {
    h += X.sec('Læs. Tegn buer under de ord, der hører sammen.', () => X.open('se »Teksten i buer«', card, 'buer'));
    h += X.sec('Læs for en anden. Hvad lykkedes? Farv ringen.', () => sjekk(['Jeg holdt pause ved punktum.', 'Ordene hang sammen.', 'Jeg brugte min stemme.'], 50));
    h += X.sec('Skriv en ny sætning til teksten, og tegn buerne.', () => X.lines(2, { h: 54 }));
  }
  X.readAloud('Teksten i buer', deling);
  X.note('En bue samler ord, der hører sammen i betydning: hvem, hvad der sker, hvor eller hvornår. Andre buer kan også være gode, når ordene i dem hænger sammen, når vi læser dem højt.');
  return h;
}

/* ================================================================ G2-711 predicting */
function spaa({ level, v }, rng) {
  const F = X.nth(B.SPAA, v); let h = '';
  if (level === 1) {
    h += X.sec('Dæk opgave 3 med et ark papir. Læs begyndelsen.', () => tekst(F.a, { t: F.t, p: F.p, sz: 88 }));
    h += X.sec('Hvad tror du, der sker? Sæt ring om det, der passer bedst.', () => valg(rng, F.tror[0], F.tror.slice(1), (v + 1) % 3, { calc: 'tror:' + F.t }));
    h += X.sec('Tag papiret væk, og læs resten.', () => tekst(F.b, { white: true }));
    h += X.sec('Gik det, som du troede? Farv ringen, og tegn slutningen.', () => X.row(X.cream(X.row(['ja', 'næsten', 'nej'].map((s) => ring(24) + X.small(s)).join(''), 8), 220, 80, 'justify-content:center;') + felt('', W - 230, 80), 10));
  } else if (level === 2) {
    h += X.sec('Dæk opgave 4 med et ark papir. Læs begyndelsen.', () => tekst(F.a, { t: F.t, p: F.p, sz: 88 }));
    h += X.sec('Hvilke to ord giver dig et spor? Skriv dem.', () => X.open(`for eksempel: ${F.ledd.join(', ')}`, X.row(X.lines(1, { w: H2, h: 50 }) + X.lines(1, { w: H2, h: 50 }), 10), 'ledd'));
    h += X.sec('Skriv, hvad du tror.', () => start('Jeg tror, at', { h: 54 }) + X.lines(1, { h: 54 }), { gap: 3 });
    h += X.sec('Læs resten. Hvad blev anderledes?', () => tekst(F.b, { white: true }) + X.lines(1, { h: 52 }), { gap: 5 });
  } else {
    h += X.sec('Læs begyndelsen. Slutningen mangler!', () => tekst(F.a, { t: F.t, p: F.p, sz: 88 }));
    h += X.sec('Hvad tror du, der sker, og hvorfor?', () => start('Jeg tror, at', { h: 54 }) + X.lines(1, { h: 54 }) + start('fordi', { h: 54 }), { gap: 3 });
    h += X.sec('Skriv slutningen, som du vil have den.', () => X.lines(3, { h: 54 }));
    X.readAloud('Vores slutning (læs den bagefter)', F.b.join('\n'));
  }
  X.note(`Den, der gætter, bruger spor i teksten: her for eksempel ${F.ledd.map((w) => `»${w}«`).join(' og ')}. Et gæt er godt, når eleven kan pege på et spor, også når historien går en anden vej.`);
  return h;
}

/* ================================================================ G2-712 hard words */
/** the form of the word in the text, where it is not the form in the task */
const FORM = { 'åre': 'årerne', lappe: 'lapper' };
function oppklare({ level, v }, rng) {
  const F = X.nth(B.ORD, v), sterk = (s) => esc(s).replace(new RegExp(`(^|[^\\p{L}])(${F.ord.map((o) => FORM[o[0]] || o[0]).join('|')})(?!\\p{L})`, 'giu'), (m, a, b) => `${a}<span style="${D.RM}">${b}</span>`); let h = '';
  h += X.sec(level === 1 ? 'Læs. De tre svære ord har en streg under sig.' : 'Læs. Stop op, når du møder et svært ord.', () => tekst(F.l, { t: F.t, p: F.p, sz: 88, fs: 18, html: level === 1 ? sterk : undefined }));
  if (level === 1) {
    h += X.sec('Hvad betyder ordet? Teksten hjælper dig. Sæt ring om svaret.', () => { const pos = X.positions(rng, 3, 2); return F.ord.map((o, i) => rowCard(i, `<div style="width:122px">${X.t(o[0], 20.5, { style: D.RM })}</div>` + wpick(rng, o[1], [o[2]], pos[i], { fs: 16, h: 36, calc: 'betyder:' + o[0], cls: 'no-pos' }), 54)).join(''); });
    h += X.sec('Vælg ét af de tre ord. Tegn det, og skriv det.', () => X.row(felt('', H2, 118) + X.lines(2, { w: H2, h: 56 }), 10));
  } else if (level === 2) {
    h += X.sec('Hvad betyder ordet? Sæt ring om svaret.', () => { const pos = X.positions(rng, 3, 3); return F.ord.map((o, i) => X.card(X.row(X.num(i) + `<div style="width:116px">${X.t(o[0], 19.5, { style: `color:${T.teal}` })}</div>` + wpick(rng, o[1], [o[2], o[3]], pos[i], { fs: 15, h: 32, pad: 8, gap: 6, wrap: true, calc: 'betyder:' + o[0], cls: 'no-pos', style: `width:${W - 194}px` }), 10), W, 80, 'padding:4px 12px;')).join(''); });
    h += X.sec('Sæt streg under det, der forklarer ordet. Farv ringen, når du har fundet det.', () => X.open(F.ord.map((o) => `${o[0]}: »${o[4]}«`).join(' · '), sjekk(F.ord.map((o) => o[0]), 46), 'forklar'));
  } else {
    h += X.sec('Skriv, hvad ordet betyder. Teksten hjælper dig.', () => F.ord.map((o, i) => rowCard(i, `<div style="width:122px">${X.t(o[0], 20.5, { style: `color:${T.teal}` })}</div>` + X.open(o[1], X.lines(1, { w: W - 206, h: 50, write: undefined }), 'betyder2:' + o[0]), 54)).join(''));
    h += X.sec('Hvad hjalp dig? Farv ringen.', () => sjekk(['Jeg læste videre.', 'Jeg så på ordet.', 'Jeg spurgte nogen.'], 42));
    h += X.sec(`Skriv en ny sætning med ordet »${F.ord[(v + 1) % 3][0]}«.`, () => X.lines(1, { h: 54 }));
  }
  X.note('Sådan løser vi et svært ord: Læs sætningen igen, læs en sætning mere, se, om ordet ligner et ord, du kender, og spørg til sidst. Forklaringerne i facit er korte; godtag elevens egne ord.');
  return h;
}

/* ================================================================ G2-713 pictures in the head */
function maler({ level, v }, rng) {
  const F = X.nth(B.MAL, v), re = new RegExp(`(^|[^\\p{L}])(${F.ord.slice().sort((a, b) => b.length - a.length).join('|')})(?!\\p{L})`, 'giu'), under = (s) => esc(s).replace(re, (m, a, b) => `${a}<span style="border-bottom:3px solid ${T.coral}">${b}</span>`); let h = '';
  if (level === 1) {
    h += X.sec('Læs. Ordene med streg under fortæller om farve, størrelse og sted.', () => tekst(F.l, { t: F.t, fs: 20, lh: 32, html: under }));
    h += X.sec('Tegn det billede, du ser i hovedet.', () => X.draw('', 250), { grow: true });
    h += X.sec('Kom det hele med? Sæt kryds.', () => huskeliste(F.tegn.slice(0, 4)));
  } else if (level === 2) {
    h += X.sec('Læs. Sæt streg under ordene for farve, størrelse og sted.', () => X.open(F.ord.join(', '), tekst(F.l, { t: F.t, fs: 20, lh: 32 }), 'malord'));
    h += X.sec('Sæt ring om svaret.', () => spm2(rng, F.hvor, { fs: 15 }));
    h += X.sec('Tegn det billede, du ser i hovedet.', () => X.draw('', 200), { grow: true });
  } else {
    h += X.sec('Læs en gang. Vend papiret, og fortæl, hvad du så. Læs igen.', () => tekst(F.l, { t: F.t, fs: 19, lh: 27 }));
    h += X.sec('Beskriv et andet sted. Brug ord for farve, størrelse og sted.', () => X.lines(4, { h: 52 }));
    h += X.sec('Læs det for en makker. Makkeren tegner her.', () => X.draw('', 150), { grow: true });
  }
  X.readAloud('Det skal være med på tegningen', F.tegn.join('\n'));
  X.note('Teksten har ikke noget billede, for eleverne skal selv lave det i hovedet. To tegninger kan se forskellige ud og begge være rigtige, når alt det, der står i teksten, er med. Små ord som »i« kan også få en streg, når eleven kan sige, at ordet fortæller hvor.');
  return h;
}

/* ================================================================ G2-714 on the line, between the lines */
const linjeTegn = (k) => `<svg data-lc-open="1" width="54" height="30" viewBox="0 0 54 30"><path d="M4 8 H50 M4 22 H50" stroke="${T.ink}" stroke-width="2.4" stroke-linecap="round"/><circle cx="27" cy="${k ? 15 : 8}" r="4.6" fill="${T.coral}"/></svg>`;
function reporter({ level, v }, rng) {
  const F = X.nth(B.REPORTER, v), all = F.linja.map((q) => [...q, 0]).concat(F.mellom.map((q) => [...q, 1])); let h = '';
  const forkl = X.row([['på linjen: Det står i teksten.', 0], ['mellem linjerne: Tænk dig til det.', 1]].map(([s, k]) => X.cream(X.row(linjeTegn(k) + X.small(s), 12), H2, 44, 'padding:0 12px;')).join(''), 10);
  h += X.sec('Læs teksten.', () => tekst(F.l, { t: F.t, p: F.p, fs: 19, lh: 28, sz: 88, numbers: true }));
  if (level === 1) {
    h += X.sec('Svaret står på linjen. Sæt ring om det, og skriv linjens nummer.', () => { const pos = X.positions(rng, 3, 3); return F.linja.map((q, i) => X.card(X.row(X.col(X.row(X.num(i) + X.t(q[0], 18), 8) + `<div style="padding-left:28px">${wpick(rng, q[1], [q[2], q[3]], pos[i], { fs: 17, h: 32, calc: 'spm:' + q[0] })}</div>`, 5) + X.row(X.small('linje') + X.ans(q[4], { w: 42, h: 38, calc: 'linje:' + q[0] }), 8), 10, 'width:100%;justify-content:space-between'), W, 69, 'padding:0 14px;')).join(''); }, { gap: 6 });
    const m = F.mellom[0]; h += X.sec('Svaret står mellem linjerne. Hvad tror du?', () => spm(rng, [m], { calc: 'spm' }));
  } else if (level === 2) {
    const it = X.unpat(rng, [F.linja[v % 3], ...(v % 2 ? [F.linja[(v + 1) % 3], F.mellom[0]] : [F.mellom[0], F.mellom[1]])], (q) => F.mellom.includes(q)), pos = X.positions(rng, 3, 3);
    h += X.sec('Hvor finder du svaret? Sæt ring om svaret og det rigtige tegn.', () => forkl + it.map((q, i) => { const k = F.mellom.includes(q) ? 1 : 0; return X.card(X.col(X.row(X.num(i) + X.t(q[0], 18) + '<span style="flex:1"></span>' + X.pick([{ html: linjeTegn(0), text: 'på linjen' }, { html: linjeTegn(1), text: 'mellem linjerne' }], k, { h: 36, minW: 58, pad: 1, gap: 6, cls: 'no-pos', calc: 'hvorsvar:' + q[0] }), 8, 'width:100%') + `<div style="padding-left:28px">${wpick(rng, q[1], [q[2], q[3]], pos[i], { fs: 16.5, h: 32, pad: 9, gap: 8, calc: 'spm:' + q[0] })}</div>`, 5, 'width:100%'), W, 88, 'padding:0 12px;'); }).join(''), { gap: 6 });
  } else {
    h += X.sec('Svaret står ikke direkte. Skriv det og nummeret på den linje, der hjælper dig.', () => F.mellom.map((q, i) => X.card(X.col(X.row(X.num(i) + X.t(q[0], 19), 8) + X.row(X.open(q[1] + ' (egne ord)', X.lines(1, { w: W - 170, h: 50 }), 'svar:' + q[0]) + X.small('linje') + X.ans(q[4], { w: 42, h: 38, calc: 'linje:' + q[0], ...(q[5] ? { keyText: q[5] } : {}) }), 8), 3), W, 83, 'padding:0 14px;')).join(''));
    h += X.sec(F.ny, () => X.lines(1, { h: 50 }));
    h += X.sec('Lav et spørgsmål til teksten. Stil det til en anden.', () => X.lines(1, { h: 52 }));
  }
  X.note('»På linjen« betyder, at svaret står i teksten. »Mellem linjerne« betyder, at vi lægger det, der står, sammen med det, vi ved i forvejen. Bed altid eleven vise den linje, der hjalp. En linje ved siden af kan også være rigtig, når eleven kan forklare den.');
  return h;
}

/* ================================================================ G2-715 tell it in three sentences */
const TRE = ['Hvem er med, og hvad vil de?', 'Hvad bliver svært?', 'Hvordan ender det?'];
function kort({ level, v }, rng) {
  const F = X.nth(B.KORT, v); let h = X.sec('Læs historien.', () => tekst(F.l, { t: F.t, p: F.p, sz: 88, lh: level === 2 ? 26 : 28 }));
  if (level === 1) {
    h += X.sec('Hvilken sætning svarer på spørgsmålet? Skriv 1, 2 eller 3.', () => X.row(TRE.map((s, i) => X.cream(X.row(`<span class="no-t" data-dk-box style="font-size:20px;line-height:25px;color:${T.teal}">${i + 1}</span>` + X.p(s, third - 50, 16, { lh: 20 }), 8), third, 56, 'padding:0 10px;')).join(''), 8) + nummer(rng, F.tre, 'tre', { h: 48 }), { gap: 8 });
    h += X.sec('Fortæl historien til en anden med de tre sætninger. Tegn det vigtigste.', () => X.draw('', 130), { grow: true });
  } else if (level === 2) {
    h += X.sec('Skriv 1, 2 og 3 i den rigtige rækkefølge.', () => nummer(rng, F.tre, 'tre', { h: 46 }));
    h += X.sec('Hvilken sætning siger det vigtigste i hele historien? Sæt ring om den.', () => valg(rng, F.best[0], F.best.slice(1), (v + 2) % 3, { calc: 'bedst:' + F.t, fs: 16, h: 32, gap: 4 }));
  } else {
    h += X.sec('Fortæl det vigtigste med tre sætninger.', () => TRE.map((s, i) => { X.pushKey(`${X.page().sec}${'abc'[i]}`, F.tre[i] + ' (egne ord)'); return X.t(s, 18, { style: `color:${T.teal}` }) + X.lines(i === 1 ? 2 : 1, { h: 52 }); }).join(''), { gap: 3 });
    h += X.sec('Find på en ny overskrift, der passer.', () => X.lines(1, { h: 52 }));
  }
  X.note('En detalje kan være sjov uden at være vigtig. Prøv at tage en sætning væk: Forstår vi stadig historien?');
  return h;
}

/* ================================================================ G2-654 reading in pairs */
const REGEL = [['Vi sidder ved siden af hinanden.', 'Vi ser begge på papiret.'], ['Den ene læser, den anden følger med.', 'Vi peger under linjen.'], ['Vi venter lidt, før vi hjælper.', 'Makkeren får tid til at prøve.'], ['Vi siger noget, der var godt.', 'Vi siger det venligt.']];
function makkere({ level, v }, rng) {
  const F = X.nth(B.PAR, v), ab = (i) => (level === 1 ? Math.floor(i / 2) % 2 : i % 2); let h = '';
  const mrk = (k) => `<span class="no-t" data-dk-box style="font-size:16px;line-height:24px;width:26px;height:24px;text-align:center;border-radius:12px;background:${k ? T.coral : T.teal};color:#FFFFFF">${k ? 'B' : 'A'}</span>`;
  const linjer = () => X.cream(X.col(`<span class="no-t" data-dk-box data-no-read="1" data-no-title="1" style="font-size:21px;line-height:30px;color:${T.teal}">${esc(F.t)}</span>` + F.l.map((s, i) => X.row((level === 3 ? '' : mrk(ab(i))) + X.t(s, 20, { style: 'line-height:31px' }), 10)).join(''), 0), W, F.l.length * 31 + 52, 'padding:0 18px;', ' data-no-text="1"');
  if (level === 1) {
    h += X.sec('Sådan læser vi sammen. Peg på hver regel.', () => X.grid(REGEL.map(([a, b], i) => X.cream(X.row(X.shape(i + 3, 26, T.coral) + X.col(X.small(a, H2 - 62, 'font-weight:800') + X.small(b, H2 - 62), 0), 10), H2, 56, 'padding:0 12px;')), 2, 6));
    h += X.sec('Læs to linjer hver, og byt. En er A, og en er B.', linjer);
    h += X.sec('Byt: Den, der var A, er nu B. Farv, når I er færdige.', () => sjekk(['Vi har læst en gang.', 'Vi har byttet og læst igen.', 'Det gik lettere.'], 48));
  } else if (level === 2) {
    h += X.sec('Læs hver anden linje. En er A, og en er B.', linjer);
    h += X.sec('Byt, og læs igen. Skriv to ord, I skal øve jer på.', () => X.row(X.lines(1, { w: H2, h: 54 }) + X.lines(1, { w: H2, h: 54 }), 10));
    h += X.sec('Tal sammen. Skriv et svar.', () => X.t(F.h[0], 19) + X.lines(2, { h: 52 }), { gap: 4 });
  } else {
    h += X.sec('Del teksten i to: A læser først, og B læser resten. Sæt en streg, hvor I bytter.', linjer);
    h += X.sec('Lyt til din makker. Skriv noget, der var godt.', () => start('Det var godt, at du', { h: 54 }) + X.lines(1, { h: 54 }), { gap: 3 });
    h += X.sec('Tal sammen. Skriv det svar, I blev enige om.', () => X.t(F.h[1], 19) + X.lines(2, { h: 52 }), { gap: 4 });
  }
  X.note('Sæt to sammen, der er trygge ved hinanden. Ingen tæller ord eller tager tid: Målet er, at teksten hænger sammen. Når makkeren går i stå, venter vi, siger den første lyd og først derefter hele ordet.');
  return h;
}

/* ================================================================ G2-889 two versions of a tale */
function toeventyr({ level, v }, rng) {
  const E = X.nth(K.EVENTYR, v), A = E.a, C = E.b, rot = X.rot(E.ulikt, v - 1), pp = (F, lab) => X.card(X.col(X.t(lab, 17, { read: false, style: `color:${T.coral}` }) + [F.slice(0, 5), F.slice(5)].map((q) => X.p(q.join(' '), H2 - 30, 17, { lh: 23 })).join(''), 5), H2, 324, 'padding:8px 14px;align-items:flex-start;', ' data-no-text="1"'); let h = '';
  h += X.sec('Læs begge. Det er det samme eventyr, men ikke alt er ens.', () => X.row(pp(A, 'Sådan fortæller Karla') + pp(C, 'Sådan fortæller Otto'), 10));
  if (level === 1) {
    h += X.sec('Hvem fortæller det sådan? Sæt ring om navnet.', () => { const it = X.unpat(rng, rot.slice(0, 3).map((u, i) => (i + v) % 2 ? [u[1], 'Karla'] : [u[2], 'Otto']), (x) => x[1] === 'Karla'); return it.map(([s, r], i) => rowCard(i, `<div style="width:440px">${X.p(s, 440, 18, { lh: 23 })}</div>` + X.pick(['Karla', 'Otto'], r === 'Karla' ? 0 : 1, { fs: 18, h: 36, calc: 'udgave:' + s }), 46)).join(''); }, { gap: 5 });
    h += X.sec('Tegn noget, der er ens hos dem begge.', () => X.draw('', 84), { grow: true });
  } else if (level === 2) {
    h += X.sec('Hvad er forskelligt? Skriv det, der mangler.', () => X.row(['', 'Karla', 'Otto'].map((s, i) => `<div style="width:${i ? 230 : 195}px">${X.t(s || ' ', 18, { read: false, style: `color:${T.coral}` })}</div>`).join(''), 10) + rot.slice(0, 3).map((u, i) => X.row(X.num(i) + `<div style="width:167px">${X.p(u[0], 167, 17, { lh: 21 })}</div>` + X.open(u[3], X.lines(1, { w: 230, h: 48 }), 'forskel') + X.open(u[4], X.lines(1, { w: 230, h: 48 }), 'forskel'), 10)).join(''), { gap: 5 });
    h += X.sec('Hvad er ens hos dem begge? Sæt ring om det, der passer.', () => X.card(X.multi(X.unpat(rng, X.rot(E.ens, v).slice(0, 2).map((s) => ({ text: s, right: true })).concat(X.rot(E.ikkeens, v).slice(0, 1).map((s) => ({ text: s, right: false }))), (c) => c.right), { h: 32, fs: 16, pad: 9, gap: 6, calc: 'ens' }), W, 54, 'padding:4px 12px;'));
  } else {
    h += X.sec('Hvem fortæller bedst? Farv ringen, og skriv hvorfor.', () => X.row(['Karla', 'Otto'].map((s) => X.cream(X.row(D.ring(26) + X.t(s, 18), 8), 106, 46, 'justify-content:center;')).join('') + D.linje('fordi', { w: W - 232, lw: 52, h: 54 }), 10));
    h += X.sec(`Fortæl denne del på din egen måde: ${E.deler[(v - 1) % 5]}.`, () => X.lines(4, { h: 53 }));
  }
  X.note('Eventyr blev fortalt mundtligt, længe før de blev skrevet ned. Derfor findes de i mange udgaver. Begge tekster er frit genfortalt efter »' + E.k + '« (' + E.af + '). Forskellene er ikke fejl: Den, der fortæller, vælger.');
  return h;
}

/* ================================================================ G2-982 playing a character with the voice */
const SK = [['høj', 'lav'], ['hurtig', 'langsom'], ['lys', 'mørk']];
function rolle({ level, v }, rng) {
  const R = K.ROLLE, it = step(R, v, level === 1 ? 4 : level === 2 ? 3 : 2, 1, 'ro' + level); let h = '';
  const hvem = { trold: 'trolden', troldmand: 'troldmanden', prinsesse: 'prinsessen', ræv: 'ræven', mus: 'musen', bjørn: 'bjørnen', kat: 'katten', høne: 'hønen', hund: 'hunden', drage: 'dragen', nisse: 'nissen', robot: 'robotten', ugle: 'uglen', ko: 'koen' };
  if (level === 1) {
    h += X.sec('Hvem siger det? Læs replikken, og sæt ring om navnet.', () => { const pos = X.positions(rng, 4, 3); return it.map((r, i) => X.card(X.col(X.row(X.num(i) + X.t(r.s, 19), 8) + `<div style="padding-left:28px">${wpick(rng, hvem[r.h], r.x.map((x) => hvem[x]), pos[i], { fs: 17, h: 32, calc: 'replik:' + r.s })}</div>`, 5), W, 78, 'padding:0 12px;')).join(''); }, { gap: 6 });
    h += X.sec('Sig replikkerne, som du tror, figuren taler. Farv, når du har prøvet.', () => sjekk(['højt og lavt', 'hurtigt og langsomt', 'med lys og mørk stemme'], 50));
    h += X.sec('Hvordan står og går figuren? Tegn en af dem.', () => X.draw('', 150), { grow: true });
  } else if (level === 2) {
    h += X.sec('Læs replikken. Hvordan er stemmen? Sæt ring om ét ord i hvert par.', () => it.slice(0, 3).map((r, i) => { const w = r.v; return X.card(X.col(X.row(X.num(i) + X.t(`${hvem[r.h][0].toUpperCase() + hvem[r.h].slice(1)}:`, 18, { style: `color:${T.teal}` }) + X.t(r.s, 19), 8) + X.row(SK.map((p, k) => X.open(p[w[k]], X.row(p.map((s) => X.cream(X.t(s, 16), 88, 32, 'justify-content:center;')).join(''), 5), 'stemme')).join(''), 14, 'padding-left:28px'), 6), W, 88, 'padding:0 12px;'); }).join(''), { gap: 6 });
    h += X.sec('Hvad gør kroppen? Skriv ét ord til hver figur.', () => X.grid(it.slice(0, 3).map((r) => X.card(X.col(X.t(hvem[r.h], 19) + X.lines(1, { w: third - 26, h: 50 }), 4), third, 92, 'padding:0 12px;')), 3, 8) + X.small('For eksempel: lister, tramper, bukker sig, strækker hals.'), { gap: 5 });
    h += X.sec('Spil to og to: Den ene siger replikken, den anden gætter, hvem det er.', () => sjekk(['Jeg har spillet.', 'Jeg har gættet.'], 48));
  } else {
    const r = it[0], q = it[1];
    h += X.sec('Hvad svarer den anden? Skriv replikker.', () => X.col(X.row(X.t(`${hvem[r.h]}:`, 18, { style: `color:${T.teal}` }) + X.t(r.s, 19), 8) + linje(`${hvem[q.h]}:`, { lw: 120, h: 54 }) + linje(`${hvem[r.h]}:`, { lw: 120, h: 54 }) + linje(`${hvem[q.h]}:`, { lw: 120, h: 54 }), 4));
    h += X.sec('Hvordan skal det siges? Skriv små ord over replikkerne.', () => X.cream(['højt', 'lavt', 'langsomt', 'hurtigt', 'hviskende', 'drillende'].map((s) => X.t(s, 18)).join(''), W, 44, 'justify-content:space-around;'));
    h += X.sec('Tegn scenen: Hvem står hvor?', () => X.draw('', 170), { grow: true });
    h += X.sec('Vis den for nogen. Hvad kunne de godt lide?', () => X.lines(1, { h: 52 }));
  }
  X.note('Facit for stemmen er et forslag. En venlig bjørn kan have en lys stemme, og en ked trold kan tale langsomt. Det vigtige er, at eleven vælger med vilje og kan sige hvorfor. Ingen skal spille foran alle.');
  return h;
}

/* ================================================================ G2-663 the library */
const HYL = [['historier', 'noget, der er fundet på'], ['fagbøger', 'noget om verden'], ['tegneserier', 'billeder og bobler']];
/** the cover of a comic: two panels with a figure and a speech bubble */
const RUTER = `<svg width="76" height="50" viewBox="0 0 76 50" style="position:absolute;right:5px;top:5px"><g fill="#FFFFFF" stroke="${T.ink}" stroke-width="2" stroke-linejoin="round"><rect x="1.5" y="1.5" width="34" height="47"/><rect x="40.5" y="1.5" width="34" height="47"/><path d="M6 6 H31 V17 H21 L17 23 L16 17 H6 Z"/><path d="M45 6 H70 V17 H63 L62 23 L58 17 H45 Z"/><circle cx="13" cy="32" r="5"/><path d="M6 47 Q13 32 20 47"/><circle cx="63" cy="32" r="5"/><path d="M56 47 Q63 32 70 47"/></g><path d="M10 11.5 H27 M49 11.5 H66" stroke="${T.ink}" stroke-width="2"/></svg>`;
function bibliotek({ level, v }, rng) {
  const BK = step(K.BOKER, v, 4, 3, 'bk'), rygg = (b, w = 118) => `<div data-dk-box style="width:${w}px;height:98px;box-sizing:border-box;border:2px solid ${T.ink};border-left-width:9px;border-left-color:${T.teal};border-radius:4px;background:#FFFFFF;padding:6px ${b[2] === 'tegneserier' ? 84 : 6}px 6px 6px;display:flex;position:relative;flex-direction:column;justify-content:space-between">${b[2] === 'tegneserier' ? RUTER : ''}<div class="no-p" data-dk-box data-c3-fit="1" data-no-read="1" style="font-size:15px;line-height:18px">${esc(b[0])}</div><div class="no-small" data-dk-box>${esc(b[1])}</div></div>`; let h = '';
  if (level === 1) {
    h += X.sec('Hvad er der på biblioteket? Læs skiltene.', () => X.row(K.HYLLER.map(([a, b]) => X.cream(X.col(X.t(a, 18, { style: `color:${T.teal}` }) + X.small(b, third - 26, 'text-align:center'), 2, 'align-items:center'), third, 66, 'justify-content:center;')).join(''), 8));
    h += X.sec('Hvilken hylde skal bogen stå på? Sæt ring om den.', () => { const it = X.unpat(rng, BK, (b) => b[2] === 'fagbøger'); return it.map((b, i) => rowCard(i, rygg(b, 230).replace('height:98px', 'height:76px') + X.pick(['historier', 'fagbøger', 'tegneserier'], K.SLAG.indexOf(b[2]), { fs: 17, h: 36, calc: 'hylde:' + b[0] }), 84, W, 'justify-content:space-between')).join(''); }, { gap: 6 });
    h += X.sec('Hvilken bog vil du låne? Tegn forsiden.', () => X.draw('', 100), { grow: true });
  } else if (level === 2) {
    const f = X.rot(X.deal(K.BOKER.filter((b) => b[2] === 'historier'), 99, 1, 'f'), v - 1).slice(0, 4), ord = f.slice().sort((a, b) => a[1].split(' ').pop().localeCompare(b[1].split(' ').pop(), 'da'));
    h += X.sec('Historier står efter forfatterens efternavn. Skriv 1, 2, 3 og 4.', () => X.row(X.nth([[3, 2, 4, 1], [2, 4, 1, 3], [3, 1, 4, 2], [2, 1, 4, 3], [4, 1, 3, 2]], v).map((n) => ord[n - 1]).map((b) => X.card(X.col(rygg(b, 138) + X.ans(ord.indexOf(b) + 1, { w: 42, h: 38, calc: 'alfabet:' + b[1] }), 6, 'align-items:center'), (W - 24) / 4, 160, 'justify-content:center;')).join(''), 8));
    h += X.sec('Hvor leder du? Sæt ring om hylden.', () => { const q = step(K.LETER, v, 4, 2, 'le'), pos = X.positions(rng, 4, 3); return q.map(([s, r, x], i) => rowCard(i, `<div style="width:330px">${X.p(s, 330, 17, { lh: 21 })}</div>` + wpick(rng, r, x, pos[i], { fs: 15, h: 34, pad: 8, gap: 6, calc: 'leder:' + s }), 50)).join(''); }, { gap: 5 });
    h += X.sec('Skriv en bog, du har lånt eller vil låne.', () => linje('Titel', { lw: 90 }) + linje('Forfatter', { lw: 90 }), { gap: 3 });
  } else {
    h += X.sec('Gå på jagt på biblioteket. Find bøgerne, og skriv titlen.', () => K.JAKT.map((_, i) => X.rot(K.JAKT, (v - 1) * 3)[i]).slice(0, 4).map((s, i) => X.card(X.col(X.row(X.num(i) + X.t(s, 18), 8) + X.lines(1, { w: W - 34, h: 48 }), 2), W, 84, 'padding:0 14px;')).join(''), { gap: 6 });
    h += X.sec('Vælg en af bøgerne. Skriv, hvorfor andre skal låne den.', () => start('Lån denne bog, fordi', { h: 54 }) + X.lines(2, { h: 54 }), { gap: 3 });
    h += X.sec('Hvad vil du spørge bibliotekaren om? Skriv et spørgsmål.', () => X.lines(1, { h: 54 }));
  }
  X.note('De fleste biblioteker stiller historier efter forfatterens efternavn og fagbøger efter emne: Hvert emne har et tal, og tallet står på bogens ryg. Mange har egne hylder til tegneserier og til bøger på andre sprog. Hylderne kan stå anderledes hos jer: Spørg på biblioteket. Bøgerne på arket er opdigtede.');
  return h;
}

/* ================================================================ G2-665 the reading diary */
const tommel = (d, s = 44) => `<svg data-lc-open="1" width="${s}" height="${s}" viewBox="0 0 44 44"><g transform="rotate(${d} 22 22)" fill="#FFFFFF" stroke="${T.ink}" stroke-width="2.2" stroke-linejoin="round"><path d="M14 20 L20 6 C24 5 26 9 24 13 L23 18 H34 C37 18 38 21 36 23 C38 25 37 28 35 29 C36 31 35 34 32 34 C32 37 30 38 28 38 H18 L14 36 Z"/><path d="M6 19 H14 V37 H6 Z"/></g></svg>`;
function dagbok({ level, v }, rng) {
  const E = X.nth(K.DAGBOK, v), rute = (o = {}) => X.card(X.col(X.row(linje('Dato', { w: 250, lw: 50, h: 46 }) + linje('Bog', { w: W - 290, lw: 44, h: 46 }), 10) + X.row(linje('Fra side', { w: 210, lw: 74, h: 46 }) + linje('til side', { w: 200, lw: 66, h: 46 }) + X.row([0, 90, 180].map((d) => tommel(d, 40)).join(''), 14), 14) + (o.s ? X.row(`<div style="width:${o.w}px">${X.t(o.s, 18)}</div>` + X.lines(1, { w: W - 40 - o.w, h: 48 }), 8) : ''), 4), W, o.s ? 158 : 108, 'padding:4px 12px;'); let h = '';
  const m = X.cream(X.col(X.row(X.t(E.d, 18) + X.t(`Bog: ${E.b}`, 18), 40) + X.row(X.t(`Fra side ${E.f} til side ${E.t}`, 18) + tommel(E.k, 38), 40) + X.p(E.s, W - 40, 18, { lh: 24 }), 4), W, 112, 'padding:0 16px;');
  h += X.sec(`Sådan har ${E.n} skrevet. Læs.`, () => m);
  if (level === 1) {
    h += X.sec('Hvad står der i læseloggen? Sæt ring om svaret.', () => spm2(rng, [[`Hvilken side begynder ${E.n} på?`, String(E.f), String(E.t), String(E.f + 10)], [`Hvad synes ${E.n} om bogen?`, ...E.syn]], { n: 3 }));
    h += X.sec('Skriv i din egen læselog, når du har læst.', () => rute(), { gap: 8 });
    h += X.sec('Tegn noget, du husker fra bogen.', () => X.draw('', 110), { grow: true });
  } else if (level === 2) {
    h += X.sec('Skriv i din egen læselog tre dage. Skriv sætningen færdig.', () => rute({ s: 'Jeg kunne lide', w: 124 }) + rute({ s: 'Jeg undrer mig over', w: 172 }) + rute({ s: 'Det sjoveste var', w: 146 }), { gap: 8 });
  } else {
    h += X.sec('Skriv i din egen læselog, når du har læst.', () => rute({ s: 'I dag skete der det, at', w: 194 }));
    h += X.sec('Vælg en af personerne i bogen. Skriv et spørgsmål til hende eller ham.', () => X.lines(2, { h: 54 }));
    h += X.sec('Når bogen er færdig: Hvem skal læse den, og hvorfor?', () => X.lines(3, { h: 54 }));
  }
  X.note('Tommelfingeren viser, hvad eleven synes: op, til siden eller ned. Man behøver ikke at kunne lide en bog, og man må gerne bytte den. Det er ikke vigtigt, hvor mange sider eleven læser; læseloggen skal vise, at eleven læser lidt hver dag. Bogen i eksemplet er opdigtet.');
  return h;
}

const PAGES = {
  'G2-710': { fn: buer, mode: 'buer', short: 'læs i buer', stage: 14, aim: ['', 'Eleven læser de ord, der hører sammen, i én bue i stedet for ét ord ad gangen.', 'Eleven finder selv de ord, der hører sammen, og læser dem i én bue.', 'Eleven deler en tekst, hvor det giver mening, og læser den med flyd.'], hint: 'Læs først en linje på to måder: hakkende og i buer. Hvad er lettest at forstå?' },
  'G2-711': { fn: spaa, mode: 'spaa', short: 'gæt, hvad der sker', stage: 14, aim: 'Eleven bruger spor i teksten til at gætte, hvad der kan ske, og ser bagefter, om det passede.', hint: 'Spørg altid: Hvad i teksten fik dig til at tro det?' },
  'G2-712': { fn: oppklare, mode: 'svaereord', short: 'når et ord er svært', stage: 14, aim: 'Eleven stopper ved et ukendt ord og finder ud af, hvad det betyder, ved hjælp af teksten rundt om.', hint: 'Lav en væg med de ord, klassen har fundet ud af, med tegning og forklaring.' },
  'G2-713': { fn: maler, mode: 'maler', short: 'billeder i hovedet', stage: 14, aim: 'Eleven danner et billede i hovedet af det, den læser, og viser det med en tegning.', hint: 'Læs teksten højt en gang, mens eleverne har lukkede øjne.' },
  'G2-714': { fn: reporter, mode: 'linjer', short: 'på linjen og mellem linjerne', stage: 14, aim: 'Eleven finder svar, der står i teksten, og svar, man skal tænke sig til.', hint: 'Begynd med linjerne: Bed eleven lægge fingeren på den linje, der hjælper.' },
  'G2-715': { fn: kort, mode: 'kort', short: 'fortæl det vigtigste', stage: 14, aim: 'Eleven skiller det vigtigste i en historie fra det mindre vigtige og fortæller det kort.', hint: 'Lad eleverne fortælle på tre fingre: hvem, hvad der skete, og hvordan det endte.' },
  'G2-654': { fn: makkere, mode: 'makkere', short: 'læs med en makker', stage: 14, aim: 'Eleven læser højt sammen med en anden, hjælper venligt og læser teksten igen, til den går lettere.', hint: 'Vis først med en elev, hvordan man venter lidt, før man hjælper.' },
  'G2-889': { fn: toeventyr, mode: 'toudgaver', short: 'samme eventyr på to måder', stage: 17, aim: 'Eleven sammenligner to udgaver af et eventyr og siger, hvad der er ens, og hvad der er forskelligt.', hint: 'Læs begge tekster højt først, med hver sin stemme.' },
  'G2-982': { fn: rolle, mode: 'rolle', short: 'spil en figur med stemme og krop', stage: 17, aim: 'Eleven bruger stemme og krop til at vise, hvem en figur er.', hint: 'Sig den samme sætning som mus og som trold. Hvad ændrede sig?' },
  'G2-663': { fn: bibliotek, mode: 'bibliotek2', short: 'find vej på biblioteket', stage: 16, aim: 'Eleven ved, hvordan bøgerne står på biblioteket, og finder en bog, den vil læse.', hint: 'Brug arket den dag, I skal på biblioteket.' },
  'G2-665': { fn: dagbok, mode: 'laeselog', short: 'min læselog', stage: 16, aim: 'Eleven skriver kort om det, den læser: hvornår, hvilken bog, hvor langt og hvad den synes.', hint: 'Skriv den første dag sammen på tavlen om en bog, I læser højt.' },
};
for (const k in PAGES) { const a = PAGES[k].aim; if (Array.isArray(a)) PAGES[k].aim = (l) => a[l]; }
module.exports = { PAGES, build: D.builder(PAGES) };
