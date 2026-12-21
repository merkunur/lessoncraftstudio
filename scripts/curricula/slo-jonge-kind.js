/**
 * The Dutch PRESCHOOL band (Dutch C1, 2026-12-21): SLO's aanbodsdoelen for the young child, read from the official
 * "inhoudskaarten Jonge kind" into the Dutch registry beside the kerndoelen. Used by build-nl.js.
 *
 *   https://www.slo.nl/thema/meer/jonge-kind/doelen-jonge-kind/   (page of 31 July 2023; still SLO's current cards)
 *   pre-fase = peuters (2,5 to 4 years, and the start of groep 1)  → grade P
 *   fase 1   = kleuters, "de eerste leerjaren" (groep 1-2)          → grade K: what is worked on up to the end of groep 2.
 *              The cards do not split groep 1 from groep 2, so no line is placed in groep 1 on its own.
 *   Terms: slo.nl/disclaimer allows copying in whole or in part without prior permission when the source is named.
 *
 * The kerndoelen describe the end of groep 8 and place nothing earlier; these cards are the only national document that
 * says what a peuter or kleuter meets. They are non-binding ("vrijblijvend") and SLO still publishes them beside the
 * kerndoelen of 2026.
 *
 * WHICH LINES ARE OBJECTIVES: every bullet "•" of a card is one aanbodsdoel, all of them phrased as what the CHILD does,
 * meets or learns ("ontdekken dat …", "tellen van …"). A bullet that ends in a colon carries its dashes "−". Left out:
 *  - the "voorbeeldactiviteiten" and the notes to the pedagogisch medewerker (addressed to staff);
 *  - on the taalkaart of fase 1 the parts "Aanvankelijk lezen (vanaf GROEP 3)" and "Aanvankelijk schrijven (vanaf GROEP 3)":
 *    they belong to groep 3, not to this band (counted, so that nothing disappears unseen);
 *  - Engels (TPO): early foreign-language teaching a school may choose, no subject of this site;
 *  - Digitale geletterdheid (pre-fase and fase 1, October 2022): NOT registered. The new kerndoelen for that area are no
 *    law yet (Stb. 2026, 146: burgerschap and digitale geletterdheid enter the law on 1 August 2027), and the
 *    commission of 2026-12-21 registers the area only from then on.
 * Under two and a half years there is no card, so nothing had to be cut there.
 *
 * Frameworks: slo-jonge-kind (preschool, owed: taal, rekenen-wiskunde, sociaal-emotioneel, oriëntatie op jezelf en de
 * wereld), slo-jonge-kind-arts (kunstzinnige oriëntatie) and slo-jonge-kind-pe (bewegen): listed, not owed.
 * Ids are this registry's: JK.<P|K>.<card>.<heading>.<bullet>, in the printed order (the cards number nothing).
 * "(b)" behind a line is SLO's mark "aspect van burgerschap": it is taken off the wording and kept as aspect: burgerschap.
 *
 * HOW THEY ARE READ: most of the cards print their words in a font without a character map; pdf-tree.py reads the words
 * from the PDF's own structure tree (ActualText). The one card without a structure tree (Bewegingsonderwijs fase 1, pe,
 * not owed) was read from the printed page by eye and stands below. Checks: the bullets of every card = the bullets pdftotext
 * finds in the same PDF; every heading exists; no paragraph is met that is neither a heading, a title nor a footer.
 */
'use strict';
const fs = require('fs');
const path = require('path');
const { REPO, sha256, fetchRaw, pdfText, flat, inPdf } = require('./lib.js');
const ACCESSED = '2026-12-21';
const PAGE = 'https://www.slo.nl/thema/meer/jonge-kind/doelen-jonge-kind/';
const B = 'https://www.slo.nl/publish/pages/';
const FOOT = /^(https?:\/\/)?(www\.)?jongekind\.slo\.nl|^primaironderwijs@slo\.nl|^\(b\) = aspect van burgerschap$/;

