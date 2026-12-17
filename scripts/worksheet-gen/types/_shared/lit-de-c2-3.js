/**
 * lit-de-c2-3.js — the Klasse-3 pages of Batch DE-LIT-C2 (German Deutsch, 2026-12-17). One mode per type; each mode
 * builds a level (1-3) of the child's page and the teacher's page. Words, texts and facts: data/literacy/lit-de-c2-3.js.
 * Every page ends with a flexible writing or drawing field, so the page fills its body.
 */
'use strict';
const KIT = require('./lit-de-c2-kit.js');
const P = require('./lit-de-c2-parts.js');
const ART = require('./lit-de-c2-art.js');
const D = require('../../data/literacy/lit-de-c2-3.js');

const { W, K, esc } = KIT;
const take = (rng, a, n) => rng.shuffle(a.slice()).slice(0, n);
/** a part: its heading, then its body (built after the heading, so the labels carry the part's number) */
const sec = (title, fn) => KIT.part(title) + fn();
const col = (items, gap = 6) => `<div style="display:flex;flex-direction:column;gap:${gap}px">${items.join('')}</div>`;
const done = (html, title, aim, hint = '', gap = 10) => ({ html: html.join(''), gap, extraPages: KIT.teacher(title, aim, hint) });
const sentH = (html, w) => K.wrap(html, w, 16, 21);
const hi = (s) => `<b style="font-weight:900;color:#146B5E;text-decoration:underline">${esc(s)}</b>`;
/** one closed item whose options keep their order (categories): sentence and options in a card */
function fixedItem(q, opts, right, { calc = null, kind = 'chip', row = null, qHtml = null, vertical = false } = {}) {
  const p = KIT.pick(opts, right, { kind, calc, gap: kind === 'tick' ? (vertical ? 6 : 14) : 8, vertical });
  const ow = P.optsW(opts, kind);
  const isRow = row === null ? (!vertical && ow < 360) : row;
  const qw = isRow ? W - 32 - ow - 20 : W - 32;
  const qa = qHtml !== null ? sentH(qHtml, qw) : (q ? KIT.sent(q, qw) : '');
  if (isRow) return KIT.cardAuto(`<div style="display:flex;align-items:center;gap:12px">${qa}<div style="margin-left:auto">${p}</div></div>`, 'padding:6px 14px');
  return KIT.cardAuto(`${qa}${p}`, 'padding:6px 14px');
}
/** a card: a sentence (html) and an answer box at its end */
const boxRow = (html, key, calc, bw = null) => KIT.cardAuto(`<div style="display:flex;align-items:center;gap:10px">${html}<div style="margin-left:auto">${KIT.ans(key, { calc, w: bw })}</div></div>`, 'padding:6px 14px');
/** a card: a label and one writing row (an open task) */
const labelWrite = (label, w = W - 32, lw = 150) => KIT.cardAuto(`<div style="display:flex;align-items:center;gap:10px">${KIT.sent(label, lw)}${KIT.write(1, w - lw - 10, null, 38)}</div>`, 'padding:4px 14px');

/* ================================================================ G3-469 Kindersuchmaschine */
function hitsCard(rng, h, asks) {
  const kinds = rng.shuffle(['ok', 'ad', 'other']);
  const list = kinds.map((k) => Object.assign({}, h[k], { ad: k === 'ad', kind: k }));
  const Q = { ok: 'Welcher Treffer beantwortet die Frage?', ad: 'Welcher Treffer ist Werbung?', other: 'Welcher Treffer beantwortet eine andere Frage?' };
  const rows = asks.map((a) => `<div style="display:flex;align-items:center;gap:12px">${KIT.sent(Q[a], 420)}<div style="margin-left:auto">${KIT.pick(['A', 'B', 'C'], kinds.indexOf(a), { calc: `hit:${a}` })}</div></div>`).join('');
  return KIT.cardAuto(`${sentH(`Frage: ${hi(h.q)}`, W - 32)}${ART.hitList(list, W - 32)}${rows}`, 'padding:8px 14px');
}
function suche(lv, rng) {
  const o = [];
  const h = rng.pick(D.HITS);
  const sw = take(rng, D.SEARCH_WORDS.filter((x) => x.q !== h.q), 2);
  if (lv === 1) {
    o.push(sec('Welche Suchwörter passen am besten? Kreise sie ein.', () => P.mcCards(rng, sw, { layout: 'stack' })));
    o.push(sec('Lies die Treffer. Kreise den richtigen Buchstaben ein.', () => hitsCard(rng, h, ['ok'])));
    o.push(sec('Schreib eine eigene Frage und Suchwörter dazu.', () => KIT.fill('write', '', 'Aufgabe 3: Eine echte Frage und zwei oder drei Suchwörter, die das Tier oder die Sache und das Gefragte nennen.', 80)));
  } else if (lv === 2) {
    o.push(sec('Lies die Frage und die Treffer. Kreise ein.', () => hitsCard(rng, h, ['ok', 'ad'])));
    o.push(sec('Welche Suchwörter passen am besten? Kreise sie ein.', () => P.mcCards(rng, sw, { layout: 'stack' })));
    o.push(sec('Schreib die Antwort auf die Frage aus Aufgabe 1.', () => KIT.fill('write', '', `Aufgabe 3: Ein ganzer Satz mit der Antwort aus dem richtigen Treffer (${h.note}). Eigene Worte zählen.`, 80)));
  } else {
    o.push(sec('Schreib zu jeder Frage zwei oder drei Suchwörter.', () => col(sw.map((x) => labelWrite(x.q, W - 32, 330)))));
    KIT.note(`Aufgabe 1: Gute Suchwörter nennen die Sache und das Gefragte, z. B. „${sw[0].r}“ und „${sw[1].r}“; ein einzelnes, sehr allgemeines Wort reicht nicht.`);
    o.push(sec('Lies die Frage und die Treffer. Kreise ein.', () => hitsCard(rng, h, ['ok', 'ad', 'other'])));
    o.push(sec('Schreib die Antwort auf die Frage aus Aufgabe 2.', () => KIT.fill('write', '', `Aufgabe 3: Ein ganzer Satz mit der Antwort aus dem richtigen Treffer (${h.note}).`, 70)));
  }
  return done(o, 'Kindersuchmaschine', 'Die Kinder wählen treffende Suchwörter für eine Frage, lesen eine Trefferliste einer Kindersuchmaschine und unterscheiden den passenden Treffer von Werbung und von Treffern zu einer anderen Frage. Zeigen Sie dazu nach Möglichkeit eine echte Kindersuchmaschine (z. B. fragFINN oder Blinde Kuh).', 'Werbung erkennt man am Hinweis „Anzeige“ und daran, dass sie etwas verkaufen will.');
}

/* ================================================================ G3-468 Quellen prüfen */
const KIND3 = ['Information', 'Werbung', 'Meinung'];
const srcRows = (list) => list.flatMap((s) => [{ q: s.info, c: 0 }, { q: s.ad, c: 1 }, { q: s.op, c: 2 }]);
const twoSources = (s, o = {}) => col([P.textCard('Kinderlexikon', [s.lex.replace(/^Kinderlexikon: /, '')], { numbered: false, ...o }), P.textCard(s.book.replace(/: .*/, ''), [s.book.replace(/^[^:]*: /, '')], { numbered: false, ...o })]);
function quellen(lv, rng) {
  const o = [];
  if (lv === 1) {
    const two = take(rng, D.SOURCES, 2);
    o.push(sec('Information, Werbung oder Meinung? Kreuze an.', () => P.sortTable(rng.shuffle(srcRows(two)), KIND3, { colW: 104 })));
    o.push(sec(`Wem glaubst du bei der Frage: ${two[0].q}`, () => KIT.fill('write', 'Schreib, warum.', 'Aufgabe 2: Das Kind wählt die Information aus dem Buch und begründet (z. B. „Das steht in einem Sachbuch“, „Werbung will etwas verkaufen“, „Das ist nur eine Meinung“).', 80)));
  } else if (lv === 2) {
    const three = take(rng, D.SOURCES, 3);
    const rows = rng.shuffle([{ q: three[0].info, c: 0 }, { q: three[1].ad, c: 1 }, { q: three[2].op, c: 2 }]);
    o.push(sec('Information, Werbung oder Meinung? Kreuze an.', () => P.sortTable(rows, KIND3, { colW: 104 })));
    const s = rng.pick(D.TWO_SOURCES);
    o.push(sec(`Zwei Quellen ${s.zu}: Was steht in beiden?`, () => col([twoSources(s, { size: 15, lh: 21 }), P.mcCards(rng, [{ q: '', r: s.both, w: [s.onlyBook, s.onlyLex] }], { kind: 'tick', vertical: true })])));
    o.push(sec('Was hast du Neues erfahren? Schreib einen Satz.', () => KIT.fill('write', '', `Aufgabe 3: Ein Satz mit einer Information aus einer der beiden Quellen ${s.ueber}.`, 70)));
  } else {
    const s = rng.pick(D.TWO_SOURCES);
    o.push(sec(`Lies die zwei Quellen ${s.zu}.`, () => twoSources(s)));
    const rows = rng.shuffle([{ q: s.both, c: 0 }, { q: s.onlyBook, c: 1 }, { q: s.onlyLex, c: 2 }]);
    o.push(sec('Wo steht das? Kreuze an.', () => P.sortTable(rows, ['in beiden Quellen', 'nur im Sach|buch', 'nur im Kinder|lexikon'], { colW: 112, headH: 46 })));
    o.push(sec('Warum liest du besser in zwei Quellen nach?', () => KIT.fill('write', '', 'Aufgabe 3: Eine Begründung, z. B. „Dann kann ich prüfen, ob es stimmt“ oder „In jeder Quelle steht etwas anderes“. Eigene Worte zählen.', 80)));
  }
  return done(o, 'Quellen prüfen', 'Die Kinder unterscheiden Information (aus einem Sachbuch oder Lexikon), Werbung (will etwas verkaufen) und Meinung (sagt, was jemand mag oder denkt). Ab Stufe 2 vergleichen sie zwei Quellen zum selben Thema.', 'Sammeln Sie mit der Klasse Merkmale von Werbung: Ausrufezeichen, „jetzt kaufen“, Preise, „der beste“.', 6);
}

/* ================================================================ G3-467 Medien als Werkzeug */
const devOpt = (k, pic) => (pic ? { html: KIT.fig(D.DEV[k], 64), text: D.DEV_NAME[k] } : D.DEV_NAME[k]);
const devItems = (rng, n, pic) => take(rng, D.DEVICES, n).map((x) => ({ q: x.q, r: devOpt(x.r, pic), w: x.w.map((k) => devOpt(k, pic)), calc: `dev:${x.need}` }));
const SHOW2 = ['informieren', 'unterhalten'];
const showRows = (rng, n) => P.mixRows(rng, take(rng, D.SHOWS, n).map((x) => ({ q: x.q, c: SHOW2.indexOf(x.r) })), (r) => r.c === 0);
function medien(lv, rng) {
  const o = [];
  if (lv === 1) {
    o.push(sec('Welches Gerät hilft dir? Kreuze an.', () => P.mcCards(rng, devItems(rng, 2, true), { layout: 'row' })));
    o.push(sec('Was will die Sendung vor allem? Kreuze an.', () => P.sortTable(showRows(rng, 3), SHOW2, { colW: 112 })));
    o.push(sec('Wofür benutzt du ein Tablet oder einen Computer?', () => KIT.fill('write', '', 'Aufgabe 3: Ein Satz, wofür das Kind das Gerät nutzt (lernen, suchen, schreiben, spielen …). Jede ehrliche Antwort zählt.', 80)));
  } else if (lv === 2) {
    o.push(sec('Welches Gerät hilft dir? Kreise es ein.', () => P.mcCards(rng, devItems(rng, 3, false), { layout: 'stack' })));
    o.push(sec('Was will die Sendung vor allem? Kreuze an.', () => P.sortTable(showRows(rng, 4), SHOW2, { colW: 112 })));
    o.push(sec('Welche Medien nutzt du? Schreib auf, wofür.', () => KIT.fill('write', '', 'Aufgabe 3: Ein oder zwei Medien und wofür das Kind sie nutzt. Jede ehrliche Antwort zählt.', 70)));
  } else {
    o.push(sec('Was will die Sendung vor allem? Kreuze an.', () => P.sortTable(showRows(rng, 3), SHOW2, { colW: 112 })));
    o.push(sec('Welches Gerät hilft dir? Kreise es ein.', () => P.mcCards(rng, devItems(rng, 2, false), { layout: 'stack' })));
    o.push(sec('Medien als Werkzeug: Was nutzt du wofür?', () => col([labelWrite('um etwas zu lernen:', W - 32, 200), labelWrite('um jemandem etwas mitzuteilen:', W - 32, 260)])));
    KIT.note('Aufgabe 3: Je ein passendes Medium mit einem kurzen Grund (z. B. „ein Sachbuch, weil …“, „ein Telefon, weil …“). Eigene Antworten zählen.');
    o.push(KIT.fill('write', 'Was machst du gern ohne Bildschirm? Schreib es auf.', 'Das freie Feld: Eigene Antworten zählen.', 70));
  }
  return done(o, 'Medien als Werkzeug', 'Die Kinder ordnen Geräte und Medien dem Zweck zu, für den sie sie brauchen (sprechen, schreiben, suchen, lesen, hören), und unterscheiden Sendungen, die informieren, von Sendungen, die unterhalten.', 'Sprechen Sie darüber, dass viele Sendungen beides wollen; auf dem Blatt geht es darum, was die Sendung vor allem will.');
}

