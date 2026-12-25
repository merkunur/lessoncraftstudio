/** _fi-lit-3a-sivut-a.js: Finnish 3. luokka, books and stories (unit 1, kirjan lukeminen). Batch fi-lit-3a. */
'use strict';
const D = require('./_fi-lit-3a-osat.js'); const { kier } = D;
const { X, W, T, esc, H2, third, pc, K, C, tekstNr, avsnitt, regel, spm, rad, gruppe, koble, apen, tabell, par, plan, start, linje, over } = D;
const TA = require('../../../data/literacy/fi-lit-3a-tarinat.js'), B = require('../../../data/literacy/fi-lit-3a-lukeminen.js');
const nth = X.nth, sec = X.sec, note = X.note;
const PAGES = {};
const tarina = (f, o = {}) => avsnitt(f.av, { t: f.t, p: f.p, sz: 70, fs: 16.5, ...o });
const LAUSE = (s) => s[0].toUpperCase() + s.slice(1);

/* ---------------------------------------------------------------- books */
/** one book of each kind; copy 5 mixes them anew */
const neljä = (level, v) => [0, 1, 2, 3].map((k) => B.KIRJA.filter((b) => b[2] === k)[(v - 1 + (level - 1) * 2 + (level === 3 ? k : 0)) % 5]);
const takakansi = (b, merkki, w = W) => K(X.row(merkki + X.col(X.t(b[0], 18, { style: `color:${T.teal}` }) + X.p(b[1], w - 74, 16, { lh: 21 }), 1), 10, 'align-items:flex-start'), w, 60);
PAGES['G3-676'] = { mode: 'kirjanvalinta', short: 'Valitse kirja, josta pidät', aim: 'Oppilas päättelee kirjan nimestä ja takakannesta, millainen kirja on ja kenelle se sopii.', hint: 'Paperin kirjoja ei ole olemassa. Tehkää sama kirjastossa oikeilla kirjoilla: nimi, takakansi ja viisi riviä koelukua.',
  fn: ({ level, v }, rng) => { let h = '';
    if (level === 1) { const L = rng.shuffle(neljä(1, v));
      h += sec('Lue kirjojen takakannet.', () => L.map((b, i) => takakansi(b, D.nrBox('ABCD'[i]))).join(''));
      h += sec('Mikä kirja on mitäkin lajia? Kirjoita kirjain.', () => X.grid(D.sekoitus(rng, 4).map((i) => L[i][2]).map((k) => K(X.row(X.t(B.LAJI[k], 18) + X.ans('ABCD'[L.findIndex((b) => b[2] === k)], { w: 44, h: 36, calc: `laji:${B.LAJI[k]}` }), 8, 'width:100%;justify-content:space-between'), H2, 46)), 2, 6));
      h += sec('Minkä kirjan lainaisit? Kirjoita, miksi.', () => start('Lainaisin kirjan') + start('koska', 1)); }
    else if (level === 2) { const L = rng.shuffle(neljä(2, v)), nm = X.rot(['Iida', 'Onni', 'Amal', 'Veikko', 'Sofia', 'Elias', 'Kerttu'], v * 2), q = rng.shuffle(L.slice()).slice(0, 3);
      h += sec('Lue kirjojen takakannet.', () => L.map((b, i) => takakansi(b, D.nrBox('ABCD'[i]))).join(''));
      h += sec('Mikä kirja sopii lapselle? Kirjoita kirjain. Yksi kirja jää yli.', () => q.map((b, i) => K(X.row(X.num(i) + X.p(`${nm[i]}: ”${b[3]}”`, W - 120, 17, { lh: 22 }) + X.ans('ABCD'[L.indexOf(b)], { w: 42, h: 34, calc: 'toive:' + b[0] }), 10, 'width:100%;justify-content:space-between'), W, 42)).join(''));
      h += sec('Minkä kirjan valitsisit itsellesi? Kirjoita kaksi syytä.', () => X.lines(2)); }
    else { const L = rng.shuffle(neljä(3, v)).slice(0, 3);
      h += sec('Lue kirjojen takakannet.', () => L.map((b, i) => takakansi(b, D.nrBox('ABC'[i]))).join(''));
      h += sec('Millainen lukija pitäisi kirjasta? Mistä sanoista päättelit sen?', () => L.map((b, i) => X.row(D.nrBox('ABC'[i]) + apen(`Kirja on ${B.LAJI[b[2]]}. Se sopii esimerkiksi lukijalle, joka sanoo: ”${b[3]}” Oppilas mainitsee takakannesta sanoja, jotka paljastavat sen.`, X.lines(1, { w: W - 34 }), 'lukija'), 8)).join(''), { gap: 4 });
      h += sec('Koelue oikeaa kirjaa viisi riviä. Väritä ympyrä ja kirjoita, miksi.', () => linje('Kirjan nimi:', { lw: 100 }) + X.row(['liian helppo', 'sopiva', 'liian vaikea'].map((s) => C(X.row(D.ring(24) + X.t(s, 17), 9), third, 40, 'justify-content:center;')).join(''), 8) + X.lines(1)); }
    note('Viiden sormen sääntö: oppilas lukee yhden sivun ja nostaa sormen jokaisen vaikean sanan kohdalla. Viisi sormea kertoo, että kirja on yksin luettavaksi raskas. Sen saa silti valita ja lukea yhdessä jonkun kanssa. Selkokirja ja äänikirja ovat yhtä oikeita kirjoja kuin muutkin.'); return h; } };

