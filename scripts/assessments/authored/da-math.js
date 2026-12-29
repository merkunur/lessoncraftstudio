'use strict';
/**
 * Kort skrevet i hånden til niveautjekkene i matematik (1. til 3. klasse), 29. december 2026: tælle og forstå tal, plus og minus, enere,
 * tiere og hundreder, gangetabellerne. Hvert trin har tre opgaver i udgave A og tre lige så svære i udgave B (samme slags, i samme
 * rækkefølge), ét rigtigt svar til hver. Kortene tegnes af motoren til evalueringerne i matematik (da.units-math-t23-checks.js), så børnene
 * ser de samme tegninger som i forløbene; hvert regnestykke regnes efter her. Nøgle: »niveautjek|forløb|lektion«; læses af authored/da.js.
 */
const path = require('path');
const NAT = path.join(__dirname, '..', '..', 'worksheet-gen', 'types', '_shared', 'native');
const M = require(path.join(NAT, 'da.units-math-t23-checks.js')), { H } = require(path.join(NAT, '_da-units-math-23-checks-data-2.js')), F = require(path.join(NAT, '_da-units-math-23-checks-figs.js'));
const { E, W, N, FAST } = H;
const die = (m) => { throw new Error('authored/da-math.js: ' + m); };
/** the right answer to place r (it is written first) */
const at = (r, it) => { const [o] = it.o.splice(0, 1); it.o.splice(r, 0, o); it.r = r; return it; };
/** a calculation with one box: »57 + _«; worked out here */
const val = (s) => { const t = s.replace(/−/g, '-').replace(/·/g, '*').replace(/:/g, '/').replace(/\s/g, ''); if (!/^[\d+*/-]+$/.test(t)) die('ikke et regnestykke: ' + s); return Function('return ' + t)(); };
const eq = (s, a) => { const l = s.split('='), v = l.map((x) => val(x.replace('_', a))); if (l.length !== 2 || v[0] !== v[1]) die('passer ikke: ' + s + ' med ' + a); const [b, c] = s.split('_'); return E(c.trim() ? 'Hvilket tal mangler?' : 'Regn.', b.trim(), a, c.trim()); };
const op = (a, b, o) => E(`Hvad er ${a} ${o} ${b}?`, '', o === '+' ? a + b : a - b, '', { fig: () => F.under([a, b], o) });
const { S, st, T, INK, OR } = F;
/** a short number line (it fits a third of the page): the ends and the middle have numbers */
const lin = (a, b, n) => E('Hvor peger pilen?', '', n, '', { fig: () => { const w = 196, u = (w - 28) / (b - a), x = (k) => +(14 + (k - a) * u).toFixed(1); let g = `<path d="M4 30 H${w - 4}" ${st(2)}/>`;
  for (let k = a; k <= b; k++) g += `<path d="M${x(k)} ${(k - a) % 5 ? 25 : 21} V${(k - a) % 5 ? 35 : 39}" ${st((k - a) % 5 ? 1.4 : 2.2)}/>`;
  g += `<g data-tc-badge="">${[a, (a + b) / 2, b].map((k) => T(x(k), 54, k, 14)).join('')}</g><path d="M${x(n)} 2 V17 M${x(n) - 4} 11 L${x(n)} 18 L${x(n) + 4} 11" fill="none" stroke="${OR}" stroke-width="2.6" stroke-linecap="round"/>`; return S(w, 60, g); } });
const base = (t, e, q = 'Hvilket tal er det?') => E(q, '', 10 * t + e, '', { fig: () => F.skala(F.base(t, e), 0.8) });
const b3 = (h, t, e) => E('Hvilket tal er det?', '', 100 * h + 10 * t + e, '', { fig: () => F.base3(h, t, e) });
const tegn = (a, b) => { const s = a > b ? '>' : a < b ? '<' : '=', all = ['>', '<', '=']; const it = FAST('Hvilket tegn passer?', { s: `${a}  __  ${b}`, big: 1 }, s, all); it.r = all.indexOf(s); return it; };
const spring = (a, d) => E('Hvilket tal kommer nu?', [a, a + d, a + 2 * d].join(', ') + ',', a + 3 * d);
const tavle = (l, a) => E('Hvilket tal mangler?', '', a, '', { fig: () => F.window3(l) });
const hvad = (q, a) => E(q, '', a);
const gg = (n, k, r) => { const it = at(r, W(`Hvilket gangestykke er det samme som ${Array(n).fill(k).join(' + ')}?`, {}, `${n} · ${k}`, `${k} · ${k}`, `${n} + ${k}`)); it.col = 1; return it; };
const plads = (it) => (it.o ? it.r : 'x');

