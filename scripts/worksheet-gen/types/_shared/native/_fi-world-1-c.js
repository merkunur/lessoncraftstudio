/**
 * _fi-world-1-c.js: 1. luokka, ympäristöoppi, marras-joulukuu: Valo ja pimeä (heijastin, kurkistuslaatikko, läpi, varjo, taivas, päivän pituus).
 */
'use strict';
const D = require('./_fi-world-1-art.js');
module.exports = (K) => {
  const P = [], KE = ['kyllä', 'ei'];

  P.push({ id: 'G1-758', per: 2, title: 'Heijastin: näynkö pimeässä?', but: 'Tietää, miksi heijastinta käytetään ja mihin se kiinnitetään.',
    ins: ['Mikä auttaa pimeässä? Rastita. Piirrä heijastimet paikoilleen.', 'Kirjoita O (oikein) tai V (väärin). Piirrä sitten heijastimet.', 'Kirjoita O (oikein) tai V (väärin). Piirrä heijastimet. Kirjoita neuvo.'],
    how: 'Sammuttakaa valot ja valaiskaa taskulampulla heijastinta ja tummaa takkia. Seisokaa kaukana. Lapset tarkistavat sitten omien vaatteidensa ja reppunsa heijastimet.',
    know: 'Ilman heijastinta kuljettaja näkee jalankulkijan lähivaloilla vasta noin 50 metrin päästä. Heijastimen hän näkee monta kertaa kauempaa. Paras paikka on polven korkeudella, molemmilla puolilla. Tieliikennelain mukaan jalankulkijan on pimeällä yleensä käytettävä heijastinta.',
    safe: 'Kaikilla ei ehkä ole ehjää heijastinta. Pitäkää luokassa muutama ylimääräinen ja antakaa ne huomaamatta.',
    lv: (lv, c) => {
      const kuka = c.coche('Kuka näkyy pimeässä hyvin? Rastita kaksi.', [['!valo_heijastin', 'heijastin'], ['!valo_liivi', 'heijastinliivi']], [['!valo_tumma', 'tummat vaatteet']], 2, 1, { cols: 3, min: 170, max: 262, figMax: 200 });
      // five tasks for level 1, one on every copy
      const eka = [() => kuka,
        () => c.q('Lue ja rastita.', [['Missä heijastin on hyvä?', 'polven korkeudella', ['taskun pohjalla', 'repun sisällä']], ['Heijastin on aivan naarmuinen. Mitä teet?', 'Pyydän uuden.', ['Panen sen taskuun.', 'Käännän sen piiloon.']]], 2, { max: 130 }),
        () => c.coche('Missä heijastin näkyy? Rastita kaksi.', [['w:ryggsack', 'repun kyljessä'], ['clothing/coat', 'takin hihassa']], [['!taskuheijastin', 'taskun sisällä'], ['P:lada', 'laatikossa']], 2, 2, { cols: 4, min: 170, max: 262 }),
        () => c.q('Lue ja rastita.', [['Milloin heijastin auttaa eniten?', 'pimeällä', ['keskipäivällä', 'auringossa']], ['Miksi käytät heijastinta?', 'Kuljettaja näkee minut.', ['Näen itse paremmin.', 'Pysyn sillä lämpimänä.']]], 2, { max: 130 }),
        () => c.coche('Mitkä loistavat auton valossa? Rastita kaksi.', [['su/refleks', 'heijastin'], ['!valo_liivi', 'heijastinliivi']], [['winter/scarf', 'villahuivi'], ['winter/mittens', 'lapaset']], 2, 2, { cols: 4, min: 170, max: 262 })][(c.no - 1) % 5];
      const oik = ['Heijastin loistaa, kun auton valo osuu siihen.', 'Heijastin on hyvä polven korkeudella.', 'Myös aikuinen tarvitsee heijastimen.', 'Heijastimia on hyvä olla molemmilla puolilla.', 'Pyörässä pitää olla valo pimeällä.'], vaa = ['Heijastin loistaa myös laatikossa.', 'Taskussa oleva heijastin toimii hyvin.', 'Kuljettaja näkee mustan takin parhaiten.', 'Vain pienet lapset tarvitsevat heijastimen.', 'Heijastin auttaa eniten keskipäivällä.'];
      // five things to draw the reflectors on, another one on every copy and on every level of a copy
      const w = (c.no + lv - 2) % 5, [hp, nim, kuva, avain] = D.HEIJ[w] || [];
      const piir = w === 4 ? c.dessine('Piirrä itsesi koulumatkalla pimeässä. Missä heijastimesi ovat?', '', { min: [230, 200, 170][lv - 1], max: lv === 1 ? 330 : 300 }) : c.grand(hp, nim, [660, 230], () => kuva(c.no), { min: [230, 200, 170][lv - 1], max: lv === 1 ? 330 : 240, key: avain, words: [w] });
      if (lv === 1) return [eka(), piir];
      if (lv === 2) return [c.vf('Oikein vai väärin? Rastita.', oik, vaa, 5, { min: 46, max: 62 }), piir];
      return [c.vf('Oikein vai väärin? Rastita.', oik, vaa, 4, { min: 42, max: 50 }), piir, c.ecris('Kirjoita neuvo ihmiselle, joka kulkee pimeällä tummissa vaatteissa.', 2, 'Muista')];
    } });

  P.push({ id: 'G1-629', replaces: true, per: 2, title: 'Näkeekö pimeässä? Kurkistuslaatikko', but: 'Tutkia laatikolla, tarvitsevatko silmät valoa.',
    ins: ['Näetkö, mitä laatikossa on? Rastita. Kurkista ja piirrä.', 'Kurkista kaksi kertaa ja piirrä. Kirjoita O (oikein) tai V (väärin). Kirjoita.', 'Kirjoita 1, 2, 3 ja 4. Tee koe ja piirrä. Vastaa. Kirjoita.'],
    how: 'Leikatkaa kenkälaatikon päätyyn pieni kurkistusreikä ja kanteen luukku. Pankaa laatikkoon pieni lelu. Kurkistakaa ensin luukku kiinni ja sitten luukku auki tai taskulampun kanssa.',
    know: 'Näemme esineen, kun siitä tulee valoa silmään. Aivan pimeässä ei näe mitään, vaikka odottaisi kauan. Hämärässä silmä tottuu ja näkee vähän, koska valoa on hiukan. Kissakin tarvitsee vähän valoa.',
    safe: 'Taskulampulla ei valaista kenenkään silmiin. Jos joku pelkää pimeää, hän saa katsoa vain luukku auki.',
    lv: (lv, c) => {
      const na = [['c:lada1', 'Luukku on auki.'], ['camping/flashlight', 'Laatikossa palaa taskulamppu.'], ['o:lampa', 'Laatikkoon tulee lampun valoa.']], en = [['c:lada0', 'Luukku on kiinni.'], ['P:lada', 'Kaikki reiät on teipattu kiinni.'], ['w:dorr', 'Laatikko on pimeässä kaapissa.']];
      const piir = (a, b) => (c.no % 2 ? c.dessine('Kurkista reiästä. Mitä näet? Piirrä.', ['luukku kiinni', 'luukku auki'], { min: a, max: b }) : c.dessine('Pane laatikkoon toinen esine. Mitä näet nyt? Piirrä.', ['luukku vähän auki', 'luukku aivan auki'], { min: a, max: b }));
      const oik = ['Tarvitsen valoa, jotta näen.', 'Taskulamppu auttaa näkemään.', 'Päivällä valo tulee auringosta.', 'Kissakin tarvitsee vähän valoa.'], vaa = ['Aivan pimeässä näen värit hyvin.', 'Silmistä lähtee valoa kuin lampusta.', 'Peili tekee itse valoa.', 'Näen aivan pimeässä, kun odotan kauan.'];
      if (lv === 1) return [c.tri('Näetkö, mitä laatikossa on? Rastita.', ['näen', 'en näe'], [na, en], 4, { min: 60, max: 80 }), piir(190, 300)];
      if (lv === 2) return [piir(190, 270), c.vf('Oikein vai väärin? Rastita.', oik, vaa, 4, { min: 44, max: 54 }), c.ecris('Milloin näit, mitä laatikossa oli? Kirjoita.', 1, 'Näin sen, kun')];
      const toinen = ['Suljen luukun.', 'Kurkistan. On pimeää.', 'Avaan luukun.', 'Nyt näen lelun.'].map((t, i) => ['', t, ['suljen', 'pimeää', 'avaan', 'näen'][i]]);
      if (c.no % 2 === 0) return [c.etapes('Lelu on laatikossa. Mitä tapahtuu ensin? Kirjoita 1, 2, 3 ja 4.', toinen, { min: 44, max: 62 }), piir(170, 270), c.ecris('Miksi et nähnyt, kun luukku oli kiinni?', 2, 'En nähnyt, koska')];
      return [c.ordre('Miten koe tehdään? Kirjoita 1, 2, 3 ja 4.', [['toys/teddy_bear', 'Panen lelun laatikkoon.'], ['c:lada0', 'Suljen luukun ja kurkistan.'], ['c:lada1', 'Avaan luukun. Kurkistan taas.'], ['o:pinne', 'Piirrän, mitä näin.']].map(([f, t], i) => [i === 3 ? 'classroom/pencil' : f, t]), { cols: 4, min: 150, max: 180 }), piir(170, 230), c.ecris('Miksi et nähnyt, kun luukku oli kiinni?', 2, 'En nähnyt, koska')];
    } });

  P.push({ id: 'G1-630', replaces: true, per: 2, title: 'Pääseekö valo läpi?', but: 'Kokeilla, mistä valo pääsee läpi, ja kertoa tulos.',
    ins: ['Pääseekö valo läpi? Ympyröi. Kokeile taskulampulla ja rastita.', 'Kokeile taskulampulla. Rastita, mitä näit. Mikä on oikein? Rastita.', 'Arvaa ensin. Kokeile taskulampulla ja rastita. Kirjoita kokeesta.'],
    how: 'Valaiskaa esinettä taskulampulla ja pitäkää sen takana valkoista paperia. Näkyykö paperilla paljon valoa, vähän valoa vai ei yhtään?',
    know: 'Kirkas lasi päästää lähes kaiken valon läpi. Leivinpaperi päästää läpi vähän, ja paksu kartonki pysäyttää valon. Kun valo pysähtyy, esineen taakse syntyy varjo.',
    safe: 'Taskulampulla ei koskaan valaista kenenkään silmiin.',
    lv: (lv, c) => {
      const T = [['su/glas', 'lasi'], ['!matpapir', 'leivinpaperi'], ['P:lada', 'pahvi'], ['su/aluminiumrulle', 'alumiinifolio'], ['P:tygbit', 'ohut kangas'], ['w:kasse', 'muovikassi']];
      const ja = [['around the house/window', 'puhdas ikkuna'], ['su/glas', 'tyhjä lasi'], ['accessories/goggles', 'uimalasit'], ['2:skyddsglas', 'suojalasit']], nei = [['w:dorr', 'puinen ovi'], ['classroom/book', 'paksu kirja'], ['w:sten', 'kivi'], ['2:planka', 'lauta']];
      const ark = (k, a, b, h = 'Kokeile taskulampulla. Mitä näit? Rastita.') => c.ark(h, c.prends(T, k), [['!lysalt', 'paljon valoa'], ['!lyslitt', 'vähän valoa'], ['!lysikke', 'ei valoa']], { min: a, max: b });
      const q = [['Valo ei pääse esineen läpi. Mitä esineen taakse tulee?', 'varjo', ['sateenkaari', 'kaiku']], ['Haluat pimeän huoneen yöksi. Mikä sopii ikkunaan?', 'paksu verho', ['kirkas muovi', 'ohut lasi']], ['Miksi ikkuna tehdään lasista?', 'Valo pääsee sisään.', ['Huone pysyy silloin pimeänä.', 'Ikkunasta tulee painava.']], ['Lyhdyn valo näkyy vähän paperin läpi. Millainen paperi on?', 'ohut', ['paksu', 'musta']]];
      if (lv === 1) return [c.vf('Pääseekö valo läpi? Rastita.', ja, nei, 4, { labels: KE, min: 62, max: 80 }), ark(3, 58, 76)];
      if (lv === 2) return [ark(5, 56, 70), c.q('Mikä on oikein? Rastita.', q, 1)];
      return [ark(4, 56, 66, 'Arvaa ensin mielessäsi. Kokeile sitten ja rastita, mitä näit.'), c.q('Mikä on oikein? Rastita.', q, 1), c.ecris('Mitä huomasitte? Kirjoita.', 2, 'Huomasimme, että')];
    } });

  P.push({ id: 'G2-689', per: 2, title: 'Näin syntyy varjo', but: 'Kertoa, miten varjo syntyy ja mihin kohtaan se tulee.',
    ins: ['Onko varjo oikeassa paikassa? Ympyröi. Piirrä oma varjosi ulkona.', 'Onko varjo oikeassa paikassa? Ympyröi. Mitä varjolle tapahtuu? Rastita.', 'Kirjoita puuttuvat sanat. Rastita. Piirrä varjo seinälle.'],
    how: 'Menkää ulos aurinkoisena päivänä ja etsikää varjot. Missä aurinko on ja missä varjo on? Sisällä voitte kokeilla taskulampulla, nallella ja seinällä.',
    know: 'Varjo syntyy, kun esine pysäyttää valon. Varjo on aina esineen toisella puolella kuin valo. Kun esine viedään lähemmäs lamppua, varjo seinällä suurenee. Syksyllä ja talvella aurinko on matalalla ja varjot ovat pitkiä.',
    safe: 'Aurinkoon ei saa katsoa suoraan. Taskulampulla ei valaista silmiin.',
    lv: (lv, c) => {
      const X = ['tre', 'barn', 'stein'], ja = X.flatMap((x) => [['!sk_' + x + '_v', ''], ['!sk_' + x + '_h', '']]), nei = X.flatMap((x) => [['!skf_' + x + '_v', ''], ['!skf_' + x + '_h', '']]);
      const NM = { tre: 'puun', barn: 'lapsen', stein: 'kiven' }, tx = (L) => L.map(([f]) => [f, `Katso ${NM[/_(\w+)_/.exec(f)[1]]} varjoa.`]);
      const q = [['Nalle siirtyy lähemmäs lamppua. Mitä varjolle tapahtuu?', 'Se suurenee.', ['Se häviää.', 'Se pysyy samana.']], ['Aurinko on selkäsi takana. Missä varjosi on?', 'edessäni', ['selkäni takana', 'pääni päällä']], ['On aivan pimeää. Missä varjo on?', 'Varjoa ei ole.', ['seinällä oven vieressä', 'katossa lampun alla']], ['Milloin varjosi on pitkä?', 'kun aurinko on matalalla', ['kun aurinko on laskenut', 'kun aurinko on pilven takana']]];
      if (lv === 1) return [c.vf('Onko varjo oikeassa paikassa? Rastita.', tx(ja), tx(nei), 4, { labels: KE, min: 74, max: 96, figMax: 90 }), c.dessine('Mene ulos, kun aurinko paistaa. Piirrä aurinko, itsesi ja varjosi.', '', { min: 180, max: 270 })];
      if (lv === 2) return [c.vf('Onko varjo oikeassa paikassa? Rastita.', tx(ja), tx(nei), 4, { labels: KE, min: 70, max: 80 }), c.q('Mieti ja rastita.', q, 2, { stack: true })];
      return [c.mots('Kirjoita puuttuva sana.', [['o:sol', 'Valo tulee tästä. Se on', 'aurinko'], ['w:sten', 'Valon pysäyttää', 'kivi'], ['!sk_stein_v', 'Kiven taakse syntyy', 'varjo']], 3, { min: 62, max: 68 }), c.q('Mieti ja rastita.', q, 1, { stack: true }), c.grand(`Lamppu valaisee. Esine on ${D.muoto(c.no)}. Piirrä sen varjo seinälle.`, 'lamppuseina', [660, 190], () => D.lamppuseina(c.no), { min: 170, max: 192, key: `varjo seinälle suoraan esineen kohdalle lamppua vastapäätä; varjon muoto on kuin esineen (${D.muoto(c.no)})`, words: [c.no] })];
    } });

  P.push({ id: 'G1-636', replaces: true, per: 2, title: 'Taivas päivällä ja yöllä', but: 'Kertoa, mitä taivaalla näkyy päivällä ja mitä yöllä.',
    ins: ['Milloin sen näkee parhaiten? Rastita. Piirrä taivas päivällä ja yöllä.', 'Piirrä taivas päivällä ja yöllä. Kirjoita O (oikein) tai V (väärin).', 'Kirjoita O (oikein) tai V (väärin). Piirrä tähtitaivas. Kirjoita taivaasta.'],
    how: 'Katsokaa taivasta, kun tulette aamulla kouluun: joulukuussa on vielä pimeää. Etsikää kuuta myös päivällä. Kysykää, kuka on nähnyt Otavan.',
    know: 'Aurinko on tähti. Muutkin tähdet ovat paikoillaan päivällä, mutta aurinko loistaa niin kirkkaasti, ettemme näe niitä. Kuu näkyy joskus myös päivällä. Otavassa on seitsemän kirkasta tähteä. Revontulia näkee pimeällä, useimmin Lapissa.',
    safe: 'Aurinkoon ei saa katsoa suoraan, ei edes aurinkolasien kanssa.',
    lv: (lv, c) => {
      const yo = [['w:stjarnorna', 'tähdet'], ['w:norrsken', 'revontulet'], ['w:stjarnfall', 'tähdenlento'], ['w:karlavagnen', 'Otava']], pv = [['w:dagsol', 'aurinko'], ['w:regnbage', 'sateenkaari'], ['w:blahimmel', 'sininen taivas']];
      const oik = ['Aurinko on tähti.', 'Kuu voi näkyä myös päivällä.', 'Aurinko on paljon suurempi kuin maapallo.', 'Revontulia näkee vain pimeällä.', 'Tähdet ovat taivaalla myös päivällä.'], vaa = ['Kuu on suurempi kuin aurinko.', 'Kuu on tähti.', 'Tähdet sammuvat aamulla.', 'Revontulet ovat loistavia pilviä.', 'Aurinko on pienempi kuin kuu.'];
      const kaksi = (h, a, b) => c.dessine(h, ['päivällä', 'yöllä'], { min: a, max: b });
      if (lv === 1) return [c.tri('Milloin sen näkee parhaiten? Rastita.', [['o:sol', 'päivällä'], ['o:stjarnor', 'yöllä']], [pv, yo], 4, { min: 62, max: 82 }), kaksi('Piirrä taivas.', 180, 300)];
      if (lv === 2) return [kaksi('Piirrä taivas.', 170, 280), c.vf('Oikein vai väärin? Rastita.', oik.slice(0, 4), vaa.slice(0, 4), 5, { min: 44, max: 56 })];
      return [c.vf('Oikein vai väärin? Rastita.', oik.slice(2).concat('Otavassa on seitsemän kirkasta tähteä.'), vaa.slice(2).concat('Otavan näkee parhaiten keskellä päivää.'), 5, { min: 42, max: 50 }), c.dessine('Piirrä tähtitaivas. Voit piirtää myös kuun tai revontulet.', '', { min: 130, max: 230 }), c.ecris('Mitä näet taivaalla, kun on pimeää? Kirjoita.', 2, 'Kun on pimeää, näen')];
    } });

  P.push({ id: 'G1-637', replaces: true, per: 2, title: 'Kuinka pitkä on päivä? Helsinki ja Utsjoki', but: 'Verrata, montako tuntia aurinko on ylhäällä eri kuukausina.',
    ins: ['Keltainen: aurinko on ylhäällä. Sininen: aurinko on laskenut. Rastita. Piirrä.', 'Lue luvut ja väritä aurinkoiset tunnit keltaisiksi. Rastita.', 'Väritä tunnit, joina aurinko on ylhäällä. Rastita. Kirjoita.'],
    how: 'Yksi ruutu on yksi tunti, ja vuorokaudessa on 24 tuntia. Lapset värittävät ruudut vasemmalta alkaen, ja sitten vertaatte rivejä. Etsikää kartalta Helsinki ja Utsjoki ja oma paikkakuntanne niiden välistä.',
    know: 'Luvut on pyöristetty kokonaisiksi tunneiksi, ja ne kertovat tilanteen kuukauden puolivälissä. Utsjoella aurinko ei nouse marraskuun lopusta tammikuun puoliväliin: silloin on kaamos. Kaamoksessakin on keskipäivällä muutama tunti sinistä hämärää. Toukokuun puolivälistä heinäkuun loppuun aurinko ei laske Utsjoella: silloin on yötön yö.',
    lv: (lv, c) => {
      const H = D.TUNNIT.Helsinki, U = D.TUNNIT.Utsjoki, M = [['syyskuu', 'joulukuu', 'maaliskuu', 'kesäkuu'], ['lokakuu', 'joulukuu', 'toukokuu', 'kesäkuu'], ['marraskuu', 'joulukuu', 'elokuu', 'kesäkuu'], ['syyskuu', 'joulukuu', 'helmikuu', 'kesäkuu'], ['lokakuu', 'joulukuu', 'tammikuu', 'kesäkuu']][(c.no - 1) % 5], m = c.melange(lv === 1 ? M.slice(1) : M), ssa = (x) => x + 'ssa';
      const lyh = m.reduce((a, b) => (H[b] < H[a] ? b : a)), pit = m.reduce((a, b) => (H[b] > H[a] ? b : a)), kys = (L) => K.ask('Katso rivejä ja rastita.', L.map(([q, a, w], i) => { const o = w.slice(0, 2), r = (c.no + i) % 3; o.splice(r, 0, a); return { q, o, r }; }), {});
      const Q1 = ['Milloin päivä on lyhin?', ssa(lyh), m.filter((x) => x !== lyh).map(ssa)], Q2 = ['Milloin päivä on pisin?', ssa(pit), m.filter((x) => x !== pit).map(ssa)];
      if (lv === 1) return [{ ...c.art('Näin kauan aurinko on ylhäällä Helsingissä. Keltainen: aurinko on ylhäällä. Sininen: aurinko on laskenut.', (px) => D.valonauha(m.map((x) => [x, H[x]]), true, px), { min: 170, max: 200, words: [m.join()] }), plain: true }, kys([Q1, Q2]), c.dessine('Mitä teet ulkona, kun aurinko paistaa? Piirrä.', '', { min: 160, max: 250 })];
      if (lv === 2) return [c.art('Näin kauan aurinko on ylhäällä Helsingissä. Väritä ne tunnit keltaisiksi.', (px) => D.valonauha(m.map((x) => [x, H[x]]), false, px), { min: 220, max: 260, words: [m.join()], key: m.map((x) => `${x}: ${H[x]} ruutua`).join(' · ') }), kys([Q1, Q2, ['Montako tuntia on koko vuorokaudessa?', '24 tuntia', ['12 tuntia', '20 tuntia']]])];
      const by = [['joulukuu', U, 'Utsjoki', 'Utsjoella'], ['joulukuu', H, 'Helsinki', 'Helsingissä'], ['kesäkuu', U, 'Utsjoki', 'Utsjoella'], ['kesäkuu', H, 'Helsinki', 'Helsingissä']], rd = [0, 1, 2, 3].map((i) => by[(i + c.no) % 4]);
      const lisa = [['Montako tuntia aurinko on ylhäällä Helsingissä joulukuussa?', '6 tuntia', ['19 tuntia', '24 tuntia']], ['Milloin Helsingissä on enemmän valoisia tunteja kuin joulukuussa?', 'kesäkuussa', ['ei koskaan', 'jouluaattona']]][c.no % 2];
      return [c.art('Näin kauan aurinko on ylhäällä. Väritä ne tunnit keltaisiksi.', (px) => D.valonauha(rd.map(([x, B, n]) => [`${n}, ${x}`, B[x]]), false, px, 170), { min: 210, max: 250, words: [c.no], key: rd.map(([x, B, , n]) => `${n} ${ssa(x)}: ${B[x]} ruutua`).join(' · ') }), kys([['Missä aurinko ei nouse lainkaan joulukuussa?', 'Utsjoella', ['Helsingissä', 'ei kummassakaan']], ['Missä aurinko ei laske lainkaan kesäkuussa?', 'Utsjoella', ['ei kummassakaan', 'Helsingissä']], lisa].slice(c.no % 2, c.no % 2 + 2)), c.ecris('Mitä teet mielelläsi, kun ulkona on pimeää?', 2, 'Kun on pimeää,')];
    } });

  return P;
};
