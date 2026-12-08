/**
 * su-de-1-german.js — Batch SU-1 (German Sachunterricht Klasse 1, Daily Teaching System, 2026-12-08): the German page of
 * an existing English-only type, made WITHOUT touching its factory.
 *
 *   module.exports = germanize(makeSkType({ … }));
 *
 * The German texts live in data/sach/su-de-1-german.js (git-ignored, like every bank). It is read ONLY by a German build,
 * so an English build never needs it: the published English pages cannot break if a release lacks it.
 *
 * The English build is called unchanged (the same rng, the same arguments), so every English page stays byte-identical.
 * For `locale: 'de'` the wrapper
 *   1. optionally narrows a bank for the duration of ONE build (`swap(bank)` returns the function that restores it; the
 *      restore runs in a finally, so an English build never sees the narrowed bank) — used where an English bank item is
 *      US-shaped (a yellow bus that says SCHOOL BUS);
 *   2. builds the English page;
 *   3. replaces EVERY visible text node and every aria-label / alt / title with its German text from `labels`, and
 *      REFUSES the page (throws) when a text has no German: an unmapped English word can never reach a German page.
 * Pictures, layout, the answer stamps (data-*) and the type's own verify stay as they are; `html(page)` may give a
 * drawing in code a German look (K-712: coat hooks for the American hallway lockers), again for the German build only.
 */
'use strict';
const path = require('path');
const WG = path.join(__dirname, '..', '..');

const norm = (s) => String(s).replace(/\s+/g, ' ').trim();
/** a text worth translating: it has a letter */
const wordy = (s) => /\p{L}/u.test(s);

function translateHtml(html, labels, id) {
  // cheerio is required here, not at load: an English build (and every type load on the server) never needs it
  const cheerio = require(require.resolve('cheerio', { paths: [WG] }));
  const $ = cheerio.load(html, null, false);
  const miss = new Set();
  const tr = (raw) => {
    const k = norm(raw);
    if (!k || !wordy(k)) return raw;
    if (!(k in labels)) { miss.add(k); return raw; }
    const lead = /^\s*/.exec(raw)[0], tail = /\s*$/.exec(raw)[0];
    return lead + labels[k] + tail;
  };
  $('*').contents().each((i, n) => {
    if (n.type !== 'text') return;
    if (n.parent && (n.parent.name === 'style' || n.parent.name === 'script')) return;
    n.data = tr(n.data);
  });
  $('[aria-label],[alt],[title]').each((i, e) => { for (const a of ['aria-label', 'alt', 'title']) { const v = $(e).attr(a); if (v != null && wordy(v)) $(e).attr(a, tr(v)); } });
  // a word to TRACE is drawn as strokes (no text node): its source text sits in data-lcs-text. It is drawn again from the
  // German text with the same lane (width, height, glyph size, reps, stack, modelless; padLeft 14 as both dk writeRows)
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
  $('[data-dk]').first().attr('data-su-german', '1');
  if (miss.size) throw new Error(`${id}: no German for ${[...miss].map((x) => '«' + x + '»').join(', ')} (refuse)`);
  return $.html();
}

/**
 * The spec (data/sach/su-de-1-german.js, by type id): { labels: { english text: German text }, swap?: () => restoreFn }
 */
// bank: the file under data/sach/ that holds the German texts (SU-2, 2026-12-08: an optional second argument, so a later
// batch keeps its own bank; every SU-1 type passes none and reads su-de-1-german.js as before)
const specOf = (id, bank = 'su-de-1-german.js') => { const s = require(path.join(WG, 'data', 'sach', bank)).GERMAN[id]; if (!s) throw new Error(id + ': no German texts'); return s; };
function germanize(type, bank = 'su-de-1-german.js') {
  const build = type.build, verify = type.verify;
  return Object.assign(type, {
    suGerman: true,
    /** the type's own verify; on a German page the checks that read an ENGLISH sentence (spec.textChecks: the message
     *  they print) are replaced by the same check on the German sentence */
    async verify(page) {
      const f = await verify.call(this, page);
      if (!(await page.evaluate(() => !!document.querySelector('[data-su-german]')))) return f;
      const checks = specOf(type.id, bank).textChecks || [];
      const out = f.filter((m) => !checks.some((c) => c.drop.test(String(m))));
      for (const c of checks) {
        const got = await page.evaluate((sel) => { const e = document.querySelector(sel); return e ? e.textContent.replace(/\s+/g, ' ').trim() : null; }, c.selector);
        if (got !== c.de) out.push(`the German line ${c.selector} is not «${c.de}» (got «${got}»)`);
      }
      return out;
    },
    build(args, ctx) {
      if (String((args && args.locale) || 'en').slice(0, 2) !== 'de') return build.call(this, args, ctx);
      const spec = specOf(type.id, bank);
      const restore = spec.swap ? spec.swap() : null;
      let out;
      try { out = build.call(this, { ...args, locale: 'en' }, ctx); } finally { if (restore) restore(); }
      // spec.html: a German look for a drawing in code (K-712: a Garderobe for the American lockers), German build only
      const look = spec.html || ((h) => h);
      const de = { ...out, bodyHtml: look(translateHtml(out.bodyHtml, spec.labels, type.id)) };
      if (out.extraPages) de.extraPages = out.extraPages.map((p) => ({ ...p, bodyHtml: look(translateHtml(p.bodyHtml, spec.labels, type.id)), ...(p.title ? { title: spec.labels[norm(p.title)] || p.title } : {}) }));
      return de;
    },
  });
}

module.exports = { germanize, translateHtml };
