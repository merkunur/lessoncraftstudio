/**
 * _da-lit-3-sider-g.js: Danish 3. klasse pages of the units »Tale og lytte« and »Ordkundskab« (Batch da-lit-3, 2026-12-28).
 */
'use strict';
const D = require('./_da-lit-3-deler.js');
const { X, W, T, H2 } = D;
const B = require('../../../data/literacy/da-lit-3-tale.js'), { FAKTA } = require('../../../data/literacy/da-lit-3-fakta.js');
const EGNE = 'Eleven skriver selv.';
const n = (bank, level, v, k, salt, o = {}) => D.velg(bank, level, v, k, salt, { fritt: true, ...o });
const i5 = (v) => (v - 1) % 5, tx = (list, level, v, s = 0) => list[(i5(v) + (level - 1) * 2 + s) % list.length];
const lige = (rng, bank, key, level, v, ks, salt) => X.unpat(rng, Object.keys(ks).flatMap((x) => n(bank.filter((b) => String(key(b)) === x), level, v, ks[x], salt + x)), (b) => (Object.keys(ks).length === 2 ? String(key(b)) === Object.keys(ks)[0] : String(key(b))));
const rest = (bank, v, k, salt) => { const b = n(bank, 1, v, k, salt); return bank.filter((x) => !b.includes(x)); };
const stor = (s) => s[0].toUpperCase() + s.slice(1);
const frit = (list, o = {}) => D.K(X.multi(list.map((t) => ({ text: t, right: false })), { fs: o.fs || 16, h: 33, pad: 10, gap: 7, justify: 'flex-start', calc: 'fri', keyText: 'Eleven vælger selv.' }), W, 48, 'padding:7px 12px;');

