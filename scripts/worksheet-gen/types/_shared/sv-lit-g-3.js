/** sv-lit-g-3.js — the pages of årskurs 3 (svenska) of Batch sv-lit-g (texts: data/literacy/sv-lit-g-3.js and -3b.js; page parts: sv-lit-g-kit.js). */
'use strict';
const P = require('./sv-lit-g-kit.js');
const B = Object.assign({}, require('../../data/literacy/sv-lit-g-3.js'), require('../../data/literacy/sv-lit-g-3b.js'));
const { W, IW, T, C, esc, one, win, vNo, orders, mark, txt, small, rule, zone, grow, block, head, row, col, num, lines, ticks, chips, ask, gap, story, table, tiles, write, keyBox, checks, ans, facit, sagor, K, X } = P;

const rec = (inner, extra = '') => `<div data-t2-record="1" style="${extra}">${inner}</div>`;
const field = (lab, h = 42, lw = null, w = IW) => rec(K.fieldRow(lab, w, h, lw));
/** a closed answer written on n rows */
const writeKey = (id, key, w, h = 42, n = 1) => X.writeItem(id, key, w, h, n);
const LET = 'ABCDEFG';
const plain = (s) => s.replace(/\*\*/g, '');
const dots = (s) => s.replace('___', '……');
const GR = { grow: true, even: true };
const ARROW = `<svg width="30" height="20" style="flex-shrink:0"><path d="M2 10 H24 M17 3 L26 10 L17 17" fill="none" stroke="${T.teal}" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
/** cards that share the free height of the page */
const pile = (list) => `<div style="display:flex;flex-direction:column;gap:9px;flex:1 1 auto">${list.join('')}</div>`;
/** a shuffle that leaves at most one thing where it stood */
function away(rng, l) { for (let t = 0; t < 80; t++) { const s = rng.shuffle(l.map((x, i) => i)); if (s.filter((x, i) => x === i).length <= 1) return s; } return l.map((_, i) => l.length - 1 - i); }
/** the numbered paragraphs of a text */
const paras = (title, list, o = {}) => zone('text', K.card(`<div style="display:flex;flex-direction:column;gap:${o.gap || 4}px"><span class="t2-title" data-dk-box data-t2-texttitle="1" style="font-size:22px;line-height:27px">${esc(title)}</span>${list.map((s, i) => `<div style="display:flex;gap:8px;align-items:flex-start">${num(i + 1)}<div class="t2-read" data-dk-box data-t2-line="0" data-sg-para="1" style="width:${IW - 38 - (o.pic ? 104 : 0)}px;font-size:${o.size || 16.5}px;line-height:${o.lh || 22}px">${esc(s)}</div></div>`).join('')}</div>${o.pic ? P.picture(o.pic, 92) : ''}`, W, 'auto', 'data-t2-text="1"', 'display:flex;align-items:center;justify-content:space-between;gap:10px;padding:8px 14px;'));

/* ================================================================ G3-984 Adjektiv på -ig och -lig */
function iglig(lv, rng, ctx) {
  let html, key, meta;
  if (lv === 1) {
    const list = X.unpatterned(rng, win(B.IG, 4, ctx).concat(win(B.LIG, 4, ctx)), (x) => !B.IG.includes(x));
    const os = orders(rng, list.map(([, a, b]) => ({ right: a, wrong: [b] })));
    html = zone('regel', rule(['Med **-ig** eller **-lig** blir ett substantiv ett adjektiv: sol → solig, höst → höstlig.', 'Säg båda orden högt. Vilket ord har du hört förut?'])) +
      grow('val', block(`${head('Vilket adjektiv finns på riktigt? Ringa in.')}${list.map(([w], i) => row(num(i + 1) + txt(`${w} →`, 170, 20) + chips('a' + i, os[i], 'gap:28px'), 10)).join('')}`, GR)) + zone('skriv', write('Skriv en mening med ett av adjektiven.', 1, { h: 44 }));
    key = list.map(([w, a], i) => ans(i, w, a)); meta = { ord: list.map((x) => x[1]) };
  } else if (lv === 2) {
    const list = X.unpatterned(rng, win(B.IGFRAS, 4, ctx).concat(win(B.LIGFRAS, 3, ctx)), (x) => B.LIGFRAS.includes(x));
    html = zone('regel', rule('en dag med mycket sol → en **solig** dag · en kväll som är som på hösten → en **höstlig** kväll')) +
      grow('skriv', block(`${head('Säg samma sak med ett adjektiv på -ig eller -lig.')}${list.map(([a, b, k], i) => row(num(i + 1) + txt(a + ' →', 262, 17) + gap(b, 'g' + i, k, IW - 312, { gw: 118, size: 17 }), 8)).join('')}`, GR)) + zone('egen', write('Skriv en mening med två av adjektiven.', 1, { h: 44 }));
    key = list.map(([a, , k], i) => ans(i, a, k)); meta = { ord: list.map((x) => x[2]) };
  } else {
    const list = X.unpatterned(rng, win(B.IGFORM, 3, ctx).concat(win(B.LIGFORM, 2, ctx)), (x) => B.LIGFORM.includes(x)), g = win(B.GOMD, 3, ctx);
    html = zone('regel', rule(['Adjektivet böjs efter det ord det hör till:', 'en **solig** dag · ett **soligt** rum · många **soliga** dagar'])) +
      grow('boj', block(`${head('Gör ordet i rutan till ett adjektiv på -ig eller -lig. Böj det rätt.')}${list.map(([s, b, k], i) => row(num(i + 1) + gap(s, 'b' + i, k, IW - 150, { gw: 124, size: 18 }) + K.tile(b), 8)).join('')}`, GR)) +
      zone('gomt', block(`${head('Vilket substantiv gömmer sig i adjektivet?')}<div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:6px 16px">${g.map(([a, s], i) => col(txt(`${a} →`, 190, 18) + writeKey('s' + i, s, 190, 42), 0)).join('')}</div>`)) + zone('egen', write('Skriv en egen mening med ett av adjektiven.', 1, { h: 42 }));
    key = list.map(([s, , k], i) => ans(i, s.replace('___', '…'), k)).concat([`Substantiven: ${g.map(([a, s]) => `${a} → ${s}`).join(', ')}.`]); meta = { ord: list.map((x) => x[2]) };
  }
  return { title: 'Adjektiv på -ig och -lig', html, meta, teacher: [
    sagor('Låt eleverna leta efter adjektiv på -ig och -lig i en bok ni läser och skriv upp dem i två listor. Fråga vid varje ord: Vilket ord gömmer sig i början?'),
    { label: 'Tänk på', text: 'Det finns ingen regel som alltid säger om det ska vara -ig eller -lig, och därför är örat till stor hjälp. Ändelsen uttalas ofta bara -i: ”roli”, ”soli”. Tipset är att säga ordet i en längre form: roliga, soliga. Då hörs g. Ibland ändras ordet lite i skarven: fara blir farlig, dimma blir dimmig.' },
    facit(key)] };
}

/* ================================================================ G3-973 Svåra ord */
function ledtrad(lv, rng, ctx) {
  const x = one(B.LEDTRAD, ctx);
  const text = zone('text', story({ title: x.t, paras: x.p, pic: x.nopic ? null : x.pic, picSize: 92, size: 17, lh: 23 }));
  let html, key;
  if (lv === 1) {
    const os = orders(rng, x.w.map(([, r, a, b]) => ({ right: r, wrong: [a, b] })));
    html = text + grow('val', block(`${head('Vad betyder ordet i texten? Kryssa i.')}${x.w.map(([w], i) => row(num(i + 1) + txt(`**${w}**`, 100, 17) + X.optItem('w' + i, os[i].opts, os[i].at, IW - 190, 16), 6)).join('')}`, GR));
    key = x.w.map(([w, r, , , c], i) => ans(i, w, `${r} (ledtråd: ${c})`));
  } else if (lv === 2) {
    const sh = away(rng, x.w), extra = x.w[(vNo(ctx)) % 4][2];
    const mean = sh.map((i) => x.w[i][1]); const at = rng.int(0, 4); mean.splice(at, 0, extra);
    const letter = (i) => LET[mean.indexOf(x.w[i][1])];
    html = text + zone('bet', block(`${head('Vad kan orden betyda? En betydelse blir över.')}<div style="display:grid;grid-template-columns:1fr 1fr;gap:3px 12px">${mean.map((m, i) => row(`<span class="c3-letter" data-dk-box style="width:26px;height:26px">${LET[i]}</span>` + txt(m, 270, 16), 8)).join('')}</div>`)) +
      grow('skriv', block(`${head('Skriv bokstaven och orden i texten som var din ledtråd.')}${x.w.map(([w, , , , c], i) => row(txt(`**${w}**`, 104, 17) + keyBox('l' + i, letter(i), 38) + writeKey('c' + i, c, IW - 160, 40), 9)).join('')}`, GR));
    key = x.w.map(([w, , , , c], i) => ans(i, w, `${letter(i)}; ledtråd: ${c}`)).concat(['Ledtråden får vara kortare eller längre, bara den finns i texten.']);
  } else {
    html = text + grow('skriv', block(`${head('Förklara orden med egna ord. Skriv också din ledtråd.')}${x.w.map(([w, r, , , c], i) => col(txt(`**${w}**`, IW, 17) + row(txt('betyder', 64, 16) + writeKey('b' + i, r, 236, 38) + txt('ledtråd', 60, 16) + writeKey('c' + i, c, IW - 390, 38), 9), 0)).join('')}`, GR)) + zone('egen', write('Välj ett av orden. Skriv en mening om något helt annat med ordet.', 1, { h: 42 }));
    key = x.w.map(([w, r, , , c], i) => ans(i, w, `till exempel ${r}; ledtråd: ${c}`)).concat(['Elevens egen förklaring gäller om den passar i texten.']);
  }
  return { title: 'Svåra ord: texten ger ledtrådar', html, meta: { text: x.t }, teacher: [
    sagor('Läs texten högt en gång utan att förklara orden. Visa sedan hur du själv tänker vid det första ordet: ”Jag läser meningen före och meningen efter. Vad kan ordet betyda här? Jag prövar min gissning i meningen.” Låt eleverna göra likadant i par.'),
    { label: 'Tänk på', text: 'Författaren hjälper ofta läsaren: ordet förklaras i nästa mening, eller så visar det som händer vad ordet betyder. När ledtrådarna inte räcker slår man upp ordet.' }, facit(key)] };
}

