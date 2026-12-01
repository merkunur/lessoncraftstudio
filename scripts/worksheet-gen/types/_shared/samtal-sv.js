/**
 * samtal-sv.js — the Swedish talk, listening, show-and-tell, screen and keyboard pages of Batch SV-B (Daily Teaching
 * System Stage F-3, 2026-11-29). One mode per page; the bank is data/literacy/sv-b.js, the kit sv-b-kit.js, the
 * drawings sv-b-art.js.
 *
 *   regler       K-735  Våra samtalsregler: four rule cards (an action scene, its sign and the rule the teacher reads).
 *                       1 colour the star of the rule the teacher says; 2 a line from each rule to its scene; 3 after the
 *                       talk, tick the rules you kept. Always: draw yourself listening.
 *   hand         K-737  Berättarhanden: a big hand, a sign at each fingertip (vem, var, när, vad hände, hur kändes det);
 *                       draw one thing in each finger. 1 three fingers open; 2 all five; 3 all five and a row in each
 *                       finger to (play-)write a word.
 *   meddelande   K-739  Hur skickar vi ett meddelande? three situations (drawn) and ways to send a message: a line to a
 *                       way that fits (several may fit: the class talks about it). 1 three ways; 2 six; 3 six and an
 *                       empty speech bubble for a message of one's own.
 *   dela         K-740  Vad får man dela? situations with screens and cameras, each with a smiley box (okej: colour
 *                       green) and a stop box (stanna och fråga först: colour red). 1 four; 2 eight; 3 six and two draw
 *                       boxes: what one can do instead (the child writes the number of a red picture).
 *   samtalskort  G1-732 Lyssna, vänta och bygga vidare: a talk card (lyssna, vänta, fråga, lägga till) with a tick box
 *                       for each step. 1 the card; 2 and what the friend said and what I added (drawn); 3 and a question
 *                       of one's own (written).
 *   boksamtal    G1-733 Före, under och efter: three boxes. 1 drawings; 2 and a word to each; 3 and a sentence after.
 *   visa         G1-737 Visa och berätta: a planning card. 1 the drawing (the teacher reads the questions); 2 a word for
 *                       each question; 3 a sentence for each and a question for the class.
 *   instruktion  G1-738 Gör som jag säger: a scene (house, tree, road) to draw on while the teacher reads 1-, 2- or
 *                       3-step instructions (levels), and a box for a friend's instruction.
 *   tangent      G1-743 Skriva på tangentbord: a Swedish keyboard. 1 colour the letters of your name; 2 and ring skift,
 *                       mellanslag and punkt, point out a sentence key by key; 3 and write a sentence of your own and
 *                       glue the printout.
 *   lasfixare    G1-747 Läsfixare: a bookmark of three strategies to cut out, a text with harder words underlined, and
 *                       for each underlined word a tick under the strategy that helped. 1 three words (pictures); 2 four
 *                       (one without a picture); 3 four, two pictures, and the friend I told.
 * Talk, listening and digital pages support a classroom routine: the teacher's part says what the class does; nothing
 * on the child's part is a test the child cannot do alone. Förskoleklass pages print no text for the child to read.
 */
'use strict';
const K = require('./sv-b-kit.js');
const A = require('./sv-b-art.js');
const B = K.B;
const { W, T, esc, pic, label, read, readLine, row, col, card, tickBox, colorBox, drawBox, glueBox, cutPiece, writeRows, art, GROW, growRow } = K;

const PAGES = {};
const shuffleNot = (rng, arr, bad) => { for (let k = 0; k < 60; k++) { const s = rng.shuffle(arr); if (!bad(s)) return s; } return rng.shuffle(arr); };
const notIdentity = (orig) => (s) => s.every((x, i) => x === orig[i]);
/** a dot where a line starts or ends */
const dot = (attrs = '') => `<span class="svb-dot" data-dk-box data-svb-dot="1"${attrs ? ' ' + attrs : ''} style="width:14px;height:14px"></span>`;
/** a star to colour */
const star = (px, attrs = '') => art(A.svg(px, px, `<path d="M${px / 2} 3 L${px * 0.62} ${px * 0.38} L${px - 3} ${px * 0.4} L${px * 0.69} ${px * 0.62} L${px * 0.8} ${px - 3} L${px / 2} ${px * 0.78} L${px * 0.2} ${px - 3} L${px * 0.31} ${px * 0.62} L3 ${px * 0.4} L${px * 0.38} ${px * 0.38} Z" fill="#FFFFFF" stroke="${T.ink}" stroke-width="2.6" stroke-linejoin="round"/>`), `data-svb-tick="star"${attrs ? ' ' + attrs : ''}`);
/** a rule's sign: a library picture or a drawn hourglass */
const ruleSign = (r, px) => (r.icon === 'timglas' ? art(A.hourglassSign(px), 'data-svb-sign="timglas"') : pic(r.icon, px, 'data-svb-signpic="1"'));

