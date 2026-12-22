#!/usr/bin/env node
/**
 * verify-fr-world-k.js: the gate of batch fr-world-k (French grande section, « Explorer le monde », Daily Teaching System,
 * 2026-12-22): the 68 native pages of types/_shared/native/fr.world-k.js and the 22 new types of types/_shared/fr-world-k-new.js.
 *
 *   node qa/verify-fr-world-k.js [--seeds=400] [--sweep=10] [--no-render] [--no-poison] [--only=K-973,...] [--freeze]
 *
 *   1  registry  every type loads and prints French; the new ones refuse other languages; title <= 70 and used once in the
 *                French strings; three level instructions; skill sentence 120-170; ages 5-7; the description of all 15 copies
 *   2  pages     SEEDS seeds a level, read from the finished page and its teacher page: every row has the right answers it needs;
 *                the key and the page agree; what can be worked out is worked out again here (legs, floats, magnets, dates,
 *                months, votes, marbles, the plan of the street, arrows, left and right, transparent, plugs, food chains, what
 *                came first …), never taken from the key; every other question has the answer that a French teacher read and
 *                confirmed (qa/fr-world-k-answers.json; --freeze writes it again after a reading); no question has a right answer
 *                that is a wrong one elsewhere; the line read aloud does not name the answer; the text is whole; copies 1-5
 *                differ; the two copies of a pair share no order of answers
 *   3  tells     over the seeds every place holds the answer in its share, and not three times running
 *   4  render    every type x level through the print pipeline (lints + the kit's verify), then SWEEP more copies
 *   5  poisons   spoiled pages must fail, beside a clean control
 *   6  review    one rule and one poison for every class of fault found by the native review of 2026-12-22 (REVUE, JAMAIS, EC): heads and
 *                questions that show the answer, pronouns, order rows, families, adults, guilt, numbers, the child who does wrong
 */
'use strict';
const path = require('path'), fs = require('fs'), os = require('os');
const WG = path.join(__dirname, '..');
const cheerio = require(require.resolve('cheerio', { paths: [WG] }));
const { makeRng, instanceSeed } = require(path.join(WG, 'lib', 'rng.js'));
const { loadType } = require(path.join(WG, 'lib', 'load-types.js'));
const { resolveStrings, withLevelInstruction } = require(path.join(WG, 'i18n', 'strings.js'));
const { NATIVE, NEW } = require(path.join(WG, 'types/_shared/native/_fr-world-k-pages.js'));
const args = process.argv.slice(2), opt = (k, d) => { const a = args.find((x) => x.startsWith('--' + k + '=')); return a ? a.slice(k.length + 3) : d; };
const SEEDS = Number(opt('seeds', 400)), SWEEP = Number(opt('sweep', 10)), ONLY = opt('only', '').split(',').filter(Boolean), FREEZE = args.includes('--freeze');
const REG = { ...NATIVE, ...NEW }, IDS = Object.keys(REG).filter((x) => !ONLY.length || ONLY.includes(x));
const AFILE = path.join(__dirname, 'fr-world-k-answers.json'), ANS = fs.existsSync(AFILE) ? JSON.parse(fs.readFileSync(AFILE, 'utf8')) : {}, NEWANS = {};
let pass = 0; const fails = []; const ok = (c, m) => { if (c) pass++; else fails.push(m); return c; };
const build = (t, lv, s, variant = s) => t.build({ theme: null, difficulty: lv, locale: 'fr' }, { rng: makeRng(instanceSeed({ typeId: t.id, theme: null, difficulty: lv, seedEpoch: 1, variant: s })), variant, seedVariant: s });
const nb = (s) => String(s || '').replace(/[\u00a0\u202f]/g, ' '), low = (s) => nb(s).toLowerCase().replace(/’/g, "'"), plain = (s) => low(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '');