// areas: [the printed domain, [its printed headings]]; a domain that carries its bullets itself is its own heading.
// starts: a bullet that opens a heading the structure tree does not put in front of it
const CARDS = [
  { id: 'TAAL', grade: 'P', fw: '', name: 'Taal', edition: 'augustus 2020', url: B + '4802/inhoudskaart-po-taal-prefase10-2020.pdf', title: 'Nederlandse taal: Ontluikende en beginnende geletterdheid - peuters (pre-fase)',
    areas: [['Mondelinge taalvaardigheid', ['Woordenschat en woordgebruik', 'Spreken', 'Luisteren', 'Gesprekken voeren']], ['Aanvankelijk lezen', ['Leesplezier', 'Oriëntatie op verhaal en tekst', 'Fonemisch bewustzijn en alfabetisch principe']], ['Aanvankelijk schrijven', ['Oriëntatie op geschreven taal']], ['Taalbeschouwing', ['Taalbeschouwing']]],
    minor: ['vloeiendheid, verstaanbaarheid en grammaticale beheersing', 'non-verbale communicatie en visuele ondersteuning'], starts: { 'op speelse wijze bezig zijn met taal': 'Taalbeschouwing' } },
  { id: 'REK', grade: 'P', fw: '', name: 'Rekenen-wiskunde', edition: 'december 2019', url: B + '4799/inhoudskaart-po-rekenen-wiskunde-pre-fase12-2019.pdf', title: 'Rekenen-wiskunde - peuters (pre-fase)',
    areas: [['GETALLEN: Getalbegrip', ['Telrij', 'Hoeveelheden', 'Getallen', 'Relaties tussen telrij, hoeveelheden en getallen']], ['GETALLEN: Bewerkingen', ['Bewerkingen']], ['Verhoudingen', ['Verhoudingen']], ['METEN & MEETKUNDE: Meten', ['Lengte, omtrek en oppervlakte', 'Inhoud', 'Gewicht', 'Tijd', 'Geld']], ['METEN & MEETKUNDE: Meetkunde', ['Oriënteren in de ruimte', 'Construeren', 'Opereren met vormen en figuren']], ['Verbanden', ['Verbanden']]],
    minor: ['Kinderen doen in betekenisvolle situaties ervaringen op over:'], starts: { 'omgaan met symbolen en pictogrammen': 'Verbanden' } },
  { id: 'SEO', grade: 'P', fw: '', name: 'Sociaal-emotionele ontwikkeling', edition: 'juli 2023', url: B + '20540/inhoudskaart-po-sociaalemotioneel-pre-fase_07-2023_.pdf', title: 'Sociaal-emotionele ontwikkeling – Jonge kind – pré-fase (peuters)',
    areas: [['Zelfbeeld (zelf beeld)', ['Ontdekken van behoeften, gevoelens en emoties van zichzelf', 'Ontdekken van de eigen kwaliteiten en krachten', 'Ontdekken van verschillen tussen zelf en de ander']], ['Relaties (sociale vaardigheden)', ['Plezier beleven in het omgaan met een ander', 'Kansen bieden om ervaringen op te doen', 'Ervaren wat het vraagt om in een groep deel te nemen', 'Open staan voor oplossingen bij conflicten']], ['Zelfsturing (zelfmanagement)', ['Grip krijgen op eigen gevoelens', 'Bijsturen/stoppen van ongewenst gedrag', 'Uitvoeren van eenvoudige opdrachten en/of doelen']], ['De ander (besef van de ander)', ['Open staan voor de emoties van een ander', 'Deel uitmaken van een groep', 'Inschatten van het gedrag van een ander']], ['Kiezen (keuzes maken)', ['Maken van een keuze', 'Zelf willen doen']]],
    minor: ['Emotionele competenties', 'Sociale competenties', 'Morele competenties'] },
  { id: 'OJW', grade: 'P', fw: '', name: 'Oriëntatie op jezelf en de wereld', edition: 'december 2019', url: B + '14516/inhoudskaart-po-orientatieopjezelfendewereld-pre-fase12-2019.pdf', title: 'Oriëntatie op jezelf en de wereld - peuters (pre-fase)',
    areas: [['Jezelf en de ander', ['Gevoelens, wensen en opvattingen', 'Samen leven en samenwerken', 'Relaties en seksualiteit']], ['De samenleving', ['(Veilige) leefomgeving', 'Organisatie van de samenleving', 'Wonen, werken en recreëren', 'Deelnemen aan het verkeer', 'Consument zijn', 'Culturen, leefgewoonten en levensbeschouwingen']], ['De ruimte om je heen', ['Bouw en processen van de aarde', 'Weer, klimaat en hemellichamen', 'Inrichting en indeling van de ruimte', 'Landbouw, industrie en logistiek']], ['Planten, dieren en de mens', ['Omgaan met de natuur', 'Planten en dieren', 'De mens', 'Groeien, bloeien en voortplanten', 'Gezondheid en hygiëne']], ['Tijd', ['Besef van tijd', 'Historisch tijdsbesef']], ['Verschijnselen uit natuurkunde en techniek', ['Natuurkundige verschijnselen', 'Materialen, stoffen en voorwerpen', 'Technische principes en systemen']]],
    minor: ['Kinderen doen in betekenisvolle situaties ervaringen op over:'] },
  { id: 'KO', grade: 'P', fw: 'arts', name: 'Kunstzinnige oriëntatie', edition: 'januari 2021', url: B + '18249/inhoudskaart-ve-kunstzinnigeorientatie-prefase01-2022b.pdf', title: 'Kunstzinnige oriëntatie',
    areas: ['Beeldende vorming', 'Muziek', 'Theater', 'Dans', 'Cultureel erfgoed'].map((d) => [d, [d]]), loose: true,
    starts: { 'bewust zien van- kijken naar': 'Beeldende vorming', 'bewust horen van- en luisteren': 'Muziek', 'bewust kijken en luisteren naar (door acteur': 'Theater', 'bewust kijken en luisteren naar (door danser': 'Dans', 'bewust kijken en luisteren naar cultureel erfgoed': 'Cultureel erfgoed' } },
  { id: 'BEW', grade: 'P', fw: 'pe', name: 'Bewegen', edition: 'december 2021', url: B + '18248/inhoudskaart-ve-bewegen-prefase12-2021.pdf', title: 'Bewegen - peuters (pré-fase)',
    areas: ['Balanceren', 'Klauteren', 'Springen', 'Over de kop gaan', 'Zwaaien', 'Mikken', 'Jongleren', 'Tikspelen', 'Bewegen op muziek'].map((d) => [d, [d]]), loose: true,
    starts: { 'lopen in balans': 'Balanceren', 'met handen en voeten steunpunten': 'Klauteren', 'afzetten om te springen': 'Springen', 'om lengteas draaien': 'Over de kop gaan', 'Meebewegen tijdens de zwaai': 'Zwaaien', 'bal met vaart wegspelen': 'Mikken', '(over-)rollen dat de bal': 'Jongleren', 'weglopen van een tikker': 'Tikspelen', 'bewegingen maken op muziek': 'Bewegen op muziek' } },
  { id: 'TAAL', grade: 'K', fw: '', name: 'Taal', edition: 'augustus 2021', url: B + '4801/inhoudskaart-po-taal-fase110-2020.pdf', title: 'Nederlandse taal: ontluikende en beginnende geletterdheid - jonge kind (fase 1)',
    areas: [['Mondelinge taalvaardigheid', ['Woordenschat en woordgebruik', 'Luisteren', 'Spreken', 'Gesprekken voeren']], ['Taalbeschouwing', ['Taalbeschouwing']], ['Lezen', ['Leesplezier', 'Fonemisch bewustzijn en alfabetisch principe', 'Oriëntatie op verhaal en tekst']], ['Schrijven', ['Oriëntatie op geschreven taal', 'Voorbereidend schrijven']]],
    out: ['Aanvankelijk lezen (vanaf GROEP 3)', 'Aanvankelijk schrijven (vanaf GROEP 3)'] },
  { id: 'REK', grade: 'K', fw: '', name: 'Rekenen-wiskunde', edition: 'december 2019', url: B + '4798/inhoudskaart-po-rekenen-wiskunde-fase112-2019.pdf', title: 'Rekenen-wiskunde - kleuters (fase 1)',
    areas: [['GETALLEN: Getalbegrip', ['Telrij (tot tenminste 20)', 'Hoeveelheden (tot tenminste 20)', 'Getallen (tot tenminste 20)', 'Relaties tussen telrij, hoeveelheden en getallen (tot tenminste 20)']], ['GETALLEN: Bewerkingen', ['Optellen en aftrekken met hele getallen (tot tenminste 20)', 'Vermenigvuldigen en delen met hele getallen (tot tenminste 20)']], ['Verhoudingen', ['Verhoudingen']], ['METEN & MEETKUNDE: Meten', ['Lengte en omtrek', 'Oppervlakte', 'Inhoud', 'Temperatuur', 'Gewicht', 'Tijd', 'Geld']], ['METEN & MEETKUNDE: Meetkunde', ['Oriënteren in de ruimte', 'Construeren', 'Opereren met vormen en figuren']], ['Verbanden', ['Verbanden']]] },
  { id: 'SEO', grade: 'K', fw: '', name: 'Sociaal-emotionele ontwikkeling', edition: 'juli 2023', url: B + '20539/inhoudskaart-po-sociaalemotioneel-fase1_07-2023_.pdf', title: 'Sociaal-emotionele ontwikkeling – Jonge kind – fase 1 (kleuters)',
    areas: [['Zelfbeeld (zelf beeld)', ['Omgaan met behoeften, gevoelens en emoties van zichzelf', 'Herkennen en omgaan met eigen kwaliteiten en krachten', 'Herkennen van en omgaan met verschillen tussen zichzelf en de ander']], ['Relaties (sociale vaardigheden)', ['Leren omgaan met een ander', 'Samenwerken met andere kinderen', 'Zichzelf staande houden of aanpassen in een groep', 'Herkennen, praten over en oplossen van conflicten']], ['Zelfsturing (zelfmanagement)', ['Beheersen van eigen gevoelens', 'Realiseren van gestelde (eigen) doelen']], ['De ander (besef van de ander)', ['Herkennen, begrijpen van en aanpassen aan emoties van anderen', 'Rekening houden met zichzelf binnen een groep', 'Herkennen en perspectief nemen op het gedrag van een ander']], ['Kiezen (keuzes maken)', ['Nadenken over keuzes/ keuzemogelijkheden', 'Nadenken over gevolgen van eigen handelen']]],
    minor: ['Emotionele competenties', 'Sociale competenties', 'Morele competenties'] },
  { id: 'OJW', grade: 'K', fw: '', name: 'Oriëntatie op jezelf en de wereld', edition: 'december 2019', url: B + '4797/inhoudskaart-po-orientatieopjezelfendewereld-fase112-2019.pdf', title: 'Oriëntatie op jezelf en de wereld - kleuters (fase 1)',
    areas: [['Jezelf en de ander', ['Gevoelens, wensen en opvattingen', 'Samen leven en samenwerken', 'Relaties en seksualiteit']], ['De samenleving', ['(Veilige) leefomgeving', 'Organisatie van de samenleving', 'Wonen, werken en recreëren', 'Deelnemen aan het verkeer', 'Consument zijn', 'Culturen, leefgewoonten en levensbeschouwingen']], ['De ruimte om je heen', ['Bouw en processen van de aarde', 'Weer, klimaat en hemellichamen', 'Inrichting en indeling van de ruimte', 'Landbouw, industrie en logistiek', 'Kaart en kaartbeeld']], ['Planten, dieren en de mens', ['Omgaan met de natuur', 'Planten en dieren', 'De mens', 'Groeien, bloeien en voortplanten', 'Gezondheid en hygiëne']], ['Tijd', ['Besef van tijd', 'Historisch tijdsbesef']], ['Verschijnselen uit natuurkunde en techniek', ['Natuurkundige verschijnselen', 'Materialen, stoffen en voorwerpen', 'Technische principes en systemen']]] },
  { id: 'KO', grade: 'K', fw: 'arts', name: 'Kunstzinnige oriëntatie', edition: 'december 2022', url: B + '4796/inhoudskaart-po-kunstzinnigeorientatie-fase112-2022b.pdf', title: 'Kunstzinnige oriëntatie – jonge kind (fase 1)',
    areas: [['Beeldende vorming', ['Meemaken van beeldende kunst', 'Kennismaken met beeldaspecten, materialen en technieken', 'Maken van beeldend werk']], ['Muziek', ['Meemaken van muziek', 'Kennismaken met klank, vorm en notatie van muziek', 'Muziek maken: zang en instrumentaal']], ['Theater', ['Meemaken van theater', 'Kennismaken met elementen en technieken van theater', 'Maken van theater']], ['Dans', ['Meemaken van dans', 'Kennismaken met danselementen en technieken', 'Maken van dans']], ['Cultureel erfgoed', ['Meemaken van cultureel erfgoed', 'Kennismaken met cultureel erfgoed', 'Betekenis geven aan cultureel erfgoed']]] },
  { id: 'BEW', grade: 'K', fw: 'pe', name: 'Bewegingsonderwijs', edition: 'juli 2018', url: B + '4793/inhoudskaart-po-bewegingsonderwijs-fase107-2018.pdf', title: 'Bewegingsonderwijs - jonge kind (fase 1)',
    // read by eye from the printed page: the card has neither a character map nor a structure tree
    byEye: [
      ['Balanceren', [['Balanceren', ['gaan over een recht balanceervlak', 'gaan over een schuin balanceervlak', 'gaan over een balanceervlak met hindernissen']], ['Rijden', ['fietsen op tweewielers (met zijsteunen)', 'steppen', 'skateboarden: zittend']], ['Glijden', ['glijden op een glijbaan']], ['Acrobatiek', ['zitten op een zich voortbewegende onderpersoon', 'staan op een onderpersoon']]]],
      ['Zwaaien', [['Schommelen', ['schommelen op schommel of touw met korte slinger']], ['Hangend zwaaien', ['touwzwaaien met kleine zwaai', 'ringzwaaien met kleine zwaai']]]],
      ['Springen', [['Vrij springen', ['diepspringen vanuit stand', 'springen in een verende ondergrond']], ['Steunspringen', ['steunspringen zonder aanloop of met korte aanloop']], ['Loopspringen', ['springen in loop met meerdere sprongen']], ['Touwtje springen', ['springen over een naar je toe komend touw']], ['Ver- en hoogspringen', ['hoogspringen uit stand', 'verspringen met verhoogde aanloop']]]],
      ['Klimmen', [['Klauteren', ['klauteren over klautervlakken met eenvoudige overstapmogelijkheden']], ['(Touw-)klimmen', ['naar beneden verplaatsen aan een touw met knopen']]]],
      ['Over de kop gaan', [['Duikelen', ['voorover duikelen']], ['Rollen', ['naar beneden rollen op schuin vlak']]]],
      ['Mikken', [['Wegspelen', ['hard, enigszins gericht werpen', 'hard, enigszins gericht rollen']], ['Mikken', ['werpen tegen/door een verticaal doel', 'werpen in horizontaal gesteld doel', 'rollen tegen een mikdoel']]]],
      ['Jongleren', [['Werpen en vangen', ['individueel werpen en vangen via de muur met grote bal (kaatsenballen)', 'samen een speelvoorwerp rollend overspelen']], ['Soleren', ['hooghouden van een speelvoorwerp (bijv. ballon)', 'stuiteren met een bal', 'rollen van een speelvoorwerp (bijv. hoepel of autoband)']], ['Retourneren', ['overtikken van een speelvoorwerp tussen twee spelers']]]],
      ['Doelspelen', [['Keeperspelen', ['rollen of gooien met de bal op een doel en verdedigen van de eigen doelen bij eenvoudig chaosdoelenspel']], ['Lummelspelen', ['rollen van de bal naar een medespeler en onderscheppen van de bal bij een rollend lummelspel']]]],
      ['Tikspelen', [['Tikspelen', ['weglooptikspelen naar vrij gebied', 'overlooptikspelen met beperkt tikgebied']]]],
      ['Stoeispelen', [['Stoeispelen', ['uit balans brengen van een tegenspeler en balansverstoring voorkomen bij stoeispelen waarin een voorwerp wordt afgepakt']]]],
      ['Bewegen op muziek', [['Bewegen n.a.v. het tempo van de muziek', ['bewegen zoals stappen, huppelen, klappen, actuele muziek en kinderdansmuziek']], ['Bewegen n.a.v. de frasering in de muziek', ['inzetten en stoppen van bewegen op gezongen lied', 'veranderen van beweging per muzikale zin van een kort lied']], ['Een dans uitvoeren op muziek', ['uitvoeren van zangspel of (volks-) dans in een stilstaande of stappende kring']]]],
    ] },
];
const SUBJECT = { '': 'preschool', arts: 'arts', pe: 'pe' };
const KEY = (fw) => 'slo-jonge-kind' + (fw ? '-' + fw : '');
const tidy = (s) => s.replace(/\s+/g, ' ').replace(/ ([,;.])/g, '$1').trim();
/** a word the card breaks at a line end and the structure tree keeps with its hyphen */
const REPAIRS = [['uiter-lijke', 'uiterlijke']];

