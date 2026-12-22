#!/usr/bin/env node
/**
 * The Dutch curriculum pages (Daily Teaching System, Part 6). The kerndoelen (rekenen and Nederlands 2026, the others 2006)
 * hold for groep 1 to 8 together and are numbered: one page per area, one line per kerndoel, named by its number and a short
 * name of ours (partBy 'label', names). Teachers type "kerndoelen rekenen", "kerndoelen basisonderwijs 2026", "doelen groep 4
 * rekenen", "kerndoelen kleuters" (docs/SEO/daily-system-demand/report.nl.md). The SLO goals for the young child give a page
 * for groep 1-2 with the headings of the document (areas: one area per subject).
 *
 *   node scripts/curriculum-pages/lists/build-nl-defs.js [--out=<file>]
 *   then node scripts/curriculum-pages/assemble.js --loc=nl
 *
 * The two rekenen pages can be built today (the rekenblokken are live). Nederlands and oriëntatie op jezelf en de wereld follow
 * with their blokken: a page of kerndoelen needs 6 goals taught and 30 lessons, a page of headings 15 goals taught.
 */
'use strict';
const PAGES = [
  {
    id: 'kerndoelen-rekenen', byGrade: true, registry: 'nl', framework: 'kerndoelen-2026-rekenen-wiskunde', partBy: 'label', subject: 'math', grades: ['1-8'], gradeLabel: 'groep 2 t/m 5',
    names: { K10: 'Getallen en verhoudingen', K11: 'Meten', K12: 'Tabellen en grafieken', K13: 'Patronen en verbanden', K14: 'Meetkunde', K15: 'Problemen oplossen', K16: 'Wiskundetaal en gereedschap', K17: 'Houding tegenover wiskunde', K18: 'Rekenen in het dagelijks leven' },
    slug: 'kerndoelen-rekenen-groep-2-3-4-5',
    title: 'Kerndoelen rekenen 2026: onze lessen voor groep 2 t/m 5 per kerndoel',
    metaTitle: 'Kerndoelen rekenen 2026: lessen voor groep 2 t/m 5',
    metaDescription: 'De kerndoelen rekenen en wiskunde van 2026 op een rij, met bij elk kerndoel onze lessen en werkbladen voor groep 2, 3, 4 en 5 en wat er nog ontbreekt.',
  },
  {
    id: 'jonge-kind-rekenen', registry: 'nl', framework: 'slo-jonge-kind', areas: ['JK.K.REK'], subject: 'math', grades: ['K'], unitGrades: ['K', '1'], gradeLabel: 'groep 1-2',
    slug: 'rekendoelen-kleuters-groep-1-2',
    title: 'Rekendoelen voor kleuters: de doelen van SLO met onze lessen',
    metaTitle: 'Rekendoelen kleuters groep 1-2: SLO-doelen en lessen',
    metaDescription: 'De rekendoelen voor kleuters in groep 1-2, geordend zoals SLO dat doet: bij elk onderdeel onze lessen en werkbladen en hoeveel doelen ze behandelen.',
  },
];
module.exports = PAGES;
if (require.main === module) require('./_write-defs.js')('nl', PAGES);
