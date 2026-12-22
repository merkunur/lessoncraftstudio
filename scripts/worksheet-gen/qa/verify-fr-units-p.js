#!/usr/bin/env node
/**
 * verify-fr-units-p.js: the gate of batch fr-units-p (the French theme year of petite and moyenne section, 3 to 5 years, Daily
 * Teaching System, 2026-12-22): the 31 native pages of types/_shared/native/fr.units-p.js.
 *
 *   node qa/verify-fr-units-p.js [--seeds=400] [--sweep=8] [--no-render] [--no-poison] [--only=K-768,...]
 *
 *   1  registry  every type loads and prints French; title used once in the French strings; three different level instructions of at
 *                most 85 characters; skill sentence 120-170 characters; ages 3-5
 *   2  pages     SEEDS seeds a level, read from the finished page and its page "Pour l'enseignant": every answer is judged again by
 *                the facts written in THIS file (never by the bank); counts are counted on the page; patterns are continued again from
 *                the printed part; the key says what the page says; the text is whole and has its French spaces; copies 1-5 differ
 *   3  tells     over the seeds every place holds the answer in its share
 *   4  render    every type x level through the print pipeline (lints + the kit's verify), then SWEEP more copies swapped in
 *   5  poisons   spoiled pages must fail, beside a clean control
 */
'use strict';
const path = require('path'), fs = require('fs'), os = require('os');
const WG = path.join(__dirname, '..');
const cheerio = require(require.resolve('cheerio', { paths: [WG] }));
const { makeRng, instanceSeed } = require(path.join(WG, 'lib', 'rng.js'));
const { loadType } = require(path.join(WG, 'lib', 'load-types.js'));
const { resolveStrings, withLevelInstruction } = require(path.join(WG, 'i18n', 'strings.js'));
const { PAGES: REG } = require(path.join(WG, 'types/_shared/native/_fr-units-p-pages.js'));
const args = process.argv.slice(2), opt = (k, d) => { const a = args.find((x) => x.startsWith('--' + k + '=')); return a ? a.slice(k.length + 3) : d; };
const SEEDS = Number(opt('seeds', 400)), SWEEP = Number(opt('sweep', 8)), ONLY = opt('only', ''), IDS = Object.keys(REG).filter((x) => !ONLY || ONLY.split(',').includes(x));
let pass = 0; const fails = []; const ok = (c, m) => { if (c) pass++; else fails.push(m); return c; };
const build = (t, lv, s) => { const b = t.build({ theme: null, difficulty: lv, locale: 'fr' }, { rng: makeRng(instanceSeed({ typeId: t.id, theme: null, difficulty: lv, seedEpoch: 1, variant: s })), variant: s, seedVariant: s }); return b.strings ? { ...b, meta: { ...b.meta, instruction: b.strings.instruction } } : b; };
const L = (s) => s.split('; ');

/* ---------------------------------------------------------------- the facts, written here a second time */
/** true and false choices: every offered word must stand in exactly one of the two lists */
const TRUE = {
  svamp: L('l’adulte; le savon et l’eau'), reflex: L('l’enfant au gilet à bandes brillantes; l’enfant qui porte des réflecteurs; le petit réflecteur; le gilet à bandes brillantes; le brassard brillant'),
  brand: L('le camion; le tuyau; l’échelle; la tenue de feu; l’extincteur'), groda: L('la mouche; le nénuphar; les roseaux; les pierres'),
  vatten: L('l’enfant en gilet avec un adulte; l’enfant et l’adulte, tous les deux en gilet; l’enfant avec un adulte'),
};
const FALSE = {
  svamp: L('l’écureuil; le lièvre; le ballon'), reflex: L('l’enfant en habits foncés; l’enfant en habits clairs; le pantalon; le chapeau; le tee-shirt; le pull; les moufles; la veste bleue'),
  brand: L('la banane; la tulipe; le crayon; la guitare; la glace; le puzzle'), groda: L('la glace; l’oreiller; la chaussette; la guitare; la voiture; le crayon'),
  vatten: L('l’enfant seul avec un ballon; l’enfant seul avec un seau; l’enfant seul avec un ours; l’enfant en gilet, sans adulte; l’enfant avec un adulte, sans gilet; deux enfants sans adulte'),
};
/** who may go where (Santé publique France: one adult within reach): the life jacket on the jetty and in the boat, on the beach an adult */
const READY = { 's:plbrygga': ['vu', 'vv'], 's:plbat': ['vu', 'vv'], 's:fr_plage': ['wv', 'uv', 'adulte'] };
/** steps in the order in which they happen; a page may leave steps out, never change them over */
const ORDER = {
  mos: [L('laver les pommes; couper les pommes; faire cuire (un adulte); écraser'), L('mettre la farine, les œufs et le lait; mélanger la pâte; faire cuire (un adulte); plier la crêpe')],
  svamp: [L('l’enfant trouve un champignon; il le montre à un adulte; il se lave les mains')], skal: [L('l’épluchure de pomme; le compost et les vers; la terre; la plante')],
  hallen: [L('chaussettes; bottes; moufles'), L('tee-shirt; pull; manteau; moufles'), L('pantalon; bottes; moufles')],
  chant: [L('la souris verte court dans l’herbe; trempez-la dans l’huile; trempez-la dans l’eau; ça fera un escargot'), L('le cerf regarde par la fenêtre; le lapin vient frapper à la porte; le cerf ouvre la porte; ils se serrent la main')],
};
/** what must be on before what */
const BEFORE = [['chaussettes', 'bottes'], ['tee-shirt', 'pull'], ['pull', 'manteau'], ['pantalon', 'bottes'], ['manteau', 'moufles'], ['bottes', 'moufles'], ['tee-shirt', 'manteau'], ['pull', 'moufles']];
const PLURAL = { chaussettes: 'les chaussettes', 'tee-shirt': 'le tee-shirt', bottes: 'les bottes', moufles: 'les moufles', pull: 'le pull', manteau: 'le manteau', pantalon: 'le pantalon' };
const TRACKS = { 'le lièvre': /deux grandes marques et deux petites/, 'le renard': /petites pattes, l’une derrière l’autre/, 'la pie': /trois doigts devant, un doigt derrière/, 'le chevreuil': /sabots fendus/, 'les bottes': /semelles/ };
const HOLDS = { 'la cuillère': 0.015, 'la louche': 0.1, 'la tasse': 0.15, 'le verre': 0.2, 'le bol': 0.4, 'le pichet': 1, 'la petite casserole': 1, 'la marmite': 4, 'l’arrosoir': 5, 'le seau': 10 }; // litres
const TONGUE = { 'Frère Jacques': 'français', 'Sur le pont d’Avignon': 'français', 'Ah ! vous dirai-je, maman': 'français', 'Twinkle, Twinkle, Little Star': 'anglais', 'Alle meine Entchen': 'allemand', 'Un elefante se balanceaba': 'espagnol', 'Se canta': 'occitan', 'Tri martolod': 'breton', 'Bruder Jakob': 'allemand', 'Fra Martino': 'italien' };
const BIRDS = { bort: L('l’hirondelle; le coucou; le rossignol'), kvar: L('la mésange charbonnière; la mésange bleue; la pie') };
const PLAY = { 'le ballon': 'le jeu de ballon', 'la corde': 'la corde à sauter', 'les cubes': 'la construction', 'le vélo': 'la piste des vélos', 'la pelle': 'le bac à sable' };
const FLOWER = { prastkrage: 'marguerite', smorblomma: 'bouton-d’or', blaklint: 'bleuet', klover: 'trèfle', blad: 'feuille' }, FOREST = { kotte: 'pomme de pin', lov: 'feuille', sten: 'caillou', ekollon: 'bâton', pinne: 'bâton', baton: 'bâton' };
const DECO = { kula: 'la boule', fr_sucre: 'le sucre d’orge', hjarta: 'le cœur', stjarna: 'l’étoile', klocka: 'la clochette' };
const COLOUR = { r: 'rouge', g: 'jaune', b: 'bleu', gr: 'vert', l: 'violet' }, HEX = { '#E2574C': 'rouge', '#F4C542': 'jaune', '#4A7BD0': 'bleu', '#5FAF5B': 'vert', '#8E6CC5': 'violet' }, SHAPE = { triangle: 'triangle', carre: 'carré', rond: 'rond' };
const RECIPE = { pommes: [2, 6], 'petits verres d’eau': [2, 2], 'petit verre d’eau': [1, 1], 'petite cuillère de cannelle': [1, 1], œufs: [3, 4], 'verres de farine': [2, 3], 'verres de lait': [3, 4], 'cuillère d’huile': [1, 2] }, NUM = ['zéro', 'un', 'deux', 'trois', 'quatre', 'cinq', 'six'];
/** what the adult must be told on pages where a child could come to harm, or where the law or an authority says it */
const MUST = { svamp: /ne goûte jamais un champignon[^¶]*centre antipoison \(01 45 42 59 59\)[^¶]*15 ou le 112/, vatten: /assez près pour le toucher[^¶]*ne remplacent pas l’adulte/, groda: /protégés par la loi/, matta: /ne peut pas avaler/, lyktor: /Imprimez la feuille en couleur[^¶]*bougies à piles/, agg: /Imprimez la feuille en couleur/, mask: /Imprimez la feuille en couleur/, brand: /18[^¶]*112/, krans: /toxiques/, reflex: /jamais les yeux/, fagelbord: /mi-novembre à la fin mars/, bana: /adulte reste à côté de la poutre/, rymmer: /adulte (reste )?à côté/ };
const NOKEY = /^Pas de corrigé/;
/* ---- the classes of the native review of 2026-12-22 */
/** Nordic things, wrong names, drawings and library pictures that do not belong on a French page of this age */
const NEVER = [[/cornet|combinaison|(^|[^a-zà-ÿ])faons?([^a-zà-ÿ]|$)|biche|baignoire|lance à eau|brille dans le noir|si tu aimes\s*[?.]|s’il aime,|grandeurs se parlent/i, 'a word of the review'], [/vehicles\/fire_truck|clothing\/snowsuit|around[ %20]*the[ %20]*house\/bathtub/i, 'a picture of the review']];
/** drawings known by their first line: the white hare, the snowsuit, the striped cone */
const NEVERDRAWN = [['M44,40 Q34,6 44,4', 'the white hare'], ['M36,30 L18,62 L28,67', 'the snowsuit'], ['M-10,-9 L10,-9 L0,14', 'the striped cone']];
/** what a line may not say while it is read aloud: the name, or a word that only fits one picture (K-990) */
const TELLS = { 'le lièvre': /lièvre|lapin/, 'le renard': /renard|roux/, 'la pie': /pie\b|oiseau|noir et blanc/, 'le chevreuil': /chevreuil|biche|cerf|bois sur/, 'les bottes': /botte|pluie/ };
const CUP = 0.1;   // the coffee cup of K-885, in litres: 12 rings a row
/** the size of the shapes on paper: 96 px an inch */
const CM = 96 / 2.54;

