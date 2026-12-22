#!/usr/bin/env node
/**
 * verify-sv-last.js: the gate of batch sv-units-last (seven Swedish pages in bild, årskurs 2 and 3, Daily Teaching System,
 * 2026-12-22): G2-037, G2-038, G2-039, G3-009, G3-010, G3-011 and G3-012.
 *
 *   node qa/verify-sv-last.js [--seeds=400] [--sweep=5] [--no-render] [--no-poison] [--only=G2-037,...]
 *
 *   1  registry  every type loads and prints Swedish only; title at most 70 characters and used once; three different level
 *                instructions; skill sentence 120-170 characters
 *   2  pages     SEEDS seeds a level, read from the finished page and its page "Till läraren": every answer is judged by the facts
 *                written in THIS file; the steps follow SEQ; the letter of the foreground stands at the large, low picture; the
 *                letter of a paper stands on the part of the collage with that paper; a photograph is judged by its drawing, an
 *                advertisement by its words; every sum is worked out again; copies 1 to 5 differ
 *   3  tells     over the seeds every place holds the right answer in its share; "stämmer" and "stämmer inte" are even
 *   4  render    SWEEP copies of every level through the type's own print check (behind the render slot)
 *   5  poison    each check must fail on a page made wrong for it, and be quiet on the same page untouched
 */
'use strict';
const path = require('path'), WG = path.join(__dirname, '..');
const cheerio = require('cheerio'), { makeRng, instanceSeed } = require(path.join(WG, 'lib', 'rng.js')), { loadType } = require(path.join(WG, 'lib', 'load-types.js'));
const { resolveStrings, withLevelInstruction } = require(path.join(WG, 'i18n', 'strings.js'));
const { NEW } = require(path.join(WG, 'types/_shared/native/_sv-last-pages.js'));
const args = process.argv.slice(2), opt = (k, d) => { const a = args.find((x) => x.startsWith('--' + k + '=')); return a ? a.slice(k.length + 3) : d; };
const SEEDS = Number(opt('seeds', 400)), SWEEP = Number(opt('sweep', 5)), ONLY = opt('only', '').split(',').filter(Boolean);
const REG = NEW, IDS = Object.keys(REG).filter((x) => !ONLY.length || ONLY.includes(x));
let pass = 0; const fails = []; const ok = (c, m) => { if (c) pass++; else fails.push(m); return c; };
const build = (t, lv, s, variant = s) => t.build({ theme: null, difficulty: lv, locale: 'sv' }, { rng: makeRng(instanceSeed({ typeId: t.id, theme: null, difficulty: lv, seedEpoch: 1, variant: s })), variant, seedVariant: s });

/* ---------------------------------------------------------------- the facts, written here a second time and read one by one
 * kind|what is asked -> the answer~wrong answers that may stand beside it */
