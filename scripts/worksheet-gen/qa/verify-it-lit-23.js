#!/usr/bin/env node
/**
 * verify-it-lit-23.js: the gate of Batch it-lit-23 (Daily Teaching System, italiano in classe seconda e terza: ortografia, grammatica, lessico,
 * 2026-12-30): the Italian pages of 80 page types (types/_shared/native/it.lit-23.js, new numbers G2-204, G3-250, G3-251). Adapted from verify-it-lit-12.js.
 *
 *   1 registry   every page loads, title <= 70 and unique, three level lines, skill 40-80, the shared files say the same as the bank
 *   2 words      every printed word stands in the frozen lists (it-lit-12-parole.js, it-lit-23-parole.js), so a typing mistake stops the page;
 *                classe prima (4 pages): every word readable alone at the tappa of the page
 *   3 pages      every copy: at least two options, one right option, none twice, key = right option = what the gate works out itself: syllables,
 *                articles, plurals, verb forms, joined prepositions, plurals in -cia -gia -co -go, superlatives, alphabet between guide words,
 *                sums of word parts, commas, colons and quotation marks, counts, heights, order of time
 *   4 tells      place of the right option, the only longest option, the same answer in all five copies, places in a pattern, and: the rule box
 *                does not hold an item of the page or its answer (the named exceptions are lists the child must use)
 *   5 language   quotation marks, apostrophes, dashes, accents, articles, old forms, held names, tick boxes that say «Cerchia»
 *   6 teacher    teacher page of every copy: what is learned, a key for every closed item, a model answer for every open task
 *   7 poisons    every check fed a broken page must fail; the clean pages must pass
 *
 *   node scripts/worksheet-gen/qa/verify-it-lit-23.js [--seeds=5] (five copies exist; --seeds=60 also measures the places) [--only=G2-003,G3-250] [--no-poison]
 *   Copies past 5 are never published; one that is too tall is left out of the count.
 */
'use strict';
const path = require('path'), WG = path.join(__dirname, '..');
if (!process.env.WSG_MINE) process.env.WSG_MINE = 'it.lit-23';
const cheerio = require(require.resolve('cheerio', { paths: [WG, path.join(WG, '..', '..')] }));
const { makeRng, instanceSeed } = require(path.join(WG, 'lib', 'rng.js')), { loadType } = require(path.join(WG, 'lib', 'load-types.js'));
const { resolveStrings, withLevelInstruction } = require(path.join(WG, 'i18n', 'strings.js'));
const B = require(path.join(WG, 'data', 'literacy', 'it-lit-12-parole.js')), { PAROLE } = require(path.join(WG, 'data', 'literacy', 'it-lit-23-parole.js')), { HOME, TIT } = require(path.join(WG, 'types', '_shared', 'native', 'it.lit-23.js'))._;
const args = process.argv.slice(2), opt = (k, d) => { const a = args.find((x) => x.startsWith('--' + k + '=')); return a ? a.slice(k.length + 3) : d; };
const SEEDS = Number(opt('seeds', '5')), ONLY = opt('only', '').split(',').filter(Boolean), ALL = Object.keys(HOME), IDS = ALL.filter((k) => !ONLY.length || ONLY.includes(k)), TID = (k) => k.split(':')[0], UN = (k) => k.split(':')[1] || null;
const MAXF = Number(opt('show', '70')); let fails = 0, pass = 0, sink = null; const seen = new Map();
const ok = (c, msg) => { if (c) { pass++; return true; } if (sink) { sink.push(msg); return false; } fails++; const k = msg.replace(/copy \d+/, 'copy *'), n = (seen.get(k) || 0) + 1; seen.set(k, n); if (n === 1 && seen.size < MAXF) console.log('FAIL ' + msg.slice(0, 300)); return false; };
const low = (s) => String(s === undefined ? '' : s).toLocaleLowerCase('it').replace(/\s+/g, ' ').trim(), plain = (s) => low(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '');
const nudo = (s) => low(s).replace(/[«».,:;!?…–]/g, ' ').replace(/\s+/g, ' ').trim();

