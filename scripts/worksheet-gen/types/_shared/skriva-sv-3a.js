/**
 * skriva-sv-3a.js — the writing pages of Batch SV-3a (Daily Teaching System Stage F-3, 2026-12-09), Swedish årskurs 3.
 * One mode each:
 *   G3-744 inledning  En inledning som väcker intresse: four openings of one story (a setting, a sound, a question, a
 *                     person), to join with a line to their kind (the order of the openings varies); 1: the favourite and
 *                     why, 2: one own opening and its kind, 3: two own openings of different kinds
 *   G3-745 miljo      Beskriva miljön: a picture of a place; what the child sees, hears, feels and smells there (1: with a
 *                     word bank in each box, 2-3: own words), the place in three sentences (3: and in another season)
 *   G3-746 samband    Sambandsord: a story with a box for each linking word (1: six boxes and the word bank, 2-3: eight
 *                     boxes); 1-2: four sentences that all begin with sedan, to write again; 3: five short sentences to
 *                     join into a paragraph
 *   G3-747 repliker   Repliker: a comic of two children (speech bubbles: a shout, a question, a whisper, a plain line), the
 *                     bubbles to write as dialogue after a drawn dash (1: pictures 1 and 2, 2: all four, 3: an own
 *                     dialogue), the speech verbs in a box
 *   G3-748 plan       Från plan till text: the plan (personer, miljö, problem, lösning, slut); 1: three pictures that
 *                     start the story, 2: a picture and three titles to choose from, 3: the title Den hemliga dörren; the
 *                     story is written on a page of its own with the three parts to tick in the margin
 *   G3-749 bearbeta   Bearbeta texten: a classmate's short text with the places to change (ta bort, byt ord) and a missing
 *                     ending (lägg till); 1: the places are marked, 2: found by the child (their number given), 3: and the
 *                     tools used on the child's own story
 *   G3-750 respons    Respons, två stjärnor och en önskan: a classmate's text, the checklist (ja or inte än: the text
 *                     misses one point), two stars and a wish (1: with starters), what the writer will change; 3: two
 *                     texts and the checklist for both
 * Texts: data/literacy/sv-3a-texts.js. Swedish only; themeless; PDF only.
 */
'use strict';
const K = require('./kit-sv-3a.js');
const ART = require('./sv-b-art.js');

const { B, SVA, W, T, KEY, esc, f1, label, readLine, writeRows, drawBox, tickBox, starterRow, art, head, soft, facit, vpick, tickLabel, option, pill, gapBox, svg, dash, dashRow, lineW, picBox } = K;

