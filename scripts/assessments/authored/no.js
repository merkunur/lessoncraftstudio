'use strict';
/**
 * Kort skrevet for hånd til kartleggingene i matematikk (emner, skoleår og nivå), etter gjennomlesingen 2026-12-22: A og B er like
 * vanskelige (begge går over tieren, ingen dobling som gir svaret gratis, ett pluss og ett minus i begge), og kartleggingene av
 * skoleåret spør med andre tall enn emnene. Motor: kit.js (hvert regnestykke blir regnet ut der). Nøkkel: «kartlegging|økt»,
 * for skoleår og nivå «kartlegging|emne|økt». pickA/pickB velger kort med navn fra arkets egne sider.
 */
const K = require('./kit.js');
const { calc, seq, suite, choose, gridFig } = K;
const P = {};
const N3 = 'no3-gangetabellen', R20 = 'no2-regnestrategier-til-20', PLUSS = '1:fluency-within-20#regnestrategier-til-20', MINUS = PLUSS + '-3';

/* ------------------------------------------------ regn over tieren: først til 10, så resten */
const plussTier = (a, b) => { const til = 10 - a, r = b - til; if (a > 9 || til < 1 || r < 1 || a === b) K.die('over tieren: ' + a + ' + ' + b); return calc(`${a} + ${b} = ${a} + [${til}] + [${r}] = [${a + b}]`); };
const minusTier = (a, b) => { const ned = a - 10, r = b - ned; if (ned < 1 || r < 1) K.die('over tieren: ' + a + ' − ' + b); return calc(`${a} − ${b} = ${a} − [${ned}] − [${r}] = [${a - b}]`); };
const OPP = 'Hopp først til 10, så resten. Fyll ut rutene.', NED = 'Hopp først tilbake til 10, så resten. Fyll ut rutene.';
const over = (key, a, b) => { P[key] = { cols: 1, instr: OPP, A: [plussTier(...a)], B: [plussTier(...b)] }; };
over(R20 + '|' + PLUSS, [6, 8], [6, 9]);
over('year-2-math-middle|' + R20 + '|' + PLUSS, [9, 6], [8, 5]);
over('year-2-math-end|' + R20 + '|' + PLUSS, [8, 6], [7, 5]);
over('year-3-math-beginning|' + R20 + '|' + PLUSS, [7, 4], [8, 3]);
P[R20 + '|' + MINUS] = { cols: 1, instr: NED, A: [minusTier(17, 9)], B: [minusTier(15, 8)] };

/* ------------------------------------------------ tallet som mangler: andre tall i kartleggingene av skoleåret enn i emnet */
const MANGLER = 'Skriv tallet som mangler, i ruta.', ADD10 = 'no1-addisjon-og-subtraksjon-til-10|1:missing-number-equations';
P['year-1-math-end|' + ADD10] = { cols: 2, instr: MANGLER, A: [calc('12 + [5] = 17'), calc('14 − [6] = 8')], B: [calc('11 + [7] = 18'), calc('15 − [7] = 8')] };
P['year-2-math-beginning|' + ADD10] = { cols: 2, instr: MANGLER, A: [calc('13 + [6] = 19'), calc('16 − [9] = 7')], B: [calc('14 + [3] = 17'), calc('13 − [4] = 9')] };
P['placement-addition-subtraction-facts|' + ADD10] = { cols: 1, instr: MANGLER, A: [calc('10 − [4] = 6')], B: [calc('9 − [5] = 4')] };

/* ------------------------------------------------ tell med toere og femmere, treere og firere: begge er med, slik navnet på økta sier */
const REKKE = 'Se hvor mye tallene øker hver gang. Skriv tallene som mangler.', rekke = (fra, steg) => suite(fra, steg, 7, [2, 4]);
const rekker = (key, A, B) => { P[key] = { sheet: /telle/.test(key) ? 'Tell med toere og femmere' : 'Tell med treere og firere', cols: 1, instr: REKKE, A: A.map((x) => rekke(...x)), B: B.map((x) => rekke(...x)) }; };
rekker('no1-telle-til-100|1:skip-counting#telle-til-100', [[12, 2], [15, 5]], [[24, 2], [30, 5]]);
rekker('no3-multiplikasjon|2:skip-count-3-4', [[12, 3], [16, 4]], [[15, 3], [20, 4]]);
rekker('year-3-math-middle|no3-multiplikasjon|2:skip-count-3-4', [[27, 3], [24, 4]], [[24, 3], [28, 4]]);
rekker('year-3-math-end|no3-multiplikasjon|2:skip-count-3-4', [[36, 3], [44, 4]], [[45, 3], [36, 4]]);

/* ------------------------------------------------ likt og ulikt: svaret står til høyre og til venstre, i skjema B omvendt */
P['nok-se-noye-og-tenk|K:same-different-visual'] = { pickA: ['→ grisen', '→ hunden'], pickB: ['→ dragen', '→ solsikka'] };

/* ------------------------------------------------ før og etter: økta handler om tallene til 20, så kortene spør over ti */
const naboer = (n) => seq(['[' + (n - 1) + ']', n, '[' + (n + 1) + ']']);
P['nok-tallene-til-20|K:before-after-back'] = { cols: 2, instr: 'Skriv tallet som kommer rett før, og tallet som kommer rett etter.', A: [naboer(17), naboer(19)], B: [naboer(18), naboer(16)] };

