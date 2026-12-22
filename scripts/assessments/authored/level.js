'use strict';
/**
 * How hard an authored card is, so that forms A and B are equal card by card (fr-math-checks, 2026-12-22). The kind of an
 * authored card is: every calculation it asks (sign, digits of both numbers, how many carries) and how many answers it takes.
 * build-checks.js writes it as the card's kind, puts the cards of form B in the order of form A's kinds, and gates.js (T9, T11,
 * T16) then compares the two forms box by box, as it does for the cards of the worksheets.
 *
 *   levelOf(text, answer)   'own − 2/1 r1 · 1'
 *   inOrder(a, b)           b in the order that faces each card of a with one of its kind, or null
 */
const norm = (t) => String(t || '').replace(/\u2060/g, '').replace(/[\u00a0\u202f]/g, ' ').replace(/(?<!\d)(\d(?: \d)+)(?!\d)/g, (m) => m.replace(/ /g, '')).replace(/(\d) (\d{3})(?!\d)/g, '$1$2');
function carries(a, op, b) {
  const A = String(a).split('').reverse().map(Number), B = String(b).split('').reverse().map(Number);
  let c = 0, n = 0;
  for (let i = 0; i < Math.max(A.length, B.length); i++) { const v = op === '+' ? (A[i] || 0) + (B[i] || 0) + c : (A[i] || 0) - (B[i] || 0) - c; c = op === '+' ? (v > 9 ? 1 : 0) : (v < 0 ? 1 : 0); if (c) n++; }
  return n;
}
// (a sum of three equal numbers or more, 4 + 4 + 4, is one calculation of so many terms)
const opsOf = (text) => { const t = norm(text), rows = []; const rest = t.replace(/(?:\d+ ?)?(?:\+ ?\d+ ?){2,}/g, () => { rows.push('+ + +'); return ' '; });
  return rows.concat([...rest.matchAll(/(\d+) ?([+−×]) ?(\d+)/g)].map((m) => m[2] + ' ' + (m[2] === '×' ? [m[1].length, m[3].length].sort().reverse().join('/') : m[1].length + '/' + m[3].length) + (m[2] === '×' ? '' : ' r' + carries(m[1], m[2], m[3])))).sort(); };
// (sv-units-k: "4:pic|pic|pic|pic" is one answer, a number of pictures to colour; how many is the number of the task, not another kind)
const levelOf = (text, answer) => ['own', ...opsOf(text), '· ' + ((n) => (n > 4 ? 'many' : n))(/^(?:[2-9]|\d\d):/.test(String(answer)) ? 1 : String(answer == null ? '' : answer).split('|').length)].join(' ');
function inOrder(a, b) {
  const left = b.slice(), out = [];
  for (const x of a) { const i = left.findIndex((y) => y.kind === x.kind); if (i < 0) return null; out.push(left.splice(i, 1)[0]); }
  return out;
}
module.exports = { levelOf, inOrder, opsOf };
