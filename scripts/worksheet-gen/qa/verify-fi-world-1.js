#!/usr/bin/env node
/**
 * verify-fi-world-1.js: the gate of batch fi-world-1 (Finnish 1. luokka: ympäristöoppi, yhteiskunta, katsomusaineet, tunne- ja
 * turvataidot; Daily Teaching System, 2026-12-25): the 86 native pages of types/_shared/native/fi.world-1.js and the new types
 * G1-041 to G1-047.
 *
 *   node qa/verify-fi-world-1.js [--seeds=400] [--sweep=5] [--no-render] [--no-poison] [--before-put] [--only=G1-162,...]
 *
 *   1  registry  every type loads and prints Finnish; the new ones refuse other languages; title at most 70 characters, used once;
 *                three different level instructions of at most 78 characters, each naming what the page asks for
 *   2  pages     SEEDS seeds a level, read from the finished page and its page for the teacher: every answer is judged by
 *                qa/_fi-world-1-facts.js (read one by one, apart from the banks) or worked out again from the drawing
 *                (qa/_fi-world-1-laske.js); steps follow SEQ; letters stand where the thing is; the key names the answers; the text
 *                is whole and Finnish; names and things in a sentence frame stand in the case that the sentence asks for;
 *                no answer in a caption, in a speech bubble, over a column or in another task of the sheet
 *   3  tells     every place holds the right answer in its share; right and wrong are even; the longest option is not the right
 *                one; no word (always, never, only) tells a true sentence from a false one; five copies, five orders
 *   4  render    SWEEP copies of every level through the type's own print check (behind the render slot)
 *   5  poison    each check must fail on a page made wrong for it, and be quiet on the same page untouched
 */
'use strict';
const path = require('path'), WG = path.join(__dirname, '..');
const { makeRng, instanceSeed } = require(path.join(WG, 'lib', 'rng.js')), { loadType } = require(path.join(WG, 'lib', 'load-types.js'));
const { resolveStrings, withLevelInstruction } = require(path.join(WG, 'i18n', 'strings.js'));
const { ALL: REG, NEW } = require(path.join(WG, 'types/_shared/native/_fi-world-1-pages.js')), K = require(path.join(WG, 'types/_shared/native/_fi-world-1-kit.js'));
const FACTS = require('./_fi-world-1-facts.js'), { norm, low, bare, read } = require('./_fi-world-1-read.js'), { SEQ, KUVA, PLACE, PUKU, GEN, PAIKKA, OSTO, NIMI, VALO, KK, laske, saa, texts } = require('./_fi-world-1-laske.js');
const { TELL } = require('./_fi-world-2s-tells.js'), { own, uutta } = require('./_fi-world-1-taso.js'), LES = K.LES;
const args = process.argv.slice(2), opt = (k, d) => { const a = args.find((x) => x.startsWith('--' + k + '=')); return a ? a.slice(k.length + 3) : d; };
const SEEDS = Number(opt('seeds', 400)), SWEEP = Number(opt('sweep', 5)), ONLY = opt('only', '').split(',').filter(Boolean), IDS = Object.keys(REG).filter((x) => !ONLY.length || ONLY.includes(x));
let pass = 0; const fails = [], ok = (c, m) => { if (c) pass++; else fails.push(m); return c; };
const build = (t, lv, s, variant = s) => t.build({ theme: null, difficulty: lv, locale: 'fi' }, { rng: makeRng(instanceSeed({ typeId: t.id, theme: null, difficulty: lv, seedEpoch: 1, variant: s })), variant, seedVariant: s });

/** the partner is a picture without a word: which one */
const PARTNER = { 'tammen lehti': 'eichenblatt', 'vaahteran lehti': 'fi1-oy1-feuilleErable', 'pihlajan lehti': 'ronnlov', 'koivun lehti': 'bjorklov', 'haavan lehti': 'fi1-om-haapa', 'lokin poikanen': 'fi1-om-maakeunge', vasikka: 'farm animals/calf', karitsa: 'farm animals/lamb', tipu: 'farm animals/chick', 'joutsenen poikanen': 'fi1-om-joutsenenpoikanen', vasa: 'fi1-om-hirvenvasa', ankanpoikanen: 'farm animals/duckling',
  'kuva: Rattikelkassa on ohjauspyörä.': 'fi1-om-rattikelkka', 'kuva: Lounaaksi on hernekeittoa.': 'fi1-om-hernekeitto', 'kuva: Pullassa on kermavaahtoa.': 'fi1-om-laskiaispulla', 'kuva: Liukuri on pyöreä.': 'fi1-om-liukuri', 'kuva: Laskiaisena lasketaan mäkeä.': 'fi1-sm-makikypara', 'kuva: Kalevala': 'fi1-om-sotkanmuna', 'kuva: tutkijat': 'fi1-om-smell', 'kuva: monet hindut': 'fi1-om-lotus', 'kuva: kristityt ja juutalaiset': 'bibel-skapelsen-2', 'kuva: muslimit': 'fi1-om-skaperverk' };
/** the partner is a sentence, the key says it in a word */
const LYHYT = { rakkaus: 'Saan syliä ja rakkautta.', koulu: 'Saan käydä koulua.', leikki: 'Saan leikkiä ja levätä.', mielipide: 'Saan sanoa mielipiteeni.', suojelu: 'Kukaan ei saa satuttaa minua.', hoito: 'Saan hoitoa, kun olen sairas.' };
/** what the child finds out or writes about itself: no answer in the key */
const FRI = /^(oma vastaus|ryhmän oma luku|)$/;
/** wordings that the Finnish reviewers of the sister batches and the author's own reading took out */
const RETIRE = [/\breilusti\b/, /laske\S* eteenpäin/i, /vuorokaudenai/, /minkä arvoi/i, /vasemmanpuolei|oikeanpuolei/, /väkäse|väkäne/, /numero \d\d/, /\bpalomie/i, /ihonväri/, /kun valo pysähtyy/, /aurinkoisia tunteja/, /montako (kynttilä|pullo|ruutu)\b/i, /enemmän kuin \d* ?\S+(?:ta|tä)\b/, /\bmuslimie?n joulu/i, /\bLohdu(?:t|ta) /, /\bneekeri|\beskimo/i, /Oletko sinä uskovainen/, /Rukoilkaa|rukoillaan yhdessä/, /\bO ja X\b/, /ystävänpäivänä kaikki/,
  /* the review of this batch */ /, vai\b/, /lähipaik/i, /\bsul(?:je|jen|kea|kee|ki)\S* puhel/i, /miksi ne ovat|miksi sääntö on\?/i, /meillä on (?:samaa|eri)\b/i, /autot eivät näe/i, /tataar/i, /lasten lehti/i, /vieras mies/i, /\buusia vanhempia/, /kasteen vesi/, /edellisenä päivänä/, /luonnon vai ihmisen/i];
