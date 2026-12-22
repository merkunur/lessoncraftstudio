/**
 * _nl-lit-k-modes-a.js: Dutch groep 2 pages, part 1 (batch nl-lit-k, 2026-12-22): the name, greeting, the circle, listening,
 * noises, same or different, verses, the book, new words, stories to listen to.
 * mode(level, rng, ctx) -> [html, meta, o]; o = the parts of the teacher page (see doc() in the kit).
 */
'use strict';
const K = require('./_nl-lit-k-kit.js');
const X = require('../../../data/literacy/nl-lit-k-teksten.js');
const { NA, D, T, W, esc, cell, choose, tableOf, order, heard, duo, multi, deal, spots, queue, pairOf, nth, rows, draw, drawRow, label, small, word, optCell, withRight, pic, box, dot, wp, P, print, aline, field, duim, ring } = K;
const M = {};
const low = (s) => s[0].toLowerCase() + s.slice(1);
const vv = (html, minH, w = W) => `<div class="vk-row" style="width:${w}px;flex:1 1 auto;min-height:${minH}px">${html}</div>`;

/* ---------------------------------------------------------------- K-921 mijn naam */
const tag = (s, px = 28) => print(s, px, T.ink, 'letter-spacing:.04em');
const nameOpt = (s) => ({ w: s, html: () => tag(s) });
const eigen = (txt, h) => `<div style="display:flex;align-items:center;gap:12px;width:${W}px;flex-shrink:0">${label(txt)}<div class="vk-draw" data-dk-box style="flex:1 1 0;height:${h}px;border-style:solid;border-color:${T.teal}"></div></div>`;
const ABC = 'a b c d e f g h i j k l m n o p q r s t u v w x y z ij'.split(' ');
M.naam = (lv, rng, ctx) => {
  const zelf = eigen('Mijn naam', 96);
  if (lv === 1) {
    const n = 4, sets = deal(D.NAMEN, n, ctx, 'naam1'), at = spots(n, 3, ctx, 'naam1'), who = sets.map((s, i) => nth(s, ctx, 1, i));
    const L = sets.map((s, i) => ({ lead: () => cell(tag(who[i]), `flex:1 1 0;background:${T.tealSoft};border-color:${T.tealSoft}`), opts: withRight(nameOpt(who[i]), rng.shuffle(s.filter((z) => z !== who[i])).map(nameOpt), at[i]) }));
    return [rows(L, { k: 3, leadW: 150, avail: 560 }) + zelf, { namen: who }, { doel: 'Het kind herkent een naam als één vast woordbeeld en let op álle letters, niet alleen op de eerste.', zo: 'Het groene kaartje is van een kind. In de rij staan drie kaartjes; één is precies hetzelfde. De namen beginnen met dezelfde letter, dus het kind kijkt door tot de laatste letter. Onderaan schrijft het kind zijn eigen naam, zoals het dat al kan, of plakt het zijn naamkaartje op.', lees: ['Van wie is het groene kaartje? Ik lees het voor. Welk kaartje in de rij is precies hetzelfde?', ...who.map((w, i) => `Rij ${i + 1}: ${w}. Kies uit: ${L[i].opts.map((o) => o.w).join(', ')}.`)], key: who, daarna: 'Leg de naamkaartjes van de klas op tafel. Wie vindt het eigen kaartje het eerst terug? Een naam als IJsbrand begint met de IJ: dat is één letter.' }];
  }
  if (lv === 2) {
    const n = 4, sets = deal(D.NAMEN, n, ctx, 'naam2'), at = spots(n, 3, ctx, 'naam2'), rest = queue(D.NAMEN.filter((s) => !sets.includes(s)), ctx, 'naam2x').concat(queue(sets, ctx, 'naam2y')), used = new Set();
    /* two names that begin with another SOUND (Julia begins as Yara does), every one from another list */
    const anders = (a, i) => { const out = []; for (const s of rest) { if (out.length === 2) break; const w = nth(s, ctx, 1, i); if (D.BEGINKLANK(w) === D.BEGINKLANK(a) || used.has(w) || out.some((o) => D.BEGINKLANK(o) === D.BEGINKLANK(w))) continue; used.add(w); out.push(w); } return out; };
    const pairs = sets.map((s, i) => { const [a, b] = nth([[s[0], s[1]], [s[1], s[2]], [s[2], s[0]]], ctx, 1, i); return { a, b, x: anders(a, i) }; });
    const L = pairs.map((p, i) => ({ lead: () => cell(tag(p.a), `flex:1 1 0;background:${T.tealSoft};border-color:${T.tealSoft}`), opts: withRight(nameOpt(p.b), p.x.map(nameOpt), at[i]) }));
    const abc = `<div data-nlk-abc="1" style="display:grid;grid-template-columns:repeat(9,1fr);gap:6px;width:${W}px;flex-shrink:0">${ABC.map((c) => cell(print(c, 23), 'height:36px;border-radius:9px')).join('')}</div>`;
    return [rows(L, { k: 3, leadW: 150, avail: 400 }) + abc + zelf, { namen: pairs.map((p) => p.a + '-' + p.b) }, { doel: 'Het kind ziet en hoort dat twee namen met dezelfde letter kunnen beginnen en zoekt de letters van zijn eigen naam in het alfabet.', zo: 'Lees de namen voor. Het kind zoekt in elke rij de naam die met dezelfde letter begint als de naam op het groene kaartje. Daarna kleurt het in de letterbalk de letters die in zijn eigen naam zitten. Noem een letter bij zijn klank: mmm, niet em. De ij heeft een eigen vakje, want het is één letter.', lees: pairs.map((p, i) => `Rij ${i + 1}: ${p.a}. Welke naam begint net zo: ${L[i].opts.map((o) => o.w).join(', ')}?`), key: pairs.map((p) => `${p.a} en ${p.b}`), daarna: 'Wie heeft de meeste letters in zijn naam? En welke letter komt in de klas het vaakst voor? Een korte naam telt net zo mee als een lange.' }];
  }
  const four = D.HUSSEL.filter((x) => x.length === 4), who = deal(four, 3, ctx, 'naam3'), der = K.deranged(4);
  const L = who.map((w, i) => { const o = nth(der, ctx, 2, i * 3); return { need: 4, lead: () => cell(tag(w), `flex:1 1 0;background:${T.tealSoft};border-color:${T.tealSoft}`), opts: o.map((ix) => ({ w: w[ix], right: true, order: ix + 1, html: () => print(w[ix], 38) })) }; });
  return [rows(L, { k: 4, need: 4, leadW: 150, avail: 440, under: () => box }) + eigen('Mijn naam', 100) + `<div class="vk-row" style="width:${W}px;height:96px;flex-shrink:0">${cell(label('Mijn eerste letter'), 'flex:0 0 190px;background:' + T.tealSoft + ';border-color:' + T.tealSoft)}${draw('', 96, 100)}</div>`, { namen: who }, { doel: 'Het kind weet dat de letters van een naam in een vaste volgorde staan.', zo: 'De letters van de naam liggen door elkaar. Het kind schrijft de cijfers 1, 2, 3 en 4 in de vakjes: welke letter komt eerst, welke daarna? Het groene kaartje helpt. Onderaan schrijft het kind zijn eigen naam en maakt het de eerste letter zo groot en mooi als het kan.', lees: who.map((w, i) => `Rij ${i + 1}: Dit is ${w}. Welke letter staat vooraan? En dan?`), key: who.map((w, i) => `${w}: ${L[i].opts.map((o) => `${o.w} is ${o.order}`).join(', ')}`), daarna: 'Knip een strook met de eigen naam in letters en leg de naam weer goed. Bij Bo zijn dat twee letters, bij Yasmina zeven.' }];
};

