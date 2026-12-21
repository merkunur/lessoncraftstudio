/**
 * su-de-g6-p2.js — Batch DE-G6 (2026-12-21): Klasse-3 Sachunterricht pages, part 1 (G3-200 to G3-207): Freizeitangebote,
 * Erinnerung im Ort, T-Shirt aus der Fabrik, Hebel/Fliehkraft/Zahnräder, Bauanleitung, Bauwerke der Region, Code oder
 * Geheimschrift, Feste und Essen recherchieren. Numbers on these pages are computed here and recomputed by the gate.
 */
'use strict';
const GA = require('../../types/_shared/su-de-g6-art.js');
const ENG = require('../../types/_shared/su-de-g6.js');   // the copy number (1, 2, …) of the page being built
const TYPES = {};
const BY34 = 'LehrplanPLUS Bayern, Heimat- und Sachunterricht Jahrgangsstufe 3/4';
const NW = 'Lehrplan Sachunterricht Nordrhein-Westfalen (2021), Klasse 3/4';

/* ================================================================ G3-200 Freizeitangebote (BY HSU3/4.2.2.4) */
const ANGEBOT_MATCH = [
  { l: 'der Sportverein', r: 'in einer Mannschaft trainieren und gegen andere spielen' },
  { l: 'die Stadtbücherei', r: 'Geschichten und Comics ausleihen' },
  { l: 'die Musikschule', r: 'ein Instrument spielen lernen' },
  { l: 'das Hallenbad', r: 'auch im Winter schwimmen' },
  { l: 'das Kinder- und Jugendhaus', r: 'nachmittags mit anderen spielen, kickern und basteln' },
  { l: 'die Kletterhalle', r: 'mit einem Seil gesichert eine hohe Wand hinaufsteigen' },
  { l: 'die Pfadfinder', r: 'Zelte aufbauen und draußen Abenteuer erleben' },
];
// the offers and what they plausibly cost a month in euros: [lowest, highest]; free: the library reading hour and the
// youth centre's craft afternoon (one of them is the free offer of a plan)
const OFFER_COST = { 'Lesestunde in der Bücherei': [0, 0], 'Basteln im Jugendhaus': [0, 0], 'Fußball im Sportverein': [8, 15], 'Judo im Sportverein': [10, 15],
  'Kinderchor in der Musikschule': [12, 20], 'Klettern in der Kletterhalle': [16, 25], 'Schwimmgruppe im Hallenbad': [18, 30] };
const OFFERS = Object.keys(OFFER_COST);
const WDAYS = ['Montag', 'Dienstag', 'Mittwoch', 'Donnerstag', 'Freitag', 'Samstag'];
const hm = (m) => `${Math.floor(m / 60)}.${String(m % 60).padStart(2, '0')}`;   // school writes 15.30 Uhr
const euro = (c) => (c === 0 ? 'kostenlos' : `${c} € im Monat`);
/** four offers on four different days: one free, three paid with plausible prices all different; the lengths all different */
function offerPlan(rng) {
  for (;;) {
    const free = rng.pick(OFFERS.filter((n) => OFFER_COST[n][1] === 0));
    const paid = rng.shuffle(OFFERS.filter((n) => OFFER_COST[n][1] > 0)).slice(0, 3);
    const names = rng.shuffle([free, ...paid]), days = rng.shuffle(WDAYS.slice()).slice(0, 4), len = rng.shuffle([45, 60, 75, 90]);
    const plan = names.map((n, i) => { const [lo, hi] = OFFER_COST[n]; const st = rng.pick([14 * 60 + 30, 15 * 60, 15 * 60 + 30, 16 * 60, 16 * 60 + 30]); return { n, day: days[i], st, len: len[i], cost: lo + rng.int(0, hi - lo) }; });
    if (new Set(plan.map((o) => o.cost)).size === 4) return plan;
  }
}
TYPES.freizeitangebote = {
  title: 'Freizeit in unserer Umgebung: Angebote finden',
  levels(lv, rng) {
    const P = offerPlan(rng);
    const tbl = { kind: 'table', q: 'Der Freizeitplan unserer Umgebung', head: ['Angebot', 'Tag', 'Zeit', 'Kosten'], rows: P.map((o) => [o.n, o.day, `${hm(o.st)} bis ${hm(o.st + o.len)} Uhr`, euro(o.cost)]), rowH: 34 };
    const others = (o) => rng.shuffle(P.filter((x) => x !== o)).slice(0, 2).map((x) => x.n);
    const free = P.find((o) => o.cost === 0), dear = P.reduce((a, o) => (o.cost > a.cost ? o : a)), dd = rng.pick(P.filter((o) => o !== dear && o !== free));
    const qFree = { q: 'Welches Angebot kostet nichts?', opts: [free.n, ...others(free)], right: free.n, optW: 290 };
    const qDear = { q: 'Welches Angebot kostet im Monat am meisten?', opts: [dear.n, ...others(dear)], right: dear.n, optW: 290 };
    const qDay = { q: `Ben hat nur am ${dd.day} Zeit. Welches Angebot kann er besuchen?`, opts: [dd.n, ...others(dd)], right: dd.n, optW: 290 };
    // level 3: two conditions at once (two free days and a price limit); each wrong option fails one condition
    const ok2 = rng.pick(P.filter((o) => o.cost > 0 && o !== dear)), dear2 = rng.pick(P.filter((o) => o.cost > ok2.cost)), off = rng.pick(P.filter((o) => o !== ok2 && o !== dear2));
    const qTwo = { q: `Ben hat am ${[ok2, dear2].map((o) => o.day).sort((a, b) => WDAYS.indexOf(a) - WDAYS.indexOf(b)).join(' und am ')} Zeit. Er möchte höchstens ${ok2.cost} € im Monat bezahlen. Welches Angebot passt?`, opts: [ok2.n, dear2.n, off.n], right: ok2.n, optW: 290 };
    // the questions of one copy never share their answer
    const lo = rng.pick(P), pay = rng.pick(P.filter((o) => o.cost > 0 && o !== lo));
    const fLen = { t: `Wie lange dauert „${lo.n}“?`, a: String(lo.len), unit: 'Min.' };
    const fCost = { t: `Wie viel kostet „${pay.n}“ in drei Monaten?`, a: String(pay.cost * 3), unit: '€' };
    if (lv === 1) return [{ kind: 'match', q: 'Was machst du dort? Verbinde.', pairs: ANGEBOT_MATCH, n: 3, lw: 230, rw: 380 }, tbl, { kind: 'ask', q: 'Lies den Plan und kreuze an.', items: [rng.pick([qFree, qDay])] }];
    if (lv === 2) return [tbl, { kind: 'ask', q: 'Lies den Plan und kreuze an.', items: [qDay, qDear], keepOrder: true }, { kind: 'fill', q: 'Rechne mit dem Plan.', items: [fLen], boxW: 70 }];
    return [tbl, { kind: 'ask', q: 'Zwei Bedingungen: Lies den Plan genau und kreuze an.', items: [qTwo] }, { kind: 'fill', q: 'Rechne mit dem Plan.', items: [fLen, fCost], keepOrder: true, boxW: 70 },
      { kind: 'write', q: 'Welches Angebot in deiner Umgebung möchtest du ausprobieren? Wann ist es, und wie kommst du hin?', lines: 2, own: 'Ein echtes Angebot aus der Umgebung (Verein, Bücherei, Musikschule, Jugendhaus, Bad) mit Tag oder Zeit und einem sicheren Weg dorthin (zu Fuß, mit dem Rad, mit dem Bus, mit Begleitung).' }];
  },
  wissen: 'Vereine, Büchereien, Musikschulen, Bäder, Jugendhäuser und Gruppen wie die Pfadfinder bieten Kindern aktive Freizeit an. Ein Freizeitplan (Aushang, Gemeindeblatt, Internetseite der Gemeinde) nennt Tag, Uhrzeit und Kosten. Die Kinder lesen ihn, wählen passend zu ihrer freien Zeit und planen den Weg.',
  sogeht: 'Bringen Sie den echten Freizeitplan Ihrer Gemeinde oder Programmhefte der Vereine mit. Die Kinder suchen Angebote für ihre freien Nachmittage, rechnen Dauer und Kosten und stellen der Klasse ein Angebot vor.',
  lp: `${BY34}, Lernbereich 2: Körper und Gesundheit (Freizeit aktiv gestalten).`,
};

