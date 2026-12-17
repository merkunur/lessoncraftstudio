/**
 * lit-de-c2-2.js — the Klasse-2 pages of Batch DE-LIT-C2 (German Deutsch, 2026-12-17). One mode per type, three levels;
 * words, texts and facts: data/literacy/lit-de-c2-2.js. Every page ends with a flexible writing or drawing field.
 */
'use strict';
const KIT = require('./lit-de-c2-kit.js');
const P = require('./lit-de-c2-parts.js');
const ART = require('./lit-de-c2-art.js');
const D = require('../../data/literacy/lit-de-c2-2.js');

const { W, K, esc } = KIT;
const take = (rng, a, n) => rng.shuffle(a.slice()).slice(0, n);
const sec = (title, fn) => KIT.part(title) + fn();
const col = (items, gap = 6) => `<div style="display:flex;flex-direction:column;gap:${gap}px">${items.join('')}</div>`;
const done = (html, title, aim, hint = '', gap = 10) => ({ html: html.join(''), gap, extraPages: KIT.teacher(title, aim, hint) });
const sentH = (html, w) => K.wrap(html, w, 16, 21);
const hi = (s) => `<b style="font-weight:900;color:#146B5E">${esc(s)}</b>`;
const HALF = Math.floor((W - 10) / 2);
const halfRow = (text, key, calc) => KIT.cardAuto(`<div style="display:flex;align-items:center;gap:8px">${KIT.sent(text, HALF - 28 - 58)}<div style="margin-left:auto">${KIT.ans(key, { calc, w: 44 })}</div></div>`, `padding:6px 12px;width:${HALF}px`);
const boxRow = (html, key, calc, bw = null) => KIT.cardAuto(`<div style="display:flex;align-items:center;gap:10px">${html}<div style="margin-left:auto">${KIT.ans(key, { calc, w: bw })}</div></div>`, 'padding:6px 14px');
const labelWrite = (label, w = W - 32, lw = 150) => KIT.cardAuto(`<div style="display:flex;align-items:center;gap:10px">${KIT.sent(label, lw)}${KIT.write(1, w - lw - 10, null, 38)}</div>`, 'padding:4px 14px');
function fixedItem(q, opts, right, { calc = null, kind = 'chip', row = null, qHtml = null, vertical = false } = {}) {
  const p = KIT.pick(opts, right, { kind, calc, gap: kind === 'tick' ? (vertical ? 6 : 14) : 8, vertical });
  const ow = P.optsW(opts, kind);
  const isRow = row === null ? (!vertical && ow < 360) : row;
  const qw = isRow ? W - 32 - ow - 20 : W - 32;
  const qa = qHtml !== null ? sentH(qHtml, qw) : (q ? KIT.sent(q, qw) : '');
  if (isRow) return KIT.cardAuto(`<div style="display:flex;align-items:center;gap:12px">${qa}<div style="margin-left:auto">${p}</div></div>`, 'padding:6px 14px');
  return KIT.cardAuto(`${qa}${p}`, 'padding:6px 14px');
}
/** a picture with a tick box under it: an option of a multi item or of a single item */
const picOpt = (spec, name, right, size = 56) => `<div style="display:flex;flex-direction:column;align-items:center;gap:3px">${KIT.fig(spec, size)}${K.opt('', right, '', 22).replace(/data-c3-opt=""/, `data-c3-opt="${esc(name)}"`)}</div>`;
/** a row of pictures where several are right (data-c3-multi: the key is the row of ticks) */
function multiPics(items, rights, label) {
  const L = P.nextLab(), bits = items.map((x, i) => (rights.includes(i) ? '1' : '0')).join('');
  P.pushKey(L, items.filter((x, i) => rights.includes(i)).map((x) => x[1]).join(', '));
  return `<div data-c3-item="${L}" data-c3-key="${bits}" data-c3-multi="1" data-lc-calc="${esc(label)}" style="display:flex;justify-content:space-between;width:${W - 32}px">${items.map((x, i) => picOpt(x[0], x[1], rights.includes(i))).join('')}</div>`;
}

