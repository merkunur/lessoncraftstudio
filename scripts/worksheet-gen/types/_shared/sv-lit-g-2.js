/** sv-lit-g-2.js — the pages of årskurs 2 (svenska) of Batch sv-lit-g (texts: data/literacy/sv-lit-g-2.js; page parts: sv-lit-g-kit.js). */
'use strict';
const P = require('./sv-lit-g-kit.js');
const B = require('../../data/literacy/sv-lit-g-2.js');
const { W, IW, T, C, esc, one, win, vNo, orders, mark, txt, rule, zone, grow, block, head, row, col, num, lines, ticks, chips, gap, story, table, tiles, write, keyBox, ans, facit, sagor, K, X } = P;

const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
const rec = (inner, extra = '') => `<div data-t2-record="1" style="${extra}">${inner}</div>`;
/** a closed answer written on a row */
const writeKey = (id, key, w, h = 42) => `<div data-c3-item="${id}" data-c3-key="${esc(key)}" style="line-height:0;flex-shrink:0">${K.writeRow(w, h)}</div>`;

/* ================================================================ G2-001 Ihop eller isär? */
function sarskriv(lv, rng, ctx) {
  let html, key, meta;
  if (lv === 1) {
    const list = X.unpatterned(rng, win(B.BILDORD, 6, ctx).concat(win(B.ISAR_BILD, 2, ctx)), (x) => x[0].includes(' '));
    const os = orders(rng, list.map(([a, b]) => ({ right: a, wrong: [b] })));
    const cw = (W - 10) / 2;
    const cards = list.map(([a, , pic], i) => K.card(`${num(i + 1)}${P.picture(pic, 78)}${ticks('b' + i, os[i], 150, 18)}`, cw, 'auto', '', 'display:flex;align-items:center;gap:12px;padding:6px 12px;'));
    html = zone('regel', rule(['Hör du **ett** ord i ett svep? Skriv ihop: regn + jacka → regnjacka.', 'Berättar det första ordet bara hur saken är? Skriv isär: våt jacka.'])) + grow('ord', `<div style="display:grid;grid-template-columns:1fr 1fr;grid-auto-rows:1fr;gap:9px 10px;flex:1 1 auto">${cards.join('')}</div>`);
    key = ['Ihop', 'Isär'].map((w, k) => `${w}: ${list.map((x, i) => [i, x[0]]).filter(([, a]) => a.includes(' ') === Boolean(k)).map(([i, a]) => `${i + 1}. ${a}`).join(', ')}`);
    meta = { ord: list.map((x) => x[0]) };
  } else if (lv === 2) {
    const list = X.unpatterned(rng, win(B.VALJ, 4, ctx).concat(win(B.ISAR, 2, ctx)), (x) => x[1].includes(' '));
    const os = orders(rng, list.map(([, a, b]) => ({ right: a, wrong: [b] })));
    html = zone('regel', rule(['Två ord som blir **en** sak skrivs ihop: regn + jacka → regnjacka.', 'Berättar det första ordet bara hur saken är? Då skrivs orden isär: våt jacka.'])) +
      grow('val', block(`${head('Vilket är rätt? Ringa in ordet.')}${list.map(([s], i) => row(num(i + 1) + txt(s.replace('___', '…………'), 270, 17) + chips('v' + i, os[i], 'gap:10px'), 8)).join('')}`, { grow: true, even: true })) +
      zone('skriv', write('Välj ett av orden. Skriv en egen mening med det.', 1, { h: 44 }));
    key = list.map(([s, a], i) => ans(i, s.replace('___', '…'), a));
    meta = { ord: list.map((x) => x[1]) };
  } else {
    const pairs = win(B.PAR, 2, ctx), l = one(B.LAPP, ctx);
    const rows = pairs.map(([a, am, b, bm], i) => { const flip = (vNo(ctx) + i) % 2; const o = orders(rng, [{ right: flip ? bm : am, wrong: [flip ? am : bm] }])[0]; return [flip ? b : a, o, flip ? bm : am]; });
    html = zone('betyder', block(`${head('Vad betyder det? Kryssa i en ruta för varje ord.')}${rows.map(([w, o], i) => `<div style="${i ? `border-top:2px solid ${T.grid};padding-top:7px` : ''}">${row(num(i + 1) + txt('**' + w + '**', 170, 18) + ticks('p' + i, o, 330, 16), 8)}</div>`).join('')}`, { gap: 8 })) +
      zone('lapp', K.card(`<span class="t2-title" data-dk-box data-t2-texttitle="1" style="font-size:20px;line-height:25px;display:block">${esc(l.t)}</span>${l.l.map((s) => `<div class="t2-read" data-dk-box data-t2-line="1" data-sg-para="1" style="width:${IW}px;font-size:17px;line-height:25px">${esc(s.replace(/\*\*/g, ''))}</div>`).join('')}`, W, 'auto', 'data-t2-text="1"', 'padding:8px 14px;')) +
      grow('ratta', block(`${head('Fem ord på lappen är särskrivna. Skriv dem rätt.')}<div style="display:grid;grid-template-columns:1fr 1fr;gap:4px 14px;flex:1 1 auto;align-content:space-evenly">${l.fix.map((f, i) => row(num(i + 1) + writeKey('f' + i, f, 260, 44), 8)).join('')}</div>`, { grow: true }));
    key = rows.map(([w, , m], i) => ans(i, w, m)).concat([`Orden på lappen: ${l.fix.join(', ')}.`]);
    meta = { par: pairs.map((x) => x[0]), lapp: l.t };
  }
  return { title: 'Ihop eller isär?', html, meta, teacher: [
    sagor('Säg orden högt tillsammans och lyssna på betoningen. Ett sammansatt ord sägs i ett svep: snögubbe. Två ord för sig får var sin betoning: en vit svan. Där berättar det första ordet bara hur saken är. Låt eleverna klappa eller rita en båge under ordet medan de säger det.'),
    { label: 'Tänk på', text: lv === 3 ? `Några uttryck går att skriva på båda sätten, men de betyder olika saker. ${B.PAR.filter((x) => meta.par.includes(x[0])).map(([a, am, b, bm]) => `”${cap(a)}”: ${am}. ”${cap(b)}”: ${bm}.`).join(' ')} Därför är särskrivning mer än ett stavfel.` : 'I några ord händer något i skarven: gymnastik + påse blir gymnastikpåse, äpple + träd blir äppelträd, skola + gård blir skolgård. Rättstavningsprogram missar ofta särskrivningar; det egna örat är bäst.' },
    facit(key)] };
}

