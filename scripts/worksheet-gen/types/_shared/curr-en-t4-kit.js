/**
 * curr-en-t4-kit.js — the page kit of the English C3 batch T4 (Daily Teaching System, 2026-12-15; preschool Head Start
 * ELOF lines and the national K-3 leftovers). Built by import on the T3 kit (curr-en-t3-kit.js, itself on the T2, DE-3c
 * and SU-1 kits); none of those files is edited. Adds what a preschool page needs (a fold line, an empty picture slot, a
 * drawn child as a picture option, big crayon-sized spaces) and the in-page check t4VerifyInPage. Every page here also
 * runs dk-kinder's and DE-3c's in-page checks (the root is data-dk="c3-t4-<mode>", data-t4-grade = p | k | g1 | g2 | g3).
 *
 * Marks (never printed): as in the T2/T3 kits — data-c3-item + data-c3-key on every closed item, data-c3-opt +
 * data-c3-right on its options, data-c3-multi where several options are right (the key is the 1/0 string), data-t2-record
 * on a part that has no right or wrong answer.
 */
'use strict';
const X = require('./curr-en-t3-kit.js');
const ART = require('./curr-en-t4-art.js');
const { K, T, W, IW, esc } = X;

const CSS = X.CSS + `
.t4-fold{box-sizing:border-box;display:flex;align-items:center;gap:10px}
.t4-foldline{flex:1 1 auto;border-top:3px dashed ${T.inkSoft};height:0}
.t4-foldlab{font-family:'Baloo 2',cursive;font-weight:700;font-size:16px;line-height:20px;color:${T.inkSoft};white-space:nowrap}
.t4-slot{box-sizing:border-box;display:inline-flex;align-items:center;justify-content:center;border:3px dashed ${T.inkSoft};border-radius:14px;background:#FFFFFF;flex-shrink:0;font-family:'Baloo 2',cursive;font-weight:800;color:${T.inkSoft}}
.t4-cap{font-family:'Nunito',sans-serif;font-weight:800;color:${T.ink};white-space:nowrap;text-align:center}
.t4-letter{box-sizing:border-box;display:inline-flex;align-items:center;justify-content:center;width:30px;height:30px;border-radius:50%;background:${T.teal};color:#FFFFFF;font-family:'Baloo 2',cursive;font-weight:800;font-size:18px;flex-shrink:0}
.t4-cell{box-sizing:border-box;border:1.5px solid ${T.grid};padding:4px 6px;font-family:'Nunito',sans-serif;font-weight:700;color:${T.ink};vertical-align:middle}
.t4-table{border-collapse:collapse}
`;

/** the fold line of a "remember, then fold" page (the part above it is folded under before the child answers) */
const foldLine = (w = W, lab = 'Fold here. Fold the top part under.') => `<div class="t4-fold" data-dk-box data-t4-fold="1" style="width:${w}px">${K.art(X.A.scissors())}<span class="t4-foldline"></span><span class="t4-foldlab" data-dk-box>${esc(lab)}</span><span class="t4-foldline"></span></div>`;
/** an empty dashed box where a picture was */
const slot = (size, mark = '?') => `<span class="t4-slot" data-dk-box data-t4-slot="1" style="width:${size + 12}px;height:${size + 12}px;font-size:${Math.round(size * 0.45)}px">${esc(mark)}</span>`;
/** a caption under a picture (the teacher reads it) */
const cap = (s, size = 15, w = null) => `<span class="t4-cap" data-dk-box style="font-size:${size}px;line-height:${size + 4}px${w ? `;width:${w}px;white-space:normal` : ''}">${esc(s)}</span>`;
/** a picture with its caption under it */
const picCap = (p, size, s, fs = 15) => `<div style="display:flex;flex-direction:column;align-items:center;gap:3px">${X.picture(p, size)}${cap(s, fs)}</div>`;
/** a drawn child as an option of a closed item (several right: the key is the 1/0 string) */
const kidOpt = (id, pose, look, right, w) => `<span class="t2-pick" data-dk-box data-c3-opt="${esc(id)}" data-c3-right="${right ? 1 : 0}" style="padding:3px">${K.art(ART.circleKid(pose, look, w))}</span>`;
/** a record space (no key) the class fills in during a routine: a drawing box that takes the free height */
const recDraw = (h, lab = '', w = IW, extra = '') => K.drawBox(w, h, lab, 'data-t2-record="1"', `flex:1 1 auto;${extra}`);
/** a letter in a circle (a place on a map, a photo) */
const letterDot = (l) => `<span class="t4-letter" data-dk-box>${esc(l)}</span>`;
/** a box the child writes a letter or a number in (key = the answer) */
const ansBox = (id, key, size = 40) => `<div data-c3-item="${esc(id)}" data-c3-key="${esc(key)}" style="line-height:0;flex-shrink:0">${K.box(size, size)}</div>`;

