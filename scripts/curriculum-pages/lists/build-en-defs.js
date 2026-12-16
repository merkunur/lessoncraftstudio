#!/usr/bin/env node
/**
 * The English (US) curriculum pages, written into frontend/content/curriculum-pages/defs/en.json (Daily Teaching
 * System, Part 6.1). One page per framework, grade and subject where the site's content teaches at least 15 of the
 * objectives (measured 2026-11-11, docs/daily-teaching-system/PART-6-DESIGN.md): Common Core Math K-3, Common Core
 * ELA K-2, TEKS Math K-3, TEKS ELAR K-2; (2026-12-09) NGSS K-3, C3 K-2 and 3-5, NHES PreK-2. Names follow what teachers type (docs/SEO/daily-system-demand/report.en.md:
 * "common core kindergarten", "kindergarten standards checklist", "common core 2nd grade math", "teks kindergarten",
 * "teks first grade math").
 *
 *   node scripts/curriculum-pages/lists/build-en-defs.js   (rewrites defs/en.json; the status of a page that is
 *                                                           already live in the file is kept)
 */
'use strict';
const fs = require('fs');
const path = require('path');
const REPO = path.join(__dirname, '..', '..', '..');
const OUT = path.join(REPO, 'frontend', 'content', 'curriculum-pages', 'defs', 'en.json');
const GRADES = {
  K: { id: 'k', word: 'Kindergarten', short: 'Kindergarten', slug: 'kindergarten' },
  1: { id: 'g1', word: 'First Grade', short: '1st Grade', slug: '1st-grade' },
  2: { id: 'g2', word: 'Second Grade', short: '2nd Grade', slug: '2nd-grade' },
  3: { id: 'g3', word: 'Third Grade', short: '3rd Grade', slug: '3rd-grade' },
  // the bands of the frameworks that are written for grade spans (C3, NHES)
  'K-2': { id: 'k2', word: 'Grades K-2', short: 'K-2', slug: 'k-2', label: 'Grades K-2' },
  '3-5': { id: 'g35', word: 'Grades 3-5', short: '3-5', slug: '3-5', label: 'Grades 3-5' },
  P: { id: 'p', word: 'Pre-K', short: 'Pre-K', slug: 'pre-k', label: 'Pre-K (age 4)' },
  'P-2': { id: 'p2', word: 'Pre-K to Grade 2', short: 'PreK-2', slug: 'prek-2', label: 'Pre-K to Grade 2' },
};
// [registry, framework, subject, grades, id part, how the page is named]
const SETS = [
  ['en', 'ccss-math', 'math', ['K', '1', '2', '3'], 'ccss-math', (G) => ({
    slug: 'common-core-' + G.slug + '-math-standards', title: 'Common Core ' + G.word + ' Math Standards: Checklist with Lessons',
    metaTitle: 'Common Core ' + G.short + ' Math Standards: Checklist with Lessons',
    metaDescription: G.word + ' math standards checklist: every Common Core code of the grade with the lessons, worksheets, and activities that teach it, and the codes not covered yet.',
  })],
  ['en', 'ccss-ela', 'ela', ['K', '1'], 'ccss-ela', (G) => ({
    slug: 'common-core-' + G.slug + '-ela-standards', title: 'Common Core ' + G.word + ' ELA Standards: Checklist with Lessons',
    metaTitle: 'Common Core ' + G.short + ' ELA Standards: Checklist with Lessons',
    metaDescription: G.word + ' ELA standards checklist: the Common Core reading, writing, and language codes with the lessons and worksheets that teach them, and the codes not covered yet.',
  })],
  ['en-tx', 'teks-math', 'math', ['K', '1', '2', '3'], 'teks-math', (G) => ({
    slug: 'teks-' + G.slug + '-math', title: G.word + ' Math TEKS: Checklist with Lessons',
    metaTitle: G.short + ' Math TEKS: Checklist with Lessons and Worksheets',
    metaDescription: G.word + ' math TEKS checklist for Texas: every student expectation of the grade with the lessons, worksheets, and activities that teach it, and the ones not covered yet.',
  })],
  ['en-tx', 'teks-elar', 'ela', ['K', '1', '2', '3'], 'teks-elar', (G) => ({
    slug: 'teks-' + G.slug + '-elar', title: G.word + ' ELAR TEKS: Checklist with Lessons',
    metaTitle: G.short + ' ELAR TEKS: Checklist with Lessons and Worksheets',
    metaDescription: G.word + ' ELAR TEKS checklist for Texas: the reading and language arts expectations with the lessons and worksheets that teach them, and the ones not covered yet.',
  })],
  // (2026-12-09) the subjects the science, social studies and health units teach; a grade or band where they reach the
  // page rule (assemble.js thin())
  ['en', 'ngss', 'science', ['K', '1', '2', '3'], 'ngss', (G) => ({
    slug: 'ngss-' + G.slug + '-science-standards', title: G.word + ' NGSS Science Standards: Checklist with Lessons',
    metaTitle: G.short + ' NGSS Science Standards: Checklist with Lessons',
    metaDescription: G.word + ' science standards checklist: every NGSS performance expectation of the grade with the lessons and worksheets that teach it, and any not covered yet.',
  })],
  ['en', 'c3', 'social', ['K-2', '3-5'], 'c3', (G) => ({
    slug: 'c3-social-studies-standards-' + G.slug, title: 'C3 Framework Social Studies Standards, ' + G.word + ': Checklist with Lessons',
    metaTitle: 'C3 Social Studies Standards ' + G.short + ': Checklist with Lessons',
    metaDescription: 'Social studies standards checklist for ' + G.word + ': the C3 Framework indicators by code, with the lessons and worksheets that teach them, and those not covered.',
  })],
  // (2026-12-15, Texas batches TX1-TX4) every TEKS line of K-3 is taught now: TEKS ELAR K and 3, science, social
  // studies and health get their checklist pages ("teks kindergarten science", "3rd grade social studies teks")
  ['en-tx', 'teks-science', 'science', ['K', '1', '2', '3'], 'teks-science', (G) => ({
    slug: 'teks-' + G.slug + '-science', title: G.word + ' Science TEKS: Checklist with Lessons',
    metaTitle: G.short + ' Science TEKS: Checklist with Lessons and Worksheets',
    metaDescription: G.word + ' science TEKS checklist for Texas: every student expectation of the grade with the lessons, worksheets, and investigations that teach it.',
  })],
  ['en-tx', 'teks-social-studies', 'social', ['K', '1', '2', '3'], 'teks-social-studies', (G) => ({
    slug: 'teks-' + G.slug + '-social-studies', title: G.word + ' Social Studies TEKS: Checklist with Lessons',
    metaTitle: G.short + ' Social Studies TEKS: Checklist with Lessons',
    metaDescription: G.word + ' social studies TEKS checklist for Texas: every student expectation of the grade with the lessons and worksheets that teach it.',
  })],
  ['en-tx', 'teks-health', 'health', ['K', '1', '2', '3'], 'teks-health', (G) => ({
    slug: 'teks-' + G.slug + '-health', title: G.word + ' Health TEKS: Checklist with Lessons',
    metaTitle: G.short + ' Health TEKS: Checklist with Lessons and Worksheets',
    metaDescription: G.word + ' health education TEKS checklist for Texas: every student expectation of the grade with the lessons and worksheets that teach it.',
  })],
  // (2026-12-15, TX-C1) the 2022 Texas Prekindergarten Guidelines (PK4): "texas prek guidelines", "pre k guidelines checklist"
  ['en-tx', 'tx-prek', 'preschool', ['P'], 'tx-prek', () => ({
    slug: 'texas-prekindergarten-guidelines-checklist', title: 'Texas Prekindergarten Guidelines (PK4): Checklist with Lessons',
    metaTitle: 'Texas Pre-K Guidelines Checklist with Lessons and Worksheets',
    metaDescription: 'Texas Prekindergarten Guidelines checklist for PK4: every outcome of the ten domains with the pre-K lessons and worksheets that teach it.',
  })],
  ['en', 'nhes', 'health', ['P-2'], 'nhes', (G) => ({
    slug: 'health-education-standards-' + G.slug, title: 'National Health Education Standards, ' + G.word + ': Checklist with Lessons',
    metaTitle: G.short + ' Health Education Standards: Checklist with Lessons',
    metaDescription: 'Health education standards checklist for ' + G.word + ': the National Health Education Standards indicators with the lessons and worksheets that teach them.',
  })],
];
const before = fs.existsSync(OUT) ? JSON.parse(fs.readFileSync(OUT, 'utf8')).pages : [];
// the names the reviewer of the pages corrected (scripts/curriculum-pages/reviews/en.review.json → pages)
// every en review file, oldest first, so a later review's page names win (en.review.json, en.review-<date>.json)
const REVIEWS = path.join(__dirname, '..', 'reviews');
const reviewed = {};
for (const f of fs.readdirSync(REVIEWS).filter((x) => /^en\.review(-[0-9-]+)?\.json$/.test(x)).sort()) {
  for (const [id, v] of Object.entries(JSON.parse(fs.readFileSync(path.join(REVIEWS, f), 'utf8')).pages || {})) reviewed[id] = Object.assign(reviewed[id] || {}, v);
}
const pages = [];
for (const [registry, framework, subject, grades, part, name] of SETS) for (const grade of grades) {
  const G = GRADES[grade], id = part + '-' + G.id, n = name(G);
  pages.push(Object.assign({ id, status: (before.find((x) => x.id === id) || {}).status || 'pilot', registry, framework, grade, subject }, G.label ? { gradeLabel: G.label } : {}, n, reviewed[id] || {}));
}
for (const p of pages) { if (p.metaTitle.length > 70) throw new Error(p.id + ': metaTitle has ' + p.metaTitle.length + ' characters'); if (p.metaDescription.length < 110 || p.metaDescription.length > 175) throw new Error(p.id + ': the meta description has ' + p.metaDescription.length + ' characters'); }
const comment = "The curriculum pages of this language: one framework, one grade, one subject each. WRITTEN by scripts/curriculum-pages/lists/build-en-defs.js (edit the lists there). Everything on a page is filled by scripts/curriculum-pages/assemble.js from the curriculum registry and the units. status 'pilot' = noindex, in no sitemap, linked from nowhere.";
fs.mkdirSync(path.dirname(OUT), { recursive: true });
fs.writeFileSync(OUT, JSON.stringify({ $comment: comment, pages }, null, 1) + '\n');
console.log('en: ' + pages.length + ' pages → ' + path.relative(REPO, OUT));
