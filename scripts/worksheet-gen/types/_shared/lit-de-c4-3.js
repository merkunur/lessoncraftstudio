/**
 * lit-de-c4-3.js — the Klasse-3 pages of Batch DE-LIT-C4 (2026-12-17): G3-433 … G3-443 and G3-260 … G3-269 (G3-436 is
 * the read-cover-write mode of lit-de-c4-k.js). Words, texts and facts: data/literacy/lit-de-c4-3.js. Every closed item
 * carries a calc the gate recomputes from the bank or from the page's own stamps (puzzle, tally, passage, plan).
 */
'use strict';
const KIT = require('./lit-de-c2-kit.js');
const ART2 = require('./lit-de-c2-art.js');
const ART = require('./lit-de-c4-art.js');
const X = require('./lit-de-c4-parts.js');
const D = require('../../data/literacy/lit-de-c4-3.js');

const { W, K, esc } = KIT;
const { take, sec, col, done, note, cardText, P } = X;
const RED = '#B5432F', INK = '#2E2A26', GREY = '#8A8276', TEAL = '#146B5E';
const vert = (rng, rows, kind = 'tick') => X.mc(rng, rows, { kind, vertical: true });
const rowMc = (rng, rows) => X.mc(rng, rows, { layout: 'row' });
// school-free days in the diary months (index into D.MONTHS, day): 3 October (Tag der Deutschen Einheit), 1 November (Allerheiligen)
const HOLIDAY = [[1, 3], [2, 1]];
/** five different tallies of a class survey; the class has at most 28 children */
function surveyCounts(rng) { for (let t = 0; t < 200; t++) { const c = take(rng, [2, 3, 4, 5, 6, 7, 8, 9], 5); if (c.reduce((a, b) => a + b, 0) <= 28) return c; } return [2, 3, 4, 5, 6]; }
const field = (label, counts, lw = 170) => X.openRow(label, counts, lw);
const sortCalc = (bank, q) => `sort:${bank}:${q}`;
// a bank with signal words (D.SIGNALS) keeps a row without its signal word on every page (sortRows plain)
const plainOf = (bank) => { const S = D.SIGNALS[bank]; return S ? (r) => S.cols.includes(r.c) && !S.re.test(r.q) : null; };
const sortOf = (rng, bank, cols, n, colW = 92, key = (r) => r[0], c = (r) => r[1]) => X.sortRows(rng, D[bank].map((r) => ({ q: key(r), c: c(r), calc: sortCalc(bank, key(r)) })), cols, n, { colW, plain: plainOf(bank) });
const tickBox = () => `<div style="width:72px;display:flex;justify-content:center">${K.L2A.tickBox(22)}</div>`;
function openTicks(labels, cols, lw = W - 32 - cols.length * 80) {
  const head = `<div style="display:flex;align-items:flex-end;gap:8px;min-height:30px"><div style="width:${lw}px"></div>${cols.map((c) => `<div style="width:72px;text-align:center;font-family:'Nunito',sans-serif;font-weight:800;font-size:13px;line-height:15px">${esc(c)}</div>`).join('')}</div>`;
  return KIT.cardAuto(head + labels.map((l) => `<div data-lc-open="1" style="display:flex;align-items:center;gap:8px;min-height:38px;border-top:1.5px solid #C8BFAE">${KIT.sent(l, lw)}${cols.map(tickBox).join('')}</div>`).join(''), 'padding:4px 14px;gap:0');
}
/** a vertical list of sentences where several are right (data-c3-multi) */
function multiLines(lines, rights, label) {
  const L = P.nextLab(), bits = lines.map((x, i) => (rights.includes(i) ? '1' : '0')).join('');
  P.pushKey(L, lines.filter((x, i) => rights.includes(i)).join(' · '));
  return `<div data-c3-item="${L}" data-c3-key="${bits}" data-c3-multi="1" data-lc-calc="${esc(label)}" style="display:flex;flex-direction:column;gap:6px;width:${W - 32}px">${lines.map((x, i) => K.opt(x, rights.includes(i), '', 22)).join('')}</div>`;
}
/** order cards whose right order is the bank order (strictly: each step needs the one before); key = rank */
function orderList(rng, steps, calcPrefix, { perRow = 1 } = {}) { return P.orderCards(rng, steps, { calcPrefix, perRow }); }
const chipRow = (html, opts, right, calc, qw = 300) => KIT.cardAuto(`<div style="display:flex;align-items:center;gap:12px">${html}<div style="margin-left:auto">${KIT.pick(opts, right, { kind: 'chip', gap: 8, calc })}</div></div>`, 'padding:6px 14px');

/* ================================================================ G3-433 preparing a talk */
function cueOpts(s) {
  // the right card pauses at the sentence ends; the wrong ones have the same pauses one word later or earlier
  const right = s.map((x) => `${x}.`).join(' / ');
  const toks = right.split(' '), at = toks.map((t, i) => (t === '/' ? i : -1)).filter((i) => i >= 0), words = toks.filter((t) => t !== '/');
  const shift = (d) => { const cut = new Set(at.map((i, j) => i - j + d)); return words.map((w, i) => (cut.has(i + 1) ? `${w} /` : w)).join(' '); };
  const w1 = shift(1), w2 = shift(-1);
  return [right, [w1, w2]];
}
function vortrag(lv, rng) {
  const o = [];
  if (lv !== 2) o.push(sec('Welches Präsentationsmittel passt? Kreise ein.', () => vert(rng, take(rng, D.MEDIA, lv === 1 ? 3 : 1).map((m) => [m[0], m[1], m[2], undefined, `media:${m[0]}`]), 'chip')));
  if (lv === 2) {
    o.push(sec('Was hilft beim Vortrag? Kreuze an.', () => sortOf(rng, 'HELPS', D.HELPS_COLS, 5, 96)));
    o.push(sec('Welche Vortragskarte hat die Pausenzeichen an der richtigen Stelle? Kreuze an.', () => vert(rng, take(rng, D.CUES, 2).map((c) => { const [r, w] = cueOpts(c); return [null, r, w, undefined, `cue:${c[0]}`]; }))));
    KIT.note('Pausenzeichen: Der Schrägstrich steht am Ende eines Satzes oder Sinnabschnitts, nie mitten in einer Wortgruppe.');
  }
  if (lv === 3) {
    o.push(sec('Die Atemübung vor dem Vortrag: Nummeriere die Schritte.', () => orderList(rng, D.BREATH, 'breath')));
    o.push(sec('Plane deinen Vortrag.', col([field('Thema und Mittel:', 'Plan: Ein Thema, das das Kind vorstellen will, und ein Mittel, das dazu passt (Plakat, Gegenstand, Karte, Tonaufnahme …).'), field('Drei Stichwörter:', 'Plan: Drei Stichwörter in der Reihenfolge des Vortrags.')], 6)));
  }
  if (lv === 1) o.push(KIT.fill('write', 'Begründe eine Wahl: Warum passt dieses Mittel?', 'Das freie Feld: Ein Satz mit „weil“, der sagt, was das Mittel den Zuhörern zeigt.', 70));
  else o.push(KIT.fill('write', 'Was nimmst du dir für deinen nächsten Vortrag vor?', 'Das freie Feld: Ein Vorsatz, der beim Vortrag hilft (anschauen, Pausen, Haltung, laut sprechen).', 70));
  return done(o, 'Einen Vortrag vorbereiten', 'Die Kinder wählen das passende Präsentationsmittel und begründen die Wahl, setzen Pausenzeichen an Sinngrenzen und bereiten sich mit Atem und Haltung auf das Sprechen vor der Klasse vor.', 'Üben Sie die Atemübung gemeinsam, bevor ein Kind vorträgt. Die Zuhörer geben danach eine Rückmeldung zu Blickkontakt, Pausen und Haltung.');
}

