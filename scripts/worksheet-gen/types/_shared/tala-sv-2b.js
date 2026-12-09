/**
 * tala-sv-2b.js — the talking and listening pages of Batch SV-2b (Daily Teaching System Stage F-3, 2026-12-09), Swedish
 * årskurs 2 (the unit «Samtal och muntlig framställning»):
 *   G2-727 samtal i grupp             a talk mat: the question in the middle, the talk phrases in speech bubbles, a row
 *                                     of rings for each child's turns
 *   G2-728 berätta om en händelse     a plan in four boxes (när, var, vem, vad hände) with the time words, and a
 *                                     listener's box the friend ticks
 *   G2-730 min första presentation    a presentation card about my favourite animal: a picture box, key words, a check
 *                                     list with signs
 *   G2-731 lyssna och ge en kommentar a listener's card for the presentations of friends: something good (the star), a
 *                                     question (the question mark), what I learned (the bulb)
 *   G2-732 rita det jag säger         a barrier game: a secret card with a picture built of shapes, cut off from the box
 *                                     the friend draws in, and the words to tell with
 * Built on kit-sv-2b.js; every word a child reads is within the reading scope of stage 15 (data/literacy/sv-2b.js).
 */
'use strict';
const K = require('./kit-sv-2b.js');
const { B, SVA, W, T, C, esc, f1, label, readLine, writeRows, drawBox, starterRow, tickBox, pic, pill, head, soft, vpick, svg, art, bubble, card } = K;

const ring = (px = 30) => `<span class="svb-ring" data-dk-box data-svb-tick="1" style="width:${px}px;height:${px}px"></span>`;
const signHead = (signSvg, text, size = 17) => `<div style="display:flex;align-items:center;gap:8px;flex-shrink:0">${art(signSvg)}${head(text, size)}</div>`;

/* ================================================================ G2-727 group talk */
function samtal(level, rng, c) {
  const q = vpick(B.TALK_Q, c);
  const phrases = level === 1 ? B.TALK_PHRASES.slice(0, 2) : B.TALK_PHRASES;
  const bub = ([p, k]) => bubble(readLine(p, level === 3 ? 18 : 19, { maxW: 280 }), `data-s2b-item="${esc(k)}" data-s2b-phrase="${esc(p)}"`, level === 3 ? 'width:318px;min-height:44px;padding:1px 14px' : 'width:318px;min-height:58px');
  const top = phrases.slice(0, Math.ceil(phrases.length / 2)), bot = phrases.slice(Math.ceil(phrases.length / 2));
  const bubRow = (ps) => `<div style="display:flex;justify-content:${ps.length > 1 ? 'space-between' : 'center'};width:${W - 20}px;flex-shrink:0;padding-bottom:${level === 3 ? 3 : 12}px">${ps.map(bub).join('')}</div>`;
  const people = `<div style="display:flex;gap:4px">${[0, 1, 2, 3].map((i) => art(svg(26, 30, `<circle cx="13" cy="9" r="7" fill="${T.coralSoft}" stroke="${T.ink}" stroke-width="1.4"/><path d="M 2 30 Q 2 17 13 17 Q 24 17 24 30 Z" fill="${[T.teal, T.coral, C.codePurple, C.codeYellow][i]}" stroke="${T.ink}" stroke-width="1.4"/>`))).join('')}</div>`;
  const mid = `<div class="svb-card" data-dk-box data-s2b-question="${esc(q)}" style="width:${W - 80}px;min-height:${level === 3 ? 60 : 96}px;border-width:3.5px;border-radius:48px;gap:8px;flex-shrink:0">${people}${readLine(q, level === 3 ? 19 : 24, { maxW: W - 130 })}</div>`;
  const tallyRows = Array.from({ length: 4 }, () => `<div style="display:flex;align-items:flex-end;gap:14px">${writeRows(1, 210, 46)}<div style="display:flex;gap:8px;padding-bottom:6px">${Array.from({ length: 8 }, () => ring(level === 3 ? 24 : 30)).join('')}</div></div>`).join('');
  const tally = soft(`${head('Vi turas om. Sätt ett kryss i en ring varje gång du pratar.', 16)}<div style="display:flex;gap:14px"><div style="width:210px">${label('Namn', 15, { color: T.teal })}</div>${label('Gånger vi har pratat', 15, { color: T.teal })}</div>${tallyRows}`, 'flex-shrink:0');
  const thought = level === 3 ? soft(`${head('Gruppens viktigaste tanke:', 16)}${writeRows(2, W - 30, 48)}`, 'flex-shrink:0;align-items:flex-start') : '';
  return {
    html: `<div style="display:flex;flex-direction:column;align-items:center;gap:8px;flex:1 1 auto;justify-content:space-around">${bubRow(top)}${mid}${bot.length ? bubRow(bot) : ''}</div>` + tally + thought,
    teach: [{ b: 'Så gör ni:', t: 'fyra barn delar ett ark. Läs frågan högt. Den som pratar kryssar i en ring.' },
      { b: 'Samtalsledare:', t: 'turas om att vara samtalsledare: hen läser frågan och ser till att alla får prata. Använd namnpinnarna.', off: true },
      { b: 'Samtalsregler:', t: 'en i taget, lyssna och titta på den som pratar, bygg vidare på det någon annan sa. Ett kryss i en ring för varje gång man pratar hjälper gruppen att se att alla får komma till tals.', off: true },
      { b: 'Efteråt:', t: level === 3 ? 'gruppen bestämmer tillsammans vilken tanke som var viktigast och skriver den.' : 'prata om hur det gick: fick alla säga något? Vilken pratbubbla var lättast att använda?', off: true }],
    meta: { words: [q], text: q },
  };
}

