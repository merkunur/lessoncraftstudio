#!/usr/bin/env node
/**
 * The PRESCHOOL sub days of English (US) (PLAN.md §13 "preschool", 2026-12-14): one full day of review for each theme
 * unit of the preschool theme plan (frontend/content/units/units.en.json, plan-p-theme), in the order of that plan,
 * written at the END of frontend/content/sub-plans/defs/en.json (the 24 days and the 120 week days stay as they are;
 * lists/build-en-defs.js and lists/build-en-weeks.js keep these at the end).
 *
 * A day is six parts for three- to five-year-olds: circle time (one of the unit's literacy pages, held up by the guest
 * teacher), a picture book read aloud, a table page (a page of the unit for every child), a movement game, art (a
 * motor page of the unit for every child) and a calm close (a science page of the unit held up, or none). Every page
 * is one the unit itself hands out, every point one the unit teaches (gate P8). The texts are in
 * scripts/sub-plans/texts/en-p-days.js; the story and movement parts share their help for a stuck child.
 *
 *   node scripts/sub-plans/lists/build-en-preschool.js           writes defs/en.json
 *   node scripts/sub-plans/lists/build-en-preschool.js --check   exit 1 when defs/en.json is not what this writes
 */
'use strict';
const fs = require('fs');
const path = require('path');
const REPO = path.join(__dirname, '..', '..', '..');
const OUT = path.join(REPO, 'frontend', 'content', 'sub-plans', 'defs', 'en.json');
const CHECK = process.argv.includes('--check');
const readJson = (f) => JSON.parse(fs.readFileSync(f, 'utf8'));
const T = require('../texts/en-p-days.js');
const units = readJson(path.join(REPO, 'frontend', 'content', 'units', 'units.en.json'));
const file = readJson(OUT);
const problems = [];

