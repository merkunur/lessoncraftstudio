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
  },
  {
    id: 'rammeplan-antall-rom-form', registry: 'no', framework: 'rammeplan-barnehagen', areas: ['RP.9.5'], partsTitle: 'Fagområdet', subject: 'math', grades: ['P'], gradeLabel: 'førskole',
    slug: 'rammeplan-antall-rom-og-form',
    title: 'Antall, rom og form i rammeplanen, med våre økter til førskolen',
    metaTitle: 'Antall, rom og form: rammeplanen med økter til førskolen',
    metaDescription: 'Fagområdet antall, rom og form i Rammeplan for barnehagen: hvor mange av punktene øktene våre arbeider med, og alle økter og arbeidsark til de eldste barna.',
  },
];
module.exports = PAGES;
if (require.main === module) require('./_write-defs.js')('no', PAGES);