const etiketti = (r, w = 112) => C(X.t(r[0], 18), w, 34, 'justify-content:center;padding:0 4px;');
const hyllyt = () => X.grid(B.HYLLY.map((s, i) => C(X.row(D.nrBox(i + 1) + X.p(s, H2 - 62, 16, { lh: 20 }), 8), H2, 34, 'padding:3px 10px;')), 2, 5);
PAGES['G3-269'] = { mode: 'kirjasto', short: 'Löydä kirja kirjaston hyllystä', aim: 'Oppilas löytää kirjan sen selässä olevan tarran avulla: kertomuksen tekijän sukunimellä ja tietokirjan luokan numerolla.', hint: 'Käykää sen jälkeen kirjastossa. Jokainen etsii yhden kertomuksen ja yhden tietokirjan.',
  fn: ({ level, v }, rng) => { let h = ''; const S = B.SELKA, luku = (r) => /\d/.test(r[0]), tk = X.rot(S.filter(luku), (v - 1) * 3 + level * 4), ke = X.rot(S.filter((r) => !luku(r)), (v - 1) * 3 + level * 4);
    const säännöt = 'Kertomukset ovat hyllyssä *tekijän sukunimen* mukaan. Tietokirjoilla on *numero*.';
    if (level === 1) { h += sec('Tutki hyllyjä.', () => regel(säännöt) + hyllyt());
      const k = [ke[0], ke.find((r) => r[2] !== ke[0][2]), ke.find((r, i) => i > 0 && r !== ke.find((q) => q[2] !== ke[0][2]))], t = []; for (const r of tk) if (t.length < 3 && !t.some((q) => q[2] === r[2])) t.push(r);
      h += sec('Katso kirjan tarraa. Missä hyllyssä kirja on? Ympyröi numero.', () => D.unpat(rng, k.concat(t), luku).map((x, i) => K(X.row(X.num(i) + X.row(etiketti(x) + X.p(x[1], 196, 17, { lh: 20 }), 10) + X.pick(['1', '2', '3', '4', '5', '6', '7', '8'], x[2], { fs: 16, h: 32, minW: 30, pad: 4, gap: 4, calc: 'hylly:' + x[0] }), 8, 'width:100%;justify-content:space-between'), W, 44, 'padding:3px 12px;')).join(''));
      h += sec('Mistä sinä haluat lukea? Kirjoita aihe ja hylly.', () => X.row(linje('Aihe:', { lw: 50, w: H2 }) + linje('Hylly:', { lw: 56, w: H2 }), 10)); }
    else if (level === 2) { h += sec('Tutki hyllyjä.', () => regel(säännöt) + hyllyt());
      const eka = (a) => a.slice().sort((x, y) => (luku([x]) ? Number(x) - Number(y) : x.localeCompare(y, 'fi')))[0];
      h += sec('Mikä tarroista on hyllyssä ensimmäisenä? Ympyröi.', () => { const it = kier(B.JONO3, v, 4).slice(0, 4), pos = D.positions(rng, 4, 3); return X.grid(it.map((a, i) => { const r = eka(a); return K(X.row(X.num(i) + D.wpick(rng, r, a.filter((x) => x !== r), pos[i], { fs: 17, h: 34, minW: 62, pad: 7, gap: 6, calc: 'eka:' + a.join('/') }), 8), H2, 46); }), 2, 6); });
      const L = kier(B.TOIVE, v, 4), q = []; for (const x of L) if (q.length < 4 && !q.some((y) => y[1] === x[1])) q.push(x);
      h += sec('Mihin hyllyyn neuvot lapsen? Kirjoita hyllyn numero.', () => q.map((x, i) => K(X.row(X.num(i) + X.p(`”${x[0]}”`, W - 130, 18, { lh: 23 }) + X.ans(x[1] + 1, { w: 44, h: 34, calc: 'neuvo:' + x[0] }), 10, 'width:100%;justify-content:space-between'), W, 42, 'padding:3px 12px;')).join(''));
      h += sec('Etsi kirjastosta yksi tietokirja. Kirjoita tarran numero ja nimi.', () => X.row(linje('Numero:', { lw: 72, w: 230 }) + linje('Nimi:', { lw: 50, w: W - 240 }), 10)); }
    else { h += sec('Tutki hyllyjä.', hyllyt);
      h += sec('Järjestä kirjat hyllyyn. Kirjoita numerot 1–5.', () => { const N = [['58.21', '58.11', '58.14', '58.12', '58.1'], ['79.31', '79.12', '78.65', '79.8', '78.61']], rivi = (a, k) => { const m = rng.shuffle(a.slice()), so = a.slice().sort((x, y) => (luku([x]) ? Number(x) - Number(y) : x.localeCompare(y, 'fi'))), w = (W - 40) / 5; if (m.join() === so.join()) m.reverse(); return X.row(m.map((s) => X.col(`<div data-dk-box style="width:${w}px;box-sizing:border-box;border:2px solid ${T.ink};border-radius:4px;background:#fff;text-align:center;padding:7px 0">${X.t(s, 18)}</div>` + X.ans(so.indexOf(s) + 1, { w: 42, h: 34, calc: `jono:${s}:${k}` }), 4, 'align-items:center')).join(''), 10); }; void N; return rivi(nth(B.JONO, v), 'a') + rivi(nth([['58.21', '58.11', '58.14', '58.12', '52.2'], ['79.31', '79.12', '78.65', '79.8', '78.61'], ['67.451', '68.2', '58.12', '52.2', '92'], ['92', '79.8', '78.65', '68.2', '58.14'], ['79.12', '52.2', '78.61', '58.21', '67.451']], v), 'b'); }, { gap: 8 });
      const a = nth(B.AIHE, v), r = S.find((x) => x[0] === a[1]);
      h += sec(`Haluat löytää tietokirjan ${a[0]}. Kerro vaihe vaiheelta, mitä teet.`, () => apen('Esimerkiksi: Haen aihetta kirjaston tietokannasta. Kirjoitan muistiin tarran numeron. Etsin oikean hyllyn ja luen kirjojen selkiä, kunnes numero on sama. Voin kysyä myös kirjastonhoitajalta.', X.lines(3), 'haku') + X.row(X.p('Mihin hyllyyn menet?', W - 70, 18, { lh: 24 }) + X.ans(r[2] + 1, { w: 46, h: 36, calc: 'aihe:' + a[0] }), 10));
      h += sec('Miksi samaa asiaa käsittelevät kirjat ovat vierekkäin?', () => apen('Esimerkiksi: Silloin kirjan löytää helposti, ja vierestä löytyy muitakin kirjoja samasta aiheesta.', X.lines(1), 'miksi')); }
    note('Paperin numerot ovat Yleisten kirjastojen luokituksesta (YKL): 52 tähtitiede, 58 eläintiede, 78 musiikki, 79 urheilu ja pelit. Oikeassa kirjastossa hyllyjä on enemmän, ja joissakin kirjastoissa on toinen luokitus. Aakkosten viimeiset kirjaimet ovat Å, Ä, Ö.'); return h; } };

