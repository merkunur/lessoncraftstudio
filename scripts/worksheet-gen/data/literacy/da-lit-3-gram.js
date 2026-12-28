/**
 * da-lit-3-gram.js: words, sentences and texts for the grammar pages of the Danish 3. klasse (Batch da-lit-3, 2026-12-28), written in
 * Danish. Forms as in Retskrivningsordbogen (dsn.dk). A text to proofread marks each mistake as [wrong|right].
 */
'use strict';
const N = (s) => s.trim().split('\n').map((l) => l.trim().split(/\s*,\s*/));
/** article, one, the one, several, the several */
const NAVN = N(`
en,bil,bilen,biler,bilerne
et,hus,huset,huse,husene
en,hund,hunden,hunde,hundene
et,æble,æblet,æbler,æblerne
en,blomst,blomsten,blomster,blomsterne
et,skib,skibet,skibe,skibene
en,kage,kagen,kager,kagerne
et,vindue,vinduet,vinduer,vinduerne
en,taske,tasken,tasker,taskerne
et,brev,brevet,breve,brevene
en,stol,stolen,stole,stolene
et,bord,bordet,borde,bordene
en,ballon,ballonen,balloner,ballonerne
et,telt,teltet,telte,teltene
en,nøgle,nøglen,nøgler,nøglerne
et,tæppe,tæppet,tæpper,tæpperne
en,gave,gaven,gaver,gaverne
et,flag,flaget,flag,flagene
en,cykel,cyklen,cykler,cyklerne
et,spejl,spejlet,spejle,spejlene`);
/** the vowel changes in the plural */
const SKIFT = N(`
en,bog,bogen,bøger,bøgerne
en,mand,manden,mænd,mændene
en,bror,broren,brødre,brødrene
en,tand,tanden,tænder,tænderne
et,barn,barnet,børn,børnene
en,gås,gåsen,gæs,gæssene
en,fod,foden,fødder,fødderne
en,hånd,hånden,hænder,hænderne
en,ko,koen,køer,køerne
en,nat,natten,nætter,nætterne
en,and,anden,ænder,ænderne
en,datter,datteren,døtre,døtrene
en,tå,tåen,tæer,tæerne
en,rod,roden,rødder,rødderne`);
/** no ending in the plural */
const ENS = N(`
et,får,fåret,får,fårene
et,dyr,dyret,dyr,dyrene
en,fisk,fisken,fisk,fiskene
en,sko,skoen,sko,skoene
et,æg,ægget,æg,æggene
et,ben,benet,ben,benene
et,tog,toget,tog,togene
et,svin,svinet,svin,svinene
en,mus,musen,mus,musene
et,lys,lyset,lys,lysene
et,år,året,år,årene`);
/** adjectives: after en, after et, in the plural */
const TIL = N(`
rød,rødt,røde
grøn,grønt,grønne
stor,stort,store
gul,gult,gule
sjov,sjovt,sjove
ny,nyt,nye
høj,højt,høje
tyk,tykt,tykke
rund,rundt,runde
varm,varmt,varme
kold,koldt,kolde
smuk,smukt,smukke
gammel,gammelt,gamle
blød,blødt,bløde
våd,vådt,våde`);
/** sentences with a gap for an adjective: [sentence, base form, right form] */
const TILS = [['Der holder et ____ hus på hjul foran skolen.', 'grøn', 'grønt'], ['Vi fandt tre ____ sten på stranden.', 'rund', 'runde'], ['Min bedstemor har en ____ kat.', 'tyk', 'tyk'], ['På bordet står et ____ glas mælk.', 'kold', 'koldt'], ['Alle de ____ biler holder i kø.', 'ny', 'nye'],
  ['Han sprang over en ____ mur.', 'høj', 'høj'], ['Vi sov i et ____ telt.', 'våd', 'vådt'], ['Jeg har to ____ brødre.', 'stor', 'store'], ['Der ligger et ____ tæppe på gulvet.', 'blød', 'blødt'], ['Hun fortalte en ____ historie.', 'sjov', 'sjov'],
  ['De ____ svaner gled hen over søen.', 'smuk', 'smukke'], ['Farfar kører i en ____ traktor.', 'gammel', 'gammel'], ['Solen er et ____ punkt på himlen i dag.', 'gul', 'gult'], ['Mine ____ støvler er blevet for små.', 'rød', 'røde'], ['Det er et ____ slot med tykke mure.', 'gammel', 'gammelt'], ['Vi drak ____ kakao, da vi kom hjem.', 'varm', 'varm']];