/* ================================================================ G3-466 Lesestrategien */
const stratItems = (rng, n) => take(rng, D.STRAT_ITEMS, n).map((x) => ({ q: x.q, r: D.STRAT[x.r], w: x.w.map((k) => D.STRAT[k]) }));
function strategie(lv, rng) {
  const o = [];
  const HK = ['Fach|wort', 'Dialekt|wort', 'langer Satz'];
  if (lv === 1) {
    o.push(sec('Was hilft dir beim Lesen? Kreuze an.', () => P.mcCards(rng, stratItems(rng, 3), { kind: 'tick', vertical: true })));
    o.push(sec('Welche Lesestrategie hilft dir am meisten? Warum?', () => KIT.fill('write', '', 'Aufgabe 2: Eine Strategie und ein Grund. Jede begründete Antwort zählt.', 80)));
  } else if (lv === 2) {
    const short = take(rng, D.HAKT_ITEMS.filter((x) => x.r !== 'lang'), 2), long = rng.pick(D.HAKT_ITEMS.filter((x) => x.r === 'lang'));
    const rows = rng.shuffle(short.concat([long])).map((x) => ({ q: x.s, c: ['fremd', 'dialekt', 'lang'].indexOf(x.r) }));
    o.push(sec('Wo hakt es beim Lesen? Kreuze an.', () => P.sortTable(rows, HK, { colW: 104 })));
    o.push(sec('Was hilft dir hier? Kreuze an.', () => P.mcCards(rng, stratItems(rng, 1), { kind: 'tick', vertical: true })));
    const words = short.map((x) => x.word);
    o.push(sec(`Was bedeutet „${words[0]}“? Frag nach oder schlag nach.`, () => KIT.fill('write', '', `Aufgabe 3: Die Bedeutung in eigenen Worten (${MEAN[words[0]]}).`, 70)));
  } else {
    const rows = P.mixRows(rng, take(rng, D.HAKT_ITEMS.filter((x) => x.r !== 'lang'), 4).map((x) => ({ q: x.s, c: x.r === 'fremd' ? 0 : 1 })), (r) => r.c === 0);
    o.push(sec('Fachwort oder Dialektwort? Kreuze an.', () => P.sortTable(rows, ['Fach|wort', 'Dialekt|wort'], { colW: 116 })));
    const long = rng.pick(D.HAKT_ITEMS.filter((x) => x.r === 'lang'));
    o.push(sec('Lies den langen Satz langsam. Beantworte die Frage.', () => KIT.cardAuto(`${KIT.sent(long.s, W - 32)}${sentH(hi(long.ask), W - 32)}${KIT.write(1, W - 32, null, 38)}`, 'padding:8px 14px')));
    KIT.note(`Aufgabe 2: ${ANSWER[long.ask]}`);
    o.push(sec('Was tust du, wenn du ein Wort nicht verstehst?', () => KIT.fill('write', '', 'Aufgabe 3: Eine passende Strategie (nachschlagen, nachfragen, weiterlesen und aus dem Satz erschließen). Eigene Worte zählen.', 70)));
  }
  return done(o, 'Lesestrategien: Wo hakt es?', 'Die Kinder erkennen, warum ein Text schwer ist (ein Fachwort, ein Dialektwort, ein sehr langer Satz), und wählen eine passende Lesestrategie: Überschrift und Bilder ansehen, nachschlagen, noch einmal langsam lesen, Schlüsselwörter markieren.', 'Legen Sie ein Kinderwörterbuch bereit.');
}
const MEAN = { Karnivore: 'Fleischfresser', Amphibie: 'ein Lurch, der im Wasser und an Land lebt', Mikrobe: 'ein winziges Lebewesen', Grumbeere: 'Kartoffeln', Nischel: 'Kopf', Bemme: 'Butterbrot' };
const ANSWER = {
  'Wer will losgehen, und was hat er vergessen?': 'Tim will losgehen; seine Schultasche steht noch im Keller.',
  'Warum liefen die Kinder zum Haus?': 'Weil es in der Nacht plötzlich stark zu regnen begann.',
  'Was erklärte die Bäuerin, bevor die Kinder in den Stall durften?': 'Sie erklärte die wichtigsten Regeln.',
};

/* ================================================================ G3-465 Lesedetektiv */
const ST3 = ['stimmt', 'stimmt nicht', 'steht nicht im Text'];
function detektiv(lv, rng) {
  const o = [];
  const T = rng.pick(D.DETECTIVE);
  o.push(sec('Lies den Text genau.', () => P.textCard(T.title, T.s)));
  const tf = T.st.filter((x) => x[0] !== 'x');
  if (lv === 1) {
    const nT = rng.int(1, 3);
    const rows = P.mixRows(rng, take(rng, tf.filter((x) => x[0] === 't'), nT).concat(take(rng, tf.filter((x) => x[0] === 'f'), 4 - nT)).map((x) => ({ q: x[2], c: x[0] === 't' ? 0 : 1 })), (r) => r.c === 0);
    o.push(sec('Stimmt das? Kreuze an.', () => P.sortTable(rows, ST3.slice(0, 2), { colW: 112 })));
    o.push(sec('Schreib eine Frage zum Text für ein anderes Kind.', () => KIT.fill('write', '', 'Aufgabe 3: Eine Frage, deren Antwort im Text steht.', 80)));
  } else {
    const ts = take(rng, T.st.filter((x) => x[0] === 't'), 3);
    const pool = [ts[0], rng.pick(T.st.filter((x) => x[0] === 'f')), rng.pick(T.st.filter((x) => x[0] === 'x'))];
    const rows = rng.shuffle(lv === 2 ? pool : take(rng, pool, 2)).map((x) => ({ q: x[2], c: 'tfx'.indexOf(x[0]) }));
    o.push(sec('Stimmt das? Steht es überhaupt im Text? Kreuze an.', () => P.sortTable(rows, ['stimmt', 'stimmt nicht', 'steht nicht im Text'], { colW: 100, headH: 46 })));
    if (lv === 2) {
      o.push(sec('In welchem Satz steht das? Schreib die Nummer.', () => col(ts.slice(1).map((x) => boxRow(KIT.sent(x[2], W - 110), x[1], 'satz')))));
      o.push(sec('Schreib eine Frage zum Text für ein anderes Kind.', () => KIT.fill('write', '', 'Aufgabe 4: Eine Frage, deren Antwort im Text steht.', 70)));
    } else {
      const inf = T.inf;
      o.push(sec('Das steht nicht wörtlich da. Kreuze an.', () => KIT.cardAuto(`${KIT.sent(inf.q, W - 32)}${(() => { const pos = rng.int(0, 2); const { opts, right } = KIT.place(rng, inf.r, inf.w, pos); return KIT.pick(opts, right, { kind: 'tick', vertical: true, gap: 6 }); })()}<div style="display:flex;align-items:center;gap:10px">${KIT.sent('Der Hinweis steht in Satz', 230)}${KIT.ans(inf.n, { calc: 'satz-inf' })}</div>`, 'padding:6px 14px')));
      o.push(sec('Schreib eine eigene Frage zum Text.', () => KIT.fill('write', '', 'Aufgabe 4: Eine Frage, deren Antwort im Text steht oder sich aus dem Text erschließen lässt.', 70)));
    }
  }
  return done(o, 'Lesedetektiv', 'Die Kinder prüfen Aussagen am Text: Stimmt die Aussage, widerspricht ihr der Text, oder steht davon nichts im Text? Sie belegen Aussagen mit der Satznummer und schließen ab Stufe 3 auf etwas, das nicht wörtlich dasteht.', 'Die kleinen Zahlen vor den Sätzen sind die Satznummern.');
}

/* ================================================================ G3-464 Erzählkarte */
const PARTS3 = ['Anfang', 'Höhepunkt', 'Schluss'];
const partRows = (rng, st) => rng.shuffle([{ q: st.s[0], c: 0 }, { q: st.s[3], c: 1 }, { q: st.s[4], c: 2 }]);
function erzaehlkarte(lv, rng) {
  const o = [];
  const [A, B] = take(rng, D.STORIES, 2);
  if (lv === 1 || lv === 2) {
    o.push(sec(`„${A.title}“: Ordne die Sätze. Schreib 1 bis 5.`, () => P.orderCards(rng, A.s, { calcPrefix: 'story' })));
    if (lv === 1) {
      o.push(sec('Anfang, Höhepunkt oder Schluss? Kreuze an.', () => P.sortTable(partRows(rng, B), PARTS3, { colW: 104 })));
      o.push(sec('Male den Höhepunkt der Geschichte aus Aufgabe 1.', () => KIT.fill('draw', '', `Aufgabe 3: Das Bild zeigt den Höhepunkt: ${A.s[3]}`, 90)));
    } else {
      o.push(sec('Deine Erzählkarte: Schreib Stichwörter.', () => col(PARTS3.map((p) => labelWrite(p + ':', W - 32, 110)))));
      KIT.note(`Aufgabe 2: Stichwörter, keine ganzen Sätze; Anfang (wer, wo, wann): Satz 1; Höhepunkt: Satz 4; Schluss: Satz 5.`);
      o.push(sec('Erfinde einen anderen Höhepunkt und Schluss.', () => KIT.fill('write', '', 'Aufgabe 3: Ein neuer Höhepunkt und ein Schluss, der dazu passt. Eigene Ideen zählen.', 70)));
    }
  } else {
    o.push(sec('Anfang, Höhepunkt oder Schluss? Kreuze an.', () => P.sortTable(partRows(rng, B), PARTS3, { colW: 104 })));
    const title = rng.pick(D.STORY_TITLES);
    o.push(sec(`Plane eine Geschichte: „${title}“`, () => col(['Anfang (wer, wo, wann):', 'Hauptteil:', 'Höhepunkt:', 'Schluss:'].map((p) => labelWrite(p, W - 32, 210)))));
    KIT.note('Aufgabe 2: Stichwörter zu allen vier Teilen; der Höhepunkt ist der spannendste Moment, der Schluss löst ihn auf.');
    o.push(sec('Erzähl deine Geschichte einem anderen Kind.', () => KIT.fill('write', 'Was fand das andere Kind gut?', 'Aufgabe 3: Das Kind erzählt mit seiner Erzählkarte frei und notiert eine Rückmeldung. Jede Rückmeldung zählt.', 70)));
  }
  return done(o, 'Erzählkarte', 'Die Kinder erkennen den Aufbau einer Erzählung (Anfang, Hauptteil mit Höhepunkt, Schluss), ordnen Sätze einer Geschichte und planen mit einer Erzählkarte in Stichwörtern, bevor sie frei erzählen.', 'Lassen Sie die Kinder mit der Erzählkarte in der Hand erzählen, nicht vom Blatt ablesen.');
}