/* ---------------------------------------------------------------- reading aloud */
PAGES['G3-737'] = { mode: 'lukusujuvuus', short: 'Lue sujuvasti ja eläytyen', aim: 'Oppilas lukee lyhyen tekstin ääneen niin, että tauot ja ääni sopivat siihen, mitä tekstissä tapahtuu.', hint: 'Lue teksti ensin itse ääneen. Sen jälkeen parit lukevat sen toisilleen kolme kertaa.',
  fn: ({ level, v }, rng) => { let h = ''; const s = tekstNr(B.LUKU, level, v, [0, 3, 6]), st = (x) => x.replace(/ ?\|\|/g, '§').replace(/ ?\|/g, '¤').replace(/  +/g, ' '), puhdas = (x) => x.replace(/ ?\|\|?/g, ''), html = (x) => esc(st(x)).replace(/§/g, `<span style="color:${T.coral};font-weight:900"> ||</span>`).replace(/¤/g, `<span style="color:${T.coral};font-weight:900"> |</span>`), m = level === 1 ? s.l.length : level === 2 ? 3 : 0;
    h += sec(level === 1 ? 'Lue ääneen. Merkki | on lyhyt tauko ja || pitkä tauko.' : level === 2 ? 'Lue ääneen. Merkitse loput tauot itse: lyhyt | ja pitkä ||.' : 'Merkitse tekstiin lyhyet tauot | ja pitkät tauot ||. Lue sitten ääneen.', () => C(X.col(X.row(over(s.t) + pc(s.p, 42), 12, 'width:100%;justify-content:space-between') + s.l.map((x, i) => X.p(puhdas(x), W - 32, [16, 16.5, 17][level - 1], { lh: D.lh([16, 16.5, 17][level - 1], level === 3 ? 1.56 : 1.44), ...(i < m ? { html: html(x) } : {}) })).join(''), 1), W, 150, 'padding:4px 16px 8px;', ' data-no-text="1"'));
    if (level < 3) h += sec('Kuka sanoo näin? Ympyröi.', () => rad(rng, s.rep.slice(0, 2).map((r) => [r[0], r[1], r[2]]), { calc: 'kuka', fs: 16, h: 40, qs: 17 }));
    if (level === 1) h += sec('Millä äänellä luet sen? Ympyröi.', () => rad(rng, s.savy.slice(0, 1).map((r) => [r[0], r[1], r[2]]), { calc: 'sävy', fs: 15, h: 40, qs: 17 }));
    else if (level === 2) h += sec('Millä äänellä luet sen? Kirjoita.', () => D.skrivrad(s.savy.slice(1).map((r) => [r[0], `esimerkiksi ${r[1]}`]), { calc: 'sävyvapaa', lw: 250, qs: 17 }));
    else { h += sec('Valitse kaksi vuorosanaa. Miten luet ne, ja mistä tiedät sen?', () => apen(`Esimerkiksi: ${s.savy.map((r) => `${r[0]} luetaan ${r[1]}`).join('; ')}. Oppilas perustelee äänen tekstin tapahtumilla.`, X.lines(3), 'valinta')); }
    h += sec('Lue parille kolme kertaa. Väritä ympyrä jokaisen kerran jälkeen.', () => D.runder(['Luin sanat oikein.', 'Pidin tauot.', 'Elävöitin ääntäni.']));
    note('Tauot ovat ehdotuksia. Muutkin tauot käyvät, kun ajatus pysyy koossa. Sujuva lukeminen ei tarkoita nopeaa lukemista: vauhti on sopiva, kun kuulija pysyy mukana.'); return h; } };

