/**
 * su-de-1b.js — the factory and the nine pages of Batch DE-SU-B (German Sachunterricht Klasse 1, Daily Teaching System,
 * 2026-12-16): G1-951 … G1-959 for the NEEDS rows de-su-19 … de-su-23 and de-su-32 … de-su-35 of
 * docs/daily-teaching-system/year/YEAR-ADAPT.de.sachunterricht.md (the Klasse-1 lessons no German page taught).
 * One mode each; the kit of batch SU-1 (su-de-1-kit.js: fig, sortTable, matchBoard, orderCards, tfRows, part, mix), the
 * sowing drawings of batch DE-SU-A (su-de-k-art.js), the drawings in code su-de-1b-art.js; every word and fact in
 * data/sach/su-de-1b.js. German only; themeless; PDF; three levels that are three different pages; a page for the
 * teacher ("Für die Lehrkraft") with the key, the facts and, where tools or a walk are used, the safety rule.
 * Gate: qa/verify-de-su-b.js.
 */
'use strict';
const DK = require('./dk-kinder.js');
const S = require('./su-de-1-kit.js');
const AK = require('./su-de-k-art.js');
const A = require('./su-de-1b-art.js');
const D = require('../../data/sach/su-de-1b.js');

const K = S.K, W = S.W, esc = S.esc;
/* a long compound breaks at its joint (soft hyphen); a slot box under 64 px writes its short name a size smaller (it
 * waits for its drawing). Run over the whole page body: the kit's tables and cards draw their figures themselves. */
const SHY = { Sonnenblumenkerne: 'Sonnenblumen\u00adkerne', Kinderzeitschrift: 'Kinder\u00adzeitschrift', Kartoffelchips: 'Kartoffel\u00adchips' };
const SLOT_SHORT = { 'stiefel-mit-nuessen': 'Stiefel', kinderzeitschrift: 'Heft' };
const fitPage = (html) => html
  .replace(/(<div class="s1-slot" data-dk-box data-s1-slot="([^"]+)"[^>]*?style="width:(\d+)px;height:\d+px;)font-size:9px;line-height:1.15;([^"]*">)Zeichnung folgt: ([^<]*)</g,
    (m, a, id, w, b, t) => (Number(w) < 64 ? `${a}font-size:8px;line-height:1.05;${b}Zeichnung folgt: ${esc(SLOT_SHORT[id] || t)}<` : m))
  .replace(/<span class="s1-word" data-dk-box>(Sonnenblumenkerne|Kinderzeitschrift|Kartoffelchips)</g, (m, w) => `<span class="s1-word" data-dk-box style="white-space:normal;text-align:center">${SHY[w]}<`)
  .replace(/>(Sonnenblumenkerne|Kinderzeitschrift|Kartoffelchips)</g, (m, w) => `>${SHY[w]}<`);
Object.assign(S.SVG, {
  'saat-loch': (s) => AK.sow('loch', s), 'saat-samen': (s) => AK.sow('samen', s), 'saat-zudecken': (s) => AK.sow('zudecken', s), 'saat-giessen': (s) => AK.sow('giessen', s), 'saat-ernten': (s) => A.ernte(s),
  'kranz-1': (s) => A.kranz(1, s), 'kranz-2': (s) => A.kranz(2, s), 'kranz-3': (s) => A.kranz(3, s), 'kranz-4': (s) => A.kranz(4, s),
  kalender: (s) => A.kalender(s), 'blatt-6': (s) => A.blatt(6, s), 'blatt-24': (s) => A.blatt(24, s), 'blatt-25': (s) => A.blatt(25, s),
});
const MODES = {};

