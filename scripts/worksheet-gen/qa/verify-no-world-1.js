#!/usr/bin/env node
/**
 * verify-no-world-1.js: the gate of batch no-world-1 (Norwegian 1. trinn: naturfag, samfunnsfag, KRLE, mat og helse and
 * livsmestring; Daily Teaching System, 2026-12-22): the 58 native pages of types/_shared/native/no.world-1.js and the new
 * types G1-971 to G1-984.
 *
 *   node qa/verify-no-world-1.js [--seeds=400] [--sweep=5] [--no-render] [--no-poison] [--only=G1-162,...]
 *
 *   1  registry  every type loads and prints Norwegian; the new ones refuse other languages; title at most 70 characters,
 *                used once, without a bar; three different level instructions, each naming what the page asks for
 *   2  pages     SEEDS seeds a level, read from the finished page and its page for the teacher: every answer is judged by
 *                qa/_no-world-1-facts.js (read one by one, apart from the banks); order numbers follow SEQ; letters stand where
 *                the thing is in the picture (PLACE); thermometers, hours of light, votes, birds, the postcard, the map and the
 *                things on the ground are read from the drawing; the key names the answers; the text is whole and Norwegian;
 *                copies 1 to 5 differ, the pair has other answer places; no answer under a picture,
 *                in a speech bubble or over a column; every page for the teacher says that the tasks are read aloud
 *   3  tells     every place holds the right answer in its share; yes and no are even; the longest answer is not the right one
 *                the two answers of a task stand in another order on every copy of a level
 *   4  render    SWEEP copies of every level through the type's own print check (behind the render slot)
 *   5  poison    each check must fail on a page made wrong for it, and be quiet on the same page untouched
 */
'use strict';
const path = require('path'), WG = path.join(__dirname, '..');
const cheerio = require('cheerio'), { makeRng, instanceSeed } = require(path.join(WG, 'lib', 'rng.js')), { loadType } = require(path.join(WG, 'lib', 'load-types.js'));
const { resolveStrings, withLevelInstruction } = require(path.join(WG, 'i18n', 'strings.js'));
const { ALL: REG, NEW } = require(path.join(WG, 'types/_shared/native/_no-world-1-pages.js')), K = require(path.join(WG, 'types/_shared/native/_no-world-1-kit.js'));
const FACTS = require('./_no-world-1-facts.js'), LES = K.LES;
const args = process.argv.slice(2), opt = (k, d) => { const a = args.find((x) => x.startsWith('--' + k + '=')); return a ? a.slice(k.length + 3) : d; };
const SEEDS = Number(opt('seeds', 400)), SWEEP = Number(opt('sweep', 5)), ONLY = opt('only', '').split(',').filter(Boolean), IDS = Object.keys(REG).filter((x) => !ONLY.length || ONLY.includes(x));
let pass = 0; const fails = [], ok = (c, m) => { if (c) pass++; else fails.push(m); return c; };
const build = (t, lv, s, variant = s) => t.build({ theme: null, difficulty: lv, locale: 'no' }, { rng: makeRng(instanceSeed({ typeId: t.id, theme: null, difficulty: lv, seedEpoch: 1, variant: s })), variant, seedVariant: s });

/* ---------------------------------------------------------------- the order of things, written here a second time (text #picture) */
const SEQ = {
  'G1-974': [['Heng bort jakka. #clothing/jacket', 'Sett opp håret. #no1-sm-haar', 'Ta på forkle. #clothing/apron', 'Vask benken. #no1-sm-benk', 'Vask hendene. #tvatta']],
  'G1-161': [['lite vann #no1-ox2-flaska1', 'litt mer vann #no1-ox2-flaska2', 'mest vann #no1-ox2-flaska3']],
  'G1-628': [['Lag et hull i bunnen. #no1-om-bt1', 'Tre snora gjennom og knyt en knute. #no1-om-bt2', 'Stram snora og snakk. #no1-sx2-burkspant']],
  'G1-955': [['Lag et hull i jorda. #sa1', 'Legg frøene i hullet. #sa2', 'Dekk til med jord. #sa3', 'Høst reddikene. #sa5']],
  'G1-836': [['De krangler om huska. #b1', 'De stopper opp. #b2', 'De snakker sammen. #b3', 'De bytter på å huske. #b6']],
  'G1-767': [['Jeg stopper. #st1', 'Jeg ser til begge sider. #st2', 'Jeg venter til bilen har stoppet. #st3', 'Jeg går rolig over. #st4']],
  'G1-756': [['Nora blir født. #no1-sy6-age-bebe', 'Nora krabber. #no1-sy6-age-quatrepattes', 'Nora lærer å gå. #no1-sy6-age-marche', 'Nora går i barnehagen. #no1-sp-forskola', 'Nora begynner på skolen. #no1-sm-skolestart']],
  'G1-896': [['Det dukker opp noe ekkelt. #sk1', 'Jeg legger ned skjermen. #sk2', 'Jeg går til en voksen. #sk3', 'Vi snakker om det. #sk4']],
  'G1-976': [['Vi spiser frokost. #no1-sm-frokost17', 'Vi går i barnetog. #no1-sm-barnetog', 'Vi spiser is og leker. #no1-sm-is17'], ['Flagget blir heist. #no1-sm-flaggheis', 'Vi går i barnetog. #no1-sm-barnetog', 'Vi spiser is og leker. #no1-sm-is17', 'Flagget blir tatt ned. #no1-sm-flaggned']],
  'G1-776': [['Maria får vite at hun skal få et barn. #jul-angel', 'Maria og Josef reiser til Betlehem. #jul-resan', 'Jesus blir født og ligger i en krybbe. #jul-stall', 'Gjeterne får vite det på marka. #jul-herdar', 'Vismennene følger stjerna. #jul-visemannen']],
  'G1-981': [],
  'G1-982': [['Gjeteren har hundre sauer. #no1-sm-sau1', 'Han ser at én sau er borte. #no1-sm-sau2', 'Han leter til han finner den. #no1-sm-sau3', 'Han går hjem og er glad. #no1-sm-sau4']],
  'G1-983': [['Kamelen gråter i hagen. #no1-sm-kamel1', 'Kamelen blir rolig. #no1-sm-kamelrolig', 'Eieren får høre at han må være god mot den. #no1-sm-kamel2']],
  'G1-984': [['En pil treffer svanen. #no1-sm-svane1', 'Siddhartha finner svanen og steller den. #no1-sm-svane2', 'Guttene spør en klok mann. #no1-sm-svane3', 'Svanen er frisk og flyr. #no1-sm-svane4']],
};
SEQ['G1-981'] = FACTS.NOAH;
/** where a letter must stand: share of the drawing, measured on the picture */
const PLACE = {
  'G1-754': { krona: 0, stammen: 0, 'en grein': 0, 'røttene': 0 },
  'G1-769': { hatten: 0, stilken: 0, skivene: 0, 'trådene i jorda': 0 },
}; Object.assign(PLACE['G1-754'], FACTS.PLACE['G1-754']); Object.assign(PLACE['G1-769'], FACTS.PLACE['G1-769']);
const FUGL = { dompap: 'w:domherre', 'gråspurv': '!graspurv', 'kjøttmeis': 'w:talgoxe', 'blåmeis': 'P:blames', 'skjære': '!skjaere' };
const STED = { butikken: 'affar', kirken: 'kyrkan', biblioteket: 'bibliotek', idrettsplassen: 'idrettsplass', lekeplassen: 'parken' };
/** hours of light on the 21st, from the sun's height (a second formula, apart from the drawing's) */
const LYS = (lat, m) => { const n = 30.4 * m + 21, d = -23.44 * Math.cos(2 * Math.PI * (n + 10) / 365) * Math.PI / 180, p = lat * Math.PI / 180, c = (Math.sin(-0.0145) - Math.sin(p) * Math.sin(d)) / (Math.cos(p) * Math.cos(d)); return c >= 1 ? 0 : c <= -1 ? 24 : 24 * Math.acos(c) / Math.PI; };
const MND = ['januar', 'februar', 'mars', 'april', 'mai', 'juni', 'juli', 'august', 'september', 'oktober', 'november', 'desember'];
/** the partner is a picture without a word: which one */
const PARTNER = { 'kvisten fra gran': 'fichtenzweig', 'kvisten fra furu': 'tallkvist', 'bladet fra bjørk': 'bjorklov', 'bladet fra rogn': 'ronnlov', 'bladet fra lønn': 'no1-oy1-feuilleErable', 'bladet fra eik': 'eichenblatt', lam: 'farm animals/lamb', kalv: 'farm animals/calf', 'føll': 'fol', kylling: 'farm animals/chick', andunge: 'farm animals/duckling', 'måkeunge': 'no1-om-maakeunge', 'bildet til Miriam': 'bibel-skapelsen-2', 'bildet til Bilal': 'no1-om-skaperverk', 'bildet til Anjali': 'no1-om-lotus', 'bildet til Oskar': 'no1-om-smell' };
/** what the child finds out or writes about itself: no answer in the key */
const FRI = /^(eget svar|)$/;
const TALL = { én: 1, to: 2, tre: 3, fire: 4, fem: 5, sju: 7 };