/* ---------------------------------------------------------------- K-922 begroeten */
const BOTST = [['in de klas komen', 'elkaar leren kennen'], ['in de klas komen', 'naar huis gaan'], ['een cadeau krijgen', 'een verjaardag'], ['iets vragen', 'een cadeau krijgen'], ['elkaar leren kennen', 'naar huis gaan']];
const GROETB = D.GROET.map((g) => ({ ...g, x: g.x.filter((q) => !BOTST.some((b) => b.includes(g.r[0]) && b.includes(q[0]))) }));
M.begroeten = (lv, rng, ctx) => {
  if (lv === 1) {
    const b = choose({ tag: 'groet1', ctx, rng, bank: GROETB, n: 3, k: 2, wide: true, signRows: true });
    return [b.html, { items: b.key }, { doel: 'Het kind weet welke woorden bij welk moment horen: goedemorgen, dank je wel, sorry, gefeliciteerd.', namen: b.namen, zo: 'Lees voor wat er gebeurt en wat het kind zegt. Het kind zoekt het plaatje dat erbij hoort en zegt de woorden daarna zelf na.', lees: b.say, key: b.key, daarna: 'Speel een van de plaatjes na in de huishoek of op het plein. ‘Hoi’ en ‘dag’ zijn ook goed: kinderen horen thuis en op school verschillende groeten.' }];
  }
  if (lv === 2) {
    const h = heard({ tag: 'groet2', ctx, rng, bank: D.ZEG, n: 4 });
    return [h.html, { items: h.key }, { doel: 'Het kind kiest woorden die passen bij het moment: groeten, iets vragen, bedanken, sorry zeggen.', zo: 'Vertel wat er gebeurt en lees de drie zinnen rustig voor, met één vinger, twee vingers, drie vingers. Het kind zet een kring om het cijfer van de zin die past.', lees: h.say, klein: true, key: h.key, daarna: 'Zeg de goede zin samen en kijk elkaar daarbij aan. Wat kun je nog meer zeggen? Meestal zijn er meer goede zinnen dan alleen die op dit blad.' }];
  }
  const h = heard({ tag: 'groet3', ctx, rng, bank: D.ANTWOORD, n: 3, avail: 380 });
  return [h.html + draw('Zo zeg ik hallo', 280), { items: h.key }, { doel: 'Het kind geeft antwoord op een vraag: bij wie hoort een naam, bij waar een plek.', zo: 'Lees de vraag en de drie antwoorden voor. Alle drie zijn het echte zinnen, maar één past bij de vraag. Het kind zet een kring om het cijfer. Onderaan tekent het hoe het zelf iemand begroet: zwaaien, een hand, een boks of een knuffel.', lees: h.say, klein: true, key: h.key, daarna: 'Stel de vragen nu aan het kind zelf. En laat het kind jou ook iets vragen.' }];
};

/* ---------------------------------------------------------------- K-923 praten in de kring */
M.kring = (lv, rng, ctx) => {
  const good = Object.keys(D.REGEL), bad = Object.keys(D.MIS);
  if (lv === 1) {
    const bank = good.map((g) => ({ say: `‘${D.REGEL[g][1]}’ Bij welk plaatje hoort dat?`, r: D.sc(g), x: bad.map(D.sc) })), b = choose({ tag: 'kring1', ctx, rng, bank, n: 2, k: 2, wide: true, signRows: true, avail: 400 });
    return [b.html + draw('Zo doe ik mee in de kring', 270), { items: b.key }, { doel: 'Het kind kent de afspraken van de kring en ziet ze op een plaatje.', zo: 'Lees de afspraak voor. Het kind zoekt het plaatje waarop de kinderen zich eraan houden. Vertel ook wat er op het andere plaatje gebeurt. Daarna tekent het kind zichzelf in de kring.', lees: b.say, key: b.key, daarna: 'Welke afspraak vinden jullie de belangrijkste? Hang dat plaatje bij de kring.' }];
  }
  if (lv === 2) {
    const item = (id, ok) => ({ say: 'Wat doen de kinderen hier? Gaat het zo goed in de kring?', w: ok ? D.REGEL[id][0] : D.MIS[id], pic: 's:' + id }), t = tableOf({ tag: 'kring2', ctx, cols: duim, pools: [good.map((g) => item(g, true)), bad.map((g) => item(g, false))], n: 4, leadW: 250, headH: 96, colPx: 60 });
    return [t.html, { items: t.key }, { doel: 'Het kind beoordeelt of kinderen zich aan de afspraken van de kring houden en zegt waarom.', zo: 'Bekijk elk plaatje samen. Het kind vertelt wat er gebeurt en kleurt het rondje onder de duim omhoog of de duim omlaag. Vraag door: hoe zie je dat?', lees: t.say, key: t.key, daarna: 'Wat zou je zeggen tegen het kind dat er niet aan denkt? Oefen een zin die helpt: ‘Ik was nog aan het vertellen. Wil je even wachten?’' }];
  }
  const b = choose({ tag: 'kring3', ctx, rng, bank: D.INPLAATS, n: 2, k: 2, leadW: 215, wide: true, avail: 380 });
  return [b.html + draw('Onze afspraak voor de kring', 280), { items: b.key }, { doel: 'Het kind bedenkt wat je beter kunt doen als het misgaat in de kring.', zo: 'Links zie je wat er misgaat. Vertel eerst samen wat je op de plaatjes ziet. Van de twee plaatjes rechts helpt het ene, het andere niet. Het kind zet een kring om wat helpt. Bedenk daarna samen een eigen afspraak; het kind tekent die.', lees: b.say, key: b.key, daarna: 'Kijk na een week terug: helpt onze afspraak? Moet er iets bij?' }];
};

/* ---------------------------------------------------------------- K-924 luisteren met je hele lijf */
M.luisteren = (lv, rng, ctx) => {
  const weten = 'Luisteren ziet er niet bij iedereen hetzelfde uit. Een kind dat wiebelt of met iets kleins friemelt, kan goed luisteren. Het gaat om wat het kind heeft gehoord.';
  if (lv === 1) {
    const b = choose({ tag: 'luister1', ctx, rng, bank: D.LIJF, n: 3, k: 3, free: true, avail: 480 });
    return [b.html + draw('Zo luister ik', 190), { items: b.key }, { doel: 'Het kind weet wat het doet als het luistert: horen, kijken, stil zijn, nadenken.', namen: b.namen, zo: 'Stel de vraag. Het kind wijst het eerst aan op zijn eigen lijf en zoekt het dan op het blad.', lees: b.say, key: b.key, weten, daarna: 'Doe je ogen dicht. Wat hoor je nu, hier in de klas?' }];
  }
  if (lv === 2) {
    const t = tableOf({ tag: 'luister2', ctx, cols: duim, pools: [D.HELPT.map((say) => ({ say, key: 'helpt' })), D.HELPTNIET.map((say) => ({ say, key: 'helpt niet' }))], n: 6, headH: 100 });
    return [t.html, { items: t.key }, { doel: 'Het kind weet wat helpt om goed te luisteren en wat afleidt.', zo: 'Lees de zin voor. Helpt dit bij het luisteren? Dan kleurt het kind het rondje onder de duim omhoog. Helpt het niet? Dan onder de duim omlaag.', lees: t.say, key: t.key, weten, daarna: 'Wat helpt jou het meest? En wat leidt jou af?' }];
  }
  /* what you also use for the task is a fair answer too: the hand at "raak je neus aan" */
  const OOK = { neus: ['hand', 'vinger'], oor: ['hand', 'vinger'], duim: ['hand'], vinger: ['hand'], hand: ['vinger', 'duim'], tong: ['mond'], mond: ['tong'] }, stoort = (a, z) => (OOK[a.w] || []).includes(z.w) || (OOK[z.w] || []).includes(a.w);
  const left = queue(D.DOE, ctx, 'luister3').slice(), ps = [];
  while (ps.length < 4) { const i = left.findIndex((a, q) => left.some((z, j) => j > q && !stoort(a, z))), a = left.splice(i, 1)[0], j = left.findIndex((z) => !stoort(a, z)); ps.push([a, left.splice(j, 1)[0]]); }
  const d = duo({ tag: 'luister3', ctx, rng, pairs: ps, other: (a, b) => D.DOE.filter((z) => z !== a && z !== b && !(OOK[a.w] || []).includes(z.w) && !(OOK[b.w] || []).includes(z.w)), n: 4 });
  return [d.html, { items: d.key }, { doel: 'Het kind onthoudt een opdracht in twee delen en doet ze in de goede volgorde.', namen: d.namen, zo: 'Zeg de hele opdracht één keer. Het kind wacht tot je klaar bent, doet de opdracht en schrijft dan 1 bij wat het eerst deed en 2 bij wat het daarna deed.', lees: ps.map(([a, b], i) => `Rij ${i + 1}: ${a.d}. En daarna: ${low(b.d)}.`), key: d.key, weten, daarna: 'Ruil om: het kind geeft jou een opdracht in twee delen. Onthoud jij ze?' }];
};

