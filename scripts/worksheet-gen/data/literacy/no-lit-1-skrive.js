/**
 * no-lit-1-skrive.js: writing, fact texts, signs and word groups for the last lessons of Norwegian 1. trinn (Batch no-lit-1,
 * 2026-12-22). Texts are our own; the facts are checked (sources: SOURCES.md of the batch). Every word stands within steg 13 of
 * the reading series; the words in `sammen` are read together first.
 */
'use strict';
module.exports = {
  /** G1-730: sentences to space; the last ones carry a compound word that stays together */
  ROM: ['Jeg har en ball.', 'Vi leker i skogen.', 'Mor baker en kake.', 'Leo ser en frosk.', 'Katten sover på sofaen.', 'Du og jeg er venner.', 'Pappa leser en bok.', 'Vi har en rosa bil.', 'Emma går på skolen.', 'Han har en ny sekk.'],
  SAMMENSATT: [['Vi spiller fotball.', 'fotball', 'fot ball'], ['Ida har en ryggsekk.', 'ryggsekk', 'rygg sekk'], ['Der er en brannbil.', 'brannbil', 'brann bil'], ['Vi lager en snømann.', 'snømann', 'snø mann'], ['Han har en tannbørste.', 'tannbørste', 'tann børste'], ['Se, en skolebuss!', 'skolebuss', 'skole buss']],

  /** two words that belong together but stay two: [right, wrong, why] */
  TOORD: [['stor hund', 'storhund'], ['ny sekk', 'nysekk'], ['rød bil', 'rødbil'], ['god mat', 'godmat'], ['liten katt', 'litenkatt']],

  /** G1-708: [picture, name for the key, right sentence, wrong, wrong, verb] */
  GJOR: [
    ['activities/jumping', 'en som hopper', 'Hun hopper høyt.', 'Hun sover i senga.', 'Hun spiser en is.', 'hopper'], ['activities/biking', 'en som sykler', 'Han sykler fort.', 'Han leser en bok.', 'Han bader i en dam.', 'sykler'],
    ['activities/reading', 'en som leser', 'Hun leser en bok.', 'Hun løper i skogen.', 'Hun baker boller.', 'leser'], ['activities/running', 'en som løper', 'Han løper fort.', 'Han sover i et telt.', 'Han spiser suppe.', 'løper'],
    ['activities/singing', 'en som synger', 'Hun synger en sang.', 'Hun sykler til skolen.', 'Hun sover i senga.', 'synger'], ['winter/sledding', 'en som aker', 'Han aker i snøen.', 'Han bader i en elv.', 'Han leser en bok.', 'aker'],
    ['activities/swimming', 'en som svømmer', 'Han svømmer.', 'Han går i skogen.', 'Han baker en kake.', 'svømmer'], ['activities/soccer', 'en som spiller fotball', 'Hun spiller fotball.', 'Hun leser en bok.', 'Hun går på tur med sekk.', 'spiller'],
    ['activities/baking', 'en som baker', 'Hun baker.', 'Hun svømmer.', 'Hun sykler.', 'baker'],
  ],

  /** G1-741: [the note, who it is to, from, questions] */
  LAPP: [
    { l: ['Hei, mamma!', 'Jeg er ute med Nora.', 'Vi leker i skogen.', 'Klem fra Ali'], q: [['Hvem er lappen til?', 'mamma', 'Nora', 'Ali'], ['Hvor er Ali?', 'i skogen', 'på skolen', 'i senga']] },
    { l: ['Hei, bestefar!', 'Vi har lånt sagen din.', 'Du får den i morgen.', 'Klem fra Emil'], q: [['Hvem er lappen fra?', 'Emil', 'bestefar', 'mamma'], ['Hva har de lånt?', 'en sag', 'en bok', 'en bil']] },
    { l: ['Hei, Lina!', 'Det er suppe i gryta.', 'Jeg kommer snart.', 'Klem fra mamma'], q: [['Hvem er lappen til?', 'Lina', 'mamma', 'pappa'], ['Hva er i gryta?', 'suppe', 'fisk', 'grøt']] },
    { l: ['Hei, pappa!', 'Lampa er i stykker.', 'Kan du ta med en ny?', 'Klem fra Omar'], q: [['Hvem er lappen fra?', 'Omar', 'pappa', 'Ida'], ['Hva er i stykker?', 'lampa', 'boka', 'bilen']] },
    { l: ['Hei, Elias!', 'Jeg er på trening.', 'Kakene er til deg.', 'Klem fra mormor'], q: [['Hvem er lappen til?', 'Elias', 'mormor', 'Leo'], ['Hvor er mormor?', 'på trening', 'på skolen', 'på hytta']] },
  ],
  /** packing list: things that belong in the sack, and things that do not */
  PAKK: ['flaske', 'lue', 'votter', 'sokker', 'genser', 'lykt', 'kart', 'eple', 'telt', 'støvler'], IKKE: ['tv', 'sofa', 'piano', 'seng', 'dør', 'stol', 'drage', 'traktor'],

  /** G1-750: three pictures and the words that help */
  TRI: [
    { b: ['weather/rainy', 'weather/puddle', 'weather/rainbow'], n: ['det regner', 'en sølepytt', 'en regnbue'], ord: ['plask', 'våt', 'sol', 'støvler'] },
    { b: ['activities/hiking', 'activities/camping', 'måne'], n: ['på tur med sekk', 'ved teltet og bålet', 'det er natt'], ord: ['tur', 'telt', 'bål', 'natt'] },
    { b: ['egg', 'activities/baking', 'kake'], n: ['egg', 'en som baker', 'en kake'], ord: ['egg', 'mel', 'rører', 'smaker'] },
    { b: ['winter/sledding', 'snømann', 'kopp'], n: ['en som aker', 'en snømann', 'en varm kopp'], ord: ['snø', 'aker', 'lue', 'varm'] },
    { b: ['activities/biking', 'activities/swimming', 'is'], n: ['på sykkel', 'i vannet', 'en is'], ord: ['sykler', 'bader', 'is', 'sol'] },
  ],

  /** G1-742: a short text of a child; feil = the same text with three slips [text, what is missing] */
  UTKAST: [
    { l: ['Jeg har en katt.', 'Den er grå.', 'Den sover på senga mi.'], mer: ['Hva heter den?', 'Hva liker den?'], feil: ['jeg har en katt.', 'Den ergrå.', 'Den sover på senga mi'] },
    { l: ['Vi var på tur.', 'Det var en bekk der.', 'Jeg ble våt.'], mer: ['Hvem var med?', 'Var det gøy?'], feil: ['Vivar på tur.', 'det var en bekk der.', 'Jeg ble våt'] },
    { l: ['Mormor har bursdag.', 'Vi baker en kake.', 'Den er stor.'], mer: ['Hva er i kaka?', 'Hvem kommer?'], feil: ['Mormor har bursdag', 'vi baker en kake.', 'Den erstor.'] },
    { l: ['Jeg har en ny sykkel.', 'Den er blå.', 'Jeg kan sykle fort.'], mer: ['Hvor sykler du?', 'Hvem sykler du med?'], feil: ['Jeg haren ny sykkel.', 'Den er blå', 'jeg kan sykle fort.'] },
    { l: ['Vi spiller fotball.', 'Ali har ballen.', 'Han sparker høyt.'], mer: ['Hvor er dere?', 'Blir det mål?'], feil: ['vi spiller fotball.', 'Ali har ballen', 'Hansparker høyt.'] },
  ],

  /** G1-743: words to find on the keyboard */
  TAST: ['øre', 'måne', 'bær', 'båt', 'løve', 'bål', 'dør', 'nål', 'kråke', 'pære', 'høne', 'fly', 'bjørn', 'frosk'], TASTSET: ['Jeg ser en måne.', 'Vi har en båt.', 'Løven er stor.', 'Bjørnen spiser bær.', 'Døra er blå.'],

  /** G1-744: a story and a fact text about the same animal */
  PAR: [
    { p: 'ekorn', dyr: 'ekorn', f: { t: 'Nøtte er sint', l: ['Nøtte sitter i toppen av et tre.', '«Hvem har tatt konglene mine?» roper han.', 'Da ler en kråke.', '«Du har jo magen full!» sier den.'] }, s: { t: 'Ekorn', l: ['Ekorn bor i reir i trær.', 'De spiser frø fra kongler.', 'Halen er lang og myk.', 'Om høsten samler de mat.'] }, q: [['Hva spiser ekorn?', 'frø fra kongler', 'fisk', 'boller'], ['Hvem ler av Nøtte?', 'en kråke', 'en rev', 'en maur']] },
    { p: 'sau', dyr: 'sauer', f: { t: 'Rosa vil ha kake', l: ['Sauen Rosa er lei av gress.', '«I dag vil jeg ha kake!» sier hun.', 'Hun går rett inn i butikken.', '«Bæ!» roper damen i kassa.'] }, s: { t: 'Sauer', l: ['Sauer har tykk ull.', 'Ulla kan bli til garn.', 'Om sommeren spiser de gress.', 'Ungen til en sau er et lam.'] }, q: [['Hva kan ulla bli til?', 'garn', 'kake', 'melk'], ['Hva vil Rosa ha?', 'kake', 'gress', 'ull']] },
    { p: 'maur', dyr: 'maur', f: { t: 'Bitte skal på ferie', l: ['Mauren Bitte skal på ferie.', 'Hun pakker en smule og en sokk.', '«Jeg er trøtt av å bære», sier hun.', 'Så legger hun seg i sola og sover.'] }, s: { t: 'Maur', l: ['Maur har seks bein.', 'De bor mange sammen i en tue.', 'De kan bære tunge ting.', 'Når det er vinter, er de langt nede i tua.'] }, q: [['Hvor bor maur?', 'i en tue', 'i et reir', 'i en dam'], ['Hva pakker Bitte?', 'en smule og en sokk', 'en lue og en bok', 'en is']] },
    { p: 'frosk', dyr: 'frosker', f: { t: 'Frode vil bli konge', l: ['Frosken Frode vil bli konge.', '«Jeg trenger en krone», sier han.', 'Musa lager en av papir.', '«Se på meg!» roper Frode og hopper i dammen.'] }, s: { t: 'Frosker', l: ['Mange frosker er brune eller grønne.', 'De kan hoppe langt.', 'De spiser fluer og larver.', 'Om vinteren ligger de stille.'] }, q: [['Hva spiser frosker?', 'fluer og larver', 'nøtter', 'kaker'], ['Hvem lager en krone?', 'en mus', 'en rev', 'en løve']] },
    { p: 'ugle', dyr: 'ugler', f: { t: 'Una liker ikke natta', l: ['Ugla Una er redd om natta.', '«Kan noen tenne en lampe?» spør hun.', 'Da kommer månen fram.', '«Takk!» sier Una.'] }, s: { t: 'Ugler', l: ['Mange ugler er våkne om natta.', 'De spiser mus.', 'Fjærene er myke.', 'De har store øyne.'] }, q: [['Hva spiser ugler?', 'mus', 'kaker', 'løv'], ['Hva spør Una etter?', 'en lampe', 'en lue', 'en sang']] },
  ],
  /** single sentences: s = from a fact text, f = from a story */
  SLAG: [['Rever har lang og myk hale.', 's'], ['«Jeg vil bli konge!» sier reven.', 'f'], ['En frosk legger egg i en dam.', 's'], ['Frosken tar på seg hatten og går.', 'f'], ['Epler vokser på trær.', 's'], ['En elg spiser kvister.', 's'], ['Elgen ringer til mormor.', 'f'], ['En maur har seks bein.', 's'], ['Bussen er sint og vil ikke stoppe.', 'f']],

  /** G1-745: fact texts; q = questions, ja = [statement, true?] */
  FAKTA: [
    { t: 'Reven', p: 'rev', l: ['Reven bor i skogen.', 'Noen rever bor i byen.', 'Halen er lang og myk.', 'Reven spiser mus, egg og bær.', 'Den kan høre en mus langt unna.', 'Ungene kommer om våren. De heter valper.'], q: [['Hva er lang og myk?', 'halen', 'nesa', 'magen'], ['Hva spiser reven?', 'mus, egg og bær', 'gress og løv', 'bare fisk'], ['Hva heter ungene?', 'valper', 'lam', 'kalver'], ['Når kommer ungene?', 'om våren', 'om høsten', 'om vinteren']], ja: [['Rever kan bo i byen.', true], ['Reven har ingen hale.', false], ['Reven kan høre mus.', true], ['Reven spiser bare gress.', false]] },
    { t: 'Elgen', p: 'elg', l: ['Elgen er størst av alle i skogen.', 'Den har lange bein.', 'Den spiser blader, bark og kvister.', 'Hannen har gevir. Det faller av om vinteren.', 'Elgen er god til å svømme.', 'Ungen til elgen er en kalv.'], q: [['Hvor bor elgen?', 'i skogen', 'i en dam', 'i et reir'], ['Hva spiser elgen?', 'blader, bark og kvister', 'mus og egg', 'fisk'], ['Hvem har gevir?', 'hannen', 'ungen', 'alle elger'], ['Hva kaller vi ungen til elgen?', 'en kalv', 'en valp', 'et lam']], ja: [['Elgen kan svømme.', true], ['Elgen er liten.', false], ['Hannen har gevir.', true], ['Elgen har korte bein.', false]] },
    { t: 'Selen', p: 'sel', sammen: ['kysten'], l: ['Selen bor langs kysten.', 'Den spiser fisk.', 'Når den skal puste, stikker den nesa opp.', 'Selen kan ligge på en stein og sole seg.', 'Selen har et tykt lag med spekk.', 'Det varmer.'], q: [['Hvor bor selen?', 'langs kysten', 'i skogen', 'i en tue'], ['Hva spiser selen?', 'fisk', 'gress', 'nøtter'], ['Hva gjør selen når den skal puste?', 'Den stikker nesa opp.', 'Den graver et hull.', 'Den sover.'], ['Hva har selen et tykt lag av?', 'spekk', 'snø', 'ull']], ja: [['Selen spiser fisk.', true], ['Selen bor i et tre.', false], ['Selen kan ligge på en stein.', true], ['Selen spiser gress.', false]] },
    { t: 'Frosken', p: 'frosk', l: ['Mange frosker er brune eller grønne.', 'Om våren legger frosken egg i en dam.', 'Ut av eggene kommer rumpetroll.', 'De har hale, men ikke bein.', 'Så kommer beina, og halen blir borte.', 'Frosken tar fluer med tunga.'], q: [['Hvor legger frosken egg?', 'i en dam', 'i et tre', 'i en tue'], ['Hva kommer ut av eggene?', 'rumpetroll', 'maur', 'larver'], ['Hva blir borte?', 'halen', 'beina', 'tunga'], ['Hva tar frosken med tunga?', 'fluer', 'bær', 'fisk']], ja: [['Rumpetroll har hale.', true], ['Frosken legger egg i snøen.', false], ['Frosken spiser fluer.', true], ['Frosken tar fisk med tunga.', false]] },
    { t: 'Piggsvin', p: 'piggsvin', l: ['Piggsvin har mange pigger på ryggen.', 'Er de redde, ruller de seg sammen til en ball.', 'De er ute om natta.', 'De spiser biller, larver og snegler.', 'Hele vinteren sover de.', 'Da ligger de i en haug med løv.'], q: [['Hva har piggsvin på ryggen?', 'pigger', 'fjær', 'ull'], ['Når er de ute?', 'om natta', 'bare om vinteren', 'aldri'], ['Hva spiser de?', 'biller, larver og snegler', 'gress og løv', 'kongler'], ['Hva gjør de om vinteren?', 'De sover.', 'De svømmer.', 'De flyr bort.']], ja: [['Piggsvin kan rulle seg sammen.', true], ['Piggsvin er ute når det er vinter.', false], ['Piggsvin spiser snegler.', true], ['Piggsvin har fjær på ryggen.', false]] },
  ],

  /** G1-746: a small page with heading, picture and caption */
  SIDE: [
    { over: 'Sauer', p: 'sau', l: ['Sauer har tykk ull.', 'Vi klipper ulla og lager garn.', 'Da kan vi strikke en genser.'], bt: 'En sau med mye ull', btx: ['En ku som sover bak en stein', 'En bil i byen'], ox: ['Kuer', 'Garn'] },
    { over: 'Epler', p: 'eple', l: ['Epler vokser på trær.', 'De er modne om høsten.', 'Vi kan spise dem eller lage saft.'], bt: 'Et modent eple', btx: ['En stor fisk i en dam', 'Et tomt glass'], ox: ['Pærer', 'Saft'] },
    { over: 'Telt', p: 'telt', l: ['Et telt er som et lite hus av tøy.', 'Vi setter det opp med stenger.', 'I et telt kan du sove på tur.'], bt: 'Et telt som er satt opp', btx: ['En katt som sover på en stol', 'To støvler'], ox: ['Hytter', 'Skog'] },
    { over: 'Måker', p: 'måke', sammen: ['kysten'], l: ['Mange måker bor langs kysten.', 'De spiser fisk, egg og larver.', 'Unge måker er brune.'], bt: 'En måke', btx: ['En maur', 'En løve'], ox: ['Fisker', 'Ugler'] },
    { over: 'Kaniner', p: 'kanin', l: ['Kaniner har lange ører.', 'De spiser gress og løv.', 'De graver ganger der de bor.'], bt: 'En kanin med lange ører', btx: ['En løve som brøler høyt', 'En rosa genser'], ox: ['Harer', 'Gress'] },
  ],

  /** G1-747: what a reader says, and the trick it is */
  TRIKS: [['Jeg sier én lyd om gangen.', 'lyd'], ['Jeg setter lydene sammen: s, o, l.', 'lyd'], ['Jeg leser setningen en gang til.', 'igjen'], ['Jeg går opp til starten av linja.', 'igjen'], ['Jeg ser på tegningen ved siden av.', 'bilde'], ['Det er en frosk her. Da passer ordet.', 'bilde'], ['Jeg rekker opp hånda.', 'spor'], ['Jeg ber Emma om hjelp.', 'spor']],
  /** a word read wrong: [sentence, wrong word, right word, decoy, picture] */
  FEIL: [['Katten tar en hus.', 'hus', 'mus', 'bil'], ['Mor leser en bak.', 'bak', 'bok', 'bil'], ['Vi ror i en bit.', 'bit', 'båt', 'bok'], ['Jeg sover i en sang.', 'sang', 'seng', 'sekk'], ['Pappa steker en fest.', 'fest', 'fisk', 'fot'], ['Det er en rov i skogen.', 'rov', 'rev', 'rose'], ['Vi baker en kåpe.', 'kåpe', 'kake', 'kopp'], ['Han setter en katt på snømannen.', 'katt', 'hatt', 'hest']],

  /** G1-748: four facts, each with a wrong one */
  DYR: [
    { n: 'Elgen', p: 'elg', er: ['stor', 'bitte liten'], bor: ['i skogen', 'i en dam'], spiser: ['kvister', 'fluer'], kan: ['svømme', 'fly'] }, { n: 'Frosken', p: 'frosk', er: ['liten og glatt', 'større enn en hest'], bor: ['nær vann', 'i en tue'], spiser: ['fluer', 'kvister'], kan: ['hoppe', 'fly'] },
    { n: 'Reven', p: 'rev', er: ['rask', 'bitte liten'], bor: ['i et hi', 'i en dam'], spiser: ['mus', 'gress'], kan: ['løpe fort', 'fly'] }, { n: 'Ugla', p: 'ugle', er: ['myk', 'glatt'], bor: ['i et tre', 'i en dam'], spiser: ['mus', 'gress'], kan: ['fly', 'strikke'] },
    { n: 'Selen', p: 'sel', sammen: ['kysten'], er: ['tykk og glatt', 'bitte liten'], bor: ['langs kysten', 'i skogen'], spiser: ['fisk', 'gress'], kan: ['svømme', 'fly'] },
  ],

  /** G1-749: picture instructions; the drawings are made in the page module */
  OPPSKRIFT: [
    { t: 'Mat til fuglene', k: 'fugl', trenger: ['en tom melkekartong', 'saks', 'en pinne', 'frø', 'snor'], l: ['Klipp et hull.', 'Stikk inn en pinne.', 'Ha frø i kartongen.', 'Heng den opp.'], q: [['Hva skal du klippe?', 'et hull', 'en pinne', 'en buss'], ['Hvor skal du ha frø?', 'i kartongen', 'i senga', 'i en sokk']], merk: 'Bruk ferdig fuglefrø uten nøtter hvis noen i klassen er allergisk. En voksen hjelper med å klippe. Heng materen høyt, og skyll den ofte. Fuglene trenger maten mest om vinteren. Lag materen nå, og heng den opp når det blir kaldt.' },
    { t: 'Så karse', k: 'karse', trenger: ['en kopp', 'bomull', 'karsefrø', 'vann'], l: ['Ha bomull i koppen.', 'Hell på litt vann.', 'Dryss på frø.', 'Vent i en uke. Klipp og spis!'], q: [['Hva skal du ha i koppen først?', 'bomull', 'frø', 'suppe'], ['Hvor lenge skal du vente?', 'en uke', 'en time', 'et år']], merk: 'Hold bomullen fuktig og sett koppen i vinduet. Karse er klar etter omtrent en uke. Sjekk allergier i klassen før dere smaker.' },
    { t: 'Lag en rasle', k: 'rasle', trenger: ['en tom flaske', 'ris', 'teip', 'papir'], l: ['Hell ris i flaska.', 'Skru på korken.', 'Fest papir med teip.', 'Rist og syng!'], q: [['Hva skal du ha i flaska?', 'ris', 'vann', 'melk'], ['Hva gjør du til slutt?', 'Rister og synger.', 'Spiser.', 'Sover.']], merk: 'Bruk en liten, tom flaske med skrukork, og la en voksen skru til. Riskornene er ikke til å spise.' },
  ],

  /** G1-970: [sign, what it tells us, wrong, wrong] */
  SKILT: [
    ['Stengt', 'Du kan ikke gå inn nå.', 'Her får du mat.', 'Her er det fest.'], ['Nymalt', 'Ikke ta på!', 'Her kan du sitte.', 'Løp fort!'], ['Ta av skoene', 'Gå i sokker her.', 'Ta på støvler.', 'Her kan du bade.'], ['Bursdag i dag', 'Noen fyller år.', 'Det er natt.', 'Vi er på tur.'],
    ['Stille!', 'Ikke rop her.', 'Syng høyt!', 'Hopp og dans!'], ['Ikke løp', 'Gå sakte her.', 'Løp om kapp!', 'Sov her.'], ['Toalett', 'Her er det en do.', 'Her er det en buss.', 'Her får du is.'], ['Ta en bolle!', 'Du kan spise en.', 'Du må vente her.', 'Du kan ikke gå inn.'],
  ],
  /** a child writes a sign: what for */
  NYTTSKILT: ['Du vil at alle skal være stille.', 'Du har bakt kaker til klassen.', 'Du bygger et høyt tårn.', 'Trappa er glatt.', 'Dere lager teater i morgen.', 'Du fant en vott.'],

  /** G2-651: word groups; words = picture words, and words to read */
  FELLES: { frukt: ['eple', 'pære', 'banan', 'plomme', 'appelsin', 'kiwi'], klær: ['genser', 'bukse', 'jakke', 'sokk', 'lue', 'kjole'], verktøy: ['hammer', 'sag', 'tang', 'skrutrekker'], møbler: ['stol', 'seng', 'sofa', 'hylle', 'bord'], dyr: ['katt', 'ku', 'hest', 'gris', 'sau', 'elg'] },
};
