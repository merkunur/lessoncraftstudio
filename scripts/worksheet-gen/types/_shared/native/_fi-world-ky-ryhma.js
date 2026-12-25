/**
 * _fi-world-ky-ryhma.js: the Finnish esiopetus pages of batch fi-world-ky for the unit about the group and friends (fik-yht-ryhma):
 * me and my friend, joining a game, the rules of the group, taking turns, kind words and hands, an own game, a place for everything.
 * An entry: p(id, mode, title, [instruction level 1, 2, 3], full skill sentence, short one, spec, new?).
 */
'use strict';
const K = require('./_fi-world-ky-kit.js'), Z = require('./_fi-world-ky-blok.js');
const { kies, oordeel, klopt, hoor, orde, lijn, eigen, teken, wissel, add, pic, again } = K;
add(require('../../../data/sach/fi-world-ky.js').D);
const LIST = [];
const p = (id, mode, title, lv, full, short, spec, nieuw) => LIST.push({ id, mode, title, lv, doel: short, full, short, spec: { doel: full, ...spec }, ...(nieuw ? { nieuw } : {}) });

/* ================================================================ K-750, K-887: minä ja kaverini */
const PIDAN = {
  elain: [['koira', 'pets/dog'], ['kissa', 'pets/cat'], ['kani', 'farm animals/rabbit'], ['hevonen', 'farm animals/horse'], ['kultakala', 'pets/goldfish'], ['kilpikonna', 'pets/tortoise']],
  ruoka: [['lettu', 'su/lettu'], ['keitto', 'x:suppe'], ['voileipä', 'x:brodskive'], ['spagetti', 'su/spaghetti'], ['hedelmät', 'o:frukt'], ['puuro', 'breakfast/porridge']],
  leikki: [['pelata jalkapalloa', 'a:fotboll'], ['rakentaa', 'a:bygga'], ['piirtää', 's:du-dessin'], ['pyöräillä', 'a:cyklar'], ['tanssia', 'a:dansar'], ['leikkiä nukella', 'a:docka']],
  paikka: [['ranta', 's:plage'], ['metsä', 'a:skogen'], ['leikkipuisto', 'a:parken'], ['kirjasto', 's:salle-biblio'], ['pulkkamäki', 'k:pulkkamaki'], ['oma sänky', 'around the house/bed']],
  soitin: [['rumpu', 'music/drum'], ['kitara', 'music/guitar'], ['kantele', 'su/kantele'], ['piano', 'music/piano'], ['viulu', 'music/violin'], ['trumpetti', 'music/trumpet']],
  aika: [['syksy', 's:automne'], ['talvi', 's:hiver'], ['kevät', 's:printemps'], ['kesä', 's:ete']],
  saa: [['aurinko', 'weather/sunny'], ['sade', 'weather/rainy'], ['lumisade', 'weather/snowflake'], ['sateenkaari', 'weather/rainbow'], ['ukkonen', 'weather/thunderstorm']],
  kulku: [['polkupyörä', 'vehicles/bicycle'], ['bussi', 'vehicles/bus'], ['juna', 'vehicles/train'], ['vene', 'vehicles/boat'], ['lentokone', 'vehicles/airplane']],
  marja: [['mansikka', 'fruits/strawberry'], ['mustikka', 'fruits/blueberry'], ['vadelma', 'fruits/raspberry'], ['omena', 'fruits/apple'], ['banaani', 'fruits/banana']],
  vaate: [['huppari', 'clothing/hoodie'], ['pipo', 'clothing/beanie'], ['pyjama', 'clothing/pajamas'], ['mekko', 'clothing/dress'], ['farkut', 'clothing/jeans']],
  lelu: [['nalle', 'toys/teddy_bear'], ['palikat', 'toys/blocks'], ['auto', 'toys/car'], ['nukke', 'toys/doll'], ['leija', 'toys/kite']],
};
const RIVI = {
  elain: { lead: 'o:ico-coeurvite', say: 'Mistä eläimestä pidät eniten?', o: PIDAN.elain }, ruoka: { lead: 'o:couvert', say: 'Mitä syöt mielelläsi?', o: PIDAN.ruoka }, leikki: { lead: 'toys/ball', say: 'Mitä teet mieluiten?', o: PIDAN.leikki },
  paikka: { lead: 'k:kyltti', say: 'Missä olet mielelläsi?', o: PIDAN.paikka }, soitin: { lead: 'music/note', say: 'Minkä soittimen ääni on sinusta kaunis?', o: PIDAN.soitin }, aika: { lead: 'o:rep-arbre', say: 'Mistä vuodenajasta pidät eniten?', o: PIDAN.aika },
  saa: { lead: 'o:soleil', say: 'Millaisesta säästä pidät eniten?', o: PIDAN.saa }, kulku: { lead: 'o:trainroue', say: 'Millä kulkisit mieluiten?', o: PIDAN.kulku }, marja: { lead: 'breakfast/smoothie', say: 'Minkä valitset pirtelöön?', o: PIDAN.marja },
  vaate: { lead: 'o:manteaupat#haut', say: 'Minkä vaatteen puet mielelläsi?', o: PIDAN.vaate }, lelu: { lead: 'o:pl-caisse', say: 'Millä leikit mielelläsi?', o: PIDAN.lelu },
};
const RIVIT = Object.values(RIVI);
p('K-750', 'mina', 'Tämä olen minä: tästä pidän',
  ['Piirrä itsesi. Väritä kummaltakin riviltä sen kuvan ympyrä, josta pidät eniten.', 'Väritä joka riviltä sen kuvan ympyrä, josta pidät. Piirrä tyhjään ruutuun jotain muuta.', 'Kirjoita nimesi. Piirrä itsesi ja kaverisi. Mistä pidätte molemmat? Väritä ympyrä.'],
  'Lapsi kertoo itsestään: mikä hänen nimensä on, mistä hän pitää, missä hän viihtyy ja kuka on hänelle tärkeä, ja kuuntelee muita.', 'Kerron muille, kuka olen ja mistä pidän.',
  {
    lv: [
      { zo: 'Anna lapselle peili. Katsokaa yhdessä: minkä väriset silmät ovat, millaiset hiukset? Lapsi piirtää itsensä isoon ruutuun. Sitten hän katsoo alarivien kuvat ja värittää ympyrän sen kuvan alta, josta pitää eniten.', b: [teken({ h: 370 }), eigen({ rijen: RIVIT, n: 2, k: 4, h: 310 })], key: 'Kaikki vastaukset ovat oikein. Kirjoita kääntöpuolelle, mitä lapsi kertoo.', praat: ['Mitä kukaan ei vielä tiedä sinusta?', 'Mikä saa sinut nauramaan?', 'Missä asiassa autat mielelläsi?'] },
      { zo: 'Lue kysymys. Lapsi värittää ympyrän sen kuvan alta, josta pitää. Rivin viimeinen ruutu on tyhjä: siihen lapsi piirtää jotain muuta, josta hän pitää.', b: [eigen({ rijen: RIVIT, n: 4, k: 3, h: 690, leeg: true, leadW: 104 })], key: 'Kaikki vastaukset ovat oikein. Kysy lisää: mikä siinä on mukavaa?', praat: ['Kuka ryhmässä pitää samasta asiasta kuin sinä?', 'Mistä pidit pienenä mutta et enää?', 'Mitä haluaisit kokeilla?'] },
      { zo: 'Lapsi kirjoittaa viivalle nimensä niin kuin osaa. Yhteen ruutuun hän piirtää itsensä, toiseen kaverin: ryhmästä, suvusta tai naapurista. Sitten he valitsevat yhdessä alariviltä sen, mikä sopii molemmille, ja värittävät sen ympyrän.', b: [Z.naam({ h: 96, p: 'o:ico-moi' }), teken({ n: 2, h: 380 }), eigen({ rijen: [{ lead: 'k:kyltti', say: 'Missä olette mielellänne yhdessä?', o: PIDAN.paikka }, { lead: 'toys/ball', say: 'Mitä teette mieluiten yhdessä?', o: PIDAN.leikki }, { lead: 'music/note', say: 'Mitä haluaisitte soittaa yhdessä?', o: PIDAN.soitin }], n: 1, k: 4, h: 180 })], key: 'Kaikki vastaukset ovat oikein. Anna lapsen kertoa, kuka kuvassa on.', praat: ['Mitä teet mieluiten kaverin kanssa?', 'Mistä tiesit, että teistä tuli kavereita?', 'Mitä hyvää kaveri sanoisi sinusta?'] },
    ],
  });