/* ---------------------------------------------------------------- K-906 mijn talen thuis */
M.talen = (lv, rng, ctx) => {
  const n = lv === 1 ? 3 : 4, things = lv === 3 ? [] : deal(D.THUIS, n, ctx, 'taal' + lv), h = Math.floor((690 - (n - 1) * 12) / n);
  const doel = 'Het kind ontdekt dat hetzelfde ding in elke taal een eigen woord heeft, en dat elke taal van thuis meetelt.', weten = 'Talen die je in een Nederlandse klas kunt horen: ' + D.TALEN.slice(1).join(', ') + '. Ook een streektaal telt mee, zoals Limburgs, Twents of Gronings. Vul nooit zelf een woord in waar je niet zeker van bent; vraag het het kind of thuis.';
  if (lv < 3) {
    const cols = lv === 1 ? ['Nederlands', 'Mijn taal thuis'] : ['Nederlands', 'Mijn taal thuis', 'Taal van een ander kind'];
    const html = things.map(([w, p]) => `<div class="vk-row" data-nlk-taal="${esc(w)}" style="width:${W}px;height:${h}px;flex-shrink:0">${cell(pic(p, Math.min(h - 20, 150)), 'flex:0 0 180px;padding:6px', 'data-vk-look="1"')}${cell(`<div style="display:flex;flex-direction:column;gap:${lv === 1 ? 14 : 5}px;width:100%;padding:0 14px;box-sizing:border-box">${cols.map((c, j) => `<div style="display:flex;align-items:flex-end;gap:10px;width:100%">${label(c)}${j ? `<div style="flex:1 1 0;min-width:0;overflow:hidden">${aline(W, lv === 1 ? 46 : 36)}</div>` : print(w, 26)}</div>`).join('')}</div>`, 'flex:1 1 0')}</div>`).join('');
    return [html, { items: things.map((x) => x[0]) }, { doel, zo: `Noem het plaatje samen in het Nederlands. Hoe heet het bij jou thuis? Het kind zegt het woord; jij schrijft het op, zoals het klinkt of zoals een ouder het heeft opgeschreven.${lv === 2 ? ' Vraag daarna een kind dat thuis een andere taal spreekt.' : ''} Spreken jullie thuis alleen Nederlands? Vraag dan een ander kind of iemand in de familie.`, leesL: 'Vraag bij elk plaatje', lees: things.map(([w]) => `Dit is ${w === 'zon' || w === 'maan' ? 'de' : 'een'} ${w}. Hoe zeggen jullie dat thuis?`).map((s) => s.replace(/een (melk|water|zand|brood)/, '$1')), weten, daarna: 'Zeg een woord in alle talen van de klas na elkaar. Welke woorden lijken op elkaar?' }];
  }
  const [wat, hulp] = [['Dit eet ik graag', 'iets lekkers'], ['Een dier', 'een dier'], ['Iets om mee te spelen', 'iets om mee te spelen'], ['Iets uit mijn huis', 'iets uit zijn huis'], ['Iemand van mijn familie', 'iemand van zijn familie: hoe zeg je oma, opa, zus of oom']][(K.SV.noOf(ctx) - 1) % 5];
  return [draw(wat, 300) + `<div style="display:flex;flex-direction:column;gap:10px;width:${W}px;flex-shrink:0">${['Nederlands', 'Mijn taal thuis', 'Taal van een ander kind', 'Nog een taal'].map((s) => field(s, W, 58)).join('')}</div>` + `<div style="display:flex;align-items:center;gap:14px;width:${W}px;flex-shrink:0">${label('Zo klinkt het:')}${ring('bijna gelijk')}${ring('heel anders')}</div>`, { items: [wat] }, { doel, zo: 'Het kind kiest ' + hulp + ', tekent het groot en vraagt aan andere kinderen welk woord zij daarvoor thuis zeggen. Jij schrijft de woorden op. Zeg ze hardop na elkaar en luister: klinken ze bijna gelijk of heel anders? Het kind kleurt het rondje.', leesL: 'Vragen om te stellen', lees: ['Hoe zeg jij dit thuis?', 'Wil je het nog eens zeggen? Dan zeg ik het na.', 'Welke woorden lijken op elkaar?'], key: 'Elk antwoord is goed. Het gaat om vragen, luisteren en nazeggen.', weten }];
};

/* ---------------------------------------------------------------- K-903 geluiden */
M.geluiden = (lv, rng, ctx) => {
  const Q = lv === 3 ? 'Wat hoor je eerst, en wat daarna?' : 'Wat hoor je?', geluid = 'Doe het geluid zelf voor, ook als je dat gek vindt, of laat een opname horen. Zeg de naam niet.';
  if (lv < 3) {
    const bank = D.GELUID.map((g) => ({ say: `${D.hoor(g)} Wat hoor je?`, r: [g.w, g.pic], x: D.GELUID.filter((z) => z.g !== g.g && (lv === 1 ? z.kind !== g.kind : z.kind === g.kind)).map((z) => [z.w, z.pic]) }));
    const b = choose({ tag: 'geluid' + lv, ctx, rng, bank, n: 4, k: lv === 1 ? 2 : 3, picMax: 140 });
    return [b.html, { items: b.key }, { doel: 'Het kind luistert gericht en herkent een geluid zonder het ding te zien.', namen: b.namen, zo: geluid + ' Het kind luistert met de ogen dicht, kijkt dan naar de rij en zet een kring.', lees: b.say, key: b.key, daarna: 'Wees een halve minuut helemaal stil. Welke geluiden hoor je buiten en welke binnen?' }];
  }
  const q = queue(D.GELUID, ctx, 'geluid3'), ps = []; const left = q.slice(); while (ps.length < 4) { const a = left.shift(), j = left.findIndex((z) => z.g !== a.g); ps.push([a, left.splice(j, 1)[0]]); }
  const d = duo({ tag: 'geluid3', ctx, rng, pairs: ps, other: (a, b) => D.GELUID.filter((z) => z.g !== a.g && z.g !== b.g), n: 4 });
  return [d.html, { items: d.key }, { doel: 'Het kind onthoudt twee geluiden en de volgorde ervan.', namen: d.namen, zo: geluid + ' Laat twee geluiden na elkaar horen, met een korte stilte ertussen. Het kind schrijft 1 bij het eerste geluid en 2 bij het tweede.', lees: ps.map(([a, b], i) => `Rij ${i + 1}: eerst ${D.hoor(a).replace(/\.’$/, '’')} en dan ${D.hoor(b)}${/\)$/.test(D.hoor(b)) ? '.' : ''} ${Q}`), key: d.key, daarna: 'Nu is het kind de geluidenmaker: twee geluiden na elkaar, en jij raadt.' }];
};

