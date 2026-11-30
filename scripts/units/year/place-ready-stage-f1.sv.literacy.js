#!/usr/bin/env node
/**
 * Daily Teaching System, Stage F-4 (2026-11-30): Swedish svenska in förskoleklass (grade "K") and åk 1 to the whole
 * year. The 62 new lessons of the Swedish year design (scripts/units/year/design.sv.literacy.json, grades K and 1),
 * every one with its pages published in Swedish: 57 on the pages of batches SV-A (Level Set yfb, K-729 … K-734,
 * G1-710 … G1-730) and SV-B (Level Set yfc, K-735 … K-744, G1-731 … G1-750), 5 on pages that were already published
 * in Swedish (the "exact" matches of match.sv.literacy.json: K-319/K-331, K-350, K-230, G1-329, K-223).
 * The design's exact match G1-506 (Min berättelse i tre bilder) is not published in Swedish; the lesson hands out
 * G1-750, built for it in SV-B. K-533 and G1-492 (exact matches too) are not published in Swedish either.
 *
 * Where a lesson goes (the Stage E rule, PLAN.md 2026-11-26, as for German: place-ready-stage-f1.de.literacy.js): into
 * the unit of its design. A design unit that is not live becomes a NEW unit (each has at least four lessons and takes no
 * lesson out of a live unit): förskoleklass "Samtala, lyssna och berätta", "Högläsning och boksamtal", "De första
 * bokstavsljuden"; åk 1 "Bokstäver och ljud" 1 to 4, "Högläsning, boksamtal och berättande", "Skriva egna texter",
 * "Läsa för att lära: faktatexter och läsfixare". The four live units keep every lesson where it is and get theirs
 * appended (a live unit's check names its lessons by number: no number moves); their descriptions change only their
 * count of lektioner (and, through apply-pacing-to-defs.js, the weeks where a description names them).
 * Every lesson has two real assets (units/gates.js P3): two pages, or a page and the classroom tool that models its
 * point, or a page and the hands-on routine of its teacher note (routine: true; the note file comes next).
 * Tools, read in their code before they were chosen (`mini tools/<key>.js`), each used only in its free tier:
 *   - Bokstavsverkstaden (letter-studio) and Magnetbokstäver (letter-tiles) model 1:letter-sound-intro already (F-4 de).
 *   - Bokstavsverkstaden now also models 1:handwriting-start-and-line: one letter on the country's own writing guide,
 *     the stroke order walked, the child traces from the start point in the stroke direction (free: letters, word).
 *   - Hjärteord (heart-words): its free shelf holds och, jag, det, de, dem, är, mig, dig, sig, vad; building and showing
 *     the class's own words is free (only keeping them is not), so all four heart-word lessons stand on the free tier.
 *   - Diktamensbänken (dictation-desk): the free starter stage is the sound-boxes stage s1 (sol, ris, ros, mus, …).
 *   - Ljudrutor (sound-boxes) models K:segment-phonemes; its free stage s1 holds sol, and its blend bar joins the
 *     sounds placed in the boxes («Ljuda ihop ordet»).
 *   - Not used, with the reason: Ljudtavla (its free deck has no consonant clusters, and it models K:cvc-build, not
 *     K:word-picture-match; adding a point to it would change other lessons' tools, which are picked by tools.json
 *     order), Sorteringsringar (it sorts library pictures by attribute, not books or texts by kind), Läsbågar (no point:
 *     it scoops one typed line into phrases), Säg-det-tavlan and Namnpinnar (classroom tools, no point), Klappa
 *     stavelser for 1:syllable-vowel (it marks no vowel), Bokstavsverkstaden for K:beginning-sounds (no sounds or
 *     pictures), Magnetbokstäver for K:write-my-name (one letter case at a time: no name with a capital first letter)
 *     and for K:vowels-consonants (an English lesson on that point would take the tool too). Those lessons have a routine.
 *
 *   node scripts/units/year/place-ready-stage-f1.sv.literacy.js            (refuses to run twice)
 *   node scripts/units/year/place-ready-stage-f1.sv.literacy.js --list     (the lessons as JSON, for the note writer)
 */
