/**
 * su-de-g6-p1.js — Batch DE-G6 (2026-12-21): the Klasse-1 and Klasse-2 Sachunterricht pages of the engine
 * types/_shared/su-de-g6.js: G1-161 Töne aus Luft, G1-162 Wetter im Jahreslauf, G2-413 Freizeitwoche, G2-414 Angepasst an
 * Wiese und Hecke, G2-415 Denkmal, Fest und Besucher, G2-416 Stolperfallen-Check, G2-417 Mein Schulerinnerungsbuch.
 * Every fact here is the one the page teaches; the gate (qa/verify-de-g6.js) holds its own copy of the facts.
 */
'use strict';
const GA = require('../../types/_shared/su-de-g6-art.js');
const ENG = require('../../types/_shared/su-de-g6.js');   // the copy number (1, 2, …) of the page being built
const TYPES = {};
const SN12 = 'Lehrplan Grundschule Sachsen, Sachunterricht Klassen 1/2';
const BY12 = 'LehrplanPLUS Bayern, Heimat- und Sachunterricht Jahrgangsstufe 1/2';

/* ================================================================ G1-161 Töne aus Luft (SN SU.1-2.4.2.3) */
const INSTR = [
  { t: 'Flöte', k: 0, f: { pic: 'music/flute' } }, { t: 'Trompete', k: 0, f: { pic: 'music/trumpet' } }, { t: 'Saxofon', k: 0, f: { pic: 'music/saxophone' } },
  { t: 'Posaune', k: 0, f: { pic: 'music/trombone' } }, { t: 'Trillerpfeife', k: 0, f: { pic: 'accessories/whistle' } },
  { t: 'Trommel', k: 1, f: { pic: 'music/drum' } }, { t: 'Gitarre', k: 1, f: { pic: 'music/guitar' } }, { t: 'Xylofon', k: 1, f: { pic: 'music/xylophone' } },
  { t: 'Becken', k: 1, f: { pic: 'music/cymbals' } },
];
const LUFT_TF = [
  ['Wenn du in eine Flöte bläst, klingt ein Ton.', true], ['Eine Trommel klingt, wenn du in sie hineinbläst.', false],
  ['Lässt du die Luft langsam aus einem Luftballon, kann er quietschen.', true], ['Ohne Luft pfeift eine Trillerpfeife nicht.', true],
  ['Ein kurzer Strohhalm pfeift tiefer als ein langer.', false], ['Eine Gitarre spielst du, indem du hineinbläst.', false],
];
/** three bottles (a little, some, much water): highest when blowing = the most water, lowest = the least */
const bottleItem = (high) => {
  const lv = [{ f: 0.2, name: 'die Flasche mit wenig Wasser' }, { f: 0.5, name: 'die Flasche mit etwas Wasser' }, { f: 0.8, name: 'die Flasche mit viel Wasser' }];
  return { q: high ? 'Du bläst über die Flaschen. Welche Flasche klingt am höchsten?' : 'Du bläst über die Flaschen. Welche Flasche klingt am tiefsten?',
    opts: lv.map((x) => ({ name: x.name, svg: GA.bottle(x.f, 52, 100), h: 100 })), right: high ? lv[2].name : lv[0].name };
};
const strawItem = (high) => {
  const lv = [{ l: 44, name: 'der kurze Strohhalm' }, { l: 66, name: 'der mittlere Strohhalm' }, { l: 88, name: 'der lange Strohhalm' }];
  return { q: high ? 'Du pustest in die Strohhalme. Welcher pfeift am höchsten?' : 'Du pustest in die Strohhalme. Welcher pfeift am tiefsten?',
    opts: lv.map((x) => ({ name: x.name, svg: GA.straw(x.l, 36, 100), h: 100 })), right: high ? lv[0].name : lv[2].name };
};
TYPES.luft = {
  title: 'Töne aus Luft: blasen, pfeifen, quietschen',
  levels(lv, rng) {
    const sortQ = 'Wie entsteht der Ton? Kreuze an.';
    const cols = ['mit Luft', 'schlagen, zupfen'];
    const fp = (items) => ({ kind: 'figpick', q: 'Probiere aus und kreuze an.', items, inline: true, qw: 250 });
    const hi = rng.int(0, 1) === 1;
    // every copy sorts the guitar (plucked) and has at most 3 of 5 (2 of 4) that sound with air: guessing "mit Luft" never pays
    const pick = (n) => { const air = rng.shuffle(INSTR.filter((x) => x.k === 0)), hit = rng.shuffle(INSTR.filter((x) => x.k === 1 && x.t !== 'Gitarre')); const nAir = n === 5 ? rng.int(2, 3) : 2; return [INSTR.find((x) => x.t === 'Gitarre'), ...air.slice(0, nAir), ...hit.slice(0, n - 1 - nAir)]; };
    if (lv === 1) return [{ kind: 'psort', q: sortQ, pool: pick(5), n: 5, cols, colW: 150, fig: 50 }, fp([bottleItem(ENG.copyNo() % 2 === 1)])];
    if (lv === 2) return [{ kind: 'psort', q: sortQ, pool: pick(4), n: 4, cols, colW: 150, fig: 48 }, fp([bottleItem(hi), strawItem(!hi)])];
    return [fp([bottleItem(hi), strawItem(hi)]), { kind: 'tf', q: 'Richtig oder falsch? Kreuze an.', bank: LUFT_TF, n: 3 },
      { kind: 'draw', q: 'Male ein Instrument, das mit Luft klingt.', h: 110, own: 'Jedes Instrument, das mit Luft klingt, zählt: Flöte, Trompete, Mundharmonika, Trillerpfeife, Flasche zum Pusten, Strohhalmflöte, Kamm mit Papier.' }];
  },
  maxGrow: 30,
  wissen: 'Bewegte Luft kann Töne machen: In einer Flöte, einer Trompete oder einer Trillerpfeife bläst man Luft hinein, die Luft schwingt und es klingt. Bläst man über Flaschen, klingt die Flasche mit viel Wasser (wenig Luft darin) am höchsten, die Flasche mit wenig Wasser (viel Luft) am tiefsten. Bei Strohhalmflöten pfeift der kurze Strohhalm am höchsten. Trommel, Gitarre, Xylofon und Becken klingen ohne Blasen: Man schlägt oder zupft sie.',
  sogeht: 'Stellen Sie drei gleiche Glasflaschen mit verschieden viel Wasser auf (Wasser anfärben). Die Kinder pusten über den Flaschenhals und hören: viel Wasser, hoher Ton. Für die Strohhalmflöte das Ende eines Strohhalms spitz zuschneiden, flach drücken und kräftig hineinpusten; zum Vergleich kürzen.',
  safe: 'Jedes Kind bläst nur in seinen eigenen Strohhalm und über seine eigene Flasche. Glasflaschen stehen fest auf dem Tisch; zerbrochenes Glas räumt nur die Lehrkraft weg.',
  lp: `${SN12}, Lernbereich 4: Begegnung mit Phänomenen der unbelebten Natur (Eigenschaften der Luft).`,
};

