#!/usr/bin/env node
/**
 * verify-fr-world-3.js: the gate of batch fr-world-3 (French CE2: sciences et technologie, histoire-géographie, EMC, EVAR; Daily
 * Teaching System, 2026-12-22): the 74 native pages of types/_shared/native/fr.world-3.js and the 33 new types G3-118 to G3-150
 * (G3-144, G3-149 and G3-150 have units).
 *
 *   node qa/verify-fr-world-3.js [--seeds=400] [--sweep=2] [--no-render] [--no-poison] [--only=G3-118,...] [--part=1/4] [--show=60]
 *
 *   1  registry  every type loads and prints French; the new ones refuse other languages; title at most 70 characters and used
 *                once in the French strings; three different level instructions; the skill sentence 40-95 characters
 *   2  pages     SEEDS seeds a level, read from the finished page and its page « Pour l'enseignant »: every answer is judged by
 *                qa/_fr-world-3-facts.js (read one by one, apart from the banks); order numbers follow SEQ; the letters stand where
 *                the thing is in the picture (PLACE); tables, graphs, glasses, maps, gears, robots, ballots and blind spots are
 *                worked out from the page by qa/_fr-world-3-calc.js; the key names every answer; the text is whole and French;
 *                copies 1 to 5 differ, the pair has other answer places
 *   3  tells     no answer to write stands in the title or in another part; every place holds the right answer in its share;
 *                « vrai » and « faux » are even
 *   4  render    SWEEP copies of every level through the type's own print check (behind the render slot), the heading unbroken
 *   5  poison    each check must fail on a page made wrong for it, and be quiet on the same page untouched
 */
'use strict';
const path = require('path'), WG = path.join(__dirname, '..');
const { makeRng, instanceSeed } = require(path.join(WG, 'lib', 'rng.js')), { loadType } = require(path.join(WG, 'lib', 'load-types.js'));
const { resolveStrings, withLevelInstruction } = require(path.join(WG, 'i18n', 'strings.js'));
const { NATIVE, NEW } = require(path.join(WG, 'types/_shared/native/_fr-world-3-pages.js')), K = require(path.join(WG, 'types/_shared/native/_fr-world-3-kit.js'));
const { read, norm, low, PICS } = require('./_fr-world-3-read.js'), { FACTS, SEQ, PLACE } = require('./_fr-world-3-facts.js'), { calcul, plusieurs } = require('./_fr-world-3-calc.js');
const args = process.argv.slice(2), opt = (k, d) => { const a = args.find((x) => x.startsWith('--' + k + '=')); return a ? a.slice(k.length + 3) : d; };
const SEEDS = Number(opt('seeds', 400)), SWEEP = Number(opt('sweep', 2)), ONLY = opt('only', '').split(',').filter(Boolean), [PA, PN] = opt('part', '1/1').split('/').map(Number);
const REG = { ...NATIVE, ...NEW }, IDS = Object.keys(REG).filter((x, i) => (!ONLY.length || ONLY.includes(x)) && i % PN === PA - 1);
let pass = 0; const fails = []; const ok = (c, m) => { if (c) pass++; else fails.push(m); return c; };
const unitsOf = (id) => (REG[id].units ? Object.keys(REG[id].units) : [null]);
const build = (t, lv, s, variant = s, unit = null) => t.build({ theme: null, difficulty: lv, locale: 'fr', unit }, { rng: makeRng(instanceSeed({ typeId: t.id, theme: null, unit, difficulty: lv, seedEpoch: 1, variant: s })), variant, seedVariant: s });

