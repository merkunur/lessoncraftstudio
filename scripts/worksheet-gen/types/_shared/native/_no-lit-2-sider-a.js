/**
 * _no-lit-2-sider-a.js: Norwegian 2. trinn, reading: reading strategies (G2-710 to G2-715, G2-654) and reading comprehension
 * (G2-889, G2-982, G2-663, G2-665). Texts: data/literacy/no-lit-2-lese.js and no-lit-2-bok.js.
 */
'use strict';
const D = require('./_no-lit-2-deler.js');
const { X, W, T, esc, H2, pc, ppick, third, step, tekst, spm, spm2, bank, valg, runder, nummer, felt, linje, huskeliste, rowCard, wpick, ring, sjekk, start, mix } = D;
const B = require('../../../data/literacy/no-lit-2-lese.js'), K = require('../../../data/literacy/no-lit-2-bok.js');

/* ================================================================ G2-710 reading in arcs */
const bue = (s, on, fs) => `<span data-dk-box data-no-bue="${on ? 1 : 0}" style="display:inline-flex;flex-direction:column;align-items:stretch;margin-right:7px"><span class="no-t" data-no-read="1" style="font-size:${fs}px;line-height:${fs + 5}px">${esc(s)}</span><span style="display:block;height:9px;${on ? `border:2.5px solid ${T.coral};border-top:none;border-radius:0 0 50% 50%/0 0 100% 100%;` : ''}"></span></span>`;
function buer({ level, v }, rng) {
  const F = X.nth(B.BUER, v), n = F.l.length, on = (i) => level === 1 || (level === 2 && i < Math.ceil(n / 2)); let h = '';
  const lh = level === 3 ? 34 : 38, card = X.cream(X.row(X.col(`<span class="no-t" data-dk-box data-no-read="1" data-no-title="1" style="font-size:21px;line-height:30px;color:${T.teal}">${esc(F.t)}</span>` + F.l.map((l, i) => `<div style="display:flex;height:${lh}px;align-items:flex-end">${l.split('|').map((s) => bue(s, on(i), 20)).join('')}</div>`).join(''), 0, `width:${W - 150}px`) + pc(F.p, 92), 14), W, n * lh + 54, 'padding:0 18px;', ' data-no-text="1"');
  const deling = F.l.filter((l) => l.includes('|')).map((l) => l.replace(/\|/g, ' / ')).join('\n');
  if (level === 1) {
    h += X.sec('Les en bue om gangen. Dra fingeren under buen.', () => card);
    h += X.sec('Les tre ganger. Fargelegg en ring for hver gang.', () => runder(['Jeg leser bue for bue.', 'Jeg leser hele linja.', 'Jeg leser for en annen.']));
    h += X.sec('Hva står i teksten? Sett ring rundt svaret.', () => spm2(rng, F.q, { n: F.q[1].length - 1 }));
  } else if (level === 2) {
    h += X.sec('Les. Tegn buer under de siste linjene selv.', () => X.open('se «Delene i teksten»', card, 'buer'));
    h += X.sec('Les to ganger. Fargelegg en ring for hver gang.', () => X.cream(X.row(X.small('med buene') + ring(30) + X.small('for en annen', null, 'margin-left:40px') + ring(30), 12), W, 48, 'justify-content:center;'));
    h += X.sec('Hva hører sammen? Sett ring rundt den beste delingen.', () => valg(rng, F.del[0], F.del.slice(1), (v + 1) % 3, { calc: 'del:' + F.t }));
  } else {
    h += X.sec('Les. Tegn buer under ordene som hører sammen.', () => X.open('se «Delene i teksten»', card, 'buer'));
    h += X.sec('Les for en annen. Hva fikk du til? Fargelegg ringen.', () => sjekk(['Jeg stoppet ved punktum.', 'Ordene hang sammen.', 'Jeg brukte stemmen.'], 50));
    h += X.sec('Skriv en ny setning til teksten, og tegn buene.', () => X.lines(2, { h: 54 }));
  }
  X.readAloud('Delene i teksten', deling);
  X.note('En bue holder sammen ord som hører sammen i mening: hvem, hva som skjer, hvor eller når. Andre delinger kan også være gode, så lenge ordene i buen henger sammen når vi leser dem høyt.');
  return h;
}

