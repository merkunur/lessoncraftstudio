/**
 * su-de-3-modes-2.js — the pages of Batch SU-3, part 2 (German Sachunterricht Klasse 3, 2026-12-08): G3-722 magnet,
 * G3-723 strom, G3-724 gefahr (its Suchbild a page drawing since art batch C), G3-725 energie, G3-726 auge,
 * G3-727 schutz, G3-728 grenzen, G3-729 karte, G3-730 stufen, G3-731 fahrrad, G3-732 verkehr, G3-733 zeitleiste, G3-734 steinzeit, G3-735 quellen,
 * G3-736 erfindung. Same shape as part 1 (su-de-3-modes.js, whose helpers it uses); banks data/sach/su-de-3.js.
 */
'use strict';
const S = require('./su-de-3-kit.js');
const D = require('../../data/sach/su-de-3.js');
const { rowsMixed, draw, teacher } = require('./su-de-1-modes.js');
const { take, tfPick, ask, textOrder, flex, picBalance } = require('./su-de-2-modes.js');
/** the teacher's key line: a sentence keeps no full stop before its colon («… im Supermarkt: heute», not «….: heute»);
 *  a question takes no colon («Wie warm ist es im Wald? 16 °C») */
const keyLine = (pairs) => pairs.map(([a, b]) => { const s = String(a).replace(/\.$/, ''); return /[?!]$/.test(s) ? `${s} ${b}` : `${s}: ${b}`; }).join(' · ');
const rf = (rows) => keyLine(rows.map(([s, t]) => [s, t ? 'richtig' : 'falsch']));
const { two, spread, labelled, optRow, pairBoard, sachOf, wr, slotsIn, artsIn } = require('./su-de-3-modes.js');

const { K, W, A3, esc } = S;
const MODES = {};
const AN = ['ziehen sich an', 'stoßen sich ab'];
const LEUCHT = ['leuchtet', 'leuchtet nicht'];
/** a row of word cards, each with a box for a number (labelling a wide drawing) */
function partGrid(words, keyOf, id, cw = 334, h = 46) {
  return `<div style="display:flex;flex-wrap:wrap;justify-content:space-between;row-gap:6px;width:${W}px">${words.map((w, i) => K.card(`${S.word(w)}<div data-c3-item="${id}${i + 1}" data-c3-key="${esc(String(keyOf(w)))}">${S.numBox(36)}</div>`,
    cw, h, '', 'display:flex;align-items:center;justify-content:space-between;padding:0 10px;')).join('')}${words.length % 2 ? `<div style="width:${cw}px"></div>` : ''}</div>`;
}
/** a question card with its options in a row in the order given (letters A, B, C, D) */
function fixedChoice(q, opts, right, id, w = W) {
  return K.card(`<div style="display:flex;flex-direction:column;gap:7px">${S.sent(q, w - 40)}<div data-c3-item="${id}" data-c3-key="${esc(opts[right])}" style="display:flex;gap:30px">${opts.map((o, i) => K.opt(o, i === right, '', 24)).join('')}</div></div>`, w, 'auto', '', 'padding:9px 14px;');
}

/* ================================================================ G3-722 Magnete: Pole und Kraft */
MODES.magnet = (lv, rng) => {
  const sach = sachOf('Jeder Magnet hat einen Nordpol (in der Schule meist rot) und einen Südpol (grün). Gleiche Pole stoßen sich ab, ungleiche ziehen sich an. An den Polen ist die Kraft am stärksten. Die Magnetkraft wirkt durch Papier, Holz, Glas und Wasser. Magnete ziehen Eisen an (auch Stahl, Nickel und Kobalt), aber nicht alle Metalle: Aluminium, Kupfer und Messing nicht. Je weiter weg, desto schwächer die Kraft.');
  const pairs = (n) => { const all = [['N', 'S'], ['S', 'N'], ['N', 'N'], ['S', 'S']]; if (n === 4) return rng.shuffle(all.slice()); const p = two(rng, all, (x) => x[0] !== x[1], n); return K.shuffleUnpatterned(rng, rng.shuffle(p.slice()), (x) => x[0] !== x[1]); };
  const rows = (P, h) => `<div style="display:flex;flex-direction:column;gap:6px">${P.map(([l, r], i) => optRow(S.art(A3.magnete(300, l, r)), AN, l === r ? 1 : 0, 'm' + (i + 1), h)).join('')}</div>`;
  const reach = () => { const cm = take(rng, [1, 2, 3, 4, 5, 6], 3); const mx = D.MAGNETE[cm.indexOf(Math.max(...cm))];
    const tbl = S.grid({ head: ['Magnet', 'Entfernung'], rows: D.MAGNETE.map((m, i) => [S.word(m), `<span class="s1-word" data-dk-box data-s3-cm="${m}|${cm[i]}">${cm[i]} cm</span>`]), widths: [300, 300], rowH: 42, headH: 38 });
    return { cm, mx, html: tbl + S.choose('Welcher Magnet zieht die Büroklammer aus der größten Entfernung an?', D.MAGNETE, D.MAGNETE.indexOf(mx), 'q1', rng) }; };
  const keyP = (P) => keyLine(P.map(([l, r]) => [`${l} und ${r}`, l === r ? AN[1] : AN[0]]));
  if (lv === 1) {
    const P = pairs(3); const sents = tfPick(rng, D.MAGNET_SAETZE, 1, 1);
    const html = S.part(1, 'Was passiert, wenn du die Magnete so zusammenschiebst? Kreuze an.') + rows(P, 96) +
      S.part(2, 'Stimmt der Satz? Kreuze an.') + S.tfRows({ rows: sents, rowH: 54, gap: 5 }) + S.part(3, 'Male einen Magneten: den Nordpol rot, den Südpol grün.') + draw('mein Magnet', 110);
    return { html, meta: { pole: P.map((x) => x.join('')), saetze: sents.map((r) => r[0]) }, extraPages: teacher('Magnete: Pole und Kraft', [{ label: 'Lösung', text: keyP(P) + ' · ' + rf(sents) + ' · Nordpol rot, Südpol grün' }, sach]) };
  }
  if (lv === 2) {
    const P = pairs(4); const R = reach();
    const html = S.part(1, 'Was passiert, wenn du die Magnete so zusammenschiebst? Kreuze an.') + rows(P, 86) +
      S.part(2, 'Lena hat gemessen, aus welcher Entfernung ein Magnet eine Büroklammer anzieht.') + R.html;
    return { html, meta: { pole: P.map((x) => x.join('')), reichweite: R.cm }, extraPages: teacher('Magnete: Pole und Kraft', [{ label: 'Lösung', text: keyP(P) + ' · ' + R.mx }, sach]) };
  }
  const P = pairs(2); const sents = tfPick(rng, D.MAGNET_SAETZE, 1, 1); const R = reach();
  const html = S.part(1, 'Ziehen sich die Magnete an, oder stoßen sie sich ab? Kreuze an.') + rows(P, 84) + S.part(2, 'Stimmt der Satz? Kreuze an.') + S.tfRows({ rows: sents, rowH: 52, gap: 5 }) +
    S.part(3, 'Lena hat gemessen, aus welcher Entfernung ein Magnet eine Büroklammer anzieht.') + R.html;
  return { html, meta: { pole: P.map((x) => x.join('')), saetze: sents.map((r) => r[0]), reichweite: R.cm }, extraPages: teacher('Magnete: Pole und Kraft', [{ label: 'Lösung', text: keyP(P) + ' · ' + rf(sents) + ' · ' + R.mx }, sach]) };
};

