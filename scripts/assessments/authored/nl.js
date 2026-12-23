'use strict';
/**
 * Kaartjes die voor de rekentoetsen met de hand zijn geschreven of bij naam gekozen, na de nakijkronde van 2026-12-22: per versie één
 * makkelijke en één lastige kant (kwart over én kwart voor, een deelsom mét en een zonder rest), het lege deel van een splitsing
 * niet altijd links, over een tiental heen, en de tafels van 2, 5 en 10 in één onderdeel. Motor: kit.js (elke som wordt nagerekend).
 * Sleutel: «toets|les», bij schooljaar en instap «toets|blok|les». pickA/pickB kiezen kaartjes van het werkblad zelf bij hun naam.
 */
const K = require('./kit.js');
const { calc, seq, choose, balance, cubes, count, frame, many, thermo } = K;
const P = {};
const KEER = 'nl2-keersommen-en-tafels', KLOK2 = 'nl2-klok-kalender-geld', SPLITS = 'nlk-splitsen', TAFELS = 'nl3-de-tafels', BOND = 'K:number-bonds-k';
const TABLE = '3:times-tables';

/* ------------------------------------------------ groep 2: splitsen. Versie A mist het linkerdeel, versie B het rechterdeel */
const splits = (heel, deel, links) => (ctx) => {
  const rest = heel - deel; if (rest < 1) K.die('splitsen ' + heel + ' / ' + deel);
  const rond = (x, y, inhoud, kleur) => `<div style="position:absolute;left:${x}px;top:${y}px;width:64px;height:64px;box-sizing:border-box;border:3px solid #146B5E;border-radius:50%;background:${kleur};display:flex;align-items:center;justify-content:center;font-family:'Baloo 2',cursive;font-weight:700;font-size:32px;color:#3A3530">${inhoud}</div>`;
  const leeg = ctx.box(rest).replace('class="fa-box"', 'class="fa-box fa-splits"');
  return K.card(`<style>.fa-splits{border:0!important;background:transparent!important;width:52px!important;height:52px!important;font-size:30px}</style><div style="position:relative;width:214px;height:160px"><svg width="214" height="160" viewBox="0 0 214 160" style="position:absolute;left:0;top:0"><path d="M107 40 L38 122 M107 40 L176 122" stroke="#146B5E" stroke-width="3"/></svg>${rond(75, 2, heel, '#E4F2EE')}${rond(6, 92, links ? leeg : deel, '#fff')}${rond(144, 92, links ? deel : leeg, '#fff')}</div>`);
};
const splitsen = (key, heel, A, B) => { P[key] = { cols: 2, instr: 'Bovenaan staat ' + heel + ', dat is alles samen. Hoeveel hoort er in de lege cirkel?', A: A.map((d) => splits(heel, d, true)), B: B.map((d) => splits(heel, d, false)) }; };
splitsen(SPLITS + '|' + BOND, 5, [3, 1], [4, 2]);
splitsen(SPLITS + '|' + BOND + '#splitsen-2', 6, [2, 5], [3, 4]);
splitsen(SPLITS + '|' + BOND + '#splitsen-6', 10, [7, 5], [9, 6]);
splitsen('placement-addition-subtraction-facts|' + SPLITS + '|' + BOND, 5, [2], [1]);
// (de instap vraagt per stap twee kaartjes waar dat past; vier is het andere getal van vijf)
P['placement-addition-subtraction-facts|' + SPLITS + '|' + BOND].A.push(splits(5, 4, true)); P['placement-addition-subtraction-facts|' + SPLITS + '|' + BOND].B.push(splits(5, 3, false));

/* ------------------------------------------------ groep 2: weghalen in het tienraam. Wat eraf gaat, wisselt */
const weg = (n, eraf) => count(frame(n, eraf), n - eraf);
P['nlk-erbij-en-eraf|K:take-away'] = { cols: 2, instr: 'De doorgestreepte stippen zijn weg. Schrijf op hoeveel er over zijn.', A: [weg(8, 3), weg(6, 2)], B: [weg(9, 3), weg(5, 2)] };

