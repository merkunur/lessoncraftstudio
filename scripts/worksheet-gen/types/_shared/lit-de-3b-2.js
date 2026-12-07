/**
 * lit-de-3b-2.js — the last ten modes of Batch DE-3b (German Klasse 3, Daily Teaching System Stage F-3, 2026-12-07;
 * lines de-3-265 … de-3-274 of lcs-stage-d/stage-f/batch-de-3b/LINES.md):
 *   G3-681 referat        the Kurzreferat planner: four steps, four keyword cards, the practice log; 1 a topic from
 *                         three with ready information cards, 2 an own topic, 3 and a show object and a question
 *   G3-682 rueckmeldung   the feedback sheet: three areas with smileys; 2 and praise and a tip; 3 and where the tip helps
 *   G3-683 interview      the interview sheet: open or Ja-Nein questions sorted; 1 five given questions, 2 eight own
 *                         ones from starters, 3 and the report for the class newspaper
 *   G3-684 textarten      the fox and the raven as a story, a poem and a scene: the features ticked per text, the kind
 *                         named; 2 and why; 3 and two story sentences as play lines
 *   G3-685 gedichte       two original poems (Paarreim, Kreuzreim with a comparison and a repetition): 1 rhyme words,
 *                         2 the rhyme letters, the rhyme form, comparison and repetition, own comparisons, 3 and an own
 *                         Kreuzreim stanza
 *   G3-686 vorlesen       a text with direct speech and the reading marks: 1 the pauses printed, 2 all marks, 3 and the
 *                         voices of the two figures
 *   G3-687 lieblingstext  the Vorlese-Plan and the listener sheet: 1 a short poem, 2 a book passage with an introduction,
 *                         3 for a first class with a question to the listeners
 *   G3-688 standbild      freeze frames: 1 one scene, 2 three, 3 and a thought sentence per figure
 *   G3-689 theater        the Theaterheft „Der Löwe und die Maus“: the roles counted, the props ticked; 1 the small
 *                         role, 2 a big role, 3 and an own last scene
 *   G3-690 lernlandkarte  the learning map of Klasse 3: 1 colour the islands, 2 and two sentences, 3 and a tip for the
 *                         new Klasse 3
 */
'use strict';
const K = require('./lit-de-3b-kit.js');
const A = require('./lit-de-3b-art.js');
const B = require('../../data/literacy/lit-de-3b.js');
const { LETTERS, vNo } = require('./lit-de-3b-1.js');
const { T, C, W, IW, esc, card, row, col, head, small, label, wrap, text, art, picBox, box, drawBox, num, letter, writeRow, writeRows, fieldRow, tile, tick, opt, chip, zone, teacherPage, childPage, take, shuffleUnpatterned, L2A } = K;
const MODES = {};
const grow = (z) => z.replace(/^<div data-d3-zone="([^"]+)" style="width:675px;/, '<div data-d3-zone="$1" style="width:675px;display:flex;flex:1 1 auto;');
const fillCard = (inner, attrs = '', cls = 'l2-card') => card(inner, W, 'auto', attrs, 'display:flex;flex-direction:column;gap:3px;padding:6px 14px;flex:1 1 auto;justify-content:space-between', cls);
const plain = (inner, attrs = '', cls = 'l2-card', extra = '') => card(inner, W, 'auto', attrs, 'display:flex;flex-direction:column;gap:3px;padding:6px 14px;' + extra, cls);
const tickRow = (items, size = 14, cols = 2) => `<div style="display:grid;grid-template-columns:repeat(${cols},1fr);gap:3px 12px">${items.map((c) => `<div style="display:flex;align-items:center;gap:6px">${tick(20)}<span class="d3-label" data-dk-box style="font-size:${size}px">${esc(c)}</span></div>`).join('')}</div>`;

