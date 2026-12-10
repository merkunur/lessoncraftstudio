/**
 * sv-3b-texts.js — the texts of Batch SV-3b (Daily Teaching System Stage F-3, 2026-12-09): original Swedish texts at the
 * end of the reading scope (stage 15), true to fact. Two of each (copy 1 and copy 2 never print the same text).
 * Git-ignored (data/).
 */
'use strict';

/* ================================================================ G3-760 Läsa och förstå en faktatext */
/** a fact text: rubrik, inledning, a picture with its bildtext, three parts under mellanrubriker; three ämnesord (bold),
 * each explained in the text; questions with their answer, two wrong options and the mellanrubrik the answer stands under */
const FACT = [
  {
    title: 'Igelkotten', pic: 'igelkott', caption: 'Igelkotten har taggar på ryggen.',
    intro: ['Igelkotten är ett litet däggdjur. Ett däggdjur är ett djur vars ungar dricker mjölk från sin mamma. Igelkotten finns i nästan hela Sverige. Den trivs i trädgårdar, parker och skogar.'],
    parts: [
      { head: 'Utseende', text: 'En vuxen igelkott är ungefär lika lång som en linjal. På ryggen har den omkring sex tusen taggar. Taggarna är vassa och skyddar igelkotten mot fiender. När igelkotten blir rädd rullar den ihop sig till en taggig boll.' },
      { head: 'Föda', text: 'Igelkotten letar mat på natten. Den äter skalbaggar, maskar och sniglar. Ibland äter den också fågelägg. Igelkotten har en mycket bra näsa och hittar maten med den. Man ska aldrig ge en igelkott komjölk. Den blir sjuk av den.' },
      { head: 'Vinter', text: 'På hösten äter igelkotten mycket och blir tjock. Sedan bygger den ett bo av löv och gräs. I boet sover den hela vintern. Det kallas för vinterdvala. På våren, i april eller maj, vaknar igelkotten och är mycket hungrig.' },
    ],
    bold: ['däggdjur', 'taggar', 'vinterdvala'],
    defs: { däggdjur: 'ett djur vars ungar dricker mjölk från sin mamma', taggar: 'vassa spetsar på ryggen som skyddar igelkotten', vinterdvala: 'när djuret sover hela vintern' },
    qs: [
      { q: 'Hur många taggar har igelkotten?', right: 'omkring sex tusen', wrong: ['omkring sextio', 'omkring sex hundra'], sec: 'Utseende' },
      { q: 'Vad gör igelkotten när den blir rädd?', right: 'Den rullar ihop sig.', wrong: ['Den springer iväg.', 'Den gömmer sig.'], sec: 'Utseende' },
      { q: 'När letar igelkotten mat?', right: 'på natten', wrong: ['på morgonen', 'mitt på dagen'], sec: 'Föda' },
      { q: 'Vad äter igelkotten?', right: 'skalbaggar, maskar och sniglar', wrong: ['äpplen och bär', 'gräs, löv och blommor'], sec: 'Föda' },
      { q: 'Vad ska man aldrig ge en igelkott?', right: 'komjölk', wrong: ['vatten', 'kattmat'], sec: 'Föda' },
      { q: 'Vad bygger igelkotten på hösten?', right: 'ett bo av löv och gräs', wrong: ['en koja av pinnar', 'ett bo högt upp i en gran'], sec: 'Vinter' },
      { q: 'När vaknar igelkotten?', right: 'i april eller maj', wrong: ['i december eller januari', 'i augusti'], sec: 'Vinter' },
    ],
  },
  {
    title: 'Ekorren', pic: 'ekorre', caption: 'Ekorren har en lång och yvig svans.',
    intro: ['Ekorren är ett litet däggdjur. Ett däggdjur är ett djur vars ungar dricker mjölk från sin mamma. Ekorren lever i skogar och parker i hela Sverige. Den är mycket bra på att klättra och hoppa mellan träden.'],
    parts: [
      { head: 'Utseende', text: 'Ekorren har en lång och yvig svans. Svansen hjälper ekorren att hålla balansen när den hoppar. På sommaren är pälsen röd eller brun. På vintern blir pälsen tjockare och lite grå. Då får ekorren också långa tofsar på öronen. Tofsar är långa hårstrån som står upp.' },
      { head: 'Föda', text: 'Ekorren äter frön från kottar, nötter, svamp och bär. Ibland äter den också fågelägg. På hösten gömmer ekorren mat i marken och i träden. Maten som den gömmer kallas för förråd. Ekorren hittar inte alltid sina förråd igen. Då kan det växa upp nya träd.' },
      { head: 'Hemmet', text: 'Ekorren bygger ett runt bo av kvistar och mossa högt upp i ett träd. Den sover inte hela vintern. När det är mycket kallt stannar den i boet. Sedan går den ut och äter av sina förråd.' },
    ],
    bold: ['däggdjur', 'tofsar', 'förråd'],
    defs: { däggdjur: 'ett djur vars ungar dricker mjölk från sin mamma', tofsar: 'långa hårstrån som står upp på öronen', förråd: 'mat som ekorren gömmer' },
    qs: [
      { q: 'Vad hjälper svansen ekorren med?', right: 'att hålla balansen', wrong: ['att gräva i marken', 'att simma i sjön'], sec: 'Utseende' },
      { q: 'Vilken färg har pälsen på sommaren?', right: 'röd eller brun', wrong: ['svart eller vit', 'grön eller gul'], sec: 'Utseende' },
      { q: 'Vad får ekorren på öronen på vintern?', right: 'långa tofsar', wrong: ['vita fläckar', 'korta horn'], sec: 'Utseende' },
      { q: 'Vad gör ekorren med mat på hösten?', right: 'Den gömmer maten.', wrong: ['Den äter upp allt.', 'Den slänger maten.'], sec: 'Föda' },
      { q: 'Vad kallas maten som ekorren gömmer?', right: 'förråd', wrong: ['skatt', 'hög'], sec: 'Föda' },
      { q: 'Sover ekorren hela vintern?', right: 'Nej, den går ut och äter ibland.', wrong: ['Ja, den sover hela tiden i boet.', 'Nej, den flyttar till ett varmt land.'], sec: 'Hemmet' },
      { q: 'Vad bygger ekorren sitt bo av?', right: 'kvistar och mossa', wrong: ['löv och gräs', 'lera och stenar'], sec: 'Hemmet' },
    ],
  },
];

