/**
 * lit-de-3c-2.js — the last nine modes of Batch DE-3c (German Klasse 3, Daily Teaching System Stage F-3, 2026-12-07;
 * lines de-3-245 … de-3-253 of lcs-stage-d/stage-f/batch-de-3c/LINES.md):
 *   G3-699 spannend        a dull text (every sentence "Dann … ging / sagte") and the toolbox (starters, strong verbs,
 *                          feelings); 1 new starters, 2 and the right strong verb in four sentences, 3 and direct speech
 *                          and a feeling sentence; the rewrite on page 2
 *   G3-700 checkliste      a classmate's draft checked with the story checklist (1 the first four questions, 2 and 3
 *                          all eight); page 2: my own checklist (3: and the goal for the next draft)
 *   G3-701 schreibkonferenz the five steps of the writing conference; 1 and 2 helpful feedback told apart; the fields of
 *                          the conference children (1 smileys and one starter, 2 content and structure, 3 and word
 *                          choice) and the author's decision
 *   G3-702 reinschrift     1 three paragraphs put in order, 2 where the Hauptteil and the Schluss begin, 3 the fair
 *                          copy with a title of one's own; the sheet with a margin on page 2
 *   G3-703 bericht         four pictures of an accident in the schoolyard, the note of the teacher on duty and the
 *                          W-star; 1 the right answers ticked and the gap report, 2 keywords and the words that do not
 *                          belong in a report, 3 keywords; the report on page 2 (2 with starters, 3 for the school paper)
 *   G3-704 leser           one class trip told to two readers (Oma, the parallel class); 1 two sentences each, 2 and 3
 *                          on page 2 (3: and why the texts differ)
 *   G3-705 fundsache       six lost things A–F (rucksacks and caps) that differ in one feature each; 1 two notices
 *                          matched, 2 the description in fields, 3 in whole sentences
 *   G3-706 vorgang         six pictures of sowing cress A–F; 1 the order and the bricks, 2 the steps with order words
 *                          and the material, 3 and a description of a game of one's own on page 2
 *   G3-707 gesprochen      a child tells about the sports day; 1 the spoken words circled, 2 three sentences rewritten,
 *                          3 and the table spoken / written
 * Keys as in lit-de-3c-1.js (data-c3-key, data-c3-multi); texts and facts: data/literacy/lit-de-3c.js.
 */
'use strict';
const K = require('./lit-de-3c-kit.js');
const A = require('./lit-de-3c-art.js');
const B = require('../../data/literacy/lit-de-3c.js');
const M1 = require('./lit-de-3c-1.js');
const { T, C, W, IW, esc, card, row, col, head, small, label, wrap, text, art, pic, picBox, box, num, letter, writeRow, writeRows, fieldRow, tile, tick, opt, chip, zone, teacherPage, childPage, take, shuffleUnpatterned, patterned } = K;
const { LETTERS, vNo, grow, fillCard, plain, item, keyBox, bubble, store, scramble, copyPerm, pageDraw, pageOrders } = M1;
const MODES = {};
/** a writing sheet with a red margin on the left */
const marginRows = (n, h = 44) => `<div style="display:flex;gap:0;width:${IW}px"><div data-c3-margin="1" style="width:46px;flex-shrink:0;border-right:2px solid ${T.coral}"></div><div style="padding-left:8px">${writeRows(n, IW - 54, h, 2)}</div></div>`;
/** a multi item: chips; the key is the 1/0 string of the chips */
const multi = (id, chips) => `<div data-c3-item="${id}" data-c3-multi="1" data-c3-key="${chips.map((c) => (c[1] ? 1 : 0)).join('')}" style="display:flex;flex-wrap:wrap;gap:6px 8px">${chips.map(([w, r]) => chip(w, r)).join('')}</div>`;
/* ================================================================ G3-699 Spannend erzählen */
MODES.spannend = (lv, rng, ctx) => {
  const L = B.LANGWEILIG[(vNo(ctx) - 1) % B.LANGWEILIG.length];
  const meta = { text: L.id };
  const saetze = lv === 3 ? L.saetze.map((x, i) => (L.indirekt && L.indirekt[i + 1]) || x) : L.saetze;
  const dull = card(`${row(`${label('Ein langweiliger Text:', '', 'font-size:15px')}<span class="l2-big" data-dk-box style="font-family:'Baloo 2',cursive;font-size:19px;color:${T.teal}">${esc(L.title)}</span>`, 8)}${text(saetze.map((s, i) => `<span data-c3-satz="${i + 1}"><b style="color:${T.coral}">${i + 1}</b>&nbsp;${esc(s)}</span>`).join(' '), IW, 14.5, lv === 1 ? 21 : 20)}${small('Alle Sätze beginnen mit „Dann“, und die Figuren „gehen“ und „sagen“ nur.')}`,
    W, 'auto', 'data-c3-dull="1"', 'display:flex;flex-direction:column;gap:3px;padding:6px 14px', 'l2-card l2-cream');
  const drawer = (title, words, w) => card(`${label(title, '', 'font-size:14px;color:' + T.teal)}<div style="display:flex;flex-wrap:wrap;gap:4px 5px">${words.map((x) => tile(x)).join('')}</div>`, w, 'auto', '', 'display:flex;flex-direction:column;gap:3px;padding:5px 8px');
  const dw = Math.floor((W - 12) / 3);
  const box3 = `<div style="display:flex;gap:6px;width:${W}px" data-c3-toolbox="1">${drawer('Schublade 1: Satzanfänge', B.WERKZEUG.anfaenge, dw)}${drawer('Schublade 2: treffende Verben', B.WERKZEUG.verben.map((v) => v[1]), dw)}${drawer('Schublade 3: Gefühle', B.WERKZEUG.gefuehle, dw)}</div>`;
  const zones = [zone('text', dull), zone('werkzeug', `${head('Die Werkzeugkiste für spannendes Erzählen')}${box3}`)];
  let verbs = [];
  if (lv >= 2) {
    const vl = ([, r, lures]) => [[r, true]].concat(lures.map((x) => [x, false]));
    verbs = pageDraw(rng, () => take(rng, L.verben, 3), (vs) => vs.map(vl));
    const vo = pageOrders(rng, verbs.map(vl));
    meta.verben = verbs.map((v) => v[1]);
    zones.push(zone('verben', plain(`${head('Welches Verb passt am besten? Kreuze an.')}${verbs.map(([s, r, lures], i) => {
      const o = vo[i];
      return `<div style="display:flex;align-items:center;gap:8px">${num(i + 1)}${wrap(esc(s), 330, 14, 18)}${item('v' + i, r, o, 'gap:12px;flex-wrap:nowrap;margin-left:auto', 20)}</div>`;
    }).join('')}`, '', 'l2-card', 'gap:3px')));
  }
  const tasks = lv === 1 ? ['Beginne die Sätze verschieden: Nimm Satzanfänge aus Schublade 1.', 'Ersetze „Dann“ durch einen Satzanfang aus Schublade 1 und schreibe den Text auf Seite 2 neu.']
    : lv === 2 ? ['Wähle neue Satzanfänge aus Schublade 1.', 'Ersetze „ging“ und „sagte“ durch treffende Verben aus Schublade 2.', 'Schreibe den Text auf Seite 2 neu.']
      : ['Wähle neue Satzanfänge und treffende Verben.', 'Lass zwei Figuren in wörtlicher Rede sprechen, statt nur zu berichten, was sie sagen: „…“, flüsterte …', 'Schreibe einen Satz, der ein Gefühl zeigt (Schublade 3).', 'Schreibe den Text auf Seite 2 neu.'];
  zones.push(grow(zone('auftrag', fillCard(`${head('So machst du den Text spannend:')}${tasks.map((t, i) => (lv === 1 ? row(`${num(i + 1)}${wrap(esc(t), IW - 40, 15, 20)}`, 8, 'align-items:flex-start') : row(`<span class="c3-label" data-dk-box style="color:${T.coral}">${i + 1}.</span>${wrap(esc(t), IW - 30, 14.5, 19)}`, 6, 'align-items:flex-start'))).join('')}${lv === 1 ? `${head('Probiere es zuerst mit Satz 1 und Satz 2:')}${fieldRow('Satz 1:', IW, 40, 64)}${fieldRow('Satz 2:', IW, 40, 64)}` : ''}`, 'data-c3-tasks="1"'))));
  const page2 = card(`${head(`Mein spannender Text: ${L.title}`)}${small('Schreibe in jede Zeile einen Satz. Achte auf die Satzanfänge und die Verben.')}${marginRows(lv === 3 ? 12 : 11)}`, W, 'auto', '', 'display:flex;flex-direction:column;gap:4px;padding:8px 14px');
  return { html: zones.join(''), meta: { ...meta, werkzeug: lv === 1 ? 'Satzanfänge' : lv === 2 ? 'Satzanfänge und Verben' : 'Verben, wörtliche Rede, Gefühle' }, extraPages: [childPage('Mein spannender Text', page2, 'write'),
    teacherPage('Spannend erzählen', [
      { label: 'So arbeitet die Klasse', text: 'Lesen Sie den langweiligen Text gemeinsam vor: Alle Sätze beginnen mit „Dann“, und die Figuren „gehen“ und „sagen“ nur. Die Kinder öffnen die Werkzeugkiste: Schublade 1 macht die Satzanfänge abwechslungsreich, Schublade 2 sagt genau, wie sich jemand bewegt oder spricht, Schublade 3 zeigt Gefühle. Nach „Plötzlich“, „Vorsichtig“ oder „Am Abend“ steht das Verb an zweiter Stelle („Plötzlich hörte Lea …“). Die Kinder schreiben den Text auf Seite 2 neu und lesen sich die alte und die neue Fassung gegenseitig vor.' },
      { label: 'Lösungen dieser Seite', text: verbs.length ? verbs.map((v, i) => `${i + 1}. ${v[1]}`).join('\n') : 'Auf Stufe 1 gibt es keine festen Lösungen: Mehrere Satzanfänge passen. Achten Sie darauf, dass das Verb nach dem neuen Satzanfang an zweiter Stelle steht.', pre: true, small: true },
    ])] };
};