/* ================================================================ G2-728 telling about an event */
const arrow = (w = 26) => svg(w, 16, `<path d="M 2 8 L ${w - 7} 8" stroke="${T.teal}" stroke-width="2.6" stroke-linecap="round"/><path d="M ${w - 12} 3 L ${w - 3} 8 L ${w - 12} 13" fill="none" stroke="${T.teal}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>`);
function handelse(level, rng, c) {
  const ideas = vpick(B.EVENT_IDEAS, c);
  const top = `<div style="display:flex;align-items:center;justify-content:flex-end;gap:8px;width:${W}px;flex-shrink:0">${label('Idéer:', 15, { color: T.teal })}${ideas.map((w) => pic(w, 46)).join('')}</div>`;
  const BOX = [['nar', 'När?', K.clockSign(30)], ['var', 'Var?', K.mapSign('var', 30)], ['vem', 'Vem?', K.mapSign('vem', 30)]];
  const bw = (W - 24) / 3;
  const fill = (inner) => `<div style="display:flex;flex-direction:column;justify-content:space-evenly;flex:1 1 auto;width:100%">${inner}</div>`;
  const boxes = BOX.map(([k, t, s]) => card(`${signHead(s, t)}${fill(level === 1 ? drawBox(bw - 26, 96, '', 'c') : writeRows(2, bw - 26, 48))}`, bw, 'auto', `data-s2b-item="${k}"`, 'align-items:flex-start;justify-content:flex-start;padding:6px 10px;flex:1 1 auto', true));
  const tw = (W - 44) / 3;
  const timeRows = level === 1
    ? `<div style="display:flex;gap:12px;width:100%">${B.TIME_WORDS.map((w) => `<div data-s2b-timerow="${w}" style="display:flex;flex-direction:column;align-items:flex-start;gap:4px">${label(w.charAt(0).toUpperCase() + w.slice(1) + ' …', 15, { color: T.teal })}${drawBox(tw - 4, 120, '', 'c')}</div>`).join('')}</div>`
    : B.TIME_WORDS.map((w) => `<div data-s2b-timerow="${w}" style="display:flex;align-items:flex-end;gap:10px;width:100%"><div style="width:96px;flex-shrink:0">${label(w.charAt(0).toUpperCase() + w.slice(1) + ' …', 15, { color: T.teal })}</div>${writeRows(1, W - 140, 48)}</div>`).join('');
  const vad = card(`${signHead(K.partSign('handelse', 30), 'Vad hände?')}${fill(timeRows)}`, W, 'auto', 'data-s2b-item="vad"', 'align-items:flex-start;justify-content:flex-start;padding:6px 10px;flex:1 1 auto', true);
  const grid = `<div style="display:flex;gap:12px;width:${W}px;flex:1 1 auto">${boxes.join('')}</div>` + vad;
  const extra = level === 3 ? card(`<div style="display:flex;align-items:flex-end;gap:10px">${head('Så kändes det:', 16)}${writeRows(1, W - 190, 48)}</div>`, W, 'auto', 'data-s2b-item="kansla"', 'align-items:flex-start;padding:6px 10px', true) : '';
  const listen = ['När?', 'Var?', 'Vem?', 'Först', 'Sedan', 'Till sist'].concat(level === 3 ? ['Känsla'] : []);
  const listener = card(`${head('Kompisen lyssnar och kryssar i det hen hör. Sedan berättar kompisen kort vad hen hörde.', 16)}<div style="display:flex;flex-wrap:wrap;gap:6px 22px;justify-content:center">${listen.map((t) => K.tickLabel(t, '', 16)).join('')}</div>`, W, 'auto', 'data-s2b-listener="1"', 'padding:6px 10px;border-color:' + T.coral);
  return {
    html: top + grid + extra + listener,
    teach: [{ b: 'Så gör ni:', t: 'barnen planerar, berättar för en kompis och byter sedan roll.' },
      { b: 'Ordningsord:', t: 'först, sedan och till sist hjälper lyssnaren att följa med. Visa gärna hur man berättar en händelse själv först, med orden i tur och ordning.', off: true },
      { b: 'Lyssnaren:', t: 'kryssar i det hen hör och återberättar sedan kort: Du var … Först … Fattas något kan hen fråga: När hände det? Var var ni?', off: true }],
    meta: { words: ideas },
  };
}

