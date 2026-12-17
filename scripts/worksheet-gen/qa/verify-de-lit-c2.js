#!/usr/bin/env node
/**
 * The gate of Batch DE-LIT-C2 (2026-12-17): the 52 German Deutsch and Kita/Vorschule pages K-777 … K-788, G1-963 … G1-965,
 * G2-975 … G2-985, G3-444 … G3-469 (types/_shared/lit-de-c2*.js).
 *
 *   node qa/verify-de-lit-c2.js [--seeds=400] [--no-render] [--no-poison] [--only=G3-445,...] [--show=60]
 *
 *   1 registry  52 types, German only (an English page is refused), title <= 70 and unique among the German titles, a
 *               German and an English instruction per level, three different level instructions, du-form, the
 *               exerciseType known to the taxonomy, copies differ
 *   2 pages     SEEDS pages a level: every item has a key; a single item has ONE right option and it is the key; a multi
 *               item's ticks are its key; every stamped answer (data-lc-calc) RECOMPUTED BY THIS GATE'S OWN CODE where a
 *               rule decides it (hyphenation, lengthening, word families, verb forms and endings, article endings,
 *               compounds and word building, sentence types, spelling strategy, tallies, dot cards, rings, one-to-one,
 *               a logic puzzle solved by trying every assignment, statements found in the text, web-page callouts,
 *               search hits, shape riddles, what was read aloud) and against the word tables otherwise; no English word,
 *               no placeholder, no internal code; Kita pages ask no reading and carry no calculation sign; a teacher
 *               page in Sie-form whose Lösung holds every key
 *   3 tells     over the SEEDS pages of a level: the right option's place, the right option the longest, one value or
 *               one side most of the time, one answer pattern on most copies, cards to order already in order
 *   4 teacher   a teacher page naming what the page lacks, a child who writes on a page without writing, closed items
 *               without a Lösung, a writing or drawing task without what counts, a Kita page without the text to read
 *   5 render    copies 1 and 2 of every level through the real print pipeline: every lint and the type's own verify
 *   6 poisons   every check spoiled once, each must fail with its own message; each against a clean control
 */
'use strict';
const path = require('path');
const fs = require('fs');
const WG = path.join(__dirname, '..');
const cheerio = require(require.resolve('cheerio', { paths: [WG] }));
const { makeRng, instanceSeed } = require(path.join(WG, 'lib', 'rng.js'));
const { loadType } = require(path.join(WG, 'lib', 'load-types.js'));
const { resolveStrings, withLevelInstruction } = require(path.join(WG, 'i18n', 'strings.js'));
const DK = require(path.join(WG, 'data', 'literacy', 'lit-de-c2-k.js'));
const D2 = require(path.join(WG, 'data', 'literacy', 'lit-de-c2-2.js'));
const D3 = require(path.join(WG, 'data', 'literacy', 'lit-de-c2-3.js'));
const DART = require(path.join(WG, 'types', '_shared', 'lit-de-c2-art.js'));

const args = process.argv.slice(2);
const opt = (k, d) => { const a = args.find((x) => x.startsWith('--' + k + '=')); return a ? a.slice(k.length + 3) : d; };
const SEEDS = Number(opt('seeds', 400));
const NO_RENDER = args.includes('--no-render');
const NO_POISON = args.includes('--no-poison');
const SHOW = Number(opt('show', 60));
const range = (p, a, b) => Array.from({ length: b - a + 1 }, (_, i) => `${p}-${a + i}`);
const ALL = [...range('K', 777, 788), ...range('G1', 963, 965), ...range('G2', 975, 985), ...range('G3', 444, 469)];
const ONLY = (opt('only', '') || '').split(',').filter(Boolean);
const IDS = ONLY.length ? ALL.filter((x) => ONLY.includes(x)) : ALL;
const BAND = (id) => id.split('-')[0];

let pass = 0;
const fails = [];
const ok = (c, msg) => { if (c) pass++; else fails.push(msg); };
const norm = (s) => String(s).replace(/­/g, '').replace(/[\s⁠ ]+/g, ' ').trim();
const THR = (p, n) => Math.max(0.12, 3.5 * Math.sqrt((p * (1 - p)) / Math.max(1, n)));
const ENGLISH = /\b(the|and|you|your|draw|circle|colou?r|write|match|check|trace|count|look|which|what|how|many|picture|yes|with|this|that|they|them|answer key)\b/i;
const DU = /\b(du|dich|dir|dein|deine|deinen|deinem|deiner|deines)\b/i;
const unquoted = (s) => s.replace(/„[^“]*“/g, ' ').replace(/"[^"]*"/g, ' ').replace(/«[^»]*»/g, ' ');

function buildPage(t, lv, seed, locale = 'de') {
  const b = t.build({ theme: null, difficulty: lv, locale, unit: null }, { rng: makeRng(instanceSeed({ typeId: t.id, theme: null, difficulty: lv, seedEpoch: 1, variant: seed })), variant: seed, seedVariant: seed });
  return { html: b.bodyHtml, extra: b.extraPages || [] };
}

/* ================================================================ the gate's own German rules */
const VOW = 'aeiouäöüy';
const fold = (s) => String(s).toLowerCase().replace(/äu/g, 'au').replace(/ä/g, 'a').replace(/ö/g, 'o').replace(/ü/g, 'u');
/** hyphenation at the end of a line (Silben: one consonant goes to the next syllable, of several only the last; ch, ck,
 *  sch, ph stay together; ei ie au eu äu ee aa oo are one vowel; a single vowel at the start is never split off) */
function hyphenate(word) {
  const w = word.toLowerCase(), units = [];
  for (let i = 0; i < w.length;) {
    const two = w.slice(i, i + 2), three = w.slice(i, i + 3);
    if (VOW.includes(w[i])) { const d = ['ei', 'ie', 'au', 'eu', 'äu', 'ee', 'aa', 'oo', 'ai'].includes(two) ? two : w[i]; units.push({ v: 1, s: d, i }); i += d.length; continue; }
    const c = three === 'sch' ? three : ['ch', 'ck', 'ph'].includes(two) ? two : w[i]; units.push({ v: 0, s: c, i }); i += c.length;
  }
  const cuts = []; const nuc = units.map((u, k) => (u.v ? k : -1)).filter((k) => k >= 0);
  for (let j = 0; j + 1 < nuc.length; j++) {
    const between = units.slice(nuc[j] + 1, nuc[j + 1]);
    if (!between.length) { cuts.push(units[nuc[j + 1]].i); continue; }
    cuts.push(between[between.length - 1].i);
  }
  const ok2 = cuts.filter((c) => !(c === 1 && VOW.includes(w[0])));
  let out = '', p = 0; for (const c of ok2) { out += word.slice(p, c) + '-'; p = c; } return out + word.slice(p);
}
/** spelling strategy of a Lernwort (the order a Grundschule teaches: ableiten, merken, verlängern, schwingen) */
function strategy(w) {
  const l = w.toLowerCase();
  if (/ä/.test(l)) return 'ableiten';
  if (/v/.test(l) || /(aa|ee|oo)/.test(l) || /[aeiouäöü]h([^aeiouäöü]|$)/.test(l)) return 'merken';
  if (/[bdg]$/.test(l)) return 'verlängern';
  return 'schwingen';
}
/** the letters that end the short form, read from the lengthened word: everything after the shared start up to the next vowel */
function lengthenGap(short, long) {
  const s = fold(short.replace(/_.*$/, '')), l = fold(long);
  if (!l.startsWith(s)) return null;
  const m = /^[^aeiouy]+/.exec(l.slice(s.length)); if (!m || !VOW.includes(l[s.length + m[0].length] || '')) return null;
  return m[0];
}
const PERS = { ich: 'e', du: 'st', er: 't', sie: 't', es: 't', wir: 'en', ihr: 't', 'die kinder': 'en' };
const endingOf = (subj, stem) => { const s = subj.toLowerCase(); const e = PERS[s] !== undefined ? PERS[s] : 't'; return /[td]$/.test(stem) && /^(st|t)$/.test(e) ? 'e' + e : e; };
const STRONG = { laufen: ['lief', 'läuft'], schwimmen: ['schwamm', 'schwimmt'], lesen: ['las', 'liest'], singen: ['sang', 'singt'], schreiben: ['schrieb', 'schreibt'], fahren: ['fuhr', 'fährt'], essen: ['aß', 'isst'] };
/** a verb form of the gate's own: regular verbs by rule, the strong ones from its own list */
function verbForm(tense, pers, inf) {
  const stem = inf.replace(/e?n$/, ''), p = pers.toLowerCase(), plural = /^(wir|die kinder|sie \(pl\))$/.test(p);
  if (STRONG[inf]) {
    if (tense === 'past') { const b = STRONG[inf][0]; return plural ? b + (/e$/.test(b) ? 'n' : 'en') : b; }
    if (/^(er|sie|es)$/.test(p) || !PERS[p]) return STRONG[inf][1];
    return stem + PERS[p];
  }
  if (tense === 'past') return stem + 'te' + (plural ? 'n' : '');
  return stem + endingOf(p, stem);
}
const ARTEND = { m: { dies: 'er', jen: 'er', mein: '', dein: '', kein: '' }, f: { dies: 'e', jen: 'e', mein: 'e', dein: 'e', kein: 'e' }, n: { dies: 'es', jen: 'es', mein: '', dein: '', kein: '' } };
const NOUN_SUFFIX = ['ung', 'heit', 'keit', 'er', 'in', 'schaft', 'nis'];
function build(parts) { const w = parts.join(''); return NOUN_SUFFIX.includes(parts[parts.length - 1]) ? w[0].toUpperCase() + w.slice(1) : w; }
/** solve the logic puzzle by trying every assignment */
function solveLogic(calc) {
  const [kidsS, itemsS, cluesS] = calc.slice(6).split('|'); const kids = kidsS.split(','), items = itemsS.split(',');
  const clues = cluesS.split(';').map((c) => { const m = /^(.+?)([=!])(.+)$/.exec(c); return { k: m[1], eq: m[2] === '=', it: m[3] }; });
  const sols = [];
  const perm = (a) => (a.length <= 1 ? [a] : a.flatMap((x, i) => perm(a.slice(0, i).concat(a.slice(i + 1))).map((p) => [x].concat(p))));
  for (const p of perm(items)) { const has = Object.fromEntries(kids.map((k, i) => [k, p[i]])); if (clues.every((c) => (has[c.k] === c.it) === c.eq)) sols.push(has); }
  return sols;
}
const stemWords = (s) => fold(s).replace(/[^a-zß ]/g, ' ').split(' ').filter((x) => x.length >= 4).map((x) => x.slice(0, 5));
const ORD3 = ['Zuerst', 'Dann', 'Zum Schluss'];
const KITA_CITY = new Set(DK.CITY.map((x) => x[1])), KITA_COUNTRY = new Set(DK.COUNTRY.map((x) => x[1]));

