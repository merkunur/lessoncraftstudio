/**
 * lit-de-3b-1.js — the first eleven modes of Batch DE-3b (German Klasse 3, Daily Teaching System Stage F-3, 2026-12-07;
 * lines de-3-254 … de-3-264 of lcs-stage-d/stage-f/batch-de-3b/LINES.md):
 *   G3-670 vorwissen        Vor dem Lesen (Fledermäuse): 1 a reading goal to tick and five statements, ja/nein before
 *                           and stimmt/stimmt nicht after reading; 2 the KWL table in Stichwörtern; 3 and the questions
 *                           the text leaves open, with where to look
 *   G3-671 markieren        Beim Lesen (Biber): 1 two paragraphs, the key words for the reading goal circled from
 *                           chips and „here is the answer“ ticked; 2 all four paragraphs, the answer paragraph named;
 *                           3 and a margin note per paragraph
 *   G3-672 wiedergeben      Nach dem Lesen (Eichhörnchen): three paragraphs without headings; 1 the heading of each from
 *                           a list with one that fits none; 2 own headings and the key sentence; 3 and a summary; the
 *                           Stichwortzettel and „Am interessantesten fand ich …“ on every level
 *   G3-673 textsorten       informieren, anleiten, regeln: 1 three texts, 2 six, 3 six and an own class rule
 *   G3-674 quellen          Wo finde ich Informationen? six sources, 1 four questions, 2 eight, 3 eight and an own one
 *   G3-675 sachtextschreiben a cluster and eight fact cards to cut out and sort; the writing page (1 copy, 2 own words,
 *                           3 and own facts from a Kinderlexikon)
 *   G3-676 buchauswahl      four covers with Klappentexte; 1 interests and a choice, 2 and why, 3 and a real book
 *   G3-677 buchvorstellung  the Buchvorstellung planner: 1 starters, 2 keyword cards, 3 and a Buchkiste
 *   G3-678 gespraech        the literary talk about „Der Zettel in der Eiche“: 1 one impulse card, 2 two, 3 and a
 *                           classmate's thought carried on
 *   G3-679 figurbrief       a letter to Lotta: 1 feeling words circled, 2 the thought bubble and the heart, 3 and the
 *                           letter
 *   G3-680 hoerbuch         the Hörprotokoll: 1 tick and draw, 2 and the noises, 3 and hearing against reading
 * Every closed item carries its key (data-d3-key, never printed); where answers stand is drawn by the seeded rng and
 * gated over 400 seeds a level (qa/verify-f-de-3b.js). Texts and facts: data/literacy/lit-de-3b.js.
 */
'use strict';
const K = require('./lit-de-3b-kit.js');
const A = require('./lit-de-3b-art.js');
const B = require('../../data/literacy/lit-de-3b.js');
const { T, C, W, IW, esc, card, row, col, head, small, label, wrap, text, art, pic, picBox, box, drawBox, num, letter, writeRow, writeRows, fieldRow, tick, opt, chip, zone, teacherPage, childPage, take, shuffleUnpatterned, L2A } = K;
const MODES = {};
const LETTERS = 'ABCDEFGH';
/** the copy number of the page (1, 2, 3 …) */
const vNo = (ctx) => Math.max(1, Number((ctx && (ctx.seedVariant || ctx.variant)) || 1));

/** a reading text of its own page: title, pictures, Zwischenüberschriften (or numbered paragraphs) */
function textPage(pageTitle, title, pics, parts, opts = {}) {
  const top = `<div style="display:flex;align-items:center;gap:14px">${pics.map((p) => picBox(p, 70)).join('')}<span class="l2-big" data-dk-box style="font-family:'Baloo 2',cursive;font-size:26px;line-height:32px;color:${T.teal}">${esc(title)}</span></div>`;
  const body = parts.map((p, i) => {
    const h = opts.numbered ? `<div style="display:flex;align-items:center;gap:8px">${num(i + 1)}${opts.headed ? `<span class="l2-head" data-dk-box style="font-size:19px;line-height:24px">${esc(p[0])}</span>` : ''}</div>` : `<span class="l2-head" data-dk-box style="font-size:19px;line-height:24px">${esc(p[0])}</span>`;
    return `<div data-d3-part="${i + 1}" style="display:flex;flex-direction:column;gap:3px">${h}${text(esc(p[1]), W, opts.size || 17, opts.lh || 27)}</div>`;
  }).join('');
  return childPage(pageTitle, top + body, 'text');
}

/* ================================================================ G3-670 Vor dem Lesen: Fledermäuse */
MODES.vorwissen = (lv, rng) => {
  const X = B.FLEDER;
  const topCard = card(`${X.pics.map((p) => picBox(p, 64)).join('')}<div style="display:flex;flex-direction:column;gap:2px">${small('Der Sachtext')}<span class="l2-big" data-dk-box style="font-family:'Baloo 2',cursive;font-size:24px;line-height:30px;color:${T.teal}">${esc(X.title)}</span>${small('Den Text findest du auf Seite 2. Lies ihn erst, wenn die Aufgabe es sagt.')}</div>`,
    W, 'auto', 'data-d3-texttitle="1"', 'display:flex;align-items:center;gap:12px;padding:6px 14px', 'l2-card l2-cream l2-lead');
  const zones = [zone('title', topCard)];
  const meta = {};
  if (lv === 1) {
    const goals = card(`${head('1. Mein Leseziel: Kreuze an, was du wissen willst.')}${X.goals.map((g) => `<div style="display:flex;align-items:center;gap:8px">${tick(22)}${label(g)}</div>`).join('')}`,
      W, 'auto', 'data-d3-goals="1"', 'display:flex;flex-direction:column;gap:4px;padding:6px 14px');
    // five statements, two or three of them true by the text; never in a pattern
    let picks;
    for (let t = 0; t < 400; t++) { picks = take(rng, X.claims, 5); const n = picks.filter((c) => c[2]).length; if (n >= 2 && n <= 3) break; }
    picks = shuffleUnpatterned(rng, picks, (c) => c[2]);
    meta.claims = picks.map((c) => c[0] + (c[2] ? '*' : ''));
    const cw = { pic: 56, sent: 236, before: 128, after: 210 };
    const heads = `<div style="display:flex;align-items:flex-end;gap:10px;padding:0 2px"><span style="width:${cw.pic + cw.sent + 10}px"></span>${wrap('Vor dem Lesen: Das glaube ich', cw.before, 13, 16, '', 'color:' + T.teal)}${wrap('Nach dem Lesen: Das steht im Text', cw.after, 13, 16, '', 'color:' + T.teal)}</div>`;
    const rows = picks.map(([s, p, tf], i) => `<div style="display:flex;align-items:center;gap:10px;padding:3px 2px;border-top:1.5px solid ${T.creamDeep}">${picBox(p, cw.pic)}${wrap(esc(s), cw.sent, 16, 20, 'data-d3-claim="1"')}` +
      `<div style="display:flex;gap:12px;width:${cw.before}px">${['ja', 'nein'].map((w) => `<span class="d3-opt" data-dk-box>${L2A.tickBox(22)}<span class="d3-optw">${w}</span></span>`).join('')}</div>` +
      `<div data-d3-item="c${i}" data-d3-key="${tf ? 'stimmt' : 'stimmt nicht'}" style="display:flex;gap:12px;width:${cw.after}px">${opt('stimmt', tf)}${opt('stimmt nicht', !tf)}</div></div>`).join('');
    zones.push(zone('goals', goals));
    zones.push(zone('claims', card(`${head('2. Kreuze vor dem Lesen an: ja oder nein. 3. Lies den Text. Kreuze dann rechts an.')}${heads}${rows}`, W, 'auto', '', 'display:flex;flex-direction:column;gap:3px;padding:6px 12px;flex:1 1 auto;justify-content:space-between'), 'display:flex;flex:1 1 auto'));
    zones.push(zone('learned', card(`${head('4. Das habe ich Neues gelernt:')}${writeRow(IW, 42)}`, W, 'auto', '', 'display:flex;flex-direction:column;gap:2px;padding:6px 14px')));
  } else {
    // numbered columns: K/W/L are the English letters (know, want, learned), German pages name the columns
    const cols = [['1', 'Das weiß ich schon', 'Vor dem Lesen'], ['2', 'Das will ich wissen', 'Vor dem Lesen'], ['3', 'Das habe ich gelernt', 'Nach dem Lesen']];
    const cwid = Math.floor((W - 2 * 8) / 3);
    const nRows = lv === 2 ? 10 : 6;
    const kwl = cols.map(([k, t, when]) => card(`<div style="display:flex;align-items:center;gap:6px">${letter(k)}<span class="l2-head" data-dk-box style="font-size:16px">${esc(t)}</span></div>${small(when + ': Stichwörter')}${writeRows(nRows, cwid - 24, 42, 2)}`,
      cwid, 'auto', `data-d3-kwl="${k}"`, 'display:flex;flex-direction:column;gap:3px;padding:6px 10px;flex:1 1 auto')).join('');
    zones.push(zone('goal', card(`${fieldRow('Mein Leseziel:', IW, 42, 130)}`, W, 'auto', '', 'padding:4px 14px')));
    zones.push(zone('kwl', `<div style="display:flex;gap:8px;align-items:stretch;flex:1 1 auto">${kwl}</div>`, 'display:flex;flex:1 1 auto'));
    if (lv === 3) zones.push(zone('open', card(`${head('Diese Fragen beantwortet der Text nicht:')}${writeRows(2, IW, 42, 2)}${fieldRow('Hier kann ich nachsehen:', IW, 42, 205)}`, W, 'auto', '', 'display:flex;flex-direction:column;gap:2px;padding:6px 14px')));
    meta.kwl = lv === 2 ? 'K W L in Stichwörtern' : 'K W L, offene Fragen und wo ich nachsehe';
    meta.goal = 'eigenes Leseziel';
  }
  const tParts = [
    { label: 'So arbeitet die Klasse', text: lv === 1
      ? 'Die Kinder lesen zuerst nur die Überschrift und schauen die Bilder an. Sie kreuzen ein Leseziel an und kreuzen bei jedem Satz an, was sie vor dem Lesen glauben. Dabei gibt es kein Richtig oder Falsch. Erst dann lesen sie den Text auf Seite 2 und kreuzen rechts an, was im Text steht. Sprechen Sie am Ende darüber: Wo haben wir uns geirrt? Wo hat uns der Text überrascht?'
      : 'Die Kinder lesen zuerst nur die Überschrift und schauen die Bilder an. Sie schreiben ein Leseziel auf und füllen die Spalten 1 (Das weiß ich schon) und 2 (Das will ich wissen) in Stichwörtern aus. Erst dann lesen sie den Text auf Seite 2 und füllen die Spalte 3 (Das habe ich gelernt). Vergleichen Sie dann die Spalten 1 und 3: Was wussten wir schon? Was war neu? Was war falsch?' + (lv === 3 ? ' Zum Schluss schreiben die Kinder ihre Fragen auf, die der Text nicht beantwortet, und überlegen, wo sie nachsehen können: im Kinderlexikon, in einem Sachbuch über Fledermäuse, mit einer Kindersuchmaschine oder bei einer Naturschutzgruppe.' : '') },
  ];
  if (lv === 1) tParts.push({ label: 'Lösungen dieser Seite (nach dem Lesen)', text: meta.claims.map((c) => `${c.replace('*', '')} – ${c.endsWith('*') ? 'stimmt' : 'stimmt nicht'}`).join('\n'), pre: true, small: true });
  if (lv === 3) tParts.push({ label: 'Fragen, die der Text nicht beantwortet (Beispiele)', text: 'Wie alt werden Fledermäuse? Wie schwer ist eine Fledermaus? Wie groß ist die größte Fledermaus der Welt? Wie viele Mücken frisst eine Fledermaus in einer Nacht?', small: true });
  return { html: zones.join(''), meta, extraPages: [textPage('Der Text: ' + X.title, X.title, X.pics, X.parts), teacherPage('Vor dem Lesen: Was weiß ich schon?', tParts)] };
};

