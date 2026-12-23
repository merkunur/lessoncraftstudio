#!/usr/bin/env node
/**
 * verify-nl-world-2.js: the gate of batch nl-world-2 (Dutch groep 4: oriëntatie op jezelf en de wereld; Daily Teaching
 * System, 2026-12-22): the 92 native pages of types/_shared/native/nl.world-2.js and the new types G2-115 to G2-123.
 *
 *   node qa/verify-nl-world-2.js [--seeds=400] [--sweep=5] [--no-render] [--no-poison] [--only=G2-115,...] [--part=1/4]
 *
 *   1  registry  every type loads and prints Dutch; the new ones refuse other languages; title at most 70 characters and used
 *                once in the Dutch strings; three different level instructions; the skill sentence 40-95 characters
 *   2  pages     SEEDS seeds a level, read back from the finished page and its page for the teacher (_nl-world-2-read.js). What a
 *                drawing, a table, a map, tally marks or coins decide is worked out here again from what is printed; every other
 *                answer is compared with qa/_nl-world-2-facts.js (each row read by the author). A row that is in neither fails.
 *                A page that does not fit its 656 px throws while it is built, so every seed measures the height too
 *   3  tells     over the seeds every place holds the right answer in its share; yes and no are even
 *   4  render    SWEEP copies of every level through the type's own print check (behind the render slot)
 *      vf        the words and the order of the rows waar / niet waar never tell the answer (_vf-words.js: signal words, careful
 *                words, rhythm), over all the copies of the wave
 *   5  poison    each check must fail on a page made wrong for it, and be quiet on the same page untouched
 */
'use strict';
const path = require('path'), WG = path.join(__dirname, '..');
const { makeRng, instanceSeed } = require(path.join(WG, 'lib', 'rng.js')), { loadType } = require(path.join(WG, 'lib', 'load-types.js'));
const { resolveStrings, withLevelInstruction } = require(path.join(WG, 'i18n', 'strings.js'));
const { NATIVE, NEW } = require(path.join(WG, 'types/_shared/native/_nl-world-2-pages.js')), K = require(path.join(WG, 'types/_shared/native/_nl-world-2-kit.js')), D = require(path.join(WG, 'types/_shared/native/_nl-world-2-art4.js'));
const { read, norm, low } = require('./_nl-world-2-read.js'), FACTS = require('./_nl-world-2-facts.js'), VF = require('./_vf-words.js');
const args = process.argv.slice(2), opt = (k, d) => { const a = args.find((x) => x.startsWith('--' + k + '=')); return a ? a.slice(k.length + 3) : d; };
const SEEDS = Number(opt('seeds', 400)), SWEEP = Number(opt('sweep', 5)), ONLY = opt('only', '').split(',').filter(Boolean), [PA, PN] = opt('part', '1/1').split('/').map(Number);
const REG = { ...NATIVE, ...NEW }, IDS = Object.keys(REG).filter((x, i) => (!ONLY.length || ONLY.includes(x)) && i % PN === PA - 1);
let pass = 0; const fails = []; const ok = (c, m) => { if (c) pass++; else fails.push(m); return c; };
const build = (t, lv, s, variant = s) => t.build({ theme: null, difficulty: lv, locale: 'nl' }, { rng: makeRng(instanceSeed({ typeId: t.id, theme: null, difficulty: lv, seedEpoch: 1, variant: s })), variant, seedVariant: s });

/* ---------------------------------------------------------------- what is true, a second time, apart from the banks */
/** where the letter or the number of a part stands in the drawing (read from the printed sheets) */
const PLACE = {
  'G2-115': { 'de wieken': [72, 183], 'de as': [158, 37], 'de tandwielen': [330, 69], 'de molenstenen': [338, 185] },
  'G2-116': { 'de zee of rivier': [96, 147], 'het gras': [398, 47], 'de klei': [214, 33], 'het zand': [300, 163], 'het lage land': [556, 191], 'Deze laag laat bijna geen water door.': [214, 33], 'De wortels houden de grond vast.': [398, 47], 'Dit is de kern van de dijk.': [300, 163], 'Dit houdt de dijk tegen.': [96, 147] },
  'G2-119': { 'de bedstee': [40, 27], 'de olielamp': [288, 33], 'de kachel': [520, 67], 'de po': [262, 183], 'de teil': [362, 239], 'de waterpomp': [566, 35] },
};
/** the map of the page is 440 x 400: 3.2 to 7.3 degrees east, 50.7 to 53.6 degrees north */
const ZONE = { duinen: (x, y) => x > 135 && x < 180 && y > 130 && y < 230, polder: (x, y) => x > 225 && x < 262 && y > 150 && y < 188, heide: (x, y) => x > 295 && x < 350 && y > 95 && y < 150, bos: (x, y) => x > 255 && x < 290 && y > 192 && y < 222, rivierenland: (x, y) => x > 210 && x < 262 && y > 226 && y < 262, heuvelland: (x, y) => x > 250 && x < 285 && y > 345 };
const PLEKID = new Set(['G2-115', 'G2-116', 'G2-119', 'G2-120']);
/** the right side of these rows is a drawing without a word: the stamp is only the name of the thing */
const BEELD = new Set(['G2-596']);
/** the picture is named by the stamp, the card on the right says it in a sentence */
const RECHTS = { 'G2-120': { duinen: /^Zandheuvels bij de zee/, polder: /^Vlak land met rechte sloten/, heide: /^Paarse struikjes/, bos: /^Hoge bomen/, rivierenland: /^Een brede rivier/, heuvelland: /^Glooiende heuvels/ }, 'G2-121': { Kerst: /^Kerst, 25 december$/, Nieuwjaarsdag: /^Nieuwjaarsdag, 1 januari$/, Koningsdag: /^Koningsdag, 27 april$/, Sinterklaas: /^Sinterklaas, 5 december$/, Bevrijdingsdag: /^Bevrijdingsdag, 5 mei$/, Dodenherdenking: /^Dodenherdenking, 4 mei$/, 'Keti Koti': /^Keti Koti, 1 juli$/ }, 'G2-751': { moskee: /^de moskee$/, kerk: /^de kerk$/, tempel: /^de tempel$/, synagoge: /^de synagoge$/ } };
const KETEN = [['gras', 'veldmuis', 'buizerd'], ['blad', 'rups', 'pimpelmees'], ['gras', 'haas', 'vos'], ['sla', 'slak', 'merel'], ['algen', 'kikkervisje', 'stekelbaars', 'reiger']];
/** the month of an event of the school year (August = 1); the last ones come after the whole winter */
const SCHOOLJAAR = { 'Het schooljaar begint.': 1, 'De blaadjes vallen van de bomen.': 3, 'Het is herfstvakantie.': 3, 'De kinderen lopen met lampionnen.': 4, 'Sinterklaas komt op school.': 5, 'We vieren Kerst op school.': 5, 'Het is kerstvakantie.': 5.5, 'Het nieuwe jaar begint.': 6, 'De tulpen bloeien.': 9, 'We doen mee aan de Koningsspelen.': 9, 'De zomervakantie begint.': 12 };
const MAAND = ['januari', 'februari', 'maart', 'april', 'mei', 'juni', 'juli', 'augustus', 'september', 'oktober', 'november', 'december'], WEEK = ['maandag', 'dinsdag', 'woensdag', 'donderdag', 'vrijdag'];
/** no right answer on the page itself */
const VRIJ = /^(eigen antwoord|)$/;

