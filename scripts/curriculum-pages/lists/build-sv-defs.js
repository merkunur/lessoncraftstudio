#!/usr/bin/env node
/**
 * The Swedish curriculum page, written into frontend/content/curriculum-pages/defs/sv.json (Daily Teaching System,
 * Part 6.3). Lgr22 states its centralt innehåll once for årskurs 1–3 and has no codes: the page lists the
 * kunskapsområden of one kursplan with the lessons of the Swedish units under each (scripts/curriculum-pages/
 * assemble.js, partsPage). Förskoleklass has a part of its own in Lgr22 and a page of its own. One page per kursplan where the Swedish units teach at least 15 of its points of
 * centralt innehåll for årskurs 1–3 (measured 2026-11-12: matematik 16 of 22; svenska 10 of 22, no page).
 * The kriterier för bedömning (end of årskurs 3) are not a part of the page: they describe what is assessed, and
 * a lesson is not matched to them.
 *
 * The name follows what teachers type (docs/SEO/daily-system-demand/report.sv.md: "centralt innehåll matematik
 * åk 1-3", "Lgr22 matematik årskurs 1–3"). No sentence of Lgr22 is quoted anywhere (CLAUDE.md §20.9).
 *
 *   node scripts/curriculum-pages/lists/build-sv-defs.js   (rewrites defs/sv.json; a live page keeps its status)
 */