/* ---------------------------------------------------------------- K-914 hetzelfde of anders */
const GELIJK = [{ id: 'zelfde', w: 'hetzelfde', html: (px) => NA.gelijk('zelfde', px) }, { id: 'anders', w: 'anders', html: (px) => NA.gelijk('anders', px) }];
M.zelfdewoord = (lv, rng, ctx) => {
  if (lv < 3) {
    const same = D.ZELFDE.map((w) => ({ say: `${w} – ${w}`, key: `${w} – ${w}: hetzelfde` })), diff = (lv === 1 ? D.VER : D.DICHT).map(([a, b]) => ({ say: `${a} – ${b}`, key: `${a} – ${b}: anders` })), t = tableOf({ tag: 'zelfde' + lv, ctx, cols: GELIJK, pools: [same, diff], n: 6 });
    return [t.html, { items: t.key }, { doel: lv === 1 ? 'Het kind hoort of twee woorden hetzelfde zijn.' : 'Het kind hoort het verschil van maar één klank.', zo: 'Zeg de twee woorden na elkaar, op dezelfde toon en met een hand voor je mond. Hoor je twee keer hetzelfde woord, dan kleurt het kind het rondje onder de twee gele rondjes. Hoor je twee verschillende woorden, dan onder het rondje en het blokje.', lees: t.say, key: t.key, daarna: lv === 1 ? 'Doe het met namen uit de klas: Bas – Bas, Bas – Emma.' : 'Wat hoor je anders: het begin, het midden of het eind? In sommige streken klinken v en f, of z en s, bijna gelijk; die staan daarom niet op dit blad.' }];
  }
  const { p } = pairOf(ctx), bank = D.DRIE.map((s, i) => { const j = (p + i) % 3; return { say: `‘${s[j][0]}’. Welk plaatje hoort erbij?`, r: s[j], x: s.filter((_, q) => q !== j) }; }), b = choose({ tag: 'zelfde3', ctx, rng, bank, n: 4, k: 3 });
  return [b.html, { items: b.key }, { doel: 'Het kind luistert zo precies dat het woorden uit elkaar houdt die maar één klank schelen.', namen: b.namen, zo: 'Noem eerst alle plaatjes. Zeg dan één woord, maar één keer. Het kind zet een kring om dat plaatje.', lees: b.say, key: b.key, daarna: 'Het kind zegt nu een woord en jij wijst. Wijs ook eens expres verkeerd: hoort het kind het?' }];
};

/* ---------------------------------------------------------------- K-910 versjes klappen */
const KLEUREN = ['noe', 'lea', 'jeanne', 'karim', 'ines', 'malo', 'awa'];
M.versjes = (lv, rng, ctx) => {
  const v = nth(D.VERSJES, ctx, 1, (lv - 1) * 2), caps = 'Hoofdletters: hier valt de klap. Zeg het vers in een rustige maat, vier klappen per regel.';
  const klap = (minH, avail, ban = []) => { const sg = K.signs(4, ctx, 'vers' + lv, ban), h = Math.floor((avail - 30) / 4); return { sg, html: v.r.map((_, i) => `<div class="vk-row" data-nlk-klap="4" style="width:${W}px;height:${h}px;flex-shrink:0"><div style="width:86px;display:flex;flex-shrink:0">${K.leadSign(sg[i])(56)}</div>${[0, 1, 2, 3].map(() => cell('<span class="vk-dot" data-dk-box style="width:46px;height:46px"></span>', 'flex:1 1 0')).join('')}</div>`).join('') }; };
  if (lv === 1) {
    const k = klap(0, 420);
    return [k.html + draw('Dit zie ik bij het versje', 240), { items: [v.t] }, { doel: 'Het kind voelt het ritme van een versje en klapt mee op de maat.', zo: 'Zeg het versje eerst twee keer voor. Daarna klapt het kind mee. Bij de derde keer kleurt het bij elke klap een rondje: elke regel is een rij, elke klap een rondje.', voor: [[v.t, v.r]], leesL: 'Zo klap je', lees: [caps, ...v.k.map((s, i) => `${i + 1} (${K.SIGNW[k.sg[i]]}). ${s}`)], daarna: 'Stamp de maat, of tik hem op je knieën. Lukt het ook fluisterend?', weten: 'Ken je ‘Iene miene mutte’ nog? Vraag thuis welke versjes opa en oma kennen; elke familie heeft er wel een.' }];
  }
  if (lv === 2) {
    const bank = D.RIJM.flatMap(([a, b]) => [[a, b], [b, a]]).map(([a, b]) => ({ say: `Wat rijmt op ${a}?`, lead: P(a), r: wp(b), x: D.rijmX(a).filter((z) => z !== b).map(wp), key: `${a} – ${b}` })), b = choose({ tag: 'vers2', ctx, rng, bank, n: 3, k: 3, avail: 390, together: (x, out) => !out.some((o) => D.eind(o.r[0]) === D.eind(x.r[0])) }), k = klap(0, 270, b.namen.split(/[^a-zà-ÿ]+/));
    return [k.html + b.html, { items: [v.t].concat(b.key) }, { doel: 'Het kind klapt een versje mee en hoort welke woorden rijmen.', namen: b.namen, zo: 'Boven: zeg het versje en laat bij elke klap een rondje kleuren. Onder: noem het plaatje links en de drie plaatjes ernaast. Welk woord rijmt?', voor: [[v.t, v.r]], leesL: 'Klappen en rijmen', lees: [caps, ...v.k, ...b.say], klein: true, key: b.key, daarna: 'Welke woorden rijmen er in het versje zelf?' }];
  }
  const n = 2, two = nth([[5, 8], [7, 8], [6, 8]], ctx), four = nth([[6, 16], [5, 16], [7, 16], [3, 8]], ctx, 1, 1), rounds = [two, four].map(([k, c], i) => { const s = nth(Array.from({ length: k - 1 }, (_, q) => q), ctx, i + 1, i), a = (s + c - 1) % k; return { k, c, s, a }; });
  const L = rounds.map((r, i) => { const kids = queue(KLEUREN, ctx, 'tel' + i).slice(0, r.k), w = Math.floor((W - 46 - (r.k - 1) * 8) / r.k); return `<div class="vk-row" data-vk-row="${i}" data-vk-need="1" data-nlk-tel="${r.c}" data-nlk-start="${r.s}" style="width:${W}px;height:168px;gap:8px;flex-shrink:0">${K.SV.num(i + 1)}${kids.map((id, j) => optCell(`<div style="height:34px;line-height:0">${j === r.s ? NA.svg(34, 34, '0 0 34 34', `<path d="M17,30 L5,14 H12 V3 H22 V14 H29 Z" fill="${T.coral}" stroke="${NA.OUT}" stroke-width="1.8"/>`) : ''}</div>` + pic('d:kind-' + id, Math.min(w - 12, 96)), j, { w: `kind ${j + 1}`, right: j === r.a }, 'flex:1 1 0;flex-direction:column;gap:4px;padding:4px')).join('')}</div>`; });
  return [L.join('') + drawRow(['Dit spel spelen wij', 'Zo gaat ons aftelversje'], 240), { items: [v.t, ...rounds.map((r) => `${r.k}/${r.c}/${r.s}`)] }, { doel: 'Het kind gebruikt een versje om af te tellen: bij elke klap één kind verder.', zo: 'Begin bij het kind met de pijl. Wijs bij elke klap één kind verder, van links naar rechts; aan het eind van de rij begin je weer vooraan. Bij wie kom je uit bij de laatste klap? Zet een kring om dat kind.', voor: [[v.t, v.r]], leesL: 'Aftellen', lees: [caps, ...v.k, `Rij 1: zeg de eerste twee regels (acht klappen).`, `Rij 2: ${rounds[1].c === 16 ? 'zeg het hele versje (zestien klappen).' : 'zeg de eerste twee regels (acht klappen).'}`], key: rounds.map((r) => `het ${['eerste', 'tweede', 'derde', 'vierde', 'vijfde', 'zesde', 'zevende'][r.a]} kind van links`), daarna: 'Tel echt af voor een spel op het plein. Een ander versje is ook goed, bijvoorbeeld ‘Iene miene mutte’.' }];
};