/* ================================================================ G3-671 Beim Lesen: Biber */
MODES.markieren = (lv, rng, ctx) => {
  const X = B.BIBER;
  // the reading goal follows the copy: copies 1, 2, 3 ask three different goals
  const goalId = Object.keys(X.goals)[(vNo(ctx) - 1) % 3];
  const goalIdx = X.parts.findIndex((p) => p.id === goalId);
  const legend = `<div style="display:flex;gap:4px 14px;align-items:center;flex-wrap:wrap">${[['○', 'Schlüsselwörter einkreisen'], ['__', 'unbekannte Wörter unterstreichen']].concat(lv === 1 ? [] : [['?', 'am Rand erklären oder ein Fragezeichen setzen']]).map(([s, t]) => `<span class="d3-label" data-dk-box style="font-size:13px;line-height:16px">${s === '○' ? `<svg width="16" height="16" viewBox="0 0 16 16" style="flex:none;vertical-align:-3px" aria-hidden="true"><circle cx="8" cy="8" r="6.2" fill="none" stroke="${T.coral}" stroke-width="2.2"/></svg>` : `<b style="color:${T.coral};font-size:15px">${esc(s)}</b>`}${esc(t)}</span>`).join('')}</div>`;
  const goalCard = card(`${picBox(X.pic, 62)}<div style="display:flex;flex-direction:column;gap:3px">${small('Mein Leseziel')}<span class="l2-big" data-dk-box data-d3-goal="${goalId}" style="font-size:21px;line-height:26px;color:${T.teal}">${esc(X.goals[goalId])}</span>${legend}</div>`,
    W, 'auto', '', 'display:flex;align-items:center;gap:12px;padding:6px 14px', 'l2-card l2-cream l2-lead');
  const meta = { goal: X.goals[goalId] };
  const textW = lv === 1 ? IW : 452, margW = IW - textW - 12;
  const para = (p, n, extra) => {
    const margin = lv === 1 ? '' : `<div data-d3-margin="1" style="display:flex;flex-direction:column;gap:2px;width:${margW}px;border-left:2px dashed ${T.grid};padding-left:8px">${small('Am Rand: erklären oder ein Fragezeichen')}${writeRows(lv === 3 ? 3 : 4, margW - 10, 38, 1)}${lv === 3 ? small('Darum geht es:') + writeRows(1, margW - 10, 38) : ''}</div>`;
    return card(`<div style="display:flex;align-items:center;gap:8px">${num(n)}${small('Absatz ' + n)}</div><div style="display:flex;gap:12px;align-items:flex-start">${text(esc(p.text), textW, 16, lv === 1 ? 24 : 25, `data-d3-para="${p.id}"`)}${margin}</div>${extra || ''}`,
      W, 'auto', '', 'display:flex;flex-direction:column;gap:4px;padding:6px 14px');
  };
  const zones = [zone('goal', goalCard)];
  const extraPages = [];
  if (lv === 1) {
    const partnerId = rng.pick(X.partner[goalId]);
    const shown = rng.shuffle([goalId, partnerId]);
    meta.parts = shown.map((id) => id + (id === goalId ? '*' : ''));
    shown.forEach((id, k) => {
      const p = X.parts.find((x) => x.id === id);
      const isGoal = id === goalId;
      const chips = shuffleUnpatterned(rng, p.chips.key.map((w) => [w, isGoal]).concat(p.chips.not.map((w) => [w, false])), (c) => c[1]);
      const chipsHtml = `<div data-d3-item="k${k}" data-d3-multi="1" data-d3-key="${chips.map((c) => (c[1] ? 1 : 0)).join('')}" style="display:flex;flex-wrap:wrap;gap:8px;align-items:center">${small('Kreise die Wörter ein, die dein Leseziel beantworten:')}${chips.map((c) => chip(c[0], c[1])).join('')}</div>`;
      const yn = `<div data-d3-item="a${k}" data-d3-key="${isGoal ? 'ja' : 'nein'}" style="display:flex;align-items:center;gap:12px">${label('Hier steht die Antwort auf mein Leseziel:')}${opt('ja', isGoal)}${opt('nein', !isGoal)}</div>`;
      zones.push(zone('para' + (k + 1), para(p, k + 1, chipsHtml + yn)));
    });
    zones.push(zone('unknown', card(`${head('Diese Wörter kenne ich nicht:')}${writeRow(IW, 32)}`, W, 'auto', '', 'display:flex;flex-direction:column;gap:2px;padding:6px 14px;flex:1 1 auto;justify-content:space-between'), 'display:flex;flex:1 1 auto'));
  } else {
    meta.parts = X.parts.map((p, i) => (i + 1) + (p.id === goalId ? '*' : ''));
    zones.push(zone('para1', para(X.parts[0], 1)));
    zones.push(zone('para2', para(X.parts[1], 2)));
    zones.push(zone('answer', card(`<div data-d3-item="where" data-d3-key="${goalIdx + 1}" style="display:flex;align-items:center;gap:10px">${label('Die Antwort auf mein Leseziel steht in Absatz')}${box(46, 40, 'data-d3-answerbox="1"')}${small('Absatz 3 und 4 stehen auf Seite 2.')}</div>`, W, 'auto', '', 'padding:6px 14px;flex:1 1 auto;display:flex;align-items:center'), 'display:flex;flex:1 1 auto'));
    extraPages.push(childPage('Der Biber – Seite 2', para(X.parts[2], 3) + para(X.parts[3], 4) + card(`${head('Diese Wörter kenne ich jetzt:')}${writeRows(2, IW, 42, 2)}`, W, 'auto', '', 'display:flex;flex-direction:column;gap:2px;padding:6px 14px'), 'text'));
  }
  const hard = (lv === 1 ? X.parts.filter((p) => meta.parts.some((m) => m.startsWith(p.id))) : X.parts).flatMap((p) => p.hard);
  extraPages.push(teacherPage('Beim Lesen: Schlüsselwörter markieren', [
    { label: 'So arbeitet die Klasse', text: 'Lesen Sie das Leseziel gemeinsam. Die Kinder lesen jeden Absatz zweimal: beim ersten Mal lesen sie nur, beim zweiten Mal markieren sie. Schlüsselwörter sind die Wörter, die die Antwort auf das Leseziel tragen. Die Kinder kreisen nur Wörter ein, die das Leseziel beantworten, höchstens fünf in einem Absatz; steht die Antwort nicht im Absatz, kreisen sie nichts ein. Unbekannte Wörter unterstreichen sie und erklären sie am Rand oder setzen ein Fragezeichen. Klären Sie die Fragezeichen danach gemeinsam.' + (lv === 3 ? ' Zum Schluss schreiben die Kinder neben jeden Absatz in wenigen Wörtern, worum es geht.' : '') },
    { label: 'Lösungen dieser Seite', text: lv === 1
      ? meta.parts.map((m, k) => { const id = m.replace('*', ''); const p = X.parts.find((x) => x.id === id); return `Absatz ${k + 1}: ${m.endsWith('*') ? 'ja. Schlüsselwörter: ' + p.chips.key.join(', ') : 'nein. Kein Wort beantwortet das Leseziel.'}`; }).join('\n')
      : `Die Antwort steht in Absatz ${goalIdx + 1}.`, pre: true, small: true },
    { label: 'Die schwierigen Wörter', text: hard.map((w) => `${w}: ${X.explain[w]}`).join('\n'), pre: true, small: true },
  ]));
  return { html: zones.join(''), meta, extraPages };
};

