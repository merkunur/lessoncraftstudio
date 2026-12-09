/**
 * berattelse-sv-2b.js — the story pages of Batch SV-2b (Daily Teaching System Stage F-3, 2026-12-09), Swedish årskurs 2
 * (the unit «Berättande texter»):
 *   G2-733 berättelsens tre delar   a story in paragraphs on a page to cut apart; the child glues them on a staircase
 *                                   (inledning, händelse, avslutning; level 3: the händelse as a problem and a solution)
 *   G2-734 personbeskrivning        a drawn child and a short text about what the child does; the child writes how the
 *                                   person looks and what the person is like, and what in the text shows it
 *   G2-735 berättelsekarta          a plan in five boxes: vem, var, problemet, lösningen, slutet
 *   G2-736 skriva en berättelse     a title and the three parts, with the link words in the margin
 *   G2-737 läsa för en kompis       a check list before and after, two stars and a wish, a paragraph written again
 * Built on kit-sv-2b.js; every word a child reads is within the reading scope of stage 15 (data/literacy/sv-2b.js).
 */
'use strict';
const K = require('./kit-sv-2b.js');
const { B, SVA, SVB, W, T, C, esc, f1, label, readLine, writeRows, drawBox, starterRow, tickBox, pic, pill, head, soft, vpick, art, card, glueBox, cutPiece, facit } = K;

const signHead = (signSvg, text, size = 16) => `<div style="display:flex;align-items:center;gap:8px;flex-shrink:0">${art(signSvg)}${head(text, size)}</div>`;

/* ================================================================ G2-733 the three parts of a story */
const LINE_H = (capH, gap) => SVA.textSvg('Åg', { capH }).h + gap;
/** the number of lines a text takes at a cap height and a width (the words drawn one by one, as readLine draws them) */
function linesOf(text, capH, maxW) {
  const sp = Math.round(capH * 0.75); let n = 1, x = 0;
  for (const w of String(text).split(/\s+/).filter(Boolean)) { const ww = /^(–|…)$/.test(w) ? (w === '–' ? 46 : 52) * capH / 68 : SVA.textSvg(w, { capH }).w; if (x && x + sp + ww > maxW) { n++; x = ww; } else x += (x ? sp : 0) + ww; }
  return n;
}
/** a reorder of 0..n-1 that never starts with the first part (so it is never the right order either): every such
 * order equally often (three parts: the four orders 102, 120, 201, 210) */
