/**
 * _fi-p-pages-pages.js: the registry of batch fi-p-pages (theme year of varhaiskasvatus, children of 3 to 5; Daily Teaching
 * System, 2026-12-25). type id -> { mode, title, lv: the instruction on level 1 (3 years), 2 (4 years), 3 (5 years), full, short }.
 */
'use strict';
const P = (mode, title, l1, l2, l3, full, short) => ({ mode, title, lv: [l1, l2, l3], full, short });
const PAGES = {
  'K-141': P('pantti', 'Pullot ja tölkit palautukseen', 'Mitkä kaksi palautusautomaatti ottaa? Ympyröi ne.', 'Mihin tavara kuuluu? Vedä viiva.', 'Laske pullot ja tölkit. Väritä yhtä monta rengasta.',
    'Lapsi tunnistaa pullot ja tölkit, jotka palautusautomaatti ottaa, ja erottaa ne muista tavaroista: ympyröiden, viivalla yhdistäen tai laskien.', 'Lapsi tunnistaa pullot ja tölkit, jotka palautetaan.'),
  'K-143': P('kulkue', 'Lucian kulkue: montako kulkijaa?', 'Laske kulkijat. Väritä yhtä monta rengasta.', 'Laske vain ne, jotka pieni kuva näyttää. Väritä renkaat.', 'Ympyröi ensimmäinen kulkija. Laske kaikki ja väritä renkaat.',
    'Lapsi laskee kulkueen kulkijat yksitellen ja värittää yhtä monta rengasta. Vaikeimmalla sivulla hän näyttää nuolen avulla, kuka kulkee ensimmäisenä.', 'Lapsi laskee kulkueen kulkijat yksitellen.'),
  'K-144': P('kuusi', 'Joulukuusi riisutaan', 'Etsi kuusesta sama koriste kuin laatikossa. Vedä viiva sen yli.', 'Vedä viiva niiden yli, jotka ovat laatikossa. Montako jäi? Väritä.', 'Joka päivä yksi koriste pois. Piirrä valkoisen kuusen koristeet.',
    'Lapsi etsii kuusesta samat koristeet kuin laatikossa. Vaikeammilla sivuilla hän laskee, montako jää, ja huomaa, että määrä vähenee aina yhdellä.', 'Lapsi laskee, montako koristetta kuusessa on jäljellä.'),
  'K-146': P('kokko', 'Juhannuskokko: köyden ulkopuolella', 'Kulje väriliidulla köyttä pitkin kokon ympäri.', 'Yksi tavara on köyden sisäpuolella. Ympyröi se.', 'Piirrä itsesi ja aikuinen köyden ulkopuolelle.',
    'Lapsi tietää, että kokkoa katsellaan köyden ulkopuolelta aikuisen vieressä, ja erottaa kuvassa köyden sisäpuolen ja ulkopuolen.', 'Lapsi tietää, mistä kokkoa saa katsella.'),
  'K-147': P('seppele', 'Kukkaseppele: mitä puuttuu?', 'Mitkä kukat puuttuvat? Piirrä ne.', 'Sano kukat nuolen suuntaan. Piirrä puuttuvat kukat.', 'Kolme kukkaa toistuu. Piirrä ne, jotka puuttuvat.',
    'Lapsi huomaa, missä järjestyksessä kukat toistuvat seppeleessä, sanoo ne ääneen nuolen suuntaan ja piirtää puuttuvat kukat.', 'Lapsi huomaa seppeleen kuvion ja jatkaa sitä.'),
  'K-149': P('naulakko', 'Oma naulakko, oma kuva', 'Etsi naulakosta sama kuva. Vedä viiva.', 'Kuuntele, mihin tavarat laitetaan. Vedä viivat.', 'Naulakosta puuttuu kuva. Piirrä siihen oma kuvasi.',
    'Lapsi löytää oman paikkansa kuvan avulla ja tietää, mihin pipo, takki ja kengät laitetaan, kun päiväkotiin tullaan sisälle.', 'Lapsi löytää naulakkonsa ja vie tavarat paikoilleen.'),
  'K-150': P('linnut', 'Montako lintua ruokinnalla?', 'Kummalla laudalla on enemmän lintuja? Ympyröi.', 'Laske linnut. Väritä yhtä monta rengasta.', 'Laske kummankin lajin linnut erikseen. Väritä renkaat.',
    'Lapsi laskee ruokintalaudan linnut viiteen asti ja kertoo, missä niitä on enemmän. Vaikeimmalla sivulla hän laskee kaksi lajia erikseen.', 'Lapsi laskee saman lajin linnut viiteen asti.'),
  'K-151': P('kuori', 'Mitä mullassa tapahtuu?', 'Liimaa kuvat järjestykseen. Mikä on ensimmäinen?', 'Liimaa kolme kuvaa järjestykseen. Mikä jää yli?', 'Liimaa kuvat järjestykseen. Piirrä, mitä sitten tapahtuu.',
    'Lapsi laittaa kuvat järjestykseen ja kertoo, että hedelmän tai vihanneksen kuori muuttuu mullassa vähitellen uudeksi mullaksi.', 'Lapsi kertoo kuvista, miten kuori muuttuu mullaksi.'),
  'K-152': P('rata', 'Suunnittele oma rata', 'Valitse radalle kolme tehtävää. Väritä niiden renkaat.', 'Valitse kolme kuvaa. Liimaa oma ratasi.', 'Valitse neljä kuvaa ja keksi viimeinen tehtävä itse.',
    'Lapsi suunnittelee kuvilla liikuntaradan, kulkee sen samassa järjestyksessä ja tekee jokaisen tehtävän itselleen sopivalla tavalla.', 'Lapsi suunnittelee radan kuvilla ja kulkee sen.'),
  'K-155': P('leikki', 'Leikki kuvina', 'Mistä leikki alkaa? Ympyröi kuva.', 'Liimaa kuvat siinä järjestyksessä, jossa leikitte.', 'Liimaa kuvat järjestykseen. Piirrä, miten leikki jatkuu.',
    'Lapsi leikkii ensin yhteisen leikin ja muistaa sitten kuvien avulla, mitä tapahtui ensin, mitä sen jälkeen ja mitä lopuksi.', 'Lapsi muistaa leikin kulun kuvien avulla.'),
  'K-770': P('muodot', 'Mitä muodosta voi tulla?', 'Mitä tästä muodosta voi tulla? Piirrä.', 'Tässä on kaksi muotoa. Mitä niistä voi tulla? Piirrä.', 'Tässä on neljä muotoa. Tee niistä yksi iso kuva.',
    'Lapsi jatkaa valmista muotoa omaksi kuvaksi ja kertoo, mitä siinä on. Vaikeammilla sivuilla hän yhdistää kaksi tai neljä muotoa samaan kuvaan.', 'Lapsi piirtää muodosta oman kuvan ja kertoo siitä.'),
  'K-782': P('merkit', 'Liiku kuvien järjestyksessä', 'Tee liikkeet kuvien järjestyksessä. Väritä sitten rengas.', 'Kuuntele liikkeet. Ympyröi rivi, jossa ne ovat samassa järjestyksessä.', 'Tee liikkeet. Piirrä sitten oma kolmen merkin ohje.',
    'Lapsi katsoo kuvarivin vasemmalta oikealle ja tekee liikkeet samassa järjestyksessä. Vaikeimmalla sivulla hän keksii lopuksi oman ohjeen toiselle.', 'Lapsi liikkuu kuvaohjeen järjestyksessä.'),
  'K-796': P('resepti', 'Kuvaohje keittiöön: tehdään yhdessä ruokaa', 'Renkaat näyttävät, montako tarvitaan. Väritä ne.', 'Etsi ohjeen kolme ainesta. Ympyröi ne.', 'Mitä tehdään ensin? Liimaa kuvat järjestykseen.',
    'Lapsi seuraa kuvaohjetta, kun ryhmä valmistaa ruokaa aikuisen kanssa: laskee ainekset, löytää ne ja muistaa työn vaiheet.', 'Lapsi seuraa ruokaohjetta kuvien avulla.'),
  'K-885': P('astiat', 'Mihin mahtuu enemmän?', 'Kumpaan mahtuu enemmän? Ympyröi. Kokeile sitten.', 'Mihin kolmesta mahtuu eniten? Ympyröi. Kokeile sitten.', 'Montako mukillista mahtuu? Täytä ja väritä renkaat.',
    'Lapsi arvaa, mihin astiaan mahtuu eniten vettä, lunta, multaa tai hiekkaa, ja tarkistaa arvauksensa täyttämällä astiat mukilla.', 'Lapsi vertaa, mihin astiaan mahtuu enemmän.'),
  'K-984': P('sato', 'Satopöytä: montako on?', 'Laske. Väritä yhtä monta rengasta.', 'Laske. Piirrä yhtä monta pistettä.', 'Pöydällä on kahta lajia. Laske kumpikin ja väritä renkaat.',
    'Lapsi laskee satopöydän vihannekset ja hedelmät viiteen asti ja merkitsee määrän. Vaikeimmalla sivulla hän vertaa kahta määrää toisiinsa.', 'Lapsi laskee vihannekset ja hedelmät viiteen asti.'),
  'K-986': P('lyhdyt', 'Lyhtyjen rivi', 'Minkä värinen lyhty tulee seuraavaksi? Väritä.', 'Sano värit ääneen. Väritä valkoiset lyhdyt.', 'Katso, miten värit toistuvat. Väritä rivit loppuun.',
    'Lapsi huomaa, miten värit tai korkeat ja matalat lyhdyt vuorottelevat rivissä, sanoo kuvion ääneen ja jatkaa riviä loppuun asti.', 'Lapsi huomaa lyhtyrivin kuvion ja jatkaa sitä.'),
  'K-988': P('kynttilat', 'Montako kynttilää palaa?', 'Montako kynttilää palaa? Väritä yhtä monta rengasta.', 'Laske pisteet. Piirrä kynttilöihin yhtä monta liekkiä.', 'Montako palaa seuraavaksi? Piirrä liekit alempaan kuvaan.',
    'Lapsi laskee kynttilöitä neljään asti. Vaikeammilla sivuilla hän piirtää liekit ja kertoo, montako palaa, kun yksi lisätään tai otetaan pois.', 'Lapsi laskee palavat kynttilät neljään asti.'),
  'K-989': P('parit', 'Etsi parit: saappaat, lapaset ja sukat', 'Mitkä kaksi ovat pari? Vedä viiva.', 'Katso väriä ja kuviota. Vedä viiva parien välille.', 'Yhdeltä puuttuu pari. Ympyröi se.',
    'Lapsi etsii kaksi samanlaista saapasta, lapasta tai sukkaa värin ja kuvion avulla. Vaikeimmalla sivulla hän huomaa, mikä jää ilman paria.', 'Lapsi löytää parit värin ja kuvion avulla.'),
  'K-991': P('pukeminen', 'Mitä puen ensin?', 'Mitä puet ensin? Ympyröi kummaltakin riviltä.', 'Mitä puet ensin, mitä sitten? Liimaa järjestykseen.', 'Liimaa vaatteet järjestykseen. Piirrä, mitä vielä puuttuu.',
    'Lapsi pukee talvivaatteet toimivassa järjestyksessä ja kertoo kuvien avulla, mikä vaate puetaan ensin ja mikä sen jälkeen.', 'Lapsi tietää, missä järjestyksessä talvivaatteet puetaan.'),
  'K-992': P('naamio', 'Naamion toinen puoli', 'Väritä toinen puoli samanlaiseksi.', 'Piirrä samat muodot toiselle puolelle.', 'Naamiosta on vain puolet. Piirrä toinen puoli.',
    'Lapsi täydentää naamion niin, että kumpikin puoli on samanlainen: samat muodot, samat värit ja sama paikka keskiviivan kummallakin puolella.', 'Lapsi tekee naamion puolista samanlaiset.'),
  'K-995': P('munat', 'Munien kuviot', 'Mikä väri tulee seuraavaksi? Väritä valkoiset raidat.', 'Mikä kuvio tulee seuraavaksi? Piirrä.', 'Jatka raitoja. Tee yhteen munaan oma kuvio.',
    'Lapsi sanoo munan kuvion ääneen, huomaa, miten se toistuu, ja jatkaa sitä. Vaikeimmalla sivulla hän keksii lopuksi oman kuvion tyhjään munaan.', 'Lapsi huomaa munan kuvion ja jatkaa sitä.'),
};
/** built for this batch's themes by a sister batch and only pointed to: fi-world-ks and fi-math-1 (list in READY.md) */
module.exports = { PAGES };
