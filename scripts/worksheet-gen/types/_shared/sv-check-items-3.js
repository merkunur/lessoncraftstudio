/**
 * sv-check-items-3.js — the items of the check cards of svenska årskurs 3 (Batch SV-3a G3-737…758 and SV-3b G3-759…784;
 * Stage F-5, 2026-12-10, lcs-stage-d/stage-f/checks-sv/BRIEF-CHECKS-SV3.md). Merged into sv-check-items.js's ITEMS; the
 * engine is sv-checks.js, and every rule of sv-check-items.js's header holds here.
 *
 * What a card asks is what its lesson teaches, in a NEW short text or sentence (a check that asked the worksheet's own
 * story would test what the child remembers of the page, not the skill), with the lesson's own words for its kinds (the
 * four openings of G3-744, the senses of G3-745, the traits of a folk tale of G3-751, the gods of G3-754, the purposes of
 * G3-763, the three boxes of G3-784 …). The word lists of the spelling lessons (G3-770 vanliga ord, G3-771 ord som låter
 * lika) are the lesson's own words: they ARE what the lesson teaches.
 *
 * Every item is årskurs 3 (stage 15: no reading-scope limit). Options of a card are alike in length where the lesson's
 * labels allow it; where a label is longer (”säga vad hen tycker”, ”vänligt och tydligt”), it is the right answer of some
 * cards and a wrong option of others, so length never tells.
 * `write`: the tasks of the writing or observation part of the unit check (scripts/assessments/rubrics/sv.json).
 */
'use strict';

// three options from a lesson's kinds: the right one and the next two in turn (no kind is always beside another)
const others = (kinds, right, k) => { const o = kinds.filter((x) => x !== right); return [o[k % o.length], o[(k + 1) % o.length]]; };

/* ---------------------------------------------------------------- small drawings */
const FONT = "font-family=\"Nunito, sans-serif\" font-weight=\"700\"";
/** a book's register (the alphabetical word list at the back): word … page */
function register(rows) {
  const H = rows.length * 21 + 32;
  return `<svg width="170" height="${H}" viewBox="0 0 170 ${H}" aria-hidden="true"><rect x="1" y="1" width="168" height="${H - 2}" rx="8" fill="#FFFDF8" stroke="#C8BFAE" stroke-width="2"/>`
    + `<text x="12" y="20" ${FONT.replace('700', '800')} font-size="13" fill="#146B5E">Register</text>`
    + rows.map(([w, p], i) => `<text x="12" y="${41 + i * 21}" ${FONT} font-size="13" fill="#3A3530">${w}</text><text x="156" y="${41 + i * 21}" text-anchor="end" ${FONT} font-size="13" fill="#3A3530">${p}</text>`).join('')
    + '</svg>';
}
/** a table with a heading row: [[head1, head2], [a, b], …] */
function table(title, rows) {
  const W = 230, rh = 22, H = 30 + rows.length * rh + 6;
  let g = `<svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" aria-hidden="true"><text x="4" y="16" ${FONT.replace('700', '800')} font-size="13" fill="#146B5E">${title}</text>`;
  rows.forEach(([a, b], i) => {
    const y = 26 + i * rh, head = i === 0;
    g += `<rect x="2" y="${y}" width="150" height="${rh}" fill="${head ? '#E6F0EE' : '#FFFFFF'}" stroke="#8A8276" stroke-width="1.2"/><rect x="152" y="${y}" width="${W - 156}" height="${rh}" fill="${head ? '#E6F0EE' : '#FFFFFF'}" stroke="#8A8276" stroke-width="1.2"/>`
      + `<text x="10" y="${y + 15}" ${head ? FONT.replace('700', '800') : FONT} font-size="12.5" fill="#3A3530">${a}</text><text x="${152 + (W - 156) / 2}" y="${y + 15}" text-anchor="middle" ${head ? FONT.replace('700', '800') : FONT} font-size="12.5" fill="#3A3530">${b}</text>`;
  });
  return g + '</svg>';
}

