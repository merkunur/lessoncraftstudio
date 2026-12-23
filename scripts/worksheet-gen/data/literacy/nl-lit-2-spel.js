/**
 * nl-lit-2-spel.js: the spelling words of the Dutch groep 4 pages of Batch nl-lit-2 (Daily Teaching System, 2026-12-22).
 * One entry = 'woord' (it has a picture in nl-lit-2-prent.js) or 'woord|zin met …' (… = the place of the word; the teacher
 * reads the sentence with the word). Every word is in the OpenTaal list (Keurmerk Spelling, Taalunie): nl-lit-2-lexicon.json.
 * The Dutch teaching order: hard clusters first, then klankgroepen (open and closed), verlengen, weetwoorden, word parts.
 */
'use strict';
module.exports = {
  /* G2-101 v f z s at the start. vl/fl and vr/fr both exist; zw- is always z, sl- sm- sn- sp- st- sch- always s */
  vfzs: {
    v: ['vis', 'vaas', 'vos', 'voet', 'vuur', 'vogel', 'vlinder', 'vlieger', 'varken', 'veer', 'vork', 'vinger', 'vest|Het is koud. Ik trek een … aan.', 'vliegtuig', 'vrachtwagen', 'vriend|Mijn … speelt met mij.', 'vrij|Zondag zijn wij … van school.', 'verf|Ik schilder met rode …', 'vakantie|In juli is het …', 'vijf|Ik tel tot …', 'volle|Pas op met die … beker!', 'vroeg|De haan kraait heel …', 'vandaag|Het is … maandag.'],
    f: ['fiets', 'fee', 'fles', 'fluit', 'feest|Oma is jarig: het is …!', 'foto|Papa maakt een … van ons.', 'fruit|Peren en druiven zijn …', 'film|Wij kijken naar een …', 'fris|Buiten is de lucht …', 'fijn|Wat … dat je er bent!', 'fout|Dat antwoord is niet goed, maar …', 'fontein|Uit de … spuit water.', 'familie|Mijn hele … eet mee.', 'fabriek|In de … maken ze stoelen.', 'fluister|Ik … iets in je oor.', 'flauw|Wat een … grapje!'],
    z: ['zon', 'zak', 'zaag', 'zwaan', 'zebra', 'zeehond', 'zaklamp', 'zout', 'zand', 'zwemmen', 'zeep|Was je handen met …', 'zomer|In de … is het warm.', 'zus|Mijn … is ouder dan ik.', 'zoet|Honing smaakt …', 'zwaar|Die koffer is …!', 'ziek|Noor is …, zij blijft in bed.', 'zacht|Het kussen is lekker …', 'zwart|De nacht is …', 'zolder|Boven in ons huis is de …', 'zeven|Na zes komt …', 'zwembad|Ik duik in het …', 'zuur|Een citroen is …'],
    s: ['sok', 'soep', 'slak', 'ster', 'stoel', 'sleutel', 'spin', 'step', 'slang', 'sneeuwpop', 'schaap', 'spiegel', 'sla', 'suiker|Opa doet … in de thee.', 'soms|Ik ben … een beetje bang.', 'samen|Wij spelen graag …', 'saai|Het boek was niet leuk maar …', 'sap|Ik drink een glas …', 'snel|De trein rijdt heel …', 'spannend|Het verhaal is heel …', 'stil|In de klas is het …', 'smal|De brug is heel …', 'sinaasappel|Een … is een vrucht.'],
  },

  /* the dictation of G2-101: only words a child can write sound by sound (no open klankgroep, no -d at the end, no au, no loan word) */
  vfzsDictee: {
    v: ['vest|Het is koud. Ik trek een … aan.', 'vis|In de kom zwemt een …', 'vijf|Ik tel tot …', 'vroeg|De haan kraait heel …'],
    f: ['film|Wij kijken naar een …', 'fles|Er zit water in de …', 'fris|Buiten is de lucht …', 'fruit|Peren en druiven zijn …', 'feest|Oma is jarig: het is …!'],
    z: ['zus|Mijn … is ouder dan ik.', 'zeep|Was je handen met …', 'zak|Doe de appels in een …', 'zwart|De nacht is …'],
    s: ['soep|Ik eet een kom …', 'soms|Ik ben … een beetje bang.', 'stil|In de klas is het …', 'snel|De trein rijdt heel …', 'smal|De brug is heel …', 'sap|Ik drink een glas …', 'step|Ik rijd op mijn …'],
  },

  /* G2-102 three consonants: vooraan (3 letters) and achteraan (3 letters); herfst and ernst have four */
  drie: {
    voor: { strik: 'Op het cadeau zit een …', straat: 'Onze … heeft veel bomen.', struik: 'De bal ligt onder een …', strand: 'Aan zee ligt een breed …', streep: 'Zet een … onder het woord.', stroom: 'De lamp doet het niet: er is geen …', stro: 'Het paard slaapt op …', strooi: 'Ik … zand over het pad.', strijk: 'Ik … het papier glad.', sprong: 'Dat was een hoge …!', spring: 'Ik … over de plas.', spreek: 'Ik … Nederlands en Turks.', sprookje: 'Roodkapje is een …', splinter: 'Er zit een … in mijn vinger.', splits: 'Ik … het getal tien.', schrift: 'Ik schrijf de som in mijn …', schrijf: 'Ik … een brief.', schroef: 'De … zit vast in het hout.', schrik: 'Ik … van de knal.' },
    achter: { worst: '', borst: 'De vogel heeft een rode …', dorst: 'Mag ik water? Ik heb …', korst: 'Ik eet de … van het brood op.', vorst: 'Door de … is het water ijs.', eerst: 'Wij gaan … werken en dan spelen.', kunst: 'In het museum hangt …', winst: 'Onze ploeg juicht om de …', markt: 'Op de … koop ik kaas.', tekst: 'Lees de … nog een keer.', helft: 'Jij krijgt de … van mijn koek.', kerst: 'Met … staat er een boom.', dienst: 'De dokter heeft vandaag …', barst: 'Er zit een … in het glas.' },
    vier: { herfst: 'In de … vallen de bladeren.', ernst: 'Zij kijkt vol … naar het bord.' },
  },

  /* G2-103 aai ooi oei eeuw ieuw uw */
  groepje: {
    aai: ['haai', 'kraai|De zwarte … pikt in het brood.', 'zwaai|Ik … naar oma.', 'draai|Ik … de dop van de fles.', 'saai|Regen op zondag vind ik …', 'fraai|Wat een … kasteel!', 'lawaai|De drilboor maakt …', 'aai|Ik … de poes zacht.'],
    ooi: ['hooi', 'kooi|De vogel zit in een …', 'mooi|Wat is die tekening …!', 'gooi|Ik … de bal naar jou.', 'nooit|Ik eet … spruitjes.', 'prooi|De uil ziet zijn …', 'strooi|Ik … kaas over de pasta.'],
    oei: ['groei|Ik … elk jaar een stukje.', 'bloei|De tulpen staan in …', 'koeien|De … staan in de wei.', 'roei|Ik … met de boot over het meer.', 'moeite|Ik doe veel … voor mijn werk.', 'boei|In zee drijft een rode …', 'stoei|Ik … met mijn broer in het gras.'],
    eeuw: ['leeuw', 'sneeuw|In de winter valt er …', 'meeuw|De … pikt mijn patat.', 'schreeuw|Ik … zo hard als ik kan.', 'geeuw|Ik ben moe en ik …', 'eeuw|Honderd jaar is een …'],
    ieuw: ['nieuw|Mijn schoenen zijn …', 'nieuws|Heb jij het … al gehoord?', 'opnieuw|Het is fout, ik doe het …', 'kieuwen|Een vis ademt met zijn …'],
    uw: ['duw|Ik … de kar vooruit.', 'sluw|De vos is heel …', 'ruw|De schors van de boom is …', 'zwaluw', 'schaduw|Onder de boom zit ik in de …', 'waarschuw|Pas op! Ik … je.', 'uw|Meneer, is dit … jas?'],
  },
  groepjeLang: { aai: ['draaien|Wij … aan het rad.', 'zwaaien|De kinderen … naar de trein.'], ooi: ['strooien|Wij … zout op het ijs.', 'gooien|Zij … de bal over het hek.'], oei: ['stoeien|De puppy’s … in het gras.', 'bloeien|In mei … de bomen.'], eeuw: ['sneeuwen|Het gaat morgen …', 'schreeuwen|Niet zo …, ik hoor je wel!'], ieuw: ['nieuwe|Ik heb een … fiets.', 'nieuwste|Dit is mijn … trui.'], uw: ['duwen|Wij … de auto vooruit.', 'waarschuwen|Een bel kan je …'] },

  /* G2-104 cht; gt only in ligt, legt, zegt (liggen, leggen, zeggen) */
  cht: {
    cht: ['lucht|De ballon vliegt door de …', 'nacht', 'licht|Doe jij het … aan?', 'acht|Een spin heeft … poten.', 'bocht|De fiets gaat door de …', 'zacht|Het haar van de poes is …', 'echt|Is dat verhaal … gebeurd?', 'vlecht|Lina heeft een … in haar haar.', 'gezicht', 'kracht|Een paard heeft veel …', 'bericht|Ik stuur jou een …', 'recht|De lijn is …', 'slecht|Het weer is vandaag …', 'tocht|Wij maken een … met de boot.', 'gracht|De boot vaart door de …', 'vrucht|Een kers is een …', 'dicht|Doe de deur …', 'gedicht|Ik leer een … uit mijn hoofd.', 'wacht|Hij … op de bus.', 'lacht|Zij … om de grap.', 'vocht|Een spons zuigt … op.', 'macht|De koning heeft …'],
    gt: ['ligt|De kat … in het zonlicht.', 'legt|De kip … een ei.', 'zegt|Hij … goedemorgen.', 'ligt|Het boek … op tafel.', 'legt|Zij … haar jas op bed.', 'zegt|Mama … dat het tijd is.'],
  },

  /* G2-105 a long vowel at the end: one letter, but ee stays ee */
  eind: {
    a: ['oma|Mijn … breit een sjaal.', 'opa|Mijn … leest de krant.', 'sla', 'panda', 'na|Wij gaan … het eten naar buiten.', 'ja|Zij knikt: …!', 'pizza|Vanavond eten wij …', 'mama|Mijn … werkt vandaag thuis.'],
    o: ['auto', 'foto|Kijk eens naar deze …', 'zo|Ik kom …!', 'stro|De geit ligt op …', 'piano', 'kano', 'kilo|Een … aardappels, graag.', 'radio', 'judo|Op … leer je goed vallen.'],
    u: ['nu|Kom je …?', 'paraplu', 'menu|Op het … staat soep.', 'u|Mevrouw, bent … de juf?'],
    ee: ['zee|Wij zwemmen in de …', 'thee|Ik drink een kopje …', 'twee|Ik heb … handen.', 'nee|Hij schudt zijn hoofd: …', 'mee|Ga jij … naar buiten?', 'idee|Wat een goed …!', 'fee', 'slee'],
  },

  /* G2-106 to 109 klankgroepen: enkel – meer (or the word), with the cut */
  lang: { // the first klankgroep ends in a long vowel: one letter
    paar: ['raam ra-men', 'maan ma-nen', 'schaap scha-pen', 'haan ha-nen', 'kraan kra-nen', 'aap a-pen', 'zaag za-gen', 'boom bo-men', 'boot bo-ten', 'brood bro-den', 'muur mu-ren', 'uur u-ren', 'been be-nen', 'peer pe-ren', 'beer be-ren', 'veer ve-ren', 'haak ha-ken', 'poot po-ten', 'buur bu-ren', 'steen ste-nen', 'streep stre-pen', 'vuur vu-ren'],
    woord: ['water wa-ter', 'zomer zo-mer', 'tafel ta-fel', 'kamer ka-mer', 'vogel vo-gel', 'molen mo-len', 'hamer ha-mer', 'lepel le-pel', 'kever ke-ver', 'egel e-gel', 'bezem be-zem', 'robot ro-bot', 'zebra ze-bra', 'lopen lo-pen', 'maken ma-ken', 'slapen sla-pen', 'koken ko-ken', 'spelen spe-len', 'eten e-ten', 'dromen dro-men', 'praten pra-ten', 'kopen ko-pen', 'regen re-gen', 'zeven ze-ven', 'buren bu-ren', 'later la-ter'],
  },
  kort: { // the first klankgroep ends in a short vowel: a double consonant
    paar: ['kat kat-ten', 'sok sok-ken', 'bus bus-sen', 'pen pen-nen', 'vis vis-sen', 'kip kip-pen', 'bal bal-len', 'pop pop-pen', 'pan pan-nen', 'pet pet-ten', 'tas tas-sen', 'zak zak-ken', 'pot pot-ten', 'hek hek-ken', 'rok rok-ken', 'jas jas-sen', 'bed bed-den', 'mug mug-gen', 'fles fles-sen', 'slak slak-ken', 'spin spin-nen', 'krab krab-ben', 'ster ster-ren', 'bel bel-len', 'trap trap-pen', 'bril bril-len', 'kom kom-men', 'big big-gen'],
    woord: ['appel ap-pel', 'kikker kik-ker', 'emmer em-mer', 'ladder lad-der', 'bakker bak-ker', 'trommel trom-mel', 'kussen kus-sen', 'ballon bal-lon', 'zwemmen zwem-men', 'bakken bak-ken', 'zitten zit-ten', 'rennen ren-nen', 'pakken pak-ken', 'vallen val-len', 'wassen was-sen', 'lekker lek-ker', 'koffer kof-fer', 'letter let-ter', 'ridder rid-der', 'trekken trek-ken', 'zonnig zon-nig', 'dikke dik-ke', 'natte nat-te', 'bobbel bob-bel'],
  },
  dicht: ['winter win-ter', 'wortel wor-tel', 'varken var-ken', 'dokter dok-ter', 'vlinder vlin-der', 'tante tan-te', 'wolken wol-ken', 'lampen lam-pen', 'kasten kas-ten', 'handen han-den', 'manden man-den', 'borden bor-den', 'zuster zus-ter', 'borstel bor-stel', 'monster mon-ster', 'worsten wor-sten', 'herten her-ten'],
  twee: ['boeken boe-ken', 'deuren deu-ren', 'tuinen tui-nen', 'sleutel sleu-tel', 'stoelen stoe-len', 'geiten gei-ten', 'schoenen schoe-nen', 'fluiten flui-ten', 'moeder moe-der', 'wielen wie-len', 'keuken keu-ken'],

  /* G2-109 two real words, one letter apart: [lang, kort, zin voor lang, zin voor kort]. The other word never fits the sentence */
  paren: [
    ['manen', 'mannen', 'De planeet Mars heeft twee …', 'Drie … dragen de zware kast.'],
    ['boten', 'botten', 'In de haven liggen veel …', 'De hond begraaft zijn …'],
    ['ramen', 'rammen', 'De … van het huis staan open.', 'In de wei lopen twee … met horens.'],
    ['taken', 'takken', 'De juf schrijft onze … op het bord.', 'De … van de boom zijn kaal.'],
    ['bonen', 'bonnen', 'Wij eten … met rijst.', 'Voor de draaimolen heb je twee … nodig.'],
    ['poten', 'potten', 'Een spin heeft acht …', 'De planten staan in …'],
    ['zaken', 'zakken', 'De winkelier doet goede …', 'De … aardappels zijn zwaar.'],
    ['spelen', 'spellen', 'Wij … buiten met de bal.', 'In de kast liggen drie …'],
    ['knopen', 'knoppen', 'Aan mijn jas zitten vier …', 'Aan de tak zitten groene …'],
    ['kopen', 'koppen', 'Wij … brood bij de bakker.', 'De … thee staan op tafel.'],
    ['haken', 'hakken', 'De jassen hangen aan de …', 'Oma loopt op hoge …'],
    ['maten', 'matten', 'Deze broek is er in alle …', 'Wij turnen op blauwe …'],
  ],
  /* plaatjesparen for level 1: [woord bij het plaatje, het andere woord] */
  plaatparen: [['botten', 'boten', 'bot'], ['boten', 'botten', 'boot'], ['ramen', 'rammen', 'raam'], ['manen', 'mannen', 'maan'], ['zakken', 'zaken', 'zak'], ['potten', 'poten', 'pot'], ['ballen', 'balen', 'bal'], ['knoppen', 'knopen', 'knop'], ['spinnen', 'spinen', 'spin'], ['petten', 'peten', 'pet'], ['pannen', 'panen', 'pan'], ['peren', 'perren', 'peer'], ['benen', 'bennen', 'been'], ['jassen', 'jasen', 'jas'], ['schapen', 'schappen', 'schaap']],
  /* a text with six mistakes of the klankgroep rule: [zinnen], every mistake as fout=goed */
  fout: [
    { t: 'In het bos', z: ['Zondag lopen Sem en Yara in het bos.', 'De {boomen=bomen} zijn hoog.', 'Er liggen {taken=takken} op het pad.', 'Twee eekhoorns {renen=rennen} over de {steenen=stenen}.', 'Sem wil {ziten=zitten} en {eeten=eten}.'] },
    { t: 'Op de boerderij', z: ['Milan helpt op de boerderij.', 'De {kipen=kippen} zoeken wormen.', 'De {schaapen=schapen} staan in de wei.', 'Milan vult de {emers=emmers} met {waater=water}.', 'De {katen=katten} eten brokjes uit {komen=kommen}.'] },
    { t: 'De moestuin', z: ['Opa en Elif werken in de tuin.', 'Elif geeft de {boonen=bonen} water.', 'Zij vindt vijf {slaken=slakken}.', 'De {peeren=peren} zijn nog hard.', 'Opa zet {poten=potten} op de {muuren=muren}.', 'Dan gaan zij koekjes {baken=bakken}.'] },
    { t: 'Naar zwemles', z: ['Bilal pakt twee {tasen=tassen}.', 'Hij stopt er {soken=sokken} in.', 'In het bad kun je {zwemen=zwemmen}.', 'Bilal gaat op zijn {teenen=tenen} staan.', 'Na de les mag hij nog {speelen=spelen}.', 'Dan {loopen=lopen} zij naar huis.'] },
    { t: 'Een dag aan zee', z: ['Fenna is in Zandvoort.', 'Zij ziet {booten=boten} op het water.', 'Er liggen {kraben=krabben} in een {emer=emmer}.', 'De meeuwen {paken=pakken} een broodje.', '’s Avonds schijnen er wel honderd {steren=sterren}.', 'Fenna mag later gaan {slaapen=slapen}.'] },
  ],

  /* G2-110 sentences for dictation: [zin, words of the rule] ; gap = the word that is missing at level 1 */
  dictee: {
    kort: ['De kippen zitten in het hok.|kippen', 'Wij eten rode appels.|eten', 'De apen eten bananen.|apen', 'Op de tafel staat een vaas.|tafel', 'De sokken zijn nat.|sokken', 'De bomen zijn kaal.|bomen', 'Ik zie drie katten.|katten', 'De bussen rijden snel.|bussen', 'Mijn benen zijn moe.|benen', 'In de kamer is het warm.|kamer', 'De muren zijn wit.|muren', 'De bakker bakt brood.|bakker', 'De schapen lopen in de wei.|schapen', 'Wij rennen naar het hek.|rennen', 'De zomer is warm.|zomer', 'De ramen zijn open.|ramen', 'Er zitten muggen in de tent.|muggen', 'De boten varen op het meer.|boten'],
    lang: ['De katten zitten op de matten.', 'Wij lopen langs de hoge muren.', 'De apen spelen met de ballen.', 'In de zomer eten wij veel peren.', 'De kikker springt in het water.', 'Alle potten en pannen zijn schoon.', 'De kinderen slapen in twee tenten.', 'Er vallen bladeren van de bomen.', 'De vogels zitten op de takken.', 'Sam wil zijn natte sokken wassen.', 'De boten liggen naast de brug.', 'Wij maken samen lekker eten.', 'De bakker heeft verse broden.', 'De schapen staan onder de bomen.', 'Mijn tante heeft drie bruine jassen.', 'Tussen de stenen zitten veel slakken.'],
  },

  /* G2-111 au or ou: learn by heart. No homophones on the sheets (rauw/rouw, nauw/nou, kauw/kou) */
  auou: {
    au: ['saus', 'pauw', 'blauw|De lucht is vandaag …', 'auto', 'gauw|Kom …, het eten is klaar!', 'miauw|De kat zegt …', 'lauw|Het water is niet koud maar …', 'flauw|Die grap is …', 'pauze|In de … spelen wij buiten.', 'augustus|Na juli komt …', 'klauw|De tijger heeft een scherpe …', 'astronaut', 'dinosaurus', 'applaus|Na het lied krijgen wij …'],
    ou: ['touw', 'zout', 'vrouw', 'hout|De tafel is van …', 'goud|De ring is van …', 'koud|In de winter is het …', 'oud|Mijn opa is al …', 'mouw|Er zit een gat in mijn …', 'trouw|Een hond is een … dier.', 'gebouw|De school is een groot …', 'kabouter|Een … draagt een puntmuts.', 'stout|De puppy is …: hij bijt in mijn schoen.', 'schouder', 'kous|Oma stopt een gat in de …', 'mevrouw|Dag …, mag ik iets vragen?', 'houden|Wij … van zwemmen.'],
    rijm: { au: ['pauw, blauw, gauw, miauw, flauw, lauw, klauw', 'saus, applaus'], ou: ['hout, goud, koud, oud, zout, stout', 'vrouw, touw, mouw, trouw, gebouw'] },
    /* the sentence for a word that has a picture on the sheet and none in the dictation */
    zin: { saus: 'Ik eet … bij mijn patat.', pauw: 'De … heeft lange veren.', auto: 'Wij gaan met de … naar oma.', astronaut: 'De … vliegt naar de maan.', dinosaurus: 'De … leefde heel lang geleden.', touw: 'De boot ligt vast met een …', zout: 'Er zit … in de soep.', vrouw: 'De … leest een boek.', schouder: 'Oma legt haar hand op mijn …' },
    verhaal: { au: 'pauw blauw gauw saus auto pauze'.split(' '), ou: 'vrouw touw goud koud oud hout zout kabouter mouw'.split(' ') },
  },

  /* G2-112 voorstukjes you hear as «bu», «gu» … */
  voor: {
    be: ['begin|Ik … met de eerste som.', 'bezoek|Wij krijgen … van oma.', 'bedankt|Heel erg … voor het cadeau!', 'bekend|Dat liedje is heel …', 'beroep|Bakker is een …', 'besluit|Ik neem een …', 'bestek|Een lepel en een vork zijn …', 'betaal|Ik … met een euro.', 'bewaar|Ik … mijn schelpen in een doos.', 'beweeg|Ik … mijn armen.', 'beloof|Ik … dat ik kom.'],
    ge: ['geluk|Wat een …: ik heb gewonnen!', 'gezin|Wij zijn thuis een … van vier.', 'gebak|Bij de koffie eten zij …', 'gezicht', 'gebouw|De toren is een hoog …', 'geheim|Niet doorvertellen, het is een …!', 'gevaar|Op de weg is er …', 'geduld|Wachten kost veel …', 'gezond|Groente eten is …', 'gewoon|Doe maar …', 'geluid|De trein maakt veel …', 'gebaar|Met je hand maak je een …'],
    ver: ['verhaal|De juf leest een … voor.', 'verkeer|In de stad is veel …', 'verdriet', 'vergeet|Ik … steeds mijn gymtas.', 'verjaardag|Vandaag is mijn …', 'vertel|Ik … over mijn weekend.', 'verstop|Ik … mij achter de deur.', 'verdwaal|In het grote bos … ik snel.', 'verbeter|Ik … de fout.', 'verkoop|Ik … mijn oude boeken.', 'verlies|Soms win ik, soms … ik.'],
    te: ['tevreden|De baby lacht, hij is …', 'tegelijk|Wij springen …', 'terug|Ik geef het boek …', 'tegen|De fiets staat … de muur.', 'tekort|Er is één stoel …'],
    ont: ['ontbijt|’s Ochtends eet ik mijn …', 'ontdek|Ik … een nest in de boom.', 'ontmoet|Ik … mijn nieuwe buurman.', 'ontsnap|Ik … uit het doolhof.', 'ontwerp|Ik … een toren van blokken.'],
  },

  /* G2-113 verkleinwoorden with -je and -tje only (no -pje, -kje, -etje, no word that changes) */
  klein: {
    je: ['huis', 'boek', 'vis', 'kat', 'voet', 'jas', 'hond', 'paard', 'eend', 'muis', 'broek', 'fiets', 'lamp', 'sok', 'pet', 'rok', 'nest', 'tent', 'krant', 'kast', 'hert', 'geit', 'brief', 'vork', 'bus', 'worst'],
    tje: ['stoel', 'maan', 'deur', 'ei', 'schoen', 'trein', 'uil', 'beer', 'peer', 'koe', 'haan', 'vogel', 'sleutel', 'lepel', 'tafel', 'spiegel', 'ui', 'emmer', 'kikker', 'vlinder', 'hamer', 'wortel'],
    /* [zin, klein, the words that change]: every changed noun takes het */
    zin: [
      ['De kat slaapt in de doos.', 'Het katje slaapt in het doosje.'], ['De eend ligt in het nest.', 'Het eendje ligt in het nestje.'], ['De muis kruipt in de schoen.', 'Het muisje kruipt in het schoentje.'], ['De lepel ligt op de tafel.', 'Het lepeltje ligt op het tafeltje.'], ['De hond bijt in de sok.', 'Het hondje bijt in het sokje.'], ['De uil kijkt naar de maan.', 'Het uiltje kijkt naar het maantje.'], ['De geit eet de wortel.', 'Het geitje eet het worteltje.'], ['De vis zwemt om de boot.', 'Het visje zwemt om het bootje.'], ['De kikker springt over de steen.', 'Het kikkertje springt over het steentje.'],
    ],
  },

  /* G2-114 meervoud: en or s. Words that take both (appel, wortel, aardappel) never stand here */
  meer: {
    en: ['boek boeken', 'stoel stoelen', 'fiets fietsen', 'deur deuren', 'lamp lampen', 'schoen schoenen', 'voet voeten', 'tuin tuinen', 'kast kasten', 'tent tenten', 'krant kranten', 'hond honden', 'eend eenden', 'hand handen', 'paard paarden', 'boom bomen', 'raam ramen', 'peer peren', 'kat katten', 'bus bussen', 'sok sokken', 'fles flessen', 'trein treinen', 'geit geiten'],
    s: ['tafel tafels', 'sleutel sleutels', 'lepel lepels', 'kamer kamers', 'vogel vogels', 'emmer emmers', 'ladder ladders', 'hamer hamers', 'vinger vingers', 'bakker bakkers', 'spiegel spiegels', 'trommel trommels', 'bezem bezems', 'molen molens', 'varken varkens', 'kikker kikkers', 'vlinder vlinders', 'dokter dokters', 'kever kevers', 'jongen jongens', 'meisje meisjes', 'koffer koffers', 'keuken keukens'],
    raar: [['kind', 'kinderen'], ['ei', 'eieren'], ['koe', 'koeien'], ['schip', 'schepen'], ['stad', 'steden'], ['kalf', 'kalveren'], ['lam', 'lammeren'], ['dag', 'dagen'], ['weg', 'wegen'], ['glas', 'glazen']],
    zin: [['De jongen fietst naar school.', 'De jongens fietsen naar school.'], ['De vogel zingt in de boom.', 'De vogels zingen in de bomen.'], ['Het kind speelt op het plein.', 'De kinderen spelen op het plein.'], ['De hond blaft in de tuin.', 'De honden blaffen in de tuin.'], ['De koe eet gras.', 'De koeien eten gras.'], ['De bakker werkt in de nacht.', 'De bakkers werken in de nacht.'], ['De kikker springt in de sloot.', 'De kikkers springen in de sloot.'], ['Het schip vaart op zee.', 'De schepen varen op zee.'], ['De lamp hangt boven de tafel.', 'De lampen hangen boven de tafels.'], ['Het meisje danst in de zaal.', 'De meisjes dansen in de zaal.']],
  },

  /* G2-643 verlengen: [woord, laatste letter, lang] ; web and krab with b */
  langer: {
    d: ['hond honden', 'paard paarden', 'hand handen', 'bed bedden', 'eend eenden', 'mand manden', 'hoed hoeden', 'tand tanden', 'tand tanden|Er zit een gat in mijn …', 'brood broden', 'bord borden', 'mond monden', 'kleed kleden', 'hoofd hoofden', 'strand stranden', 'strand stranden|Wij spelen op het …', 'vriend vrienden|Sem is mijn beste …', 'land landen|Nederland is een klein …', 'goud gouden|De ring is van …', 'wild wilde|Een … zwijn woont in het bos.', 'rond ronde|Een bal is …', 'blind blinde|Mijn opa ziet niets, hij is …'],
    t: ['kast kasten', 'plant planten|Geef jij de … water?', 'tent tenten', 'krant kranten', 'kat katten', 'pet petten', 'hert herten', 'boot boten', 'geit geiten', 'voet voeten', 'pot potten', 'hut hutten', 'schrift schriften', 'fluit fluiten', 'kaart kaarten', 'taart taarten', 'nest nesten', 'worst worsten', 'zwart zwarte|De nacht is …', 'groot grote|Een olifant is heel …', 'licht lichte|Een veer is …'],
    b: ['krab krabben', 'web webben', 'rib ribben|Hij heeft pijn aan zijn …'],
    p: ['kip kippen', 'pop poppen', 'kop koppen|Papa drinkt een … koffie.', 'trap trappen', 'lamp lampen', 'schaap schapen'],
  },

  /* G2-891 the soft ending: el er en */
  slot: {
    el: ['sleutel', 'lepel', 'tafel', 'vogel', 'spiegel', 'trommel', 'wortel', 'appel', 'egel', 'schommel', 'nagel', 'schotel|Het kopje staat op een …', 'heuvel|Wij fietsen de … op.', 'snavel|De vogel pikt met zijn …', 'mantel|De koning draagt een …'],
    er: ['kamer|Ik slaap in mijn eigen …', 'moeder|Mijn … werkt in het ziekenhuis.', 'zomer|In de … is het warm.', 'emmer', 'ladder', 'hamer', 'kikker', 'vinger', 'bakker', 'dokter', 'vlinder', 'water|Mag ik een glas …?', 'winter|In de … draag ik een muts.', 'letter|De a is een …', 'tijger', 'kever'],
    en: ['molen', 'varken', 'kussen', 'zwemmen', 'deken|Ik lig onder een warme …', 'wagen|Het paard trekt een …', 'keuken|Papa kookt in de …', 'regen|Neem je jas mee voor de …', 'oven|De taart staat in de …', 'jongen|Daan is een …', 'laarzen', 'schoenen', 'boven|De zolder is helemaal …', 'morgen|Vandaag niet, maar …'],
  },

  /* G2-920, 650, 642: weetwoorden, and which way of thinking helps: luister (hak), klankgroep, langer (verleng), weet (onthoud) */
  strategie: {
    luister: ['lamp', 'kast', 'tent', 'trap', 'slim', 'vork', 'step', 'strik', 'klok', 'kist', 'hert', 'bloem'],
    klankgroep: ['ramen', 'sokken', 'bomen', 'katten', 'water', 'appel', 'muren', 'zitten', 'lopen', 'emmer', 'kamer', 'bussen'],
    langer: ['hond', 'paard', 'eend', 'bed', 'hand', 'web', 'krab', 'brood', 'rond', 'land', 'mond', 'vriend'],
    weet: ['pauw', 'trein', 'ijs', 'touw', 'geit', 'saus', 'bijna', 'altijd', 'blauw', 'klein', 'goud', 'meisje'],
  },
  /* G2-920 sorts whole words, without a red letter: here a word may stand in one box only. "luister": every sound is written as it is heard,
     so no d, t, b or p at the end and no m, n, l or r before a last k, f or m (melk, wolf, arm); "weet": nothing but the au, ou, ei or ij is hard */
  sorteer: {
    luister: ['slim', 'klok', 'strik', 'spin', 'bril', 'stoel', 'bloem', 'been', 'maan', 'broek', 'kam', 'plek'],
    weet: ['pauw', 'trein', 'ijs', 'touw', 'saus', 'blauw', 'klein', 'meisje', 'vrouw', 'gauw', 'fijn', 'plein'],
  },
  /* the letters the child must think about in each word above (shown in colour) */
  punt: { ramen: 'a', sokken: 'kk', bomen: 'o', katten: 'tt', water: 'a', appel: 'pp', muren: 'u', zitten: 'tt', lopen: 'o', emmer: 'mm', kamer: 'a', bussen: 'ss', hond: '$d', paard: '$d', eend: '$d', bed: '$d', hand: '$d', web: '$b', krab: '$b', brood: '$d', rond: '$d', land: '$d', mond: '$d', vriend: '$d', pauw: 'au', trein: 'ei', ijs: 'ij', touw: 'ou', geit: 'ei', saus: 'au', bijna: 'ij', altijd: 'ij', blauw: 'au', klein: 'ei', goud: 'ou', meisje: 'ei' },
  /* weetwoorden to learn: [goed, fout, fout] */
  weet: [['trein', 'trijn', 'tryn'], ['altijd', 'alteid', 'altijt'], ['blauw', 'blouw', 'blaw'], ['vrouw', 'vrauw', 'vrou'], ['meisje', 'mijsje', 'meisju'], ['bijna', 'beina', 'bijnaa'], ['klein', 'klijn', 'klien'], ['koud', 'kaud', 'kout'], ['geit', 'gijt', 'geid'], ['pauze', 'pouze', 'pauzu'], ['kijken', 'keiken', 'kijkun'], ['eiland', 'ijland', 'eilant'], ['goud', 'gaud', 'gout'], ['ontbijt', 'ontbeit', 'ondbijt'], ['kabouter', 'kabauter', 'kaboutur'], ['gezicht', 'gezigt', 'guzicht'], ['lucht', 'lugt', 'luchd'], ['misschien', 'mischien', 'missgien'], ['’s morgens', 'smorgens', 's morgens'], ['’s avonds', 'savonds', 's avonds']],
  /* G2-642 what is copied, from the lessons 101 to 105: five sets, a copy has its own; the last ones of a set are the ones to check */
  over: {
    woord: [
      ['struik', 'lucht', 'sneeuw', 'draai', 'worst', 'twee', 'nacht', 'tekst', 'gezicht'],
      ['strik', 'haai', 'vlecht', 'zee', 'borst', 'kooi', 'markt', 'kraai', 'zwart'],
      ['straat', 'nieuw', 'bocht', 'foto', 'groei', 'dorst', 'meeuw', 'schrift', 'zwaan'],
      ['streep', 'mooi', 'kracht', 'auto', 'helft', 'duw', 'splinter', 'zwaai', 'vrucht'],
      ['sprong', 'leeuw', 'acht', 'paraplu', 'korst', 'boei', 'schaduw', 'vlieger', 'feest'],
    ],
    groep: [
      ['een nieuwe strik', 'de zachte sneeuw', 'acht mooie foto’s', 'in de frisse lucht', 'op de markt', 'een zwarte kraai', 'na het feest', 'een sprong in zee'],
      ['een saaie straat', 'de eerste nacht', 'twee witte meeuwen', 'onder de paraplu', 'met een vlecht', 'de helft van de koek', 'een hoge struik', 'vier nieuwe auto’s'],
      ['een stuk worst', 'de eerste sneeuw', 'een mooie vlieger', 'door de bocht', 'een kopje thee', 'in de schaduw', 'een dikke korst', 'met veel kracht'],
      ['een smalle straat', 'twee zoete vruchten', 'de sterke leeuw', 'in het zachte gras', 'een foto van oma', 'zeven gele sterren', 'een lange tocht', 'een streep op straat'],
      ['een nieuw schrift', 'de vogel in de kooi', 'een echt sprookje', 'langs de gracht', 'een bericht van opa', 'een spin in het web', 'na de eerste sprong', 'vijf zwarte vogels'],
    ],
    zin: [
      ['Vannacht viel er sneeuw op straat.', 'Oma eet een worst op de markt.', 'De kraai vliegt hoog in de lucht.', 'Ik schrijf een tekst over de zee.', 'Mijn nieuwe jas hangt in de gang.', 'De bus is weer te laat.'],
      ['De struik in onze tuin staat in bloei.', 'Zij heeft een strik in haar vlecht.', 'In de herfst waait het hard.', 'Twee meeuwen schreeuwen op het strand.', 'Met een zaklamp zie je je schaduw.', 'In de pauze spelen wij op het plein.'],
      ['Na school strooi ik zaad voor de vogels.', 'Mijn broer blaast de kaars uit.', 'Morgen gaan wij met de trein.', 'De haai zwemt diep in de zee.', 'Opa maakt een foto van ons.', 'Ik heb dorst, want het is warm.'],
      ['De leeuw slaapt in de schaduw.', 'Papa draait de dop van de fles.', 'Wij maken een tocht met de boot.', 'Het licht in de straat is uit.', 'Mag ik een kopje thee?', 'De paraplu ligt nog in de auto.'],
      ['De maan schijnt in de nacht.', 'Mijn zus krijgt een nieuw schrift.', 'De eerste sprong is de beste.', 'Er zwemt een vis langs de boei.', 'Zij lacht om het gekke hoedje.', 'Wij eten soep met vers brood.'],
    ],
  },
};
/* G2-101 level 3: two gaps in one sentence */
module.exports.vfzsZin = ['De {v}is zwemt in de {z}ee.', 'Opa eet {s}oep met {z}out.', 'De {v}ogel zit op een {v}uilnisbak.', 'Mijn {z}us heeft een nieuwe {f}iets.', 'In de {z}omer eten wij {f}ruit.', 'De {s}lak kruipt langs de {f}ontein.', 'Ik {f}luister iets tegen mijn {v}riend.', 'Er zit {z}and in mijn {s}ok.', 'De {v}linder vliegt naar de {z}onnebloem.', 'Op het {f}eest eten wij {z}oete taart.', 'De {s}pin zit in een {f}les.', 'Wij {z}ingen een lied voor de {f}ee.'];
/* G2-102 level 3: sentences to dictate */
module.exports.drieZin = ['De struik staat langs de straat.', 'Ik schrijf een tekst.', 'Oma koopt worst op de markt.', 'Eerst zet ik een streep.', 'Ik spring over de struik.', 'In de straat is een markt.', 'De eerste sprong is hoog.', 'Ik heb dorst op het strand.', 'De helft van de tekst is af.', 'Er zit een splinter in mijn duim.'];
/* G2-104 level 3: [sentence, cht or gt, why] */
module.exports.chtZin = [['De kat li… in het gras.', 'gt'], ['Ik zie sterren in de na….', 'cht'], ['Mama ze… dat ik mag spelen.', 'gt'], ['De maan geeft li….', 'cht'], ['De kip le… elke dag een ei.', 'gt'], ['Hij wa… op zijn vriend.', 'cht'], ['Zij la… om de clown.', 'cht'], ['Mijn jas li… op de grond.', 'gt'], ['De boot vaart door de gra….', 'cht'], ['Finn le… de kaarten op tafel.', 'gt'], ['Het kussen is za….', 'cht'], ['De juf ze… mijn naam.', 'gt'], ['Pas op in de bo….', 'cht'], ['Is dat verhaal e…?', 'cht']];
/* G2-107 and G2-108 level 3: [sentence with one mistake, wrong word, right word] */
module.exports.foutLang = [['De boomen zijn kaal.', 'boomen', 'bomen'], ['Wij loopen naar huis.', 'loopen', 'lopen'], ['De maanen van Mars zijn klein.', 'maanen', 'manen'], ['Ik drink een glas waater.', 'waater', 'water'], ['De schaapen staan in de wei.', 'schaapen', 'schapen'], ['In de zoomer is het warm.', 'zoomer', 'zomer'], ['De muuren zijn wit.', 'muuren', 'muren'], ['Mijn beenen zijn moe.', 'beenen', 'benen'], ['Zet het bord op taafel.', 'taafel', 'tafel']];
module.exports.foutKort = [['De katen spelen met een bal.', 'katen', 'katten'], ['Mijn soken zijn nat.', 'soken', 'sokken'], ['Ik eet een rode apel.', 'apel', 'appel'], ['Wij gaan op de bank ziten.', 'ziten', 'zitten'], ['De baker bakt brood.', 'baker', 'bakker'], ['Doe water in de emer.', 'emer', 'emmer'], ['Sem kan hard renen.', 'renen', 'rennen'], ['Twee kipen lopen los.', 'kipen', 'kippen'], ['De busen rijden snel.', 'busen', 'bussen'], ['De visen hebben honger.', 'visen', 'vissen']];
