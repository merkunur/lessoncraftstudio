/**
 * _da-world-k-vejr.js: the Danish pages of the børnehaveklasse for the unit about weather, wind, rain and ice (dak-nat-vejr). The form of
 * an entry: _da-world-k-efteraar.js.
 */
'use strict';
const K = require('./_da-world-k-kit.js');
const { kies, tabel, klopt, orde, alle, proef, teken, wissel, add, wOf } = K;
add(require('../../../data/sach/da-world-k.js').D);
const LIST = [];
const p = (id, mode, title, lv, full, short, spec, nieuw) => LIST.push({ id, mode, title, lv, doel: short, full, short, spec: { doel: full, ...spec }, ...(nieuw ? { nieuw } : {}) });
const kl = (say, lead, r, x) => ({ say, lead, r, x });

/* ---------------------------------------------------------------- K-690 */
const REGN = 'weather/rainy', VARMT = 'weather/hot', PYT = 'spring/puddle', FROST = 'g:frost', BLAEST = 'x:wind#8';
add({ badeshorts: ['badeshorts', 'j:uimashortsit'], hjemmesko: ['hjemmesko', 'clothing/slippers~1'], uldsokker: ['uldsokker', 'w:strumpor~1'] });
const I_MORGEN = [
  ['I morgen regner det hele dagen. Hvilke fire ting tager du på?', REGN, ['regnjakke', 'regnbukser', 'gummistovler', 'troje', 'uldsokker'], ['solhat', 'badedragt', 'sandaler', 'shorts', 'pyjamas']],
  ['I morgen er det varmt, og solen skinner. Hvilke fire ting har du brug for?', VARMT, ['solhat', 'shorts', 'tshirt', 'sandaler', 'solcreme'], ['vanter', 'vinterjakke', 'gummistovler', 'hue', 'flyverdragt']],
  ['I morgen er det koldt, og det fryser lidt. Hvilke fire ting tager du på?', FROST, ['hue', 'vanter', 'flyverdragt', 'vinterstovler', 'uldsokker'], ['solhat', 'badedragt', 'sandaler', 'shorts', 'tshirt']],
  ['I morgen er der vandpytter overalt. Hvilke fire ting tager du på?', PYT, ['gummistovler', 'regnbukser', 'regnjakke', 'uldsokker'], ['sandaler', 'hjemmesko', 'badedragt', 'solhat', 'pyjamas']],
  ['I morgen blæser det en kold vind. Hvilke fire ting tager du på?', BLAEST, ['hue', 'vanter', 'vinterjakke', 'troje', 'uldsokker'], ['solhat', 'sandaler', 'shorts', 'badedragt', 'tshirt']]];