/* ---------------------------------------------------------------- opinions and talks */
function mening({ level, v }, rng) {
  let h = '';
  if (level === 1) {
    h += X.sec('Hvilken begrundelse passer til meningen?', () => D.regel('En *begrundelse* fortæller, hvorfor man mener noget. Den skal give de andre noget at tænke over.', { fs: 16 }) + D.spm(rng, X.rot(B.MENING, i5(v) * 5).slice(0, 3).map((x) => [x[0], x[1], x[2]]), { calc: 'grund', under: true }));
    h += X.sec('Hvad mener du? Skriv en mening og en begrundelse.', () => D.apen(EGNE, D.start('Jeg mener, at') + D.start('fordi')));
  } else if (level === 2) {
    const L = X.rot(B.MENING, i5(v) * 5 + 3).slice(0, 3);
    h += X.sec('Skriv en begrundelse for og en begrundelse imod.', () => L.map((x) => D.boks(x[0], { fs: 18 }) + D.apen(`for eksempel: For: ${x[1]}. Imod: ${x[3]}.`, D.linje('For:', { lw: 60 }) + D.linje('Imod:', { lw: 60 }))).join(''));
    h += X.sec('Vælg en af de tre. Hvad mener du selv?', () => D.apen(EGNE, D.start('Jeg mener, at') + D.start('fordi')));
  } else {
    const L = X.rot(B.MENING, i5(v) * 5 + 6).slice(0, 3);
    h += X.sec('Vælg en mening, du er enig eller uenig i. Sæt ring om den.', () => frit(L.map((x) => x[0])));
    h += X.sec('Gør dig klar til at sige det højt. Skriv stikord.', () => X.grid([['Det mener jeg', 1], ['Den bedste begrundelse', 1], ['Et eksempel', 1], ['Det vil andre måske sige', 1]].map(([s, k]) => D.plan(s, k, H2, { k: 'Eleven skriver stikord.' })), 2, 8));
    h += X.sec('Sig det for en makker. Hvad svarede din makker? Skriv det.', () => D.apen(EGNE, X.lines(2)));
    h += X.sec('Mener du stadig det samme? Skriv hvorfor.', () => D.apen(EGNE, X.lines(2)));
  }
  X.note('Man må gerne være uenig. En god begrundelse kan andre forstå, også selv om de mener noget andet.');
  return h;
}
const SLAG = ['spørger', 'siger sin mening', 'bygger videre'];
function samtale({ level, v }, rng) {
  let h = '';
  if (level === 1) {
    h += X.sec('Hvad gør den, der taler?', () => D.gruppe(rng, lige(rng, B.SAMTALE, (x) => x[1], 1, v, { 0: v % 2 ? 2 : 1, 1: v % 2 ? 2 : 2, 2: v % 2 ? 1 : 2 }, 'sa').map((x) => [`»${x[0]}«`, x[1]]), SLAG, { calc: 'samtale', fast: true, fs: 15, qs: 16 }));
    h += X.sec('Hvilken af sætningerne vil du øve dig på at bruge? Hvornår kan du bruge den?', () => D.apen(EGNE, X.lines(3)));
  } else if (level === 2) {
    const g = tx(B.GRUPPE, 1, v), navn = g.s.filter((x) => x[1] === null).map((x) => x[0]), O = D.bland(rng, [g.sv[0], g.andre, g.sv[1]]);
    h += X.sec(`Gruppen taler om: ${g.e} Hvad siger ${navn.join(' og ')}? Skriv bogstavet.`, () => { let k = 0; return X.col(O.map((s, i) => D.C(X.row(`<span class="no-t" data-dk-box data-no-lab="${'ABC'[i]}" data-no-txt="${D.esc(s)}" style="font-size:18px;color:${T.teal};width:18px">${'ABC'[i]}</span>` + X.p(s, W - 70, 17, { lh: 22 }), 9), W, 40, 'padding:3px 12px;')).join('') + g.s.map(([a, s], i) => { const w = `<div style="width:80px">${X.t(a + ':', 17, { style: `color:${T.teal}` })}</div>`; if (s) return D.K(X.row(w + X.p(`»${s}«`, W - 130, 17, { lh: 22 }), 8), W, 42, 'padding:3px 12px;'); const r = g.sv[k], nr = X.num(k); k++; return D.K(X.row(nr + w + X.ans('ABC'[O.indexOf(r)], { w: 44, h: 34, calc: `koble:${a}=>${r}` }), 8), W, 44, 'padding:3px 12px;'); }).join(''), 6); });
    h += X.sec('En sætning bliver til overs. Hvorfor passer den ikke ind i samtalen?', () => D.apen('for eksempel: Den handler om noget helt andet.', X.lines(1)));
    h += X.sec('Hvad vil du selv sige i gruppen? Byg videre på en andens idé.', () => D.apen(EGNE, X.lines(2)));
  } else {
    h += X.sec('Tal sammen i en gruppe. Vælg et emne.', () => frit(X.rot(B.GRUPPE.map((g) => g.e), i5(v) + 2).slice(0, 2)));
    h += X.sec('Sæt en streg, hver gang en i gruppen gør det her.', () => D.tabell(['', 'Streger'], [['Spørger en anden'], ['Siger sin mening og begrunder den'], ['Bygger videre på en andens idé'], ['Får en, der er stille, med']].map(([a]) => [a, { k: 'Gruppen tæller.', c: 'taelle' }]), [330, 340], { fs: 17 }));
    h += X.sec('Hvad blev I enige om?', () => D.apen(EGNE, X.lines(2)));
    h += X.sec('Hvad gik godt i samtalen? Hvad vil I øve?', () => D.apen(EGNE, X.lines(2)));
  }
  X.note('Lad en gruppe vise samtalen for klassen. Resten lytter efter: Hvem spurgte? Hvem byggede videre?');
  return h;
}
function lytAktivt({ level, v }, rng) {
  let h = '';
  if (level === 1) {
    h += X.sec('Hvilket svar viser, at du har lyttet?', () => D.spm(rng, n(B.LYTTER, 1, v, 3, 'ly').map((x) => [`»${x[0]}«`, x[1], x[2]]), { calc: 'lytter', under: true }));
    h += X.sec('Fortæl en makker om din morgen. Hvad sagde din makker, du havde fortalt?', () => D.apen(EGNE, X.lines(2)));
  } else if (level === 2) {
    h += X.sec('Vis, at du har lyttet. Sig det samme med dine egne ord.', () => X.col([...n(B.LYTTER, 1, v + 1, 3, 'ly'), n(B.LYTTER, 1, v + 2, 3, 'ly')[0]].map((x, i) => D.K(X.col(X.row(X.num(i) + X.p(`»${x[0]}«`, W - 60, 17, { lh: 22 }), 8) + D.apen(`for eksempel: ${x[1]}`, X.row(`<div style="width:140px">${X.t('Så du mener, at', 17)}</div>` + X.lines(1, { w: W - 175, h: 46 }), 6)), 3), W, 90, 'padding:6px 12px;')).join(''), 7));
    h += X.sec('Vælg en af dem. Hvad kan du spørge om bagefter?', () => D.apen('for eksempel: Hvorfor er det sådan?', X.lines(1)));
    h += X.sec('Hvorfor er det godt at gentage, hvad den anden har sagt?', () => D.apen('for eksempel: Så opdager man, om man har forstået det rigtigt.', X.lines(2)));
  } else {
    h += X.sec('Læs, hvordan I gør.', () => D.regel('1. Den ene fortæller i et minut. Den anden lytter og siger ikke noget.\n2. Den anden genfortæller: »Så du siger, at …«\n3. Den første svarer: »Ja, det passer« eller »Nej, jeg mente …«\n4. Byt.', { fs: 16, lh: 24 }));
    h += X.sec('Vælg, hvad du vil fortælle om.', () => frit(X.rot(['noget, jeg har lavet i weekenden', 'en god leg', 'noget, der var svært', 'et dyr, jeg har mødt', 'noget, jeg glæder mig til', 'den bedste mad'], i5(v)).slice(0, 3)));
    h += X.sec('Skriv stikord, mens din makker taler.', () => D.apen('Eleven skriver stikord.', X.lines(3)));
    h += X.sec('Fik du det hele med? Hvad glemte du, eller hvad misforstod du?', () => D.apen(EGNE, X.lines(2)));
    h += X.sec('Hvordan kunne du se eller høre, at din makker lyttede?', () => D.apen(EGNE, X.lines(1)));
  }
  X.note('Man kan lytte godt på flere måder. Nogle ser på den, der taler, andre ser ned og hører bedre på den måde.');
  return h;
}
function lyt({ level, v }, rng) {
  let h = ''; const t = tx(B.LYT, level, v);
  X.readAloud(`Læs teksten »${t.t}« højt i roligt tempo${level === 1 ? ', gerne to gange' : ''}`, t.a);
  if (level === 1) {
    h += X.sec(`Lyt til teksten »${t.t}«. Er sætningen rigtig?`, () => D.stemmer(rng, t.s, { navn: ['ja', 'nej'], calc: 'lyt', h: 46 }));
    h += X.sec('Hvad vil den, der fortæller, gerne sige?', () => D.spm(rng, [['', t.bud, t.nej]], { calc: 'budskab', id: () => t.t, under: true }));
    h += X.sec('Skriv én ting, du vil huske fra teksten.', () => D.apen(EGNE, X.lines(1)));
  } else if (level === 2) {
    h += X.sec(`Lyt til teksten »${t.t}«. Skriv stikord.`, () => X.grid(['Hvem?', 'Hvor?', 'Hvad sker der?', 'Hvordan ender det?'].map((s) => D.plan(s, 2, H2, { k: 'Eleven skriver stikord.' })), 2, 8));
    h += X.sec('Lyt en gang til. Hvad har du glemt? Skriv det til.', () => D.apen('Eleven skriver stikord.', X.lines(2)));
    h += X.sec('Hvad er det vigtigste i teksten? Skriv det i én sætning.', () => D.apen(`for eksempel: ${t.bud}`, X.lines(2)));
  } else {
    h += X.sec(`Lyt til teksten »${t.t}« én gang. Skriv stikord imens.`, () => D.apen('Eleven skriver stikord.', X.lines(3)));
    h += X.sec('Genfortæl teksten. Brug dine stikord.', () => D.apen('Eleven genfortæller.', X.lines(5)));
    h += X.sec('Hvad mener den, der fortæller? Er du enig?', () => D.apen(`for eksempel: ${t.bud}`, X.lines(2)));
  }
  X.note('Teksten står kun på lærerens side. Budskabet er det, man skal tænke over bagefter, ikke det, der sker.');
  return h;
}
/* ---------------------------------------------------------------- the town map: two streets across, two streets down, nine houses */
const GADER = [['Storegade', 'Havnegade', 'Kirkestræde', 'Møllevej'], ['Algade', 'Søndergade', 'Bagerstræde', 'Engvej'], ['Nørregade', 'Strandgade', 'Smedestræde', 'Bakkevej'], ['Østergade', 'Åvej', 'Torvestræde', 'Lindevej'], ['Vestergade', 'Parkgade', 'Skomagerstræde', 'Mosevej']];
const HUSE = ['skolen', 'kirken', 'butikken', 'biblioteket', 'bageren', 'posten', 'stationen', 'museet', 'svømmehallen', 'fodboldbanen'];
const by = (v) => ({ g: GADER[i5(v)], h: X.rot(HUSE.filter((x) => x !== 'posten'), i5(v) * 2) });
function kort(b, H = 300) {
  const cw = (W - 2 * 34) / 3, rh = (H - 2 * 34) / 3, gx = (c) => c * (cw + 34), gy = (r) => r * (rh + 34), F = 'font-family="Nunito,sans-serif" font-weight="800"'; let g = `<rect x="0" y="0" width="${W}" height="${H}" fill="#E4EEDD"/>`;
  for (const r of [1, 2]) g += `<rect x="0" y="${gy(r) - 34}" width="${W}" height="34" fill="#FFFFFF"/>`; for (const c of [1, 2]) g += `<rect x="${gx(c) - 34}" y="0" width="34" height="${H}" fill="#FFFFFF"/>`;
  for (const r of [0, 1]) g += `<text x="${gx(0) + cw / 2}" y="${gy(r + 1) - 11}" text-anchor="middle" ${F} font-size="16" fill="${T.teal}">${b.g[r]}</text>`;
  for (const c of [0, 1]) { const x = gx(c + 1) - 17, y = gy(1) + rh / 2; g += `<text x="${x}" y="${y + 5}" transform="rotate(-90 ${x} ${y})" text-anchor="middle" ${F} font-size="${b.g[2 + c].length > 11 ? 15 : 15}" textLength="${Math.min(rh + 26, b.g[2 + c].length * 8.4)}" lengthAdjust="spacingAndGlyphs" fill="${T.teal}">${b.g[2 + c]}</text>`; }
  for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) { const x = gx(c) + 22, w = cw - 44, y = gy(r) + (r === 0 ? rh - 42 : r === 1 ? rh - 42 : 0), top = r === 2; g += `<rect x="${x}" y="${y}" width="${w}" height="42" rx="6" fill="#FBF3DF" stroke="${T.ink}" stroke-width="2"/><text x="${x + w / 2}" y="${y + 27}" text-anchor="middle" ${F} font-size="16" fill="${T.ink}">${b.h[r * 3 + c]}</text><rect x="${x + w / 2 - 6}" y="${top ? y - 3 : y + 39}" width="12" height="6" fill="#C2161C"/>`; }
  return D.svgBox(`<svg data-lcs-prim="sk-art" xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">${g}</svg>`, W, H, ` data-no-kort="${D.esc(b.g.concat(b.h).join('|'))}"`);
}
/** all ways from a house in the first street to one in the second: along the street, down a side street, along the second */
function veje(b) {
  const ud = [];
  for (const c of [0, 1, 2]) for (const s of [1, 2]) for (const d of [-1, 1]) for (const side of ['højre', 'venstre']) {
    const dir = c < s ? 1 : -1; const m = d === 1 ? s : s - 1; const row = (d === 1) === (side === 'højre') ? 2 : 1, maal = b.h[row * 3 + m];
    const drej1 = dir === 1 ? 'højre' : 'venstre', drej2 = d === 1 ? 'venstre' : 'højre', mod = b.h[c + dir];
    ud.push({ fra: b.h[c], maal, row, tekst: `Du står foran ${b.h[c]}. Gå ad ${b.g[0]} hen mod ${mod}. Drej til ${drej1} ad ${b.g[1 + s]}. Drej til ${drej2} ad ${b.g[1]}. Det er det første hus på din ${side} hånd.`, svar: `Gå ad ${b.g[0]} hen mod ${mod}. Drej til ${drej1} ad ${b.g[1 + s]}. Drej til ${drej2} ad ${b.g[1]}. ${stor(maal)} ligger på ${side} hånd.`, side });
  }
  /* only a side street next to the house where one starts: the first one on the way */
  return ud.filter((x) => { const c = b.h.indexOf(x.fra), s = b.g.indexOf(/ad (\S+)\. Drej/.exec(x.tekst.split('Drej til ')[1])?.[1] || /ad ([^.]+)\./.exec(x.tekst.split('Drej til ')[1])[1]) - 1; return c < s ? s === c + 1 : s === c; });
}
function vej({ level, v }, rng) {
  let h = ''; const b = by(v), V = veje(b), pick = [V[(v * 5) % V.length], V[(v * 5 + 7) % V.length]].map((x, i, a) => (i && (x.maal === a[0].maal || x.fra === a[0].fra) ? V.find((y) => y.maal !== a[0].maal && y.fra !== a[0].fra && y.side !== a[0].side) : x));
  if (level === 1) {
    h += X.sec('Se på kortet over byen. Den røde firkant er døren.', () => kort(b));
    h += X.sec('Følg vejen med fingeren. Hvor kommer du hen?', () => D.spm(rng, pick.map((x, i) => [x.tekst, x.maal, X.rot(b.h.slice(3).filter((y) => y !== x.maal), v + i * 2).slice(0, 2)]), { calc: 'vej', qs: 16 }));
    h += X.sec('Hvilken gade ligger døren ud til?', () => D.rad(rng, [[stor(b.h[v % 3]), b.g[0], [b.g[1]]], [stor(b.h[3 + ((v + 1) % 6)]), b.g[1], [b.g[0]]]], { calc: 'gade' }));
  } else if (level === 2) {
    const q = [V[(v * 5 + 3) % V.length]]; q.push(V.find((y) => y.maal !== q[0].maal && y.fra !== q[0].fra));
    h += X.sec('Se på kortet over byen. Den røde firkant er døren.', () => kort(b));
    h += X.sec('Skriv vejen, så en fremmed kan finde den.', () => D.ordrad(['Gå ad …', 'hen mod …', 'Drej til højre / venstre', 'på højre / venstre hånd'], { fs: 16 }) + q.map((x, i) => X.row(X.num(i) + X.p(`Fra ${x.fra} til ${x.maal}`, W - 40, 17, { lh: 22 }), 8) + D.apen(`for eksempel: ${x.svar}`, X.lines(3, { h: 39 }))).join(''));
  } else {
    h += X.sec('Tegn et kort over en lille by. Giv gaderne navne. Sæt en skole, en butik og tre andre steder ind.', () => D.felt('', W, 270));
    h += X.sec('Skriv vejen fra skolen til et andet sted. Skriv ikke, hvor man ender.', () => D.apen(EGNE, X.lines(4)));
    h += X.sec(['Lad en makker følge din vej på kortet. Fandt din makker det rigtige sted?', 'Byt papir med en makker. Hvor endte I?', 'Læs vejen højt for en makker. Hvad skal du gøre tydeligere?', 'Lad en makker gå vejen med fingeren. Hvor gik det galt eller godt?', 'Giv kortet til en makker. Hvilke ord hjalp bedst?'][i5(v)], () => D.apen(EGNE, X.lines(2)));
  }
  X.note(level === 3 ? 'Højre og venstre skifter, når man drejer. Lad eleverne vende papiret, mens de følger vejen.' : 'Højre og venstre er set fra den, der går. Lad eleverne vende kortet, eller gå vejen i skolegården med kridt.');
  return h;
}
const DEL = ['begyndelse', 'midte', 'slutning'];
function forbered({ level, v }, rng) {
  let h = '';
  if (level === 1) {
    h += X.sec('Hvor i fremlæggelsen hører sætningen til?', () => D.gruppe(rng, lige(rng, B.DELE, (x) => x[1], 1, v, { 0: v % 2 ? 1 : 2, 1: 2, 2: v % 2 ? 2 : 1 }, 'de'), DEL, { calc: 'del', fast: true, fs: 15, qs: 16 }));
    h += X.sec('Hvad vil du fortælle klassen om? Sæt ring om et emne, eller find selv på et.', () => frit(X.rot(B.EMNE, i5(v) * 3).slice(0, 4)));
    h += X.sec('Skriv din første sætning og din sidste sætning.', () => D.apen(EGNE, D.linje('Først', { lw: 70 }) + X.lines(1) + D.linje('Til sidst', { lw: 70 }) + X.lines(1)));
  } else if (level === 2) {
    h += X.sec('Vælg et emne.', () => frit(X.rot(B.EMNE, i5(v) * 3 + 7).slice(0, 4)));
    h += X.sec('Lav tre stikordskort. Skriv højst fem ord på hver linje.', () => ['Kort 1: Begyndelse', 'Kort 2: Det vigtigste', 'Kort 3: Slutning'].map((s) => D.plan(s, 2, W, { k: 'Eleven skriver stikord.' })).join(''));
    h += X.sec('Hvilket billede eller hvilken ting vil du vise? Hvornår viser du det?', () => D.apen(EGNE, X.lines(2)));
  } else {
    const f = D.tekstNr(FAKTA, 3, v, [0, 0, 4]), a = f.a[v % 3], god = (w) => D.C(X.col(D.over(a.o, { fs: 18 }) + a.stik.map((s) => X.p(`• ${s}`, w - 36, 17, { lh: 24 })).join(''), 3), w, 150, 'padding:10px 16px;align-items:flex-start;'), lang = (w) => D.C(X.col(D.over(a.o, { fs: 18 }) + X.p(a.t, w - 36, 15, { lh: 20 }), 3), w, 150, 'padding:10px 16px;align-items:flex-start;');
    h += X.sec('Se på de to skærmbilleder. Hvilket er bedst, når du selv skal fortælle?', () => D.par(v % 2 ? [lang(H2), god(H2)] : [god(H2), lang(H2)]) + D.par(['A', 'B'].map((s) => `<div style="width:${H2}px;text-align:center">${X.t(s, 20)}</div>`)) + D.apen(`${v % 2 ? 'B' : 'A'}, for eksempel fordi man lytter bedre, når der kun står få ord.`, D.start('Skærmbillede', 1)));
    h += X.sec('Tegn dit eget skærmbillede. Brug en overskrift, tre stikord og et billede.', () => D.felt('', W, 178));
    h += X.sec('Hvad siger du, mens det bliver vist?', () => D.apen(EGNE, X.lines(3)));
  }
  X.note('Fremlæggelsen må gerne bruge en plakat, en ting eller en skærm. Det vigtigste er, at eleven selv fortæller.');
  return h;
}
function hold({ level, v }, rng) {
  let h = '';
  if (level === 1) {
    h += X.sec('Er det et godt råd, når man skal fremlægge?', () => D.stemmer(rng, lige(rng, B.RAAD, (x) => x[1], 1, v, { 0: v % 2 ? 3 : 2, 1: v % 2 ? 3 : 4 }, 'ra'), { navn: ['ja', 'nej'], calc: 'raad', fast: true }));
    h += X.sec('Hvilket råd vil du selv øve? Hvordan?', () => D.apen(EGNE, X.lines(2)));
    h += X.sec('Hvad kan du gøre, hvis du går i stå?', () => D.apen('for eksempel: Tag en dyb indånding, og se på stikordskortet.', X.lines(2)));
  } else if (level === 2) {
    h += X.sec('Hvad handler ordene om: fremlæggelsen eller personen?', () => D.gruppe(rng, lige(rng, B.RESP, (x) => x[1], 2, v, { 0: v % 2 ? 3 : 2, 1: v % 2 ? 2 : 3 }, 're').map((x) => [`»${x[0]}«`, x[1]]), ['fremlæggelsen', 'personen'], { calc: 'respons', fast: true }));
    h += X.sec('Lyt til en fremlæggelse. Skriv en hilsen til den, der fremlagde.', () => D.apen(EGNE, D.linje('Det gjorde du godt:', { lw: 160 }) + D.linje('Jeg lærte, at', { lw: 160 }) + D.linje('Du kan prøve at', { lw: 160 })));
    h += X.sec('Skriv et spørgsmål, du vil stille.', () => D.apen(EGNE, X.lines(2)));
  } else {
    h += X.sec('Øv dig på din fremlæggelse tre gange. Farv en stjerne hver gang.', () => X.row(['alene', 'for en voksen', 'for en makker'].map((s) => D.C(X.row(`<svg data-lcs-prim="sk-art" width="34" height="34" viewBox="0 0 20 20" fill="#FFFFFF" stroke="${T.ink}" stroke-width="1.2" style="display:block"><path d="M10 1.5 L12.5 7.3 L18.8 7.8 L14 11.9 L15.5 18.1 L10 14.8 L4.5 18.1 L6 11.9 L1.2 7.8 L7.5 7.3 Z"/></svg>` + X.t(s, 17), 12), D.third, 54)).join(''), 8));
    h += X.sec('Vælg to ting, du især vil øve.', () => frit(X.rot(['min stemme', 'mine pauser', 'at se ud på klassen', 'at vise billedet', 'at stå roligt', 'min slutning', 'at tale langsomt', 'min begyndelse', 'at bruge stikord', 'at svare på spørgsmål'], i5(v) * 2).slice(0, 4)));
    h += X.sec('Hvad gik bedre den tredje gang?', () => D.apen(EGNE, X.lines(3)));
    h += X.sec('Efter fremlæggelsen: Hvad er du mest stolt af?', () => D.apen(EGNE, X.lines(2)));
    h += X.sec('Hvad vil du gøre anderledes næste gang?', () => D.apen(EGNE, X.lines(2)));
  }
  X.note('Nogle ser på dem, der lytter, andre vælger et punkt på væggen. Begge dele er godt. Ingen skal rettes, mens de taler.');
  return h;
}
const html = (s) => D.esc(s).replace(/\*([^*]+)\*/g, `<span style="${D.RM}">$1</span>`);
function tone({ level, v }, rng) {
  let h = '';
  if (level === 1) {
    const [a, b] = [tx(B.TONE, 1, v), tx(B.TONE, 1, v, 2)];
    h += X.sec('Den samme sætning kan siges på mange måder. Hvordan lyder den her? Skriv bogstavet.', () => [a, b].map((x) => D.boks(`»${x[0]}«`, { fs: 18, mid: true }) + D.koble(rng, x[1], { lw: 470 })).join(''));
    h += X.sec(`Hvem kan sige »${b[0]}« med en træt stemme? Skriv, hvad der er sket.`, () => D.apen(EGNE, X.lines(2)));
    h += X.sec('Læs sætningerne højt. Kan din makker gætte, hvordan du mener det?', () => D.apen(EGNE, X.lines(1)));
  } else if (level === 2) {
    const t = B.TRYK[i5(v)].s, u = B.TRYK[(i5(v) + 1) % 5].s;
    h += X.sec('Læs sætningen højt med tryk på det røde ord. Hvad mener du så?', () => D.koble(rng, t, { lw: H2, html }));
    h += X.sec('Hvilket ord skal du lægge tryk på? Skriv det.', () => D.skrivrad(u.map((x) => [x[1], x[0].replace(/\*/g, '')]).map(([a, s], i) => [`${s}  (${a})`, /\*([^*]+)\*/.exec(u[i][0])[1]]), { calc: 'tryk', lw: 130, qs: 17 }));
    h += X.sec('Skriv en sætning. Hvor mange måder kan du sige den på?', () => D.apen(EGNE, X.lines(2)));
  } else {
    const r = X.rot([0, 1, 2, 3, 4], i5(v)).slice(0, 2).map((k) => [B.REPL[k * 2], B.REPL[k * 2 + 1]]);
    h += X.sec('Læs de to små samtaler.', () => D.par(r.map((q) => D.C(X.col(q.map(([a, s]) => X.p(`${a}: »${s}«`, H2 - 30, 18, { lh: 25 })).join(''), 3), H2, 70)), 10));
    h += X.sec('Vælg en af dem. Skriv, hvordan hver person taler. Skriv samtalen færdig.', () => D.apen('for eksempel: Noah (vred): »Vi er lige begyndt.«', D.boks('vred, glad, bange, træt, hemmelighedsfuld, ligeglad', { fs: 16 }) + X.lines(6)));
    h += X.sec('Spil samtalen to gange. Skift måden, I taler på. Hvad skete der?', () => D.apen(EGNE, X.lines(2)));
  }
  X.note('Stemmen, ansigtet og situationen fortæller, hvad ordene betyder. Lad eleverne prøve flere måder. Kan de begrunde deres valg, er det godt.');
  return h;
}

