/**
 * no-lit-2-ord.js: words and sentences of the spelling and sentence pages of Norwegian 2. trinn (Batch no-lit-2, 2026-12-22).
 * Spelling: Bokmålsordboka (ordbøkene.no). One form for the whole pack: «en» in the indefinite of feminine nouns, «-a» in the
 * definite (en bok, boka), preteritum with -et (hoppet).
 */
'use strict';
module.exports = {
  /** G2-703: long and short vowels, all with a picture of their own */
  LANG: ['båt', 'sol', 'løk', 'bil', 'hus', 'mus', 'bok', 'rev', 'måne', 'pære', 'lue', 'kniv', 'brev', 'kake', 'fly', 'drage'],
  KORT: ['katt', 'sopp', 'hytte', 'hatt', 'sokk', 'ball', 'buss', 'munn', 'kopp', 'bøtte', 'egg', 'fisk', 'hest', 'nøkkel', 'edderkopp', 'lampe'],
  LESLANG: ['mase', 'rope', 'bake', 'fin', 'sur', 'dyr', 'måte', 'søt', 'bade', 'lese', 'blå', 'ute', 'male', 'krone', 'hale', 'røre'],
  LESKORT: ['masse', 'hoppe', 'bakke', 'finn', 'surre', 'fylle', 'måtte', 'søtt', 'pakke', 'vaske', 'blåse opp', 'vente', 'hilse', 'kasse', 'danse', 'rolle'],
  /** G2-704: [word, with one consonant or two the wrong way, the letters that are missing, the word with a gap] */
  DOBBEL: [['katt', 'kat', 'tt', 'ka_'], ['hatt', 'hat', 'tt', 'ha_'], ['sopp', 'sop', 'pp', 'so_'], ['kopp', 'kop', 'pp', 'ko_'], ['ball', 'bal', 'll', 'ba_'], ['buss', 'bus', 'ss', 'bu_'], ['egg', 'eg', 'gg', 'e_'], ['tann', 'tan', 'nn', 'ta_'], ['munn', 'mun', 'nn', 'mu_'], ['hytte', 'hyte', 'tt', 'hy_e'], ['bøtte', 'bøte', 'tt', 'bø_e'], ['bille', 'bile', 'll', 'bi_e'], ['teppe', 'tepe', 'pp', 'te_e'], ['tromme', 'trome', 'mm', 'tro_e'], ['penn', 'pen', 'nn', 'pe_'], ['vott', 'vot', 'tt', 'vo_'], ['trapp', 'trap', 'pp', 'tra_'], ['glass', 'glas', 'ss', 'gla_']],
  ENKEL: [['båt', 'bått', 't', 'bå_'], ['bil', 'bill', 'l', 'bi_'], ['mus', 'muss', 's', 'mu_'], ['sol', 'soll', 'l', 'so_'], ['hus', 'huss', 's', 'hu_'], ['måne', 'månne', 'n', 'må_e'], ['pære', 'pærre', 'r', 'pæ_e'], ['kake', 'kakke', 'k', 'ka_e'], ['rose', 'rosse', 's', 'ro_e'], ['ape', 'appe', 'p', 'a_e']],
  /** mend: [sentence with a wrong word, the wrong word, the right one] */
  FEILDOBBEL: [['Katen sover i en kurv.', 'Katen', 'Katten'], ['Vi har en ny hyte på fjellet.', 'hyte', 'hytte'], ['Jeg så en bile på en stein.', 'bile', 'bille'], ['Mamma har en blå hat.', 'hat', 'hatt'], ['Bilen kjørte i en bake.', 'bake', 'bakke'], ['Jonas soller seg på brygga.', 'soller', 'soler'], ['Det er en rød katte på taket.', 'katte', 'katt'], ['Vi baker en stor kakke.', 'kakke', 'kake'], ['Han hoper over en dam.', 'hoper', 'hopper'], ['Musen spiser osten i bussen til Ida.', 'Musen', 'Musa']],
  /** G2-705: [word, wrong] */
  ULIKE: [['fisk', 'fissk'], ['melk', 'mellk'], ['hest', 'hesst'], ['lampe', 'lammpe'], ['saks', 'sakks'], ['lykt', 'lykkt'], ['hanske', 'hannske'], ['kart', 'karrt'], ['blomst', 'blommst'], ['kurv', 'kurrv'], ['slange', 'slannge'], ['maske', 'masske']],
  LIKE: [['katt', 'kat'], ['sopp', 'sop'], ['buss', 'bus'], ['hytte', 'hyte'], ['flagg', 'flag'], ['tann', 'tan'], ['sokk', 'sok'], ['bøtte', 'bøte'], ['ball', 'bal'], ['klokke', 'kloke'], ['jakke', 'jake'], ['hammer', 'hamer']],
  ULIKELES: ['vaske', 'hente', 'kaste', 'danse', 'hilse', 'saft', 'sulten', 'tynt', 'post', 'gamle', 'varme', 'elske'], LIKELES: ['hoppe', 'sitte', 'rulle', 'bygge', 'pusse', 'trøtt', 'snill', 'grønn', 'takk', 'smått', 'finne', 'ligge'],
  /** G2-706: [long word, short word, sentence for the long one, sentence for the short one] */
  PAR: [['tak', 'takk', 'En måke sitter på et _.', 'Si _ for maten.'], ['pen', 'penn', 'Jakka er ny og _.', 'Skriv navnet ditt med en _.'], ['hat', 'hatt', 'Han var full av sinne og _.', 'Bestefar har en _ på hodet.'], ['fin', 'finn', 'Tegningen din er _!', 'Let godt, og _ nøkkelen!'], ['bil', 'bille', 'Vi kjører til byen i _.', 'En _ har seks bein.'], ['pute', 'putte', 'Jeg sover med en myk _.', 'Kan du _ boka i sekken?'], ['lete', 'lette', 'Vi må _ etter lua.', 'Flyet skal _ nå.'], ['kule', 'kulle', 'Snømannen har en stor _ nederst.', 'Pappa sliter med en _ på ti kuler.'], ['mase', 'masse', 'Ikke _, vi kommer snart!', 'På stranda er det _ stein.'], ['våt', 'vott', 'Lua er _ av snø.', 'Jeg har mistet en _.']],
  /** G2-707: [word, wrong, gap] */
  KK: [['sokk', 'sok', 'kk', 'so_'], ['sekk', 'sek', 'kk', 'se_'], ['klokke', 'kloke', 'kk', 'klo_e'], ['dukke', 'duke', 'kk', 'du_e'], ['jakke', 'jake', 'kk', 'ja_e'], ['krukke', 'kruke', 'kk', 'kru_e'], ['nøkkel', 'nøkel', 'kk', 'nø_el'], ['sykkel', 'sykel', 'kk', 'sy_el'], ['ryggsekk', 'ryggsek', 'kk', 'ryggse_']],
  K1: [['bok', 'bokk', 'k', 'bo_'], ['løk', 'løkk', 'k', 'lø_'], ['kake', 'kakke', 'k', 'ka_e'], ['måke', 'måkke', 'k', 'må_e'], ['rake', 'rakke', 'k', 'ra_e'], ['kråke', 'kråkke', 'k', 'krå_e'], ['fisk', 'fiskk', 'k', 'fis_'], ['melk', 'melkk', 'k', 'mel_']],
  KSETN: [['Du må si _ når du får noe.', 'takk', ['tak']], ['Fuglen sitter på et _.', 'tak', ['takk']], ['Geita og den store _ går ute.', 'bukken', ['buken']], ['Vi kan _ en kake.', 'bake', ['bakke']], ['Sykkelen ruller ned en _.', 'bakke', ['bake']], ['Jeg har vondt i magen og i _.', 'buken', ['bukken']], ['Kan du _ inn gaven?', 'pakke', ['pake']], ['Kom og _ på hytta vår!', 'se', ['sekk']], ['Suppa vil _ over!', 'koke', ['kokke']], ['Pappa er _ på en restaurant.', 'kokk', ['kok']]],
  /** G2-708: m at the end, mm between vowels: [base, longer form, sentence with a gap for the base, sentence with a gap for the longer form] */
  M: [['hjem', 'hjemme', 'Nå går vi _.', 'Er du _ i dag?'], ['rom', 'rommet', 'Vi har et stort _.', 'Kom inn i _ mitt!'], ['drøm', 'drømmen', 'I natt hadde jeg en rar _.', 'I _ kunne jeg fly.'], ['lam', 'lammet', 'Sauen har fått et _.', '_ er helt mykt.'], ['kam', 'kammen', 'Har du en _ til håret?', '_ ligger ved speilet.'], ['tom', 'tomme', 'Koppen er _.', 'Vi setter bort de _ flaskene.'], ['dum', 'dumme', 'Er sauen klok eller _?', 'Du kan ikke være _, du som er så lur!'], ['svøm', 'svømme', '_ til meg!', 'Jeg lærer å _.'], ['klem', 'klemme', 'Jeg får en _ av mormor.', 'Mormor vil _ meg.'], ['kom', 'komme', 'I går _ onkel.', 'I morgen vil onkel _.']],
  MFEIL: [['hjemm', 'hjem'], ['drømm', 'drøm'], ['lamm', 'lam'], ['romm', 'rom'], ['hjeme', 'hjemme'], ['svøme', 'svømme'], ['tomm', 'tom'], ['kome', 'komme'], ['kamm', 'kam'], ['tome', 'tomme']],
  /** G2-709: five dictations: ten words (l long, s short), two sentences */
  DIKTAT: [
    { ord: ['sol', 'katt', 'båt', 'hytte', 'mus', 'sopp', 'melk', 'pære', 'buss', 'hest'], setn: ['Katten sover på en stol.', 'Vi tar bussen til hytta.'] },
    { ord: ['bil', 'ball', 'kake', 'bøtte', 'fisk', 'rev', 'hatt', 'lampe', 'måne', 'munn'], setn: ['Reven løper over en bakke.', 'Hun har en rosa hatt.'] },
    { ord: ['bok', 'sokk', 'saft', 'måke', 'teppe', 'hus', 'penn', 'vaske', 'bake', 'egg'], setn: ['Boka ligger på et teppe.', 'Måka tar maten min!'] },
    { ord: ['løk', 'kopp', 'bade', 'jakke', 'mil', 'post', 'glass', 'fin', 'tromme', 'saks'], setn: ['Jakka henger på en krok.', 'Emil spiller på tromme.'] },
    { ord: ['hav', 'takk', 'rose', 'klokke', 'hylle', 'dyr', 'hoppe', 'kart', 'søt', 'tann'], setn: ['Klokka er ti over tre.', 'Et lite dyr hopper i snøen.'] },
  ],
  /** G2-725: [sentence without its mark, the mark] */
  TEGN: [['Hva heter hunden din', '?'], ['Vi spiser fisk i dag', '.'], ['Au, det var vondt', '!'], ['Hurra for deg', '!'], ['Kan du vente litt', '?'], ['Bussen kommer klokka åtte', '.'], ['Hvor er skoene mine', '?'], ['Se opp, det kommer en bil', '!'], ['Mamma leser en bok', '.'], ['Så gøy at du kom', '!'], ['Er du trøtt', '?'], ['Saueflokken går i fjellet', '.'], ['Hjelp, jeg faller', '!'], ['Hvem har lua mi', '?'], ['Snøen smelter i april', '.'], ['Gratulerer med dagen', '!'], ['Vil du ha mer suppe', '?'], ['Tuva sitter ved vinduet', '.']],
  /** small talks without marks: [sentence, mark] */
  SAMTALE: [[['Hei, Omar', '!'], ['Hvor skal du', '?'], ['Jeg skal på trening', '.'], ['Får jeg være med', '?'], ['Ja, så klart', '!']], [['Er det noen hjemme', '?'], ['Ja, jeg er på kjøkkenet', '.'], ['Au, den er varm', '!'], ['Hva lager du', '?'], ['Jeg steker vafler', '.']], [['Se, det snør', '!'], ['Skal vi ake', '?'], ['Jeg finner ikke vottene', '.'], ['Er de i sekken', '?'], ['Hurra, der var de', '!']], [['Hva leser du', '?'], ['Den handler om en drage', '.'], ['Er den skummel', '?'], ['Nei, den er morsom', '.'], ['Da vil jeg også lese den', '!']], [['Stopp, det er rødt lys', '!'], ['Takk, det så jeg ikke', '!'], ['Når blir det grønt', '?'], ['Det kommer snart', '.'], ['Nå kan vi gå', '.']]],
  TEGNBILDE: ['hund', 'sykkel', 'snømann', 'båt', 'ballong', 'katt'],
  /** G2-726: sentences in small letters: [sentence, the words that need a capital] */
  STOR: [['i dag skal ida til bergen.', ['I', 'Ida', 'Bergen']], ['hunden til amir heter balder.', ['Hunden', 'Amir', 'Balder']], ['på lørdag reiser vi til tromsø.', ['På', 'Tromsø']], ['mormor bor i norge.', ['Mormor', 'Norge']], ['katten pus sover hos ella.', ['Katten', 'Pus', 'Ella']], ['jonas snakker norsk og polsk.', ['Jonas']], ['i juli er selma i danmark.', ['I', 'Selma', 'Danmark']], ['vi feirer jul hos farmor i hamar.', ['Vi', 'Hamar']], ['leila og ola går i samme klasse.', ['Leila', 'Ola']], ['kua dagros er på en gard i voss.', ['Kua', 'Dagros', 'Voss']]],
  /** [word as printed, needs a capital] */
  NAVN: [['ida', true], ['oslo', true], ['mandag', false], ['balder', true], ['juli', false], ['norge', true], ['norsk', false], ['omar', true], ['jul', false], ['tromsø', true], ['hund', false], ['bergen', true], ['fredag', false], ['engelsk', false], ['dagros', true], ['mars', false], ['sverige', true], ['by', false]],
  /** G1-594: [first part, second part, the joining word, wrong ones, comma] */
  BIND: [['Bussen var sen', 'vi rakk filmen', 'men', ['for', 'så']], ['Jeg fryser', 'jeg glemte jakka', 'for', ['så', 'men']], ['Det regnet', 'vi tok på oss støvler', 'så', ['for', 'men']], ['Suppa ser rar ut', 'den smaker godt', 'men', ['for', 'så']], ['Emil hoppet av glede', 'han fikk en kattunge', 'for', ['men', 'så']], ['Pennen min var tom', 'jeg lånte en av Sara', 'så', ['men', 'for']], ['Ali er liten', 'han løper fort', 'men', ['så', 'for']], ['Mia hvisker', 'babyen sover', 'for', ['så', 'men']], ['Isen var tynn', 'vi gikk ikke ut på den', 'så', ['for', 'men']], ['Vi lette lenge', 'vi fant ikke ballen', 'men', ['for', 'så']], ['Hunden er våt', 'den har badet', 'for', ['så', 'men']], ['Lampa sluknet', 'mamma tente et lys', 'så', ['for', 'men']]],
  OG: [['Pappa baker brød', 'Ida lager te'], ['Nils tegner', 'Mari leser'], ['Sola skinner', 'fuglene synger']],
  /** start of a sentence and the joining word: the child ends it */
  SLUTT: [['Jeg vil ha en hund', 'for'], ['Det var mørkt ute', 'så'], ['Jeg liker is', 'men'], ['Vi løp så fort vi kunne', 'for'], ['Jeg fant en rar stein', 'og'], ['Sykkelen var punktert', 'så'], ['Han er ny i klassen', 'men'], ['Alle klappet', 'for']],
  /** G2-892: short sentence, then [question, answer] three times; ut = the sentence with everything, first the time */
  UTVID: [
    { s: 'Elsa badet.', v: 'badet', hvem: 'Elsa', naar: 'i går', hvor: 'i elva', hvordan: 'med dykkerbriller', p: 'elv' },
    { s: 'Reven løp.', v: 'løp', hvem: 'reven', naar: 'i natt', hvor: 'over veien', hvordan: 'fort', p: 'rev' },
    { s: 'Pappa sang.', v: 'sang', hvem: 'pappa', naar: 'i morges', hvor: 'i dusjen', hvordan: 'høyt', p: 'badekar' },
    { s: 'Katten sov.', v: 'sov', hvem: 'katten', naar: 'hele dagen', hvor: 'på en stol', hvordan: 'helt rolig', p: 'katt' },
    { s: 'Omar syklet.', v: 'syklet', hvem: 'Omar', naar: 'etter skolen', hvor: 'i en bratt bakke', hvordan: 'uten å stoppe', p: 'sykkel' },
    { s: 'Hesten gikk.', v: 'gikk', hvem: 'hesten', naar: 'om kvelden', hvor: 'inn i stallen', hvordan: 'sakte', p: 'hest' },
  ],
  BITER: { 'når': ['i går', 'om natta', 'på fredag', 'etter maten', 'i sommer', 'klokka ti'], 'hvor': ['på skolen', 'under senga', 'i skogen', 'bak døra', 'hos mormor', 'på taket'], 'hvordan': ['fort', 'uten en lyd', 'med vilje', 'forsiktig', 'høyt', 'sammen'] },
};