/* ================================================================ G3-970 Talesätt */
function tale(lv, rng, ctx) {
  let html, key, list;
  if (lv === 1) {
    list = win(B.TALE, 4, ctx);
    const os = orders(rng, list.map((x) => ({ right: x.m, wrong: [x.lit, x.o] })));
    html = grow('val', pile(list.map((x, i) => block(col(row(num(i + 1) + txt(x.s, IW - 40, 16.5), 8) + `<div style="margin-left:36px">${small(`**${x.u}** betyder att`, IW - 40)}${ticks('t' + i, os[i], IW - 70, 16)}</div>`, 5), { ...GR, gap: 2 }))));
    key = list.map((x, i) => ans(i, x.u, x.m));
  } else if (lv === 2) {
    list = win(B.TALE, 6, ctx);
    const extra = B.TALE.find((x) => !list.includes(x)).m;
    const m = away(rng, list).map((i) => list[i].m); m.splice(rng.int(1, 5), 0, extra);
    const letter = (x) => LET[m.indexOf(x.m)];
    html = zone('bet', block(`${head('Vad betyder talesätten? En betydelse blir över.')}<div style="display:grid;grid-template-columns:1fr 1fr;gap:5px 12px">${m.map((s, i) => row(`<span class="c3-letter" data-dk-box style="width:28px;height:28px">${LET[i]}</span>` + txt(s, 270, 16.5), 8)).join('')}</div>`)) +
      grow('par', block(`${head('Skriv rätt bokstav.')}<div style="display:grid;grid-template-columns:1fr 1fr;gap:6px 12px;flex:1 1 auto;align-content:space-evenly">${list.map((x, i) => row(num(i + 1) + txt(`**${x.u}**`, 212, 17) + keyBox('p' + i, letter(x), 40), 8)).join('')}</div>`, { grow: true })) +
      zone('egen', write('Välj ett talesätt. Skriv vad som har hänt när någon säger så.', 2, { h: 42 }));
    key = list.map((x, i) => ans(i, x.u, `${letter(x)} (${x.m})`));
  } else {
    const pool = B.TALE.filter((x) => !/ko på isen/.test(x.u));
    list = win(pool, 4, ctx); const three = list.slice(0, 3), box = away(rng, list).map((i) => list[i].u);
    html = zone('ord', block(`${head('Talesätt att välja mellan. Ett blir över.')}<div style="display:grid;grid-template-columns:1fr 1fr;gap:6px 10px">${box.map((u) => K.tile(u)).join('')}</div>`)) +
      grow('skriv', block(`${head('Vilket talesätt passar? Skriv det.')}${three.map((x, i) => col(row(num(i + 1) + txt(x.s.split(' – ')[0], IW - 40, 17), 8) + `<div style="margin-left:36px">${writeKey('s' + i, x.u, IW - 36, 40)}</div>`, 1)).join('')}`, GR)) +
      zone('rita', `<div style="display:flex;gap:10px">${[`Rita vad orden säger: ${list[3].u}`, 'Rita vad man egentligen menar'].map((s) => block(`<div style="min-height:38px">${K.wrap(esc(s), (W - 10) / 2 - 32, 15, 19)}</div>${rec(K.drawBox((W - 10) / 2 - 32, 120))}`, { w: (W - 10) / 2 })).join('')}</div>`);
    key = three.map((x, i) => ans(i, x.s.split(' – ')[0], `${x.u} (${x.m})`)).concat([`${list[3].u}: ${list[3].m}.`]);
  }
  return { title: 'Talesätt: vad menar man egentligen?', html, meta: { talesatt: list.map((x) => x.u) }, teacher: [
    sagor('Spela upp ett talesätt som en pantomim: först precis som orden säger, sedan som man menar det. Låt klassen gissa. Fråga hemma: Vilka talesätt använder ni, på svenska eller på andra språk?'),
    { label: 'Tänk på', text: 'Ett talesätt går inte att förstå ord för ord. Den som lär sig svenska behöver få höra dem i ett sammanhang. Många språk säger samma sak med andra bilder, och det är roligt att jämföra.' }, facit(key)] };
}

/* ================================================================ G3-672 Huvudtanken */
function huvud(lv, rng, ctx) {
  const x = one(B.HUVUD, ctx);
  const text = paras(x.t, x.st.map((s) => s.s), { size: lv === 1 ? 16 : 16.5, lh: lv === 1 ? 21 : 22, pic: x.nopic ? null : x.pic });
  let html, key;
  if (lv === 1) {
    const os = orders(rng, x.st.map((s) => ({ right: s.h, wrong: [s.d, s.f] })));
    html = text + grow('val', block(`${head('Vad handlar stycket mest om? Kryssa i huvudtanken.')}${x.st.map((s, i) => row(num(i + 1) + ticks('h' + i, os[i], IW - 76, 16), 8, 'align-items:flex-start')).join('')}`, GR));
    key = x.st.map((s, i) => ans(i, 'Stycke ' + (i + 1), s.h)).concat(['De andra meningarna är en detalj ur stycket eller stämmer inte med texten.']);
  } else if (lv === 2) {
    const r = away(rng, x.st).map((i) => x.st[i].r); r.splice(rng.int(0, 3), 0, x.extra);
    const letter = (s) => LET[r.indexOf(s.r)];
    html = text + zone('rub', block(`${head('Rubriker. En blir över.')}<div style="display:grid;grid-template-columns:1fr 1fr;gap:4px 12px">${r.map((s, i) => row(`<span class="c3-letter" data-dk-box style="width:28px;height:28px">${LET[i]}</span>` + txt(s, 270, 17), 8)).join('')}</div>`)) +
      grow('skriv', block(`${head('Vilken rubrik passar? Skriv bokstaven och en detalj ur stycket.')}${x.st.map((s, i) => row(num(i + 1) + keyBox('r' + i, letter(s), 40) + txt('Detalj:', 58, 16) + writeKey('d' + i, s.b.join(' / '), IW - 160, 42), 9)).join('')}`, GR));
    key = x.st.map((s, i) => ans(i, 'Stycke ' + (i + 1), `${letter(s)} ${s.r}; detalj, till exempel: ${s.b.join(', ')}`));
  } else {
    html = text + grow('skriv', block(`${head('Skriv huvudtanken i varje stycke med en mening.')}${x.st.map((s, i) => row(num(i + 1) + writeKey('h' + i, s.h, IW - 36, 44), 8)).join('')}`, GR)) + zone('hela', block(`${head('Vad handlar hela texten om? Skriv en mening.')}${writeKey('hela', x.hela, IW, 44)}`));
    key = x.st.map((s, i) => ans(i, 'Stycke ' + (i + 1), s.h)).concat([`Hela texten: ${x.hela}`, 'Det är förslag. Elevens mening är bra om den passar till hela stycket och inte bara till en detalj.']);
  }
  return { title: 'Huvudtanken i ett stycke', html, meta: { text: x.t }, teacher: [
    sagor('Läs ett stycke i taget. Fråga: Om du bara får säga en enda sak om stycket, vad säger du då? Pröva svaret: Handlar alla meningar i stycket om det? Då är det huvudtanken.'),
    { label: 'Tänk på', text: 'En detalj är sann men handlar bara om en liten del av stycket. En huvudtanke rymmer alla detaljer.' }, facit(key)] };
}

