/**
 * _fi-world-ks-valo.js: the Finnish esiopetus pages of batch fi-world-ks for the unit about light, dark and sky (fik-ymp-valo).
 * The form of an entry stands in _fi-world-ks-syksy.js.
 */
'use strict';
const K = require('./_fi-world-ks-kit.js'), Z = require('./_fi-world-ks-blok.js'), TH = require('./_sv-p-themes-art.js');
const { SV, T, V, cell, pic, again, RING, kies, tabel, oordeel, klopt, hoor, orde, alle, teken, vrij, wissel, add, wOf } = K;
add(require('../../../data/sach/fi-world-ks.js').D);
const LIST = [];
const p = (id, mode, title, lv, full, short, spec, nieuw) => LIST.push({ id, mode, title, lv, doel: short, full, short, spec: { doel: full, ...spec }, ...(nieuw ? { nieuw } : {}) });

/* ---------------------------------------------------------------- K-898 */
const HUONE = [['nalle', 'nallen', 'nallea'], ['pallo', 'pallon', 'palloa'], ['kirja', 'kirjan', 'kirjaa'], ['pyora', 'polkupyörän', 'polkupyörää'], ['ankka', 'kumiankan', 'kumiankkaa']], VALO = [['valoisa', 'valoisa huone'], ['hamara', 'hämärä huone'], ['pimea', 'pimeä huone']];
add(Object.fromEntries(HUONE.flatMap(([d], i) => VALO.map(([l, w], j) => [`h-${d}-${l}`, [w, `x:kamer#${i * 3 + j}`]]))));
add({ aurinko: ['aurinko', 'o:soleil'], yovalo: ['yövalo', 'x:nachtlamp'], pvalo: ['polkupyörän valo', 'n:f-voor'], katulamppu: ['katulamppu', 'm:lyktestolpe'], nuotio: ['nuotio', 'camping/campfire'] });
p('K-898', 'valohamara', 'Valoisa, hämärä ja pimeä',
  ['Kuuntele. Mikä huone se on? Ympyröi yksi huone joka riviltä.', 'Tuleeko siitä valoa? Väritä oikea ympyrä.', 'Pimein on numero 1. Kirjoita 1, 2 ja 3. Ympyröi sitten sopiva valo.'],
  'Lapsi tutkii taskulampulla, miten valo auttaa näkemään, oppii sanat valoisa, hämärä ja pimeä ja kertoo, mistä tulee valoa.', 'Kerron, mistä tulee valoa ja milloin on hämärää.',
  {
    letop: 'Aurinkoon ei katsota suoraan, eikä valoa osoiteta kenenkään silmiin. Nuotio ja kynttilä ovat aikuisen vastuulla.',
    lv: [
      { zo: 'Pimentäkää huone. Sytyttäkää ensin pieni taskulamppu ja sitten kattovalo. Sanokaa yhdessä, milloin on pimeää, milloin hämärää ja milloin valoisaa. Lue rivin kysymys. Lapsi ympyröi huoneen, jota kysytään.',
        b: [wissel(...HUONE.map((_, c) => kies({ n: 4, h: 690, picMax: 150, namen: false, bank: ['valoisa', 'pimea', 'valoisa', 'hamara'].map((l, j) => { const [d, w, w2] = HUONE[(c + j) % 5]; return { say: l === 'valoisa' ? `Missä huoneessa näet ${w} parhaiten?` : l === 'pimea' ? `Missä huoneessa et näe ${w2} lainkaan?` : 'Missä huoneessa on hämärää?', r: `h-${d}-${l}`, x: VALO.map(([q]) => q).filter((q) => q !== l).map((q) => `h-${d}-${q}`) }; }) })))], praat: 'Mitä teet, kun heräät yöllä ja sinulla on vessahätä?' },
      { zo: 'Lue kuvan nimi. Kysy: Jos huone olisi aivan pimeä, tulisiko tästä valoa? Lapsi värittää yhden ympyrän jokaiselta riviltä.',
        b: [tabel({ n: 6, h: 690, headH: 124, colPx: 86, kop: [['valo', 'siitä tulee valoa', 'o:ampoule#1'], ['ei', 'siitä ei tule valoa', 'o:ampoule#0']], bak: [['aurinko', 'lamppu', 'taskulamppu', 'kynttila', 'nuotio', 'katulamppu', 'pvalo'], ['kirja', 'pallo', 'tuoli', 'muki', 'peili', 'heijastin', 'nalle', 'sateenvarjo', 'kivi']] })],
        weten: 'Peili ja heijastin kiiltävät, mutta niistä ei tule omaa valoa: ne lähettävät lampun valon takaisin. Niin tekee myös kuu. Kokeilkaa taskulampulla pimeässä nurkassa.', praat: 'Mitä valoja näemme ulkona, kun marraskuussa on pimeää jo iltapäivällä?' },
      { zo: 'Lapsi kirjoittaa kolmen huoneen alle numerot pimeimmästä valoisimpaan. Alariveiltä hän etsii valon, joka sopii parhaiten siihen, mitä kuvassa tapahtuu.',
        b: [orde({ cols: 3, h: 250, nr: true, namen: false, rijen: HUONE.map(([d], i) => ({ say: 'Mikä huone on pimein? Se on numero 1.', s: [2, 1, 0].map((j) => ({ w: VALO[j][1], p: `x:kamer#${i * 3 + j}` })) })) }),
          kies({ n: 3, h: 430, leadW: 180, picMax: 124, free: true, bank: [{ say: 'On pimeää, ja lapsi ajaa kotiin. Mikä näyttää tien edessä?', lead: 'n:fietsdonker', r: 'pvalo', x: ['kynttila', 'yovalo', 'peili'] }, { say: 'Lapsi menee nukkumaan, eikä hän halua aivan pimeää. Minkä sytytämme?', lead: 'x:slaapkamer', r: 'yovalo', x: ['nuotio', 'pvalo', 'aurinko'] }, { say: 'Lapsi etsii palloa kaapin alta, ja siellä on pimeää.', lead: 'x:onderkast', r: 'taskulamppu', x: ['nuotio', 'aurinko', 'peili'] }, { say: 'Leikimme pihalla kesällä keskellä päivää. Mistä valo tulee?', lead: 's:toboggan', r: 'aurinko', x: ['katulamppu', 'yovalo', 'taskulamppu'] }, { say: 'Haluamme lukea sohvalla, mutta on liian hämärää. Minkä sytytämme?', lead: 'a:saga', r: 'lamppu', x: ['katulamppu', 'pvalo', 'nuotio'] }, { say: 'On ilta, ja tulee pimeä. Mikä syttyy ulkona itsestään?', lead: 's:nuitetoiles', r: 'katulamppu', x: ['aurinko', 'kynttila', 'yovalo'] }, { say: 'Lapsi herää pimeässä ja lähtee vessaan. Mikä riittää?', lead: 'x:nattsov', r: 'yovalo', x: ['nuotio', 'aurinko', 'katulamppu'] }, { say: 'Olemme leirillä, ja teltassa on pimeää. Minkä otamme käteen?', lead: 'camping/tent', r: 'taskulamppu', x: ['nuotio', 'katulamppu', 'aurinko'] }] })],
        weten: 'Hämärässä ei ole aivan valoisaa eikä aivan pimeää. Pohjoisimmassa Lapissa aurinko ei nouse muutamaan viikkoon keskellä talvea. Sitä aikaa sanotaan kaamokseksi. Keskellä päivää siellä on silti sinistä hämärää.', praat: 'Näetkö värejä, kun on melkein pimeää?' },
    ],
  });

