/**
 * no-lit-2-skrive.js: stories, people and plans for the writing pages of Norwegian 2. trinn (G2-733 to G2-737) and the words of the
 * silent-letter pages (G2-722, G2-872, G2-921 and the new G2-176 to G2-180). Batch no-lit-2, 2026-12-22. All texts are our own.
 */
'use strict';
module.exports = {
  /** t title, p picture, d the three parts, ny another beginning + happening that has no ending, slutt = [good ending, two endings that do not fit] */
  DELER: [
    { t: 'Nøkkelen i snøen', p: 'nøkkel', d: ['Mina står foran døra hjemme.', 'Nøkkelen faller ned i snøen og blir borte.', 'Mina finner den med en magnet på en snor.'], ny: ['Jonas og Leila lager en lang tunnel i snøen.', 'Så ramler taket ned i tunnelen!'], slutt: ['De graver den ut igjen og lager et tykkere tak.', ['Jonas liker å lese bøker om planeter og romskip.', 'De tar på seg votter, lue og skjerf før de går ut.']], hvorfor: 'Den siste setningen løser problemet.' },
    { t: 'Måka og matpakka', p: 'måke', d: ['Klassen sitter på brygga og spiser.', 'En måke tar brødskiva til Emil og flyr.', 'Emil får en halv skive av hver venn.'], ny: ['Sunniva seiler en liten båt på dammen.', 'Vinden tar båten langt ut!'], slutt: ['Pappa henter båten med en lang grein.', ['Sunniva har fått ny jakke av tanta si i dag.', 'Først maler hun båten rød og gul.']], hvorfor: 'Den siste setningen løser problemet.' },
    { t: 'Den store kaka', p: 'kake', d: ['Ali og farfar vil overraske mamma med en kake.', 'Kaka klistrer seg fast og går i to.', 'De setter den sammen med masse krem.'], ny: ['Klassen skal vise et teater for foreldrene.', 'Rett før start er kongens krone borte!'], slutt: ['Kongen bruker en papirkrone, og alle klapper.', ['Teateret handler om en konge og en drage.', 'I morgen har klassen gym i den store salen.']], hvorfor: 'Den siste setningen løser problemet.' },
    { t: 'Teltet på fjellet', p: 'telt', d: ['Tuva og mamma setter opp et telt på fjellet.', 'Om natta blåser det så teltet nesten letter.', 'De legger steiner rundt og sover til sola er oppe.'], ny: ['Omar har lånt en bok på biblioteket.', 'Hunden tygger på boka!'], slutt: ['Omar sier fra på biblioteket, og de finner en løsning.', ['Omar har også en svart katt som sover hele dagen.', 'Boka handler om en hest som kan fly.']], hvorfor: 'Den siste setningen løser problemet.' },
    { t: 'Sykkelen som hylte', p: 'sykkel', d: ['Ella får låne sykkelen til kusina si.', 'Den hyler så høyt at alle snur seg.', 'Morfar smører kjedet, og sykkelen blir stille.'], ny: ['Nils og farmor plukker blåbær i skogen.', 'Nils snubler, og hele bøtta velter!'], slutt: ['De plukker opp bærene og lager syltetøy av dem.', ['Farmor bor i en blå blokk ved skogen i byen.', 'Nils liker best å spille sjakk med farmor.']], hvorfor: 'Den siste setningen løser problemet.' },
  ],
  STARTER: ['Døra stod på gløtt.', 'Det lå et brev i støvelen.', 'Hesten nektet å gå videre.', 'Klokka stoppet midt på dagen.', 'Lyset i trappa gikk.'],

  /** what a sentence tells: u looks, v manner */
  FOLK: [['Han har krøllete hår og runde briller.', 'u'], ['Hun venter alltid på de minste.', 'v'], ['Genseren hans er altfor stor.', 'u'], ['Hun har lange, svarte fletter.', 'u'], ['Han gir seg ikke før det går.', 'v'], ['Hun ler så alle andre må le.', 'v'], ['Han har fregner på nesa.', 'u'], ['Hun deler matpakka si med andre.', 'v'], ['Han har røde støvler med stjerner på.', 'u'], ['Han spør hvis noen er alene.', 'v']],
  /** [what somebody does, the word for it, two that do not fit] */
  TREKK: [['Mari gir halve eplet til Omar.', 'snill', ['vill', 'redd']], ['Jonas hopper fra stupebrettet selv om knærne skjelver.', 'modig', ['trøtt', 'sint']], ['Elsa venter og venter på tur uten å mase.', 'tålmodig', ['utålmodig', 'redd']], ['Lillebror klatrer på alt og løper hele dagen.', 'vilter', ['rolig', 'trøtt']], ['Ali finner på nye leker hver dag.', 'oppfinnsom', ['kjedelig', 'redd']], ['Tuva tør ikke si navnet sitt høyt i en ny klasse.', 'sjenert', ['frekk', 'sint']], ['Nils sier fra når det var han som knuste koppen.', 'ærlig', ['lat', 'vilter']], ['Leila spør om alt og vil se inn i hver krok.', 'nysgjerrig', ['sliten', 'sint']]],
  /** the character of the copy: a name and a start the child goes on with */
  FIGUR: ['Kaptein Flo', 'Tante Tordis', 'gutten i trehuset', 'jenta med trommene', 'vaktmester Lund'],
  TREKKORD: ['snill', 'modig', 'tålmodig', 'vilter', 'ærlig', 'sjenert', 'nysgjerrig', 'morsom'],

  /** plans: t the short story; svar for the four boxes with two wrong ones each */
  PLAN: [
    { p: 'ferge', t: ['Emil og farmor er på ferga.', 'Vinden tar lua til Emil.', 'Den lander i en redningsbåt.', 'En i mannskapet henter den.'], hvem: ['Emil og farmor', 'Emil og læreren', 'farmor og hunden'], hvor: ['på ferga', 'på bussen', 'på skolen'], prob: ['Lua flyr av sted.', 'Ferga er full.', 'Farmor sover.'], los: ['En i mannskapet henter lua.', 'Emil kjøper en is.', 'Farmor strikker en lue.'] },
    { p: 'kjelke', t: ['Leila og Nils er i akebakken.', 'Kjelken har kjørt seg fast i en busk.', 'Leila binder et skjerf rundt den.', 'De drar, og kjelken er fri.'], hvem: ['Leila og Nils', 'Leila og onkel', 'Nils og katten'], hvor: ['i akebakken', 'i svømmehallen', 'på stranda'], prob: ['Kjelken sitter fast.', 'Snøen er borte.', 'Nils er sulten.'], los: ['De drar den ut med et skjerf.', 'De går hjem og leser.', 'De låner en ny kjelke.'] },
    { p: 'telt', t: ['Omar og pappa er på telttur.', 'De har glemt fyrstikkene hjemme.', 'I teltet ved siden av bor en dame.', 'Hun låner dem en lighter, og de deler suppa.'], hvem: ['Omar og pappa', 'Omar og klassen', 'pappa og bestemor'], hvor: ['på telttur', 'på kino', 'på kjøkkenet'], prob: ['De har glemt fyrstikkene.', 'Teltet er vått.', 'Omar vil hjem.'], los: ['En dame hjelper dem.', 'Pappa henter bilen.', 'De spiser kald suppe.'] },
    { p: 'bibliotek', t: ['Sara og Mikkel er på biblioteket.', 'Begge vil låne den samme boka.', 'Sara får en god idé.', 'De setter seg og leser den høyt sammen.'], hvem: ['Sara og Mikkel', 'Sara og farfar', 'Mikkel og hunden'], hvor: ['på biblioteket', 'i butikken', 'i parken'], prob: ['Begge vil ha samme bok.', 'Boka er borte.', 'Biblioteket er stengt.'], los: ['De leser boka sammen.', 'Mikkel går hjem.', 'Sara gjemmer boka.'] },
    { p: 'hund', t: ['Ida og Balder går tur i skogen.', 'Balder løper etter et ekorn.', 'Ida roper, men han kommer ikke.', 'Hun rister i godteposen, og der er han!'], hvem: ['Ida og hunden Balder', 'Ida og et ekorn', 'Balder og pappa'], hvor: ['i skogen', 'på fjorden', 'i byen'], prob: ['Balder løper bort.', 'Ida er trøtt.', 'Det regner.'], los: ['Ida rister i godteposen.', 'Ekornet hjelper henne.', 'Pappa kjører bil.'] },
  ],
  HVEM: ['kaptein', 'trillinger', 'katt med hatt', 'ny gutt i klassen', 'gammel drage', 'søskenbarn'], HVOR: ['på en øy', 'i heisen', 'i akebakken', 'på et loft', 'i en båt', 'på bussen'], PROB: ['noe er borte', 'noen sitter fast', 'det blir mørkt', 'ingen hører etter', 'noe lukter rart', 'de går seg vill'],

  /** a story with the three starters missing */
  STARTORD: [
    { p: 'robot', s: [['En dag', 'bygger Jonas en robot av esker.'], ['Først', 'står den helt stille.'], ['Plutselig', 'blunker den med det ene øyet!'], ['Til slutt', 'går de og legger seg, roboten også.']] },
    { p: 'krabbe', s: [['En dag', 'finner Mina en gammel robåt.'], ['Først', 'maler hun den gul.'], ['Plutselig', 'hører hun noe som kryper under setet!'], ['Til slutt', 'slipper hun krabben i sjøen og ror hjem.']] },
    { p: 'papirdrage', s: [['En dag', 'går Ali tur med dragen sin.'], ['Først', 'er det ingen vind.'], ['Plutselig', 'rykker det hardt i snora!'], ['Til slutt', 'henger dragen i et tre og Ali ler.']] },
    { p: 'katt', s: [['En dag', 'ligger det en katt på trappa.'], ['Først', 'tør den ikke å komme inn.'], ['Plutselig', 'spretter den rett opp i fanget til Ella!'], ['Til slutt', 'ringer de eieren, og katten får komme hjem.']] },
    { p: 'pannekake', s: [['En dag', 'skal farfar steke pannekaker.'], ['Først', 'rører han i ti minutter.'], ['Plutselig', 'sitter den ene fast i lampa!'], ['Til slutt', 'spiser de den med lange gafler.']] },
  ],
  PLUTSELIG: ['Nils og Sara går over en bru.', 'Bussen stopper midt i skogen.', 'Klassen synger i skolegården.', 'Mia åpner den store kista.', 'Hunden snuser på en stein.'],
  FORTELL: [{ p: 'ballong', ord: ['ballong', 'vind', 'høyt', 'lande'] }, { p: 'sykkel', ord: ['sykkel', 'bakke', 'fort', 'stoppe'] }, { p: 'snømann', ord: ['snømann', 'natt', 'lys', 'smelte'] }, { p: 'ubåt', ord: ['ubåt', 'dypt', 'blekksprut', 'hjem'] }, { p: 'krukke', ord: ['krukke', 'kart', 'grave', 'skatt'] }],

  /** first texts to check: [sentence as the child wrote it, corrected, kind]; kinds: stor (capital), tegn (full stop), dobbel (double consonant) */
  SJEKK: [
    { t: 'Snømannen', s: [['i går lagde vi en snømann.', 'I går lagde vi en snømann.', 'stor'], ['Han fikk en gammel hat.', 'Han fikk en gammel hatt.', 'dobbel'], ['Nesa var en gulrot', 'Nesa var en gulrot.', 'tegn'], ['Nå drypper han.', '', '']] },
    { t: 'Hunden vår', s: [['Hunden vår heter bella.', 'Hunden vår heter Bella.', 'stor'], ['Hun spiser alt', 'Hun spiser alt.', 'tegn'], ['En gang tok hun en sok.', 'En gang tok hun en sokk.', 'dobbel'], ['Den fant vi i hagen.', '', '']] },
    { t: 'På hytta', s: [['Vi var på hyta.', 'Vi var på hytta.', 'dobbel'], ['det var kaldt inne.', 'Det var kaldt inne.', 'stor'], ['Mamma fyrte i ovnen', 'Mamma fyrte i ovnen.', 'tegn'], ['Så spiste vi suppe.', '', '']] },
    { t: 'Bussturen', s: [['Jeg tok busen alene.', 'Jeg tok bussen alene.', 'dobbel'], ['Jeg satt helt foran', 'Jeg satt helt foran.', 'tegn'], ['onkel ventet på meg.', 'Onkel ventet på meg.', 'stor'], ['Vi gikk på kino.', '', '']] },
    { t: 'Soppen', s: [['I skogen fant vi sop.', 'I skogen fant vi sopp.', 'dobbel'], ['noen kan man ikke spise.', 'Noen kan man ikke spise.', 'stor'], ['Farfar så på alle', 'Farfar så på alle.', 'tegn'], ['Vi stekte dem i smør.', '', '']] },
  ],
  SKRIVOM: ['noe du har laget', 'et dyr du kjenner', 'en tur', 'noe du er god til', 'en gang du lo'],

  /** G2-722: how the j sound is spelled, by letters */
  J: { j: ['jakke', 'jente', 'jordbær', 'jul', 'jobb', 'januar'], hj: ['hjerte', 'hjort', 'hjerne', 'hjul', 'hjem', 'hjelp'], gj: ['gjerde', 'gjøk', 'gjøre', 'gjest', 'gjemme', 'gjedde'], g: ['geit', 'gi', 'gyllen', 'gynge', 'begynne', 'gift'] },
  JFEIL: { jakke: 'gjakke', jente: 'hjente', 'jordbær': 'gjordbær', hjerte: 'jerte', hjort: 'gjort', hjerne: 'jerne', gjerde: 'jerde', 'gjøk': 'hjøk', geit: 'jeit' },
  JSETN: [['Vi leker _ i skogen.', 'gjemsel', ['jemsel']], ['Kan du _ meg litt?', 'hjelpe', ['jelpe']], ['Nå går vi _ og spiser.', 'hjem', ['jem']], ['Hva skal du _ i dag?', 'gjøre', ['jøre']], ['Jeg vil _ deg en gave.', 'gi', ['ji']], ['Mamma er på _.', 'jobb', ['gjobb']], ['Sykkelen har to _.', 'hjul', ['gjul']], ['Vi får _ på besøk.', 'gjester', ['hjester']], ['Skolen _ klokka åtte.', 'begynner', ['bejynner']], ['Snart er det _.', 'jul', ['hjul']]],
  JRETT: [['jerde', 'gjerde'], ['jerte', 'hjerte'], ['jøre', 'gjøre'], ['jeit', 'geit'], ['jelp', 'hjelp'], ['gjente', 'jente'], ['gjordbær', 'jordbær'], ['hjakke', 'jakke']],

  /** G2-872: a d we do not hear, and a d we hear */
  STUMD: ['hund', 'hånd', 'bord', 'brød', 'strand', 'jordbær', 'gjerde', 'rød'], HORD: ['padde', 'drage', 'edderkopp', 'spade', 'slede', 'due', 'skilpadde'],
  DVALG: [['hund', 'hunn'], ['hånd', 'hånn'], ['brød', 'brø'], ['bord', 'bor'], ['strand', 'strann'], ['rød', 'rø']], UTEND: [['tann', 'tand'], ['munn', 'mund'], ['ball', 'bald'], ['fjell', 'fjeld'], ['kinn', 'kind'], ['sau', 'saud']],
  DSETN: [['Det blåser en kald _ fra nord.', 'vind', ['vinn']], ['Norge er et langt _.', 'land', ['lann']], ['Om _ leser vi en bok.', 'kvelden', ['kvellen']], ['Suppa er veldig _.', 'god', ['go']], ['Hva betyr det _?', 'ordet', ['oret']], ['Dragen kan spy _!', 'ild', ['ill']], ['Kan jeg få en skive _?', 'brød', ['brø']], ['Han har _ votter.', 'røde', ['røe']], ['Vi har god _ i dag.', 'tid', ['ti']], ['Gi meg _ di!', 'hånda', ['hånna']], ['Blomsten vokser i _.', 'jord', ['jor']], ['Vi steker _ til middag.', 'sild', ['sill']]],
  DFAM: [['hund', 'hundehus'], ['land', 'landet'], ['kveld', 'kveldsmat'], ['vind', 'vindjakke'], ['ord', 'ordbok'], ['bord', 'bordtennis'], ['hånd', 'håndball'], ['brød', 'brødskive']],

  /** G2-921: words we meet all the time: [word, the part that is easy to get wrong, sentence with a gap, a wrong word that could be read there] */
  HUSK: [['også', 'o', 'Jeg vil _ være med!', 'og'], ['noen', 'en', 'Er det _ hjemme?', 'noe'], ['noe', 'oe', 'Har du _ å drikke?', 'noen'], ['mye', 'y', 'Det er _ snø i år.', 'mer'], ['hvordan', 'hv', '_ kom du hit?', 'hvor'], ['skulle', 'll', 'Du _ rydde rommet i går!', 'skal'], ['ville', 'll', 'I går _ hun ikke spise suppa.', 'vil'], ['være', 'æ', 'Kan du _ litt stille?', 'var'], ['etter', 'tt', 'Vi leker _ skolen.', 'er'], ['siden', 'd', 'Det er lenge _ sist.', 'side'], ['hvorfor', 'hv', '_ gråter du?', 'hvordan'], ['fordi', 'd', 'Jeg ler _ du er morsom.', 'så'], ['noe annet', 'nn', '', ''], ['alltid', 'll', 'Katten sover _ på senga mi.', 'alle'], ['aldri', 'd', 'Jeg har _ sett en hval.', 'alltid']],

  /** G2-176 */
  HV: ['hval', 'hvalross', 'hvitløk', 'hvitveis'], V: ['vott', 'vann', 'vindu', 'vase', 'vaffel', 'vifte'], HVFEIL: { hval: 'val', hvalross: 'valross', hvit: 'vit', 'hvitløk': 'vitløk', hvitveis: 'vitveis', vott: 'hvott', vann: 'hvann', vindu: 'hvindu', vase: 'hvase', vaffel: 'hvaffel', vifte: 'hvifte' },
  /** [question with a gap, the word, answer] */
  HVSP: [['_ bor du?', 'Hvor', 'I Bodø.'], ['_ heter katten?', 'Hva', 'Mons.'], ['_ har bakt kaka?', 'Hvem', 'Onkel Per.'], ['_ er klokka?', 'Hva', 'Den er tre.'], ['_ ligger nøkkelen?', 'Hvor', 'På hylla.'], ['_ synger så fint?', 'Hvem', 'Det er Selma.'], ['_ gråter babyen?', 'Hvorfor', 'Fordi han er sulten.'], ['_ kom dere hit?', 'Hvordan', 'Med ferga.'], ['_ farge er bilen?', 'Hvilken', 'Den er grønn.'], ['_ er du lei deg?', 'Hvorfor', 'Fordi jeg tapte.'], ['_ lager man slim?', 'Hvordan', 'Med lim og vann.'], ['_ skal vi spise?', 'Hva', 'Fiskegrateng.'], ['_ bor i huset?', 'Hvem', 'Familien Dahl.'], ['_ er toalettet?', 'Hvor', 'Første dør til høyre.'], ['_ dag er det?', 'Hvilken', 'Torsdag.']],
  HVUT: [['Vi leser _ dag.', 'hver'], ['I dag er det fint _.', 'vær'], ['Snøen er helt _.', 'hvit'], ['Den største _ er lengre enn en buss.', 'hvalen'], ['Barna fikk ett eple _.', 'hver'], ['Husk å _ på meg!', 'vente'], ['Vi baker brød av _.', 'hvete'], ['Det kommer dårlig _ i natt.', 'vær'], ['Jeg må _ meg litt.', 'hvile'], ['Det er kaldt _ i dusjen.', 'vann'], ['Jeg ser ut av _.', 'vinduet']],

  /** G2-177: [word, its definite form] with a picture; -ig words */
  BESTEMT: [['hus', 'huset'], ['eple', 'eplet'], ['tre', 'treet'], ['egg', 'egget'], ['tog', 'toget'], ['telt', 'teltet'], ['flagg', 'flagget'], ['skip', 'skipet'], ['speil', 'speilet'], ['glass', 'glasset'], ['bord', 'bordet'], ['skjell', 'skjellet'], ['kart', 'kartet']],
  IG: [['far', 'farlig', 'Isen er tynn og _.', 'ferdig'], ['led', 'ledig', 'Er denne plassen _?', 'viktig'], ['deil', 'deilig', 'Så varmt og _ det er i badet!', 'ledig'], ['vikt', 'viktig', 'Det er _ å drikke vann.', 'ferdig'], ['hygge', 'hyggelig', 'Det var _ å møte deg.', 'ledig'], ['still', 'tidlig', 'Fuglene synger _ om morgenen.', 'farlig'], ['ferd', 'ferdig', 'Maten er straks _.', 'modig'], ['mod', 'modig', 'Musa er _ og går bort til katten.', 'ledig'], ['rol', 'rolig', 'Pust helt _ ut og inn.', 'farlig'], ['uheld', 'uheldig', 'Jeg var _ og mistet koppen.', 'viktig'], ['venn', 'vennlig', 'Bussjåføren er _ og sier hei til alle.', 'ledig'], ['kjede', 'kjedelig', 'Filmen var så _ at jeg sovnet.', 'ferdig']],
  STUMSETN: [['Kom inn i _!', 'huset'], ['_ regner ute.', 'Det'], ['Fuglen sitter i _.', 'treet'], ['Hva betyr _?', 'ordet'], ['_ er fint i dag.', 'Været'], ['Hvem tok _ mitt?', 'eplet'], ['Vi rakk ikke _.', 'toget'], ['Mamma vasker _.', 'gulvet'], ['Vi spiser rundt _.', 'bordet']],
  STUMRETT: [['huse', 'huset'], ['viktii', 'viktig'], ['tree', 'treet'], ['hyggeli', 'hyggelig'], ['farli', 'farlig'], ['toge', 'toget'], ['ledi', 'ledig'], ['borde', 'bordet'], ['modi', 'modig']],

  /** G2-178 */
  EI: { ei: ['hei', 'nei', 'bein', 'stein', 'reir', 'rein', 'geit', 'reise', 'deig'], eg: ['jeg', 'meg', 'deg', 'seg'], egn: ['regn', 'tegne', 'regne', 'regnbue', 'regnjakke', 'tegning'] },
  EISETN: [['_ heter Ola.', 'Jeg', 'J_', 'eg'], ['Vil du leke med _?', 'meg', 'm_', 'eg'], ['Hunden har fire _.', 'bein', 'b_n', 'ei'], ['Ute er det vind og _.', 'regn', 'r_', 'egn'], ['_, hva heter du?', 'Hei', 'H_', 'ei'], ['Jeg vil _ en hest.', 'tegne', 't_e', 'egn'], ['Pass på, der er en _!', 'stein', 'st_n', 'ei'], ['Katten vasker _.', 'seg', 's_', 'eg'], ['Fuglen har egg i et _.', 'reir', 'r_r', 'ei'], ['Vi baker boller av _.', 'deig', 'd_g', 'ei'], ['Er du snart klar? _!', 'Nei', 'N_', 'ei'], ['I norsk lager jeg en _.', 'tegning', 't_ing', 'egn'], ['Nå må du skynde _.', 'deg', 'd_', 'eg'], ['Fem pluss to: Kan du _ det ut?', 'regne', 'r_e', 'egn'], ['Vi skal _ til Alta.', 'reise', 'r_se', 'ei']],

  /** G2-179 */
  OAA: ['sokk', 'sopp', 'klokke', 'kopp', 'boks', 'bolle', 'kongle', 'blomst'], AA: ['båt', 'gås', 'måne', 'måke', 'bål', 'kråke'],
  OFEIL: { sokk: 'såkk', sopp: 'såpp', klokke: 'klåkke', kopp: 'kåpp', boks: 'båks', bolle: 'bålle', kongle: 'kångle', blomst: 'blåmst', sommerfugl: 'såmmerfugl', 'båt': 'bot', 'gås': 'gos', 'måne': 'mone', 'blå': 'blo', 'måke': 'moke', 'bål': 'bol', 'hånd': 'hond', 'tå': 'to', 'kråke': 'kroke' },
  OHUSK: ['tog', 'sove', 'over', 'også', 'når', 'folk', 'må', 'og', 'nå', 'love'],
  OSETN: [['Vi tar _ til Oslo.', 'toget'], ['Jeg vil _ ha is!', 'også'], ['_ begynner filmen?', 'Når'], ['Ida _ Amir leker.', 'og'], ['Ballen fløy _ taket.', 'over'], ['Det var mange _ i byen.', 'folk'], ['Du _ pusse tennene.', 'må'], ['Babyen skal _.', 'sove'], ['_ må vi gå!', 'Nå'], ['Vi plukker _ i skogen.', 'sopp'], ['Kan du _ meg det?', 'love']],
  ORETT: [['såkk', 'sokk'], ['tåg', 'tog'], ['klåkke', 'klokke'], ['såve', 'sove'], ['åver', 'over'], ['fålk', 'folk'], ['åsså', 'også'], ['båks', 'boks'], ['nor', 'når'], ['blo', 'blå']],

  /** G2-180: sentence, the gap of level 1 (index of the word), what it practises */
  SETN: [
    [['Hunden min er hvit.', 'hvit'], ['Vi går hjem i regnet.', 'hjem'], ['Hvem har kjolen min?', 'kjolen'], ['Det er kaldt på land.', 'land'], ['Jeg skal gi deg en sokk.', 'deg'], ['Skjer det noe hyggelig i kveld?', 'hyggelig']],
    [['Hva heter jenta?', 'Hva'], ['Brødet ligger på bordet.', 'bordet'], ['Kan du hjelpe meg?', 'hjelpe'], ['Sjøen er blå i dag.', 'Sjøen'], ['Kyllingen gjemmer seg i gresset.', 'gjemmer'], ['Hvorfor er katten redd?', 'redd']],
    [['Skjorta mi er rød.', 'rød'], ['Hvor er toget?', 'Hvor'], ['Jeg har vondt i hjertet.', 'hjertet'], ['Vi kjører over en bru.', 'kjører'], ['Det regner på teltet.', 'regner'], ['Er det farlig å gå på isen?', 'farlig']],
    [['Geita står i vinden.', 'vinden'], ['Hvilken bok er din?', 'Hvilken'], ['Vi har et gjerde.', 'gjerde'], ['Jeg fant et skjell.', 'skjell'], ['Tjue barn synger en sang.', 'Tjue'], ['Hvordan kom dere hjem i kveld?', 'kveld']],
    [['Kveldsmaten er ferdig.', 'ferdig'], ['Hva gjør du?', 'gjør'], ['Hun har en ny kjole.', 'kjole'], ['Stjernene lyser om natta.', 'Stjernene'], ['Vi tegner et hus med rødt tak.', 'tegner'], ['Hvem vil ha den siste kjeksen?', 'Hvem']],
  ],
};