/* ================================================================ G2-711 predicting */
function spaa({ level, v }, rng) {
  const F = X.nth(B.SPAA, v); let h = '';
  if (level === 1) {
    h += X.sec('Dekk til oppgave 3 med et ark. Les begynnelsen.', () => tekst(F.a, { t: F.t, p: F.p, sz: 88 }));
    h += X.sec('Hva tror du skjer? Sett ring rundt det som passer best.', () => valg(rng, F.tror[0], F.tror.slice(1), (v + 1) % 3, { calc: 'tror:' + F.t }));
    h += X.sec('Ta bort arket, og les resten.', () => tekst(F.b, { white: true }));
    h += X.sec('Ble det slik du trodde? Fargelegg, og tegn slutten.', () => X.row(X.cream(X.row(['ja', 'nesten', 'nei'].map((s) => ring(24) + X.small(s)).join(''), 8), 220, 92, 'justify-content:center;') + felt('', W - 230, 92), 10));
  } else if (level === 2) {
    h += X.sec('Dekk til oppgave 4 med et ark. Les begynnelsen.', () => tekst(F.a, { t: F.t, p: F.p, sz: 88 }));
    h += X.sec('Hvilke to ord gir deg et spor? Skriv dem.', () => X.open(`for eksempel: ${F.ledd.join(', ')}`, X.row(X.lines(1, { w: H2, h: 50 }) + X.lines(1, { w: H2, h: 50 }), 10), 'ledd'));
    h += X.sec('Skriv det du tror.', () => start('Jeg tror at', { h: 54 }) + X.lines(1, { h: 54 }), { gap: 3 });
    h += X.sec('Les resten. Hva ble annerledes?', () => tekst(F.b, { white: true }) + X.lines(1, { h: 52 }), { gap: 5 });
  } else {
    h += X.sec('Les begynnelsen. Slutten mangler!', () => tekst(F.a, { t: F.t, p: F.p, sz: 88 }));
    h += X.sec('Hva tror du skjer, og hvorfor tror du det?', () => start('Jeg tror at', { h: 54 }) + X.lines(1, { h: 54 }) + start('fordi', { h: 54 }), { gap: 3 });
    h += X.sec('Skriv slutten slik du vil ha den.', () => X.lines(3, { h: 54 }));
    X.readAloud('Slutten vår (les den etterpå)', F.b.join('\n'));
  }
  X.note(`Den som spår, bruker spor i teksten: her for eksempel ${F.ledd.map((w) => `«${w}»`).join(' og ')}. Et forslag er godt når eleven kan vise til et spor, også når fortellingen går en annen vei.`);
  return h;
}

/* ================================================================ G2-712 hard words */
/** the form of the word in the text, where it is not the form in the task */
const FORM = { seter: 'setra', yste: 'yster', loden: 'lodne', flo: 'floa', 'såle': 'sålen' };
function oppklare({ level, v }, rng) {
  const F = X.nth(B.ORD, v), sterk = (s) => esc(s).replace(new RegExp(`(^|[^\\p{L}])(${F.ord.map((o) => FORM[o[0]] || o[0]).join('|')})(?!\\p{L})`, 'giu'), (m, a, b) => `${a}<span style="${D.RM}">${b}</span>`); let h = '';
  h += X.sec(level === 1 ? 'Les. De tre vanskelige ordene har strek under.' : 'Les. Stopp når du møter et vanskelig ord.', () => tekst(F.l, { t: F.t, p: F.p, sz: 88, fs: 18, html: level === 1 ? sterk : undefined }));
  if (level === 1) {
    h += X.sec('Hva betyr ordet? Teksten hjelper deg. Sett ring rundt svaret.', () => { const pos = X.positions(rng, 3, 2); return F.ord.map((o, i) => rowCard(i, `<div style="width:112px">${X.t(o[0], 21, { style: D.RM })}</div>` + wpick(rng, o[1], [o[2]], pos[i], { fs: 16, h: 36, calc: 'betyr:' + o[0], cls: 'no-pos' }), 54)).join(''); });
    h += X.sec('Velg ett av de tre ordene. Tegn det, og skriv det under.', () => X.row(felt('', H2, 118) + X.lines(2, { w: H2, h: 56 }), 10));
  } else if (level === 2) {
    h += X.sec('Hva betyr ordet? Sett ring rundt svaret.', () => { const pos = X.positions(rng, 3, 3); return F.ord.map((o, i) => X.card(X.row(X.num(i) + `<div style="width:92px">${X.t(o[0], 20, { style: `color:${T.teal}` })}</div>` + wpick(rng, o[1], [o[2], o[3]], pos[i], { fs: 15, h: 34, pad: 8, gap: 6, wrap: true, calc: 'betyr:' + o[0], cls: 'no-pos', style: `width:${W - 170}px` }), 10), W, 84, 'padding:4px 12px;')).join(''); });
    h += X.sec('Sett strek under det som forklarer ordet. Fargelegg ringen.', () => X.open(F.ord.map((o) => `${o[0]}: «${o[4]}»`).join(' · '), sjekk(F.ord.map((o) => o[0]), 46), 'forklar'));
  } else {
    h += X.sec('Skriv hva ordet betyr. Bruk det som står rundt ordet.', () => F.ord.map((o, i) => rowCard(i, `<div style="width:96px">${X.t(o[0], 21, { style: `color:${T.teal}` })}</div>` + X.open(o[1], X.lines(1, { w: W - 180, h: 50, write: undefined }), 'betyr2:' + o[0]), 58)).join(''));
    h += X.sec('Hva hjalp deg? Fargelegg ringen.', () => sjekk(['Jeg leste videre.', 'Jeg så på ordet.', 'Jeg spurte noen.'], 48));
    h += X.sec(`Skriv en ny setning med ordet «${F.ord[(v + 1) % 3][0]}».`, () => X.lines(1, { h: 54 }));
  }
  X.note('Slik oppklarer vi et ord: Les setningen om igjen, les én setning til, se om ordet ligner på et ord du kan, og spør til slutt. Forklaringene i fasiten er korte; godta elevens egne ord.');
  return h;
}