/* ---------------------------------------------------------------- helpers */
const teacher = (title, parts) => [K.teacherPage(title, parts)];
const keyLine = (pairs) => pairs.map(([a, b], i) => `${i + 1}. ${a}${/[.?!]$/.test(a) ? ' –' : ':'} ${b}`).join('; ') + (/[.?!]$/.test(String(pairs.length ? pairs[pairs.length - 1][1] : '')) ? '' : '.');
const draw = (w, h, lab) => K.drawBox(w, h, lab);
/** n positions 0/1 (1 = the right option comes first), never a pattern a child could follow */
const firsts = (rng, n) => {
  for (let t = 0; t < 400; t++) {
    const b = Array.from({ length: n }, () => (rng.int(0, 1) === 1 ? 1 : 0));
    if (n >= 3 && new Set(b).size < 2) continue;
    if (n >= 5 && K.patterned(b.map((x) => x === 1))) continue;
    return b;
  }
  return Array.from({ length: n }, (_, i) => i % 2);
};
/** n entries of a pool split by key, never all one key, never a pattern */
function balanced(rng, pool, n, keyOf, need = 2) {
  for (let t = 0; t < 400; t++) {
    const s = rng.shuffle(pool.slice()).slice(0, n);
    const ks = s.map(keyOf);
    if (new Set(ks).size < Math.min(need, n)) continue;
    if (n >= 5 && K.patterned(ks.map((k) => k === ks[0]))) continue;
    return s;
  }
  throw new Error('su-de-1b: no balanced order');
}
/** the order of the right-hand cards of a match board: no line runs straight across */
function crossPerm(rng, ids, leftIds) {
  const ok = (p) => p.every((x, i) => i >= leftIds.length || ids[x] !== leftIds[i]);
  const m = S.mix(rng, ids.length); if (ids.length > 1 && ok(m)) return m;
  for (let t = 0; t < 500; t++) { const p = rng.shuffle(ids.map((_, i) => i)); if (ok(p)) return p; }
  throw new Error('su-de-1b: no crossing order');
}
/** a row of picture cards, each with one tick box; exactly one is right */
function pickRow({ items, id, figSize, cardH, word: withWord = true }) {
  const cw = Math.floor((W - (items.length - 1) * 12) / items.length);
  const cells = items.map((x) => K.card(`${S.fig(x.f, figSize)}${withWord ? S.word(x.f.de) : ''}${S.tickOpt(x.f.de, x.right, 28)}`, cw, cardH, '',
    'display:flex;flex-direction:column;align-items:center;justify-content:space-between;padding:8px 6px;')).join('');
  return `<div data-c3-item="${id}" data-c3-key="${esc(items.find((x) => x.right).f.de)}" style="display:flex;gap:12px;width:${W}px">${cells}</div>`;
}
/** a grid of picture cards, each with one tick box; ONE item whose key names every box (data-c3-multi) */
function multiPick({ items, id, cols, figSize, cardH }) {
  const cw = Math.floor((W - (cols - 1) * 10) / cols);
  const cells = items.map((x) => K.card(`${S.fig(x.f, figSize)}${S.word(x.f.de)}${S.tickOpt(x.f.de, x.right, 28)}`, cw, cardH, '',
    'display:flex;flex-direction:column;align-items:center;justify-content:space-between;padding:8px 6px;')).join('');
  return `<div data-c3-item="${id}" data-c3-multi="1" data-c3-key="${items.map((x) => (x.right ? 1 : 0)).join('')}" style="display:flex;flex-wrap:wrap;gap:10px;width:${W}px">${cells}</div>`;
}
/** rows of a sentence with three (or more) labelled options on the right: in a row, or (perRow) in lines of perRow */
function optRows({ rows, labels, id, rowH, gap = 8, optW = 112, perRow = 0 }) {
  const across = perRow || labels.length;
  return `<div style="display:flex;flex-direction:column;gap:${gap}px">` + rows.map(([t, k], i) => K.card(
    `<div style="flex:1;display:flex;align-items:center">${S.sent(t, W - 32 - across * optW - (across - 1) * 6 - 14)}</div>` +
    `<div data-c3-item="${id}${i + 1}" data-c3-key="${esc(labels[k])}" style="display:flex;flex-wrap:wrap;row-gap:6px;column-gap:6px;width:${across * optW + (across - 1) * 6}px">${labels.map((l, j) => `<div style="width:${optW}px">${K.opt(l, j === k, '', 24)}</div>`).join('')}</div>`,
    W, rowH, '', 'display:flex;align-items:center;gap:12px;padding:0 12px;')).join('') + '</div>';
}
/** sentence cards in a mixed order, each with a box for its number; key[i] = the number of card i */
function orderText({ steps, perm, id = 'n', rowH = 50, gap = 7 }) {
  return `<div style="display:flex;flex-direction:column;gap:${gap}px">` + perm.map((si, i) => K.card(
    `<div data-c3-item="${id}${i + 1}" data-c3-key="${si + 1}" style="display:flex">${S.numBox(38)}</div><div style="flex:1;display:flex;align-items:center">${S.sent(steps[si], W - 100)}</div>`,
    W, rowH, '', 'display:flex;align-items:center;gap:14px;padding:0 14px;')).join('') + '</div>';
}
/** an empty box to tick for an open record (no right answer: not an item) */
const openBox = (size = 26) => `<span data-dk-box style="line-height:0;display:inline-block">${K.L2A.tickBox(size)}</span>`;
const writeLines = (n) => K.writeRows(n, W, 44, 6);

/* ================================================================ G1-951 Nadelbäume: Fichte, Kiefer und Tanne */
MODES.nadel = (lv, rng) => {
  const trees = lv === 1 ? rng.shuffle(D.NADEL.filter((t) => t.id !== 'tanne')) : rng.shuffle(D.NADEL.slice());
  const ids = trees.map((t) => t.id);
  const board = (what, figSize, cardH, gap, id) => {
    const perm = crossPerm(rng, ids, ids);
    const rights = perm.map((i) => ({ f: trees[i].baum, text: trees[i].de, key: trees[i].de }));
    const key = trees.map((t, i) => perm.indexOf(i));
    return S.matchBoard({ lefts: trees.map((t) => ({ f: t[what] })), rights, key, cardW: 318, rightW: 250, cardH, figSize, gap, id });
  };
  let html, keys = [];
  // the key line follows the page: the cards from the top, as the teacher sees them on this copy
  const rowKeys = (what) => trees.map((t, i) => [`${what} ${i + 1}${i === 0 ? ' (oben)' : ''}`, t.de]);
  if (lv === 1) {
    html = S.part(1, 'Welcher Zweig gehört zu welchem Baum? Verbinde.') + board('zweig', 128, 168, 26, 'z') +
      S.part(2, 'Welchen Nadelbaum hast du beim Waldgang gefunden? Male ihn.') + draw(W, 190, 'Mein Nadelbaum');
    keys = rowKeys('Zweig');
  } else if (lv === 2) {
    const tip = `<div data-s1-tip="zapfen" style="width:${W}px;padding:0 6px">${S.sent('Merke: Fichtenzapfen hängen nach unten. Tannenzapfen stehen aufrecht. Kiefernzapfen sind klein und rundlich.', W - 12)}</div>`;
    html = S.part(1, 'Welcher Zweig gehört zu welchem Baum? Verbinde.') + board('zweig', 76, 88, 6, 'z') +
      S.part(2, 'Welcher Zapfen gehört zu welchem Baum? Verbinde.') + tip + board('zapfen', 76, 88, 6, 'p');
    keys = rowKeys('Zweig').concat(rowKeys('Zapfen'));
  } else {
    const riddles = rng.shuffle(D.NADEL.flatMap((t) => t.raetsel.map((r) => [r, D.NADEL.indexOf(t)])));
    const pick = balanced(rng, riddles, 5, (r) => r[1], 3);
    html = S.part(1, 'Welcher Zweig gehört zu welchem Baum? Verbinde.') + board('zweig', 74, 86, 8, 'z') +
      S.part(2, 'Wer bin ich? Kreuze den Baum an.') + optRows({ rows: pick, labels: D.NADEL.map((t) => t.de), id: 'r', rowH: 58, gap: 6, optW: 104 });
    keys = rowKeys('Zweig').concat(pick.map(([r, k]) => [r, D.NADEL[k].de]));
  }
  return { html, meta: { baum: ids }, extraPages: teacher('Nadelbäume: Fichte, Kiefer und Tanne', [
    { label: 'Lösung', text: keyLine(keys) },
    { label: 'So erkennt man sie', text: 'Fichte: kurze, spitze Nadeln, die stechen, einzeln rund um den Zweig; die Zapfen hängen nach unten und fallen ganz ab. Kiefer: lange Nadeln, immer zu zweit; kleine, rundliche Zapfen; der Stamm ist oben rötlich. Tanne: weiche, flache Nadeln mit zwei weißen Streifen auf der Unterseite; die Zapfen stehen aufrecht und zerfallen am Baum. Merkspruch: „Die Fichte sticht, die Tanne nicht.“' },
    { label: 'So geht es', text: 'Bringen Sie vom Waldgang Zweige und Zapfen mit und legen Sie sie neben das Blatt. Ein ganzer Zapfen vom Waldboden ist fast immer ein Fichtenzapfen, auch wenn viele „Tannenzapfen“ sagen.' },
    { label: 'Sicherheit', text: 'Im Wald bleiben alle auf dem Weg und in Sichtweite. Nichts in den Mund nehmen; nach dem Waldgang Hände waschen und nach Zecken schauen.' },
  ]) };
};