/* ================================================================ G3-672 Nach dem Lesen: Eichhörnchen */
MODES.wiedergeben = (lv, rng) => {
  const X = B.HOERNCHEN;
  const meta = {};
  const zones = [];
  let headList = '';
  if (lv === 1) {
    const lure = rng.pick(X.lures);
    const list = rng.shuffle(X.heads.map((h, i) => [h, i]).concat([[lure, -1]]));
    meta.heads = list.map(([h, i]) => LETTERS[list.indexOf(list.find((x) => x[0] === h))] + ':' + h + (i < 0 ? ' (passt nicht)' : ''));
    headList = card(`${head('Diese Zwischenüberschriften stehen zur Wahl. Eine passt zu keinem Absatz.')}<div style="display:grid;grid-template-columns:1fr 1fr;gap:4px 14px">${list.map(([h], k) => `<div style="display:flex;align-items:center;gap:8px">${letter(LETTERS[k])}${label(h, `data-d3-head="${LETTERS[k]}"`)}</div>`).join('')}</div>`,
      W, 'auto', '', 'display:flex;flex-direction:column;gap:5px;padding:6px 14px', 'l2-card l2-cream');
    zones.push(zone('heads', headList));
    X.parts.forEach((p, i) => {
      const k = list.findIndex((x) => x[1] === i);
      zones.push(zone('para' + (i + 1), card(`<div data-d3-item="h${i}" data-d3-key="${LETTERS[k]}" style="display:flex;align-items:center;gap:8px">${num(i + 1)}${label('Zwischenüberschrift: Buchstabe')}${box(42, 36, 'data-d3-answerbox="1"')}</div>${text(esc(p), IW, 16, 24)}`,
        W, 'auto', '', 'display:flex;flex-direction:column;gap:4px;padding:6px 14px')));
    });
  } else {
    meta.heads = 'eigene Zwischenüberschriften';
    meta.keywords = 'die wichtigsten Wörter unterstreichen';
    X.parts.forEach((p, i) => {
      zones.push(zone('para' + (i + 1), card(`<div style="display:flex;align-items:flex-end;gap:8px">${num(i + 1)}${fieldRow('Zwischenüberschrift:', W - 64, 40, 170)}</div>${text(esc(p), IW, 16, 25)}`,
        W, 'auto', '', 'display:flex;flex-direction:column;gap:4px;padding:6px 14px')));
    });
  }
  zones.unshift(zone('title', `<div style="display:flex;align-items:center;gap:10px">${picBox(X.pic, 56)}<span class="l2-big" data-dk-box style="font-family:'Baloo 2',cursive;font-size:24px;line-height:30px;color:${T.teal}">${esc(X.title)}</span></div>`));
  // the Stichwortzettel and the own view (and the summary of Stufe 3) on the second page
  const spick = card(`${head('Mein Stichwortzettel: fünf Stichwörter zum Eichhörnchen')}<div style="display:flex;flex-direction:column;gap:2px">${[1, 2, 3, 4, 5].map((n) => `<div style="display:flex;align-items:flex-end;gap:8px">${num(n)}${writeRow(W - 70, 42)}</div>`).join('')}</div>`, W, 'auto', '', 'display:flex;flex-direction:column;gap:4px;padding:6px 14px');
  const view = card(`${head('Meine Meinung')}${fieldRow('Am interessantesten fand ich', IW, 42, 236)}${writeRow(IW, 42)}`, W, 'auto', '', 'display:flex;flex-direction:column;gap:2px;padding:6px 14px');
  const summ = lv === 3 ? card(`${head('Fasse den Text in drei Sätzen zusammen: ein Satz zu jedem Absatz.')}${writeRows(5, IW, 42, 2)}`, W, 'auto', '', 'display:flex;flex-direction:column;gap:2px;padding:6px 14px') : '';
  // Stufe 1 and 2: the child retells with the Stichwortzettel; the partner ticks what it heard (Stufe 3 writes a summary instead)
  const partner = lv === 3 ? '' : card(`${head('Erzähle einem Partnerkind mit deinem Stichwortzettel, was du über das Eichhörnchen weißt. Dein Partnerkind kreuzt an:')}<div style="display:flex;flex-direction:column;gap:4px">${['Du hast erzählt, wie das Eichhörnchen aussieht.', 'Du hast erzählt, was das Eichhörnchen frisst.', 'Du hast erzählt, wie das Eichhörnchen wohnt.', 'Du hast in ganzen Sätzen erzählt.', 'Du hast nur kurz auf den Stichwortzettel geschaut.'].map((c) => `<div style="display:flex;align-items:center;gap:8px">${tick(22)}${label(c, '', 'font-size:15px')}</div>`).join('')}</div>`, W, 'auto', '', 'display:flex;flex-direction:column;gap:6px;padding:8px 14px')
    + card(`${head('Das möchte ich noch über das Eichhörnchen wissen:')}${writeRows(2, IW, 42, 2)}`, W, 'auto', '', 'display:flex;flex-direction:column;gap:2px;padding:6px 14px');
  const extraPages = [childPage('Das Eichhörnchen – Seite 2', spick + view + summ + partner, 'write')];
  extraPages.push(teacherPage('Nach dem Lesen: Wichtiges wiedergeben', [
    { label: 'So arbeitet die Klasse', text: (lv === 1 ? 'Die Kinder lesen den ganzen Text. Dann lesen sie die vier Zwischenüberschriften und schreiben über jeden Absatz den Buchstaben der passenden Überschrift. Eine Überschrift bleibt übrig: Zu ihr steht nichts im Text.' : 'Die Kinder lesen den ganzen Text und finden für jeden Absatz eine eigene Zwischenüberschrift. Sie unterstreichen in jedem Absatz die Wörter, die das Wichtigste sagen.') + ' Auf Seite 2 schreiben sie fünf Stichwörter auf den Stichwortzettel. Mit dem Stichwortzettel erzählen sie einem Partnerkind, was sie über das Eichhörnchen wissen, ohne in den Text zu schauen.' + (lv === 3 ? ' Zum Schluss fassen sie den Text in drei Sätzen zusammen.' : '') },
    { label: 'Lösungen dieser Seite', text: lv === 1
      ? X.parts.map((p, i) => `Absatz ${i + 1}: ${meta.heads.find((h) => h.split(':')[1] === X.heads[i]).split(':')[0]} (${X.heads[i]})`).join('\n') + `\nÜbrig bleibt: ${(([l, h]) => `${l} (${h})`)(meta.heads.find((h) => / \(passt nicht\)$/.test(h)).replace(' (passt nicht)', '').split(':'))}`
      : 'Mögliche Zwischenüberschriften: ' + X.heads.join(' / ') + '\nDie wichtigsten Wörter (Beispiel):\n' + X.keywords.map((k, i) => `Absatz ${i + 1}: ${k.join(', ')}`).join('\n'), pre: true, small: true },
  ]));
  return { html: zones.join(''), meta, extraPages };
};