/* ================================================================ G3-201 Woran erinnert unser Ort? (BY HSU3/4.4.3.2) */
const FORM = [
  { l: 'ein Denkmal', r: 'eine Figur oder ein großer Stein auf einem Platz, für einen Menschen oder ein Ereignis' },
  { l: 'eine Gedenktafel', r: 'ein Schild an einer Hauswand, das sagt, wer hier gewohnt hat' },
  { l: 'ein Stolperstein', r: 'eine kleine Messingplatte im Gehweg mit dem Namen eines Menschen, der von den Nationalsozialisten verfolgt wurde' },
  { l: 'ein Straßenname', r: 'das Schild an der Ecke nennt einen Menschen, ein altes Gebäude oder einen alten Beruf' },
  { l: 'ein Heimatmuseum', r: 'ein Haus zeigt alte Werkzeuge, Kleidung und Fotos aus dem Ort' },
  { l: 'ein Gedenktag', r: 'jedes Jahr am gleichen Datum erinnern sich alle gemeinsam an ein Ereignis' },
];
const STRASSE = [
  ['Beethovenstraße', 'an einen Menschen'], ['Albert-Schweitzer-Straße', 'an einen Menschen'], ['Sophie-Scholl-Weg', 'an einen Menschen'], ['Goethestraße', 'an einen Menschen'],
  ['Mühlenweg', 'an ein altes Bauwerk'], ['Am Stadttor', 'an ein altes Bauwerk'], ['Burgstraße', 'an ein altes Bauwerk'],
  ['Schmiedgasse', 'an einen alten Beruf'], ['Gerbergasse', 'an einen alten Beruf'], ['Färberstraße', 'an einen alten Beruf'], ['Köhlerweg', 'an einen alten Beruf'],
  ['Lindenallee', 'an eine Pflanze'], ['Eichenweg', 'an eine Pflanze'],
];
const STR_OPTS = ['an einen Menschen', 'an ein altes Bauwerk', 'an einen alten Beruf', 'an eine Pflanze'];
const ERIN_TF = [
  ['Ein Denkmal erinnert an eine wichtige Person oder an ein Ereignis.', true], ['Gedenktafeln hängen oft an Häusern, in denen etwas Wichtiges geschah.', true],
  ['Straßennamen werden immer ganz zufällig ausgedacht.', false], ['Stolpersteine erinnern an Menschen, die in der Zeit des Nationalsozialismus verfolgt wurden.', true],
  ['Ein Denkmal darf man bemalen, wenn es einem nicht gefällt.', false], ['Im Heimatmuseum sieht man, wie die Menschen früher im Ort lebten.', true],
  ['Erinnerungen an früher gibt es nur in großen Städten.', false], ['Einen Straßennamen kann der Gemeinderat ändern.', true],
];
TYPES.erinnerung = {
  title: 'Woran erinnert unser Ort? Denkmal, Tafel, Straßenname',
  levels(lv, rng) {
    const m = (n) => ({ kind: 'match', q: 'Was ist das? Verbinde.', pairs: FORM, n, lw: 180, rw: 440 });
    const st = (n) => {
      let s; for (;;) { s = rng.shuffle(STRASSE.slice()).slice(0, n); if (n < 2 || s[0][1] !== s[1][1]) break; }
      return { kind: 'ask', q: 'Woran erinnert der Straßenname? Kreuze an.', items: s.map(([nm, r]) => ({ q: `„${nm}“`, opts: STR_OPTS.slice(), right: r, optW: 260 })), keepOrder: true };
    };
    if (lv === 1) return [m(4), st(2)];
    if (lv === 2) return [m(3), st(1), { kind: 'tf', q: 'Richtig oder falsch? Kreuze an.', bank: ERIN_TF, n: 2 }];
    return [st(2), { kind: 'tf', q: 'Richtig oder falsch? Kreuze an.', bank: ERIN_TF, n: 2 },
      { kind: 'write', q: 'Suche in deinem Ort ein Denkmal, eine Gedenktafel oder einen Straßennamen. Woran erinnert es? Warum ist das wichtig?', lines: 3, own: 'Ein echtes Erinnerungszeichen aus dem Ort oder der Umgebung, woran es erinnert und ein Grund, warum die Erinnerung wichtig ist (damit man nicht vergisst, was geschah; um einen Menschen zu ehren).' }];
  },
  wissen: 'Orte erinnern auf viele Arten an ihre Geschichte: Denkmäler und Gedenktafeln ehren Menschen oder erinnern an Ereignisse, Straßennamen erinnern an Menschen, alte Bauwerke, Berufe oder Pflanzen, Heimatmuseen zeigen den Alltag von früher, an Gedenktagen erinnert man sich gemeinsam. Stolpersteine sind kleine Messingplatten vor Häusern, in denen Menschen wohnten, die von den Nationalsozialisten verfolgt wurden.',
  sogeht: 'Gehen Sie mit der Klasse durch den Ort und sammeln Sie Straßennamen, Gedenktafeln und Denkmäler (Foto, Notiz). Die Kinder fragen nach, woran sie erinnern (Gemeindearchiv, Heimatverein, ältere Menschen), und sprechen darüber, warum Erinnerung wichtig ist. Bei Stolpersteinen genügt in Klasse 3 eine behutsame, altersgerechte Erklärung.',
  lp: `${BY34}, Lernbereich 4: Zeit und Wandel (Erinnerung in der Region).`,
};