/* ================================================================ G1-952 Zugvögel und Standvögel */
MODES.zug = (lv, rng) => {
  const pool = lv === 1 ? [...rng.shuffle(D.ZUG.filter((b) => b.fort && b.f.pic)), ...rng.shuffle(D.ZUG.filter((b) => !b.fort)).slice(0, 2)] : D.ZUG.slice();
  const birds = balanced(rng, pool, lv === 1 ? 4 : lv === 2 ? 8 : 6, (b) => b.fort);
  const rows = birds.map((b) => ({ f: b.f, text: b.f.de, key: b.fort ? 0 : 1 }));
  const cols = D.ZUG_COLS;
  let html = S.part(1, 'Fliegt der Vogel im Herbst fort oder bleibt er hier? Kreuze an.');
  const keys = birds.map((b) => [b.f.de, cols[b.fort ? 0 : 1]]);
  if (lv === 1) {
    html += S.sortTable({ cols, rows, colW: 150, rowH: 106, figSize: 92, gap: 9, headH: 50 }) +
      S.part(2, 'Wohin fliegen die Zugvögel im Herbst? Kreuze an.') + S.tfRows({ rows: (rng.int(0, 1) ? (x) => x : (x) => x.reverse())([['Sie fliegen nach Süden, wo es im Winter warm ist.', true], ['Sie fliegen nach Norden, wo es im Winter kalt ist.', false]]), labels: ['richtig', 'falsch'], rowH: 56, gap: 8 });
  } else if (lv === 2) {
    html += S.sortTable({ cols, rows, colW: 150, rowH: 66, figSize: 58, gap: 6, headH: 46 });
  } else {
    // Stufe 3: fewer birds, then why they go or stay (closed), then the child's own sentence about the birds that stay
    const why = (rng.int(0, 1) ? (x) => x : (x) => x.reverse())([D.ZUG_WARUM[0], D.ZUG_WARUM[1]]);
    html += S.sortTable({ cols, rows, colW: 150, rowH: 60, figSize: 54, gap: 5, headH: 46 }) +
      S.part(2, 'Stimmt das? Kreuze an.') + S.tfRows({ rows: why, labels: ['richtig', 'falsch'], rowH: 56, gap: 6 }) +
      S.part(3, 'Was fressen die Vögel, die im Winter hierbleiben? Schreibe.') + writeLines(1);
    why.forEach((r) => keys.push([r[0], r[1] ? 'richtig' : 'falsch']));
  }
  return { html, meta: { vogel: birds.map((b) => b.id) }, extraPages: teacher('Zugvögel und Standvögel', [
    { label: 'Lösung', text: keyLine(keys) + (lv === 1 ? ' Nach Süden: richtig; nach Norden: falsch.' : '') + (lv === 3 ? ' Der eigene Satz: es zählt, was Standvögel im Winter fressen: Samen, Körner, Beeren, Würmer, Reste oder Futter aus dem Futterhaus.' : '') },
    { label: 'Das Wissen', text: 'Zugvögel fliegen im Herbst in den warmen Süden, weil sie hier im Winter kein Futter finden. Schwalbe und Kuckuck fliegen bis nach Afrika. Viele Störche fliegen nach Afrika, manche bleiben in Spanien. Kraniche überwintern meist in Spanien und Frankreich. Standvögel bleiben das ganze Jahr hier und fressen im Winter Samen, Beeren und Reste: Amsel, Blaumeise, Spatz, Elster. Das Rotkehlchen fehlt hier mit Absicht: viele Rotkehlchen fliegen fort, andere bleiben.' },
    { label: 'So geht es', text: 'Sprechen Sie über Vögel, die die Kinder im Herbst am Himmel sehen, zum Beispiel Kraniche in einer Keilformation. Die Kinder sagen bei jedem Vogel, warum er fortfliegt oder hierbleiben kann.' },
  ]) };
};

