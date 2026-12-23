'use strict';
/**
 * (Stage F, track T3, 2026-12-13) THE CHECK ON SCREEN: what build-checks.js --screen writes for each published form, so a
 * child can take it on a tablet through a class link (Part 9) and the teacher sees per child and per part what was right.
 *
 * A form on screen is the SAME cards as the paper form, cut by the same build and proved the same: the fingerprint of
 * every card must equal the committed one (checks/year/placement.<loc>.json → forms.<A|B>.cards), or no screen form is
 * written. Read on the child's page of the form (never the key), in the browser, by SCREEN_READ below:
 *
 *   a WRITE box   an element that carries its answer (data-lcs-answer, not empty, not printed filled): the child taps it
 *                 and types (the same rule as the worksheet screens' type-number / type-word). In a drawing (the circle
 *                 of a number bond) too; a graph the child COLOURS cell by cell is not a box (on paper).
 *   a CHOICE      the options of a card one of which (or several) carries data-lcs-correct: the child taps to mark
 *                 an option, taps again to take the mark away. Right = exactly the right options marked (the paper
 *                 rule: "give the point only when all the right shapes and no others are circled").
 *   ON PAPER      a card whose answer only its KEY shows (a ring drawn by the key, a colouring sample, a drawn line), a
 *                 part read aloud by the teacher (data-lcs-teacher-reads), the writing part: a part with one such card
 *                 is on paper as a whole, and the teacher sees it as "on paper".
 *                 A DRAWING the child makes (DRAWN: the hands of a clock, a graph to colour, a grid to colour, letters
 *                 and numbers to trace) is on paper too: its answer box lies over the drawing, and typing there what
 *                 is printed beside it is another task (the Norwegian check review, 2026-12-22).
 *   EITHER ORDER  the two factors of an area (EITHER_ORDER): 6 · 8 = 48 and 8 · 6 = 48 are both right; the first two
 *                 boxes carry `swap`, the number of the box each may change places with (store.ts gradeCard).
 *
 * The answers leave the child's markup here (data-lcs-answer emptied, data-lcs-correct and the key marks removed) and are
 * written beside it: the server grades (frontend/lib/class-results/store.ts gradeCheck); the child's page never holds them.
 */