/* ---------------------------------------------------------------- words */
const LED = ['e', 's', 'ingenting'];
const ordled = (x) => `${x[0]} + ${x[1]}`;
function sammensat({ level, v }, rng) {
  let h = ''; const L1 = lige(rng, B.SAMMEN, (x) => x[2], 1, v, { e: 2, s: 2, '': 2 }, 'sm'), R = B.SAMMEN.filter((x) => !L1.includes(x));
  if (level === 1) {
    h += X.sec('Sæt ordene sammen. Skriv det lange ord.', () => D.regel('Nogle ord har brug for et *e* eller et *s* i midten: hund + mad = hund*e*mad, by + fest = byfest.', { fs: 16 }) + D.skrivrad(L1.map((x) => [ordled(x), x[3]]), { calc: 'sammen', lw: 280 }));
    h += X.sec('Hvad kom der i midten af ordene? Skriv dem i den rigtige kolonne.', () => D.kolonner([['e', L1.filter((x) => x[2] === 'e').map((x) => x[3])], ['s', L1.filter((x) => x[2] === 's').map((x) => x[3])], ['ingenting', L1.filter((x) => !x[2]).map((x) => x[3])]], 2, { h: 46 }));
  } else if (level === 2) {
    const L = lige(rng, R, (x) => x[4], 2, v, { en: 3, et: 2 }, 's2'), U = n(R.filter((x) => !L.includes(x)), 2, v, 3, 's3');
    h += X.sec('Det er det sidste ord, der bestemmer, om det hedder en eller et. Sæt ring om det rigtige.', () => D.regel('*et* hus – *et* dukkehus   *en* dukke – *en* kludedukke', { fs: 17, mid: true }) + D.gruppe(rng, L.map((x) => [x[3], x[4] === 'en' ? 0 : 1]), ['en', 'et'], { calc: 'enet', fast: true }));
    h += X.sec('Hvilke to ord er det lavet af?', () => D.skrivrad(U.map((x) => [x[3], ordled(x)]), { calc: 'del2', lw: 330 }));
    h += X.sec('Skriv tre andre sammensatte ord.', () => D.apen('for eksempel: skoletaske, regnbue, havkat', X.lines(2)));
  } else {
    const a = X.rot(B.VENDT.slice(2), i5(v)).slice(0, 3);
    h += X.sec('Forklar ordet. Begynd med det sidste ord.', () => D.boks('Et hundehus er et hus til en hund.  En hushund er en hund, der bor inde i et hus.'.replace(/ {2}/g, ' '), { fs: 17 }) + D.svar(a.map((x) => [x[0], `for eksempel: ${x[1]}`]), 1, { calc: 'forklar' }));
    h += X.sec('Lav en ordkæde. Det sidste ord i det ene bliver det første i det næste.', () => D.boks('snebold – boldspil – spilleplade', { fs: 18, mid: true }) + D.apen(`for eksempel: ${['skolebog – boghylde – hyldeplads', 'vandkande – kandelåg – lågkrus', 'solbær – bærspand – spandehank', 'havhest – hestesko – skosnude', 'bilvej – vejskilt – skiltemaler'][i5(v)]}`, D.start(['skole', 'vand', 'sol', 'hav', 'bil'][i5(v)], 1)));
    h += X.sec('Find på et ord, der ikke findes. Forklar, hvad det betyder.', () => D.apen('for eksempel: Et regnkatteskab er et skab til våde katte.', X.lines(2)));
  }
  X.note('Der er ingen fast regel for, hvornår der skal et e eller et s ind. Sig ordet højt, og slå det op i ordbogen, når du er i tvivl.');
  return h;
}
function overbegreb({ level, v }, rng) {
  let h = '';
  if (level === 1) {
    const L = n(B.OVER, 1, v, 4, 'ov'), pos = X.positions(rng, 4, 4);
    h += X.sec('Sæt ring om det ord, der ikke hører til. Hvad hedder resten af gruppen? Skriv det.', () => D.ordrad(D.bland(rng, L.map((x) => x[0]))) + L.map((x, i) => D.K(X.col(X.row(X.num(i) + D.wpick(rng, x[2], X.rot(x[1], v).slice(0, 3), pos[i], { fs: 17, h: 33, pad: 11, gap: 9, cls: 'no-pos', calc: `udenfor:${x[0]}` }), 10) + `<div style="padding-left:26px">${X.row(X.t('Gruppen hedder', 16) + X.open(x[0], X.lines(1, { w: 320, h: 46, write: x[0] }), `gruppe:${i}`), 10)}</div>`, 2), W, 92, 'padding:6px 12px;')).join(''));
    h += X.sec('Skriv tre ord, der hører til gruppen »legetøj«.', () => D.apen('for eksempel: bold, dukke, spil', X.lines(1)));
  } else if (level === 2) {
    const L = n(B.TRAPPE, 2, v, 4, 'tr');
    h += X.sec('Fra det store til det lille. Skriv ordene på den rigtige plads.', () => D.boks('dyr → pattedyr → hund', { fs: 18, mid: true }) + L.map((x, i) => D.K(X.col(X.row(X.num(i) + X.t(D.bland(rng, x).join(',  ').replace(/ {2}/g, ' '), 17), 8) + X.row(x.map((s, k) => X.open(s, X.lines(1, { w: 184, h: 46, write: s }), `trappe:${k}`)).join(X.t('→', 20)), 8), 2), W, 88, 'padding:6px 12px;')).join(''));
    h += X.sec('Lav selv en række med tre ord.', () => D.apen('for eksempel: køretøj, bil, taxa', X.row([0, 1, 2].map(() => X.lines(1, { w: 200, h: 46 })).join(X.t('→', 20)), 8)));
  } else {
    const d = B.DEF[i5(v)], q = B.TRAE[i5(v)];
    h += X.sec(`Lav et træ med ord. Skriv fire ord under »${q[0]}«, og del dem i to grupper.`, () => D.C(X.t(stor(q[0]), 20), W, 46, 'justify-content:center;') + D.par([D.plan('Gruppe 1 hedder:', 3, H2, { k: `for eksempel: ${q[1]}` }), D.plan('Gruppe 2 hedder:', 3, H2, { k: `for eksempel: ${q[2]}` })]));
    h += X.sec('Sådan forklarer man et ord: Sig først, hvilken gruppe det hører til.', () => D.boks(`${d[0]} er ${d[1]}, ${d[2]}.`, { fs: 18 }) + D.svar(X.rot(['en sav', 'en giraf', 'en cykel', 'en vinter', 'en gulerod', 'en læge', 'et bibliotek'], i5(v)).slice(0, 3).map((s) => [s, `for eksempel: ${{ 'en sav': 'et redskab, man skærer i træ med', 'en giraf': 'et dyr med en meget lang hals', 'en cykel': 'et køretøj med to hjul', 'en vinter': 'en årstid, hvor det er koldt', 'en gulerod': 'en grøntsag, der vokser i jorden', 'en læge': 'en person, der hjælper syge', 'et bibliotek': 'et sted, hvor man låner bøger' }[s]}`]), 1, { calc: 'def' }));
    h += X.sec('Læs en forklaring højt, men sig ikke ordet. Gættede din makker det?', () => D.apen(EGNE, X.lines(1)));
  }
  X.note('Et overbegreb er navnet på en hel gruppe, for eksempel dyr. Et ord kan være med i flere grupper. Lad eleverne begrunde.');
  return h;
}
function talemaader({ level, v }, rng) {
  let h = ''; const L1 = n(B.MAADE, 1, v, 4, 'ma'), R = B.MAADE.filter((x) => !L1.includes(x));
  if (level === 1) {
    h += X.sec('Hvad betyder talemåden? Læs sætningen, og skriv bogstavet.', () => D.koble(rng, L1.map((x) => [x[2], x[1]]), { lw: 400, fs: 16 }));
    h += X.sec('Tegn det, som ordene siger, og ikke det, de betyder. Vælg en af talemåderne.', () => X.draw('', 200));
    h += X.sec('Hvilken talemåde kan du bruge om dig selv? Hvornår?', () => D.apen(EGNE, X.lines(2)));
  } else if (level === 2) {
    const L = n(R, 2, v, 3, 'm2');
    h += X.sec('Hvad betyder det?', () => D.spm(rng, L.map((x, i) => [x[2], x[1], [x[3], L[(i + 1) % 3][1]]]), { calc: 'maade', under: true }));
    h += X.sec('Skriv en lille historie, hvor du bruger en af talemåderne.', () => D.apen(EGNE, X.lines(4)));
  } else {
    const L = n(R, 3, v, 2, 'm3');
    h += X.sec('Forklar talemåden for en, der lige er begyndt at lære dansk.', () => D.svar(L.map((x) => [`»${stor(x[0])}«`, `for eksempel: Det betyder at ${x[1].replace(/^der er ingen fare$/, 'der ikke er nogen fare')}.`.replace('betyder at der', 'betyder, at der')]), 2, { calc: 'forklarm' }));
    h += X.sec('Kender du en talemåde på et andet sprog eller fra en i din familie? Skriv den, og fortæl, hvad den betyder.', () => D.apen(EGNE, X.lines(3)));
    h += X.sec('Find på din egen talemåde. Hvad skal den betyde?', () => D.apen(EGNE, X.lines(3)));
  }
  X.note('En talemåde betyder noget andet, end ordene siger. Lad eleverne spille en af dem, mens de andre gætter.');
  return h;
}