/* ================================================================ G3-434 comparing solutions and team feedback */
function solutions(rng) {
  const [s, nouns, non] = rng.pick(D.NOUNSENT);
  const miss = rng.pick(nouns), extra = rng.pick(non);
  const a = nouns.filter((n) => n !== miss), b = rng.shuffle(nouns.concat([extra]));
  const kids = take(rng, ['Ole', 'Pia', 'Can', 'Romy', 'Finn', 'Lara'], 2);
  const card = (k, list, tag) => KIT.cardAuto(`<div data-lc-sol${tag}="${esc(list.join(','))}" style="display:flex;gap:10px;align-items:center"><div style="width:110px;font-family:'Nunito',sans-serif;font-weight:900;font-size:15px">${esc(k)}:</div>${KIT.sent(list.join(', '), W - 170)}</div>`, 'padding:5px 14px');
  const html = note(`Aufgabe: Finde alle Nomen im Satz.<br><b>${esc(s)}</b>`) + `<div data-lc-nouns="${esc(nouns.join(','))}" style="display:flex;flex-direction:column;gap:5px;margin-top:6px">${card(kids[0], a, 'a')}${card(kids[1], b, 'b')}</div>`;
  const pa = KIT.place(rng, miss, take(rng, a, 2), rng.int(0, 2)), pb = KIT.place(rng, extra, take(rng, nouns, 2), rng.int(0, 2));
  return [sec('Zwei Kinder haben dieselbe Aufgabe gelöst. Vergleiche.', html), sec('Was fällt dir auf? Kreise ein.', () => col([
    chipRow(KIT.sent(`Welches Nomen fehlt bei ${kids[0]}?`, 260), pa.opts, pa.right, 'sol:miss'),
    chipRow(KIT.sent(`Welches Wort ist bei ${kids[1]} kein Nomen?`, 260), pb.opts, pb.right, 'sol:extra')], 6))];
}
function teamfeedback(lv, rng) {
  const o = [];
  if (lv === 1) o.push(...solutions(rng)); // L2 judges team feedback and fills the team sheet; L3 sorts more
  if (lv >= 2) o.push(sec('Welches Team-Feedback hilft? Kreuze an.', () => sortOf(rng, 'TEAMFB', D.TEAMFB_COLS, lv === 2 ? 4 : 3, 110)));
  if (lv === 2) { o.push(sec('Unser Feedbackbogen: Wie hat dein Team gearbeitet?', openTicks(D.TEAMSHEET, ['ja', 'noch nicht']))); KIT.note('Feedbackbogen: Jedes ehrliche Kreuz zählt.'); }
  if (lv === 3) o.push(sec('Lernweg, Lösung oder Zusammenarbeit? Kreuze an.', () => sortOf(rng, 'GROUPWORK', D.GROUPWORK_COLS, 6, 100)));
  o.push(KIT.fill('write', lv === 1 ? 'Was übernimmst du aus der anderen Lösung? Schreib es auf.' : lv === 2 ? 'Was macht dein Team beim nächsten Mal besser?' : 'Schreib deinem Team eine Rückmeldung: ein Lob und einen Tipp.', lv === 3 ? 'Das freie Feld: Ein Lob, das genau sagt, was gut war, und ein freundlicher Tipp für das nächste Mal.' : 'Das freie Feld: Ein Satz, der eine Sache aus dem Vergleich oder der Teamarbeit aufgreift.', 64));
  return done(o, 'Lösungen vergleichen, Feedback im Team', 'Die Kinder vergleichen zwei Lösungen derselben Aufgabe, erkennen, was fehlt und was nicht passt, unterscheiden Lernweg, Lösung und Zusammenarbeit und geben ihrem Team eine hilfreiche Rückmeldung.', 'Lassen Sie Gruppen ihre Lösungen nebeneinanderlegen und vergleichen, bevor die Lehrkraft auflöst. Der Feedbackbogen wird am Ende jeder Gruppenarbeit ausgefüllt.');
}

/* ================================================================ G3-435 learning talk, plan, diary */
function lernberatung(lv, rng) {
  const o = [];
  if (lv === 1) {
    const t = rng.pick(D.TALKS);
    o.push(sec(`Lies das Lerngespräch mit ${t.who}.`, note(t.lines.map((l) => esc(l).replace(/^([^:]+):/, '<b>$1:</b>')).join('<br>'))));
    const lines = rng.shuffle(t.tips.concat(take(rng, t.not, 2)));
    o.push(sec('Welche zwei Hinweise hat die Lehrkraft gegeben? Kreuze beide an.', () => KIT.cardAuto(multiLines(lines, lines.map((l, i) => (t.tips.includes(l) ? i : -1)).filter((i) => i >= 0), `tips:${t.who}`), 'padding:6px 14px')));
    o.push(sec('Mein nächster Lernschritt', col([field('Das übe ich:', 'Lernschritt: Ein Ziel, das das Kind selbst nennt.'), field('So übe ich:', 'Lernschritt: Ein Übeweg, der zum Ziel passt.')], 6)));
  }
  if (lv === 2) {
    o.push(sec('Was hilft bei jedem Ziel? Kreise ein.', () => vert(rng, take(rng, D.GOALMETH, 2).map((g) => [g[0], g[1], g[2], undefined, `gm:${g[0]}`]), 'chip')));
    o.push(sec('Mein Übeplan für diese Woche', openTicks(['Montag', 'Dienstag', 'Mittwoch', 'Donnerstag'], ['geübt', 'geschafft'])));
    KIT.note('Wochenplan: Das Kind kreuzt jeden Tag an, ob es geübt und ob es sein Tagesziel geschafft hat; jedes ehrliche Kreuz zählt.');
  }
  if (lv === 3) {
    const es = take(rng, D.DIARY, 4);
    const dates = []; while (dates.length < 4) { const d = [rng.int(0, 2), rng.int(1, 28)]; if (HOLIDAY.some((h) => h[0] === d[0] && h[1] === d[1])) continue; if (!dates.some((x) => x[0] === d[0] && x[1] === d[1])) dates.push(d); }
    const order = dates.map((d, i) => i).sort((a, b) => dates[a][0] - dates[b][0] || dates[a][1] - dates[b][1]);
    const steps = order.map((i) => `${dates[i][1]}. ${D.MONTHS[dates[i][0]]}: ${es[i]}`);
    o.push(sec('Lerntagebuch: Ordne die Einträge nach dem Datum für deine Präsentation.', () => orderList(rng, steps, 'diary')));
    KIT.note('Lerntagebuch: Die Einträge werden nach dem Datum geordnet, der früheste zuerst.');
  }
  o.push(KIT.fill('write', lv === 3 ? 'Schreib einen eigenen Eintrag für dein Lerntagebuch.' : 'Was nimmst du dir für diese Woche vor?', lv === 3 ? 'Das freie Feld: Datum und ein Satz, was das Kind gelernt oder geschafft hat.' : 'Das freie Feld: Ein Vorsatz mit Ziel und Übeweg.', 64));
  return done(o, 'Lernberatung, Übeplan und Lerntagebuch', 'Die Kinder nehmen Hinweise aus einem Lerngespräch auf, wählen zu einem Ziel Methode, Material oder Hilfe, planen ihre Übewoche und ordnen ihr Lerntagebuch, um ihren Lernweg vorzustellen.', 'Führen Sie kurze Lerngespräche mit einzelnen Kindern, während die anderen am Übeplan arbeiten. Das Lerntagebuch kann beim Elterngespräch vorgestellt werden.');
}

/* ================================================================ G3-437 thinking steps */
function perms(a) { return a.length <= 1 ? [a] : a.flatMap((x, i) => perms(a.slice(0, i).concat(a.slice(i + 1))).map((p) => [x, ...p])); }
const clueOk = (p, c) => (c[0] === 'has' ? p[c[1]] === c[2] : p[c[1]] !== c[2]);
function makePuzzle(rng, n) {
  for (let t = 0; t < 100; t++) {
    const sol = rng.shuffle([...Array(n).keys()]), all = perms([...Array(n).keys()]);
    const pool = rng.shuffle([...Array(n).keys()].flatMap((i) => [...Array(n).keys()].map((j) => [sol[i] === j ? 'has' : 'not', i, j])));
    const clues = []; let has = 0, left = all;
    for (const c of pool) {
      if (c[0] === 'has' && has >= 1) continue;
      const next = left.filter((p) => clueOk(p, c));
      if (next.length < left.length) { clues.push(c); left = next; if (c[0] === 'has') has++; }
      if (left.length === 1) break;
    }
    if (left.length === 1 && clues.length >= n) return { sol, clues };
  }
  throw new Error('no puzzle');
}
function puzzleBlock(rng, n, nq) {
  const kids = take(rng, D.PUZZLE_KIDS, n), pets = take(rng, D.PETS, n), pz = makePuzzle(rng, n);
  const text = pz.clues.map((c) => (c[0] === 'has' ? `${kids[c[1]]} hat ${pets[c[2]][1]}.` : `${kids[c[1]]} hat ${pets[c[2]][1]} nicht.`));
  const stamp = esc(JSON.stringify({ kids, pets: pets.map((p) => p[0]), clues: pz.clues }));
  const intro = `${kids.join(', ').replace(/, ([^,]*)$/, ' und $1')} haben je ein Haustier: ${pets.map((p) => p[0].replace(/^Hasen$/, 'Hase')).join(', ').replace(/, ([^,]*)$/, ' und $1')}.`;
  const qs = take(rng, [...Array(n).keys()], nq), pos = KIT.positions(rng, nq, 3);
  return [sec('Löse das Knobelrätsel.', `<div data-lc-puzzle="${stamp}">${note(`${esc(intro)}<br>${text.map((s, i) => `${i + 1}. ${esc(s)}`).join('<br>')}`)}</div>`),
    sec('Wer hat welches Tier? Kreise ein.', () => col(qs.map((j, qi) => { const owner = pz.sol.indexOf(j); const pl = KIT.place(rng, kids[owner], take(rng, kids.filter((k, i) => i !== owner), 2), pos[qi]); return chipRow(KIT.sent(`Wer hat ${pets[j][1]}?`, 220), pl.opts, pl.right, `puz:${pets[j][0]}`); }), 6))];
}
function denkschritte(lv, rng) {
  const o = [];
  if (lv === 1) o.push(sec('Beobachten, vermuten oder schließen? Kreuze an.', () => sortOf(rng, 'STEPS', D.STEPS_COLS, 6, 100)));
  if (lv >= 2) o.push(...puzzleBlock(rng, lv + 1, lv === 2 ? 2 : 3));
  if (lv === 2) o.push(sec('Ordne die Denkschritte zu. Kreuze an.', () => sortOf(rng, 'STEPS', D.STEPS_COLS, 3, 100)));
  KIT.note('Denkschritte: Beobachten heißt sagen, was man sieht; vermuten heißt, eine Erklärung annehmen, die noch nicht sicher ist; schließen heißt, aus sicheren Angaben etwas sicher folgern.');
  o.push(KIT.fill('write', lv === 1 ? 'Schreib eine eigene Beobachtung und eine Vermutung dazu.' : 'Schreib deine Denkschritte in drei Sätzen: Ich beobachte …, ich vermute …, also …', lv === 1 ? 'Das freie Feld: Ein Satz, was das Kind sieht, und ein Satz mit „vielleicht“ oder „ich glaube“.' : 'Das freie Feld: Drei Sätze, die zeigen, wie das Kind das Rätsel gelöst hat; der Schluss folgt aus den Hinweisen.', lv === 1 ? 70 : 100));
  return done(o, 'Denkschritte beschreiben', 'Die Kinder unterscheiden Beobachtung, Vermutung und Schluss, lösen ein Knobelrätsel aus Hinweisen und beschreiben ihre Denkschritte mit Satzbausteinen.', 'Lösen Sie ein Rätsel laut denkend an der Tafel vor: „Ich lese Hinweis 1 … Also kann … nicht … sein.“ Die Satzbausteine hängen sichtbar.');
}