/* ================================================================ G3-673 Texte informieren, leiten an oder regeln */
MODES.textsorten = (lv, rng) => {
  const kinds = ['info', 'anleit', 'regel'];
  const per = lv === 1 ? 1 : 2;
  let picks = [];
  for (const k of kinds) picks = picks.concat(take(rng, B.TEXTSORTEN.filter((t) => t[1] === k), per));
  // the order never runs info, anleit, regel (the legend's order) and never puts two of a kind side by side twice
  for (let t = 0; t < 200; t++) { const s = rng.shuffle(picks.slice()); if (s.map((x) => x[1]).join() !== (per === 1 ? kinds : kinds.flatMap((k) => [k, k])).join()) { picks = s; break; } }
  const meta = { texts: picks.map((p) => p[2] + ':' + p[1]) };
  const legend = card(`${kinds.map((k) => `<div style="display:flex;align-items:center;gap:6px">${art(A.KIND_ICON[k](34))}<span class="d3-label" data-dk-box style="font-size:14px">${esc(B.TEXTSORT_KINDS[k])}</span></div>`).join('')}${wrap('informiert: erklärt, wie etwas ist. · leitet an: sagt Schritt für Schritt, was du tun sollst. · regelt: sagt, was man muss, darf oder nicht darf.', 330, 13, 16, '', 'color:#5E574D')}`,
    W, 'auto', '', 'display:flex;align-items:center;gap:14px;padding:5px 12px', 'l2-card l2-cream');
  const cw = per === 1 ? W : Math.floor((W - 10) / 2);
  const tcard = (p, i) => {
    const [id, kind, title, lines] = p;
    const body = lines.map((l) => `<div>${esc(l)}</div>`).join('');
    // the options are the three signs of the legend (tick box + sign); the legend names them
    const opts = kinds.map((k) => `<span class="d3-opt" data-dk-box data-d3-opt="${k}" data-d3-right="${k === kind ? 1 : 0}" aria-label="${esc(B.TEXTSORT_KINDS[k])}">${L2A.tickBox(22)}${A.KIND_ICON[k](30)}</span>`).join('');
    return card(`<div style="display:flex;align-items:center;gap:6px">${num(i + 1)}<span class="l2-head" data-dk-box style="font-size:16px;white-space:normal">${esc(title)}</span></div>${text(body, cw - 22, per === 1 ? 15 : 13, per === 1 ? 21 : 17, `data-d3-ttext="${id}"`)}<div data-d3-item="t${i}" data-d3-key="${kind}" style="display:flex;gap:22px;margin-top:auto">${opts}</div>`,
      cw, 'auto', `data-d3-tcard="${id}"`, 'display:flex;flex-direction:column;gap:4px;padding:5px 10px');
  };
  const cards = picks.map(tcard);
  const grid = per === 1 ? `<div style="display:flex;flex-direction:column;gap:8px;flex:1 1 auto;justify-content:space-between">${cards.join('')}</div>`
    : `<div style="display:grid;grid-template-columns:${cw}px ${cw}px;grid-auto-rows:auto;gap:8px 10px;flex:1 1 auto;align-content:space-between">${cards.join('')}</div>`;
  const zones = [zone('legend', legend), zone('texts', grid, 'display:flex;flex:1 1 auto')];
  if (lv === 1) zones.push(zone('marks', card(`${head('Unterstreiche in der Anleitung die Wörter, die sagen, was du tun sollst.')}${head('Unterstreiche in den Regeln alle Formen von müssen und dürfen (musst, darfst …) und „erlaubt“.')}`, W, 'auto', '', 'display:flex;flex-direction:column;gap:2px;padding:6px 14px')));
  const extraPages = [];
  if (lv === 3) extraPages.push(childPage('Unsere Klassenregel', card(`${head('Schreibe einen kurzen Regeltext mit zwei oder drei Regeln für eure Klasse, zum Beispiel für die Leseecke oder die Garderobe.')}${small('Ein Regeltext sagt, was man muss, darf oder nicht darf. Gib ihm eine Überschrift.')}${fieldRow('Überschrift:', IW, 44, 110)}${writeRows(7, IW, 44, 3)}`, W, 'auto', '', 'display:flex;flex-direction:column;gap:4px;padding:8px 14px'), 'write'));
  extraPages.push(teacherPage('Texte informieren, leiten an oder regeln', [
    { label: 'So arbeitet die Klasse', text: 'Besprechen Sie die drei Zeichen: Die Glühbirne steht für Texte, die informieren (sie erklären, wie etwas ist). Das Werkzeug steht für Texte, die anleiten (sie sagen Schritt für Schritt, was man tun soll, oft mit Nummern und Befehlsformen wie „Falte“, „Lege“). Das Schild steht für Texte, die regeln (sie sagen, was man muss, darf oder nicht darf). Die Kinder lesen jeden Text und kreuzen das passende Zeichen an. Danach unterstreichen sie die Merkmale.' + (lv === 3 ? ' Zum Schluss schreiben sie einen kurzen Regeltext mit zwei oder drei Regeln für die Klasse.' : '') },
    { label: 'Lösungen dieser Seite', text: picks.map((p, i) => `${i + 1}. ${p[2]}: ${B.TEXTSORT_KINDS[p[1]]}`).join('\n'), pre: true, small: true },
  ]));
  return { html: zones.join(''), meta, extraPages };
};

/* ================================================================ G3-674 Wo finde ich Informationen? */
MODES.quellen = (lv, rng) => {
  const X = B.QUELLEN;
  const srcs = rng.shuffle(X.sources.slice());
  const L = (id) => LETTERS[srcs.findIndex((s) => s.id === id)];
  const qs = take(rng, X.questions, lv === 1 ? 4 : 8);
  const meta = { questions: qs.map((q) => q[0]) };
  // the sources in two columns (a source's name and what it does must be readable at print size)
  const sw = Math.floor((W - 24 - 8) / 2);
  const srcHtml = `<div style="display:grid;grid-template-columns:repeat(2,${sw}px);gap:5px 8px">${srcs.map((s, i) => card(`${letter(LETTERS[i])}${art(A.SOURCE_ICON[s.id](40))}<div style="display:flex;flex-direction:column;gap:0">${label(s.name, '', 'font-size:15px')}${wrap(esc(s.does), sw - 108, 13, 16, '', 'color:#5E574D')}</div>`, sw, 'auto', `data-d3-source="${s.id}"`, 'display:flex;align-items:center;gap:7px;padding:4px 8px', 'l2-card l2-cream')).join('')}</div>`;
  const qw = lv === 1 ? IW : Math.floor((IW - 12) / 2);
  const qRow = (q, i) => {
    const key = q[1].map(L).sort().join('');
    return `<div data-d3-item="q${i}" data-d3-key="${key}" data-d3-sources="${q[1].join(' ')}" style="display:flex;align-items:center;gap:6px;width:${qw}px">${num(i + 1)}${wrap(esc(q[0]), qw - 134, 14, 18, '', 'flex-shrink:0')}${box(42, 38)}${box(42, 38)}</div>`;
  };
  const qHtml = lv === 1 ? `<div style="display:flex;flex-direction:column;gap:8px">${qs.map(qRow).join('')}</div>`
    : `<div style="display:grid;grid-template-columns:${qw}px ${qw}px;gap:6px 12px">${qs.map(qRow).join('')}</div>`;
  const zones = [zone('sources', card(`${head('Diese Quellen gibt es:')}${srcHtml}`, W, 'auto', '', 'display:flex;flex-direction:column;gap:4px;padding:6px 10px')),
    zone('questions', card(`${head('Wo findest du die Antwort? Schreibe ein oder zwei Buchstaben in die Kästchen.')}${qHtml}`, W, 'auto', '', 'display:flex;flex-direction:column;gap:6px;padding:6px 14px'))];
  zones.push(zone('why', card(`${head('Begründe eine Wahl.')}<div style="display:flex;gap:14px">${fieldRow('Bei Frage', 200, 40, 80)}${fieldRow('nehme ich die Quelle', IW - 214, 40, 165)}</div>${fieldRow('weil', IW, 40, 40)}${writeRow(IW, 40)}`,
    W, 'auto', '', 'display:flex;flex-direction:column;gap:2px;padding:6px 14px;flex:1 1 auto;justify-content:space-between'), 'display:flex;flex:1 1 auto'));
  const extra = [];
  if (lv >= 2) extra.push(childPage('Nachschlagen', card(`${head('Schlage eine Frage von Seite 1 im Kinderlexikon nach, die das Kinderlexikon beantworten kann.')}${fieldRow('Frage Nummer:', 260, 44, 130)}${fieldRow('Titel des Buches:', IW, 44, 150)}${fieldRow('Seite:', 220, 44, 60)}${label('Das habe ich gefunden:')}${writeRows(4, IW, 44, 2)}`, W, 'auto', 'data-d3-cite="1"', 'display:flex;flex-direction:column;gap:5px;padding:8px 14px')
    + (lv === 3 ? card(`${head('Meine eigene Frage')}${writeRows(2, IW, 44, 2)}${fieldRow('Hier suche ich:', IW, 44, 130)}${label('Das habe ich herausgefunden:')}${writeRows(3, IW, 44, 2)}`, W, 'auto', 'data-d3-own="1"', 'display:flex;flex-direction:column;gap:5px;padding:8px 14px') : ''), 'write'));
  const name = (id) => X.sources.find((s) => s.id === id).name;
  const extraPages = extra.concat([teacherPage('Wo finde ich Informationen?', [
    { label: 'So arbeitet die Klasse', text: 'Stellen Sie die sechs Quellen vor, am besten mit echten Beispielen aus der Schulbücherei. Fragen Sie: Was weiß ein Kinderlexikon, was ein Radio nicht weiß? Die Kinder lesen jede Frage und schreiben den Buchstaben von ein oder zwei passenden Quellen in die Kästchen. Eine Wahl begründen sie. ' + (lv >= 2 ? 'Auf Seite 2 schlagen sie eine Frage in einem echten Kinderlexikon nach und schreiben den Titel und die Seite auf: So geben sie ihre Quelle an.' + (lv === 3 ? ' Dann stellen sie eine eigene Frage und suchen die Antwort.' : '') : '') },
    { label: 'Gut passende Quellen (die Buchstaben dieser Seite)', text: qs.map((q, i) => `${i + 1}. ${q[0]} – ${q[1].map((id) => L(id) + ' ' + name(id)).join(', ')}`).join('\n') + '\nNennt ein Kind eine andere Quelle und begründet sie gut, ist das auch richtig.', pre: true, small: true },
  ])]);
  return { html: zones.join(''), meta, extraPages };
};

