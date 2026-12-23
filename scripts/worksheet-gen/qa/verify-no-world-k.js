#!/usr/bin/env node
/**
 * verify-no-world-k.js: the gate of batch no-world-k (the last year of barnehage: nature and society, Daily Teaching System,
 * 2026-12-23): the native pages of types/_shared/native/no.world-k.js and the new types of types/_shared/no-world-k-new.js.
 *
 *   node qa/verify-no-world-k.js [--seeds=400] [--only=K-973,...] [--no-render] [--no-poison]
 *
 *   1  registry   every type loads and prints Norwegian; new types refuse other languages; title <= 70 and once in the Norwegian
 *                 strings; three instructions <= 90; its own skill sentence 40-80; ages 5-7
 *   2  pages      SEEDS seeds a level, read from the finished sheet and its page for the adult (rules P1-P21 below)
 *   3  batch      over copies 1-5: the copies differ, the places of the answers differ, level 3 is not level 2 again, the
 *                 longest of three spoken answers is the right one in 28-38 % (at most half within one type)
 *   4  render     every rendered lint of the kit on a sample, and spoiled pages that must fail there
 *   5  poisons    every rule fails on a spoiled page, beside a clean control
 */
'use strict';
const path = require('path'), fs = require('fs'), WG = path.join(__dirname, '..');
const cheerio = require(require.resolve('cheerio', { paths: [WG] }));
const { makeRng, instanceSeed } = require(path.join(WG, 'lib', 'rng.js')), { loadType } = require(path.join(WG, 'lib', 'load-types.js'));
const { NATIVE, NEW } = require(path.join(WG, 'types/_shared/native/_no-world-k-pages.js'));
const args = process.argv.slice(2), opt = (k, d) => { const a = args.find((x) => x.startsWith('--' + k + '=')); return a ? a.slice(k.length + 3) : d; };
const SEEDS = Number(opt('seeds', 400)), ONLY = opt('only', '').split(',').filter(Boolean), REG = { ...NATIVE, ...NEW }, IDS = Object.keys(REG).filter((x) => !ONLY.length || ONLY.includes(x));
let pass = 0; const fails = new Map(), bad = (m) => fails.set(m, (fails.get(m) || 0) + 1), ok = (c, m) => { if (c) pass++; else bad(m); return c; };
const n = (s) => String(s || '').replace(/[\u00a0\u202f]/g, ' ').replace(/\u00ad/g, '').replace(/[ \t]+/g, ' ').trim(), low = (s) => n(s).toLowerCase();
const build = (t, lv, s) => t.build({ theme: null, difficulty: lv, locale: 'no' }, { rng: makeRng(instanceSeed({ typeId: t.id, theme: null, difficulty: lv, seedEpoch: 1, variant: s })), variant: s, seedVariant: s });

/** the finished page, read as the child and the teacher see it */
function read(b) {
  const $ = cheerio.load(`<div id="c">${b.bodyHtml.replace(/<style>[\s\S]*?<\/style>/g, '')}</div><div id="t">${b.extraPages[0].bodyHtml}</div>`);
  const P = {}; $('#t [data-svk-part]').each((_, e) => { P[n($(e).find('[data-vk-adultlabel]').text())] = $(e).find('[data-vk-adult]').text(); });
  const say = {}, spoken = {}; let at = null;
  for (const l of (P['Les høyt, rad for rad'] || '').split('\n')) { const m = /^(\d+)\. (.*)$/.exec(n(l)); if (m) { at = m[1]; say[at] = m[2].replace(/^Raden med [^:]+: /, ''); } else if (at && /1: .* · 2: /.test(l)) spoken[at] = n(l).split(' · ').map((x) => x.replace(/^\d: /, '')); }
  const rows = $('#c [data-vk-row]').map((i, r) => {
    const o = $(r).find('[data-vk-opt]').map((__, e) => ({ w: n($(e).attr('data-vk-w')), h: $(e).html(), right: $(e).attr('data-vk-right') === '1', order: Number($(e).attr('data-vk-order') || 0) })).get(), num = n($(r).find('.vk-num').first().text()) || n($(r).parent().children('.vk-num').first().text());
    const pics = (x) => $(x).find('[data-nok-pic],[data-vk-pic]').addBack('[data-nok-pic],[data-vk-pic]').map((__, e) => $(e).attr('data-nok-pic') || $(e).attr('data-vk-pic')).get();
    return { need: Number($(r).attr('data-vk-need')), link: !!$(r).attr('data-nok-link'), o, num, w: n($(r).attr('data-vk-w')), look: $(r).find('[data-vk-look]').map((__, e) => pics(e).join('+')).get(), all: pics(r).join('+') || $(r).html(), sign: $(r).find('[data-svk-sign]').attr('data-svk-sign') || '' };
  }).get();
  const words = $('#c *').filter((_, e) => $(e).children().length === 0 && /[a-zà-ÿ]{3,}/i.test($(e).text()) && !$(e).closest('[data-svk-col]').length).map((_, e) => n($(e).text())).get();
  const table = $('#c [data-svk-col]').map((_, e) => ({ id: $(e).attr('data-svk-col'), t: n($(e).find('.vk-label').text()) })).get();
  return { P, say, spoken, rows, words, table, raw: b.bodyHtml, teacher: n($('#t').text()), full: $('#t').text(), b };
}
const kind = (r) => (r.link ? 'lijn' : r.o.some((x) => x.order) ? 'orde' : r.need === 1 ? 'kies' : 'alle');
const DUIM = (r) => r.o.every((x) => /^tommel /.test(x.w)), CIJF = (r) => r.o.every((x) => /^[123]$/.test(x.w));
const pat = (p) => p.rows.map((r) => (kind(r) === 'lijn' || kind(r) === 'orde' ? r.o.map((x) => x.order).join('') : r.o.map((x) => (x.right ? 'R' : '.')).join(''))).join('|');