/* ================================================================ G1-594 Bindeord */
const BANK2 = zone('regel', rule(['**men** visar att det inte blev som man trodde', '**för** berättar varför · **så** berättar vad det ledde till']));
const BANK = zone('regel', rule(['**och** lägger till · **men** visar att det inte blev som man trodde', '**för** berättar varför · **så** berättar vad det ledde till']));
function bindeord(lv, rng, ctx) {
  const v = vNo(ctx) - 1, at = (k, i) => B.BINDE[k][(2 * v + i) % B.BINDE[k].length];
  let html, key;
  if (lv === 1) {
    const list = X.unpatterned(rng, [at('och', 0), at('och', 1), at('men', 0), at('men', 1), at('for', 0), at('sa', 0)], (x) => x[1] === 'men');
    const os = orders(rng, list.map(([, r, ...w]) => ({ right: r, wrong: w })));
    html = BANK + grow('val', block(`${head('Vilket bindeord passar? Ringa in.')}${list.map(([s], i) => row(num(i + 1) + txt(s.replace('___', '……'), 340, 17.5) + chips('b' + i, os[i], 'gap:8px'), 8)).join('')}`, { grow: true, even: true })) + zone('skriv', write('Skriv en egen mening med och.', 1, { h: 44 }));
    key = list.map(([s, r], i) => ans(i, s.replace('___', '…'), r));
  } else if (lv === 2) {
    const list = X.unpatterned(rng, [at('men', 2), at('men', 3), at('for', 1), at('for', 2), at('sa', 1), at('sa', 2)], (x) => x[1] === 'för');
    html = BANK2 + zone('ord', block(row(head('Välj bland orden:') + tiles(['men', 'för', 'så']), 12))) + grow('skriv', block(`${head('Skriv det bindeord som passar.')}${list.map(([s, r], i) => row(num(i + 1) + gap(s, 'g' + i, r, IW - 40, { gw: 76, size: 18 }), 8)).join('')}`, { grow: true, even: true }));
    key = list.map(([s, r], i) => ans(i, s.replace('___', '…'), r));
  } else {
    const three = win(B.FORSA, 3, ctx), e = one(B.EGNA, ctx);
    const list = three.flatMap(([c, r, R, cl], i) => { const p = [[`${c.slice(0, -1)}, ___ ${r}.`, 'så'], [`${R}, ___ ${cl}.`, 'för']]; return (v + i) % 2 ? p.reverse() : p; });
    html = zone('regel', rule(['**för** berättar varför: Jag frös, **för** jag hade glömt jackan.', '**så** berättar vad det ledde till: Jag hade glömt jackan, **så** jag frös.'])) +
      grow('par', block(`${head('För eller så? Läs varje par och skriv rätt ord.')}${list.map(([s, r], i) => row(num(i + 1) + gap(s, 'g' + i, r, IW - 40, { gw: 70, size: 18, lh: 40 }), 8)).join('')}`, { grow: true, even: true })) +
      zone('egna', block(`${head('Skriv klart meningarna.')}${e.map((s) => rec(K.fieldRow(s, IW, 42))).join('')}`));
    key = list.map(([s, r], i) => ans(i, s.replace('___', '…'), r)).concat(['De egna meningarna är fria. Efter för ska det stå varför, efter men något som bryter av, efter så vad det leder till.']);
  }
  return { title: 'Bindeord', html, meta: { nr: v + 1 }, teacher: [
    sagor('Läs rutan tillsammans och låt eleverna säga egna exempel. Säg sedan varje mening högt med alla orden: bara ett låter rätt.'),
    { label: 'Tänk på', text: 'Små bindeord styr hur två meningar hör ihop. För och så är varandras spegelbild: för pekar på orsaken och så pekar på följden. Prova att vända på meningen om någon är osäker. I tal använder många så hela tiden; i skrift hjälper för, men och så läsaren.' },
    facit(key)] };
}

