#!/usr/bin/env node
/**
 * verify-fi-world-ks.js: the gate of batch fi-world-ks (nature and science, food, body, safety in esiopetus, Daily Teaching System,
 * 2026-12-25): the native pages of types/_shared/native/fi.world-ks.js and the new type K-172 (types/_shared/fi-world-ks-new.js).
 *
 *   node qa/verify-fi-world-ks.js [--seeds=400] [--only=K-973,...] [--no-render] [--no-poison]
 *
 *   1  registry   every type loads and prints Finnish; the new type refuses other languages; title <= 70 and once in the Finnish
 *                 strings; three instructions <= 90; its own skill sentences (40-80 and 120-170); ages 5-7
 *   2  pages      SEEDS seeds a level, read from the finished sheet and its page for the adult (rules P1-P30 below)
 *   3  batch      over copies 1-5: the copies differ, the places of the answers differ, level 3 is not level 2 again, the
 *                 longest of three spoken answers is the right one in 28-38 % (at most half within one type)
 *   4  render     every rendered lint of the kit on a sample, and spoiled pages that must fail there
 *   5  poisons    every rule fails on a spoiled page, beside a clean control
 */
'use strict';
const path = require('path'), fs = require('fs'), WG = path.join(__dirname, '..');
const cheerio = require(require.resolve('cheerio', { paths: [WG] }));
const { makeRng, instanceSeed } = require(path.join(WG, 'lib', 'rng.js')), { loadType } = require(path.join(WG, 'lib', 'load-types.js'));
const { NATIVE, NEW } = require(path.join(WG, 'types/_shared/native/_fi-world-ks-pages.js'));
const args = process.argv.slice(2), opt = (k, d) => { const a = args.find((x) => x.startsWith('--' + k + '=')); return a ? a.slice(k.length + 3) : d; };
const SEEDS = Number(opt('seeds', 400)), ONLY = opt('only', '').split(',').filter(Boolean), REG = { ...NATIVE, ...NEW }, IDS = Object.keys(REG).filter((x) => !ONLY.length || ONLY.includes(x));
let pass = 0; const fails = new Map(), bad = (m) => fails.set(m, (fails.get(m) || 0) + 1), ok = (c, m) => { if (c) pass++; else bad(m); return c; };
const n = (s) => String(s || '').replace(/[\u00a0\u202f]/g, ' ').replace(/\u00ad/g, '').replace(/[ \t]+/g, ' ').trim(), low = (s) => n(s).toLowerCase();
const build = (t, lv, s) => t.build({ theme: null, difficulty: lv, locale: 'fi' }, { rng: makeRng(instanceSeed({ typeId: t.id, theme: null, difficulty: lv, seedEpoch: 1, variant: s })), variant: s, seedVariant: s });

/** the finished page, read as the child and the teacher see it */
function read(b) {
  const $ = cheerio.load(`<div id="c">${b.bodyHtml.replace(/<style>[\s\S]*?<\/style>/g, '')}</div><div id="t">${b.extraPages[0].bodyHtml}</div>`);
  const P = {}; $('#t [data-svk-part]').each((_, e) => { P[n($(e).find('[data-vk-adultlabel]').text())] = $(e).find('[data-vk-adult]').text(); });
  const say = {}, spoken = {}; let at = null;
  for (const l of (P['Lue ääneen rivi kerrallaan'] || '').split('\n')) { const m = /^(\d+)\. (.*)$/.exec(n(l)); if (m) { at = m[1]; say[at] = m[2].replace(/^[A-ZÄÖ][a-zäö]+rivi: /, ''); } else if (at && /1: .* · 2: /.test(l)) spoken[at] = n(l).split(' · ').map((x) => x.replace(/^\d: /, '')); }
  const rows = $('#c [data-vk-row]').map((i, r) => {
    const o = $(r).find('[data-vk-opt]').map((__, e) => ({ w: n($(e).attr('data-vk-w')), h: $(e).html(), right: $(e).attr('data-vk-right') === '1', order: Number($(e).attr('data-vk-order') || 0) })).get(), num = n($(r).find('.vk-num').first().text()) || n($(r).parent().children('.vk-num').first().text());
    const pics = (x) => $(x).find('[data-fks-pic],[data-vk-pic]').addBack('[data-fks-pic],[data-vk-pic]').map((__, e) => $(e).attr('data-fks-pic') || $(e).attr('data-vk-pic')).get();
    return { need: Number($(r).attr('data-vk-need')), link: !!$(r).attr('data-fks-link'), o, num, w: n($(r).attr('data-vk-w')), look: $(r).find('[data-vk-look]').map((__, e) => pics(e).join('+')).get(), all: pics(r).join('+') || $(r).html(), sign: $(r).find('[data-svk-sign]').attr('data-svk-sign') || '' };
  }).get();
  const words = $('#c *').filter((_, e) => $(e).children().length === 0 && /[a-zà-ÿ]{3,}/i.test($(e).text()) && !$(e).closest('[data-svk-col]').length).map((_, e) => n($(e).text())).get();
  const table = $('#c [data-svk-col]').map((_, e) => ({ id: $(e).attr('data-svk-col'), t: n($(e).find('.vk-label').text()) })).get();
  return { P, say, spoken, rows, words, table, raw: b.bodyHtml, teacher: n($('#t').text()), full: $('#t').text(), b };
}
const kind = (r) => (r.link ? 'lijn' : r.o.some((x) => x.order) ? 'orde' : r.need === 1 ? 'kies' : 'alle');
const DUIM = (r) => r.o.every((x) => /^peukalo /.test(x.w)), CIJF = (r) => r.o.every((x) => /^[123]$/.test(x.w));
const pat = (p) => p.rows.map((r) => (kind(r) === 'lijn' || kind(r) === 'orde' ? r.o.map((x) => x.order).join('') : r.o.map((x) => (x.right ? 'R' : '.')).join(''))).join('|');

/* the pictures of other batches in which a child laughs in a dangerous place: this batch has serious ones of its own (x:uro-...) */
const LER = /data-(?:fks|vk)-pic="s:(tv-rougecourt|tv-entrevoitures|tv-telephone|eq-sombre|eq-bras|eq-casquemal|eq-debout|brygga|bygge|vag|parking|grilleouverte|velotete)\b/;
/** an instruction that does not say what to do: it ends in a question, or a verb has no object */
const uklar = (s) => (/\?$/.test(n(s)) ? 'ends in a question' : (low(s).match(/(?:^|[.?!] )ympyröi[.!]|\blue\b|väritä[.,!]|vedä viiva[.!]|valitse (?:peukalo|\d)|rasti|merkitse/) || [''])[0]);