const FACTS = {
  sagobild: {
  },
  material: {
    "match|pennan": "teckna",
    "match|penseln": "måla",
    "match|saxen": "klippa",
    "match|leran": "forma en figur",
    "match|kameran": "fotografera",
    "tf|En krita gör bredare streck än en vass penna.": "stämmer",
    "tf|Man kan sudda streck av en vanlig blyertspenna.": "stämmer",
    "tf|Saxen är till för att måla himlen.": "stämmer inte",
    "match|limmet": "klistra",
    "tf|En figur av lera kan man titta på från alla håll.": "stämmer",
    "tf|Vattenfärg är torr så fort man har målat.": "stämmer inte",
    "tf|Vattenfärg behöver vatten.": "stämmer",
    "tf|Lera blir hårdare när man häller vatten på den.": "stämmer inte",
    "tf|Penseln ska tvättas efter målningen.": "stämmer",
    "tf|Man tecknar med lim.": "stämmer inte",
    "tf|Lera går att forma med händerna.": "stämmer",
    "tf|Det går bara att teckna med en svart penna.": "stämmer inte",
    "tf|En kamera behöver pensel.": "stämmer inte",
    "sort|modellerpinne": "forma",
    "sort|färgpenna": "teckna",
    "sort|kamera på stativ": "fotografera",
    "sort|vattenfärg": "måla",
    "sort|krita": "teckna",
    "sort|lera": "forma",
    "ask|Himlen ska vara ljusblå och färgen ska få flyta ut. Vad väljer du?": "vattenfärg~blyertspenna/lera",
    "sort|pensel": "måla",
    "sort|kamera i surfplatta": "fotografera",
    "sort|kol": "teckna",
    "sort|blyertspenna": "teckna",
    "sort|kavel till leran": "forma",
    "ask|Du vill göra en skål som håller ihop när den har torkat. Vad väljer du?": "lera~kol/kamera",
    "sort|kamera": "fotografera",
    "sort|palett med färg": "måla",
    "ask|Bilden ska synas bra på långt håll. Vad gör du?": "målar stort med tjock färg~ritar smått med blyertspenna/ritar tunna streck med krita",
    "ask|Du ska rita tunna streck som går att sudda. Vad väljer du?": "blyertspenna~tuschpenna/vattenfärg",
    "ask|Du vill göra en igelkott som man kan titta på från alla håll. Vad väljer du?": "lera~blyertspenna/kamera",
    "ask|Snögubben smälter snart. Du vill visa precis hur den ser ut i dag. Vad väljer du?": "kamera~lera/krita",
  },
  kollage: {
    "papper|en tidning": "", "papper|en karta": "", "papper|ett blad med noter": "", "papper|ett rutigt papper": "", "papper|ett presentpapper": "", "papper|ett papper med blommor": "",
    "ask|Vilken bild får du klippa i?": "en i en gammal tidning från läraren~en i en bok från biblioteket/en som en kompis har ritat",
    "ask|Vad är ett kollage?": "en bild av hopklistrade bitar~en bild som man målar med vatten/ett foto som man tar ute",
    "ask|Två bitar ska ligga på varandra. Vilken klistrar du först?": "den som ligger underst~den som ligger överst/den som är störst",
    "ask|Varför lägger man bitarna på plats innan man klistrar?": "för att kunna flytta dem~för att de ska torka/för att limmet ska räcka",
  },
  foto: {
    "match|Ett finger täcker hörnet.": "Flytta handen från linsen.",
    "match|Halva huset saknas.": "Backa några steg.",
    "match|Fotot är suddigt.": "Håll kameran stilla och ta om fotot.",
    "match|Ansiktet är nästan svart, för solen är bakom personen.": "Ställ dig så att solen lyser på ansiktet.",
    "match|Myran syns knappt.": "Gå närmare.",
    "ask|En elev i en annan klass råkar synas på ditt foto. Vad gör du?": "frågar eleven och säger till läraren~lägger ut fotot på nätet direkt/sparar fotot utan att säga något",
    "ask|Du har tagit tolv foton. Vad gör du sedan?": "väljer det bästa~skriver ut alla/tar bort alla",
    "ask|Du vill visa mönstret på ett runt bord. Hur fotar du?": "uppifrån~underifrån/på långt håll",
    "ask|Du vill visa de små håren på ett blad. Hur fotar du?": "på nära håll~på långt håll/i mörker",
    "ask|Du vill visa hela skolgården på ett foto. Hur fotar du?": "från långt håll~riktigt nära/rakt ner i marken",
  },
  danu: {
    "sort|Kvinnan har en lång kjol.": "den gamla",
    "sort|Flera av dem håller upp en arm.": "den nya",
    "sort|Alla tittar mot kameran.": "båda",
    "sort|Mannen har skägg.": "den nya",
    "sort|Alla står stilla framför ett hus.": "den gamla",
    "sort|Barnen är inomhus.": "den gamla",
    "sort|En vuxen står bredvid barnen.": "den gamla",
    "sort|Barnens kläder har olika färger.": "den nya",
    "sort|Barnen hoppar.": "den nya",
    "sort|Flera barn är med på fotot.": "båda",
    "sort|Människor sträcker upp armarna.": "den gamla",
    "sort|Bilden är inhuggen i sten.": "den gamla",
    "sort|Man ser något som man kan åka med på vatten.": "båda",
    "sort|Man ser fönster på båten.": "den nya",
    "sort|Man ser vågor och moln.": "den nya",
    "sort|Bara en person är ombord.": "den nya",
    "sort|Man ser vågor.": "båda",
    "sort|Bilden finns på en stor sten.": "den gamla",
    "sort|Det finns moln på himlen.": "den nya",
    "sort|Seglet har ett rutigt mönster.": "den gamla",
    "sort|Solen skiner över havet.": "den nya",
    "sort|Fotot är brunt, inte i färg.": "den gamla",
    "sort|Både vuxna och barn är med.": "båda",
    "sort|En stor tavla hänger på väggen.": "den gamla",
    "sort|Barnen är utomhus.": "den nya",
    "sort|Skeppen är gjorda av bara streck.": "den gamla",
    "sort|Båten har två segel.": "den nya",
    "sort|Fyra personer sitter i båten.": "den gamla",
    "sort|Barnen tittar mot kameran.": "båda",
    "sort|Båten har en gul skorsten.": "den nya",
    "sort|Båten har mast och segel.": "båda",
    "sort|Det finns två skepp på stenen.": "vi ser det",
    "sort|Människorna på stenen dansar.": "vi tror det",
    "sort|Skeppen var viktiga för dem som levde då.": "vi tror det",
    "sort|Två människor på stenen sträcker upp armarna.": "vi ser det",
    "sort|Bollen är barnens.": "vi tror det",
    "sort|De står framför ett hus på det gamla fotot.": "vi ser det",
    "sort|Det ligger en boll på stranden.": "vi ser det",
    "sort|Barnen tycker att det är tråkigt att stå stilla.": "vi tror det",
    "sort|Resan på stenen är lång.": "vi tror det",
    "sort|Det är fyra personer i båten på stenen.": "vi ser det",
    "sort|Den nya båten är röd.": "vi ser det",
    "sort|Den som gjorde stenen kunde segla.": "vi tror det",
    "sort|Kvinnan på det gamla fotot har glasögon.": "vi ser det",
    "sort|Fotografen har sagt: Stå stilla!": "vi tror det",
    "sort|Barnen på det nya fotot har rast.": "vi tror det",
    "sort|Det är nio barn på det gamla fotot.": "vi ser det",
    "sort|Färjan är på väg till en ö.": "vi tror det",
    "sort|Ristningen är röd.": "vi ser det",
    "sort|Strecken är människor som ror.": "vi tror det",
    "sort|Färjan har många fönster.": "vi ser det",
    "sort|Den nya båten har två segel.": "vi ser det",
    "sort|Stenen restes för att minnas någon.": "vi tror det",
    "sort|Seglet på stenen är rutigt.": "vi ser det",
    "sort|Det finns granar på det nya fotot.": "vi ser det",
    "sort|Det är fem barn på det nya fotot.": "vi ser det",
    "sort|Det är sommar på det nya fotot.": "vi tror det",
    "sort|Det finns fyra personer på det nya fotot.": "vi ser det",
    "sort|De har åkt bil till stranden.": "vi tror det",
    "sort|Barnet i båten tycker om att segla.": "vi tror det",
    "sort|Kvinnan är barnens lärare.": "vi tror det",
    "sort|Familjen bor i huset.": "vi tror det",
    "sort|Det är tre barn på det gamla fotot.": "vi ser det",
    "sort|ett foto av hur ett hus byggs": "dokumentär bild",
    "sort|en teckning av en dröm": "konstbild",
    "sort|en målning av ett troll": "konstbild",
    "sort|ett foto i en nyhet om en översvämning": "dokumentär bild",
    "sort|en målning där himlen är grön": "konstbild",
    "sort|en tv-bild från en fotbollsmatch i går": "dokumentär bild",
    "sort|en teckning av gatan, ritad på plats år 1850": "dokumentär bild",
    "sort|en teckning från en rättegång, ritad i salen": "dokumentär bild",
    "sort|ett foto av en flygande ko, gjort i datorn": "konstbild",
    "sort|ett foto av en skog med rosa träd, gjort i datorn": "konstbild",
    "sort|ett klassfoto": "dokumentär bild",
    "sort|ett kollage av ett sjöodjur": "konstbild",
    "sort|ett foto av gatan år 1910": "dokumentär bild",
    "sort|en målning av en flygande häst": "konstbild",
  },
  norm: {
    "ask|Hur kan en reklam visa att leksaken är för alla?": "med många olika barn på bilden~med större bokstäver/med ett lägre pris",
    "ask|I en film är alla gamla människor elaka. Vad kan den som tittar tro?": "att gamla människor är elaka~att filmen är gammal/att filmen är kort",
    "ask|En reklam för bilar visar bara pojkar. Vad kan den som tittar tro?": "att bilar är för pojkar~att bilen är gammal/att bilen är dyr",
    "ask|I ett spel är alla hjältar män. Vad kan den som spelar tro?": "att bara män kan vara hjältar~att spelet är svårt/att spelet är långt",
    "ask|I en katalog städar bara flickorna. Vad kan den som tittar tro?": "att bara flickor ska städa~att städning är roligt/att katalogen är ny",
    "ask|Vad gjorde pojkarna på bilderna?": "De rörde sig.~De satt stilla./De syntes inte.",
    "ask|Vad gjorde klassen?": "klagade på reklamen~slängde katalogen/köpte leksaker",
    "ask|Vad gör Reklamombudsmannen?": "granskar reklam~säljer leksaker/trycker kataloger",
    "ask|Hur gick det?": "Klassen fick rätt.~Klassen fick inte rätt./Ingen svarade.",
  },
  lov: {
    "sort|Du vill klippa i en kompis teckning.": "fråga först",
    "sort|Du vill sätta upp din egen teckning på väggen.": "det går bra",
    "sort|Du vill titta på bilderna i en biblioteksbok.": "det går bra",
    "sort|Du vill använda en fotografs bild på klassens webbplats.": "fråga först",
    "sort|Du vill rita av ett träd i parken.": "det går bra",
    "sort|Du vill ha med Elsas teckning i skoltidningen.": "fråga först",
    "tf|Alla som är med på ett foto har rätt att säga nej.": "stämmer",
    "tf|Bara vuxna äger sina bilder.": "stämmer inte",
    "tf|Om bilden är fin får man ta den.": "stämmer inte",
    "tf|Också barn har rätt till sina teckningar.": "stämmer",
    "sort|Du vill skicka vidare en bild av din lillebror.": "fråga först",
    "sort|Du vill visa ett foto av klassen för andra på nätet.": "fråga först",
    "sort|Du vill måla en drake som du har hittat på.": "det går bra",
    "sort|Du vill fota din egen sko.": "det går bra",
    "sort|Du vill lägga ut ett foto av din kompis.": "fråga först",
    "sort|Du vill ge bort en teckning som du har ritat.": "det går bra",
    "tf|Den som har sagt ja en gång kan inte ångra sig.": "stämmer inte",
    "tf|Man får ångra sig och be någon ta bort en bild.": "stämmer",
    "tf|Den som har ritat en bild bestämmer över den.": "stämmer",
    "tf|Alla bilder på nätet är gratis att använda.": "stämmer inte",
    "tf|Man kan ta en kompis teckning utan att fråga.": "stämmer inte",
    "tf|En bild på nätet kan vara svår att få bort.": "stämmer",
    "gaps|Den som har till yrke att ta foton är .": "fotograf",
    "gaps|Den som inte vill vara med på ett foto säger .": "nej",
    "gaps|Man måste fråga om innan man använder bilden.": "lov",
    "match|Noa syns på ditt foto.": "Noa, och säg till läraren",
    "match|Du har själv målat en båt.": "ingen, bilden är din",
    "match|Klass 3B har gjort ett kollage tillsammans.": "hela klass 3B",
    "match|Fotografen Kim Lund har tagit ett foto av en svan.": "Kim Lund",
    "gaps|Den som har gjort en bild har till den.": "upphovsrätt",
    "gaps|Man skriver vem som har gjort bilden. Man anger .": "källan",
    "match|Elsa har ritat en katt.": "Elsa",
  },
};
/** the order of the steps; pages of a lower level leave steps out, so the order counts and not the place in the list */
const SEQ = {
  kollage: ['Leta fram gamla bilder och papper.', 'Klipp ut bitarna som du vill ha.', 'Lägg bitarna på plats och prova dig fram.', 'Klistra fast bitarna.', 'Låt limmet torka och häng upp kollaget.'],
  foto: ['Välj vad fotot ska visa.', 'Håll surfplattan stilla med båda händerna.', 'Tryck på knappen.', 'Titta på fotot. Blev det bra?', 'Spara fotot i klassens mapp.', 'Skriv ut fotot eller visa det på tavlan.'],
};
const VIEWS = { nara: 'på nära håll', langt: 'på långt håll', upp: 'uppifrån' };
/** whom the words of an advertisement speak to */
const speaks = (w) => (/killar|grabbar|pojkar/i.test(w) ? 'bara pojkar' : /flickor|tjejer/i.test(w) ? 'bara flickor' : /allihop|alla|tillsammans/i.test(w) ? 'alla barn' : '?');
/** pages where the child writes or draws: copies 1 and 2 have few answer places */
const OWN = [];
/** what the moment of each tale needs */
const TALE = { 'Bockarna Bruse': ['bocken', 'bron', 'trollet'], Rödluvan: ['Rödluvan', 'korgen', 'vargen'], Guldlock: ['björnarna', 'flickan', 'sängen'], 'De tre små grisarna': ['grisen', 'vargen', 'halmen'], 'Den fula ankungen': ['ankungen', 'svanarna', 'spegelbilden'] };