/* ================================================================ G1-162 Wetter im Jahreslauf (SN SU.1-2.4.3.1) */
const SEASONS = ['Frühling', 'Sommer', 'Herbst', 'Winter'];
const WETTER_SORT = [
  { t: 'Es wird wärmer. Der Schnee schmilzt.', k: 0 }, { t: 'Sonne und Regen wechseln oft. Die ersten Blumen blühen.', k: 0 },
  { t: 'Es ist heiß. Wir gehen ins Freibad.', k: 1 }, { t: 'Nach einem heißen Tag gibt es ein Gewitter.', k: 1 },
  { t: 'Der Wind weht bunte Blätter von den Bäumen.', k: 2 }, { t: 'Es ist kühl und neblig. Die Blätter werden bunt.', k: 2 },
  { t: 'Es schneit. Wir bauen einen Schneemann.', k: 3 }, { t: 'Es ist sehr kalt. Die Pfützen sind gefroren.', k: 3 },
];
const WPIC = { sonne: 'weather/sunny', regen: 'weather/rainy', wolken: 'weather/cloudy', schnee: 'weather/snowflake' };
const WNAME = { sonne: 'Sonnentage', regen: 'Regentage', wolken: 'Wolkentage', schnee: 'Schneetage' };
/** the class weather calendar: six days a season, typical weather (snow only in winter, the most sun in summer) */
function calendar(rng) {
  const r = (a, b) => rng.int(a, b);
  const make = (c) => { const d = []; for (const [k, n] of Object.entries(c)) for (let i = 0; i < n; i++) d.push(k); return rng.shuffle(d); };
  const w = { schnee: r(2, 4) }; w.sonne = r(0, 1); w.wolken = 6 - w.schnee - w.sonne;
  const f = { regen: r(1, 3), sonne: 2 }; f.wolken = 6 - f.regen - f.sonne;
  const s = { sonne: r(4, 5) }; s.regen = r(0, 6 - s.sonne); s.wolken = 6 - s.sonne - s.regen;
  const h = { regen: r(2, 4), sonne: r(0, 1) }; h.wolken = 6 - h.regen - h.sonne;
  return { Frühling: make(f), Sommer: make(s), Herbst: make(h), Winter: make(w) };
}
const count = (row, k) => row.filter((x) => x === k).length;
TYPES.jahreswetter = {
  title: 'Wetter im Jahreslauf',
  levels(lv, rng) {
    const cal = calendar(rng);
    const show = { kind: 'custom', q: 'Unser Wetterkalender: sechs Tage in jeder Jahreszeit', make: () => {
      const rows = SEASONS.map((s) => `<div data-g6-cal="${s}|${cal[s].join(',')}" style="display:flex;align-items:center;gap:6px;height:54px"><div class="s1-word" data-dk-box style="width:96px;font-size:17px">${s}</div>${cal[s].map((k) => `<div data-dk-box style="line-height:0"><img class="ws-icon" src="${require('../../image-cache/resolve.js').fileUri(...WPIC[k].split('/'))}" alt="" data-c3-pic="${WPIC[k]}" data-g6-w="${k}" style="width:48px;height:48px;display:block;object-fit:contain"></div>`).join('')}</div>`).join('');
      return { html: `<div class="l2-card" data-dk-box style="width:675px;box-sizing:border-box;padding:6px 14px;display:flex;flex-direction:column;gap:2px;height:${4 * 54 + 6 * 2 + 12}px">${rows}</div>`, h: 4 * 54 + 24 };
    } };
    // counting questions about a season that has the weather (counting never asks for 0)
    const cq = [];
    for (const s of SEASONS) for (const k of ['sonne', 'regen', 'schnee']) if (count(cal[s], k) > 0 && !(k === 'schnee' && s !== 'Winter')) cq.push({ t: `Wie viele ${WNAME[k]} gab es im ${s}?`, a: String(count(cal[s], k)) });
    const counts = rng.shuffle(cq);
    // which season had the most …: asked only where one season has the most, the question turns with the copy
    const most = (k) => { const c = SEASONS.map((s) => count(cal[s], k)), mx = Math.max(...c); return c.filter((x) => x === mx).length === 1 ? SEASONS[c.indexOf(mx)] : null; };
    // a fixed round of four questions: copy 1 starts at the sun, copy 2 at the rain, …; a question whose answer is not one season passes to the next
    const WQ = [{ q: 'Wann hat es geschneit?', right: 'Winter' }, { q: 'Wann schien die Sonne am meisten?', right: most('sonne') }, { q: 'Wann gab es die meisten Regentage?', right: most('regen') }, { q: 'Wann gab es die meisten Wolkentage?', right: most('wolken') }]
      .map((x) => Object.assign(x, { opts: SEASONS.slice(), optW: 110 }));
    const wq = (off) => { for (let i = 0; i < 4; i++) { const x = WQ[(ENG.copyNo() + off + i) % 4]; if (x.right) return x; } return WQ[0]; };
    const winter = ENG.copyNo() % 2 === 1;   // copy 1 asks for winter, copy 2 for summer, …
    const th = { kind: 'figpick', q: 'Kreuze an.', inline: true, qw: 260, items: [{ q: winter ? 'Welches Thermometer passt zum Winter?' : 'Welches Thermometer passt zum Sommer?',
      opts: [{ name: 'das Thermometer mit der kurzen roten Säule', svg: GA.thermo(0.12, 40, 100), h: 100 }, { name: 'das Thermometer mit der langen roten Säule', svg: GA.thermo(0.88, 40, 100), h: 100 }],
      right: winter ? 'das Thermometer mit der kurzen roten Säule' : 'das Thermometer mit der langen roten Säule' }] };
    const sortP = (n) => ({ kind: 'sort', q: 'Welche Jahreszeit ist das? Kreuze an.', pool: WETTER_SORT, n, cols: SEASONS, colW: 92, cover: true });
    if (lv === 1) return [sortP(4), show, { kind: 'fill', q: 'Zähle im Wetterkalender.', items: counts.slice(0, 1), keepOrder: true, boxW: 70 }];
    // level 3 compares two seasons: how many more days of one weather (never 0, the bigger season first)
    const cmp = [];
    for (const k of ['sonne', 'regen', 'wolken']) for (const a of SEASONS) for (const b of SEASONS) if (a !== b && count(cal[a], k) > count(cal[b], k)) cmp.push({ t: `Wie viele ${WNAME[k]} gab es im ${a} mehr als im ${b}?`, a: String(count(cal[a], k) - count(cal[b], k)), k });
    const c1 = rng.pick(cmp), c2 = rng.pick(cmp.filter((x) => x.k !== c1.k)) || rng.pick(cmp.filter((x) => x !== c1));
    if (lv === 2) return [show, { kind: 'fill', q: 'Zähle im Wetterkalender.', items: counts.slice(0, 1), keepOrder: true, boxW: 70 }, { kind: 'pask', q: 'Lies im Wetterkalender und kreuze an.', items: [wq(0)] }, th];
    return [show, { kind: 'pask', q: 'Lies im Wetterkalender und kreuze an.', items: [wq(1)] }, { kind: 'fill', q: 'Vergleiche zwei Jahreszeiten.', items: [c1, c2], keepOrder: true, boxW: 70 },
      { kind: 'draw', q: 'Male das Wetter in deiner Lieblingsjahreszeit.', h: 110, own: 'Ein Bild mit Wetter, das zur gewählten Jahreszeit passt (zum Beispiel Schnee im Winter, Sonne und Hitze im Sommer, bunte Blätter und Wind im Herbst).' }];
  },
  maxGrow: 30,
  wissen: 'In Deutschland hat jede Jahreszeit typisches Wetter: Im Frühling wird es wärmer, Sonne und Regen wechseln sich oft ab. Im Sommer ist es warm bis heiß, die Tage sind lang, nach heißen Tagen gibt es oft Gewitter. Im Herbst wird es kühler, es ist oft windig, neblig und regnerisch. Im Winter ist es kalt, es kann schneien und frieren. Ein Wetterkalender hält fest, wie das Wetter an einzelnen Tagen war.',
  sogeht: 'Führen Sie in der Klasse übers Jahr einen Wetterkalender mit Bildsymbolen (eine Woche je Jahreszeit). Die Kinder zählen danach, wie oft die Sonne schien, wie oft es regnete und schneite, und vergleichen die Jahreszeiten.',
  lp: `${SN12}, Lernbereich 4: Begegnung mit Phänomenen der unbelebten Natur (Wettererscheinungen).`,
};

