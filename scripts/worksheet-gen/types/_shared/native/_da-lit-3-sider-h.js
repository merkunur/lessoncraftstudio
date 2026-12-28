/**
 * _da-lit-3-sider-h.js: Danish 3. klasse pages of the units »Læs flydende«, »Ord, billede og scene« and »Skriv til nogen«
 * (Batch da-lit-3, Daily Teaching System, 2026-12-28).
 */
'use strict';
const D = require('./_da-lit-3-deler.js');
const { X, W, T, H2, third, fourth } = D;
const M = require('../../../data/literacy/da-lit-3-medier.js');
const EGNE = 'Eleven skriver selv.', TEGN = 'Eleven tegner selv.';
const i5 = (v) => (v - 1) % 5, tx = (list, level, v, s = 0) => list[(i5(v) + (level - 1) * 2 + s) % list.length];
const n = (bank, level, v, k, salt) => D.velg(bank, level, v, k, salt, { fritt: true });
const nth = (list, v) => list[i5(v) % list.length];
const frit = (list, o = {}) => D.K(X.multi(list.map((t) => ({ text: t, right: false })), { fs: o.fs || 16, h: 33, pad: 10, gap: 7, justify: 'flex-start', calc: 'fri', keyText: 'Eleven vælger selv.' }), W, 48, 'padding:7px 12px;');
const rude = (w, h, lab) => X.open(TEGN, D.felt(lab, w, h), 'egne');

