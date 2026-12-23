/**
 * G2-275 — Word Classes: Nouns, Verbs, Adjectives (nt20-B; `word-classes`,
 * G2, L.1.1.b/e · L.2.1.e — Wortarten / nature des mots / ordklasser).
 * Twelve word chips float at the top like fridge magnets (nouns carry a
 * small picture at d1/d2); below, three open sorting bins with an icon lid
 * (picture frame = noun, running figure = verb, paint splash = adjective)
 * and the locale's school term. The child copies every word into its bin.
 * Verbs/adjectives come from the per-locale list; nouns from the vocab.
 * d1 9 chips · d2 12 · d3 15, nouns WITHOUT pictures + a homograph guard.
 */
'use strict';
const slot = require('../../lib/slot.js');
const { classIcons } = require('../../templates/components-b2.js');
const { entriesFor, displayWord, distinctByWord, fileUri } = require('../../lib/b2-common.js');
const { WORD_CLASSES } = require('../../data/b2/word-classes.js');
const LS_REFUSED_THEMES = new Set(['emotions', 'colors', 'activities', 'weather', 'space']);
// Native review 2026-10-02: per-locale NOUNS a child reads just as well as a verb or an adjective when printed without
// their picture ("flag", "grill"; de lower-case "taube", "schaufel"), nouns too obscure for the age ("dimetrodon"),
// abstract "liberty", and lower-cased proper names ("rudolph"; de/fr/pt "halloween")
const LS_AMBIGUOUS = {
  en: ["water", "wave", "ice", "shovel", "cooler", "grill", "flag", "cross", "square", "oval", "whisk", "microwave", "hammer", "comb", "stamp", "nail", "dress", "sled", "coat", "dimetrodon", "mosasaurus", "allosaurus", "heptagon", "hornbill", "ottoman", "scallop", "liberty"],
  de: ["immergrün", "pfeife", "spritze", "schwamm", "taube", "schaufel", "carnotaurus", "akelei", "zustellung", "freiheit", "rudolph", "halloween"],
  es: ["cómoda", "entrega", "regalo", "cosecha", "plesiosaurio", "ictiosaurio", "iguanodonte", "dimetrodonte", "aguileña", "ranúnculo", "áster", "forsitia", "otomana", "poro", "muérdago", "rodolfo", "libertad"],
  fr: ["carré", "violette", "jumelles", "pince", "gomme", "balance", "calao", "ancolie", "phlox", "zinnia", "canneberge", "conifère", "lamantin", "liberté", "halloween"],
  it: ["letto", "raccolto", "mento", "riccio", "impermeabile", "ovale", "culla", "maiasaura", "capasanta", "muffola", "porridge", "libertà"],
  pt: ["saia", "olho", "cômoda", "balança", "entrega", "torta", "violeta", "cobra", "gerbo", "tentilhão", "calêndula", "miosótis", "áster", "glicínia", "flox", "mitene", "maiassaura", "deinonico", "plesiossauro", "iguanodonte", "halloween", "liberdade", "sincelo"],
  nl: ["bij", "sla", "schop", "kleed", "plas", "vis", "raap", "wieg", "carnotaurus", "maiasaura", "blauweregen", "akelei", "drieblad", "squash", "bezorging", "vrijheid", "kaarten"],
  sv: ["blomma", "flagga", "lås", "vintergröna", "tiger", "maiasaura", "dimetrodon", "persimon", "sjuhörning", "blåregn", "skalare", "frihet"],
  da: ["lærer", "pakke", "fløjte", "bølge", "ske", "sand", "regn", "stol", "brød", "akeleje", "floks", "asters", "syvkant", "paletkniv", "oviraptor", "iguanodon", "frihed"],
  no: ["huske", "pakke", "lim", "pipe", "sprøyte", "fløyte", "tromme", "stige", "bølge", "hylle", "carnotaurus", "oviraptor", "iguanodon", "kardinal", "akeleie", "sjøku", "zinnia", "sykehusklær", "rudolf", "frihet"],
  fi: ["keksi", "ikivihreä", "carnotaurus", "dimetrodon", "mosasaurus", "maiasaura", "allosaurus", "rinkilät", "viiriäinen", "suunnikas", "toimitus", "vapaus"],
};
// ... and verbs / adjectives of the bank that are just as often a noun (es "dulce" = candy, nl "bakken" = the bins
// themselves, da "høj" = a hill): never on a new page; a PUBLISHED page that drew one swaps it (below)
const LS_BANK_DROP = {
  en: ["round"],
  es: ["dulce", "dormilón"],
  fr: ["minuscule", "rond"],
  it: ["dolce", "viola", "minuscolo"],
  pt: ["doce"],
  nl: ["bakken"],
  sv: ["hög"],
  da: ["høj"],
  no: ["høy", "stille"],
};
let _wcs = null;
const WCS = () => (_wcs = _wcs || require('../../lib/word-classes-screen.js'));