/* ================================================================ G3-501 Orsak och verkan */
function orsak(lv, rng, ctx) {
  const x = one(B.ORSAK, ctx), v = vNo(ctx);
  const text = zone('text', story({ title: x.t, paras: x.p, pic: x.nopic ? null : x.pic, picSize: 96, size: 17, lh: 23 }));
  let html, key;
  if (lv === 1) {
    const os = orders(rng, x.q.map(([, r, ...w]) => ({ right: r, wrong: w })));
    html = zone('regel', rule('**Orsaken** är varför något händer. **Verkan** är det som händer.')) + text + grow('val', block(x.q.map(([q], i) => ask(i + 1, 'q' + i, q, os[i])).join(''), GR));
    key = x.q.map(([q, r], i) => ans(i, q, r));
  } else if (lv === 2) {
    const hid = [0, 1, 2].map((i) => (i + v) % 2); // 0: the cause is given, 1: the effect is given
    const cw = (IW - 40) / 2;
    const cell = (s) => `<div class="sg-cell" data-dk-box style="width:${cw}px;min-height:62px;padding:6px 10px;display:flex;align-items:center">${K.wrap(esc(s), cw - 26, 16.5, 21)}</div>`;
    html = text + grow('tab', block(`${head('Skriv det som saknas. Leta i texten.')}<div style="display:flex;gap:40px">${['Orsak: varför?', 'Verkan: vad händer?'].map((s) => `<div class="s1-colhead" data-dk-box style="width:${cw}px;font-size:16px;line-height:20px">${s}</div>`).join('')}</div>${x.par.map(([o, w], i) => { const e = (k, s) => `<div style="width:${cw}px">${writeKey(k + i, s, cw, 40, 2)}</div>`; return row((hid[i] ? e('o', o) : cell(o)) + ARROW + (hid[i] ? cell(w) : e('w', w)), 5); }).join('')}`, GR)) + zone('egen', block(`${head('Skriv en mening om texten med orsak och verkan.')}${field('Eftersom', 42)}`));
    key = x.par.map(([o, w], i) => ans(i, hid[i] ? w : o, hid[i] ? o : w)).concat([`Till exempel: ${`Eftersom ${x.par[0][0].charAt(0).toLowerCase()}${x.par[0][0].slice(1, -1)} …`}`]);
  } else {
    const s = away(rng, x.kedja);
    html = text + grow('kedja', block(`${head('En orsak leder till nästa. Numrera från 1 till 4.')}${s.map((i) => row(keyBox('k' + i, String(i + 1), 40) + txt(x.kedja[i], IW - 60, 18), 12)).join('')}`, GR)) + zone('skriv', block(`${head('Förklara för någon som inte har läst texten. Använd orden eftersom och därför.')}${rec(lines(3, IW, 42))}`));
    key = [`Ordningen: ${x.kedja.map((k, i) => `${i + 1} ${k}`).join(' ')}`, 'Förklaringen är fri. Orsakerna ska komma i rätt ordning, och både eftersom och därför ska finnas med.'];
  }
  return { title: 'Orsak och verkan i en faktatext', html, meta: { text: x.id }, teacher: [
    sagor('Läs texten högt. Stanna vid ordet därför och fråga: Vad kom före? Vad kom efter? Rita gärna en pil på tavlan från orsaken till verkan.'),
    { label: 'Tänk på', text: 'Ord som visar orsak: eftersom, därför att, för. Ord som visar verkan: därför, så, då. En verkan kan i sin tur bli orsak till nästa sak. Då blir det en kedja.' }, facit(key)] };
}

/* ================================================================ G3-979 Folksaga, fabel eller sägen? */
const SORT = ['folksaga', 'fabel', 'sägen'];
function sagorna(lv, rng, ctx) {
  const v = vNo(ctx) - 1, of = (k, i) => { const p = B.SAGOR.filter((x) => x.k === k); return p[(v + i) % p.length]; };
  const tale1 = (x, i, w = IW - 40) => `${row(num(i + 1) + `<span class="t2-title" data-dk-box style="font-size:19px;line-height:24px">${esc(x.t)}</span>`, 8)}<div class="t2-read" data-dk-box data-t2-line="0" data-sg-para="1" style="width:${w}px;margin-left:36px;font-size:16.5px;line-height:21px">${esc(x.s)}</div>`;
  const RULE = zone('regel', rule(['**Folksaga:** Det var en gång … Magiska saker händer, ofta tre gånger. Slutet är lyckligt.', '**Fabel:** Djur tänker och pratar som människor. Vi kan lära oss något av den.', '**Sägen:** Den berättas som om den har hänt på en riktig plats. Ofta möter någon ett väsen.'], 15.5));
  let html, key, list;
  if (lv === 1) {
    list = rng.shuffle([of(0, 0), of(1, 0), of(2, 0)]);
    html = RULE + grow('val', pile(list.map((x, i) => block(`${tale1(x, i)}<div style="margin-left:36px">${chips('s' + i, { opts: SORT, at: x.k })}</div>`, { ...GR, gap: 4 })))) + zone('tyck', block(`${head('Vilken text tycker du bäst om? Skriv varför.')}${rec(lines(1, IW, 44))}`));
    key = list.map((x, i) => ans(i, x.t, `${SORT[x.k]}: ${x.b}`));
  } else if (lv === 2) {
    list = rng.shuffle([of((v) % 3, 1), of((v + 1) % 3, 1)]);
    const d = X.unpatterned(rng, [0, 1, 2].flatMap((k) => { const l = B.DRAG.filter((y) => y[1] === k); return k === v % 3 ? l.slice(0, 2) : [l[v % l.length]]; }), (y) => y[1] === 2);
    html = zone('drag', table(SORT, d.map((y) => ({ text: y[0], key: y[1] })), { colW: 82, size: 16, rowH: 38, id: 'd' })) + grow('val', pile(list.map((x, i) => block(`${tale1(x, i)}<div style="margin-left:36px">${chips('s' + i, { opts: SORT, at: x.k })}<div style="margin-top:4px">${row(txt('Det ser jag på', 118, 16) + writeKey('b' + i, x.b, IW - 164, 42), 8)}</div></div>`, { ...GR, gap: 4 }))));
    key = d.map((y, i) => ans(i, y[0], SORT[y[1]])).concat(list.map((x, i) => `Text ${i + 1}: ${SORT[x.k]}. ${x.b}. Ett tecken räcker.`));
  } else {
    const x = of(2, 0); list = [x];
    html = zone('las', block(`${head('Läs sägnen och svara.')}${tale1(x, 0)}<div style="margin-left:36px">${row(txt('Vad visar att det är en sägen och inte en saga?', IW - 40, 16.5))}${writeKey('b', x.b, IW - 36, 42)}</div>`, { gap: 4 })) +
      zone('plan', block(`${head('Hitta på en sägen om en stor sten där du bor. Planera först.')}${field('Var ligger stenen?', 40, 140)}${field('Vem har lagt den där?', 40, 160)}${field('Varför?', 40, 66)}`, { gap: 1 })) + grow('skriv', write('Skriv din sägen. Berätta som om den har hänt.', 4, { grow: true, h: 42 }));
    key = [`${x.t}: ${x.b}. Ett tecken räcker.`, 'Den egna sägnen är fri. Den ska ha en bestämd plats, berättas som om den har hänt och förklara varför stenen ligger där. ”Förr sa folk att …” är en bra början.'];
  }
  return { title: 'Folksaga, fabel eller sägen?', html, meta: { sagor: list.map((x) => x.t) }, teacher: [
    sagor('Läs texterna högt. Fråga efter varje text: Var händer det? Vem är med? Hur slutar det? Fråga gärna på biblioteket eller hembygdsgården om det finns en sägen från er egen trakt.'),
    { label: 'Tänk på', text: 'Fabeln om räven är från början Aisopos berättelse om räven och druvorna; i den svenska versionen blev druvorna rönnbär. Sagorna och sägnerna på sidan är nyskrivna efter gamla mönster. Näcken, skogsrået och jättarna hör till den svenska folktron.' }, facit(key)] };
}

/* ================================================================ G3-981 Två böcker av samma författare */
function bocker(lv, rng, ctx) {
  const x = one(B.BOCKER, ctx), cw = (W - 10) / 2;
  const bok = (t, s, c, n) => K.card(`<div style="display:flex;flex-direction:column;gap:3px;border-left:9px solid ${c};padding-left:12px"><span class="l2-small" data-dk-box style="font-size:15px;line-height:18px">${n} · ${esc(x.f)}</span><span class="t2-title" data-dk-box data-t2-texttitle="1" style="font-size:19px;line-height:23px;width:${cw - 56}px;white-space:normal">${esc(t)}</span><div class="t2-read" data-dk-box data-t2-line="0" data-sg-para="1" style="width:${cw - 56}px;font-size:16.5px;line-height:21px">${esc(s)}</div></div>`, cw, 'auto', 'data-t2-text="1"', 'padding:10px 12px;');
  const bo = zone('bocker', `<div style="display:flex;gap:10px;align-items:stretch">${bok(x.a, x.ta, T.teal, 'Bok 1')}${bok(x.b, x.tb, C.codeRed, 'Bok 2')}</div>`);
  const cols = ['bara bok 1', 'bara bok 2', 'båda'];
  const both = x.rows.filter((r) => r[1] === 2).map((r) => r[0]), of = (k) => x.rows.filter((r) => r[1] === k).map((r) => r[0]);
  let html, key;
  if (lv === 1) {
    const list = X.copyOrder(rng, ctx, [...rng.shuffle(x.rows.filter((r) => r[1] === 2)).slice(0, 2), ...x.rows.filter((r) => r[1] !== 2)], (r) => r[1] === 2, lv);
    html = bo + grow('tab', table(cols, list.map((r) => ({ text: r[0], key: r[1] })), { colW: 88, size: 17, rowH: 40 }));
    key = list.map((r, i) => ans(i, r[0], cols[r[1]]));
  } else if (lv === 2) {
    html = bo + grow('jamfor', block(`${head('Vad är lika i båda böckerna? Skriv två saker.')}${[0, 1].map((i) => row(num(i + 1) + writeKey('l' + i, both.join(' / '), IW - 36, 42), 8)).join('')}${head('Vad är olika?')}${row(txt('Bara i bok 1:', 100, 16.5) + writeKey('o1', of(0).join(' / '), IW - 110, 42), 8)}${row(txt('Bara i bok 2:', 100, 16.5) + writeKey('o2', of(1).join(' / '), IW - 110, 42), 8)}`, GR)) +
      zone('tyck', block(`${head('Vilken bok vill du läsa? Skriv varför.')}${field('Jag vill läsa', 42, 96)}${field('för', 42, 30)}`, { gap: 2 }));
    key = [`Lika: ${both.join(' ')}`, `Bara bok 1: ${of(0).join(' ')}`, `Bara bok 2: ${of(1).join(' ')}`, 'Andra riktiga iakttagelser räknas också. Vilken bok eleven väljer är fritt.'];
  } else {
    html = bo + zone('lika', block(`${head(`Vad verkar ${x.f} tycka om att skriva om? Skriv vad du ser i båda böckerna.`)}${writeKey('l', both.join(' / '), IW, 42, 2)}`)) +
      grow('ny', block(`${head('Hitta på den tredje boken av samma författare. Skriv texten till baksidan.')}${field('Titel', 42, 44)}${rec(lines(4, IW, 42))}`, GR));
    key = [`I båda böckerna: ${both.join(' ')}`, 'Den tredje boken är fri. Den ska ha minst en sak gemensamt med de två andra, till exempel samma huvudperson eller samma sorts händelse, och baksidestexten ska inte avslöja slutet.'];
  }
  return { title: 'Två böcker av samma författare', html, meta: { forfattare: x.f }, teacher: [
    sagor('Författaren och böckerna är påhittade. Läs de korta sammanfattningarna tillsammans. Ta sedan med två riktiga böcker av samma författare från biblioteket och gör samma jämförelse med dem.'),
    { label: 'Tänk på', text: 'Leta efter: samma huvudperson, samma sorts händelser, samma sorts humor, samma plats. Den som hittar en författare den tycker om har alltid en bok till att läsa.' }, facit(key)] };
}