/** one becomes several: [sentence with one, sentence with several] */
const FLERTAL = [['Den røde bil er hurtig.', 'De røde biler er hurtige.'], ['Et stort hus koster mange penge.', 'Store huse koster mange penge.'], ['Den gamle bog er tyk.', 'De gamle bøger er tykke.'], ['Et sjovt barn leger i gården.', 'Sjove børn leger i gården.'], ['Det grønne æble er surt.', 'De grønne æbler er sure.'], ['En våd hund ryster sig.', 'Våde hunde ryster sig.'], ['Det nye spil er svært.', 'De nye spil er svære.'], ['En høj mand åbner døren.', 'Høje mænd åbner døren.'], ['Den lange kjole er blå.', 'De lange kjoler er blå.'], ['Et smukt billede hænger på væggen.', 'Smukke billeder hænger på væggen.']];
/** mistakes with the ending of the adjective */
const TILF = [
  'På markedet købte vi et [stor|stort] glas honning og en [varm|varm] vaffel. Ved siden af solgte en mand [gammel|gamle] cykler. Han havde også et [rødt|rødt] telt med [smuk|smukke] lamper i. Mor fandt en [grøn|grøn] vase. Til sidst spiste vi et [blød|blødt] brød med smør.',
  'Min nye skole har et [højt|højt] tårn og [lang|lange] gange. I klassen står der et [ny|nyt] klaver. Vinduerne er [stor|store], og væggene er [gule|gule]. Vi har en [sjov|sjov] plakat med et [rund|rundt] ansigt på.',
  'I skoven så vi en [stor|stor] myretue. De [lille|små] myrer slæbte på et [tyk|tykt] strå. Bagefter fandt vi [brune|brune] svampe og et [tom|tomt] sneglehus. Da det blev [mørk|mørkt], gik vi hjem med [våd|våde] sko.',
  'På loftet står der en [gammel|gammel] kiste. I den ligger et [blåt|blåt] tæppe og to [slidt|slidte] dukker. Dukkerne har [rød|røde] kinder og et [venlig|venligt] smil. Der er også et [lang|langt] brev, som ingen har læst.',
  'Til festen fik vi [hvid|hvide] boller og et [kold|koldt] glas saft. På bordet lå en [grøn|grøn] dug med [gul|gule] blomster. Min fætter havde et [ny|nyt] kamera. Han tog et [sjovt|sjovt] billede af os alle.',
];
/** comparing: base, more, most; the last field: how it is made */
const GRAD = N(`
god,bedre,bedst
gammel,ældre,ældst
ung,yngre,yngst
lille,mindre,mindst
stor,større,størst
lang,længere,længst
få,færre,færrest
mange,flere,flest`);
const GRADE = N(`
høj,højere,højest
varm,varmere,varmest
hurtig,hurtigere,hurtigst
dyb,dybere,dybest
sød,sødere,sødest
tung,tungere,tungest
smal,smallere,smallest
kold,koldere,koldest`);
const MERES = { spændende: 'Den bog', interessant: 'Den film', fantastisk: 'Den tur', irriterende: 'Den lyd', overraskende: 'Den slutning', praktisk: 'Den taske', elegant: 'Den kjole', nysgerrig: 'Den kat' };
const MERE = ['spændende', 'interessant', 'fantastisk', 'irriterende', 'overraskende', 'praktisk', 'elegant', 'nysgerrig'];
/** sentences to compare: [sentence, right, [wrong, wrong]] */
const GRADS = [['Min søster er ____ end mig.', 'ældre', ['gammel', 'ældst']], ['Denne bog er den ____ af alle.', 'bedste', ['bedre', 'god']], ['Der er ____ børn i vores klasse end i jeres.', 'flere', ['mange', 'flest']], ['Min tand er lige så ____ som et riskorn.', 'lille', ['mindre', 'mindst']], ['Filmen var ____ end bogen.', 'mere spændende', ['spændende', 'mest spændende']], ['Af alle dyr er blåhvalen ____.', 'størst', ['stor', 'større']],
  ['Aya løber lige så ____ som Amir.', 'hurtigt', ['hurtigere', 'hurtigst']], ['Søen er ____ på midten end ved kanten.', 'dybere', ['dyb', 'dybest']], ['Det var den ____ historie, jeg har hørt.', 'mest fantastiske', ['mere fantastiske', 'fantastisk']], ['Der er ____ biler på vejen om natten end om dagen.', 'færre', ['få', 'færrest']], ['Mit tov er ____ end dit.', 'længere', ['lang', 'længst']], ['I dag er det lige så ____ som i går.', 'koldt', ['koldere', 'koldest']],
  ['Hvem er ____, dig eller din bror?', 'yngst', ['ung', 'yngste']], ['Kagen er ____ end sukker!', 'sødere', ['sød', 'sødest']], ['Opgaven er ____ end den fra i går.', 'mere interessant', ['interessant', 'mest interessant']]];