/* ================================================================ G3-744 En inledning som väcker intresse */
const KINDS = [['miljö', 'Beskriver platsen'], ['ljud', 'Börjar med ett ljud'], ['fråga', 'Börjar med en fråga'], ['person', 'Berättar om en person']];
const dot = (attrs = '') => art(svg(16, 16, `<circle cx="8" cy="8" r="6" fill="${T.ink}"/>`), attrs);
function inledning(level, rng, c) {
  const o = vpick(B.OPENINGS, c);
  // the openings in a varying order: no opening straight across from its own kind (the position would give it away)
  let items;
  do items = rng.shuffle(o.items.slice()); while (items.some((it, i) => it[1] === KINDS[i][0]));
  const left = items.map(([t, k], i) => `<div class="s3a-soft" data-dk-box data-s3a-item="${esc(t)}" data-s3a-kind="${k}" style="width:380px;padding:6px 10px;display:flex;align-items:center;justify-content:space-between;gap:8px;flex:1 1 auto">${label(String(i + 1), 16, { color: T.teal })}${readLine(t, 18, { maxW: 300, rowGap: 4 })}${dot()}</div>`).join('');
  const right = KINDS.map(([k, n]) => `<div class="s3a-soft" data-dk-box data-s3a-kindcard="${k}" style="width:220px;padding:6px 8px;display:flex;align-items:center;gap:8px;flex:1 1 auto">${dot()}${art(K.openSign(k, 34))}${label(n, 15, { wrap: true, width: 140 })}</div>`).join('');
  const match = `<div style="display:flex;flex-direction:column;align-items:center;gap:6px;width:${W}px;flex:1 1 auto">${head('Fyra sätt att börja berättelsen', 16)}${readLine(o.story, 24)}<div style="display:flex;justify-content:space-between;width:${W}px;flex:1 1 auto"><div style="display:flex;flex-direction:column;gap:8px">${left}</div><div style="display:flex;flex-direction:column;gap:8px">${right}</div></div></div>`;
  const kindTicks = (n) => `<div style="display:flex;justify-content:space-between;width:100%">${KINDS.map(([k, x]) => `<div style="display:flex;align-items:center;gap:5px">${tickBox(26)}${art(K.openSign(k, 26))}${label(x.replace(/^Beskriver |^Börjar med |^Berättar om /, ''), 14)}</div>`).join('')}</div>`;
  let own;
  if (level === 1) own = soft(`${head('Vilken inledning tycker du bäst om? Ringa in numret.', 16)}<div style="display:flex;gap:16px">${[1, 2, 3, 4].map((n) => `<div class="s3a-pill" data-dk-box style="width:48px;height:44px">${label(String(n), 18, { head: true })}</div>`).join('')}</div>${starterRow('Den är bäst för att', W - 30, 48, 18)}${writeRows(1, W - 30, 48)}`, 'flex-shrink:0;align-items:flex-start;gap:4px');
  else own = soft(`${head(level === 2 ? 'Skriv en egen inledning till berättelsen. Kryssa i vilken sort.' : 'Skriv två egna inledningar av olika sort. Kryssa i sorterna.', 16)}${level === 2 ? writeRows(2, W - 30, 48) + kindTicks() : label('Inledning 1', 15, { color: T.teal }) + writeRows(1, W - 30, 48) + kindTicks() + label('Inledning 2', 15, { color: T.teal }) + writeRows(1, W - 30, 48) + kindTicks()}`, 'flex-shrink:0;align-items:flex-start;gap:3px');
  return {
    html: match + own,
    teach: [{ b: 'Så gör ni:', t: 'läs de fyra inledningarna högt. Barnen drar ett streck från varje inledning till sorten. Prata om vilken inledning som gör en nyfiken att läsa mer.' },
      facit(items.map(([t, k], i) => `${i + 1} ${KINDS.find((x) => x[0] === k)[1].toLowerCase()}`).join(', ') + '.')],
    meta: { words: [o.story], text: o.story, order: items.map((x) => x[1]).join(',') },
  };
}

