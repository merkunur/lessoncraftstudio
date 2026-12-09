/**
 * lasa-sv-3a.js — the reading pages of Batch SV-3a (Daily Teaching System Stage F-3, 2026-12-09), Swedish årskurs 3.
 * One mode each:
 *   G3-737 flyt      Läsa med flyt och inlevelse: a story of about two hundred words with dialogue, in phrase groups on
 *                    pages of its own (1: läsbågar under the whole text, 2: under stycke 1, 3: none, and stycke 2 printed
 *                    with room for the child's own arcs); on the child's page the three reading tips, who says each
 *                    replik (2 or 3 closed items), three readings to tick and a friend's rating (flyt, paus vid punkt,
 *                    inlevelse: three stars each)
 *   G3-738 svar      Svaret står i texten eller mellan raderna: a story of about three hundred words on pages of its own;
 *                    questions marked with a magnifier or a thought bubble, each with a colour for the answer and the clue
 *                    (1: six questions, three choices each, 2: four questions to answer, 3: four and an own question)
 *   G3-739 kansla    Vad tänker och känner personerna? a story on a page of its own; the feelings curve (början, mitten,
 *                    slut): a face to draw, the feeling (1: ring it among orolig, besviken, stolt, lättad; 2-3: write it),
 *                    the sentence that shows it (1: its number among six, 2: copied, 3: copied, and why the feeling
 *                    changed)
 *   G3-740 budskap   Budskapet i berättelsen: a fable on a page of its own; the message (1: tick one of three, 2: tick and
 *                    a sentence from the text, 3: in own words) and Det påminner mig om när jag …
 *   G3-741 logg      Kapitelbok och läslogg: the book, four chapters (what happened, a thought or question, a small
 *                    picture), the evaluation Jag tyckte … för att … (1: with starters, 2: none, 3: and the book's start
 *                    and end compared); chapters 3 and 4 and the evaluation on a page of their own
 * Texts: data/literacy/sv-3a-texts.js (the end of the reading scope, stage 15). Swedish only; themeless; PDF only.
 */
'use strict';
const K = require('./kit-sv-3a.js');

const { B, SVA, W, T, KEY, esc, f1, label, readLine, writeRows, drawBox, tickBox, colorBox, starterRow, art, head, soft, facit, vpick, tickLabel, option, gapBox, svg, dash, para, storyPages, PAGE_ROOM, lineH, linesOf } = K;

/** a closed group of options (rows: a box to tick and the option in school print), stamped data-svb-one */
function choiceRows(name, opts, capH, w, attrs = '') {
  return `<div data-svb-one="${esc(name)}"${attrs ? ' ' + attrs : ''} style="display:flex;flex-direction:column;align-items:flex-start;gap:4px;width:${w}px">${opts.map(([x, ok]) => `<div data-svb-answer="${ok ? 'right' : 'wrong'}" data-s3a-opt="${esc(x)}" style="display:flex;align-items:center;gap:6px">${tickBox(26)}${readLine(x, capH, { maxW: w - 36, space: Math.round(capH * 0.6), rowGap: 3 })}</div>`).join('')}</div>`;
}