/* ================================================================ G2-713 pictures in the head */
function maler({ level, v }, rng) {
  const F = X.nth(B.MAL, v), re = new RegExp(`(^|[^\\p{L}])(${F.ord.slice().sort((a, b) => b.length - a.length).join('|')})(?!\\p{L})`, 'giu'), under = (s) => esc(s).replace(re, (m, a, b) => `${a}<span style="border-bottom:3px solid ${T.coral}">${b}</span>`); let h = '';
  if (level === 1) {
    h += X.sec('Les. Ordene med strek sier noe om farge, størrelse og sted.', () => tekst(F.l, { t: F.t, fs: 20, lh: 32, html: under }));
    h += X.sec('Tegn bildet du ser i hodet.', () => X.draw('', 250), { grow: true });
    h += X.sec('Kom alt med? Sett kryss.', () => huskeliste(F.tegn.slice(0, 4)));
  } else if (level === 2) {
    h += X.sec('Les. Sett strek under ordene for farge, størrelse og sted.', () => X.open(F.ord.join(', '), tekst(F.l, { t: F.t, fs: 20, lh: 32 }), 'malord'));
    h += X.sec('Sett ring rundt svaret.', () => spm2(rng, F.hvor, { fs: 15 }));
    h += X.sec('Tegn bildet du ser i hodet.', () => X.draw('', 200), { grow: true });
  } else {
    h += X.sec('Les en gang. Snu arket, og fortell hva du så. Les igjen.', () => tekst(F.l, { t: F.t, fs: 19, lh: 27 }));
    h += X.sec('Beskriv et annet sted. Bruk ord for farge, størrelse og sted.', () => X.lines(4, { h: 52 }));
    h += X.sec('Les det for en venn. Vennen tegner her.', () => X.draw('', 150), { grow: true });
  }
  X.readAloud('Dette skal være med i tegningen', F.tegn.join('\n'));
  X.note('Teksten har ikke noe bilde, så elevene må lage det selv. To tegninger kan se ulike ut og begge være riktige, så lenge alt som står i teksten, er med. Små ord som «i» og «til» kan også få strek når eleven kan si at de forteller hvor.');
  return h;
}

/* ================================================================ G2-714 on the line, between the lines */
const linjeTegn = (k) => `<svg data-lc-open="1" width="54" height="30" viewBox="0 0 54 30"><path d="M4 8 H50 M4 22 H50" stroke="${T.ink}" stroke-width="2.4" stroke-linecap="round"/><circle cx="27" cy="${k ? 15 : 8}" r="4.6" fill="${T.coral}"/></svg>`;
function reporter({ level, v }, rng) {
  const F = X.nth(B.REPORTER, v), all = F.linja.map((q) => [...q, 0]).concat(F.mellom.map((q) => [...q, 1])); let h = '';
  const forkl = X.row([['på linja: Det står i teksten.', 0], ['mellom linjene: Du må tenke selv.', 1]].map(([s, k]) => X.cream(X.row(linjeTegn(k) + X.small(s), 12), H2, 44, 'padding:0 12px;')).join(''), 10);
  h += X.sec('Les teksten.', () => tekst(F.l, { t: F.t, p: F.p, fs: 19, lh: level === 1 ? 29 : 27, sz: 88, numbers: true }));
  if (level === 1) {
    h += X.sec('Svaret står på linja. Sett ring rundt det, og skriv nummeret på linja.', () => { const pos = X.positions(rng, 3, 3); return F.linja.map((q, i) => X.card(X.row(X.col(X.row(X.num(i) + X.t(q[0], 18), 8) + `<div style="padding-left:28px">${wpick(rng, q[1], [q[2], q[3]], pos[i], { fs: 17, h: 32, calc: 'spm:' + q[0] })}</div>`, 5) + X.row(X.small('linje') + X.ans(q[4], { w: 42, h: 38, calc: 'linje:' + q[0] }), 8), 10, 'width:100%;justify-content:space-between'), W, 73, 'padding:0 14px;')).join(''); }, { gap: 6 });
    const m = F.mellom[0]; h += X.sec('Svaret står mellom linjene. Hva tror du?', () => spm(rng, [m], { calc: 'spm' }));
  } else if (level === 2) {
    const it = X.unpat(rng, [F.linja[(v) % 3], F.linja[(v + 1) % 3], F.mellom[0], F.mellom[1]], (q) => F.mellom.includes(q)), pos = X.positions(rng, 4, 3);
    h += X.sec('Hvor finner du svaret? Sett ring rundt svaret og riktig tegn.', () => forkl + it.map((q, i) => { const k = F.mellom.includes(q) ? 1 : 0; return X.card(X.row(X.col(X.row(X.num(i) + X.t(q[0], 17), 8) + `<div style="padding-left:28px">${wpick(rng, q[1], [q[2], q[3]], pos[i], { fs: 15, h: 31, pad: 7, gap: 5, calc: 'spm:' + q[0] })}</div>`, 4) + X.pick([{ html: linjeTegn(0), text: 'på linja' }, { html: linjeTegn(1), text: 'mellom linjene' }], k, { h: 38, minW: 56, pad: 1, gap: 4, cls: 'no-pos', calc: 'hvorsvar:' + q[0] }), 6, 'width:100%;justify-content:space-between'), W, 74, 'padding:0 10px;'); }).join(''), { gap: 6 });
  } else {
    h += X.sec('Svaret står ikke rett ut. Skriv det, og skriv linja som hjelper deg.', () => F.mellom.map((q, i) => X.card(X.col(X.row(X.num(i) + X.t(q[0], 19), 8) + X.row(X.open(q[1] + ' (egne ord)', X.lines(1, { w: W - 170, h: 50 }), 'svar:' + q[0]) + X.small('linje') + X.ans(q[4], { w: 42, h: 38, calc: 'linje:' + q[0], ...(q[5] ? { keyText: q[5] } : {}) }), 8), 3), W, 88, 'padding:0 14px;')).join(''));
    h += X.sec(F.ny, () => X.lines(1, { h: 50 }));
    h += X.sec('Lag et spørsmål til teksten. Still det til en annen.', () => X.lines(1, { h: 52 }));
  }
  X.note('«På linja» vil si at svaret står i teksten. «Mellom linjene» vil si at vi legger sammen det som står, og det vi vet fra før. Be alltid eleven vise linja som hjalp. Også en linje ved siden av kan være riktig når eleven kan forklare det.');
  return h;
}

