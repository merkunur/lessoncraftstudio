'use strict';
/**
 * scripts/assessments/authored/nl-lit-2.js (nl-units-2, 2026-12-22): de kaartjes van twee korte ladders voor taal, groep 3 en 4:
 * ‘globaalwoorden’ (placement-sight-words) en ‘zinnen schrijven’ (placement-sentence-writing). Elke stap heeft twee kaartjes; versie B
 * vraagt hetzelfde met andere woorden, en het goede antwoord staat nooit twee keer op dezelfde plek binnen een stap (nagekeken onderaan).
 * De kaartjes zelf tekent types/_shared/native/nl.units-2-checks.js; de stappen staan in placement/steps.nl.json.
 */
const path = require('path');
const N = require(path.join(__dirname, '..', '..', 'worksheet-gen', 'types', '_shared', 'native', 'nl.units-2-checks.js'));
const P = {}, rng = { shuffle: (a) => a };
const step = (key, type, instr, A, B, o = {}) => {
  for (const [f, L] of [['A', A], ['B', B]]) if (!L[0].write && new Set(L.map((x) => x.rij0.indexOf(x.goed))).size < L.length) throw new Error('nl-lit-2: ' + key + ' ' + f + ': twee antwoorden op dezelfde plek');
  const draw = (x) => () => N.card(rng, x.write ? { type, les: 'ladder', kind: 'x', ...x } : { type, les: 'ladder', kind: 'x', ...x, opts: [x.goed, ...x.rij0.filter((w) => w !== x.goed)], vast: x.rij0 });
  P[key] = { type, cols: o.cols || 2, instr, css: N.css, A: A.map(draw), B: B.map(draw) };
};

/* ------------------------------------------------ het klankdictee: de woorden bij naam, zodat geen woord van de bloktoets (wol, lief, tuin, dik) terugkomt */
const DICTEE = 'nl1-taal-woorden-opschrijven|1:sound-dictation#klankdictee-luister-hak-en-schrijf', pak = (key, A, B) => { P[key] = { type: 'G1-163', instr: 'Luister naar het woord. Hak het in klanken en schrijf het op.', pickA: A.map((w) => '→ ?' + w + '$'), pickB: B.map((w) => '→ ?' + w + '$') }; };
pak('year-2-literacy-beginning|' + DICTEE, ['zoen', 'bel'], ['kook', 'tak']);
pak('placement-spelling-patterns|' + DICTEE, ['rug', 'zeep'], ['bek', 'heet']);

/* ------------------------------------------------ begin groep 4: eigen verhaaltjes, want de instaptoets lezen van groep 3 gebruikt de laatste kaartjes van het blad */
const verhaal = (tekst, q, goed, ...rij0) => ({ tekst, q, goed, rij0 });
step('year-2-literacy-beginning|nl1-taal-verhalen-lezen|1:story-key-details#zoek-het-antwoord-in-het-verhaal', 'G1-579', 'Lees het verhaaltje en de vraag. Zet een kring om het goede antwoord.',
  [verhaal(['Emma zoekt haar want.', 'Hij ligt niet in de gang.', 'De hond heeft hem in zijn mand.'], 'Waar is de want?', 'in de mand', 'in de gang', 'in de mand', 'in de kast'),
    verhaal(['Het regent hard.', 'Bas pakt de paraplu.', 'Sofie danst in een plas.'], 'Wie danst er?', 'Sofie', 'Bas', 'de hond', 'Sofie')],
  [verhaal(['Kees zoekt zijn bal.', 'Hij ligt niet in de schuur.', 'De bal ligt op het dak.'], 'Waar is de bal?', 'op het dak', 'in de schuur', 'in de sloot', 'op het dak'),
    verhaal(['Het is feest.', 'Papa blaast een ballon op.', 'Milan hangt de vlag op.'], 'Wie hangt de vlag op?', 'Milan', 'Milan', 'papa', 'oma')]);

