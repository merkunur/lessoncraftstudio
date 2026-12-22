/**
 * no.lit-1.js: the Norwegian (bokmål) pages of 60 worksheet types for 1. trinn (Batch no-lit-1, Daily Teaching System, 2026-12-22):
 *   _no-lit-1-bokstaver.js  the letters and their sounds, in the order of our Norwegian reading series
 *   _no-lit-1-sider-a.js    heart words, handwriting, first words, dictation, long and short vowels
 *   _no-lit-1-sider-b.js    talking, listening and books
 *   _no-lit-1-sider-c.js    sentences and small stories
 *   _no-lit-1-sider-d.js    writing, fact texts, signs, word groups
 * Every word a child reads alone is readable at the step (steg) of its lesson: qa/verify-no-lit-1.js proves it.
 */
'use strict';
const X = require('../no-lit-1-kit.js');
const L = require('./_no-lit-1-bokstaver.js');
const SIDER = [require('./_no-lit-1-sider-a.js'), require('./_no-lit-1-sider-b.js'), require('./_no-lit-1-sider-c.js'), require('./_no-lit-1-sider-d.js')];
/** the description of the page (120 to 170 characters) and its short clause */
const SKILL = {
  'G1-710': ["Eleven hører lydene s, o, l og i i ord, øver på å skrive store og små bokstaver og leser ord med bare de bokstavene klassen har lært.", "Høre, lese og skrive s, o, l og i."],
  'G1-711': ["Eleven hører lydene e, r og m i ord, øver på å skrive store og små bokstaver og leser ord med bare de bokstavene klassen har lært.", "Høre, lese og skrive e, r og m."],
  'G1-714': ["Eleven hører lydene a, t og n i ord, øver på å skrive store og små bokstaver og leser ord med bare de bokstavene klassen har lært.", "Høre, lese og skrive a, t og n."],
  'G1-716': ["Eleven hører lydene å, v og b i ord, øver på å skrive store og små bokstaver og leser ord med bare de bokstavene klassen har lært.", "Høre, lese og skrive å, v og b."],
  'G1-719': ["Eleven hører lydene u, f og k i ord, øver på å skrive store og små bokstaver og leser ord med bare de bokstavene klassen har lært.", "Høre, lese og skrive u, f og k."],
  'G1-720': ["Eleven hører lydene d, g og ø i ord, øver på å skrive store og små bokstaver og leser ord med bare de bokstavene klassen har lært.", "Høre, lese og skrive d, g og ø."],
  'G1-724': ["Eleven hører lydene h, j og p i ord, øver på å skrive store og små bokstaver og leser ord med bare de bokstavene klassen har lært.", "Høre, lese og skrive h, j og p."],
  'G1-725': ["Eleven hører lydene y og æ i ord, øver på å skrive store og små bokstaver og leser ord med bare de bokstavene klassen har lært.", "Høre, lese og skrive y og æ."],
  'G1-727': ["Eleven kjenner igjen og skriver c, q, w, x og z, ser at de finnes i ord vi har lånt, som taxi og pizza, og lærer navnene på dem.", "Kjenne igjen og skrive c, q, w, x og z."],
  'G1-702': ["Eleven hører diftongene ei, øy og au i ord som bein, løype og sau, velger riktig skrivemåte og leser små setninger med dem.", "Lese og skrive ord med ei, øy og au."],
  'G1-706': ["Eleven hører forskjell på ng som i seng og nk som i benk, velger riktig skrivemåte til bildet og leser og skriver ordene.", "Høre, lese og skrive ng og nk."],
  'G1-712': ["Eleven leser og skriver hjerteordene og, en, er og jeg, finner dem i en rad og bruker dem i små setninger med et bilde til hver.", "Lese og skrive og, en, er og jeg."],
  'G1-717': ["Eleven leser hjerteordene det, på, her, ikke, har, med og til, ser hvilken del av ordet som må læres utenat, og bruker dem i setninger.", "Lese og skrive sju vanlige småord."],
  'G1-721': ["Eleven leser hjerteordene han, hun, hva, hvor, vil, kan og de med en gang og velger det ordet som passer i en liten setning.", "Lese og skrive han, hun, hva og flere."],
  'G1-728': ["Eleven leser og skriver hjerteordene meg, deg, seg, hvem, god og gjør, der vi sier noe annet enn det vi skriver, og bruker dem i setninger.", "Lese og skrive meg, deg, seg og flere."],
  'G1-964': ["Eleven finner en god sittestilling og et lett blyantgrep, med høyre eller venstre hånd, og øver på rolige streker på linja.", "Sitte godt og holde blyanten lett."],
  'G1-731': ["Eleven begynner bokstavene s, o, l og i på riktig sted, følger pila, holder seg på linja og skriver av små ord med de fire bokstavene.", "Begynne riktig og skrive på linja."],
  'K-732': ["Eleven holder på hver lyd og glir over til den neste, slik at sss-ooo-lll blir sol, og finner bildet som passer til ordet.", "Trekke lyder sammen til ord."],
  'G1-713': ["Eleven leser sine første ord med bokstavene s, o, l, i, e, r og m, kobler dem til riktig bilde og leser noen små setninger.", "Lese de første ordene med sju bokstaver."],
  'G1-715': ["Eleven hører begge konsonantene foran i ord som tre, stol og bra, velger riktig bokstavpar til bildet og skriver ordene.", "Høre og skrive to konsonanter først i ord."],
  'G1-726': ["Eleven skiller b, d og p når den leser og skriver: Den ser hvor streken og magen står, og hører forskjell på de tre lydene.", "Skille b, d og p."],
  'G1-723': ["Eleven deler et ord i lyder og skriver én bokstav for hver lyd. Ordene er lydrette, og småordene de har lært, er med i setningene.", "Skrive lydrette ord etter diktat."],
  'G1-729': ["Eleven hører om vokalen er lang som i sol eller kort som i katt, viser det med strek eller prikk og leser og skriver ordene.", "Høre lang og kort vokal."],
  'G1-732': ["Eleven øver på å se på den som snakker, vente på tur og si noe som passer til det en annen nettopp har sagt, i par og i ring.", "Lytte og bygge videre i en samtale."],
  'G1-737': ["Eleven velger en ting, planlegger hva den vil si, og forteller klassen hva det er, hvor den er fra, og hvorfor akkurat den ble valgt.", "Vise fram og fortelle for andre."],
  'G1-738': ["Eleven lytter til en beskjed med to ledd, husker den, gjør det i riktig rekkefølge og gir til slutt en beskjed til en annen.", "Følge muntlige beskjeder."],
  'G1-680': ["Eleven fargelegger en figur med språkene og dialektene den kan, forstår eller vil lære, og lærer å hilse på flere språk.", "Vise språkene sine i et portrett."],
  'G1-795': ["Eleven merker når noe er uklart, og velger et spørsmål som hjelper: Kan du si det en gang til? Hva betyr det? Hvem mener du?", "Spørre når noe er uklart."],
  'G2-668': ["Eleven sier hva den syntes om en bok, gir en grunn med ordet fordi og hører på en annen som kan mene noe helt annet om boka.", "Si meningen sin om en bok med en grunn."],
  'G1-736': ["Eleven lytter til en liten regle, finner ordene som rimer, sier den fram med rytme sammen med klassen og lager en egen linje.", "Si fram en regle og finne rimene."],
  'G1-733': ["Eleven spår hva en bok handler om, stiller spørsmål mens den blir lest, og forteller etterpå hva den tenkte om det som skjedde.", "Snakke om en bok før, under og etter."],
  'G1-734': ["Eleven lytter til en kort fortelling, finner ut hvem som er med, hvordan de er, og hvem som sier hva, og tegner den figuren den liker best.", "Beskrive personene i en fortelling."],
  'G1-735': ["Eleven lytter til et folkeeventyr, setter bildene i rekkefølge og forteller det igjen til en annen med først, så og til slutt.", "Gjenfortelle et eventyr."],
  'G1-966': ["Eleven viser hvordan den har møtt fortellinger, i bildebok, lydbok, film eller tegneserie, og forteller hva den liker best.", "Fortelle om sin egen lesing."],
  'G1-886': ["Eleven lytter til en liten fortelling og forteller hva den ligner på: noe eleven selv har opplevd, sett eller hørt om før.", "Knytte en fortelling til egne opplevelser."],
  'G1-718': ["Eleven begynner setningen med stor forbokstav, setter punktum til slutt og retter setninger der stor bokstav eller punktum mangler.", "Skrive setninger med stor bokstav og punktum."],
  'G1-722': ["Eleven leser en liten tekst flere ganger, slik at ordene henger sammen, og finner svar på noen enkle spørsmål i teksten.", "Lese en liten tekst med flyt."],
  'G1-967': ["Eleven kjenner igjen åtte småord vi møter i nesten alle tekster: og, det, på, som, til, var, ikke og med. Ordene øves i rader og i setninger.", "Kjenne igjen åtte vanlige småord."],
  'G1-739': ["Eleven leser en kort fortelling på egen hånd og finner svar på hvem, hva og hvor, ved å gå tilbake og se etter i teksten.", "Lese en fortelling og finne svaret."],
  'G1-786': ["Eleven leser en tekst tre ganger, stopper ved punktum og bruker stemmen når det står et spørsmålstegn eller et utropstegn.", "Lese med flyt og innlevelse."],
  'G1-581': ["Eleven hører og leser en kort fabel etter Æsop, forteller den igjen og velger setningen som sier hva vi kan lære av den.", "Lese en fabel og finne det vi lærer."],
  'G1-582': ["Eleven finner ut hvordan en person i en fortelling har det, og bruker ord som glad, lei seg, redd, stolt og spent når den forteller.", "Bruke ord for følelser."],
  'G1-888': ["Eleven leser sin rolle i et lite skuespill, følger med på hvem som snakker, og bruker stemmen slik at det passer til personen.", "Lese en rolle i et skuespill."],
  'G1-730': ["Eleven finner ordene i en setning som har rent sammen, teller dem og skriver setningen riktig med mellomrom mellom ordene.", "Skrive med mellomrom mellom ordene."],
  'G1-708': ["Eleven ser på et bilde og skriver en hel setning om det: hvem det er, og hva den gjør, med stor bokstav først og punktum til slutt.", "Skrive en setning til et bilde."],
  'G1-740': ["Eleven skriver om seg selv med støtte i Jeg heter, Jeg liker og Jeg er god til, og velger selv hva den vil fortelle de andre.", "Skrive noen setninger om seg selv."],
  'G1-741': ["Eleven skriver en pakkeliste til en tur og leser og skriver en lapp med hilsen, beskjed og navn: skriving som er til nytte.", "Skrive en pakkeliste og en lapp."],
  'G1-750': ["Eleven forteller og skriver en liten fortelling til tre bilder og bruker først, så og til slutt for å vise rekkefølgen tydelig.", "Skrive en fortelling til tre bilder."],
  'G1-742': ["Eleven leser en tekst høyt for en annen, legger til noe den andre vil vite, og ser etter stor bokstav, mellomrom og punktum.", "Lese høyt og gjøre teksten bedre."],
  'G1-743': ["Eleven finner bokstavene på et norsk tastatur, også æ, ø og å, og skriver ord og setninger med stor bokstav, mellomrom og punktum.", "Skrive ord og setninger på tastatur."],
  'G1-744': ["Eleven leser to korte tekster om samme dyr og finner ut hvilken som er diktet, og hvilken som forteller noe som er sant.", "Skille mellom fortelling og faktatekst."],
  'G1-745': ["Eleven leser en kort faktatekst om rev, elg, sel, frosk eller piggsvin og finner svar på spørsmål ved å se etter i teksten.", "Lese en faktatekst og finne svar."],
  'G1-746': ["Eleven finner overskrift, bilde og bildetekst på en faktaside, velger dem som passer, og lager sin egen lille faktaside.", "Bruke overskrift og bildetekst."],
  'G1-747': ["Eleven lærer fire ting å gjøre når et ord er vanskelig: lese lyd for lyd, lese om igjen, se på bildet eller spørre noen.", "Bruke fire triks når et ord er vanskelig."],
  'G1-748': ["Eleven velger et dyr og skriver sanne setninger om hvordan det ser ut, hvor det bor, hva det spiser, og hva det kan gjøre.", "Skrive noen setninger med fakta."],
  'G1-749': ["Eleven leser en oppskrift med fire bilder og korte setninger, setter dem i riktig rekkefølge og lager noe: karse, fuglemat eller en rasle.", "Lese en oppskrift med bilder."],
  'G1-970': ["Eleven leser korte skilt og lapper, finner ut hva de vil fortelle oss, og lager et skilt som noen i klassen kan få bruk for.", "Lese og lage skilt."],
  'G2-651': ["Eleven samler ord i grupper, finner gjøkungen som ikke hører til, og bruker fellesord som frukt, klær, verktøy, møbler og dyr.", "Bruke fellesord for grupper av ord."],
};
const LETTERS = ['G1-710', 'G1-711', 'G1-714', 'G1-716', 'G1-719', 'G1-720', 'G1-724', 'G1-725', 'G1-727', 'G1-702', 'G1-706'];
// These two name no onlyLocales, so the loader counts Norwegian as printed, but their build refuses it ("no no bank"): no
// Norwegian page of them was ever built or published. replaces: true only says that this page is the Norwegian one.
const REPLACES = new Set(['G1-581', 'G1-582']);
// every page of the batch is a 1. trinn page, also where the type carries another grade's number
const skill = (id, full, short) => (spec) => ({ skillSentence: { ...(spec.skillSentence || {}), no: { full, short } }, ageRangeByLocale: { ...(spec.ageRangeByLocale || {}), no: '6-8' } });
const entry = (id, build) => [id, { build, ...(REPLACES.has(id) ? { replaces: true } : {}), verify: X.verifyAll, levelSetWords: X.levelSetWords, chain: skill(id, ...SKILL[id]) }];
module.exports = {
  // the type prints its Norwegian page itself; only the Norwegian description was missing
  'G1-510': { chain: skill('G1-510', "Eleven skriver et postkort til noen den er glad i, med hilsen, noen få setninger og navnet sitt til slutt, og ser hvor adressen står.", "Skrive et postkort med hilsen og navn.") },
  ...Object.fromEntries([...LETTERS.map((id, i) => entry(id, (args, ctx) => L.build(i + 1, args, ctx))), ...SIDER.flatMap((M) => Object.keys(M.PAGES).map((id) => entry(id, (args, ctx) => M.build(id, args, ctx))))]),
};