/* ================================================================ G2-975 Kinder-Webseite */
function webseite(lv, rng) {
  const o = [];
  const pg = rng.pick(D.WEB);
  const all = ['menu', 'search', 'link', 'back', 'caption'];
  const parts = lv === 1 ? take(rng, all.slice(0, 4), 3) : lv === 2 ? take(rng, all, 4) : take(rng, all, 4);
  const letters = rng.shuffle('ABCD'.slice(0, parts.length).split(''));
  const calls = {}; parts.forEach((p, i) => { calls[p] = letters[i]; });
  o.push(sec('Sieh dir die Kinderseite genau an.', () => ART.webPage({ site: 'www.kinderlexikon-beispiel.de', title: pg.title, menu: D.WEB_MENU, pic: pg.pic, caption: pg.caption, paras: pg.paras, calls, back: true, w: W, picSize: lv === 3 ? 80 : 92 /* level 3 makes room for two writing lines */ })));
  // the letters of the answer column never run in alphabet order (fix round 2026-12-17: A, B, C read as a key)
  let ask = rng.shuffle(parts.slice()); for (let t = 0; t < 20 && ask.map((p) => calls[p]).join('') === ask.map((p) => calls[p]).sort().join(''); t++) ask = rng.shuffle(parts.slice());
  o.push(sec('Was ist wo? Schreib den Buchstaben in das Kästchen.', () => `<div style="display:flex;flex-wrap:wrap;gap:8px 10px;width:${W}px">${ask.map((p) => halfRow(D.WEB_PARTS[p], calls[p], `web:${p}`)).join('')}</div>`));
  if (lv === 1) {
    o.push(sec('Was steht auf der Seite? Kreise ein.', () => P.mcCards(rng, take(rng, pg.qs, 1), { layout: 'row' })));
    o.push(KIT.fill('draw', 'Male ein Tier, über das du etwas lesen willst.', 'Das freie Feld: Jedes Tier zählt.', 70));
  } else if (lv === 2) {
    o.push(sec('Was steht auf der Seite? Kreise ein.', () => P.mcCards(rng, pg.qs, { layout: 'row' })));
    o.push(KIT.fill('write', 'Welches Suchwort gibst du ein, wenn du mehr wissen willst?', 'Das freie Feld: Ein Suchwort, das zum Tier passt (z. B. der Tiername und „Winter“).', 70));
  } else {
    o.push(sec('Was machst du? Kreuze an.', () => P.mcCards(rng, take(rng, D.WEB_SAFE, 1), { kind: 'tick', vertical: true })));
    o.push(sec('Schreib zwei Sätze: Was hast du auf der Seite erfahren?', () => KIT.fill('write', '', `Aufgabe 4: Zwei Informationen aus dem Text über ${pg.title.replace(/^(Der|Die|Das) /, (m) => ({ 'Der ': 'den ', 'Die ': 'die ', 'Das ': 'das ' }[m]))}.`, 70)));
  }
  return done(o, 'Eine Kinder-Webseite lesen', 'Die Kinder lernen die Teile einer Kinderseite im Internet kennen (Menü, Suchfeld, Link, Zurück-Pfeil, Bildunterschrift), lesen den Text der Seite und wissen, was sie tun, wenn etwas Seltsames passiert: nicht klicken, einen Erwachsenen fragen.', 'Zeigen Sie eine echte Kinderseite am Bildschirm (zum Beispiel die Kindersuchmaschinen fragFINN und Blinde Kuh oder das Klexikon) und lassen Sie die Kinder die Teile zeigen. Die Adresse auf dem Blatt ist ausgedacht.');
}

/* ================================================================ G2-976 Beobachten und vermuten */
const SG2 = ['Das sehe ich.', 'Das vermute ich.'];
function obsRows(rng, sc, n) {
  const nSee = rng.int(1, n - 1);
  return rng.shuffle(take(rng, sc.see, Math.min(nSee, 2)).map((q) => ({ q, c: 0 })).concat(take(rng, sc.guess, Math.min(n - nSee, 2)).map((q) => ({ q, c: 1 }))));
}
function logicPuzzle(rng) {
  const L = rng.pick(D.LOGIC), kids = take(rng, D.KIDS, 3), perm = rng.shuffle([0, 1, 2]);
  const [a, b] = [0, 1];
  const yi = perm[2]; // b does not have the thing c has
  const clues = [`${kids[a]} hat ${L.acc[perm[a]]}.`, `${kids[b]} hat ${L.neg[yi]}.`];
  const calc = `logic:${kids.join(',')}|${L.items.join(',')}|${kids[a]}=${L.items[perm[a]]};${kids[b]}!${L.items[yi]}`;
  return { L, kids, perm, clues, calc };
}
function beobachten(lv, rng) {
  const o = [];
  const [s1, s2] = take(rng, D.SCENES, 2);
  const scene = (s) => KIT.cardAuto(sentH(`<b>Was ist los?</b> ${esc(s.s)}`, W - 32), 'padding:6px 14px;background:#FBF3E4');
  if (lv === 1) {
    o.push(sec('Lies genau. Sehen oder vermuten? Kreuze an.', () => col([scene(s1), P.sortTable(obsRows(rng, s1, 3), SG2, { colW: 120 })])));
    o.push(sec('Was ist die beste Vermutung? Kreise ein.', () => P.mcCards(rng, [s2.why].map((x) => x), { layout: 'stack' })));
    o.push(KIT.fill('write', 'Schau aus dem Fenster: Was siehst du? Was vermutest du?', 'Das freie Feld: Ein Satz mit „Ich sehe …“ und einer mit „Ich vermute …“. Eigene Beobachtungen zählen.', 70));
  } else if (lv === 2) {
    o.push(sec('Lies genau. Sehen oder vermuten? Kreuze an.', () => col([scene(s1), P.sortTable(obsRows(rng, s1, 4), SG2, { colW: 120 })])));
    o.push(sec('Was ist die beste Vermutung? Kreise ein.', () => col([scene(s2), P.mcCards(rng, [s2.why], { layout: 'stack' })])));
    o.push(KIT.fill('write', 'Begründe deine Vermutung: Ich vermute …, weil …', 'Das freie Feld: Eine Vermutung zu einer der beiden Szenen mit einem Grund aus dem Text.', 70));
  } else {
    const z = logicPuzzle(rng);
    o.push(sec('Rätsel: Lies die Hinweise. Wer hat was?', () => col([KIT.cardAuto(z.clues.map((c, i) => sentH(`<b>Hinweis ${i + 1}:</b> ${esc(c)}`, W - 32)).join('') + sentH(`<span style="color:#3A3530">Jedes Kind hat genau ein ${z.L.cat === 'Obst' ? 'Obst' : z.L.cat}: ${esc(z.L.items.join(', '))}.</span>`, W - 32), 'padding:6px 14px;background:#FBF3E4'),
      ...z.kids.map((k, i) => boxRow(KIT.sent(`${k} hat:`, 200), z.L.items[z.perm[i]], z.calc, 130))])));
    o.push(sec('Sehen oder vermuten? Kreuze an.', () => col([scene(s1), P.sortTable(obsRows(rng, s1, 3), SG2, { colW: 120 })])));
    o.push(KIT.fill('write', 'Wie hast du das Rätsel gelöst? Schreib es auf.', 'Das freie Feld: Eine Erklärung mit „weil“ (z. B. „Weil … keinen … hat, hat … den …“). Eigene Worte zählen.', 70));
  }
  return done(o, 'Beobachten und vermuten', 'Die Kinder unterscheiden, was sie sehen (Beobachtung), von dem, was sie daraus schließen (Vermutung), wählen die beste Vermutung und lösen auf Stufe 3 ein Rätsel, indem sie aus Hinweisen Schlüsse ziehen.', 'Lassen Sie die Kinder ihre Vermutungen begründen: „Ich vermute …, weil ich sehe …“.');
}