/* ================================================================ K-735 Våra samtalsregler */
PAGES.regler = (lv, rng, ctx) => {
  const v = rng.int(0, 5);
  const rules = B.RULES_F;
  let html = '';
  const cw = Math.floor((W - 12) / 2);
  if (lv === 1 || lv === 3) {
    const sh = lv === 1 ? 150 : 124;
    html += `<div data-svb-zone="rules" style="display:grid;grid-template-columns:${cw}px ${cw}px;gap:10px 12px;width:${W}px">${rules.map((r, k) =>
      card(art(A.talkScene(r.scene, cw - 20, sh, v + k), `data-svb-scene="${r.scene}"`) +
        row(ruleSign(r, 46) + label(r.text, 19, { wrap: true, width: cw - (lv === 1 ? 140 : 150) }) + (lv === 1 ? star(46, `data-svb-item="${r.id}"`) : col(tickBox(36, `data-svb-item="${r.id}"`) + label('Det klarade jag', 14, { wrap: true, width: 86 }), 2)), 10, 'width:100%;justify-content:space-between'),
      cw, 'auto', `data-svb-rule="${r.id}"`, 'padding:8px')).join('')}</div>`;
  } else {
    // level 2: the rules (sign and text) on the left, their scenes mixed on the right: a line from each dot to a dot
    const order = shuffleNot(rng, rules.map((_, i) => i), notIdentity([0, 1, 2, 3]));
    const rh = 112;
    html += `<div data-svb-zone="match" data-svb-match="rules" style="display:flex;flex-direction:column;gap:10px;width:${W}px">${rules.map((r, k) => {
      const sc = rules[order[k]];
      return `<div style="display:flex;align-items:center;justify-content:space-between;width:${W}px">` +
        card(row(ruleSign(r, 50) + label(r.text, 19, { wrap: true, width: 190 }), 10), 300, rh, `data-svb-left="${r.id}"`, 'flex-direction:row;justify-content:flex-start;padding:6px 10px') + dot(`data-svb-from="${r.id}"`) +
        `<div style="width:130px"></div>` + dot(`data-svb-to="${sc.id}"`) +
        card(art(A.talkScene(sc.scene, 180, rh - 12, v + order[k]), `data-svb-scene="${sc.scene}"`), 200, rh, `data-svb-right="${sc.id}"`, 'padding:4px') + '</div>';
    }).join('')}</div>`;
  }
  html += `<div data-svb-zone="me" style="display:flex;align-items:center;gap:14px;width:${W}px;${GROW}">${label('Så här ser jag ut när jag lyssnar.', 18, { wrap: true, width: 170, align: 'left' })}${drawBox(W - 184, 110, '', 'v')}</div>`;
  const teach = [
    { b: 'Samtal i ring:', t: 'gå igenom en regel i taget, visa bilden och låt barnen visa regeln med kroppen. Dra en namnpinne: den som får pinnen säger något, de andra lyssnar och tittar på den som pratar.' },
    lv === 1 ? { b: 'Nivå 1:', t: 'säg en regel; barnen pekar på bilden och färglägger stjärnan vid den regeln.' }
      : lv === 2 ? { b: 'Nivå 2:', t: 'läs regeln till vänster; barnen drar ett streck från pricken till bilden som visar regeln.' }
        : { b: 'Nivå 3:', t: 'efter samtalet kryssar barnen i rutan vid de regler de klarade. Prata om en regel som var svår.' },
  ];
  return { html, teach, meta: { items: rules.map((r) => r.id) } };
};

/* ================================================================ K-737 Berättarhanden */
PAGES.hand = (lv, rng) => {
  const open = lv === 1 ? [true, true, false, true, false] : [true, true, true, true, true];
  const hw = W - 10, hh = 600;
  const H = A.storyHand(hw, hh, open);
  const signPx = 60;
  const sign = (sym) => sym === 'person' ? art(A.personSign(signPx), 'data-svb-sign="person"') : sym === 'solmane' ? art(A.sunMoonSign(signPx), 'data-svb-sign="solmane"') : pic(sym, signPx, 'data-svb-signpic="1"');
  // the point at distance d from a finger's base along the finger (a thumb is turned by its angle): the signs and the
  // writing rows stand upright at such points, over the drawing
  const along = (fg, d) => { const th = (fg.rot || 0) * Math.PI / 180; return [fg.cx + d * Math.sin(th), fg.baseY - d * Math.cos(th)]; };
  const over = H.fingers.map((fg, i) => {
    const q = B.HAND[i];
    const len = fg.baseY - fg.tipY;
    const [sx, sy] = along(fg, len - signPx / 2 - 14);
    let s = `<div data-svb-finger-sign="${q.id}" data-svb-open="${fg.open ? 1 : 0}" style="position:absolute;left:${Math.round(sx - signPx / 2)}px;top:${Math.round(sy - signPx / 2)}px;opacity:${fg.open ? 1 : 0.35}">${sign(q.sym)}</div>`;
    if (lv === 3 && fg.open) {
      // the writing row of a finger stands in the palm at the finger's foot; the thumb's lower in the palm, at its left
      const rw = i === 0 ? 150 : fg.w - 10;
      const x = i === 0 ? H.palm.x0 + 14 : fg.cx - rw / 2, y = i === 0 ? H.palm.y + 92 : H.palm.y + 16;
      s += `<div style="position:absolute;left:${Math.round(x)}px;top:${Math.round(y)}px">${writeRows(1, rw, 46, `data-svb-fingerwrite="${q.id}"`)}</div>`;
    }
    return s;
  }).join('');
  // level 3: a dashed line from inside the thumb to the thumb's row, so the row belongs to the thumb
  let join = '';
  if (lv === 3) { const th = H.fingers[0]; const [x0, y0] = along(th, (th.baseY - th.tipY) * 0.3); const x1 = H.palm.x0 + 14 + 6, y1 = H.palm.y + 92 + 4; join = `<div data-svb-thumbjoin="1" style="position:absolute;left:0;top:0;line-height:0">${A.svg(hw, hh, `<path d="M${x0.toFixed(1)} ${y0.toFixed(1)} L${x1.toFixed(1)} ${y1.toFixed(1)}" stroke="${T.coral}" stroke-width="3" stroke-dasharray="7 6" stroke-linecap="round"/><circle cx="${x1.toFixed(1)}" cy="${y1.toFixed(1)}" r="4" fill="${T.coral}"/>`)}</div>`; }
  const html = `<div data-svb-zone="hand" data-dk-box style="position:relative;width:${hw}px;height:${hh}px;flex-shrink:0">${H.svg}${join}${over}</div>`;
  const teach = [
    { b: 'Fingrarna:', t: B.HAND.map((q) => q.q).join(' · ') + ' (tummen, pekfingret, långfingret, ringfingret, lillfingret).' },
    { b: 'Så gör ni:', t: 'barnet ritar en sak i varje öppet finger och berättar sedan för en kompis med handen som stöd. Kompisen lyssnar och ställer en fråga om det som barnet berättade.' },
    lv === 1 ? { b: 'Nivå 1:', t: 'tre fingrar är öppna: vem, var och vad hände. De grå fingrarna väntar till en annan gång.' }
      : lv === 3 ? { b: 'Nivå 3:', t: 'barnet skriver eller lekskriver ett ord på raden under varje finger (ett streckat streck går från tummen till tummens rad).' } : { b: 'Nivå 2:', t: 'alla fem fingrarna är öppna.' },
  ];
  return { html, teach, meta: { items: B.HAND.filter((_, i) => open[i]).map((q) => q.id) } };
};