/* ================================================================ G2-730 presentation card */
function plateSign(px = 30) {
  return svg(px, px, `<circle cx="${f1(px * 0.56)}" cy="${f1(px / 2)}" r="${f1(px * 0.34)}" fill="#FFFFFF" stroke="${T.ink}" stroke-width="1.8"/><circle cx="${f1(px * 0.56)}" cy="${f1(px / 2)}" r="${f1(px * 0.2)}" fill="${T.tealSoft}" stroke="${T.grid}" stroke-width="1.2"/><path d="M ${f1(px * 0.1)} ${f1(px * 0.12)} L ${f1(px * 0.1)} ${f1(px * 0.9)} M ${f1(px * 0.04)} ${f1(px * 0.12)} L ${f1(px * 0.04)} ${f1(px * 0.36)} M ${f1(px * 0.16)} ${f1(px * 0.12)} L ${f1(px * 0.16)} ${f1(px * 0.36)}" stroke="${T.ink}" stroke-width="${f1(px * 0.06)}" stroke-linecap="round"/>`, 'data-s2b-sign="mat"');
}
function presentation(level, rng, c) {
  const ideas = vpick(B.PRES_IDEAS, c);
  const ROWS = [['bor', 'Var det bor', K.mapSign('var', 30)], ['ater', 'Vad det äter', plateSign(30)], ['ser', 'Hur det ser ut', K.eyeSign(30)]];
  const rw = W - 210;
  const rows = ROWS.map(([k, t, s]) => {
    const bank = level === 1 ? `<div data-s2b-bank="${k}" style="display:flex;flex-wrap:wrap;gap:4px 6px;padding-left:4px">${B.PRES_BANK[k].map((w) => pill(w, 16)).join('')}</div>` : '';
    return card(`<div style="display:flex;align-items:flex-end;gap:10px;width:100%"><div style="width:178px;flex-shrink:0">${signHead(s, t, 16)}</div>${writeRows(1, rw, 48)}</div>${bank}`, W, 'auto', `data-s2b-item="${k}"`, 'align-items:flex-start;padding:4px 10px;gap:4px;flex:1 1 auto', true);
  });
  const right = `<div style="display:flex;flex-direction:column;align-items:flex-start;gap:6px;flex:1 1 auto">${label('Mitt favoritdjur är:', 15, { color: T.teal })}${writeRows(1, 320, 48)}${label('Idéer:', 15, { color: T.teal })}<div style="display:flex;gap:8px">${ideas.map((w) => pic(w, 46)).join('')}</div></div>`;
  const top = `<div style="display:flex;align-items:stretch;gap:14px;width:${W}px;flex-shrink:0">${drawBox(300, 156, 'data-svb-landscape="1"')}${right}</div>`;
  const intro = level === 3 ? card(`${starterRow('Jag ska berätta om', W - 30, 48, 18)}<div style="display:flex;align-items:flex-end;gap:10px">${label('Så slutar jag:', 15, { color: T.teal })}${writeRows(1, W - 150, 48)}</div>`, W, 'auto', 'data-s2b-item="borja-sluta"', 'align-items:flex-start;padding:5px 10px', true) : '';
  const CHECK = [['tittar på klassen', K.eyeSign(32)], ['pratar tydligt', K.speakSign(32)], ['visar bilden', K.showSign(32)]];
  const check = soft(`<div style="display:flex;flex-wrap:wrap;justify-content:space-around;gap:6px 16px;width:100%">${CHECK.map(([t, s]) => `<div data-s2b-check="${esc(t)}" style="display:flex;align-items:center;gap:6px">${tickBox(26)}${art(s)}${K.read(t, 16).html}</div>`).join('')}</div>`, 'flex-shrink:0;padding:5px 10px');
  return {
    html: top + rows.join('') + intro + check,
    teach: [{ b: 'Så gör ni:', t: 'barnen övar på att berätta för en kompis innan de presenterar för klassen.' },
      { b: 'Stödord:', t: 'är korta ord som hjälper dig att minnas, inte hela meningar. Visa gärna med ett eget djur först: skogen, möss och bär, röd päls.', off: true },
      { b: 'Checklistan:', t: 'barnen kryssar i listan efter övningen. Den som lyssnar kan också kryssa i listan åt kompisen.', off: true },
      { b: 'Efter presentationen:', t: 'klassen ställer en fråga, barnet svarar.', off: true }],
    meta: { words: ideas },
  };
}