/* ================================================================ G3-761 Innehållsförteckning och register */
/** an invented fact book: its innehållsförteckning (chapter, first page, the topic to ask with) and its register (word,
 * page, the form to ask with). Every question is asked the same way, «Var kan du läsa om …?», so the child decides between
 * a broad topic (the innehållsförteckning) and a single word (the register). noIndexQ: words that also name a chapter,
 * never asked as an index question (the chapter would answer it too). */
const BOOKS = [
  {
    title: 'Djur i Sverige',
    chapters: [['Däggdjur', 4, 'däggdjur'], ['Fåglar', 12, 'fåglar'], ['Fiskar', 20, 'fiskar'], ['Insekter', 26, 'insekter'], ['Grodor och ödlor', 32, 'grodor och ödlor']],
    registerPage: 38,
    register: [['abborre', 21, 'abborren'], ['blåmes', 14, 'blåmesen'], ['fjäril', 28, 'fjärilen'],
      ['groda', 33, 'grodan'], ['grävling', 9, 'grävlingen'], ['gädda', 23, 'gäddan'],
      ['humla', 27, 'humlan'], ['igelkott', 6, 'igelkotten'], ['lax', 24, 'laxen'],
      ['myra', 29, 'myrorna'], ['räv', 5, 'räven'], ['skata', 16, 'skatan'],
      ['uggla', 18, 'ugglan'], ['älg', 10, 'älgen'], ['ödla', 34, 'ödlan']],
    noIndexQ: ['groda', 'ödla'],
  },
  {
    title: 'Växter och svampar i Sverige',
    chapters: [['Barrträd', 4, 'barrträd'], ['Lövträd', 10, 'lövträd'], ['Blommor', 18, 'blommor'], ['Bär', 26, 'bär'], ['Svampar', 32, 'svampar']],
    registerPage: 38,
    register: [['björk', 11, 'björken'], ['blåbär', 27, 'blåbären'], ['blåsippa', 19, 'blåsippan'],
      ['ek', 13, 'eken'], ['flugsvamp', 35, 'flugsvampen'], ['gran', 5, 'granen'],
      ['hallon', 29, 'hallonen'], ['kantarell', 33, 'kantarellen'], ['lingon', 28, 'lingonen'],
      ['maskros', 21, 'maskrosen'], ['rönn', 15, 'rönnen'], ['tall', 7, 'tallen']],
    noIndexQ: [],
  },
];

/* ================================================================ G3-762 Söka på nätet */
/** three questions a copy: the search words, three search strings (the first the right one), five hits (the first the
 * best: a fact page that answers the question), and two hits to compare (level 3: the first the one to trust) */