/* ================================================================ G3-678 Boksamtal */
const SAM = ['gillar', 'gillar inte', 'undrar', 'mönster'];
function boksamtal(lv, rng, ctx) {
  const x = one(B.SAMTALSBOK, ctx), v = vNo(ctx) - 1;
  const text = zone('text', story({ title: x.t, paras: x.p, size: 16.5, lh: 22, gapP: 4 }));
  let html, key;
  if (lv === 1) {
    const list = X.unpatterned(rng, x.c, (c) => c[1] === 2);
    html = text + grow('sort', col(head('Så här sa några barn om berättelsen. Vad är det de berättar? Kryssa i.') + table(SAM, list.map((c) => ({ text: c[0], key: c[1] })), { colW: 70, size: 16, rowH: 38 }), 5, 'flex:1 1 auto'));
    key = list.map((c, i) => ans(i, c[0], SAM[c[1]]));
  } else if (lv === 2) {
    const g = [x.c.filter((c) => c[1] === 0)[v % 2], x.c.find((c) => c[1] === 1), x.c.filter((c) => c[1] === 2)[v % 2], x.c.find((c) => c[1] === 3)], list = rng.shuffle(g);
    html = text + zone('sort', col(head('Vad berättar barnen? Kryssa i.') + table(SAM, list.map((c) => ({ text: c[0], key: c[1] })), { colW: 70, size: 16, rowH: 36 }), 5)) + grow('egna', block(`${head('Vad säger du själv om berättelsen?')}${field('Jag gillar', 42, 76)}${field('Jag undrar', 42, 82)}`, GR));
    key = list.map((c, i) => ans(i, c[0], SAM[c[1]])).concat(['Egna tankar är fria. De ska handla om berättelsen.']);
  } else {
    html = text + grow('egna', block(`${head('Skriv vad du vill ta upp i boksamtalet.')}${field('Jag gillar', 42, 76)}${field('Jag gillar inte', 42, 104)}${field('Jag undrar', 42, 82)}${field('Det här kommer tillbaka flera gånger:', 42, 300)}`, GR)) + zone('valj', block(`${head('Välj den tanke du helst vill prata om. Vad vill du fråga de andra?')}${rec(lines(1, IW, 42))}`));
    key = [`Egna tankar är fria. Något som kommer tillbaka: ${x.c.find((c) => c[1] === 3)[0]}`, 'En bra fråga till de andra går inte att svara bara ja eller nej på.'];
  }
  return { title: 'Boksamtal', html, meta: { text: x.t }, teacher: [
    sagor('Läs berättelsen högt och låt det vara tyst en stund. Gå sedan laget runt: Vad gillar du? Vad gillar du inte? Vad undrar du över? Lägger du märke till något som kommer tillbaka, ett mönster? Skriv upp allt på tavlan utan att värdera. Välj till sist en fråga som gruppen pratar vidare om.'),
    { label: 'Tänk på', text: 'I ett boksamtal finns det inga fel tankar. Den som säger att den inte gillar något ska få berätta varför. Vänta gärna fem sekunder innan du säger något själv; då kommer fler med.' }, facit(key)] };
}

/* ================================================================ G3-971 Eftersom, men, därför */
const BR = zone('regel', rule(['**eftersom** berättar varför · **men** visar att det inte blev som man trodde', '**Därför** berättar vad det ledde till. Efter därför kommer verbet: Därför **sprang** vi.']));
function bind3(lv, rng, ctx) {
  const v = vNo(ctx) - 1, at = (k, i) => B.BIND3[k][(v * 2 + i) % 5];
  const pick = (o) => X.unpatterned(rng, ['eftersom', 'men', 'darfor'].flatMap((k) => [at(k, o), at(k, o + 1)]), (x) => x[1] === 'men');
  let html, key, list;
  if (lv === 1) {
    list = pick(0); const os = orders(rng, list.map(([, r, ...w]) => ({ right: r, wrong: w })));
    html = BR + grow('val', block(`${head('Vilket ord passar? Ringa in.')}${list.map(([s], i) => row(num(i + 1) + txt(dots(s), 318, 17) + chips('b' + i, os[i], 'gap:6px'), 6)).join('')}`, GR)) + zone('egen', write('Skriv en egen mening med eftersom.', 1, { h: 44 }));
    key = list.map(([s, r], i) => ans(i, s.replace('___', '…'), r));
  } else if (lv === 2) {
    list = pick(2);
    html = BR + zone('ord', block(row(head('Välj bland orden:') + tiles(['eftersom', 'men', 'därför']), 12))) + grow('skriv', block(`${head('Skriv ordet som passar. Tänk på stor bokstav när meningen börjar.')}${list.map(([s, r], i) => row(num(i + 1) + gap(s, 'g' + i, r, IW - 40, { gw: 100, size: 18 }), 8)).join('')}`, GR));
    key = list.map(([s, r], i) => ans(i, s.replace('___', '…'), r));
  } else {
    const two = win(B.TVAE, 3, ctx); list = two.map((x) => [x[0]]);
    html = BR + grow('tva', block(`${head('Bind ihop meningarna på två sätt.')}${two.map(([a, b, e, d], i) => col(row(num(i + 1) + txt(`${a} ${b}`, IW - 40, 18), 8) + `<div style="margin-left:36px;display:flex;flex-direction:column;gap:1px">${row(txt('eftersom:', 76, 16) + writeKey('e' + i, e, IW - 120, 40), 6)}${row(txt('Därför:', 76, 16) + writeKey('d' + i, d, IW - 120, 40), 6)}</div>`, 1)).join('')}`, GR)) + zone('egen', write('Skriv en egen mening med men.', 1, { h: 42 }));
    key = two.map((x, i) => `${i + 1}. ${x[2]} / ${x[3]}`).concat(['Det går också att börja med Eftersom: Eftersom det regnade stannade vi inne.']);
  }
  return { title: 'Eftersom, men, därför', html, meta: { nr: v + 1 }, teacher: [
    sagor('Skriv två korta meningar på tavlan, till exempel: Det blåser. Vi flyger drake. Låt eleverna binda ihop dem muntligt med vart och ett av orden. Vad händer med betydelsen?'),
    { label: 'Tänk på', text: 'Efter därför kommer verbet före den som gör något: Därför stannade vi, inte ”Därför vi stannade”. Efter eftersom och men är ordningen den vanliga. Eftersom behöver oftast inget komma framför sig; före men mellan två hela meningar är komma bra.' }, facit(key)] };
}