/* ---------------------------------------------------------------- in the text or between the lines */
PAGES['G3-738'] = { mode: 'rivienvali', short: 'Vastaus tekstistä tai rivien välistä', aim: 'Oppilas vastaa kertomusta koskeviin kysymyksiin ja näyttää tekstistä kohdan, johon vastaus perustuu.', hint: 'Näytä ero ensin taululla: ”Satoi” lukee tekstissä. ”Hän ravisti sateenvarjoaan” antaa lukijan päätellä saman.',
  fn: ({ level, v }, rng) => { let h = ''; const f = tekstNr(TA, level, v, [0, 5, 2]);
    h += sec('Lue kertomus.', () => tarina(f, { sz: level === 1 ? 62 : 70 }));
    if (level === 1) { h += sec('Vastaus lukee tekstissä. Ympyröi se ja alleviivaa se tekstistä.', () => rad(rng, f.lin.map((q) => [q[0], q[1], q.slice(2)]), { calc: 'teksti', fs: 16, qs: 17, h: 40 }));
      h += sec('Vastaus on rivien välissä. Mitä päättelet? Ympyröi.', () => spm(rng, f.mel.slice(0, 2).map((q) => [q[0], q[1], q.slice(2, 4)]), { calc: 'välissä' })); }
    else if (level === 2) h += sec('Vastaa kysymyksiin. Ympyröi, mistä löysit vastauksen.', () => D.unpat(rng, f.lin.map((q) => [q[0], q[1], 0]).concat(f.mel.slice(0, 2).map((q) => [q[0], q[1], 1])), (x) => x[2], { kuviot: ['0110', '0101', '1100', '0011', '1010'], sama: 1 }).map((q, i) => K(X.col(X.row(X.row(X.num(i) + X.p(q[0], W - 300, 17, { lh: 22 }), 8) + X.pick(['tekstistä', 'rivien välistä'], q[2], { fs: 15, h: 30, pad: 9, gap: 6, calc: 'mistä:' + q[0] }), 8, 'width:100%;justify-content:space-between') + X.open(q[1], X.lines(1, { w: W - 30, h: 45 }), 'vapaa:' + q[0]), 0), W, 70, 'padding:4px 12px;')).join(''));
    else { h += sec('Vastaa ja kirjoita tekstistä kohta, josta päättelit vastauksen.', () => f.mel.slice(1).map((q, i) => X.col(X.row(X.num(i) + X.p(q[0], W - 30, 17, { lh: 22 }), 8) + X.row(X.p('Vastaus:', 84, 16) + X.open(q[1], X.lines(1, { w: W - 94, h: 45 }), 'vapaa:' + q[0]), 8) + X.row(X.p('Päättelin sen tästä:', 146, 16) + X.open(q[4], X.lines(1, { w: W - 156, h: 45 }), 'kohta:' + q[0]), 8), 0)).join(''), { gap: 4 });
      h += sec('Keksi kysymys, jonka vastaus on rivien välissä. Kysy se parilta.', () => X.lines(1)); }
    note(`Muukin päätelmä voi olla oikea, jos oppilas osoittaa sille kohdan tekstistä. ${level === 1 ? 'Tehtävän 3 vihjeet: ' + f.mel.slice(0, 2).map((q) => q[4]).join(' / ') : 'Kysy aina: ”Mistä kohdasta päättelit sen?”'}`); return h; } };

