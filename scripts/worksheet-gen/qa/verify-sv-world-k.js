#!/usr/bin/env node
/**
 * verify-sv-world-k.js: the gate of batch sv-world-k (Swedish förskoleklass in NO, teknik, SO and idrott, Daily Teaching System,
 * 2026-12-22): the 48 native pages of types/_shared/native/sv.world-k.js and the new types K-097 to K-105.
 *
 *   node qa/verify-sv-world-k.js [--seeds=400] [--sweep=10] [--no-render] [--no-poison] [--only=K-691,...]
 *
 *   1  registry  every type loads and prints Swedish; the new ones refuse other languages; title ≤ 70 and used once in the Swedish
 *                strings; three different level instructions; skill sentence 120-170 characters
 *   2  pages     SEEDS seeds a level, read from the finished page and its page "Till läraren": every answer is judged again by the
 *                facts written in THIS file (never by the bank), the key names the marked answer row by row, order numbers follow
 *                the read text, the read line does not give the answer away, the text is whole; five copies in a row differ (at most 4 % of the runs repeat a page); the
 *                two copies of a level share no row (exceptions are listed with their reason)
 *   3  tells     over the seeds: every place holds the answer in its share; thumbs up and down are even; the right spoken sentence
 *                is not the longest one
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
const { NATIVE, NEW } = require(path.join(WG, 'types/_shared/native/_sv-world-k-pages.js'));
const args = process.argv.slice(2), opt = (k, d) => { const a = args.find((x) => x.startsWith('--' + k + '=')); return a ? a.slice(k.length + 3) : d; };
const SEEDS = Number(opt('seeds', 400)), SWEEP = Number(opt('sweep', 10)), ONLY = opt('only', '').split(',').filter(Boolean);
const REG = { ...NATIVE, ...NEW }, IDS = Object.keys(REG).filter((x) => !ONLY.length || ONLY.includes(x));
let pass = 0; const fails = []; const ok = (c, m) => { if (c) pass++; else fails.push(m); return c; };
const build = (t, lv, s) => t.build({ theme: null, difficulty: lv, locale: 'sv' }, { rng: makeRng(instanceSeed({ typeId: t.id, theme: null, difficulty: lv, seedEpoch: 1, variant: s })), variant: s, seedVariant: s });

function read(html, extra) {
  const $ = cheerio.load(`<div id="c">${html}</div><div id="t">${extra}</div>`), root = $('#c [data-dk]');
  const parts = $('#t [data-svk-part]').map((_, e) => ({ label: $(e).children().eq(0).text(), text: $(e).children().eq(1).text() })).get(), part = (re) => (parts.find((p) => re.test(p.label)) || { text: '' }).text;
  const las = part(/^Läs högt/), say = las.split('\n').filter((l) => /^(\d+\.|–) /.test(l)).map((l) => l.replace(/^(\d+\.|–) /, '')), facit = part(/^Facit/);
  const rows = root.find('[data-vk-row]').map((_, r) => [{ need: Number($(r).attr('data-vk-need')), w: $(r).attr('data-vk-w'), n: $(r).attr('data-vk-row'), opts: $(r).find('[data-vk-opt]').map((__, x) => ({ w: $(x).attr('data-vk-w'), right: $(x).attr('data-vk-right') === '1', order: Number($(x).attr('data-vk-order') || 0) })).get() }]).get();
  return { $, root, mode: String(root.attr('data-dk') || '').replace('svk-', ''), lv: Number(root.attr('data-vk-level')), rows, parts, las, say, facit, teacher: parts.map((x) => x.label + ' ¶ ' + x.text).join(' ¶ '), child: root.text() };
}

/* ---------------------------------------------------------------- the facts, written here a second time */
const W = (s) => s.split(', ');
const by = (o) => { const m = {}; for (const [k, v] of Object.entries(o)) W(v).forEach((w) => { m[w] = k; }); return m; };
/** the row's own word → the answer */
const ROW = {
  vintern: by({ sover: 'igelkotten, björnen, grodan, fladdermusen, grävlingen', flyger: 'svalan, tranan, göken', ute: 'räven, haren, älgen, ekorren, blåmesen, skatan' }),
  skorda: by({ jord: 'moroten, potatisen, rödbetan, palsternackan, löken', trad: 'äpplet, päronet, plommonet, körsbären', falt: 'brödet, gröten, bullen, pastan', skog: 'kantarellen, karljohanssvampen, blåbären' }),
  smakryp: by({ '0 ben': 'daggmasken, snigeln, snigeln med hus', '6 ben': 'myran, nyckelpigan, humlan, fjärilen, biet, gräshoppan', '8 ben': 'spindeln, lockespindeln', fler: 'gråsuggan, enkelfotingen, tusenfotingen' }),
  el: by({ el: 'tvättmaskinen, kylskåpet, brödrosten, strykjärnet, dammsugaren', batteri: 'ficklampan, fjärrkontrollen, leksaksroboten', ingen: 'sopborsten, saxen, gungan, boken, cykeln' }),
  verktyg: by({ lupp: 'myran, blomman, lövet', vag: 'stenen, potatisen, äpplet', linjal: 'pinnen, pennan, kotten', matt: 'mjölken, riset, vattnet' }),
  magnet: by({ fastnar: 'gemet, spiken, skruven, saxen, hammaren', 'fastnar inte': 'suddgummit, plastlinjalen, garnet, klossarna, pappret, stenen, folien, läskburken' }),
  stad: by({ stad: 'spårvagnen, höghuset, tunnelbanan, torget', land: 'traktorn på åkern, skördetröskan, kon i hagen, sädesfältet, fåren i hagen', bada: 'lekplatsen, bussen, mataffären, barnet som cyklar' }),
  landhav: by({ hav: 'valen, torsken, bläckfisken, segelbåten, maneten', land: 'huset, granen, bilen, hästen, cykeln', bada: 'sälen, måsen, pingvinen' }),
  atamed: by({ sked: 'soppa, gröt, yoghurt, flingor', pinnar: 'nudlar, ris med grönsaker', fingrar: 'injera, tunnbrödsrulle, majskolv, pizza', gaffel: 'spagetti, pannkakor, våffla' }),
  ring112: by({ 112: 'det brinner, någon vaknar inte, någon har gått genom isen, bilarna har krockat', 'en vuxen hjälper': 'ett skrapat knä, nallen ramlade, en lös tand, kritan gick av' }),
  varmkall: by({ kallt: 'Kiruna i januari, Nuuk i januari, Ulan Bator i januari, Yellowknife i januari', varmt: 'Kairo i juli, Bangkok i januari, Kingston i augusti, Havanna i januari' }),
  knuffa: (w) => (/framför sig|flyttar en låda|ger fart|rullar en stor|går med barnvagnen|kör en skottkärra/.test(w) ? 'PUTTA' : /kommer efter|dragkamp|byrålåda|mot sig|stänger jackan/.test(w) ? 'DRA' : undefined),
};
/** what gets thumbs down: scenes by their word, sentences by their text; everything else on a thumbs page is thumbs up */
const DOWN = new Set(['nysa rakt ut', 'dricka ur samma glas', 'hosta rakt ut', 'äta med samma sked', 'isen', 'bryggan', 'bygget', 'vägen', 'kasta skräp i vattnet', 'låta vattnet rinna', 'hälla olja i vasken', 'köra bil när man kan gå', 'röd gubbe', 'mellan bilar', 'i kurvan', 'springer rakt ut', 'knuffar', 'tar allt', 'river tornet', 'skrattar åt någon',
  'vill inte kramas', 'vill inte bli kittlad', 'vill inte brottas', 'vill inte att någon rör håret', 'skrattar med', 'tar mössan', 'stänger ute', 'Rosa är bara för flickor.', 'Bara pojkar kan spela fotboll.', 'Pojkar får inte leka med dockor.', 'Flickor kan inte bygga höga torn.']);