/* ================================================================ G3-837 Ett slut som knyter ihop */
function slut(lv, rng, ctx) {
  const x = one(B.SLUT, ctx);
  const text = zone('text', story({ title: x.t, paras: x.p, size: 17, lh: 23, gapP: 4 }));
  let html, key;
  const ok = x.e.find((e) => e[1] === 0)[0];
  if (lv === 1) {
    const o = orders(rng, [{ right: ok, wrong: x.e.filter((e) => e[1]).map((e) => e[0]) }])[0];
    html = zone('regel', rule('Ett bra slut svarar på frågan: **Hur gick det med problemet?**')) + text + zone('val', block(`${head('Vilket slut knyter ihop berättelsen? Kryssa i en ruta.')}${ticks('slut', o, IW - 40, 16.5)}`)) + grow('rita', block(`${head('Rita slutet.')}${P.drawGrow(90)}`, { grow: true }));
    key = [`Kryss: ${ok}`, `${x.hint} Bara det här slutet berättar hur det gick.`];
  } else if (lv === 2) {
    const list = rng.shuffle(x.e).map(([s, k]) => [s.replace(/ Slut\.$/, ''), k]); // «Slut.» would give the row away
    html = text + grow('sort', col(head('Fyra slut. Vad gör varje slut? Kryssa i.') + table(B.SLUTSORT, list.map((e) => ({ text: e[0], key: e[1] })), { colW: 78, size: 16, rowH: 46 }), 5, 'flex:1 1 auto')) + zone('varfor', block(`${head('Vad var problemet i berättelsen? Hur löstes det i det bästa slutet?')}${rec(lines(2, IW, 42))}`));
    key = list.map((e, i) => ans(i, e[0], B.SLUTSORT[e[1]])).concat([x.hint]);
  } else {
    html = text + zone('plan', block(`${head('Berättelsen saknar slut. Planera först.')}${field('Problemet är', 40, 100)}${field('Det löser sig när', 40, 132)}`, { gap: 1 })) + grow('skriv', write('Skriv ett slut som knyter ihop berättelsen.', 4, { grow: true, h: 42 })) + zone('koll', block(checks(['Slutet berättar hur det gick med problemet.', 'Slutet har med något från början av berättelsen.', 'Läsaren får veta hur personen känner sig.'])));
    key = [x.hint, `Till exempel: ${ok}`, 'Alla slut som löser problemet är bra. ”Allt var en dröm” knyter inte ihop berättelsen, för då får problemet inget svar.'];
  }
  return { title: 'Ett slut som knyter ihop berättelsen', html, meta: { text: x.id }, teacher: [
    sagor('Läs berättelsen fram till där den slutar. Låt eleverna gissa i par hur det går. Jämför gissningarna: Vilka löser problemet?'),
    { label: 'Tänk på', text: 'Början och slutet hör ihop. Ett enkelt knep är att låta något från början komma tillbaka i den sista meningen: skon, nyckeln, regnet.' }, facit(key)] };
}

/* ================================================================ G3-976 Lyssna */
function lyssna(lv, rng, ctx) {
  const x = one(B.LYSSNA, ctx), v = vNo(ctx);
  const top = zone('titel', K.card(`<div style="display:flex;flex-direction:column;gap:4px"><span class="t2-title" data-dk-box data-t2-texttitle="1" style="font-size:24px;line-height:30px">${esc(x.t)}</span>${K.wrap('Din lärare läser en text två gånger. Första gången lyssnar du bara. Andra gången arbetar du med uppgifterna.', x.nopic ? IW : IW - 120, 16.5, 22)}</div>${x.nopic ? '' : P.picture(x.pic, 92)}`, W, 'auto', '', 'display:flex;align-items:center;justify-content:space-between;padding:10px 14px;'));
  const list = X.unpatterned(rng, x.nyckel.map((w) => [w, 0]).concat(x.andra.map((w) => [w, 1])), (y) => y[1] === 0);
  const cols = ['viktigt', 'inte så viktigt'];
  let html, key;
  const o = orders(rng, [{ right: x.bud, wrong: x.fel }])[0];
  if (lv === 1) {
    html = top + grow('ord', col(head('Orden handlar om texten. Vilka är viktiga för det texten vill säga?') + table(cols, list.map((y) => ({ text: y[0], key: y[1] })), { colW: 100, size: 18, rowH: 42 }), 6, 'flex:1 1 auto')) + zone('bud', block(`${head('Vad vill texten säga? Kryssa i en ruta.')}${ticks('bud', o, IW - 40, 17)}`));
    key = list.map((y, i) => ans(i, y[0], cols[y[1]])).concat([`Kryss: ${x.bud}`]);
  } else if (lv === 2) {
    html = top + zone('fraga', block(`${head('Lyssna efter svaren och skriv dem.')}${x.q.map(([q, a], i) => col(row(num(i + 1) + txt(q, IW - 40, 17.5), 8) + `<div style="margin-left:36px">${writeKey('q' + i, a, IW - 36, 44)}</div>`, 1)).join('')}`)) + grow('nyckel', block(`${head('Skriv tre nyckelord. De ska hjälpa dig att minnas texten.')}${[0, 1, 2].map((i) => row(num(i + 1) + rec(K.writeRow(IW - 36, 44)), 8)).join('')}`, GR)) + zone('bud', block(`${head('Vad vill texten säga? Kryssa i en ruta.')}${ticks('bud', o, IW - 40, 17)}`));
    key = x.q.map(([q, a], i) => ans(i, q, a)).concat([`Nyckelord, till exempel: ${x.nyckel.join(', ')}.`, `Kryss: ${x.bud}`]);
  } else {
    html = top + grow('ant', block(`${head('Anteckna medan du lyssnar. Skriv bara enstaka ord.')}<div style="display:grid;grid-template-columns:1fr 1fr;gap:4px 18px;flex:1 1 auto;align-content:space-evenly">${Array.from({ length: 6 }, (_, i) => row(num(i + 1) + rec(K.writeRow((IW - 18) / 2 - 38, 44)), 8)).join('')}</div>`, { grow: true })) + zone('bud', block(`${head('Vad vill texten säga? Skriv en mening.')}${writeKey('bud', x.bud, IW, 44)}`)) + zone('ater', block(`${head('Berätta texten för någon som inte hörde den. Skriv två meningar till.')}${rec(lines(2, IW, 44))}`)) + zone('koll', block(checks(['Jag tittade på den som läste.', 'Jag skrev bara det viktigaste.', 'Jag kan berätta med hjälp av mina ord.'])));
    key = [`Bra stödord: ${x.nyckel.join(', ')}.`, `Det texten vill säga: ${x.bud}`];
  }
  return { title: 'Lyssna och hör det viktigaste', html, meta: { text: x.id }, teacher: [
    sagor('Läs texten högt i lugn takt, ungefär en minut. Läs den två gånger. Eleverna ska inte se texten.'),
    { label: 'Texten som du läser', text: x.read.join('\n') }, facit(key)] };
}

/* ================================================================ G3-689 En kort pjäs */
function pjas3(lv, rng, ctx) {
  const x = one(B.PJAS3, ctx), rw = 100, fs = 16, lh = 20.5;
  const regi = (s) => esc(s).replace(/^\(([^)]+)\)/, '<i class="sg-regi">($1)</i>');
  const script = zone('pjas', K.card(`<div style="display:flex;flex-direction:column;gap:2px"><span class="t2-title" data-dk-box data-t2-texttitle="1" style="font-size:21px;line-height:26px">${esc(x.t)}</span><span class="t2-read sg-regi" data-dk-box data-t2-line="1" style="font-size:16px;line-height:20px;width:${IW}px">${esc(x.at)}</span>` +
    x.l.map(([r, l]) => `<div style="display:flex;align-items:baseline;gap:8px" data-sg-line="${esc(r)}"><span class="t2-word sg-role" data-dk-box style="width:${rw}px;font-size:16px;line-height:${lh}px">${esc(r)}</span><div class="t2-read" data-dk-box data-t2-line="1" data-sg-para="1" style="width:${IW - rw - 8}px;font-size:${fs}px;line-height:${lh}px">${regi(l)}</div></div>`).join('') + '</div>', W, 'auto', 'data-t2-text="1"', 'padding:8px 14px;'));
  let html, key;
  if (lv === 1) {
    const os = orders(rng, x.q.map(([, r, ...w]) => ({ right: r, wrong: w })));
    html = script + grow('fragor', block(x.q.map(([q], i) => row(num(i + 1) + txt(q, 230, 16.5) + ticks('q' + i, os[i], IW - 320, 15.5), 8)).join(''), GR));
    key = x.q.map(([q, r], i) => ans(i, q, r));
  } else if (lv === 2) {
    html = script + zone('fragor', block(`${head('Leta i pjäsen och skriv svaret.')}${x.q.map(([q, r], i) => row(num(i + 1) + txt(q, 262, 16.5) + writeKey('q' + i, r, IW - 312, 40), 8)).join('')}`, { gap: 2 })) + grow('rost', block(`${head('Vilken roll vill du spela? Hur ska rösten låta?')}${field('Jag vill spela', 40, 102)}${field('Rösten ska låta', 40, 114)}`, { grow: true, even: true, gap: 2 }));
    key = x.q.map(([q, r], i) => ans(i, q, r)).concat(['Rollen är fri. Rösten kan vara till exempel hes, pipig, sömnig, barsk eller glad.']);
  } else {
    html = script + grow('mer', block(`${head('Pjäsen fortsätter nästa dag. Skriv tre repliker till. Skriv inom parentes hur de sägs.')}${[x.ny[0], x.ny[1], x.ny[0]].map((r) => field(r + ' (', 42, 92)).join('')}`, { grow: true, even: true, gap: 2 }));
    key = ['Replikerna är fria. De ska passa rollen och det som redan har hänt.', `Anvisningar i pjäsen: ${[...new Set(x.l.map(([, l]) => (l.match(/^\(([^)]+)\)/) || [])[1]).filter(Boolean))].join(', ')}.`];
  }
  return { title: 'Vi läser och spelar en kort pjäs', html, meta: { pjas: x.id }, teacher: [
    sagor(`Sex roller: ${x.r.join(', ')}. Läs pjäsen för klassen först. Dela sedan in klassen i grupper om sex. Varje grupp läser den två gånger och byter roller emellan. Den tredje gången spelar gruppen upp pjäsen. Det räcker med en rekvisita per roll.`),
    { label: 'Orden om teater', text: 'Replik: det en roll säger. Scenanvisning: orden inom parentes, som berättar hur repliken sägs eller vad rollen gör. De läses inte högt. Namnet till vänster läses inte heller.' }, facit(key)] };
}