/* ================================================================ G3-463 Dialekt, Umgangssprache, Standardsprache */
const REG2 = ['Umgangs|sprache', 'Standard|sprache'];
const regRows = (rng, pool, n) => P.mixRows(rng, P.twoWay(rng, pool, n, (x) => x[1] === 'u').map((x) => ({ q: x[0], c: x[1] === 'u' ? 0 : 1 })), (r) => r.c === 0);
const dialectItems = (rng, n) => take(rng, D.DIALECT, n).map((x) => ({ q: '', pre: sentH(`${hi(x.d)} <span style="font-weight:700;color:#3A3530">(${esc(x.reg)})</span>`, 230), r: x.r, w: x.w }));
function sprache(lv, rng) {
  const o = [];
  if (lv === 1) {
    o.push(sec('Was heißt das in der Standardsprache? Kreise ein.', () => P.mcCards(rng, dialectItems(rng, 4), { layout: 'row' })));
    o.push(sec('Umgangssprache oder Standardsprache? Kreuze an.', () => P.sortTable(regRows(rng, D.REGISTER, 4), REG2, { colW: 120, headH: 46 })));
    o.push(sec('Kennst du ein Wort aus einem Dialekt? Schreib es auf.', () => KIT.fill('write', '', 'Aufgabe 3: Ein Wort aus einem Dialekt oder einer anderen Sprache und was es heißt. Jedes Wort zählt.', 70)));
  } else if (lv === 2) {
    o.push(sec('Was heißt das in der Standardsprache? Kreise ein.', () => P.mcCards(rng, dialectItems(rng, 3), { layout: 'row' })));
    const rows = regRows(rng, D.REGISTER, 4);
    o.push(sec('Umgangssprache oder Standardsprache? Kreuze an.', () => P.sortTable(rows, REG2, { colW: 120, headH: 46 })));
    const u = rng.pick(D.REGISTER.filter((x) => x[1] === 'u' && !rows.some((r) => r.q === x[0])));
    const s = D.REGISTER[D.REGISTER.indexOf(u) + 1][0];
    o.push(sec(`Schreib in Standardsprache: „${u[0]}“`, () => KIT.fill('write', '', `Aufgabe 3: Der Satz in Standardsprache, z. B. „${s}“`, 70)));
  } else {
    o.push(sec('Wo sprichst oder schreibst du wie? Kreuze an.', () => P.sortTable(regRows(rng, D.SITUATIONS_REG, 4), REG2, { colW: 120, headH: 46 })));
    const us = take(rng, D.REGISTER.filter((x) => x[1] === 'u'), 2);
    o.push(sec('Schreib die Sätze in Standardsprache.', () => col(us.map((x) => labelWrite(x[0], W - 32, 300)))));
    KIT.note(`Aufgabe 2: z. B. „${D.REGISTER[D.REGISTER.indexOf(us[0]) + 1][0]}“ und „${D.REGISTER[D.REGISTER.indexOf(us[1]) + 1][0]}“; andere richtige Fassungen zählen auch.`);
    o.push(sec('Was heißt das in der Standardsprache? Kreise ein.', () => P.mcCards(rng, dialectItems(rng, 2), { layout: 'row' })));
    o.push(KIT.fill('write', 'Wann sprichst du Umgangssprache, wann Standardsprache?', 'Das freie Feld: Eine Erklärung mit Beispielen (Pause, Familie / Brief, Vortrag). Eigene Worte zählen.', 70));
  }
  return done(o, 'Dialekt, Umgangssprache, Standardsprache', 'Die Kinder lernen, dass es Dialektwörter (z. B. Bemme, Gugummer, Pänz), Umgangssprache (unter Freunden, in der Familie) und Standardsprache (in der Schule, in Briefen, bei Vorträgen) gibt, und übertragen Sätze in die Standardsprache.', 'Fragen Sie nach Dialektwörtern, die die Kinder aus ihren Familien kennen: Dialekt ist kein Fehler, sondern eine eigene Sprachform.');
}

/* ================================================================ G3-462 Theater */
const noiseItems = (rng, n) => take(rng, D.NOISES, n).map((x) => ({ q: x.r, r: x.n, w: take(rng, D.NOISES.filter((y) => y !== x).map((y) => y.n), 2) }));
const moodItems = (rng, n) => take(rng, D.MOOD, n).map((x) => ({ q: `${x.scene} Es soll ${x.want} klingen.`, r: x.r, w: x.w }));
function roleBlock(rng, R) {
  const qs = [[`Was wünscht ${R.pr} sich?`, R.wish], [`Wovor hat ${R.pr} Angst?`, R.fear]];
  return col([P.textCard(`Rollenbiografie: ${R.name}`, [R.text], { numbered: false }), P.mcCards(rng, qs.map(([q, a]) => ({ q, r: a[0], w: a[1] })), { layout: 'stack' })]);
}
function theater(lv, rng) {
  const o = [];
  if (lv === 1) {
    o.push(sec('Welches Geräusch machst du so? Kreise ein.', () => P.mcCards(rng, noiseItems(rng, 3), { layout: 'auto' })));
    o.push(sec('Welche Geräusche passen zur Szene? Kreuze an.', () => P.mcCards(rng, moodItems(rng, 1), { kind: 'tick', vertical: true })));
    o.push(sec('Welches Geräusch willst du machen? Womit?', () => KIT.fill('write', '', 'Aufgabe 3: Ein Geräusch und ein Gegenstand, mit dem man es machen kann. Eigene Ideen zählen.', 70)));
  } else if (lv === 2) {
    const R = rng.pick(D.ROLES);
    o.push(sec('Lies die Rollenbiografie. Kreise ein.', () => roleBlock(rng, R)));
    o.push(sec('Welches Geräusch machst du so? Kreise ein.', () => P.mcCards(rng, noiseItems(rng, 2), { layout: 'auto' })));
    o.push(sec(`Wie bewegt sich ${R.name}? Wie spricht ${R.pr}?`, () => KIT.fill('write', '', 'Aufgabe 3: Zwei Ideen zu Bewegung und Stimme, die zur Rollenbiografie passen. Eigene Ideen zählen.', 70)));
  } else {
    const R = rng.pick(D.ROLES);
    o.push(sec('Welche Geräusche passen zur Szene? Kreuze an.', () => P.mcCards(rng, moodItems(rng, 1), { kind: 'tick', vertical: true })));
    o.push(sec('Lies die Rollenbiografie. Kreise ein.', () => roleBlock(rng, R)));
    o.push(sec('Schreib eine Rollenbiografie für eine eigene Figur.', () => KIT.fill('write', 'Name, Alter, Wunsch, Angst', 'Aufgabe 3: Name, Alter, ein Wunsch und eine Angst der Figur in ganzen Sätzen. Eigene Ideen zählen.', 70)));
  }
  return done(o, 'Theater: Rolle und Geräusche', 'Die Kinder bereiten ein Theaterspiel vor: Sie lesen eine Rollenbiografie (wer die Figur ist, was sie will, wovor sie Angst hat) und überlegen, mit welchen Geräuschen sie eine Stimmung hörbar machen.', 'Probieren Sie die Geräusche mit Reis, Backblech, Bechern und Butterbrotpapier gemeinsam aus.');
}

/* ================================================================ G3-461 Leseinteressen: Umfrage */
function counts(rng, n) {
  // one class: never more than 28 children in all (fix round 2026-12-17)
  for (let k = 0; k < 400; k++) { const c = Array.from({ length: n }, () => rng.int(2, 9)); const mx = Math.max(...c), mn = Math.min(...c); if (c.reduce((p, q) => p + q, 0) <= 28 && c.filter((x) => x === mx).length === 1 && c.filter((x) => x === mn).length === 1 && new Set(c).size >= n - 1) return c; }
  return [3, 7, 5, 9, 4, 6].slice(0, n);
}
function tallyTable(genres, cs, rowH = 40) {
  const rows = genres.map((g, i) => `<div style="display:flex;align-items:center;gap:10px;height:${rowH}px;border-top:${i ? '1.5px solid #C8BFAE' : '0'}"><div style="width:150px">${KIT.t(g)}</div><div style="width:260px;display:flex;align-items:center">${ART.tally(cs[i])}</div>${KIT.ans(cs[i], { calc: 'tally' })}</div>`);
  return KIT.cardAuto(`<div style="display:flex;gap:10px;height:24px"><div style="width:150px">${KIT.small('Lieblingsbücher')}</div><div style="width:260px">${KIT.small('Strichliste')}</div>${KIT.small('Zahl')}</div>${rows.join('')}`, 'padding:6px 14px;gap:0');
}
function umfrage(lv, rng) {
  const o = [];
  const n = lv === 1 ? 4 : 5;
  const gs = take(rng, D.GENRES, n), cs = counts(rng, n);
  o.push(sec('Umfrage: Was lest ihr am liebsten? Zähl die Striche.', () => tallyTable(gs, cs, lv === 3 ? 35 : 40))); // level 3 makes room for two writing lines
  const mx = cs.indexOf(Math.max(...cs)), mn = cs.indexOf(Math.min(...cs));
  const pickG = (q, right, calc) => { const others = take(rng, gs.filter((g, i) => i !== right), 2); const pos = rng.int(0, 2); const { opts, right: r } = KIT.place(rng, gs[right], others, pos); return KIT.cardAuto(`<div style="display:flex;align-items:center;gap:12px">${KIT.sent(q, 300)}<div style="margin-left:auto">${KIT.pick(opts, r, { calc })}</div></div>`, 'padding:6px 14px'); };
  if (lv === 1) {
    o.push(sec('Lies die Strichliste. Kreise ein.', () => pickG('Was lesen die meisten Kinder am liebsten?', mx, 'most')));
    o.push(sec('Mach eine Umfrage in deiner Klasse: eine Strichliste.', () => KIT.fill('draw', '', 'Aufgabe 3: Eine Strichliste mit Fünferbündeln zu einer eigenen Frage.', 90)));
  } else if (lv === 2) {
    o.push(sec('Lies die Strichliste. Kreise ein.', () => col([pickG('Was lesen die meisten Kinder am liebsten?', mx, 'most'), pickG('Was lesen die wenigsten Kinder am liebsten?', mn, 'least')])));
    const b = rng.pick(D.BOOKTIPS);
    o.push(sec('Welches Buch empfiehlst du? Kreuze an.', () => P.mcCards(rng, [{ q: b.kid, r: b.r, w: b.w }], { kind: 'tick', vertical: true })));
  } else {
    const a = rng.pick([...cs.keys()].filter((i) => i !== mx));
    const tot = cs.reduce((p, q) => p + q, 0);
    o.push(sec('Rechne mit der Strichliste.', () => col([boxRow(KIT.sent(`Wie viele Kinder mehr haben „${gs[mx]}“ gewählt als „${gs[a]}“?`, W - 110), cs[mx] - cs[a], `diff:${cs[mx]}:${cs[a]}`), boxRow(KIT.sent('Wie viele Kinder wurden insgesamt gefragt?', W - 110), tot, `sum:${cs.join(',')}`)])));
    const bt = take(rng, D.BOOKTIPS, 1);
    o.push(sec('Welches Buch empfiehlst du? Kreuze an.', () => P.mcCards(rng, bt.map((x) => ({ q: x.kid, r: x.r, w: x.w })), { kind: 'tick', vertical: true })));
    o.push(sec('Was liest du am liebsten? Schreib zwei Sätze.', () => KIT.fill('write', '', 'Aufgabe 4: Zwei Sätze über eigene Leseinteressen mit Begründung. Eigene Antworten zählen.', 70)));
  }
  return done(o, 'Leseinteressen: eine Umfrage', 'Die Kinder lesen eine Strichliste zu den Leseinteressen einer Klasse aus (Fünferbündel), vergleichen die Ergebnisse und empfehlen Bücher passend zu den Interessen eines Kindes.', 'Machen Sie die Umfrage anschließend in Ihrer Klasse und hängen Sie das Ergebnis in der Leseecke aus.', 8);
}

/* ================================================================ G3-460 Vortrag vorbereiten */
const HELP2 = ['hilft', 'hilft nicht'];
const postureRows = (rng, n) => P.mixRows(rng, P.twoWay(rng, D.POSTURE, n, (x) => x[1]).map((x) => ({ q: x[0], c: x[1] ? 0 : 1 })), (r) => r.c === 0);
function vortrag(lv, rng) {
  const o = [];
  const cue = (c) => P.mcCards(rng, [{ q: `Dein Thema: ${c.topic}. Welche Karte ist eine gute Stichwortkarte?`, r: c.r, w: c.w }], { kind: 'tick', vertical: true });
  if (lv === 1) {
    o.push(sec('Was hilft beim Vortragen? Kreuze an.', () => P.sortTable(postureRows(rng, 5), HELP2, { colW: 112 })));
    o.push(sec('Was zeigst du beim Vortrag? Kreuze an.', () => P.mcCards(rng, take(rng, D.MEANS, 2), { kind: 'tick', vertical: true })));
    o.push(sec('Male dich, wie du vor der Klasse stehst.', () => KIT.fill('draw', '', 'Aufgabe 3: Das Bild zeigt eine gute Haltung (fest stehen, zu den Zuhörern schauen).', 70)));
  } else if (lv === 2) {
    o.push(sec('Was hilft beim Vortragen? Kreuze an.', () => P.sortTable(postureRows(rng, 4), HELP2, { colW: 112 })));
    o.push(sec('Stichwortkarten. Kreuze an.', () => cue(rng.pick(D.CUECARDS))));
    o.push(sec('Schreib eine Stichwortkarte zu deinem Lieblingstier.', () => KIT.fill('write', '', 'Aufgabe 3: Nur Stichwörter, keine ganzen Sätze; drei bis fünf Stichwörter zum Tier.', 70)));
  } else {
    o.push(sec('Stichwortkarten. Kreuze an.', () => cue(rng.pick(D.CUECARDS))));
    o.push(sec('Was zeigst du beim Vortrag? Kreuze an.', () => P.mcCards(rng, take(rng, D.MEANS, 1), { kind: 'tick', vertical: true })));
    o.push(sec('Plane deinen Vortrag.', () => col([labelWrite('Thema:', W - 32, 80), labelWrite('Stichwörter:', W - 32, 120), labelWrite('Das zeige ich:', W - 32, 140)])));
    KIT.note('Aufgabe 3: Ein Thema, drei bis fünf Stichwörter und ein passendes Anschauungsmittel. Eigene Ideen zählen.');
    o.push(KIT.fill('write', 'Wie fängst du an? Schreib deinen ersten Satz.', 'Das freie Feld: Ein Einstiegssatz, der das Thema nennt.', 70));
  }
  return done(o, 'Einen Vortrag vorbereiten', 'Die Kinder bereiten einen kurzen Vortrag vor: Sie schreiben Stichwortkarten statt ganzer Sätze, wählen ein passendes Anschauungsmittel und üben eine gute Haltung (fest stehen, Blickkontakt, laut und langsam sprechen).', 'Üben Sie den Vortrag zuerst in Partnerarbeit.', 8);
}

