/**
 * su-de-1-modes-2.js — the pages of Batch SU-1 that wait for drawings (German Sachunterricht Klasse 1, 2026-12-08):
 * G1-762 kreis, G1-763 ernte, G1-764 laub, G1-765 frueh, G1-766 feste, G1-767 stellen, G1-768 koerper. Since art batch A
 * (2026-12-08) every drawing they waited for is a page drawing of the colour-art overlay ({ art }, su-de-1-kit.js fig),
 * listed in meta.art; meta.slots lists a slot still left (none: the gate fails a page with a slot).
 */
'use strict';
const S = require('./su-de-1-kit.js');
const D = require('../../data/sach/su-de-1.js');
const { rowsMixed, choose, draw, teacher, keyLine } = require('./su-de-1-modes.js');

const { K, A, W, esc } = S;
const MODES = {};
const slots = (figs) => [...new Set(S.slotsOf(figs))];
const arts = (figs) => [...new Set(S.artsOf(figs))];

/* ================================================================ G1-762 Der Ernährungskreis */
MODES.kreis = (lv, rng) => {
  const size = lv === 3 ? 226 : 262;
  const legend = K.card(`${K.head('Der Ernährungskreis', '', 'font-size:18px')}${A.KREIS.map((g) => `<div style="display:flex;align-items:center;gap:8px">${K.num(g.n)}${K.art(A.swatch(g.fill, 22))}${S.word(g.name, 'font-size:15px;line-height:18px')}</div>`).join('')}`,
    W - size - 14, 'auto', '', 'display:flex;flex-direction:column;justify-content:center;gap:3px;padding:6px 12px;', 'l2-card l2-cream');
  const top = `<div style="display:flex;align-items:center;gap:14px;width:${W}px">${K.art(A.kreis(size))}${legend}</div>`;
  const by = (n) => D.KREIS_ESSEN.filter((x) => x[1] === n);
  let items;
  // level 1: six foods of the four fields a child knows best, in three columns and bigger (art batch A, 2026-12-08: the
  // levels 1 and 2 had become the same page once the slots were drawings)
  if (lv === 1) items = [1, 2, 4, 6].flatMap((n) => rng.shuffle(by(n)).slice(0, n === 2 || n === 4 ? 2 : 1));
  else items = [1, 2, 3, 4, 5, 6, 7].map((n) => rng.pick(by(n)));
  if (lv === 2) { const extra = rng.shuffle(by(4).filter((x) => !items.includes(x)))[0]; items.push(extra); }
  if (lv === 3) items = rng.shuffle(items).slice(0, 6);
  items = rng.shuffle(items);
  for (let t = 0; t < 200 && items.some((x, i) => i && x[1] === items[i - 1][1]); t++) items = rng.shuffle(items);
  const cols = lv === 2 ? 4 : 3, cw = Math.floor((W - (cols - 1) * 10) / cols), ch = lv === 3 ? 100 : lv === 1 ? 140 : 132;
  const grid = `<div style="display:flex;flex-wrap:wrap;gap:10px;width:${W}px">${items.map(([f, n], i) => K.card(`${S.fig(f, lv === 3 ? 56 : lv === 1 ? 82 : 68)}<div style="display:flex;align-items:center;gap:8px">${S.word(f.de)}<div data-c3-item="e${i + 1}" data-c3-key="${n}">${S.numBox()}</div></div>`, cw, ch, '', 'display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;padding:4px 6px;')).join('')}</div>`;
  let html = top + S.part(1, 'In welches Feld gehört es? Schreibe die Zahl in das Kästchen.') + grid;
  const qs = [];
  if (lv === 3) { D.KREIS_FRAGEN.forEach(([q, o, r], i) => qs.push([q, o, r])); html += S.part(2, 'Kreuze an.') + qs.map(([q, o, r], i) => K.card(`${S.sent(q, 250)}<div data-c3-item="q${i + 1}" data-c3-key="${esc(o[r])}" style="display:flex;gap:12px">${rng.shuffle(o.map((x, j) => j)).map((j) => K.opt(o[j], j === r, '', 22)).join('')}</div>`, W, 50, '', 'display:flex;align-items:center;justify-content:space-between;gap:8px;padding:0 10px;')).join(''); }
  return { html, meta: { essen: items.map(([f]) => f.de), art: arts(items.map((x) => x[0])), slots: slots(items.map((x) => x[0])) }, extraPages: teacher('Der Ernährungskreis', [{ label: 'Lösung', text: keyLine(items.map(([f, n]) => [f.de, n])) + (qs.length ? ' · ' + qs.map(([q, o, r]) => o[r]).join(' · ') : '') },
    { label: 'Sachinformation (DGE 2024)', text: '1 Getränke (vor allem Wasser) · 2 Gemüse und Obst · 3 Hülsenfrüchte und Nüsse · 4 Getreide, Getreideprodukte und Kartoffeln · 5 Öle und Fette · 6 Milch und Milchprodukte · 7 Fisch, Fleisch, Wurst und Eier. Je größer das Feld, desto mehr davon. Butter gehört bei der DGE zu den Fetten (5), Milch zu Feld 6 und nicht zu den Getränken; beide stehen deshalb nicht auf der Seite (ein Kind, das Milch trinkt, schreibt mit gutem Grund 1).' }]) };
};

