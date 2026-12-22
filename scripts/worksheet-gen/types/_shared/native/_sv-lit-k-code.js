/**
 * _sv-lit-k-code.js: "Hemligt meddelande: bilder blir bokstäver" (G1-539, förskoleklass, 2026-12-22): a picture stands for the
 * first sound of its name. Level 1: one word of 2-3 letters, the whole key printed: find the picture, write its letter. Level
 * 2: a word of 3-4 letters, half of the key still open: hear the first sound and complete it with the loose letters. Level 3:
 * two short words (a colour and a thing), no key, only the letters. The same picture is always the same letter. The answer
 * stands on "Till läraren" alone, with a card to cut out so the children can check themselves and, from level 2, a whole key
 * for the child who needs one.
 * "Måla dagarna" (K-613): one copy = one month, the same in every year: no year and no weekday beside a number. The numbers
 * stand eight in a row, so nobody takes a row for a week; the seven weekdays are a strip of their own for a peg that moves.
 */
'use strict';
const make = (B, K) => {
const { T, W, esc, img, cell, label, small, word, svgBox, draw, deal, makeRng, noOf, page, SO, FACIT } = K;
const ABC = [...'ABCDEFGHIJKLMNOPQRSTUVWXYZÅÄÖ'], abc = (a) => a.slice().sort((x, y) => ABC.indexOf(x) - ABC.indexOf(y));
/** letters a six-year-old easily takes for each other: never beside a letter that is asked for */
const NEAR = ['BP', 'DT', 'GK', 'MN', 'ÅO', 'ÄE', 'ÖU', 'FV'];
const near = (a, b) => NEAR.some((p) => p.includes(a) && p.includes(b));
const again = 'data-svk-again="1"';
const big = (c, px, attrs = '') => `<span class="vk-word" data-dk-box${attrs ? ' ' + attrs : ''} style="font-size:${px}px;line-height:${px}px;text-align:center">${c}</span>`;
const openBox = (px, attrs) => `<span class="vk-box" data-dk-box ${attrs} style="width:${px}px;height:${px}px;border-radius:9px"></span>`;
const band = (lab, inner) => `<div data-dk-box style="width:${W}px;flex-shrink:0;display:flex;flex-direction:column;gap:6px">${label(lab)}${inner}</div>`;
const keyTile = ([c, x], open, px) => cell(img(x.pic, px, again) + (open ? openBox(48, `data-svk-keybox="${c}"`) : big(c, 44, 'data-svk-keyletter="' + c + '"')), 'flex:1 1 0;flex-direction:column;gap:8px;padding:8px 4px', `data-svk-key="${c}" data-vk-w="${esc(x.w)}"`);
const loose = (a, name) => `<div class="vk-row" style="justify-content:center;gap:12px">${a.map((c) => cell(big(c, 34), 'width:54px;height:54px;flex-shrink:0;border-color:' + T.teal, `data-svk-${name}="${c}"`)).join('')}</div>`;

const M = {};
M.kod = (lv, rng, ctx) => {
  const [[text, solPic, clue]] = deal(B.CODES[lv], 1, ctx, 'kod' + lv), words = text.toUpperCase().split(' '), letters = [...words.join('')], need = [...new Set(letters)];
  const r = makeRng(`svk|kod${lv}|${noOf(ctx)}|${text}`), said = text.split(' ');
  const pick = (c) => { const [w, pic] = r.pick(B.CODEPICS[c].filter(([w2, p]) => !said.includes(w2) && p !== solPic)); return { w, pic }; };
  const others = (n, list) => { const out = []; for (const c of r.shuffle(list.slice())) { if (out.length < n && !need.includes(c) && !need.concat(out).some((x) => near(x, c))) out.push(c); } if (out.length < n) throw new Error('sv-lit-k: too few other letters for ' + text); return out; };
  // the letters of the key never spell the word where they stand side by side
  let extra; do extra = others(lv === 1 ? 5 - need.length : lv === 2 ? 6 - need.length : 2, Object.keys(B.CODEPICS)); while (lv !== 2 && abc(need.concat(extra)).join('').includes(words[words.length - 1]));
  const P = Object.fromEntries(need.concat(lv < 3 ? extra : []).map((c) => [c, pick(c)]));
  // the key: level 1 whole, level 2 with three letters open (two of the word, one that is not), level 3 only the letters
  let top, open = [];
  if (lv === 1) top = band('Nyckeln', `<div class="vk-row">${abc(Object.keys(P)).map((c) => keyTile([c, P[c]], false, 88)).join('')}</div>`);
  else if (lv === 2) {
    open = r.shuffle(r.shuffle(need.slice()).slice(0, 2).concat(r.pick(extra)));
    let order; do order = r.shuffle(Object.keys(P)); while (order.join('').includes(words[0])); let say = r.shuffle(open.slice()); const inKey = order.filter((c) => open.includes(c)); if (say.join() === inKey.join()) say = say.slice(1).concat(say[0]);
    top = band('Nyckeln: tre bokstäver fattas', `<div class="vk-row">${order.map((c) => keyTile([c, P[c]], open.includes(c), 78)).join('')}</div>` + loose(say, 'loose'));
  } else top = band('Bokstäver att välja bland', loose(abc(need.concat(extra)), 'choice'));
  // the code: a picture above a box to write in
  const n = letters.length, gapW = words.length > 1 ? 34 : 0, cw = Math.min(lv === 1 ? 170 : 140, Math.floor((W - 24 - gapW - (n - 1) * 8) / n)), px = Math.min(cw - 8, lv === 1 ? 128 : 112), bx = Math.min(cw - 6, lv === 3 ? 78 : 88), seen = new Set();
  const code = words.map((w) => `<div data-svk-word="1" style="display:flex;gap:8px">${[...w].map((c) => { const twice = seen.has(c); seen.add(c); return `<div data-dk-box data-svk-code="${c}" data-vk-w="${esc(P[c].w)}" style="width:${cw}px;display:flex;flex-direction:column;align-items:center;gap:8px">${img(P[c].pic, px, twice ? again : 'data-svk-first="1"')}${openBox(bx, 'data-svk-write="1"')}</div>`; }).join('')}</div>`).join('');
  const msg = band('Hemligt meddelande', cell(code, `width:${W}px;padding:12px;gap:${gapW}px;background:${T.cream}`, 'data-svk-message="1"', 'vk-cell'));
  // level 3: the child makes a message for a friend, who writes the letters
  const own = lv < 3 ? '' : band('Gör ett eget hemligt ord till en kompis', `<div class="vk-row">${[1, 2, 3, 4].map(() => `<div data-svk-own="1" style="flex:1 1 0;display:flex;flex-direction:column;align-items:center;gap:6px">${draw('', 104, 100, 'width:100%;height:104px;flex:none')}${openBox(46, 'data-svk-ownbox="1"')}</div>`).join('')}</div>`);
  const html = top + msg + draw(lv === 3 ? 'Rita det du läste, i rätt färg' : 'Rita det du läste', 170) + own;
  /* ---- the teacher's page: the card with the answer and, from level 2, the whole key to cut out */
  const cut = (inner, style, attrs) => `<div data-dk-box ${attrs} style="box-sizing:border-box;border:2px dashed ${T.inkSoft};border-radius:10px;background:#FFFFFF;display:flex;align-items:center;justify-content:center;${style}">${inner}</div>`;
  const strip = abc(Object.keys(P)).map((c) => `<div style="display:flex;flex-direction:column;align-items:center;gap:4px">${img(P[c].pic, 52, again)}${big(c, 24)}</div>`).join('');
  const cuts = `<div data-svk-cuts="1" style="display:flex;gap:12px;align-items:stretch;padding-top:4px">${cut(img(solPic, 96, again) + big(text.toUpperCase(), 28), 'flex-direction:column;gap:6px;padding:10px 16px;min-width:150px', `data-svk-card="${esc(text)}"`)}${lv > 1 ? cut(strip, 'flex:1 1 auto;gap:10px;padding:10px', 'data-svk-helpkey="1"') : ''}</div>`;
  const names = abc(Object.keys(P)).map((c) => P[c].w), list = names.slice(0, -1).join(', ') + ' och ' + names[names.length - 1], cap = (s) => s[0].toUpperCase() + s.slice(1);
  const how = lv === 1 ? 'Varje bild i det hemliga meddelandet står för en bokstav. Barnen letar upp samma bild i nyckeln och skriver bokstaven i rutan under.'
    : lv === 2 ? 'Bokstaven är det första ljudet i bildens namn. Tre bokstäver fattas i nyckeln. Barnen säger bildens namn långsamt, hör det första ljudet och skriver rätt lös bokstav i nyckeln. Sedan löser de koden.'
      : 'Här finns ingen nyckel. Barnen säger bildens namn långsamt, hör det första ljudet och skriver den bokstaven. ' + (need.length < n ? 'Samma bild är alltid samma bokstav. ' : '') + 'Två av bokstäverna att välja bland blir över. Mellanrummet i koden skiljer orden åt.';
  const parts = [
    { label: SO, text: `Säg bildernas namn tillsammans först, så att alla använder samma ord. ${how} Läs sedan: peka på en bokstav i taget, från vänster till höger, och dra ihop ljuden till ${lv === 3 ? 'två ord' : 'ett ord'}. Säg bokstavsljudet (sss), inte bokstavens namn (ess). Barnen ritar det de har läst${lv === 3 ? ', i rätt färg. Till sist tänker de ut ett kort ord, ritar en bild för varje bokstav och låter en kompis lösa koden' : ''}.` },
    { label: 'Läs högt: så heter bilderna', text: cap(list) + '.', aloud: true },
    { label: 'Om någon kör fast', text: (lv === 1 ? 'Den som inte skriver än kan peka på bokstaven eller lägga den med lösa bokstäver. ' : 'Klipp ut den hela nyckeln längst ner. Då kan även den som inte hör ljuden än lösa koden. ') + (lv === 3 ? `Ledtråd: Först kommer en färg, sedan ${clue}.` : `Ledtråd: ${clue}`) },
    { label: FACIT, text: `${lv === 3 ? 'De två orden är' : 'Ordet är'} ${text.toUpperCase()}.\n` + [...new Set(letters)].map((c) => `${P[c].w} = ${c}`).join(', ') + (lv === 2 ? `.\nI nyckeln fattas: ${open.map((c) => `${P[c].w} = ${c}`).join(', ')}.` : '.') },
    { label: 'Klipp ut kortet med svaret', text: 'Lägg kortet med bilden nedåt. Den som är klar vänder på det och ser själv om det stämmer.' }];
  const out = page('Hemligt meddelande', html, { ord: [text], key: need.map((c) => `${c}=${P[c].w}`), nyckel: extra }, parts), t = out.extraPages[0];
  t.bodyHtml = t.bodyHtml.replace(/<\/div>$/, cuts + '</div>');
  return out;
};

const CG = require('../../../lib/color-glyphs.js');
M.manad = (lv, rng, ctx) => {
  const i = (noOf(ctx) - 1) % 12, m = B.MONTHS[i], next = B.MONTHS[(i + 1) % 12], leap = m.w === 'februari', gap = 6, cw = Math.floor((W - 7 * gap) / 8);
  const day = (d, extra) => `<div class="vk-cell vk-white" data-dk-box data-svk-day="${d}"${extra ? ' data-svk-leap="1"' : ''} style="width:${cw}px;height:84px;padding:0;border-color:${T.teal};${extra ? 'border-style:dashed;flex-direction:column;gap:2px;margin-left:' + cw + 'px;width:' + (cw * 2) + 'px' : ''}">${CG.word(String(d), { h: extra ? 54 : 68, maxW: cw - 10, skin: 'plain' }).svg}${extra ? small('skottår') : ''}</div>`;
  const nums = Array.from({ length: m.days }, (_, k) => day(k + 1)).join('') + (leap ? day(29, true) : '');
  const head = `<div data-dk-box style="width:${W}px;flex-shrink:0;display:flex;align-items:center;justify-content:center;gap:18px">${img(m.pic, 72, 'data-svk-season="1"')}${big(m.w[0].toUpperCase() + m.w.slice(1), 54, `data-svk-month="${m.w}"`)}</div>`;
  const grid = `<div data-dk-box data-svk-days="${m.days}" style="width:${W}px;flex-shrink:0;display:flex;flex-wrap:wrap;gap:${gap}px">${nums}</div>`;
  const week = band('I dag är det …', `<div class="vk-row" style="gap:6px;height:52px">${B.WEEKDAYS.map((d, k) => cell(word(d, 'font-size:20px;line-height:24px'), `flex:1 1 0;${k === 5 ? 'margin-left:12px;' : ''}${k > 4 ? `background:${T.tealSoft};` : ''}`, `data-svk-weekday="${d}"`)).join('')}</div>`);
  const html = head + grid + week + draw(`Det här hände i ${m.w}`, 130);
  const N = m.w[0].toUpperCase() + m.w.slice(1);
  return page('Måla dagarna', html, { ord: [m.w], key: [`${m.w}:${m.days}`] }, [
    { label: SO, text: `Sätt upp bladet där alla ser det, eller låt barnen ha varsitt. Börja den dag ni vill och måla först talen för de dagar som redan har varit. Måla sedan ett tal varje morgon. Lägg en kloss eller sätt en liten lapp på rätt veckodag och flytta den nästa dag. På måndagen målar ni också lördagens och söndagens tal, gärna i en egen färg. Då syns det i slutet av månaden hur helgerna kommer tillbaka.` },
    { label: 'Säg tillsammans varje morgon', text: `I dag är det … (veckodag) den … (datum) ${m.w}. I går var det … I morgon blir det …`, aloud: true },
    { label: 'Så säger man datumet', text: 'Den första, den andra, den tredje, den fjärde … Peka på talet och säg det som datum.' },
    { label: 'Att prata om', text: `${m.talk} Räkna: hur många dagar har vi målat, och hur många är kvar? När månaden är slut ritar barnen något som hände.` },
    { label: FACIT, text: `${N} har ${m.days} dagar${leap ? ', men 29 när det är skottår. Det är nästan alltid vart fjärde år, och bara då målar ni talet 29' : ''}. ${N} är den ${m.nr} månaden på året. Efter ${m.w} kommer ${next.w}.` }]);
};
return M;
};
module.exports = make(require('../../../data/literacy/sv-lit-k.js'), require('./_sv-lit-k-kit.js'));
Object.defineProperty(module.exports, 'make', { value: make, enumerable: false });