/* ================================================================ G3-438 role biography and sound score */
function rolle(lv, rng) {
  const o = [];
  const b = rng.pick(D.BIOS);
  if (lv <= 2) {
    o.push(sec(`Lies die Rollenbiografie von ${b.name}.`, note(esc(b.text))));
    const fs = lv === 1 ? rng.shuffle(D.BIO_FIELDS.slice()) : take(rng, D.BIO_FIELDS, 2);
    o.push(sec(`Fülle den Steckbrief von ${b.name} aus.`, () => col(fs.map(([k, lab]) => X.boxRow(KIT.sent(lab, 220), b[k], `bio:${b.name}|${k}`, Math.min(W - 280, b[k].length * 10 + 30))), 6)));
    KIT.note('Steckbrief: Die Angaben stehen wörtlich in der Rollenbiografie; eine Antwort mit denselben Angaben in eigenen Worten zählt auch.');
  }
  if (lv >= 2) {
    const sc = rng.pick(D.SCENES), idx = take(rng, [0, 1, 2, 3], lv === 2 ? 3 : 4).sort();
    const sounds = sc.lines.map((l) => l[1]);
    o.push(sec(`Die Szene „${sc.t}“: Welches Geräusch passt zu jeder Zeile? Kreise ein.`, () => X.mc(rng, idx.map((i) => [`${i + 1}. ${sc.lines[i][0]}`, sc.lines[i][1], take(rng, sounds.filter((s) => s !== sc.lines[i][1]), 2), undefined, `score:${sc.t}|${i}`]), { kind: 'chip' })));
    KIT.note('Geräuschepartitur: Jede Zeile der Szene hat genau ein Geräusch, das zu dem passt, was in der Zeile geschieht.');
  }
  // level 3: the figure in one line (its role biography short), so the last question has a figure to compare with
  if (lv === 3) o.push(sec('Wie soll die Szene wirken? Womit macht ihr die Geräusche?', col([field('So soll sie wirken:', 'Wirkung: Ein Gefühl, das die Geräusche wecken sollen (gruselig, fröhlich, spannend …).'), field('Damit machen wir sie:', 'Geräuschemacher: Für jedes Geräusch ein Gegenstand oder Körperklang (Blech, Papier, Füße, Stimme …).')], 6)));
  o.push(lv === 1 ? KIT.fill('draw', `Male ${b.name}.`, 'Das freie Feld: Ein Bild der Figur, das zur Rollenbiografie passt.', 100)
    : KIT.fill('write', lv === 2 ? `Wie würdest du ${b.name} spielen? Schreib zwei Sätze.` : `${b.name} ist ${b.ein}, ${b.alter} alt, wohnt ${b.wohnt} und spricht ${b.stimme}. Was ist an ${b.name} anders als an dir? Schreib zwei Sätze.`, lv === 2 ? 'Das freie Feld: Zwei Sätze zu Stimme, Bewegung oder Eigenschaften der Figur.' : `Das freie Feld: Zwei Sätze, die ${b.name} (Alter, Wohnort, Stimme) mit dem Kind vergleichen.`, 70));
  return done(o, 'Rollenbiografie und Geräuschepartitur', 'Die Kinder erschließen aus einer Rollenbiografie den Steckbrief einer Theaterfigur und planen mit einer Geräuschepartitur, welche Geräusche eine Szene wirken lassen.', 'Lassen Sie jedes Kind in der Rolle der Figur zwei Sätze sprechen, ganz in ihrer Stimme. Die Geräusche probiert die Gruppe mit Alltagsgegenständen aus.');
}

/* ================================================================ G3-439 reading survey */
function umfrage(lv, rng) {
  const o = [];
  const gs = take(rng, D.GENRES, 5), counts = surveyCounts(rng);
  const rows = gs.map((g, i) => `<div data-lc-genre="${esc(g)}" style="display:flex;align-items:center;gap:12px;min-height:34px;border-top:${i ? '1.5px solid #C8BFAE' : '0'}"><div style="width:205px;font-family:'Nunito',sans-serif;font-weight:800;font-size:16px">${esc(g)}</div>${ART2.tally(counts[i])}</div>`).join('');
  o.push(sec('Unsere Klassenumfrage: Was liest du am liebsten? Jedes Kind hat einmal gewählt.', KIT.cardAuto(rows, 'padding:4px 14px;gap:0')));
  const max = gs[counts.indexOf(Math.max(...counts))];
  const qsHead = KIT.part('Werte die Umfrage aus.');
  const qs = [];
  const most = KIT.place(rng, max, take(rng, gs.filter((g) => g !== max), 2), rng.int(0, 2));
  qs.push(chipRow(KIT.sent('Was lesen die meisten Kinder am liebsten?', 200), most.opts, most.right, 'most'));
  const [a, b2] = take(rng, gs, 2), hi = counts[gs.indexOf(a)] > counts[gs.indexOf(b2)] ? a : b2, lo = hi === a ? b2 : a;
  if (lv === 1) take(rng, gs, 2).forEach((g) => qs.push(X.boxRow(KIT.sent(`Wie viele Kinder lesen am liebsten ${g}?`, W - 130), counts[gs.indexOf(g)], `cnt:${g}`)));
  if (lv >= 2) qs.push(X.boxRow(KIT.sent(`Wie viele Kinder mehr wählten ${hi} als ${lo}?`, W - 130), counts[gs.indexOf(hi)] - counts[gs.indexOf(lo)], `diff:${hi}|${lo}`));
  if (lv === 3) qs.push(X.boxRow(KIT.sent('Wie viele Kinder wurden gefragt?', W - 130), counts.reduce((s, x) => s + x, 0), 'sum'));
  o.push(qsHead + col(qs, 6));
  KIT.note('Strichliste: Ein Fünferbündel (vier Striche und ein Querstrich) zählt 5.');
  if (lv === 2) {
    const t = rng.pick(D.TIPS);
    o.push(sec(`Der Buchtipp von ${t.kid}`, () => note(`<b>„${esc(t.title)}“</b> – ${esc(t.why)}`) + '<div style="height:6px"></div>' +
      X.mc(rng, [[`Zu welcher Art Buch gehört ${/[sxzß]$/.test(t.kid) ? t.kid + '’' : t.kid + 's'} Tipp?`, t.genre, take(rng, D.GENRES.filter((g) => g !== t.genre), 2), undefined, `tipgenre:${t.kid}`]], { layout: 'row' })));
  }
  o.push(KIT.fill('write', lv === 3 ? 'Schreib einen Buchtipp: Titel, Art des Buches und warum es dir gefällt.' : 'Was liest du am liebsten? Schreib, warum.', lv === 3 ? 'Das freie Feld: Titel, die Art des Buches und ein Grund mit „weil“.' : 'Das freie Feld: Eine Art Buch und ein Grund.', 64));
  return done(o, 'Leseumfrage und Buchtipp', 'Die Kinder werten eine Klassenumfrage zu ihren Leseinteressen aus (Strichliste lesen, vergleichen, zusammenzählen) und geben einander Buchtipps.', 'Führen Sie die Umfrage in Ihrer Klasse selbst durch und lassen Sie die Kinder die Strichliste an der Tafel führen. Die Buchtipps kommen an eine Leseecke-Wand.');
}

