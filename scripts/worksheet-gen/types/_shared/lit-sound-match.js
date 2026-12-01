/**
 * Factory: LITERACY sound-match — a grid of picture cards, each with a dashed
 * write-in box; the child writes the TARGET GRAPHEME the picture's word carries
 * (beginning sound, ending sound, medial vowel, or first letter). The render is
 * identical across those skills — only the per-item `answer` grapheme and the
 * instruction differ — so one factory covers beginning/ending/middle/first.
 *
 * NATIVE-PER-LANGUAGE (the literacy production model, distinct from science's
 * design-once): the word content is authored per locale from that locale's
 * gated approved-words-<locale>.json pool. The same picture (noun) carries a
 * DIFFERENT answer per locale (cat → C in en, "Katze" → K in de) and de
 * multigraph onsets are whole graphemes ("Schaf" → "Sch"), so each locale's
 * item list (with its answer graphemes) is authored independently.
 *
 * cfg: { id, slug, gradeBand, exerciseType, [mode], data, i18n, [difficulty], [spread] }
 *   spread  the page's items are drawn answer by answer (round robin over the answer groups), so a page never asks
 *           the same letter for most of its cards (pt ending sounds are mostly "a"; 2026-11-02)
 *   data = { items: { en:[{theme,noun,answer}], de:[...], ... } }
 *     answer = the target grapheme the child writes (1-3 chars; multigraph-safe)
 *
 * Cores untouched: borrows .ws-icon; all sound-match CSS scoped inline. The
 * answer is NEVER rendered (blank box) — it lives in meta for QA only.
 * themeAxis OFF (cross-theme curated nouns); the item sample + shuffle = variety.
 */
'use strict';
const slot = require('../../lib/slot.js');
const { fileUri } = require('../../image-cache/resolve.js');

const SCOPED_CSS = `
.lit-sm{flex:1 1 auto;display:flex;align-items:stretch;justify-content:center;min-height:0;padding:6px 0}
.lit-sm-grid{flex:1 1 auto;display:grid;gap:18px 26px;justify-content:center;align-content:space-evenly}
.lit-sm-card{display:flex;flex-direction:column;align-items:center;background:#FBF3E4;border:2px solid #F0E4CB;border-radius:18px;padding:14px 14px 12px}
.lit-sm-pic{display:flex;align-items:center;justify-content:center}
.lit-sm-box{margin-top:12px;background:#FFFFFF;border:2.5px dashed #F2784B;border-radius:14px;display:flex;align-items:center;justify-content:center}
`;