/* ================================================================ G3-675 Einen Sachtext schreiben */
MODES.sachtextschreiben = (lv, rng, ctx) => {
  // the animal follows the copy: copies 1, 2, 3 write about three different animals
  const animalId = Object.keys(B.FAKTEN)[(vNo(ctx) - 1) % 3];
  const X = B.FAKTEN[animalId];
  // the cut cards: never two of one branch side by side in a row of four (a pair that sits together gives itself away)
  let cards = rng.shuffle(X.cards.slice());
  for (let t = 0; t < 400 && cards.some((c, i) => i % 4 !== 0 && c[1] === cards[i - 1][1]); t++) cards = rng.shuffle(X.cards.slice());
  const meta = { animal: X.name, cards: cards.map((c) => c[1]).join(' ') };
  const sw = 140, sh = 104, CW = W - 24;
  const branch = (b) => card(`<span class="l2-head" data-dk-box data-d3-branch="${b}" style="font-size:17px">${esc(b)}</span><div style="display:flex;gap:8px">${[0, 1].map(() => `<div class="d3-glue" data-dk-box style="width:${sw}px;height:${sh}px"><span class="l2-small" style="color:${T.inkSoft}">hier aufkleben</span></div>`).join('')}</div>`,
    sw * 2 + 8 + 24, 'auto', '', 'display:flex;flex-direction:column;gap:4px;padding:5px 12px');
  const lines = A.svg(CW, 46, [[0.25, 2], [0.75, 2], [0.25, 44], [0.75, 44]].map(([x, y]) => `<path d="M${CW / 2} 23 L${x * CW} ${y}" stroke="${T.teal}" stroke-width="3" stroke-linecap="round"/>`).join('') + `<ellipse cx="${CW / 2}" cy="23" rx="120" ry="21" fill="${T.tealSoft}" stroke="${T.teal}" stroke-width="3"/><text x="${CW / 2}" y="30" text-anchor="middle" font-family="Baloo 2, cursive" font-weight="700" font-size="20" fill="${T.teal}">${esc(X.art)}</text>`, 'data-d3-cluster="1"');
  const [b1, b2, b3, b4] = B.BRANCHES;
  const cluster = `<div style="display:flex;flex-direction:column;gap:0">${row(branch(b1) + branch(b2), 10, 'justify-content:space-between')}${art(lines)}${row(branch(b3) + branch(b4), 10, 'justify-content:space-between')}</div>`;
  const cutCards = `<div style="display:grid;grid-template-columns:repeat(4,${sw}px);gap:8px 10px;justify-content:space-between">${cards.map((c, i) => `<div class="d3-cut" data-dk-box data-d3-item="f${i}" data-d3-key="${c[1]}" data-d3-card="1" style="width:${sw}px;height:${sh}px;display:flex;align-items:center;padding:4px 7px">${wrap(esc(c[0]), sw - 18, 15, 18, '', 'font-weight:700')}</div>`).join('')}</div>`;
  const zones = [
    zone('cluster', card(`${head('1. Sortiere: Klebe jede Karte an den passenden Ast.')}${cluster}`, W, 'auto', '', 'display:flex;flex-direction:column;gap:4px;padding:6px 10px', 'l2-card l2-cream')),
    zone('cards', card(`<div style="display:flex;align-items:center;gap:6px">${art(L2A.scissors())}${head('Schneide die acht Karten aus.')}</div>${cutCards}`, W, 'auto', '', 'display:flex;flex-direction:column;gap:6px;padding:6px 10px;flex:1 1 auto;justify-content:space-between'), 'display:flex;flex:1 1 auto'),
    zone('steps', card(`${head('2. Schreibe deinen Sachtext auf Seite 2.')}${small('Eine Überschrift · zu jedem Ast ein Absatz mit Zwischenüberschrift · ein Bild mit Bildunterschrift')}`, W, 'auto', '', 'display:flex;flex-direction:column;gap:2px;padding:6px 14px')),
  ];
  const rowsPer = lv === 1 ? 2 : 2;
  const section = (b) => `<div style="display:flex;flex-direction:column;gap:1px">${fieldRow('Zwischenüberschrift:', IW, 38, 170)}${writeRows(rowsPer, IW, 40, 1)}</div>`;
  const pictureRow = `<div style="display:flex;gap:12px;align-items:flex-end">${drawBox(200, lv === 3 ? 110 : 150, 'Mein Bild')}<div style="display:flex;flex-direction:column;gap:2px;flex:1 1 auto">${label('Bildunterschrift:')}${writeRow(IW - 212, 40)}</div></div>`;
  const own = lv === 3 ? `<div style="display:flex;flex-direction:column;gap:1px">${label('Das habe ich im Kinderlexikon gefunden:')}${writeRows(2, IW, 40, 1)}</div>` : '';
  const page2 = card(`${fieldRow('Überschrift:', IW, 40, 110)}${small(lv === 1 ? 'Schreibe die Sätze von den Karten ab, immer zwei unter die passende Zwischenüberschrift.' : 'Schreibe zu jedem Ast einen Absatz mit eigenen Worten.')}${B.BRANCHES.map(section).join('')}${own}${pictureRow}`, W, 'auto', '', 'display:flex;flex-direction:column;gap:4px;padding:6px 14px');
  const extraPages = [childPage(`Mein Sachtext: ${X.name}`, page2, 'write'), teacherPage('Einen Sachtext schreiben', [
    { label: 'So arbeitet die Klasse', text: `Die Kinder schneiden die acht Faktenkarten aus und kleben jede an den passenden Ast: Aussehen (wie das Tier aussieht), Nahrung (was es frisst), Lebensraum (wo es lebt und wohnt) und Besonderes (was es Besonderes kann oder tut). Zu jedem Ast gehören zwei Karten. Auf Seite 2 schreiben sie daraus einen Sachtext: zu jedem Ast einen Absatz mit Zwischenüberschrift. ` + (lv === 1 ? 'Auf dieser Stufe schreiben sie die Sätze ab.' : 'Sie schreiben mit eigenen Worten.') + (lv === 3 ? ' Dazu suchen sie im Kinderlexikon eine weitere Tatsache über das Tier.' : '') + ' Zum Schluss malen sie ein Bild und schreiben eine Bildunterschrift.' },
    { label: 'Lösungen dieser Seite', text: B.BRANCHES.map((b) => `${b}: ${X.cards.filter((c) => c[1] === b).map((c) => c[0]).join(' / ')}`).join('\n'), pre: true, small: true },
  ])];
  return { html: zones.join(''), meta, extraPages };
};

