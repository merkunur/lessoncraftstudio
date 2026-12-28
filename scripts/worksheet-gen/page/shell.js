/**
 * Page shell — wraps a worksheet body in the shared chrome (title bar,
 * instruction line, name/date, attribution footer) and emits a fully
 * self-contained HTML document (file:// fonts, inlined CSS, no network).
 */
'use strict';
const path = require('path');
const platform = require('../lib/platform/index.js');
const { esc } = require('../primitives/_svg.js');

const FONTS_DIR = path.join(__dirname, '..', 'assets', 'fonts');
// Read on first use (the makers' browser bundle preloads these before the first page is built). Node output is
// byte-identical to the old module-load read: the font URL is the same file:/// form.
let _css = null;
function css() {
  if (_css) return _css;
  const page = platform.readText(path.join(__dirname, 'page.css'));
  const fonts = platform.readText(path.join(FONTS_DIR, 'fonts.css'))
    // rewrite relative font urls to absolute ones so the page resolves them (file:// in Node, the CDN in a browser)
    .replace(/url\('([^']+\.woff2)'\)/g, (m, f) => "url('" + (platform.kind === 'node'
      ? 'file:///' + path.join(FONTS_DIR, f).replace(/\\/g, '/').replace(/^\//, '')
      : platform.fileHref(path.join(FONTS_DIR, f))) + "')");
  _css = { page, fonts };
  return _css;
}

// Page-size geometry: content box 186×250mm centered on each paper size.
const PAGE_SIZES = {
  a4:     { w: '210mm', h: '297mm', mx: '12mm', my: '23.5mm' },
  letter: { w: '215.9mm', h: '279.4mm', mx: '14.95mm', my: '14.7mm' },
};

// chrome strings per locale (the only non-type text on a page)
const CHROME = {
  en: { name: 'Name', date: 'Date' },
  de: { name: 'Name', date: 'Datum' },
  fr: { name: 'Prénom', date: 'Date' },
  es: { name: 'Nombre', date: 'Fecha' },
  pt: { name: 'Nome', date: 'Data' },
  it: { name: 'Nome', date: 'Data' },
  nl: { name: 'Naam', date: 'Datum' },
  sv: { name: 'Namn', date: 'Datum' },
  da: { name: 'Navn', date: 'Dato' },
  no: { name: 'Navn', date: 'Dato' },
  fi: { name: 'Nimi', date: 'Päivämäärä' },
};

const ATTRIBUTION = 'Made with LessonCraftStudio.com';
// (2026-12-22) the footer speaks the language of the page: it was the only English line of a page
const ATTRIBUTION_BY_LOC = { fr: 'Créé avec LessonCraftStudio.com', sv: 'Skapat med LessonCraftStudio.com', no: 'Laget med LessonCraftStudio.com', nl: 'Gemaakt met LessonCraftStudio.com', de: 'Erstellt mit LessonCraftStudio.com', fi: 'Tehty palvelussa LessonCraftStudio.com', da: 'Lavet med LessonCraftStudio.com', it: 'Creato con LessonCraftStudio.com', es: 'Hecho con LessonCraftStudio.com', pt: 'Feito com LessonCraftStudio.com' };
const attribution = (locale) => ATTRIBUTION_BY_LOC[String(locale || '').slice(0, 2)] || ATTRIBUTION;

// Small white star inside the coral instruction badge (a friendly "look here").
const INSTRUCTION_BADGE_SVG =
  '<svg width="20" height="20" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
  '<path d="M10 1.5l2.47 5.01 5.53.8-4 3.9.94 5.5L10 14.11l-4.94 2.6.94-5.5-4-3.9 5.53-.8z" fill="#FFFFFF"/></svg>';

