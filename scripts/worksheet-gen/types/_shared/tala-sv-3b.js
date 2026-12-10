/**
 * tala-sv-3b.js — the speaking and listening pages of Batch SV-3b (Daily Teaching System Stage F-3, 2026-12-09), Swedish
 * årskurs 3, unit Muntliga presentationer och samtal. One mode each:
 *   G3-773 asikt       a question to talk about, the reasons for and against, the talk phrases; the child writes an opinion
 *                      and a reason before the talk and ticks the phrases used after. 1: six ready reasons sorted for or
 *                      against, 2: an own reason, 3: also a reason for the other side
 *   G3-774 lyssna      a listening template (Vem eller vad? Var? Vad hände? Det viktigaste) while the teacher reads a text
 *                      (on the teacher's page). 1: three picture questions and pauses, 2: no pauses, 3: a retelling in
 *                      three written sentences
 *   G3-775 karta       a map of an invented town (start, a school, a shop, a park, a library, a bridge) and directions to
 *                      follow with a pencil; where do you arrive? 1: one turn, 2: two or three turns, 3: two to follow and
 *                      one to write
 *   G3-776 redovisning a plan for a presentation: three stödordskort to cut out (inledning, innehåll, avslutning), the thing
 *                      to show and what to practise. 1: the topic and three questions given, 2: an own topic, 3: also a
 *                      picture page on the computer
 *   G3-777 lyssnarkort a listener card (röst, blick, stödord och bild) and the presenter's own assessment. 1: ticks, 2: a
 *                      comment, 3: the assessment compared with the friends' response
 *   G3-778 tonfall     sentence cards and feeling cards (drawn faces) to cut out; say the sentence with the feeling. 1: three
 *                      of each, 2: six of each, 3: and a written explanation
 * Swedish only; themeless; PDF only.
 */
'use strict';
const K = require('./kit-sv-3b.js');

const { B, hw, tickTable, SVA, SVB, W, T, C, esc, f1, label, readLine, writeRows, tickBox, tickLabel, art, head, soft, facit, vpick, gapBox, pic, picBox, ringGroup, svg, drawBox, labelRow, starterRow, cutPiece } = K;

/* ================================================================ G3-773 Åsikt och skäl i samtal */
function asikt(level, rng, c) {
  const op = vpick(B.OPINION, c);
  const q = soft(`<div style="display:flex;align-items:center;gap:12px;width:100%">${art(K.openSign('fråga', 40))}${readLine(op.q, 18, { maxW: W - 80 })}</div>`, 'flex-shrink:0;padding:3px 12px');
  const phrases = (tick) => soft(`${head(tick ? 'Efter samtalet: kryssa i fraserna du använde.' : 'Samtalsfraser', 15)}<div style="display:flex;flex-wrap:wrap;gap:4px 24px;width:100%">${B.TALK.map((t) => (tick ? tickLabel(t, 'data-s3b-phrase="1"', 15) : label(t, 15))).join('')}</div>`, 'flex-shrink:0;align-items:flex-start;gap:4px');
  let body, rs = [];
  if (level === 1) {
    rs = rng.shuffle(op.reasons.slice());
    body = soft(`${head('Är skälet för eller emot? Ringa in.', 16)}${rs.map(([t, k], i) => `<div data-s3a-item="${esc(t)}" data-s3b-side="${k}" style="display:flex;align-items:center;justify-content:space-between;width:100%;gap:10px"><div style="display:flex;align-items:center;gap:8px">${label(String(i + 1), 15, { color: T.teal })}${readLine(t, 16, { maxW: 440 })}</div><div style="flex-shrink:0">${ringGroup('sida ' + t, [['för', k === 'för'], ['emot', k === 'emot']], 17, '', 8)}</div></div>`).join('')}`, 'flex:1 1 auto;align-items:flex-start;justify-content:space-around;gap:4px');
    body += soft(`${head('Vad tycker du? Välj ett skäl och skriv.', 16)}${starterRow('Jag tycker att', W - 30, 46, 18)}${starterRow('eftersom', W - 30, 46, 18)}`, 'flex-shrink:0;align-items:flex-start;gap:2px');
  } else {
    const tbl = `<div data-dk-box data-s3b-forem="1" style="display:flex;justify-content:space-between;width:${W - 24}px">${['För', 'Emot'].map((h) => `<div style="display:flex;flex-direction:column;align-items:flex-start;gap:2px;width:${(W - 40) / 2}px">${head(h, 17)}${writeRows(level === 2 ? 6 : 4, (W - 40) / 2, 46)}</div>`).join('')}</div>`;
    body = soft(`${head('Före samtalet: vad tycker du och varför?', 16)}${starterRow('Jag tycker att', W - 30, 46, 18)}${starterRow('eftersom', W - 30, 46, 18)}${level === 3 ? `${label('Ett skäl för den andra sidan:', 15, { color: T.teal })}${writeRows(1, W - 30, 46)}` : ''}`, 'flex-shrink:0;align-items:flex-start;gap:2px');
    body += soft(`${head('Under samtalet: skriv skäl som du hör.', 16)}${tbl}`, 'flex:1 1 auto;align-items:flex-start;justify-content:flex-start;gap:2px');
  }
  return {
    html: q + body + phrases(true),
    teach: [{ b: 'Så gör ni:', t: 'samtala i grupper om tre eller fyra. Varje barn säger vad hen tycker och varför. De andra lyssnar och håller med eller säger emot med ett skäl. Använd samtalsfraserna.' },
      ...(level === 1 ? [facit(rs.map(([, k], i) => `${i + 1} ${k}`).join(', ') + '.')] : [])],
    meta: { words: [op.q, 'för', 'emot'] },
  };
}

