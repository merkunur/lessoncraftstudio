'use strict';
/**
 * Finnish: the lists of the picture-word rule (scripts/sub-plans/picture-words.js, 2026-12-24). A script of a week
 * lesson names only things its page shows. A Finnish noun of the picture library found in a script is allowed without
 * the page when it is one of these (write every word here in its basic form, the nominative singular):
 *   direction  a library word that is also a word of the directions (what to draw, where to write, people, actions)
 *   generic    a thing of the classroom or the body, with the reason
 *   examples   point id → word → reason: the example words of a point's rule, said or written on the board
 *   drawn      worksheet type → the things the type draws itself (not library pictures), read from its pages
 *   homographs forms that are mostly not the picture ("kuusi" = six, "viittaa" = raises a hand)
 * The Finnish team fills `examples` and `drawn` while it writes the scripts. Never widen `direction` to silence a
 * finding about a picture.
 *
 * FINNISH INFLECTS: the library knows "omena" and "omenat", a script says "omenaa", "omenan", "omenoita". `inflect`
 * makes the case forms from the two forms of the library: the weak stem is the plural without its t (kuppi, kupit → kupi-n,
 * kupi-ssa), the strong stem is the singular. It makes some forms that no Finn says; they never stand in a script, so
 * they do no harm. Not found: a possessive suffix ("omenasi"), a clitic ("omenakin") and a compound the library lacks.
 */
const generic = (list) => Object.fromEntries(list.map((w) => [w, 'the classroom or the body']));

/** the case forms of a noun from its two library forms (both lowercased) → [] of further forms */
function inflect(sg, pl) {
  if (!sg || !pl || !/t$/.test(pl) || sg === pl) return [];
  const out = new Set();
  const add = (stem, ends) => { for (const e of ends) out.add(stem + e); };
  const weak = pl.slice(0, -1);
  const last = sg.slice(-1), v = weak.slice(-1);
  add(weak, ['n', 'ssa', 'ssä', 'sta', 'stä', 'lla', 'llä', 'lta', 'ltä', 'lle', 'ksi', 'tta', 'ttä', 'ineen']);
  if (/[aeiouyäö]$/.test(sg)) {
    if (/nen$/.test(sg)) {                                         // hevonen, hevoset
      const s = weak.slice(0, -1);
      add(s, ['ta', 'tä', 'ena', 'enä', 'een', 'ia', 'iä', 'ina', 'inä', 'ten', 'ien', 'iin', 'issa', 'issä', 'ista', 'istä', 'illa', 'illä', 'ilta', 'iltä', 'ille', 'iksi']);
    } else if (last === 'e') {                                      // herne, herneet
      const s = weak.slice(0, -1);
      add(sg, ['tta', 'ttä']); add(weak, ['seen', 'na', 'nä']);
      add(s, ['ita', 'itä', 'iden', 'itten', 'isiin', 'issa', 'issä', 'ista', 'istä', 'illa', 'illä', 'ilta', 'iltä', 'ille', 'iksi', 'ina', 'inä']);
    } else {
      add(sg, ['a', 'ä', 'ta', 'tä', 'na', 'nä', last + 'n', 'h' + last + 'n']);
      const many = (s, w) => { add(s, ['ja', 'jä', 'ita', 'itä', 'jen', 'iden', 'ihin', 'ina', 'inä']); add(w, ['issa', 'issä', 'ista', 'istä', 'illa', 'illä', 'ilta', 'iltä', 'ille', 'iksi']); };
      const s = sg.slice(0, -1), w = weak.slice(0, -1);
      if (/[oöuy]/.test(last)) many(sg, weak);                      // talo, talot
      if (last === 'a') { many(s + 'o', w + 'o'); add(s, ['ia', 'ien', 'iin', 'ina']); add(w, ['issa', 'ista', 'illa', 'ilta', 'ille', 'iksi']); }
      if (last === 'ä') { many(s + 'ö', w + 'ö'); add(s, ['iä', 'ien', 'iin', 'inä']); add(w, ['issä', 'istä', 'illä', 'iltä', 'ille', 'iksi']); }
      if (last === 'i' && v === 'i') { many(s + 'e', w + 'e'); add(s, ['ien']); }                       // kuppi, kupit
      if (last === 'i' && v === 'e') {                                                                   // kivi, kivet; käsi, kädet; lumi
        const strong = /si$/.test(sg) ? sg.slice(0, -2) + (/nsi$/.test(sg) ? 't' : 't') : s;             // käsi → kät-, kansi → kant-
        const cons = s.replace(/(.)$/, (m) => (m === 'm' ? 'n' : m === 'v' ? 'v' : m));                  // lumi → lun-ta, veri → ver-ta
        add(s, ['iä', 'ia', 'ien', 'iin', 'inä', 'ina']); add(strong, ['een', 'enä', 'ena', 'tä', 'ta']); add(cons, ['ta', 'tä']); add(sg, ['ä', 'a']);
        add(w, ['issa', 'issä', 'ista', 'istä', 'illa', 'illä', 'ilta', 'iltä', 'ille', 'iksi']);
        if (/si$/.test(sg)) add(sg.slice(0, -2), ['ttä', 'tta']);
      }
    }
  } else {                                                          // porras, portaat; kananmunakas; avain, avaimet; kynnys, kynnykset
    add(sg, ['ta', 'tä']); add(weak, ['en', 'seen', 'na', 'nä']);
    const s = weak.slice(0, -1);
    add(s, ['ia', 'iä', 'ita', 'itä', 'ien', 'iden', 'iin', 'isiin', 'issa', 'issä', 'ista', 'istä', 'illa', 'illä', 'ilta', 'iltä', 'ille', 'iksi', 'ina', 'inä']);
  }
  out.delete(sg); out.delete(pl);
  return [...out];
}