/* ---------------------------------------------------------------- one page */
const norm = (s) => String(s).replace(/[\u00A0\u202f]/g, ' ').replace(/\s+/g, ' ').trim(), low = (s) => norm(s).toLowerCase(), bare = (s) => low(s).replace(/[.,!?]+$/, '');
const PICS = ['data-w1-own', 'data-w1-scene', 'data-swk-scene', 'data-c3-pic', 'data-s1-art', 'data-swk-obj'], ALLPICS = PICS.map((a) => `[${a}]`).join();
function read(html, extra) {
  const $ = cheerio.load(`<div id="c">${html.replace(/<style>[\s\S]*?<\/style>/g, '')}</div><div id="t">${extra}</div>`), tx = (e) => norm($(e).text()), root = $('#c [data-dk]');
  const picOf = (c) => { const e = c.find(ALLPICS).first(); return PICS.map((a) => e.attr(a)).find(Boolean) || ''; };
  /* the words inside a picture (a speech bubble), kept before the drawings go */
  $('#c [data-c3-item]').each((_, e) => { const w = $(e).find('svg text').get().map(tx).filter(Boolean).join(' ¶ '); if (w) $(e).attr('data-i-bildet', w); });
  const big = {}; $('#c [data-w1-big]').each((_, e) => { big[$(e).attr('data-w1-big')] = $(e).html(); });
  const votes = $('#c svg').get().filter((v) => $(v).attr('viewBox') === '0 0 200 44').map((v) => $(v).find('path').length);
  const words = $('#c').clone(); words.find('svg').remove(); words.find('*').append(' '); $('#c svg').remove();
  const items = [], parts = [];
  $('#c [data-w1-part]').each((_, p) => { const h = tx($(p).find('.l2-head').first()), kind = $(p).attr('data-w1-part'), n0 = items.length; const inne = $(p).find('[data-c3-item]'), heads = $(p).find(ALLPICS).get().filter((x) => !inne.get().some((i) => i === x || $.contains(i, x) || $.contains($(i).closest('.l2-card')[0] || i, x))).map((x) => PICS.map((a) => $(x).attr(a)).find(Boolean)); parts.push({ kind, h, heads, right: $(p).find('.l2-card').not('[data-c3-item]').get().map((x) => ({ t: tx(x), pic: picOf($(x)) })) });
    $(p).find('[data-c3-item]').each((__, e) => {
      const id = $(e).attr('data-c3-item'), key = norm($(e).attr('data-c3-key') || ''), opts = $(e).find('.c3-opt').get().map((x) => ({ w: norm($(x).attr('data-c3-opt')), right: $(x).attr('data-c3-right') === '1', el: x }));
      if ($(e).attr('data-c3-multi')) { opts.forEach((o) => { o.pic = picOf($(o.el).closest('.l2-card')); o.q = o.w + (o.pic ? ' #' + o.pic : ''); }); items.push({ kind, h, id, key, multi: true, opts, part: parts.length - 1 }); return; }
      const card = ($(e).closest('.l2-card').length ? $(e).closest('.l2-card') : $(e)).clone(); card.find('.c3-opt').remove(); const pic = picOf(card); card.find('.s1-letter,.c3-letter,.l2-letter').first().remove();
      items.push({ kind, h, id, key, opts, pic, ord: $(e).attr('data-i-bildet') || '', t: tx(card), q: (tx(card) + (pic ? ' #' + pic : '')).trim(), part: parts.length - 1 }); }); void n0; });
  const T = {}; let lab = ''; $('#t [data-c3-teacherpage]').children().each((_, e) => { if ($(e).attr('data-c3-teacherlabel')) { lab = tx(e); T[lab] = ''; } else if (lab) T[lab] += (T[lab] ? '\n' : '') + $(e).text().replace(/\u00A0/g, ' '); });
  return { $, tx, root, big, votes, items, parts, T, id: String(root.attr('data-dk') || '').replace('c3-s1-noso-w1-no-', '').toUpperCase(), lv: Number(root.attr('data-c3-level')), child: norm(words.text()), teacher: norm(Object.entries(T).map((x) => x.join(' ¶ ')).join(' ¶ ')) };
}
const texts = (svg) => [...String(svg || '').matchAll(/<text[^>]*?x="(-?[\d.]+)"[^>]*?y="(-?[\d.]+)"[^>]*>([^<]*)</g)].map((m) => ({ x: +m[1], y: +m[2], t: norm(m[3]) }));
/** where a picture of the batch stands in a big drawing: the shift before its own markup */
function hvor(svg, name) {
  const inner = name === 'parken' ? K.PT.SC.parken() : (K.ME.OWN[name] || K.ART.OWN[name])(), s = cheerio.load(`<svg>${inner}</svg>`, null, false)('svg').html(), i = svg.indexOf(s); if (i < 0) return null; const f = svg.slice(0, i);
  if (name === 'parken') { const m = [...f.matchAll(/<svg x="(-?[\d.]+)" y="(-?[\d.]+)" width="92"/g)].pop(); return m && { x: +m[1] + 46, y: +m[2] + 35 }; }
  const m = [...f.matchAll(/translate\((-?[\d.]+)[ ,](-?[\d.]+)\) scale\(([\d.]+)\)/g)].pop(); return m && { x: +m[1] + 50 * m[3], y: +m[2] + 50 * m[3] };
}
/** the answer that the drawing gives; undefined = nothing to work out, the facts decide */
function calcul(p, it) {
  const { id, big } = p, q = it.t || '';
  if (id === 'G1-162' && it.kind === 'ask') {
    const t = texts(big.grader), G = t.filter((x) => /°$/.test(x.t)).map((x) => parseInt(x.t.replace('−', '-'), 10)), M = t.filter((x) => MND.includes(x.t)).map((x) => x.t), y = [...big.grader.matchAll(/<rect x="[\d.]+" y="(-?[\d.]+)" width="9"/g)].map((m) => +m[1]);
    if (G.length !== 4 || M.length !== 4 || y.length !== 4) return '?'; if (G.some((g, i) => Math.abs(118 - (g + 10) * 3.2 - y[i]) > 0.2)) return 'the red column and the number differ';
    if (/kuldegrader/.test(q)) { const L = it.opts.map((o) => o.w).filter((w) => G[M.indexOf(w)] < 0); return L.length === 1 ? L[0] : `${L.length} months below zero`; } const v = /kaldest/.test(q) ? Math.min(...G) : Math.max(...G); return G.filter((g) => g === v).length === 1 ? M[G.indexOf(v)] : 'two months'; }
  if (id === 'G1-637' && /kortest|lengst/.test(q)) {
    const L = texts(big.striper).filter((x) => MND.includes(x.t)), H = texts(big.striper).filter((x) => /timer$/.test(x.t)).map((x) => parseInt(x.t, 10)); if (L.length !== H.length || L.length < 3) return '?';
    for (let i = 0; i < L.length; i++) if (Math.abs(LYS(59.91, MND.indexOf(L[i].t)) - H[i]) > 1) return `${L[i].t} has not ${H[i]} hours of light in Oslo`; const v = /kortest/.test(q) ? Math.min(...H) : Math.max(...H); return H.filter((h) => h === v).length === 1 ? L[H.indexOf(v)].t : 'two months'; }
  if (id === 'G1-773' && it.kind === 'art') return String(p.votes[Number(it.id.slice(1)) - 1]);
  if (id === 'G1-773' && it.kind === 'ask') { const L = p.items.filter((x) => x.kind === 'art'), v = /flest/.test(q) ? Math.max(...p.votes) : Math.min(...p.votes); return p.votes.filter((x) => x === v).length === 1 ? L[p.votes.indexOf(v)].t : 'as many'; }
  if (id === 'G1-957' && it.kind === 'letters') return String((big.fuglebrett.match(new RegExp(`data-fugl="${FUGL[q]}"`, 'g')) || []).length);
  if (id === 'G1-656' && it.kind === 'ask') {
    const t = texts(big.postkort).map((x) => x.t), all = t.join(' ¶ '), fra = (all.match(/Hilsen (\S+)/) || [])[1]; if (/år/.test(q)) return t.find((x) => /^1[89]\d\d$/.test(x)); if (/skrev/.test(q)) return fra;
    const L = it.opts.map((o) => o.w).filter((w) => low(all).includes(low(w))); return L.length === 1 ? L[0] : `${L.length} answers on the card`; }
  if (id === 'G1-777' && (it.kind === 'letters' || (it.kind === 'ask' && !/krysser/.test(q)))) {
    const svg = big.skolevei, nr = texts(svg).filter((x) => /^[1-4]$/.test(x.t)), hjem = texts(svg).find((x) => x.t === 'hjem'), P = {}; for (const [n, k] of Object.entries(STED)) { const w = hvor(svg, k); if (w) P[n] = w; } const sk = texts(svg).find((x) => x.t === 'SKOLE'), G = [...svg.matchAll(/translate\((-?[\d.]+)[ ,](-?[\d.]+)\) scale\(0\.92\)/g)].pop(); if (!sk || !G || !hjem || Object.keys(P).length !== 3) return '?';
    P.skolen = { x: +G[1] + 32, y: +G[2] - 28 }; if (it.kind === 'letters') { const w = P[q]; if (!w) return '?'; const s = nr.map((n) => [n.t, Math.hypot(n.x - w.x, n.y - w.y)]).sort((a, b) => a[1] - b[1]); return s[0][1] < 75 && s[1][1] > s[0][1] + 20 ? s[0][0] : '?'; }
    const vei = svg.match(/M([\d.]+),206 L\1,186 L([\d.]+),186 L\2,206/), a = +vei[1], b = +vei[2]; if (Math.abs(a - hjem.x) > 20 || Math.abs(b - P.skolen.x) > 40) return 'the line does not go from home to school'; const paa = Object.entries(P).filter(([n, w]) => n !== 'skolen' && w.y > 160 && (w.x - a) * (w.x - b) < 0).sort((m, n) => Math.abs(m[1].x - a) - Math.abs(n[1].x - a)).map((x) => x[0]), ikke = Object.keys(P).filter((n) => n !== 'skolen' && !paa.includes(n)); return /ikke forbi/.test(q) ? (ikke.length === 1 ? ikke[0] : '?') : paa[0]; }
  return undefined;
}

