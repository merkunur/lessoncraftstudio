/**
 * _sv-lit-k-modes-a.js: the Swedish pages of batch sv-lit-k, part A: listening, sounds, rhymes, words, tales. One function a
 * page: (level 1-3, rng) -> { html, meta: { key }, extraPages: [the page "Till läraren"] }. Words: data/literacy/sv-lit-k.js.
 */
'use strict';
/** make(bank, kit): another language makes its own pages with its own bank (and its own kit, where the words differ) */
const make = (B, K) => {
const { ART, W, T, esc, pic, cell, num, label, small, word, svgBox, line, rowsZone, box, places, take, tries, deal, spots, sorted, pairRng, deranged, queue, pairOf, signsFor, leadSign, signSay, notInOrder, nth, orders, optCell, withRight, rows, leadPic, leadPair, table, draw, drawRow, NUMW, numOpts, numSign, face, list, SO, LAS, FACIT, page } = K;
const M = {};
const pw = (p) => ({ w: p[0], pic: p[1] });
/** the pictures of a page differ: a test for deal */
const apart = (pics) => (x, out) => { const mine = pics(x); return new Set(mine).size === mine.length && !out.some((o) => pics(o).some((p) => mine.includes(p))); };
/** the names of the pictures the child chooses from, row by row (a band may look like a bow) */
const names = (L) => ({ label: 'Säg först vad bilderna heter', text: L.map((r, i) => `Rad ${i + 1}: ${r.opts.map((o) => o.w).join(', ')}.`).join(' '), small: true });

/* ================================================================ K-903 Vad är det som låter? */
M.ljud = (lv, rng, ctx) => {
  const n = lv === 2 ? 5 : 4, k = lv === 1 ? 2 : lv === 2 ? 3 : 4, tag = 'ljud' + lv, hiss = (a, b) => ['regn', 'orm'].every((w) => [a.w, b.w].includes(w));
  const pos = spots(n, k, ctx, tag), asked = deal(B.SOUNDS, lv === 3 ? 12 : n, ctx, tag, (x, out) => lv === 3 || !out.some((o) => o.g === x.g), (h) => lv !== 2 || [2, 3].includes(h.filter((x) => x.kind === 'sak').length));
  return tries(() => {
    const used = new Set(lv < 3 ? asked.map((x) => x.pic) : []), say = [], key = [], L = [], other = (q) => (x, out) => q.concat(out).every((y) => y.g !== x.g && !hiss(x, y));
    if (lv < 3) asked.forEach((x, i) => { const o = take(B.SOUNDS, k - 1, rng, used, (y, out) => (lv === 1 ? y.kind !== x.kind : y.kind === x.kind) && other([x])(y, out)); L.push({ opts: withRight(x, o, pos[i]) }); say.push(x.say); key.push(x.w); });
    else for (let i = 0; i < n; i++) {
      const [a, b] = take(asked, 2, rng, used, other([])), rest = take(B.SOUNDS.filter((x) => !asked.includes(x)), 2, rng, used, other([a, b])), four = rng.shuffle([a, b].concat(rest)), at = [a, b].map((x) => four.indexOf(x));
      if (i && L[i - 1].opts.every((o, j) => o.right === at.includes(j))) throw new Error('clash');
      say.push(`Först: ${a.say} Sedan: ${b.say}`); key.push(`först ${a.w} (1), sedan ${b.w} (2)`); L.push({ need: 2, opts: four.map((x, j) => ({ ...x, right: at.includes(j), order: at.indexOf(j) + 1 })) });
    }
    const html = rows(L, { k, avail: 690, picMax: lv === 1 ? 128 : 100, under: lv === 3 ? () => box : null });
    return page('Vad är det som låter?', html, { key }, [
      { label: SO, text: 'Be barnen blunda. Härma ljudet så gott du kan, eller spela upp ett riktigt ljud. Läs inte det som står inom parentes, det är till dig. Barnen öppnar ögonen, ' + (lv === 3 ? 'lyssnar en gång till och skriver 1 i rutan under det som lät först och 2 under det som lät sedan. Två bilder blir över.' : 'ringar in det som låter så och säger vad det är.') + ' Låt sedan barnen härma ljudet. Avsluta med att alla är alldeles tysta en minut: Vad hör vi i vårt rum?' },
      { label: LAS, text: list(say), aloud: true }, { label: FACIT, text: list(key), small: true }]);
  });
};

/* ================================================================ K-934 Lyssna och gör: tre saker i rad */
M.steg = (lv, rng, ctx) => {
  const n = lv === 3 ? 4 : 5, s = lv === 1 ? 2 : 3, used = new Set(), say = [], key = [], L = [], lead = s === 2 ? ['Först', 'Sedan'] : ['Först', 'Sedan', 'Sist'];
  const out = spots(n, 4, ctx, 'steg' + lv), asked0 = deal(B.THINGS.map(pw), 8, ctx, 'steg' + lv);
  for (let i = 0; i < n; i++) {
    const four = take(i === 0 ? asked0 : B.THINGS.map(pw), 4, rng, used), marks = rng.shuffle(B.MARKS.slice()).slice(0, s);
    const t = rng.shuffle([0, 1, 2, 3].filter((x) => x !== out[i])).slice(0, s);
    say.push(t.map((x, j) => `${lead[j]}: ${marks[j].say(four[x].w)}.`).join(' ')); key.push(t.map((x, j) => marks[j].key(four[x].w)).join(', '));
    L.push({ need: s, opts: four.map((x, j) => ({ ...x, right: t.includes(j), order: t.includes(j) ? t.indexOf(j) + 1 : 0 })) });
  }
  let html = rows(L, { k: 4, avail: lv === 3 ? 510 : 690, picMax: 96, under: () => box });
  if (lv === 3) {
    const four = take(B.THINGS.map(pw), 4, rng, used);
    html += `<div data-svk-partner="1" style="display:flex;flex-direction:column;gap:5px;width:${W}px;flex:1 1 auto">${small('Nu bestämmer du! Säg två saker som en kompis ska göra här.')}<div class="vk-row" style="flex:1 1 auto;min-height:140px">${four.map((x) => cell(pic(x.pic, 84) + box, 'flex:1 1 0;flex-direction:column;gap:6px;padding:4px', 'data-vk-look="1"')).join('')}</div></div>`;
  }
  const warm = deal(lv === 1 ? B.BODY2 : B.BODY3, 3, ctx, 'kropp' + lv), title = lv === 1 ? 'Lyssna och gör: först och sedan' : 'Lyssna och gör: först, sedan och sist';
  return page(title, html, { key }, [
    { label: 'Börja med kroppen', text: 'Säg hela uppmaningen en gång. Barnen väntar tills du är klar och gör sedan allt i rätt ordning:\n' + warm.join('\n'), aloud: true },
    { label: SO, text: `Barnen har en penna. Säg vad de fyra bilderna heter. Läs hela raden en gång. Barnen väntar med pennan i luften tills du har läst klart. Sedan gör de ${s === 2 ? 'två' : 'tre'} saker, i rätt ordning. Läs om en gång om det behövs.` + (lv === 3 ? ' I den sista rutan säger ett barn själv två saker till en kompis: ”Först …, sedan …”' : '') },
    { label: LAS, text: list(say), aloud: true }, { label: FACIT, text: list(key), small: true }]);
};

/* ================================================================ K-910 Ramsor */
M.ramsor = (lv, rng, ctx) => tries(() => {
  const n = lv === 1 ? 3 : 4, k = lv === 1 ? 2 : lv === 2 ? 3 : 4, pos = spots(n, k, ctx, 'rams' + lv), rp = (x) => [x.lead[1], x.ans[1]];
  const asked = deal(B.RHYMES, n, ctx, 'rams' + lv, (x, out) => apart(rp)(x, out) && !out.some((a) => a.r === x.r)), used = new Set(asked.flatMap(rp));
  const pool = B.RHYMES.flatMap((x) => [{ ...pw(x.lead), r: x.r }, { ...pw(x.ans), r: x.r }]), key = [], say = [];
  const L = asked.map((x, i) => {
    const o = take(pool, k - 1, rng, used, (y, out) => y.r !== x.r && !out.some((q) => q.r === y.r));
    say.push(`${x.v[0]} ${x.v[1]}`); key.push(`${x.lead[0]} – ${x.ans[0]}`);
    return { lead: leadPic(x.lead[1]), opts: withRight(pw(x.ans), o, pos[i]) };
  });
  const c = nth(B.CLAP, ctx, 1, lv), four = c.lines.length === 4;
  const clap = `<div data-svk-clap="1" style="display:flex;flex-direction:column;gap:6px;width:${W}px;flex-shrink:0">${small('En prick, en klapp')}${[0, 1].map(() => `<div style="display:flex;gap:26px;justify-content:center">${[0, 1, 2, 3].map((j) => `<span data-dk-box style="width:52px;height:52px;border-radius:50%;background:${j % 2 ? '#FBE3D8' : T.tealSoft};border:2.5px solid ${T.ink};box-sizing:border-box;display:block"></span>`).join('')}</div>`).join('')}</div>`;
  const html = clap + rows(L, { k, leadW: 118, avail: 545, picMax: lv === 1 ? 120 : 100 });
  return page('Ramsor: klappa takten och hitta rimmet', html, { key: key.concat([c.t]) }, [
    { label: 'Klappa takten', text: `Säg ramsan långsamt, fyra klappar på varje rad (den fjärde är ofta en tyst paus). Barnen klappar och lägger sedan fingret på en prick för varje klapp. ${four ? 'Efter två rader börjar de om från den första pricken.' : 'Säg ramsan flera gånger.'}\n${c.lines.join('\n')}\n(${c.t}: ${c.about}.)`, aloud: true },
    { label: SO, text: 'Peka på bilden först i raden och säg vad den heter. Läs versen och stanna före det sista ordet. Barnen ringar in bilden som rimmar. Säg sedan hela versen tillsammans.' + (lv === 3 ? ' Till sist hittar barnen på ett eget rim till en av bilderna. Det får vara ett tokord!' : '') },
    { label: LAS, text: list(say), aloud: true }, { label: FACIT, text: list(key), small: true }]);
});

/* ================================================================ K-940 Vad händer sedan? */
/** k wrong pictures for every story so that no picture comes twice on the page; null when there is no way */
function wrongs(ps, k, rng, i = 0, used = new Set(ps.flatMap((p) => [p.clue, p.right[1]]))) {
  if (i === ps.length) return [];
  const pool = rng.shuffle(ps[i].wrong.slice()), sets = k === 1 ? pool.map((x) => [x]) : pool.flatMap((a, x) => pool.slice(x + 1).map((b) => [a, b]));
  for (const set of sets) { if (set.some((q) => used.has(q[1]))) continue; const rest = wrongs(ps, k, rng, i + 1, new Set([...used, ...set.map((q) => q[1])])); if (rest) return [set].concat(rest); }
  return null;
}
M.gissa = (lv, rng, ctx) => {
  const n = lv === 3 ? 3 : 4, k = lv === 1 ? 2 : 3, tag = 'gissa' + lv, pos = spots(n, k, ctx, tag), signs = signsFor(n, ctx, tag);
  const asked = deal(B.PREDICT.filter((p) => p.lv === lv), n, ctx, tag, apart((p) => [p.clue, p.right[1]].filter(Boolean)), (half) => wrongs(half, k - 1, { shuffle: (a) => a }));
  const W1 = wrongs(asked, k - 1, rng), say = [], key = [];
  const L = asked.map((p, i) => { say.push(`${p.read} ${p.q}`); key.push(`${p.right[0]} (ledtråd: ${p.hint})`); return { lead: lv === 3 ? leadSign(signs[i]) : leadPic(p.clue), opts: withRight(pw(p.right), rng.shuffle(W1[i].map(pw)), pos[i]) }; });
  const html = rows(L, { k, leadW: lv === 3 ? 84 : 120, avail: lv === 3 ? 410 : 690, picMax: 118 }) + (lv === 3 ? drawRow(['Så börjar min berättelse', 'Sedan händer det här'], 260) : '');
  return page('Vad händer sedan? Gissa och leta ledtrådar', html, { key }, [
    { label: SO, text: (lv === 3 ? 'Här finns ingen ledtråd på bild. Alla ledtrådar finns i orden, så läs långsamt.' : 'Bilden först i raden är en ledtråd. Det finns fler i orden.') + ' Läs början av berättelsen och stanna efter frågan. Låt barnen gissa högt: ”Vad tror du? Hur vet du det?” Sedan ringar de in den bild som passar bäst med alla ledtrådarna.' + (lv === 3 ? ' Nederst ritar barnet en egen början till vänster. En kompis gissar vad som händer. Sedan ritar barnet fortsättningen till höger.' : '') },
    { label: LAS, text: list(lv === 3 ? say.map((x, i) => signSay(signs[i], x)) : say), aloud: true }, { label: FACIT, text: list(key), small: true }]);
};

/* ================================================================ K-941 Återberätta sagan */
const WHERE = { början: 'början', mitten: 'mitten', slutet: 'slutet' };
M.saga = (lv, rng, ctx) => {
  const all = ART.TALE, { p, half } = pairOf(ctx), mids = [[1, 3], [2, 4], [1, 4], [2, 3], [1, 2], [3, 4]];
  const seq = lv === 1 ? [all[0], all[1 + ((2 * p + half) % 4)], all[5]] : lv === 2 ? [all[0], ...nth(mids, ctx).map((m) => all[m]), all[5]] : all.slice();
  // no picture lies at its own place already
  const der = deranged(seq.length), shown = lv === 1 ? der[(half + Math.floor(p / 2)) % 2] : nth(der, ctx, lv === 2 ? 2 : 97), cols = 2, R = Math.ceil(seq.length / cols);
  const pw0 = Math.floor((W - 12) / 2) - 14, ph = Math.min(lv === 1 ? 268 : 205, Math.floor((690 - (R - 1) * 12) / R) - 68);
  const cells = shown.map((ix, j) => optCell(ART.talePanel(seq[ix].id, pw0, ph) + box, j, { w: seq[ix].id, right: true, order: ix + 1 }, 'flex-direction:column;gap:6px;padding:5px'));
  let html = `<div class="vk-row" data-vk-row="0" data-vk-need="${seq.length}" style="display:grid;grid-template-columns:repeat(2,1fr);grid-auto-rows:${ph + 66}px;gap:12px;width:${W}px;flex-shrink:0">${cells.join('')}${lv === 1 ? draw('Min bild ur sagan', 200, 100) : ''}</div>`;
  if (lv === 2) html += draw('Min bild ur sagan', 110);
  const key = seq.map((x, i) => `${i + 1}: ${x.say} (${WHERE[x.part]})`);
  return page('Återberätta sagan om pannkakan', html, { key: seq.map((x) => x.id), order: shown.map((x) => x + 1).join('') }, [
    { label: 'Berätta sagan (en gammal norsk folksaga i ny berättelse)', text: B.PANNKAKAN, aloud: true, small: true },
    { label: SO, text: 'Berätta sagan en gång utan bilderna. Titta sedan på bilderna: Vad hände först? Barnen skriver 1 i rutan under det som hände först, 2 under nästa bild och så vidare.' + (lv === 1 ? ' I den streckade rutan ritar barnet själv något ur sagan. Sedan pekar det på bilderna och berättar: ”I början …, i mitten …, på slutet …”' : ' Sedan återberättar barnet sagan för en kompis med hjälp av bilderna: ”I början …, sedan …, på slutet …”') },
    { label: FACIT, text: key.join('\n'), small: true }]);
};

/* ================================================================ K-943 Två sagor */
M.tvasagor = (lv, rng, ctx) => {
  const C = [{ id: 'P', w: 'Pannkakan', html: (px) => ART.pancake(px) }, { id: 'R', w: 'Den stora rovan', html: (px) => ART.turnip(px) }, { id: 'B', w: 'i båda sagorna', html: (px) => ART.both(px) }];
  const cols = lv === 1 ? C.slice(0, 2) : C, n = lv === 2 ? 6 : 5, key = [], turn = pairOf(ctx).p % 2, sizes = [[[3, 2], [2, 3]], [[3, 2, 1], [2, 3, 1]], [[2, 2, 1], [2, 2, 1]]][lv - 1];
  const L = sorted(cols.map((c) => B.COMPARE.filter((o) => o.in === c.id)), n, ctx, 'tva' + lv, { sizes: turn ? sizes.slice().reverse() : sizes }).map(({ c, x }) => { key.push(`${x.w}: ${cols[c].w} (${x.why})`); return { lead: leadPic(x.pic), right: c, w: x.w }; });
  const html = table(cols, L, { leadW: 120, avail: lv === 3 ? 490 : 690, headH: 116, colPx: 70 }) + (lv === 3 ? drawRow(['Så slutar Pannkakan', 'Så slutar Den stora rovan'], 185) : '');
  return page('Två sagor: vad är lika och vad är olika?', html, { key }, [
    { label: 'Sagorna', text: 'Berätta båda sagorna, gärna på olika dagar.\nPannkakan (norsk folksaga)\n' + B.PANNKAKAN + '\nDen stora rovan (rysk folksaga)\n' + B.ROVAN, aloud: true, small: true },
    { label: SO, text: 'Säg vad bilden först i raden visar. Var den med i Pannkakan' + (lv === 1 ? ' eller i Den stora rovan' : ', i Den stora rovan eller i båda sagorna') + '? Barnen färglägger ringen under rätt saga.' + (lv === 3 ? ' Nederst ritar de hur sagorna slutar. Vad är lika i båda? (Någon äter sig mätt.) Vad är olika? (Pannkakan rullar ensam. Alla hjälps åt att dra upp rovan.)' : ' Prata om vad som är lika och vad som är olika: Vilka hjälps åt? Vem är ensam?') },
    { label: FACIT, text: list(key), small: true }]);
};

/* ================================================================ K-928 Gåtor */
M.gator = (lv, rng, ctx) => tries(() => {
  const n = lv === 3 ? 3 : lv === 1 ? 4 : 5, k = lv === 1 ? 2 : lv === 2 ? 3 : 4, tag = 'gata' + lv, pos = spots(n, k, ctx, tag), say = [], key = [], near = (h) => { const mine = new Set(h.map((r) => r.pic)); return new Set(h.flatMap((r) => r.near.map((q) => q[1]))).size === 3 * n && h.every((r) => r.near.every((q) => !mine.has(q[1]))); };
  const asked = deal(B.RIDDLES, n, ctx, tag, () => true, lv === 3 ? near : () => true), used = new Set(asked.map((r) => r.pic));
  const L = asked.map((r, i) => { const o = take(r.near.map(pw), k - 1, rng, used); say.push(r.clues.join('\n    ') + (r.thing ? '\n    Vad är jag?' : '\n    Vem är jag?')); key.push(r.w); return { opts: withRight(r, o, pos[i]) }; });
  const html = rows(L, { k, avail: lv === 3 ? 440 : 690, picMax: lv === 1 ? 128 : 112 }) + (lv === 3 ? draw('Min egen gåta: Vem eller vad är jag?', 235) : '');
  return page('Gåtor: vem eller vad är jag?', html, { key }, [
    { label: SO, text: 'Säg vad bilderna i raden heter. Läs gåtan långsamt, en ledtråd i taget, och vänta lite efter varje: Vilka bilder kan det fortfarande vara? Först när alla ledtrådar är lästa ringar barnen in svaret.' + (lv === 3 ? ' Nederst ritar barnet något eller någon och gör en egen gåta: Hur ser jag ut? Vad kan jag? Var finns jag? De andra gissar.' : '') },
    { label: LAS, text: list(say), aloud: true, small: true }, { label: FACIT, text: key.map((x, i) => `${i + 1}. ${x}`).join('  ·  '), small: true }]);
});

/* ================================================================ K-944 Dockteater */
M.dockteater = (lv, rng, ctx) => {
  const P = B.PLAYERS;
  if (lv === 1) {
    const non = deal(B.NOT_PLAYERS.map(pw), 4, ctx, 'docka1'), all = rng.shuffle(P.map((p) => ({ pic: p.pic, w: p.w, right: true })).concat(non));
    const html = `<div class="vk-row" data-vk-row="0" data-vk-need="5" style="display:grid;grid-template-columns:repeat(3,1fr);grid-auto-rows:1fr;gap:12px;width:${W}px;flex:1 1 auto;min-height:640px">${all.map((o, j) => optCell(pic(o.pic, 150), j, o, 'padding:6px')).join('')}</div>`;
    return page('Dockteater: vilka är med?', html, { key: ['pannkakan, gumman, tuppen, ankan och grisen'], not: non.map((x) => x.w).sort() }, [
      { label: 'Spela sagan med dockor eller pappersfigurer', text: B.PANNKAKAN, aloud: true, small: true }, { label: SO, text: 'Spela sagan för barnen. Efteråt ringar de in alla som var med. Fråga: Vem kom först? Vem kom sist? Låt sedan barnen låna dockorna och säga något som figuren säger.' },
      { label: FACIT, text: `Med i sagan: pannkakan, gumman, tuppen, ankan och grisen.\nInte med: ${non.map((x) => x.w).join(', ')}.\nGummans barn är också med i sagan, men de finns inte på sidan.`, small: true }]);
  }
  // no line begins with the sound of an animal: what is said gives the figure away, not kuckeliku
  const tag = 'docka' + lv, n = lv === 2 ? 6 : 5, who = pairRng(ctx, tag).shuffle(P.slice()).slice(0, lv === 2 ? 3 : 5), cols = who.map((p) => ({ id: p.id, w: p.w, html: (px) => pic(p.pic, px) })), signs = signsFor(n, ctx, tag), say = [], key = [];
  const L = sorted(who.map((p) => p.lines), n, ctx, tag).map(({ c, x }, i) => { say.push(signSay(signs[i], `”${x}”`)); key.push(who[c].w); return { right: c, w: who[c].id, lead: leadSign(signs[i]) }; });
  const html = table(cols, L, { leadW: 78, avail: lv === 3 ? 490 : 690, headH: 116, colPx: 74 }) + (lv === 3 ? draw('Min docka till teatern', 185) : '');
  return page('Dockteater: vem säger vad?', html, { key }, [
    { label: SO, text: 'Berätta eller spela först sagan om pannkakan (nedan). Peka på bilden först i raden, säg till exempel ”raden med stjärnan”, och läs repliken med din vanliga röst. Alla repliker finns inte i sagan: Vem kan ha sagt så? Hur vet du det? Barnen färglägger ringen under figuren. Efteråt säger alla repliken med figurens röst.' + (lv === 3 ? ' Nederst ritar barnet sin docka till teatern. Klipp ut och tejpa på en glasspinne, och spela!' : '') },
    { label: LAS, text: list(say), aloud: true }, { label: FACIT, text: list(key), small: true }, { label: 'Sagan om pannkakan', text: B.PANNKAKAN, small: true }]);
};

/* ================================================================ K-904 Långa ord och korta ord */
M.ordlangd = (lv, rng, ctx) => {
  const used = new Set(), key = [], say = [], half = (name, m, test) => deal(B.WORDLEN.filter(test), m, ctx, 'langd' + lv + name), by = (s) => B.WORDLEN.filter((x) => x.s === s);
  const st = (x) => `${x.w} (${x.s})`;
  if (lv === 3) {
    const L = [], col = [half('a', 5, (x) => x.s === 1), half('b', 5, (x) => x.s === 2), half('c', 5, (x) => x.s > 2)], ord = queue(orders(3), ctx, 'langd3');
    for (let i = 0; i < 5; i++) { const three = col.map((c) => c[i]), o = ord[i]; L.push({ need: 3, opts: o.map((ix) => ({ ...three[ix], right: true, order: ix + 1 })) }); say.push(o.map((ix) => three[ix].w).join(', ')); key.push(three.map((x, j) => `${j + 1} ${st(x)}`).join(', ')); }
    return page('Långa ord och korta ord', rows(L, { k: 3, avail: 690, picMax: 92, under: () => box }), { key }, [
      { label: SO, text: 'Läs de tre orden i raden. Barnen säger dem själva och klappar stavelserna. De skriver 1 under det kortaste ordet, 2 under det som är längre och 3 under det längsta. Kom ihåg: det är ordet vi mäter, inte saken. En sjö är jättestor, men ordet sjö är kort!' }, { label: LAS, text: list(say), aloud: true }, { label: 'Facit (antal stavelser)', text: list(key), small: true }]);
  }
  const n = lv === 1 ? 5 : 6, k = lv === 1 ? 2 : 3, pos = spots(n, k, ctx, 'langd' + lv), L = [], longs = half('a', n, (x) => x.s > 2), shorts = lv === 1 ? half('b', n, (x) => x.s === 1) : [];
  for (let i = 0; i < n; i++) {
    const long = longs[i], sh = lv === 1 ? [shorts[i]] : rng.shuffle([take(by(1), 1, rng, used)[0], take(by(i % 2 ? 1 : 2), 1, rng, used)[0]]);
    const opts = withRight(long, sh, pos[i]); L.push({ opts }); say.push(opts.map((x) => x.w).join(', ')); key.push(`${long.w} (${long.s} stavelser)`);
  }
  return page('Långa ord och korta ord', rows(L, { k, avail: 690, picMax: 110 }), { key }, [
    { label: SO, text: `Läs orden i raden. Barnen säger dem själva och klappar stavelserna. Sedan ringar de in det ${lv === 1 ? 'långa' : 'längsta'} ordet. Kom ihåg: det är ordet vi mäter, inte saken. En sjö är jättestor, men ordet sjö är kort. En tusenfoting är liten, men ordet är långt!` }, { label: LAS, text: list(say), aloud: true }, { label: FACIT, text: list(key), small: true }]);
};

/* ================================================================ K-915 Två ord blir ett nytt ord */
M.sammansatt = (lv, rng, ctx) => tries(() => {
  const n = lv === 2 ? 5 : 4, k = lv === 1 ? 2 : 3, pos = spots(n, k, ctx, 'samman' + lv), parts = (c) => [c.pic, c.a[1], c.b[1]], asked = deal(B.COMPOUNDS, n, ctx, 'samman' + lv, apart(parts)), used = new Set(asked.flatMap(parts));
  const key = [], say = [];
  const L = asked.map((c, i) => {
    const kin = (o) => o.a[0] === c.a[0] || o.b[0] === c.b[0];
    const o = lv === 3 ? (() => { const q = B.COMPOUNDS.filter((x) => x !== c && kin(x) && !used.has(x.pic)); const one = q.length ? take(q, 1, rng, used) : []; return rng.shuffle(one.concat(take(B.COMPOUNDS, k - 1 - one.length, rng, used, (x) => x !== c))); })() : take(B.COMPOUNDS, k - 1, rng, used, (x) => x !== c && !kin(x));
    say.push(`${c.a[0]} … ${c.b[0]}. Vad blir det?`); key.push(`${c.a[0]} + ${c.b[0]} = ${c.w}`);
    return { lead: leadPair(c.a[1], c.b[1]), opts: withRight(c, o, pos[i]) };
  });
  const html = rows(L, { k, leadW: lv === 1 ? 250 : 230, avail: lv === 3 ? 490 : 690, picMax: 116 }) + (lv === 3 ? drawRow(['Mitt första ord', 'Mitt andra ord', 'Det nya ordet'], 185) : '');
  return page('Två ord blir ett nytt ord', html, { key }, [names(L),
    { label: SO, text: 'Peka på de två första bilderna och säg orden var för sig med en liten paus mellan. Barnen säger dem fort efter varandra och hör det nya ordet. De ringar in bilden av det.' + (lv === 3 ? ' Se upp: några av bilderna delar ett ord med svaret! Nederst gör barnet ett eget sammansatt ord och ritar det. Det får vara ett påhittat ord.' : ' Prata om orden: Varför heter det så?') },
    { label: LAS, text: list(say), aloud: true }, { label: FACIT, text: list(key), small: true }]);
});

/* ================================================================ K-912 Ordlekar */
M.stavelser = (lv, rng, ctx) => tries(() => {
  const n = lv === 2 ? 5 : 4, k = lv === 1 ? 2 : 3, pos = spots(n, k, ctx, 'ordlek' + lv), key = [], say = [];
  if (lv === 3) {
    const sp = (s) => [s.from[1], s.to[1], s.near[1]], asked = deal(B.SWAP, n, ctx, 'ordlek3', apart(sp)), used = new Set(asked.flatMap(sp));
    const L = asked.map((s, i) => { const o = [pw(s.near)].concat(take(B.COMPOUNDS, 1, rng, used, (c) => ![s.from[0], s.to[0]].includes(c.w))); say.push(`Säg ${s.from[0]}. Byt ut ${s.out} mot ${s.in}. Vad blir det?`); key.push(`${s.from[0]} blir ${s.to[0]}`); return { lead: leadPic(s.from[1]), opts: withRight(pw(s.to), rng.shuffle(o), pos[i]) }; });
    return page('Ordlekar: byt ut en del', rows(L, { k, leadW: 130, avail: 690, picMax: 124 }), { key }, [names(L),
      { label: SO, text: 'Peka på bilden först i raden. Säg ordet tillsammans. Säg sedan vad som ska bytas ut. Barnen säger det nya ordet och ringar in bilden av det. Visa gärna med två klossar: ta bort den ena och lägg dit en i en annan färg.' }, { label: LAS, text: list(say), aloud: true }, { label: FACIT, text: list(key), small: true }]);
  }
  const pool = lv === 1 ? B.TAKEAWAY.filter((t) => t.gone === t.c.a) : B.TAKEAWAY;
  const tp = (t) => [t.c.pic, t.gone[1], t.left[1]], asked = deal(pool, n, ctx, 'ordlek' + lv, apart(tp)), used = new Set(asked.flatMap(tp));
  const others = B.COMPOUNDS.flatMap((c) => [pw(c.a), pw(c.b)]);
  const L = asked.map((t, i) => { const o = [pw(t.gone)].concat(k > 2 ? take(others, 1, rng, used) : []); say.push(`Säg ${t.c.w}. Säg det en gång till, men utan ${t.gone[0]}. Vad blir kvar?`); key.push(`${t.c.w} utan ${t.gone[0]}: ${t.left[0]}`); return { lead: leadPic(t.c.pic), opts: withRight(pw(t.left), rng.shuffle(o), pos[i]) }; });
  return page('Ordlekar: vad blir kvar?', rows(L, { k, leadW: 130, avail: 690, picMax: 118 }), { key }, [names(L),
    { label: SO, text: 'Peka på bilden först i raden. Säg hela ordet tillsammans. Säg det sedan utan den ena delen. Barnen ringar in bilden av det ord som blir kvar.' + (lv === 1 ? ' På den här sidan tar vi alltid bort början av ordet.' : ' Lyssna noga: ibland försvinner början, ibland slutet.') }, { label: LAS, text: list(say), aloud: true }, { label: FACIT, text: list(key), small: true }]);
});

/* ================================================================ K-916 En kloss för varje ljud */
const soundBox = (o) => `<span class="vk-box" data-dk-box data-svk-sound="1"${o || ''} style="width:48px;height:48px"></span>`;
M.klossar = (lv, rng, ctx) => tries(() => {
  const used = new Set(), key = [], say = [], blocks = [];
  // level 1: count 3 or 4 sounds, level 2: where is the sound, level 3: count 4 or 5 sounds
  if (lv !== 2) {
    const n = 5, total = lv === 1 ? 5 : 6, few = lv === 1 ? 3 : 4, list5 = sorted([few, few + 1].map((q) => B.PHON.filter((x) => x.n === q)), n, ctx, 'kloss' + lv, { sizes: [[3, 2], [2, 3]] });
    list5.forEach(({ x: w }, i) => { key.push(`${w.w}: ${w.n} ljud (${w.w.split('').join('-')})`); say.push(w.w); blocks.push(`<div class="vk-row" data-svk-soundrow="${i}" data-svk-count="${w.n}" data-vk-w="${esc(w.w)}">${num(i + 1)}${cell(pic(w.pic, 102), 'width:128px;flex-shrink:0;padding:4px', 'data-vk-look="1"')}${cell(Array.from({ length: total }, () => soundBox()).join(''), 'flex:1 1 0;gap:12px;padding:4px')}</div>`); });
    return page('En kloss för varje ljud', rowsZone(blocks.join(''), n, 114), { key }, [
      { label: SO, text: 'Barnen har ' + total + ' klossar eller knappar var. Säg ordet långsamt, som om det var av gummi: ssss-oooo-llll. Barnen säger efter och skjuter in en kloss i en ruta för varje ljud de hör, från vänster till höger. Sedan tar de bort klossarna och färglägger lika många rutor. Alla rutor behövs inte. Säg bokstavsljudet (sss), inte bokstavens namn (ess).' },
      { label: LAS, text: list(say), aloud: true }, { label: FACIT, text: list(key), small: true }]);
  }
  const n = 6, pos = spots(n, 3, ctx, 'kloss2'), mine = deal(B.PHON, 13, ctx, 'kloss2'), SAID = { a: 'a', o: 'o', u: 'u', i: 'i', å: 'å', ä: 'ä', y: 'y', e: 'e', l: 'lll', m: 'mmm', n: 'nnn', r: 'rrr', s: 'sss', f: 'fff', v: 'vvv', t: 't', k: 'k', b: 'b', d: 'd', g: 'g', p: 'p', h: 'h' };
  // the o of ost and tomat sounds like å: never asked for
  const askable = (x, j) => x.w.split(x.w[j]).length === 2 && !(x.w[j] === 'o' && ['ost', 'tomat'].includes(x.w));
  const L = pos.map((p, i) => {
    const [w] = take(mine, 1, rng, used, (x) => { const at = p === 0 ? 0 : p === 2 ? x.n - 1 : -1; return at >= 0 ? askable(x, at) : Array.from({ length: x.n - 2 }, (_, j) => j + 1).some((j) => askable(x, j)); });
    const mids = Array.from({ length: w.n - 2 }, (_, j) => j + 1).filter((j) => askable(w, j)), at = p === 0 ? 0 : p === 2 ? w.n - 1 : rng.pick(mids), c = w.w[at];
    say.push(`${w.w}. Var hör du ${SAID[c]}?`); key.push(`${w.w}: ${c} är ljud nummer ${at + 1} av ${w.n}`);
    return `<div class="vk-row" data-vk-row="${i}" data-vk-need="1" data-svk-target="${c}" data-vk-w="${esc(w.w)}">${num(i + 1)}${cell(pic(w.pic, 88), 'width:112px;flex-shrink:0;padding:4px', 'data-vk-look="1"')}${cell([...w.w].map((x, j) => `<span class="vk-box" data-dk-box data-vk-opt="${j}" data-vk-w="${j + 1}"${j === at ? ' data-vk-right="1"' : ''} style="width:50px;height:50px"></span>`).join(''), 'flex:1 1 0;gap:14px;padding:4px')}</div>`;
  }).join('');
  return page('Var i ordet hörs ljudet?', rowsZone(L, n, 100), { key }, [
    { label: SO, text: 'Varje ruta är ett ljud i ordet. Säg ordet långsamt. Barnen säger efter och pekar på en ruta för varje ljud, från vänster till höger. Säg sedan vilket ljud de ska leta efter: är det först, någonstans i mitten eller sist? De färglägger bara den rutan. Säg bokstavsljudet, inte bokstavens namn.' }, { label: LAS, text: list(say), aloud: true }, { label: FACIT, text: list(key), small: true }]);
});

return M;
};
module.exports = make(require('../../../data/literacy/sv-lit-k.js'), require('./_sv-lit-k-kit.js'));
Object.defineProperty(module.exports, 'make', { value: make, enumerable: false });