/** true tables to compare: title, unit, rows [name, number], what is measured */
const TAL = [
  { t: 'Så høje er de', e: 'meter', r: [['Eiffeltårnet', 330], ['Rundetårn', 42], ['en giraf', 5]], ord: 'høj', g: ['højere', 'højest'] },
  { t: 'Så hurtigt løber de', e: 'km i timen', r: [['en gepard', 100], ['en hare', 80], ['et menneske', 30]], ord: 'hurtig', g: ['hurtigere', 'hurtigst'] },
  { t: 'Så meget vejer de', e: 'kilo', r: [['en elefant', 6000], ['en ko', 700], ['en hund', 25]], ord: 'tung', g: ['tungere', 'tungest'] },
  { t: 'Så lange er de', e: 'meter', r: [['en blåhval', 25], ['en bus', 12], ['en cykel', 2]], ord: 'lang', g: ['længere', 'længst'] },
  { t: 'Så gamle kan de blive', e: 'år', r: [['en skildpadde', 100], ['en hest', 30], ['en mus', 2]], ord: 'gammel', g: ['ældre', 'ældst'] },
];
/** words made with -ig and -lig: root, word, ending, a sentence with a gap */
const IGLIG = [['fedt', 'fedtig', 'ig', 'Panden er ____ efter pølserne.'], ['saft', 'saftig', 'ig', 'Pæren var sød og ____.'], ['vinter', 'vinterlig', 'lig', 'Der lå sne på træerne, og skoven så ____ ud.'], ['skade', 'skadelig', 'lig', 'Røg er ____ for lungerne.'], ['gift', 'giftig', 'ig', 'Rør ikke svampen, den er ____.'], ['kraft', 'kraftig', 'ig', 'Der kom en ____ regnbyge.'], ['mod', 'modig', 'ig', 'Den ____ ridder red ind i hulen.'], ['blod', 'blodig', 'ig', 'Bandagen på knæet var ____.'], ['held', 'heldig', 'ig', 'Jeg vandt en bamse. Jeg var ____!'], ['skyld', 'skyldig', 'ig', 'Hunden så ____ ud, for kagen var væk.'], ['kunst', 'kunstig', 'ig', 'Blomsten er af plastik. Den er ____.'],
  ['ven', 'venlig', 'lig', 'Buschaufføren er altid ____ og siger hej.'], ['fare', 'farlig', 'lig', 'Vejen er ____ at lege på.'], ['dag', 'daglig', 'lig', 'Tandbørstning er en ____ vane.'], ['år', 'årlig', 'lig', 'Vores ____ sommerfest er i juni.'], ['fest', 'festlig', 'lig', 'Stuen var pyntet og ____.'], ['barn', 'barnlig', 'lig', 'Bedstefar er ____, når han leger gemmeleg.'], ['ro', 'rolig', 'lig', 'Søen var helt ____ i dag.'], ['lykke', 'lykkelig', 'lig', 'Hun blev ____, da katten kom hjem.'], ['sommer', 'sommerlig', 'lig', 'Det var en varm og ____ dag i juli.']];
