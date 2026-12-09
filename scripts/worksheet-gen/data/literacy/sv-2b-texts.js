/**
 * sv-2b-texts.js — the texts of Batch SV-2b (Daily Teaching System Stage F-3, 2026-12-09): the stories of G2-733 (in
 * paragraphs, to cut apart and order), the fact book of G2-738 (a contents page, the fact pages, the questions), the
 * two folding instructions of G2-740. Original Swedish, written for årskurs 2, every word within the reading scope of
 * stage 15 (no ch, no c spoken k, no -tion, no gick / kille / kex / keps, no igen / sig / något / några).
 *
 * GIT-IGNORED (data/): commit with `git add -f`.
 *
 * Every fact is true of every animal it names (no fact true only of some: «Räven bor i skogen» was refused by the SV-2a
 * review). The folding steps were checked against the real folds: the paper hat (tidningshatt) is the first half of the
 * paper boat and is done in exactly these steps; the dog face is the classic two-fold dog.
 */
'use strict';

/* ================================================================ G2-733 the parts of a story */
/** parts: [key, paragraph] in the right order; pics: a picture word per paragraph (level 1). Level 1 and 2: inledning,
 * händelse, avslutning; level 3: inledning, problem, lösning, avslutning (the händelse holds a problem and its solution). */
const STORY3 = [
  { title: 'Snödagen', level: 1, pics: ['kälke', 'snögubbe', 'mjölk'], parts: [
    ['inledning', 'Det var en kall dag i januari. Ella och Omar bodde i samma hus. När de tittade ut var hela gården vit, för det hade snöat hela natten. De tog fram mössor och vantar och drog ut kälken.'],
    ['handelse', 'I backen åkte de kälke många gånger. Sedan byggde de en stor snögubbe. Omar rullade tre stora bollar. Ella satte en morot som näsa och två stenar som ögon. Snögubben fick Omars röda mössa.'],
    ['avslutning', 'Till slut blev det mörkt och de frös om händerna. De sprang hem till Ellas mamma. Där fick de varm mjölk och bullar. Det var den bästa dagen på hela vintern, tyckte de.'],
  ] },
  { title: 'Fisketuren', level: 1, pics: ['fiskespö', 'fisk2', 'kök'], parts: [
    ['inledning', 'En morgon i juli väckte morfar Leo innan sju. Solen hade precis kommit upp. De bar ner spöna och en burk med mask till den lilla båten vid sjön.'],
    ['handelse', 'Morfar rodde ut på sjön. Leo satte en mask på kroken och kastade ut. Länge hände ingenting. Plötsligt drog det hårt i linan. Leo vevade och vevade. Upp kom en stor, blank fisk!'],
    ['avslutning', 'När de kom hem stekte morfar fisken i köket. Leo dukade bordet. – Det är den godaste fisk jag har ätit, sa Leo. Morfar log och lovade att de snart skulle åka ut en gång till.'],
  ] },
  { title: 'Den borttappade nallen', level: 2, parts: [
    ['inledning', 'Sara hade en gammal nalle som hette Brum. Han var brun och mjuk och hade bara ett öra kvar. Sara tog med Brum överallt, till skolan, till mormor och till parken.'],
    ['handelse', 'En dag lekte Sara i sandlådan och på gungan. När det var dags att gå hem var Brum borta! Sara letade under bänken, bakom buskarna och i sanden. Hon hittade ingen nalle.'],
    ['avslutning', 'Då kom grannens hund Pricken springande med Brum i munnen. Sara skrattade och kramade både Pricken och Brum. Sedan lovade hon att alltid hålla bättre koll på sin nalle.'],
  ] },
  { title: 'Ekorren vid fågelbordet', level: 2, parts: [
    ['inledning', 'Hemma hos Nils står ett fågelbord utanför köksfönstret. Varje morgon kommer små fåglar dit och äter frön. Nils brukar sitta vid fönstret och titta på dem.'],
    ['handelse', 'En dag satt en ekorre mitt på bordet. Den åt upp alla frön, och fåglarna fick ingenting. Nils knackade på fönstret, men ekorren bara tittade på honom och åt vidare.'],
    ['avslutning', 'Då byggde Nils och pappa ett eget litet bord till ekorren. De satte upp det i en tall och lade dit nötter. Sedan dess äter ekorren där, och fåglarna får vara i fred.'],
  ] },
];
const STORY4 = [
  { title: 'Draken i björken', level: 3, parts: [
    ['inledning', 'Det blåste mycket en lördag i maj. Alva och hennes lillebror Otto tog med sin nya drake till ängen bakom huset. Draken var röd och hade en lång svans av band.'],
    ['problem', 'Draken flög högt upp mot molnen. Men plötsligt kom en stark vindby. Draken for rakt in i en hög björk och fastnade i en gren. Otto började gråta.'],
    ['losning', 'Alva tänkte efter. Hon sprang hem och hämtade pappa och den långa stegen från förrådet. Pappa klättrade upp på stegen och lossade linan. Draken seglade sakta ner i Ottos famn.'],
    ['avslutning', 'Sedan flög de draken på ängen hela eftermiddagen, men långt bort från björken. På kvällen ritade Otto en bild av draken i trädet.'],
  ] },
  { title: 'Katten på taket', level: 3, parts: [
    ['inledning', 'Familjen Berg bor i ett gult hus vid havet. De har en katt som heter Missan. Missan älskar att vara ute och jaga flugor i trädgården.'],
    ['problem', 'En kväll klättrade Missan upp på taket. Sedan vågade hon inte hoppa ner. Hon satt vid skorstenen och jamade hela kvällen. Familjen Berg var inte hemma.'],
    ['losning', 'Ella i huset bredvid hörde Missan. Hon hämtade sin mamma, som ställde en stege mot väggen. Ella lade en bit fisk på den översta stegpinnen. Missan tog ett steg i taget och kom ner.'],
    ['avslutning', 'När familjen Berg kom hem tackade de Ella och bjöd henne på glass. Missan fick sova inne den natten, hopkrupen i sin korg.'],
  ] },
];
/** the staircase steps: key → the heading the child reads */
const STORY_STEPS = { inledning: 'Inledning', handelse: 'Händelse', problem: 'Händelse, problemet', losning: 'Händelse, lösningen', avslutning: 'Avslutning' };