/* ================================================================ G3-737 Läsa med flyt och inlevelse */
/** the story in phrase groups: lines packed from the groups of each paragraph; a replik's lines start after its dash */
function flowPages(t, level) {
  for (const cap of [18, 17, 16]) { const p = flowPagesAt(t, level, cap); if (p.length === 1 || cap === 16) return cap === 16 && p.length > 1 ? flowPagesAt(t, level, 18) : p; }
}
function flowPagesAt(t, level, capH) {
  const maxW = W - 12, dw = Math.round(capH * 0.9) + 8;
  const lineBlocks = (paras, arcs, room) => paras.map((p) => {
    const rep = /^–\s/.test(p);
    const groups = p.replace(/^–\s*/, '').split('|').map((g) => g.trim()).filter(Boolean);
    const lines = []; let cur = [];
    for (const g of groups) { const tt = cur.concat(g).join(' | '); if (cur.length && SVA.textSvg(tt, { capH }).w > maxW - (rep ? dw : 0)) { lines.push(cur.join(' | ')); cur = [g]; } else cur.push(g); }
    if (cur.length) lines.push(cur.join(' | '));
    const h = lines.length * ((arcs || room ? 108 : 90) / 68 * capH + (room ? 8 : 4));
    const html = lines.map((l, i) => `<div style="display:flex;align-items:flex-start;gap:8px;${rep && i ? `padding-left:${dw}px;` : ''}${room ? 'padding-bottom:8px;' : ''}">${rep && !i ? dash(capH) : ''}${SVA.readWord(l, { capH, kind: 'sentence', arcs }).html}</div>`).join('');
    return { h, html: rep ? `<div data-s3a-replik="${esc(p.replace(/^–\s*/, '').replace(/\s*\|\s*/g, ' '))}" style="display:flex;flex-direction:column;gap:2px">${html}</div>` : `<div data-s3a-para="1" style="display:flex;flex-direction:column;gap:2px">${html}</div>` };
  });
  const blocks = [{ h: 44, html: `<div style="flex-shrink:0">${readLine(t.title, 26)}</div>` },
    { h: 22, html: label('Stycke 1', 16, { head: true }) }, ...lineBlocks(t.part1, level <= 2, false),
    { h: 22, html: label(level === 3 ? 'Stycke 2. Rita egna läsbågar under orden som hör ihop.' : 'Stycke 2', 16, { head: true }) }, ...lineBlocks(t.part2, level === 1, level === 3)];
  const pages = []; let cur = [], h = 0;
  for (const b of blocks) { if (cur.length && h + b.h + 8 > PAGE_ROOM) { pages.push(cur); cur = []; h = 0; } cur.push(b.html); h += b.h + 8; }
  if (cur.length) pages.push(cur);
  return pages.map((ps, i) => ({ title: 'Texten' + (pages.length > 1 ? ` (${i + 1} av ${pages.length})` : ''), bodyHtml: `<style>${SVA.CSS}${K.CSS}</style><div data-s3a-story="${esc(t.title)}" data-s3a-flow="${level}" style="display:flex;flex-direction:column;align-items:flex-start;gap:8px;width:${W}px;padding-top:4px">${ps.join('')}</div>` }));
}
function flyt(level, rng, c) {
  const t = vpick(B.FLOW, c);
  const n = level === 1 ? 2 : 3;
  const items = rng.sample(t.who, n);
  const tips = soft(`${head('Så läser du med flyt och inlevelse', 17)}<div style="display:flex;justify-content:space-between;width:100%;gap:10px">${[['flyt', 'Läs orden i en läsbåge i ett andetag.'], ['paus', 'Gör en liten paus vid punkt.'], ['inlevelse', 'Läs replikerna som personen säger dem.']].map(([k, x]) => `<div style="display:flex;align-items:center;gap:8px;width:205px">${art(K.voiceSign(k, 40))}${label(x, 15, { wrap: true, width: 155, align: 'left' })}</div>`).join('')}</div>`, 'flex-shrink:0;align-items:flex-start');
  const who = items.map((it) => {
    const opts = rng.shuffle(t.people.map((p) => [p, p === it.by]));
    return `<div data-s3a-item="${esc(it.say)}" data-s3a-by="${esc(it.by)}" style="display:flex;align-items:center;justify-content:space-between;width:100%;gap:10px"><div style="display:flex;align-items:center;gap:8px">${dash(19)}${readLine(it.say, 19, { maxW: 330 })}</div><div data-svb-one="${esc(it.say)}" style="display:flex;gap:8px">${opts.map(([p, ok]) => option(p, 17, ok)).join('')}</div></div>`;
  }).join('');
  const whoCard = soft(`${head('Vem säger repliken? Ringa in.', 17)}${who}`, 'flex:1 1 auto;justify-content:space-around;align-items:flex-start');
  const reads = soft(`${head('Mina läsningar. Kryssa i.', 17)}${['Gång 1', 'Gång 2'].map((g) => `<div style="display:flex;align-items:center;gap:22px;width:100%">${label(g, 15, { color: T.teal })}${tickLabel('Läst själv')}${tickLabel('Läst för en kompis')}${tickLabel('Läst med inlevelse')}</div>`).join('')}`, 'flex-shrink:0;align-items:flex-start');
  const stars = () => `<div style="display:flex;gap:4px">${[0, 1, 2].map(() => art(K.starSign(30, '#FFFFFF'))).join('')}</div>`;
  const friend = soft(`${head('Kompisen lyssnar och färglägger stjärnor.', 17)}<div style="display:flex;justify-content:space-between;width:100%">${[['flyt', 'Flyt'], ['paus', 'Paus vid punkt'], ['inlevelse', 'Inlevelse']].map(([k, x]) => `<div style="display:flex;flex-direction:column;align-items:center;gap:4px;width:200px"><div style="display:flex;align-items:center;gap:6px">${art(K.voiceSign(k, 30))}${label(x, 15)}</div>${stars()}</div>`).join('')}</div>${K.labelRow('Kompisens namn', 440)}`, 'flex-shrink:0;align-items:flex-start');
  return {
    html: tips + whoCard + reads + friend,
    pages: flowPages(t, level),
    teach: [{ b: 'Så gör ni:', t: level === 3 ? 'läs texten högt för barnen först. Barnen ritar egna läsbågar under stycke 2 och läser sedan texten flera gånger.' : 'läsbågarna visar orden som läses i ett andetag. Barnen läser texten flera gånger, först själv och sedan för en kompis som färglägger stjärnor.' },
      { b: 'Repliker:', t: 'ett pratminus visar att någon säger något. Läs repliken med personens röst och byt röst när en ny person talar.' },
      facit(items.map((it) => `${it.say} ${it.by}`).join('; ') + '.')],
    meta: { words: [t.title], text: t.title },
  };
}