/* ================================================================ G2-413 Meine Freizeitwoche (BY HSU1/2.2.2.4) */
const KINDS = ['Bildschirm', 'Bewegung', 'Ruhig spielen'];
const FREI = [
  { t: 'Fernsehen', k: 0 }, { t: 'Ein Spiel auf dem Tablet spielen', k: 0 }, { t: 'Videos am Handy anschauen', k: 0 }, { t: 'Am Computer spielen', k: 0 },
  { t: 'Fahrrad fahren', k: 1 }, { t: 'Schwimmen gehen', k: 1 }, { t: 'Fußball spielen', k: 1 }, { t: 'Seilspringen', k: 1 }, { t: 'Auf Bäume klettern', k: 1 },
  { t: 'Ein Buch lesen', k: 2 }, { t: 'Ein Bild malen', k: 2 }, { t: 'Mit Bausteinen bauen', k: 2 }, { t: 'Ein Puzzle legen', k: 2 }, { t: 'Basteln', k: 2 },
];
const DAYS = ['Montag', 'Dienstag', 'Mittwoch', 'Donnerstag', 'Freitag'];
const MISS = { 1: 'Bewegung', 2: 'Ruhig spielen' };
const TIP = { 0: 'Noch einen Nachmittag am Tablet spielen.', 1: 'An einem Nachmittag Fahrrad fahren oder schwimmen gehen.', 2: 'An einem Nachmittag ein Buch lesen oder etwas basteln.' };
const NAMES = ['Tim', 'Ella', 'Jonas', 'Mia', 'Paul', 'Lina'];
TYPES.freizeit = {
  title: 'Meine Freizeitwoche: Was mache ich am Nachmittag?',
  levels(lv, rng) {
    // what is missing turns with the copy and the level: level 2 copy 1 movement, copy 2 quiet play; level 3 the other way
    const who = rng.pick(NAMES), miss = ((ENG.copyNo() + lv + 1) % 2) + 1, other = 3 - miss;
    // the week: screen on 2-3 afternoons, the other present kind on the rest; the missing kind on none
    let week;
    for (;;) { const nS = rng.int(2, 3); const ks = rng.shuffle([...Array(nS).fill(0), ...Array(5 - nS).fill(other)]); if (ks.every((k, i) => !i || k !== ks[i - 1]) || rng.int(0, 3) === 0) { week = ks; break; } }
    const acts = week.map((k) => rng.pick(FREI.filter((x) => x.k === k)).t);
    const tbl = { kind: 'table', q: `${who}s Woche: Das hat ${who} am Nachmittag gemacht.`, head: ['Tag', 'Am Nachmittag'], rows: DAYS.map((d, i) => [d, acts[i]]), rowH: lv === 3 ? 32 : 34 };
    const nScreen = week.filter((k) => k === 0).length, nOther = 5 - nScreen;
    const cnt = rng.int(0, 1) ? { t: `An wie vielen Nachmittagen war ${who} am Bildschirm?`, a: String(nScreen) } : { t: `An wie vielen Nachmittagen hat ${who} ${other === 1 ? 'sich bewegt' : 'ruhig gespielt (gelesen, gemalt, gebaut, gebastelt oder gepuzzelt)'}?`, a: String(nOther) };
    const missQ = { q: `Was fehlt in ${who}s Woche?`, opts: ['Bewegung', 'Zeit am Bildschirm', MISS[2]], right: MISS[miss], optW: 200 };
    const tipQ = { q: `Welcher Tipp macht ${who}s Woche abwechslungsreicher?`, opts: [TIP[0], TIP[1], TIP[2]], right: TIP[miss], optW: 560 };
    const sortP = (n) => ({ kind: 'sort', q: 'Was ist das für eine Freizeit? Kreuze an.', pool: FREI, n, cols: KINDS, colW: 112, cover: true });
    if (lv === 1) return [sortP(4), tbl, { kind: 'fill', q: 'Zähle in der Tabelle.', items: [cnt], boxW: 70 }];
    if (lv === 2) return [tbl, { kind: 'fill', q: 'Zähle in der Tabelle.', items: [cnt], boxW: 70 }, { kind: 'pask', q: 'Lies die Tabelle und kreuze an.', items: [missQ, tipQ], keepOrder: true }];
    return [tbl, { kind: 'pask', q: 'Lies die Tabelle und kreuze an.', items: [missQ, tipQ], keepOrder: true },
      { kind: 'write', q: 'Was machst du gern am Nachmittag? Was probierst du nächste Woche Neues aus?', lines: 2, own: 'Eigene Nachmittage aus mindestens zwei Bereichen (Bildschirm, Bewegung, ruhig spielen) und ein Vorschlag für etwas Neues oder Abwechslung, zum Beispiel: „Ich fahre am Dienstag Rad statt fernzusehen.“' }];
  },
  wissen: 'Abwechslungsreiche Freizeit verbindet Bewegung (nach den Nationalen Empfehlungen für Bewegung sollen sich Grundschulkinder mindestens 90 Minuten am Tag bewegen), ruhiges Spiel (lesen, malen, bauen, basteln, puzzeln) und begrenzte Zeit am Bildschirm. Die Kinder bewerten nicht einzelne Tätigkeiten als gut oder schlecht, sondern schauen, ob die Woche gemischt ist.',
  sogeht: 'Die Kinder führen eine Woche lang ein Freizeit-Tagebuch (ein Kreuz je Nachmittag), werten es aus und planen eine abwechslungsreichere Woche. Sprechen Sie die Tagebücher nur freiwillig in der Klasse an.',
  lp: `${BY12}, Lernbereich 2: Körper und Gesundheit (Gefühle und Wohlbefinden).`,
};

