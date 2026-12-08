/**
 * su-de-2-modes-2.js — the pages of Batch SU-2 that wait for drawings (German Sachunterricht Klasse 2, 2026-12-08):
 * G2-677 medien, G2-679 ort, G2-681 parcours, G2-691 loesen, G2-693 muell, G2-696 wiese, G2-702 bauen. Since art batch B
 * (2026-12-08) every drawing they waited for is a page drawing of the colour-art overlay ({ art }, su-de-1-kit.js fig),
 * listed in meta.art; meta.slots lists a slot still left (none: the gate fails a page with a slot). Same shape as
 * su-de-2-modes.js.
 */
'use strict';
const S = require('./su-de-2-kit.js');
const D = require('../../data/sach/su-de-2.js');
const { rowsMixed, draw, teacher, keyLine } = require('./su-de-1-modes.js');
const { take, tfPick, rf, ask, flex } = require('./su-de-2-modes.js');

const { K, W, A2, esc } = S;
const MODES = {};
for (let n = 1; n <= 4; n++) S.SVG['s2-modell-' + n] = (s) => A2.modellSchritt(n, Math.round(s * 0.92));
const plain = (o) => `<span style="display:flex;align-items:center;gap:6px">${K.L2A.tickBox(22)}<span class="c3-optw">${esc(o)}</span></span>`;
const slotsIn = (...lists) => [...new Set(lists.flat().filter((f) => f && f.slot).map((f) => f.slot))];
/** the page drawings among the figures (art batch B) */
const artsIn = (...lists) => [...new Set(lists.flat().filter((f) => f && f.art).map((f) => f.art))];