/* ================================================================ G3-202 T-Shirt aus der Fabrik (BY HSU3/4.6.1.4) */
const WEG = [
  'Auf großen Feldern wächst Baumwolle. Sie braucht sehr viel Wasser.',
  'In einer Spinnerei wird die Baumwolle zu Garn gesponnen.',
  'Maschinen stricken aus dem Garn Stoff.',
  'Der Stoff wird in einer Färberei gefärbt.',
  'In einer Fabrik nähen Näherinnen und Näher daraus T-Shirts.',
  'Schiffe und Lastwagen bringen die T-Shirts in unsere Geschäfte.',
];
const BRAUCHT = [
  { l: 'die Baumwolle anbauen', r: 'große Felder und sehr viel Wasser' },
  { l: 'den Stoff bunt machen', r: 'Farbe' },
  { l: 'die Maschinen laufen lassen', r: 'Strom' },
  { l: 'die T-Shirts über das Meer bringen', r: 'Treibstoff für das Schiff' },
  { l: 'die T-Shirts verpacken', r: 'Plastikfolie und Pappe' },
];
const UMWELT = [
  { de: 'T-Shirts lange tragen', right: true }, { de: 'kaputte Kleidung flicken', right: true }, { de: 'Kleidung gebraucht kaufen', right: true },
  { de: 'Kleidung mit Freunden tauschen', right: true }, { de: 'Kleidung aus Bio-Baumwolle kaufen', right: true },
  { de: 'jeden Monat neue T-Shirts kaufen', right: false }, { de: 'ein T-Shirt nach einmal Tragen wegwerfen', right: false },
  { de: 'immer nur das billigste T-Shirt kaufen', right: false }, { de: 'Kleidung, die noch passt, in den Müll werfen', right: false },
];
TYPES.tshirt = {
  title: 'Ein T-Shirt aus der Fabrik: Was braucht es?',
  levels(lv, rng) {
    // n steps that follow each other in the chain (never a gap: no yarn without spinning, no shirts without sewing)
    const o = (n) => { const s = rng.int(0, WEG.length - n); return { kind: 'order', q: 'Der Weg des T-Shirts: Was kommt zuerst? Nummeriere.', steps: WEG.slice(s, s + n) }; };
    const m = (n) => ({ kind: 'match', q: 'Was braucht dieser Schritt? Verbinde.', pairs: BRAUCHT, n, lw: 300, rw: 310 });
    const mu = { kind: 'multi', q: 'Was hilft der Umwelt? Kreuze alle an.', pool: UMWELT, nr: 3, nw: 3, cols: 2 };
    if (lv === 1) return [o(4), m(3)];
    if (lv === 2) return [o(4), mu];
    return [m(4), mu, { kind: 'write', q: 'Ein T-Shirt kostet nur 3 Euro. Was meinst du dazu? Schreibe zwei Gründe.', lines: 2, own: 'Eine eigene Meinung mit zwei Gründen, zum Beispiel: Für ein T-Shirt braucht man viel Wasser und Strom; die Näherinnen bekommen sehr wenig Lohn; billige Kleidung wird schnell weggeworfen. Auch „Für Familien mit wenig Geld ist es gut“ zählt, wenn es begründet ist.' }];
  },
  wissen: 'Ein T-Shirt aus Baumwolle entsteht in vielen Schritten und oft in vielen Ländern: Baumwolle anbauen, spinnen, stricken, färben, nähen, transportieren. Jeder Schritt braucht Rohstoffe und Energie: Für ein einziges Baumwoll-T-Shirt braucht man etwa 2.700 Liter Wasser. Wer Kleidung lange trägt, flickt, tauscht oder gebraucht kauft, schont die Umwelt.',
  sogeht: 'Die Kinder lesen die Etiketten ihrer Kleidung (Material, Herstellungsland) und zeichnen die Wege auf einer Weltkarte ein. Danach sprechen sie darüber, was sie selbst tun können.',
  lp: `${BY34}, Lernbereich 6: Technik und Kultur (Herstellung von Waren, Umgang mit Ressourcen).`,
};

