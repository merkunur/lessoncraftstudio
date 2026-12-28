/**
 * da-lit-1-skrive.js: writing, fact texts, signs and word groups for the last lessons of Danish 1. klasse (Batch da-lit-1,
 * 2026-12-28). Texts are our own; the facts are checked (sources: SOURCES.md of the batch). Words above trin 14 of the reading
 * series are read together first (the frame on the page).
 */
'use strict';
module.exports = {
  /** G1-730: sentences to space; the compound words stay together */
  RUM: ['Jeg har en bold.', 'Vi leger i haven.', 'Isen er kold.', 'Mor bager en stor kage til mig.', 'Ali ser en frø.', 'Katten sover på sofaen.', 'Du og jeg er venner.', 'Far læser.', 'Vi har en rosa bil.', 'Alma går i skole.', 'Han har en ny taske med.', 'Koen er stor.', 'Vi ser en gris i en bus.', 'Solen er varm.'],
  SAMMENSAT: [['Vi spiller fodbold.', 'fodbold', 'fod bold'], ['Ida har en rygsæk.', 'rygsæk', 'ryg sæk'], ['Der er en brandbil.', 'brandbil', 'brand bil'], ['Vi laver en snemand.', 'snemand', 'sne mand'], ['Han har en tandbørste.', 'tandbørste', 'tand børste'], ['Se, en skolebus!', 'skolebus', 'skole bus']],
  /** two words that belong together but stay two: [right, wrong] */
  TOORD: [['stor hund', 'storhund'], ['ny taske', 'nytaske'], ['rød bil', 'rødbil'], ['god mad', 'godmad'], ['lille kat', 'lillekat']],

  /** G1-708: [picture, name for the key, right sentence, wrong, wrong, verb] */
  GOER: [
    ['activities/jumping', 'hopper', 'Hun hopper højt.', 'Hun sover i sengen.', 'Hun spiser en is.', 'hopper'], ['activities/dancing', 'danser', 'Hun danser.', 'Hun læser en bog.', 'Hun sidder på en stol.', 'danser'],
    ['activities/reading', 'læser', 'Hun læser en bog.', 'Hun løber i skoven.', 'Hun bager boller.', 'læser'], ['activities/running', 'løber', 'Han løber hurtigt.', 'Han sover i et telt.', 'Han spiser suppe.', 'løber'],
    ['activities/singing', 'synger', 'Hun synger en sang.', 'Hun cykler i skole.', 'Hun sover i sengen.', 'synger'], ['activities/writing', 'skriver', 'Han skriver.', 'Han cykler i skole.', 'Han spiser en is.', 'skriver'],
    ['activities/swimming', 'svømmer', 'Han svømmer.', 'Han går i skoven.', 'Han bager en kage.', 'svømmer'], ['activities/soccer', 'spiller fodbold', 'Hun spiller fodbold.', 'Hun læser en bog.', 'Hun spiser en is.', 'spiller'],
    ['activities/baking', 'bager', 'Hun bager.', 'Hun svømmer.', 'Hun cykler.', 'bager'],
  ],

  /** G1-708 level 3: one more picture for every copy: [picture, name, the task] */
  EKSTRA: [['art:dannebrog-flagstang', 'Dannebrog', 'Flaget er ude, for nogen har fødselsdag. Hvad sker der? Skriv.'], ['weather/rainy', 'regn', 'Det regner, og I er på tur. Hvad sker der? Skriv.'], ['snemand', 'snemand', 'Snemanden har fået en hat. Hvem har givet den en hat? Skriv.'], ['kage', 'kage', 'Der er en kage på bordet. Hvem kommer? Skriv.'], ['måne', 'måne', 'Det er nat, og du er vågen. Hvad hører du? Skriv.']],

  /** G1-741: a note [lines] with questions [question, right, wrong, wrong] */
  SEDDEL: [
    { til: 'mor', fra: 'Ali', l: ['Hej mor!', 'Jeg er ude med Nora.', 'Vi leger i haven.', 'Hilsen Ali'], q: [['Hvem er sedlen til?', 'mor', 'Nora', 'Ali'], ['Hvor er Ali?', 'i haven', 'i skolen', 'i sengen']] },
    { til: 'farfar', fra: 'Emil', l: ['Hej farfar!', 'Vi har lånt din sav.', 'Du får den i morgen.', 'Hilsen Emil'], q: [['Hvem er sedlen fra?', 'Emil', 'farfar', 'mor'], ['Hvad har de lånt?', 'en sav', 'en bog', 'en bil']] },
    { til: 'Lina', fra: 'mor', l: ['Hej Lina!', 'Der er suppe i gryden.', 'Jeg kommer snart.', 'Hilsen mor'], q: [['Hvem er sedlen til?', 'Lina', 'mor', 'far'], ['Hvad er der i gryden?', 'suppe', 'fisk', 'grød']] },
    { til: 'far', fra: 'Omar', l: ['Hej far!', 'Min lampe er i stykker.', 'Kan du tage en ny med?', 'Hilsen Omar'], q: [['Hvem er sedlen fra?', 'Omar', 'far', 'Ida'], ['Hvad er i stykker?', 'en lampe', 'en bog', 'en bil']] },
    { til: 'Jonas', fra: 'mormor', l: ['Hej Jonas!', 'Jeg er ude at cykle.', 'Kagen er til dig.', 'Hilsen mormor'], q: [['Hvem er sedlen til?', 'Jonas', 'mormor', 'Ida'], ['Hvad er til Jonas?', 'en kage', 'en bold', 'en cykel']] },
  ],
  /** packing list: things that belong in the bag, and things that do not */
  PAKKE: ['flaske', 'hue', 'vanter', 'sokker', 'trøje', 'lygte', 'kort', 'æble', 'telt', 'støvler'], IKKE: ['fjernsyn', 'sofa', 'klaver', 'seng', 'dør', 'stol', 'reol', 'traktor'],

  /** G1-750: three pictures and the words that help */
  TRE: [
    { b: ['weather/rainy', 'weather/puddle', 'weather/rainbow'], n: ['det regner', 'en vandpyt', 'en regnbue'], ord: ['pyt', 'våd', 'sol', 'støvler'] },
    { b: ['activities/hiking', 'activities/camping', 'måne'], n: ['på tur med rygsæk', 'telt og bål', 'nat'], ord: ['tur', 'telt', 'bål', 'nat'] },
    { b: ['æg', 'activities/baking', 'kage'], n: ['et æg', 'vi bager', 'en kage'], ord: ['æg', 'mel', 'rører', 'smager'] },
    { b: ['winter/shovel', 'snemand', 'kop'], n: ['en skovl', 'en snemand', 'en varm kop'], ord: ['sne', 'hue', 'kold', 'varm'] },
    { b: ['activities/playground', 'activities/swimming', 'is'], n: ['på legepladsen', 'i vandet', 'en is'], ord: ['leger', 'bader', 'is', 'sol'] },
  ],

  /** G1-742: a short text of a child; fejl = the same text with three slips */
  UDKAST: [
    { l: ['Jeg har en kat.', 'Den er grå.', 'Den sover på min seng.'], mere: ['Hvad hedder den?', 'Hvad kan den lide?'], fejl: ['jeg har en kat.', 'Den ergrå.', 'Den sover på min seng'] },
    { l: ['Vi var på tur.', 'Der var en pyt.', 'Jeg blev våd.'], mere: ['Hvem var med?', 'Var det sjovt?'], fejl: ['Vivar på tur.', 'der var en pyt.', 'Jeg blev våd'] },
    { l: ['Mormor har fødselsdag.', 'Vi bager en kage.', 'Den er stor.'], mere: ['Hvad er der i kagen?', 'Hvem kommer?'], fejl: ['Mormor har fødselsdag', 'vi bager en kage.', 'Den erstor.'] },
    { l: ['Jeg har en ny cykel.', 'Den er blå.', 'Jeg kan køre hurtigt.'], mere: ['Hvor kører du hen?', 'Hvem kører du med?'], fejl: ['Jeg haren ny cykel.', 'Den er blå', 'jeg kan køre hurtigt.'] },
    { l: ['Vi spiller bold.', 'Ali har bolden.', 'Han skyder den højt op.'], mere: ['Hvor er I?', 'Bliver det mål?'], fejl: ['vi spiller bold.', 'Ali har bolden', 'Hanskyder den højt op.'] },
  ],
  TITEL: ['Et dyr, jeg kan lide', 'Det bedste, jeg ved', 'Noget sjovt, der skete', 'Ude i frikvarteret', 'En god ven'],

  /** G1-743: words to find on the keyboard */
  TAST: ['øre', 'måne', 'bær', 'båd', 'løve', 'bål', 'dør', 'nål', 'gås', 'pære', 'høne', 'fly', 'sæl', 'frø'], TASTSAET: ['Jeg ser en måne.', 'Vi har en båd.', 'Løven er stor.', 'Bjørnen spiser bær.', 'Døren er blå.'],

  /** G1-744: a story and a fact text about the same animal */
  PAR: [
    { p: 'egern', dyr: 'egern', f: { t: 'Nødde er sur', l: ['Nødde sidder i toppen af et træ.', '»Hvem har taget mine kogler?« råber hun.', 'Så ler en krage.', '»Din mave er jo fuld!« siger den.'] }, s: { t: 'Egern', l: ['Egern bygger rede i træer.', 'De spiser frø fra kogler.', 'De spiser også nødder.', 'Halen er lang og blød.'] }, q: [['Hvad spiser egern?', 'frø fra kogler', 'fisk', 'boller'], ['Hvem ler ad Nødde?', 'en krage', 'en ræv', 'en myre']] },
    { p: 'får', dyr: 'får', f: { t: 'Rosa vil have kage', l: ['Fåret Rosa er træt af græs.', '»I dag vil jeg have kage!« siger hun.', 'Hun går lige ind i en butik.', '»Mæ!« råber damen ved kassen.'] }, s: { t: 'Får', l: ['Får har tyk uld.', 'Ulden kan blive til garn.', 'Om sommeren spiser de græs.', 'Fårets unge er et lam.'] }, q: [['Hvad kan ulden blive til?', 'garn', 'kage', 'mælk'], ['Hvad vil Rosa have?', 'kage', 'græs', 'uld']] },
    { p: 'myre', dyr: 'myrer', f: { t: 'Bitte skal på ferie', l: ['Myren Bitte skal på ferie.', 'Hun pakker en krumme og en sok.', '»Jeg er træt af at bære«, siger hun.', 'Så lægger hun sig i solen og sover.'] }, s: { t: 'Myrer', l: ['Myrer har seks ben.', 'Der bor mange myrer i en tue.', 'De kan bære store ting.', 'Når det er koldt, er de nede i jorden.'] }, q: [['Hvor bor der mange myrer?', 'i en tue', 'i en taske', 'i en sø'], ['Hvad pakker Bitte?', 'en krumme og en sok', 'en hue og en bog', 'en is']] },
    { p: 'frø', dyr: 'frøer', f: { t: 'Frode vil være konge', l: ['Frøen Frode vil være konge.', '»Jeg mangler en krone«, siger han.', 'Musen laver en af papir.', '»Se mig!« råber Frode og hopper i søen.'] }, s: { t: 'Frøer', l: ['Mange frøer er brune eller grønne.', 'De kan hoppe langt.', 'De spiser fluer og orme.', 'De lægger æg i vand.'] }, q: [['Hvad spiser frøer?', 'fluer og orme', 'nødder', 'kager'], ['Hvem laver en krone?', 'en mus', 'en ræv', 'en løve']] },
    { p: 'ugle', dyr: 'ugler', f: { t: 'Una og natten', l: ['Uglen Una er bange, når det er nat.', '»Vil nogen tænde en lampe?« spørger hun.', 'Så kommer månen frem.', '»Tak!« siger Una.'] }, s: { t: 'Ugler', l: ['Mange ugler er ude, når det er nat.', 'De spiser mus.', 'Nogle bor i et hul i et træ.', 'De kan se godt, når det er mørkt.'] }, q: [['Hvad spiser ugler?', 'mus', 'kager', 'blade'], ['Hvad vil Una have?', 'en lampe', 'en hue', 'en sang']] },
  ],
  /** single sentences: s = from a fact text, f = from a story */
  SLAGS: [['Ræve har en lang og blød hale.', 's'], ['»Jeg vil være konge!« siger ræven.', 'f'], ['En frø lægger æg i vand.', 's'], ['Frøen tager sin hat på og går.', 'f'], ['Æbler vokser på træer.', 's'], ['En ko spiser græs.', 's'], ['Koen ringer til mormor.', 'f'], ['En myre har seks ben.', 's'], ['Bussen er sur og vil ikke stoppe.', 'f']],

  /** G1-745: fact texts; q = questions, ja = [statement, true?] */
  FAKTA: [
    { t: 'Ræven', p: 'ræv', l: ['Ræven bor i skoven.', 'Nogle ræve bor i byen.', 'Halen er lang og blød.', 'Ræven spiser mus, æg og bær.', 'Den graver et langt hul, som hedder en grav.', 'Ungerne kommer i marts. De hedder hvalpe.'], q: [['Hvordan er halen?', 'lang og blød', 'kort og hård', 'våd'], ['Hvad spiser ræven?', 'mus, æg og bær', 'græs og blade', 'kun fisk'], ['Hvad hedder ungerne?', 'hvalpe', 'lam', 'kalve'], ['Hvornår kommer ungerne?', 'i marts', 'i juli', 'til jul']], ja: [['Ræve kan bo i byen.', true], ['Ræven har ingen hale.', false], ['Ræven kan grave.', true], ['Ræven spiser kun græs.', false]] },
    { t: 'Solsorten', p: 'solsort', l: ['Solsorten er en fugl, vi ser i haven.', 'Hannen er sort og har et gult næb.', 'Hunnen er brun.', 'Solsorten spiser orme, snegle og bær.', 'Den bygger rede i en busk eller i et træ.', 'Den synger flot, når det er morgen og aften.'], q: [['Hvor ser vi solsorten?', 'i haven', 'i vandet', 'i en tue'], ['Hvad spiser solsorten?', 'orme, snegle og bær', 'mus og fisk', 'kun blade'], ['Hvilken farve har hunnen?', 'brun', 'gul', 'rød'], ['Hvor bygger den rede?', 'i en busk eller i et træ', 'i sneen', 'på en sten']], ja: [['Hannen har et gult næb.', true], ['Hunnen er sort.', false], ['Solsorten spiser orme.', true], ['Solsorten kan ikke synge.', false]] },
    { t: 'Sælen', p: 'sæl', l: ['Sælen bor i havet.', 'Den spiser fisk.', 'Sælen kan dykke langt ned.', 'Den kan også ligge på land og hvile sig.', 'Sælen har et lag af fedt, der varmer.', 'Vi har mange sæler i Danmark.'], q: [['Hvor bor sælen?', 'i havet', 'i skoven', 'i en tue'], ['Hvad spiser sælen?', 'fisk', 'græs', 'nødder'], ['Hvad gør sælen på land?', 'Den hviler sig.', 'Den graver et hul.', 'Den bygger rede.'], ['Hvad er det, der varmer sælen?', 'et lag af fedt', 'en trøje', 'sneen']], ja: [['Sælen spiser fisk.', true], ['Sælen bor i et træ.', false], ['Sælen kan dykke.', true], ['Sælen spiser græs.', false]] },
    { t: 'Frøen', p: 'frø', l: ['Mange frøer er brune eller grønne.', 'Frøen lægger sine æg i vand.', 'Ud af æggene kommer små dyr med hale.', 'De har ikke ben.', 'Så får de ben, og halen forsvinder.', 'Nu er de frøer og kan hoppe på land.'], q: [['Hvor lægger frøen sine æg?', 'i vand', 'i et træ', 'i en tue'], ['Hvad har de små dyr?', 'en hale', 'fjer', 'et næb'], ['Hvad forsvinder?', 'halen', 'benene', 'maven'], ['Hvad kan de, når de er frøer?', 'hoppe på land', 'flyve', 'synge en sang']], ja: [['De små dyr har hale.', true], ['Frøen lægger æg i sneen.', false], ['En frø kan hoppe.', true], ['Alle frøer er blå.', false]] },
    { t: 'Pindsvinet', p: 'pindsvin', l: ['Et pindsvin har mange pigge på ryggen.', 'Er det bange, ruller det sig sammen.', 'Så er det som en bold.', 'Det går ud, når det er nat.', 'Det spiser biller, orme og snegle.', 'Når det er vinter, sover det længe.'], q: [['Hvad har et pindsvin på ryggen?', 'pigge', 'fjer', 'uld'], ['Hvornår går det ud?', 'når det er nat', 'når det er vinter', 'aldrig'], ['Hvad spiser det?', 'biller, orme og snegle', 'græs og blade', 'kogler'], ['Hvad gør det om vinteren?', 'Det sover.', 'Det bader.', 'Det bygger et hus.']], ja: [['Et pindsvin kan rulle sig sammen.', true], ['Et pindsvin er ude hele vinteren.', false], ['Et pindsvin spiser snegle.', true], ['Et pindsvin har fjer på ryggen.', false]] },
  ],

  /** G1-746: a small page with heading, picture and caption */
  SIDE: [
    { over: 'Får', p: 'får', l: ['Får har tyk uld.', 'Vi klipper ulden og laver garn.', 'Så kan vi strikke en trøje.'], bt: 'Et får med meget uld', btx: ['En ko, der sover bag en sten', 'En bil i byen'], ox: ['Køer', 'Garn'] },
    { over: 'Æbler', p: 'æble', l: ['Æbler vokser på træer.', 'Når de er modne, kan vi plukke dem.', 'Vi kan spise dem eller lave saft.'], bt: 'Et rødt æble', btx: ['En stor fisk i en sø', 'Et tomt glas'], ox: ['Pærer', 'Saft'] },
    { over: 'Telte', p: 'telt', l: ['Et telt er som et lille hus af stof.', 'Vi sætter det op med stænger.', 'I et telt kan du sove på tur.'], bt: 'Et telt, der er sat op', btx: ['En kat, der sover på en stol', 'To støvler'], ox: ['Huse', 'Skov'] },
    { over: 'Måger', p: 'måge', l: ['Mange måger bor ved havet.', 'De spiser fisk, æg og orme.', 'Unge måger er brune.'], bt: 'En hvid og grå måge', btx: ['En myre', 'En løve'], ox: ['Fisk', 'Ugler'] },
    { over: 'Kaniner', p: 'kanin', l: ['Kaniner har lange ører.', 'De spiser græs og blade.', 'De graver gange, som de bor i.'], bt: 'En kanin med lange ører', btx: ['En løve, der brøler højt', 'En rosa trøje'], ox: ['Harer', 'Græs'] },
  ],

  /** G1-747: what a reader says, and the trick it is */
  TRICKS: [['Jeg siger én lyd ad gangen.', 'lyd'], ['Jeg sætter lydene sammen: s, o, l.', 'lyd'], ['Jeg læser sætningen en gang til.', 'igen'], ['Jeg går tilbage til starten af linjen.', 'igen'], ['Jeg siger å i stedet for o. Nu bliver det til et ord!', 'vokal'], ['Jeg siger en anden lyd til bogstavet i. Så passer ordet.', 'vokal'], ['Jeg rækker hånden op.', 'spoerg'], ['Jeg beder Ella om hjælp.', 'spoerg']],
  /** a word read wrong: [sentence, wrong word, right word, decoy] */
  FEJL: [['Katten tager en hus.', 'hus', 'mus', 'bil'], ['Han drikker af en kap.', 'kap', 'kop', 'kat'], ['Vi sejler i en bid.', 'bid', 'båd', 'bus'], ['Jeg sover i en sang.', 'sang', 'seng', 'sok'], ['Far steger en fest.', 'fest', 'fisk', 'fod'], ['Vi bager en kåbe.', 'kåbe', 'kage', 'kasse'], ['Far har en kat på hovedet.', 'kat', 'hat', 'hest'], ['Vi læser i en bøg.', 'bøg', 'bog', 'bus']],

  /** G1-748: four facts, each with a wrong one */
  DYR: [
    { n: 'Ræven', p: 'ræv', ud: ['rød med lang hale', 'grøn og glat'], bor: ['i en grav', 'i et træ'], spiser: ['mus', 'græs'], kan: ['grave', 'flyve'] }, { n: 'Frøen', p: 'frø', ud: ['lille og glat', 'større end en hest'], bor: ['nær ved vand', 'i sneen'], spiser: ['fluer', 'kogler'], kan: ['hoppe', 'flyve'] },
    { n: 'Pindsvinet', p: 'pindsvin', ud: ['lille med pigge', 'stort med fjer'], bor: ['under en busk', 'i en sø'], spiser: ['snegle', 'kogler'], kan: ['rulle sig sammen', 'flyve'] }, { n: 'Mågen', p: 'måge', ud: ['hvid og grå', 'rød og blå'], bor: ['ved havet', 'i en tue'], spiser: ['fisk', 'græs'], kan: ['flyve', 'strikke'] },
    { n: 'Sælen', p: 'sæl', ud: ['tyk og glat', 'lille med fjer'], bor: ['i havet', 'i skoven'], spiser: ['fisk', 'græs'], kan: ['dykke', 'flyve'] },
  ],

  /** G1-749: picture instructions; the drawings are made in the page module */
  OPSKRIFT: [
    { t: 'Mad til fuglene', k: 'fugl', brug: ['en tom mælkekarton', 'en saks', 'en pind', 'fuglefrø', 'snor'], l: ['Klip et hul.', 'Stik en pind ind.', 'Kom frø i.', 'Hæng den op.'], q: [['Hvad skal du klippe?', 'et hul', 'en pind', 'en bus'], ['Hvad skal du komme i?', 'frø', 'is', 'sokker']], merk: 'Brug færdigt fuglefrø uden nødder, hvis nogen i klassen har allergi. En voksen hjælper med at klippe. Hæng foderet højt, og gør kartonen ren tit. Fuglene har mest brug for foderet fra november til marts. Lav kartonen nu, og hæng den op, når det bliver koldt.' },
    { t: 'Så karse', k: 'karse', brug: ['en kop', 'vat', 'karsefrø', 'vand'], l: ['Læg vat i koppen.', 'Hæld lidt vand på.', 'Drys frø ud over.', 'Vent en uge. Klip, og spis!'], q: [['Hvad skal du først lægge i koppen?', 'vat', 'frø', 'suppe'], ['Hvor længe skal du vente?', 'en uge', 'en time', 'et år']], merk: 'Hold vattet fugtigt, og stil koppen i vindueskarmen. Karsen er klar efter cirka en uge. Tjek allergier i klassen, før I smager.' },
    { t: 'Lav en rasle', k: 'rasle', brug: ['en tom flaske', 'ris', 'tape', 'papir'], l: ['Hæld ris i flasken.', 'Skru låget på.', 'Sæt papir på med tape.', 'Ryst, og syng!'], q: [['Hvad skal du komme i flasken?', 'ris', 'vand', 'mælk'], ['Hvad gør du til sidst?', 'Ryster og synger.', 'Spiser.', 'Sover.']], merk: 'Brug en lille, tom flaske med skruelåg, og lad en voksen skrue låget fast. De rå riskorn er ikke til at spise.' },
    { t: 'Lav en ostemad', k: 'ost', brug: ['rugbrød', 'smør', 'ost', 'en smørekniv'], l: ['Tag et stykke brød.', 'Smør det med smør.', 'Læg ost på.', 'Spis din mad!'], q: [['Hvad skal du smøre på?', 'smør', 'sand', 'maling'], ['Hvad smører du?', 'et stykke brød', 'en bil', 'en hånd']], merk: 'Vask hænder først. Tjek allergier i klassen: brød, smør og ost kan byttes ud. Pynt gerne med agurk.' },
    { t: 'Lav saft', k: 'saft', brug: ['en kande', 'saft', 'vand', 'en ske', 'glas'], l: ['Hæld saft i kanden.', 'Hæld vand i.', 'Rør rundt.', 'Hæld op i et glas.'], q: [['Hvad gør du, når der er vand i?', 'Rører rundt.', 'Klipper.', 'Sover.'], ['Hvor hælder du saften op til sidst?', 'i et glas', 'i en sok', 'i en kasse']], merk: 'Læs på flasken, hvor meget vand der skal i. Tjek allergier i klassen. En voksen hælder, hvis kanden er tung.' },
  ],

  /** G1-970: [sign, what it tells us, wrong, wrong] */
  SKILTE: [
    ['Lukket', 'Du kan ikke gå ind nu.', 'Her får du mad.', 'Her er der fest.'], ['Våd maling', 'Rør ikke!', 'Her kan du sidde.', 'Løb hurtigt!'], ['Tag skoene af', 'Gå i sokker her.', 'Tag støvler på.', 'Her kan du bade.'], ['Fødselsdag i dag', 'En har fødselsdag.', 'Det er nat.', 'Vi er på tur.'],
    ['Stille!', 'Råb ikke her.', 'Syng højt!', 'Hop og dans!'], ['Løb ikke', 'Gå roligt her.', 'Løb om kap!', 'Sov her.'], ['Toilet', 'Her kan du tisse.', 'Her er der en bus.', 'Her får du is.'], ['Tag en bolle!', 'Du må spise en.', 'Du skal vente her.', 'Du må ikke gå ind.'],
    ['Pas på hunden', 'Her bor en hund.', 'Her bor en kat.', 'Her får du is.'], ['Træk', 'Træk i døren.', 'Skub til døren.', 'Døren er malet.'],
  ],
  /** a child writes a sign: what for */
  NYTSKILT: ['Du vil have, at alle er stille.', 'Du har bagt boller til klassen.', 'Du bygger et højt tårn.', 'Trappen er våd.', 'I spiller et skuespil i morgen.', 'Du har fundet en vante.'],

  /** G2-651: word groups */
  FAELLES: { frugt: ['æble', 'pære', 'banan', 'blomme', 'appelsin', 'kiwi'], 'tøj': ['trøje', 'bukser', 'jakke', 'sok', 'hue', 'kjole'], 'værktøj': ['hammer', 'sav', 'tang', 'skruetrækker'], 'møbler': ['stol', 'seng', 'sofa', 'reol', 'bord'], dyr: ['kat', 'ko', 'hest', 'gris', 'får', 'ræv'] },
};