/* ================================================================ the in-page check */
function t4VerifyInPage() {
  const f = [];
  const R = document.querySelector('[data-dk^="c3-t4-"]');
  if (!R) return ['no curr-en-t4 root'];
  const g = R.dataset.t4Grade;
  const rect = (e) => e.getBoundingClientRect();
  // pictures: preschool 64 px or more (the pictures carry every option), Kindergarten 46, grades 1-3 44
  const minPic = g === 'p' ? 64 : g === 'k' ? 46 : 44;
  R.querySelectorAll('img').forEach((im) => { const w = rect(im).width; if (w < minPic) f.push(`a picture ${Math.round(w)} px wide (${g}: ${minPic} or more)`); });
  // a picture option a preschooler circles: 80 px or more; a drawn child 80 px or more
  if (g === 'p') R.querySelectorAll('.t2-pick').forEach((s) => { if (rect(s).width < 80 || rect(s).height < 80) f.push(`a picture option ${Math.round(rect(s).width)} px (preschool: 80 or more)`); });
  R.querySelectorAll('svg[data-t4-pose]').forEach((s) => { if (rect(s).width < 80) f.push(`a drawn child ${Math.round(rect(s).width)} px wide (80 or more)`); });
  // words: 14 px or more; a text the child reads (grades 1-3) 16 px or more, a text the teacher reads 15 px or more
  R.querySelectorAll('.t2-word, .c3-optw, .c3-chip, .t2-ask, .t4-cap, .c3-wrap').forEach((e) => { if (parseFloat(getComputedStyle(e).fontSize) < 14) f.push(`a word below 14 px: "${e.textContent.slice(0, 30)}"`); });
  const minRead = g === 'p' || g === 'k' ? 15 : 16;
  R.querySelectorAll('.t2-read').forEach((e) => { if (parseFloat(getComputedStyle(e).fontSize) < minRead) f.push(`a reading line below ${minRead} px: "${e.textContent.slice(0, 30)}"`); });
  // spaces: a drawing box 90 px tall or more (preschool and K: a crayon), a writing row 40 px (grades 1-2) / 36 px (grade 3),
  // a box for a number or a letter 34 px or more
  R.querySelectorAll('[data-c3-draw]').forEach((d) => { if ((g === 'p' || g === 'k') && rect(d).height < 90) f.push(`a drawing box ${Math.round(rect(d).height)} px tall (90 or more)`); });
  const minRow = g === 'g3' ? 36 : 40;
  R.querySelectorAll('[data-dk-writerow]').forEach((s) => { if (rect(s).height < minRow - 0.5) f.push(`a writing row ${Math.round(rect(s).height)} px tall (${minRow} or more)`); });
  R.querySelectorAll('.c3-box').forEach((s) => { if (rect(s).height < 34 || rect(s).width < 34) f.push(`a number box ${Math.round(rect(s).width)} px (34 or more)`); });
  R.querySelectorAll('.c3-opt svg').forEach((s) => { if (rect(s).width < 22) f.push('a check box below 22 px'); });
  // a closed item has at least two options and no option twice; a record part carries no key
  R.querySelectorAll('[data-c3-item]').forEach((it) => { const o = [...it.querySelectorAll('[data-c3-opt]')].map((x) => x.dataset.c3Opt); if (o.length && o.length < 2) f.push(`${it.dataset.c3Item}: one option only`); if (new Set(o).size !== o.length) f.push(`${it.dataset.c3Item}: an option twice`); });
  R.querySelectorAll('[data-t2-record] [data-c3-right], [data-t2-record][data-c3-right]').forEach(() => f.push('a record part carries a right answer'));
  // the fold: every item sits below the fold line (the part above is folded under before the child answers)
  const fold = R.querySelector('[data-t4-fold]');
  if (fold) { const y = rect(fold).bottom; R.querySelectorAll('[data-c3-item]').forEach((it) => { if (rect(it).top < y) f.push(`${it.dataset.c3Item}: above the fold`); }); R.querySelectorAll('[data-t4-remember] img').forEach((im) => { if (rect(im).bottom > rect(fold).top) f.push('a picture to remember below the fold'); }); }
  // counting: every picture of a group has its own box right under it (one number for each)
  R.querySelectorAll('[data-t4-group]').forEach((gp) => {
    const things = [...gp.querySelectorAll('[data-t4-thing]')], tags = [...gp.querySelectorAll('[data-t4-tag]')];
    if (things.length !== tags.length) f.push(`group ${gp.dataset.t4Group}: ${things.length} pictures, ${tags.length} boxes`);
    things.forEach((t, i) => { const a = rect(t), b = tags[i] && rect(tags[i]); if (b && (b.top < a.bottom - 2 || b.top - a.bottom > 14 || Math.abs((b.left + b.right) / 2 - (a.left + a.right) / 2) > 6)) f.push(`group ${gp.dataset.t4Group}: a box is not right under its picture`); });
    for (let i = 0; i < things.length; i++) for (let j = i + 1; j < things.length; j++) { const a = rect(things[i]), b = rect(things[j]); if (Math.min(a.right, b.right) - Math.max(a.left, b.left) > 1 && Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top) > 1) f.push(`group ${gp.dataset.t4Group}: two pictures overlap`); }
  });
  return f;
}

module.exports = Object.assign({}, X, { ART, CSS, foldLine, slot, cap, picCap, kidOpt, recDraw, letterDot, ansBox, t4VerifyInPage });