/* ================================================================ G2-677 Werbung und Medien */
function diary() {
  const M = D.MEDIEN; const ks = Object.keys(M);
  const head = K.card(`<div style="width:120px"></div>` + ks.map((k) => `<div style="width:120px;display:flex;flex-direction:column;align-items:center;gap:2px">${S.fig(M[k], 50)}${S.word(M[k].de.split(' ')[0], 'font-size:14px')}</div>`).join(''), W, 84, '', 'display:flex;align-items:center;padding:0 12px;', 'l2-card l2-cream');
  const rows = ['Montag', 'Dienstag', 'Mittwoch', 'Donnerstag', 'Freitag'].map((d) => K.card(`<div style="width:120px">${S.word(d, 'font-size:15px')}</div>` + ks.map(() => `<div style="width:120px;display:flex;justify-content:center">${K.L2A.tickBox(24)}</div>`).join(''), W, 36, '', 'display:flex;align-items:center;padding:0 12px;')).join('');
  return `<div style="display:flex;flex-direction:column;gap:5px">${head}${rows}</div>`;
}
function adCard(a, id, w, size, rng) {
  const labs = ['kann stimmen', 'stimmt nicht'];
  return K.card(`${S.fig(a.f, size)}${S.sent(a.versprechen, w - 20, 'style="text-align:center"')}<div data-c3-item="${id}" data-c3-key="${a.kann ? labs[0] : labs[1]}" style="display:flex;flex-direction:column;gap:4px">${labs.map((l, j) => K.opt(l, j === 0 ? a.kann : !a.kann, '', 22)).join('')}</div>`,
    w, 'auto', '', 'display:flex;flex-direction:column;align-items:center;gap:6px;padding:8px;');
}
MODES.medien = (lv, rng) => {
  const sach = { label: 'Sachinformation', text: 'Werbung will, dass wir etwas kaufen; sie zeigt Dinge schöner, als sie sind, und verspricht manchmal, was nicht stimmen kann (Schuhe machen niemanden schneller als ein Auto). Zu den Medien gehören zum Beispiel Buch, Hörspiel, Fernsehen und Tablet. Das Medientagebuch füllen die Kinder eine Woche lang selbst aus; es gibt kein Richtig oder Falsch.' };
  const M = D.MEDIEN; const ks = Object.keys(M);
  if (lv === 1) {
    const perm = S.mix(rng, 4);
    const html = S.part(1, 'Wie heißt das Medium? Verbinde.') + S.matchBoard({ lefts: ks.map((k) => ({ f: M[k] })), rights: perm.map((p) => ({ text: M[ks[p]].de.split(' ')[0] })), key: ks.map((_, i) => perm.indexOf(i)), cardW: 200, rightW: 240, cardH: 74, figSize: 66, gap: 5 }) +
      S.part(2, 'Mein Medientagebuch: Kreuze jeden Tag an, was du benutzt hast.') + diary();
    return { html, meta: { medien: perm.map((p) => ks[p]), art: artsIn(Object.values(M)), slots: slotsIn(Object.values(M)) }, extraPages: teacher('Werbung und Medien', [{ label: 'Lösung', text: ks.map((k) => M[k].de.split(' ')[0]).join(', ') + ' · Das Tagebuch ist das eigene der Kinder.' }, sach]) };
  }
  const ads = lv === 2 ? rng.shuffle([rng.pick(D.WERBUNG.filter((a) => a.kann)), rng.pick(D.WERBUNG.filter((a) => !a.kann))]) : take(rng, D.WERBUNG, 3);
  const w = lv === 2 ? 330 : 218;
  const sents = tfPick(rng, D.WERBE_SAETZE, 2, 2);
  const html = S.part(1, 'Werbedetektiv: Kann das stimmen? Kreuze an.') + flex(ads.map((a, i) => adCard(a, 'a' + (i + 1), w, lv === 2 ? 140 : 110, rng)).join(''), 8) +
    S.part(2, 'Stimmt das? Kreuze an.') + S.tfRows({ rows: sents, rowH: 46, gap: 5 }) +
    (lv === 2 ? S.part(3, 'Male dein Lieblingsmedium.') + draw('mein Lieblingsmedium', 110) : S.part(3, 'Was will Werbung von dir? Schreibe einen Satz.') + K.writeRows(2, W, 38, 8));
  return { html, meta: { werbung: ads.map((a) => a.f.art), saetze: sents.map((r) => r[0]), art: artsIn(ads.map((a) => a.f)), slots: slotsIn(ads.map((a) => a.f)) },
    extraPages: teacher('Werbung und Medien', [{ label: 'Lösung', text: keyLine(ads.map((a) => [a.versprechen, a.kann ? 'kann stimmen' : 'stimmt nicht'])) + ' · ' + rf(sents) }, sach]) };
};