const UP = new Set(['nysa i armvecket', 'nysa i pappersnäsduk', 'tvätta händerna', 'stanna hemma med feber', 'skolgården', 'gräsmattan', 'pulkabacken', 'skogen med en vuxen', 'sortera skräpet', 'panta flaskor', 'cykla', 'stänga av kranen', 'laga kläder', 'övergångsstället', 'grön gubbe', 'hand i hand', 'tittar åt båda hållen', 'hjälper upp', 'delar kritorna', 'bygger ihop', 'tröstar',
  'vill kramas', 'vill vinka', 'vill göra high five', 'vill hälsa med näven', 'säger stopp|beratta', 'berättar för en vuxen', 'står bredvid kompisen', 'bjuder in', 'Alla som vill får dansa.', 'Alla får gråta när de är ledsna.', 'Grävmaskinen är till för alla som vill leka med den.', 'Man får ha långt hår eller kort hår, precis som man vill.']);
const SAYDOWN = ['Ät lite bara', 'retar kompisen för maten', 'på kompisens tallrik i smyg', 'slutar tvätta händerna', 'nyser i handen', 'fast det har feber', 'torkar näsan på kompisens tröja', 'Vi bor på månen', 'platt som en pannkaka', 'lyser själv som en lampa', 'ut på isen själv', 'gömmer sig så att ingen', 'hur långt man vill', 'kastar saker när', 'slår den som', 'river kompisens teckning', 'starkast får gungan', 'skriker högst', 'när du tittar bort', 'krama ett barn som inte vill', 'hålla det hemligt om någon rör', 'fortsätta kittlas', 'bara berätta en gång', 'klara allt själv', 'aldrig berätta igen', 'Skyll dig själv', 'bara på skoj', 'håller det hemligt', 'tittar klart fast', 'visar det för en mindre kompis', 'berättar för en okänd', 'frågar i ett spel på nätet', 'okänd person i en bil', 'vunnit ett pris', 'bara två färger', 'bara i Sverige', 'den 6 juni', 'fast den är trasig', 'lysa hela natten', 'mer mat än det orkar', 'lämnar vi i skogen', 'ingen roll vad vi gör', 'skratta åt någons kläder', 'bara för flickor', 'för du är en pojke'];
const SAYUP = ['innan jag delar min mat', 'när jag har ätit jordnötssmör', 'alla kan äta på kalaset', 'Jag hämtar en vuxen direkt', 'tar vaccin för att skydda sig', 'rädd för sprutan', 'slänger pappersnäsduken', 'vilar och dricker vatten', 'Solen är en stjärna', 'Månen går runt jorden', 'finns kvar på dagen', 'innan det går iväg', 'ber en vuxen om hjälp', 'där en vuxen kan se', 'Kan du hjälpa mig', 'andas lugnt', 'gråter en stund', 'räknar till fem', 'räknar till tjugo', 'Vi turas om', 'något annat tillsammans', 'säga nej till en kram', 'slutar man direkt', 'får ändra sig', 'om något känns fel', 'om den första inte lyssnar', 'ska hjälpa ett barn', 'aldrig barnets fel', 'så gör vi inte här', 'för en vuxen till', 'hämtar en vuxen när', 'fast det klickade själv', 'som det litar på', 'innan det klickar', 'Polisen hjälper dig', 'Rösten på 112', 'lärare frågar', 'är den 6 februari', 'ringen är solen', 'är solen och månen', 'har samma flagga', 'inte i sladden', 'när en sladd är trasig', 'båda sidorna av pappret', 'lånar böcker', 'får någon annan', 'Bilar är till för alla', 'som jag tycker om', 'nagellack'];
const sayTruth = (l) => { const d = SAYDOWN.some((x) => l.includes(x)), u = SAYUP.some((x) => x.split('|').some((y) => l.includes(y))); return d === u ? null : u ? 'ja' : 'nej'; };
const EATS = { Älgen: 'tallkvist, björklöv, blåbärsris', Ekorren: 'grankotte, svamp, solrosfrön', Räven: 'mus, daggmask', Björnen: 'blåbär, myra', Igelkotten: 'daggmask, snigel, larv', Kon: 'gräs', Haren: 'gräs, björklöv, blåbärsris', Ugglan: 'mus', Grodan: 'mygga, larv', Blåmesen: 'larv, solrosfrön' };
/** food a reader could also call right although it is not in the list above: never offered as a wrong answer */
const MAYBE = { Älgen: 'gräs, blåbär', Ekorren: 'tallkvist, blåbär', Räven: 'blåbär, fisk, snigel, larv', Björnen: 'fisk, gräs, larv, björklöv, blåbärsris', Igelkotten: 'myra, blåbär, svamp, mus', Kon: 'björklöv, blåbärsris, tallkvist', Haren: 'tallkvist, blåbär', Ugglan: 'larv, daggmask, fisk', Grodan: 'daggmask, snigel, myra', Blåmesen: 'mygga, grankotte, blåbär, svamp' };
const WEAR = { regn: 'regnjackan, stövlarna, paraplyet, regnbyxorna', sno: 'overallen, vantarna, mössan, vinterkängorna, halsduken', sol: 'solhatten, shortsen, t-shirten, sandalerna, solglasögonen' };
const weather = (l) => (/regn/i.test(l) ? 'regn' : /snö/i.test(l) ? 'sno' : /solen|varmt|het/i.test(l) ? 'sol' : null);
const HAS = { mjölk: 'glassen, smöret, yoghurten, osten', ägg: 'pannkakorna, muffinen, det stekta ägget, det kokta ägget', vete: 'pastan, kringlan, brödet, bullen' }, SAFE = W('äpplet, bananen, moroten, gurkan, potatisen, majsen, päronet, tomaten, vindruvorna, melonen, broccolin, kålen');
const FIX = [[/hål|söm|knappen/i, 'nål och tråd'], [/boken|affischen/i, 'tejp'], [/bollen|däck/i, 'pump'], [/ficklampan/i, 'batterier'], [/stolen/i, 'skruvmejsel']];
const GEAR = [[/cykla|pulka|skridskor|rida/, 'hjälm'], [/bil\. Vad behöver/, 'bälteskudde och bälte'], [/båt|kanot/, 'flytväst'], [/mörkt/, 'reflexväst']];
const FEEL = [[/rev Sams|Sam vill skrika/, 'arg'], [/Mirjam gråter/, 'ledsen'], [/åskar/, 'rädd'], [/skrattar|ler\./, 'glad'], [/gäspar/, 'trött']];
const FEAST = [[/granen?|jul\./, 'jul'], [/ramadan/, 'id al-fitr'], [/chanukka/, 'chanukka'], [/fjädrar/, 'påsk'], [/diwali/, 'diwali'], [/Nouruz/, 'nouruz'], [/midsommar/, 'midsommar'], [/luciatåg/, 'lucia'], [/fyller år/, 'födelsedag']];
const NEED = [[/fryser/, 'en varm tröja'], [/hungrigt/, 'soppa'], [/törstigt/, 'vatten'], [/regnet/, 'ett paraply'], [/knät/, 'ett plåster'], [/ensamt/, 'fråga: Vill du vara med?'], [/kassar/, 'hjälpa till att bära'], [/låst/, 'nyckeln']];
const WHO = [[/Bibeln|blev bra/, 'Maja'], [/Koranen|Allah/, 'Yusuf'], [/Brahma|om och om igen/, 'Asha'], [/forskarna|stor smäll/, 'Elis']];
const MOVE = W('springa, hoppa, spela fotboll, simma, åka skridskor, gymnastik, cykla, dansa'), STILL = W('läsa, spela schack, lägga pussel, spela tv-spel, titta på tv, måla, skriva, sy');
const SHINE = W('ficklampan, stearinljuset, lampan, lägerelden, solen, stjärnorna, lyktan, blixten'), DARK = W('boken, nallen, stenen, mössan, stolen, äpplet, hinken, jackan, reflexen, månen, spegeln, reflexvästen');
const PACK = W('matlådan, mössan, visselpipan, reflexvästen, den varma tröjan, vattenflaskan'), HOME = W('klossarna, festhatten, tofflorna, tv-spelet, väckarklockan, spegeln');
const THENNOW = { ny: W('matbutik med pantautomat, frisör, busskur, elbil och laddstolpe, cykelbana, någon med mobil, elsparkcykel'), samma: W('kyrkan, trädet, vattentornet') };
const TREE = { björk: { HÖST: 'gula löv som faller', VINTER: 'inga löv, snö på grenarna', VÅR: 'små ljusa löv och hängen', SOMMAR: 'många gröna löv' }, rönn: { HÖST: 'röda bär och röda löv', VINTER: 'inga löv, snö på grenarna', VÅR: 'små ljusa löv', SOMMAR: 'gröna löv och små gröna bär' } };
/** the good answer in the pages with spoken answers One, Two, Three */
const GOODSAY = {
  djurvard: /väntar|tittar|låter|försiktigt|lugnt|inte rör|utan att|säger till en vuxen|vuxen/i, ring112: /Pappa ramlade|Björkgatan|Jag heter Alva|stannar i telefonen/, vintern: null, kompis: null, snall: null,
};
/** the answers as the key writes them */
const KEYWORD = { ja: 'tummen upp', nej: 'tummen ner', sover: 'sover', flyger: 'flyger bort', ute: 'är ute', jord: 'nere i jorden', trad: 'på träd', falt: 'som säd på åkern', skog: 'i skogen', '0 ben': 'inga ben', fler: 'fler än 8 ben', el: 'el ur väggen', ingen: 'ingen el', vag: 'våg', matt: 'mått', PUTTA: 'puttar', DRA: 'drar', stad: 'i staden', land: 'på landsbygden', bada: 'på båda ställena' };
const keyWord = (p, r, w) => { if (/^[1-4]$/.test(w)) return 'siffran ' + w; if (p.mode === 'landhav') return { hav: 'hav', land: 'land', bada: 'både land och hav' }[w]; if (p.mode === 'skugga') return 'skugga ' + (r.opts.findIndex((o) => o.w === w) + 1); return KEYWORD[w] || w; };
const entries = (f) => [...f.matchAll(/(?:^|\n| {3})(\d+): (.+?)(?= {3}\d+: |\n|$)/g)].map((m) => m[2]).concat([...f.matchAll(/(?<=^|\n|\. |  )(Bollen|Draken|Hinken|Kronan|Tärningen|Trumman|Nyckeln|Drakens|Stjärnan): (.+?)\./g)].map((m) => m[2]));
const keyEntries = (p) => entries(p.mode === 'rymden' ? p.facit.replace(/\n1: [^\n]+/, '') : p.facit);
const orders = (f) => { const m = f.match(/Från vänster: ([\d, ]+)/); if (m) return m[1].split(', ').map(Number); const z = f.match(/Översta raden: ([\d, ]+)\. Nedersta raden: ([\d, ]+)/); return z ? (z[1] + ', ' + z[2]).split(', ').map(Number) : null; };
/** the stories: the words each step must hold, in the right order */
const STORY = {
  tander: [/tandkräm/, /Borsta alla/, /Spotta/, /Klart/], skolvag: [/Stanna/, /Titta/, /Vänta/, /Gå rakt/], kompis: [/ser att/, /säger hej/, /Får jag/, /tillsammans/], vilse: [/tappat bort/, /mössan/, /visselpipan/, /hittar henne/], skarm: [/dyker upp/, /Lägg ner/, /Gå till en vuxen/, /Visa och prata/],
  duka: [/bricka/, /kniv och gaffel/, /Ta lagom/, /Skrapa/], fro: [/jord i/, /fröna/, /Vattna/, /växer/], brak: [/Båda vill/, /Stopp/, /En berättar/, /flera idéer/, /väljer/, /De prövar/],
};
/** copies 1 and 2 of these pages meet the same thing again, on purpose */
/** what the child does itself, or a small pool on purpose: a run of five copies may meet the same page twice */
const REPEAT = ['mane', 'friktion', 'samer', 'vuxna', 'adress', 'batar', 'ort', 'svar'];
const SAME = { tradet: 'four seasons', allergi: 'three allergies, other food', samer: 'one national day', svar: 'four children', kladdig: 'three weathers, other clothes', duka: 'one table', skolvag: 'reflector pair', batar: 'own trial', ljus: 'one room', friktion: 'shoe pair', skugga: 'big and small shadow', mane: 'one month', ort: 'seven new things', kvarter: 'one block, other places', skolkarta: 'one school, other rooms' };