/* ---------------------------------------------------------------- one page */
/** an answer that stands in another part on purpose: the child looks it up there (a text or a table) */
const LU = new Set(['G3-123|2']); // its title names both muscles, and the child decides which one contracts
const esc = (x) => x.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), nu = (x) => low(x).replace(/[.,]$/, '');
/** how many cards on the right are the partner: the same words, or (the key shortens a card) the one card with the most of its words */
const tiges = (x) => [...new Set((low(x).match(/[\p{L}\d]{3,}/gu) || []).map((y) => y.slice(0, 4)))];
function partenaire(right, a) {
  const same = right.filter((x) => a.some((y) => nu(x) === nu(y) || low(x).startsWith(low(y) + '.'))).length; if (same) return same;
  const n = right.map((x) => Math.max(...a.map((y) => { const B = tiges(x); return tiges(y).filter((z) => B.includes(z)).length; }))), m = Math.max(...n); return m ? n.filter((x) => x === m).length : 0;
}
function faults(html, extra, unit) {
  const p = read(html, extra), f = new Set(), bad = (m) => f.add(m), id = p.id, $ = p.$, all = p.child + ' ¶ ' + p.teacher, facit = p.parts['Corrigé'] || '', flat = norm(facit), T = FACTS[id + (unit ? ':' + unit : '')] || {};
  if (!REG[id] || !p.lv) { bad('no page'); return { f: [...f], p }; }
  const trou = /undefined|NaN|\[object|\bnull\b|»»|««|\s,|\.\.(?!\.)|\$\{| \.(?!\.)/; if (trou.test(all)) bad('the text has a hole: ' + (all.match(new RegExp('.{0,20}(' + trou.source + ').{0,20}')) || [''])[0]);
  if (/[\u{1F000}-\u{1FFFF}\u2705\u274C]/u.test(all)) bad('an emoji');
  if (/www\.|https?:|\.fr\b|\.com\b|\.org\b/.test(all)) bad('a web address'); if (/[åäÅÄ]|\b(och|inte|Facit)\b/.test(all)) bad('a Swedish word');
  if (/[a-zéèàê]'[a-zéèàêh]/i.test(all)) bad('a straight apostrophe: ' + all.match(/.{0,12}[a-zéèàê]'[a-zéèàêh].{0,8}/i)[0]);
  if (/#4E7F9E/i.test(html)) bad('a religious sign: the figure with the headscarf');
  if (!(p.parts['Comment faire'] || '').trim() || Object.values(p.parts).some((x) => !x.trim())) bad('the page for the teacher is not whole');
  if (p.items.length && !facit) bad('no key'); { const F = facit.replace(/J\.-C\./g, 'JC'), m = F.match(/.{0,20}([.!?][:,;](?!\))|[.] –)/); if (m) bad('two marks beside each other in the key: ' + m[0]); }
  { // every part with a question or lines to write has its own line in the key
    const L = facit.split('\n').filter((x) => x.trim()), un = L.filter((x) => !/^\d\. /.test(x)).length; let u = 0; $('#c [data-w1-part]').each((i, e) => { if (!p.items.some((x) => x.part === i) && p.blocks[i].kind !== 'write') return; const n = $(e).find('.c3-num').first().text().trim(); if (!n) u++; else if (!L.some((x) => x.startsWith(n + '. '))) bad(`the key has no line for part ${n}`); }); if (u > un) bad('the key has no line for a part without a number'); }
  const inKey = (w, what) => { if (w && !low(flat).includes(nu(w))) bad(`the key does not name ${what || w}`); }, line = (s, what) => { if (!low(flat).includes(low(s))) bad(`the key has not the line of ${what}: ${s}`); };
  // the key of a part, letter by letter
  p.blocks.forEach((b, i) => {
    const I = p.items.filter((x) => x.part === i); if (!I.length || I.some((x) => x.multi)) return;
    if (b.kind === 'tf') line(I.map((x, k) => 'abcdefgh'[k] + ' ' + x.key).join(', '), 'the part ' + b.h);
    if (b.kind === 'sort') { const L = [...new Set(I.map((x) => x.key))]; L.forEach((k) => { const m = facit.split('\n').map(low).map((x) => x.match(new RegExp('(?:^|[·.] )' + esc(low(k)) + ' : (.*?)(?= · |$)'))).find(Boolean), seg = m ? m[1].split(', ') : [], mine = I.map((x, n) => (x.key === k ? 'abcdefgh'[n] : null)).filter(Boolean); if (seg.some((x) => /^[a-h]$/.test(x)) ? seg.join() !== mine.join() : seg.length < mine.length) bad(`the key of « ${b.h || 'sort'} » names other cards under ${k}: ${seg.join(', ')}`); }); }
    if (b.kind === 'ask') { const L1 = I.map((x, k) => 'abcdefgh'[k] + ' ' + x.key).join(' · '), L2 = I.map((x, k) => k + 1 + ' ' + x.key).join(' · '); if (I.length === 1) { const n = $($('#c [data-w1-part]').get(i)).find('.c3-num').first().text().trim(), l = facit.split('\n').map(norm).find((x) => x === norm(I[0].key) || x === `${n}. ${norm(I[0].key)}`); if (!l) bad(`the key has not the line of the one question ${n}: ${I[0].key}`); } else if (!low(flat).includes(low(L2))) line(L1, 'the part ' + b.h); else if (I.some((x) => /^[a-h]$/.test(x.mark))) bad('the cards have letters, the key has numbers: ' + b.h); }
    if (I[0].kind === 'gap') line(I.map((x) => x.key).join(' · '), 'the part ' + b.h);
    // a table to tick: the key gives for every row the columns with a cross
    if (b.kind === 'table' && I.every((x) => /^(true|false)$/.test(x.key))) { const rows = {}; I.forEach((x) => (rows[x.t] = rows[x.t] || []).push(x)); for (const [r, L] of Object.entries(rows)) if (!L.some((x) => x.key === 'true')) bad('a row without a cross: ' + r); }
  });
  const titre = norm(REG[id].title) + ' ' + norm(REG[id].ins[p.lv - 1]), KO = (w) => new RegExp('(^|[^\\p{L}\\p{N}])' + esc(low(w)) + '($|[^\\p{L}\\p{N}])', 'u'), nums = {};
  for (const it of p.items) {
    const R = it.opts.filter((o) => o.right).map((o) => o.w), T1 = T[it.kind + '|' + it.h] || {}, at = `${it.h} ${it.q || ''}`.trim();
    if (new Set(it.opts.map((o) => o.w)).size !== it.opts.length) bad('an answer twice: ' + at);
    if (it.multi) {
      const calc = plusieurs(p, it);
      it.opts.forEach((o, i) => { if ((it.key[i] === '1') !== o.right) bad('the marks and the boxes differ: ' + o.w); const t = calc ? calc.includes(o.w) : T1[o.q] === undefined ? null : T1[o.q] === 'oui'; if (t === null) bad('no fact for: ' + it.h + ' ' + o.q); else if (t !== o.right) bad(`wrong: ${o.w} is ${t ? 'right' : 'not right'}`); if (o.right) inKey(/^dessin /.test(o.w) ? o.w.slice(7) : id === 'G3-210' ? (p.lv === 1 ? o.w.split(' → ')[0] : o.w[0]) : o.w); });
      const n = { une: 1, un: 1, deux: 2, trois: 3, quatre: 4, cinq: 5 }[(it.h.match(/[Cc]oche (?:les )?(une|deux|trois|quatre|cinq) (?!des)/) || [])[1]]; if (n && n !== R.length) bad(`${R.length} right, the heading says ${n}`); if (!R.length || R.length === it.opts.length) bad('all or nothing is right: ' + it.h); continue;
    }
    if (it.opts.length) { if (R.length !== 1) bad(`${R.length} right answers: ${at}`); else if (it.key !== R[0]) bad(`the stamp says ${it.key}, the box ${R[0]}: ${at}`); }
    const c = calcul(p, it); if (c !== undefined && c !== it.key) bad(`the page says ${c}: ${at} ${it.key}`);
    if (['order', 'steps'].includes(it.kind) || (it.kind === 'letters' && /^\d$/.test(it.key))) { (nums[it.h] = nums[it.h] || []).push([Number(it.key), it.q, it.t, c !== undefined]); continue; }
    const z = /^([A-H])(?: :|\.) (.+)$/.exec(it.t || ''), L = (it.kind === 'letters' || it.kind === 'art' || it.col === 'lettre') && /^[A-H]$/.test(it.key) ? it.key : ['cell', 'sort'].includes(it.kind) && z && p.marks[z[1]] ? z[1] : '', nom = L === it.key ? it.t : z ? z[2] : '';
    if (L && Object.keys(p.marks).length && c === undefined) {
      const S = PLACE[id] || {}, k = Object.keys(S).find((x) => x === p.lv + '|' + nom), P = k && S[k].filter(Array.isArray), n = (k && S[k].find((x) => !Array.isArray(x))) || 1, m = p.marks[L] || [];
      if (!P) bad('no place known for: ' + nom); else if (m.length !== n) bad(`the letter ${L} stands ${m.length} times in the picture`); else if (!P.some((x) => Math.hypot(m[0][0] - x[0], m[0][1] - x[1]) < 0.014)) bad(`${nom} is not at ${L}`);
      if (L === it.key) { if (!new RegExp('(^|[ .:])' + L + '\\b').test(flat)) bad('the key does not give the letter of ' + nom); continue; }
    }
    if (it.key === '' || it.key === '…') continue;
    if (it.kind === 'cell' && /^(true|false)$/.test(it.key)) { if (it.key === 'true') inKey((it.col || '').split(',')[0].replace(/^(est|a un|un) /, '').replace(/ (au Moyen Âge|aujourd’hui)$/, '').replace(/s$/, '')); } else if (it.kind !== 'match') inKey(id === 'G3-118' && it.kind === 'art' ? 'trait droit et horizontal' : id === 'G3-418' && it.col === 'pourquoi ?' ? 'au Moyen Âge' : it.key);
    if (c !== undefined) continue;
    const k = (it.q || '').replace(/^[A-H](?: :|\.) /, ''), fact = T1[k] === undefined ? T1[it.q] : T1[k]; if (fact === undefined) { bad(`no fact for: ${it.kind} ${it.h} ${k}`); continue; }
    const cut = fact.indexOf('~'), a = (cut < 0 ? fact : fact.slice(0, cut)).split('¦'), W = cut < 0 ? '' : fact.slice(cut + 1); if (!a.includes(it.key)) bad(`wrong: ${k} is ${a.join(' / ')}, not ${it.key}`);
    if (it.kind === 'ask') it.opts.forEach((o) => { if (!a.includes(o.w) && !W.includes(o.w)) bad(`an answer nobody has read: ${k} ${o.w}`); if (a.includes(o.w) && o.w !== it.key) bad(`a second right answer: ${k} ${o.w}`); });
    if (it.kind === 'match') { const right = $(it.el).closest('.w1-body').find('.l2-card').not('[data-c3-item]').get().map((x) => p.tx(x) || '#' + PICS.map((y) => $(x).find(`[${y}]`).first().attr(y)).find(Boolean)), hit = partenaire(right, a); if (right.some((x) => x[0] !== '#') && hit !== 1) bad(`the partner of ${k} stands ${hit} times on the right: ${it.key}`); if (!low(flat).includes(nu(it.key)) && !/image/.test(flat)) bad('the key does not name ' + it.key); }
    // a tell: a sentence elsewhere on the sheet says what the child must write (the word itself and two more words of the question)
    if (it.kind === 'gap' && !/^\d+$/.test(it.key)) { const w = KO(it.key), mots = (x) => new Set((low(x).match(/[\p{L}]{4,}/gu) || []).map((y) => y.slice(0, 5))), here = low(it.t).split(/(?<=[.!?]) /).find((x) => x.includes('___')) || low(it.t), M = [...mots(here)].filter((x) => !mots(it.key).has(x)); for (const x of [titre].concat(p.blocks.filter((b, i) => i !== it.part).flatMap((b) => (b.h + ' . ' + b.text).split(/(?<=[.!?:]) /)))) if (w.test(low(x)) && M.filter((y) => mots(x).has(y)).length >= (M.length > 2 ? 2 : 1) && !LU.has(id + '|' + p.lv)) bad(`tell: « ${it.key} » stands in « ${x.slice(0, 90)} »`); }
  }
  for (const [h, n] of Object.entries(nums)) { const s = n.slice().sort((x, y) => x[0] - y[0]); if (s.some((x, i) => x[0] !== i + 1)) bad('the numbers are not 1 to ' + s.length);
    if (!n.every((x) => x[3]) && !(SEQ[id] || []).some((S) => { const at = s.map((x) => S.indexOf(x[1])); return at.every((x, i) => x >= 0 && (!i || x > at[i - 1])); })) bad('the steps are out of order: ' + s.map((x) => x[1]).join(' > '));
    if (n.every((x, i) => x[0] === i + 1)) bad('the steps already stand in the right order: ' + h); s.forEach((x) => { if (!new RegExp('(^|[·. ] ?)' + x[0] + '( \\S|$)|: ' + x[0] + '\\b').test(flat)) bad('the key does not name number ' + x[0]); }); }
  revue(p, html, extra).forEach(bad);
  const lets = p.items.filter((x) => (x.kind === 'letters' && /^[A-H]$/.test(x.key)) || x.col === 'lettre').map((x) => x.part + x.key); if (new Set(lets).size !== lets.length && id !== 'G3-121') bad('a letter twice');
  return { f: [...f], p };
}
/** what the native review of 22 December 2026 found, as rules for every page and every copy */
const FARCE = /^(dans le frigo|au frigo|la pluie|des films|des frites|à moto|un rêve|un gâteau|un avion|un pilote|des avions|à la boulangerie|est parti en vacances|à la préhistoire|commander une pizza|en criant|l’igloo|igloo|bonbons|billes|le pompier|du sable|des vaches|seulement les plus forts|le plus grand|met des gants de ski|ferme les yeux|toute la vie|à arroser la plage|son cheval|au château de sable|un château de cartes|les nuages|de la lune|69 habitants|seulement regarder|sous la neige|ouvre un livre de cuisine)$/i;
const MASC = [/\bpour tous\b(?! les)/, /(?<!présidente ou )\ble président\b(?! (de|du|ou)\b)/, /(?<!une bonne déléguée(?:,| et| ou) )\bun bon délégué\b/, /\btu es candidat\b/, /\bl’élu\b/, /\bnon,? tu n’es pas obligé\b/, /\bun ami qui\b/, /\bcelui qui (me|t’|te|est|juge|commande)\b/, /\bje me sens seul\b(?! ou)/, /\bt’a aidé\b(?! ou)/, /\bplein d’énergie/, /\bmaman\b/, /\bpapa\b/, /\bà mes parents\b/, /\btu es (fatigué|énervé|perdu)\b(?! ou)/, /\bcomme un historien\b/, /\bun historien\b(?! d)/];
const BORD = (r) => new RegExp(r.source.replace(/\\b/g, '(?:(?<=\\p{L})(?!\\p{L})|(?<!\\p{L})(?=\\p{L}))'), 'u'); // \b does not know é
const DANGER = [/\bsa narine\b/, /\bla narine\b/, /goût(ez|e)[^.]{0,20}(goutte|eau salée)/, /remonter? [^.]{0,30}la mer monte/, /tête (penchée )?en arrière[^.]{0,20}(bon|oui)/, /\brecule\b[^.]*→ (pas sûr|hésite)/, /en passant par la cuisine/];
function revue(p, html, extra) {
  const out = [], $ = p.$, bad = (m) => out.push(m), B = $('#c [data-w1-part]').get(), num = B.map((e) => $(e).find('.c3-num').first().text().trim()), child = low(p.child), tout = child + ' ¶ ' + low(p.teacher);
  const task = B.map((e, i) => p.items.some((x) => x.part === i) || p.blocks[i].kind === 'write' || p.blocks[i].kind === 'draw');
  // every exercise has its number, 1 2 3 …; the letters a b c stand once under a number
  if (task.filter(Boolean).length > 1) { task.forEach((t, i) => { if (t && !num[i]) bad(`an exercise without a number: ${p.blocks[i].h || p.blocks[i].text.slice(0, 60)}`); }); const N = num.filter(Boolean).map(Number); if (N.some((x, i) => x !== i + 1)) bad('the exercises are not numbered 1 2 3: ' + N.join(' ')); }
  B.forEach((e, i) => { const L = p.items.filter((x) => x.part === i && /^[a-h]$/.test(x.mark || '')).map((x) => x.mark); if (new Set(L).size !== L.length) bad('a letter stands twice under one number: ' + L.join(' ')); if (L.length === 1 && p.items.filter((x) => x.part === i).length === 1) bad('one question alone carries a letter'); });
  // the right answer is not always in the same place of one exercise
  B.forEach((e, i) => { const at = p.items.filter((x) => x.part === i && !x.multi && x.opts.length && x.opts.filter((o) => o.right).length === 1).map((x) => x.opts.findIndex((o) => o.right)); if (at.length > 2 && new Set(at).size === 1) bad(`the right answer stands ${at.length} times in place ${at[0] + 1}: ${p.blocks[i].h}`); });
  for (const it of p.items) {
    const R = it.opts.filter((o) => o.right).map((o) => o.w), W = it.opts.filter((o) => !o.right).map((o) => o.w);
    // the item says the word of its own column
    if (it.kind === 'sort' && R[0] && !COL.test(p.id) && new RegExp('(^|[^\\p{L}])' + esc(low(R[0])) + '($|[^\\p{L}])', 'u').test(low(it.t)) && !W.some((w) => low(it.t).includes(low(w)))) bad(`the item says its column: ${it.t} / ${R[0]}`);
    // il or elle: the pronoun shows the answer, or the wrong one is used
    if (!it.multi && R.length === 1 && it.kind === 'ask') { const g = (x) => (/^(il|elle|ils|elles)\b/i.exec(x) || [''])[0].toLowerCase(), a = g(R[0]); if (a && W.some((w) => g(w) && g(w) !== a)) bad(`the pronoun shows the answer: ${it.opts.map((o) => o.w).join(' / ')}`); const s = /^(la|une|le|un) \p{L}+[^.?]*?(…|\?)$/iu.exec(it.q || ''); if (a && s && !/ (que|qui) /.test(it.q) && (/^(la|une)$/i.test(s[1]) ? 'elle' : 'il') !== a) bad(`il or elle: ${it.q} ${R[0]}`); }
    W.forEach((w) => { if (FARCE.test(w) && !SERIEUX.has(`${p.id}|${low(w)}`)) bad('a joke as a wrong choice: ' + w); });
  }
  if (/ils se déplacent[^.]*\. qu’ont-ils/.test(child) || /que fait-il \?/.test(child) && /\bla (cane|grenouille|taupe)\b/.test(child)) bad('il or elle: a pronoun for animals of the other gender');
  // the word bank: the extra word is a word of the subject, never a joke
  { const m = low(child).match(/mots\s:\s(?:\S+\s){0,7}?(chatons?|banane|fourchette|chaussures?|montagnes?|robot|bébé|chat|robinet|four|savon|sourcils|cils|plombier|menu|cahier|jouets|cadeaux|vaches|bateaux|lune|urne|salade|confiture|crème|chapeau|pull|fête|marie|moque|chanter|calendrier|repas|cheval)(?=\s)/); if (m) bad('a joke in the word bank: ' + m[1]); }
  if (/J\.-C(?!\.)/.test(p.teacher || '')) bad('J.-C. without its last full stop');
  if (/[^C][.,]\s*:\s/.test(p.teacher || '') || /[a-zà-ÿ]{3}\.\s+(?:évaporation|fusion|condensation|solidification)(?![a-zà-ÿ])/.test(p.teacher || '')) bad('the key leaves a full stop before its answer');
  MASC.forEach((r) => { const m = tout.match(new RegExp('.{0,24}' + BORD(r).source + '.{0,16}', 'u')); if (m) bad('only the masculine: ' + m[0]); });
  DANGER.forEach((r) => { const m = tout.match(BORD(r)); if (m) bad('a dangerous gesture: ' + m[0]); });
  if (/heron(?!cendre)|\/stork/i.test(html)) bad('the heron of the library is a stork');
  if (p.id === 'G3-607' && p.lv === 3 && /feu est dans la cuisine/.test(child)) { const X = Object.fromEntries((p.child.match(/Légende : ([^.]*)/) || ['', ''])[1].split(' ; ').map((z) => [z.slice(2).trim(), z[0]])), x = (n) => ((p.marks[X[n]] || [[9]])[0] || [9])[0]; if (!(x('la cuisine') < x('la chambre 2') && x('la chambre 2') < x('la porte d’entrée'))) bad('a dangerous gesture: the way out passes the fire'); }
  if (/3018/.test(tout) && !/9 h à 23 h/.test(tout)) bad('the 3018 without its hours');
  if (/esclav/.test(low(p.teacher)) && /1848/.test(tout) && !/1794/.test(tout)) bad('the abolition of 1848 without 1794 and the colonies');
  return out;
}
/** pages whose column is asked for by its own words on purpose (the child reads the word in a longer sentence) */
const COL = /^(G2-757|G3-815|G3-145)$/, SERIEUX = new Set(['G2-744|la pluie']);
/** where the answers sit on a page */
const places = (p) => p.items.map((it) => (it.multi ? it.key : it.opts.length ? it.opts.findIndex((o) => o.right) : ['order', 'steps', 'letters'].includes(it.kind) ? it.key : it.q)).join('|') + p.blocks.map((b) => b.text).join('|').length;

(async () => {
  const t0 = Date.now(), types = {}, fr = require(path.join(WG, 'i18n/strings.fr.json')), titles = {};
  for (const x of Object.values(fr.types || fr)) if (x && x.title) titles[norm(x.title)] = (titles[norm(x.title)] || 0) + 1;
  for (const id of IDS) {
    let t; try { t = loadType(id); } catch (e) { ok(false, `${id} does not load: ${e.message}`); continue; } types[id] = t; if (args.includes('--no-strings')) continue;
    const S = resolveStrings(id, 'fr', t), ins = [1, 2, 3].map((l) => withLevelInstruction(S, id, l, 'fr').instruction), sk = t.skillSentence && t.skillSentence.fr;
    ok(norm(S.title) === norm(K.ty(REG[id].title)) && S.title.length <= 70, `${id} title: ${S.title}`); ok(titles[norm(S.title)] === 1, `${id} title used ${titles[norm(S.title)]} times: ${S.title}`);
    ok(new Set(ins).size === 3 && ins.map(norm).join() === REG[id].ins.map((x) => norm(K.ty(x))).join(), `${id} level instructions: ${ins.join(' | ')}`); ok(sk && sk.full.length >= 40 && sk.full.length <= 95, `${id} skill sentence ${sk && sk.full.length}`);
    ok((t.ageRangeByLocale || {}).fr === '8-10', `${id} age range ${(t.ageRangeByLocale || {}).fr}`);
    if (NEW[id]) { let threw = false; try { t.build({ difficulty: 1, locale: 'de' }, { rng: makeRng('1') }); } catch (e) { threw = true; } ok(threw && t.onlyLocales.includes('fr'), `${id} prints another language`); }
  }
  let pages = 0; const clean = {};
  for (const id of IDS) for (const unit of unitsOf(id)) for (const lv of [1, 2, 3]) {
    if (!types[id]) continue; const seen = {}, pos = {}, sigs = [], at = [], name = `${id}${unit ? ' ' + unit : ''} level ${lv}`; let yes = 0, tfs = 0;
    for (let s = 1; s <= SEEDS; s++) {
      let b; try { b = build(types[id], lv, s, s, unit); } catch (e) { seen['throws: ' + e.message] = s; continue; }
      if (s < 6) { const w = build(types[id], lv, s, s + 5 * lv, unit); if (w.bodyHtml !== b.bodyHtml || w.extraPages[0].bodyHtml !== b.extraPages[0].bodyHtml) seen['the wave numbers its copies through the levels and gets another page'] = s; }
      pages++; const { f, p } = faults(b.bodyHtml, b.extraPages[0].bodyHtml, unit); f.forEach((x) => { seen[x] = seen[x] || s; }); if (s === 1) clean[id + '|' + lv] = clean[id + '|' + lv] || b;
      if (s < 6) { sigs.push(b.bodyHtml + b.extraPages[0].bodyHtml); at.push(places(p)); }
      p.items.forEach((it) => { if (it.multi || !it.opts.length || ['sort', 'prog'].includes(it.kind)) return; const k = it.opts.length, i = it.opts.findIndex((o) => o.right); if (it.kind === 'tf') { tfs++; if (i === 0) yes++; } else (pos[k] = pos[k] || Array(k).fill(0))[i]++; });
    }
    ok(!Object.keys(seen).length, `${name}: ` + Object.entries(seen).slice(0, 6).map(([k, s]) => `${k} (seed ${s})`).join('; '));
    ok(new Set(sigs).size === sigs.length, `${name}: copies 1 to 5 repeat a page`);
    if (at[0] && at[0].split('|').filter((x) => /^\d+$/.test(x)).length > 2) ok(at[0] !== at[1], `${name}: copies 1 and 2 have the same answer places`);
    if (SEEDS >= 200) { for (const [k, a] of Object.entries(pos)) { const n = a.reduce((x, y) => x + y, 0); if (n >= 200) ok(a.every((x) => Math.abs(x / n - 1 / k) < 0.11), `${name}: the right answer sits ${a.map((x) => Math.round((100 * x) / n)).join('/')} %`); } if (tfs >= 200) ok(Math.abs(yes / tfs - 0.5) < 0.11, `${name}: ${Math.round((100 * yes) / tfs)} % are true`); }
  }
  /* render */
  const HEAD = (title, poison) => { const nb = (t) => t.replace(/\u2060/g, '').replace(/[\s\u00A0\u200B\u00AD]+/g, ' ').trim(), els = [...document.querySelectorAll('body *')].filter((e) => nb(e.textContent) === nb(title) && e.getClientRects().length), h = els[els.length - 1]; if (!h) return 'no heading on the page'; if (poison) h.textContent = poison; const W = document.createTreeWalker(h, NodeFilter.SHOW_TEXT); let t; while ((t = W.nextNode())) for (const m of t.data.matchAll(/[^\s\u00A0\u200B]+/g)) { const g = document.createRange(); g.setStart(t, m.index); g.setEnd(t, m.index + m[0].length); if (new Set([...g.getClientRects()].map((q) => Math.round(q.top / 6))).size > 1) return 'the heading breaks inside the word ' + m[0]; } const L = []; const W2 = document.createTreeWalker(h, NodeFilter.SHOW_TEXT); let u; while ((u = W2.nextNode())) for (const m of u.data.matchAll(/[^\s\u00A0\u200B]/g)) { const g = document.createRange(); g.setStart(u, m.index); g.setEnd(u, m.index + 1); L.push([m[0], Math.round(g.getBoundingClientRect().top / 6)]); } for (let i = 1; i < L.length; i++) if (/[?:!;»]/.test(L[i][0]) && L[i][1] !== L[i - 1][1]) return 'the heading breaks before « ' + L[i][0] + ' »'; return ''; };
  let shots = 0; if (!args.includes('--no-render')) {
    const puppeteer = require('puppeteer'), fs = require('fs'), { renderInstance } = require(path.join(WG, 'render', 'render-instance.js')), OUT = fs.mkdtempSync(path.join(require('os').tmpdir(), 'frw3-')), browser = await puppeteer.launch({ headless: 'new' }), page = await browser.newPage(); let tried = false;
    try { for (const id of IDS) for (const unit of unitsOf(id)) for (const lv of [1, 2, 3]) for (let s = 1; s <= SWEEP; s++) { const S = resolveStrings(id, 'fr', types[id]), w = withLevelInstruction(S, id, lv, 'fr'), tk = unit ? types[id].unitAxis.tokens(unit) : {}, fill = (x) => String(x).replace(/\{(\w+)\}/g, (m, k) => tk[k] || m), title = fill(w.title); try { const r = await renderInstance({ type: types[id], theme: null, unit, difficulty: lv, locale: 'fr', strings: { title, instruction: fill(w.instruction), ...(w.printTitle ? { printTitle: fill(w.printTitle) } : {}), source: 'locale' }, variant: s, page, outDir: OUT, baseName: 'x' }); shots++; const bad = [].concat(r.qa.lints || [], r.qa.verify || [], (await page.evaluate(HEAD, title)) || []); if (!tried && !args.includes('--no-poison')) { tried = true; ok(/breaks inside/.test(await page.evaluate(HEAD, title, 'les\u00A0articulations\u00A0du\u00A0corps\u00A0humain\u00A0et\u00A0ses\u00A0mouvements\u00A0quotidiens')), 'poison heading: a broken word is not found'); } ok(!bad.length, `render ${id} ${unit || ''} level ${lv} copy ${s}: ${bad.slice(0, 3).map((x) => (typeof x === 'string' ? x : JSON.stringify(x))).join('; ')}`); } catch (e) { ok(false, `render ${id} ${unit || ''} level ${lv} copy ${s}: ${e.message}`); } }
    } finally { await browser.close(); fs.rmSync(OUT, { recursive: true, force: true }); }
  }
  /* poison */
  let poisons = 0; if (!args.includes('--no-poison') && !ONLY.length && PN === 1) await require('./_fr-world-3-poison.js')({ clean, faults, ok, count: () => { poisons++; }, unitOf: (id) => unitsOf(id)[0] });
  if (args.includes('--poison-only')) { /* run with --seeds=1 --no-render */ }
  /* no word and no rhythm tells the answer in the rows of statements (qa/_vf-words.js, 23 December 2026): signal words and careful words stand as often in true as in false ones */
  if (PN === 1 || ONLY.length) { const v = require('./_vf-words.js').gate('wave-yqd-fr', { only: ONLY, poison: !args.includes('--no-poison') }); ok(true); v.faults.forEach((x) => ok(false, x)); v.poisons.forEach(([name, found]) => { poisons++; ok(found, 'poison: not found: ' + name); }); }
  console.log(`verify-fr-world-3: ${pass} passed, ${fails.length} failed | ${IDS.length} types, ${pages} pages read, ${shots} rendered, ${poisons} poisons | ${Math.round((Date.now() - t0) / 1000)} s`);
  fails.slice(0, Number(opt('show', 60))).forEach((f) => console.log('  FAIL ' + f.slice(0, 700))); process.exit(fails.length ? 1 : 0);
})();