const PAGES = {};
PAGES['G3-773'] = { fn: mening, mode: 'mening', short: 'Mening og begrundelse', aim: 'Eleven fremsætter en mening og begrunder den, så andre forstår den.', hint: 'Spørg dig selv: Hvorfor mener jeg det?' };
PAGES['G3-005'] = { fn: samtale, mode: 'samtale', short: 'Samtale i gruppe', aim: 'Eleven spørger, kommenterer og bygger videre på andres idéer.', hint: 'Er der et spørgsmålstegn? Kommer der en ny idé?' };
PAGES['G3-774'] = { fn: lytAktivt, mode: 'lyt-aktivt', short: 'Lyt, og genfortæl', aim: 'Eleven lytter og viser det ved at genfortælle, hvad den anden mener.', hint: 'Hvilket svar handler om det, der lige blev sagt?' };
PAGES['G3-976'] = { fn: lyt, mode: 'lyt', short: 'Lyt efter det vigtigste', aim: 'Eleven lytter til en tekst og finder detaljer og budskab.', hint: 'Læs sætningerne, før du lytter.' };
PAGES['G3-775'] = { fn: vej, mode: 'vej', short: 'Vis vej', aim: 'Eleven giver og følger en vejbeskrivelse på et kort.', hint: 'Vend papiret, så du går den vej, fingeren peger.' };
PAGES['G3-776'] = { fn: forbered, mode: 'forbered', short: 'Forbered en fremlæggelse', aim: 'Eleven planlægger en fremlæggelse med stikord og et billede eller en ting.', hint: 'Hvad siger man først, når man vil fortælle noget?' };
PAGES['G3-777'] = { fn: hold, mode: 'hold', short: 'Hold fremlæggelsen', aim: 'Eleven øver stemme, blik og ro og giver venlig respons på andres fremlæggelse.', hint: 'Hjælper rådet dem, der lytter?' };
PAGES['G3-778'] = { fn: tone, mode: 'tone', short: 'Samme sætning, ny mening', aim: 'Eleven hører, hvordan tonefald og tryk ændrer det, en sætning betyder.', hint: 'Sig sætningen højt, som om du selv stod der.' };
PAGES['G3-441'] = { fn: sammensat, mode: 'sammensat', short: 'Sammensatte ord', aim: 'Eleven sætter ord sammen med e, s eller ingenting og bruger det rigtige køn.', hint: 'Sig det lange ord højt, og lyt til midten.' };
PAGES['G3-442'] = { fn: overbegreb, mode: 'overbegreb', short: 'Overbegreb og underbegreb', aim: 'Eleven ordner ord efter betydning og forklarer dem ved hjælp af et overbegreb.', hint: 'Hvad er ens for de tre andre ord?' };
PAGES['G3-970'] = { fn: talemaader, mode: 'talemaader', short: 'Talemåder', aim: 'Eleven forstår og bruger almindelige danske talemåder.', hint: 'Hvad sker der i sætningen? Gæt ud fra det.' };
module.exports = { PAGES, build: D.builder(PAGES), veje, by };