p('K-690', 'klaedpaa', 'Klæd dig på til vejret',
  ['Se på vejret. Hvad tager du på? Sæt ring om én ting i hver række.', 'Se på vejret. Hvad bliver hjemme i dag? Sæt ring om det.', 'Hvad skal du bruge i morgen? Sæt ring om fire ting. Tegn så dig selv udenfor.'],
  'Barnet ser på vejret, vælger det tøj, der passer, siger hvorfor og tager så meget som muligt på selv.', 'Jeg ser på vejret og finder det tøj, der passer.',
  {
    weten: 'Dansk vinter er mest regn, blæst og nogle få grader over nul. Regntøj, gummistøvler, termotøj, hue og vanter bliver brugt langt mere end flyverdragten. En halsedisse er mere sikker end et halstørklæde, som kan sidde fast.',
    letop: 'Mangler et barn tøj til vejret, så tal stille med familien. Hav et sæt skiftetøj og regntøj i klassen. Tøj bliver ikke sammenlignet.',
    lv: [
      { zo: 'Se ud ad vinduet sammen først: Hvad skal vi have på i dag? Læs spørgsmålet til rækken. Barnet sætter ring om den ting, der passer til vejret.',
        b: [kies({ n: 4, h: 690, picMax: 138, leadW: 170, bank: [kl('Det regner. Hvad holder kroppen tør?', REGN, 'regnjakke', ['badedragt', 'pyjamas', 'tshirt']), kl('Det fryser. Hvad tager du på hænderne?', FROST, 'vanter', ['sandaler', 'solhat', 'stromper']), kl('Det er varmt, og solen bager. Hvad tager du på hovedet?', VARMT, 'solhat', ['hue', 'vanter', 'stromper']), kl('Der er dybe vandpytter på stien. Hvad tager du på fødderne?', PYT, 'gummistovler', ['sandaler', 'vanter', 'solhat']), kl('Det er sommer, og vi leger med vand. Hvad tager du på?', 'weather/sunny', 'badeshorts', ['vinterjakke', 'troje', 'vanter']), kl('Det blæser en kold vind. Hvad varmer hoved og ører?', BLAEST, 'hue', ['solhat', 'stromper', 'shorts']), kl('Det regner, og sandkassen er våd. Hvad holder benene tørre?', REGN, 'regnbukser', ['shorts', 'pyjamas', 'tshirt']), kl('Det fryser, og vi skal lege ude længe. Hvad varmer hele kroppen?', FROST, 'flyverdragt', ['badedragt', 'pyjamas', 'tshirt'])] })],
        praat: 'Hvad kan du tage på helt selv?' },
      { zo: 'Nu leder vi efter det, vi ikke skal bruge. Sæt navn på de fire billeder. Tre af dem passer til vejret. Barnet sætter ring om det, der bliver hjemme, og fortæller hvorfor.',
        b: [kies({ n: 4, k: 4, h: 690, picMax: 112, leadW: 150, free: true, bank: [kl('I dag regner det. Hvad bliver hjemme?', REGN, 'solhat', ['regnjakke', 'gummistovler', 'regnbukser', 'paraply']), kl('I dag er det varmt. Hvad bliver hjemme?', VARMT, 'vinterjakke', ['solhat', 'solcreme', 'tshirt', 'sandaler']), kl('I dag fryser det. Hvad bliver hjemme?', FROST, 'badedragt', ['vanter', 'troje', 'hue', 'vinterstovler']), kl('Stien er fuld af vandpytter. Hvad bliver hjemme?', PYT, 'hjemmesko', ['gummistovler', 'regnjakke', 'regnbukser']), kl('Vi skal bade sammen med en voksen. Hvad bliver hjemme?', 'weather/sunny', 'vanter', ['badeshorts', 'solcreme', 'solhat', 'haandklaede']), kl('I dag regner det. Hvad bliver hjemme?', REGN, 'sandaler', ['regnjakke', 'gummistovler', 'regnbukser', 'troje']), kl('I dag blæser det en kold vind. Hvad bliver hjemme?', BLAEST, 'tshirt', ['hue', 'vanter', 'troje', 'vinterjakke']), kl('I dag er det varmt. Hvad bliver hjemme?', VARMT, 'hue', ['shorts', 'solcreme', 'tshirt', 'sandaler']), kl('I dag fryser det. Hvad bliver hjemme?', FROST, 'shorts', ['flyverdragt', 'troje', 'hue', 'uldsokker'])] })],
        praat: 'Hvad gør du, når vanterne bliver våde?' },
      { zo: 'Læs, hvordan vejret bliver i morgen. Barnet sætter ring om fire ting, det skal bruge. Nederst tegner det sig selv udenfor i det vejr.',
        b: [wissel(...I_MORGEN.map(([say, , ja, nee]) => alle({ need: 4, n: 8, cols: 4, h: 400, vol: true, picMax: 130, say, ja, nee }))), teken({ h: 270, bij: (v) => [I_MORGEN[(v - 1) % 5][1]] })],
        praat: 'I hvilken rækkefølge tager du tøjet på? Hvad kommer til sidst?' },
    ],
  });