/* ================================================================ G2-715 tell it in three sentences */
const TRE = ['Hvem er med, og hva vil de?', 'Hva blir vanskelig?', 'Hvordan går det?'];
function kort({ level, v }, rng) {
  const F = X.nth(B.KORT, v); let h = X.sec('Les fortellingen.', () => tekst(F.l, { t: F.t, p: F.p, sz: 88, lh: level === 2 ? 26 : 28 }));
  if (level === 1) {
    h += X.sec('Hvilken setning svarer på spørsmålet? Skriv 1, 2 eller 3.', () => X.row(TRE.map((s, i) => X.cream(X.row(`<span class="no-t" data-dk-box style="font-size:20px;line-height:25px;color:${T.teal}">${i + 1}</span>` + X.p(s, third - 50, 16, { lh: 20 }), 8), third, 56, 'padding:0 10px;')).join(''), 8) + nummer(rng, F.tre, 'tre', { h: 48 }), { gap: 8 });
    h += X.sec('Fortell til en annen med de tre setningene. Tegn det viktigste.', () => X.draw('', 130), { grow: true });
  } else if (level === 2) {
    h += X.sec('Skriv 1, 2 og 3 i riktig rekkefølge.', () => nummer(rng, F.tre, 'tre', { h: 46 }));
    h += X.sec('Hvilken setning sier det viktigste i hele fortellingen? Sett ring rundt den.', () => valg(rng, F.best[0], F.best.slice(1), (v + 2) % 3, { calc: 'best:' + F.t, fs: 16, h: 32, gap: 4 }));
  } else {
    h += X.sec('Fortell det viktigste med tre setninger.', () => TRE.map((s, i) => { X.pushKey(`${X.page().sec}${'abc'[i]}`, F.tre[i] + ' (egne ord)'); return X.t(s, 18, { style: `color:${T.teal}` }) + X.lines(i === 1 ? 2 : 1, { h: 52 }); }).join(''), { gap: 3 });
    h += X.sec('Finn på en ny overskrift som passer.', () => X.lines(1, { h: 52 }));
  }
  X.note('Tenk på en lasso: Vi fanger bare det viktigste. En detalj kan være morsom uten å være viktig. Prøv å ta bort en setning: Forstår vi fortellingen likevel?');
  return h;
}

/* ================================================================ G2-654 reading in pairs */
const REGEL = [['Vi sitter ved siden av hverandre.', 'Vi ser begge på arket.'], ['Den ene leser, den andre følger med.', 'Vi peker under linja.'], ['Vi venter litt før vi hjelper.', 'Vennen får tid til å prøve.'], ['Vi sier noe som var bra.', 'Vi sier det vennlig.']];
function makkere({ level, v }, rng) {
  const F = X.nth(B.PAR, v), ab = (i) => (level === 1 ? Math.floor(i / 2) % 2 : i % 2); let h = '';
  const mrk = (k) => `<span class="no-t" data-dk-box style="font-size:16px;line-height:24px;width:26px;height:24px;text-align:center;border-radius:12px;background:${k ? T.coral : T.teal};color:#FFFFFF">${k ? 'B' : 'A'}</span>`;
  const linjer = () => X.cream(X.col(`<span class="no-t" data-dk-box data-no-read="1" data-no-title="1" style="font-size:21px;line-height:30px;color:${T.teal}">${esc(F.t)}</span>` + F.l.map((s, i) => X.row((level === 3 ? '' : mrk(ab(i))) + X.t(s, 20, { style: 'line-height:31px' }), 10)).join(''), 0), W, F.l.length * 31 + 52, 'padding:0 18px;', ' data-no-text="1"');
  if (level === 1) {
    h += X.sec('Slik leser vi sammen. Pek på hver regel.', () => X.grid(REGEL.map(([a, b], i) => X.cream(X.row(X.shape(i + 3, 26, T.coral) + X.col(X.small(a, H2 - 62, 'font-weight:800') + X.small(b, H2 - 62), 0), 10), H2, 56, 'padding:0 12px;')), 2, 6));
    h += X.sec('Les to linjer hver, og bytt. En er A, og en er B.', linjer);
    h += X.sec('Bytt: Den som var A, er nå B. Fargelegg når dere er ferdige.', () => sjekk(['Vi har lest en gang.', 'Vi har byttet og lest igjen.', 'Det gikk lettere.'], 48));
  } else if (level === 2) {
    h += X.sec('Les annenhver linje. En er A, og en er B.', linjer);
    h += X.sec('Bytt, og les igjen. Skriv to ord dere må øve på.', () => X.row(X.lines(1, { w: H2, h: 54 }) + X.lines(1, { w: H2, h: 54 }), 10));
    h += X.sec('Snakk sammen. Skriv et svar.', () => X.t(F.h[0], 19) + X.lines(2, { h: 52 }), { gap: 4 });
  } else {
    h += X.sec('Del teksten i to: A leser først, og B leser resten. Sett en strek der dere bytter.', linjer);
    h += X.sec('Lytt til vennen din. Skriv noe som var bra.', () => start('Det var bra at du', { h: 54 }) + X.lines(1, { h: 54 }), { gap: 3 });
    h += X.sec('Snakk sammen. Skriv svaret dere ble enige om.', () => X.t(F.h[1], 19) + X.lines(2, { h: 52 }), { gap: 4 });
  }
  X.note('Sett sammen to som er trygge på hverandre. Ingen teller ord eller tar tiden: Målet er at teksten henger sammen. Når vennen stopper, venter vi, sier den første lyden, og først da hele ordet.');
  return h;
}