/* ---------------------------------------------------------------- reading aloud together, words at a glance, one minute, chains of persons */
function makker({ level, v }, rng) {
  let h = ''; const t = tx(M.MAKKER, level, v), hv = level === 1 ? ['A', 'B', 'A+B'] : ['A', 'B'];
  const maade = ['A læser et stykke, B læser et stykke, og A+B læser i kor.', 'A læser et stykke. B læser det samme stykke som et ekko. Byt undervejs.', 'Læs på skift. Den, der lytter, siger bagefter med én sætning, hvad der skete.'][level - 1];
  h += X.sec(maade, () => D.C(X.col(D.over(t.t) + t.a.map((s, i) => X.row(`<span class="no-t" data-dk-box style="font-size:15px;line-height:22px;width:34px;color:${T.teal}">${level === 2 ? i + 1 : hv[i % hv.length]}</span>` + X.p(s, W - 34 - 44, 17, { lh: D.lh(17) }), 6, 'align-items:flex-start')).join(''), 5), W, 60, 'padding:8px 16px;', ' data-no-text="1"'));
  if (level === 1) { h += X.sec('Hvad handlede teksten om?', () => D.spm(rng, t.q, { calc: 'makker' })); h += X.sec(`Øv de her ord en gang til: ${t.ord}. Hvilket er sværest?`, () => D.apen(EGNE, X.lines(1))); }
  else if (level === 2) { h += X.sec('Svar på spørgsmålene.', () => D.svar(t.q.map((q) => [q[0], q[1]]), 1, { calc: 'makker' })); h += X.sec('Hvad gjorde din makker godt? Skriv det til din makker.', () => D.apen(EGNE, X.lines(1))); }
  else { h += X.sec('Skriv et spørgsmål til din makker om teksten.', () => D.apen(EGNE, X.lines(1))); h += X.sec('Fortæl hele historien med tre sætninger.', () => D.apen('Eleven genfortæller.', X.lines(3))); }
  X.note('I kor læser begge på samme tid. Ekko betyder, at den ene læser først, og at den anden gentager. Sæt to sammen, som kan hjælpe hinanden.');
  return h;
}
const DELNAVN = ['-lig', '-hed', '-ende'], ende = (x) => DELNAVN.indexOf('-' + x[1]), helt = (x) => x[0] + x[1];
function hyppige({ level, v }, rng) {
  let h = ''; const E = (l, ks, salt) => X.unpat(rng, DELNAVN.flatMap((e, i) => n(M.ENDER.filter((x) => ende(x) === i), l, v, ks[i], salt + i)), (x) => ende(x));
  if (level === 1) {
    const o = X.rot(X.deal(M.HYPPIG, 99, 1, 'hy'), i5(v) * 6).slice(0, 18), f = n(M.FINDORD, 1, v, 3, 'fo');
    h += X.sec('Læs ordene to gange. Gik det lettere anden gang?', () => X.col([0, 1, 2].map((r) => D.ordrad(o.slice(r * 6, r * 6 + 6), { fs: 19 })).join(''), 6) + D.apen(EGNE, X.lines(1)));
    h += X.sec('Find ordet to gange i rækken. Sæt ring om det.', () => f.map(([w, li], i) => { const r = X.rot(li, v + i), s = i % 2 ? [r[0], w, r[1], r[2], w, r[3]] : [w, r[0], r[1], w, r[2], r[3]]; return D.K(X.row(X.num(i) + `<div style="width:84px">${X.t(w, 20, { style: `color:${T.teal}` })}</div>` + X.multi(s.map((q) => ({ text: q, right: q === w })), { fs: 17, h: 33, pad: 9, gap: 6, calc: 'find2:' + w }), 8), W, 44, 'padding:4px 12px;'); }).join(''));
    h += X.sec('Vælg to af ordene fra opgave 1. Skriv en sætning med dem.', () => D.apen(EGNE, X.lines(2)));
  } else if (level === 2) {
    const L = E(2, [2, 2, 2], 'e2');
    h += X.sec('Hvordan slutter ordet? Sæt ring om det rigtige.', () => D.gruppe(rng, L.map((x) => [x[2].replace('____', x[0] + '___'), ende(x)]), DELNAVN, { calc: 'endelsen', fast: true, qs: 17 }));
    h += X.sec('Læs de seks ord. Skriv dem hele.', () => D.apen(L.map(helt).join(', '), X.lines(2), 'heleord'));
    h += X.sec('Skriv en sætning med et af ordene.', () => D.apen(EGNE, X.lines(1)));
  } else {
    const L = E(3, [2, 2, 2], 'e2');
    h += X.sec('Skriv ordet færdigt med -lig, -hed eller -ende.', () => D.skrivrad(L.map((x) => [x[2].replace('____', x[0] + '___'), helt(x)]), { calc: 'helord', lw: 200, qs: 17 }));
    h += X.sec('Skriv ordene i kolonner. Find selv på et ord mere i hver.', () => D.kolonner(DELNAVN.map((e, i) => [e, L.filter((x) => ende(x) === i).map(helt).concat(`for eksempel ${[['lykkelig', 'nydelig', 'hyggelig', 'mulig', 'rolig'], ['sundhed', 'godhed', 'ensomhed', 'klogskab'.replace('klogskab', 'nærhed'), 'tryghed'], ['grinende', 'råbende', 'dansende', 'ventende', 'legende']][i][i5(v)]}`)]), 3, { h: 44 }));
  }
  X.note('Ord, man kender med det samme, giver ro til at forstå teksten. Øv lidt og tit, og aldrig på tid foran andre.');
  return h;
}
/** a text in lines with the number of words read so far at the end of each line */
function talt(t, fs = 17) {
  const max = (W - 40 - 44) / (fs * 0.525), ut = []; let sum = 0;
  t.a.forEach((p, k) => { let l = ''; for (const w of p.split(' ')) { if ((l + ' ' + w).length > max) { ut.push([l, k]); l = w; } else l = l ? l + ' ' + w : w; } ut.push([l, k]); });
  return D.C(X.col(D.over(t.t) + ut.map(([l], i) => { sum += l.split(' ').filter((w) => /[\p{L}\d]/u.test(w)).length; void i; return X.row(X.t(l, fs, { style: `line-height:${D.lh(fs, 1.5)}px;white-space:nowrap` }) + `<span data-dk-box data-no-read="1" style="font-size:15px;color:${T.teal};font-weight:800">${sum}</span>`, 6, `width:${W - 34}px;justify-content:space-between`); }).join(''), 0), W, 60, 'padding:8px 16px;', ' data-no-text="1"');
}
function minut({ level, v }, rng) {
  let h = ''; const t = tx(M.MINUT, level, v);
  h += X.sec('Læs højt i et minut. Sæt en streg, hvor du nåede til. Læs så teksten færdig.', () => talt(t));
  h += X.sec('Hvad har du læst?', () => (level === 3 ? D.svar([[t.q2[0], t.q2[1]]], 1, { calc: 'minut' }) : D.spm(rng, level === 1 ? [t.q] : [t.q2], { calc: 'minut' })));
  h += X.sec('Læs den samme tekst igen to andre dage. Skriv tallet for den linje, du nåede til.', () => X.row(['1. gang', '2. gang', '3. gang'].map((s) => D.plan(s, 1, third, { k: 'Elevens eget tal.' })).join(''), 8));
  if (level === 2) h += X.sec('Hvad blev lettere, da du læste teksten igen?', () => D.apen(EGNE, X.lines(1)));
  if (level === 3) h += X.sec('Hvornår er det bedst at læse langsomt? Hvorfor?', () => D.apen('for eksempel: Når teksten er svær, eller når jeg skal huske den.', X.lines(1)));
  X.note('Eleven sammenligner kun med sig selv. Tallet er til eleven og læreren og skal aldrig hænges op. Kan eleven ikke svare på spørgsmålet, er en lettere tekst bedre.');
  return h;
}
const RE = /\{([^>]+)>([^}]+)\}/g;
function kaede({ level, v }, rng) {
  let h = ''; const t = tx(M.KAEDE, level, v), R = []; t.a.replace(RE, (m, a, b) => R.push([a, b]));
  const ph = () => { let k = 0; return D.esc(t.a.replace(RE, '\u0001$1\u0002')).replace(/\u0001([^\u0002]+)\u0002/g, (m, a) => `<span style="${D.RM}">${a}</span><sup style="font-size:15px;line-height:0;color:${T.teal}">${++k}</sup>`); };
  h += X.sec('Læs teksten. Hvem eller hvad er de røde ord?', () => D.C(X.col(D.over(t.t) + X.p(t.a.replace(RE, '$1'), W - 34, 19, { lh: 33 - D.Z.t, html: ph() }), 3), W, 90, 'padding:10px 16px;', ' data-no-text="1"'));
  if (level === 1) {
    h += X.sec('Sæt ring om det rigtige for hvert tal.', () => D.gruppe(rng, R.map(([a, b], i) => [`${i + 1}: ${a}`, t.navn.indexOf(b)]), t.navn, { calc: 'hvemer', fast: true, h: 40, qs: 18 }));
    h += X.sec('Skriv en sætning mere til teksten. Brug han, hun eller den.', () => D.apen(EGNE, X.lines(1)));
  } else if (level === 2) {
    h += X.sec('Skriv, hvem eller hvad ordet er.', () => X.grid(R.map(([a, b], i) => D.K(X.row(`<div style="width:86px">${X.t(`${i + 1}: ${a}`, 18)}</div>` + X.open(b, X.lines(1, { w: H2 - 122, h: 44, write: b }), `hvemskriv:${i + 1}: ${a}`), 6), H2, 50, 'padding:2px 12px;')), 2, 6));
    h += X.sec(`Her står de samme ord for tit. Skriv teksten bedre med han, hun og den.`, () => D.boks(t.for, { fs: 17 }) + D.apen(`for eksempel: ${t.godt}`, X.lines(3), 'bedretekst'));
  } else {
    h += X.sec('Skriv tallene 1 til 6. Skriv, hvem eller hvad hvert ord er.', () => D.apen(R.map(([a, b], i) => `${i + 1}: ${b}`).join(', '), X.lines(2), 'hvemalle'));
    h += X.sec('Her kan man være i tvivl. Hvorfor?', () => D.boks(t.to, { fs: 18 }) + D.apen('Det kan være begge to. Man kan ikke se, hvem ordet handler om.'.replace('hvem ordet', 'hvem eller hvad ordet'), X.lines(1), 'tvivl'));
    h += X.sec('Skriv sætningen, så ingen er i tvivl.', () => D.apen(`for eksempel: ${t.klar}`, X.lines(2), 'klar'));
    h += X.sec('Skriv to sætninger om en ven. Skriv kun navnet én gang.', () => D.apen(EGNE, X.lines(2)));
  }
  X.note('Man følger en person gennem en tekst ved at spørge: Hvem er han? Gå tilbage i teksten, og find navnet.');
  return h;
}