/* ================================================================ G2-768 Dikten låter */
function dikt(lv, rng, ctx) {
  const x = one(B.DIKT, ctx);
  const poem = zone('dikt', K.card(`<div style="display:flex;flex-direction:column;gap:0"><span class="t2-title" data-dk-box data-t2-texttitle="1" style="font-size:23px;line-height:29px">${esc(x.t)}</span>${x.v.map((l) => [cap(x.rad), l]).flat().map((l) => `<span class="t3-verse" data-dk-box data-c3-verse="1" data-sg-para="1" style="font-size:18.5px;line-height:26px">${esc(l)}</span>`).join('')}</div>${P.picture(x.pic, 118)}`, W, 'auto', 'data-t2-text="1"', 'display:flex;align-items:center;justify-content:space-between;padding:10px 22px 10px 14px;'));
  let html, key;
  if (lv === 1) {
    const os = orders(rng, x.rim.map(([, r, ...w]) => ({ right: r, wrong: w })));
    const o2 = orders(rng, [{ right: cap(x.rad).replace(/,$/, ''), wrong: [cap(x.v[0]).replace(/[.!]$/, ''), cap(x.v[3]).replace(/[.!]$/, '')] }])[0];
    html = poem + zone('rim', block(`${head('Vilket ord i dikten rimmar? Ringa in.')}${x.rim.map(([a], i) => row(num(i + 1) + txt(`**${a}** rimmar på`, 190, 18) + chips('r' + i, os[i]), 8)).join('')}`, { gap: 9 })) +
      zone('rad', block(`${head('Vilken rad kommer tillbaka flera gånger? Kryssa i en ruta.')}${ticks('rad', o2, IW - 40, 17)}`)) + grow('rita', block(`${head('Rita en bild till dikten.')}${P.drawGrow(70)}`, { grow: true }));
    key = x.rim.map(([a, r], i) => ans(i, `${a} rimmar på`, r)).concat([`Raden som kommer tillbaka: ${cap(x.rad).replace(/,$/, '')}`]);
  } else if (lv === 2) {
    html = poem + zone('rim', block(`${head('Skriv ordet i dikten som rimmar.')}${x.rim.map(([a, r], i) => row(num(i + 1) + txt(`**${a}** rimmar på`, 180, 18) + writeKey('r' + i, r, 200), 8)).join('')}`)) +
      zone('antal', block(row(head('Hur många gånger står den upprepade raden i dikten?') + keyBox('antal', '4', 40), 14))) +
      grow('egna', block(`${head('Hitta på ett ord till som rimmar.')}${x.rim.map(([a, r]) => rec(K.fieldRow(`${a} – ${r} –`, IW, 44, 170))).join('')}`, { grow: true, even: true }));
    key = x.rim.map(([a, r], i) => ans(i, `${a} rimmar på`, r)).concat(['Raden står 4 gånger.', `Fler rim: ${x.rim.map(([a], i) => `${a}: ${x.mer[i]}`).join('; ')}. Alla ord som rimmar är rätt.`]);
  } else {
    const e = one(B.EGNARIM, ctx, 1);
    html = poem + zone('las', block(`${head('Läs dikten utan den upprepade raden. Vad händer med dikten?')}${rec(lines(1, IW, 42))}`)) +
      grow('egen', block(`${head('Skriv en egen dikt. Raden som kommer tillbaka står redan. Låt slutorden rimma.')}${row(txt('Rimord som kan hjälpa:', 180, 16) + tiles(e.ord), 8)}${[0, 1].map(() => col(txt('**' + e.rad + '**', IW, 18) + rec(lines(1, IW, 42)), 0)).join('')}`, { grow: true, even: true }));
    key = ['Utan raden blir dikten kortare och tappar sin rytm. Den låter mer som vanliga meningar.', `Den egna dikten är fri. Rimpar som kan användas: ${e.ord[0]}–${e.ord[1]}, ${e.ord[2]}–${e.ord[3]}.`];
  }
  return { title: 'Dikten låter', html, meta: { dikt: x.t }, teacher: [
    sagor('Läs dikten högt två gånger. Andra gången säger klassen den upprepade raden i kör och klappar takten. Dela sedan upp klassen: en grupp läser den upprepade raden, en grupp läser de andra raderna.'),
    { label: 'Orden om dikter', text: 'Rim: två ord som låter lika på slutet, till exempel hus och mus. Rytm: takten i dikten, den man kan klappa. Upprepning: samma ord eller rad kommer tillbaka, så att dikten nästan blir en sång.' },
    facit(key)] };
}