/* ================================================================ G3-681 Ein Kurzreferat */
MODES.referat = (lv) => {
  const steps = [[lv === 1 ? 'Thema wählen' : 'Thema und drei Fragen', 'Was will ich herausfinden?'], ['Informationen sammeln', 'Sachbuch, Kinderlexikon, Kindersuchmaschine'], ['Stichwortkarten schreiben', 'nur Stichwörter, keine Sätze'], ['Üben', 'vor dem Spiegel, mit einem Partnerkind, mit dem Timer']];
  const sw = Math.floor((W - 3 * 6) / 4);
  const stepHtml = `<div style="display:flex;gap:6px">${steps.map(([t, s], i) => card(`<div style="display:flex;align-items:center;gap:5px">${num(i + 1)}${wrap(esc(t), sw - 50, 14, 17, '', 'font-weight:800;color:' + T.teal)}</div>${wrap(esc(s), sw - 14, 12, 15, '', 'color:#5E574D')}<div style="display:flex;align-items:center;gap:4px;margin-top:auto">${tick(18)}<span class="d3-label" data-dk-box style="font-size:12px">geschafft</span></div>`, sw, 'auto', `data-d3-step="${i + 1}"`, 'display:flex;flex-direction:column;gap:2px;padding:4px 6px', 'l2-card l2-cream')).join('')}</div>`;
  const zones = [zone('steps', stepHtml)];
  if (lv === 1) zones.push(zone('topic', plain(`${head('Schritt 1: Wähle ein Thema. Die Infokarten findest du auf Seite 2.')}<div style="display:flex;gap:22px">${B.REFERAT.map((r) => `<div style="display:flex;align-items:center;gap:6px">${tick(22)}${label(r.topic)}</div>`).join('')}</div>${fieldRow('Das will ich herausfinden:', IW, 40, 210)}${writeRow(IW, 40)}`)));
  else zones.push(zone('topic', plain(`${fieldRow('Schritt 1: Mein Thema:', IW, 40, 190)}${small('Meine drei Fragen:')}${[1, 2, 3].map((n) => `<div style="display:flex;align-items:flex-end;gap:6px">${num(n)}${writeRow(IW - 34, 38)}</div>`).join('')}`)));
  // Schritt 2 on the page too: Stufe 1 reads the Infokarten, Stufe 2 and 3 note where they found their information
  zones.push(zone('search', plain(lv === 1
    ? `${head('Schritt 2: Lies die Infokarten zu deinem Thema. Unterstreiche, was zu deinen Fragen passt.')}`
    : `${head('Schritt 2: Hier habe ich Informationen gefunden:')}<div style="display:flex;flex-wrap:wrap;gap:4px 18px">${['Sachbuch', 'Kinderlexikon', 'Kindersuchmaschine', 'Expertin oder Experte'].map((x) => `<div style="display:flex;align-items:center;gap:6px">${tick(22)}${label(x)}</div>`).join('')}</div>`)));
  const KC = [['Einleitung', 'Worum geht es?'], ['Teil 1', 'das Wichtigste'], ['Teil 2', 'Das ist auch wichtig'], ['Schluss', 'Das finde ich besonders spannend.']];
  const kcards = KC.map(([t, s], i) => `<div class="d3-cut" data-dk-box data-d3-keycard="${i + 1}" style="width:${W}px;display:flex;flex-direction:column;gap:3px;padding:8px 14px"><div style="display:flex;align-items:center;gap:8px">${num(i + 1)}${label(t)}${small(s)}</div>${writeRows(3, W - 32, 42, 2)}</div>`).join('');
  zones.push(zone('cards', plain(`${head('Schritt 3: Schreibe deine Stichwörter auf die Karten auf Seite ' + (lv === 1 ? 3 : 2) + '. Schneide sie aus.')}`)));
  if (lv === 3) zones.push(zone('extra', plain(`${fieldRow('Das zeige ich (Bild, Plakat oder Gegenstand):', IW, 40, 340)}${fieldRow('Meine Frage an die Zuhörer:', IW, 40, 225)}`)));
  const log = ['vor dem Spiegel', 'mit einem Partnerkind', 'mit dem Timer: höchstens drei Minuten'];
  zones.push(grow(zone('practice', fillCard(`${head('Schritt 4: So habe ich geübt')}${log.map((l) => `<div style="display:flex;align-items:center;gap:8px;border-top:1.5px solid ${T.creamDeep};padding-top:2px">${label(l, '', 'width:300px')}${[1, 2, 3].map(() => tick(22)).join('')}${small('am')}${writeRow(150, 34)}</div>`).join('')}`))));
  const cardsPage = childPage('Meine Stichwortkarten', `<div style="display:flex;align-items:center;gap:6px">${art(L2A.scissors())}${head('Schneide die Karten aus.')}</div>` + kcards, 'cards');
  const info = lv === 1 ? [childPage('Infokarten für mein Referat', B.REFERAT.map((r) => card(`<span class="l2-head" data-dk-box style="font-size:19px">${esc(r.topic)}</span><div style="display:grid;grid-template-columns:1fr 1fr;gap:4px 12px">${r.cards.map(([t, s]) => `<div style="display:flex;flex-direction:column;gap:0">${label(t, '', 'color:' + T.teal)}${wrap(esc(s), 300, 14, 18)}</div>`).join('')}</div>`, W, 'auto', `data-d3-infotopic="${r.id}"`, 'display:flex;flex-direction:column;gap:4px;padding:6px 14px', 'l2-card l2-cream')).join(''), 'cards')] : [];
  return { html: zones.join(''), meta: { plan: 'Kurzreferat' + (lv === 1 ? ' mit Infokarten' : lv === 2 ? ' mit eigenem Thema' : ' mit etwas zum Zeigen und einer Frage') }, extraPages: info.concat([cardsPage, teacherPage('Ein Kurzreferat halten', [
    { label: 'So arbeitet die Klasse', text: 'Ein Kurzreferat dauert höchstens drei Minuten. Die Kinder gehen die vier Schritte durch und haken jeden geschafften Schritt ab. ' + (lv === 1 ? 'Auf dieser Stufe wählen sie eines von drei Themen; die Infokarten auf Seite 2 geben ihnen die Informationen, die Stichwortkarten stehen auf Seite 3.' : 'Sie wählen ein eigenes Thema und sammeln Informationen in Sachbüchern, im Kinderlexikon oder mit einer Kindersuchmaschine.') + ' Auf die Stichwortkarten schreiben sie nur Stichwörter: Einleitung (Worum geht es?), Teil 1 (das Wichtigste), Teil 2 (was auch wichtig ist), Schluss (Was ich besonders spannend finde). Geübt wird dreimal: vor dem Spiegel, mit einem Partnerkind und mit dem Klassen-Timer.' + (lv === 3 ? ' Auf Stufe 3 zeigen sie etwas beim Vortrag und stellen am Ende eine Frage an die Zuhörer.' : '') },
  ])]) };
};

/* ================================================================ G3-682 Rückmeldung zu einem Vortrag */
MODES.rueckmeldung = (lv) => {
  const areas = [['Inhalt', A.bulb, ['Du hast so erklärt, dass ich alles verstanden habe.', 'Dein Vortrag hatte einen Anfang, eine Mitte und einen Schluss.']],
    ['Sprechen', A.HOER_ICON.stimmen, ['Du hast laut gesprochen.', 'Du hast nicht zu schnell gesprochen.', 'Du hast uns angeschaut.']],
    ['Zeigen', A.SOURCE_ICON.zeitschrift, ['Du hast etwas gezeigt: ein Plakat, ein Bild oder einen Gegenstand.', 'Das hat mir beim Verstehen geholfen.']]];
  const smileys = `<div style="display:flex;gap:6px">${['good', 'mid', 'bad'].map((k) => art(L2A.smiley(k, 30))).join('')}</div>`;
  const zones = [zone('who', plain(`<div style="display:flex;gap:14px">${fieldRow('Rückmeldung für', 330, 40, 140)}${fieldRow('Thema', IW - 344, 40, 60)}</div>`, '', 'l2-card l2-cream'))];
  for (const [name, ic, stms] of areas) zones.push(zone('area', plain(`<div style="display:flex;align-items:center;gap:8px">${art(ic(36))}<span class="l2-head" data-dk-box style="font-size:18px">${esc(name)}</span></div>${stms.map((s) => `<div style="display:flex;align-items:center;gap:10px;justify-content:space-between">${wrap(esc(s), IW - 120, 15, 19)}${smileys}</div>`).join('')}`)));
  if (lv === 1) zones.push(grow(zone('smile', fillCard(`${head('Das hat mir am besten gefallen:')}${drawBox(IW, 90, 'Male es hier.', '', 'flex:1 1 auto')}`))));
  else {
    const rh = lv === 3 ? 38 : 40;
    const rows = [fieldRow('Besonders gut war', IW, rh, 150), writeRow(IW, rh), fieldRow('Mein Tipp für das nächste Mal:', IW, rh, 235), writeRow(IW, rh)];
    if (lv === 3) rows.push(fieldRow('An dieser Stelle im Vortrag hilft mein Tipp:', IW, rh, 340), fieldRow('Darum:', IW, rh, 70));
    zones.push(grow(zone('lob', fillCard(rows.join('')))));
  }
  return { html: zones.join(''), meta: { feedback: 'Rückmeldung' + (lv === 1 ? ' mit Gesichtern' : lv === 2 ? ', Lob und Tipp' : ', Lob, Tipp und Begründung') }, extraPages: [teacherPage('Rückmeldung zu einem Vortrag', [
    { label: 'So arbeitet die Klasse', text: 'Während ein Kind vorträgt, hören die anderen zu. Nach dem Vortrag füllen ein oder zwei Kinder den Bogen aus und geben die Rückmeldung mündlich: zuerst das Lob, dann der Tipp. Die Sätze sprechen das vortragende Kind mit „du“ an. Ein Tipp ist freundlich und hilft beim nächsten Mal (nicht: „Das war schlecht.“, sondern: „Sprich am Anfang langsamer, dann verstehen wir dich besser.“).' + (lv === 3 ? ' Auf Stufe 3 sagen die Kinder genau, an welcher Stelle des Vortrags der Tipp hilft, und begründen ihn.' : '') },
  ])] };
};