// minutes of each part: about 85 minutes of planned activities, around choice time, snack, outdoor play and rest
const MINUTES = { circle: 15, story: 15, table: 15, movement: 10, art: 20, calm: 10 };
const STORY_STUCK = 'A child who cannot sit still may sit next to you and turn the pages, or hold a soft toy to listen with. If the whole group gets wiggly, stand up, stretch for ten seconds, sit down again, and read on.';
const MOVE_STUCK = 'Nobody is out, and nobody has to be fast. A child who does not want to join may stand next to you and be your helper who calls the next move. Keep the moves in place if the room is small, and stop while everyone is still having fun.';
const slugify = (s) => s.toLowerCase().replace(/'/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

const plan = (units.plans || []).find((p) => p.id === 'plan-p-theme');
if (!plan) throw new Error('units.en.json has no plan-p-theme');
const unitById = new Map(units.units.map((u) => [u.id, u]));
const textOf = new Map(T.days.map((d) => [d.unit, d]));
for (const d of T.days) if (!plan.units.some((r) => r.id === d.unit)) problems.push(d.unit + ': not a unit of the preschool theme plan');

/** the unit's lesson that hands out this page: its point, the page's worksheet type and the title the unit gives it
 * (a type's printed title can name another picture than this page shows: "The Picnic" for a classroom tracing page) */
function pageOf(unit, slug, where) {
  for (const l of unit.lessons) for (const p of l.paper || []) if (p.core === slug) return { point: l.point, type: p.type, title: p.title };
  problems.push(where + ': ' + slug + ' is not a page of ' + unit.id);
  return { point: null, type: null, title: null };
}

const before = new Map(file.packs.filter((p) => p.position === 'theme').map((p) => [p.id, p]));
const days = [];
for (const row of plan.units) {
  const unit = unitById.get(row.id), t = textOf.get(row.id);
  if (!t) { problems.push(row.id + ': no day in texts/en-p-days.js'); continue; }
  const id = 'p-day-' + unit.id.replace(/^p-theme-/, '');
  const where = 'en ' + id;
  const withPage = (key, part, use) => { const pg = pageOf(unit, part.page, where + ' ' + key); return { key, minutes: MINUTES[key], point: pg.point, type: pg.type, page: part.page, use, title: pg.title, script: { say: part.say, first: part.first, stuck: part.stuck } }; };
  const s = t.story;
  const short = s.topic.split(/,|:| or /)[0].trim();
  const blocks = [
    withPage('circle', t.circle, 'show'),
    { key: 'story', minutes: MINUTES.story, title: s.title || 'A picture book about ' + short, script: {
      say: '"Come and sit on the rug for a story. Look at the cover. What do you think this book is about?"',
      first: 'Before the children come to the rug, choose a picture book about ' + s.topic + ' from the class books (the class information sheets say where they are). If there is none, choose any picture book with ' + s.other + ' in it. Show the cover and read the title. Read the whole book, and stop once in the middle to ask, "' + s.q1 + '" After the last page, ask, "' + s.q2 + '" Take two or three answers each time.',
      stuck: STORY_STUCK } },
    withPage('table', t.table, 'class'),
    { key: 'movement', minutes: MINUTES.movement, title: t.move.title, script: { say: t.move.say, first: t.move.first, stuck: MOVE_STUCK } },
    withPage('art', t.art, 'class'),
    t.calm.page ? withPage('calm', t.calm, 'show') : { key: 'calm', minutes: MINUTES.calm, title: t.calm.title, script: { say: t.calm.say, first: t.calm.first, stuck: t.calm.stuck } },
  ];
  // search demand: "preschool sub plans", "pre-k emergency sub plans" + the theme; final at first publish. A title of at
  // most 60 characters and a description of 120 to 155 show whole in the results (US-teacher review, 2026-12-14); a day
  // whose generated text does not fit carries its own metaTitle / metaDescription in the texts file
  const metaTitle = t.metaTitle || [t.name + ' Theme Preschool Sub Plans: No-Prep Pre-K Day', t.name + ' Preschool Sub Plans: No-Prep Pre-K Day', t.name + ' Preschool Sub Plans for Pre-K', t.name + ' Preschool Sub Plans'].find((x) => x.length <= 60);
  const metaDescription = t.metaDescription || [
    'No-prep ' + t.phrase + ' preschool and pre-K sub plans: circle time, a story, a table page, a movement game, art, and a calm close, all scripted.',
    'No-prep ' + t.phrase + ' pre-K sub plans: circle time, a story, a table page, a movement game, art, and a calm close, all scripted.',
  ].find((x) => x.length >= 120 && x.length <= 155);
  if (!metaTitle || metaTitle.length > 60) problems.push(where + ': no meta title of at most 60 characters');
  if (!metaDescription || metaDescription.length < 120 || metaDescription.length > 155) problems.push(where + ': no meta description of 120 to 155 characters');
  days.push({
    id, slug: slugify(t.name) + '-theme-preschool-sub-plans', status: (before.get(id) || {}).status || 'live', grade: 'P', position: 'theme', form: 'preschool', unit: unit.id,
    title: t.name + ' Theme Preschool Sub Plans',
    metaTitle, metaDescription, blocks,
  });
}
for (const d of T.days) if (!unitById.has(d.unit)) problems.push(d.unit + ': no such unit');
if (new Set(days.map((d) => d.slug)).size !== days.length) problems.push('two preschool days share a slug');
if (problems.length) { for (const p of problems) console.log('FAIL  ' + p); console.log(problems.length + ' problem(s); nothing written'); process.exit(1); }

const text = JSON.stringify({ $comment: file.$comment, packs: file.packs.filter((p) => p.position !== 'theme').concat(days) }, null, 1) + '\n';
if (CHECK) {
  if (fs.readFileSync(OUT, 'utf8').replace(/\r\n/g, '\n') !== text) { console.log('FAIL  ' + path.relative(REPO, OUT) + ' is not what build-en-preschool.js writes'); process.exit(1); }
  console.log('en: the ' + days.length + ' preschool days in defs/en.json are current');
} else {
  fs.writeFileSync(OUT, text);
  console.log('en: ' + days.length + ' preschool days → ' + path.relative(REPO, OUT));
}