/* ================================================================ G3-700 Checkliste */
MODES.checkliste = (lv, rng) => {
  const E = rng.pick(B.ENTWUERFE);
  const qs = lv === 1 ? B.CHECK.slice(0, 4) : B.CHECK;
  const meta = { entwurf: E.id, fragen: qs.length };
  const draft = card(`${row(`${label('Der Entwurf von ' + E.author + ':', '', 'font-size:15px')}${E.title ? `<span class="l2-big" data-dk-box style="font-family:'Baloo 2',cursive;font-size:18px;color:${T.teal}">${esc(E.title)}</span>` : small('(ohne Überschrift)')}`, 8)}${text(esc(E.text), IW, lv === 1 ? 15 : 14, lv === 1 ? 22 : 20)}`,
    W, 'auto', 'data-c3-draft="1"', 'display:flex;flex-direction:column;gap:3px;padding:6px 14px', 'l2-card l2-cream');
  const ih = lv === 1 ? 50 : 40;
  const rows = qs.map(([id, q], i) => `<div style="display:flex;align-items:center;gap:8px;min-height:${ih}px" data-c3-q="${id}">${art(A.CHECK_ICON[id](lv === 1 ? 40 : 32))}${wrap(esc(q), 300, 15, 19)}${item('c' + i, E.keys[id], [['ja', E.keys[id] === 'ja'], ['noch nicht', E.keys[id] === 'nn']], 'gap:20px;margin-left:auto', 22)}</div>`).join('');
  const zones = [zone('entwurf', draft), grow(zone('liste', fillCard(`${head(`Prüfe den Entwurf von ${E.author} mit der Checkliste. Kreuze an.`)}${rows}`, 'data-c3-checklist="1"')))];
  zones.push(zone('tipp', card(`${label(`Ein Tipp für ${E.author}:`, '', 'font-size:15px;white-space:nowrap')}${writeRow(IW - 150, 40)}`, W, 'auto', '', 'display:flex;align-items:flex-end;gap:8px;padding:4px 14px')));
  const own = qs.map(([id, q]) => `<div style="display:flex;align-items:center;gap:8px" data-c3-own-q="${id}">${art(A.CHECK_ICON[id](30))}${wrap(esc(q), 250, 14, 18)}${tick(22)}${writeRow(IW - 330, 38)}</div>`).join('');
  let p2 = `${head('Meine Checkliste: Prüfe deine eigene Erzählung.')}${small('Kreuze an, was schon gelingt. Schreibe daneben, was du noch ändern willst.')}<div style="display:flex;flex-direction:column;gap:4px">${own}</div>`;
  if (lv === 3) p2 += `${head('Mein Ziel für die nächste Fassung:')}${writeRows(3, IW, 42, 2)}`;
  return { html: zones.join(''), meta: { ...meta, eigene: lv === 3 ? 'mit Überarbeitungsziel' : 'Checkliste' }, extraPages: [childPage('Meine Checkliste', card(p2, W, 'auto', '', 'display:flex;flex-direction:column;gap:5px;padding:8px 14px'), 'check'),
    teacherPage('Die Checkliste für die Erzählung', [
      { label: 'So arbeitet die Klasse', text: 'Die Checkliste fasst zusammen, was eine gute Erzählung braucht. Üben Sie sie zuerst an einem fremden Entwurf: Die Kinder lesen den Entwurf, prüfen Frage für Frage und kreuzen „ja“ oder „noch nicht“ an. „Noch nicht“ heißt: Das kann der Autor beim Überarbeiten verbessern. Danach prüft jedes Kind seine eigene Erzählung auf Seite 2.' + (lv === 1 ? ' Auf Stufe 1 prüfen die Kinder die ersten vier Fragen (Aufbau), auch bei ihrer eigenen Erzählung auf Seite 2.' : '') + (lv === 3 ? ' Auf Stufe 3 schreibt jedes Kind ein Ziel für die nächste Fassung auf.' : '') },
      { label: 'Lösungen dieser Seite', text: qs.map(([id, q], i) => `${i + 1}. ${q} ${E.keys[id] === 'ja' ? 'ja' : 'noch nicht'}`).join('\n'), pre: true, small: true },
    ])] };
};

/* ================================================================ G3-701 Schreibkonferenz */
/** the helps / does-not-help orders of four feedbacks a child cannot read off (not all alike, not alternating), in a
 *  fixed mixed sequence: copy k takes the k-th, so «hilft nicht» never sits at the same places on every copy */