/* ================================================================ G3-440 lengthening and double consonants */
const gapHtml = (s) => esc(s).replace('_', `<span style="display:inline-block;width:22px;border-bottom:2.5px solid ${INK};margin:0 1px"></span>`);
function letterItem(rng, it, kind, withWrite, withWhy) {
  const pl = KIT.place(rng, it[1], [it[2]], rng.int(0, 1));
  const left = `<div style="width:${withWrite ? 230 : 300}px">${K.wrap(gapHtml(it[0]), withWrite ? 230 : 300, 17, 23)}</div>`;
  const wr = withWrite ? `<div style="display:flex;align-items:center;gap:6px"><span style="font-family:'Nunito',sans-serif;font-size:13px;font-weight:800;color:${GREY}">verlängert:</span>${KIT.write(1, 150, null, 34)}</div>` : '';
  // the letter is lettered before its reason (a, then b), so the pick is made first
  const pick = KIT.pick(pl.opts, pl.right, { kind: 'chip', gap: 8, calc: `${kind}:${it[0]}` });
  let why = '';
  if (withWhy) { const r = kind === 'len' ? 'len' : it[3]; const opts = ['len', 'kurz', 'lang']; why = `<div style="margin-top:4px">${KIT.pick(opts.map((k) => D.REASONS[k]), opts.indexOf(r), { kind: 'chip', gap: 6, calc: `why:${it[0]}` })}</div>`; }
  return KIT.cardAuto(`<div style="display:flex;align-items:center;gap:10px">${left}${wr}<div style="margin-left:auto">${pick}</div></div>${why}`, 'padding:6px 14px');
}
function verlaengern(lv, rng) {
  const o = [];
  if (lv === 1) {
    o.push(sec('Verlängere das Wort und kreise den richtigen Buchstaben ein.', () => col(take(rng, D.LENGTHEN, 5).map((it) => letterItem(rng, it, 'len', true)), 6)));
    KIT.note('Verlängert: Jede Verlängerung zählt, in der man den Laut deutlich hört (Hunde, Hündchen; kälter).');
  }
  if (lv === 2) {
    o.push(sec('Verlängere und kreise ein.', () => col(take(rng, D.LENGTHEN, 3).map((it) => letterItem(rng, it, 'len', true)), 6)));
    KIT.note('Verlängert: Jede Verlängerung zählt, in der man den Laut deutlich hört.');
    o.push(sec('Doppelter Mitlaut oder nicht? Sprich das Wort und kreise ein.', () => col(take(rng, D.DOUBLE, 4).map((it) => letterItem(rng, it, 'dbl', false)), 6)));
  }
  if (lv === 3) {
    const items = rng.shuffle(take(rng, D.LENGTHEN, 2).map((x) => [x, 'len']).concat(take(rng, D.DOUBLE, 2).map((x) => [x, 'dbl'])));
    o.push(sec('Gemischt: Kreise den richtigen Buchstaben und die Begründung ein.', () => col(items.map(([it, k]) => letterItem(rng, it, k, false, true)), 6)));
  }
  KIT.note('Regel: Nach einem kurzen Vokal folgt meist ein doppelter Mitlaut (Sonne), nach einem langen ein einfacher (Hose). Am Wortende hilft Verlängern: Hund – Hunde.');
  o.push(KIT.fill('write', lv === 3 ? 'Schreib zwei eigene Wörter: eins zum Verlängern, eins mit doppeltem Mitlaut.' : 'Schreib drei Wörter mit d, g oder b am Ende und ihre Verlängerung.', 'Das freie Feld: Richtig geschriebene Wörter, zu denen die Verlängerung oder der kurze Vokal passt.', 56));
  return done(o, 'Verlängern und Doppelkonsonant', 'Die Kinder entscheiden die Schreibung am Wortende durch Verlängern (Hund – Hunde, kalt – kälter) und nach kurzem Vokal durch den doppelten Mitlaut, und sie begründen ihre Entscheidung.', 'Lassen Sie die Kinder bei jedem Wort laut verlängern oder die Vokallänge abhören (Hand auf den Bauch: kurz oder lang?).');
}

/* ================================================================ G3-441 compound nouns */
const firstBare = (c) => c[0].replace(/^(der|die|das) /, '');
function komposita(lv, rng) {
  const o = [];
  const plain = D.COMP.filter((c) => c[4] === ''), fug = D.COMP.filter((c) => c[4] !== '');
  const artItem = (c, withBox) => {
    const pos = rng.int(0, 2), arts = ['der', 'die', 'das'];
    const html = `<div style="width:${withBox ? 220 : 300}px">${KIT.sent(`${c[0]} + ${c[3]} ${c[2]}`, withBox ? 220 : 300)}</div>`;
    const box = withBox ? KIT.ans(c[5], { calc: `comp:${c[5]}`, w: 150 }) : `<div style="font-family:'Nunito',sans-serif;font-weight:800;font-size:17px">= ${esc(c[5])}</div>`;
    return KIT.cardAuto(`<div style="display:flex;align-items:center;gap:10px">${html}${box}<div style="margin-left:auto">${KIT.pick(arts, arts.indexOf(c[3]), { kind: 'chip', gap: 6, calc: `art:${c[5]}` })}</div></div>`, 'padding:6px 14px');
  };
  const fugeItem = (c) => {
    const r = c[4] || '—', pl = KIT.place(rng, r, take(rng, D.FUGEN.filter((f) => f !== r), 2), rng.int(0, 2));
    return chipRow(KIT.sent(`${firstBare(c)} + ${c[2]} = ${firstBare(c)} _ ${c[2].toLowerCase()}`, 300), pl.opts, pl.right, `fuge:${c[5]}`);
  };
  if (lv === 1) o.push(sec('Schreib das zusammengesetzte Nomen und kreise den Artikel ein.', () => col(take(rng, plain, 5).map((c) => artItem(c, true)), 6)));
  if (lv >= 2) {
    const mixed = take(rng, fug, 3).concat(take(rng, plain.filter((c) => c[1] === 'Nomen'), lv === 2 ? 1 : 0));
    o.push(sec('Welches Fugenelement passt? Kreise ein (— heißt: keins).', () => col(rng.shuffle(mixed).map(fugeItem), 6)));
  }
  if (lv === 2) {
    // the classes of the three words drawn at random (never all three the same), so no answer pattern repeats
    let cls; do cls = [0, 1, 2].map(() => rng.pick(['Nomen', 'Verb', 'Adjektiv'])); while (new Set(cls).size === 1);
    const pools = {}; const cs = cls.map((k) => { pools[k] = pools[k] || rng.shuffle(plain.filter((c) => c[1] === k)); return pools[k].shift(); });
    o.push(sec('Welche Wortart ist das Bestimmungswort? Kreise ein.', () => col(rng.shuffle(cs).map((c) => chipRow(KIT.sent(`${c[5]}: kommt von „${firstBare(c)}“`, 280), ['Nomen', 'Verb', 'Adjektiv'], ['Nomen', 'Verb', 'Adjektiv'].indexOf(c[1]), `cls:${c[5]}`)), 6)));
  }
  if (lv === 3) o.push(sec('Welcher Artikel passt? Das Grundwort bestimmt ihn. Kreise ein.', () => { // each article drawn as often as the others (the bank holds more der-words)
    const pools = {}; const cs = [0, 1, 2].map(() => rng.pick(['der', 'die', 'das'])).map((ar) => { pools[ar] = pools[ar] || rng.shuffle(D.COMP.filter((c) => c[3] === ar)); return pools[ar].shift(); });
    return col(cs.map((c) => artItem(c, false)), 6); }));
  KIT.note('Zusammengesetzte Nomen: Das Grundwort steht hinten und bestimmt den Artikel (das Haus + die Tür = die Haustür); manchmal steht dazwischen ein Fugenelement (Geburtstag-s-kuchen).');
  o.push(KIT.fill('write', 'Bilde drei eigene zusammengesetzte Nomen mit Artikel.', 'Das freie Feld: Drei zusammengesetzte Nomen mit dem Artikel des Grundworts, groß geschrieben.', 56));
  return done(o, 'Zusammengesetzte Nomen', 'Die Kinder bilden zusammengesetzte Nomen aus Bestimmungswort und Grundwort, leiten den Artikel vom Grundwort ab, bestimmen die Wortart des Bestimmungsworts und setzen Fugenelemente.', 'Legen Sie Wortkarten aus, die die Kinder zu neuen Nomen zusammenschieben. Lustige Zusammensetzungen (Hundehaus, Hausschuh, Schuhhund) zeigen, dass das Grundwort sagt, was es ist.');
}