// (de vier zinnen die het blad van groep 3 nog over heeft; de goede zin staat in elke versie op twee plekken)
const heel = (z, plek) => { const rij0 = [z[0].toLowerCase() + z.slice(1), z.slice(0, -1)]; if (plek === 2) rij0.reverse(); rij0.splice(plek - 1, 0, z); return { goed: z, rij0 }; };
step('year-2-literacy-beginning|nl1-taal-hoofdletters-en-alfabet|K:capital-letter#een-zin-begint-met-een-hoofdletter-en', 'G1-718', 'Zet een kring om de zin die helemaal goed geschreven is.',
  [heel('De kat zit op de mat.', 3), heel('De bus stopt bij de brug.', 1)], [heel('Het is koud in de tent.', 2), heel('De slak kruipt op een blad.', 3)]);

/* ------------------------------------------------ globaalwoorden */
const W = 'placement-sight-words|';
const hoor = (goed, ...rij0) => ({ says: `Zoek het woordje: ${goed}.`, oor: 1, goed, rij0 });
step(W + 'nl1-taal-nieuwe-letters|K:sight-words-reading#leeswoordjes-in-een-keer-de-een-het', 'K-392', 'Luister naar het woordje. Zoek het en zet er een kring om.',
  [hoor('het', 'een', 'het', 'de', 'en'), hoor('een', 'en', 'de', 'nee', 'een')], [hoor('de', 'een', 'het', 'de', 'en'), hoor('het', 'het', 'nee', 'de', 'een')]);
const zin = (a, z, goed, ...rij0) => ({ zin: [a, z], goed, rij0 });
step(W + 'nl1-taal-haai-beer-leeuw|1:flash-words#flitswoorden-vlot-lezen-en-terugvinden', 'G1-967', 'Lees de zin. Welk woordje ontbreekt? Zet er een kring om.',
  [zin('Hij speelt', 'de bal.', 'met', 'is', 'met', 'dat'), zin('Wij', 'in de klas.', 'zijn', 'naar', 'is', 'zijn')], [zin('De staart', 'de kat is lang.', 'van', 'van', 'is', 'hij'), zin('Ik wil', 'een koek.', 'nog', 'zijn', 'nog', 'van')]);
step(W + 'nl1-taal-zinnen-lezen|1:cloze#welk-woord-past-in-de-zin', 'G1-350', 'Lees de zin. Welk woord hoort op de open plek? Zet er een kring om.',
  [zin('Met een', 'knip je papier.', 'schaar', 'lepel', 'bezem', 'schaar'), zin('De', 'blaft hard.', 'hond', 'hond', 'vis', 'slak')], [zin('Met een', 'eet je soep.', 'lepel', 'schaar', 'lepel', 'bezem'), zin('De', 'miauwt zacht.', 'kat', 'vis', 'slak', 'kat')]);
const vraag = (q, a, goed) => ({ vraag: [q, a], goed, rij0: ['wie', 'wat', 'waar'] });
step(W + 'nl1-taal-zinnen-lezen|1:question-words#wie-wat-of-waar', 'G1-353', 'Lees de vraag en het antwoord. Met welk woord begint de vraag? Zet er een kring om.',
  [vraag('staat de melk?', 'In de koelkast.', 'waar'), vraag('helpt mij met rekenen?', 'De juf.', 'wie')], [vraag('wast de auto?', 'Mijn oom.', 'wie'), vraag('ligt de bal?', 'Achter het huis.', 'waar')]);

/* ------------------------------------------------ zinnen schrijven */
const Z = 'placement-sentence-writing|';
const over = (s) => ({ tekst: [s[0].toLowerCase() + s.slice(1, -1)], write: s, wit: 3 });
step(Z + 'nl1-taal-hoofdletters-en-alfabet|K:capital-letter#een-zin-begint-met-een-hoofdletter-en', 'G1-718', 'Schrijf de zin over. Zet de hoofdletter en de punt op de goede plek.',
  [over('Ik zie een boot.'), over('De kip legt een ei.')], [over('Ik ruik een roos.'), over('De muis eet een noot.')], { cols: 1 });
