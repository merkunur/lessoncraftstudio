/**
 * su-de-k-german.js — Batch DE-SU-A (German Vorschule Sachthemen, Daily Teaching System G5c, 2026-12-16): the German page
 * of an existing English (or Swedish) type, made WITHOUT touching its factory, and the German-only twin of a US-shaped
 * type. The SU-1 contract (su-de-1-german.js, not changed) widened for the Vorschule types:
 *
 *   module.exports = germanK(makeXType({ … }))              the type's German page (its other pages unchanged)
 *   module.exports = germanK(makeNosoType({ … }), 'sv')      a Swedish-only NOSO-1 type: the German page is made from the
 *                                                            Swedish one
 *   module.exports = germanTwin('K-9xx', () => makeXType({ id: 'K-9xx', … }))   a German-only twin of a US-shaped type:
 *                                                            the factory's layout with a German bank of its own
 *
 * The German texts live in data/sach/su-de-k-german.js (git-ignored, like every bank), read ONLY by a German build.
 * A spec (GERMAN[id]) holds:
 *   labels  { source text: German text } for the fixed texts of the page (heads, words, the teacher's page frame);
 *   bank    { file, entry }  a bank-driven factory (the curr-en batches): for ONE build, `entry` (the German entry, the
 *           same shape as the English one) stands in the factory's bank under the type's id; restored in a finally, so
 *           an English build never sees it (and a twin's entry is never left in the factory's bank);
 *   swap    () => restoreFn  any other narrowing of a bank for one build (e.g. an item dropped that is US-shaped);
 *   split   RegExp (one capture group: the separators) for texts the factory joins from bank texts (the key lines of
 *           the teacher's page): every piece between separators must be a label or a German text;
 *   rules   [[RegExp, German]] for texts the factory composes otherwise (a frame sentence around a bank text);
 *   html    (html) => html   a German look for a drawing in code.
 * Every visible text node and every aria-label / alt / title of the German page must be (a) a label, (b) a text of the
 * German bank entry or a label value, or (c) after the rules, made only of words that occur in (b) or in the rules'
 * German. Anything else REFUSES the page (throws): an English or Swedish word can never reach a German page.
 * The English (Swedish) build is called with its own locale and rng, so every existing page stays byte-identical.
 */
'use strict';
const path = require('path');
const WG = path.join(__dirname, '..', '..');

