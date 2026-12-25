/** _fi-lit-3b-sivut-a.js: Finnish 3. luokka, punctuation (unit 9, välimerkit). Batch fi-lit-3b. Bank: data/literacy/fi-lit-3b-valimerkit.js. */
'use strict';
const { D } = require('./_fi-lit-3b-osat.js');
const { X, W, T, esc, H2, third, pc, K, C, avsnitt, regel, spm, gruppe, koble, apen, skrivrad, svar, sjekk, ordrad, start, linje, par, bland, fasit } = D;
const { jako } = require('./_fi-lit-3b-osat.js');
const B = require('../../../data/literacy/fi-lit-3b-valimerkit.js');
let TT = {}; try { TT = require('./_fi-lit-3b-tiiviys.js'); } catch (e) { TT = {}; }
const nth = X.nth, sec = X.sec, note = X.note, PAGES = {};
const iso = (s) => s[0].toUpperCase() + s.slice(1), pieni = (s) => s[0].toLowerCase() + s.slice(1);
const pilkut = (s) => (s.match(/,/g) || []).length;
/** names keep their capital inside a sentence, mummo and opettaja do not */
const YLEIS = B.YLEIS;
const nimi = (n) => (YLEIS.includes(n) ? pieni(n) : n);
const alussa = ([n, v, s]) => `${n} ${v}: ”${s}”`;
const lopussa = ([n, v, s]) => (s.endsWith('.') ? `”${s.slice(0, -1)}”, ${v} ${nimi(n)}.` : `”${s}” ${v} ${nimi(n)}.`);
/** a printed sentence and a line under it for the mended one */
const korjaa = (items, calc, fs = 18) => items.map((x, i) => X.col(X.row(X.num(i) + X.p(x[0], W - 30, fs), 8) + apen(x[1], X.lines(1), calc + ':' + i), 0)).join('');

PAGES['G3-767'] = { mode: 'lopetusmerkit', short: 'Lopetusmerkit omassa tekstissä', aim: 'Oppilas aloittaa virkkeen isolla alkukirjaimella ja lopettaa sen pisteeseen, kysymysmerkkiin tai huutomerkkiin.', hint: 'Lue teksti ääneen: siinä, missä ääni laskee ja pysähtyy, virke loppuu.',
  fn: ({ level, v }, rng) => { let h = ''; const M = ['.', '?', '!'], ota = (n) => M.flatMap((c) => jako(B.LOPPU.filter((x) => x[1] === c), v + 2 * (level - 1), n, 'lo' + c)), rivit = (it) => gruppe(rng, it.map((x) => [x[0] + ' __', M.indexOf(x[1])]), M, { calc: 'merkki', qs: 18, fs: 22, h: 42, fast: 1 });
    if (level === 1) { const it = X.unpat(rng, ota(3).slice(0, 8), (x) => x[1] === '?');
      h += sec('Mikä merkki puuttuu virkkeen lopusta? Ympyröi.', () => rivit(it)); h += sec('Kirjoita kysymys ystävällesi ja hänen vastauksensa.', () => X.lines(2)); h += sec('Kirjoita jotakin, mitä huutaisit pelin aikana.', () => X.lines(1)); }
    else { const t = nth(level === 2 ? B.TARINAT : B.PITKAT, v), ilman = t.map((s) => pieni(s.slice(0, -1))).join(' ');
      h += sec('Tekstistä puuttuvat isot alkukirjaimet ja lopetusmerkit. Montako virkettä siinä on?', () => X.row(C(X.p(ilman, W - 130, 19, { lh: 27 }), W - 90, 84, 'padding:8px 14px;') + X.ans(t.length, { w: 64, h: 50, calc: 'virkkeet' }), 14));
      h += sec('Kirjoita teksti oikein.', () => apen(t.join(' '), X.lines(level === 2 ? 4 : 5), 'puhtaaksi'));
      if (level === 2) { h += sec('Mikä merkki puuttuu? Ympyröi.', () => rivit(X.unpat(rng, ota(1), (x) => x[1] === '?'))); h += sec('Miten tarina jatkuu? Käytä ainakin kahta eri merkkiä.', () => X.lines(2)); }
      else { h += sec('Kirjoita oma lyhyt teksti, jossa on kaikki kolme merkkiä.', () => X.lines(3)); h += sec('Tarkista tekstisi ja väritä ympyrät.', () => sjekk(['iso kirjain jokaisen virkkeen alussa', 'merkki jokaisen virkkeen lopussa', 'kysymyksessä on kysymysmerkki'])); } }
    note(level === 1 ? 'Huutomerkki näyttää, että joku huutaa tai innostuu. Rauhallisesti sanottuna moni huutomerkkivirke voisi päättyä myös pisteeseen: keskustelkaa, miten merkki muuttaa ääntä.' : 'Viimeisen virkkeen loppuun käy myös piste. Huutomerkki kertoo, että asia yllättää.'); return h; } };

