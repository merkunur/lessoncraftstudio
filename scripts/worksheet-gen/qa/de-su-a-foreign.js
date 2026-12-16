/**
 * de-su-a-foreign.js — the foreign-text check of Batch DE-SU-A (German Vorschule Sachthemen; fix pass 2026-12-16, after the
 * German review found Swedish answer keys (K-745, K-751), Swedish heads of the adults' page (K-748, K-751) and English
 * key words (K-773, K-982) on German pages). Used by qa/verify-de-su-a.js.
 *
 * A German page of the batch FAILS when anything it prints is a word of the SOURCE-LANGUAGE text of the same key and is
 * no German word of the batch:
 *   printed   the text nodes, alt / aria-label / title, the answer key (data-c3-opt, data-c3-key; a picture key prints only
 *             its «=name»), and the extra pages (title and body);
 *   source    for a type made German: the page of its source language (en, or sv for the NOSO-1 types) built with the same
 *             level and seed, and every source text of its German table (the label keys); for a German-only twin: the
 *             English page of the type it is the twin of; for a new type and for every type: its English (and Swedish)
 *             title, instruction and level instructions in the i18n files;
 *   German    the words of every German text of the batch (label values, allowed texts, the German bank entries, the new
 *             types' bank data/sach/su-de-k.js, the German strings and level instructions).
 * So a German key that falls back to its source string (a key the German table misses, an attribute the translator did
 * not reach, a title kept as it came) cannot reach a page.
 */
'use strict';
const path = require('path');
const fs = require('fs');
const WG = path.join(__dirname, '..');
const cheerio = require(require.resolve('cheerio', { paths: [WG] }));
const G = require(path.join(WG, 'types', '_shared', 'su-de-k-german.js'));

const norm = (s) => String(s).replace(/­/g, '').replace(/\s+/g, ' ').trim();
const words = (s) => (String(s).replace(/­/g, '').match(/[\p{L}’'-]+/gu) || []).map((w) => w.replace(/^['’-]+|['’-]+$/g, '').toLowerCase()).filter((w) => /\p{L}{2,}/u.test(w));
/** the German-only twins and the English type each one is made from */
const TWIN_OF = { 'K-978': 'K-715', 'K-979': 'K-718', 'K-980': 'K-722', 'K-981': 'K-812', 'K-982': 'K-899', 'K-983': 'K-805' };

/** every printed string of a page (and its extra pages) */
function printed(html, extra = []) {
  const out = [];
  const one = (h) => {
    const $ = cheerio.load(h || '', null, false); $('style,script').remove();
    $('*').contents().each((i, n) => { if (n.type === 'text' && /\p{L}/u.test(n.data)) out.push(norm(n.data)); });
    $('[aria-label],[alt],[title]').each((i, e) => { for (const a of ['aria-label', 'alt', 'title']) { const v = $(e).attr(a); if (v && /\p{L}/u.test(v)) out.push(norm(v)); } });
    $('[data-c3-opt],[data-c3-key]').each((i, e) => { for (const a of ['data-c3-opt', 'data-c3-key']) { const v = $(e).attr(a); if (v && /\p{L}/u.test(v)) out.push(G.isPicKey(v) ? (/=(.+)$/.exec(v) || [, ''])[1] : norm(v)); } });
  };
  one(html);
  for (const x of extra) { if (x.title) out.push(norm(x.title)); one(x.bodyHtml); }
  return out.filter(Boolean);
}

let GERMAN_WORDS = null;
/** the words of every German text of the batch */
function germanWords(GERMAN, SD, LI, B0) {
  if (GERMAN_WORDS) return GERMAN_WORDS;
  const w = new Set();
  const add = (s) => words(s).forEach((x) => w.add(x));
  for (const id of Object.keys(GERMAN)) {
    const spec = GERMAN[id];
    const { allow, vocab } = G.lexicon(spec);
    for (const s of allow) if (!G.isPicKey(s)) add(s); else add((/=(.+)$/.exec(s) || [, ''])[1]);
    for (const v of vocab) w.add(v.toLowerCase());
  }
  G.stringsOf(B0).forEach((s) => add(s));
  for (const v of Object.values(SD)) if (v && typeof v === 'object') { add(v.title || ''); add(v.instruction || ''); }
  for (const v of Object.values(LI)) if (v && typeof v === 'object') for (const l of Object.values(v)) if (l && l.de) add(l.de);
  GERMAN_WORDS = w;
  return w;
}

/** the source-language words of a type (its strings in en / sv; the label keys of its German table) */
function sourceStringWords(id, spec, SE, SS, LI) {
  const w = new Set();
  const add = (s) => words(s).forEach((x) => w.add(x));
  for (const S of [SE, SS]) if (S && S[id]) { add(S[id].title || ''); add(S[id].instruction || ''); }
  if (LI[id]) for (const l of Object.values(LI[id])) for (const loc of ['en', 'sv']) if (l && l[loc]) add(l[loc]);
  if (spec) for (const k of Object.keys(spec.labels || {})) add(k);
  return w;
}

/**
 * the faults of ONE German page: every printed word that is a source word and no German word.
 *   de     { html, extra } the German page;  src  { html, extra } | null the source page of the same level and seed;
 *   srcW   Set the source string words of the type (sourceStringWords);  deW  Set the German words (germanWords)
 */
function foreignFaults(name, de, src, srcW, deW) {
  const foreign = new Set(srcW);
  if (src) for (const s of printed(src.html, src.extra)) for (const x of words(s)) foreign.add(x);
  for (const x of [...foreign]) if (deW.has(x)) foreign.delete(x);
  const f = [];
  const seen = new Set();
  for (const s of printed(de.html, de.extra)) for (const x of words(s)) if (foreign.has(x) && !seen.has(x)) { seen.add(x); f.push(`${name}: a source-language word on the German page («${x}» in «${s.slice(0, 60)}»)`); }
  return f;
}

module.exports = { printed, germanWords, sourceStringWords, foreignFaults, words, TWIN_OF };