/* ================================================================ G3-723 Ein Stromkreis */
MODES.strom = (lv, rng) => {
  const sach = sachOf('Strom fließt nur in einem geschlossenen Stromkreis: von der Batterie durch die Leitung, das Lämpchen und den Schalter zurück zur Batterie. Ist der Schalter offen oder eine Leitung unterbrochen, leuchtet das Lämpchen nicht. Schaltzeichen: Batterie (langer dünner und kurzer dicker Strich), Lampe (Kreis mit Kreuz), Schalter (offen: schräger Strich; geschlossen: gerader Strich). Metalle leiten den Strom (Eisennagel, Münze, Alufolie, Büroklammer), Holz, Glas, Kunststoff, Gummi und Wolle nicht. Versuche nur mit einer Batterie, nie mit der Steckdose.');
  const Z = D.SCHALTZEICHEN; const zk = Object.keys(Z);
  const sym = (n, h, fs) => { const ks = take(rng, zk, n); const perm = S.mix(rng, n); return { ks, html: S.matchBoard({ lefts: ks.map((k) => ({ f: { svg: 's3-schalt-' + k, de: Z[k] } })), rights: perm.map((p) => ({ text: Z[ks[p]] })), key: ks.map((_, i) => perm.indexOf(i)), cardW: 200, rightW: 280, cardH: h, figSize: fs, gap: 6 }) }; };
  const lit = (v) => v === 'zu' || v === 'ohne';
  const circuits = (vs, h, px) => `<div style="display:flex;flex-direction:column;gap:6px">${vs.map((v, i) => optRow(S.art(A3.stromkreis(px, v)), LEUCHT, lit(v) ? 0 : 1, 'c' + (i + 1), h, 150)).join('')}</div>`;
  const leiter = (n) => rowsMixed(rng, two(rng, D.LEITER, (x) => x.leitet, n).map((x) => ({ f: x.f, text: x.f ? x.f.de : x.text, key: x.leitet ? 0 : 1 })));
  const lc = ['leitet', 'leitet nicht'];
  const keyC = (vs) => keyLine(vs.map((v, i) => [`Stromkreis ${i + 1}`, LEUCHT[lit(v) ? 0 : 1]]));
  if (lv === 1) {
    const M = sym(3, 76, 60); const vs = rng.shuffle([rng.pick(['zu', 'ohne']), rng.pick(['auf', 'luecke'])]);
    const html = S.part(1, 'Welches Schaltzeichen ist das? Verbinde.') + M.html + S.part(2, 'Leuchtet das Lämpchen? Kreuze an.') + circuits(vs, 136, 230);
    return { html, meta: { zeichen: M.ks, kreise: vs }, extraPages: teacher('Ein Stromkreis', [{ label: 'Lösung', text: keyLine(M.ks.map((k) => ['Zeichen', Z[k]])) + ' · ' + keyC(vs) }, sach]) };
  }
  if (lv === 2) {
    const vs = rng.shuffle(['zu', 'auf', 'luecke', 'ohne']); const M = sym(2, 70, 56);
    const html = S.part(1, 'Leuchtet das Lämpchen? Kreuze an.') + circuits(vs, 112, 190) + S.part(2, 'Welches Schaltzeichen ist das? Verbinde.') + M.html;
    return { html, meta: { kreise: vs, zeichen: M.ks }, extraPages: teacher('Ein Stromkreis', [{ label: 'Lösung', text: keyC(vs) + ' · ' + M.ks.map((k) => Z[k]).join(', ') }, sach]) };
  }
  const rows = leiter(5); const shown = rows.map((r) => r.text);
  const sents = tfPick(rng, D.STROM_SAETZE.map((s) => (D.STROM_ERSATZ[s[0]] && shown.some((t) => s[0].includes(t)) ? D.STROM_ERSATZ[s[0]] : s)), 2, 2);
  const html = S.part(1, 'Leitet das den Strom? Kreuze an.') + S.sortTable({ cols: lc, rows, colW: 120, rowH: 58, figSize: 50, headH: 40, gap: 5 }) +
    S.part(2, 'Stimmt der Satz? Kreuze an.') + S.tfRows({ rows: sents, rowH: 52, gap: 5 });
  return { html, meta: { stoffe: rows.map((r) => r.text), saetze: sents.map((r) => r[0]), art: artsIn(rows.map((r) => r.f)) }, extraPages: teacher('Ein Stromkreis', [{ label: 'Lösung', text: keyLine(rows.map((r) => [r.text, lc[r.key]])) + ' · ' + rf(sents) }, sach]) };
};

/* ================================================================ G3-724 Sicher mit Strom (the Suchbild a page drawing, art batch C) */
MODES.gefahr = (lv, rng) => {
  const sach = sachOf('Strom aus der Steckdose (230 Volt) und aus Oberleitungen kann lebensgefährlich sein. Regeln: nie etwas in die Steckdose stecken; elektrische Geräte nie in der Nähe von Wasser benutzen und Stecker nicht mit nassen Händen anfassen; kaputte Kabel nicht berühren und einem Erwachsenen sagen; den Stecker am Stecker ziehen; Drachen weit weg von Stromleitungen steigen lassen; nie auf Strommasten oder abgestellte Bahnwaggons klettern. Eine kleine Batterie aus dem Spielzeug ist für Versuche ungefährlich; Knopfzellen gehören aber nie in den Mund, verschluckt sind sie lebensgefährlich.');
  const bild = (px) => `<div style="display:flex;justify-content:center;width:${W}px">${S.fig(D.SUCHBILD, px)}</div>`;
  const slots = slotsIn([D.SUCHBILD]), art = artsIn([D.SUCHBILD]);
  if (lv === 1 || lv === 2) {
    const G = take(rng, D.STROM_GEFAHR, 3);
    let html = S.part(1, 'Suche die vier Gefahren im Bild und kreise sie rot ein.') + bild(lv === 1 ? 424 : 274) + S.part(2, 'Welche Regel passt? Verbinde.') + pairBoard(rng, G, 300, 310, 72, 6);
    let key = keyLine(G);
    // level 2: never a sentence that a rule on the page answers (native read, art batch C)
    if (lv === 2) { const sents = tfPick(rng, D.GEFAHR_SAETZE.filter((r) => !G.some((g) => g[2] === r[2])), 1, 1); html += S.part(3, 'Stimmt der Satz? Kreuze an.') + S.tfRows({ rows: sents, rowH: 50, gap: 5 }); key += ' · ' + rf(sents); }
    return { html, meta: { gefahren: G.map((g) => g[0]), art, slots }, extraPages: teacher('Sicher mit Strom', [{ label: 'Lösung', text: 'Im Suchbild: Gabel in der Steckdose, Föhn an der Badewanne, kaputtes Kabel, Drachen an der Stromleitung · ' + key }, sach]) };
  }
  const sents = tfPick(rng, D.GEFAHR_SAETZE.filter((r) => r[2] !== 'drachen'), 2, 2);   // the question of part 3 answers the kite sentence
  const html = S.part(1, 'Suche die vier Gefahren im Bild und kreise sie rot ein.') + bild(290) + S.part(2, 'Stimmt der Satz? Kreuze an.') + S.tfRows({ rows: sents, rowH: 50, gap: 5 }) +
    S.part(3, 'Warum darfst du einen Drachen nicht nahe an einer Stromleitung steigen lassen? Schreibe.') + wr(2);
  return { html, meta: { saetze: sents.map((r) => r[0]), art, slots }, extraPages: teacher('Sicher mit Strom', [{ label: 'Lösung', text: rf(sents) + ' · Der Strom kann über die nasse Schnur in den Körper fließen; das ist lebensgefährlich.' }, sach]) };
};