/* ---------------------------------------------------------------- K-967 */
const SIL = [['sakset', 'saksien', 'schaar'], ['avain', 'avaimen', 'sleutel'], ['pyora', 'polkupyörän', 'fiets'], ['kastelukannu', 'kastelukannun', 'gieter'], ['sateenvarjo', 'sateenvarjon', 'paraplu'], ['lusikka', 'lusikan', 'lepel'], ['haarukka', 'haarukan', 'vork'], ['ankka', 'ankan', 'eend'], ['kani', 'kanin', 'konijn'], ['vasara', 'vasaran', 'hamer'], ['sohva', 'sohvan', 'bank'], ['kampa', 'kamman', 'kam']];
add({ sohva: ['sohva', 'furniture/couch'], ankka: ['ankka', 'farm animals/duck'] });
add(Object.fromEntries(SIL.map(([k, g, d]) => ['v-' + k, [g + ' varjo', 'x:schaduw#' + d]])));
const LELU = [['nallen', 'ours'], ['ankan', 'canard'], ['kanin', 'lapin']];
p('K-967', 'varjo', 'Varjoteatteri taskulampulla',
  ['Mikä varjo kuuluu kuvaan? Ympyröi yksi varjo joka riviltä.', 'Onko varjo oikealla puolella? Ympyröi peukalo.', 'Onko varjo iso vai pieni? Ympyröi se. Piirrä alas oma varjoeläin.'],
  'Lapsi tekee varjoja taskulampulla ja käsillä ja huomaa, mille puolelle varjo tulee ja milloin se kasvaa isoksi tai pienenee.', 'Tiedän, miten varjo syntyy ja miten se kasvaa.',
  {
    letop: 'Taskulampulla ei osoiteta ketään silmiin.',
    weten: 'Varjo syntyy, kun jokin on valon tiellä. Se tulee aina sille puolelle, joka on lampusta poispäin. Kun lelu on lähellä lamppua, varjo on iso.',
    lv: [
      { zo: 'Pimentäkää huone ja tehkää ensin varjo seinälle: käsi, lelu, sakset. Pyydä lasta katsomaan reunaa: Missä on reikiä, missä teräviä kohtia? Lapsi ympyröi varjon, jolla on sama muoto kuin kuvalla.',
        b: [kies({ n: 4, h: 690, picMax: 134, leadW: 150, namen: false, bank: SIL.map(([k], i) => ({ say: `Tässä on ${wOf(k)}. Mikä varjo siihen kuuluu?`, lead: K.pOf(k), r: 'v-' + k, x: [3, 5, 7, 8].map((d) => 'v-' + SIL[(i + d) % SIL.length][0]) })) })], praat: 'Onko varjollasi silmät? Onko siinä värejä?' },
      { zo: 'Pankaa lelu pöydälle ja osoittakaa sitä taskulampulla. Mille puolelle varjo tulee? Vaihtakaa lampun paikkaa. Peukalo ylös: varjo on oikealla puolella. Peukalo alas: se on väärällä puolella.',
        b: [oordeel({ n: 4, h: 690, bank: LELU.flatMap(([w, f]) => ['g', 'd'].flatMap((s) => ['ok', 'non'].map((q) => ({ p: `s:lampe-${f}-${s}-${q}`, ok: q === 'ok', say: `Katso, missä lamppu on. Onko ${w} varjo oikealla puolella?` })))) })], praat: 'Mihin lamppu pitää siirtää, jotta varjo tulee toiselle puolelle?' },
      { zo: 'Siirtäkää lamppu aivan lelun viereen ja sitten kauas siitä. Mitä varjolle tapahtuu? Oranssi viiva näyttää kuvassa, miten kaukana lamppu on. Lapsi ympyröi oikean varjon ja piirtää alas varjoeläimen, jonka hän teki käsillään.',
        b: [kies({ n: 3, k: 2, h: 470, picMax: 138, leadW: 206, namen: false, bank: LELU.flatMap(([, f]) => ['pres', 'loin'].map((d) => ({ say: d === 'pres' ? 'Lamppu on aivan lähellä lelua. Millainen varjo tulee seinälle?' : 'Lamppu on kaukana lelusta. Millainen varjo tulee seinälle?', lead: `s:dist-${f}-${d}`, r: [d === 'pres' ? 'iso varjo' : 'pieni varjo', `o:mur-ombre#${f}.${d === 'pres' ? 'grande' : 'petite'}.${d[0]}`], x: [[d === 'pres' ? 'pieni varjo' : 'iso varjo', `o:mur-ombre#${f}.${d === 'pres' ? 'petite' : 'grande'}.${d[0]}`]] }))) }), teken({ h: 200 })], praat: 'Mitä eläimiä osaat tehdä seinälle käsilläsi?' },
    ],
  });