/* ------------------------------------------------ groep 3: twee groepen tussen 11 en 17 */
const groep = (p, n) => `<span style="display:inline-block">${many(p, n, 24, 5)}</span>`;
const teken = (p, a, b) => choose(['>', '<', '='], a > b ? 0 : a < b ? 1 : 2, { fig: () => `<div style="display:flex;align-items:center;gap:26px">${groep(p, a)}<span style="width:44px;height:44px;border:2px dashed #C8BFAE;border-radius:50%;flex:0 0 auto"></span>${groep(p, b)}</div>`, gap: 18 });
P['nl1-getallen-tot-20|1:compare-order-two-digit'] = { cols: 1, instr: 'Tel de twee groepen. Omcirkel het teken dat ertussen hoort.', A: [teken('animals/elephant', 14, 11)], B: [teken('fruits/lemon', 12, 17)] };

/* ------------------------------------------------ groep 3: 1 minder en 1 meer, ook over een tiental heen */
const buren = (n) => seq(['[' + (n - 1) + ']', n, '[' + (n + 1) + ']']), BUUR = 'Schrijf voor het getal wat 1 minder is, en erachter wat 1 meer is.', EEN = '1:one-ten-more-less';
const buur = (key, A, B) => { P[key] = { cols: 2, instr: BUUR, A: A.map(buren), B: B.map(buren) }; };
buur('nl1-tellen-tot-100|' + EEN, [72, 60], [77, 49]);
buur('year-1-math-end|nl1-tellen-tot-100|' + EEN, [83, 40], [86, 30]);
buur('year-2-math-beginning|nl1-tellen-tot-100|' + EEN, [64, 90], [57, 80]);

/* ------------------------------------------------ groep 4: de tafels van 2, 5 en 10 in één onderdeel; in groep 5 terug aan het begin */
const keer = (a, b) => calc(`${a} × ${b} = [${a * b}]`, { fs: 32 }), REKEN = 'Reken elke keersom uit je hoofd uit. Schrijf het antwoord in het vakje.';
const tafels = (key, A, B, o = {}) => { P[key] = { cols: A.length, instr: REKEN, A: A.map((x) => keer(...x)), B: B.map((x) => keer(...x)), ...o }; };
const T25 = { sheet: 'De tafels van 2, 5 en 10', also: [{ lesson: 7, title: 'De tafel van 2' }, { lesson: 9, title: 'De tafel van 5' }] };
tafels(TAFELS + '|' + TABLE + '#de-tafels-2', [[4, 6], [7, 6]], [[3, 6], [5, 6]]);   // (een feit telt als hetzelfde in beide richtingen: 5 × 7 en 7 × 5)
tafels(TAFELS + '|' + TABLE + '#de-tafels-3', [[7, 7], [3, 7]], [[8, 7], [4, 7]]);
tafels(TAFELS + '|' + TABLE + '#de-tafels-5', [[3, 8], [6, 8]], [[4, 8], [9, 8]]);
tafels(TAFELS + '|' + TABLE + '#de-tafels-6', [[4, 9], [7, 9]], [[9, 9], [6, 9]]);   // (zestien verschillende feiten: geen som van versie A staat omgedraaid in versie B)
tafels(KEER + '|' + TABLE + '#keersommen-en-tafels', [[3, 2], [8, 5], [6, 10]], [[4, 2], [9, 5], [7, 10]], T25);
tafels('year-2-math-middle|' + KEER + '|' + TABLE + '#keersommen-en-tafels', [[6, 2], [5, 5], [9, 10]], [[7, 2], [2, 5], [8, 10]], T25);
tafels('year-3-math-beginning|' + KEER + '|' + TABLE + '#keersommen-en-tafels', [[7, 5], [8, 2]], [[3, 5], [9, 2]], { sheet: 'De tafels van 2 en 5', also: T25.also });
tafels('placement-multiplication-facts|' + KEER + '|' + TABLE + '#keersommen-en-tafels', [[5, 10], [3, 10]], [[4, 10], [2, 10]]);
tafels('placement-multiplication-facts|' + TAFELS + '|' + TABLE + '#de-tafels-3', [[8, 8]], [[6, 6]], { cols: 2, sheet: 'De tafels van 6, 7 en 8', also: [{ lesson: 3, title: 'De tafel van 6' }, { lesson: 6, title: 'De tafel van 8' }] });   // (de andere moeilijke sommen vraagt de bloktoets al)