/* ================================================================ K-739 Hur skickar vi ett meddelande? */
function meansCard(m, w, h) {
  const ph = h - 8;
  let inner;
  if (m.kind === 'pic') inner = pic(m.pic, Math.min(ph, w - 10));
  else if (m.kind === 'letter') inner = `<div style="position:relative;width:${Math.min(ph, w - 10)}px;height:${ph}px">${pic('brev', Math.min(ph, w - 10))}<div style="position:absolute;right:-4px;top:-2px">${pic('frimärke', Math.max(30, Math.round(ph * 0.46)), 'data-svb-signpic="1"')}</div></div>`;
  else if (m.kind === 'mobile') { const sz = Math.min(ph, w - 10); inner = art(A.svg(sz, sz, A.phone(0, 0, sz)), 'data-svb-drawn="mobiltelefon"'); }
  else if (m.kind === 'tabletpic') inner = art(A.svg(w - 10, ph, A.tablet(4, (ph - (w - 18) * 0.68) / 2, w - 18, A.SCREEN.drawing())), 'data-svb-drawn="surfplatta"');
  else if (m.kind === 'videocall') inner = art(A.svg(w - 10, ph, `<rect x="4" y="2" width="${w - 18}" height="${ph * 0.72}" rx="5" fill="#3B3F46" stroke="${A.OUT}" stroke-width="1.6"/><g transform="translate(10 8) scale(${((w - 30) / 100).toFixed(3)} ${((ph * 0.72 - 12) / 64).toFixed(3)})">${A.SCREEN.grandma()}</g><rect x="${(w - 10) / 2 - 8}" y="${ph * 0.74}" width="16" height="${ph * 0.14}" fill="#3B3F46"/><rect x="${(w - 10) / 2 - 28}" y="${ph * 0.88}" width="56" height="7" rx="3" fill="#3B3F46"/>`), 'data-svb-drawn="dator"');
  else inner = art(A.shareScene('talk', w - 8, ph, 2), 'data-svb-drawn="prata"');
  return card(inner, w, h, `data-svb-means="${m.id}"`, 'padding:3px');
}
PAGES.meddelande = (lv, rng) => {
  const sits = rng.shuffle(B.SITUATIONS);
  const means = rng.shuffle(lv === 1 ? B.MEANS.filter((m) => m.l1) : B.MEANS);
  let html;
  if (lv === 1) {
    const rh = 196;
    html = `<div data-svb-zone="match" style="display:flex;flex-direction:column;gap:16px;width:${W}px">${sits.map((s, k) => `<div style="display:flex;align-items:center;justify-content:space-between;width:${W}px">` +
      card(art(A.shareScene(s.scene, 250, rh - 44, k), `data-svb-sitscene="${s.id}"`) + label(s.text, 17, { wrap: true, width: 250 }), 280, rh, `data-svb-situation="${s.id}"`, 'padding:4px') + dot() + `<div style="width:110px"></div>` + dot() + meansCard(means[k], 200, rh - 20) + '</div>').join('')}</div>`;
  } else {
    const rh = lv === 2 ? 196 : 132, mh = lv === 2 ? 96 : 64, mw = lv === 2 ? 150 : 120;
    const left = sits.map((s, k) => `<div style="display:flex;align-items:center;gap:8px">${card(art(A.shareScene(s.scene, 250, rh - 44, k), `data-svb-sitscene="${s.id}"`) + label(s.text, 17, { wrap: true, width: 250 }), 270, rh, `data-svb-situation="${s.id}"`, 'padding:4px')}${dot()}</div>`).join('');
    const right = means.map((m) => `<div style="display:flex;align-items:center;gap:8px">${dot()}${meansCard(m, mw, mh)}</div>`).join('');
    html = `<div data-svb-zone="match" style="display:flex;justify-content:space-between;align-items:center;width:${W}px"><div style="display:flex;flex-direction:column;gap:12px">${left}</div><div style="display:flex;flex-direction:column;gap:6px">${right}</div></div>`;
    if (lv === 3) {
      // the speech bubble: a draw box with rounded corners and a tail (it grows to the rest of the page)
      html += `<div data-svb-zone="bubble" style="display:flex;align-items:stretch;gap:12px;width:${W}px;${GROW}"><div style="display:flex;align-items:center">${label('Mitt meddelande till någon hemma:', 18, { wrap: true, width: 150, align: 'left' })}</div><div style="position:relative;display:flex;flex-direction:column;flex:1 1 auto;padding-bottom:26px"><div class="sv-draw" data-dk-box data-svb-draw="1" data-svb-bubble="1" style="width:${W - 176}px;min-height:110px;flex:1 1 auto;border-style:solid;border-color:${T.ink};border-radius:24px"></div><div style="position:absolute;left:50px;bottom:1px;line-height:0">${A.svg(40, 30, `<path d="M4 0 L10 28 L34 0" fill="#FFFFFF" stroke="${T.ink}" stroke-width="2.6" stroke-linejoin="round"/><path d="M6 -1 L32 -1" stroke="#FFFFFF" stroke-width="4"/>`)}</div></div></div>`;
    }
  }
  const teach = [
    { b: 'Situationerna:', t: sits.map((s) => s.text).join(' · ') },
    { b: 'Sätten:', t: means.map((m) => m.name).join(', ') + '.' },
    { b: 'Samtal:', t: 'barnen drar ett streck från varje situation till ett sätt som passar. Flera sätt kan passa: be barnen berätta varför de valde just det sättet.' },
  ];
  if (lv === 3) teach.push({ b: 'Nivå 3:', t: 'i pratbubblan ritar och lekskriver barnet ett eget meddelande till någon hemma.' });
  return { html, teach, meta: { items: means.map((m) => m.id) } };
};

