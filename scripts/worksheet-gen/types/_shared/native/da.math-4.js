/**
 * da.math-4.js: Danish pages of batch da-math-4 (Daily Teaching System, matematik in 2. and 3. klasse with the code pages of 1. klasse, 2026-12-29).
 *
 * All ten types already print in Danish in the worksheet makers. There (ctx.maker, ctx.overrides, ctx.slotsOut), with a theme or a unit, and in every
 * other language, the type's own page and words stay as they are; only the themeless Danish pages of the catalogue are the pages of this batch.
 * Title, instruction and goal stand here (copyStrings), because the makers use the Danish lines in i18n/strings.da.json.
 */
'use strict';
const K = require('./_da-math-23-kit.js');
const PAGES = { ...require('./_da-math-4-tal.js').PAGES, ...require('./_da-math-4-rum.js').PAGES, ...require('./_da-math-4-kode.js').PAGES };
/** id: the class, the short title on the sheet when it differs, the line of levels 1-3, the goal */
const T = {
  'G1-440': { age: '7-9', print: 'Hundredevenner', l: ['Find det tal, der mangler op til 100. Brug tiervennerne.', 'Gå til den næste tier og så til 100.', 'Løs regnehistorierne, og find fejlen.'], k: 'Finde to tal, der giver 100, først med hele tiere og så med femmere.' },
  'G1-483': { age: '7-9', l: ['Hvor meget vokser tallene? Find reglen, og fortsæt.', 'Skriv reglen, og find det tal, der er forkert.', 'Tallene bliver mindre, eller reglen har to trin.'], k: 'Finde reglen i en talrække og bruge den til at fortsætte rækken.' },
  'G2-402': { age: '7-9', l: ['Skriv cifrene på den rigtige plads.', 'Læs skemaet, og sig, hvad cifrene er værd.', 'Flyt en brik, byt cifre, og forklar.'], k: 'Vide, hvad et ciffer er værd på hundredernes, tiernes og enernes plads.' },
  'G2-403': { age: '7-9', l: ['Tæl tierne i hele tallet.', 'Skriv antallet af tiere, og løs opgaverne.', 'Skriv tiere og enere, og forklar.'], k: 'Fortælle, hvor mange tiere der er i et helt trecifret tal.' },
  'G2-399': { age: '8-10', l: ['Sammenlign ciffer for ciffer fra venstre.', 'Find den plads, der afgør det, og skriv i rækkefølge.', 'Et ciffer mangler. Kan man alligevel vide det?'], k: 'Sammenligne trecifrede tal og forklare, hvilken plads der afgør det.' },
  'G2-398': { age: '8-10', l: ['Læg kortene, så tallet bliver størst eller mindst.', 'Pas på nullet, og find alle tallene.', 'Vælg mellem fire kort, og forklar dit valg.'], k: 'Lave tal med cifferkort og vide, hvor et stort ciffer skal ligge.' },
  'G2-478': { age: '8-10', l: ['Gæt, hvilken rumfigur det bliver. Klip, og fold.', 'Gæt, hvilken rumfigur det bliver. Klip, fold, og tæl.', 'Tegn prikkerne, og fold en rigtig terning.'], k: 'Folde en rumfigur af en udfoldning og fortælle om dens flader.' },
  'G3-475': { age: '8-10', l: ['Hop til den næste hele time og videre.', 'Regn minutterne om til timer og minutter.', 'Hvornår slutter det, og hvornår begyndte det?'], k: 'Regne ud, hvor lang tid der går, med spring på en tidslinje.' },
  'G1-540': { age: '6-8', l: ['Find bogstavet til hvert tal, og læs ordet.', 'Læs ordene og den hemmelige besked.', 'Regn, og læs koden, når den bliver lavet om.'], k: 'Læse og skrive ord i en kode, hvor hvert tal er et bogstav.' },
  'G1-542': { age: '6-8', l: ['Gør nøglen færdig, og skriv i koden.', 'Find reglen i nøglen, og skriv dine egne ord.', 'Find selv på en kode, og se, om den virker.'], k: 'Lave en nøgle til en kode og skrive ord, som en ven kan læse.' },
};
/** a heading of two lines breaks after the colon or the question mark, never inside a phrase */
const nb = (s) => s.replace(/ /g, '\u00a0'), toLinjer = (t) => { const m = t.length > 30 && /^(.+?[:?]) (.+)$/.exec(t); return m && m[1].length < 32 && m[2].length < 32 ? `${nb(m[1])} ${nb(m[2])}` : t; };
const entry = (id) => {
  const q = T[id], def = PAGES[id];
  return { chain(spec) {
    const { build, verify, levelSetWords, copyStrings } = spec, mine = (a) => String((a && a.locale) || '').slice(0, 2) === 'da' && !a.theme && !a.unit, make = (c) => !!(c && (c.maker || c.overrides || c.slotsOut));
    // the maker asks for the words after it has built the page; another batch may put its own copyStrings on the type after this one
    let maker = false, other = copyStrings; const own = (s, a, ...rest) => (!maker && mine(a) ? { ...s, title: def.title, printTitle: q.print || toLinjer(def.title), instruction: q.l[a.difficulty - 1] } : other ? other.call(spec, s, a, ...rest) : s);
    Object.defineProperty(spec, 'copyStrings', { configurable: true, enumerable: true, set(f) { other = f; }, get() { return own; } });
    return {
      ageRangeByLocale: { ...(spec.ageRangeByLocale || {}), da: q.age }, skillSentence: { ...(spec.skillSentence || {}), da: { full: q.k, short: q.k } },
      build(args, ctx, ...rest) { maker = make(ctx); if (maker || !mine(args)) return build.call(this, args, ctx, ...rest); const r = K.build(def, args, ctx); return { ...r, strings: { instruction: q.l[args.difficulty - 1], __inPlace: true }, meta: { ...r.meta, daMath4: 1 } }; },
      async verify(page, ...rest) { return (await page.evaluate(() => !!document.querySelector('[data-dn]'))) ? K.verify(page) : verify ? verify.call(this, page, ...rest) : []; },
      levelSetWords(meta, ...rest) { return meta && meta.daMath4 ? K.levelSetWords(meta) : levelSetWords ? levelSetWords.call(this, meta, ...rest) : (meta && meta.words) || []; },
    };
  } };
};
module.exports = Object.fromEntries(Object.keys(T).map((id) => [id, entry(id)]));
Object.defineProperty(module.exports, 'BATCH', { value: { T, PAGES }, enumerable: false });