/** wordings that the author's own reading and the sister batches' reviews took out */
const RETIRE = [/Jeg har slått meg/, /hører? en lydbok|høre lydbok/, /Vi maler på benken/, /når sola har gått ned/, /\bpung\b/i, /papp og kartong \?/, /\b[Ee]i (?!lita?\b)[a-zæøå]{3,}/, /\b(en|over|på) bro\b/, /minnestein/i, /andunge/, /Hva tåler alle i klassen/, /De ler av henne/, /\bRøde Kors\b/, /Siddharta\b|Siddarta/, /skiller Gud lyset/];
const STOP = new Set(['dans', 'eller', 'ikke', 'alle', 'barn', 'barnet', 'skolen', 'noen', 'over', 'under', 'etter', 'være', 'blir']);
const gros = (s) => (low(s).replace(/#.*/, '').match(/[a-zæøåé]{4,}/g) || []).filter((w) => !STOP.has(w)).map((w) => w.replace(/(ene|en|et|er|a|e)$/, ''));
/* the line under the title names every kind of thing the page asks for */
const ORD = { match: /[Tt]rekk/, draw: /[Tt]egn|[Ff]yll/, tf: /[Kk]ryss/, ask: /[Kk]ryss/, sort: /[Kk]ryss/, pick: /[Kk]ryss/, check: /[Kk]ryss/, choose: /[Kk]ryss|[Vv]elg/, write: /[Ss]kriv|[Ff]ortell|[Ll]ag/, fill: /[Ss]kriv/, letters: /[Ss]kriv/, order: /[Ss]kriv/, steps: /[Ss]kriv/ }, DEL = [['[Tt]rekk strek', ['match']], ['[Kk]ryss av', ['tf', 'ask', 'sort', 'pick', 'check', 'choose', 'ark']], ['Skriv 1', ['order', 'steps']]];
const linje = (ins, kinds) => kinds.filter((k) => ORD[k] && !ORD[k].test(ins)).map((k) => 'no word for ' + k).concat(DEL.filter(([r, L]) => new RegExp(r).test(ins) && !kinds.some((k) => L.includes(k))).map(([r]) => 'no part for ' + r));

function faults(html, extra) {
  const p = read(html, extra), f = new Set(), bad = (m) => f.add(m), id = p.id, $ = p.$, all = p.child + ' ¶ ' + p.teacher, facit = p.T.Fasit || '', flat = norm(facit), T = FACTS.FACTS[id] || {};
  if (!REG[id] || !p.lv) { bad('no page'); return { f: [...f], p }; }
  const hole = /undefined|NaN|\[object|\bnull\b|»»|««|\s,|\.\.(?!\.)|\$\{| \.(?!\.)/; if (hole.test(all)) bad('the text has a hole: ' + (all.match(new RegExp('.{0,20}(' + hole.source + ').{0,20}')) || [''])[0]);
  if (/[\u{1F000}-\u{1FFFF}\u2705\u274C]/u.test(all)) bad('an emoji'); if (/www\.|https?:|\.com\b/.test(all)) bad('a web address');
  if (/[äöÄÖ]|\b(och|inte|är|Facit|eleven får|sig)\b/.test(all)) bad('a Swedish word: ' + all.match(/.{0,12}([äöÄÖ]|\b(och|inte|är|Facit|sig)\b).{0,12}/)[0]); if (/\b(af|efter|uge|mælk|hvad|ikkje|eg|kva)\b/.test(all)) bad('a Danish word or nynorsk');
  for (const re of RETIRE) if (re.test(all)) bad('a wording that the review took out: ' + all.match(re)[0]);
  if (/recht-gesundheit|red-?cross|roedekors/i.test(html)) bad('the red cross, a protected emblem');
  if (/samisk side|\bsame(r|ne|ne?s)\b|\blavvo\b|\bjoik/i.test(p.child)) bad('Sami content that a Sami reader has not read');
  for (const l of ['Slik gjør dere', 'Godt å vite']) if (!(p.T[l] || '').trim()) bad('the page for the teacher is not whole: ' + l);
  const N = REG[id].ins[p.lv - 1]; linje(N, p.parts.map((x) => x.kind)).forEach((x) => bad('the line under the title: ' + x));
  const keyed = p.items.filter((it) => !FRI.test(it.key)); if (keyed.length && !facit) bad('no key');
  if (/[.!?][:,;](?!\))|[.] –/.test(facit)) bad('two marks beside each other in the key: ' + facit.match(/.{0,20}([.!?][:,;]|[.] –)/)[0]);
  if (p.big.rusk) { const L = [...p.big.rusk.matchAll(/data-rusk="([^"]+)"/g)].map((m) => m[1]), n = TALL[(p.child.match(/Finn (fem|sju) ting/) || [])[1]]; if (L.length !== n || new Set(L).size !== n) bad(`${L.length} things lie on the ground, the heading says ${n}`); L.forEach((x) => { if (!low(flat).includes(low(x))) bad('the key does not name ' + x); }); }
  if (id === 'G1-637' && p.lv > 1) for (const m of flat.matchAll(/(?:(Oslo|Tromsø) i )?(januar|februar|mars|april|mai|juni|juli|august|september|oktober|november|desember):? (\d+) ruter/g)) if (Math.abs(LYS(m[1] === 'Tromsø' ? 69.65 : 59.91, MND.indexOf(m[2])) - m[3]) > 1) bad(`the hours of light are not right: ${m[0]}`);
  /* the rules of the review of 2026-12-22: no answer in a caption, in a speech bubble or over a column; the tasks can be read aloud */
  if (!(p.T['Slik gjør dere'] || '').includes(LES)) bad('the page for the teacher does not say that the tasks are read aloud');
  const caps = p.items.filter((x) => ['order', 'steps'].includes(x.kind)).map((x) => x.t), holds = (cap, s) => { const g = gros(s), c = gros(cap); return g.length ? g.every((w) => c.includes(w)) : new RegExp('(^|[^a-zæøå])' + bare(s).replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '($|[^a-zæøå])').test(low(cap)); };
  for (const it of p.items) if (!it.multi && (it.kind === 'ask' || (it.kind === 'tf' && it.opts[0] && it.opts[0].right && gros(it.t).length > 1))) for (const cap of caps) if (holds(cap, it.kind === 'ask' ? it.key : it.t) && !(it.kind === 'ask' && it.opts.some((o) => !o.right && holds(cap, o.w)))) bad(`the answer stands under a picture on the page: ${it.t} – ${cap}`);
  p.parts.forEach((x, i) => { if (x.kind === 'sort') p.items.filter((it) => it.part === i && it.pic && x.heads.includes(it.pic)).forEach((it) => bad('the picture over the column lies in a row: ' + it.q)); });
  for (const it of p.items) if (it.ord && !it.multi && ['match', 'ask', 'fill', 'sort'].includes(it.kind) && holds(it.ord, it.key)) bad(`the picture says the answer: ${it.q} ${it.key}`);
  const nums = {}, inKey = (w) => { if (w && !low(flat).includes(bare(w))) bad('the key does not name ' + w); };
  for (const it of p.items) {
    const R = it.opts.filter((o) => o.right).map((o) => o.w), F1 = T[it.kind + '|' + it.h] || {};
    if (new Set(it.opts.map((o) => o.w)).size !== it.opts.length) bad('an answer twice: ' + (it.q || it.h));
    if (it.multi) {
      it.opts.forEach((o, i) => { if ((it.key[i] === '1') !== o.right) bad('the marks and the boxes differ: ' + o.w); const t = id === 'G1-977' ? (/^fl[A-Z]/.test(o.pic) ? o.pic === 'flNorge' : null) : F1[o.q] === undefined ? null : F1[o.q] === 'ja'; if (t === null) bad('no fact for: ' + it.h + ' ' + o.q); else if (t !== o.right) bad(`wrong: ${o.w} is ${t ? 'right' : 'not right'}`); if (o.right) inKey(o.w); });
      if (R.length < 1) bad('nothing is right'); if (/ett bilde|Hvilket flagg/.test(it.h) && R.length !== 1) bad(`${R.length} right, the heading asks for one`); continue;
    }
    if (it.opts.length) { if (R.length !== 1) bad(`${R.length} right answers: ${it.q}`); else if (it.key !== R[0]) bad(`the stamp says ${it.key}, the box ${R[0]}: ${it.q}`); }
    if (['order', 'steps'].includes(it.kind)) { (nums[it.part] = nums[it.part] || []).push([Number(it.key), it.q, it.t]); continue; }
    if ((it.kind === 'letters' || (it.kind === 'fill' && /^[A-D]$/.test(it.t))) && PLACE[id]) {
      const L = it.kind === 'letters' ? it.key : it.t, nom = it.kind === 'letters' ? it.t : Object.keys(PLACE[id]).find((n) => n.replace(/^en /, '').split(' ')[0] === it.key), P = PLACE[id][nom], c = texts(p.big.traer || p.big.sopp).filter((x) => x.t === L);
      if (!P) bad('no place known for: ' + it.key); else if (c.length !== 1) bad(`the letter ${L} stands ${c.length} times in the picture`); else if (Math.hypot(c[0].x - P[0], c[0].y - P[1]) > 9) bad(`${nom} is not at ${L}`); if (!new RegExp('(^|[ .:])' + L + '\\b').test(flat)) bad('the key does not give the letter of ' + nom); continue; }
    if (FRI.test(it.key)) continue;
    if (it.kind === 'match') {
      const r = p.parts[it.part].right, g = gros(it.key), l = gros(it.t).filter((w) => g.includes(w)); if (/^(Han|Hun|Den|Det|De) /.test(it.key)) bad('the pronoun gives the partner: ' + it.key); if (l.length && !/^(bildet|ansiktet)/.test(it.key) && r.some((x) => x.t)) bad(`the label holds the answer: ${it.t} – ${it.key}`);
      if (PARTNER[it.key] && r.every((x) => !x.t)) { const i = r.findIndex((x) => x.pic === PARTNER[it.key]), navn = it.t.split(':')[0]; if (i < 0) bad(`the picture of ${it.key} is not on the right`); else if (!low(flat).includes(low(navn) + ' – bilde ' + (i + 1))) bad(`the key does not name the picture of ${navn}`); } else if (!/^(bildet|ansiktet)/.test(it.key)) { const n = r.filter((x) => bare(x.t) === bare(it.key)).length; if (n !== 1) bad(`the partner of ${it.q} stands ${n} times on the right: ${it.key}`); } }
    const c = calcul(p, it);
    if (c !== undefined) { if (c !== it.key) bad(`the drawing says ${c}: ${it.h} ${it.q} ${it.key}`); inKey(it.key); continue; }
    const fact = F1[it.q]; if (fact === undefined) { bad(`no fact for: ${it.kind} ${it.h} ${it.q}`); continue; }
    const [a, w = ''] = fact.split('~'), W = w.split('/'); const A = a.split('|'); if (!A.includes(it.key)) bad(`wrong: ${it.q} is ${a}, not ${it.key}`);
    if (it.kind === 'ask') { it.opts.forEach((o) => { if (!A.includes(o.w) && !W.includes(o.w)) bad(`an answer nobody has read: ${it.q} ${o.w}`); }); if (it.opts.filter((o) => A.includes(o.w)).length > 1) bad('two right answers: ' + it.q); }
    if (['ask', 'fill', 'letters'].includes(it.kind)) inKey(it.key); if (it.kind === 'sort' && !low(flat).includes(bare(it.t))) { const g = p.items.filter((x) => x.part === it.part), b = 'abcdefgh'[g.indexOf(it)]; if (!new RegExp(it.key.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ': (?:[a-h], )*' + b + '\\b').test(flat)) bad('the key does not name ' + it.t); } if (it.kind === 'match' && !/^bildet/.test(it.key) && !(PARTNER[it.key] && p.parts[it.part].right.every((x) => !x.t)) && !low(flat).includes(bare(it.key))) bad('the key does not name ' + it.key);
  }
  for (const n of Object.values(nums)) { const s = n.slice().sort((x, y) => x[0] - y[0]); if (s.some((x, i) => x[0] !== i + 1)) bad('the numbers are not 1 to ' + s.length);
    if (!(SEQ[id] || []).some((S) => { const at = s.map((x) => S.indexOf(x[1])); return at.every((x, i) => x >= 0 && (!i || x > at[i - 1])); })) bad('the steps are out of order: ' + s.map((x) => x[1]).join(' > '));
    if (n.every((x, i) => x[0] === i + 1)) bad('the steps already stand in the right order'); s.forEach((x) => { if (!new RegExp('(^|[·.,] )' + x[0] + ' \\S').test(flat)) bad('the key does not name number ' + x[0]); }); }
  return { f: [...f], p };
}
/** the order of the two answers of every task with two choices and three rows or more */
const orden = (p) => p.parts.map((x, i) => p.items.filter((it) => it.part === i && !it.multi && it.opts.length === 2 && it.kind !== 'ask').map((it) => it.opts.findIndex((o) => o.right)).join('')).filter((s) => s.length > 2);
/** five copies: five orders; the 15 sheets: none more than twice from four rows on (three times where a page has two such tasks) */
function ordenFeil(L) { const f = [], all = {}, most = Math.max(0, ...L.map((five) => five[0].filter((x) => x.length > 3).length)); L.forEach((five, l) => { for (let k = 0; k < five[0].length; k++) { const o = five.map((x) => x[k]); if (new Set(o).size !== o.length) f.push(`level ${l + 1}: two copies with the same order of the two answers: ${o.join(' ')}`); o.forEach((x) => { if (x.length > 3) { all[x] = (all[x] || new Set()).add(l + '-' + five.findIndex((q) => q[k] === x)); } }); } }); for (const [x, s] of Object.entries(all)) if (s.size > Math.max(2, most + 1)) f.push(`the order ${x} stands on ${s.size} of the 15 sheets`); return f; }
const places = (p) => p.items.map((it) => (it.multi ? it.key : it.opts.length ? it.opts.findIndex((o) => o.right) : ['order', 'steps', 'letters', 'art'].includes(it.kind) ? it.key : it.q)).join('|');
/** true when the title names every step, one after the other */
const ordreDans = (dans, mots) => { let a = -1; return mots.length > 1 && mots.every((m) => { const i = dans.findIndex((w, k) => k > a && m.includes(w)); if (i < 0) return false; a = i; return true; }); }, tri = (s) => (low(s).replace(/#.*/, '').match(/[a-zæøå]{3,}/g) || []).map((w) => w.slice(0, 4));

(async () => {
  const t0 = Date.now(), types = {}, no = require(path.join(WG, 'i18n/strings.no.json')), titles = {}, pend = args.includes('--before-put');
  for (const x of Object.values(no.types || no)) if (x && x.title) titles[x.title] = (titles[x.title] || 0) + 1;
  const kinds = {};
  for (const id of IDS) {
    let t; try { t = loadType(id); } catch (e) { ok(false, `${id} does not load: ${e.message}`); continue; } types[id] = t; const g = REG[id];
    ok(g.title.length <= 70 && !/\|/.test(K.brk(g.title)), `${id} title: ${g.title}`); ok(new Set(g.ins).size === 3 && g.ins.every((x) => x.length <= 80), `${id} level instructions`); ok(g.but.length >= 30 && g.but.length <= 95, `${id} skill sentence ${g.but.length}`);
    if (!pend) { const S = resolveStrings(id, 'no', t), ins = [1, 2, 3].map((l) => withLevelInstruction(S, id, l, 'no')); ok(norm(S.title) === norm(K.ty(g.title)), `${id} title in the strings: ${S.title}`); ok(titles[S.title] === 1, `${id} title used ${titles[S.title]} times`); ok(ins.map((x) => norm(x.instruction)).join() === g.ins.map((x) => norm(K.ty(x))).join(), `${id} level instructions in the strings`); ok(!ins.some((x) => /\|/.test(x.printTitle || '')), `${id}: a bar in the title`); }
    for (const L of SEQ[id] || []) if (ordreDans(tri(g.title), L.map(tri))) ok(false, `${id}: the title prints the order asked for`);
    if (NEW[id]) { let threw = false; try { t.build({ difficulty: 1, locale: 'de' }, { rng: makeRng('1') }); } catch (e) { threw = true; } ok(threw && t.onlyLocales.includes('no'), `${id} prints another language`); }
  } void kinds;
  /* the longest answer is not the right one more often than chance allows */
  { let n = 0, L = 0; for (const G of Object.values(FACTS.FACTS)) for (const [k, T] of Object.entries(G)) if (/^ask/.test(k)) for (const v of Object.values(T)) { const [a, w = ''] = v.split('~'); if (a.includes('|') || !w) continue; n++; if (a.length > Math.max(...w.split('/').map((x) => x.length)) + 4) L++; } ok(L / n < 0.42, `the right answer is clearly the longest in ${L} of ${n} questions`); }
  let pages = 0; const clean = {}, to2 = {};
  for (const id of IDS) for (const lv of [1, 2, 3]) {
    if (!types[id]) continue; const seen = {}, pos = {}, sigs = [], at = []; let yes = 0, tfs = 0;
    for (let s = 1; s <= SEEDS; s++) {
      let b; try { b = build(types[id], lv, s); } catch (e) { seen['throws: ' + e.message] = s; continue; }
      if (s < 6) { const w = build(types[id], lv, s, s + 5 * lv); if (w.bodyHtml !== b.bodyHtml || w.extraPages[0].bodyHtml !== b.extraPages[0].bodyHtml) seen['the wave numbers its copies through the levels and gets another page'] = s; }
      pages++; const { f, p } = faults(b.bodyHtml, b.extraPages[0].bodyHtml); f.forEach((x) => { seen[x] = seen[x] || s; }); if (s === 1) clean[id + '|' + lv] = b;
      if (s < 6) { sigs.push(b.bodyHtml + b.extraPages[0].bodyHtml); at.push(places(p)); ((to2[id] = to2[id] || [])[lv - 1] = to2[id][lv - 1] || []).push(orden(p)); }
      p.items.forEach((it) => { if (it.multi || !it.opts.length || it.kind === 'sort') return; const k = it.opts.length, i = it.opts.findIndex((o) => o.right); if (it.kind === 'tf') { tfs++; if (i === 0) yes++; } else (pos[k] = pos[k] || Array(k).fill(0))[i]++; });
    }
    ok(!Object.keys(seen).length, `${id} level ${lv}: ` + Object.entries(seen).slice(0, 4).map(([k, s]) => `${k} (seed ${s})`).join('; '));
    ok(new Set(sigs).size === sigs.length, `${id} level ${lv}: copies 1 to 5 repeat a page`); if (at[0]) { ok(at[0] !== at[1], `${id} level ${lv}: copies 1 and 2 have the same answer places`); ok(at[2] !== at[3], `${id} level ${lv}: copies 3 and 4 have the same answer places`); }
    if (SEEDS >= 200) { for (const [k, a] of Object.entries(pos)) { const n = a.reduce((x, y) => x + y, 0); if (n >= 200) ok(a.every((x) => Math.abs(x / n - 1 / k) < 0.11), `${id} level ${lv}: the right answer sits ${a.map((x) => Math.round(100 * x / n)).join('/')} %`); } if (tfs >= 200) ok(Math.abs(yes / tfs - 0.5) < 0.11, `${id} level ${lv}: ${Math.round(100 * yes / tfs)} % are true`); }
  }
  if (SEEDS >= 5) for (const id of Object.keys(to2)) { const o = ordenFeil(to2[id].filter((x) => x && x.length === 5)); ok(!o.length, `${id}: ${o.slice(0, 3).join('; ')}`); }
  /* render */
  const HEAD = (title, poison) => { const nb = (t) => t.replace(/[\s\u00A0\u200B\u00AD]+/g, ' ').trim(), els = [...document.querySelectorAll('body *')].filter((e) => nb(e.textContent) === nb(title) && e.getClientRects().length), h = els[els.length - 1]; if (!h) return 'no heading on the page'; if (poison) h.textContent = poison; const W = document.createTreeWalker(h, NodeFilter.SHOW_TEXT); let t; while ((t = W.nextNode())) for (const m of t.data.matchAll(/[^\s\u00A0\u200B]+/g)) { const g = document.createRange(); g.setStart(t, m.index); g.setEnd(t, m.index + m[0].length); if (new Set([...g.getClientRects()].map((q) => Math.round(q.top / 6))).size > 1) return 'the heading breaks inside the word ' + m[0]; } return ''; };
  let shots = 0; if (!args.includes('--no-render')) {
    const puppeteer = require('puppeteer'), fs = require('fs'), { renderInstance } = require(path.join(WG, 'render', 'render-instance.js')), OUT = fs.mkdtempSync(path.join(require('os').tmpdir(), 'now1-')), browser = await puppeteer.launch({ headless: 'new' }), page = await browser.newPage();
    try { for (const id of IDS) for (const lv of [1, 2, 3]) for (let s = 1; s <= SWEEP; s++) { const g = REG[id], ti = K.ty(g.title), pt = K.brk(g.title); try {
      const r = await renderInstance({ type: types[id], theme: null, difficulty: lv, locale: 'no', strings: { title: ti, instruction: K.ty(g.ins[lv - 1]), ...(pt !== ti ? { printTitle: pt } : {}), source: 'locale' }, variant: s, page, outDir: OUT, baseName: 'x' }); shots++;
      const bad = [].concat(r.qa.lints || [], r.qa.verify || [], (await page.evaluate(HEAD, ti)) || []); if (shots === 1 && !args.includes('--no-poison')) { const z = await page.evaluate(HEAD, ti, 'naturen\u00A0gjennom\u00A0hele\u00A0det\u00A0lange\u00A0skoleåret\u00A0og\u00A0sommerferien\u00A0ogs\u00A0'); ok(/breaks/.test(z || ''), `poison: a heading that breaks inside a word is not found (${z})`); }
      if (bad.length) console.error(`  ${id} level ${lv} copy ${s}: ${JSON.stringify(bad).slice(0, 220)}`);
      ok(!bad.length, `${id} level ${lv} copy ${s}: ${JSON.stringify(bad).slice(0, 220)}`); } catch (e) { ok(false, `${id} level ${lv} copy ${s}: ${e.message.slice(0, 220)}`); } } } finally { await browser.close(); fs.rmSync(OUT, { recursive: true, force: true }); }
  }
  /* poison */
  let poisons = 0; if (!args.includes('--no-poison') && !ONLY.length) {
    const first = (id, lv, fn, want, extraFn) => { const b = clean[id + '|' + lv]; if (!b) return ok(false, `poison ${id}: no page`); const e = b.extraPages[0].bodyHtml, c = faults(b.bodyHtml, e).f, h = fn ? fn(b.bodyHtml) : b.bodyHtml, x = extraFn ? extraFn(e) : e, d = faults(h, x).f; poisons++; ok(!c.length, `poison ${id}: the clean page fails: ${c[0]}`); return ok((h !== b.bodyHtml || x !== e) && d.some((q) => want.test(q)), `poison ${id} level ${lv} ${want}: not found (${String(fn).slice(0, 60)} ${d.slice(0, 2).join('; ')}${h === b.bodyHtml && x === e ? 'nothing changed' : ''})`); };
    /** a true sentence of the page, or the answer of its first question */
    const p0 = (id, lv, kind = 'tf') => { const x = faults(clean[id + '|' + lv].bodyHtml, clean[id + '|' + lv].extraPages[0].bodyHtml).p.items.find((q) => q.kind === kind && (kind === 'ask' || q.opts[0].right)); return kind === 'ask' ? x.key : x.t; };
    const find = (id, re) => [1, 2, 3].find((l) => clean[id + '|' + l] && re.test(clean[id + '|' + l].bodyHtml)) || 1;
    const swap = (re) => (h) => { const k = [...h.matchAll(re)]; const set = (x, w) => x.replace(/data-c3-key="[^"]*"/, `data-c3-key="${w}"`); return k.length > 1 ? h.replace(k[0][0], '\u0001').replace(k[1][0], set(k[1][0], k[0][1])).replace('\u0001', set(k[0][0], k[1][1])) : h; };
    const part = (kind, fn) => (h) => { const i = h.indexOf(`data-w1-part="${kind}"`); if (i < 0) return h; const j = h.indexOf('data-w1-part="', i + 20); return h.slice(0, i) + fn(j < 0 ? h.slice(i) : h.slice(i, j)) + (j < 0 ? '' : h.slice(j)); };
    const KEY = (k) => part(k, swap(/data-c3-item="[^"]*" data-c3-key="([^"]+)"/g));
    /** the first question of a part: another box is the right one, in the stamp and in the marks */
    const TURN = (k) => part(k, (h) => { const m = h.match(/data-c3-item="[^"]*" data-c3-key="([^"]+)"[\s\S]*?(?=data-c3-item="|$)/); if (!m) return h; const o = [...m[0].matchAll(/data-c3-opt="([^"]+)"/g)].map((x) => x[1]).find((w) => w !== m[1]); return h.replace(m[0], m[0].replace(`data-c3-key="${m[1]}"`, `data-c3-key="${o}"`).replace(/data-c3-opt="([^"]+)" data-c3-right="\d"/g, (_, w) => `data-c3-opt="${w}" data-c3-right="${w === o ? 1 : 0}"`)); });
    const MARK = (k) => part(k, (h) => h.replace('data-c3-right="1"', 'data-c3-right="0"')), plus = (s) => (h) => h.replace(/<\/div>/, ' ' + s + '</div>'), key = (fn) => (e) => { const i = e.indexOf('>Fasit<'); return i < 0 ? e : e.slice(0, i + 7) + fn(e.slice(i + 7)); };
    for (const id of Object.keys(SEQ)) { const lv = find(id, /data-w1-part="(order|steps)"/), k = /data-w1-part="order"/.test(clean[id + '|' + lv].bodyHtml) ? 'order' : 'steps'; first(id, lv, KEY(k), /out of order/); }
    for (const id of ['G1-754', 'G1-769']) { first(id, 1, KEY('letters'), /is not at/); first(id, 3, KEY('fill'), /is not at/); }
    for (const id of IDS) for (const k of ['tf', 'ask', 'sort']) { const lv = [1, 2, 3].find((l) => new RegExp(`data-w1-part="${k}"`).test(clean[id + '|' + l].bodyHtml)); if (lv && !(id === 'G1-162' && k === 'ask')) first(id, lv, TURN(k), /wrong:|the drawing says/); }
    for (const id of IDS) for (const k of ['match', 'fill']) { const lv = [1, 2, 3].find((l) => new RegExp(`data-w1-part="${k}"[\\s\\S]*?data-c3-key="(?!eget svar)[^"]`).test(clean[id + '|' + l].bodyHtml)); if (lv && !PLACE[id] && !/data-w1-part="fill"(?:(?!data-w1-part)[\s\S])*data-c3-key="(eget svar)?"/.test(k === 'fill' ? clean[id + '|' + lv].bodyHtml : '')) first(id, lv, KEY(k), /wrong:/); }
    for (const id of IDS) { const lv = [1, 2, 3].find((l) => /data-w1-part="pick"/.test(clean[id + '|' + l].bodyHtml)); if (lv) first(id, lv, MARK('pick'), /marks and the boxes|wrong:/); }
    first('G1-162', 2, TURN('ask'), /the drawing says/); first('G1-162', 2, (h) => h.replace(/(<rect x="[\d.]+" y=")(-?[\d.]+)(?=" width="9")/, (z, a, y) => a + (+y - 20)), /red column/); first('G1-162', 3, (h) => h.replace(/>−?\d+°</g, '>5°<'), /red column|two months/);
    first('G1-637', 1, TURN('ask'), /the drawing says/); first('G1-637', 1, (h) => h.replace(/>(\d+) timer</, (z, n) => `>${+n + 4} timer<`), /has not/); first('G1-637', 2, null, /hours of light/, key((e) => e.replace(/(\d+) ruter/, '1 ruter')));
    first('G1-773', 1, KEY('art'), /the drawing says/); first('G1-957', 1, KEY('letters'), /the drawing says/); first('G1-957', 2, (h) => h.replace(/data-fugl="[^"]+"/, 'data-fugl="x"'), /the drawing says/);
    first('G1-656', 2, TURN('ask'), /the drawing says/); first('G1-777', 1, KEY('letters'), /the drawing says/); first('G1-777', 2, TURN('ask'), /the drawing says|wrong:/);
    first('G1-777', 2, (h) => h.replace(/M([\d.]+),206 L\1,186 L([\d.]+),186 L\2,206/g, (z, a, b) => `M${b},206 L${b},186 L${a},186 L${a},206`), /line does not go/);
    first('G1-661', 1, (h) => h.replace(/data-rusk="[^"]+"/, 'data-x="1"'), /lie on the ground/); first('G1-661', 1, null, /does not name/, key((e) => e.replace(/>[^<]+</, '>1. 2<')));
    first('G1-977', 1, (h) => h.replace('data-w1-own="flNorge"', 'data-w1-own="flDanmark"'), /wrong:/); first('G1-771', 1, KEY('letters'), /wrong:/);
    first('G1-834', 2, part('ask', (h) => h.replace(/data-c3-opt="([^"]+)" data-c3-right="0"/, 'data-c3-opt="å telle til tusen" data-c3-right="0"')), /nobody has read/);
    first('G1-834', 2, part('ask', (h) => { const o = [...h.matchAll(/data-c3-opt="([^"]+)"/g)].map((m) => m[1]); return h.replace(`data-c3-opt="${o[1]}"`, `data-c3-opt="${o[0]}"`); }), /an answer twice/);
    first('G1-764', 1, part('match', (h) => h.replace(/data-c3-item="([^"]+)" data-c3-key="[^"]+"/, 'data-c3-item="$1" data-c3-key="Den har en kongle"')), /pronoun gives/); first('G2-687', 1, part('match', (h) => h.replace(/data-c3-item="([^"]+)" data-c3-key="[^"]+"/, 'data-c3-item="$1" data-c3-key="fisker, bonde, sykepleier, snekker, frisør, bussjåfør"')), /label holds/);
    first('G1-969', 2, plus('en undefined ting'), /hole/); first('G1-969', 2, plus('\u{1F600}'), /emoji/); first('G1-969', 2, plus('www.skole.no'), /web address/); first('G1-969', 2, plus('Jag är inte'), /Swedish/); first('G1-969', 2, plus('Hvad gør vi efter'), /Danish/);
    first('G1-969', 2, plus('<i data-c3-pic="recht-gesundheit"></i>'), /red cross/); first('G1-969', 2, plus('Samene bor i lavvo.'), /Sami/);
    for (const s of ['Jeg har slått meg.', 'Vi hører en lydbok.', 'Vi maler på benken.', 'spiser når sola har gått ned', 'en pung', 'ei bok', 'en bro', 'en minnestein', 'andunge', 'Hva tåler alle i klassen?', 'De ler av henne.', 'Røde Kors', 'Siddharta', 'skiller Gud lyset']) first('G1-969', 2, plus(s), /review took out/);
    first('G1-969', 2, null, /not whole/, (e) => e.replace(/(>Slik gjør dere<\/div><div[^>]*>)[^<]*</, '$1<')); first('G1-969', 2, null, /no key|does not name/, key((e) => e.replace(/>[^<]+</, '><'))); first('G1-969', 2, null, /two marks/, key((e) => e.replace(/1\. /, '1. slutt., ')));
    first('G1-976', 1, null, /key does not name number/, key((e) => e.replace(/([ >])(\d) (?=[A-ZÆØÅ])/g, '$1')));
    first('G1-976', 1, part('order', (h) => { let i = 0; return h.replace(/data-c3-key="\d"/g, () => `data-c3-key="${++i}"`); }), /already stand|out of order/);
    first('G1-983', 2, part('order', (h) => h.replace('Kamelen blir rolig.', p0('G1-983', 2, 'ask'))), /stands under a picture/); first('G1-976', 1, part('order', (h) => h.replace('Vi spiser frokost.', p0('G1-976', 1))), /stands under a picture/);
    first('G1-969', 1, null, /read aloud/, (e) => e.replace(LES, 'Les høyt.')); first('G1-774', 1, part('match', (h) => h.replace(/(data-c3-item="[^"]*" data-c3-key="([^"]+)"[^>]*>)/, '$1<svg><text>$2</text></svg>')), /picture says the answer/);
    first('G1-954', 1, part('sort', (h) => { const m = h.match(/data-w1-own="[^"]+"/); const i = h.indexOf('data-c3-item'); return h.slice(0, i).replace(/data-w1-own="[^"]+"/, 'data-c3-pic="' + (h.slice(i).match(/data-c3-pic="([^"]+)"/) || [])[1] + '"') + h.slice(i); }), /over the column/);
    { poisons += 2; const jevn = [['1001'], ['0110'], ['1001'], ['0110'], ['1001']], bra = [[['1001'], ['0110'], ['1000'], ['0111'], ['0011']]]; ok(ordenFeil([jevn]).length > 0, 'poison: two orders on five copies are not found'); ok(!ordenFeil(bra).length && ordenFeil(Array(3).fill(bra[0])).length > 0, 'poison: one order on three sheets is not found'); }
    { poisons += 4; ok(linje('Trekk strek.', ['match', 'draw']).length && linje('Trekk strek. Tegn. Kryss av.', ['match', 'draw']).length && !linje('Trekk strek. Tegn.', ['match', 'draw']).length, 'poison: a line that forgets a part is not found'); ok(ordreDans(tri('Stoppe, se og gå'), [tri('Jeg stopper.'), tri('Jeg ser.')]) || ordreDans(tri('Stopper, ser til begge, venter'), [tri('Jeg stopper.'), tri('Jeg ser til begge sider.')]), 'poison: a title that prints the order is not found'); ok(Math.round(LYS(59.91, 11)) === 6 && LYS(69.65, 11) === 0 && LYS(69.65, 5) === 24, 'the second formula for the hours of light'); ok(/\|/.test('Et:|to') && !Object.values(REG).some((g) => /\|/.test(K.brk(g.title))), 'poison: a bar in a title'); }
  }
  /* no word tells the answer in the rows of statements (qa/_vf-words.js, 23 December 2026); the order in a row of four belongs to the kit, so no rule of rhythm here */
  { const v = require('./_vf-words.js').gate('wave-yqj-no', { only: ONLY, rhythm: false, poison: !args.includes('--no-poison') }); ok(true); v.faults.forEach((x) => ok(false, x)); v.poisons.forEach(([name, found]) => { poisons++; ok(found, 'poison: not found: ' + name); }); }
  console.log(`verify-no-world-1: ${pass} passed, ${fails.length} failed | ${IDS.length} types, ${pages} pages read, ${shots} rendered, ${poisons} poisons | ${Math.round((Date.now() - t0) / 1000)} s`);
  fails.slice(0, Number(opt('show', 60))).forEach((f) => console.log('  FAIL ' + f.slice(0, 420))); process.exit(fails.length ? 1 : 0);
})();
