#!/usr/bin/env node
/**
 * verify-lit-word-build.js — the gate of the lit-word-build factory (K-224 Missing Sound, K-231 Build the Word), every
 * locale, after the Stage F fix of 2026-11-29: the German pages printed nouns in lower case ("b_tt", the bank "rhu" for
 * Uhr) — a child was taught a wrong spelling.
 *
 *   node qa/verify-lit-word-build.js [--quick]
 *
 *  A. BUILD (node, every locale × K-224/K-231 × level 1-3 × copy 1-5): every card re-read from the html —
 *     K-224: the tiles with the gap's answer put back spell the card's word; one gap; the answer is the word's letter;
 *     K-231: the slot answers spell the word; the bank is the word's letters and never the word in order (case-folded).
 *     de: a word whose vocab entry is a NOUN (the de entry carries a gender) is printed exactly as the vocab writes it
 *     (Uhr, Bär) — tiles, gap answer, bank, slots; a word that is not a noun (kalt) stays lower case. Every other
 *     locale: no capital letter anywhere. The de pages draw the same words, gaps and banks as the lower-case list did
 *     (the case-folded round robin and in-order guard): built on the lower-cased list they match letter for letter.
 *     Non-vacuity: de noun cards, capital gap answers and capital bank tiles are counted, each > 0.
 *  B. RENDER (real pipeline): the five German copies of each type at level 2 (the live pages) + one en control —
 *     lints clean, verify() clean, and the first letter of every German noun ON THE PAGE is a capital (DOM).
 *  C. POISONS, both directions, each judged on ITS message: a de noun stored lower case is refused at build · a de
 *     adjective in lower case builds · a capital in an en word is named · a bank in order up to case is named (and a
 *     scrambled one is not) · a capital tile turned lower case on the page is named · a tile dropped is named.
 *  Final line: PASS (N assertions, M/M poisons killed) | FAIL.
 */
'use strict';
const path = require('path');
const puppeteer = require('puppeteer');
const { renderInstance } = require('../render/render-instance.js');
const { makeRng, instanceSeed } = require('../lib/rng.js');
const { vocab } = require('../lib/b2-common.js');
const { makeLitWordBuild } = require('../types/_shared/lit-word-build.js');
const K224 = require('../types/k/K-224-cvc-missing-letter.js');
const K231 = require('../types/k/K-231-build-the-word.js');

const LOCALES = ['en', 'de', 'es', 'fr', 'it', 'pt', 'nl', 'sv', 'da', 'no', 'fi'];
const OUT = path.join(__dirname, '..', 'out', 'dev');
const QUICK = process.argv.includes('--quick');
const V = vocab();
let asserts = 0; const fails = [];
function ok(c, m) { asserts++; if (!c) fails.push(m); return !!c; }
let killed = 0, total = 0;
function poison(name, findings, re) {
  total++;
  const hit = (findings || []).find((x) => re.test(x));
  if (hit) killed++;
  console.log(`  ${hit ? 'KILLED  ' : 'SURVIVED'} ${name}${hit ? '  — ' + hit : (findings && findings.length ? '  — WRONG REASON: ' + findings[0] : '  — SILENT')}`);
}
const nounOf = (it) => { const e = V[it.noun] && V[it.noun].de; return e && e[0] && e[2] ? e[0] : null; };

/** Every card of a built page, re-read from the html (the page is the truth, not the data). */
function cardsOf(html) {
  const out = [];
  const re = /<div class="lit-wb-card"[^>]*data-lit-word="([^"]*)"([^>]*)>([\s\S]*?)<\/div><\/div>(?=<div class="lit-wb-card"|<\/div><\/div>$)/g;
  for (const m of html.matchAll(re)) {
    const body = m[3], attrs = m[2];
    const build = /data-lit-mode="build"/.test(attrs);
    const tiles = [...body.matchAll(/<span class="lit-wb-tile( lit-wb-gap)?"(?: data-lcs-answer="([^"]*)")?[^>]*>([^<]*)<\/span>/g)].map((t) => ({ gap: !!t[1], answer: t[2] || null, text: t[3] }));
    const slots = [...body.matchAll(/<span class="lit-wb-slot" data-lcs-answer="([^"]*)"/g)].map((s) => s[1]);
    // the bank is the card's last box: its closing tags are the card's own (</div></div>), outside `body`
    const bankHtml = (body.match(/<div class="lit-wb-bank">([\s\S]*)$/) || [])[1] || '';
    const bank = [...bankHtml.matchAll(/>([^<]*)<\/span>/g)].map((t) => t[1]);
    out.push({ word: m[1], build, tiles: build ? [] : tiles, slots, bank });
  }
  return out;
}

