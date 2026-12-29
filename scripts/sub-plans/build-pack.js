#!/usr/bin/env node
/**
 * Builds a sub pack's GUEST TEACHER PAGES as a PDF (Daily Teaching System, Parts 3 and 5): a Teacher-only file.
 *
 * Generated from the same data as the pack's page (frontend/content/sub-plans/packs.<loc>.json and ui.<loc>.json):
 * the note for the guest teacher with the day at a glance, the script of every block, the form "How the day went"
 * and the class information sheets the class teacher fills in once. The worksheets themselves are not in this file:
 * the pack's page joins them to it in the teacher's browser.
 *
 *   node scripts/sub-plans/build-pack.js --loc=en [--pack=<id>] [--full-only]
 *     → out/teacher-files/<loc>/sub-plans/<id>/guest-teacher-pages.pdf
 *       and, for a day with versions (versions.js: half days, single lessons; 2026-12-14), one file per version beside
 *       it: guest-teacher-pages.<version>.pdf (--full-only: the full day's file only)
 *
 * Paper: US Letter for en and es, A4 for the other languages.
 */
'use strict';
const fs = require('fs');
const path = require('path');
const puppeteer = require('puppeteer');
const REPO = path.join(__dirname, '..', '..');
const arg = (k, d) => { const a = process.argv.find((x) => x.startsWith('--' + k + '=')); return a ? a.split('=').slice(1).join('=') : d; };
const loc = arg('loc', 'en');
const only = arg('pack', '');
// --weeks: the week days only (and the binder pages); --binder: the binder pages only
const WEEKS = process.argv.includes('--weeks'), BINDER = process.argv.includes('--binder'), FULL_ONLY = process.argv.includes('--full-only');
const { versionKind } = require('./versions.js');
const S = path.join(REPO, 'frontend', 'content', 'sub-plans');
const allPacks = JSON.parse(fs.readFileSync(arg('packs', path.join(S, 'packs.' + loc + '.json')), 'utf8')).packs;
const packs = allPacks.filter((p) => (!only || p.id === only) && (!WEEKS || p.week) && !BINDER);
const BASE_UI = JSON.parse(fs.readFileSync(path.join(S, 'ui.' + loc + '.json'), 'utf8'));
// a text of one grade (key + '_' + grade) stands over the general text in that grade's files (2026-12-17: the German
// Vorschule packs speak of a Kita group, an Angebot and a Fachkraft, not of a class, a lesson and a Lehrkraft)
const forGrade = (g) => { const o = { ...BASE_UI }; for (const k of Object.keys(BASE_UI)) if (BASE_UI[k + '_' + g] != null) o[k] = BASE_UI[k + '_' + g]; return o; };
let ui = BASE_UI;
// the sub binder pages (Part 5.4) of every grade that has week days, in a language whose strings have them
const BINDER_GRADES = only || !ui.binderTitle ? [] : [...new Set(allPacks.filter((p) => p.week).map((p) => String(p.grade)))];
const GRADE_ID = { P: 'p', K: 'k', 1: 'g1', 2: 'g2', 3: 'g3', 4: 'g4', 5: 'g5' };
/** the Teacher-only file id of a grade's binder pages: sub-plans/binder-<k|g1|…>/sub-binder-pages */
const binderId = (grade) => 'binder-' + GRADE_ID[grade];
const messages = JSON.parse(fs.readFileSync(path.join(REPO, 'frontend', 'messages', loc + '.json'), 'utf8'));
const LEVEL_KEY = { P: 'preschool', K: 'kindergarten', 1: 'grade_1', 2: 'grade_2', 3: 'grade_3', 4: 'grade_4', 5: 'grade_5' };
const PAPER = loc === 'en' || loc === 'es' ? 'Letter' : 'A4';
const { frSpaces } = require('../daily/fr-spaces.js');
const esc = (s) => String(frSpaces(loc, s)).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const fill = (s, v) => s.replace(/\{(\w+)\}/g, (_, k) => (v[k] != null ? v[k] : '{' + k + '}'));
const lines = (n) => '<div class="lines">' + '<i></i>'.repeat(n) + '</div>';