/* ================================================================ G3-676 Ein Buch auswählen */
MODES.buchauswahl = (lv, rng) => {
  const books = rng.shuffle(B.BUECHER.slice());
  const cw = Math.floor((W - 3 * 8) / 4);
  const color = (c) => (C[c] || T[c]);
  const meta = { books: books.map((b) => b.id) };
  const cover = (b, i) => card(`<div style="display:flex;align-items:center;gap:6px">${num(i + 1)}${small('Buch ' + (i + 1))}</div>` +
    `<div data-dk-box data-d3-cover="${b.id}" style="box-sizing:border-box;width:${cw - 16}px;border:5px solid ${color(b.color)};border-radius:6px;background:#FFFFFF;display:flex;flex-direction:column;align-items:center;gap:2px;padding:4px">${pic(b.pic, 64)}${wrap(esc(b.title), cw - 30, 14, 17, '', 'text-align:center;font-weight:900')}${wrap(esc(b.author), cw - 30, 12, 15, '', 'text-align:center;color:#5E574D')}</div>` +
    `${small('Klappentext')}${wrap(esc(b.blurb), cw - 16, 13, 16, `data-d3-blurb="${b.id}"`, 'font-weight:600')}`,
    cw, 'auto', '', 'display:flex;flex-direction:column;gap:3px;padding:5px 8px');
  const sachIdx = books.findIndex((b) => b.kind === 'sach');
  const zones = [];
  zones.push(zone('interests', card(`${head('1. Was liest du gern? Kreuze an.')}<div style="display:grid;grid-template-columns:repeat(4,1fr);gap:3px 10px">${B.INTERESSEN.map((x) => `<div style="display:flex;align-items:center;gap:6px">${tick(20)}<span class="d3-label" data-dk-box style="font-size:14px">${esc(x)}</span></div>`).join('')}</div>`, W, 'auto', '', 'display:flex;flex-direction:column;gap:4px;padding:5px 14px', 'l2-card l2-cream')));
  zones.push(zone('books', `<div style="display:flex;gap:8px;align-items:stretch">${books.map(cover).join('')}</div>`));
  const sachItem = `<div data-d3-item="sach" data-d3-key="${sachIdx + 1}" style="display:flex;align-items:center;gap:8px">${label('Ein Buch erklärt Dinge, die es wirklich gibt. Es ist ein Sachbuch: Buch')}${box(42, 36, 'data-d3-answerbox="1"')}</div>`;
  const choose = `<div style="display:flex;align-items:center;gap:8px">${label('Ich wähle Buch')}${box(42, 36)}</div>`;
  const fh = lv === 1 ? 40 : 36;
  const tasks = [sachItem, choose, fieldRow('Das verrät mir das Cover:', IW, fh, 205), fieldRow('Das verrät mir der Klappentext:', IW, fh, 245)];
  if (lv >= 2) tasks.push(fieldRow('Ich wähle das Buch, weil', IW, fh, 200), writeRow(IW, fh));
  zones.push(zone('choice', card(`${head('2. Schau dir die Cover an und lies die Klappentexte. Wähle ein Buch.')}${tasks.join('')}`, W, 'auto', '', 'display:flex;flex-direction:column;gap:3px;padding:6px 14px;flex:1 1 auto;justify-content:space-between'), 'display:flex;flex:1 1 auto'));
  const extraPages = [];
  if (lv === 3) extraPages.push(childPage('Ein echtes Buch aus der Bücherei', card(`${head('Suche in der Bücherei ein Buch, das dich interessiert. Prüfe es wie die Bücher auf Seite 1.')}${fieldRow('Titel:', IW, 44, 60)}${fieldRow('Autorin oder Autor:', IW, 44, 165)}${fieldRow('Das zeigt das Cover:', IW, 44, 165)}${writeRow(IW, 44)}${fieldRow('Das verrät der Klappentext:', IW, 44, 220)}${writeRows(2, IW, 44, 2)}<div style="display:flex;align-items:flex-end;gap:14px">${label('Ich leihe es aus:', '', 'padding-bottom:9px')}${['ja', 'nein,'].map((w) => `<span class="d3-opt" data-dk-box style="margin-bottom:4px">${L2A.tickBox(22)}<span class="d3-optw">${w}</span></span>`).join('')}${fieldRow('weil', IW - 255, 44, 40)}</div>${writeRow(IW, 44)}`, W, 'auto', '', 'display:flex;flex-direction:column;gap:5px;padding:8px 14px'), 'write'));
  extraPages.push(teacherPage('Ein Buch auswählen', [
    { label: 'So arbeitet die Klasse', text: 'Die Kinder kreuzen zuerst an, was sie gern lesen. Dann schauen sie die vier Cover an und lesen die Klappentexte. Fragen Sie: Was verrät das Bild auf dem Cover? Was verrät der Klappentext, was das Cover nicht zeigt? Die Kinder wählen ein Buch, das zu ihnen passt' + (lv >= 2 ? ', und begründen ihre Wahl.' : '.') + ' Die vier Bücher sind ausgedacht; zeigen Sie danach echte Bücher aus der Klassenbücherei.' + (lv === 3 ? ' Auf Seite 2 prüfen die Kinder ein echtes Buch aus der Bücherei.' : '') },
    { label: 'Lösungen dieser Seite', text: `Das Sachbuch ist Buch ${sachIdx + 1} („${books[sachIdx].title}“). Die anderen drei sind Geschichten: ${books.filter((b) => b.kind !== 'sach').map((b) => b.genre + ' („' + b.title + '“)').join(', ')}.`, small: true },
  ]));
  return { html: zones.join(''), meta, extraPages };
};

