/**
 * lit-de-c4-k.js — the Kita/Vorschule and Klasse-1 pages of Batch DE-LIT-C4 (2026-12-17): K-789 … K-796 and
 * G1-966 … G1-970, and the read-cover-write mode shared with G2-921 and G3-436. Words and facts:
 * data/literacy/lit-de-c4-k.js. Kita pages ask no reading (the teacher reads from the teacher page) and show no numeral.
 */
'use strict';
const KIT = require('./lit-de-c2-kit.js');
const ART2 = require('./lit-de-c2-art.js');
const ART = require('./lit-de-c4-art.js');
const X = require('./lit-de-c4-parts.js');
const D = require('../../data/literacy/lit-de-c4-k.js');

const { W, K, esc } = KIT;
const { take, sec, col, row, done, note, cardText } = X;
KIT.addSvg('becher-mehl', (s) => ART.flourCup(s));
const ticks3 = () => [0, 1, 2].map(() => `<div style="width:64px;display:flex;justify-content:center">${K.L2A.tickBox(24)}</div>`).join('');
/** dot-card options around n: the right card and two near ones (never below 1), the right place balanced by pos */
function dotPick(rng, n, pos, calc, max = 10) {
  const near = [n - 2, n - 1, n + 1, n + 2].filter((v) => v >= 1 && v <= max && v !== n);
  const wr = take(rng, near, 2);
  const pl = KIT.place(rng, n, wr, pos);
  return KIT.pick(pl.opts.map((v) => ({ html: ART.dots10(v, 60), text: v === 1 ? '1 Punkt' : `${v} Punkte` })), pl.right, { kind: 'tick', gap: 16, calc });
}

/* ================================================================ K-789 my favourite media */
function medien(lv, rng) {
  const o = [];
  const pics = take(rng, D.MEDIA, 6);
  o.push(sec('Was magst du gern? Kreise ein.', `<div data-lc-open="1" style="display:flex;justify-content:space-between;width:${W}px">${pics.map((p) => KIT.fig(p[0], 72)).join('')}</div>`));
  KIT.note('Aufgabe 1: Jedes eingekreiste Bild zählt; es gibt keine falsche Wahl.');
  if (lv >= 2) {
    const head = `<div style="display:flex;align-items:center;gap:8px;height:30px"><div style="width:${W - 32 - 3 * 72}px"></div>${[1, 2, 3].map((n) => `<div style="width:64px;display:flex;justify-content:center;gap:1px">${Array.from({ length: n }, () => ART.sun(18)).join('')}</div>`).join('')}</div>`;
    const rows = take(rng, pics, 3).map((p) => `<div data-lc-open="1" style="display:flex;align-items:center;gap:8px;min-height:62px;border-top:1.5px solid #C8BFAE"><div style="width:${W - 32 - 3 * 72}px">${KIT.fig(p[0], 56)}</div>${ticks3()}</div>`).join('');
    o.push(sec('Wie oft machst du das? Kreuze an: eine, zwei oder drei Sonnen.', KIT.cardAuto(head + rows, 'padding:4px 14px;gap:0')));
    KIT.note('Aufgabe 2: Jedes Kreuz zählt. Eine Sonne heißt selten, drei Sonnen heißen oft; das Kreuz wird nicht bewertet.');
  }
  if (lv === 3) o.push(sec('Frag ein anderes Kind: Was mag es gern? Male es.', KIT.draw(W, 110, '', 'Aufgabe 3: Ein Bild davon, was das andere Kind gern liest, hört oder schaut.')));
  o.push(KIT.fill('draw', 'Male dein Lieblingsbuch, dein Lieblingshörspiel oder deinen Lieblingsfilm.', 'Das freie Feld: Jedes Lieblingsbuch, -hörspiel, -lied oder jeder Lieblingsfilm zählt; das Kind erzählt davon.', 90));
  return done(o, 'Was ich gern lese, höre und schaue', 'Die Kinder zeigen, welche Medien sie mögen (Bilderbuch, Hörspiel, Zeitschrift, Radio, Film), schätzen, wie oft sie sie nutzen, und erzählen davon. Niemand bewertet, was ein Kind mag oder wie oft es etwas nutzt.', 'Sammeln Sie die Bilder im Kreis: Jedes Kind zeigt sein Lieblingsding und erzählt, warum es ihm gefällt. Fragen Sie nach, ohne zu loben oder zu tadeln.');
}