/* ================================================================ G1-763 Erntekalender */
MODES.ernte = (lv, rng) => {
  const E = D.ERNTE;
  let cols, rows;
  if (lv === 1) { cols = ['Sommer', 'Herbst']; rows = E.sommer.map((f) => ({ f, text: f.de, key: 0 })).concat(E.herbst.map((f) => ({ f, text: f.de, key: 1 }))); }
  else { cols = ['Frühling', 'Sommer', 'Herbst', 'Winter']; const pk = (a, n) => rng.shuffle(a.slice()).slice(0, n); rows = E.fruehling.map((f) => ({ f, text: f.de, key: 0 })).concat(pk(E.sommer, 2).map((f) => ({ f, text: f.de, key: 1 })), pk(E.herbst, lv === 2 ? 2 : 3).map((f) => ({ f, text: f.de, key: 2 })), E.winter.map((f) => ({ f, text: f.de, key: 3 }))); }
  rows = rowsMixed(rng, rows);
  let html = S.part(1, 'Wann wird es bei uns geerntet? Kreuze an.') + S.sortTable({ cols, rows, colW: lv === 1 ? 140 : 96, rowH: lv === 3 ? 66 : 74, figSize: lv === 3 ? 56 : 62, headH: 44 });
  if (lv === 1) html += draw('Male, was im Herbst in deinem Erntekorb liegt.', 150);
  else if (lv === 2) html += draw('Male dein Lieblingsobst. Wann wird es geerntet?', 110);
  else html += choose('Wann gibt es bei uns frische Erdbeeren vom Feld?', ['im Sommer', 'im Winter', 'im Herbst'], 0, 'q1', rng);
  return { html, meta: { ernte: rows.map((r) => r.text), art: arts(rows.map((r) => r.f)), slots: slots(rows.map((r) => r.f)) }, extraPages: teacher('Erntekalender', [{ label: 'Lösung', text: keyLine(rows.map((r) => [r.text, cols[r.key]])) + (lv === 3 ? ' · Erdbeeren: im Sommer' : '') },
    { label: 'Sachinformation', text: 'Haupterntezeit in Deutschland (Saisonkalender des Bundeszentrums für Ernährung): Spargel im Frühling (April bis Juni), Erdbeeren und Kirschen im Sommer (Juni, Juli), Äpfel, Birnen und Kürbisse im Herbst, Grünkohl im Winter. Nicht auf der Seite, weil sie zwei Jahreszeiten haben: Himbeeren, Pflaumen, Kartoffeln, Gurken, Tomaten.' }]) };
};