const SEARCH = [
  [
    { q: 'Hur länge lever en ekorre?', key: ['länge', 'lever', 'ekorre'], strings: ['ekorre ålder', 'ekorre', 'djur som bor i skogen'],
      hits: [['Ekorren – fakta för barn', 'www.djurfakta.se/ekorre', 'Ekorren kan bli sex år gammal i skogen. Den äter frön och nötter.'],
        ['Fågelmat och ekorrmat på rea', 'www.djurbutiken.se', 'Köp nötter till fågelbordet. Nu billigare!'],
        ['Sagan om ekorren Ekke', 'www.sagor.se/ekke', 'Det var en gång en liten ekorre som hette Ekke.'],
        ['Ekorrarna i vår trädgård', 'www.minblogg.se', 'I dag såg jag tre ekorrar som lekte i granen!'],
        ['Hur länge lever en hund?', 'www.hundfakta.se', 'En hund kan bli tolv till femton år gammal.']],
      trust: [['Ekorren – fakta för barn', 'www.djurfakta.se/ekorre'], ['Vet du hur länge en ekorre lever?', 'www.forum.se', 'Min kusin säger att en ekorre kan bli hundra år!']] },
    { q: 'Vad äter en älg?', key: ['älg', 'äter'], strings: ['älg mat', 'stora djur i skogen', 'älg springer fort'],
      hits: [['Älgen – skogens kung', 'www.djurfakta.se/alg', 'Älgen äter blad, kvistar och bark. På sommaren äter den också örter.'],
        ['Älgsafari för hela familjen', 'www.algparken.se', 'Boka en tur och se älgar på nära håll!'],
        ['Varning för älg på vägen', 'www.trafiken.se', 'Kör sakta när du ser en skylt med en älg.'],
        ['Min resa till fjällen', 'www.semesterblogg.se', 'Vi såg en älg och åt pannkakor på kvällen.'],
        ['Vad äter en igelkott?', 'www.djurfakta.se/igelkott', 'Igelkotten äter maskar och skalbaggar.']],
      trust: [['Älgen – skogens kung', 'www.djurfakta.se/alg'], ['Älgar äter godis', 'www.skamt.se/roliga-skamt', 'Har du hört att älgar älskar godis? Haha!']] },
    { q: 'När blommar blåsippan?', key: ['blommar', 'blåsippan'], strings: ['blåsippa blommar', 'blommor', 'blå blomma'],
      hits: [['Blåsippan – en vårblomma', 'www.blommor.se/blasippa', 'Blåsippan blommar tidigt på våren, i mars och april.'],
        ['Köp blåsippor till din trädgård', 'www.tradgardsbutik.se', 'Fina växter till bra priser.'],
        ['En dikt om en blå blomma', 'www.dikter.se', 'Liten blå blomma i skogen, du är så fin.'],
        ['Vår första vårpromenad', 'www.minblogg.se', 'Vi plockade blommor och drack varm saft.'],
        ['När blommar äppelträden?', 'www.blommor.se/appeltrad', 'Äppelträden blommar i maj.']],
      trust: [['Blåsippan – en vårblomma', 'www.blommor.se/blasippa'], ['Blåsippor som vi har sett i år', 'www.minblogg.se/mina-blommor', 'Jag tror att blåsippan blommar i oktober.']] },
  ],
  [
    { q: 'Hur många ben har en spindel?', key: ['många', 'ben', 'spindel'], strings: ['spindel antal ben', 'spindel', 'insekter i huset'],
      hits: [['Spindlar – fakta för barn', 'www.djurfakta.se/spindel', 'En spindel har åtta ben. Den är inte en insekt.'],
        ['Spindelmannen – ny film', 'www.film.se', 'Se den nya filmen på bio i helgen!'],
        ['Insekter har sex ben', 'www.djurfakta.se/insekter', 'Alla insekter har sex ben och tre kroppsdelar.'],
        ['Hjälp, en spindel i badrummet!', 'www.forum.se', 'Jag blir så rädd för spindlar. Vad ska jag göra?'],
        ['Spindlar av plast', 'www.leksaker.se', 'Roliga spindlar för lek och bus.']],
      trust: [['Spindlar – fakta för barn', 'www.djurfakta.se/spindel'], ['Spindeln i mitt fönster', 'www.minblogg.se', 'Jag har räknat och tror att en spindel har tio ben.']] },
    { q: 'Vad äter en igelkott?', key: ['äter', 'igelkott'], strings: ['igelkott mat', 'djur med taggar', 'igelkott sover på vintern'],
      hits: [['Igelkotten – fakta för barn', 'www.djurfakta.se/igelkott', 'Igelkotten äter skalbaggar, maskar och sniglar.'],
        ['Mat till igelkotten', 'www.djurbutiken.se', 'Köp mat till igelkotten i din trädgård.'],
        ['Sagan om igelkotten Ivar', 'www.sagor.se/ivar', 'Ivar var en igelkott som inte ville sova.'],
        ['En igelkott i vår trädgård', 'www.minblogg.se', 'I går kväll såg vi en igelkott under buskarna!'],
        ['Vad äter en ekorre?', 'www.djurfakta.se/ekorre', 'Ekorren äter frön, nötter och svamp.']],
      trust: [['Igelkotten – fakta för barn', 'www.djurfakta.se/igelkott'], ['Mat till igelkotten', 'www.forum.se/fragor-om-djur', 'Ge igelkotten en skål med komjölk, det gillar den!']] },
    { q: 'Hur stor blir en blåval?', key: ['stor', 'blåval'], strings: ['blåval storlek', 'blåval', 'stora djur i havet'],
      hits: [['Blåvalen – det största djuret', 'www.djurfakta.se/blaval', 'En blåval kan bli trettio meter lång.'],
        ['Valsafari i Norge', 'www.resor.se', 'Boka en resa och se valar från båten!'],
        ['Valen som ville sjunga', 'www.sagor.se/valen', 'Det var en gång en val som älskade att sjunga.'],
        ['Blå val att leka med', 'www.leksaker.se', 'En mjuk val som kan bada i badkaret.'],
        ['Hur stor blir en haj?', 'www.djurfakta.se/haj', 'Valhajen är den största fisken i havet.']],
      trust: [['Blåvalen – det största djuret', 'www.djurfakta.se/blaval'], ['Valar är större än allt annat!', 'www.mittforum.se/valar', 'En blåval är lika stor som ett helt land!']] },
  ],
];

/* ================================================================ G3-763 Vem har skrivit texten och varför? */
/** five short texts on one thing: who wrote it (from), why (sälja, informera, underhålla, säga vad man tycker), and whether you
 * can trust everything in it (only the fact book and the notice) */