// (het eerste woord staat in het dikke vakje: zonder dat kan een zin ook met een ander woord beginnen of een vraag worden)
const hussel = (s, ...tegels) => { const w = s.slice(0, -1).split(' '); if ([...w].map((x) => x.toLowerCase()).sort().join() !== tegels.slice().sort().join() || tegels[0] === w[0].toLowerCase()) throw new Error('nl-lit-2: hussel ' + s); return { hussel: tegels, eerst: w[0].toLowerCase(), write: s, wit: 3 }; };
step(Z + 'nl1-taal-zinnen-lezen|1:unscramble-sentence#husselzinnen-zet-de-woorden-goed', 'G1-249', 'Maak een zin van de woorden. Begin met het woord in het dikke vakje. Denk aan de hoofdletter en de punt.',
  [hussel('Papa leest een boek.', 'een', 'papa', 'boek', 'leest'), hussel('De kat drinkt melk.', 'melk', 'drinkt', 'de', 'kat')], [hussel('Oma bakt een taart.', 'taart', 'bakt', 'oma', 'een'), hussel('De koe eet gras.', 'eet', 'de', 'gras', 'koe')], { cols: 1 });
const stop = (a, b, plek) => { const H = (s) => s[0].toUpperCase() + s.slice(1), w = a.split(' '), goed = `${H(a)}. ${H(b)}.`, f1 = `${H(a)}. ${b}.`, f2 = `${H(w.slice(0, -1).join(' '))}. ${H(w[w.length - 1])} ${b}.`; const rij0 = [f1, f2]; rij0.splice(plek - 1, 0, goed); return { goed, rij0 }; };
step(Z + 'nl2-taal-zinnen|2:sentence-boundaries#hoofdletter-en-punt-waar-stopt-de-zin', 'G2-274', 'Steeds staan er twee zinnen op een regel. Zet een kring om de regel die helemaal goed is.',
  [stop('de trein komt aan', 'wij stappen in', 3), stop('mijn soep is heet', 'ik wacht even', 1)], [stop('het fluitje gaat', 'de wedstrijd begint', 2), stop('mijn jas is nat', 'ik hang hem op', 3)]);
const namen = (goed, f1, f2, plek) => { const rij0 = [f1, f2]; rij0.splice(plek - 1, 0, goed); return { goed, rij0 }; };
step(Z + 'nl2-taal-zinnen|2:sentence-boundaries#namen-met-een-hoofdletter-punt-of-vraagteken', 'G2-282', 'Kijk goed naar de hoofdletters en naar het teken aan het eind. Zet een kring om de zin die helemaal goed is.',
  [namen('Woont Sanne in Zwolle?', 'Woont sanne in Zwolle?', 'Woont Sanne in Zwolle.', 2), namen('Vandaag gaat Omar naar Assen.', 'Vandaag gaat Omar naar assen.', 'Vandaag gaat omar naar Assen.', 1)],
  [namen('Gaat Bilal naar Almere?', 'Gaat Bilal naar Almere.', 'Gaat bilal naar Almere?', 3), namen('Straks komt Lisa uit Leiden.', 'Straks komt Lisa uit leiden.', 'Straks komt lisa uit Leiden.', 2)]);
const plak = (a, z, goed, ...rij0) => ({ zin: [a, z], goed, rij0 });
step(Z + 'nl2-taal-zinnen|1:joining-words#twee-zinnen-plakken-met-en-maar-want', 'G1-594', 'Lees de zin. Welk woord past het best? Zet er een kring om.',
  [plak('Ik neem een boterham,', 'ik heb honger.', 'want', 'dus', 'want', 'maar'), plak('Ik wil fietsen,', 'mijn band is lek.', 'maar', 'maar', 'dus', 'want')],
  [plak('Ik doe het raam dicht,', 'het waait hard.', 'want', 'maar', 'dus', 'want'), plak('De zon schijnt,', 'het is koud.', 'maar', 'want', 'maar', 'dus')]);
module.exports = { P };