/* ================================================================ G2-679 Unser Wohnort: Stadt oder Land? */
MODES.ort = (lv, rng) => {
  const sach = { label: 'Sachinformation', text: 'Im Dorf gibt es wenige Häuser, viele Felder und Wiesen, Bauernhöfe mit Tieren; es wohnen wenige Menschen dort. In der Stadt stehen viele, oft hohe Häuser, es gibt sehr viele Geschäfte, viel Verkehr, oft Straßenbahn oder U-Bahn. Schule, Kirche, Bäckerei und Spielplatz gibt es oft in beiden. Im Rathaus arbeiten die Bürgermeisterin oder der Bürgermeister und die Verwaltung.' };
  const cols = ['eher im Dorf', 'eher in der Stadt'];
  const sortOf = (n) => rowsMixed(rng, take(rng, D.ORT_MERKMALE.filter((m) => m.ort === 'dorf'), n).concat(take(rng, D.ORT_MERKMALE.filter((m) => m.ort === 'stadt'), n)).map((m) => ({ text: m.text, key: m.ort === 'dorf' ? 0 : 1 })));
  const places = (n, h, fs) => { const o = take(rng, D.ORTE, n); const perm = S.mix(rng, n); return { o, html: S.matchBoard({ lefts: o.map((x) => ({ f: x.f, text: x.de })), rights: perm.map((p) => ({ text: o[p].zweck, long: true })), key: o.map((_, i) => perm.indexOf(i)), cardW: 270, rightW: 320, cardH: h, figSize: fs, gap: 6 }) }; };
  if (lv === 1) {
    const rows = sortOf(2);
    const two = flex(['dorf', 'stadt'].map((k) => K.card(`${S.fig(D.ORT_BILDER[k], 170)}${S.word(k === 'dorf' ? 'Dorf' : 'Stadt')}`, 326, 218, '', 'display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;')).join(''));
    const html = S.part(1, 'Ein Dorf und eine Stadt.') + two + S.part(2, 'Wo gibt es das eher? Kreuze an.') + S.sortTable({ cols, rows, colW: 130, rowH: 50, headH: 36, gap: 5 }) +
      S.part(3, 'Male, was es in deinem Ort gibt.') + draw('mein Ort', 110);
    return { html, meta: { merkmale: rows.map((r) => r.text), art: artsIn(Object.values(D.ORT_BILDER)), slots: slotsIn(Object.values(D.ORT_BILDER)) }, extraPages: teacher('Unser Wohnort: Stadt oder Land?', [{ label: 'Lösung', text: keyLine(rows.map((r) => [r.text, cols[r.key]])) }, sach]) };
  }
  if (lv === 2) {
    const rows = sortOf(3); const P = places(4, 70, 62);
    const html = S.part(1, 'Wo gibt es das eher? Kreuze an.') + S.sortTable({ cols, rows, colW: 130, rowH: 48, headH: 36, gap: 5 }) + S.part(2, 'Was passiert an diesem Ort? Verbinde.') + P.html;
    return { html, meta: { merkmale: rows.map((r) => r.text), orte: P.o.map((x) => x.de), art: artsIn(P.o.map((x) => x.f)), slots: slotsIn(P.o.map((x) => x.f)) }, extraPages: teacher('Unser Wohnort: Stadt oder Land?', [{ label: 'Lösung', text: keyLine(rows.map((r) => [r.text, cols[r.key]])) + ' · ' + keyLine(P.o.map((x) => [x.de, x.zweck])) }, sach]) };
  }
  const P = places(5, 66, 58);
  const html = S.part(1, 'Was passiert an diesem Ort? Verbinde.') + P.html + S.part(2, 'Wo wohnst du? Kreuze an.') + `<div style="display:flex;gap:30px;padding-left:40px">${plain('in einem Dorf')}${plain('in einer Stadt')}</div>` +
    S.part(3, 'In meinem Ort gibt es …') + K.writeRows(1, W, 38, 8) + draw('Male deinen Lieblingsort.', 120);
  return { html, meta: { orte: P.o.map((x) => x.de), art: artsIn(P.o.map((x) => x.f)), slots: slotsIn(P.o.map((x) => x.f)) }, extraPages: teacher('Unser Wohnort: Stadt oder Land?', [{ label: 'Lösung', text: keyLine(P.o.map((x) => [x.de, x.zweck])) + ' · Wohnort und Lieblingsort sind die eigenen der Kinder.' }, sach]) };
};

