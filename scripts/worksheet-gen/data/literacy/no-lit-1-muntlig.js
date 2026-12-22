/**
 * no-lit-1-muntlig.js: what the teacher reads aloud on the talk, listening and book pages of Norwegian 1. trinn (Batch no-lit-1,
 * 2026-12-22). All texts are our own; the three folk tales are free retellings (Asbjørnsen and Moe; a Ukrainian folk tale), no copyright.
 */
'use strict';
module.exports = {
  /** definite forms, for spoken instructions */
  BEST: { katt: 'katten', hund: 'hunden', hest: 'hesten', ku: 'kua', gris: 'grisen', sau: 'sauen', kanin: 'kaninen', rev: 'reven', ugle: 'ugla', frosk: 'frosken', bjørn: 'bjørnen', mus: 'musa', bil: 'bilen', buss: 'bussen', tog: 'toget', båt: 'båten', fly: 'flyet', sykkel: 'sykkelen', traktor: 'traktoren', eple: 'eplet', pære: 'pæra', banan: 'bananen', ost: 'osten', kake: 'kaka', gulrot: 'gulrota', brød: 'brødet', hatt: 'hatten', lue: 'lua', sokk: 'sokken', genser: 'genseren', bukse: 'buksa', vott: 'votten', jakke: 'jakka', kjole: 'kjolen', stol: 'stolen', lampe: 'lampa', klokke: 'klokka', bok: 'boka', saks: 'saksa', ball: 'ballen', tromme: 'tromma', bøtte: 'bøtta', sol: 'sola', måne: 'månen', blomst: 'blomsten', tre: 'treet', hus: 'huset', telt: 'teltet', dør: 'døra', nøkkel: 'nøkkelen' },
  GRUPPE: { dyr: ['katt', 'hund', 'hest', 'ku', 'gris', 'sau', 'kanin', 'rev', 'ugle', 'frosk', 'mus'], klær: ['hatt', 'lue', 'sokk', 'genser', 'bukse', 'vott', 'jakke', 'kjole'], mat: ['eple', 'pære', 'banan', 'ost', 'kake', 'gulrot', 'brød'], kjøretøy: ['bil', 'buss', 'tog', 'fly', 'sykkel', 'traktor'] },

  /** G1-732: which answer builds on what was said? [what a child says, builds on it, does not] */
  BYGG: [
    ['Ali sier: «Jeg så et ekorn i skolegården.»', 'Så gøy! Hva gjorde ekornet?', 'Jeg har fått nye sko.'],
    ['Nora sier: «Jeg liker boka om troll.»', 'Det gjør jeg også. Trollet var så lurt!', 'Når skal vi spise?'],
    ['Emil sier: «Vi kan bygge en hytte av pinner.»', 'Ja, og så kan vi legge granbar på taket.', 'Broren min heter Jon.'],
    ['Amina sier: «Jeg synes regn er fint.»', 'Jeg synes også det, for da kommer det sølepytter.', 'Jeg kan telle til hundre.'],
    ['Jonas sier: «Jeg har lært å svømme.»', 'Hvor lærte du det?', 'I dag er det tirsdag.'],
    ['Maja sier: «Hunden vår er redd for torden.»', 'Hva gjør dere når det tordner?', 'Jeg vil ha den røde blyanten.'],
    ['Leo sier: «Jeg fant en rar stein på stranda.»', 'Kan du fortelle hvordan den ser ut?', 'Vi skal ha gym etterpå.'],
    ['Sara sier: «Jeg vil leke butikk.»', 'Da kan jeg være den som handler.', 'Det regner i dag.'],
  ],

  /** G1-737: a short show and tell read aloud: [child, text, thing, wrong things, place key, why] */
  VIS: [
    ['Jonas', 'Se her! Dette er et blad. Jeg plukket det opp i skogen. Jeg valgte det fordi det har så fine striper.', 'blad', ['fjær', 'kongle'], 'skog'],
    ['Amina', 'Dette er en ball. Jeg har hatt den hjemme siden jeg var liten. Jeg viser den fordi den spretter så høyt.', 'ball', ['bok', 'dukke'], 'hus'],
    ['Leo', 'Dette er en bøtte. Jeg fant den på stranda, der noen hadde glemt den. Jeg tok den med fordi vi kan samle søppel i den.', 'bøtte', ['skjell', 'tau'], 'strand'],
    ['Siri', 'Dette er en lue. Tante har strikket den hjemme i stua. Jeg viser den fordi den har en rar dusk.', 'lue', ['vott', 'sokk'], 'hus'],
    ['Nora', 'Se her! Dette er en kongle. Jeg fant den i skogen da vi var på tur. Jeg liker den fordi den åpner seg når den er tørr.', 'kongle', ['blad', 'fjær'], 'skog'],
    ['Karim', 'Dette er et skjell. Jeg fant det på stranda i sommer. Jeg har tatt det med fordi det er så glatt på innsiden.', 'skjell', ['kongle', 'fjær'], 'strand'],
    ['Selma', 'Dette er en vott. Bestemor har strikket den hjemme hos seg. Jeg viser den fordi den er varm, og fordi jeg valgte fargene selv.', 'vott', ['lue', 'sokk'], 'hus'],
    ['Filip', 'Her er en fjær. Den lå under et tre i skogen. Jeg tror det er en fugl som har mistet den. Jeg synes den er fin fordi den har tre farger.', 'fjær', ['skjell', 'blad'], 'skog'],
    ['Mia', 'Dette er et tau. Jeg fant det på stranda. Jeg har tatt det med fordi det har en knute som ser ut som en fisk.', 'tau', ['skjell', 'kongle'], 'strand'],
    ['Adam', 'Se, dette er en bok. Jeg har fått den av tante, og den bor på hylla hjemme hos meg. Jeg liker den fordi jeg ler hver gang vi leser den.', 'bok', ['ball', 'dukke'], 'hus'],
  ],

  /** G1-737: which part is missing? hva = what it is, hvor = where it is from, hvorfor = why I chose it */
  MANGLER: [
    ['Dette er en kongle. Jeg fant den i skogen.', 'hvorfor'], ['Jeg fant den på stranda. Jeg liker den fordi den er så glatt.', 'hva'], ['Dette er en tegning. Jeg valgte den fordi den gjør meg glad.', 'hvor'],
    ['Her er en liten bil. Jeg har fått den av onkel.', 'hvorfor'], ['Dette er en stein. Jeg liker den fordi den glitrer.', 'hvor'], ['Den kommer fra hagen vår. Jeg har tatt den med fordi den lukter godt.', 'hva'],
    ['Dette er en fjær. Den lå på fotballbanen.', 'hvorfor'], ['Dette er en trommestikke. Jeg har den med fordi jeg øver hver dag.', 'hvor'], ['Jeg kjøpte den på loppemarked. Jeg valgte den fordi den er rar.', 'hva'],
  ],

  /** G1-680 greetings: [greeting, language] */
  HILSEN: [['hei', 'norsk'], ['bures', 'nordsamisk'], ['hello', 'engelsk'], ['cześć', 'polsk'], ['labas', 'litauisk'], ['pryvit', 'ukrainsk'], ['marhaba', 'arabisk'], ['merhaba', 'tyrkisk'], ['hola', 'spansk'], ['bonjour', 'fransk'], ['hej', 'svensk'], ['guten Tag', 'tysk']],
  /** how they are said, only where a dictionary of the language gives it (SOURCES.md) */
  SIES: { 'cześć': '«tsjesjtsj»', labas: '«laabas», trykk på første del', pryvit: 'trykk på siste del, vit', marhaba: 'h-en høres, langt bak i halsen', merhaba: 'trykk på mer, h-en høres' },
  SNAKKER: [
    ['Amal', 'Amal snakker norsk på skolen. Med bestemor snakker hun arabisk. På svømmekurset har hun lært en engelsk sang.', 3, 'norsk, arabisk, engelsk'],
    ['Jon', 'Jon snakker norsk hjemme, på skolen og hos farfar.', 1, 'norsk'],
    ['Ola', 'Ola snakker polsk med faren sin og norsk med moren sin.', 2, 'polsk, norsk'],
    ['Ida', 'Ida bruker norsk tegnspråk med storesøsteren sin og snakker norsk med vennene sine.', 2, 'norsk tegnspråk, norsk'],
    ['Leila', 'Leila snakker norsk og somali. Hun lærer engelsk på skolen.', 3, 'norsk, somali, engelsk'],
    ['Erik', 'Erik snakker norsk hele dagen. Dialekten hans er fra Voss.', 1, 'norsk'],
  ],

  /** G1-795: [what happens, the question that helps]; igjen = Kan du si det en gang til? · betyr = Hva betyr det? · hvem = Hvem mener du? */
  UKLART: [
    ['Læreren sier noe mens døra smeller. Du hørte det ikke.', 'igjen'], ['Ali sier: «Vi trenger en trakt.» Du vet ikke hva en trakt er.', 'betyr'], ['Nora sier: «Han har ballen!» Det er fem gutter på banen.', 'hvem'],
    ['Emil hvisker noe til deg. Du fikk det ikke med deg.', 'igjen'], ['Læreren leser at reven er sky. Du skjønner ikke ordet.', 'betyr'], ['Siri sier: «Hun skal være med oss.» Du vet ikke hvilken jente det er.', 'hvem'],
    ['Det bråker i garderoben når Jonas roper noe til deg.', 'igjen'], ['Bestefar sier at han skal ta en blund. Du har aldri hørt ordet blund.', 'betyr'], ['Amina sier: «De begynte!» Mange barn leker på plassen.', 'hvem'],
    ['Læreren snakker fort og går videre. Du rakk ikke å høre alt.', 'igjen'], ['Det står i boka at trollet er gjerrig. Du vet ikke hva det vil si.', 'betyr'], ['Leo sier: «Hun har tatt blyanten min.» Det sitter fire jenter ved bordet.', 'hvem'],
  ],

  /** G1-795 level 3: something unclear with no signs to choose from: [what is said, questions that help] */
  EGET: [['«Vi skal dit i morgen, og da må dere ha den med.»', 'Hvor skal vi? Hva må vi ha med?'], ['«Han sa at de var for store!»', 'Hvem sa det? Hva var for stort?'], ['«Legg det der borte ved siden av den andre.»', 'Hva skal jeg legge? Hvor er det?'], ['«Den er borte igjen, akkurat som sist.»', 'Hva er borte? Når var sist?'], ['«Hun kommer etterpå og viser dere det.»', 'Hvem kommer? Når er etterpå? Hva skal vi få se?']],

  /** G2-668: [the opinion, a reason, no reason] */
  MENING: [
    ['Jeg synes boka var morsom', 'fordi musa lurte katten.', 'og den har en rød forside.'], ['Jeg synes boka var litt skummel', 'fordi det var helt mørkt i skogen.', 'og vi leste den på mandag.'],
    ['Jeg likte bjørnen best', 'fordi den var snill mot haren.', 'og bjørnen har fire bein.'], ['Jeg synes slutten var fin', 'fordi alle ble venner igjen.', 'og så var boka ferdig.'],
    ['Jeg synes boka var trist', 'fordi hunden ble borte.', 'og boka har mange sider.'], ['Jeg likte bildene best', 'fordi de har så mange farger.', 'og jeg satt på en pute.'],
    ['Jeg synes boka var spennende', 'fordi vi ikke visste hvem som hadde tatt nøkkelen.', 'og læreren leste høyt.'], ['Jeg synes boka var for lang', 'fordi jeg glemte hva som skjedde først.', 'og den er tung.'],
  ],

  /** G1-736: our own regler: lines, the rhyme pairs, what the class does */
  REGLER: [
    { t: 'Bussen', l: ['Bussen kjører, tut, tut, tut,', 'noen går inn, og noen går ut.', 'Først til skolen, så til byen,', 'over broa, under skyen.'], par: [['tut', 'ut'], ['byen', 'skyen']], gjor: 'tut med hånda, ett skritt fram, ett skritt tilbake, hender over hodet' },
    { t: 'Frosken', l: ['Frosken sitter ved et tre,', 'alle vil stå stille og se.', 'Plask i dammen, plask i vann,', 'frosken hopper alt den kan.'], par: [['tre', 'se'], ['vann', 'kan']], gjor: 'sitt på huk, hånda over øynene, klapp på lårene, hopp' },
    { t: 'Nese og tå', l: ['Ta på nesa, ta på tå,', 'strekk deg høyt, og sett deg så.', 'Klapp på kneet, en og to,', 'opp igjen, og klapp på sko.'], par: [['tå', 'så'], ['to', 'sko']], gjor: 'gjør det regla sier' },
    { t: 'Grøten', l: ['Rør i gryta, rundt og rundt,', 'grøt er varmt, og grøt er sunt.', 'Grøt til bamsen, grøt til meg,', 'og litt kanel på grøt til deg.'], par: [['rundt', 'sunt'], ['meg', 'deg']], gjor: 'rør i lufta, gni på magen, pek på deg selv, pek på en annen' },
    { t: 'Katten', l: ['En katt med hatt gikk ut en natt.', 'Hvor er den katten nå?', 'Den fant en mus i et lite hus,', 'og begge sovner på et strå.'], par: [['hatt', 'natt'], ['mus', 'hus'], ['nå', 'strå']], gjor: 'hånda på hodet, spør med hendene, lag et tak, legg kinnet mot hånda' },
  ],
  RIM: [['katt', 'hatt'], ['mus', 'hus'], ['sol', 'stol'], ['rev', 'brev'], ['kake', 'rake'], ['ost', 'kost'], ['sau', 'tau'], ['sopp', 'kopp'], ['kam', 'lam'], ['gris', 'ris']],

  /** G1-733: [question, when]: f = before, u = during, e = after */
  BOKSPM: [['Hva tror du boka handler om?', 'f'], ['Hva ser du på forsiden?', 'f'], ['Hvem tror du at vi skal møte i boka?', 'f'], ['Hva tror du skjer når vi blar om?', 'u'], ['Hvordan tror du dette kommer til å gå videre?', 'u'], ['Hva ville du gjort nå, midt i fortellingen?', 'u'], ['Hva likte du best i hele fortellingen?', 'e'], ['Hvordan sluttet det?', 'e'], ['Ble det slik du trodde da vi begynte?', 'e']],

  /** G1-734: stories with three characters: hvem = [what is asked, who]; sier = [line, who]; ord = [word, who, why] */
  FIGUR: [
    { t: 'Den tunge sekken', dyr: ['ekorn', 'piggsvin', 'bjørn'], ikke: ['frosk', 'katt'],
      s: 'Ekornet drar på en sekk full av kongler. Sekken er tung, og ekornet blir helt andpustent.\nPiggsvinet kommer forbi. «Skal vi bære sammen?» spør det. De løfter, men sekken står like stille.\nDa kommer bjørnen. Den er stor, men veldig sjenert. Den ser ned i bakken og hvisker: «Jeg er sterk.»\n«Vil du hjelpe oss?» spør ekornet. Bjørnen nikker. Den tar sekken på ryggen som om den var en fjær.\nHjemme hos ekornet deler de konglene. Piggsvinet vil ikke ha noen. Det vil heller ha et eple. Bjørnen smiler for første gang.',
      hvem: [['Hvem eier sekken med kongler?', 'ekorn'], ['Hvem spør om de skal bære sammen?', 'piggsvin'], ['Hvem er stor og sjenert?', 'bjørn'], ['Hvem bærer sekken på ryggen?', 'bjørn'], ['Hvem vil heller ha et eple?', 'piggsvin'], ['Hvem blir andpusten først?', 'ekorn']],
      sier: [['«Skal vi bære sammen?»', 'piggsvin'], ['«Jeg er sterk.»', 'bjørn'], ['«Vil du hjelpe oss?»', 'ekorn']], ord: [['sjenert', 'bjørn'], ['sliten', 'ekorn'], ['kresen', 'piggsvin']] },
    { t: 'Festen ved dammen', dyr: ['frosk', 'and', 'mus'], ikke: ['hund', 'ugle'],
      s: 'Frosken skal ha fest. Den har øvd på trompet hele uka og gleder seg så mye at den ikke klarer å sitte stille.\nMusa kommer først. Den har bakt en bitte liten kake. «Er den for liten?» spør musa engstelig.\nAnda kommer sist. Den har gått feil to ganger. «Unnskyld at jeg er sen!» sier anda.\nFrosken spiller så høyt at vannet bølger. Musa holder seg for ørene, men den ler.\nSå deler de kaka i tre. Den var akkurat stor nok.',
      hvem: [['Hvem skal ha fest?', 'frosk'], ['Hvem har bakt kake?', 'mus'], ['Hvem kommer sist?', 'and'], ['Hvem spiller trompet?', 'frosk'], ['Hvem har gått feil to ganger?', 'and'], ['Hvem holder seg for ørene?', 'mus']],
      sier: [['«Er den for liten?»', 'mus'], ['«Unnskyld at jeg er sen!»', 'and']], ord: [['musikalsk', 'frosk'], ['engstelig', 'mus'], ['forsinket', 'and']] },
    { t: 'Hvem har tatt lua?', dyr: ['kanin', 'ugle', 'rev'], ikke: ['ku', 'gris'],
      s: 'Kaninen har mistet lua si. Den leter under buskene og bak steinene, og ørene er iskalde.\nUgla sitter i treet og tenker. «Når hadde du den sist?» spør den klokt.\nKaninen husker det ikke. Da kommer reven. Den har noe rødt på hodet. «Se så fin jeg er!» sier reven stolt.\n«Det er lua mi!» roper kaninen. Reven blir rød i kinnene. Den trodde at ingen eide lua.\nReven gir lua tilbake. Ugla flyr hjem og henter en gammel hatt til reven. Den passer helt fint.',
      hvem: [['Hvem har mistet lua?', 'kanin'], ['Hvem sitter i treet og tenker?', 'ugle'], ['Hvem har noe rødt på hodet?', 'rev'], ['Hvem henter en gammel hatt?', 'ugle'], ['Hvem har kalde ører?', 'kanin'], ['Hvem gir lua tilbake?', 'rev']],
      sier: [['«Når hadde du den sist?»', 'ugle'], ['«Se så fin jeg er!»', 'rev'], ['«Det er lua mi!»', 'kanin']], ord: [['klok', 'ugle'], ['stolt', 'rev'], ['kald', 'kanin']] },
  ],

  /** G1-735: folk tales, freely retold; rekke = the pictures in the order of the tale; ja = [statement, true?] */
  EVENTYR: [
    { t: 'Høna som skulle til Dovre', kilde: 'fritt gjenfortalt etter Asbjørnsen og Moe',
      s: 'Det var en gang en høne som sov under en stor eik. Da falt det noe ned i hodet på den. «Verden faller sammen!» ropte høna. «Jeg må skynde meg til Dovre!»\nPå veien møtte den hanen. «Hvor skal du?» spurte hanen. «Til Dovre, ellers faller verden sammen!» Da ble hanen med.\nSå møtte de anda, og anda ble med. Så møtte de gåsa, og gåsa ble med.\nDa det ble kveld, kom de til reven. «Dere er sikkert trøtte», sa reven. «Kom inn i hiet mitt, der er det varmt.» Men reven tenkte bare på middag.\nHanen satt øverst og sov med ett øye åpent. Den så at reven slikket seg rundt munnen. «Våkn opp!» gol hanen. «Reven vil spise oss!» Alle fire flakset ut i natta så fort de kunne.\nHjemme under eika lå det en liten nøtt. Det var den som hadde falt ned.',
      rekke: ['høne', 'hane', 'and', 'gås', 'rev'], navn: ['høna', 'hanen', 'anda', 'gåsa', 'reven'], spm: [['Hvem får noe i hodet?', 'høne', ['hane', 'rev']], ['Hvem sover med ett øye åpent?', 'hane', ['høne', 'gås']], ['Hvem vil ha middag?', 'rev', ['hane', 'gås']], ['Hvem møter høna først?', 'hane', ['gås', 'rev']]],
      ja: [['Høna tror at verden faller sammen.', true], ['Reven vil hjelpe dem til Dovre.', false], ['Hanen roper så alle våkner.', true], ['Det var en stein som falt ned.', false], ['Alle fire kommer seg ut.', true], ['Anda er redd og går hjem alene.', false]] },
    { t: 'Skinnvotten', kilde: 'ukrainsk folkeeventyr, fritt gjenfortalt',
      s: 'En vinterdag gikk en gammel mann gjennom skogen med hunden sin. Han mistet den ene votten sin i snøen og merket det ikke.\nDa kom det en liten mus. «Her er det lunt», sa musa og flyttet inn i votten.\nSå kom det en frosk. «Er det plass til en til?» «Kom inn!» sa musa.\nSå kom det en hare. Den krøp også inn. Nå var det trangt.\nSå kom det en rev. «Vi får sitte tett», sa de andre.\nTil slutt kom det en stor bjørn. Votten strakte seg og strakte seg, og det knaket i sømmene. Men bjørnen fikk plass.\nDa kom mannen tilbake for å lete. Hunden så at votten rørte på seg. «Voff!» sa hunden. Alle dyrene spratt ut og løp hver sin vei. Mannen tok på seg votten. Så varm den var!',
      rekke: ['mus', 'frosk', 'hare', 'rev', 'bjørn'], navn: ['musa', 'frosken', 'haren', 'reven', 'bjørnen'], spm: [['Hvem flytter inn først?', 'mus', ['hare', 'rev']], ['Hvem kommer rett etter musa?', 'frosk', ['bjørn', 'hare']], ['Hvem er størst og kommer sist?', 'bjørn', ['rev', 'mus']], ['Hva har mannen mistet?', 'vott', ['hatt', 'sekk']]],
      ja: [['Votten ligger i snøen.', true], ['Bjørnen får ikke plass.', false], ['Hunden bjeffer.', true], ['Dette skjer om sommeren.', false], ['Alle dyrene løper sin vei.', true], ['Haren kommer før musa.', false]] },
    { t: 'Reveenka', kilde: 'fritt gjenfortalt etter Asbjørnsen og Moe',
      s: 'Det var en gang en reveenke som bodde alene i hiet sitt med katten. En dag banket det på.\n«Hvem er det?» spurte enka. Katten kikket ut. «Det er en bjørn. Han vil gifte seg med deg.» «Hvilken farge har pelsen?» spurte enka. «Brun», sa katten. «Da kan han gå igjen», sa enka.\nSå banket det en gang til. «Det er en ulv», sa katten. «Hvilken farge har pelsen?» «Grå», sa katten. «Da kan han gå igjen», sa enka.\nSå kom det en hare. Den hadde hvit pels, og den måtte også gå.\nTil slutt banket det helt forsiktig. «Hvilken farge har pelsen?» spurte enka. «Rød som din», sa katten. «Da må du åpne døra!» ropte enka.\nDet var en rev. Så holdt de bryllup, og katten fikk så mye fløte den ville.',
      rekke: ['bjørn', 'ulv', 'hare', 'rev'], navn: ['bjørnen', 'ulven', 'haren', 'reven'], spm: [['Hvem banker på først?', 'bjørn', ['ulv', 'rev']], ['Hvem har grå pels?', 'ulv', ['bjørn', 'rev']], ['Hvem kikker ut av døra?', 'katt', ['hare', 'ulv']], ['Hvem får komme inn?', 'rev', ['bjørn', 'hare']]],
      ja: [['Enka bor sammen med katten.', true], ['Bjørnen har brun pels.', true], ['Ulven får komme inn.', false], ['Reven kommer sist.', true], ['Katten får en fisk.', false], ['Haren har svart pels.', false]] },
  ],

  /** G1-966: [riddle, the kind] */
  LESEMATE: [['Noen har lest inn hele boka, så du kan høre den uten å bla.', 'lydbok'], ['Du ser hvem som løper, og hører hva de roper.', 'film'], ['Du leser den rute for rute, fra venstre til høyre.', 'tegneserie'], ['Du blar om, og et stort bilde fyller hele siden.', 'bildebok'], ['Du kan lukke øynene og høre en stemme lese.', 'lydbok'], ['Bildene beveger seg, og du hører musikk.', 'film'], ['Bildene står i ruter, og folk snakker i bobler.', 'tegneserie'], ['Dere sitter tett sammen, ser på store bilder og blar.', 'bildebok'], ['Du kan høre på den mens du tegner eller sitter i bilen.', 'lydbok'], ['Du ser den på en skjerm, og den varer kanskje en time.', 'film'], ['Hver rute viser litt av fortellingen.', 'tegneserie'], ['Noen leser høyt, og du får se bildene på hver side.', 'bildebok']],

  /** G1-886: a story that reminds children of something */
  MINNER: [
    { t: 'Sølepytten', s: 'Det har regnet hele natta. Midt i skolegården ligger det en stor sølepytt.\nJonas har på seg nye støvler. Han tar fart og hopper. Plask! Vannet spruter langt.\nTyra står ved siden av. Buksa hennes blir våt, og hun får gjørme på kinnet. Først blir hun sint. Så begynner hun å le.\n«Unnskyld», sier Jonas. «Skal vi hoppe sammen?» De tar hverandre i hånda og hopper på likt.', q: [['Hva har Jonas på seg?', 'støvler', ['lue', 'hatt']], ['Hva blir vått på Tyra?', 'bukse', ['sokk', 'vott']]], komm: [['Jeg falt i en bekk en gang.', true], ['Jeg ble sint og begynte å le etterpå.', true], ['Jeg har en gul blyant.', false], ['Støvlene mine ble fulle av vann en gang.', true], ['Læreren min heter det samme som meg.', false], ['Jeg spiste brunost en gang.', false]], tips: 'å bli våt, å hoppe i sølepytter, å bli venner igjen' },
    { t: 'Den mørke hytta', s: 'Familien til Ella er på hytta. Det er helt mørkt ute, for her er det ingen gatelys.\nElla må på do. Doen ligger bak hytta. Hun tar med seg lykta og holder pappa i hånda.\nPlutselig rasler det i buskene. Ella stivner. Hun lyser med lykta. Der sitter et lite piggsvin og ser på dem.\n«Det var bare deg», hvisker Ella. Hjertet banker fortsatt, men nå smiler hun.', q: [['Hva tar Ella med seg?', 'lykt', ['bøtte', 'ball']], ['Hvilket dyr sitter der?', 'piggsvin', ['katt', 'mus']]], komm: [['Jeg var redd i kjelleren en gang.', true], ['Jeg så et piggsvin i hagen en gang.', true], ['Jeg byttet plass i klassen en gang.', false], ['Vi lå i telt og hørte en lyd.', true], ['Vi malte sykkelen min blå.', false], ['Jeg skrev navnet mitt på tavla.', false]], tips: 'å være redd i mørket, å være på tur, å se et dyr' },
    { t: 'Boka som ble borte', s: 'Omar har lånt en bok om haier. Han leser i den hver kveld.\nEn dag er boka borte. Omar leter under senga, i sekken og bak sofaen. Han får vondt i magen, for boka er ikke hans.\nLillesøster Lina kommer krypende. Hun drar på et teppe. Under teppet ligger boka!\n«Hun ville bare lese, hun også», sier mamma. Omar setter seg på gulvet og leser for Lina.', q: [['Hva handler boka om?', 'hai', ['bjørn', 'katt']], ['Hvor lå boka?', 'teppe', ['seng', 'bord']]], komm: [['Jeg mistet lua mi en gang.', true], ['Søskenbarnet mitt tok lekene mine.', true], ['Vi spiste fisk i går.', false], ['Jeg lette lenge etter en nøkkel.', true], ['Jeg hoppet i vannet en gang.', false], ['Kaka ble brun i ovnen.', false]], tips: 'å miste noe, å låne noe, å ha småsøsken eller venner som vil være med' },
  ],
};