PAGES['G3-768'] = { mode: 'pilkkuluettelo', short: 'Pilkku luettelossa', aim: 'Oppilas merkitsee pilkut luettelon osien väliin ja jättää pilkun pois sanojen ja, sekä, tai ja vai edestä.', hint: 'Pilkku on siinä, missä sanan ja voisi sanoa ääneen.',
  fn: ({ level, v }, rng) => { let h = ''; const ilman = (s) => s.replace(/,/g, '');
    h += regel('Näimme ketun*,* saukon*,* mäyrän *ja* ilveksen. Sanojen *ja*, *sekä*, *tai* ja *vai* eteen ei tule pilkkua luettelossa.');
    if (level === 1) { const it = nth(B.LASKEPILKUT, v); h += sec('Merkitse puuttuvat pilkut. Montako pilkkua virkkeeseen tuli?', () => it.map((s, i) => K(X.row(X.num(i) + X.p(ilman(s), W - 120, 18, { lh: 24 }) + X.ans(pilkut(s), { w: 46, h: 36, calc: 'pilkut:' + s }), 10, 'width:100%;justify-content:space-between'), W, 50, 'padding:4px 12px;')).join('')); D.fasit('Pilkut paikoillaan: ' + it.join(' ')); h += sec('Mitä sinun repussasi on? Luettele neljä asiaa yhdessä virkkeessä.', () => X.lines(2)); }
    else if (level === 2) { h += sec('Kirjoita virkkeet uudelleen. Lisää pilkut.', () => korjaa(jako(B.LUETTELO, v + 2, 4, 'lu').map((s) => [ilman(s), s]), 'luettelo'), { gap: 3 }); h += sec('Kirjoita virke, jossa luettelet viisi luokkahuoneen esinettä.', () => X.lines(2)) + sec('Kirjoita virke, jossa luettelet neljä asiaa, joita teet talvella. Käytä sanaa tai.', () => X.lines(2)); }
    else { h += sec('Pilkku puuttuu, tai se on väärässä paikassa. Kirjoita virkkeet oikein.', () => korjaa(jako(B.VIRHEET, v, 4, 'vi'), 'virhe'), { gap: 3 }); h += sec(`Astut ${nth(B.PAIKAT, v)}. Mitä näet, kuulet ja haistat? Kirjoita kaksi luetteloa.`, () => X.lines(4)); }
    note('Pilkku tulee luettelon osien väliin, jos niiden välissä ei ole jotakin sanoista ja, sekä, tai, vai (Kielitoimiston ohjepankki).'); return h; } };

