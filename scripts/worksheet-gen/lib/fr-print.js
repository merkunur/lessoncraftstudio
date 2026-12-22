'use strict';
/**
 * fr-print.js — the typographic apostrophe and the held hyphen of a pronoun on every PRINTED French page (native review of the
 * French pages, 2026-12-22): «l'école» prints «l’école», and «arrête-toi», «colorie-les» never break at their hyphen.
 *
 * WHEN: at the moment of the picture only — around page.pdf(), a screenshot and the page lints. Before and after it the document keeps
 * the characters of the source, so nothing that compares printed text with a stamp, a bank or an answer (the types' verify(), the
 * gates in qa/, the labels and answers render-instance reads out of the page for the deck) sees another text than before. Only
 * TEXT NODES change: never an attribute, an address, a style or a script. Every other language: the page itself, untouched.
 *
 *   const page = frPrint(o.page, locale);              // render/render-instance.js, tools/level-set/teacher-sheet.js
 *   await asPrinted(page, locale, () => runLints(page))
 * Gate: qa/verify-fr-typography.js.
 */
const isFr = (locale) => String(locale || '').slice(0, 2) === 'fr';

/** the two rules on a plain string (a text node's text; no entities) */
function curl(s) {
  return String(s)
    .replace(/(\p{L})'/gu, '$1\u2019')
    .replace(/(\p{L})-(je|tu|il|elle|on|nous|vous|ils|elles|moi|toi|le|la|les|lui|leur|en|y|ce)(?![\p{L}\u2060-])/gu, '$1-\u2060$2')
    .replace(/(\p{L} \d+) ([×x]) (?=\d)/gu, '$1\u00A0$2\u00A0');   // « Logigrammes 4 × 4 » in a heading stays together
}

// in the page: change the text nodes and remember each one's own text on the window; put it back
const ON = (src) => {
  const curlText = eval('(' + src + ')');   // eslint-disable-line no-eval
  const kept = [];
  const walk = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  for (let n = walk.nextNode(); n; n = walk.nextNode()) {
    if (n.parentElement && /^(style|script)$/i.test(n.parentElement.tagName)) continue;
    const t = n.nodeValue, c = t === "'" ? '\u2019' : curlText(t);   // (a tile that holds the apostrophe alone)
    if (c !== t) { kept.push([n, t]); n.nodeValue = c; }
  }
  window.__lcsFrKept = kept;
  return kept.length;
};
const OFF = () => { for (const [n, t] of window.__lcsFrKept || []) n.nodeValue = t; window.__lcsFrKept = null; };

/** runs fn while the page shows its printed text */
async function asPrinted(page, locale, fn) {
  if (!isFr(locale) || page.__lcsFrOn) return fn();
  const raw = page.__lcsRaw || page;
  await raw.evaluate(ON, curl.toString());
  try { return await fn(); } finally { await raw.evaluate(OFF); }
}

/** the same Puppeteer page, whose pdf() and screenshots show the printed text */
function frPrint(page, locale) {
  if (!isFr(locale) || page.__lcsRaw) return page;
  const own = {
    __lcsRaw: page,
    pdf: (...a) => asPrinted(page, locale, () => page.pdf(...a)),
    screenshot: (...a) => asPrinted(page, locale, () => page.screenshot(...a)),
    $: async (...a) => {
      const el = await page.$(...a);
      if (el) { const shot = el.screenshot.bind(el); el.screenshot = (...b) => asPrinted(page, locale, () => shot(...b)); }
      return el;
    },
  };
  return new Proxy(page, { get(t, k) { if (k in own) return own[k]; const v = t[k]; return typeof v === 'function' ? v.bind(t) : v; } });
}

module.exports = { curl, asPrinted, frPrint };