/* ================================================================ G3-725 Strom erzeugen und Energie sparen */
MODES.energie = (lv, rng) => {
  const sach = sachOf('Wind, Sonne und Wasser sind erneuerbare Energien: Sie gehen nicht zu Ende. Kohle, Erdöl und Erdgas sind vor sehr langer Zeit aus Pflanzen und Tieren entstanden und gehen einmal zu Ende; beim Verbrennen entsteht Kohlendioxid, das das Klima verändert. Energie sparen: Licht aus, Geräte ganz aus statt Stand-by, kurz und kräftig lüften statt Fenster kippen, Kühlschrank schnell schließen, Fahrrad statt Auto.');
  const c1 = ['erneuerbar', 'geht einmal zu Ende'], c2 = ['spart Energie', 'verschwendet Energie'];
  // level 1: each source beside its picture (art wiring 2026-12-08); level 2 (five sources, a question and a second sort)
  // has no room for pictures that read and keeps the words
  const et = (n, pics) => rowsMixed(rng, two(rng, D.ENERGIETRAEGER, (r) => r[1] === 'erneuerbar', n).map(([t, k, f]) => (pics ? { f, text: t, key: k === 'erneuerbar' ? 0 : 1 } : { text: t, key: k === 'erneuerbar' ? 0 : 1 })));
  const sp = (n) => rowsMixed(rng, two(rng, D.ENERGIE_SPAREN, (r) => r[1] === 'spart', n).map(([t, k]) => ({ text: t, key: k === 'spart' ? 0 : 1 })));
  const kl = (r1, r2) => keyLine(r1.map((r) => [r.text, c1[r.key]])) + (r2 ? ' · ' + keyLine(r2.map((r) => [r.text, c2[r.key]])) : '');
  if (lv === 1) {
    const r1 = et(4, true), r2 = sp(4);
    const html = S.part(1, 'Daraus wird Strom gemacht: Ist es erneuerbar, oder geht es einmal zu Ende? Kreuze an.') + S.sortTable({ cols: c1, rows: r1, colW: 140, rowH: 72, figSize: 66, headH: 44, gap: 5 }) +
      S.part(2, 'Spart das Energie? Kreuze an.') + S.sortTable({ cols: c2, rows: r2, colW: 140, rowH: 54, headH: 44, gap: 5, id: 'e' });
    return { html, meta: { traeger: r1.map((r) => r.text), sparen: r2.map((r) => r.text), art: artsIn(r1.map((r) => r.f)) }, extraPages: teacher('Strom erzeugen und Energie sparen', [{ label: 'Lösung', text: kl(r1) + ' · ' + keyLine(r2.map((r) => [r.text, c2[r.key]])) }, sach]) };
  }
  if (lv === 2) {
    const r1 = et(5), r2 = sp(3);
    const html = S.part(1, 'Daraus wird Strom gemacht: Ist es erneuerbar, oder geht es einmal zu Ende? Kreuze an.') + S.sortTable({ cols: c1, rows: r1, colW: 140, rowH: 40, headH: 40, gap: 5 }) +
      S.part(2, 'Kreuze an.') + ask(rng, D.ENERGIE_FRAGEN[0], 'q1') +
      S.part(3, 'Spart das Energie? Kreuze an.') + S.sortTable({ cols: c2, rows: r2, colW: 140, rowH: 44, headH: 40, gap: 5, id: 'e' });
    return { html, meta: { traeger: r1.map((r) => r.text), sparen: r2.map((r) => r.text) }, extraPages: teacher('Strom erzeugen und Energie sparen', [{ label: 'Lösung', text: kl(r1) + ' · ' + D.ENERGIE_FRAGEN[0][1][0] + ' · ' + keyLine(r2.map((r) => [r.text, c2[r.key]])) }, sach]) };
  }
  const sents = tfPick(rng, D.ENERGIE_SAETZE, 2, 1); const r2 = sp(4);
  const html = S.part(1, 'Stimmt der Satz? Kreuze an.') + S.tfRows({ rows: sents, rowH: 54, gap: 5 }) +
    S.part(2, 'Spart das Energie? Kreuze an.') + S.sortTable({ cols: c2, rows: r2, colW: 140, rowH: 50, headH: 44, gap: 5 }) +
    S.part(3, 'Wie kannst du in der Schule Energie sparen? Schreibe eine Idee auf.') + wr(1);
  return { html, meta: { saetze: sents.map((r) => r[0]), sparen: r2.map((r) => r.text) }, extraPages: teacher('Strom erzeugen und Energie sparen', [{ label: 'Lösung', text: rf(sents) + ' · ' + keyLine(r2.map((r) => [r.text, c2[r.key]])) + ' · Die Idee ist die eigene der Kinder.' }, sach]) };
};

/* ================================================================ G3-726 Das Auge */
MODES.auge = (lv, rng) => {
  const sach = sachOf('Von außen sieht man am Auge die Augenbraue, das Lid mit den Wimpern, das Weiße, die farbige Iris und in der Mitte die schwarze Pupille. Durch die Pupille fällt das Licht ins Auge. Im Hellen wird die Pupille klein, im Dunkeln groß. Linse und Sehnerv liegen innen und sind von außen nicht zu sehen. Schutz: nie in die Sonne schauen, Sonnenbrille mit UV-Schutz, Abstand und Pausen am Bildschirm, gutes Licht beim Lesen, nicht reiben, keinen Laserpointer.');
  const nums = {}; rng.shuffle([1, 2, 3, 4, 5]).forEach((x, i) => { nums[D.AUGE_TEILE[i]] = x; });
  const eye = (px) => A3.auge(px, nums);
  const pupil = (id) => { const hell = rng.next() < 0.5; return { hell, html: S.part(id, hell ? 'Welches Auge schaut gerade ins helle Licht? Kreuze an.' : 'Welches Auge ist gerade im Dunkeln? Kreuze an.') +
    S.picChoice({ cards: rng.shuffle(['klein', 'gross']).map((k) => ({ html: S.fig({ svg: 's3-auge-' + k }, 120), name: k === 'klein' ? 'kleine Pupille' : 'große Pupille', right: hell === (k === 'klein') })), id: 'p1', cardW: 300, cardH: 196, size: 120 }) }; };
  const keyP = (ws) => keyLine(ws.map((w) => [w, nums[w]]));
  if (lv === 1) {
    const ws = take(rng, D.AUGE_TEILE, 3); const P = pupil(2); const sents = tfPick(rng, D.AUGE_SAETZE, 1, 1);
    const html = S.part(1, 'Schau dir das Auge an. Schreibe die Nummer zu jedem Teil.') + labelled(eye(380), ws, (w) => nums[w], 't', 240, 50, 10) + P.html +
      S.part(3, 'Stimmt der Satz? Kreuze an.') + S.tfRows({ rows: sents, rowH: 52, gap: 5 });
    return { html, meta: { teile: ws, saetze: sents.map((r) => r[0]) }, extraPages: teacher('Das Auge', [{ label: 'Lösung', text: keyP(ws) + ' · ' + (P.hell ? 'helles Licht: kleine Pupille' : 'im Dunkeln: große Pupille') + ' · ' + rf(sents) }, sach]) };
  }
  if (lv === 2) {
    const ws = rng.shuffle(D.AUGE_TEILE.slice()); const P = pupil(2);
    const html = S.part(1, 'Beschrifte das Auge: Schreibe die Nummer zu jedem Teil.') + labelled(eye(380), ws, (w) => nums[w], 't', 240, 44, 6) + P.html +
      S.part(3, 'Kreuze an.') + ask(rng, D.AUGE_FRAGEN[0], 'q1', 'col');
    return { html, meta: { teile: ws }, extraPages: teacher('Das Auge', [{ label: 'Lösung', text: keyP(D.AUGE_TEILE) + ' · ' + (P.hell ? 'helles Licht: kleine Pupille' : 'im Dunkeln: große Pupille') + ' · ' + D.AUGE_FRAGEN[0][1][0] }, sach]) };
  }
  const sents = tfPick(rng, D.AUGE_SAETZE, 2, 1); const P = pupil(2);
  const html = S.part(1, 'Stimmt der Satz? Kreuze an.') + S.tfRows({ rows: sents, rowH: 50, gap: 5 }) + P.html +
    S.part(3, 'Kreuze an.') + ask(rng, D.AUGE_FRAGEN[0], 'q1', 'col');
  return { html, meta: { saetze: sents.map((r) => r[0]) }, extraPages: teacher('Das Auge', [{ label: 'Lösung', text: rf(sents) + ' · ' + (P.hell ? 'helles Licht: kleine Pupille' : 'im Dunkeln: große Pupille') + ' · ' + D.AUGE_FRAGEN[0][1][0] }, sach]) };
};