/* ---------------------------------------------------------------- comics, posters, scenes, plays */
/** balloons: 0 speech, 1 thought, 2 sound; s null = empty */
function boble(k, s, w, h) {
  const st = `fill="#FFFFFF" stroke="${T.ink}" stroke-width="2.5" stroke-linejoin="round"`, bh = h - 16; let g;
  if (k === 0) g = `<path d="M14 2 H${w - 14} Q${w - 2} 2 ${w - 2} 14 V${bh - 12} Q${w - 2} ${bh} ${w - 14} ${bh} H52 L30 ${h - 2} L34 ${bh} H14 Q2 ${bh} 2 ${bh - 12} V14 Q2 2 14 2 Z" ${st}/>`;
  else if (k === 1) { const m = Math.max(4, Math.round(w / 34)), dx = (w - 24) / m; let d = `M12 ${bh - 8} Q-4 ${bh / 2} 12 10`; for (let i = 0; i < m; i++) d += ` q${dx / 2} -12 ${dx} 0`; d += ` Q${w + 4} ${bh / 2} ${w - 12} ${bh - 8}`; for (let i = 0; i < m; i++) d += ` q${-dx / 2} 12 ${-dx} 0`; g = `<path d="${d} Z" ${st}/><circle cx="34" cy="${bh + 4}" r="5" ${st}/><circle cx="24" cy="${h - 4}" r="3" ${st}/>`; }
  else { const m = Math.max(6, Math.round(w / 22)), dx = w / m; let d = `M2 ${h / 2 - 8}`; for (let i = 0; i < m; i++) d += ` L${i * dx + dx / 2} ${i % 2 ? 2 : 6} L${(i + 1) * dx - (i === m - 1 ? 3 : 0)} ${i === m - 1 ? h / 2 - 8 : 13}`; for (let i = m; i > 0; i--) d += ` L${i * dx - dx / 2} ${i % 2 ? bh : bh - 4} L${(i - 1) * dx + (i === 1 ? 3 : 0)} ${i === 1 ? h / 2 - 8 : bh - 10}`; g = `<path d="${d} Z" ${st}/>`; }
  return `<div style="position:relative;width:${w}px;height:${h}px;flex-shrink:0"><svg data-lcs-prim="sk-art" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" style="position:absolute;left:0;top:0">${g}</svg>${s === null ? '' : `<div style="position:absolute;left:0;top:0;width:${w}px;height:${bh}px;display:flex;align-items:center;justify-content:center"><div style="width:${w - 24}px;text-align:center">${X.p(s, w - 24, k === 2 ? 20 : 15, { lh: k === 2 ? 24 : 19 })}</div></div>`}</div>`;
}
const strip = (t) => X.row(t.r.map((r, i) => D.K(X.col(X.row(D.nrBox(i + 1) + X.p(r[3], fourth - 54, 15, { lh: 18 }), 6, 'align-items:flex-start;min-height:40px') + boble(r[1], r[2], fourth - 20, 104) + `<div style="display:flex;justify-content:center;width:${fourth - 20}px">${D.pc(r[0], 72)}</div>`, 5), fourth, 230, 'padding:8px 9px;align-items:flex-start;')).join(''), 8, 'align-items:stretch');
const BNAVN = ['taler', 'tænker', 'lyd'];
function tegneserie({ level, v }, rng) {
  let h = ''; const t = tx(M.SERIE, level, v);
  h += X.sec(`Læs tegneserien »${t.t}«.`, () => strip(t));
  if (level === 1) {
    h += X.sec('Hvad viser boblen i hver rude?', () => X.grid(t.r.map((r, i) => D.K(X.row(X.p(`Rude ${i + 1}`, 60, 16) + X.pick(BNAVN, r[1], { fs: 15, h: 33, pad: 8, gap: 5, calc: `boble:${r[2]}` }), 6), H2, 40, 'padding:4px 9px;')), 2, 6));
    h += X.sec('Hvilken lyd hører til? Skriv bogstavet.', () => D.koble(rng, n(M.LYDORD.filter((x) => !t.r.some((r) => r[2].slice(0, 4) === x[1].slice(0, 4))), 1, v, 3, 'ld'), { lw: 400 }));
    h += X.sec('Tegn rude 5. Hvad sker der bagefter?', () => rude(W, v % 5 === 4 ? 66 : 86, '5'));
  } else if (level === 2) {
    h += X.sec('Tænk over det, der ikke står i boblerne.', () => D.svar([[t.q, t.s]], 1, { calc: 'mellem' }));
    h += X.sec('Hvordan kan du se, at en person tænker og ikke taler?', () => D.apen('Tankeboblen ligner en sky og har små cirkler ned til den, der tænker.', X.lines(1), 'tanke'));
    h += X.sec('Lav to ruder mere. Brug en taleboble, en tankeboble eller et lydord.', () => D.par([rude(H2, 180, '5'), rude(H2, 180, '6')]));
  } else {
    h += X.sec('Hvad er sjovt i tegneserien? Er det ordene, billederne eller begge dele?', () => D.apen(EGNE, X.lines(2)));
    h += X.sec(`Lav din egen tegneserie: ${nth(['En kat tager toget.', 'En pandekage stikker af.', 'To robotter er på ferie.', 'En lærer bliver lille som en mus.', 'Et spøgelse er bange for mørke.'], v)} Brug mindst én tankeboble og ét lydord.`, () => X.row([1, 2, 3].map((k) => rude(third, 230, String(k))).join(''), 8));
  }
  X.note('Læs ruderne fra venstre mod højre. Mellem to ruder må læseren selv regne ud, hvad der sker.');
  return h;
}
function fabel({ level, v }, rng) {
  let h = ''; const f = tx(M.FABEL, level, v);
  h += X.sec('Læs fablen.', () => D.avsnitt(f.a, { t: f.t, p: f.p, sz: 84, fs: level === 2 ? 16 : 17 }));
  if (level === 1) {
    h += X.sec('Hvad skal du tegne først? Skriv 1, 2, 3 og 4.', () => D.orden(rng, f.r.map((x) => x[0]), { h: 38 }));
    h += X.sec('Tegn de fire ruder. Skriv, hvad dyrene siger.', () => X.grid([1, 2, 3, 4].map((k) => rude(H2, 112, String(k))), 2, 8));
  } else if (level === 2) {
    h += X.sec('Hvad siger de i ruden? Skriv bogstavet.', () => D.koble(rng, f.r.map((x) => [x[0], `»${x[1]}«`]), { lw: 390 }));
    h += X.sec('Hvad kan man lære af fablen?', () => D.spm(rng, [['', f.l, f.nej]], { calc: 'laere', under: true, id: () => f.t }));
    h += X.sec('Tegn den vigtigste rude. Skriv, hvad der bliver sagt.', () => rude(W, 78, ''));
  } else {
    h += X.sec('Hvad kan man lære af fablen?', () => D.apen(`for eksempel: ${f.l}`, X.lines(1), 'laereskriv'));
    h += X.sec(`Flyt fablen. Nu sker den ${nth(M.FLYT, v)}. Lav en tegneserie.`, () => X.row([1, 2, 3].map((k) => rude(third, 240, String(k))).join(''), 8));
    h += X.sec('Hvad måtte du lave om? Hvad er det samme?', () => D.apen(EGNE, X.lines(1)));
  }
  X.note('En tegneserie viser kun de vigtigste øjeblikke. Lad eleverne tegne hurtige streger først. Det er handlingen, der tæller.');
  return h;
}
function plakat({ level, v }, rng) {
  let h = ''; const p = tx(M.PLAKAT, level, v);
  if (level === 1) {
    h += X.sec(`Klassen laver en plakat om en ${p.t}. Hvilken overskrift er bedst?`, () => D.spm(rng, [['', p.o, p.nej]], { calc: 'overskrift', id: () => p.t, under: true, fs: 17 }));
    h += X.sec('Hvad skal stå på plakaten? Sæt ring om tre ting.', () => D.flere(rng, p.m.map((x) => [x, 1]).concat(p.u.map((x) => [x, 0])), { calc: 'medpaa' }));
    h += X.sec('Tegn og skriv plakaten. Overskriften skal være størst.', () => rude(W, 330, ''));
  } else if (level === 2) {
    h += X.sec('Beskeden er for lang til en plakat. Læs den.', () => D.avsnitt([p.b], { fs: 17 }));
    h += X.sec('Skriv det vigtigste med få ord.', () => X.grid([['Hvad?', p.t], ['Hvornår?', p.m[0] + ', ' + p.m[1].split(/ (?=i |ved )/)[0]], ['Hvor?', (/(?:i|ved) (?!den)\S+$/.exec(p.m[1]) || [p.m[1]])[0]], ['Husk!', p.hu || p.m[2]]].map(([s, k]) => D.plan(s, 1, H2, { k, c: 'plakat:' + s })), 2, 8));
    h += X.sec('Lav en skitse. Hvor skal overskrift, billede og tekst stå?', () => rude(W, 230, ''));
  } else {
    h += X.sec(`Skolen holder ${nth(['en sangdag', 'en tegnedag', 'en legedag', 'en byttedag for legetøj', 'en løbedag'], v)}. Du bestemmer resten. Planlæg plakaten.`, () => X.grid(['Hvad?', 'Hvem skal læse den?', 'Hvornår og hvor?', 'Overskrift'].map((s) => D.plan(s, 1, H2, { k: EGNE })), 2, 8));
    h += X.sec('Lav en skitse af plakaten. Tjek den bagefter.', () => rude(W, 230, '') + D.kryss(['Overskriften kan læses langt fra.', 'Billedet passer til ordene.', 'Der er få ord.', 'Man kan se hvor og hvornår.']));
    h += X.sec('Vis skitsen til en makker. Hvad vil du lave om?', () => D.apen(EGNE, X.lines(1)));
  }
  X.note('Hæng plakaten op, og gå fem skridt væk. Kan man stadig læse overskriften? Få ord virker bedre end mange.');
  return h;
}
function frys({ level, v }, rng) {
  let h = ''; const f = tx(M.FRYS, level, v);
  h += X.sec('Læs scenen.', () => D.avsnitt([f.a], { t: f.t, p: f.p, sz: 76, fs: 18 }));
  if (level === 1) {
    h += X.sec('I skal lave tre frosne billeder. Skriv 1, 2 og 3.', () => D.orden(rng, f.r, { h: 42 }));
    h += X.sec('Hvilke følelser er der i scenen? Sæt ring om tre.', () => D.flere(rng, f.f.map((x) => [x, 1]).concat(f.x.map((x) => [x, 0])), { calc: 'folelser' }));
    h += X.sec('Tegn, hvordan I vil stå i et af billederne.', () => rude(W, 170, ''));
  } else if (level === 2) {
    h += X.sec('Hvordan ser kroppen og ansigtet ud i hvert billede?', () => D.tabell(['Billedet viser', 'Sådan står jeg'], f.r.map((s) => [s, { k: 'Eleven vælger selv.', c: 'egne' }]), [1, 1.5], { fs: 17 }));
    h += X.sec('Et af billederne bliver levende i fem sekunder. Hvad bliver der sagt?', () => D.apen(EGNE, X.lines(2)));
    h += X.sec('Hvad var sværest at vise uden ord? Hvordan gjorde I?', () => D.apen(EGNE, X.lines(2)));
  } else {
    h += X.sec('Hvad er de tre vigtigste øjeblikke? Skriv dem med få ord.', () => D.apen(`for eksempel: ${f.r.map((s) => s.replace(/\.$/, '')).join('; ')}`, X.row([1, 2, 3].map(() => X.lines(1, { w: third })).join(''), 8), 'oejeblikke'));
    h += X.sec('Lav et fjerde billede: Hvad sker der lige efter?', () => D.par([rude(H2, 150, ''), D.apen(EGNE, X.lines(3, { w: H2 }))]));
    h += X.sec('Se en anden gruppes billede. Hvad tror du, der sker? Hvordan kan du se det?', () => D.apen(EGNE, X.lines(2)));
  }
  X.note('Tæl ned fra tre, og sig »frys«. Aftal, at ingen bliver rørt uden at have sagt ja. Den, der ikke vil stå i billedet, kan være instruktør.');
  return h;
}
function spil({ level, v }, rng) {
  void rng; let h = ''; const t = tx(M.SPIL, level, v), R = [...new Set(t.l.map((x) => x[0]))];
  h += X.sec(`Læs stykket »${t.t}« højt sammen.`, () => D.C(X.col(X.p(t.sted, W - 32, 16, { style: 'font-style:italic' }) + t.l.map(([w, m, s]) => X.row(`<div style="width:132px;flex-shrink:0">${X.t(w, 16, { style: `color:${T.teal}` })}</div>` + X.p(`(${m}) ${s}`, W - 176, 17, { lh: 22 }), 6, 'align-items:flex-start')).join(''), Math.max(2, 5 - D.Z.t)), W, 60, 'padding:9px 16px;', ' data-no-text="1"'));
  if (level === 1) {
    h += X.sec('Hvor mange roller er der? Hvem har flest replikker?', () => { const c = R.map((r) => t.l.filter((x) => x[0] === r).length), mx = Math.max(...c), top = R.filter((r, i) => c[i] === mx); return X.row(X.t('Roller:', 17) + X.ans(R.length, { w: 50, h: 38, calc: 'roller:' + t.t }) + `<div style="width:14px"></div>` + X.t('Flest replikker:', 17) + X.open(top.join(' og '), X.lines(1, { w: 360, write: top.join(' og ') }), 'flestrep'), 8); });
    h += X.sec(v % 2 ? 'Hvad fortæller ordet i parentes?' : 'Hvad fortæller navnet foran kolonet?', () => D.spm(rng, [v % 2 ? ['', 'hvordan replikken skal siges', ['hvem der skal gå ud', 'hvad der skal læses højt']] : ['', 'hvem der taler', ['hvor scenen foregår', 'hvem der skal gå ud']]], { calc: 'parentes', id: () => t.t }));
    h += X.sec('Hvilken rolle vil du have? Hvad har du brug for?', () => D.apen(EGNE, X.lines(2)));
  } else if (level === 2) {
    h += X.sec('Svar på spørgsmålene.', () => D.svar(t.q, 1, { calc: 'spil' }));
    h += X.sec('Planlæg din rolle.', () => D.apen(EGNE, D.linje('Jeg spiller', { lw: 150 }) + D.linje('Sådan går jeg', { lw: 150 }) + D.linje('Min stemme er', { lw: 150 })));
  } else {
    h += X.sec('Hvad er det sjoveste i stykket? Skriv en replik af.', () => D.apen(EGNE, X.lines(2)));
    h += X.sec('Skriv tre replikker mere. Skriv i parentes, hvordan de skal siges.', () => D.apen(EGNE, X.lines(4)));
  }
  X.note(`Stykket er skrevet efter en gammel historie. ${t.t.startsWith('Molbo') ? 'Molbohistorierne er gamle vittigheder; folk på Mols er ikke dummere end andre. ' : ''}Ingen behøver at kunne replikkerne udenad.`);
  return h;
}
function hojtlaes({ level, v }, rng) {
  let h = ''; const s = tx(M.STYK, level, v), t = tx(M.STYK, level, v, 1);
  h += X.sec('Øv dig på stykket. En streg er en kort pause, to streger er en lang.', () => D.linjer(s.l, { t: s.t, fs: 19 }));
  if (level === 1) h += X.sec('Hvordan skal det læses?', () => D.spm(rng, s.q, { calc: 'laestone' }));
  if (level === 2) h += X.sec(`Sæt selv pauser i stykket. Brug | og ||.`, () => { X.pushKey(String(X.page().sec), `for eksempel: ${t.l.join(' ')}`); return D.C(X.p(t.l.join(' ').replace(/ ?\|\|?/g, ''), W - 32, 19, { lh: 34 - D.Z.t }), W, 60, 'padding:8px 16px;', ' data-no-text="1"'); });
  h += X.sec(level === 1 ? 'Vælg et stykke fra en bog, du kan lide.' : 'Vælg et stykke fra en bog, du kan lide. Lav en plan.', () => D.apen(EGNE, D.linje('Bogens titel', { lw: 110 }) + D.linje('Jeg valgte det, fordi', { lw: 170 }) + (level === 1 ? '' : D.linje('Her holder jeg pause', { lw: 180 }) + D.linje('Ord, jeg skal øve', { lw: 150 }))));
  if (level === 3) h += X.sec('Hvem vil du læse for? Hvad skal de lytte efter?', () => D.apen(EGNE, X.lines(2)));
  h += X.sec('Øv dig tre gange. Sæt et flueben hver gang.', () => D.kryss(['1. gang: Jeg læser alle ordene.', '2. gang: Jeg holder pauser.', '3. gang: Jeg ser op på dem, der lytter.', 'Nu er jeg klar til at læse for andre.']));
  X.note('Børnene i 0. klasse er gode lyttere. Målet er, at andre får glæde af teksten, ikke at det går hurtigt.');
  return h;
}