const P = {};
/** ét trin */
function trin(sti, unit, lektion, instr, A, B) {
  if (A.length !== 3 || B.length !== 3) die(sti + ' ' + lektion + ': tre opgaver i hver udgave');
  if (A[0].o && !A[0].fast && A.map(plads).join() === B.map(plads).join()) die(unit + ' ' + lektion + ': A og B har svarene på de samme pladser');
  const css = M.CSS + `[data-dec] .fkm-e{font-size:20px;gap:6px}[data-dec] .fkm-s.big{font-size:22px;padding:5px 9px}[data-dec] .dec-card{padding:8px 2px 4px}`;
  P['placement-' + sti + '|' + unit + '|' + lektion] = { cols: 3, instr, css, A: A.map((x) => () => M.cardHtml(x)), B: B.map((x) => () => M.cardHtml(x)) };
}

/* ================================================= tælle og forstå tal */
const TT = 'counting-number-sense';
trin(TT, 'da1-mat-tal-til-10', '1:compare-order-two-digit', 'Sammenlign tallene. Sæt ring om det tegn, der passer.', [tegn(5, 7), tegn(10, 8), tegn(6, 6)], [tegn(4, 6), tegn(9, 8), tegn(7, 7)]);
trin(TT, 'da1-mat-tal-til-20', '1:number-line-placement', 'Hvilket tal peger pilen på? Skriv det.', [lin(0, 20, 6), lin(0, 20, 14), lin(0, 20, 19)], [lin(0, 20, 4), lin(0, 20, 16), lin(0, 20, 11)]);
trin(TT, 'da1-mat-tal-til-100', '1:skip-counting', 'Tæl i spring. Skriv det næste tal.', [spring(60, 10), spring(32, 2), spring(6, 2)], [spring(10, 10), spring(42, 2), spring(4, 2)]);
const st2 = (q, r, ...o) => at(r, N(`Hvilket tal er ${q}?`, null, ...o));
trin(TT, 'da1-mat-tal-til-100', '1:compare-order-two-digit#hvilket-tal-er-stoerst', 'Sammenlign tallene. Sæt ring.', [st2('størst', 1, 71, 17, 70), st2('mindst', 0, 39, 93, 90), st2('størst', 2, 85, 58, 55)], [st2('størst', 0, 72, 27, 70), st2('mindst', 2, 48, 84, 80), st2('størst', 1, 96, 69, 66)]);
const ord = (r, w, ...o) => at(r, N(`Hvilket tal er ${w}?`, null, ...o));
trin(TT, 'da1-mat-talnavne', '1:danish-ones-first', 'Læs talordet. Sæt ring om tallet.', [ord(2, 'femogtredive', 35, 53, 33), ord(0, 'niogtyve', 29, 92, 22), ord(1, 'fireogtres', 64, 46, 44)], [ord(1, 'niogtredive', 39, 93, 33), ord(2, 'otteogfyrre', 48, 84, 44), ord(0, 'treogtres', 63, 36, 33)]);
trin(TT, 'da2-mat-tal-100-igen', '2:hundreds-chart-moves', 'Her er et lille stykke af hundredtavlen. Find det tal, der skal stå i det gule felt.', [tavle([23, 24, 25, '', null, '', '', '', ''], 34), tavle(['', null, '', 56, 57, 58, '', '', ''], 47), tavle([41, 42, 43, '', '', '', null, '', ''], 61)], [tavle([72, 73, 74, '', null, '', '', '', ''], 83), tavle(['', null, '', 47, 48, 49, '', '', ''], 38), tavle([34, 35, 36, '', '', '', null, '', ''], 54)]);
trin(TT, 'da2-mat-tal-100-igen', '2:number-line-not-from-zero', 'Tallinjen begynder ikke ved nul. Skriv det tal, pilen peger på.', [lin(40, 50, 43), lin(60, 70, 68), lin(80, 90, 84)], [lin(50, 60, 57), lin(70, 80, 72), lin(30, 40, 36)]);
const mere = (n) => E('Hvilket tal er 100 mere?', `${n} →`, n + 100), mindre = (n) => E('Hvilket tal er 100 mindre?', `${n} →`, n - 100);
trin(TT, 'da2-mat-tal-1000', '2:hundred-more-less', '100 mere eller 100 mindre? Skriv tallet.', [mere(238), mindre(560), mere(305)], [mere(427), mindre(680), mere(609)]);