/* ================================================================ G3-203 Hebel, Fliehkraft, Zahnräder (BY HSU3/4.6.1.i1) */
const PRINZIP = ['Hebel', 'Fliehkraft', 'Zahnräder'];
const GERAET = [
  { t: 'der Flaschenöffner', k: 0 }, { t: 'der Locher', k: 0 }, { t: 'der Nussknacker', k: 0 }, { t: 'die Zange', k: 0 }, { t: 'die Knoblauchpresse', k: 0 },
  { t: 'die Wäscheschleuder', k: 1 }, { t: 'die Waschmaschine beim Schleudern', k: 1 }, { t: 'das Kettenkarussell', k: 1 },
  { t: 'die Gangschaltung am Fahrrad', k: 2 }, { t: 'das Uhrwerk einer alten Wanduhr', k: 2 },
];
// [big, small] by the turns of the small wheel: 2, 3, 4, 5 or 6
const GEARS = { 2: [[24, 12], [28, 14], [30, 15]], 3: [[24, 8], [30, 10], [36, 12]], 4: [[32, 8], [36, 9], [40, 10]], 5: [[30, 6], [40, 8], [35, 7]], 6: [[36, 6], [42, 7], [48, 8]] };
const NUSS = { q: 'Warum knackt man mit dem Nussknacker eine Nuss leichter als mit der Hand?', opts: ['Die langen Griffe sind ein Hebel, so braucht man weniger Kraft.', 'Der Nussknacker ist aus Metall und darum stärker als jede Hand.', 'Im Nussknacker wird die Nuss warm und ganz weich.'], right: 'Die langen Griffe sind ein Hebel, so braucht man weniger Kraft.', optW: 560 };
const RAD = { q: 'Warum dreht sich das kleine Zahnrad schneller als das große?', opts: ['Es hat weniger Zähne, darum muss es sich öfter drehen.', 'Kleine Räder sind leichter, darum drehen sie sich von selbst schneller.', 'Das große Rad ist schwerer und bremst das kleine Rad.'], right: 'Es hat weniger Zähne, darum muss es sich öfter drehen.', optW: 560 };
const SALAT = { q: 'Warum wird der Salat in der Salatschleuder trocken?', opts: ['Beim schnellen Drehen fliegt das Wasser nach außen durch die Löcher.', 'Beim Drehen wird die Schleuder warm, und das Wasser verdampft ganz schnell.', 'Der Deckel saugt das Wasser auf wie ein Schwamm.'], right: 'Beim schnellen Drehen fliegt das Wasser nach außen durch die Löcher.', optW: 560 };
TYPES.technikhaushalt = {
  title: 'Hebel, Fliehkraft und Zahnräder im Haushalt',
  levels(lv, rng) {
    const s = (n) => ({ kind: 'sort', q: 'Was steckt im Gerät? Kreuze an.', pool: GERAET, n, cols: PRINZIP, colW: 112, cover: true });
    // the lever: three places A B C at different distances from the pivot; the easiest is the farthest
    // the copy turns the drawing (crate left, crate right) and the letter of the farthest place
    const copy = ENG.copyNo(), labs = ['A', 'B', 'C'], fi = (copy + rng.int(0, 1) * 2) % 3;
    const ds = [0.15, 0.5].sort(() => rng.int(0, 1) - 0.5); ds.splice(fi, 0, 0.92);
    const far = labs[fi];
    const lev = { kind: 'pask', q: 'Kreuze an.', items: [{ q: 'Du willst mit dem Hebel die Kiste anheben. Wo drückst du mit der wenigsten Kraft?', opts: labs.map((l) => `an der Stelle ${l}`), right: `an der Stelle ${far}`, inOrder: true, optW: 150, svg: GA.lever(labs.map((L, i) => ({ L, d: ds[i] })), 330, 140, copy % 2 === 0), svgW: 330, svgH: 140 }] };
    const ratio = [2, 3, 4, 5, 6][(copy + lv + rng.int(0, 4)) % 5], g = rng.pick(GEARS[ratio]), r = ratio;
    const gq = (k) => {
      const right = k === 'big' ? `${r}-mal` : `${g[0] * 2 / g[1]}-mal`;
      const q = k === 'big' ? 'Das große Zahnrad dreht sich einmal ganz herum. Wie oft dreht sich das kleine Zahnrad?' : 'Das große Zahnrad dreht sich zweimal ganz herum. Wie oft dreht sich das kleine Zahnrad?';
      const n = k === 'big' ? r : 2 * r;
      const opts = [...new Set([n, n + 1, Math.max(1, n - 1), n * 2])].filter((x) => x > 0).slice(0, 3).map((x) => `${x}-mal`);
      if (!opts.includes(right)) opts[0] = right;
      return { q, opts, right, optW: 90, svg: GA.gears(g[0], g[1], 300, 170), svgW: 300, svgH: 170 };
    };
    if (lv === 1) return [s(5), lev];
    const gQ = 'Lies ab, wie viele Zähne jedes Rad hat, und kreuze an.';
    if (lv === 2) return [s(4), { kind: 'pask', q: gQ, items: [gq('big')] }];
    return [{ kind: 'pask', q: gQ, items: [gq('two')] }, { kind: 'ask', q: 'Kreuze an.', items: [[SALAT, NUSS, RAD][(ENG.copyNo() + 2) % 3]] },
      { kind: 'write', q: 'Wähle ein Gerät aus deiner Küche. Wie erleichtert es die Arbeit?', lines: 2, own: 'Ein Gerät mit Hebel, Fliehkraft oder Zahnrädern und wie es hilft, zum Beispiel: „Mit dem Nussknacker brauche ich weniger Kraft, weil die Griffe lang sind.“' }];
  },
  maxGrow: 30,
  wissen: 'Ein Hebel macht schwere Arbeit leichter: Je weiter vom Drehpunkt man drückt, desto weniger Kraft braucht man (Flaschenöffner, Locher, Nussknacker, Zange). Fliehkraft drückt beim schnellen Drehen alles nach außen (Wäscheschleuder, Salatschleuder, Kettenkarussell). Zahnräder übertragen eine Drehung: Greift ein großes Rad in ein kleines, dreht sich das kleine öfter. Hat das große Rad 36 Zähne und das kleine 12, dreht sich das kleine bei einer Umdrehung des großen 3-mal.',
  sogeht: 'Stellen Sie Geräte zum Ausprobieren bereit (Nussknacker, Locher, Salatschleuder, ein Fahrrad mit Gangschaltung, einen Kurbelspitzer). Die Kinder probieren, markieren beim Zahnrad einen Zahn mit Kreide und zählen die Umdrehungen.',
  safe: 'Nüsse knacken nur Kinder ohne Nussallergie; Nussreste danach gründlich wegwischen. Finger weg von Zahnrädern und Fahrradkette; Knoblauchpresse und Zange nur unter Aufsicht.',
  lp: `${BY34}, Lernbereich 6: Technik und Kultur (Arbeitserleichterung durch technische Hilfsmittel).`,
};