/* ================================================================ G1-764 Laubbäume bestimmen */
MODES.laub = (lv, rng) => {
  const n = lv === 1 ? 3 : lv === 2 ? 4 : 5;
  let trees = lv === 1 ? D.BAEUME.filter((b) => ['Ahorn', 'Eiche', 'Kastanie'].includes(b.name)) : lv === 2 ? rng.shuffle(D.BAEUME.slice()).slice(0, 4) : D.BAEUME.slice();
  trees = rng.shuffle(trees);
  const perm = S.mix(rng, n);
  let html, figs = trees.map((t) => t.blatt);
  if (lv === 1) {
    html = S.part(1, 'Von welchem Baum ist das Blatt? Verbinde.') + S.matchBoard({ lefts: trees.map((t) => ({ f: t.blatt })), rights: perm.map((p) => ({ text: trees[p].name })), key: trees.map((_, i) => perm.indexOf(i)), cardW: 230, cardH: 150, figSize: 130, gap: 16 }) + draw('Sammle ein Blatt und klebe es hier ein.', 150);
  } else {
    figs = figs.concat(trees.map((t) => t.frucht));
    html = S.part(1, 'Welche Frucht gehört zu welchem Blatt? Verbinde.') + S.matchBoard({ lefts: trees.map((t, i) => ({ f: t.blatt, text: lv === 2 ? t.name : String(i + 1) })), rights: perm.map((p) => ({ f: trees[p].frucht, key: trees[p].frucht.de })), key: trees.map((_, i) => perm.indexOf(i)), cardW: lv === 2 ? 250 : 200, cardH: lv === 2 ? 132 : 104, figSize: lv === 2 ? 112 : 90, gap: lv === 2 ? 12 : 8 });
    if (lv === 3) html += S.part(2, 'Wie heißt der Baum? Schreibe den Namen unter die Nummer.') + `${K.card(trees.map((t) => K.tile(t.name)).join(''), W, 'auto', '', 'display:flex;gap:8px;flex-wrap:wrap;padding:6px 10px;', 'l2-card l2-cream')}<div style="display:flex;justify-content:space-between;width:${W}px">${trees.map((t, i) => `<div data-c3-item="b${i + 1}" data-c3-key="${t.name}" style="display:flex;align-items:flex-end;gap:4px">${K.num(i + 1)}${K.writeRow(98, 38)}</div>`).join('')}</div>`;
    else html += draw('Male ein Blatt, das du gefunden hast.', 110);
  }
  return { html, meta: { baeume: trees.map((t) => t.name), art: arts(figs), slots: slots(figs) }, extraPages: teacher('Laubbäume bestimmen', [{ label: 'Lösung', text: trees.map((t, i) => `${lv === 3 ? i + 1 + ' ' : ''}${t.name}: ${t.blatt.de}, ${t.frucht.de}`).join(' · ') + (lv === 3 ? ' (die Nummern zählen die Blätter von oben)' : '') },
    { label: 'Hinweis', text: '„Kastanie“ meint hier die Rosskastanie (der Baum auf dem Schulhof); die Esskastanie hat andere Blätter. Die Früchte der Linde hängen an einem hellen Flügelblatt.' }]) };
};