/* ---------------------------------------------------------------- K-997 */
add({ lVast: ['lapsi, jolla on heijastinliivi', 'su/barn-vast'], lHeij: ['lapsi, jolla on heijastin', 'su/barn-reflex'], lTumma: ['lapsi, jolla on tummat vaatteet', 'su/barn-morkt'], lVaalea: ['lapsi, jolla on vaaleat vaatteet', 'su/barn-ljust'], liiviH: ['heijastinliivi', 'a:reflexvast'], nauhaH: ['heijastinnauha', 'a:reflexband'], hattuS: ['pipo', 'clothing/beanie~1'], laukku: ['laukku', 'accessories/purse'] });
const NAKYY = [['lVast', ['lTumma', 'lVaalea'], 'On pimeää, ja auto tulee. Kenet kuljettaja näkee parhaiten?'], ['lHeij', ['lTumma', 'lVaalea'], 'On ilta, ja lapset kävelevät kotiin. Kuka näkyy parhaiten?'], ['lVast', ['lVaalea', 'lTumma'], 'Ryhmä lähtee iltaretkelle. Kuka näkyy parhaiten?'], ['lHeij', ['lVaalea', 'lTumma'], 'Aamulla on vielä pimeää. Kenet pyöräilijä näkee parhaiten?'], ['heijastin', ['hattuS', 'pallo', 'kirja'], 'Auton valot osuvat näihin. Mikä loistaa kirkkaimmin?'], ['liiviH', ['villapaita', 'housut', 'tpaita'], 'Auton valot osuvat näihin. Mikä vaate loistaa kirkkaimmin?'], ['nauhaH', ['sukat', 'laukku', 'nalle'], 'Osoitamme taskulampulla näitä. Mikä loistaa kirkkaimmin?'], ['pvalo', ['sateenvarjo', 'viivain', 'reppu'], 'Lapsi ajaa kotiin illalla. Mikä näistä loistaa itse?']];
const heijastimet = ({ h }) => vrij((env) => { const v = SV.noOf(env.ctx), w = 200, hh = h, kids = [[1, 2], [2, 0], [0, 1], [4, 2], [1, 0]][(v - 1) % 5]; const box = (k) => `<div class="vk-draw" data-dk-box data-vk-draw="1" style="width:${w}px;height:${hh}px;display:flex;align-items:center;justify-content:center;flex-shrink:0;border-style:solid">${TH.outlineKid(k, w - 20, hh - 16)}</div>`; return { html: `<div style="display:flex;gap:14px;width:${V}px;height:${hh}px;flex-shrink:0;justify-content:space-between">${kids.map(box).join('')}<div style="display:flex;flex-direction:column;gap:10px;width:${V - 2 * w - 28}px">${['heijastin', 'liiviH'].map((q) => cell(pic(K.pOf(q), 140, Math.floor((hh - 10) / 2) - 16), `height:${Math.floor((hh - 10) / 2)}px;padding:6px`, 'data-vk-look="1"')).join('')}</div></div>`, words: kids.map((k) => 'lapsi ' + k) }; });
p('K-997', 'heijastin', 'Näyn pimeässä: heijastin',
  ['Mikä tai kuka näkyy parhaiten pimeässä? Ympyröi yksi kuva joka riviltä.', 'Mikä auttaa muita näkemään sinut pimeässä? Ympyröi kolme kuvaa.', 'Onko se hyvä neuvo? Ympyröi peukalo. Piirrä lapsille heijastimet.'],
  'Lapsi tutkii taskulampulla, miten heijastin loistaa valossa, ja oppii, missä heijastin roikkuu ja miksi sitä käytetään pimeällä.', 'Tiedän, miten näyn pimeässä ja mihin heijastin kuuluu.',
  {
    weten: 'Heijastimesta ei tule omaa valoa: se lähettää auton valot takaisin. Heijastin roikkuu vapaasti polven korkeudella, mielellään molemmilla puolilla. Ryhmän retkellä jokaisella on heijastinliivi. Heijastin vaihdetaan uuteen, kun se on naarmuuntunut.',
    letop: 'Tarkistakaa syksyllä jokaisen lapsen takki. Pitäkää eskarissa muutamaa heijastinta varalla, niin kenenkään ei tarvitse olla ilman. Valoa ei osoiteta silmiin.',
    lv: [
      { zo: 'Pimentäkää huone. Osoittakaa taskulampulla ensin tummaa takkia ja sitten heijastinta. Lue rivin kysymys. Lapsi ympyröi joka riviltä yhden kuvan.',
        b: [kies({ n: 3, k: 3, h: 690, picMax: 176, namen: false, free: true, dubbel: 1, bank: NAKYY.map(([r, x, say], i) => ({ say, r, x, g: i < 4 ? 'lapsi' : 'tavara' + i })) })], praat: 'Missä sinun heijastimesi on?' },
      { zo: 'Nimetkää kuvat ja kokeilkaa oikeilla tavaroilla, jos niitä on. Lapsi ympyröi kolme kuvaa: ne loistavat, kun auton valot osuvat niihin, tai niissä on oma valo.',
        b: [alle({ need: 3, n: 9, cols: 3, h: 690, picMax: 150, say: 'Minkä kolmen avulla muut näkevät sinut pimeässä?', ja: ['heijastin', 'liiviH', 'nauhaH', 'taskulamppu', 'pvalo'], nee: ['hattuS', 'sateenvarjo', 'pallo', 'kirja', 'housut', 'villapaita', 'nalle', 'laukku', 'viivain'] })], praat: 'Mitä tapahtuu, kun auton valot osuvat heijastimeen?' },
      { zo: 'Lue lause ja kysy: Onko se hyvä neuvo? Lapsi ympyröi peukalon. Alhaalla hän piirtää kummallekin lapselle heijastimet niin, että ne roikkuvat polven korkeudella.',
        b: [klopt({ n: 3, h: 330, bank: [{ t: 'Heijastin roikkuu polven korkeudella.', ok: true }, { t: 'Heijastin kuuluu molemmille puolille.', ok: true }, { t: 'Retkellä jokaisella on heijastinliivi.', ok: true }, { t: 'Tarvitsen heijastimen myös, kun kävelen aikuisen kanssa.', ok: true }, { t: 'Vaihdan heijastimen, kun se on naarmuuntunut.', ok: true }, { t: 'Pidän heijastimen taskussa, jotta se ei katoa.', ok: false, key: 'heijastimen pitää roikkua ulkona' }, { t: 'Käytän heijastinta vain, kun on lunta.', ok: false, key: 'heijastin on tärkein, kun maa on musta' }, { t: 'En tarvitse heijastinta, koska näen itse auton.', ok: false, key: 'myös kuljettajan pitää nähdä minut' }, { t: 'Heijastin kuuluu takin alle piiloon.', ok: false, key: 'valon pitää osua siihen' }] }), heijastimet({ h: 330 })], key: 'Heijastimet roikkuvat polven korkeudella, yksi kummallakin puolella.', praat: 'Miltä puolelta auto voi tulla?' },
    ],
  });