/* ================================================================ G1-953 Mein Körper gehört mir */
MODES.koerper = (lv, rng) => {
  // one drawing on every level (girl and boy in swimwear; numbers only at parts it shows)
  const words = D.KOERPER1_WORTE;
  const perm = S.mix(rng, words.length);
  const T1 = D.KOERPER_SAETZE.filter((s) => s[1] && !s[2]), F1 = D.KOERPER_SAETZE.filter((s) => !s[1]), WEG = D.KOERPER_SAETZE.find((s) => s[2] === 'weg');
  // the statements: at least one «richtig» and one «falsch» on every page, Stufe 2 and 3 always with «weggehen»
  const nT = lv === 2 ? rng.int(1, 2) : 1, nF = (lv === 2 ? 3 : 2) - nT;
  let rows = lv === 1 ? [...rng.shuffle(D.KOERPER_SAETZE.filter((s) => s[1])).slice(0, rng.int(1, 2)), ...rng.shuffle(F1.slice())] : [WEG, ...rng.shuffle(T1.slice()).slice(0, nT), ...rng.shuffle(F1.slice()).slice(0, nF)];
  rows = rows.slice(0, lv === 2 ? 4 : 3);
  const tf = rng.shuffle(rows.slice());
  let html, privKey = [];
  if (lv === 1) {
    const cw = Math.floor((W - 2 * 10) / 3);
    const cards = perm.map((wi, i) => K.card(`${S.word(words[wi])}<div data-c3-item="w${i + 1}" data-c3-key="${wi + 1}">${S.numBox(40)}</div>`, cw, 58, '', 'display:flex;align-items:center;justify-content:space-between;padding:0 12px;')).join('');
    html = S.part(1, 'Schreibe die richtige Zahl zu jedem Wort.') + `<div style="display:flex;justify-content:center;width:${W}px">${S.fig(D.KOERPER1, 250)}</div>` +
      `<div style="display:flex;flex-wrap:wrap;gap:10px;width:${W}px">${cards}</div>` +
      S.part(2, 'Stimmt das? Kreuze bei jedem Satz an.') + S.tfRows({ rows: tf, labels: ['richtig', 'falsch'], rowH: 66, gap: 6 });
  } else {
    const fs = lv === 2 ? 220 : 180, cw = Math.floor((W - fs - 24) / 2);
    const cards = perm.map((wi, i) => K.card(`${S.word(words[wi])}<div data-c3-item="w${i + 1}" data-c3-key="${wi + 1}">${S.numBox(36)}</div>`, cw, lv === 2 ? 58 : 50, '', 'display:flex;align-items:center;justify-content:space-between;padding:0 12px;')).join('');
    // «Was die Badekleidung bedeckt, ist privat»: three words under the swimwear, three that are not
    const priv = rng.shuffle([...rng.shuffle(D.KOERPER_PRIVAT.ja.slice()).slice(0, 3).map((w) => ({ w, r: true })), ...rng.shuffle(D.KOERPER_PRIVAT.nein.slice()).slice(0, 3).map((w) => ({ w, r: false }))]);
    const ow = Math.floor((W - 5 * 8) / 6);
    const privHtml = `<div data-c3-item="u1" data-c3-multi="1" data-c3-key="${priv.map((x) => (x.r ? 1 : 0)).join('')}" style="display:flex;gap:8px;width:${W}px">${priv.map((x) => `<div style="width:${ow}px">${K.opt(x.w, x.r, '', 24)}</div>`).join('')}</div>`;
    html = S.part(1, 'Schreibe die richtige Zahl zu jedem Wort.') +
      `<div style="display:flex;align-items:center;gap:12px;width:${W}px">${S.fig(D.KOERPER1, fs)}<div style="display:flex;flex-wrap:wrap;gap:8px;width:${W - fs - 12}px">${cards}</div></div>` +
      S.part(2, 'Was die Badekleidung bedeckt, ist privat. Kreuze die Wörter an, die unter der Badekleidung sind.') + privHtml +
      S.part(3, 'Stimmt das? Kreuze bei jedem Satz an.') + S.tfRows({ rows: tf, labels: ['richtig', 'falsch'], rowH: 54, gap: 6 });
    if (lv === 3) html += S.part(4, 'Wer darf dir beim Waschen helfen oder mit dir zum Arzt gehen? Schreibe.') + writeLines(1);
    privKey = priv.filter((x) => x.r).map((x) => x.w);
  }
  const key = perm.map((wi) => `${words[wi]}: ${wi + 1}`).join('; ') + '. ' + (lv > 1 ? `Unter der Badekleidung: ${privKey.join(', ')}. ` : '') +
    tf.map((r) => `„${r[0].replace(/\.$/, '')}“: ${r[1] ? 'richtig' : 'falsch'}`).join('; ') + '.';
  return { html, meta: { wort: words, satz: tf.map((r) => r[0]) }, extraPages: teacher('Mein Körper gehört mir', [
    { label: 'Lösung', text: key },
    ...(lv === 3 ? [{ label: 'Der eigene Teil des Kindes', text: 'Es zählt: Mama, Papa oder eine andere Person, der das Kind vertraut und die zur Familie gehört; beim Arzt eine Ärztin oder ein Arzt, wenn Mama oder Papa dabei sind.' }] : []),
    { label: 'Vor der Stunde', text: 'Informieren Sie die Eltern vor dieser Stunde, wie es an Ihrer Schule für die Familien- und Sexualerziehung vorgesehen ist. Das Blatt zeigt nur Kinder in Badekleidung. Die Regel heißt: Was die Badekleidung bedeckt, ist privat. Die richtigen Namen (Po, Penis, Vulva, Hoden) führen Sie mündlich mit dieser Regel ein; Wörter aus der Familie dürfen genannt werden.' },
    { label: 'So geht es', text: (lv === 1 ? 'Auf Stufe 1 benennen die Kinder sichtbare Körperteile. Sagen Sie dazu: Was die Badekleidung bedeckt, ist privat. ' : '') + 'Üben Sie die drei Schritte: Nein sagen, weggehen, einem Erwachsenen erzählen, dem ich vertraue. Die Kinder sagen „Nein, das will ich nicht!“ laut und deutlich. Sprechen Sie über gute Geheimnisse (eine Überraschung, die bald alle erfahren) und schlechte Geheimnisse (sie machen Bauchweh; die darf man immer erzählen).' },
    { label: 'Wichtig', text: 'Wenn ein Kind etwas erzählt, das Sie beunruhigt: danken Sie ihm und bleiben Sie ruhig. Versprechen Sie nicht, es geheim zu halten. Sagen Sie: „Ich hole mir Hilfe, damit es aufhört.“ Gehen Sie so vor, wie es das Schutzkonzept Ihrer Schule vorsieht.' },
  ]) };
};