/* ------------------------------------------------ gangetabellen: ett vanskelig og ett lett stykke i hver form */
const gange = (a, b) => calc(`${a} · ${b} = [${a * b}]`, { free: true, fs: 34 }), GANGE = 'Regn ut gangestykket. Skriv svaret i ruta.';
const tabell = (key, A, B) => { P[key] = { cols: A.length, instr: GANGE, A: A.map((x) => gange(...x)), B: B.map((x) => gange(...x)) }; };
tabell(N3 + '|3:times-tables#gangetabellen-3', [[7, 8], [5, 5]], [[6, 8], [5, 4]]);
tabell('placement-multiplication-facts|' + N3 + '|3:times-tables#gangetabellen-2', [[3, 7], [4, 3]], [[3, 6], [4, 2]]);
P['placement-multiplication-facts|' + N3 + '|3:times-tables#gangetabellen'] = { cols: 2, instr: GANGE, A: [gange(10, 6)], B: [gange(10, 7)] };
// (3 · 7 og 3 · 6 står på 3-trinnet i nivåkartleggingen, så slutten av året spør 4-gangen)
P['year-3-math-end|' + N3 + '|3:times-tables#gangetabellen-2'] = { cols: 2, instr: GANGE, A: [gange(6, 4)], B: [gange(9, 4)] };
tabell('placement-multiplication-facts|' + N3 + '|3:times-tables#gangetabellen-3', [[7, 9], [6, 6]], [[9, 8], [7, 6]]);

/* ------------------------------------------------ samme omkrets: svaret er ingen smal stripe, og A og B har hver sin omkrets */
const rute = (r, c) => { const f = gridFig(Array.from({ length: r }, () => Array(c).fill(1)), 21); if (f.per !== 2 * (r + c)) K.die('omkrets ' + r + ' · ' + c); return { per: f.per, html: f.html, name: r + ' · ' + c }; };
const omkrets = (m, valg, riktig) => { const M = rute(...m), V = valg.map((x) => rute(...x)); if (V.filter((x) => x.per === M.per).length !== 1 || V[riktig].per !== M.per || valg.some((x) => Math.min(...x) < 2)) K.die('samme omkrets: ' + M.name); return choose(V, riktig, { gap: 22, style: 'padding:8px', fig: () => '<span style="padding-bottom:6px">' + M.html + '</span>' }); };
P['no3-areal-og-omkrets|3:same-perimeter'] = { cols: 1, instr: 'Sett ring rundt rektangelet som har samme omkrets som det øverste.', A: [omkrets([3, 5], [[3, 4], [2, 6]], 1)], B: [omkrets([4, 5], [[3, 6], [4, 6]], 0)] };

/* ------------------------------------------------ kort med navn fra arkets egne sider */
// ett hopp framover og ett tilbake i hundrerruta i begge
P['no2-hundrerruta-og-tallinja|2:hundreds-chart-moves'] = { pickA: [' 59 → 80', ' 42 → 23'], pickB: [' 76 → 57', ' 43 → 64'] };
P['no3-avrunding-og-likevekt|3:balance-equations'] = { pickA: ['14 \\+ 2 7 \\+ → 9'], pickB: ['12 \\+ 5 9 \\+ → 8'] };
// lommebøkene: 35 kr mot 22 kr, og 35 kr mot 26 kr på den andre siden
P['no1-maling-og-penger|1:coins#maling-og-penger'] = { pickA: ['→ 1:1010105$'], pickB: ['→ 1:20105$'] };

// det riktige svaret står ikke på samme plass i versjon A og versjon B, og ikke på samme plass i begge kortene
P['year-k-math-middle|nok-storrelse-og-plassering|K:position-words#storrelse-og-plassering'] = { pickA: ['→ sauen$', '→ dragen$'], pickB: ['→ sykkelen$', '→ eplet$'] };
P['year-k-math-middle|nok-flere-faerre-like-mange|K:compare-groups#flere-faerre-like-mange-3'] = { pickA: ['→ 8$'], pickB: ['→ 7$'] };
P['year-k-math-middle|nok-flere-faerre-like-mange|K:compare-groups#flere-faerre-like-mange-2'] = { pickA: ['cat@3x\\.webp\\|.*dolphin'], pickB: ['watermelon@3x\\.webp\\|.*apple'] };
P['year-2-math-end|no2-klokka-kalenderen-penger|2:calendar'] = { pickA: ['28\\. mars', '12\\. juni'], pickB: ['20\\. oktober', '11\\. november'] };
// (seks datoer i alt: slutten av 2. trinn bruker fire, starten av 3. trinn de to andre)
P['year-3-math-beginning|no2-klokka-kalenderen-penger|2:calendar'] = { pickA: ['9\\. februar'], pickB: ['29\\. desember.*tirsdag (?:man|ons)dag'] };
// ett stykke med minus og ett med pluss, ikke to med samme svar; og ingen pyramide av bare enere
P['year-1-math-middle|no1-addisjon-og-subtraksjon-til-10|1:missing-number-equations'] = { pickA: ['8\\D*= 3 → 5$', '\\+ 6 = 8 → 2$'], pickB: ['8\\D*= 4 → 4$', '\\+ 4 = 7 → 3$'] };
P['year-1-math-middle|no1-dobling-og-tallpyramider|1:number-walls'] = { pickA: ['→ 4\\|5\\|9$'], pickB: ['→ 5\\|5\\|10$'] };

module.exports = { P };