/* ================================================================ G3-774 Lyssna aktivt och återberätta */
const LISTEN_BOX = [['Vem eller vad?', 'personer'], ['Var?', 'miljo'], ['Vad hände eller vad fick jag veta?', 'handelse'], ['Det viktigaste', 'stjarna']];
function lyssna(level, rng, c) {
  const L = vpick(B.LISTEN, c);
  const sign = (k) => (k === 'stjarna' ? K.starSign(34) : k === 'handelse' ? K.partSign('handelse', 34) : K.mapSign(k, 34));
  const rows = level === 3 ? 2 : 2;
  const boxes = `<div style="display:flex;flex-wrap:wrap;justify-content:space-between;gap:8px;width:${W}px;flex:1 1 auto">${LISTEN_BOX.map(([h, k]) => `<div class="s3a-soft" data-dk-box data-s3b-listen="${esc(h)}" style="width:${(W - 8) / 2}px;padding:6px 10px;display:flex;flex-direction:column;align-items:flex-start;justify-content:space-between;gap:2px"><div style="display:flex;align-items:center;gap:8px">${art(sign(k))}${head(h, 15)}</div>${writeRows(rows, (W - 8) / 2 - 24, 46)}</div>`).join('')}</div>`;
  let extra = '';
  if (level === 1) {
    const items = L.pics.map(([qq, opts]) => {
      const o = rng.shuffle(opts.map((w, i) => [w, i === 0]));
      return `<div data-s3a-item="${esc(qq)}" style="display:flex;flex-direction:column;align-items:center;gap:3px;width:210px">${readLine(qq, 16, { maxW: 200, justify: 'center' })}<div data-svb-one="${esc(qq)}" style="display:flex;gap:6px">${o.map(([w, ok]) => `<div class="s3a-pill" data-dk-box data-svb-answer="${ok ? 'right' : 'wrong'}" data-s3a-opt="${esc(w)}" style="padding:3px;border-radius:12px">${pic(w, 54)}</div>`).join('')}</div></div>`;
    }).join('');
    extra = soft(`${head('Lyssna och ringa in rätt bild.', 16)}<div style="display:flex;justify-content:space-between;width:100%">${items}</div>`, 'flex-shrink:0;gap:4px;padding:6px 10px');
  }
  if (level === 3) extra = soft(`${head('Återberätta med tre meningar.', 16)}${writeRows(3, W - 30, 46)}`, 'flex-shrink:0;align-items:flex-start;gap:2px');
  const retell = level < 3 ? soft(`<div style="display:flex;align-items:center;gap:10px;width:100%">${art(K.senseSign('hor', 34))}${label('Berätta för en kompis med hjälp av dina stödord.', 15)}${tickBox(26)}</div>`, 'flex-shrink:0;padding:5px 12px') : '';
  return {
    html: head(`Läraren läser ${L.kind === 'berättelse' ? 'en berättelse' : 'en faktatext'}. Skriv stödord medan du lyssnar.`, 16) + (level === 3 ? boxes + extra : extra + boxes) + retell,
    teach: [{ b: 'Så gör ni:', t: level === 1 ? 'läs texten på sista sidan högt. Gör en paus efter varje stycke så att barnen hinner skriva ett stödord. Läs sedan frågorna med bilderna.' : 'läs texten på sista sidan högt utan pauser. Barnen skriver stödord medan de lyssnar och återberättar sedan för en kompis.' },
      { b: `Läs högt, ${L.title}:`, t: L.text.join(' '), off: true },
      facit(`Vem: ${L.notes.vem}. Var: ${L.notes.var}. Vad: ${L.notes.vad}. Det viktigaste: ${L.notes.viktigt}${level === 1 ? ' Bilderna: ' + L.pics.map((p) => p[1][0]).join(', ') + '.' : ''}`)],
    meta: { words: [L.title], kind: L.kind },
  };
}