function notInOrder(rng, n) {
  if (n === 3) return [[1, 0, 2], [1, 2, 0], [2, 0, 1], [2, 1, 0]][rng.int(0, 3)].slice();
  for (let k = 0; k < 200; k++) { const o = rng.shuffle([...Array(n).keys()]); if (o[0] !== 0) return o; }
  return [...Array(n).keys()].reverse();
}
function delar(level, rng, c) {
  const s = level === 3 ? vpick(B.STORY4, c) : vpick(B.STORY3.filter((x) => x.level === level), c);
  const n = s.parts.length;
  const capH = level === 3 ? 15 : 16, gap = level === 3 ? 3 : 6;
  const PW = level === 3 ? 630 : 610, picW = level === 1 ? 52 : 0;
  const textW = PW - 22 - (picW ? picW + 10 : 0);
  const lines = Math.max(...s.parts.map(([, p]) => linesOf(p, capH, textW)));
  const PH = Math.ceil(lines * LINE_H(capH, gap) - gap + 18);
  const M = level === 3 ? 20 : 30;                                       // the glue box: 8 mm (level 3: 5 mm) wider and taller than its strip
  const GW = PW + M, GH = PH + M, step = Math.floor((W - GW) / (n - 1));
  const steps = s.parts.map(([k], i) => `<div data-s2b-item="${k}" style="display:flex;flex-direction:column;align-items:flex-start;gap:3px;width:${W}px;padding-left:${i * step}px;box-sizing:border-box;flex-shrink:0">${signHead(K.partSign(k, level === 3 ? 22 : 28), `${i + 1}. ${B.STORY_STEPS[k]}`, 15)}${glueBox(GW, GH, `data-s2b-glue="${k}"`)}</div>`);
  const order = notInOrder(rng, n);
  const pieces = order.map((i) => {
    const [k, p] = s.parts[i];
    const inner = `<div style="display:flex;align-items:center;gap:10px;width:100%;padding:0 10px">${picW ? pic(s.pics[i], picW) : ''}${readLine(p, capH, { maxW: textW, rowGap: gap })}</div>`;
    return cutPiece(inner, PW, PH, `data-s2b-piece="${k}"`);
  });
  const cutPage = `<div data-s2b-cutpage="1" style="display:flex;flex-direction:column;align-items:center;gap:${level === 3 ? 22 : 34}px;width:${W}px;padding-top:10px">${pieces.join('')}</div>`;
  const rubrik = `<div style="display:flex;align-items:flex-end;gap:10px;flex-shrink:0;width:${W}px">${label('Rubrik:', 16, { color: T.teal })}${writeRows(1, W - 90, 48)}</div>`;
  return {
    html: rubrik + `<div style="display:flex;flex-direction:column;justify-content:space-between;flex:1 1 auto;gap:4px">${steps.join('')}</div>`,
    pages: [{ title: 'Klipp ut styckena', bodyHtml: cutPage }],
    rootAttrs: `data-s2b-order="${order.map((i) => s.parts[i][0]).join(' ')}"`,
    teach: [{ b: 'Så gör ni:', t: 'skriv ut sidan med styckena och låt barnen klippa ut dem.' },
      { b: 'Prata om:', t: level === 3 ? 'händelsen har ett problem och en lösning. Vad är problemet, och hur löses det? Vilka ord visar att något nytt händer, till exempel plötsligt eller då?' : 'inledningen berättar vem, var och när. Händelsen berättar vad som händer. Avslutningen berättar hur det slutar. Vilka ord visar var en ny del börjar?', off: true },
      facit(`berättelsen heter ${s.title}. Rätt ordning: ${s.parts.map(([k], i) => `${i + 1} ${B.STORY_STEPS[k].toLowerCase()} (${s.parts[i][1].split(/[.!?]/)[0]})`).join(', ')}.`)],
    meta: { words: [s.title], text: s.title, story: s.title, order: order.map((i) => s.parts[i][0]) },
  };
}