/* ---------------------------------------------------------------- K-688 */
const VD = { flag: 'flaget', toj: 'tøjet på snoren', trae: 'træet', pose: 'vindposen' }, VS = ['stille', 'let', 'meget'], VZ = ['vindstille', 'let vind', 'det blæser'], VO = [', når det er vindstille', ', når der er let vind', ', når det blæser'];
add(Object.fromEntries(Object.entries(VD).flatMap(([d, w], i) => VS.map((s, j) => [`v-${d}-${s}`, [`${w}${VO[j]}`, `x:wind#${i * 3 + j}`]]))));
p('K-688', 'vindvagt', 'Vindvagten: Hvor meget blæser det?',
  ['Lyt: Hvor blæser det mest, eller hvor er det vindstille? Sæt ring om billedet.', 'Vindstille, let vind eller blæser det? Farv den rigtige ring.', 'Mindst vind er nummer 1. Skriv 1, 2 og 3. Lyt så: Er det klogt? Sæt ring om en tommel.'],
  'Barnet ser på et flag, et træ og tøj på en snor, hvor meget det blæser, og ved, hvad man gør, når det stormer.', 'Jeg kan se på flag og træer, hvor meget det blæser.',
  {
    letop: 'Når det stormer, leger vi inde. I hård vind holder vi os væk fra store træer, for grenene kan knække af.',
    weten: 'Klassen kan have en vindvagt hver dag: Barnet holder en pind med et bånd ud i vinden og fortæller, hvad båndet gør. Er der en vindmølle i nærheden, kan I også se på den: Drejer vingerne langsomt eller hurtigt?',
    lv: [
      { zo: 'Gå ud med et silkebånd på en pind først. Hvad gør båndet? Se så på de tre billeder i rækken, og læs spørgsmålet. Lyt godt efter: Nogle gange spørger vi efter mest vind, andre gange efter vindstille.',
        b: [kies({ n: 4, h: 690, picMax: 150, namen: false, bank: Object.entries(VD).flatMap(([d, w]) => [{ g: d, say: `Se på ${w}. Hvor blæser det mest?`, r: `v-${d}-meget`, x: [`v-${d}-stille`, `v-${d}-let`] }, { g: d, say: `Se på ${w}. Hvor er det vindstille?`, r: `v-${d}-stille`, x: [`v-${d}-let`, `v-${d}-meget`] }]) })], praat: 'Kan du se vinden? Hvordan ved du så, at den er der?' },
      { zo: 'Fortæl sammen, hvad der bevæger sig, og hvor meget. Øverst viser båndet, hvordan vinden er. Barnet farver én ring i hver række.',
        b: [tabel({ n: 6, h: 690, headH: 124, colPx: 78, leadW: 150, kop: [['stille', 'vindstille', 'x:lint#0'], ['let', 'let vind', 'x:lint#1'], ['meget', 'det blæser', 'x:lint#2']], bak: VS.map((s, j) => Object.entries(VD).map(([d, w]) => ({ t: `v-${d}-${s}`, say: `${K.cap(w)}.`, key: VZ[j] }))) })], praat: 'Hvor meget blæser det i dag? Hvilket billede passer?' },
      { zo: 'Barnet skriver tal fra mindst til mest vind. Læs så sætningerne, og spørg: Er det klogt? Tommel op betyder ja, tommel ned betyder nej.',
        b: [orde({ cols: 3, h: 250, nr: true, namen: false, rijen: Object.entries(VD).map(([d, w]) => ({ say: `Se på ${w}. Hvor er der mindst vind? Det er nummer 1.`, s: VS.map((s, j) => ({ w: wOf(`v-${d}-${s}`), p: `x:wind#${Object.keys(VD).indexOf(d) * 3 + j}` })) })) }),
          klopt({ n: 4, h: 430, bank: [{ t: 'Det blæser. Freja trækker huen godt ned over ørerne.', ok: true }, { t: 'Det blæser. Vi tager puderne ind fra bænken.', ok: true }, { t: 'Det blæser. Oscar holder på døren, så den ikke smækker.', ok: true }, { t: 'Det er storm. Vi leger inde i dag.', ok: true }, { t: 'Det blæser. Vi hjælper hinanden med at samle papiret op.', ok: true }, { t: 'Det er storm. Vi leger under det store træ.', ok: false, key: 'grene kan knække af' }, { t: 'Det blæser hårdt. Alma går ud med en stor paraply.', ok: false, key: 'vinden kan tage den' }, { t: 'Det blæser. William lægger sin tegning på bænken udenfor.', ok: false, key: 'den flyver væk' }, { t: 'Det blæser. Noah slipper madpapiret i skolegården.', ok: false, key: 'papiret ender i naturen' }] })],
        praat: 'Hvordan lyder det, når det blæser rundt om skolen?' },
    ],
  });