/** what a story of a religion says is asked with the word story; a fact needs no such word */
const KERTOMUS = new Set(['G1-776', 'G1-983', 'G1-984', 'G1-023']);
/** right and wrong are for facts: a sentence of what I do is answered with kyllä or ei */
const MINA = /^(?:Tyhjennän|Jätän|Katselen|Katson|Kaivan|Kysyn|Kysymme|Pidän|Panen|Otan|Annan|Syön|Juon|Juoksen|Saan|Menen|Autan|Kerron|Odotan|Heitän|Pesen|Nukun|Juomme|Syömme|Maistan|Laulan|Huudan|Lähden|Kuuntelen|Käytän) /;
/** four steps or more never stand almost in order: the first row is not number 1, no run of n - 1 rows is in order */
const melkein = (L) => { if (L.length < 4) return false; let run = 1, most = 1; for (let i = 1; i < L.length; i++) { run = L[i] > L[i - 1] ? run + 1 : 1; most = Math.max(most, run); } return L[0] === 1 || most > L.length - 2; };
/** the closed content of a sheet, whatever its order: five different ones on five copies, or at least two */
const VIISI = { 'G1-951': [1], 'G1-955': [1], 'G1-162': [1, 2], 'G1-765': [1, 2], 'G1-628': [1], 'G1-770': [1], 'G1-758': [1], 'G1-651': [1] }, KAKSI = ['G1-629', 'G1-771', 'G1-751', 'G1-014', 'G1-955', 'G1-841', 'G1-764', 'G1-754', 'G1-846', 'G1-756', 'G1-668', 'G1-776', 'G1-983', 'G1-980'];
const sisalto = (p) => [...new Set(p.items.map((it) => `${it.kind}|${it.kind === 'art' ? it.key : it.t}|${it.kind === 'order' || it.kind === 'steps' ? '' : it.multi ? it.opts.map((o) => o.w).sort().join(',') : it.key}`))].sort().join('\n'), eri = (L) => new Set(L).size;
const STOP = new Set(['olla', 'olen', 'ovat', 'joka', 'jota', 'mitä', 'missä', 'kaikki', 'lapsi', 'lapsen', 'lapset', 'koulu', 'päivä']);
const gros = (s) => (low(s).replace(/#.*/, '').match(/[a-zäöšž]{4,}/g) || []).filter((w) => !STOP.has(w)).map((w) => w.slice(0, w.length > 7 ? 6 : w.length > 5 ? 5 : 4));
/** the answer of one task given away by another, or by its own words: read one by one, these say nothing that helps */
const LUETTU = { 'G1-771': /Mitä puuttuu/, 'G2-689': /Varjoa ei ole/, 'G1-637': /Utsjoella/, 'G1-841': /=> lääkäri/, 'G1-757': /=> satukirja/ };
/* the line under the title names every kind of thing the page asks for */
const ORD = { ov: /O \(oikein\) tai V \(väärin\)/, ring: /[Yy]mpyröi/, match: /[Yy]hdistä/, draw: /[Pp]iirrä|[Ll]iimaa|[Vv]äritä/, tf: /[Rr]astita/, ask: /[Rr]astita/, sort: /[Rr]astita/, pick: /[Rr]astita/, check: /[Rr]astita|[Mm]erki/, choose: /[Rr]astita|[Vv]alitse/, write: /[Kk]irjoita|[Kk]erro|[Tt]ee/, fill: /[Kk]irjoita|[Ll]aske/, letters: /[Kk]irjoita|[Kk]irjain/, order: /[Kk]irjoita/, steps: /[Kk]irjoita/ }, DEL = [['O \\(oikein\\)', ['ov']], ['[Yy]hdistä', ['match']], ['[Rr]astita', ['tf', 'ask', 'sort', 'pick', 'check', 'choose', 'ark', 'art']], ['[Kk]irjoita 1', ['order', 'steps']]];
const linje = (ins, kinds) => kinds.filter((k) => ORD[k] && !ORD[k].test(ins)).map((k) => 'no word for ' + k).concat(DEL.filter(([r, L]) => new RegExp(r).test(ins) && !kinds.some((k) => L.includes(k))).map(([r]) => 'no part for ' + r));
/** a name or a thing in a sentence frame: the case that the sentence asks for */
const SIJA = [
  [/Ostat torilta (\S+) ja (\S+)\. /, Object.values(OSTO)], [/Mikä on ([^?.]+?) vieressä\?/, Object.values(GEN)], [/(\S+) pitää säästää näin/, Object.values(NIMI)],
  [/Minkä ohi [^?]*\? (\S+) \S+ \S+ /, Object.values(PAIKKA).map((x) => x[0])],
];

/** how a part is answered: a letter O or V, a circle round kyllä or ei, or the kind of the part itself */
const laji = (p, x, i) => { const L = p.items.filter((it) => it.part === i); return L.some((it) => it.ov) ? 'ov' : L.length && L.every((it) => it.ring) ? 'ring' : x.kind; };
function faults(html, extra) {
  const p = read(html, extra), f = new Set(), bad = (m) => f.add(m), id = p.id, $ = p.$, all = p.child + ' ¶ ' + p.teacher, facit = p.T.Ratkaisut || '', flat = norm(facit), T = FACTS[id] || {};
  if (!REG[id] || !p.lv) { bad('no page'); return { f: [...f], p }; }
  const hole = /undefined|NaN|\[object|\bnull\b|””|\s,|\.\.(?!\.)|\$\{| \.(?!\.)/; if (hole.test(all)) bad('the text has a hole: ' + (all.match(new RegExp('.{0,20}(' + hole.source + ').{0,20}')) || [''])[0]);
  if (/[\u{1F000}-\u{1FFFF}\u2705\u274C]/u.test(all)) bad('an emoji'); if (/www\.|https?:|\.(com|fi)\b/.test(all)) bad('a web address');
  const piirros = Object.values(p.big).flatMap((v) => texts(v).map((x) => x.t)).join(' ¶ ') + ' ¶ ' + p.items.map((x) => x.ord).join(' ¶ ');
  const vieras = /.{0,12}([åÅæøÆØßüÜéèçñ]|(?<![\p{L}])(och|inte|är|inget|ikke|eller|hvor|jeg|skola|kyrka|skole|vrai|faux|the|and|not|ist|und)(?![\p{L}])).{0,12}/u; if (vieras.test(all + ' ¶ ' + piirros)) bad('a foreign word: ' + (all + ' ¶ ' + piirros).match(vieras)[0]); 
  if (/["'‘“„«»—]/.test(all)) bad('a quote or a dash that Finnish does not use: ' + all.match(/.{0,12}["'‘“„«»—].{0,12}/)[0]); if (/\S– |\s–\S/.test(all.replace(/\d–\d/g, ''))) bad('a dash without its two spaces: ' + all.match(/.{0,10}(\S– |\s–\S).{0,10}/)[0]);
  if (/\d\.\d\d ?€|€\d|\d€/.test(all.replace(/\s/g, ' '))) bad('a price that is not written as 2,50 €');
  for (const re of RETIRE) if (re.test(all)) bad('a wording that the review took out: ' + all.match(re)[0]);
  if (/politibil/.test(html)) bad('a police car with a Norwegian word');
  if (/Käännä paperi ylösalaisin/.test(p.child) && (p.big.tyhjaluokka || p.parts.some((x) => x.kind === 'draw')) && !/Käännä paperi takaisin/.test(p.child)) bad('the paper is never turned back before the child draws');
  if (/kamel2/.test(html) && !/Kuvan mies on kamelin omistaja\./.test(p.child)) bad('the man in the picture is not named on the page of the child');
  { const m = /(\S+) saa lahjaksi (\d+) euroa/.exec(p.child), w = m && new RegExp(`${m[1]} säästää joka viikko (\\d+) euroa`).exec(p.child); if (m && (!w || w[1] !== m[2])) bad('the gift is not the money of one week'); }
  if (id === 'G1-773' && (Math.max(...p.votes) > [6, 8, 10][p.lv - 1] || (p.lv === 3 && (p.votes.reduce((a, b) => a + b, 0) > 10 || Math.max(...p.votes) - Math.min(...p.votes) > 5)))) bad('the votes go over the numbers of August: ' + p.votes);
  if (/recht-gesundheit|red-?cross|roedekors/i.test(html)) bad('the red cross, a protected emblem');
  if (/saamelais|\blapin(puku|lai)|\bkota\b|\bjoiku|romani/i.test(all)) bad('content about a minority that nobody of it has read');
  for (const l of ['Näin teette', 'Hyvä tietää']) if (!(p.T[l] || '').trim()) bad('the page for the teacher is not whole: ' + l);
  for (const [re, L] of SIJA) for (const m of all.matchAll(new RegExp(re.source, 'g'))) for (const w of m.slice(1)) if (!L.includes(w)) bad(`the wrong case in a sentence: ${m[0]}`);
  const N = REG[id].ins[p.lv - 1]; linje(N, p.parts.map((x, i) => laji(p, x, i))).forEach((x) => bad('the line under the title: ' + x));
  const keyed = p.items.filter((it) => !FRI.test(it.key)); if (keyed.length && !facit) bad('no key');
  if (/[.!?][:,;](?!\))|[.] –/.test(facit)) bad('two marks beside each other in the key: ' + facit.match(/.{0,20}([.!?][:,;]|[.] –)/)[0]);
  if (p.big.roskat) { const L = [...p.big.roskat.matchAll(/data-rusk="([^"]+)"/g)].map((m) => m[1]), n = { viisi: 5, 'seitsemän': 7 }[(p.child.match(/Etsi (viisi|seitsemän) roskaa/) || [])[1]]; if (L.length !== n || new Set(L).size !== n) bad(`${L.length} things lie on the ground, the heading says ${n}`); if ((flat.split('2. ')[0].match(/, /g) || []).length !== n - 1) bad('the key does not name every thing on the ground'); }
  if (id === 'G1-637' && p.lv > 1) for (const m of flat.matchAll(/(?:(Helsingissä|Utsjoella) )?(\S+?kuu)(?:ssa)?: (\d+) ruutua/g)) if (Math.abs(VALO(m[1] === 'Utsjoella' ? 69.9 : 60.17, KK.indexOf(m[2])) - m[3]) > 1.1) bad(`the hours of light are not right: ${m[0]}`);
  /* no answer in a caption, in a speech bubble, over a column or in another task; the tasks are read aloud */
  if (!(p.T['Näin teette'] || '').includes(LES)) bad('the page for the teacher does not say that the tasks are read aloud');
  const caps = p.items.filter((x) => ['order', 'steps'].includes(x.kind)).map((x) => x.t), holds = (cap, s) => { const g = gros(s), c = gros(cap); return g.length ? g.every((w) => c.includes(w)) : new RegExp('(^|[^a-zäö])' + bare(s).replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '($|[^a-zäö])').test(low(cap)); };
  for (const it of p.items) if (!it.multi && (it.kind === 'ask' || (it.kind === 'tf' && it.opts[0] && it.opts[0].right && gros(it.t).length > 1))) for (const cap of caps) if (holds(cap, it.kind === 'ask' ? it.key : it.t) && !(it.kind === 'ask' && it.opts.some((o) => !o.right && caps.some((k) => holds(k, o.w))))) bad(`the answer stands under a picture on the page: ${it.t} – ${cap}`);
  /* a partner that is only a picture says nothing in words */
  const p2 = { ...p, items: p.items.map((it) => (it.kind === 'match' && p.parts[it.part].right.every((x) => !x.t) ? { ...it, key: '' } : it)) };
  for (const it of p2.items) { const x = TELL(p2, it); if (x && !(LUETTU[id] && LUETTU[id].test(x))) bad('the sheet gives the answer: ' + x); }
  p.parts.forEach((x, i) => { if (x.kind === 'sort') p.items.filter((it) => it.part === i && it.pic && x.heads.includes(it.pic)).forEach((it) => bad('the picture over the column lies in a row: ' + it.q)); });
  for (const it of p.items) if (it.ord && !it.multi && ['match', 'ask', 'fill', 'sort'].includes(it.kind) && holds(it.ord, it.key)) bad(`the picture says the answer: ${it.q} ${it.key}`);
  const nums = {}, inKey = (w) => { if (w && !low(flat).includes(bare(w))) bad('the key does not name ' + w); };
  for (const it of p.items) {
    const R = it.opts.filter((o) => o.right).map((o) => o.w), F1 = T[it.kind + '|' + it.h] || {};
    if (it.kind !== 'art' && new Set(it.opts.map((o) => o.w)).size !== it.opts.length) bad('an answer twice: ' + (it.q || it.h));
    if (it.multi) {
      it.opts.forEach((o, i) => { if ((it.key[i] === '1') !== o.right) bad('the marks and the boxes differ: ' + o.w); const s = id === 'G1-018' && /Mitä puet/.test(it.h) ? PUKU[saa(p)] : null, t = s ? s.includes(o.w) : F1[o.q] === undefined ? null : F1[o.q] === 'kyllä'; if (t === null) bad('no fact for: ' + it.h + ' ' + o.q); else if (t !== o.right) bad(`wrong: ${o.w} is ${t ? 'right' : 'not right'}`); if (o.right) inKey(o.w); });
      const n = { yksi: 1, kaksi: 2, kolme: 3, 'neljä': 4, viisi: 5 }[(it.h.match(/[Rr]astita (yksi|kaksi|kolme|neljä|viisi)/) || [])[1]]; if (R.length < 1) bad('nothing is right'); if (n && R.length !== n) bad(`${R.length} right, the heading asks for ${n}`); continue;
    }
    if (it.opts.length && it.kind !== 'art') { if (R.length !== 1) bad(`${R.length} right answers: ${it.q}`); else if (it.key !== R[0]) bad(`the stamp says ${it.key}, the box ${R[0]}: ${it.q}`); }
    if (['order', 'steps'].includes(it.kind)) { (nums[it.part] = nums[it.part] || []).push([Number(it.key), it.t || '#' + it.pic, it.pic]); if (KUVA[it.t] && it.pic && it.pic !== KUVA[it.t] && !(it.t === 'villapaita' && it.pic === 'clothing/sweater')) bad(`the picture of ${it.t} is ${it.pic}`); continue; }
    if (PLACE[id] && ((it.kind === 'letters' && /^[A-Fa-g]$/.test(it.key)) || (it.kind === 'fill' && /^[A-Fa-g]$/.test(it.t)))) {
      const L = it.kind === 'letters' ? it.key : it.t, nom = it.kind === 'letters' ? it.t : it.key, hit = Object.entries(p.big).flatMap(([b, v]) => { const P = (PLACE[id][b] || PLACE[id])[nom]; return P ? [[P, texts(v).filter((x) => x.t === L)]] : []; })[0];
      if (!hit) bad('no place known for: ' + nom); else if (hit[1].length !== 1) bad(`the letter ${L} stands ${hit[1].length} times in the picture`); else if (Math.hypot(hit[1][0].x - hit[0][0], hit[1][0].y - hit[0][1]) > 9) bad(`${nom} is not at ${L}`); if (!new RegExp('(^|[ .:])' + L + '(?![a-zäö])').test(flat)) bad('the key does not give the letter of ' + nom); continue; }
    if (FRI.test(it.key)) continue;
    if (it.kind === 'match') {
      const r = p.parts[it.part].right, g = gros(it.key), l = gros(it.t).filter((w) => g.includes(w)); if (/^(Hän|Se|Ne|He) /.test(it.key)) bad('the pronoun gives the partner: ' + it.key); if (l.length && r.some((x) => x.t)) bad(`the label holds the answer: ${it.t} – ${it.key}`);
      if (r.every((x) => !x.t)) { const i = r.findIndex((x) => x.pic === PARTNER[it.key]); if (i < 0) bad(`the picture of ${it.key} is not on the right`); else if (!low(flat).includes(' – kuva ' + (i + 1))) bad(`the key does not name the picture of ${it.t}`); } else { const n = r.filter((x) => bare(x.t) === bare(LYHYT[it.key] || it.key)).length; if (n !== 1) bad(`the partner of ${it.q} stands ${n} times on the right: ${it.key}`); } }
    if (it.kind === 'tf' || it.kind === 'sort') { const w = it.opts.map((o) => o.w).join(); if (/oikein|väärin/.test(w) && !it.ov) bad('true or false is ticked, not written O or V: ' + it.q); if (w === 'kyllä,ei' && !it.ring) bad('kyllä or ei is ticked, not circled: ' + it.q); }
    if (it.ov) { if (it.h !== (KERTOMUS.has(id) ? 'Mitä kertomuksessa sanotaan? ' : '') + 'Kirjoita O (oikein) tai V (väärin).') bad('the heading does not say what O and V mean: ' + it.h); if (MINA.test(it.t)) bad('right or wrong is asked about what I do: ' + it.t); const i = p.items.filter((x) => x.part === it.part).indexOf(it); if (!new RegExp(`(^|[ .])${it.pic ? i + 1 : 'abcdefgh'[i]} ${it.ov}(?![a-zäö])`).test(flat)) bad('the key does not give O or V for ' + it.t); }
    if (it.ring && !/[Yy]mpyröi kyllä tai ei\.$/.test(it.h)) bad('the heading does not say that kyllä or ei is circled: ' + it.h);
    const c = laske(p, it);
    if (c !== undefined) { if (c !== it.key) bad(`the drawing says ${c}: ${it.h} ${it.q} ${it.key}`); if (!(id === 'G1-670' && it.kind === 'art') && it.kind !== 'sort') inKey(it.key); continue; }
    const fact = F1[it.q]; if (fact === undefined) { bad(`no fact for: ${it.kind} ${it.h} ${it.q} => ${it.key}`); continue; }
    const [a, w = ''] = fact.split('~'), W = w.split('/'); const A = a.split('|'); if (!A.includes(it.key)) bad(`wrong: ${it.q} is ${a}, not ${it.key}`);
    if (it.kind === 'ask') { it.opts.forEach((o) => { if (!A.includes(o.w) && !W.includes(o.w)) bad(`an answer nobody has read: ${it.q} ${o.w}`); }); if (it.opts.filter((o) => A.includes(o.w)).length > 1) bad('two right answers: ' + it.q); }
    if (['ask', 'fill', 'letters'].includes(it.kind)) inKey(it.key); if (it.kind === 'sort' && !low(flat).includes(bare(it.t))) { const g = p.items.filter((x) => x.part === it.part), b = 'abcdefgh'[g.indexOf(it)]; if (!new RegExp(it.key.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ': (?:[^·\\n]*, )?' + b + '(?![a-zäö])').test(flat)) bad('the key does not name ' + it.t); } if (it.kind === 'match' && !p.parts[it.part].right.every((x) => !x.t) && !low(flat).includes(bare(it.key))) bad('the key does not name ' + it.key);
  }
  for (const n of Object.values(nums)) { const s = n.slice().sort((x, y) => x[0] - y[0]); if (s.some((x, i) => x[0] !== i + 1)) bad('the numbers are not 1 to ' + s.length);
    if (!(SEQ[id] || []).some((S) => { const at = s.map((x) => S.indexOf(x[1])); return at.every((x, i) => x >= 0 && (!i || x > at[i - 1])); })) bad('the steps are out of order: ' + s.map((x) => x[1]).join(' > '));
    if (n.every((x, i) => x[0] === i + 1)) bad('the steps already stand in the right order'); if (melkein(n.map((x) => x[0]))) bad('the steps stand almost in order: ' + n.map((x) => x[0]).join(' ')); s.forEach((x) => { if (!new RegExp('(^|[·.,] )' + x[0] + ' \\S').test(flat)) bad('the key does not name number ' + x[0]); }); }
  void $; return { f: [...f], p };
}
/** the order of the two answers of every task with two choices and three rows or more */
const orden = (p) => p.parts.map((x, i) => p.items.filter((it) => it.part === i && !it.multi && it.opts.length === 2 && it.kind !== 'ask').map((it) => it.opts.findIndex((o) => o.right)).join('')).filter((s) => s.length > 2);
/** five copies: five orders; the 15 sheets: none more than twice from four rows on (three times where a page has two such tasks) */
function ordenFeil(L) { const f = [], all = {}, most = Math.max(0, ...L.map((five) => five[0].filter((x) => x.length > 3).length)); L.forEach((five, l) => { for (let k = 0; k < five[0].length; k++) { const o = five.map((x) => x[k]); if (new Set(o).size !== o.length) f.push(`level ${l + 1}: two copies with the same order of the two answers: ${o.join(' ')}`); o.forEach((x) => { if (x.length > 3) { all[x] = (all[x] || new Set()).add(l + '-' + five.findIndex((q) => q[k] === x)); } }); } }); for (const [x, s] of Object.entries(all)) if (s.size > Math.max(2, most + 1)) f.push(`the order ${x} stands on ${s.size} of the 15 sheets`); return f; }
const places = (p) => p.items.map((it) => (it.multi ? it.key : it.opts.length ? it.opts.findIndex((o) => o.right) : ['order', 'steps', 'letters', 'art'].includes(it.kind) ? it.key : it.q)).join('|');
const ordreDans = (dans, mots) => { let a = -1; return mots.length > 1 && mots.every((m) => { const i = dans.findIndex((w, k) => k > a && m.includes(w)); if (i < 0) return false; a = i; return true; }); }, tri = (s) => (low(s).replace(/#.*/, '').match(/[a-zäö]{3,}/g) || []).map((w) => w.slice(0, 5));
/** words that give a statement away: [true with, true, false with, false] */
const MERKKI = ['kaikki', 'kaikilla', 'kaikkien', 'aina', 'koskaan', 'vain', 'ikinä', 'täytyy', 'kokonaan', 'mikään', 'kukaan', 'jokainen', 'kaikkialla', 'ainoa', 'mitään'], VARO = ['joskus', 'usein', 'moni', 'monet', 'voi', 'jotkut', 'osa', 'voin', 'saa', 'ehkä'];
const lasku = (R, L) => { const h = (t) => (low(t).match(/[a-zäö]+/g) || []).some((w) => L.includes(w)), a = R.filter((x) => x.yes), b = R.filter((x) => !x.yes); return [a.filter((x) => h(x.t)).length, a.length, b.filter((x) => h(x.t)).length, b.length]; };
const vino = ([a, n, b, m], k) => n > 0 && m > 0 && ((b >= k && b / m > 2.5 * (a / n)) || (a >= k && a / n > 2.5 * (b / m)));

(async () => {
  const t0 = Date.now(), types = {}, fi = require(path.join(WG, 'i18n/strings.fi.json')), titles = {}, pend = args.includes('--before-put');
  for (const x of Object.values(fi.types || fi)) if (x && x.title) titles[x.title] = (titles[x.title] || 0) + 1;
  for (const id of IDS) {
    let t; try { t = loadType(id); } catch (e) { ok(false, `${id} does not load: ${e.message}`); continue; } types[id] = t; const g = REG[id];
    ok(g.title.length <= 70 && !/\|/.test(K.brk(g.title)), `${id} title: ${g.title}`); ok(new Set(g.ins).size === 3 && g.ins.every((x) => x.length <= 78), `${id} level instructions`); ok(g.but.length >= 40 && g.but.length <= 80 && low(g.but) !== low(g.title), `${id} skill sentence ${g.but.length}`);
    ok(!pend || !titles[K.ty(g.title)], `${id}: another Finnish page has this title`);
    if (!pend) { const S = resolveStrings(id, 'fi', t), ins = [1, 2, 3].map((l) => withLevelInstruction(S, id, l, 'fi')); ok(norm(S.title) === norm(K.ty(g.title)), `${id} title in the strings: ${S.title}`); ok(titles[S.title] === 1, `${id} title used ${titles[S.title]} times`); ok(ins.map((x) => norm(x.instruction)).join() === g.ins.map((x) => norm(K.ty(x))).join(), `${id} level instructions in the strings`); ok(!ins.some((x) => /\|/.test(x.printTitle || '')), `${id}: a bar in the title`); }
    for (const L of SEQ[id] || []) if (ordreDans(tri(g.title), L.map(tri)) && id !== 'G1-026') ok(false, `${id}: the title prints the order asked for`);
    if (NEW[id]) { let threw = false; try { t.build({ difficulty: 1, locale: 'de' }, { rng: makeRng('1') }); } catch (e) { threw = true; } ok(threw && t.onlyLocales.includes('fi'), `${id} prints another language`); }
  }
  /* the longest answer is not the right one more often than chance allows, over the batch and in a type */
  { let n = 0, L = 0; for (const [id, G] of Object.entries(FACTS)) { let a1 = 0, b1 = 0; for (const [k, T] of Object.entries(G)) if (/^ask/.test(k)) for (const v of Object.values(T)) { const [a, w = ''] = v.split('~'); if (a.includes('|') || !w) continue; n++; a1++; if (a.length > Math.max(...w.split('/').map((x) => x.length))) { L++; b1++; } } ok(a1 < 4 || b1 / a1 <= 0.5, `${id}: the right answer is the longest in ${b1} of ${a1} questions`); } ok(L / n < 0.38, `the right answer is the longest in ${L} of ${n} questions`); }
  /* no word tells a true sentence from a false one */
  { const R = []; for (const [id, G] of Object.entries(FACTS)) for (const [k, T] of Object.entries(G)) if (/^tf/.test(k)) for (const [t, v] of Object.entries(T)) R.push({ id, t, yes: /^(oikein|kyllä|leikkiä|totta|myös nyt)/.test(v) }); for (const [n, L] of [['signal', MERKKI], ['careful', VARO]]) { const c = lasku(R, L); ok(!vino(c, 8), `${n} words in ${c[0]} of ${c[1]} true and ${c[2]} of ${c[3]} false sentences`); for (const id of new Set(R.map((x) => x.id))) { const d = lasku(R.filter((x) => x.id === id), L); ok(!vino(d, 3), `${id}: ${n} words in ${d[0]} of ${d[1]} true and ${d[2]} of ${d[3]} false sentences`); } } ok(vino([0, 10, 8, 10], 8) && !vino([5, 10, 8, 10], 8), 'poison: words that tell are not found'); }
  let pages = 0; const clean = {}, to2 = {}, NY = {};
  for (const id of IDS) for (const lv of [1, 2, 3]) {
    if (!types[id]) continue; const seen = {}, pos = {}, sigs = [], at = [], SIS = []; let yes = 0, tfs = 0;
    for (let s = 1; s <= SEEDS; s++) {
      let b; try { b = build(types[id], lv, s); } catch (e) { seen['throws: ' + e.message] = s; continue; }
      if (s < 6) { const w = build(types[id], lv, s, s + 5 * lv); if (w.bodyHtml !== b.bodyHtml || w.extraPages[0].bodyHtml !== b.extraPages[0].bodyHtml) seen['the wave numbers its copies through the levels and gets another page'] = s; }
      pages++; const { f, p } = faults(b.bodyHtml, b.extraPages[0].bodyHtml); f.forEach((x) => { seen[x] = seen[x] || s; }); if (s === 1) clean[id + '|' + lv] = b; if (lv === 2 && s < 26) own(p).forEach((x) => (NY[id] = NY[id] || { two: new Set(), three: [] }).two.add(x)); if (lv === 3 && s < 7) (NY[id] = NY[id] || { two: new Set(), three: [] }).three.push(p);
      if (id === 'G1-766') p.items.filter((it) => /order|steps/.test(it.kind)).forEach((it) => { if (/Kouluvuosi/.test(it.h) !== (lv === 3)) seen['the order asked for is not that of the level'] = s; });
      if (s < 6) { sigs.push(b.bodyHtml + b.extraPages[0].bodyHtml); at.push(places(p)); SIS.push(sisalto(p)); ((to2[id] = to2[id] || [])[lv - 1] = to2[id][lv - 1] || []).push(orden(p)); }
      p.items.forEach((it) => { if (it.multi || !it.opts.length || it.kind === 'sort') return; const k = it.opts.length, i = it.opts.findIndex((o) => o.right); if (it.kind === 'tf') { tfs++; if (i === 0) yes++; } else (pos[k] = pos[k] || Array(k).fill(0))[i]++; });
    }
    const S = Object.entries(seen); ok(!S.length, `${id} level ${lv}: ` + S.slice(0, Number(opt('per', 4))).map(([k, s]) => `${k} (seed ${s})`).join('; ') + (S.length > 4 ? ` … ${S.length} in all` : ''));
    ok(new Set(sigs).size === sigs.length, `${id} level ${lv}: copies 1 to 5 repeat a page`); if (at[0]) { ok(at[0] !== at[1], `${id} level ${lv}: copies 1 and 2 have the same answer places`); ok(at[2] !== at[3], `${id} level ${lv}: copies 3 and 4 have the same answer places`); }
    if (SIS.length === 5) { if ((VIISI[id] || []).includes(lv)) ok(eri(SIS) === 5, `${id} level ${lv}: only ${eri(SIS)} different contents on five copies`); else if (KAKSI.includes(id)) ok(eri(SIS) > 1, `${id} level ${lv}: the same closed content on all five copies`); }
    if (SEEDS >= 200) { for (const [k, a] of Object.entries(pos)) { const n = a.reduce((x, y) => x + y, 0); if (n >= 200) ok(a.every((x) => Math.abs(x / n - 1 / k) < 0.11) || (Number(k) === 3 && n <= SEEDS && a.every((x) => x / n > 0.19 && x / n < 0.41)) /* one question a page and five copies: 2, 2 and 1 */, `${id} level ${lv}: the right answer sits ${a.map((x) => Math.round(100 * x / n)).join('/')} %`); } if (tfs >= 200) ok(Math.abs(yes / tfs - 0.5) < 0.11, `${id} level ${lv}: ${Math.round(100 * yes / tfs)} % are true`); }
  }
  if (SEEDS >= 5) for (const id of Object.keys(to2)) { const o = ordenFeil(to2[id].filter((x) => x && x.length === 5)); ok(!o.length, `${id}: ${o.slice(0, 3).join('; ')}`); }
  /* render */
  const HEAD = (title, poison) => { const nb = (t) => t.replace(/[\s\u00A0\u200B\u00AD]+/g, ' ').trim(), els = [...document.querySelectorAll('body *')].filter((e) => nb(e.textContent) === nb(title) && e.getClientRects().length), h = els[els.length - 1]; if (!h) return 'no heading on the page'; if (poison) h.textContent = poison; const W = document.createTreeWalker(h, NodeFilter.SHOW_TEXT); let t; while ((t = W.nextNode())) for (const m of t.data.matchAll(/[^\s\u00A0\u200B]+/g)) { const g = document.createRange(); g.setStart(t, m.index); g.setEnd(t, m.index + m[0].length); if (new Set([...g.getClientRects()].map((q) => Math.round(q.top / 6))).size > 1) return 'the heading breaks inside the word ' + m[0]; } return ''; };
  let shots = 0; if (!args.includes('--no-render')) {
    const puppeteer = require('puppeteer'), fs = require('fs'), { renderInstance } = require(path.join(WG, 'render', 'render-instance.js')), OUT = fs.mkdtempSync(path.join(require('os').tmpdir(), 'fiw1-')), browser = await puppeteer.launch({ headless: 'new' }), page = await browser.newPage();
    try { for (const id of IDS) for (const lv of [1, 2, 3]) for (let s = 1; s <= SWEEP; s++) { const g = REG[id], ti = K.ty(g.title), pt = K.brk(g.title); try {
      const r = await renderInstance({ type: types[id], theme: null, difficulty: lv, locale: 'fi', strings: { title: ti, instruction: K.ty(g.ins[lv - 1]), ...(pt !== ti ? { printTitle: pt } : {}), source: 'locale' }, variant: s, page, outDir: OUT, baseName: 'x' }); shots++;
      const bad = [].concat(r.qa.lints || [], r.qa.verify || [], (await page.evaluate(HEAD, ti)) || []); if (shots === 1 && !args.includes('--no-poison')) { const z = await page.evaluate(HEAD, ti, 'luonto\u00A0koko\u00A0pitkän\u00A0kouluvuoden\u00A0ja\u00A0kesäloman\u00A0ajan\u00A0ja\u00A0myös\u00A0'); ok(/breaks/.test(z || ''), `poison: a heading that breaks inside a word is not found (${z})`); }
      if (bad.length) console.error(`  ${id} level ${lv} copy ${s}: ${JSON.stringify(bad).slice(0, 220)}`);
      ok(!bad.length, `${id} level ${lv} copy ${s}: ${JSON.stringify(bad).slice(0, 220)}`); } catch (e) { ok(false, `${id} level ${lv} copy ${s}: ${e.message.slice(0, 220)}`); } } } finally { await browser.close(); fs.rmSync(OUT, { recursive: true, force: true }); }
  }
  /* the open last task is another one in each of the five copies (own records keep theirs) */
  const samaLoppu = (L) => new Set(L).size < L.length, OMA = new Set(['G1-770|1', 'G1-629|1', 'G1-651|1']);
  { const { buildPage } = require('../types/_shared/native/_fi-world-1-kit.js'), { ALL: SIVUT } = require('../types/_shared/native/_fi-world-1-pages.js');
    for (const id of IDS) for (const lv of [1, 2, 3]) { const L = [1, 2, 3, 4, 5].map((v) => buildPage(SIVUT[id], lv, { seedVariant: v }).bodyHtml.replace(/<style>[\s\S]*?<\/style>/g, '').split('<div data-w1-part="').filter((x) => !/^rule"/.test(x)).pop()); if (!/^(draw|write)"/.test(L[0]) || OMA.has(id + '|' + lv)) continue; ok(!samaLoppu(L.map((h) => h.replace(/<svg[\s\S]*?<\/svg>|<[^>]+>/g, ' ').replace(/\s+/g, ' '))), `${id} level ${lv}: the last open task is the same in two copies`); } }
  /* poison */
  for (const [id, { two, three }] of Object.entries(NY)) { let a = 0, n = 0; three.forEach((p) => { const x = uutta(p, two); a += x[0]; n += x[1]; }); ok(!n || 2 * a >= n, `${id}: only ${a} of ${n} closed items of level 3 are new`); }
  if (!args.includes('--no-poison')) { const it = (t, key) => ({ kind: 'ask', h: 'Rastita.', t, key, opts: [] }), two = new Set(own({ items: [it('Mikä kelluu?', 'korkki')] })); const n = (...L) => { const [a, b] = uutta({ items: L }, two); return 2 * a >= b; }; ok(!n(it('Mikä kelluu?', 'korkki')) && n(it('Mikä kelluu?', 'korkki'), it('Miksi?', 'a')), 'poison: a level 3 that repeats level 2 is not found'); }
  let poisons = 0; if (!args.includes('--no-poison') && !ONLY.length) {
    const first = (id, lv, fn, want, extraFn) => { const b = clean[id + '|' + lv]; if (!b) return ok(false, `poison ${id}: no page`); const e = b.extraPages[0].bodyHtml, c = faults(b.bodyHtml, e).f, h = fn ? fn(b.bodyHtml) : b.bodyHtml, x = extraFn ? extraFn(e) : e, d = faults(h, x).f; poisons++; ok(!c.length, `poison ${id}: the clean page fails: ${c[0]}`); return ok((h !== b.bodyHtml || x !== e) && d.some((q) => want.test(q)), `poison ${id} level ${lv} ${want}: not found (${String(fn).slice(0, 60)} ${d.slice(0, 2).join('; ')}${h === b.bodyHtml && x === e ? 'nothing changed' : ''})`); };
    const has = (id, l, re) => clean[id + '|' + l] && re.test(clean[id + '|' + l].bodyHtml), find = (id, re) => [1, 2, 3].find((l) => has(id, l, re));
    const swap = (re) => (h) => { const k = [...h.matchAll(re)]; const set = (x, w) => x.replace(/data-c3-key="[^"]*"/, `data-c3-key="${w}"`); return k.length > 1 ? h.replace(k[0][0], '\u0001').replace(k[1][0], set(k[1][0], k[0][1])).replace('\u0001', set(k[0][0], k[1][1])) : h; };
    const part = (kind, fn) => (h) => { const i = h.indexOf(`data-w1-part="${kind}"`); if (i < 0) return h; const j = h.indexOf('data-w1-part="', i + 20); return h.slice(0, i) + fn(j < 0 ? h.slice(i) : h.slice(i, j)) + (j < 0 ? '' : h.slice(j)); };
    const KEY = (k) => part(k, swap(/data-c3-item="[^"]*" data-c3-key="([^"]+)"/g));
    /** the first question of a part: another box is the right one, in the stamp and in the marks */
    const TURN = (k) => part(k, (h) => { const m = h.match(/data-c3-item="[^"]*" data-c3-key="([^"]+)"[\s\S]*?(?=data-c3-item="|$)/); if (!m) return h; const o = [...m[0].matchAll(/data-c3-opt="([^"]+)"/g)].map((x) => x[1]).find((w) => w !== m[1]) || { O: 'V', V: 'O' }[m[1]]; return h.replace(m[0], m[0].replace(`data-c3-key="${m[1]}"`, `data-c3-key="${o}"`).replace(/data-c3-opt="([^"]+)" data-c3-right="\d"/g, (_, w) => `data-c3-opt="${w}" data-c3-right="${w === o ? 1 : 0}"`)); });
    const MARK = (k) => part(k, (h) => h.replace('data-c3-right="1"', 'data-c3-right="0"')), plus = (s) => (h) => h.replace(/<\/div>/, ' ' + s + '</div>'), key = (fn) => (e) => { const i = e.indexOf('>Ratkaisut<'); return i < 0 ? e : e.slice(0, i + 11) + fn(e.slice(i + 11)); };
    for (const id of Object.keys(SEQ)) { const lv = find(id, /data-w1-part="(order|steps)"/), k = has(id, lv, /data-w1-part="order"/) ? 'order' : 'steps'; first(id, lv, KEY(k), /out of order/); }
    for (const id of Object.keys(PLACE)) { first(id, find(id, /data-w1-part="letters"/), KEY('letters'), /is not at/); const l = find(id, /data-w1-part="fill"/); if (l && id !== 'G1-022') first(id, l, KEY('fill'), /is not at/); }
    for (const id of IDS) for (const k of ['tf', 'ask', 'sort']) { const lv = find(id, new RegExp(`data-w1-part="${k}"`)); if (lv) first(id, lv, TURN(k), /wrong:|the drawing says/); }
    for (const id of IDS) for (const k of ['match', 'fill']) { const lv = [1, 2, 3].find((l) => { const h = clean[id + '|' + l].bodyHtml, i = h.indexOf(`data-w1-part="${k}"`); return i >= 0 && [...h.slice(i).split('data-w1-part="')[1].matchAll(/data-c3-key="([^"]*)"/g)].filter((m) => !FRI.test(m[1])).length > 1; }); if (lv && !PLACE[id] && !(k === 'match' && read(clean[id + '|' + lv].bodyHtml, '').parts.find((x) => x.kind === 'match').right.every((x) => !x.t) && false)) first(id, lv, KEY(k), /wrong:|the drawing says/); }
    for (const id of IDS) { const lv = find(id, /data-w1-part="pick"/); if (lv) first(id, lv, MARK('pick'), /marks and the boxes|wrong:/); }
    first('G1-162', 2, (h) => h.replace(/(<rect x="[\d.]+" y=")(-?[\d.]+)(?=" width="9")/, (z, a, y) => a + (+y - 20)), /red column/); first('G1-162', 3, (h) => h.replace(/>−?\d+°</g, '>5°<'), /red column|2 answers/);
    first('G1-637', 1, (h) => h.replace(/>(\d+)(?:&nbsp;|\u00A0| )tuntia</, (z, n) => `>${+n + 4} tuntia<`), /has not/); first('G1-637', 2, null, /hours of light/, key((e) => e.replace(/: (\d+)(.)ruutua/, ': 1$2ruutua')));
    first('G1-773', 1, KEY('art'), /the drawing says/); first('G1-957', 1, KEY('letters'), /the drawing says/); first('G1-957', 2, (h) => h.replace(/data-lintu="[^"]+"/, 'data-lintu="x"'), /the drawing says/); first('G1-777', 1, KEY('letters'), /the drawing says/);
    first('G1-777', 2, (h) => h.replace(/M([\d.]+),206 L\1,186 L([\d.]+),186 L\2,206/g, (z, a, b) => `M${b},206 L${b},186 L${a},186 L${a},206`), /line does not go/);
    first('G1-012', 2, KEY('art'), /the drawing says/); first('G1-012', 3, (h) => h.replace('data-w1-own="fi1-ow-petliten"', 'data-w1-own="fi1-ow-petstor"').replace('data-w1-own="fi1-ow-laskburk"', 'data-w1-own="fi1-ow-petstor"'), /the drawing says/);
    first('G1-670', 1, part('art', (h) => h.replace(/data-c3-key="([AB])"/, (z, a) => `data-c3-key="${a === 'A' ? 'B' : 'A'}"`)), /the drawing says/); first('G1-670', 1, (h) => h.replace(/data-e2b-coin="\d+"/g, 'data-e2b-coin="5"'), /the drawing says/); first('G1-670', 3, (h) => h.replace(/Ostat torilta \S+ ja/, 'Ostat torilta omena ja'), /wrong case/); first('G1-852', 2, (h) => h.replace(/Mikä on (\S+?)n vieressä/, 'Mikä on $1 vieressä'), /wrong case/);
    first('G1-047', 2, (h) => { const w = h.match(/data-liitin="([^"]+)"/)[1]; return h.replace(new RegExp(`data-liitin="${w}"`, 'g'), 'data-liitin="musta"'); }, /the drawing says/); first('G1-067', 3, (h) => h.replace(/fill="#7FA8DB"/, 'fill="#F4D35E"').replace(/(data-w1-big="paiva"[\s\S]*?)fill="#7FA8DB"/, '$1fill="#F4D35E"'), /the drawing says/); first('G1-668', 1, (h) => h.replace(/viikko (\d+)/, 'viikko 1'), /the drawing says/);
    first('G1-042', 2, (h) => h.replace(/>−20.°C</, '>+4 °C<').replace(/>−20 °C</, '>+4 °C<'), /the drawing says/); first('G1-044', 3, (h) => h.replace(/täytti vuonna 20\d\d\?/, 'täytti vuonna 2030?'), /the drawing says/); first('G1-018', 1, (h) => h.replace(/Aurinko paistaa\.|Sataa ja tuulee\.|Sataa lunta\./, (m) => (/Aurinko/.test(m) ? 'Sataa lunta.' : 'Aurinko paistaa.')), /wrong:/);
    first('G1-661', 1, (h) => h.replace(/data-rusk="[^"]+"/, 'data-x="1"'), /lie on the ground/); first('G1-661', 1, null, /does not name/, key((e) => e.replace(/>[^<]+</, '>1. 2<')));
    const A2 = IDS.find((id) => has(id, 2, /data-w1-part="ask"/)); first(A2, 2, part('ask', (h) => h.replace(/data-c3-opt="([^"]+)" data-c3-right="0"/, 'data-c3-opt="laskea tuhanteen" data-c3-right="0"')), /nobody has read/);
    first(A2, 2, part('ask', (h) => { const o = [...h.matchAll(/data-c3-opt="([^"]+)"/g)].map((m) => m[1]); return h.replace(`data-c3-opt="${o[1]}"`, `data-c3-opt="${o[0]}"`); }), /an answer twice/);
    first('G2-687', 1, part('match', (h) => h.replace(/data-c3-item="([^"]+)" data-c3-key="[^"]+"/, 'data-c3-item="$1" data-c3-key="Hän leipoo leipää"')), /pronoun gives/); first('G2-687', 1, part('match', (h) => h.replace(/data-c3-item="([^"]+)" data-c3-key="[^"]+"/, 'data-c3-item="$1" data-c3-key="kirjastonhoitajan pelastajan siivoojan kokin kampaajan terveydenhoitajan"')), /label holds|stands 0 times/);
    for (const [s, w] of [['yksi undefined asia', /hole/], ['\u{1F600}', /emoji/], ['www.koulu.fi', /web address/], ['Det är inte så', /foreign word/], ['Han sier jeg', /foreign word/], ['Hän sanoo "hei".', /does not use/], ['aamu– ilta', /two spaces/], ['<i data-c3-pic="recht-gesundheit"></i>', /red cross/], ['Saamelaiset asuvat kodassa.', /minority/]]) first('G1-754', 2, plus(s), w);
    for (const s of ['Jaatte reilusti.', 'Laske eteenpäin.', 'vuorokaudenaika', 'Minkä arvoinen?', 'vasemmanpuoleinen', 'Tee väkänen.', 'numero 12', 'palomies', 'ihonvärinen', 'kun valo pysähtyy', 'Onko se iso, vai onko se pieni?', 'Pidä huolta lähipaikasta.', 'Suljen puhelimen heti.', 'Säännöt: miksi ne ovat?', 'meillä on eri', 'Autot eivät näe minua.', 'Ensimmäiset olivat tataareja.', 'lasten lehti', 'Vieras mies tulee.', 'uusia vanhempia', 'kasteen vesi', 'edellisenä päivänä', 'Luonnon vai ihmisen tekemä?']) first('G1-754', 2, plus(s), /review took out/);
    first('G1-754', 2, null, /not whole/, (e) => e.replace(/(>Näin teette<\/div><div[^>]*>)[^<]*</, '$1<')); first('G1-754', 2, null, /no key|does not name|does not give/, key((e) => e.replace(/>[^<]+</, '><'))); first('G1-754', 2, null, /two marks/, key((e) => e.replace(/1\. /, '1. loppu., ')));
    first('G1-044', 1, null, /key does not name number/, key((e) => e.replace(/([ >])(\d) (?=[A-Za-zÄÖäö])/g, '$1'))); first('G1-044', 1, part('order', (h) => { let i = 0; return h.replace(/data-c3-key="\d"/g, () => `data-c3-key="${++i}"`); }), /already stand|out of order/);
    { const x = read(clean['G1-984|2'].bodyHtml, '').items.find((q) => q.kind === 'ask' && !q.opts.some((o) => !o.right && /Siddhartha|viisas|Devadatta/.test(o.w))); first('G1-984', 2, part('order', (h) => h.replace('Nuoli osuu joutseneen.', x ? x.key : '')), /stands under a picture/); const y = read(clean['G1-023|3'].bodyHtml, '').items.find((q) => q.kind === 'tf' && q.opts[0].right); first('G1-023', 3, part('steps', (h) => h.replace('Perhe syö ennen aamunkoittoa.', y.t)), /stands under a picture/); }
    first('G1-754', 1, null, /read aloud/, (e) => e.replace(LES, 'Lue ääneen.')); first('G1-764', 1, part('match', (h) => h.replace(/(data-c3-item="[^"]*" data-c3-key="([^"]+)"[^>]*>)/, '$1<svg><text>$2</text></svg>')), /picture says the answer/);
    first('G1-018', 2, part('sort', (h) => { const i = h.indexOf('data-c3-item'), m = h.slice(i).match(/data-(?:w1-own|c3-pic)="[^"]+"/); return h.slice(0, i).replace(/data-(?:w1-own|c3-pic)="[^"]+"/, m[0]) + h.slice(i); }), /over the column/);
    { poisons += 2; const jevn = [['1001'], ['0110'], ['1001'], ['0110'], ['1001']], bra = [[['1001'], ['0110'], ['1000'], ['0111'], ['0011']]]; ok(ordenFeil([jevn]).length > 0, 'poison: two orders on five copies are not found'); ok(!ordenFeil(bra).length && ordenFeil(Array(3).fill(bra[0])).length > 0, 'poison: one order on three sheets is not found'); }
    { poisons += 4; ok(linje('Yhdistä viivalla.', ['match', 'draw']).length && linje('Yhdistä. Piirrä. Rastita.', ['match', 'draw']).length && !linje('Yhdistä. Piirrä.', ['match', 'draw']).length, 'poison: a line that forgets a part is not found'); ok(ordreDans(tri('Pysähdy, katso ja odota'), [tri('Pysähdyn.'), tri('Katson molempiin suuntiin.')]), 'poison: a title that prints the order is not found'); ok(Math.round(VALO(60.17, 11)) === 6 && VALO(69.9, 11) === 0 && VALO(69.9, 5) === 24, 'the second formula for the hours of light'); ok(!Object.values(REG).some((g) => /\|/.test(K.brk(g.title))), 'a bar in a title'); }
    for (const [id, lv] of [['G1-754', 3], ['G1-021', 3]]) { first(id, lv, (h) => h.replace('Kirjoita O (oikein) tai V (väärin).', 'Oikein vai väärin? Rastita.'), /heading|written O or V|no .* for/); }
    for (const [id, lv] of [['G1-953', 3], ['G1-769', 1]]) first(id, lv, (h) => h.replace(/Ympyröi kyllä tai ei\./g, 'Rastita.'), /circled|heading/);
    first('G1-776', 3, (h) => h.replace('Mitä kertomuksessa sanotaan? Kirjoita O', 'Kirjoita O'), /what O and V mean/); first('G1-012', 3, part('tf', (h) => h.replace(/Panttikone lukee viivakoodin|Pullon pitää olla tyhjä, kun sen palauttaa|Vanhasta tölkistä tehdään uusi|Kaupasta saa rahaa, kun palauttaa pulloja/, 'Tyhjennän pullon ennen palautusta')), /what I do/);
    first('G1-950', 1, (h) => h.replace('</div>', '<i data-w1-own="fi1-om-politibil"></i></div>'), /Norwegian word/); for (const id of ['G1-852', 'G1-530']) first(id, 3, (h) => h.replace(/Käännä paperi takaisin\. /g, ''), /never turned back/); first('G1-983', 1, (h) => h.replace('Kuvan mies on kamelin omistaja.', ''), /is not named/);
    first('G1-773', 3, (h) => h.replace(/(<svg[^>]*viewBox="0 0 200 44"[^>]*>)/, '$1' + '<path d="M0 0"/>'.repeat(9)), /numbers of August/);
    { poisons += 4; ok(melkein([1, 3, 2, 4]) && melkein([4, 1, 2, 3]) && melkein([2, 3, 4, 5, 1]) && !melkein([3, 1, 4, 2]) && !melkein([2, 1, 3]), 'poison: steps that stand almost in order are not found'); ok(eri(['a', 'b', 'a', 'c', 'd']) < 5 && eri(['a', 'a', 'a', 'a', 'a']) < 2, 'poison: copies with the same content are not found'); const a = read(clean['G1-955|1'].bodyHtml, ''), b = sisalto(a); a.items.reverse(); ok(sisalto(a) === b && b.length > 20, 'the content of a sheet depends on its order'); }
    { const l = [1, 2, 3, 4, 5].map((s) => build(types['G1-668'], 3, s)).find((b) => /saa lahjaksi/.test(b.bodyHtml)); poisons++; ok(l && !faults(l.bodyHtml, l.extraPages[0].bodyHtml).f.length && faults(l.bodyHtml.replace(/saa lahjaksi (\d+)/, 'saa lahjaksi 1$1'), l.extraPages[0].bodyHtml).f.some((x) => /gift/.test(x)), 'poison: a gift that is not one week is not found'); }
    { poisons++; ok(samaLoppu(['a', 'a', 'a', 'a', 'a']) && samaLoppu(['a', 'b', 'c', 'd', 'a']) && !samaLoppu(['a', 'b', 'c', 'd', 'e']), 'poison: the same last task in two copies is not found'); }
    { poisons++; const b = clean['G1-764|2'], p = read(b.bodyHtml, b.extraPages[0].bodyHtml), q = p.items.find((x) => x.kind === 'ask'); q.t = q.t + ' ' + q.key + 'n lehti'; ok(!!TELL(p, q), 'poison: a question that says its answer is not found'); }
  }
  console.log(`verify-fi-world-1: ${pass} passed, ${fails.length} failed | ${IDS.length} types, ${pages} pages read, ${shots} rendered, ${poisons} poisons | ${Math.round((Date.now() - t0) / 1000)} s`);
  fails.slice(0, Number(opt('show', 60))).forEach((f) => console.log('  FAIL ' + f.slice(0, Number(opt('w', 420))))); process.exit(fails.length ? 1 : 0);
})();
