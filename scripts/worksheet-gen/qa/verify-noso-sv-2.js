/**
 * qa/verify-noso-sv-2.js — the gate of Batch NOSO-2 (Swedish NO and SO, åk 2, 2026-12-10).
 *
 *   node qa/verify-noso-sv-2.js [--seeds=400] [--no-render] [--copies=2]
 *
 * A. registry: the 14 new types (G2-742 … G2-755) load, are Swedish only, have three levels, a Swedish title (≤ 70, unique
 *    among every Swedish title) and three Swedish and English level lines, and refuse every other language; the 12 types
 *    with a Swedish NO/SO page (M) print it for sv and keep their other pages; the 7 English types made Swedish (S) do too.
 * B. the banks against THIS gate's own tables (FACT, TF, Q, ORDER, PRICES below, written from Skolverket's NO/SO åk 1-3,
 *    Riksbanken, Naturvårdsverket and Swedish nature), and the pictures: every library picture on disk, never black and
 *    white, and none labelled with a word a Swedish child would not say for it (READS).
 * C. pages × seeds (build only): every answer stamp is this gate's answer for the item it sits on (read from the page:
 *    the tally strokes counted, the letters found inside the map's countries, the prices and coins added up, the facing
 *    poles read off the magnets, the numbered tags of the eye, the question above a picture choice); one right option per
 *    row; no item twice on a page; numbered cards in the true order and never printed in it; the safety rule of every
 *    investigation or walk on the page or the teacher page; the three levels differ; no English left; drawing slots only
 *    on the types that wait; and NO TELLS over the seeds (a row's right option, the cards printed in order).
 * D. render: every type and level (copies) through the real print pipeline: the type's verify (stack 620-740, fit, footer,
 *    floors) and the lints are clean except the named slots of the waiting types; every code drawing on its palette.
 * E. poisons, each against a clean control that must pass.
 */
'use strict';
const path = require('path');
const fs = require('fs');
const WG = path.join(__dirname, '..');
const args = process.argv.slice(2);
const opt = (k, d) => { const a = args.find((x) => x.startsWith('--' + k + '=')); return a ? a.slice(k.length + 3) : d; };
const SEEDS = Number(opt('seeds', '400'));
const COPIES = Number(opt('copies', '2'));
const { loadAllTypes } = require(path.join(WG, 'lib', 'load-types.js'));
const { makeRng } = require(path.join(WG, 'lib', 'rng.js'));
const { resolveStrings, withLevelInstruction } = require(path.join(WG, 'i18n', 'strings.js'));
const cheerio = require(require.resolve('cheerio', { paths: [WG] }));
const LI = require(path.join(WG, 'i18n', 'level-instructions.json'));
const SV = require(path.join(WG, 'i18n', 'strings.sv.json'));
const EN = require(path.join(WG, 'i18n', 'strings.en.json'));

const NEW = { 'G2-742': 'artjakt', 'G2-743': 'smadjur', 'G2-744': 'avdunst', 'G2-745': 'filter', 'G2-746': 'mekanism', 'G2-747': 'majoritet', 'G2-748': 'likavarde', 'G2-749': 'norden', 'G2-750': 'bibel', 'G2-751': 'religion', 'G2-752': 'kyrkan', 'G2-753': 'landskap', 'G2-754': 'pengarforr', 'G2-755': 'istiden' };
const M = { 'G3-712': 'skikt', 'G2-698': 'kedja', 'G2-682': 'luft', 'G2-691': 'losa', 'G2-689': 'skugga', 'G3-726': 'oga', 'G3-722': 'magnet', 'G2-701': 'fordon', 'G1-670': 'priser', 'G1-668': 'spara', 'G3-718': 'maten', 'G3-585': 'drar' };
const S = ['G1-630', 'G1-626', 'G2-601', 'G2-600', 'G2-618', 'G2-625', 'G1-667'];
// the types that wait for drawings (their named slots are the only render failures allowed)
const WAIT_MODES = new Set();
const MODE = { ...NEW, ...M };