/* ================================================================ K-790 one big question, many answers */
function antworten(lv, rng) {
  const o = [];
  const Q = rng.pick(D.BIGQ);
  const cards = rng.shuffle(D.BIGQ_CARDS.slice());
  const order = rng.shuffle([0, 1, 2, 3]);
  KIT.readAloud('Die große Frage', Q.q);
  const DAT = { Blatt: 'dem Blatt', Herz: 'dem Herzen', Baum: 'dem Baum', Blume: 'der Blume' };
  order.forEach((ai, i) => KIT.readAloud(`Karte mit ${DAT[cards[i][1]]}`, Q.a[ai]));
  const cardRow = (tick) => `<div style="display:flex;justify-content:space-between;width:${W}px">${cards.map((c) => `<div class="l2-card" data-dk-box style="width:${Math.floor((W - 30) / 4)}px;box-sizing:border-box;padding:8px 4px;display:flex;flex-direction:column;align-items:center;gap:6px">${KIT.fig(c[0], 64)}${tick ? `<div data-lc-open="1">${K.L2A.tickBox(26)}</div>` : ''}</div>`).join('')}</div>`;
  o.push(sec(lv >= 2 ? 'Hör zu: Was sagen die Familien? Kreuze an, was du schon gehört hast.' : 'Hör zu: Was sagen die Familien? Zeig auf die Karte.', cardRow(lv >= 2)));
  if (lv >= 2) KIT.note('Aufgabe 1: Das Kind kreuzt die Antworten an, die es schon einmal gehört hat; jedes Kreuz zählt.');
  if (lv === 3) o.push(sec('Was sagt deine Familie? Male es.', KIT.draw(W, 120, '', 'Aufgabe 2: Ein Bild davon, was die eigene Familie sagt, oder ein leeres Feld, wenn das Kind es nicht weiß; beides zählt.')));
  o.push(KIT.fill('draw', 'Male, was du selbst denkst.', 'Das freie Feld: Jeder ehrliche Gedanke zählt. Es gibt keine richtige oder falsche Antwort auf eine große Frage.', 100));
  return done(o, 'Eine große Frage, viele Antworten', `Die Kinder hören, dass Familien große Fragen verschieden beantworten: religiös (christlich, muslimisch, jüdisch) und nichtreligiös. Alle Antworten stehen gleichberechtigt nebeneinander; die Kinder lernen, jede Antwort mit Respekt zu hören. Die Frage auf dieser Seite: ${Q.q}`, 'Lesen Sie die vier Antworten in Ruhe vor und zeigen Sie dabei auf die Karte. Sagen Sie: „In vielen Familien denkt man anders. Jede Antwort ist wichtig.“ Werten Sie keine Antwort.');
}

/* ================================================================ K-791 songs from around the world */
function lieder(lv, rng) {
  const o = [];
  const S = rng.pick(D.SONGS);
  const start = S.seq.length > 4 ? rng.int(0, S.seq.length - 4) : 0;
  const win = S.seq.slice(start, start + 4);
  KIT.readAloud(`Das Lied aus ${S.land}: „${S.title}“`, S.lyrics);
  const others = (exclude) => take(rng, S.other.filter((x) => !exclude.includes(x[1])), 2);
  const card = (pics, gapAt) => KIT.cardAuto(`<div style="display:flex;align-items:center;justify-content:space-around;gap:10px">${pics.map((p, i) => (i === gapAt ? ART.gapBox(66) : `<div data-lc-song="${esc(p[1])}">${KIT.fig(p[0], 66)}</div>`)).join('<span style="font-family:\'Baloo 2\',cursive;font-size:26px;color:#8A8276">›</span>')}</div>`, 'padding:8px 14px;background:#FBF3E4');
  const pos = KIT.positions(rng, 2, 3);
  // 1: the missing picture of the song card
  const gapAt = rng.int(0, 3), miss = win[gapAt];
  o.push(sec('Hör das Lied. Welches Bild fehlt auf der Liedkarte? Kreuze an.', () => col([card(win, gapAt), KIT.cardAuto(X.picPick(rng, [miss[0], miss[1]], others(win.map((x) => x[1])), pos[0], { size: 60, calc: `songgap:${S.title}|${start + gapAt}` }), 'padding:6px 14px;align-items:center')])));
  if (lv >= 2) {
    // 2: what comes next (the song from its beginning; the first k pictures shown)
    const k = rng.int(1, Math.min(3, S.seq.length - 1)), nxt = S.seq[k];
    const shown = S.seq.slice(0, k).concat([null]);
    o.push(sec('Was kommt im Lied danach? Kreuze an.', () => col([KIT.cardAuto(`<div style="display:flex;align-items:center;gap:12px">${shown.map((p) => (p ? KIT.fig(p[0], 60) : ART.gapBox(60))).join('<span style="font-family:\'Baloo 2\',cursive;font-size:26px;color:#8A8276">›</span>')}</div>`, 'padding:8px 14px;background:#FBF3E4'),
      KIT.cardAuto(X.picPick(rng, [nxt[0], nxt[1]], others(S.seq.slice(0, k + 1).map((x) => x[1]).concat([nxt[1]])), pos[1], { size: 60, calc: `songnext:${S.title}|${k}` }), 'padding:6px 14px;align-items:center')])));
  }
  if (lv === 3) o.push(KIT.fill('draw', 'Male eine Liedkarte für ein Lied aus deiner Familie.', 'Das freie Feld: Bilder zu einem Lied, das die Familie des Kindes singt, in jeder Sprache; die Gruppe singt es zusammen.', 100));
  else o.push(KIT.fill('draw', 'Male, wie du dich zum Lied bewegst.', 'Das freie Feld: Jede Bewegung zum Lied zählt.', 90));
  return done(o, 'Lieder aus aller Welt: unsere Liedkarte', `Die Kinder lernen ein Lied aus einem anderen Land („${S.title}“, ${S.land}; auf Deutsch: „${S.de}“), lesen eine Bild-Liedkarte, finden das fehlende Bild und wissen, was als Nächstes kommt. So bereiten sie eine kleine Aufführung vor.`, 'Singen Sie das Lied zuerst vor und zeigen Sie zu jedem Wort auf das Bild. Fragen Sie, wer ein Lied aus einem anderen Land kennt, und singen Sie es mit der Gruppe.');
}