/* ================================================================ G2-521 och G2-524 Text och förklarande bild */
/** the picture with a line from every part to its label. mode: 'names' | 'write' (a row to write on, or the first letter given) */
function diagram(x, mode, id = 'd') {
  const bottom = x.parts.some((p) => p[3] === 'b'), low = !bottom && mode === 'names' && x.low;
  const H = low ? 236 : 262, S = 236, bw = 140, bh = mode === 'write' ? 40 : 30, x0 = (IW - S) / 2, y0 = bottom ? 2 : low ? 0 : 14;
  const boxes = [], marks = [];
  x.parts.forEach(([w, px, py, side, y], i) => {
    const tx = x0 + px * S, ty = y0 + py * S;
    const bx = side === 'l' ? 0 : side === 'r' ? IW - bw : tx - bw / 2 + 20, by = side === 'b' ? H - bh : y;
    const ax = side === 'l' ? bw : side === 'r' ? IW - bw : tx + 10, ay = side === 'b' ? by : by + bh / 2;
    marks.push(`<line x1="${ax}" y1="${ay}" x2="${tx}" y2="${ty}" stroke="#FFFFFF" stroke-width="5"/><line x1="${ax}" y1="${ay}" x2="${tx}" y2="${ty}" stroke="${T.ink}" stroke-width="2"/><circle cx="${tx}" cy="${ty}" r="5" fill="${C.codeRed}" stroke="#FFFFFF" stroke-width="1.5"/>`);
    boxes.push(`<div style="position:absolute;left:${bx}px;top:${by}px;width:${bw}px;height:${bh}px;display:flex;align-items:center;justify-content:center;background:#FFFFFF;${mode === 'write' ? '' : `border:2px solid ${T.teal};border-radius:8px;box-sizing:border-box`}" data-sg-label="${esc(w)}">${mode === 'write' ? `<div data-c3-item="${id}${i}" data-c3-key="${esc(w)}" style="line-height:0">${K.writeRow(bw, bh)}</div>` : `<span class="t2-word" data-dk-box style="font-size:17px;line-height:20px">${esc(w)}</span>`}</div>`);
  });
  return `<div style="position:relative;width:${IW}px;height:${H}px;flex-shrink:0" data-sg-diagram="${x.id}"><img class="ws-icon" src="${K.src(x.pic)}" alt="" data-c3-pic="${esc(x.pic)}" style="position:absolute;left:${x0}px;top:${y0}px;width:${S}px;height:${S}px;object-fit:contain"><svg width="${IW}" height="${H}" style="position:absolute;left:0;top:0">${marks.join('')}</svg>${boxes.join('')}</div>`;
}
const TB = { label: 'Text och bild', text: 'I faktaböcker delar texten och bilden på arbetet. Texten berättar vad något gör och varför. Bilden visar hur det ser ut och var delarna sitter. Orden vid strecken kallas för etiketter.' };
function etiketter(lv, rng, ctx) {
  const x = one(B.BILD, ctx), v = vNo(ctx);
  const names = x.parts.map((p) => p[0]);
  let html, key = [`Etiketterna: ${names.join(', ')}. Se vilken del strecket pekar på.`];
  if (lv === 1) {
    const q = [x.q[(v - 1) % 2], x.q[2 + (v - 1) % 2]];
    html = zone('text', story({ title: x.t, paras: x.text, size: 17, lh: 24 })) + zone('ord', block(row(head('Ord till bilden:') + tiles(rng.shuffle(names)), 10))) + grow('bild', block(`${head('Skriv rätt ord vid varje streck. Texten hjälper dig.')}${diagram(x, 'write')}`, { grow: true, even: true })) +
      zone('fraga', block(`${q.map(([t, a], i) => row(num(i + 1) + txt(t, 270, 16.5) + writeKey('q' + i, a, IW - 316, 40), 8)).join('')}`));
    key = key.concat(q.map(([t, a], i) => ans(i, t, a)));
  } else if (lv === 2) {
    html = zone('text', story({ title: x.t, paras: x.text.map((p) => p.replace(/\*\*/g, '')), size: 17, lh: 24 })) + grow('bild', block(`${head('Leta upp delarnas namn i texten. Skriv ett ord vid varje streck.')}${diagram(x, 'write')}`, { grow: true, even: true })) +
      zone('fraga', block(`${head('Svara med hjälp av texten.')}${x.q.slice(0, 4).filter((_, i) => i !== (v - 1) % 4).map(([t, a], i) => row(num(i + 1) + txt(t, 270, 16.5) + writeKey('q' + i, a, IW - 316, 40), 8)).join('')}`));
    key = key.concat(x.q.filter((_, i) => i !== (v - 1) % 4).map(([t, a], i) => ans(i, t, a)));
  } else {
    html = zone('text', story({ title: x.t, paras: x.text.map((p) => p.replace(/\*\*/g, '')), size: 17, lh: 24 })) + zone('bild', block(`${head('Skriv delarnas namn vid strecken.')}${diagram(x, 'write')}`)) +
      zone('saknas', block(`${head('Skriv två saker som texten berättar om men som inte syns på bilden.')}<div data-t2-record="1" style="display:flex;gap:18px">${[0, 1].map((i) => row(num(i + 1) + K.writeRow(260, 42), 8)).join('')}</div>`)) + grow('egen', write('Skriv en bildtext: vad ska man titta på i bilden?', 1, { grow: true, h: 42 }));
    key = key.concat([`Till exempel ${x.dold.join(' och ')}.${x.mer.length ? ` Också rätt: ${x.mer.join(', ')}.` : ''} Två saker räcker.`, 'Bildtexten är fri. En bra bildtext pekar på något som syns.']);
  }
  return { title: 'Text och förklarande bild', html, meta: { sak: x.id, uppgift: 'etiketter' }, teacher: [
    sagor(`Läs texten högt. Titta sedan på bilden tillsammans och följ strecken med fingret. ${lv === 1 ? 'De färgade och understrukna orden i texten är etiketterna.' : 'Eleverna letar själva upp namnen på delarna i texten.'} Sidan ”Texten eller bilden?” har samma ämne och passar som nästa uppgift.`),
    TB, facit(key)] };
}
function textbild(lv, rng, ctx) {
  const x = one(B.BILD, ctx);
  const cols = ['i texten', 'på bilden'];
  const n = lv === 1 ? 4 : lv === 2 ? 6 : 4;
  const pick = (k, m) => rng.shuffle(x.var.filter((q) => q[1] === k)).slice(0, m);
  const list = X.copyOrder(rng, ctx, [...pick(0, n / 2), ...pick(1, n / 2)], (q) => q[1] === 1, lv);
  const bild = zone('bild', block(diagram(x, 'names')));
  const text = zone('text', story({ title: x.t, paras: x.text.map((p) => p.replace(/\*\*/g, '')), size: 17, lh: lv === 1 ? 24 : lv === 2 ? 23 : 21 }));
  let html, key;
  if (lv < 3) {
    html = text + bild + grow('var', table(cols, list.map((q) => ({ text: q[0], key: q[1] })), { rowH: lv === 1 ? 44 : 32, size: 17, colW: 92 }));
    key = list.map((q, i) => ans(i, q[0], `${cols[q[1]]} (${q[2]})`));
  } else {
    html = text + bild + grow('var', block(`${head('Skriv svaret. Kryssa i var du hittade det.')}${list.map((q, i) => col(row(num(i + 1) + txt(q[0], 330, 16.5) + `<div data-c3-item="v${i}" data-c3-key="${cols[q[1]]}" style="display:flex;gap:14px;margin-left:auto">${cols.map((c, j) => X.tickOpt(c, j === q[1])).join('')}</div>`, 8, `width:${IW}px`) + `<div style="margin-left:36px">${writeKey('s' + i, q[2], IW - 36, 34)}</div>`, 0)).join('')}`, { grow: true, even: true, gap: 1 }));
    key = list.map((q, i) => ans(i, q[0], `${q[2]} (${cols[q[1]]})`));
  }
  return { title: 'Texten eller bilden?', html, meta: { sak: x.id, uppgift: 'text eller bild' }, teacher: [
    sagor(`Läs texten och titta på bilden. Ta sedan en fråga i taget: Kan jag läsa mig till svaret, eller måste jag titta på bilden? ${lv === 3 ? 'Eleven skriver svaret och visar var det finns.' : 'Låt eleverna peka på stället där svaret finns.'}`),
    TB, facit(key)] };
}

