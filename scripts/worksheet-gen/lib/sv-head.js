/**
 * sv-head.js: the Swedish browser title and description of a worksheet page (2026-12-22, native review of the Swedish defect batch).
 * The shared composer glues parts together that are no Swedish sentence ("Gratis utskrivbart arbetsblad: X Lätt Arbetsblad för
 * Årskurs 1. …", "… lätt — Set 2", a theme called "Hem och Natur SV"). Here:
 *   title        X – Tema – Årskurs 1 – lätt nivå, set 2                                             (at most 70 characters)
 *   description  X, tema, lätt nivå, set 2. Gratis arbetsblad för årskurs 1 att skriva ut. <what it trains>.   (120 to 160)
 * Only new and rebuilt pages get it; every other language is composed as before.
 */
'use strict';
// a theme's name on the page: the internal marks of the picture folders (SV, S/V, S&V) are never shown
const NAMES = { thanksgivinng: 'Skördefest', dessert_bw: 'Efterrätter', home_and_nature_bw: 'Hem och natur', travel_and_holiday_bw: 'Resor och semester', objects_bw: 'Saker' };
// black-and-white folders whose colour twin has the same Swedish name: the two series must not carry the same title
const COLOUR_TWIN = new Set(['Djur', 'Kläder', 'Strand', 'Fåglar', 'Jul', 'Klassrum', 'Påsk', 'Bondgårdsdjur', 'Frukter', 'Möbler', 'Havsliv', 'Rymden', 'Verktyg', 'Leksaker', 'Grönsaker', 'Fordon', 'Djurparksdjur']);
function themeName(key, raw) {
  if (!key || !raw) return raw || null;
  if (NAMES[key]) return NAMES[key];
  if (!/_bw(_\d+)?$/.test(key)) return raw;
  const n = (/_bw_(\d+)$/.exec(key) || [])[1];
  const base = raw.replace(/\s*\(?S\s*[/&]?\s*V\)?/i, '').replace(/\s+\d+$/, '').trim();
  return base + (COLOUR_TWIN.has(base) ? ', svartvitt' : '') + (n ? ' ' + n : '');
}
const lc = (s) => s.charAt(0).toLocaleLowerCase('sv') + s.slice(1);
const len = (s) => [...s].length;
const dot = (s) => { const t = String(s || '').trim(); return !t || /[.!?…]$/.test(t) ? t : t + '.'; };
/** o: { title, theme (display name), mode (display name or null), grade, set (number or null), instruction, full, short, own } */
function svHead(o) {
  const level = !o.mode ? '' : /^(lätt|svår)$/i.test(o.mode) ? o.mode.toLocaleLowerCase('sv') + ' nivå' : lc(o.mode);
  const extra = [level, o.set ? 'set ' + o.set : ''].filter(Boolean).join(', ');
  const T = String(o.title).trim();
  const join = (p) => p.filter(Boolean).join(' – ');
  const shortExtra = extra.replace(' nivå', '');
  const title = [join([T, o.theme, o.grade, extra]), join([T, o.theme, o.grade, shortExtra]), join([T, o.theme, extra]), join([T, o.theme, shortExtra])].find((t) => len(t) <= 70) || join([T, o.theme, shortExtra]);
  const tail = [o.theme ? 'tema ' + lc(o.theme) : '', extra].filter(Boolean).join(', ');
  const lead = /[.!?…]$/.test(T) ? T + (tail ? ' ' + tail.charAt(0).toLocaleUpperCase('sv') + tail.slice(1) + '.' : '') : T + (tail ? ', ' + tail : '') + '.';
  const forWhom = o.grade === 'Förskola' ? 'förskolan' : lc(o.grade);   // the preschool is always spoken of in the definite form
  const base = lead + ' Gratis arbetsblad för ' + forWhom + ' att skriva ut.';
  const S = dot(o.short), F = dot(o.full), I = dot(o.instruction), I1 = I.split(/(?<=[.!?])\s+/)[0] || '';
  const cand = o.own ? [S + ' ' + F, S, F] : [S + ' ' + I, S + ' ' + I1, S, I, I1, F];
  const PDF = ' Ladda ner som pdf.', KEY = ' Ladda ner som pdf och skriv ut.';
  const fits = (d) => len(d) >= 120 && len(d) <= 160;
  const bases = [base, lead + ' Gratis arbetsblad för ' + forWhom + '.', lead + ' För ' + forWhom + '.'];
  let description = null;
  const pick = (list) => { for (const b of bases) for (const c of list) { const m = c.trim(); if (!m) continue; const d = [b + ' ' + m, b + ' ' + m + PDF, b + ' ' + m + KEY].find(fits); if (d) return d; } return null; };
  // a type with its own short sentence borrows the page's instruction only when its own sentences do not reach the length
  description = pick(cand) || (o.own ? pick([S + ' ' + I, S + ' ' + I1, I]) : null);
  if (!description) description = [base + PDF, base + KEY, lead + ' Gratis arbetsblad.' + PDF].sort((a, b) => Math.abs(140 - len(a)) - Math.abs(140 - len(b)))[0];
  return { title, description };
}
module.exports = { svHead, themeName };