const norm = (s) => String(s).replace(/\s+/g, ' ').trim();
const wordy = (s) => /\p{L}/u.test(s);
const words = (s) => (String(s).match(/[\p{L}\p{N}’'-]+/gu) || []).map((w) => w.replace(/^['’-]+|['’-]+$/g, '')).filter((w) => /\p{L}/u.test(w));
const isDe = (locale) => String(locale || 'en').slice(0, 2) === 'de';

// (Batch DE-SU-B, 2026-12-16: the Klasse-1 types made German keep their texts in data/sach/su-de-1b-german.js, read
// only when the id is not a Vorschule one; a Vorschule page reads exactly what it read before)
// (Batch DE-SU-C, 2026-12-17: the Klasse-2 types made German keep their texts in data/sach/su-de-2c-german.js, read only
// when neither earlier file has the id; every earlier page reads exactly what it read before)
// (Batch DE-SU-D, 2026-12-17: the Klasse-3 types made German keep their texts in data/sach/su-de-3d-german.js, read only
// when none of the earlier files has the id; every earlier page reads exactly what it read before)
const specOf = (id) => { const s = require(path.join(WG, 'data', 'sach', 'su-de-k-german.js')).GERMAN[id] || (/^G[123]-/.test(id) ? require(path.join(WG, 'data', 'sach', 'su-de-1b-german.js')).GERMAN[id] || require(path.join(WG, 'data', 'sach', 'su-de-2c-german.js')).GERMAN[id] || require(path.join(WG, 'data', 'sach', 'su-de-3d-german.js')).GERMAN[id] : null); if (!s) throw new Error(id + ': no German texts (su-de-k-german.js, su-de-1b-german.js, su-de-2c-german.js, su-de-3d-german.js)'); return s; };

/** every string of a bank entry (picture keys theme/noun and ids left out). The fix pass of 2026-12-16: the factory's
 * own ids (`g`, `id`: «lake», «mountain» …) are NOT German texts; counted as such they let an English picture name
 * through to the key line of K-982 */
const ID_KEYS = new Set(['g', 'id']);
/** (and a string that names a KEY of the same entry is an id too: K-981's plan lists its rooms as «office», «nurse» …,
 * the keys of its rooms; counted as German they let the English ids through to the answer key) */
function keysOf(v, out = new Set()) {
  if (Array.isArray(v)) v.forEach((x) => keysOf(x, out));
  else if (v && typeof v === 'object') Object.entries(v).forEach(([k, x]) => { out.add(k); keysOf(x, out); });
  return out;
}
function stringsOf(v, out = new Set(), ids = keysOf(v)) {
  if (typeof v === 'string') { if (wordy(v) && !/^[\w ]+\/[\w .()-]+$/.test(v) && !ids.has(v)) out.add(norm(v)); }
  else if (Array.isArray(v)) v.forEach((x) => stringsOf(x, out, ids));
  else if (v && typeof v === 'object') Object.entries(v).forEach(([k, x]) => { if (!ID_KEYS.has(k)) stringsOf(x, out, ids); });
  return out;
}
/** a picture key (theme/noun, art:name, with or without «=name»): a file, never a printed word */
const isPicKey = (s) => /^[\w ]+\/[\w .()-]+(=.*)?$|^[\w-]+:[\w.-]+(=.*)?$/.test(norm(s));
/** the attributes of the page's answer key (the interactive check compares them; the deck's key prints them) */
const KEY_ATTRS = ['data-c3-opt', 'data-c3-key'];

/** the texts a German page may print, and the words they are made of */
function lexicon(spec) {
  if (spec._lex) return spec._lex;
  const allow = new Set(Object.values(spec.labels || {}).map(norm));
  if (spec.bank) stringsOf(spec.bank.entry, allow);
  for (const x of spec.allow || []) allow.add(norm(x));
  // (a picture «key=name» prints its name: the name is a German text of the page)
  for (const s of [...allow]) { const m = /^[^=\s][^=]*\/[^=]*=(.+)$|^[\w-]+:[^=]+=(.+)$/.exec(s); if (m) allow.add(norm(m[1] || m[2])); }
  const vocab = new Set();
  // (a picture key «theme/noun» or «art:name=…» names a file, not a German word: its words stay out of the vocabulary)
  for (const s of allow) if (!/^[\w ]+\/|^[\w-]+:/.test(s)) for (const w of words(s)) vocab.add(w.toLowerCase());
  for (const [, de] of spec.rules || []) if (typeof de === 'string') for (const w of words(de)) vocab.add(w.toLowerCase());
  spec._lex = { allow, vocab };
  return spec._lex;
}

function translateHtml(html, spec, id, srcLang) {
  const cheerio = require(require.resolve('cheerio', { paths: [WG] }));
  const $ = cheerio.load(html, null, false);
  const labels = spec.labels || {};
  const { allow, vocab } = lexicon(spec);
  const miss = new Set();
  const tr = (raw) => {
    const k = norm(raw);
    if (!k || !wordy(k)) return raw;
    const lead = /^\s*/.exec(raw)[0], tail = /\s*$/.exec(raw)[0];
    if (k in labels) return lead + labels[k] + tail;
    if (allow.has(k)) return raw;
    // a text the factory composes from bank texts (a key line «a: b · c: d», «1. card → happy face (…) 2. …»): the
    // rules first (the frame words), then split at spec.split (a RegExp with ONE capture group, the separators); every
    // piece must be a label, or a German text, or made only of words of the German texts
    if (!spec.split && !(spec.rules || []).length) { miss.add(k); return raw; }
    let r = k;
    // spec.inner: a key line that quotes whole printed sentences («1. Keeps you safe. yes (smile) 2. …»): every label of at
    // least spec.inner characters is replaced where it stands, longest first, before the rules
    if (spec.inner) for (const [en, de] of Object.entries(labels).filter(([en]) => en.length >= spec.inner).sort((a, b) => b[0].length - a[0].length)) r = r.split(en).join(de);
    for (const [re, de] of spec.rules || []) r = r.replace(re, de);
    const parts = spec.split ? r.split(spec.split) : [r];
    let bad = null;
    const done = parts.map((p, i) => {
      if (bad) return p;
      const q = p.trim();
      if (spec.split && i % 2) return q in labels ? p.replace(q, labels[q]) : p;
      if (!q || !wordy(q)) return p;
      // a label first: a source text always becomes its German, even where the same string is also allowed
      if (q in labels) return p.replace(q, labels[q]);
      if (allow.has(q)) return p;
      if (words(q).every((w) => vocab.has(w.toLowerCase()))) return p;
      bad = q; return p;
    });
    if (!bad) return lead + done.join('') + tail;
    miss.add(bad && bad !== k ? bad : k); return raw;
  };
  $('*').contents().each((i, n) => {
    if (n.type !== 'text') return;
    if (n.parent && (n.parent.name === 'style' || n.parent.name === 'script')) return;
    n.data = tr(n.data);
  });
  $('[aria-label],[alt],[title]').each((i, e) => { for (const a of ['aria-label', 'alt', 'title']) { const v = $(e).attr(a); if (v != null && wordy(v)) $(e).attr(a, tr(v)); } });
  // the answer key: an option's text and an item's key are the words the interactive check and the deck's key print;
  // the same tr() as the visible text, so a key and its option stay equal (a picture key is a file name, left as is)
  $(KEY_ATTRS.map((a) => `[${a}]`).join(',')).each((i, e) => { for (const a of KEY_ATTRS) { const v = $(e).attr(a); if (v != null && wordy(v) && !isPicKey(v)) $(e).attr(a, norm(tr(v))); } });
  // a word to TRACE is drawn as strokes: drawn again from the German text with the same lane (as su-de-1-german.js)
  $('svg[data-lcs-prim="trace-word"]').each((i, e) => {
    const el = $(e), src = norm(el.attr('data-lcs-text') || '');
    if (!wordy(src)) return;
    if (!(src in labels)) { miss.add(src); return; }
    const { strokeWordLane } = require(path.join(WG, 'primitives', 'trace-path.js'));
    const w = Number(el.attr('width')), h = Number(el.attr('height'));
    const svg = strokeWordLane({ text: labels[src], w, h, glyphH: Math.round(h * 0.56), reps: Number(el.attr('data-lcs-reps') || 1), stack: el.attr('data-lcs-stack') === '1', modelless: el.attr('data-lcs-modelless') === '1', padLeft: 14 }).svg;
    const keep = Object.entries(e.attribs).filter(([k]) => !/^(data-lcs-|xmlns|width|height|viewBox)/.test(k)).map(([k, v]) => `${k}="${String(v).replace(/"/g, '&quot;')}"`).join(' ');
    const open = /^<svg[^>]*>/.exec(svg)[0];
    el.replaceWith(svg.replace(open, open.replace(/ (aria-label|role)="[^"]*"/g, '').replace(/^<svg /, '<svg ' + keep + ' ')));
  });
  $('[lang]').each((i, e) => { if ($(e).attr('lang') === srcLang) $(e).attr('lang', 'de'); });
  $('[data-dk]').first().attr('data-su-german', 'k');
  if (miss.size) throw new Error(`${id}: no German for ${[...miss].map((x) => '«' + x + '»').join(', ')} (refuse)`);
  return $.html();
}

/** an extra page's title through the same check as the page (a title with no German refuses, never prints the source) */
function translateTitle(title, spec, id, srcLang) {
  if (!title || !wordy(title)) return title;
  const html = translateHtml(`<p>${String(title).replace(/&/g, '&amp;').replace(/</g, '&lt;')}</p>`, spec, id, srcLang);
  const cheerio = require(require.resolve('cheerio', { paths: [WG] }));
  return cheerio.load(html, null, false)('p').text();
}

/** puts the German bank entry (and any swap) in place for one call; restores in a finally */
function withGerman(spec, key, fn, at) {
  const undo = [];
  try {
    if (spec.bank) {
      const B = require(path.join(WG, spec.bank.file));
      const had = Object.prototype.hasOwnProperty.call(B, key), save = B[key];
      B[key] = spec.bank.entry;
      undo.push(() => { if (had) B[key] = save; else delete B[key]; });
    }
    if (spec.swap) undo.push(spec.swap(at || {}));
    return fn();
  } finally { while (undo.length) { const u = undo.pop(); if (u) u(); } }
}

/** German quotation marks on a German page: “…” becomes „…“ (the review of 2026-12-16, row 26) */
const germanQuotes = (h) => h.replace(/“([^“”<]*)”/g, '„$1“');
/** the adults' page's reading line names only what THIS page asks the child to do (row 24 of the review: the shared
 * line «kreist ein Gesicht oder ein Bild ein … malt aus, malt oder schreibt» named tasks the level does not have).
 * What the page asks is read off the page: its verbs, its face options, its kinds of parts. */
const PICTURE_PARTS = new Set(['pick', 'rocks', 'grid', 'x7bpicrow', 'x7tools', 'x7lens', 'x7bal']);
const WORD_PARTS = new Set(['choose', 'x7bopt', 'x7tq', 'tq', 'x7btwo', 'match', 'sort2']);
function readLineFor(page, srcBody, deBody) {
  const re = /(vorlesen; )das Kind [^.<]*\./;
  if (!re.test(page)) return page;
  const text = deBody.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ');
  const parts = new Set((srcBody.match(/data-tx-part="([a-z0-9]+)/g) || []).map((m) => m.split('"')[1]));
  const has = (set) => [...parts].some((p) => set.has(p));
  const faces = /data-c3-opt="(good|not)"/.test(srcBody);
  const what = [];
  if (faces) what.push('ein Gesicht');
  if (has(WORD_PARTS)) what.push('ein vorgelesenes Wort');
  if (has(PICTURE_PARTS)) what.push('ein Bild');
  const oder = (xs) => (xs.length < 2 ? xs.join('') : xs.slice(0, -1).join(', ') + ' oder ' + xs[xs.length - 1]);
  const acts = [];
  if (what.length || /\bKreise\b/.test(text)) acts.push('kreist ' + (what.length ? oder(what) : 'die Antwort') + ' ein');
  if (/\bKreuze\b/.test(text)) acts.push('kreuzt an');
  if (/\bVerbinde\b/.test(text)) acts.push('verbindet');
  if (/\bMale\b[^.!?]*\b(aus|an)[.!?]/.test(text)) acts.push('malt aus');
  if (parts.has('draw') || parts.has('draw2') || /\bMale\b(?![^.!?]*\b(aus|an)[.!?])/.test(text)) acts.push('malt');
  if (/\bSchreibe\b/.test(text)) acts.push(parts.has('order') ? 'schreibt die Zahlen' : 'schreibt');
  if (parts.has('frame') || parts.has('talk') || /\bErzähl/.test(text)) acts.push('erzählt');
  if (!acts.length) return page;
  return page.replace(re, (m, a) => `${a}das Kind ${oder(acts)}.`);
}

function germanBuild(type, build, args, ctx, src) {
  const spec = specOf(type.id);
  const run = () => withGerman(spec, spec.bankKey || type.id, () => build.call(type, { ...args, locale: src }, ctx), { args, ctx, type });
  let out = run();
  // spec.accept(source build) → false: build again (the rng has moved on; deterministic per seed): a German page that
  // must not show a pattern the source factory allows (K-829: the same rock letter right three times in a row)
  if (spec.accept) { for (let t = 0; t < 60 && !spec.accept(out); t++) out = run(); if (!spec.accept(out)) throw new Error(type.id + ': no German page passes its accept check'); }
  const own = spec.html || ((h) => h);
  const look = (h) => germanQuotes(own(h));
  const de = { ...out, bodyHtml: look(translateHtml(out.bodyHtml, spec, type.id, src)) };
  if (out.extraPages) de.extraPages = out.extraPages.map((p) => ({ ...p, bodyHtml: readLineFor(look(translateHtml(p.bodyHtml, spec, type.id, src)), out.bodyHtml, de.bodyHtml), ...(p.title ? { title: translateTitle(p.title, spec, type.id, src) } : {}) }));
  // a page for the adults written in German (an experiment, a game the adult must set up; the German review of
  // 2026-12-16): spec.adults(level, the source build) → { title, parts } or null
  if (spec.adults) {
    const a = spec.adults(Number(args && args.difficulty), out);
    if (a) {
      const p = require('./lit-de-3c-kit.js').teacherPage(a.title, a.parts);
      de.extraPages = [...(de.extraPages || []), { ...p, title: 'Für die Erwachsenen: ' + a.title }];
    }
  }
  // spec.post(the German build, level, the source build) → the German build: a last German-only step that knows the
  // level (the Klasse-1 batch DE-SU-B, 2026-12-16: the teacher page's head, the level's own reading of the page)
  if (spec.post) return spec.post(de, Number(args && args.difficulty), out);
  return de;
}

/** the type's German page; every other build unchanged */
function germanK(type, src = 'en') {
  const build = type.build;
  return Object.assign(type, {
    suGermanK: true, suGermanSrc: src,
    ...(type.onlyLocales ? { onlyLocales: [...new Set([...type.onlyLocales, 'de'])] } : {}),
    build(args, ctx) {
      if (!isDe(args && args.locale)) return build.call(this, args, ctx);
      return germanBuild(type, build, args, ctx, src);
    },
  });
}

/** a German-only twin: make() builds the type through its factory while the German entry stands under the twin's id */
function germanTwin(id, make, src = 'en') {
  const spec = specOf(id);
  const type = withGerman(spec, spec.bankKey || id, make);
  const build = type.build;
  return Object.assign(type, {
    suGermanK: true, suGermanTwin: true, suGermanSrc: src,
    onlyLocales: ['de'],
    build(args, ctx) {
      if (!isDe(args && args.locale)) throw new Error(`${id}: printed in German only (no ${args && args.locale} page; the German twin of a US-shaped page)`);
      return germanBuild(type, build, args, ctx, src);
    },
  });
}

module.exports = { germanK, germanTwin, translateHtml, translateTitle, stringsOf, specOf, lexicon, isPicKey, KEY_ATTRS };