const SAMA = [['x:schoenpaar#schoenp', 1, 'saappaat', 'Katso saappaita.'], ['x:schoenpaar#schoend', 0, 'saappaat', 'Katso saappaita.'], ['s:paire-tshirtp', 1, 'paidat', 'Katso paitoja.'], ['s:paire-tshirtd', 0, 'paidat', 'Katso paitoja.'], ['s:paire-mainsp', 1, 'kädet', 'Katso, mitä he tekevät käsillään.'], ['x:holder#p', 1, 'tavara kädessä', 'Katso, mitä heillä on kädessä.'], ['x:holder#d', 0, 'tavara kädessä', 'Katso, mitä heillä on kädessä.'], ['x:luer#p', 1, 'pipot', 'Katso pipoja.'], ['x:luer#d', 0, 'pipot', 'Katso pipoja.'], ['k:pari-reppu#p', 1, 'reput', 'Katso reppuja.'], ['k:pari-reppu#d', 0, 'reput', 'Katso reppuja.'], ['k:pari-lapanen#p', 1, 'lapaset', 'Katso lapasia.'], ['k:pari-lapanen#d', 0, 'lapaset', 'Katso lapasia.'], ['k:pari-kuppi#p', 1, 'kupit', 'Katso kuppeja.'], ['k:pari-kuppi#d', 0, 'kupit', 'Katso kuppeja.']];
p('K-887', 'samaeri', 'Samanlaista vai erilaista? Minä ja kaverini',
  ['Ovatko ne samanlaiset vai erilaiset? Ympyröi oikea merkki.', 'Musta ympyrä on sinun, oranssi on kaverisi. Väritä oma ympyräsi joka riviltä.', 'Mitä teette yhdessä? Värittäkää ympyrät. Piirtäkää jotain samanlaista ja erilaista.'],
  'Lapsi etsii kaverin kanssa asioita, jotka ovat heillä samanlaisia, ja asioita, jotka ovat erilaisia, ja huomaa, että kumpikin on hyvä.', 'Huomaan, mikä meillä on samanlaista ja mikä erilaista.',
  {
    letop: 'Emme vertaile, miltä kenenkin keho näyttää, emmekä sitä, mitä joku ei osaa. Lapsi valitsee itse, mitä hän kertoo itsestään.',
    lv: [
      { zo: 'Lue, mitä lapsen pitää katsoa. Kaksi vihreää pistettä tarkoittaa: samanlainen. Vihreä ja oranssi piste tarkoittavat: erilainen. Lapsi ympyröi toisen merkin.', b: [oordeel({ n: 4, h: 690, tekens: [['samanlainen', (px) => pic('o:ico-pareil2', px, px, again)], ['erilainen', (px) => pic('o:ico-diff', px, px, again)]], bank: SAMA.map(([q, o, key, say]) => ({ ok: !!o, p: q, say, key })) })], praat: ['Mitä samaa on sinulla ja sillä, joka istuu vieressäsi?', 'Minkä värisiä vaatteita teillä on?', 'Kenellä ryhmässä on sama alkukirjain kuin sinulla?'] },
      { zo: 'Kaksi lasta tekee yhdessä. Se, jonka moniste on, värittää mustan ympyrän. Kaveri värittää oranssin. Katsokaa lopuksi: missä valitsitte saman?', b: [eigen({ rijen: RIVIT, n: 4, k: 4, h: 690, twee: true, leadW: 104 })], key: 'Kaikki vastaukset ovat oikein. Tärkeintä on juttelu: missä valitsitte saman, missä eri?', praat: ['Voiko olla kaveri, vaikka pitää eri asioista?', 'Mitä uutta kuulit kaverista?', 'Missä kaveri on hyvä? Kerro se hänelle.'] },
      { zo: 'Kaksi lasta istuu vierekkäin. Aloittakaa alhaalta: mitä haluatte tehdä yhdessä? Monisteen omistaja värittää mustan ympyrän ja kaveri oranssin. Sitten he piirtävät kahden samanlaisen pisteen ruutuun jotain, mikä heillä on samanlaista, ja toiseen ruutuun jotain, mikä on erilaista.', b: [teken({ n: 2, h: 420, bij: ['o:ico-pareil2', 'o:ico-diff'] }), wissel(...[{ lead: 'toys/ball', say: 'Mitä haluatte tehdä yhdessä?', o: PIDAN.leikki }, { lead: 'k:kyltti', say: 'Minne haluatte mennä yhdessä?', o: PIDAN.paikka }, { lead: 'o:couvert', say: 'Mitä haluatte syödä yhdessä?', o: PIDAN.ruoka }, { lead: 'music/note', say: 'Mitä haluatte soittaa yhdessä?', o: PIDAN.soitin }, { lead: 'breakfast/smoothie', say: 'Mitä panette yhteiseen pirtelöön?', o: PIDAN.marja }].map((q) => eigen({ rijen: [q], n: 1, k: 4, h: 250, twee: true, leadW: 104 })))], key: 'Kaikki vastaukset ovat oikein. Auta kysymyksellä, jos mitään ei tule mieleen: tanssitteko molemmat mielellänne, onko teillä samanvärinen pipo?', praat: ['Mitä voisitte oppia toisiltanne?', 'Mitä teette, kun haluatte leikkiä eri leikkejä?', 'Miksi on hyvä, että emme ole kaikki samanlaisia?'] },
    ],
  });