const HELP_ORDERS = ['1101', '0110', '1011', '1100', '0111', '1001', '1110', '0011'];
MODES.schreibkonferenz = (lv, rng, ctx) => {
  const steps = [['vorlesen', 'Das Autorenkind liest vor.'], ['zuhoeren', 'Alle hören genau zu.'], ['loben', 'Die anderen loben zuerst.'], ['tipps', 'Dann geben sie Tipps.'], ['entscheiden', 'Das Autorenkind entscheidet.']];
  const sw = Math.floor((W - 24) / 5);
  const strip = `<div style="display:flex;gap:6px;width:${W}px">${steps.map(([k, t], i) => card(`<div style="display:flex;align-items:center;gap:5px">${num(i + 1)}${art(A.KONF_ICON[k](34))}</div>${wrap(esc(t), sw - 14, 13, 16)}`, sw, 86, `data-c3-step="${k}"`, 'display:flex;flex-direction:column;gap:3px;padding:5px 7px', 'l2-card l2-cream')).join('')}</div>`;
  const zones = [zone('ablauf', `${head('So läuft eine Schreibkonferenz ab:')}${strip}`)];
  const meta = {};
  if (lv < 3) {
    const bits = HELP_ORDERS[(vNo(ctx) - 1 + (lv === 1 ? 3 : 0)) % HELP_ORDERS.length].split('').map(Number);
    const yes = take(rng, B.RUECKMELDUNGEN.filter((r) => r[1]), bits.filter((b) => b).length), no = take(rng, B.RUECKMELDUNGEN.filter((r) => !r[1]), bits.filter((b) => !b).length);
    const s = bits.map((b) => (b ? yes.shift() : no.shift()));   // four feedbacks: not all alike, not strictly alternating (a stricter rule leaves two orders and makes the places tell)
    meta.rueckmeldungen = s.map((r) => (r[1] ? 'hilft' : 'hilft nicht'));
    zones.push(zone('ueben', plain(`${head('Welche Rückmeldung hilft dem Autorenkind? Kreuze an.')}${s.map(([t, h], i) => `<div style="display:flex;align-items:center;gap:8px">${num(i + 1)}${wrap(esc(t), 380, 14, 18)}${item('r' + i, h ? 'hilft' : 'hilft nicht', [['hilft', h], ['hilft nicht', !h]], 'gap:16px;margin-left:auto', 20)}</div>`).join('')}`, '', 'l2-card', 'gap:4px')));
  }
  const cw = Math.floor((W - 8) / 2);
  const rh = 38;
  const kid = (k) => {
    let f = `${label('Konferenzkind ' + k + ':', '', 'font-size:15px;color:' + T.teal)}${fieldRow('Name:', cw - 24, rh, 54)}`;
    if (lv === 1) f += `<div style="display:flex;align-items:center;gap:10px">${small('Mir gefällt die Geschichte:')}${['good', 'mid', 'bad'].map((m) => `<div style="display:flex;align-items:center;gap:3px">${tick(20)}${art(K.L2A.smiley(m, 26))}</div>`).join('')}</div>${small('Mein Tipp: Probier doch …')}${writeRow(cw - 24, rh)}`;
    else f += `${fieldRow('Inhalt:', cw - 24, rh, 58)}${fieldRow('Aufbau:', cw - 24, rh, 64)}${lv === 3 ? fieldRow('Wortwahl:', cw - 24, rh, 80) : ''}`;
    return card(f, cw, 'auto', `data-c3-kid="${k}"`, 'display:flex;flex-direction:column;gap:2px;padding:5px 10px;flex:1 1 auto;justify-content:space-between');
  };
  zones.push(grow(zone('konferenz', `<div style="display:flex;flex-direction:column;gap:6px;flex:1 1 auto">${small('Jedes Konferenzkind schreibt in sein Feld.')}<div style="display:flex;gap:8px;flex:1 1 auto">${kid(1)}${kid(2)}</div></div>`)));
  const take3 = lv === 1 ? ['übernehme ich', 'übernehme ich nicht'] : ['übernehme ich', 'zum Teil', 'übernehme ich nicht'];
  const tipRow = (k) => `<div style="display:flex;align-items:center;gap:14px">${small(lv === 1 ? `Den Tipp von Kind ${k}:` : `Die Tipps von Kind ${k}:`)}${take3.map((x) => `<div style="display:flex;align-items:center;gap:4px">${tick(20)}${small(x)}</div>`).join('')}</div>`;
  const author = card(`${label('Für das Autorenkind:', '', 'font-size:15px;color:' + T.coral)}${tipRow(1)}${tipRow(2)}${lv === 3 ? small('Überarbeite deinen Text mit einer anderen Stiftfarbe.') : ''}${fieldRow('Das ändere ich:', IW, 38, 130)}`,
    W, 'auto', 'data-c3-author="1"', 'display:flex;flex-direction:column;gap:2px;padding:5px 14px', 'l2-card l2-lead');
  zones.push(zone('autor', author));
  return { html: zones.join(''), meta: { ...meta, felder: lv === 1 ? 'Smileys und ein Tipp' : lv === 2 ? 'Inhalt und Aufbau' : 'Inhalt, Aufbau, Wortwahl' }, extraPages: [teacherPage('Die Schreibkonferenz', [
    { label: 'So arbeitet die Klasse', text: 'Drei Kinder bilden eine Konferenz. Das Autorenkind liest seinen Entwurf vor, die anderen hören genau zu. Zuerst sagen sie, was ihnen gefällt, dann geben sie Tipps. Eine Rückmeldung hilft, wenn sie freundlich ist und genau sagt, was gut ist oder was man ändern kann. Die Konferenzkinder schreiben ihre Tipps in ihr Feld. Am Ende entscheidet das Autorenkind selbst, welche Tipps es übernimmt.' + (lv === 3 ? ' Auf Stufe 3 überarbeitet das Autorenkind seinen Text mit einer anderen Stiftfarbe und schreibt auf, was es ändert: So sieht man später, was neu ist.' : '') },
    { label: 'Lösungen dieser Seite', text: meta.rueckmeldungen ? meta.rueckmeldungen.map((r, i) => `${i + 1}. ${r}`).join('\n') : 'Auf dieser Stufe gibt es keine Übung mit festen Lösungen.', pre: true, small: true },
  ])] };
};

