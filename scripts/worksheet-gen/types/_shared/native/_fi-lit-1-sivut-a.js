/**
 * _fi-lit-1-sivut-a.js: Finnish 1. luokka pages of the autumn on handwriting, sounds, syllables and first words that are no letter
 * lessons (Batch fi-lit-1, Daily Teaching System, 2026-12-24): pencil grip, letters on the line, from sound to syllable, the first
 * words, tavusanelu, a or ä, one sound changed. Everything a child reads is readable at the vaihe of its lesson
 * (scripts/readers/scope.fi.js). Word banks: data/literacy/fi-lit-1-aanteet.js and fi-lit-1-kirjaimet.js.
 */
'use strict';
const D = require('./_fi-lit-1-osat.js');
const { X, P, W, T, esc, H2, pc, rowCard, svgBox, wpick, ppick, mix, arrow, lista } = D;
const L = require('./_fi-lit-1-kirjaimet.js');
const A = require('../../../data/literacy/fi-lit-1-aanteet.js');
const TP = require('../../../primitives/trace-path.js');
const TV = X.TV, B = L.B;

/* ------------------------------------------------------------------ parts shared with the later sound pages */
/** the cards of a word, letter by letter, joined with a bar: s–u–s–i */
const juna = (l, o = {}) => X.row(l.map((c, i) => (i ? `<span data-dk-box style="display:block;width:${o.gap || 12}px;height:3px;background:${T.teal}"></span>` : '') + `<span class="no-cell" data-dk-box style="min-width:${o.w || 40}px;height:44px;padding:0 6px;font-size:${o.fs || 27}px">${esc(c)}</span>`).join(''), 3);
/** what the teacher says, one line for each */
const sanelu = (title, d, o = {}) => { L.say(o.label || 'Sanelu', d); return X.sec(title, () => L.dictLines(d, o.h || 48), { gap: 5 }); };
/** a long sentence dictation: one line across the page for each */
const virkesanelu = (title, d, h = 54) => { X.readAloud('Sanele virkkeet', d.map((x, i) => `${i + 1}. ${x}`).join('\n')); return X.sec(title, () => { X.pushKey(`${X.page().sec}a`, d.join(' ')); return d.map((x, i) => X.row(`<span class="no-t" data-dk-box style="font-size:16px;line-height:20px;width:18px;color:${T.teal}">${d.length > 1 ? i + 1 : ''}</span>` + X.lines(1, { w: W - 28, h, write: x }), 6)).join(''); }, { gap: 6 }); };
const jaljenna = (l, h = 50, w = W) => l.map((s) => X.word1(s, { h, w })).join('');
/** hear a word, circle one of three (words or syllables) */
function kuuntele(rng, title, said, right, wrongs, o = {}) {
  const pos = X.positions(rng, said.length, 1 + wrongs[0].length); X.readAloud(o.label || 'Sano sanat', X.rows(said, ' · '));
  return X.sec(title, () => X.grid(said.map((w, i) => { const q = X.place(rng, right[i], wrongs[i], pos[i]); return X.card(X.row(X.num(i) + X.pick(q.opts, q.right, { fs: 21, h: 36, minW: o.minW || 62, pad: 7, gap: 8, calc: (o.calc || 'kuuntelu') + ':' + w }), 12), H2, o.h || 54, 'padding:0 12px;'); }), 2, 6));
}
const turn = (pool, k, v, salt, step = k) => X.rot(X.deal(pool, 99, 1, salt), (v - 1) * step).slice(0, k);