/* ================================================================ G3-677 Ein Buch vorstellen */
MODES.buchvorstellung = (lv) => {
  const cardsDef = [
    ['Titel und Autorin oder Autor', 'Mein Buch heißt … Es ist von …'],
    ['Die Hauptfiguren', 'Die wichtigsten Figuren sind …'],
    ['Worum geht es? (Verrate nicht das Ende!)', 'Am Anfang … Dann …'],
    ['Meine Lieblingsstelle zum Vorlesen', 'Ich lese auf Seite … vor.'],
    ['Warum ich das Buch empfehle', 'Ich empfehle das Buch, weil …'],
    ['Eine Frage an die Klasse', 'Was glaubt ihr …?'],
  ];
  const cw = Math.floor((W - 10) / 2);
  const nRows = lv === 3 ? 2 : 3;
  const c6 = cardsDef.map(([t, s], i) => card(`<div style="display:flex;align-items:center;gap:6px">${num(i + 1)}<span class="l2-head" data-dk-box style="font-size:15px;white-space:normal;width:${cw - 56}px">${esc(t)}</span></div>${lv === 1 ? small(s, 'data-d3-starter="1"', 'font-size:14px;color:' + T.teal) : small('Stichwörter:')}${writeRows(nRows, cw - 24, 36, 1)}`,
    cw, 'auto', `data-d3-plancard="${i + 1}"`, 'display:flex;flex-direction:column;gap:2px;padding:5px 10px')).join('');
  const stars = card(`${head('So viele Sterne gebe ich dem Buch:')}<div style="display:flex;gap:6px">${[1, 2, 3, 4, 5].map(() => art(A.star(30))).join('')}</div>`, W, 'auto', '', 'display:flex;align-items:center;gap:14px;padding:4px 14px');
  const checks = ['laut und deutlich sprechen', 'frei sprechen, nur kurz auf die Karten schauen', 'das Buch zeigen', 'die Zuhörer anschauen'];
  const check = card(`${head('Darauf achte ich beim Vorstellen:')}<div style="display:grid;grid-template-columns:1fr 1fr;gap:3px 12px">${checks.map((c) => `<div style="display:flex;align-items:center;gap:6px">${tick(20)}<span class="d3-label" data-dk-box style="font-size:14px">${esc(c)}</span></div>`).join('')}</div>`, W, 'auto', '', 'display:flex;flex-direction:column;gap:3px;padding:5px 14px', 'l2-card l2-cream');
  const zones = [zone('cards', `<div style="display:grid;grid-template-columns:${cw}px ${cw}px;gap:6px 10px">${c6}</div>`), zone('stars', stars), zone('check', check)];
  const extraPages = [];
  if (lv === 3) extraPages.push(childPage('Meine Buchkiste', card(`${head('Packe eine Buchkiste: drei Gegenstände, die zu deinem Buch passen.')}${small('Male jeden Gegenstand und schreibe auf, warum er zum Buch passt.')}${[1, 2, 3].map((n) => `<div style="display:flex;gap:12px;align-items:flex-end">${drawBox(170, 130, 'Gegenstand ' + n)}<div style="display:flex;flex-direction:column;gap:2px;flex:1 1 auto">${fieldRow('Das ist', IW - 182, 40, 60)}${label('Er passt zum Buch, weil')}${writeRow(IW - 182, 40)}</div></div>`).join('')}`, W, 'auto', '', 'display:flex;flex-direction:column;gap:8px;padding:8px 14px'), 'write'));
  const timerRow = `<div style="display:flex;align-items:center;gap:10px">${head('Mein Vortrag dauert höchstens:')}${box(60, 36)}${label('Minuten')}</div>`;
  // Stufe 3: the child also records its practice and a partner's tip (the planner cards are shorter there)
  const practice = lv === 3 ? `<div style="display:flex;align-items:center;gap:12px">${label('So oft habe ich geübt:')}${['1. Mal', '2. Mal', '3. Mal'].map((x) => `<div style="display:flex;align-items:center;gap:6px">${tick(22)}${label(x)}</div>`).join('')}</div>${fieldRow('Tipp von meinem Partnerkind:', IW, 40, 240)}` : '';
  zones.push(zone('timer', card(timerRow + practice, W, 'auto', '', 'display:flex;flex-direction:column;justify-content:space-between;gap:6px;padding:4px 14px;flex:1 1 auto'), 'display:flex;flex:1 1 auto'));
  extraPages.push(teacherPage('Ein Buch vorstellen', [
    { label: 'So arbeitet die Klasse', text: 'Jedes Kind bereitet die Vorstellung eines Buches vor, das es gelesen hat. Die sechs Karten führen durch den Vortrag: Titel und Autorin oder Autor, Hauptfiguren, worum es geht (ohne das Ende zu verraten), eine Lieblingsstelle zum Vorlesen mit Seitenzahl, eine Empfehlung und eine Frage an die Klasse. ' + (lv === 1 ? 'Auf dieser Stufe helfen Satzanfänge.' : 'Die Kinder schreiben nur Stichwörter, keine ganzen Sätze, damit sie frei sprechen.') + ' Für den Vortrag stellen Sie den Klassen-Timer auf drei bis fünf Minuten. Die Checkliste hilft beim Üben.' + (lv === 3 ? ' Auf Stufe 3 bringen die Kinder eine Buchkiste mit drei Gegenständen mit, die sie beim Vortrag zeigen.' : '') },
  ]));
  return { html: zones.join(''), meta: { plan: 'Buchvorstellung: sechs Karten' + (lv === 1 ? ' mit Satzanfängen' : lv === 2 ? ' mit Stichwörtern' : ' und Buchkiste') }, extraPages };
};

/* ================================================================ G3-678 Das literarische Gespräch */
MODES.gespraech = (lv) => {
  const X = B.GESPRAECH;
  const cw = Math.floor((W - 10) / 2);
  const icards = X.impulses.map((q, i) => card(`${num(i + 1)}${wrap(esc(q), cw - 60, 17, 22, '', 'font-weight:800')}`, cw, 'auto', `data-d3-impulse="${i + 1}"`, 'display:flex;align-items:center;gap:10px;padding:8px 12px;min-height:64px', 'l2-card l2-cream l2-lead')).join('');
  const nPick = lv === 1 ? 1 : 2;
  const picks = `<div style="display:flex;align-items:center;gap:8px">${label(nPick === 1 ? 'Ich spreche über Karte' : 'Ich spreche über die Karten')}${Array.from({ length: nPick }, () => box(42, 36)).join('')}</div>`;
  const before = card(`${head('Vor dem Gespräch: Das denke ich')}${picks}${writeRows(4, IW, 40, 1)}`, W, 'auto', '', 'display:flex;flex-direction:column;gap:3px;padding:6px 14px');
  const after = card(`${head('Nach dem Gespräch: Das ist neu für mich')}<div style="display:flex;align-items:flex-end;gap:8px">${fieldRow('Das hat', 300, 40, 60)}${label('gesagt:', '', 'padding-bottom:7px')}</div>${writeRows(lv === 3 ? 2 : 5, IW, 40, 1)}`, W, 'auto', '', 'display:flex;flex-direction:column;gap:3px;padding:6px 14px');
  const zones = [zone('cards', card(`${head('Unsere Gesprächskarten')}<div style="display:grid;grid-template-columns:${cw - 12}px ${cw - 12}px;gap:6px 8px">${icards.replace(new RegExp(`width:${cw}px`, 'g'), `width:${cw - 12}px`)}</div>`, W, 'auto', '', 'display:flex;flex-direction:column;gap:4px;padding:6px 6px')), zone('before', before), zone('after', after)];
  if (lv === 3) zones.push(zone('further', card(`${head('Ich denke den Gedanken eines anderen Kindes weiter.')}${fieldRow('Gedanke von', 330, 40, 110)}${writeRows(1, IW, 40, 1)}`, W, 'auto', '', 'display:flex;flex-direction:column;gap:3px;padding:6px 14px')));
  const last = zones.length - 1; zones[last] = zones[last].replace('style="width:675px;"', 'style="width:675px;display:flex;flex:1 1 auto"').replace('padding:6px 14px">', 'padding:6px 14px;flex:1 1 auto;justify-content:space-evenly">');
  const story = childPage('Die Geschichte: ' + X.title, `<span class="l2-big" data-dk-box style="font-family:'Baloo 2',cursive;font-size:26px;line-height:32px;color:${T.teal}">${esc(X.title)}</span>` + X.text.map((p) => text(esc(p), W, 16, 25)).join(''), 'text');
  return { html: zones.join(''), meta: { talk: 'Gespräch: ' + nPick + (nPick === 1 ? ' Karte' : ' Karten') + (lv === 3 ? ' und einen Gedanken weiterdenken' : '') }, extraPages: [story, teacherPage('Das literarische Gespräch', [
    { label: 'So arbeitet die Klasse', text: 'Lesen Sie die Geschichte vor oder lassen Sie sie still lesen. Die Geschichte hat ein offenes Ende: Es gibt keine richtige Antwort auf die Frage, wie es weitergeht. Jedes Kind wählt ' + (nPick === 1 ? 'eine Gesprächskarte' : 'zwei Gesprächskarten') + ' und schreibt vor dem Gespräch seine Gedanken auf. Im Gesprächskreis sprechen die Kinder über die Karten; Sie leiten nur und bewerten nicht. Gesprächsregel: Wir hören zu und beziehen uns aufeinander („Ich denke wie Mia, weil …“, „Ich sehe das anders, weil …“). Nach dem Gespräch schreibt jedes Kind auf, welcher Gedanke eines anderen Kindes neu für es war.' + (lv === 3 ? ' Auf Stufe 3 denken die Kinder diesen Gedanken in zwei Sätzen weiter.' : '') },
    { label: 'Gut zu wissen', text: 'Im Text gibt es Hinweise, aber keine Lösung: Der Zettel ist in Kinderschrift geschrieben, das Bild zeigt ein Haus mit rotem Dach, und vor einem Haus mit rotem Dach steht am Ende der Umzugswagen. Die Krähe ist eine Spur, die in die Irre führen kann. Alle gut begründeten Deutungen sind richtig.', small: true },
  ])] };
};

