/**
 * Factory: LITERACY word-build — picture + the word shown as letter tiles with
 * ONE tile blanked (a dashed box); the child writes the missing letter.
 * Modes:
 *   'cvc-missing'    blank a chosen letter position (default: the medial vowel,
 *                    the classic CVC "c _ t"); the picture disambiguates the word.
 *   'build-the-word' picture + empty letter slots + a scrambled letter bank;
 *                    the child writes the word in order using the bank letters.
 *
 * NATIVE-PER-LANGUAGE: each locale's words come from its gated
 * approved-words-<locale>.json pool (short, decodable). en uses CVC; other
 * locales use their own short decodable words with whichever position the
 * native ensemble blanks. Words off the pool are forbidden.
 *
 * cfg: { id, slug, gradeBand, exerciseType, [mode], data, i18n, [difficulty] }
 *   data = { items: { en:[{theme,noun,word,blank}], … } }
 *     word  = the locale word as it is written, drawn one letter per tile (lower case — except a German NOUN, which
 *             keeps its capital: Uhr, Bär, Bett; Stage F 2026-11-29, the de pages printed "b_tt" and the bank "rhu")
 *     blank = 0-based index of the letter to blank (the answer; never rendered)
 *
 * German capitals (2026-11-29): the capital is part of the spelling, so it is a tile like the others — the gap answer
 * when the blank is the first letter (Uhr: "U"), a bank tile in build-the-word (the bank shows "U h r" scrambled: the
 * one capital tile is a legitimate cue, "Nomen schreibt man groß", and the child learns where it goes). build() refuses
 * a de word whose vocab entry is a noun (the de entry carries a gender) but is not written with its capital. The
 * scrambled bank is "never already in order" compared case-folded, so a bank that only differs from the word by case
 * (keKs for Keks) is shuffled again — the same draws the lower-case words made.
 *
 * Cores untouched: borrows .ws-icon + .ws-card-stage; tile CSS scoped inline.
 * themeAxis OFF; the item sample + shuffle = variety.
 */
'use strict';
const { fileUri } = require('../../image-cache/resolve.js');
const slot = require('../../lib/slot.js');
const slotLib = slot;   // (buildBuildWord has its own local slot: the letter slot's size)
const { vocab } = require('../../lib/b2-common.js');

/** de: a word whose vocab entry is a noun must be written with its capital (the vocab's own spelling). Throws (refuse). */
function assertGermanCase(id, items) {
  const V = vocab();
  for (const it of items) {
    const e = V[it.noun] && V[it.noun].de;
    if (!e || !e[0] || !e[2]) continue;   // no entry, or not a noun (kalt): written as the list writes it
    if (String(it.word) !== e[0] && String(it.word).toLocaleLowerCase('de') === e[0].toLocaleLowerCase('de')) {
      throw new Error(`${id}: the German noun "${e[0]}" is printed "${it.word}" — a noun keeps its capital (refuse)`);
    }
  }
}

const SCOPED_CSS = `
.lit-wb{flex:1 1 auto;display:flex;align-items:stretch;justify-content:center;min-height:0;padding:6px 0}
.lit-wb-grid{flex:1 1 auto;display:grid;gap:18px 24px;justify-content:center;align-content:space-evenly}
.lit-wb-card{display:flex;flex-direction:column;align-items:center;background:#FBF3E4;border:2px solid #F0E4CB;border-radius:18px;padding:12px}
.lit-wb-word{display:flex;gap:8px;margin-top:10px;justify-content:center}
.lit-wb-tile{display:flex;align-items:center;justify-content:center;background:#FFFFFF;border:2px solid #F0E4CB;border-radius:11px;font-family:'Baloo 2',cursive;font-weight:700;color:#146B5E}
.lit-wb-tile.lit-wb-gap{border:2.5px dashed #F2784B;color:transparent}
.lit-wb-slots{display:flex;gap:8px;margin-top:10px;justify-content:center}
.lit-wb-slot{background:#FFFFFF;border:2.5px dashed #F2784B;border-radius:11px}
.lit-wb-bank{display:flex;gap:7px;margin-top:9px;justify-content:center;background:#FDF6E8;border:2px solid #F0E4CB;border-radius:12px;padding:7px 9px}
.lit-wb-bank .lit-wb-tile{background:#146B5E;color:#FFFFFF;border-color:#146B5E}
`;