/* ================================================================ G2-889 two versions of a tale */
function toeventyr({ level, v }, rng) {
  const E = K.EVENTYR[(v + 1) % 2], A = E.a, C = E.b, rot = X.rot(E.ulikt, v - 1), pp = (F, lab) => X.card(X.col(X.t(lab, 17, { read: false, style: `color:${T.coral}` }) + [F.slice(0, 5), F.slice(5)].map((q) => X.p(q.join(' '), H2 - 30, 17, { lh: 23 })).join(''), 5), H2, 324, 'padding:8px 14px;align-items:flex-start;', ' data-no-text="1"'); let h = '';
  h += X.sec('Les begge. Det er samme eventyr, men ikke alt er likt.', () => X.row(pp(A, 'Slik forteller Ruth') + pp(C, 'Slik forteller Mons'), 10));
  if (level === 1) {
    h += X.sec('Hvem forteller det slik? Sett ring rundt navnet.', () => { const it = X.unpat(rng, rot.slice(0, 3).map((u, i) => (i + v) % 2 ? [u[1], 'Ruth'] : [u[2], 'Mons']), (x) => x[1] === 'Ruth'); return it.map(([s, r], i) => rowCard(i, `<div style="width:440px">${X.p(s, 440, 18, { lh: 23 })}</div>` + X.pick(['Ruth', 'Mons'], r === 'Ruth' ? 0 : 1, { fs: 18, h: 36, calc: 'versjon:' + s }), 46)).join(''); }, { gap: 5 });
    h += X.sec('Tegn det som er likt i begge.', () => X.draw('', 84), { grow: true });
  } else if (level === 2) {
    h += X.sec('Hva er ulikt? Skriv det som mangler.', () => X.row(['', 'Ruth', 'Mons'].map((s, i) => `<div style="width:${i ? 230 : 195}px">${X.t(s || ' ', 18, { read: false, style: `color:${T.coral}` })}</div>`).join(''), 10) + rot.slice(0, 3).map((u, i) => X.row(X.num(i) + `<div style="width:167px">${X.p(u[0], 167, 17, { lh: 21 })}</div>` + X.open(u[3], X.lines(1, { w: 230, h: 48 }), 'ulikt') + X.open(u[4], X.lines(1, { w: 230, h: 48 }), 'ulikt'), 10)).join(''), { gap: 5 });
    h += X.sec('Hva er likt i begge? Sett ring rundt det som stemmer.', () => X.card(X.multi(X.unpat(rng, X.rot(E.likt, v).slice(0, 2).map((s) => ({ text: s, right: true })).concat(X.rot(E.ikkelikt, v).slice(0, 1).map((s) => ({ text: s, right: false }))), (c) => c.right), { h: 32, fs: 16, pad: 9, gap: 6, calc: 'likt' }), W, 54, 'padding:4px 12px;'));
  } else {
    h += X.sec('Hvem forteller best? Fargelegg ringen, og skriv hvorfor.', () => X.row(['Ruth', 'Mons'].map((s) => X.cream(X.row(D.ring(26) + X.t(s, 18), 8), 106, 46, 'justify-content:center;')).join('') + D.linje('fordi', { w: W - 232, lw: 52, h: 54 }), 10));
    h += X.sec(`Fortell denne delen på din egen måte: ${E.deler[(v - 1) % 5]}.`, () => X.lines(4, { h: 53 }));
  }
  X.note('Folkeeventyr ble fortalt muntlig lenge før de ble skrevet ned. Derfor finnes de i mange versjoner. Begge tekstene er fritt gjenfortalt etter «' + E.k + '» hos Asbjørnsen og Moe. Forskjeller er ikke feil: Fortelleren velger.');
  return h;
}