/* ================================================================ G3-745 Beskriva miljön */
const SENSES = [['ser', 'Jag ser', 'ser'], ['hor', 'Jag hör', 'hor'], ['kanner', 'Det känns', 'kanner'], ['luktar', 'Det luktar', 'luktar']];
function miljo(level, rng, c) {
  const s = vpick(B.SCENES, c);
  const top = soft(`<div style="display:flex;align-items:center;gap:20px;width:100%">${picBox(s.pic, level === 1 ? 56 : 104)}<div style="display:flex;flex-direction:column;gap:4px;align-items:flex-start"><div style="display:flex;align-items:flex-end;gap:12px">${label('Platsen', 16, { head: true })}${readLine(s.place, 26)}</div>${label('Blunda och tänk dig att du är där.', 15)}</div></div>`, 'flex-shrink:0;align-items:flex-start;padding:6px 12px');
  const cw = 328;
  const box = ([k, n, sign]) => `<div class="s3a-soft" data-dk-box data-s3a-item="${k}" style="width:${cw}px;padding:6px 8px;display:flex;flex-direction:column;align-items:flex-start;justify-content:space-around;gap:2px;flex:1 1 auto"><div style="display:flex;align-items:center;gap:8px">${art(K.senseSign(sign, 28))}${label(n, 17, { head: true })}</div>${level === 1 ? `<div style="display:flex;flex-wrap:wrap;gap:3px 5px">${s[k].map((w) => pill(w, 16, 'style="padding:1px 8px"')).join('')}</div>` + writeRows(1, cw - 16, 46) : writeRows(level === 2 ? 2 : 1, cw - 16, 46)}</div>`;
  const grid = `<div style="display:grid;grid-template-columns:repeat(2,${cw}px);gap:8px 19px;width:${W}px;flex:1 1 auto">${SENSES.map(box).join('')}</div>`;
  const write = soft(`${head('Beskriv platsen med tre meningar.', 16)}${writeRows(level === 3 ? 2 : 3, W - 30, 48)}${level === 3 ? `${label('Samma plats en annan årstid. Vilken årstid väljer du?', 15, { color: T.teal })}${writeRows(2, W - 30, 48)}` : ''}`, 'flex-shrink:0;align-items:flex-start;gap:3px');
  return {
    html: top + grid + write,
    teach: [{ b: 'Så gör ni:', t: 'titta på bilden tillsammans. Barnen använder alla sinnen, och orden blir sedan meningar.' },
      { b: 'Prata om:', t: 'en bra beskrivning gör att läsaren ser platsen framför sig, till exempel vinden i träden i stället för det blåste.' }],
    meta: { words: [s.place], text: s.place },
  };
}

/* ================================================================ G3-746 Sambandsord */
const cap = (w) => w[0].toUpperCase() + w.slice(1);
function samband(level, rng, c) {
  const st = vpick(B.LINK_STORIES, c);
  const nGaps = level === 1 ? 6 : 8;
  const gapIdx = new Set(rng.sample(st.sents.map((_, i) => i), nGaps));
  const capH = 16, GW = 130, GH = level === 1 ? 40 : 44; // level 1: the word bank takes room, the boxes are a little lower
  const parts = st.sents.map((s, i) => {
    const gap = gapIdx.has(i);
    if (s.length === 2) return gap ? `<span style="display:contents" data-s3a-item="${esc(s[0])}">${gapBox(GW, GH, s[0])}</span>${readLine(s[1], capH, { contents: true })}` : readLine(`${s[0]} ${s[1]}`, capH, { contents: true });
    return gap ? `${readLine(s[0], capH, { contents: true })}<span style="display:contents" data-s3a-item="${esc(s[1])}">${gapBox(GW, GH, s[1])}</span>${readLine(s[2], capH, { contents: true })}` : readLine(`${s[0]} ${s[1]} ${s[2]}`, capH, { contents: true });
  }).join('');
  const bank = level === 1 ? `<div style="display:flex;flex-wrap:wrap;gap:6px;justify-content:center;width:100%">${B.LINK_BANK.map((w) => pill(w, 16, 'style="padding:1px 8px"')).join('')}</div>` : '';
  const story = soft(`${bank}${readLine(st.title, 20)}<div data-s3a-story="${esc(st.title)}" style="display:flex;flex-wrap:wrap;align-items:flex-end;column-gap:${Math.round(capH * 0.75)}px;row-gap:${level === 1 ? 3 : 6}px;width:${W - 30}px">${parts}</div>`, 'flex:1 1 auto;align-items:flex-start;justify-content:space-around;gap:6px');
  let two, twoFacit;
  if (level === 3) {
    const j = vpick(B.JOIN, c);
    two = soft(`${head('Bind ihop meningarna till ett stycke med sambandsord.', 16)}${readLine(j.join(' '), 17, { maxW: W - 30, rowGap: 6 })}${writeRows(2, W - 30, 48)}`, 'flex-shrink:0;align-items:flex-start;gap:4px');
    twoFacit = 'Stycket: meningarna bundna med till exempel och, när, därför, sedan och till slut.';
  } else {
    const r = vpick(B.SEDAN_ROWS, c);
    two = soft(`${head('Alla meningar börjar med sedan. Skriv om dem med andra sambandsord.', 16)}${readLine(r.join(' '), 17, { maxW: W - 30, rowGap: 6 })}${writeRows(2, W - 30, 48)}`, 'flex-shrink:0;align-items:flex-start;gap:4px');
    twoFacit = 'Sedan-meningarna: till exempel Först, Efter en stund, Plötsligt, Till slut.';
  }
  const gaps = st.sents.filter((_, i) => gapIdx.has(i)).map((s) => (s.length === 2 ? s[0] : s[1]));
  return {
    html: story + two,
    teach: [{ b: 'Så gör ni:', t: 'sambandsord binder ihop meningarna och visar när saker händer. Flera ord kan passa i en ruta. Läs berättelsen högt med barnens ord: låter den bra?' },
      facit(`orden i rutorna: ${gaps.join(', ')}. Andra ord som passar är också rätt. ${twoFacit}`)],
    meta: { words: [st.title], text: st.title, gaps: gaps.length },
  };
}

