/**
 * page-fonts.js: a worksheet prints in the fonts of the site, never in the browser's own (2026-12-23).
 *
 * What happened: three language kits (_nl-world-3, _fr-world-2, _fr-world-3) ran their typography over the whole body, the
 * <style> block included, so font-family:'Nunito' became font-family:’Nunito’. The browser drops such a name without a word and
 * prints Arial: 5,055 live pages, and no check saw it. Two guards:
 *   styleFaults(html)   the text of the page: a typographic quote or a no-break space inside a <style> block or a style attribute's
 *                       font-family, a <style> that names a font the page does not bring along
 *   fontFaults(page)    the rendered page: every element with text of its own names a font that is really loaded
 * render-instance.js runs both (pageFonts) on the page, the screen page and the key: a page with a fault gets no ZIP.
 *
 *   node scripts/worksheet-gen/qa/page-fonts.js --poison                          plants the faults and expects them to be found
 *   node scripts/worksheet-gen/qa/page-fonts.js --types [--loc=nl,fr] [--part=0/4]    builds one copy per type, language and level (no browser)
 */
'use strict';
const fs = require('fs'), path = require('path');
const FONTS_CSS = path.join(__dirname, '..', 'assets', 'fonts', 'fonts.css');
/** the families the page shell brings along, and the generic names */
const families = () => new Set([...fs.readFileSync(FONTS_CSS, 'utf8').matchAll(/font-family:\s*'([^']+)'/g)].map((m) => m[1]));
const GENERIC = new Set(['sans-serif', 'serif', 'cursive', 'monospace', 'system-ui', 'inherit', 'initial', 'unset']);
/** a DRAWING may letter itself in a font of the computer (the display of a digital clock, the word on a carton): only as the font-family
 *  attribute of its own <text>, and only a plain name; the text of the page never does */
const DRAWN = ['Arial', 'Helvetica', 'Courier New', 'Verdana', 'Georgia', 'Times New Roman'];
const ODD = /[‘’‚“”„«»\u00a0\u202f\u2060]/;
const strip = (css) => css.replace(/\/\*[\s\S]*?\*\//g, '');
const first = (v) => v.split(',')[0].trim().replace(/^(['"]|&quot;|&#39;)|(['"]|&quot;|&#39;)$/g, '').trim();

/** what is wrong with the fonts and the style text of a page: [] when nothing */
function styleFaults(html, own = families()) {
  const out = new Set(), blocks = [...String(html).matchAll(/<style\b[^>]*>([\s\S]*?)<\/style>/gi)].map((m) => strip(m[1]));
  const brought = new Set(own); for (const b of blocks) for (const m of b.matchAll(/@font-face\s*{[^}]*font-family:\s*['"]?([^'";}]+)/g)) brought.add(m[1].trim());
  for (const b of blocks) {
    const rules = b.replace(/content:\s*(?:"[^"\n]*"|'[^'\n]*')/g, 'content:""');   // a drawn sign may be any sign
    const m = ODD.exec(rules); if (m) out.add('a <style> block holds typography, the browser drops the rule: ' + JSON.stringify(rules.slice(Math.max(0, m.index - 24), m.index + 24)));
  }
  const names = [...blocks.map((b) => b.replace(/@font-face\s*{[^}]*}/g, '')), ...[...String(html).matchAll(/\sstyle="([^"]*)"/g)].map((m) => m[1])];
  const no = (f) => out.add('a font the page does not bring along: ' + JSON.stringify(f)), known = (f) => !f || GENERIC.has(f) || /^var\(/.test(f) || brought.has(f);
  for (const t of names) for (const m of t.matchAll(/font-family:\s*((?:&quot;|&#39;|[^;}])+)/g)) { const f = first(m[1]); if (!known(f)) no(f); }
  for (const m of String(html).matchAll(/\sfont-family="([^"]*)"/g)) { const f = first(m[1]); if (!known(f) && !DRAWN.includes(f)) no(f); }
  return [...out];
}

/** runs in the page: the elements with text of their own whose font is not loaded */
function fontFaults(page) {
  return page.evaluate((DRAWN) => {
    const have = new Set([...document.fonts].filter((f) => f.status === 'loaded').map((f) => f.family.replace(/["']/g, ''))), bad = new Map();
    for (const el of document.querySelectorAll('[data-lcs-page] *')) {
      if (/^(style|script|title|desc)$/i.test(el.tagName) || ![...el.childNodes].some((n) => n.nodeType === 3 && /[\p{L}\d]/u.test(n.textContent))) continue;
      const cs = getComputedStyle(el); if (cs.display === 'none' || cs.visibility === 'hidden') continue;
      const own = el.closest('svg') && (el.closest('[font-family]') || el).getAttribute('font-family'); if (own && DRAWN.includes(own.split(',')[0].trim().replace(/["']/g, ''))) continue;
      const f = cs.fontFamily.split(',')[0].trim().replace(/["']/g, ''); if (!have.has(f) && !bad.has(f)) bad.set(f, el.textContent.trim().slice(0, 30));
    }
    return [...bad].map(([f, t]) => `text prints in a font that is not loaded (${f}): "${t}"`);
  }, DRAWN);
}

/** both guards on a page that is open in the browser */
async function pageFonts(page) {
  const css = await page.evaluate(() => [...document.querySelectorAll('style')].map((s) => s.textContent));
  return styleFaults(css.map((c) => '<style>' + c + '</style>').join('')).concat(await fontFaults(page));
}

function poison() {
  const own = families(), ok = "<style>.a{font-family:'Nunito',sans-serif}.a::before{content:'’'}</style><p style=\"font-family:'Baloo 2'\">c’est</p>";
  const T = [['clean', ok, 0], ['curly quotes', ok.replace("'Nunito'", '’Nunito’'), 2], ['a no-break space in a rule', ok.replace('sans-serif}', 'sans-serif;margin:0\u00a02px}'), 1], ['a font nobody brings', ok.replace("'Baloo 2'", "'Comic Sans MS'"), 1], ['a drawing lettered in Arial', ok + '<svg><text font-family="Arial, sans-serif">MILK</text></svg>', 0], ['a drawing with a broken name', ok + '<svg><text font-family="’Nunito’">MILK</text></svg>', 1], ['no quotes', ok.replace("'Nunito'", 'Arial'), 1]];
  let bad = 0; for (const [n, h, k] of T) { const f = styleFaults(h, own); const good = k ? f.length >= 1 : f.length === 0; if (!good) bad++; console.log((good ? 'ok    ' : 'FAIL  ') + n + ': ' + (f.join(' | ') || 'nothing')); }
  return bad;
}

async function types(arg) {
  const { loadType, TYPE_DIRS } = require('../lib/load-types.js'), { resolveStrings, withLevelInstruction } = require('../i18n/strings.js'), { makeRng, instanceSeed } = require('../lib/rng.js'), { frTypoHtml } = require('../page/shell.js');
  const { eligibleThemes } = require('../enumerate.js'), THEMES = ['animals', 'fruits', 'vehicles', 'toys', 'food', 'clothing', 'animals bw', 'fruits bw'].filter((t) => { try { require('../image-cache/resolve.js').labelSafeNouns(t); return true; } catch (e) { return false; } });
  const LOCS = arg('loc', 'en,de,sv,fr,no,nl,fi,da,it,es,pt').split(','), [pi, pn] = arg('part', '0/1').split('/').map(Number), own = families(), skip = new Set(String(process.env.WSG_SKIP_TYPES || '').split(','));
  const ids = TYPE_DIRS.flatMap((d) => fs.readdirSync(path.join(__dirname, '..', 'types', d))).map((f) => (/^((?:K|G[123])-\d+)/.exec(f) || [])[1]).filter((x) => x && !skip.has(x)), only = arg('ids', ''); let n = 0, no = 0; const found = new Map();
  for (const [i, id] of [...new Set(ids)].entries()) {
    if (i % pn !== pi || (only && !only.split(',').includes(id))) continue;
    let spec; try { spec = loadType(id); } catch (e) { console.log('LOAD ' + id + ' ' + String(e.message).slice(0, 120)); continue; }
    for (const locale of LOCS) for (const difficulty of [1, 2, 3]) {
      let built;
      try {
        withLevelInstruction(resolveStrings(id, locale, spec), id, difficulty, locale);
        const th = spec.themeAxis && spec.themeAxis.applicable ? (eligibleThemes(spec, THEMES) || [])[0] || null : null, unit = spec.unitAxis && typeof spec.unitAxis.exemplar === 'function' ? spec.unitAxis.exemplar(locale, spec) : null;
        built = await spec.build({ theme: th, difficulty, locale, unit }, { rng: makeRng(instanceSeed({ typeId: id, theme: th, difficulty, seedEpoch: 1, variant: 1, unit })), variant: 1 });
      } catch (e) { no++; if (process.env.WHY) console.log('no page ' + id + ' ' + locale + difficulty + ' ' + String(e.message).slice(0, 100)); continue; }
      n++;
      const h = [built.bodyHtml, ...(built.extraPages || []).map((x) => x.bodyHtml)].join('\n');   // one document: a teacher page uses the faces of its page
      for (const f of styleFaults(locale === 'fr' ? frTypoHtml(h) : h, own)) { const k = f.replace(/"(.{0,50}).*$/s, '$1'); (found.get(k) || found.set(k, new Set()).get(k)).add(id + ' ' + locale); }
    }
  }
  for (const [k, s] of [...found].sort((a, b) => b[1].size - a[1].size)) console.log('FAIL  ' + s.size + ' × ' + k + '\n      ' + [...s].slice(0, 400).join(', '));
  console.log(`${n} pages built, ${no} without a page in that language, ${found.size} kinds of fault`); return found.size;
}
module.exports = { styleFaults, fontFaults, pageFonts, families };
if (require.main === module) {
  const a = process.argv.slice(2), arg = (k, d) => (a.find((x) => x.startsWith('--' + k + '=')) || '').slice(k.length + 3) || d;
  if (a.includes('--poison')) process.exit(poison() ? 1 : 0); else types(arg).then((x) => process.exit(x ? 1 : 0));
}