/* ================================================================ G2-982 playing a character with the voice */
const SK = [['høy', 'lav'], ['rask', 'langsom'], ['lys', 'mørk']];
function rolle({ level, v }, rng) {
  const R = K.ROLLE, it = step(R, v, 4, 1, 'ro'); let h = '';
  const hvem = { troll: 'trollet', Askeladden: 'Askeladden', rev: 'reven', mus: 'musa', bjørn: 'bjørnen', due: 'dua', katt: 'katten', geit: 'geita' };
  if (level === 1) {
    h += X.sec('Hvem sier det? Les replikken, og sett ring rundt navnet.', () => { const pos = X.positions(rng, 4, 3); return it.map((r, i) => X.card(X.col(X.row(X.num(i) + X.t(r.s, 19), 8) + `<div style="padding-left:28px">${wpick(rng, hvem[r.h], r.x.map((x) => hvem[x]), pos[i], { fs: 17, h: 32, calc: 'replikk:' + r.s })}</div>`, 5), W, 78, 'padding:0 12px;')).join(''); }, { gap: 6 });
    h += X.sec('Si replikkene slik du tror figuren snakker. Fargelegg når du har prøvd.', () => sjekk(['høyt og lavt', 'raskt og sakte', 'med lys og mørk stemme'], 50));
    h += X.sec('Hvordan står og går figuren? Tegn en av dem.', () => X.draw('', 150), { grow: true });
  } else if (level === 2) {
    h += X.sec('Les replikken. Hvordan er stemmen? Sett ring rundt ett ord i hvert par.', () => it.slice(0, 3).map((r, i) => { const w = r.v; return X.card(X.col(X.row(X.num(i) + X.t(`${hvem[r.h][0].toUpperCase() + hvem[r.h].slice(1)}:`, 18, { style: `color:${T.teal}` }) + X.t(r.s, 19), 8) + X.row(SK.map((p, k) => X.open(p[w[k]], X.row(p.map((s) => X.cream(X.t(s, 16), 88, 32, 'justify-content:center;')).join(''), 5), 'stemme')).join(''), 14, 'padding-left:28px'), 6), W, 88, 'padding:0 12px;'); }).join(''), { gap: 6 });
    h += X.sec('Hva gjør kroppen? Skriv ett ord til hver figur.', () => X.grid(it.slice(0, 3).map((r) => X.card(X.col(X.t(hvem[r.h], 19) + X.lines(1, { w: third - 26, h: 50 }), 4), third, 92, 'padding:0 12px;')), 3, 8) + X.small('For eksempel: lister seg, tramper, bøyer seg, strekker hals.'), { gap: 5 });
    h += X.sec('Spill to og to: Den ene sier replikken, den andre gjetter hvem det er.', () => sjekk(['Jeg har spilt.', 'Jeg har gjettet.'], 48));
  } else {
    const r = it[0], q = it[1];
    h += X.sec('Hva svarer den andre? Skriv replikker.', () => X.col(X.row(X.t(`${hvem[r.h]}:`, 18, { style: `color:${T.teal}` }) + X.t(r.s, 19), 8) + linje(`${hvem[q.h]}:`, { lw: 120, h: 54 }) + linje(`${hvem[r.h]}:`, { lw: 120, h: 54 }) + linje(`${hvem[q.h]}:`, { lw: 120, h: 54 }), 4));
    h += X.sec('Hvordan skal det sies? Skriv det over replikkene med små ord: høyt, sakte, hviskende.', () => X.cream(['høyt', 'lavt', 'sakte', 'raskt', 'hviskende', 'ertende'].map((s) => X.t(s, 18)).join(''), W, 44, 'justify-content:space-around;'));
    h += X.sec('Tegn scenen: Hvem står hvor?', () => X.draw('', 170), { grow: true });
    h += X.sec('Vis den for noen. Hva likte de?', () => X.lines(1, { h: 52 }));
  }
  X.note('Fasiten for stemmen er et forslag. En snill bjørn kan ha lys stemme, og et trist troll kan snakke sakte. Det viktige er at eleven velger med vilje og kan si hvorfor. Ingen må spille foran alle.');
  return h;
}