/* ================================================================ G2-977 Das kann ich schon */
const LG2 = ['hilft beim Lernen', 'hilft nicht'];
const learnRows = (rng, n) => P.mixRows(rng, P.twoWay(rng, D.LEARN, n, (x) => x[1]).map((x) => ({ q: x[0], c: x[1] ? 0 : 1 })), (r) => r.c === 0);
function selfCheck(rng, n) {
  const head = `<div style="display:flex;align-items:center;gap:8px;height:30px"><div style="width:${W - 32 - 3 * 64}px"></div>${['happy', 'mid', 'sad'].map((f) => `<div style="width:56px;display:flex;justify-content:center">${KIT.face(f, 28)}</div>`).join('')}</div>`;
  const rows = take(rng, D.CAN, n).map((c) => `<div data-lc-open="1" style="display:flex;align-items:center;gap:8px;min-height:38px;border-top:1.5px solid #C8BFAE">${KIT.sent(c, W - 32 - 3 * 64)}${[0, 1, 2].map(() => `<div style="width:56px;display:flex;justify-content:center">${K.L2A.tickBox(24)}</div>`).join('')}</div>`).join('');
  return KIT.cardAuto(head + rows, 'padding:4px 14px;gap:0');
}
function kannschon(lv, rng) {
  const o = [];
  if (lv === 1) {
    o.push(sec('Das kann ich schon: Kreuze ehrlich an.', () => selfCheck(rng, 4)));
    KIT.note('Aufgabe 1: Eine ehrliche Selbsteinschätzung; jede Antwort zählt (lachendes Gesicht = kann ich gut, mittleres = manchmal, trauriges = noch nicht).');
    o.push(sec('Was hilft beim Lernen? Kreuze an.', () => P.sortTable(learnRows(rng, 4), LG2, { colW: 120, headH: 46 })));
    o.push(KIT.fill('write', 'Das will ich als Nächstes lernen:', 'Das freie Feld: Ein Lernziel des Kindes. Jedes Ziel zählt.', 70));
  } else if (lv === 2) {
    o.push(sec('Was hilft beim Lernen? Kreuze an.', () => P.sortTable(learnRows(rng, 5), LG2, { colW: 120, headH: 46 })));
    o.push(sec('Wir sprechen über das Lernen. Kreuze an.', () => P.mcCards(rng, take(rng, D.TALK, 2), { kind: 'tick', vertical: true })));
    o.push(KIT.fill('write', 'Wie hast du etwas Schweres gelernt? Schreib es auf.', 'Das freie Feld: Ein Lernweg in eigenen Worten (z. B. geübt, nachgefragt, noch einmal probiert).', 70));
  } else {
    o.push(sec('Mein Lernweg: Schreib zu jedem Satzanfang.', () => col(['Ich wollte lernen:', 'So habe ich geübt:', 'Das hat geholfen:', 'Das übe ich noch:'].map((p) => labelWrite(p, W - 32, 180)))));
    KIT.note('Aufgabe 1: Zu jedem Satzanfang eine ehrliche Antwort. Jede Antwort zählt.');
    o.push(sec('Was hilft beim Lernen? Kreuze an.', () => P.sortTable(learnRows(rng, 4), LG2, { colW: 120, headH: 46 })));
    o.push(KIT.fill('write', 'Was kannst du jetzt besser als am Anfang des Schuljahres?', 'Das freie Feld: Ein Lernerfolg. Jede Antwort zählt.', 70));
  }
  return done(o, 'Das kann ich schon', 'Die Kinder denken über ihr eigenes Lernen nach: Sie schätzen ein, was sie schon können, erkennen, was beim Lernen hilft, beschreiben ihren Lernweg und sprechen darüber.', 'Besprechen Sie die Selbsteinschätzung im Einzelgespräch; es gibt dabei keine falschen Antworten.');
}