/* ================================================================ the gate's own tables of the fix round (2026-12-17) */
// fault class 2, distractors that also fit: what each device can do; a wrong device that can do it too is a second answer
const CAN = { telefon: ['sprechen', 'nachricht', 'internet', 'video', 'sendung', 'musik'], radio: ['musik', 'musik-ohne-bildschirm'], fernseher: ['sendung', 'video', 'musik'],
  tablet: ['nachricht', 'internet', 'video', 'sendung', 'musik'], computer: ['nachricht', 'internet', 'video', 'sendung', 'musik'], buch: ['lesen', 'lesen-ohne-strom'] };
const DEV_KEY = { Telefon: 'telefon', Radio: 'radio', Fernseher: 'fernseher', Tablet: 'tablet', Computer: 'computer', Buch: 'buch' };
// every way a line may be said that a teacher would accept (a wrong option in this list fits as well)
const FEEL_FITS = { 'Hurra, wir haben gewonnen!': ['fröhlich und laut'], 'Mein Eis ist runtergefallen …': ['traurig und leise', 'wütend und laut'],
  'Wer hat meinen Turm kaputt gemacht?': ['wütend und laut', 'traurig und leise'], 'Pssst, das Baby schläft.': ['leise und vorsichtig'], 'Ich bin sooo müde …': ['müde und langsam'] };
// the genders of the G2-983 nouns (the ending after ein / eine)
const GENUS = { Ball: 'm', Hund: 'm', Hut: 'm', Kuchen: 'm', Jacke: 'f', Blume: 'f', Tasse: 'f', Mütze: 'f', Auto: 'n', Haus: 'n', Buch: 'n', Bett: 'n' };
const ADJ_END = { m: 'er', f: 'e', n: 'es' };
// fault class 1, a second right order: two steps that both add something, where the later neither names a thing of the
// earlier nor points back to it with darauf / hinein / darin / daran (unless the earlier does the same), may swap
const ADD_VERB = /\b(gieße|gebe|schütte|streue|lege|fülle|streiche|tue|tropfe|mische)\b/i;
const BACK = /\b(darauf|hinein|darin|daran|darüber)\b/i;
const nounsOf = (s) => (s.match(/(?<=\S\s)[A-ZÄÖÜ][a-zäöüß]+/g) || []).filter((w) => !/^(Ich|Du|Er|Sie|Es|Wir|Ihr)$/.test(w));
function maySwap(a, b) {
  if (!ADD_VERB.test(a) || !ADD_VERB.test(b)) return false;
  const na = nounsOf(a), nb = nounsOf(b);
  if (nb.some((w) => na.includes(w))) return false;
  const ba = (BACK.exec(a) || [])[1], bb = (BACK.exec(b) || [])[1];
  return !bb || (ba && ba.toLowerCase() === bb.toLowerCase());
}
function orderSwapFaults(steps, PN) { const f = []; for (let i = 0; i + 1 < steps.length; i++) if (maySwap(steps[i], steps[i + 1])) f.push(`${PN}: steps ${i + 1} and ${i + 2} may swap («${steps[i]}» / «${steps[i + 1]}»): a second right order`); return f; }
// fault class 3, colours: the top view keeps the colour of the library picture (hue measured from the picture)
const rgbHsv = (hex) => { const n = parseInt(hex.replace('#', ''), 16), r = (n >> 16) / 255, g = ((n >> 8) & 255) / 255, b = (n & 255) / 255; const mx = Math.max(r, g, b), mn = Math.min(r, g, b), d = mx - mn; let h = 0; if (d) h = mx === r ? ((g - b) / d) % 6 : mx === g ? (b - r) / d + 2 : (r - g) / d + 4; return { h: (h * 60 + 360) % 360, s: mx ? d / mx : 0, v: mx }; };
let LIB_COL = null;
/** the main colour of each top-view library picture, measured once with sharp in a child process (the gate stays sync) */
function libColours() {
  if (LIB_COL) return LIB_COL;
  const lib = path.join(WG, '..', '..', 'image library');
  const files = Object.fromEntries(DK.TOPS.map((x) => [x[2], path.join(lib, x[0] + '.png')]));
  const src = `const sharp=require(${JSON.stringify(path.join(WG, '..', '..', 'node_modules', 'sharp'))});(async()=>{const o={};for(const [k,f] of Object.entries(${JSON.stringify(files)})){const {data,info}=await sharp(f).ensureAlpha().resize(96,96,{fit:'inside'}).raw().toBuffer({resolveWithObject:true});let sat=0,all=0;const bins=new Array(12).fill(0);for(let i=0;i<data.length;i+=4){if(data[i+3]<128)continue;const r=data[i]/255,g=data[i+1]/255,b=data[i+2]/255,mx=Math.max(r,g,b),mn=Math.min(r,g,b),d=mx-mn;all++;if(mx<0.25||d/mx<0.35)continue;sat++;let h=mx===r?((g-b)/d)%6:mx===g?(b-r)/d+2:(r-g)/d+4;h=(h*60+360)%360;bins[Math.floor(h/30)%12]++;}const k2=bins.indexOf(Math.max(...bins));o[k]={satShare:sat/all,hue:k2*30+15};}process.stdout.write(JSON.stringify(o));})();`;
  LIB_COL = JSON.parse(require('child_process').execFileSync(process.execPath, ['-e', src], { encoding: 'utf8' }));
  return LIB_COL;
}
function topColourFault(kind, col) {
  const L = libColours()[kind]; if (!L) return `no library colour for «${kind}»`;
  const c = rgbHsv(col || '#000000');
  if (L.satShare < 0.25) return c.s > 0.3 ? `the top view of «${kind}» is drawn in a strong colour (${col}); the picture beside it has hardly any colour` : '';
  const dh = Math.min(Math.abs(c.h - L.hue), 360 - Math.abs(c.h - L.hue));
  return c.s < 0.3 || dh > 40 ? `the top view of «${kind}» is drawn in ${col}; the picture beside it is mainly hue ${L.hue}°` : '';
}