const ITEMS = {
  /* ================================================================ Läsa och förstå berättelser */
  // G3-737 Läsa med flyt och inlevelse: the observation part (the child reads a new short text aloud; the teacher listens)
  'G3-737': { stage: 15, items: [], write: [
    { id: 'mossan', prompt: 'Den borttappade mössan. Text: Det var fredag eftermiddag, och Ida letade i hela hallen. – Har någon sett min röda mössa? ropade hon. – Den ligger nog kvar i skolan, svarade storebror Kasper. Ida suckade. Hon ville inte gå tillbaka till skolan. Då hörde hon ett litet ljud från korgen vid dörren. Där låg hunden Bamse och sov, med något rött mellan tassarna. – Bamse! viskade Ida och skrattade. Där är den ju! Bamse viftade på svansen och somnade om.' },
    { id: 'snogubben', prompt: 'Snögubben som försvann. Text: I går byggde Elias och Nora en stor snögubbe på gården. Han fick en morot till näsa och en gammal randig halsduk. I morse sprang Elias fram till fönstret. – Nora! Kom och titta! skrek han. Snögubben var borta. På gården låg bara en morot och en halsduk i en vattenpöl. – Vem har tagit honom? frågade Nora förvånat. Pappa tittade upp från tidningen och log. – Solen, sa han. Det är varmt ute i dag.' },
  ] },
  // G3-738 Svaret står i texten eller mellan raderna: a short text and a question whose answer the child must think out
  'G3-738': { stage: 15, items: [
    { q: 'Varför sprang Leo?', s: 'Leo tittade på klockan och sprang det fortaste han kunde mot skolan. Dörren var redan stängd.', right: 'Han var sen till skolan.', wrong: ['Han ville vinna ett lopp.', 'Han hade glömt sin mössa.'] },
    { q: 'Varför grät mormor, tror du?', s: 'Mormor torkade sina tårar och kramade Ali hårt. – Vad du har vuxit! sa hon.', right: 'Hon blev glad att se Ali.', wrong: ['Hon hade slagit sig i foten.', 'Hon hade fått något i ögat.'] },
    { q: 'Vem ropar Saga på?', s: 'Saga hällde upp mjölk i en skål och ställde den på trappan. – Mjau, mjau, kom nu! ropade hon.', right: 'en katt', wrong: ['en hund', 'en häst'] },
    { q: 'Vad hade hänt med maten?', s: 'Det luktade rök i hela huset. Pappa öppnade ugnen och suckade. – I kväll får vi äta något annat.', right: 'Den hade bränt vid.', wrong: ['Den hade frusit.', 'Hunden hade ätit den.'] },
    { q: 'Vart ska klassen åka?', s: 'Alla barnen hade badkläder och en handduk med sig. Fröken räknade dem en gång till innan bussen åkte.', right: 'till badhuset', wrong: ['till biblioteket', 'till museet'] },
    { q: 'Vad kan man säga om Vera?', s: 'Elias hade glömt sin matsäck. Vera bröt sin smörgås mitt itu och gav honom ena halvan.', right: 'Hon är snäll.', wrong: ['Hon är elak.', 'Hon är rädd.'] },
    { q: 'Varför drog Moa täcket över huvudet?', s: 'Det knakade i trappan mitt i natten. Moa drog täcket över huvudet och höll andan.', right: 'Hon blev rädd för ljudet.', wrong: ['Hon ville sova längre.', 'Hon frös om öronen.'] },
    { q: 'Vad hade hänt, tror du?', s: 'Hugo kom hem med leriga byxor och ett stort plåster på knät.', right: 'Han hade ramlat.', wrong: ['Han hade badat.', 'Han hade sovit.'] },
    { q: 'Vad ska familjen göra?', s: 'Lisa ställde fram fyra tallrikar och fyra glas. Sedan tände hon sju ljus på tårtan.', right: 'fira en födelsedag', wrong: ['åka på semester', 'städa i köket'] },
    { q: 'Varför kunde farfar inte läsa lappen?', s: 'Farfar satte på sig glasögonen, men han kunde ändå inte läsa lappen. – Du har skrivit så smått! sa han.', right: 'Bokstäverna var för små.', wrong: ['Han hade inga glasögon.', 'Det var för mörkt ute.'] },
    { q: 'Vad hade hänt med cykeln?', s: 'När Noah kom ut var cykeln borta. Bara låset låg kvar på marken, och det var uppklippt.', right: 'Någon hade stulit den.', wrong: ['Den hade gått sönder.', 'Den stod i garaget.'] },
    { q: 'Vilken årstid är det?', s: 'Löven på marken var gula och röda. Selma krattade ihop dem till en stor hög och hoppade rakt ner i den.', right: 'hösten', wrong: ['våren', 'vintern'] },
  ] },
  // G3-739 Vad tänker och känner personerna? the feeling a short text shows (the lesson's words: orolig, besviken, stolt,
  // lättad); the two wrong options are never a feeling the text could also show
  'G3-739': { stage: 15, items: [
    { q: 'Hur känner sig Maja?', s: 'Maja har tränat länge. I dag simmade hon tjugofem meter för första gången, och alla klappade händerna.', right: 'stolt', wrong: ['orolig', 'besviken'] },
    { q: 'Hur känner sig Ali?', s: 'Ali har längtat efter utflykten hela veckan. Men på morgonen ringer fröken: bussen är trasig, och utflykten blir inte av.', right: 'besviken', wrong: ['stolt', 'lättad'] },
    { q: 'Hur känner sig Elsa?', s: 'Pappa skulle vara hemma klockan fem. Nu är klockan sju, och han svarar inte i telefonen. Elsa tittar ut genom fönstret hela tiden.', right: 'orolig', wrong: ['stolt', 'lättad'] },
    { q: 'Hur känner sig Leo?', s: 'Leo trodde att han hade tappat nyckeln till huset. Då kände han något i jackfickan. Där låg den!', right: 'lättad', wrong: ['besviken', 'stolt'] },
    { q: 'Hur känner sig Sara?', s: 'I morgon ska Sara läsa sin dikt för hela skolan. Hon kan inte somna och tänker på allt som kan gå fel.', right: 'orolig', wrong: ['stolt', 'besviken'] },
    { q: 'Hur känner sig Omar?', s: 'Omar har byggt en fågelholk alldeles själv. Han visar den för alla som kommer hem till familjen.', right: 'stolt', wrong: ['orolig', 'besviken'] },
    { q: 'Hur känner sig Vera?', s: 'Vera hade hoppats på en valp i födelsedagspresent. I paketet låg ett pussel.', right: 'besviken', wrong: ['lättad', 'orolig'] },
    { q: 'Hur känner sig Hugo?', s: 'Hugo var säker på att han hade glömt läxboken hemma. Men när han öppnade väskan låg den överst.', right: 'lättad', wrong: ['besviken', 'stolt'] },
    { q: 'Hur känner sig Noah?', s: 'Lillasyster Moa har hög feber. Mamma ringer doktorn, och Noah går fram och tillbaka i köket.', right: 'orolig', wrong: ['stolt', 'lättad'] },
    { q: 'Hur känner sig Isak?', s: 'Isak har sparat pengar länge till ett spel. När han kommer till affären är spelet slutsålt.', right: 'besviken', wrong: ['stolt', 'lättad'] },
    { q: 'Hur känner sig Klara?', s: 'Klara stod på scenen och sjöng hela sången utan att tappa bort sig. Farmor vinkade från första raden.', right: 'stolt', wrong: ['orolig', 'besviken'] },
    { q: 'Hur känner sig Elias?', s: 'Det åskade hela natten, och Elias låg vaken och var rädd. På morgonen sken solen, och allt var som vanligt igen.', right: 'lättad', wrong: ['stolt', 'besviken'] },
  ] },
  // G3-740 Budskapet i berättelsen: a short fable and its message (no option says alltid or aldrig: in a first draft only the
  // wrong morals did, a tell by word)
  'G3-740': { stage: 15, items: [
    { q: 'Vad är budskapet i fabeln?', s: 'Haren skrattade åt sköldpaddan som gick så sakta. De tävlade. Haren sprang fort och lade sig sedan att sova. Sköldpaddan gick och gick och kom först i mål.', right: 'Den som inte ger upp kommer fram.', wrong: ['Den som är snabbast vinner.', 'Det är dumt att tävla med andra.'] },
    { q: 'Vad är budskapet i fabeln?', s: 'En korp satt i ett träd med en ost i näbben. – Vilken vacker röst du måste ha! sa räven. Sjung för mig! Korpen sjöng, och osten föll ner till räven.', right: 'Tro inte på allt fint som andra säger.', wrong: ['Man ska dela med sig av maten.', 'Det är farligt att sitta högt i ett träd.'] },
    { q: 'Vad är budskapet i fabeln?', s: 'Hela sommaren samlade myran mat, medan syrsan bara spelade och sjöng. När vintern kom hade myran mat, men syrsan var hungrig.', right: 'Gör det du behöver göra i tid.', wrong: ['Det är dumt att spela och sjunga.', 'Myror är starkare än syrsor.'] },
    { q: 'Vad är budskapet i fabeln?', s: 'Ett lejon fångade en liten mus men släppte den. En dag fastnade lejonet i ett nät. Musen gnagde sönder nätet, och lejonet kom loss.', right: 'Även den som är liten kan hjälpa.', wrong: ['De stora djuren är starkast.', 'Man ska inte gå ut i skogen.'] },
    { q: 'Vad är budskapet i fabeln?', s: 'En pojke vaktade får. Två gånger ropade han ”Vargen kommer!” fast det inte var sant. Den tredje gången kom vargen på riktigt, men ingen trodde på honom.', right: 'Den som ljuger blir inte trodd.', wrong: ['Man ska ropa när man har tråkigt.', 'Får är rädda för vargar.'] },
    { q: 'Vad är budskapet i fabeln?', s: 'En hund bar ett ben över en bro. I vattnet såg den en annan hund med ett ben. Den ville ha det benet också och skällde. Då föll dess eget ben ner i vattnet.', right: 'Den som vill ha allt kan förlora det den har.', wrong: ['Hundar ska inte bära ben över en bro.', 'Man ska skälla på hundar man inte känner.'] },
    { q: 'Vad är budskapet i fabeln?', s: 'Vinden och solen tävlade om vem som kunde få en man att ta av sig jackan. Vinden blåste hårt, men mannen höll i jackan. Solen sken varmt, och mannen tog av sig jackan.', right: 'Med vänlighet kommer man längre än med kraft.', wrong: ['Den som blåser hårdast vinner till slut.', 'Man ska ha jacka på sig när man är ute.'] },
    { q: 'Vad är budskapet i fabeln?', s: 'En törstig kråka hittade en kruka med lite vatten i botten. Hon nådde inte ner. Då släppte hon i en sten i taget, tills vattnet steg och hon kunde dricka.', right: 'Den som tänker efter kan lösa problem.', wrong: ['Kråkor tycker om att samla runda stenar.', 'Man ska inte dricka vatten ur en gammal kruka.'] },
    { q: 'Vad är budskapet i fabeln?', s: 'Fem pinnar knöts ihop till ett knippe. Ingen av bröderna kunde bryta knippet. När pinnarna låg en och en bröt de dem lätt.', right: 'Tillsammans är man starkare.', wrong: ['Pinnar går lätt sönder.', 'Den äldsta brodern är starkast.'] },
    { q: 'Vad är budskapet i fabeln?', s: 'En åsna klädde ut sig i ett lejonskinn och skrämde alla djur i skogen. Men när den började skria förstod räven vem det var och skrattade.', right: 'Man kan inte låtsas vara någon annan länge.', wrong: ['Lejon är de farligaste djuren i hela skogen.', 'Räven är rädd för både åsnan och lejonet.'] },
  ] },

  /* ================================================================ Skriva en berättande text */
  // G3-744 En inledning som väcker intresse: which of the four openings (the lesson's own labels)
  'G3-744': { stage: 15, items: () => {
    const K = ['Beskriver platsen', 'Börjar med ett ljud', 'Börjar med en fråga', 'Berättar om en person'];
    const L = [
      ['Dimman låg tjock över den gamla hamnen.', 0], ['Det var mörkt och kallt i den stora skogen.', 0], ['Sanden var varm och havet glittrade i solen.', 0],
      ['Krasch!', 1], ['Dunk, dunk, dunk!', 1], ['Pip, pip!', 1],
      ['Har du någonsin hittat en hemlig dörr?', 2], ['Vad skulle du göra om du kunde flyga?', 2], ['Vet du vad som hände på skolgården i går?', 2],
      ['Leo var den minsta i klassen, men han var snabbast av alla.', 3], ['Farmor Greta hade alltid en hemlighet i fickan.', 3], ['Nora var rädd för allt utom hundar.', 3],
    ];
    return L.map(([s, k], i) => ({ q: 'Hur börjar inledningen?', s, right: K[k], wrong: others(K, K[k], i) }));
  } },
  // G3-745 Beskriva miljön: which sense a describing sentence uses (the lesson's labels Jag ser, Jag hör, Det känns, Det
  // luktar); no sentence holds the word of its own sense
  'G3-745': { stage: 15, items: () => {
    const K = ['Jag ser', 'Jag hör', 'Det känns', 'Det luktar'];
    const L = [
      ['Taket är rött och fönstren har vita gardiner.', 0], ['Över sjön står en regnbåge i alla färger.', 0], ['På bordet står en blå vas med gula tulpaner.', 0],
      ['En hund skäller långt borta och kyrkklockorna ringer.', 1], ['Det knastrar i brasan och regnet smattrar på taket.', 1], ['Bilarna tutar och en buss bromsar in.', 1],
      ['Gräset är vått och kallt under mina bara fötter.', 2], ['Stenen i min hand är len och varm av solen.', 2], ['Snöflingorna smälter kalla på kinden.', 2],
      ['Det doftar av nyklippt gräs och syrener.', 3], ['Från bageriet kommer en doft av kanelbullar.', 3], ['I ladan är det en stark doft av hö och häst.', 3],
    ];
    return L.map(([s, k], i) => ({ q: 'Vilket sinne använder meningen?', s, right: K[k], wrong: others(K, K[k], i) }));
  } },
  // G3-746 Sambandsord: the linking word that fits (a wrong option never fits the sentence; a gap at the start of a
  // sentence has every option with a capital letter)
  'G3-746': { stage: 15, items: [
    { q: 'Vilket sambandsord passar?', s: 'Det regnade hela dagen. ___ stannade vi inne och spelade spel.', right: 'Därför', wrong: ['Plötsligt', 'Medan'] },
    { q: 'Vilket sambandsord passar?', s: 'Vi gick genom den mörka skogen. ___ hördes ett högt brak bakom oss.', right: 'Plötsligt', wrong: ['Därför', 'Medan'] },
    { q: 'Vilket sambandsord passar?', s: '___ pappa lagade mat, dukade jag bordet.', right: 'Medan', wrong: ['Därför', 'Plötsligt'] },
    { q: 'Vilket sambandsord passar?', s: 'Jag ville gärna följa med, ___ jag hade feber.', right: 'men', wrong: ['därför', 'först'] },
    { q: 'Vilket sambandsord passar?', s: 'Vi letade efter katten i flera timmar. ___ hittade vi den i garaget.', right: 'Till slut', wrong: ['Medan', 'Först'] },
    { q: 'Vilket sambandsord passar?', s: '___ tog vi på oss flytvästarna. Sedan klev vi i båten.', right: 'Först', wrong: ['Till slut', 'Medan'] },
    { q: 'Vilket sambandsord passar?', s: 'Bussen var försenad. ___ kom vi för sent till skolan.', right: 'Därför', wrong: ['Medan', 'Först'] },
    { q: 'Vilket sambandsord passar?', s: 'Jag lade mig i sängen och läste en stund. ___ somnade jag.', right: 'Till slut', wrong: ['Medan', 'Först'] },
    { q: 'Vilket sambandsord passar?', s: 'Hunden skällde och skällde, ___ ingen kom och öppnade dörren.', right: 'men', wrong: ['därför', 'först'] },
    { q: 'Vilket sambandsord passar?', s: 'Vi åt glass ___ vi väntade på bussen.', right: 'medan', wrong: ['därför', 'plötsligt'] },
    { q: 'Vilket sambandsord passar?', s: 'Ella hade glömt sin nyckel. ___ fick hon vänta på trappan.', right: 'Därför', wrong: ['Medan', 'Plötsligt'] },
    { q: 'Vilket sambandsord passar?', s: 'Vi satt tysta och tittade på sjön. ___ hoppade en stor fisk upp ur vattnet.', right: 'Plötsligt', wrong: ['Därför', 'Medan'] },
  ] },
  // G3-747 Repliker: the speech verb the picture's cue asks for (a shout, a question, a whisper, an answer; the lesson's
  // verbs), and a line of dialogue written after its dash
  'G3-747': { stage: 15, items: [
    { q: 'Maja säger det tyst i kompisens öra. Vilket ord passar?', s: '– Det är en hemlighet, ___ Maja.', right: 'viskade', wrong: ['ropade', 'frågade'] },
    { q: 'Omar vill att kompisen långt bort ska höra honom. Vilket ord passar?', s: '– Akta dig, bollen kommer! ___ Omar.', right: 'ropade', wrong: ['viskade', 'svarade'] },
    { q: 'Sara vill låna något och pratar med vanlig röst. Vilket ord passar?', s: '– Får jag låna din penna? ___ Sara.', right: 'frågade', wrong: ['viskade', 'ropade'] },
    { q: 'Pappa säger det mycket tyst. Vilket ord passar?', s: '– Bebisen har somnat, ___ pappa.', right: 'viskade', wrong: ['ropade', 'frågade'] },
    { q: 'Ali är glad och säger det mycket högt. Vilket ord passar?', s: '– Mål! ___ Ali och sträckte upp armarna.', right: 'ropade', wrong: ['viskade', 'frågade'] },
    { q: 'Nora har fått en fråga och säger ja med vanlig röst. Vilket ord passar?', s: '– Ja, jag följer gärna med, ___ Nora.', right: 'svarade', wrong: ['frågade', 'viskade'] },
    { q: 'Vilken replik är rätt skriven?', right: '– Kom hit, Sixten! ropade Ella.', wrong: ['Kom hit, Sixten! ropade Ella.', 'Kom hit, Sixten! – ropade Ella.'] },
    { q: 'Vilken replik är rätt skriven?', right: '– Var är min mössa? frågade Leo.', wrong: ['Var är min mössa? frågade Leo.', 'Var är min mössa? – frågade Leo.'] },
    { q: 'Vilken replik är rätt skriven?', right: '– Jag är hungrig, sa Hugo.', wrong: ['Jag är hungrig, sa Hugo.', 'Jag är hungrig, – sa Hugo.'] },
    { q: 'Vilken replik är rätt skriven?', right: '– Tyst, katten sover, viskade Moa.', wrong: ['Tyst, katten sover, viskade Moa.', 'Tyst, katten sover, – viskade Moa.'] },
    { q: 'Vilken replik är rätt skriven?', right: '– Nej, jag vill inte, svarade Isak.', wrong: ['Nej, jag vill inte, svarade Isak.', 'Nej, jag vill inte, – svarade Isak.'] },
  ] },
  // G3-748 Från plan till text: the writing part of the unit check
  'G3-748': { stage: 15, items: [], write: [
    { id: 'kartan', prompt: 'Skriv en berättelse om ett barn som hittar en gammal karta på vinden. Planera först: personer, miljö, problem, lösning och slut.' },
    { id: 'stromavbrott', prompt: 'Skriv en berättelse om en kväll när strömmen går i hela huset. Planera först: personer, miljö, problem, lösning och slut.' },
  ] },

  /* ================================================================ Sagor, myter och dikter */
  // G3-751 Folksagans kännetecken: which trait a sentence of a (new) folk tale shows; a wrong option is never a trait the
  // sentence also shows (a witch is evil: a sentence of magic by a witch never offers Gott och ont)
  'G3-751': { stage: 15, items: () => {
    const L = [
      ['Det var en gång en fattig fiskare som bodde i en liten stuga vid havet.', 'Det var en gång', ['Trolldom', 'Lyckligt slut']],
      ['Det var en gång en kung som hade ett stort slott av sten.', 'Det var en gång', ['Tre av något', 'Gott och ont']],
      ['Kungen hade tre döttrar, och den yngsta var modigast.', 'Tre av något', ['Trolldom', 'Lyckligt slut']],
      ['Prinsen fick försöka tre gånger att klättra upp för det branta berget.', 'Tre av något', ['Det var en gång', 'Lyckligt slut']],
      ['Gumman gav flickan tre nötter och sa: ”Öppna dem när du är i nöd.”', 'Tre av något', ['Det var en gång', 'Gott och ont']],
      ['Häxan rörde i grytan, och genast blev pojken en groda.', 'Trolldom', ['Det var en gång', 'Lyckligt slut']],
      ['Med den magiska ringen kunde pojken bli osynlig.', 'Trolldom', ['Det var en gång', 'Tre av något']],
      ['Gumman blåste på kvasten, och den började flyga.', 'Trolldom', ['Lyckligt slut', 'Tre av något']],
      ['Den elaka styvmodern låste in den snälla flickan i tornet.', 'Gott och ont', ['Trolldom', 'Det var en gång']],
      ['Trollet var girigt och elakt, men herdepojken var snäll mot alla.', 'Gott och ont', ['Det var en gång', 'Lyckligt slut']],
      ['Sedan levde de lyckliga i alla sina dagar.', 'Lyckligt slut', ['Det var en gång', 'Trolldom']],
      ['Bröllopet varade i sju dagar, och hela landet firade.', 'Lyckligt slut', ['Tre av något', 'Trolldom']],
    ];
    return L.map(([s, r, w]) => ({ q: 'Vilket kännetecken på en folksaga visar meningen?', s, right: r, wrong: w }));
  } },
  // G3-753 Skriva en egen saga: the writing part of the unit check
  'G3-753': { stage: 15, items: [], write: [
    { id: 'nyckeln', prompt: 'Skriv en saga om en flicka som får en magisk nyckel av en gammal gumma i skogen.' },
    { id: 'trollet', prompt: 'Skriv en saga om en pojke som måste rädda sin syster från ett troll i berget.' },
  ] },
  // G3-754 Nordiska myter: which god (the lesson's facts of Tor, Oden and Loke)
  'G3-754': { stage: 15, items: () => {
    const L = [
      ['Han har en hammare som heter Mjölner.', 'Tor'], ['När han åker över himlen hör människorna åskan.', 'Tor'], ['Han är den starkaste av alla gudar.', 'Tor'], ['Hans vagn dras av två bockar.', 'Tor'],
      ['Han kan se ut över hela världen från sin höga stol.', 'Oden'], ['Han har ett spjut som heter Gungner.', 'Oden'], ['Han är den klokaste av gudarna.', 'Oden'],
      ['Han kan förvandla sig till vad han vill.', 'Loke'], ['Han gjorde det första fiskenätet.', 'Loke'], ['Han är listig och lurar ibland de andra gudarna.', 'Loke'], ['En natt klippte han av allt hår på Sivs huvud.', 'Loke'],
    ];
    return L.map(([s, r]) => ({ q: 'Vilken gud handlar meningen om?', s, right: r, wrong: ['Tor', 'Oden', 'Loke'].filter((g) => g !== r) }));
  } },
  // G3-755 Dikter: rim och bilder (a word that rhymes; what a line of a poem compares a thing with)
  'G3-755': { stage: 15, items: () => {
    // (one right answer: no wrong option rhymes with the word, nor nearly: sjö is never an option beside snö; one wrong option
    // begins with the word's letter and one does not, and stol, frisk and drag do too, so the first letter never tells)
    const R = [['boll', 'troll', ['bil', 'kopp']], ['sol', 'stol', ['sal', 'mus']], ['snö', 'frö', ['sax', 'hatt']], ['fisk', 'frisk', ['fot', 'lök']], ['hund', 'stund', ['hand', 'pil']], ['lampa', 'trampa', ['lamm', 'kudde']], ['bär', 'här', ['bord', 'sko']], ['vind', 'kind', ['vante', 'ros']], ['dag', 'drag', ['dal', 'ko']], ['säng', 'äng', ['sand', 'båt']]];
    const out = R.map(([w, r, x]) => ({ q: 'Vilket ord rimmar på ”' + w + '”?', right: r, wrong: x }));
    const B = [
      ['Snön ligger som ett vitt täcke över ängen.', 'snön', 'ett täcke', ['ett moln', 'en sjö']],
      ['Stjärnorna blinkar som små lampor i natten.', 'stjärnorna', 'lampor', ['ögon', 'blommor']],
      ['Löven dansar som små fjärilar i luften.', 'löven', 'fjärilar', ['fåglar', 'flingor']],
      ['Sjön ligger stilla och blank som en spegel.', 'sjön', 'en spegel', ['en tallrik', 'ett fönster']],
    ];
    for (const [s, what, r, x] of B) out.push({ q: 'En rad ur en dikt. Vad jämförs ' + what + ' med?', s, right: r, wrong: x });
    return out;
  } },
  // G3-757 Barnboksförfattare: Astrid Lindgren, Elsa Beskow and an author of today (Martin Widmark), from the lesson's
  // author portraits (the books G2-716 asks are not asked again)
  'G3-757': { stage: 15, items: () => {
    const A = ['Astrid Lindgren', 'Elsa Beskow', 'Martin Widmark'];
    const L = [
      ['Vem föddes på en gård nära Vimmerby i Småland?', 0], ['Vem skrev boken ”Ronja Rövardotter”?', 0], ['I vems böcker är barnen ofta modiga och busiga?', 0],
      ['Vem skrev och ritade boken ”Tomtebobarnen”?', 1], ['Vem skrev boken ”Puttes äventyr i blåbärsskogen”?', 1], ['Vem skrev boken ”Tant Grön, tant Brun och tant Gredelin”?', 1],
      ['Vem ritade själv alla bilder i sina böcker?', 1], ['Vems böcker handlar ofta om naturen och små varelser i skogen?', 1], ['Vem föddes i Stockholm år 1874?', 1],
      ['Vem skriver böckerna om LasseMajas detektivbyrå?', 2], ['Vem av författarna lever i dag?', 2],
    ];
    return L.map(([q, k]) => ({ q, right: A[k], wrong: A.filter((_, j) => j !== k) }));
  } },

  /* ================================================================ Faktatexter och informationssökning */
  // G3-760 Läsa och förstå en faktatext: the parts of a fact text, and under which mellanrubrik a fact stands
  'G3-760': { stage: 15, items: () => {
    const out = [
      { q: 'Vad kallas den lilla rubriken som står över en del mitt i en faktatext?', right: 'en mellanrubrik', wrong: ['en bildtext', 'en inledning'] },
      { q: 'Vad kallas texten under en bild, som berättar vad bilden visar?', right: 'en bildtext', wrong: ['en mellanrubrik', 'en inledning'] },
      { q: 'Vad kallas den första korta delen, som berättar vad texten ska handla om?', right: 'en inledning', wrong: ['en bildtext', 'en mellanrubrik'] },
      { q: 'Varför står några ord i fetstil i en faktatext?', right: 'De är viktiga ord för ämnet.', wrong: ['De är svåra ord att stava.', 'De är namn på olika personer.'] },
    ];
    const H = ['Utseende', 'Föda', 'Ungar'];
    const L = [
      ['Grävlingen har en vit rand mitt på det svarta huvudet.', 0], ['Haren har långa öron och starka bakben.', 0], ['Rådjuret har en vit fläck på baken.', 0],
      ['Grävlingen äter daggmaskar, rötter och bär.', 1], ['Haren äter gräs, blad och bark.', 1], ['Rådjuret betar gräs och äter knoppar på buskar.', 1],
      ['Grävlingens ungar föds i grytet i februari.', 2], ['Harens ungar har päls och öppna ögon när de föds.', 2], ['Rådjuret föder en eller två kid på våren.', 2],
    ];
    L.forEach(([s, k]) => out.push({ q: 'Under vilken mellanrubrik står meningen?', s, right: H[k], wrong: H.filter((_, j) => j !== k) }));
    return out;
  } },
  // G3-761 Hitta i en faktabok: a register (the alphabetical word list at the back of a book) and the page of a word
  'G3-761': { stage: 15, items: () => {
    const R = [['bäver', 12], ['fladdermus', 30], ['groda', 24], ['hackspett', 18], ['kråka', 16], ['lodjur', 8], ['mård', 10], ['orm', 26], ['rådjur', 6], ['spindel', 28], ['trana', 20], ['varg', 4]];
    const out = [];
    R.forEach(([w, p], k) => {
      // six words of the register around the asked one, in alphabetical order; the two wrong pages are pages printed in
      // the same list
      const start = Math.max(0, Math.min(R.length - 6, k - 2 - (k % 3 === 0 ? 1 : 0)));
      const rows = R.slice(start, start + 6);
      const near = rows.filter((x) => x[0] !== w);
      const wrong = [near[k % near.length][1], near[(k + 2) % near.length][1]].map(String);
      out.push({ q: 'Titta i registret. På vilken sida kan du läsa om ' + w + '?', svg: register(rows), right: String(p), wrong });
    });
    return out;
  } },
  // G3-762 Söka på nätet: the best search words for a question (a wrong option names the thing with another question,
  // or is too wide)
  'G3-762': { stage: 15, items: () => {
    const L = [
      ['hur länge en katt kan leva', 'katt ålder', ['katt färger', 'husdjur']],
      ['vad en igelkott äter', 'igelkott mat', ['igelkott taggar', 'djur i skogen']],
      ['hur lång en blåval är', 'blåval längd', ['blåval mat', 'djur i havet']],
      ['vilket datum det är midsommar i år', 'midsommar datum', ['midsommar mat', 'fester i Sverige']],
      ['hur man bakar kanelbullar', 'kanelbullar recept', ['kanelbullar historia', 'god mat']],
      ['hur snabbt en gepard kan springa', 'gepard fart', ['gepard ungar', 'djur i Afrika']],
      ['vad en häst äter', 'häst mat', ['häst färger', 'djur på gården']],
      ['hur långt bort månen är', 'månen avstånd', ['månen färg', 'rymden']],
      ['hur gammal en hamster kan bli', 'hamster ålder', ['hamster mat', 'husdjur hemma']],
    ];
    return L.map(([what, r, w]) => ({ q: 'Du vill veta ' + what + '. Vilka sökord är bäst?', right: r, wrong: w }));
  } },
  // G3-763 Vem har skrivit texten och varför? (the lesson's purposes: sälja, informera, underhålla, säga vad hen tycker)
  'G3-763': { stage: 15, items: () => {
    const K = { s: 'Hen vill sälja något.', i: 'Hen vill informera.', u: 'Hen vill underhålla.', t: 'Hen vill säga vad hen tycker.' };
    const L = [
      ['Superbollen studsar högst av alla bollar! Köp den i leksaksaffären i dag.', 's', ['i', 'u']],
      ['En banan växer i varma länder. Den är grön innan den blir mogen och gul.', 'i', ['s', 't']],
      ['Det var en gång en banan som ville bli kung över hela fruktskålen.', 'u', ['i', 't']],
      ['Jag tycker att hundar är de bästa husdjuren. De är så roliga att leka med!', 't', ['i', 's']],
      ['Biblioteket har stängt på lördag. Vi öppnar igen på måndag klockan tio.', 'i', ['u', 't']],
      ['Nu får du två pizzor för samma pris som en! Bara i dag på Pizzeria Solen.', 's', ['t', 'i']],
      ['Pingvinen Pingo ville lära sig flyga. Varje morgon hoppade han från en sten och viftade med vingarna.', 'u', ['s', 'i']],
      ['Ugglor jagar på natten. De har stora ögon och ser bra i mörkret.', 'i', ['t', 'u']],
      ['Simhallen är det bästa stället i hela stan. Jag vill bada där varje dag!', 't', ['u', 's']],
    ];
    return L.map(([s, r, w]) => ({ q: 'Varför har avsändaren skrivit texten?', s, right: K[r], wrong: w.map((x) => K[x]) }));
  } },
  // G3-765 Tabeller och diagram: read a table
  'G3-765': { stage: 15, items: () => {
    const T = [
      ['Klassens husdjur', 'Djur', 'Antal barn', [['hund', 6], ['katt', 8], ['kanin', 3], ['fisk', 2]]],
      ['Vår favoritfrukt', 'Frukt', 'Antal barn', [['äpple', 5], ['banan', 9], ['päron', 4], ['apelsin', 7]]],
      ['Så kommer vi till skolan', 'Hur vi kommer', 'Antal barn', [['går', 10], ['cyklar', 7], ['åker buss', 4], ['åker bil', 3]]],
      ['Böcker vi läste i maj', 'Namn', 'Antal böcker', [['Saga', 5], ['Omar', 8], ['Leo', 3], ['Ella', 6]]],
    ];
    const out = [];
    T.forEach(([title, h1, h2, rows], k) => {
      const svg = table(title, [[h1, h2]].concat(rows.map(([a, b]) => [a, String(b)])));
      const max = rows.reduce((m, r) => (r[1] > m[1] ? r : m)), min = rows.reduce((m, r) => (r[1] < m[1] ? r : m));
      const ask = rows[(k + 1) % rows.length];
      const names = rows.map((r) => r[0]);
      const whoMax = ['Vilket husdjur är vanligast i klassen?', 'Vilken frukt tycker flest barn mest om?', 'Hur kommer flest barn till skolan?', 'Vem läste flest böcker?'][k];
      const whoMin = ['Vilket husdjur är ovanligast i klassen?', 'Vilken frukt tycker färst barn mest om?', 'Hur kommer färst barn till skolan?', 'Vem läste färst böcker?'][k];
      const howMany = k === 3 ? 'Hur många böcker läste ' + ask[0] + '?' : k === 2 ? 'Hur många barn ' + ask[0] + '?' : k === 1 ? 'Hur många barn tycker mest om ' + ask[0] + '?' : 'Hur många barn har en ' + ask[0] + '?';
      // (an answer with its unit, 8 barn: a bare number is a number task to the check builder, whose kind is the shape of the
      // whole table and has no partner in form B)
      const unit = k === 3 ? ' böcker' : ' barn';
      const otherNums = rows.filter((r) => r !== ask).map((r) => r[1] + unit);
      out.push({ q: 'Titta i tabellen. ' + whoMax, svg, right: max[0], wrong: names.filter((n) => n !== max[0] && n !== min[0]).slice(0, 2) });
      out.push({ q: 'Titta i tabellen. ' + whoMin, svg, right: min[0], wrong: names.filter((n) => n !== max[0] && n !== min[0]).slice(0, 2) });
      out.push({ q: 'Titta i tabellen. ' + howMany, svg, right: ask[1] + unit, wrong: otherNums.slice(0, 2) });
    });
    return out;
  } },
  // G3-766 Skriva en faktatext: the writing part of the unit check (the child writes from the given stödord)
  'G3-766': { stage: 15, items: [], write: [
    { id: 'algen', prompt: 'Skriv en faktatext om älgen. Stödord: största djuret i skogen, långa ben, hornen faller av på vintern, äter blad, kvistar och bark, kalven föds i maj.' },
    { id: 'grodan', prompt: 'Skriv en faktatext om grodan. Stödord: lever i vatten och på land, långa bakben, hoppar, äter insekter och maskar, lägger rom i vatten, grodyngel blir grodor.' },
  ] },

  /* ================================================================ Skiljetecken och stavning */
  // G3-767 Punkt, frågetecken och utropstecken: the mark at the end of a sentence
  'G3-767': { stage: 15, items: () => {
    const L = [['Vilken bok läser du nu', '?'], ['Hurra, vi har vunnit', '!'], ['Vi åt pannkakor till middag', '.'], ['Aj, jag slog mig på knät', '!'], ['Har du sett min katt', '?'], ['Mormor bor i ett gult hus', '.'],
      ['Var bor din farmor', '?'], ['Akta dig, bilen kommer', '!'], ['I morgon ska vi gå till biblioteket', '.'], ['Vem har ätit upp min glass', '?'], ['Oj, vad stor du har blivit', '!'], ['Katten sover i soffan', '.']];
    return L.map(([s, r]) => ({ q: 'Vilket tecken ska stå sist i meningen?', s, big: true, right: r, wrong: ['.', '?', '!'].filter((x) => x !== r) }));
  } },
  // G3-768 Kommatecken i uppräkningar: the sentence with its commas right (no comma before och)
  'G3-768': { stage: 15, items: () => {
    const L = [
      ['På gården finns', ['hästar', 'kor', 'höns']], ['Ella packade', ['en handduk', 'en bok', 'en banan']], ['I parken såg vi', ['ankor', 'duvor', 'en svan']],
      ['På rasten spelade vi', ['fotboll', 'kurragömma', 'kull']], ['I samma klass går', ['Leo', 'Saga', 'Omar']], ['Mormor bakade', ['bullar', 'kakor', 'en tårta']],
      ['I skolväskan ligger', ['pennor', 'böcker', 'ett sudd', 'en linjal']], ['Mina favoritfärger är', ['röd', 'blå', 'gul']], ['Till frukost åt jag', ['gröt', 'ett ägg', 'en smörgås']],
      ['Hunden kan', ['sitta', 'ligga', 'rulla runt']], ['På stranden hittade vi', ['snäckor', 'stenar', 'en krabba']],
    ];
    return L.map(([head, list]) => {
      const last = list[list.length - 1], first = list.slice(0, -1);
      // (a list of names stands first: "Leo, Saga och Omar går i samma klass")
      const mk = (body) => (head === 'I samma klass går' ? body + ' går i samma klass.' : head + ' ' + body + '.');
      const right = mk(first.join(', ') + ' och ' + last);
      const none = mk(first.join(' ') + ' och ' + last);
      const before = mk(first.join(', ') + ', och ' + last);
      return { q: 'Vilken mening har rätt kommatecken?', right, wrong: [none, before] };
    });
  } },
  // G3-769 Stor eller liten bokstav? (namn, platser och gator: stor; dagar, månader och högtider: liten)
  'G3-769': { stage: 15, items: [
    { q: 'Vilken mening är rätt skriven?', right: 'På måndag åker vi till Göteborg.', wrong: ['På Måndag åker vi till Göteborg.', 'På måndag åker vi till göteborg.'] },
    { q: 'Vilken mening är rätt skriven?', right: 'Till jul kommer Omar och hans mamma.', wrong: ['Till Jul kommer Omar och hans mamma.', 'Till jul kommer omar och hans mamma.'] },
    { q: 'Vilken mening är rätt skriven?', right: 'I juli badade vi i Vänern.', wrong: ['I Juli badade vi i Vänern.', 'I juli badade vi i vänern.'] },
    { q: 'Vilken mening är rätt skriven?', right: 'Ella bor på Skolvägen i Kiruna.', wrong: ['Ella bor på skolvägen i Kiruna.', 'Ella bor på Skolvägen i kiruna.'] },
    { q: 'Vilken mening är rätt skriven?', right: 'På lördag ska Hugo åka till Malmö.', wrong: ['På Lördag ska Hugo åka till Malmö.', 'På lördag ska hugo åka till Malmö.'] },
    { q: 'Vilken mening är rätt skriven?', right: 'Vi firar midsommar hos farmor på Gotland.', wrong: ['Vi firar Midsommar hos farmor på Gotland.', 'Vi firar midsommar hos farmor på gotland.'] },
    { q: 'Vilken mening är rätt skriven?', right: 'I december åker Maja till Norge.', wrong: ['I December åker Maja till Norge.', 'I december åker maja till Norge.'] },
    { q: 'Vilken mening är rätt skriven?', right: 'Varje fredag simmar Leo i badhuset på Parkvägen.', wrong: ['Varje Fredag simmar Leo i badhuset på Parkvägen.', 'Varje fredag simmar Leo i badhuset på parkvägen.'] },
    { q: 'Vilken mening är rätt skriven?', right: 'Efter påsk flyttar Noa till Stockholm.', wrong: ['Efter Påsk flyttar Noa till Stockholm.', 'Efter påsk flyttar Noa till stockholm.'] },
    { q: 'Vilken mening är rätt skriven?', right: 'Min kusin Sara fyller år i april.', wrong: ['Min kusin Sara fyller år i April.', 'Min kusin sara fyller år i april.'] },
    { q: 'Vilken mening är rätt skriven?', right: 'På tisdag kommer mormor hem från Umeå.', wrong: ['På Tisdag kommer mormor hem från Umeå.', 'På tisdag kommer mormor hem från umeå.'] },
  ] },
  // G3-770 Stava vanliga ord: the lesson's own words, each in a new sentence (not the page's), with two spellings that are no
  // Swedish word
  'G3-770': { stage: 15, items: () => {
    const L = [
      ['Min lillebror vill ___ följa med till badhuset.', 'också', ['ocksa', 'åckså']], ['Har ___ sett min gula boll?', 'någon', ['nåon', 'någån']], ['Det var ___ folk på stranden i dag.', 'mycket', ['myke', 'mycke']],
      ['I morgon kommer farmor ___ på besök.', 'kanske', ['kanse', 'kansje']], ['Jag var trött. ___ gick jag och lade mig tidigt.', 'Därför', ['Därfor', 'Darför']], ['Katten sover ___ i fönstret på eftermiddagen.', 'alltid', ['altid', 'allti']],
      ['Min morfar har ___ åkt flygplan.', 'aldrig', ['alldri', 'alldrig']], ['Lisa bakade bullarna alldeles ___.', 'själv', ['sjelv', 'schälv']], ['Vi ___ spela fotboll, men planen var full av snö.', 'skulle', ['skule', 'skolle']],
      ['I skogen hittade vi ___ svampar.', 'några', ['någora', 'nogra']], ['Vi gick hem tidigt ___ det började åska.', 'eftersom', ['eftesom', 'efterssom']], ['___ har du blöta strumpor?', 'Varför', ['Varfor', 'Varfö']],
      ['Jag brukar ___ pappa att laga mat.', 'hjälpa', ['jälpa', 'hjelpa']], ['Min syster ___ om att simma.', 'tycker', ['tyker', 'tyckker']],
    ];
    return L.map(([s, r, w]) => ({ q: 'Vilket ord är rätt stavat?', s, right: r, wrong: w }));
  } },
  // G3-771 Ord som låter lika: jul och hjul, kål och kol, jord och gjord, jag och ja (new sentences)
  'G3-771': { stage: 15, items: () => {
    const P = { jul: 'hjul', hjul: 'jul', kål: 'kol', kol: 'kål', jord: 'gjord', gjord: 'jord', jag: 'ja', ja: 'jag', Jag: 'Ja', Ja: 'Jag' };
    const L = [['God ___ och gott nytt år!', 'jul'], ['På ___ äter vi risgrynsgröt.', 'jul'], ['Barnvagnen har fyra små ___.', 'hjul'], ['Bussen har stora ___.', 'hjul'],
      ['Kaninen tuggar på morötter och ___.', 'kål'], ['Mormor kokar soppa på ___.', 'kål'], ['Förr eldade man med ___ i spisen.', 'kol'], ['Konstnären ritade med en bit ___.', 'kol'],
      ['Fyll krukan med ___ och sätt ner fröet.', 'jord'], ['Stolen är ___ av ek.', 'gjord'], ['Får ___ låna din sax?', 'jag'], ['Ska vi gå ut? – ___, gärna!', 'Ja']];
    return L.map(([s, r]) => ({ q: 'Vilket ord passar i meningen?', s, right: r, wrong: [P[r]] }));
  } },
  // G3-772 Slå upp ord i en ordlista: which word comes first in alphabetical order (the second or third letter decides;
  // å, ä and ö last)
  'G3-772': { stage: 15, items: () => {
    const L = [['sax', 'sko', 'sol'], ['mat', 'mjölk', 'mus'], ['bil', 'bok', 'båt'], ['stad', 'sten', 'stor'], ['lampa', 'lapp', 'lax'], ['fem', 'fisk', 'fot'],
      ['hatt', 'hink', 'hund'], ['glad', 'glas', 'glass'], ['tak', 'träd', 'tröja'], ['ros', 'räv', 'röd'], ['spade', 'spik', 'sport'], ['ål', 'äpple', 'öga']];
    const cmp = new Intl.Collator('sv').compare;
    return L.map((ws) => {
      const sorted = ws.slice().sort(cmp);
      if (sorted[0] !== ws[0]) throw new Error('sv-check-items-3 G3-772: "' + ws[0] + '" is not first');
      return { q: 'Vilket ord kommer först i bokstavsordning?', right: ws[0], wrong: ws.slice(1) };
    });
  } },

  /* ================================================================ Muntliga presentationer och samtal */
  // G3-773 Åsikt och skäl: a reason for or against, and the talk phrases of the lesson
  'G3-773': { stage: 15, items: [
    { q: 'Frågan är: Ska klassen ha en skolhund? Vilket är ett skäl FÖR?', right: 'Många barn blir lugna av att klappa en hund.', wrong: ['Några barn är allergiska mot hundar.', 'Hunden kan skälla och störa på lektionen.'] },
    { q: 'Frågan är: Ska klassen ha en skolhund? Vilket är ett skäl EMOT?', right: 'Några barn är rädda för hundar.', wrong: ['Man lär sig att ta hand om ett djur.', 'Det blir roligt att gå ut med hunden.'] },
    { q: 'Frågan är: Ska alla få glass i skolan på fredagar? Vilket är ett skäl FÖR?', right: 'Det blir något att längta efter hela veckan.', wrong: ['Glass innehåller mycket socker.', 'Det kostar mycket pengar för skolan.'] },
    { q: 'Frågan är: Ska alla få glass i skolan på fredagar? Vilket är ett skäl EMOT?', right: 'Barnen får äta mycket socker.', wrong: ['Alla blir glada på fredagar.', 'Det är gott med något kallt när det är varmt.'] },
    { q: 'Frågan är: Ska skolan ha läxor? Vilket är ett skäl FÖR?', right: 'Man får öva mer på det man lär sig.', wrong: ['Man hinner leka mindre efter skolan.', 'Det kan bli bråk hemma om läxan.'] },
    { q: 'Frågan är: Ska skolan ha läxor? Vilket är ett skäl EMOT?', right: 'Man hinner inte träffa kompisar lika mycket.', wrong: ['Föräldrarna ser vad man lär sig.', 'Man blir bättre på att läsa.'] },
    { q: 'Frågan är: Ska rasten vara ute även när det regnar? Vilket är ett skäl FÖR?', right: 'Man får frisk luft och kan röra på sig.', wrong: ['Man blir blöt och kall om fötterna.', 'Kläderna blir smutsiga och leriga.'] },
    { q: 'Frågan är: Ska rasten vara ute även när det regnar? Vilket är ett skäl EMOT?', right: 'Det blir halt och lätt att ramla.', wrong: ['Det är roligt att hoppa i vattenpölar.', 'Man orkar lyssna bättre efteråt.'] },
    { q: 'Du håller med din kompis om en del, men inte om allt. Vad säger du?', right: 'Jag håller med, men …', wrong: ['Jag håller inte med dig eftersom …', 'Kan du förklara hur du menar?'] },
    { q: 'Du förstår inte vad din kompis menar. Vad säger du?', right: 'Kan du förklara hur du menar?', wrong: ['Jag håller med dig eftersom …', 'Jag håller med, men …'] },
    { q: 'Du tycker inte som din kompis. Vad säger du?', right: 'Jag håller inte med dig eftersom …', wrong: ['Jag håller med dig eftersom …', 'Kan du förklara hur du menar?'] },
    { q: 'Du och din kompis tycker likadant. Vad säger du?', right: 'Jag håller med dig eftersom …', wrong: ['Jag håller inte med dig eftersom …', 'Kan du förklara hur du menar?'] },
  ] },
  // G3-774 Lyssna aktivt och återberätta: the teacher reads a short text aloud (read), the child answers who, where, what
  // happened, or what the text is mostly about (the lesson's listening template)
  'G3-774': { stage: 15, items: [
    { q: 'Vem åt ur kattens skål?', say: true, read: 'En kväll i november hörde Sara ett konstigt ljud i trädgården. Hon gick ut med en ficklampa. Där satt en liten igelkott och åt ur kattens skål.', right: 'en igelkott', wrong: ['katten', 'en räv'] },
    { q: 'Var var klassen?', say: true, read: 'Klassen åkte buss till Skansen i Stockholm. Där såg de älgar, vargar och sälar. Bäst tyckte Omar om björnarna.', right: 'på Skansen', wrong: ['på stranden', 'på museet'] },
    { q: 'Vad hände med äggen?', say: true, read: 'Lea skulle bära in äggen från affären. Precis vid dörren snubblade hon på mattan. Alla äggen gick sönder på golvet.', right: 'De gick sönder.', wrong: ['De blev kokta.', 'De glömdes kvar.'] },
    { q: 'Vad handlar texten mest om?', say: true, read: 'Kalle hade tappat bort sin hund i parken. Han ropade och letade länge. Till slut hittade en flicka hunden och kom med den till Kalle.', right: 'Kalle letar efter sin hund.', wrong: ['En flicka går till parken.', 'Kalle ropar högt i parken.'] },
    { q: 'Vem följde med till torget i dag?', say: true, read: 'Mormor Agnes har en röd cykel. Varje lördag cyklar hon till torget och köper blommor. I dag följde grannen Bosse med.', right: 'grannen Bosse', wrong: ['mormor Agnes', 'en kusin'] },
    { q: 'Var tältade de?', say: true, read: 'Noah och pappa tältade en natt på en liten ö. De grillade korv vid vattnet och lyssnade på fåglarna. På morgonen paddlade de kanot hem.', right: 'på en ö', wrong: ['i en trädgård', 'på ett berg'] },
    { q: 'Vad hände med bollen?', say: true, read: 'Det var fotbollsmatch på skolgården. Plötsligt sparkade Maja bollen så högt att den fastnade i ett träd. Vaktmästaren fick hämta en stege.', right: 'Den fastnade i ett träd.', wrong: ['Den rullade ut i sjön.', 'Den gick sönder på taket.'] },
    { q: 'Vad handlar texten mest om?', say: true, read: 'Ella ville lära sig cykla utan stödhjul. Hon ramlade många gånger, men hon gav inte upp. Efter en vecka cyklade hon runt hela kvarteret.', right: 'Ella lär sig cykla.', wrong: ['Ella får en ny cykel.', 'Ella slår sig i knät.'] },
    { q: 'Vem var paketet till?', say: true, read: 'På morgonen ringde det på dörren. Det var brevbäraren med ett stort paket. Paketet var till lillebror, som fyllde sex år.', right: 'lillebror', wrong: ['brevbäraren', 'mamma'] },
    { q: 'Var byggde de kojan?', say: true, read: 'Ali och Siri byggde en koja högt uppe i en ek. De hade med sig filtar, saft och en kortlek. Där satt de hela eftermiddagen.', right: 'i en ek', wrong: ['under en bro', 'i källaren'] },
  ] },
  // G3-776 Förbereda en presentation: where a sentence of a presentation belongs (the lesson's stödordskort inledning,
  // innehåll, avslutning)
  'G3-776': { stage: 15, items: () => {
    const K = ['inledningen', 'innehållet', 'avslutningen'];
    const L = [
      ['Hej! Jag ska berätta om mitt favoritdjur, hästen.', 0], ['I dag ska jag prata om hur man bakar bröd.', 0], ['Min presentation handlar om planeten Mars.', 0],
      ['En häst kan sova både stående och liggande.', 1], ['Först blandar man mjöl, vatten och jäst.', 1], ['Mars kallas den röda planeten.', 1], ['Hästar äter hö, gräs och havre.', 1],
      ['Det var allt om hästar. Har ni några frågor?', 2], ['Nu vet ni hur man bakar bröd. Prova själva hemma!', 2], ['Det var min presentation om Mars. Tack för att ni lyssnade!', 2],
    ];
    return L.map(([s, k]) => ({ q: 'Var i presentationen passar meningen?', s, right: 'i ' + K[k], wrong: K.filter((_, j) => j !== k).map((x) => 'i ' + x) }));
  } },
  // G3-777 Hålla presentationen: the observation part of the unit check
  'G3-777': { stage: 15, items: [], write: [
    { id: 'djur', prompt: 'Håll en presentation om ett djur du vet mycket om. Använd dina stödordskort och visa en bild eller en sak.' },
    { id: 'kan', prompt: 'Håll en presentation om något du är bra på. Använd dina stödordskort och visa en bild eller en sak.' },
  ] },

  /* ================================================================ Texter för olika mottagare */
  // G3-779 Skriva ett brev: the writing part of the unit check (two receivers)
  'G3-779': { stage: 15, items: [], write: [
    { id: 'mormor', prompt: 'Skriv ett brev till din mormor, morfar, farmor eller farfar. Berätta om något roligt du har gjort i skolan och fråga hur hen har det.' },
    { id: 'rektorn', prompt: 'Skriv ett brev till rektorn. Berätta vad klassen har lärt sig om fåglar och fråga om ni får sätta upp ett fågelbord på skolgården.' },
  ] },
  // G3-780 Tipsa om en bok: which part of a book review a sentence is (the template's Boken handlar om, Jag tyckte att
  // boken var, Jag tipsar)
  'G3-780': { stage: 15, items: () => {
    const K = ['vad boken handlar om', 'vad jag tyckte om boken', 'vem jag tipsar om boken'];
    const L = [
      ['En pojke hittar en drake i skogen, och de blir vänner.', 0], ['Två syskon letar efter en försvunnen katt i staden.', 0], ['Det är en saga om en prinsessa som vill bli riddare.', 0],
      ['Den var spännande, men slutet var lite sorgligt.', 1], ['Jag skrattade mycket åt hunden i boken.', 1], ['Bilderna var fina, men boken var för kort.', 1],
      ['Den passar dig som gillar djur och äventyr.', 2], ['Läs den om du tycker om spökhistorier!', 2], ['Jag tror att alla i ettan skulle gilla den.', 2],
    ];
    return L.map(([s, k], i) => ({ q: 'En mening ur en bokrecension. Vad berättar den?', s, right: K[k], wrong: K.filter((_, j) => j !== k) }));
  } },
  // G3-781 Skriva på dator: the keys of the lesson (skift, mellanslag, retur, sudda, spara)
  'G3-781': { stage: 15, items: () => {
    const K = [['skift', 'göra en stor bokstav', 'gör en stor bokstav'], ['mellanslag', 'göra mellanrum mellan orden', 'gör mellanrum mellan orden'], ['retur', 'börja på en ny rad', 'gör en ny rad'], ['sudda', 'ta bort en bokstav', 'tar bort en bokstav'], ['spara', 'spara texten så att den finns kvar', 'sparar texten']];
    const out = [];
    K.forEach(([k, want], i) => { const w = K.filter((x) => x[0] !== k); out.push({ q: 'Du vill ' + want + '. Vilken tangent eller knapp använder du?', right: k, wrong: [w[i % 4][0], w[(i + 2) % 4][0]] }); });
    K.forEach(([k, , does], i) => { const w = K.filter((x) => x[0] !== k); out.push({ q: 'Vad gör ' + k + '?', right: does, wrong: [w[(i + 1) % 4][2], w[(i + 3) % 4][2]] }); });
    return out;
  } },
  // G3-784 Tänk på mottagaren på nätet: a message on the class blog in the lesson's three boxes
  'G3-784': { stage: 15, items: () => {
    const K = ['vänligt och tydligt', 'kan missförstås', 'sårande'];
    const L = [
      ['Snyggt mål i dag! Du är bra på att passa.', 0], ['Vill du sitta bredvid mig på utflykten?', 0], ['Tack för att du lånade mig din penna.', 0], ['Jag gillar din dikt om havet. Den var rolig!', 0],
      ['Haha, din bild!', 1], ['Hmm, jaha.', 1], ['Det där var ju en idé.', 1], ['Du vet vad jag tycker.', 1],
      ['Ingen vill leka med dig.', 2], ['Du är så dålig på fotboll.', 2], ['Din bild är jättefånig.', 2], ['Gå härifrån, du får inte vara med.', 2],
    ];
    return L.map(([s, k]) => ({ q: 'Ett meddelande på klassbloggen. Hur är det?', s, right: K[k], wrong: K.filter((_, j) => j !== k) }));
  } },
};

module.exports = ITEMS;
