#!/usr/bin/env node
/**
 * Search titles and descriptions of the German Sachunterricht units and plans (operator 2026-12-08: always do the best
 * for SEO). New pages only: the Mathe and Deutsch units and plans are indexed and keep theirs. Writes
 * frontend/content/units/defs/de.json; idempotent (a second run changes nothing).
 *   - unit title: the topic first (the head of the search), then "Sachunterricht Klasse N", then "| Unterrichtseinheit"
 *     when the whole stays within 60 characters;
 *   - unit description: within 120-160 characters (Google cuts near 160);
 *   - plan: "Stoffverteilungsplan" (the word German teachers search) in the title, a positive description.
 *   node scripts/units/year/seo-su.de.js [--check]
 */
'use strict';
const fs = require('fs');
const path = require('path');
const F = path.join(__dirname, '..', '..', '..', 'frontend', 'content', 'units', 'defs', 'de.json');
const CHECK = process.argv.includes('--check');

const TOPIC = {
  'su1-wir-sind-eine-klasse': 'Wir sind eine Klasse',
  'su1-sicher-auf-dem-schulweg': 'Sicherer Schulweg',
  'su1-herbst-baeume-blaetter-fruechte': 'Herbst: Bäume, Blätter, Früchte',
  'su1-koerper-und-sinne': 'Mein Körper und die fünf Sinne',
  'su1-gesund-essen-zaehne-fit': 'Gesunde Ernährung und Zähneputzen',
  'su1-zeit-tag-jahr-frueher-heute': 'Zeit: Tag, Jahr, früher und heute',
  'su1-fruehling-fruehblueher-samen': 'Frühblüher und Samen',
  'su1-tiere-haustiere-bauernhof': 'Haustiere und Bauernhoftiere',
  'su2-familie-wuensche-werbung': 'Familie, Wünsche und Werbung',
  'su2-unser-ort-plaene-wege': 'Unser Ort: Pläne und Wege',
  'su2-luft-wind-wetter': 'Luft, Wind und Wetter',
  'su2-feuer-notruf-berufe': 'Feuer, Notruf 112 und Berufe',
  'su2-licht-schatten-magnete': 'Licht, Schatten und Magnete',
  'su2-wasser-und-stoffe': 'Wasser und Stoffe untersuchen',
  'su2-umwelt-muell-wasser-energie': 'Müll trennen und Energie sparen',
  'su2-wiese-und-hecke': 'Wiese und Hecke',
  'su2-werkzeuge-tuerme-fahrzeuge': 'Werkzeuge, Türme und Fahrzeuge',
  'su3-kinderrechte-mitbestimmung-medien': 'Kinderrechte und Mitbestimmung',
  'su3-der-wald': 'Der Wald',
  'su3-vom-korn-zum-brot': 'Vom Korn zum Brot',
  'su3-wasser-fest-fluessig-gasfoermig': 'Wasser: fest, flüssig, gasförmig',
  'su3-magnete-und-strom': 'Magnete und Stromkreis',
  'su3-gesund-bleiben': 'Gesund bleiben und Erste Hilfe',
  'su3-orientierung': 'Himmelsrichtungen und Karten',
  'su3-frueher-und-heute': 'Früher und heute: Steinzeit',
};
// descriptions over 160 characters, shortened by the same facts
const DESC = {
  'su1-zeit-tag-jahr-frueher-heute': 'Fünf Wochen Sachunterricht Klasse 1: 6 Stunden zum Tagesablauf, zum Jahreskreis, zu Festen, zur Zeitleiste, zu Spielzeug früher und zu Sachbuch und Märchen.',
  'su2-luft-wind-wetter': 'Vier Wochen Sachunterricht Klasse 2: 4 Stunden zu Luftversuchen, zur Windbeobachtung, zum Thermometer und zum Verhalten bei Gewitter, Hitze und Glätte.',
  'su2-wasser-und-stoffe': 'Vier Wochen Sachunterricht Klasse 2: 4 Stunden zu Versuchen mit Wasser, zum Lösen von Stoffen, zum Prüfen von Materialien und zu gefährlichen Flüssigkeiten.',
  'su2-wiese-und-hecke': 'Vier Wochen Sachunterricht Klasse 2: 4 Stunden zu Wiesen- und Giftpflanzen, zu Tieren in Wiese und Hecke, zu Nahrungsketten und zur Ausbreitung von Samen.',
  'su3-der-wald': 'Vier Wochen Sachunterricht Klasse 3: 4 Stunden zu den Stockwerken des Waldes, zum Nahrungsnetz, zu Wald, Wiese und Teich und zur Entwicklung des Frosches.',
  'su3-wasser-fest-fluessig-gasfoermig': 'Vier Wochen Sachunterricht Klasse 3: 4 Stunden zu Eis, Wasser und Wasserdampf, zum Wasserkreislauf, zum Schwimmen und Sinken und zum Wassersparen.',
  'su3-orientierung': 'Vier Wochen Sachunterricht Klasse 3: 5 Stunden zu Kompass und Himmelsrichtungen, zu Legende und Maßstab, zu Ort, Land und Europa und zum Fahrrad im Verkehr.',
};
const PLAN_META = (g) => ({
  metaTitle: 'Stoffverteilungsplan Sachunterricht Klasse ' + g + ' ({weeks} Wochen)',
  metaDescription: '{units} Unterrichtseinheiten für Sachunterricht Klasse ' + g + ' in Unterrichtsreihenfolge für rund {weeks} Schulwochen, jede mit ihren Stunden und Arbeitsblättern.',
});

const raw = fs.readFileSync(F, 'utf8');
const defs = JSON.parse(raw);
const bad = [];
let changed = 0;
for (const u of defs.units.filter((x) => x.subject === 'sachunterricht')) {
  const topic = TOPIC[u.id];
  if (!topic) { bad.push(u.id + ': no topic'); continue; }
  const base = topic + ' – Sachunterricht Klasse ' + u.grade;
  const t = (base + ' | Unterrichtseinheit').length <= 60 ? base + ' | Unterrichtseinheit' : base;
  const d = DESC[u.id] || u.metaDescription;
  if (t.length > 60) bad.push(u.id + ': title ' + t.length);
  if (d.length < 120 || d.length > 160) bad.push(u.id + ': description ' + d.length);
  if (/\b(kostenlos|gratis|umsonst)\b/i.test(t + d)) bad.push(u.id + ': says free');
  if (u.metaTitle !== t || u.metaDescription !== d) { u.metaTitle = t; u.metaDescription = d; changed++; }
}
for (const p of defs.plans.filter((x) => x.subject === 'sachunterricht')) {
  const m = PLAN_META(p.grade);
  if (p.metaTitle !== m.metaTitle || p.metaDescription !== m.metaDescription) { Object.assign(p, m); changed++; }
}
const titles = defs.units.map((u) => u.metaTitle);
if (new Set(titles).size !== titles.length) bad.push('two units share a title');
if (bad.length) { console.error(bad.join('\n')); process.exit(1); }
if (CHECK) { console.log(changed ? 'seo-su: ' + changed + ' texts would change' : 'seo-su: current'); process.exit(changed ? 1 : 0); }
const ind = raw.match(/\n( +)"/)[1].length;
fs.writeFileSync(F, JSON.stringify(defs, null, ind) + (raw.endsWith('\n') ? '\n' : ''));
console.log('seo-su: ' + changed + ' texts written');