/* ================================================================ G2-414 Angepasst an Wiese und Hecke (BY HSU1/2.3.1.3) */
// [name, feature, how it helps, picture, group of look-alike helps]
const ANP = [
  ['Igel', 'viele spitze Stacheln', 'Bei Gefahr rollt sich das Tier zur Kugel, die Stacheln schützen es.', 'forest creatures/hedgehog', 'schutz'],
  ['Maulwurf', 'breite Hände wie Schaufeln', 'Damit gräbt das Tier Gänge unter der Wiese.', null, 'erde'],
  ['Regenwurm', 'ein glatter, schleimiger Körper ohne Beine', 'Damit rutscht das Tier leicht durch die Erde.', 'forest creatures/earthworm', 'erde'],
  ['Biene', 'Haare und Körbchen an den Hinterbeinen', 'Darin sammelt das Tier den Blütenstaub.', 'forest creatures/bee', 'bluete'],
  ['Schmetterling', 'ein langer Rollrüssel', 'Damit saugt das Tier Nektar tief aus den Blüten.', 'forest creatures/butterfly', 'bluete'],
  ['Grashüpfer', 'lange, kräftige Hinterbeine', 'Damit springt das Tier weit weg, wenn ein Feind kommt.', 'forest creatures/grasshopper', 'flucht'],
  ['Schnecke', 'ein Haus auf dem Rücken', 'Bei Trockenheit und Gefahr zieht sich das Tier hinein.', 'forest creatures/snail', 'schutz'],
  ['Heckenrose', 'spitze Stacheln an den Zweigen', 'Tiere fressen die Zweige der Pflanze darum nicht so leicht.', null, 'schutz'],
  ['Löwenzahn', 'Samen mit kleinen Schirmchen', 'Der Wind trägt die Samen der Pflanze weit über die Wiese.', null, 'samen'],
  ['Klette', 'Früchte mit kleinen Haken', 'Die Früchte bleiben im Fell der Tiere hängen, so kommt die Pflanze weiter.', null, 'samen'],
  ['Efeu', 'kleine Haftwurzeln am Stängel', 'Damit klettert die Pflanze an Bäumen und Mauern zum Licht hinauf.', null, 'klettern'],
];
const PLANTS_ANP = new Set(['Heckenrose', 'Löwenzahn', 'Klette', 'Efeu']);
const helpItem = (rng, x) => {
  const plant = (y) => PLANTS_ANP.has(y[0]);
  const same = rng.shuffle(ANP.filter((y) => y[4] !== x[4] && plant(y) === plant(x))), rest = rng.shuffle(ANP.filter((y) => y[4] !== x[4] && plant(y) !== plant(x)));
  const wr = same.concat(rest).slice(0, 2).map((y) => y[2]);
  const q = `${x[0]}: ${x[1]}. Wozu hilft das?`;
  return Object.assign({ q, opts: [x[2], ...wr], right: x[2], optW: 520 }, x[3] ? { pic: x[3], picS: 72 } : {});
};
TYPES.angepasst = {
  title: 'Angepasst: Tiere und Pflanzen in Wiese und Hecke',
  levels(lv, rng) {
    const m = (n) => ({ kind: 'match', q: 'Was hilft ihm, dort zu leben? Verbinde.', pairs: ANP.map((x) => ({ l: x[0], r: x[1] })), n, lw: 190, rw: 420 });
    if (lv === 1) return [m(5), { kind: 'draw', q: 'Male ein Tier aus Wiese oder Hecke und das, was ihm hilft.', h: 240, own: 'Ein Tier aus Wiese oder Hecke mit dem Körperteil, das ihm hilft (Stacheln, Grabhände, Sprungbeine, Rüssel, Haus).' }];
    if (lv === 2) { const s = rng.shuffle(ANP.filter((x) => x[3])).slice(0, 2); return [m(4), { kind: 'pask', q: 'Wozu hilft das? Kreuze an.', items: s.map((x) => helpItem(rng, x)), keepOrder: true }]; }
    const s = rng.shuffle(ANP.filter((x) => x[3])).slice(0, 1).concat(rng.shuffle(ANP.filter((x) => !x[3])).slice(0, 1));
    return [{ kind: 'pask', q: 'Wozu hilft das? Kreuze an.', items: rng.shuffle(s).map((x) => helpItem(rng, x)), keepOrder: true },
      { kind: 'write', q: 'Wähle ein Tier oder eine Pflanze aus Wiese oder Hecke. Wie hilft ihm sein Körper dort?', lines: 2, own: 'Ein heimisches Tier oder eine Pflanze, ein Körpermerkmal und wozu es dort hilft, zum Beispiel: „Der Igel hat Stacheln. Sie schützen ihn vor dem Fuchs.“' }];
  },
  wissen: 'Tiere und Pflanzen haben Körpermerkmale, mit denen sie in ihrem Lebensraum gut zurechtkommen: Der Maulwurf gräbt mit Schaufelhänden, der Regenwurm rutscht mit seinem glatten Körper durch die Erde, Biene und Schmetterling holen sich Pollen und Nektar aus den Blüten, der Grashüpfer flieht mit Sprungbeinen. Pflanzen schützen sich mit Stacheln (Heckenrose), klettern mit Haftwurzeln zum Licht (Efeu) oder verbreiten ihre Samen mit dem Wind (Löwenzahn) und mit Tieren (Klette).',
  sogeht: 'Gehen Sie mit der Klasse an eine Wiese oder Hecke. Die Kinder suchen Tiere und Pflanzen (nur beobachten, Tiere zurücksetzen), schauen ein Merkmal mit der Lupe an und sagen, wozu es hilft.',
  safe: 'Draußen bleiben die Kinder in Sichtweite. Tiere nur kurz in Becherlupen beobachten und an ihren Platz zurücksetzen; nichts in den Mund nehmen; danach Hände waschen.',
  lp: `${BY12}, Lernbereich 3: Natur und Umwelt.`,
};