/* ================================================================ G3-738 Svaret står i texten eller mellan raderna */
const QCOLORS = ['blå', 'röd', 'grön', 'gul', 'lila', 'orange'];
function svar(level, rng, c) {
  const s = vpick(B.QSTORY, c);
  const n = level === 1 ? 6 : 4;
  // level 1 prints six questions with their options: the chosen six must fit the page. A card's height in lines
  // (question about 17 letters a line, an option about 21), the cards paired long with short; the first draw within
  // the page's room is used (the smallest one after 60 draws)
  const lines = (q) => Math.ceil(q.q.length / 17) + [q.right, ...q.wrong].reduce((acc, t) => acc + Math.ceil(t.length / 21), 0);
  const rowsOf = (sel) => { const h = sel.map(lines).sort((x, y) => y - x); return [0, 1, 2].reduce((acc, i) => acc + Math.max(h[i], h[5 - i]), 0); };
  let tx, th, best = null;
  for (let k = 0; k < (level === 1 ? 60 : 1); k++) {
    const a1 = rng.sample(s.qs.filter((q) => q.kind === 'text'), n / 2), a2 = rng.sample(s.qs.filter((q) => q.kind === 'think'), n / 2);
    const cost = level === 1 ? rowsOf(a1.concat(a2)) : 0;
    if (!best || cost < best[2]) best = [a1, a2, cost];
    if (cost <= 22) break;
  }
  [tx, th] = best;
  let qs = K.shuffleUnpatterned ? K.shuffleUnpatterned(rng, tx.concat(th)) : rng.shuffle(tx.concat(th));
  if (level === 1) {
    // a grid row is as tall as its taller card: a long card shares its row with a short one, so the six cards fit the page
    const size = (q) => q.q.length + q.right.length + q.wrong.reduce((a, w) => a + w.length, 0);
    const bySize = qs.slice().sort((a, b) => size(b) - size(a));
    const rows = [0, 1, 2].map((i) => (rng.next() < 0.5 ? [bySize[i], bySize[5 - i]] : [bySize[5 - i], bySize[i]]));
    qs = [].concat(...rng.shuffle(rows));
  }
  const cols = rng.shuffle(QCOLORS.slice()).slice(0, n);
  const cw = 324;
  const legend = soft(`<div style="display:flex;justify-content:space-around;width:100%;align-items:center">${`<div style="display:flex;align-items:center;gap:8px">${art(K.magnifier(level === 1 ? 30 : 36))}${label('Svaret står i texten.', 15)}</div>`}${`<div style="display:flex;align-items:center;gap:8px">${art(K.thought(level === 1 ? 30 : 36))}${label('Tänk själv, svaret står mellan raderna.', 15)}</div>`}</div>${level === 1 ? '' : label('Skriv eller kryssa med frågans färg. Stryk under ledtråden i texten med samma färg.', 15, { wrap: true, width: W - 30 })}`, 'flex-shrink:0;gap:4px');
  const qcard = (q, i) => {
    const top = `<div style="display:flex;align-items:flex-start;gap:6px;width:100%">${colorBox(26, KEY[cols[i]], `data-s3a-color="${cols[i]}"`)}${art(q.kind === 'text' ? K.magnifier(28) : K.thought(28))}${readLine(q.q, 16, { maxW: cw - 90, rowGap: 3 })}</div>`;
    const body = level === 1 ? choiceRows(q.q, rng.shuffle([[q.right, true], ...q.wrong.map((x) => [x, false])]), 16, cw - 24) : writeRows(2, cw - 24, 46);
    return `<div class="s3a-soft" data-dk-box data-s3a-item="${esc(q.q)}" data-s3a-kind="${q.kind}" style="width:${cw}px;padding:${level === 1 ? 4 : 6}px 10px;display:flex;flex-direction:column;align-items:flex-start;justify-content:space-around;gap:${level === 1 ? 2 : 4}px;flex:1 1 auto">${top}${body}</div>`;
  };
  const grid = `<div style="display:grid;grid-template-columns:repeat(2,${cw}px);gap:${level === 1 ? 4 : 10}px 27px;width:${W}px;flex:1 1 auto">${qs.map(qcard).join('')}</div>`;
  const own = level === 3 ? soft(`<div style="display:flex;align-items:center;gap:8px;width:100%">${art(K.thought(30))}${head('Skriv en egen fråga där svaret står mellan raderna.', 16)}</div>${K.labelRow('Fråga', W - 110)}${K.labelRow('Svar', W - 100)}`, 'flex-shrink:0;align-items:flex-start;gap:2px') : '';
  return {
    html: legend + grid + own,
    pages: storyPages(s.title, s.text, { capH: 18 }),
    teach: [{ b: 'Så gör ni:', t: 'barnen läser texten (sidorna efter den här) och sedan frågorna. Vid förstoringsglaset står svaret i texten. Vid tankebubblan måste man tänka själv och använda ledtrådar.' },
      facit(qs.map((q, i) => `${q.q} ${q.right}${q.also ? ` Också rätt: ${q.also}` : ''} (${cols[i]}; ledtråd: ${[].concat(q.clue).map((x) => x.replace(/^–\s*/, '')).join(' och ')})`).join(' '))],
    meta: { words: [s.title], text: s.title },
  };
}