/* ================================================================ G3-727 Den Körper schützen */
MODES.schutz = (lv, rng) => {
  const sach = sachOf('Augen, Haut und Kopf schützen Sonnenbrille, Sonnencreme und Sonnenhut; mittags in den Schatten gehen. Sehr lauter Lärm kann die Ohren für immer schädigen: Musik im Kopfhörer leise stellen, Abstand zu Lautsprechern, Gehörschutz bei Konzerten. Rauchen schadet Lunge und Herz, Nikotin macht süchtig, auch Passivrauch schadet. Zigaretten und Alkohol dürfen an Kinder nicht verkauft werden (Jugendschutzgesetz). Das Schild mit der durchgestrichenen Zigarette heißt Rauchen verboten.');
  const cols = ['schützt mich', 'schadet mir'];
  // the ear rows beside their pictures (art batch E, 2026-12-09); picBalance keeps a picture from telling the column
  const srt = (n) => picBalance(rowsMixed(rng, two(rng, D.SCHUTZ_SORT, (r) => r[1] === 'schuetzt', n).map(([t, k]) => ({ f: D.SCHUTZ_BILDER[t], text: t, long: true, key: k === 'schuetzt' ? 0 : 1 }))));
  const sign = () => flex(S.fig({ svg: 's3-rauchverbot' }, 110) + S.choose(D.SCHUTZ_FRAGEN[0][0], D.SCHUTZ_FRAGEN[0][1], D.SCHUTZ_FRAGEN[0][2], 'q1', rng, 'col', 22, W - 130), 14);
  const match = () => { const perm = S.mix(rng, 3); const X = D.SCHUETZER; return S.matchBoard({ lefts: X.map((x) => ({ f: x.f, text: x.f.de })), rights: perm.map((p) => ({ text: X[p].schuetzt })), key: X.map((_, i) => perm.indexOf(i)), cardW: 260, rightW: 220, cardH: 68, figSize: 56, gap: 6 }); };
  const keyM = keyLine(D.SCHUETZER.map((x) => [x.f.de, x.schuetzt]));
  if (lv === 1) {
    const rows = srt(4);
    const html = S.part(1, 'Was schützt die Sonnenbrille, die Sonnencreme, der Sonnenhut? Verbinde.') + match() +
      S.part(2, 'Schützt dich das, oder schadet es dir? Kreuze an.') + S.sortTable({ cols, rows, colW: 120, rowH: 51, figSize: 48, headH: 40, gap: 5 }) + S.part(3, 'Schau dir das Schild an.') + sign();
    return { html, meta: { dinge: rows.map((r) => r.text), art: artsIn(rows.map((r) => r.f)) }, extraPages: teacher('Den Körper schützen', [{ label: 'Lösung', text: keyM + ' · ' + keyLine(rows.map((r) => [r.text, cols[r.key]])) + ' · Rauchen verboten' }, sach]) };
  }
  if (lv === 2) {
    const rows = srt(6); const sents = tfPick(rng, D.DROGEN_SAETZE, 1, 1);
    const html = S.part(1, 'Schützt dich das, oder schadet es dir? Kreuze an.') + S.sortTable({ cols, rows, colW: 120, rowH: 51, figSize: 48, headH: 40, gap: 5 }) +
      S.part(2, 'Stimmt der Satz? Kreuze an.') + S.tfRows({ rows: sents, rowH: 50, gap: 5 }) + S.part(3, 'Schau dir das Schild an.') + sign();
    return { html, meta: { dinge: rows.map((r) => r.text), saetze: sents.map((r) => r[0]), art: artsIn(rows.map((r) => r.f)) }, extraPages: teacher('Den Körper schützen', [{ label: 'Lösung', text: keyLine(rows.map((r) => [r.text, cols[r.key]])) + ' · ' + rf(sents) + ' · Rauchen verboten' }, sach]) };
  }
  const sents = tfPick(rng, D.DROGEN_SAETZE, 2, 1);
  const html = S.part(1, 'Stimmt der Satz? Kreuze an.') + S.tfRows({ rows: sents, rowH: 52, gap: 5 }) + S.part(2, 'Schau dir das Schild an.') + sign() +
    S.part(3, 'Was sagst du, wenn dir jemand eine Zigarette anbietet? Schreibe.') + wr(2);
  return { html, meta: { saetze: sents.map((r) => r[0]) }, extraPages: teacher('Den Körper schützen', [{ label: 'Lösung', text: rf(sents) + ' · Rauchen verboten · zum Beispiel: Nein danke, das schadet mir.' }, sach]) };
};

/* ================================================================ G3-728 Mein Körper gehört mir */
MODES.grenzen = (lv, rng) => {
  const sach = sachOf('Ein gutes Geheimnis macht Freude und wird bald gelüftet (eine Überraschung). Ein schlechtes Geheimnis macht Angst oder Bauchweh, und jemand droht oder verlangt Schweigen: Das darf und soll das Kind erzählen; das ist kein Petzen. Jedes Kind darf Nein sagen, auch zu Erwachsenen. Glaubt ein Erwachsener nicht, erzählt das Kind es dem nächsten. Nummer gegen Kummer: 116 111 (kostenlos, anonym, montags bis samstags 14 bis 20 Uhr). Das Blatt gibt die Nummer vor: Die Kinder schreiben sie ab und lernen sie; aus dem Gedächtnis wird sie nicht abgefragt.');
  const cols = ['gutes Geheimnis', 'schlechtes Geheimnis'];
  const srt = (n) => rowsMixed(rng, two(rng, D.GEHEIMNISSE, (r) => r[1] === 'gut', n).map(([t, k]) => ({ text: t, key: k === 'gut' ? 0 : 1 })));
  const tbl = (rows, h) => S.sortTable({ cols, rows, colW: 120, rowH: h, headH: 46, gap: 5 });
  const merk = K.card(`<div style="flex:1;text-align:center;line-height:1.35">${S.sent('Die Nummer gegen Kummer für Kinder: 116 111', W - 40)}${S.sent('Der Anruf kostet nichts. Montag bis Samstag, 14 bis 20 Uhr.', W - 40)}</div>`, W, 62, '', 'display:flex;align-items:center;justify-content:center;padding:2px 14px;', 'l2-card l2-cream');
  const phone = (id) => merk + `<div style="height:4px"></div>` + S.letterRow('Schreibe die Nummer hier ab:', '116 111', id, 56, 170).replace(`data-c3-item="${id}"`, `data-c3-copy="1" data-c3-item="${id}"`);
  if (lv === 1) {
    const rows = srt(4);
    const html = S.part(1, 'Ist das ein gutes oder ein schlechtes Geheimnis? Kreuze an.') + tbl(rows, 66) +
      S.part(2, 'Merk dir die Nummer gegen Kummer. Schreibe sie ab.') + phone('z1') + S.part(3, 'Wem kannst du dich anvertrauen? Schreibe zwei Personen auf.') + wr(2);
    return { html, meta: { geheimnisse: rows.map((r) => r.text) }, extraPages: teacher('Mein Körper gehört mir', [{ label: 'Lösung', text: keyLine(rows.map((r) => [r.text, cols[r.key]])) + ' · 116 111 · Die Vertrauenspersonen sind die eigenen der Kinder.' }, sach]) };
  }
  if (lv === 2) {
    const rows = srt(6); const sents = tfPick(rng, D.GRENZEN_SAETZE, 1, 1);
    const html = S.part(1, 'Ist das ein gutes oder ein schlechtes Geheimnis? Kreuze an.') + tbl(rows, 48) +
      S.part(2, 'Stimmt der Satz? Kreuze an.') + S.tfRows({ rows: sents, rowH: 52, gap: 5 }) + S.part(3, 'Merk dir die Nummer gegen Kummer. Schreibe sie ab.') + phone('z1');
    return { html, meta: { geheimnisse: rows.map((r) => r.text), saetze: sents.map((r) => r[0]) }, extraPages: teacher('Mein Körper gehört mir', [{ label: 'Lösung', text: keyLine(rows.map((r) => [r.text, cols[r.key]])) + ' · ' + rf(sents) + ' · 116 111' }, sach]) };
  }
  // Situationskarten (batch D, 2026-12-09): both Ja cards and two of the four Nein cards, in a non-telling order;
  // the caption names the situation, the face carries the feeling: reading the face is the skill. They replace the
  // true-or-false part of this level (level 2 keeps it): the faces need the room to be read
  const ja = D.SITUATIONEN.filter((x) => x.ja), nein = take(rng, D.SITUATIONEN.filter((x) => !x.ja), 2);
  const cards4 = ja.concat(nein); const sp = S.mix(rng, 4); const cards = sp.map((p) => cards4[p]);
  const GF = ['Ja-Gefühl', 'Nein-Gefühl'];
  const situ = `<div style="display:flex;justify-content:space-between;width:${W}px">` + cards.map((c, i) => K.card(`${S.fig(c.f, 128)}<div style="height:66px;display:flex;align-items:center">${S.sent(c.text, 140, 'style="text-align:center"')}</div>` +
    `<div data-c3-item="g${i + 1}" data-c3-key="${c.ja ? GF[0] : GF[1]}" style="display:flex;flex-direction:column;gap:3px">${GF.map((l, j) => K.opt(l, j === 0 ? c.ja : !c.ja, '', 22)).join('')}</div>`,
  160, 268, '', 'display:flex;flex-direction:column;align-items:center;gap:4px;padding:8px 6px 8px;')).join('') + '</div>';
  const html = S.part(1, 'Ja-Gefühl oder Nein-Gefühl? Kreuze an.') + situ +
    S.part(2, 'Merk dir die Nummer gegen Kummer. Schreibe sie ab.') + phone('z1') +
    S.part(3, 'Jemand will dich anfassen, und du hast ein Nein-Gefühl. Schreibe auf, was du sagst.') + wr(2);
  return { html, meta: { situationen: cards.map((c) => c.f.art), art: S.artsOf(cards.map((c) => c.f)) }, extraPages: teacher('Mein Körper gehört mir', [{ label: 'Lösung', text: keyLine(cards.map((c) => [c.text, c.ja ? GF[0] : GF[1]])) + ' · 116 111 · zum Beispiel: Nein! Hör auf! Das will ich nicht.' }, sach]) };
};