/* ================================================================ G3-459 Handschrift-Check */
const GOOD2 = ['gut', 'nicht gut'];
const FAULTS = Object.keys(D.HW_FAULT), FAULT_T = FAULTS.map((k) => D.HW_FAULT[k]);
const toolItems = (rng, n) => take(rng, D.TOOL_ITEMS, n).map((x) => ({ q: x.q, r: D.TOOLS[x.r], w: x.w.map((k) => D.TOOLS[k]) }));
const SCRIPT3 = ['Großbuchstaben (Blockschrift)', 'Druckschrift', 'Schreibschrift'];
function hwItems(rng, n, row) {
  const fs = take(rng, FAULTS, n), ss = take(rng, D.HW_SENT, n);
  return col(fs.map((f, i) => { const p = KIT.pick(FAULT_T, FAULTS.indexOf(f), { kind: 'tick', vertical: true, gap: 4, calc: `hw:${f}` }); const smp = ART.hwSample(ss[i], f, rng, row ? 300 : W - 40); return KIT.cardAuto(row ? `<div style="display:flex;align-items:center;gap:16px">${smp}${p}</div>` : `${smp}${p}`, 'padding:6px 14px'); }));
}
function handschrift(lv, rng) {
  const o = [ART.hwFace()];
  const s = rng.pick(D.HW_SENT);
  if (lv === 1) {
    o.push(sec('Was ist gut beim Schreiben? Kreuze an.', () => P.sortTable(P.mixRows(rng, P.twoWay(rng, D.HABITS, 4, (x) => x[1]).map((x) => ({ q: x[0], c: x[1] ? 0 : 1 })), (r) => r.c === 0), GOOD2, { colW: 112 })));
    o.push(sec('Womit schreibst du das? Kreise ein.', () => P.mcCards(rng, toolItems(rng, 2), { layout: 'stack' })));
    o.push(sec(`Schreib in deiner schönsten Schrift: ${s}`, () => KIT.fill('write', '', 'Aufgabe 3: Der Satz gut lesbar, auf der Linie, mit Abständen zwischen den Wörtern.', 70)));
  } else if (lv === 2) {
    o.push(sec('Was stimmt nicht an dieser Schrift? Kreuze an.', () => hwItems(rng, 2, true)));
    o.push(sec('Welche Schrift passt? Kreise ein.', () => col(take(rng, D.SCRIPTS, 2).map((x) => fixedItem(x.q, SCRIPT3, SCRIPT3.indexOf(x.r), { row: false, calc: 'script' })))));
    o.push(sec(`Schreib den Satz flüssig und gut lesbar: ${s}`, () => KIT.fill('write', '', 'Aufgabe 3: Der Satz flüssig in der Schulschrift der Klasse (Schreibschrift oder Grundschrift), gleich groß, auf der Linie, mit Wortabständen.', 70)));
  } else {
    o.push(sec('Was stimmt nicht an dieser Schrift? Kreuze an.', () => hwItems(rng, 2, true)));
    o.push(sec('Welche Schrift passt? Kreise ein.', () => col(take(rng, D.SCRIPTS, 2).map((x) => fixedItem(x.q, SCRIPT3, SCRIPT3.indexOf(x.r), { row: false, calc: 'script' })))));
    o.push(sec('Womit schreibst du das? Kreise ein.', () => P.mcCards(rng, toolItems(rng, 1), { layout: 'row' })));
    o.push(sec('Schreib ab und prüfe dich: Größe, Lage, Abstand, Linie.', () => KIT.fill('write', s, 'Aufgabe 4: Der Satz in der Schulschrift der Klasse; das Kind prüft selbst die vier Punkte und kreist einen Punkt ein, den es noch üben will.', 70)));
  }
  return done(o, 'Handschrift-Check', 'Die Kinder prüfen Schriftproben in der Schulschrift auf Größe, Lage, Abstände und Linie, wählen die passende Schrift (Großbuchstaben in Blockschrift, Druckschrift, verbundene Schreibschrift) und das passende Schreibgerät und schreiben selbst flüssig und gut lesbar.', lv === 1 ? 'Lassen Sie die Kinder einander beim Schreiben beobachten: Wie sitzen sie, wie halten sie den Stift, wo liegt das Blatt?' : 'Jede Schriftprobe hat genau einen Fehler; lassen Sie die Kinder ihn mit dem Finger zeigen.');
}

/* ================================================================ G3-458 Wortspeicher und Cluster */
function clusterItem(rng, c) {
  const words = take(rng, c.in, 3);
  const pos = rng.int(0, 3);
  const { opts, right } = KIT.place(rng, c.out, words, pos);
  return KIT.cardAuto(`<div style="display:flex;align-items:center;gap:14px"><div class="l2-card" data-dk-box style="padding:4px 14px;border-radius:30px;background:#FBF3E4;flex-shrink:0">${KIT.t(c.w, 18)}</div><div style="margin-left:auto">${KIT.pick(opts, right, { calc: 'cluster' })}</div></div>`, 'padding:6px 14px');
}
const STORE4 = ['Ort', 'Gefühl', 'Verb', 'Satz|anfang'];
const storeRows = (rng, n) => { const by = [0, 1, 2, 3].map((k) => D.STORE.filter((x) => x[1] === k)); const ks = rng.shuffle([0, 1, 2, 3, rng.int(0, 3)]).slice(0, n); return ks.map((k) => { const w = by[k].splice(rng.int(0, by[k].length - 1), 1)[0]; return { q: w[0], c: k }; }); };
const helpItems = (rng, n) => take(rng, D.HELP_ITEMS, n).map((x) => ({ q: x.q, r: D.HELP[x.r], w: x.w.map((k) => D.HELP[k]) }));
function wortspeicher(lv, rng) {
  const o = [];
  const cl = take(rng, D.CLUSTERS, 3);
  if (lv === 1) {
    o.push(sec('Ein Cluster: Welches Wort passt nicht? Kreise es ein.', () => col(cl.slice(0, 2).map((c) => clusterItem(rng, c)))));
    o.push(sec('Ordne den Wortspeicher. Kreuze an.', () => P.sortTable(storeRows(rng, 4), STORE4, { colW: 96 })));
    o.push(sec(`Mach einen Cluster zum Reizwort „${cl[2].w}“.`, () => KIT.fill('draw', '', `Aufgabe 3: Das Reizwort in der Mitte, rundherum Wörter, die dazu passen (z. B. ${cl[2].in.slice(0, 2).join(', ')}).`, 90)));
  } else if (lv === 2) {
    o.push(sec('Ein Cluster: Welches Wort passt nicht? Kreise es ein.', () => clusterItem(rng, cl[0])));
    o.push(sec('Ordne den Wortspeicher. Kreuze an.', () => P.sortTable(storeRows(rng, 5), STORE4, { colW: 96 })));
    o.push(sec('Was hilft dir beim Schreiben? Kreise ein.', () => P.mcCards(rng, helpItems(rng, 2), { layout: 'stack' })));
    o.push(KIT.fill('write', `Spannende Wörter für eine Geschichte über „${cl[1].w}“`, 'Das freie Feld: Wörter für einen Wortspeicher zum Thema. Jedes passende Wort zählt.', 70));
  } else {
    o.push(sec('Was hilft dir beim Schreiben? Kreise ein.', () => P.mcCards(rng, helpItems(rng, 2), { layout: 'stack' })));
    o.push(sec('Ordne den Wortspeicher. Kreuze an.', () => P.sortTable(storeRows(rng, 4), STORE4, { colW: 96 })));
    o.push(sec(`Lege einen Wortspeicher an: „${cl[0].w}“`, () => `<div style="display:flex;flex-wrap:wrap;gap:8px 10px;width:${W}px">${['Orte:', 'Gefühle:', 'Verben:', 'Satzanfänge:'].map((p) => KIT.cardAuto(`${KIT.sent(p, Math.floor((W - 10) / 2) - 24)}${KIT.write(1, Math.floor((W - 10) / 2) - 24, null, 38)}`, `padding:4px 12px;gap:2px;width:${Math.floor((W - 10) / 2)}px`)).join('')}</div>`));
    KIT.note('Aufgabe 3: Zu jedem Fach mindestens zwei passende Wörter. Eigene Wörter zählen.');
    o.push(KIT.fill('write', 'Schreib den ersten Satz deiner Geschichte.', 'Das freie Feld: Ein Satz, der Wörter aus dem Wortspeicher benutzt.', 70));
  }
  return done(o, 'Wortspeicher und Cluster', 'Die Kinder sammeln Ideen und Wörter, bevor sie schreiben: Im Cluster steht das Reizwort in der Mitte, im Wortspeicher werden Wörter nach Orten, Gefühlen, spannenden Verben und Satzanfängen geordnet.', 'Hängen Sie einen Klassen-Wortspeicher auf, den alle ergänzen.');
}

/* ================================================================ G3-457 Bittbrief */
const LP4 = D.LETTER_PARTS;
function bittbrief(lv, rng) {
  const o = [];
  const L = rng.pick(D.LETTERS);
  if (lv === 1) {
    o.push(sec('Ordne die Teile des Briefes. Schreib 1 bis 4.', () => P.orderCards(rng, L.parts, { calcPrefix: 'letter' })));
    o.push(sec('Was passt in einen Brief an die Schulleitung? Kreuze an.', () => P.mcCards(rng, take(rng, D.GREET, 2), { kind: 'tick', vertical: true })));
    o.push(sec('Worum möchtest du deine Schulleitung bitten?', () => KIT.fill('write', '', 'Aufgabe 3: Eine höfliche Bitte in einem ganzen Satz (z. B. mit „Wir möchten Sie bitten …“).', 70)));
  } else if (lv === 2) {
    const rows = P.mixRows(rng, P.twoWay(rng, D.ASK_OR_WHY, 4, (x) => x[1]).map((x) => ({ q: x[0], c: x[1] })), (r) => r.c === 0);
    o.push(sec('Bitte oder Begründung? Kreuze an.', () => P.sortTable(rows, ['Bitte', 'Begründung'], { colW: 116 })));
    o.push(sec('Was passt in einen Brief an die Schulleitung? Kreuze an.', () => P.mcCards(rng, take(rng, D.GREET, 1), { kind: 'tick', vertical: true })));
    o.push(sec('Schreib einen Bittbrief an deine Schulleitung.', () => KIT.fill('write', 'Anrede, Bitte, Begründung, Gruß', 'Aufgabe 3: Alle vier Teile: höfliche Anrede, Bitte, Begründung, Gruß mit Namen. Eigene Bitten zählen.', 90)));
  } else {
    const rows = rng.shuffle(L.parts.map((p, i) => ({ q: p, c: i })));
    o.push(sec('Welcher Teil des Briefes ist das? Kreuze an.', () => P.sortTable(rows, LP4.map((x) => (x === 'Begründung' ? 'Begrün|dung' : x)), { colW: 96 })));
    o.push(sec('Schreib einen Bittbrief an deine Schulleitung.', () => KIT.fill('write', 'Anrede, Bitte, Begründung, Gruß', 'Aufgabe 2: Alle vier Teile in der richtigen Reihenfolge, Sie-Form, mindestens eine Begründung mit „weil“ oder „denn“. Eigene Bitten zählen.', 120)));
  }
  return done(o, 'Ein Bittbrief', 'Die Kinder lernen den Aufbau eines Bittbriefes (Anrede, Bitte, Begründung, Gruß) und die höfliche Sie-Form gegenüber Erwachsenen, die sie nicht duzen.', 'Wenn eine Bitte der Klasse echt ist, schicken Sie den besten Brief wirklich ab.');
}

