/**
 * _sv-lit-k-modes-b.js: the Swedish pages of batch sv-lit-k, part B: signs, writing, conversation, facts, steps, media, books,
 * counting stories, and the eight new types K-081 to K-088. Built like part A.
 */
'use strict';
/** make(bank, kit): another language makes its own pages with its own bank (and its own kit, where the words differ) */
const make = (B, K) => {
const { ART, W, T, esc, pic, img, cell, num, label, small, word, svgBox, line, rowsZone, dot, box, places, take, tries, deal, spots, sorted, pairRng, fresh, makeRng, noOf, deranged, queue, pairOf, signsFor, leadSign, signSay, notInOrder, nth, orders, optCell, withRight, rows, leadPic, table, draw, drawRow, NUMW, numOpts, numSign, face, list, SO, LAS, FACIT, page } = K;
const M = {};
const pw = (p) => ({ w: p[0], pic: p[1] });
const apart = (pics) => (x, out) => { const mine = pics(x); return new Set(mine).size === mine.length && !out.some((o) => pics(o).some((p) => mine.includes(p))); };
const read3 = (a) => a.map((s, j) => `${NUMW[j]}: ”${s}”`).join(' ');

/* ================================================================ K-905 Skyltar */
const BINS = new Set(['papper', 'atervinning']); // the ice cream paper could go into either
M.skyltar = (lv, rng, ctx) => {
  const n = lv === 1 ? 4 : lv === 2 ? 5 : 3, k = lv === 1 ? 2 : lv === 2 ? 3 : 4, tag = 'skylt' + lv, pos = spots(n, k, ctx, tag), { p, half } = pairOf(ctx), exit = B.SIGNS.find((x) => x.id === 'utgang'), asked = deal(B.SIGNS.filter((x) => lv === 1 || x !== exit), lv === 2 ? 4 : n, ctx, tag), say = [], key = [], count = {};
  // the way out when the alarm rings: always asked for on one of the first two sheets of level 2 and 3
  if (lv === 2) asked.push(half === p % 2 ? exit : B.SIGNS.find((x) => x !== exit && ![0, 1].some((h) => deal(B.SIGNS.filter((q) => q !== exit), 4, { variant: 2 * p + h + 1 }, tag).includes(x))));
  if (lv === 3 && half === p % 2) asked[p % 3] = exit;
  const L = asked.map((s, i) => {
    const o = rng.shuffle(B.SIGNS.filter((x) => x !== s && !(BINS.has(x.id) && BINS.has(s.id)))).sort((a, b) => (count[a.id] || 0) - (count[b.id] || 0)).slice(0, k - 1); o.concat([s]).forEach((x) => { count[x.id] = (count[x.id] || 0) + 1; });
    say.push(`${s.need} ${s.q}`); key.push(s.w);
    const sg = (x) => ({ w: x.w, html: (px) => ART.sign(x.id, px) });
    return { opts: withRight(sg(s), rng.shuffle(o).map(sg), pos[i]) };
  });
  const html = rows(L, { k, avail: lv === 3 ? 420 : 690, picMax: lv === 1 ? 134 : 112 }) + (lv === 3 ? drawRow(['Vår egen skylt till klassrummet', 'Här ska skylten sitta'], 255) : '');
  return page('Skyltar och symboler omkring oss', html, { key }, [
    { label: SO, text: 'Läs vad som händer. Barnen ringar in skylten de behöver och berättar hur de såg det: färgen, formen, bilden. Ta sedan en skyltpromenad i skolan och runt gården: Hur många av skyltarna hittar ni? Håll ihop gruppen nära trafiken.' + (lv === 3 ? ' Nederst gör barnet en egen skylt utan ord. Kan kompisarna förstå den?' : '') },
    { label: LAS, text: list(say), aloud: true }, { label: FACIT, text: list(key), small: true }]);
};

/* ================================================================ K-879 Jag skriver på mitt sätt */
const nameCard = (occ) => cell(`<div style="display:flex;align-items:center;gap:10px;width:100%">${label('Till')}${line(250, 40)}</div><div class="vk-draw" data-dk-box data-vk-draw="1" style="width:100%;flex:1 1 auto;min-height:130px"></div>${line(590, 44)}${line(590, 44)}<div style="display:flex;align-items:center;gap:10px;width:100%">${label('Från')}${line(250, 40)}</div>`, `width:${W}px;flex:1 1 auto;flex-direction:column;gap:8px;padding:12px 20px;background:#FFF6DA`, 'data-svk-card="1"', 'vk-cell');
const listPaper = (occ, n, w) => cell(label(occ.head) + Array.from({ length: n }, (_, i) => `<div style="display:flex;align-items:flex-end;gap:10px;width:100%">${num(i + 1)}${line((w || W) - 100, 46)}</div>`).join(''), `${w ? `flex:0 0 ${w}px` : `width:${W}px;flex:1 1 auto`};flex-direction:column;justify-content:space-evenly;gap:4px;padding:10px 20px;background:#FFFDF4;border-color:#E6D8B8`, 'data-svk-list="1"', 'vk-cell');
M.skriva = (lv, rng, ctx) => {
  // copy after copy another occasion
  const occ = B.OCCASIONS[(noOf(ctx) + lv) % B.OCCASIONS.length], one = nth(occ.list, { variant: 1 + Math.floor(noOf(ctx) / 4) }), ideas = [one].concat(rng.shuffle(occ.list.filter((x) => x !== one)).slice(0, 4)), strip = `<div style="display:flex;flex-direction:column;gap:5px;flex-shrink:0">${small('Idéer')}<div class="vk-row" style="width:${W}px;height:100px">${ideas.map((x) => cell(pic(x[1], 82), 'flex:1 1 0;padding:4px', 'data-vk-look="1"')).join('')}</div></div>`;
  const about = `<div class="vk-row" style="width:${W}px;height:92px;flex-shrink:0">${cell(label(occ.card) + ideas.slice(0, 3).map((x) => pic(x[1], 74)).join(''), `flex:1 1 0;justify-content:space-evenly;padding:4px 14px;background:${T.tealSoft};border-color:${T.tealSoft}`, 'data-vk-look="1"', 'vk-cell')}</div>`;
  const html = lv === 1 ? about + nameCard(occ) : lv === 2 ? strip + listPaper(occ, 5) : strip + `<div class="vk-row" style="width:${W}px;flex:1 1 auto;min-height:540px">${listPaper(occ, 5, 300)}${cell(`${label(occ.card)}<div style="display:flex;align-items:center;gap:8px;width:100%">${label('Till')}${line(260, 40)}</div><div class="vk-draw" data-dk-box data-vk-draw="1" style="width:100%;flex:1 1 auto;min-height:150px"></div>${line(320, 44)}${line(320, 44)}${line(320, 44)}<div style="display:flex;align-items:center;gap:8px;width:100%">${label('Från')}${line(250, 40)}</div>`, 'flex:1 1 0;flex-direction:column;gap:8px;padding:12px 14px;background:#FFF6DA', 'data-svk-card="1"', 'vk-cell')}</div>`;
  const how = lv === 1 ? `Prata först: Varför skriver man ett kort? Tänk er att ni ska bjuda in någon till ${occ.w}. Barnet väljer vem kortet ska till, ritar och skriver på sitt sätt. Läs exemplet högt: ”${occ.note}”`
    : lv === 2 ? `Prata först: Varför skriver man en lista? (För att komma ihåg.) Nu ska ni planera ${occ.plan || occ.w}. Barnet skriver eller ritar en sak på varje rad. Bilderna överst är idéer; egna idéer är minst lika bra. Alla fem raderna behöver inte fyllas.`
      : `Nu planerar ni ${occ.plan || occ.w}. Till vänster skriver barnet en lista över vad som behövs, en sak på varje rad. Till höger bjuder det in någon med ett kort: ”${occ.note}” Jämför: Vem ska läsa listan? Vem ska läsa kortet?`;
  return page(lv === 1 ? 'Jag skriver ett kort' : lv === 2 ? 'Jag skriver en lista' : 'En lista och ett kort', html, { occ: occ.id + (lv > 1 ? ':' + ideas.map((x) => x[0]).sort().join('') : ''), open: 1 }, [
    { label: SO, text: how }, { label: 'Alla sätt att skriva räknas', text: 'Lekskrift, bokstäver, hela ord och bilder är lika mycket värda. Be barnet läsa upp sin text för dig. Rätta inte. Skriv gärna, om barnet vill, orden med vanlig skrift på baksidan medan barnet berättar.' }, { label: FACIT, text: 'Här finns inget facit. Se efter: ' + (lv === 2 ? 'Kan barnet berätta vad som står på listan? Behövs sakerna?' : 'Vet barnet vem texten är till? Kan det berätta vad som står?'), small: true }]);
};

/* ================================================================ K-906 En sak, många språk */
M.sprak = (lv, rng, ctx) => {
  const n = lv === 1 ? 4 : lv === 2 ? 6 : 4, items = deal(B.MANYLANG.map(pw), lv === 3 ? 3 : n, ctx, 'sprak' + lv);
  const card = (x, lines) => cell(word(x.w) + pic(x.pic, lv === 2 ? 92 : 112) + lines, 'flex-direction:column;justify-content:space-evenly;gap:6px;padding:10px 12px', `data-vk-look="1" data-svk-langcard="1"`);
  const l1 = `<div style="display:flex;flex-direction:column;gap:2px;width:100%;align-items:center">${small('På mitt språk')}${line(280, 46)}</div>`;
  let html;
  if (lv < 3) html = `<div style="display:grid;grid-template-columns:1fr 1fr;grid-auto-rows:1fr;gap:12px;width:${W}px;flex:1 1 auto;min-height:680px">${items.map((x) => card(x, l1)).join('')}</div>`;
  else html = `<div style="display:grid;grid-template-columns:${W}px;grid-auto-rows:1fr;gap:12px;flex:1 1 auto;min-height:690px">${items.map((x) => cell(`<div style="display:flex;flex-direction:column;align-items:center;gap:6px;width:150px;flex-shrink:0">${word(x.w)}${pic(x.pic, 96)}</div><div style="display:flex;flex-direction:column;gap:2px">${small('På mitt språk')}${line(430, 44)}${small('På en kompis språk')}${line(430, 44)}</div>`, 'gap:20px;padding:8px 14px', 'data-vk-look="1" data-svk-langcard="1"')).join('')}${cell(`<div class="vk-draw" data-dk-box data-vk-draw="1" style="width:150px;height:130px;flex-shrink:0">${small('Min sak', 'position:absolute;left:10px;top:6px')}</div><div style="display:flex;flex-direction:column;gap:2px">${small('På svenska')}${line(430, 40)}${small('På mitt språk')}${line(430, 40)}</div>`, 'gap:20px;padding:8px 14px', '')}</div>`;
  return page('En sak, många språk', html, { key: items.map((x) => x.w), open: 1 }, [
    { label: SO, text: 'Säg det svenska ordet tillsammans. Fråga: ”Vad heter det hemma hos dig?” Skriv barnets ord på raden, så som det låter om ni inte vet hur det stavas. Barn som bara talar svenska kan skriva ordet på ett språk som en kompis lär dem.' + (lv === 3 ? ' Nederst ritar barnet en egen sak och skriver, eller får hjälp att skriva, ordet på svenska och på sitt språk.' : '') },
    { label: 'Ta hem sidan', text: 'Låt gärna sidan följa med hem en kväll. En vårdnadshavare eller ett syskon skriver ordet med familjens egen skrift. Säg till barnet att lyssna noga, för i morgon är det barnet som är lärare.' },
    { label: 'I klassen', text: 'Säg god morgon på ett nytt språk varje dag. Hur många språk finns i vår klass? Lyssna: Vilka ord låter nästan likadant på två språk? Vilket ord är längst? Inget barn ska tvingas säga ett ord inför gruppen.' }, { label: FACIT, text: 'Här finns inget facit: alla språk är rätt.', small: true }]);
};

/* ================================================================ K-721 Vad är rättvist? */
M.rattvist = (lv, rng, ctx) => {
  const EQ = ['gunga', 'frukt', 'ko', 'kritor', 'stada'], tag = 'ratt' + lv, { p, half } = pairOf(ctx), first = (h) => deal(EQ.concat('pall'), 3, { variant: 2 * p + h + 1 }, 'ratt1');
  // level 1: the same for everyone; level 2: one row where somebody needs more; level 3: fair is not the same for everyone, and the faces give nothing away
  const kinds = lv === 1 ? first(half) : lv === 2 ? pairRng(ctx, tag).shuffle(first(1 - half).filter((x) => x !== 'pall').slice(0, 2).concat(['vaska', 'plats'][(p + half) % 2])) : deal(['pall2', 'pussel', 'vaska', 'plats'], 2, ctx, tag), n = kinds.length, pos = spots(n, 2, ctx, tag), say = [], key = [], after = [], v0 = noOf(ctx) % 8;
  const fr = { n: 3 + Math.floor(rng.next() * 2), c: rng.pick(['#D9534F', '#6BB36B', '#F39C40']) }; if (fr.n === 4) fr.n = 4;
  const mood = ['sad', 'calm', 'even'][lv - 1];
  const L = kinds.map((kd, i) => { const F = B.FAIR[kd], sc = (ok) => ({ w: kd + (ok ? '-rattvist' : '-inte'), html: (w, h) => ART.fair(kd, ok, w, h, v0 + i * 2, mood, fr) }); say.push(`${F.ask} Vilken bild är rättvis?`); after.push(F.talk); key.push(`${pos[i] ? 'bilden till höger' : 'bilden till vänster'}: ${F.ok}. (Den andra bilden: ${F.no}.)`); return { opts: withRight(sc(true), [sc(false)], pos[i]) }; });
  const html = rows(L, { k: 2, avail: lv === 3 ? 400 : 690, wide: true }) + (lv === 3 ? draw('Så gör vi det rättvist hos oss', 275) : '');
  return page('Vad är rättvist? Vi tänker och pratar', html, { key: kinds.map((x, i) => x + pos[i]), look: 'v' + v0 + fr.n + fr.c }, [
    { label: SO, text: 'Titta på de två bilderna i raden. Låt barnen berätta vad som händer innan de väljer. De ringar in bilden som är rättvis och säger varför.' + (lv === 3 ? ' Nederst ritar barnet något som ni kan göra i klassen för att det ska bli rättvist.' : '') },
    { label: 'Att veta', text: 'Rättvist är inte alltid att alla får precis lika. Ibland behöver någon en pall för att nå, eller lite mer tid. Barnen får tycka olika; lyssna på skälen. Ta inte upp verkliga bråk med namn i gruppen.' },
    { label: LAS, text: list(say), aloud: true }, { label: 'Efteråt, när barnen har valt', text: list(after), aloud: true }, { label: FACIT, text: list(key), small: true }]);
};

/* ================================================================ K-929 Fråga vidare */
M.fraga = (lv, rng, ctx) => {
  const n = lv === 2 ? 5 : 4, k = lv === 1 ? 2 : 3, tag = 'fraga' + lv, pos = spots(n, k, ctx, tag), asked = deal(B.TALK, n, ctx, tag), off = rng.shuffle(B.OFFTOPIC.slice()), next = (t) => { const j = off.findIndex((x) => !(t.not || []).includes(x)), x = off.splice(j, 1)[0]; off.push(x); return x; }, say = [], key = [];
  const L = asked.map((t, i) => {
    const q = (lv === 3 ? rng.shuffle([t.known, next(t)]) : Array.from({ length: k - 1 }, () => next(t))); q.splice(pos[i], 0, lv === 3 ? t.fit3 : t.fit);
    say.push(`”${lv === 3 ? t.more : t.says}” ${read3(q)}`); key.push(`Nummer ${pos[i] + 1}: ”${lv === 3 ? t.fit3 : t.fit}”` + (lv === 3 ? ` (”${t.known}” har kompisen redan svarat på.)` : ''));
    return { lead: leadPic(t.pic), opts: numOpts(k, pos[i]) };
  });
  const html = rows(L, { k, leadW: 150, avail: lv === 3 ? 480 : 690 }) + (lv === 3 ? draw('Det här vill jag berätta om', 195) : '');
  return page('Fråga vidare: vilken fråga passar?', html, { key: asked.map((t) => t.fit), at: pos.join('') }, [
    { label: SO, text: `Bilden visar vad kompisen berättar om. Läs vad kompisen säger och sedan frågorna med sin siffra. Barnen ringar in siffran för frågan som ${lv === 3 ? 'handlar om samma sak och som kompisen inte redan har svarat på' : 'handlar om samma sak'}. Prova sedan i par: den ena berättar, den andra lyssnar och ställer en fråga.` + (lv === 3 ? ' Nederst ritar barnet något det vill berätta om. Kompisen frågar vidare.' : '') },
    { label: LAS, text: list(say), aloud: true, small: lv > 1 }, { label: FACIT, text: list(key), small: true }]);
};

/* ================================================================ K-932 Vem kan hjälpa mig? */
M.hjalp = (lv, rng, ctx) => {
  const say = [], key = [];
  if (lv === 3) {
    const n = 5, pos = spots(n, 3, ctx, 'hjalp3'), asked = deal(B.ASK, n, ctx, 'hjalp3');
    const L = asked.map((x, i) => { const s = rng.shuffle(x.wrong.slice()); s.splice(pos[i], 0, x.right); say.push(`${x.sit} ${read3(s)}`); key.push(`Nummer ${pos[i] + 1}: ”${x.right}”`); return { lead: leadPic(x.pic), opts: numOpts(3, pos[i]) }; });
    return page('Be om hjälp: säg vad du behöver', rows(L, { k: 3, leadW: 150, avail: 690 }), { key: asked.map((x) => x.pic), at: pos.join('') }, [
      { label: SO, text: 'Läs vad som har hänt och de tre meningarna. Barnen ringar in siffran för den mening som gör att en vuxen förstår vad de behöver. Spela sedan upp det två och två: den ena ber om hjälp, den andra hjälper.' }, { label: LAS, text: list(say), aloud: true }, { label: FACIT, text: list(key) + '\nDe andra meningarna berättar inte vad som behövs.', small: true }]);
  }
  const tag = 'hjalp' + lv, who = pairRng(ctx, tag).shuffle(lv === 1 ? B.HELPERS.slice(0, 3) : B.HELPERS.slice()), cols = who.map((h) => ({ id: h.id, w: h.w.replace(' i matsalen', ''), html: (px) => img(h.pic, px) })), n = lv === 1 ? 5 : 6;
  const L = sorted(who.map((h) => h.lines), n, ctx, tag).map(({ c, x }) => { say.push(x[0]); key.push(who[c].w); return { right: c, w: who[c].id, lead: leadPic(x[1]) }; });
  return page('Vem kan hjälpa mig?', table(cols, L, { leadW: 96, avail: 690, headH: 124, colPx: 78 }), { key }, [
    { label: 'Berätta först', text: 'De här vuxna arbetar på vår skola (säg gärna vad de heter hos er):\n' + who.map((h) => `${h.w[0].toUpperCase() + h.w.slice(1)} ${h.job}.`).join('\n') }, { label: SO, text: 'Bilden först i raden visar vad det handlar om. Läs vad som har hänt. Barnen färglägger ringen under den som har just det som sitt arbete. Säg också: Du kan alltid gå till din lärare först, så hjälper läraren dig vidare.' },
    { label: 'Säkerhet', text: 'Säg till barnen: Om du har ont eller har gjort dig illa säger du genast till den vuxen som är närmast. Skolsköterskan är inte i skolan varje dag. Ring 112 om ett barn som har blivit stucket får svårt att andas eller blir mycket trött.' },
    { label: LAS, text: list(say), aloud: true }, { label: FACIT, text: list(key), small: true }]);
};

/* ================================================================ K-945 Faktaboken */
M.fakta = (lv, rng, ctx) => tries(() => {
  const nA = lv === 3 ? 2 : 1, nQ = lv === 3 ? 2 : 3, k = lv === 1 ? 2 : 3, used = new Set(), animals = deal(B.FACTS, nA, ctx, 'fakta' + lv), pos = spots(nA * nQ, k, ctx, 'fakta' + lv), say = [], key = [], txt = [];
  let html = '', r = 0;
  animals.forEach((a) => used.add(a.pic));
  animals.forEach((a) => {
    /* levels 1 and 2 ask three questions about one animal: the next copy about the same animal asks others, or in another order */
    const picsOf = (q) => (q.nums ? [] : [q.right[1], ...q.wrong.map((w) => w[1])]);
    const plan = lv === 3 ? null : K.fresh(`fakta|${lv}|${a.id}`, K.pairOf(ctx).p, (i, t) => { const o = K.makeRng(`svk|fakta|${lv}|${a.id}|${i}|${t}`).shuffle(a.qs.slice()).slice(0, nQ), all = o.flatMap(picsOf); return new Set(all).size === all.length && !all.includes(a.pic) ? o : null; }, (o) => [o.map((q) => q.q).join()]);
    const qs = (plan || rng.shuffle(a.qs.slice())).filter((q) => q.nums || !used.has(q.right[1])).slice(0, nQ); if (qs.length < nQ) throw new Error('clash');
    qs.forEach((q) => { if (q.right) used.add(q.right[1]); });
    const first = r;
    const L = qs.map((q) => {
      const at = pos[r++]; say.push(q.q); key.push(`${q.a} (${a.w})`);
      if (q.nums) { const pickN = (test, n) => rng.shuffle(q.nums[1].filter(test)).slice(0, n), all = pickN((x) => x < q.nums[0], at).concat(pickN((x) => x > q.nums[0], k - 1 - at), [q.nums[0]]).sort((x, y) => x - y); return { opts: all.map((x) => ({ w: String(x), right: x === q.nums[0], html: (px) => numSign(x, Math.min(px, 74)) })) }; }
      return { opts: withRight(pw(q.right), take(q.wrong.map(pw), k - 1, rng, used), at) };
    });
    txt.push(a.text);
    const hh = nA === 2 ? 76 : 120;
    html += `<div style="display:flex;flex-direction:column;gap:10px;width:${W}px;flex:1 1 auto"><div class="vk-row" data-svk-animal="${a.id}" style="width:${W}px;height:${hh}px;flex-shrink:0">${cell(img(a.pic, hh - 12), `width:${hh + 14}px;flex-shrink:0;padding:4px`, 'data-vk-look="1"')}${cell(word(a.w), `flex:1 1 0;background:${T.tealSoft};border-color:${T.tealSoft};justify-content:flex-start;padding-left:18px`, '', 'vk-cell')}</div>${rows(L, { k, avail: nA === 2 ? 248 : 555, picMax: nA === 2 ? 100 : 140, first })}</div>`;
  });
  return page('Vad får vi veta av faktaboken?', html, { key, who: animals.map((a) => a.id) }, [
    { label: 'Läs texten högt, två gånger', text: txt.join('\n\n'), aloud: true }, { label: SO, text: 'En faktabok berättar om något på riktigt. Fråga först: Vad vet ni redan? Läs texten. Läs sedan frågorna. Barnen ringar in svaret som stod i texten och säger det med egna ord. Fråga: ”Hur vet vi det?” (Vi hörde det i texten.) Låna gärna en faktabok om djuret i biblioteket.' },
    { label: LAS, text: list(say), aloud: true }, { label: FACIT, text: list(key), small: true }]);
});

/* ================================================================ K-947 Steg för steg */
M.stegforsteg = (lv, rng, ctx) => {
  const two = deal(B.HOWTO, lv === 3 ? 2 : 3, ctx, 'steg947' + lv), drop = { krasse: [0, 1, 2], saft: [0, 1, 3], macka: [0, 1, 2], sno: [1, 2, 3], band: [0, 2, 3], katt: [0, 1, 2] }, has = (...x) => two.some((h) => x.includes(h.id));
  const turns = queue(deranged(lv === 1 ? 3 : 4), ctx, 'steg947' + lv);
  const L = [], say = [], key = [];
  two.forEach((h, r0) => {
    const st = lv === 1 ? drop[h.id].map((i) => h.steps[i]) : h.steps, txt = lv === 1 && h.id === 'sno' ? [['Lägg en mindre snöboll på en stor.', 'sno2'], ['Lägg den minsta bollen högst upp.', 'sno3'], ['Sätt dit ögon, näsa, armar och hatt.', 'sno4']] : st, o = turns[r0 % turns.length];
    say.push([`Rad ${r0 + 1}: ${h.w}`, txt.map((s, i) => `${i + 1}. ${s[0]}`)]); key.push(`Rad ${r0 + 1}, ${h.w}: från vänster ${o.map((ix) => ix + 1).join(', ')}`);
    L.push({ need: st.length, opts: o.map((ix) => ({ w: st[ix][1], right: true, order: ix + 1, html: (px) => ART.step(st[ix][1], px) })) });
  });
  const own = lv === 3 ? `<div style="display:flex;flex-direction:column;gap:5px;width:${W}px;flex:1 1 auto">${small('Min egen instruktion')}<div class="vk-row" style="flex:1 1 auto;min-height:215px">${[1, 2, 3].map((x) => `<div class="vk-draw" data-dk-box data-vk-draw="1" style="flex:1 1 0;min-height:215px">${small(String(x), `position:absolute;left:10px;top:6px;font-size:20px;line-height:22px;color:${T.teal}`)}</div>`).join('')}</div></div>` : '';
  const html = rows(L, { k: lv === 1 ? 3 : 4, avail: lv === 3 ? 430 : 690, picMax: lv === 1 ? 184 : 138, under: () => box }) + own;
  return page('Steg för steg: en instruktion med bilder', html, { key: two.map((h) => h.id).sort(), order: key }, [
    { label: SO, text: 'Läs instruktionen till en rad, steg för steg. Bilderna ligger i fel ordning. Barnen skriver 1 i rutan under det första steget, 2 under nästa och så vidare. Gör sedan en av instruktionerna på riktigt.' + (lv === 3 ? ' Nederst ritar barnet en egen instruktion i tre steg, till exempel ”Ta på dig vantarna”, och läser upp den för en kompis, som gör precis som bilderna visar.' : '') },
    { label: 'Läs högt', text: 'x', groups: say, aloud: true, small: true }, { label: 'Säkerhet', text: [has('saft', 'macka', 'krasse') ? 'Fråga vårdnadshavarna om allergier innan ni lagar eller äter något. Tvätta händerna.' : '', has('macka') && lv > 1 ? 'En vuxen skivar gurkan.' : '', has('band') ? 'Pärlor hör inte hemma i munnen.' : ''].filter(Boolean).join(' '), small: true }, { label: FACIT, text: key.join('\n'), small: true }]);
};

/* ================================================================ K-948 Bok, film eller ljudbok? */
const LUR = require('../vk-de-lit2-art.js');
M.medier = (lv, rng, ctx) => {
  const C = { bok: { id: 'bok', w: 'bok', html: (px) => img('classroom/book', px) }, film: { id: 'film', w: 'film', html: (px) => img('sachunterricht/platt-tv', px) }, ljud: { id: 'ljud', w: 'ljudbok', html: (px) => LUR.headphones(px) } };
  const ids = lv === 1 ? ['bok', 'ljud'] : ['bok', 'film', 'ljud'], cols = ids.map((x) => C[x]), n = lv === 1 ? 5 : lv === 2 ? 6 : 3, tag = 'media' + lv, signs = signsFor(n, ctx, tag), say = [], key = [];
  const L = sorted(ids.map((x) => B.MEDIA_SAYS[x]), n, ctx, tag).map(({ c, x }, i) => { say.push(signSay(signs[i], x)); key.push(cols[c].w); return { right: c, w: ids[c], lead: leadSign(signs[i]) }; });
  let html = table(cols, L, { leadW: 84, avail: lv === 3 ? 350 : 690, headH: lv === 3 ? 104 : 120, colPx: lv === 3 ? 62 : 80 });
  if (lv === 3) html += drawRow(['Det här tycker jag bäst om', 'Så här är det när jag läser, tittar eller lyssnar'], 325);
  return page('Bok, film eller ljudbok?', html, { key, says: say.map((x) => x.slice(0, 40)) }, [
    { label: 'Visa först', text: 'Boken har sidor och bilder som står stilla. Filmen har bilder som rör sig och ljud. ' + (lv === 1 ? 'I dag jobbar vi bara med boken och ljudboken. ' : '') + 'Ljudboken har en röst men inga bilder: den hör man, till exempel i hörlurar.' },
    { label: SO, text: 'Säg vilken rad det är, till exempel ”raden med stjärnan”, och läs meningen. Barnen färglägger ringen under det som meningen handlar om.' + (lv === 3 ? ' Nederst ritar de det de tycker bäst om och var de brukar vara då. Jämför: Vad är bra med en bok? Med en film? Med en ljudbok?' : ' Prata sedan: Kan samma saga finnas som bok, som film och som ljudbok? Vad är lika? Vad är olika?') }, { label: LAS, text: list(say), aloud: true }, { label: FACIT, text: list(key), small: true }]);
};

/* ================================================================ K-949 Affischer */
const FACK = '#FFF3C4';
const poster = (p, rowH, leadW) => cell(`<span class="vk-small" data-dk-box style="white-space:normal;text-wrap:balance;text-align:center;font-size:14.5px;line-height:17px;color:${T.ink};font-weight:800;max-width:${leadW - 24}px">${esc(p.title)}</span>` + pic(p.pic, Math.max(52, Math.min(rowH - 64, 92))), `flex:1 1 0;flex-direction:column;justify-content:space-evenly;gap:4px;padding:6px 8px;background:${FACK};border:2.5px solid ${T.ink};border-radius:4px`, 'data-svk-poster="1" data-vk-look="1"', 'vk-cell');
const TAP = new Set(['vattna', 'tvätta händerna']); // the tap gives water for the flowers too
M.affisch = (lv, rng, ctx) => tries(() => {
  const say = [], key = [];
  if (lv === 1) {
    const C = [{ id: 'berattar', w: 'berättar något', html: (px) => LUR.storySign(px) }, { id: 'vill', w: 'vill att vi gör något', html: (px) => LUR.posterSign(px) }], n = 6, signs = signsFor(n, ctx, 'aff1');
    const L = sorted([B.WANTS.berattar, B.WANTS.vill], n, ctx, 'aff1', { first: [0, 0, 1, 0, 1, 1] }).map(({ c, x }, i) => { say.push(signSay(signs[i], x)); key.push(c ? 'affischen: den vill att vi gör något' : 'boken: den berättar något'); return { right: c, w: C[c].id, lead: leadSign(signs[i]) }; });
    return page('Vad vill affischen att vi ska göra?', table(C, L, { leadW: 84, avail: 690, headH: 120, colPx: 78 }), { key, says: say.map((x) => x.slice(0, 34)) }, [
      { label: SO, text: 'En affisch vill att vi ska göra något: komma, hjälpa till, tänka på något. En berättelse talar om vad som har hänt. Säg vilken rad det är, till exempel ”raden med stjärnan”, och läs meningen. Barnen färglägger ringen under affischen om någon vill att vi gör något, och under boken om meningen berättar något. Fråga vid varje affisch: Vad ska vi göra?' }, { label: LAS, text: list(say), aloud: true }, { label: FACIT, text: list(key), small: true }]);
  }
  const n = lv === 2 ? 4 : 2, k = lv === 2 ? 2 : 3, tag = 'aff' + lv, pos = spots(n, k, ctx, tag), two = (p) => [p.pic, p.do[1]], ps = deal(B.POSTERS, n, ctx, tag, apart(two)), used = new Set(ps.flatMap(two));
  const L = ps.map((p, i) => { const o = take(B.POSTERS.filter((q) => !(TAP.has(q.do[0]) && TAP.has(p.do[0]))).map((q) => pw(q.do)), k - 1, rng, used); say.push(`På affischen står det: ”${p.title}” Vad vill den att vi ska göra?`); key.push(p.do[0]); return { lead: (l, rowH, leadW) => poster(p, rowH, leadW), opts: withRight(pw(p.do), o, pos[i]) }; });
  const html = rows(L, { k, leadW: 200, avail: lv === 3 ? 350 : 690, picMax: lv === 2 ? 132 : 112 }) + (lv === 3 ? draw('Min affisch', 330, W, `background:${FACK}`) : '');
  return page('Vad vill affischen att vi ska göra?', html, { key }, [
    { label: SO, text: 'Läs vad som står på affischen och titta på bilden. Vad vill den att vi ska göra? Barnen ringar in rätt bild. Leta sedan efter affischer i skolan: Vem har gjort dem? Vad vill de?' + (lv === 3 ? ' Nederst gör barnet en egen affisch för något i skolan. En bra affisch har en stor bild och få ord. Skriv gärna orden åt barnet.' : '') }, { label: LAS, text: list(say), aloud: true }, { label: FACIT, text: list(key), small: true }]);
});

/* ================================================================ K-935 Smyga, skutta, kliva */
M.rorelse = (lv, rng, ctx) => tries(() => {
  const V = B.VERBS.filter((v) => v.lv.includes(lv)), used = new Set(), say = [], key = [], safe = { label: 'Plats och säkerhet', text: 'Gör plats på golvet eller gå ut på gården. Alla rör sig åt samma håll och håller en armlängds avstånd. Den som använder rullstol eller hellre sitter visar med armar och händer.', small: true };
  const mv = (a) => ({ w: a, pic: B.MOVERS[a] });
  if (lv < 3) {
    const n = lv === 1 ? 4 : 5, k = lv === 1 ? 2 : 3, vs = deal(V, n, ctx, 'ror' + lv), pos = spots(n, k, ctx, 'ror' + lv); vs.forEach((v) => used.add(B.MOVERS[v.who]));
    const L = vs.map((v, i) => { const o = take(Object.keys(B.MOVERS).map(mv), k - 1, rng, used, (x) => !v.also.includes(x.w)); say.push(`${v.v[0].toUpperCase() + v.v.slice(1)}. ${v.q}`); key.push(`${v.v}: ${B.DEF[v.who]}`); return { opts: withRight(mv(v.who), o, pos[i]) }; });
    return page('Smyga, skutta, kliva: visa med kroppen', rows(L, { k, avail: 690, picMax: lv === 1 ? 140 : 114 }), { key }, [
      { label: SO, text: 'Säg först bara ordet, till exempel smyga. Alla barn visar rörelsen med kroppen. Läs sedan frågan. Barnen ringar in djuret som rör sig så. Till sist rör sig alla som djuret, fram till väggen och tillbaka.' }, { label: LAS, text: list(say), aloud: true }, safe, { label: FACIT, text: list(key), small: true }]);
  }
  // both copies of a pair: ten verbs in five pairs, never the same pair twice
  const n = 5, out = spots(n, 3, ctx, 'ror3'), pr = pairRng(ctx, 'ror3'), free = (a, b) => !b.also.includes(a.who) && !a.also.includes(b.who);
  const five = (no) => { for (;;) { const bag = pr.shuffle(V.slice()).slice(0, 2 * n), ps = Array.from({ length: n }, (_, i) => [bag[2 * i], bag[2 * i + 1]]); if (ps.every(([a, b]) => free(a, b) && !no.some((q) => q.includes(a) && q.includes(b)))) return ps; } };
  const p1 = five([]), pairs = pairOf(ctx).half ? five(p1) : p1;
  pairs.flat().forEach((v) => used.add(B.MOVERS[v.who]));
  const L = pairs.map(([a, b], i) => {
    const o = take(Object.keys(B.MOVERS).map(mv), 1, rng, used, (x) => !a.also.includes(x.w) && !b.also.includes(x.w)), two = rng.shuffle([{ ...mv(a.who), right: true, order: 1 }, { ...mv(b.who), right: true, order: 2 }]), three = two.slice(); three.splice(out[i], 0, { ...o[0], right: false });
    say.push(`Först ${a.v}, sedan ${b.v}.`); key.push(`${a.v}: 1 ${B.DEF[a.who]}, ${b.v}: 2 ${B.DEF[b.who]}`); return { need: 2, opts: three };
  });
  return page('Smyga, skutta, kliva: två rörelser i rad', rows(L, { k: 3, avail: 690, picMax: 92, under: () => box }), { key }, [
    { label: SO, text: 'Läs de två rörelserna. Barnen gör dem med kroppen, i rätt ordning. Sedan skriver de 1 under djuret som rör sig på det första sättet och 2 under djuret som rör sig på det andra. Ett djur blir över. Prata om orden: Vad är det för skillnad på att smyga och att lunka?' }, { label: LAS, text: list(say), aloud: true }, safe, { label: FACIT, text: list(key), small: true }]);
});

/* ================================================================ K-951 Jag väljer en bok, K-919 Min favoritbok */
const COVER = ['#BFE3DD', '#FBE3D8', '#E3DAF3', '#FFF0B8', '#D7ECF8', '#DFF0D5'];
M.valjabok = (lv, rng, ctx) => tries(() => {
  const n = lv === 1 ? 4 : lv === 2 ? 4 : 2, k = lv === 1 ? 2 : 3, pos = spots(n, k, ctx, 'bok' + lv), asked = deal(B.BOOKS, n, ctx, 'bok' + lv), used = new Set(asked.map((b) => b.pic)), col = rng.shuffle(COVER.slice()); let c = 0;
  const near = [['rymd', 'natt'], ['djur', 'natt'], ['djur', 'dino'], ['djur', 'hav'], ['saga', 'natt'], ['saga', 'tag'], ['mat', 'odla'], ['maskin', 'tag']], clash = (a, b) => near.some(([x, y]) => (x === a && y === b) || (x === b && y === a));
  const cov = (b) => { const cc = col[c++ % col.length]; return { w: b.title, html: (px) => LUR.coverHtml(b.title.replace('Vi spelar fotboll', 'Vi\u00a0spelar\u00a0fotboll'), pic(b.pic, Math.max(56, px - 50)), Math.round(px * 0.95) + 24, px + 16, cc) }; }, say = [], key = [];
  const L = asked.map((b, i) => { const o = take(B.BOOKS, k - 1, rng, used, (x) => !clash(x.t, b.t)), opts = withRight(cov(b), o.map(cov), pos[i]); say.push(`${b.wish} Böckerna heter: ${opts.map((x) => `”${x.w}”`).join(', ')}.`); key.push(`”${b.title}”`); return { opts }; });
  let html = `<div style="display:contents;text-wrap:balance">${rows(L, { k, avail: lv === 3 ? 370 : 690, picMax: 136 })}</div>`;
  if (lv === 3) html += `<div class="vk-row" style="width:${W}px;flex:1 1 auto;min-height:305px">${draw('Den här boken väljer jag', 300, 100)}${cell(small('Vad tyckte du om boken?') + [true, null, false].map((g) => (g === null ? K.ICON.thumb('mittel', 70) : K.thumb(g, 70))).join(''), 'width:190px;flex-shrink:0;flex-direction:column;justify-content:space-evenly;padding:8px')}</div>`;
  return page('Jag väljer en bok i biblioteket', html, { key }, [
    { label: SO, text: 'Läs vad barnet önskar sig och sedan böckernas titlar. Barnen tittar på bilderna på omslagen och ringar in boken som passar. Fråga: ”Hur såg du det?” Gå sedan till skolbiblioteket. Alla väljer en egen bok: titta på omslaget, bläddra lite, känn efter.' + (lv === 3 ? ' Nederst ritar barnet boken det valde. När ni har läst den färglägger barnet en tumme och berättar varför.' : '') }, { label: LAS, text: list(say), aloud: true }, { label: FACIT, text: list(key), small: true }]);
});
M.favoritbok = (lv, rng, ctx) => {
  const why = `<div style="display:flex;flex-direction:column;gap:6px;width:${W}px;flex-shrink:0">${label('Varför gillar du boken?')}<div class="vk-row" style="width:${W}px">${nth(orders(4), ctx, 5).map((ix) => B.REASONS[ix]).map((r) => cell((r.draw ? ART.bulb(72) : img(r.pic, 72)) + small(r.w), 'flex:1 1 0;flex-direction:column;gap:5px;padding:8px 4px', 'data-svk-reason="1"')).join('')}</div></div>`;
  const b1 = `<div style="display:flex;flex-direction:column;gap:6px;flex:1 1 0">${label('Så ser omslaget ut')}<div class="vk-draw" data-dk-box data-vk-draw="1" style="flex:1 1 auto;width:100%"></div></div>`, b2 = lv > 1 ? `<div style="display:flex;flex-direction:column;gap:6px;flex:1 1 0">${label(lv === 3 ? 'Det bästa som händer' : 'Den här är med i boken')}<div class="vk-draw" data-dk-box data-vk-draw="1" style="flex:1 1 auto;width:100%"></div></div>` : '';
  const wr = lv === 3 ? `<div style="display:flex;flex-direction:column;gap:2px;width:${W}px;flex-shrink:0">${label('Jag gillar boken för att')}${line(W, 40)}${line(W, 40)}</div>` : '';
  const html = `<div style="display:flex;align-items:flex-end;gap:12px;width:${W}px;flex-shrink:0">${label('Boken heter')}${line(560, 44)}</div><div style="display:flex;gap:14px;width:${W}px;flex:1 1 auto;min-height:${lv === 3 ? 290 : 400}px">${b1}${b2}</div>` + why + wr;
  return page('Min favoritbok och varför jag gillar den', html, { open: 1, r: 'v' + Math.floor(rng.next() * 1e6) }, [
    { label: SO, text: 'Barnet väljer en bok som det gillar, från skolan, biblioteket eller hemifrån. Skriv titeln på raden, eller låt barnet skriva av den. Barnet ritar' + (lv === 1 ? ' omslaget.' : lv === 2 ? ' omslaget och någon som är med i boken.' : ' omslaget och det bästa som händer.') + ' Sedan ringar det in ett eller flera skäl.' },
    { label: 'Skälen', text: B.REASONS.map((r) => ({ 'Den är rolig.': 'Skrattande ansikte', 'Den är spännande.': 'Förvånat ansikte', 'Den är fin att titta i.': 'Öga', 'Jag lär mig något.': 'Glödlampa' })[r.w] + ': ' + r.w).join('\n'), aloud: true }, { label: 'Berätta', text: 'Barnet visar boken för en kompis och säger: ”Min favoritbok är … Jag gillar den för att …” Kompisen får fråga: ”Vad händer?” Alla får tycka olika om samma bok.' + (lv === 3 ? ' Skriv barnets mening på raderna, eller låt barnet skriva på sitt sätt.' : '') }, { label: FACIT, text: 'Här finns inget facit. Se efter: Säger barnet ett skäl som hör ihop med boken?', small: true }]);
};

/* ================================================================ K-907 Jag berättar, du skriver */
M.bok = (lv, rng, ctx) => {
  const one = nth(B.TOPICS, ctx, 3), ideas = [pw(one)].concat(take(B.TOPICS.filter((x) => x !== one).map(pw), 3, rng, new Set())), heads = lv === 1 ? ['Det bästa var'] : lv === 2 ? ['Först', 'Det bästa var'] : ['Först', 'Sedan', 'Det bästa var'], strip = `<div style="display:flex;flex-direction:column;gap:5px;flex-shrink:0">${small('Vad vill du berätta om?')}<div class="vk-row" style="width:${W}px;height:${lv === 3 ? 84 : 104}px">${ideas.map((x) => cell(pic(x.pic, lv === 3 ? 70 : 88), 'flex:1 1 0;padding:4px', `data-vk-look="1" data-vk-w="${esc(x.w)}"`)).join('')}</div></div>`;
  const H = lv === 1 ? 500 : lv === 2 ? 245 : 168;
  const blk = heads.map((h) => lv === 1 ? `<div style="display:flex;flex-direction:column;gap:6px;width:${W}px;flex:1 1 auto">${`<div class="vk-draw" data-dk-box data-vk-draw="1" style="width:${W}px;flex:1 1 auto;min-height:340px"></div>`}${label(h + ' …')}${line(W, 44)}${line(W, 44)}</div>` : `<div class="vk-row" style="width:${W}px;flex:1 1 auto;min-height:${H}px"><div class="vk-draw" data-dk-box data-vk-draw="1" style="width:300px;flex-shrink:0"></div><div style="display:flex;flex-direction:column;justify-content:space-evenly;flex:1 1 0">${label(h + ' …')}${Array.from({ length: lv === 2 ? 4 : 3 }, () => line(355, lv === 2 ? 46 : 42)).join('')}</div></div>`).join('');
  return page('Jag berättar, du skriver: vår bok', strip + blk, { open: 1, ideas: ideas.map((x) => x.w).sort().join() }, [
    { label: SO, text: 'Sitt tillsammans med barnet. Det väljer något att berätta om, från bilderna överst eller något eget, och ritar först. Sedan berättar barnet och du skriver, precis de ord som barnet säger. Säg orden högt medan du skriver och följ med pennan från vänster till höger.' }, { label: 'Bilderna överst', text: ideas.map((x) => x.w).join(', '), small: true },
    { label: 'Hjälp barnet i gång', text: heads.map((h) => ({ 'Först': '”Först …” Vad hände först? Vem var med?', 'Sedan': '”Sedan …” Vad hände efter det?', 'Det bästa var': '”Det bästa var …” Vad vill du aldrig glömma?' })[h]).join('\n'), aloud: true }, { label: 'Läs upp och spara', text: 'Läs upp texten och peka på orden. Stämmer det? Vill barnet ändra något? Spara sidorna. I juni blir de klassens bok, med ett omslag som ni gör tillsammans. Fråga barnet innan du läser dess sida för andra.' }, { label: FACIT, text: lv === 1 ? 'Här finns inget facit. Se efter: Hör texten ihop med bilden?' : 'Här finns inget facit. Se efter: Kommer händelserna i ordning?', small: true }]);
};

/* ================================================================ K-821 Visa och berätta hur du löste det */
const WAYS = [['alla', 'räknade alla', (px) => ART.countSign('alla', px)], ['vidare', 'räknade vidare', (px) => ART.countSign('vidare', px)], ['finger', 'använde fingrarna', (px) => img('body parts/hand', px, 'data-svk-again="1"')], ['rita', 'ritade', (px) => ART.countSign('rita', px)]], BACK = ['bakat', 'räknade bakåt', (px) => ART.countSign('bakat', px)];
M.rakna = (lv, rng, ctx) => {
  const cs = deal(B.COUNTERS, 2, ctx, 'rakna' + lv), say = [], key = [], nums = new Set();
  const plan = (i) => { for (;;) { const sub = lv === 3 ? i === 1 : false, max = lv === 1 ? 6 : 10; let a, b; if (sub) { a = 6 + Math.floor(rng.next() * 5); b = 2 + Math.floor(rng.next() * (a - 3)); } else { a = 2 + Math.floor(rng.next() * (max - 3)); b = 1 + Math.floor(rng.next() * (max - a)); if (lv > 1 && a + b < 7) continue; } const t = sub ? a - b : a + b; if (nums.has(t) || t < 2 || b < (lv === 1 ? 1 : 2)) continue; nums.add(t); return { a, b, t, sub }; } };
  const { half, p: pp } = pairOf(ctx), order = lv === 3 && (half + pp) % 2 ? [1, 0] : [0, 1], ways = (sub) => `<div style="display:flex;gap:8px;width:100%">${(sub ? [BACK].concat(WAYS.slice(1)) : WAYS).map((w) => cell(w[2](58) + small(w[1]), 'flex:1 1 0;flex-direction:column;gap:3px;padding:5px 2px', 'data-svk-way="1"')).join('')}</div>`;
  const blocks = cs.map((c, i) => {
    const p = plan(order[i]); say.push(p.sub ? c.sub(p.a, p.b) : c.add(p.a, p.b)); key.push(`${p.a} ${p.sub ? '−' : '+'} ${p.b} = ${p.t}`);
    const ans = `<span class="vk-box" data-dk-box data-svk-answer="${p.t}" style="width:62px;height:62px"></span>`;
    const top = lv === 1 ? cell(`<div style="display:flex;gap:26px;align-items:center">${[p.a, p.b].map((q) => `<div style="display:grid;grid-template-columns:repeat(${q > 2 ? Math.ceil(q / 2) : q},72px);gap:6px" data-svk-group="${q}">${Array.from({ length: q }, () => img(c.pic, 72, 'data-svk-again="1"')).join('')}</div>`).join('')}</div>`, 'flex:1 1 0;padding:8px') + cell(ans, 'width:96px;flex-shrink:0')
      : cell(img(c.pic, 84), 'width:104px;flex-shrink:0;padding:4px', 'data-vk-look="1"') + (lv === 2 ? cell(ART.blocks10(330, 134), 'flex:1 1 0;padding:8px', 'data-svk-ten="1"') + cell(ans, 'width:96px;flex-shrink:0') : `<div class="vk-draw" data-dk-box data-vk-draw="1" style="flex:1 1 0">${small('Så här tänkte jag', 'position:absolute;left:10px;top:6px')}</div>`);
    const eq = lv === 3 ? `<div data-svk-eq="${p.a}${p.sub ? '-' : '+'}${p.b}=${p.t}" style="display:flex;align-items:center;gap:10px;justify-content:center;flex-shrink:0">${box}<span class="vk-dot" data-dk-box style="width:42px;height:42px"></span>${box}${word('=')}${box}</div>` : '';
    return `<div data-svk-story="${i}" style="display:flex;flex-direction:column;gap:9px;width:${W}px;flex:1 1 auto"><div class="vk-row" style="flex:1 1 auto;min-height:${lv === 3 ? 160 : 190}px">${num(i + 1)}${top}</div>${eq}${ways(p.sub)}</div>`;
  });
  const html = blocks.join(`<div style="height:0;border-top:2.5px dashed #E6D8B8;width:${W}px;flex-shrink:0"></div>`);
  const how = lv === 1 ? 'Läs räknehändelsen. Barnen räknar bilderna och skriver svaret i rutan.' : lv === 2 ? 'Läs räknehändelsen två gånger. Barnen lägger klossar eller ritar prickar i tiorutan och skriver svaret i rutan.' : 'Läs räknehändelsen två gånger. Barnen ritar hur de tänker. Sedan skriver de talen i rutorna och + eller − i ringen.';
  return page('Visa och berätta hur du löste det', html, { key }, [
    { label: SO, text: how + ' Efter varje händelse ringar de in hur de gjorde. Det får vara flera sätt. Låt två barn som har gjort olika visa varandra: Fick ni samma svar?' }, { label: LAS, text: list(say), aloud: true }, { label: 'Sätten på bilderna', text: 'Räknade alla: från 1 till slutet. Räknade vidare: började på det ena talet och räknade upp.' + (lv === 3 ? ' Räknade bakåt: började på det första talet och räknade ner.' : '') + ' Använde fingrarna. Ritade: streck, prickar eller en bild.', small: true }, { label: FACIT, text: list(key) + '\nAlla sätt som leder till svaret är rätt.', small: true }]);
};

/* ================================================================ K-081 Ord som värmer och ord som sårar */
M.vanligaord = (lv, rng, ctx) => {
  const say = [], key = [], v0 = Math.floor(rng.next() * 8), bris = { label: 'Om det blir allvar', text: 'Använd aldrig ett riktigt barn eller en riktig händelse som exempel. Säg till barnen: Om någon sårar dig med ord är det inte ditt fel. Berätta för mig eller en annan vuxen, så hjälper vi dig. Barn kan också ringa eller chatta med Bris, 116 111, dygnet runt.', small: true };
  if (lv < 3) {
    const n = lv === 1 ? 4 : 6, cols = [{ id: 'glad', w: 'glad', html: (px) => img('emotions/happy', px) }, { id: 'ledsen', w: 'ledsen', html: (px) => img('emotions/sad', px) }];
    const L = sorted(lv === 1 ? [B.WARM, B.HURT] : [B.WARM2, B.HURT2], n, ctx, 'ord' + lv, lv === 1 ? { first: [1, 0, 0, 1] } : {}).map(({ c, x }, i) => { say.push(`”${x}”`); key.push(cols[c].id); return { right: c, w: cols[c].id, lead: (l, rowH, leadW) => cell(ART.talkTwo(leadW - 10, Math.min(rowH - 8, 130), v0 + i), 'flex:1 1 0;padding:3px') }; });
    return page('Ord som värmer och ord som sårar', table(cols, L, { leadW: 210, avail: 690, headH: 116, colPx: 74 }), { key, says: say }, [
      { label: SO, text: 'Ett barn säger något till ett annat. Läs meningen med vanlig röst. Hur känns det för den som hör orden? Barnen färglägger ringen under det glada eller det ledsna ansiktet. Fråga: Vad kan man säga i stället för orden som sårar? Avsluta med att alla säger något snällt till den som sitter bredvid.' }, { label: LAS, text: list(say), aloud: true }, bris, { label: FACIT, text: list(key), small: true }]);
  }
  const n = 3, pos = spots(n, 2, ctx, 'ord3'), asked = deal(B.BETTER, n, ctx, 'ord3');
  const L = asked.map((x, i) => { const two = [rng.pick(x.sour)]; two.splice(pos[i], 0, x.good); say.push(`Någon säger: ”${x.bad}” Hur kan man säga i stället? ${read3(two)}`); key.push(`Nummer ${pos[i] + 1}: ”${x.good}”`); return { lead: (l, rowH, leadW) => cell(ART.talkTwo(leadW - 10, Math.min(rowH - 8, 130), v0 + i), 'flex:1 1 0;padding:3px'), opts: numOpts(2, pos[i]) }; });
  return page('Ord som värmer: säg det på ett annat sätt', rows(L, { k: 2, leadW: 220, avail: 430 }) + draw('Ord som värmer mig', 245), { key }, [
    { label: SO, text: 'Läs meningen och de två förslagen. Barnen ringar in siffran för det förslag som säger samma sak på ett vänligt sätt. Säg det sedan tillsammans, med vänlig röst. Nederst ritar barnet sig själv när någon säger något som värmer. Skriv orden i en pratbubbla.' }, { label: 'Säg också till barnen', text: '”Stopp!” och ”Sluta!” får man alltid säga när man inte vill. De behöver inte sägas vänligt.', aloud: true }, { label: LAS, text: list(say), aloud: true }, bris, { label: FACIT, text: list(key), small: true }]);
};

/* ================================================================ K-082 Vad behöver vi? */
const matPic = (id, px) => { const w = ART.WORK[id]; return w.pics ? `<div style="display:flex;gap:4px;align-items:center">${w.pics.map((p) => img(p, Math.max(50, Math.min(68, Math.round(px * 0.62))))).join('')}</div>` : ART.material(id, px); };
const workPic = (id, px) => (ART.WORK[id].pica ? img(ART.WORK[id].pica, px) : ART.work(id, px));
M.material = (lv, rng, ctx) => {
  const all = Object.keys(ART.WORK), CARE = { klippbild: 'Gå igenom saxen först: vi sitter när vi klipper och räcker saxen med handtaget före.', bat: 'Hammare och spik använder barnen bara tillsammans med en vuxen.', tryck: 'En vuxen skär potatisen.', halsband: 'Pärlor hör inte hemma i munnen.', strumpa: 'Knappar hör inte hemma i munnen.' };
  // only about the things on this sheet
  const safeFor = (ids) => ({ label: 'Säkerhet', text: ids.map((x) => CARE[x]).filter(Boolean).join(' '), small: true });
  if (lv === 3) {
    const eight = [['papper', (px) => img('classroom/paper', px)], ['sax', (px) => img('classroom/scissors', px)], ['lim', (px) => img('classroom/glue', px)], ['kritor', (px) => img('toys/crayons', px)], ['vattenfärg och pensel', (px) => ART.material('malning', px)], ['lera', (px) => ART.material('lera', px)], ['garn', (px) => ART.material('tofs', px)], ['pärlor och snöre', (px) => ART.material('halsband', px)]], o = rng.shuffle(eight);
    const html = draw('Det här vill jag göra', 350) + `<div style="display:grid;grid-template-columns:repeat(4,1fr);grid-auto-rows:154px;gap:10px;width:${W}px;flex-shrink:0">${o.map((x) => cell(x[1](96) + small(x[0]), 'flex-direction:column;gap:5px;padding:4px', 'data-svk-mat="1"')).join('')}</div>`;
    return page('Mitt konstverk: vad behöver jag?', html, { open: 1, order: o.map((x) => x[0][0] + x[0].length).join('') }, [
      { label: SO, text: 'Barnet ritar först en idé till något det vill göra. Sedan ringar det in det som behövs. Säg vad allt heter: ' + o.map((x) => x[0]).join(', ') + '. Fråga: Vad gör du först? Behöver du något som inte finns här? Gör sedan konstverket på riktigt!' }, safeFor(['klippbild', 'halsband']), { label: FACIT, text: 'Här finns inget facit. Se efter: Passar det som är inringat till idén?', small: true }]);
  }
  const n = lv === 1 ? 3 : 4, pool = lv === 1 ? all.filter((x) => !['bat', 'tofs'].includes(x)) : all, left = deal(pool, n, ctx, 'mat' + lv), ders = queue(deranged(n), ctx, 'mat' + lv).map((o) => o.map((ix) => left[ix])), right = ders.find((a) => a[0] !== 'malning');
  const rowH = Math.floor((690 - (n - 1) * 12) / n), px = Math.min(rowH - 16, 150), knob = `<span data-dk-box style="width:18px;height:18px;border-radius:50%;background:${T.ink};display:block;flex-shrink:0;align-self:center"></span>`;
  const html = `<div data-svk-match="1" style="display:grid;grid-template-columns:${W}px;grid-template-rows:repeat(${n},${rowH}px);gap:12px">${left.map((x, i) => `<div style="display:flex;align-items:stretch;gap:10px">${num(i + 1)}${cell(workPic(x, px), 'width:180px;flex-shrink:0;padding:4px', `data-svk-left="${x}"`)}${knob}<span style="flex:1 1 0"></span>${knob}${cell(matPic(right[i], px), 'width:240px;flex-shrink:0;padding:4px', `data-svk-rightcol="${right[i]}"`)}</div>`).join('')}</div>`;
  return page('Vad behöver vi? Material och redskap', html, { key: left.map((x) => x + right.indexOf(x)) }, [
    { label: SO, text: 'Titta på konstverken till vänster. Vad är de gjorda av? Vad behöver man för att göra dem? Barnen drar streck från varje konstverk till det som behövs. Välj sedan ett av konstverken och gör ett eget.' }, { label: 'Säg vad bilderna heter', text: 'Till vänster: ' + left.map((x) => ART.WORK[x].w).join(', ') + '.\nTill höger: ' + right.map((x) => ART.WORK[x].m).join('; ') + '.', aloud: true }, safeFor(left),
    { label: FACIT, text: list(left.map((x) => `${ART.WORK[x].w}: ${ART.WORK[x].m} (rad ${right.indexOf(x) + 1} till höger)`)), small: true }]);
};

/* ================================================================ K-083 Bildsamtal */
const SEA = ['vinter', 'var', 'sommar', 'host'], PLACE = { garden: ['vid ett hus', 'huset'], forest: ['i skogen', 'granarna'], lake: ['vid en sjö', 'vattnet eller bryggan'] }, SIGNSEA = { vinter: 'snön, det kala trädet, snögubben och jackorna', var: 'sipporna och det blommande trädet', sommar: 'det gröna trädet, badbollen och shortsen', host: 'de färgade löven, svampen och jackorna' };
M.bildsamtal = (lv, rng, ctx) => {
  const pairs = Object.keys(PLACE).flatMap((x) => [[x, 'natt', 0], [x, 'regn', 0], [x, 'natt', 1], [x, 'regn', 1]]), [p3, k3, f3] = nth(pairs, ctx, 5);
  const place = lv === 3 ? p3 : nth(Object.keys(PLACE), ctx), v = nth([0, 1, 2, 3, 4, 5, 6, 7], ctx, 3);
  if (lv === 3) {
    const kind = k3, season = 'sommar', a = { place, season, v, kids: kind === 'regn' }, b = kind === 'natt' ? { ...a, night: true, lit: true } : { ...a, rain: true, v }, first = f3 === 1, two = first ? [b, a] : [a, b], hit = first ? 0 : 1;
    const ball = ['I vilken bild ligger badbollen i gräset?', 1 - hit, kind === 'natt' ? 'dagen' : 'solskenet', 'badboll'], qs = kind === 'natt' ? [['I vilken bild har det blivit natt?', hit, 'mörk himmel, måne och stjärnor', 'stjarna'], ['I vilken bild är färgerna ljusa och varma?', 1 - hit, 'dagen', 'farg'], ball] : [['I vilken bild blir man blöt?', hit, 'regnet', 'droppar'], ['I vilken bild skiner solen?', 1 - hit, 'solen lyser', 'sol'], ball];
    const o = rng.shuffle(qs), say = o.map((q) => q[0]), w2 = Math.floor((W - 12) / 2);
    const pics = `<div class="vk-row" style="width:${W}px;height:226px;flex-shrink:0;gap:12px">${two.map((s, i) => cell(`<div style="border-radius:7px;overflow:hidden;line-height:0">${ART.bigScene(s, w2 - 12, 214)}</div>`, 'flex:1 1 0;padding:4px', `data-svk-scene="${i ? 'B' : 'A'}"`)).join('')}</div>`;
    const cols = [0, 1].map((i) => ({ id: i ? 'hoger' : 'vanster', w: i ? 'bilden till höger' : 'bilden till vänster', html: () => '' }));
    const tab = table(cols, o.map((q) => ({ right: q[1], w: q[0].slice(12, 30), lead: (l) => cell(ART.askSign(q[3], Math.min(l, 56)), 'flex:1 1 0;padding:3px', `data-svk-sign="${q[3]}"`) })), { leadW: 78, avail: 244, headH: 32, colPx: 10 });
    return page('Bildsamtal: två bilder av samma plats', pics + tab + draw('Vad händer sedan? Rita och hitta på en titel', 200), { key: o.map((q) => q[1] + q[0].slice(12, 26)), sc: kind + place + v }, [
      { label: SO, text: 'Titta på bilderna en stund under tystnad. Vad är lika? Vad har konstnären ändrat? (' + (kind === 'natt' ? 'himlen, månen, stjärnorna, färgerna' + (place === 'garden' ? ', ljuset i fönstren' : '') : 'himlen, molnen, regnet, pölen, kläderna, paraplyet') + ') Den lilla bilden först i raden visar vad frågan handlar om. Läs frågan, så färglägger barnen ringen under rätt bild. Hur känns den ena bilden? Hur känns den andra? Alla känslor är rätt. Nederst ritar barnet vad som händer sedan och hittar på en titel.' },
      { label: LAS, text: list(say), aloud: true }, { label: FACIT, text: list(o.map((q) => `bilden till ${q[1] ? 'höger' : 'vänster'} (${q[2]})`)), small: true }]);
  }
  const season = nth(SEA, ctx), { p, half } = pairOf(ctx), mood = lv === 2 && (p + half) % 2 === 0 ? 'sad' : 'smile', h = lv === 1 ? 512 : 400, say = ['Vilken årstid är det? ' + (lv === 1 ? 'Ringa in trädet som passar.' : 'Ringa in bilden från samma årstid.')], key = [`${ART.SEASON[season]} (det syns på ${SIGNSEA[season]})`];
  const sc = cell(`<div style="border-radius:7px;overflow:hidden;line-height:0">${ART.bigScene({ place, season, v, mood, focus: lv === 2 }, W - 14, h - 14)}</div>`, `width:${W}px;height:${h}px;flex-shrink:0;padding:5px`, `data-svk-scene="${place}-${season}"`);
  // level 1: the same tree; level 2: something else from the same season
  const SIGNS4 = { var: 'sachunterricht/tussilago', sommar: 'fruits/strawberry', host: 'sachunterricht/lovhog', vinter: 'winter/sledding' }, line4 = (q, at) => withRight(q.find((x) => x.right), rng.shuffle(q.filter((x) => !x.right)), at);
  const L = [{ opts: line4(SEA.map((s) => ({ w: ART.SEASON[s], right: s === season, ...(lv === 1 ? { html: (px) => ART.treeSign(s, px) } : { pic: SIGNS4[s] }) })), spots(1, 4, ctx, 'arstid' + lv)[0]) }];
  if (lv === 2) { say.push('Hur känner sig barnet i den röda tröjan? Ringa in ansiktet.'); key.push(mood === 'sad' ? 'ledsen (munnen hänger ner och det rinner en tår)' : 'glad (det ler)'); L.push({ opts: line4([['glad', 'emotions/happy', 'smile'], ['ledsen', 'emotions/sad', 'sad'], ['arg', 'emotions/angry', ''], ['förvånad', 'emotions/surprised', '']].map((x) => ({ w: x[0], pic: x[1], right: x[2] === mood })), spots(1, 4, ctx, 'min')[0]) }); }
  return page('Bildsamtal: vad berättar bilden?', sc + rows(L, { k: 4, avail: 690 - h - 12, picMax: 160 }), { key, sc: place + season + v + mood }, [
    { label: 'Titta och samtala', text: `Titta på bilden en minut under tystnad. Fråga sedan: Vad ser du? Hur vet du det?\nVem är med? (Två barn.) Sätt en prick på dem.\nVar är de? (${PLACE[place][0][0].toUpperCase() + PLACE[place][0].slice(1)}.) Ringa in något i bilden som visar det, till exempel ${PLACE[place][1]}.` + (lv === 2 ? '\nVad kan ha hänt strax innan? Vad händer sedan? Här finns många svar.' : ''), aloud: true },
    { label: SO, text: (lv === 2 ? 'Säg vad bilderna under den stora bilden visar: tussilago, jordgubbar, en lövhög och en pulka. ' : '') + 'Läs sedan frågan till varje rad under bilden. Barnen ringar in svaret och pekar på det i bilden som gav ledtråden: ”Jag ser det på …” Barnen kan tolka bilden olika. Fråga alltid: ”Vad i bilden får dig att tänka så?”' }, { label: LAS, text: list(say), aloud: true }, { label: FACIT, text: list(key), small: true }]);
};

/* ================================================================ K-084 Vi spelar en ljudsaga */
M.ljudsaga = (lv, rng, ctx) => {
  const n = lv === 2 ? 6 : 4, key = [], drum = (big) => (px) => `<div style="height:${px}px;display:flex;align-items:flex-end;justify-content:center">${img('music/drum', big ? px : Math.max(50, Math.round(px * 0.62)), 'data-svk-again="1"')}</div>`;
  // both copies of a pair tell what can happen on the way home, always in the order of the bank, and share no row
  const S = B.SOUNDSTORY, kindOf = (s) => (lv < 3 ? (s.loud ? 0 : 1) : (s.loud ? 0 : 2) + (s.fast ? 0 : 1)), groups = lv < 3 ? [0, 1] : [0, 1, 2, 3], per = lv === 2 ? 3 : lv === 1 ? 2 : 1;
  const fine = (a) => { const q = a.map(kindOf), turns = q.filter((x, i) => i && x !== q[i - 1]).length; return lv === 3 || (turns > 1 && turns < n - 1 && !q.some((x, i) => i > 1 && x === q[i - 1] && x === q[i - 2])); };
  const [one, two] = fresh('saga' + lv, pairOf(ctx).p, (i, t) => { const pr = makeRng(`svk|saga${lv}|${i}|${t}`), g = groups.map((k) => pr.shuffle(S.filter((s) => (lv < 3 || s.fast !== undefined) && kindOf(s) === k))), pick = (h) => S.filter((s) => g.some((q) => q.slice(h * per, (h + 1) * per).includes(s))), a = pick(0), b = pick(1); if (fine(a) && fine(b) && a.filter((x, i) => kindOf(x) !== kindOf(b[i])).length >= n / 2) return [a, b]; return null; }, (two) => two.map((q) => q.map((x) => x.w).join()));
  const segs = pairOf(ctx).half ? two : one, cols = [{ id: 'starkt', w: 'starkt', html: drum(true) }, { id: 'svagt', w: 'svagt', html: drum(false) }].concat(lv < 3 ? [] : [{ id: 'snabbt', w: 'snabbt', html: (px) => img('pets/rabbit', px) }, { id: 'langsamt', w: 'långsamt', html: (px) => img('animals/turtle', px) }]);
  const L = segs.map((s) => ({ right: [s.loud ? 0 : 1].concat(lv < 3 ? [] : [s.fast ? 2 : 3]), w: s.w, lead: leadPic(s.pic) })); segs.forEach((s) => key.push(`${s.w}: ${s.loud ? 'starkt' : 'svagt'}${lv < 3 ? '' : ` och ${s.fast ? 'snabbt' : 'långsamt'}`}`));
  const html = table(cols, L, { leadW: 130, avail: 690, headH: 124, colPx: 84, gapAfter: lv === 3 ? 1 : -1 });
  const dry = segs.findIndex((s) => s.dry), story = 'Alva och Nils går hem från skolan. Det regnar lite. Plipp, plopp, säger dropparna.\n' + segs.map((s, i) => `${i === dry ? 'Nu slutar det att regna.\n' : ''}${i + 1}. ${s.t}`).join('\n') + '\nTill sist är de hemma. Dörren stängs: klick. Nu är det alldeles tyst.';
  return page('Vi spelar en ljudsaga', html, { key }, [
    { label: 'Ljudsagan', text: story, aloud: true }, { label: SO, text: `Läs sagan en gång. Läs den sedan igen och stanna efter varje rad. Ska ljudet vara starkt eller svagt?${lv === 3 ? ' Ska det vara snabbt eller långsamt?' : ''} Barnen färglägger ${lv === 3 ? 'två ringar i varje rad: en under trummorna och en under djuren' : 'ringen under den stora trumman (starkt) eller den lilla (svagt)'}. Sedan spelar ni hela sagan. Dela ut ett ljud till varje grupp. Du är dirigent: när du sluter handen är alla tysta.` },
    { label: 'Det behövs inga instrument', text: 'Klappa, stampa, vissla, gnugga händerna, trumma på bordet med fingertopparna, prassla med papper. Skydda öronen: starkt betyder tydligt, inte skrik.', small: true }, { label: FACIT, text: list(key), small: true }]);
};

/* ================================================================ K-085 Vår egen film */
M.film = (lv, rng, ctx) => {
  const fr = (id, t, w, h) => ART.film(id, t, w, h);
  if (lv === 3) {
    const checks = [['Jag flyttar bara lite i taget.', 'lite'], ['Kameran står still.', 'still'], ['Jag tar många bilder.', 'manga']], small8 = B.THINGS.filter((x) => /bollen|bilen|båten|skon|nyckeln|äpplet|trumman|fisken/.test(x[0])).map(pw), one = nth(small8, ctx, 3), idea = [one].concat(take(small8.filter((x) => x !== one), 3, rng, new Set()));
    const w2 = Math.floor((W - 12) / 2), strip = `<div style="display:grid;grid-template-columns:1fr 1fr;grid-auto-rows:186px;gap:10px;width:${W}px;flex-shrink:0">${[1, 2, 3, 4].map((x) => `<div data-dk-box style="position:relative;line-height:0">${ART.frameStrip(w2, 186, (a, b) => `<div style="width:${a}px;height:${b}px;background:#FFFFFF;border-radius:6px"></div>`)}<span class="vk-num" style="position:absolute;left:12px;top:20px;width:30px;height:30px;font-size:17px">${x}</span></div>`).join('')}</div>`;
    const ideas = `<div class="vk-row" style="width:${W}px;height:92px;flex-shrink:0">${idea.map((x) => cell(pic(x.pic, 74), 'flex:1 1 0;padding:4px', 'data-vk-look="1"')).join('')}</div>`;
    const chk = `<div style="display:flex;flex-direction:column;gap:8px;width:${W}px;flex:1 1 auto;justify-content:space-evenly">${small('Färglägg när ni filmar.')}${checks.map((c) => `<div data-svk-rule="${c[1]}" style="display:flex;align-items:center;gap:14px">${dot}${svgBox(ART.ruleSign(c[1], 50))}${label(c[0])}</div>`).join('')}</div>`;
    return page('Min egen film: fyra bilder', ideas + strip + chk, { open: 1, ideas: idea.map((x) => x.w).sort().join() }, [
      { label: SO, text: 'Välj något litet som kan flytta sig (överst finns idéer: ' + idea.map((x) => x.w).join(', ') + '). Barnet ritar fyra bilder. I varje bild har saken flyttat sig lite. Allt annat står kvar på samma plats. Under rutorna står tre regler, var och en med en liten bild. Läs dem. Barnet färglägger ringarna när ni filmar.' }, { label: 'Filma på riktigt', text: 'Ställ surfplattan i ett stadigt stöd. Ta en bild, flytta saken lite, ta en bild till. Tio bilder räcker till en liten film. En dockteater eller en teckning går också bra. Filma inga barn utan att vårdnadshavarna har sagt ja.' }, { label: FACIT, text: 'Här finns inget facit. Se efter: Kan man följa rörelsen från bild 1 till bild 4?', small: true }]);
  }
  const ids = Object.keys(ART.FILM), id = nth(lv === 1 ? ids.filter((x) => x !== 'boll') : ids, ctx), n = lv === 1 ? 3 : 4, ts = lv === 1 ? [0, 0.5, 1] : [0, 0.34, 0.67, 1], ders = deranged(n), o = lv === 1 ? ders[noOf(ctx) % 2] : nth(ders, ctx, 2), w2 = Math.floor((W - 12) / 2) - 14, h = lv === 1 ? 204 : 160;
  const cells = o.map((ix, j) => optCell(fr(id, ts[ix], w2, h) + box, j, { w: id + (ix + 1), right: true, order: ix + 1 }, 'flex-direction:column;gap:6px;padding:5px'));
  // the way of the film first: without it the other order would be right too
  const way = cell(ART.filmWay(id, 76), `width:${W}px;height:92px;flex-shrink:0;background:${T.tealSoft};border-color:${T.tealSoft}`, '', 'vk-cell');
  const html = way + `<div class="vk-row" data-vk-row="0" data-vk-need="${n}" style="display:grid;grid-template-columns:1fr 1fr;grid-auto-rows:${h + 66}px;gap:12px;width:${W}px;flex-shrink:0">${cells.join('')}${lv === 1 ? draw('Vad händer sedan?', 200, 100) : ''}</div>` + (lv === 2 ? draw('Bild 5: Vad händer sedan?', 100) : '');
  return page('Vår egen film: bild för bild', html, { key: id, order: o.map((x) => x + 1).join('') }, [
    { label: SO, text: `En film är många stillbilder efter varandra. Säg alltid först vad som händer i filmen: ”${ART.FILM[id].w}” Pilen överst visar åt vilket håll. Bilderna under ligger i fel ordning. Barnen skriver 1 i rutan under den första bilden, 2 under nästa och så vidare. ${lv === 1 ? 'I den streckade rutan' : 'Nederst'} ritar de vad som händer sedan.` }, { label: 'Titta noga', text: 'Vad har flyttat sig från bild till bild? Vad står kvar på samma plats? Så gör man en film där saker rör sig: man flyttar bara lite i taget.', aloud: true },
    { label: 'Prova', text: 'Gör en blädderfilm: rita samma sak på tio små lappar, lite längre fram på varje, och bläddra fort.', small: true }, { label: FACIT, text: `Rutorna från vänster, rad för rad: ${o.map((x) => x + 1).join(', ')}`, small: true }]);
};

/* ================================================================ K-086 Lär ut en lek */
M.lek = (lv, rng, ctx) => {
  const v = nth([0, 1, 2, 3, 4, 5, 6, 7], ctx, 3), hideSafe = 'Bestäm var leken slutar: Vilka ställen får man gömma sig på? Aldrig i skåp, bakom låsta dörrar eller nära vägen. Alla ska kunna höra när leken är slut.', safeBox = (t) => ({ label: 'Säkerhet', text: t, small: true });
  if (lv === 3) {
    const plate = (lab, w) => `<div class="vk-draw" data-dk-box data-vk-draw="1" style="flex:1 1 0;min-height:170px">${small(lab, 'position:absolute;left:10px;top:6px')}</div>`;
    const html = `<div style="display:flex;align-items:flex-end;gap:12px;width:${W}px;flex-shrink:0">${label('Leken heter')}${line(560, 48)}</div><div class="vk-row" style="width:${W}px;flex:1 1 auto;min-height:170px">${plate('Så många är vi')}${plate('Det här behövs')}${plate('Här leker vi')}</div><div class="vk-row" style="width:${W}px;flex:1 1 auto;min-height:230px">${plate('Så gör man: 1')}${plate('Så gör man: 2')}</div><div class="vk-row" style="width:${W}px;flex:1 1 auto;min-height:150px">${plate('Leken är slut när …')}</div>`;
    const tip = [0, 1, 4].map((q) => nth(B.GAMES, ctx, 2, q).w);
    return page('Min egen lek', html, { open: 1, tip: tip.sort().join() }, [{ label: SO, text: `Barnet väljer en lek som det kan, eller hittar på en ny. (Idéer: ${tip.join(', ')}.) Det ritar i rutorna. Hjälp till att skriva namnet på leken.` }, { label: 'Barnet lär ut leken', text: '”Leken heter … Vi behöver … Först … Sedan … Leken är slut när …”\nVisa hellre än du berättar. Fråga: ”Är det någon som undrar något?”', aloud: true }, safeBox('Titta på platsen först: Är det långt från vägen? Får alla plats? Alla ska kunna höra när leken är slut.'), { label: 'I klassen', text: 'Låt två barn i veckan lära ut sin lek på rasten eller i gympasalen. Efteråt säger kompisarna vad som var tydligt.' }, { label: FACIT, text: 'Här finns inget facit. Se efter: Kan någon annan leka leken med hjälp av bilderna?', small: true }]);
  }
  const all = ART.HIDE, seq = lv === 1 ? [all[0], all[2], all[3]] : all.slice(), o = lv === 1 ? deranged(3)[noOf(ctx) % 2] : nth(deranged(4), ctx, 2), w2 = Math.floor((W - 12) / 2) - 14, h = lv === 1 ? 236 : 130;
  const cells = o.map((ix, j) => optCell(ART.hide(seq[ix].id, w2, h, v) + box, j, { w: seq[ix].id, right: true, order: ix + 1 }, 'flex-direction:column;gap:6px;padding:5px'));
  let html = `<div class="vk-row" data-vk-row="0" data-vk-need="${seq.length}" style="display:grid;grid-template-columns:1fr 1fr;grid-auto-rows:${h + 66}px;gap:12px;width:${W}px;flex-shrink:0">${cells.join('')}${lv === 1 ? draw('Här gömmer jag mig', 200, 100) : ''}</div>`;
  if (lv === 1) html += `<div class="vk-row" style="width:${W}px;flex:1 1 auto;min-height:60px">${['Först', 'Sedan', 'Till sist'].map((x, i) => cell(num(i + 1) + label(x), `flex:1 1 0;gap:10px;background:${T.tealSoft};border-color:${T.tealSoft}`, '', 'vk-cell')).join('')}</div>`;
  const say = [], key = [`Bilderna från vänster, rad för rad: ${o.map((x) => x + 1).join(', ')}`]; let ks = [];
  if (lv === 2) {
    const N = [['rep', (px) => img('camping/rope', px)], ['boll', (px) => pic('art:fotboll', px)], ['krita', (px) => pic('art:krita', px)]], cols = pairRng(ctx, 'lek').shuffle(N).map((x) => ({ id: x[0], w: x[0], html: x[1] })), g3 = sorted(cols.map((c) => B.GAMES.filter((g) => g.need === c.id)), 3, ctx, 'lek');
    html += table(cols, g3.map(({ c, x: g }, i) => ({ right: c, w: g.w, lead: (l, rowH, leadW) => cell(ART.gamePic(g.w, leadW - 10, rowH - 8, v + i), 'flex:1 1 0;padding:2px', `data-svk-game="${g.w}"`) })), { leadW: 128, avail: 292, headH: 82, colPx: 50, first: 1, numFrom: 0 }); ks = g3.map(({ x }) => x.w); g3.forEach(({ x: g }, i) => { say.push(`Rad ${i + 1}: ${g.ask}`); key.push(`Rad ${i + 1}, ${g.s || g.w}: ${g.need}`); });
  }
  return page('Lär ut en lek: kurragömma', html, { key: ks.length ? ks : 'v' + v, order: o.join('') }, [
    { label: 'Leken kurragömma', text: list(seq.map((x) => x.say)), aloud: true }, { label: SO, text: 'Läs hur leken går till. Bilderna ligger i fel ordning. Barnen skriver siffrorna i rutorna, så att någon som aldrig har lekt leken förstår.' + (lv === 1 ? ' I den streckade rutan ritar barnet sitt bästa gömställe.' : ' Läs sedan raderna nedan. Bilden visar leken, men en sak fattas. Barnen färglägger ringen under det som behövs till leken.') + ' Till sist går ni ut, och ett barn lär ut leken till de andra.' }, { label: 'Läs högt', text: say.join('\n'), aloud: true }, safeBox(hideSafe + (ks.includes('ha dragkamp') ? ' Linda aldrig repet runt handen eller kroppen, och släpp det inte plötsligt.' : '')), { label: FACIT, text: key.join('\n'), small: true }]);
};

/* ================================================================ K-087 Hel och halv */
/** which of the six shapes are cut through the middle: three, and in the other copy the other three places */
const seatsTruth = (ctx) => sorted([['a', 'b', 'c', 'd', 'e', 'f'], ['a', 'b', 'c', 'd', 'e', 'f']], 6, ctx, 'halv2').map((x) => x.c === 0);
const PLURAL = { 2: 'två', 3: 'tre', 4: 'fyra', 5: 'fem', 6: 'sex', 8: 'åtta', 10: 'tio' };
M.halv = (lv, rng, ctx) => {
  const say = [], key = [], offs = () => (rng.next() < 0.5 ? -1 : 1) * (0.42 + rng.next() * 0.12);
  if (lv === 1) {
    const ids = deal(Object.keys(ART.CUT), 4, ctx, 'halv1'), pos = spots(4, 2, ctx, 'halv1');
    const L = ids.map((id, i) => { const c1 = rng.pick(['v', 'h']), c2 = rng.pick(['v', 'h']), off = offs(), g = (ok) => ({ w: id + (ok ? '-halv' : '-olika'), html: (px) => ART.cutFood(id, ok ? c1 : c2, ok ? 0 : off, px) }); say.push(`Vilken bild visar ${ART.CUT[id].w} delad i två lika stora delar?`); key.push(`${ART.CUT[id].w}: ${pos[i] ? 'till höger' : 'till vänster'}`); return { opts: withRight(g(true), [g(false)], pos[i]) }; });
    return page('Hel och halv: dela i två lika delar', rows(L, { k: 2, avail: 690, picMax: 150 }), { key }, [{ label: 'Visa först', text: 'Dela ett papper eller en smörgås mitt itu inför barnen. Lägg delarna på varandra: de är lika stora. Varje del heter en halv. Två halvor blir en hel.' }, { label: SO, text: 'Läs frågan. Barnen ringar in bilden där båda delarna är lika stora. Fråga: Skulle det bli rättvist om två delade på den andra?' }, { label: LAS, text: list(say), aloud: true }, { label: FACIT, text: list(key), small: true }]);
  }
  if (lv === 2) {
    const shapes = [['cirkel', 'v'], ['cirkel', 'h'], ['cirkel', 'd'], ['kvadrat', 'v'], ['kvadrat', 'h'], ['kvadrat', 'd'], ['rektangel', 'v'], ['rektangel', 'h'], ['rektangel', 'd'], ['oval', 'v'], ['oval', 'h'], ['oval', 'd']], use = deal(shapes, 6, ctx, 'halv2', (x, out) => out.filter((o) => o[0] === x[0]).length < 2);
    const nR = 3, truth = seatsTruth(ctx), O = use.map(([s, c], i) => ({ s, c: truth[i] ? c : c === 'd' ? (use.some((q) => q[0] === s && q[1] === 'v') ? 'h' : 'v') : c, off: truth[i] ? 0 : offs() }));
    const nm = { cirkel: 'cirkeln', kvadrat: 'kvadraten', rektangel: 'rektangeln', oval: 'ovalen' };
    const html = `<div class="vk-row" data-vk-row="0" data-vk-need="${nR}" style="display:grid;grid-template-columns:1fr 1fr;grid-auto-rows:1fr;gap:12px;width:${W}px;flex:1 1 auto;min-height:680px">${O.map((x, j) => optCell(`<div style="display:flex;align-items:center;gap:12px">${num(j + 1)}${ART.cutShape(x.s, x.c, x.off, 180)}</div>`, j, { w: x.s + x.c, right: truth[j] }, 'padding:6px')).join('')}</div>`;
    const ok = O.map((x, j) => (truth[j] ? j + 1 : 0)).filter(Boolean), no = O.map((x, j) => (truth[j] ? 0 : j + 1)).filter(Boolean);
    return page('Hel och halv: vilka är delade på mitten?', html, { key: O.map((x, j) => x.s + x.c + truth[j]) }, [{ label: 'Visa först', text: 'Klipp ut en cirkel, en kvadrat och en rektangel av papper. Vik dem på mitten på olika sätt. Kvadraten går också att vika från hörn till hörn. Blir delarna lika stora? Lägg dem på varandra och känn efter.' }, { label: SO, text: 'Titta på strecket i varje figur. Barnen ringar in alla figurer som är delade i två lika stora delar. I dem färglägger de ena halvan. Säg tillsammans: ”En halv cirkel. Två halvor är en hel.”' }, { label: FACIT, text: `Delade på mitten: ${ok.map((x) => `${x} (${nm[O[x - 1].s]})`).join(', ')}.\nInte lika stora delar: ${no.join(', ')}.${O.some((x, j) => truth[j] && x.c === 'd' && x.s !== 'cirkel' && x.s !== 'kvadrat') ? '\nSnett streck i ovalen eller rektangeln: klipp längs strecket och vänd den ena delen. Då ser ni att delarna är lika stora.' : ''}`, small: true }]);
  }
  const ns = queue([4, 6, 8, 10], ctx, 'halv3').slice(0, 3), foods = deal([['päron', 'fruits/pear', 'plockat'], ['bullar', 'bakery/cinnamon_roll', 'bakat'], ['äpplen', 'fruits/apple', 'plockat'], ['kakor', 'bakery/cookie', 'bakat'], ['jordgubbar', 'fruits/strawberry', 'plockat'], ['tomater', 'vegetables/tomato', 'plockat']], 3, ctx, 'halv3');
  const blocks = ns.map((n, i) => { const [w, p, verb] = foods[i]; say.push(`Alva och Nils har ${verb} ${PLURAL[n]} ${w}. De ska dela lika. Hur många får var och en?`); key.push(`${PLURAL[n]} ${w}: ${n / 2} var`); return `<div class="vk-row" data-svk-share="${n}" data-svk-half="${n / 2}">${num(i + 1)}${cell(`<div style="display:grid;grid-template-columns:repeat(${n < 8 ? 4 : 5},54px);gap:6px;justify-content:center">${Array.from({ length: n }, () => img(p, 54, 'data-svk-again="1"')).join('')}</div>`, 'width:330px;flex-shrink:0;padding:6px')}${cell(`<div style="display:flex;flex-direction:column;gap:10px">${ART.emptyPlate(144, 74)}${ART.emptyPlate(144, 74)}</div>`, 'flex:1 1 0;padding:6px')}${cell('<span class="vk-box" data-dk-box style="width:58px;height:62px"></span>', 'width:88px;flex-shrink:0')}</div>`; }).join('');
  return page('Hälften var: dela lika mellan två', rowsZone(blocks, 3, 212), { key }, [{ label: SO, text: 'Läs räknehändelsen. Barnen drar streck från en sak i taget till de två tallrikarna: en till den ena, en till den andra. De kan också ringa in lika stora grupper. När allt är delat räknar de och skriver i rutan hur många var och en får. Lägg gärna klossar först.' }, { label: LAS, text: list(say), aloud: true }, { label: 'Fråga vidare', text: 'Vad händer om det är sju bullar? Hur kan man dela den sista? (Mitt itu: då får båda en halv till.)', small: true }, { label: FACIT, text: list(key), small: true }]);
};

/* ================================================================ K-088 Rör dig och räkna */
M.tarning = (lv, rng, ctx) => {
  const v = Math.floor(rng.next() * 8), IN = ['hoppa', 'klappa', 'stampa', 'strack', 'kna', 'boj'], YEAR = [['hösten', 'lov', 'kasta'], ['vintern', 'sno', 'spar'], ['våren', 'pol', 'gren'], ['sommaren', 'spring', 'groda']], safeIn = 'Gör plats runt varje barn. Den som använder rullstol eller hellre sitter klappar eller trummar med händerna mot benen.', safeOut = (ids) => ['Se efter att det inte ligger stenar eller annat vasst på marken.', ids.includes('lov') ? 'Titta först att ingen igelkott har krupit in i lövhögen.' : '', ids.includes('sno') ? 'Snöbollar kastar vi bara mot trädstammen, aldrig mot någon.' : ''].filter(Boolean).join(' ');
  const boxes = (n) => Array.from({ length: n }, () => '<span class="vk-box" data-dk-box data-svk-step="1" style="width:44px;height:44px"></span>').join('');
  if (lv < 3) {
    const pr = pairRng(ctx, 'tarn2'), flip = YEAR.map(() => (pr.next() < 0.5 ? 1 : 0)), turn = pairOf(ctx).p + 2 * pairOf(ctx).half, year = YEAR.map((y, i) => [y[1 + ((flip[i] + pairOf(ctx).half) % 2)], y[0]]).map((y, i, a) => a[(i + turn) % 4]), ids = lv === 1 ? deal(IN, 3, ctx, 'tarn1') : year.map((y) => y[0]), n = ids.length, rowH = Math.floor((690 - (n - 1) * 12) / n), pwid = lv === 1 ? 218 : 200;
    const ex = ids.map(() => 1 + Math.floor(rng.next() * 6));
    const html = rowsZone(ids.map((id, i) => `<div class="vk-row" data-svk-move="${id}">${num(i + 1)}${cell(ART.move(id, pwid, rowH - 14, v + i), 'flex-shrink:0;padding:5px')}${lv === 1 ? cell(ART.die(0, 80), 'width:98px;flex-shrink:0;padding:4px') + cell(`<div style="display:grid;grid-template-columns:repeat(3,44px);gap:12px">${boxes(6)}</div>`, 'flex:1 1 0;padding:8px') : cell(ART.die(0, 76), 'width:92px;flex-shrink:0;padding:4px') + cell(`<div style="display:grid;grid-template-columns:repeat(3,44px);gap:8px">${boxes(6)}</div>`, 'flex:1 1 0;padding:6px') + cell('<span class="vk-box" data-dk-box style="width:56px;height:60px"></span>', 'width:80px;flex-shrink:0')}</div>`).join(''), n, rowH, 12);
    const nm = ids.map((x) => ART.MOVE[x].w);
    return page(lv === 1 ? 'Rör dig och räkna: inne' : 'Rör dig och räkna: ute hela året', html, { key: ids.join('-'), v: 'v' + v }, [
      { label: 'Det behövs', text: 'En tärning till varje par, gärna en stor av skumgummi, och en penna.' + (lv === 2 ? ' Sidan räcker hela året: ' + year.map((y, i) => `rad ${i + 1} hör till ${y[1]}`).join(', ') + '. Fäst den på ett skrivunderlägg.' : '') },
      { label: SO, text: `Ett barn slår tärningen och ritar prickarna på den tomma tärningen. Alla gör rörelsen så många gånger och räknar högt tillsammans. Sedan färglägger barnet en ruta för varje gång${lv === 2 ? ' och skriver talet i den sista rutan' : ''}. Rad för rad: ${nm.join('; ')}.` + (lv === 1 ? ' Vilken rörelse gjorde ni flest gånger?' : ''), aloud: false }, { label: 'Säkerhet', text: lv === 1 ? safeIn : safeOut(ids), small: true },
      { label: FACIT, text: 'Alla slår olika tal, så här är bara ett exempel:\n' + ids.map((x, i) => `${i + 1}. Tärningen visar ${ex[i]}: ${ex[i]} ${ex[i] === 1 ? 'prick och 1 färglagd ruta' : `prickar och ${ex[i]} färglagda rutor`}${lv === 2 ? `, talet ${ex[i]}` : ''}`).join('\n'), small: true }]);
  }
  const ids = deal(IN.concat(['pol', 'spring']), 4, ctx, 'tarn3'), ex = []; while (ex.length < 4) { const a = 1 + Math.floor(rng.next() * 6), b = 1 + Math.floor(rng.next() * 6); if (!ex.some((x) => x[0] + x[1] === a + b)) ex.push([a, b]); }
  const best = ex.reduce((m, x, i) => (x[0] + x[1] > ex[m][0] + ex[m][1] ? i : m), 0);
  const html = rowsZone(ids.map((id, i) => `<div class="vk-row" data-svk-move="${id}">${num(i + 1)}${cell(ART.move(id, 210, 146, v + i), 'flex-shrink:0;padding:5px', 'data-svk-most="1"')}${cell(`${ART.die(0, 88)}${word('+')}${ART.die(0, 88)}${word('=')}<span class="vk-box" data-dk-box style="width:74px;height:74px"></span>`, 'flex:1 1 0;gap:10px;padding:6px')}</div>`).join(''), 4, 162, 12);
  return page('Rör dig och räkna: två tärningar', html, { key: ids.join('-'), v: 'v' + v }, [
    { label: 'Det behövs', text: 'Två tärningar till varje par och en penna.' }, { label: SO, text: `Ett barn slår båda tärningarna och ritar prickarna. Hur många är det tillsammans? Barnet skriver talet i rutan. Alla gör rörelsen så många gånger och räknar högt. Rad för rad: ${ids.map((x) => ART.MOVE[x].w).join('; ')}. Till sist ringar barnen in bilden av rörelsen de gjorde flest gånger. Blev det lika många på två rader ringar de in båda.` }, { label: 'Säkerhet', text: safeIn + (ids.includes('pol') || ids.includes('spring') ? ' Inne låtsas ni att det finns en pöl eller ett träd på golvet.' : ''), small: true },
    { label: FACIT, text: 'Alla slår olika tal, så här är bara ett exempel:\n' + ex.map((x, i) => `${i + 1}. ${x[0]} ${x[0] === 1 ? 'prick' : 'prickar'} och ${x[1]} ${x[1] === 1 ? 'prick' : 'prickar'}: ${x[0] + x[1]}`).join('\n') + `\nFlest gånger: rad ${best + 1}.`, small: true }]);
};
return M;
};
module.exports = make(require('../../../data/literacy/sv-lit-k.js'), require('./_sv-lit-k-kit.js'));
Object.defineProperty(module.exports, 'make', { value: make, enumerable: false });