/* ================================================================ G3-729 Ortskarte: Legende und Maßstab */
MODES.karte = (lv, rng) => {
  const sach = sachOf('Eine Karte zeigt die Welt verkleinert von oben. Die Legende erklärt die Kartenzeichen, der Maßstab sagt, wie weit es in Wirklichkeit ist: Hier ist ein Kästchen 100 m. Norden ist oben, Süden unten, Osten rechts, Westen links. Entfernungen werden in Luftlinie von Mitte zu Mitte gezählt.');
  const m = Math.floor(rng.next() * A3.MAPS.length); const M = A3.MAPS[m]; const F = D.KARTE_FALL;
  const ks = Object.keys(M);
  const lines = []; for (let i = 0; i < ks.length; i++) for (let j = 0; j < ks.length; j++) if (i !== j) { const [a, b] = [M[ks[i]], M[ks[j]]]; if ((a[0] === b[0] || a[1] === b[1])) lines.push([ks[i], ks[j]]); }
  const dist = ([a, b]) => (Math.abs(M[a][0] - M[b][0]) + Math.abs(M[a][1] - M[b][1])) * 100;
  const dir = ([a, b]) => (M[b][1] < M[a][1] ? 'Norden' : M[b][1] > M[a][1] ? 'Süden' : M[b][0] > M[a][0] ? 'Osten' : 'Westen');
  const pickPairs = (n) => { const out = []; for (const p of rng.shuffle(lines.slice())) if (out.length < n && !out.some((q) => q.includes(p[0]) && q.includes(p[1]))) out.push(p); return out; };
  const distRows = (P, id0 = 1) => P.map((p, i) => S.numRow(S.sent(`Wie weit ist es in Luftlinie ${F[p[0]][1]} ${F[p[1]][2]}?`, W - 190), dist(p), 'z' + (i + id0), 50, 'm')).join('');
  const dirQ = (p, id) => { const R = ['Norden', 'Osten', 'Süden', 'Westen']; const sent = `In welcher Himmelsrichtung liegt ${F[p[1]][0]} ${F[p[0]][1]} aus?`; return S.choose(sent, R, R.indexOf(dir(p)), id, rng); };
  /** the map with its legend beside it: every sign on the map is explained on the page (on level 1 the three signs of the
   *  matching task are left out of the legend, the matching explains them) */
  const map = (px, skip = []) => { const keys = ks.filter((k) => !skip.includes(k)); return flex(S.art(A3.ortskarte(px, m)) +
    `<div data-s3-legende="1" style="display:flex;flex-direction:column;gap:3px;width:200px"><div class="s1-word" data-dk-box style="font-weight:800">Legende</div>${keys.map((k) => `<div style="display:flex;align-items:center;gap:8px">${S.art(A3.kartenzeichen(28, k))}${S.word(D.KARTE_ORTE[k])}</div>`).join('')}</div>`, 16); };
  const legend = (n, h, fs) => { const L = take(rng, ks, n); const perm = S.mix(rng, n); return { L, html: S.matchBoard({ lefts: L.map((k) => ({ f: { svg: 's3-karte-' + k, de: D.KARTE_ORTE[k] } })), rights: perm.map((p) => ({ text: D.KARTE_ORTE[L[p]] })), key: L.map((_, i) => perm.indexOf(i)), cardW: 200, rightW: 240, cardH: h, figSize: fs, gap: 6 }) }; };
  if (lv === 1) {
    const G = legend(3, 58, 52); const P = pickPairs(2);
    const html = S.part(1, 'Was bedeutet das Kartenzeichen? Verbinde.') + G.html + S.part(2, 'Schau dir die Karte an. Ein Kästchen sind 100 m.') + map(400, G.L) + distRows(P);
    return { html, meta: { karte: m, legende: G.L, wege: P.map((p) => p.join('-')) }, extraPages: teacher('Ortskarte', [{ label: 'Lösung', text: G.L.map((k) => D.KARTE_ORTE[k]).join(', ') + ' · ' + keyLine(P.map((p) => [`${F[p[0]][1]} ${F[p[1]][2]}`, dist(p) + ' m'])) }, sach]) };
  }
  if (lv === 2) {
    const P = pickPairs(4);
    const html = S.part(1, 'Schau dir die Karte an. Ein Kästchen sind 100 m.') + map(420) + S.part(2, 'Miss mit dem Maßstab und schreibe.') + distRows(P.slice(0, 2)) +
      S.part(3, 'Kreuze die Himmelsrichtung an.') + dirQ(P[2], 'q1') + dirQ(P[3], 'q2');
    return { html, meta: { karte: m, wege: P.map((p) => p.join('-')) }, extraPages: teacher('Ortskarte', [{ label: 'Lösung', text: keyLine(P.slice(0, 2).map((p) => [`${F[p[0]][1]} ${F[p[1]][2]}`, dist(p) + ' m'])) + ' · ' + keyLine(P.slice(2).map((p) => [`${F[p[1]][0]} ${F[p[0]][1]} aus`, dir(p)])) }, sach]) };
  }
  const P = pickPairs(2); const sents = tfPick(rng, D.KARTE_SAETZE, 1, 1);
  const html = S.part(1, 'Schau dir die Karte an. Ein Kästchen sind 100 m.') + map(380) + distRows(P.slice(0, 1)) + dirQ(P[1], 'q1') +
    S.part(2, 'Stimmt der Satz? Kreuze an.') + S.tfRows({ rows: sents, rowH: 48, gap: 5 }) +
    S.part(3, `Beschreibe den Weg ${F.schule[1]} ${F.spielplatz[2]} mit den Himmelsrichtungen.`) + wr(1);
  return { html, meta: { karte: m, wege: P.map((p) => p.join('-')), saetze: sents.map((r) => r[0]) }, extraPages: teacher('Ortskarte', [{ label: 'Lösung', text: `${F[P[0][0]][1]} ${F[P[0][1]][2]}: ${dist(P[0])} m · ${F[P[1][1]][0]} ${F[P[1][0]][1]} aus: ${dir(P[1])} · ` + rf(sents) + ' · Der Weg ist der eigene der Kinder.' }, sach]) };
};

/* ================================================================ G3-730 Unser Ort, Land und Europa */
MODES.stufen = (lv, rng) => {
  const sach = sachOf('Unser Ort liegt in einem Landkreis (oder ist eine kreisfreie Stadt), der Landkreis in einem Bundesland, das Bundesland in Deutschland, Deutschland in Europa. Deutschland hat 16 Bundesländer; die Hauptstadt ist Berlin. Deutschland hat neun Nachbarländer: Dänemark, Polen, Tschechien, Österreich, die Schweiz, Frankreich, Luxemburg, Belgien und die Niederlande. Im Norden liegen Nordsee und Ostsee.');
  const order = D.STUFEN.slice().reverse(); // Europa (outer, 0) … Ort (inner, 4)
  const num = rng.shuffle([1, 2, 3, 4, 5]); const of = (w) => num[order.indexOf(w)];
  const pic = (px) => A3.stufen(px, num);
  const cols = ['Bundesland', 'Nachbarland', 'Kontinent'];
  const raum = (n) => rowsMixed(rng, spread(rng, D.RAUM_NAMEN, (r) => cols.indexOf(r[1]), 3, n).map(([t, k]) => ({ text: t, key: cols.indexOf(k) })));
  const keyN = (ws) => keyLine(ws.map((w) => [w, of(w)]));
  if (lv === 1) {
    const ws = take(rng, D.STUFEN, 3);
    const html = S.part(1, 'Das Bild zeigt: Unser Ort liegt im Landkreis, im Bundesland, in Deutschland und in Europa. Welche Nummer hat das Feld?') + labelled(pic(320), ws, of, 't', 250, 52, 10) +
      S.part(2, 'Kreuze an.') + ask(rng, D.STUFEN_FRAGEN[0], 'q1') + ask(rng, D.STUFEN_FRAGEN[1], 'q2');
    return { html, meta: { stufen: ws }, extraPages: teacher('Unser Ort, Land und Europa', [{ label: 'Lösung', text: keyN(ws) + ' · Berlin · 16' }, sach]) };
  }
  if (lv === 2) {
    const ws = rng.shuffle(D.STUFEN.slice()); const rows = raum(5);
    const html = S.part(1, 'Das Bild zeigt unseren Ort im Landkreis, im Bundesland, in Deutschland und in Europa. Schreibe die Nummer zu jedem Wort.') + labelled(pic(310), ws, of, 't', 250, 44, 6) +
      S.part(2, 'Ist das ein Bundesland, ein Nachbarland oder ein Kontinent? Kreuze an.') + S.sortTable({ cols, rows, colW: 112, rowH: 44, headH: 38, gap: 5 });
    return { html, meta: { stufen: ws, namen: rows.map((r) => r.text) }, extraPages: teacher('Unser Ort, Land und Europa', [{ label: 'Lösung', text: keyN(D.STUFEN) + ' · ' + keyLine(rows.map((r) => [r.text, cols[r.key]])) }, sach]) };
  }
  const perm = S.mix(rng, 5); const sents = tfPick(rng, D.STUFEN_SAETZE, 1, 1); const rows = raum(4);
  const html = S.part(1, 'Ordne vom Kleinsten zum Größten: Schreibe 1 bis 5.') + textOrder(D.STUFEN, perm, 'n', 44) +
    S.part(2, 'Stimmt der Satz? Kreuze an.') + S.tfRows({ rows: sents, rowH: 48, gap: 5 }) +
    S.part(3, 'Kreuze an.') + S.sortTable({ cols, rows, colW: 112, rowH: 42, headH: 38, gap: 5 });
  return { html, meta: { ordnen: perm, saetze: sents.map((r) => r[0]), namen: rows.map((r) => r.text) }, extraPages: teacher('Unser Ort, Land und Europa', [{ label: 'Lösung', text: D.STUFEN.map((s, k) => `${k + 1}. ${s}`).join(' ') + ' · ' + rf(sents) + ' · ' + keyLine(rows.map((r) => [r.text, cols[r.key]])) }, sach]) };
};