/* ================================================================ G3-816 Meddelanden på nätet */
function medd(lv, rng, ctx) {
  const list = win(B.MEDD, lv === 1 ? 4 : lv === 2 ? 3 : 2, ctx);
  const bub = (m) => `<span class="t2-word" data-dk-box style="display:inline-block;background:${T.tealSoft};border:2px solid ${T.teal};border-radius:16px 16px 16px 4px;padding:6px 14px;font-size:18px;line-height:22px">${esc(m)}</span>`;
  const top = (x, i) => row(num(i + 1) + bub(x.m) + `<span class="l2-small" data-dk-box style="font-size:15px;line-height:19px">${esc(x.till)}</span>`, 8);
  let html, key;
  if (lv === 1) {
    const os = orders(rng, list.map((x) => ({ right: x.ny, wrong: [x.sur] })));
    html = zone('regel', rule('På skärmen syns inte ansiktet, och rösten hörs inte. Därför kan ett kort meddelande låta argt fast det inte är det.')) + grow('val', pile(list.map((x, i) => block(`${top(x, i)}<div style="margin-left:36px">${small(`Så menades det: ${x.bra}`, IW - 40)}${ticks('m' + i, os[i], IW - 76, 16.5)}</div>`, { ...GR, gap: 4 })))) + zone('egen', write('Skriv ett vänligt meddelande till någon i klassen.', 1, { h: 44 }));
    key = list.map((x, i) => ans(i, x.m, x.ny));
  } else if (lv === 2) {
    html = grow('skriv', pile(list.map((x, i) => { const f = (vNo(ctx) + i) % 2, o = orders(rng, [{ right: x.fel, wrong: [x.bra] }])[0]; return block(`${top(x, i)}<div style="margin-left:36px">${small('Hur kan det uppfattas fel? Kryssa i.', IW - 40)}${ticks('m' + i, f ? { opts: [x.fel, x.bra], at: 0 } : { opts: [x.bra, x.fel], at: 1 }, IW - 76, 16.5)}${txt('Skriv det så att ingen blir ledsen:', IW - 40, 16)}${rec(K.writeRow(IW - 36, 42))}</div>`, { ...GR, gap: 3 }); }))) + zone('egen', write('Vad kan du göra om du inte vet hur ett meddelande är menat?', 1, { h: 44 }));
    key = list.map((x, i) => ans(i, x.m, `${x.fel} Tydligare, till exempel: ${x.ny}`)).concat(['Fråga den som skrev: Hur menar du?']);
  } else {
    html = grow('skriv', pile(list.map((x, i) => block(`${top(x, i)}<div style="margin-left:36px">${row(txt('Så kan det vara menat:', 186, 16) + writeKey('b' + i, x.bra, IW - 230, 40), 8)}${row(txt('Så kan det uppfattas:', 186, 16) + writeKey('f' + i, x.fel, IW - 230, 40), 8)}${row(txt('Tydligare och vänligare:', 186, 16) + rec(K.writeRow(IW - 230, 40)), 8)}</div>`, { gap: 3, ...GR })))) +
      zone('rad', block(`${head('Någon i klassen har fått ett elakt meddelande. Vad kan du göra? Skriv.')}${rec(lines(2, IW, 42))}${txt('Berätta för en vuxen du litar på. Du kan också ringa **Bris** gratis: **116 111**.', IW, 16)}`)) + zone('koll', block(`${head('Innan jag skickar')}${checks(['Jag har läst meddelandet en gång till.', 'Jag skulle säga samma sak om personen stod framför mig.', 'Jag har frågat innan jag skickar en bild på någon.'])}`));
    key = list.map((x, i) => ans(i, x.m, `menat: ${x.bra} Uppfattat: ${x.fel} Tydligare, till exempel: ${x.ny}`)).concat(['Elakt meddelande: svara inte elakt tillbaka, var en kompis, spara meddelandet och berätta för en vuxen.']);
  }
  return { title: 'Meddelanden på nätet', html, meta: { meddelanden: list.map((x) => x.m) }, teacher: [
    sagor('Läs varje meddelande högt två gånger: en gång med glad röst och en gång med sur röst. Vad är skillnaden? På skärmen är båda likadana. Använd aldrig meddelanden som eleverna själva har skrivit.'),
    { label: 'Tänk på', text: 'Den som har fått ett elakt meddelande ska berätta för en vuxen den litar på: hemma, i skolan eller på fritids. Spara meddelandet. Barn kan också ringa Bris gratis på 116 111 eller skriva i chatten på bris.se.' }, facit(key)] };
}

/* ================================================================ G3-001 Sin, hans eller hennes? */
const SR = zone('regel', rule(['Äger **den som gör något** själv saken? Skriv **sin**: Ada klappar **sin** katt.', 'Är saken någon annans? Skriv **hans** eller **hennes**: Nils klappar **hennes** katt.']));
function sinhans(lv, rng, ctx) {
  let html, key, meta;
  if (lv === 1) {
    const list = win(B.SIN, 6, ctx), os = orders(rng, list.map(([, , r, w]) => ({ right: r, wrong: [w] })));
    html = SR + grow('val', block(`${head('Vem äger saken? Ringa in rätt ord.')}${list.map(([a, b], i) => row(num(i + 1) + txt(`${a} ${dots(b)}`, 400, 18) + `<div style="margin-left:auto">${chips('s' + i, os[i], 'gap:10px')}</div>`, 8, `width:${IW}px`)).join('')}`, GR));
    key = list.map(([a, b, r], i) => ans(i, `${a} ${b.replace('___', '…')}`, r)); meta = { ord: list.map((x) => x[0]) };
  } else if (lv === 2) {
    const list = win(B.SIN, 8, ctx, 6);
    html = SR + grow('skriv', block(`${head('Skriv sin, hans eller hennes.')}${list.map(([a, b, r], i) => row(num(i + 1) + gap(`${a} ${b}`, 's' + i, r, IW - 40, { gw: 84, size: 17, gh: 36, lh: 38 }), 8)).join('')}`, GR));
    key = list.map(([a, b, r], i) => ans(i, `${a} ${b.replace('___', '…')}`, r)); meta = { ord: list.map((x) => x[1]) };
  } else {
    const list = win(B.SITT, 6, ctx), f = win(B.SINFEL, 3, ctx);
    html = zone('regel', rule(['en katt → **sin** katt · ett rum → **sitt** rum · flera skor → **sina** skor', '**Sin** kan inte stå ihop med den som gör något: Nils och **hans** syster sjunger.'])) +
      grow('skriv', block(`${head('Var och en äger sin egen sak. Skriv sin, sitt eller sina.')}<div style="display:grid;grid-template-columns:1fr 1fr;gap:4px 12px;flex:1 1 auto;align-content:space-evenly">${list.map(([s, r], i) => row(num(i + 1) + gap(s, 's' + i, r, 282, { gw: 66, size: 16.5, gh: 36, lh: 38 }), 6)).join('')}</div>`, { grow: true })) +
      zone('ratta', block(`${head('Ett ord är fel i varje mening. Skriv meningen rätt.')}${f.map(([a, b], i) => col(row(num(i + 1) + txt(a, IW - 40, 17.5), 8) + `<div style="margin-left:36px">${writeKey('f' + i, b, IW - 36, 42)}</div>`, 1)).join('')}`));
    key = list.map(([s, r], i) => ans(i, s.replace('___', '…'), r)).concat(f.map(([a, b]) => `${a} → ${b}`)); meta = { ord: list.map((x) => x[0]) };
  }
  return { title: 'Sin, hans eller hennes?', html, meta, teacher: [
    sagor('Spela upp det först: Leo håller i sin penna, sedan tar Moa Leos penna. ”Leo skriver med sin penna. Moa skriver med hans penna.” Fråga vid varje mening: Vem gör något? Vem äger saken? Är det samma person?'),
    { label: 'Tänk på', text: 'Många språk har bara ett ord här, och därför är sin och hans svårt för den som lär sig svenska. Den första meningen berättar alltid vem som äger saken. Utan den kan båda orden vara möjliga: ”Omar går ut med sin hund” och ”Omar går ut med hennes hund” betyder olika saker. I stället för hans och hennes kan det också stå hens eller deras i andra texter.' }, facit(key)] };
}