/* ---------------------------------------------------------------- writing to somebody */
const brevkort = (b) => D.C(X.col(b.map((s, i) => `<div style="width:${W - 40}px;display:flex;justify-content:${i === 0 ? 'flex-end' : 'flex-start'}">${i === 0 ? X.t(s, 18) : X.p(s, W - 60, 18, { lh: 26 - D.Z.t })}</div>`).join(''), 2), W, 100, 'padding:10px 20px;', ' data-no-text="1"');
function brev({ level, v }, rng) {
  let h = ''; const b = tx(M.BREV, level, v);
  if (level === 1) {
    h += X.sec(`Læs brevet til ${b.til}.`, () => brevkort(b.d));
    const o = X.rot([0, 1, 2, 3, 4], v); h += X.sec('Hvad hedder delen af brevet? Skriv bogstavet.', () => D.koble(rng, o.slice(0, 5).map((k) => [b.d[k], M.BREVDEL[k]]), { lw: 440, fs: 16, h: 40 }));
    h += X.sec('Hvem vil du selv skrive til? Hvad vil du spørge om?', () => D.apen(EGNE, X.lines(2)));
  } else if (level === 2) {
    h += X.sec('Sæt brevet i den rigtige rækkefølge. Skriv tallene.', () => D.orden(rng, b.d.map((s) => s), { h: 38 }));
    h += X.sec(`Skriv selv et brev til ${tx(M.BREV, 2, v, 2).til}. Husk alle delene.`, () => D.boks(M.BREVDEL.join(' · '), { fs: 16, mid: true }) + D.apen(EGNE, X.lines(7, { h: 44 })));
  } else {
    h += X.sec(`Planlæg et brev til ${nth(['en bager i byen', 'en klasse på en anden skole', 'en dyrlæge', 'biblioteket', 'en, der laver spil'], v)}.`, () => X.grid(['Hvorfor skriver du?', 'Hvad skal de vide om dig?', 'Hvad vil du spørge om?', 'Hvordan slutter du?'].map((s) => D.plan(s, 1, H2, { k: EGNE })), 2, 8));
    h += X.sec('Skriv brevet.', () => D.apen(EGNE, X.lines(8, { h: 44 })));
    h += X.sec('Læs brevet igennem. Farv en cirkel, når det er i orden.', () => D.sjekk(['Datoen er med.', 'De kan forstå, hvem jeg er.', 'Mit navn står nederst.']));
  }
  X.note(level === 3 ? 'Skriv skolens adresse på kuverten og ikke barnets egen. Send gerne brevene rigtigt.' : 'Vi skriver »du« til alle, også til voksne, vi ikke kender. Høfligheden ligger i hilsenen, og i hvor klart vi skriver.');
  return h;
}
function modtager({ level, v }, rng) {
  let h = '';
  if (level === 1) {
    const L = n(M.TIL, 1, v, 6, 'ti'), S = X.unpat(rng, L.map((x, i) => [x[i % 2], i % 2]), (x) => x[1]);
    h += X.sec('Hvem er det skrevet til?', () => D.gruppe(rng, S, ['en ven', 'skolelederen'], { calc: 'modtager', fast: true, qs: 16 }));
    h += X.sec('Hvordan kunne du se det? Skriv to ting.', () => D.apen('for eksempel: Hilsenen er anderledes. Man forklarer mere til en, der ikke var der.', X.lines(2)));
    h += X.sec('Skriv en hilsen til en ven og en hilsen til skolelederen.', () => D.apen('for eksempel: Hej Karl! / Kære Lene Holm', X.lines(2), 'hilsner'));
  } else if (level === 2) {
    const L = n([0, 1, 5, 6, 8, 9, 10, 11, 12, 13].map((k) => M.TIL[k]), 2, v, 4, 'ti');
    h += X.sec('Det er skrevet til en ven. Skriv det til skolelederen.', () => D.svar(L.map((x) => [`»${x[0]}«`, `for eksempel: ${x[1]}`]), 2, { calc: 'tilleder' }));
    h += X.sec('Hvad skal man forklare for skolelederen, som ens ven allerede ved?', () => D.apen('for eksempel: hvem man er, hvor det er sket, og hvorfor man skriver', X.lines(2)));
  } else {
    const s = nth(M.SITU, v);
    h += X.sec(`I skriver, fordi ${s[0]}. Skriv først til en ven.`, () => D.apen(EGNE, X.lines(3)));
    h += X.sec('Skriv nu om det samme til skolelederen.', () => D.apen(`for eksempel: ${s[1]}`, X.lines(5), 'tilleder2'));
    h += X.sec('Sammenlign de to beskeder. Hvad er forskelligt?', () => D.apen(EGNE, X.lines(2)));
  }
  X.note('På dansk siger vi »du« til både ven og skoleleder. Forskellen ligger i hilsenen, i ordene, og i hvor meget man forklarer.');
  return h;
}
const hjerter = (k, w = 30) => X.row([1, 2, 3, 4, 5].map((i) => `<svg data-lcs-prim="sk-art" width="${w}" height="${w}" viewBox="0 0 24 24" fill="${i <= k ? T.coral || '#EE7B4F' : '#FFFFFF'}" stroke="${T.ink}" stroke-width="1.6" style="display:block"><path d="M12 21 C4 15 2 11 2 7.5 C2 4.5 4.5 3 7 3 C9.3 3 11 4.3 12 6 C13 4.3 14.7 3 17 3 C19.5 3 22 4.5 22 7.5 C22 11 20 15 12 21 Z"/></svg>`).join(''), 5);
function anmeld({ level, v }, rng) {
  let h = ''; const a = tx(M.ANM, level, v), ko = [0, 1].map((k) => a.s.filter((x) => x[1] === k)), blandet = ['001011', '011001', '001101', '010011', '011010'][i5(v)].split('').map((k, i, l) => ko[+k][l.slice(0, i).filter((y) => y === k).length]);
  if (level === 1) {
    h += X.sec('Læs anmeldelsen. Fortæller sætningen om handlingen, eller er det en mening?', () => D.C(X.row(D.over(`»${a.t}« af ${a.f}`) + hjerter(a.h), 10, 'width:100%;justify-content:space-between'), W, 44) + D.gruppe(rng, blandet, ['handling', 'mening'], { calc: 'anmeld', fast: true, qs: 16 }));
    h += X.sec('Har du lyst til at læse bogen? Hvorfor eller hvorfor ikke?', () => D.apen(EGNE, X.lines(2)));
  } else if (level === 2) {
    h += X.sec('Læs anmeldelsen.', () => D.C(X.col(X.row(D.over(`»${a.t}« af ${a.f}`) + hjerter(a.h), 10, 'width:100%;justify-content:space-between') + X.p([0, 2, 4, 1, 3, 5].map((k) => a.s[k][0]).join(' '), W - 34, 17, { lh: 25 - D.Z.t }), 4), W, 90, 'padding:9px 16px;', ' data-no-text="1"'));
    h += X.sec('Hvad kan den, der skriver, godt lide? Hvad er mindre godt? Hvad får du ikke at vide?', () => D.apen(`Se de sætninger, der er meninger: ${a.s.filter((x) => x[1]).map((x) => x[0]).join(' ')} Man får ikke at vide, hvordan bogen ender.`, X.lines(3), 'godtskidt'));
    h += X.sec('Vælg en bog, du har læst. Skriv stikord til en anmeldelse.', () => X.grid(['Titel og forfatter', 'Hvem handler den om?', 'Hvad synes du?', 'Hvorfor synes du det?'].map((s) => D.plan(s, 1, H2, { k: EGNE })), 2, 8));
  } else {
    h += X.sec(nth(['Anmeld den bedste bog, du har læst i år.', 'Anmeld en bog, der fik dig til at grine.', 'Anmeld en tegneserie.', 'Anmeld en bog, du ikke var helt glad for.', 'Anmeld en bog om et dyr.'], v), () => D.apen(EGNE, D.linje('Titel', { lw: 80 }) + D.linje('Forfatter', { lw: 80 })) + X.row(X.t('Farv hjerterne:', 17) + hjerter(0, 34), 12));
    h += X.sec('Hvad handler bogen om? Fortæl ikke slutningen.', () => D.apen(EGNE, X.lines(4)));
    h += X.sec('Hvad synes du? Giv en begrundelse.', () => D.apen(EGNE, D.start('Jeg synes, at', 1) + D.start('fordi', 1)));
    h += X.sec('Hvem vil være glad for bogen?', () => D.apen(EGNE, X.lines(1)));
  }
  X.note(level === 3 ? 'Hæng anmeldelserne op på biblioteket. Man afslører ikke slutningen, for det skal læseren selv finde ud af.' : 'Bogen er opfundet til arket. Handling er det, der sker i bogen. En mening er det, læseren synes om den.');
  return h;
}
function nyhed({ level, v }, rng) {
  let h = ''; const N = tx(M.NYHED, level, v);
  if (level === 1) {
    h += X.sec('Læs nyheden. Hvilken rubrik passer bedst?', () => D.avsnitt([N.a], { fs: 18 }) + D.spm(rng, [['', N.t, N.nej]], { calc: 'rubrik', id: () => N.a.slice(0, 40), under: true }));
    h += X.sec('Find svarene i nyheden.', () => D.spm(rng, N.h, { calc: 'nyhed' }));
  } else if (level === 2) {
    const k = nth(M.NOTER, v);
    h += X.sec('Læs nyheden. Find svarene.', () => D.avsnitt([N.a], { t: N.t, fs: 17 }) + D.tabell(null, [...N.h.map((x) => [x[0], { k: x[1], c: 'nyhed:' + x[0] }])], [1, 2.2], { fs: 17, h: 44 }));
    h += X.sec('Skriv en nyhed ud fra stikordene. Lav også en rubrik.', () => D.boks(k.slice(0, 5).join(' · '), { fs: 16 }) + D.apen(`for eksempel: ${k[5]}`, X.lines(4), 'nyhedskriv'));
  } else {
    h += X.sec(nth(['Hvad er der sket på din skole i denne uge? Skriv stikord.', 'Har I været på tur? Skriv stikord til en nyhed om den.', 'Hvad er der sket i et frikvarter? Skriv stikord.', 'Hvad er nyt på din skole? Skriv stikord.', 'Hvad har klassen lavet i idræt eller billedkunst? Skriv stikord.'], v), () => X.grid(['Hvad?', 'Hvem?', 'Hvor?', 'Hvornår?'].map((s) => D.plan(s, 1, H2, { k: EGNE })), 2, 8));
    h += X.sec('Skriv nyheden. Det vigtigste kommer først.', () => D.apen(EGNE, D.linje('Rubrik', { lw: 70 }) + X.lines(6, { h: 45 })));
    h += X.sec('Hvad siger en, der var med? Skriv det med »…«.', () => D.apen(EGNE, X.lines(1)));
  }
  X.note('Rubrik er avisens ord for overskrift. En nyhed fortæller, hvad der er sket, og ikke, hvad skribenten mener om det. Spørg først, hvis et barn skal nævnes med navn.');
  return h;
}
function argument({ level, v }, rng) {
  let h = ''; const A = tx(M.ARG, level, v), Bx = tx(M.ARG, level, v, 1);
  if (level === 1) {
    h += X.sec('Hvilket eksempel hører til begrundelsen? Skriv bogstavet.', () => D.boks(A.m, { fs: 18 }) + D.koble(rng, A.g.map((x) => [x[0] + '.', x[1]]), { lw: H2, ekstra: [A.nej], fs: 16 }) + D.boks(Bx.m, { fs: 18 }) + D.koble(rng, Bx.g.map((x) => [x[0] + '.', x[1]]), { lw: H2, ekstra: [Bx.nej], fs: 16 }));
    h += X.sec('Hvilken begrundelse synes du er stærkest? Hvorfor?', () => D.apen(EGNE, X.lines(1)));
    h += X.sec('Hvilken af de to meninger er du mest enig i? Skriv en begrundelse mere.', () => D.apen(EGNE, X.lines(2)));
  } else if (level === 2) {
    const sett = [A.m, `For det første: ${A.g[0][0]}. ${A.g[0][1]}`, `For det andet: ${A.g[1][0]}. ${A.g[1][1]}`, A.s];
    h += X.sec('Sæt teksten i den rigtige rækkefølge. Skriv 1 til 4.', () => D.orden(rng, sett.map((s) => s.replace(/: (\p{L})/u, (m, a) => `: ${a}`)), { h: 58, fs: 16 }));
    h += X.sec('Skriv en begrundelse mere og et eksempel.', () => D.apen(EGNE, X.lines(2)));
    h += X.sec('Hvad kan en, der er uenig, sige?', () => D.apen(EGNE, X.lines(2)));
  } else {
    h += X.sec(`Hvad mener du om ${nth(['frikvartererne', 'maden på skolen', 'lektier', 'skolegården', 'klassens ture'], v)}? Planlæg din tekst.`, () => D.plan('Jeg mener, at', 1, W, { k: EGNE }) + X.grid(['1. begrundelse', '2. begrundelse', 'Eksempel til 1', 'Eksempel til 2'].map((s) => D.plan(s, 1, H2, { k: EGNE })), 2, 8));
    h += X.sec('Skriv teksten.', () => D.ordrad(['Jeg mener, at', 'for det første', 'for det andet', 'for eksempel', 'derfor'], { fs: 16 }) + D.apen(EGNE, X.lines(7, { h: 44 })));
  }
  X.note('Et eksempel viser, at begrundelsen passer: noget, man har set eller prøvet. Man skal kunne være enig eller uenig uden at blive uvenner.');
  return h;
}
const TREK = ['farve', 'form', 'størrelse', 'materiale'];
function glemt({ level, v }, rng) {
  let h = ''; const [a, b, c] = [0, 1, 2].map((k) => M.TING[(i5(v) * 2 + level - 1 + k * 3) % 10]);
  if (level === 1) {
    h += X.sec('Læs, hvad der er glemt. Sæt ring om det rigtige billede.', () => [a, b, c].map((t, i) => D.K(X.row(X.num(i) + X.p(t.d, 330, 17, { lh: 22 }) + D.ppick(rng, t.p, t.x, (i + v) % 3, { sz: 54, h: 66, w: 78, calc: 'ting:' + t.navn }), 10, 'width:100%;justify-content:space-between'), W, 82, 'padding:6px 12px;')).join(''));
    h += X.sec(`Her er fire ord om en anden ${a.navn.split(' ')[1]}. Hvad fortæller ordet?`, () => D.gruppe(rng, a.ord.map((x) => [x[0], TREK.indexOf(x[1])]), TREK, { calc: 'traek', fast: true, h: 40 }));
    h += X.sec('Skriv tre ord om din egen taske.', () => D.apen(EGNE, X.lines(1)));
  } else if (level === 2) {
    h += X.sec('Beskriv tingen, så ejeren kan kende den.', () => D.par([D.C(D.pc(a.p, 120), 170, 190, 'justify-content:center;'), D.apen(`for eksempel: farve: ${a.pf}; ${a.ord.filter((x) => x[1] !== 'farve').map((x) => `${x[1]}: ${x[0]}`).join('; ')}`, X.col(TREK.map((s) => D.linje(s[0].toUpperCase() + s.slice(1), { lw: 95, w: W - 180, h: 46 })).join(''), 1), 'traekskriv')]));
    h += X.sec('Skriv et opslag om den. Skriv også, hvor den er fundet.', () => D.apen(`for eksempel: Fundet: ${a.navn}. Den er ${a.pf}. ${a.d.replace(/ Man [^.]*\./, '')} Den lå i gangen ved klasseværelset.`, X.lines(5), 'opslagtekst'));
    h += X.sec('Hvad kan man skrive om et særligt kendetegn?', () => D.apen('for eksempel: et navn, et mærke, et hul eller en plet', X.lines(1), 'kendetegn'));
  } else {
    h += X.sec('Opslaget er for kort. Skriv det, så man kan kende tingen.', () => D.boks(`Fundet: ${a.navn}. Den er pæn.`, { fs: 18, mid: true }) + D.apen(`for eksempel: ${a.d}`, X.lines(4), 'opslagbedre'));
    h += X.sec('Tegn en ting, du har med i dag. Beskriv den nøjagtigt.', () => D.par([rude(220, 190, ''), D.apen(EGNE, X.lines(4, { w: W - 230, h: 46 }))]));
    h += X.sec('Læs din beskrivelse højt. Kunne din makker gætte tingen?', () => D.apen(EGNE, X.lines(1)));
  }
  X.note('Pæn og fin hjælper ingen med at finde en ting. Farve, form, størrelse og materiale gør. Brug gerne skolens egen glemmekasse.');
  return h;
}