/* ================================================================ G3-702 Reinschrift */
MODES.reinschrift = (lv, rng, ctx) => {
  const R = B.REIN[(vNo(ctx) - 1) % B.REIN.length];
  const [h, s] = R.breaks;
  const paras = [R.saetze.slice(0, h - 1), R.saetze.slice(h - 1, s - 1), R.saetze.slice(s - 1)];
  const meta = { story: R.id };
  const names = ['Einleitung', 'Hauptteil', 'Schluss'];
  const zones = [];
  let sol;
  if (lv === 1) {
    const p = copyPerm(ctx, 3);
    meta.order = p.map((x) => x + 1).join('');
    zones.push(zone('titel', row(`${label('Die Geschichte:', '', 'font-size:15px')}<span class="l2-big" data-dk-box style="font-family:'Baloo 2',cursive;font-size:20px;color:${T.teal}">${esc(R.title)}</span>`, 10)));
    zones.push(grow(zone('absaetze', fillCard(`${head('Die Absätze sind durcheinander. Schreibe 1, 2 oder 3 in das Kästchen.')}${p.map((pi, i) => `<div style="display:flex;gap:10px;align-items:flex-start" data-c3-para="${pi}">${keyBox('p' + i, String(pi + 1), 34)}${text(`<span style="display:inline-block;width:28px"></span>${esc(paras[pi].join(' '))}`, IW - 50, 15, 22)}</div>`).join('')}`))));
    zones.push(zone('teile', card(`${small('Ein Absatz beginnt in einer neuen Zeile und ein Stück weiter rechts. So siehst du:')}<div style="display:flex;gap:18px">${names.map((n, i) => label(`${i + 1} = ${n}`, '', 'font-size:15px')).join('')}</div>`, W, 'auto', '', 'display:flex;flex-direction:column;gap:3px;padding:5px 14px', 'l2-card l2-cream')));
    sol = p.map((pi, i) => `Der ${i + 1}. Absatz auf der Seite: ${pi + 1} (${names[pi]})`).join('\n');
  } else {
    if (lv === 2) {
      const runText = R.saetze.map((x, i) => `<sup style="font-size:11px;font-weight:800;color:${T.coral}">${i + 1}</sup>${esc(x)}`).join(' ');
      zones.push(zone('text', card(`${row(`${label('Ein Text ohne Absätze:', '', 'font-size:15px')}<span class="l2-big" data-dk-box style="font-family:'Baloo 2',cursive;font-size:19px;color:${T.teal}">${esc(R.title)}</span>`, 8)}${text(runText, IW, 15, 23)}`, W, 'auto', 'data-c3-run="1"', 'display:flex;flex-direction:column;gap:4px;padding:6px 14px', 'l2-card l2-cream')));
    } else {
      // the model: a short fair copy with its margin, the title in the middle and indented paragraphs
      const model = `<div style="display:flex;width:${IW}px"><div style="width:40px;flex-shrink:0;border-right:2px solid ${T.coral}"></div><div style="display:flex;flex-direction:column;gap:2px;padding-left:10px;width:${IW - 52}px"><span class="l2-big" data-dk-box style="font-family:'Baloo 2',cursive;font-size:18px;color:${T.teal};text-align:center">${esc(R.title)}</span>${paras.map((pp) => text(`<span style="display:inline-block;width:26px"></span>${esc(pp.join(' '))}`, IW - 52, 13.5, 19)).join('')}</div></div>`;
      zones.push(zone('text', card(`${label('So sieht eine Reinschrift aus:', '', 'font-size:15px')}${model}`, W, 'auto', 'data-c3-model="1"', 'display:flex;flex-direction:column;gap:4px;padding:6px 14px', 'l2-card l2-cream')));
    }
    if (lv === 2) {
      zones.push(zone('grenzen', plain(`${head('Wo beginnt ein neuer Absatz? Schreibe die Nummer des Satzes in das Kästchen.')}<div style="display:flex;align-items:center;gap:10px">${label('Der Hauptteil beginnt mit Satz')}${keyBox('h', String(h), 34)}</div><div style="display:flex;align-items:center;gap:10px">${label('Der Schluss beginnt mit Satz')}${keyBox('s', String(s), 34)}</div>`, '', 'l2-card', 'gap:6px')));
      meta.breaks = `${h} und ${s}`;
    } else {
      zones.push(zone('ueberschrift', plain(`${head('Nimm deine eigene Erzählung, die du überarbeitet hast. Denke dir eine Überschrift aus, die neugierig macht.')}${fieldRow('Meine Überschrift:', IW, 42, 150)}`, '', 'l2-card')));
    }
    const rules = [['Rand', 'Lass links einen Rand frei.'], ['Überschrift', 'Schreibe die Überschrift in die Mitte der ersten Zeile.'], ['Absätze', 'Beginne jeden Absatz in einer neuen Zeile und rücke ein.'], ['Schrift', 'Schreibe sauber. Wenn du dich verschreibst, streiche das Wort mit einem Strich durch.']];
    zones.push(grow(zone('regeln', fillCard(`${head('So gelingt die Reinschrift:')}${rules.map(([k, t]) => `<div style="display:flex;align-items:center;gap:8px">${tick(22)}${label(k + ':', '', 'width:110px;font-size:15px;color:' + T.teal)}${wrap(esc(t), IW - 160, 15, 19)}</div>`).join('')}${small('Kreuze an, wenn du es geschafft hast.')}`))));
    sol = lv === 2 ? `Der Hauptteil beginnt mit Satz ${h}, der Schluss mit Satz ${s}.\nEinleitung: Satz 1${h > 2 ? ' bis ' + (h - 1) : ''}; Hauptteil: Satz ${h} bis ${s - 1}; Schluss: Satz ${s}${s < R.saetze.length ? ' bis ' + R.saetze.length : ''}.`
      : 'Keine feste Lösung: Jedes Kind schreibt seine eigene überarbeitete Erzählung ins Reine. Die Geschichte oben zeigt nur, wie eine Reinschrift aussieht.';
  }
  const sheet = card(`${small('Meine Reinschrift. Der rote Strich zeigt den Rand.')}${marginRows(12)}`, W, 'auto', '', 'display:flex;flex-direction:column;gap:4px;padding:8px 14px');
  return { html: zones.join(''), meta: { ...meta, task: lv === 1 ? 'Absätze ordnen' : lv === 2 ? 'Absätze finden' : 'Reinschrift mit eigener Überschrift' }, extraPages: [childPage('Meine Reinschrift', sheet, 'write'),
    teacherPage('Die Reinschrift', [
      { label: 'So arbeitet die Klasse', text: 'Die Reinschrift ist die letzte, saubere Fassung eines Textes. Besprechen Sie die vier Regeln: Rand, Überschrift in der Mitte, Absätze mit Einrücken, saubere Schrift. Ein neuer Absatz beginnt dort, wo ein neuer Teil der Geschichte anfängt: Die Einleitung sagt, wer, wo und wann; der Hauptteil erzählt, was passiert; der Schluss rundet ab. Die Kinder schreiben die Geschichte auf Seite 2 ins Reine.' + (lv === 3 ? ' Auf Stufe 3 schreiben sie ihre eigene überarbeitete Erzählung ins Reine; die Geschichte auf der Seite ist nur ein Muster.' : '') + ' Wer sich verschreibt, streicht das Wort mit einem sauberen Strich durch.' },
      { label: 'Lösungen dieser Seite', text: sol, pre: true, small: true },
    ])] };
};