/* ================================================================ G3-456 Erzählung, Bericht, Meinungstext */
function textsorte(lv, rng) {
  const o = [];
  const exRows = (n) => { const by = [0, 1, 2].map((k) => D.EXCERPTS.filter((x) => x[1] === k)); const ks = n === 3 ? [0, 1, 2] : [0, 1, 2, rng.int(0, 2)]; return rng.shuffle(ks.map((k) => { const w = by[k].splice(rng.int(0, by[k].length - 1), 1)[0]; return { q: w[0], c: k }; })); };
  const ftRows = (n) => { const by = [0, 1, 2].map((k) => D.FEATURES.filter((x) => x[1] === k)); const ks = n === 3 ? [0, 1, 2] : n === 2 ? take(rng, [0, 1, 2], 2) : [0, 1, 2, rng.int(0, 2)]; return rng.shuffle(ks.map((k) => { const w = by[k].splice(rng.int(0, by[k].length - 1), 1)[0]; return { q: w[0], c: k }; })); };
  const TS = ['Erzählung', 'Bericht', 'Meinungs|text'];
  if (lv === 1 || lv === 2) {
    o.push(sec('Welche Textsorte ist das? Kreuze an.', () => P.sortTable(exRows(lv === 1 ? 3 : 4), TS, { colW: 104 })));
    o.push(sec('Woran erkennst du sie? Kreuze an.', () => P.sortTable(ftRows(lv === 1 ? 3 : 2), TS, { colW: 104 })));
    o.push(sec('Schreib den ersten Satz eines Berichts über euren Schultag.', () => KIT.fill('write', '', 'Aufgabe 3: Ein sachlicher Satz, der sagt, wann, wo und wer (z. B. „Am Montag …“).', 70)));
  } else {
    o.push(sec('Welche Textsorte ist das? Kreuze an.', () => P.sortTable(exRows(3), TS, { colW: 104 })));
    o.push(sec('Am Freitag hat die Klasse 3b einen Baum gepflanzt.', () => col([labelWrite('Bericht:', W - 32, 100), labelWrite('Meinung:', W - 32, 100)])));
    KIT.note('Aufgabe 2: Bericht: sachlich mit wann, wo, wer, was (z. B. „Am Freitag pflanzte die Klasse 3b im Schulhof einen Apfelbaum.“); Meinung: mit „Ich finde …, weil …“.');
    o.push(sec('Erzählung: Schreib den Anfang einer Geschichte über den Baum.', () => KIT.fill('write', '', 'Aufgabe 3: Ein spannender Anfang mit Figur und Ort; wörtliche Rede ist willkommen. Eigene Ideen zählen.', 90)));
  }
  return done(o, 'Erzählung, Bericht, Meinungstext', 'Die Kinder unterscheiden drei Textsorten: Eine Erzählung ist spannend und erzählt Gefühle, ein Bericht informiert sachlich (wann, wo, wer, was), ein Meinungstext sagt, was jemand denkt, und begründet es.', 'Lesen Sie die Textausschnitte gemeinsam laut, bevor die Kinder ankreuzen.');
}

/* ================================================================ G3-455 Fabel als Comic */
function fabelcomic(lv, rng) {
  const o = [];
  const fi = rng.int(0, D.FABLES.length - 1), F = D.FABLES[fi];
  o.push(sec(`Lies die Fabel „${F.title}“.`, () => P.textCard('', [F.text], { numbered: false, size: 15, lh: 22 })));
  if (lv === 1) {
    const two = take(rng, [0, 1, 2, 3], 2).sort();
    // the question names the figure and whether it speaks or thinks; the wrong lines are never the same figure's (fix round 2026-12-17)
    o.push(sec('Was sagt oder denkt die Figur? Kreuze an.', () => P.mcCards(rng, two.map((i) => ({ q: `Bild ${i + 1}: ${F.panels[i][0]} Was ${F.panels[i][3]} ${F.panels[i][2]}?`, r: F.panels[i][1], w: F.panels[i][4], calc: `blase:${fi}:${i}` })), { kind: 'tick', vertical: true })));
    o.push(sec('Zeichne Bild 4 als Comic mit Sprechblase.', () => KIT.fill('draw', '', `Aufgabe 3: Das Bild zeigt: ${F.panels[3][0]} In der ${F.panels[3][3] === 'denkt' ? 'Denkblase' : 'Sprechblase'} steht, was ${F.panels[3][2]} ${F.panels[3][3]}.`, 90)));
  } else if (lv === 2) {
    const three = take(rng, [0, 1, 2, 3], 3).sort();
    const who = [...new Set(F.panels.map((p) => p[2]))];
    o.push(sec('Wer sagt oder denkt das? Kreise ein.', () => col(three.map((i) => fixedItem(`„${F.panels[i][1]}“`, who, who.indexOf(F.panels[i][2]), { calc: `who:${fi}:${i}` })))));
    o.push(sec('Comic oder Text? Kreuze an.', () => P.mcCards(rng, take(rng, D.COMIC_DIFF, 1), { kind: 'tick', vertical: true })));
    o.push(sec('Zeichne zwei Bilder der Fabel mit Sprechblasen.', () => `<div data-lc-open="1" data-lc-fill="1" style="display:flex;flex:1 1 auto;min-height:110px;gap:10px">${[1, 2].map(() => K.drawBox((W - 10) / 2, 110, '', '', 'flex:1 1 auto')).join('')}</div>`));
    KIT.note('Aufgabe 4: Zwei Bilder in der richtigen Reihenfolge; die Sprechblasen zeigen, was die Figuren sagen.');
  } else {
    o.push(sec('Was will die Fabel lehren? Kreuze an.', () => P.mcCards(rng, [{ q: '', r: F.moral, w: take(rng, D.FABLES.filter((x) => x !== F).map((x) => x.moral), 2) }], { kind: 'tick', vertical: true })));
    o.push(sec('Plane deinen Comic: Was passiert, was wird gesagt?', () => KIT.table([['Bild', 'Was passiert?', 'Sprechblase']].concat([1, 2, 3, 4].map((i) => [String(i), '', ''])), { colW: [60, 290, 290], rowH: 38 })));
    KIT.note('Aufgabe 3: Vier Bilder in der Reihenfolge der Fabel, zu jedem eine Handlung und ein Satz in der Sprechblase.');
    o.push(sec('Zeichne deinen Comic in vier Bildern.', () => `<div data-lc-open="1" data-lc-fill="1" style="display:flex;flex:1 1 auto;min-height:100px;gap:8px">${[1, 2, 3, 4].map(() => K.drawBox((W - 24) / 4, 100, '', '', 'flex:1 1 auto')).join('')}</div>`));
    KIT.note(`Aufgabe 4: Der Comic erzählt die Fabel; im letzten Bild steht die Lehre: „${F.moral}“`);
  }
  return done(o, 'Eine Fabel als Comic', `Die Kinder lesen eine Fabel und erzählen sie als Comic: Bilder zeigen, was passiert, Sprechblasen zeigen, was die Figuren sagen, Denkblasen, was sie denken. Die Lehre der Fabel: „${F.moral}“`, 'Zeigen Sie vorher einen kurzen Kindercomic und besprechen Sie Bild, Sprechblase und Erzählkasten.', 8);
}

/* ================================================================ G3-454 Quatschwörter */
const WC3 = ['Nomen', 'Verb', 'Adjektiv'];
const fillNonce = (frame, w) => frame.replace('{W}', w[0].toUpperCase() + w.slice(1)).replace('{w}', w);
function qwItems(rng, n, nonces) {
  const kinds = rng.shuffle([0, 1, 2, 0, 1, 2, rng.int(0, 2)].slice(0, n));
  const used = new Set();
  return kinds.map((k, i) => {
    const fr = rng.pick(D.QW_FRAMES.filter((f) => f[0] === 'NVA'[k] && !used.has(f[1]))); used.add(fr[1]);
    const w = nonces[i % nonces.length];
    const s = fillNonce(fr[1], w);
    const word = s.split(/[ .]/).find((x) => x.toLowerCase().startsWith(w));
    const html = esc(s).replace(word, hi(word));
    return fixedItem('', WC3, k, { qHtml: html, calc: `wc:${'NVA'[k]}` });
  });
}
function quatschwort(lv, rng) {
  const o = [];
  const ns = take(rng, D.NONCE, 3);
  if (lv === 1) {
    o.push(sec('Quatschwörter: Welche Wortart ist das? Kreise ein.', () => col(qwItems(rng, 5, ns.slice(0, 1)))));
    o.push(sec('Woran erkennst du die Wortart? Kreuze an.', () => col(take(rng, [0, 1, 2], 2).map((k) => fixedItem(`Woran erkennst du ein ${WC3[k]}?`, WC3.map((c) => D.QW_SIGNAL['NVA'[WC3.indexOf(c)]]), k, { kind: 'tick', vertical: true, calc: 'signal' })))));
    o.push(sec('Erfinde ein Quatschwort und schreib einen Satz.', () => KIT.fill('write', '', 'Aufgabe 3: Ein Satz, in dem das Quatschwort eine Wortart hat, die man erkennt (z. B. Nomen mit Artikel). Eigene Wörter zählen.', 70)));
  } else if (lv === 2) {
    o.push(sec('Quatschwörter: Welche Wortart ist das? Kreise ein.', () => col(qwItems(rng, 6, ns.slice(0, 2)))));
    o.push(sec('Woran erkennst du die Wortart? Kreuze an.', () => (() => { const k = rng.int(0, 2); return fixedItem(`Woran erkennst du ein ${WC3[k]}?`, WC3.map((c) => D.QW_SIGNAL['NVA'[WC3.indexOf(c)]]), k, { kind: 'tick', vertical: true, calc: 'signal' }); })()));
    o.push(sec(`Schreib zwei Sätze mit „${ns[2]}“: als Nomen, als Verb.`, () => KIT.fill('write', '', `Aufgabe 3: Einmal mit Artikel und großem Anfangsbuchstaben (z. B. „Der ${ns[2][0].toUpperCase() + ns[2].slice(1)} …“), einmal mit Personalendung (z. B. „Wir ${ns[2]}en …“).`, 70)));
  } else {
    const w = ns[2];
    o.push(sec(`Mach aus „${w}“ drei Wortarten.`, () => col([labelWrite('Nomen mit Artikel:', W - 32, 190), labelWrite('Verb mit „wir“:', W - 32, 190), labelWrite('Adjektiv mit „als“:', W - 32, 190)])));
    KIT.note(`Aufgabe 1: z. B. „der ${w[0].toUpperCase() + w.slice(1)}“ (jeder Artikel zählt), „wir ${w}en“, „${w}er als“; Großschreibung beim Nomen.`);
    o.push(sec('Quatschwörter: Welche Wortart ist das? Kreise ein.', () => col(qwItems(rng, 6, ns.slice(0, 2)))));
    o.push(KIT.fill('write', 'Erkläre einem Kind, woran man ein Verb erkennt.', 'Das freie Feld: Personalendung, die zur Person passt (ich …e, wir …en). Eigene Worte zählen.', 70));
  }
  return done(o, 'Quatschwörter: Wortarten erkennen', 'Die Kinder bestimmen die Wortart von Quatschwörtern nur an ihren Signalen im Satz: Artikel und großer Anfangsbuchstabe zeigen ein Nomen, die Personalendung ein Verb, die Vergleichsform oder die Stellung zwischen Artikel und Nomen ein Adjektiv.', 'Weil die Wörter keine Bedeutung haben, müssen die Kinder auf die Form achten.');
}