/* ================================================================ this gate's own tables */
const kv = (key, words) => Object.fromEntries(words.map((w) => [w, [].concat(key)]));
const FACT = {
  artjakt: { ...kv('träd', ['gran', 'tall', 'björk']), ...kv('annan växt', ['blåbärsris', 'mossa']), ...kv('djur', ['myra', 'nyckelpiga', 'koltrast', 'ekorre', 'hare', 'hackspett', 'rådjur']), ...kv('svamp', ['kantarell']) },
  // an insect has six legs; a spider eight; worms, slugs and snails none
  // (the sorting prints the picture without its word, so its answer is read off the picture)
  smadjur: { ...kv(['insekt', '6'], ['myra', 'nyckelpiga', 'fjäril', 'humla', 'trollslända']), spindel: ['spindel', '8'], ...kv(['annat smådjur', '0'], ['daggmask', 'snigel', 'snäcka (snigel med skal)']),
    ...kv('insekt', ['icon:myra-ovan', 'icon:nyckelpiga-ovan', 'icon:fjaril-ovan', 'icon:humla-ovan', 'icon:trollslanda-ovan']), 'icon:spindel-ovan': ['spindel'], ...kv('annat smådjur', ['icon:earthworm', 'icon:snigel', 'icon:snail']) },
  avdunst: { 'icon:n2-fat-full': ['1'], 'icon:n2-fat-halv': ['2'], 'icon:n2-fat-lite': ['3'], 'icon:n2-fat-tom': ['4'] },
  // the filter drawing: 1 gravel on top, 2 sand, 3 the coffee filter
  filter: { grus: ['1'], sand: ['2'], kaffefilter: ['3'] },
  mekanism: { ...kv('hävstång', ['gungbräda', 'kapsylöppnare', 'sax']), ...kv('hjul och axel', ['cykel', 'leksaksbil']), ...kv('lutande plan', ['rutschkana', 'ramp']) },
  religion: { ...kv('kristendom', ['kyrka', 'kors']), ...kv('islam', ['moské', 'minaret', 'Koranen', 'bönematta', 'månskära och stjärna', 'id al-fitr']), ...kv('judendom', ['synagoga', 'Toran', 'kippa', 'davidsstjärna', 'chanukkaljusstake', 'pesach']) },
  kyrkan: { ...kv('förr', ['Prästen bestämmer över skolan.', 'Alla måste gå i kyrkan på söndagar.', 'Prästen kollar att alla kan läsa.']), ...kv('i dag', ['Man väljer själv om man vill gå i kyrkan.', 'Många affärer är öppna på söndagar.', 'Rektorn bestämmer över skolan.']) },
  landskap: { ...kv('natur', ['berg', 'sjö', 'å', 'hav']), ...kv('kultur', ['åker', 'hus', 'bro', 'kyrka', 'väderkvarn']) },
  skikt: { ...kv('markskiktet', ['mossa', 'kantarell']), ...kv('fältskiktet', ['blåbärsris', 'vitsippa']), ...kv('buskskiktet', ['en', 'hassel']), ...kv('trädskiktet', ['gran', 'tall', 'björk']) },
  losa: { ...kv('löser sig', ['socker', 'salt']), ...kv('löser sig inte', ['sand', 'småsten', 'olja']) },
  maten: { ...kv('växer i Sverige', ['potatis', 'morot', 'äpple', 'havre']), ...kv('måste fraktas hit', ['banan', 'apelsin', 'ananas']) },
  // iron and steel are pulled; aluminium, rubber, plastic and wood are not
  drar: { ...kv('dras till magneten', ['gem', 'bult']), ...kv('dras inte till magneten', ['aluminiumfolie', 'suddgummi', 'plastlinjal', 'blyertspenna']) },
};
// true / false sentences (every Swedish sentence a page can print)
const TF = {
  ...kv('sant', ['Granen har barr.', 'Mossa växer på marken i skogen.', 'Haren är ett däggdjur.', 'Ekorren bor i träden.', 'Kantarellen är en svamp.',
    'Spindeln har fler ben än humlan.', 'Humlan är en insekt.', 'Fjärilen är en insekt.',
    'Vattnet avdunstar snabbare i solen än i skuggan.', 'Vatten kan avdunsta utan att koka.', 'Vattenånga kan man inte se.',
    'Gruset tar bort de stora bitarna.', 'Sanden fångar små smutsbitar som gruset släpper igenom.', 'Vattnet blir klarare efter filtret.',
    'En hävstång hjälper dig att lyfta något tungt.', 'Ett hjul snurrar runt en axel.', 'Skottkärran har både en hävstång och ett hjul med en axel.',
    'Majoriteten är de flesta.', 'Varje elev har en röst.', 'Det som får flest röster vinner.',
    'Alla människor är lika mycket värda.', 'Du kan säga ifrån när någon blir illa behandlad.', 'Den som pratar ett annat språk är lika mycket värd.', 'Flickor och pojkar är lika mycket värda.',
    'Under ramadan fastar många muslimer när det är ljust ute.', 'Id al-fitr firas när ramadan är slut.', 'Pesach påminner om när Mose ledde israeliterna ut ur slaveriet i Egypten.', 'Många kristna firar jul och påsk.', 'Koranen är islams heliga bok.', 'Judar firar sabbat varje vecka.',
    'En åker är en del av kulturlandskapet.', 'Människor har byggt vägen.', 'En sjö är en del av naturlandskapet.', 'En stenmur är en del av kulturlandskapet.', 'Kulturlandskapet har människor format.', 'Naturlandskapet har naturen själv gjort.',
    'När man byter varor med varandra behövs inga pengar.', 'Sveriges pengar heter kronor.', 'I dag kan man betala med mobilen.', 'Med ett bankkort betalar man med pengar som finns på banken.',
    'För länge sedan var Sverige täckt av is.', 'Isen tog med sig stora stenar.', 'Ett flyttblock är en sten som isen har flyttat.', 'Isen var tjockare än ett hus.', 'En rullstensås är en lång rygg av sand och sten som isen lämnade.',
    'Mossan växer i markskiktet.', 'Granen hör till trädskiktet.', 'I buskskiktet växer buskar och unga träd.', 'Markskiktet är det lägsta skiktet.',
    'Haren äter gräs.', 'Ugglan äter möss.', 'Daggmasken äter vissna löv.', 'Koltrasten äter daggmaskar.', 'Pilen i en näringskedja pekar mot den som äter.', 'Djuren behöver växterna för att få mat.',
    'Luft tar plats.', 'En tom flaska är full av luft.', 'Vind är luft som rör sig.', 'Vi behöver luft för att andas.',
    'Vissa ämnen syns inte längre när de har löst sig.', 'Sanden sjunker till botten.', 'Oljan lägger sig överst på vattnet.', 'Det som löser sig i vatten löser sig snabbare om du rör om.', 'Det som löser sig i vatten löser sig fortare om vattnet är varmt.',
    'Skuggan blir där ljuset inte kommer fram.', 'Nära lampan blir skuggan stor.', 'Långt från lampan blir skuggan liten.', 'När solen står lågt blir skuggorna långa.',
    'Ljuset kommer in i ögat genom pupillen.', 'I mörker blir pupillen större.', 'Ögonfransarna skyddar ögat mot damm.', 'Öronmusslan fångar upp ljudet.', 'Ljudet går in i örat genom hörselgången.', 'Solglasögon skyddar ögonen.',
    'En nordpol och en sydpol drar till sig varandra.', 'Magneten drar starkast vid polerna.', 'En magnet kan dra till sig ett gem genom ett papper.',
    'Runda hjul rullar lätt.', 'Hjulen måste kunna snurra.', 'Bilen rullar längre på ett slätt golv än på en tjock matta.', 'Hjulen sitter på en axel.',
    'Att spara är att lägga undan pengar till senare.', 'Om du sparar varje vecka får du mer pengar i burken.', 'Man kan spara pengar på banken.',
    'Bananer kan inte växa utomhus i Sverige.', 'Potatis odlas i Sverige.', 'Mat som fraktas långt åker med båt, lastbil eller flyg.', 'Äpplen kan växa i Sverige.', 'Maten vi äter kan komma från hela världen.',
    'Magneten drar till sig saker av järn.', 'En magnet kan dra till sig en annan magnet.', 'Ett gem av järn dras till magneten.', 'En spik av järn dras till magneten.']),
  ...kv('falskt', ['En svamp är en växt.', 'Blåbärsriset är ett träd.', 'Björken har barr.', 'Rådjuret är en fågel.',
    'En spindel är en insekt.', 'Myran har åtta ben.', 'Snigeln är en insekt.',
    'Saltet avdunstar också.', 'Vattnet i fatet blir mer och mer.',
    'Filtret tar bort allt som är farligt i vattnet.', 'Gruset fångar de allra minsta smutsbitarna.',
    'Hjul gör det svårare att flytta saker.', 'En rutschkana är en hävstång.',
    'Den som röstar först får två röster.', 'Minoriteten är de flesta.',
    'Den som ser annorlunda ut är mindre värd.', 'Man får behandla någon sämre för vad den tror på.',
    'Synagogan är judendomens heliga bok.', 'Människor har byggt berget.', 'Ett hus är en del av naturlandskapet.', 'Förr betalade alla med mobilen.',
    'Isen smälte för hundra år sedan.', 'Blåbärsriset växer i trädskiktet.', 'Trädskiktet är det lägsta skiktet.',
    'Räven äter gräs.', 'Musen äter ugglor.', 'Luft är ingenting.', 'Man kan se luften.', 'Saltet försvinner för alltid när det löser sig.',
    'Skuggan hamnar alltid på samma sida som lampan.', 'Ljus kan gå igenom en träkloss.', 'Det är bra att titta rakt in i solen.',
    'Två sydpoler drar till sig varandra.', 'Fyrkantiga hjul rullar lätt.', 'En bil utan hjul rullar längst.', 'När du har handlat för pengarna finns de kvar i burken.',
    'Apelsiner växer på svenska åkrar.', 'Magneten drar till sig alla metaller.', 'Magneten drar till sig plast.',
    'Bara den som pratar svenska får vara med i leken.', 'Kyrkan är muslimernas bönehus.', 'De första pengarna var sedlar av papper.', 'I dag är hela Sverige täckt av is.',
    'Vind är vatten som rör sig.', 'Olja löser sig i vatten.', 'Man hör med näsan.', 'Magneten drar till sig en träbit.', 'Ananas växer i svenska skogar.',
    'Tallen är en svamp.', 'En daggmask är en insekt.', 'Alla religioner har samma högtider.', 'Människor har gjort havet.', 'En motorväg är en del av naturlandskapet.', 'En parkering är en del av naturlandskapet.', 'Buskskiktet är högre än trädskiktet.', 'Växter äter djur i en näringskedja.', 'Alla ämnen löser sig i vatten.', 'Det blir skugga även när det är helt mörkt.', 'Magneten är starkast på mitten.', 'Bilen rullar bäst i tjock sand.', 'All mat i affären kommer från Sverige.', 'Magneten drar till sig trä.']),
};
// questions with ticked options: the one right answer
const Q = {
  'Vad finns kvar i fatet med saltvatten när vattnet är borta?': 'salt', 'Vart tar vattnet vägen?': 'Det blir vattenånga i luften.',
  'Varför får du inte dricka vattnet efter filtret?': 'Det kan finnas bakterier kvar.',
  'Några säger att Ali inte får vara med i leken för att han pratar ett annat språk. Vad gör du?': 'Jag säger ifrån och berättar för en vuxen.',
  'Någon retar Ella för hennes kläder. Vad gör du?': 'Jag säger stopp och hjälper Ella.', 'En ny elev sitter ensam på rasten. Vad gör du?': 'Jag frågar om hen vill vara med.',
  'Någon säger att Noor inte får spela fotboll för att hon är flicka. Vad gör du?': 'Jag säger att alla får vara med.',
  'Vilket land ligger väster om Sverige?': 'Norge', 'Vilket land ligger öster om Sverige?': 'Finland', 'Vilket land ligger söder om Sverige?': 'Danmark',
  'Vilket land i Norden är en ö långt ute i havet?': 'Island', 'Vad heter Sveriges huvudstad?': 'Stockholm', 'Vad heter Sveriges största sjö?': 'Vänern',
  'Vad skapas sist i berättelsen?': 'människorna', 'Vad kommer duvan tillbaka med?': 'ett olivblad', 'Varför blir pappan glad?': 'Sonen har kommit hem igen.',
  'Vad heter islams heliga bok?': 'Koranen', 'Vad heter judendomens heliga skrift?': 'Toran', 'Var ber muslimer tillsammans?': 'i moskén', 'När firas sabbaten?': 'från fredag kväll till lördag kväll',
  'Vad visar pilen i en näringskedja?': 'Pilen pekar mot den som äter.',
  'Glaset trycks ner i vattnet. Varför blir pappret längst upp inte blött?': 'Luften i glaset tar plats.', 'En tom flaska trycks ner i vattnet. Vad är bubblorna som kommer upp?': 'luft',
  'Ballongen i flaskan går inte att blåsa upp. Varför?': 'Luften i flaskan tar plats.',
  'Kan du plocka äpplen i Sverige i september?': 'ja', 'Kan du plocka äpplen i Sverige i januari?': 'nej', 'Kan du ta upp potatis i Sverige i augusti?': 'ja', 'Kan du plocka jordgubbar utomhus i Sverige i februari?': 'nej',
};
// numbered cards: the true order (a card's number = its place among the cards shown)
const ORDER = {
  filter: [['En vuxen klipper av en petflaska och vänder toppen nedåt.', 'Lägg ett kaffefilter i flaskhalsen.', 'Häll i ett lager sand.', 'Häll i ett lager grus överst.', 'Häll det smutsiga vattnet genom filtret.']],
  bibel: [['ljus och mörker', 'hav och land', 'djuren', 'människorna'], ['Noa bygger arken', 'djuren går in två och två', 'det regnar länge', 'duvan och regnbågen'], ['sonen ger sig av', 'han slösar bort pengarna', 'han vaktar grisar', 'pappan springer emot honom']],
  pengarforr: [['byteshandel', 'silvermynt', 'sedlar', 'bankkort', 'betala med mobilen']],
  istiden: [['isen täcker Sverige', 'isen smälter', 'stenar och sand blir kvar', 'så ser det ut i dag']],
  kedja: [['gräs', 'hare', 'räv'], ['blåbär', 'mus', 'uggla'], ['vissna löv', 'daggmask', 'koltrast']],
  avdunst: [],
};
// prices in the class shop and the saving goals (whole kronor)
const PRICES = { mjölk: 16, bröd: 30, äpple: 5, banan: 4, morot: 2, boll: 45, bok: 59, drake: 70 };
const OBJ = { 'en flaska mjölk': 'mjölk', 'ett bröd': 'bröd', 'ett äpple': 'äpple', 'en banan': 'banan', 'en morot': 'morot', 'en boll': 'boll', 'en bok': 'bok', 'en drake': 'drake' };
const SPAR = { boll: 40, drake: 60, bok: 50 };
// the parts of the eye drawing (su-de-3 AUGE_PARTS keys) in Swedish
const EYE = { Augenbraue: 'ögonbryn', Wimpern: 'ögonfransar', Lid: 'ögonlock', Iris: 'iris', Pupille: 'pupill' };
// the parts of the ear drawing: the area (x0, x1, y0, y1 in % of the drawing) where each one's number badge is
const EAR = { öronmusslan: [70, 100, 0, 35], hörselgången: [0, 35, 40, 66], örsnibben: [0, 35, 76, 100] };
// the investigations and walks: a safety rule on the page or the teacher page
const SAFETY = new Set(['artjakt', 'smadjur', 'avdunst', 'filter', 'luft', 'losa', 'skugga', 'magnet', 'fordon', 'drar', 'landskap', 'kyrkan', 'istiden', 'skikt']);
// English a Swedish page must never print (whole words; «i», «på» … are Swedish too and are not listed)
const ENGLISH = /(?<!\p{L})(the|and|with|circle|check|color|draw|write|cut out|glue|which|your|long ago|today|because|people|nature|before|after|stuck|seeds?)(?!\p{L})/iu;
// the localized black-and-white theme markers: never on a colour page
const BW = /(?:^|[\s_])(bw|sw|bn|nb|zw|sh|pb|mv|sv)(?:[\s_]\d+)?$/i;
// pictures a Swedish child names otherwise (opened at print size, 2026-12-10): the only words each may carry
const READS = {
  'insects and bugs/bee': ['bi'],                       // slim, striped: a bee, never a humla
  'tree/spruce': ['gran'],
  'camping/pinecone': ['kotte', 'tallkotte'],
  'beach/wave': ['våg'],                                 // a wave, never «hav»
  'camping/river': ['å'],                                // a small stream through grass
  'At the Supermarket/oil': ['olja'],
};

