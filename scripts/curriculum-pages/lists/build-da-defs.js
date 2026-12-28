#!/usr/bin/env node
/**
 * The Danish curriculum pages (Daily Teaching System, Part 6). Fælles Mål (2024) states one competence goal and a few
 * attention points per area for the end of a class; the børnehaveklasse has its own nine; the pædagogiske læreplan of 2018 has
 * six themes. Small subjects stand together on one page: a page for four goals would answer nobody.
 *
 *   node scripts/curriculum-pages/lists/build-da-defs.js [--out=<file>] [--only=<page id>,...]
 *   then node scripts/curriculum-pages/assemble.js --loc=da
 *
 * RUN IT ONLY WHEN THE UNITS OF A PAGE EXIST, with --only= naming the pages that are ready: a page needs 15 goals with lessons,
 * or 8 when that is at least 80 % of its goals. Until then defs/da.json holds no page. The rules: lists/_run-defs.js.
 */
'use strict';
const SCHOOL = { registry: 'da', fewGoals: true, gradeLabel: '0.–3. klasse' };
const PAGES = [
  {
    id: 'faelles-maal-boernehaveklassen', registry: 'da', fewGoals: true, framework: 'faelles-maal-boernehaveklassen', partsTitle: 'Kompetenceområder', subject: 'boernehaveklassen', grades: ['0'], unitGrades: ['K'], gradeLabel: 'børnehaveklassen',
    slug: 'faelles-maal-boernehaveklassen',
    title: 'Fælles Mål for børnehaveklassen med vores lektioner og ark',
    metaTitle: 'Fælles Mål for børnehaveklassen: mål og lektioner',
    metaDescription: 'Fælles Mål for børnehaveklassen, område for område: sprog, matematisk opmærksomhed, natur, krop, kreativitet og fællesskab med lektioner og arbejdsark til.',
  },
  {
    id: 'faelles-maal-dansk', ...SCHOOL, framework: 'faelles-maal-dansk', partsTitle: 'Dansk', subject: 'ela', grades: ['1-2', '3-4'], unitGrades: ['1', '2', '3'], gradeLabel: '1.–3. klasse',
    slug: 'faelles-maal-dansk-1-3-klasse',
    title: 'Fælles Mål i dansk for 1.–3. klasse med vores lektioner og ark',
    metaTitle: 'Fælles Mål i dansk, 1.–3. klasse: mål og lektioner',
    metaDescription: 'Fælles Mål i dansk efter 2. og 4. klasse: læsning, fremstilling, fortolkning og kommunikation. Se, hvilke lektioner og arbejdsark der hører til hvert mål.',
  },
  {
    id: 'faelles-maal-matematik', ...SCHOOL, framework: 'faelles-maal-matematik', partsTitle: 'Matematik', subject: 'math', grades: ['1-3'], unitGrades: ['1', '2', '3'], gradeLabel: '1.–3. klasse',
    slug: 'faelles-maal-matematik-1-3-klasse',
    title: 'Fælles Mål i matematik for 1.–3. klasse med vores lektioner og ark',
    metaTitle: 'Fælles Mål i matematik, 1.–3. klasse: mål og lektioner',
    metaDescription: 'Fælles Mål i matematik efter 3. klasse: matematiske kompetencer, tal og algebra, geometri og måling, statistik. Se lektioner og arbejdsark til hvert mål.',
  },
  {
    id: 'faelles-maal-natur-teknologi', ...SCHOOL, framework: 'faelles-maal-natur-teknologi', partsTitle: 'Natur/teknologi', subject: 'science', grades: ['1-2', '3-4'], unitGrades: ['1', '2', '3'], gradeLabel: '1.–3. klasse',
    slug: 'faelles-maal-natur-teknologi-1-3-klasse',
    title: 'Fælles Mål i natur/teknologi for 1.–3. klasse med vores lektioner',
    metaTitle: 'Fælles Mål i natur/teknologi, 1.–3. klasse: lektioner',
    metaDescription: 'Fælles Mål i natur/teknologi efter 2. og 4. klasse: undersøgelse, modellering, perspektivering og kommunikation med lektioner og arbejdsark til hvert mål.',
  },
  {
    id: 'faelles-maal-kristendom-historie', ...SCHOOL, framework: 'faelles-maal-kristendomskundskab', frameworks: ['faelles-maal-historie'], partsTitle: 'Kristendomskundskab og historie', subject: 'social', grades: ['1-3', '3-4'], unitGrades: ['1', '2', '3'], gradeLabel: '1.–3. klasse',
    slug: 'faelles-maal-kristendomskundskab-historie-1-3-klasse',
    title: 'Fælles Mål i kristendomskundskab og historie med vores lektioner',
    metaTitle: 'Fælles Mål: kristendomskundskab og historie, 1.–3. klasse',
    metaDescription: 'Fælles Mål i kristendomskundskab efter 3. klasse og historie efter 4. klasse på én side: se, hvilke lektioner og arbejdsark der hører til hvert af målene.',
  },
  {
    id: 'faelles-maal-emner', ...SCHOOL, framework: 'faelles-maal-billedkunst', frameworks: ['faelles-maal-faerdselslaere', 'faelles-maal-sundhed', 'faelles-maal-uddannelse-og-job'], partsTitle: 'Billedkunst og de obligatoriske emner', subject: 'emner', grades: ['2-3', '0-3'], unitGrades: ['K', '1', '2', '3'],
    slug: 'faelles-maal-billedkunst-faerdsel-sundhed',
    title: 'Fælles Mål i billedkunst, færdsel, sundhed og job i indskolingen',
    metaTitle: 'Fælles Mål: billedkunst, færdsel og sundhed, 0.–3. klasse',
    metaDescription: 'Fælles Mål i billedkunst, færdselslære, sundhed samt uddannelse og job for indskolingen på én side, med de lektioner og arbejdsark, der hører til målene.',
  },
  {
    id: 'laereplan2018', registry: 'da', framework: 'laereplan2018', frameworks: ['laereplan2018-arts', 'laereplan2018-pe'], themes: true, partsTitle: 'Læreplanstemaer', subject: 'laereplan2018', grades: ['P'], gradeLabel: 'børnehaven, 3–5 år',
    slug: 'den-styrkede-paedagogiske-laereplan-temaer',
    title: 'Den styrkede pædagogiske læreplan og vores temaer for 3–5-årige',
    metaTitle: 'Den pædagogiske læreplan: seks temaer og aktiviteter',
    metaDescription: 'Den styrkede pædagogiske læreplan tema for tema: hvilke af vores temaer og aktiviteter for 3–5-årige der passer til de seks læreplanstemaer og målene i dem.',
  },
];
module.exports = PAGES;
if (require.main === module) require('./_run-defs.js')('da', PAGES);