/* ================================================================ G2-415 Denkmal, Fest und Besucher (BY HSU1/2.4.1.i3) */
const ERBE = [
  { t: 'eine alte Burg auf dem Berg', k: 0 }, { t: 'ein Stadttor aus dem Mittelalter', k: 0 }, { t: 'eine alte Wassermühle', k: 0 }, { t: 'eine alte Kirche mit hohem Turm', k: 0 },
  { t: 'ein Ritterfest mit Kostümen wie früher', k: 1 }, { t: 'ein Umzug in alten Gewändern', k: 1 }, { t: 'ein Mittelaltermarkt mit Gauklern in alten Kostümen', k: 1 },
  { t: 'Der Ort feiert seinen 800. Geburtstag.', k: 3 }, { t: 'Der Sportverein wird 100 Jahre alt.', k: 3 }, { t: 'Die Schule feiert ihr 50-jähriges Bestehen.', k: 3 },
  { t: 'Jedes Jahr erinnert der Ort an das große Hochwasser.', k: 4 }, { t: 'Jedes Jahr denkt der Ort an den großen Stadtbrand.', k: 4 },
  { t: 'Im Museum zeigen sie alte Spielsachen.', k: 2 }, { t: 'Im Rathaus hängen Fotos von früher.', k: 2 }, { t: 'Eine Schau zeigt, wie die Menschen früher gewohnt haben.', k: 2 },
];
const TOUR_TF = [
  ['Viele Besucher kommen, um eine alte Burg anzuschauen.', true], ['Besucher geben im Ort Geld aus, zum Beispiel im Café oder im Hotel.', true],
  ['Wegen der Besucher haben manche Menschen im Ort Arbeit, zum Beispiel als Stadtführerin.', true], ['Ein Baudenkmal darf man einfach abreißen, weil es alt ist.', false],
  ['Touristen sind Menschen, die immer im Ort wohnen.', false], 
  ['Zu einem historischen Fest kommen nie Gäste von außerhalb.', false],
];
const WARUM = [
  { q: 'Warum kommen Besucher zum Ritterfest?', opts: ['Sie wollen sehen, wie die Menschen früher lebten.', 'Sie wollen im Ort einkaufen, weil dort alles billiger ist als in der Stadt.', 'Sie müssen im Ort zum Arzt gehen, weil sie krank sind.'], right: 'Sie wollen sehen, wie die Menschen früher lebten.', optW: 520 },
  { q: 'Warum kommen Besucher zur alten Burg?', opts: ['Sie wollen sehen, wie man früher in einer Burg lebte.', 'Sie wohnen in der Burg und kommen jeden Abend nach Hause.', 'Sie wollen im Ort ein neues Auto für die Familie kaufen.'], right: 'Sie wollen sehen, wie man früher in einer Burg lebte.', optW: 560 },
  { q: 'Warum ist die alte Burg für den Ort wichtig?', opts: ['Sie zeigt die Geschichte des Ortes und lockt Besucher an.', 'Sie wurde erst im letzten Jahr ganz neu aus Beton gebaut.', 'In ihr wohnt heute der Bürgermeister mit seiner Familie.'], right: 'Sie zeigt die Geschichte des Ortes und lockt Besucher an.', optW: 520 },
];
// the columns of the sort: level 1 three, level 2 with the jubilee, level 3 jubilee and day of remembrance
const ERBE_COLS = ['Baudenkmal', 'Fest wie früher', 'Ausstellung', 'Jubiläum', 'Gedenktag'];
const ERBE_LV = { 1: [0, 1, 2], 2: [0, 1, 2, 3], 3: [0, 1, 3, 4] };
TYPES.besucher = {
  title: 'Denkmal, Fest und Jubiläum: Warum kommen Besucher?',
  levels(lv, rng) {
    const ks = ERBE_LV[lv];
    const s = (n) => ({ kind: 'sort', q: 'Was ist das? Kreuze an.', pool: ERBE.filter((x) => ks.includes(x.k)).map((x) => ({ t: x.t, k: ks.indexOf(x.k) })), n, cols: ks.map((k) => ERBE_COLS[k]), colW: lv === 1 ? 128 : 96, cover: true });
    const tf = (n) => ({ kind: 'tf', q: 'Richtig oder falsch? Kreuze an.', bank: TOUR_TF, n });
    if (lv === 1) return [s(4), tf(2)];
    if (lv === 2) return [s(4), { kind: 'pask', q: 'Warum kommen Besucher? Kreuze an.', items: [WARUM[(ENG.copyNo() - 1) % WARUM.length]] }];
    return [s(4), tf(2), { kind: 'write', q: 'Welches Denkmal, Fest oder Jubiläum gibt es in deinem Ort? Warum kommen Besucher?', lines: 2, own: 'Ein echtes Baudenkmal, Fest, Jubiläum, ein Gedenktag oder eine Ausstellung des eigenen Ortes oder der Umgebung und ein Grund, warum Besucher kommen (Geschichte erleben, etwas Schönes sehen, feiern). Gibt es im Ort nichts davon, zählt eines aus der Umgebung.' }];
  },
  wissen: 'Ein Baudenkmal ist ein altes Bauwerk, das geschützt wird, weil es von der Geschichte erzählt (Burg, Stadttor, Mühle, Kirche). Historische Feste spielen nach, wie früher gefeiert wurde; Jubiläen feiern einen runden Geburtstag (eines Ortes, eines Vereins); Gedenktage erinnern an ein Ereignis; Ausstellungen zeigen Dinge von früher. All das lockt Besucher an: Sie übernachten, essen, kaufen ein, und Menschen im Ort haben dadurch Arbeit (Tourismus).',
  sogeht: 'Sammeln Sie mit der Klasse, was es im eigenen Ort oder in der Umgebung gibt (Prospekt der Gemeinde, Internetseite, Fotos). Die Kinder überlegen, wer dorthin kommt und was die Besucher im Ort brauchen.',
  lp: `${BY12}, Lernbereich 4: Zeit und Wandel.`,
};