/* ================================================================ G3-703 Bericht */
const fill = (s, V) => s.replace(/\{k\}/g, V.kind).replace(/\{h\}/g, V.helfer).replace(/\{l\}/g, V.lehrerin).replace(/\{t\}/g, V.tag).replace(/\{a\}/g, V.andererTag).replace(/\{c\}/g, V.klasse);
MODES.bericht = (lv, rng, ctx) => {
  const V = B.BERICHT_VARIANTEN[(vNo(ctx) - 1) % B.BERICHT_VARIANTEN.length];
  const meta = { kind: V.kind };
  const pw = Math.floor((W - 18) / 4), ph = lv === 1 ? 96 : 108;
  const panels = `<div style="display:flex;gap:6px;width:${W}px">${[1, 2, 3, 4].map((n) => `<div style="display:flex;flex-direction:column;gap:2px;align-items:center" data-c3-panel="${n}">${art(A.accident(n, pw, ph))}${num(n)}</div>`).join('')}</div>`;
  const note = card(`${label('Notiz der Pausenaufsicht', '', 'font-size:14px;color:' + T.teal)}${text(esc(`${V.tag}, große Pause, Schulhof: ${V.kind} aus der ${V.klasse} ist hingefallen. ${V.helfer} hat mich geholt. ${V.lehrerin}`), 360, 14, 18)}`, 380, 'auto', 'data-c3-note="1"', 'display:flex;flex-direction:column;gap:1px;padding:5px 10px;background:#FFF8D6');
  const star = `<div style="display:flex;align-items:center;gap:6px">${art(A.wStar(lv === 1 ? 70 : 76))}${wrap('Wer? Was? Wann? Wo? Wie? Warum? Welche Folgen?', 190, 14, 18, '', 'font-weight:800;color:' + T.teal)}</div>`;
  const zones = [zone('bilder', panels), zone('notiz', row(`${note}${star}`, 12, 'justify-content:space-between'))];
  let sol = '';
  if (lv === 1) {
    const wl = ([, , r, lures]) => [[fill(r, V), true]].concat(lures.map((x) => [fill(x, V), false]));
    const qs = pageDraw(rng, () => take(rng, B.W_FRAGEN, 3), (q3) => q3.map(wl));
    const wo = pageOrders(rng, qs.map(wl));
    meta.fragen = qs.map((q) => q[0]);
    zones.push(zone('w', plain(`${head('Kreuze die richtige Antwort an.')}${qs.map(([w, q, r, lures], i) => {
      const o = wo[i];
      return `<div style="display:flex;flex-direction:column;gap:1px">${label(fill(q, V), '', 'font-size:15px')}<div data-c3-item="w${i}" data-c3-key="${esc(fill(r, V))}" style="display:flex;flex-direction:column;gap:1px;padding-left:10px">${o.map(([s, ok]) => opt(s, ok, '', 18)).join('')}</div></div>`;
    }).join('')}`, '', 'l2-card', 'gap:3px')));
    // the gap report: equal blanks, the word box in a drawn order
    const words = [];
    const html = esc(fill(B.LUECKENBERICHT, V)).replace(/\[([^\]]+)\]/g, (_, w) => { const i = words.length; words.push(w); return `<span data-c3-item="l${i}" data-c3-key="${esc(w)}" style="display:inline-block;width:112px;height:20px;border-bottom:2px solid ${T.ink};vertical-align:-4px"></span>`; });
    const sorted = rng.shuffle(words.slice());
    zones.push(grow(zone('lueckenbericht', fillCard(`${head('Der Bericht: Setze die Wörter aus dem Kasten ein.')}${store('Wörter:', sorted, IW, 'border:none;padding:0;background:none')}${text(html, IW, 15, 34)}`, 'data-c3-gaps="1"'))));
    sol = qs.map((q, i) => `${i + 1}. ${fill(q[2], V)}`).join('\n') + '\nLücken: ' + words.join(', ');
  } else {
    const kw = card(`${head('Stichwörter zu den W-Fragen')}${B.W_FRAGEN.map(([w]) => fieldRow(w === 'Folgen' ? 'Welche Folgen?' : w + '?', IW, lv === 2 ? 31 : 38, w === 'Folgen' ? 128 : 78)).join('')}`, W, 'auto', 'data-c3-keywords="1"', 'display:flex;flex-direction:column;gap:1px;padding:5px 14px');
    if (lv === 2) {
      zones.push(zone('stichwoerter', kw));
      const chips = rng.shuffle(B.STREICHEN.weg.map((x) => [x, true]).concat(B.STREICHEN.bleibt.map((x) => [x, false])));
      meta.streichen = B.STREICHEN.weg.length;
      zones.push(grow(zone('muster', fillCard(`${head('Ein Kind aus der ' + V.klasse + ' hat diesen Bericht geschrieben:')}${text(esc(fill(B.MUSTERBERICHT, V)), IW, 14, 20, 'data-c3-muster="1"')}${head('Diese Wörter gehören nicht in einen Bericht. Kreise sie ein.')}${small('Ein Bericht erzählt nur, was passiert ist. Er ist nicht spannend und nennt keine Gefühle.')}${multi('m', chips)}`))));
      sol = 'Einkreisen: ' + B.STREICHEN.weg.join(', ') + '\nNicht einkreisen: ' + B.STREICHEN.bleibt.join(', ');
    } else {
      zones.push(grow(zone('stichwoerter', kw.replace('style="display:flex;flex-direction:column;gap:1px;padding:5px 14px"', 'style="display:flex;flex-direction:column;gap:1px;padding:5px 14px;flex:1 1 auto;justify-content:space-between"'))));
      zones.push(zone('leser', card(`${small('Dein Bericht erscheint in der Schülerzeitung. Die Leser waren nicht dabei: Sie brauchen alle Antworten auf die W-Fragen.')}`, W, 'auto', '', 'padding:5px 14px', 'l2-card l2-lead')));
      sol = 'Keine feste Lösung. Die W-Fragen: ' + B.W_FRAGEN.map(([w, q, r]) => `${w === 'Folgen' ? 'Welche Folgen?' : w + '?'} ${fill(r, V)}`).join(' – ');
    }
  }
  const starters = ['Am …', 'Dabei …', 'Danach …', 'Zum Schluss …'];
  const p2 = card(`${head(lv === 3 ? 'Mein Bericht für die Schülerzeitung' : 'Mein Bericht über den Unfall')}${lv === 2 ? `<div style="display:flex;gap:10px;flex-wrap:wrap">${starters.map((x) => tile(x)).join('')}</div>` : small('Schreibe im Präteritum. Beantworte alle W-Fragen. Lass spannende Wörter und Gefühle weg.')}${fieldRow('Überschrift:', IW, 42, 100)}${marginRows(10)}`, W, 'auto', '', 'display:flex;flex-direction:column;gap:4px;padding:8px 14px');
  const extraPages = lv === 1 ? [] : [childPage('Mein Bericht', p2, 'write')];
  extraPages.push(teacherPage('Ein Bericht', [
    { label: 'So arbeitet die Klasse', text: `Die Bilder zeigen einen Unfall in der großen Pause: ${V.kind} stolpert beim Fangenspielen über eine Schultasche und schürft sich das Knie auf; ${V.helfer} holt die Pausenaufsicht ${V.lehrerin}, die ein Pflaster aufklebt. Besprechen Sie den Unterschied zur Erzählung: Ein Bericht sagt sachlich und in der richtigen Reihenfolge, was passiert ist. Er beantwortet die W-Fragen (Wer? Was? Wann? Wo? Wie? Warum?) und nennt die Folgen; er steht im Präteritum und lässt spannende Wörter und Gefühle weg.` + (lv === 1 ? ' Auf Stufe 1 finden die Kinder die Antworten auf drei W-Fragen und ergänzen einen Lückenbericht.' : '') + (lv === 3 ? ' Auf Stufe 3 schreiben die Kinder für die Schülerzeitung: für Leser, die nicht dabei waren.' : '') },
    { label: 'Lösungen dieser Seite', text: sol, pre: true, small: true },
  ]));
  return { html: zones.join(''), meta: { ...meta, task: lv === 1 ? 'W-Fragen und Lückenbericht' : lv === 2 ? 'Stichwörter und Streichwörter' : 'Bericht für die Schülerzeitung' }, extraPages };
};