/* ================================================================ helpers */
const fails = [];
const fail = (m) => { fails.push(m); };
const norm = (s) => String(s).replace(/\s+/g, ' ').trim();
const typesAll = loadAllTypes();
const byId = Object.fromEntries(typesAll.map((t) => [t.id, t]));
function build(t, lv, v, locale = 'sv') { return t.build({ theme: null, difficulty: lv, locale, unit: null }, { rng: makeRng('nos2-' + v + '|' + t.id + '|' + lv), variant: v, seedVariant: v }); }

/** the items of a page: { key, id, text, q, icons[], opts[] } — what the child answers on. `text` is the card's words without
 *  the item's own words; `q` the words without the options (removed as NODES, never as text: «salt» is inside «saltvatten») */
function itemsOf(html) {
  const $ = cheerio.load(html, null, false);
  $('.s1-slot').each((i, e) => { $(e).attr('data-gate-slot', $(e).attr('data-s1-slot')); $(e).text(''); });
  $('svg text').remove();
  const out = [];
  $('[data-c3-item]').each((i, e) => {
    const el = $(e);
    const card = el.hasClass('l2-card') ? el : (el.closest('.l2-card').length ? el.closest('.l2-card') : el);
    const own = el.is(card) ? '' : norm(el.text());
    let text = norm(card.text());
    if (own && text.endsWith(own)) text = norm(text.slice(0, text.length - own.length));
    else if (own) text = norm(text.replace(own, ''));
    const c2 = card.clone(); c2.find('[data-c3-opt]').each((j, o) => { const x = $(o); (x.parent().is('label') ? x.parent() : x).remove(); });
    c2.find('[data-c3-opt]').remove();
    const optLabs = el.find('[data-c3-opt]').map((j, o) => $(o).attr('data-c3-opt')).get();
    let q = norm(c2.text());
    // an option's word can still sit beside its tick box: drop the trailing option words only
    for (const lab of optLabs.slice().reverse()) if (q.endsWith(lab)) q = norm(q.slice(0, q.length - lab.length));
    const icons = [];
    card.find('[data-s1-icon],[data-gate-slot],[data-s1-art],img').each((j, x) => { const a = $(x).attr('data-s1-icon') || $(x).attr('data-gate-slot') || $(x).attr('data-s1-art') || (/([\w-]+)@\dx\.webp/.exec($(x).attr('src') || '') || [])[1]; if (a) icons.push(a); });
    const opts = el.find('[data-c3-opt]').map((j, o) => ({ lab: $(o).attr('data-c3-opt'), right: $(o).attr('data-c3-right') === '1' })).get();
    out.push({ id: el.attr('data-c3-item'), key: el.attr('data-c3-key'), text, q, icons, opts, el });
  });
  return { $, items: out };
}
function textOf(html) { const $ = cheerio.load(html, null, false); $('style,script').remove(); return norm($.root().text()); }