/* ================================================================ G1-765 Frühblüher bestimmen */
MODES.frueh = (lv, rng) => {
  const flowers = rng.shuffle(D.FRUEH.slice());
  const perm = S.mix(rng, 4);
  const match = (h) => S.matchBoard({ lefts: flowers.map((f) => ({ f })), rights: perm.map((p) => ({ text: flowers[p].de })), key: flowers.map((_, i) => perm.indexOf(i)), cardW: 220, cardH: h, figSize: h - 18, gap: 10 });
  let html;
  const nums = S.mix(rng, 4).map((x) => x + 1);
  const bulbPart = (cardH = 58) => { const map = {}; D.ZWIEBEL_TEILE.forEach((t, i) => { map[t] = nums[i]; }); const pins = [[60, 22], [42, 40], [60, 96], [47, 122]]; const lab = [[108, 18], [10, 40], [108, 94], [10, 124]];
    const svg = A.bulb(220).replace('</svg>', D.ZWIEBEL_TEILE.map((t, i) => `<line x1="${pins[i][0]}" y1="${pins[i][1]}" x2="${lab[i][0]}" y2="${lab[i][1]}" stroke="#2B2B2B" stroke-width="1.2"/><circle cx="${lab[i][0]}" cy="${lab[i][1]}" r="8" fill="#FFFFFF" stroke="#2B2B2B" stroke-width="1.4"/><text x="${lab[i][0]}" y="${lab[i][1] + 4}" text-anchor="middle" font-family="Baloo 2, sans-serif" font-weight="800" font-size="11" fill="#2B2B2B">${map[t]}</text>`).join('') + '</svg>');
    return `<div style="display:flex;align-items:center;justify-content:space-between;width:${W}px">${K.art(svg)}<div style="display:flex;flex-direction:column;gap:12px">${rng.shuffle(D.ZWIEBEL_TEILE.slice()).map((t, i) => K.card(`${S.word(t)}<div data-c3-item="z${i + 1}" data-c3-key="${map[t]}">${S.numBox(38)}</div>`, 250, cardH, '', 'display:flex;align-items:center;justify-content:space-between;padding:0 14px;')).join('')}</div></div>`; };
  if (lv === 1) html = S.part(1, 'Wie heißt die Blume? Verbinde.') + match(132) + draw('Male eine Blume, die im Frühling blüht.', 110);
  else if (lv === 2) html = S.part(1, 'Wie heißt die Blume? Verbinde.') + match(92) + S.part(2, 'Die Zwiebelpflanze: Welche Zahl gehört zu welchem Wort?') + bulbPart(50);   // art batch A: bigger flowers (the white snowdrop read faint at 68 px), lower word cards
  else html = S.part(1, 'Welche Zahl gehört zu welchem Wort?') + bulbPart() + S.part(2, 'Wie heißen die Blumen? Schreibe die Namen.') + `<div style="display:flex;justify-content:space-between;width:${W}px">${flowers.map((f, i) => K.card(`${S.fig(f, 96)}<div data-c3-item="f${i + 1}" data-c3-key="${f.de}">${K.writeRow(140, 36)}</div>`, 160, 150, '', 'display:flex;flex-direction:column;align-items:center;gap:6px;padding:6px;')).join('')}</div>` + choose('Warum können diese Blumen so früh blühen?', D.FRUEH_WARUM, 0, 'q1', rng);
  return { html, meta: { blumen: flowers.map((f) => f.de), art: arts(flowers), slots: slots(flowers) }, extraPages: teacher('Frühblüher bestimmen', [{ label: 'Lösung', text: (lv > 1 ? 'Zwiebelpflanze: ' + D.ZWIEBEL_TEILE.map((t, i) => `${nums[i]} ${t}`).join(', ') + ' · ' : '') + flowers.map((f) => f.de).join(', ') + (lv === 3 ? ' · ' + D.FRUEH_WARUM[0] : '') },
    { label: 'Sachinformation', text: 'Schneeglöckchen, Krokus, Osterglocke (Narzisse) und Tulpe wachsen aus einer Zwiebel oder Knolle. Darin hat die Pflanze im Vorjahr Nahrung gespeichert; deshalb kann sie im Frühling blühen, bevor die Bäume Blätter haben und ihr das Licht nehmen.' }]) };
};