/* ================================================================ G2-731 listening and commenting */
function lyssna(level, rng, c) {
  const st = vpick(B.LISTEN_STARTERS, c);
  const n = level === 2 ? 4 : 3;
  const nameRow = `<div style="display:flex;align-items:flex-end;gap:8px">${label('Namn:', 15, { color: T.teal })}${writeRows(1, 230, 46)}</div>`;
  const cardOf = (i) => {
    let inner;
    if (level === 1) inner = `<div style="display:flex;align-items:flex-end;gap:14px;width:100%">${nameRow}<div style="display:flex;align-items:flex-end;gap:6px">${art(K.askSign(32))}${starterRow(st.ask, 320, 46, 17)}</div></div><div style="display:flex;align-items:center;gap:8px;width:100%">${art(K.starSign(32))}${drawBox(W - 80, 146)}</div>`;
    else {
      const lines = [[K.starSign(32), st.star], [K.askSign(32), st.ask]].concat(level === 3 ? [[K.bulbSign(32), 'Jag lärde mig']] : []);
      inner = nameRow + lines.map(([s, start]) => `<div style="display:flex;align-items:flex-end;gap:8px">${art(s)}${starterRow(start, W - 80, 46, 17)}</div>`).join('');
    }
    return card(inner, W, 'auto', `data-s2b-item="kort ${i + 1}"`, 'align-items:flex-start;padding:5px 10px;gap:2px;flex:1 1 auto', i % 2 === 1);
  };
  const legend = `<div style="display:flex;justify-content:center;gap:28px;flex-shrink:0">${[[K.starSign(26), 'något bra'], [K.askSign(26), 'en fråga']].concat(level === 3 ? [[K.bulbSign(26), 'jag lärde mig']] : []).map(([s, t]) => `<div style="display:flex;align-items:center;gap:6px">${art(s)}${label(t, 15)}</div>`).join('')}</div>`;
  return {
    html: legend + Array.from({ length: n }, (_, i) => cardOf(i)).join(''),
    teach: [{ b: 'Så gör ni:', t: level === 1 ? 'barnen ritar något bra. Hjälp dem att skriva en fråga.' : 'efter varje presentation skriver barnen en kommentar och en fråga.' },
      { b: 'En bra kommentar:', t: 'säger vad som var bra, till exempel att bilden var tydlig eller att man lärde sig något nytt. En bra fråga börjar ofta med varför, hur eller vad.', off: true },
      { b: 'Efteråt:', t: 'låt några barn läsa sin kommentar och ställa sin fråga till den som presenterade.', off: true }],
    meta: { words: [st.star, st.ask] },
  };
}