/* ------------------------------------------------ groep 4: per versie een keer kwart over en een keer kwart voor */
const kwart = (key, A, B) => { P[key] = { seeds: 60, pickA: A.map((t) => '→ ' + t + '$'), pickB: B.map((t) => '→ ' + t + '$') }; };
const KW = '2:time-5-min-quarter';
kwart(KLOK2 + '|' + KW, ['11:45', '8:15'], ['4:45', '10:15']);
kwart('year-2-math-end|' + KLOK2 + '|' + KW, ['1:15', '2:45'], ['5:15', '8:45']);
kwart('year-3-math-beginning|' + KLOK2 + '|' + KW, ['2:15', '9:45'], ['7:15', '5:45']);

/* ------------------------------------------------ groep 5 */
// een inhoud en geen streepje: de blokkenbouwsels hebben twee lagen of meer
const bouw = (b, d, h) => { const c = cubes(Array.from({ length: d }, () => Array(b).fill(h)), 24); if (c.n !== b * d * h) K.die('blokken'); return count(c.html, c.n); };
P['nl3-omtrek-en-oppervlakte|3:volume-cubes'] = { cols: 2, instr: 'Tel alle blokjes, ook de blokjes die je niet ziet. Schrijf op hoeveel het er zijn.', A: [bouw(3, 2, 2), bouw(2, 2, 2)], B: [bouw(4, 2, 2), bouw(3, 2, 3)] };
// delen met rest: per versie één keer een rest en één keer niets over
const rest = (n, d) => { const q = Math.floor(n / d), r = n % d; if (q > 10) K.die('delen ' + n); return calc(`${n} : ${d} = [${q}] rest [${r}]`, { free: true, fs: 28 }); };
P['nl3-delen|3:division-remainder#delen'] = { cols: 2, instr: 'Reken de deelsom uit. Schrijf het antwoord en de rest op. Gaat de som op? Schrijf dan 0 bij de rest.', A: [rest(38, 5), rest(35, 5)], B: [rest(38, 4), rest(32, 4)] };
P['nl3-cijferend-optellen-aftrekken|3:balance-equations'] = { cols: 1, instr: 'Links en rechts moet evenveel zijn. Schrijf het getal dat ontbreekt.', A: [balance('140 + 30', '130 + [40]')], B: [balance('240 + 50', '230 + [60]')] };
P['nl3-gewicht-inhoud-temperatuur|3:thermometer'] = { cols: 2, instr: 'Lees de thermometer af. Schrijf de temperatuur op.', A: [thermo(12, 0, 40), thermo(31, 0, 40)], B: [thermo(27, 0, 40), thermo(8, 0, 40)] };

// eerlijk delen in groep 2: per versie een ander aantal; verhaaltjes: per versie één keersom en één deelsom
const pak = (key, A, B, o = {}) => { P[key] = { pickA: A, pickB: B, ...o }; };
// keer tientallen: geen tafelsom die een ander deel van dezelfde versie al vraagt (die staat dan met antwoord op het blad)
const TIEN = 'nl3-de-tafels|3:times-tables#de-tafels-9', zonder = (...n) => ['→ (?!' + n.join('|') + ')\\d+\\|', '→ (?!' + n.join('|') + ')\\d+\\|'];
pak(TIEN, zonder(24, 42, 49, 21, 48, 36, 63, 12, 27, 4, 6, 8, 9, 10), zonder(4, 6, 8, 9, 10, 16, 18, 30, 56, 28, 32, 72, 81, 54));
pak('year-3-math-end|' + TIEN, zonder(4, 6, 8, 9, 10, 12, 14, 15, 16, 18, 20, 24, 27, 36, 54), zonder(56, 28, 40));
pak('year-3-math-middle|' + TIEN, zonder(4, 6, 8, 9, 10, 12, 30, 15, 42), zonder(35, 16));