/* ================================================================ G2-663 the library */
const HYL = [['skjønnlitteratur', 'fortellinger'], ['fakta', 'bøker om virkeligheten'], ['tegneserier', 'bilder og bobler']];
/** the cover of a comic: two panels with a figure and a speech bubble */
const RUTER = `<svg width="76" height="50" viewBox="0 0 76 50" style="position:absolute;right:5px;top:5px"><g fill="#FFFFFF" stroke="${T.ink}" stroke-width="2" stroke-linejoin="round"><rect x="1.5" y="1.5" width="34" height="47"/><rect x="40.5" y="1.5" width="34" height="47"/><path d="M6 6 H31 V17 H21 L17 23 L16 17 H6 Z"/><path d="M45 6 H70 V17 H63 L62 23 L58 17 H45 Z"/><circle cx="13" cy="32" r="5"/><path d="M6 47 Q13 32 20 47"/><circle cx="63" cy="32" r="5"/><path d="M56 47 Q63 32 70 47"/></g><path d="M10 11.5 H27 M49 11.5 H66" stroke="${T.ink}" stroke-width="2"/></svg>`;
function bibliotek({ level, v }, rng) {
  const BK = step(K.BOKER, v, 4, 3, 'bk'), rygg = (b, w = 118) => `<div data-dk-box style="width:${w}px;height:98px;box-sizing:border-box;border:2px solid ${T.ink};border-left-width:9px;border-left-color:${T.teal};border-radius:4px;background:#FFFFFF;padding:6px ${b[2] === 'tegneserier' ? 84 : 6}px 6px 6px;display:flex;position:relative;flex-direction:column;justify-content:space-between">${b[2] === 'tegneserier' ? RUTER : ''}<div class="no-p" data-dk-box data-c3-fit="1" data-no-read="1" style="font-size:15px;line-height:18px">${esc(b[0])}</div><div class="no-small" data-dk-box>${esc(b[1])}</div></div>`; let h = '';
  if (level === 1) {
    h += X.sec('Hva er på biblioteket? Les skiltene.', () => X.row(K.HYLLER.map(([a, b]) => X.cream(X.col(X.t(a, 18, { style: `color:${T.teal}` }) + X.small(b, third - 26, 'text-align:center'), 2, 'align-items:center'), third, 66, 'justify-content:center;')).join(''), 8));
    h += X.sec('Hvilken hylle hører boka til? Sett ring rundt.', () => { const it = X.unpat(rng, BK, (b) => b[2] === 'fakta'); return it.map((b, i) => rowCard(i, rygg(b, 230).replace('height:98px', 'height:76px') + X.pick(['fortellinger', 'fakta', 'tegneserier'], K.SLAG.indexOf(b[2]), { fs: 17, h: 36, calc: 'hylle:' + b[0] }), 84, W, 'justify-content:space-between')).join(''); }, { gap: 6 });
    h += X.sec('Hvilken bok vil du låne? Tegn forsiden.', () => X.draw('', 100), { grow: true });
  } else if (level === 2) {
    const f = X.rot(X.deal(K.BOKER.filter((b) => b[2] === 'fortellinger'), 99, 1, 'f'), v - 1).slice(0, 4), ord = f.slice().sort((a, b) => a[1].split(' ').pop().localeCompare(b[1].split(' ').pop(), 'no'));
    h += X.sec('Fortellinger står etter etternavnet til forfatteren. Skriv 1, 2, 3 og 4.', () => X.row((f.every((b, i) => b === ord[i]) ? X.rot(f, 1) : f).map((b) => X.card(X.col(rygg(b, 138) + X.ans(ord.indexOf(b) + 1, { w: 42, h: 38, calc: 'alfabet:' + b[1] }), 6, 'align-items:center'), (W - 24) / 4, 160, 'justify-content:center;')).join(''), 8));
    h += X.sec('Hvor leter du? Sett ring rundt hylla.', () => { const q = step(K.LETER, v, 4, 2, 'le'), pos = X.positions(rng, 4, 3); return q.map(([s, r, x], i) => rowCard(i, `<div style="width:330px">${X.p(s, 330, 17, { lh: 21 })}</div>` + wpick(rng, r, x, pos[i], { fs: 15, h: 34, pad: 8, gap: 6, calc: 'leter:' + s }), 50)).join(''); }, { gap: 5 });
    h += X.sec('Skriv en bok du har lånt eller vil låne.', () => linje('Tittel', { lw: 90 }) + linje('Forfatter', { lw: 90 }), { gap: 3 });
  } else {
    h += X.sec('Gå på jakt i biblioteket. Finn bøkene, og skriv tittelen.', () => K.JAKT.map((_, i) => X.rot(K.JAKT, v - 1)[i]).slice(0, 4).map((s, i) => X.card(X.col(X.row(X.num(i) + X.t(s, 18), 8) + X.lines(1, { w: W - 34, h: 48 }), 2), W, 84, 'padding:0 14px;')).join(''), { gap: 6 });
    h += X.sec('Velg en av bøkene. Skriv hvorfor noen bør låne den.', () => start('Lån denne boka fordi', { h: 54 }) + X.lines(2, { h: 54 }), { gap: 3 });
    h += X.sec('Hva spør du bibliotekaren om? Skriv et spørsmål.', () => X.lines(1, { h: 54 }));
  }
  X.note('De fleste bibliotek setter fortellinger etter etternavnet til forfatteren og faktabøker etter emne. Mange har egne hyller for tegneserier, bøker på nynorsk og bøker på andre språk. Hyllene kan stå annerledes hos dere: Spør på biblioteket. Bøkene på arket er funnet på.');
  return h;
}

/* ================================================================ G2-665 the reading diary */
const tommel = (d, s = 44) => `<svg data-lc-open="1" width="${s}" height="${s}" viewBox="0 0 44 44"><g transform="rotate(${d} 22 22)" fill="#FFFFFF" stroke="${T.ink}" stroke-width="2.2" stroke-linejoin="round"><path d="M14 20 L20 6 C24 5 26 9 24 13 L23 18 H34 C37 18 38 21 36 23 C38 25 37 28 35 29 C36 31 35 34 32 34 C32 37 30 38 28 38 H18 L14 36 Z"/><path d="M6 19 H14 V37 H6 Z"/></g></svg>`;
function dagbok({ level, v }, rng) {
  const E = X.nth(K.DAGBOK, v), rute = (o = {}) => X.card(X.col(X.row(linje('Dato', { w: 250, lw: 50, h: 46 }) + linje('Bok', { w: W - 290, lw: 44, h: 46 }), 10) + X.row(linje('Fra side', { w: 210, lw: 74, h: 46 }) + linje('til side', { w: 200, lw: 66, h: 46 }) + X.row([0, 90, 180].map((d) => tommel(d, 40)).join(''), 14), 14) + (o.s ? X.row(`<div style="width:${o.w}px">${X.t(o.s, 18)}</div>` + X.lines(1, { w: W - 40 - o.w, h: 48 }), 8) : ''), 4), W, o.s ? 158 : 108, 'padding:4px 12px;'); let h = '';
  const m = X.cream(X.col(X.row(X.t(E.d, 18) + X.t(`Bok: ${E.b}`, 18), 40) + X.row(X.t(`Fra side ${E.f} til side ${E.t}`, 18) + tommel(E.k, 38), 40) + X.p(E.s, W - 40, 18, { lh: 24 }), 4), W, 112, 'padding:0 16px;');
  h += X.sec(`Slik har ${E.n} skrevet. Les.`, () => m);
  if (level === 1) {
    h += X.sec('Hva står i leseloggen? Sett ring rundt svaret.', () => spm2(rng, [['Hvilken side begynner det på?', String(E.f), String(E.t), String(E.f + 10)], [`Hva synes ${E.n} om boka?`, ...E.syn]], { n: 3 }));
    h += X.sec('Skriv i din egen leselogg når du har lest.', () => rute(), { gap: 8 });
    h += X.sec('Tegn noe du husker fra boka.', () => X.draw('', 110), { grow: true });
  } else if (level === 2) {
    h += X.sec('Skriv i din egen leselogg tre dager. Fyll ut setningen.', () => rute({ s: 'Jeg likte', w: 90 }) + rute({ s: 'Jeg lurer på', w: 116 }) + rute({ s: 'Det rareste var', w: 142 }), { gap: 8 });
  } else {
    h += X.sec('Skriv i din egen leselogg når du har lest.', () => rute({ s: 'I dag skjedde det at', w: 180 }));
    h += X.sec('Velg en av personene i boka. Skriv et spørsmål til henne eller ham.', () => X.lines(2, { h: 54 }));
    h += X.sec('Når boka er ferdig: Hvem bør lese den, og hvorfor?', () => X.lines(3, { h: 54 }));
  }
  X.note('Tommelen viser hva eleven synes: opp, til siden eller ned. Det er lov å la være å like en bok, og det er lov å bytte. Hvor mange sider eleven leser, er ikke viktig; leseloggen skal vise at eleven leser litt hver dag. Boka i eksempelet er funnet på.');
  return h;
}

