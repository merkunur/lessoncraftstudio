#!/usr/bin/env node
/**
 * fr-last (2026-12-23): the last two lessons of « Observer et réfléchir » (grande section): the picture table and copying on a grid.
 * They stand at the end of the unit, so that no lesson number moves. Idempotent.
 *   node scripts/units/year/place-ready-fr-last.js [root]
 */
'use strict';
const fs = require('fs');
const path = require('path');
const ROOT = process.argv[2] || path.join(__dirname, '..', '..', '..');
const F = path.join(ROOT, 'frontend', 'content', 'units', 'defs', 'fr.json');
const raw = fs.readFileSync(F, 'utf8'), j = JSON.parse(raw);
const u = j.units.find((x) => x.id === 'frk-observer-et-reflechir');
const LESSONS = [{ point: 'K:matrix-logic', types: ['K-068'] }, { point: 'K:grid-copy', types: ['K-298', 'K-286'] }];
for (const l of LESSONS) { const i = u.lessons.findIndex((x) => x.point === l.point); if (i < 0) u.lessons.push(l); else Object.assign(u.lessons[i], l); }
u.weeks = 3;
u.metaDescription = 'Grande section : {L} leçons en {W} semaines pour comparer deux images, trouver l\'intrus, l\'ombre, le chemin, l\'image qui manque, et copier un dessin.';
let out = null;
for (const ind of [1, 2, 0]) for (const e of ['\n', '']) if (JSON.stringify(JSON.parse(raw), null, ind) + e === raw.replace(/\r\n/g, '\n')) out = JSON.stringify(j, null, ind) + e;
if (!out) throw new Error('the format of defs/fr.json is not known');
fs.writeFileSync(F, raw.includes('\r\n') ? out.replace(/\n/g, '\r\n') : out);
console.log('frk-observer-et-reflechir: ' + u.lessons.length + ' lessons');