/* ================================================================ G3-453 Gestern oder jetzt? */
const PERS = { ich: [1, 2], wir: [3, 4], er: [5, 6] };
function tenseItem(rng, v, past) {
  const p = rng.pick(['ich', 'wir', 'er']);
  const subj = p === 'er' ? rng.pick(['Lena', 'Opa', 'Tim', 'Mama']) : p;
  const [pr, pa] = PERS[p];
  const other = p === 'wir' ? PERS.er : PERS.wir;
  const right = past ? v[pa] : v[pr], wrongs = [past ? v[pr] : v[pa], past ? v[other[1]] : v[other[0]]];
  const time = past ? rng.pick(D.TIME_PAST) : rng.pick(D.TIME_NOW);
  const q = `${time} ___ ${subj} ${D.VERB_REST[v[0]]}.`;
  return { q, r: right, w: wrongs, calc: `tense:${past ? 'past' : 'now'}:${p}:${v[0]}` };
}
function zeitform(lv, rng) {
  const o = [];
  const verbs = lv === 1 ? D.VERBS.slice(0, 5) : D.VERBS;
  const n = lv === 3 ? 6 : 5; // level 2 makes room for its two writing lines
  const vs = take(rng, verbs, n), pasts = P.mixRows(rng, Array.from({ length: n }, (_, i) => i % 2 === 0), (x) => x);
  o.push(sec('Gestern oder jetzt? Kreise die passende Verbform ein.', () => P.mcCards(rng, vs.map((v, i) => tenseItem(rng, v, pasts[i])), { layout: 'row' })));
  const rest = D.VERBS.filter((v) => !vs.includes(v));
  if (lv === 1) {
    const onePast = rng.int(0, 1) === 1; // one or two rows of the past, in any order: no answer pattern (fix round 2026-12-17)
    const rows = rng.shuffle(take(rng, rest, 3).map((v, i) => { const t = tenseItem(rng, v, onePast ? i === 0 : i !== 0); return { q: t.q.replace('___', t.r), c: t.calc.includes(':past:') ? 0 : 1 }; }));
    o.push(sec('Schon vorbei oder gerade jetzt? Kreuze an.', () => P.sortTable(rows, ['schon vorbei', 'gerade jetzt'], { colW: 120 })));
    o.push(sec('Schreib einen Satz über gestern.', () => KIT.fill('write', '', 'Aufgabe 3: Ein Satz mit einer Zeitangabe und dem Verb in der Vergangenheit (z. B. „Gestern spielte ich …“).', 70)));
  } else if (lv === 2) {
    const three = take(rng, rest, 3);
    o.push(sec('Schreib die Verbform von gestern.', () => col(three.map((v) => boxRow(KIT.sent(`ich ${v[1]} → gestern: ich`, 300), v[2], `past:ich:${v[0]}`, 120)))));
    o.push(sec('Schreib zwei Sätze: einen über gestern, einen über jetzt.', () => KIT.fill('write', '', 'Aufgabe 3: Ein Satz in der Vergangenheit und einer in der Gegenwart, jeweils mit Zeitangabe.', 70)));
  } else {
    const two = take(rng, rest, 2);
    o.push(sec('Schreib die Sätze in der Vergangenheit.', () => col(two.map((v) => labelWrite(`Jetzt ${v[5]} Lena ${D.VERB_REST[v[0]]}.`, W - 32, 290)))));
    KIT.note(`Aufgabe 2: „Gestern ${two[0][6]} Lena ${D.VERB_REST[two[0][0]]}.“ und „Gestern ${two[1][6]} Lena ${D.VERB_REST[two[1][0]]}.“; auch andere Zeitangaben der Vergangenheit zählen.`);
    o.push(sec('Was hast du am Wochenende gemacht?', () => KIT.fill('write', '', 'Aufgabe 3: Zwei Sätze in der Vergangenheit (Präteritum oder Perfekt zählen).', 70)));
  }
  return done(o, 'Gestern oder jetzt? Verbformen', 'Die Kinder erkennen an der Zeitangabe (gestern, früher / jetzt, gerade), ob etwas schon vorbei ist oder gerade geschieht, und wählen die passende Verbform (Präteritum oder Präsens), die auch zur Person passt.', 'Die falschen Formen sind entweder die andere Zeit oder die Form für eine andere Person.', 8);
}

/* ================================================================ G3-452 Endungen */
const ENDS = { Ich: 'e', Du: 'st', Lena: 't', Opa: 't', Wir: 'en', Ihr: 't', 'Die Kinder': 'en' };
const endRow = (subj, stem) => KIT.cardAuto(`<div style="display:flex;align-items:center;gap:4px">${KIT.t(subj + ' ' + stem)}${KIT.ans(ENDS[subj], { calc: `end:${subj}:${stem}`, w: 50 })}${KIT.t(D.VERB_OBJ[stem] + '.', null, 'margin-left:6px')}</div>`, 'padding:5px 14px');
const ART3 = { mein: ['Mein', 'Meine', 'Meinen'], kein: ['Kein', 'Keine', 'Keinen'], dies: ['Dieser', 'Diese', 'Dieses'], dein: ['Dein', 'Deine', 'Deinen'] };
function artItems(rng, n) { return take(rng, D.NOUNS_G, n).map((ng) => artItem(rng, ng)); }
function artItem(rng, [noun, g]) {
  const st = rng.pick(Object.keys(ART3)), set = ART3[st];
  const right = st === 'dies' ? { m: 0, f: 1, n: 2 }[g] : (g === 'f' ? 1 : 0);
  // what fits after the article word: „Kein Stift fehlt.“, never „Kein Hund ist schön.“ or „Mein Stift gehört Lena.“
  const adj = rng.pick({ mein: ['ist neu', 'liegt hier', 'ist schön'], dein: ['ist neu', 'liegt hier', 'ist schön'], dies: ['ist neu', 'liegt hier', 'ist schön', 'gehört Lena'], kein: ['fehlt', 'ist kaputt', 'liegt hier'] }[st]);
  const opts = rng.shuffle(set.slice());
  return fixedItem('', opts, opts.indexOf(set[right]), { qHtml: `___ ${esc(noun)} ${esc(adj)}.`, calc: `art:${st}:${g}` });
}
function endungen(lv, rng) {
  const o = [];
  const stems = take(rng, D.REG_VERBS, 7);
  if (lv === 1) {
    const subj = take(rng, ['Ich', 'Lena', 'Wir', 'Opa', 'Die Kinder'], 5);
    o.push(sec('Schreib die richtige Endung in das Kästchen.', () => col(subj.map((s, i) => endRow(s, stems[i])))));
    o.push(sec('Welches Artikelwort passt? Kreise ein.', () => col(artItems(rng, 3))));
    o.push(sec('Schreib einen Satz mit „wir“ und einen mit „ich“.', () => KIT.fill('write', '', 'Aufgabe 3: Zwei Sätze, in denen die Verbendung zur Person passt (wir …en, ich …e).', 70)));
  } else if (lv === 2) {
    const subj = take(rng, Object.keys(ENDS), 5); // room for the two writing lines
    o.push(sec('Schreib die richtige Endung in das Kästchen.', () => col(subj.map((s, i) => endRow(s, stems[i])))));
    o.push(sec('Welches Artikelwort passt? Kreise ein.', () => col(artItems(rng, 4))));
    o.push(KIT.fill('write', 'Schreib zwei Sätze mit „du“ und „ihr“.', 'Das freie Feld: Zwei Sätze mit passender Endung (-st nach „du“, -t nach „ihr“).', 70));
  } else {
    const v = stems[0];
    const ps = [['ich', 'e'], ['du', 'st'], ['er, sie, es', 't'], ['wir', 'en'], ['ihr', 't'], ['die Kinder', 'en']];
    o.push(sec(`Das Verb „${v}en“: Schreib die Endungen.`, () => KIT.cardAuto(`<div style="display:flex;flex-wrap:wrap;gap:8px 26px">${ps.map(([p, e]) => `<div style="display:flex;align-items:center;gap:4px;width:180px">${KIT.t(p + ' ' + v)}${KIT.ans(e, { calc: `end:${p}:${v}`, w: 50 })}</div>`).join('')}</div>`, 'padding:8px 14px')));
    o.push(sec('Welches Artikelwort passt? Kreise ein.', () => col(artItems(rng, 3))));
    const bad = rng.pick([['Lena spielen im Garten.', 'Lena spielt im Garten.'], ['Wir malt ein Bild.', 'Wir malen ein Bild.'], ['Du lachen laut.', 'Du lachst laut.'], ['Ich hörst Musik.', 'Ich höre Musik.']]);
    o.push(sec(`Hier stimmt die Endung nicht: „${bad[0]}“ Schreib richtig.`, () => KIT.fill('write', '', `Aufgabe 3: „${bad[1]}“`, 70)));
  }
  return done(o, 'Endungen, die zusammenpassen', 'Die Kinder schreiben Verbendungen, die zur Person passen („ich spiele“, „du spielst“, „er spielt“, „wir spielen“), und Artikelwörter, die zum Nomen passen (mein Ball, meine Mütze, dieses Fahrrad).', 'Lassen Sie die Kinder bei den Artikelwörtern zuerst „der, die oder das?“ fragen.');
}

/* ================================================================ G3-451 Satzarten */
const SA4 = ['Aussagesatz', 'Fragesatz', 'Ausrufesatz', 'Aufforderungssatz'];
const satzItems = (rng, n, pickS) => { const ks = rng.shuffle([0, 1, 2, 3, 0, 1, 2, 3].slice(0, n)); return ks.map((k) => { const s = pickS(D.SATZ, k); return fixedItem(s[0] + s[2], SA4, k, { row: false, calc: `satz:${k}` }); }); };
function satzart(lv, rng) {
  const o = [];
  const used = new Set();
  const pickS = (pool, k) => { const c = pool.filter((x) => x[1] === k && !used.has(x[0])); const s = rng.pick(c.length ? c : pool.filter((x) => x[1] === k)); used.add(s[0]); return s; };
  if (lv === 1) {
    const pool = D.SATZ.filter((x) => x[1] < 2 || /^(Au|Hurra|Oh)\b/.test(x[0]));
    const ks = rng.shuffle([0, 1, 2, 0, 1]);
    const items = ks.map((k) => { const s = pickS(pool, k); return boxRow(KIT.sent(s[0], W - 110), s[2], `punkt:${k}`, 44); });
    o.push(sec('Setze das passende Satzzeichen: . ? !', () => col(items)));
    o.push(sec('Welche Satzart ist das? Kreise ein.', () => col(satzItems(rng, 3, pickS))));
    o.push(sec('Schreib eine Frage an dein Partnerkind.', () => KIT.fill('write', '', 'Aufgabe 3: Eine Frage mit Fragezeichen.', 70)));
  } else if (lv === 2) {
    o.push(sec('Welche Satzart ist das? Kreise ein.', () => col(satzItems(rng, 5, pickS))));
    o.push(sec('Was will der Satz? Kreuze an.', () => (() => { const k = rng.int(0, 3); const s = pickS(D.SATZ, k); return fixedItem(s[0] + s[2], D.WIRKUNG, k, { kind: 'tick', vertical: true, calc: `wirk:${k}` }); })()));
  } else {
    const a = [rng.pick(D.SATZ_DU)];
    o.push(sec(`Mach daraus eine Frage und eine Aufforderung: ${a[0]}.`, () => col([labelWrite('Frage:', W - 32, 110), labelWrite('Aufforderung:', W - 32, 110)])));
    KIT.note(`Aufgabe 1: Eine Frage mit Fragezeichen (z. B. „${a[0].replace(/^Du (\S+) (.*)$/, (m, v, r) => v[0].toUpperCase() + v.slice(1) + ' du ' + r)}?“) und eine Aufforderung mit Ausrufezeichen; eigene Lösungen zählen.`);
    o.push(sec('Welche Satzart ist das? Kreise ein.', () => col(satzItems(rng, 4, pickS))));
    o.push(KIT.fill('write', 'Wann benutzt du einen Ausrufesatz? Schreib ein Beispiel.', 'Das freie Feld: Ein Ausrufesatz, der ein Gefühl zeigt (Freude, Schreck, Staunen).', 70));
  }
  return done(o, 'Satzarten', 'Die Kinder unterscheiden Aussagesatz, Fragesatz, Ausrufesatz und Aufforderungssatz an Satzzeichen, Wortstellung und Absicht und setzen das passende Satzzeichen.', 'Sprechen Sie die Sätze mit passender Betonung vor: Die Stimme verrät oft die Satzart.', 8);
}

/* ================================================================ G3-450 Wortbausteine */
const NOUN_SUF = ['ung', 'heit', 'keit', 'er', 'in', 'schaft', 'nis'];
const build = (parts) => { const w = parts.join('').toLowerCase(); return NOUN_SUF.includes(parts[parts.length - 1].toLowerCase()) ? w[0].toUpperCase() + w.slice(1) : w; };
function bausteine(lv, rng) {
  const o = [];
  const bs = take(rng, D.BAUSTEINE, 4);
  // the stem counts written small or capital (fahr / Fahr): the Lösung shows both (fix round 2026-12-17)
  const stemRow = (b, split) => { const s = b[0][b[1]].toLowerCase(); return boxRow(KIT.sent(split ? b[0].join(' | ') : b[0].join(''), 300), `${s} / ${s[0].toUpperCase()}${s.slice(1)}`, 'stamm', 150); };
  const realItems = (n) => take(rng, D.BUILDS, n).map((x) => ({ q: '', r: x[1], w: x[2] }));
  if (lv === 1) {
    o.push(sec('Schreib den Wortstamm in das Kästchen.', () => col(bs.map((b) => stemRow(b, true)))));
    o.push(sec('Welches Wort gibt es wirklich? Kreise es ein.', () => P.mcCards(rng, realItems(3), { layout: 'row' })));
    o.push(sec('Bilde Wörter mit dem Baustein „ver-“.', () => KIT.fill('write', '', 'Aufgabe 3: Drei echte Wörter mit „ver-“ (z. B. verlieren, verkaufen, Verpackung).', 70)));
  } else if (lv === 2) {
    o.push(sec('Finde den Wortstamm. Schreib ihn in das Kästchen.', () => col(bs.map((b) => stemRow(b, false)))));
    o.push(sec('Welches Wort gibt es wirklich? Kreise es ein.', () => P.mcCards(rng, realItems(3), { layout: 'row' })));
    o.push(sec('Zerlege: Unaufmerksamkeit', () => KIT.fill('write', '', 'Aufgabe 3: un | auf | merk | sam | keit; der Wortstamm ist „merk“.', 70)));
  } else {
    const three = take(rng, D.BAUSTEINE, 3);
    o.push(sec('Bilde das Wort. Denk an die Großschreibung!', () => col(three.map((b) => boxRow(KIT.sent(b[0].map((x) => x.toLowerCase()).join(' + ') + ' =', 300), build(b[0]), `build:${b[0].map((x) => x.toLowerCase()).join('|')}`, 170)))));
    o.push(sec('Welches Wort gibt es wirklich? Kreise es ein.', () => P.mcCards(rng, realItems(2), { layout: 'row' })));
    o.push(sec('Bilde zum Wortstamm „spiel“ vier Wörter.', () => KIT.fill('write', '', 'Aufgabe 3: Vier echte Wörter mit dem Stamm „spiel“ (z. B. Spieler, verspielt, Spielplatz, mitspielen).', 70)));
  }
  return done(o, 'Wortbausteine', 'Die Kinder zerlegen Wörter in Vorsilbe, Wortstamm und Nachsilbe und bauen Wörter zusammen. Nachsilben wie -ung, -heit, -keit, -er, -in machen ein Nomen: Es wird großgeschrieben.', 'Der Wortstamm trägt die Bedeutung; die Bausteine davor und dahinter verändern sie. Beim Wortstamm zählt die Schreibung klein und groß (fahr oder Fahr).');
}