/* ---------------------------------------------------------------- K-925 een boek van voor naar achter */
const FA = NA.FA, ZICHT = { couverture: ['de voorkant', 'Waar zie je de voorkant, met de titel?'], quatrieme: ['de achterkant', 'Waar zie je de achterkant?'], dos: ['de rug', 'Waar zie je de rug, de smalle kant die je op de plank ziet?'], pages: ['de bladzijden', 'Waar zie je de bladzijden, midden in het boek?'] };
const DEEL = { titel: ['de titel', 'Waar staat de lijn om de titel, de naam van het boek?', 0.02, 0.28], plaat: ['de tekening', 'Waar staat de lijn om de tekening?', 0.31, 0.51], schrijver: ['de schrijver', 'Waar staat de lijn om de naam van de schrijver?', 0.84, 0.14] };
const boekC = (b) => ({ ...b, pic: P(b.w) }), spot = (part, c, h) => { const cw = Math.round(h * 0.74), [, , y, hh] = DEEL[part]; return `<div style="position:relative;width:${cw}px;height:${h}px;flex-shrink:0">${FA.cover(c, cw, h)}<div data-nlk-spot="${part}" style="position:absolute;box-sizing:border-box;left:1px;right:-3px;top:${Math.round(y * h)}px;height:${Math.round(hh * h)}px;border:4px solid ${T.coral};border-radius:12px;box-shadow:0 0 0 2px #FFFFFF"></div></div>`; };
M.boek = (lv, rng, ctx) => {
  const c = boekC(nth(lv === 2 ? X.BOEKEN.filter((b) => b.title.length <= 22) : X.BOEKEN, ctx, lv === 2 ? 1 : 5, lv)), over = `Het boek op dit blad, ‘${c.title}’, is verzonnen; pak er een echt prentenboek bij.`;
  if (lv === 1) {
    const ids = nth(K.orders(4), ctx, 5).map((i) => Object.keys(ZICHT)[i]), at = spots(4, 3, ctx, 'boek1'), f = (v) => ({ w: ZICHT[v][0], html: (w, h) => FA.livre(v, c, Math.round(h * 0.83), h) });
    const L = ids.map((v, i) => ({ opts: withRight(f(v), rng.shuffle(ids.filter((z) => z !== v)).slice(0, 2).map(f), at[i]) }));
    return [rows(L, { k: 3, wide: true }), { items: [c.title].concat(ids) }, { doel: 'Het kind kent de delen van een boek: de voorkant, de achterkant, de rug en de bladzijden.', zo: over + ' Wijs elk deel aan. Daarna zoekt het kind het in de rij en zet het een kring.', lees: ids.map((v, i) => `Rij ${i + 1}: ${ZICHT[v][1]}`), key: ids.map((v) => ZICHT[v][0]), daarna: 'Sla het boek samen om, blad voor blad. Waar begint het verhaal? Waar houdt het op?' }];
  }
  if (lv === 2) {
    const ids = nth(K.orders(3).concat([[0, 1, 2]]), ctx, 1).map((i) => Object.keys(DEEL)[i]), at = spots(3, 3, ctx, 'boek2'), f = (v) => ({ w: DEEL[v][0], html: (w, h) => spot(v, c, h) });
    const L = ids.map((v, i) => ({ opts: withRight(f(v), rng.shuffle(ids.filter((z) => z !== v)).map(f), at[i]) }));
    return [rows(L, { k: 3, wide: true }), { items: [c.title].concat(ids) }, { doel: 'Het kind wijst op de voorkant de titel, de naam van de schrijver en de tekening aan en weet waarvoor ze er staan.', zo: `Lees de voorkant voor en schuif je vinger mee: ‘${c.title}’, geschreven door ${c.by}. ${over} In elke rij staat hetzelfde boek drie keer. De oranje lijn staat steeds om iets anders.`, lees: ids.map((v, i) => `Rij ${i + 1}: ${DEEL[v][1]}`), key: ids.map((v) => DEEL[v][0]), daarna: 'Wie maakt de tekeningen in een prentenboek? Dat is de tekenaar. Soms is de schrijver ook de tekenaar.' }];
  }
  const seq = ['couverture', 'pages', 'quatrieme'].map((v) => ({ id: ZICHT[v][0], w: ZICHT[v][0], html: (w, h) => `<div style="height:${h}px;display:flex;align-items:center;justify-content:center">${FA.livre(v, c, Math.round((h - 18) * 0.83), h - 18)}</div>` })), o = order({ ctx, seq, cols: 3, ph: 160 });
  const mijn = `<div class="vk-row" style="width:${W}px;flex:1 1 auto;min-height:400px"><div class="vk-draw" data-dk-box data-vk-draw="1" style="flex:0 0 320px;border-style:solid;border-color:${T.ink};border-left-width:9px;display:flex;flex-direction:column;justify-content:space-between;padding:10px 12px">${label('De titel van mijn boek')}<span></span>${label('Geschreven en getekend door')}</div>${draw('Wat gebeurt er in mijn boek?', 400, 100)}</div>`;
  return [o.html + mijn, { items: [c.title] }, { doel: 'Het kind weet hoe je een boek leest, van de voorkant naar de achterkant, en bedenkt zelf een voorkant.', zo: 'Boven schrijft het kind 1 bij wat je het eerst ziet, 2 bij wat je ziet als je het boek openslaat en 3 bij wat je ziet als het boek uit is en dichtgaat. Onder maakt het een eigen voorkant. De titel en de naam schrijft het op zijn eigen manier, of jij schrijft ze op.', lees: ['Wat zie je het eerst? Wat zie je als je het boek openslaat? En als het uit is?', 'Hoe heet jouw boek? Wie heeft het gemaakt? Wat gebeurt er?'], key: o.key }];
};

/* ---------------------------------------------------------------- K-917 van links naar rechts */
const arrow = (kind, w, h) => { const c = T.coral, dt = (x, y) => `<circle cx="${x}" cy="${y}" r="6" fill="${c}"/>`, head = (x, y, d) => `<path d="M${x},${y} l${-d * 11},-7 v14 Z" fill="${c}"/>`, ln = (d) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/>`, y1 = h * 0.44, y2 = h - 9; const s = {
  rechts: () => dt(12, h - 11) + ln(`M12,${h - 11} H${w - 22}`) + head(w - 9, h - 11, 1), links: () => dt(w - 12, h - 11) + ln(`M${w - 12},${h - 11} H22`) + head(9, h - 11, -1),
  goed: () => dt(12, y1) + ln(`M12,${y1} H${w - 14} L10,${y1 + 13} V${y2} H${w - 22}`) + head(w - 9, y2, 1), slang: () => dt(12, y1) + ln(`M12,${y1} H${w - 14} Q${w + 4},${(y1 + y2) / 2} ${w - 14},${y2} H24`) + head(10, y2, -1), terug: () => dt(w - 12, y1) + ln(`M${w - 12},${y1} H14 L${w - 10},${y1 + 13} V${y2} H24`) + head(10, y2, -1) }; return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" style="position:absolute;left:0;top:0" data-nlk-weg="${kind}">${s[kind]()}</svg>`; };