/* ---------------------------------------------------------------- reading a page */
function read(html, extra) {
  const $ = cheerio.load(`<div id="c">${html}</div><div id="t">${extra}</div>`), root = $('#c [data-dk]');
  const parts = $('#t [data-svk-part]').map((_, e) => ({ label: $(e).children().eq(0).text(), text: $(e).children().eq(1).text() })).get(), part = (re) => (parts.find((p) => re.test(p.label)) || { text: '' }).text, list = (t) => t.split('\n').map((x) => x.replace(/^(\d+\.|–) /, '').trim()).filter(Boolean);
  const rows = root.find('[data-vk-row]').map((_, r) => ({ need: Number($(r).attr('data-vk-need')), opts: $(r).find('[data-vk-opt]').map((__, x) => ({ w: $(x).attr('data-vk-w'), right: $(x).attr('data-vk-right') === '1' })).get() })).get();
  return { $, root, mode: String(root.attr('data-dk') || '').replace('svk-', ''), lv: Number(root.attr('data-vk-level')), rows, parts, say: list(part(/^À lire/)), key: list(part(/^Corrigé/)), teacher: parts.map((x) => x.label + ' ¶ ' + x.text).join(' ¶ '), child: root.text() };
}
const plain = (s) => s.replace(/[\u00a0\u202f]/g, ' ');
/** the shortest unit (≤ 3) that makes the printed part; it must be printed at least twice, so that only one thing can come next */
const unitOf = (given) => { for (let n = 1; n <= 3; n++) if (given.length >= 2 * n && given.every((x, i) => x === given[i % n])) return given.slice(0, n); return null; };
const and = (l) => (l.length < 2 ? l.join('') : l.slice(0, -1).join(', ') + ' et ' + l[l.length - 1]);

