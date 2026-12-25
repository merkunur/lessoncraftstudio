/**
 * _fi-world-1-b.js: 1. luokka, ympäristöoppi, loka-marraskuu: Minä ja kehoni, Ruoka pellolta pöytään.
 */
'use strict';
const D = require('./_fi-world-1-art.js');
module.exports = (K) => {
  const P = [], KE = ['kyllä', 'ei'];

  P.push({ id: 'G1-770', per: 2, title: 'Aistirata: haista, maista, tunnustele ja kuuntele', but: 'Käyttää aisteja neljällä pisteellä ja kertoa havainnoista.',
    ins: ['Mikä piste sopii? Yhdistä viivalla. Piirrä yksi asia joka pisteeltä.', 'Yhdistä viivalla. Mitä aistia käytät? Rastita. Kirjoita havainnoistasi.', 'Kirjoita puuttuva sana. Mitä aistia käytät? Rastita. Kirjoita pisteestä.'],
    how: 'Tehkää neljä pistettä: tuoksupurkit (kaneli, kahvi, kukat, männyn neulaset), maistiaiset (omena, ruisleipä, porkkana, juusto), pussi, johon työnnetään käsi (villaa, käpy, kivi), ja esineitä, joista lähtee ääni (kello, rumpu, triangeli). Vaihtakaa pistettä, kun soitatte kelloa.',
    know: 'Ihmisellä on viisi tuttua aistia: näkö, kuulo, haju, maku ja tunto. Nenä auttaa kieltä: jos pidät nenästä kiinni ja maistat omenaa, se ei maistu juuri miltään.',
    safe: 'Kysykää kodeista allergiat ennen maistamista. Kenenkään ei ole pakko maistaa. Tuntematonta purkkia tai pulloa ei koskaan haisteta.',
    lv: (lv, c) => {
      // what stands at the four stations: another set on every copy, and level 2 has the set of another copy
      const PIS = [[['!lukteglass', 'purkissa kanelia'], ['!eplebiter', 'omenan paloja'], ['!stoffpose', 'pussissa villaa'], ['christmas/bell', 'kello']], [['!purkki_kahvi', 'purkissa kahvia'], ['su/ruisleipa', 'ruisleivän paloja'], ['!stoffpose', 'pussissa käpy'], ['music/drum', 'rumpu']], [['!purkki_neulaset', 'purkissa männyn neulasia'], ['!porkkanapalat', 'porkkanan paloja'], ['!stoffpose', 'pussissa kivi'], ['!triangeli', 'triangeli']], [['!purkki_kukat', 'purkissa kukkia'], ['!juustopalat', 'juuston paloja'], ['!stoffpose', 'pussissa villaa'], ['christmas/bell', 'kello']], [['!purkki_kahvi', 'purkissa kahvia'], ['!porkkanapalat', 'porkkanan paloja'], ['!stoffpose', 'pussissa käpy'], ['music/drum', 'rumpu']]];
      const R = [['!haistaa', 'haistan'], ['body parts/tongue', 'maistan'], ['body parts/hand', 'tunnustelen'], ['body parts/ear', 'kuuntelen']].map((x, i) => [...x, ...PIS[(c.no - 1 + (lv === 2 ? 2 : 0)) % 5][i]]);
      const q = [['Kahvi tuoksuu.', 'haju', ['kuulo', 'tunto']], ['Villa on pehmeää.', 'tunto', ['maku', 'kuulo']], ['Sitruuna on hapan.', 'maku', ['kuulo', 'näkö']], ['Kello soi.', 'kuulo', ['maku', 'haju']], ['Lehti on keltainen.', 'näkö', ['maku', 'kuulo']], ['Kivi on kylmä.', 'tunto', ['kuulo', 'maku']]];
      const ord = [['body parts/nose', 'Haistan', 'nenällä'], ['body parts/tongue', 'Maistan', 'kielellä'], ['body parts/ear', 'Kuulen', 'korvilla'], ['body parts/eye', 'Näen', 'silmillä'], ['body parts/hand', 'Tunnustelen', 'sormilla']];
      const oma = c.mots('Mitä huomasit? Kirjoita tai piirrä.', [['body parts/nose', 'Haistoin', ''], ['body parts/tongue', 'Maistoin', ''], ['body parts/hand', 'Tunnustelin', ''], ['body parts/ear', 'Kuulin', '']], 2, { nobank: true, min: 58, max: 72 }); oma.key = 'oppilaan omat havainnot';
      if (lv === 1) return [c.relie('Mikä piste sopii? Yhdistä viivalla.', R, 4, { min: 66, max: 88 }), c.dessine('Piirrä yksi asia joka pisteeltä.', ['haistoin', 'maistoin', 'tunnustelin', 'kuulin'], { min: 170, max: 260 })];
      if (lv === 2) return [c.relie('Mikä piste sopii? Yhdistä viivalla.', R, 4, { min: 58, max: 64 }), c.q('Mitä aistia käytät? Rastita.', q, 2), oma];
      return [c.mots('Kirjoita puuttuva sana.', ord, 4, { min: 58, max: 66 }), c.q('Mitä aistia käytät? Rastita.', q, 2), c.ecris('Mikä piste oli mukavin? Kerro, miksi.', 2, 'Minusta mukavin oli')];
    } });

  P.push({ id: 'G1-065', per: 2, title: 'Nivelet ja luut: missä keho taipuu?', but: 'Nimetä kehon nivelet ja kertoa, mitä neljä luuta tekee.',
    ins: ['Etsi nivelet. Kirjoita kirjain. Kirjoita O (oikein) tai V (väärin).', 'Kirjoita nivelen kirjain. Mitä luu tekee? Yhdistä viivalla.', 'Kirjoita nivelen nimi. Suojaako luu vai tukeeko se? Rastita.'],
    how: 'Etsikää nivelet ensin omasta kehosta: koskettakaa, taivuttakaa ja tunnustelkaa, miten luu liikkuu. Näyttäkää sitten sama kohta kuvasta.',
    know: 'Nivel on kohta, jossa kaksi luuta kohtaa ja keho voi taipua. Ihmisen pisin luu on reisiluu. Kaulassa on monta pientä niveltä päällekkäin.',
    safe: 'Jos jonkun lapsen liikkuminen on erilaista, puhukaa siitä, mitä kukin nivel tekee, ei siitä, mikä puuttuu.',
    lv: (lv, c) => {
      const nim = lv === 1 ? ['kaula', 'kyynärpää', 'polvi', 'nilkka'] : ['kaula', 'olkapää', 'kyynärpää', 'ranne', 'polvi', 'nilkka'], L = c.melange(nim), at = Object.fromEntries(L.map((x, i) => [x, 'ABCDEF'[i]]));
      const kuva = { ...c.grand(lv === 3 ? 'Katso kuvaa.' : 'Kosketa näitä niveliä omassa kehossasi ja sitten kuvassa.', 'keho', [440, 240], () => D.keho(at), { min: [220, 184, 158][lv - 1], max: lv === 1 ? 300 : 236 }), plain: true };
      const luu = [['1:osCrane', 'kallo', '', 'aivojen suoja'], ['1:osCotes', 'kylkiluut', '', 'sydämen ja keuhkojen suoja'], ['1:osColonne', 'selkäranka', '', 'koko vartalon tuki'], ['1:osFemur', 'reisiluu', '', 'jalan vahva tuki']];
      if (lv === 1) return [kuva, c.lettres('Mikä kirjain on nivelen kohdalla? Kirjoita.', L.map((t) => [t, at[t]]).sort()), c.vf('Oikein vai väärin? Rastita.', ['Käsi taipuu kyynärpäästä.', 'Jalka taipuu polvesta.', 'Jalkaterä liikkuu nilkasta.', 'Pää kääntyy kaulan avulla.'], ['Käsi taipuu polvesta.', 'Jalka taipuu kyynärpäästä.', 'Pää kääntyy nilkan avulla.', 'Reisi taipuu keskeltä.'], 3)];
      if (lv === 2) return [kuva, c.lettres('Mikä kirjain on nivelen kohdalla? Kirjoita.', L.map((t) => [t, at[t]]).sort(), { cols: 3, min: 42 }), c.relie('Mitä luu tekee? Yhdistä viivalla.', luu, 4, { lw: 260, rw: 330, min: 50, max: 62 })];
      return [kuva, c.mots('Mikä nivel on kirjaimen kohdalla? Kirjoita nimi.', 'ABCDEF'.split('').map((l, i) => ['', l, L[i]]), 6, { cols: 2, min: 44, max: 50, fixe: true }), c.vf('Suojaako luu jotakin vai tukeeko se kehoa? Rastita.', [['1:osCrane', 'kallo'], ['1:osCotes', 'kylkiluut']], [['1:osTibia', 'sääriluu'], ['1:osFemur', 'reisiluu']], 3, { labels: ['suojaa', 'tukee'], min: 38, max: 50 })];
    } });

  P.push({ id: 'G1-067', per: 2, title: 'Päiväni rytmi: liikun, opin, syön ja nukun', but: 'Värittää oma päivä ja lukea siitä, milloin keho lepää ja liikkuu.',
    ins: ['Mitä keho tekee? Rastita. Väritä päivän kahdeksan hetkeä.', 'Väritä koulupäiväsi tunti kerrallaan. Kirjoita O (oikein) tai V (väärin).', 'Kirjoita tunnit. Väritä lauantai. Kirjoita O (oikein) tai V (väärin).'],
    how: ['Sopikaa väri jokaiselle asialle ja värittäkää värikoodin ympyrät yhdessä. Sitten jokainen värittää omat hetkensä.', 'Värittäkää ensin värikoodin ympyrät ja yksi tunti yhdessä. Numerot kertovat kellonajan: yksi ruutu on yksi tunti.', 'Lukekaa Leon päivää yhdessä: yksi ruutu on yksi tunti. Lapset laskevat ruudut ja värittävät sitten oman lauantainsa.'],
    know: 'Helsingin kaupungin mukaan alakoululainen tarvitsee unta noin 9–11 tuntia yössä. Suomalainen liikkumissuositus on ainakin tunti reipasta liikuntaa joka päivä. Molemmat ovat neuvoja, eivät koe.',
    safe: 'Päivä on lapsen oma: sitä ei arvostella eikä perheitä vertailla. Tason 3 Leo on keksitty lapsi.',
    lv: (lv, c) => {
      const kehoQ = [[['k:sover', 'Nukun yöllä.'], ['su/slaapzak', 'Nukun makuupussissa.']], [['c:springa#3', 'Juoksen pihalla.'], ['c:hoppa#1', 'Hypin.'], ['k:cyklar', 'Pyöräilen.']], [['k:rakna', 'Lasken laskuja.'], ['k:lasa', 'Opettelen lukemaan.'], ['classroom/pencil', 'Kirjoitan kirjaimia.']]];
      const koodi = (h) => ({ ...c.art(h, () => D.varikoodi(), { min: 44 }), plain: true });
      const oik = ['Lapsi nukkuu eniten yöllä.', 'Välitunnilla keho liikkuu.', 'Keho kasvaa myös, kun nukun.', 'On hyvä liikkua joka päivä.'], vaa = ['Päivässä ja yössä on yhteensä 12 tuntia.', 'Aikuinen tarvitsee enemmän unta kuin lapsi.', 'Kerran viikossa liikkuminen riittää.', 'Kun nukun, sydän ei lyö.'];
      if (lv === 1) return [c.tri('Mitä keho tekee? Rastita.', ['nukkuu', 'liikkuu', 'oppii'], kehoQ, 3, { min: 58, max: 72 }), koodi('Sopikaa värit ja värittäkää ympyrät.'), c.art('Mitä teet näinä hetkinä? Väritä kehys oikealla värillä.', (px) => D.hetket(px), { min: 200, max: 270 })];
      if (lv === 2) return [koodi('Sopikaa värit ja värittäkää ympyrät.'), c.art('Väritä koulupäiväsi: yksi ruutu on yksi tunti.', (px) => D.paivanauha(px), { min: 170, max: 230 }), c.vf('Oikein vai väärin? Rastita.', oik, vaa, 4)];
      const p = D.valmispaiva(c.no);
      return [{ ...c.art('Tässä on Leon koulupäivä.', () => D.varikoodi(0, true), { min: 44 }), plain: true }, { ...c.grand('', 'paiva', [675, 74], () => D.paivakuva(p), { min: 74, words: ['uni' + p.uni, 'nousu' + p.up, 'liike' + p.liike] }), plain: true }, c.mots('Laske ruudut. Kirjoita luku.', [['', 'Montako tuntia Leo nukkuu yhteensä?', String(p.uni)], ['', 'Montako tuntia Leo liikkuu?', String(p.liike)]], 2, { nobank: true, fixe: true, min: 46, max: 54 }), c.art('Väritä oma lauantaisi samoilla väreillä.', (px) => D.paivanauha(px, true), { min: 90, max: 120 }), c.vf('Oikein vai väärin? Rastita.', oik, vaa, 2, { min: 40, max: 48 }), c.ecris('Mikä lauantaissa on erilaista kuin koulupäivässä?', 1, 'Lauantaina')];
    } });

  P.push({ id: 'G1-771', per: 2, title: 'Lautasmalli: mitä lautaselle kuuluu?', but: 'Koota lautaselle ruokaa niin, että puolet on kasviksia.',
    ins: ['Mihin kohtaan ruoka kuuluu? Kirjoita A, B tai C. Piirrä oma lautasesi.', 'Mihin kohtaan ruoka kuuluu? Kirjoita A, B tai C. Mikä on oikein? Rastita.', 'Mitä lautaselta puuttuu? Rastita. Piirrä lautasesi. Kirjoita siitä.'],
    how: 'Piirtäkää lattialle iso ympyrä ja jakakaa se kolmeen osaan. Lapset asettavat ruokakuvia tai leikkiruokia oikeaan osaan. Katsokaa myös koulun ruokalan mallilautasta.',
    know: 'Ruokaviraston lautasmallissa puolet lautasesta on kasviksia, neljännes perunaa, pastaa tai riisiä ja neljännes kalaa, lihaa, munaa tai papuja. Lisäksi kuuluu täysjyväleipää, marjoja tai hedelmiä ja juomaksi vettä tai maitoa. Lautasella voi olla lihaa tai olla ilman.',
    safe: 'Ruoka on erilaista eri kodeissa. Keitto, laatikko ja pata voivat olla yhtä hyvää ruokaa. Yhtäkään lautasta ei sanota huonoksi.',
    lv: (lv, c) => {
      const A = [['vegetables/carrot', 'porkkana'], ['vegetables/broccoli', 'parsakaali'], ['vegetables/tomato', 'tomaatti'], ['vegetables/cabbage', 'kaali']], B = [['vegetables/potato', 'peruna'], ['su/schale-reis', 'riisi'], ['At the Supermarket/pasta', 'pasta']], C = [['o:torsk', 'kala'], ['breakfast/boiled_egg', 'muna'], ['2:bonor', 'pavut'], ['2:linser', 'linssit'], ['4:poulet', 'kana']];
      const n = lv === 1 ? [2, 1, 1] : [2, 2, 2], ruoka = c.prends(A, n[0]).map((x) => [x, 'A']).concat(c.prends(B, n[1]).map((x) => [x, 'B']), c.prends(C, n[2]).map((x) => [x, 'C']));
      const kir = c.lettres('Mihin kohtaan ruoka kuuluu? Kirjoita A, B tai C.', ruoka.map(([[f, t], a]) => [t, a, t, f]), { cols: lv === 1 ? 2 : 3, min: 58, max: 74 });
      const laut = { ...c.grand('Lautasessa on kolme osaa.', 'lautanen', [660, 230], () => D.lautanen(true), { min: lv === 3 ? 164 : 200, max: 240 }), plain: true };
      const oma = c.grand(c.vaih(['Piirrä oma ruokasi lautaselle.', 'Piirrä koulun lounas lautaselle.', 'Piirrä lautanen, jolla ei ole lihaa.', 'Piirrä kesäinen ruoka lautaselle.', 'Piirrä ruoka, jossa on kolmea eri kasvista.']), 'tyhjalautanen', [660, 230], () => D.lautanen(false), { min: lv === 1 ? 210 : 142, max: lv === 1 ? 240 : 190 });
      const q = [['Mikä kuuluu samaan osaan kuin salaatti?', 'kurkku', ['riisi', 'kana']], ['Lautasella on kalaa ja perunaa. Mitä puuttuu?', 'porkkanaa', ['riisiä', 'munaa']], ['Lautasella on kaalia ja papuja. Mitä puuttuu?', 'perunaa', ['tomaattia', 'linssejä']], ['Mitä juomme ruoan kanssa, kun on jano?', 'vettä', ['limsaa', 'kaakaota']]];
      if (lv === 1) return [laut, kir, oma];
      if (lv === 2) return [laut, kir, c.q('Mikä on oikein? Rastita.', q, 2)];
      return [laut, c.q('Mikä on oikein? Rastita.', q, 2), oma, c.ecris('Mitä lautasellasi on? Kirjoita.', 1, 'Lautasellani on')];
    } });

  P.push({ id: 'G1-973', per: 2, title: 'Kouluruokala: mikä tekee ruokahetkestä mukavan?', but: 'Kertoa, miten ruokahetkestä tulee mukava kaikille.',
    ins: ['Tuleeko ruokahetkestä mukava kaikille? Ympyröi. Piirrä itsesi ruokalaan.', 'Tuleeko ruokahetkestä mukava kaikille? Ympyröi. Lue ja rastita.', 'Kirjoita järjestys 1, 2, 3 ja 4. Rastita. Kirjoita luokalle ruokasääntö.'],
    how: 'Käykää ruokalassa, kun siellä on hiljaista, ja kulkekaa linjasto läpi: tarjotin, lautanen, ruoka, juoma, paikka ja astioiden palautus. Sopikaa sitten kaksi yhteistä sääntöä.',
    know: 'Suomessa kouluruoka on kaikille oppilaille maksuton. Siitä säädettiin laki vuonna 1943, ja se tuli käyttöön kaikissa kunnissa viimeistään vuonna 1948.',
    safe: 'Jos lapsi syö hyvin vähän tai jättää ruoan usein väliin, kysykää asiaa kahden kesken, ei luokan edessä.',
    lv: (lv, c) => {
      const ja = [['k:tvatta', 'Pesemme kädet.'], ['!ottaaruokaa#1', 'Otan sen verran kuin jaksan syödä.'], ['!m_snakk', 'Puhumme rauhallisesti.'], ['!vieastiat#2', 'Vien astiani pois.'], ['k:bjuder', 'Otamme kaikki mukaan.']], nei = [['!m_lop', 'Juoksemme pöytien välissä.'], ['!nauraaruoalle', 'Nauramme toisen ruoalle.'], ['6:parlenttous', 'Kaikki huutavat yhtä aikaa.'], ['k:kastar', 'Heittelemme tavaroita.'], ['k:hostut', 'Yskimme ruoan päälle.']];
      const q = [['Miksi pesemme kädet ennen ruokaa?', 'Lika ja bakteerit lähtevät.', ['Sormet pysyvät kylminä.', 'Vatsa tulee täyteen.']], ['Miksi istumme rauhassa?', 'Kaikki ehtivät syödä.', ['Ruoka muuttuu lämpimämmäksi.', 'Ruokatunti loppuu aikaisemmin.']], ['Et tunne ruokaa. Mitä voit tehdä?', 'Voin maistaa pienen palan.', ['Voin sanoa, että ruoka on pahaa.', 'Voin heittää ruoan lattialle.']], ['Miksi otan ensin vähän ruokaa?', 'Ruokaa ei mene roskiin.', ['Ruokala menee aikaisin kiinni.', 'Saan silloin isomman lautasen.']]];
      const jar = [['!tarjotin', 'otan tarjottimen'], ['!ottaaruokaa#3', 'otan ruokaa'], ['P:lunch', 'istun ja syön'], ['!vieastiat#4', 'vien astiat']], h = 'Tuleeko ruokahetkestä mukava kaikille? Rastita.';
      if (lv === 1) return [c.vf(h, ja, nei, 4, { labels: KE, min: 62, max: 84 }), c.dessine('Piirrä, millainen on mukava ruokahetki koulussa.', '', { min: 180, max: 320 })];
      if (lv === 2) return [c.vf(h, ja, nei, 4, { labels: KE, min: 66, max: 80 }), c.q('Mieti ja rastita.', q, 2, { stack: true })];
      return [c.ordre('Missä järjestyksessä toimin ruokalassa? Kirjoita 1, 2, 3 ja 4.', jar, { cols: 4, min: 150, max: 180 }), c.q('Mieti ja rastita.', q, 2, { stack: true }), c.ecris('Kirjoita luokalle hyvä ruokasääntö.', 2, 'Kun syömme,')];
    } });

  P.push({ id: 'G1-972', per: 2, title: 'Makea, suolainen, hapan vai kitkerä? Maistellaan yhdessä', but: 'Tunnistaa makuja ja huomata, että pidämme eri mauista.',
    ins: ['Maista paloja. Miltä ne maistuvat? Rastita. Piirrä se, mikä oli parasta.', 'Miltä palat maistuvat? Rastita. Kirjoita O (oikein) tai V (väärin).', 'Maista ja rastita. Kirjoita O (oikein) tai V (väärin). Kysy ja kirjoita.'],
    how: 'Leikatkaa pieniä paloja valmiiksi pöytiin. Maistelkaa yksi ruoka kerrallaan ja juokaa välissä vähän vettä. Lapsi rastittaa sen, mitä itse maistaa.',
    know: 'Perusmakuja ovat makea, suolainen, hapan, karvas eli kitkerä ja umami. Lapset ja aikuiset voivat maistaa saman ruoan eri tavalla. Uutta ruokaa pitää usein maistaa monta kertaa, ennen kuin siitä alkaa pitää.',
    safe: 'Kysykää ensin kodeista allergiat. Kenenkään ei ole pakko maistaa: haistaminen ja katsominen ovat myös osallistumista. Leikatkaa palat pieniksi.',
    lv: (lv, c) => {
      const M = [['fruits/apple', 'omena'], ['fruits/lemon', 'sitruuna'], ['fruits/strawberry', 'mansikka'], ['su/kakaopulver', 'kaakaojauhe ilman sokeria'], ['fruits/grapefruit', 'greippi'], ['fruits/banana', 'banaani'], ['!suolakurkku', 'suolakurkku'], ['vegetables/cabbage', 'raaka kaali']], k = lv === 1 ? 3 : 4, L = c.prends(M, k);
      const ark = c.ark(lv === 1 ? 'Miltä se maistuu? Rastita.' : 'Miltä se maistuu? Piditkö siitä? Rastita.', L, ['makea', 'suolai\u00ADnen', 'hapan', 'kitkerä'].map((x) => x.replace('\u00AD', '')).concat(lv === 1 ? [] : [['w:hallermedW', 'pidin'], ['w:hallerinteW', 'en pitänyt']]), { colW: lv === 1 ? 88 : 78, min: 56, max: 78, key: 'oppilaan omat rastit; sama ruoka voi maistua eri lapsista erilaiselta' });
      const vf = [['Kaverit voivat pitää eri ruoista.', 'Sitruuna on hapan.', 'Kieli maistaa makuja.', 'Uuteen ruokaan oppii vähitellen.'], ['Banaani on suolainen.', 'Kaikki lapset maistavat ruoan samalla tavalla.', 'Sokeri on hapanta.', 'Maistamme hampailla.']];
      if (lv === 1) return [ark, c.dessine('Piirrä se, mikä oli sinusta parasta.', '', { min: 170, max: 320 })];
      if (lv === 2) return [ark, c.vf('Oikein vai väärin? Rastita.', vf[0], vf[1], 4, { min: 42, max: 56 })];
      return [ark, c.vf('Oikein vai väärin? Rastita.', vf[0], vf[1], 3, { min: 42, max: 48 }), c.ecris('Kysy kaverilta. Mistä te molemmat pidätte? Kirjoita.', 1, 'Pidämme molemmat')];
    } });

  P.push({ id: 'G1-855', per: 2, title: 'Ruisleivän matka pellolta pöytään', but: 'Kertoa, millaisen matkan ruisleipä kulkee pellolta pöytään.',
    ins: ['Mitä tapahtuu ensin? Kirjoita 1, 2, 3 ja 4. Piirrä oma leipäsi.', 'Kirjoita 1–5. Kuka tekee työn? Yhdistä viivalla.', 'Kirjoita 1–5. Lue ja rastita. Kirjoita vastaus.'],
    how: 'Jauhakaa jyviä kahden kiven välissä ja katsokaa, miten jauhoa syntyy. Maistakaa ruisleipää ja etsikää siitä tummat hiutaleet. Laskekaa lopuksi, montako ihmistä yhteen leipään tarvitaan.',
    know: 'Suomessa ruis kylvetään useimmiten syksyllä ja puidaan seuraavana kesänä. Ruisleivän taikina tehdään hapanjuureen, ja siitä leipä saa happaman makunsa. Reikäleivät pujotettiin ennen vartaaseen ja kuivattiin tuvan katon alla. Usein leipomo on tehdas, jossa koneet auttavat leipureita.',
    safe: 'Kysykää allergioista ja keliakiasta ennen maistamista. Rukiissa on gluteenia.',
    lv: (lv, c) => {
      const S = [['su/maehdrescher', 'Viljelijä pui ruista pellolla.', 'pelto'], ['!jauhosakki', 'Mylly jauhaa jyvät jauhoiksi.', 'jauhot'], ['!taikina', 'Leipuri tekee taikinan.', 'taikina'], ['bakery/oven', 'Leipä paistuu uunissa.', 'uuni'], ['!reikaleipa', 'Leipä on valmis.', 'leipä']];
      const kuka = [['occupations/farmer', 'viljelijä', '', 'kylvää ja pui rukiin'], ['!jauhosakki', 'mylläri', '', 'jauhaa jyvistä jauhoja'], ['occupations/baker', 'leipuri', '', 'tekee taikinan ja paistaa sen'], ['occupations/truck_driver', 'kuljettaja', '', 'vie leivät kauppaan'], ['occupations/cashier', 'myyjä', '', 'panee leivät hyllyyn ja ottaa maksun']];
      const q = [['Mitä leipuri lisää jauhoihin?', 'vettä', ['olkia', 'heinää']], ['Minkä väristä ruisleipä on?', 'tummaa', ['valkoista', 'vihreää']], ['Miksi leipä paistetaan uunissa?', 'Kuumuus kypsentää sen.', ['Uuni jauhaa siitä jauhoja.', 'Siellä se pysyy kylmänä.']], ['Mitä käy, jos ruis ei kasva pellolla?', 'Jauhoja ei saada.', ['Leipiä tulee enemmän.', 'Mylly jauhaa nopeammin.']], ['Mihin kuljettaja vie leivät?', 'kauppaan', ['myllyyn', 'pellolle']]];
      const nelja = c.un([[0, 1, 2, 4], [0, 1, 3, 4], [0, 2, 3, 4], [1, 2, 3, 4], [0, 1, 2, 3]]).map((i) => S[i]);
      if (lv === 1) return [c.ordre('Mitä tapahtuu ensin? Kirjoita 1, 2, 3 ja 4.', nelja.map(([f, , s]) => [f, s, s]), { cols: 4, min: 170, max: 210 }), c.dessine(c.un(['Piirrä leipä, jonka haluat syödä.', 'Piirrä, mitä panet leivän päälle.', 'Piirrä leipä, jolla on hassut kasvot.', 'Piirrä leipäkori ja kolme erilaista leipää.', 'Piirrä itsesi syömässä leipää.']), '', { min: 220, max: 340 })];
      if (lv === 2) return [c.etapes('Pellolta pöytään. Kirjoita 1–5.', S, { min: 56, max: 72 }), c.relie('Kuka tekee työn? Yhdistä viivalla.', kuka, 4, { min: 50, max: 62, lw: 230, rw: 330 })];
      return [c.etapes('Pellolta pöytään. Kirjoita 1–5.', [['', 'Viljelijä kylvää jyvät peltoon.', 'kylvö'], ['', 'Ruis kasvaa ja kypsyy.', 'kasvu'], ['', 'Mylly tekee jyvistä jauhoja.', 'jauhot'], ['', 'Leipuri leipoo jauhoista leipiä.', 'leipuri'], ['', 'Kuljettaja vie leivät kauppaan.', 'kauppa']], { min: 42, max: 58 }), c.q('Lue ja rastita.', q, 1), c.ecris('Kuka muu auttaa, että saat leipää? Kirjoita.', 2, 'Myös')];
    } });

  P.push({ id: 'G1-751', per: 2, title: 'Mitä saamme eläimiltä?', but: 'Yhdistää kotieläin siihen, mitä ihminen siltä saa.',
    ins: ['Mitä saamme eläimeltä? Yhdistä viivalla. Mikä tulee eläimeltä? Rastita.', 'Mikä kuuluu yhteen? Yhdistä viivalla. Kirjoita O (oikein) tai V (väärin).', 'Kirjoita eläimen nimi. Kirjoita O (oikein) tai V (väärin). Kirjoita eläimestä.'],
    how: 'Tuokaa luokkaan villaa, maitotölkki ja muna. Lapset tunnustelevat villaa ja kertovat, mistä kukin asia tulee.',
    know: 'Lampaalta keritään villa, ja se kasvaa takaisin. Mehiläiset tekevät hunajaa kukkien medestä. Juustoa voi tehdä lehmän, vuohen tai lampaan maidosta. Lapissa porosta saadaan lihaa, ja poronhoito on ammatti.',
    safe: 'Joissakin perheissä ei syödä lihaa, maitoa tai kaikkia eläimiä. Kertokaa asiat rauhallisesti. Ketään ei arvostella. Eläimistä saadaan myös lihaa ja nahkaa. Jos joku sanoo sen, vastatkaa rauhallisesti kyllä.',
    lv: (lv, c) => {
      const R = [['farm animals/cow', 'lehmä', 'P:mjolk', 'maito', 'lehmä', 'maito'], ['farm animals/hen', 'kana', 'breakfast/boiled_egg', 'muna', 'kana', 'muna'], ['farm animals/sheep', 'lammas', '!ull', 'villa', 'lammas', 'villa'], ['su/honungsbi', 'mehiläinen', 'breakfast/honey', 'hunaja', 'mehiläinen', 'hunaja']];
      const mita = [['P:mjolk', 'maito', 'At the Supermarket/cheese', 'juusto'], ['!ull', 'villa', '2:ullvante', 'lapanen'], ['breakfast/boiled_egg', 'muna', '!eggerore', 'munakokkeli']];
      const el = [['P:mjolk', 'maito'], ['breakfast/boiled_egg', 'muna'], ['!ull', 'villa'], ['breakfast/honey', 'hunaja'], ['At the Supermarket/cheese', 'juusto']], kasvi = [['vegetables/carrot', 'porkkana'], ['vegetables/potato', 'peruna'], ['fruits/apple', 'omena'], ['su/roggen', 'ruis'], ['fruits/strawberry', 'mansikka']];

      const nimi = [['', 'Se ammuu ja antaa maitoa:', 'lehmä'], ['', 'Se munii munia:', 'kana'], ['', 'Siltä saamme villaa:', 'lammas'], ['', 'Se tekee hunajaa:', 'mehiläinen']];
      if (lv === 1) return [c.relie('Mitä saamme eläimeltä? Yhdistä viivalla.', R, 3, { min: 76, max: 104 }), c.coche('Mikä tulee eläimeltä? Rastita kaksi.', el, kasvi, 2, 2, { cols: 4, min: 130, max: 250 })];
      if (lv === 2) return c.no % 2 ? [c.relie('Mitä saamme eläimeltä? Yhdistä viivalla.', R, 4, { min: 66, max: 84 }), c.vf('Oikein vai väärin? Rastita.', ['Juusto tehdään maidosta.', 'Lapaset neulotaan villasta.', 'Lampaan villa kasvaa takaisin.', 'Tipu kuoriutuu munasta.'], ['Voi tehdään munista.', 'Villapaita tehdään hunajasta.', 'Kukko munii munia.', 'Munat kasvavat pellolla.'], 4, { min: 46, max: 60 })]
        : [c.relie('Mitä siitä tehdään? Yhdistä viivalla.', mita, 3, { min: 72, max: 96 }), c.vf('Oikein vai väärin? Rastita.', ['Kana munii munia.', 'Mehiläiset tekevät hunajaa.', 'Lampaalla on villaa.', 'Lehmä antaa maitoa.'], ['Kana antaa maitoa.', 'Villa saadaan kanasta.', 'Mehiläiset tekevät juustoa.', 'Lammas munii munia.'], 4, { min: 46, max: 60 })];
      return [c.mots('Mikä eläin se on? Kirjoita nimi.', nimi, 4, { min: 50, max: 62 }), c.vf('Oikein vai väärin? Rastita.', ['Juusto tehdään maidosta.', 'Lapaset neulotaan villasta.', 'Voi tehdään kermasta.', 'Kananmunasta voi kuoriutua tipu.'], ['Villa saadaan kanasta.', 'Jogurtti tehdään munista.', 'Hunaja tehdään maidosta.', 'Juusto tehdään viljasta.'], 3, { min: 42, max: 52 }), c.ecris('Valitse maatilan eläin. Mitä siltä saadaan?', 2, '')];
    } });

  const VILJA = [['su/ruisleipa', 'ruisleipä'], ['breakfast/oatmeal', 'puuro'], ['!knekkebrod', 'näkkileipä'], ['!grovrundstykke', 'sämpylä']], LISA = [['At the Supermarket/cheese', 'juusto'], ['breakfast/boiled_egg', 'keitetty muna'], ['!hummus', 'hummus'], ['1:yaourt', 'jogurtti']], KASV = [['vegetables/carrot', 'porkkana'], ['fruits/apple', 'omena'], ['vegetables/cucumber', 'kurkku'], ['fruits/banana', 'banaani'], ['vegetables/tomato', 'tomaatti']];
  P.push({ id: 'G1-954', per: 2, title: 'Hyvä välipala iltapäiväksi', but: 'Koota välipala, joka antaa voimia koulupäivän jälkeen.',
    ins: ['Mihin ryhmään ruoka kuuluu? Rastita. Piirrä oma välipalasi.', 'Mihin ryhmään ruoka kuuluu? Rastita. Mitä puuttuu? Rastita.', 'Mitä puuttuu välipalasta? Rastita. Piirrä ja kirjoita oma välipalasi.'],
    how: 'Kootkaa kolme ryhmää: viljaa, täytettä tai muuta proteiinia ja kasvista tai hedelmää. Jokainen valitsee yhden joka ryhmästä ja kertoo, miltä oma välipala maistuisi.',
    know: 'Hyvä välipala pitää nälän poissa päivälliseen asti. Täysjyvävilja antaa voimia pitkäksi aikaa. Janoon sopii vesi, ja ruoan kanssa voi juoda myös maitoa.',
    safe: 'Lapsi ei aina itse päätä, mitä kotona on. Älkää arvioiko kenenkään välipaloja. Ottakaa allergiat huomioon.',
    lv: (lv, c) => {
      const kol = ['vilja', 'juusto, muna ja muut', 'kasvis tai hedelmä'], pools = [VILJA.slice(1), LISA.slice(1), KASV.filter((x) => x[1] !== 'omena')];
      const q = [['Ruisleipä ja juusto. Mitä puuttuu?', 'kurkku', ['toinen juusto', 'toinen leipä']], ['Porkkana ja keitetty muna. Mitä puuttuu?', 'näkkileipä', ['toinen porkkana', 'toinen muna']], ['Puuro ja banaani. Mikä sopii vielä mukaan?', 'lasi maitoa', ['karkkipussi', 'toinen banaani']], ['Mikä juoma sopii parhaiten janoon?', 'vesi', ['limsa', 'mehu']], ['Miksi syöt välipalaa koulun jälkeen?', 'Jaksan leikkiä ja tehdä läksyt.', ['Saan jättää päivällisen aina väliin.', 'Voin nukkua illalla vähemmän.']]];
      if (lv === 1) return [c.tri('Mihin ryhmään ruoka kuuluu? Rastita.', kol, pools, 5, { colW: 118, min: 58, max: 68 }), c.dessine('Piirrä oma välipalasi: yksi ruoka joka ryhmästä.', '', { min: 160, max: 280 })];
      if (lv === 2) return [c.tri('Mihin ryhmään ruoka kuuluu? Rastita.', kol, pools, 4, { colW: 118, min: 56, max: 64 }), c.q('Mieti ja rastita.', q, 2)];
      return [c.q('Mieti ja rastita.', q, 2), c.dessine('Piirrä välipala, josta pidät.', '', { min: 150, max: 280 }), c.ecris('Mitä välipalassasi on? Kirjoita.', 2, 'Välipalassani on')];
    } });

  P.push({ id: 'G1-834', per: 2, title: 'Ruoka-allergia: pidämme huolta', but: 'Ymmärtää, mikä ruoka-allergia on, ja ottaa toinen huomioon.',
    ins: ['Mitä lapsi ei saa syödä tai juoda? Rastita. Onko se viisasta? Ympyröi.', 'Mitä lapsi ei saa syödä tai juoda? Rastita. Mitä sinä teet? Rastita.', 'Lue, mitä ruoassa on. Ympyröi. Mieti ja rastita. Kirjoita hyvä neuvo.'],
    how: 'Etsikää pakkausten ainesluetteloista sanat maito, muna, pähkinä, kala ja vehnä. Allergiaa aiheuttavat aineet on painettu luetteloon näkyvämmin kuin muut.',
    know: 'Ruoka-allergiassa keho reagoi ruokaan, joka on muille vaaraton. Joku voi sairastua vakavasti pienestäkin palasta. Tavallisia aiheuttajia ovat maito, muna, vehnä, pähkinät ja kala. Koulun keittiö valmistaa erityisruokavaliot. Allergia on eri asia kuin se, ettei pidä jostakin ruoasta.',
    safe: 'Tehtävän lapset ovat keksittyjä. Älkää nimetkö ketään luokasta. Noudattakaa kodin kanssa tehtyä suunnitelmaa. Jos lapsen on vaikea hengittää tai kasvot tai kurkku turpoavat, antakaa adrenaliinikynä, jos lapsella on sellainen, ja soittakaa heti 112.',
    lv: (lv, c) => {
      const V = [['fruits/apple', 'omena'], ['vegetables/carrot', 'porkkana'], ['fruits/banana', 'banaani'], ['vegetables/cucumber', 'kurkku'], ['vegetables/potato', 'peruna'], ['fruits/pear', 'päärynä']];
      const A = c.un([['maidolle', 'Eetu', [['At the Supermarket/cheese', 'juusto'], ['1:yaourt', 'jogurtti'], ['P:mjolk', 'maito']]], ['munalle', 'Aino', [['breakfast/boiled_egg', 'keitetty muna'], ['breakfast/fried_egg', 'paistettu muna'], ['!eggerore', 'munakokkeli']]], ['pähkinöille', 'Amir', [['su/notter', 'pähkinät'], ['su/walnuesse', 'saksan\u00ADpähkinät'], ['!notteblanding', 'pähkinä\u00ADsekoitus']]], ['kalalle', 'Sofia', [['o:torsk', 'turska'], ['!fiskekaker', 'kalapihvit'], ['su/silakka', 'silakka']]], ['vehnälle', 'Onni', [['bakery/bread', 'vehnäleipä'], ['bakery/bun', 'vehnäpulla'], ['At the Supermarket/pasta', 'vehnäpasta']]]]);
      const [a, nimi, ei] = A, ok = c.prends(V, lv === 1 ? 2 : 3), n = lv === 1 ? 2 : 3;
      const val = c.coche(`${nimi} on allerginen ${a}. Mitä ${nimi} ei saa syödä tai juoda? Rastita ${n === 2 ? 'kaksi' : 'kolme'}.`, ei, ok, n, n, { cols: lv === 1 ? 4 : 3, min: 110, max: 190 });
      const hyva = [['k:tvatta', 'Pesemme kädet ruoan jälkeen.'], ['k:berattar', 'Kerromme aikuiselle.'], ['P:lunch', 'Syömme kukin omaa ruokaa.'], ['k:fraga', 'Kysymme, mitä kaikki voivat syödä.']], huono = [['!nauraaruoalle', 'Nauramme toisen ruoalle.'], ['k:delasked', 'Syömme samalla lusikalla.'], ['k:hostut', 'Yskimme ruoan päälle.'], ['k:delaglas', 'Juomme samasta lasista.']];
      const q = [[`${nimi} muuttuu punaiseksi ja yskii ruoan jälkeen. Mitä teet?`, 'Haen heti aikuisen.', ['Odotan tunnin loppuun asti.', 'Pyydän kaikkia olemaan hiljaa.']], ['Sinulla on syntymäpäivä. Mitä kysyt aikuiselta?', 'Mitä kaikki voivat syödä?', ['Kuka saa eniten kakkua?', 'Kuka leikkaa kakun?']], ['Kaveri haluaa vaihtaa ruokaa kanssasi. Mitä sanot?', 'Syödään molemmat omia eväitä.', ['Ota vain kaikki.', 'Vaihdetaan, mutta ei kerrota kenellekään.']], ['Mikä on totta allergiasta?', 'Kukaan ei valitse sitä itse.', ['Se tarttuu kaverista.', 'Se menee ohi, kun syö enemmän.']]];
      if (lv === 1) return [val, c.vf('Onko se viisasta, kun jollakin on allergia? Rastita.', hyva, huono, 4, { labels: KE, min: 60, max: 84 })];
      if (lv === 2) return [val, c.q('Mieti ja rastita.', q, 2, { stack: true })];
      const SIS = [['Lettu: maito, muna, vehnäjauho', ['maidolle', 'munalle', 'vehnälle']], ['Kalakeitto: kala, peruna, maito', ['kalalle', 'maidolle']], ['Pähkinäkeksi: pähkinä, vehnäjauho, sokeri', ['pähkinöille', 'vehnälle']], ['Riisipuuro: riisi, vesi, suola', []], ['Raaste: porkkana, omena', []], ['Munakas: muna, maito, kinkku', ['munalle', 'maidolle']], ['Kalapuikko: kala, vehnäjauho, muna', ['kalalle', 'vehnälle', 'munalle']], ['Mysli: kaura, pähkinä, rusina', ['pähkinöille']], ['Perunamuusi: peruna, maito, voi', ['maidolle']], ['Kalapulla: kala, peruna, sipuli', ['kalalle']], ['Retkisekoitus: pähkinä, rusina, omena', ['pähkinöille']], ['Kasviskeitto: peruna, porkkana, vesi', []], ['Marjakiisseli: marjat, vesi, sokeri', []]];
      const sopii = c.vf(`${nimi} on allerginen ${a}. Voiko hän syödä tämän? Rastita.`, SIS.filter((x) => !x[1].includes(a) && x[1].length < 2).map((x) => x[0]), SIS.filter((x) => x[1].includes(a)).map((x) => x[0]), 4, { labels: KE, min: 44, max: 58 });
      return [sopii, c.q('Mieti ja rastita.', q, 1, { stack: true }), c.ecris('Kirjoita luokalle hyvä neuvo.', 2, 'Kun syömme yhdessä,')];
    } });

  return P;
};
