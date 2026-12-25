/**
 * _fi-world-1-f.js: 1. luokka, ympäristöoppi, maaliskuu: Miten se toimii? (tekniikka, aineet, ääni, keksintö).
 */
'use strict';
module.exports = (K) => {
  const P = [];

  P.push({ id: 'G1-013', per: 3, title: 'Miten se aukeaa? Sarana, lukko ja vetoketju', but: 'Tutkia, mikä osa auttaa avaamaan ja sulkemaan tavaroita.',
    ins: ['Mikä osa siihen kuuluu? Yhdistä viivalla. Miten avaat sen? Rastita.', 'Mikä osa siihen kuuluu? Yhdistä viivalla. Mitä tapahtuu? Rastita.', 'Mikä osa se on? Kirjoita. Miten se toimii? Rastita. Piirrä.'],
    how: 'Kulkekaa luokassa ja avatkaa ja sulkekaa tavaroita hitaasti. Katsokaa, mikä osa liikkuu. Vetoketjua voi tutkia suurennuslasilla.',
    know: 'Sarana antaa oven kääntyä. Vetoketjun hampaat tarttuvat toisiinsa, kun vedin liukuu. Tarranauhan toisella puolella on pieniä koukkuja ja toisella silmukoita. Kierrekorkki seuraa pullon suun kierteitä. Repun solki naksahtaa kiinni ja aukeaa painamalla.',
    safe: 'Varokaa sormia oven saranapuolella.',
    lv: (lv, c) => {
      const R = [['w:dorr', 'ovi', 'w:gangjarn', 'sarana'], ['w:jackzip', 'takki', 'w:kuggar', 'vetoketju'], ['w:kardsko', 'kenkä', 'w:krokar', 'tarranauha'], ['w:skruvflaska', 'pullo', 'w:ganga', 'kierrekorkki'], ['w:ryggsack', 'reppu', 'w:spanne', 'solki'], ['toys/bicycle', 'pyörä', 'around the house/lock', 'lukko']].map((x) => [...x, x[1], x[3]]);
      const q = [['Miten avaat pullon?', 'Kierrän korkkia.', ['Vedän vedintä alaspäin.', 'Painan solkea sivuilta.']], ['Millä avaat lukon?', 'avaimella', ['korkilla', 'langalla']], ['Mikä osa antaa oven kääntyä?', 'sarana', ['kynnys', 'ikkuna']], ['Mitä kuulet, kun avaat tarranauhan?', 'ritinää', ['soittoa', 'veden solinaa']], ['Miten avaat takin vetoketjun?', 'Vedän vetimen alas.', ['Kierrän sitä ympäri.', 'Painan nappia.']]];
      const osat = [['w:gangjarn', 'Oven kääntyvä osa on', 'sarana'], ['w:kuggar', 'Takin edessä on', 'vetoketju'], ['w:spanne', 'Repussa naksahtaa', 'solki'], ['around the house/lock', 'Pyörässä on', 'lukko'], ['w:krokar', 'Kengässä on', 'tarranauha']];
      const JOS = [['Pullon korkki jää auki. Mitä voi tapahtua?', 'Vesi valuu ulos.', ['Pullo menee lukkoon.', 'Vesi jäätyy pullossa.']], ['Pyörän lukko jää auki. Mitä voi tapahtua?', 'Joku vie pyörän.', ['Pyörä ei enää liiku.', 'Renkaat tyhjenevät.']], ['Repun solki jää auki. Mitä voi tapahtua?', 'Tavaroita putoaa.', ['Reppu tulee täyteen.', 'Reppu menee lukkoon.']], ['Tarranauha on täynnä nukkaa. Mitä tapahtuu?', 'Kenkä ei pysy kiinni.', ['Kenkä tulee liian pieneksi.', 'Kenkä pysyy tiukemmin kiinni.']], ['Takin vetoketju on rikki. Mitä tapahtuu?', 'Takki jää auki.', ['Takki tulee lämpimämmäksi.', 'Takki menee lukkoon.']]];
      if (lv === 1) return [c.relie('Mikä osa siihen kuuluu? Yhdistä niin, että jokainen osa saa parin.', R.slice(0, 5), 4, { min: 76, max: 104, lw: 230, rw: 290 }), c.q('Miten avaat sen? Rastita.', q, 1, { max: 90 })];
      if (lv === 2) return [c.relie('Mikä osa siihen kuuluu? Yhdistä niin, että jokainen osa saa parin.', R, 6, { min: 54, max: 66, lw: 230, rw: 290 }), c.q('Mitä tapahtuu? Rastita.', JOS, 1, { max: 90 })];
      return [c.mots('Mikä osa se on? Kirjoita.', osat, 4, { min: 52, max: 62 }), c.q('Miten se toimii? Rastita.', q, 1), c.dessine('Piirrä eväsrasia, jonka saa helposti auki kylmillä sormilla.', '', { min: 120, max: 230 })];
    } });

  P.push({ id: 'G1-898', per: 3, title: 'Kova, pehmeä, sileä vai karhea?', but: 'Tunnustella esineitä ja lajitella niitä ominaisuuden mukaan.',
    ins: ['Onko se pehmeä vai kova? Rastita. Etsi luokasta esineitä ja piirrä.', 'Onko se pehmeä vai kova? Rastita. Onko se sileä vai karhea? Rastita.', 'Sileä vai karhea? Rastita. Mieti ja rastita. Kirjoita yhdestä esineestä.'],
    how: 'Pankaa esineitä pussiin. Lapsi tunnustelee katsomatta ja sanoo yhden sanan: pehmeä, kova, sileä tai karhea. Lajitelkaa sitten samat esineet kahdella tavalla.',
    know: 'Ominaisuus kertoo, millainen esine on: pehmeä, kova, sileä, karhea, painava tai kevyt. Samalla esineellä voi olla monta ominaisuutta. Lasi on sekä kova että sileä.',
    lv: (lv, c) => {
      const peh = [['!ull', 'villa'], ['w:kudde', 'tyyny'], ['2:ullvante', 'lapanen'], ['toys/teddy_bear', 'nalle'], ['!bomull', 'pumpuli']], kov = [['w:sten', 'kivi'], ['!nokkel', 'avain'], ['around the house/hammer', 'vasara'], ['2:planka', 'lauta'], ['around the house/spoon', 'lusikka']];
      const sil = [['su/glas', 'lasi'], ['around the house/mirror', 'peili'], ['around the house/plate', 'lautanen'], ['2:isbit', 'jääpala']], kar = [['1:ecorce', 'kaarna'], ['!sandpapir', 'hiekkapaperi'], ['camping/pinecone', 'käpy'], ['!doermatte', 'ovimatto']];
      const pk = (n, a, b) => c.tri('Onko se pehmeä vai kova? Rastita.', ['pehmeä', 'kova'], [peh, kov], n, { min: a, max: b, colW: 84 }), sk = (n, a, b) => c.tri('Onko se sileä vai karhea? Rastita.', ['sileä', 'karhea'], [sil, kar], n, { min: a, max: b, colW: 84 });
      const q = [['Kolme esinettä on pehmeitä. Mikä ei kuulu joukkoon?', 'naula', ['tyyny', 'villa', 'nalle']], ['Kolme esinettä on kovia. Mikä ei kuulu joukkoon?', 'kaulaliina', ['kivi', 'vasara', 'avain']], ['Kolme esinettä on sileitä. Mikä ei kuulu joukkoon?', 'kaarna', ['peili', 'lasi', 'jääpala']], ['Kolme esinettä on karheita. Mikä ei kuulu joukkoon?', 'peili', ['kaarna', 'hiekkapaperi', 'käpy']]];
      if (lv === 1) return [pk(4, 64, 84), c.dessine('Etsi luokasta esineitä. Piirrä ne oikealle puolelle.', ['pehmeä', 'kova'], { min: 180, max: 300 })];
      if (lv === 2) return [pk(4, 56, 64), sk(4, 56, 64)];
      return [sk(3, 54, 62), c.q('Mieti ja rastita.', q, 3), c.ecris('Valitse yksi esine. Kirjoita siitä kaksi ominaisuutta.', 1, 'Esine on')];
    } });

  P.push({ id: 'G1-012', per: 3, title: 'Pullon ja tölkin matka: panttikone', but: 'Seurata tölkin matkaa ja tietää, mistä saa pantin.',
    ins: ['Mitä tapahtuu ensin? Kirjoita 1, 2 ja 3. Mistä saa pantin? Rastita kolme.', 'Kirjoita 1–5. Mistä saa pantin? Rastita kolme. Laske pantit.', 'Laske pantit. Kirjoita O (oikein) tai V (väärin). Kirjoita vastaukset.'],
    how: 'Tuokaa luokkaan muutama tyhjä, puhdas tölkki ja pullo. Etsikää pantin suuruus etiketistä. Leikkikää kauppaa: yksi on panttikone ja maksaa pantin leikkirahalla, 10 ja 5 sentin kolikoilla.',
    know: 'Tölkin pantti on 15 senttiä, pienen muovipullon 20 senttiä, ison muovipullon 40 senttiä ja lasipullon 10 senttiä. Panttikone lukee viivakoodin, joten tölkkiä ei saa rutistaa. Metallista tehdään uusia tölkkejä ja muovista uusia pulloja.',
    safe: 'Terävät ja rikkinäiset pakkaukset jätetään aikuiselle. Lapset eivät kaiva pulloja roska-astioista: siellä voi olla teräviä esineitä.',
    lv: (lv, c) => {
      const S = [['w:tomburk', 'Tyhjennän tölkin.'], ['su/pantautomat', 'Vien pakkaukset koneeseen.'], ['w:lastbil', 'Kuorma-auto hakee ne.'], ['w:smaltugn', 'Metalli sulatetaan.'], ['w:laskburk', 'Siitä tehdään uusi tölkki.']];
      const on = [['w:laskburk', 'juomatölkki'], ['w:petliten', 'pieni muovipullo'], ['w:petstor', 'iso muovipullo']], ei = [['w:mjolk', 'maitopurkki'], ['w:glasburk', 'hillopurkki'], ['w:konserv', 'säilyketölkki'], ['w:tub', 'voidetuubi']];
      const panti = (n, a, b) => c.coche('Mistä saa pantin? Rastita kolme.', on, ei, 3, 3, { cols: n, min: a, max: b, figMax: n > 3 ? 78 : 88 });
      const AR = { t: ['w:laskburk', 15], p: ['w:petliten', 20], i: ['w:petstor', 40] };
      const taulu = K.rule('Pantti: tölkki 15 senttiä, pieni pullo 20 senttiä, iso pullo 40 senttiä.');
      const kassi = (id, nro) => { const x = id.split('').map((k) => AR[k]), sum = x.reduce((a, y) => a + y[1], 0); return `<div class="l2-card" style="flex:1 1 0;display:flex;align-items:center;gap:6px;padding:0 12px;min-width:0">${x.map((y, i) => K.S.fig(c.fig(y[0]), 62, i)).join('')}<span class="s1-word" data-dk-box style="font-size:22px;margin-left:auto">=</span><div data-c3-item="p${nro}" data-c3-key="${sum}">${K.N.S.numBox(48)}</div><span class="s1-word" data-dk-box style="font-size:18px">senttiä</span></div>`; };
      const sum = (id) => id.split('').reduce((a, k) => a + AR[k][1], 0);
      const lasku = (L, rows) => c.art('Paljonko pantista saa? Laske ja kirjoita.', (px) => { const h = Math.floor((px - 6 * (rows - 1)) / rows); return `<div style="display:flex;flex-direction:column;gap:6px;width:675px">${rows === 1 ? `<div style="display:flex;gap:10px;height:${h}px">${L.map((x, i) => kassi(x, i + 1)).join('')}</div>` : L.map((x, i) => `<div style="display:flex;height:${h}px">${kassi(x, i + 1)}</div>`).join('')}</div>`; }, { min: rows * 78, max: rows * 92, key: L.map((x, i) => `${i + 1}: ${sum(x)} senttiä`).join(' · '), words: L });
      const L2 = [['pp', 'ip'], ['ii', 'tp'], ['tt', 'pp'], ['pi', 'tt'], ['pt', 'ii']][(c.no - 1) % 5], L3 = [['pip', 'ttp'], ['iip', 'tpt'], ['ppp', 'iti'], ['ipi', 'ptt'], ['ttt', 'ppi']][(c.no - 1) % 5];
      const vf = (n) => c.vf('Oikein vai väärin? Rastita.', ['Panttikone lukee viivakoodin.', 'Pullon pitää olla tyhjä, kun sen palauttaa.', 'Vanhasta tölkistä tehdään uusi.', 'Kaupasta saa rahaa, kun palauttaa pulloja.'], ['Lasinen hillopurkki kuuluu panttikoneeseen.', 'Maitopurkista saa pantin.', 'Tölkistä saa enemmän rahaa kuin isosta pullosta.', 'Panttikone maksaa täysistä pulloista.'], n, { min: 42, max: 50 });
      if (lv === 1) return [c.ordre('Mitä tapahtuu ensin? Kirjoita 1, 2 ja 3.', [S[0], S[1], S[4]], { max: 230 }), panti(3, 104, 150)];
      if (lv === 2) return [c.ordre('Mitä tapahtuu ensin? Kirjoita 1–5.', S, { cols: 5, max: 200 }), panti(6, 116, 150), taulu, lasku(L2, 1)];
      return [taulu, lasku(L3, 2), vf(4), c.ecris('Mitä vanhasta pullosta voi tulla?', 1, 'Pullosta voi tulla'), c.ecris('Miksi tölkkiä ei saa rutistaa?', 1, '')];
    } });

  P.push({ id: 'G1-626', replaces: true, per: 3, title: 'Äänipisteet: tunnetko värähtelyn?', but: 'Huomata, että jokin värähtelee, kun syntyy ääni.',
    ins: ['Kokeile. Rastita, mitä huomasit. Piirrä yksi piste.', 'Kokeile ja rastita. Mitä tapahtuu? Rastita.', 'Kokeile ja rastita. Mitä tapahtuu? Rastita. Kirjoita.'],
    how: 'Tehkää työpisteitä: kuminauhoja laatikon ympärille, viivain pöydän reunalle, riisiä rummun päälle, triangeli ja käsi kurkulla, kun hyräilee. Jokainen ryhmä on pisteessä kaksi minuuttia.',
    know: 'Ääni syntyy, kun jokin värähtelee eli liikkuu hyvin nopeasti edestakaisin. Kun värähtely pysäytetään kädellä, ääni loppuu.',
    safe: 'Ei lyödä kovaa eikä huudeta kenenkään korvaan. Kuminauhaa ei ammuta.',
    lv: (lv, c) => {
      const S = [['P:gummilada', 'kuminauhat laatikon ympärillä'], ['!linjalbord', 'viivain pöydän reunalla'], ['!ristromme', 'riisiä rummun päällä'], ['!nynne', 'hyräily, käsi kurkulla'], ['!triangel', 'triangeli']];
      const ark = (k, a, b) => c.ark('Mitä huomasit? Rastita.', c.prends(S, k), [['body parts/hand', 'tunsin'], ['body parts/eye', 'näin'], ['body parts/ear', 'kuulin']], { min: a, max: b });
      const q = [['Milloin kuminauha soi?', 'kun se värähtelee', ['kun se on paikallaan', 'kun se katkeaa']], ['Lyöt rumpua. Mitä riisille tapahtuu?', 'Se hyppii.', ['Se pysyy paikallaan.', 'Se tarttuu kalvoon.']], ['Tartut kädellä soivaan triangeliin. Mitä äänelle tapahtuu?', 'Se loppuu.', ['Se voimistuu.', 'Se pysyy samana.']], ['Hyräilet. Missä tunnet värähtelyn?', 'kurkussa', ['polvissa', 'varpaissa']]];
      if (lv === 1) return [ark(3, 66, 92), c.dessine('Piirrä piste, josta pidit eniten.', '', { min: 200, max: 330 })];
      if (lv === 2) return [ark(4, 66, 80), c.q('Mitä tapahtuu? Rastita.', q, 2)];
      return [ark(4, 62, 66), c.q('Mitä tapahtuu? Rastita.', q, 1), c.ecris('Mikä värähteli eniten? Kerro.', 2, 'Eniten värähteli')];
    } });

  P.push({ id: 'G1-628', replaces: true, per: 3, title: 'Purkkipuhelin: kuuletko minut?', but: 'Tehdä purkkipuhelin ja kokeilla, milloin ääni kuuluu parhaiten.',
    ins: ['Mitä teet ensin? Kirjoita 1, 2 ja 3. Lue ja rastita. Piirrä.', 'Kirjoita 1, 2 ja 3. Kirjoita O (oikein) tai V (väärin). Mittaa naru.', 'Kirjoita O (oikein) tai V (väärin). Rastita. Mittaa ja kirjoita.'],
    how: 'Tarvitsette kaksi pahvimukia ja viisi metriä narua. Kävelkää niin kauas toisistanne, että naru kiristyy. Toinen puhuu hiljaa, toinen kuuntelee. Vaihtakaa.',
    know: 'Puhujan ääni saa mukin pohjan värähtelemään. Värähtely kulkee narua pitkin toiseen mukiin. Narun pitää olla kireällä, eikä se saa koskettaa mitään.',
    safe: 'Aikuinen tekee reiät. Käyttäkää pahvimukeja, ei teräviä peltipurkkeja. Narua ei kierretä kaulaan, eikä mukiin huudeta.',
    lv: (lv, c) => {
      const S = c.no % 2 ? [['!bt1', 'Aikuinen tekee mukin pohjaan reiän.', 'reikä'], ['!bt2', 'Pujotan narun ja teen solmun.', 'solmu'], ['!purkkipuhe', 'Puhumme vuorotellen ja kuuntelemme.', 'puhumme']] : [['!kaksimukia', 'Otamme kaksi mukia ja narun.', 'otamme'], ['!bt2', 'Kiinnitämme narun mukeihin.', 'kiinnitämme'], ['!purkkipuhe', 'Kokeilemme puhelinta.', 'kokeilemme']], st = c.ordre('Mitä teet ensin? Kirjoita 1, 2 ja 3.', S, { max: 210 });
      const paras = c.coche('Milloin kuulet parhaiten? Rastita yksi kuva.', [['2:burkspant', 'Naru on kireällä.']], [['2:burkslak', 'Naru on löysällä.'], ['2:burkstol', 'Naru koskee tuoliin.']], 1, 2, { cols: 3, min: 130, max: 180 });
      const toka = [null, ['Kaveri menee kulman taakse. Mitä narulle tapahtuu?', 'Se koskee seinään.', ['Se katkeaa heti.', 'Se kiristyy itsestään.']], ['Naru koskee oveen. Mitä tapahtuu?', 'Ääni ei kuulu kunnolla.', ['Ääni voimistuu.', 'Naru lämpenee.']], ['Molemmat puhuvat yhtä aikaa. Mitä tapahtuu?', 'Kumpikaan ei kuule toista.', ['Naru katkeaa.', 'Kummankin ääni voimistuu.']], ['Kaveri pitää kiinni narun keskeltä. Mitä värinälle tapahtuu?', 'Se pysähtyy.', ['Se voimistuu.', 'Se muuttuu valoksi.']]];
      const kakkos = (k) => { const x = toka[(c.no - 1 + k) % 5]; return x ? c.q('Lue ja rastita.', [x], 1, { max: 150 }) : paras; };
      const s = ['Purkkipuhelin toimii ilman sähköä.', 'Naru vie värinän mukista toiseen.', 'Mukin pohja värähtelee.', 'Hiljainenkin puhe voi kuulua.'], u = ['Purkkipuhelin toimii parhaiten ilman narua.', 'Löysä naru kuljettaa ääntä parhaiten.', 'Purkkipuhelin tarvitsee pariston.', 'Purkkipuhelin toimii vain huutamalla.'];
      const mitta = c.mots('Mittaa naru mittanauhalla.', [['', 'Narun pituus metreinä:', '']], 1, { nobank: true, min: 52, max: 60 }); mitta.key = 'ryhmän oma mittaus';
      if (lv === 1) return [st, kakkos(0), c.dessine('Piirrä purkkipuhelimesi.', '', { min: 110, max: 330 })];
      if (lv === 2) return [st, c.vf('Oikein vai väärin? Rastita.', s, u, 4, { min: 44, max: 56 }), mitta];
      return [c.vf('Oikein vai väärin? Rastita.', s, u, 3, { min: 42, max: 52 }), kakkos(2), mitta, c.ecris('Mitä saitte selville?', 2, 'Kuulimme parhaiten, kun')];
    } });

  P.push({ id: 'G1-975', per: 3, title: 'Oma keksintöni', but: 'Keksiä ratkaisu pieneen arjen ongelmaan ja kertoa, miten se toimii.',
    ins: ['Mikä auttaa? Yhdistä viivalla. Valitse ongelma ja piirrä keksintö.', 'Mikä auttaa? Yhdistä viivalla. Piirrä keksintö. Kirjoita siitä.', 'Valitse ongelma. Piirrä keksintösi. Kirjoita sen nimi ja mitä se tekee.'],
    how: 'Etsikää ensin arjen pieniä ongelmia: Mikä harmittaa? Lapset piirtävät ja kertovat sitten parille, mitä osat tekevät. Rakentakaa keksintö kierrätysmateriaalista, jos ehditte.',
    know: 'Keksinnön ei tarvitse olla kone. Se voi olla nimilappu lapasessa. Hyvä keksintö muuttuu paremmaksi, kun sitä kokeilee.',
    lv: (lv, c) => {
      const R = [['!votteborte', 'Lapanen katoaa.', '!nimilappu', 'nimilappu'], ['6:laitrenverse', 'Maito kaatuu.', '!kopplokk', 'muki, jossa on kansi'], ['!tungsekk', 'Reppu on painava.', '!hjulsekk', 'pyörät ja kahva'], ['su/barn-morkt', 'Koulutie on pimeä.', 'su/refleks', 'heijastin']].map((x) => [...x, x[1], x[3]]);
      const ON = [['!votteborte', 'Lapanen katoaa.'], ['6:laitrenverse', 'Maito kaatuu.'], ['!tungsekk', 'Reppu on painava.'], ['su/barn-morkt', 'Koulutie on pimeä.'], ['!vaatsko', 'Kenkä kastuu.'], ['!blyanttrill', 'Kynä vierii lattialle.']];
      if (lv === 1) return [c.relie('Mikä auttaa? Yhdistä viivalla.', R, 3, { min: 74, max: 92 }), c.choix('Valitse ongelma. Rastita.', c.prends(ON, 2), { cols: 2, max: 150 }), c.dessine('Piirrä keksintö, joka auttaa.', '', { min: 160, max: 280 })];
      if (lv === 2) return [c.relie('Mikä auttaa? Yhdistä viivalla.', R, 4, { min: 62, max: 70 }), c.dessine(`${c.un(['Kenkä kastuu.', 'Kynä vierii lattialle.', 'Pipo katoaa.', 'Haalari on märkä.', 'Jäätelö sulaa liian nopeasti.'])} Piirrä keksintö, joka auttaa. Piirrä kaksi nuolta.`, '', { min: 170, max: 290 }), c.ecris('Mikä keksintösi nimi on?', 1, 'Sen nimi on')];
      return [c.choix('Valitse ongelma tai keksi oma.', c.prends(ON, 3), { cols: 3, max: 130 }), c.dessine('Piirrä keksintö. Näytä kahdella nuolella, mitä osat tekevät.', '', { min: 165, max: 260 }), c.ecris('Mikä sen nimi on, ja mitä se tekee?', 2, 'Sen nimi on'), c.ecris('Miten siitä voisi tulla vielä parempi?', 1, 'Siitä tulee parempi, kun')];
    } });

  return P;
};