/* ================================================================ K-740 Vad får man dela? */
/** the two boxes of a situation: a smiley (okej: green) and a stop sign (stop and ask first: red) */
function okStop(s, px) {
  const smile = A.svg(px - 12, px - 12, `<circle cx="${(px - 12) / 2}" cy="${(px - 12) / 2}" r="${(px - 12) / 2 - 2}" fill="#FFFFFF" stroke="${T.ink}" stroke-width="2"/><circle cx="${(px - 12) * 0.36}" cy="${(px - 12) * 0.4}" r="2.4" fill="${T.ink}"/><circle cx="${(px - 12) * 0.64}" cy="${(px - 12) * 0.4}" r="2.4" fill="${T.ink}"/><path d="M${(px - 12) * 0.3} ${(px - 12) * 0.6} Q${(px - 12) / 2} ${(px - 12) * 0.82} ${(px - 12) * 0.7} ${(px - 12) * 0.6}" fill="none" stroke="${T.ink}" stroke-width="2.4" stroke-linecap="round"/>`);
  const q = px - 12, c = q / 2, r = q / 2 - 2;
  const pts = Array.from({ length: 8 }, (_, k) => { const a = Math.PI / 8 + k * Math.PI / 4; return `${(c + Math.cos(a) * r).toFixed(1)},${(c + Math.sin(a) * r).toFixed(1)}`; }).join(' ');
  const stop = A.svg(q, q, `<polygon points="${pts}" fill="#FFFFFF" stroke="${T.ink}" stroke-width="2.2"/><path d="M${c - r * 0.42} ${c} L${c + r * 0.42} ${c}" stroke="${T.ink}" stroke-width="${(r * 0.22).toFixed(1)}" stroke-linecap="round"/>`);
  const box = (inner, color, ans) => `<span class="svb-box" data-dk-box data-svb-colorbox="${color}" data-svb-answer="${ans}" style="width:${px}px;height:${px}px;border-color:${color === 'grön' ? '#3E9B5A' : '#D9534F'};border-width:4px;display:flex;align-items:center;justify-content:center;line-height:0">${inner}</span>`;
  return row(box(smile, 'grön', s.ok ? 'right' : 'no') + box(stop, 'röd', s.ok ? 'no' : 'right'), 12);
}
PAGES.dela = (lv, rng) => {
  const okN = lv === 1 ? rng.int(1, 3) : lv === 2 ? rng.int(3, 5) : rng.int(2, 3);
  const n = lv === 1 ? 4 : lv === 2 ? 8 : 6;
  const pick = rng.shuffle(B.SHARE.filter((s) => s.ok)).slice(0, okN).concat(rng.shuffle(B.SHARE.filter((s) => !s.ok)).slice(0, n - okN));
  const list = rng.shuffle(pick);
  const cols = lv === 3 ? 3 : 2, cw = Math.floor((W - 12 * (cols - 1)) / cols);
  const sh = lv === 1 ? 190 : lv === 2 ? 108 : 74, bx = lv === 1 ? 46 : 42;
  const cards = list.map((s, k) => card(row(label(String(k + 1), 22, { head: true }) + art(A.shareScene(s.scene, cw - (lv === 2 ? 150 : 50), sh, k), `data-svb-sharescene="${s.id}"`), 6, 'width:100%;justify-content:flex-start') +
    `<div data-svb-one="${s.id}" style="display:flex;justify-content:center">${okStop(s, bx)}</div>`, cw, 'auto', `data-svb-share="${s.id}" data-svb-ok="${s.ok ? 1 : 0}"`, lv === 2 ? 'flex-direction:row;justify-content:space-between;padding:4px 8px' : 'padding:4px 6px')).join('');
  let html = `<div data-svb-zone="share" style="display:grid;grid-template-columns:repeat(${cols}, ${cw}px);grid-auto-rows:1fr;gap:${lv === 2 ? 8 : 10}px 12px;width:${W}px;${lv < 3 ? GROW : ''}">${cards}</div>`;
  if (lv === 3) html += `<div data-svb-zone="instead" style="display:flex;gap:12px;width:${W}px;${GROW}">${[1, 2].map(() => card(row(label('Bild nummer', 16) + `<span class="svb-box" data-dk-box data-svb-numbox="1" style="width:46px;height:46px"></span>`, 8) + drawBox(Math.floor((W - 12) / 2) - 24, 150, 'data-svb-insteaddraw="1"', 'c'), Math.floor((W - 12) / 2), 'auto', 'data-svb-instead="1"', 'padding:4px 6px;gap:4px', true)).join('')}</div>`;
  const teach = [
    { b: 'Läs situationerna:', t: list.map((s, k) => `${k + 1}. ${s.text}`).join(' ') },
    { b: 'Så gör barnen:', t: 'de färglägger rutan med det glada ansiktet grön om det är okej, och rutan med stoppskylten röd om de ska stanna och fråga först, eller berätta för en vuxen. Fråga kompisen innan du tar eller skickar en bild av hen. Ser du något läskigt på en skärm, eller vill ett spel veta något om dig: berätta för en vuxen.' },
    { b: 'Viktigt:', t: 'till någon du inte känner skickar man aldrig bilder, sitt namn eller sin adress: säg nej och berätta för en vuxen.' },
  ];
  if (lv === 3) teach.push({ b: 'Nivå 3:', t: 'barnen väljer två röda bilder, skriver bildens nummer och ritar vad de ska göra då.' });
  return { html, teach, meta: { items: list.map((s) => s.id), ok: list.map((s) => (s.ok ? 1 : 0)) } };
};

