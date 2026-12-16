/**
 * kita-de-german.js — Batch DE-KITA (German Kita-Themen year, Daily Teaching System G5d, 2026-12-16): the German page of
 * an existing English pre-K type the Kita units hand out, made WITHOUT touching its factory. The contract of
 * su-de-k-german.js (Batch DE-SU-A; imported, never changed: translateHtml and translateTitle do the work) with this
 * batch's own texts:
 *
 *   module.exports = germanKita(makeXType({ … }))     the type's German page; every other page of it unchanged
 *
 * The German texts live in data/kita/kita-de-german.js (git-ignored, like every bank), read ONLY by a German build. A spec
 * (GERMAN[id]) holds labels, bank (or banks), swap, split, rules, allow, html, accept as su-de-k-german.js describes, and:
 *   banks   [{ file, field, value }]   fields of the factory's bank swapped for ONE German build (restored in a finally,
 *           so an English build never sees them): the German stories, names and pictures of the page;
 *   adults  (level, sourceBuild) → { title, parts }   a page for the adults written in German, ADDED after the page
 *           (the source's teacher page is translated as well, through labels and rules).
 * Every visible text of the German page must be German (a label, a text of the German bank, or made of their words):
 * anything else REFUSES the page (throws), so an English word never reaches a German page. The English build is called
 * with its own locale and rng: every existing page stays byte-identical.
 */
'use strict';
const path = require('path');
const WG = path.join(__dirname, '..', '..');
const { translateHtml, translateTitle, lexicon } = require('./su-de-k-german.js');
const words = (s) => (String(s).match(/[\p{L}\p{N}’'-]+/gu) || []).map((w) => w.replace(/^['’-]+|['’-]+$/g, '')).filter((w) => /\p{L}/u.test(w));

const isDe = (locale) => String(locale || 'en').slice(0, 2) === 'de';
const specOf = (id) => { const s = require(path.join(WG, 'data', 'kita', 'kita-de-german.js')).GERMAN[id]; if (!s) throw new Error(id + ': no German texts (data/kita/kita-de-german.js)'); return s; };

/** the German bank fields in place for one call; restored in a finally (an English build never sees them) */
function withGerman(spec, fn) {
  const undo = [];
  try {
    for (const b of spec.banks || []) {
      const B = require(path.join(WG, b.file));
      const had = Object.prototype.hasOwnProperty.call(B, b.field), save = B[b.field];
      B[b.field] = typeof b.value === 'function' ? b.value(save) : b.value;
      undo.push(() => { if (had) B[b.field] = save; else delete B[b.field]; });
    }
    if (spec.swap) undo.push(spec.swap());
    return fn();
  } finally { while (undo.length) { const u = undo.pop(); if (u) u(); } }
}

/** German quotation marks: “…” and "…" become „…“ */
const germanQuotes = (h) => h.replace(/“([^“”<]*)”/g, '„$1“').replace(/(^|[\s(>])"([^"<>]*)"(?=[\s.,;:!?)<]|$)/g, '$1„$2“');

function germanBuild(type, build, args, ctx, src) {
  const spec = specOf(type.id);
  // the translator's lexicon is built from the spec once; the bank values are part of it (their strings are German)
  if (!spec._banked) {
    spec.allow = [...(spec.allow || []), ...bankStrings(spec), ...(spec.vocab || [])];
    // (su-de-k-german's lexicon takes a text that starts «Word:» for a picture key and keeps its words out: a copy
    // without the colons gives the words of «Abwechseln: Erst spielt …» to the lexicon)
    spec.allow = spec.allow.concat([...spec.allow, ...Object.values(spec.labels || {})].filter((s) => /^[\w-]+:/u.test(s) || /^\p{L}+:/u.test(s)).map((s) => s.replace(/:/g, ' ')));
    // a rule whose German is a function: the words IT writes (never the words it copies from the source text) join the
    // lexicon, so a copied English word still refuses the page
    spec.rules = (spec.rules || []).map(([re, de]) => [re, typeof de !== 'function' ? de : (...a) => {
      const out = de(...a);
      const caps = new Set(a.slice(1, a.length - 2).filter((x) => typeof x === 'string').flatMap(words).map((w) => w.toLowerCase()));
      const lx = lexicon(spec);
      for (const w of words(out)) if (!caps.has(w.toLowerCase())) lx.vocab.add(w.toLowerCase());
      return out;
    }]);
    spec._banked = true;
  }
  const run = () => withGerman(spec, () => build.call(type, { ...args, locale: src }, ctx));
  let out = run();
  if (spec.accept) { for (let t = 0; t < 60 && !spec.accept(out, args, ctx); t++) out = run(); if (!spec.accept(out, args, ctx)) throw new Error(type.id + ': no German page passes its accept check'); }
  // spec.html(h, args, ctx, where) and spec.accept(out, args, ctx) see the level and the copy; where = 'body' | 'extra'
  const own = spec.html || ((h) => h);
  const look = (h, where) => germanQuotes(own(h, args, ctx, where));
  const de = { ...out, bodyHtml: look(translateHtml(out.bodyHtml, spec, type.id, src), 'body') };
  if (out.extraPages) de.extraPages = out.extraPages.map((p) => ({ ...p, bodyHtml: look(translateHtml(p.bodyHtml, spec, type.id, src), 'extra'), ...(p.title ? { title: translateTitle(p.title, spec, type.id, src) } : {}) }));
  if (spec.adults) {
    const a = spec.adults(Number(args && args.difficulty), out);
    if (a) {
      const p = require('./lit-de-3c-kit.js').teacherPage(a.title, a.parts);
      de.extraPages = [...(de.extraPages || []), { ...p, title: 'Für die Erwachsenen: ' + a.title }];
    }
  }
  return de;
}

/** every printable string of the German bank fields (picture keys theme/noun left out) */
function bankStrings(spec) {
  const out = [];
  const walk = (v, k) => {
    if (typeof v === 'string') { if (/\p{L}/u.test(v) && !/^[\w ]+\/[\w .()-]+$/.test(v) && !/^art:/.test(v) && !(spec.ids || []).includes(k)) out.push(v); }
    else if (Array.isArray(v)) v.forEach((x) => walk(x, k));
    else if (v && typeof v === 'object') Object.entries(v).forEach(([kk, x]) => { if (!(spec.ids || []).includes(kk)) walk(x, kk); });
  };
  for (const b of spec.banks || []) if (typeof b.value !== 'function') walk(b.value, b.field);
  for (const b of spec.banks || []) if (typeof b.value === 'function' && b.texts) walk(b.texts, b.field);
  return out;
}

/** the type's German page; every other build unchanged */
function germanKita(type, src = 'en') {
  const build = type.build;
  return Object.assign(type, {
    kitaGerman: true, kitaGermanSrc: src,
    ...(type.onlyLocales ? { onlyLocales: [...new Set([...type.onlyLocales, 'de'])] } : {}),
    build(args, ctx) {
      if (!isDe(args && args.locale)) return build.call(this, args, ctx);
      return germanBuild(type, build, args, ctx, src);
    },
  });
}

module.exports = { germanKita, specOf, withGerman, germanQuotes };