/** The findings of one card (stable reasons). `noun` = the vocab spelling when the word is a de noun. */
function cardFindings(c, loc, noun, tag) {
  const f = [];
  const fold = (s) => String(s).toLowerCase();
  if (c.build) {
    if (c.slots.join('') !== c.word) f.push(`${tag}: slots spell "${c.slots.join('')}" ≠ "${c.word}"`);
    if (c.bank.slice().sort().join('') !== [...c.word].sort().join('')) f.push(`${tag}: bank ${c.bank.join('')} is not the letters of "${c.word}"`);
    if ([...c.word].length > 1 && fold(c.bank.join('')) === fold(c.word)) f.push(`${tag}: bank "${c.bank.join('')}" spells the word in order`);
  } else {
    const gaps = c.tiles.filter((t) => t.gap);
    if (gaps.length !== 1) f.push(`${tag}: ${gaps.length} gaps`);
    if (gaps.some((t) => t.text !== '')) f.push(`${tag}: a gap prints its letter`);
    const put = c.tiles.map((t) => (t.gap ? t.answer : t.text)).join('');
    if (put !== c.word) f.push(`${tag}: tiles + answer spell "${put}" ≠ "${c.word}"`);
  }
  const printed = c.build ? [...c.slots, ...c.bank] : c.tiles.map((t) => (t.gap ? t.answer : t.text));
  if (loc === 'de') {
    if (noun && c.word !== noun) f.push(`${tag}: the German noun "${noun}" is printed "${c.word}"`);
    if (!noun && c.word !== fold(c.word)) f.push(`${tag}: "${c.word}" is not a noun but carries a capital`);
  } else if (printed.some((x) => x !== fold(x)) || c.word !== fold(c.word)) f.push(`${tag}: a capital letter in a ${loc} word ("${c.word}")`);
  return f;
}

/** The page guard of the retired words: every printed word that the list marks retired is named. */
function retiredOnPage(words, R, tag) { return (words || []).filter((w) => R.has(w)).map((w) => `${tag}: retired word "${w}" on the page`); }

function buildPage(type, loc, d, v) {
  return type.build({ difficulty: d, locale: loc }, { rng: makeRng(instanceSeed({ typeId: type.id, theme: null, difficulty: d, seedEpoch: 1, variant: v })), variant: v });
}