/* ================================================================ G3-747 Repliker */
const CUE_KIND = { shout: 'shout', ask: 'speech', whisper: 'whisper', say: 'speech' };
function comicPanel(p, i, look, w, h, capH) {
  const s = (h - 8) / 70;
  const ch = ART.child(22 * s + 4, h - 4, s, look, { mood: p.cue === 'whisper' ? 'calm' : 'open', look: 1, turn: 1 });
  const kid = svg(48 * s, h, ch.svg, 'data-lcs-prim="sk-art"');
  const bw = w - 48 * s - 18;
  const bh = Math.max(96, h - 34);
  return `<div class="s3a-panel" data-dk-box data-s3a-panel="${i + 1}" data-s3a-cue="${p.cue}" style="width:${w}px;height:${h + 30}px;flex-direction:row;align-items:flex-end;justify-content:flex-start;gap:6px">${label(String(i + 1), 15, { head: true, attrs: 'style="position:absolute;left:6px;top:2px"' })}${art(kid)}<div style="display:flex;flex-direction:column;align-items:center;gap:2px">${K.bubble(CUE_KIND[p.cue], bw, bh, readLine(p.say, capH, { maxW: Math.floor(bw * 0.74), rowGap: 3, justify: 'center' }))}${label(p.who, 15, { head: true })}</div></div>`;
}
function repliker(level, rng, c) {
  const cm = vpick(B.COMICS, c);
  const looks = { [cm.a]: 0, [cm.b]: 1 };
  const pw = 330, ph = level === 1 ? 128 : 96;
  const panels = `<div style="display:grid;grid-template-columns:repeat(2,${pw}px);gap:8px 15px;width:${W}px">${cm.panels.map((p, i) => comicPanel(p, i, looks[p.who], pw, ph, 16)).join('')}</div>`;
  const verbs = soft(`${head('Ord för att säga', 16)}<div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;justify-content:center;width:100%">${B.SPEECH_VERBS.map((w) => pill(w, 16, 'style="padding:1px 10px"')).join('')}</div>`, 'flex-shrink:0;align-items:flex-start;gap:2px;padding:5px 12px');
  const MODELS = [['– Hej! Ska vi leka? frågade Sam.', '– Ja, gärna! svarade Mira.'], ['– Titta, det snöar! ropade Ella.', '– Kom, vi går ut! sa Omar.']];
  const mdl = MODELS[(Math.max(1, Number(c && c.variant) || 1) - 1) % 2];
  const model = level === 3 ? `<div style="display:flex;flex-direction:column;gap:4px">${label('Så här kan en dialog börja', 15, { color: T.teal })}${K.para(mdl[0], 18, W - 40)}${K.para(mdl[1], 18, W - 40)}</div>` : `<div style="display:flex;align-items:center;gap:10px">${label('Så här', 15, { color: T.teal })}${K.para('– Hej! sa Sam.', 18, 300)}</div>`;
  const n = level === 1 ? 2 : level === 2 ? 4 : 7;
  const rows = soft(`${head(level === 3 ? 'Skriv en egen dialog. En ny rad och ett pratminus för varje replik.' : level === 1 ? 'Skriv bubblorna i bild 1 och 2 som repliker.' : 'Skriv alla fyra bubblorna som repliker.', 16)}${model}${Array.from({ length: n }, (_, i) => dashRow(W - 30, level === 3 ? 46 : 48, 20, `data-s3a-item="rad ${i + 1}"`)).join('')}`, 'flex:1 1 auto;align-items:flex-start;justify-content:space-around;gap:4px');
  const ans = cm.panels.slice(0, level === 1 ? 2 : 4).map((p) => `– ${p.say.replace(/\.$/, ',')} ${p.verb} ${p.who}.`).join(' ');
  return {
    html: (level === 3 ? '' : panels) + verbs + rows,
    teach: [{ b: 'Så gör ni:', t: 'en replik är det någon säger. Den börjar på en ny rad med ett pratminus. Efter repliken berättar vi vem som säger den och hur, till exempel ropade Ella.' },
      { b: 'Prata om:', t: level === 3 ? 'byt rad varje gång en ny person pratar, då ser läsaren vem som säger vad.' : 'en streckad bubbla är en viskning, strålar runt bubblan är ett rop.' },
      facit(level === 3 ? 'En egen dialog: varje replik på en ny rad med pratminus och ett ord för att säga.' : `${ans} Andra ord för att säga som passar är också rätt.`)],
    meta: { words: [cm.title, ...cm.panels.map((p) => p.say)], text: cm.title },
  };
}