/* ================================================================ G3-731 Das verkehrssichere Fahrrad */
MODES.fahrrad = (lv, rng) => {
  const sach = sachOf('Ein verkehrssicheres Fahrrad (StVZO) hat zwei voneinander unabhängige Bremsen, eine helltönende Klingel, ein weißes Vorderlicht mit weißem Rückstrahler, ein rotes Rücklicht mit rotem Rückstrahler, gelbe Rückstrahler an den Pedalen und gelbe Speichenrückstrahler (oder weiße Reflexstreifen) an beiden Rädern. Kinder unter 8 Jahren müssen, Kinder unter 10 Jahren dürfen mit dem Fahrrad auf dem Gehweg fahren; eine Aufsichtsperson ab 16 Jahren darf dann mit auf dem Gehweg fahren. Zeichen 237: Radweg; Zeichen 254: Verbot für Radfahrer; Zeichen 138: Achtung, Radfahrer.');
  const nums = {}; rng.shuffle([1, 2, 3, 4, 5]).forEach((x, i) => { nums[D.RAD_TEILE[i]] = x; });
  const bike = (px) => `<div style="display:flex;justify-content:center;width:${W}px">${S.art(A3.fahrrad(px, nums))}</div>`;
  const signs = (h, fs) => { const Z = D.RAD_ZEICHEN; const perm = S.mix(rng, 3); return S.matchBoard({ lefts: Z.map((z) => ({ f: { svg: 's3-' + z.svg.replace(/^s3-/, ''), de: 'Verkehrszeichen' } })), rights: perm.map((p) => ({ text: Z[p].heisst, long: true })), key: Z.map((_, i) => perm.indexOf(i)), cardW: 200, rightW: 340, cardH: h, figSize: fs, gap: 6 }); };
  const missing = (id) => { const gone = rng.pick(D.RAD_TEILE); const opts = [gone].concat(take(rng, D.RAD_TEILE.filter((x) => x !== gone), 2)); return { gone, html: `<div style="display:flex;justify-content:center;width:${W}px">${S.art(A3.fahrrad(300, null, gone))}</div>` + S.choose('Was fehlt an diesem Fahrrad? Kreuze an.', opts, 0, id, rng) }; };
  const keyS = keyLine(D.RAD_ZEICHEN.map((z, i) => [`Zeichen ${i + 1}`, z.heisst]));
  if (lv === 1) {
    const ws = take(rng, D.RAD_TEILE, 3);
    const html = S.part(1, 'Schau dir das Fahrrad an. Schreibe die Nummer zu jedem Teil.') + bike(420) + partGrid(ws, (w) => nums[w], 't') +
      S.part(2, 'Was bedeutet das Verkehrszeichen? Verbinde.') + signs(76, 66);
    return { html, meta: { teile: ws }, extraPages: teacher('Das verkehrssichere Fahrrad', [{ label: 'Lösung', text: keyLine(ws.map((w) => [w, nums[w]])) + ' · ' + keyS }, sach]) };
  }
  if (lv === 2) {
    const ws = rng.shuffle(D.RAD_TEILE.slice()); const sents = tfPick(rng, D.RAD_SAETZE, 1, 1);
    const html = S.part(1, 'Beschrifte das Fahrrad: Schreibe die Nummer zu jedem Teil.') + bike(460) + partGrid(ws, (w) => nums[w], 't') +
      S.part(2, 'Kreuze an.') + ask(rng, D.RAD_FRAGEN[0], 'q1') + S.tfRows({ rows: sents, rowH: 52, gap: 5 });
    return { html, meta: { teile: ws, saetze: sents.map((r) => r[0]) }, extraPages: teacher('Das verkehrssichere Fahrrad', [{ label: 'Lösung', text: keyLine(D.RAD_TEILE.map((w) => [w, nums[w]])) + ' · zwei · ' + rf(sents) }, sach]) };
  }
  const X = missing('q1'); const sents = tfPick(rng, D.RAD_SAETZE, 1, 1);
  const html = S.part(1, 'Prüfe das Fahrrad.') + X.html + S.part(2, 'Was bedeutet das Verkehrszeichen? Verbinde.') + signs(70, 60) +
    S.part(3, 'Stimmt der Satz? Kreuze an.') + S.tfRows({ rows: sents, rowH: 50, gap: 5 });
  return { html, meta: { fehlt: X.gone, saetze: sents.map((r) => r[0]) }, extraPages: teacher('Das verkehrssichere Fahrrad', [{ label: 'Lösung', text: 'Es fehlt: ' + X.gone + ' · ' + keyS + ' · ' + rf(sents) }, sach]) };
};

/* ================================================================ G3-732 Gefahren im Verkehr vorausdenken */
MODES.verkehr = (lv, rng) => {
  const sach = sachOf('Der tote Winkel: Rechts neben dem Fahrerhaus und dicht vor oder hinter einem Lkw sieht der Fahrer niemanden, auch nicht in den Spiegeln. Beim Rechtsabbiegen wartet man mit dem Fahrrad mit Abstand hinter dem Lkw, nie rechts neben ihm. Merksatz: Sehe ich den Fahrer nicht im Spiegel, sieht er mich auch nicht. Vorausdenken: Hinter einem Ball kommt oft ein Kind, an der Haltestelle laufen Kinder über die Straße, weiße Rückfahrlichter heißen: Das Auto fährt gleich rückwärts.');
  const spots = Object.keys(A3.SPOTS); const L = rng.shuffle(['A', 'B', 'C', 'D']); const letters = {}; spots.forEach((k, i) => { letters[k] = L[i]; });
  const lkw = (px) => S.art(A3.lkw(px, letters));
  const wQ = (id) => fixedChoice('Der Lkw will rechts abbiegen. Welches Kind sieht der Fahrer nicht?', ['A', 'B', 'C', 'D'], 'ABCD'.indexOf(letters.zone), id);
  const voraus = (n, h) => { const V = take(rng, D.VORAUS, n); return { V, html: pairBoard(rng, V, 300, 320, h, 6) }; };
  if (lv === 1) {
    const V = voraus(3, 80);
    const html = S.part(1, 'Schau dir das Bild von oben an.') + `<div style="display:flex;justify-content:center;width:${W}px">${lkw(300)}</div>` + wQ('w1') +
      S.part(2, 'Was könnte gleich passieren? Verbinde.') + V.html;
    return { html, meta: { kinder: L, voraus: V.V.map((v) => v[0]) }, extraPages: teacher('Gefahren im Verkehr vorausdenken', [{ label: 'Lösung', text: `im toten Winkel: Kind ${letters.zone} · ` + keyLine(V.V) }, sach]) };
  }
  if (lv === 2) {
    const V = voraus(3, 72);
    const html = S.part(1, 'Schau dir das Bild von oben an.') + flex(lkw(290) + `<div style="display:flex;flex-direction:column;gap:8px;width:${W - 310}px">${fixedChoice('Welches Kind sieht der Fahrer nicht?', ['A', 'B', 'C', 'D'], 'ABCD'.indexOf(letters.zone), 'w1', W - 310)}${S.choose('Wo wartest du mit dem Fahrrad, wenn der Lkw rechts abbiegen will?', D.WARTEN[1], D.WARTEN[2], 'q1', rng, 'col', 22, W - 310)}</div>`) +
      S.part(2, 'Was könnte gleich passieren? Verbinde.') + V.html;
    return { html, meta: { kinder: L, voraus: V.V.map((v) => v[0]) }, extraPages: teacher('Gefahren im Verkehr vorausdenken', [{ label: 'Lösung', text: `im toten Winkel: Kind ${letters.zone} · ${D.WARTEN[1][D.WARTEN[2]]} · ` + keyLine(V.V) }, sach]) };
  }
  const sents = tfPick(rng, D.VERKEHR_SAETZE, 2, 2);
  const html = S.part(1, 'Schau dir das Bild von oben an.') + flex(lkw(260) + `<div style="width:${W - 280}px">${fixedChoice('Der Lkw will rechts abbiegen. Welches Kind sieht der Fahrer nicht?', ['A', 'B', 'C', 'D'], 'ABCD'.indexOf(letters.zone), 'w1', W - 280)}</div>`) +
    S.part(2, 'Stimmt der Satz? Kreuze an.') + S.tfRows({ rows: sents, rowH: 54, gap: 5 }) +
    S.part(3, 'Mit welchem Verkehrsmittel kommst du sicher und ohne Abgase zur Schule? Schreibe.') + wr(1);
  return { html, meta: { kinder: L, saetze: sents.map((r) => r[0]) }, extraPages: teacher('Gefahren im Verkehr vorausdenken', [{ label: 'Lösung', text: `im toten Winkel: Kind ${letters.zone} · ` + rf(sents) + ' · zum Beispiel: zu Fuß oder mit dem Fahrrad.' }, sach]) };
};