/* ================================================================ G1-766 Feste im Jahreslauf */
MODES.feste = (lv, rng) => {
  let html, sel, perm2 = [];
  if (lv === 1) {
    sel = rng.shuffle(D.FESTE.slice()).slice(0, 4);
    const perm = S.mix(rng, 4);
    html = S.part(1, 'Welches Fest ist das? Verbinde.') + S.matchBoard({ lefts: sel.map((f) => ({ f: f.fig })), rights: perm.map((p) => ({ text: sel[p].de })), key: sel.map((_, i) => perm.indexOf(i)), cardW: 230, cardH: 120, figSize: 104, gap: 12 }) + draw('Male dein Lieblingsfest.', 120);
  } else {
    sel = lv === 2 ? D.FESTE.filter((f) => f.id !== 'fasching') : D.FESTE.slice();
    const perm = S.mix(rng, sel.length), cw = lv === 2 ? 127 : 106; perm2 = perm;
    html = S.part(1, 'Welches Fest kommt im Schuljahr zuerst? Schreibe 1, 2, 3 … Das Schuljahr beginnt nach den Sommerferien.') +
      S.orderCards({ cards: perm.map((p) => ({ f: sel[p].fig, text: sel[p].de })), key: perm.map((p) => p + 1), cardW: cw, cardH: lv === 2 ? 244 : 196, figSize: cw - 24, cap: 'sent' });
    html += lv === 2 ? draw('Male ein Fest, das deine Familie feiert.', 300)
      : S.part(2, 'Mein Geburtstag ist im Monat:') + `<div style="display:flex;align-items:flex-end;gap:14px;width:${W}px">${S.fig(D.GEBURTSTAG, 78)}${K.writeRow(W - 92, 44)}</div>` + draw('Male ein Fest, das deine Familie feiert. Wann ist es?', 166);
  }
  return { html, meta: { feste: (lv === 1 ? sel : perm2.map((p) => sel[p])).map((f) => f.de), art: arts(sel.map((f) => f.fig).concat(lv === 3 ? [D.GEBURTSTAG] : [])), slots: slots(sel.map((f) => f.fig)) }, extraPages: teacher('Feste im Jahreslauf', [{ label: 'Lösung', text: lv === 1 ? sel.map((f) => f.de).join(', ') : sel.map((f, i) => `${i + 1} ${f.de}`).join(' · ') },
    { label: 'Sachinformation', text: 'Erntedank: erster Sonntag im Oktober · Sankt Martin: 11. November · Nikolaus: 6. Dezember · Weihnachten: 24. bis 26. Dezember · Fasching (Karneval): im Februar oder März, immer vor Ostern · Ostern: im März oder April. Das Zuckerfest am Ende des Ramadan wandert durch das Jahr (Mondkalender); deshalb wird es nicht eingeordnet. Familienfeste der Kinder im Gespräch ergänzen.' }]) };
};