function makeLitSoundMatch(cfg) {
  const itemsByLocale = (cfg.data && cfg.data.items) || {};
  return {
    id: cfg.id,
    slug: cfg.slug,
    gradeBand: cfg.gradeBand || 'K',
    assetClass: 'icon-placement',
    exerciseType: cfg.exerciseType || 'beginning-sounds',
    mode: cfg.mode || 'beginning',
    themeAxis: { applicable: false },
    difficulty: cfg.difficulty || { 1: { n: 6 }, 2: { n: 8 }, 3: { n: 8 } },
    i18n: cfg.i18n,

    build({ difficulty, locale }, ctx) {
      const rng = ctx.rng;
      const d = this.difficulty[difficulty] || this.difficulty[2];
      // a locale without its own items is REFUSED, never given another language's words (K-227 fr/es/it/pt/fi)
      // a RETIRED picture (cfg.retired, keyed theme/noun, every locale: K-221 2026-11-30, the wine glass and the jeep) is
      // never drawn and never offered to a teacher; a list that holds none draws exactly as before
      // (an entry with `locales` is retired in those languages only)
      const retired = cfg.retired || {};
      // (`retiredLetters`, per locale: every picture keyed with that letter — K-221 es V / Z / K, the sound does not give the letter)
      const letters = (cfg.retiredLetters && cfg.retiredLetters[locale]) || {};
      const isRetired = (it) => { const r = retired[it.theme + '/' + it.noun]; return (!!r && (!r.locales || r.locales.includes(locale))) || Object.prototype.hasOwnProperty.call(letters, String(it.answer)); };
      const pool = itemsByLocale[locale] && itemsByLocale[locale].filter((it) => !isRetired(it));
      if (!pool || pool.length < 4) throw new Error(`${cfg.id}: no ${locale} items (refused in this language)`);
      const n = Math.min(d.n, pool.length);
      let chosen;
      if (cfg.spread) {
        const groups = new Map();
        for (const it of rng.shuffle(pool.slice())) { const k = String(it.answer); if (!groups.has(k)) groups.set(k, []); groups.get(k).push(it); }
        const order = rng.shuffle([...groups.keys()]), picked = [], seen = new Set();
        for (let round = 0; picked.length < n; round++) {
          let took = false;
          for (const k of order) { const it = groups.get(k)[round]; if (it && picked.length < n && !seen.has(it.word || it.noun)) { picked.push(it); seen.add(it.word || it.noun); took = true; } }
          if (!took) break;
        }
        chosen = rng.shuffle(picked);
      } else chosen = rng.shuffle(rng.sample(pool, n));
      // REVIEW-5 (2026-11-30): a picture a child of this language names with another word (`cfg.namedOtherwise`, per locale:
      // data/literacy/named-otherwise.json) never stands on the page. A card that drew one takes the first live picture of the
      // list with its own answer (else with an answer the page lacks, else any) — no new random draw, so a page that drew none
      // keeps the draw it shipped with. The picker of a maker never offers one either.
      // (live fix round 4, 2026-11-30: and in every sound-match type the drawings of lib/picture-rules-r4.js askPics — a round
      // orange fruit, a picture with two regional names, a dartboard / bat / rosette / stork-pelican named otherwise)
      const named0 = (cfg.namedOtherwise && cfg.namedOtherwise[locale]) || null;
      const r4 = require('../../lib/picture-rules-r4.js').askPics(String(locale || 'en').slice(0, 2));
      const named = (named0 || Object.keys(r4).length) ? { ...r4, ...(named0 || {}) } : null;
      const isNamed = (it) => !!(named && named[it.theme + '/' + it.noun]);
      if (named && chosen.some(isNamed)) {
        const wdOf = (it) => it.word || it.noun;
        const taken = new Set(chosen.filter((c) => !isNamed(c)).map(wdOf));
        const answers = () => new Set(chosen.filter((c) => !isNamed(c)).map((c) => String(c.answer)));
        chosen = chosen.map((it) => {
          if (!isNamed(it)) return it;
          const free = pool.filter((x) => !isNamed(x) && !taken.has(wdOf(x)));
          const alt = free.find((x) => String(x.answer) === String(it.answer)) || free.find((x) => !answers().has(String(x.answer))) || free[0];
          if (!alt) throw new Error(`${cfg.id}: ${locale} has no live picture left to replace ${wdOf(it)} (refuse)`);
          taken.add(wdOf(alt));
          return alt;
        });
      }
      // (live fix round 7, REVIEW-8 «all»: one of each look-alike group per page — lib/picture-rules-r4.js SHEET_GROUPS: the cup or
      // the mug, the bee or the wasp; on a sound page the child cannot tell which drawing carries the sound. A card that makes a
      // second member of a group takes the first live picture of the list with its own answer, then any — no new draw)
      {
        const R4c = require('../../lib/picture-rules-r4.js'), L2 = String(locale || 'en').slice(0, 2);
        const kOf = (it) => String(it.key || '').toLowerCase(), wd2 = (it) => it.word || it.noun;
        const gOf = (it) => R4c.SHEET_GROUPS.find((g) => !g.pairWith && (!g.locales || g.locales.includes(L2)) && g.keys.includes(kOf(it)));
        if (R4c.sheetClash(chosen.map(kOf), L2)) {
          const kept = new Set(), taken = new Set(chosen.map(wd2));
          chosen = chosen.map((it) => {
            const g = gOf(it);
            if (!g || !kept.has(g.id)) { if (g) kept.add(g.id); return it; }
            const free = pool.filter((x) => !(named && isNamed(x)) && !taken.has(wd2(x)) && !(gOf(x) && kept.has(gOf(x).id)));
            const alt = free.find((x) => String(x.answer) === String(it.answer)) || free[0];
            if (!alt) throw new Error(`${cfg.id}: ${locale} has no picture left to replace the look-alike ${wd2(it)} (refuse)`);
            taken.add(wd2(alt)); if (gOf(alt)) kept.add(gOf(alt).id);
            return alt;
          });
        }
      }
      const pickPool = named ? pool.filter((it) => !isNamed(it)) : pool;
      // a teacher's pictures (maker): any picture of the reviewed list; a page that spreads its answers keeps each card's answer,
      // so there the picker offers, card by card, only the pictures with THAT card's answer (one role per answer, slot.byKind —
      // 2026-11-04: one role over every picture refused 68 of 72 choices on K-221) and never a word already on the page
      let tapAt = (i) => slot.attr(ctx, 'pic', i);
      if (cfg.spread) {
        const ans = (it) => String(it.answer), wd = (it) => it.word || it.noun;
        const KS = slot.byKind(ctx, chosen, ans, (k) => pickPool.filter((it) => ans(it) === k), { multi: true, prefix: 'pic', ok: (x, old) => !chosen.some((c) => c !== old && wd(c) === wd(x)) });
        chosen = KS.items; tapAt = KS.tap;
      } else chosen = slot.anyPictures(ctx, chosen, pickPool, 'pic');

      // grid columns: 4 across when >=4 items (two tidy rows of 4), else one row
      const cols = n >= 4 ? 4 : n;
      const iconPx = n > 6 ? 96 : 110;
      const boxW = Math.max(58, iconPx - 18);

      // the maker's answer key and type-the-answer screen (2026-11-02): the write-in box carries its answer (key and screen
      // builds only — the catalogue page is byte-unchanged)
      const mark = !!(ctx && (ctx.answerKey || ctx.screen));
      const cards = chosen.map((it) =>
        `<div class="lit-sm-card" data-lit-item="${it.noun}"${tapAt(chosen.indexOf(it))} data-lit-answer="${String(it.answer || '')}">` +
        `<div class="lit-sm-pic ws-card-stage"><img class="ws-icon" src="${fileUri(it.theme, it.noun)}" alt="" ` +
        `style="width:${iconPx}px;height:${iconPx}px"></div>` +
        `<div class="lit-sm-box"${mark ? ` data-lcs-answer="${String(it.answer)}"` : ''} style="width:${boxW}px;height:54px"></div>` +
        `</div>`).join('');

      return {
        bodyHtml:
          `<style>${SCOPED_CSS}</style>` +
          `<div class="lit-sm"><div class="lit-sm-grid" style="grid-template-columns:repeat(${cols},auto)">` +
          `${cards}</div></div>`,
        meta: {
          mode: this.mode,
          items: chosen.map((it) => ({ noun: it.noun, answer: it.answer })),
        },
      };
    },

    async verify(page) {
      return page.evaluate(() => {
        const fails = [];
        const cards = [...document.querySelectorAll('[data-lit-item]')];
        if (cards.length < 4) fails.push('fewer than 4 picture cards');
        const boxes = document.querySelectorAll('.lit-sm-box').length;
        if (boxes !== cards.length) fails.push('write-in box count != picture count');
        cards.forEach((c, i) => {
          const a = c.getAttribute('data-lit-answer') || '';
          if (!a) fails.push(`card ${i + 1} (${c.dataset.litItem}) has no answer grapheme`);
          if (a.length > 3) fails.push(`card ${i + 1} answer "${a}" longer than 3 chars`);
        });
        return fails;
      });
    },
  };
}

module.exports = { makeLitSoundMatch };