PAGES['G3-156'] = { mode: 'pilkkulause', short: 'Pilkku ennen sanoja että, koska, jos ja kun', aim: 'Oppilas merkitsee pilkun päälauseen ja sivulauseen väliin, kun sivulause alkaa sanalla että, koska, jos, kun, jotta tai vaikka.', hint: 'Etsikää ensin virkkeestä kaksi tekemistä: pilkku tulee niiden väliin.',
  fn: ({ level, v }, rng) => { let h = ''; const oik = (x) => `${x[0]}, ${x[1]} ${x[2]}.`, ilman = (x) => `${x[0]} ${x[1]} ${x[2]}.`;
    if (level === 1) { const it = X.unpat(rng, ['että', 'koska', 'jos', 'kun'].flatMap((w) => jako(B.LAUSE.filter((x) => x[1] === w), v, w === 'jos' ? 1 : 2, 'pl' + w)).slice(0, 7), (x) => x[1] === 'kun');
      h += regel('Tiedän*, että* osaat uida. Soitan sinulle*, kun* juna tulee. Pilkku tulee sanojen *että*, *koska*, *jos* ja *kun* eteen, kun ne aloittavat uuden lauseen.');
      h += sec('Alleviivaa että, koska, jos tai kun. Merkitse pilkku sen eteen.', () => it.map((x, i) => K(X.row(X.num(i) + X.open(oik(x), X.p(ilman(x), W - 60, 19, { lh: 25 }), 'pilkku:' + i), 8), W, 42, 'padding:3px 12px;')).join(''));
      h += sec('Keksi virkkeelle loppu.', () => start('Olen varma, että') + start('Nauran, kun') + start('Suutun, jos')); }
    else if (level === 2) { const it = nth(B.PARIT, v); h += sec('Mitkä osat kuuluvat yhteen? Kirjoita kirjain.', () => koble(rng, it.map((x) => [x[0], '… ' + x[1]]), { fs: 17, h: 42, lw: 290 })); h += sec('Kirjoita virkkeet kokonaan. Muista pilkku ja piste.', () => apen(it.map((x) => `${x[0]}, ${x[1]}.`).join(' '), X.lines(4), 'yhdista')); h += sec('Kirjoita oma virke, jossa on sana koska, ja toinen, jossa on sana että.', () => X.lines(3)); }
    else { const t = nth(B.PILKKUTEKSTI, v), n = pilkut(t), it = jako(B.EDESSA, v, 2, 'ed');
      h += regel('*Kun* sade lakkaa*,* lähdemme ulos. Jos virke alkaa sivulauseella, pilkku tulee sen loppuun.');
      h += sec(`Tekstistä puuttuu ${['nolla', 'yksi', 'kaksi', 'kolme', 'neljä', 'viisi', 'kuusi'][n]} pilkkua. Merkitse ne.`, () => avsnitt([t.replace(/,/g, '')], { fs: 18 })); D.fasit(t);
      h += sec('Aloita virke lopusta: vaihda osien paikka.', () => korjaa(it.map((x) => [`${iso(x[1])}, ${pieni(x[0])}.`, `${x[0]}, ${x[1]}.`]), 'vaihda'), { gap: 3 });
      h += sec('Kirjoita kolme virkettä koulupäivästäsi. Aloita yksi niistä sanalla kun ja käytä toisessa sanaa vaikka.', () => X.lines(4)); }
    note('Jos päälauseessa on vain yksi sana ja sivulause on hyvin lyhyt, pilkun voi jättää pois (Kielitoimiston ohjepankki). Tällä tasolla pilkku merkitään aina.'); return h; } };