const kasvot = (lab, w) => X.col(`<svg width="60" height="60" viewBox="0 0 86 86" style="display:block"><circle cx="43" cy="43" r="39" fill="#FFFFFF" stroke="${T.ink}" stroke-width="2.5"/></svg>` + X.t(lab, 16, { style: `color:${T.teal}` }), 2, `align-items:center;width:${w}px`);
PAGES['G3-739'] = { mode: 'tunteet', short: 'Miltä päähenkilöstä tuntuu?', aim: 'Oppilas nimeää päähenkilön tunteen kertomuksen alussa, keskellä ja lopussa ja löytää sen paljastavan kohdan tekstistä.', hint: 'Puhukaa ensin sanoista: mitä eroa on sanoilla pettynyt ja surullinen? Entä iloinen ja helpottunut?',
  fn: ({ level, v }, rng) => { let h = ''; const f = tekstNr(TA, level, v, [3, 8, 6]), O3 = ['alussa', 'keskellä', 'lopussa'];
    h += sec('Lue kertomus.', () => avsnitt(f.av.map((t, i) => ({ o: ['Alku', 'Keskikohta', 'Loppu'][i], t })), { t: f.t, p: f.p, sz: 60, fs: level < 3 ? 16 : 16.5 }));
    const kertoja = () => K(X.row(X.p('Tarinan kertoo', 250, 17) + X.pick(['päähenkilö itse', 'joku ulkopuolinen'], f.kert ? 0 : 1, { fs: 16, h: 32, pad: 10, gap: 8, calc: 'kertoja:' + f.id }), 10, 'width:100%;justify-content:space-between'), W, 40, 'padding:3px 12px;');
    if (level === 1) { h += sec('Kuka on päähenkilö? Ympyröi.', () => { const v2 = [...f.sivu, 'opettaja'].slice(0, 2), q = X.place(rng, f.kuka, v2, (v + 1) % 3); return K(X.row(X.p('Kertomuksen päähenkilö on', 250, 17) + X.pick(q.opts, q.right, { fs: 16, h: 32, pad: 10, gap: 8, calc: 'päähenkilö:' + f.id }), 10, 'width:100%;justify-content:space-between'), W, 40, 'padding:3px 12px;'); });
      h += sec('Miltä päähenkilöstä tuntuu? Ympyröi sopivin sana.', () => rad(rng, f.fol.map((x, i) => [LAUSE(O3[i]), x[0], (f.folV || {})[i] || [f.folW[i % 2], i ? f.fol[0][0] : f.fol[2][0]]]), { calc: 'tunne', fs: 16, h: 38, id: (q) => q[0] + ':' + f.id }));
      h += sec('Piirrä päähenkilön ilme.', () => X.row(O3.map((d) => kasvot(d, third)).join(''), 8), { grow: 0 }); }
    else if (level === 2) { const ord = rng.shuffle(f.fol.map((x) => x[0]).concat(f.folW));
      h += sec('Kuka kertoo tarinan? Ympyröi.', kertoja);
      h += sec('Miltä päähenkilöstä tuntuu? Valitse sana. Kaksi sanaa jää yli.', () => D.ordrad(ord) + f.fol.map((x, i) => X.row(X.p(LAUSE(O3[i]) + ':', 76, 17) + X.open(x[0], X.lines(1, { w: 160 }), 'tunnesana:' + O3[i]) + X.p('Kohta tekstissä:', 134, 16) + X.open(x[1], X.lines(1, { w: W - 76 - 160 - 134 - 24 }), 'kohta'), 8)).join(''), { gap: 4 });
      h += sec('Miten tunne muuttui kertomuksen aikana? Kirjoita.', () => apen(`Esimerkiksi: Ensin päähenkilö oli ${f.fol[0][0]}, mutta lopussa ${f.fol[2][0]}.`, X.lines(1), 'muuttui')); }
    else { h += sec('Miltä päähenkilöstä tuntuu? Kirjoita omin sanoin ja lainaa tekstiä.', () => tabell(['', 'tunne', 'kohta, joka kertoo sen'], f.fol.map((x, i) => [LAUSE(O3[i]), { k: `${LAUSE(O3[i])}: esimerkiksi ${x[0]}`, c: 'tunnesana', w: x[0] }, { k: x[1], c: 'kohta', w: x[1] }]), [0.9, 1.5, 3.4], { h: 47, fs: 17 }));
      h += sec(f.endr[0], () => apen(f.endr[1], X.lines(1), 'muutos'));
      h += sec('Ketkä ovat sivuhenkilöitä?', () => X.row(X.open(f.sivu.join(', '), X.lines(1), 'sivuhenkilöt'), 0)); }
    note(`Muukin tunnesana käy, kun oppilaan valitsema kohta tukee sitä. Kertojaa ei saa sekoittaa kirjailijaan: ${f.kert ? 'tässä kertomuksessa kertoo päähenkilö, ja se näkyy minä-muodosta.' : 'tässä kertomuksessa kertoja ei ole itse mukana, ja päähenkilöstä puhutaan nimellä tai sanalla hän.'}`); return h; } };