/* ================================================================ G3-204 Bauanleitung (BY HSU3/4.6.2.2) */
const MODELLE = [
  { name: 'Brücke aus Papier', mat: 'zwei Blätter Papier (DIN A4), Bücher, einen Becher, Münzen', steps: [
    'Lege zwei gleich hohe Bücherstapel 15 cm auseinander.', 'Falte ein Blatt der Länge nach wie eine Ziehharmonika.', 'Lege das gefaltete Blatt über die beiden Stapel.',
    'Lege das zweite, glatte Blatt als Fahrbahn oben darauf.', 'Stelle den Becher auf die Brücke und lege Münzen hinein.'],
    wrong: ['Falte auch das zweite Blatt wie eine Ziehharmonika.', 'Lege die Bücher alle zu einem einzigen Stapel.', 'Schneide das gefaltete Blatt in der Mitte durch.'] },
  { name: 'Turm aus Zeitungspapier', mat: 'sechs Zeitungsblätter, Klebeband', steps: [
    'Rolle die sechs Zeitungsblätter fest zu Röhren.', 'Klebe jede Röhre mit einem Streifen Klebeband zu.', 'Klebe drei Röhren zu einem Dreieck zusammen.',
    'Stelle auf jede Ecke des Dreiecks eine Röhre.', 'Klebe die oberen Enden zu einer Spitze zusammen.'],
    wrong: ['Schneide jede Röhre in der Mitte durch.', 'Lege die Röhren flach nebeneinander auf den Tisch.', 'Falte die Zeitungsblätter ganz klein zusammen.'] },
  { name: 'Waage aus einem Kleiderbügel', mat: 'einen Kleiderbügel, zwei Schnüre, zwei Pappbecher, Klebeband', steps: [
    'Hänge den Kleiderbügel an einen Haken.', 'Binde an jedes Ende des Bügels eine Schnur.', 'Klebe an jede Schnur einen Pappbecher.',
    'Prüfe, ob der Bügel gerade hängt.', 'Lege in jeden Becher etwas und schau, welcher Becher tiefer hängt.'],
    wrong: ['Schneide den Haken vom Bügel ab.', 'Klebe beide Becher fest auf den Tisch.', 'Binde beide Schnüre an dasselbe Ende des Bügels.'] },
];
const GUT = [
  { de: 'Die Schritte sind nummeriert.', right: true }, { de: 'Jeder Schritt sagt genau, was man tun soll.', right: true }, { de: 'Am Anfang steht das Material.', right: true },
  { de: 'Eine Zeichnung zeigt das fertige Modell.', right: true }, { de: 'Maße stehen dabei, zum Beispiel 15 cm.', right: true },
  { de: 'Die Schritte stehen durcheinander.', right: false }, { de: 'Ein Schritt fehlt.', right: false }, { de: 'Die Anleitung erzählt vom Wetter.', right: false }, { de: 'Man muss raten, was man braucht.', right: false },
];
function missing(rng) {
  const M = rng.pick(MODELLE), gone = rng.int(1, 3); // never the first or the last step
  const shown = M.steps.filter((_, i) => i !== gone);
  const wrong = rng.shuffle(M.wrong.slice()).slice(0, 2);
  return { M, gone, text: { kind: 'text', q: 'Lies die Bauanleitung.', head: `Bauanleitung: ${M.name}`, paras: [`Du brauchst: ${M.mat}.`, ...shown.map((s, i) => `${i + 1}. ${s}`)] },
    ask: { kind: 'ask', q: 'Ein Schritt fehlt. Kreuze an.', items: [{ q: 'Welcher Schritt fehlt in der Bauanleitung?', opts: [M.steps[gone], ...wrong], right: M.steps[gone], optW: 600 }] } };
}
TYPES.bauanleitung = {
  title: 'Bauanleitung für mein Modell',
  levels(lv, rng) {
    if (lv === 1) { const M = rng.pick(MODELLE); return [{ kind: 'order', q: `Bauanleitung „${M.name}“: Was kommt zuerst? Nummeriere.`, steps: M.steps, n: 4 }, { kind: 'multi', q: 'Was hat eine gute Bauanleitung? Kreuze alle an.', pool: GUT, nr: 3, nw: 3, cols: 2 }]; }
    const x = missing(rng);
    if (lv === 2) return [x.text, x.ask, { kind: 'draw', q: 'Zeichne dein eigenes Modell. Beschrifte die Teile.', h: 130, own: 'Eine Zeichnung des eigenen Modells mit beschrifteten Teilen (Material, wichtige Maße).' }];
    // level 3 (fix 2026-12-21): the own instructions get the room; the drawing of the own model is level 2's task
    return [x.text, x.ask,
      { kind: 'write', q: 'Schreibe die Bauanleitung für dein eigenes Modell: zuerst das Material, dann nummerierte Schritte.', lines: 4, own:'Die Anleitung: Material am Anfang und mindestens drei nummerierte, genaue Schritte in der richtigen Reihenfolge; ein anderes Kind kann das Modell damit nachbauen.' }];
  },
  maxGrow: 30,
  wissen: 'Eine gute Bauanleitung nennt zuerst das Material, hat nummerierte Schritte in der richtigen Reihenfolge, sagt in jedem Schritt genau, was zu tun ist, nennt wichtige Maße und zeigt das Modell in einer Zeichnung. Ob sie gut ist, zeigt sich, wenn ein anderes Kind das Modell damit nachbaut.',
  sogeht: 'Die Kinder bauen ein Modell (Brücke, Turm, Waage), zeichnen es und schreiben die Anleitung. Dann tauschen sie die Anleitungen: Ein anderes Kind baut nach und sagt, wo die Anleitung unklar war.',
  lp: `${BY34}, Lernbereich 6: Technik und Kultur (Bauen und Konstruieren).`,
};