PAGES['G3-747'] = { mode: 'vuorosanat', short: 'Vuorosanat: kun henkilöt puhuvat', aim: 'Oppilas kirjoittaa henkilöiden puheen vuorosanoiksi lainausmerkkeihin ja aloittaa uuden puhujan vuorosanan uudelta riviltä.', hint: 'Lukekaa keskustelu ensin rooleissa: silloin kuulee, mitkä sanat henkilö todella sanoo.',
  fn: ({ level, v }, rng) => { let h = ''; const t = nth(B.KESKUSTELU, v + (level - 1)), kupla = (r, i) => K(X.col(X.row(D.nrBox(i + 1) + X.t(r[0], 16, { style: `color:${T.teal}` }), 6) + `<div data-dk-box style="border:2px solid ${T.ink};border-radius:16px;background:#FFFFFF;padding:6px 12px;width:${H2 - 28}px;box-sizing:border-box">${X.p(r[2], H2 - 60, 18, { lh: 23 })}</div>`, 4), H2, 70, 'padding:6px 12px;');
    h += regel('*”*Minne menet*?”* kysyi äiti. *”*Menen ulos*”,* sanoi Ville.\nLainausmerkit ovat puheen ympärillä. Pilkku tulee lainausmerkin *jälkeen*. Uusi puhuja saa uuden rivin.');
    if (level < 3) { const n = level === 1 ? 2 : 4;
      h += sec(`${t.a}: lue, mitä henkilöt sanovat.`, () => X.grid(t.r.map(kupla), 2, 6));
      h += sec(level === 1 ? `Kirjoita ruudut 1 ja 2 vuorosanoiksi. Käytä sanoja ${t.r[0][1]} ja ${t.r[1][1]}.` : 'Kirjoita kaikki neljä vuorosanoiksi. Käytä jokaista sanaa kerran.', () => (level === 2 ? ordrad(bland(rng, t.r.map((r) => r[1]))) : '') + t.r.slice(0, n).map((r, i) => X.row(X.num(i) + apen(lopussa(r), X.lines(1, { w: W - 26 }), 'vuoro:' + i), 8)).join('') + (level === 2 ? (fasit(t.vaihto || 'Verbit saavat vaihtaa paikkaa, jos ne sopivat siihen, mitä sanotaan.'), '') : ''), { gap: 3 });
      if (level === 1) { const r = t.r[3], ok = lopussa(r), s = r[2]; h += sec('Mikä ruudun 4 vuorosana on kirjoitettu oikein? Ympyröi.', () => D.valg(rng, ok, [s.endsWith('.') ? `”${s}” ${r[1]} ${nimi(r[0])}.` : `”${s.slice(0, -1)}”, ${r[1]} ${nimi(r[0])}!`, `${s} ”${r[1]} ${nimi(r[0])}.”`], v % 3, { calc: 'oikea', fs: 16 })); h += sec('Mitä he sanovat sen jälkeen? Kirjoita yksi vuorosana lisää.', () => X.lines(2)); }
      else h += sec('Kirjoita vielä yksi vuorosana. Kerro myös, mitä puhuja tekee.', () => X.lines(2)); }
    else { const f = nth(B.PURA, v); h += sec(`Lisää merkit ja kirjoita oikein: ${f[0]}`, () => apen(f[1], X.lines(1), 'pura')); h += sec(`Kirjoita keskustelu ${nth(B.PARI, v)}. Tee ainakin neljä vuorosanaa.`, () => ordrad(['kysyi', 'vastasi', 'kuiskasi', 'huusi', 'mutisi', 'nauroi']) + X.lines(7)); h += sec('Tarkista keskustelusi ja väritä ympyrät.', () => sjekk(['lainausmerkit puheen ympärillä', 'uusi puhuja, uusi rivi', 'muitakin sanoja kuin sanoi'])); }
    note('Kirjoissa näkee myös vuorosanaviivan: – Tule tänne! huusi Ida. Silloin lainausmerkkejä ei käytetä. Samassa tekstissä pysytään yhdessä tavassa.'); return h; } };

PAGES['G3-664'] = { mode: 'johtolause', short: 'Johtolause alussa tai lopussa', aim: 'Oppilas kirjoittaa johtolauseen vuorosanan eteen tai perään ja valitsee oikean välimerkin.', hint: 'Johtolause kertoo, kuka puhuu ja miten. Alussa sen perässä on kaksoispiste.',
  fn: ({ level, v }, rng) => { let h = ''; const it = jako(B.JOHTO, v + 2 * (level - 1), 4, 'jo');
    h += regel('*Alussa:* Ida sanoi: ”Minä tulen.”\n*Lopussa:* ”Minä tulen”, sanoi Ida. ”Tuletko sinä?” kysyi Ida.');
    if (level === 1) { const kaikki = jako(B.JOHTO, v, 5, 'jo');
      h += sec('Onko johtolause alussa vai lopussa? Ympyröi.', () => { const r = X.unpat(rng, kaikki.map((x, i) => [x, i % 2]), (x) => x[1] === 0); return gruppe(rng, r.map(([x, k]) => [k ? lopussa(x) : alussa(x), k]), ['alussa', 'lopussa'], { calc: 'paikka', qs: 17, h: 42, fast: 1 }); });
      const s = jako(B.SANOI, v, 3, 'sa'); h += sec('Mitä johtolauseen sana kertoo puhujasta? Kirjoita kirjain.', () => koble(rng, s, { lw: 210, h: 40, fs: 17 }));
      h += sec('Kirjoita vuorosana valmiiksi.', () => start('Ville kuiskasi: ”') + start('Aino ehdotti: ”')); }
    else if (level === 2) { h += sec('Johtolause on lopussa. Siirrä se alkuun.', () => korjaa(it.slice(0, 2).map((x) => [lopussa(x), alussa(x)]), 'alkuun', 17), { gap: 3 }); h += sec('Johtolause on alussa. Siirrä se loppuun.', () => korjaa(it.slice(2, 4).map((x) => [alussa(x), lopussa(x)]), 'loppuun', 17), { gap: 3 }); h += sec('Kirjoita kaksi vuorosanaa. Aloita toinen niistä johtolauseella.', () => ordrad(['kuiskasi', 'ihmetteli', 'ehdotti', 'huudahti']) + X.lines(3)); }
    else { h += sec('Kirjoita vuorosana kahdella tavalla: johtolause ensin alussa, sitten lopussa.', () => it.slice(0, 2).map((x, i) => X.col(X.row(X.num(i) + X.p(`Kuka: ${nimi(x[0])} · Miten: ${x[1]} · Mitä: ${x[2]}`, W - 30, 17), 8) + apen(alussa(x), X.lines(1), 'alku:' + i) + apen(lopussa(x), X.lines(1), 'loppu:' + i), 0)).join(''), { gap: 3 }); h += sec(`${nth(B.TILANNE, v)} Kirjoita, mitä he sanovat. Käytä kumpaakin tapaa ja vältä sanaa sanoi.`.replace('he sanovat', v === 3 ? 'ne sanovat' : 'he sanovat'), () => X.lines(6)); }
    note('Väitelauseen piste vaihtuu lopussa pilkuksi, joka tulee lainausmerkin jälkeen. Kysymysmerkki ja huutomerkki jäävät paikoilleen, eikä pilkkua silloin tule.'); return h; } };