function makeLitWordBuild(cfg) {
  const itemsByLocale = (cfg.data && cfg.data.items) || {};
  return {
    id: cfg.id,
    slug: cfg.slug,
    gradeBand: cfg.gradeBand || 'K',
    assetClass: 'icon-placement',
    exerciseType: cfg.exerciseType || 'word-building',
    mode: cfg.mode || 'cvc-missing',
    themeAxis: { applicable: false },
    difficulty: cfg.difficulty || { 1: { n: 6 }, 2: { n: 8 }, 3: { n: 8 } },
    i18n: cfg.i18n,

    build({ difficulty, locale }, ctx) {
      const rng = ctx.rng;
      const d = this.difficulty[difficulty] || this.difficulty[2];
      const pool = itemsByLocale[locale] || itemsByLocale.en || [];
      const n = Math.min(d.n, pool.length);
      // a NEW missing-letter page takes its words round-robin over the missing letter (2026-11-04, settings-space: 13 of the
      // 32 en words miss an "a", so "a" in every box scored 41-46 %; now every vowel the list has comes up in turn). The
      // published page (level 2, copy 1) keeps its draw.
      const published = difficulty === 2 && ((ctx && ctx.variant) || 1) === 1;
      // the missing LETTER, case-folded (a German noun's capital U is the same missing sound as the u of Hut)
      const missOf = (it) => String(it.word)[Number.isInteger(it.blank) ? it.blank : Math.floor(String(it.word).length / 2)].toLowerCase();
      const drawn = this.mode === 'cvc-missing' && !published ? roundRobin(pool, n, rng, missOf) : rng.sample(pool, n);
      // build-the-word prints at most 6 cards: the slot holds only the printed ones (2026-11-05, own-input: levels 2-3 drew 8,
      // so the picker offered 2 pictures that are not on the page). Same draw and shuffle, so a catalogue page is unchanged.
      const shown0 = this.mode === 'build-the-word' ? rng.shuffle(drawn).slice(0, 6) : rng.shuffle(drawn);
      // a RETIRED word (its picture shows something else: en hot under a sun, de kalt / pt frio under a penguin; Stage F
      // 2026-11-29) stays in the list, so every page that did not draw it keeps its draw, and leaves the page it was drawn
      // onto; a teacher is never offered it
      const shown = swapRetired(shown0, pool, this.mode === 'cvc-missing' ? missOf : null, this.id);
      const chosen = slot.anyPictures(ctx, shown, pool.filter((it) => !it.retired), 'pic');   // a teacher's pictures (maker): any word of the reviewed list
      if (String(locale || '').slice(0, 2) === 'de') assertGermanCase(this.id, chosen);

      if (cfg.large) return buildLarge(chosen, rng, ctx, cfg.large, this.mode, cfg.serifI);   // G1-689 (opt-in; absent: as before)
      if (this.mode === 'build-the-word') return buildBuildWord(chosen, n, rng, ctx, cfg.buildCols);

      // adapt to the longest word so non-EN words (longer than EN CVC) don't
      // overflow the page: shorter words → 4 columns; longer → fewer + smaller.
      const maxLen = Math.max(3, ...chosen.map((it) => String(it.word).length));
      const cols = maxLen <= 3 ? Math.min(4, n) : maxLen <= 4 ? 3 : 2;
      const iconPx = n > 6 ? 92 : 104;
      const tile = maxLen <= 3 ? 38 : maxLen <= 4 ? 33 : 30;
      const fs = maxLen <= 4 ? 24 : 20;

      const cards = chosen.map((it) => {
        const letters = String(it.word).split('');
        const gap = Number.isInteger(it.blank) ? it.blank : Math.max(0, Math.floor(letters.length / 2));
        const tiles = letters.map((ch, i) =>
          // the blank carries its letter (2026-11-03: the key writes it in teal, the screen types it)
          `<span class="lit-wb-tile${i === gap ? ' lit-wb-gap' : ''}"${i === gap ? ` data-lcs-answer="${ch}"` : ''} style="width:${tile}px;height:${tile}px;font-size:${fs}px">` +
          `${i === gap ? '' : ch}</span>`).join('');
        return `<div class="lit-wb-card" data-lit-content data-lit-word="${it.word}" data-lit-gap="${gap}"${slot.attr(ctx, 'pic', chosen.indexOf(it))}>` +
          `<div class="ws-card-stage"><img class="ws-icon" src="${fileUri(it.theme, it.noun)}" alt="" ` +
          `style="width:${iconPx}px;height:${iconPx}px"></div>` +
          `<div class="lit-wb-word">${tiles}</div></div>`;
      }).join('');

      return {
        bodyHtml:
          `<style>${SCOPED_CSS}</style>` +
          // (nl-defects) four cards of 158 px with 24 px between them are wider than the 675 px body: the outer cards ran to the paper edge
          `<div class="lit-wb"><div class="lit-wb-grid" style="grid-template-columns:repeat(${cols},auto)${cols === 4 && String(locale || '').slice(0, 2) === 'nl' ? ';column-gap:12px' : ''}">` +
          `${cards}</div></div>`,
        meta: {
          mode: this.mode,
          items: chosen.map((it) => ({ word: it.word, answer: String(it.word)[Number.isInteger(it.blank) ? it.blank : Math.floor(it.word.length / 2)] })),
        },
      };
    },

    async verify(page) {
      return page.evaluate(() => {
        const fails = [];
        const cards = [...document.querySelectorAll('[data-lit-word]')];
        if (cards.length < 4) fails.push('fewer than 4 word cards');
        cards.forEach((c) => {
          const word = c.getAttribute('data-lit-word') || '';
          if (c.dataset.litMode === 'build') {
            const slots = c.querySelectorAll('.lit-wb-slot').length;
            const bank = [...c.querySelectorAll('.lit-wb-bank .lit-wb-tile')].map((t) => t.textContent);
            if (slots !== word.length) fails.push(`"${word}": slot count != word length`);
            if (bank.length !== word.length) fails.push(`"${word}": bank size != word length`);
            if (bank.slice().sort().join('') !== word.split('').sort().join('')) fails.push(`"${word}": bank is not a permutation of the word`);
          } else {
            const gap = Number(c.getAttribute('data-lit-gap'));
            const tiles = c.querySelectorAll('.lit-wb-tile').length;
            const gaps = c.querySelectorAll('.lit-wb-gap').length;
            if (tiles !== word.length) fails.push(`"${word}": tile count != word length`);
            if (gaps !== 1) fails.push(`"${word}": expected exactly 1 blank, got ${gaps}`);
            if (!(gap >= 0 && gap < word.length)) fails.push(`"${word}": blank index ${gap} out of range`);
          }
        });
        return fails;
      });
    },
  };
}