/* ---------------------------------------------------------------- one page */
const norm = (s) => String(s).replace(/\u00AD/g, '').replace(/\u00A0/g, ' ').replace(/\s+/g, ' ').trim();
/** every sum on the pages, worked out again from what the page prints */
function sum(m, q, p) {
  const n = (q.match(/\d+/g) || []).map(Number);
  if (m === 'lov') return /dog år/.test(q) && n[1] === 70 ? n[0] + 70 : NaN;
  if (m === 'norm') { const t = p.child.match(/rör sig är stilla flickor (\d+) (\d+) pojkar (\d+) (\d+)/).slice(1).map(Number); return /fler pojkar än flickor rör sig/.test(q) ? t[2] - t[0] : /fler flickor än pojkar är stilla/.test(q) ? t[1] - t[3] : NaN; }
  return NaN;
}
function read(html, extra) {
  const $ = cheerio.load(`<div id="c">${html.replace(/<style>[\s\S]*?<\/style>/g, '')}</div><div id="t">${extra}</div>`), tx = (e) => norm($(e).text()), root = $('#c [data-dk]');
  const marks = {}, map = { at: {}, km: NaN }; $('#c svg').each((_, v) => { const vb = ($(v).attr('viewBox') || '').split(/[ ,]+/).map(Number); if (!(vb[2] > 150)) return; let dot = null; $(v).find('text, ellipse[rx="7"]').each((__, e) => { if (e.tagName === 'ellipse') { dot = [Number($(e).attr('cx')), Number($(e).attr('cy'))]; return; } const x = $(e).text().trim(); if (/^[A-F]$/.test(x)) (marks[x] = marks[x] || []).push([$(e).attr('x') / vb[2], $(e).attr('y') / vb[3], $(e).closest('g[data-w3-one]').attr('data-w3-one') || '']); if (dot && /^(hemmet|skolan|biblioteket|badet|affären)$/.test(x)) map.at[x] = dot; const k = x.match(/^en ruta är (\d+) km/); if (k) map.km = Number(k[1]); }); });
  const bars = $('#c [data-w3-bars]').map((_, e) => $(e).attr('data-w3-bars')).get();
  const draw = { ads: $('#c [data-w3-scene^="l-ad-"]').map((_, e) => speaks($(e).find('text').text())).get(), depth: {}, col: {} };
  $('#c img').each((_, e) => { const w = Number((($(e).attr('style') || '').match(/width:(\d+)px/) || [])[1]), par = $(e).parent(), L = []; if (!/position:relative/.test(par.attr('style') || '')) return; par.children('div').each((__, d) => { const s = $(d).attr('style'); L.push([norm($(d).text()), Number(s.match(/left:(-?\d+)px/)[1])]); }); if (!L.length) return; const x = Number($(e).attr('style').match(/left:(\d+)px/)[1]) + w / 2, near = L.sort((a, b) => Math.abs(a[1] + 14 - x) - Math.abs(b[1] + 14 - x))[0][0]; draw.depth[w > 90 ? 'i förgrunden, närmast oss' : 'i bakgrunden, längst bort'] = near; });
  $('#c [data-l-collage]').each((_, v) => { const pats = {}; $(v).find('pattern').each((__, q) => { pats[$(q).attr('id')] = $(q).html(); }); const fill = {}; $(v).children('path[fill^="url"]').each((__, q) => { const u = $(q).attr('fill').slice(5, -1); fill[u.slice(-1)] = pats[u]; }); $(v).children('text').each((i, q) => { draw.col[norm($(q).text())] = fill['abcd'[i]]; }); });
  const words = $('#c').clone(); words.find('svg').remove(); words.find('*').append(' '); $('#c svg text').remove();
  const items = []; $('#c [data-w3-part]').each((_, p) => { const h = tx($(p).find('.l2-head').first()), kind = $(p).attr('data-w3-part');
    $(p).find('[data-c3-item]').each((__, e) => { const id = $(e).attr('data-c3-item'), key = $(e).attr('data-c3-key'), opts = $(e).find('.c3-opt').map((i, x) => ({ w: norm($(x).attr('data-c3-opt')), right: $(x).attr('data-c3-right') === '1' })).get();
      if ($(e).attr('data-c3-multi')) { items.push({ kind, h, id, key, multi: true, opts, cards: $(e).find('.c3-opt').closest('.l2-card').map((i, x) => tx(x) || norm($(x).find('.c3-opt').attr('data-c3-opt'))).get() }); return; }
      const card = ($(e).closest('.l2-card').length ? $(e).closest('.l2-card') : $(e)).clone(); card.find('.c3-opt').remove(); const pe = card.find('[data-w3-own], [data-w3-scene], [data-swk-scene], [data-c3-pic], [data-s1-art], [data-swk-obj]').first(), pic = ['data-w3-own', 'data-w3-scene', 'data-swk-scene', 'data-c3-pic', 'data-s1-art', 'data-swk-obj'].map((a) => pe.attr(a)).find(Boolean) || '';
      if (/^[rqsgt]\d/.test(id)) card.find('.s1-letter, .c3-letter, .l2-letter').first().remove();
      items.push({ kind, h, id, key: norm(key), opts, q: tx(card) || (pic ? '#' + pic : ''), pic, el: e }); }); });
  const parts = {}; let lab = ''; $('#t [data-c3-teacherpage]').children().each((_, e) => { if ($(e).attr('data-c3-teacherlabel')) { lab = tx(e); parts[lab] = ''; } else if (lab) parts[lab] += (parts[lab] ? '\n' : '') + $(e).text().replace(/\u00AD/g, '').replace(/\u00A0/g, ' '); });
  return { draw, $, tx, root, mode: String(root.attr('data-dk') || '').replace('c3-s1-noso-w3-', ''), lv: Number(root.attr('data-c3-level')), items, marks, map, bars, parts, child: norm(words.text()), teacher: norm(Object.entries(parts).map((x) => x.join(' ¶ ')).join(' ¶ ')) };
}
function faults(html, extra) {
  const p = read(html, extra), f = new Set(), bad = (m) => f.add(m), m = p.mode, $ = p.$, all = p.child + ' ¶ ' + p.teacher, facit = p.parts.Facit || '', flat = norm(facit), T = FACTS[m] || {};
  if (!m || !p.lv) bad('no page');
  if (/undefined|NaN|\[object|\bnull\b|””|\s,|\.\.(?!\.)|\$\{| \.(?!\w)/.test(all.replace(/ \.(?= |$)/g, m === 'x' ? '' : '')) ) bad('the text has a hole: ' + (all.match(/.{0,20}(undefined|NaN|\[object|\bnull\b|””|\s,|\.\.(?!\.)|\$\{).{0,20}/) || [''])[0]);
  if (/[\u{1F000}-\u{1FFFF}\u2705\u274C]/u.test(all)) bad('an emoji');
  if (!(p.parts['Så gör ni'] || '').trim() || Object.values(p.parts).some((x) => !x.trim())) bad('the page for the teacher is not whole');
  if (/\b0 till\b/.test(all) || $('#c .c3-num').filter((_, e) => p.tx(e) === '0').length) bad('a part with the number 0');
  if (p.items.length && !facit) bad('no key');
  if (/\b(overgang|gangbana|vajning|forbud|ot-\w+|s-\w+|stand\d)\b/.test(flat)) bad('a name from the program stands in the key');
  const nums = {}, inKey = (w, what) => { if (!flat.toLowerCase().includes(norm(w).toLowerCase())) bad(`the key does not name ${what || w}`); };
  for (const it of p.items) {
    const R = it.opts.filter((o) => o.right).map((o) => o.w);
    if (new Set(it.opts.map((o) => o.w)).size !== it.opts.length && it.kind !== 'sort') bad('an answer twice: ' + (it.q || it.h));
    if (it.multi) {
      it.cards.forEach((c, i) => { const w = it.opts[i].w, yes = it.opts[i].right; if ((it.key[i] === '1') !== yes) bad('the marks and the boxes differ: ' + w); const tale = TALE[(p.child.match(/Ur sagan om (.*?)\./) || [])[1]] || [], a = tale.includes(w) ? 'ja' : /^(havet)$/.test(w) || !tale.length ? '' : 'nej'; if (!a) bad('no fact for: ' + w); else if ((a === 'ja') !== yes) bad(`wrong: ${w} is ${a === 'ja' ? 'right' : 'not right'}`); if (yes) inKey(w); });
      const n = { tre: 3, fyra: 4, fem: 5, två: 2 }[(it.h.match(/Kryssa (två|tre|fyra|fem)/) || [])[1]]; if (n !== R.length) bad(`${R.length} right, the heading says ${n}`); continue;
    }
    if (it.opts.length && it.kind !== 'sort') { if (R.length !== 1) bad(`${R.length} right answers: ${it.q}`); else if (norm(it.key) !== R[0]) bad(`the stamp says ${it.key}, the box ${R[0]}: ${it.q}`); }
    if (it.kind === 'sort') { if (R.length !== 1) bad('a row with ' + R.length + ' right boxes: ' + it.q); else if (R[0] !== it.key) bad('the row and its box differ: ' + it.q); }
    if (/^n\d/.test(it.id)) { const S = SEQ[m]; (nums[it.kind + it.h] = nums[it.kind + it.h] || []).push([Number(it.key), it.q]); if (!S || !S.includes(it.q)) bad('no place in the order for: ' + it.q); continue; }
    if (/^b\d/.test(it.id) && m === 'sagobild') { if (p.draw.depth[it.q] !== it.key) bad(`${it.q} is not at ${it.key}`); if (!new RegExp(': ' + it.key + '\\b').test(flat)) bad('the key does not give the letter of ' + it.q); continue; }
    if (/^b\d/.test(it.id) && m === 'kollage') { const sw = $(it.el).closest('.l2-card').find('pattern').html(), hit = Object.keys(p.draw.col).filter((k) => p.draw.col[k] === sw); if (hit.length !== 1 || hit[0] !== it.key) bad(`${it.q} is not at ${it.key} but at ${hit.join() || 'no part'}`); if (!flat.includes(it.q + ': ' + it.key)) bad('the key does not give the letter of ' + it.q); if (T['papper|' + it.q] === undefined) bad('no fact for the paper: ' + it.q); continue; }
    if (it.kind === 'sort' && m === 'foto') { const [, , v] = it.pic.split('-'); if (VIEWS[v] !== it.key) bad(`wrong: the photograph ${it.pic} is ${VIEWS[v]}, not ${it.key}`); inKey(it.q); continue; }
    if (it.kind === 'sort' && m === 'norm') { const a = p.draw.ads['ABC'.indexOf(it.q.slice(-1))]; if (a !== it.key) bad(`wrong: ${it.q} speaks to ${a}, not ${it.key}`); inKey(it.key); continue; }
    if (/^b\d/.test(it.id)) { bad('a letter without a rule: ' + it.q); continue; }
    if (it.kind === 'nums') { let a; try { a = sum(m, it.q, p); } catch (e) { a = NaN; } const k = Number(it.key.replace(' ', '')); if (!(Math.abs(a - k) < 1e-9)) bad(`the sum is ${a}, not ${it.key}: ${it.q}`); if (!(k > 0) || k % 1) bad('a sum that a child in årskurs 3 cannot write: ' + it.key); inKey(it.key); continue; }
    const fact = T[it.kind + '|' + it.q]; if (!fact) { bad(`no fact for: ${it.kind} ${it.q}`); continue; }
    const [a, wrong] = fact.split('~'); if (!a.split('¤').includes(it.key)) bad(`wrong: ${it.q} is ${a}, not ${it.key}`);
    if (it.kind === 'ask') { const W = (wrong || '').split('/'); it.opts.forEach((o) => { if (o.w !== a && !W.includes(o.w)) bad(`an answer nobody has read: ${it.q} ${o.w}`); }); }
    if (it.kind === 'ask' || it.kind === 'match' || it.kind === 'gaps') inKey(it.key);
    if (it.kind === 'gaps') { const ws = [...p.child.matchAll(/Orden: (.*?) a /g)].map((x) => ' ' + x[1] + ' ').join('|'); if (!ws.includes(' ' + it.key + ' ')) bad('the word is not in the row of words: ' + it.key); }
    if (it.kind === 'match') { const right = $(it.el).closest('.w3-body').find('.l2-card').not('[data-c3-item]').map((_, c) => p.tx(c)).get(); if (right.filter((x) => x === it.key).length !== 1) bad(`the partner of ${it.q} stands ${right.filter((x) => x === it.key).length} times on the right`); }
  }
  for (const n of Object.values(nums)) { const s = n.slice().sort((x, y) => x[0] - y[0]); if (s.some((x, i) => x[0] !== i + 1)) bad('the numbers are not 1 to ' + s.length); const S = SEQ[m] || [], at = s.map((x) => S.indexOf(x[1])); if (at.some((x, i) => i && x <= at[i - 1])) bad('the steps are out of order: ' + s.map((x) => x[1]).join(' > '));  if (n.every((x, i) => x[0] === i + 1)) bad('the steps already stand in the right order'); s.forEach((x) => inKey(x[0] + ' ' + x[1].replace(/\.$/, ''))); }
  if (m === 'norm' && p.lv === 3) { const a = p.draw.ads[0]; if (!flat.includes(a === 'bara pojkar' ? 'Bilden visar bara pojkar. Flickorna saknas.' : 'Bilden visar bara flickor. Pojkarna saknas.')) bad('the key does not fit the advertisement'); }
  /* review 2026-12-22: words that are not used, two right answers, the adult's duty, copies of a class of defects */
  const odd = all.match(/tecknad av(?= |$)(?! \w)|Ritbilden|långt ifrån|klass sexa|fick fel\b|som är rödast|\bful\b|rest sten|färdas|publiken|surfplatta(?= teckna| \[)/); if (odd) bad('a word the review took out: ' + odd[0]);
  if (/tecknad av$/m.test($('#c .w3-cap').map((_, e) => p.tx(e)).get().join('\n'))) bad('a caption that breaks off');
  const duty = p.items.find((it) => (it.kind === 'ask' || it.kind === 'match') && /syns på (ditt|dina) foto|synas på ditt foto/.test(it.q)); if (duty && !/läraren/.test(duty.key)) bad('the child alone settles whether a picture of another child is kept');
  if (/^(foto|lov)$/.test(m) && !/Det är skolan som frågar vårdnadshavarna, inte eleverna/.test(p.teacher)) bad('the page for the teacher does not say whose duty it is to ask the parents');
  if (/^(foto|lov)$/.test(m) && !/Bris, 116 111/.test(p.teacher)) bad('no helpline on the page for the teacher');
  if (m === 'material' && p.lv === 2 && !(/Teckna: man gör streck/.test(p.child) && /Måla: man stryker ut färg/.test(p.child))) bad('the page does not say where the line goes between teckna and måla');
  if (m === 'foto' && p.lv === 1 && !/rakt ovanifrån\? Kryssa uppifrån/.test(p.child)) bad('near and from above can both be right');
  if (m === 'danu' && p.lv === 3) { const R3 = p.items.filter((it) => it.kind === 'sort'), is = (re, k) => R3.some((it) => re.test(it.q) && it.key === k); if (!is(/^ett foto/, 'konstbild') || !is(/^en teckning/, 'dokumentär bild')) bad('the first word alone gives the answer'); }
  if (m === 'danu' && p.lv < 3) { const both = p.items.filter((it) => it.kind === 'sort' && /båt.*är röd/i.test(it.q) && p.lv === 1); if (both.length) bad('the boat on the picture stone is red too'); }
  if (m === 'norm' && p.lv === 3 && !/Andra svar kan också vara rätt/.test(flat)) bad('the key takes one answer to an open question');
  if (m === 'norm' && p.lv === 2 && !/Ett påhittat exempel/.test(p.child)) bad('made-up numbers stand as true');
  if (m === 'norm' && p.lv !== 2 && !/Man kan inte se på håret/.test(p.teacher)) bad('the teacher page lets the class guess boy or girl by hair');
  if (m === 'kollage' && p.lv === 1 && !/klistra dem i rutan/.test(p.child)) bad('nothing says where to glue');
  if (m === 'kollage' && p.lv === 3 && /kommer från (en|ett) bok/.test(p.child)) bad('a picture cut out of a book');
  for (const it of p.items) if (it.kind === 'ask' && it.opts.length > 1) { const r = it.key.length, w = Math.max(...it.opts.filter((o) => !o.right).map((o) => o.w.length)); if (r > 14 && r > 1.6 * w) bad('the right answer is by far the longest: ' + it.q); }
  if (/data-w3-scene="l-(fam|klass|ad-)/.test(html) && /<ellipse[^>]*fill="#8C2F2B"/.test(html)) bad('a round open mouth: the child looks frightened');
  const lets = p.items.filter((x) => /^b\d/.test(x.id)).map((x) => x.key); if (new Set(lets).size !== lets.length) bad('a letter twice');
  return { f: [...f], p };
}
/** where the answers sit on a page */
const places = (p) => p.items.map((it) => (it.multi ? it.key : it.opts.length ? it.opts.findIndex((o) => o.right) : it.kind === 'match' ? it.q : it.key)).concat(p.bars).join('|');
(async () => {
  const t0 = Date.now(), types = {}, sv = require(path.join(WG, 'i18n/strings.sv.json')), titles = {};
  for (const x of Object.values(sv.types || sv)) if (x && x.title) titles[x.title] = (titles[x.title] || 0) + 1;
  for (const id of IDS) {
    let t; try { t = loadType(id); } catch (e) { ok(false, `${id} does not load: ${e.message}`); continue; } types[id] = t;
    const S = resolveStrings(id, 'sv', t), ins = [1, 2, 3].map((l) => withLevelInstruction(S, id, l, 'sv').instruction), sk = t.skillSentence && t.skillSentence.sv;
    ok(norm(S.title) === REG[id].title && S.title.length <= 70, `${id} title: ${S.title}`); ok(titles[REG[id].title] === 1, `${id} title used ${titles[REG[id].title]} times`);
    ok(new Set(ins).size === 3 && ins.join() === REG[id].lv.join(), `${id} level instructions`); ok(sk && sk.full.length >= 120 && sk.full.length <= 170, `${id} skill sentence ${sk && sk.full.length}`);
    if (NEW[id]) { let threw = false; try { t.build({ difficulty: 1, locale: 'de' }, { rng: makeRng('1') }); } catch (e) { threw = true; } ok(threw && t.onlyLocales.join() === 'sv', `${id} prints another language`); }
  }
  let pages = 0; const clean = {};
  for (const id of IDS) for (const lv of [1, 2, 3]) {
    if (!types[id]) continue; const seen = {}, pos = {}, sigs = [], at = [], at5 = []; let yes = 0, tfs = 0, m = '';
    for (let s = 1; s <= SEEDS; s++) {
      let b; try { b = build(types[id], lv, s); } catch (e) { seen['throws: ' + e.message] = s; continue; }
      if (s < 6) { const w = build(types[id], lv, s, s + 5 * lv); if (w.bodyHtml !== b.bodyHtml || w.extraPages[0].bodyHtml !== b.extraPages[0].bodyHtml) seen['the wave numbers its copies through the levels and gets another page'] = s; }
      pages++; const { f, p } = faults(b.bodyHtml, b.extraPages[0].bodyHtml); m = p.mode; f.forEach((x) => { seen[x] = seen[x] || s; }); if (s === 1) clean[id + '|' + lv] = b;
      if (s < 6) { sigs.push(b.bodyHtml + b.extraPages[0].bodyHtml); at.push(places(p)); at5.push((p.items.find((x) => x.kind === 'ask') || {}).q); }
      p.items.forEach((it) => { if (it.multi || !it.opts.length || it.kind === 'sort') return; const k = it.opts.length, i = it.opts.findIndex((o) => o.right); if (it.kind === 'tf') { tfs++; if (i === 0) yes++; } else if (!/^(ja|nej)$/.test(it.opts[0].w) && !/^l/.test(it.id)) (pos[k] = pos[k] || Array(k).fill(0))[i]++; });
    }
    ok(!Object.keys(seen).length, `${id} level ${lv}: ` + Object.entries(seen).slice(0, 4).map(([k, s]) => `${k} (seed ${s})`).join('; '));
    if (id === 'G3-009' && lv === 3) ok(new Set(at5).size === 5, `${id} level 3: five copies have ${new Set(at5).size} questions`);
    ok(new Set(sigs).size === sigs.length, `${id} level ${lv}: copies 1 to 5 repeat a page`);
    if (!OWN.includes(m)) ok(at[0] !== at[1] || !at[0], `${id} level ${lv}: copies 1 and 2 have the same answer places`);
    if (SEEDS >= 200) { for (const [k, a] of Object.entries(pos)) { const n = a.reduce((x, y) => x + y, 0); if (n >= 200) ok(a.every((x) => Math.abs(x / n - 1 / k) < 0.09), `${id} level ${lv}: the right answer sits ${a.map((x) => Math.round(100 * x / n)).join('/')} %`); } if (tfs >= 200) ok(Math.abs(yes / tfs - 0.5) < 0.09, `${id} level ${lv}: ${Math.round(100 * yes / tfs)} % are true`); }
  }
  /* render */
  let shots = 0; if (!args.includes('--no-render')) {
    const puppeteer = require('puppeteer'), fs = require('fs'), { renderInstance } = require(path.join(WG, 'render', 'render-instance.js')), OUT = fs.mkdtempSync(path.join(require('os').tmpdir(), 'svlast-')), browser = await puppeteer.launch({ headless: 'new' }), page = await browser.newPage();
    try { for (const id of IDS) for (const lv of [1, 2, 3]) for (let s = 1; s <= SWEEP; s++) { const S = resolveStrings(id, 'sv', types[id]), w = withLevelInstruction(S, id, lv, 'sv'); try { const r = await renderInstance({ type: types[id], theme: null, difficulty: lv, locale: 'sv', strings: { title: w.title, instruction: w.instruction, ...(w.printTitle ? { printTitle: w.printTitle } : {}), source: 'locale' }, variant: s, page, outDir: OUT, baseName: 'x' }); shots++; const bad = [].concat(r.qa.lints || [], r.qa.verify || []); ok(!bad.length, `${id} level ${lv} copy ${s}: ${JSON.stringify(bad).slice(0, 200)}`); } catch (e) { ok(false, `${id} level ${lv} copy ${s}: ${e.message.slice(0, 200)}`); } } } finally { await browser.close(); fs.rmSync(OUT, { recursive: true, force: true }); }
  }
  /* poison */
  let poisons = 0; if (!args.includes('--no-poison') && !ONLY.length) {
    const flip = (h, re) => { const x = h.match(re); if (!x) return h; return h.replace(x[0], x[0].replace(/data-c3-right="(\d)"/g, (_, d) => `data-c3-right="${d === '1' ? 0 : 1}"`)); };
    const first = (id, lv, fn, want, extraFn) => { const b = clean[id + '|' + lv]; if (!b) return ok(false, `poison ${id}: no page`); const e = b.extraPages[0].bodyHtml; const c = faults(b.bodyHtml, e).f, h = fn ? fn(b.bodyHtml) : b.bodyHtml, x = extraFn ? extraFn(e) : e, d = faults(h, x).f; poisons++; ok(!c.length, `poison ${id}: the clean page fails: ${c[0]}`); ok((h !== b.bodyHtml || x !== e) && d.some((q) => want.test(q)), `poison ${id} level ${lv} ${want}: not found (${d.slice(0, 2).join('; ')}${h === b.bodyHtml && x === e ? 'nothing changed' : ''})`); };
    /** the keys of two items change places */
    const keyOf = (re) => (h) => { const k = [...h.matchAll(re)]; const set = (x, w) => x.replace(/data-c3-key="[^"]*"/, `data-c3-key="${w}"`); return k.length > 1 ? h.replace(k[0][0], set(k[0][0], k[1][1])).replace(k[1][0], set(k[1][0], k[0][1])) : h; };
    const N9 = /data-c3-item="n\d" data-c3-key="(\d)"/g, B9 = /data-c3-item="b\d" data-c3-key="(\w)"/g, V9 = /data-c3-item="v\d" data-c3-key="([^"]+)"/g, G9 = /data-c3-item="g\d" data-c3-key="([^"]+)"/g;
    first('G2-037', 2, keyOf(B9), /is not at/);
    first('G2-037', 2, (h) => h.replace(/width:124px;height:124px/, 'width:40px;height:40px'), /is not at/);
    first('G2-037', 1, (h) => h.replace(/data-c3-multi="1" data-c3-key="([01]+)"/, (z, k) => z.replace(k, k.replace(/[01]/g, (d) => 1 - d))), /marks and the boxes/);
    first('G2-037', 1, (h) => h.replace('Kryssa tre', 'Kryssa två'), /heading says/);
    first('G2-037', 1, (h) => h.replace(/>bron</, '>havet<').replace('data-c3-opt="bron"', 'data-c3-opt="havet"'), /no fact/);
    first('G2-037', 1, null, /does not name|no key/, (e) => e.replace(/bron|bocken|trollet/g, 'x'));
    first('G2-038', 1, keyOf(V9), /wrong:/);
    first('G2-038', 2, (h) => { const x = h.match(/data-c3-item="r1"[\s\S]*?(?=data-c3-item="r2")/)[0]; return h.replace(x, x.replace(/data-c3-right="0"/, 'data-c3-right="1"')); }, /right boxes/);
    first('G2-038', 2, keyOf(/data-c3-item="r\d" data-c3-key="([^"]+)"/g), /differ|wrong:/);
    first('G2-038', 1, (h) => flip(h, /data-c3-item="s1"[\s\S]*?(?=data-c3-item="s2")/), /stamp says/);
    first('G2-038', 2, (h) => h.replace(/data-c3-opt="(blyertspenna|lera|kamera|krita|kol)" data-c3-right="0"(?![\s\S]*data-c3-item="r)/, 'data-c3-opt="gaffel" data-c3-right="0"'), /nobody has read/);
    first('G2-039', 1, keyOf(B9), /is not at/);
    first('G2-039', 1, (h) => { const p = [...h.matchAll(/<pattern id="lc-[^"]*-[ab]"[^>]*>([\s\S]*?)<\/pattern>/g)]; return h.replace(p[0][0], p[0][0].replace(p[0][1], '@@')).replace(p[1][0], p[1][0].replace(p[1][1], p[0][1])).replace('@@', p[1][1]); }, /is not at/);
    first('G2-039', 2, keyOf(N9), /out of order/);
    first('G3-009', 1, (h) => h.replace(/data-w3-scene="l-(\w+)-(nara|langt|upp)"/, (z, a, v) => `data-w3-scene="l-${a}-${v === 'upp' ? 'nara' : 'upp'}"`), /the photograph/);
    first('G3-009', 2, keyOf(N9), /out of order/);
    first('G3-009', 2, keyOf(V9), /wrong:/);
    first('G3-010', 1, keyOf(/data-c3-item="r\d" data-c3-key="([^"]+)"/g), /differ|wrong:/);
    first('G3-010', 2, (h) => h.replace(/Det finns två skepp på stenen|Skeppen var viktiga|Ristningen är röd|Människorna på stenen dansar|Färjan/, 'Ingen vet om'), /no fact/);
    first('G3-011', 1, (h) => h.replace(/För (snabba killar|tuffa pojkar)!|Bara för grabbar!/, 'Alla ombord!'), /speaks to/);
    first('G3-011', 2, (h) => h.replace('data-w3-part="table"', 'data-w3-part="table" x').replace(/>11</, '>12<'), /the sum is/);
    first('G3-011', 3, null, /key does not fit/, (e) => e.replace(/visar bara (pojkar|flickor)/, (z, w) => 'visar bara ' + (w === 'pojkar' ? 'flickor' : 'pojkar')));
    first('G3-012', 3, (h) => h.replace(/dog år (\d+)/, (z, n) => `dog år ${Number(n) + 1}`), /the sum is/);
    first('G3-012', 2, keyOf(G9), /wrong:/);
    first('G3-012', 2, keyOf(V9), /wrong:/);
    first('G3-012', 1, (h) => h.replace('Stämmer det', 'undefined det'), /hole/);
    first('G3-012', 1, (h) => h.replace('Kryssa', 'Kryssa \u{1F600}'), /emoji/);
    first('G2-038', 2, (h) => h.replace('Måla: man stryker', 'Man stryker'), /line goes between/);
    first('G2-039', 1, (h) => h.replace(/klistra dem i rutan/g, 'spara dem'), /where to glue/);
    first('G2-039', 3, (h) => h.replace(/kommer från (en|ett) \w+/, 'kommer från en bok'), /out of a book/);
    first('G3-009', 1, (h) => h.replace(/rakt ovanifrån/g, 'x'), /both be right/);
    first('G3-009', 1, null, /whose duty/, (e) => e.replace(/Det är skolan som/g, 'Eleven'));
    first('G3-012', 2, null, /no helpline/, (e) => e.replace(/Bris/g, 'någon'));
    first('G3-010', 1, (h) => h.replace(/(class="w3-cap"[^>]*>)[^<]*/, '$1Hällristning, tecknad av'), /breaks off/);
    first('G3-010', 3, (h) => h.replace(/>ett foto av en (flygande ko|skog)/, '>en bild av en $1'), /first word alone/);
    first('G3-010', 1, (h) => h.replace('data-w3-scene="l-', '<ellipse fill="#8C2F2B"/> data-w3-scene="l-fam'), /open mouth/);
    first('G3-011', 3, null, /open question/, (e) => e.replace('Andra svar kan också vara rätt', 'x'));
    first('G3-011', 2, (h) => h.replace('Ett påhittat exempel', 'Räkna'), /made-up numbers/);
    first('G3-011', 1, null, /guess boy or girl/, (e) => e.replace(/Man kan inte se på håret/g, 'x'));
    first('G3-011', 1, (h) => h.replace(/data-c3-opt="((?:med många|att )[^"]*)" data-c3-right="1"/, (z, a) => z.replace(a, a + ' och mycket annat som man kan tänka sig')), /far the longest|stamp says/);
    first('G2-037', 1, null, /took out/, (e) => e.replace('Teckningen', 'Ritbilden'));
    first('G3-012', 1, null, /not whole/, (e) => e.replace(/(data-c3-teacher="1"[^>]*>)[^<]*</, '$1<'));
  }
  console.log(`verify-sv-last: ${pass} passed, ${fails.length} failed | ${IDS.length} types, ${pages} pages read, ${shots} rendered, ${poisons} poisons | ${Math.round((Date.now() - t0) / 1000)} s`);
  fails.slice(0, 60).forEach((f) => console.log('  FAIL ' + f.slice(0, 420))); process.exit(fails.length ? 1 : 0);
})();