/* ================================================================ K-807 */
/** five ways into a game: every copy has a story of its own */
const kuvat = (L) => L.map(([w, q]) => ({ w, p: q })), sarja = (nimi, L, z = '') => kuvat(L.map((w, i) => [w, `k:sarja#${nimi}${i + 1}${z}`]));
const MUKAAN = [
  kuvat([['lapsi katsoo leikkiä', 'a:ser#0'], ['lapsi sanoo hei', 'a:hej#0'], ['lapsi kysyy, saako hän tulla mukaan', 'a:fraga#0'], ['kaikki leikkivät yhdessä', 'a:leker#0']]),
  sarja('tuo', ['lapsi katsoo rakentajia', 'lapsi tuo auton', 'lapsi kysyy, saako hän tulla mukaan', 'kaikki rakentavat yhdessä']),
  sarja('keraa', ['palikat ovat lattialla', 'lapsi auttaa keräämään', 'lapsi kysyy, lähtevätkö muut leikkimään', 'kaikki hyppivät narua']),
  sarja('yksin', ['yksi lapsi seisoo yksin', 'toinen lapsi huomaa hänet', 'toinen lapsi pyytää mukaan', 'kaikki kolme leikkivät'], '-230'),
  sarja('eiviela', ['lapsi kysyy, saako hän tulla mukaan', 'toinen vastaa: ei nyt', 'lapsi kertoo aikuiselle', 'lapsi rakentaa toisen kaverin kanssa'])];
const MUKAAN_ZO = ['Kerro kuvista: yksi lapsi haluaa mukaan pallopeliin. Mitä hän tekee ensin?', 'Kerro kuvista: yksi lapsi haluaa rakentaa muiden kanssa. Mitä hän tekee ensin?', 'Kerro kuvista: muut siivoavat vielä. Mitä lapsi tekee ensin?', 'Kerro kuvista: yksi lapsi on yksin. Kuka huomaa hänet, ja mitä sitten tapahtuu?', 'Kerro kuvista: lapsi kysyy, mutta toinen haluaa pelata rauhassa. Mitä lapsi tekee sitten?'];
const HALUAA = 'Lapsi haluaa mukaan leikkiin. Katso, mitä hän tekee.';
p('K-807', 'mukaan', 'Saanko tulla mukaan leikkiin?',
  ['Pääseekö lapsi näin mukaan leikkiin? Ympyröi peukalo.', 'Miten lapset pääsevät leikkimään yhdessä? Kirjoita kuviin 1, 2, 3 ja 4.', 'Kuuntele. Mitä sanot tai teet? Ympyröi 1, 2 tai 3. Piirrä alas teidän leikkinne.'],
  'Lapsi osaa mennä mukaan leikkiin ystävällisesti: hän katsoo, tervehtii ja kysyy, ja hän pyytää mukaan myös sen, joka on yksin.', 'Osaan kysyä, pääsenkö mukaan, ja pyydän muita mukaan.',
  {
    letop: 'Jos muut sanovat ei, lapsi tarvitsee aikuista. Aikuisen tehtävä on huolehtia, ettei kukaan jää ulkopuolelle.',
    lv: [
      { zo: 'Muut leikkivät jo. Yksi lapsi haluaa mukaan. Näyttele tilanne ensin nalleilla. Kysy joka kuvasta: mitä lapsi tekee, ja miltä se tuntuu muista?', b: [oordeel({ n: 4, h: 690, bank: [
        { ok: true, p: 'a:hej#*', say: HALUAA, key: 'sanoo hei' }, { ok: true, p: 'a:fraga#*', say: HALUAA, key: 'kysyy: saanko tulla mukaan?' }, { ok: true, p: 'a:ser#*', say: 'Lapsi katsoo ensin, mitä muut leikkivät. Sitten hän aikoo kysyä.', key: 'katsoo ensin leikkiä' }, { ok: true, p: 'x:geef', say: 'Lapsi haluaa leikkiä toisen kanssa. Katso hänen käsiään.', key: 'antaa toiselle tavaran' }, { ok: true, p: 'a:bjuder#*', say: 'Yksi lapsi on vielä yksin. Katso, mitä muut tekevät.', key: 'pyytää mukaan' },
        { ok: false, p: 'a:knuffar#*', say: HALUAA, key: 'tönii' }, { ok: false, p: 's:arrache#*', say: HALUAA, key: 'ottaa toisen lelun' }, { ok: false, p: 'a:tarmossan#*', say: HALUAA, key: 'ottaa toisen pipon' }, { ok: false, p: 'a:river#*', say: HALUAA, key: 'kaataa toisen tornin' }, { ok: false, p: 'a:kastar#*', say: HALUAA, key: 'heittää palikan' }] })], praat: ['Mitä sinä sanot, kun haluat mukaan?', 'Miltä tuntuu, kun joku pyytää sinut mukaan?', 'Mistä näet, että joku haluaisi mukaan?'] },
      { zo: MUKAAN_ZO.map((s) => `${s} Lapsi kirjoittaa numerot ja kertoo tarinan. Leikkikää sama sitten itse.`), b: [orde({ cols: 2, h: 690, rijen: MUKAAN })], praat: ['Mitä teet, jos muut sanovat: ei juuri nyt?', 'Mikä neljästä kohdasta on sinulle vaikein?', 'Mitä leikkiä on helppo laajentaa niin, että yksi mahtuu lisää?'] },
      { zo: 'Lue, mitä tapahtuu, ja sitten kolme lausetta. Mitä sinä sanot tai teet? Alaruutuun lapsi piirtää leikin, johon kaikki mahtuvat mukaan.', b: [hoor({ n: 3, h: 440, leadW: 200, bank: [
        { v: 'Uusi lapsi seisoo yksin.', lead: 'a:ensam', r: 'Hei! Lähdetkö leikkimään?', x: ['Tuo on minun paikkani, mene pois siitä.', 'Miksi seisot aina yksin?'] },
        { v: 'Haluat mukaan leikkiin, joka on jo alkanut.', lead: 'a:fraga', r: 'Voisinko minä olla vaikka kauppias?', x: ['Teidän leikkinne on tyhmä.', 'Nyt minä määrään tätä leikkiä.'] },
        { v: 'Et tiedä, mikä toisen lapsen nimi on.', lead: 'a:hej', r: 'Minä olen Omar. Kuka sinä olet?', x: ['Sinä siinä, tule heti tänne!', 'Ihan sama, kuka olet.'] },
        { v: 'Toinen ei puhu vielä suomea.', lead: 's:af-parle', r: 'Näytän kädellä: tule tänne!', x: ['Sanon saman uudestaan ja huudan kovaa.', 'Et voi leikkiä, kun et puhu.'] },
        { v: 'Toinen sanoo: haluan nyt piirtää yksin.', lead: 's:du-dessin', r: 'Selvä. Leikitään myöhemmin.', x: ['Sitten et ole enää minun kaverini.', 'Istun tähän silti ja otan kyniäsi.'] },
        { v: 'Teillä oli hauskaa, ja sinun pitää lähteä kotiin.', lead: 'a:vinkja', r: 'Jatketaanko huomenna siitä, mihin jäimme?', x: ['Ensi kerralla otan jonkun muun.', 'Sinä saat siivota kaiken.'] },
        { v: 'Kolmas lapsi katsoo, kun te keinutte.', lead: 's:balancoire2', r: 'Seuraavaksi on sinun vuorosi.', x: ['Älä tuijota meitä.', 'Tämä keinu on vain meille kahdelle.'] },
        { v: 'Lapsella ei ole paria piiritanssissa.', lead: 'a:ringdans', r: 'Tule tähän minun viereeni!', x: ['Mene sinä istumaan penkille.', 'Meitä on jo liikaa.'] },
      ] }), teken({ h: 236 })], key: 'Ruudussa on lapsen oma leikki.', praat: ['Kenet voisit pyytää mukaan tänään?', 'Mitä aikuinen voi tehdä, jos kukaan ei ota mukaan?', 'Millaiseen leikkiin mahtuu koko ryhmä?'] },
    ],
  });