/** in the page (Puppeteer): every part's cards, read and stripped; returns { css, sections } */
const SCREEN_READ = `window.__scRead = function (paperParts, keys) {
  // a type that marks its answer boxes only in its key mode (the literacy pages: a box gets data-lcs-answer when the
  // page is built as a key or a screen) — the key card's boxes are found at the same place in the page card
  const pathOf = (root, e) => { const p = []; while (e && e !== root) { p.unshift([...e.parentNode.children].indexOf(e)); e = e.parentNode; } return e === root ? p : null; };
  const at = (root, p) => { let e = root; for (const i of p) { e = e && e.children[i]; } return e || null; };
  const transplant = (unit, keyHtml) => {
    if (!keyHtml) return;
    const t = document.createElement('template'); t.innerHTML = keyHtml;
    const ku = t.content.querySelector('[data-tc-unit]');
    if (!ku) return;
    for (const ke of [ku, ...ku.querySelectorAll('[data-lcs-answer]')]) {
      if (!ke.hasAttribute('data-lcs-answer') || ke.getAttribute('data-lcs-answer') === '') continue;
      const p = pathOf(ku, ke), e = p && at(unit, p);
      if (!e || e.tagName !== ke.tagName || (e.getAttribute('class') || '') !== (ke.getAttribute('class') || '')) continue;
      if (e.getAttribute('data-lcs-answer')) continue;
      e.setAttribute('data-lcs-answer', ke.getAttribute('data-lcs-answer'));
      if (ke.hasAttribute('data-lcs-given')) e.setAttribute('data-lcs-given', ke.getAttribute('data-lcs-given'));
    }
  };
  const SVGNS = 'http://www.w3.org/2000/svg';
  const truthy = (e) => !/^(0|false)$/.test(e.getAttribute('data-lcs-correct') || '');
  const big = (e) => { const b = e.getBoundingClientRect(); return b.width >= 12 && b.height >= 12; };
  const LEAK = /^data-(lcs-(key|teacher|canonical|person|word|chunks|target|nth|solution|sol|answer-|says|label-answer)|lit-(answer|item|word))/;
  const out = [];
  document.querySelectorAll('.tc-section').forEach((sec, si) => {
    const writing = sec.hasAttribute('data-tc-writing');
    const reads = !!sec.querySelector('[data-lcs-teacher-reads]');
    const cards = [];
    let paper = writing ? 'writing' : reads ? 'read aloud' : (paperParts || []).includes(si) ? 'changed since print' : null;
    const grid = sec.querySelector('.tc-cards');
    if (!writing && grid) [...grid.children].forEach((top, ci) => {
      const unit = top.matches('[data-tc-unit]') ? top : top.querySelector('[data-tc-unit]');
      if (!unit) { paper = paper || 'no card'; return; }
      transplant(unit, ((keys || [])[si] || [])[ci]);
      const boxes = [];
      let why = null;
      const before = unit.getBoundingClientRect();
      // ---- write boxes ----
      const all = (unit.matches('[data-lcs-answer]') ? [unit] : []).concat([...unit.querySelectorAll('[data-lcs-answer]')]);
      if (all.some((e) => e.getAttribute('data-lcs-answer') === '' && e.getAttribute('data-lcs-given') === null)) why = 'a box only the key fills';
      for (const e of all) {
        const a = e.getAttribute('data-lcs-answer');
        if (a === '' || e.getAttribute('data-lcs-given') !== null) continue;
        let target = e;
        if (e.namespaceURI === SVGNS) {
          if (e.hasAttribute('data-lcs-emptycell')) { why = why || 'a graph to colour'; continue; }
          const bb = e.getBBox ? e.getBBox() : null;
          if (!bb || bb.width < 8 || bb.height < 8) { why = why || 'a drawn box without room'; continue; }
        } else {
          const gap = e.querySelector('[data-lcs-gapbox]');
          if (gap && !(gap.textContent || '').trim()) target = gap;
          else if ((e.textContent || '').trim()) { why = why || 'the box prints text'; continue; }
          if (!big(target)) { why = why || 'a box without room'; continue; }
        }
        target.setAttribute('data-sc-w', String(boxes.length));
        boxes.push({ k: 'w', a: String(a), svg: e.namespaceURI === SVGNS });
        e.setAttribute('data-lcs-answer', '');
      }
      // ---- choices: the options of each group that holds a right one ----
      const legacy = [...unit.querySelectorAll('[data-lcs-correct]')].some((e) => !truthy(e));
      const marks = [...unit.querySelectorAll('[data-lcs-correct]')].filter(truthy);
      const groups = [];
      for (const m of marks) {
        const p = m.parentElement;
        if (!p || p === unit.parentElement) { why = why || 'an option without its group'; continue; }
        let g = groups.find((x) => x.p === p);
        if (!g) {
          const like = (x) => x.tagName === m.tagName && (legacy ? x.hasAttribute('data-lcs-correct') : (x.getAttribute('class') || '').split(' ')[0] === (m.getAttribute('class') || '').split(' ')[0]);
          g = { p, opts: [...p.children].filter(like) };
          groups.push(g);
        }
      }
      for (const g of groups) {
        if (g.opts.length < 2) { why = why || 'a group of one option'; continue; }
        if (g.opts.some((o) => !big(o))) { why = why || 'an option without room'; continue; }
        const gi = boxes.length;
        g.opts.forEach((o, oi) => o.setAttribute('data-sc-o', gi + ':' + oi));
        boxes.push({ k: 'c', n: g.opts.length, right: g.opts.map((o, oi) => (o.hasAttribute('data-lcs-correct') && truthy(o) ? oi : -1)).filter((x) => x >= 0) });
      }
      // a right mark outside every group read above (a marked part of a drawing): on paper
      if (marks.some((m) => !m.hasAttribute('data-sc-o'))) why = why || 'a mark that is not an option';
      if (!boxes.length) why = why || 'its answer is only on the key';
      // ---- what must not travel to the child: the marks and every attribute that names an answer ----
      for (const e of [unit, ...unit.querySelectorAll('*')]) {
        e.removeAttribute('data-lcs-correct');
        for (const at of [...e.attributes]) if (LEAK.test(at.name)) e.removeAttribute(at.name);
      }
      const after = unit.getBoundingClientRect();
      if (Math.abs(after.width - before.width) > 1 || Math.abs(after.height - before.height) > 1) why = why || 'the card changes its size without its marks';
      // a word answer that still stands in an attribute of the card (not a picture's file or a style)
      const words = boxes.filter((b) => b.k === 'w').map((b) => b.a.trim().toLowerCase());
      const said = words.filter((w) => /\\p{L}{2}/u.test(w)).concat(words.length > 1 && /\\p{L}{2}/u.test(words.join('')) ? [words.join('')] : []);
      for (const w of said) for (const e of [unit, ...unit.querySelectorAll('*')]) for (const at of [...e.attributes]) {
        if (/^(src|href|xlink:href|style|class|d|points|transform|viewBox|id)$/.test(at.name)) continue;
        if (at.value.trim().toLowerCase() === w) why = why || 'its answer stands in the markup (' + at.name + ')';
      }
      if (why) paper = paper || why;
      cards.push({ html: top.outerHTML, boxes, why, w: Math.round(before.width), h: Math.round(before.height) });
    });
    out.push({ paper, cards, styles: [...sec.querySelectorAll(':scope > style')].map((s) => s.outerHTML) });
  });
  const css = [...document.querySelectorAll('head style')].map((s) => s.textContent);
  return { css, sections: out };
};`;