/* ================================================================ G3-205 Bauwerke der Region (BY HSU3/4.6.2.4 + i3) */
const LAGE = [
  { l: 'Die Eisenbahn muss über ein tiefes Tal fahren.', r: 'eine hohe Brücke mit vielen Bögen' },
  { l: 'Ein steiler, felsiger Berg ragt hoch über das Tal.', r: 'eine Burg auf dem Berg' },
  { l: 'In der Gegend gibt es viel Lehm, aber wenig Stein.', r: 'Häuser und Brücken aus Ziegeln' },
  { l: 'An der Küste finden Schiffe im Dunkeln den Weg nicht.', r: 'ein Leuchtturm' },
  { l: 'Rund um das Dorf wachsen große Wälder.', r: 'Häuser aus Holz' },
  { l: 'Ein Bach fließt schnell und hat viel Kraft.', r: 'eine Wassermühle' },
];
const BAU_TF = [
  ['Die Göltzschtalbrücke in Sachsen ist die größte Brücke der Welt aus Ziegelsteinen.', true],
  ['Die Steinerne Brücke in Regensburg führt seit über 850 Jahren über die Donau.', true],
  ['Die Müngstener Brücke in Nordrhein-Westfalen ist die höchste Eisenbahnbrücke Deutschlands.', true],
  ['Am Kölner Dom wurde vom ersten Stein bis zur Fertigstellung über 600 Jahre gebaut.', true],
  ['Die Frauenkirche in Dresden wurde nach ihrer Zerstörung im Krieg wieder aufgebaut.', true],
  ['Die Göltzschtalbrücke ist aus Holz gebaut.', false], ['Burgen baute man am liebsten unten in tiefe Täler.', false],
  ['Der Kölner Dom wurde in einem einzigen Jahr gebaut.', false], ['Die Steinerne Brücke in Regensburg wurde im letzten Jahr gebaut.', false],
];
const BURG = { q: 'Warum steht eine Burg oft auf einem Berg?', opts: ['Von oben sah man Feinde früh, und die Burg war schwer anzugreifen.', 'Auf dem Berg war es im Winter viel wärmer und gemütlicher als unten im Tal.', 'Auf dem Berg gab es mehr Wasser als im Tal.'], right: 'Von oben sah man Feinde früh, und die Burg war schwer anzugreifen.', optW: 580 };
const MUEHLE = { q: 'Warum steht eine Mühle am Bach?', opts: ['Das fließende Wasser dreht das Mühlrad und treibt die Mühle an.', 'Am Bach wächst das meiste Getreide, so ist der Weg kurz.', 'Das kalte Wasser kühlt das Mehl, damit es nicht verdirbt.'], right: 'Das fließende Wasser dreht das Mühlrad und treibt die Mühle an.', optW: 600 };
const ZIEGEL = { q: 'Warum baute man die Göltzschtalbrücke aus Ziegeln?', opts: ['In der Gegend gab es viel Lehm, aus dem man Ziegel brennen konnte.', 'Ziegel waren damals leichter als Holz zu bekommen, weil es keine Bäume gab.', 'Ziegel schwimmen und konnten über den Fluss gebracht werden.'], right: 'In der Gegend gab es viel Lehm, aus dem man Ziegel brennen konnte.', optW: 600 };
TYPES.bauwerke = {
  title: 'Bauwerke unserer Region: Natur, Technik, Kultur',
  levels(lv, rng) {
    const m = (n) => ({ kind: 'match', q: 'Welches Bauwerk passt zur Lage? Verbinde.', pairs: LAGE, n, lw: 360, rw: 250 });
    const tf = (n) => ({ kind: 'tf', q: 'Richtig oder falsch? Kreuze an.', bank: BAU_TF, n });
    if (lv === 1) return [m(4), { kind: 'ask', q: 'Kreuze an.', items: [[BURG, MUEHLE][(ENG.copyNo() + 1) % 2]] }];
    if (lv === 2) return [m(3), tf(3)];
    return [tf(3), { kind: 'ask', q: 'Kreuze an.', items: [[MUEHLE, ZIEGEL][(ENG.copyNo() + 1) % 2]] },
      { kind: 'write', q: 'Wähle ein bedeutendes Bauwerk deiner Region. Was hat die Natur damit zu tun, was die Technik?', lines: 2, own: 'Ein echtes Bauwerk der eigenen Region (Brücke, Burg, Kirche, Mühle, Turm) mit einem Zusammenhang zur Natur (Lage, Baustoff aus der Gegend) und zur Technik oder zur Bedeutung.' }];
  },
  wissen: 'Natur, Technik und Kultur hängen bei Bauwerken zusammen: Burgen stehen auf Bergen, weil man dort Feinde früh sah; Mühlen stehen an Bächen; gebaut wurde mit dem Stoff der Gegend (Holz, Sandstein, Ziegel aus Lehm). Große Bauwerke zeigen, was Menschen technisch konnten: Die Göltzschtalbrücke (1846–1851) ist die größte Ziegelsteinbrücke der Welt, die Steinerne Brücke in Regensburg (12. Jahrhundert) eine der ältesten Brücken Deutschlands, die Müngstener Brücke (107 m) die höchste Eisenbahnbrücke Deutschlands; am Kölner Dom baute man von 1248 bis 1880.',
  sogeht: 'Die Kinder sammeln Fotos bedeutender Bauwerke der eigenen Region, finden heraus, warum sie gerade dort und aus diesem Stoff gebaut wurden, und stellen sie auf einer Karte vor.',
  lp: `${BY34}, Lernbereich 6: Technik und Kultur (Bauen und Konstruieren, bedeutsame Bauten).`,
};