/* ================================================================ K-960: aamupiiri, leikki, siivous, ruokailu, piha */
const SOVITTU = [
  { ok: true, p: 's:couloir', say: 'Katso lapsia käytävällä.', key: 'kävelevät' }, { ok: true, p: 'x:haandopp', say: 'On aamupiiri. Katso lapsia.', key: 'viittaavat' }, { ok: true, p: 's:range-caisse#*', say: 'Leikki loppui. Katso palikoita.', key: 'siivoaa palikat' }, { ok: true, p: 'a:tvatta#*', say: 'Kohta syödään. Katso käsiä.', key: 'pesee kädet' },
  { ok: true, p: 's:balancoire2', say: 'Ollaan pihalla. Katso keinua.', key: 'odottaa vuoroaan' }, { ok: true, p: 's:histoirelue', say: 'Aikuinen lukee. Katso lapsia.', key: 'kuuntelevat' }, { ok: true, p: 's:debarrasse#*', say: 'Ruoka on syöty. Katso lautasia.', key: 'vie lautasensa pois' }, { ok: true, p: 'a:delar', say: 'Kaksi lasta piirtää. Katso tusseja.', key: 'jakavat tussit' },
];
const RIKKI = [
  { ok: false, p: 's:couloircourt#*', say: 'Katso lasta käytävällä.', key: 'juoksee sisällä' }, { ok: false, p: 's:parlenttous', say: 'On aamupiiri. Katso lapsia.', key: 'puhuvat yhtä aikaa' }, { ok: false, p: 's:feutresparterre#*', say: 'Piirustus on valmis. Katso tusseja.', key: 'jättää tussit lattialle' }, { ok: false, p: 's:doublefile', say: 'Kohta syödään. Katso jonoa.', key: 'etuilee' },
  { ok: false, p: 'a:tarallt', say: 'Kaksi lasta piirtää. Katso tusseja.', key: 'pitää kaikki tussit' }, { ok: false, p: 'a:knuffar#*', say: 'Ollaan pihalla. Katso lasten käsiä.', key: 'tönii' }, { ok: false, p: 'a:hinktar#*', say: 'Ollaan pihalla. Katso ämpäriä.', key: 'ei anna toisen leikkiä' }, { ok: false, p: 'a:kastar#*', say: 'Leikki on kesken. Katso palikkaa.', key: 'heittää palikan' },
];
/* a floor full of blocks and balls makes children fall as well: rules with the same reason never stand on one sheet */
const SYYT = [['kävellä', 'siivota', 'pallot korissa'], ['vaihtaa vuoroa', 'pyytää mukaan'], ['siivota', 'kirjat hyllyssä']], samaSyy = (a, b) => SYYT.some((q) => q.includes(a.l[0]) && q.includes(b.l[0]));
const SAANNOT = [
  { say: 'Sisällä liikumme rauhallisesti.', r: ['kävellä sisällä', 's:couloir'], x: [['juosta sisällä', 's:couloircourt#3']] }, { say: 'Aamupiirissä puhumme yksi kerrallaan.', r: ['viitata', 'x:haandopp'], x: [['puhua yhtä aikaa', 's:parlenttous']] },
  { say: 'Leikin jälkeen siivoamme.', r: ['kerätä palikat laatikkoon', 's:range-caisse#2'], x: [['jättää tussit lattialle', 's:feutresparterre#5']] }, { say: 'Jaamme yhteiset tavarat.', r: ['pitää tussit keskellä pöytää', 'a:delar'], x: [['pitää kaikki tussit itsellä', 'a:tarallt#2']] },
  { say: 'Odotamme omaa vuoroa.', r: ['seisoa keinun vieressä', 's:balancoire2'], x: [['etuilla jonossa', 's:doublefile']] }, { say: 'Lohdutamme, kun joku on surullinen.', r: ['mennä toisen luo', 'a:trostar#5'], x: [['nauraa toiselle', 'a:skrattar#1']] },
  { say: 'Pihalla pidämme toisistamme huolta.', r: ['auttaa toinen ylös', 'a:hjalpupp#6'], x: [['töniä', 'a:knuffar#4']] }, { say: 'Hiekkalaatikon lelut ovat meidän kaikkien.', r: ['kantaa ämpäriä yhdessä', 'a:hinkdela'], x: [['pitää ämpäri itsellä', 'a:hinktar#1']] },
  { say: 'Kun aikuinen lukee, olemme hiljaa.', r: ['istua ja kuunnella', 's:histoirelue'], x: [['kaataa toisen torni', 'a:river#7']] }, { say: 'Syömme aina puhtain käsin.', r: ['pestä kädet', 'a:tvatta#3'], x: [['maalata', 'a:malar#6']] },
];
p('K-960', 'saannot', 'Teemme ryhmän säännöt yhdessä',
  ['Kuuntele sääntö. Mikä kuva sopii siihen? Ympyröi se.', 'Toimivatko he niin kuin on sovittu? Ympyröi peukalo.', 'Miksi meillä on tämä sääntö? Vedä viiva oikeaan kuvaan. Piirrä alas sääntö.'],
  'Lapsi on mukana keksimässä ryhmän sääntöjä aamupiiriin, leikkiin, siivoukseen, ruokailuun ja pihalle ja osaa kertoa, miksi niitä on.', 'Tunnen ryhmän säännöt ja kerron, miksi niitä on.',
  {
    weten: 'Sääntö toimii parhaiten, kun lapset ovat itse keksineet sen. Kolme tai viisi sääntöä riittää. Sanokaa sääntö niin, että siitä kuulee, mitä tehdään, ei vain mitä ei saa. Piirtäkää säännöistä yhdessä kuvat ja ripustakaa ne seinälle.',
    lv: [
      { zo: 'Lue sääntö. Lapsi etsii kuvan, jossa tehdään juuri niin, ja ympyröi sen. Näytelkää sääntö sitten itse.', b: [kies({ n: 4, k: 2, h: 690, picMax: 190, bank: SAANNOT })], praat: ['Mitä muita sääntöjä meillä on? Miten näyttäisimme ne kuvassa?', 'Mikä sääntö auttaa sinua eniten?', 'Kuka meidän sääntömme keksi?'] },
      { zo: 'Katsokaa yksi kuva kerrallaan. Kysy ensin: mitä tässä tapahtuu? Jos lapset toimivat niin kuin meillä on sovittu, lapsi ympyröi peukalon ylös. Jos eivät, hän ympyröi peukalon alas.', b: [oordeel({ n: 6, h: 690, bank: SOVITTU.concat(RIKKI) })], praat: ['Mitä peukalo alas -kuvan lapsi voisi tehdä sen sijaan? Näytelkää se.', 'Mitä sanot ystävällisesti, kun joku unohtaa säännön?', 'Saako aikuinen unohtaa säännön?'] },
      { zo: 'Kysy joka säännöstä: mitä voi tapahtua, jos emme tee niin? Lapsi vetää viivan säännöstä syyhyn. Alaruutuun hän piirtää säännön, joka on hänestä tärkeä.', b: [lijn({ n: 4, h: 480, niet: samaSyy, paren: [
        { say: 'Sisällä kävelemme. Miksi?', l: ['kävellä', 's:couloir'], r: ['muuten joku kaatuu', 's:genou'] }, { say: 'Pesemme kädet. Miksi?', l: ['pestä kädet', 'a:tvatta#1'], r: ['muuten moni sairastuu', 'a:hemmasjuk'] }, { say: 'Puhumme yksi kerrallaan. Miksi?', l: ['viitata', 'x:haandopp'], r: ['muuten melu sattuu korviin', 's:af-bruit'] },
        { say: 'Keräämme palikat. Miksi?', l: ['siivota', 's:range-caisse'], r: ['muuten palikoita katoaa', 'x:leteklosser'] }, { say: 'Vaihdamme vuoroa. Miksi?', l: ['vaihtaa vuoroa', 's:velotour'], r: ['muuten tulee riita', 's:sol-tire'] }, { say: 'Pyydämme mukaan. Miksi?', l: ['pyytää mukaan', 'a:bjuder'], r: ['muuten joku jää yksin', 'a:ensam'] },
        { say: 'Suljemme tussin korkin. Miksi?', l: ['tussi korkki kiinni', 'o:feutre#ferme'], r: ['muuten tussi kuivuu', 'o:feutre#ouvert'] }, { say: 'Ripustamme takin naulaan. Miksi?', l: ['takki naulassa', 'o:manteaupat#haut'], r: ['muuten takki likaantuu lattialla', 'o:manteaupat#bas'] }, { say: 'Laitamme pallot koriin. Miksi?', l: ['pallot korissa', 'k:pallot#ok'], r: ['muuten pallot vierivät jalkoihin', 'k:pallot#ei'] }, { say: 'Pidämme kirjoista huolta. Miksi?', l: ['kirjat hyllyssä', 'o:livres#droits'], r: ['muuten kirja menee rikki', 'o:livredechire'] }] }), teken({ h: 196 })],
        key: 'Ruudussa on lapsen oma sääntö. Anna hänen kertoa siitä.', praat: ['Mikä sääntö on joskus vaikea? Mikä silloin auttaa?', 'Voiko säännön muuttaa? Miten se tehdään?', 'Mikä sääntö sopii joka paikkaan?'] },
    ],
  });