/* ---------------------------------------------------------------- K-054 */
add({ verhot: ['paksut verhot', 'furniture/curtains'], ikkuna: ['ikkunalasi', 'o:fenetrearbre'], purkki: ['lasipurkki', 'kitchen tools/jar'], kelmu: ['kelmu', 'o:film'], muovipullo: ['muovipullo', 'At the Supermarket/water'], silmalasit: ['silmälasit', 'o:lunettes'], leikkuulauta: ['leikkuulauta', 'kitchen tools/cutting_board'], voipaperi: ['voipaperi', 'o:calque'], maitolasi: ['himmeä lasi', 'o:depoli'], pussi: ['valkoinen muovipussi', 'o:sachetblanc'], leivinpaperi: ['leivinpaperi', 'o:cuisson'], kangas: ['paksu kangas', 'x:handdoek~1'], pahvi: ['pahvi', 'o:cartonplat'] });
const LAPI = ['ikkuna', 'lasi', 'purkki', 'kelmu', 'muovipullo', 'silmalasit', 'suurennuslasi'], EILAPI = ['pahvilaatikko', 'kangas', 'lautanen', 'reppu', 'leikkuulauta', 'ovi', 'kattila', 'tyyny', 'kirja'], HIMMEA = ['voipaperi', 'maitolasi', 'leivinpaperi', 'pussi'], KISSA = ['o:chatderriere#oui', 'o:chatderriere#mal', 'o:chatderriere#non'];
/** level 2, below: what I found out is used: do I want to see through it or not? */
const SOPII = [{ say: 'Haluan nähdä avaamatta, montako keksiä on jäljellä. Mihin panen keksit?', r: 'purkki', x: ['kattila', 'pahvilaatikko'] }, { say: 'Kukaan ei saa vielä nähdä lahjaa. Mihin panen sen?', r: 'pahvilaatikko', x: ['purkki', 'kelmu'] }, { say: 'Ulkona sataa. Minkä takaa katselen sadetta?', r: 'ikkuna', x: ['ovi', 'verhot'] }, { say: 'Aurinko paistaa, mutta vauva nukkuu. Mitä vedämme ikkunan eteen?', r: 'verhot', x: ['kelmu', 'silmalasit'] }];
p('K-054', 'lapinakyva', 'Näkyykö läpi? Lasi, kangas ja pahvi',
  ['Pane tavara kissan kuvan eteen. Näkyykö kissa vielä? Väritä ympyrä.', 'Näkyykö siitä läpi vai ei? Väritä ympyrä. Ympyröi sitten sopiva tavara.', 'Näkyykö hyvin, huonosti vai ei lainkaan? Väritä ympyrä. Ympyröi sitten majaan sopiva.'],
  'Lapsi panee tavaroita kuvan eteen, katsoo, näkyykö kuva läpi, ja oppii sanat läpinäkyvä ja läpinäkymätön kokeilemalla itse.', 'Tutkin, minkä läpi näen ja minkä läpi en.',
  {
    letop: 'Lasi voi mennä rikki: aikuinen pitää lasitavaroista kiinni. Muovipussi ja kelmu eivät koskaan kuulu kasvojen eteen.',
    lv: [
      { zo: 'Kiinnittäkää kissan kuva seinälle ja viekää jokainen tavara vuorollaan sen eteen. Ikkunaa ja ovea ei siirretä: viekää kissan kuva niiden taakse. Lapsi arvaa ensin, katsoo sitten ja värittää oikean ympyrän.',
        b: [tabel({ n: 4, h: 690, headH: 160, colPx: 114, leadW: 150, kop: [['kylla', 'kissa näkyy', KISSA[0]], ['ei', 'kissa ei näy', KISSA[2]]], bak: [LAPI.slice(0, 6), EILAPI] })], praat: 'Miksi ikkunassa on lasi eikä pahvia?' },
      { zo: 'Arvatkaa ensin ja kokeilkaa sitten. Läpinäkyvä: näen sen läpi. Läpinäkymätön: en näe mitään sen läpi. Lapsi värittää yhden ympyrän neljältä ensimmäiseltä riviltä. Alhaalla hän käyttää sitä, mitä huomasi: hän valitsee tavaran, joka sopii.',
        b: [tabel({ n: 4, h: 450, headH: 112, colPx: 84, kop: [['kylla', 'läpinäkyvä', KISSA[0]], ['ei', 'läpinäkymätön', KISSA[2]]], bak: [LAPI.filter((q) => q !== 'purkki' && q !== 'ikkuna'), EILAPI.filter((q) => !['pahvilaatikko', 'kangas'].includes(q))] }), kies({ n: 2, h: 246, picMax: 92, free: true, bank: SOPII })], praat: 'Tuleeko läpinäkymättömästä tavarasta varjo? Kokeilkaa lampulla.' },
      { zo: 'Keskimmäinen sarake on aineille, joista valo tulee läpi mutta kissa näkyy huonosti. Lapsi värittää ympyrät. Lue sitten alimman rivin kysymys. Lapsi ympyröi aineen, joka sopii majaan.',
        b: [tabel({ n: 5, h: 510, headH: 108, colPx: 68, kop: [['hyvin', 'näkyy hyvin', KISSA[0]], ['huonosti', 'näkyy huonosti', KISSA[1]], ['ei', 'ei näy lainkaan', KISSA[2]]], bak: [LAPI.filter((q) => q !== 'silmalasit' && q !== 'suurennuslasi'), HIMMEA, EILAPI] }),
          kies({ n: 1, h: 160, picMax: 122, leadW: 150, namen: false, bank: [{ say: 'Haluat katsella lintuja majan ikkunasta. Minkä aineen valitset ikkunaan?', lead: 'o:cabane#fenetre', r: ['läpinäkyvä muovi', 'o:mat#transp'], x: [['pahvi', 'o:mat#carton'], ['leivinpaperi', 'o:mat#cuisson'], ['puu', 'o:mat#bois']] }, { say: 'Haluat olla majassa piilossa. Minkä aineen valitset oveen?', lead: 'o:cabane#porte', r: ['puu', 'o:mat#bois'], x: [['läpinäkyvä muovi', 'o:mat#transp'], ['kelmu', 'o:mat#film']] }, { say: 'Haluat, että majasta näkee ulos. Minkä aineen valitset ikkunaan?', lead: 'o:cabane#fenetre', r: ['läpinäkyvä muovi', 'o:mat#transp'], x: [['puu', 'o:mat#bois'], ['pahvi', 'o:mat#carton']] }, { say: 'Haluat, että majaan tulee valoa mutta kukaan ei näe sisään. Minkä aineen valitset ikkunaan?', lead: 'o:cabane#fenetre', r: ['leivinpaperi', 'o:mat#cuisson'], x: [['läpinäkyvä muovi', 'o:mat#transp'], ['pahvi', 'o:mat#carton'], ['puu', 'o:mat#bois']] }] })],
        praat: 'Missä haluat nähdä läpi? Missä et halua?' },
    ],
  });

