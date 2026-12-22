'use strict';
/**
 * No form of a check uses the numbers of a worked example (French, native review of 2026-12-22, REVIEW-3): a calculation the
 * lesson works out with the class (its title, its routine, its notes) or that the sheet prints in its example frame is answered
 * from memory, and form A then measures something else than form B, whose numbers are new.
 *   workedOf(lesson, sheetRules) → the facts a lesson works out       (sheetRules: lists/examples.<loc>.json, type → lines)
 *   clashOf(facts, box) → the fact a box repeats, or null             (box: what it prints, then its answers)
 * (A pair of amounts counts in a story only: a purse of 5 € and 2 € is no worked example.)
 * A fact is a calculation (its numbers and its result), a number of three digits or more that is not round, or two amounts of one
 * unit in one sentence (6 € and a billet of 10 €). Reminders (1 kg = 1 000 g, 60 minutes) are no example.
 */
const WORDS = { zéro: 0, un: 1, une: 1, deux: 2, trois: 3, quatre: 4, cinq: 5, six: 6, sept: 7, huit: 8, neuf: 9, dix: 10, onze: 11, douze: 12, treize: 13, quatorze: 14, quinze: 15, seize: 16, vingt: 20, vingts: 20, trente: 30, quarante: 40, cinquante: 50, soixante: 60 };
/** deux-mille-vingt-cinq → 2025 (hyphens everywhere), null for any other word */
function wordNumber(w) {
  const p = w.toLowerCase().split('-').filter((x) => x !== 'et'); if (p.length < 2 && !/^(cent|mille)$/.test(p[0])) return null;
  let total = 0, part = 0;
  for (const x of p) {
    if (x === 'mille') { total += (part || 1) * 1000; part = 0; } else if (x === 'cent' || x === 'cents') part = (part || 1) * 100;
    else if (WORDS[x] == null) return null;
    else if (WORDS[x] === 20 && part % 100 === 4) part += 76; else part += WORDS[x];
  }
  return total + part;
}
const clean = (s) => String(s || '').replace(/\*\*/g, '').replace(/[\u00a0\u202f]/g, ' ').replace(/(\d) (?=\d{3}(?!\d))/g, '$1').replace(/\p{L}+(?:-\p{L}+)+/gu, (w) => { const n = wordNumber(w); return n == null ? w : String(n); });
const numbersOf = (s) => (clean(s).match(/\d+(?:,\d+)?/g) || []);
const CALC = /(\d+(?:,\d+)?)(?:\/(\d+))? ?([+−×÷]) ?(\d+(?:,\d+)?)(?:\/(\d+))?/g;
const num = (x) => Number(String(x).replace(',', '.'));
const show = (v) => String(Math.round(v * 100) / 100).replace('.', ',');
const REMINDER = new Set(['1', '10', '60', '100', '1000', '10000', '24', '1545']);
const UNIT = '(€|km|cm|mm|dm|m|kg|g|t|dL|cL|L|min)(?![\\p{L}])';
function factsIn(text) {
  const t = clean(text), out = [];
  for (let i = 0; i < t.length; i++) { CALC.lastIndex = i; const m = CALC.exec(t); if (!m) break; i = m.index + m[1].length - 1 + (m[2] ? m[2].length + 1 : 0);
    const [, a, b, op, c, d] = m;
    if (b || d) { out.push({ kind: 'calc', op, nums: [a, b, c, d].filter(Boolean), say: m[0] }); continue; }
    const r = op === '+' ? num(a) + num(c) : op === '−' ? num(a) - num(c) : op === '×' ? num(a) * num(c) : num(a) / num(c);
    out.push({ kind: 'calc', op, nums: [a, c, show(r)], say: m[0] }); }
  for (const n of numbersOf(t)) if (/^\d{3,}$/.test(n) && Number(n) % (n.length > 3 ? 100 : 50) && !REMINDER.has(n)) out.push({ kind: 'number', nums: [n], say: n });
  for (const s of t.split(/(?<=[.!?…]) /)) { const by = {}; for (const m of s.matchAll(new RegExp('(\\d+(?:,\\d+)?) ?' + UNIT, 'gu'))) (by[m[2]] ??= new Set()).add(m[1]);
    for (const u in by) { const l = [...by[u]]; for (let i = 0; i < l.length; i++) for (let j = i + 1; j < l.length; j++) if (!(REMINDER.has(l[i]) && REMINDER.has(l[j]))) out.push({ kind: 'pair', unit: u, nums: [l[i], l[j]], say: l[i] + ' ' + u + ', ' + l[j] + ' ' + u }); } }
  return out;
}
const workedOf = (lesson, sheetRules) => { const n = lesson.note || {}; const seen = new Set();
  return [lesson.title, lesson.routine, n.mistake, n.words, n.watch, ...(sheetRules || [])].flatMap(factsIn).filter((f) => { const k = f.kind + f.nums.join('|') + (f.op || f.unit || ''); return !seen.has(k) && seen.add(k); }); };
/** does the list `l` hold every number of `f`, each as often as the fact does? */
const holds = (l, f) => { const rest = l.slice(); return f.every((x) => { const i = rest.indexOf(x); if (i < 0) return false; rest.splice(i, 1); return true; }); };
const INVERSE = { '+': '+−', '−': '−+', '×': '×÷', '÷': '÷×' };
function clashOf(facts, box) {
  let t = clean(box);
  if (/\d \d.*[+−×].*\d \d/.test(t)) t = t.replace(/(?<!\d)\d(?: \d(?!\d))+/g, (m) => m.replace(/ /g, ''));   // (a posed calculation prints its digits one by one)
  const l = numbersOf(t), ops = new Set(t.match(/[+−×÷]/g) || []);
  for (const f of facts) {
    if (f.kind === 'calc') { if (holds(l, f.nums) && (!ops.size || [...INVERSE[f.op]].some((o) => ops.has(o)))) return f; } else if (f.kind === 'number') { if (l.includes(f.nums[0])) return f; } else if ((t.split('|')[0].match(/\p{L}{2,}/gu) || []).length > 5 && holds(numbersOf(t.split('|')[0]), f.nums) && new RegExp(f.nums[1] + ' ?' + f.unit).test(t)) return f;
  }
  return null;
}
module.exports = { workedOf, clashOf, wordNumber };