/* ================================================================ K-713 */
const JAKAA = [{ ok: true, p: 'a:delar', say: 'Kaksi lasta piirtää. Katso tusseja.', key: 'jakavat tussit' }, { ok: true, p: 's:velotour', say: 'Katso pyörää.', key: 'vaihtavat vuoroa' }, { ok: true, p: 'a:delarbil', say: 'Katso autoa.', key: 'ajavat vuorotellen' }, { ok: true, p: 'a:hinkdela', say: 'Katso ämpäriä.', key: 'kantavat yhdessä' }, { ok: true, p: 's:sol-ensemble', say: 'Katso pyörää.', key: 'ajavat yhdessä' }, { ok: true, p: 'a:turnalle', say: 'Katso nallea.', key: 'leikkivät yhdessä' },
  { ok: false, p: 'a:tarallt#*', say: 'Kaksi lasta piirtää. Katso tusseja.', key: 'pitää kaikki tussit' }, { ok: false, p: 'a:drarbil#*', say: 'Katso autoa.', key: 'repivät autoa' }, { ok: false, p: 's:arrache#*', say: 'Katso, mitä lelulle tapahtuu.', key: 'ottaa lelun toiselta' }, { ok: false, p: 'a:hinktar#*', say: 'Katso ämpäriä.', key: 'pitää ämpärin itsellään' }, { ok: false, p: 's:doublefile', say: 'Katso jonoa.', key: 'etuilee' }];
const PAAT = { 0: 'o:tete-noe', 1: 'o:tete-ines', 2: 'o:tete-jeanne', 3: 'o:tete-awa', 4: 'o:tete-lea', 5: 'o:tete-karim', 6: 'o:tete-malo' };
add({ h0: ['lapsi, jolla on vaalea lyhyt tukka', PAAT[0]], h1: ['lapsi, jolla on iso kihara tukka', PAAT[1]], h2: ['lapsi, jolla on ruskea poninhäntä', PAAT[2]], h3: ['lapsi, jolla on kaksi nutturaa', PAAT[3]], h4: ['lapsi, jolla on pitkä punainen tukka', PAAT[4]], h5: ['lapsi, jolla on sininen paita', PAAT[5]], h6: ['lapsi, jolla on vaaleansininen paita', PAAT[6]] });
const VUORO = [['0101', 0], ['23232', 3], ['4545', 4], ['061061', 0], ['315315', 3], ['246246', 2], ['16161', 6], ['524524', 5], ['3636', 3], ['20202', 0]];
p('K-713', 'vuoro', 'Vuorotellen ja yhdessä: kenen vuoro nyt on?',
  ['Onko kaikilla mukavaa? Ympyröi peukalo.', 'Miten riita ratkeaa? Vedä viiva riidasta ratkaisuun.', 'Katso jonoa tarkasti. Kenen vuoro on nyt? Ympyröi se lapsi.'],
  'Lapsi jakaa tavaroita, odottaa vuoroaan ja selvittää rivistä, kenen vuoro tulee seuraavaksi, ja keksii kaverin kanssa ratkaisun riitaan.', 'Jaan, odotan ja tiedän, kenen vuoro on seuraavaksi.',
  {
    lv: [
      { zo: 'Kysy joka kuvasta: onko kuvassa kaikilla mukavaa, kun he tekevät näin? Jos on, lapsi ympyröi peukalon ylös. Jos ei, hän ympyröi peukalon alas.', b: [oordeel({ n: 4, h: 690, bank: JAKAA })], praat: ['Mitä on helppo jakaa? Mitä on vaikea jakaa?', 'Mitä omaa sinun ei tarvitse jakaa?', 'Miltä tuntuu, kun joku jakaa kanssasi?'] },
      { zo: 'Vasemmalla kaksi lasta riitelee. Oikealla he ovat keksineet ratkaisun. Lapsi etsii saman tavaran ja vetää viivan.', b: [lijn({ n: 4, h: 690, paren: [
        { say: 'Kumpikin haluaa auton.', l: ['lapset vetävät autosta', 'a:drarbil'], r: ['he ajavat autolla vuorotellen', 'a:delarbil'] }, { say: 'Kumpikin haluaa nallen.', l: ['toinen pitää nallen itsellään', 'a:tarnalle'], r: ['he leikkivät nallella yhdessä', 'a:turnalle'] }, { say: 'Toisella on kaikki tussit.', l: ['toinen pitää kaikki tussit', 'a:tarallt'], r: ['tussit ovat keskellä pöytää', 'a:delar'] },
        { say: 'Kumpikin haluaa pyörän.', l: ['lapset vetävät pyörästä', 's:sol-tire'], r: ['he ajavat pyörällä yhdessä', 's:sol-ensemble'] }, { say: 'Kumpikin haluaa keinun.', l: ['lapset riitelevät keinusta', 'a:b1'], r: ['toinen antaa vauhtia, toinen keinuu', 'a:b6'] }, { say: 'Kumpikin haluaa ämpärin.', l: ['toinen pitää ämpärin itsellään', 'a:hinktar'], r: ['he kantavat ämpäriä yhdessä', 'a:hinkdela'] },
        { say: 'Toinen kaatoi tornin.', l: ['toinen kaataa tornin', 'a:river'], r: ['he rakentavat tornin uudestaan yhdessä', 'a:bygger'] }, { say: 'Kumpikin haluaa puhua.', l: ['lapset puhuvat yhtä aikaa', 's:coupeparole'], r: ['he viittaavat ja odottavat', 'x:haandopp'] }, { say: 'Toinen sai enemmän keksejä.', l: ['keksit on jaettu epätasan', 'x:verdeeld#1-5'], r: ['keksit on jaettu tasan', 'x:verdeeld#3-3'] }, { say: 'Kumpikin haluaa olla ensimmäinen.', l: ['lapsi etuilee jonossa', 's:doublefile'], r: ['lapset kävelevät jonossa', 's:couloir'] }] })], praat: ['Keksikää vielä yksi ratkaisu. Niitä on melkein aina monta.', 'Mikä näistä ratkaisuista toimisi meillä?', 'Mitä teet, kun kumpikaan ei halua antaa periksi?'] },
      { zo: 'Kerro: lapset vaihtavat keinussa vuoroa. Kun kaikki ovat keinuneet, sama järjestys alkaa alusta. Lapsi katsoo jonoa vasemmalta oikealle ja miettii, kuka kuuluu kysymysmerkin paikalle.', b: [kies({ n: 4, k: 3, h: 690, leadW: 372, picMax: 84, free: true, bank: VUORO.map(([s, r]) => ({ say: 'Kenen vuoro on nyt?', lead: `x:${s.length > 5 ? 'rijl' : 'rij'}#${s}?`, r: 'h' + r, x: ['h' + ((r + 2) % 7), ...[...new Set([...s])].filter((q) => Number(q) !== r).map((q) => 'h' + q), 'h' + ((r + 4) % 7)].filter((q, i, a) => a.indexOf(q) === i) })) })],
        weten: 'Joissakin jonoissa vuorottelee kaksi lasta, joissakin kolme. Osoittakaa kuvia ja sanokaa ääneen: ensin tämä, sitten tämä, sitten tämä, ja nyt?', praat: ['Miten päätämme, kuka aloittaa? Osaatteko lorun ”Entten tentten teelikamentten”?', 'Mitä voit tehdä, kun odotat omaa vuoroasi?', 'Mistä tiedämme, milloin vuoro vaihtuu? Tiimalasista, laulusta vai laskemisesta?'] },
    ],
  });

