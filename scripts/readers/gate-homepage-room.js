#!/usr/bin/env node
/**
 * Gate (2026-12-13): every language whose reader hubs are live (frontend/content/readers/hubs.<loc>.json) has its
 * Reading Room on the homepage, i.e. its three strings in READERS_ROOM_TEXT of frontend/app/[locale]/page.tsx (the room
 * renders nothing for a language without them). The Swedish Småböcker were live for days without a homepage room.
 *
 *   node scripts/readers/gate-homepage-room.js            exit 0 clean, 1 a language without its room
 *   node scripts/readers/gate-homepage-room.js --poison   proves the rule: a hubs file of a made-up language must fail
 */
'use strict';
const fs = require('fs');
const path = require('path');
const REPO = path.resolve(__dirname, '..', '..');
const HUBS = path.join(REPO, 'frontend', 'content', 'readers');
const PAGE = path.join(REPO, 'frontend', 'app', '[locale]', 'page.tsx');

function missing(locales, src) {
  const block = (/const READERS_ROOM_TEXT[^=]*=\s*\{([\s\S]*?)\n\};/.exec(src) || [])[1];
  if (block == null) return ['(READERS_ROOM_TEXT not found in page.tsx)'];
  const has = new Set([...block.matchAll(/^\s*([a-z]{2}):\s*\{\s*title:\s*'[^']+',\s*tag:\s*'[^']+',\s*cta:\s*'[^']+'/gm)].map((m) => m[1]));
  return locales.filter((l) => !has.has(l));
}

const src = fs.readFileSync(PAGE, 'utf8');
const locales = fs.readdirSync(HUBS).map((f) => (/^hubs\.([a-z]{2})\.json$/.exec(f) || [])[1]).filter(Boolean).sort();
if (process.argv.includes('--poison')) {
  const caught = missing([...locales, 'zz'], src).includes('zz');
  const clean = missing(locales, src.replace(/const READERS_ROOM_TEXT[\s\S]*?\n\};/, 'const READERS_ROOM_TEXT = {\n};')).length === locales.length;
  console.log(`poison: made-up language ${caught ? 'caught' : 'MISSED'}; emptied table ${clean ? 'caught' : 'MISSED'}`);
  process.exit(caught && clean ? 0 : 1);
}
const bad = missing(locales, src);
if (bad.length) { console.log(`FAIL readers homepage room: live reader hubs but no homepage room for ${bad.join(', ')} (READERS_ROOM_TEXT in frontend/app/[locale]/page.tsx)`); process.exit(1); }
console.log(`readers homepage room: ${locales.join(', ')} all have their room`);