function sectionBuild() {
  console.log('\n== A. BUILD — every locale × K-224 / K-231 × level 1-3 × copy 1-5 ==');
  let pages = 0, cards = 0, deNouns = 0, deCapGaps = 0, deCapBank = 0, deKept = 0;
  for (const type of [K224, K231]) {
    for (const loc of LOCALES) {
      const items = (type === K224 ? require('../data/literacy/word-build.json') : require('../data/literacy/build-word.json')).items[loc] || [];
      const byWord = new Map(items.map((it) => [it.word, it]));
      for (const d of [1, 2, 3]) for (let v = 1; v <= 5; v++) {
        const tag = `${type.id}/${loc}/d${d}/v${v}`;
        let b; try { b = buildPage(type, loc, d, v); } catch (e) { ok(false, `${tag}: throws ${e.message}`); continue; }
        pages++;
        const cs = cardsOf(b.bodyHtml);
        ok(cs.length >= 4 && cs.length === b.meta.items.length, `${tag}: ${cs.length} cards read back of ${b.meta.items.length}`);
        for (const c of cs) {
          cards++;
          const it = byWord.get(c.word);
          ok(!!it, `${tag}: "${c.word}" is not a word of the ${loc} list`);
          const noun = loc === 'de' && it ? nounOf(it) : null;
          if (noun) { deNouns++; if (!c.build && c.tiles.some((t) => t.gap && /^\p{Lu}$/u.test(t.answer))) deCapGaps++; if (c.build && c.bank.some((x) => /^\p{Lu}$/u.test(x))) deCapBank++; }
          if (loc === 'de' && it && !noun) deKept++;
          for (const x of cardFindings(c, loc, noun, `${tag}/${c.word}`)) ok(false, x);
        }
        // de: the same draw as the lower-case list (only the capital differs) — the lower-case list built under a neutral
        // locale key (the noun guard is German only), the factory's draw is otherwise locale-blind
        if (loc === 'de') {
          const lowType = makeLitWordBuild({ id: type.id, slug: type.slug, exerciseType: type.exerciseType, mode: type.mode, i18n: type.i18n, data: { items: { xx: items.map((it) => ({ ...it, word: it.word.toLowerCase() })) } } });
          const lw = lowType.build({ difficulty: d, locale: 'xx' }, { rng: makeRng(instanceSeed({ typeId: type.id, theme: null, difficulty: d, seedEpoch: 1, variant: v })), variant: v });
          ok(JSON.stringify(lw.meta).toLowerCase() === JSON.stringify(b.meta).toLowerCase(), `${tag}: the draw differs from the lower-case list's (words, gaps, order)`);
          ok(lw.bodyHtml.replace(/>(\p{Lu})</gu, (m, x) => '>' + x.toLowerCase() + '<').toLowerCase() === b.bodyHtml.toLowerCase(), `${tag}: the page differs from the lower-case list's beyond the capitals`);
        }
      }
    }
  }
  console.log(`  ${pages} pages, ${cards} cards; de: ${deNouns} noun cards printed with their capital (${deCapGaps} capital gap answers, ${deCapBank} capital bank tiles), ${deKept} non-noun cards kept lower case`);
  // A2 — RETIRED words (a picture that shows something else: en hot = a sun, de kalt / pt frio = a penguin) never reach a
  // page of K-224 / K-231 / K-225 in any locale, level or copy; they stay in the lists (every other page keeps its draw)
  const K225 = require('../types/k/K-225-match-word-picture.js');
  let retiredN = 0, checked = 0;
  for (const [type, file, key] of [[K224, 'word-build.json', 'items'], [K231, 'build-word.json', 'items'], [K225, 'vocab-match.json', 'pairs']]) {
    const data = require('../data/literacy/' + file)[key];
    for (const loc of LOCALES) {
      const R = new Set((data[loc] || []).filter((it) => it.retired).map((it) => it.word));
      retiredN += R.size;
      for (const d of [1, 2, 3]) for (let v = 1; v <= 5; v++) {
        let b; try { b = buildPage(type, loc, d, v); } catch (e) { ok(false, `${type.id}/${loc}/d${d}/v${v}: throws ${e.message}`); continue; }
        const words = type === K225 ? b.meta.pairs.map((p) => p.split('→')[0]) : b.meta.items.map((x) => x.word);
        checked += words.length;
        for (const f of retiredOnPage(words, R, `${type.id}/${loc}/d${d}/v${v}`)) ok(false, f);
      }
    }
  }
  // + jet (fr, build-word only, 2026-12-22): a French child says « avion » for the picture
  ok(retiredN === 10 && checked > 0, `retired words in the lists: ${retiredN} (want 10: hot / kalt / frio × 3 lists + the French jet), ${checked} page words checked`);
  console.log(`  retired: ${retiredN} list entries (hot · kalt · frio × word-build, build-word, vocab-match + fr jet); ${checked} printed words checked, none retired`);
  ok(pages === 2 * LOCALES.length * 15, `pages built ${pages} ≠ ${2 * LOCALES.length * 15}`);
  ok(deNouns > 0 && deCapGaps > 0 && deCapBank > 0, `non-vacuity: de nouns ${deNouns}, capital gaps ${deCapGaps}, capital bank tiles ${deCapBank}`);
}