/* ================================================================ K-709 */
p('K-709', 'ystavalliset', 'Ystävälliset sanat ja ystävälliset kädet',
  ['Katso käsiä. Tuntuuko se toisesta hyvältä? Ympyröi peukalo.', 'Kuuntele. Onko se sanottu ystävällisesti? Ympyröi peukalo.', 'Miten sanot sen ystävällisemmin? Ympyröi 1, 2 tai 3.'],
  'Lapsi puhuu toisille ystävällisesti ja koskee heihin varovasti, huomaa, miltä sanat ja kädet tuntuvat toisesta, ja osaa sanoa saman paremmin.', 'Käytän ystävällisiä sanoja ja rauhallisia käsiä.',
  {
    lv: [
      { zo: 'Katsokaa yhdessä, mitä kädet tekevät. Kysy: miltä se tuntuu toisesta? Kokeilkaa sitten itse viisi ystävällistä asiaa, joita käsillä voi tehdä.', b: [oordeel({ n: 4, h: 690, bank: [{ ok: true, p: 'a:trostar#*', say: 'Kaksi lasta. Katso käsiä.', key: 'lohduttaa' }, { ok: true, p: 'a:high', say: 'Kaksi lasta. Katso käsiä.', key: 'ylävitonen' }, { ok: true, p: 'a:hjalpupp#*', say: 'Kaksi lasta. Katso käsiä.', key: 'auttaa ylös' }, { ok: true, p: 'a:knyt', say: 'Kaksi lasta. Katso käsiä.', key: 'nyrkkitervehdys' }, { ok: true, p: 'a:hinkdela', say: 'Kaksi lasta ja ämpäri. Katso käsiä.', key: 'kantavat yhdessä' }, { ok: false, p: 'a:slar#*', say: 'Kaksi lasta. Katso käsiä.', key: 'lyö' }, { ok: false, p: 'a:knuffar#*', say: 'Kaksi lasta. Katso käsiä.', key: 'tönii' }, { ok: false, p: 's:arrache#*', say: 'Kaksi lasta ja lelu. Katso käsiä.', key: 'ottaa lelun' }, { ok: false, p: 'x:haartrek#*', say: 'Kaksi lasta. Katso käsiä.', key: 'vetää tukasta' }, { ok: false, p: 'a:kastar#*', say: 'Kaksi lasta ja palikka. Katso käsiä.', key: 'heittää palikan' }] })], praat: ['Mitä hyvää kädet osaavat tehdä?', 'Mitä sanot, kun kosketus ei tunnu hyvältä?', 'Mitä voit tehdä käsillä, kun suututtaa?'] },
      { zo: 'Lue lause tavallisella äänellä. Tuleeko toiselle siitä hyvä mieli? Silloin lapsi ympyröi peukalon ylös. Jos sanat satuttavat, hän ympyröi peukalon alas.', b: [klopt({ n: 6, h: 690, bank: [{ t: 'Kiva, että tulit.', ok: true }, { t: 'Haluatko, että autan sinua?', ok: true }, { t: 'Anteeksi, en huomannut sinua.', ok: true }, { t: 'Lähdetkö minun kanssani leikkimään?', ok: true }, { t: 'Kiitos, kun sain lainata.', ok: true }, { t: 'Aloita sinä tällä kertaa.', ok: true }, { t: 'Harjoitellaan yhdessä.', ok: true }, { t: 'Säästin sinulle paikan.', ok: true },
        { t: 'Sinä et pääse meidän leikkiimme.', ok: false }, { t: 'Olet ihan tyhmä.', ok: false }, { t: 'Mene pois, sinun kanssasi en leiki ikinä.', ok: false }, { t: 'Haha, et osaa edes juosta.', ok: false }, { t: 'Sinun piirustuksesi on ruma.', ok: false }, { t: 'Ole hiljaa, et osaa mitään.', ok: false }, { t: 'Kukaan ei halua olla sinun vieressäsi.', ok: false }, { t: 'Anna se heti tänne, vauva.', ok: false }] })], praat: ['Minkä ystävällisen sanan sanot tänään jollekin?', 'Miltä kehossa tuntuu, kun joku sanoo rumasti?', 'Miten kiitämme eri kielillä?'] },
      { zo: 'Lue, mitä lapsi sanoo ensin. Se ei kuulosta ystävälliseltä. Lue sitten kolme lausetta. Missä niistä sanotaan sama asia ystävällisesti?', b: [hoor({ n: 4, h: 690, leadW: 100, bank: [
        { v: '”Anna se minulle!”', r: 'Saanko lainata sitä sinun jälkeesi?', x: ['Miksi sinä et koskaan anna minulle mitään?', 'Nyt heti, koska minä haluan!'] }, { v: '”Siirry siitä!”', r: 'Pääsisinkö tästä ohi?', x: ['Miksi sinä olet aina tiellä?', 'Jos et siirry, työnnän.'] },
        { v: '”Et sinä osaa.”', r: 'Kokeillaanko yhdessä?', x: ['Etkö sinä osaa mitään?', 'Senhän osaa vauvakin.'] }, { v: '”Tyhmä piirustus!”', r: 'Kerro, mitä kuvassa tapahtuu.', x: ['Miksi sinä piirsit noin rumasti?', 'Minun piirustukseni on hienompi.'] },
        { v: '”Sinä et tule mukaan.”', r: 'Tämä leikki loppuu kohta. Tule sitten mukaan.', x: ['Miksi sinä aina roikut mukana?', 'Emme pidä sinusta.'] }, { v: '”Lopeta tuo melu!”', r: 'Voisitko tehdä sen vähän hiljempaa?', x: ['Etkö sinä osaa olla hiljaa?', 'Sitten minä huudan vielä kovempaa.'] },
        { v: '”Sinä rikoit minun tornini!”', r: 'Tornini kaatui. Autatko korjaamaan sen?', x: ['Miksi sinä aina rikot kaiken?', 'Sitten minä rikon sinunkin tornisi.'] }, { v: '”Ei! Mene pois!”', r: 'Haluan olla nyt hetken yksin.', x: ['Miksi sinä aina tulet tähän?', 'Älä enää koskaan tule minun viereeni.'] },
        { v: '”Minä olen ensin!”', r: 'Kuka oli jonossa ennen minua?', x: ['Miksi sinä tungit minun eteeni?', 'Minä olen aina ensimmäinen.'] }, { v: '”Kuuntele nyt!”', r: 'Minulla on asiaa. Voitko kuunnella?', x: ['Miksi sinä et ikinä kuuntele?', 'Nyt et saa enää puhua!'] },
      ] })], praat: ['Miltä ”ole hyvä” kuulostaa vihaisella äänellä?', 'Mitä sanoa voit käyttää, kun haluat jotain?', 'Miten korjaat asian, jos sanoit rumasti?'] },
    ],
  });