/** short texts for the word classes: n nouns, u verbs, t adjectives that stand in the text */
/** what a word on -ig or -lig means */
const IGFORK = { fedt: 'Glat af olie eller smør', saft: 'Fuld af vand og smag, for eksempel en pære', vinter: 'Kold og hvid som i januar', skade: 'Kan gøre dig syg eller ødelægge noget', gift: 'Man bliver syg af at spise det', kraft: 'Stærk, for eksempel om regn og vind', mod: 'Tør gøre noget svært', blod: 'Rød fra et sår', held: 'Vinder tit, når der trækkes lod', skyld: 'Har gjort noget, man ikke må', kunst: 'Ikke ægte, lavet af plastik', ven: 'God og flink ved andre', fare: 'Noget, man kan komme til skade af', dag: 'Sker hver dag', år: 'Sker én gang om året', fest: 'Pyntet og glad', barn: 'Opfører sig, som om man er lille', ro: 'Stille og uden uro', lykke: 'Rigtig glad', sommer: 'Varm og solrig som i juli' };
const KLASSE = [
  { t: 'Morgen på gården', a: 'Solen står op over den gamle gård. En lille kat strækker sig på trappen. Hanen galer, og de sultne høns løber ud i græsset. Bonden åbner den tunge port.', n: ['solen', 'gård', 'kat', 'trappen', 'hanen', 'høns', 'græsset', 'bonden', 'port'], u: ['står', 'strækker', 'galer', 'løber', 'åbner'], x: ['gamle', 'lille', 'sultne', 'tunge'] },
  { t: 'I svømmehallen', a: 'Aya hopper fra den høje vippe. Vandet sprøjter op på den våde bænk. En tynd mand klapper. Bagefter spiser hun en varm bolle og tørrer sit lange hår.', n: ['vippe', 'vandet', 'bænk', 'mand', 'bolle', 'hår'], u: ['hopper', 'sprøjter', 'klapper', 'spiser', 'tørrer'], x: ['høje', 'våde', 'tynd', 'varm', 'lange'] },
  { t: 'Huset på hjørnet', a: 'En rusten låge knirker i vinden. Oscar kigger ind ad det snavsede vindue. En sort skygge flytter sig på væggen. Hans kolde hænder ryster, men han banker på døren.', n: ['låge', 'vinden', 'vindue', 'skygge', 'væggen', 'hænder', 'døren'], u: ['knirker', 'kigger', 'flytter', 'ryster', 'banker'], x: ['rusten', 'snavsede', 'sort', 'kolde'] },
  { t: 'Markedsdag', a: 'En glad kok rører i den store gryde. Suppen dufter af friske urter. Et sultent barn venter ved bordet. Kokken fylder en dyb skål og finder en ren ske.', n: ['kok', 'gryde', 'suppen', 'urter', 'barn', 'bordet', 'kokken', 'skål', 'ske'], u: ['rører', 'dufter', 'venter', 'fylder', 'finder'], x: ['glad', 'store', 'friske', 'sultent', 'dyb', 'ren'] },
  { t: 'Sne i natten', a: 'Den hvide sne daler ned over byen. En træt bus kører op ad bakken. Børnene henter deres røde kælke. En modig pige suser ned og griner i den kolde luft.', n: ['sne', 'byen', 'bus', 'bakken', 'børnene', 'kælke', 'pige', 'luft'], u: ['daler', 'kører', 'henter', 'suser', 'griner'], x: ['hvide', 'træt', 'røde', 'modig', 'kolde'] },
  { t: 'Skattejagt', a: 'Et gulnet kort ligger i den tunge kiste. Freja folder det ud. En krum pil peger mod den mørke skov. Hun tager sin store lygte og vækker sin søvnige bror.', n: ['kort', 'kiste', 'pil', 'skov', 'lygte', 'bror'], u: ['ligger', 'folder', 'peger', 'tager', 'vækker'], x: ['gulnet', 'tunge', 'krum', 'mørke', 'store', 'søvnige'] },
];
/** verbs: infinitive, present, past, participle, helping verb, class of the past (e = -ede, t = -te, s = strong) */
const UDS = N(`
hoppe,hopper,hoppede,hoppet,har,e
male,maler,malede,malet,har,e
lege,leger,legede,leget,har,e
danse,danser,dansede,danset,har,e
kaste,kaster,kastede,kastet,har,e
vaske,vasker,vaskede,vasket,har,e
hente,henter,hentede,hentet,har,e
bage,bager,bagte,bagt,har,t
læse,læser,læste,læst,har,t
spise,spiser,spiste,spist,har,t
købe,køber,købte,købt,har,t
høre,hører,hørte,hørt,har,t
råbe,råber,råbte,råbt,har,t
glemme,glemmer,glemte,glemt,har,t
tænke,tænker,tænkte,tænkt,har,t
synge,synger,sang,sunget,har,s
drikke,drikker,drak,drukket,har,s
finde,finder,fandt,fundet,har,s
skrive,skriver,skrev,skrevet,har,s
sove,sover,sov,sovet,har,s
give,giver,gav,givet,har,s
se,ser,så,set,har,s
sidde,sidder,sad,siddet,har,s
vinde,vinder,vandt,vundet,har,s
komme,kommer,kom,kommet,er,s
rejse,rejser,rejste,rejst,er,t
falde,falder,faldt,faldet,er,s
vokse,vokser,voksede,vokset,er,e
flytte,flytter,flyttede,flyttet,er,e
gå,går,gik,gået,er,s
blive,bliver,blev,blevet,er,s
lande,lander,landede,landet,er,e`);
/** sentences for the past: [sentence with a gap, infinitive] ; the gap takes the past */
const DATS = [['I går ____ vi i sjippetov hele dagen.', 'hoppe'], ['Farmor ____ boller i søndags.', 'bage'], ['Kattene ____ hele natten i min seng.', 'sove'], ['Noah ____ et langt brev i går.', 'skrive'], ['Vi ____ is på stranden i sommer.', 'spise'], ['Klassen ____ en sang for forældrene.', 'synge'], ['Agnes ____ væggen grøn i lørdags.', 'male'], ['Jeg ____ min hue i bussen i går.', 'glemme'], ['Hunden ____ hele skålen tom.', 'drikke'],
  ['Pludselig ____ vi et brag.', 'høre'], ['Yusuf ____ en krabbe under en sten.', 'finde'], ['De ____ til musik hele aftenen i fredags.', 'danse'], ['Mor ____ en ny cykel i går.', 'købe'], ['Alle ____ hurra, da holdet kom hjem.', 'råbe'], ['Zara ____ mig en gave i går.', 'give'], ['Vi ____ snebolde i frikvarteret i går.', 'kaste']];
