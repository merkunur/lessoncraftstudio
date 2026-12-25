/**
 * _fi-lit-1-sivut-d.js: Finnish 1. luokka pages on rhymes, riddles and languages (Batch fi-lit-1, 2026-12-24): unit «lorut», and
 * G1-966 and G1-680 of the last unit. Rhymes and riddles are our own, except the sources named in data/literacy/fi-lit-1-uudet.js.
 */
'use strict';
const D = require('./_fi-lit-1-osat.js'), Z = require('./_fi-lit-1-merkit.js'), C = require('./_fi-lit-1-sivut-c.js');
const { X, P, W, T, H2, pc, rowCard, svgBox, wpick, ppick, textCard, rinki, mix, lista } = D;
const { eller, step, rings, box, third } = C, { MED } = Z;
const M = require('../../../data/literacy/fi-lit-1-puhe.js'), N = require('../../../data/literacy/fi-lit-1-uudet.js');
const A = require('../lit-de-1-art.js');
const der = (rng, n) => { let r; let g = 0; do r = mix(rng, Array.from({ length: n }, (_, i) => i)); while (r.some((x, i) => x === i) && g++ < 200); return r; };

/* ================================================================ G1-736 */
function lorut({ level, v }, rng) {
  const R = X.nth(M.LORU, v); let h = X.sec('Kuunnelkaa loru. Sanokaa se yhdessä ja liikkukaa.', () => textCard(R.l, { t: R.t, fs: 22, sz: 0, read: false }));
  X.readAloud('Liikkeet, yksi joka riville', R.liike); X.readAloud('Riimit lorussa', R.pari.map((p) => p.join(' – ')).join(', '));
  const RP = M.RIIMI, other = (p, k, n) => X.deal(RP.filter((x) => x !== p).flat(), n, v + k, 'o' + p[0]);
  if (level === 1) { const it = step(RP, v, 4, 2, 'r1'), pos = X.positions(rng, 4, 3); X.names(it.flat()); h += X.sec('Sano kuvien nimet. Mikä sana rimmaa ensimmäisen sanan kanssa?', () => it.map((p, i) => rowCard(i, pc(p[0], 60) + D.arrow + ppick(rng, p[1], other(p, i, 2), pos[i], { sz: 56, gap: 20, calc: 'riimi:' + p[0] }), 72, W, 'gap:34px')).join(''), { gap: 6 }); h += X.sec('Mitä lorussa tapahtui? Piirrä.', () => X.draw('', 90), { grow: true }); } else if (level === 2) {
    const five = step(RP, v, 5, 2, 'r2'), r = der(rng, 5); X.names(five.flat()); const w = (W - 32) / 5, bx = (x) => X.card(pc(x, 70), w, 88, 'justify-content:center;');
    h += X.sec('Mitkä sanat rimmaavat? Vedä viiva parista pariin.', () => X.open(five.map((p) => p.join(' – ')).join(', '), X.col(X.row(five.map((p) => bx(p[0])).join(''), 8) + '<div style="height:62px"></div>' + X.row(r.map((k) => bx(five[k][1])).join(''), 8), 0), 'riimiparit'));
    h += X.sec('Taputtakaa lorun rytmi. Väritä ympyrä joka kerrasta.', () => X.cream(rings(5), W, 54, 'justify-content:center;gap:26px;')); X.readAloud('Viimeinen tehtävä', R.piirra); h += X.sec('Kuuntele kysymys. Piirrä vastaus.', () => X.draw('', 90), { grow: true });
  } else {
    const it = step(RP, v, 4, 3, 'r3'), rs = it.map((p, i) => { const o = other(p, i, 1)[0]; return { p, o, l: mix(rng, [p[0], p[1], o]) }; }); X.names(rs.flatMap((x) => x.l));
    h += X.sec('Kaksi sanaa rimmaa. Ympyröi kuva, joka ei sovi joukkoon.', () => X.grid(rs.map((x, i) => X.card(X.row(X.num(i) + X.pick(x.l.map((w) => ({ html: pc(w, 66), text: w })), x.l.indexOf(x.o), { h: 76, minW: 80, pad: 2, gap: 8, cls: 'no-pos', calc: 'eiriimi:' + x.p.join('-') }), 10), H2, 92, 'padding:0 12px;')), 2, 7));
    h += X.sec('Keksi uusi loppu. Piirrä kaksi asiaa, joiden nimet rimmaavat.', () => X.drawRow(['', ''], 116)); h += X.sec('Kirjoita riimisanasi.', () => X.row(X.lines(1, { w: H2, h: 56 }) + X.lines(1, { w: H2, h: 56 }), 10));
  }
  X.note('Loru on kirjoitettu tätä sivua varten. Opetelkaa se ulkoa muutamassa päivässä: sano rivi, ja oppilaat toistavat sen. Sanat rimmaavat, kun niiden loput kuulostavat samalta, esimerkiksi kukka ja sukka.');
  return h;
}