/* ================================================================ K-100: oma leikki */
const LEIKKI = {
  paikka: { lead: 'k:kyltti', say: 'Missä leikimme?', o: [['piha', 'a:parken'], ['metsä', 'a:skogen'], ['liikuntasali', 'x:gymsal'], ['ranta', 's:plage'], ['luminen mäki', 'k:pulkkamaki']] },
  valine: { lead: 'o:pl-caisse', say: 'Mitä tarvitsemme leikkiin?', o: [['pallo', 'toys/ball'], ['hyppynaru', 'k:hyppynaru'], ['huivi', 'clothing/scarf'], ['ämpäri', 'o:hink'], ['käpy', 'winter/pinecone'], ['keppi', 'o:baton'], ['emme mitään', 'o:bj-stop']] },
  liike: { lead: 'o:pantin', say: 'Miten liikumme?', o: [['juosten', 'w:springa'], ['hyppien', 'w:hoppa'], ['ryömien', 'w:krypa'], ['kierien', 'w:rulla'], ['tasapainoillen', 'w:balansera'], ['tanssien', 'a:dansar']] },
  alku: { lead: 'o:ico-pense', say: 'Miten valitsemme, kuka aloittaa?', o: [['arvotaan nopalla', 'toys/dice'], ['luetaan loru', 'a:rakna'], ['heitetään kolikkoa', 'k:kolikko'], ['nuorin aloittaa', 'o:ico-bebe'], ['vuoro vaihtuu joka päivä', 'k:kalenteri']] },
  loppu: { lead: 'k:maali', say: 'Milloin leikki loppuu?', o: [['kun kaikki on löydetty', 'a:tittarpa'], ['kun kello soi', 'around the house/alarm_clock'], ['kun hiekka on valunut', 'o:sablier'], ['kun laulu päättyy', 'a:sjunger'], ['kun kaikki ovat olleet hippana', 'a:ringdans']] },
};
p('K-100', 'omaleikki', 'Keksimme oman leikin',
  ['Valitkaa joka riviltä yksi kuva ja värittäkää ympyrä. Piirrä leikki.', 'Valitkaa joka riviltä yksi kuva ja värittäkää ympyrä. Piirrä leikki ja sen sääntö.', 'Valitkaa ja värittäkää ympyrät. Piirrä, miten leikki alkaa ja miten se loppuu.'],
  'Lapsi leikkii ensin tuttuja pihaleikkejä ja keksii sitten ryhmän kanssa oman leikin: paikan, välineen, tavan liikkua ja yhden säännön.', 'Keksimme yhdessä leikin, jossa on oma sääntö.',
  {
    weten: 'Kirkonrotta: yksi laskee silmät kiinni, muut menevät piiloon, ja löydetty koettaa ehtiä ensin koskemaan sovittua paikkaa eli kirkkoa. Maa, meri, laiva: juostaan huudettuun paikkaan. Hippa: hippa koskettaa toista, ja siitä tulee uusi hippa. Näiden palasista syntyy helposti uusi leikki.',
    lv: [
      { zo: 'Leikkikää ensin pihalla vanhoja leikkejä: kirkonrottaa, hippaa tai maa-meri-laivaa. Valitkaa sitten kolmen tai neljän lapsen ryhmässä paikka ja väline. Lapsi piirtää leikin alas. Leikkikää sitä heti.', b: [eigen({ rijen: [LEIKKI.paikka, LEIKKI.valine], k: 3, h: 370, leadW: 110, picMax: 120 }), teken({ h: 306 })], key: 'Kaikki leikit ovat oikein. Antakaa leikille nimi.', praat: ['Mikä leikissä oli hauskinta?', 'Mikä oli vaikeaa? Mitä muutamme?', 'Kenelle opetatte leikkinne?'] },
      { zo: 'Nyt valitaan myös tapa liikkua. Keksikää lisäksi yksi sääntö, joka jokaisen on helppo muistaa. Lapsi piirtää leikin vasempaan ruutuun ja säännön oikeaan. Kokeilkaa ja muuttakaa sääntöä, jos leikki ei toimi.', b: [eigen({ rijen: [LEIKKI.paikka, LEIKKI.valine, LEIKKI.liike], k: 3, h: 430, leadW: 110, picMax: 96 }), teken({ n: 2, h: 246 })], key: 'Kaikki leikit ovat oikein. Anna lapsen sanoa sääntö ääneen.', praat: ['Mitä tapahtuisi, jos sääntöä ei olisi?', 'Pääsevätkö kaikki mukaan? Miten sääntöä voisi muuttaa?', 'Miten opetatte säännön uudelle leikkijälle?'] },
      { zo: 'Ryhmä päättää, miten liikutaan, kuka aloittaa ja milloin leikki loppuu. Lapsi piirtää vasempaan ruutuun, miten leikki alkaa, ja oikeaan, miten se loppuu. Pitäkää sitten pieni leikkipäivä: jokainen ryhmä opettaa leikkinsä muille.', b: [eigen({ rijen: [LEIKKI.liike, LEIKKI.alku, LEIKKI.loppu], k: 3, h: 430, leadW: 110, picMax: 96 }), teken({ n: 2, h: 246 })], key: 'Kaikki leikit ovat oikein. Kirjoita leikin nimi ja säännöt ylös.', praat: ['Mistä vanhasta leikistä otitte jotain mukaan?', 'Mitä teette, jos joku unohtaa säännön?', 'Voiko leikissä kaikki voittaa yhdessä?'] },
    ],
  });