/** sentences for the perfect: [sentence with a gap, har or er, participle] */
const FORS = [['Jeg ____ læst hele bogen.', 'har', 'læst'], ['Bussen ____ lige kommet.', 'er', 'kommet'], ['Vi ____ spist morgenmad.', 'har', 'spist'], ['Min fætter ____ rejst til Norge.', 'er', 'rejst'], ['Hun ____ malet et billede.', 'har', 'malet'], ['Æblet ____ faldet ned fra træet.', 'er', 'faldet'], ['Hunden ____ drukket alt vandet.', 'har', 'drukket'], ['Min lillebror ____ blevet syv år.', 'er', 'blevet'], ['De ____ vundet kampen.', 'har', 'vundet'],
  ['Naboen ____ flyttet til Odense.', 'er', 'flyttet'], ['Jeg ____ glemt min madpakke.', 'har', 'glemt'], ['Alle gæsterne ____ gået hjem.', 'er', 'gået'], ['Du ____ skrevet dit navn.', 'har', 'skrevet'], ['Vandet ____ blevet koldt.', 'er', 'blevet'], ['Amir ____ fundet sin nøgle.', 'har', 'fundet'], ['Flyet ____ landet i Billund.', 'er', 'landet']];
/** the time a sentence tells of: [sentence, 0 past, 1 now, 2 later] */
const TID = [['I går badede vi i svømmehallen.', 0], ['Sofie spiste to boller til frokost.', 0], ['For længe siden boede her en heks.', 0], ['Vi cyklede hele vejen i søndags.', 0], ['Min tand faldt ud i går.', 0], ['Lige nu regner det.', 1], ['Katten sover i vindueskarmen.', 1], ['Jeg sidder og læser en bog.', 1], ['Hør, telefonen ringer!', 1], ['Mor laver mad i køkkenet lige nu.', 1],
  ['I morgen rejser vi til Samsø.', 2], ['På lørdag skal klassen på tur.', 2], ['Jeg vil spille guitar, når jeg bliver stor.', 2], ['Næste år skal vi have en hund.', 2], ['I aften skal vi se en film.', 2]];
