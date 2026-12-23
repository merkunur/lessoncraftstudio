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
const INTRO_K = 'a sentence of the introduction of the fagområde, no point under «skal barnehagen bidra til at barna»';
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
  // (2026-12-23, no-units-world-1) the emner in naturfag of 1. trinn: eight of the ten aims after 2. trinn. Samfunnsfag, KRLE and mat og helse have no page yet: too few of
  // their aims are taught on 1. trinn alone (10 of 13, 7 of 13, 4 of 9); they come with 2. trinn (samfunnsfag) and 3. trinn (KRLE, mat og helse: aims after 4. trinn)
  // (2026-12-23, no-units-world-2) with the year of 2. trinn: naturfag 10 of 10 aims, samfunnsfag 12 of 13 (the aim on diversity waits for the Sami lessons). KRLE (10 of 13) and mat og
  // helse (7 of 9) are aims after 4. trinn: their pages come with 3. trinn
  // (2026-12-23, no-units-world-3) with the year of 3. trinn: the aims after 4. trinn too, and the pages of KRLE and mat og helse. The addresses of the first two pages stay
  // (2026-12-23, no-last5) KM14671, KM14728 and KM13624 are taught by three research lessons: the class takes its answers from Sami sources. Our own pages about Sami life stay held until a Sami reader has read them
  {
    id: 'lk20-naturfag', registry: 'no', framework: 'lk20-naturfag', partsTitle: 'Naturfag', subject: 'science', grades: ['1-2', '3-4'], gradeLabel: '1.–3. trinn',
    slug: 'kompetansemal-naturfag-2-trinn',
    title: 'Kompetansemål i naturfag etter 2. og 4. trinn, med økter til 1.–3. trinn',
    metaTitle: 'Kompetansemål naturfag etter 2. og 4. trinn (LK20)',
    metaDescription: 'Kompetansemålene i naturfag etter 2. og 4. trinn i LK20, med øktene og arbeidsarkene våre til 1.–3. trinn: natur, vær, kroppen, stoffer, energi og teknologi.',
    place: [
      ['no3-nat-hosting', 3, 'KM13819', 'teaches', 'the class explores its own nature area and discusses what it stands and what wears it down'],
    ],
  },
  {
    id: 'lk20-samfunnsfag', registry: 'no', framework: 'lk20-samfunnsfag', partsTitle: 'Samfunnsfag', subject: 'social', grades: ['1-2', '3-4'], gradeLabel: '1.–3. trinn',
    slug: 'kompetansemal-samfunnsfag-2-trinn',
    title: 'Kompetansemål i samfunnsfag etter 2. og 4. trinn, med økter til 1.–3. trinn',
    metaTitle: 'Kompetansemål samfunnsfag etter 2. og 4. trinn (LK20)',
    metaDescription: 'Kompetansemålene i samfunnsfag etter 2. og 4. trinn i LK20, med øktene og arbeidsarkene våre til 1.–3. trinn: demokrati, kart, historie, nettvett og miljø.',
  },
  {
    id: 'lk20-krle', registry: 'no', framework: 'lk20-krle', partsTitle: 'KRLE', subject: 'krle', grades: ['1-4'], gradeLabel: '1.–3. trinn',
    slug: 'kompetansemal-krle-4-trinn',
    title: 'Kompetansemål i KRLE etter 4. trinn, med økter til 1.–3. trinn',
    metaTitle: 'Kompetansemål KRLE etter 4. trinn (LK20), med økter',
    metaDescription: 'Kompetansemålene i KRLE etter 4. trinn i LK20, med øktene og arbeidsarkene våre til 1.–3. trinn: fortellinger, høytider, livssyn, kunst, filosofi og etikk.',
    place: [
      ['no1-sam-familien', 4, 'KM14594', 'teaches', 'two homes, one parent, four ways to eat together: the class describes different ways to live together in a family'],
    ],
  },
  {
    id: 'lk20-mat-og-helse', registry: 'no', framework: 'lk20-mat-og-helse', partsTitle: 'Mat og helse', subject: 'food', grades: ['1-4'], gradeLabel: '1.–3. trinn',
    slug: 'kompetansemal-mat-og-helse-4-trinn',
    title: 'Kompetansemål i mat og helse etter 4. trinn, med økter til 1.–3. trinn',
    metaTitle: 'Kompetansemål mat og helse etter 4. trinn (LK20)',
    metaDescription: 'Kompetansemålene i mat og helse etter 4. trinn i LK20, med øktene og arbeidsarkene våre til 1.–3. trinn: hygiene, enkle retter, smak, råvarer og avfall.',
    place: [
      ['no3-nat-blande', 4, 'KM13618', 'teaches', 'the class cooks soup, sorts the waste while it cooks and says why each thing goes where'],
    ],
  },
  // (2026-12-23, no-units-world-k) three fagområder of the Rammeplan on two pages with the nature and society year of the last barnehage year. «Kropp, bevegelse, mat og helse» has no page: three of its
  // points are movement, which no lesson on paper teaches. In «Nærmiljø og samfunn» the point about the Sami people waits for its lessons
  {
    id: 'rammeplan-natur-miljo-teknologi', registry: 'no', framework: 'rammeplan-barnehagen', areas: ['RP.9.4'], partsTitle: 'Fagområdet', subject: 'science', grades: ['P'], unitGrades: ['K'], gradeLabel: 'barnehagens siste år',
    slug: 'rammeplan-natur-miljo-og-teknologi',
    title: 'Natur, miljø og teknologi i rammeplanen, med øktene våre til de eldste barna i barnehagen',
    metaTitle: 'Natur, miljø og teknologi i rammeplanen: økter',
    metaDescription: 'Fagområdet natur, miljø og teknologi i Rammeplan for barnehagen, punkt for punkt, med øktene våre: turer, dyr, vær, vann, magneter, rampe og klosser.',
    notGoals: { 'RP.9.4.8': INTRO_K, 'RP.9.4.9': INTRO_K },
  },
  {
    id: 'rammeplan-etikk-naermiljo-samfunn', registry: 'no', framework: 'rammeplan-barnehagen', areas: ['RP.9.6', 'RP.9.7'], partsTitle: 'Fagområdene', subject: 'social', grades: ['P'], unitGrades: ['K'], gradeLabel: 'barnehagens siste år',
    slug: 'rammeplan-etikk-religion-filosofi-naermiljo-og-samfunn',
    title: '«Etikk, religion og filosofi» og «Nærmiljø og samfunn» i rammeplanen, med øktene våre til de eldste barna i barnehagen',
    metaTitle: 'Etikk, religion og nærmiljø i rammeplanen: økter',
    metaDescription: '«Etikk, religion og filosofi» og «Nærmiljø og samfunn» i Rammeplan for barnehagen, punkt for punkt, med øktene og arkene våre til de eldste barna.',
    notGoals: { 'RP.9.6.6': INTRO_K, 'RP.9.6.7': INTRO_K, 'RP.9.6.8': INTRO_K, 'RP.9.7.8': INTRO_K, 'RP.9.7.9': INTRO_K, 'RP.9.7.10': INTRO_K },
  },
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