/* ================================================================ G3-683 Ein Interview führen */
MODES.interview = (lv, rng) => {
  const X = B.INTERVIEW;
  const sample = shuffleUnpatterned(rng, take(rng, X.open, 3).map((q) => [q, 'offen']).concat(take(rng, X.yesno, 3).map((q) => [q, 'jn'])), (q) => q[1] === 'offen');
  const meta = { sort: sample.map((q) => q[0]) };
  const sortHtml = sample.map(([q, k], i) => `<div data-d3-item="s${i}" data-d3-key="${k}" style="display:flex;align-items:center;gap:10px;border-top:1.5px solid ${T.creamDeep};padding-top:2px">${wrap(esc(q), 370, 15, 19)}${opt('offene Frage', k === 'offen')}${opt('Ja-Nein-Frage', k === 'jn')}</div>`).join('');
  const zones = [zone('who', plain(`<div style="display:flex;gap:14px">${fieldRow('Interview mit:', 360, 40, 115)}${fieldRow('Beruf:', IW - 374, 40, 60)}</div>${small('zum Beispiel: Hausmeister, Sekretärin, Schulleiterin')}`, '', 'l2-card l2-cream')),
    zone('sort', plain(`${head('Offene Frage oder Ja-Nein-Frage? Kreuze an.')}${sortHtml}`))];
  if (lv === 1) {
    zones.push(grow(zone('questions', fillCard(`${head('Stelle diese Fragen. Schreibe die Antworten in Stichwörtern auf.')}${X.given.map((q, i) => `<div style="display:flex;flex-direction:column;gap:0">${label((i + 1) + '. ' + q, '', 'font-size:15px')}${writeRow(IW, 36)}</div>`).join('')}`))));
  } else {
    const qw = Math.floor((IW - 12) / 2);
    const field = (st, i) => `<div data-d3-qfield="${i + 1}" style="display:flex;flex-direction:column;gap:1px;width:${qw}px">${fieldRow((i + 1) + '. ' + st, qw, 34)}${small('Antwort:')}${writeRow(qw, 32)}</div>`;
    zones.push(grow(zone('questions', fillCard(`${head('Schreibe acht Fragen in der Sie-Form. Notiere die Antworten in Stichwörtern.')}<div style="display:grid;grid-template-columns:${qw}px ${qw}px;gap:4px 12px">${X.starters.map(field).join('')}</div>${fieldRow('Meine Nachfrage:', IW, 36, 140)}`))));
  }
  const extraPages = [];
  if (lv === 3) extraPages.push(childPage('Mein Bericht für die Klassenzeitung', plain(`${fieldRow('Überschrift:', IW, 44, 110)}${small('Schreibe in ganzen Sätzen, was du erfahren hast. Die wichtigsten Antworten kommen zuerst.')}${writeRows(11, IW, 44, 2)}${drawBox(IW, 110, 'Ein Foto oder ein Bild')}`, '', 'l2-card', 'gap:5px'), 'write'));
  extraPages.push(teacherPage('Ein Interview führen', [
    { label: 'So arbeitet die Klasse', text: 'Fragen Sie vorher, wer an der Schule interviewt werden darf, und vereinbaren Sie einen Termin. Wiederholen Sie die Sie-Form: Erwachsene, die man nicht gut kennt, spricht man mit „Sie“ an. Offene Fragen beginnen mit einem Fragewort (Wer, Was, Wann, Wo, Wie, Warum, Welche) und lassen sich nicht mit Ja oder Nein beantworten; bei Ja-Nein-Fragen steht das Verb vorn. Die Kinder notieren die Antworten nur in Stichwörtern und fragen nach, wenn sie etwas nicht verstanden haben.' + (lv === 3 ? ' Auf Stufe 3 schreiben sie aus den Stichwörtern einen Bericht für die Klassenzeitung.' : '') },
    { label: 'Lösungen dieser Seite', text: sample.map(([q, k]) => `${q} – ${k === 'offen' ? 'offene Frage' : 'Ja-Nein-Frage'}`).join('\n'), pre: true, small: true },
  ]));
  return { html: zones.join(''), meta, extraPages };
};