/* ================================================================ K-792 crafts: how many strips */
function streifen(lv, rng) {
  const o = [];
  const [a, b] = (() => { const x = rng.int(3, 7); let y = rng.int(3, 7); while (y === x) y = rng.int(3, 7); return [x, y]; })();
  const pos = KIT.positions(rng, 4, 3);
  const chain = (n, colr, name) => ({ html: `<div style="display:flex;align-items:center;gap:8px">${ART.strips(n, 36, 20, colr)}</div>`, text: name });
  const more = a > b ? 0 : 1;
  o.push(sec('Welche Kette hat mehr Ringe? Kreuze an.', () => KIT.cardAuto(KIT.pick([chain(a, '#F4C430', 'die gelbe Kette'), chain(b, '#7FB3D5', 'die blaue Kette')], more, { kind: 'tick', vertical: lv < 3, gap: lv < 3 ? 10 : 22, calc: `more:${a},${b}` }), 'padding:8px 14px')));
  o.push(sec('Wie viele Ringe hat die gelbe Kette? Kreuze die Punktekarte an.', () => KIT.cardAuto(`<div style="display:flex;align-items:center;gap:14px">${ART.strips(a, 36, 20, '#F4C430')}</div>${dotPick(rng, a, pos[0], `count:${a}`)}`, 'padding:8px 14px')));
  if (lv >= 2) {
    const g = rng.int(4, 8);
    o.push(sec('So lang soll die Kette werden. Wie viele Streifen brauchst du?', () => KIT.cardAuto(`${ART.stripGap(g, 40, 20)}${dotPick(rng, g, pos[1], `count:${g}`)}`, 'padding:8px 14px')));
  }
  if (lv === 3) {
    const c = rng.int(3, 5);
    o.push(sec('Zwei Kronen: Wie viele Streifen brauchst du für beide?', () => KIT.cardAuto(`<div style="display:flex;align-items:center;gap:24px">${ART.crown(c)}${ART.crown(c)}</div>${dotPick(rng, 2 * c, pos[2], `count:${2 * c}`)}`, 'padding:8px 14px')));
  }
  o.push(KIT.fill('draw', 'Male, was du aus Papierstreifen bastelst.', 'Das freie Feld: Jedes Bastelstück zählt; das Kind sagt, wie viele Streifen es braucht.', 80));
  return done(o, 'Bastelwerkstatt: Wie viele Streifen braucht die Kette?', 'Die Kinder messen Material für ein Bastelstück mit Papierstreifen ab: Jeder Ring der Papierkette ist ein zusammengeklebter Streifen. Sie vergleichen zwei Ketten, zählen die Ringe und finden die Punktekarte mit so vielen Punkten. Auf Stufe 3 zählen sie die Streifen für zwei Kronen zusammen.', 'Legen Sie echte Papierstreifen bereit. Die Kinder legen die Streifen an die Länge an und zählen mit dem Finger mit. Lesen Sie die Aufgaben vor: Nennen Sie dabei die gelbe und die blaue Kette.');
}

/* ================================================================ K-793 photo, name, recording */
function zeigen(lv, rng) {
  const o = [];
  const n = lv === 1 ? 4 : 6;
  o.push(sec('Hör zu. Darf man das? Kreuze an: ja oder nein.', () => X.yesNo(rng, D.ASK, n, { fig: lv === 1 ? 60 : 50 })));
  if (lv === 3) o.push(KIT.fill('draw', 'Wen fragst du, bevor du ein Foto zeigst? Male.', 'Das freie Feld: Ein Mensch, den man vorher fragt (das Kind auf dem Foto, ein Erwachsener aus der Familie, die Erzieherin).', 80));
  else o.push(KIT.fill('draw', 'Male dich, wie du jemanden fragst.', 'Das freie Feld: Ein Bild vom Fragen zählt.', 80));
  return done(o, 'Foto, Name, Tonaufnahme: Darf man das zeigen?', 'Die Kinder lernen: Ein Foto, eine Tonaufnahme oder ein Name gehört dem Menschen, der darauf zu sehen oder zu hören ist. Wer etwas zeigen oder verschicken will, fragt zuerst. Den eigenen Namen und die Adresse tippt man nicht allein ins Internet.', 'Lesen Sie jede Situation vor und zeigen Sie auf das Bild. Der grüne Haken heißt ja, das rote Kreuz heißt nein. Fragen Sie nach: „Warum?“');
}

/* ================================================================ K-794 treasure map: our room from above */
/** the view from above: the C2 drawings, but the ball is the library ball of the options (red, yellow band, blue stars),
 *  so the child never has to equate two different balls */