/* ================================================================ G3-733 Zeitleiste */
MODES.zeitleiste = (lv, rng) => {
  const sach = sachOf('Ein Jahrzehnt hat 10 Jahre, ein Jahrhundert 100 Jahre oder 10 Jahrzehnte. Auf der Zeitleiste steht jeder Buchstabe für ein Jahrzehnt: A für 1930 bis 1939, B für 1940 bis 1949 … J für 2020 bis 2029. Die Familie auf dem Blatt ist ausgedacht; die Mauer in Berlin fiel 1989, Deutschland wurde 1990 wiedervereinigt.');
  const band = (y) => 'ABCDEFGHIJ'[Math.floor((y - 1930) / 10)];
  const ev = (n, sents = []) => take(rng, D.EREIGNISSE.filter(([, y]) => !sents.some((r) => r[0].includes(String(y)))), n);
  const rows = (E, id) => `<div style="display:flex;flex-direction:column;gap:6px">${E.map(([s], i) => S.letterRow(s, band(E[i][1]), id + (i + 1), 48, 44)).join('')}</div>`;
  const tl = `<div style="display:flex;justify-content:center;width:${W}px">${S.art(A3.zeitleiste(640))}</div>`;
  const calc = (n) => { const out = [];
    const y = 2024 + Math.floor(rng.next() * 6); out.push([`Lina wurde 2017 geboren. Wie alt wird sie im Jahr ${y}?`, y - 2017, 'Jahre']);
    const a = 1930 + 10 * Math.floor(rng.next() * 5), b = a + 10 * (2 + Math.floor(rng.next() * 5)); out.push([`Wie viele Jahrzehnte liegen zwischen ${a} und ${b}?`, (b - a) / 10, 'Jahrzehnte']);
    const k = 2 + Math.floor(rng.next() * 8); out.push([`Wie viele Jahre sind ${k} Jahrzehnte?`, k * 10, 'Jahre']);
    return rng.shuffle(out).slice(0, n); };
  const calcRows = (C, id0 = 1) => C.map(([s, k, u], i) => S.numRow(S.sent(s, W - 250), k, 'z' + (i + id0), 50, u)).join('');
  if (lv === 1) {
    const sents = tfPick(rng, D.ZEIT_SAETZE, 1, 1); const E = ev(3, sents);
    const html = S.part(1, 'In welchem Jahrzehnt war das? Schreibe den Buchstaben aus der Zeitleiste.') + tl + rows(E, 'j') +
      S.part(2, 'Stimmt der Satz? Kreuze an.') + S.tfRows({ rows: sents, rowH: 52, gap: 5 }) + S.part(3, 'Schreibe auf, in welchem Jahr du geboren bist.') + wr(1);
    return { html, meta: { ereignisse: E.map((e) => e[1]), saetze: sents.map((r) => r[0]) }, extraPages: teacher('Zeitleiste', [{ label: 'Lösung', text: keyLine(E.map(([s, y]) => [s, band(y)])) + ' · ' + rf(sents) }, sach]) };
  }
  if (lv === 2) {
    const E = ev(4); const C = calc(2);
    const html = S.part(1, 'In welchem Jahrzehnt war das? Schreibe den Buchstaben aus der Zeitleiste.') + tl + rows(E, 'j') + S.part(2, 'Rechne.') + calcRows(C);
    return { html, meta: { ereignisse: E.map((e) => e[1]), rechnen: C.map((c) => c[0]) }, extraPages: teacher('Zeitleiste', [{ label: 'Lösung', text: keyLine(E.map(([s, y]) => [s, band(y)])) + ' · ' + C.map((c) => `${c[1]} ${c[2]}`).join(' · ') }, sach]) };
  }
  const sents = tfPick(rng, D.ZEIT_SAETZE, 1, 1); const E = ev(2, sents); const C = calc(3);
  const html = S.part(1, 'In welchem Jahrzehnt war das? Schreibe den Buchstaben.') + tl + rows(E, 'j') + S.part(2, 'Rechne.') + calcRows(C) +
    S.part(3, 'Stimmt der Satz? Kreuze an.') + S.tfRows({ rows: sents, rowH: 50, gap: 5 });
  return { html, meta: { ereignisse: E.map((e) => e[1]), rechnen: C.map((c) => c[0]), saetze: sents.map((r) => r[0]) }, extraPages: teacher('Zeitleiste', [{ label: 'Lösung', text: keyLine(E.map(([s, y]) => [s, band(y)])) + ' · ' + C.map((c) => `${c[1]} ${c[2]}`).join(' · ') + ' · ' + rf(sents) }, sach]) };
};

/* ================================================================ G3-734 Leben in der Steinzeit */
MODES.steinzeit = (lv, rng) => {
  const sach = sachOf('In der Altsteinzeit lebten die Menschen als Jäger und Sammler und zogen den Tieren nach; sie wohnten in Zelten aus Fellen und unter Felsdächern. Werkzeuge waren aus Stein (Faustkeil), Knochen und Holz, Kleidung aus Fellen und Leder, genäht mit Nadeln aus Knochen; Feuer machten sie, indem sie Feuerstein und Pyrit aneinanderschlugen und die Funken in Zunder fallen ließen. In der Jungsteinzeit bauten sie Getreide an, hielten Tiere, töpferten und wurden in festen Häusern sesshaft. Ötzi, der Mann aus dem Eis, lebte vor etwa 5300 Jahren.');
  const cols = [{ text: 'in der Steinzeit' }, { text: 'heute' }];
  const srt = (n) => rowsMixed(rng, two(rng, D.STEINZEIT, (r) => r[1] === 'steinzeit', n).map(([t, k]) => ({ text: t, key: k === 'steinzeit' ? 0 : 1 })));
  const tbl = (rows, h) => S.sortTable({ cols: cols.map((c) => c.text), rows, colW: 130, rowH: h, headH: 42, gap: 5 });
  // every step shows its picture (batch D, 2026-12-09)
  const ord = () => { const perm = S.mix(rng, 3); return { perm, html: textOrder(D.SESSHAFT, perm, 'n', 62, D.SESSHAFT_BILDER, 56) }; };
  const art = S.artsOf(D.SESSHAFT_BILDER);
  const kl = (rows) => keyLine(rows.map((r) => [r.text, cols[r.key].text]));
  const ks = D.SESSHAFT.map((s, k) => `${k + 1}. ${s}`).join(' ');
  if (lv === 1) {
    const rows = srt(4); const O = ord();
    const html = S.part(1, 'War das in der Steinzeit oder ist das heute so? Kreuze an.') + tbl(rows, 54) + S.part(2, 'Wie wurden die Menschen sesshaft? Nummeriere von 1 bis 3.') + O.html;
    return { html, meta: { dinge: rows.map((r) => r.text), ordnen: O.perm, art }, extraPages: teacher('Leben in der Steinzeit', [{ label: 'Lösung', text: kl(rows) + ' · ' + ks }, sach]) };
  }
  if (lv === 2) {
    const rows = srt(6); const O = ord();
    const html = S.part(1, 'War das in der Steinzeit oder ist das heute so? Kreuze an.') + tbl(rows, 48) + S.part(2, 'Wie wurden die Menschen sesshaft? Nummeriere von 1 bis 3.') + O.html;
    return { html, meta: { dinge: rows.map((r) => r.text), ordnen: O.perm, art }, extraPages: teacher('Leben in der Steinzeit', [{ label: 'Lösung', text: kl(rows) + ' · ' + ks }, sach]) };
  }
  const sents = tfPick(rng, D.STEINZEIT_SAETZE, 2, 1); const O = ord();
  const html = S.part(1, 'Stimmt der Satz? Kreuze an.') + S.tfRows({ rows: sents, rowH: 54, gap: 5 }) + S.part(2, 'Wie wurden die Menschen sesshaft? Nummeriere von 1 bis 3.') + O.html +
    S.part(3, 'Welche Frage würdest du einem Kind aus der Steinzeit stellen? Schreibe.') + wr(1);
  return { html, meta: { saetze: sents.map((r) => r[0]), ordnen: O.perm, art }, extraPages: teacher('Leben in der Steinzeit', [{ label: 'Lösung', text: rf(sents) + ' · ' + ks + ' · Die Frage ist die eigene der Kinder.' }, sach]) };
};