/* ================================================================ G3-748 Från plan till text */
const PLAN = [['personer', 'Personer', 'Vem handlar berättelsen om?'], ['miljo', 'Miljö', 'Var och när händer det?'], ['problem', 'Problem', 'Vad händer? Vad blir svårt?'], ['losning', 'Lösning', 'Hur löser de problemet?'], ['slut', 'Slut', 'Hur slutar det?']];
function writingPage(title) {
  const rowsH = 48;
  const margin = (k) => `<div style="display:flex;flex-direction:column;align-items:center;gap:3px">${art(K.partSign(k, 30))}${tickBox(26)}</div>`;
  return {
    title: 'Min berättelse',
    bodyHtml: `<style>${SVA.CSS}${K.CSS}</style><div data-s3a-writepage="1" style="display:flex;flex-direction:column;gap:6px;width:${W}px;padding-top:4px"><div style="display:flex;align-items:flex-end;gap:10px">${label('Titel', 16, { head: true })}${title ? readLine(title, 22) : writeRows(1, 480, 48)}</div>${[['inledning', 5], ['handelse', 6], ['avslutning', 5]].map(([k, m]) => `<div style="display:flex;gap:10px;align-items:flex-start"><div style="width:44px;padding-top:6px;display:flex;justify-content:center">${margin(k)}</div>${writeRows(m, W - 56, rowsH)}</div>`).join('')}</div>`,
  };
}
function plan(level, rng, c) {
  let start, title = null, startFacit;
  if (level === 1) {
    const ser = vpick(B.SERIES, c);
    start = soft(`${head('Bilderna visar hur berättelsen börjar.', 16)}<div style="display:flex;justify-content:space-around;width:100%">${ser.map((w, i) => `<div style="display:flex;flex-direction:column;align-items:center;gap:2px">${label(String(i + 1), 16, { head: true })}${picBox(w, 104)}${readLine(w, 16)}</div>`).join('')}</div>`, 'flex-shrink:0');
    startFacit = ser.join(', ');
  } else if (level === 2) {
    const p = vpick(B.PIC_TITLES, c);
    start = soft(`${head('Välj en titel till bilden. Kryssa i.', 16)}<div style="display:flex;align-items:center;gap:18px;width:100%">${picBox(p.pic, 120)}<div style="display:flex;flex-direction:column;gap:6px">${p.titles.map((t) => `<div style="display:flex;align-items:center;gap:8px">${tickBox(28)}${readLine(t, 18)}</div>`).join('')}</div></div>`, 'flex-shrink:0;align-items:flex-start');
    startFacit = p.pic;
  } else {
    title = 'Den hemliga dörren';
    const ws = vpick([['dörr'], ['dörr', 'nyckel']], c);
    start = soft(`<div style="display:flex;align-items:center;gap:18px;width:100%">${ws.map((w) => picBox(w, 110)).join('')}<div style="display:flex;flex-direction:column;gap:6px;align-items:flex-start">${label('Berättelsen heter', 16, { head: true })}${readLine(title, 26)}</div></div>`, 'flex-shrink:0;align-items:flex-start');
    startFacit = ws.join(', ');
  }
  const planCard = soft(`${head('Min plan', 17)}${PLAN.map(([k, n, q]) => `<div data-s3a-item="${k}" style="display:flex;align-items:center;gap:8px;width:100%">${art(K.mapSign(k, 34))}<div style="display:flex;flex-direction:column;align-items:flex-start;width:150px">${label(n, 16, { head: true })}${label(q, 14, { wrap: true, width: 150 })}</div>${writeRows(level === 3 || k === 'problem' || k === 'losning' ? 2 : 1, W - 230, 46)}</div>`).join('')}`, 'flex:1 1 auto;align-items:flex-start;justify-content:space-around;gap:4px');
  return {
    html: start + planCard,
    pages: [writingPage(title)],
    teach: [{ b: 'Så gör ni:', t: 'barnen fyller i planen med stödord. Sedan skriver de berättelsen på nästa sida och följer planen. Tecknen i marginalen kryssas i när inledningen, händelsen och avslutningen är skrivna.' },
      { b: 'Prata om:', t: 'planen är en karta. Man får ändra den medan man skriver.' }],
    meta: { words: title ? [title] : [], text: startFacit },
  };
}