/* ================================================================ G2-738 the fact book */
const BOOK = {
  title: 'Djuren i skogen',
  pages: [
    { page: 4, animal: 'Räven', pic: 'räv', text: 'Räven har röd päls och en lång, yvig svans. Den äter möss, fåglar och bär. Rävens ungar kallas valpar. De föds i ett gryt under marken.' },
    { page: 6, animal: 'Älgen', pic: 'älg', text: 'Älgen är det största djuret i den svenska skogen. Den äter blad, kvistar och unga tallskott. Älgen kan simma långt. Älgens unge kallas kalv.' },
    { page: 8, animal: 'Ekorren', pic: 'ekorre', text: 'Ekorren har en yvig svans. På vintern har den tofsar på öronen. Den äter frön från kottar, nötter och svamp. Ekorrens runda bo i trädet kallas kula.' },
    { page: 10, animal: 'Igelkotten', pic: 'igelkott', text: 'Igelkotten har vassa taggar på ryggen. Den äter maskar, sniglar och skalbaggar. Igelkotten letar mat på natten. På vintern sover den i ett bo av löv.' },
    { page: 12, animal: 'Ugglan', pic: 'uggla', text: 'Ugglan har stora ögon och ser bra i mörkret. Den kan vrida huvudet långt bakåt. Ugglan äter möss och andra små djur. När ugglan flyger hör man nästan ingenting.' },
    { page: 14, animal: 'Myran', pic: 'myra', text: 'Skogsmyrorna bor tillsammans i en stack. Stacken är byggd av barr och pinnar. En myra kan bära saker som är tyngre än den själv. Skogsmyror äter små djur och söt saft från bladlöss.' },
  ],
  /** [question the child reads, the page, the answer (teacher's key), words of the answer that stand in that page's text] */
  questions: [
    ['Vad kallas rävens ungar?', 4, 'valpar', ['valpar']], ['Var föds rävens ungar?', 4, 'i ett gryt under marken', ['gryt']],
    ['Vad kallas älgens unge?', 6, 'kalv', ['kalv']], ['Vad äter älgen?', 6, 'blad, kvistar och unga tallskott', ['kvistar']],
    ['Vad kallas ekorrens bo?', 8, 'kula', ['kula']], ['När har ekorren tofsar på öronen?', 8, 'på vintern', ['tofsar', 'vintern']],
    ['Vad äter igelkotten?', 10, 'maskar, sniglar och skalbaggar', ['sniglar']], ['När letar igelkotten mat?', 10, 'på natten', ['natten']],
    ['Vad kan ugglan vrida långt bakåt?', 12, 'huvudet', ['huvudet']], ['Vad hör man när ugglan flyger?', 12, 'nästan ingenting', ['ingenting']],
    ['Vad är stacken byggd av?', 14, 'barr och pinnar', ['barr', 'pinnar']], ['Var bor skogsmyrorna?', 14, 'tillsammans i en stack', ['stack']],
  ],
};

/* ================================================================ G2-740 folding instructions */
/** steps: [the text the child reads, the drawing's key]; four: the level-1 steps (two folds as one step) */
const FOLD = [
  { name: 'hatt', title: 'Vik en pappershatt', stuff: ['ett stort papper'], done: 'hatten',
    steps: [['Vik papperet på mitten, uppifrån och ner.', 'h1'], ['Vik ner de två övre hörnen mot mitten.', 'h2'], ['Vik upp den nedre kanten på framsidan.', 'h3'],
      ['Vänd på papperet.', 'h4'], ['Vik upp den nedre kanten på den här sidan också. Nu är hatten klar!', 'h5']],
    four: [['Vik papperet på mitten, uppifrån och ner.', 'h1'], ['Vik ner de två övre hörnen mot mitten.', 'h2'], ['Vik upp den nedre kanten på framsidan.', 'h3'],
      ['Vänd på papperet och vik upp den andra kanten. Nu är hatten klar!', 'h5']] },
  { name: 'hund', title: 'Vik en hund', stuff: ['ett kvadratiskt papper', 'en penna'], done: 'hunden',
    steps: [['Vik papperet snett, så att det blir en triangel.', 'd1'], ['Vänd triangeln så att spetsen pekar nedåt.', 'd2'], ['Vik ner det vänstra hörnet. Det blir ett öra.', 'd3'],
      ['Vik ner det högra hörnet. Det blir det andra örat.', 'd4'], ['Vik upp spetsen lite och rita ögon och nos.', 'd5']],
    four: [['Vik papperet snett, så att det blir en triangel.', 'd1'], ['Vänd triangeln så att spetsen pekar nedåt.', 'd2'], ['Vik ner de två övre hörnen. De blir öron.', 'd4'],
      ['Vik upp spetsen lite och rita ögon och nos.', 'd5']] },
];

module.exports = { STORY3, STORY4, STORY_STEPS, BOOK, FOLD };