const twee = (m) => { const c = Math.ceil(m.length / 2); return [m.slice(0, c), m.slice(c)]; };
const regel = (z, kind, w, h) => { const two = kind === 'goed' || kind === 'slang' || kind === 'terug', ls = two ? twee(z.m).map((a, i) => a.join(' ') + (i ? '.' : '')) : [z.z], px = Math.min(two ? 25 : 27, Math.floor((w - 52) / (Math.max(...ls.map((l) => l.length)) * 0.5))); return `<div data-nlk-regel="1" style="position:relative;width:${w}px;height:${h}px;display:flex;flex-direction:column;justify-content:${two ? 'space-between' : 'flex-start'};box-sizing:border-box;padding:${two ? 2 : 8}px 8px ${two ? 18 : 24}px ${two ? 20 : 12}px">${ls.map((l) => print(l, px)).join('')}${arrow(kind, w, h)}</div>`; };
M.richting = (lv, rng, ctx) => {
  const doel = 'Het kind weet dat we in het Nederlands van links naar rechts lezen, en regel voor regel van boven naar beneden.', weten = 'Kinderen die thuis Arabisch zien lezen, zien daar een tekst die rechts begint. Dat is niet fout: elk schrift heeft zijn eigen richting.';
  if (lv < 3) {
    const n = 4, k = 2, pool = D.ZINNEN.filter((z) => (lv === 1 ? z.m.length <= 4 : z.m.length >= 5 && z.m.length <= 6)), zs = deal(pool, n, ctx, 'richting' + lv, (x, o) => !o.some((q) => q.pic === x.pic)), at = spots(n, k, ctx, 'richting' + lv), f = (z, kind) => ({ w: kind, html: (w, h) => regel(z, kind, w, Math.min(h, lv === 1 ? 84 : 108)) });
    const L = zs.map((z, i) => ({ lead: K.leadOf(z.pic), opts: withRight(f(z, lv === 1 ? 'rechts' : 'goed'), [f(z, lv === 1 ? 'links' : nth(['slang', 'terug'], ctx, 1, i))], at[i]) }));
    return [rows(L, { k, leadW: 116, wide: true, avail: lv === 1 ? 560 : 660 }) + (lv === 1 ? `<div style="width:${W}px;height:90px;flex-shrink:0;display:flex;align-items:center;gap:12px">${label('Rijd zelf van links naar rechts:')}<div style="flex:1 1 0">${NA.svg(400, 60, '0 0 400 60', `<circle cx="14" cy="30" r="9" fill="${T.coral}"/><path d="M34,30 H366" stroke="#B9B2A6" stroke-width="4" stroke-dasharray="2 12" stroke-linecap="round"/><path d="M394,30 l-18,-11 v22 Z" fill="${T.coral}"/>`)}</div></div>` : ''), { items: zs.map((z) => z.z) }, { doel, zo: 'Lees de zin voor en schuif je vinger onder de woorden mee. Bij welk plaatje loopt de oranje lijn net zo als jouw vinger? De stip is het begin, de pijl het eind. Het kind zet een kring.', lees: zs.map((z, i) => `Rij ${i + 1}: ${z.z}`), key: at.map((a) => (a ? 'het rechterplaatje' : 'het linkerplaatje')), weten, daarna: 'Laat het kind bij het voorlezen de vinger onder de regel meeschuiven. Waar ga je naartoe als de regel op is?' }];
  }
  const VR = [['Bij welk woord begin je te lezen?', () => 0], ['Bij welk woord begint de tweede regel?', (a) => a.length], ['Welk woord lees je het laatst?', (a, b) => a.length + b.length - 1]], ord = nth(K.orders(3).concat([[0, 1, 2]]), ctx), zs = deal(D.ZINNEN.filter((z) => z.m.length >= 5 && z.m.length <= 6), 3, ctx, 'richting3', (x, o) => !o.some((q) => q.pic === x.pic));
  const html = zs.map((z, i) => { const [a, b] = twee(z.m), r = VR[ord[i]][1](a, b), c = (s, j) => optCell(print(s, 26), j, { w: s, right: j === r }, 'flex:1 1 0;padding:4px 6px'); return `<div class="vk-row" data-vk-row="${i}" data-vk-need="1" style="width:${W}px;height:228px;flex-shrink:0">${K.SV.num(i + 1)}<div style="width:120px;display:flex;flex-shrink:0">${K.leadOf(z.pic)(104)}</div><div data-nlk-zin="${esc(z.z)}" style="flex:1 1 0;min-width:0;display:flex;flex-direction:column;gap:10px">${[a, b].map((l, q) => `<div style="flex:1 1 0;display:flex;gap:10px">${l.map((s, j) => c(s + (q && j === l.length - 1 ? '.' : ''), q * a.length + j)).join('')}</div>`).join('')}</div></div>`; }).join('');
  return [html, { items: zs.map((z, i) => z.z + ord[i]) }, { doel, zo: 'Lees de zin voor en wijs elk woord aan. Stel dan de vraag. Het kind hoeft het woord niet te lezen, alleen de plek te vinden, en zet een kring om dat hokje.', lees: zs.map((z, i) => `Rij ${i + 1}: ${z.z} ${VR[ord[i]][0]}`), key: zs.map((z, i) => { const [a, b] = twee(z.m), r = VR[ord[i]][1](a, b); return z.m[r]; }), weten, daarna: 'Doe hetzelfde in een groot prentenboek: wijs het begin aan, het eind van de regel, en waar je dan verdergaat.' }];
};

/* ---------------------------------------------------------------- K-940 waar gaat het boek over */
NA.DRAWN.boek = (id, px) => FA.cover({ ...boekC(X.BOEKEN[+id]), ...(px < 150 ? { by: '' } : {}) }, Math.round(px * 0.78), px); NA.DRAWN.kaft = (id, px) => FA.cover({ ...boekC(X.BOEKEN[+id]), by: '', title: '&nbsp;'.repeat(18) }, Math.round(px * 0.78), px);
M.voorspellen = (lv, rng, ctx) => {
  const doel = 'Het kind gebruikt de titel en de tekening om te bedenken waar een boek over gaat.', weten = 'Deze boeken bestaan niet; ze zijn voor dit blad bedacht. Een voorspelling hoeft niet uit te komen. Het gaat om het kijken en het waarom.', bk = X.BOEKEN.map((b, i) => ({ ...b, i }));
  if (lv === 1) {
    const b = choose({ tag: 'voor1', ctx, rng, bank: bk.map((b) => ({ say: `Het boek heet ‘${b.title}’${/[?!]$/.test(b.title) ? '' : '.'} Welke voorkant hoort erbij?`, r: [b.w, 'd:kaft-' + b.i], x: bk.filter((z) => z !== b).map((z) => [z.w, 'd:kaft-' + z.i]), key: b.title })), n: 3, k: 3, picMax: 200 });
    return [b.html, { items: b.key }, { doel, zo: 'De titel ontbreekt op de voorkanten. Lees een titel voor. Het kind kijkt naar de tekeningen en zoekt de voorkant die erbij hoort. Vraag: hoe weet je dat?', lees: b.say, key: b.got.map((g) => `${g.key}: de voorkant met de tekening van ${g.r[0] === 'ei' || g.r[0] === 'zandkasteel' ? 'het' : 'de'} ${g.r[0]}`), weten, daarna: 'Kies een van de boeken. Wat denk je dat er gebeurt?' }];
  }
  const n = lv === 2 ? 4 : 2, h = heard({ tag: 'voor' + lv, ctx, rng, bank: bk.map((b) => ({ say: `‘${b.title}’${/[?!]$/.test(b.title) ? '' : '.'} Wat denk je dat er gebeurt?`, right: b.right, wrong: b.wrong, lead: 'd:boek-' + b.i })), n, avail: lv === 2 ? 690 : 330, leadW: 150 });
  return [h.html + (lv === 3 ? draw('Dit denk ik dat er nog meer gebeurt', 330) : ''), { items: h.got.map((g) => g.say) }, { doel, zo: 'Lees de titel voor en kijk samen naar de tekening. Lees dan de drie zinnen voor. Het kind zet een kring om het cijfer van de zin die het best bij het boek past.' + (lv === 3 ? ' Daarna kiest het één van de twee boeken en tekent het wat er nog meer kan gebeuren.' : ''), lees: h.say, klein: true, key: h.key, weten, daarna: 'Doe hetzelfde met een nieuw boek uit de boekenhoek. Lees het voor en kijk terug: wat klopte er?' }];
};