/* ================================================================ G1-732 Lyssna, vänta och bygga vidare */
PAGES.samtalskort = (lv, rng) => {
  const v = rng.int(0, 5);
  const cw = Math.floor((W - 12) / 2);
  const sh = lv === 1 ? 190 : lv === 2 ? 118 : 112;
  const cards = B.TALK_CARD.map((c, k) => card(art(A.talkScene(c.scene, cw - 20, sh, v + k), `data-svb-scene="${c.scene}"`) +
    row(label(String(k + 1), 22, { head: true }) + label(c.text, 18, { wrap: true, width: cw - 120, align: 'left' }) + tickBox(36, `data-svb-item="${c.id}"`), 10, 'width:100%;justify-content:space-between'),
    cw, 'auto', `data-svb-step="${c.id}"`, 'padding:6px')).join('');
  let html = `<div data-svb-zone="card" style="display:grid;grid-template-columns:${cw}px ${cw}px;grid-auto-rows:1fr;gap:10px 12px;width:${W}px;${lv === 2 ? '' : GROW}">${cards}</div>`;
  if (lv === 2) html += `<div data-svb-zone="addon" style="display:flex;gap:12px;width:${W}px;${GROW}">${['Min kompis sa:', 'Jag lade till:'].map((t) => card(label(t, 18) + drawBox(cw - 20, 110, '', 'c'), cw, 'auto', 'data-svb-addon="1"', 'padding:6px', true)).join('')}</div>`;
  if (lv === 3) html += card(label('Min egen fråga till en kompis:', 18, { align: 'left' }) + writeRows(2, W - 30, 54), W, 'auto', 'data-svb-ownq="1"', 'align-items:flex-start;padding:8px 12px', true);
  const teach = [
    { b: 'Samtalskortet:', t: 'läs stegen högt och visa dem med kroppen. Barnen samtalar i par eller i ring och kryssar efter samtalet i rutan vid det de gjorde.' },
    { b: 'Fråga och lägg till:', t: '”Hur menar du?” och ”Jag tycker också …” är startord barnen kan låna. Visa själv hur man bygger vidare på det en kompis sa.' },
    lv === 1 ? { b: 'Nivå 1:', t: 'läs texterna; barnen pekar på bilderna.' } : lv === 2 ? { b: 'Nivå 2:', t: 'barnen ritar vad kompisen sa och vad de själva lade till.' } : { b: 'Nivå 3:', t: 'barnen skriver en egen fråga som de kan ställa till en kompis.' },
  ];
  return { html, teach, meta: { items: B.TALK_CARD.map((c) => c.id) } };
};