/* ---------------------------------------------------------------- language */
const HELD = /\b(?:rom|sinti|zingar\w*|sardi|ladin\w*|indian\w*|eschimes\w*)\b/i, IMP = '(?:z|gn|ps|x|y|s[bcdfglmnpqrtvz])', NW = '(?:^|[^\\p{L}’«])';
const ART = [[new RegExp(`${NW}il (?:${IMP}|[aeiouàè])`, 'iu'), 'il before z, gn, s + consonant or a vowel'], [new RegExp(`${NW}un ${IMP}`, 'iu'), 'un before z, gn, s + consonant'], [new RegExp(`${NW}i (?:${IMP}|[aeiou]\\p{L}{2})`, 'iu'), 'i before z, gn, s + consonant or a vowel'], [new RegExp(`${NW}(?:del|al|dal|nel|sul) (?:${IMP}|[aeiou]\\p{L}{2})`, 'iu'), 'del, al, dal, nel, sul before z, gn, s + consonant or a vowel'], [new RegExp(`${NW}(?:dei|ai|dai|nei|sui) (?:${IMP}|[aeiou]\\p{L}{2})`, 'iu'), 'dei, ai, dai, nei, sui before z, gn, s + consonant or a vowel']];
/** pages where a wrong spelling or a wrong article stands to be found: the language check there looks at signs only */
const FEHLER = new Set(['G3-062:ho-o', 'G3-062:hai-ai-hanno-anno', 'G3-062:monosillabi', 'G2-204', 'G2-315:sc-sch', 'G2-326:sc-sch', 'G2-326:mp-mb', 'G2-920', 'G1-783', 'G2-642', 'G2-919', 'G3-054:presente-irregolare', 'G2-057:articolo-nome-aggettivo', 'G2-010', 'G3-770', 'G3-061:base', 'G2-315:mp-mb', 'G2-051:gli-li-gn-ni', 'G2-051:qu-cu-cqu', 'G2-051:zione-gione-cie-gie', 'G3-452']);
function language(w, s, id) {
  const t = String(s).replace(/[\s\u00a0]+/g, ' ').replace(/\bla I (?=anche)/g, 'la lettera ');
  ok(!/["„]/.test(t.replace(/^"$/, '')) && !/[“”]/.test(t.replace(/«[^»]*»/g, (q) => q.replace(/“[^“”]*”/g, '')).replace(/virgolette “ ”/, '')) || id === 'G2-010', `${w}: a quotation mark that is not «…»: ${(/.{0,20}["“”„].{0,20}/.exec(t) || [''])[0]}`); ok(!/\p{L}'/u.test(t), `${w}: a straight apostrophe: ${(/.{0,14}'.{0,14}/.exec(t) || [''])[0]}`);
  ok(!/—/.test(t), `${w}: a long dash: ${(/.{0,20}—.{0,20}/.exec(t) || [''])[0]}`);
  const d = /[?!]\.(?!\w)|\.\.(?!\.)|\.,|,,|\?:|\.:|;\./.exec(t.replace(/\.\.\./g, '…').replace(/\bs\. [mf]\./g, 'sost')); ok(!d || /«|»/.test(t.slice(Math.max(0, d.index - 1), d.index + 2)) || id === 'G2-725' || id === 'G3-251', `${w}: double punctuation: ${d && t.slice(Math.max(0, d.index - 20), d.index + 6)}`);
  if (!FEHLER.has(id)) {
    const m = /(?:^|[^\p{L}’])(perchè|poichè|finchè|nè|sè|cosi|piu|giu|perche|citta|puo|gia|pò|quì|quà|stà|sù|dò|fà|coi|pei|qual’è|un’altro|daccordo)(?![\p{L}’-])/iu.exec(t.replace(/(?<!\p{L})\p{Lu}{2,}(?!\p{L})/gu, '·')); ok(!m || /-/.test(t.slice(m.index, m.index + m[0].length)), `${w}: an accent or an old form: «${m && m[1]}»`);
    const t0 = t.replace(/ [A-L](?![\p{L}’])/gu, ' ·'); for (const [re, why] of ART) { const x = re.exec(t0); ok(!x, `${w}: ${why}: «${x && t0.slice(x.index, x.index + 24)}»`); }
  }
  ok(!/(?:^|[^\p{L}])penso che(?![\p{L}])/iu.test(t), `${w}: «Penso che» asks for the congiuntivo: ${t.slice(0, 60)}`);
  ok(!/«[^»]*«/.test(t) || id === 'G3-443' || id === 'G3-665', `${w}: « » inside « »: ${(/«[^»]*«.{0,20}/.exec(t) || [''])[0].slice(-60)}`); ok(!/\p{L}_\p{L}/u.test(t), `${w}: a code name: ${(/[\p{L}_]+_[\p{L}_]+/u.exec(t) || [''])[0]}`);
  ok(!HELD.test(t), `${w}: a held word: ${(HELD.exec(t) || [])[0]}`); ok(!/undefined|NaN|\[object|\bnull\b|\uFFFD/.test(t), `${w}: broken text: ${t.slice(0, 60)}`);
  ok(!/numer[oi] (?:sopra|in alto)|barra(?:re)? (?:il|la|le|i) /i.test(t), `${w}: numbers stand beside or under: ${t.slice(0, 60)}`);
}

/* ---------------------------------------------------------------- Italian, worked out again: nothing here is read from the pages */
const VOC = /[aeiouàèéìòù]/, IMPURO = new RegExp('^' + IMP, 'i');
/** vowels that are not one syllable, in words that stand on the pages */
const IATO = { maestra: 'ma-e-stra', elefante: 'e-le-fan-te', aereo: 'a-e-re-o', paura: 'pa-u-ra', leone: 'le-o-ne', poesia: 'po-e-si-a', geometra: 'ge-o-me-tra', aeroplano: 'a-e-ro-pla-no', farmacia: 'far-ma-ci-a', bugia: 'bu-gi-a', magia: 'ma-gi-a', beata: 'be-a-ta', allergia: 'al-ler-gi-a', teatro: 'te-a-tro', oceano: 'o-ce-a-no', mattia: 'mat-ti-a', zia: 'zi-a', zio: 'zi-o', zii: 'zi-i', via: 'vi-a', mia: 'mi-a', mio: 'mi-o', tuo: 'tu-o', tua: 'tu-a', suo: 'su-o', sua: 'su-a', due: 'du-e', io: 'i-o', pigiama: 'pi-gia-ma', maiale: 'ma-ia-le', europa: 'eu-ro-pa', aiuola: 'a-iuo-la' };
function sill(w0) {
  const w = low(w0); if (IATO[w]) return IATO[w]; const L = [...w], g = [];
  // nuclei: strong vowels stand alone, i and u beside another vowel belong to it; the silent i of gli, sci, ci, gi and the u of qu, gu are with the next vowel
  for (let i = 0; i < L.length;) { if (!VOC.test(L[i])) { let j = i; while (j < L.length && !VOC.test(L[j])) j++; g.push(['c', L.slice(i, j).join('')]); i = j; } else { let j = i + 1; while (j < L.length && VOC.test(L[j]) && (/[iu]/.test(L[j - 1]) || /[iu]/.test(L[j]))) j++; g.push(['v', L.slice(i, j).join('')]); i = j; } }
  const out = []; let cur = '';
  g.forEach(([k, s], i) => {
    if (k === 'v') { if (cur && VOC.test(cur.slice(-1))) { out.push(cur); cur = ''; } cur += s; return; }
    if (i === 0) { cur = s; return; } if (i === g.length - 1) { cur += s; return; }
    let n = 0; if (s.length > 1) { const a = s[0], b = s[1]; n = a === b || s.startsWith('cq') ? 1 : /[lmnr]/.test(a) && !/^gn/.test(s) ? 1 : 0; if (/^(?:gl|gn|sc|s)/.test(s)) n = 0; if (/^ss/.test(s)) n = 1; }
    out.push(cur + s.slice(0, n)); cur = s.slice(n);
  });
  out.push(cur); return out.join('-');
}
const FEM = new Set('mela sciarpa zebra volpe chiave ape isola stella zia rana chitarra strega zucca amica oca idea arancia aquila erba uva acqua onda ora aula altalena orca ascia insalata uscita entrata amicizia antilope eclissi eccezione anatra oliva ambulanza automobile'.split(' '));
FEM.has = function (w) { return Set.prototype.has.call(this, w) || /a$/.test(w) && !/^(?:pirata|papà|problema|pilota|poeta|clima|tema)$/.test(w); };
/** definite article by the first sounds; gender from the ending and the list above */
const articolo = (w) => (VOC.test(low(w)[0]) ? 'l’' : FEM.has(low(w)) ? 'la' : IMPURO.test(w) ? 'lo' : 'il'), indet = (w) => { const f = FEM.has(low(w)), v = VOC.test(low(w)[0]); return f ? (v ? 'un’' : 'una') : IMPURO.test(w) ? 'uno' : 'un'; };
const PL = { uovo: 'uova', dito: 'dita', paio: 'paia', uomo: 'uomini', mano: 'mani', labbro: 'labbra', amico: 'amici', nemico: 'nemici', greco: 'greci', medico: 'medici', sindaco: 'sindaci', meccanico: 'meccanici', portico: 'portici', asparago: 'asparagi', simpatico: 'simpatici', grigia: 'grigie', dio: 'dei', bue: 'buoi', zio: 'zii', blu: 'blu', rosa: 'rosa', viola: 'viola', ape: 'api', ala: 'ali', tigre: 'tigri', apribottiglie: 'apribottiglie', portapenne: 'portapenne', portaombrelli: 'portaombrelli', lavastoviglie: 'lavastoviglie', cavatappi: 'cavatappi', schiaccianoci: 'schiaccianoci', portachiavi: 'portachiavi', cassaforte: 'casseforti', pescecane: 'pescecani' };
/** the plural of one noun or adjective by the rules of the school book */
function plur(w0, fem) {
  const w = low(w0); if (PL[w]) return PL[w]; if (/[àèéìòù]$|[^aeiou]$/.test(w) || ['re', 'foto', 'bici', 'moto', 'auto', 'gru'].includes(w)) return w;
  if (/[cg]ia$/.test(w)) { const p = w.slice(-4, -3), sulI = ['farmacia', 'bugia', 'magia', 'allergia'].includes(w); return w.slice(0, -2) + (sulI || VOC.test(p) ? 'ie' : 'e'); }
  if (/scia$/.test(w)) return w.slice(0, -2) + 'e'; if (/[cg]a$/.test(w)) return w.slice(0, -1) + 'he'; if (/[cg]o$/.test(w)) return w.slice(0, -1) + 'hi'; if (/io$/.test(w)) return w.slice(0, -1); if (/a$/.test(w)) return w.slice(0, -1) + (fem === false ? 'i' : 'e'); return w.slice(0, -1) + 'i';
}
const artPl = (a, w) => (/^(?:la|una|un’)$/.test(a) || FEM.has(w) ? 'le' : VOC.test(w[0]) || IMPURO.test(w) ? 'gli' : 'i');
const grup = (s) => { const m = /^(il |lo |la |l’)(.+)$/.exec(low(s)); if (!m) return null; const l = m[2].split(' '); return [artPl(m[1].trim(), l[l.length > 2 && !/(?:casa|treno|fungo|nave|medico|arancia|amica)/.test(l[0]) ? 1 : 0] && VOC.test(m[2][0]) && m[1] === 'l’' ? l[0] : l[0]), ...l.map((q) => plur(q))].join(' '); };
const PREP = { di: 'del dello della dell’ dei degli delle', a: 'al allo alla all’ ai agli alle', da: 'dal dallo dalla dall’ dai dagli dalle', in: 'nel nello nella nell’ nei negli nelle', su: 'sul sullo sulla sull’ sui sugli sulle' }, ARTI = 'il lo la l’ i gli le'.split(' '), prep = (p, a) => PREP[p].split(' ')[ARTI.indexOf(a)];
const PERS = ['io', 'tu', 'lui', 'noi', 'voi', 'loro'], persona = (s) => { const q = low(s); return q.startsWith('lui') || q.startsWith('lei') ? 2 : PERS.indexOf(q.split(' ')[0]); };
const IRR = { andare: { pr: 'vado vai va andiamo andate vanno', fu: 'andr' }, fare: { pr: 'faccio fai fa facciamo fate fanno', fu: 'far', im: 'fac' }, dire: { pr: 'dico dici dice diciamo dite dicono', fu: 'dir', im: 'dic' }, venire: { pr: 'vengo vieni viene veniamo venite vengono', fu: 'verr' }, potere: { pr: 'posso puoi può possiamo potete possono', fu: 'potr' }, volere: { pr: 'voglio vuoi vuole vogliamo volete vogliono', fu: 'vorr' }, essere: { pr: 'sono sei è siamo siete sono', fu: 'sar', im: 'ero eri era eravamo eravate erano' }, avere: { pr: 'ho hai ha abbiamo avete hanno', fu: 'avr' }, salire: { pr: 'salgo sali sale saliamo salite salgono' }, vedere: { fu: 'vedr' }, vivere: { fu: 'vivr' }, bere: { fu: 'berr', im: 'bev', pr: 'bevo bevi beve beviamo bevete bevono' }, tenere: { pr: 'tengo tieni tiene teniamo tenete tengono', fu: 'terr' }, rimanere: { fu: 'rimarr' } };
/** one form of a verb by the endings of its conjugation: pr, im, fu */
function forma(inf, r, t) {
  const I = IRR[inf] || {}, c = inf.slice(-3), st = inf.slice(0, -3);
  if (t === 'pr') { if (I.pr) return I.pr.split(' ')[r]; const isc = /^(?:finire|pulire|capire|costruire|preferire)$/.test(inf), e = { are: 'o i a iamo ate ano', ere: 'o i e iamo ete ono', ire: isc ? 'isco isci isce iamo ite iscono' : 'o i e iamo ite ono' }[c].split(' ')[r]; let q = st; if (c === 'are' && /[cg]$/.test(st) && /^i/.test(e)) q += 'h'; return (q + e).replace(/ii/, 'i'); }
  if (t === 'im') { if (I.im && I.im.includes(' ')) return I.im.split(' ')[r]; const v = I.im ? 'e' : c[0]; return (I.im || st) + v + 'vo vi va vamo vate vano'.split(' ')[r]; }
  let q = I.fu; if (!q) { q = c === 'are' ? st + (/[cg]$/.test(st) ? 'h' : '') + 'er' : st + c[0] + 'r'; if (c === 'are') q = q.replace(/([cg])ier$/, '$1er'); } return q + 'ò ai à emo ete anno'.split(' ')[r];
}
const issimo = (w) => { const q = low(w); return (/^(?:simpatico|pratico|magnifico)$/.test(q) ? q.slice(0, -1) : /[cg]o$/.test(q) ? q.slice(0, -1) + 'h' : q.slice(0, -1)) + 'issimo'; };
const CIFRE = { 'Monte Bianco': 4800, 'Gran Paradiso': 4061, 'Gran Sasso': 2912, Vesuvio: 1281, Etna: 3400, Stromboli: 924, Monviso: 3841, 'Monte Rosa': 4634, Marmolada: 3343, Cervino: 4478 };

/* ---------------------------------------------------------------- one item */
let EXT = '';
const TRA = (a, x, b) => plain(a).localeCompare(plain(x), 'it') < 0 && plain(x).localeCompare(plain(b), 'it') < 0;
function calc(id, c0, k, w, names, $, $e) {
  const c = c0.replace(/#\d+$/, ''), nr = Number((/#(\d+)$/.exec(c0) || [0, 1])[1]), i = c.indexOf(':'), p = i < 0 ? c : c.slice(0, i), a = i < 0 ? '' : c.slice(i + 1).replace(/\*\*/g, ''), is = (v) => ok(low(v) === low(k), `${w}: ${c}: key ${k}, the gate finds ${v}`), prima = a.split(/ ?___/)[0].replace(/[=,:]\s*$/, '').trim(), vera = (t) => ok(t, `${w}: ${c}: the gate does not agree with ${k}`), solo = (f) => { vera(f(k)); names.filter((x) => low(x) !== low(k)).forEach((x) => ok(!f(x), `${w}: ${c}: «${x}» is right too`)); };
  switch (`${TID(id)} ${p}`) {
    case 'G2-003 divide': case 'G2-003 dividi': case 'G3-445 dividi': case 'G2-920 dividi': return is(sill(prima || a));
    case 'G2-003 regola': { const s = a.split(' ')[0].split('-'), R = { 1: s.some((x, j) => j && /^[^aeiou][aeiou]/.test(x) && VOC.test(s[j - 1].slice(-1))), 2: s.some((x, j) => j && (x[0] === s[j - 1].slice(-1) && !VOC.test(x[0]) || (x.startsWith('q') && s[j - 1].endsWith('c')))), 3: s.some((x, j) => j && /[lmnr]$/.test(s[j - 1]) && x[0] !== s[j - 1].slice(-1)), 4: s.some((x, j) => j && /^s[bcdfgpqtv]/.test(x) && !/^sc[ie]/.test(x)), 5: s.some((x, j) => j && /^(?:gn|gl|sc[ie]|ch|gh|q|[bcdfgptv]r)/.test(x)) }; return vera(R[k]); }
    case 'G3-445 capo': { const [x, y] = a.split('- / '), s = sill(x + y).split('-'); let q = '', good = false; for (const z of s) { q += z; if (q === low(x)) good = true; } return is(good ? 'sì' : 'no'); }
    case 'G3-445 resto': { const m = /^(\p{L}+): (\p{L}+)-/u.exec(a); return m && is(m[1].slice(m[2].length)); }
    case 'G2-004 quante': return is(String(sill(a.replace(/-/g, '')).split('-').length));
    case 'G2-004 fusi': case 'G2-487 composta': return undefined;
    case 'G2-487 unione': case 'G3-450 monta': { const l = a.split(' = ')[0].split(' + ').map((x) => x.replace(/-/g, '')); return vera(low(k).startsWith(l[0].slice(0, Math.min(l[0].length - 1, 3))) && low(k).endsWith(l[l.length - 1].slice(-3))); }
    case 'G3-450 smonta': return vera(low(a.split(' = ')[0])[nr === 1 ? 'startsWith' : 'endsWith'](low(k)));
    case 'G3-450 radice': return vera(a.split(': ')[0].split(', ').every((x) => x.startsWith(k.replace('-', ''))));
    case 'G2-315 manca': case 'G2-326 manca2': case 'G2-051 manca': { let z0 = 0; const tok = a.split(/\s+/).find((q) => { const m = (q.match(/_+/g) || []).length; z0 += m; return m && z0 >= nr; }) || a, f = (x) => tok.replace(/_+/, x), kn = (x) => x.split(/[^\p{L}’]+/u).every((z) => !z || z.split('’').every((y) => y.length < 2 || /^(?:[dn]e|da|a|su|que)ll$/.test(low(y)) || !FALSCH.has(low(y)) && (B.stageOf(low(y)) !== null || PAROLE.has(low(y))))); vera(kn(f(k))); names.filter((x) => x !== k).forEach((x) => ok(!kn(f(x)) || low(f(x)) === 'pesche', `${w}: ${c}: «${f(x)}» is a word too`)); if (id.includes('mp-mb') && /^[mn][pb]/.test(k)) vera(/^m/.test(k)); return undefined; }
    case 'G2-315 plurale': return is(plur(/^l’/.test(prima) ? prima.split(/[’,]/)[1] : prima.split(/[ ,]/)[1]));
    case 'G2-204 articolo': return undefined;
    case 'G2-204 unione': { const [x, y] = prima.split(' + '), q = Object.keys(PREP).find((z) => PREP[z].split(' ').includes(x)); return VOC.test(y[0]) ? is(prep(q, 'l’') + y) : is(`${x} ${y}`); }
    case 'G2-639 articolo': if (names.length) return is(articolo(a)); return is(indet(a.replace(/^___/, '').trim()));
    case 'G2-639 plurale': case 'G2-486 plurale': case 'G2-057 plurale': case 'G3-452 plurale': return is(grup(prima));
    case 'G3-057 plurale': return is(plur(names.length ? a : /^l’/.test(prima) ? prima.slice(2).split(',')[0] : prima.split(/[ ,]/)[1]));
    case 'G3-057 prima': return is(VOC.test(a.slice(-4, -3)) ? 'vocale' : 'consonante');
    case 'G2-485 pr': case 'G3-054 pr': case 'G2-059 im': case 'G2-059 fu': { const [x, inf] = a.split('|'); return is(forma(inf, persona(x), p)); }
    case 'G2-485 presente': case 'G3-054 presente': case 'G2-059 futuro': { const inf = (/\((\p{L}+)\)/u.exec(a) || [])[1]; if (!inf) return undefined; return vera((PERS.some((_, r) => forma(inf, r, p === 'futuro' ? 'fu' : 'pr') === low(k)) || inf === 'esserci' && low(k) === `ci ${forma('essere', 2, 'fu')}`) && (inf === 'esserci' || persona(a) < 0 || forma(inf, persona(a), p === 'futuro' ? 'fu' : 'pr') === low(k))); }
    case 'G2-485 andare': return vera(forma('andare', persona(a) >= 0 ? persona(a) : 5, 'pr') === low(k) || low(k) === 'va');
    case 'G3-054 infinito': return vera(/^\p{L}+[aei]re$/u.test(low(k)) && PERS.some((_, r) => forma(low(k), r, 'pr') === low(prima)));
    case 'G1-061 fine': { const m = /^(.+?) (\p{L}+)_/u.exec(a); return vera(m && ['are', 'ere', 'ire'].some((e) => PERS.some((_, r) => (persona(m[1]) < 0 || persona(m[1]) === r) && forma(m[2] + e, r, 'pr') === low(m[2] + k)))); }
    case 'G1-062 avere': return vera(forma('avere', persona(a) >= 0 ? persona(a) : 0, 'pr') === low(k) || persona(a) < 0 && IRR.avere.pr.split(' ').includes(low(k)));
    case 'G3-657 issimo': return is(issimo(prima));
    case 'G3-657 confronto': { const l = Object.keys(CIFRE).filter((q) => a.includes(q)).sort((x, y) => a.indexOf(x) - a.indexOf(y)); return vera(l.length === 2) && is(CIFRE[l[0]] > CIFRE[l[1]] ? 'più' : 'meno'); }
    case 'G3-657 massimo': { const t = $.root().text(), l = Object.keys(CIFRE).filter((q) => t.includes(q)).sort((x, y) => CIFRE[y] - CIFRE[x]); return is(/più alta/.test(a) ? l[0] : l[l.length - 1]); }
    case 'G3-250 somma': { const [x, y] = prima.split(' + '); return is(prep(x, y)); }
    case 'G3-250 scrive': { const l = [...a.matchAll(/___ \((\w+) \+ ([\p{L}’]+)\)/gu)]; return l[nr - 1] && is(prep(l[nr - 1][1], l[nr - 1][2])); }
    case 'G3-250 articolata': { const y = /_ (\p{L}+)/u.exec(a)[1]; return solo((x) => { const j = Object.values(PREP).map((q) => q.split(' ').indexOf(x)).find((q) => q >= 0), A = ARTI[j]; return A === (/[ie]$/.test(y) && NPL.has(y) ? artPl(FEM.has(y) || FPL.has(y) ? 'la' : 'il', y) : articolo(y)); }); }
    case 'G3-665 base': case 'G3-772 lemma': return undefined;
    case 'G3-665 testo': case 'G3-772 numero': return undefined;
    case 'G3-772 pagina': { const m = /guida della pagina sono (\p{L}+) e (\p{L}+)/u.exec($.root().text().replace(/\u00a0/g, ' ')); return m && is(TRA(m[1], a, m[2]) ? 'è in questa pagina' : 'non c’è'); }
    case 'G2-010 tasti': { const m = /«(\p{L}+)»/u.exec($.root().text()); return m && is(String(new Set([...m[1]].flatMap((x) => (x === 'é' ? ['M', 'è'] : [x]))).size)); }
    case 'G2-726 comune': return is(/^\p{Lu}/u.test(a) ? 'proprio' : 'comune');
    case 'G2-642 copia': case 'G2-482 gemella': return ok(names.filter((x) => x === a).length === 1 && k === a, `${w}: ${c}: ${k}`);
    case 'G1-783 cose': return is(String(a.split(/, | e /).length));
    case 'G1-783 segna': case 'G3-768 virgola': return ok(k.replace(/,/g, '') === a && k.includes(','), `${w}: ${c}: the key says other words: ${k}`);
    case 'G3-251 duepunti': return ok(k.replace(/:/, '') === a && k.includes(':'), `${w}: ${c}: the key says other words: ${k}`);
    case 'G3-251 annuncio': return is(/: «/.test(a) ? 'parole dette' : /: .*(?:, | e )/.test(a) ? 'elenco' : 'spiegazione');
    case 'G3-663 virgolette': { ok(k.replace(/: «/, ' ').replace(/[«»]/g, '') === a, `${w}: ${c}: the key says other words: ${k}`); return ok(/^«/.test(k) ? !k.includes(':') : /: «/.test(k), `${w}: ${c}: ${k}`); }
    case 'G3-663 parole-dette': return is((/«(.+)»/.exec(a) || [])[1]);
    case 'G3-660 taglio': return ok(k.replace(' / ', ' ') === a && k.includes(' / '), `${w}: ${c}: ${k}`);
    case 'G3-660 verbo': return ok(nudo(a).split(' ').includes(low(k)), `${w}: ${c}: ${k} is not in the sentence`);
    case 'G3-661 soggetto': return ok(nudo(a).includes(low(k)), `${w}: ${c}: ${k} is not in the sentence`);
    case 'G3-661 sottinteso': return undefined;
    case 'G3-061 soggetto': return ok(a.startsWith(k), `${w}: ${c}: ${k}`);
    case 'G3-747 cambia': if (/ diventa/.test(a)) return ok(low(k) !== low(a.replace(' diventa', '')), `${w}: ${c}: nothing changes`); return ok(!/[«»:?!]/.test(k) && / (?:che|se|di) /.test(k), `${w}: ${c}: the key is not indirect speech: ${k}`);
    case 'G3-767 conta': { const t = $('[data-dk-box], .no-p').map((_, e) => $(e).text().replace(/\u00a0/g, ' ')).get().find((q) => q.split(' ').length > 18) || ''; return is(String(t.split(/\s+/).filter((q) => q === 'e').length)); }
    case 'G3-743 conta': { const n = /___ (\p{L}+)/u.exec(a)[1], m = new RegExp(`${n}: ([^\\n·]+?)(?= ?(?:nomi|verbi|aggettivi|articoli|preposizioni):|\\n|$)`).exec(EXT); return m && is(String(m[1].split(',').filter((q) => q.trim()).length)); }
    case 'G3-062 cambia': case 'G2-059 cambia': return ok(low(k) !== low(a), `${w}: ${c}: nothing changes`);
    default: if (/^pagina-/.test(p)) { const [, x, y] = p.split('-'); return is(TRA(x, a, y) ? 'sì' : 'no'); }
      if (/^abbina$/.test(p)) return ok(/^[A-H]$/.test(k), `${w}: ${c}: ${k}`);
      if (/^corregge$/.test(p)) return ok(low(k) !== low(a), `${w}: ${c}: the wrong word is the right one`);
      return undefined;
  }
}
const NPL = new Set('uccelli stivali sedie amici quaderni scalini zoccoli finestre'.split(' ')), FPL = new Set(['sedie', 'finestre']);
/** wrong spellings that stand printed on another page (find the mistake): they are in the word list, but they are no words. «pesche» for pesce stands beside the picture of a fish. */
const FALSCH = new Set('ganba schiarpa cuschino fiscietto schimmia mascera schivolo lanpada guamto banbola tanburo tronbone'.split(' '));
/** boxes the child must use: a list of forms, names of the classes to choose from, two forms side by side */
const TAFEL = /^(?:G3-062:c-e-c-era 1|G3-062:c-e-ne-ha [12]|G2-725 3|G2-892 1|G1-063 3|G2-726 1|G1-062:avere 2|G2-060:ieri-oggi-domani 1|G2-059:futuro 1|G2-059:passato-remoto 2|G3-656 1|G2-718 [23]|G3-770 1|G3-057:cia-gia 1|G3-658 1|G3-057:co-go-difficili [12]|G3-657 3|G3-659 3|G3-971 [12]|G3-443 1|G3-251 1|G3-771 1|G3-970 2|G2-204 [123]|G2-004 [123]|G2-326:sc-sch [123]|G2-326:mp-mb [123])$/;

/* ---------------------------------------------------------------- the page never prints its own answer */
/** words of one form: they stand in every text and give nothing away alone; with the word beside them they do */
const FUN = new Set('il lo la l’ i gli le un uno una un’ di a da in con su per tra fra e o ma se non ne né sì si no me te mi ti ci vi lui lei noi voi loro io tu che chi quando perché quindi mentre dove come più meno ho hai ha hanno abbiamo avete anno ai è sono sei era c’è c’era c’erano ci del dello della dell’ dei degli delle al allo alla all’ agli alle dal dallo dalla dall’ dai dagli dalle nel nello nella nell’ nei negli nelle sul sullo sulla sull’ sui sugli sulle dà là tè qui qua mio mia suo sua tuo tua'.split(' '));
/** printed on purpose: page, level and kind of item → why. Everything else that stands twice stops the page. */
const VOLUTO = [
  // the task: copy what stands there
  [/^(?:G2-642 1 copia|G2-920 2 copia) text$/, 'copying: the child looks for the exact copy or copies the word'],
  // the task: mark, cut, put signs into or find something in the printed sentence itself
  [/^(?:G1-783 [13] segna|G3-768 [12] virgola|G3-251 2 duepunti|G3-663 1 parole-dette|G3-663 2 virgolette|G3-660 1 verbo|G3-660 2 taglio|G3-661 [12] soggetto|G3-061:base 2 soggetto|G3-060 1 verbo|G2-726 2 cambia|G2-892 3 cambia) text$/, 'the answer is a part of the sentence the child works on'],
  // reading: the answer stands in the text, that is the task
  [/^(?:G2-059:passato-remoto 2 fiaba|G2-734 1 prova|G2-925 2 testo|G2-925 3 fonte) text$/, 'a question about a printed text or about the two persons it names'],
  // lists to choose from
  [/^(?:G2-004 2 mostro|G2-010 3 tasto|G3-444 3 piu|G3-659 2 domanda|G3-657 1 massimo) text$/, 'the words to choose from: a word list, the keyboard, the names of the traps, the questions, the three mountains on the drawing'],
  [/^G3-657 3 buco box$/, 'the four words of the page with their meaning; each item offers two of them'],
  [/^(?:G2-326:sc-sch 3 regolasc|G3-656 3 riflessivo) heading$/, 'the instruction names all the forms to choose from'],
  // closed lists that no rule gives: the child reads them, covers the box and then writes
  [/^(?:G2-051:qu-cu-cqu [12] manca|G1-062:avere 1 abbina|G1-062:avere 2 avere|G3-970 2 scena) box$/, 'read, then cover: a list learned by heart (CU words, the verb avere, three idioms)'],
  // a form that does not change: question and answer are the same word, that is the point
  [/^(?:G2-057:articolo-nome-aggettivo 3 invariato|G2-487 3 plurale|G3-057:co-go-difficili 2 plurale) (?:text|option)$/, 'an invariable word: singular and plural are the same'],
  // models of the form asked for
  [/^G3-443 2 cambia (?:box|text)$/, 'the box shows how each kind of sentence begins; the other sentences of the exercise use the same small words'],
  [/^(?:G2-718|G3-657) 1 confronto (?:text|heading)$/, 'the question for the tallest of the three uses più'],
  [/^G2-639 3 articolo2 text$/, 'the noun stands in the plural exercise too; which article fits is decided by the second sentence'],
  [/^G3-062:c-e-c-era 3 cambia (?:text|heading)$/, 'the instruction gives the word ieri'],
];
const voluto = (s) => VOLUTO.find(([re]) => re.test(s));
const pulisci = (s) => ' ' + low(s).replace(/[\u00a0]/g, ' ').replace(/[«»“”.,:;!?…–()|/·=+→]/g, ' ').replace(/’ +/g, '’').replace(/\s+/g, ' ').trim() + ' ';
function spia(id, lv, v, $, w) {
  const s0 = { ...strings(id, lv), ...FINTO }, seg = [['title', s0.title], ['star line', s0.instruction]], it = [], C = cheerio.load($.html(), null, false);
  $('[data-c3-item]').each((i, e) => { const $e = $(e), c0 = String($e.attr('data-no-calc') || ''), o = $e.find('[data-c3-opt]'), names = o.map((j, q) => $(q).attr('data-c3-opt')).get(); it.push({ i, c0, ck: c0.split(':')[0], k: String($e.attr('data-c3-key') || ''), names, multi: !!$e.attr('data-c3-multi'), right: o.filter((j, q) => $(q).attr('data-c3-right') === '1').map((j, q) => $(q).attr('data-c3-opt')).get() }); });
  C('[data-c3-item]').each((i, e) => { const $e = C(e); if ($e.find('[data-c3-opt]').length) { $e.find('[data-c3-opt]').each((j, q) => seg.push(['option', C(q).attr('data-c3-opt'), i])); $e.replaceWith(' '); } else if (!$e.text().trim()) $e.replaceWith(' _ '); });
  C('.l2-head, .no-h').each((i, e) => seg.push(['heading', C(e).text()])); C('.l2-head, .no-h').remove();
  C('[data-regola]').each((i, e) => seg.push(['box', C(e).text()])); C('[data-regola]').remove(); const banca = pulisci(C('[data-banca]').map((i, e) => C(e).find('.no-t').map((j, q) => C(q).text()).get().join(' , ')).get().join(' , ')); C('[data-banca]').remove();
  C('.no-t, .no-p, .no-small').each((i, e) => { if (!C(e).parents('.no-t, .no-p').length) seg.push(['text', C(e).text()]); });
  for (const q of seg) q[1] = pulisci(q[1]);
  const set = {}, keyN = {}; for (const q of it) { const g = q.ck + '|' + q.names.slice().sort().map(low).join('/'); set[g] = (set[g] || 0) + 1; q.g = g; const h = q.ck + '|' + low(q.k); keyN[h] = (keyN[h] || 0) + 1; q.h = h; }
  const out = [];
  for (const q of it) {
    if (q.ck === 'abbina' && q.c0.includes('→')) { const [a, b] = q.c0.slice(7).split('→').map((x) => pulisci(x)); for (const [kind, t] of seg) if (t.includes(a) && t.includes(b)) if (voluto(`${id} ${lv} abbina ${kind}`)) USATO.add(voluto(`${id} ${lv} abbina ${kind}`)[0].source); else out.push([`${id} ${lv} abbina`, kind, b.trim(), t.trim(), q.c0]); continue; }
    if (/^\d*$|^[A-H]$|^[01]+$/.test(q.k) && !q.multi || /^per esempio/.test(q.k) || !q.multi && !pulisci(q.k).trim()) continue;
    const label = `${id} ${lv} ${q.ck}`, a = q.c0.replace(/#\d+$/, '').slice(q.ck.length + 1), nr = Number((/#(\d+)$/.exec(q.c0) || [0, 1])[1]), chiuso = q.names.length && set[q.g] > 1 || keyN[q.h] > 1 || !q.names.length && new Set(it.filter((z) => z.ck === q.ck).map((z) => low(z.k))).size <= 4 && it.filter((z) => z.ck === q.ck).length > 4, cerca = new Set();
    const una = (x) => { const y = pulisci(x).trim(); if (!y) return; const l = y.split(' '), n = l.filter((z) => !FUN.has(z)); if (l.length > 1 ? n.length : !FUN.has(y) && y.length > 1) cerca.add(y); };
    for (const k of q.multi ? q.right : [q.k]) {
      let z = 0; const has = /_+/.test(a), pieno = a.replace(/_+/g, () => (++z === nr ? `\u0002${k}\u0003` : ' _ '));
      if (has && z >= nr) {
        const t = pulisci(pieno), tok = t.split(' ').filter(Boolean), j0 = tok.findIndex((x) => x.includes('\u0002')), j1 = tok.findIndex((x) => x.includes('\u0003')), net = tok.map((x) => x.replace(/[\u0002\u0003]/g, '')), kk = net.slice(j0, j1 + 1).join(' ');
        if (!chiuso || kk !== pulisci(k).trim()) una(kk); if (!chiuso && !/^(?:un|una|il|lo|la) /.test(kk)) { /* content */ } if (net[j1 + 1] && net[j1 + 1] !== '_') una(kk + ' ' + net[j1 + 1]); if (net[j0 - 1] && net[j0 - 1] !== '_' && j0 > 0) una(net[j0 - 1] + ' ' + kk);
      } else if (!chiuso) {
        const y = pulisci(k).trim(), m = /^(?:i|gli|le|il|lo|la|un|uno|una) (.+)$/.exec(y) || /^(?:l’|un’)(.+)$/.exec(y); una(m && !pulisci(a).includes(m[1]) ? m[1] : y);
        const nuove = (alt) => y.split(' ').filter((x) => !alt.has(x)).forEach(una);
        if (!q.names.length && a && y.split(' ').length > 1) nuove(new Set(pulisci(a).trim().split(' ').flatMap((x) => [x, x.replace(/^.*’/, '')]))); else if (q.names.length && y.split(' ').length > 1 && q.ck === 'giusta') nuove(new Set(q.names.filter((x) => x !== q.k).flatMap((x) => pulisci(x).trim().split(' '))));
      }
    }
    for (const y of cerca) for (const [kind, t, own] of seg) { if (own === q.i || kind === 'option' && it[own] && (it[own].ck === q.ck || set[it[own].g] > 1)) continue; if (t.includes(` ${y} `)) { if (/title|star line|heading/.test(kind) && banca.includes(` ${y} `)) continue; if (voluto(`${label} ${kind}`)) { USATO.add(voluto(`${label} ${kind}`)[0].source); continue; } out.push([label, kind, y, t.trim(), q.c0]); } }
  }
  return out;
}
const USATO = new Set(), FINTO = {};
/** rules 26 to 29 of briefs/IT-COMMON.md: a word of time that decides nothing, names of the picture bank, item letters, a gap as wide as one letter */
const TEMPI = /^(?:G2-060|G2-059|G3-261|G3-060|G3-656)/;
function regole(id, w, $) {
  if (TEMPI.test(id)) $('[data-c3-item]').each((i, e) => { const c = String($(e).attr('data-no-calc') || ''), o = $(e).find('[data-c3-opt]').map((j, q) => low($(q).attr('data-c3-opt'))).get(); ok(!/(?:^|: ?|\s)(?:adesso|ora|stasera|oggi)\s+_/i.test(c) || /mentre/i.test(c), `${w}: ${c}: the word of time does not decide the tense`); ok(!o.some((q) => /^(?:adesso|ora|oggi|stasera)$/.test(q)) || /^(?:ieri|prima|una volta)$/.test(o[0]) || o.some((q) => /^(?:prima|una volta)$/.test(q)), `${w}: ${c}: the word of time does not decide the tense: ${o.join(' | ')}`); });
  if (/^G[23]/.test(id) && id !== 'G2-010') { $('.no-t, .no-p, .no-small, span').each((i, e) => { if (/^\s*[jk]\s*$/.test($(e).text())) ok(false, `${w}: an item with the letter ${$(e).text().trim()}`); }); ok(!/(?:^|[\s·])[jk](?=[ :.)]|$)/m.test(EXT), `${w}: a key with the letter j or k`); }
  ok(!/\(attrezzo\)|(?:^|[,:;·] ?)che (?:gioca|pesca|canta|cucina|suona|balla)\b/m.test(EXT), `${w}: a working name of the picture bank on the teacher page: ${(/.{0,20}(?:\(attrezzo\)|[,:;·] ?che (?:gioca|pesca|canta|cucina|suona|balla)).{0,20}/.exec(EXT) || [''])[0]}`);
  $('.no-t, .no-p').each((i, e) => { const t = $(e).text(); ok(!/(?:^|\s)_(?=[\s.,!?]|$)/.test(t), `${w}: a gap for a word as wide as one letter: ${t.slice(0, 60)}`); });
}

/* ---------------------------------------------------------------- one page */
const same = new Map();
function checkPage(id, lv, v, out, T) {
  const w = `${id} L${lv} copy ${v}`, P = HOME[id].PAGES[id], st = Array.isArray(P.stage) ? P.stage[lv - 1] : P.stage, $ = cheerio.load(out.bodyHtml.replace(/<(?=\/?(?:div|p|span|li|td|text)[ >])/g, ' <'), null, false), root = $('[data-no-stage]').first(); $('style').remove();
  const x = cheerio.load((out.extraPages || []).map((p) => p.bodyHtml.replace(/<(?=\/?(?:div|p|li|h\d|td|br))/g, '\n<')).join('\n').replace(/<style[\s\S]*?<\/style>/g, ''), null, false).root().text(); EXT = x.replace(/[ \t\u00a0]+/g, ' ');
  ok(root.length === 1 && Number(root.attr('data-no-stage')) === st, `${w}: the page counts on stage ${root.attr('data-no-stage')}, not ${st}`);
  ok(/Che cosa si impara/.test(EXT) && EXT.length > 160, `${w}: no teacher page`); ok(!P.cl || out.meta.alto >= 530, `${w}: the body is ${out.meta.alto} px`);
  const all = $.root().text() + ' ' + EXT + ' ' + $('[data-c3-key]').map((i, e) => $(e).attr('data-c3-key')).get().join(' ');
  for (const q of new Set(all.split(/[^\p{L}’'-]+/u))) { const l = low(q).replace(/^[’'-]+|[-']+$/g, ''); if (l.length < 2 || PAROLE.has(l)) continue; const bad = l.split(/[’-]/).find((z) => z.length > 1 && B.stageOf(z) === null && !PAROLE.has(z)); ok(!bad, `${w}: «${q}» is not in the word list`); }
  if (P.cl === 1) for (const q of new Set($.root().text().split(/[^\p{L}’]+/u))) { const l = low(q), n = B.stageOf(l); if (q.length > 1) ok(n !== null ? n <= st : /^(?:l’|verbo|trucco|oppure|finisci|do|dama|fredde|nonne|mei|l’h|l’azione|dorm|cant|salt|nuot|corr|disegn|ball|apr)$/.test(l) || /(?:iamo|i)$/.test(l) && B.stageOf(l.replace(/(?:iamo|i)$/, 'a')) !== null || /^(?:corri|prendiamo|nuoti|nuotiamo|balli|balliamo|corriamo|canti|cantiamo|saltiamo|disegniamo)$/.test(l), `${w}: «${q}» is not readable at stage ${st} (${n})`); }
  $('.no-t, .no-p, .no-small, .l2-head, .no-h').each((i, e) => language(w, $(e).text(), id)); EXT.split('\n').filter((l) => l.trim()).forEach((l) => language(w + ' teacher page', l, id));
  const order = [], items = [], regola = nudo($('[data-regola]').map((i, e) => $(e).text()).get().join(' . ')), tafel = TAFEL.test(`${id} ${lv}`);
  $('[data-c3-item]').each((i, e) => {
    const $e = $(e), k = String($e.attr('data-c3-key') || ''), o = $e.find('[data-c3-opt]'), names = o.map((j, q) => $(q).attr('data-c3-opt')).get(), right = o.map((j, q) => $(q).attr('data-c3-right') === '1').get(), c = $e.attr('data-no-calc') || '', ck = c.split(':')[0];
    ok(k.trim() !== '', `${w}: an empty key (${c})`); ok(c !== '', `${w}: an item without a calc`); items.push(c + '|' + names.slice().sort().join('/') + (o.length ? '' : '|' + k));
    if (o.length && !$e.attr('data-c3-multi')) {
      ok(o.length > 1, `${w}: ${c}: only one option: ${names.join()}`); ok(right.filter(Boolean).length === 1, `${w}: ${c}: ${right.filter(Boolean).length} right options`); ok(new Set(names).size === names.length, `${w}: ${c}: an option twice: ${names.join(' | ')}`);
      const p = right.indexOf(true); ok(names[p] === k || low(names[p]) === low(k), `${w}: ${c}: key ${k} is not the right option ${names[p]}`); order.push([ck, p, names.length]);
      if (c.includes(':') && !/gruppo|tre$/i.test(c) && id !== 'G2-718') { const g = `${id}|${c}|${names.slice().sort().join('/')}`, was = same.get(g); if (was === undefined) same.set(g, k); else ok(was === k, `${w}: ${c}: ${k}, on another page ${was}`); }
      if (T) { const g = `${id}|${lv}|${ck}|${names.length}`; (T.pos[g] = T.pos[g] || Array(names.length).fill(0))[p]++; if (v <= 5) (T.slot[`${id} L${lv} ${$e.attr('data-c3-item')} (${ck})`] = T.slot[`${id} L${lv} ${$e.attr('data-c3-item')} (${ck})`] || []).push(p + '|' + low(k)); if (names.length > 2 && !$e.find('img, svg image').length) { const L = names.map((q) => q.length), q = (T.len[g] = T.len[g] || [0, 0]); q[1]++; if (L.every((z, j) => j === p || z + 2 < L[p])) q[0]++; } }
    } else if (o.length) { ok(k.length === names.length && names.every((q, j) => (k[j] === '1') === right[j]) && /1/.test(k) && /0/.test(k), `${w}: ${c}: marks ${k}`); ok(new Set(names.map(low)).size === names.length, `${w}: ${c}: an option twice: ${names.join(' | ')}`); }
    if (regola && !tafel && !/^(?:tempo|abbina|comune|conta|domanda|tipo|prima|nome|segno)$/.test(ck)) { const q = nudo(k); if (q.length > 3) ok(!` ${regola} `.includes(` ${q} `), `${w}: ${c}: the rule box says the answer «${k}»`); }
    calc(id, c, k, w, names, $, $e);
  });
  for (const [label, kind, y, t, c] of spia(id, lv, v, $, w)) ok(false, `${w}: the page prints its own answer «${y}» (${label}, ${kind}): ${t.slice(Math.max(0, t.indexOf(y) - 40), t.indexOf(y) + y.length + 40)} | ${c.slice(0, 60)}`);
  regole(id, w, $);
  $('.no-sec').each((i, e) => { const t = $(e).find('.l2-head, .no-h').first().text(); if ($(e).find('[data-c3-opt]').length && /border-radius:4px|data-vert/.test($(e).html()) && $(e).find('[data-c3-vert]').length) ok(!/Cerchia/.test(t), `${w}: tick boxes, but «${t.trim()}»`); });
  ok($('[data-lc-open]').length === 0 && !$('svg[data-no-lines]').length || /per esempio|Soluzioni/.test(EXT), `${w}: an open task without a model answer`);
  for (const g of new Set(order.map((q) => q[0] + '|' + q[2]))) { const l = order.filter((q) => q[0] + '|' + q[2] === g).map((q) => q[1]); if (l.length > 3 && v <= 5) ok(new Set(l).size > 1, `${w}: ${g}: the right option always stands at place ${l[0] + 1}`); if (l.length > 4 && v <= 5 && Number(g.split('|')[1]) > 2) ok(!l.every((z, j) => j < 1 || z === (l[j - 1] + 1) % Number(g.split('|')[1])), `${w}: ${g}: the places run in order ${l.join('')}`); }
  return items;
}
const bag = (h) => { const $ = cheerio.load(h.replace(/<(?=\/?(?:div|p|span))/g, ' <'), null, false); $('style').remove(); const s = new Set(low($.root().text()).split(/\s+/)); $('img').each((i, e) => s.add($(e).attr('src'))); $('[data-no-write],[data-no-lane],[data-c3-key],[data-no-stroke],svg[data-w]').each((i, e) => s.add(['data-no-write', 'data-no-lane', 'data-c3-key', 'data-no-stroke', 'data-w'].map((a) => $(e).attr(a) || '').join('|'))); return [...s].sort().join(' '); };

/* ---------------------------------------------------------------- the strings */
const TYPE = {}, typeOf = (id) => TYPE[TID(id)] || (TYPE[TID(id)] = loadType(TID(id)));
const strings = (id, lv) => { const t = typeOf(id); let s = withLevelInstruction(resolveStrings(TID(id), 'it', t), TID(id), lv, 'it'); if (t.copyStrings) s = t.copyStrings(s, { theme: null, difficulty: lv, locale: 'it', unit: UN(id) }); return s; };
const build = (id, lv, v) => typeOf(id).build({ theme: null, difficulty: lv, locale: 'it', unit: UN(id), strings: strings(id, lv) }, { rng: makeRng(instanceSeed({ typeId: TID(id), theme: null, difficulty: lv, seedEpoch: 1, variant: v, unit: UN(id) })), variant: v, seedVariant: v });
function registry() {
  const seenT = new Map();
  for (const id of ALL) {
    const q = TIT[id]; if (!ok(!!q, `${id}: no titles`)) continue; const [title, lines, skill] = [q.t, q.l, q.k];
    ok(title && title.length <= 70, `${id}: title ${title && title.length} characters`); ok(!seenT.has(low(title)), `${id}: the title of ${seenT.get(low(title))}`); seenT.set(low(title), id);
    ok(lines && lines.length === 3 && new Set(lines).size === 3 && lines.every((s) => s.length <= 62), `${id}: level lines`); ok(skill && skill.length >= 40 && skill.length <= 80, `${id}: skill ${skill && skill.length} characters`);
    for (const s of [title, ...(lines || []), skill]) language(`${id} strings`, s || '', id);
    for (const lv of [1, 2, 3]) { const s = strings(id, lv); ok(s.title === title, `${id}: the shared file says «${s.title}», the bank «${title}»`); ok(s.instruction === lines[lv - 1], `${id} L${lv}: the shared file says «${s.instruction}»`); }
  }
}

/* ---------------------------------------------------------------- run */
function run() {
  registry(); const T = { pos: {}, len: {}, slot: {} }; let built = 0;
  for (const id of IDS) { const it = {}; for (const lv of [1, 2, 3]) { const five = new Map(); for (let v = 1; v <= SEEDS; v++) { let r; try { r = build(id, lv, v); } catch (e) { if (v > 5 && /too tall/.test(e.message)) continue; ok(false, `${id} L${lv} copy ${v}: ${e.message}`); continue; } built++; const l = checkPage(id, lv, v, r, T); if (v <= 5) { it[lv + '|' + v] = l; const b = bag(r.bodyHtml); ok(!five.has(b), `${id} L${lv}: copies ${five.get(b)} and ${v} differ only in the order`); five.set(b, v); } } }
    for (let v = 1; v <= Math.min(5, SEEDS); v++) { const a = it['3|' + v] || [], b = it['2|' + v] || []; if (a.length > 1) ok(a.filter((q) => b.includes(q)).length <= a.length / 2, `${id} copy ${v}: more than half of the closed questions of level 3 stand on level 2 too`); } }
  if (SEEDS >= 60) for (const [g, l] of Object.entries(T.pos)) { const n = l.reduce((a, x) => a + x, 0); if (n >= 120) l.forEach((x, j) => ok(x / n < (l.length === 2 ? 0.68 : l.length === 3 ? 0.62 : 0.5), `${g}: ${Math.round((100 * x) / n)} % of the right options at place ${j + 1}`)); }
  if (SEEDS >= 60) for (const [g, [a, n]] of Object.entries(T.len)) if (n >= 120) ok(a / n < 0.62, `${g}: the right option is the only longest one in ${Math.round((100 * a) / n)} %`);
  for (const [s, l] of Object.entries(T.slot)) if (l.length === 5) ok(new Set(l).size > 1, `${s}: the same answer at the same place in all five copies: ${l[0]}`);
  return built;
}
/* ---------------------------------------------------------------- poisons */
function poisons() {
  const cases = [], add = (name, id, lv, f, re, v = 1) => cases.push([name, id, lv, f, re, v]);
  const attr = (c, f) => (h) => { const $ = cheerio.load(h, null, false), e = $(`[data-no-calc^="${c}"]`).first(); if (!e.length) throw new Error('no item ' + c); f(e, $); return $.html(); };
  const other = (e, $) => { const o = e.find('[data-c3-opt]'), j = o.filter((i, x) => $(x).attr('data-c3-right') === '1').first(), k = o.not(j).first(); j.attr('data-c3-right', '0'); k.attr('data-c3-right', '1'); e.attr('data-c3-key', k.attr('data-c3-opt')); }, key = (v) => (e) => e.attr('data-c3-key', v);
  const extra = (f) => Object.assign(f, { key: true }), txt = (s) => (h) => { const $ = cheerio.load(h, null, false); $('[data-no-stage]').first().append(`<span class="no-t">${s}</span>`); return $.html(); };
  const RE = /on another page|the gate finds|does not agree|is right too|not the right|is a word too/;
  // the right mark on another option
  for (const [id, lv, c] of [['G3-062:ho-o', 1, 'buco:'], ['G3-062:c-e-c-era', 2, 'bene:'], ['G2-003', 1, 'divide:'], ['G3-445', 1, 'capo:'], ['G2-315:mp-mb', 1, 'manca:'], ['G2-315:sc-sch', 1, 'manca:'], ['G2-051:qu-cu-cqu', 1, 'manca:'], ['G2-725', 1, 'segno:'], ['G1-783', 2, 'cose:'], ['G2-726', 1, 'comune:'], ['G2-639', 1, 'articolo:'], ['G2-642', 1, 'copia:'], ['G2-482', 2, 'gemella:'], ['G3-261', 1, 'tempo:'], ['G3-061:base', 1, 'buco:'], ['G3-665', 1, 'pagina-'], ['G3-057:cia-gia', 1, 'prima:'], ['G3-057:co-go-difficili', 1, 'plurale:'], ['G3-657', 1, 'confronto:'], ['G3-250', 2, 'articolata:'], ['G3-251', 1, 'annuncio:'], ['G3-772', 2, 'pagina:'], ['G3-443', 1, 'tipo:'], ['G3-771', 2, 'buco:']]) add(`${c} another option is right`, id, lv, attr(c, other), RE);
  // a wrong key on a line the child writes
  for (const [id, lv, c, k] of [['G2-003', 2, 'dividi:', 'ca-mpo'], ['G2-003', 3, 'regola:', '9'], ['G3-445', 2, 'dividi:', 'bo-ttiglia'], ['G3-445', 2, 'resto:', 'xx'], ['G2-004', 1, 'quante:', '9'], ['G2-315:sc-sch', 3, 'plurale:', 'ascie'], ['G2-204', 3, 'unione:', 'nello armadio'], ['G2-639', 3, 'plurale:', 'i zaini'], ['G2-057:articolo-nome-aggettivo', 2, 'plurale:', 'i alberi alti'], ['G2-486', 2, 'plurale:', 'i calzino bucati'], ['G3-452', 2, 'plurale:', 'i piccoli funghi velenoso'], ['G3-057:cia-gia', 2, 'plurale:', 'treccie'], ['G3-057:co-go-difficili', 2, 'plurale:', 'medichi'], ['G1-061:presente', 2, 'fine:', 'ete'], ['G1-062:avere', 2, 'avere:', 'anno'], ['G2-485', 2, 'pr:', 'balliamo te'], ['G2-485', 2, 'presente:', 'cerci'], ['G2-485', 3, 'andare:', 'ando'], ['G2-059:imperfetto', 2, 'im:', 'cantevo'], ['G2-059:futuro', 2, 'fu:', 'parterò'], ['G2-059:futuro', 2, 'futuro:', 'pagerete'], ['G3-054:presente-irregolare', 2, 'pr:', 'dicio'], ['G3-054:presente-irregolare', 3, 'infinito:', 'andare via'], ['G3-657', 2, 'issimo:', 'riccissimo'], ['G3-657', 1, 'massimo:', 'Etnissima'], ['G3-250', 1, 'somma:', 'dale'], ['G3-250', 3, 'scrive:', 'Inla'], ['G2-010', 1, 'tasti:', '99'], ['G1-783', 1, 'segna:', 'Sul treno, salgono tutti.'], ['G3-768', 1, 'virgola:', 'Giocano, tutti.'], ['G3-251', 2, 'duepunti:', 'Leo: ride.'], ['G3-663', 2, 'virgolette:', '«Chi»: chiese.'], ['G3-663', 1, 'parole-dette:', 'boh'], ['G3-660', 2, 'taglio:', 'Un / altro.'], ['G3-660', 1, 'verbo:', 'nuotano via'], ['G3-661', 1, 'soggetto:', 'la giraffa'], ['G3-747', 2, 'cambia:', 'Il re dice: «Ho sonno.»'], ['G3-767', 3, 'conta:', '99'], ['G3-743', 1, 'conta:', '99'], ['G3-450', 2, 'smonta:', 'zz'], ['G3-450', 1, 'radice:', 'zz-'], ['G2-920', 1, 'dividi:', 'occ-hio'], ['G2-487', 2, 'unione:', 'gatto'], ['G3-450', 3, 'monta:', 'gatto'], ['G2-760', 1, 'abbina:', 'Z']]) add(`${c} ${k}`, id, lv, attr(c, key(k)), /the gate finds|does not agree|other words|: |is not in the sentence/);
  add('only one option', 'G3-061:base', 1, attr('buco:', (e, $) => e.find('[data-c3-right="0"]').remove()), /only one option/);
  add('an option twice', 'G3-061:base', 1, attr('buco:', (e, $) => { const o = e.find('[data-c3-opt]'); o.eq(0).attr('data-c3-opt', o.eq(1).attr('data-c3-opt')); }), /twice|not the right option/);
  add('two right options', 'G3-061:base', 1, attr('buco:', (e, $) => e.find('[data-c3-opt]').attr('data-c3-right', '1')), /right options/);
  add('an empty key', 'G3-061:base', 1, attr('buco:', key('')), /empty key/);
  add('the rule box says the answer', 'G3-061:base', 1, (h) => { const $ = cheerio.load(h, null, false); $('[data-regola]').first().append(' ' + $('[data-no-calc^="buco:"]').first().attr('data-c3-key')); return $.html(); }, /rule box/);
  // the page prints its own answer: in the box, the title, the star line, a heading, a later exercise, another sentence
  const eigen = /prints its own answer/, dove = (id, lv, c, where, f) => add(`own answer ${where}`, id, lv, (h) => { const $ = cheerio.load(h, null, false), k = $(`[data-no-calc^="${c}"]`).first().attr('data-c3-key'); f($, k); return $.html(); }, eigen);
  dove('G3-057:cia-gia', 2, 'plurale:', 'in the box', ($, k) => $('[data-regola]').first().append(`<span class="no-t"> ${k}</span>`));
  dove('G3-057:cia-gia', 2, 'plurale:', 'in a heading', ($, k) => $('.l2-head, .no-h').last().text(`Scrivi una frase con ${k}.`));
  dove('G3-658', 3, 'situazione:', 'in a later exercise', ($, k) => $('[data-no-stage]').first().append(`<span class="no-t">Scrivi una frase con ${k}.</span>`));
  dove('G2-487', 2, 'unione:', 'in another sentence', ($, k) => $('[data-no-stage]').first().append(`<span class="no-p">Dove hai messo il ${k}?</span>`));
  dove('G2-204', 1, 'articolo', 'with the word beside it', ($, k) => { const e = $('[data-no-calc^="articolo"]').first(), c = e.attr('data-no-calc').split(':')[1].replace(/#.*/, '').replace(/_+/, k).replace('’ ', '’'); $('[data-regola]').first().append(`<span class="no-t"> ${c}</span>`); });
  dove('G2-315:mp-mb', 2, 'manca', 'as a whole word', ($, k) => { const e = $('[data-no-calc^="manca"]').first(), t = e.attr('data-no-calc').split(':')[1].split(' ').find((q) => q.includes('_')).replace(/_+/, k); $('.l2-head, .no-h').last().text(`Scrivi una frase con ${t}.`); });
  add('own answer in the star line', 'G3-657', 2, (h) => { FINTO.instruction = 'Lungo, lunghissimo; largo, larghissimo; dolce, dolcissimo; alto, altissimo; veloce, velocissimo'; return h; }, eigen);
  add('own answer in the title', 'G3-657', 2, (h) => { FINTO.title = 'Lunghissimo, larghissimo, dolcissimo, altissimo, velocissimo, ricchissimo'; return h; }, eigen);
  add('own partner in the box', 'G2-760', 1, (h) => { const $ = cheerio.load(h, null, false), [a, b] = $('[data-no-calc^="abbina:"]').first().attr('data-no-calc').slice(7).split('→'); $('[data-regola]').first().append(`<span class="no-t"> ${a} = ${b}</span>`); return $.html(); }, eigen);
  // rules 26 to 29
  add('adesso decides nothing', 'G3-261', 1, attr('tempo:', (e) => e.find('[data-c3-opt]').first().attr('data-c3-opt', 'adesso')), /does not decide the tense/); add('stasera before the gap', 'G2-060:ieri-oggi-domani', 2, attr('buco:', (e) => e.attr('data-no-calc', 'buco:Stasera ____ un film.')), /does not decide the tense/);
  add('an item with the letter j', 'G3-452', 1, txt('j'), /letter j/); add('a key with the letter k', 'G3-452', 1, extra((h) => h.replace(/Soluzioni/, 'Soluzioni k: rosso')), /letter j or k/); add('a working picture name', 'G2-760', 1, extra((h) => h.replace(/Soluzioni/, 'Soluzioni ape, che gioca a calcio')), /working name/); add('a gap as wide as a letter', 'G3-250', 2, txt('Do i semi _ uccelli.'), /as wide as one letter/);
  add('a typing mistake', 'G2-060:ieri-oggi-domani', 2, txt('bibbliotecca'), /word list/); add('a word a first class cannot read', 'G1-062:avere', 1, txt('sceriffo'), /not readable/);
  for (const [n, s, re] of [['article before z', 'il zaino', /il before/], ['article before gn', 'i gnocchi', /i before/], ['un before s + consonant', 'un scoiattolo', /un before/], ['nel before z', 'nel zaino', /del, al/], ['dei before a vowel', 'dei alberi', /dei, ai/], ['wrong accent', 'perchè', /accent/], ['no accent', 'piu alto', /accent/], ['qual’è', 'qual’è il titolo', /old form/], ['coi', 'gioca coi compagni', /old form/], ['straight apostrophe', 'l\'ape', /apostrophe/], ['quotation marks', '“ciao”', /quotation/], ['long dash', 'il cane — nero', /dash/], ['double full stop', 'Dove vai?.', /double/], ['numbers above', 'Scrivi il numero sopra la parola.', /beside/], ['a held word', 'un campo rom', /held/], ['broken text', 'undefined', /broken/], ['«Penso che»', 'Penso che è una sorpresa.', /congiuntivo/], ['« » inside « »', '«Guarda: «Forza, Ada!»»', /inside/], ['a code name', 'bambino_corre', /code name/]]) { add(n, 'G2-060:ieri-oggi-domani', 1, txt(s), re); add(n + ', teacher page', 'G2-060:ieri-oggi-domani', 1, extra((h) => h.replace(/Soluzioni/, 'Soluzioni ' + s)), re); }
  add('no teacher page', 'G2-725', 1, null, /no teacher page/);
  let bad = 0; const clean = new Set();
  for (const [name, id, lv, f, re, v] of cases) {
    let hit = false, r, why = ''; try { r = build(id, lv, v); const s1 = sink = []; checkPage(id, lv, v, r, null); sink = null; if (s1.length) why = 'the clean page fails: ' + s1[0]; else { clean.add(id + lv + v); const l = sink = []; checkPage(id, lv, v, !f ? { ...r, extraPages: [] } : f.key ? { ...r, extraPages: r.extraPages.map((q) => ({ ...q, bodyHtml: f(q.bodyHtml) })) } : { ...r, bodyHtml: f(r.bodyHtml) }, null); sink = null; delete FINTO.title; delete FINTO.instruction; hit = l.some((m) => re.test(m)); if (!hit) why = 'not caught' + (l.length ? ': ' + l[0] : ''); } } catch (e) { sink = null; delete FINTO.title; delete FINTO.instruction; why = e.message; }
    if (!hit) { bad++; console.log(`POISON ${name} (${id} L${lv}): ${why.slice(0, 220)}`); }
  }
  console.log(`poisons ${cases.length - bad} of ${cases.length} caught, ${clean.size} clean pages as control`); return bad;
}
const n = run(); if (!ONLY.length) for (const [re, why] of VOLUTO) ok(USATO.has(re.source), `an exception nobody needs any more: ${re} (${why})`); let pb = 0; if (!args.includes('--no-poison') && !ONLY.length) pb = poisons();
console.log(`${n} pages, ${pass} checks passed, ${fails} failed${seen.size ? ' (' + seen.size + ' kinds)' : ''}`); process.exit(fails || pb ? 1 : 0);