/* ================================================================ G3-449 Zusammengesetzte Nomen */
const ART_G = { m: 'der', f: 'die', n: 'das' };
const KIND_WA = { N: 0, V: 1, A: 2 };
function komposita(lv, rng) {
  const o = [];
  const pool = lv === 1 ? D.COMPOUNDS.filter((c) => c[1] === 'N') : D.COMPOUNDS;
  const cs = take(rng, pool, 9);
  const mk = (c) => boxRow(KIT.sent(`${c[0]} + ${c[2]} =`, 280), c[4], `komp:${c[0]}|${c[2]}`, 190);
  const artI = (c) => fixedItem(`___ ${c[4]}`, ['der', 'die', 'das'], ['m', 'f', 'n'].indexOf(c[3]), { calc: `kart:${c[2]}` });
  if (lv === 1) {
    o.push(sec('Bilde das zusammengesetzte Nomen.', () => col(cs.slice(0, 4).map(mk))));
    o.push(sec('Welcher Artikel passt? Kreise ein.', () => col(cs.slice(4, 7).map(artI))));
    o.push(sec('Erfinde ein lustiges zusammengesetztes Nomen. Male es.', () => KIT.fill('draw', '', 'Aufgabe 3: Ein neues Wort aus zwei Nomen und ein Bild dazu. Eigene Ideen zählen.', 90)));
  } else if (lv === 2) {
    o.push(sec('Bilde das zusammengesetzte Nomen.', () => col(cs.slice(0, 4).map(mk))));
    o.push(sec('Das Grundwort bestimmt den Artikel. Kreise ein.', () => col(cs.slice(4, 7).map(artI))));
    o.push(sec('Aus welchen Wörtern besteht es? Schreib sie auf.', () => col(cs.slice(7, 9).map((c) => KIT.cardAuto(`<div style="display:flex;align-items:center;gap:8px">${KIT.t(c[4] + ' =', null, 'width:200px')}${KIT.ans(c[0], { calc: `teil1:${c[4]}`, w: 130 })}${KIT.t('+')}${KIT.ans(c[2], { calc: `teil2:${c[4]}`, w: 130 })}</div>`, 'padding:5px 14px')))));
    o.push(KIT.fill('write', 'Schreib zwei zusammengesetzte Nomen aus deinem Zimmer.', 'Das freie Feld: Zwei echte zusammengesetzte Nomen mit Artikel.', 70));
  } else {
    o.push(sec('Aus welchen Wörtern besteht es? Schreib sie auf.', () => col(cs.slice(0, 3).map((c) => KIT.cardAuto(`<div style="display:flex;align-items:center;gap:8px">${KIT.t(c[4] + ' =', null, 'width:200px')}${KIT.ans(c[0], { calc: `teil1:${c[4]}`, w: 130 })}${KIT.t('+')}${KIT.ans(c[2], { calc: `teil2:${c[4]}`, w: 130 })}</div>`, 'padding:5px 14px')))));
    o.push(sec('Das Grundwort bestimmt den Artikel. Kreise ein.', () => col(cs.slice(3, 6).map(artI))));
    o.push(sec('Welche Wortart ist das Bestimmungswort? Kreise ein.', () => col(cs.slice(6, 9).map((c) => fixedItem(`${c[4]} (${c[0]} + ${c[2]})`, WC3, KIND_WA[c[1]], { calc: `bwa:${c[1]}` })))));
    o.push(KIT.fill('write', 'Erfinde ein Nomen aus Verb und Nomen.', 'Das freie Feld: Ein zusammengesetztes Nomen wie „Schreibtisch“ (schreiben + Tisch). Eigene Wörter zählen.', 70));
  }
  return done(o, 'Zusammengesetzte Nomen', 'Die Kinder bilden zusammengesetzte Nomen aus Bestimmungswort und Grundwort, zerlegen sie wieder und lernen: Das Grundwort (das letzte Wort) bestimmt den Artikel. Das Bestimmungswort kann ein Nomen, ein Verb oder ein Adjektiv sein.', 'Ein zusammengesetztes Nomen wird immer großgeschrieben, auch wenn es mit einem Verb oder Adjektiv beginnt.');
}

/* ================================================================ G3-448 Verlängern */
const NOUN_ART = { Rad: 'das', Hund: 'der', Wald: 'der', Kind: 'das', Bild: 'das', Brot: 'das', Hut: 'der', Zelt: 'das', Hemd: 'das', Dieb: 'der', Korb: 'der', Kalb: 'das', Sieb: 'das', Zug: 'der', Berg: 'der', Weg: 'der', Zwerg: 'der', Tag: 'der', Schrank: 'der', Bank: 'die', Werk: 'das', Ball: 'der', Fell: 'das', Kamm: 'der', Bett: 'das', Schiff: 'das', Stall: 'der', Arm: 'der', Tal: 'das', Schwan: 'der', Wal: 'der' };
const ADJ_FRAME = { kalt: 'Der Tee ist', wild: 'Der Löwe ist', gelb: 'Die Banane ist', lieb: 'Der Hund ist', klug: 'Die Eule ist', stark: 'Der Bär ist', rund: 'Der Ball ist', bunt: 'Der Schal ist' };
function lenItem(x, showLong) {
  const word = x[0].replace('_', x[1]);
  const shown = x[3] === 'A' ? `${ADJ_FRAME[word]} ${x[0].replace('_', '___')}.` : `${NOUN_ART[word]} ${x[0].replace('_', '___')}`;
  const long = x[3] === 'A' ? `(${x[2]})` : `(die ${x[2]})`;
  return { q: showLong ? `${shown}  ${long}` : shown, r: x[1], w: [x[4] || D.PAIR[x[1]]], calc: `lang:${x[0]}:${x[2]}` };
}
function verlaengern(lv, rng) {
  const o = [];
  const pool = lv === 3 ? D.LENGTHEN : lv === 2 ? D.LENGTHEN.filter((x) => x[3] === 'N') : D.LENGTHEN.filter((x) => x[3] !== 'D');
  // level 3: one doubled and one single consonant among the double-consonant words, so the longer option is not the tell (fix round 2026-12-17)
  const wOf = (x) => x[4] || D.PAIR[x[1]], isDbl = (x) => wOf(x) && wOf(x).length !== x[1].length;
  const xs = lv === 3 ? (() => { const d = pool.filter(isDbl); const two = [...take(rng, d.filter((x) => x[1].length > wOf(x).length), 1), ...take(rng, d.filter((x) => x[1].length < wOf(x).length), 1)]; const rest = take(rng, pool.filter((x) => !isDbl(x)), 7); return [...rng.shuffle([...two, ...rest.slice(0, 4)]), ...rest.slice(4)]; })() : take(rng, pool, 9);
  if (lv === 1) {
    o.push(sec('Verlängere und kreise den richtigen Buchstaben ein.', () => P.mcCards(rng, xs.slice(0, 6).map((x) => lenItem(x, true)), { layout: 'row' })));
    o.push(sec('Schreib drei Wörter, die du verlängern musst.', () => KIT.fill('write', '', 'Aufgabe 2: Drei Wörter mit d/t, b/p oder g/k am Ende und ihre verlängerte Form (z. B. Hand – Hände).', 80)));
  } else if (lv === 2) {
    o.push(sec('Verlängere: Schreib die lange Form, kreise ein.', () => col(xs.slice(0, 5).map((x) => { const it = lenItem(x, false); const pos = rng.int(0, 1); const { opts, right } = KIT.place(rng, it.r, it.w, pos); return KIT.cardAuto(`<div style="display:flex;align-items:center;gap:10px">${KIT.sent(it.q, 230)}${KIT.small('lang:')}${KIT.ans(x[2], { calc: `long:${x[0]}`, w: 130 })}<div style="margin-left:auto">${KIT.pick(opts, right, { calc: it.calc })}</div></div>`, 'padding:5px 14px'); }))));
    o.push(sec('Schreib einen Satz mit zwei Wörtern aus Aufgabe 1.', () => KIT.fill('write', '', 'Aufgabe 2: Ein Satz, in dem beide Wörter richtig geschrieben sind.', 70)));
  } else {
    o.push(sec('Verlängere und kreise den richtigen Buchstaben ein.', () => P.mcCards(rng, xs.slice(0, 6).map((x) => lenItem(x, false)), { layout: 'row' })));
    const errs = take(rng, D.LENGTHEN.filter((x) => x[3] === 'N' && !xs.slice(0, 6).includes(x) && !D.REAL_ERR.includes(x[0].replace('_', x[4] || D.PAIR[x[1]]))), 2);
    o.push(sec('Hier ist ein Fehler. Schreib das Wort richtig.', () => col(errs.map((x) => boxRow(KIT.sent(`Ich sehe ${{ der: 'den', die: 'die', das: 'das' }[NOUN_ART[x[0].replace('_', x[1])]]} ${x[0].replace('_', x[4] || D.PAIR[x[1]])}.`, 300), x[0].replace('_', x[1]), `fix:${x[2]}`, 140)))));
    o.push(KIT.fill('write', 'Erkläre: Warum schreibt man „Hund“ mit d?', 'Das freie Feld: Weil man beim Verlängern „Hunde“ ein d hört.', 70));
  }
  return done(o, 'Verlängern: d oder t, b oder p, g oder k?', 'Die Kinder verlängern Wörter (Nomen in die Mehrzahl, Adjektive in die Vergleichsform), um am Wortende den richtigen Buchstaben zu hören: der Hund – die Hunde, kalt – kälter. Auf Stufe 3 auch doppelte Mitlaute: der Ball – die Bälle.', 'Lassen Sie die Kinder die verlängerte Form laut schwingen.');
}

/* ================================================================ G3-447 kurzer oder langer Vokal */
const KL2 = ['kurz', 'lang'];
const gapItem = (x) => ({ q: x[0].replace('_', '___'), r: x[1], w: [x[2]], calc: `gap:${x[0]}` });
function vokal(lv, rng) {
  const o = [];
  const pairItems = (n) => take(rng, D.VOWEL_PAIRS, n).map((p) => { const s = rng.pick(p.s); return { q: s[0], r: p.p[s[1]], w: [p.p[1 - s[1]]], calc: `pair:${p.p.join('/')}` }; });
  if (lv === 1) {
    const rows = P.mixRows(rng, take(rng, D.VOWEL_WORDS, 6).map((w) => ({ q: w[0], c: w[1] === 'k' ? 0 : 1 })), (r) => r.c === 0);
    o.push(sec('Schwing das Wort: Ist der erste Vokal kurz oder lang?', () => P.sortTable(rows, KL2, { colW: 104 })));
    o.push(sec('Welches Wort passt in den Satz? Kreise ein.', () => P.mcCards(rng, pairItems(3), { layout: 'row' })));
    o.push(sec('Schreib zwei Wörter mit ie und zwei mit tt, ll oder mm.', () => KIT.fill('write', '', 'Aufgabe 3: Vier richtig geschriebene Wörter. Eigene Wörter zählen.', 70)));
  } else if (lv === 2) {
    o.push(sec('Welches Wort passt in den Satz? Kreise ein.', () => P.mcCards(rng, pairItems(4), { layout: 'row' })));
    o.push(sec('ie oder i? Kreise ein.', () => P.mcCards(rng, take(rng, D.IE_GAP, 4).map(gapItem), { layout: 'row' })));
    o.push(KIT.fill('write', 'Schreib einen Satz mit „Mitte“ und „Miete“.', 'Das freie Feld: Ein Satz, der beide Wörter richtig verwendet.', 70));
  } else {
    o.push(sec('Welches Wort passt in den Satz? Kreise ein.', () => P.mcCards(rng, pairItems(3), { layout: 'row' })));
    o.push(sec('Doppelter Mitlaut oder nicht? Kreise ein.', () => P.mcCards(rng, rng.shuffle([...take(rng, D.DOUBLE_GAP.filter((x) => x[1].length > x[2].length), 2), ...take(rng, D.DOUBLE_GAP.filter((x) => x[1].length < x[2].length), 2)]).map(gapItem), { layout: 'row' })));
    o.push(KIT.fill('write', 'Schreib die Regel in deinen Worten auf.', 'Das freie Feld: Nach einem kurzen Vokal folgen oft zwei Mitlaute (Mitte, Sonne); ein langes i schreibt man meist ie (Miete).', 70));
  }
  return done(o, 'Kurzer oder langer Vokal?', 'Die Kinder hören beim Schwingen, ob der Vokal kurz oder lang ist: Nach einem kurzen Vokal folgen oft zwei gleiche Mitlaute (Mitte, Sonne), ein langes i schreibt man meist ie (Miete, Wiese).', 'Klatschen oder schwingen Sie die Wortpaare gemeinsam: Mit-te – Mie-te.');
}