/* ================================================================ G2-681 Mit dem Roller durch den Parcours */
function laufkarte() {
  return `<div style="display:flex;justify-content:space-between;width:${W}px">${D.PARCOURS.map((p, i) => K.card(`${S.word('Station ' + (i + 1), 'font-size:14px')}${S.fig(p.f, 64)}<div style="width:30px;height:30px;border:2px solid #3A3530;border-radius:50%"></div>`,
    128, 136, '', 'display:flex;flex-direction:column;align-items:center;justify-content:space-between;padding:6px;')).join('')}</div>`;
}
MODES.parcours = (lv, rng) => {
  const sach = { label: 'Sachinformation', text: 'Ein Tretroller ist für Kinder ein Spielgerät: Sie fahren auf dem Gehweg. Ein Helm schützt den Kopf. Gebremst wird mit dem Fuß auf der Bremse über dem Hinterrad. Vor dem Abbiegen schaut man über die Schulter nach hinten (Schulterblick) und zeigt mit dem Arm, wohin man fährt (Handzeichen). Die Laufkarte: Jede geschaffte Station malen die Kinder aus.' };
  const PC = D.PARCOURS;
  if (lv === 1) {
    const three = take(rng, PC, 3); const perm = S.mix(rng, 3);
    const html = S.part(1, 'Welche Station ist das? Verbinde.') + S.matchBoard({ lefts: three.map((p) => ({ f: p.f })), rights: perm.map((p) => ({ text: three[p].de })), key: three.map((_, i) => perm.indexOf(i)), cardW: 200, rightW: 240, cardH: 96, figSize: 86, gap: 9 }) +
      S.part(2, 'Meine Laufkarte: Male jede Station aus, die du geschafft hast.') + laufkarte() + S.part(3, 'Male dich auf dem Roller.') + draw('ich auf dem Roller', 130);
    return { html, meta: { stationen: perm.map((p) => three[p].de), art: artsIn(PC.map((p) => p.f)), slots: slotsIn(PC.map((p) => p.f)) }, extraPages: teacher('Mit dem Roller durch den Parcours', [{ label: 'Lösung', text: three.map((p) => p.de).join(', ') + ' · Die Laufkarte ist die eigene der Kinder.' }, sach]) };
  }
  if (lv === 2) {
    const perm = S.mix(rng, 5); const sents = tfPick(rng, D.ROLLER_SAETZE, 1, 1);
    const html = S.part(1, 'Was tust du an dieser Station? Verbinde.') + S.matchBoard({ lefts: PC.map((p) => ({ f: p.f, text: p.de })), rights: perm.map((p) => ({ text: PC[p].tun, long: true })), key: PC.map((_, i) => perm.indexOf(i)), cardW: 250, rightW: 340, cardH: 66, figSize: 58, gap: 5 }) +
      S.part(2, 'Stimmt das? Kreuze an.') + S.tfRows({ rows: sents, rowH: 46, gap: 5 }) + S.part(3, 'Meine Laufkarte: Male jede Station aus, die du geschafft hast.') + laufkarte();
    return { html, meta: { tun: perm.map((p) => PC[p].de), saetze: sents.map((r) => r[0]), art: artsIn(PC.map((p) => p.f)), slots: slotsIn(PC.map((p) => p.f)) }, extraPages: teacher('Mit dem Roller durch den Parcours', [{ label: 'Lösung', text: keyLine(PC.map((p) => [p.de, p.tun])) + ' · ' + rf(sents) }, sach]) };
  }
  const sents = tfPick(rng, D.ROLLER_SAETZE, 3, 3);
  const html = S.part(1, 'Stimmt das? Kreuze an.') + S.tfRows({ rows: sents, rowH: 48, gap: 5 }) + S.part(2, 'Meine Laufkarte: Male jede Station aus, die du geschafft hast.') + laufkarte() +
    S.part(3, 'Welche Station war schwer für dich? Schreibe.') + K.writeRows(2, W, 38, 8);
  return { html, meta: { saetze: sents.map((r) => r[0]), art: artsIn(PC.map((p) => p.f)), slots: slotsIn(PC.map((p) => p.f)) }, extraPages: teacher('Mit dem Roller durch den Parcours', [{ label: 'Lösung', text: rf(sents) }, sach]) };
};

