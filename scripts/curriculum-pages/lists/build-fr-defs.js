#!/usr/bin/env node
/**
 * The French curriculum pages (Daily Teaching System, Part 6): one school year of one programme. The programmes of 2024
 * (and 2026) state their objectives per school year under headings; the registry keeps the headings in `domain`, so a
 * page is cut by them (partBy 'domain'). Teachers type "attendus de fin de CP", "attendus de CE1 en maths", "programme
 * CP maths" (docs/SEO/daily-system-demand/report.fr.md), so the title says attendus and names the programme and its year.
 *
 *   node scripts/curriculum-pages/lists/build-fr-defs.js [--out=<file>]
 *   then node scripts/curriculum-pages/assemble.js --loc=fr
 *
 * The four maths pages can be built today (the maths séquences are live). Français, histoire-géographie and questionner le
 * monde follow with their séquences: a page needs 15 objectives with lessons.
 */
'use strict';
const maths = (id, grade, label, slug, framework, year) => ({
  id: 'maths-' + id, registry: 'fr', framework, partBy: 'domain', partsTitle: grade === 'M5' ? 'Problèmes, formes et motifs' : 'Données', subject: 'math', grades: [grade], gradeLabel: label,
  slug: 'attendus-maths-' + slug,
  title: 'Attendus de ' + label + ' en maths : le programme ' + year + ' avec nos leçons',
  metaTitle: 'Attendus ' + label + ' en maths : programme ' + year + ' et leçons',
  metaDescription: 'Les attendus de ' + label + ' en mathématiques (programme ' + year + ', en vigueur depuis la rentrée ' + (year + 1) + ') : nos leçons et nos fiches, domaine par domaine.',
});
const C2 = 'programme-2024-mathematiques-cycle2';
const PAGES = [
  maths('gs', 'M5', 'grande section', 'grande-section', 'programme-2024-maternelle-mathematiques', 2024),
  maths('cp', '1', 'CP', 'cp', C2, 2024),
  maths('ce1', '2', 'CE1', 'ce1', C2, 2024),
  maths('ce2', '3', 'CE2', 'ce2', C2, 2024),
];
module.exports = PAGES;
if (require.main === module) require('./_write-defs.js')('fr', PAGES);