/* ================================================================ G3-704 Leser bedenken */
MODES.leser = (lv, rng, ctx) => {
  const E = B.AUSFLUEGE[(vNo(ctx) - 1) % B.AUSFLUEGE.length];
  const meta = { ausflug: E.id };
  const ev = card(`${row(`${label('Das ist passiert:', '', 'font-size:14px')}<span class="l2-big" data-dk-box style="font-family:'Baloo 2',cursive;font-size:19px;color:${T.teal}">${esc(E.name)}</span>`, 8)}<div style="display:flex;gap:10px;align-items:center"><div style="display:grid;grid-template-columns:repeat(2,58px);gap:4px">${E.pics.map((p) => picBox(p, 58)).join('')}</div><div style="display:flex;flex-direction:column;gap:2px">${E.fakten.map((f) => row(`<span style="color:${T.coral};font-weight:900" data-dk-box>•</span>${wrap(esc(f), IW - 160, 14, 18)}`, 6, 'align-items:flex-start')).join('')}</div></div>`,
    W, 'auto', 'data-c3-event="1"', 'display:flex;flex-direction:column;gap:3px;padding:6px 14px', 'l2-card l2-cream');
  const readers = [['oma', 'Oma', 'Oma war nicht dabei. Sie möchte wissen, wie es dir gefallen hat.', A.oma], ['klasse', 'die Klasse 3c', 'Die Klasse 3c möchte nächstes Jahr selbst dorthin fahren.', A.classGroup]];
  const rw = Math.floor((W - 8) / 2);
  const rh = 38;
  const rcard = ([k, n, t, fig]) => card(`<div style="display:flex;align-items:flex-end;gap:8px">${art(fig(k === 'oma' ? 74 : 136, 92))}<div style="display:flex;flex-direction:column;gap:2px">${label('Leser: ' + n, '', 'font-size:15px;color:' + T.teal)}${wrap(esc(t), rw - (k === 'oma' ? 112 : 174), 13.5, 17)}</div></div>` +
    `${small('Was will dieser Leser wissen? Kreuze an.')}<div style="display:flex;flex-direction:column;gap:2px">${B.LESER_FRAGEN.map((q) => `<div style="display:flex;align-items:center;gap:6px">${tick(18)}${small(q, '', 'font-size:13.5px')}</div>`).join('')}</div>` +
    (lv === 1 ? `<div style="display:flex;flex-direction:column;gap:3px;margin-top:auto">${small('Schreibe zwei Sätze für diesen Leser:')}${writeRows(2, rw - 24, rh, 2)}</div>` : `<div style="display:flex;flex-direction:column;gap:3px;margin-top:auto">${small('Deine Stichwörter für diesen Leser:')}${writeRows(2, rw - 24, rh, 2)}</div>`), rw, 'auto', `data-c3-reader="${k}"`, 'display:flex;flex-direction:column;gap:3px;padding:6px 10px;flex:1 1 auto');
  const zones = [zone('ereignis', ev), grow(zone('leser', `<div style="display:flex;gap:8px;flex:1 1 auto">${readers.map(rcard).join('')}</div>`))];
  if (lv > 1) zones.push(zone('hinweis', small('Schreibe auf Seite 2 zwei kurze Texte: einen für Oma und einen für die Klasse 3c.', '', 'padding:0 4px')));
  const extraPages = [];
  if (lv > 1) {
    const box2 = (title, start) => card(`${head(title)}${small('So kannst du beginnen: ' + start)}${writeRows(lv === 3 ? 5 : 6, IW, 42, 2)}`, W, 'auto', '', 'display:flex;flex-direction:column;gap:3px;padding:6px 14px');
    let p = box2('Für Oma: ein Brief', '„Liebe Oma, stell dir vor, …“') + box2('Für die Klasse 3c: ein Tipp', E.id === 'zoo' ? '„Wenn ihr in den Zoo fahrt, …“' : '„Wenn ihr auf den Bauernhof fahrt, …“');
    if (lv === 3) p += card(`${head('Warum sind deine beiden Texte verschieden?')}${writeRows(2, IW, 42, 2)}`, W, 'auto', '', 'display:flex;flex-direction:column;gap:3px;padding:6px 14px', 'l2-card l2-lead');
    extraPages.push(childPage('Zwei Texte für zwei Leser', p, 'write'));
  }
  extraPages.push(teacherPage('Für wen schreibe ich?', [
    { label: 'So arbeitet die Klasse', text: 'Dasselbe Erlebnis klingt anders, je nachdem, wer den Text liest. Oma war nicht dabei und möchte vor allem wissen, wie es war und wie sich das Kind gefühlt hat. Die Parallelklasse plant selbst einen Ausflug: Sie braucht Auskünfte wie den Eintritt, den Weg und was man mitnehmen sollte. Die Kinder kreuzen bei jedem Leser an, was er wissen will, und schreiben dann für jeden Leser einen eigenen Text.' + (lv === 3 ? ' Auf Stufe 3 erklären sie, warum ihre beiden Texte verschieden sind.' : '') },
    { label: 'Lösungen dieser Seite', text: 'Zum Beispiel – Oma: „Wie war es?“, „Wie hast du dich gefühlt?“, „Was war dein schönstes Erlebnis?“, „Welche Tiere gibt es?“; Klasse 3c: „Was kostet der Eintritt?“, „Wie kommt man hin?“, „Was sollte man mitnehmen?“, „Welche Tiere gibt es?“. Manche Fragen passen zu beiden Lesern; wichtig ist, dass die Kinder ihre Wahl begründen.', small: true },
  ]));
  return { html: zones.join(''), meta: { ...meta, task: lv === 1 ? 'zwei Sätze je Leser' : lv === 2 ? 'zwei Texte' : 'zwei Texte und Begründung' }, extraPages };
};