/* ================================================================ G3-679 Ein Brief an eine Figur */
MODES.figurbrief = (lv, rng) => {
  const X = B.FIGUR;
  const fw = 250, fh = lv === 1 ? 540 : 470, RW = W - fw - 12, RI = RW - 28;
  const fig = A.figure(fw, fh);
  const zones = [];
  const meta = {};
  const right = [];
  if (lv === 1) {
    const words = shuffleUnpatterned(rng, take(rng, X.fit, 3).map((w) => [w, true]).concat(X.notFit.map((w) => [w, false])), (c) => c[1]);
    meta.words = words.map((w) => w[0] + (w[1] ? '*' : ''));
    right.push(card(`${head('Wie fühlt sich Lotta neben der Bühne?')}${small('Kreise alle Gefühlswörter ein, die passen.')}<div data-d3-item="feel" data-d3-multi="1" data-d3-key="${words.map((w) => (w[1] ? 1 : 0)).join('')}" style="display:flex;flex-wrap:wrap;gap:8px">${words.map((w) => chip(w[0], w[1])).join('')}</div>`, RW, 'auto', '', 'display:flex;flex-direction:column;gap:6px;padding:6px 12px'));
    right.push(card(`${head('Schreibe ein passendes Gefühlswort in das Herz. Male in die Denkblase, woran Lotta denkt.')}`, RW, 'auto', '', 'display:flex;flex-direction:column;gap:4px;padding:6px 12px', 'l2-card l2-cream'));
    right.push(card(`${head('Das merke ich im Text daran:')}${writeRows(7, RI, 40, 1)}`, RW, 'auto', '', 'display:flex;flex-direction:column;gap:3px;padding:6px 12px;flex:1 1 auto'));
  } else {
    meta.figure = lv === 2 ? 'Denkblase und Herz füllen' : 'Denkblase, Herz und Brief';
    right.push(card(`${head('Denkblase: Was denkt Lotta?')}${writeRows(4, RI, 40, 1)}`, RW, 'auto', '', 'display:flex;flex-direction:column;gap:3px;padding:6px 12px'));
    right.push(card(`${head('Herz: Wie fühlt sich Lotta?')}${writeRows(6, RI, 40, 1)}`, RW, 'auto', '', 'display:flex;flex-direction:column;gap:3px;padding:6px 12px;flex:1 1 auto'));
  }
  zones.push(zone('moment', card(`${small('Der Augenblick')}${wrap(esc(X.moment), IW, 17, 22, '', 'font-weight:800')}`, W, 'auto', '', 'display:flex;flex-direction:column;gap:2px;padding:5px 14px', 'l2-card l2-cream l2-lead')));
  zones.push(zone('figure', `<div style="display:flex;gap:12px;align-items:stretch;flex:1 1 auto">${card(art(fig.svg), fw, 'auto', '', 'display:flex;align-items:center;justify-content:center;padding:4px')}<div style="display:flex;flex-direction:column;gap:8px;flex:1 1 auto">${right.join('')}</div></div>`, 'display:flex;flex:1 1 auto'));
  if (lv > 1) zones.push(zone('why', card(`${fieldRow('Das merke ich im Text daran:', IW, 40, 225)}${writeRows(2, IW, 40, 1)}`, W, 'auto', '', 'display:flex;flex-direction:column;gap:2px;padding:6px 14px')));
  const story = childPage('Die Geschichte: ' + X.title, `<span class="l2-big" data-dk-box style="font-family:'Baloo 2',cursive;font-size:26px;line-height:32px;color:${T.teal}">${esc(X.title)}</span>` + X.text.map((p) => text(esc(p), W, 16, 25)).join(''), 'text');
  const extraPages = [story];
  if (lv === 3) extraPages.push(childPage('Mein Brief an Lotta', card(`${head('Schreibe Lotta einen Brief. Diese Satzanfänge helfen dir:')}${small('Ich habe gelesen, dass … · An deiner Stelle würde ich … · Ich glaube, du …')}<div style="display:flex;align-items:flex-end;gap:6px">${label('Liebe Lotta,', 'data-d3-greeting="1"', 'font-size:18px;padding-bottom:7px')}</div>${writeRows(9, IW, 44, 2)}<div style="display:flex;flex-direction:column;gap:2px;align-items:flex-end">${fieldRow('Deine oder Dein', 340, 44, 140)}</div>`, W, 'auto', '', 'display:flex;flex-direction:column;gap:5px;padding:8px 14px'), 'write'));
  extraPages.push(teacherPage(lv === 3 ? 'Ein Brief an eine Figur' : 'Wie fühlt sich Lotta?', [
    { label: 'So arbeitet die Klasse', text: 'Lesen Sie die Geschichte gemeinsam. Die Kinder versetzen sich in Lotta in dem Augenblick, als sie neben der Bühne sitzt und gleich vorlesen soll. ' + (lv === 1 ? 'Sie kreisen alle Gefühlswörter ein, die zu diesem Augenblick passen, schreiben eines in das Herz und malen in die Denkblase, woran Lotta denkt.' : 'Sie schreiben in die Denkblase, was Lotta denkt, und in das Herz, wie sie sich fühlt.') + ' Darunter schreiben sie, woran sie das im Text merken (feuchte Hände, das klopfende Herz, „Am liebsten würde sie weglaufen“).' + (lv === 3 ? ' Auf Seite 3 schreiben sie Lotta einen Brief. Nach „Liebe Lotta,“ geht es mit einem kleinen Buchstaben weiter.' : '') },
  ].concat(lv === 1 ? [{ label: 'Lösungen dieser Seite', text: 'Es passen: ' + meta.words.filter((w) => w.endsWith('*')).map((w) => w.replace('*', '')).join(', ') + '. Es passen nicht: ' + meta.words.filter((w) => !w.endsWith('*')).join(', ') + '.', small: true }] : [])));
  return { html: zones.join(''), meta, extraPages };
};

/* ================================================================ G3-680 Ein Hörbuch hören */
MODES.hoerbuch = (lv) => {
  const sym = [['stimmen', 'Stimmen', 'Wer spricht? Wie klingen die Stimmen?'], ['geraeusche', 'Geräusche', lv === 1 ? 'Welche Geräusche hörst du?' : 'Wann hörst du Geräusche? Wie klingen sie?'], ['musik', 'Musik', 'Wann spielt Musik?'], ['erzaehler', 'Erzählerin oder Erzähler', 'Wer erzählt die Geschichte?']];
  const zones = [zone('book', card(`${fieldRow('Das Hörbuch heißt:', IW, 40, 160)}${fieldRow('Es liest:', IW, 40, 80)}`, W, 'auto', '', 'display:flex;flex-direction:column;gap:2px;padding:5px 14px', 'l2-card l2-cream'))];
  const rowsHtml = sym.map(([k, name, q]) => `<div data-d3-sym="${k}" style="display:flex;align-items:center;gap:10px;border-top:1.5px solid ${T.creamDeep};padding-top:3px">${art(A.HOER_ICON[k](44))}<div style="display:flex;flex-direction:column;gap:1px;width:${lv === 1 ? 300 : 210}px">${label(name)}${small(q)}</div>` +
    (lv === 1 ? `<div style="display:flex;align-items:center;gap:6px">${tick(24)}${label('habe ich gehört')}</div>` : writeRow(IW - 54 - 220 - 10, 40)) + '</div>').join('');
  zones.push(zone('symbols', card(`${head(lv === 1 ? 'Kreuze an, was du gehört hast.' : 'Schreibe zu jedem Zeichen ein Stichwort.')}${rowsHtml}`, W, 'auto', '', 'display:flex;flex-direction:column;gap:4px;padding:6px 14px')));
  if (lv >= 2) zones.push(zone('noises', card(`${head('Diese Geräusche habe ich gehört:')}${writeRows(lv === 3 ? 1 : 2, IW, 40, 1)}`, W, 'auto', '', 'display:flex;flex-direction:column;gap:2px;padding:6px 14px')));
  zones.push(zone('scene', `<div style="display:flex;flex:1 1 auto">${drawBox(W, lv === 1 ? 160 : 90, 'Meine Lieblingsszene', '', 'flex:1 1 auto')}</div>`, 'display:flex;flex:1 1 auto'));
  zones.push(zone('compare', card(`${head('Was ist beim Hören anders als beim Lesen?')}${lv === 3 ? small('Schreibe zwei Sätze: einen über das Hören und einen über das Lesen.') : ''}${writeRows(2, IW, 40, 1)}`, W, 'auto', '', 'display:flex;flex-direction:column;gap:2px;padding:6px 14px')));
  return { html: zones.join(''), meta: { protocol: 'Hörprotokoll' + (lv === 1 ? ': ankreuzen und malen' : lv === 2 ? ': Stichwörter und Geräusche' : ': Stichwörter, Geräusche und Vergleich') }, extraPages: [teacherPage('Ein Hörbuch hören', [
    { label: 'So arbeitet die Klasse', text: 'Spielen Sie ein Kapitel eines Hörspiels oder eines Hörbuchs mit Geräuschen und Musik vor (etwa zehn Minuten), zum Beispiel aus der Schulbücherei oder der Stadtbücherei. Klären Sie vorher die vier Zeichen: Stimmen, Geräusche, Musik und die Erzählerin oder der Erzähler. Die Kinder hören zweimal: beim ersten Mal hören sie nur zu, beim zweiten Mal füllen sie das Protokoll aus. Danach malen sie ihre Lieblingsszene. Sprechen Sie zum Schluss darüber, was beim Hören anders ist als beim Lesen: Man hört die Stimmen und Geräusche, kann aber nicht so leicht zurückblättern und bestimmt das Tempo nicht selbst.' },
  ])] };
};

module.exports = { MODES, textPage, LETTERS, vNo };
