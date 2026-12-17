#!/usr/bin/env node
/**
 * German Sachunterricht Klasse 1-3: the year plan stays a plan for ONE school year in season, and the units added for
 * the Länder curricula (G5 C3, 2026-12-17: de1-su-*, de2-su-*, de3-su-*) go into a second plan of the same Klasse,
 * «weitere Themen zur Auswahl».
 *
 * Why: the three Länder curricula (Bayern, NRW, Sachsen) together hold far more Sachunterricht than one school year (at
 * three sessions a week the joined plans ran 84-110 weeks). With every unit in one plan the seasonal units slid out of
 * season (the Herbst unit fell in February) and the substitute weeks read "taught by week N" from a plan no class
 * follows. The year plan keeps the original units in the order of the school year; the second plan lists the added
 * units, from which a teacher takes what the plan of their Land asks.
 *
 * Idempotent: a unit already in the themen plan stays; the texts are set each run.
 *
 *   node scripts/units/year/su-themen-plans.de.js [--write]
 */
'use strict';
const fs = require('fs');
const path = require('path');
const F = path.join(__dirname, '..', '..', '..', 'frontend/content/units/defs/de.json');
const WRITE = process.argv.includes('--write');
const raw = fs.readFileSync(F, 'utf8');
const defs = JSON.parse(raw);
for (const g of ['1', '2', '3']) {
  const core = defs.plans.find((p) => p.id === 'plan-' + g + '-sachunterricht');
  const id = 'plan-' + g + '-sachunterricht-themen';
  let extra = defs.plans.find((p) => p.id === id);
  if (!extra) {
    extra = { id, slug: 'sachunterricht-klasse-' + g + '-weitere-themen', grade: g, subject: 'sachunterricht', choice: true, units: [] };
    defs.plans.splice(defs.plans.indexOf(core) + 1, 0, extra);
  }
  const added = core.units.filter((u) => new RegExp('^de' + g + '-su-').test(u));
  core.units = core.units.filter((u) => !added.includes(u));
  for (const u of added) if (!extra.units.includes(u)) extra.units.push(u);
  Object.assign(core, {
    title: 'Sachunterricht Klasse ' + g + ': Stoffverteilungsplan',
    metaTitle: 'Stoffverteilungsplan Sachunterricht Klasse ' + g + ' ({units} Einheiten)',
    metaDescription: '{units} Unterrichtseinheiten Sachunterricht Klasse ' + g + ' im Jahreslauf, jede mit ihren Stunden und Arbeitsblättern, dazu weitere Themen zur Auswahl.',
  });
  // choice: true — the plan is a list to choose from, not a year in order: a substitute review day never counts its
  // units as taught (scripts/sub-plans/position.js)
  Object.assign(extra, {
    choice: true,
    title: 'Sachunterricht Klasse ' + g + ': weitere Themen zur Auswahl',
    metaTitle: 'Sachunterricht Klasse ' + g + ': weitere Themen ({units} Einheiten)',
    metaDescription: '{units} weitere Einheiten Sachunterricht Klasse ' + g + ' zu den Lehrplänen von Bayern, NRW und Sachsen: Wähl aus, was der Lehrplan deines Landes verlangt.',
  });
  // the field order of the other plans: id, slug, grade, subject, title, metaTitle, metaDescription, units
  const { units, ...head } = extra; Object.keys(extra).forEach((k) => delete extra[k]); Object.assign(extra, head, { units });
  console.log('Klasse ' + g + ': year plan ' + core.units.length + ' units, themen ' + extra.units.length + ' units');
}
if (WRITE) { fs.writeFileSync(F, JSON.stringify(defs, null, 1) + (raw.endsWith('\n') ? '\n' : '')); console.log('written'); }