/* ================================================================ G1-733 Boksamtal: före, under och efter */
/** the three book signs: a closed book, an open book, a book with a heart */
function bookSign(kind, px) {
  const O = A.OUT;
  if (kind === 'fore') return A.svg(px, px, `<rect x="${px * 0.22}" y="${px * 0.1}" width="${px * 0.56}" height="${px * 0.8}" rx="4" fill="#8E6CC5" stroke="${O}" stroke-width="2.2"/><rect x="${px * 0.22}" y="${px * 0.1}" width="${px * 0.1}" height="${px * 0.8}" fill="${O}" opacity="0.3"/><circle cx="${px * 0.55}" cy="${px * 0.4}" r="${px * 0.1}" fill="#F7C948"/>`, 'data-svb-sign="fore"');
  if (kind === 'under') return A.svg(px, px, `<path d="M${px * 0.5} ${px * 0.24} Q${px * 0.3} ${px * 0.14} ${px * 0.06} ${px * 0.2} L${px * 0.06} ${px * 0.82} Q${px * 0.3} ${px * 0.76} ${px * 0.5} ${px * 0.86} Z" fill="#FFFFFF" stroke="${O}" stroke-width="2.2" stroke-linejoin="round"/><path d="M${px * 0.5} ${px * 0.24} Q${px * 0.7} ${px * 0.14} ${px * 0.94} ${px * 0.2} L${px * 0.94} ${px * 0.82} Q${px * 0.7} ${px * 0.76} ${px * 0.5} ${px * 0.86} Z" fill="#FFFFFF" stroke="${O}" stroke-width="2.2" stroke-linejoin="round"/>${[0.36, 0.48, 0.6].map((y) => `<path d="M${px * 0.14} ${px * y} L${px * 0.42} ${px * y}" stroke="#A7B3BE" stroke-width="2"/><path d="M${px * 0.58} ${px * y} L${px * 0.86} ${px * y}" stroke="#A7B3BE" stroke-width="2"/>`).join('')}`, 'data-svb-sign="under"');
  return A.svg(px, px, `<rect x="${px * 0.22}" y="${px * 0.1}" width="${px * 0.56}" height="${px * 0.8}" rx="4" fill="#2A9D8F" stroke="${O}" stroke-width="2.2"/><path d="M${px * 0.5} ${px * 0.66} C${px * 0.3} ${px * 0.52} ${px * 0.34} ${px * 0.32} ${px * 0.5} ${px * 0.42} C${px * 0.66} ${px * 0.32} ${px * 0.7} ${px * 0.52} ${px * 0.5} ${px * 0.66} Z" fill="#F2784B" stroke="${O}" stroke-width="1.4"/>`, 'data-svb-sign="efter"');
}
PAGES.boksamtal = (lv) => {
  const parts = [{ id: 'fore', name: 'Före', q: 'Vad tror du att boken handlar om?' }, { id: 'under', name: 'Under', q: 'Det viktigaste som hände' }, { id: 'efter', name: 'Efter', q: lv === 3 ? 'Vad tyckte du? Varför?' : 'Vad tyckte du? Vad påminde boken dig om?' }];
  const bw = W - 20, hw = Math.floor((W - 12) / 2);
  const head = (p, wq) => row(art(bookSign(p.id, 46)) + label(p.name, 22, { head: true }) + label(p.q, 16, { wrap: true, width: wq, align: 'left' }), 10, 'width:100%;justify-content:flex-start');
  // Före and Under side by side (a big drawing each), Efter across the page
  let html = `<div style="display:flex;gap:12px;width:${W}px;${GROW}">${parts.slice(0, 2).map((p) => card(head(p, hw - 130) + drawBox(hw - 20, 150, '', 'c') + (lv >= 2 ? writeRows(1, hw - 20, 48, `data-svb-word="${p.id}"`) : ''), hw, 'auto', `data-svb-part="${p.id}"`, 'padding:4px 10px;align-items:flex-start;gap:4px', true)).join('')}</div>`;
  const faces = row(['glad', 'mellan', 'ledsen'].map((f) => art(A.smiley(f, lv === 3 ? 50 : 56), `data-svb-face="${f}"`)).join(''), 14);
  const efter = lv === 3
    ? row(faces, 10) + `<div data-svb-frame="boken-var" style="display:flex;align-items:flex-end;gap:8px;width:${bw - 20}px">${label('Boken var', 18)}${writeRows(1, 200, 50, 'data-svb-sentence-row="1"')}${label('för att', 18)}${writeRows(1, bw - 20 - 200 - 190, 50, 'data-svb-sentence-row="1"')}</div>` + writeRows(1, bw - 20, 50, 'data-svb-sentence-row="1"')
    : growRow(faces + drawBox(bw - 250, 110, '', 'v'), 20) + (lv === 2 ? writeRows(1, bw - 20, 48, 'data-svb-word="efter"') : '');
  html += card(head(parts[2], bw - 200) + efter, W, 'auto', 'data-svb-part="efter"', 'padding:4px 10px;align-items:flex-start;gap:4px;' + (lv === 1 ? GROW : ''), true);
  const teach = [
    { b: 'Före läsningen:', t: 'visa framsidan och läs titeln. Barnen ritar vad de tror att boken handlar om.' },
    { b: 'Under läsningen:', t: 'stanna två eller tre gånger och fråga: Vad händer nu? Efteråt ritar barnen det viktigaste som hände.' },
    { b: 'Efter läsningen:', t: 'barnen ringar in ett ansikte för vad de tyckte och ritar något i sitt eget liv som boken påminde dem om. Passar till alla bilderböcker.' },
    lv === 2 ? { b: 'Nivå 2:', t: 'barnet skriver ett ord till varje teckning (ljudenligt stavat är bra).' } : lv === 3 ? { b: 'Nivå 3:', t: 'barnet skriver en mening om vad hen tyckte om boken och varför. Läs meningsramen på första raden tillsammans: Boken var … för att …' } : { b: 'Nivå 1:', t: 'barnet ritar i alla rutorna.' },
  ];
  return { html, teach, meta: { items: parts.map((p) => p.id) } };
};