/* ---------------------------------------------------------------- what is true, written here by hand and not read from the bank */
const NUM = 'zéro un deux trois quatre cinq six sept huit neuf dix onze douze treize quatorze quinze seize dix-sept dix-huit dix-neuf vingt'.split(' ').concat(['vingt et un'], 'deux trois quatre cinq six sept huit neuf'.split(' ').map((x) => 'vingt-' + x), ['trente', 'trente et un']);
const nOf = (w) => (w === 'premier' ? 1 : NUM.indexOf(w)), MOIS = 'janvier février mars avril mai juin juillet août septembre octobre novembre décembre'.split(' '), LEN = [31, 29, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
const LEGS = { 6: /abeille|papillon|fourmi|coccinelle|sauterelle|mouche|gendarme|libellule|criquet|hanneton|perce-oreille|scarabée|grillon|bourdon|phasme|guêpe|moustique/, 8: /araignée|faucheux|acarien/, 0: /escargot|limace|ver de terre/, 14: /cloporte/ };
const legs = (w) => { for (const [n, re] of Object.entries(LEGS)) if (re.test(w)) return Number(n); return null; };
/** a word list for two or three classes: [class, pattern]; every question of the mode must be in one class only */
const SETS = {
  'eausolide L1|eausolide L2': [['liq', /flaque|pluie|verre d'eau|arrosoir|robinet|gouttes|rivière|mer\b/], ['sol', /patinoire|gelée|stalactite|glaçon|bonhomme|givre|igloo|flocon/]],
  'dissout L1|dissout L2|dissout L3': [['dis', /sucre|\bsel\b/], ['reste', /lentilles|riz|semoule|sable/], ['couleur', /encre|betterave|menthe|grenadine/]],
  'matiere L1|matiere L2': [['flotte', /planchette|bâton|bois|perle|liège|branche/], ['coule', /clé|clou|cuillère en métal|écrou|bille|vis\b/]],
  'autrefois L2': [['av', /cheval de bois|radio en bois|plume|poêle|cadran|charrette|ardoise|pétrole|lavoir|puits|vapeur/], ['au', /camionnette|lave-linge|tablette|télécommandée|électrique|radiateur|enceinte|portable|aspirateur|bille/]],
  'terremer L1': [['terre', /maison|arbre|train|vache|voiture|tracteur|vélo/], ['mer', /bateau|baleine|poisson|dauphin|pieuvre|voilier|méduse|requin|crabe/]],
  'chaudfroid L1': [['froid', /ours blanc|manchot|phoque|iceberg|renne/], ['chaud', /dromadaire|cactus|palmier|fennec|orang/]],
  'chaudfroid L2': [['banquise', /ours blanc|phoque|iceberg/], ['desert', /dromadaire|cactus|fennec/], ['foret', /orang|perroquet|toucan/]],
  'paysages L2': [['campagne', /blé|foin|tracteur/], ['ville', /immeubles|autobus|métro/], ['mer', /château de sable|crabe|phare|vague/], ['montagne', /téléphérique|skis|marmotte/]],
  'habitations L1': [['ville', /métro|immeuble|tour/], ['campagne', /tracteur|étable|ferme/]],
  'journee L3': [['matin', /réveille|petit-déjeuner|arrive à l'école/], ['apres', /repose|goûte/], ['nuit', /dors|étoiles/]],
};
const setOf = (k) => { const e = Object.entries(SETS).find(([n]) => n.split('|').includes(k)); return e && e[1]; };
/** for one answer the pattern that it must have and the wrong ones must not have: [mode level, question, right] */
const RULES = [
  ['pattes', /six pattes|Trois pattes de chaque côté/, (w) => legs(w) === 6], ['pattes', /huit pattes/i, (w) => legs(w) === 8], ['pattes', /sans patte|pas de pattes|n'a pas de patte/i, (w) => legs(w) === 0],
  ['aimant', /./, null],
  ['ombre', /ombre/, null],
];
const TIME = { 'frapper dans ses mains une fois': 1, 'éternuer': 1, 'regarder un dessin animé': 20, 'faire cuire un gâteau': 30, "une matinée d'école": 180, 'toute une nuit': 600, 'une graine qui devient une plante': 3e4, 'une dent qui repousse': 1e5, 'un bébé qui apprend à marcher': 5e5 };
const AGES = { 'les dinosaures': 1, 'les peintures dans la grotte': 2, 'le château fort et ses chevaliers': 3, 'grand-mère quand elle était petite': 4, "moi, aujourd'hui": 5 };
const DAY = { 'je me réveille': 7, 'je prends mon petit-déjeuner': 7.5, "j'arrive à l'école": 8.3, 'je déjeune': 12, 'je me repose': 13.3, 'je goûte': 16.5, 'une histoire': 20, 'je dors': 22 };
const SCHOOL = [/rentrée/, /automne/, /galette/, /crêpes/, /carnaval/, /sème/, /fraises/, /fête de fin/];

/* ---------------------------------------------------------------- the page as it is */
function read(html, extra) {
  const $ = cheerio.load('<div id="c">' + html + '</div><div id="t">' + extra + '</div>'), root = $('#c [data-dk]'); $('style').remove();
  const parts = $('#t [data-svk-part]').map((_, e) => ({ label: nb($(e).children().eq(0).text()), text: nb($(e).children().eq(1).text()) })).get();
  const part = (re) => (parts.find((p) => re.test(p.label)) || { text: '' }).text, lire = part(/^À lire/), cor = part(/^Corrigé/), say = [], key = [];
  let cur = -1; for (const l of lire.split('\n')) { const m = l.match(/^(\d+)\. (.*)$/); if (m) { cur = Number(m[1]) - 1; say[cur] = m[2].replace(/^Ligne [^:]*: /, ''); } else if (cur >= 0 && /^\s+1 : /.test(l)) say[cur] += '\n' + l.trim(); }
  for (const l of cor.split(/\n| · (?=\d+ : )/)) { const m = l.match(/^(\d+) : (.*?)\.?$/); if (m) key[Number(m[1]) - 1] = m[2]; }
  const boxes = []; const rows = root.find('[data-vk-row]').map((_, r) => ({ el: r, box: (boxes.includes(r.parent) || boxes.push(r.parent)) && boxes.indexOf(r.parent), n: Number($(r).attr('data-vk-row')), w: nb($(r).attr('data-vk-w')), need: Number($(r).attr('data-vk-need')), opts: $(r).find('[data-vk-opt]').map((__, x) => ({ w: nb($(x).attr('data-vk-w')), right: $(x).attr('data-vk-right') === '1', order: Number($(x).attr('data-vk-order') || 0) })).get(), lead: $(r).find('[data-vk-look] [data-fwk-pic], [data-vk-look] [data-vk-pic]').map((__, x) => $(x).attr('data-fwk-pic') || $(x).attr('data-vk-pic')).get()[0] || '' })).get();
  if (rows.length === 1 && !say.length) say[0] = nb(lire); if (rows.length === 1 && !key.length && cor) key[0] = nb(cor).split('\n')[0].replace(/\.$/, ''); return { $, root, mode: String(root.attr('data-dk') || '').replace(/^svk-fr-w-/, ''), lv: Number(root.attr('data-vk-level')), rows, parts, part, lire, cor, say, key, child: nb(root.text()), teacher: parts.map((x) => x.label + ' ¶ ' + x.text).join(' ¶ ') };
}
const only = (r) => r.opts.filter((o) => o.right), right = (r) => (only(r)[0] || {}).w || '', wrong = (r) => r.opts.filter((o) => !o.right).map((o) => o.w), inOrder = (r) => only(r).slice().sort((a, b) => a.order - b.order).map((o) => o.w);
const quest = (s) => (s || '').split('\n')[0];
const rising = (l, val, bad, what) => { const n = l.map((w) => { for (const [k, v] of Object.entries(val)) if (low(w).includes(low(k))) return v; return NaN; }); if (n.some((x, i) => !(x > -1) || (i && x <= n[i - 1]))) bad(what + ': ' + l.join(' > ')); };
const each = (fn) => (p, bad) => p.rows.forEach((r) => fn(r, p.say[r.n] || '', p.key[r.n] || '', (m) => bad('row ' + (r.n + 1) + ': ' + m), p));

/** what is worked out again for a mode; DRAWN: the question has another answer on another drawing, so the list of answers cannot hold it */
const C = {
  pattes: each((r, s, k, b) => { const q = low(s); if (r.need !== 1) return; for (const [m, re, f] of RULES) if (m === 'pattes' && f && re.test(s)) { if (!f(low(right(r)))) b(s + ' ' + right(r)); if (/^[^,;]*\?$|chaque côté/.test(s)) wrong(r).forEach((w) => { if (f(low(w))) b(w + ' fits too: ' + q); }); } }),
  date(p, bad) {
    each((r, s, k, b) => { const m = low(s).match(/(?:nous sommes le [a-z]+|c'est le) (premier|[a-zéè-]+(?: et un)?) ([a-zéû]+)/); if (!m) { if (p.lv !== 2) b('no date in: ' + s); return; } const d = nOf(m[1]), mo = MOIS.indexOf(m[2]); if (d < 1 || mo < 0 || d > LEN[mo]) return b('no such date: ' + s);
      if (p.lv === 1) { if (Number(right(r)) !== d) b(s + ' ' + right(r)); return; }
      const demain = /demain/.test(s); let a = d + (demain ? 1 : -1), am = mo; if (demain && d === (mo === 1 ? 28 : LEN[mo])) { a = 1; am = (mo + 1) % 12; } if (!demain && d === 1) { am = (mo + 11) % 12; a = LEN[am]; } const want = am === mo ? String(a) : a + ' ' + MOIS[am]; if (right(r) !== want) b(s + ' ' + right(r) + ', not ' + want); })(p, bad);
    if (p.lv === 2) each((r, s, k, b) => { const m = low(s).match(/^([a-z]+) (.+) ([a-zéû]+)\.$/), o = inOrder(r).map(low); if (!m || o.length !== 3 || !m[1].startsWith(o[0].slice(0, 3)) || nOf(m[2]) !== Number(o[1]) || m[3] !== o[2]) b(s + ' / ' + o); })(p, bad); },
  mois(p, bad) {
    if (p.lv === 1) each((r, s, k, b) => { const m = low(s).match(/en ([a-zéû]+)\. quel mois vient juste (après|avant)/), i = MOIS.indexOf(m && m[1]); if (i < 0 || MOIS[(i + (m[2] === 'après' ? 1 : 11)) % 12] !== right(r)) b(s + ' ' + right(r)); })(p, bad);
    if (p.lv === 3) { const cnt = {}; let c = 0; p.root.find('[data-fwk-obj]').each((_, e) => { const o = p.$(e).attr('data-fwk-obj'); if (p.$(e).closest('[data-vk-row]').length) return; if (o === 'gateau') c++; else if (/^mois:/.test(o)) { cnt[MOIS[Number(o.slice(5))]] = c; c = 0; } }); const v = Object.values(cnt), mx = Math.max(...v); if (v.length !== 6 || v.filter((x) => x === mx).length !== 1) bad('the cakes: ' + v); each((r, s, k, b) => { const w = cnt[right(r)], want = /le plus/.test(s) ? mx : /quatre/.test(s) ? 4 : /trois/.test(s) ? 3 : /deux/.test(s) ? 2 : /un seul/.test(s) ? 1 : /pas d’anniv|pas d'anniv/.test(s) ? 0 : -1; if (w !== want || v.filter((x) => x === want).length !== 1 || k !== right(r) + ' (' + want + ')') b(s + ' ' + right(r) + ' ' + w + ' / ' + k); })(p, bad); } },
  hier(p, bad) { const day = [], pics = []; p.root.find('[data-fwk-pic], [data-vk-pic]').each((_, e) => { if (p.$(e).closest('[data-vk-row]').length) return; const q = p.$(e).attr('data-fwk-pic') || p.$(e).attr('data-vk-pic'); (/^o:j-/.test(q) ? day : pics).push(q); }); if (day.length !== 5 || pics.length !== 5 || new Set(pics).size !== 5) bad('the week: ' + day.length + ' ' + pics.length);
    p.rows.forEach((r) => { const s = low(p.say[r.n]), d = ['lun', 'mar', 'mer', 'jeu', 'ven'].findIndex((x) => s.includes("c'est " + x)), i = d + (/demain/.test(s) ? 1 : /hier/.test(s) ? -1 : 0), o = p.$(r.el).find('[data-vk-right] [data-fwk-pic], [data-vk-right] [data-vk-pic]').first(), q = o.attr('data-fwk-pic') || o.attr('data-vk-pic'); if (d < 0 || i < 0 || i > 4 || pics[i] !== q) bad('row ' + (r.n + 1) + ': ' + s + ' the page says ' + right(r)); }); },
  vote(p, bad) { if (p.lv === 1) each((r, s, k, b) => { const c = p.$(r.el).find('[data-vk-opt]').map((_, o) => p.$(o).find('span').filter((__, x) => /border-radius:50%/.test(p.$(x).attr('style') || '')).length).get(), m = Math.max(...c); if (c.filter((x) => x === m).length !== 1 || !r.opts[c.indexOf(m)].right || !k.endsWith(', ' + m + ' points')) b('the points ' + c + ' / ' + right(r)); })(p, bad);
    if (p.lv === 2) { const pic = (e) => p.$(e).find('[data-fwk-pic], [data-vk-pic]').addBack('[data-fwk-pic], [data-vk-pic]').map((_, x) => p.$(x).attr('data-fwk-pic') || p.$(x).attr('data-vk-pic')).get(), all = p.root.find('[data-fwk-pic], [data-vk-pic]').filter((_, e) => !p.$(e).closest('[data-vk-row]').length).map((_, x) => p.$(x).attr('data-fwk-pic') || p.$(x).attr('data-vk-pic')).get(), c = p.$(p.rows[0].el).find('[data-vk-opt]').map((_, o) => all.filter((x) => x === pic(o)[0]).length).get(), m = Math.max(...c); if (c.filter((x) => x === m).length !== 1 || !p.rows[0].opts[c.indexOf(m)].right) bad('the votes ' + c); } },
  billes: each((r, s, k, b) => { const n = (w) => Number((w.match(/avec (\d+) bille/) || [])[1]), all = r.opts.map((o) => n(o.w)); if (r.opts.some((o) => !n(o.w))) return b('no marbles'); if (r.need > 1) { const l = inOrder(r).map(n); if (l.some((x, i) => i && x <= l[i - 1])) b('the order ' + l); } else if (n(right(r)) !== (/le moins/.test(s) ? Math.min(...all) : Math.max(...all)) || all.filter((x) => x === n(right(r))).length !== 1) b(s + ' ' + all); }),
  quartier(p, bad) { if (p.lv !== 2) return; const m = low(p.part(/^Dites/)).match(/en haut du plan : (.*?) ; en bas : (.*?)\./); if (!m) return bad('no names of the plan'); const top = m[1].split(', '), bot = m[2].split(', '), un = (w) => low(w).replace(/^du /, 'le ').replace(/^de /, ''); each((r, s, k, b) => { const q = low(s); let want; let x = q.match(/en face (.+?), de l'autre/); if (x) { const y = un(x[1]); want = top.includes(y) ? bot[top.indexOf(y)] : top[bot.indexOf(y)]; } x = q.match(/entre (.+) et (.+) \?/); if (x) for (const l of [top, bot]) if (l[0] === x[1] && l[2] === x[2]) want = l[1]; if (/au bout à droite/.test(q)) want = /en bas/.test(q) ? bot[2] : top[2]; if (low(right(r)) !== want) b(s + ' ' + right(r) + ', not ' + want); })(p, bad); },
  fleches(p, bad) { if (p.lv === 2) return; if (p.lv === 3) return p.rows.forEach((r) => { const h = p.$(r.el).find('[data-vk-look]').html() || '', bee = h.match(/translate\(([\d.]+) ([\d.]+)\) scale\(([\d.]+)\)/), u = 26 * Number(bee[3]), cell = (x) => Math.floor(Number(x) / u), HUE = { '#4A7BD0': 'la fleur bleue', '#D9534F': 'la fleur rouge', '#F4C542': 'la fleur jaune' }, fl = {}; let x = cell(bee[1]), y = cell(bee[2]);
      for (const m of h.matchAll(/<svg[^>]*\bx="([-\d.]+)" y="([-\d.]+)"[^>]*>.*?<ellipse[^>]*fill="(#[0-9A-F]+)"/g)) fl[[cell(Number(m[1]) + u * 0.42), cell(Number(m[2]) + u * 0.42)]] = HUE[m[3]];
      const way = [...h.matchAll(/rotate\((-?\d+)\)"><path d="M-13,0/g)].map((m) => ((Number(m[1]) % 360) + 360) % 360); for (const a of way) { x += a === 0 ? 1 : a === 180 ? -1 : 0; y += a === 90 ? 1 : a === 270 ? -1 : 0; }
      if (!way.length || Object.keys(fl).length < 2 || fl[[x, y]] !== right(r)) bad('row ' + (r.n + 1) + ': the arrows lead to ' + fl[[x, y]] + ', the page says ' + right(r)); }); p.rows.forEach((r) => { const L = p.$(r.el).find('[data-vk-look]'), h = L.html() || '', bee = h.match(/translate\(([\d.]+) ([\d.]+)\) scale\(([\d.]+)\)/), u = 26 * Number(bee[3]), cell = (x, y) => [Math.floor(Number(x) / u), Math.floor(Number(y) / u)], s = cell(bee[1], bee[2]), D = { 'en haut': [0, -1], 'en bas': [0, 1], 'à gauche': [-1, 0], 'à droite': [1, 0] };
    const go = (w) => w.split(', ').reduce(([x, y], t) => { const n = /^deux/.test(t) ? 2 : /^trois/.test(t) ? 3 : /^quatre/.test(t) ? 4 : 1, d = D[t.replace(/^\S+ cases? /, '')]; return [x + n * d[0], y + n * d[1]]; }, s), fl = [...h.matchAll(/<svg[^>]*\bx="([-\d.]+)" y="([-\d.]+)"/g)].map((m) => cell(Number(m[1]) + u * 0.42, Number(m[2]) + u * 0.42).join());
    if (p.lv === 1) { if (fl.length !== 1) bad('row ' + (r.n + 1) + ': ' + fl.length + ' flowers'); r.opts.forEach((o) => { if ((go(o.w).join() === fl[0]) !== o.right) bad('row ' + (r.n + 1) + ': ' + o.w + ' leads to ' + go(o.w)); }); } }); },
  presloin: each((r, s, k, b, p) => { if (p.lv === 1) { const n = p.$(r.el).find('[data-fwk-near]').attr('data-fwk-near'); if (n !== undefined && (n === '0' ? "l'étoile" : 'la lune') !== low(right(r))) b('near ' + n + ' ' + right(r)); } if (p.lv === 3 && right(r) !== 'le plus petit') b('far away is small'); }),
  gauchedroite: each((r, s, k, b, p) => { const h = p.$.html(p.$(r.el)), m = h.match(/s:cote-[a-z]+-([gd])/); if (p.lv === 2 && (!m || m[1] !== right(r))) b((m || [])[1] + ' ' + right(r)); }),
  toietmoi: each((r, s, k, b, p) => { if (p.lv > 2) return; const m = r.w.match(/s:paire-([a-z]+?)([pd])#/); if (m && (m[2] === 'p' ? 'pareil' : 'différent') !== right(r)) b(r.w + ' ' + right(r)); if (/mains/.test(s) && right(r) !== 'pareil') b('two hands each'); }),
  duree(p, bad) { if (p.lv < 3) return; p.rows.forEach((r) => { if (r.need > 1) return rising(inOrder(r), TIME, bad, 'short to long'); const v = r.opts.map((o) => TIME[low(o.w)]), g = v[r.opts.findIndex((o) => o.right)]; if (v.some((x) => !x) || v.some((x) => x !== g && x * 5 > g && !(x === 20 && g === 180) && !(x === 30 && g === 180) && !(x === 180 && g === 600))) bad('row ' + (r.n + 1) + ': too close or wrong: ' + r.opts.map((o) => o.w)); }); },
  treslongtemps: (p, bad) => p.rows.forEach((r) => { if (r.need > 1) rising(inOrder(r), AGES, bad, 'long ago to today'); }),
  journee(p, bad) { if (p.lv < 3) p.rows.forEach((r) => rising(inOrder(r), DAY, bad, 'the day')); },
  frise(p, bad) { const at = (w) => SCHOOL.findIndex((re) => re.test(low(w))); p.rows.forEach((r) => { if (r.need > 1) { const l = inOrder(r).map(at); if (l.some((x, i) => x < 0 || (i && x <= l[i - 1]))) bad('the school year: ' + inOrder(r)); } else if (p.lv === 3) { const l = r.opts.map((o) => at(o.w)), sorted = (a) => a.every((x, i) => !i || x > a[i - 1]), out = l.map((_, i) => sorted(l.filter((__, j) => j !== i))); if (l.includes(-1) || out.filter(Boolean).length !== 1 || !r.opts[out.indexOf(true)].right) bad('the picture out of place: ' + l + ' ' + right(r)); } }); },
};
/** a drawing without its size and its names: the same head on the board and among the answers */
const bare = (h) => String(h || '').replace(/^<svg[^>]*>/, '').replace(/ id="[^"]*"|url\([^)]*\)/g, '');
C.jardin = (p, bad) => { if (p.lv !== 2) return; const heads = p.root.find('svg').filter((_, e) => !p.$(e).closest('[data-vk-row]').length && !p.$(e).parents('svg').length).map((_, e) => bare(p.$.html(e))).get().slice(-5), days = p.root.find('[data-fwk-pic^="o:j-"]').filter((_, e) => !p.$(e).closest('[data-vk-row]').length).map((_, e) => p.$(e).attr('data-fwk-pic')).get(); if (days.length !== 5 || heads.length !== 5 || new Set(heads).size !== 5) return bad('the board: ' + days.length + ' ' + new Set(heads).size); p.rows.forEach((r) => { const i = days.indexOf(r.lead), o = p.$(r.el).find('[data-vk-right] svg').first(); if (i < 0 || !low(p.say[r.n]).includes({ lun: 'lundi', mar: 'mardi', mer: 'mercredi', jeu: 'jeudi', ven: 'vendredi' }[days[i].slice(4)]) || heads[i] !== bare(p.$.html(o[0]))) bad('row ' + (r.n + 1) + ': another child waters on ' + r.lead + ' (' + right(r) + ')'); }); };
/** what is done in a room of the school */
const ICI = { 'le dortoir': /repose|dort/, 'la salle de motricité': /grimpe|saute/, 'la cantine': /déjeune|mange/, 'les toilettes': /chasse/, 'la bibliothèque': /un livre pour/, 'la classe': /dessine|apprend|travaille|ateliers/, 'le bureau de la directrice': /familles/ };
C.lieux = (p, bad) => { if (p.lv !== 3) return; const m = low(p.part(/^Dites/)).match(/en haut de gauche à droite : (.*?) ; en bas : (.*?)\./); if (!m) return bad('no names of the plan'); const top = m[1].split(', '), bot = m[2].split(', '), un = (w) => low(w).replace(/^du /, 'le ').replace(/^des /, 'les ').replace(/^de /, ''); each((r, s, k, b) => { const q = low(s); let want, x = q.match(/en face (.+?), de l'autre/); if (x) { const y = un(x[1]); want = top.includes(y) ? bot[top.indexOf(y)] : top[bot.indexOf(y)]; } x = q.match(/entre (.+) et (.+) \?/); if (x) for (const l of [top, bot]) if ((l[0] === x[1] && l[2] === x[2]) || (l[2] === x[1] && l[0] === x[2])) want = l[1]; x = q.match(/^ici, on (.+?)\. quelle/); if (x) want = Object.entries(ICI).filter(([, re]) => re.test(x[1])).map(([w]) => w).join('+') || undefined; if (want === undefined) return (p.free = p.free || []).push(s + ' => ' + right(r) + ' [' + top + ' / ' + bot + ']'); if (low(right(r)) !== want) b(s + ' ' + right(r) + ', not ' + want); })(p, bad); (p.free || []).forEach((x) => bad('a question about the plan that is not worked out: ' + x)); };
C.parcours = (p, bad) => { const s = low(p.lire), m = low(p.part(/^Dites/)).match(/en haut : (.*?)\. en bas : (.*?)\.$/); if (p.lv < 3) { const l = inOrder(p.rows[0]).map((w) => s.indexOf(low(w))); if (l.some((x, i) => x < 0 || (i && x <= l[i - 1]))) bad('the order of the course is not the one that is told: ' + inOrder(p.rows[0])); } else { const n = m ? m[2].split(', ').filter((x) => !m[1].split(', ').includes(x)) : []; if (n.length !== 1 || n[0] !== low(right(p.rows[0]))) bad('new in the course: ' + n + ', the page says ' + right(p.rows[0])); } if (!low(p.cor).includes(low(right(p.rows[0])))) bad('the key of the course'); };
/** which one grows elsewhere: three of the four in one class */
const POUSSE = [[/carotte|radis|betterave|panais|pomme de terre|navet|oignon/, 'terre'], [/tomate|courge|citrouille|haricot|concombre|aubergine|poivron|petits pois|fraise|melon/, 'plante'], [/pomme|poire|cerise|prune|abricot|pêche|figue|noix/, 'arbre']];
C.oupousse = (p, bad) => { if (p.lv !== 3) return; p.rows.forEach((r) => { const l = r.opts.map((o) => (POUSSE.find(([re]) => re.test(low(o.w))) || [0, '?'])[1]), n = l.map((x) => l.filter((y) => y === x).length); if (l.includes('?') || n.filter((x) => x === 1).length !== 1 || n.filter((x) => x === 3).length !== 3 || !r.opts[n.indexOf(1)].right) bad('row ' + (r.n + 1) + ': grows elsewhere: ' + r.opts.map((o, i) => o.w + ' ' + l[i])); }); };
C.chemin = (p, bad) => { if (p.lv === 3 && !low(p.cor).startsWith(low(right(p.rows[0])))) bad('the key says ' + p.cor + ', the page ' + right(p.rows[0])); };
C.tour = (p, bad) => { if (p.lv !== 2) return; const m = nb(p.part(/^Dites/)).match(/qui joue : (.*)\./); if (!m) return bad('no queues'); m[1].split(' ; ').forEach((x, i) => { const l = x.split(', '), s = p.say[i], a = /juste après/.test(s) ? 1 : /en dernier/.test(s) ? 3 : /avant le dernier/.test(s) ? 2 : -1; if (l.length !== 4 || !s.startsWith(l[0] + ' ') || right(p.rows[i]) !== l[a]) bad('row ' + (i + 1) + ': ' + s + ' ' + right(p.rows[i]) + ' in ' + l); }); };
/* ---------------------------------------------------------------- the review of 2026-12-22: one rule for every class of fault that a French teacher found */
const bareId = (x) => String(x || '').replace(/~\d+$/, ''), pics = (p, sel) => p.$(sel).find('[data-fwk-pic], [data-vk-pic]').addBack('[data-fwk-pic], [data-vk-pic]').map((_, e) => bareId(p.$(e).attr('data-fwk-pic') || p.$(e).attr('data-vk-pic'))).get();
/** what no page of the batch may say, to the child or to the teacher */
const JAMAIS = [['guilt offered as an answer', /(c'est|sûrement|est) (de )?ma faute/], ['a centre or a telephone number of its own', /antipoison|\b0\d(?: \d\d){4}\b/], ['a quotation inside a quotation', /«[^»]*«/], ['mamie with the name of a child', /mamie (jeanne|inès|léa|awa)\b/], ['a pronoun that is wrong for half of the children', /de quoi a-t-(il|elle) besoin/], ['English', /\bmade with\b/]];
/** the families as they are drawn: women, men, children, is there a grandmother */
const FAMI = { mammapappa: [1, 1, 2, 0], mamma: [1, 0, 1, 0], mormor: [1, 0, 2, 1], familjehem: [1, 1, 3, 0], pappa: [0, 1, 2, 0], tvamammor: [2, 0, 2, 0], tvapappor: [0, 2, 1, 0] };
const fits = (s, [f, m, e, g]) => { const q = low(s); if (/famille d'accueil/.test(q)) return e === 3; if (/grand-mère/.test(q)) return g === 1; if (g) return false; const mm = /deux mamans/.test(q) ? 2 : /une maman/.test(q) ? 1 : 0, pp = /deux papas/.test(q) ? 2 : /un papa/.test(q) ? 1 : 0, k = /deux enfants/.test(q) ? 2 : /(un|son) enfant/.test(q) ? 1 : 0; return f === mm && m === pp && e === k; };
const ADULTE = /maman|papa|nounou|maître|maîtresse|adulte|papi|mamie/;
const REVUE = [
  (p, bad) => { const t = low(p.child + ' ¶ ' + p.teacher); for (const [n, re] of JAMAIS) if (re.test(t)) bad(n + ': ' + t.match(re)[0].slice(0, 60)); if (p.mode === 'familles' && /foulard|voile|barbe|barbu/.test(t)) bad('a family named by a headscarf or a beard'); },
  // the picture that heads a column is no picture of a row; the picture beside a question is no picture among its answers
  (p, bad) => { const heads = pics(p, p.root.find('[data-fwk-pic], [data-vk-pic]').filter((_, e) => !p.$(e).closest('[data-vk-row]').length)); p.rows.forEach((r) => { const at = 'row ' + (r.n + 1) + ': ', lead = bareId(r.lead), opts = pics(p, p.$(r.el).find('[data-vk-opt]')); if (lead && !['hier', 'jardin', 'frise', 'table', 'vote'].includes(p.mode) && heads.includes(lead)) bad(at + 'the picture of the row heads a column: ' + lead); if (lead && p.mode !== 'table' && opts.includes(lead)) bad(at + 'the picture of the question is an answer: ' + lead); }); },
  // il / elle at the head of the spoken line while the answers are both masculine and feminine
  (p, bad) => p.rows.forEach((r) => { const m = low(p.say[r.n]).match(/^(il|elle) (?!y |n'y |fait|pleut|neige|gèle|faut|reste )/); if (!m || r.need !== 1 || p.mode === 'amitie') return; const g = r.opts.map((o) => (/^(une|la) /.test(low(o.w)) ? 'elle' : /^(un|le) /.test(low(o.w)) ? 'il' : '')).filter(Boolean), w = low(right(r)); if (new Set(g).size === 2 && g.filter((x) => x === m[1]).length === 1 && (/^(une|la) /.test(w) ? 'elle' : 'il') === m[1]) bad('row ' + (r.n + 1) + ': the pronoun gives the answer: ' + p.say[r.n]); }),
  // pictures to put in order: never four, three, two, one; a number of their own when other numbered rows are on the page
  (p, bad) => p.rows.forEach((r) => { const o = r.opts.map((x) => x.order).filter(Boolean); if (r.need > 2 && o.length > 2 && p.$(r.el).attr('data-fwk-link') !== '1') { if (p.mode !== 'date' && o.every((x, i) => !i || x === o[i - 1] - 1)) bad('row ' + (r.n + 1) + ': the order is only backwards'); if (p.rows.length > 1 && p.$(r.el).children('[data-vk-opt]').length === o.length && !/ L2$/.test(' ' + (p.mode === 'dejafait' ? 'L2' : '')) && !['date'].includes(p.mode) && p.$(r.el).parent().attr('data-fwk-nr') !== String(r.n + 1) && !p.$(r.el).parent().children('.vk-num').length && !p.$(r.el).children('.vk-num, .vk-cell:has(.vk-num)').length) bad('row ' + (r.n + 1) + ': pictures to put in order without a number'); } }),
  // the sign of a line never names the thing that is asked for
  (p, bad) => { for (const l of p.lire.split('\n')) { const m = low(l).match(/^(?:\d+\. )?ligne (?:de |du |des )?(?:la |l'|le )?([a-zéèœ]+) : (.*)$/); if (m && new RegExp('(^|[^a-zà-ÿœ])' + m[1] + 's?($|[^a-zà-ÿœ])').test(m[2])) bad('the sign of the line is in the sentence: ' + m[1]); } },
  (p, bad) => { if (p.mode === 'familles' && p.lv < 3) p.rows.forEach((r) => { const s = p.say[r.n] || '', o = p.$(r.el).find('[data-vk-opt]').map((_, e) => pics(p, e)[0]).get(), l = o.map((x) => FAMI[x.slice(2)] && fits(s, FAMI[x.slice(2)])); if (l.some((x, i) => x !== r.opts[i].right)) bad('row ' + (r.n + 1) + ': ' + s + ' fits ' + o.filter((_, i) => l[i])); }); },
  (p, bad) => { if (p.mode === 'lieusur' && p.lv < 3) p.rows.forEach((r) => { if (/^s:/.test(r.w) && right(r) === 'pouce levé' && !ADULTE.test(low(p.say[r.n]))) bad('row ' + (r.n + 1) + ': a safe place without an adult: ' + p.say[r.n]); }); },
  (p, bad) => { const t = low(p.lire); if (p.mode === 'regles' && /en même temps/.test(t) && /lit une histoire/.test(t)) bad('two situations that ask for the same rule'); },
  (p, bad) => { if (p.mode === 'table' && p.lv === 1) p.rows.forEach((r) => { const o = p.$(r.el).find('[data-vk-opt]').map((_, e) => pics(p, e)[0]).get(); r.opts.forEach((x, i) => { if ((o[i] === bareId(r.lead)) !== x.right) bad('row ' + (r.n + 1) + ': the model is ' + r.lead + ', marked ' + x.right + ' ' + o[i]); }); }); if (p.mode === 'table' && p.lv === 2) p.rows.forEach((r) => { const n = (r.lead.match(/assis-(\d)/) || [])[1]; if (!n || !right(r).startsWith(n + ' ')) bad('row ' + (r.n + 1) + ': ' + r.lead + ' and ' + right(r)); }); },
  // the wrong rows of arrows stay in the garden and end on an empty square
  (p, bad) => { if (p.mode !== 'fleches' || p.lv !== 1) return; const D = { 'en haut': [0, -1], 'en bas': [0, 1], 'à gauche': [-1, 0], 'à droite': [1, 0] }; p.rows.forEach((r) => { const h = p.$(r.el).find('[data-vk-look]').html() || '', b = h.match(/translate\(([\d.]+) ([\d.]+)\) scale\(([\d.]+)\)/), u = 26 * Number(b[3]); r.opts.forEach((o) => { let x = Math.floor(b[1] / u), y = Math.floor(b[2] / u); for (const t of low(o.w).split(', ')) { const n = /^deux/.test(t) ? 2 : /^trois/.test(t) ? 3 : /^quatre/.test(t) ? 4 : 1, d = D[t.replace(/^\S+ cases? /, '')]; x += n * d[0]; y += n * d[1]; if (x < 0 || y < 0 || x > 3 || y > 3) return bad('row ' + (r.n + 1) + ': the arrows leave the garden: ' + o.w); } }); }); },
];
/** a child who does wrong: another child of the cast in every copy (s:…#*); a page with one fixed child is named by its picture */
const ECART = ['stop', 'bulle', 'solution', 'casque', 'chemin', 'regles', 'disputes', 'lieusur', 'gestes'], EC = {};
const DRAWN = ['hier', 'vote', 'billes', 'quartier L2', 'quartier L3', 'tresor', 'fleches', 'presloin', 'mois', 'frise', 'toietmoi', 'pattes L1', 'jardin L2', 'lieux L3', 'tour L2', 'chemin L3', 'parcours L3', 'oupousse L3'], drawn = (p) => DRAWN.includes(p.mode) || DRAWN.includes(p.mode + ' L' + p.lv);
/** a question whose words must hold the answer: the picture is asked for by its name, and the name is not on the page */
const NAMES = [];
/** de, que, le… before a vowel or a mute h */
const HASP = /^(hibou|hérisson|haricot|haut|hache|hutte|hamster|héros|huit|héron|homard|hanche|hamac|hockey|harpe|hasard|hors|hall|halte|handball|hauteur|hyène|hêtre|harcèlement|harceleur)/i;
const ELIDE = /(^|[^a-zà-ÿœ’-])(de|que|le|la|je|me|te|se|ne|ce|jusque|lorsque|puisque|quoique) ([aeiouyàâäéèêëîïôöùûüœh][a-zà-ÿœ]*)/gi, FREE = /^(oui|onze|onzième|un|une|yaourt|yaourts|yoyo|yo-yo|y|[a-zé]|ou|et|è|on|an|in|en|eu|oi|au|ai|ch)$/i;
const elide = (t) => { const o = []; for (const m of nb(t).matchAll(ELIDE)) if (!HASP.test(m[3]) && !(FREE.test(m[3]) && !/^(on|en|un|une|y)$/i.test(m[3])) && !(/^(un|une)$/i.test(m[3]) && /^(le|la)$/i.test(m[2]))) o.push(m[0].trim()); return o; };
const ART = /^(l'|la |le |les |un |une |des |du |de la |de l'|de |on |il |elle |je |j')/, noun = (s) => { let x = low(s).trim(), y; while ((y = x.replace(ART, '')) !== x) x = y; return x; };
/** the answer stands word for word in the line read aloud; where the picture has to be found by its name it may: SAIDOK */
const SAIDOK = ['duree', 'vote', 'presloin', 'toietmoi', 'date', 'gauchedroite', 'fleches', 'articulations', 'terremer', 'frise', 'familles'];
const said = (s, w) => { const n = noun(w); return n.length > 3 && new RegExp('(^|[^a-zà-ÿœ])' + n.replace(/[.*+?^$()[\]{}|\\]/g, '\\$&') + '($|[^a-zà-ÿœ])').test(low(s)); };
const BEARD = /M-([\d.]+),-([\d.]+) Q-([\d.]+),([\d.]+) -([\d.]+),([\d.]+) L[\d.]+,\6 Q[\d.]+,\4 [\d.]+,-\2 Z/;
const SAID = {};
C.dejafait = (p, bad) => { if (p.lv !== 2) return; const l = nb(p.cor).split('\n'); p.rows.forEach((r, i) => { const w = inOrder(r).map((x, j) => (j + 1) + ' ' + x).join(', '); if (plain(l[i] || '').replace(/\.$/, '') !== plain(w)) bad('row ' + (r.n + 1) + ': the key says ' + l[i] + ', the page ' + w); }); };
/** the key names the answer */
const linked = (k, w) => plain(k).includes(plain(noun(w)));
/** yesterday, today, tomorrow: the key says the same thing in the time of the day that is asked for */
const TEMPS = { 'on peint': ['nous avons peint', 'nous peindrons'], 'on fait de la motricité': ['nous avons fait de la motricité', 'nous ferons de la motricité'], 'on va à la bibliothèque': ['nous sommes allés à la bibliothèque', 'nous irons à la bibliothèque'], 'on fait un gâteau': ['nous avons fait un gâteau', 'nous ferons un gâteau'], 'on jardine': ['nous avons jardiné', 'nous jardinerons'], 'on chante avec les autres classes': ['nous avons chanté avec les autres classes', 'nous chanterons avec les autres classes'], 'on fait des jeux dans l’eau': ['nous avons joué avec l’eau', 'nous jouerons avec l’eau'] };
const intime = (k, w) => { const t = Object.entries(TEMPS).find(([p]) => plain(p) === plain(w)); return t && plain(k).includes(plain(/^demain/.test(low(k)) ? t[1][1] : /^hier/.test(low(k)) ? t[1][0] : t[0])); };
C.tresor = (p, bad) => { if (p.lv !== 1) return; p.rows.forEach((r) => { const s = p.$(r.el).find('[data-vk-look] svg').first(), x = (s.html() || '').match(/<path d="M([\d.]+),([\d.]+) l16,16/), th = s.children('svg').map((_, e) => { const q = p.$(e); return { d: x ? Math.hypot(Number(q.attr('x')) + Number(q.attr('width')) / 2 - Number(x[1]) - 8, Number(q.attr('y')) + Number(q.attr('height')) / 2 - Number(x[2]) - 8) : 0, h: nb(q.html()).replace(/\s/g, '') }; }).get().slice(0, 4).sort((a, b) => a.d - b.d), o = nb(p.$(r.el).find('[data-vk-right] svg').first().html()).replace(/\s/g, ''); if (!x || th.length !== 4 || th[0].d > th[1].d * 0.8 || !o.includes(th[0].h)) bad('row ' + (r.n + 1) + ': the cross is near something else than ' + right(r)); }); };

function faults(html, extra, lvl) {
  const f = [], bad = (m) => f.push(m), p = read(html, extra), flat = (html + extra).replace(/src="[^"]*"/g, ''); if (lvl) p.lv = lvl;
  if (!p.root.length) bad('no page'); if (/undefined|NaN|\[object|\bnull\b/.test(p.child + p.teacher)) bad('a hole in the text');
  { const cells = []; p.$('#c [data-dk] *').each((_, e) => { const t = p.$(e).contents().filter((__, n) => n.type === 'text').text(); if (t.trim()) cells.push(t); }); const el = elide(p.teacher + ' ¶ ' + cells.join(' ¶ ')); if (el.length) bad('no elision: ' + el[0]); }
  if (BEARD.test(html.replace(/data-fwk-nuque/g, ''))) bad('the old hair under the chin');
  if (/[a-zà-ÿ]'[a-zà-ÿ]/i.test(p.child + p.teacher)) bad('a straight apostrophe'); if (/[\u{1F300}-\u{1FAFF}]/u.test(flat)) bad('an emoji'); { const m = p.teacher.match(/.{12}([a-zà-ÿ][?!;])/i) || p.teacher.match(/ {2,}[?!;»]/); if (m) bad('the space before a sign: ' + m[0]); }
  { const m = p.teacher.match(/\b(het|och|der|und|zijn|är|niet)\b/i); if (m) bad('a word of another language: ' + m[0]); }
  if (p.parts.length < 3 || p.parts.some((x) => !x.label || x.text.trim().length < 2)) bad('a part of the teacher page is empty');
  const nums = p.rows.map((r) => r.n); if (new Set(nums).size !== nums.length || nums.some((n, i) => n !== (i ? nums[i - 1] + (p.$(p.rows[i - 1].el).attr('data-fwk-link') ? p.rows[i - 1].need : 1) : 0))) bad('the rows are numbered ' + nums);
  p.rows.forEach((r) => {
    const at = 'row ' + (r.n + 1) + ': ', n = only(r).length; if (n !== r.need) bad(at + n + ' right for ' + r.need);
    const o = only(r).map((x) => x.order).filter(Boolean).sort((a, b) => a - b); const g0 = p.$(r.el).find('[data-fwk-given]').length; if (o.length && o.join() !== o.map((_, j) => j + 1 + g0).join()) bad(at + 'the numbers are not 1, 2, 3');
    if (new Set(r.opts.map((x) => x.w)).size !== r.opts.length) bad(at + 'an answer twice in a row');
    if (r.need === 1 && r.opts.length > 1) {
      const s = p.say[r.n], k = p.key[r.n], w = right(r); if (s === undefined && p.rows.length > 1) bad(at + 'nothing is read aloud'); if (k === undefined && p.rows.length > 1) bad(at + 'no line in the key');
      const nth = /^\d$/.test(w) && s && /\n1 : /.test(s) ? Number(w) : 0;
      if (nth) { const L = s.split('\n')[1].split(/ · (?=\d : )/).map((x) => x.replace(/^\d : /, '')); if (L.length !== r.opts.length || new Set(L).size !== L.length) bad(at + 'the spoken answers ' + L.length); if (k !== 'numéro ' + nth + ', ' + L[nth - 1] && k !== 'numéro ' + nth + ', ' + String(L[nth - 1]).replace(/\.$/, '')) bad(at + 'the key says ' + k + ', the page ' + L[nth - 1]); r.ans = L[nth - 1]; r.wr = L.filter((_, i) => i !== nth - 1); }
      else { r.ans = w; r.wr = wrong(r); }
      if (s && !nth && !SAIDOK.includes(p.mode) && !/pomme de terre/.test(s) && said(s, w) && !r.wr.some((x) => said(s, x))) bad(at + 'the line read aloud names the answer: ' + w + ' in ' + s);
      const T = setOf(p.mode + ' L' + p.lv); if (T) { const q = low(s), cls = T.filter(([, re]) => re.test(q)).map(([c]) => c); if (cls.length !== 1 || cls[0] !== w) bad(at + s + ' is ' + cls + ', the page says ' + w); }
      if (!drawn(p)) { const id = p.mode + ' L' + p.lv + ' | ' + (r.lead || (r.w && r.w !== s ? r.w : '')) + ' | ' + quest(s); SAID[id] = SAID[id] || {}; SAID[id][r.ans] = 1; p.asked = (p.asked || []).concat([[id, r.ans, r.wr]]); if (!FREEZE) { if (ANS[id] === undefined) bad(at + 'a question nobody has confirmed: ' + id); else if (ANS[id] !== r.ans) bad(at + 'the confirmed answer is ' + ANS[id] + ', the page says ' + r.ans); else if (r.wr.includes(ANS[id])) bad(at + 'the right answer stands among the wrong ones'); } }
      if (k && !nth && !drawn(p)) { const kk = plain(k).replace(/\ble premier\b/, 'le 1'), ww = plain(noun(w)), sign = { 'pouce levé': 1, 'pouce baissé': 1 }[w]; if (sign ? !kk.startsWith(ww) : !kk.includes(ww)) { const id = p.mode + ' L' + p.lv + ' | corrigé | ' + (/ : /.test(k) ? k.replace(/^.*? : /, '') : k); SAID[id] = SAID[id] || {}; SAID[id][w] = 1; if (!FREEZE && ANS[id] !== w) bad(at + 'the key says ' + k + ', the page ' + w); } else if (!sign && ww.length > 3 && wrong(r).some((x) => plain(noun(x)).length > ww.length && plain(noun(x)).includes(ww) && kk.includes(plain(noun(x))))) bad(at + 'the key names the wrong one: ' + k); }
    } else if (r.need > 1) { const l = only(r)[0].order ? inOrder(r) : only(r).map((x) => x.w), kk = plain(p.cor); if (!['solo', 'relie'].includes(p.mode) && !l.every((w) => kk.includes(plain(noun(w))))) bad(at + 'the key does not name ' + l.find((w) => !kk.includes(plain(noun(w))))); else if (only(r)[0].order && p.cor.includes('1, ')) { const g0 = p.$(r.el).find('[data-fwk-given]').length, ix = l.map((w, i) => kk.indexOf(`${i + 1 + g0}, ` + plain(w).slice(0, 14))); if (ix.some((x) => x < 0) && l.length > 2 && p.cor.split(' · ').filter((x) => /^(.*\n)?\d, /.test(x)).length >= l.length) bad(at + 'the order in the key: ' + p.cor.slice(0, 80)); } }
  });
  { let at = 0; p.rows.forEach((r) => { const one = p.$(r.el).attr('data-fwk-link') === '1' && r.need > 1; if (one) inOrder(r).forEach((w, i) => { const k = p.key[r.n + i]; if (k === undefined || !linked(k, w)) bad('row ' + (r.n + i + 1) + ': the key says ' + k + ', the line on the page goes to ' + w); at++; }); }); void at; }
  p.rows.forEach((r) => { const k = p.key[r.n]; if (r.need === 1 && r.opts.length > 1 && drawn(p) && k !== undefined && !/^numéro/.test(k) && !(p.mode === 'hier' ? intime : linked)(k, right(r))) bad('row ' + (r.n + 1) + ': the key says ' + k + ', the page ' + right(r)); });
  for (const g of REVUE) try { g(p, bad); } catch (e) { bad('the rule of the review cannot read the page: ' + e.message); }
  p.rows.forEach((r) => { if (r.need === 1 && right(r) === 'pouce baissé' && /^s:/.test(r.w)) { const q = pics(p, r.el)[0] || '', e = EC[p.mode + ' ' + r.w] = EC[p.mode + ' ' + r.w] || new Set(); e.add(q); } });
  if (C[p.mode]) try { C[p.mode](p, bad); } catch (e) { bad('the page cannot be read: ' + e.message); }
  return { f, p };
}

const descBad = (t) => [...t].length < 120 || [...t].length > 170;
function describe(ids) {
  const { buildManifest } = require(path.join(WG, 'emit', 'manifest.js')), { buildDeckHtml } = require(path.join(WG, 'emit', 'deck-html.js')), out = [];
  for (const id of ids) { const t = loadType(id); for (const [d, v0] of [[2, 1], [1, 6], [3, 11]]) { const s = withLevelInstruction(resolveStrings(id, 'fr', t), id, d, 'fr');
    for (let v = v0; v < v0 + 5; v++) { const m = buildManifest({ spec: t, cacheTheme: null, difficulty: d, locale: 'fr', variant: v, unit: null, deckId: 'x', generatedAt: 'x', strings: s, imagesUsed: [], indexable: false, interactive: null }), h = buildDeckHtml({ manifest: m, spec: t, strings: s, locale: 'fr', preview: { dataUri: 'data:,', width: 10, height: 10 } }), $ = cheerio.load(h); out.push([`${id} L${d} copy ${v}`, $('meta[name="description"]').attr('content') || '', $('title').text()]); } } }
  return out;
}
/** the rows of one copy, to be compared with the other copy of the pair: same question, same pictures, same answer (two rows may come back where the bank is small; in presloin the same question is asked about another picture); for the arrows the same way; for the vote the same question */
const paire = (p) => p.rows.filter((r) => r.need === 1 && r.opts.length > 1).map((r) => { const q = quest(p.say[r.n]), w = right(r); return /^(une case|deux cases|trois cases) /.test(w) ? w : p.mode === 'fleches' ? 'x' + r.n + p.root.find('[data-vk-row]').eq(r.n).find('[data-vk-look]').html().replace(/src="[^"]*"/g, '') : p.mode === 'vote' && p.lv === 1 ? q.split('?')[0] : [q, r.w, r.lead, w, r.opts.map((o) => o.w).sort().join('+')].join(' | '); });
const pattern = (p) => p.rows.map((r) => r.opts.map((o) => o.order || (o.right ? 'R' : '.')).join('')).join('/');
(async () => {
  const t0 = Date.now(), types = {}, fr = require(path.join(WG, 'i18n/strings.fr.json')), titles = {};
  for (const x of Object.values(fr.types || fr)) if (x && x.title) titles[x.title] = (titles[x.title] || 0) + 1;
  for (const id of IDS) {
    let t; try { t = loadType(id); } catch (e) { ok(false, id + ' does not load: ' + e.message); continue; } types[id] = t;
    const S = resolveStrings(id, 'fr', t), own = [1, 2, 3].map((l) => withLevelInstruction(S, id, l, 'fr')), sk = t.skillSentence && t.skillSentence.fr;
    ok(titles[S.title] === 1, id + ' title used ' + titles[S.title] + ' times: ' + S.title); ok(nb(S.title) === REG[id].title.replace(/'/g, '’'), id + ' the title of the strings is not the one of the page: ' + S.title); ok([...S.title].length <= 70, id + ' title too long');
    ok(new Set(own.map((x) => x.instruction)).size === 3, id + ' level instructions'); ok(S.instruction === own[1].instruction, id + ' the general instruction is the one of level 2');
    ok(!elide([S.title, sk && sk.full].concat(own.map((x) => x.instruction)).join(' ¶ ')).length, id + ' no elision'); ok(own.every((x) => x.instruction && [...x.instruction].length <= 100), id + ' an instruction of more than 100 characters');
    ok(sk && sk.full.length >= 120 && sk.full.length <= 170 && sk.short.length >= 40 && sk.short.length <= 80, id + ' skill sentence ' + (sk && sk.full.length + ' ' + sk.short.length)); ok(t.ageRangeByLocale && t.ageRangeByLocale.fr === '5-7', id + ' ages');
    if (NEW[id]) { let threw = false; try { t.build({ difficulty: 1, locale: 'de' }, { rng: makeRng(1) }); } catch (e) { threw = true; } ok(threw && t.onlyLocales.join() === 'fr', id + ' prints another language'); }
  }
  { const D = describe(IDS); for (const [n, t, ti] of D) { ok(!descBad(t), `${n}: a description of ${[...t].length} characters: ${t}`); ok(ti && [...ti].length <= 100, `${n}: a title of ${[...ti].length} characters`); } console.log('descriptions: ' + D.length + ' copies, ' + Math.min(...D.map((x) => [...x[1]].length)) + ' to ' + Math.max(...D.map((x) => [...x[1]].length)) + ' characters'); }
  let pages = 0; const clean = {}, wrongOnes = {};
  for (const id of IDS) for (const lv of [1, 2, 3]) {
    if (!types[id]) continue; const nm = id + ' L' + lv, seen = {}, pos = {}, sigs = []; let last = null, three = 0, p1 = null;
    for (let s = 1; s <= SEEDS; s++) {
      let b; try { b = build(types[id], lv, s); } catch (e) { seen['throws: ' + e.message] = s; continue; }
      if (s < 6) { const w = build(types[id], lv, s, s + 5); if (w.bodyHtml !== b.bodyHtml) seen['the wave numbers its copies through the levels and gets another page'] = s; }
      pages++; const { f, p } = faults(b.bodyHtml, b.extraPages[0].bodyHtml, lv); f.forEach((x) => { seen[x] = seen[x] || s; }); if (s === 1) clean[nm] = b;
      (p.asked || []).forEach(([q, , w]) => { wrongOnes[q] = wrongOnes[q] || new Set(); w.forEach((x) => wrongOnes[q].add(x)); });
      sigs.push(b.bodyHtml.replace(/src="[^"]*"/g, '') + p.teacher);
      const at = p.rows.filter((r) => r.need === 1 && r.opts.length > 1).map((r) => { const j = r.opts.findIndex((o) => o.right), k = r.opts.length; (pos[k] = pos[k] || Array(k).fill(0))[j]++; return j + '/' + k + '/' + r.box; }), pt = pattern(p);
      if (s % 2 === 0 && s <= 6 && last && pt && pt.length > 3 && pt === last) seen['the pair has one order of answers ' + pt.slice(0, 40)] = s; last = pt;
      { const sg = paire(p); if (s % 2 === 0 && s <= 4 && p1) { const d = sg.filter((x) => p1.includes(x)); if (d.length > (['fleches', 'vote'].includes(p.mode) ? 0 : p.mode === 'presloin' ? 9 : 2)) seen['the pair has rows in common: ' + d.length + ' ' + d[0].slice(0, 160)] = s; } p1 = sg; }
      if (at.some((x, i) => i > 1 && x === at[i - 1] && x === at[i - 2])) three++;
    }
    ok(!Object.keys(seen).length, nm + ': ' + Object.entries(seen).slice(0, 5).map(([m, s]) => m + ' (seed ' + s + ')').join(' | '));
    ok(new Set(sigs.slice(0, 5)).size === 5, nm + ': the five copies are not five pages');
    for (const [k, a] of Object.entries(pos)) { const n = a.reduce((x, y) => x + y, 0); if (n > 300) ok(a.every((x) => x / n > 0.55 / k && x / n < 1.45 / k), nm + ' places ' + a.map((x) => (x / n).toFixed(2))); }
    ok(three / SEEDS < 0.03, nm + ': the same place three times running on ' + three + ' pages');
  }
  { const all = {}; for (const [k, e] of Object.entries(EC)) { const [mode, w] = k.split(' '); if (/#\*$/.test(w)) { ok(SEEDS < 40 || e.size > 3, 'the child who does wrong is always the same: ' + k + ' ' + [...e]); e.forEach((q) => { const c = q.slice(-1); all[c] = (all[c] || 0) + 1; }); } else if (/#\d$/.test(w)) ok(!ECART.includes(mode), 'one fixed child does wrong: ' + k); }
    const v = Object.values(all); if (!ONLY.length && SEEDS >= 40) ok(v.length === 8 && Math.max(...v) < 2 * Math.min(...v), 'wrong behaviour by child: ' + JSON.stringify(all)); }
  for (const [q, a] of Object.entries(SAID)) { const l = Object.keys(a); ok(l.length === 1, 'two answers for one question: ' + q + ' => ' + l.join(' / ')); if (l.length === 1) { NEWANS[q] = l[0]; ok(!(wrongOnes[q] && wrongOnes[q].has(l[0])), 'the right answer is a wrong one elsewhere: ' + q); } }
  if (FREEZE) { if (ONLY.length) Object.assign(NEWANS, { ...ANS, ...NEWANS }); fs.writeFileSync(AFILE, JSON.stringify(Object.fromEntries(Object.entries(NEWANS).sort(([a], [b]) => (a < b ? -1 : 1))), null, 0).replace(/","/g, '",\n"') + '\n'); console.log('answers written: ' + Object.keys(NEWANS).length); }
  else console.log('questions read and confirmed: ' + Object.keys(SAID).length + ' of ' + Object.keys(ANS).length + ' in the list');
  console.log('pages: ' + pages + ' built and read (' + SEEDS + ' seeds a level)');
  let kill = 0, pois = 0; const judge = (n, hit) => { pois++; if (hit) kill++; ok(hit, 'POISON ' + n + ' survived'); };
  if (!args.includes('--no-poison') && !FREEZE) {
    const F = (nm, h, x) => faults(h, x, Number(nm.slice(-1))).f;
    for (const [nm, b] of Object.entries(clean)) {
      const H = b.bodyHtml, X = b.extraPages[0].bodyHtml; ok(!F(nm, H, X).length, 'CONTROL ' + nm + ' is not clean');
      judge(nm + ' a hole in the text of the teacher', F(nm, H, X.replace('</div></div>', ' undefined</div></div>')).length > 0); judge(nm + ' a straight apostrophe', F(nm, H, X.replace('’', "'")).length > 0);
      const rs = read(H, X).rows; if (!rs.length) continue;
      judge(nm + ' the right answer taken away', F(nm, H.replace(' data-vk-right="1"', ''), X).length > 0);
      const $ = cheerio.load(H, null, false), row = $('[data-vk-row]').filter((_, r) => $(r).attr('data-vk-need') === '1' && $(r).find('[data-vk-opt]').length > 1).first();
      if (row.length) { const o = row.find('[data-vk-opt]'), j = o.toArray().findIndex((e) => $(e).attr('data-vk-right')); o.eq(j).removeAttr('data-vk-right'); o.eq((j + 1) % o.length).attr('data-vk-right', '1'); judge(nm + ' another answer marked', F(nm, $.html(), X).length > 0); }
      const $2 = cheerio.load(H, null, false), r2 = $2('[data-vk-order="1"]').first(); if (r2.length) { const q = r2.closest('[data-vk-row]').find('[data-vk-order="2"]'); r2.attr('data-vk-order', '2'); q.attr('data-vk-order', '1'); judge(nm + ' two numbers changed over', F(nm, $2.html(), X).length > 0); }
      if (/<b>|\d\. /.test(X) && rs.some((r) => r.need === 1) && read(H, X).key.filter(Boolean).length > 1) { const k = read(H, X).key, i = k.findIndex((x, n) => x && k[n + 1] && x !== k[n + 1] && rs[n] && rs[n + 1]); if (i >= 0) { const xx = X.replace(/&nbsp;/g, '\u00a0'), swap = xx.replace(new RegExp(`(${i + 1})(\\s?:\\s)(?=[^<]*Corrig|[^<])`, 'g'), '$1$2'); void swap; } }
    }
    const one = (nm, n, fn) => { const b = clean[nm]; if (!b) return; const [h, x] = fn(b.bodyHtml, b.extraPages[0].bodyHtml), ch = h !== b.bodyHtml || x !== b.extraPages[0].bodyHtml; judge(nm + ' ' + n + (ch ? '' : ' (nothing changed)'), ch && F(nm, h, x).length > 0); }, X = (a, c) => (h, x) => [h, x.replace(a, c)], H = (a, c) => (h, x) => [h.replace(a, c), x];
    one('K-073 L1', 'another number in the date', X(/(Nous\s?sommes le [a-z]+) [a-zéè-]+/, '$1 trois')); one('K-073 L3', 'tomorrow for yesterday', X(/Et demain/, 'Et hier')); one('K-091 L1', 'before for after', X(/juste après/, 'juste avant')); one('K-091 L3', 'one cake more', H(/<span data-fwk-obj="gateau"/, '<span data-fwk-obj="gateau"></span>'.repeat(12) + '<span data-fwk-obj="gateau"'));
    { const q = (id, lv, a, b) => { if (!types[id]) return; const A = paire(read(build(types[id], lv, a).bodyHtml, build(types[id], lv, a).extraPages[0].bodyHtml)), B = paire(read(build(types[id], lv, b).bodyHtml, build(types[id], lv, b).extraPages[0].bodyHtml)); judge(id + ' L' + lv + ' the same copy twice in a pair', A.length > 0 && A.filter((x) => B.includes(x)).length === A.length); }; q('K-958', 1, 1, 1); q('K-958', 3, 1, 1); q('K-966', 1, 1, 1); q('K-964', 1, 1, 1); }
    one('K-072 L1', 'another day', X(/c’est mercredi|c’est mardi/, 'c’est jeudi')); one('K-974 L1', 'another number of marbles', H(/avec \d+ billes(" data-vk-right)/, 'avec 1 billes$1')); one('K-966 L1', 'a point more on the other side', (h, x) => { const $ = cheerio.load(h, null, false), o = $('[data-vk-row="0"] [data-vk-opt]').not('[data-vk-right]').first(), d = o.find('span').first(); for (let i = 0; i < 12; i++) d.after(d.clone()); return [$.html(), x]; });
    one('K-723 L2', 'another place on the plan', X(/en face d[^,]+,/, 'en face de la mer,')); one('K-958 L1', 'the bee starts elsewhere', H(/translate\([\d.]+ [\d.]+\)/, 'translate(1 1)')); one('K-293 L1', 'the near one changed', H(/data-fwk-near="(\d)"/, (m, d) => `data-fwk-near="${1 - d}"`)); one('K-045 L2', 'another thing in the glass', X(/Du riz|Du sable|Du sel|Des lentilles|De la semoule|Du sucre roux|Du sucre en poudre|Un morceau de sucre/, 'De l’encre bleue'));
    one('K-808 L3', 'a question nobody confirmed', X(/Que fais-tu/, 'Que ferais-tu')); one('K-973 L1', 'the line names the insect', (h, x) => { const p = read(h, x), w = right(p.rows[0]); return [h, x.replace(/(1\.\sLigne[^<:]*:\s)/, '$1' + w + ' ')]; }); one('K-138 L3', 'the short one is called the longest', (h, x) => [h.replace(/data-vk-w="[^"]*"( data-vk-right="1")/, 'data-vk-w="éternuer"$1'), x]);
    one('K-711 L3', 'another number in the key', X(/numéro\s(\d)/, (m, d) => m.replace(d, String((Number(d) % 3) + 1)))); one('K-092 L3', 'the frieze in order', (h, x) => { const $ = cheerio.load(h, null, false), o = $('[data-vk-opt]'), w = ['la rentrée : le cartable', "l'automne : les feuilles tombent", 'la galette', 'on sème au potager', 'la fête de fin d’année']; o.each((i, e) => $(e).attr('data-vk-w', w[i])); return [$.html(), x]; });
    // one poison for every class of the review
    one('K-707 L3', 'guilt offered as an answer', X(/(À qui en parler)/, 'C’est ma faute. $1')); one('K-806 L1', 'a centre number', X(/le 15/, 'le 15 ou le centre antipoison')); one('K-808 L1', 'a quotation inside a quotation', X(/(À lire[^]*?1\.\s)/, '$1« Il dit : « non » » ')); one('K-714 L1', 'a family named by a beard', X(/une maman|un papa/, 'un papa barbu')); one('K-714 L1', 'another family in the sentence', X(/Dans cette famille[^<]*?\./, 'Dans cette famille, il y a trois mamans.'));
    one('K-716 L2', 'the head of a column in a row', (h, x) => { const $ = cheerio.load(h, null, false); $('[data-vk-look] [data-fwk-pic], [data-vk-look] [data-vk-pic]').first().removeAttr('data-vk-pic').attr('data-fwk-pic', 'o:ico-autrefois'); return [$.html(), x]; }); one('K-786 L1', 'the question shows an answer', (h, x) => { const $ = cheerio.load(h, null, false), r = $('[data-vk-row]').filter((_, e) => $(e).find('[data-vk-look] [data-fwk-pic], [data-vk-look] [data-vk-pic]').length && $(e).find('[data-vk-opt] [data-fwk-pic], [data-vk-opt] [data-vk-pic]').length).first(), a = r.find('[data-vk-opt] [data-fwk-pic], [data-vk-opt] [data-vk-pic]').first(), q = a.attr('data-fwk-pic') || a.attr('data-vk-pic'); r.find('[data-vk-look] [data-fwk-pic], [data-vk-look] [data-vk-pic]').first().removeAttr('data-vk-pic').attr('data-fwk-pic', q || 'none'); return [$.html(), x]; });
    one('K-808 L2', 'the strip of pictures loses its number', (h, x) => { const $ = cheerio.load(h, null, false); $('[data-fwk-nr]').removeAttr('data-fwk-nr').children('.vk-num').remove(); return [$.html(), x]; }); one('K-808 L2', 'the order only backwards', (h, x) => { const $ = cheerio.load(h, null, false), o = $('[data-vk-order]'); o.each((i, e) => $(e).attr('data-vk-order', String(o.length - i))); return [$.html(), x]; });
    one('K-804 L1', 'a safe place without an adult', X(/Une maman les regarde|Leur nounou les regarde|La maîtresse est là|avec un adulte|Un papa les regarde/g, 'Il fait beau')); one('K-969 L1', 'another model on the left', H(/data-fwk-pic="o:couvert#[a-z]+(~2)?"/, 'data-fwk-pic="o:couvert#rien"')); one('K-958 L1', 'arrows out of the garden', H(/data-vk-w="[^"]*"(?! data-vk-right)/, 'data-vk-w="quatre cases en haut"'));
    one('K-963 L1', 'the pronoun gives the answer', X(/Cet animal/g, 'Elle')); one('K-786 L1', 'a pronoun for half of the children', X(/(À lire)/, '$1 De quoi a-t-il besoin')); one('K-808 L3', 'the sign of the line in the sentence', X(/(Ligne d[eu] (?:la\s|l’)?)([a-zéœ]+)(\s:\s)/, '$1$2$3Le $2. '));
    judge('a description of 119 characters', descBad('x'.repeat(119))); judge('a description of 171 characters', descBad('x'.repeat(171)));
    for (const [n, t] of [['de Awa', 'Le vélo de Awa.'], ['que il', 'Dis ce que il fait.'], ['le herbe', 'Regarde le herbe.']]) judge('elision: ' + n, elide(t).length > 0);
    for (const t of ['Le vélo d’Awa', 'le hérisson et le hibou', 'une feuille de hêtre', 'Entoure-le aussi', 'que oui']) ok(!elide(t).length, 'elision: a clean text is refused: ' + t);
  }
  let ren = 0, swept = 0;
  if (!args.includes('--no-render') && !FREEZE) {
    const puppeteer = require(require.resolve('puppeteer', { paths: [WG] })), { renderInstance } = require(path.join(WG, 'render', 'render-instance.js'));
    const OUT = fs.mkdtempSync(path.join(os.tmpdir(), 'fr-world-k-')); let browser = await puppeteer.launch({ headless: 'new' }), page = await browser.newPage(), used = 0;
    const put = (h, x) => page.evaluate(async (a, b) => { document.querySelector('main.ws-body').innerHTML = a; if (b !== null) document.querySelector('[data-lcs-extra-page] [data-vk-adultpage]').outerHTML = b; await Promise.all([...document.images].map((i) => i.decode().catch(() => 0))); }, h, x);
    try {
      for (const id of IDS) for (const lv of [1, 2, 3]) {
        const t = types[id]; if (!t) continue; const s = withLevelInstruction(resolveStrings(id, 'fr', t), id, lv, 'fr'), nm = id + ' L' + lv;
        if (++used % 30 === 0) { await browser.close().catch(() => 0); browser = await puppeteer.launch({ headless: 'new' }); page = await browser.newPage(); }
        let r; for (let go = 0; go < 2 && !r; go++) try { r = await renderInstance({ type: t, theme: null, difficulty: lv, locale: 'fr', strings: { title: s.title, instruction: s.instruction, source: 'locale' }, variant: 1, page, outDir: OUT, baseName: 'x' }); } catch (e) { if (go) ok(false, nm + ' render: ' + e.message); await browser.close().catch(() => 0); browser = await puppeteer.launch({ headless: 'new' }); page = await browser.newPage(); }
        if (!r) continue; ren++; const f = [].concat(r.qa.lints || [], r.qa.verify || []), foot = await page.evaluate(() => document.body.innerText).catch(() => ''); if (/made with/i.test(foot)) f.push('an English foot'); ok(!f.length, nm + ' render: ' + f.slice(0, 3).join(' | '));
        const bad = []; for (let v = 2; v <= SWEEP; v++) { const b = build(t, lv, v); await put(b.bodyHtml, b.extraPages[0].bodyHtml); swept++; for (const x of await t.verify(page)) bad.push('copy ' + v + ': ' + x); } ok(!bad.length, nm + ' layout: ' + bad.slice(0, 3).join(' | '));
        if (id === 'K-973' && lv === 1 && !args.includes('--no-poison')) {
          const b = build(t, lv, 1), P = async (n, fn, re) => { await put(b.bodyHtml, b.extraPages[0].bodyHtml); await page.evaluate(fn); const g = await t.verify(page); judge('render: ' + n, g.some((x) => re.test(x))); };
          await put(b.bodyHtml, b.extraPages[0].bodyHtml); ok(!(await t.verify(page)).length, 'CONTROL render is not clean');
          await P('a picture of 30 px', () => { const i = document.querySelector('[data-vk-opt] img'); i.style.width = i.style.height = '30px'; }, /a picture 30 px/);
          await P('a cell pushed over the next', () => { document.querySelector('[data-vk-opt]').style.left = '160px'; }, /./);
          await P('small print for the teacher', () => { document.querySelector('[data-lcs-extra-page] [data-vk-adult]').style.fontSize = '11px'; }, /11 pt/);
          await P('a right answer gone', () => document.querySelector('[data-vk-right]').removeAttribute('data-vk-right'), /0 right answers/);
        }
      }
    } finally { await browser.close().catch(() => 0); fs.rmSync(OUT, { recursive: true, force: true }); }
    console.log('render: ' + ren + ' pages through the print pipeline, ' + swept + ' more copies measured');
  }
  console.log('poisons killed: ' + kill + ' of ' + pois);
  console.log((fails.length ? 'FAIL' : 'PASS') + ': ' + pass + ' assertions passed, ' + fails.length + ' failed (' + ((Date.now() - t0) / 1000).toFixed(0) + ' s)');
  fails.slice(0, Number(process.env.GATE_SHOW || 40)).forEach((x) => console.log('  x ' + x.slice(0, 330)));
  process.exit(fails.length ? 1 : 0);
})();