/* ================================================================ G2-734 describing a person */
function personSvg(look, h = 196) {
  const Kp = require('./dk-social-k-art.js');
  const s = h / 70, w = Math.round(46 * s * 0.95);
  const p = Kp.person({ age: 'child', x: w / 2, y: h - 2, s, skin: look.skin, hair: look.hair, hairColor: look.hairColor, top: look.top, bottom: look.bottom, bottomColor: look.bottomColor, glasses: look.glasses, mood: 'smile' });
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" style="display:block;overflow:visible" data-lcs-prim="sk-art" data-s2b-person="1">${p.svg}</svg>`;
}
function person(level, rng, c) {
  const p = vpick(B.PERSONS_DESC, c);
  const pron = p.text[1].split(' ')[0];                                 // Hon / Han: the text's own pronoun
  const text = soft(`<div style="display:flex;flex-direction:column;align-items:flex-start;gap:9px">${p.text.map((t) => readLine(t, 18, { maxW: W - 180 })).join('')}</div>`, 'flex:1 1 auto;align-items:flex-start;justify-content:center;width:auto');
  const top = `<div style="display:flex;align-items:center;gap:14px;width:${W}px;flex-shrink:0">${art(personSvg(p.look))}${text}</div>`;
  const colW = (W - 14) / 2;
  const bankOf = (t, f, k) => { const ws = rng.shuffle(t.concat(f)); return `<div data-s2b-bank="${k}" style="display:flex;flex-wrap:wrap;gap:5px 6px;justify-content:center;width:${colW - 20}px">${ws.map((w) => pill(w, 16, `data-s2b-true="${t.includes(w) ? 'ja' : 'nej'}"`)).join('')}</div>`; };
  const rowsN = level === 2 ? 3 : 2;
  const field = (k, sign, title, t, f) => card(`${signHead(sign, title)}${writeRows(rowsN, colW - 24, 48)}${level === 1 ? bankOf(t, f, k) : ''}`, colW, 'auto', `data-s2b-item="${k}"`, 'align-items:center;justify-content:space-around;padding:5px 10px;gap:4px;flex:1 1 auto', true);
  const fields = `<div style="display:flex;gap:14px;width:${W}px;flex:1 1 auto">${field('ser-ut', K.eyeSign(28), `Så ser ${p.name} ut`, p.looksTrue, p.looksFalse)}${field('ar', K.starSign(28), `Så är ${p.name}`, p.traitsTrue, p.traitsFalse)}</div>`;
  const trait = p.traitsTrue[(Math.max(1, Number(c && c.variant) || 1) + level) % p.traitsTrue.length];
  const shows = level === 3
    ? card(`${head('Skriv en beskrivning med tre meningar.', 16)}${writeRows(3, W - 30, 48)}`, W, 'auto', 'data-s2b-item="beskrivning"', 'align-items:flex-start;padding:5px 12px')
    : card(starterRow(`${p.name} är ${trait}, för ${pron.toLowerCase()}`, W - 30, 48, 18), W, 'auto', `data-s2b-item="visar" data-s2b-trait="${esc(trait)}"`, 'padding:6px 12px', true);
  return {
    html: top + fields + shows,
    teach: [{ b: 'Så gör ni:', t: level === 1 ? 'läs texten högt. Barnen väljer bara de ord som stämmer.' : 'läs texten högt. Bilden visar hur personen ser ut, texten visar hur personen är.' },
      { b: 'Prata om:', t: 'hur någon ser ut ser vi på bilden. Hur någon är ser vi på vad personen gör. Hen kan vi säga om en person när vi inte vet eller inte behöver säga om det är en flicka eller en pojke.', off: true },
      facit(`${p.name}. Ser ut: ${p.looksTrue.join(', ')}. Är: ${p.traitsTrue.map((t) => `${t} (${p.show[t]})`).join(', ')}.${level === 1 ? ` Ord som inte stämmer: ${p.looksFalse.concat(p.traitsFalse).join(', ')}.` : ''}`)],
    meta: { words: [p.name], text: p.text.join(' '), person: p.name, trait: level === 3 ? null : trait },
  };
}

/* ================================================================ G2-735 story map */
function karta(level, rng, c) {
  const ideas = vpick(B.MAP_IDEAS, c);
  const fieldW = (W - 12) / 2;
  const inner = (k) => {
    if (level === 1) return drawBox(fieldW - 24, 96, '', 'c');
    if (level === 2) return drawBox(fieldW - 24, 70, '', 'c') + writeRows(1, fieldW - 24, 48);
    return writeRows(3, fieldW - 24, 48);
  };
  const box = ([k, t], w = fieldW, body = null) => card(`${signHead(K.mapSign(k, 30), t)}${body || inner(k)}`, w, 'auto', `data-s2b-item="${k}"`, 'align-items:flex-start;padding:5px 10px;gap:4px;flex:1 1 auto', true);
  const F = B.MAP_FIELDS;
  const slutBody = level === 3
    ? `<div style="display:flex;gap:20px;width:100%">${[1, 2].map((i) => `<div data-s2b-ending="${i}" style="display:flex;flex-direction:column;align-items:flex-start;gap:4px;flex:1 1 auto"><div style="display:flex;align-items:center;gap:8px">${tickBox(30)}${label('Slut ' + i, 15, { color: T.teal })}</div>${writeRows(2, (W - 64) / 2, 48)}</div>`).join('')}</div>`
    : (level === 1 ? drawBox(W - 24, 96, '', 'c') : drawBox(W - 24, 70, '', 'c') + writeRows(1, W - 24, 48));
  const grid = `<div style="display:grid;grid-template-columns:1fr 1fr;gap:10px 12px;width:${W}px;flex:1 1 auto">${box(F[0])}${box(F[1])}${box(F[2])}${box(F[3])}</div>`;
  const ideasRow = `<div style="display:flex;align-items:center;gap:10px;flex-shrink:0">${label('Idéer:', 15, { color: T.teal })}${ideas.map((w) => pic(w, 50)).join('')}</div>`;
  return {
    html: ideasRow + grid + box(F[4], W, slutBody),
    teach: [{ b: 'Så gör ni:', t: level === 3 ? 'barnen skriver två slut och väljer ett.' : 'barnen planerar först och skriver eller berättar sedan.' },
      { b: 'Prata om:', t: 'en berättelse blir spännande när någon har ett problem. Hur kan problemet lösas? Bilderna överst är bara idéer, barnen får hitta på något helt eget.', off: true },
      { b: 'Sedan:', t: 'planen kan bli en berättelse på bladet Skriva en berättelse.', off: true }],
    meta: { words: ideas },
  };
}