/* ================================================================ G2-691 Was löst sich in Wasser? */
MODES.loesen = (lv, rng) => {
  const sach = { label: 'Sachinformation', text: 'Salz und Zucker lösen sich in Wasser: Man sieht sie nach dem Rühren nicht mehr, aber man schmeckt sie (nicht probieren, was man nicht kennt). Sand, Reis und Steine sinken auf den Boden; Öl schwimmt oben. Das gelöste Salz bekommt man zurück, wenn das Wasser verdunstet (eine flache Schale in die Sonne oder auf die Heizung stellen). Kakao und Mehl sind nicht in der Tabelle: Sie lösen sich nur zum Teil.' };
  const cols = ['löst sich', 'löst sich nicht'];
  const four = ['Salz', 'Zucker', 'Sand', 'Öl'];
  const rowsOf = (list) => rowsMixed(rng, list.map((x) => ({ f: x.f, text: x.f.de, key: x.loest ? 0 : 1 })));
  const list = lv === 1 ? D.LOESEN.filter((x) => four.includes(x.f.de)) : D.LOESEN;
  const rows = rowsOf(list);
  const q = lv === 3 ? D.LOESEN_FRAGEN[0] : D.LOESEN_FRAGEN[1];
  const html = S.part(1, 'Rühre jeden Stoff in ein Glas Wasser. Was passiert? Kreuze an.') + S.sortTable({ cols, rows, colW: 130, rowH: lv === 1 ? 72 : 62, figSize: lv === 1 ? 62 : 54, headH: 38, gap: 5 }) +
    S.part(2, 'Kreuze an.') + ask(rng, q, 'q1', 'col') +
    (lv === 1 ? S.part(3, 'Male das Glas mit dem Salzwasser.') + draw('Glas mit Salzwasser', 110) : lv === 3 ? draw('Male, wie das Salz zurückkommt.', 90) : '');
  return { html, meta: { stoffe: rows.map((r) => r.text), frage: q[0], art: artsIn(list.map((x) => x.f)), slots: slotsIn(list.map((x) => x.f)) }, extraPages: teacher('Was löst sich in Wasser?', [{ label: 'Lösung', text: keyLine(rows.map((r) => [r.text, cols[r.key]])) + ' · ' + q[1][0] }, sach]) };
};

/* ================================================================ G2-693 Müll vermeiden und wiederverwenden */
MODES.muell = (lv, rng) => {
  const sach = { label: 'Sachinformation', text: 'Brotdose und Trinkflasche benutzt man jeden Tag wieder: Sie vermeiden Müll. Alufolie, Plastikbeutel, Saftpäckchen und Saftkarton sind nach einer Pause Müll. Getränkekartons gehören in Deutschland in die Gelbe Tonne (den Gelben Sack), nicht ins Altpapier: Sie haben Schichten aus Kunststoff und Aluminium.' };
  const cols = ['vermeidet Müll', 'macht Müll'];
  const yes = D.PAUSE.filter((x) => x.vermeidet), no = D.PAUSE.filter((x) => !x.vermeidet);
  const rowsOf = (a, b) => rowsMixed(rng, take(rng, yes, a).concat(take(rng, no, b)).map((x) => ({ f: x.f, text: x.f.de, key: x.vermeidet ? 0 : 1 })));
  const rows = lv === 2 ? rowsOf(2, 4) : rowsOf(2, 2);
  const shown = rows.map((r) => D.PAUSE.find((x) => x.f.de === r.text).f);
  let rest = '', sents = [];
  if (lv === 1) rest = S.part(2, 'Male dein Pausenbrot ohne Müll.') + draw('mein Pausenbrot ohne Müll', 190);
  else if (lv === 2) rest = S.part(2, 'Kreuze an.') + ask(rng, D.TONNE_FRAGE, 'q1');
  else rest = S.part(2, 'Stimmt das? Kreuze an.') + S.tfRows({ rows: (sents = tfPick(rng, D.MUELL_SAETZE, 2, 1)), rowH: 46, gap: 5 }) + S.part(3, 'Drei Ideen für weniger Müll in unserer Klasse:') + K.writeRows(3, W, 36, 6);
  const html = S.part(1, 'Pausenbrot ohne Müll: Was vermeidet Müll? Kreuze an.') + S.sortTable({ cols, rows, colW: 130, rowH: lv === 1 ? 72 : lv === 2 ? 64 : 62, figSize: lv === 1 ? 64 : 56, headH: 38, gap: 5 }) + rest;
  return { html, meta: { dinge: rows.map((r) => r.text), saetze: sents.map((r) => r[0]), art: artsIn(shown), slots: slotsIn(shown) }, extraPages: teacher('Müll vermeiden', [{ label: 'Lösung', text: keyLine(rows.map((r) => [r.text, cols[r.key]])) + (lv === 2 ? ' · in die Gelbe Tonne' : '') + (sents.length ? ' · ' + rf(sents) : '') }, sach]) };
};