/**
 * A retired item drawn onto a page is replaced by the first word of the list (list order, no rng: every other card and
 * every other page keep their draw) that is not retired and not already on the page — with the same missing letter on a
 * missing-letter page (keyOf), where the list has one. The data keeps the item with its `retired` reason.
 */
function swapRetired(shown, pool, keyOf, id) {
  if (!shown.some((it) => it.retired)) return shown;
  const used = new Set(shown.filter((it) => !it.retired).map((it) => String(it.word).toLowerCase()));
  return shown.map((p) => {
    if (!p.retired) return p;
    const ok = (x) => !x.retired && !used.has(String(x.word).toLowerCase());
    const r = (keyOf && pool.find((x) => ok(x) && keyOf(x) === keyOf(p))) || pool.find(ok);
    if (!r) throw new Error(`${id}: no word left to replace the retired "${p.word}" (refuse)`);
    used.add(String(r.word).toLowerCase());
    return r;
  });
}

/* --- build-the-word: picture + empty slots + scrambled letter bank --- */
/** n items, one from each answer group in turn (groups and their items in a drawn order): no answer more than ⌈n / groups⌉ */
function roundRobin(pool, n, rng, keyOf) {
  const groups = new Map();
  for (const it of rng.shuffle(pool)) { const k = keyOf(it); if (!groups.has(k)) groups.set(k, []); groups.get(k).push(it); }
  const order = rng.shuffle([...groups.keys()]);
  const out = [];
  for (let round = 0; out.length < n; round++) {
    let took = false;
    for (const k of order) { const g = groups.get(k); if (round < g.length && out.length < n) { out.push(g[round]); took = true; } }
    if (!took) break;
  }
  return out;
}