/* ================================================================ G1-890 En webbsida */
function webb(lv, rng, ctx) {
  const x = one(B.WEBB, ctx);
  const LET = 'ABCDE';
  const m = (i) => `<span class="c3-letter" data-dk-box style="width:30px;height:30px;flex-shrink:0">${LET[i]}</span>`;
  const blue = '#1B5E9E';
  const site = zone('sida', `<div data-dk-box data-sg-webb="${x.id}" style="width:${W}px;box-sizing:border-box;border:2px solid ${T.inkSoft};border-radius:12px;background:#FFFFFF;overflow:hidden">` +
    `<div style="display:flex;align-items:center;gap:8px;background:#ECE7DC;padding:6px 12px">${['#D9776A', '#E3B75B', '#7FB38A'].map((c) => `<span style="width:12px;height:12px;border-radius:50%;background:${c}"></span>`).join('')}<span class="t2-word" data-dk-box style="flex:1;background:#FFFFFF;border-radius:12px;padding:3px 14px;font-size:14px;line-height:18px;color:#5E574D">${esc(x.adr)}</span></div>` +
    `<div style="display:flex;align-items:center;justify-content:space-between;padding:8px 14px;border-bottom:2px solid ${T.grid}"><span class="t2-title" data-dk-box style="font-size:20px;line-height:26px">${esc(x.site)}</span>${row(m(0) + `<span class="t2-word" data-dk-box style="border:2px solid ${T.ink};border-radius:8px;width:190px;box-sizing:border-box;padding:5px 10px;font-size:15px;line-height:18px;color:#8A8276">${esc(x.sok)}</span><span class="t2-word" data-dk-box style="background:${T.teal};color:#FFFFFF;border-radius:8px;padding:7px 12px;font-size:15px;line-height:18px">Sök</span>`, 8)}</div>` +
    `<div style="display:flex;gap:16px;padding:10px 14px"><div style="display:flex;flex-direction:column;gap:9px;flex:1">${row(m(1) + `<span class="t2-title" data-dk-box data-t2-texttitle="1" style="font-size:24px;line-height:28px;color:${T.ink}">${esc(x.rubrik)}</span>`, 8)}` +
    `<div class="t2-read" data-dk-box data-t2-line="0" data-sg-para="1" style="width:340px;font-size:18px;line-height:23px">${esc(x.text)}</div>${row(m(3) + `<span class="t2-word" data-dk-box style="font-size:17px;line-height:22px;color:${blue};text-decoration:underline;text-underline-offset:3px">${esc(x.lank)}</span>`, 8)}</div>` +
    `<div style="display:flex;flex-direction:column;gap:6px;width:250px"><div style="border:2px solid ${T.grid};border-radius:8px;display:flex;justify-content:center;padding:6px 0">${P.picture(x.pic, 104)}</div>${row(m(2) + `<span class="t2-read" data-dk-box style="font-size:16px;line-height:20px;font-style:italic;width:205px">${esc(x.bildtext)}</span>`, 8)}</div></div>` +
    `<div style="display:flex;align-items:center;gap:10px;padding:0 14px 12px">${m(4)}<svg width="96" height="54" data-dk-box><rect width="96" height="54" rx="8" fill="${T.ink}"/><path d="M39 15 L62 27 L39 39 Z" fill="#FFFFFF"/></svg><span class="t2-word" data-dk-box style="font-size:17px;line-height:22px">${esc(x.film)}</span></div></div>`);
  let html, key;
  if (lv === 1) {
    const ord = shuffleNot(rng, B.DELAR.map((d, i) => [i, d[1]]));
    html = site + grow('delar', block(`${head('Vad heter delarna på webbsidan? Skriv rätt bokstav.')}<div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:10px 14px;flex:1 1 auto;align-content:space-evenly">${ord.map(([i, w]) => row(keyBox('d' + i, LET[i], 42) + `<span class="t2-word" data-dk-box style="font-size:19px">${esc(w)}</span>`, 10)).join('')}</div>`, { grow: true })) +
      zone('prata', block(`${head('Vilken del vill du klicka på först? Skriv bokstaven och berätta varför.')}${rec(row(`<span class="t2-cbox" style="width:42px;height:42px"></span>${K.writeRow(IW - 56, 42)}`, 12))}`));
    key = B.DELAR.map((d, i) => `${LET[i]} = ${d[1]}`);
  } else if (lv === 2) {
    const ord = shuffleNot(rng, B.DELAR.map((d, i) => [i, x.vill[d[0]]]));
    html = site + grow('vill', block(`${head('Vart på sidan går du? Skriv rätt bokstav.')}${ord.map(([i, s], j) => row(num(j + 1) + txt(s, IW - 100, 18) + keyBox('v' + j, LET[i], 40), 8)).join('')}`, { grow: true, even: true }));
    key = ord.map(([i, s], j) => ans(j, s, `${LET[i]} (${B.DELAR[i][1]})`));
  } else {
    html = site + zone('svar', block(`${head('Svara med hjälp av sidan.')}${x.q.map(([t, a], i) => row(num(i + 1) + txt(t, 260, 17) + writeKey('q' + i, a, IW - 306, 42), 8)).join('')}`)) +
      grow('egen', block(`${head(`Gör en egen webbsida om ${x.nytt}. Skriv vad delarna ska heta.`)}${['Rubrik', 'Bildtext', 'Länk', 'Film'].map((w) => rec(K.fieldRow(w, IW, 40, 76))).join('')}`, { grow: true, even: true, gap: 2 }));
    key = x.q.map(([t, a], i) => ans(i, t, a)).concat(['Den egna sidan är fri. Rubriken berättar vad sidan handlar om, bildtexten vad bilden visar, och länken vad man kommer till.']);
  }
  return { title: 'Läsa en webbsida', html, meta: { sida: x.id }, teacher: [
    sagor('Webbsidan är påhittad och finns inte på nätet. Låt eleverna först titta fritt: Vad ser ni? Var börjar ögat läsa? Gå sedan igenom delarna. Visa gärna samma delar på skolans egen webbplats.'),
    { label: 'Delarna', text: 'Rubriken säger vad sidan handlar om. Bildtexten hör till bilden. En länk är ofta blå och understruken och tar dig till en ny sida. Filmen startar när du trycker på triangeln. I sökrutan skriver du ett ord för det du letar efter.' },
    facit(key)] };
}
/** a shuffle that is not the order of the page */
function shuffleNot(rng, l) { for (let t = 0; t < 60; t++) { const s = rng.shuffle(l.slice()); if (s.filter((x, i) => x[0] === i).length <= 1) return s; } return l.slice().reverse(); }