/* ---------------------------------------------------------------- reading the page's own drawings (from the RAW page) */
/** the map: which letter sits inside which country (the letter badge's centre, point in polygon) */
function mapLetters($, svg) {
  const polys = [];
  $(svg).find('[data-n2-country]').each((i, p) => { const pts = [...($(p).attr('d') || '').matchAll(/(-?[\d.]+) (-?[\d.]+)/g)].map((m) => [+m[1], +m[2]]); polys.push([$(p).attr('data-n2-country'), pts]); });
  const inside = (x, y, pts) => { let c = false; for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) { const [xi, yi] = pts[i], [xj, yj] = pts[j]; if ((yi > y) !== (yj > y) && x < (xj - xi) * (y - yi) / (yj - yi) + xi) c = !c; } return c; };
  const out = {};
  $(svg).find('circle').each((i, c) => {
    const t = $(c).next('text'); if (!t.length || !/^[A-E]$/.test(norm(t.text()))) return;
    const x = +$(c).attr('cx'), y = +$(c).attr('cy');
    const hit = polys.filter(([, pts]) => inside(x, y, pts)).map(([n]) => n);
    if (hit.length === 1) out[hit[0]] = norm(t.text()); else out['?' + norm(t.text())] = hit.join('/');
  });
  return out;
}