/* ================================================================ G2-978 Rückmeldung geben */
const FB2 = ['hilft', 'hilft nicht'];
const fbRows = (rng, n) => P.mixRows(rng, P.twoWay(rng, D.FEEDBACK, n, (x) => x[1]).map((x) => ({ q: x[0], c: x[1] ? 0 : 1 })), (r) => r.c === 0);
const textTip = (rng, t) => col([KIT.cardAuto(sentH(`<b>Lias Text:</b> ${esc(t.t)}`, W - 32), 'padding:6px 14px;background:#FBF3E4'), P.mcCards(rng, [{ q: 'Welcher Tipp hilft Lia?', r: t.r, w: t.w }], { kind: 'tick', vertical: true })]);
function rueckmeldung(lv, rng) {
  const o = [];
  const t = rng.pick(D.TEXTS_FB);
  if (lv === 1) {
    o.push(sec('Welche Rückmeldung hilft? Kreuze an.', () => P.sortTable(fbRows(rng, 4), FB2, { colW: 112 })));
    o.push(sec('Freundlich und hilfreich? Kreuze an.', () => P.mcCards(rng, take(rng, D.FB_RULE, 1), { kind: 'tick', vertical: true })));
    o.push(KIT.fill('write', 'Rückmeldung zu einem Vortrag: Mir hat gefallen, …', 'Das freie Feld: Ein Lob mit Grund („…, weil …“).', 70));
  } else if (lv === 2) {
    o.push(sec('Welche Rückmeldung hilft? Kreuze an.', () => P.sortTable(fbRows(rng, 4), FB2, { colW: 112 })));
    o.push(sec('Lia hat einen Text geschrieben. Kreuze an.', () => textTip(rng, t)));
    o.push(KIT.fill('write', 'Was ist an Lias Text schon gut? Schreib es ihr.', `Das freie Feld: Ein ehrliches Lob, z. B. „${t.good}“`, 70));
  } else {
    o.push(sec('Lia hat einen Text geschrieben. Kreuze an.', () => textTip(rng, t)));
    o.push(sec('Schreib Lia eine Rückmeldung: erst Lob, dann Tipp.', () => col([labelWrite('Das ist gut:', W - 32, 120), labelWrite('Mein Tipp:', W - 32, 120)])));
    KIT.note(`Aufgabe 2: Ein Lob (z. B. „${t.good}“) und ein freundlicher Tipp (z. B. „${t.r}“).`);
    o.push(sec('Welche Rückmeldung hilft? Kreuze an.', () => P.sortTable(fbRows(rng, 3), FB2, { colW: 112 })));
    o.push(KIT.fill('write', 'Welche Rückmeldung hat dir selbst einmal geholfen?', 'Das freie Feld: Eine eigene Erfahrung. Jede Antwort zählt.', 70));
  }
  return done(o, 'Rückmeldung geben', 'Die Kinder geben Rückmeldungen, die helfen: zuerst etwas Gutes mit Grund, dann ein freundlicher, genauer Tipp. Sie unterscheiden hilfreiche von verletzenden oder leeren Rückmeldungen, nach einem Vortrag und zu einem Text.', 'Führen Sie die Regel „Lob – Tipp“ an der Tafel ein.');
}

/* ================================================================ G2-979 Mimik, Gestik, Meinungen */
const gestItems = (rng, n) => take(rng, D.GESTURES, n).map((g) => ({ q: g[0], r: g[1], w: take(rng, D.GESTURES.filter((x) => x !== g).map((x) => x[1]), 2) }));
const OP2 = ['mit Grund', 'ohne Grund'];
const opRows = (rng, n) => P.mixRows(rng, P.twoWay(rng, D.OPINIONS, n, (x) => x[1]).map((x) => ({ q: x[0], c: x[1] ? 0 : 1 })), (r) => r.c === 0);
function koerpersprache(lv, rng) {
  const o = [];
  if (lv === 1) {
    o.push(sec('Was will die Person sagen? Kreise ein.', () => P.mcCards(rng, gestItems(rng, 4), { layout: 'stack' })));
    o.push(KIT.fill('draw', 'Male dein Gesicht, wenn du dich freust.', 'Das freie Feld: Ein Gesicht, das Freude zeigt (lachender Mund, offene Augen).', 80));
  } else if (lv === 2) {
    o.push(sec('Was will die Person sagen? Kreise ein.', () => P.mcCards(rng, gestItems(rng, 3), { layout: 'stack' })));
    o.push(sec('Meinung mit Grund oder ohne Grund? Kreuze an.', () => P.sortTable(opRows(rng, 4), OP2, { colW: 112 })));
    o.push(KIT.fill('write', 'Deine Meinung zur Pause: Ich finde, …, weil …', 'Das freie Feld: Eine Meinung mit Grund. Jede begründete Meinung zählt.', 70));
  } else {
    // level 3 (design): the words and the face do not match – what is meant, and which question clears it (fix round 2026-12-17)
    const m = rng.pick(D.MISMATCH);
    o.push(sec('Worte und Gesicht passen nicht zusammen. Kreuze an.', () => col([KIT.cardAuto(sentH(esc(m.s), W - 32), 'padding:6px 14px;background:#FBF3E4'), P.mcCards(rng, [{ q: `Was meint ${m.who} wirklich?`, r: m.r, w: m.w, calc: `meint:${m.who}` }, { q: `Welche Frage hilft ${m.who}?`, r: m.ask, w: m.askW, calc: `klaer:${m.who}` }], { kind: 'tick', vertical: true })])));
    o.push(sec('Meinung mit Grund oder ohne Grund? Kreuze an.', () => P.sortTable(opRows(rng, 3), OP2, { colW: 112 })));
    o.push(KIT.fill('write', 'Sollen Kinder Hausaufgaben haben? Ich finde, …, weil …', 'Das freie Feld: Eine Meinung mit Grund. Beide Meinungen zählen.', 70));
  }
  return done(o, 'Mimik, Gestik und Meinungen', 'Die Kinder verstehen, was Gesten und Gesichter ohne Worte sagen, unterscheiden Meinungen mit und ohne Begründung und üben, eine andere Meinung zu achten. Auf Stufe 3 passen Worte und Gesicht nicht zusammen: Die Kinder erkennen, was gemeint ist, und wählen eine Frage, die es klärt.', 'Spielen Sie die Gesten vor und lassen Sie die Kinder raten, bevor sie das Blatt bearbeiten.', 8);
}