/* ================================================================ G3-775 Vägbeskrivning */
/** the map: nodes x 0..4, y 0..3 (0 at the bottom: the start); streets: the main street x=2 (y 0..3), the cross streets y=1
 * and y=3 (x 0..4), the side streets x=0 and x=4 (y 1..3); the river at y=2 with a bridge on every street that crosses it */
const MX = (x) => 70 + x * 134, MY = (y) => [234, 176, 118, 60][y];
function mapSvgHtml(m) {
  const h = 262;
  const road = (a, b) => `<path d="M ${MX(a[0])} ${MY(a[1])} L ${MX(b[0])} ${MY(b[1])}" stroke="${T.grid}" stroke-width="24" stroke-linecap="round"/>`;
  const dash = (a, b) => `<path d="M ${MX(a[0])} ${MY(a[1])} L ${MX(b[0])} ${MY(b[1])}" stroke="#FFFFFF" stroke-width="2.5" stroke-dasharray="10 10"/>`;
  const streets = [[[2, 0], [2, 3]], [[0, 1], [4, 1]], [[0, 3], [4, 3]], [[0, 1], [0, 3]], [[4, 1], [4, 3]]];
  let g = `<rect x="0" y="0" width="${W}" height="${h}" rx="14" fill="${T.tealSoft}"/>`;
  g += `<path d="M 0 ${MY(2)} L ${W} ${MY(2)}" stroke="${C.codeBlue}" stroke-width="30"/>`;
  g += streets.map(([a, b]) => road(a, b)).join('') + streets.map(([a, b]) => dash(a, b)).join('');
  g += [0, 2, 4].map((x) => `<rect x="${MX(x) - 20}" y="${MY(2) - 24}" width="40" height="48" rx="4" fill="${C.codeBrown}" stroke="${T.ink}" stroke-width="2.5"/><path d="M ${MX(x) - 20} ${MY(2) - 18} L ${MX(x) + 20} ${MY(2) - 18} M ${MX(x) - 20} ${MY(2) + 18} L ${MX(x) + 20} ${MY(2) + 18}" stroke="${T.ink}" stroke-width="2"/>`).join('');
  // the buildings: at the outer side of each corner
  const house = (x, y, fill) => { const cx = MX(x) + (x === 0 ? -34 : 34), cy = MY(y) + (y === 1 ? 34 : -34); return `<path d="M ${cx - 20} ${cy + 16} L ${cx - 20} ${cy - 4} L ${cx} ${cy - 20} L ${cx + 20} ${cy - 4} L ${cx + 20} ${cy + 16} Z" fill="${fill}" stroke="${T.ink}" stroke-width="2.5" stroke-linejoin="round"/><rect x="${cx - 6}" y="${cy + 2}" width="12" height="14" fill="#FFFFFF" stroke="${T.ink}" stroke-width="2"/>`; };
  const fills = [C.codeOrange, C.codeGreen, C.codePurple, C.codeBlue];
  const tree = (x, y) => { const cx = MX(x) + (x === 0 ? -34 : 34), cy = MY(y) + (y === 1 ? 34 : -34); return `<g data-s3b-icon="träd"><rect x="${cx - 4}" y="${cy + 2}" width="8" height="16" fill="${C.codeBrown}" stroke="${T.ink}" stroke-width="2"/><circle cx="${cx}" cy="${cy - 6}" r="15" fill="${C.codeGreen}" stroke="${T.ink}" stroke-width="2.5"/></g>`; };
  Object.entries(m.places).forEach(([n, [x, y]], i) => { g += n === 'park' ? tree(x, y) : `<g data-s3b-icon="hus">${house(x, y, fills[i])}</g>`; });
  // the start: a flag and an arrow pointing up the main street
  g += `<path d="M ${MX(2) + 26} ${MY(0) + 22} L ${MX(2) + 26} ${MY(0) - 18}" stroke="${T.ink}" stroke-width="3"/><path d="M ${MX(2) + 26} ${MY(0) - 18} L ${MX(2) + 46} ${MY(0) - 10} L ${MX(2) + 26} ${MY(0) - 2} Z" fill="${T.coral}" stroke="${T.ink}" stroke-width="2"/><path d="M ${MX(2)} ${MY(0) + 14} L ${MX(2)} ${MY(0) - 16} M ${MX(2) - 9} ${MY(0) - 6} L ${MX(2)} ${MY(0) - 18} L ${MX(2) + 9} ${MY(0) - 6}" fill="none" stroke="${T.coral}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>`;
  const placeLabel = (name, x, y) => { const left = x === 0 ? 62 : W - 62 - 146, top = y === 1 ? MY(y) + 20 : MY(y) - 48; return `<div data-s3b-place="${esc(name)}" style="position:absolute;left:${left}px;top:${top}px;width:146px;display:flex;justify-content:${x === 0 ? 'flex-start' : 'flex-end'}">${readLine(name, 16)}</div>`; };
  const labels = Object.entries(m.places).map(([n, [x, y]]) => placeLabel(n, x, y)).join('') + `<div data-s3b-place="start" style="position:absolute;left:${MX(2) + 52}px;top:${MY(0) - 22}px">${readLine('Start', 16)}</div>` + `<div data-s3b-place="bro" style="position:absolute;left:${MX(2) + 28}px;top:${MY(2) - 14}px">${readLine('bro', 16)}</div>`;
  return `<div data-dk-box data-s3b-map="1" style="position:relative;width:${W}px;height:${h}px;flex-shrink:0;line-height:0">${svg(W, h, g, 'style="position:absolute;left:0;top:0;display:block"')}${labels}</div>`;
}
function karta(level, rng, c) {
  const m = vpick(B.MAPS, c);
  let reads;
  if (level === 1) reads = rng.sample(m.reads.filter((r) => r[2] === 1), 3);
  else {
    // every read on a page ends at a different place: an answer never repeats
    const three = rng.pick(m.reads.filter((r) => r[2] === 3));
    reads = rng.shuffle([three].concat(rng.sample(m.reads.filter((r) => r[2] === 2 && r[1] !== three[1]), level === 2 ? 2 : 1)));
  }
  const card = (r, i) => `<div class="s3a-soft" data-dk-box data-s3a-item="${esc(r[0])}" data-s3b-goal="${esc(r[1])}" data-s3b-turns="${r[2]}" style="width:${W}px;padding:3px 12px;display:flex;align-items:center;justify-content:space-between;gap:10px;flex:1 1 auto"><div style="display:flex;align-items:flex-start;gap:8px">${label(String(i + 1), 15, { color: T.teal })}${readLine(r[0], 16, { maxW: 496, rowGap: 4 })}</div><div style="display:flex;flex-direction:column;align-items:center;gap:2px">${label('Jag kom till', 14, { color: T.teal })}${gapBox(124, 46, r[1])}</div></div>`;
  let own = '';
  if (level === 3) {
    const goal = rng.pick(Object.keys(m.places).filter((p) => !reads.some((r) => r[1] === p)));
    own = soft(`<div style="display:flex;align-items:center;gap:8px">${head('Skriv en vägbeskrivning från start till', 16)}${readLine(goal, 18)}${label('Läs den för en kompis.', 15)}</div>${writeRows(2, W - 30, 46)}`, 'flex-shrink:0;align-items:flex-start;gap:2px', `data-s3b-owngoal="${esc(goal)}"`);
  }
  return {
    html: head('Börja vid start och gå uppåt på kartan. Rita vägen med penna och skriv var du kom.', 16) + mapSvgHtml(m) + `<div style="display:flex;flex-direction:column;gap:5px;width:${W}px;flex:1 1 auto">${reads.map(card).join('')}</div>` + own,
    teach: [{ b: 'Så gör ni:', t: 'barnen följer vägen med pennan. Höger och vänster räknas som om man själv går på gatan.' },
      facit(reads.map((r, i) => `${i + 1} ${r[1]}`).join(', ') + '.')],
    meta: { words: Object.keys(m.places), goals: reads.map((r) => r[1]).join(' ') },
  };
}