/* ================================================================ G1-954 Mein gesundes Pausenbrot */
MODES.pausenbrot = (lv, rng) => {
  let html, keys;
  const of = (feld) => D.ESSEN.filter((e) => e.feld === feld);
  if (lv === 1) {
    const healthy = [rng.shuffle(of('Brot'))[0], rng.shuffle([...of('Obst'), ...of('Gemüse')])[0], of('Getränk')[0]];
    // the sweets beside the healthy foods so that the right word is the longer one as often as the shorter one (ties aside)
    // (the sweets drawn again until the page leans the chosen way: longer on one page, shorter on the next)
    const want = rng.int(0, 1) ? 1 : -1;
    const tilt = (sw) => healthy.reduce((a, h, i) => a + Math.sign(h.f.de.length - sw[i].f.de.length), 0);
    const draw = () => rng.shuffle(rng.shuffle(D.SUESS.slice()).slice(0, 2).concat([D.COLA]));
    let sweets = draw(), zero = tilt(sweets) === 0 ? sweets : null;
    for (let t = 0; t < 200 && tilt(sweets) !== want; t++) { sweets = draw(); if (!zero && tilt(sweets) === 0) zero = sweets; }
    if (tilt(sweets) !== want && zero) sweets = zero;
    const fs = firsts(rng, 3);
    html = S.part(1, 'Was packst du in deine Brotdose? Kreuze an.') + `<div style="display:flex;flex-direction:column;gap:14px">` +
      healthy.map((h, i) => pickRow({ items: fs[i] ? [{ ...h, right: true }, { ...sweets[i], right: false }] : [{ ...sweets[i], right: false }, { ...h, right: true }], id: 'p' + (i + 1), figSize: 118, cardH: 196 })).join('') + '</div>';
    keys = healthy.map((h, i) => [`${h.f.de} oder ${sweets[i].f.de}`, h.f.de]);
  } else {
    // Stufe 3: every field once, one field twice, and one or two sweets that belong in no field («nicht in die Brotdose»)
    const feld = lv === 2 ? D.FELDER : [...D.FELDER, 'Getränk', 'nicht'];
    const cols = feld.map((f) => D.FELD_KOPF[f]);
    let foods;
    if (lv === 2) { for (let t = 0; t < 400; t++) { foods = balanced(rng, D.ESSEN.filter((e) => feld.includes(e.feld)), 6, (e) => e.feld, 4); if (new Set(foods.map((e) => e.feld)).size === 4) break; } }
    else {
      const one = feld.slice(0, 5).map((f) => rng.shuffle(of(f))[0]);
      const twice = rng.shuffle(D.ESSEN.filter((e) => e.feld !== 'Getränk' && !one.includes(e)))[0];
      const sw = rng.shuffle([...D.SUESS, D.COLA]).slice(0, rng.int(1, 2)).map((s) => ({ ...s, feld: 'nicht' }));
      foods = rng.shuffle([...one, twice, ...sw]);
    }
    const rows = foods.map((e) => ({ f: e.f, text: e.f.de, key: feld.indexOf(e.feld) }));
    html = S.part(1, lv === 2 ? 'In welches Feld vom Ernährungskreis gehört es? Kreuze an.' : 'Pack deine Brotdose: In welches Feld gehört es? Kreuze an.') +
      S.sortTable({ cols, rows, colW: lv === 2 ? 100 : 76, rowH: lv === 2 ? 64 : 56, figSize: lv === 2 ? 54 : 48, gap: lv === 2 ? 6 : 4, headH: lv === 2 ? 50 : 66 });
    keys = foods.map((e) => [e.f.de, D.FELD_KOPF[e.feld]]);
    if (lv === 2) {
      const sweet = rng.shuffle(D.SUESS.slice())[0];
      const others = rng.shuffle(D.ESSEN.filter((e) => !foods.includes(e) && e.feld !== 'Getränk')).slice(0, 3);
      const items = rng.shuffle([{ ...sweet, right: true }, ...others.map((o) => ({ ...o, right: false }))]);
      html += S.part(2, 'Was ist eine Süßigkeit? Kreuze an.') + multiPick({ items, id: 's', cols: 4, figSize: 70, cardH: 140 });
      keys.push(['Süßigkeit', sweet.f.de]);
    } else html += S.part(2, 'Warum ist deine Brotdose gut für einen langen Schulvormittag? Schreibe.') + writeLines(2);
  }
  return { html, meta: { essen: keys.map((k) => k[0]) }, extraPages: teacher('Mein gesundes Pausenbrot', [
    { label: 'Lösung', text: keyLine(keys) },
    ...(lv === 3 ? [{ label: 'Der eigene Teil des Kindes', text: 'Es zählt: Vollkorn macht lange satt; Obst und Gemüse geben Vitamine; Wasser statt süßer Getränke; Milchprodukte machen die Knochen stark. Ein Grund mit einem Lebensmittel aus der eigenen Brotdose zählt.' }] : []),
    { label: 'Das Wissen', text: 'Der Ernährungskreis der DGE zeigt, was ein gutes Pausenbrot enthält: Brot und Getreide (am besten Vollkorn), Gemüse und Obst, Milch, Joghurt oder Käse, und zum Trinken Wasser. Süßigkeiten und süße Getränke machen nur kurz satt; sie gehören nicht in die Brotdose.' },
    { label: 'So geht es', text: 'Schauen Sie mit den Kindern in die mitgebrachten Brotdosen, ohne ein Kind bloßzustellen. Was in der eigenen Familie gegessen wird, ist in Ordnung; das Blatt zeigt, was lange satt und fit macht. Achten Sie auf Allergien in der Klasse.' },
  ]) };
};