/* ================================================================ G1-737 Visa och berätta */
PAGES.visa = (lv) => {
  const sign = (s) => s === 'fraga' ? art(A.askSign(50), 'data-svb-sign="fraga"') : pic(s, 50, 'data-svb-signpic="1"');
  let html = card(label('Min sak', 20, { head: true }) + drawBox(W - 40, lv === 3 ? 110 : 150, '', 'c'), W, 'auto', 'data-svb-object="1"', 'padding:6px 10px;' + GROW, true);
  html += B.SHOW_Q.map((q) => card(row(sign(q.sym) + label(q.q, 18, { align: 'left', wrap: true, width: lv === 1 ? W - 120 : 190 }) + (lv === 1 ? '' : writeRows(lv === 3 ? 2 : 1, W - 300, lv === 3 ? 48 : 54, `data-svb-answer-row="${q.id}"`)), 12, 'width:100%;justify-content:flex-start'),
    W, 'auto', `data-svb-q="${q.id}"`, `padding:${lv === 1 ? 14 : 4}px 10px`)).join('');
  if (lv === 3) html += card(row(label('En fråga jag vill att klassen ställer:', 17, { wrap: true, width: 190, align: 'left' }) + writeRows(1, W - 230, 52), 12, 'width:100%'), W, 'auto', 'data-svb-classq="1"', 'padding:6px 10px', true);
  const teach = [
    { b: 'Planeringskortet:', t: 'barnet tar med eller ritar en sak som betyder något och planerar en kort berättelse med de tre frågorna: ' + B.SHOW_Q.map((q) => q.q).join(' ') },
    { b: 'Visa och berätta:', t: 'barnet berättar för klassen med kortet som stöd och svarar på en fråga från en kompis.' },
    lv === 1 ? { b: 'Nivå 1:', t: 'läs frågorna högt; barnet ritar och berättar.' } : lv === 2 ? { b: 'Nivå 2:', t: 'barnet skriver ett stödord på varje rad.' } : { b: 'Nivå 3:', t: 'barnet skriver en mening på varje rad och en fråga som klassen kan ställa.' },
  ];
  return { html, teach, meta: { items: B.SHOW_Q.map((q) => q.id) } };
};

/* ================================================================ G1-738 Gör som jag säger */
PAGES.instruktion = (lv, rng) => {
  const n = lv === 1 ? 5 : lv === 2 ? 4 : 3;
  const instr = rng.shuffle(B.INSTR[lv]).slice(0, n);
  const sw = W - 10, sh = 400;
  const house = 170, tree = 200;
  const scene = `<div data-svb-zone="scene" data-dk-box style="position:relative;width:${sw}px;height:${sh}px;border:2.5px solid ${T.teal};border-radius:14px;overflow:hidden;box-sizing:border-box;flex-shrink:0">` +
    `<div style="position:absolute;left:0;top:0">${A.road(sw - 5, sh - 5)}</div>` +
    `<div style="position:absolute;left:${Math.round(sw * 0.1)}px;top:${sh - house - Math.round(sh * 0.2)}px">${pic('hus', house)}</div>` +
    `<div style="position:absolute;left:${Math.round(sw * 0.62)}px;top:${sh - tree - Math.round(sh * 0.18)}px">${pic('träd', tree)}</div></div>`;
  const html = scene + card(growRow(label('Rita det din kompis säger.', 18, { wrap: true, width: 150, align: 'left' }) + drawBox(W - 200, 110, '', 'v')), W, 'auto', 'data-svb-partner="1"', 'padding:6px 10px;' + GROW, true);
  const teach = [
    { b: `Läs en instruktion i taget (${lv === 1 ? 'ett steg' : lv === 2 ? 'två steg' : 'tre steg'}), säg den en gång och vänta tills alla har ritat:`, t: instr.map((x, k) => `${k + 1}. ${x}`).join(' '), off: true },
    { b: 'Sist:', t: 'barnen arbetar i par. Den ena säger en instruktion med ett lägesord (över, under, bredvid, mellan, bakom), den andra ritar i rutan.' },
  ];
  return { html, teach, meta: { items: instr } };
};

/* ================================================================ G1-743 Skriva på tangentbord */
PAGES.tangent = (lv, rng) => {
  const kb = A.keyboard(lv === 3 ? 44 : 46);
  let html = card(row(label('Mitt namn:', 18) + writeRows(1, W - 170, 56, 'data-svb-name="1"'), 12, 'width:100%'), W, 'auto', 'data-svb-namerow="1"', 'padding:6px 10px', true);
  html += `<div data-svb-zone="keyboard" style="display:flex;justify-content:center;width:${W}px">${art(kb.svg, 'data-svb-kb="1"')}</div>`;
  const sentence = rng.pick(B.KEY_SENTENCES);
  if (lv >= 2) {
    html += card(row(label('Peka ut meningen tangent för tangent:', 17, { wrap: true, width: 200, align: 'left' }) + readLine(sentence, lv === 2 ? 34 : 28, { attrs: 'data-svb-keysentence="1"' }), 14, 'width:100%;justify-content:flex-start'), W, 'auto', 'data-svb-point="1"', 'padding:8px 10px;' + (lv === 2 ? GROW : ''));
    html += card(row(['skift', 'mellanslag', 'punkt'].map((k) => row(tickBox(30, `data-svb-found="${k}"`) + label(k === 'skift' ? 'skift' : k === 'mellanslag' ? 'mellanslag' : 'punkt', 17), 6)).join(''), 26, 'width:100%;justify-content:center'), W, 'auto', 'data-svb-keys="1"', 'padding:6px 10px', true);
  }
  if (lv === 3) html += card(row(label('Min mening:', 18) + writeRows(1, W - 160, 54), 12, 'width:100%') + glueBox(W - 40, 112, 'data-svb-printout="1"', label('Klistra in din utskrift här.', 16)), W, 'auto', 'data-svb-own="1"', 'padding:6px 10px', true);
  if (lv === 1) html += card(label('En prick för varje bokstav i ditt namn:', 18, { align: 'left' }) + drawBox(W - 60, 90, 'data-svb-namedots="1"', 'c') + row(label('Så många bokstäver:', 18) + `<span class="svb-box" data-dk-box data-svb-numbox="1" style="width:60px;height:60px"></span>`, 14, 'width:100%;justify-content:center'), W, 'auto', 'data-svb-count="1"', 'padding:10px;' + GROW);
  const teach = [
    { b: 'Tangentbordet:', t: 'ett svenskt tangentbord med Å, Ä och Ö (lite mindre än ett riktigt). Visa en riktig dator eller surfplatta bredvid.' },
    lv === 1 ? { b: 'Nivå 1:', t: 'barnet skriver sitt namn, färglägger bokstäverna i namnet på tangentbordet och räknar dem. Stor bokstav: håll ned skift.' }
      : { b: `Nivå ${lv}:`, t: `barnet ringar in skift, mellanslag och punkt och kryssar i rutan när hen har hittat dem. Meningen: ”${sentence}” Barnet pekar ut den tangent för tangent innan hen skriver den på skärmen.${lv === 3 ? ' Sist skriver barnet en egen mening, skriver den på skärmen och klistrar in utskriften.' : ''}`, off: true /* G1-743 off */ },
  ];
  return { html, teach, meta: { read: lv >= 2 ? [sentence] : [], items: lv >= 2 ? [sentence] : ['namn'] } };
};

