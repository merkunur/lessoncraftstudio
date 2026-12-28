/**
 * da-lit-2-hjem.js: the Danish catalogue pages of six workshop types for 2. klasse (batch da-lit-2, 2026-12-28): is it a sentence (G1-501),
 * sentence halves (G1-502), read and answer (G1-504), true or not true (G1-505), en or et (G1-522), en stor / et stort (G2-486).
 * All texts are written for this batch.
 */
'use strict';
module.exports = {
  /* ------------------------------------------------------------------ G1-501 */
  HEL: ['Hunden graver et hul.', 'Vi spiser boller.', 'Toget er forsinket.', 'Min bror synger højt.', 'Regnen trommer på taget.', 'Ida har fået briller.', 'Katten sover på sofaen.', 'Bussen kommer snart.', 'Mor kører os hjem.', 'Æblet er helt modent.', 'De små leger i sandet.', 'Jeg kan binde sløjfer.'],
  /** the one who does it is there, but not what is done */
  UDENGOER: ['Den store brune hund.', 'En pose med boller.', 'Min bedste ven fra klassen.', 'Den lille røde bil.', 'Alle børnene i gården.', 'Kongen i det gamle slot.', 'De to grønne frøer.', 'Min mormors sorte kat.'],
  /** what is done is there, but not who does it */
  UDENHVEM: ['Løber meget hurtigt.', 'Spiser mange kager.', 'Sover under bordet.', 'Synger i badet.', 'Kører på cykel til skole.', 'Bygger en rede.', 'Hopper i vandpytterne.', 'Vinker til os.'],
  ANDET: ['Under den gamle bro.', 'Hver eneste morgen.', 'På taget af skuret.', 'Helt alene i mørket.', 'Ved siden af skolen.'],
  TO: [
    ['Vi bygger en hule den er stor.', 'Vi bygger en hule. Den er stor.'], ['Solen skinner jeg tager hat på.', 'Solen skinner. Jeg tager hat på.'], ['Katten mjaver den vil ind.', 'Katten mjaver. Den vil ind.'], ['Bolden ruller væk Noah løber efter.', 'Bolden ruller væk. Noah løber efter.'],
    ['Suppen er varm vi puster på den.', 'Suppen er varm. Vi puster på den.'], ['Ida ringer på ingen lukker op.', 'Ida ringer på. Ingen lukker op.'], ['Det er koldt jeg fryser.', 'Det er koldt. Jeg fryser.'],
  ],

  /* ------------------------------------------------------------------ G1-502 */
  HALV: [
    [['Fuglen bygger', 'en rede i træet.', 'rede'], ['Bageren sælger', 'friske boller.', 'bolle'], ['Kokken rører', 'rundt i gryden.', 'gryde'], ['Cyklen har', 'to hjul og en klokke.', 'cykel']],
    [['Edderkoppen spinder', 'et net.', 'net'], ['Farmor strikker', 'en vante af rødt garn.', 'vante'], ['Koen giver', 'mælk hver dag.', 'mælk'], ['Døren knirker,', 'når nogen lukker den op.', 'dør']],
    [['Solen står', 'op om morgenen.', 'sol'], ['Snedkeren saver', 'et bræt over.', 'sav'], ['Hønen lægger', 'et æg i halmen.', 'æg'], ['Jeg børster', 'tænder hver aften.', 'tandbørste']],
    [['Kaptajnen sejler', 'sit skib over havet.', 'skib'], ['Egernet gemmer', 'et agern i jorden.', 'agern'], ['Frisøren klipper', 'hår med en saks.', 'saks'], ['Raketten flyver', 'til månen.', 'raket']],
    [['Tandlægen trækker', 'en løs tand ud.', 'tand'], ['Giraffen spiser', 'blade fra et højt træ.', 'træ'], ['Gartneren planter', 'en rose.', 'rose'], ['Barnet puster', 'en ballon op.', 'ballon']],
  ],
  NAAR: [
    [['Når det regner,', 'tager jeg støvler på.'], ['Hvis du fryser,', 'kan du låne min trøje.'], ['Da klokken ringede,', 'løb alle ud at lege.'], ['Fordi cyklen var punkteret,', 'måtte vi gå hjem.']],
    [['Når jeg er tørstig,', 'drikker jeg et glas vand.'], ['Hvis lyset er rødt,', 'skal bilerne holde.'], ['Da det blev mørkt,', 'tændte far lampen.'], ['Fordi vinduet var åbent,', 'fløj fuglen ud.']],
    [['Når jeg skal sove,', 'slukker jeg lyset.'], ['Hvis du taber bolden,', 'er det min tur.'], ['Da filmen var slut,', 'gik vi ud af biografen.'], ['Fordi isen var smeltet,', 'spiste vi den med ske.']],
    [['Når bien kommer,', 'sidder jeg helt stille.'], ['Hvis du løber stærkt,', 'når du bussen.'], ['Da jeg fik feber,', 'blev jeg hjemme fra skole.'], ['Fordi bordet var vådt,', 'tørrede jeg det af med en klud.']],
    [['Når katten er sulten,', 'mjaver den ved skålen.'], ['Hvis du ryster træet,', 'falder æblerne ned.'], ['Da vandet kogte,', 'puttede farmor æggene i.'], ['Fordi huen var for lille,', 'fik min lillebror den.']],
  ],
  VAELG: [
    ['Jeg tager paraply med,', 'for det regner.', 'for solen skinner.'], ['Klokken er mange,', 'så vi skal i seng.', 'så vi har god tid.'], ['Suppen er for varm,', 'så jeg puster på den.', 'så jeg varmer den.'], ['Døren er låst,', 'men jeg har en nøgle.', 'men jeg har en sok.'],
    ['Ballonen fløj væk,', 'for snoren gik op.', 'for den var tung.'], ['Hunden gøede,', 'da det ringede på.', 'da den sov.'], ['Han fik plaster på,', 'fordi han var faldet.', 'fordi han var mæt.'], ['Isen smelter,', 'for solen er varm.', 'for det er koldt.'], ['Min cykel er punkteret,', 'så jeg går i skole.', 'så jeg cykler i skole.'], ['Bussen var kørt,', 'så vi måtte gå.', 'så vi nåede den.'],
  ],
  START: ['Når jeg kommer hjem,', 'Hvis jeg fandt en skat,', 'Da jeg var lille,', 'Når det sner,', 'Hvis jeg kunne flyve,', 'Fordi det var weekend,', 'Når jeg bliver stor,'],

  /* ------------------------------------------------------------------ G1-504: a = choose, b = write, c = think */
  LAES: [
    { t: 'Den grønne støvle', p: 'støvler', s: ['Asger finder en støvle på legepladsen. Den er fuld af vand. »Hvem går hjem med kun én støvle?« spørger han.', 'Fatima peger. Ved hegnet sidder en lille dreng med én støvle og én våd sok. »Den anden sad fast i mudderet,« siger drengen.', 'Asger hælder vandet ud, og Fatima finder en tør sok i sin taske. Nu kan drengen løbe igen.'],
      a: [['Hvor finder Asger støvlen?', 'på legepladsen', 'i skoven', 'i bussen'], ['Hvad er støvlen fuld af?', 'vand', 'sand', 'sten'], ['Hvad finder Fatima i sin taske?', 'en sok', 'en vante', 'et æble']], b: [['Hvor sidder den lille dreng?', 'ved hegnet'], ['Hvad sad støvlen fast i?', 'mudderet'], ['Hvem hælder vandet ud?', 'Asger'], ['Hvad kan drengen til sidst?', 'løbe igen']], c: ['Hvorfor har drengen brug for en tør sok?', 'Den anden sok er våd.'] },
    { t: 'Fars briller', p: 'spejl', s: ['Far leder efter sine briller. Han ser under sofaen og bag gardinet. Han ser endda i køleskabet!', '»Jeg kan ikke læse avisen uden dem,« sukker han. Malthe begynder at grine. »Hvad er der?« spørger far.', '»Se dig i spejlet,« siger Malthe. Far går ud på badeværelset. Dér får han øje på brillerne. De sidder oppe i håret!'],
      a: [['Hvad vil far læse?', 'avisen', 'en bog', 'et brev'], ['Hvem griner?', 'Malthe', 'mor', 'far'], ['Hvor er brillerne?', 'i håret', 'i køleskabet', 'under sofaen']], b: [['Hvor leder far først?', 'under sofaen'], ['Hvad er det mærkeligste sted, far leder?', 'i køleskabet'], ['Hvor hænger spejlet?', 'på badeværelset'], ['Hvem ved, hvor brillerne er?', 'Malthe']], c: ['Hvorfor griner Malthe?', 'Han kan se, at brillerne sidder i fars hår.'] },
    { t: 'Sofies potte', p: 'blad', s: ['Sofie sår et frø i en potte på altanen. Hver dag giver hun det lidt vand. Der sker ingenting i en hel uge. »Måske sover det,« siger lillebror.', 'Om natten blæser det, og potten vælter. Sofie vil feje jorden op. Så ser hun noget hvidt og tyndt. Frøet har fået en rod!', 'Hun lægger det tilbage i jorden. Nogle dage senere kommer der et grønt blad.'],
      a: [['Hvad giver Sofie frøet hver dag?', 'vand', 'sukker', 'mælk'], ['Hvad får potten til at vælte?', 'vinden', 'en kat', 'lillebror'], ['Hvad kommer der til sidst?', 'et blad', 'en blomst', 'et æble']], b: [['Hvor står potten?', 'på altanen'], ['Hvad tror lillebror, at frøet gør?', 'sover'], ['Hvad vil Sofie feje op?', 'jorden'], ['Hvad er hvidt og tyndt?', 'roden']], c: ['Hvordan ved Sofie, at frøet lever?', 'Det har fået en rod.'] },
    { t: 'Den forkerte bus', p: 'bus', s: ['Ella og hendes farfar skal i svømmehallen. De stiger på en blå bus og finder to gode pladser. Farfar falder i søvn.', 'Ella ser ud ad vinduet. Hun ser marker, køer og en mølle. »Farfar, der er ingen køer ved svømmehallen!« siger hun.', 'De har taget den forkerte bus. Chaufføren smiler. »Bliv siddende,« siger hun. »Jeg kører tilbage om fem minutter.«'],
      a: [['Hvor skal de hen?', 'i svømmehallen', 'i zoo', 'på biblioteket'], ['Hvad gør farfar i bussen?', 'sover', 'læser', 'spiser'], ['Hvilke dyr ser Ella?', 'køer', 'heste', 'får']], b: [['Hvilken farve har bussen?', 'blå'], ['Hvem opdager, at bussen er forkert?', 'Ella'], ['Hvor mange minutter skal de vente?', 'fem'], ['Hvem smiler?', 'chaufføren']], c: ['Hvordan finder Ella ud af, at bussen er forkert?', 'Der er køer uden for vinduet.'] },
    { t: 'En stille morgen', p: 'snemand', s: ['William vågner, og alt er helt stille. Han kan ikke høre én eneste bil. Han trækker gardinet til side. Hele gaden er hvid!', 'Bilerne ligner store boller med flormelis. William vil vække sin søster, men hendes seng er tom.', 'Så hører han latter nede fra gården. Hun har allerede bygget en snemand, og den har Williams hue på.'],
      a: [['Hvad ligner bilerne?', 'boller', 'biller', 'huse'], ['Hvor er Williams søster?', 'i gården', 'i sengen', 'i skole'], ['Hvad har snemanden på?', 'en hue', 'en vest', 'en jakke']], b: [['Hvad trækker William til side?', 'gardinet'], ['Hvilken farve har gaden?', 'hvid'], ['Hvad hører William fra gården?', 'latter'], ['Hvis hue er det?', 'Williams']], c: ['Hvad er der sket om natten?', 'Det har sneet.'] },
  ],

  /* ------------------------------------------------------------------ G1-505: ja / nej = [claim, line], ikke = not told */
  PASSER: [
    { t: 'Klassens fisk', p: 'fisk', s: ['Klassen har fået en guldfisk.', 'Den hedder Kaptajn Boble.', 'Den bor i et akvarium ved vinduet.', 'Hver morgen får den mad af en elev.', 'I dag er det Zaras tur.', 'Fisken svømmer op og venter.', '»Den kender mig,« siger Zara stolt.'],
      ja: [['Fisken bor ved vinduet.', 3], ['Zara giver mad i dag.', 5], ['Fisken får mad om morgenen.', 4]], nej: [['Fisken hedder Zara.', 2], ['Fisken får mad af læreren.', 4], ['Fisken gemmer sig for Zara.', 6]], ikke: ['Zara er otte år.', 'Akvariet var dyrt.'] },
    { t: 'Cykelturen', p: 'cykel', s: ['Oscar og hans mor cykler til stranden.', 'Vejen er lang, og solen skinner.', 'Ved broen punkterer Oscars cykel.', 'Mor har lappegrej og en pumpe med i tasken.', 'Efter ti minutter kører de videre.', 'Ved stranden køber de hver en is.', '»Verdens bedste is,« siger Oscar.'],
      ja: [['Mor har en pumpe med.', 4], ['De køber is ved stranden.', 6], ['Solen skinner på turen.', 2]], nej: [['Mors cykel punkterer.', 3], ['De cykler til skoven.', 1], ['Oscar kan ikke lide isen.', 7]], ikke: ['Oscar er syv år.', 'Mors cykel er blå.'] },
    { t: 'Bamsen på loftet', p: 'bamse', s: ['Amir og Ida rydder op på loftet.', 'Bag en kuffert ligger en bamse.', 'Den har kun ét øje.', '»Den er min!« siger farmor.', '»Jeg fik den, da jeg var fire år.«', 'Ida syr en knap på som nyt øje.', 'Nu sidder bamsen i farmors stol.'],
      ja: [['Bamsen lå bag en kuffert.', 2], ['Farmor var fire år, da hun fik den.', 5], ['Bamsen får en knap som øje.', 6]], nej: [['Bamsen er Amirs.', 4], ['Bamsen mangler begge øjne.', 3], ['Nu ligger bamsen i kufferten.', 7]], ikke: ['Bamsen hedder Brumme.', 'Amir får også en bamse.'] },
    { t: 'Musik i gården', p: 'tromme', s: ['Hver fredag er der musik i gården.', 'Fatima spiller på tromme.', 'Naboen spiller på trompet.', 'Den kan høres helt nede på gaden.', 'I fredags kom der en hund.', 'Den satte sig og hylede med.', 'Bagefter klappede alle.'],
      ja: [['Fatima spiller på tromme.', 2], ['Hunden hylede med.', 6], ['Trompeten kan høres på gaden.', 4]], nej: [['Der er musik hver mandag.', 1], ['Der kom en kat.', 5], ['Ingen klappede.', 7]], ikke: ['Hunden er brun.', 'Fatima øver sig hver dag.'] },
    { t: 'Kagen, der blev væk', p: 'kage', s: ['Storm og Agnes har bagt en kage.', 'De stiller den på bordet.', 'Så går de ud og leger.', 'Da de kommer ind, er fadet tomt.', 'På gulvet er der spor af poter.', 'Under stolen ligger hunden Buster.', 'Den har flødeskum på næsen.'],
      ja: [['Fadet er tomt, da de kommer ind.', 4], ['Hunden hedder Buster.', 6], ['Der er spor på gulvet.', 5]], nej: [['Agnes har bagt kagen alene.', 1], ['Buster ligger i sofaen.', 6], ['Buster har mel på næsen.', 7]], ikke: ['Kagen er til en fødselsdag.', 'De bager en ny kage.'] },
  ],

  /* ------------------------------------------------------------------ G1-522: word, article, plural */
  NAVNEORD: [
    ['bil', 'en', 'biler'], ['hat', 'en', 'hatte'], ['bog', 'en', 'bøger'], ['ko', 'en', 'køer'], ['stol', 'en', 'stole'], ['bold', 'en', 'bolde'], ['hue', 'en', 'huer'], ['nøgle', 'en', 'nøgler'], ['båd', 'en', 'både'],
    ['æble', 'et', 'æbler'], ['træ', 'et', 'træer'], ['bord', 'et', 'borde'], ['telt', 'et', 'telte'], ['æg', 'et', 'æg'], ['ur', 'et', 'ure'], ['skib', 'et', 'skibe'], ['glas', 'et', 'glas'], ['hjerte', 'et', 'hjerter'],
  ],
  ENET: [['Der holder _ bus.', 'en'], ['Vi bor i _ hus.', 'et'], ['Jeg fik _ brev i dag.', 'et'], ['Hun tegner _ sol.', 'en'], ['Vi så _ rådyr i skoven.', 'et'], ['Far køber _ avis.', 'en'], ['Der ligger _ svamp i vasken.', 'en'], ['De har _ akvarium.', 'et'], ['Må jeg få _ stykke kage?', 'et'], ['Kan du låne mig _ blyant?', 'en']],

  /* ------------------------------------------------------------------ G2-486: adjective: en form, et form, plural form */
  FORM: { stor: ['stor', 'stort', 'store'], høj: ['høj', 'højt', 'høje'], ny: ['ny', 'nyt', 'nye'], sød: ['sød', 'sødt', 'søde'], lang: ['lang', 'langt', 'lange'], rund: ['rund', 'rundt', 'runde'], gammel: ['gammel', 'gammelt', 'gamle'], rød: ['rød', 'rødt', 'røde'], kold: ['kold', 'koldt', 'kolde'], tung: ['tung', 'tungt', 'tunge'], flot: ['flot', 'flot', 'flotte'], blå: ['blå', 'blåt', 'blå'] },
  /** picture noun, article, an adjective that is true of the picture */
  SER: [['bold', 'en', 'rund'], ['hus', 'et', 'stor'], ['giraf', 'en', 'høj'], ['lam', 'et', 'sød'], ['slange', 'en', 'lang'], ['træ', 'et', 'høj'], ['kat', 'en', 'sød'], ['tog', 'et', 'lang'], ['elefant', 'en', 'stor'], ['ur', 'et', 'rund'], ['hval', 'en', 'stor'], ['reb', 'et', 'lang']],
  SKRIV: [['Vi har fået et _ bord.', 'ny', 1], ['Der er en _ kasse i gangen.', 'tung', 0], ['Hun har et _ hus.', 'gammel', 1], ['Jeg har en _ cykel.', 'ny', 0], ['Han tegner et _ hjerte.', 'rød', 1], ['Må jeg få et _ glas vand?', 'kold', 1], ['Det var en _ dag.', 'lang', 0], ['Vi købte et _ tæppe.', 'blå', 1], ['Farfar har en _ bil.', 'gammel', 0], ['De løb et _ løb.', 'lang', 1]],
  FLERTAL: [['Der står to _ huse.', 'høj', 2], ['Jeg fik et _ ur.', 'ny', 1], ['Hun har tre _ katte.', 'sød', 2], ['Vi så en _ hval.', 'stor', 0], ['Mine sko er _.', 'ny', 2], ['Der flyver fem _ balloner.', 'rød', 2], ['Det er et _ træ.', 'stor', 1], ['De har en _ båd.', 'gammel', 0], ['Mine fødder er _.', 'kold', 2], ['Jeg fandt en _ snor.', 'lang', 0]],
  FEJL: [['Der står et stor hus.', 'stor', 'stort'], ['Han har en gult hat på.', 'gult', 'gul'], ['Vi så et lillet skib.', 'lillet', 'lille'], ['Hun har et blå tørklæde.', 'blå', 'blåt'], ['Jeg fik en nyt cykel.', 'nyt', 'ny'], ['Det var et lang tog.', 'lang', 'langt'], ['Der løb to hvid kaniner.', 'hvid', 'hvide']],
};