/* ---------------------------------------------------------------- K-097 */
add({ maapallo: ['maapallo', 'o:jorden'], kuuT: ['kuu', 'o:manen'], tahdet: ['tähdet', 'o:stjarnor'], otava: ['Otava', 'w:karlavagnen'], revontulet: ['revontulet', 'w:norrsken'] });
const TAIVAS = [['aurinko', 'Olen lähin tähti ja lämmitän maapalloa. Kuka olen?', ['kuuT', 'maapallo', 'tahdet']], ['aurinko', 'Kun minä nousen, tulee aamu. Kuka olen?', ['otava', 'kuuT', 'revontulet']], ['maapallo', 'Minulla on meret ja metsät. Sinä asut minussa. Kuka olen?', ['kuuT', 'aurinko', 'tahdet']], ['maapallo', 'Olen pyöreä kuin appelsiini, ja kaikki ihmiset asuvat minussa. Kuka olen?', ['aurinko', 'kuuT', 'otava']], ['kuuT', 'Kierrän maapalloa. Välillä näytät minusta vain puolikkaan. Kuka olen?', ['aurinko', 'maapallo', 'otava']], ['kuuT', 'Ihminen on kävellyt minun päälläni. Kuka olen?', ['aurinko', 'tahdet', 'revontulet']], ['tahdet', 'Meitä on taivaalla hyvin paljon. Näytämme pieniltä, koska olemme kaukana. Keitä olemme?', ['kuuT', 'aurinko', 'maapallo']], ['tahdet', 'Tuikimme yöllä, kun taivas on pilvetön. Keitä olemme?', ['maapallo', 'aurinko', 'revontulet']], ['otava', 'Minussa on seitsemän tähteä, ja näytän kauhalta. Kuka olen?', ['revontulet', 'kuuT', 'aurinko']], ['otava', 'Olen tähtikuvio, ja minussa on pitkä varsi. Kuka olen?', ['maapallo', 'revontulet', 'aurinko']], ['revontulet', 'Loimuan talviyönä vihreänä, useimmin Lapissa. Mitä olen?', ['otava', 'aurinko', 'maapallo']], ['revontulet', 'Näytän vihreältä verholta, joka liikkuu yötaivaalla. Mitä olen?', ['kuuT', 'otava', 'aurinko']]];
p('K-097', 'taivas', 'Aurinko, maapallo, kuu ja tähdet',
  ['Kuuntele arvoitus. Mikä se on? Ympyröi yksi kuva joka riviltä.', 'Kuuntele arvoitukset ja ympyröi kuvat. Piirrä alas taivas päivällä ja yöllä.', 'Kuuntele. Pitääkö se paikkansa? Ympyröi peukalo. Piirrä alas oma tähtikuvio.'],
  'Lapsi tunnistaa arvoituksista auringon, maapallon, kuun ja tähdet ja kertoo, mitä taivaalla näkyy päivällä ja mitä yöllä.', 'Kerron, mitä taivaalla näkyy päivällä ja yöllä.',
  {
    zonder: ['stjarna', 'mane'],
    letop: 'Aurinkoon ei koskaan katsota suoraan, ei edes aurinkolaseilla.',
    weten: 'Aurinko on tähti. Se on paljon isompi kuin maapallo, ja maapallo on isompi kuin kuu. Kuvat eivät siis ole oikean kokoisia. Kuu näkyy usein myös päivällä. Otavan seitsemän kirkasta tähteä näkyvät Suomessa ympäri vuoden, kun on pimeää.',
    lv: [
      { zo: 'Lue arvoitus kaksi kertaa. Lapset saavat ensin kuiskata vastauksen kaverille. Sitten lapsi ympyröi kuvan.',
        b: [kies({ n: 4, h: 690, picMax: 150, free: true, bank: TAIVAS.filter((_, i) => i % 2 === 0).map(([r, say, x]) => ({ say, r, x })) })], praat: 'Mitä taivaalla näkyy juuri nyt?' },
      { zo: 'Lapsi ratkaisee ensin kolme arvoitusta. Alhaalle hän piirtää vasemmalle taivaan päivällä ja oikealle taivaan yöllä.',
        b: [kies({ n: 3, h: 450, picMax: 116, free: true, bank: TAIVAS.filter((_, i) => i % 2).map(([r, say, x]) => ({ say, r, x })) }), teken({ n: 2, h: 230, bij: ['o:ico-apresmidi', 'o:ico-nuit'] })], praat: 'Voiko kuu näkyä myös päivällä? Katsokaa pihalta, kun taivas on kirkas.' },
      { zo: 'Lue lause kaksi kertaa. Peukalo ylös: se pitää paikkansa. Peukalo alas: se ei pidä paikkaansa. Alhaalle lapsi piirtää tähtiä, yhdistää ne viivoilla ja antaa kuviolle nimen.',
        b: [klopt({ n: 4, h: 440, bank: [{ t: 'Aurinko on tähti.', ok: true }, { t: 'Aurinko on isompi kuin maapallo.', ok: true }, { t: 'Kuu kiertää maapalloa.', ok: true }, { t: 'Kuu näkyy joskus myös päivällä.', ok: true }, { t: 'Pilvien takana aurinko paistaa silti.', ok: true }, { t: 'Tähdet ovat taivaalla myös päivällä, mutta emme näe niitä.', ok: true }, { t: 'Aurinko sammuu yöksi.', ok: false, key: 'maapallo kääntyy' }, { t: 'Kuu on isompi kuin maapallo.', ok: false, key: 'kuu on pienempi' }, { t: 'Taivaalla on vain kymmenen tähteä.', ok: false, key: 'tähtiä on paljon enemmän' }, { t: 'Kuussa kasvaa metsää.', ok: false, key: 'kuussa on kiveä ja pölyä' }, { t: 'Maapallo on litteä kuin lautanen.', ok: false, key: 'maapallo on pyöreä kuin pallo' }] }), teken({ h: 240 })], praat: 'Mitä ottaisit mukaan kuuhun?' },
    ],
  });