const TOPV = (k, s, col) => (k === 'ball' ? ART.ballTop(s, col) : ART2.topView(k, s, col));
function schatzkarte(lv, rng) {
  const o = [];
  const n1 = lv === 1 ? 3 : 2;
  const items = take(rng, D.TOPS, n1), pos = KIT.positions(rng, n1 + 1, 3);
  o.push(sec('Was ist das, von oben gesehen? Kreuze an.', () => col(items.map((t, i) => KIT.cardAuto(`<div style="display:flex;align-items:center;gap:18px"><div data-lc-top="${t[2]}">${TOPV(t[2], 70, '#D9D2C5')}</div><div style="margin-left:auto">${X.picPick(rng, [t[0], t[1]], take(rng, D.TOPS.filter((x) => x[2] !== t[2]), 2).map((x) => [x[0], x[1]]), pos[i], { size: 56, calc: `top:${t[2]}` })}</div></div>`, 'padding:6px 14px')))));
  if (lv >= 2) {
    const things = take(rng, D.TOPS, 4), spots = take(rng, D.PLAN_SPOTS, 4);
    const at = rng.pick(things);
    const plan = ART.roomPlan(things.map((t, i) => ({ k: t[2], x: spots[i][0], y: spots[i][1] })), at[2], 360, 200, TOPV);
    o.push(sec('Unser Raum von oben: Unter welchem Ding liegt der Schatz? Kreuze an.', () => KIT.cardAuto(`<div style="display:flex;align-items:center;gap:16px">${plan}<div style="margin-left:auto">${(() => { const pl = KIT.place(rng, [at[0], at[1]], take(rng, things.filter((x) => x !== at), 2).map((x) => [x[0], x[1]]), pos[n1]); return KIT.pick(pl.opts.map((x) => X.picOpt(x[0], x[1], 52)), pl.right, { kind: 'tick', vertical: true, gap: 6, calc: `cross:${at[2]}` }); })()}</div></div>`, 'padding:8px 14px')));
  }
  if (lv === 3) o.push(KIT.fill('draw', 'Male euren Raum von oben und versteck einen Schatz. Findet ihn ein anderes Kind?', 'Das freie Feld: Ein Plan von oben mit ein paar Dingen an ihrem Platz und einem Kreuz; zählt, wenn ein anderes Kind mit dem Plan den Schatz findet.', 110));
  else o.push(KIT.fill('draw', 'Male einen Tisch von oben.', 'Das freie Feld: Eine Form von oben (Rechteck oder Kreis) zählt.', 80));
  return done(o, 'Schatzkarte: Ich zeichne unseren Raum von oben', 'Die Kinder erkennen Dinge von oben gesehen, lesen einen Plan ihres Raumes (der Schatz liegt unter dem Ding mit dem roten Kreuz) und zeichnen auf Stufe 3 selbst einen Plan, mit dem ein anderes Kind den Schatz findet.', 'Lesen Sie die Aufgaben vor. Stellen Sie sich mit den Kindern auf einen Stuhl und schauen Sie von oben auf einen Tisch, einen Ball und eine Tasse. Lassen Sie den selbst gezeichneten Plan von einem anderen Kind testen.');
}

/* ================================================================ K-795 (P) pictures of the great */
function grosses(lv, rng) {
  const o = [];
  const sky = take(rng, D.SKY, 3);
  o.push(sec('Schau in den Himmel. Woran denkst du?', `<div data-lc-open="1" style="display:flex;justify-content:space-around;width:${W}px">${sky.map((p) => KIT.fig(p[0], 70)).join('')}</div>`));
  KIT.note('Aufgabe 1: Die Bilder sind nur ein Anstoß; jedes Erzählen zählt.');
  // (review 2026-12-23) the box of task 1 stands under the pictures of task 1, not at the foot of the page
  o.push(KIT.fill('draw', 'Male, woran du denkst, wenn du in den Himmel schaust.', 'Aufgabe 1: Jeder Gedanke zählt (Sterne, Gott, die Oma, ein Traum).', 100));
  if (lv >= 2) o.push(sec('Was ist dir ganz wichtig und kostbar? Male es.', KIT.draw(W, lv === 3 ? 150 : 220, '', 'Aufgabe 2: Alles, was dem Kind wichtig, kostbar oder heilig ist (ein Mensch, ein Tier, ein Ort, ein Ding, ein Glaube).')));
  if (lv === 3) o.push(sec('Erzähl von deinem Bild. Die Erzieherin schreibt ein Wort dazu.', KIT.write(1, W, 'Aufgabe 3: Ein Wort, das das Kind zu seinem Bild sagt; die Erzieherin schreibt es auf.', 40)));
  return done(o, 'Himmel und Herz: Meine Bilder', 'Die Kinder malen, woran sie denken, wenn sie in den Himmel schauen, und was ihnen ganz wichtig oder heilig ist, und erzählen davon. Jeder Gedanke wird gehört; niemand bewertet ihn.', 'Gehen Sie mit den Kindern hinaus und schauen Sie gemeinsam in den Himmel. Fragen Sie: „Woran denkst du?“ Ein Kind darf auch sagen: „Das weiß ich nicht.“');
}