/* ================================================================ G3-442 umbrella terms */
function supItem(rng, g, pos) {
  const ms = take(rng, g[1], 4), pl = KIT.place(rng, g[0], take(rng, D.SUPERS.filter((s) => s[0] !== g[0]).map((s) => s[0]), 2), pos);
  return chipRow(KIT.sent(ms.join(', '), 260), pl.opts, pl.right, `sup:${ms.join(',')}`);
}
function oddItem(rng, g, pos, near = false) {
  const ms = take(rng, g[1], 3), other = near && D.NEAR[g[0]] ? D.SUPERS.find((s) => s[0] === D.NEAR[g[0]]) : rng.pick(D.SUPERS.filter((s) => s[0] !== g[0])), odd = rng.pick(other[1]);
  const pl = KIT.place(rng, odd, ms, pos);
  return KIT.cardAuto(KIT.pick(pl.opts, pl.right, { kind: 'chip', gap: 12, calc: `odd:${pl.opts.join(',')}` }), 'padding:6px 14px');
}
function oberbegriffe(lv, rng) {
  const o = [];
  const gs = take(rng, D.SUPERS, 6);
  const ns = lv === 1 ? 5 : lv === 2 ? 2 : 2, no = lv === 1 ? 0 : lv === 2 ? 4 : 2;
  const ps = KIT.positions(rng, ns, 3), po = KIT.positions(rng, no || 1, 4);
  o.push(sec('Welcher Oberbegriff passt? Kreise ein.', () => col(gs.slice(0, ns).map((g, i) => supItem(rng, g, ps[i])), 6)));
  if (no) o.push(sec('Welches Wort gehört nicht dazu? Kreise es ein.', () => col((lv >= 2 ? take(rng, D.SUPERS.filter((s) => D.NEAR[s[0]]), no) : gs.slice(0, no)).map((g, i) => oddItem(rng, g, po[i], lv >= 2)), 6)));
  KIT.note('Oberbegriff: ein Wort, zu dem alle Wörter der Gruppe gehören (Apfel, Birne, Kirsche → Obst).');
  const last = gs[5][0];
  o.push(KIT.fill('write', lv === 3 ? `Schreib vier Unterbegriffe zum Oberbegriff „${last}“.` : 'Schreib einen Oberbegriff und drei Wörter, die dazugehören.', lv === 3 ? `Das freie Feld: Vier Wörter, die zu „${last}“ gehören.` : 'Das freie Feld: Ein Oberbegriff und drei passende Unterbegriffe.', 56));
  return done(o, 'Oberbegriffe und Unterbegriffe', 'Die Kinder finden zu Wortgruppen den Oberbegriff, erkennen das Wort, das nicht dazugehört, und schreiben selbst Unterbegriffe zu einem Oberbegriff.', 'Spielen Sie „Ich packe meinen Koffer“ mit Oberbegriffen: Ich packe Obst ein – einen Apfel, eine Birne … Wer ein Wort aus einer anderen Gruppe nennt, scheidet aus.');
}

/* ================================================================ G3-443 sentence types and effect */
function satzarten(lv, rng) {
  const o = [];
  const typeRows = (n) => () => X.sortRows(rng, D.STYPES.map((s) => ({ q: s[0] + s[2], c: s[1], calc: sortCalc('STYPES', s[0]) })), D.STYPE_COLS, n, { colW: 96 });
  o.push(sec('Welche Satzart ist das? Kreuze an.', typeRows(lv === 1 ? 6 : lv === 2 ? 3 : 4)));
  if (lv === 2) {
    const ss = take(rng, D.STYPES.filter((s) => s[1] < 3), 4), marks = ['.', '?', '!'];
    o.push(sec('Welches Satzzeichen fehlt? Kreise ein.', () => col(ss.map((s) => chipRow(KIT.sent(`${s[0]} …`, 330), marks, marks.indexOf(s[2]), `punct:${s[0]}`)), 6)));
  }
  if (lv === 3) o.push(sec('Wie wirkt der Satz? Kreuze an.', () => vert(rng, take(rng, D.STYPES, 2).map((s) => [`„${s[0]}${s[2]}“`, D.EFFECT[s[1]], take(rng, D.EFFECT.filter((e, i) => i !== s[1]), 2), undefined, `eff:${s[0]}`]))));
  KIT.note('Satzarten: Aussagesatz mit Punkt, Fragesatz mit Fragezeichen, Ausrufesatz (starkes Gefühl) und Aufforderungssatz (das Verb steht vorn) mit Ausrufezeichen.');
  o.push(KIT.fill('write', lv === 3 ? 'Schreib eine Aufforderung und eine Frage an deine Klasse.' : 'Schreib zu einem Bild aus deinem Leben eine Aussage und eine Frage.', lv === 3 ? 'Das freie Feld: Ein Aufforderungssatz mit dem Verb vorn und Ausrufezeichen und ein Fragesatz mit Fragezeichen.' : 'Das freie Feld: Ein Aussagesatz mit Punkt und ein Fragesatz mit Fragezeichen.', 70));
  return done(o, 'Satzarten und ihre Wirkung', 'Die Kinder erkennen Aussage-, Frage-, Ausrufe- und Aufforderungssätze, setzen das passende Satzzeichen und beschreiben, wie ein Satz wirkt.', 'Lesen Sie Sätze mit passender Stimme vor (fragend, aufgeregt, bestimmend). Die Kinder zeigen mit Karten, welches Satzzeichen sie hören.');
}

/* ================================================================ G3-260 nonsense words */
function parseQ(s) { const tags = []; const plain = s.replace(/\{([NVA]):([^}]+)\}/g, (a, t, w) => { tags.push([w, t]); return w; }); return { plain, tags }; }
function quatsch(lv, rng) {
  const o = [];
  const qs = take(rng, D.QUATSCH, lv === 1 ? 1 : 2).map(parseQ);
  const wcs = ['Nomen', 'Verb', 'Adjektiv'], signs = ['Artikel davor', 'Personalform', 'Vergleichsform'];
  // level 2 asks four words: every word class at least once (so every copy asks a Nomen and its mark «Artikel davor»),
  // the fourth class at random, never two of one class in one sentence
  let plan2; do { plan2 = rng.shuffle(['N', 'V', 'A', rng.pick(['N', 'V', 'A'])]); } while (plan2[0] === plan2[1] || plan2[2] === plan2[3]);
  qs.forEach((q, qi) => {
    o.push(sec(qi === 0 ? 'Lies den Quatschsatz. Welche Wortart hat jedes markierte Wort?' : 'Noch ein Quatschsatz', note(`<b>${esc(q.plain)}</b>`)));
    // levels 2 and 3: each item's word class drawn first, then a word of it, so every class is asked as often
    const tags = lv === 1 ? q.tags : (() => { const left = q.tags.slice(), out = []; while (out.length < (lv === 2 ? 2 : 3) && left.length) { const want = lv === 2 ? plan2[qi * 2 + out.length] : null; const k = want && left.some((x) => x[1] === want) ? want : rng.pick([...new Set(left.map((x) => x[1]))]); const c = left.filter((x) => x[1] === k); const t = rng.pick(c); out.push(t); left.splice(left.indexOf(t), 1); } return rng.shuffle(out); })();
    o.push(col(tags.map(([w, t]) => KIT.cardAuto(`<div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap"><div style="width:130px;font-family:'Nunito',sans-serif;font-weight:900;font-size:17px;color:${TEAL}">${esc(w)}</div>${KIT.pick(wcs, wcs.indexOf(D.WCLASS[t]), { kind: 'chip', gap: 6, calc: `wc:${w}` })}${lv === 2 ? `<div style="margin-left:auto">${KIT.pick(signs, signs.indexOf(D.SIGN[t]), { kind: 'chip', gap: 6, calc: `sign:${w}` })}</div>` : ''}</div>`, 'padding:6px 14px')), 6));
  });
  KIT.note('Merkmale: Ein Nomen hat einen Artikel davor (und wird großgeschrieben), ein Verb hat eine Personalform (er flumpt, wir gnurzen), ein Adjektiv hat eine Vergleichsform (schlinker, am glumpsten).');
  o.push(KIT.fill('write', 'Erfinde einen eigenen Quatschsatz mit einem Nomen, einem Verb und einem Adjektiv.', 'Das freie Feld: Ein Satz, in dem das erfundene Nomen einen Artikel hat, das erfundene Verb eine Personalform und das erfundene Adjektiv eine Vergleichsform.', lv === 3 ? 80 : 60));
  return done(o, 'Quatschwörter und Wortarten', 'Die Kinder bestimmen die Wortart erfundener Wörter an ihren Merkmalen: Artikel davor (Nomen), Personalform (Verb) und Vergleichsform (Adjektiv).', 'Lesen Sie die Quatschsätze mit ernster Stimme vor; die Kinder merken, dass man die Wortart auch ohne Bedeutung erkennt. Danach erfinden sie eigene Quatschsätze.');
}