/* ================================================================ G3-739 Vad tänker och känner personerna? */
function kansla(level, rng, c) {
  const s = vpick(B.FEEL, c);
  const cw = 213;
  const bank = soft(`<div data-s3a-bank="1" style="display:flex;align-items:center;gap:12px;flex-wrap:wrap;justify-content:center">${label('Ordbank', 16, { head: true })}${B.FEELINGS.map((w) => K.pill(w, 18)).join('')}</div>`, 'flex-shrink:0;padding:5px 12px');
  // level 1: the six sentences, numbered (the three that show the feelings and three that do not)
  let list = '', nums = {};
  if (level === 1) {
    const others = [...new Set(s.points.flatMap((p) => p.other))].filter((x) => !s.points.some((p) => p.sent === x));
    const six = rng.shuffle(s.points.map((p) => p.sent).concat(rng.sample(others, 3)));
    six.forEach((x, i) => { nums[x] = i + 1; });
    list = soft(`${head('Meningar ur texten', 16)}${six.map((x, i) => `<div data-s3a-num="${i + 1}" style="display:flex;align-items:flex-start;gap:8px;width:100%">${label(String(i + 1), 16, { color: T.teal })}${readLine(x, 16, { maxW: W - 60, rowGap: 3 })}</div>`).join('')}`, 'flex-shrink:0;align-items:flex-start;gap:3px');
  }
  // the curve: three points rising and falling as the feelings do (drawn the same on every page: it never tells)
  const curve = art(svg(W - 20, 36, `<path d="M 30 26 C 160 4 250 32 ${f1((W - 20) / 2)} 22 C 420 12 520 4 ${f1(W - 50)} 14" fill="none" stroke="${T.teal}" stroke-width="4" stroke-linecap="round"/>` + [30, (W - 20) / 2, W - 50].map((x, i) => `<circle cx="${f1(x)}" cy="${[26, 22, 14][i]}" r="7" fill="${T.coral}" stroke="${T.ink}" stroke-width="2"/>`).join('')), 'data-s3a-curve="1"');
  const colOf = (p) => {
    const face = `<div class="sv-draw" data-dk-box data-svb-draw="1" style="width:96px;height:84px;border-radius:50%"></div>`;
    const feel = level === 1 ? `<div data-svb-one="${esc(p.at)}" style="display:flex;flex-wrap:wrap;gap:5px;justify-content:center;width:${cw - 16}px">${rng.shuffle(B.FEELINGS.slice()).map((w) => option(w, 16, w === p.feel)).join('')}</div>` : writeRows(1, cw - 20, 46);
    const sent = level === 1 ? `<div style="display:flex;align-items:center;gap:8px">${label('Meningen nummer', 15)}${gapBox(46, 44, String(nums[p.sent]))}</div>` : `${label('Meningen som visar det', 15)}${writeRows(level === 2 ? 2 : 3, cw - 20, 46)}`;
    return `<div class="s3a-soft" data-dk-box data-s3a-item="${p.at}" data-s3a-feel="${p.feel}" style="width:${cw}px;padding:6px 8px;display:flex;flex-direction:column;align-items:center;justify-content:space-around;gap:4px;flex:1 1 auto">${label(p.at[0].toUpperCase() + p.at.slice(1), 17, { head: true })}${face}${label('Känsla', 15)}${feel}${sent}</div>`;
  };
  const cols3 = `<div style="display:flex;justify-content:space-between;width:${W}px;flex:1 1 auto">${s.points.map(colOf).join('')}</div>`;
  const why = level === 3 ? soft(`${head('Varför ändrades känslan från början till slutet?', 16)}${writeRows(2, W - 30, 46)}`, 'flex-shrink:0;align-items:flex-start;gap:2px') : '';
  return {
    html: (level === 1 ? '' : bank) + curve + cols3 + list + why,
    pages: storyPages(s.title, s.text, { capH: 19 }),
    teach: [{ b: 'Så gör ni:', t: 'barnen läser berättelsen och följer hur huvudpersonen känner sig i början, i mitten och i slutet. De ritar ett ansikte, väljer ett ord och letar meningen som visar känslan.' },
      { b: 'Prata om:', t: 'texten säger inte känslan rakt ut. Vi förstår den av vad personen gör och säger.' },
      facit(s.points.map((p) => `${p.at} ${p.feel}: ${p.sent}${level === 1 ? ` (nummer ${nums[p.sent]})` : ''}`).join(' '))],
    meta: { words: [s.title, ...s.points.map((p) => p.feel)], text: s.title },
  };
}