const SENDERS = [
  { topic: 'glass', texts: [
    { kind: 'reklam', from: 'glassfabrik', why: 'sälja', t: 'Nya Snöglassen! Den godaste glassen i hela världen. Köp den i din affär i dag!' },
    { kind: 'faktabok', from: 'faktabok', why: 'informera', t: 'Glass görs av mjölk, grädde, socker och smak. Blandningen fryses och rörs hela tiden. Då blir glassen krämig.' },
    { kind: 'kompis', from: 'kompis', why: 'säga vad man tycker', t: 'Päronglass är godast av alla. Smaka på min!' },
    { kind: 'skylt', from: 'butik', why: 'informera', t: 'Nu ligger glassen i den stora frysen längst in, till höger.' },
    { kind: 'saga', from: 'barnbok', why: 'underhålla', t: 'Det var en gång en isbjörn som älskade glass. En natt hittade han en hel frys full!' }],
    ad: 'Nya Snöglassen', adMissing: 'vad glassen kostar, hur mycket socker den har, att det bara är vad fabriken själv tycker' },
  { topic: 'cykel', texts: [
    { kind: 'reklam', from: 'cykelfabrik', why: 'sälja', t: 'Blixten är den snabbaste cykeln i hela världen. Köp den i din cykelbutik i dag!' },
    { kind: 'faktabok', from: 'faktabok', why: 'informera', t: 'En cykel har två hjul, en ram och en kedja. När man trampar på pedalerna drar kedjan runt bakhjulet.' },
    { kind: 'kompis', from: 'kompis', why: 'säga vad man tycker', t: 'Det är roligast att cykla i skogen. Följ med nästa gång!' },
    { kind: 'skylt', from: 'verkstad', why: 'informera', t: 'Vi har stängt i dag. Vi lagar cyklar igen på måndag.' },
    { kind: 'saga', from: 'barnbok', why: 'underhålla', t: 'Det var en gång en liten röd cykel som ville åka fort. Den rullade ända ner till sjön!' }],
    ad: 'Blixten', adMissing: 'vad cykeln kostar, om den är bra och säker, att det bara är vad fabriken själv tycker' },
];
const PURPOSES = ['sälja', 'informera', 'underhålla', 'säga vad man tycker'];

/* ================================================================ G3-764 Stödord */
/** a fact text in three paragraphs with its stödord (level 1 underlines them), and a second text on the same topic (level 3) */
const NOTES = [
  { topic: 'Myror', title: 'Myrornas liv',
    paras: [['Myror bor tillsammans i en stack. I en stor stack kan det bo hundratusen myror. Stacken är byggd av barr och små kvistar.', ['stack', 'barr', 'kvistar'], ['stack', 'barr', 'kvist']],
      ['Alla myror har ett eget jobb. Drottningen lägger alla äggen. Arbetarna hämtar mat och tar hand om larverna.', ['Drottningen', 'äggen', 'Arbetarna'], ['drottning', 'ägg', 'arbetare']],
      ['Myror är mycket starka. En myra kan bära något som är tjugo gånger tyngre än den själv. Myror äter små insekter och söt saft från bladlöss.', ['starka', 'bära', 'insekter'], ['stark', 'bära', 'insekt']]],
    title2: 'Myror i skogen',
    paras2: [['Myrstacken värms upp av solen. På våren ligger många myror på toppen av stacken och solar.', ['solen', 'solar'], ['sol', 'sola']],
      ['Om någon river i stacken försvarar myrorna sitt hem. De sprutar myrsyra som luktar starkt.', ['försvarar', 'myrsyra'], ['försvara', 'myrsyra']],
      ['På vintern sover myrorna djupt nere i stacken. De vaknar när det blir varmt på våren.', ['vintern', 'sover'], ['vinter', 'sova']]] },
  { topic: 'Grodor', title: 'Från ägg till groda',
    paras: [['Grodan lägger sina ägg i en damm på våren. Äggen ligger i en stor klump som kallas grodrom. Varje ägg är en liten svart prick.', ['damm', 'grodrom', 'prick'], ['damm', 'grodrom', 'prick']],
      ['Ur äggen kommer små grodyngel. De har en lång svans och lever i vattnet. Sakta växer benen ut och svansen blir kortare.', ['grodyngel', 'svans', 'benen'], ['grodyngel', 'svans', 'ben']],
      ['En vuxen groda lever både på land och i vatten. Den fångar insekter med sin långa och klibbiga tunga. På vintern gömmer sig grodan och sover.', ['land', 'tunga', 'sover'], ['land', 'tunga', 'sova']]],
    title2: 'Grodor i Sverige',
    paras2: [['Den vanligaste grodan i Sverige heter vanlig groda. Den är brun och har en mörk fläck bakom ögat.', ['brun', 'fläck'], ['brun', 'fläck']],
      ['Grodor har fuktig hud. De kan ta upp vatten och luft genom huden.', ['fuktig', 'huden'], ['fuktig', 'hud']],
      ['Hägern, räven och gäddan äter grodor. När grodan blir rädd hoppar den snabbt ner i vattnet.', ['Hägern', 'hoppar'], ['häger', 'hoppa']]] },
];

/* ================================================================ G3-765 Tabeller och diagram */
/** a short text, a table (fågel, vikt in gram, antal ägg) and a bar chart (how many of each the class saw at the
 * fågelbord one morning); questions answered in the text, the table or the chart */