/* ================================================================ G3-261 time levels */
function zeitstufen(lv, rng) {
  const o = [];
  const vf = (n) => () => rowMc(rng, take(rng, D.VFORMS, n).map((v) => [v[0].replace('___', '_____'), v[1], v[2], undefined, `vf:${v[0]}`]));
  o.push(sec('Welche Verbform passt zur Zeitangabe? Kreise ein.', vf(lv === 1 ? 5 : 3)));
  if (lv === 2) {
    // the time words mixed among the others (never three in a row, never all at one end)
    const words = X.mixNoBlock(rng, take(rng, D.TIMEW, 4).map((t) => t[0]).concat(take(rng, D.OTHERW, 3)), (w) => D.TIMEW.some((t) => t[0] === w));
    o.push(sec('Welche Wörter sagen, wann etwas passiert? Kreuze alle an.', () => KIT.cardAuto(X.multiWords(words, words.map((w, i) => (D.TIMEW.some((t) => t[0] === w) ? i : -1)).filter((i) => i >= 0), 'timew'), 'padding:6px 14px')));
  }
  if (lv >= 2) o.push(sec('Vergangenheit, Gegenwart oder Zukunft? Kreuze an.', () => sortOf(rng, 'TIMEW', D.TIME_COLS, lv === 2 ? 3 : 6, 104)));
  KIT.note('Zeitstufen: Zeitangaben wie gestern und früher zeigen die Vergangenheit, jetzt und im Moment die Gegenwart, morgen und übermorgen die Zukunft; das Verb passt seine Form an.');
  o.push(KIT.fill('write', 'Schreib zwei Sätze: einen über gestern, einen über jetzt.', 'Das freie Feld: Ein Satz mit „gestern“ und einem Verb in der Vergangenheit, ein Satz mit „jetzt“ und einem Verb in der Gegenwart.', 70));
  return done(o, 'Zeitstufen', 'Die Kinder ordnen Zeitangaben der Vergangenheit, Gegenwart oder Zukunft zu und setzen das Verb in die Form, die zur Zeitangabe passt.', 'Legen Sie einen Zeitstrahl mit gestern – jetzt – morgen auf den Boden. Die Kinder stellen sich mit Satzkarten an die passende Stelle.');
}

/* ================================================================ G3-262 dialect, colloquial, standard */
function varietaeten(lv, rng) {
  const o = [];
  const varRows = (n) => () => {
    const rows = D.VARIETY.flatMap((t) => t.map((w, c) => ({ q: w, c, calc: `var:${w}` })));
    return X.sortRows(rng, rows, D.VAR_COLS, n, { colW: 110 });
  };
  o.push(sec('Dialekt, Umgangssprache oder Standardsprache? Kreuze an.', varRows(lv === 1 ? 6 : 3)));
  if (lv >= 2) o.push(sec('Was heißt das sächsische Wort in der Standardsprache? Kreise ein.', () => rowMc(rng, take(rng, D.DIALECT, lv === 2 ? 4 : 2).map((d) => [`„${d[0]}“ heißt …`, d[1], d[2], undefined, `dia:${d[0]}`]))));
  if (lv === 3) o.push(sec('Wo ist Standardsprache wichtig? Kreuze an.', () => sortOf(rng, 'PLACES', D.PLACE_COLS, 4, 120)));
  KIT.note('Sprachformen: Dialekt spricht man in einer Gegend (hier Sächsisch), Umgangssprache locker im Alltag, Standardsprache überall verständlich, zum Beispiel im Unterricht, im Radio und in Briefen.');
  o.push(KIT.fill('write', 'Welche Wörter sagt man in deiner Familie oder deiner Gegend anders? Schreib zwei auf.', 'Das freie Feld: Zwei Wörter aus Dialekt, Umgangssprache oder einer anderen Sprache und das Wort der Standardsprache dazu.', 60));
  return done(o, 'Dialekt, Umgangssprache, Standardsprache', 'Die Kinder unterscheiden sächsischen Dialekt, Umgangssprache und Standardsprache für dieselbe Sache, übersetzen Dialektwörter und sagen, wann Standardsprache wichtig ist.', 'Fragen Sie nach Wörtern aus den Familien der Kinder, auch aus anderen Sprachen. Jede Sprachform ist wertvoll; die Standardsprache verbindet alle.');
}

/* ================================================================ G3-263 misunderstandings */
function missverst(lv, rng) {
  const o = [];
  const ms = take(rng, D.MISS, lv === 1 ? 3 : 2);
  o.push(sec(lv === 3 ? 'Lies die Szenen. Wie klärst du das Missverständnis? Kreuze an.' : 'Lies die Szenen. Was ist wirklich gemeint? Kreuze an.', () => col(ms.map((m) => note(esc(m.s)) + (lv <= 2 ? vert(rng, [[null, m.meant, m.w, undefined, `meant:${m.s}`]]) : '') + (lv >= 2 ? vert(rng, [['Welche Frage klärt das Missverständnis?', m.clar, lv === 2 ? take(rng, m.cw, 1) : m.cw, undefined, `clar:${m.s}`]]) : '')), 10)));
  KIT.note('Missverständnisse: Worte, Tonfall und Gesicht zusammen zeigen, was gemeint ist. Eine freundliche, genaue Nachfrage klärt es.');
  o.push(KIT.fill('write', lv === 3 ? 'Wie klären die Kinder das Missverständnis? Schreib zwei Sätze.' : 'Erzähl von einem Missverständnis, das du erlebt hast. Schreib einen Satz.', lv === 3 ? 'Das freie Feld: Zwei Sätze mit einer freundlichen Nachfrage und einer klärenden Antwort.' : 'Das freie Feld: Ein Satz über ein eigenes Missverständnis.', 64));
  return done(o, 'Missverständnisse klären', 'Die Kinder erkennen, wenn Tonfall und Mimik etwas anderes zeigen als die Worte allein, benennen, was gemeint ist, und klären es mit einer freundlichen Nachfrage.', 'Spielen Sie die Szenen mit verschiedenem Tonfall vor. Die Kinder raten, was gemeint ist, und üben die klärende Frage.');
}

/* ================================================================ G3-264 children's search engine */
function hitsBlock(rng, s, withInfo) {
  const hits = rng.shuffle(s.hits.map((h) => ({ kind: h.kind, ad: h.kind === 'ad', site: h.site, t: h.t, s: h.s })));
  const ri = hits.findIndex((h) => h.kind === 'right'), letters = ['A', 'B', 'C'];
  const out = [sec(`Deine Frage: ${s.q} Welcher Treffer beantwortet sie?`, () => KIT.cardAuto(ART2.hitList(hits, W - 28), 'padding:4px 6px') + '<div style="height:6px"></div>' + chipRow(KIT.sent('Der passende Treffer ist:', 260), letters, ri, `hit:${s.q}`))];
  if (withInfo) out.push(sec('Welche Information schreibst du auf dein Plakat? Kreuze an.', () => vert(rng, [[null, s.info[0], s.info[1], undefined, `info:${s.q}`]])));
  return out;
}
function suche(lv, rng) {
  const o = [];
  const ss = take(rng, D.SEARCH, 3);
  if (lv <= 2) o.push(sec('Welche Suchwörter sind am besten? Kreise ein.', () => vert(rng, ss.slice(0, lv === 1 ? 3 : 1).map((s) => [s.q, s.words[0], s.words[1], undefined, `words:${s.q}`]), 'chip')));
  if (lv >= 2) o.push(...hitsBlock(rng, ss[2], lv === 3));
  KIT.note('Suchen: Wenige genaue Suchwörter finden am besten. „Anzeige“ heißt Werbung; sie beantwortet die Frage nicht.');
  o.push(lv === 3 ? sec('Notiere die Information für das Plakat.', col([field('Meine Notiz:', 'Notiz: Die Information in Stichwörtern, nicht abgeschrieben.'), field('Gefunden bei:', 'Quelle: Der Name der Seite des passenden Treffers.')], 6))
    : KIT.fill('write', 'Schreib eine eigene Frage und deine Suchwörter dazu.', 'Das freie Feld: Eine Frage und zwei, drei genaue Suchwörter dazu.', 60));
  return done(o, 'Mit der Kindersuchmaschine suchen', 'Die Kinder wählen genaue Suchwörter, erkennen in einer Trefferliste den passenden Treffer (nicht Werbung, nicht ein anderes Thema) und notieren die Information für ein Plakat.', 'Zeigen Sie eine Kindersuchmaschine wie fragFINN, Blinde Kuh oder Helles Köpfchen am Whiteboard. Vergleichen Sie die Treffer bei einem ganzen Satz und bei zwei genauen Suchwörtern.');
}