PAGES['G3-740'] = { mode: 'teema', short: 'Aihe ja teema: mitä tarina haluaa sanoa?', aim: 'Oppilas erottaa kertomuksen aiheen (mistä kerrotaan) teemasta (mitä kertomus haluaa sanoa) ja perustelee teeman tekstillä.', hint: 'Aiheen voi usein nähdä kuvasta. Teemaa varten kysytään: mitä päähenkilö oppi, ja mitä lukija voi siitä oppia?',
  fn: ({ level, v }, rng) => { let h = ''; const f = tekstNr(TA, level, v, [6, 1, 4]), muut = X.rot(TA.filter((g) => g !== f), v + level).slice(0, 2).map((g) => g.aihe);
    h += sec('Lue kertomus.', () => tarina(f));
    if (level === 1) h += sec('Mistä kertomus kertoo? Ympyröi aihe.', () => K(D.wpick(rng, f.aihe, muut, (v + level) % 3, { calc: 'aihe:' + f.id, fs: 16, h: 32, pad: 12, gap: 10 }), W, 46));
    if (level < 3) h += sec('Mitä kertomus haluaa sanoa? Ympyröi teema.', () => D.valg(rng, f.teema[0], f.teema.slice(1), (v + level + 1) % 3, { calc: 'teema:' + f.id, fs: 16, h: 32 }));
    if (level === 1) { h += sec('Mitä päähenkilö oppi? Kirjoita omin sanoin.', () => apen('Esimerkiksi: ' + f.oppi, X.lines(1), 'oppi')); }
    else if (level === 2) { h += sec('Lainaa kertomuksesta virke, josta teema näkyy.', () => apen('Esimerkiksi: ' + f.vis, X.lines(1), 'virke')); h += sec('Milloin sama asia voisi tulla vastaan sinulle tai muille?', () => X.lines(2)); }
    else { h += sec('Kirjoita aihe ja teema omin sanoin.', () => X.row(X.p('Aihe (mistä kerrotaan):', 200, 17) + X.open(`esimerkiksi ${f.aihe}`, X.lines(1, { w: W - 210 }), 'aihevapaa'), 8) + X.p('Teema (mitä kertomus haluaa sanoa):', W, 17) + X.open(`Esimerkiksi: ${f.teema[0]}`, X.lines(1), 'teemavapaa'));
      h += sec('Mikä kohta tekstissä näyttää teeman parhaiten? Perustele.', () => apen('Esimerkiksi: ' + f.vis, X.lines(2), 'virke'));
      h += sec('Mitä muuta kertomusta sama teema muistuttaa?', () => X.lines(1)); }
    note('Aihe on asia, josta kerrotaan, ja sen voi sanoa muutamalla sanalla. Teema on ajatus, jonka kertomus jättää lukijalle. Teeman voi ilmaista monella tavalla.'); return h; } };