/* ================================================================ G3-206 Code oder Geheimschrift (NW SU.1.1.k6) */
const ABC = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const CODE_SORT = [
  { t: 'Morsezeichen', k: 0 }, { t: 'die Blindenschrift', k: 0 }, { t: 'der Strichcode auf der Milchpackung', k: 0 }, { t: 'die Zahlenschrift A = 1, B = 2', k: 0 },
  { t: 'das Winkeralphabet mit zwei Fahnen', k: 0 }, { t: 'der QR-Code auf dem Plakat', k: 0 },
  { t: 'eine Nachricht, für die man das Passwort braucht', k: 1 }, { t: 'die Caesar-Schrift, bei der nur ihr beide die Verschiebung kennt', k: 1 }, { t: 'ein Chat, den nur die Empfängerin lesen kann', k: 1 },
];
const WORDS = ['HUND', 'MAUS', 'BROT', 'NEST', 'WOLF', 'BALL', 'FISCH', 'APFEL', 'STERN', 'BLUME', 'HASE', 'ESEL', 'IGEL', 'MOND', 'REGEN'];
const num = (w) => [...w].map((c) => ABC.indexOf(c) + 1).join(' – ');
const shift = (w, k) => [...w].map((c) => ABC[(ABC.indexOf(c) + k + 26) % 26]).join('');
const SCHUTZ = [
  { de: 'Mein Passwort verrate ich nur meinen Eltern.', right: true }, { de: 'Vor einem Foto im Internet frage ich meine Eltern.', right: true },
  { de: 'In Spielen und Chats nenne ich nie meine Adresse.', right: true }, { de: 'Mein Passwort ist schwer zu erraten.', right: true },
  { de: 'Mein Passwort klebt auf einem Zettel am Bildschirm.', right: false }, { de: 'Einem fremden Spieler sage ich, wo ich wohne.', right: false },
  { de: 'Mein Passwort ist mein Vorname.', right: false }, { de: 'Fremden schicke ich Fotos von mir.', right: false },
];
const DEF = { kind: 'text', q: 'Lies.', paras: ['Codierung: Zeichen werden nach einer Regel ersetzt, die alle kennen dürfen.', 'Verschlüsselung: Nur wer den geheimen Schlüssel kennt, kann die Nachricht lesen.'] };
TYPES.codes = {
  title: 'Code oder Geheimschrift? Daten schützen',
  levels(lv, rng) {
    const w1 = rng.pick(WORDS); const w2 = rng.pick(WORDS.filter((w) => w !== w1)); const w3 = rng.pick(WORDS.filter((w) => w !== w1 && w !== w2));
    const k = rng.int(2, 4);
    const s = (n) => ({ kind: 'sort', q: 'Codierung oder Verschlüsselung? Kreuze an.', pool: CODE_SORT, n, cols: ['Codierung', 'Verschlüsselung'], colW: 150, cover: true });
    const tabA = { kind: 'text', q: 'Die Zahlenschrift: Jeder Buchstabe hat seine Nummer im Alphabet.', paras: [[0, 7], [7, 13], [13, 20], [20, 26]].map(([a, b]) => [...ABC.slice(a, b)].map((c, i) => c + ' = ' + (a + i + 1)).join('   ')) };
    const tabC = { kind: 'text', q: `Der geheime Schlüssel: Jeder Buchstabe rückt ${k} Plätze im Alphabet weiter.`, paras: ['A B C D E F G H I J K L M N O P Q R S T U V W X Y Z', `Beispiel: A wird zu ${ABC[k]}, B wird zu ${ABC[k + 1]}.`] };
    const fNum = { t: `Welches Wort ist das? ${num(w1)}`, a: w1 };
    const fDec = { t: `Entschlüssele ${shift(w2, k)}`, a: w2 };
    const fEnc = { t: `Verschlüssele ${w3}`, a: shift(w3, k) };
    if (lv === 1) return [DEF, s(3), tabA, { kind: 'fill', q: 'Lies mit der Zahlenschrift.', items: [fNum], boxW: 150 }];
    if (lv === 2) return [s(3), tabC, { kind: 'fill', q: 'Entschlüssele mit dem Schlüssel.', items: [fDec], boxW: 150 }, { kind: 'multi', q: 'So schütze ich meine Daten. Kreuze alle richtigen an.', pool: SCHUTZ, nr: 2, nw: 2, cols: 2 }];
    return [tabC, { kind: 'fill', q: 'Arbeite mit dem Schlüssel.', items: [fDec, fEnc], keepOrder: true, boxW: 150 }, { kind: 'multi', q: 'So schütze ich meine Daten. Kreuze alle richtigen an.', pool: SCHUTZ, nr: 3, nw: 3, cols: 2 }];
  },
  maxGrow: 30,
  wissen: 'Bei einer Codierung werden Zeichen nach einer Regel ersetzt, die alle kennen dürfen: Morsezeichen, Blindenschrift, Strichcodes, die Zahlenschrift A = 1. Bei einer Verschlüsselung braucht man einen geheimen Schlüssel: Bei der Caesar-Verschlüsselung rückt jeder Buchstabe um eine geheime Zahl weiter. Persönliche Daten (Name, Adresse, Fotos, Passwörter) schützt man, indem man sie nicht weitergibt und sichere Passwörter benutzt.',
  sogeht: 'Die Kinder schreiben sich Nachrichten in Zahlenschrift und in Caesar-Geheimschrift. Nur wer den Schlüssel kennt, kann die Caesar-Nachricht lesen. Danach sprechen sie darüber, welche Daten im Internet geschützt werden müssen.',
  lp: `${NW}, Bereich Demokratie und Gesellschaft; hier: Codierung und Verschlüsselung unterscheiden, eigene Daten schützen.`,
};