/* ================================================================ G2-980 Gut zuhören */
const join3 = (xs) => (xs.length === 1 ? xs[0] : `${xs.slice(0, -1).join(', ')} und ${xs[xs.length - 1]}`);
function zuhoeren(lv, rng) {
  const o = [];
  const kid = rng.pick(['Lena', 'Mia', 'Emma', 'Sofia']), trip = rng.pick(D.TRIPS);
  const items = take(rng, D.PACK, lv === 1 ? 5 : 6), nIn = lv === 1 ? 2 : 3;
  const ins = take(rng, [...items.keys()], nIn), forgot = rng.pick([...items.keys()].filter((i) => !ins.includes(i)));
  const story = `${kid} fährt ${trip}. In ihren Rucksack packt sie ${join3(ins.map((i) => items[i][2]))}. ${items[forgot][2].replace(/^einen /, 'Den ').replace(/^eine /, 'Die ').replace(/^ein /, 'Das ').replace(/^(?!Den |Die |Das )/, 'Die ')} vergisst sie zu Hause.`;
  KIT.readAloud('Zum Vorlesen (Aufgabe 1)', story);
  o.push(sec('Hör gut zu: Was packt das Kind ein? Kreuze an.', () => KIT.cardAuto(multiPics(items.map((x) => [x[0], x[1]]), ins, `pack:${ins.map((i) => items[i][1]).join(',')}`), 'padding:8px 14px')));
  if (lv >= 2) {
    const kids = take(rng, ['Ben', 'Ali', 'Tim', 'Jonas', 'Paul'], 3), foods = take(rng, D.FOODS, 4), eat = take(rng, [0, 1, 2, 3], 3);
    const st2 = kids.map((k, i) => `${k} isst ${foods[eat[i]][2]}.`).join(' ');
    KIT.readAloud('Zum Vorlesen (Aufgabe 2)', `In der Pause essen die Kinder ihr Frühstück. ${st2}`);
    o.push(sec('Hör gut zu: Wer isst was? Kreuze in jeder Reihe an.', () => col(kids.map((k, i) => { const L = P.nextLab(); P.pushKey(L, foods[eat[i]][1]); return KIT.cardAuto(`<div data-c3-item="${L}" data-c3-key="${esc(foods[eat[i]][1])}" data-lc-calc="eat:${k}=${foods[eat[i]][1]}" style="display:flex;align-items:center;gap:14px"><div style="width:90px">${KIT.t(k)}</div>${foods.map((f, j) => picOpt(f[0], f[1], j === eat[i], 48)).join('')}</div>`, 'padding:4px 14px'); }))));
  }
  if (lv === 3) {
    // level 3 (design): two facts joined; three children on three days at three places (each day every place once),
    // so "Wer ist am <Tag> im <Ort>?" has one answer only when the child hears both facts (fix round 2026-12-17)
    const kids3 = take(rng, ['Tim', 'Ben', 'Ali', 'Jonas', 'Paul'], 3), days = ['Montag', 'Dienstag', 'Mittwoch'], pl = take(rng, D.WEEK_PLACES, 3), sh = rng.int(1, 2);
    const at = (k, d) => pl[(k + d * sh) % 3];
    const text = kids3.map((k, i) => `${k} ist am Montag ${at(i, 0)[1]}, am Dienstag ${at(i, 1)[1]} und am Mittwoch ${at(i, 2)[1]}.`).join(' ');
    KIT.readAloud('Zum Vorlesen (Aufgabe 3)', `Diese Woche haben die Kinder viel vor. ${text}`);
    const [d1, d2] = take(rng, [0, 1, 2], 2), p1 = rng.int(0, 2), qs = [[d1, p1], [d2, rng.pick([0, 1, 2].filter((p) => p !== p1))]]; // two days, two places
    o.push(sec('Hör zu und verbinde zwei Angaben: Wer ist wann wo? Kreuze an.', () => col(qs.map(([d, p]) => { const who = kids3.findIndex((k, i) => at(i, d) === pl[p]); return fixedItem(`Wer ist am ${days[d]} ${pl[p][1]}?`, kids3, who, { kind: 'tick', calc: `zwei:${days[d]}|${pl[p][1]}|${kids3[who]}` }); }))));
    o.push(KIT.fill('write', 'Schreib drei Stichwörter aus dem Text auf.', 'Aufgabe 4: Drei Stichwörter aus dem gehörten Text (Namen, Tage, Orte).', 70));
  } else {
    o.push(KIT.fill('draw', `Male, wohin das Kind fährt.`, `Das freie Feld: Das Bild zeigt das Ziel aus dem Text (${trip}).`, 80));
  }
  return done(o, 'Gut zuhören', 'Die Kinder hören mit einem Ziel zu: Sie achten nur auf das, wonach gefragt ist (was eingepackt wird, wer was isst), und lassen sich von Dingen, die zwar genannt, aber nicht gemeint sind, nicht täuschen.', 'Lesen Sie jeden Text zweimal langsam vor. Sagen Sie vorher, worauf die Kinder hören sollen.');
}