/* ---------------------------------------------------------------- one page */
function faults(html, extra) {
  const p = read(html, extra), f = new Set(), bad = (m) => f.add(m); const m = p.mode, all = p.child + ' ¶ ' + p.teacher;
  if (!m || !p.lv) bad('no page');
  if (/undefined|NaN|\[object|null|””|““|  \.|\s,|\.\.(?!\.)|\$\{/.test(all)) bad('the text has a hole: ' + (all.match(/.{0,20}(undefined|NaN|\[object|null|””|““|  \.|\s,|\.\.(?!\.)|\$\{).{0,20}/) || [''])[0]);
  if (/[\u{1F000}-\u{1FFFF}\u2705\u274C]/u.test(all)) bad('an emoji');
  if (!p.parts.length || !/Så gör ni/.test(p.parts[0].label) || p.parts.some((x) => !x.text.trim())) bad('the page for the teacher is not whole');
  if (p.root.find('.vk-draw > .vk-small').length && !/[Rr]ita/.test(p.teacher)) bad('the drawing box is not in the steps for the teacher');
  // order rows
  const ord = p.rows.filter((r) => r.opts.some((o) => o.order)), ans = p.rows.filter((r) => r.need > 0);
  for (const r of ord) {
    const nums = r.opts.map((o) => o.order), set = nums.filter(Boolean).sort((a, b) => a - b); if (set.some((x, i) => x !== i + 1)) bad('order numbers are not 1 to ' + set.length);
    if (['kvarter', 'skolkarta'].includes(m)) { const e = entries(p.facit); r.opts.filter((o) => o.order).forEach((o) => { if ((e[o.order - 1] || '').toLowerCase() !== o.w.toLowerCase()) bad('the map and the key differ'); }); continue; }
    const k = orders(p.facit); if (!k || k.join() !== nums.join()) bad(`the key gives the order ${k}, the page ${nums}`);
    if (STORY[m]) { const w = r.opts.slice().sort((a, b) => a.order - b.order).map((o) => o.w); let i = 0; for (const s of w) { while (i < STORY[m].length && !STORY[m][i].test(s)) i++; if (i++ >= STORY[m].length) bad('the story is out of order: ' + s); } }
    if (m === 'tradet') { const got = r.opts.slice().sort((a, b) => a.order - b.order).map((o) => o.w).join(); if (!['host,vinter,var,sommar', 'var,sommar,host,vinter', 'vinter,var,sommar,host', 'sommar,host,vinter,var'].includes(got)) bad('the seasons do not follow one another: ' + got); }
    if (m === 'batar') { const n = [...p.facit.matchAll(/(foliebåten|plastlådan|barkbåten) (\d+)/gi)].reduce((a, x) => ({ ...a, [x[1].toLowerCase()]: Number(x[2]) }), {}), w = r.opts.slice().sort((a, b) => a.order - b.order).map((o) => n[o.w.toLowerCase()]); if (w.some((x, i) => i && x >= w[i - 1])) bad('the boats are not in the order of their stones'); }
    if (m === 'ljus' && r.opts.slice().sort((a, b) => a.order - b.order).map((o) => o.w).join() !== 'ljust,skum,morkt'.replace('skum', 'skumt') && r.opts.slice().sort((a, b) => a.order - b.order).map((o) => o.w).join() !== 'ljust,skum,morkt') bad('the light does not fall');
    if (['familjer', 'hemma', 'samer', 'rymden'].includes(m)) { const w = r.opts.slice().sort((a, b) => a.order - b.order).map((o) => o.w); if (m === 'samer') { const cue = { '6 februari': /nationaldag/, solen: /röda delen av ringen är solen/, månen: /blå delen av ringen är månen/ }; w.forEach((n, i) => { if (!(cue[n] || /^\b\B/).test(p.say[i] || '')) bad('the card and the line differ: ' + n); }); } if (m === 'familjer') w.forEach((n, i) => { if (!(p.say[i] || '').includes('Jag heter ' + n)) bad('the family read is not the family numbered: ' + n); }); if (m === 'rymden') { const cue = { solen: /ger oss ljus|lyser så starkt/, jorden: /Här bor vi|Vi står på den/, månen: /går runt|banan/, stjärnorna: /långt borta|prickar/ }; w.forEach((n, i) => { if (!cue[n].test((p.say[i] || ''))) bad('the sky line is about something else'); }); } if (m === 'hemma') w.forEach((n, i) => { const c = { TORSDAG: /torsdag/i, SÖNDAG: /söndag/i, LÖRDAG: /lördag/i, FREDAG: /fredag/i, 'VARJE VECKA': /varje|vecka/i, VINTER: /vinter|jul|snö/i, KVÄLL: /kväll|somna/i }[n]; if (c && !c.test(p.say[i] || '')) bad('the card and the line differ: ' + n); }); }
  }
  // answer rows
  const e = keyEntries(p); let ei = 0;
  const signLines = p.say.filter((l) => /^Raden med /.test(l)), thumbSay = ans.filter((r) => !r.w && r.opts.map((o) => o.w).join() === 'ja,nej'), signRows = ans.filter((r) => !r.w);
  let ts = 0; const plainSay = p.say.filter((l) => !/^Raden med /.test(l)), usedOrder = ord.length && (STORY[m] || ['rymden', 'samer'].includes(m)) ? Math.max(...ord[0].opts.map((o) => o.order)) : 0;
  let li = usedOrder;
  ans.forEach((r) => {
    const R = r.opts.filter((o) => o.right).map((o) => o.w), names = r.opts.map((o) => o.w); if (R.length !== r.need) return bad(`${R.length} right answers, ${r.need} wanted`);
    if (new Set(names).size !== names.length) bad('an answer twice in a row');
    const thumbs = names.join() === 'ja,nej', line = p.say.length >= usedOrder + ans.length ? p.say[usedOrder + ans.indexOf(r)] : signLines.length === thumbSay.length && thumbs && !r.w ? signLines[ts] : p.say[li]; li++; if (thumbs && !r.w) ts++;
    // the key names the marked answers
    if (!['sova', 'batar', 'ljus', 'ort', 'mane', 'friktion', 'vilse'].includes(m) && !(m === 'skolvag' && !thumbs) && !(m === 'tander') && !(m === 'duka') && !(m === 'skugga' && /nallen (långt|nära)/.test(names.join()))) {
      const got = e[ei++], want = R.map((w) => keyWord(p, r, w)); if (!got) bad('the key has no entry for a row'); else if (m === 'landhav' || want.length === 1 ? got !== want[0] && !(p.lv === 1 && m === 'el' && got === { el: 'behöver el', ingen: 'behöver inte el' }[R[0]]) : got.split(' och ').sort().join() !== want.slice().sort().join()) bad(`the key says "${got}", the page "${want.join(' + ')}"`);
    }
    // the facts of this file
    const T = ROW[m];
    if (thumbs) { let t; if (r.w) { const k = DOWN.has(r.w) || DOWN.has(r.w + '|' + m) ? 'nej' : UP.has(r.w) || UP.has(r.w + '|' + m) ? 'ja' : null; t = k; } else t = sayTruth(line || ''); if (!t) bad('no fact for: ' + (r.w || line)); else if (t !== R[0]) bad(`wrong thumb: ${r.w || line}`); }
    else if (T && r.w) { const t = typeof T === 'function' ? T(r.w) : T[r.w]; if (!t) bad('no fact for: ' + r.w); else if (t !== R[0]) bad(`wrong: ${r.w} is ${t}, not ${R[0]}`); if (!names.includes(t)) bad('the true answer is not offered: ' + r.w); if (line && !line.toLowerCase().includes((r.w || '').split(' ')[0].toLowerCase().slice(0, 3)) && ['vintern', 'skorda', 'smakryp', 'el', 'verktyg', 'magnet', 'landhav'].includes(m)) bad(`the line read is not about ${r.w}: ${line}`); }
    else if (/^[1-4]$/.test(names[0]) && line) { const q = [...line.matchAll(/(Ett|Två|Tre|Fyra): ”(.*?)”(?= (?:Ett|Två|Tre|Fyra): |$)/g)].map((x) => x[2]); if (q.length !== names.length) bad(`${q.length} spoken answers for ${names.length} numbers`); const re = GOODSAY[m]; if (re && m === 'ring112') { if (!re.test(q[Number(R[0]) - 1] || '')) bad('the wrong answer to the voice is marked'); if (q.filter((x) => re.test(x)).length !== 1) bad('two good answers'); } }
    const pickBy = (table) => { const z = table.find(([re]) => re.test(line || '')); if (!z) return bad('no fact for: ' + line); if (z[1] !== R[0]) bad(`wrong: ${line} is ${z[1]}, not ${R[0]}`); };
    if (m === 'laga') pickBy(FIX); if (m === 'skydd') pickBy(GEAR); if (m === 'hogtid') pickBy(FEAST); if (m === 'hjalpa') pickBy(NEED); if (m === 'svar') pickBy(WHO); if (m === 'kansla' && !thumbs) pickBy(FEEL);
    if (m === 'djurmat') { const n0 = ((line || '').match(/^Vad äter (\S+?)\?/) || [])[1] || '', a = n0.charAt(0).toUpperCase() + n0.slice(1); if (!EATS[a]) bad('no food known for ' + a); else { R.forEach((w) => { if (!W(EATS[a]).includes(w)) bad(`${a} does not eat ${w}`); }); names.filter((w) => !R.includes(w)).forEach((w) => { if (W(EATS[a]).includes(w) || W(MAYBE[a]).includes(w)) bad(`${a} may eat ${w} too`); }); } }
    if (m === 'allergi' && !thumbs) { const a = Object.keys(HAS).find((k) => (line || '').includes(k)); if (!a) bad('no allergy named'); else names.forEach((w) => { const h = W(HAS[a]).includes(w); if (h !== R.includes(w)) bad(`${a}: ${w}`); if (!h && !SAFE.includes(w)) bad('not a safe food: ' + w); }); }
    if (m === 'kladdig') { const a = weather(line || ''); if (!a) bad('no weather in: ' + line); else { const out = /upp ur väskan igen/.test((line || '')); names.forEach((w) => { const fit = W(WEAR[a]).includes(w); if (fit !== (out ? !R.includes(w) : R.includes(w))) bad(`${a}: ${w}${out ? ' (what does not fit)' : ''}`); }); } }
    if (m === 'varmkall' && !T[r.w || '']) { const cold = /januari|päls|snö|is /.test(line || '') && !/Bangkok|Havanna/.test(line || ''); names.forEach((w) => { const c = W(WEAR.sno).includes(w), h = W(WEAR.sol).includes(w); if (c === h) bad('clothes for no weather: ' + w); if ((cold ? c : h) !== R.includes(w)) bad(`${cold ? 'cold' : 'warm'}: ${w}`); }); }
    if (m === 'sova') names.forEach((w) => { if (MOVE.includes(w) === STILL.includes(w) || MOVE.includes(w) !== R.includes(w)) bad('moving or still: ' + w); });
    if (m === 'ljus') { if (r.need === 1 && R[0] !== 'ljust') bad('the bright room'); if (r.need > 1) names.forEach((w) => { if (SHINE.includes(w) === DARK.includes(w) || SHINE.includes(w) !== R.includes(w)) bad('shines by itself: ' + w); }); }
    if (m === 'vilse') { if (r.need > 1) { names.forEach((w) => { if (PACK.includes(w) === HOME.includes(w) || PACK.includes(w) !== R.includes(w)) bad('to the forest: ' + w); }); R.forEach((w) => { if (!p.facit.includes(w)) bad('the key does not name ' + w); }); } }
    if (m === 'ort') names.forEach((w) => { if (THENNOW.ny.includes(w) === THENNOW.samma.includes(w) || THENNOW.ny.includes(w) !== R.includes(w)) bad('new or the same: ' + w); if (R.includes(w) && !p.facit.includes(w)) bad('the key does not name ' + w); });
    if (m === 'tradet') { const s = ['HÖST', 'VINTER', 'VÅR', 'SOMMAR'].find((x) => (line || '').toUpperCase().includes(x)), t = Object.values(TREE).find((x) => Object.values(x).includes(R[0]) && names.every((w) => Object.values(x).includes(w))); if (!s || !t || t[s] !== R[0]) bad(`the tree of ${s}: ${R[0]}`); }
    if (m === 'affar') { const n = Number(R[0].split(' ')[0]); if (names.some((w) => !/^\d+ (krona|kronor)$/.test(w) || (w === '1 krona') !== (parseInt(w, 10) === 1))) bad('one krona, two kronor'); if (n < 1 || n > 10) bad('a price over ten'); }
    if (m === 'skugga' && names[0].startsWith('skuggan')) { const a = (line || '').match(/skuggan av (.+?)\?/); if (!a || R[0] !== 'skuggan av ' + a[1]) bad(`the shadow of ${a && a[1]}: ${R[0]}`); }
    if (m === 'batar' && r.need === 1) { const n = names.map((w) => Number((w.match(/(\d+) sten/) || [])[1])); if (n.indexOf(Math.max(...n)) !== names.indexOf(R[0]) || n.filter((x) => x === Math.max(...n)).length > 1) bad('the best boat is not marked'); }
    if (m === 'tander' && r.need === 1 && names.includes('vatten') && R[0] !== 'vatten') bad('water is the tooth drink');
    if (m === 'duka' && r.need === 1 && R[0] !== 'rätt dukad') bad('a wrong place is marked as right');
    if (m === 'friktion' && r.need === 1 && R[0] !== 'räfflad sula') bad('the wrong sole is marked');
    if (m === 'skolvag' && !thumbs && R[0] !== 'barnet med reflex') bad('the reflector');
    // the line read must not hold the answer (unless it names every answer)
    if (line && !thumbs && !/^[1-4]$/.test(names[0]) && !['hogtid', 'skugga', 'atamed'].includes(m) && !(m === 'ring112' && names.length === 2) && !(p.lv === 1 && m === 'el') && m !== 'magnet') { const has = (w) => new RegExp('(^|[^a-zåäö])' + w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '([^a-zåäö]|$)', 'i').test(line); if (R.some(has) && !names.every(has)) bad(`the line read gives the answer: ${line}`); }
  });
  return { f: [...f], p };
}
/** the rows of a page as words, for "copy 1 and copy 2 share no row" */
const rowNames = (p) => p.rows.filter((r) => r.need > 0).flatMap((r, i) => { if (r.w) return [r.w]; return []; }).concat(p.say.filter((l) => /^Raden med |\?$|\? Ett: /.test(l) && !['lek'].includes(p.mode)).map((l) => l.replace(/^Raden med [^:]+: /, '')));

(async () => {
  const t0 = Date.now(), types = {}, sv = require(path.join(WG, 'i18n/strings.sv.json')), titles = {};
  for (const x of Object.values(sv.types || sv)) if (x && x.title) titles[x.title] = (titles[x.title] || 0) + 1;
  for (const id of IDS) {
    let t; try { t = loadType(id); } catch (e) { ok(false, `${id} does not load: ${e.message}`); continue; } types[id] = t;
    const S = resolveStrings(id, 'sv', t), ins = [1, 2, 3].map((l) => withLevelInstruction(S, id, l, 'sv').instruction), sk = t.skillSentence && t.skillSentence.sv, plain = (s) => String(s).replace(/\u00A0/g, ' ');
    ok(plain(S.title) === REG[id].title && S.title.length <= 70, `${id} title: ${S.title}`); ok(titles[REG[id].title] === 1, `${id} title used ${titles[REG[id].title]} times`);
    ok(new Set(ins).size === 3 && ins.join() === REG[id].lv.join(), `${id} level instructions`); ok(sk && sk.full.length >= 120 && sk.full.length <= 170, `${id} skill sentence ${sk && sk.full.length}`);
    if (NEW[id]) { let threw = false; try { t.build({ difficulty: 1, locale: 'de' }, { rng: makeRng('1') }); } catch (e) { threw = true; } ok(threw && t.onlyLocales.join() === 'sv', `${id} prints another language`); }
  }
  /* pages and tells */
  let pages = 0; const clean = {};
  for (const id of IDS) for (const lv of [1, 2, 3]) {
    if (!types[id]) continue;
    const seen = {}, pos = {}, sigs = [], names = [], places = []; let long = 0, spoken = 0, kk = 3, three = 0, up = 0, th = 0, oneSided = 0;
    for (let s = 1; s <= SEEDS; s++) {
      let b; try { b = build(types[id], lv, s); } catch (e) { seen['throws: ' + e.message] = s; continue; }
      if (s < 6) { const w = types[id].build({ theme: null, difficulty: lv, locale: 'sv' }, { rng: makeRng(instanceSeed({ typeId: id, theme: null, difficulty: lv, seedEpoch: 1, variant: s })), variant: s + 7, seedVariant: s }); if (w.bodyHtml !== b.bodyHtml || w.extraPages[0].bodyHtml !== b.extraPages[0].bodyHtml) seen['the wave numbers its copies through the levels and gets another page'] = s; }
      pages++; const { f, p } = faults(b.bodyHtml, b.extraPages[0].bodyHtml); f.forEach((x) => { seen[x] = seen[x] || s; }); if (s === 1) clean[id + '|' + lv] = b;
      sigs.push(b.bodyHtml.replace(/src="[^"]*"/g, '') + p.teacher); names.push(rowNames(p));
      const one = p.rows.filter((r) => r.need === 1 && r.opts.length > 1), at = one.map((r) => r.opts.findIndex((o) => o.right)); places.push((ROW[p.mode] && p.rows[0] ? p.rows[0].opts.map((o) => o.w.slice(0, 2)).join('') : '') + p.rows.filter((r) => r.need).map((r) => r.opts.map((o, i) => (o.right ? i : '')).join('')).join() + '|' + p.rows.map((r) => r.opts.map((o) => o.order).join('')).join());
      one.forEach((r, i) => { const k = r.opts.length, th2 = r.opts.map((o) => o.w).join() === 'ja,nej'; if (th2) { th++; if (at[i] === 0) up++; } else if (!ROW[p.mode] || !r.w) (pos[k] = pos[k] || Array(k).fill(0))[at[i]]++; });
      const thumbs = one.filter((r) => r.opts.map((o) => o.w).join() === 'ja,nej').map((r) => r.opts[0].right); if (thumbs.length > 2 && new Set(thumbs).size === 1) oneSided++;
      if (at.some((x, i) => i > 2 && x === at[i - 1] && x === at[i - 2] && x === at[i - 3])) three++;
      p.say.forEach((l) => { const q = [...l.matchAll(/(Ett|Två|Tre|Fyra): ”(.*?)”(?= (?:Ett|Två|Tre|Fyra): |$)/g)].map((x) => x[2]); if (q.length < 2) return; const r = one.filter((x) => /^[1-4]$/.test(x.opts[0].w))[p.say.filter((z) => /(Ett): ”/.test(z)).indexOf(l)]; if (!r) return; spoken++; kk = q.length; const j = r.opts.findIndex((o) => o.right); if (q.every((x, n) => n === j || x.length < q[j].length)) long++; });
    }
    const T = `${id} L${lv}`, mode = REG[id].mode;
    ok(!Object.keys(seen).length, `${T}: ${Object.entries(seen).slice(0, 4).map(([m, s]) => `${m} (seed ${s})`).join(' | ')}`);
    ok(new Set(sigs.slice(0, 5)).size === Math.min(5, SEEDS) && (places[0] !== places[1] || !places[0].replace(/[|,]/g, '')) && (places[2] !== places[3] || !places[2].replace(/[|,]/g, '')), `${T}: copies 1 to 5 repeat, or a pair has the same answer places`);
    let same = 0; for (let i = 0; i + 4 < sigs.length; i++) if (new Set(sigs.slice(i, i + 5)).size < 5) same++; ok(same / SEEDS < 0.04 || REPEAT.includes(mode), `${T}: ${same} runs of five copies with a repeat`); ok(sigs.every((x, i) => !(i % 2) || x !== sigs[i - 1]), `${T}: copies 1 and 2 are the same page`);
    if (!SAME[mode]) { let sh = '', c = 0; for (let i = 0; i + 1 < names.length; i += 2) { const d = names[i].filter((x) => names[i + 1].includes(x)); if (d.length) { c++; sh = sh || d[0]; } } ok(!c, `${T}: copies 1 and 2 share a row in ${c} pairs: ${sh}`); }
    { let c = 0, n = 0; for (let i = 0; i + 1 < places.length; i += 2) { if (places[i].replace(/[|,]/g, '').length < 1) continue; n++; if (places[i] === places[i + 1]) c++; } if (n) ok(c / n < 0.05, `${T}: copies 1 and 2 have the answers in the same places in ${c} of ${n} pairs`); }
    for (const [k, a] of Object.entries(pos)) { const n = a.reduce((x, y) => x + y, 0); if (n > 300) ok(a.every((x) => x / n > 0.6 / k && x / n < 1.4 / k), `${T} places ${a.map((x) => (x / n).toFixed(2))}`); }
    if (th > 300) ok(up / th > 0.35 && up / th < 0.65, `${T}: thumbs up in ${(100 * up / th).toFixed(0)} %`); ok(!oneSided, `${T}: every thumb the same on ${oneSided} pages`);
    ok(three / SEEDS < 0.03, `${T}: the same place four times running on ${three} pages`);
    if (spoken) ok(long / spoken < 1.45 / kk + 0.02, `${T}: the right sentence is the longest in ${(100 * long / spoken).toFixed(0)} % of ${kk}`);
  }
  console.log(`pages: ${pages} built and read (${SEEDS} seeds a level)`);
  /* poisons on the page side */
  let kill = 0, pois = 0; const judge = (n, hit) => { pois++; if (hit) kill++; ok(hit, `POISON ${n} survived`); }, F = (h, x) => faults(h, x).f;
  if (!args.includes('--no-poison')) {
    for (const [k, b] of Object.entries(clean)) {
      const [id, lv] = k.split('|'), H = b.bodyHtml, X = b.extraPages[0].bodyHtml, T = `${id} L${lv}`;
      ok(!F(H, X).length, `CONTROL ${T} is not clean`);
      if (H.includes(' data-vk-right="1"')) {
        judge(`${T} the right answer taken away`, F(H.replace(' data-vk-right="1"', ''), X).length > 0);
        const $ = cheerio.load(H, null, false), row = $('[data-vk-row]').filter((_, r) => Number($(r).attr('data-vk-need')) >= 1).first(), o = row.find('[data-vk-opt]'), j = o.toArray().findIndex((e) => $(e).attr('data-vk-right')), n = o.toArray().findIndex((e) => !$(e).attr('data-vk-right'));
        if (j >= 0 && n >= 0 && !['mane'].includes(REG[id].mode)) { o.eq(j).removeAttr('data-vk-right'); o.eq(n).attr('data-vk-right', '1'); judge(`${T} another answer marked`, F($.html(), X).length > 0); }
      }
      const $2 = cheerio.load(H, null, false), r2 = $2('[data-vk-order="1"]').first(); if (r2.length) { const q = r2.closest('[data-vk-row]').find('[data-vk-order="2"]'); r2.attr('data-vk-order', '2'); q.attr('data-vk-order', '1'); judge(`${T} two numbers changed over`, F($2.html(), X).length > 0); }
      const x2 = X.replace(/tummen upp|siffran 1(?= |<|\n)/, (z) => (z === 'tummen upp' ? 'tummen ner' : 'siffran 2')); if (x2 !== X && entries(read(H, X).facit).some((z) => /tummen upp|siffran 1/.test(z))) judge(`${T} a wrong key`, F(H, X.replace(/((?:\d|Bollen|Draken|Hinken): )(tummen upp|siffran 1)/, (z, a, w) => a + (w === 'tummen upp' ? 'tummen ner' : 'siffran 2'))).length > 0);
      judge(`${T} a hole in the teacher's text`, F(H, X.replace('</div></div>', ' undefined</div></div>')).length > 0);
    }
  }
  /* render */
  let ren = 0, swept = 0;
  if (!args.includes('--no-render')) {
    const puppeteer = require(require.resolve('puppeteer', { paths: [WG] })), { renderInstance } = require(path.join(WG, 'render', 'render-instance.js'));
    const OUT = fs.mkdtempSync(path.join(os.tmpdir(), 'sv-world-k-')), browser = await puppeteer.launch({ headless: 'new' }), page = await browser.newPage();
    const put = (h, x) => page.evaluate(async (a, b) => { document.querySelector('main.ws-body').innerHTML = a; if (b !== null) document.querySelector('[data-lcs-extra-page] [data-vk-adultpage]').outerHTML = b; await Promise.all([...document.images].map((i) => i.decode().catch(() => 0))); }, h, x);
    try {
      for (const id of IDS) for (const lv of [1, 2, 3]) {
        const t = types[id]; if (!t) continue; const s = withLevelInstruction(resolveStrings(id, 'sv', t), id, lv, 'sv');
        let r; try { r = await renderInstance({ type: t, theme: null, difficulty: lv, locale: 'sv', strings: { title: s.title, instruction: s.instruction, ...(s.printTitle ? { printTitle: s.printTitle } : {}), source: 'locale' }, variant: 1, page, outDir: OUT, baseName: 'x' }); } catch (e) { ok(false, `${id} L${lv} render: ${e.message}`); continue; }
        ren++; const f = [].concat(r.qa.lints || [], r.qa.verify || []); ok(!f.length, `${id} L${lv} render: ${f.slice(0, 3).join(' | ')}`);
        const bad = []; for (let v = 2; v <= SWEEP; v++) { const b = build(t, lv, v); await put(b.bodyHtml, b.extraPages[0].bodyHtml); swept++; for (const x of await t.verify(page)) bad.push(`copy ${v}: ${x}`); } ok(!bad.length, `${id} L${lv} layout: ${bad.slice(0, 3).join(' | ')}`);
        if (id === 'K-691' && lv === 2 && !args.includes('--no-poison')) {
          const b = build(t, lv, 1), P = async (n, fn, re) => { await put(b.bodyHtml, b.extraPages[0].bodyHtml); await page.evaluate(fn); const g = await t.verify(page); judge('render: ' + n, g.some((x) => re.test(x))); };
          await put(b.bodyHtml, b.extraPages[0].bodyHtml); ok(!(await t.verify(page)).length, 'CONTROL render is not clean');
          await P('a picture of 30 px', () => { const i = document.querySelector('[data-vk-opt] img'); i.style.width = i.style.height = '30px'; }, /30/);
          await P('a cell pushed over the next', () => { const o = document.querySelector('[data-vk-opt]'); o.style.position = 'relative'; o.style.left = '160px'; }, /./);
          await P('small print for the teacher', () => { document.querySelector('[data-lcs-extra-page] [data-vk-adult]').style.fontSize = '11px'; }, /11 pt/);
          await P('a right answer gone', () => document.querySelector('[data-vk-right]').removeAttribute('data-vk-right'), /0 right answers/);
        }
      }
    } finally { await browser.close(); fs.rmSync(OUT, { recursive: true, force: true }); }
    console.log(`render: ${ren} pages through the print pipeline, ${swept} more copies measured`);
  }
  console.log(`poisons killed: ${kill} of ${pois}`);
  console.log(`${fails.length ? 'FAIL' : 'PASS'}: ${pass} assertions passed, ${fails.length} failed (${((Date.now() - t0) / 1000).toFixed(0)} s)`);
  fails.slice(0, Number(process.env.GATE_SHOW || 40)).forEach((x) => console.log('  x ' + x.slice(0, 330)));
  process.exit(fails.length ? 1 : 0);
})();