const BIRDS = [
  { cls: '3A', text: ['Många fåglar stannar i Sverige på vintern. När det är kallt och det ligger snö på marken är det svårt för dem att hitta mat. Därför sätter många människor upp ett fågelbord.',
    'Talgoxen och blåmesen äter gärna frön och talg. Talg är fett som ger fåglarna energi. Skatan är en stor fågel som också kommer till fågelbordet.'],
    birds: [['talgoxe', 18, 9], ['blåmes', 11, 10], ['gråsparv', 30, 5], ['skata', 200, 6], ['domherre', 25, 5]],
    seen: [['talgoxe', 8], ['blåmes', 6], ['gråsparv', 4], ['skata', 2], ['domherre', 3]],
    qs: { tabellen: [['Hur mycket väger en talgoxe?', '18 gram'], ['Vilken fågel väger mest?', 'skatan'], ['Vilken fågel väger minst?', 'blåmesen'],
      ['Hur många ägg lägger skatan?', 'sex'], ['Vilken fågel lägger flest ägg?', 'blåmesen'], ['Hur många ägg lägger talgoxen?', 'nio']],
    texten: [['Varför är det svårt för fåglarna att hitta mat på vintern?', 'Det är kallt och det ligger snö på marken.'], ['Vad är talg?', 'fett som ger fåglarna energi'],
      ['Vad äter talgoxen och blåmesen gärna?', 'frön och talg']],
    diagrammet: [['Vilken fågel såg klassen flest av?', 'talgoxen'], ['Hur många skator såg klassen?', 'två'], ['Hur många fler talgoxar än blåmesar såg klassen?', 'två']] } },
  { cls: '3B', text: ['På vintern är det kallt och mörkt i Sverige. Många fåglar flyttar söderut, men en del stannar kvar. De som stannar behöver mycket mat för att hålla värmen.',
    'Koltrasten äter gärna äpplen som ligger på marken. Pilfinken och grönfinken äter frön. En fågel som fryser burrar upp sina fjädrar. Då blir den rund som en boll.'],
    birds: [['koltrast', 100, 4], ['pilfink', 22, 5], ['talgoxe', 18, 9], ['blåmes', 11, 10], ['grönfink', 28, 5]],
    seen: [['koltrast', 2], ['pilfink', 9], ['talgoxe', 5], ['blåmes', 7], ['grönfink', 4]],
    qs: { tabellen: [['Hur mycket väger en koltrast?', '100 gram'], ['Vilken fågel väger mest?', 'koltrasten'], ['Vilken fågel väger minst?', 'blåmesen'],
      ['Hur många ägg lägger koltrasten?', 'fyra'], ['Vilken fågel lägger flest ägg?', 'blåmesen'], ['Hur mycket väger en pilfink?', '22 gram']],
    texten: [['Vad gör många fåglar när det blir vinter?', 'De flyttar söderut.'], ['Vad äter koltrasten gärna?', 'äpplen som ligger på marken'],
      ['Vad gör en fågel som fryser?', 'Den burrar upp sina fjädrar.']],
    diagrammet: [['Vilken fågel såg klassen flest av?', 'pilfinken'], ['Hur många koltrastar såg klassen?', 'två'], ['Hur många fler blåmesar än talgoxar såg klassen?', 'två']] } },
];
/** the definite form of each bird (for the answers) */
const BIRD_DEF = { talgoxe: 'talgoxen', blåmes: 'blåmesen', gråsparv: 'gråsparven', skata: 'skatan', domherre: 'domherren', koltrast: 'koltrasten', pilfink: 'pilfinken', grönfink: 'grönfinken' };

/* ================================================================ G3-766 Skriva en faktatext */
const WRITE_ANIMALS = [['igelkott', 'ekorre', 'räv', 'älg'], ['groda', 'myra', 'skata', 'grävling']];
const WRITE_HEADS = ['Utseende', 'Föda', 'Var den lever'];

/* ================================================================ G3-767 Punkt, frågetecken och utropstecken */
/** a story without its capitals and end marks: [the sentence as printed (small first letter, no end mark), its mark];
 * a list sentence for level 3 (its commas taken out too) */
const PUNCT = [
  { title: 'Snödagen', sents: [['i morse när jag vaknade var allt vitt ute', '.'], ['hurra, det har snöat', '!'], ['var hade jag lagt mina vantar', '?'],
    ['till slut hittade jag dem under sängen', '.'], ['sedan byggde jag och min bror en stor snögubbe', '.'], ['aj, en snöboll träffade mig i nacken', '!'],
    ['vem hade kastat den', '?'], ['det var min kompis Omar som stod bakom ett träd', '.']],
    list: ['till snögubben tog vi en morot, två knappar och en gammal hatt', '.'], listAfter: 4 },
  { title: 'Stranden', sents: [['i lördags åkte vi till stranden med mormor', '.'], ['hurra, nu får vi bada', '!'], ['är vattnet kallt', '?'],
    ['mormor satte sig i skuggan med en bok', '.'], ['jag och Saga byggde ett stort slott av sand', '.'], ['aj, en krabba nöp mig i tån', '!'],
    ['var tog krabban vägen', '?'], ['på kvällen åt vi glass på bryggan', '.']],
    list: ['i väskan hade mormor handdukar, saft, bullar och en filt', '.'], listAfter: 3 },
];

/* ================================================================ G3-759 Och eller att? (level 3) */
/** a text where every och and att is right; the page prints five of them swapped */
const OCHATT_TEXT = [
  { title: 'Utflykten', sents: ['I lördags åkte jag och Noah till sjön.', 'Vi tog med oss mackor och saft.', 'Noah ville lära sig att simma.', 'Det var kallt och blåsigt.',
    'Vi försökte att bygga en koja av pinnar och grenar.', 'Sedan började det att regna.', 'Vi sprang hem och åt varm soppa.', 'Det var roligt att vara ute hela dagen.'] },
  { title: 'Kalaset', sents: ['I söndags fyllde Vera nio år och hade kalas.', 'Hon bjöd in Ali och Mira.', 'Alla hjälpte till att blåsa upp ballonger.', 'Vi åt tårta och drack saft.',
    'Sedan lekte vi kurragömma och dansade.', 'Det var svårt att hitta Ali.', 'Han är bra på att gömma sig.', 'Till sist var det dags att gå hem.'] },
];