function buildBuildWord(chosen, n, rng, ctx, buildCols) {
  // taller cards (picture + slots + bank) → cap at 6 in 3 columns to fit the page; a list of longer words (German
  // lauttreue Wörter of six letters, G1-689, 2026-11-29) asks for fewer columns (cfg.buildCols; absent: as before)
  const items = chosen.slice(0, Math.min(6, chosen.length));
  const cols = buildCols ? Math.min(buildCols, items.length) : items.length >= 3 ? 3 : items.length;
  const iconPx = 92;
  const slot = 32, tile = 28, fs = 19;
  const cards = items.map((it) => {
    const letters = String(it.word).split('');
    // scramble the bank (never already in order for words length >= 2) — compared case-folded: keKs is Keks in order
    // (a lower-case word compares exactly as before, so every lower-case page keeps its draw)
    let bank;
    do { bank = rng.shuffle(letters); }
    while (letters.length > 1 && bank.join('').toLowerCase() === letters.join('').toLowerCase());
    // each slot carries its letter (2026-11-03: the key writes the word in teal, the screen types it letter by letter)
    const slots = letters.map((ch) => `<span class="lit-wb-slot" data-lcs-answer="${ch}" style="width:${slot}px;height:${slot}px"></span>`).join('');
    const bankHtml = bank.map((ch) =>
      `<span class="lit-wb-tile" style="width:${tile}px;height:${tile}px;font-size:${fs}px">${ch}</span>`).join('');
    return `<div class="lit-wb-card" data-lit-content data-lit-word="${it.word}" data-lit-mode="build"${slotLib.attr(ctx, 'pic', chosen.indexOf(it))}>` +
      `<div class="ws-card-stage"><img class="ws-icon" src="${fileUri(it.theme, it.noun)}" alt="" ` +
      `style="width:${iconPx}px;height:${iconPx}px"></div>` +
      `<div class="lit-wb-slots">${slots}</div>` +
      `<div class="lit-wb-bank">${bankHtml}</div></div>`;
  }).join('');
  return {
    bodyHtml:
      `<style>${SCOPED_CSS}</style>` +
      `<div class="lit-wb"><div class="lit-wb-grid" style="grid-template-columns:repeat(${cols},auto)">${cards}</div></div>`,
    meta: { mode: 'build-the-word', items: items.map((it) => ({ word: it.word })) },
  };
}

/* --- G1-689 large layout (Batch DE-1 review round 2, 2026-11-29; opt-in cfg.large, absent: no page changes) ---
 * Klasse-1 handwriting needs boxes about twice the size of the standard tiles: one card a row (the picture left, the
 * letters right), every card the same tile size. serifI draws the capital I with crossbars (as on the Fibel tracing
 * lanes): in the page font it is the same bar as the small l. The letter stays in the tile's text (an svg <title>), so the
 * key, the screen and every check read it as before. */