async function sectionRender(page) {
  console.log('\n== B. RENDER — the live German pages (level 2, copies 1-5) + an en control ==');
  const jobs = [];
  for (const type of [K224, K231]) { for (let v = 1; v <= (QUICK ? 1 : 5); v++) jobs.push([type, 'de', v]); jobs.push([type, 'en', 1]); }
  for (const [type, loc, v] of jobs) {
    const out = await renderInstance({ type, theme: null, difficulty: 2, locale: loc, page, outDir: OUT, baseName: `${type.id}-gate-${loc}-d2-v${v}`, seedEpoch: 1, variant: v, strings: { title: type.i18n.en.title, instruction: type.i18n.en.instruction } });
    const tag = `${type.id}/${loc}/d2/v${v}`;
    ok(out.qa.lints.length === 0, `${tag}: lints ${out.qa.lints.join(' | ')}`);
    ok(out.qa.verify.length === 0, `${tag}: verify ${out.qa.verify.join(' | ')}`);
    const firsts = await page.evaluate(() => [...document.querySelectorAll('[data-lit-word]')].map((c) => {
      const w = c.getAttribute('data-lit-word');
      const slots = [...c.querySelectorAll('.lit-wb-slot')].map((s) => s.getAttribute('data-lcs-answer'));
      const tiles = [...c.querySelectorAll('.lit-wb-word .lit-wb-tile')].map((t) => (t.classList.contains('lit-wb-gap') ? t.getAttribute('data-lcs-answer') : t.textContent));
      const bank = [...c.querySelectorAll('.lit-wb-bank .lit-wb-tile')].map((t) => t.textContent);
      return { w, first: (slots.length ? slots : tiles)[0], bank };
    }));
    for (const f of firsts) {
      const it = (type === K224 ? require('../data/literacy/word-build.json') : require('../data/literacy/build-word.json')).items[loc].find((x) => x.word === f.w);
      const noun = loc === 'de' && it ? nounOf(it) : null;
      if (noun) ok(f.first === noun[0] && (type !== K231 || f.bank.includes(noun[0])), `${tag}: "${f.w}" — the page's first letter "${f.first}" / bank ${f.bank.join('')} (want ${noun[0]})`);
      if (loc !== 'de') ok(f.first === f.first.toLowerCase(), `${tag}: "${f.w}" starts with a capital in ${loc}`);
    }
    console.log(`  ${tag.padEnd(18)} ${firsts.map((f) => f.w).join(' ')}`);
  }
}