PAGES['G3-971'] = { mode: 'yhdista', short: 'Koska, mutta, joten ja vaikka: yhdistä virkkeet', aim: 'Oppilas valitsee kahden lauseen väliin sanan, joka näyttää syyn, seurauksen tai vastakohdan.', hint: 'Koska kertoo syyn. Joten kertoo, mitä siitä seurasi. Mutta ja vaikka näyttävät, että asia on toisin kuin voisi luulla.',
  fn: ({ level, v }, rng) => { let h = ''; const S = ['koska', 'mutta', 'joten'], ota = (n, s) => X.unpat(rng, S.flatMap((k) => jako(B.SIDE.filter((x) => x[2] === k), v + level, n, s + k)), (x) => x[2] === 'koska'), rivi = (x) => `${x[0]}, ____ ${x[1]}.`;
    if (level === 1) { h += regel('Palelin, *koska* tuuli. Tuuli, *joten* palelin. Tuuli, *mutta* minulla oli lämmin.'); h += sec('Mikä sana sopii? Ympyröi.', () => gruppe(rng, ota(2, 'si').map((x) => [rivi(x), S.indexOf(x[2])]), S, { calc: 'side', qs: 17, fs: 16, h: 46, fast: 1 })); h += sec('Kirjoita virkkeelle loppu.', () => nth(B.ALUT, v).map((s) => start(s)).join('')); }
    else if (level === 2) { h += sec('Kirjoita koska, mutta tai joten.', () => skrivrad(ota(2, 'si').map((x) => [rivi(x), x[2]]), { calc: 'sidekirjoita', lw: 130, qs: 17, h: 50 })); const w = jako(B.VAIKKA, v, 2, 'va'); h += sec('Sano sama asia toisin. Aloita sanalla vaikka.', () => korjaa(w, 'vaikka'), { gap: 3 }); h += sec('Kirjoita oma virke, jonka alussa on sana vaikka.', () => X.lines(2)); }
    else { const b = jako(B.SYY, v, 2, 'sy'), w = jako(B.VAIKKA, v + 2, 1, 'va'); h += sec('Yhdistä lauseet kahdella tavalla: ensin sanalla koska, sitten sanalla joten.', () => b.map((x, i) => X.col(X.row(X.num(i) + X.p(`${x[0]}. ${iso(x[1])}.`, W - 30, 18), 8) + apen(`${iso(x[1])}, koska ${pieni(x[0])}.`, X.lines(1), 'koska:' + i) + apen(`${x[0]}, joten ${x[1]}.`, X.lines(1), 'joten:' + i), 0)).join(''), { gap: 3 }); h += sec('Sano sama asia toisin. Aloita sanalla vaikka.', () => korjaa(w, 'vaikka')); h += sec('Kerro päivästä, jolloin jokin meni pieleen. Käytä sanoja koska, mutta, joten ja vaikka.', () => X.lines(4)); }
    note(level === 1 ? 'Oppilas saa kirjoittaa virkkeen lopun itse. Tarkistakaa, että loppu sopii sanaan.' : 'Virke voi alkaa myös sanalla koska: Koska tuuli, palelin.'); return h; } };

module.exports = { PAGES, build: D.builder(PAGES, TT) };