/* ================================================================ G2-696 Pflanzen der Wiese bestimmen */
function warnField(size) {
  return K.card(`<div style="display:flex;flex-direction:column;gap:4px;width:250px">${S.word('Vorsicht, giftig!', 'color:#C0392B')}${S.sent('Diese Pflanzen nicht anfassen und nicht essen.', 240)}</div>` + D.GIFTIG.map((g) => `<div style="display:flex;flex-direction:column;align-items:center;gap:2px">${S.fig(g.f, size)}${S.word(g.de, 'font-size:15px')}</div>`).join(''),
    W, 'auto', '', 'display:flex;align-items:center;justify-content:space-between;padding:8px 14px;border-color:#C0392B;');
}
MODES.wiese = (lv, rng) => {
  const sach = { label: 'Sachinformation', text: 'Löwenzahn: gelbe Blüte, gezackte Blätter, später Pusteblume. Gänseblümchen: weiße Blütenblätter, gelbe Mitte. Klee: meist drei Blätter an einem Stiel, Kugelblüten. Wiesenschaumkraut: zartlila Blüten im Frühling. Spitzwegerich: lange, schmale Blätter, brauner Blütenkopf. Schafgarbe: viele kleine weiße Blüten in einer flachen Dolde. Giftig sind der Hahnenfuß (sein Saft reizt die Haut) und die Herbstzeitlose (blasslila Blüten im Herbst, sehr giftig).' };
  if (lv < 3) {
    const n = lv === 1 ? 4 : 6; const pl = take(rng, D.WIESE, n); const perm = S.mix(rng, n);
    const html = S.part(1, 'Wie heißt die Pflanze? Verbinde.') + S.matchBoard({ lefts: pl.map((p) => ({ f: p.f })), rights: perm.map((p) => ({ text: pl[p].de })), key: pl.map((_, i) => perm.indexOf(i)), cardW: 200, rightW: 280, cardH: lv === 1 ? 84 : 74, figSize: lv === 1 ? 76 : 66, gap: lv === 1 ? 7 : 5 }) +
      S.part(2, 'Das Warnfeld:') + warnField(lv === 1 ? 96 : 84) + (lv === 1 ? ask(rng, D.GIFT_FRAGE, 'q1', 'col') : '');
    return { html, meta: { pflanzen: pl.map((p) => p.de), art: artsIn(pl.map((p) => p.f), D.GIFTIG.map((g) => g.f)), slots: slotsIn(pl.map((p) => p.f), D.GIFTIG.map((g) => g.f)) }, extraPages: teacher('Pflanzen der Wiese', [{ label: 'Lösung', text: pl.map((p) => p.de).join(', ') + (lv === 1 ? ' · nicht anfassen und nicht essen' : '') }, sach]) };
  }
  const sents = tfPick(rng, D.WIESE_SAETZE, 3, 2); const pl = take(rng, D.WIESE, 3); const perm = S.mix(rng, 3);
  const html = S.part(1, 'Stimmt das? Kreuze an.') + S.tfRows({ rows: sents, rowH: 48, gap: 5 }) + S.part(2, 'Wie heißt die Pflanze? Verbinde.') +
    S.matchBoard({ lefts: pl.map((p) => ({ f: p.f })), rights: perm.map((p) => ({ text: pl[p].de })), key: pl.map((_, i) => perm.indexOf(i)), cardW: 200, rightW: 280, cardH: 76, figSize: 68, gap: 5 }) + ask(rng, D.GIFT_FRAGE, 'q1', 'col');
  return { html, meta: { saetze: sents.map((r) => r[0]), pflanzen: pl.map((p) => p.de), art: artsIn(pl.map((p) => p.f)), slots: slotsIn(pl.map((p) => p.f)) }, extraPages: teacher('Pflanzen der Wiese', [{ label: 'Lösung', text: rf(sents) + ' · ' + pl.map((p) => p.de).join(', ') + ' · nicht anfassen und nicht essen' }, sach]) };
};