/* ================================================================ G3-735 Spuren der Vergangenheit: Quellen */
MODES.quellen = (lv, rng) => {
  const sach = sachOf('Quellen erzählen von früher: Schriftquellen (Brief, Urkunde, Tagebuch, Zeitung), Bildquellen (Foto, Gemälde), Sachquellen (Münze, Werkzeug, Gebäude, Gegenstände) und mündliche Quellen (Zeitzeugen erzählen). Eine Sage erzählt von Riesen, Drachen oder Zwergen; sie ist erfunden, hat aber oft einen wahren Kern, zum Beispiel einen Ort, den es wirklich gibt. Was eine Quelle zeigt, ist belegt.');
  const c1 = ['erfunden (Sage)', 'belegt (Quelle)'];
  const c2 = ['Schriftquelle', 'Bildquelle', 'Sachquelle', 'mündliche Quelle'];
  const sage = (n) => rowsMixed(rng, two(rng, D.SAGE_QUELLE, (r) => r[1] === 'sage', n).map(([t, k]) => ({ text: t, key: k === 'sage' ? 0 : 1 })));
  const art = (n) => rowsMixed(rng, spread(rng, D.QUELLEN, (r) => D.QUELLEN_ARTEN.indexOf(r[1]), 4, n).map(([t, k]) => ({ text: t, key: D.QUELLEN_ARTEN.indexOf(k) })));
  if (lv === 1) {
    const rows = sage(4);
    const html = S.part(1, 'Ist das in einer Sage erfunden, oder zeigt es eine Quelle? Kreuze an.') + S.sortTable({ cols: c1, rows, colW: 120, rowH: 64, headH: 46, gap: 6 }) +
      S.part(2, 'Suche in deinem Ort etwas Altes. Schreibe auf: Was ist es? Wie alt ist es?') + wr(2) + draw('mein altes Ding', 100);
    return { html, meta: { saetze: rows.map((r) => r.text) }, extraPages: teacher('Spuren der Vergangenheit', [{ label: 'Lösung', text: keyLine(rows.map((r) => [r.text, c1[r.key]])) + ' · Die Quellenkarte ist die eigene der Kinder.' }, sach]) };
  }
  if (lv === 2) {
    const r2 = art(5), r1 = sage(4);
    const html = S.part(1, 'Was für eine Quelle ist das? Kreuze an.') + S.sortTable({ cols: c2, rows: r2, colW: 100, rowH: 46, headH: 46, gap: 5 }) +
      S.part(2, 'Ist das in einer Sage erfunden, oder zeigt es eine Quelle? Kreuze an.') + S.sortTable({ cols: c1, rows: r1, colW: 120, rowH: 58, headH: 46, gap: 5, id: 'g' });
    return { html, meta: { quellen: r2.map((r) => r.text), saetze: r1.map((r) => r.text) }, extraPages: teacher('Spuren der Vergangenheit', [{ label: 'Lösung', text: keyLine(r2.map((r) => [r.text, c2[r.key]])) + ' · ' + keyLine(r1.map((r) => [r.text, c1[r.key]])) }, sach]) };
  }
  const sents = tfPick(rng, D.QUELLEN_SAETZE, 2, 2); const r2 = art(4);
  const html = S.part(1, 'Stimmt der Satz? Kreuze an.') + S.tfRows({ rows: sents, rowH: 54, gap: 5 }) + S.part(2, 'Was für eine Quelle ist das? Kreuze an.') + S.sortTable({ cols: c2, rows: r2, colW: 100, rowH: 46, headH: 46, gap: 5 }) +
    S.part(3, 'Quellenkarte: Wähle eine Quelle von oben. Was erzählt sie über früher? Schreibe.') + wr(2);
  return { html, meta: { saetze: sents.map((r) => r[0]), quellen: r2.map((r) => r.text) }, extraPages: teacher('Spuren der Vergangenheit', [{ label: 'Lösung', text: rf(sents) + ' · ' + keyLine(r2.map((r) => [r.text, c2[r.key]])) + ' · Die Quellenkarte ist die eigene der Kinder.' }, sach]) };
};

/* ================================================================ G3-736 Erfindungen verändern den Alltag */
MODES.erfindung = (lv, rng) => {
  const sach = sachOf('Vom Laufrad zum E-Bike: Laufmaschine von Karl Drais (1817, ohne Pedale), Hochrad (um 1870, Pedale am großen Vorderrad), Niederrad mit Kette (um 1885), Elektrofahrrad mit Motor. Früher wusch man die Wäsche mit der Hand auf dem Waschbrett; die elektrische Waschmaschine spart Zeit und Kraft. Prinzipien, die Arbeit erleichtern: das Rad (rollen statt tragen), der Hebel (mit langer Stange leichter heben), der Motor (die Maschine arbeitet).');
  // each bicycle beside its picture (art batch E, 2026-12-09)
  const ord = (h) => { const perm = S.mix(rng, 4); return { perm, html: textOrder(D.FAHRRAD_GESCHICHTE, perm, 'n', h, D.FAHRRAD_BILDER, h - 6) }; };
  const art = S.artsOf(D.FAHRRAD_BILDER);
  const ks = D.FAHRRAD_GESCHICHTE.map((s, k) => `${k + 1}. ${s}`).join(' ');
  const wasch = () => { const W2 = D.WASCHEN; return S.picChoice({ cards: rng.shuffle([{ f: W2.brett, name: W2.brett.de, right: true }, { f: W2.maschine, name: W2.maschine.de, right: false }]), id: 'p1', cardW: 300, cardH: 186, size: 96 }); };
  if (lv === 1) {
    const O = ord(62);
    const html = S.part(1, 'Vom ersten Fahrrad bis heute: In welcher Reihenfolge? Nummeriere von 1 bis 4.') + O.html +
      S.part(2, 'Womit wusch man vor über hundert Jahren die Wäsche? Kreuze an.') + wasch() +
      S.part(3, 'Was ist mit der Waschmaschine leichter geworden? Schreibe.') + wr(2);
    return { html, meta: { ordnen: O.perm, art }, extraPages: teacher('Erfindungen verändern den Alltag', [{ label: 'Lösung', text: ks + ' · Waschbrett · zum Beispiel: Waschen geht schneller und kostet weniger Kraft.' }, sach]) };
  }
  if (lv === 2) {
    const O = ord(58); const Pz = D.PRINZIP;
    const html = S.part(1, 'Vom ersten Fahrrad bis heute: In welcher Reihenfolge? Nummeriere von 1 bis 4.') + O.html +
      S.part(2, 'Was erleichtert die Arbeit? Verbinde.') + pairBoard(rng, Pz.map(([w, s]) => [s, w]), 420, 180, 62, 6) +
      S.part(3, 'Kreuze an.') + ask(rng, D.ERFINDUNG_FRAGEN[0], 'q1', 'col');
    return { html, meta: { ordnen: O.perm, art }, extraPages: teacher('Erfindungen verändern den Alltag', [{ label: 'Lösung', text: ks + ' · ' + keyLine(Pz) + ' · ' + D.ERFINDUNG_FRAGEN[0][1][0] }, sach]) };
  }
  const sents = tfPick(rng, D.ERFINDUNG_SAETZE, 2, 2); const O = ord(56);
  const html = S.part(1, 'Stimmt der Satz? Kreuze an.') + S.tfRows({ rows: sents, rowH: 52, gap: 5 }) + S.part(2, 'Vom ersten Fahrrad bis heute: Nummeriere von 1 bis 4.') + O.html +
    S.part(3, 'Was ist mit dem Elektrofahrrad leichter geworden? Schreibe.') + wr(2);
  return { html, meta: { saetze: sents.map((r) => r[0]), ordnen: O.perm, art }, extraPages: teacher('Erfindungen verändern den Alltag', [{ label: 'Lösung', text: rf(sents) + ' · ' + ks + ' · zum Beispiel: Berge und lange Wege kosten weniger Kraft.' }, sach]) };
};

module.exports = { MODES, partGrid, fixedChoice, AN, LEUCHT };