PAGES['G3-678'] = { mode: 'kirjakeskustelu', short: 'Kirjakeskustelu', aim: 'Oppilas valmistautuu kirjakeskusteluun: mistä hän piti, mistä ei, mitä hän jäi ihmettelemään ja mitä teksti muistutti hänen omasta elämästään.', hint: 'Jokainen sanoo keskustelussa ensin yhden asian, ja vasta sitten muut vastaavat. Ihmettelyyn ei tarvitse olla oikeaa vastausta.',
  fn: ({ level, v }, rng) => { let h = ''; const f = tekstNr(TA, level, v, [8, 3, 0]), N = ['pitää', 'ei pidä', 'ihmettelee', 'muistelee'];
    h += sec('Lue kertomus.', () => tarina(f));
    if (level < 3) h += sec(level === 1 ? 'Lapset puhuvat kertomuksesta. Mitä kukin tekee? Ympyröi.' : 'Mitä puhuja tekee? Ympyröi.', () => gruppe(rng, (level === 1 ? D.unpat(rng, f.puhe, (x) => x[1]) : v % 5 % 2 ? [f.puhe[v % 2], f.puhe[2 + ((v + 1) % 2)]] : [f.puhe[2 + ((v + 1) % 2)], f.puhe[v % 2]]).map((x) => [`”${x[0]}”`, x[1]]), N, { fs: 15, qs: 16, calc: 'puhe', h: 40, fast: 1 }));
    if (level === 1) h += sec('Mitä sinä sanoisit kertomuksesta?', () => start('Pidin siitä, että') + start('Jäin miettimään, miksi'));
    else if (level === 2) h += sec('Kirjoita omat ajatuksesi ennen keskustelua.', () => ['Pidin siitä, että', 'En pitänyt siitä, että', 'Tämä muistuttaa minua'].map((s) => start(s)).join(''));
    else { h += sec('Kirjoita, mitä haluat ottaa puheeksi.', () => par([plan('Pidin eniten tästä:', 2), plan('En pitänyt tästä:', 2)]) + par([plan('Jäin ihmettelemään tätä:', 2), plan('Tämä muistuttaa minua tästä:', 2)]));
      h += sec('Keskustelun jälkeen: mitä uutta joku toinen keksi?', () => X.lines(1)); }
    note(`Keskustelukysymys, johon ei ole yhtä vastausta: ${f.sam} Odota rauhassa: laske viiteen, ennen kuin autat.`); return h; } };