/**
 * French typography AT RENDER TIME (nt10-E landing round 1, 2026-09-23, the fr panel: 7 titles wrapped so a line
 * STARTED with the colon, and "a-t-" / "elle" broke at the hyphen). The strings keep plain spaces (they also feed
 * the SEO titles); only the printed title / instruction change, and only in fr: a NO-BREAK space (U+00A0, inside
 * the fonts' latin range) before : ; ? ! and inside « », and the "-t-il / -t-elle / -t-on" inversions held
 * together by a WORD JOINER (U+2060, zero-width, default-ignorable) after each hyphen — no new element (qa/lints.js
 * reads an inline span as overflowing) and no glyph outside the font subset. Input is ALREADY escaped (esc()).
 */
function frTypo(html) {
  return html
    .replace(/[ \u202F]+([:;?!»])/g, '\u00A0$1')
    .replace(/«[ \u202F]+/g, '«\u00A0')
    // (the typographic apostrophe and the hyphen of «arrête-toi», «colorie-les»: lib/fr-print.js, in the PDF and the pictures only)
    .replace(/(^|[^\p{L}])(\p{L}+)-t-(il|elle|on|ils|elles)(?![\p{L}-])/gu, '$1$2-\u2060t-\u2060$3');
}
/** The same rules over a BODY's text nodes only (never inside a tag, a <style> or a <script>): the fr landing
 *  revision found riddles, sentences and field headers inside the cards still breaking before "?" / ":" and «aller»
 *  printed without its inner spaces. Also closes a « … » pair whose inner spaces were never typed. */
function frTypoHtml(html) {
  let inRaw = false;
  return String(html).split(/(<[^>]*>)/).map((seg) => {
    if (seg.startsWith('<')) {
      if (/^<(style|script)\b/i.test(seg)) inRaw = true;
      else if (/^<\/(style|script)/i.test(seg)) inRaw = false;
      return seg;
    }
    // "Qui suis-je ?" broke as "suis- / je ?": a WORD JOINER after the hyphen of every inverted pronoun
    // (fr-units-1, 2026-12-22) a card cut from a page comes back with its no-break space written &nbsp;: it is there already, never a second one
    return inRaw ? seg : frTypo(seg).replace(/(\p{L})-(je|tu|il|elle|on|nous|vous|ils|elles|moi|toi)(?![\p{L}⁠-])/gu, '$1-⁠$2').replace(/«(?!&nbsp;)(?=[^\s ])/g, '« ').replace(/([^\s ])(?<!&nbsp;)(?=»)/g, '$1 ');
  }).join('');
}
const isFr = (locale) => String(locale || '').slice(0, 2) === 'fr';
/** The companion page of a little book, "Geita vil ikke hjem: Les og snakk" (native review, 2026-12-21): balanced lines
 *  broke inside the book's title. When the heading needs two lines and the title fits on one, it breaks between them. */
const COMPANION = /^(.{1,26}?[:?!…]) (Läs och prata|Lees en praat|Les og snakk|Læs og snak|Leggi e parla|Lee y platica|Ler e conversar|Lue ja juttele)$/u;
const companionBreak = (html) => { const m = [...html].length > 28 && COMPANION.exec(html); return m ? m[1].replace(/ /g, '\u00A0') + ' ' + m[2].replace(/ /g, '\u00A0') : html; };
/** Finnish (review 2026-12-25): a book name of 26 signs with its mark is a few pixels wider than the heading, and the mark fell to
 *  the next line («Kuka antoi järvelle nimen / ? Lue ja juttele»). Such a heading prints a little smaller; every other page as before. */
const companionSize = (title, locale) => { const m = String(locale || '').slice(0, 2) === 'fi' && COMPANION.exec(esc(title)); return m && m[2] === 'Lue ja juttele' && [...m[1]].length >= 26 ? ' style="font-size:27px"' : ''; };
/** French names the task first, "Lire et en parler : Le loup dort": the lines broke after the article (review, 2026-12-22). */
const COMPANION_FR = /^(Lire et en parler\s*:) (.{1,26})$/u;
const companionFr = (html) => { const m = [...html].length > 28 && COMPANION_FR.exec(html); return m ? m[1].replace(/ /g, '\u00A0') + ' ' + m[2].replace(/ /g, '\u00A0') : html; };
const chromeText = (s, locale) => (isFr(locale) ? companionFr(frTypo(esc(s))) : companionBreak(esc(s)));

