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
  // (nl-units-1, 2026-12-22) one address for all groups: slug and texts name no group, gradeLabel names those whose language units are live.
  // The page counts live lessons only, so it comes in with the first live language year (run this script and assemble.js after going live)
  {
    when: 'nl1-taal-eerste-letters', id: 'kerndoelen-nederlands', registry: 'nl', framework: 'kerndoelen-2026-nederlands', partBy: 'label', subject: 'ela', grades: ['1-8'], gradeLabel: 'literacy',
    names: { K1: 'Taalrijke school', K2: 'Teksten begrijpen', K3: 'Spreken en schrijven', K4: 'Gesprekken voeren', K5: 'Terugkijken op je taal', K6: 'Hoe taal in elkaar zit', K7: 'Verschillende talen', K8: 'Boeken en verhalen ervaren', K9: 'Verhalen en gedichten begrijpen' },
    slug: 'kerndoelen-nederlands-taal-en-lezen',
    title: 'Kerndoelen Nederlands 2026: onze lessen taal en lezen per kerndoel',
    metaTitle: 'Kerndoelen Nederlands 2026: lessen taal en lezen',
    metaDescription: 'De kerndoelen Nederlands van 2026 op een rij, met bij elk kerndoel onze lessen lezen, taal en schrijven voor de basisschool en wat er nog ontbreekt.',
  },
  {
    id: 'jonge-kind-rekenen', registry: 'nl', framework: 'slo-jonge-kind', areas: ['JK.K.REK'], subject: 'math', grades: ['K'], unitGrades: ['K', '1'], gradeLabel: 'groep 1-2',
    slug: 'rekendoelen-kleuters-groep-1-2',
    title: 'Rekendoelen voor kleuters: de doelen van SLO met onze lessen',
    metaTitle: 'Rekendoelen kleuters groep 1-2: SLO-doelen en lessen',
    metaDescription: 'De rekendoelen voor kleuters in groep 1-2, geordend zoals SLO dat doet: bij elk onderdeel onze lessen en werkbladen en hoeveel doelen ze behandelen.',
  },
  // (nl-units-k, 2026-12-23) the goals for language in groep 1-2: comes in with the live language units of groep 2 (run this script and assemble.js after going live)
  {
    when: 'nlk-taal-ik-en-mijn-groep', id: 'jonge-kind-taal', registry: 'nl', framework: 'slo-jonge-kind', areas: ['JK.K.TAAL'], subject: 'literacy', grades: ['K'], unitGrades: ['K', '1'], gradeLabel: 'groep 1-2',
    slug: 'taaldoelen-kleuters-groep-1-2',
    title: 'Taaldoelen voor kleuters: de doelen van SLO met onze lessen',
    metaTitle: 'Taaldoelen kleuters groep 1-2: SLO-doelen en lessen',
    metaDescription: 'De taaldoelen voor kleuters in groep 1-2, geordend zoals SLO dat doet: luisteren, vertellen, gesprekken, boeken, klanken en eerste letters, met onze lessen.',
  },
  // (nl-units-world-1, 2026-12-23) oriëntatie op jezelf en de wereld: one page for all groups, in with the first live world units (run this script and assemble.js after going live)
  {
    when: 'nl1-nt-dieren-dichtbij', id: 'kerndoelen-wereld', registry: 'nl', framework: 'kerndoelen-2006-orientatie', partBy: 'label', subject: 'science', grades: ['1-8'], gradeLabel: 'world',
    names: { KD34: 'Gezondheid', KD35: 'Verkeer, geld en samen leven', KD36: 'Bestuur en burgerschap', KD37: 'Respect en regels', KD38: 'Geloof en feesten', KD39: 'Milieu', KD40: 'Planten en dieren', KD41: 'Bouw van plant, dier en mens', KD42: 'Onderzoek doen', KD43: 'Weer en klimaat', KD44: 'Hoe dingen werken', KD45: 'Ontwerpen en maken', KD46: 'Aarde en zon', KD47: 'Omgevingen vergelijken', KD48: 'Leven met water', KD49: 'De wereld verdeeld', KD50: 'Kaart en atlas', KD51: 'Bronnen en tijd', KD52: 'Tijdvakken', KD53: 'Personen en gebeurtenissen' },
    slug: 'kerndoelen-wereldorientatie-natuur-en-techniek',
    title: 'world', metaTitle: 'world', metaDescription: 'world',
  },
  // (nl-units-world-k, 2026-12-23) the goals for the world and for growing up together in groep 1-2: come in with the live world units of groep 2 (run this script and assemble.js after going live)
  {
    when: 'nlk-nt-mijn-lichaam', id: 'jonge-kind-wereld', registry: 'nl', framework: 'slo-jonge-kind', areas: ['JK.K.OJW'], subject: 'science', grades: ['K'], unitGrades: ['K', '1'], gradeLabel: 'groep 1-2',
    slug: 'doelen-orientatie-op-de-wereld-kleuters-groep-1-2',
    title: 'Oriëntatie op jezelf en de wereld voor kleuters: de doelen van SLO met onze lessen',
    metaTitle: 'Oriëntatie op de wereld kleuters: doelen en lessen',
    metaDescription: 'De doelen voor oriëntatie op jezelf en de wereld in groep 1-2 zoals SLO ze ordent: natuur, techniek, tijd, verkeer en buurt, met onze lessen.',
  },
  {
    when: 'nlk-mrt-samen-in-groep-2', id: 'jonge-kind-sociaal', registry: 'nl', framework: 'slo-jonge-kind', areas: ['JK.K.SEO'], subject: 'social', grades: ['K'], unitGrades: ['K', '1'], gradeLabel: 'groep 1-2',
    slug: 'doelen-sociaal-emotionele-ontwikkeling-kleuters-groep-1-2',
    title: 'Sociaal-emotionele ontwikkeling van kleuters: de doelen van SLO met onze lessen',
    metaTitle: 'Sociaal-emotionele ontwikkeling kleuters: doelen, lessen',
    metaDescription: 'De doelen voor sociaal-emotionele ontwikkeling in groep 1-2 zoals SLO ze ordent: gevoelens, samen spelen, ruzie en kiezen, met onze lessen.',
  },
];
// `when`: the page comes in once this unit is live
const UNITS = JSON.parse(require('fs').readFileSync(require('path').join(__dirname, '..', '..', '..', 'frontend', 'content', 'units', 'units.nl.json'), 'utf8')).units.filter((u) => u.status === 'live');
const LIVE = new Set(UNITS.map((u) => u.id));
// gradeLabel 'literacy' = the groups whose language units are live: groep 3 · groep 3 en 4 · groep 2, 3, 4 en 5
const groups = (subject) => { const g = ['K', '1', '2', '3'].filter((x) => UNITS.some((u) => u.subject === subject && String(u.grade) === x)).map((x) => ({ K: 2, 1: 3, 2: 4, 3: 5 })[x]); return 'groep ' + (g.length > 1 ? g.slice(0, -1).join(', ') + ' en ' + g[g.length - 1] : g[0]); };
// (nl-units-3, 2026-12-23) title and descriptions of the page of taal en lezen name the same groups as its gradeLabel
const KERNDOELEN = (label) => ({
  title: 'Kerndoelen Nederlands 2026: onze lessen taal en lezen voor ' + label,
  metaTitle: 'Kerndoelen Nederlands 2026: lessen voor ' + label.replace(/^groep (\d), .* en (\d)$/, 'groep $1 t/m $2'),
  metaDescription: 'De kerndoelen Nederlands van 2026 op een rij, met bij elk kerndoel onze lessen lezen, taal en schrijven voor ' + label + ' en wat er nog ontbreekt.',
});
const WORLD = (label) => ({
  title: 'Kerndoelen oriëntatie op jezelf en de wereld: onze lessen voor ' + label,
  metaTitle: 'Kerndoelen wereldoriëntatie: lessen voor ' + label,
  metaDescription: 'Kerndoel 34 tot en met 53, met bij elk kerndoel onze lessen natuur en techniek en mens en maatschappij voor ' + label + ' en wat er ontbreekt.',
});
const READY = PAGES.filter((p) => !p.when || LIVE.has(p.when)).map(({ when, ...p }) => (p.gradeLabel === 'literacy' ? { ...p, ...KERNDOELEN(groups('literacy')), gradeLabel: groups('literacy') } : p.gradeLabel === 'world' ? { ...p, ...WORLD(groups('science')), gradeLabel: groups('science') } : p));
module.exports = READY;
if (require.main === module) require('./_write-defs.js')('nl', READY);