/* ================================================================ G3-446 Wortstamm und Ableiten */
function famItem(rng, f) {
  const fam = take(rng, f.fam, 3), pos = rng.int(0, 3);
  const { opts, right } = KIT.place(rng, f.odd, fam, pos);
  return KIT.cardAuto(`<div style="display:flex;align-items:center;gap:12px">${KIT.t(f.stem + ':', null, 'width:110px')}<div style="margin-left:auto">${KIT.pick(opts, right, { calc: `fam:${f.stem}` })}</div></div>`, 'padding:6px 14px');
}
const umItems = (rng, n) => { const k = Math.ceil(n / 2); return rng.shuffle(take(rng, D.UMLAUT, k).map((x) => ({ q: x[0].replace('_', '___'), r: x[1], w: [x[1] === 'ä' ? 'e' : 'eu'], calc: `um:${x[0]}` })).concat(take(rng, D.E_WORDS, n - k).map((x) => ({ q: x[0].replace('_', '___'), r: x[1], w: [x[2]], calc: `um:${x[0]}` })))); };
const stemOf = (f, w) => f.keys.find((k) => w.toLowerCase().includes(k));
function wortstamm(lv, rng) {
  const o = [];
  const fs = take(rng, D.FAMILIES, 3);
  if (lv === 1) {
    o.push(sec('Welches Wort gehört nicht zur Wortfamilie? Kreise es ein.', () => col(fs.map((f) => famItem(rng, f)))));
    o.push(sec('ä oder e? äu oder eu? Kreise ein.', () => P.mcCards(rng, umItems(rng, 4), { layout: 'row' })));
    o.push(sec('Sammle Wörter aus der Wortfamilie „spielen“.', () => KIT.fill('write', '', 'Aufgabe 3: Wörter mit dem Stamm „spiel“ (Spieler, Spielplatz, verspielt …). Jedes echte Wort zählt.', 70)));
  } else if (lv === 2) {
    o.push(sec('ä oder e? äu oder eu? Kreise ein und denk an verwandte Wörter.', () => P.mcCards(rng, umItems(rng, 5), { layout: 'row' })));
    o.push(sec('Welches Wort gehört nicht zur Wortfamilie? Kreise es ein.', () => col(fs.slice(0, 2).map((f) => famItem(rng, f)))));
    o.push(KIT.fill('write', 'Schreib zu „Bäume“ und „Hände“ das verwandte Wort.', 'Das freie Feld: Baum, Hand (Ableiten: ä kommt von a, äu von au).', 70));
  } else {
    const COMPOUND = /^(Handschuh|Handtuch|Haustür|Hausaufgabe|Backofen|Schlafanzug|Waldweg|Waldtier|Regenwald|eiskalt)$/;
    const words = fs.map((f) => { const w = rng.pick(f.fam.filter((x) => !COMPOUND.test(x))); return { w, k: stemOf(f, w) }; });
    o.push(sec('Schreib den Wortstamm in das Kästchen.', () => col(words.map((x) => boxRow(KIT.sent(x.w, 300), x.k, 'wstamm', 110)))));
    o.push(sec('ä oder e? äu oder eu? Kreise ein.', () => P.mcCards(rng, umItems(rng, 4), { layout: 'row' })));
    o.push(KIT.fill('write', 'Erkläre: Warum schreibt man „Räuber“ mit äu?', 'Das freie Feld: Weil es von „rauben“ kommt (Ableiten).', 70));
  }
  return done(o, 'Wortstamm und Ableiten', 'Die Kinder erkennen Wortfamilien am gemeinsamen Wortstamm und leiten ab: Gibt es ein verwandtes Wort mit a oder au, schreibt man ä oder äu (fahren – Fähre, Haus – Häuser); sonst e oder eu (Bett, heute).', 'Ein Kuckucksei sieht ähnlich aus, hat aber einen anderen Stamm (Farbe gehört nicht zu fahren).');
}

/* ================================================================ G3-445 Trennen */
const plain = (h) => h.replace(/-/g, '');
function wrongSplits(rng, h) {
  const w = plain(h), cuts = []; let p = 0; for (const s of h.split('-').slice(0, -1)) { p += s.length; cuts.push(p); }
  const out = new Set();
  for (let t = 0; t < 60 && out.size < 2; t++) {
    const c = cuts.slice(); const i = rng.int(0, c.length - 1); c[i] += rng.pick([-1, 1]);
    if (c[i] <= 1 || c[i] >= w.length || new Set(c).size !== c.length) continue;
    const parts = []; let a = 0; for (const x of c.slice().sort((m, n) => m - n)) { parts.push(w.slice(a, x)); a = x; } parts.push(w.slice(a));
    const v = parts.join('-'); if (v !== h) out.add(v);
  }
  return [...out];
}
function trennen(lv, rng) {
  const o = [];
  const pool = lv === 1 ? D.HYPH2 : lv === 2 ? D.HYPH_CK : D.HYPH3;
  const ws = take(rng, pool, 9);
  o.push(sec('Schwing die Silben. Schreib das Wort getrennt.', () => col(ws.slice(0, 4).map((h) => boxRow(KIT.sent(plain(h), 260), h, 'trenn', lv === 3 ? 220 : 170)))));
  const nw = lv === 3 ? 2 : 1;
  const items = ws.slice(4, 9).map((h) => ({ q: '', r: h, w: wrongSplits(rng, h).slice(0, nw) })).filter((x) => x.w.length === nw).slice(0, lv === 1 ? 3 : 4);
  o.push(sec('Wo darf man trennen? Kreise ein.', () => P.mcCards(rng, items.map((x) => Object.assign(x, { calc: 'trennw' })), { layout: 'row' })));
  o.push(sec(lv === 3 ? 'Schreib die Regel für ck und st auf.' : 'Trenne die Wörter aus deinem Namen und Wohnort.', () => KIT.fill('write', '', lv === 3 ? 'Aufgabe 3: ck bleibt zusammen (Zu-cker), st wird getrennt (Fens-ter). Eigene Worte zählen.' : 'Aufgabe 3: Getrennt nach Sprechsilben; ein einzelner Vokal am Wortanfang wird nicht abgetrennt.', 70)));
  return done(o, 'Trennen am Zeilenende', 'Die Kinder trennen Wörter nach Sprechsilben, die sie beim Schwingen hören. Ein einzelner Mitlaut kommt auf die neue Zeile (Ta-sche), von mehreren der letzte (Kat-ze, Fens-ter); ck bleibt zusammen (Zu-cker); ein einzelner Vokal wird nicht abgetrennt.', 'Lassen Sie die Kinder bei jeder Silbe einen Schritt machen.');
}

/* ================================================================ G3-444 Lernwörterkartei und Abschreiben */
const SW4 = ['schwingen', 'verlängern', 'ableiten', 'merken'];
const stratRows = (rng, n) => { const by = 'svam'.split('').map((k) => D.STRATEGY_WORDS3.filter((x) => x[1] === k)); const ks = rng.shuffle([0, 1, 2, 3, rng.int(0, 3)]).slice(0, n); return ks.map((k) => { const w = by[k].splice(rng.int(0, by[k].length - 1), 1)[0]; return { q: w[0], c: k }; }); };
function copyErr(rng, s) {
  const words = s.replace(/\.$/, '').split(' ');
  const cand = words.map((w, i) => [w, i]).filter(([w]) => D.COPY_ERR[w]);
  const [w, i] = rng.pick(cand);
  const copy = words.slice(); copy[i] = D.COPY_ERR[w];
  return KIT.cardAuto(`${sentH(`Der Satz: ${esc(s)}`, W - 32)}<div style="display:flex;align-items:center;gap:8px">${KIT.small('Abgeschrieben:')}${KIT.pick(copy, i, { calc: `abschrift:${w}`, gap: 6, keyText: D.COPY_ERR[w] })}</div>`, 'padding:6px 14px');
}
/** a card of the three-box file: right -> one box on (from box 3: out of the file, learnt); wrong -> back to box 1 */
function karteiItem(rng, combo, out = false) {
  const [fach, ok] = combo;
  const opts = ['Fach 1', 'Fach 2', 'Fach 3'].concat(out ? ['aus der Kartei'] : []);
  const right = ok ? (fach === 3 ? 'aus der Kartei' : `Fach ${fach + 1}`) : 'Fach 1';
  return fixedItem(`Karte aus Fach ${fach}: Du hast das Wort ${ok ? 'richtig' : 'falsch'} geschrieben. Wohin kommt die Karte?`, opts, opts.indexOf(right), { calc: `kartei:${fach}:${ok ? 1 : 0}`, row: false });
}
function kartei(lv, rng) {
  const o = [];
  const ss = take(rng, D.COPY_SENT, 3);
  if (lv === 1) {
    o.push(sec('So schreibst du richtig ab. Ordne: Schreib 1 bis 5.', () => P.orderCards(rng, D.COPY_STEPS, { calcPrefix: 'copy' })));
    o.push(sec('Finde den Fehler in der Abschrift. Kreise ihn ein.', () => col(ss.slice(0, 2).map((s) => copyErr(rng, s)))));
    o.push(sec('Schreib den Satz ab und vergleiche Wort für Wort.', () => KIT.fill('write', ss[2], `Aufgabe 3: „${ss[2]}“ fehlerfrei abgeschrieben.`, 70)));
  } else if (lv === 2) {
    o.push(sec('Die Lernwörterkartei: Wohin kommt die Karte? Kreise ein.', () => col(take(rng, [[1, true], [1, false], [2, true]], 2).map((c) => karteiItem(rng, c)))));
    o.push(sec('Welche Strategie hilft bei dem Wort? Kreuze an.', () => P.sortTable(stratRows(rng, 4), SW4, { colW: 100 })));
    o.push(sec('Schreib drei Lernwörter mit einem Satz dazu.', () => KIT.fill('write', '', 'Aufgabe 3: Drei Lernwörter, je in einem eigenen Satz, richtig geschrieben.', 70)));
  } else {
    // level 3: one copy to check (level 1 practises two), room for the box moves and three words with their strategy
    o.push(sec('Finde den Fehler in der Abschrift. Kreise ihn ein.', () => col(ss.slice(0, 1).map((s) => copyErr(rng, s)))));
    o.push(sec('Welche Strategie hilft bei dem Wort? Kreuze an.', () => P.sortTable(stratRows(rng, 4), SW4, { colW: 100 })));
    // level 3: the harder moves – out of box 3, on from box 2, back from box 2 or 3 (fix round 2026-12-17: level 3 drew the easiest card)
    o.push(sec('Die Lernwörterkartei: Wohin kommt die Karte? Kreise ein.', () => col((() => { const a = rng.pick([[3, true], [2, true]]); return rng.shuffle([a, rng.pick([[2, false], [3, false], [3, true], [2, true]].filter((c) => c !== a && !(c[0] === a[0] && c[1] === a[1])))]); })().map((c) => karteiItem(rng, c, true)))));
    o.push(KIT.fill('write', 'Schreib deine drei schwierigsten Wörter und deine Strategie.', 'Das freie Feld: Drei Wörter mit passender Strategie. Eigene Wörter zählen.', 105));
  }
  return done(o, 'Lernwörterkartei und Abschreiben', 'Die Kinder üben Rechtschreibung selbstständig: Sie schreiben in fünf Schritten ab (lesen, merken, abdecken, aufschreiben, vergleichen), finden Fehler in einer Abschrift, ordnen Lernwörter einer Strategie zu (schwingen, verlängern, ableiten, merken) und arbeiten mit der Lernwörterkartei (richtig: ein Fach weiter, aus Fach 3 heraus: gelernt, aus der Kartei; falsch: zurück in Fach 1).', 'Eine Kartei aus einem Schuhkarton mit drei Fächern reicht.');
}

const MODES = { suche, quellen, medien, strategie, detektiv, erzaehlkarte, sprache, theater, umfrage, vortrag, handschrift, wortspeicher, bittbrief, textsorte, fabelcomic, quatschwort, zeitform, endungen, satzart, bausteine, komposita, verlaengern, vokal, wortstamm, trennen, kartei };
module.exports = { MODES };