pak('nlk-erbij-en-eraf|2:share-and-group', ['→ 3$'], ['→ 4$']);
pak('nl3-verhaaltjessommen-en-geld|3:muldiv-word-problems#verhaaltjessommen-en-geld-2', ['^Daan vult 4 zakken', '^Luuk heeft 18 aardbeien'], ['^Sem vult 3 zakken', '^Tess heeft 30 peren'], { instr: 'Lees elk verhaaltje. Bedenk eerst wat het vraagt. Schrijf dan het antwoord op.' });

pak('nl2-eerlijk-delen-en-breuken|2:equal-shares-shapes#eerlijk-delen-en-breuken', ['^3 4'], ['^1 4']);   // groep 4: helften en kwarten, geen derden

pak('nl2-meten|2:compare-lengths#meten', ['^Op een rol zit 81 cm.*→ 26$'], ['^Het hek bij de tuin is 41 m.*→ 25$']);

// twee stappen: per versie eerst een keersom en eerst een deelsom
P['nl3-verhaaltjessommen-en-geld|3:two-step-word-problems#verhaaltjessommen-en-geld'] = { cols: 1, instr: 'Lees het verhaal. Schrijf eerst som a op en dan som b. Schrijf het antwoord in het vakje.',
  A: [K.story({ text: 'In elke zak zitten 5 appels. Juf Noor koopt 4 zakken. De klas eet 6 appels op. Hoeveel appels zijn er nog?', steps: ['4 × 5 = 20', '20 − 6 = 14'], answer: '14', unit: 'appels' }),
    K.story({ text: 'Finn verdeelt 32 knikkers eerlijk over 4 zakjes. Daarna doet hij in elk zakje nog 5 knikkers erbij. Hoeveel knikkers zitten er nu in één zakje?', steps: ['32 : 4 = 8', '8 + 5 = 13'], answer: '13', unit: 'knikkers' })],
  B: [K.story({ text: 'Op elk dienblad staan 8 bekers melk. Er zijn 3 dienbladen. De kinderen pakken 9 bekers. Hoeveel bekers staan er nog?', steps: ['3 × 8 = 24', '24 − 9 = 15'], answer: '15', unit: 'bekers' }),
    K.story({ text: 'Sara plakt 36 stickers op 4 bladzijden, op elke bladzijde evenveel. Daarna plakt ze er op elke bladzijde nog 5 bij. Hoeveel stickers zitten er nu op één bladzijde?', steps: ['36 : 4 = 9', '9 + 5 = 14'], answer: '14', unit: 'stickers' })] };

pak('nl2-verhaaltjessommen-tot-100|2:two-step-word-problems#verhaaltjessommen-tot-100-2', ['zitten \\d+ (citroenen|sinaasappels) en in een blauwe'], ['zitten \\d+ (appels|aardbeien) en in een blauwe']);
P['nl2-verhaaltjessommen-tot-100|2:two-step-word-problems#verhaaltjessommen-tot-100-3'] = { cols: 1, instr: 'Lees het verhaal. Schrijf eerst som a op en dan som b. Schrijf het antwoord in het vakje.',
  A: [K.story({ text: 'Mila heeft 35 kralen. Ze krijgt er 20 bij. Daarna rijgt ze er 18 aan een ketting. Hoeveel kralen heeft ze over?', steps: ['35 + 20 = 55', '55 − 18 = 37'], answer: '37', unit: 'kralen' })],
  B: [K.story({ text: 'Omar heeft 24 knikkers. Hij wint er 30. Daarna geeft hij er 15 aan zijn zusje. Hoeveel knikkers heeft hij nog?', steps: ['24 + 30 = 54', '54 − 15 = 39'], answer: '39', unit: 'knikkers' })] };

pak('nl3-gewicht-inhoud-temperatuur|2:mass-grams#gewicht-inhoud-temperatuur', ['→ 550$'], ['→ 650$'], { instr: 'Lees de maatbeker af. Let op de kleine streepjes. Schrijf op hoeveel milliliter erin zit.' });
pak('nl1-klok-kalender-geld|1:days-months-seasons#klok-kalender-geld', ['mei\\s*januari'], ['december\\s*september']);
pak('nl2-meten|2:compare-lengths', ['.'], ['.'], { instr: 'Tel de hokjes onder de twee voorwerpen. Schrijf op hoeveel hokjes het ene langer is dan het andere.' });