/* ---------------------------------------------------------------- the rules of one page: name -> (page, id, level) => fault or '' */
const STOPW = new Set('mitä mikä missä mihin milloin miten kuka kenen kenellä ketä onko ovat olla olet minulla minun sinun hänellä joka jotka jonka tämä nämä tuo niin sitten kun jos vain myös ensin nyt yksi kaksi kolme neljä viisi kuusi paljon hyvin todella ennen jälkeen yli alla päällä sisällä ulkona sisään ulos mukaan kaikki kaikkia lapsi lapset aikuinen tarvitsemme tarvitset tarvitaan tarvitsee tehdä teemme tekee tulee menee ottaa saada saa voi voimme haluaa haluamme etsi kuuluu sopii katso näet kuvassa kuva näistä kerran pieni iso uusi oma aivan'.split(' '));
/** the stem of a Finnish word: at most five letters, so that the change of the consonant (kk/k, pp/p) hides less */
const stem = (w) => low(w).replace(/[^a-zäöå ]/g, ' ').split(' ').filter((x) => x.length > 3 && !STOPW.has(x)).map((x) => x.slice(0, Math.max(4, Math.min(6, x.length - 2))));
/** the answer may be named in the question: the type, and why */
const NEVNES = { 'K-802': 'the food that makes ill is named, the child finds it among the foods', 'K-001': 'both answers are named', 'K-098': 'the moon that is described has to be found', 'K-829': 'the stone that is described has to be found', 'K-967': 'the thing is named, its shadow is the answer', 'K-983': 'the number is said, the house has to be found' };
const PASSERBEGGE = [];
const SKOLE = new Set([]);
const FOUT = [[/(?<![a-zäö])(oppila(s|at|an|alle|ita)|luokkahuone\w*|koululai\w*|kotitehtäv\w*|läksy\w*|pulpet\w*)/i, 'a school word in esiopetus', SKOLE], [/(?<![a-zäö])(kokee?n? arvosana|testi\w*|piste(itä|et)(?<![a-zäö])(?! saa)|arvosana\w*)/i, 'a test or a score'], [/\bepätervee\w*|\bhuono(a|n)? ruoka|\broskaruo\w*|\bherkkulakko/i, 'food divided into good and bad'], [/\bkuka on (pisin|painavin|nopein|taitavin|paras|vahvin)/i, 'children compared'], [/(?<![a-zäö])(äiti|isä) (ja|tai) (isä|äiti)(?![a-zäö])/i, 'the one kind of family'], [/\btuhm\w*|\bkiltti (poika|tyttö)|\bhyvä (poika|tyttö)/i, 'a child is judged'], [/\bihonväri\w*|\beskimo|\bintiaan|\bmustalai|\blappalai\w*/i, 'an old word for people'], [/ {2,}|\s[,.;:!?](?!\.)|\.\.(?!\.)|,,/, 'spacing or doubled marks'], [/[“"«»]/, 'quotation marks of another language'], [/—/, 'a long dash'], [/\brasti\w*|\bruksi\w*/i, 'a mark that means a fault or is not used'], [/(?<![a-zäö])(käsiäni|housuja) (pidän )?päällä\b/i, 'clumsy'], [/\b\d{1,2}:\d\d\b/, 'a time written with a colon'], [/\bTe\b|\bTeidän\b/, 'Te']];
const NUMMERS = { Myrkytystietokesku: '0800 147 111', 'nuorten puhelin': '116 111', ambulanssin: '112' };
/** legs, counted from the biology, not from the page */
const JALAT = { leppäkerttu: 6, muurahainen: 6, perhonen: 6, kimalainen: 6, sudenkorento: 6, kotilo: 0, etana: 0, kastemato: 0, mato: 0, hämähäkki: 8, siira: 14, juoksujalkainen: 30 };
const RULES = {
  P1: (p) => (/undefined|NaN|\[object|\$\{/.test(p.raw + p.full) ? 'broken text on the page' : ''),
  P2: (p, id) => { for (const r of p.rows) { const k = kind(r), R = r.o.filter((x) => x.right).length; if (k === 'lijn' ? r.o.length !== r.need : R !== r.need) return `row ${r.num}: ${R} right answers, ${r.need} asked`; if (k === 'kies' && r.o.length < 2) return 'one choice only'; if (k !== 'lijn' && k !== 'orde' && R === r.o.length) return `row ${r.num}: all choices are right`; if (new Set(r.o.map((x) => x.w + x.h)).size !== r.o.length && k !== 'lijn' && id !== 'K-153' /* three equal pictures and one with a fault */) return `row ${r.num}: the same choice twice`; } return ''; },
  P3: (p) => { for (const r of p.rows) { if (!/orde|lijn/.test(kind(r))) continue; const q = r.o.map((x) => x.order), s = q.join(), up = q.slice().sort((a, b) => a - b); if (up[0] < 1 || up[0] > 2 || up.some((x, i) => x !== i + up[0])) return `row ${r.num}: the order is not 1 to ${q.length}: ${s}`; if (s === up.join() ) return `row ${r.num}: the pictures stand in the right order already`; if (kind(r) === 'orde' && q.length > 3 && s === up.reverse().join()) return `row ${r.num}: only turned round: ${s}`; } return ''; },
  P4: (p) => { const K = p.P['Ratkaisut'], NTH = ['ensimmäinen', 'toinen', 'kolmas', 'neljäs', 'viides']; if (!p.rows.length) return ''; if (!K) return 'no answers for the teacher';
    const full = (x, r) => (CIJF(r) ? 'numero ' + x.w : p.table.some((c) => c.id === x.w) ? p.table.find((c) => c.id === x.w).t : x.w), toks = (w) => low(w).replace(/[^a-zà-ÿ0-9’ ]/g, ' ').split(' ').filter(Boolean);
    for (const r of p.rows) { const line = kind(r) === 'kies' && r.num && p.rows.length > 1 ? K.split(/ · |\n/).map(n).filter((l) => l.startsWith(r.num + ': ')).join(' ') : K; if (kind(r) === 'kies' && !line) return `no answer for row ${r.num}`;
      if (kind(r) === 'orde' || kind(r) === 'lijn') { for (const x of r.o) if (!low(K).includes(low(x.w).replace(/\.$/, ''))) return `the key does not name “${x.w}”`; if (kind(r) === 'orde') { const lk = p.rows.length > 1 ? low(K.split('\n').find((l) => n(l).startsWith(r.num + ': ')) || K) : low(K), at = r.o.slice().sort((x, y) => x.order - y.order).map((x) => lk.indexOf(low(x.w))); if (new Set(r.o.map((x) => x.w)).size === r.o.length && at.some((q, i) => i && q < at[i - 1] && !r.o.some((y, j) => r.o.some((z) => z !== y && low(z.w).includes(low(y.w)))))) return 'the key has another order'; } continue; }
      const wrong = new Set(r.o.filter((x) => !x.right).flatMap((x) => toks(full(x, r)))), have = new Set(toks(line)); for (const x of r.o) { if (!x.right) continue; const own = toks(full(x, r)).filter((t) => !wrong.has(t)), nth = have.has(NTH[r.o.indexOf(x)]) && have.has('kuva'); if (!nth && !(own.length ? own.some((t) => have.has(t) || (t.length > 3 && [...have].some((h) => h.startsWith(t.slice(0, -1))))) : low(line).includes(low(full(x, r))))) return `the key of row ${r.num} is not “${full(x, r)}”: ${line.slice(0, 60)}`; } } return ''; },
  P5: (p, id) => { const w = p.words.filter((s) => !/^(SEIS|MAITO|KOULU|KAUPPA|LIIMA|KIRJASTO|KAURA|SAIPPUA|JAUHO|sokeri|PULLOT|LEHTI|BANAANIT|KLIK|PIZZA|OLJY|SUOLA|APUA!?|Hei!?|papu|PULLOT)$/.test(s)); return w.length ? 'a word that the child would have to read: ' + w[0] : ''; },
  P6: (p, id, lv) => { if (/^Kuuntele/.test(REG[id].lv[lv - 1])) return ''; for (const r of p.rows) { if (kind(r) !== 'kies' || DUIM(r) || CIJF(r) || !p.say[r.num]) continue; const x = r.o.find((q) => q.right), S = new Set(stem(p.say[r.num])), W = p.table.some((c) => c.id === x.w) ? p.table.find((c) => c.id === x.w).t : x.w, hit = stem(W).filter((q) => S.has(q)), others = r.o.filter((q) => !q.right).flatMap((q) => stem(p.table.some((c) => c.id === q.w) ? p.table.find((c) => c.id === q.w).t : q.w)); if (hit.some((h) => !others.includes(h)) && !NEVNES[id]) return `the question names the answer: ${p.say[r.num]} = ${W}`; } return ''; },
  P7: (p) => { const s = Object.values(p.say); const d = p.rows.filter((r) => kind(r) === 'kies').map((r) => (p.say[r.num] || '') + (DUIM(r) && r.sign ? '' : r.all) + r.w); return d.length > 1 && new Set(d).size !== d.length ? 'the same question twice on a sheet' : ''; },
  P8: (p, id) => { for (const r of p.rows) if (r.link) { const L = low(p.P['Ratkaisut']); for (const [a, b, i] of PASSERBEGGE) if (i === id && new RegExp(`\\d: ${a}: `).test(L) && new RegExp(`\\d: ${b}: `).test(L)) return `${a} and ${b} fit each other's partner`; if (new Set(r.o.map((x) => x.w)).size !== r.o.length) return 'one partner stands there twice'; } return ''; },
  P9: (p, id) => { for (const [re, why, free] of FOUT) { if (free && free.has(id)) continue; const m = Object.values(p.P).join('\n').replace(/\n +/g, '\n').match(re); if (m && !(why.startsWith('spacing') && /\n/.test(m[0]))) return `${why}: “${m[0]}”`; } return ''; },
  P10: (p) => { for (const k of ['Mitä lapsi harjoittelee?', 'Näin toimitte'].concat(p.rows.length ? ['Ratkaisut'] : [])) if (!p.P[k]) return `the teacher page has no “${k}”`; for (const [k, v] of Object.entries(p.P)) if (k !== 'Ratkaisut' && !/[.!?”…]$/.test(n(v.split('\n').pop())) && !/ · 2: /.test(v.split('\n').pop())) return `“${k}” does not end`; for (const l of Object.values(p.say)) if (!/^(\(|…|[A-ZÅÄÖ”0-9])/.test(l)) return 'a line read aloud starts small: ' + l; return ''; },
  P11: (p) => { for (const [k, v] of Object.entries(NUMMERS)) for (const m of p.full.matchAll(new RegExp(k + '[^.\\d]{0,60}?(\\d[\\d ]*\\d)', 'g'))) if (m[1] !== v) return `${k} has another number: ${m[1]}`; return ''; },
  P12: (p) => { const T = p.rows.filter((r) => kind(r) === 'kies'), th = T.filter(DUIM); if (th.length > 3 && new Set(th.map((r) => r.o.find((x) => x.right).w)).size === 1) return 'every thumb points the same way'; if (T.length > 3 && !th.length && T.every((r) => r.o.length === T[0].o.length)) { const q = T.map((r) => r.o.findIndex((x) => x.right)); if (new Set(q).size === 1) return 'every right answer stands in the same place'; } const s = p.rows.map((r) => r.sign).filter(Boolean); return new Set(s).size !== s.length ? 'one sign for two rows' : ''; },
};
/** P14: the judgement must come from the picture: words that give it away in the sentence read aloud */
const VERRAAD = /(vaarallis|turvallis|kielletty|\bei saa\b|\bsaa tehdä|\bvielä on hyvä|väärin|\boikein\b|sattuu|ilman kypärää|ilman vyötä|\bon hyvä(?![a-zäö])|\bon paha\b|hienosti|varovasti|kiusaa)/i;
/** P16: questions with a second right answer: [type, words of the question, answers that may never stand there as wrong ones] */
const OOKGOED = [['K-803', /pyöräil/i, /polvisuojat|heijastin|huomioliivi/i], ['K-803', /rullaluist/i, /^kypärä$|heijastin/i], ['K-803', /veneel/i, /aikuinen/i], ['K-976', /revennyt|korva/i, /teippi|liima/i], ['K-976', /pöntön katto/i, /ruuvimeisseli|liima/i], ['K-976', /ruuvi/i, /vasara|liima/i], ['K-976', /Sukassa|nappi/i, /teippi|liima/i], ['K-994', /korkeal/i, /paloauto/i], ['K-994', /liekki/i, /letku/i], ['K-970', /./, /palaa|jäihin|ei herää|törmän|ei vastaa/i], ['K-806', /./, /lääk|pesu|puhdistus|paristo|torjunta/i], ['K-748', /pimeästä/i, /kynttilä/i], ['K-748', /kasvi|janoisia/i, /muki|ämpäri/i], ['K-972', /kuoppaa?/i, /lusikka|harava/i], ['K-971', /koira|kissa/i, /vesi/i]];
const TEKENS = (p) => (p.raw.match(/class="[^"]*vk-draw|data-vk-draw="1"/g) || []).length, NOEMT = /piir/i;
Object.assign(RULES, {
  /* P18: the right one of three sentences read aloud does not stand inside the question */
  P18: (p) => { const W = (x) => low(x).match(/[a-zäöå]{3,}/g) || []; for (const r of p.rows) { const T3 = p.spoken[r.num]; if (!T3 || !CIJF(r)) continue; const ri = Number((r.o.find((x) => x.right) || {}).w), R = W(T3[ri - 1]).filter((x) => !['sen', 'siitä', 'että', 'kun'].includes(x)), Q = new Set(W(p.say[r.num])); if (R.length && R.every((x) => Q.has(x))) return `row ${r.num}: the answer stands in the question: ${T3[ri - 1]}`; } return ''; },
  /* P19: everything the child has to do is named: rings to colour, rings to draw, thumbs, lines, numbers */
  P19: (p, id, lv, li) => { const t = low(li || REG[id].lv[lv - 1]); if (/border:2\.6px solid|border:2\.5px solid[^"]*;border-radius:50%[^"]*"><\/span>/.test(p.raw) && !/väri(tä|än)/.test(t)) return 'rings to colour that the instruction does not name'; for (const r of p.rows) { const k = kind(r); if (k === 'lijn' ? !/viiva/.test(t) : k === 'orde' ? !/kirjoita|numeroi/.test(t) : p.table.some((c) => c.id === r.o[0].w) ? !/väri(tä|än)/.test(t) : !/ympyröi/.test(t)) return `row ${r.num} (${k}) is not named in the instruction`; if (k === 'kies' && DUIM(r) && !/peukalo/.test(t)) return 'thumbs that the instruction does not name'; } return ''; },
  /* P20: the first number is printed, or the child writes it: the instruction says the same */
  P20: (p, id, lv, li) => { const t = low(li || REG[id].lv[lv - 1]); for (const r of p.rows) if (kind(r) === 'orde') { const f = Math.min(...r.o.map((x) => x.order)), m = t.match(/kirjoita (?:kuvien alle |sen alle )?(\d)/); if (m && Number(m[1]) !== f) return `the instruction says write ${m[1]}, the first empty number is ${f}`; } return ''; },
  P21: (p) => { const m = p.raw.match(LER); return m ? 'a child laughs in danger: s:' + m[1] : ''; },
  P13: (p, id, lv, li) => (TEKENS(p) && !NOEMT.test(li || REG[id].lv[lv - 1]) ? 'a box to draw in that the instruction does not name' : ''),
  P14: (p) => { for (const r of p.rows) if (kind(r) === 'kies' && DUIM(r) && !r.sign && p.say[r.num]) { const m = p.say[r.num].replace(/”[^”]*”/g, '').match(VERRAAD); if (m) return `the sentence already judges: “${m[0]}”`; } return ''; },
  P16: (p, id) => { for (const r of p.rows) if (kind(r) === 'kies') for (const [t, q, w] of OOKGOED) if (t === id && q.test(p.say[r.num] || '')) { const x = r.o.find((o) => !o.right && w.test(o.w)); if (x) return `“${x.w}” is right too in row ${r.num}`; } return ''; },
  /* P22: legs, counted from the biology: the right one of K-973 has as many as is said */
  P22: (p, id, lv) => { if (id !== 'K-973') return ''; for (const r of p.rows) { if (kind(r) !== 'kies') continue; const say = low(p.say[r.num]), R = r.o.find((x) => x.right); if (p.table.length) { const l = JALAT[say.replace('.', '')], c = l === undefined ? '?' : l === 0 ? 'nolla' : l === 6 ? 'kuusi' : 'kahdeksan'; if (c !== R.w) return `${say} has ${l} legs, not ${R.w}`; continue; } const m = say.match(/(ei ole jalkoja|kuusi|kuudella|kahdeksan|neljätoista)/), need = m && { 'ei ole jalkoja': 0, kuusi: 6, kuudella: 6, kahdeksan: 8, neljätoista: 14 }[m[1]]; if (!m) return `row ${r.num} names no number of legs`; if (JALAT[low(R.w)] !== need) return `${R.w} has ${JALAT[low(R.w)]} legs, not ${need}`; if (lv === 1 && r.o.some((x) => !x.right && JALAT[low(x.w)] === need)) return `two animals with ${need} legs in row ${r.num}`; } return ''; },
  /* P23: the number said is the number on the house; the row of houses goes from the smallest number */
  P23: (p, id) => { if (id !== 'K-983') return ''; const L = ['nolla', 'yksi', 'kaksi', 'kolme', 'neljä', 'viisi', 'kuusi', 'seitsemän', 'kahdeksan', 'yhdeksän', 'kymmenen', 'yksitoista', 'kaksitoista'], nr = (w) => Number((w.match(/\d+/) || [NaN])[0]); for (const r of p.rows) { if (kind(r) === 'orde') { const q = r.o.slice().sort((x, y) => x.order - y.order).map((x) => nr(x.w)); if (q.some((x, i) => !(x >= 0) || (i && x <= q[i - 1]))) return `the houses are not in order: ${q}`; continue; } const m = (p.say[r.num] || p.full.replace(/\u00a0/g, ' ')).match(/numero (yksi|kaksi|kolme|neljä|viisi|kuusi|seitsemän|kahdeksan|yhdeksän|kymmenen|yksitoista|kaksitoista)(?![a-zäö])/), R = r.o.find((x) => x.right); if (!m || !R || L.indexOf(m[1]) !== nr(R.w)) return `said ${m && m[1]}, right is ${R && R.w}`; } return ''; },
  /* P24: egg, caterpillar, pupa, butterfly */
  P24: (p, id) => { if (id !== 'K-996') return ''; const F = ['muna', 'toukka', 'kotelo', 'perho'], at = (w) => F.findIndex((x) => low(w).includes(x)); for (const r of p.rows) if (kind(r) === 'orde') { const q = r.o.slice().sort((x, y) => x.order - y.order).map((x) => at(x.w)); if (q.some((x, i) => x < 0 || (i && x <= q[i - 1]))) return `the butterfly grows in another order: ${q}`; } return ''; },
});
/* ---- the rules of the review round (25 December 2026), each with its poison below */
const PESU = ['kastelen kädet', 'otan saippuaa', 'hieron käsiä, myös sormien välistä', 'huuhtelen saippuan pois', 'kuivaan kädet'];
/** a story of a washing or an order has no hole: the steps on the page stand next to each other in the full series */
const geenGat = (w, full) => { const i = full.indexOf(w[0]); return i >= 0 && w.every((x, j) => full[i + j] === x); };
/** the signs of rows that are answers themselves on the page */
const TEKEN = { 'K-097': /tähtirivi|kuurivi/i, 'K-098': /tähtirivi|kuurivi|pallorivi/i };
/** what stands on every copy: type + level -> the pictures or names */
const ALTIJD = { 'K-7473': (p) => (/"s:g-congel"/.test(p.raw) ? '' : 'no ice cube in the freezer'), 'K-9682': (p) => { const R = p.rows.flatMap((r) => r.o.filter((x) => x.right).map((x) => x.w)); return ['hammasharja', 'hammastahna'].every((x) => R.includes(x)) ? '' : 'no toothbrush or no toothpaste'; } };
/** words the page may not say, and why; sayOnly: only in the lines that are read to the child */
const NIET = [
  [/käpytik|(?<![a-zäö])tikka(?![a-z])/i, 'the bird of the picture is a palokärki', null],
  [/(?<![a-zäö])etana/i, 'the animal of the pictures has a shell: kotilo', /^K-971$/],
  [/(?<![a-zäö])Ketkä/, 'the question tells that there are two', /^K-159$/, 'say'],
  [/^(?:\d+\. )?(?:[a-zäö]+rivi: )?laulujoutsen\.?$/im, 'some whooper swans stay: no right answer', /^K-(158|963)$/, 'say'],
  [/minun syyni|löi minua|koski minuun|herkkuni|huomenna|lähden vieraan mukaan/i, 'harm or guilt in the first person, or waiting', /^K-(707|806)$/, 'say'],
  [/alla on (?:paksu )?matto|rampin alle/i, 'the mat lies at the foot of the ramp, not under it', /^K-697$/],
  [/reilu/i, 'a fair test: say what stays the same', null],
  [/(?<![a-zäö])en (?:koske|avaa|mene|maista)(?![a-z])[^.,?!]* ja /i, 'after a negation comes vaan', null],
  [/kuparinen kolikko/i, 'the red coin of the euro is steel and does stick', /^K-897$/],
  [/herne tai härkäpapu|härkäpapu it/i, 'the drawing is a bean that lifts its seed', /^K-702$/],
  [/(?<!ei )seinäll/i, 'a diary of the child does not hang on the wall', /^K-172$/],
  [/isänpäivä|äitienpäivä|kortin (?:isälle|äidille)/i, 'not every child has a father or a mother', null],
];
const verboden = (p, id) => { for (const [re, why, only, where] of NIET) { if (only && !only.test(id)) continue; const m = (where === 'say' ? Object.values(p.say).concat(Object.values(p.spoken).flat()).join('\n') : p.full + ' ' + p.words.join(' ')).match(re); if (m) return `“${m[0].trim()}”: ${why}`; } return ''; };
/** what the page for the adult has to say */
const MOET = { 'K-994': /suljetun oven takana/, 'K-803': /Pyöräilykypärä otetaan pois/, 'K-806': /oma lääke mukana/, 'K-172': /omassa kansiossa/, 'K-970': null };
Object.assign(RULES, {
  P25: (p, id) => { const m = p.raw.match(/tannenzapfen|birds 2\/woodpecker|x:cone-gran/); return m ? `a picture that is not from here: ${m[0]}` : verboden(p, id); },
  P26: (p, id) => { if (id === 'K-802' /* an allergy: the child cannot eat it */) return ''; for (const r of p.rows) if (kind(r) === 'kies' && DUIM(r) && p.say[r.num]) { const m = low(p.say[r.num]).match(/(?<!ei )(?<![a-zäö])(voi|voit|voivat|on hyvä|hauska\w*|on tärkeä)(?![a-zäö])/); if (m) return `row ${r.num}: “${m[1]}” cannot be right or wrong`; } return ''; },
  P27: (p, id) => { if (id !== 'K-901') return ''; for (const r of p.rows) if (kind(r) === 'orde') { const q = r.o.slice().sort((x, y) => x.order - y.order), w = q.map((x) => x.w); if (!geenGat(w, PESU)) return `a step of the washing is missing: ${w}`; } return ''; },
  P28: (p, id) => { const re = TEKEN[id], m = re && p.full.match(re); return m ? `the sign of the row is an answer: ${m[0]}` : ''; },
  P29: (p, id, lv) => (ALTIJD[id + lv] ? ALTIJD[id + lv](p) : ''),
  P30: (p, id) => (MOET[id] && !MOET[id].test(p.full) ? `the page for the adult does not say: ${MOET[id].source}` : ''),
});
/** P15 (batch): one picture, one meaning. Names of a picture that share a word are one meaning; other pairs were read and are the same thing said for another task */
const BETEKENIS = {}, ZELFDE = { 'At the Supermarket/egg': ['muna', 'kananmuna'], 'toys/shovel': ['lapio', 'hiekkalapio'], 'x:vask#3': ['pesemme kädet', 'hieron käsiä, myös sormien välistä'], 'x:doe#maag': ['syömme lämpimiä sämpylöitä', 'lapsi syö voileipää'], 'w:strumpor': ['sukat', 'villasukat'], 'o:bouteillefermee': ['lasipullo', 'tyhjä pullo'], 'vehicles/bicycle': ['pyörä', 'polkupyörä'], 'a:fjaril': ['nokkosperhonen', 'perhonen'], 'n:chocomel': ['tyhjä kaakaotölkki', 'kertakäyttötölkki'], 'sachunterricht/mjolkpaket-ensam': ['tyhjä maitotölkki', 'maito'], 'sachunterricht/ruisleipa': ['tumma leipä', 'ruisleipä'] };
const los = (s) => new Set(stem(s).concat(low(s).split(/[^a-zà-ÿ]+/).filter((x) => x.length > 2 && !STOPW.has(x)))), eenRule = (pic, names, ok2 = ZELFDE) => { const l = names.filter((x) => !(ok2[pic] || []).includes(x)), g = []; for (const x of names) { const w = los(x), h = g.find((s) => [...w].some((q) => s.has(q))); if (h) w.forEach((q) => h.add(q)); else g.push(w); } return g.length < 2 || !l.length; };
const check = (p, id, lv) => Object.entries(RULES).map(([k, f]) => { const m = f(p, id, lv); return m ? `${k} ${m}` : ''; }).filter(Boolean);

/* ---------------------------------------------------------------- 1 the registry */
const S = JSON.parse(fs.readFileSync(path.join(WG, 'i18n/strings.fi.json'), 'utf8')), LI = JSON.parse(fs.readFileSync(path.join(WG, 'i18n/level-instructions.json'), 'utf8'));
const regRules = (id, q, s, li, all) => { const f = []; if (!s || n(s.title) !== n(q.title)) f.push('title in the strings'); if (n(q.title).length > 70) f.push('title too long'); if (all.filter((t) => low(t) === low(q.title)).length !== 1) f.push('title not alone'); const d = n(q.short), e = n(q.full); if (d.length < 40 || d.length > 80) f.push('short skill sentence ' + d.length); if (e.length < 120 || e.length > 170) f.push('full skill sentence ' + e.length); if (!q.lv.every((x) => n(x).length <= 90 && /[.!]$/.test(x))) f.push('instruction'); q.lv.forEach((x, i) => { const u = uklar(x); if (u) f.push(`instruction ${i + 1}: ${u}`); }); if (!li || ![1, 2, 3].every((l) => li[l] && n(li[l].fi) === n(q.lv[l - 1]))) f.push('level instruction in the strings'); return f; };
const TITLES = Object.values(S).map((x) => x.title);
for (const id of IDS) {
  const q = REG[id], t = loadType(id); for (const m of regRules(id, q, S[id], LI[id], TITLES)) bad(`${id}: ${m}`); pass++;
  ok((t.ageRangeByLocale || {}).fi === '5-7', `${id}: ages ${JSON.stringify(t.ageRangeByLocale)}`); ok(JSON.stringify(t.skillSentence && t.skillSentence.fi && t.skillSentence.fi.short).replace(/\u00a0/g, ' ').includes(q.short), `${id}: skill sentence of the type`);
  if (NEW[id]) { ok(!t.locales || String(t.locales) === 'fi', `${id}: locales ${t.locales}`); let threw = false; try { t.build({ theme: null, difficulty: 1, locale: 'en' }, { rng: makeRng(1), variant: 1, seedVariant: 1 }); } catch (e) { threw = true; } ok(threw, `${id}: builds in English`); }
}
console.log(`registry: ${IDS.length} types`);

/* ---------------------------------------------------------------- 2 the pages */
const ASK = new Map(), PLACE = {}, LONG = {}, CLOSED = {}, PAGES = {};
for (const id of IDS) { const t = loadType(id);
  for (const lv of [1, 2, 3]) { const five = []; PLACE[id + lv] = {};
    for (let s = 1; s <= SEEDS; s++) { let p; try { p = read(build(t, lv, s)); } catch (e) { bad(`${id} L${lv}: no page: ${e.message.slice(0, 90)}`); continue; }
      const f = check(p, id, lv); if (f.length) f.forEach((m) => bad(`${id} L${lv}: ${m}`)); else pass++;
      if (s <= 15) for (const r of p.rows) for (const x of r.o) { const q = (x.h.match(/data-(?:fks|vk)-pic="[^"]+"/g) || []).map((z) => z.slice(z.indexOf('"') + 1, -1)); if (q.length === 1 && x.w && !/[?#]|^[a-z]:/.test(x.w)) (BETEKENIS[q[0]] = BETEKENIS[q[0]] || {})[x.w] = id; }
      for (const r of p.rows) if (kind(r) === 'kies' && !DUIM(r)) { const k = r.o.length, i = r.o.findIndex((x) => x.right), m = PLACE[id + lv][k] || (PLACE[id + lv][k] = Array(k).fill(0)); if (!p.table.length) m[i]++; const say = p.say[r.num]; if (say && !CIJF(r)) { const a = `${id}|${say}|${r.look.join()}|${/x:straat|route/.test(p.raw) ? s : ''}`; if (!ASK.has(a)) ASK.set(a, [new Set(), new Set()]); const z = ASK.get(a); r.o.forEach((x) => z[x.right ? 0 : 1].add(x.w)); } }
      if (s <= 5) { five.push(p); for (const r of p.rows) { const o = p.spoken[r.num]; if (o && CIJF(r) && kind(r) === 'kies') { const L = o.map((x) => x.length), i = r.o.findIndex((x) => x.right), at = Number(r.o[i].w) - 1; (LONG[id] = LONG[id] || []).push(L[at] === Math.max(...L) && L.filter((x) => x === L[at]).length === 1 ? 1 : 0); }
        if (/kies/.test(kind(r))) (CLOSED[id + lv] = CLOSED[id + lv] || new Set()).add([p.say[r.num] || '', r.look.join(), r.w].join('|')); else (CLOSED[id + lv] = CLOSED[id + lv] || new Set()).add(kind(r) + r.o.map((x) => x.w).sort().join()); } } }
    PAGES[id + lv] = five; const sig = five.map((p) => p.raw + p.full), P = five.map(pat);
    ok(new Set(sig).size === 5, `${id} L${lv}: two copies are the same`); const room = five[0] ? five[0].rows.reduce((q, r) => q * (kind(r) === 'orde' || kind(r) === 'lijn' ? 5 : kind(r) === 'alle' ? 20 : r.o.length), 1) : 1; if (P[0] && P[0].length > 2) ok(new Set(P).size >= Math.min(5, room), `${id} L${lv}: ${new Set(P).size} answer patterns on five copies (${room} are possible)`);
  } }
console.log(`pages: ${SEEDS} seeds a level`);

/* ---------------------------------------------------------------- 3 the batch */
const placeRule = (m) => { const all = m.reduce((a, b) => a + b, 0), k = m.length; return all < 150 || m.every((x) => x / all > 0.55 / k && x / all <= 1.6 / k); };
for (const [k, o] of Object.entries(PLACE)) for (const m of Object.values(o)) ok(placeRule(m), `${k}: the right answer stands too often in one place: ${m}`);
/** the same question: a picture that is right on one copy and wrong on another. Questions about the picture at the top of the sheet differ by copy */
const PERBLAD = new Set(['K-697' /* the ramps on the row differ */, 'K-974' /* the boats on the row differ */]);
const askRule = ([a, b]) => ![...a].some((w) => b.has(w));
for (const [k, z] of ASK) if (!PERBLAD.has(k.split('|')[0])) ok(askRule(z), `${k}: right here, wrong there: ${[...z[0]].filter((w) => z[1].has(w))}`);
for (const [pic, o] of Object.entries(BETEKENIS)) ok(eenRule(pic, Object.keys(o)), `one picture, two meanings: ${pic}: ${Object.entries(o).map(([w, i]) => `${w} (${i})`).join(' | ')}`);
const allLong = Object.values(LONG).flat(), share = (l) => l.reduce((a, b) => a + b, 0) / Math.max(1, l.length), longRule = (l) => share(l) >= 0.28 && share(l) <= 0.38;
if (!ONLY.length) ok(longRule(allLong), `the longest of three is right in ${(100 * share(allLong)).toFixed(0)} % of ${allLong.length}`);
for (const [id, l] of Object.entries(LONG)) ok(l.length < 6 || share(l) <= 0.5, `${id}: the longest of three is right in ${(100 * share(l)).toFixed(0)} %`);
/** another story per copy: the steps that have to be put in order are another set on each of the five */
const STORY = { 'K-9622': 4, 'K-0943': 5, 'K-9871': 5, 'K-9872': 5, 'K-9873': 5, 'K-1451': 5, 'K-1021': 5, 'K-9961': 4, 'K-7021': 5, 'K-9722': 3 };
const verhaal = (five) => new Set(five.map((p) => p.rows.filter((r) => kind(r) === 'orde').map((r) => r.o.slice().sort((x, y) => x.order - y.order).map((x) => x.w + (r.o.some((y) => y.order === 1) ? '' : x.order)).join('>')).join('|'))).size;
if (!ONLY.length) for (const [k, m] of Object.entries(STORY)) ok(verhaal(PAGES[k]) >= m, `${k.slice(0, 5)} L${k[5]}: ${verhaal(PAGES[k])} stories on five copies, ${m} are needed`);
/** the ladder of copies that the theme year of the 3 to 5 year olds counts on: the same bake (K-987) and the same season (K-998) on copy 1 to 5 of every level; frying in oil is only on the May Day copy and says who does it */
const BAKE = [/pipari/i, /laskiaispull|\bpull/i, /munk/i, /sämpylö?/i, /riesk/i], nimet = (p) => (/Nimetkää kuvat ensin([^]*?)(?:Lue ääneen|Ratkaisut)/.exec(p.full) || ['', ''])[1].split(/[,.:]\s*/).filter(Boolean);
const bakeRule = (five) => { for (let c = 0; c < 5; c++) { const st = five[c].rows.filter((r) => kind(r) === 'orde').flatMap((r) => r.o.map((x) => x.w)).join(' '); if (!BAKE[c].test(st)) return `copy ${c + 1} does not bake ${BAKE[c]}`; const v = BAKE.findIndex((b, i) => i !== c && b.test(st)); if (v >= 0) return `copy ${c + 1} also bakes ${BAKE[v]}`; if (/öljyssä/.test(st) !== (c === 2)) return `copy ${c + 1}: oil`; if (c === 2 && !/Kuuma öljy on vain aikuisen työtä/.test(five[c].full)) return 'hot oil without the adult'; } return ''; };
const LUMI = /lumi|jäljet|talvella|lumen|punatulkku/i, KESA = /mustikka|perhonen|hyttynen|käki|sudenkorento|kotilo|hämähäkki|hämähäkin|muurahai|kimalainen/i, SYKSY = /sieni|puolukat|pihlajanmarjat|keltainen|syksyllä/i, KEVAT = /silmu|vuokko|pajunkissa|kutua/i, MUUTTO = /kurki|joutsen/i;
const EI = [[LUMI, KEVAT, /mustikka|hyttynen|käki|perhonen/i], [LUMI, SYKSY, /mustikka|hyttynen|käki|kotilo/i], [LUMI, KEVAT, SYKSY], [KESA, KEVAT, SYKSY, MUUTTO, /sammal/i], [LUMI, KESA, KEVAT, SYKSY, MUUTTO]], RET = ['syysretkelle', 'kevätretkelle', 'kesäretkelle', 'talviretkelle', 'mihin vuodenaikaan tahansa'];
const seasonRule = (five) => { for (let c = 0; c < 5; c++) { const w = nimet(five[c]); if (w.length < 6) return `copy ${c + 1}: no names`; for (const r of EI[c]) { const x = w.find((y) => r.test(y)); if (x) return `copy ${c + 1}: ${x}`; } if (c < 4 && !w.some((y) => [SYKSY, KEVAT, KESA, LUMI][c].test(y))) return `copy ${c + 1} shows nothing of its season`; if (!five[c].full.includes(RET[c])) return `copy ${c + 1} does not name its season`; } return ''; };
if (!ONLY.length) for (const lv of [1, 2, 3]) { ok(!bakeRule(PAGES['K-987' + lv]), `K-987 L${lv}: ${bakeRule(PAGES['K-987' + lv])}`); ok(!seasonRule(PAGES['K-998' + lv]), `K-998 L${lv}: ${seasonRule(PAGES['K-998' + lv])}`); }
/** level 2 is a new step and not level 1 with more rows: another way of working, other columns, or questions that level 1 did not ask */
const soort = (five) => [...new Set(five.flatMap((p) => p.rows.map((r) => (r.o.length && p.table.some((c) => c.id === r.o[0].w) ? 'tabel' + p.table.length : kind(r) === 'kies' ? (DUIM(r) ? 'duim' : 'kies') : kind(r)))))].sort().join();
const zegt = (five) => new Set(five.flatMap((p) => Object.values(p.say))), stap = (a, b) => { const x = [...zegt(b)], y = zegt(a); return soort(a) !== soort(b) || !x.length || x.filter((q) => !y.has(q)).length / x.length >= 0.3; };
for (const id of IDS) if (id !== 'K-159' /* the wrong pictures are of another kind: a vest without an adult, an adult without a vest; and the ice is new */) ok(stap(PAGES[id + 1], PAGES[id + 2]), `${id}: level 2 is level 1 with more rows`);
const newRule = (a, b) => { const x = [...(a || [])]; return !x.length || !b || x.filter((q) => !b.has(q)).length / x.length >= 0.5; };
for (const id of IDS) ok(newRule(CLOSED[id + 3], CLOSED[id + 2]), `${id}: more than half of level 3 stood in level 2`);
console.log(`batch: longest of three right in ${(100 * share(allLong)).toFixed(1)} % of ${allLong.length} questions`);

/* ---------------------------------------------------------------- 5 the poisons: each rule fails on a spoiled page, the clean page passes */
const POI = []; const poison = (name, clean, dirty) => { const c = clean(), d = dirty(); POI.push(name); ok(!c && d, `POISON ${name}: ${c ? 'the clean page fails: ' + c : 'the spoiled page passes'}`); };
if (!args.includes('--no-poison') && !ONLY.length) {
  const pg = (id, lv, s = 1, f = (b) => b) => { const b = build(loadType(id), lv, s); const c = { bodyHtml: b.bodyHtml, extraPages: [{ bodyHtml: b.extraPages[0].bodyHtml }] }; const was = c.bodyHtml + c.extraPages[0].bodyHtml; f(c); if (f.length && c.bodyHtml + c.extraPages[0].bodyHtml === was) throw new Error('a poison changed nothing: ' + id); return read(c); };
  const one = (rule, id, lv, f, s = 1) => poison(`${rule} ${id} L${lv}`, () => RULES[rule](pg(id, lv, s, () => 0 || undefined), id, lv), () => RULES[rule](pg(id, lv, s, f), id, lv));
  const T = (c, a, b) => { c.extraPages[0].bodyHtml = c.extraPages[0].bodyHtml.replace(a, b); }, B = (c, a, b) => { c.bodyHtml = c.bodyHtml.replace(a, b); };
  const S6 = (id, lv, f) => [1, 2, 3, 4, 5, 6, 7, 8].find((s) => f(pg(id, lv, s, () => 0)));
  one('P1', 'K-745', 1, (c) => T(c, /Näin toimitte<\/div>/, 'undefined</div>')); one('P2', 'K-690', 1, (c) => B(c, / data-vk-right="1"/, '')); one('P2', 'K-896', 1, (c) => { let hit = false; c.bodyHtml = c.bodyHtml.replace(/<[^>]*data-vk-opt[^>]*>/g, (m) => (hit || /data-vk-right="1"/.test(m) ? m : ((hit = true), m.replace('data-vk-opt', 'data-vk-right="1" data-vk-opt')))); });
  one('P3', 'K-962', 2, (c) => { let i = 1; c.bodyHtml = c.bodyHtml.replace(/data-vk-order="\d"/g, () => `data-vk-order="${++i}"`); }); one('P3', 'K-702', 1, (c) => { let i = 5; c.bodyHtml = c.bodyHtml.replace(/data-vk-order="\d"/g, () => `data-vk-order="${--i}"`); });
  one('P4', 'K-746', 1, (c) => T(c, /(\d: )peukalo (ylös|alas)/, (m, a, b) => `${a}peukalo ${b === 'ylös' ? 'alas' : 'ylös'}`)); one('P4', 'K-964', 1, (c) => T(c, />Ratkaisut<\/div>/, '>Vastaukset</div>'));
  one('P5', 'K-746', 1, (c) => B(c, /<span class="vk-num"|data-vk-row="0"[^>]*>/, (m) => (m.endsWith('>') ? m + '<span>Lue tämä</span>' : '<span>Lue tämä</span>' + m)));
  one('P6', 'K-690', 1, (c) => { const p = read(c), r = p.rows[0]; T(c, new RegExp('(\\b' + r.num + '\\. )[^\\n<]+'), '$1Missä on ' + r.o.find((x) => x.right).w + '?'); });
  one('P7', 'K-690', 1, (c) => { const a = c.bodyHtml.split('data-vk-row="0"')[1].split('data-vk-row="1"')[0]; c.bodyHtml = c.bodyHtml.replace(c.bodyHtml.split('data-vk-row="1"')[1].split('data-vk-row="2"')[0], () => a); const m = c.extraPages[0].bodyHtml.match(/\b1\. ([^\n<]+)/)[1]; T(c, /(\b2\. )[^\n<]+/, '$1' + m); });
  one('P8', 'K-745', 3, (c) => { const w = read(c).rows[0].o.map((x) => x.w); c.bodyHtml = c.bodyHtml.split(`data-vk-w="${w[1]}"`).join(`data-vk-w="${w[0]}"`); });
  for (const [i, s] of ['Oppilaat ovat luokkahuoneessa. ', 'Tämä on testi. ', 'Onko se epäterveellistä ruokaa? ', 'Kuka on pisin? ', 'Piirrä äiti ja isä. ', 'Lapsi on tuhma. ', 'Mikä on hänen ihonvärinsä? ', 'Hän ,  sanoo. ', 'Sano “hei”. ', 'Hän tulee — ja lähtee. ', 'Merkitse rasti. ', 'Kello on 12:30. ', 'Voitte lukea Teidän kirjanne. '].entries()) one('P9', 'K-745', 1 + i % 3, (c) => T(c, /Näin toimitte<\/div>([^>]*>)/, (m) => m + s));
  one('P10', 'K-745', 1, (c) => T(c, 'Mitä lapsi harjoittelee?', 'Tavoite')); one('P11', 'K-707', 1, (c) => T(c, /116.111/, '116 112')); one('P11', 'K-145', 1, (c) => T(c, /0800.147.111/, '0800 147 112')); one('P12', 'K-746', 1, (c) => { c.bodyHtml = c.bodyHtml.replace(/ data-vk-right="1"/g, '').replace(/data-vk-w="peukalo ylös"/g, 'data-vk-w="peukalo ylös" data-vk-right="1"'); });
  const q = REG['K-745'], reg = (x, li = LI['K-745'], tt = TITLES) => regRules('K-745', x, S['K-745'], li, tt).join();
  poison('title too long', () => reg(q), () => reg({ ...q, title: q.title.repeat(3) })); poison('title twice', () => '', () => reg(q, LI['K-745'], TITLES.concat(q.title))); poison('skill sentence short', () => '', () => reg({ ...q, short: 'Lyhyt.' })); poison('skill sentence full', () => '', () => reg({ ...q, full: 'Lyhyt.' })); poison('instruction', () => '', () => reg({ ...q, lv: ['x'.repeat(95) + '.', q.lv[1], q.lv[2]] })); poison('level instruction missing', () => '', () => reg(q, null));
  for (const s of ['Ympyröi 1, 2 tai 3. Mitä sanot?', 'Mikä sopii? Ympyröi.', 'Mistä pidät? Väritä.', 'Mitkä kuuluvat yhteen? Vedä viiva.', 'Lue lause. Ympyröi kuva.', 'Mikä sopii? Rastita kuva.']) poison('no object: ' + s, () => uklar('Mikä sopii? Ympyröi yksi kuva joka riviltä.'), () => uklar(s));
  const li = (rule, id, lv, s) => poison(`${rule} ${id}: ${s}`, () => RULES[rule](pg(id, lv, 1, () => 0), id, lv), () => RULES[rule](pg(id, lv, 1, () => 0), id, lv, s));
  li('P19', 'K-172', 1, 'Piirrä, mikä auttaa sinua nukkumaan.'); li('P19', 'K-745', 3, 'Mitkä ovat samasta puusta? Piirrä alas oma löytösi.'); li('P19', 'K-746', 3, 'Kuuntele. Onko se totta? Ympyröi se. Piirrä alas retki.'); li('P19', 'K-745', 1, 'Onko se lehti vai käpy?'); li('P20', 'K-962', 2, 'Kirjoita 1, 2, 3 ja 4.'); li('P20', 'K-702', 1, 'Kirjoita 2, 3 ja 4.');
  one('P21', 'K-804', 1, (c) => B(c, /"x:uro-/g, '"s:'), S6('K-804', 1, (p) => /"x:uro-(tv-rougecourt|tv-entrevoitures|brygga|bygge|vag|parking)/.test(p.raw)));
  poison('one place', () => (placeRule([100, 110, 95]) ? '' : 'x'), () => (placeRule([200, 60, 45]) ? '' : 'x')); poison('right here, wrong there', () => (askRule([new Set(['a']), new Set(['b'])]) ? '' : 'x'), () => (askRule([new Set(['a']), new Set(['a', 'b'])]) ? '' : 'x'));
  li('P13', 'K-746', 3, 'Kuuntele. Onko se totta? Ympyröi peukalo.');
  one('P18', 'K-970', 3, (c) => { const p = read(c), r = p.rows.find((x) => p.spoken[x.num] && x.o.some((y) => /^[123]$/.test(y.w))), w = Number(r.o.find((y) => y.right).w); T(c, new RegExp('(\\b' + r.num + '\\. )[^\\n<]+'), '$1Mitä teet? ' + p.spoken[r.num][w - 1]); });
  one('P14', 'K-746', 1, (c) => T(c, /(\b1\. )[^\n<]+/, '$1Lapsi tekee väärin.')); one('P16', 'K-803', 1, (c) => { T(c, /(\b1\. )[^\n<]+/, '$1Lähdemme pyöräilemään. Mitä puemme?'); B(c, /(data-vk-opt(?![^>]*data-vk-right="1")[^>]*data-vk-w=")[^"]+/, '$1heijastin'); });
  one('P22', 'K-973', 1, (c) => { const r = read(c).rows[0], w = r.o.find((x) => x.right).w; B(c, `data-vk-w="${w}"`, 'data-vk-w="hämähäkki"'); }); one('P22', 'K-973', 2, (c) => T(c, /(\b1\. )[^\n<]+/, (m, a) => a + (/Etana|Kotilo|Kastemato/.test(m) ? 'Perhonen.' : 'Etana.'))); one('P22', 'K-973', 3, (c) => T(c, /(\b1\. )[^\n<]+/, '$1Minulla on kolme jalkaa.'));
  one('P23', 'K-983', 1, (c) => T(c, /(numero[\s\u00a0]+)(yksi|kaksi|kolme|neljä|viisi|kuusi|seitsemän|kahdeksan|yhdeksän|kymmenen)/, '$1yksitoista')); one('P23', 'K-983', 2, (c) => { const o = read(c).rows[0].o; B(c, `data-vk-w="${o[0].w}"`, `data-vk-w="numero ${o[0].order === 1 ? 20 : 0}"`); });
  one('P24', 'K-996', 1, (c) => { const o = read(c).rows[0].o, a = o.find((x) => x.order === 1).w, b = o.find((x) => x.order === 3).w; c.bodyHtml = c.bodyHtml.split(`data-vk-w="${a}"`).join('data-vk-w="@"').split(`data-vk-w="${b}"`).join(`data-vk-w="${a}"`).split('data-vk-w="@"').join(`data-vk-w="${b}"`); });
  poison('P15 one picture, two meanings', () => (eenRule('x', ['pyyhe', 'märkä pyyhe'], {}) ? '' : 'x'), () => (eenRule('x', ['pyyhe', 'huivi'], {}) ? '' : 'x'));
  poison('the longest is right', () => (longRule([1, 0, 0]) ? '' : 'x'), () => (longRule([1, 1, 0]) ? '' : 'x')); poison('the longest is never right', () => (longRule([1, 0, 0]) ? '' : 'x'), () => (longRule([0, 0, 0]) ? '' : 'x')); poison('level 3 is level 2', () => (newRule(new Set(['a', 'b']), new Set(['a'])) ? '' : 'x'), () => (newRule(new Set(['a', 'b', 'c']), new Set(['a', 'b'])) ? '' : 'x'));
  poison('the same copy', () => (new Set(PAGES['K-7451'].map((p) => p.raw)).size === 5 ? '' : 'x'), () => (new Set(PAGES['K-7451'].map((p, i) => PAGES['K-7451'][i ? i : 1].raw)).size === 5 ? '' : 'x'));
  /* the review round */
  const zegt1 = (s) => (c) => T(c, /(\b1\. )((?:[A-ZÄÖ][a-zäö]+rivi: )?)[^\n<]+/, '$1$2' + s), erbij = (s) => (c) => T(c, /Näin toimitte<\/div>([^>]*>)/, (m) => m + ' ' + s + ' ');
  one('P25', 'K-745', 1, (c) => B(c, /data-(fks|vk)-pic="[^"]+"/, 'data-vk-pic="sachunterricht/tannenzapfen"')); one('P25', 'K-158', 1, (c) => B(c, /data-(fks|vk)-pic="[^"]+"/, 'data-vk-pic="birds 2/woodpecker"')); one('P25', 'K-158', 2, zegt1('Tämä on käpytikka.')); one('P25', 'K-971', 1, zegt1('Lapsi antaa etanalle karkin.'));
  one('P25', 'K-159', 2, zegt1('Ketkä ovat valmiita?')); one('P25', 'K-158', 1, zegt1('Laulujoutsen.')); one('P25', 'K-963', 2, zegt1('Laulujoutsen.')); one('P25', 'K-707', 1, zegt1('On minun syyni, jos aikuinen huutaa.')); one('P25', 'K-707', 1, zegt1('Kerron huomenna, jos en uskalla tänään.')); one('P25', 'K-707', 3, zegt1('Joku koski minuun, vaikka sanoin ei.'));
  one('P25', 'K-697', 1, zegt1('Rampin alla on matto.')); one('P25', 'K-697', 1, erbij('Koe on reilu.')); one('P25', 'K-806', 3, erbij('En koske siihen ja kerron aikuiselle.')); one('P25', 'K-897', 1, erbij('Kuparinen kolikko jää pöydälle.')); one('P25', 'K-702', 1, erbij('Pankaa herne tai härkäpapu purkkiin.')); one('P25', 'K-172', 1, erbij('Moniste on seinällä koko viikon.')); one('P25', 'K-707', 3, erbij('Teemme kortin isänpäiväksi.'));
  one('P26', 'K-997', 3, zegt1('Heijastimen voi kiinnittää takkiin.'), S6('K-997', 3, (p) => p.rows.length && DUIM(p.rows[0]))); one('P26', 'K-997', 3, zegt1('On hyvä pitää heijastinta.'), S6('K-997', 3, (p) => p.rows.length && DUIM(p.rows[0])));
  one('P27', 'K-901', 2, (c) => { const o = read(c).rows[0].o, w = PESU[2]; c.bodyHtml = c.bodyHtml.split(`data-vk-w="${w}"`).join('data-vk-w="kuivaan kädet"'); void o; });
  one('P28', 'K-097', 1, (c) => T(c, /(\b1\. )[A-ZÄÖ][a-zäö]+rivi/, '$1Kuurivi')); one('P28', 'K-098', 1, (c) => T(c, /Lue ääneen rivi kerrallaan<\/div>([^>]*>)/, (m) => m + 'Pallorivi: '));
  one('P29', 'K-747', 3, (c) => { c.bodyHtml = c.bodyHtml.split('"s:g-congel"').join('"s:g-ombre"'); }); one('P29', 'K-968', 2, (c) => { c.bodyHtml = c.bodyHtml.split('data-vk-w="hammasharja"').join('data-vk-w="harja"'); });
  one('P30', 'K-994', 1, (c) => T(c, /suljetun oven takana/, 'sisällä')); one('P30', 'K-803', 1, (c) => T(c, /Pyöräilykypärä otetaan pois/, 'Kypärä on päässä')); one('P30', 'K-806', 1, (c) => T(c, /oma lääke mukana/, 'lääke')); one('P30', 'K-172', 1, (c) => T(c, /omassa kansiossa/, 'pöydällä'));
  const ruil = (l, a, b) => l.map((x, i) => l[i === a ? b : i === b ? a : i]), wis = (l, i, f) => l.map((x, j) => (j === i ? { ...x, full: f(x.full) } : x));
  poison('two bakes change places', () => bakeRule(PAGES['K-9872']), () => bakeRule(ruil(PAGES['K-9872'], 0, 3))); poison('hot oil without the adult', () => bakeRule(PAGES['K-9871']), () => bakeRule(wis(PAGES['K-9871'], 2, (r) => r.replace('Kuuma öljy on vain aikuisen työtä', 'Öljy on kuumaa'))));
  poison('winter in the summer', () => seasonRule(PAGES['K-9982']), () => seasonRule(ruil(PAGES['K-9982'], 2, 3))); poison('berries in the spring', () => seasonRule(PAGES['K-9981']), () => seasonRule(ruil(PAGES['K-9981'], 0, 1))); poison('the season is not named', () => seasonRule(PAGES['K-9983']), () => seasonRule(wis(PAGES['K-9983'], 1, (r) => r.replace('kevätretkelle', 'retkelle'))));
  poison('one story on five copies', () => (verhaal(PAGES['K-0943']) >= 5 ? '' : 'x'), () => (verhaal(Array(5).fill(PAGES['K-0943'][0])) >= 5 ? '' : 'x')); poison('level 2 is level 1 with more rows', () => (stap(PAGES['K-7451'], PAGES['K-7452']) ? '' : 'x'), () => (stap(PAGES['K-7451'], PAGES['K-7451']) ? '' : 'x'));
}

/* ---------------------------------------------------------------- 4 the finished print: the kit's own checks on a sample, and four spoiled pages */
async function rendered() {
  const puppeteer = require(require.resolve('puppeteer', { paths: [WG] })), { renderInstance } = require(path.join(WG, 'render/render-instance.js')), { resolveStrings, withLevelInstruction } = require(path.join(WG, 'i18n/strings.js')), out = fs.mkdtempSync(path.join(require('os').tmpdir(), 'fks-'));
  const br = await puppeteer.launch({ headless: 'new' }), page = await br.newPage(); let k = 0;
  const go = async (id, lv, v, spoil) => { const t = loadType(id), type = spoil ? Object.assign(Object.create(t), t, { build: (a, b) => { const r = t.build(a, b); r.bodyHtml = spoil(r.bodyHtml); return r; } }) : t; let st = resolveStrings(id, 'fi', t); if (withLevelInstruction) st = withLevelInstruction(st, id, lv, 'fi') || st; k++; const r = await renderInstance({ type, theme: null, difficulty: lv, locale: 'fi', strings: st, variant: v, page, outDir: out, baseName: 'x' + k }); return [].concat(r.qa.lints || [], r.qa.verify || []); };
  try {
    for (const [i, id] of IDS.entries()) if (ONLY.length || i % 6 === 0) { const lv = 1 + (i / 6 | 0) % 3, f = await go(id, lv, 6 + i % 5); ok(!f.length, `${id} L${lv} print: ${f.slice(0, 2)}`); }
    if (!ONLY.length) for (const [name, id, f] of [['a box out of the page', 'K-746', (h) => h.replace(/(data-vk-row="1"[^>]*style=")/, '$1transform:translateX(300px);')], ['a page half empty', 'K-746', (h) => h.replace(/height:\d+px/g, 'height:40px')], ['a word to read', 'K-746', (h) => h.replace('<span class="vk-num"', '<span>Lue tämä</span><span class="vk-num"')]]) { const c = await go(id, 1, 1), d = await go(id, 1, 1, f); POI.push(name); ok(!c.length && d.length, `POISON print ${name}: clean ${c.length}, spoiled ${d.length}`); }
  } finally { await br.close(); fs.rmSync(out, { recursive: true, force: true }); }
  console.log(`print: ${k} pages`);
}
(async () => {
  if (!args.includes('--no-render')) await rendered();
  console.log(`poisons: ${POI.length}`); for (const [m, c] of fails) console.log(`FAIL ${m}${c > 1 ? ` (${c}x)` : ''}`);
  console.log(`verify-fi-world-ks: ${pass} passed, ${fails.size} failed`); process.exit(fails.size ? 1 : 0);
})();