/* ================================================================ one item: the gate's expected answer */
const TOLD = {};
/** returns { want, kind: 'own'|'table' } or { fault } or null (a judgement item: one right answer only) */
function expect(calc, c) {
  const [pfx, ...rest] = calc.split(':'), a = rest.join(':');
  const own = (want) => ({ want: String(want), kind: 'own' }), tab = (want) => ({ want: String(want), kind: 'table' });
  switch (pfx) {
    case 'erde': case 'haltung': return own(a === '1' ? 'ja' : 'nein');
    case 'frag': return own(a === '1' ? 'allein' : 'erst fragen');
    case 'reicht': { const [k, n] = rest.map(Number); if (c.counts.join(',') !== `${k},${n}`) return { fault: `the drawing shows ${c.counts.join(' and ')} pictures, the stamp ${k} and ${n}` }; return own(n >= k ? 'ja' : 'nein'); }
    case 'dots': { const n = Number(a); if (c.counts[0] !== n) return { fault: `the picture row shows ${c.counts[0]}, the stamp ${n}` }; if (Number(c.rightAttr('data-lc-dots')) !== n) return { fault: `the right dot card has ${c.rightAttr('data-lc-dots')} dots` }; return own(n); }
    case 'strich': { const n = Number(a); if (c.tally !== n) return { fault: `the tally shows ${c.tally} marks, the stamp ${n}` }; if (Number(c.rightAttr('data-lc-dots')) !== n) return { fault: `the right dot card has ${c.rightAttr('data-lc-dots')} dots` }; return own(n); }
    case 'kette': { const [mm, l] = rest; const ns = l.split(',').map(Number); const t = mm === 'max' ? Math.max(...ns) : Math.min(...ns); if (ns.filter((x) => x === t).length !== 1) return { fault: 'two chains of the same length' }; if (Number(c.rightAttr('data-lc-rings')) !== t) return { fault: `the right chain has ${c.rightAttr('data-lc-rings')} rings` }; return own(`${t} Ringe`); }
    case 'oben': { if (c.rightAttr('data-lc-top') !== a) return { fault: `the right top view is «${c.rightAttr('data-lc-top')}», the thing is «${a}»` }; const cf = topColourFault(a, c.rightAttr('data-lc-col')); if (cf) return { fault: cf }; const cols = new Set(c.optAttrs('data-lc-col').filter(Boolean)); if (cols.size > 1) return { fault: `the options differ in colour (${[...cols].join(' ')}): the colour gives the top view away` }; return own(c.key); }
    case 'tuer': { const n = Number(a); if (c.gaps !== n) return { fault: `the chain shows ${c.gaps} missing rings, the stamp ${n}` }; if (Number(c.rightAttr('data-lc-dots')) !== n) return { fault: `the right dot card has ${c.rightAttr('data-lc-dots')} dots` }; return own(n); }
    case 'band': { const want = a === 'tiefer' ? 'dick' : a === 'höher' ? 'dünn' : null; if (!want) return { fault: `unknown question «${a}»` }; return c.rightAttr('data-lc-band') === want ? own(c.key) : { fault: `the ${a} band is the ${want} one; the right option shows the ${c.rightAttr('data-lc-band')} one` }; }
    case 'zwei': { const [day, place] = a.split('|'); const who = c.teach.split(/(?<=\.)\s+/).filter((s) => / ist am Montag /.test(s) && s.includes(`am ${day} ${place}`)).map((s) => s.split(' ')[0]); const elsewhere = c.teach.split(/(?<=\.)\s+/).filter((s) => / ist am Montag /.test(s) && s.includes(place) && !s.includes(`am ${day} ${place}`)).length; if (who.length !== 1) return { fault: `${who.length} children are ${place} on ${day}` }; if (!elsewhere) return { fault: `only one fact is needed (no other child is ever ${place})` }; return own(who[0]); }
    case 'endung': { const [art, noun, adj] = rest; const g = GENUS[noun]; if (!g) return { fault: `the gate does not know the gender of «${noun}»` }; if ((g === 'f') !== (art === 'eine')) return { fault: `«${art} ${noun}» has the wrong article` }; return own(adj + ADJ_END[g]); }
    case 'dev': { const need = a, mk = (n) => DEV_KEY[n]; const r = mk(c.key); if (!r || !CAN[r].includes(need)) return { fault: `the right device «${c.key}» cannot do «${need}»` }; const also = c.optNames.filter((n) => n !== norm(c.key) && mk(n) && CAN[mk(n)].includes(need)); return also.length ? { fault: `the wrong option «${also[0]}» can do «${need}» too: a second right answer` } : own(c.key); }
    case 'feel': { const fits = FEEL_FITS[a]; if (!fits) return { fault: `the gate does not know the line «${a}»` }; const also = c.optNames.filter((n) => n !== norm(c.key) && fits.includes(n)); if (also.length) return { fault: `the wrong option «${also[0]}» fits the line too` }; return fits.includes(norm(c.key)) ? own(c.key) : { fault: `«${c.key}» does not fit the line` }; }
    case 'blase': { const [fi, pi] = rest.map(Number); const Fb = D3.FABLES[fi]; const P = Fb && Fb.panels[pi]; if (!P) return { fault: 'unknown fable panel' }; const same = Fb.panels.filter((q) => q[2] === P[2]).map((q) => norm(q[1])); const also = c.optNames.filter((n) => n !== norm(c.key) && same.includes(n)); if (also.length) return { fault: `the wrong bubble «${also[0]}» is a line of ${P[2]} too: a second right answer` }; return own(P[1]); }
    case 'who': { const [fi, pi] = rest.map(Number); const Fb = D3.FABLES[fi]; const P = Fb && Fb.panels[pi]; if (!P) return { fault: 'unknown fable panel' }; const q = (/„([^“]+)“/.exec(c.near) || [])[1]; const bare = (s) => norm(s).replace(/[.!?…]+$/, ''); if (!q || !norm(Fb.text).includes(bare(q))) return { fault: `the quote «${q}» is not word for word in the fable` }; return own(P[2]); }
    case 'land': return tab(KITA_CITY.has(a) ? 'Stadt' : KITA_COUNTRY.has(a) ? 'Land' : '#unknown');
    case 'kiste': { const b = DK.BOXES.find((x) => x.items.some((y) => y[1] === a)); return tab(b ? b.label[1] : '#unknown'); }
    case 'medium': { const m = DK.MEDIA.find((x) => x[1] === a); return tab(m ? DK.MEDIA_HEADS[m[2]][1] : '#unknown'); }
    case 'essen': { const f = DK.FOOD_TOOLS.find((x) => x.name === a); return tab(f ? f.r[1] : '#unknown'); }
    case 'ort': return tab(a);
    case 'zeichen': { const s = DK.PLACE_SIGNS.find((x) => x[1] === a); return tab(s ? s[2] : '#unknown'); }
    case 'bau': { const b = DK.BUILD.find((x) => x.inst[1] === a); return tab(b ? b.r[1] : '#unknown'); }
    case 'hilfe': { const h = DK.NEED_HELP.find((x) => x.ask === a); return tab(h ? h.r[1] : '#unknown'); }
    case 'bzb': return own({ bild: 'Bild', zahl: 'Zahl', buchstabe: 'Buchstabe', wort: 'Wort' }[a]);
    case 'gleich': return own(a);
    case 'lueckenwort': { const x = DK.CLOZE.find((y) => y[0] === a); return tab(x ? x[1] : '#unknown'); }
    case 'richtig': return tab(a);
    case 'web': { const L = c.callout[a]; return L ? own(L) : { fault: `no callout on the part «${a}»` }; }
    case 'logic': { const s = solveLogic(calc); if (s.length !== 1) return { fault: `the puzzle has ${s.length} solutions` }; const kid = Object.keys(s[0]).find((k) => new RegExp('(^|\\s)' + k + ' hat').test(c.near)); return kid ? own(s[0][kid]) : { fault: 'no child named beside the box' }; }
    case 'pack': { const want = a.split('|')[0].split(','); if (!want.every((x) => c.teach.includes(x) || c.teach.toLowerCase().includes(x.toLowerCase()))) return { fault: `«${want.join(', ')}» is not in the text read aloud` }; return own(c.optNames.map((x) => (want.includes(x) ? '1' : '0')).join('')); }
    case 'eat': { const [k, f] = a.split('='); const m = new RegExp(k + ' isst ([^.]+)\\.').exec(c.teach); if (!m) return { fault: `«${k} isst …» is not read aloud` }; return m[1].toLowerCase().includes(f.toLowerCase()) ? own(f) : { fault: `${k} eats «${m[1]}» in the text, the key is ${f}` }; }
    case 'howto': case 'story': case 'letter': case 'copy': return own(Number(a) + 1);
    case 'ord': { const [i, n] = a.split('/').map(Number); return own(i === 0 ? ORD3[0] : i === n - 1 ? ORD3[2] : ORD3[1]); }
    case 'raetsel': { const m = /Ich bin (groß|klein), (\S+) und (\S+)\./.exec(c.near); if (!m) return { fault: 'the riddle cannot be read' }; const want = `${m[1]},${m[2]},${m[3]}`; const fits = c.optAttrs('data-lc-attr').filter((x) => x === want).length; if (fits !== 1) return { fault: `${fits} shapes fit the riddle` }; return c.rightAttr('data-lc-attr') === want ? own(c.key) : { fault: `the right shape is «${c.rightAttr('data-lc-attr')}», the riddle «${want}»` }; }
    case 'era': { const x = D2.ER_A.find((y) => y[0] === a); return tab(x ? x[1] : '#unknown'); }
    case 'rword': return tab(a);
    case 'strat2': return own(strategy(a));
    case 'hit': { const L = c.hits[a]; if (!L) return { fault: `no hit of kind ${a}` }; if (a === 'ad' && !c.adBadge) return { fault: 'the advert hit has no «Anzeige»' }; return own(L); }
    case 'satz-inf': return null;
    case 'abschrift': { if (!c.near.includes(a)) return { fault: `the sentence does not contain «${a}»` }; return tab(D3.COPY_ERR[a]); }
    case 'satz': { if (a !== '') { const want = D3.SATZARTEN[Number(a)]; const end = (/([.?!])\s*$/.exec(c.near.replace(/(Aussagesatz|Fragesatz|Ausrufesatz|Aufforderungssatz|\s)+$/, '')) || [])[1]; if (end === '?' && want !== 'Fragesatz') return { fault: 'a question mark, the key ' + want }; return own(want); } const best = c.sents.map((s, i) => [stemWords(s).filter((w) => stemWords(c.near).includes(w)).length, i + 1]).sort((x, y) => y[0] - x[0]); if (!best.length) return { fault: 'no numbered text' }; if (best[1] && best[1][0] === best[0][0]) return null; return own(best[0][1]); }
    case 'tally': return c.tallyHere === null ? { fault: 'no tally beside the box' } : own(c.tallyHere);
    case 'most': case 'least': { const vs = c.survey.map((x) => x[1]); const t = pfx === 'most' ? Math.max(...vs) : Math.min(...vs); if (vs.filter((x) => x === t).length !== 1) return { fault: 'two rows tie' }; return own(c.survey.find((x) => x[1] === t)[0]); }
    case 'diff': { const [x, y] = rest.map(Number); const q = /„([^“]+)“ gewählt als „([^“]+)“/.exec(c.near); if (!q) return { fault: 'the question cannot be read' }; const g = Object.fromEntries(c.survey); if (g[q[1]] !== x || g[q[2]] !== y) return { fault: `the tally shows ${g[q[1]]} and ${g[q[2]]}, the stamp ${x} and ${y}` }; return own(x - y); }
    case 'sum': { const vs = a.split(',').map(Number); if (vs.join(',') !== c.survey.map((x) => x[1]).join(',')) return { fault: 'the sum is not of the tally shown' }; return own(vs.reduce((p, q) => p + q, 0)); }
    case 'hw': { if (c.hw !== a) return { fault: `the sample shows the fault «${c.hw}», the stamp «${a}»` }; return tab(D3.HW_FAULT[a]); }
    case 'wc': case 'bwa': return own({ N: 'Nomen', V: 'Verb', A: 'Adjektiv' }[a]);
    case 'tense': { const [t, p, inf] = rest; return own(verbForm(t, p, inf)); }
    case 'past': { const [p, inf] = rest; return own(verbForm('past', p, inf)); }
    case 'end': { const [subj, stem] = rest; return own(endingOf(subj, stem)); }
    case 'art': { const [stem, g] = rest; const w = stem + ARTEND[g][stem]; return own(c.key[0] === c.key[0].toUpperCase() ? w[0].toUpperCase() + w.slice(1) : w); }
    case 'punkt': return own(['.', '?', '!'][Number(a)]);
    case 'wirk': return own(D3.WIRKUNG[Number(a)]);
    case 'build': return own(build(a.split('|')));
    case 'komp': { const [x, y] = a.split('|'); const want = x + y.toLowerCase(); const C = D3.COMPOUNDS.find((z) => z[4] === c.key); return C && want !== c.key && C[1] === 'N' ? { fault: `${x} + ${y} gives ${want}` } : own(C && C[1] !== 'N' ? c.key : want); }
    case 'kart': { const C = D3.COMPOUNDS.find((z) => z[2] === a); return C ? own({ m: 'der', f: 'die', n: 'das' }[C[3]]) : { fault: `the Grundwort ${a} is unknown` }; }
    case 'teil1': { const C = D3.COMPOUNDS.find((z) => z[4] === a); return C ? tab(C[0]) : { fault: 'unknown compound' }; }
    case 'teil2': { if (!fold(a).endsWith(fold(c.key))) return { fault: `«${c.key}» is not the end of ${a}` }; return own(c.key); }
    case 'lang': { const [short, long] = rest; const g = lengthenGap(short, long); return g ? own(g) : { fault: `${long} does not lengthen ${short}` }; }
    case 'long': { const g = lengthenGap(a, c.key); return g ? own(c.key) : { fault: `«${c.key}» does not lengthen ${a}` }; }
    case 'fix': { const k = fold(c.key); return fold(a).startsWith(k.slice(0, -1)) && k.length < fold(a).length ? own(c.key) : { fault: `«${c.key}» is not the short form of ${a}` }; }
    case 'pair': case 'gap': case 'um': return tab(c.key);
    case 'fam': { const root = fold(a).replace(/e?n$/, ''); const out = c.optNames.filter((x) => !fold(x).includes(root)); return out.length === 1 ? own(out[0]) : { fault: `${out.length} options outside the family «${root}»` }; }
    case 'wstamm': return fold(c.near).includes(fold(c.key)) ? own(c.key) : { fault: `the stem «${c.key}» is not in the word` };
    case 'trenn': case 'trennw': return own(hyphenate(c.key.replace(/-/g, '')));
    case 'kartei': { const [f, k] = rest.map(Number); return own(k ? (f >= 3 ? 'aus der Kartei' : `Fach ${f + 1}`) : 'Fach 1'); }
    default: return null;
  }
}