/* ================================================================ G1-955 Säen und pflanzen */
MODES.saeen = (lv, rng) => {
  const tools = lv === 1 ? rng.shuffle(D.GERAETE.filter((g) => ['spaten', 'harke', 'giesskanne'].includes(g.id))) : rng.shuffle(D.GERAETE.slice());
  const ids = tools.map((t) => t.id);
  const perm = crossPerm(rng, ids, ids);
  const rights = perm.map((i) => ({ text: tools[i].f.de, key: tools[i].f.de }));
  const key = tools.map((_, i) => perm.indexOf(i));
  const steps = lv === 1 ? D.SAAT1.slice(0, 3) : D.SAAT1;
  const sp = S.mix(rng, steps.length);
  const big = lv === 1;
  let html = S.part(1, 'Wie heißt das Gartengerät? Verbinde.') +
    S.matchBoard({ lefts: tools.map((t) => ({ f: t.f })), rights, key, cardW: 220, rightW: 240, cardH: big ? 120 : lv === 2 ? 78 : 64, figSize: big ? 104 : lv === 2 ? 66 : 60, gap: big ? 14 : lv === 2 ? 6 : 4, id: 'g' }) +
    S.part(2, 'So säst du Radieschen. Schreibe die Zahlen 1 bis ' + steps.length + '.') +
    S.orderCards({ cards: sp.map((i) => ({ f: steps[i].f, text: steps[i].de })), key: sp.map((i) => i + 1), cardW: lv === 1 ? 210 : 126, cardH: lv === 1 ? 214 : 210, figSize: lv === 1 ? 120 : 76, cap: 'sent', id: 'n' });
  if (lv === 3) html += S.part(3, 'Schreibe eine Regel für die Harke.') + writeLines(1);
  return { html, meta: { geraet: ids, schritt: sp.map((i) => steps[i].id) }, extraPages: teacher('Säen und pflanzen', [
    { label: 'Lösung', text: tools.map((t) => t.f.de).join(', ') + '. Reihenfolge: ' + steps.map((s, i) => `${i + 1}. ${s.de}`).join(', ') + '.' + (lv === 3 ? ' Regel für die Harke: es zählt z. B. „Die Harke liegt mit den Zinken nach unten.“ oder „Ich trage sie mit den Zinken nach unten.“' : '') },
    { label: 'Die Geräte', text: tools.map((t) => `${t.f.de}: ${t.zweck}`).join('; ') + '.' },
    { label: 'Sicherheit', text: D.HARKE_REGEL + ' Nach der Gartenarbeit Hände waschen.' },
    { label: 'So geht es', text: 'Radieschen keimen schnell: Rille etwa 1 cm tief ziehen, Samen mit zwei Fingern Abstand hineinlegen, mit Erde zudecken, leicht andrücken und gießen. Nach etwa vier Wochen ernten. Einen Setzling pflanzen die Kinder so: Loch graben, Setzling mit seiner Erde hineinsetzen, Erde festdrücken, gießen.' },
  ]) };
};

/* ================================================================ G1-956 Advent, Nikolaus und Weihnachten */
MODES.advent = (lv, rng) => {
  const days = lv === 1 ? D.TAGE.filter((t) => ['advent1', 'nikolaus', 'heiligabend'].includes(t.id)) : D.TAGE;
  const dp = S.mix(rng, days.length);
  let customs;
  if (lv === 1) customs = D.FESTE.map((f) => rng.shuffle(D.BRAEUCHE.filter((b) => b.fest === f))[0]);
  else { for (let t = 0; t < 400; t++) { customs = rng.shuffle(D.BRAEUCHE.slice()).slice(0, 5); if (new Set(customs.map((c) => c.fest)).size === 3) break; } }
  customs = rng.shuffle(customs);
  const fp = crossPerm(rng, D.FESTE, customs.map((c) => c.fest).slice(0, 3));
  const rights = fp.map((i) => ({ text: D.FESTE[i], key: D.FESTE[i] }));
  const key = customs.map((c) => fp.indexOf(D.FESTE.indexOf(c.fest)));
  const cw = lv === 1 ? 210 : 124;
  let html = S.part(1, 'Was kommt zuerst? Schreibe die Zahlen 1 bis ' + days.length + '.') +
    S.orderCards({ cards: dp.map((i) => ({ f: days[i].f, text: days[i].de })), key: dp.map((i) => i + 1), cardW: cw, cardH: lv === 1 ? 214 : 204, figSize: lv === 1 ? 124 : 74, cap: 'sent', id: 'n' }) +
    S.part(2, 'Zu welchem Fest gehört das? Verbinde.') +
    S.matchBoard({ lefts: customs.map((c) => ({ f: c.f, text: c.de, long: true })), rights, key, cardW: 430, rightW: 170, cardH: lv === 1 ? 104 : lv === 2 ? 72 : 62, figSize: lv === 1 ? 84 : lv === 2 ? 58 : 52, gap: lv === 1 ? 12 : lv === 2 ? 6 : 4, id: 'b' });
  const keys = dp.map((i) => [days[i].de, String(i + 1)]).concat(customs.map((c) => [c.de, c.fest]));
  if (lv === 3) html += S.part(3, 'Wie verbringt deine Familie einen dieser Tage? Schreibe.') + writeLines(1);
  return { html, meta: { tag: dp.map((i) => days[i].id), brauch: customs.map((c) => c.id) }, extraPages: teacher('Advent, Nikolaus und Weihnachten', [
    { label: 'Lösung', text: 'Reihenfolge: ' + days.map((d, i) => `${d.de}${d.datum ? ' (' + d.datum + ')' : ''} = ${i + 1}`).join('; ') + '. ' + customs.map((c) => `${c.de}: ${c.fest}`).join('; ') + '.' + (lv === 3 ? ' Die Schreibaufgabe: es zählt jeder Satz über einen Festtag der eigenen Familie.' : '') },
    { label: 'Das Wissen', text: 'Der Advent beginnt am vierten Sonntag vor Weihnachten; der 1. Advent liegt immer zwischen dem 27. November und dem 3. Dezember, also vor dem Nikolaustag am 6. Dezember. An jedem Adventssonntag wird eine Kerze mehr am Adventskranz angezündet. Am Abend vor dem 6. Dezember stellen Kinder ihre geputzten Stiefel vor die Tür. Heiligabend ist der 24. Dezember, der 1. Weihnachtstag der 25. Dezember.' },
    { label: 'So geht es', text: 'Advent und Weihnachten sind christliche Feste und Brauchtum, das viele Familien in Deutschland feiern. Kinder, deren Familien andere Feste feiern, erzählen von ihren Festen; bei der Schreibaufgabe darf jedes Kind über einen Festtag seiner Familie schreiben.' },
  ]) };
};