/* ================================================================ G2-981 Erklären: zuerst, dann, zum Schluss */
const ORD3 = ['Zuerst', 'Dann', 'Zum Schluss'];
const inv = (s) => { const w = s.replace(/\.$/, '').split(' '); return `___ ${w[1]} ich ${w.slice(2).join(' ')}.`; };
function erklaeren(lv, rng) {
  const o = [];
  const pool = lv === 1 ? D.HOWTO.filter((h) => h.s.length === 4) : D.HOWTO;
  const [A, B] = take(rng, pool, 2);
  o.push(sec(`So geht „${A.t}“: Ordne die Sätze. Schreib 1 bis ${A.s.length}.`, () => P.orderCards(rng, A.s, { calcPrefix: 'howto' })));
  // the gap sentences stand in the order of the job; the order words are mixed per item, so no place tells (fix round 2026-12-17)
  const ow = (h, i) => { const os = rng.shuffle(ORD3.slice()); return fixedItem('', os, os.indexOf(ORD3[i === 0 ? 0 : i === h.s.length - 1 ? 2 : 1]), { qHtml: esc(inv(h.s[i])), calc: `ord:${i}/${h.s.length}` }); };
  if (lv === 1) {
    const idx = [0, 1 + rng.int(0, B.s.length - 3), B.s.length - 1];
    o.push(sec(`„${B.t}“: Welches Wort passt? Kreise ein.`, () => col(idx.map((i) => ow(B, i)))));
    o.push(KIT.fill('write', 'Erkläre deinem Partnerkind etwas. Schreib die Wörter auf.', 'Das freie Feld: Die Ordnungswörter, die das Kind benutzt (zuerst, dann, danach, zum Schluss).', 70));
  } else if (lv === 2) {
    const idx = [0, 1 + rng.int(0, B.s.length - 3), B.s.length - 1];
    o.push(sec(`„${B.t}“: Welches Wort passt? Kreise ein.`, () => col(idx.map((i) => ow(B, i)))));
    o.push(KIT.fill('write', 'Schreib eine Anleitung: Wie ziehst du dich an?', 'Das freie Feld: Mindestens drei Schritte mit zuerst, dann, danach, zum Schluss.', 70));
  } else {
    const miss = 1 + rng.int(0, B.s.length - 3), shown = B.s.filter((x, i) => i !== miss);
    o.push(sec(`„${B.t}“: Ein Schritt fehlt. Kreuze ihn an.`, () => col([KIT.cardAuto(shown.map((s, i) => sentH(`${i + 1}. ${esc(s)}`, W - 32)).join(''), 'padding:6px 14px;background:#FBF3E4'), P.mcCards(rng, [{ q: '', r: B.s[miss], w: take(rng, D.HOWTO.filter((h) => h !== B && h !== A).map((h) => h.s[1 + rng.int(0, h.s.length - 3)]), 2) }], { kind: 'tick', vertical: true })])));
    o.push(KIT.fill('write', 'Schreib eine Anleitung mit zuerst, dann, danach, zum Schluss.', 'Das freie Feld: Eine Anleitung zu einem eigenen Thema mit mindestens vier Schritten in der richtigen Reihenfolge.', 70));
  }
  return done(o, 'Erklären: zuerst, dann, zum Schluss', 'Die Kinder erklären einen Ablauf in der richtigen Reihenfolge und benutzen Ordnungswörter: zuerst, dann, danach, zum Schluss.', 'Lassen Sie die Kinder die Anleitung einem Partnerkind vorspielen; das Partnerkind macht genau, was gesagt wird.');
}

/* ================================================================ G2-982 Eine Figur spielen */
const voiceItems = (rng, n) => take(rng, D.VOICES, n).map((v) => ({ q: `Wie spricht ${v[0]}?`, r: v[1], w: v[2] }));
const moveItems = (rng, n) => take(rng, D.MOVES, n).map((v) => ({ q: `Wie bewegt sich ${v[0]}?`, r: v[1], w: v[2] }));
const feelItems = (rng, n) => take(rng, D.FEEL_LINES, n).map((v) => ({ q: `Wie sagst du: ${v.line}`, r: v.r, w: v.w, calc: `feel:${v.line.replace(/[„“]/g, '')}` }));
function rolle(lv, rng) {
  const o = [];
  if (lv === 1) {
    o.push(sec('Wie spielst du die Figur? Kreise ein.', () => P.mcCards(rng, voiceItems(rng, 3), { layout: 'stack' })));
    o.push(sec('Wie bewegt sich die Figur? Kreise ein.', () => P.mcCards(rng, moveItems(rng, 2), { layout: 'stack' })));
    o.push(KIT.fill('draw', 'Male eine Figur, die du gern spielen möchtest.', 'Das freie Feld: Jede Figur zählt.', 70));
  } else if (lv === 2) {
    o.push(sec('Wie sagst du den Satz? Kreise ein.', () => P.mcCards(rng, feelItems(rng, 3), { layout: 'stack' })));
    o.push(sec('Wie spielst du die Figur? Kreise ein.', () => P.mcCards(rng, voiceItems(rng, 2), { layout: 'stack' })));
    o.push(KIT.fill('write', 'Welche Figur spielst du? Wie spricht und geht sie?', 'Das freie Feld: Eine Figur mit Stimme und Bewegung, die zu ihr passen.', 70));
  } else {
    o.push(sec('Wie sagst du den Satz? Kreise ein.', () => P.mcCards(rng, feelItems(rng, 2), { layout: 'stack' })));
    o.push(sec('Deine Rollenkarte: Schreib zu jedem Punkt.', () => col(['Meine Figur:', 'So spricht sie:', 'So bewegt sie sich:', 'So fühlt sie sich:'].map((p) => labelWrite(p, W - 32, 180)))));
    KIT.note('Aufgabe 2: Zu jedem Punkt eine Angabe, die zur Figur passt. Eigene Figuren zählen.');
    o.push(sec('Wie bewegt sich die Figur? Kreise ein.', () => P.mcCards(rng, moveItems(rng, 1), { layout: 'stack' })));
    o.push(KIT.fill('write', 'Was sagt deine Figur? Schreib einen Satz für sie.', 'Das freie Feld: Ein Satz in wörtlicher Rede, der zur Figur passt.', 70));
  }
  return done(o, 'Eine Figur spielen', 'Die Kinder überlegen, wie eine Figur spricht (Stimme), sich bewegt (Gestik, Gang) und fühlt, und spielen kurze Szenen: Stimme, Tempo und Lautstärke zeigen das Gefühl.', 'Lassen Sie jede Antwort einmal vorspielen: So merken die Kinder, warum sie passt.');
}