/* ================================================================ 2. pages */
function itemCtx($, it, built) {
  const card = it.closest('.l2-card').length ? it.closest('.l2-card') : it.parent().parent();
  const opts = it.find('[data-c3-opt]');
  const right = opts.filter((j, o) => $(o).attr('data-c3-right') === '1').first();
  const rightCell = right.parent().length ? right.parent() : right;
  const near = norm(card.text());
  const teach = norm(built.extra.map((x) => cheerio.load((x.bodyHtml || '').replace(/></g, '> <'), null, false).root().text()).join(' '));
  const optCell = (o) => { const p = $(o).parent(); return p.find('svg,[data-lc-top],[data-lc-attr]').length ? p : $(o).closest('div'); };
  const callout = {}; $('[data-lc-callout]').each((j, e) => { callout[$(e).attr('data-lc-part')] = $(e).attr('data-lc-callout'); });
  const hits = {}; let adBadge = false; card.find('[data-lc-hit]').each((j, e) => { hits[$(e).attr('data-lc-hit')] = 'ABCD'[j]; if ($(e).attr('data-lc-hit') === 'ad') adBadge = /Anzeige/.test($(e).text()); });
  const survey = $('[data-lc-tally]').filter((j, e) => !$(e).closest('[data-lc-hits]').length).map((j, e) => [[norm($(e).parent().prev().text()), Number($(e).attr('data-lc-tally'))]]).get();
  const tallyRow = it.closest('div').parent().find('[data-lc-tally]').first();
  return {
    key: it.attr('data-c3-key'), near, teach, callout, hits, adBadge, survey,
    counts: card.find('[data-lc-count]').map((j, e) => Number($(e).attr('data-lc-count'))).get(),
    tally: Number(card.find('[data-lc-tally]').first().attr('data-lc-tally')),
    tallyHere: tallyRow.length ? Number(tallyRow.attr('data-lc-tally')) : null,
    hw: card.find('[data-lc-hw]').first().attr('data-lc-hw'),
    gaps: card.find('[data-lc-gap]').length,
    sents: $('[data-lc-sent]').map((j, e) => norm($(e).text())).get(),
    optNames: opts.map((j, o) => norm($(o).attr('data-c3-opt'))).get(),
    rightAttr: (a) => { const s = optCell(right[0]).find(`[${a}]`).first(); return s.length ? s.attr(a) : (rightCell.find(`[${a}]`).first().attr(a)); },
    optAttrs: (a) => opts.map((j, o) => optCell(o).find(`[${a}]`).first().attr(a)).get(),
  };
}
function pageFaults(id, lv, built, T) {
  const f = [], $ = cheerio.load(built.html, null, false), PN = `${id} L${lv}`;
  const $t = cheerio.load(built.html.replace(/></g, '> <'), null, false); $t('style,script').remove(); const $k = cheerio.load(built.html.replace(/></g, '> <'), null, false); $k('style,script,.c3-num').remove(); const kidText = norm($k.root().text()); const text = norm($t.root().text());
  if (ENGLISH.test(unquoted(text).replace(/\b(Bus|Start|Ziel|Computer|Tablet|Taxi|Baby|Pizza|Sofa|Hut)\b/g, ''))) f.push(`${PN}: an English word on the page («${(ENGLISH.exec(unquoted(text)) || [''])[0]}»)`);
  if (/\{|\}|undefined|NaN|\[object/.test(text)) f.push(`${PN}: a placeholder on the page`);
  // no drawing slot is left: every picture is a library picture, an accepted drawing or a drawing in code (2026-12-17)
  $('[data-s1-slot]').each((i, e) => f.push(`${PN}: a drawing slot «${$(e).attr('data-s1-slot')}» is left on the page`));
  // fault class 5, one quotation style: German „…“ only, never «…» or straight quotes, on the child's and the teacher's page
  { const tt = norm(built.extra.map((x) => cheerio.load((x.bodyHtml || '').replace(/></g, '> <'), null, false).root().text()).join(' ')); for (const [where, s] of [['child page', text], ['teacher page', tt]]) { const m = /[«»"]/.exec(s); if (m) f.push(`${PN}: another quotation mark «${m[0]}» on the ${where} (German „…“ only)`); } }
  if (BAND(id) === 'K' && /[+−=×·]|\d/.test(kidText)) f.push(`${PN}: a numeral or calculation sign on a Vorschule page («${(/[+−=×·]|\d+/.exec(kidText) || [''])[0]}»)`);
  // a Kita page asks no reading: every option shows a picture, a face, dots or a tick box, never a word alone
  if (BAND(id) === 'K') $('[data-c3-opt]').each((i, o) => { const hasPic = $(o).find('img,svg,image').length; const t = norm($(o).text()); if (!hasPic && t) f.push(`${PN}: a word option «${t}» on a Kita page (reading demanded)`); });
  const orderGroups = {}, orderTexts = {};
  $('[data-c3-item]').each((i, el) => {
    const it = $(el), name = it.attr('data-c3-item'), key = it.attr('data-c3-key');
    if (key === undefined || key === '') { f.push(`${PN} ${name}: no key`); return; }
    const opts = it.find('[data-c3-opt]'), multi = it.attr('data-c3-multi') !== undefined;
    const rights = opts.map((j, o) => ($(o).attr('data-c3-right') === '1' ? j : -1)).get().filter((x) => x >= 0);
    const texts = opts.map((j, o) => norm($(o).attr('data-c3-opt'))).get();
    if (opts.length && !multi) {
      if (rights.length !== 1) f.push(`${PN} ${name}: ${rights.length} right options`);
      else if (texts[rights[0]] !== norm(key)) f.push(`${PN} ${name}: the right option «${texts[rights[0]]}» is not the key «${key}»`);
      if (new Set(texts).size !== texts.length) f.push(`${PN} ${name}: two options read the same`);
      if (rights.length === 1 && T) {
        const g = `${name.replace(/\d+$/, '').replace(/[a-z]+$/, '')}|${opts.length}`;
        (T.pos[g] = T.pos[g] || []).push(rights[0]); (T.sets[g] = T.sets[g] || new Set()).add(texts.join('|'));
        const lens = texts.map((x) => x.length), shown = opts.toArray().every((o) => !$(o).parent().find('img,svg,image').length || norm($(o).text())); if (shown && new Set(lens).size > 1) (T.len[g] = T.len[g] || []).push(lens[rights[0]] === Math.max(...lens) && lens.filter((x) => x === Math.max(...lens)).length === 1 ? 1 : 0);
        if (texts.every((x) => /^\d+$/.test(x)) && opts.length >= 3) { const vs = texts.map(Number), r = vs[rights[0]]; (T.vals[g] = T.vals[g] || []).push(r); (T.side[g] = T.side[g] || []).push(r === Math.min(...vs) ? 'min' : r === Math.max(...vs) ? 'max' : 'mid'); }
      }
    }
    if (multi) { const bits = opts.map((j, o) => ($(o).attr('data-c3-right') === '1' ? '1' : '0')).get().join(''); if (bits !== key) f.push(`${PN} ${name}: the ticks ${bits} are not the key ${key}`); if (!/0/.test(bits) || !/1/.test(bits)) f.push(`${PN} ${name}: every picture or none is right`); }
    const calc = it.attr('data-lc-calc') || it.find('[data-lc-calc]').first().attr('data-lc-calc');
    if (!calc) { (TOLD['(judgement)'] = TOLD['(judgement)'] || { own: 0, table: 0, none: 0 }).none++; return; }
    const pfx = calc.split(':')[0];
    if (/^(howto|story|letter|copy)$/.test(pfx)) { const grp = it.parent().parent().parent(); const gk = pfx + '#' + (grp.index ? grp.index() : 0); (orderGroups[gk] = orderGroups[gk] || []).push(Number(key)); (orderTexts[gk] = orderTexts[gk] || []).push([Number(key), norm(it.parent().text())]); }
    const tc = (TOLD[pfx] = TOLD[pfx] || { own: 0, table: 0, none: 0 });
    const e = expect(calc, itemCtx($, it, built));
    if (!e) { tc.none++; return; }
    if (e.fault) { f.push(`${PN} ${name}: ${calc.slice(0, 80)} — ${e.fault}`); return; }
    tc[e.kind]++;
    if (/^#/.test(e.want)) { f.push(`${PN} ${name}: ${calc.slice(0, 80)} — the gate finds ${e.want}`); return; }
    if (norm(e.want) !== norm(key)) f.push(`${PN} ${name}: ${calc.slice(0, 90)} — the gate computes «${e.want}», the key is «${key}»`);
  });
  for (const [g, ks] of Object.entries(orderGroups)) { if (ks.length >= 3) { const sorted = ks.slice().sort((a, b) => a - b); if (sorted.join(',') !== ks.map((x, i) => i + 1).sort((a, b) => a - b).join(',')) f.push(`${PN}: the cards of ${g.split('#')[0]} are not numbered 1-${ks.length}`); if (ks.every((x, i) => x === i + 1)) f.push(`${PN}: the cards of ${g.split('#')[0]} already stand in order`); } }
  // fault class 1, a second right order: the steps in their right order, two neighbours that may swap
  for (const [g, ts] of Object.entries(orderTexts)) f.push(...orderSwapFaults(ts.slice().sort((a, b) => a[0] - b[0]).map((x) => x[1]), `${PN} ${g.split('#')[0]}`));
  // … and on the sort side: an opinion row is what someone finds, never a fact about the speaker (Ich habe Angst …)
  $('[data-c3-item]').each((i, el) => { if (norm($(el).attr('data-c3-key') || '') !== 'Meinung') return; const row = norm($(el).closest('.l2-card').length ? $(el).closest('.l2-card').text() : $(el).parent().text()); if (/sagt: (Ich|Mir|Mich|Mein)\b/.test(row)) f.push(`${PN}: the opinion row «${row.slice(0, 70)}» is a fact about the speaker: two answers`); });
  $('[data-lc-calc]').each((i, el) => { if (!$(el).closest('[data-c3-item]').length && !$(el).is('[data-c3-item]')) f.push(`${PN}: a stamped answer outside an item (${$(el).attr('data-lc-calc').slice(0, 40)})`); });
  // the teacher page: Sie-form, the Lösung holds every key, the Kita text to read aloud
  const tp = built.extra.filter((x) => /data-c3-teacherpage|Lehrkraft/.test((x.bodyHtml || '') + (x.title || '')));
  const ttext = norm(tp.map((x) => cheerio.load((x.bodyHtml || '').replace(/></g, '> <'), null, false).root().text()).join(' '));
  // the Sie-form check reads the teacher page without the texts read to the child and without the keys (the child's own words)
  let tsie = norm(tp.map((x) => { const q = cheerio.load((x.bodyHtml || '').replace(/></g, '> <'), null, false); q('[data-c3-read]').remove(); return q.root().text(); }).join(' '));
  $('[data-c3-item]').each((i, el) => { const k = norm($(el).attr('data-c3-key') || ''); if (k.length > 2) tsie = tsie.split(k).join(' '); });
  if ($('[data-c3-item]').length) {
    if (!tp.length) f.push(`${PN}: no teacher page`);
    else $('[data-c3-item]').each((i, el) => { const k = norm($(el).attr('data-c3-key') || ''); if (k && !ttext.includes(k) && !/^[01]+$/.test(k)) f.push(`${PN}: the Lösung lacks «${k}»`); });
  }
  // the items of a part are lettered a, b, c … without a gap, and the Lösung lists as many items as the page shows
  const labs = {}; $('[data-c3-item]').each((i, el) => { const m = /^(\d+)([a-z])$/.exec($(el).attr('data-c3-item') || ''); if (m) (labs[m[1]] = labs[m[1]] || []).push(m[2]); });
  for (const [p, ls] of Object.entries(labs)) {
    const want = ls.map((x, i) => 'abcdefghijklmnopqrstuvwxyz'[i]).join('');
    if (ls.slice().sort().join('') !== want) f.push(`${PN}: the items of part ${p} are lettered ${ls.join('')}, not ${want}`);
    const seg = new RegExp('Aufgabe ' + p + ': (a\\) (?:(?!Aufgabe \\d).)*)').exec(ttext);
    if (seg) { const n = (seg[1].match(/(?:^|· )[a-z]\) /g) || []).length; if (n !== ls.length) f.push(`${PN}: the Lösung of part ${p} lists ${n} items, the page ${ls.length}`); }
  }
  if (DU.test(unquoted(tsie))) f.push(`${PN}: the teacher page says «du» in «${(/[^.:]*\b(du|dich|dir|dein\w*)\b[^.]*/i.exec(unquoted(tsie)) || [''])[0].trim().slice(0, 90)}»`);
  if (BAND(id) === 'K' && $('[data-c3-item]').length && !/vor|Nennen Sie|Zum Vorlesen/.test(ttext)) f.push(`${PN}: a Kita page whose teacher page says nothing to read aloud`);
  f.push(...wholePageFaults(id, lv, built, PN, text, ttext));
  return f;
}
/** the page as a whole: codes, task numbers, the same task twice, the levels step up */
function wholePageFaults(id, lv, built, PN, child, teach) {
  const f = [], $ = cheerio.load(built.html, null, false);
  const all = child + ' ' + teach;
  const CODE = /\[\[|\b[a-z]+_[a-z]+\b|\b[a-z]+[A-Z][a-z]+\b|\b(slot|theme|calc|undefined)\b:|\b(ok|ad|other)\b:|@[a-z]+-[a-z]+/;
  if (CODE.test(all)) f.push(`${PN}: an internal code on the page («${(CODE.exec(all) || [''])[0]}»)`);
  let sec = 1; $('.c3-num, [data-c3-item]').each((i, e) => { if ($(e).is('.c3-num')) { sec = Number(norm($(e).text())) || sec; return; } const n = Number((/^(\d+)/.exec($(e).attr('data-c3-item')) || [])[1]); if (n && n !== sec) f.push(`${PN}: item ${$(e).attr('data-c3-item')} stands under task ${sec}`); });
  // the same task twice (the same question text and the same options)
  const seen = new Set();
  $('[data-c3-item]').each((i, e) => { const it = $(e); if (!it.find('[data-c3-opt]').length) return; const card = it.closest('.l2-card'); const cl = cheerio.load($.html(card.length ? card : it.parent()) || '', null, false); cl('[data-c3-item]').removeAttr('data-c3-item'); const k = norm(cl.root().text()) + '|' + cl('img,image').map((j, x) => cl(x).attr('src') || cl(x).attr('href') || cl(x).attr('xlink:href')).get().join(',') + '|' + it.find('[data-c3-opt]').map((j, o) => $(o).attr('data-c3-opt')).get().sort().join('|') + '|' + (it.attr('data-lc-calc') || it.find('[data-lc-calc]').attr('data-lc-calc') || ''); if (!norm(cl.root().text()) && !it.attr('data-lc-calc')) return; if (seen.has(k)) f.push(`${PN}: the same task twice («${k.slice(0, 50)}»)`); seen.add(k); });
  const n = $('[data-c3-item]').length, P = LEVEL_PROMISE[`${id}|${lv}`]; if (P) { const why = P($, n, child); if (why) f.push(`${PN}: the level does not do what it promises (${why})`); }
  return f;
}
/** what the levels promise (the level instructions): the step up a gate can see */
const calcs = ($) => $('[data-lc-calc]').map((i, e) => $(e).attr('data-lc-calc')).get();
const LEVEL_PROMISE = {
  'G2-976|3': ($) => (calcs($).some((c) => /^logic:/.test(c)) ? '' : 'no puzzle on level 3'),
  'G2-980|2': ($) => (calcs($).some((c) => /^eat:/.test(c)) ? '' : 'no «wer isst was» on level 2'),
  'G2-984|1': ($) => (calcs($).some((c) => /^rword:/.test(c)) ? 'a writing task on level 1' : ''),
  'G2-984|3': ($) => (calcs($).filter((c) => /^rword:/.test(c)).length === 4 ? '' : 'not four words to write on level 3'),
  'G3-461|3': ($) => (calcs($).some((c) => /^diff:/.test(c)) && calcs($).some((c) => /^sum:/.test(c)) ? '' : 'no calculation on level 3'),
  'G3-445|3': ($) => ($('[data-c3-key]').map((i, e) => $(e).attr('data-c3-key')).get().filter((k) => /-.*-/.test(k)).length ? '' : 'no word of three syllables on level 3'),
  'K-781|3': ($) => (calcs($).some((c) => /^tuer:/.test(c)) ? '' : 'no chain to the door on level 3'),
  // fault class 4, levels that step up (fix round 2026-12-17): what each level 3 (or 2) adds that the level below lacks
  'K-780|3': ($) => (calcs($).filter((c) => /^zeichen:/.test(c)).length === 3 ? '' : 'not three signs on level 3'),
  'K-784|3': ($) => (calcs($).some((c) => /^band:/.test(c)) ? '' : 'no rubber band on level 3'),
  'G1-965|3': ($) => ($('[data-lc-cover]').length === 3 ? '' : 'no read-cover-write rows on level 3'),
  'G2-979|3': ($) => (calcs($).some((c) => /^meint:/.test(c)) && calcs($).some((c) => /^klaer:/.test(c)) ? '' : 'no words-and-face task on level 3'),
  'G2-980|3': ($) => (calcs($).some((c) => /^zwei:/.test(c)) ? '' : 'no two facts joined on level 3'),
  'G2-983|2': ($) => (calcs($).some((c) => /^endung:/.test(c)) ? '' : 'no adjective endings on level 2'),
  'G3-444|3': ($) => { const k = calcs($).filter((c) => /^kartei:/.test(c)); return k.length && k.every((c) => Number(c.split(':')[1]) >= 2) ? '' : 'an easy card (from box 1) on level 3'; },
};
const newT = () => ({ pos: {}, len: {}, sets: {}, vals: {}, side: {} });
function tellFaults(name, T) {
  const f = [];
  for (const [k, arr] of Object.entries(T.pos)) {
    const n = Number(k.split('|')[1]); if (arr.length < 40) continue;
    if (T.sets[k] && T.sets[k].size < 2) { for (let i = 0; i < n; i++) { const sh = arr.filter((x) => x === i).length / arr.length; if (sh > 1 / n + 0.25) f.push(`${name}: ticking «${[...T.sets[k]][0].split('|')[i]}» in ${k.split('|')[0]} is right in ${(sh * 100).toFixed(0)} %`); } continue; }
    const sh = Array.from({ length: n }, (_, i) => arr.filter((x) => x === i).length / arr.length);
    if (sh.some((v) => Math.abs(v - 1 / n) > THR(1 / n, arr.length))) f.push(`${name}: the right option of ${k.split('|')[0]} stands at places 1-${n} in ${sh.map((v) => (v * 100).toFixed(0)).join('/')} % (n ${arr.length})`);
  }
  for (const [k, arr] of Object.entries(T.vals)) { if (arr.length < 40) continue; const c = {}; arr.forEach((v) => { c[v] = (c[v] || 0) + 1; }); const [v, n] = Object.entries(c).sort((x, y) => y[1] - x[1])[0]; if (n / arr.length > 0.5) f.push(`${name}: the answer of ${k.split('|')[0]} is ${v} in ${((n / arr.length) * 100).toFixed(0)} %`); }
  for (const [k, arr] of Object.entries(T.side)) { if (arr.length < 40) continue; for (const sd of ['min', 'max']) { const sh = arr.filter((x) => x === sd).length / arr.length; if (sh > 0.62) f.push(`${name}: the answer of ${k.split('|')[0]} is the ${sd === 'min' ? 'smallest' : 'largest'} option in ${(sh * 100).toFixed(0)} %`); } }
  for (const [k, arr] of Object.entries(T.len)) { if (arr.length < 40 || (T.sets[k] && T.sets[k].size < 2)) continue; const s = arr.reduce((a, b) => a + b, 0) / arr.length; if (s > 0.62) f.push(`${name}: the right option of ${k.split('|')[0]} is the longest in ${(s * 100).toFixed(0)} %`); }
  return f;
}

/* ================================================================ 3b/4. answer patterns and the teacher page */
const keyGroups = (html) => { const $ = cheerio.load(html, null, false), g = {}; $('[data-c3-item]').each((i, e) => { const n = $(e).attr('data-c3-item').replace(/\d+$/, '').replace(/[a-z]+$/, ''); if ($(e).find('[data-c3-opt]').length && $(e).attr('data-c3-multi') === undefined) (g[n] = g[n] || []).push($(e).attr('data-c3-key')); }); return g; };
const shapeOf = (ks) => { const map = new Map(); return ks.map((k) => { if (!map.has(k)) map.set(k, String.fromCharCode(97 + map.size)); return map.get(k); }).join(''); };
const PATS = {};
function collectPattern(name, html) {
  for (const [g, ks] of Object.entries(keyGroups(html))) { const P = (PATS[`${name}|${g}`] = PATS[`${name}|${g}`] || { shapes: [], keys: new Set(), raws: [] }); P.shapes.push(shapeOf(ks)); P.raws.push(ks.join('|')); ks.forEach((k) => P.keys.add(k)); }
}
function patternFaults(P, name) {
  const f = [];
  if (P.shapes.length < 20 || P.keys.size > 4 || P.keys.size < 2) return f;
  if (P.shapes.every((x) => new Set(x).size === x.length)) return f;
  const n = Math.max(...P.shapes.map((s) => s.length)); if (n < 2) return f;
  const top = (arr) => { const c = {}; arr.forEach((x) => { c[x] = (c[x] || 0) + 1; }); const [k, v] = Object.entries(c).sort((a, b) => b[1] - a[1])[0]; return [k, v / arr.length]; };
  const [sh, sp] = top(P.shapes), [rw, rp] = top(P.raws);
  if (n >= 3 && sp > 0.6) f.push(`${name}: the answers follow one pattern (${sh}) on ${(sp * 100).toFixed(0)} % of the copies`);
  if (n === 2 && rp > 0.9) f.push(`${name}: the same answers (${rw}) on ${(rp * 100).toFixed(0)} % of the copies`);
  return f;
}
function teacherFaults(PN, html, extra) {
  const f = [];
  const child = norm(cheerio.load(html, null, false).root().text());
  const pages = (extra || []).filter((x) => /data-c3-teacherpage|data-c3-teacher=/.test(x.bodyHtml || '') || /^Für die (Lehrkraft|Erwachsenen)/.test(x.title || ''));
  const all = norm(pages.map((x) => norm(cheerio.load((x.bodyHtml || '').replace(/></g, '> <'), null, false).root().text())).join(' '));
  if (/\bkeine?[nrs]? [^.]{0,80}\b(abgebildet|gezeichnet)\b|nicht abgebildet/.test(all)) f.push(`${PN}: the teacher page says what is not on the page`);
  const anyWriting = /schreib/i.test(child) || /data-dk-writerow|class="lc-lines|data-lc-box/.test(html);
  if (/\bschreibt (das Kind|es)\b|\bDanach schreibt\b/.test(all) && !anyWriting) f.push(`${PN}: the teacher page says the child writes; the page has no writing`);
  if (/Lesen Sie den Kasten vor/.test(all) && !/data-lc-merk/.test(html)) f.push(`${PN}: the teacher page reads a box the page does not have`);
  if (/data-c3-key="[^"]+"/.test(html) && !/Lösung/.test(all)) f.push(`${PN}: closed items but no «Lösung» for the teacher`);
  if (/data-lc-open/.test(html) && !/zählt|keine falsche Antwort|Es zählt/.test(all)) f.push(`${PN}: a writing or drawing task with no word on what counts`);
  return f;
}

/* ================================================================ main */
(async () => {
  const t0 = Date.now();
  const DE = JSON.parse(fs.readFileSync(path.join(WG, 'i18n', 'strings.de.json'), 'utf8'));
  const TAXO = JSON.parse(fs.readFileSync(path.join(WG, '..', '..', 'frontend', 'config', 'topics-taxonomy.json'), 'utf8')).axes['exercise-type'];
  const exTypeFault = (id, t) => (TAXO[t.exerciseType] ? '' : `${id}: the exerciseType «${t.exerciseType}» is not in topics-taxonomy.json axes['exercise-type'] (build-waves stops)`);
  const types = {};
  /* 1. registry */
  for (const id of IDS) {
    let t; try { t = loadType(id); } catch (e) { ok(false, `${id}: does not load (${e.message})`); continue; }
    if (!t || t.id !== id) { ok(false, `${id}: not found`); continue; }
    types[id] = t;
    let refused = false; try { buildPage(t, 1, 1, 'en'); } catch (e) { refused = true; }
    ok(refused, `${id}: an English page builds (German only)`);
    ok(JSON.stringify(t.onlyLocales || []) === '["de"]', `${id}: onlyLocales is not ['de']`);
    const xf = exTypeFault(id, t); ok(!xf, xf);
    const S = resolveStrings(id, 'de', t);
    ok(S && S.title && S.title.length <= 70, `${id}: the German title is missing or longer than 70`);
    const same = Object.entries(DE).filter(([k, v]) => k !== id && v && v.title && norm(v.title).toLowerCase() === norm(S.title).toLowerCase()).map(([k]) => k);
    ok(!same.length, `${id}: the title is also ${same.join(' ')}`);
    const ins = [1, 2, 3].map((lv) => withLevelInstruction(S, id, lv, 'de').instruction);
    ok(new Set(ins).size === 3 && ins.every(Boolean), `${id}: the three level instructions are not three`);
    for (const x of ins) ok(!/\b(Sie|Ihr|Ihre|Ihnen)\b/.test(x) && !ENGLISH.test(x.replace(/„[^“]*“/g, '')), `${id}: the instruction is not a German du-instruction («${x}»)`);
    const SEN = resolveStrings(id, 'en', t); ok(SEN && SEN.title && /\(German\)$/.test(SEN.title), `${id}: the English title does not say (German)`);
    for (const lv of [1, 2, 3]) { const a = buildPage(t, lv, 1).html, b = buildPage(t, lv, 2).html; ok(a !== b || id === 'K-785', `${id} L${lv}: copies 1 and 2 are the same`); }
  }
  console.log(`registry: ${Object.keys(types).length} types (${((Date.now() - t0) / 1000).toFixed(0)} s)`);
  /* 2. pages, 3. tells, 4. teacher */
  let pages = 0;
  for (const id of Object.keys(types)) {
    for (const lv of [1, 2, 3]) {
      const T = newT(); let pf = 0;
      for (let s = 1; s <= SEEDS; s++) {
        let b; try { b = buildPage(types[id], lv, s); } catch (e) { ok(false, `${id} L${lv} seed ${s}: does not build (${e.message.slice(0, 120)})`); continue; }
        pages++;
        const f = pageFaults(id, lv, b, T).concat(s <= 40 ? teacherFaults(`${id} L${lv}`, b.html, b.extra) : []);
        f.forEach((x) => { if (pf < 4) ok(false, x + (s > 1 ? ` (seed ${s})` : '')); pf++; });
        if (!f.length) pass++;
        collectPattern(`${id} L${lv}`, b.html);
      }
      if (pf > 4) ok(false, `${id} L${lv}: ${pf - 4} more page faults`);
      const tf = tellFaults(`${id} L${lv}`, T); tf.forEach((x) => ok(false, x)); if (!tf.length) pass++;
      for (const [k, P] of Object.entries(PATS)) if (k.startsWith(`${id} L${lv}|`)) { const pa = patternFaults(P, k); pa.forEach((x) => ok(false, x)); if (!pa.length) pass++; }
    }
  }
  const sum = (k) => Object.values(TOLD).reduce((a, x) => a + x[k], 0);
  console.log(`pages: ${pages} built; answers recomputed by the gate ${sum('own')}, checked against its tables ${sum('table')}, judgement items (one right answer only) ${sum('none')} (${((Date.now() - t0) / 1000).toFixed(0)} s)`);

  /* 6. poisons */
  let killed = 0, poisons = 0, controls = 0, cleanN = 0;
  const clean = (name, faults) => { controls++; if (!faults.length) cleanN++; ok(!faults.length, `CONTROL ${name} is not clean: ${faults.slice(0, 3).join(' | ')}`); };
  const judge = (name, faults, re) => { poisons++; const hit = faults.some((x) => re.test(x)); if (hit) killed++; ok(hit, `POISON ${name} survived (${faults.slice(0, 2).join(' | ') || 'no fault'})`); };
  const need = ['G3-445', 'G3-448', 'G3-452', 'G3-453', 'G3-461', 'G2-976', 'G2-980', 'G2-975', 'G2-983', 'G2-985', 'K-781', 'K-786', 'K-787', 'G3-469', 'G3-465', 'G3-446', 'G3-444', 'G3-450', 'G2-981', 'K-777', 'K-783', 'K-784', 'G2-982', 'G3-455', 'G3-458', 'G3-467', 'G3-468'];
  if (!NO_POISON && need.every((x) => types[x])) {
    const pf = (id, lv, b) => pageFaults(id, lv, b, newT());
    const pg = (id, lv, s = 1) => buildPage(types[id], lv, s);
    const seek = (id, lv, re) => { for (let s = 1; s <= 60; s++) { const b = pg(id, lv, s); if (re.test(b.html)) return b; } return null; };
    /** move the right mark of the first item whose stamp matches re to another option (key follows), or change its key */
    const moveRight = (html, re) => { const $ = cheerio.load(html, null, false); const it = $('[data-c3-item]').filter((j, e) => re.test($(e).attr('data-lc-calc') || $(e).find('[data-lc-calc]').attr('data-lc-calc') || '')).first(); const os = it.find('[data-c3-opt]'); const r = os.filter((j, o) => $(o).attr('data-c3-right') === '1'), w = os.filter((j, o) => $(o).attr('data-c3-right') !== '1').first(); r.attr('data-c3-right', '0'); w.attr('data-c3-right', '1'); it.attr('data-c3-key', w.attr('data-c3-opt')); return $.html(); };
    const setKey = (html, re, fn) => { const $ = cheerio.load(html, null, false); const it = $('[data-c3-item]').filter((j, e) => re.test($(e).attr('data-lc-calc') || $(e).find('[data-lc-calc]').attr('data-lc-calc') || '')).first(); it.attr('data-c3-key', fn(it.attr('data-c3-key'))); return $.html(); };
    const spoilX = (b, fn) => b.extra.map((x) => ({ ...x, bodyHtml: fn(x.bodyHtml) }));
    const cases = [
      ['G3-445', 1, /trennw/, 'PH a wrong hyphenation marked right', (b) => ({ ...b, html: moveRight(b.html, /^trennw$/) }), /the gate computes/],
      ['G3-448', 1, /lang:/, 'PL a lengthening letter swapped', (b) => ({ ...b, html: moveRight(b.html, /^lang:/) }), /the gate computes/],
      ['G3-452', 1, /end:/, 'PE a verb ending one off', (b) => ({ ...b, html: setKey(b.html, /^end:/, (k) => (k === 'st' ? 't' : 'st')) }), /the gate computes/],
      ['G3-453', 1, /tense:/, 'PT a verb form swapped', (b) => ({ ...b, html: moveRight(b.html, /^tense:/) }), /the gate computes/],
      ['G3-461', 3, /sum:/, 'PS a sum one off', (b) => ({ ...b, html: setKey(b.html, /^sum:/, (k) => String(Number(k) + 1)) }), /the gate computes/],
      ['G3-461', 1, /data-lc-tally/, 'PS2 a tally drawn one short', (b) => ({ ...b, html: b.html.replace(/data-lc-tally="(\d+)"/, (m, n) => `data-lc-tally="${Number(n) - 1}"`) }), /the gate computes|tie/],
      ['G2-976', 3, /logic:/, 'PG a puzzle with two solutions', (b) => ({ ...b, html: b.html.replace(/(data-lc-calc="logic:[^|]+\|[^|]+\|)[^;]+;/g, '$1') }), /solutions/],
      ['G2-980', 1, /pack:/, 'PZ a packed thing not read aloud', (b) => ({ ...b, html: b.html.replace(/data-lc-calc="pack:([^,"]+)/, 'data-lc-calc="pack:Fernrohr') }), /not in the text read aloud/],
      ['G2-980', 2, /eat:/, 'PZ2 the wrong food for a child', (b) => ({ ...b, html: moveRight(b.html, /^eat:/) }), /the gate computes|in the text, the key/],
      ['G2-975', 1, /web:/, 'PW a callout letter swapped', (b) => ({ ...b, html: setKey(b.html, /^web:/, (k) => (k === 'A' ? 'B' : 'A')) }), /the gate computes/],
      ['G2-983', 1, /raetsel/, 'PA a riddle answered by a shape one attribute off', (b) => ({ ...b, html: moveRight(b.html, /^raetsel$/) }), /the right shape is/],
      ['G2-985', 1, /strat2:/, 'PC a spelling strategy swapped', (b) => ({ ...b, html: moveRight(b.html, /^strat2:/) }), /the gate computes/],
      ['K-781', 1, /reicht:/, 'PK a cup row one short of the stamp', (b) => ({ ...b, html: b.html.replace(/data-lc-count="(\d+)"/, (m, n) => `data-lc-count="${Number(n) + 1}"`) }), /the drawing shows/],
      ['K-781', 1, /reicht:/, 'PL1 an item letter skipped', (b) => ({ ...b, html: b.html.replace('data-c3-item="1b"', 'data-c3-item="1c"') }), /lettered/],
      ['K-781', 1, /reicht:/, 'PL2 the Lösung lists an item the page lacks', (b) => ({ ...b, extra: b.extra.map((x) => ({ ...x, bodyHtml: (x.bodyHtml || '').replace(/a\) (ja|nein)/, (m) => m + ' · d) ja') })) }), /lists \d+ items/],
      ['K-786', 2, /strich:/, 'PK2 a dot card that does not match the tally', (b) => ({ ...b, html: moveRight(b.html, /^strich:/) }), /the gate computes|dots/],
      ['K-787', 1, /frag:/, 'PK3 «allein» for a thing to ask about', (b) => ({ ...b, html: moveRight(b.html, /^frag:/) }), /the gate computes/],
      ['G3-469', 1, /hit:/, 'PH2 the advert letter swapped', (b) => ({ ...b, html: moveRight(b.html, /^hit:/) }), /the gate computes/],
      ['G3-465', 2, /satz/, 'PD a statement pointed to the wrong sentence', (b) => ({ ...b, html: setKey(b.html, /^satz/, (k) => String(Number(k) === 1 ? 2 : 1)) }), /the gate computes/],
      ['G3-446', 1, /fam:/, 'PF a family word marked as the odd one', (b) => ({ ...b, html: moveRight(b.html, /^fam:/) }), /the gate computes/],
      ['G3-444', 2, /kartei:/, 'PK4 a card sent to the wrong box', (b) => ({ ...b, html: moveRight(b.html, /^kartei:/) }), /the gate computes/],
      ['G3-450', 3, /build:/, 'PB a built word without its capital', (b) => ({ ...b, html: setKey(b.html, /^build:/, (k) => k.toLowerCase()) }), /the gate computes/],
      ['G2-981', 1, /howto:/, 'PO the cards already in order', (b) => { const $ = cheerio.load(b.html, null, false); $('[data-lc-calc^="howto:"]').each((j, e) => { $(e).attr('data-c3-key', String(j + 1)).attr('data-lc-calc', `howto:${j}`); }); return { ...b, html: $.html() }; }, /already stand in order/],
    ];
    for (const [id, lv, re, name, spoil, want] of cases) {
      let lvl = lv, b = seek(id, lvl, re); if (!b) for (const l of [1, 2, 3]) { b = seek(id, l, re); if (b) { lvl = l; break; } }
      if (!b) { ok(false, `${name}: no page of ${id} with ${re}`); continue; }
      clean(`${name} (control ${id} L${lvl})`, pf(id, lvl, b));
      judge(name, pf(id, lvl, spoil(b)), want);
    }
    const bk = pg('K-787', 1), b2 = pg('G2-985', 1), b3 = pg('G3-453', 2);
    judge('PX1 a numeral on a Kita page', pf('K-787', 1, { ...bk, html: bk.html.replace(/(<\/div>)/, ' 3 $1') }), /numeral or calculation sign/);
    judge('PX2 a word option on a Kita page', pf('K-787', 1, { ...bk, html: bk.html.replace(/(<[a-z]+[^>]*data-c3-item[^>]*>)/, '$1<span data-c3-opt="Haus">Haus</span>') }), /reading demanded/);
    judge('PX3 an English word', pf('G2-985', 1, { ...b2, html: b2.html.replace(/(<\/div>)/, ' Circle the word $1') }), /English word/);
    judge('PX4 an internal code on the Lösung', pf('G2-985', 1, { ...b2, extra: spoilX(b2, (h) => h.replace('Lösung', 'Lösung slot:hand:Hand')) }), /internal code/);
    judge('PX5 a teacher page that says du', pf('G3-453', 2, { ...b3, extra: spoilX(b3, (h) => h.replace('Lösung', 'Hilf dir selbst. Lösung')) }), /teacher page says «du»|says «dir»/);
    judge('PX6 two right options', pf('G2-985', 1, { ...b2, html: b2.html.replace(/data-c3-right="0"/, 'data-c3-right="1"') }), /2 right options/);
    judge('PX7 the Lösung lacks a key', pf('G3-453', 2, { ...b3, extra: [] }), /no teacher page/);
    judge('PX8 an item under the wrong task', pf('G3-453', 2, { ...b3, html: b3.html.replace(/data-c3-item="2a"/, 'data-c3-item="1z"') }), /stands under task/);
    { const $d = cheerio.load(b3.html, null, false); const c = $d('[data-c3-item]').first().closest('.l2-card'); c.after($d.html(c)); judge('PX9 the same task twice', pf('G3-453', 2, { ...b3, html: $d.html() }), /the same task twice/); }
    { const bl = pg('G2-976', 3); clean('PX10 control G2-976 L3', pf('G2-976', 3, bl)); judge('PX10 level 3 without its puzzle', pf('G2-976', 3, { ...bl, html: bl.html.replace(/data-lc-calc="logic:/g, 'data-lc-calc="logicx:') }), /does not do what it promises/); }
    /* the five fault classes of the review (fix round 2026-12-17): each spoiled two ways, each against a clean control */
    { // class 1: a second right order (steps that may swap) and its sort side (an opinion that is a fact about the speaker)
      const steps = (h) => h.s;
      const kakao = D2.HOWTO.find((h) => h.t === 'Kakao machen'), brot = D2.HOWTO.find((h) => h.t === 'ein Brot schmieren');
      clean('PR1 control: every HOWTO of the bank in its one order', D2.HOWTO.flatMap((h) => orderSwapFaults(steps(h), h.t)));
      judge('PR1 the old cocoa (milk, then cocoa «dazu»)', orderSwapFaults(['Ich gieße Milch in die Tasse.', 'Ich gebe Kakaopulver dazu.', 'Ich rühre mit dem Löffel um.', 'Ich trinke den Kakao.'], 'PR1'), /may swap/);
      judge('PR2 the old bread (butter «darauf», cheese «darauf»)', orderSwapFaults(['Ich lege eine Scheibe Brot auf den Teller.', 'Ich streiche Butter darauf.', 'Ich lege Käse darauf.', 'Ich beiße hinein.'], 'PR2'), /may swap/);
      if (!kakao || !brot) ok(false, 'PR: the cocoa or bread job is gone from the bank');
      const bq = seek('G3-468', 1, /Bienen sind gruselig|Möhren sind eklig|Helme sehen|Saft schmeckt|Zähneputzen/);
      if (bq) { clean('PR3 control G3-468 L1', pf('G3-468', 1, bq)); judge('PR3 an opinion that is a fact about the speaker', pf('G3-468', 1, { ...bq, html: bq.html.replace(/sagt: (Bienen sind gruselig|Möhren sind eklig|Helme sehen doof aus|Saft schmeckt viel besser als Wasser|Zähneputzen ist langweilig)/, 'sagt: Ich habe Angst vor Bienen') }), /a fact about the speaker/); } else ok(false, 'PR3: no G3-468 page with an opinion');
    }
    { // class 2: distractors that also fit (a device that can do it too, a feeling that fits too, a bubble of the same figure)
      const swapWrong = (html, re, fn) => { const $ = cheerio.load(html, null, false); const st = $('[data-lc-calc]').filter((j, e) => re.test($(e).attr('data-lc-calc'))).first(); const it = st.closest('[data-c3-item]'); const w = it.find('[data-c3-opt]').filter((j, o) => $(o).attr('data-c3-right') !== '1').first(); w.attr('data-c3-opt', fn(st.attr('data-lc-calc'))); return $.html(); };
      const bd = seek('G3-467', 2, /dev:(internet|video|sendung)/);
      if (bd) { clean('PD1 control G3-467 L2', pf('G3-467', 2, bd)); judge('PD1 the phone offered for the internet', pf('G3-467', 2, { ...bd, html: swapWrong(bd.html, /^dev:(internet|video|sendung)$/, () => 'Telefon') }), /can do .* too/); } else ok(false, 'PD1: no G3-467 page');
      const bf = seek('G2-982', 2, /feel:Mein Eis/);
      if (bf) { clean('PD2 control G2-982 L2', pf('G2-982', 2, bf)); judge('PD2 «wütend und laut» offered for the fallen ice cream', pf('G2-982', 2, { ...bf, html: swapWrong(bf.html, /^feel:Mein Eis/, () => 'wütend und laut') }), /fits the line too/); } else ok(false, 'PD2: no G2-982 page with the ice cream');
      const bb = seek('G3-455', 1, /blase:/);
      if (bb) { clean('PD3 control G3-455 L1', pf('G3-455', 1, bb)); judge('PD3 a wrong bubble of the same figure', pf('G3-455', 1, { ...bb, html: swapWrong(bb.html, /^blase:/, (c) => { const [, fi, pi] = c.split(':').map(Number); const Fb = D3.FABLES[fi]; return Fb.panels.find((q, j) => j !== pi && q[2] === Fb.panels[pi][2])[1]; }) }), /is a line of .* too/); } else ok(false, 'PD3: no G3-455 L1 page');
    }
    { // class 3: the top view keeps the colour of the thing (a strong thing drawn in another hue; a colourless thing drawn strong)
      const bo = seek('K-783', 3, /oben:auto/), bb = seek('K-783', 3, /oben:ball/);
      if (bo && bb) {
        clean('PC1 control K-783 L3', pf('K-783', 3, bo));
        judge('PC1 the green car drawn blue from above', pf('K-783', 3, { ...bo, html: bo.html.split('data-lc-top="auto" data-lc-col="' + DART.TOP_COL.auto + '"').join('data-lc-top="auto" data-lc-col="#2E6DA4"') }), /top view of «auto» is drawn in/);
        judge('PC2 the black-and-white ball drawn red from above', pf('K-783', 3, { ...bb, html: bb.html.split('data-lc-top="ball" data-lc-col="' + DART.TOP_COL.ball + '"').join('data-lc-top="ball" data-lc-col="#C0392B"') }), /hardly any colour/);
        // the colour tell (2026-12-17): a wrong option in its own colour lets the child match by colour, not by shape
        { const w = seek('K-783', 3, /oben:topf/); const other = Object.keys(DART.TOP_COL).find((k) => k !== 'topf' && w.html.includes('data-lc-top="' + k + '" data-lc-col="' + DART.TOP_COL.topf + '"'));
          judge('PC5 a wrong top view in its own colour', pf('K-783', 3, { ...w, html: w.html.split('data-lc-top="' + other + '" data-lc-col="' + DART.TOP_COL.topf + '"').join('data-lc-top="' + other + '" data-lc-col="' + DART.TOP_COL[other] + '"') }), /the options differ in colour/); }
      } else ok(false, 'PC: no K-783 page with the car and the ball');
    }
    { // class 4: levels that step up (a level-3 task missing; an easy card on level 3)
      const b8 = seek('K-784', 3, /band:/);
      if (b8) { clean('PV1 control K-784 L3', pf('K-784', 3, b8)); judge('PV1 level 3 without its rubber band', pf('K-784', 3, { ...b8, html: b8.html.replace(/data-lc-calc="band:/g, 'data-lc-calc="bandx:') }), /does not do what it promises/); } else ok(false, 'PV1: no K-784 L3 page');
      const bk3 = seek('G3-444', 3, /kartei:2:0/);
      if (bk3) { clean('PV2 control G3-444 L3', pf('G3-444', 3, bk3)); judge('PV2 the easiest card on level 3', pf('G3-444', 3, { ...bk3, html: bk3.html.replace('data-lc-calc="kartei:2:0"', 'data-lc-calc="kartei:1:0"').replace('Karte aus Fach 2: Du hast das Wort falsch', 'Karte aus Fach 1: Du hast das Wort falsch') }), /does not do what it promises/); } else ok(false, 'PV2: no G3-444 L3 page with a card from box 2');
    }
    { // class 5: one quotation style (guillemets on the child page; straight quotes on the teacher page)
      const bq5 = pg('G3-458', 2);
      clean('PQ control G3-458 L2', pf('G3-458', 2, bq5));
      judge('PQ1 «…» on the child page', pf('G3-458', 2, { ...bq5, html: bq5.html.replace(/(<\/div>)/, ' «Hund» $1') }), /another quotation mark «[«»]»/);
      judge('PQ2 straight quotes on the teacher page', pf('G3-458', 2, { ...bq5, extra: spoilX(bq5, (h) => h.replace('Lösung', 'Sagen Sie "bitte". Lösung')) }), /another quotation mark «"»/);
    }
    { // no drawing slot is left
      const bs = pg('K-777', 1); clean('PS0 control K-777 L1', pf('K-777', 1, bs));
      judge('PS1 a drawing slot left on a page', pf('K-777', 1, { ...bs, html: bs.html.replace(/(<\/div>)/, '<div class="s1-slot" data-s1-slot="hochhaus">Zeichnung folgt: Hochhaus</div>$1') }), /a drawing slot/);
    }
    judge('PE1 an exerciseType the taxonomy does not know', [exTypeFault('K-777', { exerciseType: 'stadt-und-land' })].filter(Boolean), /is not in topics-taxonomy/);
    clean('PE0 the 52 exerciseTypes', Object.entries(types).map(([id, t]) => exTypeFault(id, t)).filter(Boolean));
    // the gate's own rules against known answers (a rule that drifts would pass every page)
    const own = [];
    for (const [w, h] of [['Katze', 'Kat-ze'], ['Zucker', 'Zu-cker'], ['Fenster', 'Fens-ter'], ['Erdbeere', 'Erd-bee-re'], ['Schmetterling', 'Schmet-ter-ling'], ['Ofen', 'Ofen'], ['Tasche', 'Ta-sche']]) if (hyphenate(w) !== h) own.push(`hyphenate ${w} = ${hyphenate(w)}`);
    for (const [w, s] of [['Hund', 'verlängern'], ['Bäume', 'ableiten'], ['Vogel', 'merken'], ['Uhr', 'merken'], ['Tomate', 'schwingen']]) if (strategy(w) !== s) own.push(`strategy ${w} = ${strategy(w)}`);
    if (verbForm('past', 'ich', 'malen') !== 'malte' || verbForm('past', 'wir', 'fahren') !== 'fuhren' || verbForm('now', 'er', 'lesen') !== 'liest' || verbForm('now', 'du', 'spielen') !== 'spielst') own.push('verb forms');
    if (lengthenGap('Ra_', 'Räder') !== 'd' || lengthenGap('Ba_', 'Bälle') !== 'll' || lengthenGap('Hun_', 'Hunde') !== 'd') own.push('lengthening');
    if (solveLogic('logic:A,B,C|x,y,z|A=x;B!z').length !== 1 || solveLogic('logic:A,B,C|x,y,z|A=x').length !== 2) own.push('logic');
    clean('PO0 the gate\'s own rules on known answers', own);
    judge('PO1 a known answer the rules contradict', [['Ofen', 'O-fen'], ['Hund', 'merken']].filter(([w, h]) => (h.includes('-') || h === w ? hyphenate(w) : strategy(w)) !== h).map(([w]) => 'rule ' + w), /rule Ofen/);
    // tells and patterns
    { const T = newT(); T.pos['x|3'] = Array(400).fill(0); judge('PT1 the right option always first', tellFaults('PT', T), /stands at places 1-3 in 100\/0\/0/); const T2 = newT(); T2.pos['x|3'] = Array.from({ length: 400 }, (_, i) => i % 3); clean('PT0 places that vary', tellFaults('PT', T2)); }
    { const T = newT(); T.len['x|3'] = Array(400).fill(1); T.pos['x|3'] = Array.from({ length: 400 }, (_, i) => i % 3); T.sets['x|3'] = new Set(['a', 'b']); judge('PT2 the right option always the longest', tellFaults('PT', T), /is the longest in 100 %/); }
    { const T = newT(); T.vals['x|3'] = Array(400).fill(7); judge('PT3 the answer always 7', tellFaults('PT', T), /is 7 in 100 %/); const T2 = newT(); T2.side['x|3'] = Array(400).fill('max'); judge('PT4 the answer always the largest', tellFaults('PT', T2), /largest option in 100 %/); }
    { const T = newT(); T.pos['x|2'] = Array(400).fill(0); T.sets['x|2'] = new Set(['ja|nein']); judge('PT5 «ja» always right in a fixed pair', tellFaults('PT', T), /ticking «ja»/); }
    { const mk = (sh) => ({ shapes: Array.from({ length: 400 }, (_, i) => sh(i)), raws: Array.from({ length: 400 }, (_, i) => sh(i)), keys: new Set(['a', 'b']) });
      clean('PA0 shapes that vary', patternFaults(mk((i) => ['abba', 'aaba', 'abaa', 'abbb', 'aabb', 'abab', 'abbaa'][i % 7]), 'PA'));
      judge('PA1 one pattern on every copy', patternFaults(mk(() => 'abba'), 'PA'), /follow one pattern \(abba\) on 100 %/);
      judge('PA2 two items always «ja»', patternFaults({ shapes: Array(400).fill('aa'), raws: Array(400).fill('ja|ja'), keys: new Set(['ja', 'nein']) }, 'PA'), /the same answers \(ja\|ja\)/); }
    // the teacher page
    const bw = pg('K-787', 1), bo = pg('G3-453', 2);
    clean('PB0 K-787 L1 teacher page', teacherFaults('PB', bw.html, bw.extra));
    const spoil = (b, fn) => b.extra.map((x) => ({ ...x, bodyHtml: fn(x.bodyHtml) }));
    judge('PB1 «kein Tablet abgebildet»', teacherFaults('PB', bw.html, spoil(bw, (h) => h.replace('Lösung', 'Auf dem Blatt ist kein Tablet abgebildet. Lösung'))), /says what is not on the page/);
    const bnw = pg('K-781', 1); clean('PB2 K-781 L1 (no writing)', teacherFaults('PB', bnw.html, bnw.extra).filter((x) => /writes/.test(x)));
    judge('PB3 «Danach schreibt das Kind» on a page without writing', teacherFaults('PB', bnw.html, spoil(bnw, (h) => h.replace('Lösung', 'Danach schreibt das Kind seinen Namen. Lösung'))), /the child writes; the page has no writing/);
    judge('PB4 the box read aloud on a page without a box', teacherFaults('PB', bw.html, spoil(bw, (h) => h.replace('Lösung', 'Lesen Sie den Kasten vor. Lösung'))), /reads a box the page does not have/);
    clean('PC0 G3-453 L2 with its Lösung', teacherFaults('PC', bo.html, bo.extra));
    judge('PC1 closed items, no teacher page', teacherFaults('PC', bo.html, []), /closed items but no «Lösung»/);
    judge('PC3 a writing task with no word on what counts', teacherFaults('PC', bo.html, spoil(bo, (h) => h.replace(/Was zählt/g, 'Hinweis').replace(/zählt/g, 'gilt').replace(/keine falsche Antwort/g, 'ein Hinweis'))), /no word on what counts/);
    judge('PC4 a Kita page with nothing to read aloud', pf('K-787', 1, { ...bk, extra: spoil(bk, (h) => h.replace(/vor|Nennen Sie|Zum Vorlesen/g, '…')) }), /nothing to read aloud/);
  } else if (!NO_POISON) ok(false, 'poisons: a type they need is not in this run (run without --only)');

  /* 5. render */
  if (!NO_RENDER) {
    const puppeteer = require(require.resolve('puppeteer', { paths: [WG] }));
    const { renderInstance } = require(path.join(WG, 'render', 'render-instance.js'));
    const OUTD = path.join(WG, 'out', 'qa-de-lit-c2'); fs.mkdirSync(OUTD, { recursive: true });
    const browser = await puppeteer.launch({ headless: 'new' }); const page = await browser.newPage();
    let rendered = 0;
    const one = async (t, lv, v, base, strs) => {
      let r; try { r = await renderInstance({ type: t, theme: null, difficulty: lv, locale: 'de', strings: strs, variant: v, page, outDir: OUTD, baseName: base }); } catch (e) { return [`${base}: ${e.message.slice(0, 200)}`]; }
      for (const fl of fs.readdirSync(OUTD)) if (fl.startsWith(base)) try { fs.unlinkSync(path.join(OUTD, fl)); } catch (e) {}
      return [].concat(r.qa.lints || [], r.qa.verify || []).map((x) => `${base}: ${typeof x === 'string' ? x : JSON.stringify(x)}`);
    };
    try {
      for (const id of Object.keys(types)) for (const lv of [1, 2, 3]) for (const v of [1, 2]) {
        const S = withLevelInstruction(resolveStrings(id, 'de', types[id]), id, lv, 'de');
        const f = await one(types[id], lv, v, `${id}-d${lv}-v${v}`, { title: S.title, instruction: S.instruction, source: 'locale' });
        rendered++; f.slice(0, 3).forEach((x) => ok(false, x)); if (!f.length) pass++;
      }
      console.log(`render: ${rendered} pages (${((Date.now() - t0) / 1000).toFixed(0)} s)`);
      if (!NO_POISON && types['G3-453']) {
        const t = types['G3-453'], S = withLevelInstruction(resolveStrings('G3-453', 'de', t), 'G3-453', 1, 'de'), strs = { title: S.title, instruction: S.instruction, source: 'locale' };
        clean('PR0 the rendered G3-453 L1 page', await one(t, 1, 1, 'poison-clean', strs));
        const tall = Object.assign(Object.create(Object.getPrototypeOf(t)), t, { build: (...xs) => { const b = t.build(...xs); return { ...b, bodyHtml: b.bodyHtml.replace(/<\/div>\s*$/, '<div data-dk-box style="height:260px;width:100px;border:1px solid #000"></div></div>') }; } });
        judge('PR1 a page 260 px too tall', await one(tall, 1, 1, 'poison-tall', strs), /stack|below the body|overflow|exceeds/);
        const tiny = Object.assign(Object.create(Object.getPrototypeOf(t)), t, { build: (...xs) => { const b = t.build(...xs); return { ...b, bodyHtml: b.bodyHtml.replace(/class="c3-chip"/, 'class="c3-chip" style="font-size:9px"') }; } });
        judge('PR2 a text too small', await one(tiny, 1, 1, 'poison-tiny', strs), /font|small|px/);
      }
    } finally { await browser.close(); try { fs.rmSync(OUTD, { recursive: true, force: true }); } catch (e) {} }
  }

  if (!NO_POISON) console.log(`poisons: ${killed}/${poisons} killed; controls: ${cleanN}/${controls} clean`);
  console.log(`checks: ${pass} passed, ${fails.length} failed (${((Date.now() - t0) / 1000).toFixed(0)} s)`);
  fails.slice(0, SHOW).forEach((x) => console.log('FAIL ' + x));
  process.exit(fails.length ? 1 : 0);
})();