/* ================================================================ G3-002 De eller dem? */
const DR = (x) => zone('regel', rule(['Pröva med **vi** och **oss**. Passar **vi**? Skriv **de**. Passar **oss**? Skriv **dem**.', x]));
const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
function dedem(lv, rng, ctx) {
  const prov = (s, d) => (d ? 'oss' : s.startsWith('___') ? 'Vi' : 'vi'), ord = (s, d) => (d ? 'dem' : s.startsWith('___') ? 'De' : 'de');
  let html, key, meta;
  if (lv < 3) {
    const n = lv === 1 ? 3 : 4;
    const list = X.unpatterned(rng, win(B.DE, n, ctx, lv === 1 ? 0 : 5).map((s) => [s, 0]).concat(win(B.DEM, n, ctx, lv === 1 ? 0 : 5).map((s) => [s, 1])), (x) => x[1] === 1);
    if (lv === 1) {
      html = DR('**Vi** spelar kort. → **De** spelar kort. · Hon ritar **oss**. → Hon ritar **dem**.') + grow('val', block(`${head('Läs meningen med provordet. Ringa sedan in de eller dem.')}${list.map(([s, d], i) => row(num(i + 1) + txt(dots(s), 270, 18) + `<span class="l2-small" data-dk-box style="font-size:16px;line-height:20px">provord: <b>${prov(s, d)}</b></span><div style="margin-left:auto">${chips('d' + i, { opts: s.startsWith('___') ? ['De', 'Dem'] : ['de', 'dem'], at: d }, 'gap:10px')}</div>`, 8, `width:${IW}px`)).join('')}`, GR));
    } else {
      html = DR('**Vi** spelar kort. → **De** spelar kort. · Hon ritar **oss**. → Hon ritar **dem**.') + grow('skriv', block(`<div style="display:flex;justify-content:space-between;width:${IW}px">${head('Skriv de eller dem i meningen.')}${`<div class="s1-colhead" data-dk-box style="width:110px;font-size:16px;line-height:20px">provord</div>`}</div>${list.map(([s, d], i) => row(num(i + 1) + gap(s, 'd' + i, ord(s, d), IW - 170, { gw: 80, size: 18, gh: 38, lh: 40 }) + writeKey('p' + i, prov(s, d), 110, 38), 8, `width:${IW}px;justify-content:space-between`)).join('')}`, GR));
    }
    key = list.map(([s, d], i) => ans(i, s.replace('___', '…'), `${ord(s, d)} (${prov(s, d).toLowerCase()})`)); meta = { ord: list.map((x) => x[0]) };
  } else {
    const x = one(B.DEBER, ctx), d = win(B.DOM, 3, ctx); let k = 0;
    const body = x.s.map((s) => { const n = s.split('___').length - 1; const keys = x.key.slice(k, k + n); const parts = s.split('___'); const h = parts.map((p, i) => esc(p) + (i < n ? `<span class="t3-gap" data-c3-item="g${k + i}" data-c3-key="${esc(keys[i])}">${K.writeRow(64, 34)}</span>` : '')).join(''); k += n; return h; }).join(' ');
    html = DR('Hör ordet ihop med ett substantiv? Skriv **de**: **de** röda skorna, **de** tre kusinerna.') + grow('text', K.card(`<div style="display:flex;flex-direction:column;justify-content:center;gap:14px;flex:1"><span class="t2-title" data-dk-box data-t2-texttitle="1" style="font-size:21px;line-height:26px">${esc(x.t)}</span><div class="t2-read" data-dk-box data-t2-line="0" data-sg-gapline="1" style="width:${IW}px;font-size:19px;line-height:46px">${body}</div></div>`, W, 'auto', 'data-t2-text="1"', 'display:flex;padding:8px 14px;flex:1 1 auto;')) +
      zone('dom', block(`${head('Så låter det när vi pratar. Skriv meningen med de eller dem.')}${d.map(([a, b], i) => row(num(i + 1) + txt(a, 236, 16.5) + writeKey('m' + i, b, IW - 288, 42), 8)).join('')}`));
    key = [`Luckorna i ordning: ${x.key.join(', ')}.`].concat(d.map(([a, b]) => `${a} → ${b}`)); meta = { text: x.t, ord: d.map((y) => y[0]) };
  }
  return { title: 'De eller dem?', html, meta, teacher: [
    sagor('Öva muntligt först. Säg en mening med dom och låt klassen svara med vi eller oss: ”Dom cyklar.” – ”Vi cyklar.” ”Jag ser dom.” – ”Jag ser oss.” Ibland låter meningen lite tokig med provordet, men den visar ändå rätt.'),
    { label: 'Tänk på', text: 'När vi talar säger de flesta dom i båda fallen. Därför hjälper det inte att lyssna; provordet behövs. I vardagliga texter kan man få se dom, men i skolan skriver vi de och dem. Uttryck som ”de som” och ”dem som” är svåra även för vuxna och finns inte med här.' }, facit(key)] };
}

/* ================================================================ G3-003 Tankekarta */
function mapBox(mid, branches, H) {
  const bw = 292, bh = (b) => 40 + Math.round(b.rows * 42), pos = [[0, 0], [IW - bw, 0], [0, 1], [IW - bw, 1]];
  if (branches.length === 3) pos[2] = [(IW - bw) / 2, 1];
  const midY = branches.length === 3 ? bh(branches[0]) + 30 : H / 2, cx = IW / 2;
  let l = '', c = '';
  branches.forEach((b, i) => { const x = pos[i][0], y = pos[i][1] ? H - bh(b) : 0; const tx = x + bw / 2, ty = pos[i][1] ? y : y + bh(b); l += `<line x1="${cx}" y1="${midY}" x2="${tx}" y2="${ty}" stroke="${T.teal}" stroke-width="4" stroke-linecap="round"/>`;
    c += `<div data-dk-box data-sg-branch="${i}" style="position:absolute;left:${x}px;top:${y}px;width:${bw}px;height:${bh(b)}px;box-sizing:border-box;border:2px solid ${T.teal};border-radius:12px;background:#FFFFFF;padding:4px 10px">${b.html}</div>`; });
  return `<div style="position:relative;width:${IW}px;height:${H}px;flex-shrink:0" data-sg-map="${branches.length}"><svg width="${IW}" height="${H}" style="position:absolute;left:0;top:0">${l}</svg>${c}<div data-dk-box style="position:absolute;left:${cx - 85}px;top:${midY - 24}px;width:170px;height:48px;box-sizing:border-box;border-radius:24px;border:3px solid ${T.ink};background:${T.cream};display:flex;align-items:center;justify-content:center">${mid}</div></div>`;
}
function karta(lv, rng, ctx) {
  const x = one(B.KARTA, ctx), v = vNo(ctx);
  const mid = (s) => `<span class="t2-title" data-dk-box style="font-size:20px;line-height:24px">${esc(s)}</span>`;
  const name = (s) => `<span class="t2-word" data-dk-box style="font-size:18px;line-height:26px;display:block;text-align:center">${esc(s)}</span>`;
  let html, key;
  if (lv < 3) {
    const text = zone('text', story({ title: x.t, paras: x.p, pic: x.nopic ? null : x.pic, picSize: 96, size: 17, lh: 22 }));
    const g = lv === 1 ? x.g.slice(0, 3) : x.g, given = [v % 4, (v + 2) % 4];
    const br = g.map((b, i) => ({ rows: 2, html: name(b[0]) + b.slice(1).map((w, j) => (lv === 2 && given.includes(i) && j === 0) ? `<div style="height:42px;display:flex;align-items:flex-end;justify-content:center">${`<span class="t2-read" data-dk-box data-sg-given="1" style="font-size:18px;line-height:30px">${esc(w)}</span>`}</div>` : writeKey(`k${i}${j}`, w, 268, 40)).join('') }));
    const H = lv === 1 ? 324 : 306;
    html = text + (lv === 1 ? zone('ord', block(`${head('Stödord att sätta på rätt gren:')}${tiles(rng.shuffle(g.flatMap((b) => b.slice(1))))}`)) : '') + grow('karta', block(mapBox(mid(x.t), br, H), GR)) + (lv === 1 ? '' : zone('beratta', block(`${head('Vik bort texten. Berätta med hjälp av kartan. Vad glömde du?')}${rec(lines(1, IW, 42))}`)));
    key = g.map((b) => `${b[0]}: ${b.slice(1).join(', ')}`).concat([lv === 1 ? 'Ordningen på grenen spelar ingen roll.' : 'Andra stödord ur texten går också bra om de hör till grenen.']);
  } else {
    const e = one([['ett djur', 'en växt', 'ett land', 'en uppfinning'], ['ett yrke', 'en årstid', 'en sport', 'ett djur'], ['en stad', 'ett instrument', 'en planet', 'en uppfinning'], ['ett husdjur', 'en högtid', 'ett yrke', 'ett land'], ['en årstid', 'en maträtt', 'en sport', 'ett instrument']], ctx);
    const br = [0, 1, 2, 3].map(() => ({ rows: 3.5, html: rec(`<div style="display:flex;flex-direction:column;gap:2px">${K.fieldRow('Rubrik:', 268, 40, 64)}${[0, 1, 2].map(() => K.writeRow(268, 42)).join('')}</div>`) }));
    html = zone('amne', block(`${row(head('Välj ett ämne som klassen arbetar med, till exempel:') + '', 8)}${tiles(e)}`)) + grow('karta', block(mapBox(rec(K.writeRow(140, 36)), br, 440), GR)) + zone('koll', block(checks(['Varje gren har en rubrik.', 'Jag har skrivit stödord, inte hela meningar.', 'Jag kan berätta utan att läsa innantill.'])));
    key = ['Vad som räknas: varje gren har en rubrik som passar till ämnet, det finns minst tre stödord på varje gren, och eleven kan berätta med hjälp av kartan.'];
  }
  return { title: 'Tankekarta: samla, sortera och minnas', html, meta: { text: lv < 3 ? x.id : 'eget ämne ' + ((v - 1) % 5 + 1) }, teacher: [
    sagor(lv < 3 ? 'Läs texten högt. Gör den första grenen tillsammans på tavlan. När kartan är klar viker eleverna undan texten och berättar för en kompis med hjälp av stödorden.' : 'Börja med ämnet i mitten. Låt eleverna först säga allt de vet högt, sedan sortera under rubriker. Den som kör fast får titta i en faktabok.'),
    { label: 'Tänk på', text: 'Ett stödord är ett eller två ord som räcker för att minnas resten. Hela meningar på kartan gör att man läser innantill i stället för att berätta.' }, facit(key)] };
}