/* ================================================================ G2-736 writing a story */
function skriva(level, rng, c) {
  const st = vpick(B.STORY_STARTERS, c);
  const marginW = 150, fw = W - marginW - 12;
  const bank = `<div data-s2b-bank="ord" style="display:flex;flex-direction:column;align-items:center;justify-content:space-evenly;gap:10px;width:${marginW}px;flex-shrink:0;padding:8px 0;box-sizing:border-box;border-left:2.5px solid ${T.grid}">${label('Bra ord:', 15, { color: T.teal })}${B.LINK_WORDS.map((w) => pill(w, 16)).join('')}</div>`;
  const ideas = vpick(B.MAP_IDEAS, c);
  const rubrik = `<div style="display:flex;align-items:flex-end;gap:10px;flex-shrink:0;width:${W}px">${label('Rubrik:', 16, { color: T.teal })}${writeRows(1, W - 300, 48)}<div style="display:flex;align-items:center;gap:6px;margin-left:auto">${label('Idéer:', 14, { color: T.teal })}${ideas.map((w) => pic(w, 48)).join('')}</div></div>`;
  if (level === 3) {
    const key = `<div style="display:flex;justify-content:center;gap:26px;flex-shrink:0;width:${W}px">${['Inledning', 'Händelse', 'Avslutning'].map((t, i) => `<div data-s2b-colourkey="${t}" style="display:flex;align-items:center;gap:6px">${tickBox(30)}${art(K.partSign(['inledning', 'handelse', 'avslutning'][i], 26))}${label(t, 15)}</div>`).join('')}</div>`;
    const text = `<div style="display:flex;gap:12px;width:${W}px;flex:1 1 auto"><div data-s2b-item="text" style="display:flex;flex-direction:column;justify-content:space-between;flex:1 1 auto">${writeRows(11, fw, 48)}</div>${bank}</div>`;
    return {
      html: rubrik + text + key,
      teach: [{ b: 'Så gör ni:', t: 'barnen skriver först och markerar sedan de tre delarna med varsin färg.' },
        { b: 'Prata om:', t: 'om det är svårt att markera en del kanske den saknas. Då kan texten bli bättre om barnet skriver till den delen.', off: true }],
      meta: { words: ideas, text: 'egen berättelse' },
    };
  }
  const PARTS = [['inledning', 'Inledning', st.in], ['handelse', 'Händelse', st.ha], ['avslutning', 'Avslutning', st.av]];
  const fields = PARTS.map(([k, t, s]) => card(`${signHead(K.partSign(k, 28), t, 15)}${level === 1 ? starterRow(s, fw - 24, 48, 18) + writeRows(2, fw - 24, 48) : writeRows(3, fw - 24, 48)}`, fw, 'auto', `data-s2b-item="${k}"`, 'align-items:flex-start;padding:4px 10px;gap:2px;flex:1 1 auto', true));
  return {
    html: rubrik + `<div style="display:flex;gap:12px;width:${W}px;flex:1 1 auto"><div style="display:flex;flex-direction:column;gap:8px;width:${fw}px">${fields.join('')}</div>${bank}</div>`,
    teach: [{ b: 'Så gör ni:', t: 'barnen kan använda sin berättelsekarta som plan.' },
      { b: 'Bra ord:', t: 'en dag, plötsligt, sedan, efter det och till slut binder ihop texten och visar att något nytt händer.', off: true }],
    meta: { words: level === 1 ? [st.in, st.ha, st.av].concat(ideas) : ideas, text: 'egen berättelse' },
  };
}