/* ================================================================ K-796 (P) the kitchen as a lab */
function bildrezept(lv, rng) {
  const o = [];
  // amounts different on a page and never 1 on level 1 (2-4: a real count); levels 2 and 3 count 1-5
  const amounts = take(rng, lv === 1 ? [2, 3, 4] : [1, 2, 3, 4, 5], lv === 1 ? 2 : 3);
  const ing = take(rng, D.INGR, lv === 1 ? 2 : 3).map((x, i) => [x[0], x[1], amounts[i]]);
  const pos = KIT.positions(rng, ing.length + 2, 3);
  const rRow = (x, times = 1) => `<div data-lc-count="${x[2] * times}" style="display:flex;align-items:center;gap:6px;flex-wrap:wrap">${Array.from({ length: x[2] * times }, () => KIT.fig(x[0], 48)).join('')}</div>`;
  o.push(sec('Unser Bildrezept: Wie viel brauchen wir? Kreuze die Punktekarte an.', () => col(ing.map((x, i) => KIT.cardAuto(`<div style="display:flex;align-items:center;gap:12px">${rRow(x)}<div style="margin-left:auto">${dotPick(rng, x[2], pos[i], `count:${x[2]}`, 6)}</div></div>`, 'padding:6px 14px')))));
  if (lv >= 2) {
    const pair = rng.pick(D.HEAVY), left = rng.int(0, 1) === 0;
    const L = left ? pair[0] : pair[1], R = left ? pair[1] : pair[0];
    o.push(sec('Was ist schwerer? Kreuze an.', () => KIT.cardAuto(`<div style="display:flex;align-items:center;justify-content:space-around">${KIT.fig(L[0], lv === 3 ? 48 : 56)}${ART.balance(left ? 'left' : 'right', lv === 3 ? 128 : 150)}${KIT.fig(R[0], lv === 3 ? 48 : 56)}</div>${KIT.pick([X.picOpt(L[0], L[1], 48), X.picOpt(R[0], R[1], 48)], left ? 0 : 1, { kind: 'tick', gap: 60, calc: `heavy:${left ? 'left' : 'right'}` })}`, lv === 3 ? 'padding:3px 14px;align-items:center' : 'padding:8px 14px;align-items:center')));
  }
  if (lv === 3) {
    // (2026-12-20) the doubled ingredient keeps its RECIPE amount (it took a new random 1-3: the recipe said 4 butter, the
    // doubling showed 3 + 3); the smallest amount of the recipe (≤ 3 of three different amounts 1-5), so 2 · n ≤ 6 fits the
    // dot card. The rng draw stays so the rest of the page is unchanged.
    rng.int(1, 3);
    const x = ing.reduce((a, b) => (b[2] < a[2] ? b : a)), n2 = x[2];
    const y = [x[0], x[1], n2];
    o.push(sec('Wir machen doppelt so viel Teig. Wie viel brauchen wir dann?', () => KIT.cardAuto(`<div style="display:flex;align-items:center;gap:12px">${rRow(y)}${rRow(y)}<div style="margin-left:auto">${dotPick(rng, 2 * n2, pos[ing.length + 1], `count:${2 * n2}`)}</div></div>`, 'padding:6px 14px')));
  }
  o.push(KIT.fill('draw', lv === 3 ? 'Male den Teig vorher und nachher.' : 'Male, was du gern backen möchtest.', lv === 3 ? 'Das freie Feld: Zwei Bilder: die Zutaten vorher und der fertige Teig oder Kuchen nachher.' : 'Das freie Feld: Jedes Gebäck zählt.', lv === 3 ? 72 : 90));
  const out = done(o, 'Küche als Labor: unser Bildrezept', 'Die Kinder lesen ein Bildrezept: Sie zählen, wie viele Becher Mehl, Eier, Löffel Zucker oder Stücke Butter der Teig braucht, und kreuzen die Punktekarte mit so vielen Punkten an. Sie lesen eine Waage (die tiefere Schale trägt das Schwerere) und rechnen auf Stufe 3 mit dem doppelten Rezept.', 'Backen Sie den Teig wirklich: Die Kinder messen mit Bechern und Löffeln ab und wiegen auf einer Küchenwaage. Lesen Sie die Zutaten vor: „Wie viele Eier brauchen wir?“');
  return out;
}

/* ================================================================ G1-966 my reading story */
function lesegeschichte(lv, rng) {
  const o = [];
  o.push(sec('Was war deine Lieblingsgeschichte im Kindergarten? Male sie.', KIT.draw(W, lv === 1 ? 150 : 110, '', 'Aufgabe 1: Ein Bild aus der Lieblingsgeschichte der Kindergartenzeit (aus einem Bilderbuch, einem Hörbuch oder einem Film).')));
  const kinds = rng.shuffle(D.STORY_KINDS.slice());
  o.push(sec('War es ein Bilderbuch, ein Hörbuch oder ein Film? Kreuze an.', `<div data-lc-open="1" style="display:flex;justify-content:space-around;width:${W}px">${kinds.map((k) => `<div style="display:flex;flex-direction:column;align-items:center;gap:4px">${KIT.fig(k[0], 60)}${KIT.t(k[1])}${K.L2A.tickBox(26)}</div>`).join('')}</div>`));
  KIT.note('Aufgabe 2: Jedes Kreuz zählt (auch zwei, wenn es die Geschichte als Buch und als Film gab).');
  if (lv >= 2) o.push(sec(`Frag ein anderes Kind: ${rng.pick(['Was ist seine Lieblingsgeschichte?', 'Welche Geschichte mag es am liebsten?', 'Welche Geschichte hört es gern?'])} Male sie klein.`, KIT.draw(W, 90, '', 'Aufgabe 3: Ein kleines Bild von der Lieblingsgeschichte des anderen Kindes.')));
  if (lv === 3) {
    o.push(sec('Was ist bei euch gleich? Was ist anders?', col([X.openRow('Gleich:', null, 90), X.openRow('Anders:', null, 90)])));
    KIT.note('Aufgabe 4: Ein Wort oder ein kurzer Satz zu „gleich“ und zu „anders“ (z. B. „Wir mögen beide Tiere.“); lautgetreues Schreiben zählt.');
  }
  o.push(KIT.fill('write', 'Wie heißt die Geschichte? Schreib oder erzähl.', 'Das freie Feld: Der Titel oder ein Wort dazu; lautgetreue Schreibung zählt, Erzählen auch.', 60));
  return done(o, 'Meine Lesegeschichte', 'Zum Schulanfang erinnern sich die Kinder an ihre liebste Geschichte aus der Kindergartenzeit (als Bilderbuch, Hörbuch oder Film), malen ein Bild dazu, erzählen davon und vergleichen mit einem anderen Kind. So beginnt ihre Lesegeschichte in der Schule.', 'Bitten Sie die Kinder, ihr Lieblingsbuch von zu Hause mitzubringen, und stellen Sie die Bücher in der Leseecke aus. Die Kinder erzählen in Paaren und dann im Kreis.');
}