/* ================================================================ G3-684 Geschichte, Gedicht oder Theaterszene */
/** the features a text has, read from the text itself (the gate reads them again on its own) */
function featuresOf(kind, t) {
  if (kind === 'story') return { absaetze: 1, verse: 0, strophen: 0, reime: 0, rollen: 0, regie: 0, rede: /„/.test(t.story.join(' ')) ? 1 : 0 };
  if (kind === 'poem') return { absaetze: 0, verse: 1, strophen: 1, reime: 1, rollen: 0, regie: 0, rede: /„/.test(t.poem.flat().join(' ')) ? 1 : 0 };
  return { absaetze: 0, verse: 0, strophen: 0, reime: 0, rollen: 1, regie: 1, rede: /„/.test(t.scene.map((l) => l[2]).join(' ')) ? 1 : 0 };
}
const KIND_NAME = { story: 'Geschichte', poem: 'Gedicht', scene: 'Theaterszene' };
/** the kind as it is ticked on the page: with its article («Text A ist: eine Geschichte») */
const KIND_ART = { story: 'eine Geschichte', poem: 'ein Gedicht', scene: 'eine Theaterszene' };
function renderKind(kind, t, w) {
  if (kind === 'story') return t.story.map((p) => text(esc(p), w, 16, 24)).join('');
  if (kind === 'poem') return t.poem.map((st) => `<div style="display:flex;flex-direction:column;gap:0">${st.map((l) => `<span class="l2-sent" data-dk-box style="font-size:16px;line-height:22px;font-weight:700">${esc(l)}</span>`).join('')}</div>`).join('<div style="height:8px"></div>');
  return t.scene.map(([r, d, s]) => (r ? `<div class="d3-text" data-dk-box style="width:${w}px;font-size:16px;line-height:23px"><b>${esc(r)}</b>${d ? ` <i>(${esc(d)})</i>` : ''}: ${esc(s)}</div>` : `<div class="d3-text" data-dk-box style="width:${w}px;font-size:16px;line-height:23px"><i>(${esc(s)})</i></div>`)).join('');
}
MODES.textarten = (lv, rng) => {
  const t = B.DREI_TEXTE[0];
  const order = rng.shuffle(['story', 'poem', 'scene']);
  const meta = { order: order.map((k, i) => LETTERS[i] + ':' + KIND_NAME[k]) };
  const feats = B.MERKMALE;
  const cwid = 92, lw = IW - 3 * cwid;
  const headRow = `<div style="display:flex;align-items:center"><span style="width:${lw}px"></span>${order.map((k, i) => `<div style="width:${cwid}px;display:flex;justify-content:center">${letter(LETTERS[i])}</div>`).join('')}</div>`;
  const tableRows = feats.map(([id, name]) => {
    const bits = order.map((k) => featuresOf(k, t)[id]);
    return `<div data-d3-item="m${id}" data-d3-multi="1" data-d3-key="${bits.join('')}" style="display:flex;align-items:center;border-top:1.5px solid ${T.creamDeep};padding:2px 0">${label(name, '', `width:${lw}px`)}${order.map((k, i) => `<div style="width:${cwid}px;display:flex;justify-content:center"><span class="d3-opt" data-dk-box data-d3-opt="${LETTERS[i]}" data-d3-right="${bits[i]}">${L2A.tickBox(22)}</span></div>`).join('')}</div>`;
  }).join('');
  const zones = [zone('table', plain(`${head('1. Was hat welcher Text? Kreuze an.')}${headRow}${tableRows}`))];
  const kinds = ['story', 'poem', 'scene'];
  const nameRows = order.map((k, i) => `<div data-d3-item="n${i}" data-d3-key="${KIND_ART[k]}" style="display:flex;align-items:center;gap:12px">${label('Text ' + LETTERS[i] + ' ist:', '', 'width:90px')}${kinds.map((kk) => opt(KIND_ART[kk], kk === k)).join('')}</div>` +
    (lv >= 2 ? fieldRow('weil', IW, 36, 40) : '')).join('');
  zones.push(zone('names', plain(`${head('2. Welche Textart ist es?')}${nameRows}`)));
  if (lv === 3) {
    // both sentences stand in the story as printed, and both are spoken (a play line is what a role says)
    const pairs = B.DREI_TEXTE_REWRITE;
    meta.rewrite = pairs.join(' / ');
    zones.push(zone('rewrite', plain(`${head('3. Schreibe die Sätze aus der Geschichte als Zeilen für ein Theaterstück.')}${small('So: Rollenname (Regieanweisung): Das sagt die Rolle.')}${pairs.map((s) => `<div style="display:flex;flex-direction:column;gap:0">${wrap(esc(s), IW, 15, 19, '', 'font-style:italic')}${writeRow(IW, 38)}</div>`).join('')}`)));
  } else zones.push(zone('picture', `<div style="display:flex;flex:1 1 auto">${drawBox(W, 100, 'Welcher Text gefällt dir am besten? Male ein Bild dazu.', '', 'flex:1 1 auto')}</div>`));
  const last = zones.length - 1; zones[last] = grow(zones[last]).replace('padding:6px 14px;">', 'padding:6px 14px;flex:1 1 auto;justify-content:space-between">');
  const texts = order.map((k, i) => `<div data-d3-textkind="${k}" style="display:flex;flex-direction:column;gap:4px">${`<div style="display:flex;align-items:center;gap:8px">${letter(LETTERS[i])}<span class="l2-head" data-dk-box style="font-size:18px">${esc(t.title)}</span></div>`}${renderKind(k, t, W - 40)}</div>`).join(`<div style="border-top:2px dashed ${T.grid};height:2px"></div>`);
  return { html: zones.join(''), meta, extraPages: [childPage('Drei Texte: ' + t.title, texts, 'text'), teacherPage('Geschichte, Gedicht oder Theaterszene?', [
    { label: 'So arbeitet die Klasse', text: 'Auf Seite 2 steht dieselbe Fabel dreimal: als Geschichte, als Gedicht und als Theaterszene. Die Kinder lesen alle drei Texte und kreuzen in der Tabelle an, was jeder Text hat. Klären Sie dabei: Ein Absatz gehört zu einer Geschichte; die Gruppen von Versen in einem Gedicht heißen Strophen, nicht Absätze. In einer Theaterszene stehen Rollennamen vor dem, was die Figuren sagen, und Regieanweisungen in Klammern; deshalb braucht sie keine Redezeichen. Dann benennen die Kinder die Textart.' + (lv >= 2 ? ' Sie begründen mit einem Merkmal.' : '') + (lv === 3 ? ' Zum Schluss schreiben sie zwei Sätze der Geschichte als Zeilen für die Szene, zum Beispiel: „Fuchs (ruft): Was für ein schöner Vogel!“' : '') },
    { label: 'Lösungen dieser Seite', text: order.map((k, i) => `Text ${LETTERS[i]}: ${KIND_NAME[k]} – ${feats.filter(([id]) => featuresOf(k, t)[id]).map(([, n]) => n).join(', ')}`).join('\n'), pre: true, small: true },
  ])] };
};