/* ================================================================ G3-004 Dela in i stycken */
function stycken(lv, rng, ctx) {
  const box = (title, inner) => zone('text', K.card(`<span class="t2-title" data-dk-box data-t2-texttitle="1" style="font-size:22px;line-height:27px;display:block">${esc(title)}</span><div class="t2-read" data-dk-box data-t2-line="0" data-sg-para="1" style="width:${IW}px;font-size:18px;line-height:${lv === 1 ? 32 : 28}px">${inner}</div>`, W, 'auto', 'data-t2-text="1"', 'padding:8px 14px;'));
  const nr = (s) => s.map((z, i) => `<span class="sg-nr"><span class="t3-num">${i + 1}</span>${esc(z.split(' ')[0])}</span>${esc(z.slice(z.split(' ')[0].length))}`).join(' ');
  const RU = zone('regel', rule(['Ett **stycke** handlar om en sak. När texten börjar handla om något nytt börjar du ett nytt stycke.', 'Mellan två stycken är det en tom rad.']));
  let html, key, x;
  if (lv === 1) {
    x = one(B.TVA, ctx); const at = x.marks.indexOf(x.cut), o = orders(rng, [{ right: x.r[0], wrong: [x.r[1]] }, { right: x.r[1], wrong: [x.r[0]] }]);
    const body = x.s.map((z, i) => (x.marks.includes(i) ? `<b class="sg-mark" style="border:2px solid ${C.codeRed};border-radius:6px;padding:0 6px;margin:0 3px">${LET[x.marks.indexOf(i)]}</b> ` : '') + esc(z)).join(' ');
    html = RU + box(x.t, body) + zone('var', block(row(head('Var börjar det nya stycket?', 18) + chips('var', { opts: x.marks.map((_, i) => LET[i]), at }, 'gap:16px'), 20))) +
      zone('rub', block(`${head('Vilken rubrik passar? Ringa in.')}${['Första stycket:', 'Andra stycket:'].map((s, i) => row(txt(s, 130, 17) + chips('r' + i, o[i], 'gap:12px'), 8)).join('')}`, { gap: 10 })) + grow('skriv', write('Skriv en mening till som passar i det andra stycket.', 2, { grow: true, h: 46 }));
    key = [`Nytt stycke vid ${LET[at]}: ”${x.s[x.cut]}”`, `Första stycket: ${x.r[0]}. Andra stycket: ${x.r[1]}.`];
  } else if (lv === 2) {
    x = one(B.TRE, ctx); const o = away(rng, x.r);
    html = RU + box(x.t, nr(x.s)) + zone('var', block(`${head('Texten ska ha tre stycken. Vid vilka meningar börjar det nya?')}${row(txt('Stycke 2 börjar vid mening', 224, 17) + keyBox('a', String(x.cut[0] + 1), 42) + txt('Stycke 3 börjar vid mening', 224, 17) + keyBox('b', String(x.cut[1] + 1), 42), 12)}`)) +
      zone('rub', block(`${head('Vilket stycke hör rubriken till? Skriv 1, 2 eller 3.')}${row(o.map((i) => row(keyBox('r' + i, String(i + 1), 40) + `<span class="t2-word" data-dk-box style="font-size:18px">${esc(x.r[i])}</span>`, 8)).join(''), 26)}`)) + grow('skriv', write('Skriv en mening till som passar i det sista stycket.', 2, { grow: true, h: 44 }));
    key = [`Stycke 2 börjar vid mening ${x.cut[0] + 1}, stycke 3 vid mening ${x.cut[1] + 1}.`, `Rubrikerna: ${x.r.map((r, i) => `${i + 1} ${r}`).join(', ')}.`];
  } else {
    x = one(B.FELPLATS, ctx);
    html = box(x.t, nr(x.s)) + zone('var', block(`${head(`Texten har två stycken: först ${x.r[0]}, sedan ${x.r[1]}.`)}${row(txt('Det andra stycket börjar vid mening', 290, 17) + keyBox('a', String(x.cut + 1), 42), 12)}${row(txt('En mening har hamnat i fel stycke. Det är mening', 410, 17) + keyBox('b', String(x.fel + 1), 42), 12)}`)) +
      grow('skriv', block(`${head('Skriv en egen text med två stycken. Mellan dem är det en tom rad.')}${field('Första stycket:', 40, 114)}${rec(lines(2, IW, 40))}<div style="height:14px"></div>${field('Andra stycket:', 40, 114)}${rec(lines(2, IW, 40))}`, { grow: true, even: true, gap: 2 })) + zone('koll', block(checks(['Varje stycke handlar om en sak.', 'Alla meningar står i rätt stycke.', 'Det är en tom rad mellan styckena.'])));
    key = [`Det andra stycket börjar vid mening ${x.cut + 1}.`, `Mening ${x.fel + 1} hör hemma i det första stycket.`, 'Den egna texten är fri. Den ska byta ämne en gång, och där ska det nya stycket börja.'];
  }
  return { title: 'Dela in texten i stycken', html, meta: { text: x.t }, teacher: [
    sagor('Läs texten högt utan paus. Fråga: När började texten handla om något annat? Låt eleverna räcka upp handen just då när du läser en gång till. Där börjar det nya stycket.'),
    { label: 'Tänk på', text: lv === 3 ? 'Samma sak går att göra med elevens eget utkast: sätt en pil där något nytt börjar, stryk det som hör hemma någon annanstans och skriv rent med en tom rad emellan. I böcker visas nytt stycke ofta med indrag i stället för blankrad.' : 'Rubriken är ett bra prov: passar den till alla meningar i stycket? Om en mening inte passar hör den kanske hemma i ett annat stycke. I böcker visas nytt stycke ofta med indrag i stället för blankrad.' }, facit(key)] };
}

/* ================================================================ G3-005 Samtala i grupp */
function samtal(lv, rng, ctx) {
  const am = one(B.AMNEN, ctx), COL = ['fråga', 'kommentera', 'säga vad jag tycker'];
  const of = (k, n) => win(B.FRASER.filter((f) => f[1] === k && (!f[2] || f[2] === lv)), n, ctx);
  let html, key, list = [];
  if (lv < 3) {
    const ks = lv === 1 ? [0, 1] : [0, 1, 2];
    list = X.unpatterned(rng, ks.flatMap((k) => of(k, 3)), (f) => f[1] === 0);
    html = grow('sort', col(head('Vad använder du orden till i ett samtal? Kryssa i.') + table(COL.slice(0, ks.length), list.map((f) => ({ text: `”${f[0]}”`, key: f[1] })), { colW: 100, size: lv === 1 ? 18 : 17, rowH: lv === 1 ? 46 : 36 }), 6, 'flex:1 1 auto')) +
      zone('amne', block(lv === 1 ? `${head('Välj en av fraserna. Vad kan kompisen ha sagt precis innan?')}${rec(lines(2, IW, 44))}` : `${head(`Prata i gruppen: ${am[0]}`, 18)}${field('Jag tycker att', 42, 106)}${field('för', 42, 30)}${field('Min fråga till gruppen:', 42, 172)}`, { gap: 3 }));
    key = list.map((f, i) => ans(i, f[0], COL[f[1]]));
  } else {
    html = zone('amne', block(`${head('Välj ett ämne som gruppen ska prata om. Sätt kryss.')}${checks(am, IW, 18)}`)) + grow('forb', block(`${head('Förbered dig. Skriv stödord eller hela meningar.')}${field('Jag tycker att', 42, 106)}${field('Ett skäl är att', 42, 106)}${field('Ett annat skäl är att', 42, 152)}${field('Jag har själv varit med om', 42, 200)}${field('Min fråga till gruppen:', 42, 172)}`, GR)) +
      zone('koll', block(`${head('Efter samtalet: vad gjorde du?')}${checks(['Jag sa vad jag tycker och varför.', 'Jag ställde en fråga till någon.', 'Jag kommenterade något som någon annan sa.', 'Jag lät andra prata färdigt.'])}`));
    key = ['Åsikter har inget facit. Vad som räknas: eleven säger vad hen tycker med minst ett skäl, ställer en fråga, kommenterar någon annans tanke och berättar om något eget så att de andra förstår.'];
  }
  return { title: 'Samtala i grupp', html, meta: { amne: am[0], ...(list.length ? { fraser: list.map((f) => f[0]) } : {}) }, teacher: [
    sagor('Dela in klassen i grupper om fyra. Lägg fyra pennor mitt på bordet: den som säger något lägger sin penna framför sig, och alla ska ha sagt något innan någon tar ordet igen. Gå runt och lyssna efter fraserna.'),
    { label: 'Tänk på', text: 'Att säga ”Jag håller inte med, för …” är att vara en bra samtalskamrat. Öva på att vara oense om tanken utan att klaga på personen. Den som är tyst kan få börja med en fråga.' }, facit(key)] };
}

module.exports = { iglig, ledtrad, tale, huvud, orsak, sagorna, bocker, boksamtal, bind3, slut, lyssna, pjas3, medd, sinhans, dedem, karta, stycken, samtal };