/* ================================================================ G3-768 Kommatecken (level 3) */
/** a text with lists, every comma right (no comma before och) */
const LIST_TEXT = [
  { title: 'Utflykten', sents: ['Vi skulle åka på utflykt.', 'I väskan packade jag smörgåsar, saft, kakor och en filt.', 'Mamma tog med kaffe, mjölk och socker.',
    'På vägen såg vi kor, hästar, får och en traktor.', 'Vid sjön badade jag, Saga och Leo.'] },
  { title: 'Kalaset', sents: ['Vi hade kalas för mormor.', 'Till kalaset bakade vi bullar, kakor och en tårta.', 'Jag bjöd in Omar, Ella, Vera och Hugo.',
    'På bordet stod koppar, fat, glas och servetter.', 'Mormor fick blommor, en bok och ett kort.'] },
];

/* ================================================================ G3-769 Stor eller liten bokstav (level 3) */
/** an invitation printed with wrong capitals: [printed, right] a line */
const INVITE = [
  [['hej maja!', 'Hej Maja!'], ['kom på mitt kalas på Lördag klockan tre.', 'Kom på mitt kalas på lördag klockan tre.'], ['jag bor på storgatan i lund.', 'Jag bor på Storgatan i Lund.'],
    ['vi ska äta tårta och leka i parken.', 'Vi ska äta tårta och leka i parken.'], ['hälsningar alva', 'Hälsningar Alva']],
  [['hej omar!', 'Hej Omar!'], ['vi ska ha fest i skolan på Fredag.', 'Vi ska ha fest i skolan på fredag.'], ['festen är i matsalen på skolvägen.', 'Festen är i matsalen på Skolvägen.'],
    ['ta med en kompis från klass tre.', 'Ta med en kompis från klass tre.'], ['många hälsningar från vera', 'Många hälsningar från Vera']],
];

/* ================================================================ G3-770 Stava vanliga ord (level 3) */
/** a text with six words of the copy's list spelled wrong: [the text, [[wrong, right] …]] */
const SPELL_TEXT = [
  { sents: ['I går var det mycke snö ute.', 'Jag ville gå ut, men det var nogon som ringde.', 'Det var min kompis Leo.', 'Han ville oxå gå ut.', 'Vi skule bygga en snögubbe.',
    'Vi hade alldrig varit ute så länge.', 'Sedan gick vi in och drack varm saft.', 'Jag gjorde den sjelv.'],
    errors: [['mycke', 'mycket'], ['nogon', 'någon'], ['oxå', 'också'], ['skule', 'skulle'], ['alldrig', 'aldrig'], ['sjelv', 'själv']] },
  { sents: ['I lördags gik jag till biblioteket.', 'Jag ville låna nogra böcker om hästar.', 'Jag tyker mycket om hästar.', 'Bibliotekarien kunne inte hitta boken.',
    'Hon frågade varfor jag ville ha just den.', 'Sedan fik jag en annan bok i stället.'],
    errors: [['gik', 'gick'], ['nogra', 'några'], ['tyker', 'tycker'], ['kunne', 'kunde'], ['varfor', 'varför'], ['fik', 'fick']] },
];

/* ================================================================ G3-772 Slå upp ord i en ordlista */
/** an invented page of a word list (uppslagsord and their explanation, alphabetical; kolumnord = the first and the last),
 * words to order, words that would or would not stand on the page, spellings to look up, and a text with five misspelled
 * words of the page (level 3) */
const DICT = [
  { words: [['hamn', 'en plats där båtar kan ligga'], ['hare', 'ett djur med långa öron, som liknar en kanin'], ['hatt', 'något man har på huvudet'],
    ['hav', 'mycket stort vatten med salt i'], ['hink', 'en sak med handtag som man bär vatten eller sand i'], ['hjort', 'ett stort djur i skogen, hanen har horn'],
    ['hjul', 'en rund sak som snurrar, en cykel har två'], ['hjälm', 'den skyddar huvudet när man cyklar'], ['hjärta', 'det pumpar blodet runt i kroppen'],
    ['humla', 'en stor och lurvig insekt som surrar']],
    order1: [['bil', 'apa', 'båt', 'ek'], ['sol', 'sax', 'mus', 'mjölk']], order3: [['stor', 'sten', 'stjärna', 'stad'], ['kaka', 'katt', 'kam', 'kan']],
    belongs: ['hamster', 'hus', 'hjälp', 'glass', 'hylla', 'hej'],
    lookup: [['hjärta', 'järta', 'gärta'], ['hjälm', 'jälm', 'jelm'], ['humla', 'homla', 'hummla'], ['hjort', 'jort', 'hjorrt'], ['hamn', 'hamm', 'hammn'], ['hav', 'haf', 'havv']],
    text: ['I somras var vi vid havet.', 'Vi gick ner till en hammn med många båtar.', 'Jag hade min nya jelm på mig när jag cyklade dit.', 'I gräset såg jag en homla och en hare.',
      'Vid stranden fyllde vi en hinck med sand.', 'På vägen hem såg vi en jort i skogen.'],
    errors: [['hammn', 'hamn'], ['jelm', 'hjälm'], ['homla', 'humla'], ['hinck', 'hink'], ['jort', 'hjort']] },
  { words: [['sand', 'små korn av sten, det finns mycket sand på en strand'], ['sax', 'man klipper med den'], ['sill', 'en liten fisk som lever i havet'],
    ['sju', 'talet efter sex'], ['sjö', 'vatten som har land runt om'], ['skata', 'en svart och vit fågel med lång stjärt'],
    ['sked', 'man äter soppa med den'], ['skepp', 'en stor båt som åker på havet'], ['sko', 'något man har på foten'], ['skog', 'många träd som växer tillsammans']],
    order1: [['ros', 'räv', 'öga', 'ägg'], ['hund', 'hav', 'ko', 'katt']], order3: [['brev', 'bro', 'bra', 'bröd'], ['glas', 'gris', 'grön', 'gran']],
    belongs: ['saft', 'sjunga', 'skola', 'simma', 'sol', 'skatt'],
    lookup: [['sked', 'sjed', 'skedd'], ['sju', 'stju', 'skju'], ['sjö', 'skjö', 'stjö'], ['sax', 'saks', 'sacks'], ['skog', 'skåg', 'skogg'], ['skepp', 'sjepp', 'skep']],
    text: ['I lördags åkte vi till en skjö.', 'Vi åt soppa med en sjed.', 'Det fanns mycket sannd på stranden.', 'Jag klippte ut en fisk av papper med en saks.',
      'Sedan gick vi hem genom en skåg.'],
    errors: [['skjö', 'sjö'], ['sjed', 'sked'], ['sannd', 'sand'], ['saks', 'sax'], ['skåg', 'skog']] },
];