/**
 * buildPage({ title, instruction, bodyHtml, locale, pageSize }) → html string
 */
function buildPage({ title, instruction, bodyHtml, locale, pageSize, pageHeight, keyLabel, extraPages }) {
  const size = PAGE_SIZES[pageSize || 'a4'];
  const chrome = CHROME[locale] || CHROME.en;
  // an answer key (keyLabel: "Answer Key", "Lösungen" …) keeps the page's own title and says it is the key where the page
  // has its name and date lines — those stay in place, unseen, so the key lays out exactly like its page (2026-11-05,
  // the live gate: "Title — Answer Key" took one more title line on 52 pages and pushed the key past the footer)
  const hid = keyLabel ? ' style="visibility:hidden" aria-hidden="true"' : '';
  // extra pages (a teacher page, a picture strip to show): each a page of its own after the child's page, with its own
  // heading and footer; none for every type that does not ask (the page stays byte-identical)
  const extra = (extraPages || []).map((x) => `
<div class="ws-page" data-lcs-page data-lcs-extra-page style="break-before:page">
  <header class="ws-head">
    <h1 class="ws-title" data-lcs-title>${chromeText(x.title, locale)}</h1>
  </header>
  <main class="ws-body" data-lcs-body>
${isFr(locale) ? frTypoHtml(x.bodyHtml) : x.bodyHtml}
  </main>
  <footer class="ws-foot">
    <span class="ws-foot-rule"></span>
    <span>${esc(attribution(locale))}</span>
    <span class="ws-foot-rule"></span>
  </footer>
</div>`).join('');
  const label = keyLabel ? `
      <span data-lcs-key-label style="position:absolute;right:0;bottom:4px;font-size:15px;font-weight:800;color:#F2784B;letter-spacing:0.3px">${esc(keyLabel)}</span>` : '';
  return `<!DOCTYPE html>
<html lang="${esc(locale || 'en')}">
<head>
<meta charset="utf-8">
<style>
${css().fonts}
${css().page}
@page { size: ${size.w} ${size.h}; margin: ${size.my} ${size.mx}; }${pageHeight ? `\n.ws-page { height: ${pageHeight}px; }` : ''}
</style>
</head>
<body>
<div class="ws-page" data-lcs-page>
  <header class="ws-head">
    <h1 class="ws-title" data-lcs-title${companionSize(title, locale)}>${chromeText(title, locale)}</h1>
    <div class="ws-namedate"${keyLabel ? ' style="position:relative"' : ''}>
      <span${hid}>${esc(chrome.name)}${isFr(locale) ? ' ' : ''}: <span class="ws-blank"></span></span>
      <span${hid}>${esc(chrome.date)}${isFr(locale) ? ' ' : ''}: <span class="ws-blank ws-blank--short"></span></span>${label}
    </div>
  </header>
  <div class="ws-instruction">
    <span class="ws-instruction-badge">${INSTRUCTION_BADGE_SVG}</span>
    <p data-lcs-instruction>${chromeText(instruction, locale)}</p>
  </div>
  <main class="ws-body" data-lcs-body>
${isFr(locale) ? frTypoHtml(bodyHtml) : bodyHtml}
  </main>
  <footer class="ws-foot">
    <span class="ws-foot-rule"></span>
    <span>${esc(attribution(locale))}</span>
    <span class="ws-foot-rule"></span>
  </footer>
</div>${extra}
</body>
</html>`;
}

module.exports = { frTypo, frTypoHtml, buildPage, PAGE_SIZES, CHROME, ATTRIBUTION };