/* ================================================================ G3-776 Förbereda en redovisning */
function redovisning(level, rng, c) {
  const tp = vpick(B.TALK_TOPICS, c);
  const top = level === 1
    ? soft(`<div style="display:flex;align-items:center;gap:8px">${head('Ämne:', 17)}${readLine(tp.topic, 19)}</div><div style="display:flex;flex-direction:column;align-items:flex-start;gap:2px;width:100%">${label('Svara på frågorna på kortet Innehåll:', 14, { color: T.teal })}${tp.qs.map((q) => readLine(q, 16)).join('')}</div>`, 'flex-shrink:0;align-items:flex-start;gap:3px')
    : soft(`${labelRow('Mitt ämne:', W - 130, 15, 46)}${label(`Till exempel: ${tp.topic.toLowerCase()}. Samla fakta i en bok, på nätet eller genom att fråga någon.`, 14, { color: T.teal })}`, 'flex-shrink:0;align-items:flex-start;gap:3px');
  const cards = [['Inledning', 'inledning'], ['Innehåll', 'handelse'], ['Avslutning', 'avslutning']];
  const cw = 214, chh = 260;
  const cardHtml = cards.map(([h, k]) => cutPiece(`<div style="display:flex;flex-direction:column;align-items:flex-start;gap:2px;padding:6px 8px;width:100%;box-sizing:border-box"><div style="display:flex;align-items:center;gap:6px">${art(K.partSign(k, 28))}${readLine(h, 17)}</div>${writeRows(4, cw - 24, 46)}</div>`, cw, chh, `data-s3b-piece="${esc(h)}"`)).join('');
  const cut = `<div style="display:flex;flex-direction:column;align-items:flex-start;gap:4px;width:${W}px">${label('Klipp ut korten och skriv stödord på dem.', 15, { color: T.teal })}<div style="display:flex;justify-content:space-between;width:${W}px">${cardHtml}</div></div>`;
  const practise = ['Jag har övat högt hemma eller med en kompis.', 'Jag tittar på publiken.', 'Jag pratar högt och tydligt.', ...(level === 3 ? ['Jag har gjort min bild i bildspelet.'] : [])];
  const bottom = `<div style="display:flex;justify-content:space-between;width:${W}px;gap:10px"><div class="s3a-soft" data-dk-box style="width:250px;padding:6px 10px;display:flex;flex-direction:column;align-items:flex-start;gap:3px">${head(level === 3 ? 'Min bild i bildspelet' : 'Bild eller sak att visa', 15)}${drawBox(226, level === 3 ? 110 : 120)}</div><div class="s3a-soft" data-dk-box style="width:415px;padding:6px 10px;display:flex;flex-direction:column;align-items:flex-start;gap:5px">${head('Det här ska jag öva på', 15)}${practise.map((t) => tickLabel(t, '', 15)).join('')}</div></div>`;
  return {
    html: top + cut + bottom,
    teach: [{ b: 'Så gör ni:', t: 'en redovisning har en inledning, ett innehåll och en avslutning. På korten skriver barnen bara stödord, inga hela meningar. De övar högt innan de redovisar.' }],
    meta: { words: level === 1 ? [tp.topic, ...tp.qs] : ['Inledning', 'Innehåll', 'Avslutning'] },
  };
}