/** the in-node checks of one built page; returns messages */
function checkPage(mode, out, lv) {
  const f = [];
  const html = out.bodyHtml;
  const { $, items } = itemsOf(html);
  const $r = cheerio.load(html, null, false);
  const facts = FACT[mode] || {};
  const seen = new Set();
  const page = textOf(html);
  // the page's own numbers: the tally strokes, the map's letters, the price tags, the money held, the eye's tags, the cm table
  const votes = {}; $r('svg[data-n2-votes]').each((i, s) => { votes[norm($r(s).parent().text())] = $r(s).find('line').length; });
  const mapSvg = $r('svg[data-s1-icon="norden"]');
  const map = mapSvg.length ? mapLetters($r, mapSvg.get(0)) : null;
  if (map && Object.keys(map).some((k) => k.startsWith('?'))) f.push(`${mode}: a letter on the map is not inside exactly one country (${JSON.stringify(map)})`);
  const shelf = {}; $('[data-n2-pris]').each((i, e) => { const card = $(e).parent(); const w = norm(card.find('.s1-word').first().text()); shelf[w] = Number((/(\d+) kr/.exec($(e).text()) || [])[1]); });
  for (const [w, p] of Object.entries(shelf)) { const want = mode === 'spara' ? SPAR[w] : PRICES[w]; if (want !== p) f.push(`${mode}: «${w}» is priced ${p} kr, the table says ${want}`); }
  const have = Number((/Du har (\d+) kr\./.exec(page) || [])[1]);
  const asked = PRICES[OBJ[(/Räcker pengarna till ([^?]+)\?/.exec(page) || [])[1]]];
  const eyeTags = {}; $r('[data-s3-part]').each((i, g) => { eyeTags[EYE[$r(g).attr('data-s3-part')]] = norm($r(g).find('text').text()); });
  const earTags = {}; $r('[data-ns-pt]').each((i, e) => { const st = $r(e).attr('style'), box = Number((/width:(\d+)px/.exec($r(e).parent().attr('style')) || [])[1]); const x = (Number(/left:(-?\d+)px/.exec(st)[1]) + 14) / box * 100, y = (Number(/top:(-?\d+)px/.exec(st)[1]) + 14) / box * 100; const hit = Object.keys(EAR).filter((k) => x >= EAR[k][0] && x <= EAR[k][1] && y >= EAR[k][2] && y <= EAR[k][3]); if (hit.length === 1) earTags[hit[0]] = $r(e).attr('data-ns-pt'); });
  const cm = {}; for (const m of page.matchAll(/(den \p{L}+?) ?(\d+) cm/gu)) cm[m[1]] = +m[2];
  // numbered cards: each card's number is its place in the true order among the cards shown
  const rank = {};
  for (const seq of ORDER[mode] || []) {
    const shown = items.filter((it) => seq.includes(it.text) && !it.opts.length);
    if (!shown.length) continue;
    const byStory = shown.slice().sort((a, b) => seq.indexOf(a.text) - seq.indexOf(b.text));
    byStory.forEach((it, i) => { rank[it.id] = String(i + 1); });
  }
  for (const it of items) {
    if (it.opts.length) { const r = it.opts.filter((o) => o.right); if (r.length !== 1) f.push(`${mode}: ${it.id} has ${r.length} right options`); else if (r[0].lab !== it.key) f.push(`${mode}: ${it.id} the right option «${r[0].lab}» is not its key «${it.key}»`); }
    const ident = it.id.replace(/\d+$/, '') + '|' + it.text + ' ' + it.icons.join(' ');
    if (it.text && seen.has(ident)) f.push(`${mode}: «${it.text}» twice on the page`);
    seen.add(ident);
    const q = it.opts.length ? it.q : it.text;
    let want = null, m;
    if (rank[it.id]) want = [rank[it.id]];
    else if (TF[q] && /^(sant|falskt)$/.test(it.key)) want = TF[q];
    else if (Q[q]) want = [Q[q]];
    else if (facts[it.text]) want = facts[it.text];
    else { for (const ic of it.icons) if (facts['icon:' + ic]) { want = facts['icon:' + ic]; break; } }
    // the answers this gate works out from the page itself
    if (want) { /* found */ }
    else if ((m = /^Hur många röstade på (.+)\?$/.exec(q))) want = [String(votes[m[1]])];
    else if ((m = /^Hur många röstade INTE på (.+)\?$/.exec(q))) want = [String(Object.values(votes).reduce((a, b) => a + b, 0) - votes[m[1]])];
    else if (q === 'Hur många röstade sammanlagt?') want = [String(Object.values(votes).reduce((a, b) => a + b, 0))];
    else if (/^Vad vann omröstningen\?/.test(q)) { const mx = Math.max(...Object.values(votes)); want = Object.keys(votes).filter((k) => votes[k] === mx); if (want.length !== 1) f.push(`${mode}: the vote is a tie`); if (2 * mx <= Object.values(votes).reduce((a, b) => a + b, 0)) f.push(`${mode}: the winner has no majority`); }
    else if (/Vilken bokstav står på Sverige\?/.test(q)) want = [map && map.Sverige];
    else if (map && map[it.text] !== undefined && /^k\d/.test(it.id)) want = [map[it.text]];
    else if ((m = /^Vad kostar (.+) och (.+) tillsammans\?$/.exec(q))) want = [String(PRICES[OBJ[m[1]]] + PRICES[OBJ[m[2]]])];
    else if ((m = /^Du har (\d+) kr\. Räcker pengarna till (.+)\?$/.exec(q))) want = [+m[1] >= PRICES[OBJ[m[2]]] ? 'ja' : 'nej'];
    else if (q === 'Hur många kronor skiljer det mellan dina pengar och priset?') want = [String(Math.abs(asked - have))];
    else if (q === 'Vad kostar mest?') { const ws = it.opts.map((o) => o.lab); const mx = Math.max(...ws.map((w) => PRICES[w])); want = ws.filter((w) => PRICES[w] === mx); }
    else if (it.icons.some((x) => /^n2-kr\d+$/.test(x))) want = [String(it.icons.filter((x) => /^n2-kr\d+$/.test(x)).reduce((a, x) => a + Number(x.slice(5)), 0))];
    else if ((m = /^Du sparar (\d+) kr i veckan till en (\p{L}+) för (\d+) kr\. Hur många veckor tar det\?$/u.exec(q))) { if (SPAR[m[2]] !== +m[3] || +m[3] % +m[1]) f.push(`${mode}: a saving goal «${m[2]}» ${m[3]} kr at ${m[1]} kr a week`); want = [String(+m[3] / +m[1])]; }
    else if (mode === 'oga' && Object.values(EYE).includes(it.text)) want = [eyeTags[it.text]];
    else if (mode === 'oga' && EAR[it.text]) want = [earTags[it.text]];
    else if (it.icons.some((x) => /^magnete-/.test(x))) { const ends = {}; $r(`[data-c3-item="${it.id}"]`).parent().find('text[data-s3-end]').each((j, x) => { ends[$r(x).attr('data-s3-end')] = norm($r(x).text()); }); want = [ends.L && ends.R ? (ends.L === ends.R ? 'stöter bort' : 'drar till sig') : '?']; }
    else if (/^Vilken magnet kunde dra till sig gemet på längst avstånd\?/.test(q)) { const mx = Math.max(...Object.values(cm)); want = Object.keys(cm).filter((k) => cm[k] === mx); }
    else if (it.el.find('.l2-card').length) {
      // a picture choice: the ticked card must hold the right picture for the question above it
      const above = norm(it.el.prev().text());
      const rightCard = it.el.find('.l2-card').filter((j, c) => $(c).find('[data-c3-right="1"]').length).first();
      const pic = rightCard.find('[data-s1-icon]').map((j, x) => $(x).attr('data-s1-icon')).get().join(' ');
      const all = it.el.find('[data-s1-icon]').map((j, x) => $(x).attr('data-s1-icon')).get().join(' ');
      const need = /starkt ljus/.test(above) ? /auge-pupille-klein/ : /mörker/.test(above) ? /auge-pupille-gross/ : /väggen störst/.test(above) ? /schatten-wand-near/ : /väggen minst/.test(above) ? /schatten-wand-far/
        : /Vilket fordon rullar/.test(above) ? /raeder-rund/ : /ramp rullar bilen längst/.test(above) ? /rampe-hoch/ : /schatten-boden/.test(all) ? /schatten-boden-\w+-richtig/ : null;
      if (!need) f.push(`${mode}: a picture choice this gate cannot read («${above}»)`);
      else if (!need.test(pic)) f.push(`${mode}: the ticked picture (${pic}) is not the right one for «${above}»`);
      want = [it.key];
    }
    if (!want) f.push(`${mode}: no answer in this gate for «${q || it.icons.join(',')}»`);
    else if (!want.includes(it.key)) f.push(`${mode}: «${q || it.icons[0]}» is stamped «${it.key}», this gate says «${want.join(' / ')}»`);
  }
  if (SAFETY.has(mode)) {
    const tp = (out.extraPages || []).map((p) => p.bodyHtml).join(' ');
    if (!/data-ns-safety/.test(html) && !/>Säkerhet</.test(tp)) f.push(`${mode}: no safety rule on the page or the teacher page`);
  }
  const e1 = ENGLISH.exec(page); if (e1) f.push(`${mode}: English on a Swedish page («${e1[0]}»)`);
  if (!(out.extraPages || []).length) f.push(`${mode}: no teacher page`);
  for (const p of out.extraPages || []) { if (!/^Till läraren: /.test(p.title || '')) f.push(`${mode}: a teacher page without its Swedish title`); const e2 = ENGLISH.exec(textOf(p.bodyHtml)); if (e2) f.push(`${mode}: English on the teacher page («${e2[0]}»)`); }
  if (/data-ns-slot/.test(html) && !WAIT_MODES.has(mode)) f.push(`${mode}: a drawing slot on a type that does not wait`);
  if (/<img[^>]+src="[^"]*\/(?:[^/"]*[\s_](?:bw|sw|bn|nb|zw|sh|pb|mv|sv)(?:[\s_]\d+)?)\//i.test(html)) f.push(`${mode}: a black-and-white picture on a colour page`);
  return f;
}

/** tells: over the seeds, per row position, and the number cards */
function tellsOf(mode, pages) {
  const f = [];
  const pos = {};
  let ordered = 0, nums = 0;
  for (const html of pages) {
    const { items } = itemsOf(html);
    items.filter((it) => it.opts.length).forEach((it, i) => { const r = it.opts.findIndex((o) => o.right); (pos[i] = pos[i] || {})[r] = (pos[i][r] || 0) + 1; });
    // number cards: every group of three or more numbered cards on the page, in the order printed
    const groups = {};
    items.filter((it) => !it.opts.length && /^\d+$/.test(it.key) && (ORDER[mode] || []).some((s) => s.includes(it.text))).forEach((c) => { const g = (ORDER[mode] || []).findIndex((s) => s.includes(c.text)); (groups[g] = groups[g] || []).push(c); });
    const fc = items.filter((it) => !it.opts.length && /^\d+$/.test(it.key) && !(ORDER[mode] || []).some((s) => s.includes(it.text)) && (FACT[mode] && (FACT[mode][it.text] || it.icons.some((x) => FACT[mode]['icon:' + x])))); if (fc.length) groups.f = fc;
    for (const g of Object.values(groups)) if (g.length > 2) { nums++; if (g.every((c, i) => c.key === String(i + 1))) ordered++; }
  }
  for (const [i, cnt] of Object.entries(pos)) {
    const tot = Object.values(cnt).reduce((a, b) => a + b, 0), k = Object.keys(cnt).length;
    const top = Math.max(...Object.values(cnt)) / tot;
    const lim = k <= 2 ? 0.8 : k === 3 ? 0.7 : 0.6;
    if (tot >= 20 && top > lim) f.push(`${mode}: row ${+i + 1} has the same right option in ${Math.round(top * 100)}% of copies`);
  }
  if (nums >= 20 && ordered / nums > 0.02) f.push(`${mode}: the number cards read in order in ${Math.round(ordered / nums * 100)}% of copies`);
  return f;
}

/* ================================================================ A. registry */
function partA() {
  const svTitles = new Map();
  for (const [k, v] of Object.entries(SV)) if (v && v.title) { const t = v.title.trim().toLowerCase(); svTitles.set(t, (svTitles.get(t) || []).concat(k)); }
  for (const id of [...Object.keys(NEW), ...Object.keys(M), ...S]) {
    if (!SV[id] || !SV[id].title) { fail(`A ${id}: no Swedish title`); continue; }
    if (SV[id].title.length > 70) fail(`A ${id}: the Swedish title is over 70`);
    const same = svTitles.get(SV[id].title.trim().toLowerCase()); if (same.length > 1) fail(`A ${id}: TITLE_NON_UNIQUE (${same.join(', ')})`);
  }
  for (const [id, mode] of Object.entries(NEW)) {
    const t = byId[id];
    if (!t) { fail(`A ${id}: not loaded`); continue; }
    if (!['["sv"]', '["sv","de"]'].includes(JSON.stringify(t.onlyLocales))) fail(`A ${id}: onlyLocales ${JSON.stringify(t.onlyLocales)}`);
    if (Object.keys(t.difficulty).join() !== '1,2,3') fail(`A ${id}: levels ${Object.keys(t.difficulty)}`);
    if (t.nosoMode !== mode) fail(`A ${id}: mode ${t.nosoMode}`);
    if (!EN[id] || EN[id].title.length > 70) fail(`A ${id}: no English strings (or a title over 70)`);
    for (const lv of [1, 2, 3]) { const e = (LI[id] || {})[lv] || {}; if (!e.sv || !e.en) fail(`A ${id}: level ${lv} without its Swedish and English line`); }
    // German pages of eight of these types are live (2026-12-17): they read this bank, so every Swedish sentence needs its German one
    if (t.onlyLocales.includes('de')) for (const lv of [1, 2, 3]) for (let v = 1; v <= Math.min(SEEDS, 40); v++) { try { build(t, lv, v, 'de'); } catch (e) { fail(`A ${id} L${lv} v${v}: the German page broke (${e.message.slice(0, 160)})`); break; } }
    for (const loc of ['en', 'de', 'fi'].filter((l) => !t.onlyLocales.includes(l))) { try { build(t, 2, 1, loc); fail(`A ${id}: builds a ${loc} page`); } catch (e) { if (!/Swedish only/.test(e.message)) fail(`A ${id}: refuses ${loc} for the wrong reason (${e.message})`); } }
  }
  for (const [id, mode] of Object.entries(M)) {
    const t = byId[id];
    if (!t) { fail(`A ${id}: not loaded`); continue; }
    if (t.onlyLocales && !t.onlyLocales.includes('sv')) fail(`A ${id}: onlyLocales without sv`);
    if (t.nosoMode !== mode) fail(`A ${id}: Swedish mode ${t.nosoMode}`);
    for (const lv of [1, 2, 3]) if ((LI[id] || {})[lv] && !LI[id][lv].sv) fail(`A ${id}: level ${lv} has its own line but no Swedish one`);
    if (!/data-noso2="1"/.test(build(t, 2, 1).bodyHtml)) fail(`A ${id}: a Swedish build does not print the NOSO-2 page`);
    // its English page still builds and is not the Swedish one
    const other = (t.onlyLocales || ['en']).find((l) => l !== 'sv') || 'en';
    try { if (/data-noso2/.test(build(t, 2, 1, other).bodyHtml)) fail(`A ${id}: the ${other} build prints the Swedish page`); } catch (e) { fail(`A ${id}: the ${other} build broke (${e.message.slice(0, 120)})`); }
  }
  for (const id of S) {
    const t = byId[id];
    if (!t) { fail(`A ${id}: not loaded`); continue; }
    if (!t.nosoSwedish) fail(`A ${id}: not made Swedish`);
    if (t.onlyLocales && !t.onlyLocales.includes('sv')) fail(`A ${id}: onlyLocales without sv`);
    for (const lv of Object.keys(LI[id] || {})) if (!LI[id][lv].sv) fail(`A ${id}: level ${lv} has its own line but no Swedish one`);
  }
}

/* ================================================================ B. the banks against this gate's tables, and the pictures */
const LIB = path.join(WG, 'cache', 'themes-512');
function picFile(pic) { const [th, noun] = pic.split('/'); for (const d of [LIB, path.join(WG, 'cache', 'themes')]) for (const f of [noun + '@3x.webp', noun + '@2x.webp', noun + '.webp', noun + '.png']) { const x = path.join(d, th, f); if (fs.existsSync(x)) return x; } return null; }
function partB(bank) {
  const b = bank || require(path.join(WG, 'data', 'noso', 'noso-sv-2.js'));
  const f = [];
  const chk = (mode, list, text, key) => list.forEach((x) => { const w = FACT[mode][text(x)]; if (!w) f.push(`B ${mode}: «${text(x)}» not in this gate's table`); else if (!w.includes(key(x))) f.push(`B ${mode}: «${text(x)}» → «${key(x)}», this gate says «${w.join(' / ')}»`); });
  chk('artjakt', b.SKOG_ARTER, (x) => x.text, (x) => b.SKOG_COLS[x.k]);
  chk('smadjur', b.SMADJUR, (x) => x.text, (x) => (x.ins ? 'insekt' : x.ben === 8 ? 'spindel' : 'annat smådjur'));
  chk('smadjur', b.SMADJUR, (x) => x.text, (x) => String(x.ben));
  chk('mekanism', b.MEKANISMER, (x) => x.text, (x) => b.MEK_COLS[x.k]);
  chk('religion', b.REL_SAKER.concat(b.REL_HOGTID), (x) => x.text, (x) => b.REL_COLS[x.k]);
  chk('kyrkan', b.KYRKAN_FORR, (x) => x[0], (x) => b.KYRKAN_COLS[x[1] ? 0 : 1]);
  chk('landskap', b.LANDSKAP, (x) => x.text, (x) => b.LANDSKAP_COLS[x.k]);
  chk('skikt', b.SKIKT, (x) => x.text, (x) => b.SKIKT_NAMN[x.k]);
  chk('losa', b.LOSER, (x) => x.text, (x) => b.LOSER_COLS[x.los ? 0 : 1]);
  chk('maten', b.MAT_URSPRUNG, (x) => x.text, (x) => b.MAT_COLS[x.sv ? 0 : 1]);
  chk('drar', b.DRAR, (x) => x.text, (x) => b.DRAR_COLS[x.drar ? 0 : 1]);
  for (const k of Object.keys(b).filter((k) => /_SANT$/.test(k))) for (const [s, v] of b[k]) { const w = TF[s]; if (!w) f.push(`B ${k}: «${s}» not in this gate's true/false table`); else if (w[0] !== (v ? 'sant' : 'falskt')) f.push(`B ${k}: «${s}» is ${v}, this gate says ${w[0]}`); }
  b.KYRKAN_FORR.forEach(([s]) => { if (!FACT.kyrkan[s]) f.push(`B kyrkan: «${s}» unknown`); });
  for (const q of [...b.AVDUNST_FRAGOR, b.FILTER_FRAGA, ...b.LIKA_SITUATIONER, ...b.NORDEN_FRAGOR, ...b.BIBEL.map((x) => x.fraga), ...b.REL_FRAGOR, b.KEDJA_PIL, ...b.LUFT_BILDER, ...b.SKORD]) { if (Q[q.q] === undefined) f.push(`B «${q.q}» not in this gate's question table`); else if (q.opts[q.right] !== Q[q.q]) f.push(`B «${q.q}» → «${q.opts[q.right]}», this gate says «${Q[q.q]}»`); }
  if (b.FILTER_STEG.join('|') !== ORDER.filter[0].join('|')) f.push('B filter: the steps are not in their order');
  b.BIBEL.forEach((s, i) => { if (s.bilder.join('|') !== ORDER.bibel[i].join('|')) f.push(`B bibel: «${s.namn}» not in the story's order`); });
  if (b.PENGAR_ORDNING.map((x) => x.text).join('|') !== ORDER.pengarforr[0].join('|')) f.push('B pengarforr: not oldest first');
  if (b.ISTID_ORDNING.join('|') !== ORDER.istiden[0].join('|')) f.push('B istiden: not in the order of time');
  b.KEDJOR.forEach((c, i) => { if (c.map((x) => x.text).join('|') !== ORDER.kedja[i].join('|')) f.push(`B kedja: chain ${i + 1} is not plant → eater → eater`); });
  b.VAROR.forEach((x) => { if (PRICES[x.text] !== x.pris || OBJ[x.obj] !== x.text) f.push(`B priser: «${x.text}» ${x.pris} kr / «${x.obj}»`); });
  b.SPARMAL.forEach((x) => { if (SPAR[x.text] !== x.pris || x.pris % 10 || x.pris % 5) f.push(`B spara: «${x.text}» ${x.pris} kr`); });
  if (JSON.stringify(b.OGA_DELAR) !== JSON.stringify(EYE)) f.push('B oga: the parts of the eye are named otherwise');
  // the pictures: on disk, colour, and labelled with a word a Swedish child says for them
  const walk = (x, where) => {
    if (Array.isArray(x)) { x.forEach((y, i) => walk(y, where + '[' + i + ']')); return; }
    if (!x || typeof x !== 'object') return;
    if (x.f && x.f.pic) {
      if (!picFile(x.f.pic)) f.push(`B ${where}: the picture ${x.f.pic} is not in the library`);
      if (BW.test(x.f.pic.split('/')[0])) f.push(`B ${where}: ${x.f.pic} is a black-and-white theme`);
      if (READS[x.f.pic] && x.text && !READS[x.f.pic].includes(x.text)) f.push(`B ${where}: ${x.f.pic} reads as something else, and is labelled «${x.text}»`);
    }
    for (const [k, v] of Object.entries(x)) if (k !== 'f') walk(v, where + '.' + k);
  };
  for (const [k, v] of Object.entries(b)) walk(v, k);
  return f;
}

/* ================================================================ C. pages × seeds */
function partC() {
  let pages = 0;
  for (const [id, mode] of Object.entries(MODE)) {
    const t = byId[id]; if (!t) continue;
    const skeleton = {};
    for (const lv of [1, 2, 3]) {
      const htmls = [];
      for (let v = 1; v <= SEEDS; v++) {
        let out; try { out = build(t, lv, v); } catch (e) { fail(`C ${id} L${lv} v${v}: ${e.message}`); break; }
        pages++;
        const f = checkPage(mode, out, lv); if (f.length) { fail(`C ${id} L${lv} v${v}: ${f[0]}${f.length > 1 ? ` (+${f.length - 1})` : ''}`); break; }
        htmls.push(out.bodyHtml);
        if (v === 1) skeleton[lv] = textOf(out.bodyHtml).replace(/\d+/g, '#');
      }
      tellsOf(mode, htmls).forEach((m) => fail(`C ${id} L${lv}: ${m}`));
    }
    if (skeleton[1] && (skeleton[1] === skeleton[2] || skeleton[2] === skeleton[3] || skeleton[1] === skeleton[3])) fail(`C ${id}: two levels print the same page`);
  }
  for (const id of S) {
    const t = byId[id]; if (!t) continue;
    for (const lv of Object.keys(t.difficulty).map(Number)) for (let v = 1; v <= Math.min(SEEDS, 40); v++) for (const key of [false, true]) {
      let out; try { out = t.build({ theme: null, difficulty: lv, locale: 'sv', unit: null }, { rng: makeRng('nos2s-' + v + id), variant: v, seedVariant: v, answerKey: key }); }
      catch (e) { fail(`C ${id} L${lv} v${v}: ${e.message.slice(0, 200)}`); break; }
      pages++;
      if (!/data-noso-sv="1"/.test(out.bodyHtml)) fail(`C ${id} L${lv}: the Swedish page is not marked`);
      const m = ENGLISH.exec(textOf(out.bodyHtml)); if (m) { fail(`C ${id} L${lv} v${v}: English on the Swedish page («${m[0]}»)`); break; }
      if (id === 'G2-618' && /öken|desert/i.test(out.bodyHtml)) { fail(`C ${id}: a desert on a Swedish page`); break; }
    }
  }
  return pages;
}

/* ================================================================ D. render */
async function partD(only, mutate) {
  const puppeteer = require(require.resolve('puppeteer', { paths: [WG] }));
  const { renderInstance } = require(path.join(WG, 'render', 'render-instance.js'));
  const { NS_PAL } = require(path.join(WG, 'types', '_shared', 'noso-sv-1-kit.js'));
  const out = path.join(require('os').tmpdir(), 'nos2-gate'); fs.mkdirSync(out, { recursive: true });
  const browser = await puppeteer.launch({ headless: 'new' });
  const page = await browser.newPage();
  const res = []; let n = 0;
  try {
    for (const id of only || [...Object.keys(MODE), ...S]) {
      const t0 = byId[id];
      const t = mutate ? Object.assign(Object.create(Object.getPrototypeOf(t0)), t0, { build(a, c) { const r = t0.build.call(this, a, c); return { ...r, bodyHtml: mutate(r.bodyHtml) }; } }) : t0;
      for (const lv of Object.keys(t0.difficulty).map(Number)) for (let v = 1; v <= COPIES; v++) {
        const strings = withLevelInstruction(resolveStrings(id, 'sv', t0), id, lv, 'sv');
        let r; n++;
        try { r = await renderInstance({ type: t, theme: null, difficulty: lv, locale: 'sv', strings, variant: v, page, outDir: out, baseName: `${id}-${lv}-${v}` }); }
        catch (e) { res.push(`D ${id} L${lv} v${v}: ${e.message.slice(0, 200)}`); continue; }
        let f = [].concat(r.qa.lints || [], r.qa.verify || []);
        if (WAIT_MODES.has(MODE[id])) f = f.filter((m) => !/a drawing slot is still a placeholder/.test(m));
        const pal = await page.evaluate((P) => { const ok = new Set(P); const b = []; document.querySelectorAll('svg[data-lcs-prim="ns-art"] [fill], svg[data-lcs-prim="ns-art"] [stroke]').forEach((e) => { for (const a of ['fill', 'stroke']) { const c = (e.getAttribute(a) || '').toUpperCase(); if (c.startsWith('#') && !ok.has(c)) b.push(c); } }); return b; }, NS_PAL);
        if (pal.length) f.push(`a code drawing off its palette (${[...new Set(pal)].join(' ')})`);
        f.forEach((m) => res.push(`D ${id} L${lv} v${v}: ${m}`));
        for (const x of fs.readdirSync(out)) if (x.startsWith(`${id}-${lv}-${v}`)) fs.unlinkSync(path.join(out, x));
      }
    }
  } finally { await browser.close(); }
  return { res, n };
}

/* ================================================================ E. poisons */
function poisonsNode() {
  const res = [];
  const P = (name, f, want) => { let got; try { got = f(); } catch (e) { got = ['THREW ' + e.message]; } const hit = got.some((m) => want.test(m)); res.push(`${hit ? 'killed' : 'SURVIVED'}  ${name}`); if (!hit) fail(`E poison survived: ${name} (${got.slice(0, 2).join(' | ')})`); };
  const ctl = (name, f) => { const g = f(); res.push(`${g.length ? 'CONTROL FAILS' : 'control clean'}  ${name}`); if (g.length) fail(`E the clean control fails (${name}): ${g[0]}`); };
  const page = (id, lv, v) => build(byId[id], lv, v);
  const swap = (h, a, b) => h.replace(`data-c3-key="${a}"`, 'data-c3-key="§"').replace(`data-c3-key="${b}"`, `data-c3-key="${a}"`).replace('data-c3-key="§"', `data-c3-key="${b}"`);
  // a sort table
  const art = page('G2-742', 2, 3); ctl('G2-742 L2', () => checkPage('artjakt', art, 2));
  P('P1 a stamp swapped (träd → svamp)', () => checkPage('artjakt', { ...art, bodyHtml: art.bodyHtml.replace(/data-c3-key="träd"/, 'data-c3-key="svamp"') }, 2), /this gate says|right option/);
  P('P2 a second right option', () => checkPage('artjakt', { ...art, bodyHtml: art.bodyHtml.replace(/data-c3-right="0"/, 'data-c3-right="1"') }, 2), /2 right options/);
  P('P3 English left on the page', () => checkPage('artjakt', { ...art, bodyHtml: art.bodyHtml.replace(/<\/div>$/, '<span>Circle the tree.</span></div>') }, 2), /English/);
  P('P4 a slot on a type that does not wait', () => checkPage('artjakt', { ...art, bodyHtml: art.bodyHtml + '<div class="s1-slot" data-ns-slot="x">Teckning kommer: x</div>' }, 2), /does not wait/);
  P('P5 the safety rule dropped', () => checkPage('artjakt', { ...art, bodyHtml: art.bodyHtml.replace(/data-ns-safety="1"/g, ''), extraPages: art.extraPages.map((p) => ({ ...p, bodyHtml: p.bodyHtml.replace(/>Säkerhet</g, '>Obs<') })) }, 2), /no safety rule/);
  // the vote: a count off by one (the tally strokes are counted, not the stamp)
  const maj = page('G2-747', 1, 2); ctl('G2-747 L1', () => checkPage('majoritet', maj, 1));
  P('P6 a vote count off by one', () => checkPage('majoritet', { ...maj, bodyHtml: maj.bodyHtml.replace(/data-c3-item="c1" data-c3-key="(\d+)"/, (m, d) => `data-c3-item="c1" data-c3-key="${+d + 1}"`) }, 1), /this gate says/);
  P('P6b a tally stroke removed (the drawing no longer shows the stamped count)', () => checkPage('majoritet', { ...maj, bodyHtml: maj.bodyHtml.replace(/(data-n2-votes="\d+"[^>]*>)<line[^>]*\/>/, '$1') }, 1), /this gate says/);
  // the map: the letters of two countries swapped in the drawing (the stamps no longer match what is inside each country)
  const nor = page('G2-749', 2, 4); ctl('G2-749 L2', () => checkPage('norden', nor, 2));
  P('P7 two map stamps swapped', () => { const it = itemsOf(nor.bodyHtml).items.filter((x) => /^k\d/.test(x.id)); return checkPage('norden', { ...nor, bodyHtml: swap(nor.bodyHtml, it[0].key, it[1].key) }, 2); }, /this gate says/);
  // the shop: a price changed on a tag
  const pri = page('G1-670', 2, 1); ctl('G1-670 L2', () => checkPage('priser', pri, 2));
  P('P8 a sum one krona off', () => checkPage('priser', { ...pri, bodyHtml: pri.bodyHtml.replace(/data-c3-item="c1" data-c3-key="(\d+)"/, (m, d) => `data-c3-item="c1" data-c3-key="${+d - 1}"`) }, 2), /this gate says/);
  P('P8b a price tag changed', () => checkPage('priser', { ...pri, bodyHtml: pri.bodyHtml.replace(/(data-n2-pris="\d+"[^>]*>)(\d+) kr/, (m, a, d) => `${a}${+d + 1} kr`) }, 2), /priced/);
  // the magnets: a pair with like poles stamped «drar till sig»
  const mag = page('G3-722', 1, 1); ctl('G3-722 L1', () => checkPage('magnet', mag, 1));
  P('P9 like poles stamped «drar till sig»', () => checkPage('magnet', { ...mag, bodyHtml: mag.bodyHtml.replace(/data-c3-key="stöter bort"/, 'data-c3-key="drar till sig"').replace(/(data-c3-key="drar till sig"[^>]*>(?:(?!data-c3-item).)*?)data-c3-right="1"((?:(?!data-c3-item).)*?)data-c3-right="0"/s, '$1data-c3-right="0"$2data-c3-right="1"') }, 1), /this gate says|right option/);
  // the eye: two tags swapped in the drawing
  const oga = page('G3-726', 2, 1); ctl('G3-726 L2', () => checkPage('oga', oga, 2));
  P('P10 the eye stamps swapped', () => { const it = itemsOf(oga.bodyHtml).items.filter((x) => /^t\d/.test(x.id)); return checkPage('oga', { ...oga, bodyHtml: swap(oga.bodyHtml, it[0].key, it[1].key) }, 2); }, /this gate says/);
  // a picture choice: the wrong picture ticked
  const sk = page('G2-689', 2, 2); ctl('G2-689 L2', () => checkPage('skugga', sk, 2));
  P('P11 the wrong picture ticked', () => checkPage('skugga', { ...sk, bodyHtml: sk.bodyHtml.replace(/data-c3-right="1"/, 'data-c3-right="X"').replace(/data-c3-right="0"/, 'data-c3-right="1"').replace('data-c3-right="X"', 'data-c3-right="0"') }, 2), /not the right one|right option/);
  // numbered cards: two swapped
  const ist = page('G2-755', 2, 2); ctl('G2-755 L2', () => checkPage('istiden', ist, 2));
  P('P12 the numbers of two cards swapped', () => checkPage('istiden', { ...ist, bodyHtml: swap(ist.bodyHtml, '1', '2') }, 2), /not the order|this gate says/);
  // B
  const bank = require(path.join(WG, 'data', 'noso', 'noso-sv-2.js'));
  const copy = () => JSON.parse(JSON.stringify(bank));
  ctl('the banks', () => partB(copy()));
  P('P13 a fact flipped in a bank (a spider is an insect)', () => { const b = copy(); b.SMADJUR.find((x) => x.text === 'spindel').ins = true; return partB(b); }, /spindel/);
  P('P14 a true sentence made false', () => { const b = copy(); b.LUFT_SANT.find((x) => x[0] === 'Luft tar plats.')[1] = false; return partB(b); }, /Luft tar plats/);
  P('P15 a question answered wrong (Göteborg the capital)', () => { const b = copy(); const q = b.NORDEN_FRAGOR.find((x) => /huvudstad/.test(x.q)); q.right = 1; return partB(b); }, /huvudstad/);
  P('P16 a story out of order', () => { const b = copy(); const s = b.BIBEL[1].bilder; [s[1], s[2]] = [s[2], s[1]]; return partB(b); }, /Noas ark/);
  P('P17 a picture not in the library', () => { const b = copy(); b.SKOG_ARTER[0].f = { pic: 'tree/no-such-spruce' }; return partB(b); }, /not in the library/);
  P('P18 a black-and-white theme', () => { const b = copy(); b.SKOG_ARTER[0].f = { pic: 'animals bw/spruce' }; return partB(b); }, /black-and-white/);
  P('P19 a picture labelled with a word a child does not say (the bee as «humla»)', () => { const b = copy(); b.SMADJUR.find((x) => x.text === 'humla').f = { pic: 'insects and bugs/bee' }; return partB(b); }, /reads as something else/);
  P('P20 a price in the shop changed', () => { const b = copy(); b.VAROR[0].pris = 17; return partB(b); }, /priser/);
  // tells
  const pages = []; for (let v = 1; v <= 60; v++) pages.push(page('G2-748', 1, v).bodyHtml);
  ctl('G2-748 tells', () => tellsOf('likavarde', pages));
  const firstRight = (h) => { const $ = cheerio.load(h, null, false); $('[data-c3-item]').each((i, e) => { $(e).find('[data-c3-opt]').each((j, o) => { $(o).attr('data-c3-right', j === 0 ? '1' : '0'); }); }); return $.html(); };
  P('P21 a pattern forced (the right answer always first)', () => tellsOf('likavarde', pages.map(firstRight)), /same right option/);
  const ip = []; for (let v = 1; v <= 60; v++) ip.push(page('G2-755', 1, v).bodyHtml);
  ctl('G2-755 tells', () => tellsOf('istiden', ip));
  const inOrder = (h) => { let i = 0; return h.replace(/data-c3-item="n(\d+)" data-c3-key="\d+"/g, (m, d) => `data-c3-item="n${d}" data-c3-key="${d}"`); };
  P('P22 the number cards printed in order', () => tellsOf('istiden', ip.map(inOrder)), /read in order/);
  // S: a Swedish text removed makes the page refuse
  const spec = require(path.join(WG, 'data', 'noso', 'noso-sv-2-swedish.js')).SWEDISH['G2-600'];
  const keep = spec.labels.acorn;
  P('P23 a Swedish text removed from an S page', () => { delete spec.labels.acorn; try { for (let v = 1; v <= 12; v++) byId['G2-600'].build({ theme: null, difficulty: 2, locale: 'sv', unit: null }, { rng: makeRng('p23' + v), variant: v }); return []; } finally { spec.labels.acorn = keep; } }, /no German for «acorn»|refuse/);
  return res;
}

(async () => {
  const t0 = Date.now();
  partA();
  partB().forEach(fail);
  const pages = partC();
  const pr = poisonsNode();
  let d = { res: [], n: 0 }; const dp = [];
  if (!args.includes('--no-render')) {
    d = await partD();
    d.res.forEach(fail);
    const one = async (name, id, mut, want) => { const r = await partD([id], mut); const hit = r.res.some((m) => want.test(m)); dp.push(`${hit ? 'killed' : 'SURVIVED'}  ${name}`); if (!hit) fail(`E render poison survived: ${name}`); };
    await one('P24 an off-palette fill in a code drawing', 'G2-747', (h) => h.replace(/(<svg[^>]*data-lcs-prim="ns-art"[^>]*>)/, '$1<rect x="0" y="0" width="5" height="5" fill="#FF00FF"/>'), /off its palette/);
    await one('P25 a page made too tall', 'G2-745', (h) => h.replace(/<\/div>$/, '<div data-dk-box style="height:340px;width:100px;flex-shrink:0"></div></div>'), /stack is|overflow|below the body|footer/);
    await one('P26 a slot left on a type that does not wait', 'G2-742', (h) => h.replace(/<img class="ws-icon"[^>]*>/, '<div class="s1-slot" data-dk-box data-s1-slot="x" data-ns-slot="x" style="width:60px;height:60px">Teckning kommer: x</div>'), /placeholder/);
  }
  console.log(`NOSO-2 gate: ${Object.keys(NEW).length} new + ${Object.keys(M).length} M + ${S.length} S types; ${pages} pages built (${SEEDS} seeds per level), ${d.n} rendered`);
  pr.concat(dp).forEach((x) => console.log('  ' + x));
  console.log(`${fails.length} failures (${((Date.now() - t0) / 1000).toFixed(0)} s)`);
  fails.slice(0, 60).forEach((m) => console.log('  ' + m));
  process.exit(fails.length ? 1 : 0);
})();