/** now and later: [now, later with skal] */
const FREM = [['I dag bager vi boller.', 'I morgen skal vi bage boller.'], ['I dag læser jeg en tegneserie.', 'I morgen skal jeg læse en tegneserie.'], ['I dag spiller holdet kamp.', 'På søndag skal holdet spille kamp.'], ['I dag besøger vi farmor.', 'Næste uge skal vi besøge farmor.'], ['I dag cykler Ida i skole.', 'I morgen skal Ida cykle i skole.'], ['I dag øver bandet en ny sang.', 'På fredag skal bandet øve en ny sang.'], ['I dag vasker Malthe bilen.', 'På lørdag skal Malthe vaske bilen.'], ['I dag planter vi et træ.', 'Til foråret skal vi plante et træ.'], ['I dag henter Storm sin fætter.', 'I morgen skal Storm hente sin fætter.'], ['I dag tegner Zara et kort.', 'Næste uge skal Zara tegne et kort.']];
/** texts in the present; every verb as {present,past} */
const NUTID = [
  { t: 'Hunden i metroen', a: 'En lille hund {sidder|sad} i metroen. Den {har|havde} et rødt halsbånd på. På hver station {kigger|kiggede} den på døren. Ingen {ved|vidste}, hvor dens ejer {er|var}. Til sidst {kommer|kom} en dame løbende. Hunden {springer|sprang} op og {slikker|slikkede} hende i ansigtet.' },
  { t: 'Strømmen går', a: 'Det {bliver|blev} helt mørkt i huset. Køleskabet {holder|holdt} op med at brumme. Far {finder|fandt} en lygte i skuffen. Vi {sætter|satte} os på gulvet og {spiller|spillede} kort. Regnen {trommer|trommede} på taget. Pludselig {kommer|kom} lyset igen. Ingen {siger|sagde} hurra.' },
  { t: 'Duen i klassen', a: 'En due {flyver|fløj} ind ad vinduet. Den {lander|landede} på lærerens stol. Alle {griner|grinede}. Læreren {åbner|åbnede} det andet vindue. Duen {går|gik} en tur på bordet. Den {spiser|spiste} en krumme af en bolle. Så {hopper|hoppede} den ud og {forsvinder|forsvandt}.' },
  { t: 'Broen over bækken', a: 'Yusuf og Ida {bygger|byggede} en bro over bækken. De {slæber|slæbte} tre brædder derhen. Ida {holder|holdt}, og Yusuf {hamrer|hamrede}. En frø {ser|så} på dem fra en sten. Broen {knirker|knirkede}, men den {holder|holdt}. Frøen {går|gik} først over.' },
  { t: 'Kage til alle', a: 'Farmor {fylder|fyldte} halvfjerds. Vi {bager|bagte} en kage med tre lag. Lillebror {taber|tabte} et æg på gulvet. Katten {slikker|slikkede} det op. Klokken tre {ringer|ringede} det på døren. Farmor {puster|pustede} alle lysene ud. Hun {skærer|skar} et stort stykke og {giver|gav} det til katten.' },
];
/** texts with jeg, to be told about somebody else: every word that changes as {jeg-form|hun or han} */
const PERSON = [
  { t: 'Min første nat i telt', hvem: 'hun', a: '{Jeg|Hun} ligger i {min|sin} sovepose og lytter. Der er noget, der pusler uden for teltet. {Jeg|Hun} tænder {min|sin} lygte. »Hvem er det?« hvisker {jeg|hun}. Et pindsvin kigger på {mig|hende}. {Jeg|Hun} smiler og lægger {mig|sig} til at sove.' },
  { t: 'Den nye frisure', hvem: 'han', a: '{Jeg|Han} står foran spejlet. {Mit|Hans} hår stritter til alle sider. {Jeg|Han} tager {min|sin} hue på. Hele dagen spørger ingen {mig|ham} om noget. Så tager {jeg|han} huen af. »Flot!« siger {min|hans} lærer. {Jeg|Han} bliver helt varm i kinderne.' },
  { t: 'Bus nummer 5', hvem: 'hun', a: '{Jeg|Hun} kører alene i bus for første gang. {Jeg|Hun} holder {min|sin} billet i hånden. Ved kirken trykker {jeg|hun} på knappen. Chaufføren vinker til {mig|hende}. {Min|Hendes} bedstemor står ved stoppestedet. {Jeg|Hun} løber hen til hende.' },
  { t: 'Ny på holdet', hvem: 'han', a: '{Jeg|Han} binder {mine|sine} sko to gange. {Jeg|Han} kender ingen på holdet. En pige kaster bolden til {mig|ham}. {Jeg|Han} griber den. »Godt grebet,« siger hun til {mig|ham}. {Jeg|Han} glemmer {min|sin} jakke, da {jeg|han} går hjem.' },
  { t: 'Dyrlæge for en dag', hvem: 'hun', a: '{Jeg|Hun} hjælper {min|sin} moster på arbejde. Først vejer {jeg|hun} en kanin. Så holder {jeg|hun} en killing. Den slikker {mig|hende} på fingeren. {Min|Hendes} moster giver {mig|hende} en hvid kittel på. {Jeg|Hun} vil også være dyrlæge.' },
];
/** infinitive or present, words that sound the same: [sentence with a gap, infinitive, present, 'i' or 'p', what shows it] */
const RIN = [['Ida ____ på cykel hver dag.', 'køre', 'kører', 'p', ''], ['Hun kan ____ på cykel uden støttehjul.', 'køre', 'køre', 'i', 'kan'], ['Vi prøver at ____ musikken.', 'høre', 'høre', 'i', 'at'], ['Jeg ____ en fugl i haven.', 'høre', 'hører', 'p', ''], ['Du skal ____ på spørgsmålet.', 'svare', 'svare', 'i', 'skal'], ['Oscar ____ altid med et smil.', 'svare', 'svarer', 'p', ''], ['Vil du ____ min taske?', 'bære', 'bære', 'i', 'vil'], ['Far ____ poserne ind.', 'bære', 'bærer', 'p', ''], ['Man må ikke ____ ved komfuret.', 'røre', 'røre', 'i', 'må'], ['Kokken ____ i gryden.', 'røre', 'rører', 'p', ''],
  ['Det er sjovt at ____ nye ord.', 'lære', 'lære', 'i', 'at'], ['Amir ____ at spille skak.', 'lære', 'lærer', 'p', ''], ['Zara ____ op til en guitar.', 'spare', 'sparer', 'p', ''], ['Vi skal ____ på vandet.', 'spare', 'spare', 'i', 'skal'], ['Kan du ____ reglerne for mig?', 'forklare', 'forklare', 'i', 'kan'], ['Læreren ____ opgaven to gange.', 'forklare', 'forklarer', 'p', ''], ['Bussen ____ kl. 7.40.', 'køre', 'kører', 'p', ''], ['Jeg har lyst til at ____ en tur.', 'køre', 'køre', 'i', 'at'], ['Farfar ____ dårligt på det ene øre.', 'høre', 'hører', 'p', ''], ['Du må gerne ____ min hund.', 'røre', 'røre', 'i', 'må'],
  ['Tandlægen ____ et lille hul i tanden.', 'bore', 'borer', 'p', ''], ['Han vil ____ et hul i brættet.', 'bore', 'bore', 'i', 'vil'], ['Hun ____ det hele selv.', 'klare', 'klarer', 'p', ''], ['Tror du, vi kan ____ det?', 'klare', 'klare', 'i', 'kan']];