/* ================================================================ G2-737 reading to a friend and improving */
/** «Aa.» in school print in a square: a capital letter, a small letter and a full stop */
function aaSign(px = 28) {
  const t = SVA.textSvg('Aa.', { capH: Math.round(px * 0.42), color: T.teal });
  return K.svg(px * 1.3, px, `<rect x="1.5" y="1.5" width="${f1(px * 1.3 - 3)}" height="${f1(px - 3)}" rx="4" fill="#FFFFFF" stroke="${T.ink}" stroke-width="1.6"/>` + t.svg.replace('<svg ', `<svg x="${f1((px * 1.3 - t.w) / 2)}" y="${f1((px - t.h) / 2)}" `), 'data-s2b-sign="punkt"');
}
function respons(level, rng, c) {
  const st = vpick(B.RESPONSE_STARTERS, c);
  const QSIGN = { in: K.partSign('inledning', 28), ha: K.partSign('handelse', 28), slut: K.partSign('avslutning', 28), vem: K.mapSign('vem', 28), punkt: aaSign(28) };
  const qRow = ([k, q]) => `<div data-s2b-item="${k}" style="display:flex;align-items:center;gap:10px;width:${W - 30}px">${level === 1 ? art(QSIGN[k]) : ''}<div style="flex:1 1 auto">${readLine(q, 18)}</div><div style="width:70px;display:flex;justify-content:center">${tickBox(30)}</div><div style="width:70px;display:flex;justify-content:center">${tickBox(30)}</div></div>`;
  const checks = card(`<div style="display:flex;justify-content:flex-end;gap:0;width:${W - 30}px">${['Före', 'Efter'].map((t) => `<div style="width:70px;display:flex;justify-content:center">${head(t, 15)}</div>`).join('')}</div>${B.CHECK_QS.concat([vpick(B.CHECK_Q4, c)]).map(qRow).join('')}`, W, 'auto', 'data-s2b-checks="1"', 'align-items:center;padding:5px 10px;gap:6px', true);
  let rest;
  if (level === 1) rest = card(`${head('Kompisen ritar det bästa i berättelsen.', 16)}${drawBox(W - 30, 180, '', 'c')}<div style="display:flex;align-items:flex-end;gap:8px">${label('Kompisens namn:', 15, { color: T.teal })}${writeRows(1, 300, 48)}</div>`, W, 'auto', 'data-s2b-item="bast"', 'align-items:center;padding:6px 12px;flex:1 1 auto');
  else {
    const lines = [[K.starSign(30), st.star], [K.starSign(30), st.star], [K.wandSign(30), st.wish]];
    const sw = card(`${head('Kompisen skriver två stjärnor och en önskan.', 16)}${lines.map(([s, t], i) => `<div data-s2b-item="${i < 2 ? 'stjarna ' + (i + 1) : 'onskan'}" style="display:flex;flex-direction:column;align-items:flex-end;gap:2px"><div style="display:flex;align-items:flex-end;gap:8px">${art(s)}${starterRow(t, W - 80, 48, 18)}</div>${level === 2 ? writeRows(1, W - 80, 48) : ''}</div>`).join('')}`, W, 'auto', 'data-s2b-response="1"', 'align-items:flex-start;justify-content:space-evenly;padding:5px 12px;gap:4px;flex:1 1 auto');
    rest = sw + (level === 3 ? card(`${head('Skriv av ett stycke och skriv det du lägger till med en annan färg.', 16)}${writeRows(4, W - 30, 48)}`, W, 'auto', 'data-s2b-item="skriv-om"', 'align-items:flex-start;padding:5px 12px', true) : '');
  }
  return {
    html: checks + rest,
    teach: [{ b: 'Så gör ni:', t: 'barnen arbetar två och två med sina egna berättelser.' },
      { b: 'Före och efter:', t: 'först kryssar barnen i det som finns i texten. Efter att de har förbättrat texten kryssar de igen. Allt ska inte behöva ändras, men något ska bli bättre.', off: true },
      { b: 'En bra önskan:', t: 'gäller en sak som går att ändra, till exempel en inledning som berättar var det händer, eller ett bättre slut.', off: true }],
    meta: { words: level === 1 ? [] : [st.star, st.wish] },
  };
}

const PAGES = { delar, person, karta, skriva, respons };
const makeBerattelseSv2bType = (o) => K.makeType(PAGES, o);
module.exports = { makeBerattelseSv2bType, PAGES, linesOf, notInOrder };