const PAGES = {};
PAGES['G3-268'] = { fn: makker, mode: 'makkerlaesning', short: 'Makkerlæsning', aim: 'Eleven læser højt sammen med en makker i kor, som ekko og på skift.', hint: 'Sid ved siden af hinanden, og peg med i teksten.' };
PAGES['G3-064'] = { fn: hyppige, mode: 'hyppige-ord', short: 'Ord, jeg kender med det samme', aim: 'Eleven genkender hyppige ord og endelserne -lig, -hed og -ende uden at stave sig frem.', hint: 'Se på slutningen af ordet, og læs hele sætningen.' };
PAGES['G3-267'] = { fn: minut, mode: 'laesehastighed', short: 'Min egen læsehastighed', aim: 'Eleven følger sin egen læsehastighed og viser, at teksten er forstået.', hint: 'Det er ikke et kapløb. Læs, så du forstår det.' };
PAGES['G3-053'] = { fn: kaede, mode: 'hvem-er-hvem', short: 'Hvem er hvem i teksten?', aim: 'Eleven følger personer og ting gennem en tekst, når de kaldes han, hun, den og min.', hint: 'Gå tilbage i teksten. Hvem blev nævnt lige før?' };
PAGES['G3-758'] = { fn: tegneserie, mode: 'tegneserie', short: 'Tegneserier: ord og billede', aim: 'Eleven læser en tegneserie, kender talebobler, tankebobler og lydord og laver sine egne ruder.', hint: 'Se på boblens kant. Er den glat, takket eller som en sky?' };
PAGES['G3-266'] = { fn: fabel, mode: 'fabel-tegneserie', short: 'Lav en tegneserie af en fabel', aim: 'Eleven læser en fabel og fortæller den som tegneserie med replikker.', hint: 'Hvilke fire øjeblikke er vigtigst?' };
PAGES['G3-783'] = { fn: plakat, mode: 'plakat', short: 'Lav en plakat', aim: 'Eleven planlægger en plakat med overskrift, billede og få, vigtige ord.', hint: 'Hvad skal man vide for at kunne komme?' };
PAGES['G3-688'] = { fn: frys, mode: 'frosne-billeder', short: 'Frosne billeder', aim: 'Eleven viser en scene med kroppen uden at bevæge sig og uden at tale.', hint: 'Læs scenen igen. Hvad gør personen med hænderne og ansigtet?' };
PAGES['G3-689'] = { fn: spil, mode: 'skuespil', short: 'Et lille skuespil', aim: 'Eleven læser et skuespil med fordelte roller og planlægger, hvordan rollen skal spilles.', hint: 'Navnet foran viser, hvem der taler.' };
PAGES['G3-687'] = { fn: hojtlaes, mode: 'hojtlaesning', short: 'Læs højt for andre', aim: 'Eleven øver et selvvalgt tekststykke og læser det højt med pauser og indlevelse.', hint: 'Hvordan har personen det? Lad stemmen vise det.' };
PAGES['G3-779'] = { fn: brev, mode: 'brev', short: 'Et brev til en, du ikke kender', aim: 'Eleven skriver et brev med dato, hilsen, forklaring, ønske, afslutning og navn.', hint: 'Datoen står øverst, og navnet står nederst.' };
PAGES['G3-704'] = { fn: modtager, mode: 'modtager', short: 'Tænk på, hvem du skriver til', aim: 'Eleven tilpasser hilsen, ord og forklaring til den, der skal læse teksten.', hint: 'Ville du sige det sådan til din bedste ven?' };
PAGES['G3-780'] = { fn: anmeld, mode: 'anmeldelse', short: 'Anmeld en bog', aim: 'Eleven skelner mellem handling og mening og skriver en kort boganmeldelse med en begrundelse.', hint: 'Sker det i bogen, eller er det noget, læseren synes?' };
PAGES['G3-703'] = { fn: nyhed, mode: 'nyhed', short: 'En nyhed fra skolen', aim: 'Eleven finder hvad, hvem, hvor og hvornår i en nyhed og skriver sin egen.', hint: 'Læs nyheden igen, og find det ord, du leder efter.' };
PAGES['G3-694'] = { fn: argument, mode: 'argument', short: 'Skriv din mening', aim: 'Eleven skriver en mening med to begrundelser og et eksempel til hver.', hint: 'Eksemplet skal handle om det samme som begrundelsen.' };
PAGES['G3-705'] = { fn: glemt, mode: 'glemmekassen', short: 'Glemmekassen', aim: 'Eleven beskriver en ting nøjagtigt med farve, form, størrelse, materiale og kendetegn.', hint: 'Er det noget, man kan se, måle eller røre ved?' };
module.exports = { PAGES, build: D.builder(PAGES) };