const RINF = [
  { t: 'Min onkels lastbil', a: 'Min onkel [køre|kører] en stor lastbil. Han skal [kører|køre] helt til Italien. I bilen [høre|hører] han lydbøger, og han [lære|lærer] italienske ord. Han kan sige »goddag« og »is«. Når han ringer hjem, [svare|svarer] jeg altid først. Jeg glæder mig til at [hører|høre], hvad han har set. Om sommeren [køre|kører] jeg med ham en hel dag.' },
  { t: 'Vores orkester', a: 'Freja [bære|bærer] trommen, og jeg [bære|bærer] to stole. Vi vil gerne [lærer|lære] en ny sang. Læreren [forklare|forklarer], hvordan den begynder. »Nu må I ikke [rører|røre] trommerne, før jeg tæller til tre,« siger hun. Alle er stille. Så begynder vi. Naboen [høre|hører] os gennem væggen. Han [klare|klarer] det med vat i ørerne.' },
  { t: 'Sparegrisen', a: 'Malthe [spare|sparer] op til et telt. Han vil [sparer|spare] 300 kroner. Hver uge [bære|bærer] han flasker for naboen. Naboen [høre|hører] dårligt, så Malthe skal råbe. »Hvad vil du med pengene?« spørger naboen. »Jeg [køre|kører] på ferie i mit eget telt!« [svare|svarer] Malthe. Naboen må [hører|høre] det to gange.' },
  { t: 'En ny skål', a: 'Moster [røre|rører] i en stor bøtte ler. Jeg må også [rører|røre] i den. Hun [forklare|forklarer], hvordan man laver en skål. »Det er svært at [lærer|lære],« siger hun. Jeg [høre|hører] efter. Min skål bliver skæv. Moster [bære|bærer] den hen til ovnen alligevel. »Man kan godt spise suppe af en skæv skål,« siger hun. Jeg [klare|klarer] det bedre næste gang.' },
  { t: 'Turen til havnen', a: 'Vi [køre|kører] tidligt om morgenen. Mor vil [hører|høre] nyheder, men jeg vil have musik. På havnen [bære|bærer] fiskerne kasser i land. En af dem [svare|svarer] på mine spørgsmål. »Du må gerne [rører|røre] ved krabben,« siger han. Jeg tør ikke. Han [lære|lærer] mig at holde den bag på skjoldet. Nu [klare|klarer] jeg det selv.' },
];
module.exports = { IGFORK, NAVN, SKIFT, ENS, TIL, TILS, FLERTAL, TILF, GRAD, GRADE, MERE, MERES, GRADS, TAL, IGLIG, KLASSE, UDS, DATS, FORS, TID, FREM, NUTID, PERSON, RIN, RINF };