// (nl-units-2, 2026-12-22, review of groep 4) verbs that are a thing as often ("het eten", "het drinken"): a picture-less chip has two
// bins. The pools stay as they are, so no other word of any page moves: the chip alone is changed after the draw.
const LS_VERB_SWAP = { nl: ['eten', 'drinken'] };
// (no-defects, 2026-12-23, native review) nouns that are a verb (å måke snø, å lege, å dukke) or an adjective (lam, kort) as well, read in
// Bokmålsordboka word by word: on a page WITHOUT pictures they have two right bins. Same way: the draw stays, the chip alone is changed.
const LS_NOUN_TWO = {
  no: {
    verb: ['kake', 'måke', 'bjelle', 'pipe', 'nisse', 'tre', 'fly', 'ferge', 'teppe', 'hylle', 'pakke', 'bøtte', 'sky', 'krabbe', 'bølge', 'lege', 'maske', 'båre', 'sprøyte', 'bie', 'hake', 'øre', 'albue', 'øye', 'tromme', 'fløyte', 'harpe', 'hage', 'snegle', 'lue', 'rose', 'purre', 'klokke', 'dukke', 'huske', 'svale', 'rokke', 'reke', 'pose', 'olje', 'stige', 'forkle', 'krone', 'ape', 'flaske', 'bolle', 'mugge', 'øse', 'skje', 'sko', 'vifte', 'gjerde', 'slange', 'rake', 'vase', 'kube', 'kule'],
    adj: ['pære', 'sky', 'stein', 'lam', 'arm', 'bein', 'kort', 'salt', 'ring', 'veterinær', 'oval'],
    any: ['eviggrønn'],
    first: ['tiger', 'helikopter', 'surfebrett', 'frosk', 'delfin', 'hest', 'sommerfugl', 'ambulanse', 'seng'],
  },
};
// ... and a verb that is a thing of one theme only (a "hoppe" is a mare on the farm)
const LS_VERB_THEME = { no: { 'farm animals': ['hoppe'] } };
module.exports = {
  id: 'G2-275',
  slug: 'word-classes-sort',
  gradeBand: 'G2',
  assetClass: 'icon-placement',
  exerciseType: 'word-classes',
  themeAxis: { applicable: true, minNouns: 6, excludeBw: true },
  difficulty: {
    // binH: the bins reach down the page (2026-11-03: 400 px bins stopped at 70 % of the body)
    1: { per: 3, pics: true, tiers: [1], font: 20, lines: 4, binH: 480 },
    2: { per: 4, pics: true, tiers: [1, 2], font: 17, lines: 5, binH: 480 },
    3: { per: 5, pics: false, tiers: [1, 2, 3], font: 16, lines: 6, binH: 460 },
  },
  i18n: {
    en: {
      title: 'Nouns, Verbs, and Adjectives',
      instruction: 'Read every word. Is it a noun (naming word), a verb (doing word), or an adjective (describing word)? Write it in the right bin.',
    },
  },

  // Level Set 2026-10-02: the screen version of new pages (each face declares its own)
  get interactive() { return WCS().interactiveFor('sort'); },
  /** Level Set copies: what makes two pages of one level different (build-waves measures the overlap of these). */
  levelSetWords(m) { return (m.chips || []).map((c) => c.word); },

  build({ theme, difficulty, locale }, ctx) {
    // the published page (level 2, copy 1) is untouched; every Level Set page also stamps its chips in the meta
    const fresh = !(Number(difficulty) === 2 && ((ctx && ctx.variant) || 1) === 1);
    if (fresh && this.interactive && ctx && (ctx.interactive || ctx.answerKey)) {
      // the screen and the key are built from the SAME draws as the printed page (render-instance asserts the meta)
      const built = this._build({ theme, difficulty, locale }, { ...ctx, interactive: false, answerKey: false }, true);
      return WCS().screenOrKey(built, ctx, (locale || 'en').slice(0, 2), theme);
    }
    return this._build({ theme, difficulty, locale }, ctx, fresh);
  },

  _build({ theme, difficulty, locale }, ctx, fresh) {
    const d = this.difficulty[difficulty];
    const rng = ctx.rng;
    const loc = (locale || 'en').slice(0, 2);
    const W = WORD_CLASSES[loc];
    if (!W) throw new Error(`G2-275: no word-class bank for ${loc}`);
    const caseMode0 = d.pics ? (W.chipCase || 'keep') : (W.chipCaseD3 || W.chipCase || 'lower');
    // 'upper' (de, 2026-11-03, final-phase review): German capitalises every noun, so a lower-case chip ("pferd") taught a
    // misspelling — the chips are printed in block capitals (the Grundschule way to hide the capital-letter cue), the words
    // themselves keep their correct case (the key writes "Pferd")
    const upper = caseMode0 === 'upper', caseMode = upper ? 'keep' : caseMode0;
    const shown = (w) => (upper ? String(w).toLocaleUpperCase(loc) : w);
    const exclude = new Set((W.nounExclude || []).map((s) => s.toLowerCase()));
    const vb = new Set(W.verbs.map((v) => v.w.toLowerCase())), ab = new Set(W.adjectives.map((a) => a.w.toLowerCase()));
    let nouns = distinctByWord(entriesFor(theme, loc).map((e) => ({ ...e, word: displayWord(e.singular, loc, caseMode) })), (e) => e.word.toLowerCase())
      .filter((e) => /^[\p{L}]+$/u.test(e.word) && [...e.word].length <= 12)
      .filter((e) => !exclude.has(e.word.toLowerCase()) && !vb.has(e.word.toLowerCase()) && !ab.has(e.word.toLowerCase()));
    // Level Set 2026-10-02 (new pages only — the published pages draw toys / animals / fruits / vehicles): a theme whose
    // pictured words are not nouns (emotions, colours, activities, weather adjectives) or are proper names a lower-case chip
    // would misspell (space: mars, venus) is refused; so is any -ing word ("sledding") and "us"; and the review's
    // per-locale list of words that are just as often a verb or an adjective (a picture-less chip would have two bins)
    if (fresh) {
      if (LS_REFUSED_THEMES.has(String(theme).toLowerCase())) throw new Error(`G2-275: theme ${theme} is not a noun theme (Level Set) — REFUSED`);
      const amb = new Set(((LS_AMBIGUOUS[loc]) || []).map((s) => s.toLowerCase()));
      nouns = nouns.filter((e) => !/ing$/.test(e.noun) && e.noun !== 'us' && !amb.has(e.word.toLowerCase()));
    }
    if (nouns.length < d.per) throw new Error(`G2-275: theme ${theme}/${loc} has ${nouns.length} usable nouns < ${d.per}`);
    const pickN = rng.sample(nouns, d.per);
    const tierOk = (x) => d.tiers.includes(x.tier || 1);
    // a bank verb / adjective that is ALSO a noun of this theme (no "fly" = an airplane on a vehicles page, "kort" = a card on a
    // toys page) has two bins: never on a new page; a published page that drew one swaps it (below)
    const themeNouns = new Set(entriesFor(theme, loc).map((e) => displayWord(e.singular, loc, 'lower').toLowerCase()));
    const drop = new Set([...(LS_BANK_DROP[loc] || []), ...[...W.verbs, ...W.adjectives].map((x) => x.w.toLowerCase()).filter((w) => themeNouns.has(w))]);
    const keep = (x) => !fresh || !drop.has(x.w.toLowerCase());
    const verbs = rng.sample(W.verbs.filter(tierOk).filter(keep), d.per), adjs = rng.sample(W.adjectives.filter(tierOk).filter(keep), d.per);
    // a PUBLISHED page that drew a flagged word (review 2026-10-02: fr "rond", it "minuscolo", sv "persimon", da "høj",
    // no "høy") takes the first unused clean word of the same class instead — no extra draw, so only those pages change
    if (!fresh) {
      const amb = new Set(LS_AMBIGUOUS[loc] || []);
      const swap = (picked, pool, bad, key) => picked.forEach((x, i) => {
        if (!bad(x)) return;
        const r = pool.find((y) => !bad(y) && !picked.some((z) => key(z) === key(y)));
        if (!r) throw new Error(`G2-275: no clean replacement for "${key(x)}" in ${theme}/${loc}`);
        picked[i] = r;
      });
      swap(pickN, nouns, (e) => amb.has(e.word.toLowerCase()), (e) => e.word.toLowerCase());
      swap(verbs, W.verbs.filter(tierOk), (v) => drop.has(v.w.toLowerCase()), (v) => v.w.toLowerCase());
      swap(adjs, W.adjectives.filter(tierOk), (a) => drop.has(a.w.toLowerCase()), (a) => a.w.toLowerCase());
    }
    if (verbs.length < d.per || adjs.length < d.per) throw new Error(`G2-275: bank ${loc} short of verbs/adjectives at d${difficulty}`);
    const bare = !d.pics || ctx.check;   // no picture beside the nouns
    const two = new Set([...(LS_VERB_SWAP[loc] || []), ...(bare && LS_VERB_THEME[loc] && LS_VERB_THEME[loc][String(theme).replace(/_/g, ' ').toLowerCase()] || [])]);
    const N2 = bare && LS_NOUN_TWO[loc], binsOn = d.classes || ['noun', 'verb', 'adj'];
    const nounTwo = new Set(N2 ? [...N2.any, ...(binsOn.includes('verb') ? N2.verb : []), ...(binsOn.includes('adj') ? N2.adj : [])] : []);
    pickN.forEach((x, i) => {
      const w0 = (e) => e.word.toLowerCase();
      if (!nounTwo.has(w0(x))) return;
      const amb2 = new Set((LS_AMBIGUOUS[loc] || []).map((s) => s.toLowerCase()));
      const key = (w) => require('../../lib/rng.js').makeRng(String(rng.seed) + '|noun|' + w).next();
      const at = (w) => (N2.first.includes(w) ? N2.first.indexOf(w) : 99);
      const r = nouns.filter((y) => !nounTwo.has(w0(y)) && !amb2.has(w0(y)) && !pickN.some((z) => w0(z) === w0(y))).sort((a, b) => at(w0(a)) - at(w0(b)) || key(w0(a)) - key(w0(b)))[0];
      if (!r) throw new Error(`G2-275: no clean replacement for "${x.word}" in ${theme}/${loc}`);
      pickN[i] = r;
    });
    verbs.forEach((x, i) => {
      if (!two.has(x.w)) return;
      const key = (w) => require('../../lib/rng.js').makeRng(String(rng.seed) + '|swap|' + w).next();
      const r = W.verbs.filter(tierOk).filter((y) => !two.has(y.w) && !drop.has(y.w.toLowerCase()) && !verbs.some((z) => z.w === y.w)).sort((a, b) => key(a.w) - key(b.w))[0];
      if (!r) throw new Error(`G2-275: no clean replacement for "${x.w}" in ${theme}/${loc}`);
      verbs[i] = r;
    });
    // `classes` narrows the sort. A three-way sort against an adjective bin is a
    // harder discrimination than a two-way one, and the two-way noun/verb sort is
    // where the sequence STARTS (L.1.1.b names nouns and verbs; adjectives arrive
    // at L.1.1.f) — all three shipped faces are three-bin, so the entry rung was
    // missing. ⚠ The RNG is still consumed identically on the default path: verbs
    // and adjectives are sampled above regardless, and only what reaches the chip
    // list and the bin row changes.
    const classes = d.classes || ['noun', 'verb', 'adj'];
    // a teacher's words (maker): one role per word class on the page — a noun of the theme ('noun', a picture), a bank verb
    // ('verb') or adjective ('adj') of the level; the page's own pools (two-bin and ambiguous words left out)
    {
      const tag = (v) => ({ ...v, word: v.w });
      const amb = new Set(((LS_AMBIGUOUS[loc]) || []).map((x) => x.toLowerCase()));
      if (classes.includes('noun')) pickN.splice(0, pickN.length, ...slot.pictures(ctx, pickN, nouns.filter((e) => !amb.has(e.word.toLowerCase()) && !nounTwo.has(e.word.toLowerCase())), theme, 'noun', { derives: ['examples.noun'] }));
      if (classes.includes('verb')) verbs.splice(0, verbs.length, ...slot.words(ctx, verbs.map(tag), W.verbs.filter(tierOk).filter((v) => !drop.has(v.w.toLowerCase()) && !two.has(v.w)).map(tag), 'verb', { derives: ['examples.verb'] }));
      if (classes.includes('adj')) adjs.splice(0, adjs.length, ...slot.words(ctx, adjs.map(tag), W.adjectives.filter(tierOk).filter((a) => !drop.has(a.w.toLowerCase())).map(tag), 'adj', { derives: ['examples.adj'] }));
    }
    const chips = rng.shuffle([
      ...pickN.map((e, i) => ({ cls: 'noun', word: e.word, noun: e.noun, src: d.pics ? fileUri(theme, e.noun) : null, i })),
      ...verbs.map((v, i) => ({ cls: 'verb', word: v.w, i })),
      ...adjs.map((a, i) => ({ cls: 'adj', word: a.w, i })),
    ].filter((c) => classes.includes(c.cls)));
    // Level Set level 1 (`examples`): one WORKED EXAMPLE per bin — a word of that class, never one of the chips, printed
    // grey on the bin's first line. Drawn after every other draw, so the rest of the page is the page it would be without it.
    // The pick is the word with the lowest key of its own (page seed + class + word), so a teacher's word changes a bin's
    // example only when it IS that example or outranks it (2026-11-04, own-input; it was an index into a pool every swap
    // reshaped); the example follows its class's chips (the slots' derives).
    const { makeRng } = require('../../lib/rng.js');
    const steady = (cls, p) => p.map((w) => [makeRng(String(rng.seed) + '|example|' + cls + '|' + w).next(), w]).sort((a, b) => a[0] - b[0])[0][1];
    const examples = {};
    if (d.examples) {
      const onPage = new Set(chips.map((c) => c.word.toLowerCase()));
      const pools = { noun: nouns.filter((e) => !onPage.has(e.word.toLowerCase()) && !nounTwo.has(e.word.toLowerCase())).map((e) => e.word), verb: W.verbs.filter(tierOk).map((v) => v.w).filter((w) => !onPage.has(w.toLowerCase()) && !two.has(w)), adj: W.adjectives.filter(tierOk).map((a) => a.w).filter((w) => !onPage.has(w.toLowerCase())) };
      for (const c of classes) { const p = pools[c]; if (!p.length) throw new Error(`G2-275: no worked example for ${c} in ${theme}/${loc}`); examples[c] = steady(c, p); }
    }
    const chipHtml = chips.map((c) =>
      `<span class="ws-tile ws-tile--word" style="height:44px;font-size:${d.font}px" data-lcs-word="${c.word}" data-lcs-class="${c.cls}"${slot.attr(ctx, c.cls, c.i)}>` +
      (c.src ? `<img class="ws-icon" src="${c.src}" alt="" style="width:28px;height:28px">` : '') + `${shown(c.word)}</span>`).join('');
    const bin = (cls) => {
      const lines = [];
      for (let i = 1; i <= d.lines; i++) lines.push(`<line x1="8" y1="${i * (d.binH - 10) / (d.lines + 1)}" x2="186" y2="${i * (d.binH - 10) / (d.lines + 1)}" stroke="#C8BFAE" stroke-width="1.5" stroke-dasharray="3 5"/>`);
      if (examples[cls]) lines.push(`<text x="97" y="${(d.binH - 10) / (d.lines + 1) - 5}" text-anchor="middle" font-family="Nunito" font-weight="800" font-size="${d.font}" fill="#8A8276" data-lcs-example="${cls}">${examples[cls]}</text>`);
      return `<div style="display:flex;flex-direction:column;align-items:center;gap:6px" data-lcs-binwrap="${cls}">` +
        `<span style="width:56px;height:56px;border-radius:50%;background:#FFFFFF;border:2.5px solid #146B5E;display:flex;align-items:center;justify-content:center;flex:0 0 auto" data-lcs-lid="${cls}">${classIcons[cls]()}</span>` +
        `<div class="ws-bin" style="width:200px;height:${d.binH}px;max-width:200px;padding:0" data-lcs-bin="${cls}"><svg width="194" height="${d.binH - 10}" viewBox="0 0 194 ${d.binH - 10}" aria-hidden="true">${lines.join('')}</svg></div>` +
        `<span style="font-family:'Nunito';font-weight:800;font-size:16px;color:#146B5E" data-lcs-term="${cls}">${W.terms[cls]}</span></div>`;
    };
    return {
      bodyHtml: `<div style="flex:1;display:flex;flex-direction:column;justify-content:flex-start;gap:24px;padding-top:4px" data-ws-content>` +
        `<div style="flex:0 0 auto;display:flex;flex-wrap:wrap;justify-content:center;gap:12px;padding:6px 0" data-lcs-chips${upper ? ' data-lcs-chipcase="upper"' : ''}>${chipHtml}</div>` +
        `<div style="flex:0 0 auto;display:flex;justify-content:${classes.length > 2 ? 'space-between' : 'center'};${classes.length > 2 ? '' : 'gap:40px;'}padding:0 10px"${d.classes ? ` data-lcs-classes="${classes.join(',')}"` : ''}>${classes.map(bin).join('')}</div></div>`,
      // Level Set pages stamp their chips (the screen, the key and the copy builder read them); the published meta stays {}
      meta: fresh ? { chips: chips.map((c) => ({ word: c.word, cls: c.cls, ...(c.src ? { noun: c.noun } : {}) })), classes, lines: d.lines, binH: d.binH, font: d.font, ...(d.examples ? { examples } : {}) } : {},
    };
  },

  /** THE ITEM BANK (Part 7.6; docs/daily-teaching-system/PART-7-DESIGN.md): words of the page's own draw (the Level Set
   *  generator of the level: its noun pool, its bank, its two-bin and ambiguity filters), several on each card over the
   *  page's bins made small (school term, one writing box per word that belongs there): the child writes each word in its
   *  bin. 2026-11-15 (the en / de / sv reviewers of the unit checks): ONE word per card was a 1-in-2 or 1-in-3 guess, and
   *  form A and form B tested other classes — a three-bin card now carries one word of EACH class, a two-bin card two of
   *  each; no picture beside a word (a noun's picture told "thing") and no icon on a bin (the running figure of the verb
   *  bin matched "springa"); de prints every word in block capitals (a capital letter alone told "Nomen"; the key writes
   *  the noun with its capital, as the de direction asks). Six cards. */
  checkPage({ theme, difficulty, locale }, ctx) {
    const { checkGrid } = require('../../lib/check-page.js');
    const loc = (locale || 'en').slice(0, 2);
    const W = WORD_CLASSES[loc];
    const d = this.difficulty[difficulty] || this.difficulty[2];
    const classes = d.classes || ['noun', 'verb', 'adj'];
    let N = 6; const each = classes.length > 2 ? 1 : 2;
    const RE = /<span class="ws-tile ws-tile--word" style="([^"]*)" data-lcs-word="([^"]*)" data-lcs-class="([^"]*)"[^>]*>(?:<img class="ws-icon" src="([^"]*)"[^>]*>)?([^<]*)<\/span>/g;
    const pools = Object.fromEntries(classes.map((c) => [c, []])), seen = new Set();
    for (let guard = 0; classes.some((c) => pools[c].length < N * each) && guard < 12; guard++) {
      const built = this._build({ theme, difficulty, locale }, { rng: ctx.rng, check: true }, true);
      for (const m of built.bodyHtml.matchAll(RE)) {
        const c = { style: m[1], word: m[2], cls: m[3] };
        if (!pools[c.cls] || seen.has(c.word.toLowerCase()) || pools[c.cls].length >= N * each) continue;
        seen.add(c.word.toLowerCase()); pools[c.cls].push(c);
      }
    }
    // (a two-bin page of the first tier has ten or eleven verbs: five cards of two verbs each, never a verb twice)
    N = Math.min(N, ...classes.map((x) => Math.floor(pools[x].length / each)));
    if (N < 4) throw new Error(`G2-275 checkPage: ${theme}/${loc} gives too few words`);
    const shown = (w) => (loc === 'de' ? String(w).toLocaleUpperCase('de') : w);
    const blocks = [];
    for (let k = 0; k < N; k++) {
      const words = ctx.rng.shuffle(classes.flatMap((cls) => pools[cls].slice(k * each, (k + 1) * each)));
      const row = words.map((c) => `<span class="ws-tile ws-tile--word" style="${c.style.replace(/height:\d+px/, 'height:40px')}" data-lcs-word="${c.word}">${shown(c.word)}</span>`).join('');
      const bins = classes.map((cls) => {
        const mine = words.filter((c) => c.cls === cls);
        return `<div style="display:flex;flex-direction:column;align-items:center;gap:4px;width:${classes.length > 2 ? 180 : 220}px">` +
          `<span style="font-family:'Nunito';font-weight:800;font-size:16px;color:#146B5E;line-height:24px" data-lcs-term="${cls}">${W.terms[cls]}</span>` +
          `<div class="ws-bin" style="flex:0 0 auto;height:auto;width:${classes.length > 2 ? 170 : 210}px;max-width:${classes.length > 2 ? 170 : 210}px;padding:6px;display:flex;flex-direction:column;gap:6px">` +
          mine.map((c) => `<div style="height:40px;width:100%;align-self:stretch;position:relative;border-bottom:1.5px dashed #C8BFAE" data-lcs-answer="${c.word}"><div data-lcs-gapbox style="position:absolute;inset:0"></div></div>`).join('') + `</div></div>`;
      }).join('');
      blocks.push(`<div style="display:flex;flex-direction:column;align-items:center;gap:12px;padding:4px 0">` +
        `<div style="display:flex;flex-wrap:wrap;justify-content:center;gap:10px">${row}</div>` +
        `<div style="display:flex;justify-content:center;align-items:flex-start;gap:${classes.length > 2 ? 14 : 40}px">${bins}</div></div>`);
    }
    // (the grid in a wrapper: a grid straight in the page body is cut the old way, see G1-262)
    return { bodyHtml: `<div>${checkGrid(blocks)}</div>`, meta: {} };
  },

  async verify(page) {
    return page.evaluate(() => {
      const fails = [];
      // Hoisted: the class-count assertion below needs it, and it runs first.
      const row = document.querySelector('[data-lcs-classes]');
      const wantBins = row ? row.dataset.lcsClasses.split(',') : ['adj', 'noun', 'verb'];
      const chips = [...document.querySelectorAll('[data-lcs-word][data-lcs-class]')];
      const counts = { noun: 0, verb: 0, adj: 0 };
      const words = new Set();
      chips.forEach((c) => {
        counts[c.dataset.lcsClass] = (counts[c.dataset.lcsClass] || 0) + 1;
        const w = c.dataset.lcsWord.toLowerCase();
        if (words.has(w)) fails.push(`word "${w}" appears twice`);
        words.add(w);
        // a block-capital page (de) prints the word in capitals: the same word, never another
        const up = !!document.querySelector('[data-lcs-chipcase="upper"]');
        if (c.textContent.trim() !== (up ? c.dataset.lcsWord.toLocaleUpperCase('de') : c.dataset.lcsWord)) fails.push(`chip text != word for "${w}"`);
      });
      // Equal counts ACROSS THE DECLARED CLASSES, not across a fixed three.
      // The original asserted counts.adj too, so a two-bin page failed with
      // adj: 0 — a correct page reported as a defect.
      const want = wantBins.map((c) => counts[c] || 0);
      if (!(want.every((v) => v === want[0]) && want[0] >= 3)) fails.push(`class counts ${JSON.stringify(counts)} over ${wantBins}`);
      const withImg = chips.filter((c) => c.querySelector('img'));
      const nounChips = chips.filter((c) => c.dataset.lcsClass === 'noun');
      if (withImg.length && withImg.length !== nounChips.length) fails.push('pictures on non-noun chips or missing on nouns');
      if (withImg.some((c) => c.dataset.lcsClass !== 'noun')) fails.push('picture on a non-noun chip');
      const bins = [...document.querySelectorAll('[data-lcs-bin]')].map((b) => b.dataset.lcsBin);
      // Was hardcoded to the three-bin page and would have failed a correct
      // two-bin one. The declaration is stamped only when a face narrows the set,
      // so the default assertion is unchanged.
      if (bins.slice().sort().join() !== wantBins.slice().sort().join()) fails.push(`bins ${bins}, want ${wantBins}`);
      const chipClasses = new Set([...document.querySelectorAll('[data-lcs-class]')].map((c) => c.dataset.lcsClass));
      chipClasses.forEach((c) => { if (!wantBins.includes(c)) fails.push(`chip class ${c} has no bin`); });
      // Level Set level 1: a worked example (grey, first line) in a bin is a word of that bin's class and never a chip
      document.querySelectorAll('[data-lcs-example]').forEach((x) => { if (!x.closest(`[data-lcs-bin="${x.dataset.lcsExample}"]`)) fails.push('a worked example outside its bin'); if (words.has(x.textContent.trim().toLowerCase())) fails.push(`worked example "${x.textContent}" is also a chip`); });
      const terms = [...document.querySelectorAll('[data-lcs-term]')].map((t) => t.textContent.trim());
      if (terms.length !== wantBins.length || new Set(terms).size !== wantBins.length || terms.some((t) => !t)) fails.push(`bin terms missing/duplicate (${terms.length} of ${wantBins.length})`);
      // no chip word equals a bin term
      terms.forEach((t) => { if (words.has(t.toLowerCase())) fails.push(`chip equals term "${t}"`); });
      return fails;
    });
  },
};