/* ================================================================ K-871 */
const PAIKALLA = [['Tussi.', 'tussi korkki kiinni', 'o:feutre#ferme', 'tussi ilman korkkia', 'o:feutre#ouvert'], ['Pensseli maalaamisen jälkeen.', 'puhdas pensseli purkissa', 'o:pinceaupot#propre', 'likainen pensseli vedessä', 'o:pinceaupot#sale'], ['Kirjat.', 'kirjat pystyssä hyllyssä', 'o:livres#droits', 'kirjat kasassa', 'o:livres#tas'], ['Palikat.', 'palikat laatikossa', 'o:caissecubes#range', 'palikat lattialla', 'o:caissecubes#vrac'], ['Liima.', 'liima korkki kiinni', 'o:colle#ferme', 'liima korkki auki', 'o:colle#ouverte'], ['Sakset.', 'sakset purkissa', 'o:ciseauxpot#range', 'sakset tuolilla', 'o:ciseauxpot#chaise'], ['Takki.', 'takki naulassa', 'o:manteaupat#haut', 'takki lattialla', 'o:manteaupat#bas'], ['Kynät.', 'kynät lajiteltuina purkeissa', 'o:crayons#tries', 'kynät muovailuvahan seassa', 'o:crayons#sales'], ['Saappaat.', 'saappaat telineessä', 'k:kengat#ok', 'saappaat lattialla', 'k:kengat#ei'], ['Pallot.', 'pallot korissa', 'k:pallot#ok', 'pallot lattialla', 'k:pallot#ei']];
const KOTI = [['kynat', 'o:crayonsvrac', 'kynät', 'kynäpurkki', 'o:pl-pot'], ['sakset', 'o:ciseauxronds', 'sakset', 'saksipurkki', 'o:ciseauxpot#range'], ['kirja', 'classroom/book', 'kirja', 'kirjahylly', 'around the house/bookshelf'], ['palikat', 'toys/blocks', 'palikat', 'palikkalaatikko', 'o:pl-caisse'], ['takki', 'weather/coat', 'takki', 'naulakko', 'o:pl-patere'], ['vaha', 'o:patemodeler', 'muovailuvaha', 'kannellinen rasia', 'o:pl-boite'], ['paperi', 'classroom/paper', 'paperi', 'paperilaatikko', 'o:pl-bac'], ['banaani', 'k:kuori', 'banaaninkuori', 'biojäteastia', 'k:biojate'], ['pallot', 'k:pallot#ei', 'pallot', 'pallokori', 'k:pallokori'], ['saappaat', 'o:stovelpar', 'saappaat', 'kenkäteline', 'k:kenkahylly']];
p('K-871', 'paikkansa', 'Kaikella on paikkansa',
  ['Kumpi on siellä, minne se kuuluu? Ympyröi se.', 'Minne tavara kuuluu? Vedä viiva oikeaan paikkaan.', 'Kuuntele. Onko näin hyvä? Ympyröi peukalo. Piirrä alas laatikon kyltti.'],
  'Lapsi pitää huolta yhteisistä tavaroista: hän sulkee tussin, pesee pensselin, laittaa kirjan hyllyyn ja löytää jokaisen tavaran paikan.', 'Vien tavarat paikoilleen ja pidän niistä huolta.',
  {
    lv: [
      { zo: 'Sano, mikä tavara rivillä on. Lapsi katsoo kahta kuvaa, ympyröi sen, joka on siististi paikallaan, ja kertoo, mitä toiselle voi käydä: avoin tussi kuivuu.', b: [kies({ n: 4, k: 2, h: 690, picMax: 158, namen: false, bank: PAIKALLA.map(([s, a, ap, b, bp]) => ({ say: s, r: [a, ap], x: [[b, bp]] })) })], key: '', praat: ['Mitä toiselle kuvalle pitää tehdä, että sekin olisi kunnossa?', 'Mikä tavara meiltä katoaa useimmin?', 'Kuka siivoaa, jos kukaan ei siivoa?'] },
      { zo: 'Nimeä tavarat vasemmalla ja paikat oikealla. Lapsi vetää viivan. Tehkää sama sitten oikeasti: jokainen vie yhden tavaran paikalleen.', b: [lijn({ n: 4, h: 690, picMax: 130, noem: true, paren: KOTI.map(([, l, w, r, rp]) => ({ l: [w, l], r: [r, rp], say: `${K.cap(w)}: minne?` })) })], weten: 'Muovailuvaha kuivuu ilmassa. Siksi se tarvitsee rasian, jossa on tiivis kansi.', praat: ['Miten kuvat laatikoiden kyljessä auttavat?', 'Mille tavaralle meiltä puuttuu paikka?', 'Mihin haluaisit laittaa omat aarteesi?'] },
      { zo: 'Lue lauseet. Lapsi ympyröi peukalon. Sitten hän valitsee huoneesta yhden laatikon ja piirtää siihen kyltin, josta pieninkin lapsi näkee, mitä laatikossa on. Leikatkaa kyltti irti ja teipatkaa se laatikkoon.', b: [klopt({ n: 5, h: 440, bank: [['Lapsi painaa tussin korkkia, kunnes se napsahtaa.', 1], ['Lapsi pesee pensselin ja laittaa sen purkkiin harjakset ylöspäin.', 1], ['Kirja repesi. Lapsi kertoo siitä aikuiselle.', 1], ['Lapsi laskee palapelin palat, ennen kuin hän sulkee rasian.', 1], ['Lapsi auttaa siivoamaan, vaikka hän ei leikkinyt.', 1], ['Lapsi pyyhkii pöydän, kun hän on maalannut.', 1], ['Lapsi laittaa palikat samaan laatikkoon, josta hän otti ne.', 1], ['Lapsi ripustaa märät rukkaset kuivumaan.', 1],
        ['Lapsi laittaa muovailuvahan hiekkalaatikkoon.', 0], ['Lapsi jättää kirjan lattialle oven eteen.', 0], ['Lapsi jättää liiman auki huomiseen.', 0], ['Lapsi piilottaa rikkinäisen lelun maton alle.', 0], ['Lapsi hakkaa pensselillä pöytää.', 0], ['Lapsi heittää palikat laatikkoon kaukaa.', 0], ['Lapsi työntää takin penkin alle.', 0], ['Lapsi laittaa likaisen lautasen kirjahyllyyn.', 0]].map(([t, o]) => ({ t, ok: !!o })) }), teken({ h: 226 })], key: 'Ruudussa on lapsen piirtämä kyltti.', praat: ['Kuinka kauan siivoaminen kestää? Kokeillaan laulun aikana.', 'Mitä tehdään lelulle, joka on mennyt rikki?', 'Mikä siivoustehtävä sopii sinulle?'] },
    ],
  });

module.exports = LIST;