/* ================================================================ G3-774 Lyssna aktivt och återberätta */
/** a text the teacher reads (on the teacher's page); level 1 rings a picture for three questions (the first the right one) */
const LISTEN = [
  { title: 'Måsen och våfflan', kind: 'berättelse',
    text: ['En varm dag i juli var Saga och pappa på stranden. Saga satt på en filt och åt en våffla med sylt.', 'Plötsligt kom en stor mås flygande. Den landade bredvid filten och tittade på våfflan.',
      'Saga höll hårt i våfflan, men måsen var snabb. Den nappade åt sig våfflan och flög iväg över vattnet.', 'Först blev Saga arg och ledsen. Sedan började hon skratta, för måsen satt på en sten en bit bort och hade sylt på näbben.',
      'Pappa köpte en ny våffla till Saga. Den här gången åt hon den under parasollet.'],
    pics: [['Vilket djur var med?', ['mås', 'katt', 'hund']], ['Var var de?', ['strand', 'kök', 'berg']], ['Vad tog djuret?', ['våffla', 'glass', 'korv']]],
    notes: { vem: 'Saga, pappa och en mås', var: 'på stranden', vad: 'en mås tog Sagas våffla och flög iväg', viktigt: 'Måsen tog våfflan, men Saga fick en ny av pappa.' } },
  { title: 'Pingvinen', kind: 'faktatext',
    text: ['Pingvinen är en fågel som inte kan flyga. I stället är den mycket bra på att simma. Med vingarna paddlar den snabbt genom vattnet.',
      'Pingviner bor på södra delen av jorden, där det ofta är kallt. Där fångar de fisk och små räkor i havet.',
      'Många pingviner bor tillsammans i stora grupper. Mamman lägger ett eller två ägg. Sedan turas mamman och pappan om att värma äggen.',
      'När ungarna kläcks är de täckta av grått dun.'],
    pics: [['Vilket djur handlar texten om?', ['pingvin', 'isbjörn', 'säl']], ['Var fångar djuret sin mat?', ['hav', 'kök', 'berg']], ['Vad äter djuret?', ['fisk', 'banan', 'morot']]],
    notes: { vem: 'pingvinen', var: 'på södra delen av jorden, i havet', vad: 'pingvinen kan inte flyga men simmar bra, den fångar fisk, föräldrarna värmer äggen', viktigt: 'Pingvinen är en fågel som inte kan flyga men som simmar snabbt.' } },
];

/* ================================================================ G3-775 Vägbeskrivning */
/** a street map (nodes x 0..4, y 0..3; start at 2,0 facing north), four places, the bridge on the main street, and
 * directions to read (each with its goal and its number of turns). The gate walks every direction on its own map. */