/* ================================================================ G3-685 Gedichte untersuchen */
/** the rhyme letters of a stanza of four lines, read from the endings (the gate reads them on its own) */
const rhymeEnd = (l) => l.replace(/[^\p{L}]+$/u, '').split(/\s+/).pop();
MODES.gedichte = (lv, rng, ctx) => {
  // the pair of poems follows the copy (copies 1 and 2 read different poems)
  const pair = B.GEDICHTE[(vNo(ctx) - 1) % B.GEDICHTE.length];
  const order = rng.shuffle(['paar', 'kreuz']);
  const meta = { poems: order.map((k) => pair[k].title) };
  const pw = Math.floor((W - 10) / 2);
  const zones = [];
  let ownPage = null;
  const poemCard = (k, pi) => {
    const p = pair[k];
    const form = k === 'paar' ? ['a', 'a', 'b', 'b'] : ['a', 'b', 'a', 'b'];
    const st = p.st.map((s, si) => `<div style="display:flex;flex-direction:column;gap:1px">${s.map((l, li) => {
      const L = String.fromCharCode(form[li].charCodeAt(0) + si * 2);
      const boxHtml = lv >= 2 ? `<span data-d3-item="r${pi}${si}${li}" data-d3-key="${L}" style="display:inline-flex">${box(28, 24)}</span>` : '';
      return `<div style="display:flex;align-items:center;justify-content:space-between;gap:4px">${wrap(esc(l), pw - (lv >= 2 ? 64 : 30), 14.5, 20, 'data-d3-verse="1"', 'font-weight:700')}${boxHtml}</div>`;
    }).join('')}</div>`).join('<div style="height:6px"></div>');
    const formItem = lv >= 2 ? `<div data-d3-item="f${pi}" data-d3-key="${k === 'paar' ? 'Paarreim' : 'Kreuzreim'}" style="display:flex;gap:10px;margin-top:auto">${opt('Paarreim', k === 'paar', '', 20)}${opt('Kreuzreim', k === 'kreuz', '', 20)}</div>` : '';
    return card(`<span class="l2-head" data-dk-box style="font-size:17px">${esc(p.title)}</span>${st}${formItem}`, pw, 'auto', `data-d3-poem="${k}"`, 'display:flex;flex-direction:column;gap:3px;padding:6px 10px');
  };
  zones.push(zone('poems', `<div style="display:flex;gap:10px;align-items:stretch">${order.map(poemCard).join('')}</div>`));
  if (lv === 1) {
    const qs = order.map((k) => { const s = rng.pick(pair[k].st); const form = k === 'paar' ? [1, 0, 3, 2] : [2, 3, 0, 1]; const li = rng.int(0, 3); return [rhymeEnd(s[li]), rhymeEnd(s[form[li]]), pair[k].title]; });
    meta.rhyme = qs.map((q) => q[0]);
    meta.vergleich = pair.vergleich;
    zones.push(zone('tasks', plain(`${head('1. Male die Wörter, die sich reimen, in der gleichen Farbe an.')}${head('2. Welches Wort reimt sich darauf? Schreibe es auf.')}${qs.map(([w, r, ti], i) => `<div data-d3-item="q${i}" data-d3-key="${esc(r)}" style="display:flex;align-items:flex-end;gap:8px">${label(`„${w}“ (${ti}):`, '', 'padding-bottom:7px')}${writeRow(260, 40)}</div>`).join('')}<div data-d3-item="wie" data-d3-key="${esc(pair.vergleich)}">${head(`3. Unterstreiche im Gedicht „${pair.kreuz.title}“ einen Satz mit „wie“.`)}</div>`)));
    zones.push(grow(zone('picture', `<div style="display:flex;flex:1 1 auto">${drawBox(W, 100, 'Male ein Bild zu dem Gedicht, das dir besser gefällt.', '', 'flex:1 1 auto')}</div>`)));
  } else {
    const kr = pair.kreuz;
    meta.vergleich = pair.vergleich;
    const tasks = [head('1. Schreibe hinter jeden Vers den Reimbuchstaben (a, b, c …). Kreuze an: Paarreim oder Kreuzreim?'),
      head(`2. Unterstreiche im Gedicht „${kr.title}“ einen Vergleich mit „wie“ und eine Wiederholung.`),
      `<div data-d3-item="wirkung" data-d3-key="${esc(B.WIRKUNG[0])}" style="display:flex;flex-direction:column;gap:2px">${label('3. Was macht die Wiederholung? Kreuze an.')}<div style="display:flex;flex-wrap:wrap;gap:2px 14px">${rng.shuffle(B.WIRKUNG.slice()).map((w) => opt(w, w === B.WIRKUNG[0], '', 20)).join('')}</div></div>`,
      label('4. Schreibe drei eigene Vergleiche.'),
      `<div style="display:flex;flex-direction:column;gap:1px">${take(rng, B.VERGLEICH_START, 3).map((v) => `<div style="display:flex;align-items:flex-end;gap:6px">${label(v, '', 'padding-bottom:7px;width:110px')}${writeRow(IW - 116, 36)}</div>`).join('')}</div>`];
    zones.push(zone('tasks', plain(tasks.join(''))));
    if (lv === 3) {
      const k3 = rng.pick(B.KREUZ_START);
      meta.stanza = k3.lines[0];
      const ends = k3.lines.map(rhymeEnd);
      ownPage = childPage('Meine Strophe im Kreuzreim', card(`${head('5. Schreibe die Strophe im Kreuzreim weiter: Vers 3 reimt sich auf Vers 1, Vers 4 reimt sich auf Vers 2.')}`
        + k3.lines.map((l, i) => `<div style="display:flex;align-items:center;gap:8px">${num(i + 1)}${wrap(esc(l), IW - 40, 18, 24, '', 'font-weight:800')}</div>`).join('')
        + [0, 1].map((i) => `<div style="display:flex;flex-direction:column;gap:3px"><div style="display:flex;align-items:center;gap:8px">${num(i + 3)}${small(`Reimwörter auf „${ends[i]}“:`, '', 'font-size:14px')}${k3.words[i].map((w) => tile(w)).join('')}</div>${writeRow(IW, 48)}</div>`).join('')
        + `${head('Schreibe noch eine zweite Strophe im Kreuzreim.')}${writeRows(4, IW, 48, 2)}${drawBox(IW, 150, 'Ein Bild zu meinem Gedicht')}`, W, 'auto', 'data-d3-own="1"', 'display:flex;flex-direction:column;gap:8px;padding:8px 14px'), 'write');
    }
    zones[zones.length - 1] = grow(zones[zones.length - 1]).replace('padding:6px 14px;">', 'padding:6px 14px;flex:1 1 auto;justify-content:space-between">');
  }
  return { html: zones.join(''), meta, extraPages: (ownPage ? [ownPage] : []).concat([teacherPage('Gedichte untersuchen: Reim, Vergleich und Wiederholung', [
    { label: 'So arbeitet die Klasse', text: 'Lesen Sie beide Gedichte vor. Reimwörter klingen am Ende gleich. Beim Paarreim reimen sich zwei Verse, die untereinander stehen (aabb); beim Kreuzreim reimt sich jeder zweite Vers (abab). Ein Vergleich mit „wie“ zeigt, wie etwas ist: „' + pair.vergleich + '“. Eine Wiederholung bleibt im Kopf und gibt dem Gedicht einen Klang.' + (pair.explain ? ' ' + pair.explain : '') + (lv === 3 ? ' Für die eigene Strophe nehmen die Kinder ein Reimwort für Vers 3 (es reimt sich auf Vers 1) und eins für Vers 4 (es reimt sich auf Vers 2).' : '') },
    { label: 'Lösungen dieser Seite', text: order.map((k) => `${pair[k].title}: ${k === 'paar' ? 'Paarreim – aabb ccdd' : 'Kreuzreim – abab cdcd'}`).join('\n') + (lv === 1 ? `\nAufgabe 3: ${pair.vergleich}. Wiederholung: ${pair.wiederholung}.` : `\nAufgabe 2: ${pair.vergleich} / ${pair.wiederholung}. Aufgabe 3: ${B.WIRKUNG[0]}`) + (lv === 1 ? '\n' + meta.rhyme.map((w, i) => `„${w}“ reimt sich auf „${(() => { const k = order[i]; for (const s of pair[k].st) { const ends = s.map(rhymeEnd); const j = ends.indexOf(w); if (j >= 0) return ends[k === 'paar' ? [1, 0, 3, 2][j] : [2, 3, 0, 1][j]]; } return ''; })()}“`).join('\n') : ''), pre: true, small: true },
    { label: 'Die Gedichte', text: order.map((k) => pair[k].title + '\n' + pair[k].st.map((s) => s.join('\n')).join('\n\n')).join('\n\n'), pre: true, read: true },
  ])]) };
};