/**
 * (2026-12-23) a redrawn or new drawing (the overlay) has its own address, makers-assets/overlay-512/<sha1 of the 512 render, 12>/<theme>/<file>
 * (the address the makers use, image-cache/resolve.js overlayPath): under the library's address the site has the OLD drawing or none
 * (22 pictures were missing in the French and Norwegian screen forms). screen-pictures.js sends the files.
 */
function overlayUrl(rest) {
  const f = require('path').join(__dirname, '..', '..', 'worksheet-gen', 'cache', 'overlay', 'themes-512', decodeURIComponent(rest.split('#')[0]));   // (a mark after # is no part of the file's name)
  const fs = require('fs');
  if (!fs.existsSync(f)) throw new Error('screen form: no 512 render of the drawing ' + decodeURIComponent(rest));
  return '/makers-assets/overlay-512/' + require('crypto').createHash('sha1').update(fs.readFileSync(f)).digest('hex').slice(0, 12) + '/' + rest;
}

/** the PC's picture and font files → the addresses the site serves them at (the makers' assets; lib/platform/browser.js) */
function webUrls(s) {
  return String(s)
    .replace(/file:\/\/\/[^"')\s]*?\/scripts\/worksheet-gen\/cache\/overlay\/(?:themes-512|themes)\/([^"')\s]+)/g, (m, rest) => overlayUrl(rest))
    .replace(/file:\/\/\/[^"')\s]*?\/scripts\/worksheet-gen\/cache\/(?:themes-512|themes)\/([^"')\s]+)/g, (m, rest) => '/makers-assets/themes-512/' + rest)
    .replace(/file:\/\/\/[^"')\s]*?\/scripts\/worksheet-gen\/assets\/fonts\/([^"')\s]+)/g, (m, f) => '/makers-assets/fonts/' + f);
}

/** the types whose answer is a drawing under an answer box: type → why the part is on paper */
const DRAWN = {};
for (const t of ['G1-212', 'G1-233', 'G1-234', 'G1-235', 'G1-236', 'G1-237', 'G1-478']) DRAWN[t] = 'the hands of a clock to draw';
for (const t of ['G2-239', 'G3-334']) DRAWN[t] = 'a graph to colour';
for (const t of ['G2-279', 'G2-302', 'G2-303']) DRAWN[t] = 'a grid to colour';
for (const t of ['K-237', 'K-238', 'K-249', 'K-250', 'K-251', 'K-252', 'K-253', 'K-254', 'K-255', 'K-256', 'K-257', 'K-258', 'K-278', 'K-279', 'K-280', 'K-281', 'K-282', 'K-283']) DRAWN[t] = 'letters or numbers to trace';
/** why a part of these types is on paper although its cards carry answer boxes (the boxes lie in the drawing), or null */
const drawnWhy = (types, cards) => { const t = (types || []).find((x) => DRAWN[x]); return t && (cards || []).some((c) => c.boxes.some((b) => b.k === 'w' && b.svg)) ? DRAWN[t] : null; };
/** the types whose first two write boxes are the two factors of one product */
const EITHER_ORDER = new Set(['G3-488']);
const eitherOrder = (type, cards) => { if (EITHER_ORDER.has(type)) for (const c of cards || []) { const [a, b] = c.boxes; if (a && b && a.k === 'w' && b.k === 'w' && a.a !== b.a) { a.swap = 1; b.swap = 0; } } };

module.exports = { SCREEN_READ, webUrls, DRAWN, drawnWhy, EITHER_ORDER, eitherOrder };
