/**
 * What the lessons of the Swedish förskoleklass year need beside their types (read by place-ready-sv-units-k.js):
 *   lessons[key]  tool / activity (null: none fits), core level, own page labels (`titles`)
 *   lines[key]    the curriculum lines the lesson shows, where the crosswalk decided otherwise than the list
 *   moves         a lesson of the list that stands in another unit
 *   units[id]     a corrected description (the weeks in it are set by apply-pacing-to-defs.js: "cirka … veckor")
 */
'use strict';
module.exports = {
  // the native review (2026-12-22): the almanac, the border of the school yard and "gå vilse" belong to August
  moves: [
    { key: 'K:days-of-week#mala-dagarna', subject: 'math', from: 'sv-f-ma-vardagsmatematik', to: 'sv-f-ma-lage-storlek-monster', after: null },
    { key: '2:solids-in-real-life#kroppar-omkring-oss', subject: 'math', from: 'sv-f-ma-monster-former', to: 'sv-f-ma-vardagsmatematik', after: null },
    { key: 'K:safe-places-to-play', subject: 'science', from: 'sv-f-no-leka-och-rora-sig-ute', to: 'sv-f-no-naturen-runt-oss', after: null },
    { key: 'K:lost-in-the-forest', subject: 'science', from: 'sv-f-no-leka-och-rora-sig-ute', to: 'sv-f-no-naturen-runt-oss', after: 'K:safe-places-to-play' },
  ],
  lessons: {
    // the pages print one letter each and every copy another one: the label names no letter
    'K:sound-position#forst-i-mitten-eller-sist': { titles: { 'K-326': 'Först, i mitten eller sist: var hör du ljudet?' } },
    'K:beginning-sounds#veckans-bokstav': { titles: { 'K-317': 'Veckans bokstav: spåra, ringa in och skriv' }, activity: null },
    'K:letter-identification#bokstavsjakt': { titles: { 'K-327': 'Ringa in bokstaven i orden och räkna' } },
    'K:beginning-sounds#vilken-bokstav-borjar-ordet-pa': { titles: { 'K-328': 'Vilken av två bokstäver börjar ordet på?' }, activity: null },
    'K:sound-position#hor-du-ljudet-i-ordet': { titles: { 'K-325': 'Ringa in bilderna där ljudet hörs i ordet' }, activity: null },
    'K:how-to-draw#steg-for-steg': { titles: { 'K-396': 'Rita en figur steg för steg', 'K-403': 'Rita färdigt bilden' } },
    'K:letter-formation#a-a-och-o': { activity: null },
    'K:word-sentence-tracing#ord-med-stora-bokstaver': { activity: null },
    'K:compare-groups#vilket-tal-ar-storst': { tool: 'number-line', activity: 'friendship-bridge.compare-balance.k-cc-c-6' },
    'K:count-how-many#rakna-11-till-20': { activity: 'ten-frame.write-numeral.0-20.fruits' },
    'K:numeral-formation#skriva-11-till-20': { activity: null },
    'K:teen-numbers#tio-och-nagra-till': { tool: 'counting-cups' },
    'K:number-bonds-k#hur-manga-gommer-sig': { tool: 'part-whole-frame', activity: null },
    'K:number-bonds-k#dela-upp-6-7-och-8': { tool: 'part-whole-frame', activity: null },
    // two lessons hand out K-969: the first the three steps (level 1), the second the laid places (level 2, harder 3)
    'K:healthy-food': { core: { 'K-969': 1 }, noHard: ['K-969'] },
    'K:shared-meal': { noEasy: ['K-969'] },
    'K:number-bonds-k#tiokompisar': { tool: 'rekenrek', activity: 'numberbond.make-ten.k-oa-a-4' },
  },
  lines: {
    'K:shared-meal': 'F.4.2',
    'K:hygiene-habits': 'F.4.2',
    'K:germs-spread-vaccines-help': 'F.4.2',
    'K:my-home-address': 'F.1.7',
    'K:caring-for-animals': 'F.4.2',
    'K:trusted-adults': 'F.1.8',
    'K:calm-down': 'F.1.8',
    'K:kind-words': 'F.4.5 F.1.8',
    'K:big-questions': 'F.4.5 F.1.1',
    'K:pretend-bakery': 'F.5.1 F.3.2',
    'K:places-on-the-school-map': 'F.3.3',
    'K:neighborhood-map': 'F.4.6 F.3.3',
    'K:sami-national-day': 'LPFO.1.2.1',
  },
  units: {
    'sv-f-sv-bokstavslekar': { metaDescription: 'Bokstäver i förskoleklass: bokstavslådan, bokstavsjakt, Å, Ä och Ö, rätt första bokstav och de första orden i stora bokstäver. 6 lektioner med arbetsblad.' },
    'sv-f-ma-monster-former': { slug: 'fler-monster-och-former-forskoleklass', title: 'Fler mönster och former', metaDescription: 'Mönster och geometri i förskoleklass: mönster med bilder och figurer, växande mönster, cirklar och rektanglar omkring oss och tangram. 4 lektioner med arbetsblad.' },
    'sv-f-ma-vardagsmatematik': { slug: 'vardagsmatematik-kroppar-delar-och-rorelse-forskoleklass', title: 'Vardagsmatematik: kroppar, delar och rörelse', metaDescription: 'Matematik i vardagen för förskoleklass: klot, kub, cylinder och kon, hel och halv, räkna med rörelse och visa hur man löste ett problem. 4 lektioner med arbetsblad.' },
    'sv-f-sv-forsta-bokstavsljuden': { metaDescription: 'Svenska i förskoleklass: bokstäverna s, o, l, a, r, i och m, de första orden att ljuda ihop samt vokaler och konsonanter. 6 lektioner, cirka två veckor.' },
    'sv-f-sv-samtala-beratta': { metaDescription: 'Svenska i förskoleklass: samtalsregler, att skriva sitt namn, berättarhanden, ord i meningen, känsloord och ord på två språk. 6 lektioner, cirka två veckor.' },
    'sv-f-ma-lage-storlek-monster': { metaDescription: 'Matematik i förskoleklass: almanackan, lägesord, större och mindre, längd, vikt, volym och mönster. 9 lektioner med lärarkommentar och arbetsblad till varje lektion.' },
    'sv-f-no-naturen-runt-oss': { metaDescription: 'NO i förskoleklass: skolgårdens gräns, om jag går vilse, höstpromenad, vårt träd, djurens mat och hem och vintern. 10 lektioner, cirka sju veckor.' },
    'sv-f-no-kroppen-och-vintern': { metaDescription: 'NO i förskoleklass: dag och natt, kroppen och sinnena, väderdagbok, kläder efter väder, snö och is och en termometer. 8 lektioner, cirka sex veckor.' },
    'sv-f-no-teknik-och-var': { metaDescription: 'Teknik och vår i förskoleklass: vad saker är till för, el, torn och broar, att laga, frön som gror och småkryp på skolgården. 8 lektioner, cirka sex veckor.' },
    'sv-f-so-jag-du-och-vi': { metaDescription: 'SO i förskoleklass: vem jag är, att få en ny kompis, stora känslor, snälla ord, regler i leken och att lösa ett bråk. 8 lektioner, cirka sex veckor.' },
    'sv-f-so-rattigheter-och-familj': { metaDescription: 'SO i förskoleklass: barns rättigheter, min kropp är min, att rösta, alla slags familjer, vad vi brukar göra hemma och förr och nu. 7 lektioner, cirka sex veckor.' },
    'sv-f-so-var-hemort': { metaDescription: 'SO i förskoleklass: yrken på hemorten, bageriet, stad och landsbygd, en karta över skolan och kvarteret och vad vi behöver. 8 lektioner, cirka sex veckor.' },
    'sv-f-no-mat-och-halsa': { metaDescription: 'Tema mat och hälsa i förskoleklass: barnen tar reda på var maten växer, dukar bordet, tvättar händerna och samtalar om sömn. 7 lektioner, cirka fyra veckor.' },
    'sv-f-no-rymden-och-ljuset': { metaDescription: 'Tema rymden i förskoleklass: ljus och mörker, skuggteater med ficklampa, solen, jorden och månen, och en dagbok om månen. 4 lektioner, cirka tre veckor.' },
    'sv-f-no-sma-forskare': { metaDescription: 'Enkla experiment i förskoleklass: barnen puttar och drar, känner friktion, prövar magneter och ser vad som flyter eller sjunker. 6 lektioner, cirka fyra veckor.' },
    'sv-f-no-leka-och-rora-sig-ute': { metaDescription: 'Uteaktiviteter i förskoleklass: barnen hittar på en lek, rör sig i alla väder, möter djur varsamt och sorterar skräp. 5 lektioner, cirka fyra veckor.' },
    'sv-f-so-hogtider-och-livsfragor': { metaDescription: 'Högtider och livsfrågor i förskoleklass: familjernas fester, samtal om stora frågor, leksaker och kläder för alla och att hjälpa. 5 lektioner, cirka tre veckor.' },
    'sv-f-so-trygg-ute-och-hemma': { metaDescription: 'Trygghet i förskoleklass: trafikljus och övergångsställe, bilbälte och hjälm, larmnumret 112, min adress och vuxna jag litar på. 8 lektioner, cirka fem veckor.' },
    'sv-f-so-nara-och-langt-borta': { metaDescription: 'Tema nära och långt borta i förskoleklass: samernas nationaldag, land och hav på jordgloben, varma och kalla platser och hemorten förr. 5 lektioner, cirka tre veckor.' },
  },
};