/* ================================================================ G3-686 Einen Text zum Vorlesen vorbereiten */
MODES.vorlesen = (lv, rng, ctx) => {
  // the text follows the copy (copies 1 and 2 prepare different texts)
  const X = B.VORLESEN[(vNo(ctx) - 1) % B.VORLESEN.length];
  const marks = (s) => esc(s).replace(/ \|\| /g, ` <b data-d3-pause="2" style="color:${C.codeBlue}">||</b> `).replace(/ \| /g, ` <b data-d3-pause="1" style="color:${C.codeBlue}">|</b> `);
  const plainTxt = X.text.replace(/ \|\|? /g, ' ');
  const legend = plain(`<div style="display:flex;flex-wrap:wrap;gap:4px 11px;align-items:center">${head('Meine Vorlesezeichen:', '', 'white-space:nowrap')}${[[A.pauseMark(1), 'kurze Pause'], [A.pauseMark(2), 'lange Pause'], [A.stressLine(), 'betonen'], [A.upArrow(), 'Stimme hebt sich'], [A.hairpin(true), 'lauter werden'], [A.hairpin(false), 'leiser werden']].map(([s, t]) => `<div style="display:flex;align-items:center;gap:5px">${art(s)}<span class="d3-label" data-dk-box style="font-size:13px">${esc(t)}</span></div>`).join('')}</div>`, '', 'l2-card l2-cream');
  const body = text(lv === 1 ? marks(X.text) : esc(plainTxt), IW, 17, lv === 3 ? 35 : 38, 'data-d3-readtext="1"', 'font-weight:700');
  const zones = [zone('legend', legend), zone('text', plain(`<span class="l2-head" data-dk-box style="font-size:19px">${esc(X.title)}</span>${body}`))];
  if (lv === 3) zones.push(zone('voices', plain(`${head('So klingen ' + X.figures.join(' und ') + ':')}<div style="display:flex;gap:14px">${X.figures.map((f) => fieldRow(f + ' spricht', Math.floor((IW - 14) / 2), 38, 105)).join('')}</div>`)));
  zones.push(grow(zone('practice', fillCard(`${head('Ich übe dreimal. Mein Partnerkind kreuzt an.')}<div style="display:flex;align-items:center;gap:10px">${label('Runde', '', 'width:400px')}${[1, 2, 3].map((n) => `<span class="d3-label" data-dk-box style="width:44px;text-align:center">${n}</span>`).join('')}</div>${['Du hast bei den Pausenzeichen eine Pause gemacht.', 'Du hast die Wörter betont.', 'Du hast nicht zu schnell gelesen.'].map((s) => `<div style="display:flex;align-items:center;gap:10px">${label(s, '', 'width:400px;font-size:15px')}${[1, 2, 3].map(() => `<div style="width:44px;display:flex;justify-content:center">${tick(22)}</div>`).join('')}</div>`).join('')}`))));
  const tt = lv === 1 ? 'Die Pausen sind schon eingezeichnet: ein Strich für eine kurze Pause, zwei Striche für eine lange Pause. Die Kinder unterstreichen die Wörter, die sie betonen wollen, und setzen Pfeile, wo die Stimme sich hebt (bei Ja-Nein-Fragen wie ' + X.yesNo + ').' : 'Die Kinder setzen alle Zeichen selbst. Pausen stehen zwischen Sinnschritten, nie mitten in einer Wortgruppe: nicht zwischen „' + X.group[0] + '“ und „' + X.group[1] + '“. Die Stimme hebt sich bei Ja-Nein-Fragen wie ' + X.yesNo + '.';
  return { html: zones.join(''), meta: { text: X.title, marks: lv === 1 ? 'Pausen gegeben' : lv === 2 ? 'alle Zeichen' : 'alle Zeichen und Stimmen' }, extraPages: [teacherPage('Einen Text zum Vorlesen vorbereiten', [
    { label: 'So arbeitet die Klasse', text: 'Lesen Sie den Text einmal betont vor. Besprechen Sie die Vorlesezeichen. ' + tt + ' Erklären Sie Sinnschritte: Ein Sinnschritt ist eine Wortgruppe, die man in einem Atemzug liest. Die Kinder üben in drei Runden mit einem Partnerkind, das nach jeder Runde ankreuzt.' + (lv === 3 ? ' Auf Stufe 3 überlegen sie, wie ' + X.figures.join(' und ') + ' klingen (zum Beispiel ängstlich, ruhig, aufgeregt), und lesen deren Sätze mit dieser Stimme.' : '') },
    { label: 'Der Text mit Pausenzeichen (ein Vorschlag)', text: X.text, small: true },
  ])] };
};

/* ================================================================ G3-687 Meinen Lieblingstext vorlesen */
MODES.lieblingstext = (lv) => {
  const what = lv === 1 ? 'ein kurzes Gedicht' : 'eine Stelle aus meinem Lieblingsbuch';
  const zones = [zone('what', plain(`${head('Ich lese vor: ' + what)}<div style="display:flex;gap:14px">${fieldRow('Titel:', 420, 40, 50)}${fieldRow(lv === 1 ? 'von:' : 'Seiten:', IW - 434, 40, lv === 1 ? 40 : 60)}</div>${lv === 3 ? fieldRow('Ich lese vor in der Klasse:', 330, 40, 210) : ''}`, '', 'l2-card l2-cream'))];
  zones.push(zone('why', plain(`${head('Darum habe ich diesen Text ausgesucht:')}${writeRows(2, IW, 40, 1)}`)));
  if (lv >= 2) zones.push(zone('intro', plain(`${head('So führe ich in die Stelle ein:')}${fieldRow('Wer kommt vor?', IW, 40, 125)}${fieldRow('Was ist vorher passiert?', IW, 40, 195)}${writeRow(IW, 40)}`)));
  if (lv === 3) zones.push(zone('ask', plain(`${fieldRow('Meine Frage an die Zuhörer:', IW, 40, 220)}${small('Die Kinder der ersten Klasse sollen sie nach dem Vorlesen beantworten können.')}`)));
  zones.push(grow(zone('practice', fillCard(`${head('So übe ich:')}${['Ich lese den Text zweimal still.', 'Ich setze meine Vorlesezeichen.', 'Ich lese laut vor dem Spiegel.', 'Ich lese einem Partnerkind vor.'].map((s) => `<div style="display:flex;align-items:center;gap:8px">${tick(22)}${label(s)}</div>`).join('')}${lv === 3 ? '' : `<div style="display:flex;flex-direction:column;gap:2px;margin-top:6px">${head('Diese schwierigen Wörter übe ich extra:')}${writeRows(lv === 1 ? 4 : 2, IW, 40, 1)}</div>`}`))));
  const listen = ['Du hast laut genug gelesen.', 'Du hast die wichtigen Wörter betont.', 'Dein Tempo hat gepasst.', 'Du hast uns zwischendurch angeschaut.'];
  const sheet = childPage('Zuhörerbogen', [1, 2].map((n) => plain(`${fieldRow('Es hat vorgelesen:', IW, 40, 150)}${listen.map((s) => `<div style="display:flex;align-items:center;gap:10px;justify-content:space-between">${wrap(esc(s), IW - 120, 15, 19)}<div style="display:flex;gap:6px">${['good', 'mid', 'bad'].map((k) => art(L2A.smiley(k, 30))).join('')}</div></div>`).join('')}${fieldRow('Das hat mir gefallen:', IW, 40, 170)}`, `data-d3-listener="${n}"`, 'l2-card', 'gap:5px')).join(''), 'sheet');
  return { html: zones.join(''), meta: { plan: 'Vorlese-Plan: ' + what + (lv === 3 ? ' für eine erste Klasse' : '') }, extraPages: [sheet, teacherPage('Meinen Lieblingstext vorlesen', [
    { label: 'So arbeitet die Klasse', text: (lv === 1 ? 'Jedes Kind sucht ein kurzes Gedicht aus, das es gern vorliest.' : 'Jedes Kind sucht eine Stelle aus seinem Lieblingsbuch aus (etwa eine Seite) und überlegt sich eine kurze Einleitung: Wer kommt vor? Was ist vorher passiert?') + ' Es übt mit dem Plan, setzt Vorlesezeichen und liest dann vor. ' + (lv === 3 ? 'Zwei Kinder aus der eigenen Klasse hören beim Üben zu, füllen' : 'Zwei Zuhörerkinder füllen') + ' je einen Teil des Zuhörerbogens auf Seite 2 aus und geben eine Rückmeldung.' + (lv === 3 ? ' Auf Stufe 3 lesen die Kinder in einer ersten Klasse vor und stellen den Kleinen am Ende eine Frage zum Text.' : '') },
  ])] };
};