/* ================================================= plus og minus */
const PM = 'addition-subtraction-facts', EGEN = 'Regn på den måde, du synes er bedst. Skriv svaret.';
const Q = (l) => l.map(([s, a]) => eq(s, a));
trin(PM, 'da1-mat-tal-til-10', '1:make-10', 'Find det tal, der mangler op til ti.', Q([['2 + _ = 10', 8], ['6 + _ = 10', 4], ['7 + _ = 10', 3]]), Q([['1 + _ = 10', 9], ['4 + _ = 10', 6], ['8 + _ = 10', 2]]));
trin(PM, 'da1-mat-plus-minus-10', '1:fluency-within-20', 'Regn i hovedet. Du må gerne bruge fingrene.', Q([['3 + 4 = _', 7], ['9 − 5 = _', 4], ['7 − 2 = _', 5]]), Q([['3 + 5 = _', 8], ['8 − 4 = _', 4], ['9 − 6 = _', 3]]));
trin(PM, 'da1-mat-plus-20', '1:fluency-within-20#foerst-til-tieren-saa-resten', EGEN, Q([['9 + 3 = _', 12], ['7 + 6 = _', 13], ['5 + 9 = _', 14]]), Q([['4 + 8 = _', 12], ['8 + 5 = _', 13], ['9 + 6 = _', 15]]));
trin(PM, 'da1-mat-minus-20', '1:fluency-within-20#minus-ned-over-tieren', EGEN, Q([['12 − 4 = _', 8], ['14 − 6 = _', 8], ['16 − 7 = _', 9]]), Q([['11 − 4 = _', 7], ['13 − 8 = _', 5], ['17 − 9 = _', 8]]));
trin(PM, 'da2-mat-plus-minus-100', '1:open-number-line', 'Regn på din egen måde. Du må gerne tegne en tom tallinje.', Q([['38 + 26 = _', 64], ['47 + 25 = _', 72], ['34 + 52 = _', 86]]), Q([['29 + 47 = _', 76], ['56 + 28 = _', 84], ['43 + 35 = _', 78]]));
trin(PM, 'da2-mat-plus-minus-100', '1:open-number-line#minus-med-hop-paa-den-tomme', 'Regn på din egen måde. Du må gerne tegne en tom tallinje.', Q([['62 − 28 = _', 34], ['91 − 36 = _', 55], ['78 − 43 = _', 35]]), Q([['74 − 46 = _', 28], ['83 − 57 = _', 26], ['67 − 32 = _', 35]]));
trin(PM, 'da3-mat-plus-1000', '3:column-regrouping#trecifret-plus-med-mente', 'Regn på den måde, du er mest sikker på. Skriv svaret.', [op(256, 327, '+'), op(372, 456, '+'), op(435, 149, '+')], [op(418, 253, '+'), op(294, 365, '+'), op(526, 138, '+')]);
trin(PM, 'da3-mat-minus-1000', '2:column-method#minus-med-veksling-op-til-1', 'Regn på den måde, du er mest sikker på. Skriv svaret.', [op(652, 317, '−'), op(729, 364, '−'), op(874, 528, '−')], [op(581, 246, '−'), op(947, 463, '−'), op(763, 429, '−')]);

