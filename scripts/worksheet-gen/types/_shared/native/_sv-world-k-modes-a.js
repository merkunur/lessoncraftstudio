/**
 * _sv-world-k-modes-a.js: the Swedish pages of batch sv-world-k, part A: NO, teknik, mat, hälsa, trygg ute.
 * make(bank, kit): another language makes its own pages with its own bank. A mode is MODE(level, rng, ctx).
 */
'use strict';
const make = (B, K) => {
const { A, W, T, esc, cell, num, label, word, svgBox, box, dot, places, take, tries, nth, orders, withRight, rows, table, draw, drawRow, page, opt, lead, leadHtml, col, sortRows, orderCards, judgeCards, sc, pc, pic, circleAll, head, writeLine, colBox, sideOf, deal, pick, spots, talk, ask, judgePage } = K;
const U = B.UI, M = {};
const part = (lab, text, aloud = false) => (text ? { label: lab, text, aloud } : null);
const low = (t) => t[0].toLowerCase() + t.slice(1), Cap = (t) => t[0].toUpperCase() + t.slice(1);
const nr = (a) => a.map((s, i) => `${i + 1}. ${s}`).join('\n');
const key = (a) => a.map((s, i) => `${i + 1}: ${s}`).join('   ');
/** what every mode returns: title, page, what the copies differ in, and the parts for the teacher */
/** the drawing boxes of a page by their labels, when the steps do not speak of drawing yet */
const drawLabels = (html) => [...html.matchAll(/class="vk-draw"[^>]*><span class="vk-small"[^>]*>([^<]+)</g)].map((m) => '”' + m[1] + '”');
const withDraw = (so, html) => { const d = /[Rr]ita/.test(so) ? [] : drawLabels(html); return d.length ? `${so} ${U.ritaSist[d.length > 1 ? 1 : 0]} ${d.length > 1 ? d.slice(0, -1).join(', ') + ' ' + U.och + ' ' + d[d.length - 1] : d[0]}.` : so; };
const P = (title, html, meta, { so, las, facit, tank, prata }) => page(title, html, meta, [part(U.so, withDraw(so, html)), part(U.las, las, true), part(U.facit, facit), part(U.tank, tank), part(U.prata, prata)].filter(Boolean));
/** a table with things to sort for this copy: S.list holds { c: kind }, ix the kinds the page has, n rows */
const sorted = (ctx, salt, S, ix, n, o) => deal(ctx, salt, ix.map((c) => S.list.filter((y) => y.c === c)), n, o);
const vv = (rng) => Math.floor(rng.next() * 8);
M._ = { nr, key, P, sorted, vv };

/* ================================================================ K-962 Vårt träd genom året */
M.tradet = (lv, rng, ctx) => {
  const kind = nth(['bjork', 'ronn'], ctx), t = B.TREES[kind], S = ['host', 'vinter', 'var', 'sommar'], tr = (s) => ({ w: t[s], html: (px) => A.tree(kind, s, px) });
  const facts = `${t.w} på hösten: ${t.host}. På vintern: ${t.vinter}. På våren: ${t.var}. På sommaren: ${t.sommar}.`;
  if (lv === 3) {
    const o = nth(orders(4), ctx, 5, 2);
    const html = orderCards(o.map((i) => ({ w: S[i], order: i + 1, html: (w, h) => A.tree(kind, S[i], Math.min(w, h)) })), { cols: 4, avail: 226 }) + drawRow([U.idag, U.nasta], 430);
    return P('Vårt träd genom året', html, { key: o.map((i) => i + 1).join('') + kind }, { so: 'Välj ett träd på skolgården, gärna en björk eller en rönn. Gå till det en gång varje årstid. Barnen skriver 1 till 4 under bilderna och ritar trädet i dag. Spara bladet till nästa besök.', las: 'Skolan började på hösten. Skriv 1 under trädet på hösten. Vilken årstid kommer sedan? Skriv 2, 3 och 4.', facit: `Från vänster: ${o.map((i) => i + 1).join(', ')}.\n${facts}`, prata: 'Vad är likadant varje gång? Vad har ändrats sedan sist? Vilka djur bor i trädet eller äter av det?' });
  }
  const k = lv === 1 ? 2 : 3, pr = K.pairRng(ctx, 'trad' + lv), base = pr.shuffle(S), ss = sideOf(ctx).s ? [base[2], base[0], base[3], base[1]] : base, pos = spots(ctx, 'trad' + lv, 4, k);
  const L = ss.map((s, i) => ({ lead: (lpx) => cell(pic(B.SEASON[s].pic, Math.min(lpx, 60), true) + K.headWord(B.SEASON[s].w, 16), 'flex:1 1 0;padding:4px;flex-direction:column;gap:2px', 'data-vk-look="1"'), opts: withRight(tr(s), rng.shuffle(S.filter((x) => x !== s)).slice(0, k - 1).map(tr), pos[i]) }));
  return P('Vårt träd genom året', rows(L, { k, avail: 452, leadW: 128, picMax: 100 }) + draw(U.idag, 232), { key: ss.join('-') + kind }, { so: 'Välj ett träd på skolgården. Barnen ringar in trädet som hör till årstiden. Gå sedan ut och rita ert eget träd.', las: nr(ss.map((s) => B.SEASON[s].say)), facit: key(ss.map((s) => t[s])), prata: 'Vad gör trädet på vintern? Hur ser vårt träd ut i dag? Skriv datum på teckningen.' });
};

/* ================================================================ K-691 Vad äter djuren? */
M.djurmat = (lv, rng, ctx) => {
  const n = lv === 2 ? 5 : 4, k = lv === 1 ? 2 : lv === 2 ? 3 : 4, need = lv === 3 ? 2 : 1, F = B.FOOD;
  const an = pick(ctx, 'mat' + lv, B.EATERS.filter((a) => a.eats.length >= need), n), pos = lv === 3 ? [] : spots(ctx, 'mat' + lv, n, k);
  const { L, ans } = tries(() => {
    const count = {}, ans = [], ok = (f) => (count[f] || 0) < 2, use = (f) => { count[f] = (count[f] || 0) + 1; return f; };
    const L = an.map((a, i) => {
      const r = rng.shuffle(a.eats.filter(ok)).slice(0, need).map(use); if (r.length < need) throw new Error('clash');
      const w = rng.shuffle(a.not.filter(ok)).slice(0, k - need).map(use); if (w.length < k - need) throw new Error('clash');
      ans.push(r.map((f) => F[f].w).join(' och '));
      if (need === 1) return { lead: lead(a.pic), opts: withRight(opt(F[r[0]], { again: true }), w.map((f) => opt(F[f], { again: true })), pos[i]) };
      return { lead: lead(a.pic), need, opts: rng.shuffle(r.map((f) => opt(F[f], { again: true, right: true })).concat(w.map((f) => opt(F[f], { again: true })))) };
    });
    return { L, ans };
  });
  return P('Vad äter djuren?', rows(L, { k, avail: 690, leadW: lv === 3 ? 140 : 170, picMax: lv === 1 ? 128 : 104 }), { key: an.map((a) => a.w) }, { so: lv === 3 ? 'Barnen ringar in två saker som djuret äter i varje rad.' : 'Barnen ringar in det som djuret äter. En sak i varje rad.', las: nr(an.map((a) => (lv === 3 ? `Vad äter ${low(a.w)}? Ringa in två saker.` : `Vad äter ${low(a.w)}?`))), facit: key(ans) + '\n' + an.map((a) => a.say).join(' '), prata: 'Några djur äter bara växter. Andra äter djur. En del, som björnen, äter både och. De kallas allätare. Vad är du?' });
};

/* ================================================================ K-963 Djuren gör sig redo för vintern */
M.vintern = (lv, rng, ctx) => {
  const icon = [(px) => require('../su-de-k-art.js').leafPile(px), (px) => require('../su-de-k-art.js').south(px), (px) => pic('weather/snowflake', px, true)];
  const cols = B.WINTER.cols.map(([id, w], i) => ({ id, html: (px) => `<div style="display:flex;flex-direction:column;align-items:center;gap:2px"><div style="line-height:0">${icon[i](px)}</div>${K.headWord(w, 16)}</div>` }));
  const ix = lv === 1 ? [0, 2] : [0, 1, 2], n = lv === 3 ? 3 : 5, R = sorted(ctx, 'vinter' + lv, lv === 3 ? { ...B.WINTER, list: B.WINTER.list.filter((x) => !B.WINTER.why.some((q) => q.pic === x.pic)) } : B.WINTER, ix, n), Q = lv === 3 ? ask(ctx, 'vinterq', B.WINTER.why, 2, 3) : null;
  const html = table(ix.map((i) => cols[i]), sortRows(R), { leadW: 150, avail: lv === 3 ? 372 : 690 }) + (Q ? Q.html(180, 3, 150) + draw('Så klarar mitt djur vintern', 120) : '');
  return P('Djuren gör sig redo för vintern', html, { key: R.map((r) => r.x.w).concat(Q ? Q.Q.map((q) => q.q) : []) }, { so: 'Titta på de stora bilderna först: några djur sover, några flyger bort och några är ute hela vintern. Barnen färglägger ringen under rätt bild.' + (Q ? ' Läs sedan svaren, två gånger. Barnen ringar in siffran.' : ''), las: nr(R.map((r) => `Vad gör ${r.x.w} på vintern?`).concat(Q ? Q.las : [])), facit: key(R.map((r) => B.WINTER.cols[r.x.c][1].toLowerCase()).concat(Q ? Q.key : [])) + '\n' + R.map((r) => r.x.say).join(' '), prata: 'Vilka djur kan vi se på skolgården i vinter? Vad kan vi göra för småfåglarna?' });
};

/* ================================================================ K-964 Vi skördar */
M.skorda = (lv, rng, ctx) => {
  const ix = lv === 1 ? [0, 1] : lv === 2 ? [0, 1, 2] : [0, 1, 2, 3], n = lv === 1 ? 4 : lv === 2 ? 6 : 5, R = sorted(ctx, 'skord' + lv, B.HARVEST, ix, n);
  const html = table(ix.map((i) => { const c = B.HARVEST.cols[i]; return col(c[0], c[2], c[1], lv === 3 ? 15 : 17); }), sortRows(R), { leadW: lv === 3 ? 96 : 150, avail: lv === 2 ? 690 : 510, colPx: 62 }) + (lv === 2 ? '' : draw('Det här har vi skördat', 170));
  return P('Vi skördar: var växte maten?', html, { key: R.map((r) => r.x.w) }, { so: 'Ta gärna med en morot med blast och ett äpple. Barnen färglägger ringen under platsen där maten växte.', las: nr(R.map((r) => (r.x.c === 2 ? `Var växte det som ${r.x.w} är ${r.x.gj} av?` : `Var växte ${r.x.w}?`))), facit: key(R.map((r) => ['nere i jorden', 'på träd', 'som säd på åkern', 'i skogen'][r.x.c])) + (R.some((r) => r.x.note) ? '\n' + [...new Set(R.filter((r) => r.x.note).map((r) => r.x.note))].join(' ') : ''), tank: lv === 3 ? 'Ät aldrig bär eller svamp i skogen utan att en vuxen har sagt ja.' : '', prata: 'Vad har du själv plockat eller grävt upp? Vad smakar bäst alldeles nyskördat?' });
};

/* ================================================================ K-969 Vi dukar */
M.duka = (lv, rng, ctx) => {
  const n = lv === 1 ? 3 : 4, food = vv(rng) % 3, st = B.TRAY.slice(0, n), o = nth(orders(n), ctx, n === 3 ? 1 : 5, vv(rng) * 0);
  const cards = orderCards(o.map((i) => ({ w: st[i][1], order: i + 1, html: (w, h) => A.tray(st[i][0], w, h, food) })), { cols: n, avail: n === 3 ? 262 : 222 });
  let low = '', extra = '', fac = '';
  if (lv === 1) low = `<div data-dk-box data-vk-draw="1" class="vk-draw" style="width:${W}px;flex:1 1 auto;min-height:400px;display:flex;align-items:center;justify-content:center"><span class="vk-small" data-dk-box style="position:absolute;left:10px;top:6px">Min tallrik</span>${svgBox(A.svg(560, 372, '0 0 160 106', A.E(80, 53, 48, 48, '#FFFFFF', 1.2) + A.E(80, 53, 37, 37, '#FFFFFF', 0.8)))}</div>`;
  if (lv === 2) { const pos = spots(ctx, 'dukat', 2, 3), four = K.turn(ctx, 'dukatfel', [['swap', 'left', 'low', 'none'], ['swap', 'low', 'left', 'none'], ['swap', 'none', 'left', 'low']]), W2 = (sideOf(ctx).s ? [[four[0], four[2]], [four[1], four[3]]] : [[four[0], four[1]], [four[2], four[3]]]).map((q) => rng.shuffle(q)); low = K.later(K.rows([0, 1].map((r) => ({ opts: withRight({ w: 'rätt dukad', html: (w, h) => A.place('ok', w, Math.min(h, w * 0.75)) }, [W2[r][0], W2[r][1]].map((z) => ({ w: { swap: 'kniv och gaffel har bytt plats', low: 'glaset står nere vid kanten', left: 'glaset står över gaffeln', none: 'glaset fattas' }[z], html: (w, h) => A.place(z, w, Math.min(h, w * 0.75)) })), pos[r]) })), { k: 3, avail: 400, wide: true })); extra = '\nVilken plats är rätt dukad? Ringa in den i varje rad.'; fac = '\n' + key(pos.map((x) => `plats ${x + 1}`)) + ' (gaffeln till vänster, kniven och glaset till höger)'; }
  if (lv === 3) low = draw('Så dukar jag åt en kompis', 440);
  return P('Vi dukar: tallrik, glas, kniv och gaffel', cards + low, { key: o.map((i) => i + 1).join('') + food }, { so: 'Gå till matsalen och titta först. Barnen skriver siffrorna under bilderna i den ordning ni gör.' + (lv === 1 ? ' Rita sedan maten på tallriken.' : lv === 3 ? ' Rita sedan en dukad plats och duka på riktigt i klassrummet.' : ''), las: nr(st.map((s) => s[1])) + extra, facit: `Från vänster: ${o.map((i) => i + 1).join(', ')}.${fac}`, prata: 'Vad betyder lagom? Vad säger vi till dem som har lagat maten?' });
};

/* ================================================================ K-802 Matallergi */
M.allergi = (lv, rng, ctx) => {
  const cross = (p) => (w, h, px) => `<div style="position:relative;line-height:0">${pic(p, Math.min(px, 92), true)}<div style="position:absolute;left:0;top:0">${A.svg(Math.min(px, 92), Math.min(px, 92), '0 0 100 100', '<circle cx="50" cy="50" r="46" fill="none" stroke="#D9534F" stroke-width="6"/><path d="M18,82 L82,18" stroke="#D9534F" stroke-width="6"/>')}</div></div>`;
  const sd = sideOf(ctx).s, pr = K.pairRng(ctx, 'allergi' + lv), base = pr.shuffle(B.ALLERGY), al = sd ? [base[1], base[2], base[0]] : base, safe = pick(ctx, 'mat' + lv, B.SAFEFOOD, 6), used = new Set(); let html, las, facit, meta;
  const mine = (a, n) => { const s = K.pairRng(ctx, a.id + lv).shuffle(n === 1 ? a.easy : a.hid); return sd ? s.slice(-n) : s.slice(0, n); };
  if (lv === 1) {
    const pos = spots(ctx, 'al', 3, 3), R1 = al.map((a) => mine(a, 1)[0]), L = al.map((a, i) => ({ lead: leadHtml(cross(a.pic)), opts: withRight(opt(R1[i]), take(safe, 2, rng, used).map((x) => opt(x)), pos[i]) }));
    html = rows(L, { k: 3, avail: 440, leadW: 150, picMax: 118 }) + draw('Mat som vi alla kan äta', 240); las = nr(al.map((a) => `${a.name} tål inte ${a.tal}. Vad får ${a.name} inte äta? Ringa in det.`)); facit = key(R1.map((x) => x.w)) + '\n' + al.map((a) => a.why).join(' '); meta = al.map((a) => a.id).concat(R1.map((x) => x.w));
  } else {
    const m = lv === 2 ? 3 : 2, two = al.slice(0, m).map((a) => ({ a, r: mine(a, 2) }));
    const L = two.map(({ a, r }) => ({ need: 2, lead: leadHtml(cross(a.pic)), opts: rng.shuffle(r.map((x) => opt(x, { right: true })).concat(take(safe, 2, rng, used).map((x) => opt(x)))) }));
    const S = talk(ctx, 'als' + lv, B.ALLERGYSAY, lv === 2 ? 2 : 3);
    html = rows(L, { k: 4, avail: lv === 2 ? 440 : 290, leadW: 150, picMax: 104 }) + S.html(lv === 2 ? 190 : 250, m) + (lv === 3 ? draw('Mat som vi alla kan äta', 126) : '');
    las = nr(two.map(({ a }) => `${a.name} tål inte ${a.tal}. Ringa in två saker som ${a.name} inte får äta.`).concat(S.las));
    facit = key(two.map(({ r }) => r.map((x) => x.w).join(' och ')).concat(S.key)) + '\n' + two.map(({ a }) => a.why).join(' '); meta = two.flatMap(({ r }) => r.map((x) => x.w)).concat(S.S.map((s) => s.t));
  }
  return P('Matallergi: vi är rädda om varandra', html, { key: meta }, { so: 'Det röda strecket betyder: den här maten tål barnet inte. Barnen ringar in det som barnet måste låta bli.' + (lv === 1 ? '' : ' Läs sedan meningarna. Är det omtänksamt? Tummen upp eller tummen ner.'), las, facit, tank: 'Prata inte om ett barns allergi utan att barnet och familjen vill. Pröva aldrig om någon tål en mat. Vid svullnad, andnöd eller upprepade kräkningar: ge barnets medicin och ring 112.', prata: 'Vad gör vi för att alla ska kunna äta tillsammans på kalaset?' });
};

/* ================================================================ K-901 Förkylning */
M.smitta = (lv, rng, ctx) => {
  const J = judgePage(ctx, 'smitta', lv, B.GERMS, B.VACCINE, { drawLab: 'Så skyddar jag mina kompisar', v: vv(rng) });
  return P('Förkylning: hur smittar den?', J.html, { key: J.meta }, { so: 'Titta på bilderna tillsammans. Är det ett bra sätt att skydda varandra? Barnen ringar in tummen upp eller tummen ner.' + (lv === 1 ? '' : ' Läs sedan meningarna. Är det ett bra sätt? Tummen upp eller tummen ner.'), las: nr(J.las), facit: key(J.key), prata: 'Virus är så små att de inte syns. De kommer ut när vi nyser och hostar, och de följer med händerna. Tvätta med tvål i minst 20 sekunder, ungefär så länge som det tar att sjunga ”Blinka lilla stjärna”.', tank: 'Vaccin skyddar mot en viss sjukdom, till exempel mässling. Förkylda kan vi bli många gånger: flera hundra virus kan ge förkylning. Det är ingens fel att någon blir sjuk.' });
};

/* ================================================================ K-968 Borsta tänderna */
M.tander = (lv, rng, ctx) => {
  const n = lv === 1 ? 3 : 4, st = B.TEETH.slice(0, n), o = nth(orders(n), ctx, n === 3 ? 1 : 5, 1), v = vv(rng), days = ['mån', 'tis', 'ons', 'tors', 'fre', 'lör', 'sön'].slice(0, lv === 1 ? 5 : 7);
  const cards = orderCards(o.map((i) => ({ w: st[i][1], order: i + 1, html: sc(st[i][0], v) })), { cols: n, avail: n === 3 ? 252 : 212 });
  const cw = Math.floor((W - 90) / days.length) - 8, row = (icon, w2) => `<div style="display:flex;gap:8px;align-items:center;width:${W}px"><div data-dk-box style="width:82px;display:flex;flex-direction:column;align-items:center">${icon}${K.headWord(w2, 14)}</div>${days.map(() => `<div style="flex:1 1 0;display:flex;justify-content:center"><span class="vk-dot" data-dk-box style="width:48px;height:48px"></span></div>`).join('')}</div>`;
  const chart = `<div class="vk-cell" data-dk-box data-vk-open="1" style="width:${W}px;flex-direction:column;gap:12px;padding:12px 4px">${`<div style="display:flex;gap:8px;width:${W - 8}px"><span style="width:82px"></span>${days.map((d) => `<span style="flex:1 1 0;text-align:center" class="vk-label" data-dk-box>${d}</span>`).join('')}</div>`}${row(A.obj('sol', 52), 'MORGON')}${row(A.obj('manen', 52), 'KVÄLL')}</div>`;
  let low = '', q = '', f = '';
  if (lv === 3) { const D = rng.shuffle(B.DRINKS.slice()), at = D.findIndex((d) => d.w === 'vatten'); low = head('Törstig efter tandborstningen?') + K.later(rows([{ opts: D.map((d, j) => opt(d, { right: j === at })) }], { k: 3, avail: 150, picMax: 132 })); q = '\nDu är törstig när du har borstat tänderna på kvällen. Vad kan du dricka då? Ringa in det.'; f = `\nVatten. I läsk och saft finns socker.`; }
  else low = draw(lv === 1 ? 'Min tandborste' : 'Min mun. Har jag tappat någon tand?', lv === 1 ? 180 : 210);
  return P('Borsta tänderna morgon och kväll', cards + chart + low, { key: o.map((i) => i + 1).join('') + v }, { so: 'Barnen skriver siffrorna under bilderna. Ta sedan hem bladet och färglägg en ring varje gång tänderna är borstade.', las: nr(st.map((s) => s[1] + '.')) + q, facit: `Från vänster: ${o.map((i) => i + 1).join(', ')}.${f}`, tank: 'Tandkräm med fluor, en klick lika stor som barnets lillfingernagel. En vuxen hjälper till varje gång, tills barnet är 10 till 12 år. Det gör inget om det blir glömt någon gång: ringen får vara tom.', prata: (lv === 3 ? 'Vad är bäst för tänderna? ' : '') + 'Runt sex år lossnar de första mjölktänderna. Vem har en lös tand?' });
};

/* ================================================================ K-706 Sova och leka */
M.sova = (lv, rng, ctx) => {
  const n = lv === 1 ? 3 : 4, nm = lv === 1 ? 3 : 4, ev = lv === 3 ? [] : rng.shuffle(B.EVENING.slice()).slice(0, n), scene = (x) => (/^sc:/.test(x.pic) ? { ...x, html: (w, h) => A.scene(x.pic.slice(3), w, Math.min(h, w * 0.75), 1) } : x);
  const yes = pick(ctx, 'ror' + lv, B.MOVES, nm).map((x) => scene({ ...x, right: true })), no = pick(ctx, 'still' + lv, B.STILLS, nm), cells = K.pairRng(ctx, 'rorat' + lv).shuffle(Array.from({ length: 2 * nm }, (_, i) => i)).slice(0, nm), G = Array.from({ length: 2 * nm }, (_, i) => (cells.includes(i) !== !!sideOf(ctx).s ? yes : no).pop()); // the partner has them in the other cells
  const v = vv(rng), html = head('Hela kroppen rör sig') + circleAll(G, { cols: lv === 1 ? 3 : 4, avail: 262, need: nm, picMax: 112 }) +
    (lv === 3 ? head('Dag och natt') + drawRow(['Så rör jag mig', 'Så somnar jag'], 360) : head('Min kväll') + orderCards(ev.map((e) => ({ w: e.w, html: (w, h) => (/^sc:/.test(e.pic) ? A.scene(e.pic.slice(3), w, Math.min(h, w * 0.75), v) : pic(e.pic, Math.min(w, h, 120), true)) })), { cols: n, avail: lv === 1 ? 230 : 210, open: true }) + draw('Så sover jag', 120));
  return P('Sova och leka så att kroppen orkar', html, { key: G.filter((g) => g.right).map((g) => g.w).concat(ev.map((e) => e.w)) }, { so: `Barnen ringar in ${nm === 3 ? 'tre' : 'fyra'} saker där hela kroppen rör sig.${lv === 3 ? ' Sedan ritar de hur de rör sig och hur de somnar.' : ` Sedan skriver de 1, 2${n === 4 ? ', 3 och 4' : ' och 3'} i den ordning som det är hemma hos dem.`}`, las: `Ringa in allt där hela kroppen rör sig.${lv === 3 ? '\nRita hur du helst rör dig på dagen. Rita sedan hur du somnar på kvällen. Vad har du med dig i sängen?' : '\nVad gör du först på kvällen? Skriv 1 under den bilden. Vad gör du sedan? Om du inte gör det alls lämnar du rutan tom.'}`, facit: `Hela kroppen rör sig: ${G.filter((g) => g.right).map((g) => g.w).join(', ')}.${lv === 3 ? '' : '\nKvällen har inget facit. Familjer gör på olika sätt.'}`, prata: 'Barn mellan 6 och 12 år behöver sova ungefär 9 till 11 timmar. Det är bra att vara ute och röra sig minst en timme varje dag. Vad gör dig pigg? Vad gör dig lugn?' });
};

/* ================================================================ K-690 Klä dig efter vädret */
M.kladdig = (lv, rng, ctx) => {
  const pr = K.pairRng(ctx, 'vader' + lv), base = pr.shuffle(B.WEATHER), ws = sideOf(ctx).s ? [base[2], base[0], base[1]] : base, k = lv === 1 ? 2 : 4, need = lv === 1 ? 1 : lv === 2 ? 2 : 1, pos = spots(ctx, 'vader' + lv, 3, k);
  const half = (id, pool, n) => { const s = K.pairRng(ctx, id + lv).shuffle(pool); return sideOf(ctx).s ? s.slice(-n) : s.slice(0, n); }, again = (x, right) => opt(x, { again: true, right });
  const L = ws.map((w) => (lv === 3 ? { w, r: half(w.id, w.not, 1), o: rng.shuffle(w.fit.slice()).slice(0, 3) } : { w, r: half(w.id, w.fit, need), o: rng.shuffle(w.not.slice()).slice(0, k - need) }));
  const R = L.map(({ w, r, o }, i) => ({ need, lead: lead(w.pic), opts: need === 1 ? withRight(again(r[0]), o.map((x) => again(x)), pos[i]) : rng.shuffle(r.map((x) => again(x, true)).concat(o.map((x) => again(x)))) }));
  return P('Klä dig efter vädret', rows(R, { k, avail: 420, leadW: 160, picMax: 124 }) + draw('Så är jag klädd i dag', 262), { key: ws.map((w) => w.id).concat(L.flatMap(({ r }) => r.map((x) => x.w))) }, { so: lv === 3 ? 'Någon har packat väskan för fort. En sak i varje rad passar inte i vädret. Barnen ringar in den. Sedan ritar de hur de själva är klädda.' : need === 1 ? 'Barnen ringar in det som passar i vädret. En sak i varje rad.' : 'Barnen ringar in två saker som passar i vädret i varje rad.', las: nr(ws.map((w) => `${w.say} ${lv === 3 ? 'Vad ska vi ta upp ur väskan igen?' : lv === 2 ? 'Vilka två saker behöver du?' : 'Vad behöver du?'}`)), facit: key(L.map(({ r }) => r.map((x) => x.w).join(' och '))), prata: 'Hur känns luften i dag? Vad har du på dig närmast kroppen när det är kallt, och vad har du ytterst?' });
};

/* ================================================================ K-898 Ljus och mörker */
M.ljus = (lv, rng, ctx) => {
  const LI = ['ljust', 'skum', 'morkt'], o = nth(orders(3), ctx, 2, 1), two = nth([[0, 2], [2, 0]], ctx);
  const nS = lv === 1 ? 3 : 4, trap = lv === 3 ? pick(ctx, 'trap', B.ONLYBACK, 2) : [];
  const G = rng.shuffle(pick(ctx, 'lyser' + lv, B.SHINES, nS).map((x) => ({ ...x, right: true })).concat(trap, pick(ctx, 'inte' + lv, B.NOTSHINE, nS - trap.length)));
  const top = lv === 1 ? K.gridBox(two.map((i, j) => K.optCell(A.roomLight(LI[i], 312, 210), j, { w: LI[i], right: i === 0 }, 'padding:6px')).join(''), 2, 12, 'data-vk-row="0" data-vk-need="1"')
    : orderCards(o.map((i) => ({ w: LI[i], order: i + 1, html: (w, h) => A.roomLight(LI[i], w, h) })), { cols: 3, avail: 236 });
  const lys = G.filter((g) => g.right).map((g) => g.w).join(', ');
  return P('Ljus, skymning och mörker: när ser vi bäst?', top + circleAll(G, { cols: lv === 1 ? 3 : 4, avail: 262, need: nS, row: 1, picMax: 112 }) + draw(lv === 3 ? 'Min koja i mörkret. Var är ljuset?' : 'Det här lyser hemma hos mig', lv === 1 ? 160 : 176), { key: G.filter((g) => g.right).map((g) => g.w).concat(lv === 1 ? two.join('') : o.join('')) }, { so: 'Släck lampan i klassrummet och titta. Tänd igen. Vad såg ni? Gör sedan bladet.', las: `${lv === 1 ? 'I vilket rum ser du sakerna bäst? Ringa in det.' : 'Var ser du sakerna bäst? Skriv 1 där. Var ser du dem sämst? Skriv 3 där. Skriv 2 under den sista bilden.'}\nVilka saker lyser själva? Ringa in ${nS === 3 ? 'tre' : 'fyra'} saker.`, facit: `${lv === 1 ? 'Det ljusa rummet.' : `Från vänster: ${o.map((i) => i + 1).join(', ')}.`}\nLyser själva: ${lys}.${lv === 3 ? `\n${((t) => t[0].toUpperCase() + t.slice(1))(trap.map((x) => x.w).join(' och '))} lyser inte ${'av sig själva'}. De skickar tillbaka ljus som kommer från något annat.` : ''}`, tank: 'Titta aldrig rakt mot solen och lys inte någon i ögonen.' });
};

/* ================================================================ K-967 Skuggor */
M.skugga = (lv, rng, ctx) => {
  const n = lv === 3 ? 3 : 4, k = lv === 1 ? 2 : 3, S = pick(ctx, 'skugga' + lv, B.SHADOWS, n), pos = spots(ctx, 'skugga' + lv, n, k), as = S.map((s) => rng.shuffle(s.slice()));
  const shade = (x) => ({ w: 'skuggan av ' + x.w, html: (px) => (/^obj:/.test(x.pic) ? `<div style="line-height:0;${A.SHADOW}">${pic(x.pic, px)}</div>` : K.img(x.pic, px, true, A.SHADOW)) });
  const L = as.map((s, i) => ({ lead: lead(s[0].pic), opts: withRight(shade(s[0]), s.slice(1, k).map(shade), pos[i]) }));
  let low = '', las = nr(as.map((s) => `Vilken är skuggan av ${s[0].w}?`)), fac = key(pos.map((p) => `skugga ${p + 1}`));
  if (lv === 3) { const near = sideOf(ctx).s; low = K.gridBox([near, 1 - near].map((x, j) => K.optCell(A.lampScene(!!x, 296), j, { w: x ? 'nallen nära lampan' : 'nallen långt från lampan', right: !!x }, 'padding:6px')).join(''), 2, 12, 'data-vk-row="3" data-vk-need="1"') + draw('Min skugga', 130); las += '\nSist: På vilken bild är skuggan störst? Ringa in den. Var står nallen då?'; fac += `\nStörst skugga: bild ${near ? 1 : 2}. Nallen står nära lampan.`; }
  return P('Skuggteater med ficklampa', rows(L, { k, avail: lv === 3 ? 312 : 690, leadW: 170, picMax: lv === 1 ? 128 : 112 }) + low, { key: as.map((s) => s[0].w).concat(pos.join('')) }, { so: 'Häng upp ett lakan och lys med en ficklampa. Håll handen eller en leksak framför. Gör sedan bladet.', las, facit: fac, tank: 'Lys inte någon i ögonen.', prata: 'Skuggan blir där ljuset inte kommer fram. Vad händer när ni flyttar saken närmare lampan?' });
};

/* ================================================================ K-896 Forskarens verktyg */
M.verktyg = (lv, rng, ctx) => {
  const ix = lv === 1 ? (sideOf(ctx).s ? [2, 3] : [0, 1]) : [0, 1, 2, 3], n = lv === 2 ? 6 : 4;
  const mine = lv === 1 && ix.map((c) => K.pairRng(ctx, 'verktyg1' + c).shuffle(B.TOOLS.list.filter((y) => y.c === c)));
  const R = lv === 1 ? K.turn(ctx, 'verktyg1', [[0, 1, 1, 0], [1, 0, 0, 1], [0, 1, 0, 1], [1, 0, 1, 0], [0, 0, 1, 1], [1, 1, 0, 0]]).map((c) => (sideOf(ctx).s ? 1 - c : c)).map((c) => ({ x: mine[c].pop(), right: c })) : sorted(ctx, 'verktyg' + lv, B.TOOLS, ix, n);
  const html = table(ix.map((i) => { const c = B.TOOLS.cols[i]; return col(c[0], c[2], c[1]); }), sortRows(R), { leadW: lv === 1 ? 170 : 122, avail: lv === 3 ? 452 : lv === 1 ? 500 : 690, colPx: 66 }) + (lv === 2 ? '' : draw(lv === 1 ? (ix[0] ? 'Det här mätte vi' : 'Det här undersökte vi') : 'Min fråga: det här vill jag ta reda på', lv === 1 ? 180 : 228));
  const why = ['Med luppen ser vi små saker stora.', 'Med vågen får vi veta hur tung en sak är.', 'Med linjalen får vi veta hur lång en sak är.', 'Med måttet får vi veta hur mycket det är.'];
  return P('Forskarens verktyg: lupp, våg, linjal och mått', html, { key: R.map((r) => r.x.w) }, { so: 'Lägg fram verktygen och låt barnen pröva dem först. Säg vad de heter. Barnen färglägger ringen under verktyget som hjälper.', las: nr(R.map((r) => r.x.say)), facit: key(R.map((r) => B.TOOLS.cols[r.x.c][1].toLowerCase())), prata: ix.map((i) => why[i]).join(' ') + ' Vad vill ni undersöka i dag?' });
};

/* ================================================================ K-694 Putta eller dra */
M.knuffa = (lv, rng, ctx) => {
  const n = lv === 2 ? 6 : 4, v = vv(rng), f = (ok) => (x) => ({ id: x[0], w: x[0], say: x[1], ok }), list = deal(ctx, 'knuffa' + lv, [B.PUSH.map(f(true)), B.PULL.map(f(false))], n, { loose: true }).map((z) => z.x);
  const sg = (w, d) => [w, () => `<div data-dk-box style="display:flex;flex-direction:column;align-items:center;gap:0"><div style="line-height:0">${A.svg(lv === 2 ? 66 : 84, lv === 2 ? 16 : 20, '0 0 84 20', '<circle cx="12" cy="10" r="7" fill="#F2784B" stroke="#3A3530" stroke-width="1.6"/><path d="' + (d ? 'M26,10 L70,10 M60,3 L70,10 L60,17' : 'M74,10 L30,10 M40,3 L30,10 L40,17') + '" fill="none" stroke="#3A3530" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>')}</div>${K.headWord(w, lv === 2 ? 14 : 16)}</div>`];
  const who = (s) => (/^En vuxen/.test(s) ? 'den vuxna' : /^Barnen/.test(s) ? 'de' : 'barnet');
  const html = judgeCards(list.map((x, i) => ({ w: x.say, right: x.ok ? 0 : 1, html: sc(x.id, v + i * 3) })), { cols: lv === 2 ? 3 : 2, avail: lv === 3 ? 440 : lv === 2 ? 480 : 690, signs: [sg('PUTTA', true), sg('DRA', false)], signPx: 46, wide: true }) + (lv === 1 ? '' : lv === 2 ? draw('Det här kan jag putta på', 200) : drawRow(['Här puttar jag', 'Här drar jag'], 240));
  return P('Putta eller dra?', html, { key: list.map((x) => x.id) }, { so: 'Pröva först på riktigt: putta en stol framför dig och dra den sedan efter dig. Den röda pricken är den som puttar eller drar. Pilen visar åt vilket håll saken rör sig.', las: nr(list.map((x) => `${x.say} Puttar eller drar ${who(x.say)}?`)), facit: key(list.map((x) => (x.ok ? 'puttar' : 'drar'))), prata: 'Vad händer om ni puttar hårdare? Vad behöver man dra i för att öppna?', tank: 'Vi puttar på saker, aldrig på varandra.' });
};

/* ================================================================ K-897 Magneten */
M.magnet = (lv, rng, ctx) => {
  const n = lv === 1 ? 4 : 5; let L = deal(ctx, 'magnet' + lv, [B.MAGNET.yes.map((x) => ({ ...x, ok: true })), B.MAGNET.no], lv === 3 ? 4 : n).map((z) => z.x);
  if (lv === 3) { const T = pick(ctx, 'magnett', B.MAGNET.trap, 1)[0]; L = tries(() => { const at = 1 + Math.floor(rng.next() * 4), l = L.slice(0, at).concat(T, L.slice(at)); if (l.some((x, i) => i > 1 && !x.ok && !l[i - 1].ok && !l[i - 2].ok)) throw new Error('clash'); return l; }); }
  const hc = (id, inner) => ({ id, html: (px) => `<div style="display:flex;flex-direction:column;align-items:center;gap:2px">${inner(px)}</div>` }), ja = (px) => K.thumb(true, px - 14), nej = (px) => K.thumb(false, px - 14);
  let html;
  if (lv === 1) html = table([hc('fastnar', (px) => ja(px) + K.headWord('FASTNAR')), hc('fastnar inte', (px) => nej(px) + K.headWord('FASTNAR INTE'))], L.map((x) => ({ right: x.ok ? 0 : 1, w: x.w, lead: lead(x.pic) })), { leadW: 170, avail: 500 }) + draw('Min magnet fastnade på', 180);
  else html = guessTable(L, lv === 2 ? 690 : 560, ja, nej) + (lv === 3 ? draw('Vi hittade något annat som fastnar', 118) : '');
  return P('Vad fastnar på magneten?', html, { key: L.map((x) => x.w) }, { so: lv === 1 ? 'Varje grupp får en stor magnet och sakerna på bladet. Barnen prövar och färglägger ringen.' : 'Varje grupp får en stor magnet och sakerna på bladet. Barnen färglägger först sin gissning. Sedan prövar de och färglägger det som hände.', las: nr(L.map((x) => `Fastnar ${x.w}?${lv === 1 ? '' : ' Vad tror du? Pröva sedan.'}`)), facit: key(L.map((x) => (x.ok ? 'fastnar' : 'fastnar inte'))) + '\nMagneten drar till sig järn. Stål är mest järn, därför fastnar många saker av stål.' + (lv === 3 ? ' Aluminium är också en metall, men den fastnar inte.' : ''), tank: 'Använd stora magneter. Små magneter är farliga att svälja och får aldrig vara i munnen. Håll magneten borta från datorer och telefoner.' + (L.some((x) => /sax|spik|skruv/.test(x.w)) ? ' En vuxen är med när ni använder sax, spik och skruv.' : ''), prata: 'En gissning som inte stämmer är inte fel. Då har vi lärt oss något.' });
};
const guessTable = (L, avail, ja, nej) => {
  const leadW = 130, headH = 96, n = L.length, rowH = Math.floor((avail - headH - 10 - (n - 1) * 10) / n), lpx = Math.min(110, rowH - 12);
  const hd = (w, f) => cell(`<div style="display:flex;flex-direction:column;align-items:center;gap:2px">${K.headWord(w)}<div style="display:flex;gap:44px">${ja(58)}${nej(58)}</div></div>`, `flex:1 1 0;${f}`);
  return colBox(`<div class="vk-row" style="height:${headH}px"><span style="width:36px;flex-shrink:0"></span><span style="width:${leadW}px;flex-shrink:0"></span>${hd('JAG GISSAR', '')}${hd('VI PRÖVADE', '')}</div>` + L.map((x, i) => `<div class="vk-row" data-vk-row="${i}" data-vk-need="1" data-vk-w="${esc(x.w)}" style="height:${rowH}px">${num(i + 1)}<div style="width:${leadW}px;flex-shrink:0;display:flex">${lead(x.pic)(lpx)}</div>${cell(dot + dot, 'flex:1 1 0;gap:62px', 'data-vk-open="1"')}${cell(['fastnar', 'fastnar inte'].map((w, j) => `<span data-dk-box data-vk-opt="${j}" data-vk-w="${w}"${(x.ok ? 0 : 1) === j ? ' data-vk-right="1"' : ''}>${dot}</span>`).join(''), 'flex:1 1 0;gap:62px')}</div>`).join(''), 10);
};

/* ================================================================ K-974 Vilken båt bär mest? */
M.batar = (lv, rng, ctx) => {
  const m = lv === 1 ? 2 : 3, bo = rng.shuffle(B.BOATS.slice()).slice(0, m), max = lv === 1 ? 5 : 10;
  const nums = Array.from({ length: lv === 1 ? 5 : 7 }, (_, i) => i + 2), all = (m === 2 ? nums.flatMap((a) => nums.map((b) => [a, b])) : nums.flatMap((a) => nums.flatMap((b) => nums.map((c) => [a, b, c])))).filter((q) => q.every((x, i) => !i || x > q[i - 1])), ns = K.turn({ seedVariant: K.noOf(ctx) * 2 }, 'batarn' + lv, all).slice(); // every copy has its own numbers
  { const at = K.pairRng(ctx, 'batar' + lv).shuffle(ns.map((_, i) => i)), s = ns.slice().sort((x, y) => y - x); at.forEach((r, i) => { ns[i] = s[(r + sideOf(ctx).s) % m]; }); } // the best boat sits elsewhere on the other copy
  const rank = (i) => ns.filter((x) => x > ns[i]).length + 1, best = ns.indexOf(Math.max(...ns));
  const show = (i) => (w, h) => { const px = Math.min(w, h); return pic(bo[i].pic, px, true, ns[i]); };
  const top = lv === 3 ? orderCards(bo.map((b, i) => ({ w: b.w, order: rank(i), html: show(i) })), { cols: 3, avail: 226 }) : K.gridBox(bo.map((b, i) => K.optCell(show(i)(180, 168), i, { w: b.w + ', ' + ns[i] + ' stenar', right: i === best }, 'padding:6px;height:180px')).join(''), m, 12, 'data-vk-row="0" data-vk-need="1"');
  const row = (b) => `<div class="vk-row" data-vk-open="1" style="height:${lv === 1 ? 108 : 86}px">${cell(pic(b.pic, lv === 1 ? 92 : 72, true, 0), 'width:112px;flex-shrink:0')}${cell(`<div style="display:flex;gap:${max === 5 ? 26 : 9}px">${Array.from({ length: max }, () => `<span class="vk-dot" data-dk-box style="width:${max === 5 ? 48 : 40}px;height:${max === 5 ? 48 : 40}px"></span>`).join('')}</div>`, 'flex:1 1 0')}</div>`;
  const html = top + head('Våra båtar bär så här många stenar') + colBox(bo.map(row).join(''), 10) + draw(lv === 3 ? 'Vår båt ska bli bättre. Så här bygger vi om den' : 'Vår båt', lv === 1 ? 262 : lv === 2 ? 216 : 160);
  return P('Vilken båt bär mest?', html, { key: bo.map((b, i) => b.w + ns[i]) }, { so: 'Bygg båtar av bark, en plastlåda och folie. Lägg i lika stora stenar, en i taget, tills båten sjunker. Barnen färglägger en ring för varje sten som båten bar.', las: (lv === 3 ? 'Titta på bilderna och räkna stenarna. Skriv 1 under båten som bär flest, sedan 2 och 3.' : 'Titta på bilderna och räkna stenarna. Vilken båt bär flest? Ringa in den.') + '\nVilken av våra båtar tror du bär mest? Nu prövar vi.', facit: (lv === 3 ? `Från vänster: ${bo.map((_, i) => rank(i)).join(', ')} ` : `${bo[best].w[0].toUpperCase() + bo[best].w.slice(1)} `) + `(${bo.map((b, i) => `${b.w} ${ns[i]}`).join(', ')}).\nEr egen undersökning har inget facit. Skriv upp det som hände.`, tank: 'Lek med vatten i en balja, och alltid med en vuxen bredvid.', prata: 'Varför bär en bred båt mer? Vad kan ni ändra på er båt?' });
};

/* ================================================================ K-975 Eldetektiverna */
M.el = (lv, rng, ctx) => {
  const ix = lv === 1 ? [0, 2] : [0, 1, 2], n = lv === 3 ? 4 : 5, R = sorted(ctx, 'el' + lv, B.POWER, ix, n), S = lv === 3 ? talk(ctx, 'elsay', B.ELSAY, 2) : null;
  const html = table(ix.map((i) => { const c = B.POWER.cols[i]; return col(c[0], c[2], lv === 1 && i === 0 ? 'BEHÖVER EL' : c[1]); }), sortRows(R), { leadW: 150, avail: lv === 3 ? 420 : 690 }) + (S ? S.html(160, 4) + draw('Det här släcker jag när jag går', 100) : '');
  return P('Eldetektiverna: vad behöver el?', html, { key: R.map((r) => r.x.w).concat(S ? S.S.map((s) => s.t) : []) }, { so: 'Gå först runt i klassrummet och leta efter saker med sladd. Barnen färglägger sedan ringen under rätt bild.' + (S ? ' Läs sedan meningarna. Är det klokt? Tummen upp eller tummen ner.' : ''), las: nr(R.map((r) => `Behöver ${r.x.w} el${lv === 1 ? '?' : ' ur väggen, ett batteri eller ingen el?'}`).concat(S ? S.las : [])), facit: key(R.map((r) => ({ 0: lv === 1 ? 'behöver el' : 'el ur väggen', 1: 'batteri', 2: 'ingen el' }[r.x.c])).concat(S ? S.key : [])), tank: 'Saker med batteri behöver också el. Har barnet en annan sort hemma, låt det berätta. Stoppa aldrig fingrar eller saker i vägguttaget. Rör inte en trasig sladd.' + (lv === 1 ? '' : ' Använda batterier lämnas till återvinning, och små runda batterier är farliga att svälja.'), prata: 'Vad kan vi släcka eller stänga av när vi går hem?' });
};

/* ================================================================ K-976 Laga */
M.laga = (lv, rng, ctx) => {
  const n = lv === 1 ? 4 : lv === 2 ? 5 : 3, k = lv === 1 ? 2 : lv === 2 ? 3 : 4, F = B.REPAIR.fix, ids = Object.keys(F), sew = (l) => l.filter((x) => x.f === 'nal').length <= (n === 5 ? 2 : n === 4 ? 2 : 1) && l.filter((x) => x.f === 'pump').length < 2;
  const L = pick(ctx, 'laga' + lv, B.REPAIR.list, n, sew), pos = spots(ctx, 'laga' + lv, n, k);
  const R = L.map((x, i) => ({ lead: lead(x.pic), opts: withRight(opt(F[x.f], { again: true }), rng.shuffle(ids.filter((f) => f !== x.f && !(x.f === 'nal' && f === 'tejp'))).slice(0, k - 1).map((f) => opt(F[f], { again: true })), pos[i]) }));
  return P('Laga i stället för att slänga', rows(R, { k, avail: lv === 3 ? 380 : 690, leadW: lv === 3 ? 150 : 180, picMax: 118 }) + (lv === 3 ? draw('Det här vill jag laga', 300) : ''), { key: L.map((x) => x.w) }, { so: 'Titta på verktygen först: nål och tråd, tejp, pump, batterier och skruvmejsel. Barnen ringar in det som behövs för att laga saken. Laga gärna något på riktigt efteråt.', las: nr(L.map((x) => `${x.w[0].toUpperCase() + x.w.slice(1)}. Vad behöver vi för att ${x.lag || 'laga den'}?`)), facit: key(L.map((x) => F[x.f].w)), tank: 'Nål, tråd och verktyg använder barnen tillsammans med en vuxen.', prata: 'Vad händer med en sak som vi slänger? Vem kan laga cyklar, skor eller kläder där vi bor?' });
};

/* ================================================================ K-702 Min frödagbok */
M.fro = (lv, rng, ctx) => {
  const n = lv === 1 ? 3 : 4, st = B.SOW.slice(0, n), o = nth(orders(n), ctx, n === 3 ? 1 : 5, 3), seed = nth(['ärtor', 'solrosfrön'], ctx), boxes = lv === 1 ? 2 : lv === 2 ? 2 : 3;
  const cards = orderCards(o.map((i) => ({ w: st[i][1], order: i + 1, html: (w, h) => A.obj(st[i][0], Math.min(w, h), seed) })), { cols: n, avail: n === 3 ? 270 : 222 });
  const day = (i) => `<div style="flex:1 1 0;display:flex;flex-direction:column;gap:6px;min-width:0">${writeLine(U.dag, Math.floor((W - (boxes - 1) * 12) / boxes))}${draw(lv === 3 && i === 2 ? 'Så här blev det' : '', 330, 100, 'width:auto;flex:1 1 auto;')}</div>`;
  return P('Min frödagbok', cards + head('Så här ser det ut i min kartong') + `<div style="display:flex;gap:12px;width:${W}px;flex:1 1 auto;min-height:0">${Array.from({ length: boxes }, (_, i) => day(i)).join('')}</div>`, { key: o.map((i) => i + 1).join('') + seed }, { so: `Så ${seed} i en mjölkkartong på fönsterbrädan. Barnen skriver siffrorna under bilderna. Rita sedan i dagboken: ${boxes === 2 ? 'samma dag och efter en vecka' : 'samma dag, efter en vecka och efter två veckor'}. En vuxen hjälper till med datumet.`, las: nr(st.map((s) => s[1])), facit: `Från vänster: ${o.map((i) => i + 1).join(', ')}.\nDagboken har inget facit. Rita det ni ser, också om det inte har hänt något.`, prata: 'Vad behöver fröet för att växa? Vad händer om vi glömmer att vattna?', tank: 'Gör ett litet hål i botten så att vattnet kan rinna ut. Tvätta händerna efteråt.' });
};

/* ================================================================ K-973 Småkryp */
M.smakryp = (lv, rng, ctx) => {
  const ix = lv === 1 ? [0, 1] : lv === 2 ? [0, 1, 2] : [0, 1, 2, 3], n = lv === 1 ? 3 : 5, one = (l) => l.filter((y) => /snigel/.test(y.w)).length < 2 && l.filter((y) => /foting/.test(y.w)).length < 2, R = sorted(ctx, 'kryp' + lv, B.LEGS, ix, n, { test: one, loose: lv < 3 });
  const cols = ix.map((i) => ({ id: B.LEGS.cols[i][1], html: () => `<div style="display:flex;flex-direction:column;align-items:center"><span class="vk-word" data-dk-box style="font-size:${i === 3 ? 30 : 40}px;line-height:46px">${B.LEGS.cols[i][0]}</span>${i === 3 ? '' : K.headWord('BEN', 16)}</div>` }));
  return P('Småkryp på skolgården', table(cols, sortRows(R), { leadW: 170, avail: lv === 1 ? 440 : 560, headH: 88 }) + draw('Ett kryp som vi hittade', lv === 1 ? 240 : 118), { key: R.map((r) => r.x.w) }, { so: 'Leta småkryp under stenar och löv. Titta, räkna benen och lägg tillbaka stenen försiktigt. På bladet räknar barnen benen och färglägger ringen.' + (lv === 3 ? ' ”Fler” betyder fler än åtta ben.' : ''), las: nr(R.map((r) => `Hur många ben har ${r.x.w}?`)), facit: key(R.map((r) => ({ 0: 'inga ben', 1: '6 ben', 2: '8 ben', 3: 'fler än 8 ben' }[r.x.c]))) + '\nInsekter har sex ben.' + (R.some((r) => r.x.w === 'gråsuggan') ? ' Gråsuggan har 14 ben.' : ''), tank: 'Vi tittar och släpper ut krypet där vi hittade det. Vi låter humlor och bin vara i fred.', prata: 'Var bor krypen? Vad behöver de?' });
};

/* ================================================================ K-804 Här kan vi leka tryggt */
M.platser = (lv, rng, ctx) => {
  const J = judgePage(ctx, 'plats', lv, B.PLACES, B.PLACESAY, { drawLab: 'Här leker jag helst', v: vv(rng) });
  return P('Här kan vi leka tryggt', J.html, { key: J.meta }, { so: 'Gå runt på skolgården och visa var gränsen går. Barnen ringar in tummen upp om det är tryggt att leka så här.' + (lv === 1 ? '' : ' Läs sedan meningarna. Är det klokt? Tummen upp eller tummen ner.'), las: nr(J.las), facit: key(J.key), tank: 'Barn går aldrig ut på isen eller ner till vattnet utan en vuxen. En is kan se tjock ut och ändå brista.', prata: 'Vem säger vi till innan vi går iväg? Var får vi vara på rasten?' });
};

/* ================================================================ K-971 Vi är försiktiga med djuren */
M.djurvard = (lv, rng, ctx) => {
  const n = lv === 3 ? 3 : 4, k = lv === 1 ? 2 : 3, Q = ask(ctx, 'djur' + lv, B.ANIMALCARE.map((x) => ({ ...x, q: `${x.say} Vad gör du?` })), n, k);
  return P('Vi är försiktiga med djuren', Q.html(lv === 3 ? 372 : 690, 0, 200) + (lv === 3 ? draw('Så tar jag hand om ett djur', 308) : ''), { key: Q.Q.map((x) => x.w).concat(Q.pos.join('')) }, { so: 'Läs hela raden högt. Läs svaren en gång till. Barnen ringar in siffran för det som är snällt och försiktigt.', las: nr(Q.las), facit: key(Q.key), tank: 'Vilda djurungar är nästan aldrig övergivna. Mamman är nära men vågar inte komma när vi står där. Tvätta händerna när ni har rört vid ett djur.', prata: 'Hur märker man att ett djur vill vara i fred?' });
};

/* ================================================================ K-778 Vi är rädda om naturen */
M.jorden = (lv, rng, ctx) => {
  const J = judgePage(ctx, 'jorden', lv, B.EARTH, B.EARTHSAY, { drawLab: 'Det här kan jag göra', v: vv(rng) });
  return P('Vi är rädda om naturen', J.html, { key: J.meta }, { so: 'Barnen ringar in tummen upp om det är bra för naturen, och tummen ner om det inte är det.', las: nr(J.las), facit: key(J.key), prata: 'Vad kan vi göra i klassen? Vuxna bestämmer det mesta, och ingen klarar allt. Ett litet steg räcker i dag.', tank: 'Undvik att jämföra familjer. Alla kan inte välja bort bilen.' });
};

/* ================================================================ K-977 Vi övar på skolvägen */
M.skolvag = (lv, rng, ctx) => {
  const v = vv(rng);
  if (lv === 1) {
    const J = judgePage(ctx, 'over', 1, B.CROSS, [], { v });
    return P('Vi övar på skolvägen', J.html, { key: J.meta.concat(v) }, { so: 'Gå en runda nära skolan först. Barnen ringar in tummen upp om det är ett säkert sätt att gå över gatan.', las: nr(J.las), facit: key(J.key), tank: 'Sexåringar går över gatan tillsammans med en vuxen. Titta åt båda hållen också när gubben är grön.', prata: 'Vad betyder den röda gubben? Vad gör vi om det inte finns något övergångsställe?' });
  }
  const o = nth(orders(4), ctx, 5, 4), cards = orderCards(o.map((i) => ({ w: B.STREET[i][1], order: i + 1, html: sc(B.STREET[i][0], v) })), { cols: 4, avail: 212 });
  const seen = sideOf(ctx).s, two = K.gridBox([seen, 1 - seen].map((r, j) => K.optCell(A.scene('ljusmork', 300, 176, v, { reflex: !!r }), j, { w: r ? 'barnet med reflex' : 'barnet utan reflex', right: !!r }, 'padding:6px')).join(''), 2, 12, 'data-vk-row="1" data-vk-need="1"');
  return P('Vi övar på skolvägen', cards + two + (lv === 2 ? draw('Det här ser jag på vägen till skolan', 250) : drawRow(['Mitt hem', 'På vägen', 'Skolan'], 250)), { key: o.map((i) => i + 1).join('') + seen + v }, { so: 'Öva vid trottoarkanten: stanna, titta, vänta, gå. Barnen skriver sedan 1 till 4 under bilderna.' + (lv === 3 ? ' Sist ritar de sin egen väg i tre bilder och berättar om den.' : ''), las: nr(B.STREET.map((s) => s[1])) + '\nDet är mörkt. Vilket barn syns bäst för den som kör bilen? Ringa in det.', facit: `Från vänster: ${o.map((i) => i + 1).join(', ')}.\nBarnet med reflex, bild ${seen ? 1 : 2}. Med reflex syns du på ungefär 125 meters håll, utan reflex på 20 till 30 meter.`, tank: 'Sexåringar går över gatan tillsammans med en vuxen. Använd övergångsstället när det finns ett. Titta åt båda hållen också när gubben är grön.', prata: 'Var är det svårt att se på vår väg? Var är din reflex?' });
};

/* ================================================================ K-803 Bälte, bälteskudde och hjälm */
M.skydd = (lv, rng, ctx) => {
  const n = lv === 3 ? 3 : 4, k = lv === 1 ? 2 : lv === 2 ? 3 : 4, Tg = B.GEAR.things, L = pick(ctx, 'skydd' + lv, B.GEAR.list, n, (l) => l.filter((x) => x.g === 'hjalm').length === (n === 4 ? 2 : 1) || (n === 3 && l.filter((x) => x.g === 'hjalm').length === 2)), pos = spots(ctx, 'skydd' + lv, n, k);
  const R = L.map((x, i) => { const near = rng.shuffle(Object.keys(Tg).filter((g) => g !== x.g && g !== 'reflex' && !(x.g === 'kudde' && g === 'hjalm') && !(x.g === 'reflex' && g === 'vast') && !(x.w === 'åka kanot' && g === 'hjalm') && !(x.w === 'åka skridskor' && g === 'vast'))).map((g) => Tg[g]), far = rng.shuffle(B.GEAR.not.slice()); return { lead: lead(x.pic), opts: withRight(opt(Tg[x.g], { again: true }), (lv === 1 ? near.slice(0, 1) : near.slice(0, k - 2).concat(far)).slice(0, k - 1).map((y) => opt(y, { again: true })), pos[i]) }; });
  return P('Bälte, bälteskudde och hjälm', rows(R, { k, avail: lv === 3 ? 380 : 690, leadW: lv === 3 ? 150 : 180, picMax: 118 }) + (lv === 3 ? draw('Så skyddar jag mig', 300) : ''), { key: L.map((x) => x.w).concat(pos.join('')) }, { so: 'Ta med en hjälm och en reflex och låt barnen känna och pröva. Barnen ringar in det som skyddar.', las: nr(L.map((x) => x.say)), facit: key(L.map((x) => Tg[x.g].w)), tank: 'Den som är kortare än 135 centimeter ska ha ett särskilt skydd i bilen, till exempel bälteskudde. Barn under 15 år ska ha cykelhjälm. Ta av hjälmen när ni klättrar och leker.', prata: 'Hur sitter hjälmen rätt? Den ska täcka pannan och bandet ska vara spänt.' });
};

/* ================================================================ K-970 112 */
M.ring112 = (lv, rng, ctx) => {
  const big = () => `<span class="vk-word" data-dk-box style="font-size:26px;line-height:30px;color:#C0392B">112</span>`, vux = (px) => A.svg(Math.round((px + 6) * 0.72), px + 6, '-26 -106 78 110', A.big(1, 0, { y: 0 }) + A.kid(0, 33, { y: 0, s: 0.74 })), signPx = lv === 1 ? 74 : lv === 2 ? 66 : 58;
  const n = lv === 3 ? 2 : 4, L = deal(ctx, 'ring' + lv, [B.URGENT.filter((x) => x.ok), B.URGENT.filter((x) => !x.ok)], n, { loose: true }).map((z) => z.x), v = vv(rng);
  const cards = judgeCards(L.map((x, i) => ({ w: x.w, right: x.ok ? 0 : 1, html: x.p ? pc(x.p) : sc(x.sc, v + i) })), { cols: 2, avail: lv === 1 ? 690 : lv === 2 ? 470 : 262, signs: [['112', big], ['en vuxen hjälper', vux]], signPx });
  const pad = (h) => `<div class="vk-cell" data-dk-box data-vk-open="1" style="width:${W}px;flex:1 1 auto;min-height:${h}px;gap:44px"><div style="display:grid;grid-template-columns:repeat(3,54px);gap:8px">${[1, 2, 3, 4, 5, 6, 7, 8, 9, 0].map((d) => cell(`<span class="vk-word" data-dk-box style="font-size:28px;line-height:32px">${d}</span>`, `width:54px;height:50px${d ? '' : ';grid-column:2'}`)).join('')}</div><div style="display:flex;gap:14px">${[1, 2, 3].map(() => `<span class="vk-box" data-dk-box style="width:74px;height:84px"></span>`).join('')}</div></div>`;
  const Q = lv === 3 ? ask(ctx, 'ringq', B.CALL, 2, 3) : null, low = lv === 1 ? '' : (Q ? Q.html(180, n) : '') + pad(lv === 2 ? 200 : 190);
  return P('Vi ringer 112 när det är bråttom', cards + low, { key: L.map((x) => x.w).concat(Q ? Q.Q.map((q) => q.q) : []) }, { so: 'Barnen ringar in 112 när någon är i fara, och den vuxna när det räcker att en vuxen hjälper till.' + (Q ? ' Läs sedan frågorna och svaren, två gånger. Barnen ringar in siffran.' : '') + (lv === 1 ? '' : ' Sist färglägger de siffrorna 1, 1 och 2 på knapparna och skriver numret i rutorna.'), las: nr(L.map((x) => `${x.say} Är någon i fara, eller räcker det med en vuxen här?`).concat(Q ? Q.las : [])), facit: key(L.map((x) => (x.ok ? '112' : 'en vuxen hjälper')).concat(Q ? Q.key : [])), tank: 'Brinner det: gå ut först, ring sedan. Öva med låtsastelefon, aldrig på en riktig telefon. Hämta en vuxen om det går. Den som ringer 112 för att något är farligt gör rätt, också om det visar sig vara mindre bråttom. Något av barnen kan ha varit med om en olycka: låt dem berätta om de vill.', prata: 'De som svarar frågar: Vad har hänt? Var är du? Vad heter du?' });
};

/* ================================================================ K-983 Min adress */
M.adress = (lv, rng, ctx) => {
  const S = talk(ctx, 'adress' + lv, B.ADDRESSSAY, lv === 1 ? 2 : 3), lines = lv === 1 ? ['Jag heter', 'Gata och nummer'] : lv === 2 ? ['Jag heter', 'Gata och nummer', 'Ort'] : ['Jag heter', 'Gata och nummer', 'Ort', 'Telefon till en vuxen'];
  const card = `<div class="vk-cell vk-white" data-dk-box data-vk-open="1" style="width:${W}px;flex-direction:column;gap:8px;padding:14px 20px">${lines.map((l) => writeLine(l, W - 44)).join('')}</div>`;
  return P('Jag kan min adress', card + S.html(lv === 1 ? 190 : 250) + draw('Mitt hem', lv === 1 ? 320 : 180), { key: S.S.map((s) => s.t) }, { so: 'En vuxen skriver adressen på en lapp. Barnet skriver av den eller säger den högt. Läs sedan raderna. Får man säga sin adress då? Tummen upp eller tummen ner.', las: nr(S.S.map((s, i) => K.signSay(ctx, i, s.t))), facit: key(S.key), tank: 'Bladet går hem med barnet och hängs inte upp. Några barn har skyddade uppgifter: de ritar bara ett hus de tycker om. Ett barn kan ha två hem och två adresser.', prata: 'Vem får veta var jag bor? Öva adressen som en ramsa.' });
};
return M;
};
module.exports = { make };