/* ================================================================ G2-983 Genauer beschreiben */
function riddle(rng, nOpt) {
  const t = { f: rng.pick(D.FORMS), c: rng.pick(D.COLOURS), b: rng.int(0, 1) === 1 };
  const alts = rng.shuffle([{ f: t.f, c: rng.pick(D.COLOURS.filter((x) => x !== t.c)), b: t.b }, { f: rng.pick(D.FORMS.filter((x) => x !== t.f)), c: t.c, b: t.b }, { f: t.f, c: t.c, b: !t.b }]).slice(0, nOpt - 1);
  const name = (x) => `${x.b ? 'groß' : 'klein'}, ${x.c}, ${x.f}`;
  const q = `Ich bin ${t.b ? 'groß' : 'klein'}, ${t.c} und ${t.f}. Wer bin ich?`;
  return { q, r: { html: ART.shape(t.f, t.c, t.b, 60), text: name(t) }, w: alts.map((x) => ({ html: ART.shape(x.f, x.c, x.b, 60), text: name(x) })), calc: 'raetsel' };
}
function adjektive(lv, rng) {
  const o = [];
  const nOpt = lv === 1 ? 3 : 4;
  o.push(sec('Lies das Rätsel genau. Kreuze die passende Form an.', () => P.mcCards(rng, (() => { const rs = [], seen = new Set(); for (let t = 0; rs.length < (lv === 1 ? 3 : 2) && t < 60; t++) { const r = riddle(rng, nOpt); if (!seen.has(r.q)) { seen.add(r.q); rs.push(r); } } return rs; })(), { layout: 'row' })));
  if (lv === 2) {
    // level 2 (design): ein ___ Ball – the adjective with its ending (fix round 2026-12-17)
    const ns = take(rng, D.END_NOUNS, 3), art = { m: 'ein', f: 'eine', n: 'ein' }, end = { m: 'er', f: 'e', n: 'es' };
    o.push(sec('Welches Wort passt? Kreise ein.', () => col(ns.map((n) => { const adj = rng.pick(D.END_ADJ), os = rng.shuffle(['er', 'e', 'es'].map((e) => adj + e)); return fixedItem(`Das ist ${art[n[1]]} ___ ${n[0]}.`, os, os.indexOf(adj + end[n[1]]), { calc: `endung:${art[n[1]]}:${n[0]}:${adj}` }); }))));
  }
  if (lv === 1) {
    o.push(KIT.fill('write', 'Beschreibe deinen Lieblingsgegenstand mit drei Adjektiven.', 'Das freie Feld: Drei passende Adjektive (z. B. rot, weich, rund).', 80));
  } else {
    if (lv === 3) o.push(sec('Welcher Satz beschreibt genauer? Kreuze an.', () => P.mcCards(rng, take(rng, D.PRECISE, 3).map((x) => ({ q: x.q, r: x.r, w: x.w })), { kind: 'tick', vertical: true })));
    o.push(KIT.fill('write', lv === 2 ? 'Beschreibe dein Pausenbrot genau.' : 'Schreib ein eigenes Rätsel: Ich bin …, …, … Wer bin ich?', lv === 2 ? 'Das freie Feld: Mindestens zwei genaue Adjektive (Farbe, Form, Geschmack).' : 'Das freie Feld: Ein Rätsel mit drei Adjektiven, das genau ein Ding beschreibt.', 70));
  }
  return done(o, 'Genauer beschreiben mit Adjektiven', 'Die Kinder lesen Rätsel genau: Jedes Adjektiv (Größe, Farbe, Form) zählt, denn die anderen Formen unterscheiden sich nur in einem Merkmal. Sie lernen, dass genaue Adjektive (rot, weich, salzig) mehr sagen als ungenaue (schön, gut, toll). Auf Stufe 2 wählen sie die richtige Endung: ein roter Ball, eine rote Jacke, ein rotes Auto.', 'Lassen Sie die Kinder einander Gegenstände aus dem Klassenzimmer mit drei Adjektiven beschreiben und raten.');
}