/* ================================================================ G3-207 Feste und Essen recherchieren (NW SU.1.3.k1) */
const RECH = [
  'Wir wählen ein Thema, zum Beispiel ein Fest aus einer anderen Kultur.',
  'Wir schreiben Fragen auf, die wir beantworten wollen.',
  'Wir suchen Antworten: Wir fragen Menschen, lesen in Büchern und suchen mit einer Kindersuchmaschine.',
  'Wir schreiben das Wichtigste in Stichworten auf.',
  'Wir gestalten ein Plakat oder Folien mit Bildern.',
  'Wir präsentieren der Klasse und beantworten Fragen.',
];
const RECH_TF = [
  ['Eine Kindersuchmaschine wie fragFINN zeigt Seiten, die für Kinder geprüft sind.', true], ['Alles, was im Internet steht, stimmt.', false],
  ['Bei einem Interview schreibt man die Antworten auf.', true], ['Bilder aus dem Internet darf man immer ohne Quelle verwenden.', false],
  ['Bei der Präsentation liest man den ganzen Text vom Blatt ab.', false], ['Am Ende nennt man, woher man die Informationen hat.', true],
  ['Kinder aus der Klasse können erzählen, wie ihre Familie feiert.', true],
];
const FOLIE = [
  { de: 'eine große Überschrift', right: true }, { de: 'wenige Stichworte', right: true }, { de: 'ein passendes Bild', right: true },
  { de: 'große, gut lesbare Schrift', right: true }, { de: 'die Quelle des Bildes', right: true },
  { de: 'ein ganzer Text aus dem Buch', right: false }, { de: 'zehn Bilder auf einer Folie', right: false }, { de: 'winzige Schrift', right: false }, { de: 'viele Schriftarten durcheinander', right: false },
];
// a research card per copy (festivals and food of the cultures of a class), read and checked true or false
const KARTE = [
  { head: 'Recherchekarte: Das Zuckerfest', text: 'Das Zuckerfest feiern Musliminnen und Muslime am Ende des Fastenmonats Ramadan. Die Familien besuchen sich, ziehen festliche Kleidung an, und die Kinder bekommen Süßigkeiten und oft kleine Geschenke.',
    tf: [['Das Zuckerfest ist am Ende des Ramadan.', true], ['Beim Zuckerfest bekommen die Kinder oft Süßigkeiten.', true], ['Beim Zuckerfest besucht man niemanden.', false], ['Das Zuckerfest feiert man am Anfang des Ramadan.', false]] },
  { head: 'Recherchekarte: Weihnachten', text: 'An Weihnachten feiern Christinnen und Christen die Geburt von Jesus. Im Advent backen viele Familien Plätzchen. Am 24. Dezember, dem Heiligabend, steht in vielen Wohnungen ein geschmückter Weihnachtsbaum.',
    tf: [['Heiligabend ist am 24. Dezember.', true], ['Im Advent backen viele Familien Plätzchen.', true], ['Weihnachten feiert man im Sommer.', false], ['Plätzchen backt man erst im Sommer.', false]] },
  { head: 'Recherchekarte: Diwali', text: 'Diwali ist das Lichterfest der Hindus. Es wird im Herbst gefeiert. Die Familien stellen viele kleine Öllampen und Kerzen auf, essen Süßigkeiten und besuchen sich.',
    tf: [['Bei Diwali stellt man viele Lichter auf.', true], ['Diwali feiert man im Herbst.', true], ['Bei Diwali löscht man alle Lichter.', false], ['Diwali ist ein Fest im Frühling.', false]] },
  { head: 'Recherchekarte: Sankt Martin', text: 'Am 11. November ziehen Kinder mit Laternen durch die Straßen und singen Lieder. Sie erinnern an Sankt Martin, der seinen Mantel mit einem frierenden Bettler teilte. In manchen Gegenden gibt es danach einen Weckmann aus Hefeteig.',
    tf: [['Sankt Martin teilte seinen Mantel mit einem Bettler.', true], ['Beim Martinsumzug tragen die Kinder Laternen.', true], ['Sankt Martin feiert man im Mai.', false], ['Der Weckmann ist aus Schokolade.', false]] },
];
// which source answers which question (one source fits each)
const QUELLEN = [
  { l: 'Wie feiert deine Mitschülerin Elif das Zuckerfest?', r: 'sie und ihre Familie befragen' },
  { l: 'Wie backt man einen Weckmann?', r: 'ein Rezept in einem Kochbuch lesen' },
  { l: 'Warum feiern Hindus das Lichterfest Diwali?', r: 'in einem Sachbuch über Religionen nachlesen' },
  { l: 'An welchem Tag ist in diesem Jahr das Zuckerfest?', r: 'in einem Kalender nachsehen' },
];
TYPES.recherche = {
  title: 'Feste und Essen: Wir recherchieren und präsentieren',
  levels(lv, rng) {
    const C = KARTE[(ENG.copyNo() - 1 + (lv - 1) * 2) % KARTE.length];
    const card = { kind: 'text', q: 'Lies die Recherchekarte.', head: C.head, paras: [C.text] };
    const ctf = (n) => ({ kind: 'tf', q: 'Was steht auf der Karte? Richtig oder falsch? Kreuze an.', bank: C.tf, n });
    const o = (n) => ({ kind: 'order', q: 'So recherchieren wir: Was kommt zuerst? Nummeriere.', steps: RECH, n });
    const q = (n) => ({ kind: 'match', q: 'Welche Quelle hilft? Verbinde jede Frage mit einer guten Quelle.', pairs: QUELLEN, n, lw: 330, rw: 290 });
    const mu = { kind: 'multi', q: 'Was gehört auf eine gute Folie oder ein gutes Plakat? Kreuze alle an.', pool: FOLIE, nr: 3, nw: 3, cols: 3 };
    if (lv === 1) return [card, ctf(2), o(4)];
    if (lv === 2) return [card, ctf(2), q(3)];
    return [card, ctf(2), mu, { kind: 'write', q: 'Deine Recherchekarte: Welches Fest oder Essen wählst du? Welche Fragen hast du? Wo suchst du Antworten?', lines: 2, own: 'Ein Fest, ein Brauch oder ein Essen aus einer Kultur des eigenen Alltags, mindestens zwei Fragen und mindestens zwei passende Quellen (Interview, Buch, Kindersuchmaschine).' }];
  },
  wissen: 'Recherchieren heißt: ein Thema wählen, Fragen stellen, Antworten in verschiedenen Quellen suchen (Menschen befragen, Sachbücher, Kindersuchmaschinen wie fragFINN oder Blinde Kuh), das Wichtigste in Stichworten notieren und die Quellen nennen. Bei der Präsentation helfen eine klare Überschrift, wenige Stichworte, große Schrift und passende Bilder. Die Recherchekarten zeigen Feste und Essen aus Kulturen, die in vielen Klassen vertreten sind: Zuckerfest, Weihnachten, Diwali, Sankt Martin.',
  sogeht: 'Die Kinder wählen in Gruppen ein Fest oder Essen aus den Kulturen ihrer Klasse und Umgebung, befragen Familien (nur freiwillig), recherchieren in Büchern und mit einer Kindersuchmaschine und präsentieren ein Plakat oder Folien. Kinder erzählen nur, was sie selbst erzählen möchten; kein Fest wird bewertet.',
  lp: `${NW}, Bereich Demokratie und Gesellschaft; hier: Feste und Essen verschiedener Kulturen recherchieren und präsentieren.`,
};

module.exports = { TYPES, FACTS: { KARTE, QUELLEN, ANGEBOT_MATCH, OFFERS, FORM, STRASSE, ERIN_TF, WEG, BRAUCHT, UMWELT, GERAET, GEARS, MODELLE, GUT, LAGE, BAU_TF, CODE_SORT, WORDS, SCHUTZ, RECH, RECH_TF, FOLIE } };