/* ================================================================ G1-967 flash words */
function blitzwoerter(lv, rng) {
  const o = [];
  const n = lv === 1 ? 4 : 6;
  const words = take(rng, Object.keys(D.FLASH), n), pos = KIT.positions(rng, n, 4);
  const flash = (w) => `<div data-dk-box style="width:110px;height:46px;border:3px solid #146B5E;border-radius:8px;background:#FFFFFF;display:flex;align-items:center;justify-content:center;font-family:'Baloo 2',cursive;font-weight:700;font-size:26px;color:#2B2622;flex-shrink:0">${esc(w)}</div>`;
  o.push(sec('Blitzkarte: Welches Wort steht auf der Karte? Kreise es schnell ein.', () => `<div style="display:flex;flex-wrap:wrap;gap:6px 10px;width:${W}px">${words.map((w, i) => { const pl = KIT.place(rng, w, D.FLASH[w].slice(), pos[i]); return KIT.cardAuto(`<div style="display:flex;align-items:center;gap:10px">${flash(w)}${KIT.pick(pl.opts, pl.right, { kind: 'chip', gap: 6, calc: `flash:${w}` })}</div>`, `padding:6px 10px;width:${Math.floor((W - 10) / 2)}px`); }).join('')}</div>`));
  // level 3 reads a longer text of its own (six or seven sentences); levels 1 and 2 the short texts
  const txt = rng.pick(lv === 3 ? D.FLASH_TEXTS3 : D.FLASH_TEXTS);
  // only words that stand nowhere inside a longer word of the text (no «im» in «Tim»), so the count has one answer
  const inside = (w) => txt.join(' ').split(/[^A-Za-zÄÖÜäöüß]+/).some((x) => x.length > w.length && x.toLowerCase().includes(w));
  const counted = ['und', 'ist', 'im', 'der', 'die', 'das', 'mit', 'ein', 'nicht'].filter((w) => !inside(w)).filter((w) => { const c = (txt.join(' ').match(new RegExp(`(^|[^A-Za-zÄÖÜäöüß])${w}(?=[^A-Za-zÄÖÜäöüß]|$)`, 'gi')) || []).length; return c >= 2 && c <= 4; });
  const ask = take(rng, counted, lv === 1 ? 1 : 2);
  const count = (w) => (txt.join(' ').match(new RegExp(`(^|[^A-Za-zÄÖÜäöüß])${w}(?=[^A-Za-zÄÖÜäöüß]|$)`, 'gi')) || []).length;
  o.push(sec(lv === 1 ? 'Lies den Text. Wie oft findest du das Wort?' : 'Lies den Text. Wie oft findest du die Wörter?', () => col([KIT.cardAuto(`<div data-lc-text="1">${cardText(esc(txt.join(' ')), W - 32, 18)}</div>`, 'padding:8px 14px;background:#FBF3E4'),
    ...ask.map((w) => X.boxRow(KIT.sent(`Wie oft findest du das Wort „${w}“?`, 360), count(w), `count:${w}`))])));
  KIT.note('Groß oder klein geschrieben zählt beides („Die“ und „die“).');
  if (lv === 3) o.push(KIT.fill('draw', 'Blitzlesen mit einem Partner: Mach für jede Karte, die du sofort liest, einen Strich.', 'Das freie Feld: Eine Strichliste; jede Zahl zählt, beim nächsten Mal sollen es mehr werden.', 70));
  else o.push(KIT.fill('write', 'Schreib ein Blitzwort ab.', 'Das freie Feld: Ein Blitzwort, richtig abgeschrieben.', 70));
  return done(o, 'Blitzwörter: schnell lesen und wiederfinden', 'Die Kinder lesen häufige kleine Wörter (und, ist, ein, die, der, das, mit, nicht, im) auf einen Blick, unterscheiden sie von ähnlich aussehenden Buchstabenfolgen und finden sie in einem kurzen Text wieder. So wird ihr Lesen schneller.', 'Zeigen Sie die Blitzkarten nur kurz (eine Sekunde) und lassen Sie das Wort laut sagen. Im Text dürfen die Kinder die Wörter mit dem Finger suchen und farbig unterstreichen.');
}