const PAGES = {
  'G2-710': { fn: buer, mode: 'buer', short: 'les i buer', stage: 13, aim: ['', 'Eleven leser ord som hører sammen, i én bue i stedet for ett og ett ord.', 'Eleven finner selv ut hvilke ord som hører sammen, og leser dem i én bue.', 'Eleven deler en tekst i meningsfulle deler og leser den med flyt.'], hint: 'Les en linje først på to måter: hakkete og i buer. Hva er lettest å forstå?' },
  'G2-711': { fn: spaa, mode: 'spaa', short: 'spå hva som skjer', stage: 13, aim: 'Eleven bruker spor i teksten til å tenke ut hva som kan skje, og ser etterpå om det stemte.', hint: 'Spør alltid: Hva i teksten fikk deg til å tro det?' },
  'G2-712': { fn: oppklare, mode: 'oppklare', short: 'oppklar vanskelige ord', stage: 13, aim: 'Eleven stopper ved et ukjent ord og finner ut hva det betyr ved hjelp av teksten rundt.', hint: 'Lag en ordvegg med ordene klassen har oppklart, med tegning og forklaring.' },
  'G2-713': { fn: maler, mode: 'maler', short: 'lag bilder i hodet', stage: 13, aim: 'Eleven lager et bilde i hodet av det den leser, og viser det med en tegning.', hint: 'Les teksten høyt én gang mens elevene har øynene igjen.' },
  'G2-714': { fn: reporter, mode: 'reporter', short: 'på linja og mellom linjene', stage: 13, aim: 'Eleven finner svar som står i teksten, og svar den må tenke seg til.', hint: 'Begynn med linjene: Be eleven legge fingeren på linja som hjelper.' },
  'G2-715': { fn: kort, mode: 'kort', short: 'fortell det viktigste', stage: 13, aim: 'Eleven skiller det viktigste i en fortelling fra det som er mindre viktig, og forteller det kort.', hint: 'La elevene fortelle på tre fingre: hvem, hva og hvordan det gikk.' },
  'G2-654': { fn: makkere, mode: 'makkere', short: 'les i par', stage: 13, aim: 'Eleven leser høyt sammen med en annen, hjelper vennlig og leser teksten om igjen til den går lettere.', hint: 'Vis først med en elev hvordan man venter litt før man hjelper.' },
  'G2-889': { fn: toeventyr, mode: 'toeventyr', short: 'samme eventyr på to måter', stage: 15, aim: 'Eleven sammenligner to versjoner av et eventyr og sier hva som er likt, og hva som er ulikt.', hint: 'Les begge tekstene høyt først, med hver sin stemme.' },
  'G2-982': { fn: rolle, mode: 'rolle', short: 'vær en figur med stemme og kropp', stage: 15, aim: 'Eleven bruker stemme og kropp til å vise hvem en figur er.', hint: 'Si den samme setningen som mus og som troll. Hva forandret seg?' },
  'G2-663': { fn: bibliotek, mode: 'bibliotek2', short: 'finn fram på biblioteket', stage: 15, aim: 'Eleven vet hvordan bøkene er ordnet på biblioteket, og finner en bok den vil lese.', hint: 'Bruk arket den dagen dere skal på biblioteket.' },
  'G2-665': { fn: dagbok, mode: 'dagbok', short: 'leseloggen min', stage: 15, aim: 'Eleven skriver kort om det den leser: når, hvilken bok, hvor langt og hva den synes.', hint: 'Skriv den første dagen sammen på tavla om en bok dere leser høyt.' },
};
for (const k in PAGES) { const a = PAGES[k].aim; if (Array.isArray(a)) PAGES[k].aim = (l) => a[l]; }
module.exports = { PAGES, build: D.builder(PAGES) };