/* ================================================================ G3-265 a request to the head teacher */
function bittbrief(lv, rng) {
  const o = [];
  const a = rng.pick(D.ASKS);
  const greetQ = () => vert(rng, [['Welche Anrede passt zur Schulleiterin?', D.GREET[0], D.GREET[1], undefined, 'greet']], 'chip');
  if (lv === 1) {
    const parts = [D.LETTER[0], D.LETTER[1], `${D.LETTER[2]}${a[0]}, ${a[1]}`, D.LETTER[3], D.LETTER[4]];
    o.push(sec('Bring die Teile des Briefes in die richtige Reihenfolge.', () => orderList(rng, parts, 'letter')));
    o.push(sec('Kreise ein.', greetQ));
  }
  if (lv === 2) {
    const as = take(rng, D.ASKS, 2);
    o.push(sec('Welche Begründung passt zur Bitte? Kreuze an.', () => vert(rng, as.map((x) => [`Wir bitten Sie um ${x[0]}, …`, x[1], x[2], undefined, `reason:${x[0]}`]))));
    o.push(sec('Kreise ein.', () => vert(rng, [['Welcher Gruß passt an das Ende?', D.BYE[0], D.BYE[1], undefined, 'bye']], 'chip')));
  }
  if (lv === 3) o.push(sec('Kreise ein.', greetQ));
  KIT.note('Brief: Ort und Datum, Anrede mit Komma, Bitte mit Begründung, Gruß, Unterschrift. An die Schulleitung schreibt man höflich: „Sehr geehrte …“ und „Mit freundlichen Grüßen“.');
  o.push(KIT.fill('write', lv === 3 ? 'Schreib selbst einen Brief mit einer Bitte an die Schulleitung.' : 'Schreib eine eigene Bitte mit einer Begründung.', lv === 3 ? 'Das freie Feld: Ort und Datum, höfliche Anrede, eine Bitte mit Begründung („weil …“), Gruß und Name.' : 'Das freie Feld: Ein Satz mit einer Bitte und einer Begründung mit „weil“.', lv === 3 ? 260 : 70));
  return done(o, 'Ein Bittbrief an die Schulleitung', 'Die Kinder lernen den Aufbau eines Briefes mit Bitte und Begründung, wählen die höfliche Anrede und den passenden Gruß und schreiben selbst eine begründete Bitte an die Schulleitung.', 'Sammeln Sie echte Wünsche der Klasse. Der beste Brief wird wirklich abgegeben, und die Antwort der Schulleitung wird vorgelesen.');
}

/* ================================================================ G3-266 a fable as a comic */
function panelHtml(f, p, w) {
  const figs = p[0].map((k) => KIT.fig(f.who[k] ? f.who[k][0] : D.FABLE_PROPS[k], k === 'cheese' || k === 'sun' || k === 'snow' ? 40 : 58)).join('');
  return `<div style="width:${w - 56}px;display:flex;flex-direction:column;gap:4px"><div style="border:2px solid ${INK};border-radius:14px;padding:2px 8px;font-family:'Nunito',sans-serif;font-weight:700;font-size:14px;line-height:18px;background:#FFF">„${esc(p[2])}“</div><div style="display:flex;align-items:flex-end;justify-content:center;gap:10px">${figs}</div></div>`;
}
function comic(lv, rng) {
  const o = [];
  const f = rng.pick(D.FABLES), names = Object.values(f.who).map((x) => x[1]);
  o.push(sec(`Lies die Fabel „${f.t}“.`, note(esc(f.text))));
  if (lv <= 2) {
    const perm = KIT.mix(rng, 4), pw = Math.floor((W - 10) / 2);
    const cardsHead = KIT.part('Nummeriere die vier Comicbilder.');
    const cards = perm.map((k) => { const L = P.nextLab(); P.pushKey(L, k + 1); return `<div class="l2-card" data-dk-box style="width:${pw}px;box-sizing:border-box;padding:6px 8px;display:flex;align-items:flex-start;gap:8px"><div data-c3-item="${L}" data-c3-key="${k + 1}" data-lc-calc="panel:${esc(f.t)}|${k}" style="display:inline-flex;flex-shrink:0"><div class="lc-ans" data-dk-box data-lc-box="1" style="width:38px;height:34px"></div></div>${panelHtml(f, f.panels[k], pw)}</div>`; });
    o.push(cardsHead + (`<div style="display:flex;flex-wrap:wrap;gap:8px 10px;width:${W}px">${cards.join('')}</div>`));
  }
  // the bubbles asked: one of each speaker (so neither animal is the answer more often)
  const bySp = [...new Set(f.panels.map((p) => p[1]))].map((sp) => rng.shuffle(f.panels.map((p, i) => i).filter((i) => f.panels[i][1] === sp)));
  const ks = rng.shuffle(bySp.map((a) => a[0])), pos = KIT.positions(rng, ks.length, 2);
  if (lv !== 2) o.push(sec('Wer sagt das? Kreise ein.', () => col(ks.map((k, i) => { const sp = f.who[f.panels[k][1]][1], pl = KIT.place(rng, sp, names.filter((n) => n !== sp), pos[i]); return chipRow(KIT.sent(`„${f.panels[k][2]}“`, 330), pl.opts, pl.right, `say:${f.t}|${k}`); }), 6)));
  if (lv === 2) o.push(sec('Was zeigt der Comic anders als der Text? Kreuze an.', () => vert(rng, [[null, D.COMIC_DIFF[0], D.COMIC_DIFF[1], undefined, 'diff']])));
  if (lv === 3) { o.push(sec('Zeichne die Fabel als Comic mit vier Bildern und Sprechblasen.', ART2.panels(4, W, 170))); KIT.note('Comic: Vier Bilder in der Reihenfolge der Fabel, jedes mit einer Sprechblase, in der steht, was die Figur sagt.'); }
  o.push(KIT.fill('write', 'Was ist die Lehre der Fabel? Schreib einen Satz.', f.t.includes('Rabe') ? 'Das freie Feld: Ein Satz wie „Glaub nicht jedem, der dir schmeichelt.“' : 'Das freie Feld: Ein Satz wie „Wer vorsorgt, hat in der Not genug.“', 56));
  return done(o, 'Eine Fabel als Comic', 'Die Kinder lesen eine Fabel, bringen ihre Comicbilder in die Reihenfolge, ordnen die Sprechblasen den Figuren zu, vergleichen Comic und Text und erzählen die Fabel selbst als Comic.', 'Zeigen Sie einen kurzen Comic und besprechen Sie Bild, Sprechblase und Denkblase. Die fertigen Comics der Kinder werden ausgestellt.');
}

/* ================================================================ G3-267 reading speed */
function passage(rng, kid) {
  const words = rng.pick(D.PASSAGES).split(' ');
  // a minute of reading in Klasse 3: 70-100 words (the text is longer, so the stroke falls inside it)
  const n = rng.int(70, Math.min(100, words.length - 4)), e = rng.int(1, 3);
  const errs = new Set(take(rng, [...Array(n - 2).keys()].map((i) => i + 1), e));
  const lines = []; let cur = [];
  words.forEach((w, i) => { cur.push(i); if (cur.map((j) => words[j]).join(' ').length > 60) { lines.push(cur); cur = []; } });
  if (cur.length) lines.push(cur);
  const html = lines.map((l) => `<div style="display:flex;align-items:baseline;gap:8px"><div style="width:${W - 100}px;font-family:'Nunito',sans-serif;font-weight:600;font-size:15px;line-height:22px">${l.map((i) => `<span data-lc-w="${i + 1}"${errs.has(i) ? ` data-lc-err="1" style="text-decoration:underline wavy ${RED};text-decoration-thickness:2px"` : ''}>${esc(words[i])}</span>${i === n - 1 ? `<span data-lc-stop="${n}" style="color:${RED};font-weight:900;font-size:20px"> ‖</span>` : ''}`).join(' ')}</div><div style="width:40px;text-align:right;font-family:'Nunito',sans-serif;font-weight:800;font-size:13px;color:${GREY}">${l[l.length - 1] + 1}</div></div>`).join('');
  return { html: KIT.cardAuto(html, 'padding:6px 14px'), n, e };
}
function lesetempo(lv, rng) {
  const o = [];
  const kid = rng.pick(D.PASS_KIDS);
  if (lv <= 2) {
    const p = passage(rng, kid);
    o.push(sec(`${kid} hat eine Minute lang vorgelesen. Der rote Strich zeigt, wie weit. Rot unterstrichen sind die Fehler.`, p.html));
    const qsHead = KIT.part('Zähle und rechne.');
    const qs = [X.boxRow(KIT.sent(`Wie viele Wörter hat ${kid} in einer Minute gelesen?`, W - 130), p.n, 'wpm')];
    qs.push(X.boxRow(KIT.sent(`Wie viele Fehler hat ${kid} gemacht?`, W - 130), p.e, 'errs'));
    if (lv === 2) {
      const right = p.n - p.e, m = right - rng.int(3, 9);
      qs.push(X.boxRow(KIT.sent(`Wie viele Wörter hat ${kid} richtig gelesen?`, W - 130), right, 'right'));
      qs.push(X.boxRow(KIT.sent(`Letzte Woche las ${kid} ${m} Wörter richtig. Wie viele mehr sind es heute?`, W - 130), right - m, `more:${m}`));
    }
    o.push(qsHead + col(qs, 6));
    KIT.note('Zählen: Die Zahl am Zeilenende sagt, wie viele Wörter bis dahin im Text stehen; ab dort zählt man bis zum roten Strich weiter.');
  }
  if (lv === 3) {
    let v; do { v = Array.from({ length: 4 }, () => rng.int(6, 10) * 10 + rng.int(0, 9)); } while (new Set(v).size < 4 || v[3] <= v[0] || v.indexOf(Math.max(...v)) === 3 && rng.int(0, 1));
    const best = v.indexOf(Math.max(...v)), wk = take(rng, [1, 2, 3], 1)[0];
    o.push(sec(`${X.gen(kid)} Lesepass: Wörter pro Minute in vier Wochen`, KIT.cardAuto(`<div style="display:flex;justify-content:center">${ART.columns(v, ['Woche 1', 'Woche 2', 'Woche 3', 'Woche 4'], 440, 190, 120)}</div>`, 'padding:6px 14px')));
    o.push(sec('Lies den Lesepass.', () => col([
      chipRow(KIT.sent(`In welcher Woche las ${kid} am schnellsten?`, 240), ['Woche 1', 'Woche 2', 'Woche 3', 'Woche 4'], best, 'max'),
      X.boxRow(KIT.sent(`Wie viele Wörter las ${kid} in Woche ${wk + 1}?`, W - 130), v[wk], `val:${wk + 1}`),
      X.boxRow(KIT.sent(`Um wie viele Wörter hat sich ${kid} von Woche 1 bis Woche 4 verbessert?`, W - 130), v[3] - v[0], 'gain')], 6)));
    o.push(sec('Mein Lesepass', col([field('Woche 1:', 'Lesepass: Die eigene Wörterzahl nach einer Minute Lesen.', 110), field('Woche 2:', null, 110)], 6)));
  }
  o.push(KIT.fill('write', lv === 3 ? 'Wie willst du schneller und sicherer lesen? Schreib einen Satz.' : 'Lies selbst eine Minute lang. Schreib auf, wie viele Wörter du geschafft hast.', lv === 3 ? 'Das freie Feld: Ein Übeweg (Lautlese-Tandem, Wiederholtes Lesen, Silbenbögen …).' : 'Das freie Feld: Die eigene Wörterzahl; jede ehrliche Zahl zählt.', 56));
  return done(o, 'Lesetempo und Lesepass', 'Die Kinder messen das Lesetempo in Wörtern pro Minute, ziehen die Fehler ab, vergleichen mit der Vorwoche und lesen den Fortschritt im Lesepass mit Säulen ab.', 'Messen Sie das Lesetempo einmal pro Woche mit demselben Text. Die Kinder tragen ihre Zahl selbst in den Lesepass ein und sehen ihren Fortschritt.');
}