/**
 * The guest teacher pages of a pack, or of one VERSION of a day (versions.js: a half day or a single lesson, 2026-12-14):
 * the version's own note, its timing added up again, the scripts of its blocks only, and for a single lesson an opening
 * and a closing. A preschool theme day (form 'preschool') has its own note, lists and hand-out lines. The full day of
 * the other packs is built exactly as before.
 */
function html(pack, ver) {
  const grade = ui['gradeName_' + pack.grade] || messages.seo.educational_level[LEVEL_KEY[pack.grade]] || pack.grade;
  const pre = pack.form === 'preschool';
  const kind = ver ? versionKind(ver.id) : null;
  const blocks = ver ? ver.blocks.map((i) => pack.blocks[i]) : pack.blocks;
  // in a single lesson, the morning work and the end-of-the-day page are a warm-up and a last page
  const blockName = (b) => (kind === 'lesson' && b.key === 'morning' ? ui.verBlockMorning : kind === 'lesson' && b.key === 'closing' ? ui.verBlockLast : ui['block_' + b.key]);
  const row = (n, name, title, minutes) => '<tr><td class="n">' + n + '</td><td><b>' + esc(name) + '</b></td><td>' + esc(title) + '</td><td class="m">' + esc(fill(ui.minutes, { n: minutes })) + '</td><td class="box"></td></tr>';
  const rows = [];
  if (kind === 'lesson') rows.push([ui.verBlockOpen, ui.verOpenPage, ver.open]);
  // a lesson whose last minutes are the class together (`spare`: the Swedish NO and SO lessons, 2026-12-22): its page is
  // an extra one for children who finish early, listed after the closing and given a card of its own
  // (the French grande section, 2026-12-22, has two such moments: it opens in the circle and ends calmly, `verSpare_pdfMorningDo`)
  const spares = blocks.filter((b) => b.spare), spare = spares[0];
  // `workshop` (French grande section, REVIEW-3): a main block played with things of the classroom; its texts come before those of `spare`
  const shop = blocks.find((b) => b.workshop);
  const lead = (k) => (shop && ui['verShop_' + k + '_' + pack.grade]) || (spare && (ui['verSpare_' + k + '_' + pack.grade + '_' + pack.subject] || ui['verSpare_' + k + '_' + pack.grade] || ui['verSpare_' + k])) || t(k);   // (+ '_1': the CP, fr-units-1)
  for (const b of blocks) rows.push([blockName(b), b.workshop ? fill(ui.verShopPage, { title: b.together }) : b.spare ? (b.key === 'morning' && (ui['verRingPage_' + pack.grade] || ui.verRingPage)) || ui.verTogetherPage : b.title, b.minutes]);
  if (kind === 'lesson') rows.push([ui.verBlockClose, ui.verClosePage, ver.close]);
  const day = rows.map((r, i) => row(i + 1, r[0], r[1], r[2])).join('') + (shop ? [{ title: spares.map((s) => s.title).join(' ; ') }] : spares).map((s) => '<tr><td class="n"></td><td><b>' + esc((shop && ui.verSpareNames) || ui.verSpareName) + '</b></td><td>' + esc(s.title) + '</td><td class="m"></td><td class="box"></td></tr>').join('');
  // grades 2 and 3 have their own wording where the text for the youngest does not fit (key + '_23')
  const older = String(pack.grade) === '2' || String(pack.grade) === '3';
  // a text of one grade (key + '_' + grade, e.g. the grade 1 warm-up) comes before the text of grades 2 and 3
  const t = (k) => ui[k + '_' + pack.grade + '_' + pack.subject] || ui[k + '_' + pack.grade] || (older && ui[k + '_23']) || ui[k];
  const li = (keys) => '<ul>' + keys.map((k) => '<li>' + esc(lead(k)) + '</li>').join('') + '</ul>';
  const listOf = (names) => new Intl.ListFormat('en', { type: 'conjunction' }).format(names);
  // a lesson of an hour or more has the children stand and stretch between pages
  const intro = ver ? fill(t('verNote_' + ver.id), { n: blocks.length, minutes: ver.minutes, open: ver.open || 0, close: ver.close || 0, list: listOf(blocks.map((b) => blockName(b).toLowerCase())) }) + (kind === 'lesson' && ver.minutes >= 60 ? ' ' + ui.verStretch : '') : pre ? ui.pkPdfIntro : spare ? lead('pdfIntro') : (loc === 'fr' && ui['pdfIntro_' + pack.grade]) || ui.pdfIntro;
  const before = pre ? ['pkBefore1', 'pkBefore2', 'pkBefore3', 'pkBefore4', 'pkBefore5'] : ['pdfBefore1', 'pdfBefore2', 'pdfBefore3', 'pdfBefore4', 'pdfBefore5'];
  const any = pre ? ['pkAny1', 'pkAny2', 'pkAny3', 'pkAny4'] : ['pdfAny1', 'pdfAny2', 'pdfAny3', 'pdfAny4'];
  const anyTitle = kind === 'half' ? ui.verAnyTitleHalf : kind === 'lesson' ? ui.verAnyTitleLesson : ui.pdfAnyTitle;
  const glance = kind === 'half' ? ui.verGlanceHalf : kind === 'lesson' ? ui.verGlanceLesson : ui.dayTitle;
  const note = '<section class="sheet' + (blocks.length >= 9 ? ' nine' : '') + '"><p class="brand">LessonCraftStudio</p><p class="eyebrow">' + esc([grade, ui.packWord, ...(ver ? [ui['verLabel_' + ver.id]] : [])].join(' · ')) + '</p><h1>' + esc(ui.pdfTitle) + '</h1><p class="hello">' + esc(ui.pdfHello) + '</p><p class="intro">' + esc(intro) + '</p>'
    + '<div class="two"><div><h3>' + esc(ui.pdfBeforeTitle) + '</h3>' + li(before) + '</div><div><h3>' + esc(anyTitle) + '</h3>' + li(any) + '</div></div>'
    + '<h2>' + esc(glance) + '</h2><table class="day"><thead><tr><th></th><th>' + esc(ui.dayColBlock) + '</th><th>' + esc(ui.dayColPage) + '</th><th class="m">' + esc(ui.dayColTime) + '</th><th></th></tr></thead><tbody>' + day + '</tbody></table></section>';
  // what the guest teacher says first and does first in the opening block of the version: the morning greeting where
  // the day starts, the afternoon greeting where the afternoon half starts, the circle greeting of a preschool day
  const first = blocks[0];
  const greet = (b) => (b !== first ? null : pre ? [ui.pkCircleSay, ui.pkCircleDo] : kind === 'lesson' ? null : ver && ver.id === 'half-day-afternoon' ? [ui.verAfternoonSay, ui.verAfternoonDo] : null);
  const morningGreet = (b) => b.key === 'morning' && kind !== 'lesson' && !(ver && ver.id === 'half-day-afternoon');
  // the end of the day: the dismissal (or a preschool pick-up) where the version ends the day; lunch where the morning half ends
  const last = blocks[blocks.length - 1];
  // a title that ends in ? or ! is its own sentence: «Wie viele Laute hörst du? Das Blatt für alle.», never «hörst du?: das Blatt»
  const ask = (x) => x.replace(/([?!…])[\s\u00a0\u202f]?: *(\S)/, (m, q, c) => q + ' ' + c.toUpperCase());
  const handOut = (b) => ask(pre
    ? fill(b.use === 'show' ? ui.pkHandOutShow : b.core ? ui.pkHandOutClass : ui.pkHandOutNone, { title: b.title })
    : fill(b.hard && b.easy ? ui.pdfHandOutText : b.easy ? ui.pdfHandOutTextEasy : b.hard ? ui.pdfHandOutTextHard : ui.pdfHandOutTextPlain, { title: b.title }));
  const ending = (b) => (pre && b.key === 'calm' ? [ui.pdfBellTitle, ui.pkBell]
    : b.key === 'closing' && kind !== 'lesson' ? [ui.pdfBellTitle, ui.pdfBell]
      : ver && ver.id === 'half-day-morning' && b === last ? [ui.verMorningEndTitle, ui.verMorningEnd] : null);
  const card = (n, name, minutes, dl) => '<article class="block"><header><span class="n">' + n + '</span><h3>' + esc(name) + '</h3><span class="m">' + esc(fill(ui.minutes, { n: minutes })) + '</span></header><dl>' + dl + '</dl></article>';
  const articles = [];
  if (kind === 'lesson') articles.push(['open', ui.verBlockOpen, ver.open, '<dt>' + esc(ui.pdfSay) + '</dt><dd class="say">' + esc(t('verOpenSay_' + ver.id)) + '</dd><dt>' + esc(ui.pdfFirst) + '</dt><dd>' + esc(fill(t('verOpenDo_' + ver.id), { n: blocks.length })) + '</dd>']);
  for (const b of blocks) {
    if (b.workshop) {
      const w = b.workshop;
      articles.push([b.key, fill(ui.verShopPage, { title: b.together }), b.minutes, [[ui.verShopKit, w.kit], [ui.pdfSay, w.say, 'say'], [ui.pdfFirst, w.first], [ui.pdfStuck, w.stuck]].map(([h, x, c]) => '<dt>' + esc(h) + '</dt><dd' + (c ? ' class="' + c + '"' : '') + '>' + esc(x) + '</dd>').join('')]);
      continue;
    }
    if (b.spare) {
      const opens = morningGreet(b) ? '<dt>' + esc(ui.pdfSay) + '</dt><dd class="say">' + esc(ui.pdfMorningSay) + '</dd><dt>' + esc(ui.pdfFirst) + '</dt><dd>' + esc(lead('pdfMorningDo')) + '</dd>' : '';
      articles.push([b.key, blockName(b), b.minutes, opens + '<dt>' + esc((b.key === 'morning' && (ui['verRingTitle_' + pack.grade] || ui.verRingTitle)) || ui.verTogetherTitle) + '</dt><dd>' + esc(b.together) + '</dd>' + (b.key === 'morning' ? '' : '<dt>' + esc(ui.pdfBellTitle) + '</dt><dd class="bell">' + esc(lead('pdfBell')) + '</dd>')]);
      continue;
    }
    const g = greet(b), mg = morningGreet(b), end = ending(b);
    articles.push([b.key, blockName(b), b.minutes, '<dt>' + esc(ui.pdfHandOut) + '</dt><dd>' + esc(handOut(b)) + '</dd>'
      + '<dt>' + esc(ui.pdfSay) + '</dt><dd class="say">' + (mg ? esc(ui.pdfMorningSay) + ' ' : g ? esc(g[0]) + ' ' : '') + esc(b.script.say) + '</dd>'
      + '<dt>' + esc(ui.pdfFirst) + '</dt><dd>' + esc(b.script.first) + (mg ? ' ' + esc(ui.pdfMorningDo) : g ? ' ' + esc(g[1]) : '') + '</dd>'
      + '<dt>' + esc(ui.pdfStuck) + '</dt><dd>' + esc(b.script.stuck) + '</dd>' + (end ? '<dt>' + esc(end[0]) + '</dt><dd class="bell">' + esc(end[1]) + '</dd>' : '') + (b.pause ? '<dt>' + esc(ui.verPauseTitle) + '</dt><dd class="bell">' + esc(b.pause) + '</dd>' : '')]);
  }
  if (kind === 'lesson') articles.push(['close', ui.verBlockClose, ver.close, '<dt>' + esc(ui.pdfSay) + '</dt><dd class="say">' + esc(ui.verCloseSay) + '</dd><dt>' + esc(ui.pdfFirst) + '</dt><dd>' + esc(ui.verCloseDo) + '</dd>']);
  const extra = spares.map((spare) => '<article class="block"><header><h3>' + esc(ui.verSpareName) + '</h3></header><dl><dt>' + esc(ui.pdfHandOut) + '</dt><dd>' + esc(ask(fill((spare.group && ui.verSpareHandOutGroup) || ui['verSpareHandOut_' + pack.grade] || ui.verSpareHandOut, { title: spare.title }))) + '</dd><dt>' + esc(ui.pdfSay) + '</dt><dd class="say">' + esc(spare.script.say) + '</dd><dt>' + esc(ui.pdfStuck) + '</dt><dd>' + esc(spare.script.stuck) + '</dd></dl></article>').join('');
  // first what to do with the class between the blocks (nothing on this list needs a copy or a screen), then the blocks
  const over = '<article class="block fill"><header><h3>' + esc(ui.pdfFillTitle) + '</h3></header>' + li(['pdfFill1', 'pdfFill2', 'pdfFill3', 'pdfFill4', 'pdfFill5']) + '</article>';
  const flow = '<section class="flow">' + over + '<h2 class="top after">' + esc(ui.pdfScriptTitle) + '</h2>' + articles.map((a, i) => card(i + 1, a[1], a[2], a[3])).join('') + extra + '</section>';
  const field = (k, n) => '<div class="field"><h3>' + esc(ui[k]) + '</h3>' + lines(n) + '</div>';
  const report = '<section class="sheet"><h1 class="small">' + esc(ui.pdfReportTitle) + '</h1><p class="intro">' + esc(ui.pdfReportLead) + '</p>' + field('pdfReportDone', 3) + field('pdfReportNot', 2) + field('pdfReportHelp', 4) + field('pdfReportGood', 2) + field('pdfReportAbsent', 2) + field('pdfReportNotes', 4) + field('pdfReportSign', 1) + '</section>';
  const sheet = (fields, lead) => '<section class="sheet"><h1 class="small">' + esc(ui.pdfClassTitle) + '</h1>' + (lead ? '<p class="intro">' + esc(ui.pdfClassLead) + '</p>' : '') + fields.map(([k, n]) => field(k, n)).join('') + '</section>';
  const klass = sheet([['pdfClassTeacher', 1], ['pdfClassList', 1], ['pdfClassAttendance', 2], ['pdfClassSchedule', 5], ['pdfClassRoutines', 3], ['pdfClassBehavior', 4]], true)
    + sheet([['pdfClassEasier', 4], ['pdfClassPullouts', 4], ['pdfClassExtra', 4], ['pdfClassHelpers', 3], ['pdfClassNeeds', 4]])
    + sheet([['pdfClassDismissal', 10], ['pdfClassPickup', 3], ['pdfClassEmergency', 5]]);
  return { articles: articles.length, page: '<!doctype html><html lang="' + loc + '"><head><meta charset="utf-8"><title>' + esc(fileTitle(pack, ver) + ' — ' + ui.pdfFooter) + '</title>'
    + '<link rel="preconnect" href="https://fonts.googleapis.com"><link href="https://fonts.googleapis.com/css2?family=Baloo+2:wght@600;700&family=Nunito:wght@400;600;700&display=swap" rel="stylesheet">'
    + '<style>' + CSS + '</style></head><body>' + note + flow + report + klass + '</body></html>' };
}
/** the title a file of the pack carries (in its footer): the pack's title, and the version's name */
const fileTitle = (pack, ver) => (ver ? pack.title + ' · ' + ui['verLabel_' + ver.id] : pack.title);
/**
 * The sub binder pages of one grade (Part 5.4): what the guest teacher pages of a day do not hold and a binder needs
 * once: a class list to fill in, the timetable of a normal day, and the emergency information. The form "How the day
 * went" and the class information sheets come with every day's guest teacher pages.
 */