/* ================================================================ G3-740 Budskapet i berättelsen */
function budskap(level, rng, c) {
  const f = vpick(B.FABLE, c);
  let msg;
  if (level === 3) msg = soft(`${head('Vad vill berättelsen säga? Skriv budskapet med egna ord.', 16)}${writeRows(2, W - 30, 48)}`, 'flex-shrink:0;align-items:flex-start;gap:4px');
  else {
    const opts = rng.shuffle(f.msgs.map((m, i) => [m, i === 0]));
    msg = soft(`${head('Vad vill berättelsen säga? Kryssa i ett budskap.', 16)}<div data-s3a-item="budskap">${choiceRows('budskap', opts, 18, W - 40)}</div>${level === 2 ? `${label('Varför? Skriv en mening ur texten som visar det.', 15, { color: T.teal })}${writeRows(2, W - 30, 48)}` : ''}`, 'flex-shrink:0;align-items:flex-start;gap:5px');
  }
  const remind = soft(`${head('Det påminner mig om', 16)}${K.starterRow('Det påminner mig om när jag', W - 30, 48, 18)}${writeRows(level === 1 ? 2 : 1, W - 30, 48)}${label('Rita det du tänker på.', 15)}${drawBox(W - 30, 120, '', 'c')}`, 'flex:1 1 auto;align-items:flex-start;gap:4px');
  return {
    html: msg + remind,
    pages: storyPages(f.title, f.text, { capH: 20 }),
    teach: [{ b: 'Så gör ni:', t: 'läs fabeln tillsammans. Ett budskap är det berättelsen vill lära oss. Fråga: vad lär sig djuren? Vad kan vi lära oss?' },
      facit(`${f.msgs[0]} Mening ur texten, till exempel: ${f.proof}`)],
    meta: { words: [f.title], text: f.title },
  };
}