'use strict';
const fs = require('fs');
const path = require('path');
const REPO = path.join(__dirname, '..', '..', '..');
const OUT = path.join(REPO, 'frontend', 'content', 'curriculum-pages', 'defs', 'sv.json');
const PAGES = [
  { id: 'lgr22-matematik-13', registry: 'sv', framework: 'lgr22-matematik', subject: 'math', grades: ['1-3'], gradeLabel: 'årskurs 1–3', partsTitle: 'Kunskapsområden',
    slug: 'centralt-innehall-matematik-ak-1-3',
    title: 'Centralt innehåll i matematik åk 1–3: översikt med lektioner',
    metaTitle: 'Centralt innehåll matematik åk 1–3 (Lgr22): översikt med lektioner',
    metaDescription: 'Kunskapsområdena i det centrala innehållet i matematik för årskurs 1–3 enligt Lgr22, vart och ett med våra lektioner och arbetsblad och antalet punkter som lektionerna täcker.' },
  // (2026-12-09) svenska passes the page rule now that the åk 1-2 literacy units are live; "lgr22 svenska" and
  // "centralt innehåll svenska" are the searched phrases (report.sv.md)
  { id: 'lgr22-svenska-13', registry: 'sv', framework: 'lgr22-svenska', subject: 'literacy', grades: ['1-3'], gradeLabel: 'årskurs 1–3', partsTitle: 'Kunskapsområden',
    slug: 'centralt-innehall-svenska-ak-1-3',
    title: 'Centralt innehåll i svenska åk 1–3: översikt med lektioner',
    status: 'live', metaTitle: 'Centralt innehåll svenska åk 1–3 (Lgr22) med lektioner',
    metaDescription: 'Det centrala innehållet i svenska för åk 1–3 enligt Lgr22, kunskapsområde för kunskapsområde, med våra lektioner och arbetsblad och hur mycket de täcker.' },
  // (2026-12-22) NO, SO and teknik: the 37 NO and SO units of förskoleklass to åk 3 are live; Lgr22 gives the four
  // NO and SO subjects ONE common centralt innehåll each for årskurs 1–3, so one page each. Searched: "centralt innehåll no
  // åk 1-3", "centralt innehåll so åk 1-3", "centralt innehåll teknik åk 1 3", "lgr22 so åk 1 3" (report.sv.md)
  { id: 'lgr22-no-13', registry: 'sv', framework: 'lgr22-no', subject: 'science', grades: ['1-3'], gradeLabel: 'årskurs 1–3', partsTitle: 'Kunskapsområden',
    slug: 'centralt-innehall-no-ak-1-3',
    title: 'Centralt innehåll i NO åk 1–3: översikt med lektioner',
    metaTitle: 'Centralt innehåll NO åk 1–3 (Lgr22) med lektioner',
    metaDescription: 'Det centrala innehållet i biologi, fysik och kemi för åk 1–3 enligt Lgr22, kunskapsområde för kunskapsområde, med våra NO-lektioner och arbetsblad.' },
  { id: 'lgr22-so-13', registry: 'sv', framework: 'lgr22-so', subject: 'social', grades: ['1-3'], gradeLabel: 'årskurs 1–3', partsTitle: 'Kunskapsområden',
    slug: 'centralt-innehall-so-ak-1-3',
    title: 'Centralt innehåll i SO åk 1–3: översikt med lektioner',
    metaTitle: 'Centralt innehåll SO åk 1–3 (Lgr22) med lektioner',
    metaDescription: 'Det centrala innehållet i geografi, historia, religionskunskap och samhällskunskap för åk 1–3 enligt Lgr22, område för område, med våra SO-lektioner.' },
  { id: 'lgr22-teknik-13', registry: 'sv', framework: 'lgr22-teknik', subject: 'science', grades: ['1-3'], gradeLabel: 'årskurs 1–3', partsTitle: 'Kunskapsområden',
    slug: 'centralt-innehall-teknik-ak-1-3',
    title: 'Centralt innehåll i teknik åk 1–3: översikt med lektioner',
    metaTitle: 'Centralt innehåll teknik åk 1–3 (Lgr22) med lektioner',
    metaDescription: 'Det centrala innehållet i teknik för åk 1–3 enligt Lgr22, kunskapsområde för kunskapsområde, med våra lektioner och arbetsblad och hur mycket de täcker.' },
  // (2026-12-22) idrott och hälsa: the lessons stand in the NO and SO units (movement, water, ice, outdoor days, the
  // body, health). Searched: "centralt innehåll idrott och hälsa" (report.sv.md)
  { id: 'lgr22-idrott-13', registry: 'sv', framework: 'lgr22-idrott', subject: 'health', grades: ['1-3'], gradeLabel: 'årskurs 1–3', partsTitle: 'Kunskapsområden', status: 'live',
    slug: 'centralt-innehall-idrott-och-halsa-ak-1-3',
    title: 'Centralt innehåll i idrott och hälsa åk 1–3: översikt med lektioner',
    metaTitle: 'Centralt innehåll idrott och hälsa åk 1–3 (Lgr22) med lektioner',
    metaDescription: 'Det centrala innehållet i idrott och hälsa för åk 1–3 enligt Lgr22: rörelse, friluftsliv och utevistelse, hälsa och levnadsvanor, med våra lektioner och arbetsblad.' },
  // (2026-12-22) förskoleklass: its own part of Lgr22 (30 points in five areas), taught by the whole year of units.
  // Searched: "läroplan förskoleklass lgr22", "lgr22 förskoleklass" (report.sv.md, two strong heads)
  { id: 'lgr22-forskoleklass-f', registry: 'sv', framework: 'lgr22-forskoleklass', subject: 'preschool-class', grades: ['F'], gradeLabel: 'förskoleklass', partsTitle: 'Förskoleklassens områden', status: 'live',
    slug: 'laroplan-forskoleklass-lgr22-centralt-innehall',
    title: 'Läroplan för förskoleklass (Lgr22): centralt innehåll med lektioner',
    metaTitle: 'Läroplan förskoleklass (Lgr22): centralt innehåll och lektioner',
    metaDescription: 'Det centrala innehållet för förskoleklassen enligt Lgr22, område för område, med våra lektioner och arbetsblad för hela läsåret och hur många punkter de täcker.' },
];
const before = fs.existsSync(OUT) ? JSON.parse(fs.readFileSync(OUT, 'utf8')).pages : [];
const REVIEW = path.join(__dirname, '..', 'reviews', 'sv.review.json');
const reviewed = fs.existsSync(REVIEW) ? JSON.parse(fs.readFileSync(REVIEW, 'utf8')).pages || {} : {};
const pages = PAGES.map((p) => Object.assign({ id: p.id, status: (before.find((x) => x.id === p.id) || {}).status || 'pilot' }, p, reviewed[p.id] || {}));
for (const p of pages) {
  if (p.metaTitle.length > 70) throw new Error(p.id + ': metaTitle has ' + p.metaTitle.length + ' characters');
  if (p.metaDescription.length < 110 || p.metaDescription.length > 175) throw new Error(p.id + ': the meta description has ' + p.metaDescription.length + ' characters');
}
const comment = 'The curriculum pages of this language: one kursplan each. WRITTEN by scripts/curriculum-pages/lists/build-sv-defs.js (edit the list there). Everything on a page is filled by scripts/curriculum-pages/assemble.js from the curriculum registry, the units and the content graph.';
fs.mkdirSync(path.dirname(OUT), { recursive: true });
fs.writeFileSync(OUT, JSON.stringify({ $comment: comment, pages }, null, 1) + '\n');
console.log('sv: ' + pages.length + ' page(s) → ' + path.relative(REPO, OUT));