/* ================================================================ G1-964 sitting and the pencil */
const HOLD = { 'art:sitzen-gut': ['istuu hyvin', true], 'art:sitzen-schief': ['makaa pöydällä', false], 'art:stift-gut': ['kolme sormea kynällä', true], 'art:stift-faust': ['kynä nyrkissä', false] };
/** a sheet of paper lying slanted, with the pencil on the side of the hand that writes */
const paper = (right) => `<svg width="150" height="104" viewBox="0 0 150 104"><rect x="2" y="2" width="146" height="100" rx="8" fill="${T.tealSoft}" stroke="${T.ink}" stroke-width="2"/><g transform="rotate(${right ? -22 : 22} 75 52)"><rect x="47" y="16" width="56" height="74" fill="#FFFFFF" stroke="${T.ink}" stroke-width="2"/>${[30, 42, 54].map((y) => `<path d="M54 ${y} H96" stroke="${T.grid}" stroke-width="2"/>`).join('')}</g><g transform="translate(${right ? 104 : 46} 76) scale(${right ? 1 : -1} 1)"><path d="M-10 -10 L14 14" stroke="${T.coral}" stroke-width="6" stroke-linecap="round"/><path d="M-13 -13 L-9 -9" stroke="${T.ink}" stroke-width="4" stroke-linecap="round"/></g></svg>`;
const RADAT = { 1: ['wave', 'zigzag', 'bumps', 'mountains', 'castle', 'line'], 2: ['loops', 'castle', 'mountains', 'bumps', 'circles', 'cups', 'zigzag'], 3: ['loops', 'slash', 'circles', 'cross', 'castle', 'wave', 'eight', 'cups', 'backslash'] };
/** a row of equal open loops, like a row of e, joined on the bottom line (the shared loop lane has one true loop and then points) */
const silmukat = (reps, n, h) => { const seg = W / reps, w = seg - 14, s = w / n, yb = h / 2 + 22, yt = h / 2 - 24, f = (x) => x.toFixed(1); let d = `M 0 ${yb}`; for (let i = 0; i < n; i++) { const x = i * s; d += ` C ${f(x + s * 0.8)} ${yb} ${f(x + s * 1.02)} ${yt} ${f(x + s * 0.55)} ${yt} C ${f(x + s * 0.08)} ${yt} ${f(x + s * 0.3)} ${yb} ${f(x + s)} ${yb}`; } return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${h}" viewBox="0 0 ${W} ${h}">${Array.from({ length: reps }, (_, i) => `<g transform="translate(${f(i * seg + 7)} 0)">${TP.renderPath({ d, mode: i ? 'trace' : 'model', startX: 0, startY: yb, startAngle: -8, dot: i === 1, arrow: i === 1 })}</g>`).join('')}</svg>`; };
function kynaote({ level, v }, rng) {
  let h = '';
  const pair = (a, b, i, sz) => { const right = (v + i) % 2, o = right ? [b, a] : [a, b]; return X.card(X.row(X.num(i) + X.pick(o.map((k) => ({ html: X.fig(k, sz), text: HOLD[k][0] })), right, { h: sz + 12, minW: sz + 20, pad: 2, gap: 14, cls: 'no-pos', calc: 'ote' }), 12), H2, sz + 26, 'padding:0 12px;'); };
  const lanes = (n, lh) => X.deal(RADAT[level], n, v, 'rata' + level, 1).map((s) => svgBox(s === 'loops' ? silmukat(level === 3 ? 6 : 4, level === 3 ? 3 : 4, lh) : TP.strokeLane({ stroke: s, w: W, h: lh, reps: level === 3 ? 6 : 4 }).svg, W, lh, ` data-lc-open="1" data-no-stroke="${s}"`)).join('');
  if (level === 1) {
    h += X.sec('Kuka tekee niin kuin me harjoittelemme? Ympyröi yksi kuva joka ruudusta.', () => X.row(pair('art:sitzen-gut', 'art:sitzen-schief', 0, 106) + pair('art:stift-gut', 'art:stift-faust', 1, 106), 10));
    h += X.sec('Kummalla kädellä kirjoitat? Käännä paperi vinoon kuten kuvassa.', () => X.row([1, 0].map((r) => X.cream(X.row(svgBox(paper(r), 150, 104) + X.small(r ? 'oikea käsi' : 'vasen käsi'), 14), H2, 134, 'justify-content:center;')).join(''), 10));
    h += X.sec('Piirrä viivaa pitkin. Aloita vasemmalta pisteestä.', () => lanes(3, 86));
  } else if (level === 2) {
    const all = X.unpat(rng, Object.keys(HOLD), (k) => HOLD[k][1]);
    h += X.sec('Kuka tekee niin kuin me harjoittelemme? Ympyröi kaksi kuvaa.', () => X.multi(all.map((k) => ({ html: X.fig(k, 108), text: HOLD[k][0], right: HOLD[k][1] })), { h: 122, minW: 150, pad: 2, calc: 'ote', style: `width:${W}px` }));
    h += X.sec('Oletko valmis kirjoittamaan? Tee ja väritä ympyrä.', () => { X.readAloud('Lue ääneen ja tehkää yhdessä', '1. Jalat ovat lattialla.\n2. Pidän kynää kolmella sormella.\n3. Paperi on vinossa.\n4. Toinen käsi pitää paperia paikallaan.'); return lista(['jalat lattialla', 'kolme sormea', 'paperi vinossa', 'käsi paperilla'], 52); });
    h += X.sec('Piirrä viivaa pitkin. Nosta kynää niin vähän kuin voit.', () => lanes(4, 78));
  } else {
    const it = mix(rng, Object.keys(HOLD));
    const SI = { 'art:sitzen-gut': 'Tämä lapsi istuu hyvin: selkä on suorana ja hartiat ovat rentoina.', 'art:stift-gut': 'Tämä käsi pitää kynää kolmella sormella.', 'art:sitzen-schief': 'Tämä lapsi makaa melkein pöydällä.', 'art:stift-faust': 'Tämä käsi pitää kynää nyrkissä.' };
    const say = X.rot(Object.keys(SI), v); X.readAloud('Lue ääneen', say.map((k, i) => `${i + 1}. ${SI[k]}`).join('\n'));
    h += X.sec('Kuuntele. Mikä kuva sopii virkkeeseen? Kirjoita numero.', () => X.row(it.map((k) => X.card(X.col(X.fig(k, 124) + X.ans(say.indexOf(k) + 1, { w: 42, h: 38, calc: 'ote' }), 8, 'align-items:center'), 160, 196, 'justify-content:center;')).join(''), 11));
    h += X.sec('Piirrä viivaa pitkin. Mihin riviin olet tyytyväisin? Piirrä sen viereen tähti.', () => lanes(5, 78), { gap: 7 });
  }
  X.note('Paperi vinossa: oikealla kädellä kirjoittava kääntää paperin yläreunan vasemmalle, vasemmalla kädellä kirjoittava oikealle. Kumpikin käsi on yhtä hyvä. Älä koskaan pyydä lasta vaihtamaan kättä.');
  return h;
}

/* ================================================================ G1-731 letters on the line: a i u s */
const shifted = (c, dy, w, h) => { const s = TP.strokeWordLane({ text: c, w, h, glyphH: Math.round(h * 0.56), reps: 1, stack: true, align: 'center' }).svg; return dy ? s.replace(/(<g transform="translate\([\d.]+ )(-?[\d.]+)(\) scale)/, (m, a, y, b) => a + (Number(y) + dy) + b) : s; };
const strip = (big) => X.cream(X.row([['yläviiva', 0], ['katkoviiva', 1], ['perusviiva', 2]].map(([s]) => X.small(s)).join('<span class="no-small" data-dk-box>·</span>'), 14), W, 34, 'justify-content:center;');
function viivalla({ level, v }, rng) {
  let h = ''; const G = ['a', 'i', 'u', 's'];
  const onLine = (n) => { const cs = X.rot(G, v - 1).concat(X.rot(['s', 'a', 'u', 'i'], v)).slice(0, n), pos = X.positions(rng, n, 3); return X.sec('Mikä kirjain on perusviivalla? Ympyröi.', () => X.grid(cs.map((c, i) => { const w = 78, hh = 62, o = X.place(rng, [0, 'perusviivalla'], [[-10, 'liian ylhäällä'], [10, 'viivan alla']], pos[i]); return X.card(X.row(X.num(i) + X.pick(o.opts.map(([d, s]) => ({ html: svgBox(shifted(c, d, w, hh), w, hh), text: s })), o.right, { h: hh + 8, minW: w + 8, pad: 2, gap: 6, cls: 'no-pos', calc: 'viiva', keyText: ['vasemmalla', 'keskellä', 'oikealla'][o.right] }), 8), H2, hh + 20, 'padding:0 8px;'); }), 2, 6)); };
  const lanes = (cs, lh) => X.sec('Kirjoita kirjaimet. Aloita nuolen alusta.', () => cs.map((c) => L.writeLane(c, lh)).join(''), { gap: 4 });
  if (level === 1) { h += onLine(6); h += lanes(X.rot(G, v - 1), 68); } else if (level === 2) {
    h += lanes(X.rot(['u', 's', 'i', 'a'], v - 1), 64);
    h += X.sec('Jäljennä sanat. Kaikki kirjaimet ovat perusviivalla.', () => jaljenna(X.rot(['isi', 'asu', 'susi', 'sisu', 'Sasu'], v - 1).slice(0, 4), 64), { gap: 5 });
    X.note('Pienet a, u ja s ulottuvat katkoviivaan asti. Pienen i-kirjaimen piste tulee katkoviivan yläpuolelle.');
  } else {
    h += X.sec('Jäljennä sanat. Iso kirjain ulottuu yläviivaan asti.', () => jaljenna(X.rot(['Isi', 'Asu', 'Susi', 'Sisu', 'Sasu'], v - 1).slice(0, 4), 58), { gap: 5 });
    h += X.sec('Jäljennä sanat. Jätä niiden väliin tilaa.', () => X.word1(X.nth(['susi asu', 'isi susi', 'sisu isi', 'asu sisu', 'susi sisu'], v), { h: 58 }) + X.lines(2, { h: 58 }), { gap: 5 });
    h += X.sec('Katso, mitä kirjoitit. Väritä ympyrä, jos onnistuit.', () => lista(['kirjaimet ovat perusviivalla', 'iso kirjain on korkea', 'sanojen välissä on tilaa'], 48));
    X.note('Sasu on nimi, siksi siinä on iso alkukirjain. Muiden sanojen isoa kirjainta vain harjoitellaan.');
  }
  X.note('Arkissa on vain kirjaimet a, i, u ja s, jotka on jo opittu. Alin yhtenäinen viiva on perusviiva, katkoviiva näyttää pienten kirjainten korkeuden ja ylin on yläviiva. Kirjainmallit ovat tavallisia tekstauskirjaimia.');
  return h;
}

/* ================================================================ G1-683 from sound to syllable: s glides into a, i, u */
const ALKU = { sa: ['sana', 'satu', 'sade', 'sata', 'savu', 'samea', 'saha', 'salaatti', 'satama', 'sanoa'], si: ['sika', 'sipuli', 'sinä', 'sitä', 'silitys', 'sisar', 'sivu', 'sininen', 'silakka', 'sitoa'], su: ['susi', 'suru', 'sula', 'sukellus', 'sumu', 'suvi', 'suku', 'suloinen', 'sulaa', 'sukeltaa'] };
const SAT = ['sa', 'si', 'su'];
const liuku = (a, b, w = 300) => `<svg width="${w}" height="58" viewBox="0 0 ${w} 58" data-lc-open="1"><path d="M46 30 C${w * 0.35} 6 ${w * 0.6} 54 ${w - 54} 30" fill="none" stroke="${T.grid}" stroke-width="9" stroke-linecap="round"/><path d="M46 30 C${w * 0.35} 6 ${w * 0.6} 54 ${w - 54} 30" fill="none" stroke="${T.teal}" stroke-width="2" stroke-dasharray="6 6"/><circle cx="26" cy="30" r="21" fill="#FFFFFF" stroke="${T.teal}" stroke-width="2.5"/><circle cx="${w - 28}" cy="30" r="21" fill="#FFFFFF" stroke="${T.coral}" stroke-width="2.5"/><text x="26" y="38" text-anchor="middle" font-family="Nunito,sans-serif" font-weight="800" font-size="25" fill="${T.ink}">${a}</text><text x="${w - 28}" y="38" text-anchor="middle" font-family="Nunito,sans-serif" font-weight="800" font-size="25" fill="${T.ink}">${b}</text></svg>`;
function liuuta({ level, v }, rng) {
  let h = ''; X.note('Pidä s-äännettä, kunnes vokaali alkaa: sssaaa. Älä pysähdy väliin äläkä sano kirjaimen nimeä. Vielä käytetään vain kirjaimia a, i, u ja s.');
  const slide = (l, w, n) => l.map((b, i) => X.card(X.row(svgBox(liuku('s', b, w), w, 58) + arrow + X.t('s' + b, 30, { style: 'width:52px' }) + (n ? X.lines(1, { w: W - w - 160, h: 54 }) : ''), 18), W, 74, 'padding:0 14px;')).join('');
  const hear = (n, salt, title) => { const s = X.unpat(rng, Array.from({ length: n }, (_, i) => SAT[(i + v) % 3]), (x) => x === SAT[v % 3]), k = { sa: 0, si: 0, su: 0 }, said = s.map((t) => { const l = X.rot(X.deal(ALKU[t], 10, 1, salt), (v - 1) * 2 + k[t]++); return l[0]; }); return kuuntele(rng, title, said, s, s.map((t) => SAT.filter((x) => x !== t)), { calc: 'alkutavu' }); };
  if (level === 1) {
    h += X.sec('Liu’uta sormea ja sano äänteet yhteen.', () => slide(X.rot(['a', 'i', 'u'], v - 1), 340, true), { gap: 6 });
    h += hear(6, 'l1', 'Kuuntele sana. Millä tavulla se alkaa? Ympyröi.');
    h += X.sec('Lue tavut ja sanat.', () => L.chips(X.rot(SAT, v).concat(X.rot(['i-si', 'su-si', 'a-su', 'si-su'], v).slice(0, 3)), 25, 50));
    h += X.sec('Kirjoita tavu.', () => X.row(X.rot(SAT, v).map((s) => X.letterLane(s, { w: (W - 16) / 3, h: 56, plain: true })).join(''), 8));
  } else if (level === 2) {
    const it = X.rot([['su', 'si'], ['si', 'su'], ['i', 'si'], ['a', 'su']], v - 1), LIKI = { susi: [['sisu', 'isi'], ['asu', 'sisu'], ['isi', 'asu']], sisu: [['susi', 'asu'], ['isi', 'susi'], ['asu', 'isi']], isi: [['asu', 'sisu'], ['susi', 'asu']], asu: [['isi', 'susi'], ['sisu', 'isi']] }, pos = X.positions(rng, 4, 3);
    h += X.sec('Liu’uta tavut yhteen. Mikä sana siitä tulee? Ympyröi.', () => it.map((t, i) => { const w = t.join(''); return rowCard(i, `<div style="width:190px;display:flex">${juna(t, { w: 58 })}</div>` + arrow + wpick(rng, w, LIKI[w][(v + i) % LIKI[w].length], pos[i], { fs: 23, h: 42, minW: 86, calc: 'tavuista:' + w }), 60, W, 'gap:18px'); }).join(''), { gap: 6 });
    h += hear(4, 'l2', 'Kuuntele sana. Millä tavulla se alkaa? Ympyröi.');
    h += X.sec('Lue sana ja kirjoita se monta kertaa.', () => jaljenna(X.rot(['susi', 'isi', 'sisu', 'asu'], v).slice(0, 1), 50), { gap: 5 });
    const d = X.rot(['sa', 'si', 'su', 'i', 'a', 'u'], v * 2).slice(0, 4); X.note('Sanelussa on tavuja, joista osa on yksi vokaali: niin alkavat i-si ja a-su.'); h += sanelu('Kuuntele tavu ja kirjoita se.', d, { label: 'Sanele tavut', h: 46 });
  } else {
    const w4 = X.rot(['susi', 'sisu', 'isi', 'asu'], v - 1), cl = { susi: ['Metsässä ulvoo ___.', 'su'], sisu: ['Sana, joka tarkoittaa, että ei anna periksi, on ___.', 'si'], isi: ['Toinen, hellä sana isälle on ___. Siinä kuuluu kaksi kertaa i.', 'i'], asu: ['Naamiaisissa minulla oli hieno ___.', 'a'] };
    X.readAloud('Lue vihjeet. Sano viivan kohdalla ”hmm”', X.rows(w4.map((w) => cl[w][0])));
    h += X.sec('Kuuntele vihje. Kirjoita sana tavu kerrallaan.', () => X.grid(w4.map((w, i) => { const t = TV.tavut(w); return X.card(X.row(X.num(i) + X.sounds(t, [], { even: true, w: 74, h: 46, calc: 'tavuina:' + w }), 14), H2, 64, 'padding:0 14px;'); }), 2, 6));
    const d = X.rot(['su', 'sa', 'i', 'si', 'a', 'u'], v).slice(0, 2).concat(X.rot(['susi', 'asu', 'sisu', 'isi'], v + 1).slice(0, 2));
    h += sanelu('Kuuntele ja kirjoita.', d, { h: 52 }); X.note('Kaksi ensimmäistä ovat tavuja, kaksi viimeistä sanoja.');
    X.pushKey(`${X.page().sec + 1}a`, 'oppilaan omat sanat, esimerkiksi sasi, usu, siisu'); h += X.sec('Yhdistä tavuja ja tee omia hassuja sanoja. Lue ne ääneen.', () => X.row(['a', 'i', 'u', 'sa', 'si', 'su'].map((s) => X.cream(X.t(s, 25), 76, 46, 'justify-content:center;')).join(''), 12, `justify-content:center;width:${W}px`) + X.lines(2, { h: 56 }), { gap: 6 });
    h += X.sec('Piirrä hassu sana. Mitä se tarkoittaa?', () => X.draw('', 110), { grow: true });
  }
  return h;
}

/* ================================================================ G1-713 the first words (after a i u s o l e) */
const FW = ['susi', 'lasi', 'siili', 'aasi', 'suu'], FMORE = ['isi', 'asu', 'sisu', 'lelu', 'sali', 'osa', 'iso', 'ilo', 'oli', 'saa', 'luu', 'uusi', 'sula', 'olo'];
function ekasanat({ level, v }, rng) {
  let h = ''; X.names(FW); X.note('Anna oppilaan lukea sana ensin ääneen. Kuvat katsotaan vasta sitten.');
  const show = (w) => (level === 1 ? TV.viivat(w) : w);
  if (level === 1) {
    const it = X.rot(X.deal(FW, 9, 1, 'f1'), v - 1), pos = X.positions(rng, 5, 3);
    h += X.sec('Lue sana. Ympyröi oikea kuva.', () => it.map((w, i) => rowCard(i, `<div style="width:170px;display:flex">${X.t(show(w), 32)}</div>` + ppick(rng, w, X.deal(FW.filter((x) => x !== w), 2, v + i, 'y' + w), pos[i], { sz: 62, calc: 'sanakuva:' + w, gap: 22 }), 80, W, 'gap:30px')).join(''), { gap: 6 });
    h += X.sec('Lue lisää sanoja.', () => X.deal(FMORE, 10, v, 'fl', 5).reduce((r, w, i) => { r[Math.floor(i / 5)].push(TV.viivat(w)); return r; }, [[], []]).map((l) => L.chips(l, 24, 48)).join(''), { gap: 6 });
  } else if (level === 2) {
    const it = X.rot(X.deal(FW, 9, 1, 'f2'), v - 1).slice(0, 4), pos = X.positions(rng, 4, 3);
    h += X.sec('Lue sanat. Ympyröi kuvan sana.', () => X.grid(it.map((w, i) => X.card(X.row(pc(w, 60) + wpick(rng, w, L.near(w, L.words(2).concat(['sula', 'olo']), 2, v + i), pos[i], { fs: 21, h: 38, minW: 66, pad: 7, calc: 'kuva:' + w }), 8), H2, 76, 'padding:0 10px;')), 2, 7));
    const s = turn(FMORE, 4, v, 'k2'), p2 = s.map((w, i) => L.near(w, L.words(2), 2, v + i));
    h += kuuntele(rng, 'Kuuntele. Ympyröi sana, jonka kuulet.', s, s, p2, { minW: 68 });
    h += X.sec('Lue sana ja kirjoita se monta kertaa.', () => jaljenna(X.rot(FW, v).slice(0, 2), 54), { gap: 5 });
    h += X.sec('Lue sana. Piirrä se.', () => X.row(X.deal(['lelu', 'susi', 'lasi', 'siili', 'suu'].filter((w) => !it.slice(0, 1).includes(w)), 2, v, 'tg', 1).map((w) => X.row(X.t(w, 26) + `<div data-lc-open="1" style="display:flex">${X.K.drawBox(H2 - 84, 116, '')}</div>`, 12, `width:${H2}px;justify-content:space-between`)).join(''), 10));
  } else {
    const it = X.rot(X.deal(FW, 9, 1, 'f3'), v - 1).slice(0, 4);
    h += X.sec('Kirjoita kuvan sana. Joka ruutuun tulee yksi kirjain.', () => X.grid(it.map((w) => X.card(X.row(pc(w, 58) + X.sounds([...w], [], { h: 42, w: 38, even: true }), 14), H2, 72, 'padding:0 12px;')), 2, 6));
    const S = B.VIRKE[2], s3 = X.rot(S, v * 3).slice(0, 3), pos = X.positions(rng, 3, 3);
    h += X.sec('Lue ja ympyröi oikea kuva.', () => X.firstTogether(s3.map((x) => x[0])) + s3.map(([s, w], i) => rowCard(i, `<div style="width:300px">${X.t(s, 23)}</div>` + ppick(rng, w, X.deal(FW.filter((x) => x !== w), 2, v + i, 'q' + s), pos[i], { sz: 52, calc: 'virkekuva:' + s }), 70)).join(''), { gap: 6 });
    h += sanelu('Kuuntele ja kirjoita sana.', X.rot(FMORE, v * 4).slice(0, 4), { h: 52 });
    X.note('Pitkä äänne tarvitsee kaksi kirjainta: aasi, siili, suu. Venytä sitä, kun sanelet. Sana on luetaan vielä kokonaisena sanana. Kirjain n opitaan pian.');
  }
  return h;
}

/* ================================================================ G1-163 tavusanelu (after ten letters and Ä, K; short sounds) */
const SAN2 = ['talo', 'kala', 'muna', 'mato', 'kana', 'sana', 'nimi', 'satu', 'meri', 'katu', 'kesä', 'lumi', 'mäki', 'tori', 'koti', 'muki', 'loma', 'sika', 'raketti', 'tuli', 'melu', 'kello', 'lelu', 'iso', 'uni', 'ilo', 'ikä', 'nenä', 'käsi'].filter((w) => TV.osaa(w, 5) && /^([^aeiouyäö]?[aeiouyäö]){2}$/.test(w));
const SANU = ['silta', 'lintu', 'torni', 'musta', 'ilta', 'kerta', 'ranta', 'norsu', 'metsä', 'silmä', 'sormi', 'kolme', 'kirsi'].filter((w) => TV.osaa(w, 5));
const TAVUT5 = ['ka', 'ki', 'ku', 'ke', 'kä', 'ta', 'ti', 'tu', 'te', 'to', 'ma', 'mi', 'mu', 'me', 'mä', 'la', 'li', 'lu', 'le', 'lo', 'na', 'ni', 'ne', 'nä', 'ra', 're', 'ri', 'sa', 'se', 'so', 'sä'];
const kaari = (w) => `<svg width="${w}" height="12" viewBox="0 0 ${w} 12" style="display:block"><path d="M4 2 Q${w / 2} 16 ${w - 4} 2" fill="none" stroke="${T.teal}" stroke-width="2.4" stroke-linecap="round"/></svg>`;
function tavusanelu({ level, v }, rng) {
  let h = ''; X.note('Sano tavu tai sana kahdesti. Oppilas toistaa sen, taputtaa tavut ja kirjoittaa vasta sitten. ' + (level === 3 ? 'Sanojen äänteet ovat lyhyitä. Virkkeessä voi olla pitkä vokaali (munii, kuuma): venytä sitä, kun sanelet.' : 'Kaikki äänteet ovat lyhyitä; pitkät äänteet ja kaksoiskonsonantit tulevat myöhemmin.'));
  const pics = SAN2.filter((w) => P[w] && !P[w].x);
  const two = (w, i, give, bw = 78) => { const t = TV.tavut(w); return X.row(`<span class="no-t" data-dk-box style="font-size:16px;line-height:20px;width:18px;color:${T.teal}">${i + 1}</span>` + X.col(X.sounds(t, give ? [give - 1] : [], { even: true, w: bw, h: 46, calc: 'tavuina:' + w }) + X.row(t.map(() => kaari(bw)).join(''), 4), 3), 10); };
  if (level === 1) {
    const s = turn(TAVUT5, 6, v, 's1', 5), alt = (t, i) => { const l = TAVUT5.filter((x) => x !== t && (x[0] === t[0]) !== (x[1] === t[1])), a = l.filter((x) => x[0] === t[0]), b = l.filter((x) => x[1] === t[1]); return [a[(v + i) % a.length], b[(v + i) % b.length]]; };
    h += kuuntele(rng, 'Kuuntele. Ympyröi tavu, jonka kuulet.', s, s, s.map(alt), { label: 'Sano tavut', calc: 'tavu' });
    const it = turn(pics, 6, v, 'p1', 3); X.names(it);
    h += X.sec('Mikä tavu puuttuu? Kirjoita se.', () => X.grid(it.map((w, i) => { const t = TV.tavut(w), miss = (v + i) % 2; return X.card(X.row(pc(w, 60) + X.sounds(t, [1 - miss], { even: true, w: 78, h: 46, calc: 'puuttuva:' + w, keyText: `${t[miss]} (${w})` }), 16), H2, 74, 'padding:0 14px;'); }), 2, 6));
    h += sanelu('Kuuntele tavu ja kirjoita se.', X.rot(TAVUT5, v * 7).slice(0, 4), { label: 'Sanele tavut', h: 52 });
  } else if (level === 2) {
    h += sanelu('Kuuntele tavu ja kirjoita se.', X.rot(X.deal(TAVUT5, 99, 1, 's2'), v * 6).slice(0, 4), { label: 'Sanele tavut', h: 52 });
    const w8 = turn(SAN2, 8, v, 'w2', 4); L.say('Sanele sanat', w8);
    h += X.sec('Kuuntele sana. Kirjoita se tavu kerrallaan.', () => X.grid(w8.map((w, i) => X.card(two(w, i, 0, 100), H2, 74, 'padding:0 14px;')), 2, 6));
    h += X.sec('Lue, mitä kirjoitit. Kirjoita kaksi sanaa vielä kerran.', () => X.lines(2, { h: 54 }));
  } else {
    const a = turn(SAN2.filter((w) => w.length === 4), 4, v, 'w3', 3), b = turn(SANU, 4, v, 'u3', 3), d = mix(rng, a.concat(b));
    h += sanelu('Kuuntele sana. Kirjoita se.', d, { h: 54 });
    X.note(`Näissä sanoissa ensimmäinen tavu päättyy konsonanttiin: ${b.map(TV.viivat).join(', ')}.`);
    h += X.sec('Vedä sanoihin tavuviivat. Kuinka monta kirjainta on ensimmäisessä tavussa?', () => X.grid(turn(SANU.concat(SAN2.slice(0, 8)), 4, v, 't3', 3).map((w) => X.card(X.row(`<div style="width:170px">${X.open(TV.viivat(w), X.t(w, 28, { style: 'letter-spacing:5px' }), 'viivat:' + w)}</div>` + X.ans(TV.tavut(w)[0].length, { w: 48, h: 40, calc: 'tavunpituus:' + w }), 16), H2, 62, 'padding:0 16px;')), 2, 6));
    h += virkesanelu('Kuuntele virke ja kirjoita se.', X.rot(['Kala ui.', 'Kana munii.', 'Se on musta lintu.', 'Tämä on talo.', 'Kiki on koti-ilo.'].slice(0, 4).concat(['Metsä on musta.', 'Tuli on kuuma.']), (v - 1) * 2).slice(0, 2));
  }
  return h;
}

/* ================================================================ G1-001 a or ä, o or ö, u or y */
const VPAR = [['a', 'ä'], ['o', 'ö'], ['u', 'y']], VTWO = ['kynä', 'pöytä', 'pyörä', 'lehmä', 'metsä', 'vauva', 'auto', 'talo', 'hylje', 'muna', 'kala', 'pesä', 'nenä', 'käpy', 'juna', 'norsu', 'ruusu', 'sydän', 'karhu', 'lahja', 'maito', 'koira', 'leipä', 'tähti', 'tyyny', 'käsi', 'silmä', 'järvi', 'käärme', 'tuoli', 'silta', 'laiva', 'kampa', 'korva', 'paita', 'sormus', 'kirja', 'huilu', 'aita', 'lapio'];
const PISTE = [['saari', 'sääri'], ['talli', 'tälli'], ['suu', 'syy'], ['tuuli', 'tyyli'], ['kuusi', 'kyysi'], ['pouta', 'pöytä'], ['hai', 'häi']].filter((x) => ['saari', 'suu', 'tuuli'].includes(x[0]));
function aVaiAe({ level, v }, rng) {
  let h = ''; X.note('Pisteet tekevät toisen kirjaimen ja toisen äänteen: a ja ä, o ja ö. Y on u-äänteen pari: sano u ja työnnä kieli eteen.');
  X.note('Oppilaat voivat huomata, että yhdessä sanassa on joko a, o, u tai ä, ö, y. Vokaalit e ja i sopivat kummankin kanssa. Yhdyssanassa voi olla molempia. Tämä huomataan, sitä ei opetella sääntönä.');
  const one = (n, sz, only) => { const bank = (only || VPAR).flatMap(([a, b]) => [a, b].map((c) => A.VOKAALI[c].filter((w) => P[w] && !P[w].x && TV.tavut(w).length < 4).map((w) => [w, c, c === a ? b : a]))); const it = [], per = Math.ceil(n / bank.length); bank.forEach((l, i) => it.push(...X.rot(X.deal(l.filter((x) => !it.some((y) => y[0] === x[0])), 99, 1, 'v' + level + i), (v - 1) * per).slice(0, per))); return X.unpat(rng, it.slice(0, n), (x) => 'aou'.includes(x[1])); };
  if (level === 1) {
    const it = one(8, 60, [VPAR[0]]).slice(0, 8), pos = X.positions(rng, 8, 2); X.names(it.map((x) => x[0]));
    h += X.sec('Sano sana ääneen. Kuuletko a vai ä? Ympyröi.', () => X.grid(it.map(([w, c, d], i) => X.card(X.col(pc(w, 66) + wpick(rng, c, [d], pos[i], { fs: 24, h: 38, minW: 52, pad: 4, calc: 'vokaali:' + w }), 6, 'align-items:center'), (W - 24) / 4, 122, 'justify-content:center;')), 4, 8));
    const r = X.unpat(rng, one(4, 60, [VPAR[1], VPAR[2]]), (x) => 'ou'.includes(x[1])), p2 = X.positions(rng, 4, 2); X.names(r.map((x) => x[0]));
    h += X.sec('Kumman vokaalin kuulet? Ympyröi.', () => X.grid(r.map(([w, c, d], i) => X.card(X.col(pc(w, 66) + wpick(rng, c, [d], p2[i], { fs: 24, h: 38, minW: 52, pad: 4, calc: 'vokaali:' + w }), 6, 'align-items:center'), (W - 24) / 4, 122, 'justify-content:center;')), 4, 8));
    h += X.sec('Kirjoita.', () => X.row(['a', 'ä'].map((c) => X.letterLane(c, { w: H2, h: 56, reps: 5, empty: 2 })).join(''), 10) + X.row(['ö', 'y'].map((c) => X.letterLane(c, { w: H2, h: 56, reps: 5, empty: 2 })).join(''), 10), { gap: 5 });
  } else if (level === 2) {
    const it = one(8).slice(0, 8); X.names(it.map((x) => x[0]));
    h += X.sec('Mikä vokaali puuttuu? Kirjoita se.', () => X.grid(it.map(([w, c]) => { const k = [...w].map((x, i) => (x === c ? i : -1)).filter((i) => i >= 0); return X.card(X.row(pc(w, 58) + X.sounds([...w], [...w].map((_, i) => i).filter((i) => !k.includes(i)), { h: 42, w: w.length > 5 ? 31 : 36, calc: 'vokaali:' + w, keyText: `${c} (${w})` }), 12), H2, 72, 'padding:0 12px;'); }), 2, 6));
    X.note('Joskus sama vokaali tulee kahteen ruutuun, esimerkiksi sanoissa kala ja pöllö.');
    const s = X.rot(PISTE, v - 1), said = s.map((p, i) => p[(v + i) % 2]).concat(X.rot([['kala', 'kälä'], ['käsi', 'kasi'], ['pesä', 'pesa'], ['talo', 'tälö'], ['pöytä', 'pouta'], ['kylä', 'kula']], v).slice(0, 3).map((x) => x[0])), w1 = said.map((w) => { const q = PISTE.find((p) => p.includes(w)); return [q ? q.find((x) => x !== w) : { kala: 'kälä', 'käsi': 'kasi', 'pesä': 'pesa', talo: 'tälö', 'pöytä': 'pouta', 'kylä': 'kula' }[w]]; });
    h += kuuntele(rng, 'Kuuntele. Kumman sanan kuulet? Ympyröi.', said, said, w1, { minW: 84 });
    X.note('Osa vääristä vaihtoehdoista ei ole oikeita sanoja. Lukekaa ne silti ääneen: ne kuulostavat hassuilta.');
    h += X.sec('Lue sana ja kirjoita se monta kertaa.', () => jaljenna(X.rot(['kynä', 'yö', 'pöytä', 'syksy', 'pyörä'], v).slice(0, 2), 50), { gap: 4 });
  } else {
    const it = X.rot(X.deal(VTWO, 99, 1, 'v3'), (v - 1) * 8).slice(0, 8); X.names(it); const hid = new Set('aouäöy');
    h += X.sec('Mitkä vokaalit puuttuvat? Kirjoita ne.', () => X.grid(it.map((w) => X.card(X.row(pc(w, 54) + X.sounds([...w], [...w].map((c, i) => (hid.has(c) ? -1 : i)).filter((i) => i >= 0), { h: 40, w: w.length > 5 ? 31 : 36, calc: 'vokaalit:' + w }), 12), H2, 66, 'padding:0 12px;')), 2, 5), { gap: 5 });
    const col = ['tuoli', 'huivi', 'kello', 'sauna', 'hame', 'sade', 'suihku', 'lapio', 'talo', 'kori', 'katu', 'muna', 'sana', 'loma', 'raita'].filter((w) => TV.osaa(w, 8)), fr = ['syksy', 'hyvä', 'päivä', 'äiti', 'kesä', 'mäki', 'yö', 'tyttö', 'pöytä', 'kylä', 'tähti', 'nenä', 'pyörä', 'sydän', 'työ', 'käsi', 'pesä', 'syö', 'näkö', 'hylly'].filter((w) => TV.osaa(w, 8)), l = X.unpat(rng, X.rot(col, (v - 1) * 4).slice(0, 3 + (v % 2)).concat(X.rot(fr, (v - 1) * 4).slice(0, 4 - (v % 2))), (w) => col.includes(w));
    h += X.sec('Ympyröi sanat, joissa on ä, ö tai y.', () => X.multi(l.map((w) => ({ text: w, right: fr.includes(w) })), { h: 44, minW: 82, fs: 22, pad: 6, wrap: false, calc: 'etuvokaalit', style: `width:${W}px` }));
    X.pushKey(`${X.page().sec + 1}a`, 'oppilaan omat sanat, esimerkiksi kesä, tyttö, pyörä, hyvä'); h += X.sec('Kirjoita kaksi omaa sanaa, joissa on ä tai ö.', () => X.row(X.lines(1, { w: H2, h: 56 }) + X.lines(1, { w: H2, h: 56 }), 10));
    h += X.sec('Jäljennä virke.', () => X.word1(X.nth(['Kynä on pöydällä.', 'Pöllö lentää yöllä.', 'Tyttö syö leipää.', 'Hylje ui meressä.', 'Käpy on metsässä.'].filter((s) => s.split(/[ .]/).filter(Boolean).every((w) => TV.osaa(w, 8))).concat(['Käki kukkuu kesällä.', 'Yö on tyyni.', 'Hylje syö kalan.', 'Lehmä syö heinää.', 'Tänään on syksy.', 'Kyy syö hiiren.']).filter((s) => s.split(/[ .]/).filter(Boolean).every((w) => TV.osaa(w, 8))), v), { h: 54 }) + X.lines(1, { h: 54 }), { gap: 5 });
  }
  return h;
}

/* ================================================================ G1-882 one sound changed */
const VST = 8, VLISA = ['kolme'], okV = (w) => TV.osaa(w, VST, VLISA);
const V1 = A.VAIHTO.filter((x) => okV(x[0]) && okV(x[1]));
const kindText = ([a, b, k, o, n]) => (k === 'v' ? `Sano ${a}. Vaihda äänteen ${o} tilalle ${n}.` : k === 'l' ? `Sano ${a}. ${n ? `Lisää äänne ${n}.` : ''}` : `Sano ${a}. Ota pois äänne ${o}.`);
const at = (a, b) => { let i = 0; while (i < Math.min(a.length, b.length) && a[i] === b[i]) i++; return i; };
function vaihda({ level, v }, rng) {
  let h = ''; X.note('Oppilas sanoo sanan, vaihtaa vain yhden äänteen ja sanoo uuden sanan. Käytä äänteitä, älä kirjainten nimiä.');
  if (level === 1) {
    const it = X.nth(A.VAIHTO1, v), pos = X.positions(rng, it.length, 3);
    X.names(it.map((x) => x[1]));
    h += X.sec('Vaihda yksi äänne. Mikä sana siitä tulee? Ympyröi kuva.', () => it.map((x, i) => rowCard(i, X.t(x[0], 28, { style: 'width:110px' }) + `<div style="width:110px;display:flex">${X.row(X.t(x[3], 24, { style: `color:${T.coral}` }) + arrow + X.t(x[4], 24, { style: `color:${T.teal}` }), 8)}</div>` + ppick(rng, x[1], X.deal(L.PICS.filter((w) => P[w].n <= 8 && !P[w].x && w !== x[0] && w !== x[1] && !L.same(w, x[1]) && w.length <= 5), 2, v + i, 'k' + x[1]), pos[i], { sz: 58, calc: 'vaihto:' + x[0] + ':' + x[1] }), 80)).join(''), { gap: 6 });
    const vb = X.deal(V1.filter((x) => x[2] === 'v'), 99, 1, 'c1b'), alku = vb.filter((x) => at(x[0], x[1]) === 0), muu = vb.filter((x) => at(x[0], x[1]) > 0), vapaa = (l) => l.filter((x) => !it.some((y) => (y[0] === x[0] && y[1] === x[1]) || (y[0] === x[1] && y[1] === x[0]))), nA = 1 + (v % 2), p4 = X.unpat(rng, vapaa(X.rot(alku, (v - 1) * 2)).slice(0, nA).concat(vapaa(X.rot(muu, (v - 1) * 2)).slice(0, 4 - nA)), (x) => at(x[0], x[1]) === 0);
    h += X.sec('Lue sanat. Mikä äänne vaihtui? Ympyröi se jälkimmäisestä sanasta.', () => X.grid(p4.map((x) => { const k = at(x[0], x[1]); return X.card(X.row(X.t(x[0], 24) + arrow + X.multi([...x[1]].map((c, i) => ({ text: c, right: i === k })), { h: 40, minW: 34, fs: 24, pad: 4, gap: 4, wrap: false, justify: 'flex-start', calc: 'vaihtui:' + x[0] + ':' + x[1], keyText: `${x[4]} (${x[1]})` }), 12), H2, 60, 'padding:0 14px;'); }), 2, 6));
  } else if (level === 2) {
    const it = X.rot(X.deal(V1.filter((x) => x[2] === 'v' && !x[5]), 99, 1, 'c2'), (v - 1) * 5).slice(0, 5); if (v % 5 === 0) it.splice(2, 3, ['jää', 'sää', 'v', 'j', 's'], ['pila', 'tila', 'v', 'p', 't'], ['savu', 'satu', 'v', 'v', 't']); X.readAloud('Lue ohjeet', X.rows(it.map(kindText)));
    h += X.sec('Vaihda yksi äänne. Kirjoita uusi sana.', () => it.map((x, i) => rowCard(i, `<div style="width:100px">${X.t(x[0], 27)}</div>` + `<div style="width:120px;display:flex">${X.row(X.t(x[3], 24, { style: `color:${T.coral}` }) + arrow + X.t(x[4], 24, { style: `color:${T.teal}` }), 8)}</div>` + X.sounds([...x[1]], [], { h: 42, w: 40, even: true, calc: 'vaihto:' + x[0] + ':' + x[1] }), 60, W, 'gap:22px')).join(''), { gap: 6 });
    const g = X.unpat(rng, X.rot(X.deal(V1.filter((x) => x[2] === 'l'), 99, 1, 'c2l'), (v - 1) * 2).slice(0, 3).concat(X.rot(X.deal(V1.filter((x) => x[2] === 'p'), 99, 1, 'c2p'), (v - 1) * 2).slice(0, 3)), (x) => x[2] === 'l');
    h += X.sec('Lisättiinkö äänne vai otettiinko se pois? Ympyröi merkki.', () => { X.note('Plus tarkoittaa, että äänne lisättiin. Miinus tarkoittaa, että äänne otettiin pois.'); return X.grid(g.map((x) => X.card(X.row(`<div style="width:172px;display:flex">${X.row(X.t(x[0], 23) + arrow + X.t(x[1], 23), 8)}</div>` + X.pick([{ html: '+', text: 'lisättiin' }, { html: '−', text: 'otettiin pois' }], x[2] === 'l' ? 0 : 1, { fs: 26, h: 40, minW: 50, pad: 4, calc: 'lisays:' + x[0] + ':' + x[1] }), 12), H2, 58, 'padding:0 12px;')), 2, 6); });
    h += X.sec('Lue sanat ja jäljennä ne.', () => X.row(X.rot(X.deal(V1.filter((x) => x[2] === 'v'), 99, 1, 'c2w'), v).slice(0, 1).flatMap((x) => [x[0], x[1]]).map((w) => X.word1(w, { w: H2, h: 54 })).join(''), 10));
  } else {
    const ch = X.rot(A.KETJU, (v - 1) * 3).slice(0, 3); X.note('Sanoissa hiha, käki ja kivi sama äänne on kaksi kertaa. Vaihda vain toinen, niin että syntyy oikea sana.');
    const good = ch.map((c) => c.filter((w, i) => !i || c.slice(0, i + 1).every((q, k) => !k || q.length === c[k - 1].length)));
    h += X.sec('Jatka sanaketjua. Vaihda aina yksi äänne ja kirjoita uusi sana.', () => good.map((c, i) => rowCard(i, c.map((w, k) => (k ? X.col(`<span class="no-t" data-dk-box style="font-size:17px;line-height:22px;color:${T.teal}">${c[k - 1][at(c[k - 1], w)]} → ${w[at(c[k - 1], w)]}</span>` + X.open(w, X.lines(1, { w: 142, h: 50, write: w }), 'vaihto:' + c[k - 1] + ':' + w), 2, 'align-items:center') : `<div style="width:96px">${X.t(w, 27)}</div>`)).join(''), 92, W, 'gap:16px')).join(''), { gap: 7 });
    const g = X.rot(X.deal(V1.filter((x) => x[2] !== 'v'), 99, 1, 'c3'), (v - 1) * 4).filter((x, i, a) => a.findIndex((y) => y[0] === x[1] || y[0] === x[0]) === i || !a.slice(0, i).some((y) => y.slice(0, 2).includes(x[1]) && y.slice(0, 2).includes(x[0]))).slice(0, 4); X.readAloud('Lue ohjeet', X.rows(g.map(kindText)));
    h += X.sec('Kuuntele ohje. Lisää äänne tai ota se pois. Kirjoita uusi sana.', () => X.grid(g.map((x, i) => X.card(X.row(X.num(i) + `<div style="width:88px">${X.t(x[0], 25)}</div>` + X.open(x[1], X.lines(1, { w: 180, h: 50, write: x[1] }), 'vaihto:' + x[0] + ':' + x[1]), 10), H2, 62, 'padding:0 12px;')), 2, 6));
    X.pushKey(`${X.page().sec + 1}a`, 'oppilaan oma ketju, esimerkiksi satu, katu, latu tai pesä, kesä'); h += X.sec('Tee oma sanaketju. Vaihda aina yksi äänne.', () => X.row([X.nth(['pesä', 'muna', 'talo', 'satu', 'koti'], v)].map((w) => `<div style="width:80px">${X.t(w, 25)}</div>`).join('') + arrow + X.lines(1, { w: 240, h: 54 }) + arrow + X.lines(1, { w: 240, h: 54 }), 12));
  }
  return h;
}

/* ================================================================ the table */
const PAGES = {
  'G1-964': { fn: kynaote, mode: 'kynaote', short: 'näin istun ja näin pidän kynää', stage: 1, aim: 'Oppilas istuu hyvin, pitää kynää kolmella sormella, kääntää paperin vinoon ja piirtää viivaa pitkin.', hint: 'Käykää samat neljä asiaa läpi aina, kun luokka alkaa kirjoittaa: jalat lattialla, kolme sormea, paperi vinossa, käsi paperilla.' },
  'G1-731': { fn: viivalla, mode: 'viivalla', short: 'kirjaimet viivalla', stage: 1, aim: 'Oppilas aloittaa kirjaimen oikeasta kohdasta ja asettaa sen perusviivalle.', hint: 'Kirjoittakaa kirjain ensin isona ilmaan ja sanokaa suunta ääneen: alas, ympäri, ylös.' },
  'G1-683': { fn: liuuta, mode: 'liuuta', short: 'äänteestä tavuksi', stage: 1, aim: 'Oppilas yhdistää kaksi äännettä tavuksi ja kaksi tavua sanaksi.', hint: 'Liu’uttakaa myös liikkeellä: yksi oppilas on s, toinen a. S kävelee sihisten a:n luo, ja tavu syntyy, kun kädet kohtaavat.' },
  'G1-713': { fn: ekasanat, mode: 'ekasanat', short: 'luen ensimmäiset sanani', stage: 2, aim: 'Oppilas lukee ensimmäiset sanansa itse ja ymmärtää, mitä ne tarkoittavat.', hint: 'Peittäkää kuvat, lukekaa sana ja kysy: Mitä siinä luki? Silloin vastaus tulee lukemisesta eikä kuvasta.' },
  'G1-163': { fn: tavusanelu, mode: 'tavusanelu', short: 'tavusanelu', stage: 5, aim: 'Oppilas kuulee tavun, erottaa sen äänteet ja kirjoittaa ne järjestyksessä.', hint: 'Sanelu on harjoitus, ei koe. Tarkistakaa heti yhdessä taululta.' },
  'G1-001': { fn: aVaiAe, mode: 'vokaalipari', short: 'a vai ä, o vai ö, u vai y', stage: 8, aim: 'Oppilas erottaa vokaalit a ja ä, o ja ö sekä u ja y ja kirjoittaa sanaan oikean vokaalin.', hint: 'Käyttäkää peiliä: sanokaa u ja y vuorotellen. Huulet pysyvät pyöreinä, vain kieli liikkuu.' },
  'G1-882': { fn: vaihda, mode: 'vaihto', short: 'vaihda yksi äänne', stage: VST, lisa: VLISA, aim: 'Oppilas vaihtaa, lisää tai poistaa yhden äänteen ja lukee uuden sanan.', hint: 'Tehkää sama ensin kirjainkorteilla: vain yksi kortti vaihtuu, muut jäävät paikoilleen.' },
};
const build = D.builder(PAGES);
module.exports = { PAGES, build, juna, sanelu, virkesanelu, jaljenna, kuuntele, turn, VTWO, V1, at, FMORE, FW, SAN2, SANU, TAVUT5, ALKU, PISTE };