const MAPS = [
  { places: { affär: [0, 1], park: [4, 1], skola: [0, 3], bibliotek: [4, 3] },
    reads: [
      ['Gå rakt fram till den första korsningen. Sväng till vänster. Gå till hörnet.', 'affär', 1],
      ['Gå rakt fram till den första korsningen. Sväng till höger. Gå till hörnet.', 'park', 1],
      ['Gå rakt fram över bron. Sväng till vänster vid nästa korsning. Gå till hörnet.', 'skola', 1],
      ['Gå rakt fram över bron. Sväng till höger vid nästa korsning. Gå till hörnet.', 'bibliotek', 1],
      ['Sväng till vänster vid den första korsningen. Sväng till höger vid affären. Gå rakt fram och stanna vid hörnet.', 'skola', 2],
      ['Sväng till höger vid den första korsningen. Sväng till vänster vid parken. Gå rakt fram och stanna vid hörnet.', 'bibliotek', 2],
      ['Gå rakt fram över bron. Sväng till vänster vid nästa korsning. Sväng till vänster vid skolan. Stanna vid hörnet.', 'affär', 2],
      ['Gå rakt fram över bron. Sväng till höger vid nästa korsning. Sväng till höger vid biblioteket. Stanna vid hörnet.', 'park', 2],
      ['Sväng till höger vid den första korsningen. Sväng till vänster vid parken. Sväng till vänster vid biblioteket. Gå förbi korsningen och stanna vid hörnet.', 'skola', 3],
      ['Sväng till vänster vid den första korsningen. Sväng till höger vid affären. Sväng till höger vid skolan. Gå förbi korsningen och stanna vid hörnet.', 'bibliotek', 3],
      ['Sväng till höger vid den andra korsningen. Sväng till höger vid biblioteket. Sväng till höger vid parken. Gå förbi korsningen och stanna vid hörnet.', 'affär', 3],
      ['Sväng till vänster vid den andra korsningen. Sväng till vänster vid skolan. Sväng till vänster vid affären. Gå förbi korsningen och stanna vid hörnet.', 'park', 3]] },
  { places: { park: [0, 1], affär: [4, 1], bibliotek: [0, 3], skola: [4, 3] },
    reads: [
      ['Gå rakt fram till den första korsningen. Sväng till vänster. Gå till hörnet.', 'park', 1],
      ['Gå rakt fram till den första korsningen. Sväng till höger. Gå till hörnet.', 'affär', 1],
      ['Gå rakt fram över bron. Sväng till vänster vid nästa korsning. Gå till hörnet.', 'bibliotek', 1],
      ['Gå rakt fram över bron. Sväng till höger vid nästa korsning. Gå till hörnet.', 'skola', 1],
      ['Sväng till vänster vid den första korsningen. Sväng till höger vid parken. Gå rakt fram och stanna vid hörnet.', 'bibliotek', 2],
      ['Sväng till höger vid den första korsningen. Sväng till vänster vid affären. Gå rakt fram och stanna vid hörnet.', 'skola', 2],
      ['Gå rakt fram över bron. Sväng till vänster vid nästa korsning. Sväng till vänster vid biblioteket. Stanna vid hörnet.', 'park', 2],
      ['Gå rakt fram över bron. Sväng till höger vid nästa korsning. Sväng till höger vid skolan. Stanna vid hörnet.', 'affär', 2],
      ['Sväng till höger vid den första korsningen. Sväng till vänster vid affären. Sväng till vänster vid skolan. Gå förbi korsningen och stanna vid hörnet.', 'bibliotek', 3],
      ['Sväng till vänster vid den första korsningen. Sväng till höger vid parken. Sväng till höger vid biblioteket. Gå förbi korsningen och stanna vid hörnet.', 'skola', 3],
      ['Sväng till höger vid den andra korsningen. Sväng till höger vid skolan. Sväng till höger vid affären. Gå förbi korsningen och stanna vid hörnet.', 'park', 3],
      ['Sväng till vänster vid den andra korsningen. Sväng till vänster vid biblioteket. Sväng till vänster vid parken. Gå förbi korsningen och stanna vid hörnet.', 'affär', 3]] },
];
const MAP_PHRASES = ['gå rakt fram', 'sväng till höger', 'sväng till vänster', 'gå förbi', 'stanna vid'];

/* ================================================================ G3-776 Förbereda en redovisning */
const TALK_TOPICS = [{ topic: 'Mitt favoritdjur', qs: ['Vilket djur är det?', 'Hur ser det ut?', 'Vad äter det?'] }, { topic: 'Min fritid', qs: ['Vad gör du på fritiden?', 'Var gör du det?', 'Varför tycker du om det?'] }];

/* ================================================================ G3-779 Brev eller inbjudan */
const LETTER = [{ what: 'kalas', to: ['kompisen', 'mormor', 'rektorn'] }, { what: 'klassens vårfest', to: ['kompisen', 'mormor', 'rektorn'] }];

/* ================================================================ G3-781 Skriva och redigera på dator */
/** level 1: three sentences to copy; level 2: a text with errors to copy and correct ([printed, right]) */
const DATOR = [
  { copy: ['Ekorren har en lång svans.', 'Den äter kottar och nötter.', 'På vintern blir pälsen grå.'],
    fix: { printed: 'i går var jag och Leo i parken. vi spelade fotbol med Omar. sedan gick vi hem', right: 'I går var jag och Leo i parken. Vi spelade fotboll med Omar. Sedan gick vi hem.', n: 5 } },
  { copy: ['Igelkotten har taggar på ryggen.', 'Den letar mat på natten.', 'På vintern sover den.'],
    fix: { printed: 'på lördag ska vi åka till mormor. hon bor i ett röt hus vid sjön. vi ska bada och fiska', right: 'På lördag ska vi åka till mormor. Hon bor i ett rött hus vid sjön. Vi ska bada och fiska.', n: 5 } },
];

/* ================================================================ G3-782 Handstil */
const POEMS = [{ title: 'Höstvind', lines: ['Vinden blåser i träden,', 'löven dansar ner.', 'Gula, röda, bruna', 'blir de fler och fler.'] },
  { title: 'Snön', lines: ['Tyst faller snön', 'på tak och på gran.', 'Jag bygger en gubbe', 'i parken med Jan.'] }];

/* ================================================================ G3-783 Affisch med ord och bild */
const POSTER = [{ topic: 'Igelkotten', pics: ['igelkott', 'skata'], starters: ['Igelkotten äter', 'Igelkotten bor', 'På vintern'] },
  { topic: 'Ekorren', pics: ['ekorre', 'groda'], starters: ['Ekorren äter', 'Ekorren bor', 'På vintern'] }];

module.exports = { FACT, BOOKS, SEARCH, SENDERS, PURPOSES, NOTES, BIRDS, BIRD_DEF, WRITE_ANIMALS, WRITE_HEADS, PUNCT, OCHATT_TEXT, LIST_TEXT, INVITE, SPELL_TEXT, DICT, LISTEN, MAPS, MAP_PHRASES, TALK_TOPICS, LETTER, DATOR, POEMS, POSTER };