/* ================================================================ G3-705 Fundsache */
/** six lost things: two kinds; per kind one thing and two that differ in one feature each */
function lostThings(rng) {
  const out = [];
  const colorOther = (c) => rng.pick(B.FARBEN.filter((x) => x !== c));
  const musterOther = (m) => rng.pick(['einfarbig', 'streifen', 'punkte'].filter((x) => x !== m));
  // the rucksack
  const r = { kind: 'rucksack', farbe: rng.pick(B.FARBEN), muster: rng.pick(['einfarbig', 'streifen', 'punkte']), stern: rng.next() < 0.5, gross: rng.next() < 0.5 };
  const rF = take(rng, ['farbe', 'muster', 'stern', 'gross'], 2);
  const rv = (f) => ({ ...r, [f]: f === 'farbe' ? colorOther(r.farbe) : f === 'muster' ? musterOther(r.muster) : !r[f] });
  out.push({ ...r, target: true }, { ...rv(rF[0]), diff: rF[0] }, { ...rv(rF[1]), diff: rF[1] });
  const m = { kind: 'muetze', farbe: rng.pick(B.FARBEN), muster: rng.pick(['einfarbig', 'streifen', 'punkte']), bommel: rng.next() < 0.5 };
  const mF = take(rng, ['farbe', 'muster', 'bommel'], 2);
  const mv = (f) => ({ ...m, [f]: f === 'farbe' ? colorOther(m.farbe) : f === 'muster' ? musterOther(m.muster) : !m[f] });
  out.push({ ...m, target: true }, { ...mv(mF[0]), diff: mF[0] }, { ...mv(mF[1]), diff: mF[1] });
  return out;
}
const MUSTER_WORD = { einfarbig: 'einfarbig', streifen: 'gestreift', punkte: 'gepunktet' };
/** the notice: every feature of the thing (so exactly one drawing fits) */
function notice(o, finder) {
  const what = o.kind === 'rucksack' ? 'meinen Rucksack' : 'meine Mütze';
  const pron = o.kind === 'rucksack' ? 'Er' : 'Sie';
  const extra = o.kind === 'rucksack' ? (o.stern ? 'Am Reißverschluss hängt ein gelber Stern.' : 'Am Reißverschluss hängt nichts.') : (o.bommel ? 'Oben hat sie einen weißen Bommel.' : 'Sie hat keinen Bommel.');
  const size = o.kind === 'rucksack' ? ` und ${o.gross ? 'groß' : 'klein'}` : '';
  return `Ich habe ${what} verloren. ${pron} ist ${o.farbe}${size ? ', ' : ' und '}${MUSTER_WORD[o.muster]}${size}. ${extra} ${finder[0]}, Klasse ${finder[1]}`;
}
const matches = (o, x) => o.kind === x.kind && o.farbe === x.farbe && o.muster === x.muster && (o.kind === 'rucksack' ? o.stern === x.stern && o.gross === x.gross : o.bommel === x.bommel);
MODES.fundsache = (lv, rng) => {
  let things;
  for (let t = 0; t < 400; t++) { things = rng.shuffle(lostThings(rng)); const r = things.filter((x) => x.kind === 'rucksack'); if (things.filter((x) => x.target).every((tg) => things.filter((x) => matches(tg, x)).length === 1)) break; }
  const lab = things.map((o, i) => ({ ...o, L: LETTERS[i] }));
  const meta = {};
  const ow = Math.floor((W - 30) / 6);
  const draw = (o) => (o.kind === 'rucksack' ? A.rucksack({ ...o, farbe: B.FARBE_HEX[o.farbe], name: o.farbe }, ow - 8, 92) : A.muetze({ ...o, farbe: B.FARBE_HEX[o.farbe], name: o.farbe }, ow - 8, 92));
  const shelf = `<div style="display:flex;gap:6px;width:${W}px">${lab.map((o) => card(`${letter(o.L)}${art(draw(o))}`, ow, 'auto', `data-c3-thing="${o.L}"`, 'display:flex;flex-direction:column;align-items:center;gap:2px;padding:4px 2px')).join('')}</div>`;
  const zones = [zone('fundkiste', `${head('In der Fundkiste der Schule liegen diese Sachen:')}${shelf}`)];
  const finders = take(rng, B.FINDER, 2);
  let sol;
  if (lv === 1) {
    const tg = rng.shuffle(lab.filter((o) => o.target));
    meta.anzeigen = tg.map((o) => o.kind);
    // a thing like the first notice's, different in one feature: why does it not fit?
    const lure = rng.pick(lab.filter((o) => !o.target && o.kind === tg[0].kind && o.diff));
    const name = finders[0][0], gen = /[sxzß]$/.test(name) ? name + '’' : name + 's';
    const DIFF = { farbe: (a, b) => `eine andere Farbe (${a.farbe} statt ${b.farbe})`, muster: (a, b) => `ein anderes Muster (${MUSTER_WORD[a.muster]} statt ${MUSTER_WORD[b.muster]})`, gross: (a, b) => `eine andere Größe (${a.gross ? 'groß' : 'klein'} statt ${b.gross ? 'groß' : 'klein'})`, stern: (a) => (a.stern ? 'einen Stern am Reißverschluss, der gesuchte Rucksack nicht' : 'keinen Stern am Reißverschluss'), bommel: (a) => (a.bommel ? 'einen Bommel, die gesuchte Mütze nicht' : 'keinen Bommel') };
    const why = { q: `Warum passt ${lure.kind === 'rucksack' ? 'der Rucksack' : 'die Mütze'} ${lure.L} nicht zu ${gen} Anzeige? Schreibe einen Satz.`, a: `${lure.kind === 'rucksack' ? 'Der Rucksack' : 'Die Mütze'} ${lure.L} hat ${DIFF[lure.diff](lure, tg[0])}.` };
    meta.warum = lure.L;
    zones.push(grow(zone('anzeigen', fillCard(`${head('Zwei Kinder suchen ihre Sachen. Welcher Buchstabe passt? Schreibe ihn in das Kästchen.')}${tg.map((o, i) => `<div style="display:flex;gap:10px;align-items:center">${card(text(esc(notice(o, finders[i])), IW - 120, 15, 21), IW - 90, 'auto', `data-c3-notice="${i}"`, 'padding:6px 10px;background:#FFF8D6')}${keyBox('n' + i, o.L, 40)}</div>`).join('')}${head(why.q)}${writeRow(IW, 40)}`))));
    sol = tg.map((o, i) => `Anzeige ${i + 1}: ${o.L}`).join('\n') + `\nWarum nicht ${lure.L}? Zum Beispiel: ${why.a}`;
  } else {
    const mine = rng.pick(lab.filter((o) => !o.target || true));
    meta.gegenstand = mine.kind;
    const fields = ['Was ist es?', 'Farbe:', 'Muster:', 'Form:', 'Größe:', 'Besonderes:'];
    const body = lv === 2 ? `${head(`Du hast ${mine.kind === 'rucksack' ? 'den Rucksack' : 'die Mütze'} ${mine.L} verloren. Fülle die Suchanzeige aus.`)}${fields.map((f) => fieldRow(f, IW, 40, 112)).join('')}${fieldRow('Name und Klasse:', IW, 40, 150)}`
      : `${head(`Du hast ${mine.kind === 'rucksack' ? 'den Rucksack' : 'die Mütze'} ${mine.L} verloren. Schreibe eine Suchanzeige in ganzen Sätzen.`)}${small('Beschreibe so genau, dass man nur deine Sache findet und keine andere aus der Fundkiste.')}${writeRows(6, IW, 42, 2)}`;
    zones.push(grow(zone('anzeige', fillCard(body, 'data-c3-notice="own"'))));
    zones.push(zone('woerter', store('Wörter:', B.FUND_WOERTER.concat(lv === 3 ? ['mit einem Bommel', 'mit einem Stern'] : []))));
    sol = `Zum Beispiel: ${notice(mine, ['(Name)', '(Klasse)']).replace(' (Name), Klasse (Klasse)', '')}`;
  }
  return { html: zones.join(''), meta: { ...meta, task: lv === 1 ? 'Anzeigen zuordnen' : lv === 2 ? 'Anzeige in Feldern' : 'Anzeige in Sätzen' }, extraPages: [teacherPage('Einen Gegenstand beschreiben', [
    { label: 'So arbeitet die Klasse', text: 'Eine Suchanzeige muss so genau sein, dass nur ein Gegenstand passt. In der Fundkiste liegen drei Rucksäcke und drei Mützen. Zu jeder gesuchten Sache liegen zwei ähnliche in der Kiste, die sich jeweils nur in einem Merkmal unterscheiden (Farbe, Muster, Größe, ein Anhänger oder ein Bommel). Die Kinder lesen eine Anzeige Merkmal für Merkmal und streichen alles weg, was nicht passt. Danach beschreiben sie selbst einen Gegenstand: Farbe, Muster, Form, Größe und was ihn besonders macht. Spielen Sie es auch mit echten Fundsachen aus der Schule.' },
    { label: 'Lösungen dieser Seite', text: sol, pre: true, small: true },
  ])] };
};

/* ================================================================ G3-706 Vorgangsbeschreibung */
MODES.vorgang = (lv, rng) => {
  const p = scramble(rng, 6);
  const shown = p.map((si) => B.KRESSE[si]);
  const meta = { order: B.KRESSE.map((s, i) => LETTERS[p.indexOf(i)]).join('') };
  const cw = Math.floor((W - 25) / 6);
  const pics = `<div style="display:flex;gap:5px;width:${W}px">${shown.map((s, i) => card(`${letter(LETTERS[i])}${art(A.kresse(s.id, cw - 8, 92))}`, cw, 'auto', `data-c3-kresse="${s.id}"`, 'display:flex;flex-direction:column;align-items:center;gap:2px;padding:4px 2px')).join('')}</div>`;
  const order = `<div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">${label('Die richtige Reihenfolge:')}${B.KRESSE.map((s, i) => `<div style="display:flex;align-items:center;gap:3px">${num(i + 1)}${keyBox('o' + i, LETTERS[p.indexOf(i)], 34)}</div>`).join('')}</div>`;
  const zones = [zone('bilder', `${head('Kresse säen: Die Bilder sind durcheinander.')}${pics}`), zone('reihenfolge', plain(`${small('Schreibe zu jeder Zahl den Buchstaben des Bildes.')}${order}`, '', 'l2-card'))];
  if (lv === 1) {
    const bricks = rng.shuffle(B.KRESSE.slice());
    zones.push(grow(zone('saetze', fillCard(`${head('Schreibe die Anleitung ab: Nimm die Sätze in der richtigen Reihenfolge.')}<div style="display:flex;flex-wrap:wrap;gap:4px 6px">${bricks.map((b) => `<span class="c3-tile" data-dk-box style="font-size:13.5px">${esc(b.brick)}</span>`).join('')}</div>${writeRows(6, IW, 40, 2)}`))));
  } else {
    zones.push(zone('material', store('Du brauchst:', B.KRESSE_MATERIAL)));
    zones.push(grow(zone('anleitung', fillCard(`${head('Schreibe die Anleitung: Was muss man tun? Beginne jeden Schritt mit dem Wort, das davorsteht.')}${B.REIHENFOLGE.map((w) => fieldRow(w, IW, 40, 112)).join('')}${small('Schreibe in der Du-Form: Lege …, Gieße …, Stelle …')}`))));
  }
  const extraPages = [];
  if (lv === 3) extraPages.push(childPage('Eine Spielanleitung', card(`${head('Beschreibe ein Spiel, das du gut kennst, sodass ein anderes Kind es spielen kann.')}${fieldRow('Name des Spiels:', IW, 42, 140)}${fieldRow('Wie viele Kinder spielen mit?', IW, 42, 235)}${fieldRow('Das brauchst du:', IW, 42, 140)}${head('So geht das Spiel:')}${writeRows(8, IW, 42, 2)}${fieldRow('Wer gewinnt?', IW, 42, 110)}`, W, 'auto', '', 'display:flex;flex-direction:column;gap:3px;padding:8px 14px'), 'write'));
  extraPages.push(teacherPage('Eine Vorgangsbeschreibung', [
    { label: 'So arbeitet die Klasse', text: 'Eine Vorgangsbeschreibung erklärt Schritt für Schritt, wie man etwas macht, sodass ein anderer es nachmachen kann. Sie nennt zuerst das Material und dann die Schritte in der richtigen Reihenfolge; Wörter wie „zuerst“, „danach“ und „zum Schluss“ helfen. Die Bilder zeigen, wie die Kresse wächst: Daran erkennen die Kinder die Reihenfolge. Säen Sie die Kresse danach wirklich: Nach etwa einer Woche kann die Klasse sie ernten und auf ein Butterbrot streuen.' + (lv === 3 ? ' Auf Stufe 3 beschreiben die Kinder auf Seite 2 zusätzlich ein Spiel.' : '') },
    { label: 'Lösungen dieser Seite', text: B.KRESSE.map((s, i) => `${i + 1}. ${LETTERS[p.indexOf(i)]}: ${s.brick}`).join('\n'), pre: true, small: true },
  ]));
  return { html: zones.join(''), meta: { ...meta, task: lv === 1 ? 'ordnen und abschreiben' : lv === 2 ? 'Anleitung mit Reihenfolge' : 'Anleitung und Spielanleitung' }, extraPages };
};