const ROOLI = ['tiivistäjä', 'kysyjä', 'sananselittäjä', 'ennustaja'];
PAGES['G3-741'] = { mode: 'lukupaivakirja', short: 'Luen kokonaisen kirjan: lukupäiväkirja', aim: 'Oppilas kirjoittaa jokaisesta luvusta lyhyesti, mitä tapahtui ja mitä hän ajatteli, ja jakaa ajatuksensa neljän hengen lukupiirissä.', hint: 'Merkintä saa olla lyhyt: kaksi virkettä lukua kohti riittää.',
  fn: ({ level, v }, rng) => { let h = ''; const k = tekstNr(B.OSA, level, v, [0, 2, 5]);
    h += sec('Lue pätkä kirjan luvusta.', () => avsnitt([k.x], { t: `${k.b}: ${k.t}`, fs: 18 }));
    const luku = (n, m = 2) => C(X.col(X.p('Luku ____', H2 - 24, 16) + X.p('Tärkein tapahtuma:', H2 - 24, 15) + X.lines(m, { w: H2 - 24, h: 44 }) + X.p(level === 1 ? (n === 1 ? 'Luulen, että' : 'Yllätyin siitä, että') : n === 1 ? 'Ajatus tai tunne:' : 'Kysymys, joka jäi mieleen:', H2 - 24, 15) + X.lines(1, { w: H2 - 24, h: 44 }), 0), H2, 120);
    if (level === 1) { h += sec('Mikä sopii parhaiten lukupäiväkirjaan? Ympyröi.', () => D.valg(rng, k.sam[0], k.sam.slice(1), v % 3, { calc: 'merkintä:' + k.t, fs: 16 }));
      h += sec('Oma kirjani', () => X.row(linje('Nimi:', { lw: 50, w: H2 }) + linje('Tekijä:', { lw: 58, w: H2 }), 10));
      h += sec('Kirjoita kahden luvun jälkeen.', () => par([luku(1), luku(2)])); }
    else if (level === 2) { h += sec('Lukupiirissä on neljä tehtävää. Kuka sanoo näin? Yhdistä.', () => koble(rng, [[k.sam[0], ROOLI[0]], [k.piiri[0], ROOLI[1]], [k.piiri[1], ROOLI[2]], [k.piiri[2], ROOLI[3]]], { lw: 480, fs: 16, h: 46, avaimet: ['BDAC', 'CADB', 'DBAC', 'ACDB', 'CBDA'] }));
      h += sec('Oma kirjani', () => X.row(linje('Nimi:', { lw: 50, w: H2 }) + linje('Tekijä:', { lw: 58, w: H2 }), 10));
      h += sec('Kirjoita kahden luvun jälkeen.', () => par([luku(1, 1), luku(2, 1)])); }
    else { h += sec('Kirjoita tästä luvusta: yksi virke tapahtumista ja yksi oma ajatus.', () => apen(`Esimerkiksi: ${k.sam[0]} ${k.aj}`, X.lines(2), 'merkintä'));
      h += sec('Oma kirjani', () => X.row(linje('Nimi:', { lw: 50, w: H2 }) + linje('Tekijä:', { lw: 58, w: H2 }), 10));
      h += sec('Valmistaudu lukupiiriin. Kirjoita yksi asia jokaiseen tehtävään.', () => par([plan('Tiivistäjä: tärkein tapahtuma', 2), plan('Kysyjä: kysymys muille', 2)]) + par([plan('Sananselittäjä: vaikea sana', 1), plan('Ennustaja: mitä seuraavaksi?', 1)]));
      h += sec('Kirjan jälkeen: miten päähenkilö muuttui?', () => X.lines(1)); }
    note('Paperin alussa olevaa kirjaa ei ole olemassa; pätkä on kirjoitettu harjoitusta varten. Lukupiirissä on neljä lasta, ja tehtävät vaihtuvat joka kerta. Kopioi paperi useaan kertaan, jos kirjassa on monta lukua.'); return h; } };

module.exports = { PAGES, build: D.builder(PAGES, undefined, { oma: true }) };