/* ================================================================ G2-984 Hörst du das r? */
const ERA = ['er', 'a'];
const eraItem = (x) => KIT.cardAuto(`<div style="display:flex;align-items:center;gap:14px">${KIT.fig(x[2], 54)}${KIT.t(x[0] + '___', 20)}<div style="margin-left:auto">${KIT.pick(ERA, ERA.indexOf(x[1]), { calc: `era:${x[0]}` })}</div></div>`, 'padding:4px 14px');
const eraItems = (rng, n) => { const nEr = n % 2 ? rng.pick([(n - 1) / 2, (n + 1) / 2]) : n / 2; /* -er and -a in balance (fix round 2026-12-17) */ const er = take(rng, D.ER_A.filter((x) => x[1] === 'er'), nEr), a = take(rng, D.ER_A.filter((x) => x[1] === 'a'), n - nEr); return P.mixRows(rng, er.concat(a), (x) => x[1] === 'er'); };
function rhoeren(lv, rng) {
  const o = [];
  if (lv === 1) {
    o.push(sec('Sprich das Wort. -er oder -a am Ende? Kreise ein.', () => col(eraItems(rng, 6).map(eraItem))));
    o.push(KIT.fill('write', 'Schreib Wörter mit -er am Ende.', 'Das freie Feld: Wörter mit -er (z. B. Eimer, Fenster, Lehrer). Jedes richtige Wort zählt.', 70));
  } else {
    o.push(sec('Sprich das Wort. -er oder -a am Ende? Kreise ein.', () => col(eraItems(rng, lv === 2 ? 4 : 3).map(eraItem))));
    const mids = take(rng, D.MID_R, lv === 2 ? 3 : 4);
    o.push(sec('Hörst du das r? Schreib das Wort zum Bild.', () => `<div style="display:flex;flex-wrap:wrap;gap:8px 10px;width:${W}px">${mids.map((m) => `<div class="l2-card" data-dk-box style="width:${(W - 10) / 2}px;box-sizing:border-box;padding:4px 12px;display:flex;align-items:center;gap:12px">${KIT.fig(m[1], 54)}${KIT.ans(m[0], { calc: `rword:${m[0]}`, w: 180 })}</div>`).join('')}</div>`));
    o.push(KIT.fill('write', lv === 2 ? 'Schreib einen Satz mit „Garten“.' : 'Schreib Wörter, in denen du ein r fast nicht hörst.', lv === 2 ? 'Das freie Feld: Ein Satz, in dem „Garten“ mit r geschrieben ist.' : 'Das freie Feld: Wörter wie Korb, Stern, Kerze, Wurst. Jedes richtige Wort zählt.', 70));
  }
  return done(o, 'Hörst du das r?', 'Nach einem Vokal klingt das r oft wie ein a (Garten, Korb) und am Wortende wie -a (Eimer). Die Kinder sprechen deutlich und hören genau: -er oder -a am Ende, das r in der Wortmitte nicht vergessen.', 'Sprechen Sie die Wörter übertrieben deutlich: Gar-ten, Ei-mer.');
}

/* ================================================================ G2-985 Lernwörter nach Strategien */
const SW4 = ['schwingen', 'verlängern', 'ableiten', 'merken'];
const wordRows = (rng, n) => { const by = 'svam'.split('').map((k) => D.WORDS2.filter((x) => x[1] === k)); const ks = rng.shuffle([0, 1, 2, 3, rng.int(0, 3), rng.int(0, 3)]).slice(0, n); return ks.map((k) => { const w = by[k].splice(rng.int(0, by[k].length - 1), 1)[0]; return { q: w[0], c: k, calc: `strat2:${w[0]}` }; }); };
function lernwoerter(lv, rng) {
  const o = [];
  o.push(sec('Welche Strategie hilft bei dem Wort? Kreuze an.', () => P.sortTable(wordRows(rng, lv === 1 ? 4 : 5), SW4, { colW: 100 })));
  o.push(sec('Rechtschreibgespräch: Was sagst du? Kreuze an.', () => P.mcCards(rng, take(rng, D.TALK2, lv === 1 ? 1 : 2), { kind: 'tick', vertical: true })));
  o.push(KIT.fill('write', lv === 3 ? 'Erkläre einem Kind, wie du „Wald“ richtig schreibst.' : 'Schreib drei Lernwörter und die Strategie dazu.', lv === 3 ? 'Das freie Feld: Verlängern: „Wälder“, man hört das d.' : 'Das freie Feld: Drei Wörter mit passender Strategie. Eigene Wörter zählen.', 70));
  return done(o, 'Lernwörter nach Strategien', 'Die Kinder ordnen Lernwörter einer Rechtschreibstrategie zu: schwingen (Mitsprechwörter), verlängern (Hund – Hunde), ableiten (Bäume – Baum), merken (Vogel, Uhr) und sprechen im Rechtschreibgespräch darüber, warum ein Wort so geschrieben wird.', 'Jedes Wort hat eine schwierige Stelle; fragen Sie: „Wo musst du aufpassen?“');
}

const MODES = { webseite, beobachten, kannschon, rueckmeldung, koerpersprache, zuhoeren, erklaeren, rolle, adjektive, rhoeren, lernwoerter };
module.exports = { MODES };