/* ---------------------------------------------------------------- G1-687 een verhaal horen */
const metFree = (o) => choose({ ...o, asked: o.asked });
M.verhaal = (lv, rng, ctx) => {
  const v = nth(X.VERHALEN, ctx, 1, 0), doel = 'Het kind luistert naar een verhaal en onthoudt wie erin voorkomt, waar het is en wat er gebeurt.', zo = 'Lees het verhaal twee keer voor. De eerste keer luistert het kind alleen maar.';
  if (lv < 3) {
    const b = metFree({ tag: 'verhaal' + lv, ctx, rng, asked: lv === 1 ? v.q1 : v.q2, n: lv === 1 ? 3 : v.q2.length, k: 3, free: true, picMax: 150 });
    return [b.html, { items: [v.t].concat(b.key) }, { doel, namen: b.namen, zo: zo + ' Lees daarna een vraag voor. Het kind zet een kring om het plaatje dat het antwoord geeft.', voor: [[v.t, v.s]], leesL: 'Vragen, rij voor rij', lees: b.say, klein: true, key: b.key, daarna: lv === 1 ? 'Vertel het verhaal samen na: jij begint een zin, het kind maakt hem af.' : 'Waarom deed iemand in het verhaal wat hij deed? Vraag door.' }];
  }
  const seq = v.rij.map(([w, p]) => K.picSeq(w, w, p)), o = order({ ctx, seq, cols: 4, ph: 130, step: 2 });
  return [o.html + drawRow(['Dit stuk vind ik het mooist', v.eind], 400), { items: [v.t].concat(v.rij.map((r) => r[0])) }, { doel: 'Het kind zet in de goede volgorde wat er in het verhaal gebeurt en denkt verder na het eind.', namen: o.shown.map((ix) => v.rij[ix][0]).join(', ') + '.', zo: zo + ' Daarna schrijft het 1, 2, 3 en 4 bij de plaatjes: wat kwam het eerst, wat daarna? Dan tekent het links het mooiste stuk en rechts hoe het verdergaat.', voor: [[v.t, v.s]], leesL: 'Vragen', lees: ['Wat kwam er het eerst in het verhaal? En wat het laatst?', v.eind], key: o.key }];
};

/* ---------------------------------------------------------------- G1-700 teken bij het verhaal */
M.tekenverhaal = (lv, rng, ctx) => {
  const v = nth(X.PLEKKEN, ctx, 1, lv), good = v.in.split(',').map(wp), bad = v.uit.split(',').map(wp), doel = 'Het kind maakt in zijn hoofd een beeld van de plek in het verhaal en tekent wat het ziet.', zo = 'Lees de tekst langzaam voor, terwijl het kind de ogen dichtdoet. Lees hem dan nog een keer.';
  if (lv < 3) {
    const g = lv === 1 ? queue(good, ctx, 'plek1').slice(0, 4) : good, m = multi({ rng, good: g, bad: bad.slice(0, lv === 1 ? 2 : 3), cols: lv === 1 ? 6 : 4, ph: lv === 1 ? 108 : 112 });
    return [m.html + draw('Zo zie ik het', lv === 1 ? 520 : 420), { items: [v.t].concat(g.map((x) => x[0])) }, { doel, namen: m.namen, zo: zo + ` Het kind zet een kring om alles wat in de tekst voorkomt (${K.tel(g.length)} plaatjes) en tekent daarna de plek.`, voor: [[v.t, v.s]], leesL: 'Vragen bij het tekenen', lees: ['Wat staat er in het midden? Wat staat erboven, eronder of ernaast?', 'Wat heb jij gezien dat niet in de tekst staat?'], key: 'In de tekst: ' + g.map((x) => x[0]).join(', ') + '.', weten: 'Geen twee tekeningen zijn gelijk, en dat klopt: ieder kind ziet het anders voor zich.' }];
  }
  return [draw('Zo zie ik het', 330) + draw(v.dan, 330), { items: [v.t] }, { doel: 'Het kind tekent de plek uit het verhaal en bedenkt wat er daarna gebeurt.', zo: zo + ' Het kind tekent eerst wat het heeft gehoord. Lees dan de vraag voor. In het tweede vak tekent het dezelfde plek, maar nu is er iets veranderd.', voor: [[v.t, v.s]], leesL: 'De vraag bij het tweede vak', lees: [v.dan], key: 'In de tekst: ' + good.map((x) => x[0]).join(', ') + '. Bij het tweede vak is elk idee goed dat bij de plek past.', daarna: 'Vertel elkaar wat je hebt getekend. Wat heeft de ander wel en jij niet?' }];
};

/* ---------------------------------------------------------------- K-926 een nieuw woord */
M.nieuwwoord = (lv, rng, ctx) => {
  const zeg = 'Zeg het woord drie keer: gewoon, fluisterend en langzaam in stukjes.';
  if (lv < 3) {
    const b = choose({ tag: 'nieuw' + lv, ctx, rng, bank: X.NIEUW.map((w) => ({ ...w, key: `${w.w}: ${w.r[0]}` })).filter((w) => lv > 1 || w.x.length > 1), n: lv === 1 ? 3 : 4, k: lv === 1 ? 2 : 3, avail: lv === 1 ? 470 : 690, picMax: 140 });
    return [b.html + (lv === 1 ? draw('Mijn nieuwe woord', 200) : ''), { items: b.key }, { doel: 'Het kind leert een nieuw woord, zegt het na en weet wat het betekent.', namen: b.namen, zo: `Lees het woord en de uitleg voor. ${zeg} Lees dan de vraag. Het kind zet een kring om het plaatje.` + (lv === 1 ? ' Onderaan tekent het iets bij het woord dat het het mooist vindt.' : ''), lees: b.say, klein: lv === 2, key: b.key, daarna: 'Gebruik het woord vandaag nog drie keer: bij het buitenspelen, bij het fruit eten, bij het voorlezen.' }];
  }
  const h = K.pairRng(ctx, 'nieuw3').shuffle(X.NIEUW.slice()), t = tableOf({ tag: 'nieuw3', ctx, cols: duim, pools: [h.slice(0, 9).map((w) => ({ say: w.ja, key: `klopt (${w.w})` })), h.slice(9).map((w) => ({ say: w.nee, key: `klopt niet (${w.w})` }))], n: 6, headH: 100 });
  return [t.html, { items: t.say }, { doel: 'Het kind begrijpt een nieuw woord zo goed dat het hoort of een zin klopt.', zo: 'Lees de zin voor. Kan dat? Dan kleurt het kind het rondje onder de duim omhoog. Is het gek? Dan onder de duim omlaag. Vraag steeds: waarom?', lees: t.say, key: t.key, extra: [{ label: 'Wat de woorden betekenen', text: t.key.map((k) => X.NIEUW.find((w) => k.endsWith(`(${w.w})`)).u).join(' '), small: true }], daarna: 'Maak een gekke zin samen goed: wat zou er wel kloppen?' }];
};