/* ================================================================ lacs: read, cover, write, compare (G1-968, G2-921, G3-436) */
const LACS_TITLE = { G1: 'Kleine Wörter: lesen, abdecken, schreiben, vergleichen', G2: 'Häufige Wörter sicher schreiben', G3: 'Merkwörter sicher schreiben' };
const LACS_AIM = {
  G1: 'Die Kinder schreiben häufige kleine Wörter (und, ist, nicht, mit, der, die, das, ein) richtig: Sie lesen das Wort, decken es ab, schreiben es aus dem Kopf und vergleichen Buchstabe für Buchstabe. Sie erkennen die richtige Schreibweise und setzen das passende Wort in einen Satz ein.',
  G2: 'Die Kinder üben häufige Wörter des Grundwortschatzes (sind, sie, auch, hat, wir, war, viel, sehr, kommt, nicht) mit der Methode Lesen – Abdecken – Schreiben – Prüfen, erkennen die richtige Schreibweise und setzen das passende Wort in einen Satz ein.',
  G3: 'Die Kinder schreiben Merkwörter und Bindewörter sicher (denn, wenn, dann, weil, nämlich, vielleicht, immer, plötzlich): Sie üben mit Lesen – Abdecken – Schreiben – Prüfen, erkennen die richtige Schreibweise und wählen das Bindewort, das in den Satz passt.',
};
function lacs(band) {
  return (lv, rng) => {
    const o = [];
    const L = D.LACS[band];
    const nSp = lv === 2 ? 4 : 3, nGap = lv === 1 ? 0 : 3, nCov = lv === 2 ? 4 : 3;
    const sp = take(rng, Object.keys(L.words), nSp), pos = KIT.positions(rng, nSp, 3);
    o.push(sec('Welches Wort ist richtig geschrieben? Kreise ein.', () => `<div style="display:flex;flex-wrap:wrap;gap:6px 10px;width:${W}px">${sp.map((w, i) => { const pl = KIT.place(rng, w, L.words[w].slice(), pos[i]); return KIT.cardAuto(KIT.pick(pl.opts, pl.right, { kind: 'chip', gap: 8, calc: `spell:${w}` }), `padding:6px 10px;width:${Math.floor((W - 10) / 2)}px;align-items:center`); }).join('')}</div>`));
    if (nGap) o.push(sec('Welches Wort passt in die Lücke? Kreise ein.', () => X.mc(rng, take(rng, lv === 3 ? L.gaps3 : L.gaps, nGap).map((g) => [g[0].replace('___', '_____'), g[1], g[2], undefined, `gap:${g[0]}`]), { layout: 'row' })));
    const cov = take(rng, Object.keys(L.words).filter((w) => !sp.includes(w)).concat(sp), nCov);
    const covRow = (w) => `<div class="l2-card" data-dk-box data-lc-cover="${esc(w)}" data-lc-open="1" style="width:${W}px;box-sizing:border-box;padding:4px 12px;display:flex;align-items:center;gap:10px"><div style="width:120px;height:36px;border:2px solid #146B5E;border-radius:6px;display:flex;align-items:center;justify-content:center;font-family:'Baloo 2',cursive;font-weight:700;font-size:21px;color:#2B2622;flex-shrink:0">${esc(w)}</div><div style="width:64px;height:36px;border-radius:6px;background:repeating-linear-gradient(45deg,#D9D2C5 0,#D9D2C5 6px,#E8DCC4 6px,#E8DCC4 12px);flex-shrink:0"></div>${KIT.write(1, W - 24 - 120 - 64 - 60 - 30, null, 38)}<div style="flex-shrink:0">${K.L2A.tickBox(24)}</div></div>`;
    o.push(sec('Lies das Wort. Deck es ab. Schreib es. Vergleiche und hake ab.', () => col(cov.map(covRow), 5)));
    KIT.note(`Lesen – Abdecken – Schreiben – Prüfen: Das Kind liest das Wort, deckt es mit einem Streifen ab (das graue Feld), schreibt es aus dem Kopf und vergleicht Buchstabe für Buchstabe; stimmt es, hakt es ab, sonst schreibt es das Wort noch einmal. Es zählt jedes richtig geschriebene Wort (${cov.join(', ')}).`);
    o.push(KIT.fill('write', lv === 3 ? 'Schreib zwei Sätze mit zwei Wörtern von dieser Seite.' : 'Schreib einen Satz mit einem Wort von dieser Seite.', lv === 3 ? 'Das freie Feld: Zwei Sätze, in denen je ein Wort der Seite richtig geschrieben steht.' : 'Das freie Feld: Ein Satz, in dem ein Wort der Seite richtig geschrieben steht.', 60));
    return done(o, LACS_TITLE[band], LACS_AIM[band], 'Geben Sie jedem Kind einen Papierstreifen zum Abdecken. Beim Vergleichen fährt der Finger unter beiden Wörtern mit, Buchstabe für Buchstabe.');
  };
}