/* ================================================================ G3-268 reading-aloud tandem */
function tandem(lv, rng) {
  const o = [];
  if (lv <= 2) o.push(sec('Was tut der Leser, was tut der Trainer? Kreuze an.', () => sortOf(rng, 'ROLES', D.ROLE_COLS, lv === 1 ? 6 : 4, 96)));
  if (lv >= 2) {
    const names = D.METHODS.map((m) => m[1]);
    o.push(sec('Wie heißt das Leseverfahren? Kreise ein.', () => X.mc(rng, take(rng, D.METHODS, lv === 2 ? 3 : 2).map((m) => [m[0], m[1], take(rng, names.filter((n) => n !== m[1]), 2), undefined, `method:${m[0]}`]), { kind: 'chip' })));
  }
  if (lv === 3) {
    o.push(sec('Plane dein Tandemlesen.', col([field('Mein Partner:', 'Plan: Ein Kind als Partner.', 140), field('Unser Text:', 'Plan: Ein Text, den beide lesen können.', 140)], 6)));
    o.push(sec('Wie flüssig liest du? Kreuze vorher und nachher an.', openTicks(['Ich lese ohne zu stocken.', 'Ich lese mit Betonung.', 'Ich lese im passenden Tempo.'], ['vorher', 'nachher'])));
    KIT.note('Selbsteinschätzung: Das Kind kreuzt vor und nach einer Woche Tandemlesen an; jedes ehrliche Kreuz zählt.');
  }
  KIT.note('Lautlese-Tandem: Leser und Trainer lesen zuerst gemeinsam; klopft der Leser, liest er allein weiter. Bei einem Fehler sagt der Trainer das Wort, der Leser liest es nach, und sie lesen wieder gemeinsam.');
  o.push(KIT.fill('write', 'Was hat dir beim Lesen im Tandem geholfen?', 'Das freie Feld: Ein Satz über eine Hilfe aus dem Tandem.', 56));
  return done(o, 'Lautlese-Tandem', 'Die Kinder kennen die Rollen im Lautlese-Tandem, unterscheiden Chor-, Echo-, Tandem- und stilles Lesen und schätzen vor und nach dem Üben ein, wie flüssig sie lesen.', 'Bilden Sie Tandems aus einem sichereren und einem weniger sicheren Lesekind. Üben Sie das Klopfzeichen und das Nachlesen nach einem Fehler zuerst gemeinsam.');
}

/* ================================================================ G3-269 the library */
function buecherei(lv, rng) {
  const o = [];
  const sh = take(rng, D.SHELVES, 5), letters = ['A', 'B', 'C', 'D', 'E'];
  const plan = ART.libraryPlan(sh.map((s, i) => ({ code: s[0], label: s[1], letter: letters[i] })), W - 28);
  o.push(sec('Der Plan unserer Schulbücherei', `<div data-lc-letters="${esc(sh.map((s, i) => `${s[0]}:${letters[i]}`).join(','))}">${KIT.cardAuto(plan, 'padding:6px 14px;align-items:center')}</div>`));
  const books = take(rng, D.LIB_BOOKS.filter((b) => sh.some((s) => s[0] === b[1])), lv === 1 ? 4 : 2);
  const pos = KIT.positions(rng, books.length, 3);
  o.push(sec('In welchem Regal steht das Buch? Kreise ein.', () => col(books.map((b, i) => {
    const sig = `${b[1]} ${b[2].split(' ').pop().slice(0, 3)}`, right = letters[sh.findIndex((s) => s[0] === b[1])];
    const pl = KIT.place(rng, right, take(rng, letters.filter((l) => l !== right), 2), pos[i]);
    return chipRow(KIT.sent(`„${b[0]}“ von ${b[2].replace(/^Brüder /, 'den Brüdern ')} – Signatur: ${sig}`, 330), pl.opts, pl.right, `shelf:${b[1]}`);
  }), 6)));
  KIT.note('Signatur: Die ersten Buchstaben sagen das Regal, die nächsten drei sind die Anfangsbuchstaben vom Nachnamen der Autorin oder des Autors (bei den Brüdern Grimm: Gri). Im Regal stehen die Bücher nach dem Abc der Namen.');
  if (lv >= 2) {
    const n = lv === 2 ? 3 : 2;
    o.push(sec('Welches Buch steht im Regal ganz vorn? Die Namen gehen nach dem Abc.', () => col(Array.from({ length: n }, () => {
      const as = take(rng, D.AUTHORS, 3), first = as.slice().sort((x, y) => x.localeCompare(y, 'de'))[0];
      return chipRow(KIT.sent('Zuerst steht das Buch von:', 220), as, as.indexOf(first), `alpha:${as.join(',')}`);
    }), 6)));
  }
  if (lv === 3) {
    const row = take(rng, D.AUTHORS, 5).sort((x, y) => x.localeCompare(y, 'de')), ins = row.splice(rng.int(1, 3), 1)[0];
    const pairs = row.slice(0, -1).map((r, i) => `${r} und ${row[i + 1]}`), ri = row.findIndex((r) => r.localeCompare(ins, 'de') > 0) - 1;
    o.push(sec(`Im Regal stehen: ${row.join(', ')}. Wo stellst du das Buch von ${ins} hin? Kreise ein.`, () => KIT.cardAuto(KIT.pick(pairs, ri, { kind: 'chip', gap: 10, calc: `between:${ins}|${row.join(',')}` }), 'padding:6px 14px')));
  }
  o.push(KIT.fill('write', lv === 3 ? 'Wie findest du ein Buch, wenn du nur das Thema kennst?' : 'Welches Buch möchtest du ausleihen? In welchem Regal suchst du?', lv === 3 ? 'Das freie Feld: Ein Satz: im Plan das Themenregal suchen, dann nach dem Abc der Namen.' : 'Das freie Feld: Ein Buch und das passende Regal.', 56));
  return done(o, 'In der Bücherei', 'Die Kinder lesen den Plan einer Bücherei, finden mit Regalschild und Signatur das richtige Regal und den Platz eines Buches nach dem Abc der Namen.', 'Besuchen Sie die Schul- oder Stadtbücherei mit Suchzetteln. Jedes Kind findet ein Buch mit Hilfe der Signatur.');
}

module.exports = { MODES: { c4vortrag: vortrag, c4teamfeedback: teamfeedback, c4lernberatung: lernberatung, c4denkschritte: denkschritte, c4rolle: rolle, c4umfrage: umfrage, c4verlaengern: verlaengern, c4komposita: komposita, c4oberbegriffe: oberbegriffe, c4satzarten: satzarten, c4quatsch: quatsch, c4zeitstufen: zeitstufen, c4varietaeten: varietaeten, c4missverst: missverst, c4suche: suche, c4bittbrief: bittbrief, c4comic: comic, c4lesetempo: lesetempo, c4tandem: tandem, c4buecherei: buecherei } };