/* ================================================================ G3-688 Standbilder bauen */
MODES.standbild = (lv, rng, ctx) => {
  // the story follows the copy (copies 1 and 2 play different stories)
  const X = B.STANDBILD[(vNo(ctx) - 1) % B.STANDBILD.length];
  const sceneIdx = lv === 1 ? [0] : [0, 1, 2];
  // a role is asked for only where its figure is in the scene (scene 1 of the trip has no Frau Berg)
  const inScene = (r, s) => new RegExp('(?<!\\p{L})' + r + '(?!\\p{L})', 'u').test(s);
  const shownRoles = X.roles.filter((r) => sceneIdx.some((i) => inScene(r, X.scenes[i])));
  const meta = { story: X.title, scenes: sceneIdx.map((i) => i + 1).join(' ') };
  const scenes = sceneIdx.map((i) => card(`<div style="display:flex;gap:10px;align-items:stretch"><div style="display:flex;flex-direction:column;gap:3px"><div style="display:flex;align-items:center;gap:8px">${num(i + 1)}${label('Szene ' + (i + 1))}</div>${text(esc(X.scenes[i]), lv === 1 ? 300 : 340, lv === 1 ? 16 : 14, lv === 1 ? 24 : 19)}</div>${drawBox(lv === 1 ? IW - 310 : IW - 350, lv === 1 ? 340 : 130, 'Unser Standbild (Strichfiguren)', '', 'flex:1 1 auto')}</div>`,
    W, 'auto', `data-d3-scene="${i + 1}"`, 'display:flex;flex-direction:column;gap:3px;padding:5px 14px'));
  const zones = [zone('title', `<span class="l2-big" data-dk-box style="font-family:'Baloo 2',cursive;font-size:20px;line-height:24px;color:${T.teal}">${esc(X.title)}</span>`), zone('scenes', scenes.join(''), 'display:flex;flex-direction:column;gap:6px')];
  const roles = `<div style="display:flex;gap:14px">${shownRoles.map((r) => fieldRow(r + ':', Math.floor((IW - 28) / 3), 36, Math.min(90, r.length * 9 + 14))).join('')}</div>`;
  zones.push(zone('roles', plain(`${head('Wer spielt wen?')}${roles}`)));
  zones.push(zone('faces', plain(`${head('Gesicht und Haltung zeigen: Diese Wörter helfen ' + (lv === 3 ? 'dir.' : 'euch.'))}<div style="display:flex;flex-wrap:wrap;gap:6px">${B.GEFUEHLSWOERTER.map((w) => tile(w)).join('').replace(/class="d3-tile"/g, 'class="d3-tile" style="padding:0 7px;font-size:13px"')}</div>`, '', 'l2-card l2-cream')));
  zones.push(zone('ask', plain(`<div style="display:flex;gap:14px;align-items:center">${head('Die Zuschauer fragen:', '', 'white-space:nowrap')}${['Wer ist wer?', 'Was fühlen die Figuren?', 'Was passiert gleich?'].map((q) => label(q, '', 'font-size:15px')).join('')}</div>`)));
  const extraPages = [];
  if (lv === 3) extraPages.push(childPage('Was denken die Figuren?', X.scenes.map((s, i) => plain(`<div style="display:flex;align-items:center;gap:8px">${num(i + 1)}${label('Szene ' + (i + 1))}</div>${X.roles.filter((r) => inScene(r, s)).map((r) => fieldRow(r + ' denkt:', IW, 40, 130)).join('')}`, `data-d3-thought="${i + 1}"`, 'l2-card', 'gap:2px')).join(''), 'write'));
  extraPages.push(teacherPage('Standbilder bauen', [
    { label: 'So arbeitet die Klasse', text: 'Lesen Sie die Geschichte vor. In Gruppen bauen die Kinder ' + (lv === 1 ? 'zu der Szene' : 'zu jeder Szene') + ' ein Standbild: Alle stehen still wie auf einem Foto. Vorher planen sie mit Strichfiguren, wer wo steht, und überlegen, wie Gesicht und Haltung das Gefühl zeigen. Die Zuschauer beschreiben das Standbild: Wer ist wer? Was fühlen die Figuren? Was passiert gleich?' + (lv === 3 ? ' Auf Stufe 3 tippen Sie eine Figur an der Schulter an; sie sagt ihren Gedankensatz laut.' : '') },
  ]));
  return { html: zones.join(''), meta, extraPages };
};