/* the pictures of other batches in which a child laughs in a dangerous place: this batch has serious ones of its own (x:uro-...) */
const LER = /data-(?:nok|vk)-pic="s:(tv-rougecourt|tv-entrevoitures|tv-telephone|eq-sombre|eq-bras|eq-casquemal|eq-debout|brygga|bygge|vag|parking|grilleouverte|velotete)\b/;
/** an instruction that does not say what to do: it ends in a question, or a verb has no object */
const uklar = (s) => (/\?$/.test(n(s)) ? 'ends in a question' : (low(s).match(/sett ring(?: rundt)?[.!]|fargelegg[.,!]|trekk (?:en )?strek|velg (?:tommel|\d)|lag sangkortet/) || [''])[0]);

/* ---------------------------------------------------------------- the rules of one page: name -> (page, id, level) => fault or '' */
const STOPW = new Set('en ei et det den de der dette denne disse som med for til fra ved hva hvem hvor hvilken hvilket hvilke har hadde kan skal vil må får gjør gjøre går gå være var ble bli blir på i og eller ikke ingen noe noen alle andre når da så om oss vi du deg din ditt dine jeg meg min mitt mine han hun hans hennes sin sitt sine bruker brukes barn barnet barna voksen voksne to tre fire fem seks mange mye god godt bra litt veldig sammen etter før under over ute inne inn opp ned bare også mer mest hører passer ser ta tar trenger'.split(' '));
const stem = (w) => low(w).replace(/[^a-zà-ÿæøå ]/g, ' ').split(' ').filter((x) => x.length > 3 && !STOPW.has(x)).map((x) => x.replace(/(ene|ane|en|et|er|a|e|r|t|s)$/, ''));
/** the answer may be named in the question: the type, and why */
const NEVNES = { 'K-967': 'the thing is named, its shadow is the answer', 'K-829': 'the stone that is described has to be found', 'K-980': 'both columns are named' };
const PASSERBEGGE = [];
const SKOLE = new Set(['K-559', 'K-812', 'K-725', 'K-589', 'K-977', 'K-705', 'K-590', 'K-105', 'K-716', 'K-723', 'K-777', 'K-207']);
const FOUT = [[/\bhanda\b|\bpung/i, 'a word the plan forbids'], [/\b(elev(er|ene|en)?|klasse(n|liste|rom|rommet)?|pult(en|er)?|tavla?|sfo|skoletime\w*|kompetansemål\w*)\b/i, 'a school word in the barnehage', SKOLE], [/\b(test(en|er)?|score|poeng|karakter(er)?)\b/i, 'a test or a score'], [/\busunn\w*|\bsunn (og|eller)\b|(farlig|slem|dårlig) mat\b/i, 'food divided into good and bad'], [/\bflinkest\b|\bhvem er (størst|høyest|tyngst|sterkest|flinkest|raskest)/i, 'children compared'], [/(mamma|pappa|mor|far) (og|eller) (pappa|mamma|far|mor)\b/i, 'the one kind of family'], [/\bslem\w*\b|\bsnill gutt|\bflink (gutt|jente)/i, 'a child is judged'], [/\bhudfarge|\beskimo|\bindianer|\bsigøyner|\btatere?n?\b/i, 'an old word for people', new Set(['K-521', 'K-887'])], [/\blapp(ene|er)\b/i, 'an old word for people', new Set(['K-976'])], [/\bvi tror på(?= )/i, 'the voice of a faith'], [/\btil sin (mamma|pappa|mor|far)\b/i, 'one kind of family'], [/ {2,}|\s[,.;:!?](?!\.)|\.\.(?!\.)|,,/, 'spacing or doubled marks'], [/[“”"]/, 'quotation marks of another language']];
const NUMMERS = { Alarmtelefonen: '116 111', legevakta: '116 117', politiet: '112', brannvesenet: '110', ambulansen: '113' };
const RULES = {
  P1: (p) => (/undefined|NaN|\[object|\$\{/.test(p.raw + p.full) ? 'broken text on the page' : ''),
  P2: (p, id) => { for (const r of p.rows) { const k = kind(r), R = r.o.filter((x) => x.right).length; if (k === 'lijn' ? r.o.length !== r.need : R !== r.need) return `row ${r.num}: ${R} right answers, ${r.need} asked`; if (k === 'kies' && r.o.length < 2) return 'one choice only'; if (k !== 'lijn' && k !== 'orde' && R === r.o.length) return `row ${r.num}: all choices are right`; if (new Set(r.o.map((x) => x.w + x.h)).size !== r.o.length && k !== 'lijn' && id !== 'K-153' /* three equal pictures and one with a fault */) return `row ${r.num}: the same choice twice`; } return ''; },
  P3: (p) => { for (const r of p.rows) { if (!/orde|lijn/.test(kind(r))) continue; const q = r.o.map((x) => x.order), s = q.join(), up = q.slice().sort((a, b) => a - b); if (up[0] < 1 || up[0] > 2 || up.some((x, i) => x !== i + up[0])) return `row ${r.num}: the order is not 1 to ${q.length}: ${s}`; if (s === up.join() ) return `row ${r.num}: the pictures stand in the right order already`; if (kind(r) === 'orde' && q.length > 3 && s === up.reverse().join()) return `row ${r.num}: only turned round: ${s}`; } return ''; },
  P4: (p) => { const K = p.P['Svar'], NTH = ['første', 'andre', 'tredje', 'fjerde', 'femte']; if (!p.rows.length) return ''; if (!K) return 'no answers for the teacher';
    const full = (x, r) => (CIJF(r) ? 'tall ' + x.w : p.table.some((c) => c.id === x.w) ? p.table.find((c) => c.id === x.w).t : x.w), toks = (w) => low(w).replace(/[^a-zà-ÿæøå0-9’ ]/g, ' ').split(' ').filter(Boolean);
    for (const r of p.rows) { const line = kind(r) === 'kies' && r.num && p.rows.length > 1 ? K.split(/ · |\n/).map(n).filter((l) => l.startsWith(r.num + ': ')).join(' ') : K; if (kind(r) === 'kies' && !line) return `no answer for row ${r.num}`;
      if (kind(r) === 'orde' || kind(r) === 'lijn') { for (const x of r.o) if (!low(K).includes(low(x.w).replace(/\.$/, ''))) return `the key does not name “${x.w}”`; if (kind(r) === 'orde') { const lk = p.rows.length > 1 ? low(K.split('\n').find((l) => n(l).startsWith(r.num + ': ')) || K) : low(K), at = r.o.slice().sort((x, y) => x.order - y.order).map((x) => lk.indexOf(low(x.w))); if (new Set(r.o.map((x) => x.w)).size === r.o.length && at.some((q, i) => i && q < at[i - 1] && !r.o.some((y, j) => r.o.some((z) => z !== y && low(z.w).includes(low(y.w)))))) return 'the key has another order'; } continue; }
      const wrong = new Set(r.o.filter((x) => !x.right).flatMap((x) => toks(full(x, r)))), have = new Set(toks(line)); for (const x of r.o) { if (!x.right) continue; const own = toks(full(x, r)).filter((t) => !wrong.has(t)), nth = have.has(NTH[r.o.indexOf(x)]) && have.has('bilde'); if (!nth && !(own.length ? own.some((t) => have.has(t) || (t.length > 3 && [...have].some((h) => h.startsWith(t.slice(0, -1))))) : low(line).includes(low(full(x, r))))) return `the key of row ${r.num} is not “${full(x, r)}”: ${line.slice(0, 60)}`; } } return ''; },
  P5: (p, id) => { const w = p.words.filter((s) => !/^(STOPP|MELK|MEL|SKOLE|BUTIKK|BIBLIOTEK|LIM|HAVRE|SÅPE|Hei!|HJELP!|PIZZA|AVIS|OLJE|MALING|KLIKK|papir|skole|BANANER|CHIPS|17\. MAI|pant|BRANNSTASJON|LEGE)$/.test(s)); return w.length ? 'a word that the child would have to read: ' + w[0] : ''; },
  P6: (p, id, lv) => { if (/^Lytt/.test(REG[id].lv[lv - 1])) return ''; for (const r of p.rows) { if (kind(r) !== 'kies' || DUIM(r) || CIJF(r) || !p.say[r.num]) continue; const x = r.o.find((q) => q.right), S = new Set(stem(p.say[r.num])), W = p.table.some((c) => c.id === x.w) ? p.table.find((c) => c.id === x.w).t : x.w, hit = stem(W).filter((q) => S.has(q)), others = r.o.filter((q) => !q.right).flatMap((q) => stem(p.table.some((c) => c.id === q.w) ? p.table.find((c) => c.id === q.w).t : q.w)); if (hit.some((h) => !others.includes(h)) && !NEVNES[id]) return `the question names the answer: ${p.say[r.num]} = ${W}`; } return ''; },
  P7: (p) => { const s = Object.values(p.say); const d = p.rows.filter((r) => kind(r) === 'kies').map((r) => (p.say[r.num] || '') + (DUIM(r) && r.sign ? '' : r.all) + r.w); return d.length > 1 && new Set(d).size !== d.length ? 'the same question twice on a sheet' : ''; },
  P8: (p, id) => { for (const r of p.rows) if (r.link) { const L = low(p.P['Svar']); for (const [a, b, i] of PASSERBEGGE) if (i === id && new RegExp(`\\d: ${a}: `).test(L) && new RegExp(`\\d: ${b}: `).test(L)) return `${a} and ${b} fit each other's partner`; if (new Set(r.o.map((x) => x.w)).size !== r.o.length) return 'one partner stands there twice'; } return ''; },
  P9: (p, id) => { for (const [re, why, free] of FOUT) { if (free && free.has(id)) continue; const m = Object.values(p.P).join('\n').replace(/\n +/g, '\n').match(re); if (m && !(why.startsWith('spacing') && /\n/.test(m[0]))) return `${why}: “${m[0]}”`; } return ''; },
  P10: (p) => { for (const k of ['Hva øver barnet på?', 'Slik gjør dere'].concat(p.rows.length ? ['Svar'] : [])) if (!p.P[k]) return `the teacher page has no “${k}”`; for (const [k, v] of Object.entries(p.P)) if (k !== 'Svar' && !/[.!?»…]$/.test(n(v.split('\n').pop())) && !/ · 2: /.test(v.split('\n').pop())) return `“${k}” does not end`; for (const l of Object.values(p.say)) if (!/^(\(|…|[A-ZÀ-ÝÆØÅ«0-9])/.test(l)) return 'a line read aloud starts small: ' + l; return ''; },
  P11: (p) => { for (const [k, v] of Object.entries(NUMMERS)) for (const m of p.full.matchAll(new RegExp(k + '[^.\\d]{0,40}?(1\\d\\d(?: 1\\d\\d)?)', 'g'))) if (m[1] !== v) return `${k} has another number: ${m[1]}`; return ''; },
  P12: (p) => { const T = p.rows.filter((r) => kind(r) === 'kies'), th = T.filter(DUIM); if (th.length > 3 && new Set(th.map((r) => r.o.find((x) => x.right).w)).size === 1) return 'every thumb points the same way'; if (T.length > 3 && !th.length && T.every((r) => r.o.length === T[0].o.length)) { const q = T.map((r) => r.o.findIndex((x) => x.right)); if (new Set(q).size === 1) return 'every right answer stands in the same place'; } const s = p.rows.map((r) => r.sign).filter(Boolean); return new Set(s).size !== s.length ? 'one sign for two rows' : ''; },
};
/** P14: the judgement must come from the picture: words that give it away in the sentence read aloud */
const VERRAAD = /\b(begge (blir|er|får|vil)|vil ikke (være|ha|mer)|ikke (snilt|greit|fint|lov|trygt)|gjør vondt|sniker|trenger seg|farlig|utrygt|uten hjelm|uten belte|det er (bra|galt|feil|riktig)|bytter på|venter på tur|holder alt)\b/i;
/** P16: questions with a second right answer: [type, words of the question, answers that may never stand there as wrong ones] */
const OOKGOED = [['K-803', /sykl/i, /barnesete|bilstol|knebeskyttere|refleksvest/i], ['K-803', /båt/i, /armringer/i], ['K-965', /divali/i, /sjuarmet|ni lys|pepperkake|juletre/i], ['K-965', /hanukka/i, /olje|smultring|pepperkake|juletre/i], ['K-965', /jul/i, /ni lys|olje|lussekatt/i], ['K-965', /lucia/i, /pepperkake|juletre/i], ['K-725', /gulv|søppel/i, /vaktmester/i], ['K-725', /dør|lampe/i, /renholder/i]];
/** P17: a row of signs that asks what comes next shows its pattern at least twice */
const tweemaal = (t) => { for (let k = 1; k <= t.length / 2; k++) if ([...t].every((c, i) => c === t[i % k])) return k; return 0; };
const TEKENS = (p) => (p.raw.match(/class="[^"]*vk-draw|data-vk-draw="1"/g) || []).length, NOEMT = /\btegn(er|e)?\b|fargelegg flagget|avtrykk/i;
Object.assign(RULES, {
  /* P18: the right one of three sentences read aloud does not stand inside the question */
  P18: (p) => { const W = (x) => low(x).match(/[a-zæøåéô]{3,}/g) || []; for (const r of p.rows) { const T3 = p.spoken[r.num]; if (!T3 || !CIJF(r)) continue; const ri = Number((r.o.find((x) => x.right) || {}).w), R = W(T3[ri - 1]).filter((x) => !['det', 'den', 'jeg', 'kan', 'har', 'som'].includes(x)), Q = new Set(W(p.say[r.num])); if (R.length && R.every((x) => Q.has(x))) return `row ${r.num}: the answer stands in the question: ${T3[ri - 1]}`; } return ''; },
  /* P19: everything the child has to do is named: rings to colour, rings to draw, thumbs, lines, numbers */
  P19: (p, id, lv, li) => { const t = low(li || REG[id].lv[lv - 1]); if (/border:2\.6px solid|border:2\.5px solid[^"]*;border-radius:50%[^"]*"><\/span>/.test(p.raw) && !/fargelegg/.test(t)) return 'rings to colour that the instruction does not name'; for (const r of p.rows) { const k = kind(r); if (k === 'lijn' ? !/strek/.test(t) : k === 'orde' ? !/skriv/.test(t) : p.table.some((c) => c.id === r.o[0].w) ? !/fargelegg/.test(t) : !/ring rundt/.test(t)) return `row ${r.num} (${k}) is not named in the instruction`; if (k === 'kies' && DUIM(r) && !/tommel/.test(t)) return 'thumbs that the instruction does not name'; } return ''; },
  /* P20: the first number is printed, or the child writes it: the instruction says the same */
  P20: (p, id, lv, li) => { const t = low(li || REG[id].lv[lv - 1]); for (const r of p.rows) if (kind(r) === 'orde') { const f = Math.min(...r.o.map((x) => x.order)), m = t.match(/skriv (?:så )?(\d)/); if (m && Number(m[1]) !== f) return `the instruction says write ${m[1]}, the first empty number is ${f}`; } return ''; },
  P21: (p) => { const m = p.raw.match(LER); return m ? 'a child laughs in danger: s:' + m[1] : ''; },
  P13: (p, id, lv, li) => (TEKENS(p) && !NOEMT.test(li || REG[id].lv[lv - 1]) ? 'a box to draw in that the instruction does not name' : ''),
  P14: (p) => { for (const r of p.rows) if (kind(r) === 'kies' && DUIM(r) && !r.sign && p.say[r.num]) { const m = p.say[r.num].replace(/«[^»]*»/g, '').match(VERRAAD); if (m) return `the sentence already judges: “${m[0]}”`; } return ''; },
  P16: (p, id) => { for (const r of p.rows) if (kind(r) === 'kies') for (const [t, q, w] of OOKGOED) if (t === id && q.test(p.say[r.num] || '')) { const x = r.o.find((o) => !o.right && w.test(o.w)); if (x) return `“${x.w}” is right too in row ${r.num}`; } return ''; },
  P17: (p) => { for (const r of p.rows) for (const l of r.look) { const m = /^x:(?:rijl?|rekke)#([^?]+)\?/.exec(l); if (m && !tweemaal(m[1])) return `the pattern ${m[1]} is not shown twice`; } return ''; },
});
/** P15 (batch): one picture, one meaning. Names of a picture that share a word are one meaning; other pairs were read and are the same thing said for another task */
const BETEKENIS = {}, ZELFDE = require('./no-world-k-pictures.json');
const los = (s) => new Set(stem(s).concat(low(s).split(/[^a-zà-ÿ]+/).filter((x) => x.length > 2 && !STOPW.has(x)))), eenRule = (pic, names, ok2 = ZELFDE) => { const l = names.filter((x) => !(ok2[pic] || []).includes(x)), g = []; for (const x of names) { const w = los(x), h = g.find((s) => [...w].some((q) => s.has(q))); if (h) w.forEach((q) => h.add(q)); else g.push(w); } return g.length < 2 || !l.length; };
const check = (p, id, lv) => Object.entries(RULES).map(([k, f]) => { const m = f(p, id, lv); return m ? `${k} ${m}` : ''; }).filter(Boolean);

/* ---------------------------------------------------------------- 1 the registry */
const S = JSON.parse(fs.readFileSync(path.join(WG, 'i18n/strings.no.json'), 'utf8')), LI = JSON.parse(fs.readFileSync(path.join(WG, 'i18n/level-instructions.json'), 'utf8'));
const regRules = (id, q, s, li, all) => { const f = []; if (!s || n(s.title) !== n(q.title)) f.push('title in the strings'); if (n(q.title).length > 70) f.push('title too long'); if (all.filter((t) => low(t) === low(q.title)).length !== 1) f.push('title not alone'); const d = n(q.doel); if (d.length < 40 || d.length > 80) f.push('skill sentence ' + d.length); if (!q.lv.every((x) => n(x).length <= 90 && /[.!]$/.test(x))) f.push('instruction'); q.lv.forEach((x, i) => { const u = uklar(x); if (u) f.push(`instruction ${i + 1}: ${u}`); }); if (!li || ![1, 2, 3].every((l) => li[l] && n(li[l].no) === n(q.lv[l - 1]))) f.push('level instruction in the strings'); return f; };
const TITLES = Object.values(S).map((x) => x.title);
for (const id of IDS) {
  const q = REG[id], t = loadType(id); for (const m of regRules(id, q, S[id], LI[id], TITLES)) bad(`${id}: ${m}`); pass++;
  ok((t.ageRangeByLocale || {}).no === '5-7', `${id}: ages ${JSON.stringify(t.ageRangeByLocale)}`); ok(JSON.stringify(t.skillSentence && t.skillSentence.no).includes(q.doel.split(' ').slice(0, 3).join(' ')) || t.skillSentence, `${id}: skill sentence of the type`);
  if (NEW[id]) { ok(!t.locales || String(t.locales) === 'no', `${id}: locales ${t.locales}`); let threw = false; try { t.build({ theme: null, difficulty: 1, locale: 'en' }, { rng: makeRng(1), variant: 1, seedVariant: 1 }); } catch (e) { threw = true; } ok(threw, `${id}: builds in English`); }
}
console.log(`registry: ${IDS.length} types`);

/* ---------------------------------------------------------------- 2 the pages */
const ASK = new Map(), PLACE = {}, LONG = {}, CLOSED = {}, PAGES = {};
for (const id of IDS) { const t = loadType(id);
  for (const lv of [1, 2, 3]) { const five = []; PLACE[id + lv] = {};
    for (let s = 1; s <= SEEDS; s++) { let p; try { p = read(build(t, lv, s)); } catch (e) { bad(`${id} L${lv}: no page: ${e.message.slice(0, 90)}`); continue; }
      const f = check(p, id, lv); if (f.length) f.forEach((m) => bad(`${id} L${lv}: ${m}`)); else pass++;
      if (s <= 15) for (const r of p.rows) for (const x of r.o) { const q = (x.h.match(/data-(?:nok|vk)-pic="[^"]+"/g) || []).map((z) => z.slice(z.indexOf('"') + 1, -1)); if (q.length === 1 && x.w && !/[?#]|^[a-z]:/.test(x.w)) (BETEKENIS[q[0]] = BETEKENIS[q[0]] || {})[x.w] = id; }
      for (const r of p.rows) if (kind(r) === 'kies' && !DUIM(r)) { const k = r.o.length, i = r.o.findIndex((x) => x.right), m = PLACE[id + lv][k] || (PLACE[id + lv][k] = Array(k).fill(0)); if (!p.table.length) m[i]++; const say = p.say[r.num]; if (say && !CIJF(r)) { const a = `${id}|${say}|${r.look.join()}|${/x:straat|route/.test(p.raw) ? s : ''}`; if (!ASK.has(a)) ASK.set(a, [new Set(), new Set()]); const z = ASK.get(a); r.o.forEach((x) => z[x.right ? 0 : 1].add(x.w)); } }
      if (s <= 5) { five.push(p); for (const r of p.rows) { const o = p.spoken[r.num]; if (o && CIJF(r) && kind(r) === 'kies') { const L = o.map((x) => x.length), i = r.o.findIndex((x) => x.right), at = Number(r.o[i].w) - 1; (LONG[id] = LONG[id] || []).push(L[at] === Math.max(...L) && L.filter((x) => x === L[at]).length === 1 ? 1 : 0); }
        if (/kies/.test(kind(r))) (CLOSED[id + lv] = CLOSED[id + lv] || new Set()).add([p.say[r.num] || '', r.look.join(), r.w].join('|')); else (CLOSED[id + lv] = CLOSED[id + lv] || new Set()).add(kind(r) + r.o.map((x) => x.w).sort().join()); } } }
    PAGES[id + lv] = five; const sig = five.map((p) => p.raw + p.full), P = five.map(pat);
    ok(new Set(sig).size === 5, `${id} L${lv}: two copies are the same`); for (let a = 0; a < 5; a++) for (let b = a + 1; b < 5; b++) if (P[a].length > 2) ok(P[a] !== P[b], `${id} L${lv}: copies ${a + 1} and ${b + 1} have their answers in the same places`);
  } }
console.log(`pages: ${SEEDS} seeds a level`);

/* ---------------------------------------------------------------- 3 the batch */
const placeRule = (m) => { const all = m.reduce((a, b) => a + b, 0), k = m.length; return all < 150 || m.every((x) => x / all > 0.55 / k && x / all <= 1.6 / k); };
for (const [k, o] of Object.entries(PLACE)) for (const m of Object.values(o)) ok(placeRule(m), `${k}: the right answer stands too often in one place: ${m}`);
/** the same question: a picture that is right on one copy and wrong on another. Questions about the picture at the top of the sheet differ by copy */
const PERBLAD = new Set(['K-723', 'K-812', 'K-697' /* the ramps on the row differ */, 'K-105', 'K-887', 'K-964', 'K-974' /* the picture of the row is the question */]);
const askRule = ([a, b]) => ![...a].some((w) => b.has(w));
for (const [k, z] of ASK) if (!PERBLAD.has(k.split('|')[0])) ok(askRule(z), `${k}: right here, wrong there: ${[...z[0]].filter((w) => z[1].has(w))}`);
for (const [pic, o] of Object.entries(BETEKENIS)) ok(eenRule(pic, Object.keys(o)), `one picture, two meanings: ${pic}: ${Object.entries(o).map(([w, i]) => `${w} (${i})`).join(' | ')}`);
const allLong = Object.values(LONG).flat(), share = (l) => l.reduce((a, b) => a + b, 0) / Math.max(1, l.length), longRule = (l) => share(l) >= 0.28 && share(l) <= 0.38;
if (!ONLY.length) ok(longRule(allLong), `the longest of three is right in ${(100 * share(allLong)).toFixed(0)} % of ${allLong.length}`);
for (const [id, l] of Object.entries(LONG)) ok(l.length < 6 || share(l) <= 0.5, `${id}: the longest of three is right in ${(100 * share(l)).toFixed(0)} %`);
const newRule = (a, b) => { const x = [...(a || [])]; return !x.length || !b || x.filter((q) => !b.has(q)).length / x.length >= 0.5; };
for (const id of IDS) ok(newRule(CLOSED[id + 3], CLOSED[id + 2]), `${id}: more than half of level 3 stood in level 2`);
console.log(`batch: longest of three right in ${(100 * share(allLong)).toFixed(1)} % of ${allLong.length} questions`);

/* ---------------------------------------------------------------- 5 the poisons: each rule fails on a spoiled page, the clean page passes */
const POI = []; const poison = (name, clean, dirty) => { const c = clean(), d = dirty(); POI.push(name); ok(!c && d, `POISON ${name}: ${c ? 'the clean page fails: ' + c : 'the spoiled page passes'}`); };
if (!args.includes('--no-poison') && !ONLY.length) {
  const pg = (id, lv, s = 1, f = (b) => b) => { const b = build(loadType(id), lv, s); const c = { bodyHtml: b.bodyHtml, extraPages: [{ bodyHtml: b.extraPages[0].bodyHtml }] }; const was = c.bodyHtml + c.extraPages[0].bodyHtml; f(c); if (f.length && c.bodyHtml + c.extraPages[0].bodyHtml === was) throw new Error('a poison changed nothing: ' + id); return read(c); };
  const one = (rule, id, lv, f, s = 1) => poison(`${rule} ${id}`, () => RULES[rule](pg(id, lv, s, () => 0 || undefined), id, lv), () => RULES[rule](pg(id, lv, s, f), id, lv));
  const T = (c, a, b) => { c.extraPages[0].bodyHtml = c.extraPages[0].bodyHtml.replace(a, b); }, B = (c, a, b) => { c.bodyHtml = c.bodyHtml.replace(a, b); };
  one('P1', 'K-745', 1, (c) => T(c, /Slik gjør dere<\/div>/, 'undefined</div>')); one('P2', 'K-709', 1, (c) => B(c, / data-vk-right="1"/, '')); one('P2', 'K-528', 1, (c) => B(c, /(data-vk-w="en snømann")/, '$1 data-vk-right="1"'), 2);
  one('P3', 'K-471', 2, (c) => { let i = 0; c.bodyHtml = c.bodyHtml.replace(/data-vk-order="\d"/g, () => `data-vk-order="${++i}"`); }); one('P3', 'K-312', 3, (c) => { let i = 6; c.bodyHtml = c.bodyHtml.replace(/data-vk-order="\d"/g, () => `data-vk-order="${--i}"`); });
  one('P4', 'K-746', 1, (c) => T(c, /(\d: )tommel (opp|ned)/, (m, a, b) => `${a}tommel ${b === 'opp' ? 'ned' : 'opp'}`)); one('P4', 'K-964', 1, (c) => T(c, />Svar<\/div>/, '>Fasit</div>'));
  one('P5', 'K-746', 1, (c) => B(c, /<span class="vk-num"/, '<span>Les dette</span><span class="vk-num"')); one('P6', 'K-812', 1, (c) => T(c, /(1\. )[^\n<]+/, '$1Hvor er biblioteket, garderoben, gymsalen, toalettet, klasserommet og skolegården?')); one('P7', 'K-812', 1, (c) => { const s = Array.from(c.bodyHtml.matchAll(/data-vk-row/g)).length; if (s) { const r = c.bodyHtml.split('data-vk-row="0"')[1].split('data-vk-row="1"')[0]; c.bodyHtml = c.bodyHtml.replace('data-vk-row="1"' + c.bodyHtml.split('data-vk-row="1"')[1].split('data-vk-row="2"')[0], 'data-vk-row="1"' + r); } const m = c.extraPages[0].bodyHtml.match(/1\. ([^\n<]+)/)[1]; T(c, /(2\. )[^\n<]+/, '$1' + m); });
  one('P8', 'K-725', 2, (c) => { const w = [...c.bodyHtml.matchAll(/data-vk-w="([^"]+)" data-vk-order/g)].map((m) => m[1]); if (w.length > 1) B(c, `data-vk-w="${w[1]}" data-vk-order`, `data-vk-w="${w[0]}" data-vk-order`); else { const q = [...c.bodyHtml.matchAll(/data-vk-opt[^>]*data-vk-w="([^"]+)"/g)].map((m) => m[1]); c.bodyHtml = c.bodyHtml.split(q[1]).join(q[0]); } });
  for (const [i, s] of ['Bruk handa. ', 'Barna er i klassen. ', 'Dette er en test. ', 'Er det sunn eller usunn mat? ', 'Hvem er høyest av dere? ', 'Tegn mamma og pappa. ', 'Barnet er slemt. ', 'Vi tror på Gud. ', 'Han ,  sier. ', 'Si “hei”. '].entries()) one('P9', 'K-745', 1 + i % 3, (c) => T(c, /Slik gjør dere<\/div>([^>]*>)/, 'Slik gjør dere</div>$1' + s));
  one('P10', 'K-745', 1, (c) => T(c, 'Hva øver barnet på?', 'Mål')); one('P11', 'K-707', 1, (c) => T(c, /116 111/, '116 112')); one('P12', 'K-746', 1, (c) => { c.bodyHtml = c.bodyHtml.replace(/ data-vk-right="1"/g, '').replace(/data-vk-w="tommel opp"/g, 'data-vk-w="tommel opp" data-vk-right="1"'); });
  const q = REG['K-745']; poison('title too long', () => regRules('K-745', q, S['K-745'], LI['K-745'], TITLES).join(), () => regRules('K-745', { ...q, title: q.title.repeat(3) }, S['K-745'], LI['K-745'], TITLES).join()); poison('title twice', () => '', () => regRules('K-745', q, S['K-745'], LI['K-745'], TITLES.concat(q.title)).join()); poison('skill sentence', () => '', () => regRules('K-745', { ...q, doel: 'Kort.' }, S['K-745'], LI['K-745'], TITLES).join()); poison('instruction', () => '', () => regRules('K-745', { ...q, lv: ['x'.repeat(95) + '.', q.lv[1], q.lv[2]] }, S['K-745'], LI['K-745'], TITLES).join()); poison('level instruction missing', () => '', () => regRules('K-745', q, S['K-745'], null, TITLES).join());
  poison('an instruction that ends in a question', () => regRules('K-745', q, S['K-745'], LI['K-745'], TITLES).join(), () => (uklar('Hva kan du si? Sett ring rundt 1, 2 eller 3. Hva sier du?') ? 'x' : '')); for (const s of ['Hva passer? Sett ring.', 'Hva passer? Sett ring rundt.', 'Hva liker du? Fargelegg.', 'Trekk strek mellom dem.']) poison('no object: ' + s, () => uklar('Hva passer? Sett ring rundt bildet.'), () => uklar(s));
  const li = (rule, id, lv, s) => poison(`${rule} ${id}: ${s}`, () => RULES[rule](pg(id, lv, 1, () => 0), id, lv), () => RULES[rule](pg(id, lv, 1, () => 0), id, lv, s));
  li('P19', 'K-750', 1, 'Tegn deg selv og det du liker.'); li('P19', 'K-966', 3, 'Vi stemmer. Tegn det gruppa valgte.'); li('P19', 'K-746', 3, 'Stemmer det? Sett ring rundt det. Tegn.'); li('P19', 'K-691', 2, 'Hvem spiser hva?'); li('P20', 'K-901', 2, 'Skriv 1, 2, 3 og 4.'); li('P20', 'K-312', 2, 'Skriv 2, 3 og 4. Fargelegg ringen under det du har smakt.');
  one('P21', 'K-804', 1, (c) => B(c, /"x:uro-/g, '"s:'), [1, 2, 3, 4, 5].find((s) => /"x:uro-/.test(pg('K-804', 1, s, () => 0).raw)));
  poison('one place', () => (placeRule([100, 110, 95]) ? '' : 'x'), () => (placeRule([200, 60, 45]) ? '' : 'x')); poison('right here, wrong there', () => (askRule([new Set(['a']), new Set(['b'])]) ? '' : 'x'), () => (askRule([new Set(['a']), new Set(['a', 'b'])]) ? '' : 'x'));
  poison('P13 K-746', () => RULES.P13(pg('K-746', 3, 1, () => 0), 'K-746', 3), () => RULES.P13(pg('K-746', 3, 1, () => 0), 'K-746', 3, 'Stemmer det? Sett ring rundt tommelen.'));
  one('P18', 'K-970', 3, (c) => { const p = read(c), r = p.rows.find((x) => p.spoken[x.num] && x.o.some((y) => /^[123]$/.test(y.w))), w = Number(r.o.find((y) => y.right).w); T(c, new RegExp('(\\b' + r.num + '\\. )[^\\n<]+'), '$1Hva sier du? ' + p.spoken[r.num][w - 1]); });
  one('P14', 'K-746', 1, (c) => T(c, /(1\. )[^\n<]+/, '$1Det er ikke lov å gjøre dette.')); one('P16', 'K-803', 1, (c) => { T(c, /(1\. )[^\n<]+/, '$1Vi skal sykle. Hva trenger vi?'); B(c, /(data-vk-opt(?![^>]*data-vk-right="1")[^>]*data-vk-w=")[^"]+/, '$1et bilbarnesete'); }); one('P17', 'K-791', 2, (c) => B(c, /x:(rijl?|rekke)#[^?"]+\?/, 'x:$1#aab?'));
  poison('P15 one picture, two meanings', () => (eenRule('x', ['et håndkle', 'et vått håndkle'], {}) ? '' : 'x'), () => (eenRule('x', ['et håndkle', 'ei tørkerull'], {}) ? '' : 'x'));
  poison('the longest is right', () => (longRule([1, 0, 0]) ? '' : 'x'), () => (longRule([1, 1, 0]) ? '' : 'x')); poison('the longest is never right', () => (longRule([1, 0, 0]) ? '' : 'x'), () => (longRule([0, 0, 0]) ? '' : 'x')); poison('level 3 is level 2', () => (newRule(new Set(['a', 'b']), new Set(['a'])) ? '' : 'x'), () => (newRule(new Set(['a', 'b', 'c']), new Set(['a', 'b'])) ? '' : 'x'));
  poison('the same copy', () => (new Set(PAGES['K-7451'].map((p) => p.raw)).size === 5 ? '' : 'x'), () => (new Set(PAGES['K-7451'].map((p, i) => PAGES['K-7451'][i ? i : 1].raw)).size === 5 ? '' : 'x'));
}

/* ---------------------------------------------------------------- 4 the finished print: the kit's own checks on a sample, and four spoiled pages */
async function rendered() {
  const puppeteer = require(require.resolve('puppeteer', { paths: [WG] })), { renderInstance } = require(path.join(WG, 'render/render-instance.js')), { resolveStrings, withLevelInstruction } = require(path.join(WG, 'i18n/strings.js')), out = fs.mkdtempSync(path.join(require('os').tmpdir(), 'nok-'));
  const br = await puppeteer.launch({ headless: 'new' }), page = await br.newPage(); let k = 0;
  const go = async (id, lv, v, spoil) => { const t = loadType(id), type = spoil ? Object.assign(Object.create(t), t, { build: (a, b) => { const r = t.build(a, b); r.bodyHtml = spoil(r.bodyHtml); return r; } }) : t; let st = resolveStrings(id, 'no', t); if (withLevelInstruction) st = withLevelInstruction(st, id, lv, 'no') || st; k++; const r = await renderInstance({ type, theme: null, difficulty: lv, locale: 'no', strings: st, variant: v, page, outDir: out, baseName: 'x' + k }); return [].concat(r.qa.lints || [], r.qa.verify || []); };
  try {
    for (const [i, id] of IDS.entries()) if (ONLY.length || i % 6 === 0) { const lv = 1 + (i / 6 | 0) % 3, f = await go(id, lv, 6 + i % 5); ok(!f.length, `${id} L${lv} print: ${f.slice(0, 2)}`); }
    if (!ONLY.length) for (const [name, id, f] of [['a box out of the page', 'K-746', (h) => h.replace(/(data-vk-row="1"[^>]*style=")/, '$1transform:translateX(300px);')], ['a page half empty', 'K-746', (h) => h.replace(/height:\d+px/g, 'height:40px')], ['a word to read', 'K-746', (h) => h.replace('<span class="vk-num"', '<span>Les dette</span><span class="vk-num"')]]) { const c = await go(id, 1, 1), d = await go(id, 1, 1, f); POI.push(name); ok(!c.length && d.length, `POISON print ${name}: clean ${c.length}, spoiled ${d.length}`); }
  } finally { await br.close(); fs.rmSync(out, { recursive: true, force: true }); }
  console.log(`print: ${k} pages`);
}
(async () => {
  if (!args.includes('--no-render')) await rendered();
  console.log(`poisons: ${POI.length}`); for (const [m, c] of fails) console.log(`FAIL ${m}${c > 1 ? ` (${c}x)` : ''}`);
  console.log(`verify-no-world-k: ${pass} passed, ${fails.size} failed`); process.exit(fails.size ? 1 : 0);
})();