function faults(html, extra, meta) {
  const p = read(html, extra), f = new Set(), bad = (m) => f.add(m), m = p.mode, $ = p.$, all = p.child + ' ¶ ' + p.teacher, A = (n, sel = '') => p.root.find(`[data-svp-${n}]${sel}`), val = (e, n) => $(e).attr('data-svp-' + n);
  if (!m || !p.lv) bad('no page');
  const hole = all.match(/.{0,20}(undefined|NaN|\[object|null|””|\s,|\.\.(?!\.)|\$\{| {2}\S).{0,10}/); if (hole) bad('the text has a hole: ' + hole[0]);
  const sp = p.teacher.match(/.{0,18}([^\u00a0\u202f\s][:;?!»]|«[^\u00a0\u202f]| [:;?!»]).{0,6}/); if (sp) bad('a French space is missing: ' + sp[0]);
  if (/'/.test(all)) bad('a straight apostrophe'); if (/[åäöø]/i.test(all.replace('Entchen', ''))) bad('a Swedish letter');
  if (/[\u{1F000}-\u{1FFFF}\u2705\u274C]/u.test(all)) bad('an emoji');
  if (!/^Comment faire/.test((p.parts[0] || {}).label || '') || !p.say.length || !p.key.length && m !== 'sanger' || p.parts.some((x) => !x.text.trim())) bad('the page for the adult is not whole');
  if (MUST[m] && !MUST[m].test(plain(p.teacher))) bad('the adult is not told: ' + MUST[m]);
  if (/\b(écris|écrire|écrivez)\b/i.test(p.say.join(' '))) bad('the child is asked to write');
  if (/\b(bravo|faux|évaluation|réussi|note)\b/i.test(all)) bad('a word of marks');
  const say = p.say.map(plain), key = p.key.map(plain), K = key.join(' ¶ ');
  /* the review: nothing Nordic, no false word; every small part with its size; nothing named that is not on the copy */
  for (const [re, why] of NEVER) { const h = (html + ' ' + all + ' ' + ((meta || {}).instruction || '')).match(re); if (h) bad(`${why}: ${h[0]}`); }
  NEVERDRAWN.forEach(([d, w]) => { if (html.includes(d)) bad('a drawing of the review: ' + w); });
  const from0 = A('from').map((_, e) => val(e, 'from')).get();
  plain(all).split(/(?<=[.!?])\s/).filter((x) => /jeton/i.test(x)).forEach((x) => { if (!/gros jetons?/.test(x) || !/bouche/.test(x)) bad('a counter without its size: ' + x.slice(0, 60)); });
  if (m === 'spar') { const T = plain(p.teacher).split(/Pour en parler/)[1] || ''; say.slice(1).forEach((x, i) => { if (TELLS[from0[i]] && TELLS[from0[i]].test(x)) bad('the line says the answer: ' + x); }); Object.keys(TRACKS).forEach((w) => { if (!from0.includes(w) && T.includes(w.replace(/^\S+ |^l’/, ''))) bad('the note names what is not on the copy: ' + w); }); [[/deux par deux/, 'le lièvre'], [/sabots/, 'le chevreuil'], [/semelles/, 'les bottes']].forEach(([re, w]) => { if (re.test(T) !== from0.includes(w)) bad('the talk asks for a track that is not on the copy: ' + w); }); if (/plus grande que/.test(T)) bad('a size that the page does not show'); }
  if (m === 'skord' && p.lv < 3) { const T = plain(p.teacher).split(/Pour en parler/)[1] || '', on = A('count').map((_, c) => val(c, 'thing')).get(); ['tomate', 'citrouille', 'carotte', 'pomme de terre', 'poireau'].forEach((w) => { if (!on.includes(w) && T.includes(w)) bad('the note names what is not on the copy: ' + w); }); }
  if (m === 'rymmer' && p.lv === 3) { const v = A('thing').map((_, e) => val(e, 'thing')).get(); if (v.length !== 3 || new Set(v).size !== 3) bad('three vessels'); v.forEach((w) => { if (!HOLDS[w] || HOLDS[w] > 11.5 * CUP) bad(`${w} takes more than the 12 cups of the row`); if (!K.includes(w)) bad('the key does not say how many cups: ' + w); }); if (!/10 cl/.test(plain(p.teacher))) bad('the size of the cup'); }
  if (m === 'mask') { const e = A('mask'), wide = Number(val(e, 'wide')) / CM, eyes = Number(val(e, 'eyes')) / CM; if (!(wide >= 16 && wide <= 17.9)) bad(`a mask of ${wide.toFixed(1)} cm`); if (!(eyes >= 5.7 && eyes <= 6.3)) bad(`eyes ${eyes.toFixed(1)} cm apart`); }
  if (m === 'gran') { const d = A('down').length; if (p.lv < 3 ? d !== 1 : d < 2) bad(`${d} to cross out on level ${p.lv}`); }
  if (m === 'groda' && /M42,42 L28,34 L20,20/.test(html)) { const s = [...html.matchAll(/scale\(([\d.]+)\)"?>\s*<path d="M42,42 L28,34 L20,20/g)].map((x) => Number(x[1])), n = html.split('M42,42 L28,34 L20,20').length - 1; if (s.length !== n || s.some((x) => x > 0.35)) bad('a fly as big as the frog'); }
  if (m === 'lek' && meta.habits) { const i = plain((meta || {}).instruction || ''); if (!/^(Écoute le loup\. Colorie|Dessine les habits du loup)/.test(i)) bad('the line of the copy does not say what to do with the wolf'); }
  if ((meta || {}).instruction && (meta.instruction.length > 85 || /[^\u00a0\u202f\s][:;?!]/.test(meta.instruction))) bad('the line of the copy');
  /* rows to choose from */
  p.rows.forEach((r) => {
    const R = r.opts.filter((o) => o.right).map((o) => o.w), names = r.opts.map((o) => o.w);
    if (R.length !== r.need) bad(`${R.length} right answers, ${r.need} wanted`); if (R.length === names.length) bad('every choice is right'); if (new Set(names).size !== names.length) bad('a choice twice');
    if (TRUE[m]) names.forEach((w) => { const t = TRUE[m].includes(w), n = FALSE[m].includes(w); if (t === n) bad('no fact for: ' + w); else if (t !== R.includes(w)) bad((t ? 'true but not marked: ' : 'marked but false: ') + w); });
    if (['svamp', 'reflex', 'brand', 'groda'].includes(m)) { R.forEach((w) => { if (!K.includes(w)) bad('the key does not name ' + w); }); names.filter((w) => !R.includes(w)).forEach((w) => { if (K.includes(w)) bad('the key names a wrong answer: ' + w); }); }
    if (['brand', 'groda'].includes(m)) { const s = say.join(' '), at = names.map((w) => s.indexOf(w)); if (at.some((x) => x < 0) || at.some((x, i) => i && x < at[i - 1])) bad('the choices are not read as they are printed'); }
  });
  /* cut and glue */
  if (A('glue').length) {
    const cards = A('card').map((_, e) => ({ w: val(e, 'card'), n: Number(val(e, 'n')) })).get(), slots = A('slot').length, open = A('open').length > 0, on = cards.filter((c) => c.n > 0).sort((a, b) => a.n - b.n).map((c) => c.w);
    if (new Set(cards.map((c) => c.w)).size !== cards.length) bad('a card twice');
    if (!open) {
      if (cards.length > 2 && on.length === cards.length && cards.every((c, i) => c.n === i + 1)) bad('the cards lie in order already');
      const O = (ORDER[m] || []).find((o) => on.every((w) => o.includes(w))); if (!O) bad('no known order for ' + on); else if (on.some((w, i) => i && O.indexOf(w) <= O.indexOf(on[i - 1]))) bad('the wrong order: ' + on);
      const over = cards.filter((c) => !c.n).map((c) => c.w); if (over.some((w) => m !== 'skal' || w !== 'le sac en plastique')) bad('a card without a place'); if ((m === 'skal' && p.lv === 3) !== (over.length === 1)) bad('the thing that is left over');
      if (m === 'skal' && p.lv === 3 && !/\. Le sac en plastique reste de côté\.$/.test(key[3])) bad('the key does not say what is left over');
      if (slots !== on.length + (m === 'chant' && p.lv === 3 ? 1 : 0)) bad(`${slots} places for ${on.length} cards`);
      const kk = key.map((x) => x.replace(/\. Le sac en plastique reste de côté\.$/, '').toLowerCase()); (m === 'hallen' ? on.map((w) => PLURAL[w]) : on).forEach((w, i) => { if (kk[i] !== w.toLowerCase()) bad(`the key has ${kk[i]} at ${i + 1}, not ${w}`); }); if (kk.length !== on.length) bad('the key is short');
      /* the adult never reads the answer: the pictures are named as they are printed (K-145 tells the safety rule on purpose) */
      if (m !== 'svamp') { const line = (say.find((x) => /^Voici (les|la|le) /.test(x)) || '').toLowerCase(), at = cards.map((c) => line.indexOf((m === 'hallen' ? PLURAL[c.w] : c.w.replace(/ \(.*\)$/, '')).toLowerCase())); if (!line || at.some((x) => x < 0) || at.some((x, i) => i && x < at[i - 1])) bad('the pictures are not named as they are printed'); }
    } else {
      if (slots >= cards.length || slots !== p.lv + 2) bad(`${slots} places for ${cards.length} cards to choose from`); if (!new RegExp(`choisit ${['trois', 'quatre', 'cinq'][p.lv - 1]} cartes`).test(plain(p.teacher))) bad('the adult is told another number of cards');
      const s = say.join(' '), at = cards.map((c) => s.indexOf(c.w)); if (at.some((x) => x < 0) || at.some((x, i) => i && x < at[i - 1])) bad('the cards are not read as they are printed');
    }
  }
  if (A('glue').length || A('put').length) { const who = m === 'hallen' ? true : p.lv === 1; if (who && m !== 'hallen' ? !/un adulte découpe /.test(plain(p.teacher)) : !/un adulte découpe |On coupe d’abord le long du grand trait pointillé/.test(plain(p.teacher))) bad('who cuts, and where first'); }
  /* lines */
  const from = A('from').map((_, e) => val(e, 'from')).get(), to = A('to').map((_, e) => val(e, 'to')).get();
  if (from.length && m !== 'flytt') { if (from.slice().sort().join() !== to.slice().sort().join() || new Set(from).size !== from.length) bad('the two sides do not pair up'); if (from.some((x, i) => x === to[i])) bad('a pair lies straight across'); if (from.length !== { krok: null, lek: 4 }[m] && m !== 'krok' && from.length !== p.lv + 2) bad(from.length + ' lines on level ' + p.lv); }
  /* rings to colour: counted on the page */
  A('count').each((_, c) => { const n = Number(val(c, 'count')), e = $(c), seen = m === 'gran' ? A('hang').length - A('down').length : m === 'skord' && p.lv === 3 ? A('spot', `[data-svp-spot="${val(c, 'thing')}"]`).length : e.find('img, svg').length; if (seen !== n) bad(`${seen} things, ${n} rings wanted (${val(c, 'thing')})`); if (e.find('.vk-dot').length !== Number(val(c, 'of')) || n > Number(val(c, 'of')) || n < 1) bad('too few rings'); });
  if (m === 'skord') { const n = A('count').map((_, c) => val(c, 'count')).get().join(); if (key.map((x) => parseInt(x, 10)).join() !== n) bad(`the key counts ${key.join()}, the page ${n}`); A('count').each((i, c) => { const w = val(c, 'thing'), W = new RegExp(w.replace(/^\S+/, (x) => x + 's?')); if (!key[i] || !W.test(key[i])) bad('the key names another thing than ' + w); if (!W.test(say[i])) bad('the row is read differently: ' + w); }); }
  /* patterns */
  const pattern = (given, want, k) => { const u = unitOf(given); if (!u || new Set(u).size < 2) return bad('no pattern in the printed part: ' + given); const w = want.map((_, i) => u[(given.length + i) % u.length]); if (w.join() !== want.join()) bad(`the pattern goes on with ${w}, not ${want}`); if (k !== undefined && k !== w.join(', ')) bad(`the key says ${k}, the pattern ${w.join(', ')}`); };

  /* mode by mode */
  if (m === 'krok') { if (from.length !== [2, 3, 4][p.lv - 1] && from.length !== p.lv + 2) bad(from.length + ' marks'); }
  if (m === 'antal' && (A('figure').length !== [10, 15, 20][p.lv - 1] || A('figure').length !== Number(A('figures').attr('data-svp-figures')))) bad('the number of figures');
  if (m === 'toimoi') { const w = A('thing').map((_, e) => val(e, 'thing')).get(), want = meta.jeux || meta.idees; if (p.lv < 3 && (w.join() !== want.join() || w.length !== [4, 6][p.lv - 1])) bad('the pictures are not the games'); if (p.lv === 1 && A('heart').length !== 4) bad('a heart for every picture'); if (p.lv < 3) { const s = say.join(' '), at = w.map((x) => s.indexOf(x)); if (at.some((x) => x < 0) || at.some((x, i) => i && x < at[i - 1])) bad('the games are not read as they are printed'); } if (!NOKEY.test(key[0])) bad('nothing is wrong here'); }
  if (m === 'kim') {
    const names = (n, a) => $(A(n)).find(`[data-svp-${a}]`).map((_, e) => val(e, a)).get(), was = names('kim', 'thing'), left = names('kimrest', 'left'), r = p.rows[0], gone = r.opts.filter((o) => o.right).map((o) => o.w);
    if (was.length !== p.lv + 2 || was.length !== Number(A('kim').attr('data-svp-kim'))) bad('the number of toys'); if (left.length !== was.length - gone.length || left.some((w) => !was.includes(w))) bad('the toys that are left'); if (was.filter((w) => !left.includes(w)).sort().join() !== gone.slice().sort().join()) bad('another toy is gone');
    if (r.opts.some((o) => !o.right && was.includes(o.w))) bad('a toy that is still there is offered'); if (key[0] !== and(was.filter((w) => gone.includes(w)))) bad('the key names another toy'); if (!say[0].includes('Voici ' + and(was) + '.')) bad('the tray is read differently');
    if (!plain(p.teacher).includes(`Il y avait ${NUM[was.length]} jouets. Il en reste ${NUM[left.length]}`)) bad('the adult counts differently');
  }
  if (m === 'lek') {
    if (from.length) { if (key.length !== 4) bad('the key is short'); key.forEach((k, i) => { const [a, b] = k.split(' : '); if (PLAY[a] !== b || a !== from[i]) bad('wrong game: ' + k); }); }
    if (meta.habits && p.lv < 3) { const w = A('thing').map((_, e) => val(e, 'thing')).get(), s = say.filter((x) => /^« Je mets/.test(x)); if (w.join() !== meta.habits.join() || s.length !== w.length || w.some((x, i) => !s[i].includes(x.replace(/^(le |la |les |l’)/, '')))) bad('the wolf puts on something else'); }
    if (meta.jeux && !meta.jeux.every((w) => say.join(' ').includes(w))) bad('the games are read differently');
  }
  if (m === 'mos' && p.lv < 3) { A('measure').each((_, e) => { const n = Number(val(e, 'measure')), w = val(e, 'thing'), R = RECIPE[w]; if ($(e).find('.vk-dot').length !== n) bad('the rings are not the recipe'); if (!R || n < R[0] || n > R[1]) bad('no fact for the recipe: ' + n + ' ' + w); if (!say.join(' ').includes(`${/^(petite )?cuillère/.test(w) && n === 1 ? 'une' : NUM[n]} ${w}`)) bad('the recipe is read differently: ' + w); }); if (!/seul de la (casserole|poêle)/.test(plain(p.teacher)) || !/PAI/.test(p.teacher)) bad('the adult is not told: the hot pan, the allergies'); }
  if (m === 'sanger') { meta.chansons.forEach((x) => { const [, t, l] = x.match(/^(.+) \((.+)\)$/); if (TONGUE[t] !== l) bad('the language of ' + t); if (p.lv < 3 && !plain(p.child).includes(t)) bad('the song is not printed: ' + t); }); if (new Set(meta.chansons).size !== [3, 2, 3][p.lv - 1]) bad('the number of songs'); if (meta.chansons.some((x) => /Twinkle/.test(x)) && meta.chansons.some((x) => /dirai-je/.test(x))) bad('one tune twice'); }
  if (m === 'lyktor') A('pattern').each((i, r) => { const g = $(r).find('[data-svp-given]').map((_, e) => COLOUR[val(e, 'given')]).get(), w = $(r).find('[data-svp-want]').map((_, e) => COLOUR[val(e, 'want')]).get(); pattern(g, w, key[i]); if (!say[i].includes(': ' + g.join(', ') + '.')) bad('the row is read differently'); });
  if (m === 'agg') A('eggrow').each((i, r) => { const b = $(r).find('[data-svp-band]').map((_, e) => val(e, 'band')).get(), n = b.filter((x) => !x).length, c = val(r, 'eggrow').split(',').map((x) => COLOUR[x]), g = b.filter(Boolean).map((x) => HEX[x]); if (n !== Number(val(r, 'blank')) || b.slice(-n).some(Boolean) || g.join() !== c.slice(0, -n).join()) bad('the bands of the egg'); pattern(g, c.slice(-n), key[i]); if (!say[i].toLowerCase().includes(g.join(', ') + '.')) bad('the egg is read differently'); });
  if (m === 'reflex' && p.lv === 1 && p.rows[0].opts.length !== 2) bad('two pictures'); if (m === 'reflex' && p.lv === 3 && A('figure').length !== 1) bad('the child to draw on');
  if (m === 'spar') { key.forEach((k, i) => { const [h, w] = k.split(' : '); if (!TRACKS[w] || !TRACKS[w].test(h) || w !== from[i]) bad('wrong track: ' + k); }); if (key.length !== from.length || say.length !== from.length + 1) bad('the key is short'); }
  if (m === 'hallen' && p.lv === 1) p.rows.forEach((r, i) => { const y = r.opts.find((o) => o.right).w, n = r.opts.find((o) => !o.right).w; if (!BEFORE.some(([a, b]) => a === y && b === n)) bad(`${y} before ${n}`); if (key[i] !== PLURAL[y]) bad('the key names another garment'); });
  if (m === 'hallen' && p.lv === 1 || m === 'rymmer' && p.lv < 3) p.rows.forEach((r, i) => { const t = say[i].toLowerCase(), a = r.opts.map((o) => t.indexOf(PLURAL[o.w] || o.w)); if (a.some((x) => x < 0) || a[0] > a[1]) bad('the two are not read as they are printed'); });
  if (m === 'cirkel' && (A('circle').length !== [1, 2, 4][p.lv - 1] || !NOKEY.test(key[0]))) bad('the number of circles');
  if (m === 'rymmer' && p.lv < 3) p.rows.forEach((r, i) => { const y = r.opts.find((o) => o.right).w, n = r.opts.find((o) => !o.right).w; if (!(HOLDS[y] >= HOLDS[n] * 1.4)) bad(`${y} holds clearly more than ${n}?`); if (key[i] !== y) bad('the key names another vessel'); });
  if (m === 'groda' && p.lv === 1 && A('put').children().length !== 3) bad('three pictures for the pond');
  if (m === 'gran') { const h = A('hang').map((_, e) => val(e, 'hang')).get(), d = A('down').map((_, e) => val(e, 'down')).get(); if (h.length !== p.lv + 2 || new Set(h).size !== h.length || new Set(d).size !== d.length || d.some((x) => !h.includes(x)) || !d.length) bad('the things on the tree'); if (key[0] !== `À barrer : ${and(meta.bort.map((x) => DECO[x]))}. Dans le sapin, il en reste ${h.length - d.length}.` || meta.bort.slice().sort().join() !== d.slice().sort().join()) bad('the key counts differently'); }
  if (m === 'vatten') {
    if (p.rows.length !== p.lv) bad('the number of places');
    p.root.find('[data-svp-place]').each((i, r) => { const pl = val(r, 'place'), o = (p.lv === 1 ? p.root : $(r)).find('[data-vk-opt]').toArray(); if (!READY[pl]) return bad('no fact for the place ' + pl); o.forEach((e) => { const w = $(e).attr('data-vk-w'), adult = /avec un adulte|et l’adulte/.test(w), vest = /en gilet/.test(w); if ((adult && (vest || pl === 's:fr_plage')) !== ($(e).attr('data-vk-right') === '1')) bad(`${w} at ${pl}`); }); const w = { 's:plbrygga': 'le ponton', 's:plbat': 'le bateau', 's:fr_plage': 'la plage' }[pl]; if (!say[i].includes('Voici ' + w)) bad('the rows are read in another order'); if (p.lv === 2 && key[i] !== p.rows[i].opts.find((x) => x.right).w) bad('the key of row ' + (i + 1)); });
    if (p.lv === 1 && !/adulte/.test(key[0]) || p.lv === 3 && key[0] !== 'sur le ponton et dans le bateau : un gilet et un adulte ; à la plage : un adulte') bad('the key');
  }
  if (m === 'krans') A('wreath').each((i, r) => { const l = $(r).find('[data-svp-given], [data-svp-want]').map((_, e) => ({ w: val(e, 'given') || val(e, 'want'), gap: !val(e, 'given') })).get(), fit = [2, 3].filter((n) => l.length % n === 0).flatMap((n) => { const u = Array.from({ length: n }, (_, k) => { const s = [...new Set(l.filter((x, j) => j % n === k && !x.gap).map((x) => x.w))]; return s.length === 1 ? s[0] : null; }); return u.every(Boolean) ? [u] : []; }); if (fit.length !== 1) return bad(`${fit.length} patterns fit the wreath`); const w = l.map((x, j) => ({ ...x, t: fit[0][j % fit[0].length] })); if (w.some((x) => x.t !== x.w)) bad('a gap holds another flower'); if (w.filter((x) => x.gap).map((x) => FLOWER[x.t]).join(', ') !== key[i]) bad('the key names other flowers'); if (l.slice(0, 2 * fit[0].length).some((x) => x.gap)) bad('fewer than two whole units before the first gap'); if (!say[i].includes(l.slice(0, l.findIndex((x) => x.gap)).map((x) => FLOWER[x.w]).join(', ') + '…')) bad('the wreath is read differently'); });
  if (m === 'fagelbord') { const n = p.rows[0].opts.map((o) => Number(o.w)), t = p.root.find('[data-vk-opt]').map((_, e) => $(e).find('[data-svp-bird]').length).get(); if (n.join() !== t.join()) bad(`${t} birds, ${n} said`); if (p.rows[0].opts.findIndex((o) => o.right) !== n.indexOf(Math.max(...n)) || n.filter((x) => x === Math.max(...n)).length > 1) bad('not the most birds'); if (!key[0].includes(`${Math.max(...n)} oiseaux`)) bad('the key counts differently'); }
  if (m === 'bygg') {
    const b = meta.bygge.split(' ').map((x) => x.match(/^([kltb])([\d.]+?)(\d)(gr|[rbgl])$/)).map((q) => q && { t: q[1], x: Number(q[2]), y: Number(q[3]), w: 'lb'.includes(q[1]) ? 2 : 1 }); if (b.some((x) => !x)) bad('a block that cannot be read'); else {
      if (b.length !== A('block').length || b.length !== Number(A('build').attr('data-svp-build')) || A('need').find('svg').length !== b.length) bad('the number of blocks');
      [['k', 'cube'], ['l', 'brique'], ['t', 'toit'], ['b', 'pont']].forEach(([t, w]) => { const n = b.filter((q) => q.t === t).length, k = Number((key[0].match(new RegExp(`(\\d+) ${w}`)) || [0, 0])[1]); if (n !== k) bad(`${n} ${w}, the key says ${k}`); });
      b.forEach((q) => { if (b.some((z) => z !== q && z.y === q.y && z.x < q.x + q.w && q.x < z.x + z.w)) bad('two blocks in one place'); if (q.y > 0) { const under = b.filter((z) => z.y === q.y - 1 && z.t !== 't' && z.x < q.x + q.w && q.x < z.x + z.w), mid = q.x + q.w / 2; if (!under.length || Math.min(...under.map((z) => z.x)) > mid || Math.max(...under.map((z) => z.x + z.w)) < mid) bad('a block that would fall'); } });
      if ((p.lv === 1 && b.length !== 3) || (p.lv === 2 && (b.length < 4 || b.length > 5)) || (p.lv === 3 && (b.length < 6 || !b.some((q) => q.t === 'b')))) bad('the blocks of level ' + p.lv); }
  }
  if (m === 'matta') { const c = A('mat').children().toArray().map((e) => ({ g: val(e, 'given'), w: val(e, 'want') })), rows = p.lv === 1 ? [c.slice(0, 5), c.slice(5, 10), c.slice(10)] : [c]; if (c.length !== (p.lv === 1 ? 15 : 12)) bad('the number of boxes'); rows.forEach((r, i) => { const g = r.filter((x) => x.g).map((x) => FOREST[x.g]); pattern(g, r.filter((x) => x.w).map((x) => FOREST[x.w]), key[i]); if (g.some((x) => !x)) bad('no name for a treasure'); if (!say[i].includes(': ' + g.join(', ') + '.')) bad('the mat is read differently'); }); }
  if (m === 'mask') { const d = A('deco').map((_, e) => val(e, 'deco')).get(), l = d.filter((x) => /^l:/.test(x)).map((x) => x.split(':')), r = d.filter((x) => /^r:/.test(x)).map((x) => x.split(':')), w = l.map((x) => `un ${SHAPE[x[1]]} ${HEX[x[2]]}`); if (l.length !== [3, 4, 4][p.lv - 1]) bad('the number of shapes'); if (key[0] !== `À droite : ${w.join(', ')}, à la même hauteur qu’à gauche.`) bad('the key names other shapes'); if (!say[0].includes(': ' + w.join(', ') + '.')) bad('the mask is read differently'); if (p.lv === 1 ? r.map((x) => x[1]).join() !== l.map((x) => x[1]).join() || r.some((x) => x[2] !== 'blanc') : r.length) bad('the other half'); }
  if (m === 'tarning') {
    if (meta.nombres) A('move').each((i, e) => { const n = Number(val(e, 'move')), d = Number($(e).find('[data-svp-die]').attr('data-svp-die')), w = val(e, 'thing'); if (d !== n) bad('the die shows another number'); if (p.lv < 3 && ($(e).find('[data-svp-die]').find('circle').length !== n || $(e).find('.vk-dot').length < n)) bad('the dots of the die'); if (p.lv < 3 && key[i] !== `${n} fois : ${w}`) bad('the key counts differently'); if (!say[i].includes(w)) bad('the row is read differently'); });
    else { const R = A('rhythm').map((_, e) => val(e, 'rhythm')).get(); if (new Set(R).size !== R.length || R.length !== [3, 3, 2][p.lv - 1]) bad('the number of rhythms'); A('rhythm').each((i, e) => { const b = $(e).find('[data-svp-beat]').map((_, x) => val(x, 'beat')).get(); if (b.map((x) => x[0]).join('') !== R[i] || b.length !== 4) bad('the rhythm is drawn differently'); if (!say[i].toLowerCase().startsWith(b.join(', ') + '.')) bad('the rhythm is read differently'); }); }
  }
  if (m === 'par') { if (!key[0].includes(`Il y a ${from.length} paires`)) bad('the key counts differently'); const colours = from.map((x) => x.slice(0, 7)); if (p.lv > 1 && new Set(colours).size === colours.length) bad('no two pairs of one colour'); if (!plain(p.teacher).includes(meta.sorte)) bad('the pairs are called something else'); }
  if (m === 'flytt') { const l = A('from').map((_, e) => ({ w: val(e, 'thing'), t: val(e, 'from') })).get(); l.forEach((x) => { if (!BIRDS[x.t] || !BIRDS[x.t].includes(x.w)) bad(`${x.w} – ${x.t}`); const k = key.find((y) => y.startsWith(x.t === 'bort' ? 'Vers le soleil' : 'Vers la mangeoire')); if (!k || !k.includes(x.w)) bad('the key does not name ' + x.w); }); if (l.length !== (p.lv === 1 ? 4 : 6) || l.filter((x) => x.t === 'bort').length !== l.length / 2) bad('the number of birds'); if (to.join() !== 'bort,kvar') bad('the two places'); }
  return { f: [...f], p };
}

(async () => {
  const t0 = Date.now(), types = {}, fr = require(path.join(WG, 'i18n/strings.fr.json')), titles = {};
  for (const x of Object.values(fr.types || fr)) if (x && x.title) titles[plain(x.title)] = (titles[plain(x.title)] || 0) + 1;
  for (const id of IDS) {
    let t; try { t = loadType(id); } catch (e) { ok(false, `${id} does not load: ${e.message}`); continue; } types[id] = t;
    const S = resolveStrings(id, 'fr', t), ins = [1, 2, 3].map((l) => withLevelInstruction(S, id, l, 'fr').instruction), sk = t.skillSentence && t.skillSentence.fr;
    ok(plain(S.title) === REG[id].title && S.title.length <= 70, `${id} title: ${S.title}`); ok(titles[REG[id].title] === 1, `${id} title used ${titles[REG[id].title]} times`);
    ok(new Set(ins).size === 3 && plain(ins.join()) === plain(REG[id].lv.join()), `${id} level instructions`); ok(ins.every((x) => x.length <= 85), `${id} an instruction of ${Math.max(...ins.map((x) => x.length))} characters`); ok(sk && sk.full.length >= 120 && sk.full.length <= 170, `${id} skill sentence ${sk && sk.full.length}`);
    ok((t.ageRangeByLocale || {}).fr === '3-5', `${id} ages ${(t.ageRangeByLocale || {}).fr}`); ok(ins.every((x) => !/[^\u00a0\u202f\s][:;?!]| [:;?!]/.test(x)), `${id} a French space in an instruction`);
  }
  /* pages and tells */
  let pages = 0; const clean = {};
  for (const id of IDS) for (const lv of [1, 2, 3]) {
    if (!types[id]) continue;
    const seen = {}, pos = {}, sigs = [], places = []; let mode;
    for (let s = 1; s <= SEEDS; s++) {
      let b; try { b = build(types[id], lv, s); } catch (e) { seen['throws: ' + e.message] = s; continue; }
      pages++; let r; try { r = faults(b.bodyHtml, b.extraPages[0].bodyHtml, b.meta); } catch (e) { seen['cannot be judged: ' + e.message] = s; continue; } mode = r.p.mode; r.f.forEach((x) => { seen[x] = seen[x] || s; }); if (s <= 2) clean[`${id}|${lv}|${s}`] = b;
      if (s <= 5) sigs.push(b.bodyHtml.replace(/<image[^>]*>/g, '') + r.p.teacher); places.push(r.p.rows.map((q) => q.opts.map((o, i) => (o.right ? i : '')).join('')).join());
      r.p.rows.filter((q) => q.need === 1).forEach((q) => { const k = q.opts.length; (pos[k] = pos[k] || Array(k).fill(0))[q.opts.findIndex((o) => o.right)]++; });
    }
    const T = `${id} ${mode} L${lv}`;
    ok(!Object.keys(seen).length, `${T}: ${Object.entries(seen).slice(0, 4).map(([m, s]) => `${m} (seed ${s})`).join(' | ')}`);
    ok(new Set(sigs).size === Math.min(5, SEEDS) || ['cirkel'].includes(mode), `${T}: copies 1 to 5 repeat`);
    if (places[0] && places[0].replace(/,/g, '')) ok(places[0] !== places[1] || places[2] !== places[3], `${T}: a pair of copies has the answers in the same places`);
    for (const [k, a] of Object.entries(pos)) { const n = a.reduce((x, y) => x + y, 0); if (n >= 300) ok(a.every((x) => x / n > 0.55 / k && x / n < 1.45 / k), `${T} places ${a.map((x) => (x / n).toFixed(2))}`); }
  }
  console.log(`pages: ${pages} built and read (${SEEDS} seeds a level)`);
  /* poisons on the page side */
  let kill = 0, pois = 0; const judge = (n, hit) => { pois++; if (hit) kill++; ok(hit, `POISON ${n} survived`); }, F = (h, x, m) => { try { return faults(h, x, m).f; } catch (e) { return [e.message]; } };
  if (!args.includes('--no-poison')) for (const [k, b] of Object.entries(clean)) {
    const [id, lv, s] = k.split('|'), H = b.bodyHtml, X = b.extraPages[0].bodyHtml, M = b.meta, mode = M.mode, T = `${id} ${mode} L${lv} copy ${s}`, dom = (fn) => { const $ = cheerio.load(H, null, false); return fn($) === false ? null : $.html(); }, P = (n, fn) => { const h = dom(fn); if (h) judge(`${T} ${n}`, F(h, X, M).length > 0); };
    if (!ok(!F(H, X, M).length, `CONTROL ${T} is not clean`)) continue;
    judge(`${T} a hole in the adult's text`, F(H, X.replace('</div></div>', ' undefined</div></div>'), M).length > 0);
    judge(`${T} a French space lost`, F(H, X.replace(/[\u00a0\u202f]([:;?!»])/, '$1'), M).length > 0);
    P('the right answer taken away', ($) => { const o = $('[data-vk-right]'); if (!o.length) return false; o.first().removeAttr('data-vk-right'); });
    P('another answer marked', ($) => { const o = $('[data-vk-right]').first(), n = o.closest('[data-vk-row]').find('[data-vk-opt]').filter((_, e) => !$(e).attr('data-vk-right')).first(); if (!o.length || !n.length) return false; o.removeAttr('data-vk-right'); n.attr('data-vk-right', '1'); });
    P('two steps changed over', ($) => { const a = $('[data-svp-n="1"]'), c = $('[data-svp-n="2"]'); if (!a.length || $('[data-svp-open]').length) return false; a.attr('data-svp-n', '2'); c.attr('data-svp-n', '1'); });
    P('a place to glue taken away', ($) => { const a = $('[data-svp-slot]'); if (!a.length) return false; a.last().remove(); });
    P('a partner taken away', ($) => { const a = $('[data-svp-lines] [data-svp-to]'); if (!a.length) return false; a.last().remove(); });
    P('one thing fewer to count', ($) => { const c = $('[data-svp-count]').first(); if (!c.length) return false; const w = $(`[data-svp-spot="${c.attr('data-svp-thing')}"]`), h = $('[data-svp-hang]'); if (w.length) w.last().attr('data-svp-spot', ''); else if (h.length) h.last().remove(); else c.find('img, svg').last().remove(); });
    P('a missing ring', ($) => { const c = $('[data-svp-count] .vk-dot, [data-svp-measure] .vk-dot'); if (!c.length) return false; c.last().remove(); });
    P('the pattern broken', ($) => { const g = $('[data-svp-given]'); if (!g.length) return false; const o = g.toArray().map((e) => $(e).attr('data-svp-given')), i = g.length > 2 ? 2 : 1; g.eq(i).attr('data-svp-given', o.find((x) => x !== o[i])); });
    P('a wrong thing in the gap', ($) => { const w = $('[data-svp-want]').first(); if (!w.length) return false; w.attr('data-svp-want', $('[data-svp-given]').toArray().map((e) => $(e).attr('data-svp-given')).find((x) => x !== w.attr('data-svp-want'))); });
    P('a band of another colour', ($) => { const w = $('[data-svp-band]').first(); if (!w.length) return false; w.attr('data-svp-band', w.attr('data-svp-band') === '#5FAF5B' ? '#4A7BD0' : '#5FAF5B'); });
    P('a bird on the wrong side', ($) => { const w = $('[data-svp-from="bort"]').first(); if (!w.length) return false; w.attr('data-svp-from', 'kvar'); });
    P('two pairs straight across', ($) => { const a = $('[data-svp-from]').toArray().map((e) => $(e).attr('data-svp-from')), t = $('[data-svp-to]'); if (!a.length || t.length !== a.length) return false; a.forEach((x, i) => t.eq(i).attr('data-svp-to', x)); });
    P('only the end of the pattern printed', ($) => { const r = $('[data-svp-pattern], [data-svp-wreath], [data-svp-mat]').first().find('[data-svp-given]'); if (!r.length) return false; r.slice(0, r.length - 2).remove(); });
    P('another place at the water', ($) => { const w = $('[data-svp-place]').first(); if (mode !== 'vatten') return false; w.attr('data-svp-place', w.attr('data-svp-place') === 's:plbat' ? 's:fr_plage' : 's:plbat'); });
    P('a toy comes back', ($) => { const w = $('[data-svp-left]').first(); if (!w.length) return false; w.attr('data-svp-left', $('[data-vk-right]').first().attr('data-vk-w')); });
    P('the die shows one more', ($) => { const w = $('[data-svp-die]').first(); if (!w.length || lv === '3') return false; w.attr('data-svp-die', String(Number(w.attr('data-svp-die')) + 1)); });
    P('a beat changed', ($) => { const w = $('[data-svp-beat]').first(); if (!w.length) return false; w.attr('data-svp-beat', w.attr('data-svp-beat') === 'mains' ? 'pieds' : 'mains'); });
    P('a shape of another colour', ($) => { const w = $('[data-svp-deco^="l:"]').first(); if (!w.length) return false; w.attr('data-svp-deco', w.attr('data-svp-deco').replace(/#\w+/, (c) => (c === '#F4C542' ? '#4A7BD0' : '#F4C542'))); });
    P('a figure gone', ($) => { const w = $('[data-svp-hang], [data-svp-figure], [data-svp-circle], [data-svp-heart], [data-svp-block], [data-svp-bird]'); if (!w.length) return false; w.last().remove(); });
    P('the answer read first', ($) => { if (!/^(hallen|rymmer|brand|groda)$/.test(mode)) return false; const r = $('[data-vk-row]'); if (!r.length) return false; r.each((_, e) => { const o = $(e).find('[data-vk-opt]'); o.first().insertAfter(o.last()); }); });
    P('the cards turned round', ($) => { const c = $('[data-svp-card]'); if (!c.length || mode === 'svamp') return false; const w = c.toArray().map((e) => [$(e).attr('data-svp-card'), $(e).attr('data-svp-n')]).reverse(); c.each((i, e) => { $(e).attr('data-svp-card', w[i][0]); if (w[i][1] !== undefined) $(e).attr('data-svp-n', w[i][1]); }); });
    /* one poison for each class of the review */
    const Q = (n, h, x, m = M) => { if (h === H && x === X && m === M) return judge(`${T} ${n}: nothing was spoiled`, false); judge(`${T} ${n}`, F(h, x, m).length > 0); };
    if (s === '1') { ['le cornet', 'la combinaison', 'un faon', 'la biche', 'la baignoire', 'la lance à eau', 'ce qui brille dans le noir', 'si tu aimes\u00a0?'].forEach((w) => Q('a word of the review: ' + w, H, X.replace(/>Pour en parler/, `>${w}. Pour en parler`) === X ? X.replace(/>Bon à savoir|>Comment faire/, (q) => q.replace('>', '>' + w + '. ')) : X.replace(/>Pour en parler/, `>${w}. Pour en parler`)));
      Q('a counter without its size', H, X.replace(/>Comment faire/, '>On pose un jeton. Comment faire')); Q('the white hare', H.replace(/<\/div>$/, '<svg><path d="M44,40 Q34,6 44,4 Q54,6 52,38 Z"/></svg></div>'), X); }
    if (mode === 'spar') { Q('the line says who it was', H, X.replace(/Deux grandes marques et deux petites|De petites pattes l’une derrière l’autre|Trois doigts devant, un doigt derrière|Des sabots fendus en deux|Des semelles rayées/, (q) => q + ' : le lièvre, le renard, la pie, le chevreuil, les bottes')); const no = Object.keys(TRACKS).find((w) => !H.includes(`data-svp-from="${w}"`)); if (no) Q('the note names another animal', H, X.replace(/>Bon à savoir/, `>Regardez ${no}. Bon à savoir`).replace(/Sans neige/, `Regardez ${no}. Sans neige`)); }
    if (mode === 'skord' && lv < 3) { const no = ['citrouille', 'tomate', 'poireau', 'carotte'].find((w) => !H.includes(`data-svp-thing="${w}"`)); Q('the note names another vegetable', H, X.replace(/(Lequel de ces|Lesquels poussent)/, `Et la ${no} ? $1`)); }
    if (mode === 'rymmer' && lv === '3') Q('a bucket with 12 rings', H.replace(/data-svp-thing="[^"]*"/, 'data-svp-thing="le seau"'), X);
    if (mode === 'mask') { Q('a mask of 15 cm', H.replace(/data-svp-wide="\d+"/, 'data-svp-wide="567"'), X); Q('eyes 7 cm apart', H.replace(/data-svp-eyes="\d+"/, 'data-svp-eyes="265"'), X); }
    if (mode === 'gran') P('another number to cross out', ($) => { const d = $('[data-svp-down]'); if (lv === '3') d.slice(1).remove(); else d.first().after('<div data-svp-down="' + $('[data-svp-hang]').toArray().map((e) => $(e).attr('data-svp-hang')).find((x) => x !== d.first().attr('data-svp-down')) + '"></div>'); });
    if (mode === 'groda' && /M42,42 L28,34 L20,20/.test(H)) Q('a fly as big as the frog', H.replace(/scale\(0?\.34\)/g, 'scale(1)'), X);
    if (M.instruction) Q('the line of the copy says nothing', H, X, { ...M, instruction: 'Rappelle-toi le jeu et complète la feuille.' });
    if (mode === 'lek' && M.habits) Q('no line of its own', H, X, { ...M, instruction: '' });
    if (/data-svp-glue|data-svp-put/.test(H)) judge(`${T} nobody says who cuts`, F(H, X.replace(/un adulte découpe |On coupe d’abord le long du grand trait pointillé/g, 'On découpe '), M).length > 0);
    const at = X.search(/>Corrigé/); if (at > 0 && !/Pas de corrigé|Autant de|Tous les ronds|même geste|images pareilles|Cela dépend|Les trois vont/.test(X)) { const a = X.slice(at + 8), first = a.replace(/>([^<]{2,}?)</, (z, t) => (/[a-zé]/.test(t) ? '>' + t.replace(/[a-zàâçéèêëîïôûùœ]{3,}|\d+/gi, 'zut') + '<' : z)); if (first !== a) judge(`${T} a wrong key`, F(H, X.slice(0, at + 8) + first, M).length > 0); }
    if (MUST[mode]) judge(`${T} the rule for the adult gone`, F(H, X.replace(/adulte|15 ou le|112|protégés|avaler|en couleur|toxiques|jamais|novembre/g, 'zut'), M).length > 0);
  }
  /* render */
  let ren = 0, swept = 0;
  if (!args.includes('--no-render')) {
    const puppeteer = require(require.resolve('puppeteer', { paths: [WG] })), { renderInstance } = require(path.join(WG, 'render', 'render-instance.js'));
    const OUT = fs.mkdtempSync(path.join(os.tmpdir(), 'fr-units-p-')), browser = await puppeteer.launch({ headless: 'new' }), page = await browser.newPage();
    const put = (h, x) => page.evaluate(async (a, b) => { document.querySelector('main.ws-body').innerHTML = a; if (b !== null) document.querySelector('[data-lcs-extra-page] [data-vk-adultpage]').outerHTML = b; await Promise.all([...document.images].map((i) => i.decode().catch(() => 0))); }, h, x);
    try {
      for (const id of IDS) for (const lv of [1, 2, 3]) {
        const t = types[id]; if (!t) continue; const s = withLevelInstruction(resolveStrings(id, 'fr', t), id, lv, 'fr');
        let r; try { r = await renderInstance({ type: t, theme: null, difficulty: lv, locale: 'fr', strings: { title: s.title, instruction: s.instruction, ...(s.printTitle ? { printTitle: s.printTitle } : {}), source: 'locale' }, variant: 1, page, outDir: OUT, baseName: 'x' }); } catch (e) { ok(false, `${id} L${lv} render: ${e.message}`); continue; }
        ren++; const f = [].concat(r.qa.lints || [], r.qa.verify || []); ok(!f.length, `${id} L${lv} render: ${f.slice(0, 3).join(' | ')}`);
        const bad = []; for (let v = 2; v <= SWEEP; v++) { const b = build(t, lv, v); await put(b.bodyHtml, b.extraPages[0].bodyHtml); swept++; for (const x of await t.verify(page)) bad.push(`copy ${v}: ${x}`); } ok(!bad.length, `${id} L${lv} layout: ${bad.slice(0, 3).join(' | ')}`);
        const RP = async (n, fn, re) => { const b = build(t, lv, 1); await put(b.bodyHtml, b.extraPages[0].bodyHtml); const c = await t.verify(page); ok(!c.length, `CONTROL render ${id} is not clean`); await page.evaluate(fn); const g = await t.verify(page); judge('render: ' + n, g.some((x) => re.test(x))); };
        if (!args.includes('--no-poison') && lv === 2) {
          if (id === 'K-885') await RP('a picture of 30 px', () => { const i = document.querySelector('[data-vk-opt] img'); i.style.width = i.style.height = '30px'; }, /30/);
          if (id === 'K-994') { await RP('a cell pushed over the next', () => { const o = document.querySelector('[data-vk-opt]'); o.style.position = 'relative'; o.style.left = '160px'; }, /./); await RP('small print for the adult', () => { document.querySelector('[data-lcs-extra-page] [data-vk-adult]').style.fontSize = '11px'; }, /11 pt/); }
          if (id === 'K-151') await RP('a place smaller than its picture', () => { document.querySelector('[data-svp-slot]').style.width = '150px'; }, /smaller than its picture/);
          if (id === 'K-984') await RP('a ring gone', () => { document.querySelector('[data-svp-count] .vk-dot').remove(); }, /number of rings/);
        }
      }
    } finally { await browser.close(); fs.rmSync(OUT, { recursive: true, force: true }); }
    console.log(`render: ${ren} pages through the print pipeline, ${swept} more copies measured`);
  }
  console.log(`poisons killed: ${kill} of ${pois}`);
  console.log(`${fails.length ? 'FAIL' : 'PASS'}: ${pass} assertions passed, ${fails.length} failed (${((Date.now() - t0) / 1000).toFixed(0)} s)`);
  fails.slice(0, Number(process.env.GATE_SHOW || 60)).forEach((x) => console.log('  x ' + x.slice(0, 330)));
  process.exit(fails.length ? 1 : 0);
})();