/* ================================================================ G1-969 how do I feel today */
function gefuehle(lv, rng) {
  const o = [];
  if (lv <= 2) {
    const fw = lv === 1 ? D.FEEL_WORDS.slice() : take(rng, D.FEEL_WORDS, 2);
    const pos = KIT.positions(rng, fw.length, 4);
    o.push(sec('Welches Gefühl zeigt das Gesicht? Kreise das Wort ein.', () => `<div style="display:flex;flex-wrap:wrap;gap:6px 10px;width:${W}px">${rng.shuffle(fw).map((f, i) => { const pl = KIT.place(rng, f, D.FEEL_WORDS.filter((x) => x !== f), pos[i]); return KIT.cardAuto(`<div style="display:flex;align-items:center;gap:10px">${ART.feelFace(D.FEEL_KEY[f], 54)}${KIT.pick(pl.opts, pl.right, { kind: 'chip', gap: 5, calc: `face:${D.FEEL_KEY[f]}` })}</div>`, `padding:6px 10px;width:${Math.floor((W - 10) / 2)}px`); }).join('')}</div>`));
  }
  if (lv >= 2) {
    // (2026-12-20) every situation has ONE child, the one whose feeling is asked («Wie fühlt sich das Kind?»)
    // level 2: three situations, two feelings to choose from; level 3: four situations of at least three feelings, and all four
    // feelings to choose from (the situation names what the child does, so one feeling fits)
    const sits = lv === 2 ? P_sits(rng, 3) : (() => { for (let t = 0; t < 100; t++) { const q = take(rng, D.FEEL_SIT4, 4); if (new Set(q.map((x) => x[1])).size >= 3) return q; } return take(rng, D.FEEL_SIT4, 4); })(); // at least three feelings, not always one of each (no answer by elimination)
    o.push(sec('Wie fühlt sich das Kind? Kreise ein.', () => X.mc(rng, sits.map((s) => [s[0], s[1], lv === 2 ? [s[2]] : D.FEEL_WORDS.filter((f) => f !== s[1]), undefined, `feel:${s[1]}`]), { layout: lv === 2 ? 'row' : 'auto' })));
  }
  o.push(sec('Wie fühlst du dich heute? Kreise ein Gesicht ein.', `<div data-lc-open="1" style="display:flex;justify-content:space-around;width:${W}px">${D.FEEL_WORDS.map((f) => `<div style="display:flex;flex-direction:column;align-items:center;gap:2px">${ART.feelFace(D.FEEL_KEY[f], 50)}${KIT.t(f, 15)}</div>`).join('')}</div>`));
  KIT.note('Aufgabe „Wie fühlst du dich heute?“: Jedes Gesicht zählt; das Gefühl des Kindes wird nicht bewertet.');
  if (lv === 3) o.push(sec('Was hilft dir, wenn du traurig bist?', KIT.write(1, W, 'Was hilft: Jede Idee zählt (kuscheln, reden, malen, trösten lassen).', 40)));
  o.push(KIT.fill('write', lv === 3 ? 'Ich bin …, weil … Schreib zwei Sätze.' : 'Ich bin …, weil …', lv === 3 ? 'Das freie Feld: Zwei Sätze mit „weil“, die ein Gefühl begründen; lautgetreues Schreiben zählt, die Lehrkraft darf mitschreiben.' : 'Das freie Feld: Ein Satz mit „weil“; lautgetreues Schreiben zählt, die Lehrkraft darf mitschreiben.', 60));
  return done(o, 'Gefühle zeigen: Wie fühle ich mich heute?', 'Die Kinder lernen vier Gefühle und ihre Wörter (froh, traurig, wütend, ängstlich), erkennen sie in Gesichtern und kleinen Geschichten, zeigen ihr eigenes Gefühl und sagen in einem Satz, warum: „Ich bin …, weil …“.', 'Beginnen Sie den Tag mit einer Gefühlsrunde: Jedes Kind zeigt auf ein Gesicht und sagt einen Satz. Kein Gefühl ist falsch.');
}
function P_sits(rng, n) {
  // both kinds of answer on the page: at least one item whose feeling is not «froh»
  for (let t = 0; t < 50; t++) { const s = take(rng, D.FEEL_SIT, n); if (s.some((x) => x[1] !== 'froh') && new Set(s.map((x) => x[1])).size >= 2) return s; }
  return take(rng, D.FEEL_SIT, n);
}

/* ================================================================ G1-970 writing tells something */
function schilder(lv, rng) {
  const o = [];
  const n = lv === 2 ? 6 : 4;
  const items = D.SIGNS.map((s) => ({ html: ART.sign(s[0], s[1], s[0] === 'note' ? 170 : 190), say: `Auf dem ${s[0] === 'note' ? 'Zettel' : 'Schild'} steht: „${s[1].join(' ')}“${/[.!?]$/.test(s[1].join(' ')) ? '' : '.'} ${s[2]}`, yes: s[3] }));
  o.push(sec('Hör zu: Was sagt dir das Schild? Kreuze an: ja oder nein.', () => X.yesNo(rng, items, n)));
  if (lv === 3) o.push(KIT.fill('write', 'Schreib oder male ein Schild für eure Klassentür.', 'Das freie Feld: Ein Schild mit einer Botschaft (z. B. „Bitte leise!“, „Klasse 1a“); lautgetreue Schreibung und ein Bild zählen.', 90));
  else o.push(KIT.fill('draw', 'Wo hast du heute Schrift gesehen? Male es.', 'Das freie Feld: Ein Ort mit Schrift (Schild, Verpackung, Zettel, Buch) zählt.', 80));
  return done(o, 'Schrift sagt etwas: Schilder und Zettel', 'Die Kinder entdecken: Schrift teilt etwas mit. Sie hören, was auf Schildern, Zetteln und Einladungen steht, und entscheiden, was die Schrift ihnen sagt (hineingehen, klingeln, nicht füttern, Milch kaufen). Auf Stufe 3 schreiben sie selbst ein Schild.', 'Lesen Sie jedes Schild vor und zeigen Sie auf die Wörter. Gehen Sie danach mit den Kindern durch das Schulhaus und suchen Sie Schilder.');
}

const MODES = { c4medien: medien, c4antworten: antworten, c4lieder: lieder, c4streifen: streifen, c4zeigen: zeigen, c4schatz: schatzkarte, c4grosses: grosses, c4rezept: bildrezept,
  c4lesegesch: lesegeschichte, c4blitz: blitzwoerter, c4lacs1: lacs('G1'), c4lacs2: lacs('G2'), c4lacs3: lacs('G3'), c4gefuehle: gefuehle, c4schilder: schilder };
module.exports = { MODES };