pak('nl3-verhaaltjessommen-en-geld|3:muldiv-word-problems', ['^Er zijn 40 kinderen', '^In elke zak zitten 9 knikkers'], ['^Er liggen 35 tulpen', '^In elke la liggen 9 lepels']);

/* ------------------------------------------------ eind groep 3: de dubbelsom helpt bij de bijna-dubbele */
const dubbel = (a, b) => calc([`${a} + ${a} = [${2 * a}]`, `${a} + ${b} = [${a + b}]`], { fs: 28 });
P['year-1-math-end|nl1-verdubbelen-en-halveren|1:near-doubles'] = { cols: 2, instr: 'Reken eerst de bovenste som uit. Die helpt je bij de som eronder.', A: [dubbel(7, 8), dubbel(5, 6)], B: [dubbel(9, 8), dubbel(6, 5)] };

/* ------------------------------------------------ groep 2: elke versie heeft één keer 'meer' en één keer 'evenveel', en even grote aantallen */
const MM = 'nlk-meer-minder-evenveel|K:compare-groups';
for (const c of ['', 'year-k-math-beginning|', 'year-k-math-middle|', 'year-k-math-end|', 'year-1-math-beginning|']) pak(c + MM, ['→ top$', '→ same$'], ['→ bottom$', '→ same$']);
// even/oneven en meer/minder dan: versie B staat in een andere volgorde dan versie A
pak('nl1-verdubbelen-en-halveren|1:odd-even-pairs', ['→ oneven$', '→ even$'], ['→ even$', '→ oneven$']);
// the check of the year: one box a form (two boxes a form, odd and even in both, ask the same item in A and in B: gate T11)
pak('year-2-math-beginning|nl1-verdubbelen-en-halveren|1:odd-even-pairs', ['→ oneven$'], ['→ even$']);
// het midden van groep 3: verdubbelen en halveren met getallen die geen andere toets vraagt
const dubbelVan = (n) => calc('Het dubbele van ' + n + ' is [' + 2 * n + ']', { fs: 25 }), helft = (n) => calc('De helft van ' + n + ' is [' + n / 2 + ']', { fs: 25 });
P['year-1-math-middle|nl1-verdubbelen-en-halveren|1:doubles-halves'] = { cols: 2, instr: 'Verdubbelen of halveren? Lees de zin en schrijf het getal op.', A: [dubbelVan(4), helft(12)], B: [dubbelVan(5), helft(8)] };
pak('placement-place-value|nl3-getallen-tot-1000|2:compare-order-3-digit', ['→ (>|&gt;)$', '→ (<|&lt;)$'], ['→ (<|&lt;)$', '→ (>|&gt;)$']);
pak('year-1-math-beginning|nlk-tellen-tot-10|K:count-how-many', ['→ [67]$', '→ [89]$'], ['→ [67]$', '→ [89]$']);
pak('year-1-math-beginning|nlk-vormen|K:count-sides', ['→ 4$'], ['→ [356]$']);
pak('year-k-math-beginning|nlk-tellen-tot-10|K:subitize', ['→ 2$', '→ 5$'], ['→ 3$', '→ 4$']);
pak('year-k-math-beginning|nlk-tellen-tot-10|K:count-how-many', ['→ [345]$', '→ [678]$'], ['→ [345]$', '→ [678]$'], { level: 2 });

pak('year-k-math-end|nlk-tellen-tot-20|K:count-how-many#tellen-tot-20', ['→ 17$', '→ 13$'], ['→ 16$', '→ 12$']);   // andere aantallen dan de bloktoets (18 en 15, 19 en 14)

Object.assign(P, require('./nl-lit-k.js').P);   // (nl-units-k) de letterstap van de ladder letters en klanken
Object.assign(P, require('./nl-math-gaps.js').P);   // dag en klok, meten en wegen, welk stuk past
Object.assign(P, require('./nl-lit-2.js').P);   // taal: de ladders globaalwoorden en zinnen schrijven

module.exports = { P };
