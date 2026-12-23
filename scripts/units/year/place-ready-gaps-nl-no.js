#!/usr/bin/env node
/**
 * Daily Teaching System, batch gaps-nl-no (2026-12-23): eleven lessons for the last open goals of the Dutch and Norwegian years outside
 * the world subjects, in frontend/content/units/defs/{nl,no}.json. Every lesson stands at the END of its unit, so that no lesson number,
 * check or substitute lesson moves. No lesson leaves a unit, no address changes. Idempotent.
 *
 *   node scripts/units/year/place-ready-gaps-nl-no.js [root] [--loc=nl|no] [--list]
 *
 *  - A sheet that a substitute lesson hands out is never handed out here: `avoid` is read from sub-plans/packs.<loc>.json.
 *  - Dutch years are planned to 40 weeks: schatten and stempelen are one lesson together with an old one (withLesson), and the robot takes
 *    its two days from the end of its unit and from the picture graph. {L} and {W} are counted by assemble.js.
 *  - Norwegian 3. trinn keeps its 38 weeks: three units give the days of their new lessons back in old practice lessons (`days`), so that
 *    the days fit the weeks of the calendar (15 in 3 weeks, 20 in 4).
 *  - The words of the lessons: scripts/units/notes/{nl,no}-{thinking-last,math-gaplast}.js.
 */
