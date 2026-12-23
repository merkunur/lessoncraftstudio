#!/usr/bin/env node
/**
 * verify-fr-world-1.js: the gate of batch fr-world-1 (French CP: « Questionner le monde » sciences, histoire, géographie, EMC;
 * Daily Teaching System, 2026-12-22): the 44 native pages of types/_shared/native/fr.world-1.js and the new types G1-065 to
 * G1-100.
 *
 *   node qa/verify-fr-world-1.js [--seeds=400] [--sweep=5] [--no-render] [--no-poison] [--only=G1-065,...]
 *
 *   1  registry  every type loads and prints French; the new ones refuse other languages; title at most 70 characters and used
 *                once in the French strings; three different level instructions; the skill sentence 40-90 characters
 *   2  pages     SEEDS seeds a level, read from the finished page and its page « Pour l'enseignant »: every answer is judged by
 *                qa/_fr-world-1-facts.js (read one by one, apart from the banks); order numbers follow SEQ; the letters stand where
 *                the thing is in the picture (PLACE, or worked out from the plan); weather, calendar, timetable, strips of the
 *                morning, thermometers, tallies, classroom, school, street and way to school are read from the drawing; the key
 *                names the marked answers; the text is whole and French; copies 1 to 5 differ, the pair has other answer places
 *   3  tells     over the seeds every place holds the right answer in its share; « vrai » and « faux » are even
 *   4  render    SWEEP copies of every level through the type's own print check (behind the render slot)
 *   5  poison    each check must fail on a page made wrong for it, and be quiet on the same page untouched
 */
'use strict';
const path = require('path'), WG = path.join(__dirname, '..');
const cheerio = require('cheerio'), { makeRng, instanceSeed } = require(path.join(WG, 'lib', 'rng.js')), { loadType } = require(path.join(WG, 'lib', 'load-types.js'));
const { resolveStrings, withLevelInstruction } = require(path.join(WG, 'i18n', 'strings.js'));
const { NATIVE, NEW } = require(path.join(WG, 'types/_shared/native/_fr-world-1-pages.js')), K = require(path.join(WG, 'types/_shared/native/_fr-world-1-kit.js'));
const { FACTS, PLACE } = require('./_fr-world-1-facts.js');
const args = process.argv.slice(2), opt = (k, d) => { const a = args.find((x) => x.startsWith('--' + k + '=')); return a ? a.slice(k.length + 3) : d; };
const SEEDS = Number(opt('seeds', 400)), SWEEP = Number(opt('sweep', 5)), ONLY = opt('only', '').split(',').filter(Boolean);
const REG = { ...NATIVE, ...NEW }, IDS = Object.keys(REG).filter((x) => !ONLY.length || ONLY.includes(x));
let pass = 0; const fails = []; const ok = (c, m) => { if (c) pass++; else fails.push(m); return c; };
const build = (t, lv, s, variant = s) => t.build({ theme: null, difficulty: lv, locale: 'fr' }, { rng: makeRng(instanceSeed({ typeId: t.id, theme: null, difficulty: lv, seedEpoch: 1, variant: s })), variant, seedVariant: s });

/* ---------------------------------------------------------------- the order of things, written here a second time (text #picture) */
const MSG = (a, b, c) => [`${a} #fr1-om-bulleQuand`, `${b} #fr1-om-bulleSens`, `${c} #fr1-om-bulleVeux`];
const SEQ = {
  'G1-876': [['Je mets de la terre. #fr1-om-terr1', 'J’ajoute de la mousse et des feuilles. #fr1-om-terr2', 'Je pose les escargots. #fr1-om-terr3', 'Je ferme avec le couvercle percé. #fr1-om-terr4']],
  'G1-751': [['On tond le mouton. #fr1-sm-tonte', 'On lave la laine. #fr1-om-laver', 'On file la laine. #wollfaden', 'On tricote un pull. #winter/sweater']],
  'G1-077': [['On tond le mouton. #fr1-sm-tonte', 'On file la laine. #wollfaden', 'On tricote un pull. #winter/sweater'], ['L’arbre pousse. #ek', 'On scie une planche. #fr1-om-planche', 'On taille une cuillère. #fr1-om-cuillerebois'], ['On prend de l’argile dans la terre. #fr1-om-argile', 'On la façonne, puis on la cuit au four. #fr1-om-fourtuile', 'La tuile est prête pour le toit. #fr1-om-tuile'], ['On prend du sable. #fr1-om-sable', 'On le chauffe très fort avec d’autres matières. #fr1-om-verrechaud', 'Le verre refroidit : on peut boire. #fr1-om-verre']],
  'G1-955': [['Je fais un sillon. #sa1', 'Je pose les graines. #sa2', 'Je recouvre de terre. #sa3', 'J’arrose doucement. #sa4', 'Je récolte les radis. #sa5']],
  'G1-641': [['La graine est dans la terre. #fr1-om-har1', 'La racine sort. #fr1-om-har2', 'Les premières feuilles s’ouvrent. #fr1-om-har3', 'La plante porte des haricots. #fr1-om-har4'], ['La graine est dans la terre. #fr1-om-tour1', 'La racine sort. #fr1-om-tour2', 'La jeune plante grandit. #fr1-om-har3', 'Le tournesol est en fleur. #flowers/sunflower']],
  'K-870': [['Je construis une tour. #fr1-sp-t1', 'Elle tombe ! #fr1-sp-t2', 'J’ai une autre idée. #fr1-sp-t3', 'Ma tour tient debout. #fr1-sp-t4']],
  'G1-087': [['Rouget de Lisle écrit le chant à Strasbourg. #fr1-sm-rouget', 'Des volontaires de Marseille le chantent en marchant vers Paris. #fr1-sm-marche', 'Il devient l’hymne de la France. #fr1-sm-hymnematch']],
  'G1-634': [['#fr1-sm-ombreMatin', '#fr1-sm-ombreMidi', '#fr1-sm-ombreSoir']],
  'G1-755': [['Je me lève. #fr1-om-reveilnum', 'Je travaille en classe. #handupp', 'Je prends mon goûter. #fr1-sp-mellanmal', 'Je me couche. #sover']],
  'G1-802': [['Il naît. #recht-name', 'Il fait ses premiers pas. #fr1-sm-premierspas', 'Il entre au CP. #fr1-sm-premierjour', 'Il est adulte. #fr1-sm-grand']],
  'G1-835': [['Je m’arrête et je compte. #rakna', 'Je respire lentement. #andas', 'Je dis ce que je ressens. #fr1-sk-berattar']],
  'G1-836': [['Nous voulons la même balançoire. #b1', 'Nous nous parlons. #b3', 'Nous cherchons des idées. #b4', 'Chacun son tour ! #b6']],
  'G1-767': [['Je m’arrête au bord du trottoir. #st1', 'Je regarde : une voiture arrive. #fr1-sm-regarde', 'J’attends. La voiture s’arrête. #fr1-sm-attend', 'Je traverse sans courir. #st4']],
  'G1-651': [['Je dis non. #fr1-sm-ditnon', 'Je pars. #fr1-sm-jepars', 'J’en parle à un adulte. #fr1-sm-mauvaissecret']],
  'G1-095': [MSG('Quand tu prends ma trousse sans demander,', 'je suis en colère.', 'Je voudrais que tu me demandes d’abord.'), MSG('Quand tu passes devant moi dans le rang,', 'je me sens mal.', 'Je voudrais que tu attendes ton tour.'), MSG('Quand tu ris de mon dessin,', 'je suis triste.', 'Je voudrais que tu arrêtes.'), MSG('Quand tu cries dans mon oreille,', 'j’ai peur.', 'Je voudrais que tu parles doucement.'), MSG('Quand tu prends mon ballon,', 'je suis triste.', 'Je voudrais que tu joues avec moi.')],
};
/** real things: about how big (cm across) and how heavy (g) */
const CHOSES = { 'le ballon de baudruche': [30, 3], 'la boule de pétanque': [7.5, 700], 'le paquet de sucre d’un kilogramme': [15, 1000], 'le rouleau d’essuie-tout': [23, 200], 'l’éponge sèche': [6, 8] };
/** what the pictures of the morning show */
const FAIT = { sover: 'dort', 'c:dusch': 'se douche', dusch: 'se douche', kladerpa: 's’habille', borsta: 'se brosse les dents', lashorna: 'lit', malar: 'peint', cyklar: 'fait du vélo', vatten: 'boit', tvatta: 'se lave les mains', gaut: 'se promène' };
const TEMPS = { 'le plus souvent': 1, 'le moins souvent': -1 }, JOURS = ['lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi', 'dimanche'];
const TON = { 'la classe': '#FFF0C9', 'la bibliothèque': '#E4DBF3', 'le bureau de la direction': '#F6DCD2', 'les toilettes': '#D6ECF7', 'la cantine': '#DDEFD0', 'le gymnase': '#FBE2C6' };
const MONDE = { gAfrique: [1050, 400], gEurope: [1040, 170], gAmN: [470, 205], gAmS: [640, 580], gAsieP: [1440, 230], gAustr: [1625, 655] };
const NOMLIEU = { mairie: 'la mairie', boulangerie: 'la boulangerie', poste: 'la poste', stade: 'le stade', mediatheque: 'la médiathèque', gymnase: 'le gymnase', gare: 'la gare', ecole: 'l’école' };
/** places on the point map: who lives there (Ined, ONU) */
const DENSE = { 'l’Europe': 'beaucoup', 'l’Inde': 'beaucoup', 'l’est de la Chine': 'beaucoup', 'le Sahara': 'très peu', 'le Groenland': 'très peu', 'le nord du Canada': 'très peu', 'le centre de l’Australie': 'très peu' };
/** boxes where the child writes something of its own */
const LIBRE = /^(la date du jour|selon la sortie|le nom de l’adulte|son métier|son lieu|selon la rue|à remplir par l’enfant)$/;
const SAMEKEY = new Set(['G1-634|1', 'G1-087|1', 'K-783|3', 'G1-088|1', 'G1-070|2', 'G1-070|3', 'G1-070|1', 'G2-902|2']);