/* ================================================================ G2-702 Nach Plan bauen */
function raster() {
  let b = ''; for (let x = 0; x <= 600; x += 30) b += `<line x1="${x}" y1="0" x2="${x}" y2="120" stroke="#C8BFAE" stroke-width="1"/>`; for (let y = 0; y <= 120; y += 30) b += `<line x1="0" y1="${y}" x2="600" y2="${y}" stroke="#C8BFAE" stroke-width="1"/>`;
  return K.card(`<svg xmlns="http://www.w3.org/2000/svg" width="600" height="120" viewBox="0 0 600 120" data-s1-icon="raster">${b}</svg>`, W, 'auto', '', 'display:flex;justify-content:center;padding:8px;');
}
MODES.bauen = (lv, rng) => {
  const sach = { label: 'Sachinformation', text: 'Eine Bauanleitung zeigt Schritt für Schritt, was dazukommt; jeder Schritt enthält den vorigen. Eine Modellzeichnung im Raster zeigt das Bauwerk von vorn. Baustoffe: Burgen sind oft aus Naturstein, Blockhütten und manche Brücken aus Holz, viele Kirchen und Stadtmauern in Norddeutschland aus rotem Backstein (Ziegel).' };
  const perm = S.mix(rng, 4);
  const order = S.orderCards({ cards: perm.map((p) => ({ f: { svg: 's2-modell-' + (p + 1), de: 'Schritt' }, text: '' })), key: perm.map((p) => p + 1), cardW: 158, cardH: lv === 2 ? 186 : 170, figSize: lv === 2 ? 96 : 80, id: 'n' });
  const ST = ['holz', 'stein', 'ziegel']; const cols = ST.map((k) => ({ text: D.BAUSTOFF[k].de, f: D.BAUSTOFF[k] }));
  const blds = lv === 2 ? rng.shuffle(D.BAUWERKE.slice()) : ST.map((k) => rng.pick(D.BAUWERKE.filter((b) => b.stoff === k)));
  const rows = rowsMixed(rng, blds.map((b) => ({ f: b.f, text: b.de, key: ST.indexOf(b.stoff) })));
  const sort = S.sortTable({ cols, rows, colW: 104, rowH: lv === 2 ? 62 : 64, figSize: lv === 2 ? 54 : 56, headH: 82, headFig: 52, gap: 5 });
  const html = S.part(1, 'Die Bauanleitung: Welcher Schritt kommt zuerst? Schreibe 1 bis 4.') + order + S.part(2, 'Woraus ist das Bauwerk gebaut? Kreuze an.') + sort +
    (lv === 1 ? S.part(3, 'Baue das Modell nach. Male es von vorn.') + draw('mein Modell von vorn', 110) : lv === 3 ? S.part(3, 'Zeichne dein eigenes Modell in das Raster.') + raster() : '');
  return { html, meta: { schritte: perm.join(''), bauwerke: rows.map((r) => r.text), art: artsIn(blds.map((b) => b.f), ST.map((k) => D.BAUSTOFF[k])), slots: slotsIn(blds.map((b) => b.f), ST.map((k) => D.BAUSTOFF[k])) },
    extraPages: teacher('Nach Plan bauen', [{ label: 'Lösung', text: 'Die Schritte: der Schritt mit den wenigsten Steinen ist 1, der mit allen Steinen ist 4. · ' + keyLine(rows.map((r) => [r.text, cols[r.key].text])) }, sach]) };
};

module.exports = { MODES };