function treeOf(file) {
  const dir = path.join(REPO, 'out', 'curricula', 'nl');
  const f = path.join(dir, file.replace(/\.pdf$/, '.tree.json'));
  if (!fs.existsSync(f)) require('child_process').execFileSync('python', ['-I', path.join(__dirname, 'pdf-tree.py'), path.join(dir, file), f], { stdio: 'ignore' });
  return JSON.parse(fs.readFileSync(f, 'utf8')).items;
}

async function sloJongeKind(problems) {
  const nodes = [], perCard = [], shas = {};
  for (const C of CARDS) {
    const file = 'slo-' + path.basename(C.url);
    const buf = await fetchRaw('nl', file, C.url);
    const plain = pdfText('nl', file);
    const W = 'slo-jonge-kind ' + C.grade + ' ' + C.name + ': ';
    const P = (m) => problems.push(W + m);
    shas[file] = sha256(buf);
    if (!plain.includes('(' + C.edition + ')') && !C.byEye) P('the card is not the edition "' + C.edition + '"');
    if (C.byEye && !plain.includes(C.edition)) P('the card is not the edition "' + C.edition + '"');
    const printed = (plain.match(/•/g) || []).length;
    const got = new Map();   // heading → its bullets
    let outside = 0;
    if (C.byEye) {
      for (const [d, heads] of C.byEye) { if (!plain.includes(d)) P('no domain "' + d + '" on the card'); for (const [h, bullets] of heads) { if (!flat(plain).includes(flat(h))) P('no heading "' + h + '" on the card'); got.set(d + '|' + h, bullets); } }
      C.areas = C.byEye.map(([d, heads]) => [d, heads.map((x) => x[0])]);
    } else {
      const items = treeOf(file).map(([, t, x]) => [t, tidy(x)]).filter((i) => i[1]);
      if (!items.some((i) => i[1] === C.title || (C.loose && i[1].startsWith(C.title)))) P('the card does not carry the title "' + C.title + '"');
      const heads = new Map();
      for (const [d, hs] of C.areas) { if (!items.some((i) => i[1] === d)) P('no domain "' + d + '" on the card'); for (const h of hs) { if (heads.has(h)) P('two headings "' + h + '"'); heads.set(h, d + '|' + h); got.set(d + '|' + h, []); } }
      const domains = new Set(C.areas.map((a) => a[0]));
      const known = (t) => domains.has(t) || (C.minor || []).includes(t) || t === C.title || FOOT.test(t);
      let cur = null, last = null;
      for (const [tag, t] of items) {
        if (tag !== 'LBody') {
          if (/•/.test(t)) P('a bullet outside a list: "' + t.slice(0, 50) + '"');
          if ((C.out || []).includes(t)) { cur = 'out'; last = null; continue; }
          if (heads.has(t) && !C.loose) { cur = heads.get(t); last = null; continue; }
          if (C.loose) { if (!known(t)) cur = null; last = null; continue; }   // "aanbodsdoelen", "voorbeeldactiviteiten": the starts say where a list stands
          if (!known(t)) P('a paragraph that is neither heading nor footer: "' + t.slice(0, 60) + '"');
          continue;
        }
        if (/^−/.test(t)) {
          if (C.loose) continue;                      // an example activity, addressed to staff
          if (cur === 'out') continue;
          if (!last) { P('a dash without its bullet: "' + t.slice(0, 50) + '"'); continue; }
          const l = got.get(cur); l[l.length - 1] += ' ' + t.replace(/^−\s*/, '− ');
          continue;
        }
        if (!/^•/.test(t)) { P('a list item without a bullet: "' + t.slice(0, 50) + '"'); continue; }
        for (const b of t.split('•').map((x) => x.trim()).filter(Boolean)) {
          const s = Object.keys(C.starts || {}).find((k) => b.startsWith(k));
          if (s) cur = heads.get(C.starts[s]);
          if (cur === 'out') { outside++; continue; }
          if (!cur) { P('a bullet under no heading: "' + b.slice(0, 50) + '"'); continue; }
          got.get(cur).push(b); last = b;
        }
      }
    }
    const read = [...got.values()].reduce((a, l) => a + l.length, 0);
    if (read + outside !== printed) P(read + ' bullets read' + (outside ? ' and ' + outside + ' left out' : '') + ', ' + printed + ' printed');
    const top = 'JK.' + C.grade + '.' + C.id;
    const f = KEY(C.fw);
    nodes.push({ id: top, f, kind: 'area', grade: C.grade, text: C.name + (C.grade === 'P' ? ' (peuters)' : ' (kleuters)') });
    let h = 0, again = 0;
    for (const [d, hs] of C.areas) for (const head of hs) {
      const list = got.get(d + '|' + head);
      if (!list || !list.length) { P('no bullet under "' + head + '"'); continue; }
      const sub = top + '.' + (++h);
      nodes.push({ id: sub, f, kind: 'subarea', grade: C.grade, parent: top, domain: d, text: head });
      list.forEach((raw, i) => {
        let t = tidy(raw.replace(/\s*www\.jongekind\.slo\.nl\s*$/, ''));
        const civic = /\(b\)(\s*= aspect van burgerschap)?$/.test(t);
        t = t.replace(/\s*\(b\)(\s*= aspect van burgerschap)?$/, '');
        for (const [a, b] of REPAIRS) t = t.replace(a, b);
        if (/\(b\)|�|slo\.nl/.test(t) || t.length < 7) P('a wording that is not clean: "' + t + '"');
        if (inPdf(flat(plain), t)) again++;
        nodes.push(Object.assign({ id: sub + '.' + (i + 1), f, kind: 'standard', grade: C.grade, parent: sub, text: t }, civic ? { aspect: 'burgerschap' } : {}));
      });
    }
    perCard.push({ C, file, read, outside, again });
  }
  const frameworks = ['', 'arts', 'pe'].map((fw) => {
    const mine = perCard.filter((x) => x.C.fw === fw);
    const n = mine.reduce((a, x) => a + x.read, 0), out = mine.reduce((a, x) => a + x.outside, 0);
    return { key: KEY(fw), short: 'SLO Jonge kind', subject: SUBJECT[fw], title: 'Doelen jonge kind: inhoudskaarten met aanbodsdoelen voor peuters (pre-fase) en kleuters (fase 1)', publisher: 'SLO, nationaal expertisecentrum leerplanontwikkeling (Amersfoort)', year: '2023', officialDocument: PAGE, readFrom: PAGE, accessed: ACCESSED,
      documents: mine.map((x) => ({ grade: x.C.grade, card: x.C.name, edition: x.C.edition, url: x.C.url, sha256: shas[x.file] })),
      version: 'the cards SLO offers on its page of 31 July 2023: ' + mine.map((x) => x.C.name + ' ' + (x.C.grade === 'P' ? 'pre-fase' : 'fase 1') + ' ' + x.C.edition).join('; '),
      band: 'pre-fase (peuters) = grade P; fase 1 (kleuters, groep 1-2) = grade K, what is worked on up to the end of groep 2; the lines "vanaf GROEP 3" are left out',
      ids: 'this registry\'s own (the cards number nothing): JK, band, card, heading, bullet, in the printed order',
      objectives: 'every bullet of a card is one aanbodsdoel, phrased as what the child does, meets or learns; example activities and notes to staff are not objectives',
      terms: 'slo.nl/disclaimer: copying in whole or in part is allowed without prior permission when the source is named',
      citation: 'SLO. Doelen jonge kind: inhoudskaarten pre-fase en fase 1. Amersfoort: SLO, 2018-2023. ' + PAGE,
      checkedAgainstPdf: n + ' aanbodsdoelen read from ' + mine.length + ' cards' + (out ? ' (' + out + ' lines "vanaf GROEP 3" left out)' : '') + '; on every card the bullets read equal the bullets printed' + (fw === 'pe' ? '; the card Bewegingsonderwijs fase 1 was read from the printed page by eye' : ''),
      part: fw === 'arts' ? 'kunstzinnige oriëntatie: listed, not owed' : fw === 'pe' ? 'bewegen: listed, not owed' : 'taal, rekenen-wiskunde, sociaal-emotionele ontwikkeling, oriëntatie op jezelf en de wereld' };
  });
  return { frameworks, nodes, perCard };
}

module.exports = { sloJongeKind, ACCESSED };