/* ================================================================ G3-749 Bearbeta texten */
const TOOLS = [['till', 'Lägg till'], ['bort', 'Ta bort'], ['byt', 'Byt ord']];
function bearbeta(level, rng, c) {
  const r = vpick(B.REVISE, c);
  const faults = r.text.filter((s) => s[1]).length + 1;
  const toolKey = soft(`<div style="display:flex;justify-content:space-around;width:100%;align-items:center">${TOOLS.map(([k, n]) => `<div style="display:flex;align-items:center;gap:8px">${art(K.toolSign(k, 36))}${label(n, 16, { head: true })}</div>`).join('')}</div>`, 'flex-shrink:0;padding:6px 12px');
  const capH = level === 3 ? 16 : 19;
  const sents = r.text.map(([s, tool, part]) => {
    const words = s.split(' ');
    const pw = part ? part.split(' ') : [];
    const under = [];
    if (level === 1 && tool) for (let i = 0; i + pw.length <= words.length; i++) if (pw.every((p, j) => words[i + j].replace(/[.,!?]+$/, '') === p)) for (let j = 0; j < pw.length; j++) under.push(i + j);
    const sign = level === 1 && tool ? art(K.toolSign(tool, 30), `data-s3a-mark="${tool}"`) : '';
    return `${readLine(s, capH, { contents: true, underline: under, attrs: tool ? `data-s3a-fault="${tool}" data-s3a-part="${esc(part)}"` : '' })}${sign}`;
  }).join('');
  const endMark = level === 1 ? `<div style="display:flex;align-items:center;gap:6px">${art(K.toolSign('till', 30), 'data-s3a-mark="till"')}${label('Här fattas ett slut.', 15, { color: T.coral })}</div>` : '';
  const text = soft(`${head(level === 1 ? 'Kompisens text. Ställena att ändra är markerade.' : `Kompisens text. Hitta ${faults === 4 ? 'fyra' : 'tre'} ställen att ändra, också slutet som fattas.`, 16)}${readLine(r.title, 24)}<div data-s3a-text="${esc(r.title)}" style="display:flex;flex-wrap:wrap;align-items:flex-end;column-gap:${Math.round(capH * 0.75)}px;row-gap:12px;width:${W - 30}px">${sents}</div>${endMark}`, 'flex-shrink:0;align-items:flex-start;gap:6px');
  const better = soft(`${head('Skriv texten bättre.', 16)}${writeRows(level === 3 ? 3 : level === 2 ? 6 : 4, W - 30, level === 3 ? 46 : 48)}`, 'flex:1 1 auto;align-items:flex-start;justify-content:space-around;gap:2px');
  const own = level === 3 ? soft(`${head('Ta fram en egen berättelse och använd verktygen på den.', 16)}<div style="display:flex;justify-content:space-between;width:100%">${TOOLS.map(([k, n]) => `<div style="display:flex;align-items:center;gap:6px">${tickBox(26)}${art(K.toolSign(k, 26))}${label(n, 15)}</div>`).join('')}</div>${label('Det här ändrade jag', 15, { color: T.teal })}${writeRows(3, W - 30, 46)}`, 'flex-shrink:0;align-items:flex-start;gap:4px') : '';
  const list = r.text.filter((s) => s[1]).map(([s, tool, part]) => `${TOOLS.find((x) => x[0] === tool)[1].toLowerCase()} ${part}`).join(', ');
  return {
    html: (level === 3 ? '' : toolKey) + text + better + own, // level 3: the signs with their names stand at the own story
    teach: [{ b: 'Så gör ni:', t: 'att bearbeta är att göra texten bättre. Man kan lägga till något, ta bort något som upprepas eller byta ett ord mot ett som säger mer.' },
      facit(`${list} och lägg till ett slut. Till exempel: ${r.title === 'I djurparken' ? 'Vi såg apor, åt glass och såg lejon. Lejonen var stora och starka. Glassen var god.' : 'Vi bakade bullar, kakor och en tårta. Degen var mjuk och skön att knåda.'}`)],
    meta: { words: [r.title], text: r.title, faults },
  };
}