'use strict';
const fs = require('fs');
const path = require('path');
const REPO = path.join(__dirname, '..', '..', '..');
const file = (f) => path.join(REPO, f);
const read = (f) => fs.readFileSync(file(f), 'utf8');
const writeJsonLike = (f, raw, obj) => {   // keeps the file's indent and line ends
  const indent = (/^\{\r?\n(\s+)"/.exec(raw) || [, ' '])[1];
  let out = JSON.stringify(obj, null, indent); if (raw.includes('\r\n')) out = out.replace(/\n/g, '\r\n');
  fs.writeFileSync(file(f), out + (raw.endsWith('\n') ? (raw.includes('\r\n') ? '\r\n' : '\n') : ''));
};
const LOC = 'sv';
// L(key, types, tool, opts): key = point or point#id; tool = a key of tools.json or null (then routine: true)
const L = (key, types, tool, o = {}) => ({ key, types, tool, ...o });
const R = (key, types, design, o = {}) => L(key, types, null, { routine: true, design, ...o });
const F = (id, type, tool, design) => L('1:letter-sound-intro#' + id, [type], tool, { design });
const H = (id, type, design) => L('1:tricky-words-said-was-of-could#' + id, [type], 'heart-words', { design });
const TILES = 'letter-tiles', STUDIO = 'letter-studio';

// the live units: lessons appended at the END, in design order
const PLACE = {
  'sv-f-sv-spraklekar': [R('K:onset-rime-blend', ['K-729'], 'Ljuda ihop ett ord')],
  'sv-f-sv-ord-berattande': [
    R('K:ways-to-send-a-message', ['K-739'], 'Hur skickar vi ett meddelande?'),
    R('K:what-to-share-online', ['K-740'], 'Vad får man dela?'),
  ],
  'sv-1-sv-ljuda-stava': [R('1:syllable-vowel', ['G1-329'], 'En vokal i varje stavelse')],
  'sv-1-sv-ord-meningar': [R('1:story-key-details', ['G1-739'], 'Läsa en kort berättelse')],
};
// new units: `before` or `after` a unit of the definitions (the design's order)
const NEW_UNITS = [
  { before: 'sv-f-sv-spraklekar', unit: { id: 'sv-f-sv-samtala-beratta', slug: 'samtala-lyssna-och-beratta-forskoleklass', status: 'live', grade: 'K', subject: 'literacy',
    title: 'Samtala, lyssna och berätta', metaTitle: 'Svenska förskoleklass: Samtala, lyssna och berätta | Lektionsplanering',
    metaDescription: 'Svenska i förskoleklass: samtalsregler, att skriva sitt namn, berättarhanden, ord i meningen, ord för känslor och ord på två språk. 6 lektioner, cirka tre veckor.', weeks: 3 },
    lessons: [
      R('K:talk-rules', ['K-735'], 'Våra samtalsregler'),
      R('K:write-my-name', ['K-736'], 'Mitt namn'),
      R('K:tell-an-experience', ['K-737'], 'Berättarhanden: berätta om något du har gjort'),
      R('K:spoken-written-words', ['K-738'], 'Ord i meningen'),
      L('K:feelings', ['K-319', 'K-331'], 'feelings-check-in', { design: 'Ord för känslor' }),
      // every Swedish copy pairs Swedish with English (the landing says so); the placeholder title cannot be shown
      R('K:bilingual-cards', ['K-350'], 'Mina ord på två språk', { titles: { 'K-350': 'Tvåspråkiga bildkort: svenska och engelska' } }),
    ] },
  { after: 'sv-f-sv-bokstaver', unit: { id: 'sv-f-sv-hoglasning-boksamtal', slug: 'hoglasning-och-boksamtal-forskoleklass', status: 'live', grade: 'K', subject: 'literacy',
    title: 'Högläsning och boksamtal', metaTitle: 'Svenska förskoleklass: Högläsning och boksamtal | Lektionsplanering',
    metaDescription: 'Högläsning i förskoleklass: framsidan, vem som var med, var och vad som hände, sagor om tre bockar och tre björnar, faktabok eller sagobok. 4 lektioner, cirka två veckor.', weeks: 2 },
    lessons: [
      R('K:book-parts', ['K-741'], 'Bokens framsida: titel, författare och illustratör'),
      R('K:story-who-where', ['K-742'], 'Vem, var och vad hände?'),
      L('K:story-sequencing#sagor-med-tre', ['K-743'], 'story-line', { design: 'Sagor med tre: bockar och björnar' }),
      R('K:fact-book-or-story-book', ['K-744'], 'Faktabok eller sagobok?'),
    ] },
  { after: 'sv-f-sv-hoglasning-boksamtal', unit: { id: 'sv-f-sv-forsta-bokstavsljuden', slug: 'de-forsta-bokstavsljuden-forskoleklass', status: 'live', grade: 'K', subject: 'literacy',
    title: 'De första bokstavsljuden', metaTitle: 'Svenska förskoleklass: De första bokstavsljuden | Lektionsplanering',
    metaDescription: 'Svenska i förskoleklass: bokstäverna s, o, l, a, r, i och m, de första orden att ljuda ihop och bygga samt vokaler och konsonanter. 6 lektioner, cirka tre veckor.', weeks: 3 },
    lessons: [
      R('K:beginning-sounds#s-och-o', ['K-730'], 'Bokstäverna S och O'),
      R('K:beginning-sounds#l-och-a', ['K-731'], 'Bokstäverna L och A'),
      L('K:segment-phonemes#sol-sal-och-ola', ['K-732'], 'sound-boxes', { design: 'Ljuda ihop: sol, sal och Ola' }),
      R('K:beginning-sounds#r-i-och-m', ['K-733'], 'Bokstäverna R, I och M'),
      L('K:cvc-build#bygga-ord-med-magnetbokstaver', ['K-734'], TILES, { design: 'Bygga ord med magnetbokstäver' }),
      R('K:vowels-consonants', ['K-230'], 'Vokaler och konsonanter'),
    ] },
  { before: 'sv-1-sv-ljuda-stava', unit: { id: 'sv-1-sv-bokstaver-ljud-1', slug: 'bokstaver-och-ljud-s-o-l-a-r-i-m-ak-1', status: 'live', grade: '1', subject: 'literacy',
    title: 'Bokstäver och ljud: s, o, l, a, r, i och m', metaTitle: 'Svenska åk 1: Bokstäver och ljud – s, o, l, a, r, i och m',
    metaDescription: 'Svenska åk 1: bokstäverna s, o, l, a, r, i och m, hjärteorden och, jag, är och det, de första orden att läsa och handstil. 5 lektioner, cirka tre veckor.', weeks: 3 },
    lessons: [
      F('s-o-l-och-a', 'G1-710', STUDIO, 'S, O, L och A: ljud man kan dra ut på'),
      F('r-i-och-m', 'G1-711', TILES, 'R, I och M'),
      H('och-jag-ar-och-det', 'G1-712', 'Hjärteorden och, jag, är och det'),
      R('K:word-picture-match#de-forsta-orden', ['G1-713'], 'Läsa de första orden: sol, ris och mor'),
      L('1:handwriting-start-and-line', ['G1-731'], STUDIO, { design: 'Handstil: börja rätt och följ skrivlinjen' }),
    ] },
  { before: 'sv-1-sv-ord-meningar', unit: { id: 'sv-1-sv-bokstaver-ljud-2', slug: 'bokstaver-och-ljud-n-e-t-u-f-a-ak-1', status: 'live', grade: '1', subject: 'literacy',
    title: 'Bokstäver och ljud: n, e, t, u, f och å', metaTitle: 'Svenska åk 1: Bokstäver och ljud – n, e, t, u, f och å',
    metaDescription: 'Svenska åk 1: n, e, t, u, f och å, ord som börjar med två konsonanter, hjärteorden de, som, på och till samt stor bokstav och punkt. 5 lektioner, cirka tre veckor.', weeks: 3 },
    lessons: [
      F('n-e-och-t', 'G1-714', STUDIO, 'N, E och T'),
      R('1:blends-start', ['G1-715'], 'Två konsonanter i början: sten, tre och stol'),
      F('u-f-och-a', 'G1-716', TILES, 'U, F och Å'),
      H('de-som-pa-och-till', 'G1-717', 'Hjärteorden de, som, på och till'),
      R('K:capital-letter', ['G1-718'], 'Läsa meningar med stor bokstav och punkt'),
    ] },
  { before: 'sv-1-sv-ord-meningar', unit: { id: 'sv-1-sv-hoglasning-berattande', slug: 'hoglasning-boksamtal-och-berattande-ak-1', status: 'live', grade: '1', subject: 'literacy',
    title: 'Högläsning, boksamtal och berättande', metaTitle: 'Svenska åk 1: Högläsning, boksamtal och berättande | Lektionsplanering',
    metaDescription: 'Svenska åk 1: samtalsregler, boksamtal, personer i berättelser, återberättande, ramsor, visa och berätta samt muntliga instruktioner. 7 lektioner, cirka tre veckor.', weeks: 3 },
    lessons: [
      R('1:talk-rules', ['G1-732'], 'Lyssna, vänta och bygga vidare'),
      R('1:book-talk', ['G1-733'], 'Boksamtal: före, under och efter läsningen'),
      R('1:characters-setting-events', ['G1-734'], 'Personerna i berättelsen'),
      L('1:story-sequencing#lyssna-och-aterberatta', ['G1-735'], 'story-line', { design: 'Lyssna och återberätta' }),
      R('1:rhyming#sanger-ramsor-och-dikter', ['G1-736'], 'Sånger, ramsor och dikter'),
      R('1:show-and-tell', ['G1-737'], 'Visa och berätta'),
      R('1:follow-oral-instructions', ['G1-738'], 'Gör som jag säger: muntliga instruktioner'),
    ] },
  { before: 'sv-1-sv-ord-meningar', unit: { id: 'sv-1-sv-bokstaver-ljud-3', slug: 'bokstaver-och-ljud-k-a-v-h-j-d-ak-1', status: 'live', grade: '1', subject: 'literacy',
    title: 'Bokstäver och ljud: k, ä, v, h, j och d', metaTitle: 'Svenska åk 1: Bokstäver och ljud – k, ä, v, h, j och d',
    metaDescription: 'Svenska åk 1: bokstäverna k, ä, v, h, j och d, hjärteorden med, vad, hon, mig och dig, en liten text att läsa med flyt och diktamen. 5 lektioner, cirka tre veckor.', weeks: 3 },
    lessons: [
      F('k-a-och-v', 'G1-719', STUDIO, 'K, Ä och V'),
      F('h-j-och-d', 'G1-720', TILES, 'H, J och D'),
      H('med-vad-hon-mig-och-dig', 'G1-721', 'Hjärteorden med, vad, hon, mig och dig'),
      R('K:read-decodable-text', ['G1-722'], 'Läsa en liten text med flyt'),
      L('1:spell-picture-words#diktamen', ['G1-723'], 'dictation-desk', { design: 'Diktamen: skriva ord som jag hör dem' }),
    ] },
  { after: 'sv-1-sv-ord-meningar', unit: { id: 'sv-1-sv-bokstaver-ljud-4', slug: 'bokstaver-och-ljud-g-y-p-b-o-och-de-ovanliga-ak-1', status: 'live', grade: '1', subject: 'literacy',
    title: 'Bokstäver och ljud: g, y, p, b, ö och de ovanliga', metaTitle: 'Svenska åk 1: Bokstäver och ljud – g, y, p, b, ö och de ovanliga',
    metaDescription: 'Svenska åk 1: g, y, p, b och ö, de ovanliga c, x, z, w och q, att skilja b, d och p åt, sex hjärteord, alfabetet samt lång och kort vokal. 7 lektioner, cirka tre veckor.', weeks: 3 },
    lessons: [
      F('g-y-och-p', 'G1-724', STUDIO, 'G, Y och P'),
      F('b-och-o', 'G1-725', TILES, 'B och Ö'),
      R('K:letter-identification#b-d-och-p', ['G1-726'], 'B, D och P: lätta att blanda ihop'),
      F('c-x-z-w-och-q', 'G1-727', STUDIO, 'C, X, Z, W och Q: de ovanliga bokstäverna'),
      H('kom-hade-dem-mycket-ocksa-och-nagon', 'G1-728', 'Hjärteorden kom, hade, dem, mycket, också och någon'),
      // the alphabet a to ö with letters to fill in; copies 3 and 4, not the two the förskoleklass lesson hands out
      R('K:alphabet-order#alfabetet-fran-a-till-o', ['K-223'], 'Alfabetet från A till Ö', { prefer: ['bokstavskunskap-k223-3', 'bokstavskunskap-k223-4'] }),
      R('1:long-or-short-vowel', ['G1-729'], 'Lång eller kort vokal?'),
    ] },
  { after: 'sv-1-sv-bokstaver-ljud-4', unit: { id: 'sv-1-sv-skriva-egna-texter', slug: 'skriva-egna-texter-ak-1', status: 'live', grade: '1', subject: 'literacy',
    title: 'Skriva egna texter', metaTitle: 'Svenska åk 1: Skriva egna texter | Lektionsplanering',
    metaDescription: 'Svenska åk 1: skriva om sig själv, en lista, en lapp och en berättelse i tre bilder, mellanrum, tangentbordet samt läsa upp och lägga till. 6 lektioner, cirka tre veckor.', weeks: 3 },
    lessons: [
      R('K:spaces-between-words', ['G1-730'], 'Mellanrum mellan orden'),
      R('1:write-about-myself', ['G1-740'], 'Skriva om mig själv: jag kan och jag tycker om'),
      R('1:list-and-note', ['G1-741'], 'Skriva en lista och en lapp'),
      R('1:story-writing', ['G1-750'], 'Min berättelse i tre bilder'),
      R('1:revise-and-edit-checklist', ['G1-742'], 'Läsa upp och lägga till'),
      R('1:keyboard-writing', ['G1-743'], 'Skriva på tangentbord'),
    ] },
  { after: 'sv-1-sv-skriva-egna-texter', unit: { id: 'sv-1-sv-faktatexter-lasfixare', slug: 'lasa-for-att-lara-faktatexter-och-lasfixare-ak-1', status: 'live', grade: '1', subject: 'literacy',
    title: 'Läsa för att lära: faktatexter och läsfixare', metaTitle: 'Svenska åk 1: Läsa för att lära – faktatexter och läsfixare',
    metaDescription: 'Svenska åk 1: berättelse eller faktatext, att läsa och skriva fakta om ett djur, rubrik och bildtext, läsfixarna och en bildinstruktion. 6 lektioner, cirka tre veckor.', weeks: 3 },
    lessons: [
      R('1:story-or-fact-text', ['G1-744'], 'Berättelse eller faktatext?'),
      R('1:info-text-key-details', ['G1-745'], 'Läsa en faktatext om ett djur'),
      R('1:text-features', ['G1-746'], 'Rubrik, bild och bildtext'),
      R('1:fix-up-strategies', ['G1-747'], 'Läsfixare: ljuda, läsa om och titta på bilden'),
      R('1:all-about-a-topic', ['G1-748'], 'Skriva fakta om ett djur'),
      R('1:read-picture-instructions', ['G1-749'], 'Läsa en bildinstruktion'),
    ] },
];
// the order of the plans' units after placing (the design's order)
const PLAN_ORDER = {
  K: ['sv-f-sv-samtala-beratta', 'sv-f-sv-spraklekar', 'sv-f-sv-ord-berattande', 'sv-f-sv-bokstaver', 'sv-f-sv-hoglasning-boksamtal', 'sv-f-sv-forsta-bokstavsljuden'],
  1: ['sv-1-sv-bokstaver-ljud-1', 'sv-1-sv-ljuda-stava', 'sv-1-sv-bokstaver-ljud-2', 'sv-1-sv-hoglasning-berattande', 'sv-1-sv-bokstaver-ljud-3', 'sv-1-sv-ord-meningar', 'sv-1-sv-bokstaver-ljud-4', 'sv-1-sv-skriva-egna-texter', 'sv-1-sv-faktatexter-lasfixare'],
};
// åk 1 had two literacy units and so no plan (a plan has at least three units): it gets one, written like the K and
// åk 2 plans ({units} and {weeks} are filled in by assemble.js)
const NEW_PLAN = { after: 'plan-1-math', plan: { id: 'plan-1-literacy', slug: 'planering-svenska-ak-1', grade: '1', subject: 'literacy',
  title: 'Svenska åk 1: planering för {weeks} veckor', metaTitle: 'Svenska åk 1: planering för {weeks} veckor ({units} arbetsområden)',
  metaDescription: '{units} arbetsområden i svenska för åk 1 i den ordning de ska undervisas, cirka {weeks} veckor (inte ett helt läsår), med lektionerna i varje arbetsområde.', units: [] } };
// the tools that model a point they did not model before
const TOOLS = { 'letter-studio': ['1:handwriting-start-and-line'] };
const COUNT_RE = /(\b)\d+( lektioner\b)/;

const toLesson = (x) => {
  const [point] = x.key.split('#');
  const l = { point };
  if (x.key !== point) l.id = x.key;
  l.types = x.types;
  if (x.titles) l.titles = x.titles;
  if (x.prefer) l.prefer = x.prefer;
  l.tool = x.tool; l.activity = null;
  return l;
};
const gradeOfUnit = (id) => (/^sv-f-/.test(id) ? 'K' : /^sv-1-/.test(id) ? '1' : null);
const allLessons = () => [...Object.entries(PLACE).flatMap(([u, list]) => list.map((x) => ({ loc: LOC, grade: gradeOfUnit(u), unit: u, ...x }))),
  ...NEW_UNITS.flatMap((n) => n.lessons.map((x) => ({ loc: LOC, grade: n.unit.grade, unit: n.unit.id, newUnit: true, ...x })))];
if (process.argv.includes('--list')) { console.log(JSON.stringify(allLessons(), null, 1)); process.exit(0); }

const out = [];
const points = new Set(JSON.parse(read('frontend/content/teaching-graph/points.json')).points.map((p) => p.id));
{
  const f = 'frontend/content/teaching-graph/tools.json', raw = read(f), j = JSON.parse(raw);
  for (const [k, ps] of Object.entries(TOOLS)) { if (!j.tools[k]) throw new Error('no tool ' + k); for (const p of ps) { if (!points.has(p)) throw new Error(p + ' is no teaching point'); if (j.tools[k].points.includes(p)) throw new Error(k + ' models ' + p + ' already: this script ran before'); j.tools[k].points.push(p); } }
  out.push([f, raw, j]);
}
const f = 'frontend/content/units/defs/' + LOC + '.json'; const raw = read(f); const defs = JSON.parse(raw);
const keyOf = (l) => l.id || l.point;
const all = new Set(defs.units.flatMap((u) => u.lessons.map(keyOf)));
const fresh = (l) => { if (all.has(keyOf(l))) throw new Error(keyOf(l) + ' is placed already: this script ran before'); all.add(keyOf(l)); if (!points.has(l.point)) throw new Error(l.point + ' is no teaching point (run add-points-f3a/f3b.literacy.js first)'); return l; };
for (const [uid, list] of Object.entries(PLACE)) {
  const u = defs.units.find((x) => x.id === uid); if (!u) throw new Error('no unit ' + uid);
  if (u.status !== 'live' || u.subject !== 'literacy' || u.grade !== gradeOfUnit(uid)) throw new Error(uid + ' is not a live literacy unit of its grade');
  for (const x of list) u.lessons.push(fresh(toLesson(x)));
  const t = u.metaDescription.replace(COUNT_RE, '$1' + u.lessons.length + '$2');
  if (t === u.metaDescription || !t.includes(' ' + u.lessons.length + ' ')) throw new Error(uid + ': the count of "' + u.metaDescription + '" did not change');
  if (t.length < 110 || t.length > 170) throw new Error(uid + ': a description of ' + t.length + ' characters: ' + t);
  u.metaDescription = t;
}
for (const n of NEW_UNITS) {
  if (defs.units.some((x) => x.id === n.unit.id || x.slug === n.unit.slug)) throw new Error(n.unit.id + ' (or its slug) exists: this script ran before');
  const u = { ...n.unit, lessons: n.lessons.map((x) => fresh(toLesson(x))) };
  if (u.lessons.length < 4) throw new Error(u.id + ': fewer than four lessons');
  const m = u.metaDescription;
  if (!m.includes(' ' + u.lessons.length + ' lektioner') || !/cirka (en vecka|(?:två|tre|fyra|fem|sex) veckor)/.test(m) || m.length < 110 || m.length > 170 || u.metaTitle.length > 70) throw new Error(u.id + ': its description (' + m.length + ') or meta title (' + u.metaTitle.length + ')');
  if (/\b(gratis|kostnadsfri\w*)\b/i.test(m + ' ' + u.metaTitle + ' ' + u.title)) throw new Error(u.id + ': a text says free');
  const anchor = n.before || n.after;
  const at = defs.units.findIndex((x) => x.id === anchor); if (at < 0) throw new Error('no unit ' + anchor);
  defs.units.splice(n.before ? at : at + 1, 0, u);
}
for (const [grade, order] of Object.entries(PLAN_ORDER)) {
  let plan = defs.plans.find((p) => p.subject === 'literacy' && p.grade === grade);
  if (!plan) {
    if (grade !== NEW_PLAN.plan.grade) throw new Error('no literacy plan of grade ' + grade);
    if (defs.plans.some((p) => p.id === NEW_PLAN.plan.id || p.slug === NEW_PLAN.plan.slug)) throw new Error(NEW_PLAN.plan.id + ' exists');
    plan = { ...NEW_PLAN.plan, units: [] };
    const at = defs.plans.findIndex((p) => p.id === NEW_PLAN.after); if (at < 0) throw new Error('no plan ' + NEW_PLAN.after);
    defs.plans.splice(at + 1, 0, plan);
  }
  for (const id of plan.units) if (!order.includes(id)) throw new Error('plan unit ' + id + ' is not in PLAN_ORDER');
  const mine = defs.units.filter((u) => u.subject === 'literacy' && u.grade === grade).map((u) => u.id);
  for (const id of mine) if (!order.includes(id)) throw new Error('the unit ' + id + ' of grade ' + grade + ' is not in PLAN_ORDER');
  for (const id of order) if (!mine.includes(id)) throw new Error('PLAN_ORDER names ' + id + ', which is no literacy unit of grade ' + grade);
  plan.units = order.slice();
}
out.push([f, raw, defs]);
// the design rows (grades K and 1; a title is looked up in its own grade)
const marks = new Map(allLessons().map((x) => [x.grade + '|' + x.design, x.key]));
const df = 'scripts/units/year/design.' + LOC + '.literacy.json'; const draw = read(df); const d = JSON.parse(draw);
let marked = 0;
for (const g of ['K', '1']) for (const u of d[g].units) for (const l of u.lessons) if (l.new && !l.placed && marks.has(g + '|' + l.title)) { l.placed = marks.get(g + '|' + l.title); marked++; }
if (marked !== marks.size) throw new Error('marked ' + marked + ' design rows of ' + marks.size + ' (a design title differs)');
out.push([df, draw, d]);
for (const [ff, r, obj] of out) writeJsonLike(ff, r, obj);
const count = (grade) => { const p = defs.plans.find((x) => x.subject === 'literacy' && x.grade === grade); return p.units.length + ' units, ' + p.units.reduce((n, id) => n + defs.units.find((x) => x.id === id).lessons.length, 0) + ' lessons'; };
console.log(LOC + ': ' + defs.units.reduce((n, u) => n + u.lessons.length, 0) + ' lessons in ' + defs.units.length + ' units; svenska förskoleklass: ' + count('K') + '; svenska åk 1: ' + count('1') + '; design rows marked: ' + marked);