'use strict';
const fs = require('fs'), path = require('path');
const ROOT = process.argv.slice(2).find((a) => !a.startsWith('--')) || path.join(__dirname, '..', '..', '..'), ONLY = (process.argv.find((a) => a.startsWith('--loc=')) || '').slice(6);
const ADD = {
  nl: {
    'nlk-goed-kijken-en-denken': { weeks: 3, lessons: [{ point: 'K:matrix-logic', types: ['K-068'] }, { point: 'K:grid-copy', types: ['K-298', 'K-286'] }],
      metaDescription: '{L} lessen in {W} weken: kleuters vergelijken plaatjes, zoeken verschillen, vinden de schaduw, zoeken de weg in een doolhof en maken een tekening na op ruitjes.' },
    'nlk-tellen-tot-20': { lessons: [{ point: 'K:estimate', types: ['K-029'], prefer: ['tellen-met-plaatjes-fruit-k029'], withLesson: 3 }],
      metaDescription: '{L} lessen in {W} weken: tien en nog wat, tellen, schatten en schrijven tot 20, getallen vergelijken, doortellen vanaf de doos en betalen met hele euro’s.' },
    'nlk-vormen': { lessons: [{ point: 'K:faces-of-solids', types: ['K-822'], withLesson: 4 }],
      metaDescription: '{L} lessen in {W} weken: vlakke figuren, zijden tellen, stempelen met blokken, bouwen van een bouwkaart, tangram, vouwen, knippen en een spiegeltje.' },
    'nl2-grafieken-en-roosters': { endDays: 1, days: { '2:scaled-pictograph': 1 }, lessons: [{ point: '2:program-a-path', types: ['G2-167'], planDays: 2 }],
      metaDescription: '{L} lessen in {W} weken: van turfjes naar een staafgrafiek, coördinaten in een rooster, een robot programmeren met een stappenplan en een plaatje voor twee.' },
  },
  no: {
    'nok-se-noye-og-tenk': { weeks: 3, lessons: [{ point: 'K:matrix-logic', types: ['K-068'], prefer: ['logiske-gater-yrker-k068-6'], avoid: ['logiske-gater-jul-k068-2'] }, { point: 'K:grid-copy', types: ['K-298', 'K-286'] }],
      metaDescription: 'Logisk tenkning Skolestart: {L} økter over {W} uker der barna sammenligner bilder, finner det som mangler, følger labyrinter og tegner av rute for rute.' },
    'no1-tallene-til-20': { lessons: [{ point: '1:numbers-in-play-nature-music', types: ['K-168'], planDays: 2 }],
      metaDescription: 'Matematikk 1. trinn: {L} økter over {W} uker der elevene ser 11 til 19 som tiere og enere, bruker tallinja og finner tall i natur, lek og musikk.' },
    'no3-addisjon-og-subtraksjon-til-1000': { days: { '2:subtract-with-blocks': 1, '2:column-method#addisjon-og-subtraksjon-til-1000-3': 1 }, lessons: [{ point: '3:check-results', types: ['G3-292'], planDays: 2 }],
      metaDescription: 'Matematikk 3. trinn: {L} økter over {W} uker der elevene regner med tresifrede tall, veksler tiere og hundrere og sjekker svaret med motsatt regneart.' },
    'no3-gangetabellen': { days: { '3:times-tables#gangetabellen': 1, '1:doubles-halves#gangetabellen': 1 }, lessons: [{ point: '3:double-halve-two-digit', types: ['G3-185'], planDays: 2 }],
      metaDescription: 'Matematikk 3. trinn: {L} økter over {W} uker der elevene lærer 2-, 5-, 10-, 3- og 4-gangen og dobler og halverer tosifrede tall for å gange og dele.' },
    'no3-vinkler-symmetri-koordinater': { endDays: 2, days: { '3:symmetry': 2, '2:grid-coordinates': 1, '2:grid-coordinates#vinkler-symmetri-koordinater': 1 }, lessons: [{ point: '3:coordinate-points', types: ['G3-186'], planDays: 2 }, { point: '3:coordinate-points', id: '3:coordinate-points#skattejakt', types: ['G3-187'], planDays: 2 }],
      metaDescription: 'Matematikk 3. trinn: {L} økter over {W} uker der elevene finner rette vinkler, sorterer firkanter, teller speillinjer og bruker et koordinatsystem.' },
  },
};
const keyOf = (l) => l.id || l.point;
for (const [loc, units] of Object.entries(ADD)) {
  if (ONLY && ONLY !== loc) continue;
  const F = path.join(ROOT, 'frontend', 'content', 'units', 'defs', loc + '.json'), raw = fs.readFileSync(F, 'utf8'), j = JSON.parse(raw), points = new Map(JSON.parse(fs.readFileSync(path.join(ROOT, 'frontend', 'content', 'teaching-graph', 'points.json'), 'utf8')).points.map((p) => [p.id, p]));
  const handed = new Set(JSON.parse(fs.readFileSync(path.join(ROOT, 'frontend', 'content', 'sub-plans', 'packs.' + loc + '.json'), 'utf8')).packs.flatMap((p) => p.blocks.flatMap((b) => [b.core, b.easy, b.hard, b.extra])).filter((x) => typeof x === 'string'));
  let n = 0;
  for (const [id, a] of Object.entries(units)) {
    const u = j.units.find((x) => x.id === id); if (!u) throw new Error('no unit ' + id);
    for (const l0 of a.lessons) {
      const p = points.get(l0.point); if (!p) throw new Error('no teaching point ' + l0.point + ' (build-points.js runs first)'); for (const t of l0.types) if (!p.types.includes(t)) throw new Error(t + ' is not of ' + l0.point);
      const tails = l0.types.map((t) => new RegExp('-' + t.toLowerCase().replace('-', '') + '(-\\d+)?$')), avoid = [...new Set([...(l0.avoid || []), ...[...handed].filter((s) => tails.some((r) => r.test(s)))])].sort(), l = { ...l0, ...(avoid.length ? { avoid } : {}) };
      const i = u.lessons.findIndex((x) => keyOf(x) === keyOf(l)); if (i < 0) u.lessons.push(l); else u.lessons[i] = l; n++;
      if (process.argv.includes('--list')) console.log(id + ' | ' + keyOf(l) + ' | ' + l.types.join(',') + ' | ' + (l.withLesson ? 'with ' + l.withLesson : (l.planDays || 2) + ' d') + ' | avoids ' + avoid.length);
    }
    for (const [k, d] of Object.entries(a.days || {})) u.lessons.find((x) => keyOf(x) === k).planDays = d;
    for (const k of ['weeks', 'endDays', 'metaDescription']) if (a[k]) u[k] = a[k];
  }
  if (process.argv.includes('--list')) continue;
  let out = null; for (const ind of [1, 2, 0]) for (const e of ['\n', '']) if (JSON.stringify(JSON.parse(raw), null, ind) + e === raw.replace(/\r\n/g, '\n')) out = JSON.stringify(j, null, ind) + e;
  if (!out) throw new Error('the format of defs/' + loc + '.json is not known');
  fs.writeFileSync(F, raw.includes('\r\n') ? out.replace(/\n/g, '\r\n') : out); console.log(loc + ': ' + n + ' lessons in ' + Object.keys(units).length + ' units');
}