/* ---------------------------------------------------------------- one page */
const norm = (s) => String(s).replace(/[\u00A0\u202f]/g, ' ').replace(/\s+/g, ' ').trim(), low = (s) => norm(s).toLowerCase(), cap = (s) => s[0].toUpperCase() + s.slice(1);
const PICS = ['data-w1-own', 'data-w1-scene', 'data-swk-scene', 'data-c3-pic', 'data-s1-art', 'data-swk-obj'];
function read(html, extra) {
  const $ = cheerio.load(`<div id="c">${html.replace(/<style>[\s\S]*?<\/style>/g, '')}</div><div id="t">${extra}</div>`), tx = (e) => norm($(e).text()), root = $('#c [data-dk]');
  const picOf = (c) => { const e = c.find(PICS.map((a) => `[${a}]`).join()).first(); return PICS.map((a) => e.attr(a)).find(Boolean) || ''; };
  const svgs = $('#c svg').get().filter((v) => { const vb = ($(v).attr('viewBox') || '').split(/[ ,]+/).map(Number); return vb[2] > 150 && !$(v).closest('[data-w1-scene],[data-swk-scene],[data-c3-item],.c3-opt').length; }), marks = {};
  svgs.forEach((v) => { const vb = $(v).attr('viewBox').split(/[ ,]+/).map(Number); $(v).find('text').each((_, e) => { const x = $(e).text().trim(); if (/^[A-H]$/.test(x)) (marks[x] = marks[x] || []).push([$(e).attr('x') / vb[2], $(e).attr('y') / vb[3], vb]); }); });
  const big = svgs.map((v) => $.html(v)).join(''), thermo = $('#c svg').get().filter((v) => $(v).attr('viewBox') === '0 0 130 232').map((v) => { const r = $(v).find('rect').get().map((e) => [$(e).attr('fill'), Number($(e).attr('width')), Number($(e).attr('y'))]).find((x) => x[0] === '#D8434A' && x[1] === 10); return r ? (196 - r[2]) / 6 : null; });
  const words = $('#c').clone(); words.find('svg').remove(); words.find('*').append(' '); $('#c svg text').remove();
  const items = [];
  $('#c [data-w1-part]').each((_, p) => { const h = tx($(p).find('.l2-head').first()), kind = $(p).attr('data-w1-part');
    $(p).find('[data-c3-item]').each((__, e) => {
      const id = $(e).attr('data-c3-item'), key = norm($(e).attr('data-c3-key') || ''), opts = $(e).find('.c3-opt').get().map((x) => ({ w: norm($(x).attr('data-c3-opt')), right: $(x).attr('data-c3-right') === '1', el: x }));
      if ($(e).attr('data-c3-multi')) { opts.forEach((o) => { const c = $(o.el).closest('.l2-card'), q = picOf(c); o.q = o.w + (q ? ' #' + q : ''); o.card = c; }); items.push({ kind, h, id, key, multi: true, opts }); return; }
      const card = ($(e).closest('.l2-card').length ? $(e).closest('.l2-card') : $(e)).clone(); card.find('.c3-opt').remove(); const pic = picOf(card); card.find('.s1-letter,.c3-letter,.l2-letter').first().remove();
      items.push({ kind, h, id, key, opts, pic, t: tx(card), q: (tx(card) + (pic ? ' #' + pic : '')).trim(), el: e }); }); });
  const parts = {}; let lab = ''; $('#t [data-c3-teacherpage]').children().each((_, e) => { if ($(e).attr('data-c3-teacherlabel')) { lab = tx(e); parts[lab] = ''; } else if (lab) parts[lab] += (parts[lab] ? '\n' : '') + $(e).text().replace(/\u00A0/g, ' '); });
  return { $, tx, root, big, marks, thermo, items, parts, id: String(root.attr('data-dk') || '').replace('c3-s1-noso-w1-fr-', '').toUpperCase(), lv: Number(root.attr('data-c3-level')), raw: html, child: norm(words.text()), teacher: norm(Object.entries(parts).map((x) => x.join(' ¶ ')).join(' ¶ ')) };
}
/** before and after: what is new in the second picture of the pair, and what it is for */
const NEUF = { parking: ['des voitures et du goudron', 'à garer les voitures'], haieplantee: ['une haie d’arbustes'], courarbres: ['des arbres et un banc'], mare: ['une mare avec de l’eau', 'à donner de l’eau aux animaux'], route: ['une route', 'à se déplacer plus vite'] };
/* what the plan of a classroom shows: read from the colours and places of the drawing, the blackboard is at the top (devant) */
function classe(svg) {
  const rects = [...svg.matchAll(/<rect x="(-?[\d.]+)" y="(-?[\d.]+)" width="([\d.]+)" height="([\d.]+)"[^>]*?fill="(#\w+)"/g)].map((m) => ({ x: +m[1] + m[3] / 2, y: +m[2] + m[4] / 2, w: +m[3], h: +m[4], f: m[5] })), at = (f, w) => rects.find((r) => r.f === f && r.w > w), ou = (r) => (r ? [r.y < 150 ? 'devant' : 'au fond', r.x < 320 ? 'à gauche' : 'à droite'] : ['?', '?']);
  const porte = svg.match(/M(8|632),(\d+) L[\d.]+,[\d.]+"[^>]*#2A9D8F/), win = rects.filter((r) => r.f === '#8CC7E8' && r.w === 10), tables = rects.filter((r) => r.f === '#D9A86C');
  const p = porte ? { x: +porte[1], y: +porte[2] + 24 } : null, big = tables.filter((r) => r.w > 60).length;
  return { rects, 'le bureau de la maîtresse': ou(at('#B07A48', 80)), 'l’armoire': ou(at('#9C7BC4', 80)), 'le coin lecture': ou(at('#F6C9A8', 80)), 'la porte': p ? [p.y < 150 ? 'devant' : 'au fond', p.x < 320 ? 'à gauche' : 'à droite'] : ['?', '?'], xy: { 'le bureau': at('#B07A48', 80), 'l’armoire': at('#9C7BC4', 80), 'le coin lecture': at('#F6C9A8', 80), 'la porte': p, 'le tableau': rects.find((r) => r.f === '#2F6B52'), 'une fenêtre': win.find((r) => Math.abs(r.y - 152) < 5) }, fen: win.length && win.every((r) => r.x < 320) ? 'gauche' : win.length && win.every((r) => r.x > 320) ? 'droite' : '?', n: big || tables.length, mode: big ? 'rangées' : 'îlots' };
}
/* a place of the school is the room of its colour; the way ends at a door */
const salle = (svg, n) => { const m = svg.match(new RegExp(`<rect x="([\\d.]+)" y="([\\d.]+)" width="([\\d.]+)" height="([\\d.]+)"[^>]*?fill="${TON[n]}"`)); return m ? { x: +m[1], y: +m[2], w: +m[3], h: +m[4] } : null; };
/** where a building of this batch stands in a big drawing: its own markup, then the shift before it */
const batiment = (svg, name) => { const inner = K.ME.OWN[name](), $ = cheerio.load(`<svg>${inner}</svg>`, null, false), s = $('svg').html(), i = svg.indexOf(s); if (i < 0) return null; const m = [...svg.slice(0, i).matchAll(/translate\((-?[\d.]+)[ ,](-?[\d.]+)\)(?: scale\(([\d.]+)\))?/g)].pop(); return m && svg.slice(0, i).endsWith('>') ? { x: +m[1] + 50 * (m[3] || 1), y: +m[2] + 50 * (m[3] || 1), n: svg.split(s).length - 1 } : null; };

/** the answer that the drawing, the table or the calendar gives; undefined = nothing to work out, the facts decide */
function calcul(p, it) {
  const { id, $, tx, big } = p, q = it.t || '';
  if (id === 'G1-162' && it.kind === 'fill') { const icon = (c) => $(c).find('svg').first().html(), mois = (it.h.match(/^(Février|Juillet)/) || [])[1], cal = $('#c [data-w1-part="calendrier"] .l2-card').get().filter((c) => !mois || low($(c).find('.w1-cap').first().text()) === low(mois)), mine = $(it.el).closest('.l2-card'); return String(cal.reduce((a, c) => a + $(c).find('svg').get().filter((v) => $(v).html() === icon(mine)).length, 0)); }
  if (id === 'G1-162' && it.kind === 'ask') { const LE = ['du soleil', 'des nuages', 'de la pluie'], n = p.items.filter((x) => x.kind === 'fill'), noms = [...(p.parts['Corrigé'] || '').matchAll(/(soleil|nuages|pluie|orage|neige) : (\d+)/g)].map((m) => [m[1], +m[2]]); void LE; const jour = q.match(/^Qu’y a-t-il eu le (\d+) /); if (jour) { const d = $('#c [data-w1-part="calendrier"] span').get().find((s) => tx(s) === jour[1]), ic = $(d).next('svg').html(), i = n.findIndex((x) => $(x.el).closest('.l2-card').find('svg').first().html() === ic); return i < 0 ? '?' : { soleil: 'du soleil', nuages: 'des nuages', pluie: 'de la pluie', orage: 'de l’orage', neige: 'de la neige' }[noms[i][0]]; } if (/soleil/.test(q)) return noms[0][1] === noms[4][1] ? 'pareil dans les deux' : noms[0][1] > noms[4][1] ? 'en février' : 'en juillet'; if (noms.length !== n.length) return '?'; const s = noms.slice().sort((a, b) => b[1] - a[1]), dir = /le plus souvent/.test(q) ? 0 : s.length - 1, nx = dir ? s.length - 2 : 1; if (s[dir][1] === s[nx][1]) return 'deux réponses'; return { soleil: 'du soleil', nuages: 'des nuages', pluie: 'de la pluie', orage: 'de l’orage', neige: 'de la neige' }[s[dir][0]]; }
  if (id === 'G1-085' && it.kind === 'ask' && /emploi du temps/.test(it.h)) { const rows = $('#c [data-w1-part="table"] .l2-card').children('div').get().map((r) => $(r).children().get().map(tx)), J = rows[0].slice(-4), R = rows.slice(1); if (!/Qu’y a-t-il/.test(q)) { const m = norm(q.replace(/^Quel jour (est|sont) (le |la |les )?/, '').replace(/ \?$/, '')); const c = R.flatMap((r) => r.slice(1).map((x, i) => (low(x) === low(m) ? J[i] : null))).filter(Boolean); return c.length === 1 ? 'le ' + c[0] : 'pas un seul jour'; } const [, j, h] = q.match(/le (\S+) à (\d+) h/) || [], r = R.find((x) => x[0] === h + ' h'); return r ? 'fin:' + r[1 + J.indexOf(j)] : '?'; }
  if (id === 'G1-086' && it.kind === 'ask') {
    const cals = $('#c [data-w1-part="calendrier"] .l2-card').get().map((c) => { const L = []; $(c).children('div').slice(2).each((_, w) => $(w).children('div').each((i, d) => { const n = Number(tx($(d).find('span').first())); if (n) L.push({ n, j: JOURS[i], pic: PICS.map((a) => $(d).find(`[${a}]`).first().attr(a)).find(Boolean), let: tx($(d).find('span').eq(1)), jaune: /FFE27A/.test($(d).attr('style') || '') }); })); return L; }), days = cals.flat();
    days.forEach((d, i) => { d.i = i; }); if (cals[0].some((d, i) => d.n !== i + 1)) return 'le calendrier est faux';
    const leg = {}; $('#c [data-w1-part="legende"] .w1-body > div > div').each((_, d) => { leg[low(tx(d))] = PICS.map((a) => $(d).find(`[${a}]`).first().attr(a)).find(Boolean); });
    for (const d of days) { const cls = d.pic || /^[A-D]$/.test(d.let); if (cls && d.i < 30 && (d.n < 8 || d.n === 11)) return `la classe a un évènement le ${d.n} novembre`; if (cls && /samedi|dimanche/.test(d.j) && d.pic !== leg['la fête de l’école'] && p.lv < 3) return 'la classe sort le ' + d.j; if (d.jaune && d.n < 8) return 'aujourd’hui est un jour de vacances'; }
    if ((p.child.match(/férié/g) || []).length < 2 && p.lv < 3) return 'les jours fériés manquent';
    const today = days.find((d) => d.jaune), ev = (n) => days.filter((d) => d.pic && d.pic === leg[low(n)]);
    const head = p.child.match(/Nous sommes le (\S+) (\d+) novembre/); if (head && (!today || today.n !== +head[2] || today.j !== head[1])) return 'la case jaune est fausse';
    if (p.lv === 1) { const d = ev(q.replace(/, c’est.*/, '')); return d.length === 1 ? `${d[0].j} ${d[0].n}` : 'pas une seule case'; }
    if (p.lv === 2) { const d = ev(q.replace(/, c’est.*/, '')); if (d.length !== 1) return 'pas une seule case'; const k = d[0].i - today.i, sem = Math.floor(d[0].i / 7) - Math.floor(today.i / 7); return { '-2': 'avant-hier', '-1': 'hier', 1: 'demain', 2: 'après-demain' }[k] || (sem === 1 ? 'la semaine prochaine' : '?'); }
    const nom = {}; $('#c [data-w1-part="calendrier"] .w1-body').children().last().children().each((_, d) => { nom[tx($(d).find('span').eq(0))] = tx($(d).find('span').eq(1)); }); const L = days.filter((d) => /^[A-D]$/.test(d.let)), pas = L.filter((d) => d.i < today.i).pop(), pro = L.find((d) => d.i > today.i); if (!pas || !pro) return '?'; return /passé/.test(q) ? nom[pas.let] : /Dans combien/.test(q) ? `dans ${pro.i - today.i} jours` : nom[pro.let]; }
  if (id === 'G1-092' && ['ask', 'tf'].includes(it.kind)) {
    const B = {}; $('#c [data-w1-big="bandes"]').first().children().slice(1).each((_, r) => { const n = tx($(r).children().first()); B[n] = $(r).children().slice(1).get().map((c) => { const e = $(c).find(PICS.map((a) => `[${a}]`).join()).first(), k = String(PICS.map((a) => e.attr(a)).find(Boolean) || '').replace(/^fr1-s\w-/, ''); return FAIT[k] || '?' + k; }); }); const s = (n, w) => cap((n === 'Awa' ? 'elle ' : 'il ') + w) + '.';
    let m; if ((m = q.match(/^Pendant qu’Awa (.+), Noé (.+)\.$/))) return B.Awa.indexOf(m[1]) >= 0 && B.Awa.indexOf(m[1]) === B['Noé'].indexOf(m[2]) ? 'vrai' : 'faux'; if (/en premier/.test(q)) return s('Awa', B.Awa[0]); if ((m = q.match(/à (\d+) h/))) return s('Awa', B.Awa[m[1] - 8]); if (!(m = q.match(/^(Awa|Noé) (.+)\. Que fait/))) return '?'; const i = B[m[1]].indexOf(m[2]); if (i < 0 || B[m[1]].lastIndexOf(m[2]) !== i) return '?'; return /en même temps/.test(q) ? s('Noé', B['Noé'][i]) : s(m[1], B[m[1]][i + (/après/.test(q) ? 1 : -1)] || '?'); }
  if (id === 'G2-902' && it.kind === 'thermos') { const i = Number(it.id.slice(1)) - 1; return `${p.thermo[i]} °C`; }
  if (id === 'G2-902' && /Range/.test(it.h)) { const L = p.thermo.filter((x) => x !== null).sort((a, b) => a - b); return `${L[Number(it.id.replace(/\D/g, '')) - 1]} °C`; }
  if (id === 'G1-073' && /^Quelle température lit-on/.test(q)) { const rows = $('#c [data-w1-part="table"] .l2-card').first().children('div').get().map((r) => $(r).children().get().map(tx)), i = rows[0].indexOf(q.replace(/^Quelle température lit-on (\S+) \?$/, '$1')); return i > 0 ? parseInt(rows[1][i], 10) + ' °C' : '?'; }
  if (id === 'G1-073' && /^Quel jour a/.test(q)) { const rows = $('#c [data-w1-part="table"] .l2-card').first().children('div').get().map((r) => $(r).children().get().map(tx)), L = rows[0].slice(1).map((j, i) => [j, parseInt(rows[1][i + 1], 10)]).sort((a, b) => a[1] - b[1]); const x = /chaud/.test(q) ? L[L.length - 1] : L[0]; return L.filter((y) => y[1] === x[1]).length === 1 ? x[0] : 'deux jours'; }
  if (id === 'G2-590' && it.kind === 'fill') { if (!it.pic) return 'à remplir par l’enfant'; const s = $(it.el).closest('.l2-card').find(`[data-w1-own="${it.pic}"] svg`).html(); return String([...s.matchAll(/<path d="M([\d.]+),([\d.]+) L([\d.]+),([\d.]+)"/g)].length); }
  if (id === 'G1-075' && it.kind === 'ask' && /^Lequel/.test(q)) { const k = /gros/.test(q) ? 0 : 1; return it.opts.map((o) => o.w).sort((a, b) => CHOSES[b][k] - CHOSES[a][k])[0]; }
  if (id === 'G1-802' && it.kind === 'ask') { const F = $('#c [data-w1-big="friselue"] .l2-card').get().map((c) => [$(c).attr('data-w1-age') + ($(c).attr('data-w1-age') < 2 ? ' an' : ' ans'), tx(c)]); if (F.some((x, i) => i && parseInt(x[0], 10) <= parseInt(F[i - 1][0], 10))) return 'la frise n’est pas rangée'; let m; if ((m = q.match(/à (?:la |son )(.+?) \?$/)) && /Quel âge/.test(q)) { const r = F.find((x) => low(x[1]).includes(low(m[1].replace(/^(la|le) /, '')))); return r ? r[0] : '?'; } if ((m = q.match(/juste après (.+?) \?$/))) { const i = F.findIndex((x) => low(x[1]) === low(m[1])); return i >= 0 && F[i + 1] ? 'fin:' + low(F[i + 1][1]) : '?'; } return undefined; }
  if (id === 'G1-852' && it.kind === 'ask') { const c = classe(big), n = q.replace(/^Où est /, '').replace(/ \?$/, ''), o = c[n]; return !o ? '?' : p.lv === 1 ? o[1] : o.join(', '); }
  if (id === 'G2-678' && /^Combien/.test(q)) { const c = classe(big); return String(c.mode === 'îlots' ? c.n : c.n); }
  if (id === 'G2-678' && /^De quel côté/.test(q)) return 'à ' + classe(big).fen;
  if (id === 'G1-083' && it.kind !== 'write' && !/Vrai/.test(it.h) && $('#c [data-w1-big="deuxplans"]').length) { const [a, b] = $('#c [data-w1-big="deuxplans"] svg').get().filter((v) => $(v).attr('viewBox') === '0 0 640 300').map((v) => classe($.html(v))); if (it.kind === 'fill') return String((/A/.test(q) ? a : b).n);
    const N = { 'la place de la porte': 'la porte', 'la place de l’armoire': 'l’armoire', 'la place du coin lecture': 'le coin lecture', 'la place du bureau': 'le bureau de la maîtresse' }; if (/pareil/i.test(it.h)) return N[q] ? (a[N[q]].join() === b[N[q]].join() ? 'pareil' : 'différent') : /fenêtres/.test(q) ? (a.fen === b.fen ? 'pareil' : 'différent') : /tables/.test(q) ? (a.mode === b.mode ? 'pareil' : 'différent') : '?';
    const dit = (c) => { let m; if ((m = q.match(/^Les fenêtres sont à (gauche|droite)\.$/))) return c.fen === m[1]; if ((m = q.match(/^Les tables sont en (rangées|îlots)\.$/))) return c.mode === m[1]; m = q.match(/^(.+?) est (devant|au fond), (à gauche|à droite)\.$/); if (!m) return null; const k = low(m[1]) === 'le bureau' ? 'le bureau de la maîtresse' : low(m[1]).replace(/^l’/, 'l’'); return c[k] ? c[k].join() === m[2] + ',' + m[3] : null; }; const A = dit(a), B = dit(b); return A === null ? '?' : A === B ? 'les deux classes' : A ? 'classe A' : 'classe B'; }
  if (id === 'G1-069' && /^Où est (la fourmi|l’escargot|le cloporte|l’oiseau|le papillon) \?$/.test(q)) { const e = { 'la fourmi': 'fourmi', 'l’escargot': 'escargot', 'le cloporte': 'cloporte', 'l’oiseau': 'oiseau', 'le papillon': 'papillon' }[q.slice(7, -2)], P = p.lv === 1 ? { 'dans l’arbre': [352, 114], 'contre le mur': MUR(e, 170), 'sous la haie': [344, 260] } : { 'dans l’arbre': [322, 104], 'contre le mur': MUR(e, 140), 'sous la haie': [344, 262], 'sur les fleurs': [470, 66], 'sous le banc': [472, 216] }; const hit = Object.entries(P).filter(([, [x, y]]) => { const $x = cheerio.load(`<svg>${K.ME.BETE ? K.ME.BETE[e](x, y) : require(path.join(WG, 'types/_shared/native/_fr-world-1-art2.js')).BETE[e](x, y)}</svg>`, null, false); return big.includes($x('svg').html()); }).map((x) => x[0]); return hit.length === 1 ? hit[0] : '?' + hit.join(); }
  if (id === 'G1-084' && /fausse/.test(q)) { const m = [...big.matchAll(/<path d="M320,300 L320,(\d+)((?: L\d+,\d+)*)"/g)].pop(); if (!m) return '?'; const [x, y] = (m[2] || '').trim().split(' ').pop().slice(1).split(',').map(Number), fin = Object.keys(TON).find((n) => { const r = salle(big, n); return r && x > r.x - 8 && x < r.x + r.w + 8 && y > r.y - 8 && y < r.y + r.h + 8; }); if (!fin) return '?'; const nu = (s) => low(s).replace(/^(à la |au |aux |à l’|la |les |le |l’)/, ''), faux = it.opts.map((o) => o.w).filter((w) => { const d = w.replace(/^« /, '').replace(/\. »$/, ''), a = d.match(/^J’entre par (.+)$/), b2 = d.match(/^Je traverse (.+)$/), c = d.match(/^J’arrive (.+)$/); return a ? nu(a[1]) !== 'portail' : b2 ? nu(b2[1]) !== 'cour' : c ? nu(c[1]) !== nu(fin) : true; }); return faux.length === 1 ? faux[0] : `${faux.length} phrases fausses`; }
  if (id === 'G1-098' && /point rouge/.test(q)) { const P = MONDE[(it.pic || '').replace('fr1-om-', '')]; if (!P) return '?'; const L = Object.entries(p.marks).map(([k, v]) => [k, v.length, Math.hypot(v[0][0] * v[0][2][2] - P[0], v[0][1] * v[0][2][3] - P[1])]).sort((a, b) => a[2] - b[2]); return L[0][2] < 60 && L[0][1] === 1 ? L[0][0] : '?'; }
  if (id === 'G1-777' && /premier virage/.test(q)) return trajet(p, 'virage');
  if (id === 'G1-777' && (/quelle rue|d’abord/.test(q))) return trajet(p, /quelle rue/.test(q) ? 'rue' : 'premier');
  if (id === 'G1-778' && big && it.kind === 'fill' && !LIBRE.test(it.key)) return compte778(big, q);
  if (id === 'G1-778' && it.kind === 'ask') { if (/entre/.test(q)) { const L = ['mairie', 'boulangerie', 'ecole', 'poste', 'mediatheque'].map((k) => [k, batiment(big, k)]).filter((x) => x[1]).sort((a, b) => a[1].x - b[1].x); return L.length === 3 ? NOMLIEU[L[1][0]] : '?'; } if (/arbres ou plus/.test(q)) { const a = +compte778(big, 'les arbres :'), v = +compte778(big, 'les voitures :'); return a === v ? 'pareil' : a > v ? 'plus d’arbres' : 'plus de voitures'; } return undefined; }
  if (id === 'G1-778' && it.kind === 'tf' && /Le vois-tu/.test(it.h)) { const k = (it.pic || '').replace('fr1-om-', ''); return K.ME.OWN[k] ? (batiment(big, k) ? 'oui' : 'non') : 'non'; }
  if (id === 'G1-080' && /^(Qu’est-ce qui est nouveau|À quoi sert)/.test(q)) { const k = ($('#c [data-w1-scene]').eq(1).attr('data-w1-scene') || '').replace('fr1-sm-', ''); return (NEUF[k] || [])[/nouveau/.test(q) ? 0 : 1] || '?'; }
  if (id === 'G1-095' && it.kind === 'match') { const S = SEQ[id].find((L) => L.some((x) => x.startsWith(it.key + ' #'))), x = S && S.find((y) => y.endsWith('#' + it.pic)); return x ? x.split(' #')[0] : '?'; }
  if (id === 'G1-068' && /^Titre/.test(q)) return /l’escargot/.test(p.child) ? 'l’escargot' : 'le cloporte';
  if (id === 'G1-100' && /^[A-G] : /.test(q)) return DENSE[q.slice(4)] || '?';
  return undefined;
}
const compte778 = (s, q) => { const n = (re) => (s.match(re) || []).length; return String(/arbres/.test(q) ? n(/translate\([\d.]+[ ,]184\)/g) : /voitures/.test(q) ? n(/translate\([\d.]+[ ,]216\)/g) : /bancs/.test(q) ? n(/<rect x="[\d.]+" y="164" width="40" height="7"/g) : /lampadaires/.test(q) ? n(/M(\d+(?:\.\d+)?),186 L\1,96 Q/g) / 2 : '?'); };
function trajet(p, quoi) {
  const m = p.big.match(/M36,(73|237) L(\d+),\1 L\2,(73|237) L604,\3/); if (!m || m[1] === m[3]) return '?'; const haut = m[1] === '73', x = +m[2], k = [92, 292, 492].indexOf(x); if (quoi === 'virage') return haut ? 'à droite' : 'à gauche'; if (quoi === 'rue') return ['la première', 'la deuxième', 'la troisième'][k] || '?';
  const L = Object.keys(NOMLIEU).filter((n) => n !== 'ecole').map((n) => [n, batiment(p.big, n)]).filter((v) => v[1]).map(([n, b]) => { const bas = b.y > 155, sur = bas !== haut ? b.x > 36 && b.x < x : b.x > x && b.x < 604; return { n: NOMLIEU[n], bas, x: b.x, sur }; }), vus = L.filter((v) => v.sur).sort((a, b) => (a.bas === b.bas ? a.x - b.x : a.bas !== haut ? -1 : 1)); return quoi === 'premier' ? (vus[0] || {}).n : { L, vus: vus.map((v) => v.n) };
}
/** where a letter must stand on this page: [x, y] as a share of the drawing */
function lieu(p, nom) {
  const { id, big } = p; if (id === 'G2-678') { const r = classe(big).xy[nom]; return r ? [r.x / 640, r.y / 300, 0.13] : null; }
  if (id === 'G1-084' && nom !== 'le préau') { const r = salle(big, nom); return r ? [(r.x + r.w - 24) / 640, (r.y + r.h - 22) / 320, 0.04] : null; }
  const P = (PLACE[id] || {})[nom]; return P ? [P[0], P[1], 0.012] : null;
}

/** wordings that the native review took out: untrue, two right answers, or one half of the class only */
const RETIRE = [/veut-il être tranquille/, /\bComment te sens-tu/, /Qui tourne quand/, /Je suis né\b/, /Où es-tu assis/, /Quelle date sommes-nous/, /Les terres françaises sont en rouge/, /feuilles plates/, /avec quoi prend-il|prend-il avec des céréales/, /sable coule/, /brille dans les phares/, /même jour\.$/, /Tu es nul, |Je suis nul|[Jj]e suis (meilleur|obligé|fâchée?|seul|fier)\b|Je mange assis|tu es assis|être sûr\b/, /tous ses soldats/, /caché[es]* par le maillot/, /l’Antarctique et le nord/, /à la fin de l’après-midi/, /Quel repas prend-on après l’école/, /goûter ou le dîner après/];
const STOP = new Set(['dans', 'avec', 'pour', 'sans', 'sous', 'tout', 'toute', 'leur', 'plus', 'elle', 'même', 'chat', 'chien', 'veau', 'fait', 'faire', 'cour']);
/** the big words of a text, without endings */
const gros = (s) => (low(s).replace(/#.*/, '').match(/[a-zà-ÿœ]{4,}/g) || []).filter((w) => !STOP.has(w)).map((w) => w.replace(/(es|s|x|e)$/, ''));
/** two answers that are both right for the same thing never stand in one question */
const DOUBLE = [['content', 'tranquille'], ['automne', 'hiver']];

const MUR = (e, y) => [604 - ({ escargot: 18, fourmi: 17, cloporte: 14 }[e] || 50), y];   // the animal touches the wall

function faults(html, extra) {
  const p = read(html, extra), f = new Set(), bad = (m) => f.add(m), id = p.id, $ = p.$, all = p.child + ' ¶ ' + p.teacher, facit = p.parts['Corrigé'] || '', flat = norm(facit), T = FACTS[id] || {};
  if (!REG[id] || !p.lv) { bad('no page'); return { f: [...f], p }; }
  const trou = /undefined|NaN|\[object|\bnull\b|»»|««|\s,|\.\.(?!\.)|\$\{| \.(?!\.)/; if (trou.test(all)) bad('the text has a hole: ' + (all.match(new RegExp('.{0,20}(' + trou.source + ').{0,20}')) || [''])[0]);
  if (/[\u{1F000}-\u{1FFFF}\u2705\u274C]/u.test(all)) bad('an emoji');
  if (/www\.|https?:|\.fr\b|\.com\b/.test(all)) bad('a web address'); if (/[åäÅÄ]|\b(och|inte|Facit)\b/.test(all)) bad('a Swedish word');
  for (const re of RETIRE) if (re.test(all)) bad('a wording that the review took out: ' + all.match(re)[0]);
  if (/’ (?=(?!l[ea]s? |l’)[a-zà-ÿœ]{2,})/i.test(all)) bad('a space after an apostrophe: ' + all.match(/.{0,12}’ (?!l[ea]s? |l’).{0,8}/)[0]);
  if (/recht-gesundheit|croix-?rouge|red-?cross/i.test(html)) bad('the red cross, a protected emblem');
  { const V = Object.entries(p.marks).flatMap(([k, L]) => L.filter((v) => v[2][2] === 320 || v[2][2] === 440 || v[2][2] === 480).map((v) => [k, v[0] * v[2][2], v[1] * v[2][3]])); V.forEach((a, i) => V.slice(i + 1).forEach((b) => { if (Math.hypot(a[1] - b[1], a[2] - b[2]) < 27) bad(`the letters ${a[0]} and ${b[0]} touch each other`); })); }
  if (id === 'G1-072' && p.lv === 3) { const la = /la ranges-tu/.test(p.child), fem = /Une branche/.test(p.child); if (la !== fem) bad('the pronoun does not fit the object'); if (!/: fait par un être vivant, parce/.test(facit)) bad('the hardest answer is not in the key'); }
  $('#c [data-w1-part]').each((_, e) => { if (/^\d* ?(Que ressens-tu|Que ressens-tu quand tu l’écoutes) \? Coche/.test(p.tx($(e).find('.l2-head').first())) && $(e).find('.l2-card').get().some((x) => /^(joyeux|surpris|content|inquiet|fatigué|triste|calme)$/.test(p.tx(x)))) bad('an adjective for boys only'); });
  if (/#4E7F9E/i.test(html)) bad('a religious sign: the figure with the headscarf');
  if (id === 'G1-086' && $('#c [style*="FFE27A"]').filter((_, e) => !/^\d+/.test(p.tx(e))).length) bad('an empty day is yellow');
  if (!(p.parts['Comment faire'] || '').trim() || Object.values(p.parts).some((x) => !x.trim())) bad('the page for the teacher is not whole');
  if ($('#c .c3-num').filter((_, e) => p.tx(e) === '0').length) bad('a part with the number 0');
  if (p.items.length && !facit) bad('no key');
  if (/[.!?][:,;](?!\))|[.] –/.test(facit)) bad('two marks beside each other in the key: ' + facit.match(/.{0,20}([.!?][:,;]|[.] –)/)[0]);
  for (const x of facit.split(/ · |\n/)) { const [a, b] = norm(x).replace(/^\S+[.:] /, '').split(' – '); if (b && low(a) === low(b)) bad('the key says the same on both sides: ' + x); }
  const nums = {}, inKey = (w, what) => { if (w && !low(flat).includes(low(w).replace(/[.]$/, ''))) bad(`the key does not name ${what || w}`); };
  for (const it of p.items) {
    const R = it.opts.filter((o) => o.right).map((o) => o.w), T1 = T[it.kind + '|' + it.h] || {};
    if (new Set(it.opts.map((o) => o.w)).size !== it.opts.length) bad('an answer twice: ' + (it.q || it.h));
    if (it.multi) {
      const vus = id === 'G1-777' ? trajet(p, 'vus') : null;
      it.opts.forEach((o, i) => { if ((it.key[i] === '1') !== o.right) bad('the marks and the boxes differ: ' + o.w); let t = null;
        if (vus) { const v = vus.L && vus.L.find((x) => x.n === o.w); t = v ? v.sur : null; } else if (id === 'G1-028' && /^drapeau \d$/.test(o.w)) { const c = [...$.html(o.card).matchAll(/<rect x="([\d.]+)" y="[\d.]+" width="[\d.]+" height="[\d.]+"[^>]*fill="(#\w+|white)"/g)].slice(0, 3); const [b, w, r] = c.map((x) => [parseInt(x[2].slice(1, 3), 16), parseInt(x[2].slice(3, 5), 16), parseInt(x[2].slice(5, 7), 16)]), up = c.length === 3 && +c[0][1] < +c[1][1] && +c[1][1] < +c[2][1]; t = up && b[2] > b[0] + 40 && b[2] > b[1] + 30 && w.every((v) => v > 230) && r[0] > r[2] + 80 && r[0] > r[1] + 80; } else t = T1[o.q] === undefined ? null : T1[o.q] === 'oui';
        if (t === null) bad('no fact for: ' + it.h + ' ' + o.q); else if (t !== o.right) bad(`wrong: ${o.w} is ${t ? 'right' : 'not right'}`); if (o.right) inKey(o.w); });
      const n = { un: 1, deux: 2, trois: 3, quatre: 4, cinq: 5 }[(it.h.match(/Coche (?:les )?(deux|trois|quatre|cinq)/) || [])[1]]; if (n && n !== R.length) bad(`${R.length} right, the heading says ${n}`); if (!n && R.length < 1) bad('nothing is right'); continue;
    }
    if (it.kind === 'match') { if (/^(Il|Elle|Ils|Elles) (?!fait |y a )/.test(it.key)) bad('the pronoun gives the partner: ' + it.key); const mots = $(it.el).closest('.w1-body').find('.l2-card').not('[data-c3-item]').get().some((x) => p.tx(x)), g = mots ? gros(it.key) : [], l = gros(it.t).filter((w) => g.includes(w)); if (l.length) bad(`the label holds the answer: ${it.t} – ${it.key}`); }
    if (it.kind === 'match' && /matière/.test(it.h) && gros(it.t).some((w) => gros(it.key).includes(w))) bad('the label holds the answer: ' + it.t);
    for (const [a, b] of DOUBLE) { const o = it.opts.map((x) => low(x.w)); if (o.includes(a) && o.includes(b)) bad(`two right answers: ${a} and ${b}`); }
    if (/ressens/.test(it.h) && it.kind !== 'ask' && it.opts.some((o) => /^(joyeux|surpris|content|inquiet|fatigué|triste|calme)$/.test(o.w))) bad('an adjective for boys only: ' + it.opts.map((o) => o.w).join(', '));
    if (it.opts.length) { if (R.length !== 1) bad(`${R.length} right answers: ${it.q}`); else if (it.key !== R[0]) bad(`the stamp says ${it.key}, the box ${R[0]}: ${it.q}`); }
    if (['order', 'steps'].includes(it.kind)) { (nums[it.h] = nums[it.h] || []).push([Number(it.key), it.q, it.t]); continue; }
    if (it.kind === 'letters' || (it.kind === 'fill' && /^[A-H]$/.test(it.t))) { const L = it.kind === 'letters' ? it.key : it.t, nom = it.kind === 'letters' ? it.t : it.key, P = lieu(p, nom), c = p.marks[L] || []; if (!P) bad('no place known for: ' + nom); else if (c.length !== 1) bad(`the letter ${L} stands ${c.length} times in the picture`); else if (Math.hypot(c[0][0] - P[0], c[0][1] - P[1]) > P[2]) bad(`${nom} is not at ${L}`); if (!new RegExp('(^|[ .:])' + L + '\\b').test(flat)) bad('the key does not give the letter of ' + nom); inKey(nom.split(' : ')[0]); continue; }
    const c = calcul(p, it);
    if (c !== undefined) { const vrai = c.startsWith('fin:') ? it.key === c.slice(4) || low(it.key).replace(/^(la |les |le |l’)/, '') === low(c.slice(4)).replace(/^(la |les |le |l’)/, '') : c === it.key; if (!vrai) bad(`the drawing says ${c}: ${it.h} ${it.q} ${it.key}`); if (it.kind !== 'tf' && !LIBRE.test(it.key)) inKey(it.key.replace(/ °C$/, ''), it.key); continue; }
    if (it.kind === 'fill' && (it.key === '' || LIBRE.test(it.key))) continue;
    const k = it.q, fact = T1[k]; if (fact === undefined) { bad(`no fact for: ${it.kind} ${it.h} ${k}`); continue; }
    const cut = fact.indexOf('~'), a = cut < 0 ? fact : fact.slice(0, cut), W = cut < 0 ? [] : fact.slice(cut + 1).split('/'); if (a !== it.key) bad(`wrong: ${k} is ${a}, not ${it.key}`);
    if (it.kind === 'ask') { it.opts.forEach((o) => { if (o.w !== a && !W.includes(o.w)) bad(`an answer nobody has read: ${k} ${o.w}`); }); inKey(a); }
    if (it.kind === 'fill') inKey(a); if (it.kind === 'match' && !low(flat).includes(low(a).replace(/[.,]$/, '')) && !low(flat).includes(low(it.t).replace(/[.,]$/, '') + ' – image')) bad('the key does not name ' + a);
    if (it.kind === 'match') { const right = $(it.el).closest('.w1-body').find('.l2-card').not('[data-c3-item]').get().map((x) => p.tx(x) || '#' + PICS.map((z) => $(x).find(`[${z}]`).first().attr(z)).find(Boolean)); const n = right.filter((x) => low(x).replace(/[.,]$/, '') === low(a).replace(/[.,]$/, '') || low(x).startsWith(low(a) + '.')).length; if (right.some((x) => x[0] !== '#') && n !== 1) bad(`the partner of ${k} stands ${n} times on the right: ${a}`); }
  }
  for (const [h, n] of Object.entries(nums)) { const s = n.slice().sort((x, y) => x[0] - y[0]); if (s.some((x, i) => x[0] !== i + 1)) bad('the numbers are not 1 to ' + s.length);
    if (id === 'G1-075') { const k = /gros/.test(h) ? 0 : 1; s.forEach((x, i) => { if (!CHOSES[x[2]] || (i && !(CHOSES[x[2]][k] > CHOSES[s[i - 1][2]][k]))) bad('the things are out of order: ' + s.map((y) => y[2]).join(' > ')); }); }
    else if (!(SEQ[id] || []).some((S) => { const at = s.map((x) => S.indexOf(x[1])); return at.every((x, i) => x >= 0 && (!i || x > at[i - 1])); })) bad('the steps are out of order: ' + s.map((x) => x[1]).join(' > '));
    if (n.every((x, i) => x[0] === i + 1)) bad('the steps already stand in the right order'); s.forEach((x) => { if (!new RegExp('(^|[·.] )' + x[0] + ' \\S').test(flat)) bad('the key does not name number ' + x[0]); }); }
  const lets = p.items.filter((x) => x.kind === 'letters').map((x) => x.key); if (new Set(lets).size !== lets.length) bad('a letter twice');
  return { f: [...f], p };
}
/** where the answers sit on a page */
const places = (p) => p.items.map((it) => (it.multi ? it.key : it.opts.length ? it.opts.findIndex((o) => o.right) : ['order', 'steps', 'letters', 'thermos'].includes(it.kind) ? it.key : it.q)).join('|');

/** true when the title names every step, one after the other */
const ordreDans = (dans, mots) => { let a = -1; return mots.length > 1 && mots.every((m) => { const i = dans.findIndex((w, k) => k > a && m.includes(w)); if (i < 0) return false; a = i; return true; }); };

(async () => {
  const t0 = Date.now(), types = {}, fr = require(path.join(WG, 'i18n/strings.fr.json')), titles = {};
  for (const x of Object.values(fr.types || fr)) if (x && x.title) titles[x.title] = (titles[x.title] || 0) + 1;
  for (const id of IDS) {
    let t; try { t = loadType(id); } catch (e) { ok(false, `${id} does not load: ${e.message}`); continue; } types[id] = t;
    const S = resolveStrings(id, 'fr', t), ins = [1, 2, 3].map((l) => withLevelInstruction(S, id, l, 'fr').instruction), sk = t.skillSentence && t.skillSentence.fr;
    ok(norm(S.title) === norm(K.ty(REG[id].title)) && S.title.length <= 70, `${id} title: ${S.title}`); ok(titles[S.title] === 1, `${id} title used ${titles[S.title]} times`);
    ok(new Set(ins).size === 3 && ins.map(norm).join() === REG[id].ins.map((x) => norm(K.ty(x))).join(), `${id} level instructions`); ok(sk && sk.full.length >= 40 && sk.full.length <= 95, `${id} skill sentence ${sk && sk.full.length}`);
    for (const L of SEQ[id] || []) { const tri = (s) => (low(s).replace(/#.*/, '').match(/[a-zà-ÿœ]{3,}/g) || []).map((w) => w.slice(0, 3)), mots = L.map(tri), dans = tri(S.title); if (ordreDans(dans, mots)) ok(false, `${id}: the title prints the order asked for`); }
    if (NEW[id]) { let threw = false; try { t.build({ difficulty: 1, locale: 'de' }, { rng: makeRng('1') }); } catch (e) { threw = true; } ok(threw && t.onlyLocales.join() === 'fr', `${id} prints another language`); }
  }
  let pages = 0; const clean = {};
  for (const id of IDS) for (const lv of [1, 2, 3]) {
    if (!types[id]) continue; const seen = {}, pos = {}, sigs = [], at = []; const lieux = {}; let yes = 0, tfs = 0;
    for (let s = 1; s <= SEEDS; s++) {
      let b; try { b = build(types[id], lv, s); } catch (e) { seen['throws: ' + e.message] = s; continue; }
      if (s < 6) { const w = build(types[id], lv, s, s + 5 * lv); if (w.bodyHtml !== b.bodyHtml || w.extraPages[0].bodyHtml !== b.extraPages[0].bodyHtml) seen['the wave numbers its copies through the levels and gets another page'] = s; }
      pages++; const { f, p } = faults(b.bodyHtml, b.extraPages[0].bodyHtml); f.forEach((x) => { seen[x] = seen[x] || s; }); if (s === 1) clean[id + '|' + lv] = b;
      { const x = p.items.find((q) => /fausse|premier virage/.test(q.t || '') && q.opts.length); if (x) { const k = x.t && /virage/.test(x.t) ? x.key : /entre/.test(x.key) ? '1re' : /traverse/.test(x.key) ? '2e' : '3e'; lieux[k] = (lieux[k] || 0) + 1; } }
      if (s < 6) { sigs.push(b.bodyHtml + b.extraPages[0].bodyHtml); at.push(places(p)); }
      p.items.forEach((it) => { if (it.multi || !it.opts.length || ['sort', 'tableau'].includes(it.kind)) return; const k = it.opts.length, i = it.opts.findIndex((o) => o.right); if (it.kind === 'tf') { tfs++; if (i === 0) yes++; } else if (!/Range|gauche ou à droite/.test(it.h)) (pos[k] = pos[k] || Array(k).fill(0))[i]++; });
    }
    ok(!Object.keys(seen).length, `${id} level ${lv}: ` + Object.entries(seen).slice(0, 4).map(([k, s]) => `${k} (seed ${s})`).join('; '));
    ok(new Set(sigs).size === sigs.length, `${id} level ${lv}: copies 1 to 5 repeat a page`);
    if (at[0] && !SAMEKEY.has(id + '|' + lv)) ok(at[0] !== at[1], `${id} level ${lv}: copies 1 and 2 have the same answer places`);
    if (Object.keys(lieux).length) { const v = Object.values(lieux), n = v.reduce((a, b) => a + b, 0), k = id === 'G1-777' ? 2 : 3; if (n >= 30) ok(v.length === k && v.every((x) => x / n > 0.6 / k), `${id} level ${lv}: the same answer comes too often ${JSON.stringify(lieux)}`); }
    if (SEEDS >= 200) { for (const [k, a] of Object.entries(pos)) { const n = a.reduce((x, y) => x + y, 0); if (n >= 200) ok(a.every((x) => Math.abs(x / n - 1 / k) < 0.11), `${id} level ${lv}: the right answer sits ${a.map((x) => Math.round(100 * x / n)).join('/')} %`); } if (tfs >= 200) ok(Math.abs(yes / tfs - 0.5) < 0.11, `${id} level ${lv}: ${Math.round(100 * yes / tfs)} % are true`); }
  }
  /* render */
  const HEAD = (title, poison) => { const nb = (t) => t.replace(/[\s\u00A0\u200B\u00AD]+/g, ' ').trim(), els = [...document.querySelectorAll('body *')].filter((e) => nb(e.textContent) === nb(title) && e.getClientRects().length), h = els[els.length - 1]; if (!h) return 'no heading on the page'; if (poison) h.textContent = poison; const W = document.createTreeWalker(h, NodeFilter.SHOW_TEXT); let t; while ((t = W.nextNode())) for (const m of t.data.matchAll(/[^\s\u00A0\u200B]+/g)) { const g = document.createRange(); g.setStart(t, m.index); g.setEnd(t, m.index + m[0].length); if (new Set([...g.getClientRects()].map((q) => Math.round(q.top / 6))).size > 1) return 'the heading breaks inside the word ' + m[0]; } return ''; };
  let shots = 0; if (!args.includes('--no-render')) {
    const puppeteer = require('puppeteer'), fs = require('fs'), { renderInstance } = require(path.join(WG, 'render', 'render-instance.js')), OUT = fs.mkdtempSync(path.join(require('os').tmpdir(), 'frw1-')), browser = await puppeteer.launch({ headless: 'new' }), page = await browser.newPage();
    try { for (const id of IDS) for (const lv of [1, 2, 3]) for (let s = 1; s <= SWEEP; s++) { const S = resolveStrings(id, 'fr', types[id]), w = withLevelInstruction(S, id, lv, 'fr'); try { const r = await renderInstance({ type: types[id], theme: null, difficulty: lv, locale: 'fr', strings: { title: w.title, instruction: w.instruction, ...(w.printTitle ? { printTitle: w.printTitle } : {}), source: 'locale' }, variant: s, page, outDir: OUT, baseName: 'x' }); shots++; if (s === 1 && lv === 2 && id === 'G1-098' && !args.includes('--no-poison')) { for (const [was, fn] of [['the sea is not blue', "document.querySelectorAll('[data-w1-sea]').forEach((e) => e.setAttribute('fill', '#EBD9A6'))"], ['land is blue', "document.querySelectorAll('[data-w1-land]').forEach((e) => e.setAttribute('fill', '#8CC7E8'))"], ['sea is filled as land', "document.querySelectorAll('[data-w1-land]').forEach((e) => e.setAttribute('d', 'M0,0 L1000,0 L1000,1000 L0,1000 Z'))"]]) { await page.evaluate(fn); const z = await page.evaluate(K.frVerifyInPage); ok(z.some((q) => q.includes(was)), `poison G1-098: ${was} is not found (${z.slice(0, 2).join('; ')})`); } }
      const bad = [].concat(r.qa.lints || [], r.qa.verify || [], (await page.evaluate(HEAD, w.title)) || []); if (s === 1 && lv === 1 && id === 'G1-065' && !args.includes('--no-poison')) { const z = await page.evaluate(HEAD, w.title, 'les\u00A0articulations\u00A0du\u00A0corps\u00A0humain\u00A0et\u00A0ses\u00A0mouvements'); ok(/breaks/.test(z || ''), 'poison G1-065: a heading that breaks inside a word is not found (' + z + ')'); } ok(!bad.length, `${id} level ${lv} copy ${s}: ${JSON.stringify(bad).slice(0, 200)}`); } catch (e) { ok(false, `${id} level ${lv} copy ${s}: ${e.message.slice(0, 200)}`); } } } finally { await browser.close(); fs.rmSync(OUT, { recursive: true, force: true }); }
  }
  /* poison */
  let poisons = 0; if (!args.includes('--no-poison') && !ONLY.length) {
    const flip = (h, re) => { const x = h.match(re); if (!x) return h; return h.replace(x[0], x[0].replace(/data-c3-right="(\d)"/g, (_, d) => `data-c3-right="${d === '1' ? 0 : 1}"`)); };
    const first = (id, lv, fn, want, extraFn) => { const b = clean[id + '|' + lv]; if (!b) return ok(false, `poison ${id}: no page`); const e = b.extraPages[0].bodyHtml, c = faults(b.bodyHtml, e).f, h = fn ? fn(b.bodyHtml) : b.bodyHtml, x = extraFn ? extraFn(e) : e, d = faults(h, x).f; poisons++; ok(!c.length, `poison ${id}: the clean page fails: ${c[0]}`); return ok((h !== b.bodyHtml || x !== e) && d.some((q) => want.test(q)), `poison ${id} level ${lv} ${want}: not found (${d.slice(0, 2).join('; ')}${h === b.bodyHtml && x === e ? 'nothing changed' : ''})`); };
    const swapKeys = (re) => (h) => { const k = [...h.matchAll(re)]; const set = (x, w) => x.replace(/data-c3-key="[^"]*"/, `data-c3-key="${w}"`); return k.length > 1 ? h.replace(k[0][0], '\u0001').replace(k[1][0], set(k[1][0], k[0][1])).replace('\u0001', set(k[0][0], k[1][1])) : h; };
    const LET = swapKeys(/data-c3-item="\w\d+" data-c3-key="([A-H])"/g), NUM = swapKeys(/data-c3-item="n\d" data-c3-key="(\d)"/g), VAL = swapKeys(/data-c3-item="[vm]\w*\d" data-c3-key="([^"]+)"/g), Q1 = (h) => flip(h, /data-c3-item="q1"[\s\S]*?(?=data-c3-item="q2"|$)/), S1 = (h) => flip(h, /data-c3-item="s1"[\s\S]*?(?=data-c3-item="s2"|$)/), S1K = (h) => S1(h).replace(/data-c3-item="s1" data-c3-key="([^"]+)"/, (z, k) => { const o = [...(h.match(/data-c3-item="s1"[\s\S]*?(?=data-c3-item="s2"|$)/) || [''])[0].matchAll(/data-c3-opt="([^"]+)"/g)].map((m) => m[1]).find((w) => w !== k); return z.replace(k, o); });
    for (const id of ['G1-065', 'G1-754', 'G1-769', 'G1-074', 'G2-695', 'G2-678', 'G1-084', 'G1-953', 'G1-099']) { const lv = [1, 2, 3].find((l) => clean[id + '|' + l] && /data-w1-part="letters"/.test(clean[id + '|' + l].bodyHtml)); first(id, lv || 1, LET, /is not at/); }
    for (const id of ['G1-876', 'G1-751', 'G1-077', 'G1-955', 'G1-641', 'K-870', 'G1-087', 'G1-634', 'G1-755', 'G1-802', 'G1-835', 'G1-095', 'G1-836', 'G1-767', 'G1-651', 'G1-075']) { const lv = [1, 2, 3].find((l) => clean[id + '|' + l] && /data-w1-part="(order|steps)"/.test(clean[id + '|' + l].bodyHtml)); first(id, lv || 1, NUM, /out of order/); }
    for (const [id, lv] of [['G1-958', 3], ['G1-071', 3], ['G1-076', 3], ['G1-080', 2], ['G1-768', 3], ['G1-089', 2]]) first(id, lv, Q1, /stamp says|right answers|wrong:/);
    for (const [id, lv] of [['G1-092', 2], ['G1-083', 1], ['G1-778', 1], ['G1-100', 2], ['G1-066', 3], ['G1-097', 1], ['G1-096', 1], ['K-751', 2]]) first(id, lv, S1K, /wrong:|the drawing says/);
    first('G1-162', 1, VAL, /the drawing says/); first('G2-590', 2, swapKeys(/data-c3-item="w\d" data-c3-key="(\d+)"/g), /the drawing says/);
    first('G1-162', 1, (h) => { const c = [...h.matchAll(/<span[^>]*>\d+<\/span><svg[\s\S]*?<\/svg>/g)].map((m) => m[0]), sv = (x) => x.replace(/^<span[^>]*>\d+<\/span>/, ''), b = c.find((x) => sv(x) !== sv(c[0])); return h.replace(c[0], c[0].replace(sv(c[0]), sv(b))); }, /the drawing says/);
    first('G1-085', 3, (h) => { const re = />(sport|musique|dessin|sciences|chorale|jardin|jeux|bibliothèque)</g, t = [...new Set([...h.matchAll(re)].map((m) => m[1]))]; return h.replace(re, (z, w) => `>${t[(t.indexOf(w) + 1) % t.length]}<`); }, /the drawing says/);
    first('G1-086', 1, (h) => h.replace(/>(\d+)<\/span><div data-dk-box/, (z, n) => z.replace(n, String(+n + 7))), /the drawing says/);
    first('G1-086', 2, (h) => h.replace('background:#FFE27A', 'background:#FFFFFF'), /jaune|drawing says/); first('G1-086', 3, Q1, /stamp|right answers/);
    first('G2-902', 1, (h) => h.replace(/data-c3-item="g1" data-c3-key="(\d+)/, (z, n) => z.replace(n, String(+n + 5))), /the drawing says|stamp/); first('G2-902', 2, swapKeys(/data-c3-item="g\d" data-c3-key="([^"]+)"/g), /the drawing says/);
    first('G1-073', 2, (h) => { const v = [...h.matchAll(/>(\d+)(?:\u00a0| )°C</g)].map((m) => m[1]); const hi = v.slice(0, 5).sort((a, b) => b - a); return h.split(`>${hi[0]}\u00a0°C<`).join('>1\u00a0°C<'); }, /the drawing says/);
    const RUE = (h) => h.replace(/ L(92|292|492),(73|237) L\1,/g, (z, x, y) => { const n = x === '492' ? 92 : 492; return ` L${n},${y} L${n},`; }); first('G1-777', 1, RUE, /wrong:|the drawing says/); first('G1-777', 2, RUE, /the drawing says/);
    first('G1-777', 2, (h) => h.replace(/M36,(73|237) L(\d+),\1 L\2,(73|237) L604,\3/g, (z, a, x, b) => `M36,${b} L${x},${b} L${x},${a} L604,${a}`), /the drawing says/);
    first('G1-778', 2, (h) => h.replace(/<rect x="[\d.]+" y="164" width="40" height="7"/, '<rect x="1" y="164" width="41" height="7"'), /the drawing says/);
    first('G1-852', 1, (h) => { const r = /(<rect x=")([\d.]+)(" y="[\d.]+" width="96" height="36"[^>]*fill="#9C7BC4")/; return h.replace(r, (z, a, x, b) => a + (x > 300 ? 40 : 504) + b); }, /the drawing says/);
    first('G1-084', 3, (h) => h.replace(/data-c3-opt="« Je traverse [^"]+"/, 'data-c3-opt="« Je traverse le gymnase. »"').replace(/data-c3-opt="« J’entre [^"]+"/, 'data-c3-opt="« J’entre par la cantine. »"'), /the drawing says/);
    first('G1-098', 2, (h) => h.replace('data-w1-own="fr1-om-gAfrique"', 'data-w1-own="fr1-om-gAustr"').replace('data-w1-own="fr1-om-gEurope"', 'data-w1-own="fr1-om-gAfrique"').replace('data-w1-own="fr1-om-gAmN"', 'data-w1-own="fr1-om-gAmS"').replace('data-w1-own="fr1-om-gAsieP"', 'data-w1-own="fr1-om-gAmN"'), /the drawing says/);
    first('G1-028', 1, (h) => h.replace(/(<rect x="13" y="16" width="27.3"[^>]*fill=")(#\w+)"/g, '$1#D9534F"'), /wrong:/);
    first('G1-069', 1, (h) => h.replace(/data-c3-item="q1" data-c3-key="[^"]+"/, 'data-c3-item="q1" data-c3-key="sur la Lune"'), /stamp|drawing/);
    first('G1-834', 1, (h) => h.replace(/data-c3-multi="1" data-c3-key="([01]+)"/, (z, k) => z.replace(k, [...k].map((x) => 1 - x).join(''))), /marks and the boxes/);
    for (const id of ['G1-764', 'G1-076', 'G1-082', 'G1-081']) first(id, 1, VAL, /wrong:/);
    first('G1-071', 1, (h) => h.replace(/data-c3-item="t11"([\s\S]*?)(?=data-c3-item="t12")/, (z) => z.replace(/data-c3-right="(\d)"/g, (_, d) => `data-c3-right="${1 - d}"`)), /stamp|wrong/);
    first('G1-958', 3, (h) => h.replace(/data-c3-opt="(?!vrai|faux)([^"]+)" data-c3-right="0"/, 'data-c3-opt="on mange la tablette" data-c3-right="0"'), /nobody has read|twice/);
    first('G1-079', 1, (h) => h.replace(/>(le [^<]{3,20}|la [^<]{3,20}|les [^<]{3,20})<\/div>/, '>le caillou bleu</div>'), /no fact|stands 0/);
    first('G1-081', 1, (h) => h.replace(/>Écoute le/, '>undefined '), /hole/); first('G1-081', 1, (h) => h.replace(/<\/div>/, ' \u{1F600}</div>'), /emoji/); first('G1-081', 1, (h) => h.replace(/<\/div>/, ' www.ecole.fr</div>'), /web address/); first('G1-081', 1, (h) => h.replace(/<\/div>/, ' och inte</div>'), /Swedish/); first('G1-081', 1, (h) => h.replace('fill="', 'fill="#4E7F9E" data-x="'), /headscarf/);
    first('G1-162', 1, (h) => h.replace(/Qu’y a-t-il eu le \d+ octobre/, 'Qu’y a-t-il eu le 40 octobre'), /the drawing says/); first('G1-086', 3, (h) => h.replace(/<\/div>/, '<div style="background:#FFE27A"></div></div>'), /empty day/);
    first('G1-073', 2, (h) => h.replace(/Quelle température lit-on [^\s?]+/, 'Quelle température lit-on dimanche'), /the drawing says/);
    first('G1-089', 1, (h) => h.replace(/(class="c3-num"[^>]*>)1</, '$10<'), /number 0/);
    first('G1-065', 1, null, /not whole/, (e) => e.replace(/(data-c3-teacher="1"[^>]*>)[^<]*</, '$1<')); first('G1-767', 2, null, /does not name|no key/, (e) => e.replace(/Je [^<·]*/g, 'x')); first('G1-764', 1, null, /same on both sides/, (e) => e.replace(/>1\. ([^–<]+?)\s–\s[^·<]+/, '>1. $1 – $1 '));
    /* one poison for every rule of the native review */
    const plus = (s) => (h) => h.replace(/<\/div>/, ' ' + s + '</div>');
    first('G1-081', 1, plus('Quelle date sommes-nous ?'), /review took out/); first('G1-081', 1, plus('l’ arrosoir'), /space after an apostrophe/); first('G1-081', 1, plus('<i data-c3-pic="recht-gesundheit"></i>'), /red cross/);
    first('G1-082', 1, (h) => h.replace(/data-c3-item="v1" data-c3-key="[^"]+"/, 'data-c3-item="v1" data-c3-key="Elle dirige l’école."'), /pronoun gives/); first('G2-584', 2, (h) => h.replace(/data-c3-item="v1" data-c3-key="[^"]+"/, 'data-c3-item="v1" data-c3-key="le verre de la vitre"').replace(/>[^<>]{3,20}</g, (z) => (/pull|clé|règle|tee-shirt|table/.test(z) ? '>la vitre<' : z)), /label holds/);
    first('G1-072', 3, (h) => h.replace(/(le|la) ranges-tu/, (z, a) => (a === 'le' ? 'la' : 'le') + ' ranges-tu'), /pronoun does not fit/); first('G1-072', 3, null, /hardest answer/, (e) => e.replace(/parce/g, 'car'));
    first('G1-768', 1, (h) => h.split('"à laisser"').join('"tranquille"'), /two right answers: content/); first('G1-763', 2, (h) => h.split('"printemps"').join('"automne"').split('"automne et hiver"').join('"hiver"'), /two right answers: automne/);
    first('G1-070', 1, (h) => h.split('de la joie').join('joyeux'), /boys only/);
    first('G1-086', 1, (h) => h.replace(/>férié</, '><'), /jours fériés/); first('G1-086', 1, (h) => { const d = h.match(/<\/span>(<div data-dk-box style="line-height:0;flex-shrink:0"><div data-w1-own=[\s\S]*?<\/svg><\/div><\/div>)/); return d ? h.replace(d[1], '').replace(/>4<\/span>/, (z) => z + d[1]) : h; }, /évènement le 4|pas une seule/);
    first('G1-754', 2, (h) => { const c = h.match(/<text x="([\d.]+)" y="([\d.]+)"[^>]*>A</), d = h.match(/<text x="([\d.]+)" y="([\d.]+)"([^>]*)>B</); return h.replace(d[0], `<text x="${+c[1] + 8}" y="${+c[2] + 8}"${d[3]}>B<`); }, /touch each other|is not at/);
    first('G1-802', 2, (h) => h.replace(/data-w1-age="0"/, 'data-w1-age="6"'), /pas rangée/);
    { const tri = (s) => (low(s).match(/[a-zà-ÿœ]{3,}/g) || []).map((w) => w.slice(0, 3)); poisons++; ok(ordreDans(tri('Dire non, partir, en parler'), [tri('Je dis non.'), tri('Je pars.'), tri('J’en parle à un adulte.')]) && !ordreDans(tri(REG['G1-651'].title), [tri('Je dis non.'), tri('Je pars.')]), 'poison G1-651: a title that prints the order is not found'); }
    first('G1-767', 2, null, /two marks/, (e) => e.replace(/adulte\.\s·/, 'adulte., ·'));
  }
  /* no word and no rhythm tells the answer in the rows of statements (qa/_vf-words.js, 23 December 2026): signal words and careful words stand as often in true as in false ones */
  { const v = require('./_vf-words.js').gate('wave-yqb-fr', { only: ONLY, poison: !args.includes('--no-poison') }); ok(true); v.faults.forEach((x) => ok(false, x)); v.poisons.forEach(([name, found]) => { poisons++; ok(found, 'poison: not found: ' + name); }); }
  console.log(`verify-fr-world-1: ${pass} passed, ${fails.length} failed | ${IDS.length} types, ${pages} pages read, ${shots} rendered, ${poisons} poisons | ${Math.round((Date.now() - t0) / 1000)} s`);
  fails.slice(0, Number(opt('show', 60))).forEach((f) => console.log('  FAIL ' + f.slice(0, 420))); process.exit(fails.length ? 1 : 0);
})();