/* ---------------------------------------------------------------- K-098 */
add({ kuuSirppi: ['kapea kuunsirppi', 'w:mane1'], kuuPuoli: ['puolikuu', 'w:mane2'], kuuMelkein: ['melkein pyöreä kuu', 'w:mane3'], kuuTaysi: ['täysikuu', 'w:mane4'] });
const KUUT = ['kuuSirppi', 'kuuPuoli', 'kuuMelkein', 'kuuTaysi'];
/** iltakuu: n evenings: a line for the date, an empty moon to fill in; tahti: a circle to colour under the evening with the roundest moon */
const iltakuu = ({ n, h, tahti }) => vrij(() => { const r = Math.ceil(n / 2), rh = Math.floor((h - (r - 1) * 12) / r), px = Math.min(rh - 24, tahti ? 128 : 168), w = Math.floor((V - 12) / 2); return { html: `<div data-fks-kuut="${n}" style="display:grid;grid-template-columns:1fr 1fr;gap:12px;width:${V}px;flex-shrink:0">${Array.from({ length: n }, () => cell(`<div style="line-height:0;flex-shrink:0">${K.svgBox(px, px, '0 0 100 100', '<rect x="1" y="1" width="98" height="98" rx="8" fill="#EEF1F6" stroke="#3A3530" stroke-width="1.6"/><circle cx="50" cy="50" r="38" fill="#FFFFFF" stroke="#3A3530" stroke-width="1.6"/>')}</div><div style="display:flex;flex-direction:column;align-items:center;gap:14px;flex:1 1 0">${Z.lijntje(w - px - 40, 44)}${tahti ? RING(T.ink) : ''}</div>`, `height:${rh}px;gap:12px;padding:8px;justify-content:space-between`, 'data-vk-draw="1"')).join('')}</div>`, words: ['iltoja ' + n] }; });
const KYSY = [{ say: 'Mikä kuu on aivan pyöreä?', r: 'kuuTaysi' }, { say: 'Mikä kuu on kuin ohut sirppi?', r: 'kuuSirppi' }, { say: 'Mistä kuusta näkyy tasan puolet?', r: 'kuuPuoli' }, { say: 'Mikä kuu on melkein pyöreä, mutta ei aivan?', r: 'kuuMelkein' }, { say: 'Mikä näistä on täysikuu?', r: 'kuuTaysi' }, { say: 'Mikä kuu on kaikkein kapein?', r: 'kuuSirppi' }, { say: 'Mikä näistä on puolikuu?', r: 'kuuPuoli' }];
const kuuBank = (k) => KYSY.map((q, i) => ({ ...q, g: q.r, x: KUUT.filter((z) => z !== q.r && (k === 4 || !(q.r === 'kuuTaysi' && z === 'kuuMelkein') && !(q.r === 'kuuMelkein' && z === 'kuuTaysi'))).slice(0, 3), i }));
p('K-098', 'kuupaivakirja', 'Kuupäiväkirja: miltä kuu näyttää tänä iltana?',
  ['Kuuntele kysymys. Ympyröi oikea kuu. Piirrä sitten kahtena iltana, miltä kuu näyttää.', 'Ympyröi oikea kuu. Piirrä sitten kuu neljänä iltana.', 'Ympyröi oikeat kuut. Piirrä neljä iltaa ja väritä pyöreimmän kuun ympyrä.'],
  'Lapsi katselee kuuta usean illan ajan aikuisen kanssa, piirtää sen valoisan osan ja huomaa, että kuu näyttää joka ilta vähän erilaiselta.', 'Huomaan, että kuu näyttää eri illoina erilaiselta.',
  {
    zonder: ['stjarna', 'mane', 'boll'],
    weten: 'Aloittakaa muutama päivä uudenkuun jälkeen: silloin kuu näkyy alkuillasta ja kasvaa joka ilta. Joulu-, tammi- ja helmikuussa on pimeää jo ennen nukkumaanmenoa. Kuu on aina pyöreä, mutta näemme siitä vain sen osan, jonka aurinko valaisee.',
    letop: 'Kaikki perheet eivät voi mennä iltaisin ulos. Katsokaa silloin kuuta yhdessä eskarista iltapäivällä, kun hämärtää. Myös pilvinen ilta on oikea vastaus: lapsi piirtää pilven.',
    lv: [
      { zo: 'Lue kysymys. Lapsi ympyröi oikean kuun. Moniste lähtee sitten kotiin kahdeksi illaksi, joiden välissä on muutama päivä. Aikuinen kirjoittaa päivän viivalle, ja lapsi värittää ympyrästä sen osan, joka loistaa taivaalla.',
        b: [kies({ n: 1, h: 220, picMax: 160, namen: false, bank: kuuBank(3) }), iltakuu({ n: 2, h: 220 }), teken({ h: 220, bij: ['o:lune'] })], key: 'Alhaalle lapsi piirtää, mitä muuta hän näki illalla ulkona.', praat: 'Missä suunnassa kuu oli? Näkyikö se puiden takaa?' },
      { zo: 'Lue kysymys. Lapsi ympyröi oikean kuun. Kahden viikon aikana hän katsoo sitten kuuta neljänä iltana aikuisen kanssa. Aikuinen kirjoittaa päivän viivalle, ja lapsi värittää valoisan osan.',
        b: [kies({ n: 1, k: 4, h: 190, picMax: 140, namen: false, bank: kuuBank(4) }), iltakuu({ n: 4, h: 486 })], praat: 'Pankaa päiväkirjat järjestykseen päivän mukaan. Miten kuu muuttui?' },
      { zo: 'Lue kaksi kysymystä. Lapsi ympyröi oikeat kuut. Hän täyttää sitten neljä iltaa kahden viikon aikana ja vertaa niitä: minä iltana kuu oli pyöreimmillään? Sen ympyrän hän värittää.',
        b: [kies({ n: 2, k: 4, free: true, h: 290, picMax: 116, namen: false, bank: kuuBank(4) }), iltakuu({ n: 4, h: 390, tahti: true })], praat: 'Kasvoiko kuu vai pieneni se? Mistä sen näkee?' },
    ],
  });
module.exports = LIST;