/* ================================================================ G3-707 Gesprochen und geschrieben */
MODES.gesprochen = (lv, rng, ctx) => {
  const S = B.SPORTFEST[(vNo(ctx) - 1) % B.SPORTFEST.length];
  const meta = { kind: S.who };
  const bub = `<div style="display:flex;gap:10px;align-items:flex-start;width:${W}px">${art(A.talker(70, 118, vNo(ctx)))}<div style="display:flex;flex-direction:column;gap:6px">${label(S.who + ' erzählt vom Sportfest:', '', 'font-size:15px;color:' + T.teal)}${S.bubbles.map((b, i) => bubble(esc(b), W - 90, 14.5, 19, `data-c3-bubble="${i}"`, 'left')).join('')}</div></div>`;
  const written = card(`${label('So schreibt ' + S.who + ' es in ' + (S.girl ? 'ihren' : 'seinen') + ' Bericht:', '', 'font-size:15px;color:' + T.teal)}${text(esc(S.written), IW, 15, 22)}`, W, 'auto', 'data-c3-written="1"', 'display:flex;flex-direction:column;gap:2px;padding:6px 14px', 'l2-card l2-cream');
  const zones = [zone('sprechen', bub), zone('schreiben', written)];
  let sol;
  if (lv === 1) {
    const chips = shuffleUnpatterned(rng, S.spoken.map((x) => [x, true]).concat(S.fine.map((x) => [x, false])), (c) => c[1]);
    zones.push(grow(zone('woerter', fillCard(`${head('Welche Wörter sagt man nur beim Sprechen? Kreise sie ein.')}${small('Die anderen Wörter passen auch in einen geschriebenen Text.')}${multi('w', chips)}${head('Schreibe diesen Satz so, wie man ihn aufschreibt: „' + S.rewrite[0] + '“')}${writeRows(2, IW, 42, 2)}`))));
    meta.woerter = S.spoken.length;
    sol = 'Einkreisen: ' + S.spoken.join(', ') + '\nNicht einkreisen: ' + S.fine.join(', ');
  } else {
    zones.push(grow(zone('umschreiben', fillCard(`${head('Schreibe die Sätze so, wie man sie in einem Bericht schreibt.')}${S.rewrite.map((r, i) => `<div style="display:flex;flex-direction:column;gap:1px">${row(`${num(i + 1)}${wrap(esc(r), IW - 40, 14.5, 18)}`, 8, 'align-items:flex-start')}${writeRow(IW, 40)}</div>`).join('')}`))));
    sol = 'Zum Beispiel: Wörter wie ' + S.spoken.map((x) => '„' + x + '“').join(', ') + ' fallen weg; „ham“ wird zu „haben“, „is“ zu „ist“; die Sätze stehen im Präteritum und beginnen nicht alle mit „Und dann“; ' + S.extra;
  }
  const extraPages = [];
  if (lv === 3) {
    const rowsT = [['Wörter wie „äh“ und „halt“', ''], ['Wie fangen die Sätze an?', ''], ['Welche Zeitform steht da?', ''], ['Sind die Sätze ganz?', '']];
    const cw = Math.floor((IW - 200) / 2);
    extraPages.push(childPage('Gesprochen oder geschrieben?', card(`${head('Vergleiche: Was ist beim Sprechen anders als beim Schreiben?')}<div style="display:flex;gap:4px">${card('', 196, 40, '', '', 'l2-card l2-cream')}${['Gesprochen', 'Geschrieben'].map((x) => card(label(x, '', 'font-size:15px'), cw, 40, '', 'display:flex;align-items:center;justify-content:center', 'l2-card l2-cream')).join('')}</div>${rowsT.map(([q]) => `<div style="display:flex;gap:4px">${card(wrap(esc(q), 180, 14, 18), 196, 96, '', 'display:flex;align-items:center;padding:0 8px')}${card(writeRows(2, cw - 16, 40, 2), cw, 96, '', 'padding:2px 8px')}${card(writeRows(2, cw - 16, 40, 2), cw, 96, '', 'padding:2px 8px')}</div>`).join('')}${head('Wann sprichst du so, wann schreibst du so? Schreibe einen Satz.')}${writeRows(2, IW, 42, 2)}`, W, 'auto', '', 'display:flex;flex-direction:column;gap:4px;padding:8px 14px'), 'table'));
  }
  extraPages.push(teacherPage('Gesprochen und geschrieben', [
    { label: 'So arbeitet die Klasse', text: `Lesen Sie die Sprechblasen so vor, wie ${S.who} erzählt, und dann den geschriebenen Anfang. Die Kinder entdecken: Beim Sprechen sagen wir „äh“ oder „halt“, verkürzen Wörter („ham“, „is“), beginnen viele Sätze mit „und dann“ und hören mitten im Satz auf. Beim Schreiben sind die Sätze ganz, die Wörter vollständig, und ein Bericht steht im Präteritum. Beides ist in Ordnung, nur an verschiedenen Stellen: Im Gespräch klingt Schriftsprache steif, in einem Bericht wirkt Sprechsprache unordentlich.` + (lv === 3 ? ' Auf Stufe 3 füllen die Kinder die Vergleichstabelle auf Seite 2 aus.' : '') },
    { label: 'Lösungen dieser Seite', text: sol, pre: true, small: true },
  ]));
  return { html: zones.join(''), meta: { ...meta, task: lv === 1 ? 'Sprechwörter einkreisen' : lv === 2 ? 'Sätze umschreiben' : 'umschreiben und vergleichen' }, extraPages };
};

module.exports = { MODES };
