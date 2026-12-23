#!/usr/bin/env node
/**
 * The Norwegian curriculum pages (Daily Teaching System, Part 6). LK20 states its kompetansemål "etter 2. trinn", "etter 3.
 * trinn" (matematikk) or "etter 2. trinn", "etter 4. trinn" (the other subjects), without headings below them and without
 * public numbers: a line of a page is one such set, with the lessons under it. Teachers type "kompetansemål etter 2. trinn",
 * "kompetansemål matematikk 2. trinn" (docs/SEO/daily-system-demand/report.no.md).
 *
 *   node scripts/curriculum-pages/lists/build-no-defs.js [--out=<file>]
 *   then node scripts/curriculum-pages/assemble.js --loc=no
 *
 * The matematikk page can be built today (the emner are live). Norsk, naturfag and samfunnsfag follow with their emner: a page
 * needs 15 mål with lessons, or 8 when that is at least 80 % of its mål. (2026-12-22) The page for skolestart shows the
 * fagområde «Antall, rom og form» of the Rammeplan for barnehagen, which holds for every child before school starts.
 */
'use strict';
const PAGES = [
  {
    id: 'lk20-matematikk-1-3', registry: 'no', framework: 'lk20-matematikk', partsTitle: 'Matematikk', subject: 'math', grades: ['1-2', '3'], gradeLabel: '1.–3. trinn',
    slug: 'kompetansemal-matematikk-1-3-trinn',
    title: 'Kompetansemål i matematikk etter 2. og 3. trinn, med våre økter',
    metaTitle: 'Kompetansemål matematikk etter 2. og 3. trinn (LK20)',
    metaDescription: 'Kompetansemålene i matematikk etter 2. og 3. trinn i LK20: hvor mange av målene øktene våre dekker, og alle økter og arbeidsark ordnet etter emne.',
    // (the review of 2026-12-22) two aims after 3. trinn stood without lessons although these lessons teach them
    place: [
      ['no1-addisjon-og-subtraksjon-til-10', 7, 'KM13244', 'teaches', 'the four facts of a family: addition and subtraction belong together'],
      ['no1-dobling-og-tallpyramider', 4, 'KM13244', 'teaches', 'thinks addition to subtract'],
      ['no1-dobling-og-tallpyramider', 5, 'KM13244', 'teaches', 'the four facts of a family within 20'],
      ['no2-regnestrategier-til-20', 6, 'KM13244', 'teaches', 'finds 13 − 8 by thinking 8 + ? = 13'],
      ['no2-regnestrategier-til-20', 2, 'KM13254', 'teaches', 'uses a known double in mental arithmetic'],
      ['no3-gangetabellen', 4, 'KM13254', 'teaches', 'doubling and halving'],
      ['no3-gangetabellen', 5, 'KM13254', 'teaches', 'finds the table of 8 by doubling three times'],
    ],
  },
  // (2026-12-22, no-units-1 and no-units-2) the emner of 1. and 2. trinn
  {
    id: 'lk20-norsk', registry: 'no', framework: 'lk20-norsk', partsTitle: 'Norsk', subject: 'ela', grades: ['1-2', '3-4'], gradeLabel: '1.–3. trinn',
    slug: 'kompetansemal-norsk-1-2-trinn',
    title: 'Kompetansemål i norsk etter 2. og 4. trinn, med økter til 1.–3. trinn',
    metaTitle: 'Kompetansemål norsk etter 2. og 4. trinn (LK20), med økter',
    metaDescription: 'Kompetansemålene i norsk etter 2. og 4. trinn i LK20, med øktene og arbeidsarkene våre til 1.–3. trinn: lesing, skriving, rettskriving, nynorsk og muntlig.',
  },
  // (no-units-k) the language year of the barnehage
  {"id":"rammeplan-kommunikasjon-sprak-tekst","registry":"no","framework":"rammeplan-barnehagen","areas":["RP.9.1"],"partsTitle":"Fagområdet","subject":"literacy","grades":["P"],"unitGrades":["K"],"gradeLabel":"barnehagens siste år","slug":"rammeplan-kommunikasjon-sprak-og-tekst","title":"Kommunikasjon, språk og tekst i rammeplanen, med øktene våre til de eldste barna i barnehagen","metaTitle":"Kommunikasjon, språk og tekst i rammeplanen: økter","metaDescription":"Fagområdet kommunikasjon, språk og tekst i Rammeplan for barnehagen, punkt for punkt, med øktene våre: rim, lyder, samtale, bøker og lekeskrift.","notGoals":{"RP.9.1.8":"a sentence of the introduction of the fagområde, no point under «skal barnehagen bidra til at barna»","RP.9.1.9":"a sentence of the introduction of the fagområde, no point under «skal barnehagen bidra til at barna»","RP.9.1.10":"a sentence of the introduction of the fagområde, no point under «skal barnehagen bidra til at barna»","RP.9.1.11":"a sentence of the introduction of the fagområde, no point under «skal barnehagen bidra til at barna»"}},
  {
    id: 'rammeplan-antall-rom-form', registry: 'no', framework: 'rammeplan-barnehagen', areas: ['RP.9.5'], partsTitle: 'Fagområdet', subject: 'math', grades: ['P'], gradeLabel: 'barnehagens siste år',
    slug: 'rammeplan-antall-rom-og-form',
    title: 'Antall, rom og form i rammeplanen, med våre økter til de eldste barna i barnehagen',
    metaTitle: 'Antall, rom og form i rammeplanen: økter til barnehagen',
    metaDescription: 'Fagområdet antall, rom og form i Rammeplan for barnehagen: hvor mange av punktene øktene våre arbeider med, og alle økter og arbeidsark til de eldste barna.',
    // (the review of 2026-12-22, forskrift om rammeplan for barnehagen on lovdata.no: seven points under «skal barnehagen bidra til at barna»)
    notGoals: { 'RP.9.5.8': 'a sentence of the introduction of the fagområde, no point under «skal barnehagen bidra til at barna»', 'RP.9.5.9': 'a sentence of the introduction of the fagområde, no point under «skal barnehagen bidra til at barna»' },
  },
];
module.exports = PAGES;
if (require.main === module) require('./_write-defs.js')('no', PAGES);