function largeLetter(ch, px, serifI) {
  if (!(serifI && ch === 'I')) return ch;
  const h = Math.round(px * 0.72), w = Math.round(px * 0.46), sw = Math.max(2.5, px * 0.12), m = sw / 2 + 0.5;
  return `<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" style="display:block" data-lit-serif-i="1"><title>I</title>` +
    `<path d="M${w / 2} ${m}V${h - m}M${m} ${m}H${w - m}M${m} ${h - m}H${w - m}" stroke="currentColor" stroke-width="${sw}" stroke-linecap="round" fill="none"/></svg>`;
}
function buildLarge(chosen, rng, ctx, L, mode, serifI) {
  const icon = L.icon || 88;
  const card = (it, inner, extra) => `<div class="lit-wb-card" data-lit-content data-lit-word="${it.word}"${extra}${slotLib.attr(ctx, 'pic', chosen.indexOf(it))} style="flex-direction:row;gap:18px;padding:8px 18px">` +
    `<div class="ws-card-stage" style="flex:0 0 auto"><img class="ws-icon" src="${fileUri(it.theme, it.noun)}" alt="" style="width:${icon}px;height:${icon}px"></div>${inner}</div>`;
  let cards, meta;
  if (mode === 'build-the-word') {
    const items = chosen.slice(0, Math.min(6, chosen.length));
    cards = items.map((it) => {
      const letters = String(it.word).split('');
      let bank;
      do { bank = rng.shuffle(letters); }
      while (letters.length > 1 && bank.join('').toLowerCase() === letters.join('').toLowerCase());
      const slots = letters.map((ch) => `<span class="lit-wb-slot" data-lcs-answer="${ch}" style="width:${L.slot}px;height:${L.slot}px"></span>`).join('');
      const bankHtml = bank.map((ch) => `<span class="lit-wb-tile" style="width:${L.bankTile}px;height:${L.bankTile}px;font-size:${L.bankFs}px">${largeLetter(ch, L.bankFs, serifI)}</span>`).join('');
      return card(it, `<div style="display:flex;flex-direction:column;align-items:flex-start"><div class="lit-wb-slots" style="margin-top:0">${slots}</div><div class="lit-wb-bank">${bankHtml}</div></div>`, ' data-lit-mode="build"');
    });
    meta = { mode: 'build-the-word', items: items.map((it) => ({ word: it.word })) };
  } else {
    cards = chosen.map((it) => {
      const letters = String(it.word).split('');
      const gap = Number.isInteger(it.blank) ? it.blank : Math.max(0, Math.floor(letters.length / 2));
      const tiles = letters.map((ch, i) => `<span class="lit-wb-tile${i === gap ? ' lit-wb-gap' : ''}"${i === gap ? ` data-lcs-answer="${ch}"` : ''} style="width:${L.tile}px;height:${L.tile}px;font-size:${L.fs}px">${i === gap ? '' : largeLetter(ch, L.fs, serifI)}</span>`).join('');
      return card(it, `<div class="lit-wb-word" style="margin-top:0">${tiles}</div>`, ` data-lit-gap="${gap}"`);
    });
    meta = { mode, items: chosen.map((it) => ({ word: it.word, answer: String(it.word)[Number.isInteger(it.blank) ? it.blank : Math.floor(it.word.length / 2)] })) };
  }
  return {
    bodyHtml: `<style>${SCOPED_CSS}</style><div class="lit-wb" data-lit-large="1"><div class="lit-wb-grid" style="grid-template-columns:auto;row-gap:12px">${cards.join('')}</div></div>`,
    meta,
  };
}
/* --- end of the G1-689 large layout --- */

module.exports = { makeLitWordBuild };