function binderHtml(grade) {
  const gradeWord = ui['gradeName_' + grade] || messages.seo.educational_level[LEVEL_KEY[grade]] || grade;
  const table = (cols, widths, rows) => '<table class="grid"><thead><tr>' + cols.map((c, i) => '<th style="width:' + widths[i] + '">' + esc(c) + '</th>').join('') + '</tr></thead><tbody>' + ('<tr>' + cols.map(() => '<td></td>').join('') + '</tr>').repeat(rows) + '</tbody></table>';
  const field = (k, n) => '<div class="field"><h3>' + esc(ui[k]) + '</h3>' + lines(n) + '</div>';
  const head = (title, lead, first) => '<p class="brand">LessonCraftStudio</p><p class="eyebrow">' + esc([gradeWord, ui.binderTitle].join(' · ')) + '</p><h1 class="small">' + esc(title) + '</h1>' + (first ? '<p class="intro">' + esc(ui.binderIntro) + '</p>' : '') + '<p class="intro">' + esc(lead) + '</p>';
  const classList = '<section class="sheet">' + head(ui.binderClassTitle, ui.binderClassLead, true) + table(['', ui.binderColName, ui.binderColHome, ui.binderColPickup, ui.binderColNeeds], ['6%', '28%', '20%', '24%', '22%'], 20) + '</section>';
  const day = '<section class="sheet">' + head(ui.binderTimetableTitle, ui.binderTimetableLead) + table([ui.binderColTime, ui.binderColWhat, ui.binderColWhere, ui.binderColNotes], ['14%', '30%', '20%', '36%'], 16) + '</section>';
  const emergency = '<section class="sheet">' + head(ui.binderEmergencyTitle, ui.binderEmergencyLead) + field('binderEmergencyFire', 2) + field('binderEmergencyLockdown', 2) + field('binderEmergencyWeather', 1) + field('binderEmergencyFolder', 1) + field('binderEmergencyPhones', 2) + field('binderEmergencyHealth', 3) + field('binderEmergencyHurt', 2) + '</section>';
  return '<!doctype html><html lang="' + loc + '"><head><meta charset="utf-8"><title>' + esc(gradeWord + ' — ' + ui.binderTitle) + '</title>'
    + '<link rel="preconnect" href="https://fonts.googleapis.com"><link href="https://fonts.googleapis.com/css2?family=Baloo+2:wght@600;700&family=Nunito:wght@400;600;700&display=swap" rel="stylesheet">'
    + '<style>' + CSS + BINDER_CSS + '</style></head><body>' + classList + day + emergency + '</body></html>';
}
const BINDER_CSS = `
.grid { margin-top: 4mm; table-layout: fixed; }
.grid th { text-align: left; font-size: 8.5pt; letter-spacing: 0.04em; text-transform: uppercase; color: #46625b; padding: 0 2mm 1.5mm 0; border-bottom: 1.5pt solid #14332d; vertical-align: bottom; line-height: 1.25; }
.grid td { height: 8.2mm; border-bottom: 0.5pt solid #8fa39e; border-right: 0.5pt solid #d5dfdc; }
.grid td:last-child { border-right: 0; }
.sheet .field { margin-top: 4.5mm; }
`;

