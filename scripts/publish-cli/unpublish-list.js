#!/usr/bin/env node
/**
 * unpublish-list.js: withdraw a list of worksheets with unpublish.js (files to .archived for 14 days, row to 'archived').
 * The list is a content file { <locale>: [slugs] } that also feeds the redirects (gen-old-slug-redirects.js), so no address of a
 * withdrawn worksheet ends on a missing page. First use: 31 Dec 2026, all but six cryptograms per language.
 *
 *   node scripts/publish-cli/unpublish-list.js --list=frontend/content/deck-details/retired-cryptograms.json --type=cryptogram [--apply]
 * Without --apply it only counts. Every row must be of the named type; a shared link or a collection stops the run.
 */
'use strict';
const fs = require('fs'); const path = require('path');
const arg = (k) => { const a = process.argv.find((x) => x.startsWith('--' + k + '=')); return a ? a.split('=').slice(1).join('=') : null; };
const ROOT = '/var/www/lcs-media/decks';
(async () => {
  const REPO = path.join(__dirname, '..', '..');
  if (!process.env.DATABASE_URL) { const m = fs.readFileSync(path.join(REPO, 'frontend', '.env.production'), 'utf8').match(/^DATABASE_URL=(.*)$/m); process.env.DATABASE_URL = m[1].trim().replace(/^["']|["']$/g, ''); }
  const db = require('./db'); const { unpublish } = require('./unpublish');
  const list = JSON.parse(fs.readFileSync(path.resolve(REPO, arg('list')), 'utf8')); const type = arg('type'); if (!type) throw new Error('--type is missing');
  const todo = []; let gone = 0; const alias = [];
  for (const [language, slugs] of Object.entries(list)) {
    const rows = await db.client().deck.findMany({ where: { language, slug: { in: slugs } }, select: { id: true, slug: true, status: true, exerciseType: true } });
    const by = new Map(rows.map((r) => [r.slug, r]));
    for (const slug of slugs) {
      const r = by.get(slug); if (!r) { alias.push([language, slug]); continue; }
      if (r.exerciseType !== type) throw new Error(`${language}/${slug} is a ${r.exerciseType}, not a ${type}`);
      if (r.status !== 'published') { gone++; continue; }
      todo.push({ language, slug, id: r.id });
    }
  }
  const ids = todo.map((t) => t.id);
  const used = await db.client().playLink.count({ where: { deckId: { in: ids } } }) + await db.client().collectionDeck.count({ where: { deckId: { in: ids } } });
  const left = await db.client().deck.groupBy({ by: ['language'], where: { exerciseType: type, status: 'published', id: { notIn: ids } }, _count: { _all: true } });
  console.log(`${todo.length} to withdraw, ${gone} withdrawn before, ${alias.length} old addresses without a row, ${used} in shared links or collections; left: ${left.map((l) => l.language + ' ' + l._count._all).join(', ')}`);
  if (used) throw new Error('a teacher uses one of them: take it off the list');
  if (!process.argv.includes('--apply')) { await db.disconnect(); return; }
  const say = console.error; console.error = () => {}; let n = 0;
  for (const t of todo) { try { await unpublish(t); n++; } catch (e) { say(`${t.language}/${t.slug}: ${e.message}`); } }
  console.error = say;
  for (const [l, s] of alias) { const p = path.join(ROOT, l, s); try { if (fs.lstatSync(p).isSymbolicLink() && !fs.existsSync(p)) fs.unlinkSync(p); } catch { /* no link of that name */ } }
  console.log(`${n} of ${todo.length} withdrawn`); await db.disconnect(); if (n !== todo.length) process.exit(1);
})().catch((e) => { console.error(e.message); process.exit(1); });