/* ---------------------------------------------------------------- K-689 */
add(Object.fromEntries([0, 1, 2, 3, 4, 5, 6].map((n) => ['rm' + n, [n ? `en regnmåler med vand op til ${n}` : 'en tom regnmåler', 'x:regenmeter#' + n]])));
const TAL = (n) => ['tallet ' + n, 'x:getal#' + n];
p('K-689', 'regnmaaler', 'Vi måler regnen',
  ['Hvor er der mest regn i? Sæt ring om den regnmåler.', 'Tæl stregerne. Hvor højt står vandet? Sæt ring om tallet.', 'Mindst regn er nummer 1. Skriv 1, 2, 3 og 4. Tegn jeres egen regnmåler og vejret i dag.'],
  'Barnet aflæser en regnmåler, sammenligner, hvor meget det har regnet, og bruger ordene mest, mindst, våd og tør.', 'Jeg kan se på regnmåleren, hvor meget det har regnet.',
  {
    letop: 'Lad ikke en balje med vand stå, hvor små børn leger alene. Tøm regnmåleren hver morgen.',
    weten: 'Sådan laver I en regnmåler: Tag et glat glas eller en afskåret flaske med flad bund, og sæt en streg for hver centimeter. Stil den ude i det fri, ikke under et træ eller et tag, og se på den på samme tid hver dag.',
    lv: [
      { zo: 'Stil en rigtig regnmåler ud sammen først. Se så på de tre regnmålere i rækken: I hvilken står vandet højest? Der har det regnet mest.',
        b: [kies({ n: 4, h: 690, picMax: 146, free: true, namen: false, bank: [[5, 2, 1], [4, 1, 0], [6, 3, 2], [3, 0, 1], [5, 3, 0], [6, 4, 1], [4, 2, 3], [6, 5, 2]].map(([r, ...x]) => ({ say: 'I hvilken regnmåler er der mest regn?', r: 'rm' + r, g: 'r' + r, x: x.map((q) => 'rm' + q) })) })], praat: 'Hvor kommer regnen fra? Hvor løber vandet hen bagefter?' },
      { zo: 'Barnet lægger fingeren dér, hvor vandet slutter, og tæller stregerne nedefra og op til fingeren. Så sætter det ring om tallet.',
        b: [kies({ n: 4, h: 690, picMax: 104, leadW: 190, free: true, namen: false, bank: [1, 2, 3, 4, 5, 6].map((n) => ({ say: 'Hvor højt står vandet?', lead: 'x:regenmeter#' + n, r: TAL(n), x: [n - 1, n + 1, n - 2, n + 2].filter((q) => q > 0 && q < 8).slice(0, 3).map(TAL) })) })], praat: 'Hvad er vådt udenfor i dag, og hvad er tørt?' },
      { zo: 'Barnet sætter de fire regnmålere i rækkefølge: Mindst regn er nummer 1. Aflæs så jeres egen regnmåler. Barnet tegner den med vandet fra i dag til venstre og dagens vejr til højre.',
        b: [orde({ cols: 4, h: 330, rijen: [[0, 2, 3, 5], [1, 2, 4, 6], [0, 1, 3, 4], [1, 3, 5, 6], [2, 3, 4, 5]].map((l) => l.map((n) => ({ w: wOf('rm' + n), p: 'x:regenmeter#' + n }))) }), teken({ n: 2, h: 410, bij: ['x:regenmeter#0', 'weather/rainy'] })], key: 'Til venstre tegner barnet dagens regnmåler, til højre dagens vejr. Tegningen af regnen i hjørnet er kun et eksempel.', praat: 'Hvad sker der med vandet i regnmåleren, når solen skinner en hel dag?' },
    ],
  });