/* ================================================================ G3-777 Hålla presentationen */
const ASPECTS = [['Röst', 'Hen pratade högt och tydligt.', 'voice'], ['Blick', 'Hen tittade på oss som lyssnade.', 'eye'], ['Kropp', 'Hen stod stilla och visade med händerna.', 'body'], ['Stödord och bild', 'Hen använde stödord och visade en bild eller sak.', 'card']];
/** copy 2 says the same three things in other words (two listener cards, not one printed twice) */
const ASPECTS2 = [['Röst', 'Hen pratade så att alla kunde höra.', 'voice'], ['Blick', 'Hen såg ut över klassen när hen pratade.', 'eye'], ['Kropp', 'Hen stod stadigt och pratade med händerna.', 'body'], ['Stödord och bild', 'Hen tittade på sina kort och visade något.', 'card']];
const aspSign = (k) => (k === 'voice' ? K.voiceSign('inlevelse', 34) : k === 'eye' ? K.senseSign('ser', 34) : k === 'body' ? K.mapSign('personer', 34) : K.cardSign(34));
const SCALE = ['Ja', 'Nästan', 'Inte än'];
const scale = () => `<div style="display:flex;gap:12px;flex-shrink:0">${SCALE.map((s) => tickLabel(s, '', 14)).join('')}</div>`;
function lyssnarkort(level, rng, c) {
  const AS = vpick([ASPECTS, ASPECTS2], c);
  const listener = soft(`${head('Lyssnarkort', level === 3 ? 16 : 18)}${labelRow('Vem presenterade?', W - 200, 14, 46)}${AS.map(([h, t, k]) => `<div data-s3b-aspect="${esc(h)}" style="display:flex;align-items:center;justify-content:space-between;width:100%;gap:10px"><div style="display:flex;align-items:center;gap:8px">${art(aspSign(k))}<div style="display:flex;flex-direction:column;align-items:flex-start;gap:0">${readLine(h, 17)}${label(t, 14, { wrap: true, width: 340, align: 'left' })}</div></div>${scale()}</div>`).join('')}
    ${level > 1 ? `<div style="display:flex;align-items:flex-end;gap:8px">${art(K.starSign(30))}${label('Det här var bra:', 14, { color: T.teal })}${writeRows(1, W - 200, 46)}</div><div style="display:flex;align-items:flex-end;gap:8px">${art(K.openSign('fråga', 30))}${label('Min fråga:', 14, { color: T.teal })}${writeRows(1, W - 150, 46)}</div>` : `<div style="display:flex;align-items:center;gap:8px">${art(K.starSign(30))}${label('Rita en stjärna om du lärde dig något nytt.', 14)}${drawBox(92, 72)}</div>`}`, 'flex:1 1 auto;align-items:flex-start;justify-content:space-around;gap:3px');
  const self = soft(`${head('Min egen bedömning', level === 3 ? 15 : 17)}${AS.map(([h, , k]) => `<div style="display:flex;align-items:center;justify-content:space-between;width:100%"><div style="display:flex;align-items:center;gap:8px">${art(aspSign(k))}${readLine(h, level === 3 ? 16 : 17)}</div>${scale()}</div>`).join('')}
    ${level === 3 ? `${label('Jämför med kompisarnas lyssnarkort. Vad tar du med dig till nästa gång?', 14, { color: T.teal })}${writeRows(2, W - 30, 46)}` : ''}`, 'flex-shrink:0;align-items:flex-start;gap:3px');
  return {
    html: head('Lyssna på kompisens presentation och fyll i lyssnarkortet.', 16) + listener + self,
    teach: [{ b: 'Så gör ni:', t: 'varje barn presenterar i två eller tre minuter. Lyssnarna fyller i kortet och säger först något som var bra, sedan sin fråga. Den som presenterade svarar på frågan.' }],
    meta: { words: AS.map((a) => a[0]) },
  };
}