/* ================================================= enere, tiere og hundreder */
const ETH = 'place-value', SE = 'Se på klodserne. Skriv tallet.';
const del = (n) => E('Hvilket tal mangler?', `${n} er 10 og`, n - 10);
trin(ETH, 'da1-mat-tal-til-20', '1:tens-and-ones', 'Hvor mange tiere og enere er der? Skriv det, der mangler.', [base(1, 3), del(18), base(1, 6)], [base(1, 5), del(17), base(1, 2)]);
trin(ETH, 'da1-mat-tal-til-100', '1:tens-and-ones#tiere-og-enere', SE, [base(5, 2), base(3, 4), base(6, 7)], [base(4, 7), base(2, 5), base(6, 3)]);
const plus = (n, k) => E(`Hvilket tal er ${k} mere?`, `${n} →`, n + k);
trin(ETH, 'da1-mat-tal-til-100', '1:one-ten-more-less', '1 mere eller 10 mere? Skriv tallet.', [plus(57, 10), plus(39, 1), plus(24, 10)], [plus(48, 10), plus(69, 1), plus(33, 10)]);
const bundt = (t, e) => hvad(`Hvilket tal er ${t} tiere og ${e} enere?`, 10 * t + e);
trin(ETH, 'da2-mat-tal-100-igen', '2:bundle-ten-ones', 'Bundt ti enere til en tier. Skriv tallet.', [bundt(4, 11), bundt(2, 16), bundt(6, 13)], [bundt(3, 14), bundt(5, 12), bundt(7, 11)]);
trin(ETH, 'da2-mat-tal-1000', '2:read-build-3-digit', SE, [b3(2, 4, 3), b3(3, 0, 7), b3(1, 6, 0)], [b3(3, 2, 4), b3(5, 0, 2), b3(2, 3, 0)]);
const cif = (d, n, r) => { const i = String(n).indexOf(d), v = d * 10 ** (2 - i), all = [d, 10 * d, 100 * d]; return at(r, W(`Hvad er ${d} værd i ${n}?`, {}, v, ...all.filter((x) => x !== v))); };
trin(ETH, 'da2-mat-tal-1000', '2:expanded-form-digit-value#cifferdetektiv-hvad-er-cifferet-vaerd', 'Hvad er cifferet værd? Sæt ring.', [cif(5, 357, 1), cif(9, 928, 0), cif(2, 602, 2)], [cif(3, 138, 0), cif(4, 475, 2), cif(8, 508, 1)]);
trin(ETH, 'da3-mat-tal-1000', '3:thousand-bundled', 'Husk: 10 enere er 1 tier, og 10 tiere er 1 hundrede. Skriv svaret.', [hvad('Hvilket tal er 30 tiere?', 300), hvad('Hvor mange tiere er 600?', 60), hvad('Hvor mange hundreder er 700?', 7)], [hvad('Hvilket tal er 50 tiere?', 500), hvad('Hvor mange tiere er 800?', 80), hvad('Hvor mange hundreder er 900?', 9)]);
const afr = (n) => hvad(`Hvad bliver ${n} til?`, Math.round(n / 100) * 100);
trin(ETH, 'da3-mat-tal-1000', '3:rounding', 'Afrund til nærmeste hundrede. Skriv tallet.', [afr(460), afr(730), afr(290)], [afr(880), afr(640), afr(170)]);

/* ================================================= gangetabellerne */
const GT = 'multiplication-facts', HOV = 'Regn i hovedet. Skriv svaret.';
trin(GT, 'da2-mat-gange', '2:equal-groups-times#fra-plus-til-gange-5-5', 'Hvilket gangestykke passer? Sæt ring om det.', [gg(4, 3, 1), gg(2, 6, 0), gg(5, 4, 2)], [gg(3, 5, 2), gg(2, 7, 1), gg(5, 3, 0)]);
trin(GT, 'da2-mat-gange', '2:skip-count-3-4', 'Tæl videre i samme spring. Skriv det næste tal.', [spring(6, 3), spring(12, 4), spring(15, 3)], [spring(12, 3), spring(16, 4), spring(18, 3)]);
trin(GT, 'da3-mat-tabeller-2-5', '3:times-tables#5-tabellen-og-10-tabellen', HOV, Q([['3 · 5 = _', 15], ['7 · 10 = _', 70], ['9 · 5 = _', 45]]), Q([['4 · 5 = _', 20], ['8 · 10 = _', 80], ['7 · 5 = _', 35]]));
trin(GT, 'da3-mat-tabeller-2-5', '3:times-tables#4-tabellen', HOV, Q([['7 · 4 = _', 28], ['4 · 4 = _', 16], ['9 · 4 = _', 36]]), Q([['6 · 4 = _', 24], ['3 · 4 = _', 12], ['8 · 4 = _', 32]]));
trin(GT, 'da3-mat-tabeller-6-9', '3:times-tables#6-tabellen-med-smarte-tricks', HOV, Q([['6 · 6 = _', 36], ['8 · 6 = _', 48], ['4 · 6 = _', 24]]), Q([['7 · 6 = _', 42], ['9 · 6 = _', 54], ['3 · 6 = _', 18]]));
trin(GT, 'da3-mat-tabeller-6-9', '3:times-tables#8-tabellen', HOV, Q([['7 · 8 = _', 56], ['4 · 8 = _', 32], ['9 · 8 = _', 72]]), Q([['6 · 8 = _', 48], ['3 · 8 = _', 24], ['8 · 8 = _', 64]]));
trin(GT, 'da3-mat-tabeller-6-9', '3:times-tables#9-tabellen', HOV, Q([['6 · 9 = _', 54], ['9 · 9 = _', 81], ['4 · 9 = _', 36]]), Q([['7 · 9 = _', 63], ['8 · 9 = _', 72], ['5 · 9 = _', 45]]));
trin(GT, 'da3-mat-division', '3:mult-div-relationship#find-den-manglende-faktor', 'Find det tal, der mangler.', Q([['_ · 6 = 30', 5], ['7 · _ = 28', 4], ['_ · 9 = 27', 3]]), Q([['_ · 6 = 24', 4], ['8 · _ = 40', 5], ['_ · 7 = 21', 3]]));

module.exports = { P };