/* ---------------------------------------------------------------- K-747 */
const SMELT = [['isterningen i solen', 's:g-soleil'], ['isterningen i hånden', 's:g-main'], ['isterningen i varmt vand', 's:g-chaude'], ['isterningen ved den varme radiator', 's:g-radiateur']], KOLDT = [['isterningen i fryseren', 's:g-congel'], ['isterningen i køleskabet', 's:g-frigo']];
const SKYGGE = ['isterningen i skyggen', 's:g-ombre'], BORD = ['isterningen på bordet', 'x:isbord'], KVAND = ['isterningen i koldt vand', 's:g-froide'];
const ROW3 = [[SMELT[2], BORD, KOLDT[0]], [SMELT[0], KOLDT[1], KOLDT[0]], [SMELT[3], BORD, KOLDT[1]], [SMELT[1], KOLDT[1], KOLDT[0]], [SMELT[2], BORD, KOLDT[1]]];
p('K-747', 'issmelter', 'Hvor smelter isen først?',
  ['Hvor smelter isterningen først? Sæt ring om ét billede i hver række.', 'Hvor smelter isterningen først? Skriv 1. Skriv så 2, og skriv 3 dér, hvor den holder længst.', 'Hel is er nummer 1. Skriv 1, 2, 3 og 4. Gæt, prøv, og farv ringene.'],
  'Barnet gætter og prøver, hvor en isterning smelter hurtigst, og opdager, at varme gør is til vand, og at kulde gør vand til is.', 'Jeg gætter og prøver, hvor isen smelter først.',
  {
    weten: 'Isen kommer fra fryseren. Når det er varmere end nul grader, smelter is til vand. Når det er koldere end nul grader, bliver vand til is igen.',
    letop: 'Den voksne hælder altid det varme vand op. Vi går aldrig ud på is på en sø eller et vandhul.',
    lv: [
      { zo: 'Giv hvert barn en isterning på en tallerken. Hvor smelter den hurtigst? Sæt navn på billederne i rækken. Barnet sætter ring om det varmeste sted.',
        b: [kies({ n: 4, h: 690, picMax: 150, free: true, namen: false, bank: [[SMELT[0], KOLDT], [SMELT[1], KOLDT], [SMELT[2], KOLDT], [SMELT[3], KOLDT], [BORD, KOLDT], [SMELT[0], [SKYGGE, KOLDT[0]]], [SMELT[2], [KVAND, KOLDT[0]]], [SMELT[3], [BORD, KOLDT[1]]]].map(([r, x]) => ({ say: 'Hvor smelter isterningen først?', g: r[0], r, x })) })], praat: 'Hvor er der varmt i vores klasse? Hvor er der koldt?' },
      { zo: 'Der er tre rækker med tre billeder. Lad barnet gætte: Hvor smelter isterningen først? Dér skriver det 1. Hvor smelter den så? Dér skriver det 2. Hvor holder den længst? Dér skriver det 3.',
        b: [0, 1, 2].map((q) => orde({ cols: 3, h: 222, nr: true, namen: false, rijen: ROW3.map((_, i) => ({ say: 'Hvor smelter isterningen først? Det er nummer 1.', s: ROW3[(i + q * 2) % 5].map(([w, pp]) => ({ w, p: pp + (q ? '~1' : '') })) })) })),
        praat: 'Hvorfor lægger vi køleelementer i tasken, når vi har mad med?' },
      { zo: 'Barnet skriver først tal under de fire billeder. Lav så forsøget: tre lige store isterninger tre steder på samme tid, en af dem i fryseren. I de to første kolonner farver barnet, hvad det gætter. I de to næste farver det, hvad det ser efter en halv time.',
        b: [orde({ cols: 4, h: 220, nr: true, rijen: [['fonte', 'isterningen']].map(([id, w]) => [0, 1, 2, 3].map((n) => ({ w: [`${w} er hel`, `${w} er smeltet lidt`, `${w} er næsten smeltet`, 'der er kun vand tilbage'][n], p: `o:${id}#${n + 1}` }))) }), proef({ n: 3, altijd: [KOLDT[0]], h: 450, headH: 78, leadW: 130, kop: [['næsten hel', 'x:ijsblok'], ['næsten smeltet', 'o:fonte#3']], bank: [SMELT[0], ['isterningen i skyggen', 's:g-ombre'], ['isterningen på bordet', 'x:isbord'], SMELT[3]] })], key: 'Forsøget har ikke ét rigtigt svar: Isterningen svarer selv.', praat: 'Hvad overraskede jer?' },
    ],
  });
module.exports = LIST;