const CSS = `
@page { size: ${PAPER}; margin: 14mm 15mm 16mm 15mm; }
* { box-sizing: border-box; }
html { font-family: Nunito, system-ui, sans-serif; color: #14332d; font-size: 11.5pt; line-height: 1.45; }
body { margin: 0; }
h1, h2, h3, .brand, .n { font-family: 'Baloo 2', system-ui, sans-serif; line-height: 1.15; margin: 0; }
p, ul, dl, dd { margin: 0; padding: 0; }
.sheet { break-after: page; }
.sheet:last-child { break-after: auto; }
.flow { break-after: page; }
.brand { font-size: 12pt; color: #146b5e; font-weight: 700; }
.eyebrow { margin-top: 4mm; font-weight: 700; letter-spacing: 0.06em; text-transform: uppercase; color: #146b5e; font-size: 10pt; }
h1 { font-size: 24pt; margin-top: 1mm; }
h1.small { font-size: 22pt; margin-top: 0; }
.hello { margin-top: 2.5mm; font-size: 13pt; font-weight: 700; }
.intro { margin-top: 1.5mm; max-width: 175mm; }
.two { display: grid; grid-template-columns: 1fr 1fr; gap: 7mm; margin-top: 4mm; font-size: 9.8pt; line-height: 1.35; }
h3 { font-size: 12.5pt; }
ul { list-style: none; margin-top: 1.5mm; }
li { padding: 0.8mm 0 0.8mm 4.5mm; position: relative; }
li::before { content: ''; position: absolute; left: 0; top: 2.4mm; width: 2mm; height: 2mm; border-radius: 50%; background: #146b5e; }
h2 { font-size: 15pt; margin-top: 5mm; }
h2.top { margin-top: 0; font-size: 22pt; }
h2.top.after { margin-top: 7mm; }
table { border-collapse: collapse; width: 100%; margin-top: 2mm; font-size: 10.5pt; }
/* nine blocks: the whole day table stays on the first page (sv-fr-defects-3, 2026-12-23) */
.nine .two { font-size: 9.3pt; line-height: 1.28; margin-top: 2.5mm; }
.nine .day td, .nine .day th { padding-top: 1.05mm; padding-bottom: 1.05mm; }
.day th { text-align: left; font-size: 8.5pt; letter-spacing: 0.05em; text-transform: uppercase; color: #46625b; padding: 0 3mm 1.5mm 0; border-bottom: 1.5pt solid #14332d; }
.day td { padding: 1.6mm 3mm 1.6mm 0; border-bottom: 0.5pt solid #b9c7c3; vertical-align: top; }
.day td.n { font-family: 'Baloo 2', sans-serif; font-weight: 700; color: #146b5e; width: 8mm; }
.day .m { white-space: nowrap; text-align: right; }
.day td.box { width: 9mm; }
.day td.box::after { content: ''; display: block; width: 4.2mm; height: 4.2mm; margin-left: auto; border: 0.8pt solid #14332d; border-radius: 0.6mm; }
.block { break-inside: avoid; margin-top: 4.5mm; border: 0.6pt solid #8fa39e; border-radius: 3mm; padding: 3.2mm 4.5mm 3.6mm; font-size: 10.4pt; line-height: 1.38; }
.block header { display: flex; align-items: center; gap: 3mm; }
.block .n { width: 8mm; height: 8mm; border-radius: 50%; background: #146b5e; color: #fff; font-weight: 700; display: grid; place-items: center; font-size: 11pt; }
.block h3 { font-size: 15pt; flex: 1; }
.block .m { font-weight: 700; }
dt { margin-top: 2mm; font-weight: 700; font-size: 8.5pt; letter-spacing: 0.05em; text-transform: uppercase; color: #46625b; }
dd.bell { border: 0.8pt solid #14332d; border-radius: 2mm; padding: 1.6mm 3mm; margin-top: 0.8mm; font-weight: 600; }
dd.say { font-size: 11.2pt; font-weight: 600; background: #fff3c9; border-left: 1.6mm solid #f2cf5b; padding: 1.6mm 3mm; margin-top: 0.8mm; }
.field { margin-top: 6mm; break-inside: avoid; }
.lines i { display: block; height: 8.6mm; border-bottom: 0.5pt solid #8fa39e; }
`;