/* ================================================================ G3-741 Kapitelbok och läslogg */
const THOUGHTS = [['Jag undrar', 'Jag tror att', 'Det bästa var', 'Jag blev förvånad när'], ['Det här påminner mig om', 'Jag undrar', 'Jag tror att', 'Det spännande var']];
const HAPPENED = ['I kapitlet', 'Först', 'Sedan', 'Till sist'];
function logg(level, rng, c) {
  const th = vpick(THOUGHTS, c);
  const ch = (n, h) => {
    const left = `<div style="display:flex;flex-direction:column;align-items:flex-start;gap:3px;flex:1 1 auto">${label(`Kapitel ${n}`, 17, { head: true })}${label('Det här hände', 15, { color: T.teal })}${level === 1 ? starterRow(HAPPENED[n - 1], 480, 48, 18) : writeRows(1, 480, 48)}${label('En tanke, en känsla eller en fråga', 15, { color: T.teal })}${starterRow(th[n - 1], 480, 48, 18)}</div>`;
    return `<div class="s3a-soft" data-dk-box data-s3a-item="kapitel ${n}" style="width:${W}px;padding:6px 10px;display:flex;align-items:center;gap:10px;${h ? 'flex:1 1 auto' : 'flex-shrink:0'}">${left}${drawBox(140, 150)}</div>`;
  };
  const book = soft(`<div style="display:flex;gap:14px;width:100%">${K.labelRow('Bokens titel', 230)}${K.labelRow('Författare', 200)}</div>`, 'flex-shrink:0');
  const evalCard = soft(`${head('Vad tyckte du om boken?', 17)}${level === 1 ? starterRow('Jag tyckte', W - 30, 48, 18) + starterRow('för att', W - 30, 48, 18) + writeRows(1, W - 30, 48) : writeRows(3, W - 30, 48)}`, 'flex-shrink:0;align-items:flex-start;gap:3px');
  const cmp = level === 3 ? soft(`${head('Jämför bokens början och slut.', 17)}<div style="display:flex;gap:14px;width:100%">${['Så började boken', 'Så slutade boken'].map((x) => `<div style="display:flex;flex-direction:column;gap:3px;align-items:flex-start">${label(x, 15, { color: T.teal })}${writeRows(3, 305, 46)}</div>`).join('')}</div>${K.labelRow('Det här hade ändrats', W - 200)}`, 'flex-shrink:0;align-items:flex-start;gap:3px') : '';
  const fav = level === 3 ? '' : soft(`${head('Vem tycker du mest om i boken? Rita och skriv.', 17)}<div style="display:flex;gap:12px;width:100%;align-items:flex-end">${drawBox(170, 150)}<div style="display:flex;flex-direction:column;gap:3px;align-items:flex-start">${starterRow('Jag tycker mest om', 450, 48, 18)}${writeRows(level === 1 ? 1 : 2, 450, 48)}</div></div>`, 'flex-shrink:0;align-items:flex-start;gap:4px');
  const page2 = `<style>${SVA.CSS}${K.CSS}</style><div data-s3a-logpage="1" style="display:flex;flex-direction:column;gap:10px;width:${W}px;padding-top:4px">${ch(3)}${ch(4)}${evalCard}${cmp}${fav}</div>`;
  return {
    html: book + ch(1, true) + ch(2, true),
    pages: [{ title: 'Läslogg, kapitel 3 och 4', bodyHtml: page2 }],
    teach: [{ b: 'Så gör ni:', t: 'barnen fyller i loggen efter varje kapitel ni läser i kapitelboken, högt tillsammans eller själva. Rutan till höger är till en liten bild från kapitlet.' },
      { b: 'Nästa sida:', t: level === 3 ? 'kapitel 3 och 4 och vad barnen tyckte om boken.' : 'kapitel 3 och 4, vad barnen tyckte om boken och vem de tycker mest om.' }],
    meta: { words: th.slice(), text: 'läslogg' },
  };
}

module.exports = { PAGES: { flyt, svar, kansla, budskap, logg }, choiceRows };