/* ---------------------------------------------------------------- the answer that a drawing, a table or a map gives */
const kaal = (s) => low(s).replace(/^(de|het|een) /, ''), num = (s) => { const m = String(s).match(/\d+/); return m ? Number(m[0]) : NaN; };
const uiterste = (T, max) => { const e = Object.entries(T).sort((a, b) => (max ? b[1] - a[1] : a[1] - b[1])); return e.length > 1 && e[0][1] !== e[1][1] ? e[0][0] : 'twee tegelijk'; };
const big = (p, n) => (p.bigs.find((x) => x.name === n) || { svg: '', texts: [] });
const rij = (p, t = 0) => Object.fromEntries((p.tables[t] || { rows: [] }).rows.map((r) => [kaal(r[0]), r.slice(1)]));
const attr = (s, n) => Number((s.match(new RegExp(' ' + n + '="(-?[\\d.]+)"')) || [])[1]);
const vormen = (svg, tag, test) => [...svg.matchAll(new RegExp(`<${tag} [^>]*>`, 'g'))].map((m) => m[0]).filter(test);
/** the shadows: how high the dark shape on each wall is */
const schaduw = (p) => { const T = {}; vormen(big(p, 'schaduw').svg, 'rect', (r) => /#23262E/i.test(r) && attr(r, 'width') === 8).forEach((r) => { T['ABC'[Math.floor(attr(r, 'x') / 220)]] = attr(r, 'height'); }); return T; };
/** the blocks of the house (left) or of the train (right) */
const blokken = (p, trein) => { const v = big(p, 'bouw').svg, kant = (x) => (x > 320) === trein, T = {}; T['vierkante blokken'] = vormen(v, 'rect', (r) => attr(r, 'width') === 30 && attr(r, 'height') === 30 && kant(attr(r, 'x'))).length; T['lange balken'] = vormen(v, 'rect', (r) => attr(r, 'width') === 90 && kant(attr(r, 'x'))).length; T.driehoeken = vormen(v, 'path', (r) => /#D9563C/i.test(r)).filter((r) => kant(Number(r.match(/d="M([\d.]+)/)[1]))).length; T.rondjes = vormen(v, 'ellipse', (r) => attr(r, 'rx') === 12 || attr(r, 'rx') === 11).filter((r) => kant(attr(r, 'cx'))).length; return T; };
const bouwtek = (p) => { const S = {}, V = vormen(big(p, 'bouwtek').svg, 'rect', (r) => attr(r, 'width') === 44 && attr(r, 'height') === 44), laag = Math.max(...V.map((r) => attr(r, 'y'))); V.forEach((r) => { S[attr(r, 'x')] = (S[attr(r, 'x')] || 0) + 1; }); return { alle: V.length, onder: V.filter((r) => attr(r, 'y') === laag).length, hoog: Math.max(...Object.values(S)) }; };
const torens = (p) => { const T = {}; vormen(big(p, 'torens').svg, 'rect', (r) => attr(r, 'width') === 32 && attr(r, 'height') === 30).forEach((r) => { const k = 'ABC'[Math.floor(attr(r, 'x') / 210)], t = (T[k] = T[k] || { voet: 0, hoog: 0, n: 0 }); t.n++; if (attr(r, 'y') === 156) t.voet++; t.hoog = Math.max(t.hoog, (186 - attr(r, 'y')) / 30); }); return T; };
/** the time line: every dot with its words and its year */
const tijdlijn = (p) => { const b = big(p, 'tijdlijn'), g = b.texts.filter((t) => /^\d+$/.test(t[0])), a = g[0], z = g[g.length - 1]; if (!a) return null; const P = vormen(b.svg, 'ellipse', (e) => attr(e, 'rx') === 7).map((e) => attr(e, 'cx')), L = P.map(() => []); /* the words stand by turns above and below their dot */
  b.texts.filter((t) => !/^\d+$/.test(t[0])).forEach(([t, x, y]) => { const i = P.map((q, k) => [Math.abs(q - x), k]).filter(([, k]) => (k % 2 === 0) === (y < 88)).sort((q, w) => q[0] - w[0])[0]; if (i && i[0] < 75) L[i[1]].push(t); }); return L.every((x) => x.length) ? P.map((x, i) => [L[i].join(' '), Math.round(Number(a[0]) + (x - a[1]) * (z[0] - a[0]) / (z[1] - a[1]))]) : null; };
/** a thermometer: the top of the red against the scale beside it */
const graden = (p, card) => { const v = p.$.html(p.$(card).find('svg').first()), y = {}; [...v.matchAll(/<text[^>]*y="([\d.]+)"[^>]*>([−\d]+)</g)].forEach((m) => { y[m[2].replace('−', '-')] = Number(m[1]); }); const r = vormen(v, 'rect', (x) => /#D3222A/i.test(x) && attr(x, 'width') === 6)[0]; if (!r || y[40] === undefined || y[0] === undefined) return NaN; const t = (y[0] - 5 - attr(r, 'y')) / ((y[0] - y[40]) / 40), n = Math.round(t); return Math.abs(t - n) < 0.12 ? n : NaN; };
const dagen = (p) => { const T = {}; p.items.filter((x) => x.kind === 'thermo').forEach((x) => { const c = p.$(x.el).closest('.l2-card'); T[norm(c.find('.w1-cap').first().text())] = graden(p, c); }); return T; };
const streep = (p, it) => { const c = p.$(it.el).closest('.l2-card'); return (p.$.html(c.find('svg').first()).match(/stroke-width="3\.[24]"/g) || []).length; };
const turf = (p) => { const T = {}; p.items.filter((x) => x.kind === 'tally').forEach((x) => { T[norm(p.$(x.el).closest('.l2-card').find('.w1-cap').first().text())] = streep(p, x); }); return T; };
/** a plan with squares: the square in which a sign really stands, measured against the letters and numbers at the edge */
const vakken = (p) => { const b = big(p, 'raster'), K = b.texts.filter((t) => /^[A-E]$/.test(t[0])), R = b.texts.filter((t) => /^[1-5]$/.test(t[0]) && t[1] < 30), O = {}, near = (l, v, i) => l.slice().sort((x, y) => Math.abs(x[i] - v) - Math.abs(y[i] - v))[0][0]; for (const m of b.svg.matchAll(/<g data-nl2-plek="(\w+)"[^>]*>\s*<g transform="translate\(([\d.]+)[ ,]([\d.]+)\)/g)) O[m[1]] = near(K, +m[2], 1) + near(R, +m[3], 2); return O; };
const PLEKNAAM = { deur: 'de deur', boeken: 'de boekenhoek', kraan: 'de kraan', juf: 'de tafel van de leerkracht', kast: 'de kast', bord: 'het digibord', station: 'het station', kerk: 'de kerk', park: 'het park', school: 'de school', markt: 'de markt', molen: 'de molen' };
const datum = (s) => { const m = String(s).match(/, (\d+) (\w+)$/); return m ? MAAND.indexOf(m[2]) * 31 + Number(m[1]) : NaN; };
const rang = (p, it, waarde) => { const L = p.items.filter((x) => x.pi === it.pi && x.kind === it.kind).map((x) => waarde(x.t)), me = waarde(it.t); return Number.isNaN(me) || me === undefined || new Set(L).size !== L.length ? '?' : String(L.filter((x) => x < me).length + 1); };
const munten = (p) => (p.$.html(p.$(p.pt[0].el)).match(/<text[^>]*>[12]</g) || []).reduce((a, x) => a + Number(x.slice(-2, -1)), 0);

/** undefined = nothing to work out: the facts decide */
function reken(p, it) {
  const { id } = p, q = it.t || ''; let m;
  if (id === 'G2-602' && it.kind === 'letters') { const t = p.tables[0], k = (w) => t.heads.findIndex((h) => q.includes(h) && h), c = k(), v = (r) => num((t.rows.find((x) => x[0] === 'soorten ' + r) || [])[c]); return c < 1 ? '?' : /planten en dieren/.test(q) ? String(v('planten') + v('dieren')) : String(v(/planten/.test(q) ? 'planten' : 'dieren')); }
  if (id === 'G2-689' && /Bij welke letter/.test(q)) return uiterste(schaduw(p), /grootst/.test(q));
  if (id === 'G2-689' && it.kind === 'gap' && (m = q.match(/Bij ([AB])\b/)) && big(p, 'schaduw').svg) { const T = schaduw(p), u = uiterste(T, true) === m[1]; if (/^(groot|klein|dicht|ver)$/.test(it.key)) return it.i === 0 && !/houdt het/.test(q) ? (u ? 'dicht' : 'ver') : (u ? 'groot' : 'klein'); }
  if (id === 'G2-586' && it.kind === 'letters') { const trein = /trein/.test(it.h), T = blokken(p, trein), A = blokken(p, !trein); if (JSON.stringify(T) !== JSON.stringify(A)) return 'huis en trein verschillen: ' + JSON.stringify([T, A]); const som = Object.values(T).reduce((a, b) => a + b, 0); return String(/alle blokken/.test(q) ? som : /rondjes weghaalt/.test(q) ? som - T.rondjes : T[q]); }
  if (id === 'G2-702' && it.kind === 'letters') { const T = bouwtek(p); return String(/onderste/.test(q) ? T.onder : /hoogste/.test(q) ? T.hoog : /twee bouwt/.test(q) ? 2 * T.alle : (m = q.match(/als je er (\d+) hebt/)) ? m[1] - T.alle : /alle blokken/.test(q) ? T.alle : '?'); }
  if (id === 'G2-912') { const T = tijdlijn(p); if (!T || T.length !== 4) return 'de tijdlijn is niet te lezen'; const K = [/lopen/, /groep 1/, /\btand\b/, /fiets/, /school/, /winkel/, /huis/, /boot/, /reis/, /Lina/, /Omar/, /Fleur/, /Daan/, /Yara/, /[Oo]ma\b/, /\b[Oo]pa\b/, /[Pp]apa/, /[Mm]ama/], v = (s) => { const r = K.find((x) => x.test(s) && (p.lv < 3 || x !== K[0])), e = r && T.find((x) => r.test(x[0])); return e ? e[1] : NaN; };
    if (it.kind === 'ask') { const o = it.opts.map((x) => [x.w, v(x.w)]).sort((a, b) => a[1] - b[1]); return o.some((x) => Number.isNaN(x[1])) ? '?' : /eerst/.test(q) ? o[0][0] : o[o.length - 1][0]; }
    if (/Nummer/.test(it.h)) return rang(p, it, v); if (/^Hoeveel jaar/.test(q)) { const w = K.filter((r) => r.test(q)).map((r) => (T.find((x) => r.test(x[0])) || [])[1]); return w.length === 2 ? String(Math.abs(w[0] - w[1])) : '?'; } return String(v(q)); }
  if (id === 'G2-902') { const T = dagen(p); if (it.kind === 'thermo') { const d = Object.keys(T).find((x) => q.startsWith(x)), t = T[d]; return t < 0 ? `${-t} onder nul` : String(t); } if (/warmst|koudst/.test(q)) return uiterste(T, /warmst/.test(q)); if ((m = q.match(/^Van (\d+) naar (\d+) graden/))) return Object.values(T).includes(+m[1]) && Object.values(T).includes(+m[2]) ? String(m[2] - m[1]) : 'niet van deze thermometers'; if ((m = q.match(/^Van (\d+) graden wordt het (\d+) graden kouder/))) return String(m[1] - m[2]); if ((m = q.match(/^Het is (\d+) gra\w+ boven nul\. Het wordt (\d+) graden kouder/))) return String(m[2] - m[1]); if ((m = q.match(/^Het is (\d+) gra\w+ onder nul\. Het wordt (\d+) graden (warmer|kouder)/))) return String(m[3] === 'warmer' ? m[2] - m[1] : +m[1] + +m[2]); return undefined; }
  if (id === 'G2-744') { const t = p.tables[0], v = (d) => num((t.rows.find((r) => r[0] === d) || [])[1]); if (t && t.rows.length === 5 && t.rows[0][1] && !/eigen/.test(it.key)) { if (new Set(t.rows.map((r) => r[2])).size !== 1) return 'het glas met deksel verandert'; if (t.rows.some((r, i) => i && num(r[1]) >= num(t.rows[i - 1][1]))) return 'het water stijgt'; } if ((m = q.match(/water op (\w+) in het open glas/))) return v(m[1]) + ' mm'; if (/minst water/.test(q)) return t.rows.slice().sort((a, b) => num(a[1]) - num(b[1]))[0][0]; if ((m = q.match(/van (\w+) tot (\w+)/)) && it.kind === 'letters') return String(v(m[1]) - v(m[2])); return undefined; }
  if ((id === 'G2-678' || id === 'G2-833') && big(p, 'raster').svg) { const O = vakken(p), op = (v) => Object.keys(O).find((k) => O[k] === v), van = (n) => O[Object.keys(PLEKNAAM).find((k) => PLEKNAAM[k] === low(n))], stap = (v, dx, dy) => v && 'ABCDE'['ABCDE'.indexOf(v[0]) + dx] + (Number(v[1]) + dy); if (new Set(Object.values(O)).size !== Object.keys(O).length) return 'twee dingen in een vak';
    if (it.kind === 'letters') return van(q) || '?'; if ((m = q.match(/^Waar is (.+)\?$/))) return 'in vak ' + van(m[1]); if ((m = q.match(/^Wat ligt er in vak (\w\d)\?$/))) return PLEKNAAM[op(m[1])] || '?'; if ((m = q.match(/^Wat zie je in het vak direct (rechts van|links van|boven|onder) (.+)\?$/))) { const d = { 'rechts van': [1, 0], 'links van': [-1, 0], boven: [0, -1], onder: [0, 1] }[m[1]]; return PLEKNAAM[op(stap(van(m[2]), ...d))] || '?'; }
    if ((m = q.match(/^Start bij (.+?)\. Ga (\d) vak(?:ken)? naar (rechts|links) en dan (\d) vak(?:ken)? naar (boven|beneden)\.$/))) return PLEKNAAM[op(stap(van(m[1]), m[3] === 'rechts' ? +m[2] : -m[2], m[5] === 'beneden' ? +m[4] : -m[4]))] || '?'; return undefined; }
  if (id === 'G2-676') { const h = p.lv === 1 ? munten(p) : num(p.pt[0].h), t0 = p.items.find((x) => /^Hoeveel euro heb je\?$/.test(x.t || ''));
    if (p.lv === 1 && t0 && Number(t0.key) !== h) return `de munten zijn ${h} euro`; if (it === t0) return String(h); const w = (p.child.match(/Je krijgt (\d+) euro per week\. Je wilt een spel van (\d+) euro/) || []).slice(1).map(Number); if (it.kind === 'tick' || /kost(?:en)? \d+ euro/.test(q)) { if (munten(p) !== h) return `de munten zijn ${munten(p)} euro, de kop zegt ${h}`; } if (it.kind === 'tick') return num(it.q.match(/€ (\d+)/)[1]) <= h ? 'ja' : 'nee'; if ((m = q.match(/kost(?:en)? (\d+) euro\. Hoeveel euro (houd je over|kom je tekort)/))) return (m[2] === 'houd je over') === (h >= +m[1]) ? String(Math.abs(h - m[1])) : 'verkeerde vraag'; if (/Hoeveel weken/.test(q)) return Number.isInteger(w[1] / w[0]) ? String(w[1] / w[0]) : 'geen hele weken'; if (/na drie weken/.test(q)) return String(3 * w[0]); return undefined; }
  if (id === 'G2-700' && /toren/.test(q) && it.kind !== 'tf' && !/Denk na/.test(it.h)) { if (it.kind === 'letters') { const T = rij(p); return String(/tellen/.test(q) ? num(T.breed[1]) - num(T.smal[1]) : num(T.smal[0]) - num(T.breed[0])); } const T = torens(p); if (Object.keys(T).length !== 3 || new Set(Object.values(T).map((x) => x.n)).size !== 1) return 'niet evenveel blokken'; const V = Object.fromEntries(Object.entries(T).map(([k, t]) => [k, t.voet / t.hoog])); return uiterste(V, /best staan/.test(q)); }
  if (id === 'G2-693' && it.kind === 'letters') { const v = p.tables[0].rows.map((r) => num(r[1])), d = v[0] - v[1]; if (p.tables[0].rows.some((r) => 0)) return '?'; return String(/vijf dagen/.test(q) ? 5 * d : d); }
  if ((id === 'G2-747' || id === 'G2-590') && (it.kind === 'tally' || it.kind === 'letters' || /minste|meeste|vaakst/.test(q))) { const T = turf(p); if (it.kind === 'tally') return String(streep(p, it)); if (/minste/.test(q)) return uiterste(T, false); if (/meeste|vaakst/.test(q)) return uiterste(T, true); if (/totaal|samen/.test(q)) return String(Object.values(T).reduce((a, b) => a + b, 0)); if ((m = q.match(/meer kreeg (.+) dan (.+)\?$/))) return String(T[m[1]] - T[m[2]]); if ((m = q.match(/verschil is er tussen (.+) en (.+)\?$/))) return String(Math.abs(T[m[1]] - T[m[2]])); if (/op water dan op land/.test(q)) return String(T.water - T.land); return '?'; }
  if (id === 'G2-906' && it.kind === 'letters') { const T = rij(p), v = (n) => num((T[kaal(n)] || [])[0]); if ((m = q.match(/^(.+) en (.+) kosten samen … euro$/))) return String(v(m[1]) + v(m[2])); if ((m = q.match(/^Je koopt (.+) en (.+)\. Je betaalt met 10 euro/))) return String(10 - v(m[1]) - v(m[2])); if (/alle vier/.test(q)) return String(Object.values(T).reduce((a, b) => a + num(b[0]), 0)); return '?'; }
  if (id === 'G2-836' && it.kind === 'letters') { const R = p.tables[0].rows.map((r) => [r[0], num(r[1]) || 0, num(r[2]) || 0]), tot = (n) => R.slice(0, n).reduce((a, r) => a + r[1] - r[2], 0), i = (w) => R.findIndex((r) => r[0].includes(w)) + 1; if (R.some((r, k) => tot(k + 1) < 0)) return 'minder dan niets'; return String(/aan het eind/.test(q) ? tot(R.length) : /nadat het boek/.test(q) ? tot(i('boek')) : /poetsen/.test(q) ? tot(i('gepoetst')) : /werken en verkopen/.test(q) ? R.slice(1).reduce((a, r) => a + r[1], 0) : '?'); }
  if (id === 'G2-413' && it.kind === 'ask' && /^(Op welke dag|Wat doet)/.test(q)) { const T = rij(p), D = Object.fromEntries(Object.entries(T).map(([d, r]) => [d, r[0]])), W = { 'bij opa en oma': 'bij opa en oma', buiten: 'buiten spelen', zwemles: 'zwemles', 'naar de bieb': 'naar de bieb', 'naar de bso': 'bso' }, naam = p.tables[0].h.replace('De week van ', ''); if (!q.includes(naam)) return 'een ander kind'; if ((m = q.match(/dag (na|voor) (\w+)\?$/))) return D[WEEK[WEEK.indexOf(m[2]) + (m[1] === 'na' ? 1 : -1)]] || '?'; const k = Object.keys(W).find((x) => q.includes(x)), g = WEEK.filter((d) => D[d] === W[k]); return g.length === 1 ? g[0] : g.length + ' dagen'; }
  if (id === 'G2-121' && it.kind === 'letters') return rang(p, it, datum);
  if (id === 'G2-417' && it.kind === 'steps' && /schooljaar/.test(it.h)) return rang(p, it, (t) => SCHOOLJAAR[t]);
  if (id === 'G2-698' && it.kind === 'order') { const L = p.items.filter((x) => x.pi === it.pi).map((x) => x.t), c = KETEN.find((k) => L.length === k.length && L.every((w) => k.includes(w))); return c ? String(c.indexOf(q) + 1) : 'dit is geen keten: ' + L.join(' - '); }
  if (id === 'G2-698' && it.kind === 'gap') { const L = p.items.filter((x) => x.kind === 'gap' && x.pi === it.pi).map((x) => x.key), c = KETEN.find((k) => k.slice(0, L.length).join() === L.join() || ('blad,' + k.slice(1).join()) === L.join()); return c ? it.key : 'dit is geen keten: ' + L.join(' - '); }
  if (id === 'G2-900' && it.kind === 'letters') { const T = rij(p), a = Object.values(T).reduce((x, y) => x + num(y[0]), 0); return String(/zonder auto/.test(q) ? a - num(T['met de auto'][0]) : /totaal/.test(q) ? a : '?'); }
  if (id === 'G2-595' && (it.kind === 'letters' || (it.kind === 'order' && p.tables.length))) { const T = rij(p), k = num(T['in de koelkast']), t = num(T['op tafel']), v = num(T['bij de verwarming']); if (!(k > t && t > v)) return 'de tijden kloppen niet'; if (it.kind === 'order') return String({ 'bij de verwarming': 1, 'op tafel': 2, 'in de koelkast': 3 }[q]); return String(/koelkast/.test(q) ? k - t : t - v); }
  if (id === 'G2-595' && it.kind === 'gap' && /^Hoe … de plek/.test(q)) { const L = p.items.filter((x) => x.kind === 'gap').map((x) => x.key).join(), b = it.bank || []; if (['warmer', 'kouder'].every((w) => b.includes(w)) && ['sneller', 'langzamer'].every((w) => b.includes(w))) return 'twee goede zinnen'; return ['warmer,sneller', 'kouder,langzamer'].includes(L) ? it.key : 'de regel klopt niet'; }
  if (id === 'G2-690' && it.kind === 'letters') { const T = rij(p), a = num(T.keukenpapier[0]), b = num(T.karton[0]); return String(/samen/.test(q) ? a + b : a - b); }
  if (id === 'G2-903' && it.kind === 'letters') { const v = p.tables[0].rows.map((r) => num(r[1])); return String(v[1] - v[0]); }
  if (id === 'G2-585') { const T = rij(p), d = Object.fromEntries(Object.entries(T).map(([k, r]) => [k, num(r[0])])); if (it.kind === 'letters') return String(20 - d[/keukenpapier/.test(q) ? 'keukenpapier' : 'katoen']); if (/het meeste water tegen|meeste druppels door/.test(q)) { const E = Object.keys(d).length && Object.values(d).every((x) => !Number.isNaN(x)) ? uiterste(d, /door/.test(q)) : /door/.test(q) ? 'keukenpapier' : 'paraplustof'; return it.opts.map((o) => o.w).find((w) => kaal(w) === E) || E; } return undefined; }
  if (id === 'G2-701' && it.kind === 'letters') { const T = rij(p), v = (k) => num(T[k][0]); return String(/dan op het tapijt/.test(q) ? v('tegels') - v('tapijt') : v('gladde vloer') - v('tegels')); }
  if (id === 'G2-694' && it.kind === 'letters') { const r = p.child.match(/douchte altijd (\d+) minuten\. Nu doucht ze (\d+) minuten/), l = /minuten\s*1\s*2\s*3\s*4\s*5\s*6\s*liter water\s*8\s*16\s*24\s*32\s*40\s*48/.test(p.child) ? 8 : NaN; return String(/minuten is dat korter/.test(q) ? r[1] - r[2] : (r[1] - r[2]) * l); }
  if (id === 'G2-680' && it.kind === 'letters') { const v = p.tables[0].rows.map((r) => r[1].split('.').map(Number)).map(([h, n]) => h * 60 + n); if ((m = q.match(/begint om (\d+)\.(\d+) uur/))) return String(m[1] * 60 + +m[2] - v[v.length - 1]); return String(v[v.length - 1] - v[0]); }
  return undefined;
}
/** a letter or a number that stands in a drawing: the thing at that place */
function plek(p, letter, naam) {
  const { id } = p, all = p.bigs.flatMap((b) => b.texts).filter((x) => x[0] === letter); if (all.length !== 1) return `${letter} staat ${all.length} keer in de tekening`; const [, x, y] = all[0];
  if (id === 'G2-120') { const z = ZONE[{ rivieren: 'rivierenland', heuvels: 'heuvelland' }[naam.split(/[:,]/)[0]] || naam.split(/[:,]/)[0]]; return z && z(x, y) ? '' : `${naam} ligt niet bij ${letter}`; }
  const P = (PLACE[id] || {})[naam]; return P && Math.hypot(P[0] - x, P[1] - y) < 9 ? '' : `${naam} is niet ${letter}`;
}

/* ---------------------------------------------------------------- the rules of the review round */
const LEEG = new Set('een het de van en in op is dat die met voor aan niet wat waar welke wie hoe ik je jij wij we zij hij ze naar bij te om uit er of als dan maar ook nog meer wordt zijn heeft hebben moet mag kan kun wil doe doet doen gaat zie hier daar deze dit dag jouw mijn onze over geen veel twee drie vier eerst later water iemand haar hun door staat ligt trekken meest kleine grote komt komen blijft weer'.split(' '));
const stam = (s) => low(s).split(/[^a-zà-ÿ]+/).filter((w) => w.length > 3 && !LEEG.has(w)).map((w) => w.replace(/(tje|jes|je|en|er|st|t|s|e|n)$/, '').replace(/(.)\1$/, '$1')).filter((w) => w.length > 2);
/** read and found fair: the word is in the question because the question is about it */
const MAG = new Set(["G2-589|zou","G2-691|zou","G2-690|druppel"]
);
/** also true, though the page wants another partner: [what stands left, what stands right]. A page where two rows can change places falls */
const OOK = [[/^onweer/, /weg.*bomen|naar binnen|schuilen/], [/^storm/, /naar binnen|schuilen|weg.*bomen/], [/tekening is mislukt/, /van een fout|leren|opnieuw/], [/drie fouten|woorden fout/, /opnieuw|nieuw vel|van een fout|leren/], [/^code oranje/, /blijf binnen|pas je plannen/i], [/^code rood/, /pas je plannen|blijf binnen/i], [/rood van de zon/, /pet op/], [/fel in mijn ogen/, /smeer/i], [/buiten spelen/, /ijsbaan/], [/leren schaatsen/, /afspre|af met een vriend/], [/te weinig woningen/, /veld|speel/], [/nergens spelen/, /nieuwe wijk/]];
/** a word beside a picture of something else (looked at by the author, one by one) */
const FOUTPLAAT = [[/koolmees/, /meise/], [/reiger/, /heron/], [/beuk/, /buchenblatt|fhetre/], [/kerst|boom met lichtjes/, /(^|-)jul$|christmas\/tree/], [/winterjas/, /winter\/coat/], [/\bei\b/, /Supermarket\/egg|(^|-)agg$/], [/braam/, /nl2-braam$/], [/lepel/, /tools\/spoon/], [/wolk/, /weather\/cloud/], [/rivierenland/, /l-rivier/], [/parasol/, /umbrella/]];
/** numbers above 100 that belong to the page: telephone numbers, the year of the telescope */
const BIGOK = { 'G2-860': [1608], 'G2-904': [112], 'G2-815': [800, 432], 'G2-816': [800, 432], 'G2-686': [112], 'G2-684': [112], 'G2-118': [112] };

/** five copies of a level: the same sheet twice? los = the same words in another order count as the same (level 3) */
const druk = (b, los) => { const p = read(b.bodyHtml, b.extraPages[0].bodyHtml), L = b.bodyHtml.replace(/<style[\s\S]*?<\/style>/g, '').replace(/<[^>]+>/g, '|').split(/\|+/).map((x) => x.trim()).filter(Boolean).concat((b.bodyHtml.match(/(?:data-[a-z0-9]+-pic|data-lcs-img|src)="[^"]{0,160}/g) || []), p.items.map((i) => (i.multi ? i.opts.map((o) => o.q + o.right).sort().join() : i.q + '=' + i.key))); return (los ? L.sort() : L).join('|'); };
const zelfde = (list, los) => { const S = list.map((b) => druk(b, los)); for (let i = 0; i < S.length; i++) for (let j = i + 1; j < S.length; j++) if (S[i] === S[j]) return `${i + 1} = ${j + 1}`; return ''; };

/* ---------------------------------------------------------------- one page */
/** the feasts, the days to remember and the pages about living together: nobody is shown as the example of a faith */
const FEEST = new Set(['G2-620', 'G2-121', 'G2-122', 'G2-748', 'G2-750', 'G2-751']);
const GEHEIM = [/hoofddoek/, /Zwarte Piet/i, /\bbij ons\b.*\b(geloof|moskee|kerk)\b/, /\ballochto/i, /\b(slaafjes|negers?|zigeuner|indianen)\b/i];
const nietNl = /\b(och|inte|hur|und|nicht|avec|dans|une|the|and|with|Sachen|Coche)\b/;
const vol = (s) => new RegExp('(^|[^a-zà-ÿ])' + low(s).replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '($|[^a-zà-ÿ])');
/* the map as it is printed: the ground colour of a place, from its degrees east and north, and whether that is land of the Netherlands or water */
const KAARTP = { land: { Lelystad: [5.52, 52.5], Almere: [5.27, 52.36], Zeewolde: [5.5, 52.33], Dronten: [5.72, 52.52], Emmeloord: [5.75, 52.71], Middelburg: [3.61, 51.5], Zierikzee: [3.93, 51.66], Terneuzen: [3.83, 51.31], Texel: [4.8, 53.08], Vlieland: [5.0, 53.27], Terschelling: [5.35, 53.4], Ameland: [5.77, 53.45], Schiermonnikoog: [6.19, 53.483], Maastricht: [5.72, 50.86], Groningen: [6.57, 53.22], Utrecht: [5.12, 52.09] }, water: { Markermeer: [5.22, 52.52], IJsselmeer: [5.32, 52.8], Oosterschelde: [3.95, 51.607], Waddenzee: [5.2, 53.2] } };
function kaartFout(html) {
  const m = html.match(/<g clip-path="url\(#nl1[lk]\)"[\s\S]*?<\/g>/); if (!m) return ['no map']; const paths = [...m[0].matchAll(/<path d="(M[^"]+)"[^>]*?fill="(#[0-9A-Fa-f]{6})"/g)].map((x) => [x[1].split('Z').map((r) => [...r.matchAll(/(-?[\d.]+),(-?[\d.]+)/g)].map((q) => [+q[1], +q[2]])).filter((r) => r.length > 2), x[2]]);
  const inr = (r, x, y) => { let c = false; for (let i = 0, j = r.length - 1; i < r.length; j = i++) if ((r[i][1] > y) !== (r[j][1] > y) && x < (r[j][0] - r[i][0]) * (y - r[i][1]) / (r[j][1] - r[i][1]) + r[i][0]) c = !c; return c; }, top = ([l, b]) => { const x = (140.2 + (l - 4.9) * 60.93) * 1.17 + 38, y = (146.8 + (52.37 - b) * 99.2) * 1.17 + 2; let k = -1; paths.forEach(([rs], i) => { if (rs.some((r) => inr(r, x, y))) k = i; }); return k; };
  const nl = top(KAARTP.land.Utrecht), out = []; for (const [n, p] of Object.entries(KAARTP.land)) { const k = top(p); if (k !== nl && k !== nl + 2) out.push(n + ' is not land on the map'); }
  for (const [n, p] of Object.entries(KAARTP.water)) { const k = top(p); if (k === nl || k === nl + 2) out.push(n + ' is not water on the map'); } return out;
}
function faults(html, extra) {
  const p = read(html, extra), f = new Set(), bad = (m) => f.add(m), { id, $ } = p, all = p.child + ' ¶ ' + p.teacher, key = p.parts.Antwoorden || '', flat = low(key), F = FACTS[id] || {};
  if (!REG[id] || !p.lv) { bad('no page'); return { f: [...f], p }; }
  const gat = /undefined|NaN|\[object|\bnull\b|\s,|\.\.(?!\.)|\$\{|\s\.(?!\.)|\|/; if (gat.test(all)) bad('the text has a hole: ' + (all.match(new RegExp('.{0,20}(' + gat.source + ').{0,20}')) || [''])[0]);
  if (/[\u{1F000}-\u{1FFFF}\u2705\u274C]/u.test(all)) bad('an emoji'); if (/www\.|https?:|\.nl\b|\.com\b/.test(all)) bad('a web address');
  if (/[åäøæÅÄÀÊÎÔÛçêîôûàâ]/.test(all) || nietNl.test(all)) bad('a foreign word: ' + (all.match(nietNl) || all.match(/.{0,8}[åäøæÅÄÀÊÎÔÛçêîôûàâ].{0,8}/) || [''])[0]);
  for (const re of GEHEIM) if (re.test(all)) bad('a wording we do not print: ' + all.match(re)[0]);
  if (id === 'G1-660' && /\bvisser/.test(p.child) && /\bschipper/.test(p.child)) bad('visser and schipper on one page: a schipper sails at sea too'); if (id === 'G1-640' && /Kijk goed naar de zwaan/.test(p.child) && !(/jongezwaan/.test(html) && /animals\/swan/.test(html))) bad('the page says look, and the animal is not there'); if (id === 'G1-935') kaartFout(html).forEach((x) => bad(x)); if (id === 'G1-767' && /tv-rougecourt/.test(html)) bad('a happy child at the red light');
  if (FEEST.has(id) && /#4E7F9E/i.test(html)) bad('the figure with the headscarf'); if (/recht-gesundheit|croix-?rouge|red-?cross/i.test(html)) bad('the red cross, a protected emblem');
  if (/'/.test(all)) bad('a straight quote: ' + all.match(/.{0,12}'.{0,12}/)[0]);
  if (!(p.parts['Zo doe je het'] || '').trim() || Object.values(p.parts).some((x) => !x.trim())) bad('the page for the teacher is not whole');
  if (p.items.length && !key) bad('no key'); if (/[.!?][:,;](?!\))|[.] –/.test(key)) bad('two marks beside each other in the key: ' + key.match(/.{0,20}([.!?][:,;]|[.] –)/)[0]);
  { const N = $('#c .c3-num').get().map((e) => Number(p.tx(e))); if (N.some((x, i) => x !== i + 1)) bad('the parts are numbered ' + N.join(', ')); if (N.length === 1) bad('one part with a number'); }
  const lees = p.parts['Lees voor'] || ''; if (/Antwoord:|kruis .* aan: /i.test(lees)) bad('the text read aloud holds the answer');
  const steps = {}, inKey = (w0) => { const w = String(w0).replace(/^(\d+) onder nul$/, (z, n) => n + (n === '1' ? ' graad' : ' graden') + ' onder nul'); const x = low(w).replace(/[.]$/, ''); if (x && !flat.includes(x)) bad('the key does not name ' + w); };
  const L = {}; for (const it of p.items) {
    const R = it.opts.filter((o) => o.right).map((o) => o.w), T = F[it.kind + '|' + it.h] || {};
    if (new Set(it.opts.map((o) => o.w)).size !== it.opts.length) bad('an answer twice: ' + (it.q || it.h));
    if (it.multi) { it.opts.forEach((o, i) => { if ((it.key[i] === '1') !== o.right) bad('the marks and the boxes differ: ' + o.w); let t = T[o.q]; if (t === undefined) bad(`no fact for: ${it.h} ${o.q}`); else if ((t === 'ja') !== o.right) bad(`wrong: ${o.w} is ${t}`); if (o.right) inKey(o.w); });
      const n = { twee: 2, drie: 3, vier: 4, vijf: 5 }[(it.h.match(/\b(twee|drie|vier|vijf)\b(?: dingen| woorden)?(?: aan|$)/) || [])[1]]; if (n && n !== R.length) bad(`${R.length} right, the heading says ${n}`); if (!R.length) bad('nothing is right'); continue; }
    if (it.opts.length) { if (R.length !== 1) bad(`${R.length} right answers: ${it.q}`); else if (it.key !== R[0]) bad(`the stamp says ${it.key}, the box ${R[0]}: ${it.q}`); }
    if (it.kind === 'tf' && /\b(niet|geen|nooit)\b/i.test(it.t || '')) bad('a statement that denies: ' + it.t);
    if (it.kind === 'match' && /^(hij|zij|ze) /i.test(it.key)) bad('the right side starts with a tell: ' + it.key);
    if (['order', 'steps'].includes(it.kind)) (steps[it.pi] = steps[it.pi] || []).push(Number(it.key));
    if (VRIJ.test(it.key) && it.kind === 'fill') continue;
    if (PLEKID.has(id) && it.kind === 'letters' && !(id === 'G2-120' && !/landkaart/.test(p.bigs.map((b) => b.name).join()))) { const l = it.kind === 'letters' ? it.key : it.t, n0 = it.kind === 'letters' ? it.t : it.key, n = it.kind === 'letters' ? n0 : Object.keys(PLACE[id] || {}).find((k) => k.split(' ').includes(n0)) || n0, w = plek(p, l, n); if (w) bad(w); (L[it.pi] = L[it.pi] || []).push(l); if (!vol(l).test(flat)) bad('the key does not give the letter of ' + n0); inKey(n0); continue; }
    const c = reken(p, it);
    if (c !== undefined) { if (c !== it.key) bad(`the drawing says ${c}: ${it.h} ${it.q} ${it.key}`); if (it.kind !== 'tf' && !['order', 'steps'].includes(it.kind)) inKey(it.key); }
    if (it.kind === 'match' && !it.key) { if (!/plaatje \d/.test(key)) bad('the key names no picture'); continue; }
    const fact = T[it.q]; if (fact === undefined) { if (c === undefined) bad(`no fact for: ${it.kind} ${it.h} ${it.q}`); continue; }
    const [a, W] = [fact.a, fact.w || []]; if (c === undefined && a !== it.key) bad(`wrong: ${it.q} is ${a}, not ${it.key}`);
    if (it.kind === 'ask' && c === undefined) { it.opts.forEach((o) => { if (o.w !== a && !W.includes(o.w)) bad(`an answer nobody has read: ${it.q} ${o.w}`); }); inKey(a); } if (it.kind === 'fill' && c === undefined) inKey(a);
    if (it.kind === 'match') { if (!flat.includes(low(a).replace(/[.,]$/, '').slice(0, 30)) && !/plaatje \d/.test(key)) bad('the key does not name ' + a); const r = $(it.el).closest('.w1-body').find('.l2-card').not('[data-c3-item]').get().map((x) => { const c = $(x).clone(); c.find('svg').remove(); return norm(c.text()); }).filter(Boolean), los = (x) => low(x).replace(/[\s\u00AD]/g, ''), n = r.filter((x) => los(x) === los(a) || ((RECHTS[id] || {})[a] || /^$/).test(x)).length; if (r.length && n !== 1) bad(`the partner of ${it.q} stands ${n} times on the right`); }
  }
  for (const n of Object.values(steps)) { const s = n.slice().sort((a, b) => a - b); if (s.some((x, i) => x !== i + 1)) bad('the numbers are not 1 to ' + s.length); if (n.every((x, i) => x === i + 1)) bad('the steps already stand in the right order'); }
  for (const l of Object.values(L)) if (new Set(l).size !== l.length) bad('a letter twice');
  /* the answer of a question is not printed in the heading, the level line or the label of the same row */
  for (const it of p.items) if (it.kind === 'match' && it.t && it.key && it.key.length > 3 && !(BEELD.has(id) && !p.$(it.el).closest('.w1-body').find('.l2-card').not('[data-c3-item]').get().some((x) => p.tx(x)))) { const w = low(it.t).split(' ').pop(); if (w.length > 4 && low(it.key).split(/[^a-zà-ÿ]+/).includes(w)) bad(`the label holds the answer: ${it.t} – ${it.key}`); }
  /* the round of the review (2026-12-22): the answer inside the item, two answers that can change places, a picture that shows another thing, big numbers, room to write */
  for (const it of p.items) if (['match', 'ask'].includes(it.kind) && it.t && it.key && !BEELD.has(id)) { const w = stam(it.t), fout = stam(it.opts.filter((o) => !o.right).map((o) => o.w).join(' ')); for (const k of stam(it.key)) if (w.includes(k) && !fout.includes(k) && !MAG.has(id + '|' + k)) bad(`the item holds a word of its answer (${k}): ${it.t} – ${it.key}`); }
  for (const g of Object.values(p.items.filter((x) => x.kind === 'match').reduce((a, x) => ((a[x.pi] = a[x.pi] || []).push(x), a), {}))) for (const a of g) for (const b of g) if (a !== b && OOK.some(([l, r]) => l.test(a.t) && r.test(b.key)) && OOK.some(([l, r]) => l.test(b.t) && r.test(a.key))) bad(`two answers can change places: ${a.t} / ${b.t}`);
  for (const it of p.items) { const s = `${it.t || it.w || ''} #${it.pic || ''}`; for (const [w, re] of FOUTPLAAT) if (w.test(low(it.t || '')) && re.test(it.pic || '')) bad(`the picture shows another thing: ${s}`); }
  if (/(koolmees)/.test(low(p.child)) && /meise/.test(html)) bad('the picture shows another thing: a pimpelmees');
  { const N = (p.child.match(/\d+/g) || []).map(Number).filter((n) => n > 100 && !(n >= 1500 && n <= 2130) && !(BIGOK[id] || []).includes(n)); if (N.length) bad('a number above 100: ' + N[0]); }
  if (p.lv === 3) $('#c [data-w1-part="write"]').each((i, e) => { const n = $(e).find('[data-dk-writerow]').length; if (n < 3 && !$(e).find('[data-nl2-kort]').length) bad(`${n} lines to write on at level 3`); });
  for (const it of p.items) if (it.kind === 'letters' && it.key === '0') bad('counting to nothing');
  { const N = $('#c .c3-num').length, K1 = (key.match(/(?:^|\n|\s)(\d)\. (?:t\/m|en) (\d)\. eigen/g) || []).flatMap((x) => { const m = x.match(/(\d)\. (?:t\/m|en) (\d)/); return Array.from({ length: m[2] - m[1] + 1 }, (_, i) => +m[1] + i); }); $('#c [data-w1-part]').each((i, e) => { const n = Number(p.tx($(e).find('.c3-num').get(0) || '') || 0); if (N && n && /^(write|draw)$/.test($(e).attr('data-w1-part')) && !K1.includes(n) && !new RegExp(`(^|\\s)${n}\\. `).test(key)) bad('no line in the key for task ' + n); }); }
  if (id === 'G2-590' && p.lv === 1) { const n = (html.match(/r="88"/g) || []).length, m = p.items.filter((x) => x.kind === 'match').length; if (n !== m) bad(`${n} red dots on ${m} globes`); }
  { const kaal = (x) => low(x).replace(/[\s\u00a0]+/g, ' ').replace(/[.…]/g, '').trim(), S = kaal(key); if (id !== 'G2-596') for (const it of p.items) if (it.kind === 'match' && it.t && it.key && !S.includes(kaal(it.t) + ' – ' + kaal(it.key))) bad(`the key names the row by other words than the page: ${it.t}`); }

  return { f: [...f], p };
}
const places = (p) => p.items.map((it) => (it.multi ? it.key : it.opts.length ? it.opts.findIndex((o) => o.right) : ['order', 'steps', 'letters'].includes(it.kind) ? it.key : it.q)).join('|');
module.exports = { faults, build };
if (require.main !== module) return;

(async () => {
  const t0 = Date.now(), types = {}, nl = require(path.join(WG, 'i18n/strings.nl.json')), titles = {};
  for (const x of Object.values(nl.types || nl)) if (x && x.title) titles[x.title] = (titles[x.title] || 0) + 1;
  for (const id of IDS) {
    let t; try { t = loadType(id); } catch (e) { ok(false, `${id} does not load: ${e.message}`); continue; } types[id] = t;
    const S = resolveStrings(id, 'nl', t), ins = [1, 2, 3].map((l) => withLevelInstruction(S, id, l, 'nl').instruction), sk = t.skillSentence && t.skillSentence.nl;
    ok(norm(S.title) === norm(K.ty(REG[id].title)) && S.title.length <= 70, `${id} title: ${S.title}`); ok(titles[S.title] === 1, `${id} title used ${titles[S.title]} times`);
    ok(new Set(ins).size === 3 && ins.map(norm).join() === REG[id].ins.map((x) => norm(K.ty(x))).join(), `${id} level instructions`); ok(sk && sk.full.length >= 40 && sk.full.length <= 95, `${id} skill sentence ${sk && sk.full.length}`);
    ok((t.ageRangeByLocale || {}).nl === '7-9', `${id} is not marked for groep 4`);
    if (NEW[id]) { let threw = false; try { t.build({ difficulty: 1, locale: 'de' }, { rng: makeRng('1') }); } catch (e) { threw = true; } ok(threw && t.onlyLocales.includes('nl'), `${id} prints another language`); }
  }
  let pages = 0; const clean = {};
  for (const id of IDS) for (const lv of [1, 2, 3]) {
    if (!types[id]) continue; const seen = {}, pos = {}, sigs = [], at = [], one = {}; let yes = 0, tfs = 0, lang = 0, langN = 0; const qs = new Set(), vijf = [];
    for (let s = 1; s <= SEEDS; s++) {
      let b; try { b = build(types[id], lv, s); } catch (e) { seen['throws: ' + e.message] = s; continue; }
      if (s < 6) { const w = build(types[id], lv, s, s + 5 * lv); if (w.bodyHtml !== b.bodyHtml || w.extraPages[0].bodyHtml !== b.extraPages[0].bodyHtml) seen['the wave numbers its copies through the levels and gets another page'] = s; }
      pages++; const { f, p } = faults(b.bodyHtml, b.extraPages[0].bodyHtml); f.forEach((x) => { seen[x] = seen[x] || s; }); if (s === 1) clean[id + '|' + lv] = b;
      if (s < 6) { vijf.push(b); sigs.push(b.bodyHtml + b.extraPages[0].bodyHtml); at.push(places(p)); }
      p.items.forEach((it) => { if (it.multi || !it.opts.length || ['sort', 'tableau'].includes(it.kind)) return; const k = it.opts.length, i = it.opts.findIndex((o) => o.right); if (it.kind === 'tf') { tfs++; if (i === 0) yes++; } else { (pos[k] = pos[k] || Array(k).fill(0))[i]++; const r = it.opts[i].w.length; if (!qs.has(it.q)) { qs.add(it.q); langN++; if (it.opts.every((o, j) => j === i || o.w.length < r - 3)) lang++; } } });
    }
    ok(!Object.keys(seen).length, `${id} level ${lv}: ` + Object.entries(seen).slice(0, 4).map(([k, s]) => `${k} (seed ${s})`).join('; '));
    ok(new Set(sigs).size === sigs.length, `${id} level ${lv}: copies 1 to 5 repeat a page`);
    { const z = zelfde(vijf, lv === 3); ok(!z, `${id} level ${lv}: copies ${z} are the same sheet`); }
    if (at[0] && at[0].includes('|')) ok(at[0] !== at[1], `${id} level ${lv}: copies 1 and 2 have the same answer places ${at[0]}`);
    if (langN >= 4) ok(lang / langN < 0.76, `${id} level ${lv}: the longest answer is right in ${lang} of ${langN} questions`);
    if (SEEDS >= 200) { for (const [k, a] of Object.entries(pos)) { const n = a.reduce((x, y) => x + y, 0); if (n >= 200) ok(a.every((x) => Math.abs(x / n - 1 / k) < (n <= SEEDS ? 0.14 : 0.11)) /* one question a page and five copies: 2, 2 and 1 is the most even */, `${id} level ${lv}: the right answer sits ${a.map((x) => Math.round(100 * x / n)).join('/')} %`); } if (tfs >= 200) ok(Math.abs(yes / tfs - 0.5) < 0.12, `${id} level ${lv}: ${Math.round(100 * yes / tfs)} % are true`); }
  }
  let shots = 0; if (!args.includes('--no-render')) {
    const puppeteer = require('puppeteer'), fs = require('fs'), { renderInstance } = require(path.join(WG, 'render', 'render-instance.js')), OUT = fs.mkdtempSync(path.join(require('os').tmpdir(), 'nlw2-')), browser = await puppeteer.launch({ headless: 'new' }), page = await browser.newPage();
    try { for (const id of IDS) for (const lv of [1, 2, 3]) for (let s = 1; s <= SWEEP; s++) { const S = resolveStrings(id, 'nl', types[id]), w = withLevelInstruction(S, id, lv, 'nl'); try { const r = await renderInstance({ type: types[id], theme: null, difficulty: lv, locale: 'nl', strings: { title: w.title, instruction: w.instruction, ...(w.printTitle ? { printTitle: w.printTitle } : {}), source: 'locale' }, variant: s, page, outDir: OUT, baseName: 'x' }); shots++; const bad = [].concat(r.qa.lints || [], r.qa.verify || []); ok(!bad.length, `${id} level ${lv} copy ${s}: ${JSON.stringify(bad).slice(0, 240)}`); } catch (e) { ok(false, `${id} level ${lv} copy ${s}: ${String(e.message).slice(0, 200)}`); } } } finally { await browser.close(); fs.rmSync(OUT, { recursive: true, force: true }); }
  }
  /* poison */
  // waar / niet waar: no signal word, no careful word and no rhythm tells the answer (_vf-words.js), over the copies the wave prints
  let poisons = 0; if (PA === 1) { const G = VF.gate('wave-yqg-nl', { only: ONLY, poison: !args.includes('--no-poison') }); ok(true); G.faults.forEach((x) => ok(false, 'waar / niet waar: ' + x)); G.poisons.forEach(([n, found]) => { poisons++; ok(found, 'poison waar / niet waar: ' + n + ' is not found'); }); }
  if (!args.includes('--no-poison')) {
    const first = (id, lv, fn, want, extraFn) => { if (!IDS.includes(id)) return; const b = clean[id + '|' + lv]; if (!b) return ok(false, `poison ${id}: no page`); const e = b.extraPages[0].bodyHtml, c = faults(b.bodyHtml, e).f, h = fn ? fn(b.bodyHtml) : b.bodyHtml, x = extraFn ? extraFn(e) : e, d = faults(h, x).f; poisons++; ok(!c.length, `poison ${id}: the clean page fails: ${c[0]}`); ok((h !== b.bodyHtml || x !== e) && d.some((q) => want.test(q)), `poison ${id} level ${lv} ${want}: not found (${d.slice(0, 2).join('; ')}${h === b.bodyHtml && x === e ? 'nothing changed' : ''})`); };
    const setKey = (id, v) => (h) => h.replace(new RegExp(`(data-c3-item="${id}" data-c3-key=")([^"]*)`), (z, a, o) => a + (typeof v === 'function' ? v(o) : v)), swapKeys = (re) => (h) => { const k = [...h.matchAll(re)]; const set = (x, w) => x.replace(/data-c3-key="[^"]*"/, `data-c3-key="${w}"`); return k.length > 1 ? h.replace(k[0][0], '\u0001').replace(k[1][0], set(k[1][0], k[0][1])).replace('\u0001', set(k[0][0], k[1][1])) : h; };
    const LET = swapKeys(/data-c3-item="b\d+" data-c3-key="([A-H1-5])"/g), NUM = swapKeys(/data-c3-item="n\d" data-c3-key="(\d)"/g), FIL = swapKeys(/data-c3-item="w\d" data-c3-key="([^"]+)"/g), VAL = swapKeys(/data-c3-item="v\d+" data-c3-key="([^"]+)"/g);
    const flip = (id) => (h) => h.replace(new RegExp(`data-c3-item="${id}"[\\s\\S]*?(?=data-c3-item=|$)`), (z) => { const o = [...z.matchAll(/data-c3-opt="([^"]+)" data-c3-right="(\d)"/g)], g = o.findIndex((x) => x[2] === '1'), n = (g + 1) % o.length; let i = -1; return z.replace(/data-c3-right="\d"/g, () => { i++; return `data-c3-right="${i === n ? 1 : 0}"`; }).replace(/data-c3-key="[^"]*"/, `data-c3-key="${o[n][1]}"`); });
    const GAP = swapKeys(/data-c3-item="t\d" data-c3-key="([^"]+)"/g), TH = swapKeys(/data-c3-item="g\d" data-c3-key="([^"]+)"/g);
    for (const id of ['G2-115', 'G2-116', 'G2-119']) first(id, 1, LET, /is niet/); first('G2-120', 3, LET, /ligt niet bij/);
    const LX = swapKeys(/data-c3-item="b\d+" data-c3-key="([^"]+)"/g);
    for (const [id, lv] of [['G2-602', 1], ['G2-586', 2], ['G2-702', 1], ['G2-912', 1], ['G2-912', 3], ['G2-678', 1], ['G2-833', 1], ['G2-693', 2], ['G2-747', 2], ['G2-906', 1], ['G2-836', 2], ['G2-121', 1], ['G2-900', 3], ['G2-595', 2], ['G2-690', 2], ['G2-585', 2], ['G2-701', 2], ['G2-694', 2], ['G2-680', 3], ['G2-590', 2], ['G2-744', 2], ['G2-700', 2]]) first(id, lv, LX, /the drawing says/);
    first('G2-902', 1, TH, /the drawing says/); first('G2-747', 1, VAL, /the drawing says/); first('G2-590', 1, VAL, /the drawing says/); first('G2-698', 1, NUM, /the drawing says/); first('G2-417', 1, NUM, /the drawing says/); first('G2-698', 3, GAP, /geen keten/); first('G2-676', 2, setKey('b1', (o) => String(+o + 1)), /the drawing says/); first('G2-903', 2, setKey('b1', (o) => String(+o + 1)), /the drawing says/);
    for (const [id, lv] of [['G2-689', 1], ['G2-700', 1], ['G2-902', 1], ['G2-413', 2], ['G2-747', 1], ['G2-833', 2], ['G2-678', 1], ['G2-585', 1]]) first(id, lv, flip('q1'), /the drawing says|wrong:/); first('G2-676', 1, (h) => h.replace(/data-nl2-table[\s\S]*$/, (z) => z.replace(/data-c3-right="(\d)"([\s\S]*?)data-c3-right="(\d)"/, 'data-c3-right="$3"$2data-c3-right="$1"')), /the drawing says|stamp/);
    for (const [id, lv] of [['G2-115', 3], ['G2-116', 3], ['G2-117', 3], ['G2-118', 1], ['G2-122', 1], ['G2-123', 2], ['G2-620', 2], ['G2-751', 1], ['G2-696', 1], ['G2-600', 1]]) first(id, lv, (h) => { const m = h.match(/data-c3-item="([rsq]\d)"/); return m ? flip(m[1])(h) : h; }, /wrong:/);
    for (const [id, lv] of [['G2-680', 1], ['G2-810', 2], ['G2-117', 2], ['G2-123', 1]]) first(id, lv, NUM, /wrong:/); for (const [id, lv] of [['G2-119', 1], ['G2-696', 1], ['G2-600', 2], ['G2-830', 1]]) first(id, lv, VAL, /wrong:/);
    /* the drawing or the table changes, the answers stay */
    first('G2-689', 1, (h) => h.replace(/(width="8" height=")[\d.]+/, '$11'), /the drawing says/); first('G2-586', 1, (h) => h.replace(/(<rect x="60"[^>]*width=")30"/, '$131"'), /the drawing says|verschillen/); first('G2-702', 1, (h) => h.replace(/width="44" height="44"/, 'width="43" height="44"'), /the drawing says/); first('G2-902', 1, (h) => h.replace(/(<rect x="46" y=")([\d.]+)/, (z, a, b) => a + (Number(b) + 9)), /the drawing says/);
    first('G2-833', 1, (h) => h.replace(/(data-nl2-plek="school"[^>]*>\s*<g transform="translate\()([\d.]+)/, (z, a, b) => a + (Number(b) + (Number(b) > 200 ? -86 : 86))), /the drawing says|in een vak/); first('G2-678', 1, (h) => h.replace(/(data-nl2-plek="deur"[^>]*>\s*<g transform="translate\()([\d.]+)/, (z, a, b) => a + (Number(b) + (Number(b) > 200 ? -104 : 104))), /the drawing says|in een vak/); first('G2-120', 3, (h) => h.replace(/<text x="[\d.]+"( y="[\d.]+"[^>]*>[1-6]<)/, '<text x="20"$1'), /ligt niet bij|the drawing/);
    first('G2-912', 1, (h) => h.replace(/(rx="7"[^>]*>)/, '$1').replace(/(<ellipse cx=")([\d.]+)("[^>]*rx="7")/, (z, a, b, c) => a + (Number(b) + 75) + c), /the drawing says|niet te lezen/); first('G2-676', 1, (h) => h.replace(/(<text[^>]*>)2(<)/, '$11$2'), /de munten zijn/); first('G2-747', 1, (h) => h.replace(/stroke-width="3\.2"/, 'stroke-width="1"'), /the drawing says/);
    first('G2-744', 2, (h) => h.replace(/>(\d+)[\s\u00a0]mm</, '>99 mm<'), /the drawing says|verandert|stijgt/); first('G2-906', 1, (h) => h.replace(/>€[\s\u00a0](\d)</, '>€ 9<'), /the drawing says/); first('G2-836', 2, (h) => h.replace(/>€[\s\u00a0](\d)</, '>€ 1<'), /the drawing says/);
    const plus = (s) => (h) => h.replace(/<\/div>/, ' ' + s + '</div>');
    const V = ['G2-803', 1];
    first(...V, plus('undefined'), /hole/); first(...V, plus('een|twee'), /hole/); first(...V, plus('\u{1F600}'), /emoji/); first(...V, plus('www.school.nl'), /web address/); first(...V, plus('och inte'), /foreign/); first(...V, plus('Zwarte Piet'), /do not print/); first(...V, plus('de slaafjes'), /do not print/); first(...V, plus("'s morgens"), /straight quote/); first('G2-620', 1, (h) => h.replace('fill="', 'fill="#4E7F9E" data-x="'), /headscarf/); first(...V, plus('<i data-c3-pic="recht-gesundheit"></i>'), /red cross/);
    first('G2-116', 1, (h) => h.replace(/data-c3-item="s1"/, 'data-c3-item="s1" data-p="1"').replace(/(data-p="1"[\s\S]*?)(Een|Alle|De|In|Het) /, '$1$2 niet '), /denies|no fact/); first('G2-600', 2, (h) => h.replace(/(data-c3-item="v1" data-c3-key=")/, '$1Hij '), /tell/);
    first('G2-115', 1, (h) => h.replace(/(class="c3-num"[^>]*>)1</, '$10<'), /numbered/); first('G2-115', 1, null, /not whole/, (e) => e.replace(/(data-c3-teacher="1"[^>]*>)[^<]*</, '$1<')); first('G2-119', 1, null, /does not name|no key|does not give/, (e) => e.replace(/teil/g, 'x')); first('G2-810', 2, null, /two marks/, (e) => e.replace(/ · /, '., '));
    first('G2-810', 2, (h) => { let i = 0; return h.replace(/(data-c3-item="n\d" data-c3-key=")\d/g, (z, a) => a + ++i); }, /right order/); first('G2-115', 1, (h) => h.replace(/(data-c3-item="b\d" data-c3-key=")[A-D]/g, '$1A'), /letter twice/); first('G2-600', 1, (h) => h.replace(/esdoorn/g, 'olifant'), /no fact/);
    /* the rules of the review round, each with its own fault */
    const label = (re, w) => (h) => h.replace(re, w), brok = (h, k) => h.replace(new RegExp(`data-w1-part="${k}"[\\s\\S]*?(?=data-w1-part=|$)`), (z) => { let i = 0; return z.replace(/ data-dk-writerow="1"/g, (y) => (i++ < 2 ? y : '')).replace(/ data-nl2-kort="1"/g, ''); });
    first('G2-811', 2, (h) => { const k = [...h.matchAll(/data-c3-item="v\d+" data-c3-key="([^"]+)"/g)].map((m) => m[1]); let n = 0; return h.replace(/(data-c3-item="v\d+" data-c3-key=")([^"]*)/g, (z, a) => a + ['Ik begin gewoon opnieuw.', 'Van een fout kan ik leren.'][n++] || k[n]).replace(/(Mijn tekening is mislukt\.|Ik was onaardig tegen mijn zus\.|Ik kan nog niet zo goed schaatsen\.|Ik durf mijn spreekbeurt niet te houden\.|Ik had drie woorden fout in het dictee\.)/g, ((i) => () => ['Mijn tekening is mislukt.', 'Ik heb drie fouten gemaakt.', 'x', 'y', 'z'][i++])(0)); }, /change places/);
    first('G2-683', 1, (h) => h.replace(/(data-c3-item="v\d+" data-c3-key=")schuilen[^"]*/, '$1wegblijven bij bomen').replace(/(data-c3-item="v\d+" data-c3-key=")de parasol[^"]*/, '$1naar binnen gaan'), /change places/);
    { const id = 'G2-600'; if (IDS.includes(id)) { const it = (clean[id + '|2'].bodyHtml.match(/de [a-z ]+(?=<)/) || [])[0]; first(id, 2, (h) => h.replace(/(data-c3-item="v1" data-c3-key=")[^"]*/, (z, a) => a + 'dit is de gele lis, de klit, de linde, de eikel, de esdoorn, de lijsterbes, de paardenbloem, de lisdodde'), /holds a word/); } }
    first('G2-698', 1, plus('koolmees <i data-c3-pic="su-meise"></i>'), /another thing|hole/); first('G2-742', 1, (h) => h.replace(/data-(c3|w1|lcs)-pic="su\/ek"/, 'data-$1-pic="su/buchenblatt"').replace(/de eik/, 'de beuk').replace(/(["-])ek"/, '$1buchenblatt"'), /another thing/);
    first('G2-803', 1, plus('250 gram'), /above 100/); first('G2-816', 3, (h) => brok(h, 'write'), /lines to write/); first('G2-413', 3, (h) => brok(h, 'write'), /lines to write/); first('G2-586', 1, setKey('b1', '0'), /counting to nothing/);
    first('G2-413', 3, null, /no line in the key/, (e) => e.replace(/1\. t\/m 3\. eigen antwoord/, '1. eigen antwoord'));
    { const id = 'G2-685', lv = 3; if (IDS.includes(id)) { const b = clean[id + '|' + lv]; poisons++; ok(zelfde([b, b, build(types[id], lv, 2)]) === '1 = 2', 'poison: a copy that is the same as another is not found'); } }
    first('G2-590', 1, (h) => h.replace(/r="88"/, 'r="0"'), /red dots/); first('G2-612', 1, (h) => h.replace(/(data-w1-(?:pic|own)=")[^"]*("[\s\S]*?s1-sent[^>]*>)[^<]*/, '$1beach/umbrella$2een parasol'), /another thing/);
    first('G2-753', 2, (h) => h.replace(/een (dijk|brug|sloot)/g, 'een dam'), /other words than the page/);
  }
  console.log(`verify-nl-world-2: ${pass} passed, ${fails.length} failed | ${IDS.length} types, ${pages} pages read, ${shots} rendered, ${poisons} poisons | ${Math.round((Date.now() - t0) / 1000)} s`);
  fails.slice(0, Number(opt('show', 60))).forEach((x) => console.log('  FAIL ' + x.slice(0, 420))); process.exit(fails.length ? 1 : 0);
})();