/* ================================================================ G1-767 Sichere und gefährliche Stellen */
MODES.stellen = (lv, rng) => {
  const cols = ['sicher', 'gefährlich'];
  const pool = (s, n) => rng.shuffle(D.STELLEN.filter((x) => x.sicher === s)).slice(0, n);
  const sel = pool(true, 2).concat(pool(false, lv === 2 ? 3 : 2));
  const rows = rowsMixed(rng, sel.map((x) => ({ f: x.fig, text: x.de, long: true, key: x.sicher ? 0 : 1 })));
  let html = S.part(1, 'Ist die Stelle sicher oder gefährlich? Kreuze an.') + S.sortTable({ cols, rows, colW: 120, rowH: lv === 3 ? 86 : lv === 2 ? 118 : 130, figSize: lv === 3 ? 78 : lv === 2 ? 108 : 118, headH: 40, gap: 6 });
  let order = [];
  if (lv === 3) {
    // review 2026-12-08: five steps (links, rechts, noch einmal links), the rule the Hinweis and German Verkehrserziehung teach
    const n = D.SCHRITTE.length, perm = S.mix(rng, n); order = perm;
    html += S.part(2, `Was machst du zuerst? Schreibe 1 bis ${n}.`) + S.orderCards({ cards: perm.map((p) => ({ f: { svg: 'schritt-' + D.SCHRITTE[p].id, de: D.SCHRITTE[p].de }, text: D.SCHRITTE[p].de })), key: perm.map((p) => p + 1), cardW: 128, cardH: 214, figSize: 92, cap: 'sent' });
  } else if (lv === 1) html += draw('Male, wo du auf deinem Schulweg über die Straße gehst.', 130);
  return { html, meta: { stellen: rows.map((r) => r.text), art: arts(rows.map((r) => r.f)), slots: slots(rows.map((r) => r.f)) }, extraPages: teacher('Sichere und gefährliche Stellen', [{ label: 'Lösung', text: keyLine(rows.map((r) => [r.text, cols[r.key]])) + (order.length ? ' · ' + D.SCHRITTE.map((s, i) => `${i + 1} ${s.de}`).join(', ') : '') },
    { label: 'Hinweis', text: 'Auch am Zebrastreifen und an der Ampel gilt: stehen bleiben, schauen (links, rechts, noch einmal links), erst gehen, wenn die Autos halten. Zwischen parkenden Autos, in Kurven und an Einfahrten sieht der Autofahrer das Kind zu spät.' }]) };
};

/* ================================================================ G1-768 Körpersprache von Hund und Katze */
MODES.koerper = (lv, rng) => {
  const cols = D.GEFUEHLE;
  const pick = lv === 1 ? D.KOERPER.filter((k) => k.tier === 'Hund') : lv === 2 ? D.KOERPER.slice() : rng.shuffle(D.KOERPER.slice()).slice(0, 3).sort((a, b) => a.g - b.g);
  const rows = rowsMixed(rng, pick.map((k) => ({ f: { art: k.art, de: k.de }, text: k.de, long: true, key: k.g })));
  let html = S.part(1, lv === 1 ? 'Was zeigt der Hund? Kreuze an.' : 'Was zeigt das Tier? Kreuze an.') + S.sortTable({ cols, rows, colW: 96, rowH: lv === 2 ? 98 : lv === 3 ? 92 : 116, figSize: lv === 2 ? 90 : lv === 3 ? 84 : 104, headH: 40, gap: 6 });
  let rules = [];
  if (lv !== 2) { rules = K.shuffleUnpatterned(rng, rng.shuffle(D.TIER_REGELN.slice()), (s) => s[1]); html += S.part(2, 'Was machst du? Stimmt das?') + S.tfRows({ rows: rules, rowH: lv === 3 ? 50 : 56 }); }
  // level 3 writes its own rule: what to do when a dog growls
  if (lv === 3) html += S.part(3, 'Ein fremder Hund rennt auf dich zu. Was machst du? Schreibe.') + K.writeRow(W, 40);
  return { html, meta: { tiere: rows.map((r) => r.text), art: arts(rows.map((r) => r.f)), slots: slots(rows.map((r) => r.f)) }, extraPages: teacher('Körpersprache von Hund und Katze', [{ label: 'Lösung', text: keyLine(rows.map((r) => [r.text, cols[r.key]]).concat(rules.map((s) => [s[0], s[1] ? 'richtig' : 'falsch']))) },
    { label: 'Hinweis', text: 'Ein wedelnder Schwanz heißt bei Hunden meistens Freude, aber nicht immer: Immer zuerst die Besitzerin oder den Besitzer fragen. Ein Tier, das knurrt, faucht oder sich klein macht, lässt man in Ruhe.' }].concat(lv === 3 ? [{ label: 'Aufgabe 3', text: 'Stehen bleiben wie ein Baum: still stehen, Arme an den Körper, den Hund nicht anschauen, nicht wegrennen und nicht schreien. Wenn der Hund weggeht, langsam weitergehen. Jede Antwort, die das sagt, ist richtig.' }] : [])) };
};

module.exports = { MODES };