/* ================================================================ G2-732 draw what I say */
const SHAPE_FILL = { röd: C.codeRed, blå: C.codeBlue, gul: C.codeYellow, grön: C.codeGreen, brun: C.codeBrown, svart: T.ink };
function shapeSvg(shapes, px, colour) {
  const s = px / 100;
  const body = shapes.map(([k, x, y, w, h, col]) => {
    const fill = colour ? SHAPE_FILL[col] : T.tealSoft, stroke = colour ? T.ink : T.teal;
    const a = `fill="${fill}" stroke="${stroke}" stroke-width="2.4" stroke-linejoin="round" data-s2b-shape="${k}"${colour ? ` data-s2b-colour="${col}"` : ''}`;
    if (k === 'cirkel') return `<ellipse cx="${f1((x + w / 2) * s)}" cy="${f1((y + h / 2) * s)}" rx="${f1(w / 2 * s)}" ry="${f1(h / 2 * s)}" ${a}/>`;
    if (k === 'triangel') return '';
    return `<rect x="${f1(x * s)}" y="${f1(y * s)}" width="${f1(w * s)}" height="${f1(h * s)}" ${a}/>`;
  });
  // triangles (pointing up, or down when the sixth field or the seventh says 'ner')
  shapes.forEach((sh, i) => {
    if (sh[0] !== 'triangel') return;
    const [, x, y, w, h] = sh; const down = sh.includes('ner'); const col = colour ? sh[5] : null;
    const fill = colour ? SHAPE_FILL[col] : T.tealSoft, stroke = colour ? T.ink : T.teal;
    const p = down ? `${f1(x * s)},${f1(y * s)} ${f1((x + w) * s)},${f1(y * s)} ${f1((x + w / 2) * s)},${f1((y + h) * s)}` : `${f1((x + w / 2) * s)},${f1(y * s)} ${f1((x + w) * s)},${f1((y + h) * s)} ${f1(x * s)},${f1((y + h) * s)}`;
    body[i] = `<polygon points="${p}" fill="${fill}" stroke="${stroke}" stroke-width="2.4" stroke-linejoin="round" data-s2b-shape="triangel"${colour ? ` data-s2b-colour="${col}"` : ''}/>`;
  });
  return svg(px, px, body.join(''), `data-s2b-secret="${shapes.length}"`);
}
function scissors(px = 26) {
  return svg(px, px, `<circle cx="${f1(px * 0.22)}" cy="${f1(px * 0.3)}" r="${f1(px * 0.14)}" fill="none" stroke="${T.ink}" stroke-width="2"/><circle cx="${f1(px * 0.22)}" cy="${f1(px * 0.7)}" r="${f1(px * 0.14)}" fill="none" stroke="${T.ink}" stroke-width="2"/><path d="M ${f1(px * 0.33)} ${f1(px * 0.38)} L ${f1(px * 0.95)} ${f1(px * 0.7)} M ${f1(px * 0.33)} ${f1(px * 0.62)} L ${f1(px * 0.95)} ${f1(px * 0.3)}" stroke="${T.ink}" stroke-width="2" stroke-linecap="round"/>`, 'data-s2b-sign="sax"');
}
function rita(level, rng, c) {
  const p = vpick(B.SHAPE_PICS[level], c);
  const colour = level === 3;
  const words = B.PLACE_WORDS.concat(B.SHAPE_WORDS, colour ? [...new Set(p.shapes.map((x) => x[5]))] : []);
  const bank = `<div data-s2b-bank="ord" style="display:flex;flex-wrap:wrap;gap:5px 6px;justify-content:center;width:360px">${words.map((w) => pill(w, 16)).join('')}</div>`;
  const secret = card(`<div style="display:flex;align-items:center;gap:16px;width:100%"><div style="display:flex;flex-direction:column;align-items:center;gap:4px">${head('Hemligt kort', 17)}${art(shapeSvg(p.shapes, 210, colour))}</div><div style="display:flex;flex-direction:column;align-items:center;gap:6px">${label('Orden du kan använda:', 15, { color: T.teal })}${bank}</div></div>`, W, 'auto', `data-s2b-item="${esc(p.name)}"`, 'padding:6px 12px;flex-shrink:0', true);
  const cut = `<div style="display:flex;align-items:center;gap:8px;width:${W}px;flex-shrink:0">${art(scissors(26))}<div data-dk-box style="flex:1 1 auto;border-top:2.5px dashed ${T.ink};height:0"></div></div>`;
  const draw = card(`${head('Rita det kompisen säger', 17)}${drawBox(W - 30, 230, '', 'c')}`, W, 'auto', 'data-s2b-draw="1"', 'padding:6px 12px;flex:1 1 auto;align-items:center');
  return {
    html: secret + cut + draw,
    teach: [{ b: 'Så gör ni:', t: 'klipp isär sidan. Barnen sitter rygg mot rygg.' },
      { b: 'Den som berättar:', t: `säger en form i taget: vilken form, hur stor och var den är. Bilden är ${p.name} av ${p.shapes.length} ${colour ? 'färgade former' : 'former'}. Säg inte vad bilden föreställer förrän kompisen har ritat klart.`, off: true },
      { b: 'Efteråt:', t: 'lägg bilderna bredvid varandra. Vad blev likt? Vilka ord hjälpte mest?', off: true }],
    meta: { words: [p.name], shapes: p.shapes.length },
  };
}

const PAGES = { samtal, handelse, presentation, lyssna, rita };
const makeTalaSv2bType = (o) => K.makeType(PAGES, o);
module.exports = { makeTalaSv2bType, PAGES, shapeSvg };