/* ================================================================ G2-892 Bygg ut meningen */
const FR = [['var', 'Var?'], ['nar', 'När?'], ['hur', 'Hur?']];
function byggut(lv, rng, ctx) {
  let html, key, meta;
  if (lv === 1) {
    const list = win(B.BYGG, 4, ctx, vNo(ctx) > 2 ? 1 : 0), v = vNo(ctx) - 1;
    const qs = [[0, 1, 2, 0], [2, 0, 1, 2], [1, 2, 0, 1], [0, 2, 1, 2], [2, 1, 0, 1]][v % 5];
    const os = orders(rng, list.map((x, i) => { const all = FR.map(([k]) => x[k][(v + i) % 2]); return { right: all[qs[i]], wrong: all.filter((_, j) => j !== qs[i]) }; }));
    html = zone('regel', rule(['Hunden skäller. **Var?** på gården · **När?** på kvällen · **Hur?** högt', 'Frågorna gör meningen längre och tydligare.'])) +
      grow('val', block(`${head('Vad svarar på frågan? Ringa in.')}${list.map((x, i) => col(row(num(i + 1) + txt(`${x.k} **${FR[qs[i]][1]}**`, IW - 40, 18), 8) + `<div style="margin-left:36px">${chips('f' + i, os[i])}</div>`, 5)).join('')}`, { grow: true, even: true })) +
      zone('skriv', write('Välj två av meningarna. Skriv dem längre med orden du ringade in.', 2, { h: 42 }));
    key = list.map((x, i) => ans(i, `${x.k} ${FR[qs[i]][1]}`, os[i].opts[os[i].at])).concat([`De långa meningarna: ${list.map((x, i) => `${x.s} ${os[i].opts[os[i].at]}.`).join(' ')}`]);
    meta = { meningar: list.map((x) => x.k) };
  } else if (lv === 2) {
    const list = win(B.BYGG, 2, ctx), v = vNo(ctx) - 1;
    const x = list[0], y = list[1];
    const rows = X.unpatterned(rng, FR.flatMap(([k], j) => x[k].map((g) => ({ text: g, key: j }))), (r) => r.key === 0);
    html = zone('regel', rule('**Var** är det? **När** är det? **Hur** går det till?')) + grow('sort', col(head(`${x.k} Vilken fråga svarar orden på? Kryssa i.`) + table(FR.map((f) => f[1]), rows, { colW: 84, size: 18, rowH: 34 }), 6, 'flex:1 1 auto')) +
      zone('bygg', block(`${head(`Gör meningen längre: ${x.k} Svara på minst två frågor.`)}${rec(lines(1, IW, 42))}`)) +
      zone('egen', block(`${head(`Hitta på egna svar till meningen: ${y.k}`)}${FR.map(([, q]) => rec(K.fieldRow(q, IW, 38, 50))).join('')}${head('Skriv hela meningen:')}${rec(lines(1, IW, 42))}`, { gap: 2 }));
    key = rows.map((r, i) => ans(i, r.text, FR[r.key][1])).concat([`Till exempel: ${x.s} ${x.hur[0]} ${x.var[0]} ${x.nar[0]}.`, `Till exempel: ${y.s} ${y.hur[0]} ${y.var[0]} ${y.nar[0]}. Orden kan stå i en annan ordning om meningen låter bra.`]);
    meta = { meningar: [x.k, y.k] };
  } else {
    const list = win(B.V2, 4, ctx), t = B.V2[(vNo(ctx) * 4 + 1 + vNo(ctx)) % B.V2.length];
    const p = t[2].slice(0, -1).split(' '), nOpen = t[1].split(' ').length; // the wrong order: the opener, then the sentence as it was
    const low = /^(Vi|Hunden|En|Farfar|Klassen|Snön|Jag|Det)\b/.test(t[0]) ? t[0].charAt(0).toLowerCase() + t[0].slice(1) : t[0];
    const o = orders(rng, [{ right: t[2], wrong: [`${t[1]} ${low}`] }])[0];
    html = zone('regel', rule(['Börjar meningen med **när** eller **var**? Då kommer verbet direkt efter:', 'Vi åt glass i går. → **I går** åt vi glass.'])) +
      zone('ratt', block(`${head('Vilken mening är rätt? Kryssa i en ruta.')}${ticks('v2', o, IW - 40, 18)}`)) +
      grow('flytta', block(`${head('Skriv om meningen. Börja med orden i rutan.')}${list.map(([s, b, a], i) => col(row(num(i + 1) + txt(s, 330, 18) + K.tile(b), 8) + `<div style="margin-left:36px">${writeKey('m' + i, a, IW - 36, 42)}</div>`, 1)).join('')}`, { grow: true, even: true })) +
      zone('egen', write('Skriv en egen mening som börjar med I morgon.', 1, { h: 42 }));
    key = [`Kryss: ${t[2]}`].concat(list.map(([, b, a], i) => `${i + 1}. ${a}`));
    meta = { meningar: list.map((x) => x[2]) };
    if (p.length <= nOpen) throw new Error('sv-lit-g V2: ' + t[2]);
  }
  return { title: 'Bygg ut meningen', html, meta, teacher: [
    sagor('Börja muntligt: skriv en kort mening på tavlan och låt klassen ställa frågorna Var? När? Hur? En elev i taget lägger till sitt svar, och alla säger den nya meningen högt.'),
    { label: 'Tänk på', text: lv === 3 ? 'I ett svenskt påstående står verbet på andra plats. När meningen börjar med något annat än den som gör något byter därför verbet och den som gör något plats: Vi åt glass, men I går åt vi glass. Elever som håller på att lära sig svenska behöver ofta höra detta många gånger. Läs meningarna högt i kör.' : 'En kort mening säger bara det viktigaste. Orden som svarar på var, när och hur gör att läsaren ser det framför sig. För många tillägg gör meningen tung: två räcker ofta.' },
    facit(key)] };
}

module.exports = { sarskriv, bindeord, dikt, etiketter, textbild, webb, byggut };
