/**
 * de-head.js: the German browser title and description of a worksheet page (2026-12-23, after two native reviews: "Kostenloses
 * druckbares X Leicht Arbeitsblatt für 3. Klasse." is no German sentence; "Set 3", "Satz 3" and "Blatt 3" were three words for one thing).
 *   title        X — Tiere in Schwarz-Weiß — 1. Klasse — leicht, Blatt 4                                 (at most 70 where it can be)
 *   description  X (Tiere in Schwarz-Weiß, leicht, Blatt 4). Arbeitsblatt zum Ausdrucken für die 1. Klasse. <what it trains>.
 *                PDF herunterladen und ausdrucken.                                                       (120 to 158)
 * Nothing says "kostenlos" (a download needs an account and its number is limited: as in lib/locale-head.js).
 * What it trains: a family's general sentence stands only on the types it is true for (lib/de-skills.json "allow"); every other
 * type has its own sentence there ("own") or shows its printed instruction. The live pages got the same words with fix-deck-heads.js.
 */
'use strict';
const SK = require('./de-skills.json');
const { only } = require('./locale-head.js');
const len = (s) => [...s].length;
const stems = (s) => new Set((String(s).toLowerCase().match(/\p{L}{4,}/gu) || []).map((w) => w.slice(0, 5)));
const who = (g) => ({ Kindergarten: 'den Kindergarten', Vorschule: 'die Vorschule' }[g] || 'die ' + g);
const BW = /\s*(?:\(S\/W\)|S\/W|SW|s\/w)(?: (\d+))?$/;
const themeName = (t) => String(t || '').replace(BW, (m, n) => ' in Schwarz-Weiß' + (n ? ' ' + n : ''));
const dots = (t) => String(t || '').replace(/\s*\.\.\.$/, ' …').trim();
const extra = (o) => [o.mode ? o.mode.toLowerCase() : '', o.set ? 'Blatt ' + o.set : ''].filter(Boolean).join(', ');
const ENDS = ['PDF herunterladen und ausdrucken. Für Schule und Zuhause.', 'PDF herunterladen und ausdrucken.', 'PDF herunterladen.', 'PDF zum Herunterladen und Ausdrucken, fertig für den Unterricht und für das Üben zu Hause.'];

/** the name of a page: a book whose own name ends with ! or ? stands in quotation marks before the kind of book */
const pageName = (t) => dots(t).replace(/^(.+[!?]):? ((?:Bilder)?[Ll]eseheft.*|Lesen und darüber sprechen.*)$/, '„$1“ – $2');
/** the printed instruction as a description: its first sentences, as many as fit; '' when there is none short enough */
function fromInstruction(s) {
  if (!s || /[{}<>]/.test(s)) return '';
  let out = '';
  for (const p of String(s).trim().split(/(?<=[.!?])\s+/)) { const n = (out ? out + ' ' : '') + p; if (len(n) > 90) break; out = n; }
  return len(out) >= (out === String(s).trim() ? 20 : 35) && /[.!?]$/.test(out) ? out : '';   // a short first step alone (« Lies die Hinweise. ») says nothing
}
/** o: { type, title, skill (the family's or the type's sentence), own (it is the type's), instruction } */
function skillFor(o) {
  const g = String(o.skill || '').trim().replace(/([^.!?…])$/, '$1.'), A = SK.allow[g];
  let s = o.own ? g : A && A.includes(o.type) ? g : SK.own[o.type] || (g && !A && !SK.families.includes(g) ? g : '') || fromInstruction(o.instruction);
  const t = stems(o.title), w = [...stems(s)];
  if ((w.length && w.length <= 4 && w.every((x) => t.has(x))) || s.startsWith(o.title)) s = '';   // it says no more than the title
  return s;
}
/** o: { type, title, theme, mode (Leicht / Schwer or null), grade, set (number or null), skill, own, instruction, book } */
function deDescription(o) {
  const T = pageName(o.title), inside = [themeName(o.theme), extra(o)].filter(Boolean).join(', ');
  const name = T + (inside ? ' (' + inside + ')' : '');
  const lead = o.book ? [name + ' für ' + who(o.grade) + '.']
    : ['Arbeitsblatt zum Ausdrucken für ', 'Arbeitsblatt für '].map((w) => name + (inside || !/[?!.…]$/.test(T) ? '. ' : ' ') + w + who(o.grade) + '.');
  const skill = skillFor({ ...o, title: T });
  const all = [];
  for (const s of skill ? [skill, ''] : ['']) for (const l of lead) for (const e of s ? [...ENDS.slice(0, 3), ''] : ENDS) all.push([l, s, e].filter(Boolean).join(' '));
  const near = (a) => a.slice().sort((x, y) => Math.abs(140 - len(x)) - Math.abs(140 - len(y)))[0];
  return all.find((d) => len(d) >= 120 && len(d) <= 158) || near(skill ? all.filter((d) => d.includes(skill) && len(d) <= 165) : all) || near(all);
}
/** same o; the class falls out last: first the folder mark is said short, then the part of the name behind its colon goes (only when what is left names one page) */
function deTitle(o) {
  const T = pageName(o.title), th = themeName(o.theme), sh = String(o.theme || ''), g = /\d\. Klasse|Klasse \d|Kindergarten|Kita\b|Vorschule/.test(T) ? '' : o.grade, x = extra(o);
  const join = (...p) => p.filter(Boolean).join(' — ');
  const cuts = []; for (let i = T.length - 1; i > 12; i--) if (/[:?!(–]/.test(T[i])) { const c = (/[?!]/.test(T[i]) ? T.slice(0, i + 1) : T.slice(0, i)).trim(); if (c !== T && !/-$/.test(c) && only('de', c)) cuts.push(c); }
  const tries = [join(T, th, g, x), join(T, sh, g, x), ...cuts.map((c) => join(c, sh, g, x)), join(T, sh, x), ...cuts.map((c) => join(c, sh, x))];
  return tries.find((t) => len(t) <= 70) || tries[2 + cuts.length];
}
module.exports = { deDescription, deTitle, skillFor, themeName, pageName };