/* ================================================================ G3-750 Respons */
const tickOpt = (t, right) => `<div data-svb-answer="${right ? 'right' : 'wrong'}" style="display:flex;align-items:center;gap:5px">${tickBox(26)}${label(t, 15)}</div>`;
/** the checklist: one row a point, ja / inte än to tick for each text (names: the texts' names, ps: their texts) */
function checklist(ps, names) {
  const colHead = names.length > 1 ? `<div style="display:flex;align-items:center;width:100%"><div style="width:220px">${head('Finns det med?', 16)}</div>${names.map((n) => `<div style="width:${names.length > 1 ? 205 : 220}px">${label(n, 15, { head: true })}</div>`).join('')}</div>` : '';
  return `<div style="display:flex;flex-direction:column;gap:2px;width:100%">${colHead}${B.CHECKS.map(([k, n]) => `<div data-s3a-item="${esc(k)}" style="display:flex;align-items:center;width:100%"><div style="width:220px">${label(n, 15)}</div>${ps.map((p, i) => `<div data-svb-one="${esc(names[i] + ' ' + k)}" style="display:flex;gap:14px;width:${names.length > 1 ? 205 : 220}px">${tickOpt('ja', p.miss !== k)}${tickOpt('inte än', p.miss === k)}</div>`).join('')}</div>`).join('')}</div>`;
}
function peerText(p, w, capH) { return `<div style="display:flex;flex-direction:column;align-items:flex-start;gap:4px">${readLine(p.title, capH + 4)}<div data-s3a-peer="${esc(p.title)}" data-s3a-miss="${p.miss}" style="display:flex;flex-wrap:wrap;align-items:flex-end;column-gap:${Math.round(capH * 0.75)}px;row-gap:${capH < 17 ? 5 : 8}px;width:${w}px">${p.text.map((s) => readLine(s, capH, { contents: true })).join('')}</div></div>`; }
function respons(level, rng, c) {
  const v = Math.max(1, Number(c && c.variant) || 1);
  // levels 1-2: the copy picks the text (copies 1 and 2 never share it; over the copies every point is the miss as often)
  const ps = level === 3 ? [B.PEER[(v - 1) % B.PEER.length], B.PEER[v % B.PEER.length]] : [B.PEER[(v - 1 + (level - 1) * 2) % B.PEER.length]];
  let top;
  if (level === 3) top = `<div style="display:flex;justify-content:space-between;width:${W}px;flex-shrink:0">${ps.map((p, i) => soft(`${label(`Text ${i === 0 ? 'A' : 'B'}`, 15, { head: true })}${peerText(p, 306, 16)}`, 'width:330px;align-items:flex-start;gap:2px;padding:6px 10px')).join('')}</div>` + soft(`${checklist(ps, ['Text A', 'Text B'])}${K.labelRow('Det här är olika', W - 170)}`, 'flex-shrink:0;align-items:flex-start;gap:3px');
  else top = soft(`${head('Kompisens text', 16)}${peerText(ps[0], W - 30, 17)}`, 'flex-shrink:0;align-items:flex-start;gap:4px') + soft(`${head('Finns det med? Kryssa i ja eller inte än.', 16)}${checklist(ps, ['text'])}`, 'flex-shrink:0;align-items:flex-start;gap:3px');
  const starRow = (lead, w = W) => `<div style="display:flex;align-items:flex-end;gap:8px;width:${w === W ? '100%' : w + 'px'}">${art(K.starSign(32))}${level === 1 ? starterRow(lead, w - 70, 46, 18) : writeRows(1, w - 70, 46)}</div>`;
  const wishRow = `<div style="display:flex;align-items:flex-end;gap:8px;width:100%">${art(K.wandSign(32))}${level === 1 ? starterRow('Jag önskar att', W - 70, 46, 18) : writeRows(1, W - 70, 46)}</div>`;
  const stars = soft(`<div style="display:flex;align-items:center;gap:18px">${head(level === 3 ? 'Välj en text. Skriv två stjärnor och en önskan.' : 'Två stjärnor och en önskan', 16)}${level === 3 ? ['Text A', 'Text B'].map((t) => `<div style="display:flex;align-items:center;gap:6px">${tickBox(26)}${label(t, 15)}</div>`).join('') : ''}</div>${level === 3 ? `<div style="display:flex;justify-content:space-between;width:100%">${starRow('', 312)}${starRow('', 312)}</div>` : starRow('Det är bra att') + starRow('Jag gillar')}${wishRow}`, 'flex:1 1 auto;align-items:flex-start;justify-content:space-around;gap:3px');
  const end = level === 3 ? '' : soft(`${label('Skribenten skriver', 15, { color: T.teal })}${K.labelRow('Det här ändrar jag', W - 200)}`, 'flex-shrink:0;align-items:flex-start;gap:2px');
  const missName = (p) => B.CHECKS.find((x) => x[0] === p.miss)[1].toLowerCase();
  return {
    html: top + stars + end,
    teach: [{ b: 'Så gör ni:', t: 'respons hjälper en kompis att göra texten bättre. Börja med det som är bra.' },
      facit(ps.map((p, i) => `${level === 3 ? `Text ${i === 0 ? 'A' : 'B'}: ` : ''}inte än vid ${missName(p)}, ja vid de andra.`).join(' '))],
    meta: { words: ps.map((p) => p.title), text: ps.map((p) => p.title).join(' '), miss: ps.map((p) => p.miss).join(',') },
  };
}

module.exports = { PAGES: { inledning, miljo, samband, repliker, plan, bearbeta, respons } };
