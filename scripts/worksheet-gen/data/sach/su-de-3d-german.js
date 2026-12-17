/**
 * Batch DE-SU-D (German Sachunterricht Klasse 3 additions, G5d, 2026-12-17): the German texts of the English (and
 * Swedish) types made German for the Klasse-3 Sachunterricht year, and of their German-only twins (G3-860 upward)
 * (types/_shared/su-de-k-german.js germanK / germanTwin; that module reads this file for a G1/G2/G3 id that none of
 * su-de-k-german.js, su-de-1b-german.js and su-de-2c-german.js has). The contract is the one of su-de-k-german.js: a
 * page text missing here makes the German page refuse, never print English or Swedish. Titles and instructions live in
 * i18n/strings.de.json and level-instructions.json. The bank-driven types (curr-en tx1, tx2, tx3, tx5, tx7b) take their
 * German bank entry from su-de-3d-banks.js and the frames of the Vorschule batch (su-de-k-german.js: TX1F …); the dk, t1,
 * t4 and noso types take labels collected over 150 seeds a level (lcs-stage-d/stage-f/vorschule-de/sud/work/collect.js).
 * Every page (spec.post): the teacher page's head «Für die Lehrkraft»; the box read aloud only where the level has one;
 * a page without a teacher page gets one («Lösung») with the answer of every closed item and what counts on the open ones.
 */
'use strict';
const path = require('path');

const WGD = path.join(__dirname, '..', '..');
const GERMAN = {};

/* ================================================================ the dk pages (data/sach/su-de-3d-dk.js) */
const DK = require('./su-de-3d-dk.js');
Object.assign(GERMAN, DK.GERMAN_DK);
/* ================================================================ the bank, t1, t4 and noso pages (data/sach/su-de-3d-tx.js) */
const TX = require('./su-de-3d-tx.js');
Object.assign(GERMAN, TX.GERMAN_TX);

/* ================================================================ every page of the batch (spec.post) */
const KIT = require(path.join(WGD, 'types', '_shared', 'lit-de-3c-kit.js'));
const titleOf = (id) => { const s = require(path.join(WGD, 'i18n', 'strings.de.json'))[id]; if (!s || !s.title) throw new Error('su-de-3d-german: no German title for ' + id); return s.title; };
/** one more part at the end of the page's own teacher page (same markup as KIT.teacherPage) */
const addPart = (de, part) => {
  const inner = KIT.teacherPage('x', [part]).bodyHtml.replace(/^<div[^>]*>/, '').replace(/<\/div>$/, '');
  let done = false;
  de.extraPages = (de.extraPages || []).map((p) => { if (done || !/data-c3-teacherpage/.test(p.bodyHtml)) return p; done = true; return { ...p, bodyHtml: p.bodyHtml.replace(/<\/div>$/, inner + '</div>') }; });
  if (!done) throw new Error('su-de-3d-german: no teacher page to add to');
  return de;
};
const addPage = (de, id, parts) => { de.extraPages = [...(de.extraPages || []), KIT.teacherPage(titleOf(id), parts.filter((x) => x && x.text))]; return de; };
const HOW = /(data-c3-teacherlabel="1">So wird das Blatt genutzt<\/div><div [^>]*data-c3-teacher="1"[^>]*>)([^<]*)(<\/div>)/;
const how = (de, fn) => { de.extraPages = (de.extraPages || []).map((p) => ({ ...p, bodyHtml: p.bodyHtml.replace(HOW, (m, a, t, b) => a + fn(t) + b) })); return de; };
function common(de, lv, spec) {
  de.extraPages = (de.extraPages || []).map((p) => ({ ...p, title: p.title && p.title.replace(/^Für die Erwachsenen: /, 'Für die Lehrkraft: '), bodyHtml: p.bodyHtml.replace(/Hinweis für die Erwachsenen/g, 'Hinweis für die Lehrkraft') }));
  if (spec.bank) {
    const box = /data-tx-part="learn"/.test(de.bodyHtml);
    how(de, (t) => {
      let x = box ? t : t.replace(/ ?Lesen Sie den Kasten vor\.(?= |$)/g, '').trim();
      if (box && lv === 1 && !/Kasten vor/.test(x)) x = 'Lesen Sie den Kasten vor. ' + x;
      return x;
    });
  }
  return de;
}
/** the teacher page of a type that has none in its source language: (de, lv, source build) → parts */
const LOESUNG = Object.assign({}, DK.LOESUNG_DK, TX.LOESUNG_TX || {});
/** a part added to the type's own teacher page: (de, lv, source build) → { label, text } or null */
const MORE = Object.assign({}, TX.MORE_TX || {});
const finish = () => {
  for (const [id, spec] of Object.entries(GERMAN)) {
    if (spec._post) continue;
    const own = spec.post;
    spec._post = true;
    spec.post = (de, lv, out) => {
      de = common(de, lv, spec);
      if (LOESUNG[id]) addPage(de, id, LOESUNG[id](de, lv, out));
      for (const p of [].concat((MORE[id] && MORE[id](de, lv, out)) || [])) if (p && p.text) addPart(de, p);
      return own ? own(de, lv, out) : de;
    };
  }
};
finish();

module.exports = { GERMAN, LOESUNG };
