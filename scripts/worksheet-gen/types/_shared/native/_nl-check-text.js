/**
 * _nl-check-text.js — how a Dutch check card says what its worksheet type prints (native review, 2026-12-22).
 *
 * The cards of a check are cut from the pages of the worksheet types; the picture, the boxes and the answer stay, the words
 * become what a Dutch teacher says to a child:
 *   zin(text)        a story: "Fenna … Fenna … Fenna" → "Fenna … ze … ze"; clementines → mandarijnen; fruit is picked, not found;
 *                    rows are laid ("legt 15 kiwi's in rijen van 3"), a lorry delivers, a market has its oranges for sale
 *   uren(html)       a time on the hour or the half hour in words: 1:00 → 1 uur, 2:30 → half 3 (groep 3 learns the words first)
 *   sleutel(html)    the key shows a question mark in the strip where the child puts one (the outcome stands in the sum)
 *   tekst(fn)        the chain entry of a type: its own check page (or its page) with fn(html, ctx) over it, Dutch only
 *   node _nl-check-text.js --test
 */
'use strict';
const MEISJES = 'Emma Sophie Fenna Julia Lotte Tess Mila Saar Noor Yara Zeynep Evi Sara Anna Roos Aya Nora Esra Samira Hanna Isa'.split(' ');
const JONGENS = 'Noah Sem Levi Finn Luuk Daan Bram Mees Milan Bilal Tijn Jip Amir Kofi Joris Lars Omar Lucas Thijs Adam'.split(' ');
const NAMEN = new RegExp('(?<![\\p{L}])(' + MEISJES.concat(JONGENS).join('|') + ')(?![\\p{L}])(?!\\u2019s|\'s)', 'gu');
/** one child in the story: named once, then ze or hij. Two children: both keep their names */
function naamwoord(t) {
  const found = [...t.matchAll(NAMEN)]; const names = new Set(found.map((m) => m[1]));
  if (names.size !== 1 || found.length < 2) return t;
  const w = MEISJES.includes(found[0][1]) ? 'ze' : 'hij'; let i = 0;
  return t.replace(NAMEN, (m, n, at) => (i++ === 0 ? m : /(^|[.?!]\s+)$/.test(t.slice(0, at)) ? w[0].toUpperCase() + w.slice(1) : w));
}
function zin(s) {
  let t = String(s);
  t = t.replace(/\bclementines\b/g, 'mandarijnen').replace(/\bclementine\b/g, 'mandarijn');
  // three times of the day for one basket: three days
  t = t.replace(/ vindt (?:'|’)s ochtends (\d+) (\S+), (?:'|’)s middags (\d+) en (?:'|’)s avonds (\d+)\. Hoeveel \2 vindt/, ' plukt op maandag $1 $2, op dinsdag $3 en op woensdag $4. Hoeveel $2 plukt');
  t = t.replace(/ vindt (?=(?:'|’)s ochtends)/, ' plukt ').replace(/(Hoeveel \S+) vindt /, (m, a) => (/ plukt /.test(t) ? a + ' plukt ' : m));
  // rows and groups: the thing is named once
  t = t.replace(/ zet (\d+) ([^\s.]+(?: [^\s.\d]+)?) in rijen van (\d+) \2\. Hoeveel rijen maakt/, ' legt $1 $2 in rijen van $3. Hoeveel rijen maakt');
  t = t.replace(/(\d+) ([^\s.]+)\. (\S+) maakt groepjes van (\d+) \2\./, '$1 $2. $3 maakt groepjes van $4.');
  // the lorry and the market
  t = t.replace(/De chauffeur laat er (\d+) achter bij de eerste winkel en (\d+) bij de tweede\./, 'De chauffeur levert er $1 af bij de eerste winkel en $2 bij de tweede.');
  t = t.replace(/^Op een markt zijn (\d+) (\S+)\. In de ochtend worden er (\d+) verkocht\. In de middag brengt een vrachtwagen er (\d+) bij\. Hoeveel \2 zijn er nu op de markt\?/, 'Op de markt liggen $1 $2. ’s Ochtends worden er $3 verkocht. ’s Middags brengt een vrachtwagen er $4 bij. Hoeveel $2 liggen er nu op de markt?');
  return naamwoord(t).replace(/(^|\s)'s (ochtends|middags|avonds)/g, '$1’s $2');
}
const inText = (html, fn) => html.replace(/>([^<>]*\p{L}{3}[^<>]*)</gu, (m, t) => '>' + fn(t) + '<');
const uur = (h, m) => (m === '00' ? h + ' uur' : 'half ' + (Number(h) % 12 + 1));
const uren = (html) => html.replace(/(>\s*|(?:data-lcs-(?:answer|choice|label|word)|aria-label)=")(\d{1,2}):(00|30)(?=\s*<|")/g, (m, a, h, mm) => a + uur(h, mm));
const sleutel = (html) => html.replace(/(data-lcs-(?:val|diff|whole|part)="\?"[^>]*>\s*<span[^>]*>)\s*\d+\s*(<\/span>)/g, '$1?$2');
const nl = (a) => String((a || {}).locale || 'en').slice(0, 2) === 'nl';
/** opts.plain: the page as the lesson prints it, also in a check (its cards of both kinds) */
const tekst = (fn, opts = {}) => ({ chain(spec) {
  const own = typeof spec.checkPage === 'function' ? spec.checkPage : null;
  return { checkPage(args, ctx) {
    const a = args || {}, x = ctx || {};
    const r = own && !(opts.plain && nl(a)) ? own.call(this, a, x) : this.build(a, x.answerKey || (opts.plain && nl(a)) ? Object.assign({}, x, { check: false }) : x);
    return nl(a) && r && r.bodyHtml ? Object.assign({}, r, { bodyHtml: fn(r.bodyHtml, x) }) : r;
  } };
} });
const verhaal = tekst((html, x) => { const h = inText(html, zin); return x.answerKey ? sleutel(h) : h; });
module.exports = { zin, uren, uur, sleutel, tekst, verhaal, inText, MEISJES, JONGENS };
if (require.main === module) {
  const assert = require('assert');
  assert.strictEqual(zin('Fenna heeft 5 clementines. Fenna krijgt er nog 3 bij. Hoeveel clementines heeft Fenna nu?'), 'Fenna heeft 5 mandarijnen. Ze krijgt er nog 3 bij. Hoeveel mandarijnen heeft ze nu?');
  assert.strictEqual(zin('Levi ziet 2 bramen. Dan ziet Levi nog 2 bramen. Hoeveel bramen ziet Levi in totaal?'), 'Levi ziet 2 bramen. Dan ziet hij nog 2 bramen. Hoeveel bramen ziet hij in totaal?');
  assert.strictEqual(zin('Emma heeft 13 citroenen. Lotte heeft 6 citroenen. Hoeveel citroenen heeft Emma meer dan Lotte?'), 'Emma heeft 13 citroenen. Lotte heeft 6 citroenen. Hoeveel citroenen heeft Emma meer dan Lotte?');
  assert.strictEqual(zin("Finn vindt 's ochtends 8 peren, 's middags 7 en 's avonds 2. Hoeveel peren vindt Finn in totaal?"), 'Finn plukt op maandag 8 peren, op dinsdag 7 en op woensdag 2. Hoeveel peren plukt hij in totaal?');
  assert.strictEqual(zin('Tess zet 15 nectarines in rijen van 3 nectarines. Hoeveel rijen maakt Tess?'), 'Tess legt 15 nectarines in rijen van 3. Hoeveel rijen maakt ze?');
  assert.strictEqual(zin('Er zijn 30 peren. Daan maakt groepjes van 6 peren. Hoeveel groepjes zijn dat?'), 'Er zijn 30 peren. Daan maakt groepjes van 6. Hoeveel groepjes zijn dat?');
  assert.ok(/levert er 147 af/.test(zin('Een vrachtwagen is geladen met 492 citroenen. De chauffeur laat er 147 achter bij de eerste winkel en 129 bij de tweede.')));
  assert.ok(/^Op de markt liggen 709 citroenen\. ’s Ochtends .* ’s Middags .* liggen er nu op de markt\?$/.test(zin('Op een markt zijn 709 citroenen. In de ochtend worden er 222 verkocht. In de middag brengt een vrachtwagen er 241 bij. Hoeveel citroenen zijn er nu op de markt?')));
  assert.strictEqual(uren('<b>1:00</b><i data-lcs-answer="12:30">12:30</i>'), '<b>1 uur</b><i data-lcs-answer="half 1">half 1</i>');
  assert.strictEqual(sleutel('<span data-lcs-diff="?"><span style="x">15</span></span>'), '<span data-lcs-diff="?"><span style="x">?</span></span>');
  console.log('_nl-check-text: ok');
}