/* ================================================================ G3-689 Ein kleines Theaterstück */
const lineHtml = ([r, d, s]) => (r ? `<div class="d3-text" data-dk-box data-d3-line="${esc(r)}" style="width:${W}px;font-size:20px;line-height:34px"><b>${esc(r)}</b>${d ? ` <i>(${esc(d)})</i>` : ''}: ${esc(s)}</div>` : `<div class="d3-text" data-dk-box data-d3-line="" style="width:${W}px;font-size:20px;line-height:34px;color:#5E574D"><i>(${esc(s)})</i></div>`);
MODES.theater = (lv, rng) => {
  const X = B.THEATER;
  const count = (r) => X.lines.filter((l) => l[0] === r).length;
  const props = shuffleUnpatterned(rng, X.props.map((p) => [p, true]).concat(take(rng, X.notProps, 3).map((p) => [p, false])), (p) => p[1]);
  const meta = { props: props.map((p) => p[0] + (p[1] ? '*' : '')) };
  const roleRows = X.roles.map((r, i) => `<div data-d3-item="c${i}" data-d3-key="${count(r)}" style="display:flex;align-items:center;gap:10px;border-top:1.5px solid ${T.creamDeep};padding-top:2px">${label(r, '', 'width:110px')}${box(42, 34)}${small('mal', '', 'width:30px')}${writeRow(IW - 110 - 42 - 30 - 30, 36)}</div>`).join('');
  const zones = [zone('roles', plain(`${head('1. Wie oft spricht jede Rolle? Zähle im Theaterheft. Schreibe dahinter, wer spielt.')}<div style="display:flex;gap:10px">${small('Rolle', '', 'width:110px')}${small('So oft spricht sie:', '', 'width:110px')}${small('Es spielt:')}</div>${roleRows}`))];
  zones.push(zone('mine', plain(lv === 1 ? `${head('2. Meine Rolle: der Jäger. Das ist eine kleine Rolle.')}${small('Markiere deine Sätze im Theaterheft mit einem Textmarker. Unterstreiche Wörter, die du betonst.')}` : `${fieldRow('2. Meine große Rolle:', 380, 40, 175)}${small('Markiere deine Sätze im Theaterheft mit einem Textmarker. Unterstreiche Wörter, die du betonst.')}`)));
  zones.push(zone('props', plain(`${head('3. Welche Dinge braucht ihr auf der Bühne? Kreuze an.')}<div data-d3-item="props" data-d3-multi="1" data-d3-key="${props.map((p) => (p[1] ? 1 : 0)).join('')}" style="display:grid;grid-template-columns:repeat(3,1fr);gap:4px 12px">${props.map(([p, ok]) => opt(p, ok)).join('')}</div>`)));
  zones.push(grow(zone('plan', fillCard(`${head('4. Unser Probenplan')}${['Probe 1: den Text mit verteilten Rollen lesen', 'Probe 2: mit Betonung sprechen', 'Probe 3: mit Bewegungen auf der Bühne', 'Probe 4: alles zusammen, mit den Dingen'].map((s) => `<div style="display:flex;align-items:center;gap:8px">${tick(22)}${label(s, '', 'width:420px')}${small('am')}${writeRow(120, 32)}</div>`).join('')}`))));
  const half = Math.ceil(X.lines.length / 2);
  const heft = [childPage('Theaterheft: ' + X.title, `<span class="l2-big" data-dk-box style="font-family:'Baloo 2',cursive;font-size:26px;line-height:32px;color:${T.teal}">${esc(X.title)}</span>${small(X.sub + ' · Rollen: ' + X.roles.join(', '))}` + X.lines.slice(0, half).map(lineHtml).join(''), 'text'),
    childPage('Theaterheft: ' + X.title + ' (Fortsetzung)', X.lines.slice(half).map(lineHtml).join('') + small('Ende'), 'text')];
  if (lv === 3) heft.push(childPage('Unsere eigene Schlussszene', plain(`${head('Schreibe einen neuen Schluss. Was passiert, als der Jäger zurückkommt?')}${small('Schreibe so: Rollenname (Regieanweisung): Das sagt die Rolle.')}${Array.from({ length: 6 }, () => `<div style="display:flex;align-items:flex-end;gap:8px">${writeRow(140, 44)}${writeRow(IW - 148, 44)}</div>`).join('')}`, '', 'l2-card', 'gap:6px'), 'write'));
  return { html: zones.join(''), meta, extraPages: heft.concat([teacherPage('Ein kleines Theaterstück', [
    { label: 'So arbeitet die Klasse', text: 'Lesen Sie das Stück mit verteilten Rollen. Die Kinder zählen, wie oft jede Rolle spricht (Zeilen mit dem Rollennamen; die Regieanweisungen in Klammern spricht niemand). Sie verteilen die Rollen, markieren ihre Sätze und unterstreichen Wörter, die sie betonen. ' + (lv === 1 ? 'Auf Stufe 1 übernehmen sie die kleine Rolle des Jägers.' : 'Sie übernehmen eine große Rolle: die Erzählerin, den Löwen oder die Maus.') + ' Geprobt wird in vier Schritten.' + (lv === 3 ? ' Auf Stufe 3 schreiben die Kinder eine eigene Schlussszene.' : '') },
    { label: 'Lösungen dieser Seite', text: X.roles.map((r) => `${r}: ${count(r)}-mal`).join('\n') + '\nAuf die Bühne kommen: ' + X.props.join(', ') + '.', pre: true, small: true },
  ])]) };
};

/* ================================================================ G3-690 Lernlandkarte */
MODES.lernlandkarte = (lv) => {
  const mw = IW, mh = lv === 1 ? 430 : 330;
  const map = A.islands(mw, mh);
  const labels = map.centres.map((c, i) => `<div style="position:absolute;left:${Math.round(c.x - 75)}px;top:${Math.round(c.y - 20)}px;width:150px;height:40px;display:flex;align-items:center;justify-content:center;text-align:center;font-family:'Nunito',sans-serif;font-weight:800;font-size:14px;line-height:17px;color:${T.ink}" data-d3-isle-label="${i}">${esc(B.INSELN[i])}</div>`).join('');
  const key = [[C.codeGreen, 'Das kann ich sicher.'], [C.codeYellow, 'Das kann ich schon ein bisschen.'], [C.codeRed, 'Das übe ich noch.']];
  const zones = [zone('map', plain(`${head('Meine Lernlandkarte: Deutsch in Klasse 3')}<div data-dk-box style="position:relative;width:${mw}px;height:${mh}px;line-height:0">${map.svg}${labels}</div><div style="display:flex;gap:16px">${key.map(([c, t]) => `<div style="display:flex;align-items:center;gap:6px">${art(A.swatch(c))}<span class="d3-label" data-dk-box style="font-size:14px">${esc(t)}</span></div>`).join('')}</div>`))];
  const sh = lv === 3 ? 36 : 40;
  if (lv >= 2) zones.push(zone('sentences', plain(`${fieldRow('Ich habe gelernt, dass', IW, sh, 185)}${writeRows(lv === 2 ? 2 : 1, IW, sh, 1)}${fieldRow('Geholfen hat mir', IW, sh, 140)}${writeRow(IW, sh)}${fieldRow('Ich möchte noch üben', IW, sh, 170)}${writeRow(IW, sh)}`)));
  if (lv === 3) zones.push(zone('tip', plain(`${head('Mein Tipp für die neue 3. Klasse:')}${writeRows(1, IW, 40, 1)}`)));
  if (lv === 1) zones.push(zone('one', plain(`${fieldRow('Darauf bin ich stolz:', IW, 40, 170)}${writeRows(2, IW, 40, 1)}${fieldRow('Das hat mir am meisten Spaß gemacht:', IW, 40, 290)}${writeRow(IW, 40)}`)));
  const last = zones.length - 1; zones[last] = grow(zones[last]).replace('padding:6px 14px;">', 'padding:6px 14px;flex:1 1 auto;justify-content:space-between">');
  return { html: zones.join(''), meta: { map: 'Lernlandkarte' + (lv === 1 ? ' ausmalen' : lv === 2 ? ' mit Sätzen' : ' mit Sätzen und Tipp') }, extraPages: [teacherPage('Meine Lernlandkarte', [
    { label: 'So arbeitet die Klasse', text: 'Am Ende des Schuljahres schauen die Kinder zurück. Jede Insel steht für ein Thema des Deutschunterrichts in Klasse 3. Die Kinder malen jede Insel in der Farbe an, die zu ihnen passt: grün (Das kann ich sicher), gelb (Das kann ich schon ein bisschen) oder rot (Das übe ich noch). Es gibt kein Richtig oder Falsch.' + (lv >= 2 ? ' Dann schreiben sie zu den Satzanfängen.' : '') + (lv === 3 ? ' Zum Schluss schreiben sie einen Tipp für die Kinder, die nach den Ferien in die 3. Klasse kommen.' : '') + ' Besprechen Sie die Karten im Einzelgespräch.' },
  ])] };
};

module.exports = { MODES, featuresOf, KIND_NAME, rhymeEnd };