/* ================================================================ G2-416 Stolperfallen-Check (SN SU.1-2.2.5.2) */
const FALLE = [
  { l: 'Ein Springseil liegt quer über dem Weg.', r: 'aufrollen und ins Regal legen' },
  { l: 'Auf den Fliesen ist eine Wasserpfütze.', r: 'sofort aufwischen' },
  { l: 'Eine Schublade steht weit offen.', r: 'zuschieben' },
  { l: 'Spielzeug liegt auf der Treppe.', r: 'in die Kiste räumen' },
  { l: 'Der Schulranzen liegt mitten in der Tür.', r: 'an den Haken hängen' },
  { l: 'Ein Stuhl steht mitten im Gang.', r: 'an den Tisch schieben' },
  { l: 'Eine offene Schere liegt auf dem Boden.', r: 'schließen und in die Federtasche legen' },
];
const QUELLE = [
  { de: 'ein nasser Fleck auf den Fliesen', right: true }, { de: 'ein Teppich mit hochstehender Ecke', right: true }, { de: 'ein Ball auf der Treppe', right: true },
  { de: 'ein Kabel quer im Flur', right: true }, { de: 'ein Messer an der Tischkante', right: true },
  { de: 'die Jacke an der Garderobe', right: false }, { de: 'die Stifte in der Federtasche', right: false }, { de: 'eine freie, helle Treppe', right: false },
  { de: 'der Stuhl am Tisch', right: false }, { de: 'die Schuhe im Schuhregal', right: false },
];
const WER = [
  { t: 'Spielzeug liegt auf der Treppe.', k: 0 }, { t: 'Mein Ranzen liegt im Weg.', k: 0 }, { t: 'Ein Stuhl steht im Gang.', k: 0 }, { t: 'Eine Schublade steht offen.', k: 0 }, { t: 'Meine Jacke liegt auf dem Boden.', k: 0 },
  { t: 'Ein Glas ist zerbrochen, Scherben liegen am Boden.', k: 1 }, { t: 'Eine Steckdose ist kaputt.', k: 1 }, { t: 'Ein Kabel liegt quer über dem Weg.', k: 1 }, { t: 'Eine Fliese im Flur wackelt.', k: 1 }, { t: 'Die Lampe im Treppenhaus ist kaputt.', k: 1 }, { t: 'Ein hohes Regal wackelt.', k: 1 },
];
TYPES.stolperfallen = {
  title: 'Stolperfallen-Check: Unfallquellen beseitigen',
  levels(lv) {
    const m = (n) => ({ kind: 'match', q: 'Was tust du? Verbinde.', pairs: FALLE, n, lw: 330, rw: 290 });
    const mu = (nr, nw) => ({ kind: 'multi', q: 'Was ist eine Unfallquelle? Kreuze alle an.', pool: QUELLE, nr, nw, cols: 2 });
    const w = (n) => ({ kind: 'sort', q: 'Wer beseitigt das? Kreuze an.', pool: WER, n, cols: ['Das mache ich.', 'Ich hole einen Erwachsenen.'], colW: 168, cover: true });
    if (lv === 1) return [m(4), mu(3, 3)];
    if (lv === 2) return [m(4), w(4)];
    return [mu(2, 2), w(4), { kind: 'write', q: 'Mache einen Stolperfallen-Check bei dir zu Hause. Was hast du gefunden? Was hast du getan?', lines: 2, own: 'Eine echte Unfallquelle aus der eigenen Wohnung und was das Kind getan hat (selbst weggeräumt oder einen Erwachsenen geholt), zum Beispiel: „Auf der Treppe lag mein Auto. Ich habe es in die Kiste geräumt.“' }];
  },
  wissen: 'Unfallquellen im Klassenzimmer und zu Hause sind vor allem Stolperfallen (Kabel, Spielzeug, Taschen, Teppichecken), Rutschgefahr (nasse Böden) und Dinge, an denen man sich stößt oder schneidet (offene Schubladen, Messer, Scheren). Vieles beseitigen Kinder selbst (wegräumen, zuschieben, aufhängen); Scherben, kaputte Steckdosen, lockere Fliesen und wackelnde Regale melden sie Erwachsenen.',
  sogeht: 'Machen Sie mit der Klasse einen Rundgang durch Klassenzimmer und Flur: Die Kinder suchen Stolperfallen und beseitigen, was sie selbst beseitigen dürfen. Danach der Check zu Hause.',
  safe: 'Scherben, Strom und Messer fassen die Kinder nicht an: Sie holen einen Erwachsenen.',
  lp: `${SN12}, Lernbereich 2: Mein Körper und meine Gesundheit (Unfälle vermeiden).`,
};