async function sectionPoisons(page) {
  console.log('\n== C. POISONS (each must FAIL on ITS message; the correct page is the control) ==');
  const de = (type) => (type === K224 ? require('../data/literacy/word-build.json') : require('../data/literacy/build-word.json')).items.de;
  const withItems = (type, items, loc) => makeLitWordBuild({ id: type.id, slug: type.slug, exerciseType: type.exerciseType, mode: type.mode, i18n: type.i18n, data: { items: { [loc || 'de']: items } } });
  const buildAll = (t, loc) => { for (let v = 1; v <= 5; v++) for (const d of [1, 2, 3]) { try { t.build({ difficulty: d, locale: loc || 'de' }, { rng: makeRng(`p|${d}|${v}`), variant: v }); } catch (e) { return [e.message]; } } return []; };
  // P1 a de noun stored lower case → refused at build (every page of the list draws it sooner or later: all 15 tried)
  for (const type of [K224, K231]) {
    const items = de(type).map((it) => (it.word === 'Uhr' ? { ...it, word: 'uhr' } : it));
    poison(`${type.id}: the de noun Uhr stored as "uhr"`, buildAll(withItems(type, items)), /German noun "Uhr" is printed "uhr"/);
  }
  // P2 the other direction: a de word that is not a noun (kalt) in lower case builds; a noun with its capital builds
  for (const type of [K224, K231]) ok(buildAll(withItems(type, de(type))).length === 0, `${type.id}: the de list (Uhr … kalt) must build — control`);
  // P3 a capital in an en word is named by the card check (and the same word in lower case is not)
  const en1 = buildPage(K224, 'en', 2, 1), c0 = cardsOf(en1.bodyHtml)[0];
  const capd = { ...c0, word: c0.word[0].toUpperCase() + c0.word.slice(1), tiles: c0.tiles.map((t, i) => (i === 0 ? { ...t, text: t.gap ? t.text : t.text.toUpperCase(), answer: t.gap ? String(t.answer).toUpperCase() : t.answer } : t)) };
  poison('a capital in an en word', cardFindings(capd, 'en', null, 'en'), /a capital letter in a en word/);
  ok(cardFindings(c0, 'en', null, 'en').length === 0, 'the en card itself is clean (control)');
  // P4 a bank in order up to case (keKs for Keks) is named; a scrambled bank is not
  const keks = { word: 'Keks', build: true, slots: ['K', 'e', 'k', 's'], bank: ['k', 'e', 'K', 's'], tiles: [] };
  poison('a bank "keKs" for Keks (in order, case-folded)', cardFindings(keks, 'de', 'Keks', 'de'), /spells the word in order/);
  ok(cardFindings({ ...keks, bank: ['s', 'K', 'e', 'k'] }, 'de', 'Keks', 'de').length === 0, 'a scrambled bank sKek for Keks is clean (control)');
  // P5 a German noun printed lower case on a card is named (the page-level check, before any data door)
  const deCard = cardsOf(buildPage(K231, 'de', 2, 1).bodyHtml).find((c) => /^\p{Lu}/u.test(c.word));
  const lowCard = { ...deCard, word: deCard.word.toLowerCase(), slots: deCard.slots.map((x) => x.toLowerCase()), bank: deCard.bank.map((x) => x.toLowerCase()) };
  poison(`a German noun printed "${lowCard.word}"`, cardFindings(lowCard, 'de', deCard.word, 'de'), /German noun .* is printed/);
  ok(cardFindings({ word: 'kalt', build: true, slots: ['k', 'a', 'l', 't'], bank: ['t', 'l', 'k', 'a'], tiles: [] }, 'de', null, 'de').length === 0, 'kalt (not a noun) in lower case is clean (control)');
  // P7 retired words, both directions: the guard names "kalt" on a page; a page without it is silent; and a list whose
  // retired flag is dropped puts "kalt" back on the published German page (the swap is what keeps it off)
  poison('the retired "kalt" on a page', retiredOnPage(['Bank', 'kalt'], new Set(['kalt']), 'poison'), /retired word "kalt"/);
  ok(retiredOnPage(['Bank', 'Kalb'], new Set(['kalt']), 'ctl').length === 0, 'retired guard: a page without it is silent (control)');
  const unflag = de(K224).map((it) => { const c = { ...it }; delete c.retired; return c; });
  const pub = withItems(K224, unflag).build({ difficulty: 2, locale: 'de' }, { rng: makeRng(instanceSeed({ typeId: 'K-224', theme: null, difficulty: 2, seedEpoch: 1, variant: 1 })), variant: 1 });
  poison('K-224 de published page with the retired flag dropped', retiredOnPage(pub.meta.items.map((x) => x.word), new Set(['kalt']), 'K-224/de/d2/v1'), /retired word "kalt"/);
  // P6 DOM: the capital tile turned lower case on a rendered German page is named; a dropped tile is named
  await renderInstance({ type: K224, theme: null, difficulty: 2, locale: 'de', page, outDir: OUT, baseName: 'K-224-gate-poison-de', seedEpoch: 1, variant: 1, strings: { title: 'x', instruction: 'x' } });
  const readBack = async () => page.evaluate(() => [...document.querySelectorAll('[data-lit-word]')].map((c) => ({ w: c.getAttribute('data-lit-word'), put: [...c.querySelectorAll('.lit-wb-tile')].map((t) => (t.classList.contains('lit-wb-gap') ? t.getAttribute('data-lcs-answer') : t.textContent)).join('') })));
  const domFindings = (rows) => rows.filter((r) => r.put !== r.w).map((r) => `the page spells "${r.put}" for "${r.w}"`);
  ok(domFindings(await readBack()).length === 0, 'K-224 de page reads back clean (control)');
  await page.evaluate(() => { const t = [...document.querySelectorAll('.lit-wb-tile:not(.lit-wb-gap)')].find((x) => /^\p{Lu}$/u.test(x.textContent)); t.textContent = t.textContent.toLowerCase(); });
  poison('a capital tile turned lower case on the page', domFindings(await readBack()), /the page spells/);
  await page.reload({ waitUntil: 'networkidle0' });
  await page.evaluate(() => { document.querySelector('.lit-wb-word .lit-wb-tile:not(.lit-wb-gap)').remove(); });
  poison('a tile dropped from a card', domFindings(await readBack()), /the page spells/);
}

(async () => {
  const t0 = Date.now();
  sectionBuild();
  const browser = await puppeteer.launch({ headless: 'new' });
  const page = await browser.newPage();
  try { await sectionRender(page); await sectionPoisons(page); } finally { await browser.close(); }
  if (fails.length) console.log('\nFAILS:\n  ' + fails.slice(0, 40).join('\n  '));
  const verdict = fails.length === 0 && killed === total;
  console.log(`\nlit-word-build gate: ${asserts} assertions, ${fails.length} failed, poisons ${killed}/${total} killed, ${((Date.now() - t0) / 1000).toFixed(0)}s → ${verdict ? 'PASS' : 'FAIL'}`);
  console.log(`${verdict ? 'PASS' : 'FAIL'} (${asserts} assertions, ${killed}/${total} poisons killed)`);
  process.exit(verdict ? 0 : 1);
})().catch((e) => { console.error(e && e.stack || e); process.exit(1); });