module.exports = {
  letter: '[a-zäöåéšž]',
  letters: 'a-zäöåéšž',
  inflect,
  generic: generic(['taulu', 'liitutaulu', 'paperi', 'arkki', 'kynä', 'lyijykynä', 'värikynä', 'väriliitu', 'liitu', 'tussi', 'kumi', 'pyyhekumi', 'kirja', 'vihko', 'tuoli', 'pulpetti', 'pöytä', 'ovi', 'ikkuna', 'kello', 'kalenteri',
    'viivain', 'viivoitin', 'sakset', 'liima', 'kirjahylly', 'reppu', 'koulureppu', 'penaali', 'käsi', 'sormi', 'peukalo', 'suu', 'huuli', 'hammas', 'kieli', 'silmä', 'korva', 'nenä', 'leuka', 'käsivarsi', 'polvi', 'pää', 'keho', 'jalka',
    'palikka', 'rakennuspalikka']),
  direction: new Set(['ympyrä', 'puoliympyrä', 'neliö', 'vinoneliö', 'suorakulmio', 'kolmio', 'suunnikas', 'puolisuunnikas', 'viisikulmio', 'kuusikulmio', 'seitsenkulmio', 'kahdeksankulmio', 'kuutio', 'sylinteri', 'pyramidi', 'kartio',
    'suorakulmainen särmiö', 'pallo', 'laatikko', 'kortti', 'kortit', 'merkki', 'risti', 'palapeli', 'noppa', 'domino', 'polku', 'portaat', 'hylly', 'vaaka', 'lämpömittari', 'peili', 'avain', 'kompassi', 'kartta', 'lippu', 'juna', 'talo', 'puu',
    'kasvi', 'lehti', 'kivi', 'vesi', 'jää', 'maa', 'valo', 'ruoka', 'lahja', 'tähti', 'sydän', 'luu', 'kasvot', 'hiukset', 'perhe', 'vauva', 'poika', 'tyttö', 'lapsi', 'sisko', 'veli', 'äiti', 'isä', 'isoäiti', 'isoisä', 'opettaja', 'oppilas',
    // library entries that are verbs of the directions or months, seasons and feasts
    'lukea', 'juoda', 'syödä', 'hypätä', 'juosta', 'istua', 'kävellä', 'nukkua', 'seistä', 'leikkiä', 'laulaminen', 'mars', 'syksy', 'joulu', 'pääsiäinen']),
  // kuulla = to hear (kuu), kokeilla = to try, kokeissa = in experiments (kokki), haista = smell! (hai), viittaa = raises a hand (viitta),
  // kannusta = encourage! (kannu), valaista = to light (valas), kuutta/kuuteen = six, aitoja = genuine (aita), keinua = to swing
  // keksiä = to make up, etsivät = who look for, voin = I can, joista = of which (joki), satojen = of the hundreds (sato), lasta = the child
  homographs: new Set(['kuusi', 'keksi', 'keksiä', 'kirjoita', 'etsivät', 'liimaa', 'voi', 'voin', 'voit', 'voita', 'joissa', 'joista', 'joilla', 'joille', 'joihin', 'joiden', 'joiksi', 'joina', 'satoja', 'satojen', 'satoihin', 'sadoissa', 'sadoista',
    'lasta', 'hain', 'laskin', 'luistin', 'päällä', 'päälle', 'päältä', 'päässä', 'päästä', 'vuorella',
    'kuulla', 'kuutta', 'kuuteen', 'kuutena', 'kokeilla', 'kokeissa', 'kokeista', 'kokeille', 'kokeilta', 'kokeiksi', 'haista', 'viittaa', 'kannusta', 'valaista', 'aitoja', 'aitojen', 'keinua']),
  examples: { // (fi-units-lit-3) words the teacher says, shows or writes on the board, never a picture of the page
    '1:unscramble-sentence': {"koira":"said by the teacher as an example"},
    '2:describe-precisely-with-adjectives': {"tyyny":"said by the teacher as an example","tyynyllä":"said by the teacher as an example","tyynystä":"said by the teacher as an example"},
    '2:pronouns': {"pilviä":"said by the teacher as an example"},
    '2:vowel-harmony': {"hattu":"said by the teacher as an example","hatussa":"said by the teacher as an example"},
    '3:abc-order-third-letter': {"keinu":"said by the teacher as an example","kettu":"said by the teacher as an example"},
    '3:chapters-scenes-stanzas': {"säkeistä":"said by the teacher as an example"},
    '3:check-a-claim': {"keinuja":"said by the teacher as an example","keinut":"said by the teacher as an example"},
    '3:commas-in-lists': {"juustoa":"said by the teacher as an example","leipää":"said by the teacher as an example"},
    '3:common-and-proper-nouns': {"hevonen":"said by the teacher as an example","hevosen":"said by the teacher as an example","kirjailija":"said by the teacher as an example"},
    '3:compound-nouns-and-linking-letters': {"koira":"said by the teacher as an example","lastenvaunut":"said by the teacher as an example","vaunut":"said by the teacher as an example"},
    '3:describe-an-object': {"pipoa":"said by the teacher as an example"},
    '3:dialogue-and-description': {"lätäkköä":"said by the teacher as an example"},
    '3:double-consonant-before-ending': {"lammas":"said by the teacher as an example","lampaan":"said by the teacher as an example","mökin":"said by the teacher as an example","mökki":"said by the teacher as an example","rannalla":"said by the teacher as an example","siili":"said by the teacher as an example"},
    '3:joining-words': {"lasi":"said by the teacher as an example"},
    '3:kinds-of-traditional-tales': {"karhu":"said by the teacher as an example","linnuksi":"said by the teacher as an example","sormus":"said by the teacher as an example"},
    '3:maps-diagrams-photos': {"banaanin":"said by the teacher as an example","omenan":"said by the teacher as an example"},
    '3:noun-four-forms': {"hiiren":"said by the teacher as an example","hiiri":"said by the teacher as an example"},
    '3:numerals': {"lamput":"said by the teacher as an example"},
    '3:parts-of-speech': {"simpukkaa":"said by the teacher as an example"},
    '3:root-words-in-context': {"sade":"said by the teacher as an example","sateenvarjon":"said by the teacher as an example"},
    '3:story-endings': {"lautaset":"said by the teacher as an example"},
    '3:story-evidence': {"sateenvarjoa":"said by the teacher as an example"},
    '3:story-opening': {"lompakon":"said by the teacher as an example"},
    '3:superordinate-words': {"kamera":"said by the teacher as an example","puhelin":"said by the teacher as an example"},
    '3:transform-a-text': {"kissa":"said by the teacher as an example"},
    '3:wordplay': {"kilvessä":"said by the teacher as an example"},
    '3:write-a-report': {"mehua":"said by the teacher as an example"},
   // (fi-units-world-k) words the teacher says, shows or writes on the board, never a picture of the page
    'K:animal-food': {"lehmä":"said by the teacher as an example or played, never looked for on the page","orava":"said by the teacher as an example or played, never looked for on the page"},
    'K:animal-groups-homes': {"hirvi":"said by the teacher as an example or played, never looked for on the page","kettu":"said by the teacher as an example or played, never looked for on the page","korissa":"said by the teacher as an example or played, never looked for on the page","maanviljelijä":"said by the teacher as an example or played, never looked for on the page","metsässä":"a place or thing the child imagines or plays, never looked for on the page","susi":"said by the teacher as an example or played, never looked for on the page","aasi":"said by the teacher as an example or played, never looked for on the page","kalkkuna":"said by the teacher as an example or played, never looked for on the page","pöllö":"said by the teacher as an example or played, never looked for on the page","marsu":"said by the teacher as an example or played, never looked for on the page","kanarialintu":"said by the teacher as an example or played, never looked for on the page"},
    'K:animals-prepare-for-winter': {"karhu":"said by the teacher as an example or played, never looked for on the page","joutsen":"said by the teacher as an example or played, never looked for on the page","varis":"said by the teacher as an example or played, never looked for on the page"},
    'K:community-helpers': {"bussia":"a place or thing the child imagines or plays, never looked for on the page"},
    'K:food-from-around-the-world': {"keittoa":"a place or thing the child imagines or plays, never looked for on the page","leipää":"a place or thing the child imagines or plays, never looked for on the page"},
    'K:from-the-farm-not-the-factory': {"auto":"a place or thing the child imagines or plays, never looked for on the page"},
    'K:garden-minibeasts': {"muurahaisia":"said by the teacher as an example or played, never looked for on the page"},
    'K:harvest-festival': {"keittiöön":"a place or thing the child imagines or plays, never looked for on the page","sipuli":"said by the teacher as an example or played, never looked for on the page","tammenterho":"said by the teacher as an example or played, never looked for on the page","nauris":"said by the teacher as an example or played, never looked for on the page","pihlajanmarja":"said by the teacher as an example or played, never looked for on the page"},
    'K:hot-cold-places': {"varpaita":"said by the teacher as an example or played, never looked for on the page"},
    'K:invent-a-game': {"huivi":"a thing of the room that the teacher shows or speaks about","matolla":"a thing of the room that the teacher shows or speaks about"},
    'K:joints-where-i-bend': {"robotit":"a thing of the room that the teacher shows or speaks about","robotti":"a thing of the room that the teacher shows or speaks about"},
    'K:kita-garden': {"aurinko":"a place or thing the child imagines or plays, never looked for on the page","kukka":"a place or thing the child imagines or plays, never looked for on the page"},
    'K:light-helps-us-see': {"kaappi":"a place or thing the child imagines or plays, never looked for on the page"},
    'K:making-a-new-friend': {"nuken":"a thing of the room that the teacher shows or speaks about"},
    'K:neighborhood-map': {"linnun":"a place or thing the child imagines or plays, never looked for on the page"},
    'K:our-place-long-ago': {"bussi":"said by the teacher as an example or played, never looked for on the page","hevonen":"said by the teacher as an example or played, never looked for on the page","metsä":"a place or thing the child imagines or plays, never looked for on the page","puhelin":"a thing of the room that the teacher shows or speaks about"},
    'K:our-tree-through-the-year': {"oksat":"said by the teacher as an example or played, never looked for on the page","oksia":"said by the teacher as an example or played, never looked for on the page"},
    'K:places-on-the-school-map': {"kengät":"a thing of the room that the teacher shows or speaks about"},
    'K:put-materials-back': {"pipo":"said by the teacher as an example or played, never looked for on the page"},
    'K:recycling': {"omenan":"said by the teacher as an example or played, never looked for on the page"},
    'K:school-helpers': {"keittiössä":"a place or thing the child imagines or plays, never looked for on the page"},
    'K:shared-meal': {"keitto":"a place or thing the child imagines or plays, never looked for on the page","lusikka":"said by the teacher as an example or played, never looked for on the page","maito":"a place or thing the child imagines or plays, never looked for on the page"},
    'K:transport-flying': {"lokki":"said by the teacher as an example or played, never looked for on the page","siili":"said by the teacher as an example or played, never looked for on the page","västäräkki":"said by the teacher as an example or played, never looked for on the page","juna":"said by the teacher as an example or played, never looked for on the page"},
    'K:weather-ready': {"housut":"said by the teacher as an example or played, never looked for on the page","kintaat":"said by the teacher as an example or played, never looked for on the page","saappaat":"said by the teacher as an example or played, never looked for on the page","takki":"said by the teacher as an example or played, never looked for on the page"},
    'K:what-things-are-for': {"hammasharja":"said by the teacher as an example or played, never looked for on the page","lusikka":"said by the teacher as an example or played, never looked for on the page","mikrofoni":"said by the teacher as an example or played, never looked for on the page"},
    'P:bird-table-count': {"matolle":"a thing of the room that the teacher shows or speaks about"},
    'P:birds-that-leave': {"joutsenia":"said by the teacher as an example or played, never looked for on the page","punatulkkuja":"said by the teacher as an example or played, never looked for on the page"},
    'P:boot-pairs': {"kinnas":"a thing of the room that the teacher shows or speaks about"},
    'P:fire-brigade-kit': {"kypärä":"said by the teacher as an example or played, never looked for on the page","takki":"said by the teacher as an example or played, never looked for on the page"},
    'P:flower-wreath-pattern': {"apila":"said by the teacher as an example or played, never looked for on the page","voikukka":"said by the teacher as an example or played, never looked for on the page"},
    'P:harvest-table-count': {"palikat":"a thing of the room that the teacher shows or speaks about","perunoita":"said by the teacher as an example or played, never looked for on the page"},
    'P:snow-tracks': {"karhu":"said by the teacher as an example or played, never looked for on the page","kynnet":"said by the teacher as an example or played, never looked for on the page","lintu":"said by the teacher as an example or played, never looked for on the page"},
   // (fi-units-lit-k) words the teacher says, shows or writes on the board, never a picture of the page
    'K:two-meanings': {"takin":"shown on a real coat","takissa":"said as an example","takki":"a real coat near the group","vuori":"said as an example","vuorta":"shown on a real coat"},
    'K:two-words-make-one': {"sukka":"said as an example, half of a compound"},
    'K:ask-for-help': {"poliisille":"said to the substitute only: who is told of violence"},
    'K:describe-and-say-more': {"keittiössä":"a riddle of the substitute, not on the sheet","keittoa":"a riddle of the substitute, not on the sheet"},
    'K:pre-writing-strokes': {"vuoren":"a place or thing the child imagines or plays, never looked for on the page","aaltoja":"a place or thing the child imagines or plays, never looked for on the page","palikat":"a thing of the room that the teacher shows or speaks about","muki":"a thing of the room that the teacher shows or speaks about","kotilon":"said as a comparison: a spiral turns like the shell"},
   // (fi-units-world-3) words the teacher says, shows or writes on the board, never a picture of the page
    '2:map-key-route': {"järvi":"written or drawn on the board by the teacher"},
    '2:natural-cultural-landscape': {"joki":"written or drawn on the board by the teacher"},
    '3:animal-welfare': {"sohvaan":"an example the teacher tells, never looked for on the page"},
    '3:balance-devices': {"palikat":"an example the teacher tells, never looked for on the page"},
    '3:budget': {"ilmapallot":"written or drawn on the board by the teacher","keksit":"written or drawn on the board by the teacher","mehu":"written or drawn on the board by the teacher"},
    '3:check-sources': {"pingviinit":"an example the teacher tells, never looked for on the page"},
    '3:civic-virtues': {"keksin":"an example the teacher tells, never looked for on the page"},
    '3:controlled-by-a-program': {"robotti":"said or acted out by the class before the sheet, never looked for on it"},
    '3:dutch-capitals-and-waters': {"aallot":"said or acted out by the class before the sheet, never looked for on it"},
    '3:energy-sources': {"pistorasiaan":"an example the teacher tells, never looked for on the page","pistorasiasta":"an example the teacher tells, never looked for on the page","tuulimylly":"said or acted out by the class before the sheet, never looked for on it"},
    '3:finnish-rocks': {"metsässä":"an example the teacher tells, never looked for on the page"},
    '3:food-waste': {"paketeissa":"an example the teacher tells, never looked for on the page","paketissa":"an example the teacher tells, never looked for on the page"},
    '3:forest-food-web': {"hiiri":"said or acted out by the class before the sheet, never looked for on it"},
    '3:ice-melts-first-people-north': {"ruoho":"said or acted out by the class before the sheet, never looked for on it"},
    '3:inventions': {"kansi":"an example the teacher tells, never looked for on the page"},
    '3:landmarks-nature-and-technique': {"saarilla":"an example the teacher tells, never looked for on the page"},
    '3:life-in-a-lake': {"simpukka":"said or acted out by the class before the sheet, never looked for on it"},
    '3:map-scale': {"linnun":"an example the teacher tells, never looked for on the page","lintu":"an example the teacher tells, never looked for on the page","muki":"an example the teacher tells, never looked for on the page"},
    '3:mayor-and-council': {"keinun":"said or acted out by the class before the sheet, never looked for on it"},
    '3:people-in-space-timeline': {"raketti":"said or acted out by the class before the sheet, never looked for on it"},
    '3:right-to-roam': {"lintujen":"an example the teacher tells, never looked for on the page"},
    '3:states-of-matter-changes': {"kaakao":"said or acted out by the class before the sheet, never looked for on it"},
    '3:stone-age': {"järvi":"written or drawn on the board by the teacher","metsästä":"an example the teacher tells, never looked for on the page"},
    '3:sustainable-shopping': {"sateenvarjosta":"an example the teacher tells, never looked for on the page"},
    '3:taxes-pay-together': {"siltaa":"written or drawn on the board by the teacher","valot":"an example the teacher tells, never looked for on the page"},
    '3:then-and-now': {"sukat":"said or acted out by the class before the sheet, never looked for on it","huivi":"said or acted out by the class before the sheet, never looked for on it"},
    '3:timeline-thousands-of-years': {"puhelin":"an example the teacher tells, never looked for on the page"},
    '3:water-cycle': {"pilvi":"said or acted out by the class before the sheet, never looked for on it","pisaran":"an example the teacher tells, never looked for on the page","valaan":"an example the teacher tells, never looked for on the page","vuorille":"an example the teacher tells, never looked for on the page"},
    '3:water-pollution': {"järvi":"written or drawn on the board by the teacher","vessan":"an example the teacher tells, never looked for on the page"},
    '3:way-of-the-food': {"omena":"an example the teacher tells, never looked for on the page"},
    '3:weather-forecast-online': {"lentäjä":"an example the teacher tells, never looked for on the page","sadetakkia":"an example the teacher tells, never looked for on the page"},
    '3:changes-of-state': {"uimapuku":"an example the teacher tells, never looked for on the page"},
   // (fi-units-world-2) words the teacher says, shows or writes on the board, never a picture of the page
    '2:food-chains': {"heinäsirkka":"a word the substitute writes on a slip","sammakko":"a word the substitute writes on a slip"},
    '2:small-animals-in-the-grass': {"soikio":"drawn by the child itself"},
    '1:animal-classes-coverings': {"höyhenet":"the kinds of coverings, named by the teacher","höyhenistä":"the kinds of coverings, named by the teacher"},
    '1:habitats-needs': {"kynnet":"the parts of animals, named by the teacher","kynsiä":"the parts of animals, named by the teacher"},
    '2:ad-detective': {"etsivä":"a role of the child, said to the class"},
    '2:air-takes-space': {"posket":"shown on the own body"},
    '2:best-material': {"takki":"said by the teacher as an example"},
    '2:cardinal-directions': {"ruusu":"drawn on the page by its type"},
    '2:common-illnesses': {"lääkäri":"a way of reading, said to the class"},
    '2:day-and-night': {"maapallo":"drawn on the page by its type"},
    '2:evaporation-diary': {"lätäkkö":"a place or thing the child imagines, never looked for on the page","sienellä":"a thing of the classroom that the teacher uses"},
    '2:filter-water': {"pisaran":"a place or thing the child imagines, never looked for on the page"},
    '2:home-in-the-1960s': {"puhelimen":"shown without a thing by the teacher","puhelin":"said by the teacher as an example"},
    '2:materials': {"lasia":"said by the teacher as an example"},
    '2:melt-freeze-back': {"halko":"said by the teacher as an example","jääkaapissa":"said by the teacher as an example"},
    '2:money-then-now': {"kala":"written on a slip by the teacher","kirves":"written on a slip by the teacher","suola":"written on a slip by the teacher"},
    '2:nutrients-and-healthier-choices': {"kilpi":"a movement of the class"},
    '2:pocket-money': {"kukkaro":"drawn on the board by the teacher"},
    '2:polar-night-midnight-sun': {"auringonnousua":"a place or thing the child imagines, never looked for on the page"},
    '2:protect-five-senses': {"aurinkolasit":"shown without a thing by the teacher","käsineet":"shown without a thing by the teacher"},
    '2:road-signs': {"autosta":"a place or thing the child imagines, never looked for on the page"},
    '2:what-rots': {"metsässä":"a place or thing the child imagines, never looked for on the page"},
    '2:where-it-comes-from': {"sieniä":"an example the teacher tells, never looked for on the page","luumua":"said by the teacher as an example","satoa":"a place or thing the child imagines, never looked for on the page"},
   // (fi-units-world-1) words the teacher says, shows or writes on the board, never a picture of the page
    '1:animal-tracks': {"varpaita":"drawn on the page by its type"},
    '1:be-seen-in-the-dark': {"auton":"a place or thing the child imagines, never looked for on the page"},
    '1:body-parts': {"kyynärpäätä":"shown on the own body","otsaa":"shown on the own body","varpaita":"shown on the own body"},
    '1:fact-or-fiction': {"puuro":"said by the teacher as an example"},
    '1:flag-and-national-symbols': {"kala":"the kinds of symbols, named by the teacher","kukka":"the kinds of symbols, named by the teacher","lintu":"the kinds of symbols, named by the teacher"},
    '1:food-groups': {"lautaseksi":"drawn on the page by its type","lautasesta":"drawn on the page by its type","lautasta":"drawn on the page by its type","puutarhasta":"a place or thing the child imagines, never looked for on the page"},
    '1:goods-services-near-far': {"kaappiin":"said by the teacher as an example","sateenvarjo":"said by the teacher as an example"},
    '1:home-hundred-years-ago': {"hanaa":"a thing of the classroom or of home that the teacher speaks about"},
    '1:like-parents': {"koiran":"said by the teacher as an example","vuohen":"said by the teacher as an example"},
    '1:migrating-birds': {"kurki":"said by the teacher as an example"},
    '1:sort-by-property': {"kantta":"a thing of the classroom or of home that the teacher speaks about"},
    '1:spring-flowers': {"kukkia":"what the page is about"},
    '1:where-in-the-classroom': {"lintu":"a comparison: the room seen as a bird sees it"},
    'K:animal-babies': {"koiran":"said by the teacher as an example","lampaan":"said by the teacher as an example"},
    'K:birds-eye-view': {"mukia":"the mug the teacher holds up"},
    'K:day-night': {"taivaalla":"a place or thing the child imagines, never looked for on the page"},
    'K:fruit-vegetable': {"keitossa":"a place or thing the child imagines, never looked for on the page","päärynä":"said by the teacher as an example"},
    'K:long-ago-today': {"pistorasioita":"a place or thing the child imagines, never looked for on the page"},
    'K:natural-made': {"käpy":"a thing of the room that the teacher shows or speaks about","metsästä":"a place or thing the child imagines, never looked for on the page"},
    'K:road-safety': {"teipillä":"the tape on the floor","autoille":"drawn on the page by its type","lamppu":"drawn on the page by its type","lamput":"drawn on the page by its type"},
    'K:seasons': {"lumiukko":"said by the teacher as an example or played, never looked for on the page","uimapuku":"said by the teacher as an example or played, never looked for on the page","vaatekaapissa":"a place or thing the child imagines, never looked for on the page"},
    'K:wants-needs': {"saarelle":"a place or thing the child imagines, never looked for on the page"},
    'K:weather-temperature': {"keitto":"a place or thing the child imagines or plays, never looked for on the page","kintaalla":"a thing of the room that the teacher shows or speaks about","pakastin":"said by the teacher as an example or played, never looked for on the page","kiuas":"said by the teacher as an example or played, never looked for on the page","lumipallo":"said by the teacher as an example or played, never looked for on the page","auringossa":"a place or thing the child imagines, never looked for on the page","jääkaapissa":"a place or thing the child imagines, never looked for on the page","uunissa":"a place or thing the child imagines, never looked for on the page"},
   // (fi-units-lit-2) words the teacher says or writes on the board, never a picture of the page
    '1:alphabetical-order': {"nauha":"the strip of the alphabet printed on the page"},
    '1:joining-words': {"sateenvarjo":"said by the teacher as an example"},
    '1:question-words': {"keittiössä":"a place or thing the child imagines, never looked for on the page","bussi":"written on the board as an example"},
    '1:words-by-category': {"kukka":"said by the teacher as an example","ruusu":"said by the teacher as an example","tulppaani":"said by the teacher as an example","tammi":"said by the teacher as an example","koivu":"said by the teacher as an example","kuusi":"said by the teacher as an example"},
    '2:capitals-special-names': {"koira":"written on the board as an example","lemmikki":"the name of a pet is asked from the class"},
    '2:compound-words': {"maljakkoon":"said by the teacher as an example","jalkapallo":"written on the board as an example","omena":"written on the board as an example"},
    '2:draft-facts-closing': {"käpy":"said by the teacher as an example"},
    '2:expansion-test': {"poro":"written on the board as an example"},
    '2:find-differences': {"pilvi":"written on the board as an example"},
    '2:question-words': {"kannesta":"said by the teacher as an example","bussi":"written on the board as an example"},
    '2:reading-in-phrases': {"koira":"written on the board as an example"},
    '2:research-questions-and-sources': {"siili":"said by the teacher as an example"},
    '2:root-words': {"tanssi":"written on the board as an example","leikki":"written on the board as an example","leikkikenttä":"written on the board as an example"},
    '2:spelling-rules': {"kukka":"written on the board as an example"},
    '2:steps-in-order': {"kenkä":"said by the teacher as an example","sukka":"said by the teacher as an example"},
    '2:two-meanings-in-sentences': {"kissa":"said by the teacher as an example","leivän":"said by the teacher as an example","sohvalle":"said by the teacher as an example","metsä":"said by the teacher as an example"},
    '2:vowel-length-word-pairs': {"siima":"written on the board as an example"},
    '2:compound-or-two-words': {"kissa":"said by the teacher as an example","kello":"said by the teacher as an example"},
  },
  drawn: {},
};