(async () => {
  const browser = await puppeteer.launch({ headless: 'new' });
  for (const pack of packs) for (const ver of [null, ...(FULL_ONLY ? [] : pack.versions || [])]) {
    ui = forGrade(String(pack.grade));
    for (const b of pack.blocks) { const own = BASE_UI['block_' + b.key + '_' + pack.subject + '_' + pack.grade]; if (own) ui['block_' + b.key] = own; }   // the name of a moment in one subject and grade (fr-units-world-2)
    const page = await browser.newPage();
    const built = html(pack, ver);
    await page.setContent(built.page, { waitUntil: 'networkidle0', timeout: 120000 });
    await page.evaluate(() => document.fonts.ready);
    const dir = path.join(REPO, 'out', 'teacher-files', loc, 'sub-plans', pack.id);
    fs.mkdirSync(dir, { recursive: true });
    const file = path.join(dir, 'guest-teacher-pages' + (ver ? '.' + ver.id : '') + '.pdf');
    const foot = '<div style="width:100%;font-family:Nunito,Arial,sans-serif;font-size:7.5pt;color:#46625b;padding:0 15mm;display:flex;justify-content:space-between"><span>' + esc(fileTitle(pack, ver)) + ' · ' + esc(ui.pdfFooter) + '</span><span class="pageNumber"></span></div>';
    const buf = await page.pdf({ path: file, format: PAPER, printBackground: true, preferCSSPageSize: true, displayHeaderFooter: true, headerTemplate: '<span></span>', footerTemplate: foot });
    const pages = (Buffer.from(buf).toString('latin1').match(/\/Type\s*\/Page[^s]/g) || []).length;
    // the note, the report and the three class sheets are one sheet each; the scripts take as many as they need
    const ok = pages >= 6 && pages <= 5 + Math.ceil(built.articles / 2) + 1;
    console.log((ok ? 'ok    ' : 'FAIL  ') + pack.id + (ver ? ' ' + ver.id : '') + ': ' + pages + ' pages, ' + Math.round(buf.length / 1024) + ' KB → ' + path.relative(REPO, file));
    if (!ok) process.exitCode = 1;
    await page.close();
  }
  // the sub binder pages of each grade that has week days (Part 5.4): class list, a normal day, emergency information
  for (const grade of BINDER_GRADES) {
    ui = forGrade(String(grade));
    const page = await browser.newPage();
    await page.setContent(binderHtml(grade), { waitUntil: 'networkidle0', timeout: 120000 });
    await page.evaluate(() => document.fonts.ready);
    const dir = path.join(REPO, 'out', 'teacher-files', loc, 'sub-plans', binderId(grade));
    fs.mkdirSync(dir, { recursive: true });
    const file = path.join(dir, 'sub-binder-pages.pdf');
    const label = (ui['gradeName_' + grade] || messages.seo.educational_level[LEVEL_KEY[grade]] || grade) + ' · ' + ui.binderFooter;
    const foot = '<div style="width:100%;font-family:Nunito,Arial,sans-serif;font-size:7.5pt;color:#46625b;padding:0 15mm;display:flex;justify-content:space-between"><span>' + esc(label) + '</span><span class="pageNumber"></span></div>';
    const buf = await page.pdf({ path: file, format: PAPER, printBackground: true, preferCSSPageSize: true, displayHeaderFooter: true, headerTemplate: '<span></span>', footerTemplate: foot });
    const pages = (Buffer.from(buf).toString('latin1').match(/\/Type\s*\/Page[^s]/g) || []).length;
    // three sheets: the class list, a normal day, the emergency information
    const ok = pages === 3;
    console.log((ok ? 'ok    ' : 'FAIL  ') + binderId(grade) + ': ' + pages + ' pages, ' + Math.round(buf.length / 1024) + ' KB → ' + path.relative(REPO, file));
    if (!ok) process.exitCode = 1;
    await page.close();
  }
  await browser.close();
})().catch((e) => { console.error(e.stack || e.message); process.exit(1); });
