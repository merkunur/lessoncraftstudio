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
 * The four maths pages and français for CP can be built today (2026-12-22). Français for the other years, histoire-géographie
 * and questionner le monde follow with their séquences: a page needs 15 objectives with lessons.
 */
'use strict';
// Lessons placed by hand after the review of 2026-12-22 (what `place` and `omit` mean: scripts/curriculum-pages/assemble.js,
// partsPage). The crosswalk joins teaching points to objectives; one point can carry lessons for several domains.
const LOGIQUE = 'a logic grid is reasoning from clues; it neither collects nor presents data';
const DONNEES = 'part-organisation-et-gestion-de-donnees', N = 'part-nombres-calcul-et-resolution-de-problemes-';
const BY_LESSON = {
  gs: { place: [
    ['frk-longueurs-et-masses', 7, 'MM.M5.31', 'prepares', 'the child compares two everyday things by their mass; ordering three comes after it'],
    ['frk-longueurs-et-masses', 1, 'MM.M5.28', 'with', 'comparing sizes leads into comparing lengths'], ['frk-longueurs-et-masses', 2, 'MM.M5.28', 'with', 'long and short, compared directly'], ['frk-longueurs-et-masses', 3, 'MM.M5.28', 'with', 'comparing sizes leads into comparing lengths'],
    ['frk-problemes', 4, 'MM.M5.17', 'teaches', 'a part-part-whole problem: two colours, how many in all'], ['frk-problemes', 5, 'MM.M5.18', 'teaches', 'things come or go: the child draws the problem and finds the number'], ['frk-problemes', 7, 'MM.M5.22', 'teaches', 'sharing equally: the value of one part'],
    ['frk-solides-assemblages', 1, 'MM.M5.24', 'with', 'sorting flat shapes from solids'], ['frk-solides-assemblages', 2, 'MM.M5.23', 'teaches', 'cube, box, ball, cylinder, cone and pyramid are recognised and matched with everyday things'],
  ] },
  cp: { place: [
    ['frk-solides-assemblages', 2, 'M.CP.49', 'teaches', 'recognising cube, ball, cone, cylinder and box'], ['fr1-solides-suites-donnees', 2, 'M.CP.51', 'teaches', 'counting the faces of a cube and a box'],
  ], omit: [['fr1-enquetes-logiques', 5, DONNEES, LOGIQUE], ['fr2-indices-et-raisons', 3, DONNEES, LOGIQUE], ['fr2-indices-et-raisons', 4, DONNEES, LOGIQUE], ...[1, 2, 3, 4].map((n) => ['fr3-atelier-logique', n, DONNEES, LOGIQUE])] },
  ce1: { place: [
    ['fr1-calculer-jusqu-a-100', 8, 'M.CE1.22', 'with', 'adding with rods and dots, the step before the written addition'], ['fr1-calculer-jusqu-a-100', 9, 'M.CE1.22', 'with', 'adding with carrying in the place value table'], ['fr2-additionner-soustraire-100', 5, 'M.CE1.22', 'with', 'subtracting by breaking a ten'],
  ], omit: [
    ['fr1-calculer-jusqu-a-100', 8, N + 'les-nombres-entiers', 'an operation'], ['fr1-calculer-jusqu-a-100', 9, N + 'les-nombres-entiers', 'an operation'], ['fr2-additionner-soustraire-100', 5, N + 'les-nombres-entiers', 'an operation'],
    ['fr2-indices-et-raisons', 4, DONNEES, LOGIQUE], ['fr3-atelier-logique', 2, DONNEES, LOGIQUE],
  ] },
  ce2: { place: [
    ['fr3-grandeurs-monnaie', 6, 'M.CE2.50', 'with', 'reading a scale in grams and kilograms, beside the weighing lesson'], ['fr3-grandeurs-monnaie', 9, 'M.CE2.52', 'with', 'reading a jug in decilitres, before litre, decilitre and centilitre'],
    ['fr3-grandeurs-monnaie', 1, 'M.CE2.55', 'with', 'money problems with several articles'], ['fr3-grandeurs-monnaie', 2, 'M.CE2.55', 'with', 'money problems: the difference between two prices'],
    ['fr2-figures-solides', 6, 'M.CE2.62', 'teaches', 'describing a cube, a box and a pyramid by faces, edges and corners (taken up again from CE1)'],
    ['fr3-tables-multiplication', 7, 'M.CE2.23', 'teaches', 'multiplying by 10'], ['fr3-tables-multiplication', 7, 'M.CE2.27', 'teaches', 'a number below 10 times a whole number of tens'],
    ['fr3-tables-multiplication', 5, 'M.CE2.26', 'teaches', 'times 4 and times 8 as double of the double'], ['fr3-tables-multiplication', 8, 'M.CE2.28', 'teaches', 'splitting the bigger factor into two'],
    ['fr3-fractions', 5, 'M.CE2.12', 'with', 'a fraction of a collection'],
  ], omit: [
    ['fr3-grandeurs-monnaie', 4, N + 'les-nombres-entiers', 'reading a temperature; the programme has no heading for it'], ['fr3-fractions', 5, N + 'les-quatre-operations', 'a lesson about fractions'],
    ['fr3-atelier-logique', 3, DONNEES, LOGIQUE], ['fr3-atelier-logique', 4, DONNEES, LOGIQUE],
  ] },
};
const maths = (id, grade, label, slug, framework, year) => ({
  id: 'maths-' + id, registry: 'fr', framework, partBy: 'domain', partsTitle: grade === 'M5' ? 'Problèmes, formes et motifs' : 'Données', subject: 'math', grades: [grade], gradeLabel: label,
  slug: 'attendus-maths-' + slug,
  title: 'Attendus de ' + label + ' en maths : le programme en vigueur et nos leçons',
  metaTitle: 'Attendus ' + (id === 'gs' ? 'de ' : '') + label + ' en maths : programme en vigueur' + (id === 'gs' ? '' : ' et leçons'),
  metaDescription: 'Les attendus de ' + label + ' en mathématiques (programme ' + year + ', en vigueur depuis la rentrée ' + (year + 1) + ') : nos leçons et nos fiches, domaine par domaine.',
  ...(BY_LESSON[id] || {}),
});
const C2 = 'programme-2024-mathematiques-cycle2';
// français (fr-units-1, 2026-12-22): one year of the cycle 2 programme of 2024, cut by the programme's own headings
const francais = (id, grade, label, slug) => ({
  id: 'francais-' + id, registry: 'fr', framework: 'programme-2024-francais-cycle2', partBy: 'domain', partsTitle: 'Lecture, écriture, oral et langue', subject: 'ela', grades: [grade], gradeLabel: label,
  slug: 'attendus-francais-' + slug,
  title: 'Attendus de ' + label + ' en français : le programme 2024 avec nos leçons',
  metaTitle: 'Attendus ' + label + ' en français : programme 2024 et leçons',
  metaDescription: 'Les attendus de ' + label + ' en français (programme 2024, en vigueur depuis la rentrée 2025) : lecture, écriture, oral, vocabulaire et grammaire, avec nos leçons.',
});
const PAGES = [
  maths('gs', 'M5', 'grande section', 'grande-section', 'programme-2024-maternelle-mathematiques', 2024),
  maths('cp', '1', 'CP', 'cp', C2, 2024),
  maths('ce1', '2', 'CE1', 'ce1', C2, 2024),
  maths('ce2', '3', 'CE2', 'ce2', C2, 2024),
  // français of the grande section (fr-units-k, 2026-12-22): the programme calls it « développement et structuration du langage oral et écrit »
  { id: 'langage-gs', registry: 'fr', framework: 'programme-2024-maternelle-langage', partBy: 'domain', partsTitle: 'Langage oral, sons et lettres, premiers écrits', subject: 'ela', grades: ['M5'], gradeLabel: 'grande section',
    slug: 'attendus-francais-grande-section',
    title: 'Attendus de grande section en langage oral et écrit : le programme et nos séances',
    metaTitle: 'Attendus de grande section en langage oral et écrit',
    metaDescription: 'Les attendus de grande section en langage oral et écrit, depuis la rentrée 2025 : syllabes, sons, lettres, cursive, récits, et nos séances pour chacun.' },
  // explorer le monde, temps et espace, vivre ensemble (fr-units-world-k, 2026-12-22): the programme of the école maternelle of 2026 and the EVAR programme
  { id: 'monde-gs', registry: 'fr', framework: 'programme-2026-maternelle', partBy: 'domain', partsTitle: 'Temps, espace, vivant, objets et matière', subject: 'science', grades: ['K'], gradeLabel: 'grande section',
    slug: 'attendus-explorer-le-monde-grande-section',
    domainOf: { 'C1.6.2.M5.10': 'Découvrir le monde de la matière et des objets', 'C1.6.2.M5.11': 'Découvrir le monde de la matière et des objets' },
    title: 'Attendus de grande section pour explorer le monde : le programme et nos séances',
    metaTitle: 'Attendus GS explorer le monde : programme et séances',
    metaDescription: 'Les attendus de grande section dans le temps, l’espace, le vivant, les objets et la matière (programme de maternelle 2026), et nos séances pour chacun.' },
  { id: 'evar-gs', registry: 'fr', framework: 'programme-2025-evar', partBy: 'domain', partsTitle: 'Se connaitre, rencontrer les autres, trouver sa place', subject: 'social', grades: ['K'], gradeLabel: 'grande section',
    slug: 'evar-grande-section',
    title: 'EVAR en grande section : les objectifs du programme et nos séances',
    metaTitle: 'EVAR en grande section : objectifs et séances',
    metaDescription: 'L’éducation à la vie affective et relationnelle en grande section (programme 2025) : le corps, les émotions, les relations, l’égalité, et nos séances.' },
  francais('cp', '1', 'CP', 'cp'),
  // sciences et technologie, histoire-géographie, EMC, EVAR of the CP (fr-units-world-1, 2026-12-22)
  { id: 'sciences-cp', registry: 'fr', framework: 'programme-2026-sciences-technologie-cycle2', partBy: 'domain', partsTitle: 'Les objets techniques', subject: 'science', grades: ['1'], gradeLabel: 'CP',
    slug: 'attendus-sciences-cp',
    title: 'Attendus de CP en sciences et technologie : le programme 2026 et nos leçons',
    metaTitle: 'Attendus CP en sciences : programme 2026 et leçons',
    metaDescription: 'Les attendus de CP en sciences et technologie (programme 2026, en vigueur au CP) : température, eau, vivant, corps, aliments, objets, et nos leçons.' },
  { id: 'histoire-geo-cp', registry: 'fr', framework: 'programme-2026-histoire-geographie-cycle2', groupBy: 'domain', partsTitle: 'Le temps, l’école et le monde', subject: 'social', grades: ['1'], gradeLabel: 'CP',
    slug: 'attendus-histoire-geographie-cp',
    title: 'Attendus de CP en histoire-géographie : le programme 2026 et nos leçons',
    metaTitle: 'Attendus CP en histoire-géographie : programme et leçons',
    metaDescription: 'Les attendus de CP en histoire-géographie (programme 2026) : jours, mois et saisons, frises, plan de la classe, trajet, globe et planisphère, et nos leçons.' },
  { id: 'emc-cp', registry: 'fr', framework: 'programme-2024-emc-cycle2', partsTitle: 'Se reconnaitre comme individu et élève', subject: 'social', grades: ['1'], gradeLabel: 'CP',
    slug: 'attendus-emc-cp',
    title: 'Attendus de CP en EMC : le programme 2024 et nos leçons',
    metaTitle: 'Attendus CP en EMC : programme 2024 et leçons',
    metaDescription: 'Les contenus d’enseignement moral et civique au CP (programme 2024) : émotions, règles, droits, hygiène, intimité, drapeau et Marseillaise, et nos leçons.' },
  { id: 'evar-cp', registry: 'fr', framework: 'programme-2025-evar', partBy: 'domain', partsTitle: 'Le corps, les émotions, les relations et la famille', subject: 'social', grades: ['1'], gradeLabel: 'CP',
    slug: 'evar-cp',
    title: 'EVAR au CP : les objectifs du programme et nos leçons',
    metaTitle: 'EVAR au CP : objectifs du programme et leçons',
    metaDescription: 'L’éducation à la vie affective et relationnelle au CP (programme 2025) : corps, intimité, émotions, conflits, familles, égalité, et nos leçons pour chacun.' },
  // sciences et technologie, histoire-géographie, EMC, EVAR of the CE1 (fr-units-world-2, 2026-12-23)
  { id: 'sciences-ce1', registry: 'fr', framework: 'programme-2026-sciences-technologie-cycle2', partBy: 'domain', partsTitle: 'Les objets techniques', subject: 'science', grades: ['2'], gradeLabel: 'CE1',
    slug: 'attendus-sciences-ce1',
    title: 'Attendus de CE1 en sciences et technologie : le programme 2026 et nos leçons',
    metaTitle: 'Attendus CE1 en sciences : programme 2026 et leçons',
    metaDescription: 'Les attendus de CE1 en sciences et technologie (programme 2026, au CE1 dès la rentrée 2027) : air, glace, circuit, vivant, santé, objets, et nos leçons.' },
  { id: 'histoire-geo-ce1', registry: 'fr', framework: 'programme-2026-histoire-geographie-cycle2', groupBy: 'domain', partsTitle: 'Le passé, ses traces et les espaces du monde', subject: 'social', grades: ['2'], gradeLabel: 'CE1',
    slug: 'attendus-histoire-geographie-ce1',
    title: 'Attendus de CE1 en histoire-géographie : le programme 2026 et nos leçons',
    metaTitle: 'Attendus CE1 en histoire-géographie : programme et leçons',
    metaDescription: 'Les attendus de CE1 en histoire-géographie (programme 2026) : traces du passé, grandes périodes, ville et campagne, climats, reliefs, et nos leçons.' },
  { id: 'emc-ce1', registry: 'fr', framework: 'programme-2024-emc-cycle2', partsTitle: 'Respect de l’autre, règles et symboles de la République', subject: 'social', grades: ['2'], gradeLabel: 'CE1',
    slug: 'attendus-emc-ce1',
    title: 'Attendus de CE1 en EMC : le programme 2024 et nos leçons',
    metaTitle: 'Attendus CE1 en EMC : programme 2024 et leçons',
    metaDescription: 'Les contenus d’enseignement moral et civique au CE1 (programme 2024) : respect, égalité, devise, laïcité, langue française, dangers, et nos leçons.' },
  { id: 'evar-ce1', registry: 'fr', framework: 'programme-2025-evar', partBy: 'domain', partsTitle: 'Le corps, l’intimité, les relations et l’égalité', subject: 'social', grades: ['2'], gradeLabel: 'CE1',
    slug: 'evar-ce1',
    title: 'EVAR au CE1 : les objectifs du programme et nos leçons',
    metaTitle: 'EVAR au CE1 : objectifs du programme et leçons',
    metaDescription: 'L’éducation à la vie affective et relationnelle au CE1 (programme 2025) : corps, intimité, amitié, égalité, aide et protection, et nos leçons.' },
  francais('ce1', '2', 'CE1', 'ce1'),
  // sciences et technologie, histoire-géographie, EVAR of the CE2 (fr-units-world-3, 2026-12-23)
  { id: 'sciences-ce2', registry: 'fr', framework: 'programme-2026-sciences-technologie-cycle2', partBy: 'domain', partsTitle: 'Les objets techniques', subject: 'science', grades: ['3'], gradeLabel: 'CE2',
    slug: 'attendus-sciences-ce2',
    title: 'Attendus de CE2 en sciences et technologie : le programme 2026 et nos leçons',
    metaTitle: 'Attendus CE2 en sciences : programme 2026 et leçons',
    metaDescription: 'Les attendus de CE2 en sciences et technologie (programme 2026, au CE2 dès la rentrée 2027) : états de l’eau, classement, squelette, fleur, et nos leçons.' },
  { id: 'histoire-geo-ce2', registry: 'fr', framework: 'programme-2026-histoire-geographie-cycle2', groupBy: 'domain', partsTitle: 'De la Préhistoire au Moyen Âge, et les espaces français', subject: 'social', grades: ['3'], gradeLabel: 'CE2',
    slug: 'attendus-histoire-geographie-ce2',
    title: 'Attendus de CE2 en histoire-géographie : le programme 2026 et nos leçons',
    metaTitle: 'Attendus CE2 en histoire-géographie : programme et leçons',
    metaDescription: 'Les attendus de CE2 en histoire-géographie (programme 2026) : Préhistoire, Rome, Gaule romaine, Capétiens, habiter et travailler en France, et nos leçons.' },
  { id: 'evar-ce2', registry: 'fr', framework: 'programme-2025-evar', partBy: 'domain', partsTitle: 'Le corps, le consentement, les relations et l’égalité', subject: 'social', grades: ['3'], gradeLabel: 'CE2',
    slug: 'evar-ce2',
    title: 'EVAR au CE2 : les objectifs du programme et nos leçons',
    metaTitle: 'EVAR au CE2 : objectifs du programme et leçons',
    metaDescription: 'L’éducation à la vie affective et relationnelle au CE2 (programme 2025) : bien-être, accord et refus, secrets, égalité, aide, et nos leçons.' },
  francais('ce2', '3', 'CE2', 'ce2'),
];
module.exports = PAGES;
if (require.main === module) require('./_write-defs.js')('fr', PAGES);