// (fi-units-math-k) what the group takes into its hands before the sheet, esiopetus
for (const [p, w] of Object.entries({"K:before-after-back":{"raketti":"the countdown the children know, never looked for on the page"},"K:classify-count-kinds":{"palikat":"a thing of the room the group uses at the start"},"K:compare-groups":{"lusikka":"a thing of the room the group uses at the start","lusikkaa":"a thing of the room the group uses at the start","muki":"a thing of the room the group uses at the start","mukia":"a thing of the room the group uses at the start"},"K:conservation":{"palikat":"a thing of the room the group uses at the start"},"K:count-how-many":{"koriin":"a thing of the room the group uses at the start"},"K:explain-how-i-solved":{"lintua":"the story the teacher tells first"},"K:faces-of-solids":{"muki":"a thing of the room the group uses at the start","mukista":"a thing of the room the group uses at the start"},"K:find-the-change":{"kenkää":"a thing of the room the group uses at the start"},"K:make-a-picture-graph":{"metsästä":"a place or thing the child imagines, never looked for on the page"},"K:order-by-size":{"pulloa":"a thing of the room the group uses at the start"},"K:ordinal-position":{"kenkä":"a thing of the room the group uses at the start","kenkää":"a thing of the room the group uses at the start","teipin":"a thing of the room the group uses at the start"},"K:patterns":{"kenkä":"a thing of the room the group uses at the start"},"K:pay-with-whole-euros":{"palikat":"a thing of the room the group uses at the start"},"K:same-different-visual":{"lusikkaa":"a thing of the room the group uses at the start","kengät":"a thing of the room the group uses at the start"},"K:shadow-closure":{"lampun":"a thing of the room the group uses at the start"},"K:take-away":{"hiekkalaatikolla":"the story the teacher tells first"},"K:weigh-with-a-balance":{"kassia":"a thing of the room the group uses at the start"},"K:zero":{"koriin":"a thing of the room the group uses at the start"}})) module.exports.examples[p] = { ...(module.exports.examples[p] || {}), ...w };
