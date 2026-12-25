/**
 * _fi-world-1-a.js: 1. luokka, ympäristöoppi, syyskuu: Syksy metsässä (puut, sienet, linnut, eläimet, retki, tutkimusruutu).
 */
'use strict';
const D = require('./_fi-world-1-art.js');
module.exports = (K) => {
  const P = [];

  P.push({ id: 'G1-754', per: 1, title: 'Puun osat: lehtipuu ja havupuu', but: 'Nimetä puun osat ja erottaa lehtipuu havupuusta.',
    ins: ['Katso puita. Kirjoita osan kirjain. Lehtipuu vai havupuu? Rastita.', 'Kirjoita osan kirjain. Mitä osa tekee? Yhdistä viivalla.', 'Kirjoita sana viereen. Kirjoita O (oikein) tai V (väärin). Piirrä puu.'],
    how: 'Menkää ensin puun luo. Tunnustelkaa runkoa, seuratkaa katseella yhtä oksaa ja etsikää juuria maasta. Etsikää sekä lehtiä että neulasia.',
    know: 'Lehtipuut pudottavat lehtensä syksyllä. Havupuilla on neulaset. Kuusi ja mänty ovat vihreitä ympäri vuoden. Lehtikuusi on havupuu, joka pudottaa neulasensa syksyllä. Koivun valkoinen kuori on tuohta.',
    lv: (lv, c) => {
      const PA = ['latvus', 'runko', 'oksa', 'juuret'], L = c.melange(PA), at = Object.fromEntries(L.map((x, i) => [x, 'ABCD'[i]]));
      const kuva = { ...c.grand('Koivu on lehtipuu. Mänty on havupuu.', 'puut', [440, 250], () => D.puut(at), { min: [182, 176, 146][lv - 1], max: 262 }), plain: true };
      const leh = [['su/ronnlov', 'pihlaja'], ['su/eichenblatt', 'tammi'], ['1:feuilleErable', 'vaahtera'], ['!haapa', 'haapa']], hav = [['su/fichtenzweig', 'kuusi'], ['w:enkvist', 'kataja']]; // birch and pine are named in the line over the drawing
      const teh = c.no % 2 ? [['', 'juuri', '', 'imee vettä maasta'], ['', 'runko', '', 'pitää puun pystyssä'], ['', 'lehti', '', 'kerää auringon valoa'], ['', 'kuori', '', 'suojaa puuta kuin takki']] : [['', 'oksa', '', 'kantaa lehdet ja kävyt'], ['', 'siemen', '', 'kasvaa uudeksi puuksi'], ['', 'juuri', '', 'pitää puun kiinni maassa'], ['', 'kuori', '', 'suojaa puuta kuin takki']];
      const kol = [['su/bjork', 'lehtipuu'], ['su/tall', 'havupuu']];
      const kir = (o) => c.lettres('Mikä kirjain on osan kohdalla? Kirjoita.', PA.map((t) => [t, at[t]]), o);
      if (lv === 1) return [kuva, kir({ min: 44, max: 54 }), c.tri('Lehtipuu vai havupuu? Rastita.', kol, [leh, hav], 3, { min: 56, max: 72 })];
      if (lv === 2) return [kuva, kir({ min: 44, max: 50 }), c.relie('Mitä osa tekee? Yhdistä viivalla.', teh, 4, { min: 46, max: 60, lw: 220, rw: 350 })];
      return [kuva, c.mots('Mikä osa on kirjaimen kohdalla? Kirjoita sana.', 'ABCD'.split('').map((l, i) => ['', l, L[i]]), 4, { cols: 2, min: 44, fixe: true }), c.vf('Oikein vai väärin? Rastita.', ['Juuret ovat maan alla.', 'Koivu pudottaa lehtensä syksyllä.', 'Kuusi on vihreä myös talvella.', 'Oksat kasvavat rungosta.'], ['Juuret ovat puussa ylimpänä.', 'Mänty pudottaa syksyllä kaikki neulasensa.', 'Koivussa on neulaset.', 'Runko kasvaa lehdestä.'], 3, { min: 42 }), c.dessine('Piirrä puu, jonka tunnet. Piirrä myös juuret.', '', { min: 80, max: 200 })];
    } });

  const PUU = [['su/bjorkhange', 'norkot', 'su/bjorklov', 'koivu', 'koivun'], ['su/ronnbar', 'punaiset marjat', 'su/ronnlov', 'pihlaja', 'pihlajan'], ['su/ahornfrucht', 'siemenet, joilla on siivet', '1:feuilleErable', 'vaahtera', 'vaahteran'], ['1:gland', 'terho', 'su/eichenblatt', 'tammi', 'tammen']];
  P.push({ id: 'G1-764', per: 1, title: 'Mikä puu? Koivu, pihlaja, vaahtera ja haapa', but: 'Tunnistaa tavallisia lehtipuita lehdestä, marjoista ja siemenistä.',
    ins: ['Mikä kuuluu yhteen? Yhdistä viivalla. Liimaa tai piirrä lehti.', 'Mikä kuuluu samaan puuhun? Yhdistä viivalla. Mikä puu minä olen? Rastita.', 'Mistä puusta lehti on? Kirjoita. Lue ja rastita. Piirrä oma lehtesi.'],
    how: 'Kerätkää maasta lehtiä, siemeniä ja marjoja. Asettakaa ne kuvien viereen: katsokaa muotoa, reunaa ja kokoa. Sanokaa puiden nimet yhdessä.',
    know: 'Vaahteran siemenillä on siivet, ja ne pyörivät pudotessaan. Haavan lehden varsi on litteä, joten lehti havisee pienessäkin tuulessa. Tammi kasvaa luonnossa vain etelässä. Suomen kansallispuu on rauduskoivu.',
    safe: 'Ulkoa löytyneitä marjoja ja siemeniä ei maisteta.',
    lv: (lv, c) => {
      const R = PUU.map(([a, b, d, , g]) => [a, b, d, '', b, g + ' lehti']);
      const q = [['Runkoni on valkoinen.', 'koivu', ['haapa', 'tammi']], ['Siemeneni pyörivät kuin potkuri.', 'vaahtera', ['pihlaja', 'tammi']], ['Linnut syövät punaisia marjojani.', 'pihlaja', ['koivu', 'vaahtera']], ['Lehteni havisevat pienessäkin tuulessa.', 'haapa', ['tammi', 'pihlaja']], ['Terhoillani on pieni hattu.', 'tammi', ['haapa', 'koivu']]];
      const leh = [['su/bjorklov', '', 'koivu'], ['su/ronnlov', '', 'pihlaja'], ['1:feuilleErable', '', 'vaahtera'], ['!haapa', '', 'haapa'], ['su/eichenblatt', '', 'tammi']];
      const mil = { koivu: ['su/bjorklov', 'koivu', '', 'pieni kolmio, hampaita reunassa'], pihlaja: ['su/ronnlov', 'pihlaja', '', 'monta pientä lehteä yhdessä varressa'], vaahtera: ['1:feuilleErable', 'vaahtera', '', 'iso, teräviä kärkiä'], haapa: ['!haapa', 'haapa', '', 'melkein pyöreä'], tammi: ['su/eichenblatt', 'tammi', '', 'pitkä, pyöreitä mutkia reunassa'] };
      const kolme = c.vaih([[R[0], R[1], R[2]], ['pihlaja', 'vaahtera', 'haapa'].map((x) => mil[x]), [R[1], R[2], R[3]], ['koivu', 'tammi', 'haapa'].map((x) => mil[x]), [R[0], R[2], R[3]]]);
      if (lv === 1) return [c.relie(c.no % 2 ? 'Mikä lehti kuuluu samaan puuhun? Yhdistä viivalla.' : 'Millainen puun lehti on? Yhdistä viivalla.', kolme, 3, { min: 74, max: 104 }), c.dessine(c.un(['Liimaa tai piirrä lehti, jonka löysit.', 'Liimaa tai piirrä kaksi erilaista lehteä.', 'Liimaa tai piirrä iso ja pieni lehti.', 'Piirrä lehti ja sen suonet.', 'Liimaa tai piirrä lehti, jonka väristä pidät.']), '', { min: 190, max: 320 })];
      if (lv === 2) return [c.relie('Mikä kuuluu samaan puuhun? Yhdistä viivalla.', R, 4, { min: 60, max: 84 }), c.q('Mikä puu minä olen? Rastita.', q, 3)];
      return [c.mots('Mistä puusta lehti on? Kirjoita.', leh, 4, { cols: 2, min: 58 }), c.q('Mikä puu minä olen? Lue ja rastita.', [q[c.no - 1]], 1), c.dessine('Piirrä oma lehtesi.', '', { min: 100, max: 180 }), c.ecris('Millainen lehti on? Kirjoita muodosta tai väristä.', 2, 'Lehteni on')];
    } });

  P.push({ id: 'G1-951', per: 1, title: 'Kuusi, mänty ja kataja', but: 'Tunnistaa kuusi, mänty ja kataja neulasista ja kävyistä.',
    ins: ['Lue tehtävä ja yhdistä viivalla. Piirrä oksa, jonka löysit.', 'Yhdistä viivalla kahdessa tehtävässä. Mikä minä olen? Rastita.', 'Lue. Kuusi, mänty vai kataja? Rastita. Kirjoita puusta.'],
    how: 'Tuokaa luokkaan yksi oksa kustakin puusta. Lapset tunnustelevat neulasia ja laskevat, montako niitä on yhdessä.',
    know: 'Kuusen neulaset ovat lyhyitä ja kasvavat yksitellen, ja pitkät kävyt roikkuvat. Männyn neulaset ovat pitkiä ja kasvavat pareittain. Katajan neulaset ovat teräviä ja kasvavat kolmen ryhmissä. Katajan marja on oikeasti käpy, vaikka sitä sanotaan marjaksi.',
    safe: 'Ota oksat maasta. Elävän oksan katkaisemiseen tarvitaan maanomistajan lupa.',
    lv: (lv, c) => {
      const kv = [['su/fichtenzweig', 'lyhyet neulaset, yksitellen', 'su/tanne', 'kuusi', 'kuusen oksa'], ['su/tallkvist', 'pitkät neulaset, pareittain', 'su/tall', 'mänty', 'männyn oksa'], ['w:enkvist', 'terävät neulaset, kolme yhdessä', 'su/en', 'kataja', 'katajan oksa']];
      const ko = [['su/grankotte', 'pitkä käpy', 'su/tanne', 'kuusi'], ['camping/pinecone', 'pieni, pyöreä käpy', 'su/tall', 'mänty'], ['w:enbar', 'siniset marjat', 'su/en', 'kataja']];
      const q = [['Minut koristellaan usein jouluksi.', 'kuusi', ['mänty', 'kataja']], ['Kun olen vanha, runkoni on ylhäältä oranssi.', 'mänty', ['kuusi', 'kataja']], ['Marjojani käytetään mausteena.', 'kataja', ['mänty', 'kuusi']]];
      const S = [['Neulaset ovat lyhyitä ja kasvavat yksitellen.', 'Pitkät kävyt roikkuvat oksista.', 'Se koristellaan usein jouluksi.'], ['Neulaset ovat pitkiä ja kasvavat pareittain.', 'Käpy on pieni ja pyöreä.', 'Vanhan puun runko on ylhäältä oranssi.'], ['Se on usein matala pensas.', 'Siinä on sinisiä marjoja.', 'Neulaset kasvavat kolmen ryhmissä ja pistävät.']];
      const hk = 'Mihin puuhun oksa kuuluu? Yhdistä viivalla.', ho = 'Mitä puussa kasvaa? Yhdistä viivalla.', hm = 'Montako neulasta kasvaa yhdessä? Yhdistä viivalla.', hs = 'Mikä puu se on? Lue ja yhdistä viivalla.', o = { lw: 350, rw: 200 };
      const kuvaus = (a) => a.map((t, i) => ['', t, kv[i][2], kv[i][3], kv[i][3], kv[i][3]]), maara = kv.map((r, i) => [r[0], r[4], '', ['yksi', 'kaksi', 'kolme'][i]]), takaisin = kv.map((r, i) => { const n = ['lyhyet neulaset', 'pitkät neulaset', 'terävät neulaset'][i]; return [r[2], r[3], r[0], n, r[3], n]; });
      if (lv === 1) return [c.vaih([() => c.relie(hk, kv, 3, { ...o, min: 74, max: 108 }), () => c.relie(ho, ko, 3, { ...o, min: 74, max: 108 }), () => c.relie(hs, kuvaus(['Pitkät kävyt roikkuvat.', 'Neulaset ovat pareittain.', 'Siinä on siniset marjat.']), 3, { ...o, min: 74, max: 108 }), () => c.relie(hm, maara, 3, { ...o, min: 74, max: 108 }), () => c.relie('Mikä oksa kuuluu puuhun? Yhdistä viivalla.', takaisin, 3, { lw: 240, rw: 310, min: 74, max: 108 })])(), c.dessine('Piirrä oksa, jonka löysit.', '', { min: 130, max: 260 })];
      if (lv === 2) return [...(c.no % 2 ? [c.relie(hk, kv, 3, { ...o, min: 62, max: 90 }), c.relie(ho, ko, 3, { ...o, min: 62, max: 90 })] : [c.relie(hm, maara, 3, { ...o, min: 62, max: 90 }), c.relie(hs, kuvaus(['Neulaset ovat lyhyitä.', 'Käpy on pieni ja pyöreä.', 'Se on usein matala pensas.']), 3, { ...o, min: 62, max: 90 })]), c.q('Mikä minä olen? Rastita.', q, 1)];
      return [c.tri('Lue. Kuusi, mänty vai kataja? Rastita.', ['kuusi', 'mänty', 'kataja'], S, 6, { sizes: [2, 2, 2], min: 50, max: 78 }), c.ecris('Mistä tunnet kuusen? Kirjoita.', 2, 'Kuusen tunnen siitä, että')];
    } });

  P.push({ id: 'G1-769', per: 1, title: 'Sienet: mitä saat tehdä?', but: 'Nimetä sienen osat ja toimia turvallisesti, kun löytää sienen.',
    ins: ['Kirjoita osan kirjain. Onko se viisasta? Ympyröi.', 'Kirjoita osan kirjain. Mitä sinä teet? Rastita.', 'Kirjoita sana viereen. Kirjoita O (oikein) tai V (väärin). Kirjoita ohje.'],
    how: 'Katsokaa lakin alle pienellä peilillä. Näin näette heltat tai pillit poimimatta sientä. Luokassa voitte tutkia kaupan herkkusientä.',
    know: 'Sieni ei ole kasvi eikä eläin. Maan alla kasvaa pitkiä, ohuita rihmoja. Se, minkä näemme, on sienen itiöemä. Sienet hajottavat vanhoja lehtiä ja puuta. Tateilla on lakin alla pillit, ei helttoja.',
    safe: 'Valkokärpässieni on tappavan myrkyllinen ja näyttää ruokasieneltä. Aikuinen tuntee sienet ja päättää, mitä poimitaan. Jos lapsi on maistanut tuntematonta sientä, soita heti Myrkytystietokeskukseen, puh. 0800 147 111. Jos lapsi voi huonosti, soita 112. Ota sieni talteen.',
    lv: (lv, c) => {
      const NO = { lakki: 'hatten', jalka: 'stilken', heltat: 'skivene', 'maan alla kasvavat rihmat': 'trådene i jorda' }, PA = Object.keys(NO).slice(0, lv === 1 ? 3 : 4), L = c.melange(PA), at = Object.fromEntries(L.map((x, i) => [x, 'ABCD'[i]])), atNo = Object.fromEntries(L.map((x, i) => [NO[x], 'ABCD'[i]]));
      const kuva = { ...c.grand('Katso sientä.', 'sieni', [440, 240], () => D.sieni(atNo), { min: [200, 170, 164][lv - 1], max: 250 }), plain: true };
      const ja = [['P:svampvisa', 'Näytän sienen aikuiselle.'], ['k:tvatta', 'Pesen kädet retken jälkeen.'], ['o:lupp', 'Katson sientä suurennuslasilla.'], ['!sopptegning', 'Piirrän sienen.']], nei = [['!fluesopp', 'Maistan sientä.'], ['su/kantarell', 'Vien sienen salaa kotiin.'], ['animals/dog', 'Annan sienen koiralle.'], ['su/karljohan', 'Potkaisen sienen rikki.']];
      const q = [['Pikkuveli pistää sienen suuhun. Mitä teet?', 'Huudan heti aikuisen apuun.', ['Odotan, mitä tapahtuu.', 'Annan hänelle vettä enkä kerro kenellekään.']], ['Löydät punaisen sienen, jossa on valkoisia pilkkuja. Mitä teet?', 'Katson ja piirrän sen.', ['Otan siitä pienen palan.', 'Otan sen mukaan eväsrasiaan.']], ['Lapsi on syönyt sientä. Mitä aikuisen pitää saada tietää?', 'miltä sieni näytti', ['kuka löysi sienen ensin', 'missä eväät syötiin']]];
      const oik = ['Osa sienistä on myrkyllisiä.', 'Lakki on sienessä ylimpänä.', 'Sienellä on rihmoja maan alla.', 'Valkokärpässieni on myrkyllinen.'], vaa = ['Kaikkia sieniä voi syödä.', 'Lakki on sienessä alimpana.', 'Sieni on eläin.', 'Myrkyllisen sienen tuntee aina mausta.'];
      const kir = (o) => c.lettres('Mikä kirjain on osan kohdalla? Kirjoita.', PA.map((t) => [t, at[t]]), o);
      if (lv === 1) return [kuva, kir({ cols: 3, min: 46, max: 56 }), c.vf('Onko se viisasta? Rastita.', ja, nei, 3, { labels: ['kyllä', 'ei'], min: 58, max: 76 })];
      if (lv === 2) return [kuva, kir({ min: 44, max: 50 }), c.q('Mitä sinä teet? Rastita.', q, 2, { stack: true })];
      return [kuva, c.mots('Kirjoita osan nimi. Sanat: lakki, jalka, heltat, rihmat.', 'ABCD'.split('').map((l, i) => ['', l, L[i].split(' ').pop()]), 4, { cols: 2, min: 48, fixe: true, nobank: true }), c.vf('Oikein vai väärin? Rastita.', oik, vaa, 3, { min: 42, max: 50 }), c.ecris('Kirjoita kaverille hyvä ohje sienistä.', 2, 'Muista, että')];
    } });

  P.push({ id: 'G1-753', per: 1, title: 'Miten metsän eläimet valmistautuvat talveen?', but: 'Kertoa, miten Suomen metsien eläimet selviävät talvesta.',
    ins: ['Nukkuuko eläin vai onko se hereillä talvella? Rastita. Piirrä.', 'Nukkuuko eläin vai onko se hereillä? Rastita. Mitä se tekee? Yhdistä viivalla.', 'Kuka se on? Kirjoita. Kirjoita O (oikein) tai V (väärin). Kirjoita eläimestä.'],
    how: 'Leikkikää eläimiä: karhu ryömii pesään, orava hakee käpyjä, hirvi syö oksaa. Muut arvaavat, kuka se on.',
    know: 'Siili ja lepakko vaipuvat talvihorrokseen: ruumis jäähtyy ja sydän lyö hyvin hitaasti. Karhu ja mäyrä nukkuvat talviunta. Se on kevyempää, ja eläin voi herätä. Orava on hereillä ja syö talvella varastojaan ja kuusen siemeniä.',
    safe: 'Jos löydätte siilin tai pesän, jättäkää eläin rauhaan.',
    lv: (lv, c) => {
      const nuk = [['forest creatures/bear', 'karhu'], ['forest creatures/hedgehog', 'siili'], ['animals/bat', 'lepakko'], ['forest creatures/badger', 'mäyrä']], her = [['animals/moose', 'hirvi'], ['animals/fox', 'kettu'], ['3:vithare', 'metsäjänis'], ['su/ekorre', 'orava'], ['su/gaupe', 'ilves']];
      const tek = [['3:vithare', 'metsäjänis', '', 'saa valkoisen turkin'], ['su/ekorre', 'orava', '', 'syö ruokaa varastostaan'], ['forest creatures/bear', 'karhu', '', 'nukkuu talviunta pesässä'], ['animals/moose', 'hirvi', '', 'kahlaa pitkillä jaloillaan lumessa'], ['animals/bat', 'lepakko', '', 'roikkuu liikkumatta kolossa'], ['forest creatures/hedgehog', 'siili', '', 'on kerällä lehtien alla']];
      const kuka = [['3:vithare', 'Turkki on nyt valkoinen:', 'jänis'], ['forest creatures/bear', 'Se nukkuu koko talven:', 'karhu'], ['animals/moose', 'Sillä on pitkät jalat ja sorkat:', 'hirvi'], ['animals/fox', 'Se saalistaa lumella:', 'kettu'], ['su/ekorre', 'Se on kerännyt varaston:', 'orava']];
      const oik = ['Metsäjäniksellä on talvella valkoinen turkki.', 'Karhu nukkuu talviunta.', 'Hirvi on hereillä koko talven.', 'Orava kerää syksyllä ruokaa.'], vaa = ['Hirvi nukkuu talviunta pesässä.', 'Siili leikkii lumessa koko talven.', 'Kettu muuttaa talveksi etelään.', 'Orava nukkuu lokakuusta toukokuuhun.'];
      const h = 'Nukkuuko eläin vai onko se hereillä talvella? Rastita.';
      if (lv === 1) return [c.tri(h, [['o:manen', 'nukkuu'], ['o:sol', 'on hereillä']], [nuk, her], 5, { min: 60, max: 78 }), c.dessine('Piirrä eläin lumessa.', '', { min: 140, max: 260 })];
      if (lv === 2) return [c.tri(h, ['nukkuu', 'on hereillä'], [nuk, her], 4, { min: 56, max: 66 }), c.relie('Mitä eläin tekee talvella? Yhdistä viivalla.', tek, 4, { min: 56, max: 72, lw: 240, rw: 340 })];
      return [c.mots('Kuka se on? Kirjoita.', kuka, 3, { min: 60, max: 74 }), c.vf('Oikein vai väärin? Rastita.', oik, vaa, 4, { min: 42, max: 52 }), c.ecris('Valitse eläin. Mitä se tekee talvella?', 2, 'Talvella')];
    } });

  P.push({ id: 'G1-952', per: 1, title: 'Muuttolinnut ja talvehtivat linnut', but: 'Erottaa muuttolinnut linnuista, jotka jäävät meille talveksi.',
    ins: ['Lentääkö lintu etelään vai jääkö se tänne? Rastita. Piirrä lintu.', 'Lentääkö lintu etelään vai jääkö se tänne? Rastita. Miksi? Rastita.', 'Kirjoita linnun nimi. Mikä on oikein? Rastita. Kirjoita linnusta.'],
    how: 'Etsikää koulun pihalta lintuja kerran viikossa ja merkitkää, mitä näette. Milloin västäräkki lähtee? Kuka on täällä vielä, kun lumi tulee?',
    know: 'Muuttolinnut lentävät syksyllä etelään, koska täällä on talvella vähän niiden ruokaa, varsinkin hyönteisiä. Talitiainen, harakka ja punatulkku ovat täällä koko vuoden. Laulujoutsen lähtee vasta, kun vedet jäätyvät. Osa variksista muuttaa, osa jää.',
    lv: (lv, c) => {
      const pois = [['P:svala', 'haarapääsky'], ['P:gok', 'käki'], ['w:sadesarla', 'västäräkki'], ['su/kranich', 'kurki']], jaa = [['w:talgoxe', 'talitiainen'], ['P:blames', 'sinitiainen'], ['!skjaere', 'harakka'], ['w:domherre', 'punatulkku']];
      const kol = [['!etelaan', 'lentää etelään'], ['!snotre', 'jää tänne']];
      const q = [['Miksi pääsky lentää syksyllä pois?', 'Se ei löydä talvella hyönteisiä.', ['Sen poikaset asuvat etelässä.', 'Se pelkää pimeää.']], ['Mitä talitiainen syö talvella?', 'siemeniä lintulaudalta', ['pieniä kaloja', 'veden päällä lentäviä hyttysiä']], ['Milloin västäräkki palaa Suomeen?', 'keväällä', ['jouluksi', 'kun lunta on eniten']], ['Minkä linnun näemme pihalla tammikuussa?', 'harakan', ['pääskyn', 'käen']]];
      if (lv === 3) q.push(['Milloin laulujoutsen lähtee?', 'kun järvet jäätyvät', ['kun koulu alkaa', 'kun päivä on pisin']]);
      const nimi = [['!skjaere', '', 'harakka'], ['w:talgoxe', '', 'talitiainen'], ['w:domherre', '', 'punatulkku'], ['P:svala', '', 'pääsky'], ['P:gok', '', 'käki'], ['w:sadesarla', '', 'västäräkki']];
      const h = 'Mitä lintu tekee, kun talvi tulee? Rastita.';
      if (lv === 1) return [c.tri(h, kol, [pois, jaa], 5, { min: 60, max: 80 }), c.dessine('Piirrä lintu, jonka olet nähnyt koulun lähellä.', '', { min: 140, max: 250 })];
      if (lv === 2) return [c.tri(h, kol, [pois, jaa], 4, { min: 56, max: 66 }), c.q('Mikä on oikein? Rastita.', q, 2, { stack: true })];
      return [c.mots('Mikä lintu se on? Kirjoita nimi.', nimi, 4, { cols: 2, min: 58, max: 74 }), c.q('Mikä on oikein? Rastita.', q, 2, { stack: true }), c.ecris('Valitse lintu. Lentääkö se pois vai jääkö se tänne? Kirjoita.', 2, '')];
    } });

  /* ---- pack for a trip: the weather decides the clothes */
  const SAA = { sol: ['weather/sun', 'Aurinko paistaa. Lämmintä on 18 astetta.', 'aurinko'], regn: ['weather/rainy', 'Sataa ja tuulee. Lämmintä on 8 astetta.', 'sade'], sno: ['winter/snowflake', 'Sataa lunta. Pakkasta on 4 astetta.', 'pakkanen'] };
  const VAA = { sol: [['w:keps', 'lippis'], ['clothing/t-shirt', 't-paita'], ['w:gympaskor', 'lenkkarit'], ['w:shorts', 'shortsit']], regn: [['w:regnstall', 'kuravaatteet'], ['w:stovlar', 'kumisaappaat'], ['w:sydvast', 'sydvesti']], sno: [['w:mossvant', 'pipo ja lapaset'], ['w:overall', 'toppahaalari'], ['w:vinterskor', 'talvikengät'], ['winter/scarf', 'kaulaliina']] };
  const REP = [['su/trinkflasche', 'vesipullo'], ['w:matlada', 'eväät'], ['w:sittdyna', 'istuinalusta'], ['w:strumpor', 'kuivat sukat'], ['clothing/raincoat', 'sadetakki']], KOTI = [['around the house/pillow', 'tyyny'], ['kitchen tools/pot', 'kattila'], ['furniture/lamp', 'lamppu'], ['w:laptop', 'tietokone'], ['around the house/television', 'televisio']];
  P.push({ id: 'G1-018', per: 1, title: 'Retkireppu: mitä puen ja pakkaan?', but: 'Valita vaatteet sään mukaan ja pakata reppu retkelle.',
    ins: ['Mitä puet? Rastita kolme. Mitä pakkaat reppuun? Rastita neljä.', 'Mihin säähän vaate sopii? Rastita. Mitä pakkaat reppuun? Rastita neljä.', 'Mihin säähän vaate sopii? Rastita. Kirjoita 1, 2 ja 3. Vastaa kysymykseen.'],
    how: 'Lukekaa ensin sää. Miettikää, mitä jokainen vaate tekee: pitääkö se sateen poissa, lämmittääkö se vai suojaako se auringolta?',
    know: 'Kun vaatteita on monta kerrosta, niitä on helppo vähentää tai lisätä. Lähimpänä ihoa on vaate, joka pitää ihon kuivana, sen päällä lämmin vaate ja päällimmäisenä vaate, joka pitää tuulen ja sateen poissa.',
    safe: 'Tarkistakaa sää retkiaamuna. Koululla voi olla lainavaatteita, jos jonkun reppu on vajaa. Älä kommentoi, mitä keneltäkin puuttuu.',
    lv: (lv, c) => {
      const kaikki = ['sol', 'regn', 'sno'], reppu = (r, w, o) => c.coche(`Mitä pakkaat retkireppuun? Rastita ${['', '', '', 'kolme', 'neljä'][r]}.`, lv === 1 && c.no === 1 ? REP.slice(0, 4) : REP, KOTI, r, w, o);
      if (lv === 1) { const v = c.un(['sol', 'regn', 'sno', 'regn', 'sno']), muu = v === 'sol' ? VAA.sno : v === 'sno' ? VAA.sol : [VAA.sol[1], VAA.sol[3], VAA.sno[1], VAA.sno[2]]; return [c.lis('Millainen sää on?', SAA[v][1], SAA[v][0], { size: 66 }), c.coche('Mitä puet? Rastita kolme.', VAA[v], muu, 3, 2, { cols: 5, min: 140, max: 200 }), reppu(4, 2, { cols: 3, min: 90, max: 140 })]; }
      if (lv === 2) { const two = c.un([['sol', 'regn'], ['regn', 'sno'], ['sno', 'sol'], ['regn', 'sol'], ['sno', 'regn']]); return [c.tri('Mihin säähän vaate sopii? Rastita.', two.map((k) => [SAA[k][0], SAA[k][2]]), two.map((k) => VAA[k]), 5, { min: 56, max: 66, colW: 130 }), reppu(4, 2, { cols: 6, min: 130, max: 170 })]; }
      const KER = [['w:linne', 'aluspaita'], ['clothing/sweater', 'villapaita'], ['clothing/jacket', 'takki']];
      return [c.tri('Mihin säähän vaate sopii? Rastita.', kaikki.map((k) => [SAA[k][0], SAA[k][2]]), kaikki.map((k) => VAA[k]), 3, { min: 54, max: 62, colW: 100 }), c.ordre('Pakkasta on 4 astetta. Mitä puet ensin? Kirjoita 1, 2 ja 3.', KER, { min: 130, max: 170 }), c.ecris('Mikä tavara on hyvä ottaa retkelle? Miksi?', 2, '')];
    } });

  const KAYNTI = [['Syyskuu', 'syyskuussa'], ['Tammikuu', 'tammikuussa'], ['Huhtikuu', 'huhtikuussa'], ['Toukokuu', 'toukokuussa'], ['Oma käynti', 'tänään']];
  P.push({ id: 'G1-011', per: 1, title: 'Oma tutkimusruutu: sama paikka neljä kertaa vuodessa', but: 'Tutkia samaa paikkaa eri vuodenaikoina ja verrata havaintoja.',
    ins: ['Piirrä ruutu juuri sellaisena kuin se on. Rastita, mitä löydät.', 'Täytä päivä, piirrä ruutu ja rastita. Kirjoita virke loppuun.', 'Täytä päivä ja lämpötila, piirrä ja rastita. Kirjoita muutoksesta.'],
    how: 'Merkitkää narulla neliömetrin ruutu lähelle koulua, mieluiten puun tai pensasaidan viereen. Käykää siellä neljä kertaa: syyskuussa, tammikuussa, huhtikuussa ja toukokuussa. Jokaiselle käynnille on oma sivu ja lisäksi yksi ylimääräinen.',
    know: 'Lapset piirtävät sen, minkä näkevät, eivät sitä, minkä muistavat. Ripustakaa sivut vierekkäin: silloin muutokset näkyvät. Tammikuussa voitte mitata lumen syvyyden viivaimella. Pohjoisessa ruutu on usein lumen alla vielä huhtikuussa.',
    safe: 'Sopikaa rajat ennen lähtöä. Pikkueläimet saavat jäädä ruutuun.',
    lv: (lv, c) => {
      const i = (c.no - 1) % 5, [kk, ssa] = KAYNTI[i], F = [['su/pflanze-margerite', 'kukka'], ['su/bjorklov', 'lehti maassa'], ['o:pinne', 'tikku'], ['w:sten', 'kivi'], ['forest creatures/earthworm', 'mato'], ['insects and bugs/snail', 'kotilo'], ['winter/snowflake', 'lumi'], ['camping/pinecone', 'käpy']];
      const lista = c.melange(F).slice(0, lv === 1 ? 6 : 8), plain = (p) => ({ ...p, plain: true });
      const kentta = (rows) => plain(c.art('', () => `<div style="display:flex;gap:16px">${rows.map(([l, w]) => K.K.fieldRow(l, w, 44)).join('')}</div>`, { min: 48 }));
      const piirra = plain(c.dessine(`${kk}: piirrä ruutu sellaisena kuin se on.`, '', { min: 170, max: lv === 1 ? 340 : 260 })), rasti = plain(c.liste('Mitä löydät? Rastita.', lista, { cols: lv === 1 ? 3 : 4, min: 62, max: 84 }));
      if (lv === 1) return [piirra, rasti];
      if (lv === 2) return [kentta([['Päivä:', 330]]), piirra, rasti, plain(c.ecris('Kirjoita virke loppuun.', 2, c.vaih(['Ensi kerralla ruudussa on ehkä', 'Syksyn jälkeen ruudusta on kadonnut', 'Talven jälkeen ruutuun on tullut', 'Kevään aikana ruudussa on muuttunut', 'Viime kerran jälkeen'])))];
      return [kentta([['Päivä:', 330], ['Astetta:', 329]]), piirra, rasti, plain(c.ecris(c.vaih(['Mikä ruudussa voi muuttua talveen mennessä? Kirjoita.', 'Mikä ruudusta on kadonnut syksyn jälkeen? Kirjoita.', 'Mitä uutta ruutuun on tullut talven jälkeen? Kirjoita.', 'Miten ruutu on muuttunut syksystä kevääseen? Kirjoita.', 'Mikä ruudussa on muuttunut viime kerrasta? Kirjoita.']), 2, ''))];
    } });

  return P;
};
