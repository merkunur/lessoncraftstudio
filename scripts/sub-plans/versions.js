/**
 * The versions of an English sub day (Daily Teaching System, Part 5, PLAN.md §13 "half days and single-subject
 * lessons", 2026-12-14): the same day page prints as the full day or as a part of it. A version is never a page of its
 * own (500 near-identical pages would be thin content); it is a list of the day's own blocks, in the order of the day,
 * with nothing picked anew, so the full day does not change.
 *
 *   half-day-morning, half-day-afternoon   the day cut at the block boundary nearest to half of its minutes; the
 *                                           morning half keeps the morning greeting, the afternoon half gets its own
 *   math-lesson                             the blocks of math (math, number work, word problems)
 *   reading-writing-lesson                  reading, word work and writing
 *   science-lesson                          only on a day with a science block: that block
 *   A lesson also takes, in the order of the day, the morning work, puzzle and end-of-the-day blocks whose teaching
 *   point is of its subject, as long as the lesson stays within LESSON_MAX minutes with them (a lesson is about an
 *   hour at most; its own blocks always stay in it).
 *
 * A single lesson adds an opening (gather, say what the lesson is, a warm-up) and a closing (share, collect) of
 * LESSON_OPEN and LESSON_CLOSE minutes, so it stands as a lesson of its own. A version under MIN_MINUTES minutes or
 * without a page is not offered.
 *
 * Read by scripts/sub-plans/assemble.js (writes `versions` into packs.<loc>.json), build-pack.js (one guest teacher
 * file per version) and, through the packs file, the day page.
 */
'use strict';
const LESSON_OPEN = 5, LESSON_CLOSE = 5, MIN_MINUTES = 30, LESSON_MAX = 60;
/** the languages whose days come in versions (the strings exist in English only so far) */
const VERSION_LOCALES = ['en'];
const LESSONS = [
  { id: 'math-lesson', keys: ['math', 'numbers', 'problems'], subject: 'math' },
  { id: 'reading-writing-lesson', keys: ['reading', 'phonics', 'writing'], subject: 'literacy' },
  { id: 'science-lesson', keys: ['science'], subject: 'science', needs: 'science' },
];
// blocks that are not of one subject by their kind: they join the lesson of their teaching point's subject
const FLEX = ['morning', 'logic', 'closing'];
const ORDER = ['half-day-morning', 'half-day-afternoon', 'math-lesson', 'reading-writing-lesson', 'science-lesson'];

/**
 * The versions a day offers. `blocks` are the pack's blocks (key, minutes, point, core); `subjectOf(point)` the
 * subject of a teaching point. Returns [{ id, blocks: [index…], minutes, open?, close? }] in ORDER.
 */
function versionsOf(blocks, subjectOf) {
  const out = [];
  const sum = (ix) => ix.reduce((n, i) => n + blocks[i].minutes, 0);
  const total = sum(blocks.map((_, i) => i));
  // the half days: the boundary nearest to half the day (the earlier one on a tie)
  let cut = 1, best = Infinity, run = 0;
  for (let i = 0; i < blocks.length - 1; i++) { run += blocks[i].minutes; const d = Math.abs(run - total / 2); if (d < best) { best = d; cut = i + 1; } }
  const am = blocks.map((_, i) => i).filter((i) => i < cut), pm = blocks.map((_, i) => i).filter((i) => i >= cut);
  for (const [id, ix] of [['half-day-morning', am], ['half-day-afternoon', pm]]) if (sum(ix) >= MIN_MINUTES && ix.some((i) => blocks[i].core)) out.push({ id, blocks: ix, minutes: sum(ix) });
  for (const L of LESSONS) {
    if (L.needs && !blocks.some((b) => b.key === L.needs)) continue;
    const ix = blocks.map((b, i) => (L.keys.includes(b.key) ? i : -1)).filter((i) => i >= 0);
    if (!ix.length) continue;
    let minutes = LESSON_OPEN + sum(ix) + LESSON_CLOSE;
    blocks.forEach((b, i) => { if (FLEX.includes(b.key) && subjectOf(b.point) === L.subject && minutes + b.minutes <= LESSON_MAX) { ix.push(i); minutes += b.minutes; } });
    ix.sort((a, b) => a - b);
    if (ix.length && ix.some((i) => blocks[i].core) && minutes >= MIN_MINUTES) out.push({ id: L.id, blocks: ix, minutes, open: LESSON_OPEN, close: LESSON_CLOSE });
  }
  return out.sort((a, b) => ORDER.indexOf(a.id) - ORDER.indexOf(b.id));
}
/** what a version is: 'half' (a part of the day, from its start or to its end) or 'lesson' (one subject) */
const versionKind = (id) => (id.startsWith('half-day-') ? 'half' : 'lesson');

module.exports = { versionsOf, versionKind, VERSION_LOCALES, LESSON_OPEN, LESSON_CLOSE, LESSON_MAX, MIN_MINUTES, ORDER };