/* ---------------------------------------------------------------- K-909 een woord, twee plaatjes */
M.tweewoorden = (lv, rng, ctx) => {
  const doel = 'Het kind ontdekt dat één woord twee heel verschillende dingen kan betekenen.', all = X.TWEE, wrongs = (t) => all.filter((z) => z !== t).flatMap((z) => [[z.a[0], z.a[1]], [z.b[0], z.b[1]]]);
  if (lv === 1) {
    const b = choose({ tag: 'twee1', ctx, rng, bank: all.map((t) => ({ say: `Dit is ${t.a[0]}. Wat heet óók ${t.w}?`, lead: t.a[1], r: t.b, x: wrongs(t), key: `${t.a[0]} en ${t.b[0]}` })), n: 4, k: 3 });
    return [b.html, { items: b.key }, { doel, zo: 'Noem het plaatje links. Noem daarna de drie plaatjes ernaast niet, maar vraag het kind wat het ziet. Welk plaatje heeft dezelfde naam?', lees: b.say, key: b.key, daarna: 'Maak met elk ding een zin. Hoor je aan de zin welk ding je bedoelt?' }];
  }
  if (lv === 2) {
    const n = 4, ts = deal(all, n, ctx, 'twee2'), at = spots(n, 4, ctx, 'twee2'), st = spots(n, 3, ctx, 'twee2b'), rest = queue(all.filter((t) => !ts.includes(t)), ctx, 'twee2x');
    const L = ts.map((t, i) => { const c = Array(4).fill(null), o = (z, right) => ({ w: z[0], pic: z[1], right, html: (px) => pic(z[1], px) }), xs = [rest[i].a, rest[i + 1].b]; c[at[i]] = o(t.a, true); c[(at[i] + 1 + st[i]) % 4] = o(t.b, true); return { need: 2, opts: c.map((z) => z || o(xs.shift(), false)) }; });
    return [rows(L, { k: 4, need: 2, picMax: 120 }), { items: ts.map((t) => t.w) }, { doel, zo: 'Zeg het woord, zonder uitleg. In elke rij zoekt het kind twee plaatjes die zo heten en zet het er twee kringen om.', lees: ts.map((t, i) => `Rij ${i + 1}: ${t.w}. Zoek er twee.`), key: ts.map((t) => `${t.a[0]} en ${t.b[0]}`), daarna: 'Verzin een grapje: ‘De muis van de computer eet kaas.’' }];
  }
  const { p } = pairOf(ctx), bank = all.map((t, i) => { const s = (p + i) % 2; return { say: s ? t.zb : t.za, r: s ? t.b : t.a, x: [s ? t.a : t.b], key: `${t.w}: ${(s ? t.b : t.a)[0]}` }; }), b = choose({ tag: 'twee3', ctx, rng, bank, n: 5, k: 2 });
  return [b.html, { items: b.key }, { doel: 'Het kind hoort aan de zin welk ding er met een woord wordt bedoeld.', zo: 'Beide plaatjes in de rij hebben dezelfde naam. Lees de zin voor. Over welk ding gaat de zin? Het kind zet een kring.', lees: b.say, key: b.key, daarna: 'Zeg nu een zin bij het andere plaatje.' }];
};

/* ---------------------------------------------------------------- K-913 het beeldwoordenboek */
const letter = (c, px, col) => print(c, px, col || T.teal);
M.beeldwoordenboek = (lv, rng, ctx) => {
  const BG = lv === 1 ? D.BEGIN1 : lv === 3 ? D.BEGIN3 : D.BEGIN, set = nth(D.BLADEN[lv], ctx), n = lv === 1 ? 5 : 6, cols = set.map((c) => { const h = BG[c].split(',')[0]; return { id: c, w: '', head: h, html: (px) => `<div style="display:flex;align-items:center;gap:${lv === 3 ? 6 : 12}px">${letter(c, lv === 3 ? 40 : 60)}${pic(P(h), Math.min(px + 14, lv === 3 ? 62 : 88), 'data-svk-again="1"')}</div>` }; });
  const pools = set.map((c) => BG[c].split(',').slice(1, lv === 3 ? 5 : 99).map((w) => ({ say: `${w}. Op welke bladzijde zoek je?`, w, pic: P(w) }))), t = tableOf({ tag: 'woordenboek' + lv + set.join(''), ctx, cols, pools, n, headH: 104, leadW: 118 });
  return [t.html, { items: t.picked.map((q) => q.x.w) }, { doel: 'Het kind zoekt een woord op in een beeldwoordenboek: het luistert naar de eerste klank en kiest de bladzijde.', namen: t.picked.map((q) => q.x.w).join(', ') + '.', zo: `Bovenaan staan ${K.tel(set.length)} bladzijden van het woordenboek: ${set.map((c, i) => `${D.zeg(c)} van ${cols[i].head}`).join(', ')}. Noem de letters bij hun klank. Bij elk plaatje luistert het kind naar het begin en kleurt het het rondje onder de goede bladzijde.`, lees: t.say, key: t.picked.map(({ c, x }) => `${x.w}: de ${set[c]} van ${cols[c].head}`), daarna: 'Zoek een woord op in een echt beeldwoordenboek. Hoe zijn de bladzijden daar geordend: op letter of op onderwerp?' }];
};

/* ---------------------------------------------------------------- K-895 mijn nieuwe woorden */
const VRAAGW = { kraaien: 'Op welk plaatje is de haan aan het kraaien?', proeven: 'Waar zie je iemand proeven?', 'de koorts': 'Waar zie je iemand met koorts?' };
M.mijnwoorden = (lv, rng, ctx) => {
  const v = nth(X.WEEK, ctx, 1, lv), xs = v.x.split(',').map(wp), doel = 'Het kind leert vier woorden uit een verhaal. Bij een ding onthoudt het ook de of het.', verhaal = [[v.t, v.s]];
  const items = v.w.map(([w, p, u]) => ({ w, u, p: P2(p) }));
  if (lv === 1) {
    const b = choose({ tag: 'week1', ctx, rng, asked: K.queue(items, ctx, 'week1').map((q) => ({ say: VRAAGW[q.w] || `Waar zie je ${q.w}?`, r: [q.w, q.p], x: xs })), n: 4, k: 2, picMax: 130, avail: 690 });
    return [b.html, { items: b.key }, { doel, namen: b.namen, zo: 'Lees de tekst voor. Zeg de vier nieuwe woorden en laat het kind ze nazeggen, een ding met de of het erbij. Daarna zoekt het kind het plaatje.', voor: verhaal, lees: b.say, key: b.key, daarna: 'Hang de vier plaatjes op. Wie een van de woorden hoort of zegt, zet er een streepje bij.' }];
  }
  if (lv === 2) {
    const q4 = K.queue(items, ctx, 'week2'), b = choose({ tag: 'week2', ctx, rng, asked: q4.map((q) => ({ say: q.u + ' Welk woord is het?', r: [q.w, q.p], x: items.filter((z) => z !== q).map((z) => [z.w, z.p]) })), n: 4, k: 3, picMax: 130, free: true });
    return [b.html, { items: b.key }, { doel: 'Het kind herkent een nieuw woord aan de uitleg en zegt het woord zelf.', namen: 'Op het blad staan steeds dezelfde vier plaatjes: ' + items.map((q) => q.w).join(', ') + '.', zo: 'Lees eerst de tekst voor. Lees dan de uitleg. Zeg het woord niet: het kind zegt het zelf en zet een kring om het plaatje.', voor: verhaal, lees: b.say, key: b.key, daarna: 'Draai het om: het kind legt een woord uit en jij raadt.' }];
  }
  return [`<div style="display:flex;flex-direction:column;gap:12px;width:${W}px;flex:1 1 auto">${items.map((q) => `<div class="vk-row" data-nlk-woord="${esc(q.w)}" style="width:${W}px;height:160px;flex-shrink:0">${cell(pic(q.p, 116), 'flex:0 0 150px;padding:4px', 'data-vk-look="1"')}${cell(`<div style="display:flex;flex-direction:column;gap:12px;align-items:flex-start;width:100%;padding:0 12px;box-sizing:border-box">${print(q.w, 27)}<div style="display:flex;align-items:center;gap:10px">${dot}${dot}${dot}${small('drie keer gezegd')}</div></div>`, 'flex:1 1 0')}${draw('Mijn tekening', 160, 100)}</div>`).join('')}</div>`, { items: items.map((q) => q.w) }, { doel: 'Het kind maakt een eigen woordenblad: het zegt het woord, gebruikt het en tekent er iets bij.', zo: 'Lees de tekst voor en wijs de woorden aan. Het kind zegt drie keer een zin met het woord en kleurt bij elke zin een rondje. Daarna tekent het er zelf iets bij: niet het plaatje na, maar iets wat bij het woord hoort.', voor: verhaal, leesL: 'De woorden', lees: items.map((q) => `${q.w}: ${q.u}`), key: 'Elke zin is goed als het woord erin past.', daarna: 'Het blad gaat mee naar huis. Het kind leert de woorden aan iemand anders.' }];
};
const P2 = (p) => (/[:/]/.test(p) ? p : P(p));
module.exports = M;
