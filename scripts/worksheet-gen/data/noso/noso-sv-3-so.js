/**
 * data/noso/noso-sv-3-so.js — the Swedish SO banks of Batch NOSO-3 (åk 3, 2026-12-21), read by types/_shared/noso-sv-3-so.js.
 * Every fact a page prints is here (Lgr22; Historiska museet, Naturhistoriska riksmuseet, Sametinget, Samiskt informationscentrum,
 * Myndigheten för civilt försvar (före 2026 MSB), SOS Alarm, 1177, Transportstyrelsen, SCB). A true/false sentence is [sentence, true?, topic]: one page never prints two
 * sentences of one topic, nor a topic another part of the page answers.
 * A figure: { pic } a library picture, { art } a page drawing, { sym } drawn in code (N3 symbols of the mode file).
 */
'use strict';
const P = (pic) => ({ pic });
const A = (art) => ({ art });
const Y = (sym) => ({ sym });

module.exports = {
  /* ---------------------------------------------------------------- G3-230 De första människorna (sv-so-3-059) */
  VARLDSDELAR: ['Afrika', 'Asien', 'Europa', 'Australien', 'Nordamerika', 'Sydamerika'],
  VERKTYG: [
    { l: { text: 'spjut', f: Y('n3-spjut') }, r: { text: 'jaga renar' } },
    { l: { text: 'harpun', f: Y('n3-harpun') }, r: { text: 'fånga fisk och säl' } },
    { l: { text: 'nål av ben', f: Y('n3-bennal') }, r: { text: 'sy kläder av skinn' } },
    { l: { text: 'kniv av flinta', f: Y('n3-flintkniv') }, r: { text: 'skära kött' } },
    { l: { text: 'yxa av sten', f: Y('n3-stenyxa') }, r: { text: 'hugga ner träd' } },
    { l: { text: 'eld', f: P('camping/campfire') }, r: { text: 'få värme och ljus' } },
  ],
  URTID_SIST: { q: 'Vilken av världsdelarna nådde människorna sist?', opts: ['Sydamerika', 'Asien', 'Europa'], right: 0 },
  URTID_FORST: { q: 'I vilken världsdel började människornas vandring?', opts: ['Afrika', 'Asien', 'Europa'], right: 0 },
  URTID_SANT: [
    ['Människorna samlade bär, nötter och rötter.', true, 'samla'], ['Elden gav värme och ljus.', true, 'eld'], ['Kläderna syddes av djurens skinn.', true, 'klader'],
    ['Människorna levde i små grupper.', true, 'grupp'], ['Det tog många tusen år att nå alla världsdelar.', true, 'tid'],
    ['De första människorna bodde i stora städer.', false, 'grupp'], ['De första människorna hade verktyg av järn.', false, 'verktyg'], ['Människorna levde samtidigt som de stora dinosaurierna.', false, 'dino'],
    ['De första människorna köpte sin mat.', false, 'samla'], ['Människorna reste över hela jorden på ett år.', false, 'tid'],
  ],

  /* ---------------------------------------------------------------- G3-231 Isen smälter (sv-so-3-060) */
  IS_ORDNING: [
    { text: 'Is täcker hela Norden.', f: A('istiden-1') }, { text: 'Isen smälter i söder.', f: A('istiden-2') }, { text: 'Växter och renar kommer.', f: P('zoo animals/reindeer') }, { text: 'Människor följer efter djuren.', f: A('jagd') },
  ],
  IS_ORD: [
    ['Isen smälte när det blev ___.', 'varmare'], ['De första människorna kom till ___, längst i söder.', 'Skåne'], ['Renarna gav kött och ___.', 'skinn'],
    ['De bodde i ___ som gick att flytta.', 'tält'], ['Pilens spets var gjord av vass ___.', 'flinta'],
  ],
  IS_EXTRA: ['plast', 'Kiruna'],
  IS_NAR: { q: 'När kom de första människorna till det som i dag är Sverige?', opts: ['för ungefär 13 000 år sedan', 'för ungefär 1 300 år sedan', 'för ungefär 130 år sedan'], right: 0 },
  IS_VAR: { q: 'Var i Sverige fanns det land utan is när de första människorna kom?', opts: ['i söder', 'i mitten', 'i norr'], right: 0 },
  IS_SANT: [
    ['På vissa ställen var isen flera kilometer tjock.', true, 'tjock'], ['Isen smälte långsamt, under tusentals år.', true, 'tid'], ['Människorna bodde i tält och flyttade ofta.', true, 'bo'],
    ['Växterna kom tillbaka när isen var borta.', true, 'vaxt'], ['Människorna fiskade och jagade.', true, 'mat'],
    ['Isen smälte bort på en enda sommar.', false, 'tid'], ['De första människorna i Sverige var bönder.', false, 'mat'], ['Människorna bodde i stenhus med skorsten.', false, 'bo'], ['Renarna åt mest fisk.', false, 'ren'], ['Isen var lika tunn som på en sjö i dag.', false, 'tjock'],
  ],

  /* ---------------------------------------------------------------- G3-232 Tidslinjen (sv-so-3-062) */
  // y: the year (minus = f.Kr.); the page counts with the year 2000 as «i dag»
  HANDELSER: [
    { text: 'jägare i Norden', kort: 'jägare', tid: 'ca 11 000 f.Kr.', y: -11000, f: A('jagd'), mening: 'Jägarna kom till Norden ungefär 11 000 f.Kr.' },
    { text: 'de första bönderna', kort: 'bönder', tid: 'ca 4000 f.Kr.', y: -4000, f: A('ackerbau'), mening: 'De första bönderna i Norden levde ungefär 4000 f.Kr.' },
    { text: 'bronsåldern börjar', kort: 'bronsålder', tid: 'ca 1700 f.Kr.', y: -1700, f: Y('n3-rist-solhjul'), mening: 'Bronsåldern började ungefär 1700 f.Kr.' },
    { text: 'järnåldern börjar', kort: 'järnålder', tid: 'ca 500 f.Kr.', y: -500, f: A('langhaus'), mening: 'Järnåldern började ungefär 500 f.Kr.' },
    { text: 'vikingatiden börjar', kort: 'vikingatid', tid: 'ca 800 e.Kr.', y: 800, f: Y('n3-vikingaskepp'), mening: 'Vikingatiden började ungefär 800 e.Kr.' },
    { text: 'år 2000', kort: 'år 2000', tid: '2000 e.Kr.', y: 2000, f: P('classroom/computer'), mening: '' },
  ],
  // k: 0 dåtid, 1 nutid, 2 framtid (every sentence in the present tense: the tense tells nothing)
  TIDER: [
    { text: 'Vikingar seglar till Island.', k: 0 }, { text: 'Jägare följer renarna norrut.', k: 0 }, { text: 'Mormor är sju år och börjar skolan.', k: 0 }, { text: 'En smed gör en yxa av brons.', k: 0 },
    { text: 'Du läser den här meningen.', k: 1 }, { text: 'Du går i trean.', k: 1 }, { text: 'Din klass arbetar med tidslinjen.', k: 1 },
    { text: 'Dina barnbarn börjar skolan.', k: 2 }, { text: 'Det är år 2100.', k: 2 }, { text: 'Du är vuxen och har ett jobb.', k: 2 },
  ],
  TIDER_COLS: ['dåtid', 'nutid', 'framtid'],

  /* ---------------------------------------------------------------- G3-233 Hällristningar (sv-so-3-063) */
  RISTNING: [
    { f: Y('n3-rist-skepp'), text: 'skepp', visar: 'ett skepp med folk', fel: ['en lång bro', 'ett staket'], berattar: 'Människorna byggde skepp och reste över havet.' },
    { f: Y('n3-rist-solhjul'), text: 'solhjul', visar: 'solen som ett hjul', fel: ['en rund ost', 'en klocka'], berattar: 'Solen var viktig, kanske helig.' },
    { f: Y('n3-rist-bonde'), text: 'bonde', visar: 'en bonde som plöjer', fel: ['en man som fiskar', 'en jägare med hund'], berattar: 'Människorna plöjde åkrar och hade oxar.' },
    { f: Y('n3-rist-fotter'), text: 'fotsulor', visar: 'två fotsulor', fel: ['två fiskar', 'två båtar'], berattar: 'Det vet vi inte säkert: kanske visar de att en gud eller en människa har varit där.' },
    { f: Y('n3-rist-hjort'), text: 'hjort', visar: 'en hjort med horn', fel: ['en häst med ryttare', 'en orm'], berattar: 'Hjortar fanns i skogen, och människorna jagade dem.' },
    { f: Y('n3-rist-man'), text: 'man med yxa', visar: 'en man med en yxa', fel: ['en man med en fisk', 'en man på en häst'], berattar: 'Yxor var viktiga och visade kanske makt.' },
  ],
  BRONS_FRAGOR: [
    { q: 'Brons är en blandning av två metaller. Vilka?', opts: ['koppar och tenn', 'järn och guld', 'silver och bly'], right: 0 },
    { q: 'Hur fick människorna i Norden koppar och tenn?', opts: ['De bytte till sig metallen från andra länder.', 'De hittade metallen i skeppen på havets botten.', 'De smälte ner sina gamla yxor av sten.'], right: 0 },
  ],
  BRONS_SANT: [
    ['Hällristningarna är knackade i berget med sten.', true, 'gora'], ['Många hällristningar finns i Tanum i Bohuslän.', true, 'var'], ['Den röda färgen är oftast ditmålad i vår tid.', true, 'farg'], ['Smält brons kan man gjuta i en form.', true, 'gjuta'], ['Bronsåldern kom efter stenåldern.', true, 'tid'],
    ['Hällristningarna är målade med pensel på papper.', false, 'gora'], ['Hällristningar finns bara i Afrika.', false, 'var'], ['Alla på bronsåldern hade råd med brons.', false, 'rad'], ['Brons är en sorts trä.', false, 'gjuta'], ['Bronsåldern kom efter vikingatiden.', false, 'tid'],
  ],

  /* ---------------------------------------------------------------- G3-234 Runor och järnåldersgården (sv-so-3-064) */
  // the younger futhark, long-branch forms, in its order; the sound printed under each rune
  FUTHARK: [['f', 'f'], ['u', 'u'], ['th', 'th'], ['o', 'o'], ['r', 'r'], ['k', 'k'], ['h', 'h'], ['n', 'n'], ['i', 'i'], ['a', 'a'], ['s', 's'], ['t', 't'], ['b', 'b'], ['m', 'm'], ['l', 'l'], ['R', 'r sist']],
  RUNBYTE: 'e,~j~→~i · d~→~t · g,~c,~q~→~k · p~→~b · v,~w,~y,~ö~→~u · å~→~o · ä~→~a · z~→~s · x~→~ks',
  RUNORD: ['sol', 'hus', 'fisk', 'bok', 'ros', 'tak', 'bil', 'mus', 'fot', 'korn', 'salt', 'stol', 'mat', 'barn'],
  RUNFEL: { sol: ['ros', 'mus'], hus: ['mus', 'bok'], fisk: ['bok', 'fot'], bok: ['bil', 'tak'], ros: ['ris', 'sol'], tak: ['mat', 'bok'], bil: ['bok', 'sil'], mus: ['hus', 'mat'] },
  RUNMENING: ['ulf ristar runor', 'nils har ost', 'olof har korn', 'tor fiskar torsk', 'sif bor i skara'],
  GARD_DELAR: ['eldstad', 'bås för djuren', 'dörr', 'sovbänk'],
  JARN_SANT: [
    ['Människor och djur bodde under samma tak.', true, 'tak'], ['Elden i långhuset gav ljus och värme.', true, 'varme'], ['Smeden gjorde knivar och yxor av järn.', true, 'smed'], ['På gården odlade man korn.', true, 'odla'], ['Runor ristades i trä, ben och sten.', true, 'runor'],
    ['Djuren bodde i ett zoo bredvid gården.', false, 'tak'], ['Långhuset värmdes med element på väggen.', false, 'varme'], ['Bönderna på järnåldern odlade potatis.', false, 'odla'], ['Runor skrevs med blyertspenna i skrivböcker.', false, 'runor'], ['Järnåldern kom före stenåldern.', false, 'tid'],
  ],

  /* ---------------------------------------------------------------- G3-235 Vikingarna (sv-so-3-065) */
  // k: 0 västerut, 1 österut (seen from Norden)
  RESMAL: [
    { text: 'Island', k: 0, at: [-19, 64.9], l: [0, -1] }, { text: 'England', k: 0, at: [-1.2, 53], l: [0, 1] }, { text: 'Grönland', k: 0, at: [-45, 61], l: [0, -1] },
    { text: 'Holmgård', nu: 'Novgorod', k: 1, at: [31.3, 58.5], l: [1, 0] }, { text: 'Miklagård', nu: 'Istanbul', k: 1, at: [29, 41], l: [0, 1] }, { text: 'Kiev', k: 1, at: [30.5, 50.4], l: [1, 0] },
  ],
  FYND: [
    { l: { text: 'en liten våg och silvermynt', long: true }, r: { text: 'De handlade.' } },
    { l: { text: 'ett skepp i en grav', long: true }, r: { text: 'De byggde fina båtar.' } },
    { l: { text: 'en sten med runor', long: true }, r: { text: 'De kunde skriva.' } },
    { l: { text: 'tärningar och pjäser', long: true }, r: { text: 'De spelade spel.' } },
    { l: { text: 'skridskor av ben', long: true }, r: { text: 'De åkte på isen.' } },
  ],
  VIKING_SANT: [
    ['De flesta på vikingatiden var bönder.', true, 'bonde'], ['Vikingar seglade ända till Nordamerika.', true, 'amerika'], ['Kvinnor kunde bestämma på gården.', true, 'kvinna'], ['Folk möttes på tinget och bestämde lagar.', true, 'lag'], ['Vikingarna kammade håret med kammar av horn.', true, 'ren'],
    ['Vikingarna hade hjälmar med horn.', false, 'horn'], ['Alla vikingar var krigare.', false, 'bonde'], ['Vikingarna tvättade sig aldrig.', false, 'ren'], ['Kvinnor fick aldrig bestämma något.', false, 'kvinna'], ['Vikingarna hade inga lagar alls.', false, 'lag'],
  ],

  /* ---------------------------------------------------------------- G3-236 Nordiska och grekiska gudar (sv-so-3-066) */
  // one god per domain on a page: [domain, nordic, greek]
  GUDAR: [['åskan', 'Tor', 'Zeus'], ['kärleken', 'Freja', 'Afrodite'], ['visdomen', 'Oden', 'Athena'], ['skörden', 'Frej', 'Demeter'], ['havet', null, 'Poseidon']],
  GUD_NAMN: [{ text: 'Tor', k: 0 }, { text: 'Oden', k: 0 }, { text: 'Frej', k: 0 }, { text: 'Freja', k: 0 }, { text: 'Loke', k: 0 }, { text: 'Zeus', k: 1 }, { text: 'Poseidon', k: 1 }, { text: 'Athena', k: 1 }, { text: 'Afrodite', k: 1 }],
  GUD_COLS: ['nordisk', 'grekisk'],
  HAMMAREN: [
    ['Tor vaknar och hammaren är borta.', 'Jätten Trym har tagit den. Han vill gifta sig med Freja.', 'Freja säger nej, så Tor klär ut sig till brud.', 'Bruden äter en hel oxe på bröllopsfesten.', 'Trym tar fram hammaren, och Tor tar tillbaka den.'],
  ],
  // k: 0 Tor, 1 Zeus, 2 båda
  JAMFOR: [
    { text: 'har en hammare', k: 0 }, { text: 'åker i en vagn med två bockar', k: 0 }, { text: 'är son till Oden', k: 0 }, { text: 'finns i nordiska berättelser', k: 0 },
    { text: 'bor på berget Olympos', k: 1 }, { text: 'är bror till Poseidon', k: 1 }, { text: 'finns i grekiska berättelser', k: 1 }, { text: 'är kung över gudarna', k: 1 },
    { text: 'styr över åskan', k: 2 }, { text: 'är stark', k: 2 }, { text: 'är en gud som människor bad till förr', k: 2 },
  ],
  JAMFOR_COLS: ['Tor', 'Zeus', 'båda'],

  /* ---------------------------------------------------------------- G3-237 Samerna och Sápmi (sv-so-3-067) */
  SAPMI_LANDER: ['Sverige', 'Norge', 'Finland', 'Ryssland'],
  SAPMI_FRAGA: { q: 'I hur många länder ligger Sápmi?', opts: ['i ett land', 'i två länder', 'i fyra länder'], right: 2 },
  SAMER_ORD: [
    ['Samerna är ett ___ i Sverige.', 'urfolk'], ['Nåjden var en andlig ledare och slog på en ___.', 'trumma'], ['En helig plats i naturen kallas ___.', 'sejte'],
    ['Solen heter ___ på nordsamiska.', 'beaivi'], ['Den samiska sången heter ___.', 'jojk'], ['Den samiska dräkten heter ___.', 'kolt'],
  ],
  SAMER_EXTRA: ['gitarr'],
  SAMER_SANT: [
    ['Det finns flera samiska språk.', true, 'sprak'], ['Samernas nationaldag är den 6 februari.', true, 'dag'], ['Solen var viktig i den samiska religionen.', true, 'sol'], ['Samerna var i Sápmi långt innan gränserna fanns.', true, 'tid'], ['Samer har ett eget parlament, Sametinget.', true, 'ting'],
    ['Alla samer arbetar med renar.', false, 'arbete'], ['Alla samer talar exakt samma språk.', false, 'sprak'], ['Samerna kom till Sverige för hundra år sedan.', false, 'tid'], ['Den samiska religionen handlade inte om naturen.', false, 'sol'], ['Samerna har ingen egen flagga.', false, 'flagga'],
  ],

  /* ---------------------------------------------------------------- G3-238 Samhällets hjälp (sv-so-3-068) */
  HJALP: [
    { namn: 'vårdcentralen', f: P('occupations/doctor'), sit: ['Du har haft ont i örat i tre dagar.', 'Mamma har hostat i flera veckor.'] },
    { namn: 'ambulansen', f: P('vehicles/ambulance'), sit: ['En man har svimmat och vaknar inte.', 'En kvinna får plötsligt svårt att andas.'] },
    { namn: 'räddningstjänsten', f: P('vehicles/fire_truck'), sit: ['Det brinner i en lägenhet.', 'Det brinner i skogen.'] },
    { namn: 'polisen', f: P('occupations/police_officer'), sit: ['Någon har stulit din cykel.', 'En bilist kör alldeles för fort genom byn.'] },
    { namn: 'skolan', f: P('occupations/teacher'), sit: ['Alla barn ska lära sig läsa och räkna.', 'Barn ska få undervisning i matte och historia.'] },
    { namn: 'biblioteket', f: A('buecherei'), sit: ['Du vill låna en bok hem i två veckor.', 'Lina vill låna sagor på arabiska.'] },
  ],
  SKATT_FRAGA: { q: 'Hur betalas det mesta av skolan, sjukvården och polisen?', opts: ['med skatt', 'med biljetter', 'med lotter'], right: 0 },
  UTAN: [
    ['Tänk om räddningstjänsten inte fanns. Vad skulle hända?', 'Ingen skulle komma och släcka när det brinner, och elden skulle sprida sig.'],
    ['Tänk om skolan inte fanns. Vad skulle hända?', 'Många barn skulle inte lära sig läsa, skriva och räkna.'],
    ['Tänk om vården inte fanns. Vad skulle hända?', 'De som är sjuka eller skadade skulle inte få hjälp att bli friska.'],
    ['Tänk om biblioteket inte fanns. Vad skulle hända?', 'De som inte har råd att köpa böcker skulle ha svårt att få tag i dem.'],
  ],
  SAMHALLE_SANT: [
    ['Skolan är gratis för alla barn i Sverige.', true, 'skola'], ['Den som får lön betalar skatt.', true, 'skatt'], ['Regionen har ansvar för sjukvården.', true, 'region'], ['Räddningstjänsten hjälper också till vid trafikolyckor.', true, 'brand'], ['Det är gratis att låna böcker på biblioteket.', true, 'bok'],
    ['Man måste betala polisen innan de hjälper till.', false, 'polis'], ['Bara vuxna får låna böcker på biblioteket.', false, 'bok'], ['Räddningstjänsten arbetar bara på dagen.', false, 'brand'], ['Vårdcentralen är bara till för gamla människor.', false, 'vard'], ['All skatt går till kungen.', false, 'skatt'],
  ],

  /* ---------------------------------------------------------------- G3-239 Människor flyttar (sv-so-3-074) */
  // sk: the reason; ut: true = to another country
  ORSAKER: ['arbete', 'kärlek', 'studier', 'krig', 'naturkatastrof'],
  FLYTT: [
    { text: 'Elins mamma får ett nytt jobb. Familjen flyttar från Arvika till Göteborg.', sk: 'arbete', ut: false }, { text: 'Mareks pappa får jobb som snickare. Familjen flyttar från Polen till Sverige.', sk: 'arbete', ut: true },
    { text: 'Johan i Luleå blir kär i Maria i Spanien. Han flyttar till henne.', sk: 'kärlek', ut: true }, { text: 'Karin i Umeå gifter sig med Per i Kalmar. Hon flyttar dit.', sk: 'kärlek', ut: false },
    { text: 'Sara ska bli läkare. Hon flyttar från Kiruna till universitetet i Lund.', sk: 'studier', ut: false }, { text: 'Amir i Malmö ska gå på universitetet i Oslo. Han flyttar till Norge.', sk: 'studier', ut: true },
    { text: 'Soldater skjuter i Olenas stad. Hon och mamma flyr från Ukraina till Sverige.', sk: 'krig', ut: true }, { text: 'Bomber faller över Samirs by i Syrien. Familjen flyr till Tyskland.', sk: 'krig', ut: true },
    { text: 'En jordbävning förstör Keis hus. Familjen flyttar till en annan stad i Japan.', sk: 'naturkatastrof', ut: false }, { text: 'En översvämning förstör Joys hus. Familjen flyttar till en annan by i Kenya.', sk: 'naturkatastrof', ut: false },
  ],
  FLYTT_COLS: ['inom landet', 'till ett annat land'],

  /* ---------------------------------------------------------------- G3-240 Var bor människorna? (sv-so-3-075) */
  // g: 3 more than 300 000, 2 100 000-300 000, 1 under 100 000 (kommun, SCB); d: where the letter or the name stands
  STADER: [
    { text: 'Stockholm', at: [18.07, 59.33], g: 3, d: [1, 0.5] }, { text: 'Göteborg', at: [12.0, 57.7], g: 3, d: [-1, 0] }, { text: 'Malmö', at: [13.05, 55.62], g: 3, d: [1, 0.55] },
    { text: 'Uppsala', at: [17.6, 59.95], g: 2, d: [-1, -0.4] }, { text: 'Umeå', at: [20.2, 63.85], g: 2, d: [-1, 0] }, { text: 'Kiruna', at: [20.2, 67.86], g: 1, d: [-1, 0] },
  ],
  GER: [
    { l: { text: 'åker', f: A('getreide-reif') }, r: { text: 'säd och mat' } }, { l: { text: 'hav', f: A('hav') }, r: { text: 'hamnar och fiske' } }, { l: { text: 'fjäll', f: P('camping/mountain') }, r: { text: 'renbete och skidåkning' } },
    { l: { text: 'älv', f: P('camping/river') }, r: { text: 'el från vattenkraft' } }, { l: { text: 'skog', f: P('camping/forest') }, r: { text: 'trä och papper' } },
  ],
  BO_FRAGOR: [
    { q: 'Var i Sverige bor det flest människor?', opts: ['i söder', 'i norr', 'i fjällen'], right: 0 },
    { q: 'Vilken stad på kartan har färst invånare?', opts: ['Kiruna', 'Malmö', 'Stockholm'], right: 0 },
    { q: 'Vad har de tre största städerna på kartan nära till?', opts: ['havet', 'fjällen', 'gränsen till Norge'], right: 0 },
  ],
  // k: 0 många bor här, 1 få bor här
  BO_PLATSER: [
    { text: 'runt Stockholm', k: 0 }, { text: 'vid kusten nära Göteborg', k: 0 }, { text: 'i sydvästra Skåne', k: 0 }, { text: 'nära Uppsala', k: 0 },
    { text: 'uppe i fjällen', k: 1 }, { text: 'i skogarna långt från Umeå', k: 1 }, { text: 'långt in i landet i norr', k: 1 }, { text: 'längs gränsen mot Norge i norr', k: 1 },
  ],
  BO_COLS: ['många bor här', 'få bor här'],
  BO_SANT: [
    ['Många städer ligger vid vatten.', true, 'vatten'], ['Där det finns jobb flyttar det ofta in människor.', true, 'jobb'], ['Det är lättare att odla i Skåne än i fjällen.', true, 'odla'], ['Vintern är längre i Kiruna än i Malmö.', true, 'vinter'], ['Stockholm är Sveriges största stad.', true, 'stor'],
    ['Lika många människor bor överallt i Sverige.', false, 'jamnt'], ['Ingen kan bo i norra Sverige.', false, 'norr'], ['Fjällen har bäst mark för att odla vete.', false, 'odla'], ['Kiruna är Sveriges största stad.', false, 'stor'], ['Städer byggs alltid långt från vatten.', false, 'vatten'],
  ],

  /* ---------------------------------------------------------------- G3-241 Nyheter (sv-so-3-076) */
  NYHETER: [
    { rubrik: 'Trean sålde bullar', text: 'I fredags sålde klass 3B saft och bullar på Björkskolans skolgård. De fick in 900 kronor. Pengarna ska räcka till nya bollar, eftersom de gamla är trasiga.',
      vem: 'klass 3B', vad: 'sålde saft och bullar', var: 'på Björkskolans skolgård', nar: 'i fredags', varfor: 'för att köpa nya bollar', fel: { vem: ['klass 1A', 'alla föräldrar'], vad: ['spelade match', 'städade skolan'], var: ['på torget', 'i simhallen'], nar: ['i måndags', 'förra året'] } },
    { rubrik: 'Holkar åt fåglarna', text: 'I tisdags satte klass 3A upp tio fågelholkar i skogen bakom Åskolan. De ville hjälpa fåglarna, eftersom många gamla träd har huggits ner.',
      vem: 'klass 3A', vad: 'satte upp fågelholkar', var: 'i skogen bakom Åskolan', nar: 'i tisdags', varfor: 'för att hjälpa fåglarna', fel: { vem: ['klass 5C', 'rektorn'], vad: ['plockade svamp', 'högg ner träd'], var: ['på stranden', 'i matsalen'], nar: ['i lördags', 'i somras'] } },
    { rubrik: 'Författare på besök', text: 'I torsdags läste författaren Eva Ek ur sin nya bok på biblioteket i Vallby. Sextio barn lyssnade. Biblioteket bjöd in henne för att fler barn ska vilja läsa.',
      vem: 'författaren Eva Ek', vad: 'läste ur sin nya bok', var: 'på biblioteket i Vallby', nar: 'i torsdags', varfor: 'för att fler barn ska vilja läsa', fel: { vem: ['sångaren Bo Ek', 'en polis'], vad: ['sjöng en sång', 'målade en tavla'], var: ['på badhuset', 'i kyrkan'], nar: ['i söndags', 'i morse'] } },
    { rubrik: 'Ny cykelväg klar', text: 'I måndags öppnade kommunen en ny cykelväg till Sjöskolan. Vägen byggdes för att barnen ska kunna cykla säkert till skolan.',
      vem: 'kommunen', vemOk: ' (barnen på Sjöskolan är också rätt)', vad: 'öppnade en ny cykelväg', var: 'vid Sjöskolan', nar: 'i måndags', varfor: 'för att barnen ska kunna cykla säkert', fel: { vem: ['klass 3B', 'en bonde'], vad: ['stängde en skola', 'byggde en lekpark'], var: ['vid flygplatsen', 'på en ö'], nar: ['i onsdags', 'i julas'] } },
  ],
  NYHET_FRAGOR: { vem: 'Vem eller vilka handlar nyheten om?', vad: 'Vad hände?', var: 'Var hände det?', nar: 'När hände det?', varfor: 'Varför?' },
  // k: 0 nyhet, 1 åsikt, 2 reklam
  NYHET_ART: [
    { text: 'I går öppnade en ny simhall i Lund.', k: 0 }, { text: 'Skolans kör sjöng på torget i lördags.', k: 0 }, { text: 'I morse stod tågen stilla i två timmar.', k: 0 }, { text: 'En älg sprang genom centrum i tisdags.', k: 0 },
    { text: 'Jag tycker att rasterna är för korta.', k: 1 }, { text: 'Katter är mycket bättre än hundar.', k: 1 }, { text: 'Det är tråkigt att bada när det regnar.', k: 1 }, { text: 'Skolmaten borde alltid vara pannkakor.', k: 1 },
    { text: 'Köp två glassar och betala för en!', k: 2 }, { text: 'Skynda till vår leksaksbutik i dag!', k: 2 }, { text: 'Prova Fruttis, sommarens godaste läsk!', k: 2 }, { text: 'Just nu: halva priset på alla cyklar!', k: 2 },
  ],
  NYHET_COLS: ['nyhet', 'åsikt', 'reklam'],

  /* ---------------------------------------------------------------- G3-734 Från jägare till bönder (sv-so-3-061) */
  // k: 0 jägare och samlare, 1 bönder
  LEVA: [
    { text: 'följer efter djuren', f: A('jagd'), k: 0 }, { text: 'samlar bär och nötter att leva av', f: A('blabarsris'), k: 0 }, { text: 'odlar säd', f: A('getreide-reif'), k: 1 }, { text: 'bor i långhus', f: A('langhaus'), k: 1 },
    { text: 'har får på gården', f: P('farm animals/sheep'), k: 1 }, { text: 'mjölkar kor', f: P('farm animals/cow'), k: 1 }, { text: 'flyttar lägret flera gånger om året', f: P('camping/campfire'), k: 0 }, { text: 'lever mest av jakt och fiske', f: P('camping/fish'), k: 0 },
  ],
  LEVA_MENING: [
    { text: 'De bor i tält eller små hyddor.', k: 0 }, { text: 'De flyttar dit djuren går.', k: 0 }, { text: 'All mat kommer från den vilda naturen.', k: 0 }, { text: 'De äger få saker, för allt ska bäras.', k: 0 },
    { text: 'De bor kvar på samma plats.', k: 1 }, { text: 'De hugger ner skog för att få åkrar.', k: 1 }, { text: 'De har kor, får och getter.', k: 1 }, { text: 'De sparar säd till vintern.', k: 1 },
  ],
  LEVA_COLS: ['jägare och samlare', 'bönder'],
  BONDE_ORDNING: [{ text: 'De jagar och flyttar.', f: A('jagd') }, { text: 'De börjar så frön.', f: A('ackerbau') }, { text: 'De bor kvar i ett hus.', f: A('langhaus') }],
  BONDE_ORD: [
    ['På våren sådde bönderna ___.', 'korn'], ['Korna gav kött att äta och ___ att dricka.', 'mjölk'], ['Av fårens ___ gjorde de varma kläder.', 'skinn'], ['De formade krukor av ___.', 'lera'], ['Yxans blad var gjort av slipad ___.', 'sten'],
  ],
  BONDE_EXTRA: ['plast'],
  BONDE_SANT: [
    ['En del bönder jagade och fiskade också.', true, 'jakt'], ['De första bönderna i Norden levde för ungefär 6 000 år sedan.', true, 'tid'], ['Kunskapen om att odla kom söderifrån.', true, 'kunskap'], ['Bönderna röjde skog för att få åkrar.', true, 'skog'], ['Det var hårt arbete att odla.', true, 'arbete'],
    ['Alla blev bönder på en enda dag.', false, 'dag'], ['Stenålderns bönder hade verktyg av järn.', false, 'jarn'], ['Stenålderns bönder körde traktor.', false, 'arbete'], ['Bönderna slutade helt att jaga och fiska.', false, 'jakt'], ['De första bönderna i Norden odlade bananer.', false, 'kunskap'],
  ],

  /* ---------------------------------------------------------------- G2-686 Ring 112 (sv-so-3-069) */
  // k: 0 112, 1 114 14, 2 1177
  LARM: [
    { text: 'Det brinner i ett hus.', k: 0 }, { text: 'Någon har ramlat och svarar inte.', k: 0 }, { text: 'Någon har mycket svårt att andas.', k: 0 }, { text: 'Någon har gått genom isen.', k: 0 },
    { text: 'Din cykel blev stulen i natt.', k: 1 }, { text: 'Någon klottrade på skolan i helgen.', k: 1 }, { text: 'Pappas plånbok blev stulen i går.', k: 1 },
    { text: 'Du har haft feber i tre dagar och vill ha råd.', k: 2 }, { text: 'Du har fått prickar på magen och vill fråga en sjuksköterska.', k: 2 }, { text: 'Du undrar vad som hjälper mot hosta.', k: 2 },
  ],
  LARM_COLS: ['112', '114 14', '1177'],
  SAMTAL: [
    { sit: 'Du är på fotbollsplanen vid Ekskolan. Din kompis Leo har ramlat från ett träd. Han svarar inte när du pratar med honom.', vad: 'Leo har ramlat från ett träd och svarar inte.', var: 'på fotbollsplanen vid Ekskolan', antal: 'en' },
    { sit: 'Du är hemma på Storgatan 5 i Mora. Det brinner i köket. Du och mormor har gått ut. Ingen är skadad.', vad: 'Det brinner i köket.', var: 'Storgatan 5 i Mora', antal: 'ingen' },
    { sit: 'Du är vid badplatsen i Solvik. Två cyklister har krockat hårt. Båda ligger kvar på marken och har ont.', vad: 'Två cyklister har krockat.', var: 'vid badplatsen i Solvik', antal: 'två' },
    { sit: 'Du är på lekplatsen på Björkvägen i Falun. En pappa får svårt att andas och håller sig för bröstet.', vad: 'En pappa har svårt att andas.', var: 'på lekplatsen på Björkvägen i Falun', antal: 'en' },
  ],
  FORSTA_HJALP: [
    { q: 'Du blöder näsblod. Vad gör du?', opts: ['Jag lutar mig framåt och nyper om näsan.', 'Jag lutar huvudet bakåt och blundar.', 'Jag lägger mig raklång på rygg i sängen.'], right: 0 },
    { q: 'Du bränner fingret på en kastrull. Vad gör du?', opts: ['Jag kyler med svalt vatten i 15 minuter.', 'Jag smörjer in fingret med smör.', 'Jag håller en isbit mot fingret i 15 minuter.'], right: 0 },
    { q: 'Du har skrapat knät och det är grus i såret. Vad gör du?', opts: ['Jag tvättar såret och sätter på plåster.', 'Jag sätter plåster ovanpå gruset.', 'Jag låter gruset sitta kvar till i morgon.'], right: 0 },
  ],

  /* ---------------------------------------------------------------- G3-607 Om det brinner (sv-so-3-070) */
  BRAND_FRAGOR: [
    { q: 'Brandvarnaren tjuter hemma. Vad gör du?', opts: ['Jag ropar till de andra och går ut.', 'Jag gömmer mig under sängen.', 'Jag letar efter mina leksaker.'], right: 0 },
    { q: 'Du är ute. Din surfplatta ligger kvar i huset som brinner. Vad gör du?', opts: ['Jag stannar ute.', 'Jag springer in och hämtar den.', 'Jag klättrar in genom fönstret.'], right: 0 },
  ],
  BRAND_STEG: ['Rädda: hjälp den som är i fara, om det går säkert.', 'Varna: ropa till alla att det brinner.', 'Larma: ring 112 när du är i säkerhet.', 'Släck: bara en vuxen, om elden är liten.'],
  BRAND_SANT: [
    ['Rök är farlig att andas in.', true, 'rok'], ['Brandvarnaren behöver testas ofta.', true, 'varnare'], ['Alla hemma ska veta var ni samlas ute.', true, 'samling'], ['Finns det rök i rummet kryper du nära golvet.', true, 'krypa'], ['Det är bra att öva utrymning hemma.', true, 'ova'],
    ['Man ska ta hissen när det brinner.', false, 'hiss'], ['En brandvarnare fungerar utan batteri och ström.', false, 'varnare'], ['Man ska gömma sig i en garderob när det brinner.', false, 'gom'], ['Rök är lika ofarlig som vanlig luft.', false, 'rok'], ['Man får gå in igen medan det brinner.', false, 'in'],
  ],

  /* ---------------------------------------------------------------- G3-882 Trygg på nätet (sv-so-3-071) */
  NAT: [
    ['Du säger till en vuxen när någon är elak på nätet.', true, 'vuxen'], ['Du frågar kompisen innan du skickar en bild på hen.', true, 'bild'], ['Du skriver ”Bra spelat!” till en lagkamrat.', true, 'ord'], ['Du använder ett påhittat namn i spelet.', true, 'namn'], ['Du blockerar någon som skriver dumma saker.', true, 'blockera'], ['Du håller ditt lösenord hemligt för kompisarna.', true, 'losen'],
    ['Du ger ditt lösenord till en kompis i klassen.', false, 'losen'], ['Du skickar en bild på en kompis utan att fråga.', false, 'bild'], ['Du skriver ”Du är ful” i chatten.', false, 'ord'], ['Du berättar var du bor för någon du inte känner.', false, 'adress'], ['Du träffar ensam någon som du bara känner från ett spel.', false, 'traff'], ['Du loggar in på en kompis konto i smyg.', false, 'konto'],
  ],
  NAT_ORD: [
    ['Ett lösenord ska vara ___.', 'hemligt', 'losen'], ['Fråga först innan du skickar en ___ på någon.', 'bild', 'bild'], ['Känns något fel? Berätta för en ___ du litar på.', 'vuxen', 'vuxen'], ['Skriv ___ ord till andra i chatten.', 'snälla', 'ord'], ['Du kan ringa ___ på 116 111 om du vill prata.', 'Bris', 'bris'],
  ],
  NAT_EXTRA: ['elaka'],
  NAT_FRAGA: { q: 'Någon skriver elaka saker till dig. Vem berättar du för?', opts: ['en vuxen jag litar på', 'ingen alls', 'bara den som skrev'], right: 0 },

  /* ---------------------------------------------------------------- G3-468 Kan man lita på det? (sv-so-3-072) */
  KALLOR: [
    { djur: 'igelkotten', f: P('forest creatures/hedgehog'), bok: 'Igelkotten är ett däggdjur. Den äter insekter, maskar och sniglar. På vintern ligger den i dvala.', reklam: 'Köp igelkotten Igge, världens gosigaste mjukdjur! Bara 99 kronor i dag!', inlagg: 'Igelkottar kan bli 200 år gamla, det är helt säkert!!' },
    { djur: 'ugglan', f: P('forest creatures/owl'), bok: 'Ugglan är en fågel. De flesta ugglor jagar på natten. De äter möss och sorkar.', reklam: 'Gör ditt rum mysigt med ugglelampan Ulla! Nu halva priset!', inlagg: 'Ugglor kan se rakt genom väggar, jag lovar!!' },
    { djur: 'sälen', f: P('ocean life/seal'), bok: 'Sälen är ett däggdjur. Den äter mest fisk. Den måste komma upp till ytan för att andas.', reklam: 'Badsälen Sälle flyter i badkaret! Skynda dig och köp en i dag!', inlagg: 'Sälar kan leva på bara sand, det har min kusin sett!!' },
  ],
  KALLA_NAMN: { bok: 'Stora djurboken, en uppslagsbok', reklam: 'Leksaksbutiken Lekis', inlagg: 'användaren ”Coolkatt99” på nätet' },
  KALLA_COLS: ['uppslagsbok', 'reklam', 'okänd person'],
  VARFOR_COLS: ['lära ut fakta', 'sälja något', 'vet inte säkert'],
  KALL_SANT: [
    ['Reklam vill få dig att köpa något.', true, 'reklam'], ['Det är bra att kolla samma sak på flera ställen.', true, 'flera'], ['En bild på nätet kan vara ändrad.', true, 'bild'], ['En åsikt är vad någon tycker.', true, 'asikt'], ['Det är bra att veta vem som har skrivit en text.', true, 'vem'],
    ['Allt som står på nätet är sant.', false, 'nat'], ['Den som skriver flest utropstecken har alltid rätt.', false, 'utrop'], ['Reklam berättar alltid allt om en sak.', false, 'reklam'], ['En åsikt är samma sak som ett faktum.', false, 'asikt'], ['En bild på nätet är alltid äkta.', false, 'bild'],
  ],

  /* ---------------------------------------------------------------- G3-731 Cykla säkert (sv-so-3-079) */
  CYKEL_DELAR: ['ringklocka', 'broms', 'lampa fram', 'lampa bak', 'reflex i hjulet'],
  CYKEL_SAK: [
    ['Du stannar och tittar åt båda hållen innan du korsar vägen.', true, 'korsa'], ['Du ser dig om över axeln innan du svänger.', true, 'axel'], ['Du har lampor på cykeln när det är mörkt.', true, 'lampa'], ['Du pumpar däcken och testar bromsarna.', true, 'broms'], ['Du leder cykeln över övergångsstället.', true, 'leda'],
    ['Du cyklar mot rött ljus.', false, 'rott'], ['Du har mobilen i handen medan du cyklar.', false, 'mobil'], ['Du cyklar med hög musik i öronen.', false, 'musik'], ['Du svänger utan att titta bakåt.', false, 'axel'], ['Du cyklar utan ljus i mörkret.', false, 'lampa'],
  ],
  CYKEL_SANT: [
    ['Barn under 15 år ska ha hjälm när de cyklar.', true, 'hjalm'], ['I mörker ska cykeln ha röd lampa bak.', true, 'bak'], ['Cykeln släpper inte ut några avgaser.', true, 'miljo'], ['En cykel ska ha broms och ringklocka.', true, 'broms'], ['Reflexen fram på cykeln är vit.', true, 'fram'],
    ['Lampan bak på cykeln ska vara blå.', false, 'bak'], ['Bara vuxna måste ha cykelhjälm.', false, 'hjalm'], ['En cykel behöver bensin.', false, 'miljo'], ['Det räcker med ringklocka, broms behövs inte.', false, 'broms'], ['Reflexer syns bara när det är sol.', false, 'fram'],
  ],
  CYKEL_TECKEN: [
    { q: 'Du ska svänga åt vänster. Vilket tecken ger du?', opts: ['Jag sträcker ut vänster arm.', 'Jag sträcker ut höger arm.', 'Jag sträcker upp båda armarna.'], right: 0 },
    { q: 'Du ska svänga åt höger. Vilket tecken ger du?', opts: ['Jag sträcker ut höger arm.', 'Jag sträcker ut vänster arm.', 'Jag sträcker upp båda armarna.'], right: 0 },
  ],
};