/* ================================================================ G1-747 Läsfixare */
const FIXERS = [{ id: 'ljuda', name: 'Ljuda', sign: (px) => art(A.mouthSign(px), 'data-svb-sign="ljuda"') }, { id: 'lasaom', name: 'Läs om', sign: (px) => art(A.backSign(px), 'data-svb-sign="lasaom"') }, { id: 'bilden', name: 'Titta på bilden', sign: (px) => pic('öga', px, 'data-svb-signpic="1"') }];
PAGES.lasfixare = (lv, rng, ctx) => {
  const t = B.FIX_TEXTS[(Number(ctx.variant) || rng.int(1, 2)) % B.FIX_TEXTS.length];
  // the underlined words: level 1 three with pictures; level 2 all four; level 3 all four, pictures for two
  let hard = t.hard.filter((h) => lv > 1 || h.pic);
  if (lv === 1) hard = hard.slice(0, 3);
  const picWords = lv === 3 ? hard.filter((h) => h.pic).slice(0, 2).map((h) => h.w) : hard.filter((h) => h.pic).map((h) => h.w);
  const under = new Set(hard.map((h) => h.w));
  const long = t.lines.length > 5 || t.lines.join(' ').length > 150;
  const capT = Math.max(21, Math.round((lv === 1 ? 28 : lv === 2 ? 26 : 23) * (long ? 0.82 : 1)));
  const lines = t.lines.map((l) => {
    const ws = l.split(/\s+/);
    const idx = ws.map((w, i) => (under.has(w.replace(/[.,!?]+$/, '')) ? i : -1)).filter((i) => i >= 0);
    return readLine(l, capT, { underline: idx, attrs: 'data-svb-textline="1"' });
  }).join('');
  const pics = hard.filter((h) => picWords.includes(h.w)).map((h) => pic(h.pic, long ? 62 : 72, `data-svb-item="${h.w}"`)).join('');
  // the bookmark to cut out
  const mark = cutPiece(row(FIXERS.map((f) => col(f.sign(long ? 44 : 50) + label(f.name, 16), 2)).join(''), 40, 'justify-content:center'), W - 40, long ? 86 : 96, 'data-svb-bookmark="1"');
  let html = mark + card(`<div style="display:flex;gap:14px;align-items:flex-start;width:100%"><div style="display:flex;flex-direction:column;gap:6px;flex:1 1 auto">${lines}</div><div style="display:flex;flex-direction:column;gap:6px">${pics}</div></div>`, W, 'auto', 'data-svb-text="1"', 'padding:8px 12px;align-items:flex-start', true);
  // the table: each underlined word and the three fixers to tick
  const th = row(`<div style="width:190px"></div>` + FIXERS.map((f) => `<div style="width:110px;display:flex;justify-content:center">${f.sign(38)}</div>`).join(''), 8);
  const rows = hard.map((h) => `<div data-svb-hardrow="${esc(h.w)}">${row(`<div style="width:190px">${read(h.w, long ? 21 : 24).html}</div>` + FIXERS.map(() => `<div style="width:110px;display:flex;justify-content:center">${tickBox(32)}</div>`).join(''), 8)}</div>`).join('');
  html += card(th + rows, W, 'auto', 'data-svb-table="1"', 'padding:6px 10px;gap:8px;justify-content:space-around;' + GROW);
  if (lv === 3) html += card(row(label('Jag berättade för:', 17) + writeRows(1, 300, long ? 46 : 52), 12), W, 'auto', 'data-svb-told="1"', 'padding:6px 10px', true);
  const teach = [
    { b: 'Läsfixarna:', t: 'ljuda ordet, läs om meningen, titta på bilden. Klipp ut bokmärket och använd det när du läser.' },
    { b: 'Så gör barnet:', t: 'läser texten, stannar vid varje understruket ord och kryssar i den läsfixare som hjälpte. Kontrollera tillsammans att ordet passar i meningen.' },
    lv === 3 ? { b: 'Nivå 3:', t: 'barnet berättar för en kompis hur hen löste ett av orden och skriver kompisens namn.' } : { b: 'De understrukna orden:', t: hard.map((h) => h.w).join(', ') + '.' },
  ];
  return { html, teach, meta: { read: t.lines.slice(), items: hard.map((h) => h.w) } };
};

function makeSamtalType(spec) { return K.makeSvbType(PAGES, spec); }
module.exports = { makeSamtalType, PAGES, okStop };