/* ================================================================ G1-957 Vögel am Futterhaus */
MODES.futterhaus = (lv, rng) => {
  const birds = lv === 1 ? rng.shuffle(D.FUTTERVOGEL.slice()).slice(0, 3) : D.FUTTERVOGEL.slice();
  // Stufe 1 and 2: a key strip, then name the bird from its marks; Stufe 3: the marks without the key (the tally shows the birds); Stufe 2 and 3: the tally at the feeder
  const keyStrip = `<div style="display:flex;gap:10px;width:${W}px">` + birds.map((b) => K.card(`${S.fig(b.f, lv === 1 ? 96 : lv === 2 ? 56 : 92)}${S.word(b.f.de)}`, Math.floor((W - (birds.length - 1) * 10) / birds.length), lv === 1 ? 140 : lv === 2 ? 88 : 132, '',
    'display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;padding:6px;', 'l2-card l2-cream')).join('') + '</div>';
  const names = birds.map((b) => b.f.de);
  const keys = [];
  let html = lv < 3 ? S.part(1, 'Unser Vogel-Schlüssel') + keyStrip : '', n = lv < 3 ? 2 : 1;
  {
    const clues = rng.shuffle(birds.slice()).slice(0, lv === 2 ? 4 : 3);
    clues.forEach((b) => keys.push([b.merkmal, b.f.de]));
    html += S.part(n++, 'Welcher Vogel ist das? Kreuze an.') + optRows({ rows: clues.map((b) => [b.merkmal, birds.indexOf(b)]), labels: names, id: 'v', rowH: lv === 1 ? 74 : 66, gap: 6, optW: lv === 1 ? 128 : 150, perRow: lv === 1 ? 0 : 2 });
  }
  if (lv === 1) {
    const food = balanced(rng, D.FUTTER, 4, (f) => f.gut);
    html += S.part(n++, 'Was ist gutes Winterfutter für Vögel? Kreuze an.') + multiPick({ items: food.map((f) => ({ f: f.f, right: f.gut })), id: 'f', cols: 4, figSize: 72, cardH: 162 });
    keys.push(['gutes Winterfutter', food.filter((f) => f.gut).map((f) => f.f.de).join(', ')]);
  } else {
    const th = lv === 2 ? 50 : 62, tf = lv === 2 ? 48 : 54;
    const tally = birds.map((b) => K.card(`${S.fig(b.f, tf)}${S.word(b.f.de, 'width:120px')}<div style="flex:1;height:${th - 18}px;border-bottom:2px dashed #B8AE9C"></div>`, W, th, '', 'display:flex;align-items:center;gap:12px;padding:0 14px;')).join('');
    html += S.part(n++, 'Zähle zehn Minuten lang. Mache für jeden Vogel einen Strich.') + `<div style="display:flex;flex-direction:column;gap:5px">${tally}</div>`;
    if (lv === 3) html += S.part(n++, 'Welcher Vogel kam am häufigsten? Schreibe.') + writeLines(1);
  }
  return { html, meta: { vogel: birds.map((b) => b.id) }, extraPages: teacher('Vögel am Futterhaus', [
    { label: 'Lösung', text: [keys.length ? keyLine(keys) : '', lv > 1 ? 'Die Striche zeigen, was das Kind beobachtet hat; jede Zählung ist richtig.' : '', lv === 3 ? 'Schreibaufgabe: der Vogel mit den meisten Strichen in der eigenen Liste; jede Antwort, die zur eigenen Strichliste passt, zählt.' : ''].filter(Boolean).join(' ') },
    { label: 'Das Wissen', text: 'Amsel: das Männchen ist schwarz mit gelbem Schnabel (das Weibchen ist braun). Blaumeise: blaue Kappe, gelber Bauch. Spatz (Haussperling): braun und grau, das Männchen mit schwarzem Fleck an Kehle und Hals. Rotkehlchen: orangerote Brust und Kehle. Gutes Winterfutter sind Sonnenblumenkerne, Haferflocken, ungesalzene Nüsse und Apfelstücke. Brot, Kuchen, Kekse, Schokolade und alles Salzige machen Vögel krank. Ganze Walnüsse können kleine Vögel nicht öffnen.' },
    { label: 'So geht es', text: (lv === 1 ? 'Lesen Sie auf Stufe 1 die Rätsel vor. ' : '') + 'Beobachten Sie das Futterhaus vom Fenster aus oder leise draußen mit Abstand. Das Futterhaus wird regelmäßig sauber gemacht, damit die Vögel nicht krank werden.' },
  ]) };
};

/* ================================================================ G1-958 Buch, Hörspiel, Tablet: Medien in meinem Alltag */
MODES.medien = (lv, rng) => {
  const pool = lv === 2 ? D.MEDIEN.slice() : lv === 1 ? D.MEDIEN.filter((m) => D.MEDIEN1.includes(m.id)) : D.MEDIEN.filter((m) => !['buch', 'hoerspiel', 'fernseher', 'tablet'].includes(m.id));
  const media = balanced(rng, pool, pool.length, (m) => m.k, 3);
  const rows = media.map((m) => ({ f: m.f, text: m.f.de, key: m.k }));
  const cols = D.MEDIEN_COLS;
  const keys = media.map((m) => [m.f.de, cols[m.k]]);
  let html = S.part(1, 'Was ist es? Kreuze an.') + S.sortTable({ cols, rows, colW: 112, rowH: lv === 1 ? 86 : lv === 2 ? 70 : 58, figSize: lv === 1 ? 74 : lv === 2 ? 60 : 50, gap: lv === 3 ? 5 : 7, headH: 50 });
  if (lv === 3) {
    const diary = ['buch', 'hoerspiel', 'tablet'].map((id) => D.MEDIEN.find((m) => m.id === id));
    const head = K.card(`<div style="width:300px"></div>` + D.DAUER.map((d) => `<div style="width:104px;text-align:center" class="s1-colhead" data-dk-box>${esc(d)}</div>`).join(''), W, 40, '', 'display:flex;align-items:center;padding:0 12px;', 'l2-card l2-cream');
    const body = diary.map((m) => K.card(`<div style="width:300px;display:flex;align-items:center;gap:10px">${S.fig(m.f, 50)}${S.word(m.f.de)}</div>` + D.DAUER.map(() => `<div style="width:104px;display:flex;justify-content:center">${openBox(26)}</div>`).join(''), W, 58, '', 'display:flex;align-items:center;padding:0 12px;')).join('');
    html += S.part(2, 'Was hast du gestern benutzt? Wie lange? Kreuze an.') + `<div style="display:flex;flex-direction:column;gap:5px">${head}${body}</div>` +
      S.part(3, 'Welches Medium magst du am liebsten? Warum? Schreibe.') + writeLines(1);
  }
  return { html, meta: { medium: media.map((m) => m.id) }, extraPages: teacher('Medien in meinem Alltag', [
    { label: 'Lösung', text: keyLine(keys) + (lv === 3 ? ' Das Medientagebuch hat keine falsche Antwort.' : '') },
    { label: 'Das Wissen', text: 'Medien bringen uns Geschichten, Musik und Nachrichten. Manche hören wir (Hörspiel, Musik, Radio), manche lesen wir auf Papier (Buch, Brief, Zeitung, Kinderzeitschrift), manche haben einen Bildschirm (Fernseher, Tablet, Computer, Handy). Ein Hörspiel kann auch auf einem Tablet laufen: auf dem Blatt zählt das Bild, ein CD-Spieler.' },
    { label: 'So geht es', text: 'Legen Sie echte Medien auf einen Tisch und lassen Sie die Kinder sortieren. Sprechen Sie ohne Wertung über die Medienzeit zu Hause; wichtig ist, dass jedes Kind seine eigene Nutzung beschreiben kann.' },
  ]) };
};

