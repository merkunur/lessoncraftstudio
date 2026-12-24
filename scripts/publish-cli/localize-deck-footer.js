#!/usr/bin/env node
/**
 * The credit line under a live worksheet page in the page's own language (2026-12-24): "Made with LessonCraftStudio.com" stood in English
 * on the pages of all eleven languages. Runs on the server, in place, keeps the file's date; a second run finds nothing.
 *   node scripts/publish-cli/localize-deck-footer.js [--loc=nl,sv] [--confirm]
 */
'use strict';
const fs = require('fs');
const path = require('path');
const ROOT = process.env.LCS_DECKS_ROOT || '/var/www/lcs-media/decks';
const WORDS = { sv: 'Skapat med', fr: 'Créé avec', no: 'Laget med', nl: 'Gemaakt met', de: 'Erstellt mit', da: 'Lavet med', it: 'Creato con', es: 'Hecho con', pt: 'Feito com', fi: 'Tehty palvelussa' };
const arg = process.argv.find((a) => a.startsWith('--loc='));
const locs = arg ? arg.slice(6).split(',') : Object.keys(WORDS);
const go = process.argv.includes('--confirm');
const EN = '<footer class="lcs-footer">Made with <a ';
for (const l of locs) {
  if (!WORDS[l]) throw new Error('no wording for ' + l);
  const own = '<footer class="lcs-footer">' + WORDS[l] + ' <a ';
  let change = 0, right = 0, other = 0;
  for (const s of fs.readdirSync(path.join(ROOT, l))) {
    if (/-v\d+$/.test(s)) continue;                      // the address is a link to the current version
    let f; try { f = fs.realpathSync(path.join(ROOT, l, s, 'deck.html')); } catch (e) { continue; }
    const h = fs.readFileSync(f, 'utf8');
    if (h.includes(own)) { right++; continue; }
    if (h.split(EN).length !== 2) { other++; continue; }
    change++;
    if (!go) continue;
    const st = fs.statSync(f), tmp = f + '.tmp-footer';
    fs.writeFileSync(tmp, h.replace(EN, () => own), { mode: st.mode });
    fs.chownSync(tmp, st.uid, st.gid);
    fs.utimesSync(tmp, st.atime, st.mtime);
    fs.renameSync(tmp, f);
  }
  console.log(l + ': ' + (go ? 'changed ' : 'to change ') + change + ' | already right ' + right + ' | without this line ' + other);
}