/* ================================================================ G3-778 Samma mening på olika sätt */
function tonfall(level, rng, c) {
  const n = level === 1 ? 3 : 6;
  const ss = level === 1 ? rng.sample(B.TONE_SENTS, 3) : rng.shuffle(B.TONE_SENTS.slice());
  const fs = level === 1 ? rng.sample(B.FEELINGS, 3) : rng.shuffle(B.FEELINGS.slice());
  const sw = 210, sh = level === 1 ? 84 : level === 2 ? 60 : 54;
  const sCards = ss.map((s) => cutPiece(`<div style="display:flex;align-items:center;justify-content:center;width:100%;height:100%">${readLine(s, 16)}</div>`, sw, sh, `data-s3b-piece="${esc(s)}" data-s3a-item="${esc(s)}"`)).join('');
  const fw = 210, fh = level === 1 ? 132 : level === 2 ? 104 : 92;
  const fCards = fs.map((f) => cutPiece(`<div style="display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px;width:100%;height:100%">${art(K.faceSign(f, level === 1 ? 76 : level === 2 ? 56 : 50))}${readLine(f, 17)}</div>`, fw, fh, `data-s3b-piece="${esc(f)}" data-s3b-face="${esc(f)}"`)).join('');
  const sBlock = `<div style="display:flex;flex-direction:column;align-items:flex-start;gap:3px;width:${W}px">${label('Meningskort', 15, { color: T.teal })}<div style="display:flex;flex-wrap:wrap;justify-content:space-between;gap:6px;width:${W}px">${sCards}</div></div>`;
  const fBlock = `<div style="display:flex;flex-direction:column;align-items:flex-start;gap:3px;width:${W}px">${label('Känslokort', 15, { color: T.teal })}<div style="display:flex;flex-wrap:wrap;justify-content:space-between;gap:6px;width:${W}px">${fCards}</div></div>`;
  const draw = soft(`${head('Rita ansiktet. Vad betydde meningen när den sades så?', 15)}<div style="display:flex;align-items:center;gap:12px;width:100%">${drawBox(100, 100)}<div style="display:flex;flex-direction:column;align-items:flex-start;gap:0">${labelRow('Meningen:', W - 250, 14, 46)}${labelRow('Den betydde:', W - 270, 14, 46)}</div></div>`, 'flex-shrink:0;align-items:flex-start;gap:3px');
  const explain = level === 3 ? soft(`${head('Hur kan samma mening betyda olika saker? Förklara.', 15)}${writeRows(2, W - 30, 46)}`, 'flex-shrink:0;align-items:flex-start;gap:2px') : '';
  return {
    html: hw('Klipp ut korten. Dra ett meningskort och ett känslokort. Säg meningen med känslan. Klassen gissar vilken känsla det var.', 15) + sBlock + fBlock + draw + explain,
    teach: [{ b: 'Så gör ni:', t: 'visa själv först: säg Jaha glatt och sedan argt. Prata om hur samma ord kan betyda olika saker beroende på röst, ansikte och kropp.' }],
    meta: { words: ss.concat(fs), counts: [n, n] },
  };
}

const PAGES = { asikt, lyssna, karta, redovisning, lyssnarkort, tonfall };
module.exports = { PAGES, MX, MY };