/* ================================================================ G1-959 Was es in unserem Ort gibt */
MODES.ort = (lv, rng) => {
  const places = lv === 1 ? rng.shuffle(D.ORTE.slice()).slice(0, 6) : rng.shuffle(D.ORTE.slice());
  const ids = places.map((p) => p.id);
  const perm = crossPerm(rng, ids, ids);
  const rights = perm.map((i) => ({ text: places[i].tun, long: true, key: places[i].tun }));
  const key = places.map((_, i) => perm.indexOf(i));
  const big = lv === 1;
  let html = S.part(1, 'Was macht man dort? Verbinde.');
  if (lv === 3) {
    const lefts = places.map((p) => ({ f: p.f, text: p.f.de }));
    html = S.part(1, 'Was macht man dort? Verbinde. Kreuze an, was es in deinem Ort gibt.') +
      // the open tick "gibt es bei uns": one box at the left of every row (the row gap shrinks to make room for it)
      S.matchBoard({ lefts, rights, key, cardW: 250, rightW: 330, cardH: 50, figSize: 48, gap: 4, id: 'o' })
        .split(`<div style="display:flex;align-items:center;gap:${W - 250 - 330}px"><div data-c3-item=`).join(`<div style="display:flex;align-items:center;gap:${Math.floor((W - 250 - 330 - 26) / 2)}px">${openBox(26)}<div data-c3-item=`);
    html += S.part(2, 'Male deinen Lieblingsort in deinem Ort.') + draw(W, 116, 'Mein Lieblingsort');
  } else {
    html += S.matchBoard({ lefts: places.map((p) => ({ f: p.f, text: p.f.de })), rights, key, cardW: 270, rightW: 330, cardH: big ? 98 : 60, figSize: big ? 82 : 52, gap: big ? 12 : 6, id: 'o' });
  }
  const keys = places.map((p) => [p.f.de, p.tun]);
  return { html, meta: { ort: ids }, extraPages: teacher('Was es in unserem Ort gibt', [
    { label: 'Lösung', text: keyLine(keys) + (lv === 3 ? ' Die Kreuze für den eigenen Ort und das Bild haben keine falsche Antwort.' : '') },
    { label: 'So geht es', text: (lv === 1 ? 'Lesen Sie die Sätze auf Stufe 1 vor. ' : '') + 'Sprechen Sie über den Schulort: Welche dieser Orte gibt es bei uns, wo liegen sie, wer war schon dort? Ein Rundgang oder ein Ortsplan hilft. In einem Dorf gibt es nicht alles; die Kinder sagen, wohin man dafür fährt.' },
    { label: 'Sicherheit', text: 'Bei einem Rundgang: ein Erwachsener für je fünf Kinder, auf dem Gehweg bleiben, nur am Zebrastreifen oder an der Ampel über die Straße.' },
  ]) };
};

/* ================================================================ the factory */
function makeSuDe1bType({ id, slug, mode, exerciseType, i18n }) {
  if (!MODES[mode]) throw new Error('su-de-1b: unknown mode ' + mode);
  return {
    id, slug, gradeBand: 'G1', assetClass: 'icon-placement', exerciseType,
    themeAxis: { applicable: false },
    onlyLocales: ['de'],
    difficulty: { 1: {}, 2: {}, 3: {} },
    i18n,
    sbMode: mode,
    build({ difficulty: lv, locale }, ctx) {
      const L = String(locale || 'en').slice(0, 2);
      if (L !== 'de') throw new Error(`${id}: printed in German only (no ${locale} page; the type teaches a German Klasse-1 Sachunterricht lesson)`);
      const level = Number(lv) || 2;
      S.startPage(ctx.seedVariant || ctx.variant || 1);
      const out = MODES[mode](level, ctx.rng, ctx);
      out.html = fitPage(out.html);
      return {
        bodyHtml: `<style>${DK.CSS}${S.CSS}[data-dk^="c3-s1-b-"]>*{flex-shrink:0}</style><div class="dk-root" data-ws-content data-dk="c3-s1-b-${mode}" data-c3-level="${level}" style="justify-content:flex-start;gap:10px">${out.html}</div>`,
        meta: { mode, level, ...out.meta },
        ...(out.extraPages ? { extraPages: out.extraPages } : {}),
      };
    },
    levelSetWords(meta) { return Object.entries(meta).filter(([k]) => !['mode', 'level'].includes(k)).flatMap(([k, v]) => [].concat(v).map((x) => k + ':' + x)); },
    async verify(page) {
      return [].concat(await page.evaluate(DK.dkVerifyInPage), await page.evaluate(S.K.c3VerifyInPage), await page.evaluate(S.s1VerifyInPage));
    },
  };
}

module.exports = { makeSuDe1bType, MODES };