/* ================================================================ G2-417 Mein Schulerinnerungsbuch (SN SU.1-2.6.1.1, .2, .3) */
// Lenas memories: [text, months after the school start in August of year Y] (the gate orders them by the printed date)
const MEM = [
  ['Erster Schultag mit großer Schultüte', 0, 24], ['Meinen Namen allein geschrieben', 2, 7], ['Mit Laternen zu Sankt Martin gegangen', 3, 11],
  ['In der Klasse Bohnen gepflanzt', 9, 6], ['Mein erstes Zeugnis bekommen', 11, 4], ['Klassenausflug in den Zoo', 13, 18],
  ['Mein erstes Buch allein gelesen', 15, 9], ['Theaterstück für die Eltern gespielt', 22, 14],
];
const MONTH = ['Januar', 'Februar', 'März', 'April', 'Mai', 'Juni', 'Juli', 'August', 'September', 'Oktober', 'November', 'Dezember'];
const HOEHE = [
  { t: 'Unser Ausflug in den Zoo', k: 0 }, { t: 'Das Sommerfest der Schule', k: 0 }, { t: 'Unser Theaterstück für die Eltern', k: 0 }, { t: 'Die Weihnachtsfeier der Klasse', k: 0 },
  { t: 'Ich kann jetzt Fahrrad fahren.', k: 1 }, { t: 'Ich habe mein erstes Buch allein gelesen.', k: 1 }, { t: 'Ich habe das Seepferdchen geschafft.', k: 1 }, { t: 'Ich habe einen Zahn verloren.', k: 1 },
];
/** the highlights rated: each with three stars to colour (1 to 3: how lovely it was), the child's own part */
const STAR = (s) => `<svg data-lcs-prim="ns-art" width="${s}" height="${s}" viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg"><path d="M20 3 L25 15 L38 15.5 L28 24 L31.5 37 L20 29.5 L8.5 37 L12 24 L2 15.5 L15 15 Z" fill="#FFFFFF" stroke="#3A3530" stroke-width="2.2" stroke-linejoin="round"/></svg>`;
function stars(list) {
  const rowH = 50;
  const html = `<div data-c3-draw="1" style="display:flex;flex-direction:column;gap:6px">` + list.map((x) => `<div class="l2-card" data-dk-box style="width:675px;height:${rowH}px;box-sizing:border-box;display:flex;align-items:center;gap:14px;padding:0 14px"><span class="s1-sent" data-dk-box style="flex:1;font:700 17px Nunito,sans-serif;color:#3A3530">${x}</span><div data-dk-box style="display:flex;gap:8px;line-height:0">${STAR(34)}${STAR(34)}${STAR(34)}</div></div>`).join('') + '</div>';
  return { html, h: list.length * rowH + (list.length - 1) * 6, own: 'Die Sterne: Jedes Kind malt so viele Sterne aus, wie schön der Höhepunkt für es war (1 bis 3). Jede Wahl zählt; im Gespräch sagt das Kind, warum.' };
}
TYPES.erinnerungsbuch = {
  title: 'Mein Schulerinnerungsbuch',
  levels(lv, rng) {
    const Y = rng.pick([2023, 2024, 2025]), name = rng.pick(['Lena', 'Emil', 'Sofia', 'Ben']);
    const date = (m, d) => { const mm = (7 + m) % 12, yy = Y + Math.floor((7 + m) / 12); return `${d}. ${MONTH[mm]} ${yy}`; };
    const pick = (n) => { const s = rng.shuffle(MEM.slice()).slice(0, n); s.sort((a, b) => a[1] - b[1]); return s.map((x) => `${date(x[1], x[2])}: ${x[0]}`); };
    const ord = (n) => ({ kind: 'order', q: `${name}s Erinnerungen: Was war zuerst? Nummeriere nach dem Datum.`, steps: pick(n) });
    const hs = (n) => ({ kind: 'sort', q: 'Ein Höhepunkt für alle oder für mich allein? Kreuze an.', pool: HOEHE, n, cols: ['mit der Klasse', 'nur ich'], colW: 140, cover: true });
    if (lv === 1) return [ord(3), hs(4), { kind: 'draw', q: 'Male deinen ersten Schultag.', h: 96, own: 'Ein Bild vom eigenen ersten Schultag (Schultüte, Klasse, Lehrerin, Familie); jede eigene Erinnerung zählt.' }];
    const rate = (n) => ({ kind: 'custom', q: 'Wie schön war es für dich? Male 1 bis 3 Sterne aus.', make: () => stars(rng.shuffle(HOEHE.filter((x) => x.k === 0)).slice(0, n).map((x) => x.t)) });
    if (lv === 2) return [ord(4), rate(2), { kind: 'write', q: 'Welches Tier oder welche Pflanze aus Klasse 1 und 2 war dir wichtig? Warum?', lines: 2, own: 'Ein Tier oder eine Pflanze, die das Kind in den ersten Schuljahren erlebt hat (Klassentier, Bohne, Igel im Schulgarten, Schmetterlingsraupen) und ein Grund.' }];
    return [ord(4), rate(2), { kind: 'write', q: 'Am schönsten war …, weil … Schreibe über einen Höhepunkt mit der Klasse und über deinen eigenen.', lines: 2, own: 'Ein gemeinsamer Höhepunkt der Klasse und ein eigener, jeweils mit einer Begründung. Die Wahl wird nicht bewertet; es zählt, dass das Kind begründet.' },
      { kind: 'draw', q: 'Male, woran du dich vom ersten Schultag oder vom ersten Zeugnis erinnerst.', h: 100, own: 'Eine eigene Erinnerung an den ersten Schultag oder an das erste Zeugnis.' }];
  },
  wissen: 'Im Schulerinnerungsbuch halten die Kinder fest, was in den ersten beiden Schuljahren wichtig war: der erste Schultag, das erste Zeugnis, gemeinsame Höhepunkte der Klasse (Ausflug, Fest, Theater) und eigene Höhepunkte (schwimmen, lesen, Rad fahren) sowie Pflanzen und Tiere, die ihnen viel bedeuteten. Ein Datum hilft, die Erinnerungen in die richtige Reihenfolge zu bringen.',
  sogeht: 'Die Kinder bringen Fotos und Erinnerungsstücke mit (nur freiwillig). Jedes Kind gestaltet daraus über mehrere Stunden ein eigenes Erinnerungsbuch; diese Seite ist eine Seite davon.',
  lp: `${SN12}, Lernbereich 6: Durch unsere ersten Schuljahre.`,
};

module.exports = { TYPES, FACTS: { INSTR, LUFT_TF, WETTER_SORT, FREI, ANP, ERBE, TOUR_TF, FALLE, QUELLE, WER, HOEHE, MEM, MONTH } };