/* ================================================================ G1-002: counting-out rhymes */
const beats = (R) => R.l.join('').split('*').length - 1;
/** a line of the rhyme: a mark under each beat. ring = a circle to colour, dot = a small dot, '' = nothing */
const rivi = (l, mark, fs) => `<div data-dk-box style="display:flex;gap:0;align-items:flex-end">${l.split('*').map((s) => (s ? `<span class="no-t" data-dk-box style="display:inline-flex;flex-direction:column;align-items:flex-start;gap:3px;font-size:${fs}px;line-height:${fs + 5}px;padding-right:${/ $/.test(s) ? 9 : 0}px">${X.esc(s.trim())}${mark === 'ring' ? rinki(19) : mark === 'dot' ? `<span style="display:block;width:8px;height:8px;border-radius:50%;background:${T.coral}"></span>` : ''}</span>` : '')).join('')}</div>`;
const loruKortti = (R, mark, w, fs = 21) => X.cream(X.col(`<span class="no-t" data-dk-box data-no-title="1" style="font-size:19px;line-height:25px;color:${T.teal}">${X.esc(R.t)}</span>` + R.l.map((l) => rivi(l, mark, fs)).join(''), 7), w, 44 + R.l.length * (fs + (mark === 'ring' ? 36 : mark ? 25 : 14)), 'padding:0 16px;', ' data-no-text="1"');
/** children in a ring: the star shows who is number one, the arrow which way to count */
function rinkikuva(names, R, w, hh, sz) {
  const n = names.length, cx = w / 2, cy = hh / 2, rx = w / 2 - sz / 2 - 16, ry = hh / 2 - sz / 2 - 8, at = names.map((_, i) => { const a = -Math.PI / 2 + i * 2 * Math.PI / n; return [cx + rx * Math.cos(a), cy + ry * Math.sin(a)]; }), k = (beats(R) - 1) % n;
  const arc = `<svg width="${w}" height="${hh}" style="position:absolute;left:0;top:0"><path d="M${cx + 10} ${cy - 26} A34 26 0 0 1 ${cx + 30} ${cy + 14}" fill="none" stroke="${T.coral}" stroke-width="3" stroke-linecap="round"/><path d="M${cx + 24} ${cy + 6} L${cx + 29} ${cy + 17} L${cx + 40} ${cy + 9}" fill="none" stroke="${T.coral}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  return X.open(names[k], `<div data-dk-box data-no-rinki="${n}" style="position:relative;width:${w}px;height:${hh}px">${arc}<div style="position:absolute;left:${at[0][0] - sz / 2 - 24}px;top:${at[0][1] - 11}px">${X.shape(3, 22, T.coral)}</div>${at.map(([x, y], i) => `<div style="position:absolute;left:${x - sz / 2}px;top:${y - sz / 2}px">${pc(names[i], sz)}</div>`).join('')}</div>`, `rinki:${beats(R)}:${n}`);
}
const RINKIN = ['kissa', 'koira', 'karhu', 'kettu', 'orava', 'jänis', 'siili', 'hiiri', 'kana', 'lammas', 'sika', 'lehmä', 'hevonen', 'pöllö'];
function entten({ level, v }, rng) {
  let h = ''; const sg = X.page().signs, src = (R) => X.note(`”${R.t}” on perinteinen loru (lähde: ${R.k}).`);
  if (level === 1) {
    const R = X.nth(N.ENTTEN, v), last = R.l[R.l.length - 1], b = last.split('*').length - 1, q = X.place(rng, b, [b - 1, b + 1], (v + 1) % 3); src(R); X.readAloud('Loru', R.l.map((l) => l.replace(/\*/g, '')).join('\n')); X.readAloud('Taputuksia riveillä', R.l.map((l) => l.split('*').length - 1).join(', '));
    h += X.sec('Sanokaa loru ja taputtakaa. Väritä yksi ympyrä joka taputuksella.', () => loruKortti(R, 'ring', W, 24)); h += X.sec('Montako taputusta on viimeisellä rivillä? Ympyröi numero.', () => X.card(X.pick(q.opts.map(String), q.right, { fs: 24, h: 44, minW: 66, gap: 18, calc: 'taput:' + v }), W, 64, 'justify-content:center;'));
    h += X.sec('Lukekaa loru leikissä. Piirrä, mitä leikitte sitten.', () => X.draw('', 120), { grow: true });
  } else if (level === 2) {
    const two = [X.nth(N.OMATLORUT, v), X.nth(X.rot(N.ENTTEN.slice(1), 1), v)], who = X.deal(RINKIN, 12, v, 'rk', 5); src(two[1]); X.readAloud('Lorut', two.map((R) => `${R.t}: ${beats(R)} taputusta`).join(' · ')); X.names(who);
    h += X.sec('Sano loru. Osoita yhtä eläintä joka pisteellä ja aloita tähdestä.', () => X.row(two.map((R) => loruKortti(R, 'dot', H2, 18)).join(''), 10, 'align-items:stretch'));
    h += X.sec('Kehen loru päättyy? Ympyröi eläin kummassakin ringissä.', () => X.row(two.map((R, i) => X.card(rinkikuva(who.slice(i * 6, i * 6 + 6), R, H2 - 24, 340, 66), H2, 358, 'justify-content:center;')).join(''), 10));
    h += X.sec('Lukekaa kolme kierrosta ringissä. Väritä ympyrä kerrasta.', () => X.cream(rings(3), W, 54, 'justify-content:center;gap:30px;'));
  } else {
    const R = X.nth(X.rot(N.ENTTEN.slice(1).concat(N.OMATLORUT.slice(1, 2)), 2), v), who = X.deal(RINKIN, 11, v, 'rk3', 4); if (R.k) src(R); X.readAloud('Taputukset', `${R.l.map((l) => l.replace(/\*/g, '|')).join(' / ')}\nPystyviiva näyttää, missä taputetaan: ${beats(R)} taputusta.`); X.names(who);
    h += X.sec('Sanokaa loru ja taputtakaa. Montako taputusta tulee? Kirjoita.', () => X.row(loruKortti(R, '', W - 130, 21) + X.card(X.ans(beats(R), { w: 64, h: 52, calc: 'taputukset:' + R.t }), 120, 110, 'justify-content:center;'), 10, 'align-items:stretch'));
    h += X.sec('Aloita tähdestä. Kehen loru päättyy? Ympyröi eläin kahdessa ringissä.', () => X.row([X.card(rinkikuva(who.slice(0, 4), R, 250, 214, 62), 274, 232, 'justify-content:center;'), X.card(rinkikuva(who.slice(4), R, W - 308, 214, 56), W - 284, 232, 'justify-content:center;')].join(''), 10));
    h += X.sec('Kysy kotona tai koulussa vanhaa lorua. Kirjoita se. Kuka sen opetti?', () => X.lines(2, { h: 56 }) + X.row(`<div style="width:120px">${X.small('Lorun opetti')}</div>` + X.lines(1, { w: W - 132, h: 54 }), 12), { gap: 4 });
  }
  X.note('Lorun sanoilla ei ole merkitystä, ja joka paikassa se sanotaan vähän eri tavalla. Kysy oppilailta, miten he ovat kuulleet sen, myös muilla kielillä. Laskeminen alkaa siitä, jonka vieressä on tähti, ja jatkuu nuolen suuntaan. Kun kaikki ovat ringissä vuorollaan ensimmäisiä, leikki on reilu.');
  return h;
}

/* ================================================================ G1-003: riddles */
const AMMUU = 'Sana ammuu: lukekaa se ensin yhdessä, siinä on pitkä m.';
function arvoitus({ level, v }, rng) {
  let h = ''; const AR = N.ARVOITUS;
  if (level === 1) {
    const it = X.rot(AR, (v - 1) * 4).slice(0, 4), pos = X.positions(rng, 4, 2); X.readAloud('Lue arvoitukset kahdesti', X.rows(it.map((a) => a.k + ' Mikä minä olen?'))); X.names(it.flatMap((a, i) => [a.v, a.w[(v + i) % 3]]));
    h += X.sec('Kuuntele arvoitus. Mikä se on? Ympyröi kuva.', () => X.grid(it.map((a, i) => X.card(X.row(X.num(i) + ppick(rng, a.v, [a.w[(v + i) % 3]], pos[i], { sz: 98, gap: 18, minW: 128, calc: 'arvoitus:' + a.v }), 12), H2, 122, 'padding:0 14px;')), 2, 8)); h += X.sec('Mikä arvoitus oli paras? Piirrä vastaus.', () => X.draw('', 100), { grow: true }); h += X.sec('Kerro arvoitus jollekin. Väritä ympyrä joka kerrasta.', () => X.cream(rings(4), W, 54, 'justify-content:center;gap:28px;'));
  } else if (level === 2) {
    const it = X.rot(AR, (v - 1) * 6).slice(0, 6), r = der(rng, 6); X.names(r.map((k) => it[k].v)); if (it.some((a) => /ammuu/.test(a.r))) X.note(AMMUU); h += X.sec('Lue arvoitus. Vedä viiva oikeaan kuvaan.', () => X.open(it.map((a, i) => `${X.SIGN[i]} – ${a.v}`).join(', '), X.row(X.col(it.map((a, i) => X.card(X.row(X.shape(i) + X.p(a.r, 300, 19, { lh: 26 }), 12), 368, 82, 'padding:0 12px;')).join(''), 8) + `<div style="width:${W - 368 - 120}px"></div>` + X.col(r.map((k) => X.card(pc(it[k].v, 70), 120, 82, 'justify-content:center;')).join(''), 8), 0), 'arvoitukset'));
    h += X.sec('Piirrä oma arvoituksesi vastaus. Sano kaksi vihjettä parille.', () => X.draw('', 90), { grow: true });
  } else {
    const L = X.rot(N.AVASTAUS, (v - 1) * 3).slice(0, 3).map((w) => AR.find((a) => a.v === w));
    if (L.some((a) => /ammuu/.test(a.r))) X.note(AMMUU); h += X.sec('Lue arvoitus. Kirjoita vastaus: yksi kirjain joka ruutuun.', () => mix(rng, L).map((a, i) => rowCard(i, `<div style="flex:1">${X.p(a.r, 330, 19, { lh: 26 })}</div>` + X.sounds([...a.v], [], { h: 42, w: 42, even: true, calc: 'vastaus:' + a.v }), 78, W, 'justify-content:space-between')).join(''), { gap: 7 });
    const two = [X.nth(N.VANHA, v), X.nth(X.rot(N.VANHA, 2), v)], pos = X.positions(rng, 2, 3); X.readAloud('Vanhat arvoitukset', X.rows(two.map((a) => `${a.a} (${a.v}) ${a.s}`))); X.note(`Vanhat arvoitukset ovat Elias Lönnrotin kirjasta Suomen kansan arwoituksia (1851), numerot ${two.map((a) => a.n).join(' ja ')}. Lue ensin vain arvoitus, ja selitä se, kun kaikki ovat arvanneet.`); X.names(two.flatMap((a) => [a.v, ...a.w]));
    h += X.sec('Kuuntele kaksi vanhaa arvoitusta. Ympyröi vastaus.', () => X.row(two.map((a, i) => X.card(X.row(X.num(i) + ppick(rng, a.v, a.w, pos[i], { sz: 64, gap: 8, minW: 80, calc: 'vanha:' + a.v }), 10), H2, 86, 'padding:0 12px;')).join(''), 10));
    h += X.sec('Valitse esine luokasta. Kirjoita siitä kaksi vihjettä.', () => X.lines(2, { h: 54 }) + box(W, 84, 'Vastaus piilossa: piirrä se tähän ja taita paperi.'), { gap: 5 });
  }
  X.note('Hyvässä arvoituksessa on ainakin kaksi vihjettä, ja kaikki vihjeet sopivat vastaukseen. Jos oppilas keksii toisen vastauksen, tutkikaa vihjeet yhdessä: sopivatko ne kaikki?');
  return h;
}

/* ================================================================ G1-064: a rhyme after a model */
function malli({ level, v }, rng) {
  const L = X.nth(N.MALLI, v), rp = (p) => N.RIIMIPAIKAT.find((s) => s.includes(p)), full = L.l.map((x, i) => `${i ? L.esim[i].toLowerCase() : L.esim[i]} ${x[1]}`).concat(L.loppu); let h = X.sec('Lukekaa malli yhdessä. Mitkä sanat rimmaavat?', () => textCard(full, { t: L.t, fs: 20, sz: 0, read: false }));
  X.readAloud('Malli', full.join('\n')); X.readAloud('Riimit mallissa', L.p.join(' – '));
  const oma = (hh, i, x) => X.row(X.lines(1, { w: 330, h: hh }) + X.t(x[1], 23, { read: false }), 12);
  const pankki = (n) => { const bank = step(N.KUKA.filter((w) => X.TV.osaa(w, 8, ['kolme'])), v, n, 3, 'kuka'); X.names(bank); return X.row(bank.map((w) => X.card(X.col(pc(w, 48) + X.t(w, 18), 3, 'align-items:center'), (W - 8 * (n - 1)) / n, 84, 'justify-content:center;')).join(''), 8); };
  if (level === 1) {
    h += X.sec('Valitse kuvista, ketkä pääsevät sinun loruusi.', () => pankki(6)); h += X.sec('Kirjoita oma loru. Mitä hassumpi, sen parempi!', () => L.l.map((x, i) => oma(56, i, x)).join('') + X.t(L.loppu, 23, { read: false }), { gap: 5 }); h += X.sec('Piirrä kuva loruusi.', () => X.draw('', 84), { grow: true });
  } else if (level === 2) {
    const sets = step(N.RIIMIPAIKAT.filter((s) => s !== rp(L.p[0])), v, 4, 2, 'rp'), pos = X.positions(rng, 4, 3), rs = sets.map((s, i) => { const oth = N.RIIMIPAIKAT.filter((q) => q !== s && q[0].slice(-3) !== s[0].slice(-3) || (q !== s && q[0].slice(-4, -3) !== s[0].slice(-4, -3))), ow = oth.map((q) => q[(v + i) % q.length]), w = X.deal(ow, 2, v + i, 'rw'), pit = ow.find((x) => x.length >= s[1].length && !w.includes(x)); if (i % 2 === 0 && pit && w.every((x) => x.length < s[1].length)) w[0] = pit; return { a: s[0], b: s[1], w }; });
    X.readAloud('Lue sanat', X.rows(rs.map((r, i) => { const o = r.w.slice(); o.splice(pos[i], 0, r.b); return `${r.a}: ${o.join(', ')}`; }))); h += X.sec('Kuuntele sanat. Mikä rimmaa ensimmäisen kanssa? Ympyröi.', () => X.grid(rs.map((r, i) => { const o = r.w.slice(); o.splice(pos[i], 0, r.b); return X.card(X.col(X.row(X.num(i) + X.t(r.a, 21, { read: false, style: `color:${T.teal}` }), 10) + X.pick(o, pos[i], { read: false, fs: 18, h: 34, minW: 84, pad: 7, gap: 7, calc: 'paikkariimi:' + r.a }), 6), H2, 84, 'padding:0 12px;'); }), 2, 7));
    h += X.sec('Kirjoita oma loru mallin mukaan. Jäljennä myös loppu.', () => L.l.map((x, i) => oma(58, i, x)).join('') + X.lines(1, { h: 58 }), { gap: 4 });
  } else {
    const it = step(N.RIIMIPAIKAT, v, 4, 3, 'rp3'), all = N.RIIMIPAIKAT, rs = it.map((s) => { const same = all.filter((q) => q !== s && q[0].slice(-3) === s[0].slice(-3) && q[0].slice(-4, -3) !== s[0].slice(-4, -3)); const o = (same.length ? same : all.filter((q) => q !== s))[(v) % (same.length || all.length - 1)][0]; return { o, l: mix(rng, [s[0], s[1], o]) }; });
    X.readAloud('Lue sanat', X.rows(rs.map((r) => r.l.join(', ')))); h += X.sec('Kaksi sanaa rimmaa. Ympyröi se, joka ei sovi joukkoon.', () => X.grid(rs.map((r, i) => X.card(X.row(X.num(i) + X.pick(r.l, r.l.indexOf(r.o), { read: false, fs: 18, h: 36, minW: 80, pad: 7, gap: 7, calc: 'eririimi:' + r.o }), 8), H2, 56, 'padding:0 10px;')), 2, 7));
    h += X.sec('Valitse riimit yltä. Kirjoita oma loru ja anna sille nimi.', () => X.row(`<div style="width:50px">${X.small('Nimi')}</div>` + X.lines(1, { w: W - 62, h: 56 }), 12) + X.lines(4, { h: 56 }), { gap: 4 });
  }
  X.note('Loru on hyvä, vaikka se on hassu: kissa saa asua kuussa. Paikat ovat mallissa valmiina, joten oppilaan ei tarvitse taivuttaa sanoja. Myös piirretty sana käy. Lukekaa valmiit lorut ääneen.');
  return h;
}

/* ================================================================ G1-692: a poem by heart */
const TAVAT = [['luen', 'auki'], ['peitän', 'kiinni'], ['muistan', 'kuka'], ['esitän', null]];
function ulkoa({ level, v }, rng) {
  const R = X.nth(M.RUNO, v); let h = X.sec(level === 3 ? 'Lukekaa runo yhdessä. Peitä se sitten kädellä.' : 'Kuunnelkaa runo ja sanokaa se yhdessä rivi kerrallaan.', () => (level === 3 ? textCard(R.l, { t: R.t, fs: 21, sz: 0, read: false }) : textCard(R.l, { t: R.t, fs: level === 1 ? 23 : 20, sz: 0, read: false })));
  X.readAloud(R.t, R.l.join('\n')); const harj = (n) => X.sec('Lue, peitä, muista ja esitä. Väritä ympyrä, kun olet harjoitellut.', () => X.row(TAVAT.map(([s, k]) => X.cream(X.col(X.row((k ? Z.TEGN[k] : Z.signSvg('spille teater', 38)) + X.small(s), 8) + X.row(rings(n, 26), 8), 6, 'align-items:center'), (W - 24) / 4, 92, 'justify-content:center;')).join(''), 8));
  if (level === 1) {
    const no = (R.ei || []).concat(X.deal(['kissa', 'auto', 'talo', 'omena', 'vene', 'pallo', 'avain'], 6, v, 'eik')).slice(0, 6 - R.k.length), l = X.unpat(rng, R.k.concat(no), (w) => R.k.includes(w)); X.names(l); h += X.sec('Mitä runossa on? Ympyröi kuvat.', () => X.multi(l.map((w) => ({ html: pc(w, 74), text: w, right: R.k.includes(w) })), { h: 88, minW: 98, pad: 2, wrap: false, calc: 'runossa:' + R.t, style: `width:${W}px` }));
    h += harj(3); h += X.sec('Piirrä kuva, joka auttaa sinua muistamaan runon.', () => X.draw('', 160), { grow: true });
  } else if (level === 2) {
    const last = R.l.map((s) => s.replace(/[,.!]+$/, '').split(' ').pop()), it = [0, 1, 2, 3], pos = X.positions(rng, 4, 3), rs = it.map((i) => ({ r: last[i], w: X.deal(last.filter((x, j) => j !== i), 2, v + i, 'lw'), a: R.l[i].replace(/[,.!]+$/, '').split(' ').slice(0, -1).join(' ') + ' …' }));
    X.readAloud('Lue rivin alku ja kolme sanaa', X.rows(rs.map((q, i) => { const o = X.place(rng, q.r, q.w, pos[i]).opts; q.o = o; return `${q.a} ${o.join(', ')}`; }))); h += X.sec('Peittäkää runo. Mikä on rivin viimeinen sana? Ympyröi.', () => rs.map((q, i) => rowCard(i, `<div style="width:270px">${X.t(q.a, 18, { read: false })}</div>` + X.pick(q.o, q.o.indexOf(q.r), { read: false, fs: 18, h: 34, minW: 88, pad: 9, gap: 8, calc: 'riviloppu:' + q.a }), 46)).join(''), { gap: 6 });
    h += harj(3); h += X.sec('Piirrä joka rivistä pieni kuva muistin avuksi.', () => X.row([1, 2, 3, 4].map((n) => box((W - 24) / 4, 96, String(n))).join(''), 8));
  } else {
    const r = (() => { let q; let g = 0; do q = mix(rng, [0, 1, 2, 3]); while ((q.filter((x, i) => x === i).length > 1 || q.every((x, i) => x === 3 - i)) && g++ < 99); return q; })(); X.readAloud('Rivit sekaisin', X.rows(r.map((k) => R.l[k])));
    h += X.sec('Pidä runo peitossa. Missä järjestyksessä rivit ovat? Kirjoita 1–4.', () => r.map((k, i) => rowCard(i, `<div style="flex:1">${X.t(R.l[k].replace(/[,.!]+$/, ''), 19, { read: false })}</div>` + X.ans(k + 1, { w: 46, h: 38, calc: 'rivi:' + R.l[k] }), 50)).join(''), { gap: 6 });
    h += X.sec('Kirjoita yksi rivi muistista.', () => X.lines(1, { h: 60 })); const AN = ['kuiskaten', 'hitaasti', 'iloisesti', 'kovalla äänellä', 'eläimen äänellä', 'liikkeiden kanssa']; X.readAloud('Ruutujen sanat', X.rot(AN, v).join(', ')); h += X.sec('Miten haluat esittää runon? Väritä yksi tai kaksi ympyrää.', () => X.grid(X.rot(AN, v).map((s) => X.cream(X.row(rinki(28) + X.small(s), 10), third, 46, 'padding:0 14px;')), 3, 7));
  }
  X.note('Runo on kirjoitettu tätä sivua varten. Harjoitelkaa muutama minuutti päivässä viikon ajan. Runon saa esittää koko luokalle, parille tai yksin opettajalle, ja kaveri saa kuiskata, jos sana unohtuu.');
  return h;
}

/* ================================================================ G1-966 */
function polku({ level, v }, rng) {
  const K = Object.keys(MED), PO = M.POLKU; let h = X.row(K.map((k) => X.cream(X.row(MED[k].html(36) + X.small(MED[k].n), 10), (W - 24) / 4, 56, 'justify-content:center;')).join(''), 8); const m1 = (k, s = 36) => ({ html: MED[k].html(s), text: MED[k].n });
  const gaate = (n, m) => { const c = (v - 1) % 5, BIT = ['0000', '1111', '0101', '1010', '0011'][c], KAKSI = [[0, 1], [2, 3], [0, 2], [1, 3], [1, 2]][c], jar = [[3, 1, 0, 2], [0, 2, 3, 1], [2, 3, 1, 0], [1, 0, 2, 3], [3, 0, 2, 1]][c], per = K.map((k, i) => { const p = PO.filter((x) => x[1] === k), b = +BIT[level === 3 ? 3 - i : i]; return n > 4 && KAKSI.includes(i) ? p : [p[b]]; }), it = n > 4 ? X.unpat(rng, per.flat(), (x) => x[1] === 'elokuva') : jar.map((i) => per[i][0]), pos = X.positions(rng, n, m); if (level < 3) X.readAloud('Lue arvoitukset', X.rows(it.map((x) => x[0])));
    const q = (x, i) => (m === 4 ? { opts: K, right: K.indexOf(x[1]) } : X.place(rng, x[1], X.deal(K.filter((k) => k !== x[1]), m - 1, v + i, 'w' + x[0]), pos[i])), pk = (x, i) => { const r = q(x, i); return X.pick(r.opts.map((k) => m1(k)), r.right, { h: 48, minW: 58, pad: 4, gap: 8, calc: 'polku:' + x[0] }); };
    return X.sec(level < 3 ? 'Kuuntele arvoitus. Mikä se on? Ympyröi merkki.' : 'Lue arvoitus. Mikä se on? Ympyröi merkki.', () => (level < 3 ? X.grid(it.map((x, i) => X.card(X.row(X.num(i) + pk(x, i), 14), H2, 64, 'padding:0 12px;')), 2, 7) : it.map((x, i) => rowCard(i, X.p(x[0], 350, 17, { lh: 23 }) + pk(x, i), 58, W, 'justify-content:space-between')).join('')), { gap: 6 }); };
  if (level === 1) { h += gaate(4, 3); h += X.sec('Luetko, kuunteletko vai katsotko mieluiten? Piirrä itsesi.', () => X.draw('', 180), { grow: true }); h += X.sec('Minkä tarinan muistat hyvin? Piirrä.', () => X.draw('', 160), { grow: true }); } else if (level === 2) { h += gaate(6, 4); h += X.sec('Oma lukupolkuni: piirrä kolme tarinaa, jotka muistat.', () => X.drawRow(['kun olin pieni', 'eskarissa tai kotona', 'nyt koulussa'], 210)); h += X.sec('Miten luit, kuulit tai näit ne? Väritä ympyrät.', () => X.row(K.map((k) => X.card(X.row(MED[k].html(34) + rinki(34), 14), (W - 24) / 4, 54, 'justify-content:center;')).join(''), 8)); } else {
    h += X.sec('Kysy kuudelta: mistä pidät eniten? Piirrä viiva joka vastauksesta.', () => K.map((k) => X.card(X.row(MED[k].html(36) + `<div style="width:120px">${X.small(MED[k].n)}</div><div data-dk-box data-lc-open="1" style="flex:1;height:32px;border:2px dashed ${T.grid};border-radius:8px;box-sizing:border-box"></div>`, 12, 'width:100%'), W, 44, 'padding:0 14px;')).join(''), { gap: 5 });
    h += gaate(4, 4); h += X.sec(X.nth(['Minkä tarinan muistat ja miksi? Kirjoita.', 'Mitä haluat lukea tai kuunnella seuraavaksi? Miksi?', 'Kirjoita tarina, joka nauratti sinua. Mikä siinä oli hauskaa?', 'Kirjoita paikka, jossa on hyvä lukea. Miksi siellä on hyvä?', 'Mitä sinun luokassasi on luettu ääneen? Mitä muistat siitä?'], v), () => X.lines(2, { h: 52 }), { gap: 4 });
  }
  X.note('Myös äänikirjan kuunteleminen ja elokuvan katsominen kuuluvat lukupolkuun. Kaikki lukupolut ovat yhtä hyviä, kaikilla kielillä. Oppilas, jolle ei ole luettu kotona, voi piirtää tarinan, jonka hän on kuullut koulussa.');
  return h;
}

/* ================================================================ G1-680 (SENSITIVE) */
function kielet({ level, v }, rng) {
  let h = ''; const keho = (bh) => svgBox(A.bodyOutline(Math.round(bh * 0.68), bh), Math.round(bh * 0.68), bh, ' data-lc-open="1" data-no-portrett="1"');
  const varit = (n, lw, lh) => X.col(Array.from({ length: n }, () => X.row(`<span data-dk-box data-lc-open="1" style="display:block;width:${lh - 8}px;height:${lh - 8}px;border:2px solid ${T.ink};border-radius:8px;box-sizing:border-box;background:#FFFFFF"></span>` + X.lines(1, { w: lw, h: lh }), 12)).join(''), 16);
  const hei = (n) => X.sec('Kuuntele ja toista tervehdys. Väritä ne, jotka tunsit jo.', () => { const l = X.nth(M.HEIT, v).map((w) => M.HEI.find((g) => g[0] === w)); X.readAloud('Tervehdykset', l.map((g) => `${g[0]}: ${g[1]}`).join(' · ')); X.note(`Näin ne sanotaan: ${l.filter((g) => M.AANI[g[0]]).map((g) => `${g[0]} = ${M.AANI[g[0]]}`).join('; ')}. Pyydä mieluummin mallia oppilaalta tai huoltajalta, joka osaa kielen, jos hän haluaa. Suomessa puhutaan myös kolmea saamen kieltä. Kuunnelkaa saamenkielinen tervehdys saamelaisen puhujan sanomana, esimerkiksi Yle Areenasta.`); return X.grid(l.map((g) => X.cream(X.t(g[0], 22, { read: false }), (W - 24) / 4, 48, 'justify-content:center;')), 4, 8); });
  const montako = (n) => { const l = step(M.KIELET, v + (n > 2 ? 2 : 0), n, 1, 'ki'); X.readAloud('Lue ääneen. Montako kieltä lapsi käyttää?', X.rows(l.map((k) => k[1]))); return X.sec('Kuuntele. Piirrä viiva joka kielestä. Montako niitä on? Kirjoita.', () => X.row(l.map((k, i) => X.card(X.row(X.num(i) + X.col(X.t(k[0], 20, { read: false }) + `<div data-dk-box data-lc-open="1" style="width:${n > 2 ? 86 : 180}px;height:44px;border:2px dashed ${T.grid};border-radius:8px;box-sizing:border-box"></div>`, 6) + X.ans(k[2], { keyText: `${k[2]} (${k[3]})`, calc: 'kielet:' + k[0] }), 12), (W - 10 * (n - 1)) / n, 104, 'padding:0 12px;justify-content:space-between;')).join(''), 10)); };
  if (level === 1) { h += hei(8); h += X.sec('Valitse joka kielelle väri. Väritä keho.', () => X.row(keho(340) + X.col(varit(3, 280, 50) + X.small('Aikuinen voi kirjoittaa kielen nimen.', 320), 18), 30)); h += X.sec('Kenen kanssa puhut? Piirrä.', () => X.draw('', 90), { grow: true }); } else if (level === 2) { h += hei(8); h += montako(2); h += X.sec('Valitse joka kielelle väri. Missä kohdassa kehoa kieli asuu? Väritä.', () => X.row(keho(340) + varit(4, 320, 46), 30)); } else {
    h += montako(3); h += X.sec('Väritä kielesi kehoon. Kirjoita värin viereen kielen nimi.', () => X.row(keho(300) + varit(4, 340, 46), 30)); h += X.sec('Mitä kieltä haluaisit oppia? Kenen kanssa puhuisit sitä? Kirjoita.', () => X.lines(2, { h: 54 }), { gap: 4 });
  }
  X.note('Kaikki kielet lasketaan: suomi, ruotsi, saamen kielet, viittomakielet, kotimurre ja kaikki muut. Yksi kieli on yhtä arvokas kuin monta. Oppilas päättää itse, mitä hän näyttää, eikä kenenkään tarvitse kertoa kodistaan tai puhua kieltään muiden kuullen.');
  return h;
}

const LISA = ['kolme'];
const PAGES = {
  'G1-736': { fn: lorut, mode: 'lorut', short: 'loruja ja riimejä', stage: 8, lisa: LISA, aim: 'Oppilas oppii lorun ulkoa ja kuulee, mitkä sanat rimmaavat.', hint: 'Sanokaa loru kuiskaten, karhun äänellä ja hiiren äänellä.' },
  'G1-002': { fn: entten, mode: 'entten', short: 'entten tentten, lorut leikissä', stage: 8, lisa: LISA, aim: 'Oppilas lukee ringissä leikkiloruja, taputtaa rytmin ja osoittaa yhtä leikkijää joka taputuksella.', hint: 'Harjoitelkaa ensin oikeassa ringissä: osoittaja liikkuu yhden leikkijän joka taputuksella, ei nopeammin.' },
  'G1-003': { fn: arvoitus, known: 'ammuu', mode: 'arvoitus', short: 'arvoituksia', stage: 8, lisa: LISA, aim: 'Oppilas ratkaisee arvoituksen käyttämällä kaikkia vihjeitä ja keksii oman arvoituksen.', hint: 'Lue ensin vain yksi vihje: mikä kaikki se voisi olla? Lue sitten toinen: mitkä vastaukset jäävät?' },
  'G1-064': { fn: malli, mode: 'malli', short: 'oma loru mallin mukaan', stage: 8, lisa: LISA, aim: 'Oppilas kirjoittaa oman lorun mallin mukaan ja käyttää sanoja, jotka rimmaavat.', hint: 'Tehkää ensin yksi hassu loru yhdessä taululle.' },
  'G1-692': { fn: ulkoa, mode: 'ulkoa', short: 'opettelen runon ulkoa', stage: 8, lisa: LISA, aim: 'Oppilas opettelee lyhyen runon ulkoa rivi kerrallaan ja esittää sen haluamallaan tavalla.', hint: 'Lisää joka päivä yksi rivi ja sanokaa aina alusta asti.' },
  'G1-966': { fn: polku, mode: 'polku', short: 'minun lukupolkuni', stage: 16, aim: 'Oppilas kertoo, miten hän on lukenut, kuunnellut ja katsonut tarinoita: kuvakirjoja, äänikirjoja, elokuvia ja sarjakuvia.', hint: 'Ota esille kuvakirja ja sarjakuva, ja kuunnelkaa minuutti äänikirjaa, ennen kuin aloitatte.' },
  'G1-680': { fn: kielet, mode: 'kielet', short: 'minun kieleni', stage: 16, sensitive: true, aim: 'Oppilas huomaa, mitä kieliä hän kohtaa, ja näyttää ne kielimuotokuvassa.', hint: 'Tee ensin oma kielimuotokuvasi ja kerro väreistä, jotka valitsit.' },
};
module.exports = { PAGES, build: D.builder(PAGES) };
