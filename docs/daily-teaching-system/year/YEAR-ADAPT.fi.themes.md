# YEAR-ADAPT.fi.themes — varhaiskasvatuksen teemavuosi, 3–5 v (band P, subject theme)

Batch `fi-adapt-themes`, 2026-12-24. Plan only: nothing rendered, nothing published. List: `frontend/content/units/lists/fi-varhaiskasvatus-teemat.json`. Framework: Varhaiskasvatussuunnitelman perusteet 2022 (VASU). Source of the list and of this file: `stage-p/fi/adapt-themes/src/` (plan-1.txt, plan-2.txt → gen.js, doc.js, check.js).

## 1. Counts

| | |
|---|---|
| Themes (one week each, August to July) | 40 |
| Activities | 241 (bar 164; asked at least 204; Norwegian and French year about 219) |
| on a Finnish page that is live today | 90 |
| on a type the page builder of band P makes (`N`) | 51 activities, 36 types |
| on a type the esiopetus batches make (`W`) | 60 activities, 53 types |
| on a little book of the readers batches (K-629 + K-631) | 40 |
| NEEDS (new K numbers) | 0 |
| Lines of the framework for band P | 129, all 129 worked on in a theme; 0 rulings proposed |

With the live pages and the types of band P alone (no `W`, no books) the year has 141 activities; with the books 181; so the `W` types are needed to pass 204, and all of them already stand in the lists of `fi-adapt-lit`, `fi-adapt-world` or `fi-adapt-math`.

## 2. Choices

- **No translation.** The order follows the Finnish year: aloitus, sato, syysmetsä, Euroopan kielten päivä, satuviikko, pimeys ja heijastin, lapsen oikeudet, paloturvallisuus, itsenäisyyspäivä, Lucia, talviuni, Pihabongaus, hiihto, laskiainen, Kalevala, pääsiäinen, vappu, juhannus, kesäpäivystys.
- **Fire safety stands at the end of November:** Paloturvallisuusviikko 2026 is 30.11.–6.12. The open day at fire stations was in May in 2026, so no page may say that it is in November.
- **Moving feasts say that they move** (laskiainen, pääsiäinen). No year numbers in the texts.
- **Every family finds itself:** isänpäivä is inside the theme Koti ja perheet and äitienpäivä inside a theme of flowers and thanks; the child chooses who gets the card. The theme before Christmas says that some families do not celebrate; uskonnottomuus is shown as equal. Virpominen is told as a custom some take part in.
- **6 February** is ONE activity in the winter sport week, only with what Saamelaiskäräjät says of the day and the flag. No Sámi crafts, clothes, reindeer or homes (K-148 is not used).
- **Rhymes:** every theme has a rhyme of our own, newly written. Songs are named by title only; no words are printed. Before a page prints the words of an old song, its age has to be confirmed in a printed source.
- **Books are described, never named.** The book lesson of each theme is a wish to the readers batches (table 5).
- **Observation, not testing:** each week has a line `havainnoi` for the adult.
- **Copies:** `copies [[6,"3 v"],[1,"4 v"]]` = the easy copy for three-year-olds and the core copy for four-year-olds; the second theme of a type takes 7 and 2, the third 8 and 3. Pages marked in the text as fit for five-year-olds stay for them.
- **Draft-defs must be run with `--repeat --routines`:** every activity begins with something done by hand, body or voice, and that is the second asset of rule P3; without the flag a lesson with one sheet is left out.

## 3. The year

| # | Theme | Month | Kieli | Matematiikka | Tutkiminen ja yhteisö | Liike ja käsi | Together |
|---|---|---|---|---|---|---|---|
| 1 | Tervetuloa päiväkotiin | elokuu | 2 | 1 | 2 | 1 | 6 |
| 2 | Tällainen minä olen | elokuu | 3 | 1 | 1 | 1 | 6 |
| 3 | Kaverit ja leikki | syyskuu | 2 | 1 | 1 | 2 | 6 |
| 4 | Sato ja omenat | syyskuu | 2 | 1 | 2 | 1 | 6 |
| 5 | Syysmetsässä | syyskuu | 1 | 1 | 2 | 2 | 6 |
| 6 | Monta kieltä, yksi päiväkoti | syyskuu | 3 | 1 | 1 | 1 | 6 |
| 7 | Ruoka: pellolta pöytään | lokakuu | 2 | 1 | 2 | 1 | 6 |
| 8 | Satuja ja sadutusta | lokakuu | 3 | 1 | 1 | 1 | 6 |
| 9 | Sade ja syyssää | lokakuu | 2 | 1 | 1 | 2 | 6 |
| 10 | Rakennetaan! | lokakuu | 2 | 1 | 2 | 1 | 6 |
| 11 | Koti ja perheet | marraskuu | 3 | 1 | 1 | 1 | 6 |
| 12 | Pimeys ja heijastin | marraskuu | 2 | 1 | 2 | 1 | 6 |
| 13 | Lapsella on oikeus | marraskuu | 2 | 1 | 2 | 1 | 6 |
| 14 | Paloturvallisuus | marraskuu | 2 | 1 | 2 | 1 | 6 |
| 15 | Suomen itsenäisyyspäivä | joulukuu | 2 | 1 | 2 | 1 | 6 |
| 16 | Adventti ja Lucia | joulukuu | 1 | 2 | 1 | 2 | 6 |
| 17 | Joulu ja perheiden juhlat | joulukuu | 2 | 1 | 1 | 2 | 6 |
| 18 | Talvi ja lumi | tammikuu | 1 | 2 | 2 | 1 | 6 |
| 19 | Karhu nukkuu talviunta | tammikuu | 2 | 1 | 2 | 1 | 6 |
| 20 | Linnut ruokinnalla | tammikuu | 2 | 1 | 2 | 1 | 6 |
| 21 | Hiihto ja talviliikunta | helmikuu | 1 | 1 | 2 | 2 | 6 |
| 22 | Viestejä ystävälle | helmikuu | 3 | 1 | 1 | 1 | 6 |
| 23 | Laskiainen | helmikuu | 2 | 1 | 2 | 1 | 6 |
| 24 | Kalevala ja vanhat leikit | helmikuu | 3 | 1 | 1 | 1 | 6 |
| 25 | Musiikki ja teatteri | maaliskuu | 3 | 1 | 1 | 1 | 6 |
| 26 | Keho ja aistit | maaliskuu | 2 | 1 | 2 | 1 | 6 |
| 27 | Tunteet ja turvataidot | maaliskuu | 1 | 1 | 3 | 1 | 6 |
| 28 | Avaruus | maaliskuu | 2 | 1 | 2 | 1 | 6 |
| 29 | Pääsiäinen ja kevään odotus | maaliskuu | 1 | 2 | 2 | 1 | 6 |
| 30 | Kevät ja muuttolinnut | huhtikuu | 2 | 1 | 2 | 1 | 6 |
| 31 | Luontoa hoitamassa | huhtikuu | 1 | 1 | 3 | 1 | 6 |
| 32 | Siemenestä taimeksi | huhtikuu | 2 | 1 | 2 | 1 | 6 |
| 33 | Vappu | huhtikuu | 2 | 1 | 2 | 1 | 6 |
| 34 | Äitienpäivä ja kevään kukat | toukokuu | 2 | 1 | 1 | 1 | 5 |
| 35 | Kulkuneuvot ja liikenne | toukokuu | 2 | 1 | 3 | 1 | 7 |
| 36 | Eläimet kotona ja maatilalla | toukokuu | 2 | 1 | 2 | 2 | 7 |
| 37 | Ötökät ja perhoset | toukokuu | 2 | 1 | 2 | 1 | 6 |
| 38 | Vesi ja järvi | kesäkuu | 1 | 1 | 2 | 2 | 6 |
| 39 | Kesä ja juhannus | kesäkuu | 2 | 1 | 2 | 1 | 6 |
| 40 | Kesäpäivystys | heinäkuu | 2 | 1 | 1 | 2 | 6 |

### Themes in order

#### 1. Tervetuloa päiväkotiin (elokuu) — `fip-aloitus`, /tervetuloa-paivakotiin-aloitus

Elokuussa ryhmässä on uusia lapsia ja uusia aikuisia, ja jokainen etsii paikkaansa.

- literacy: **Ensimmäinen päivä päiväkodissa** — `K:read-picture-book` — **sibling** K-629 + K-631 — 4.5.1.17, 4.5.1.12, 4.5.2.10
  - Lapsi kuuntelee lyhyen tarinan ja vertaa sitä omaan aamuunsa. Aikuinen lukee kirjan kahteen kertaan. Toisella kerralla lapset näyttävät kuvista, mikä on samanlaista kuin meillä.
- literacy: **Hei, mikä sinun nimesi on?** — `K:greet-ask-and-tell` — **sibling** K-922, copy 7 — 4.5.1.2, 2.7.2.2, 2.7.2.1
  - Lapsi tervehtii ja kertoo tai näyttää nimensä. Harjoitellaan ensin nukeilla. Tervehtiä voi puhumalla, vilkuttamalla, viittoen tai omalla kielellä.
- math: **Montako meitä on tänään?** — `P:how-many-are-we` — **sibling** K-157, copy 6 and 1 — 4.5.4.7, 4.5.4.2
  - Lapsi laskee aikuisen kanssa ryhmän lapset ja näyttää määrän esineillä. Jokainen laittaa koriin yhden palikan. Palikat lasketaan yhdessä, ja lopuksi mietitään, kuka on tänään poissa.
- science: **Oma naulakko, oma kuva** — `P:my-coat-hook` — **sibling** K-149, copy 6 and 1 — 2.7.3.2, 4.5.2.12
  - Lapsi löytää oman paikkansa ja tietää, mihin omat tavarat laitetaan. Lapsi valitsee naulakkoonsa kuvan ja piirtää sen myös sivulle. Leikitään, että karhunukke etsii omaa koukkuaan.
- science: **Kädenpesu viidessä vaiheessa** — `K:hygiene-habits` — `hygienia-ja-terveelliset-tavat-k382` — 2.7.3.2, 4.5.5.12
  - Lapsi pesee kädet vaihe vaiheelta aikuisen vieressä. Pestään ensin oikeasti hanalla. Sivun kuvat katsotaan sen jälkeen: lapsi näyttää, mikä tapahtuu seuraavaksi, ja aikuinen kirjoittaa numerot.
- motor: **Tie keinulle** — `K:mazes` — `labyrinttitehtavat-helppo-k406-4` — 4.5.4.10, 2.7.1.6
  - Lapsi seuraa reittiä sormella ja sitten kynällä. Kuljetaan reitti ensin pihalla ovelta keinulle. Sivulla sormi kulkee edellä ja kynä vasta sen jälkeen.

- Aamupiiri: Piirissä pallo vierii lapselta toiselle. Se, jonka kohdalla pallo pysähtyy, saa kertoa nimensä tai heilauttaa kättä.
- Oma loru: Hei sinä, hei minä, / kuka istuu tässä? / Täällä on paikka, / ihan vieressä.
- Laulu: ”Piiri pieni pyörii” (vanha piirileikki)
- Liikunta: Kuljetaan jonossa koko päiväkodin läpi: hiipien eteisessä, tömistellen salissa, varpailla lepohuoneen ohi.
- Ulkoilu: Kierretään piha yhdessä. Näytetään, missä portti, vesihana ja keinut ovat ja mihin asti saa mennä.
- Roolileikki: Kotileikissä on tuttuja tavaroita, joilla uusikin lapsi pääsee mukaan ilman sanoja.
- Kädentaidot: Jokainen maalaa sormiväreillä kämmenen kuvan, ja kuvista tulee ryhmän yhteinen puu seinälle.
- Tutkiminen: Mitä kaikkea hyllyistä löytyy? Etsitään pareittain paikka kolmelle tavaralle.
- Kirjahetki: Kuvakirja lapsesta, joka tulee uuteen paikkaan ja löytää sieltä yhden mukavan asian.
- Havainnoi: Kuka hakeutuu aikuisen syliin, kuka seuraa sivusta, kuka jo leikkii? Kirjataan, mikä lohdutti lasta.
- Turvallisuus: Sovitaan, ettei kukaan avaa porttia ilman aikuista. Aikuiset laskevat lapset aina, kun paikka vaihtuu.

#### 2. Tällainen minä olen (elokuu) — `fip-mina`, /tallainen-mina-olen-varhaiskasvatus

Kun arki on alkanut, jokainen saa näkyä omana itsenään.

- literacy: **Tällainen minä olen** — `K:read-picture-book` — **sibling** K-629 + K-631 — 4.5.1.12, 4.5.3.12, 2.7.6.3
  - Lapsi tunnistaa kirjan lapsissa jotain samaa kuin itsessään. Kirjassa jokainen aukeama kertoo yhdestä lapsesta. Lukemisen jälkeen lapset jatkavat lausetta: ”Minä pidän…”
- literacy: **Minun lempiasiani** — `K:all-about-me-personal` — `mina-itse-k323-2` — 2.7.2.5, 4.5.1.7, 4.5.2.10
  - Lapsi kertoo piirtäen, mistä hän pitää. Lapsi piirtää ja aikuinen kirjoittaa lapsen sanat kuvan viereen. Perheen paikalle saa piirtää juuri ne, jotka lapsi itse valitsee.
- literacy: **Minun nimeni: taputa ja merkitse** — `K:write-my-name` — **sibling** K-736, copy 7 — 4.5.1.15, 4.5.1.14
  - Lapsi huomaa nimensä rytmin ja sen ensimmäisen kirjaimen. Taputetaan jokaisen nimi tavuittain. Lapsi piirtää pisteen joka taputuksesta ja etsii sitten oman nimikorttinsa.
- math: **Näin monta vuotta: laske ja hypi** — `K:move-and-count` — **sibling** K-088, copy 7 — 4.5.4.8, 4.5.4.4, 4.5.5.3
  - Lapsi liikkuu yhtä monta kertaa kuin luku sanoo. Hypätään oman iän verran, sitten kaverin iän verran. Hypätä voi myös käsillä tai pyörätuolin renkaita taputtaen.
- science: **Kasvoni peilissä** — `K:human-body` — `mina-itse-helppo-k344` — 4.5.5.3, 2.7.1.2, 2.7.4.1
  - Lapsi nimeää kasvojen osia ja piirtää omat kasvonsa. Aikuinen sanoo osan nimen ja lapsi osoittaa sitä omista kasvoistaan. Sivulla lapsi piirtää kasvonsa; sanojen kirjoittaminen jää aikuiselle.
- motor: **Kakku ja ilmapallot** — `K:pre-writing-strokes` — `jaljenna-kuvat-helppo-k425-3` — 2.7.2.6, 4.5.2.11
  - Lapsi piirtää viivaa pitkin rennolla otteella. Jutellaan, miten eri perheissä vietetään syntymäpäivää ja että kaikki eivät vietä sitä. Sivun viivat piirretään ensin sormella.

- Aamupiiri: Peili kiertää piirissä. Jokainen katsoo siihen ja sanoo tai näyttää yhden asian, mistä pitää.
- Oma loru: Minulla on nenä, / minulla on suu, / minulla on nimi, / ei se ole kenenkään muun.
- Laulu: ”Jaakko kulta” niin, että Jaakon tilalla lauletaan lasten nimiä
- Liikunta: Peilileikki pareittain: toinen liikkuu hitaasti, toinen tekee saman kuin peilikuva. Sitten vaihdetaan.
- Ulkoilu: Piirretään hiekkaan tai asfalttiin omia ääriviivoja katuliidulla ja lisätään kivillä silmät ja suu.
- Roolileikki: Valokuvaamo: tuoli, tausta ja pahvinen kamera. Kuvattavalta kysytään aina ensin lupa.
- Kädentaidot: Omakuva: kasvot maalataan peilin edessä, ja ihon sävy sekoitetaan itse useasta väristä.
- Tutkiminen: Kenen kengänjälki on pisin? Asetetaan kengät jonoon lyhimmästä pisimpään.
- Kirjahetki: Kuvakirja lapsista, jotka näyttävät erilaisilta ja pitävät eri asioista mutta leikkivät samassa pihassa.
- Havainnoi: Mistä lapsi kertoo mielellään? Kirjataan lapsen omia sanoja muistiin seinälle ja kasvun kansioon.
- Turvallisuus: Kenenkään ulkonäköä, kokoa tai puhetapaa ei vertailla paremmuuden mukaan.

#### 3. Kaverit ja leikki (syyskuu) — `fip-kaverit`, /kaverit-ja-leikki-varhaiskasvatus

Syyskuussa leikit ja kaverisuhteet hakevat paikkaansa.

- literacy: **Saanko tulla mukaan?** — `K:read-picture-book` — **sibling** K-629 + K-631 — 4.5.1.12, 2.7.2.4, 4.5.3.1
  - Lapsi miettii, miltä kirjan lapsesta tuntuu. Pysähdytään kuvaan, jossa joku seisoo yksin. Lapset ehdottavat, mitä muut voisivat sanoa tai tehdä.
- literacy: **Sanat, jotka lämmittävät** — `K:words-affect-others` — **sibling** K-081, copy 7 — 4.5.1.8, 2.7.2.2, 4.5.1.6
  - Lapsi löytää sanoja, jotka tuntuvat hyviltä. Sanotaan kaverille yksi lämmin sana ja katsotaan, mitä kasvoille tapahtuu. Eleet ja kuvat käyvät sanojen sijasta.
- math: **Mikä lelu puuttuu?** — `K:what-is-missing` — **sibling** K-768, copy 6 and 1 — 2.7.1.6, 4.5.4.6
  - Lapsi painaa mieleen pienen joukon ja huomaa, mikä siitä puuttuu. Liinan alla on kolme tai neljä lelua. Yksi otetaan pois, ja lapset arvaavat yhdessä.
- science: **Vuorotellen keinussa** — `K:take-turns-share` — **sibling** K-713, copy 7 — 2.7.6.2, 4.5.3.2
  - Lapsi odottaa lyhyen vuoron ja tietää, milloin oma vuoro tulee. Sovitaan, että vuoro kestää yhden lorun verran. Sivulla lapset miettivät, mikä kuvissa on reilua.
- motor: **Opetan leikin kaverille** — `K:teach-a-game` — **sibling** K-086, copy 7 — 4.5.1.7, 4.5.5.4, 2.7.1.4
  - Lapsi näyttää toiselle, miten leikki alkaa. Lapsi valitsee tutun leikin ja opettaa sen parilleen näyttämällä. Aikuinen auttaa sanoilla ”ensin” ja ”sitten”.
- motor: **Koiranpentu etsii pallon** — `K:mazes` — `labyrinttitehtavat-k406` — 4.5.4.10, 2.7.1.5
  - Lapsi etsii tien ja kokeilee uudestaan, jos reitti päättyy. Kokeillaan reittiä ensin sormella. Harha-askel ei haittaa: käännytään ja etsitään toinen tie.

- Aamupiiri: Mitä voi sanoa, kun haluaa leikkiin? Kaksi nukkea kokeilee eri tapoja, ja lapset neuvovat niitä.
- Oma loru: Yksi leikki on, / kaksi mukaan mahtuu, / kolmas kysyy: saanko? / Tule, tule vaan!
- Laulu: ”Piiri pieni pyörii” uusin liikkein, jotka lapset keksivät
- Liikunta: Parin kanssa kuljetetaan pehmeää palloa kahden kädenselän tai vatsan välissä.
- Ulkoilu: Hiekkalaatikolla rakennetaan yksi yhteinen kaupunki. Tiet yhdistävät kaikkien talot.
- Roolileikki: Leikkikaappi, josta ryhmä valitsee yhdessä päivän leikin kuvakorteilla.
- Kädentaidot: Isolle paperille maalataan yhtä aikaa neljä kaveria. Kuvasta tulee yhteinen, eikä kukaan omista kulmaa.
- Tutkiminen: Mitä leikkejä voi leikkiä yksin, kaksin tai koko porukalla? Kokeillaan samaa lelua eri tavoin.
- Kirjahetki: Kuvakirja kahdesta kaverista, jotka riitelevät samasta lelusta ja keksivät itse ratkaisun.
- Havainnoi: Kuka jää usein leikin reunalle? Aikuinen menee mukaan ja avaa lapselle roolin.
- Turvallisuus: Aikuinen on lähellä vapaata leikkiä ja puuttuu heti, jos joku jätetään tahallaan ulos.

#### 4. Sato ja omenat (syyskuu) — `fip-sato`, /sadonkorjuu-ja-omenat-varhaiskasvatus

Omenat kypsyvät ja kasvimaat tyhjenevät syyskuussa.

- literacy: **Omenapuun alla** — `K:read-picture-book` — **sibling** K-629 + K-631 — 4.5.1.12, 4.5.5.11, 4.5.4.13
  - Lapsi seuraa, mitä omenapuulle tapahtuu vuoden aikana. Lukiessa etsitään joka aukeamalta sama puu. Lopuksi lapset kertovat, mitä omenasta voi tehdä.
- literacy: **Maista ja sano: hedelmät** — `K:word-picture-match` — `kuvakortit-helppo-hedelmat-k324-49` — 4.5.5.9, 2.7.4.1, 4.5.5.11
  - Lapsi yhdistää maun, kuvan ja sanan. Maistetaan kolmea hedelmää, joita kuvakorteissakin on. Lapsi etsii kortin ja sanoo hedelmän nimen millä kielellä haluaa.
- math: **Satopöytä: montako on?** — `P:harvest-table-count` — **sibling** K-984, copy 6 and 1 — 4.5.4.7, 4.5.4.3
  - Lapsi laskee pöydältä samanlaiset asiat ja vertaa määriä. Rakennetaan oikea satopöytä. Lasketaan yhdessä perunat ja omenat, ja sivulla lapsi piirtää määrän pisteinä.
- science: **Keitetään omenasosetta** — `P:kitchen-lab` — **sibling** K-796, copy 6 and 1 — 4.5.5.10, 4.5.5.9, 2.7.1.2
  - Lapsi huomaa, että omena muuttuu kuumentuessaan pehmeäksi. Aikuinen kuorii, leikkaa ja on hellan ääressä. Lapset pesevät omenat, tuoksuttelevat ja vertaavat raakaa omenaa ja jäähtynyttä sosetta.
- science: **Hedelmäkori ja vihanneskori** — `K:fruit-vegetable` — `luonnontieteen-lajittelu-helppo-k202-2` — 4.5.4.5, 4.5.5.9
  - Lapsi lajittelee tuttuja ruokia kahteen ryhmään. Lajitellaan ensin oikeita hedelmiä ja vihanneksia koreihin. Sivulla lapsi piirtää viivan, ja vaikeista tapauksista jutellaan.
- motor: **Iso omena ja pieni omena** — `K:pre-writing-strokes` — `jaljenna-kuvat-helppo-k432-3` — 4.5.4.9, 4.5.2.11
  - Lapsi piirtää samaa muotoa pienenä ja suurena. Piirretään ensin iso omena ilmaan koko kädellä ja pieni omena yhdellä sormella. Sitten kynä käteen.

- Aamupiiri: Korissa on liinan alla omena, porkkana ja peruna. Lapset tunnustelevat ja arvaavat.
- Oma loru: Tuuli puuta tuuditti, / omena maahan putosi. / Yksi sulle, toinen mulle, / kolmas siilille.
- Laulu: Ryhmä keksii tuttuun säveleen oman säkeistön omenoista
- Liikunta: Omenapuuleikki: kurkotetaan ylös, kumarrutaan maahan ja viedään näkymätön omena koriin tasapainoillen.
- Ulkoilu: Etsitään lähipihojen syksyn satoa katsellen. Omenia poimitaan vain luvalla, ja jokainen omena pestään ennen maistamista.
- Roolileikki: Torikoju: punnitaan, pakataan ja myydään leikkirahalla.
- Kädentaidot: Puolitettu omena painetaan maaliin ja paperille. Tähti löytyy omenan keskeltä.
- Tutkiminen: Miltä eri omenat tuoksuvat ja maistuvat: hapan, makea, rapea, pehmeä?
- Kirjahetki: Kuvakirja omenapuusta, joka muuttuu vuodenaikojen mukana.
- Havainnoi: Millä sanoilla lapsi kuvaa makua ja muotoa? Kukaan ei joudu maistamaan.
- Turvallisuus: Allergiat tarkistetaan aina ennen maistelua. Aikuinen leikkaa. Kova omena annetaan pienille ohuina viipaleina tai raasteena, ja syödään istuen.

#### 5. Syysmetsässä (syyskuu) — `fip-syysmetsa`, /syysmetsa-varhaiskasvatus

Ruska alkaa, ja metsässä näkee muutoksen joka retkellä.

- literacy: **Eväsretki metsään** — `K:read-picture-book` — **sibling** K-629 + K-631 — 4.5.1.12, 4.5.4.16, 4.5.4.1
  - Lapsi kertoo kuvien avulla, mitä retkellä tapahtuu. Luetaan kirja metsässä istuinalustoilla. Lapset vertaavat kirjan metsää omaansa.
- math: **Käpy, lehti, käpy, lehti** — `P:nature-pattern-mat` — **sibling** K-154, copy 6 and 1 — 4.5.4.5, 4.5.4.4
  - Lapsi jatkaa kahden esineen vuorottelua. Kuvio tehdään ensin metsän löydöistä valkoiselle liinalle. Lapset miettivät, mikä tulee seuraavaksi.
- science: **Sieni: katso ja näytä aikuiselle** — `P:mushroom-show-an-adult` — **sibling** K-145, copy 6 and 1 — 4.5.5.14, 2.7.3.3, 4.5.4.19
  - Lapsi tietää, että sieneen ei kosketa eikä sitä maisteta ennen kuin aikuinen on katsonut. Harjoitellaan metsässä: löydän, pysähdyn ja kutsun aikuisen. Sivu kertaa samat kolme asiaa kuvina.
- science: **Syysmetsän bingo** — `P:forest-bingo` — **sibling** K-998, copy 6 and 1 — 4.5.4.15, 4.5.4.17, 4.5.4.1
  - Lapsi etsii luonnosta tuttuja asioita eri aisteilla. Sivu on retkellä mukana. Kun asia löytyy, pari rastittaa ruudun yhdessä. Mitään elävää ei revitä irti.
- motor: **Lehdet lentävät tuulessa** — `K:pre-writing-strokes` — `jaljenna-kuvat-helppo-k423-2` — 4.5.2.10, 4.5.5.3
  - Lapsi seuraa kynällä kulmikasta viivaa. Heitellään ensin lehtiä ilmaan ja katsotaan, miten ne putoavat. Lehtien reunat piirretään rauhassa.
- motor: **Orava löytää kävyn** — `K:mazes` — `labyrinttitehtavat-helppo-k405-4` — 2.7.1.6, 4.5.4.10
  - Lapsi kulkee sokkelon alusta loppuun. Leikitään ensin oravaa: kävyn piilopaikka etsitään salista. Sitten sormi ja kynä kulkevat oravan reitin.

- Aamupiiri: Retkirepusta löytyy päivän esine metsästä. Mistä se on tullut?
- Oma loru: Sammal on pehmeä, / kanto on kova, / kuusen alla hiljaa / hiipii orava.
- Laulu: ”Jänis istui maassa” (vanha laululeikki)
- Liikunta: Kuljetaan metsässä juurien yli, oksien ali ja kannon ympäri. Epätasainen maa harjoittaa tasapainoa.
- Ulkoilu: Vähintään yksi kunnon metsäretki. Jokainen ryhmä tapaa oman puunsa ja tervehtii sitä koko vuoden.
- Roolileikki: Majaleikki kepeistä ja kuusenhavuista, jotka ovat jo maassa.
- Kädentaidot: Syksyn lehdistä tehdään kuva kankaalle tai metsän pohjalle. Kuva jää metsään.
- Tutkiminen: Mitä lahon kannon alla asuu? Katsotaan ja peitetään koti takaisin.
- Kirjahetki: Kuvakirja retkestä, jolla sataa vähän, eväät maistuvat ja jotain pientä löytyy.
- Havainnoi: Mihin lapsi pysähtyy itse? Seurataan lapsen löytöä eikä omaa aikataulua.
- Turvallisuus: Marjat ja sienet: vain aikuisen kanssa. Retken jälkeen käydään läpi punkit. Aikuisella on puhelin, ensiapulaukku ja nimilista.

#### 6. Monta kieltä, yksi päiväkoti (syyskuu) — `fip-kielet`, /monta-kielta-yksi-paivakoti

Euroopan kielten päivää vietetään 26. syyskuuta, ja ryhmän omat kielet kuuluvat joka päivään.

- literacy: **Hei monella kielellä** — `K:read-picture-book` — **sibling** K-629 + K-631 — 4.5.1.1, 2.7.2.1, 4.5.1.13
  - Lapsi kuulee, että saman asian voi sanoa eri kielillä. Kirjan lapset tervehtivät ovella. Lukija kokeilee tervehdyksiä lasten kanssa, ja virheille saa nauraa yhdessä.
- literacy: **Sama kuva, kaksi sanaa** — `K:bilingual-cards` — **sibling** K-906, copy 7 — 4.5.1.13, 4.5.1.11, 2.7.2.5
  - Lapsi huomaa, että samalla kuvalla on eri kielissä eri nimi. Aikuinen tarkistaa sanat etukäteen kielen osaajalta. Lapsi valitsee kortin ja kuuntelee molemmat sanat.
- literacy: **Mitä kyltti kertoo?** — `K:print-around-us` — **sibling** K-905, copy 7 — 4.5.1.14, 4.5.1.9, 4.5.2.13
  - Lapsi tietää, että merkeillä ja teksteillä on asiaa. Etsitään kävelyllä kolme kylttiä. Sivulla lapsi yhdistää kyltin paikkaan ja kertoo, mitä se neuvoo.
- math: **Hypi ja laske eri kielillä** — `K:move-and-count` — **sibling** K-088, copy 8 — 4.5.4.8, 4.5.1.10
  - Lapsi laskee pienen määrän liikkeen tahdissa. Lasketaan kolmeen kahdella kielellä ja hypitään samalla. Se, joka osaa kielen, saa halutessaan johtaa.
- science: **Eläimen ääni eri kielillä** — `K:animal-groups-homes` — `luonnontieteen-lajittelu-helppo-k209-2` — 4.5.4.17, 4.5.1.8
  - Lapsi lajittelee eläimet ja kuulee, miten niiden ääniä matkitaan. Miten koira haukkuu suomeksi, entä muilla kielillä? Sen jälkeen jaetaan sivun eläimet maatilan ja luonnon eläimiin.
- motor: **Leluhyllyn katu: talo, lamppu ja bussi** — `K:pre-writing-strokes` — `jaljenna-kuvat-helppo-k428-6` — 4.5.5.3, 4.5.2.11
  - Lapsi yhdistää katkoviivat rauhallisesti. Rakennetaan ensin katu leluista. Piirtäessä jutellaan, mitä ääniä kadulla kuuluu.

- Aamupiiri: Hyvää huomenta niillä kielillä, joita ryhmässä osataan. Aikuinenkin opettelee uuden sanan.
- Oma loru: Hei ja moi ja tervehdys, / monta tapaa on: / käsi heiluu, silmä nauraa, / sana kaunis on.
- Laulu: ”Jaakko kulta” lauletaan myös toisella kielellä, jos joku ryhmästä osaa sen
- Liikunta: Liikesanat: ”hyppää”, ”seis” ja ”juokse” yhdellä uudella kielellä. Liike auttaa ymmärtämään.
- Ulkoilu: Kylttikävely: etsitään lähiympäristöstä tekstejä ja merkkejä.
- Roolileikki: Lentokenttä tai satama, jossa matkustajia tervehditään monin tavoin.
- Kädentaidot: Seinälle kasvaa sanapuu, johon perheet saavat halutessaan tuoda sanan. Sanan voi tuoda myös ryhmän aikuinen.
- Tutkiminen: Miltä kieli kuulostaa? Kuunnellaan sama pieni loru eri kielillä.
- Kirjahetki: Kaksikielinen kuvakirja kirjastosta, tai sama tuttu kirja kahdella kielellä.
- Havainnoi: Millä kielellä lapsi leikkii, laskee tai laulaa? Kysytään myös huoltajilta.
- Turvallisuus: Ketään lasta ei panna edustamaan kieltä tai maata. Lapsi saa olla sanomatta.

#### 7. Ruoka: pellolta pöytään (lokakuu) — `fip-ruoka`, /ruoka-pellolta-poytaan-varhaiskasvatus

Maailman ruokapäivä on 16. lokakuuta, ja syksyn kasvikset ovat parhaimmillaan.

- literacy: **Mistä keitto tulee?** — `K:read-picture-book` — **sibling** K-629 + K-631 — 4.5.5.10, 4.5.1.12, 4.5.5.11
  - Lapsi seuraa ruoan matkaa lautaselle. Kirja alkaa pellolta ja päättyy pöytään. Lapset laittavat kuvat järjestykseen omin sanoin kertoen.
- literacy: **Vihannesten nimet** — `K:word-picture-match` — `kuvakortit-helppo-vihannekset-k324-88` — 4.5.5.11, 4.5.1.11, 4.5.4.17
  - Lapsi nimeää tuttuja vihanneksia ja oppii yhden uuden. Kortteja verrataan oikeisiin vihanneksiin. Mikä kortin vihanneksista kasvaa maan alla?
- math: **Kummassa on enemmän?** — `K:compare-groups` — `maarien-vertailu-helppo-vihannekset-k641-5` — 4.5.4.3, 4.5.4.4
  - Lapsi vertaa kahta pientä joukkoa. Jaetaan ensin oikeita herneenpalkoja ja porkkanoita kahdelle lautaselle. Parit asetetaan vierekkäin, jolloin ero näkyy.
- science: **Keitetään kasviskeittoa** — `P:kitchen-lab` — **sibling** K-796, copy 7 and 2 — 4.5.5.6, 4.5.5.9, 4.5.5.10
  - Lapsi näkee, miten kova vihannes pehmenee keitettäessä. Lapset pesevät ja repivät yrttejä, aikuinen pilkkoo ja keittää. Jäähtynyttä keittoa maistaa se, joka haluaa.
- science: **Yhdessä ruokapöydässä** — `K:shared-meal` — **sibling** K-969, copy 7 — 4.5.5.6, 4.5.5.7, 4.5.5.8
  - Lapsi ottaa itse sopivan annoksen ja osallistuu pöydän puheeseen. Lapset kattavat pöydän pareittain. Sovitaan yhdessä, mitä ruokarauha meillä tarkoittaa.
- motor: **Kasvimaan kuva viivoja pitkin** — `K:pre-writing-strokes` — `jaljenna-kuvat-k425-11` — 4.5.2.10, 4.5.5.3
  - Lapsi piirtää viivoja pitkin ja värittää valitsemillaan väreillä. Sopii viisivuotiaille ja kärsivällisille neljävuotiaille. Pienemmät seuraavat viivoja sormella tai värittävät yhden kasviksen.

- Aamupiiri: Päivän vihannes esittäytyy. Miltä se näyttää kuorittuna, halkaistuna ja kokonaisena?
- Oma loru: Porkkana ja peruna / kattilaan jo pomppaa, / sipuli saa silmän vettä / vuotamaan.
- Laulu: ”Leipuri Hiiva” (vanha lastenlaulu)
- Liikunta: Kylvetään, kitketään ja kannetaan: pellon työt liikkeinä musiikin tahdissa.
- Ulkoilu: Käydään katsomassa peltoa, kasvimaata tai kaupan vihannesosastoa.
- Roolileikki: Ravintola, jossa on ruokalista kuvina. Kokki, tarjoilija ja vieras vaihtuvat.
- Kädentaidot: Perunapainanta: aikuinen leikkaa painimen, lapsi painaa.
- Tutkiminen: Kuuluuko porkkana, kun se katkeaa? Entä banaani? Kuunnellaan ruokia.
- Kirjahetki: Kuvakirja ruoasta, joka kulkee pellolta kuorma-auton kyydissä kaupan kautta kattilaan.
- Havainnoi: Lähestyykö lapsi uutta ruokaa katsoen, haistaen vai maistaen? Jokainen askel on hyvä.
- Turvallisuus: Allergiat tarkistetaan. Ruokaa ei jaeta hyvään ja huonoon, eikä ketään pakoteta tai palkita syömisestä.

#### 8. Satuja ja sadutusta (lokakuu) — `fip-sadut`, /satuviikko-varhaiskasvatus

Sadun päivää vietetään 18. lokakuuta.

- literacy: **Miksi karhulla on lyhyt häntä?** — `K:read-picture-book` — **sibling** K-629 + K-631 — 4.5.1.17, 4.5.1.18, 4.5.2.1
  - Lapsi kuuntelee kansansadun ja kertoo, mitä karhulle kävi. Sadussa kettu neuvoo karhua onkimaan hännällään avannosta. Lopuksi mietitään, oliko ketun neuvo reilu ja onko satu totta.
- literacy: **Kerron sadun uudestaan** — `K:retell-beginning-middle-end` — **sibling** K-941, copy 7 — 4.5.1.18, 4.5.1.7, 4.5.1.12
  - Lapsi kertoo tutun sadun kuvien tuella. Kolme kuvaa auttaa alkuun: alku, keskikohta ja loppu. Karhun häntä saa olla vaikka kaulahuivi, jota ei solmita kaulaan.
- literacy: **Lapsi kertoo, aikuinen kirjoittaa** — `K:dictate-a-story` — **sibling** K-907, copy 7 — 4.5.1.18, 4.5.1.9, 2.7.6.3
  - Lapsi kertoo oman tarinan ja kuulee sen luettuna. ”Kerro satu sellainen kuin itse haluat. Kirjaan sen juuri niin kuin kerrot. Lopuksi luen sen sinulle, ja voit muuttaa, jos haluat.”
- math: **Kenen varjo seinällä?** — `K:shadow-closure` — `kuvaparit-helppo-elaintarhan-elaimet-k057` — 4.5.4.10, 2.7.1.6
  - Lapsi tunnistaa hahmon pelkästä ääriviivasta. Tehdään ensin käsillä ja leluilla varjoja lampun valossa. Sivulla lapsi yhdistää eläimen ja sen varjon.
- science: **Mitä minä ihmettelen?** — `K:big-questions` — **sibling** K-785, copy 7 — 2.7.1.3, 4.5.4.24, 4.5.3.7
  - Lapsi kysyy oman kysymyksen. Kysymykset kirjataan suurelle paperille. Aikuisen ei tarvitse tietää vastausta: etsitään, mitä voimme tutkia itse.
- motor: **Sadun kruunu** — `K:pre-writing-strokes` — `jaljenna-kuvat-helppo-k423-3` — 4.5.2.11, 4.5.5.3
  - Lapsi piirtää terävät mutkat viivaa pitkin. Kruunun saa jokainen, joka haluaa. Omasta kruunusta voi tehdä myös lumihatun tai karhun korvat.

- Aamupiiri: Satulaatikosta nousee joka aamu yksi esine. Siitä alkaa tarina, jota jokainen saa jatkaa.
- Oma loru: Olipa kerran pikkuinen satu, / jolla ei ollut loppua. / Kuka sen keksii? / Ei ole hoppua.
- Laulu: ”Satu meni saunaan” (vanha lastenloru)
- Liikunta: Satujumppa: noustaan vuorelle, kahlataan joen yli ja hiivitään jättiläisen ohi.
- Ulkoilu: Etsitään pihasta paikka, jossa satuhahmo voisi asua, ja tehdään sille ovi oksista.
- Roolileikki: Satuhahmojen vaatekaappi, jossa kuka tahansa saa olla kuka tahansa.
- Kädentaidot: Lapsen kertoma satu kuvitetaan, ja sivuista kootaan ryhmän oma kirja.
- Tutkiminen: Miten kirja on tehty? Etsitään kannet, selkä ja se, kuka kirjan on tehnyt.
- Kirjahetki: Vanha kansansatu eläimistä. Kerrotaan se myös ilman kirjaa.
- Havainnoi: Kirjataan satu sana sanalta. Aikuinen ei korjaa, jatka eikä kehu paremmaksi kuin toisen satua.
- Turvallisuus: Pelottava kohta sovitaan etukäteen, ja lapsi saa aina siirtyä kauemmas tai syliin.

#### 9. Sade ja syyssää (lokakuu) — `fip-sade`, /sade-ja-syyssaa-varhaiskasvatus

Lokakuussa sataa, ja juuri silloin pihalla on eniten tutkittavaa.

- literacy: **Lätäkkö** — `K:read-picture-book` — **sibling** K-629 + K-631 — 4.5.1.12, 4.5.4.15, 4.5.5.2
  - Lapsi kertoo, mitä sateella voi tehdä. Lukemisen jälkeen lähdetään ulos kokeilemaan samaa kuin kirjan lapsi.
- literacy: **Kuuntele ja väritä: sadevaatteet** — `K:listen-and-follow-directions` — **sibling** K-933, copy 7 — 4.5.1.3, 2.7.1.6
  - Lapsi kuuntelee lyhyen ohjeen ja toimii sen mukaan. Aikuinen sanoo yhden ohjeen kerrallaan ja näyttää vaatteen. Sama leikki toimii eteisessä oikeilla vaatteilla.
- math: **Saappaat pareiksi** — `P:boot-pairs` — **sibling** K-989, copy 6 and 1 — 4.5.4.5, 2.7.3.2
  - Lapsi löytää kaksi samanlaista ja laskee parit. Saappaat sekoitetaan eteisen lattialle. Parit etsitään yhdessä ja lasketaan. Sivu jatkaa samaa leikkiä.
- science: **Millainen sää on tänään?** — `K:weather-temperature` — `saatilat-helppo-k356-2` — 4.5.4.16, 4.5.4.18, 2.7.4.2
  - Lapsi yhdistää sään ja sen merkin. Katsotaan ikkunasta ja sitten aikuisen kanssa sääkartalta, pitääkö ennuste paikkansa.
- motor: **Sateenvarjo ja lätäkkö** — `K:pre-writing-strokes` — `jaljenna-kuvat-helppo-k418-5` — 4.5.2.10, 4.5.5.3
  - Lapsi seuraa viivaa tutun kuvan ympäri. Jutellaan kuvasta ensin: kuka on ulkona ja kuka pysyy kuivana? Piirretään vasta sitten.
- motor: **Pisara, pisara, montako?** — `K:pre-writing-strokes` — `jaljenna-kuvat-helppo-k427-4` — 4.5.4.7, 4.5.4.8
  - Lapsi piirtää pisarat ja laskee ne. Lasketaan sormilla kosketellen. Pienimmille riittää, että jokaisen pisaran kohdalla sanotaan ”tip”.

- Aamupiiri: Säätutka: yksi lapsi katsoo ikkunasta, ja muut arvaavat kysymällä. Valitaan päivän vaatteet nukelle.
- Oma loru: Tip, tip, tippuu vaan, / pisarat ne pisaroi, / lätäkössä loiskahtaa, / saapas iloitsee.
- Laulu: ”Hämä-hämä-häkki” (vanha leikkilaulu)
- Liikunta: Lätäkköhyppy: tasajalkaa, yhdellä jalalla, pitkälle ja ihan hiljaa.
- Ulkoilu: Ulkoillaan sateessa. Etsitään, minne vesi valuu ja mihin syntyy suurin lätäkkö.
- Roolileikki: Pukeutumiskauppa sadevaatteilla. Kauppias neuvoo asiakasta.
- Kädentaidot: Maalataan paperi vesiväreillä ja annetaan sateen viimeistellä kuva pihalla.
- Tutkiminen: Purkki ulos yöksi: paljonko satoi? Merkitään viiva teipillä.
- Kirjahetki: Kuvakirja lapsesta, joka ei haluaisi lähteä sateeseen mutta löytää lätäkön.
- Havainnoi: Mitä lapsi osaa pukea itse, ja missä hän pyytää apua? Aikaa varataan reilusti.
- Turvallisuus: Lätäköt ovat matalia ja aikuinen näkee ne. Ojan ja puron reunalle mennään vain aikuisen kanssa. Kaulahuivin tilalla on kauluri.

#### 10. Rakennetaan! (lokakuu) — `fip-rakennus`, /rakennetaan-yhdessa-varhaiskasvatus

Kun illat pimenevät, sisällä on aikaa isolle rakennustyölle, joka saa jäädä yön yli.

- literacy: **Meidän maja** — `K:read-picture-book` — **sibling** K-629 + K-631 — 4.5.1.12, 2.7.6.1, 4.5.4.12
  - Lapsi kertoo, missä järjestyksessä maja syntyy. Kirjan lapset suunnittelevat, kokeilevat ja korjaavat. Lapset piirtävät oman majansa ennen rakentamista.
- literacy: **Työkalujen nimet** — `K:word-picture-match` — `kuvakortit-helppo-tyokalut-k324-80` — 2.7.4.1, 4.5.1.11, 4.5.4.26
  - Lapsi nimeää työkaluja ja tietää, mihin niitä käytetään. Katsotaan oikeita työkaluja aikuisen kädessä ja yhdistetään ne kortteihin. Mitä ei saa ottaa itse?
- math: **Rakenna kuvan mukaan** — `P:build-like-the-picture` — **sibling** K-153, copy 6 and 1 — 4.5.4.11, 4.5.4.12, 4.5.4.10
  - Lapsi rakentaa pienen mallin kuvasta. Mallissa on kolmesta viiteen palikkaa. Lapsi rakentaa, kertoo mitä teki ja antaa sitten kaverille oman mallin.
- science: **Torni ja silta** — `K:build-towers-bridges` — **sibling** K-749, copy 7 — 4.5.2.14, 4.5.4.27, 4.5.4.28, 2.7.1.5
  - Lapsi kokeilee, mikä pitää rakennelman pystyssä. Torni kaatuu, ja se kuuluu asiaan. Kysytään: mitä muuttaisit? Tulokset kuvataan ryhmän tabletilla.
- science: **Luonnosta vai ihmisen tekemä?** — `K:natural-made` — `luonnontieteen-lajittelu-helppo-k214-2` — 4.5.4.29, 4.5.4.22, 4.5.4.5
  - Lapsi erottaa luonnon asiat ihmisen tekemistä. Kerätään pihalta kivi, keppi, muki ja lapio aikuisen kanssa. Lajitellaan ne ja jatketaan sivulla.
- motor: **Viivat työkaluille** — `K:pre-writing-strokes` — `kynaharjoitukset-helppo-tyokalut-k236-81` — 4.5.5.3, 2.7.1.6
  - Lapsi piirtää suoran, mutkan, kaaren ja aallon. Naputetaan ja sahataan ensin ilmassa. Jokaiseen viivaan keksitään työkalun ääni.

- Aamupiiri: Mitä kaikkea ihminen on rakentanut? Katsotaan ympäri huonetta ja nimetään.
- Oma loru: Palikka päälle, / toinen viereen, / huojuu, huojuu, / pum, ja uudelleen!
- Laulu: Ryhmä keksii rakennusmiesten ja -naisten työlaulun: naputi nap, sahaa sahaa
- Liikunta: Kannetaan yhdessä isoa pahvilaatikkoa esteiden läpi. Miten käännytään?
- Ulkoilu: Rakennetaan pihalle maja lankuista, pressusta ja oksista aikuisen kanssa.
- Roolileikki: Rakennustyömaa: piirustukset, kypärät ja vuorotellen työnjohtaja.
- Kädentaidot: Kokeillaan vasaraa ja sahaa aikuisen vieressä, yksi lapsi kerrallaan, suojalasit silmillä.
- Tutkiminen: Mikä kestää: ohut paperi, taitettu paperi vai rulla? Kokeillaan paperisiltaa pikkuauton alla.
- Kirjahetki: Tietokirja talosta, joka rakennetaan perustuksista katolle.
- Havainnoi: Miten lapsi jatkaa, kun torni kaatuu? Kirjataan lapsen oma ratkaisu.
- Turvallisuus: Työkaluja käytetään vain aikuisen vieressä. Korkeita torneja ei rakenneta toisen lapsen pään tasalle kovista palikoista.

#### 11. Koti ja perheet (marraskuu) — `fip-koti`, /koti-ja-perheet-varhaiskasvatus

Isänpäivä on marraskuun toisena sunnuntaina. Ryhmässä juhlitaan jokaisen omia tärkeitä ihmisiä.

- literacy: **Kuka meillä asuu?** — `K:read-picture-book` — **sibling** K-629 + K-631 — 4.5.3.12, 4.5.3.13, 4.5.1.12
  - Lapsi näkee, että perheitä on monenlaisia. Jokaisella aukeamalla on yksi koti. Lapset etsivät kuvista, mitä kaikissa kodeissa tehdään samalla tavalla.
- literacy: **Kerron jotain kotoa** — `K:tell-an-experience` — **sibling** K-737, copy 7 — 4.5.1.4, 4.5.1.7, 4.5.1.2
  - Lapsi kertoo pienen tapahtuman, ja toiset kuuntelevat. Kertoa saa piirtäen, puhuen tai esineen avulla. Aikuinen antaa aikaa eikä kysele yksityisistä asioista.
- literacy: **Kortti tärkeälle ihmiselle** — `K:class-thank-you-note` — **sibling** K-880, copy 7 — 4.5.1.16, 4.5.2.17, 4.5.2.15
  - Lapsi tekee viestin jollekulle, josta hän pitää. Lapsi valitsee itse, kenelle kortti lähtee: isälle, äidille, isoäidille, kummille, naapurille tai kaverille. Aikuinen kirjoittaa lapsen sanat.
- math: **Piirrän perheeni ja lasken** — `K:count-how-many` — `mina-itse-k343` — 4.5.4.7, 4.5.3.12
  - Lapsi piirtää perheensä ja laskee kuvasta. Lapsi päättää, ketkä kuuluvat kuvaan, ja lemmikinkin saa laskea. Tyhjä rivi on ihan yhtä hyvä kuin täysi.
- science: **Monenlaisia perheitä** — `K:many-kinds-of-families` — **sibling** K-714, copy 7 — 4.5.3.9, 4.5.3.13, 2.7.2.5
  - Lapsi kertoo, että perheet ovat erilaisia ja samanarvoisia. Katsotaan kuvia ja etsitään, mitä perheet tekevät yhdessä. Kuvat eivät arvota, eikä oikeaa perhettä etsitä.
- motor: **Nukkekodin viivat** — `K:pre-writing-strokes` — `jaljenna-kuvat-helppo-k428-3` — 4.5.5.3, 2.7.1.1
  - Lapsi yhdistää katkoviivat ja keksii kuvalle tarinan. Leikitään ensin nukkekodilla. Piirtäessä lapsi kertoo, kuka huoneessa asuu.

- Aamupiiri: Kuka sinut haki eilen? Kuka on sinulle tärkeä? Aikuinen aloittaa omalla esimerkillään.
- Oma loru: Kuka lukee illalla, / kuka silittää, / kuka aamupuuroon / voisilmän pyöräyttää?
- Laulu: ”Tuu tuu tupakkarulla” (vanha kehtolaulu, hyräillen nukelle)
- Liikunta: Kotityöjumppa: imuroidaan, pyyhitään pölyt ylhäältä ja pestään ikkunat isoin liikkein.
- Ulkoilu: Millaisia koteja lähellä on? Etsitään kerrostalo, rivitalo ja linnunpönttö.
- Roolileikki: Kotileikki, jossa saa olla kaksi äitiä, kaksi isää, mummi, sijaisvanhempi, yksi vanhempi tai kissa.
- Kädentaidot: Pahvilaatikosta rakennetaan koti, ja jokainen piirtää sinne ne, jotka haluaa.
- Tutkiminen: Mitä kotona tehdään yhdessä? Kerätään kuvina ryhmän yhteinen seinä.
- Kirjahetki: Kuvakirja, jossa on monenlaisia perheitä, eikä mitään niistä selitetä poikkeukseksi.
- Havainnoi: Onko lapsella tänään ikävä tai huoli? Aikuinen kuuntelee ja kertoo tarvittaessa huoltajalle.
- Turvallisuus: Kysytään huoltajilta, kenelle lapsi haluaa tehdä kortin. Kenenkään poissaoloa ei udella ryhmän kuullen.

#### 12. Pimeys ja heijastin (marraskuu) — `fip-pimeys`, /pimeys-ja-heijastin-varhaiskasvatus

Marraskuun aamut ovat pimeitä, ja heijastin tarvitaan joka päivä.

- literacy: **Heijastin taskussa** — `K:read-picture-book` — **sibling** K-629 + K-631 — 4.5.1.12, 4.5.5.15, 2.7.3.3
  - Lapsi tietää, miksi heijastinta käytetään. Kirjan lapsi unohtaa heijastimen naulakkoon ja huomaa eron. Lapset tarkistavat omat heijastimensa.
- literacy: **Miten iltaloru päättyy?** — `K:finish-the-rhyme` — **sibling** K-187, copy 7 — 4.5.1.11, 4.5.1.15
  - Lapsi löytää sanan, joka soi samalla tavalla kuin edellinen. Aikuinen lausuu: ”Taivaalla loistaa täysi kuu, pihalla humisee vanha…” Lapset täydentävät. Kaikki ehdotukset kuunnellaan ja verrataan, mikä niistä rimmaa.
- math: **Lyhtyjen rivi** — `P:lantern-patterns` — **sibling** K-986, copy 6 and 1 — 4.5.4.5, 4.5.4.3
  - Lapsi jatkaa kahden lyhdyn vuorottelua. Asetetaan lyhdyt ikkunalle vuorotellen: korkea, matala, korkea, matala. Sivulla lapsi värittää seuraavan.
- science: **Näyn pimeässä** — `P:be-seen` — **sibling** K-997, copy 6 and 1 — 4.5.5.14, 4.5.5.15, 2.7.3.3
  - Lapsi tietää, mihin heijastin kiinnitetään ja miltä se näyttää valossa. Kokeillaan pimeässä huoneessa: nukke ilman heijastinta ja heijastimen kanssa. Lapset kertovat, kumpi näkyy ensin.
- science: **Varjo kasvaa ja kutistuu** — `K:flashlight-shadows` — **sibling** K-967, copy 7 — 4.5.4.22, 4.5.4.24, 4.5.4.15
  - Lapsi kokeilee, miten varjo muuttuu, kun lamppu siirtyy. Lelu, lamppu ja seinä riittävät. Lapsi arvaa ennen kuin lamppua liikutetaan.
- motor: **Pöllö lentää tammelle** — `K:mazes` — `labyrinttitehtavat-helppo-k405-7` — 4.5.4.10, 2.7.1.6
  - Lapsi löytää pöllön reitin. Lennetään ensin salissa pöllön siivin ilman ääntä. Sokkelo tehdään sen jälkeen rauhassa.

- Aamupiiri: Valot sammutetaan hetkeksi. Kuka uskaltaa sytyttää taskulampun? Etsitään huoneen heijastimet.
- Oma loru: Pimeässä pikkuinen / heijastin se vilkkuu: / täällä kuljen, täällä näyn, / valo takaisin kilkkuu.
- Laulu: ”Tuiki tuiki tähtönen” hiljaa taskulamppujen valossa
- Liikunta: Valon seuraaminen: aikuisen valotäplä liikkuu lattialla, ja lapset seuraavat sitä eri tavoin.
- Ulkoilu: Lyhtyretki pihalla aamuhämärässä. Lyhdyissä on paristokynttilät, ja jokaisella on heijastin.
- Roolileikki: Pimeä luola pöydän alla: taskulamppu, peitto ja unipupu.
- Kädentaidot: Lyhty lasipurkista ja silkkipaperista. Sisällä palaa paristokynttilä.
- Tutkiminen: Mikä loistaa lampun valossa: heijastin, sukka, lusikka vai paperi?
- Kirjahetki: Kuvakirja yöstä, jossa pimeä muuttuu tutuksi, kun lapsi kuuntelee sen ääniä.
- Havainnoi: Pelottaako pimeä? Lapsi saa itse sytyttää ja sammuttaa valon.
- Turvallisuus: Taskulampulla ei osoiteta silmiin. Paristokotelot ovat ruuvilla kiinni. Heijastin kiinnitetään molemmille puolille matalalle.

#### 13. Lapsella on oikeus (marraskuu) — `fip-oikeudet`, /lapsen-oikeudet-varhaiskasvatus

Lapsen oikeuksien päivä on 20. marraskuuta, ja silloin liputetaan.

- literacy: **Minulla on asiaa** — `K:read-picture-book` — **sibling** K-629 + K-631 — 4.5.1.12, 4.5.3.11, 2.7.6.3
  - Lapsi huomaa, että lapsen ajatus on tärkeä. Kirjassa lapsi ehdottaa muutosta pihaan. Kysytään lapsilta, mitä he muuttaisivat meillä.
- literacy: **Yksi puhuu, muut kuuntelevat** — `K:talk-rules` — **sibling** K-735, copy 7 — 4.5.1.7, 4.5.1.6, 2.7.2.3
  - Lapsi odottaa puhevuoroa ja kuuntelee toista hetken. Säännöt tehdään lasten sanoilla ja kuvilla. Samalla mietitään, miksi sääntöä tarvitaan.
- math: **Äänestetään kuvilla** — `K:make-a-picture-graph` — **sibling** K-823, copy 7 — 4.5.4.4, 2.7.6.1, 4.5.4.3
  - Lapsi näkee, kumpi vaihtoehto sai enemmän ääniä. Vaihtoehtoja on kaksi. Jokainen laittaa kuvansa toiseen jonoon, ja jonoja verrataan yhdessä.
- science: **Jokaisen lapsen oikeudet** — `K:rights-of-every-child` — **sibling** K-142, copy 6 and 1 — 4.5.3.13, 4.5.3.12, 2.7.6.2
  - Lapsi nimeää kuvista leikin, levon, avun ja kuulluksi tulemisen. Näytellään jokainen oikeus pienenä kohtauksena. Lapsi värittää sen, joka on hänelle tänään tärkein.
- science: **Lasten kokous** — `K:children-conference` — **sibling** K-966, copy 7 — 2.7.6.1, 2.7.6.2, 4.5.1.4
  - Lapsi kertoo ehdotuksensa ja kuulee toisten ehdotuksia. Kokous kestää kymmenen minuuttia, ja istumisen välissä liikutaan. Yksi päätös toteutetaan samalla viikolla, jotta lapset näkevät vaikuttaneensa.
- motor: **Jokaiselle sopiva temppurata** — `P:movement-course` — **sibling** K-152, copy 6 and 1 — 4.5.5.1, 4.5.5.3, 4.5.3.13
  - Lapsi valitsee radalla itselleen sopivan tavan kulkea. Lapset suunnittelevat radan kuvakorteilla. Joka kohtaan mietitään kaksi tapaa, jotta kaikki pääsevät mukaan.

- Aamupiiri: Puhekivi kiertää. Se, jolla kivi on, saa puhua tai olla hiljaa, ja muut kuuntelevat.
- Oma loru: Oikeus leikkiin, / oikeus uneen, / oikeus sanoa, / mitä mieleen tulee.
- Laulu: ”Arvon mekin ansaitsemme” (vanha kansanlaulu)
- Liikunta: Jokainen johtaa vuorollaan yhden liikkeen, ja kaikki tekevät sen omalla tavallaan.
- Ulkoilu: Lapset päättävät äänestämällä, mihin tämän viikon retki suuntautuu.
- Roolileikki: Kokoushuone: puheenjohtajan nuija, kuvalliset asialistat ja äänestyspalikat.
- Kädentaidot: Oma lippu tai juliste: ”Tämä on lapselle tärkeää.”
- Tutkiminen: Mitkä asiat ryhmässä päättävät lapset, mitkä aikuiset ja mitkä yhdessä?
- Kirjahetki: Kuvakirja lapsesta, jonka ehdotus muuttaa koko ryhmän päivää.
- Havainnoi: Kenen ääni ei kuulunut kokouksessa? Kysytään häneltä kahden kesken tai kuvilla.
- Turvallisuus: Jos lapsi kertoo oikeuttaan loukattavan, aikuinen kuuntelee, kirjaa ja toimii yksikön ohjeen mukaan.

#### 14. Paloturvallisuus (marraskuu) — `fip-palo`, /paloturvallisuus-varhaiskasvatus

Paloturvallisuusviikkoa vietetään marras–joulukuun vaihteessa, samaan aikaan kun kynttilät otetaan esiin.

- literacy: **Kun palovaroitin soi** — `K:read-picture-book` — **sibling** K-629 + K-631 — 4.5.1.12, 4.5.5.14, 4.5.5.16
  - Lapsi tietää, että äänen kuullessaan hän lähtee aikuisen kanssa ulos. Luetaan rauhallisella äänellä. Kirjan lapset kävelevät ulos eivätkä piiloudu. Se näytellään lukemisen jälkeen.
- literacy: **Keneltä pyydän apua?** — `K:ask-for-help` — **sibling** K-932, copy 7 — 2.7.3.1, 4.5.5.16, 4.5.1.4
  - Lapsi pyytää apua sanoin, elein tai kuvalla. Harjoitellaan lause ”Auta minua”. Sivun kuvista etsitään aikuisia, joilta apua voi pyytää.
- math: **Edessä, takana ja vieressä** — `K:place-words` — **sibling** K-199, copy 7 — 4.5.4.9, 2.7.4.1
  - Lapsi asettuu paikkaan, jonka aikuinen sanoo. Leikitään paloauton kanssa: kuka seisoo auton edessä, kuka takana? Sivulla etsitään samat paikat.
- science: **Mitä pelastajalla on mukana?** — `P:fire-brigade-kit` — **sibling** K-994, copy 6 and 1 — 4.5.5.14, 4.5.4.26, 4.5.4.23
  - Lapsi nimeää varusteita ja kertoo, mihin niitä tarvitaan. Katsotaan pelastajan kuva: kypärä, takki, letku ja maski. Mietitään, miksi maski kuulostaa oudolta mutta ei ole paha.
- science: **Hätänumero on 112** — `K:emergency-112` — **sibling** K-970, copy 7 — 4.5.5.16, 2.7.3.1
  - Lapsi tietää hätänumeron ja sen, milloin soitetaan. Aikuinen soittaa hätätilanteessa. Jos aikuinen ei pysty, lapsi soittaa itse. Harjoitellaan leikkipuhelimella: kuka olen, mitä on tapahtunut, missä olen.
- motor: **Pelastaja juoksee paloautolle** — `K:mazes` — `labyrinttitehtavat-helppo-k405-8` — 4.5.4.10, 4.5.5.3
  - Lapsi löytää reitin paloautolle. Ajetaan reitti ensin leluautolla teipistä tehdyllä tiellä. Sivulla kuljetaan sormi edellä.

- Aamupiiri: Kuunnellaan palovaroittimen ääni nauhalta, ensin hiljaa. Lapset painavat itse nappia.
- Oma loru: Piip piip piip, / mitä silloin tehdään? / Ulos mennään, yhdessä, / paikalla nähdään.
- Laulu: Oma piip piip -laulu tuttuun säveleen
- Liikunta: Poistumisleikki: kun merkki kuuluu, mennään rauhassa jonossa ulos kokoontumispaikalle.
- Ulkoilu: Kävellään kokoontumispaikalle ja etsitään matkalta vihreät poistumiskyltit.
- Roolileikki: Paloasema: letku köydestä, kypärät ja pehmokissa puussa.
- Kädentaidot: Paloauto isosta pahvilaatikosta punaisella maalilla.
- Tutkiminen: Missä meidän palovaroittimemme ovat? Lasketaan ne aikuisen kanssa.
- Kirjahetki: Kuvakirja pelastajista, jossa savusukeltaja näyttää kasvonsa maskin alta.
- Havainnoi: Jäikö jotakuta pelottamaan? Palataan asiaan leikin kautta seuraavana päivänä.
- Turvallisuus: Tulitikut ja sytyttimet kuuluvat vain aikuiselle: jos löydän, en koske vaan kerron. Harjoituksesta kerrotaan lapsille etukäteen.

#### 15. Suomen itsenäisyyspäivä (joulukuu) — `fip-itsenaisyys`, /itsenaisyyspaiva-varhaiskasvatus

Itsenäisyyspäivä on 6. joulukuuta.

- literacy: **Suomella on syntymäpäivä** — `K:read-picture-book` — **sibling** K-629 + K-631 — 4.5.1.12, 4.5.3.8, 4.5.2.9
  - Lapsi kertoo, mitä juhlapäivänä tehdään. Kirjan ryhmä kattaa pöydän ja sytyttää kaksi paristokynttilää. Verrataan omiin juhliin.
- literacy: **Mitä kuvassa juhlitaan?** — `K:picture-talk` — **sibling** K-083, copy 7 — 4.5.2.13, 4.5.2.12, 4.5.1.12
  - Lapsi kertoo, mitä hän näkee ja mistä sen huomaa. Katsotaan kuvaa hiljaa hetki. Sitten kysytään: mitä näet, ja mistä sen tiedät?
- math: **Suorakulmio ja ympyrä ympärillämme** — `K:scene-search` — `tasokuviot-helppo-k371-4` — 4.5.4.3, 4.5.4.11
  - Lapsi löytää muotoja huoneesta ja kuvista. Lippu on suorakulmio. Mikä muu on? Etsitään huoneesta ensin viisi ja jatketaan sivulla.
- science: **Siniristilippu ja minulle tärkeä lippu** — `P:our-flag` — **sibling** K-156, copy 6 and 1 — 4.5.3.8, 2.7.2.5, 4.5.2.9
  - Lapsi tunnistaa Suomen lipun ja saa kertoa toisestakin tärkeästä lipusta. Väritetään risti siniseksi. Viereen lapsi saa piirtää jonkin toisen lipun tai keksiä ryhmälle oman.
- science: **Yhteinen kirjasto, yhteinen puisto** — `K:things-for-everyone` — **sibling** K-103, copy 7 — 4.5.3.14, 2.7.6.2, 4.5.4.21
  - Lapsi tietää, että jotkin asiat kuuluvat kaikille. Käydään kirjastossa tai puistossa. Miten pidämme huolta siitä, mikä on yhteistä?
- motor: **Nauhatanssi** — `K:pre-writing-strokes` — `jaljenna-kuvat-helppo-k424-5` — 4.5.2.7, 4.5.5.4
  - Lapsi piirtää silmukoita ja kieppejä. Tanssitaan ensin nauhojen kanssa musiikin tahtiin. Nauhat kerätään pois, ennen kuin istutaan piirtämään.

- Aamupiiri: Katsotaan oikeaa lippua. Missä olet nähnyt sen? Mikä muu lippu on sinulle tuttu?
- Oma loru: Sininen on järvi, / valkea on lumi. / Kaksi pientä kynttilää, / hiljainen on tuuli.
- Laulu: ”Taivas on sininen ja valkoinen” (vanha kansanlaulu)
- Liikunta: Juhlatanssit: jokainen saa pyytää parin, ja jokainen saa sanoa kiitos tai ei nyt.
- Ulkoilu: Etsitään lähin lipputanko. Katsotaan, mihin päin tuuli kääntää lippua.
- Roolileikki: Linnan juhlat: kätellään, tanssitaan ja syödään leikkiherkkuja kauniissa vaatteissa.
- Kädentaidot: Sinivalkoinen kuva valitsemallaan tekniikalla: painanta, repiminen tai vesiväri.
- Tutkiminen: Missä me asumme? Etsitään Suomi ja oma paikkakunta karttapallolta aikuisen kanssa.
- Kirjahetki: Kuvakirja talvisesta juhlapäivästä, jossa ikkunalle syttyy kaksi kynttilää.
- Havainnoi: Mitä juhla tarkoittaa lapselle? Kuunnellaan ilman oikaisemista.
- Turvallisuus: Kynttilät ovat paristokäyttöisiä. Sodasta ei kerrota oma-aloitteisesti, mutta lapsen kysymykseen vastataan rauhallisesti ja lyhyesti.

#### 16. Adventti ja Lucia (joulukuu) — `fip-adventti`, /adventti-ja-lucia-varhaiskasvatus

Adventissa on neljä sunnuntaita. Lucian päivä on 13. joulukuuta; Suomessa sitä viettävät varsinkin ruotsinkieliset ja monet päiväkodit.

- literacy: **Neljä kynttilää** — `K:read-picture-book` — **sibling** K-629 + K-631 — 4.5.1.12, 4.5.3.6, 4.5.4.13
  - Lapsi seuraa, miten odotus etenee viikko viikolta. Joka aukeamalla syttyy yksi kynttilä lisää. Lapset näyttävät sormilla, montako valoa jo loistaa.
- math: **Montako kynttilää palaa?** — `P:advent-wreath-count` — **sibling** K-988, copy 6 and 1 — 4.5.4.7, 4.5.4.2, 4.5.4.13
  - Lapsi laskee kynttilät neljään asti. Sytytetään ryhmän paristokynttilät yksi kerrallaan. Sivulla lapsi värittää yhtä monta liekkiä.
- math: **Lucian kulkue** — `P:lucia-procession-count` — **sibling** K-143, copy 6 and 1 — 4.5.4.7, 4.5.4.9
  - Lapsi laskee kulkijat ja näyttää, kuka on ensimmäinen. Luciaksi, tähtipojaksi tai piparkakuksi pääsee jokainen, joka haluaa. Kulkijat lasketaan ennen lähtöä ja perillä.
- science: **Piparit vaihe vaiheelta** — `P:baking-steps` — **sibling** K-987, copy 6 and 1 — 4.5.5.9, 4.5.1.3, 4.5.5.12
  - Lapsi seuraa kuvallista ohjetta alusta loppuun. Kädet pestään ensin. Lapset kaulitsevat ja painavat muotit, aikuinen hoitaa uunin. Aineet valitaan ryhmän allergioiden mukaan.
- motor: **Piparkakku-ukko ja kuusi** — `K:pre-writing-strokes` — `jaljenna-kuvat-helppo-k429-4` — 4.5.2.11, 4.5.5.3
  - Lapsi piirtää suoria ja kaaria kuvan ääriviivoja pitkin. Piparkakku-ukolle piirretään omat napit ja ilme. Kuusen voi jättää kesken ja jatkaa huomenna.
- motor: **Joulupallot ympäri ja ympäri** — `K:pre-writing-strokes` — `jaljenna-kuvat-k421-11` — 4.5.2.10, 4.5.5.3
  - Lapsi piirtää ympyröitä yhtenäisellä liikkeellä. Piirretään isoja ympyröitä ensin ilmaan ja lattialle. Sivu sopii neljä- ja viisivuotiaille.

- Aamupiiri: Yksi paristokynttilä lisää joka viikko. Istutaan hetki valossa ennen kuin puhutaan.
- Oma loru: Yksi valo ikkunalla, / kohta niitä kaksi, / kolmas syttyy, neljäs syttyy, / huone valoisaksi.
- Laulu: ”Soihdut sammuu” (vanha joululaulu)
- Liikunta: Kuljetaan kulkueessa niin hiljaa, ettei hiirikään herää.
- Ulkoilu: Valopolku pihalla: paristolyhdyt lumeen tai kivien viereen.
- Roolileikki: Leipomo: taikinakaulin, muotit ja muovailuvahapiparit.
- Kädentaidot: Tähti paperista taitellen, ikkunaan ripustettavaksi.
- Tutkiminen: Mistä kaikesta pimeällä tulee valoa? Kerätään kuvia: kuu, lamppu, ikkuna, heijastin.
- Kirjahetki: Kuvakirja, jossa valo kulkee talosta taloon.
- Havainnoi: Miten lapsi jaksaa odottaa? Lyhennetään odotusta tekemisellä.
- Turvallisuus: Kaikki kynttilät ovat paristokäyttöisiä myös kulkueessa. Päähän ei laiteta mitään, mikä painaa tai palaa. Uunin luona on aikuinen.

#### 17. Joulu ja perheiden juhlat (joulukuu) — `fip-juhlat`, /joulu-ja-perheiden-juhlat

Viimeisillä viikoilla ennen joulua moni perhe valmistautuu juhlaan, toinen viettää tavallista arkea.

- literacy: **Talon juhlat** — `K:read-picture-book` — **sibling** K-629 + K-631 — 4.5.3.6, 4.5.3.5, 4.5.1.12
  - Lapsi kuulee, että juhlia on monenlaisia. Kirjassa saman rapun asukkaat viettävät joulua, muita juhlia tai tavallista iltaa. Mikä kaikissa kodeissa tuntuu hyvältä?
- literacy: **Joulun sanoja kuvina** — `K:word-picture-match` — `kuvakortit-helppo-joulu-k324-29` — 4.5.1.11, 2.7.4.1
  - Lapsi nimeää kuvia ja kertoo, minkä niistä tuntee. Kortit levitetään lattialle. Lapsi valitsee yhden ja kertoo siitä. Sanan saa sanoa myös toisella kielellä.
- math: **Juhlalahjat: mikä muuttui?** — `K:spot-the-difference` — `etsi-viisi-virhetta-helppo-k397-6` — 2.7.1.6, 4.5.4.3
  - Lapsi vertaa kahta kuvaa ja löytää erot. Pöydällä on kolme pakettia. Yksi vaihdetaan toiseen, kun silmät ovat kiinni: mikä muuttui? Sivulla on kolme isoa eroa.
- science: **Juhlia ryhmämme perheissä** — `K:festivals-of-the-world` — **sibling** K-965, copy 7 — 4.5.3.3, 4.5.3.4, 2.7.2.6
  - Lapsi tietää, että perheet juhlivat eri asioita tai eivät juhli. Kuvat valitaan sen mukaan, mitä huoltajat ovat halunneet kertoa. Mukana on aina myös perhe, joka viettää tavallista päivää.
- motor: **Kuusi ja kaakaokuppi** — `K:pre-writing-strokes` — `jaljenna-kuvat-helppo-k429-2` — 4.5.2.11, 4.5.5.3
  - Lapsi piirtää kuusen siksakin. Se, joka ei halua piirtää kuusta, valitsee vain kupin. Viivat piirretään ensin sormella.
- motor: **Kynäpolut jouluaskarteluun** — `K:pre-writing-strokes` — `kynaharjoitukset-helppo-joulu-k236-29` — 4.5.5.3, 2.7.1.6
  - Lapsi seuraa viivaa pisteestä kuvaan. Lyhyt tehtävä rauhalliseen hetkeen. Lapsi valitsee itse, montako polkua hän piirtää.

- Aamupiiri: Mitä teillä juhlitaan, vai juhlitaanko? Kuva, esine tai sana riittää kertomiseen.
- Oma loru: Mitä on paketissa? / Kolisee ja kahisee. / Ehkä siellä nauru on, / kun se noin hihisee.
- Laulu: ”Joulupuu on rakennettu” ja lisäksi yksi laulu, joka ei liity jouluun
- Liikunta: Tonttujumppa: hiivitään, nostetaan säkkiä ja kurkistetaan. Se, joka ei tontuile, on talon kissa.
- Ulkoilu: Viedään linnuille juhla-ateria ruokintapaikalle.
- Roolileikki: Pakettipaja: laatikoita, paperia ja teippiä. Paketissa on kaverille hyvä teko tai piirros.
- Kädentaidot: Lahja itse valitulle ihmiselle luonnon- ja kierrätysmateriaalista.
- Tutkiminen: Mitä juhlia ryhmän perheissä on vuoden aikana? Ne laitetaan samaan vuosiympyrään samankokoisina kuvina.
- Kirjahetki: Kuvakirja, jossa saman talon perheet viettävät joulukuuta eri tavoin.
- Havainnoi: Ketä juhlapuhe väsyttää tai surettaa? Tavallinen päivä on hyvä päivä.
- Turvallisuus: Lahjojen määrästä ei puhuta. Katsomus on perheen oma asia, eikä ketään lasta pyydetä esittelemään omaansa.

#### 18. Talvi ja lumi (tammikuu) — `fip-talvi`, /talvi-ja-lumi-varhaiskasvatus

Tammikuussa lumi ja pakkanen muuttavat pihan. Jos lunta ei ole, tutkitaan jäätä ja kuuraa.

- literacy: **Lumiukko sulaa** — `K:read-picture-book` — **sibling** K-629 + K-631 — 4.5.1.12, 4.5.4.15, 4.5.3.7
  - Lapsi kertoo, mitä lumiukolle tapahtui. Sulaminen voi surettaa. Mietitään, mihin lumiukko meni ja voiko siitä tulla jotain uutta.
- math: **Kuusi riisutaan** — `P:tree-coming-down` — **sibling** K-144, copy 6 and 1 — 4.5.4.3, 2.7.2.6
  - Lapsi laskee koristeita, kun ne vähenevät. Moni vie kuusen pois loppiaisen tai nuutinpäivän aikaan. Lasketaan, montako palloa on jäljellä, kun yksi otetaan pois.
- math: **Lapaset ja villasukat pareiksi** — `P:boot-pairs` — **sibling** K-989, copy 7 and 2 — 4.5.4.5, 2.7.3.2
  - Lapsi löytää parit kuvion ja koon mukaan. Kuivauskaapin lapaset levitetään lattialle. Lapset etsivät parit ja vievät ne oikeaan naulakkoon.
- science: **Mitä puen ensin?** — `P:dressing-order` — **sibling** K-991, copy 6 and 1 — 2.7.3.2, 4.5.5.5, 4.5.4.13
  - Lapsi pukee talvivaatteet toimivassa järjestyksessä. Nukke yrittää laittaa haalarin kenkien päälle, ja lapset neuvovat. Sivun kuvat jäävät eteisen seinälle.
- science: **Missä jää sulaa nopeimmin?** — `K:snow-ice-melt` — **sibling** K-747, copy 7 — 4.5.4.22, 4.5.4.24, 2.7.1.2
  - Lapsi arvaa, kokeilee ja kertoo, mitä tapahtui. Laitetaan jääpala kolmeen paikkaan. Käydään katsomassa kymmenen minuutin välein ja piirretään tulos.
- motor: **Pulkalla mökille** — `K:mazes` — `labyrinttitehtavat-helppo-k405-6` — 4.5.4.10, 4.5.5.5
  - Lapsi löytää reitin mäestä mökille. Kysytään ensin: mitä päähän ennen mäkeä? Sitten sormi lähtee laskemaan.

- Aamupiiri: Lumipallo tuodaan kulhossa piiriin. Mitä sille tapahtuu ennen ruokaa?
- Oma loru: Hiutale, hiutale, / lapaselle laskeudu. / Katson sinua, / kohta olet vesi.
- Laulu: Tuttu piirileikki lapaset kädessä
- Liikunta: Leijutaan lumihiutaleina, jähmetytään paikoilleen ja sulataan hitaasti lattialle.
- Ulkoilu: Pulkkamäki, lumilyhty ja jälkien teko. Kovalla pakkasella ollaan ulkona lyhyemmin ja useammin.
- Roolileikki: Jäätelöbaari tai napatutkijoiden teltta lumikasassa.
- Kädentaidot: Lunta maalataan suihkepulloilla, joissa on elintarvikeväriä.
- Tutkiminen: Yksi jääpala patterille, toinen ikkunalle, kolmas villasukkaan. Mikä sulaa ensin?
- Kirjahetki: Kuvakirja ensilumesta, joka peittää äänet.
- Havainnoi: Missä järjestyksessä lapsi pukee? Riittääkö aika yrittää itse?
- Turvallisuus: Mäkeen kypärä päähän ja jalat edellä. Kieltä ei laiteta metalliin. Jäälle mennään vain aikuisen luvalla ja kanssa.

#### 19. Karhu nukkuu talviunta (tammikuu) — `fip-karhu`, /karhu-ja-talviuni-varhaiskasvatus

Tammikuussa karhu nukkuu pesässään, ja lumesta näkee, ketkä ovat hereillä.

- literacy: **Karhun pitkä uni** — `K:read-picture-book` — **sibling** K-629 + K-631 — 4.5.1.12, 4.5.4.17, 2.7.3.4
  - Lapsi kertoo, miten karhu valmistautuu talveen. Karhu syö syksyllä paljon ja nukkuu talven. Jutellaan myös siitä, miksi lapsi tarvitsee unta.
- literacy: **Karhulaulu kuvina** — `P:song-in-pictures` — **sibling** K-155, copy 6 and 1 — 4.5.1.10, 4.5.2.5, 4.5.2.2
  - Lapsi laulaa ja seuraa laulua kuvista. Lauletaan ensin leikkien. Kuvat laitetaan järjestykseen, ja lapsi osoittaa kohtaa, jossa ollaan.
- math: **Kumpi on kevyempi?** — `K:heavy-light` — `mittaaminen-helppo-metsan-elaimet-k038-2` — 4.5.4.9, 4.5.4.5
  - Lapsi vertaa kahta eläintä ja perustelee. Punnitaan ensin käsissä pehmoleluja ja kiviä. Sivulla etsitään eläin, joka on oikeassa elämässä kevyempi.
- science: **Kuka kulki lumessa?** — `P:snow-tracks` — **sibling** K-990, copy 6 and 1 — 4.5.4.17, 4.5.4.15, 4.5.4.18
  - Lapsi yhdistää jäljen ja eläimen. Käydään ensin ulkona katsomassa. Sivulla on muutama selvä jälki, ja lopuksi lapsi piirtää oman kengänjälkensä.
- science: **Kuka nukkuu, kuka lähtee, kuka jää?** — `K:animals-prepare-for-winter` — **sibling** K-963, copy 7 — 4.5.4.17, 4.5.4.15, 4.5.4.19
  - Lapsi tietää, että eläimet viettävät talven eri tavoin. Leikitään kolmessa nurkassa: karhunpesä, muuttomatka ja talvimetsä. Kortit viedään oikeaan nurkkaan.
- motor: **Polut metsän eläimille** — `K:pre-writing-strokes` — `kynaharjoitukset-helppo-metsan-elaimet-k236-49` — 4.5.5.3, 2.7.1.6
  - Lapsi piirtää erilaisia viivoja eläimen luo. Miten tämä eläin kulkisi: suoraan, hyppien vai mutkitellen? Kokeillaan liike ennen viivaa.

- Aamupiiri: Pehmokarhu nukkuu peiton alla. Mitä hiljaa voi tehdä, ettei se herää?
- Oma loru: Karhu kääntää kylkeä, / lumi peittää pesän. / Hiiri hiipii hiljalleen, / karhu uneksii kesän.
- Laulu: ”Karhu nukkuu” (vanha laululeikki)
- Liikunta: Eläinten kulku: jänis hyppii, kettu hiipii, karhu lampsii neljällä jalalla.
- Ulkoilu: Etsitään jälkiä: koira, lintu, jänis vai kaveri? Tehdään omia jälkiä lumeen tai hiekkaan.
- Roolileikki: Karhunpesä pöydän alle peitoista ja tyynyistä. Mukaan mahtuu, kun koputtaa.
- Kädentaidot: Savesta muotoillaan eläin ja sille pesä kävyistä ja sammalen värisestä kankaasta.
- Tutkiminen: Etsitään aikuisen kanssa tietokirjasta, ketkä muut nukkuvat talven: siili, lepakko, mäyrä.
- Kirjahetki: Tietokirja eläinten talvesta, luettuna yksi aukeama kerrallaan.
- Havainnoi: Miten lapsi käyttää sanoja ”herää”, ”nukkuu” ja ”piiloutuu” leikissä?
- Turvallisuus: Oikeaa pesää tai nukkuvaa eläintä ei etsitä eikä häiritä.

#### 20. Linnut ruokinnalla (tammikuu) — `fip-linnut`, /linnut-ruokinnalla-varhaiskasvatus

Pihabongaus on tammikuun viimeisenä viikonloppuna, ja talven linnut on helppo nähdä.

- literacy: **Tiainen ikkunan takana** — `K:read-picture-book` — **sibling** K-629 + K-631 — 4.5.1.12, 4.5.4.17, 4.5.4.19
  - Lapsi seuraa linnun talvipäivää. Kirjan lintu etsii ruokaa ja lämmintä paikkaa. Lapset keksivät, miten ihminen voi auttaa.
- literacy: **Mikä pitää tätä ääntä?** — `K:listening-to-noises` — **sibling** K-903, copy 7 — 4.5.2.3, 4.5.1.3
  - Lapsi kuuntelee ja yhdistää äänen kuvaan. Suljetaan silmät ja kuunnellaan pihaa. Aikuinen tekee sivun äänet itse tai soittaa äänitteen.
- math: **Montako lintua ruokinnalla?** — `P:bird-table-count` — **sibling** K-150, copy 6 and 1 — 4.5.4.7, 4.5.4.3, 4.5.4.17
  - Lapsi laskee saman lajin linnut. Lasketaan ikkunasta oikeita lintuja ja tehdään viiva jokaisesta. Sivulla on tuttuja lajeja, kuten talitiainen ja punatulkku.
- science: **Kuka osaa lentää?** — `K:transport-flying` — `luonnontieteen-lajittelu-helppo-k206-2` — 4.5.4.5, 2.7.1.2
  - Lapsi lajittelee kuvat sen mukaan, lentääkö se. Nostetaan kädet ylös, jos aikuisen nimeämä eläin osaa lentää. Vaikeista tapauksista neuvotellaan.
- science: **Mitä kukin syö?** — `K:animal-food` — **sibling** K-691, copy 7 — 4.5.4.17, 4.5.4.19
  - Lapsi yhdistää eläimen ja sen ruoan. Mietitään, mitä lintu syö talvella, kun hyönteisiä ei ole. Omaa evästä ei anneta linnuille.
- motor: **Linnun lentorata** — `P:movement-course` — **sibling** K-152, copy 7 and 2 — 4.5.5.1, 4.5.5.3, 4.5.5.4
  - Lapsi hyppää, tasapainoilee ja laskeutuu pehmeästi. Rata kulkee pesästä oksalle ja ruokintapaikalle. Lapset piirtävät radan sivulle ja muuttavat sitä.

- Aamupiiri: Katsotaan ruokintapaikkaa minuutti aivan hiljaa. Kuka kävi?
- Oma loru: Tii-ti-tyy, tii-ti-tyy, / kuka siellä laulaa? / Tiainen saa siemenen, / vie sen oksan haaraan.
- Laulu: ”Kolme varista istui aidalla” (vanha lastenlaulu)
- Liikunta: Linnun lento: pienet nopeat siivet, isot hitaat siivet, ja pehmeä lasku.
- Ulkoilu: Viedään ruokaa joka päivä ja pidetään paikka puhtaana aikuisen kanssa. Kun ruokinta on aloitettu, sitä jatketaan kevääseen asti.
- Roolileikki: Lintututkijan koju ja paperirullista tehdyt kiikarit ilman nauhaa kaulassa.
- Kädentaidot: Lintu taputellen maalatuista kädenjäljistä tai kierrätyspaperista.
- Tutkiminen: Mitä lintu ottaa ensin: pähkinän, siemenen vai rasvan? Aikuinen täyttää astiat.
- Kirjahetki: Lintukirja, josta etsitään oman pihan vieras.
- Havainnoi: Mitä lapsi huomaa ennen aikuista? Lapsen havainnot kirjataan seinälle.
- Turvallisuus: Pähkinäallergia otetaan huomioon jo ruokintapaikalla. Kädet pestään aina lintujen ruokkimisen jälkeen, eikä kuolleeseen lintuun kosketa.

#### 21. Hiihto ja talviliikunta (helmikuu) — `fip-hiihto`, /hiihto-ja-talviliikunta-varhaiskasvatus

Helmikuussa lunta on yleensä eniten. Saamelaisten kansallispäivä on 6. helmikuuta.

- literacy: **Minun ensimmäiset sukseni** — `K:read-picture-book` — **sibling** K-629 + K-631 — 4.5.1.12, 4.5.5.2, 2.7.1.5
  - Lapsi kertoo, miten kirjan lapsi yrittää uudestaan. Kirjassa kaadutaan, noustaan ja levätään mehutauolla. Mitä sinä olet opetellut pitkään?
- math: **Monesko jonossa?** — `K:ordinal-position` — `jarjestysluvut-helppo-talvi-k320-49` — 4.5.4.8, 4.5.4.9
  - Lapsi löytää jonosta ensimmäisen ja seuraavan. Seisotaan jonossa ladulla ja vaihdetaan paikkoja. Sivu sopii viisivuotiaille; pienemmät leikkivät jonon leluilla.
- science: **Saamelaisten kansallispäivä 6.2.** — `P:our-flag` — **sibling** K-156, copy 7 and 2 — 4.5.3.6, 4.5.3.13, 4.5.3.8
  - Lapsi tietää, että saamelaisilla on oma kansallispäivä ja oma lippu. Katsotaan lipun neljää väriä ja ympyrää: punainen on aurinko, sininen kuu. Kerrotaan vain se, mitä Saamelaiskäräjät itse kertoo. Pukuja tai esineitä ei askarrella.
- science: **Kesän vai talven vaatteet?** — `K:seasons` — `luonnontieteen-lajittelu-helppo-k207-2` — 4.5.4.13, 4.5.4.5, 2.7.3.2
  - Lapsi lajittelee vaatteita vuodenajan mukaan. Kaksi koria, joihin lajitellaan ensin oikeita vaatteita. Mikä vaate kelpaa molempiin?
- motor: **Liikun talvella** — `K:move-in-all-weathers` — **sibling** K-101, copy 7 — 4.5.5.5, 4.5.5.2, 4.5.5.1
  - Lapsi kokeilee talven eri tapoja liikkua. Valitaan kuvista viikon liikkeet ja kokeillaan jokaista. Lapsi värittää sen, joka oli hauskin.
- motor: **Ladut talven kuviin** — `K:pre-writing-strokes` — `kynaharjoitukset-helppo-talvi-k236-97` — 4.5.5.3, 2.7.1.6
  - Lapsi seuraa viivaa kuin hiihtäjä latua. Painetaan ensin jälkiä lumeen tai hiekkaan. Kynällä voi hiihtää saman ladun kahdesti eri väreillä.

- Aamupiiri: Mitä kaikkea voi tehdä lumella ja jäällä? Lapset näyttävät liikkeen, muut arvaavat.
- Oma loru: Suksi liukuu, sauva auttaa, / pyllähdys ei haittaa: / noustaan ylös, nauru soi, / uusi latu alkaa voi.
- Laulu: ”Körö körö kirkkoon” hiihtäen
- Liikunta: Hiihdetään salissa paperiarkkien tai huopapalojen päällä liukuen.
- Ulkoilu: Hiihto tai luistelu omalla tasolla, pulkkamäki ja lumeen tallattu rata. Ilman lunta hiihdetään nurmikolla kepeittä.
- Roolileikki: Urheilukatsomo: kannustetaan kaikkia, myös viimeistä. Makkaroita ja mehua leikkikioskista.
- Kädentaidot: Lunta ja latuja valkoisella liidulla siniselle paperille.
- Tutkiminen: Mikä luistaa parhaiten: pulkka, pahvi vai kangas? Kokeillaan loivassa mäessä.
- Kirjahetki: Kuvakirja lapsesta, joka kaatuu monta kertaa ja oppii kaatumaan nauraen.
- Havainnoi: Mistä lapsi iloitsee liikkuessaan? Kirjataan ilo eikä tulosta.
- Turvallisuus: Kypärä päähän pulkkamäessä ja luistellessa. Jäälle mennään vain, kun aikuinen on mitannut jään.

#### 22. Viestejä ystävälle (helmikuu) — `fip-viestit`, /viesteja-ystavalle-varhaiskasvatus

Ystävänpäivä on 14. helmikuuta, ja mediataitoja harjoitellaan monessa ryhmässä helmikuussa.

- literacy: **Kirje kaverille** — `K:read-picture-book` — **sibling** K-629 + K-631 — 4.5.1.12, 4.5.1.9, 2.7.4.2
  - Lapsi seuraa kirjeen matkaa lähettäjältä saajalle. Kirjassa kirje kulkee laatikosta autoon ja oveen asti. Lapset sanelevat oman kirjeen ryhmälle.
- literacy: **Monta tapaa lähettää viesti** — `K:ways-to-send-a-message` — **sibling** K-739, copy 7 — 2.7.4.2, 4.5.3.15, 2.7.5.1
  - Lapsi nimeää erilaisia viestejä: kirje, puhelu, kuva, ele. Kokeillaan samaa viestiä neljällä tavalla. Mikä oli nopein, mikä kestää kauimmin seinällä?
- literacy: **Kysyn ensin luvan** — `K:what-to-share-online` — **sibling** K-740, copy 7 — 4.5.3.18, 2.7.5.3, 4.5.3.16, 4.5.3.17
  - Lapsi tietää, että kuvan ottamiseen ja jakamiseen kysytään lupa. Leikitään valokuvaajaa: ”Saanko ottaa kuvan?” Katsotaan kuvaa yhdessä ja mietitään, onko se totta vai temppu.
- math: **Kuvaviesti: ensin, sitten** — `K:picture-signs-for-order` — **sibling** K-782, copy 6 and 1 — 2.7.4.2, 4.5.4.6, 4.5.4.23
  - Lapsi lukee kahden kolmen kuvan ohjeen ja toimii sen mukaan. Tehdään ohje robotille: askel, askel, hyppy. Kaveri on robotti, ja ohjetta korjataan, jos robotti eksyy.
- science: **Tabletti yhdessä ja hetken** — `K:digital-tools-safely` — **sibling** K-889, copy 7 — 2.7.5.1, 2.7.5.2, 2.7.5.3, 4.5.4.25
  - Lapsi käyttää laitetta aikuisen kanssa ja lopettaa sovittuna aikana. Tehdään pareittain kolmen kuvan kuvasarja lelusta. Aikuinen on vieressä, ja lopuksi laite laitetaan yhdessä lepäämään.
- motor: **Postinkantaja löytää laatikon** — `K:mazes` — `labyrinttitehtavat-k405-18` — 4.5.4.10, 2.7.1.6
  - Lapsi löytää reitin postilaatikolle. Kuljetetaan ensin oikeaa korttia huoneen halki. Sivu sopii neljä- ja viisivuotiaille.

- Aamupiiri: Postilaukusta löytyy viesti. Onko se kuva, sana, ääni vai merkki?
- Oma loru: Kirje lähti matkalle, / lumi hiljaa pyryili. / Ystävä sen avasi, / luki ja hymyili.
- Laulu: ”Sinisiä punasia ruusunkukkia” (vanha kansanlaulu)
- Liikunta: Viestijuoksu ilman kisaa: viesti kulkee kädestä kädelle koko piirin läpi.
- Ulkoilu: Kävellään lähimmälle postilaatikolle tai tehdään oma postilaatikko pihan puuhun.
- Roolileikki: Postitoimisto: leimat, kuoret, lajittelukorit ja kuljettaja.
- Kädentaidot: Kortti kaverille. Aikuinen huolehtii, että jokainen lapsi saa kortin.
- Tutkiminen: Mitä laitteita päivän aikana näkyy? Puhelin, näyttö, pesukone, ovikello: mitä kukin tekee?
- Kirjahetki: Kuvakirja viestistä, jonka matkalla kaikki ymmärtävät sen vähän eri tavalla.
- Havainnoi: Kysyykö lapsi luvan ennen kuin ottaa kuvan? Kiitetään siitä ääneen.
- Turvallisuus: Kuvia ja ääniä otetaan vain päiväkodin laitteilla ja huoltajan luvalla. Lapsi saa aina sanoa ei.

#### 23. Laskiainen (helmikuu) — `fip-laskiainen`, /laskiainen-varhaiskasvatus

Laskiainen on helmi- tai maaliskuussa. Päivä siirtyy pääsiäisen mukana, joten tarkista se kalenterista.

- literacy: **Mäki odottaa** — `K:read-picture-book` — **sibling** K-629 + K-631 — 4.5.1.12, 4.5.3.10, 2.7.2.6
  - Lapsi kertoo, mitä laskiaisena tehdään nyt ja mitä tehtiin ennen. Ennen huudettiin mäessä pitkiä pellavia. Kirjassa isoäidin ikäinen kertoo siitä, ja lapset keksivät oman huudon.
- literacy: **Lumiukko: ensin, sitten, lopuksi** — `K:story-sequencing` — `kuvasarjat-helppo-k381-9` — 4.5.1.7, 4.5.4.13
  - Lapsi laittaa kolme kuvaa järjestykseen ja kertoo niistä. Tehdään ensin oikea lumiukko tai muovailtu ukko. Aikuinen auttaa leikkaamisessa, lapsi liimaa ja kertoo.
- math: **Kumpaan mahtuu enemmän lunta?** — `K:which-holds-more` — **sibling** K-885, copy 6 and 1 — 4.5.4.9, 4.5.4.3
  - Lapsi vertaa kahden astian vetoisuutta. Täytetään ämpäri ja muki lumella ja lasketaan mukilliset. Arvataan aina ennen kokeilua.
- science: **Laskiaispullat vaihe vaiheelta** — `P:baking-steps` — **sibling** K-987, copy 7 and 2 — 4.5.5.9, 4.5.1.3, 2.7.2.6
  - Lapsi seuraa kuvallista ohjetta ja täyttää oman pullansa. Lapset täyttävät pullan hillolla ja kermalla. Aikuinen leikkaa ja kysyy ensin, mitä kukin haluaa.
- science: **Kuinka pitkälle se liukuu?** — `K:ramp-to-target` — **sibling** K-697, copy 7 — 4.5.4.22, 4.5.4.24, 4.5.4.9
  - Lapsi kokeilee, miten mäen kaltevuus vaikuttaa. Laudasta ja kirjoista tehdään pieni mäki leluille. Lapsi merkitsee teipillä, mihin auto pysähtyi.
- motor: **Lumisen vuoren huippu** — `K:pre-writing-strokes` — `jaljenna-kuvat-helppo-k423-6` — 4.5.2.10, 4.5.5.3
  - Lapsi piirtää jyrkkiä mutkia ylös ja alas. Noustaan ja lasketaan ensin sormella ilmassa: ylös hitaasti, alas nopeasti.

- Aamupiiri: Kuka on laskenut mäkeä, ja millä? Mäkeä lasketaan aikuisen käsivartta pitkin sormilla.
- Oma loru: Ylös, ylös, askel, askel, / istu, pidä kiinni! / Liuku lähtee, vatsa kutkuu, / tuuli laulaa: hii, hii!
- Laulu: ”Leipuri Hiiva” pullia leipoessa
- Liikunta: Mäkijuna: istutaan jonossa lattialla ja kallistutaan yhdessä mutkissa.
- Ulkoilu: Laskiaismäki pulkilla. Kävelyreitti ylös on eri puolella kuin laskureitti.
- Roolileikki: Kahvila, jossa myydään hernekeittoa ja pullia.
- Kädentaidot: Lumipallokuva: valkoista maalia, pumpulia ja sinistä paperia.
- Tutkiminen: Miksi yksi pulkka menee pidemmälle? Verrataan pintoja, ei lapsia.
- Kirjahetki: Kuvakirja mäestä, johon mahtuvat kaikki koosta riippumatta.
- Havainnoi: Kuka tarvitsee kaverin ensimmäiseen laskuun? Lasketaan yhdessä.
- Turvallisuus: Kypärä päähän, jalat edellä, mäki vapaaksi ennen seuraavaa. Mantelimassa vaihdetaan hilloon, jos ryhmässä on pähkinä- tai manteliallergia.

#### 24. Kalevala ja vanhat leikit (helmikuu) — `fip-kalevala`, /kalevala-ja-perinteet-varhaiskasvatus

Kalevalan päivä, suomalaisen kulttuurin päivä, on 28. helmikuuta.

- literacy: **Kantele soi tuvassa** — `K:read-picture-book` — **sibling** K-629 + K-631 — 4.5.1.17, 4.5.2.9, 4.5.2.7
  - Lapsi kuulee, miten ennen kuunneltiin soittoa ja tarinoita. Kirjassa perhe istuu tuvassa talvi-iltana. Lukemisen jälkeen lapset maalaavat, miltä soitto kuulosti.
- literacy: **Lorun rytmi kämmenissä** — `K:rhyme-and-beat-in-poems` — **sibling** K-910, copy 7 — 4.5.2.6, 4.5.1.10
  - Lapsi taputtaa lorun sykkeen. Loru lausutaan ensin polvilla ratsastaen ja sitten kämmenet yhteen. Sivulla lapsi piirtää pisteen joka taputuksesta.
- literacy: **Piirileikki kuvina** — `P:song-in-pictures` — **sibling** K-155, copy 7 and 2 — 4.5.1.10, 4.5.5.4, 4.5.2.5
  - Lapsi muistaa piirileikin kulun kuvien avulla. Leikitään ”Piiri pieni pyörii” kahdesti. Sivulla lapsi näyttää, missä järjestyksessä liikkeet tulevat.
- math: **Hirsitupa palikoista** — `P:build-like-the-picture` — **sibling** K-153, copy 7 and 2 — 4.5.4.12, 4.5.4.11, 4.5.3.10
  - Lapsi rakentaa mallin mukaan ja vertaa sitä kuvaan. Ladotaan palikat ristiin nurkista kuin hirret. Kuka tuvassa asuu, ja missä nukutaan?
- science: **Ennen ja nyt** — `K:long-ago-today` — **sibling** K-716, copy 7 — 4.5.3.8, 4.5.3.10, 4.5.3.14
  - Lapsi vertaa vanhaa ja uutta esinettä. Aikuinen tuo yhden vanhan esineen kosketeltavaksi. Arvataan, mitä sillä tehtiin ja mikä sen korvaa nyt.
- motor: **Vanha pihaleikki uusille leikkijöille** — `K:teach-a-game` — **sibling** K-086, copy 8 — 4.5.5.4, 2.7.2.3, 4.5.3.8
  - Lapsi oppii vanhan leikin ja opettaa sen toiselle. Leikin säännöt kuvataan kolmella kuvalla. Säännöistä saa neuvotella, jotta kaikki pääsevät mukaan.

- Aamupiiri: Kuunnellaan kannelta hiljaa. Miltä ääni tuntuu: vedeltä, lumelta vai unelta?
- Oma loru: Kanna, kanna, kantele, / kaunis ääni kauas. / Kuka kuuli metsässä? / Kuusen alla jänö.
- Laulu: ”Körö körö kirkkoon” ja ”Harakka huttua keittää” (vanhoja loruja)
- Liikunta: Vanhoja leikkejä: ”Kapteeni käskee”, ”Peili” ja ”Piiri pieni pyörii”.
- Ulkoilu: Kirkonrotta tai muu vanha pihaleikki, jota joku aikuisista leikki lapsena.
- Roolileikki: Vanha tupa: puukuppi, villasukka, kori ja kehto ilman sähköä.
- Kädentaidot: Pahvista ja kuminauhoista tehdään soitin, jonka jokainen koristelee omalla kuviollaan.
- Tutkiminen: Mistä kanteleen ääni tulee? Kosketetaan kieltä kevyesti, kun se soi.
- Kirjahetki: Vanhan tarinan pohjalta tehty kuvakirja ihmeellisestä myllystä. Luetaan lyhyissä paloissa.
- Havainnoi: Mitä sanaa lapset maistelevat? Vanhat sanat saavat jäädä leikkiin.
- Turvallisuus: Kuminauhoja käytetään vain aikuisen vieressä, eikä niitä laiteta kaulaan tai suuhun.

#### 25. Musiikki ja teatteri (maaliskuu) — `fip-musiikki`, /musiikki-ja-teatteri-varhaiskasvatus

Maaliskuussa ryhmä tuntee toisensa ja uskaltaa esiintyä yhdessä.

- literacy: **Keittiön orkesteri** — `K:read-picture-book` — **sibling** K-629 + K-631 — 4.5.1.12, 4.5.2.3, 4.5.2.4
  - Lapsi matkii kirjan ääniä vahvasti ja hiljaa. Kattila, vispilä ja lusikka soivat vuorotellen. Joka aukeamalla lapset tekevät äänen esineellä.
- literacy: **Nukketeatteri** — `K:characters-in-a-play` — **sibling** K-944, copy 7 — 4.5.2.18, 4.5.2.19, 4.5.2.8
  - Lapsi antaa nukelle äänen ja liikkeen. Näytelmässä on kaksi nukkea ja yksi pulma. Esitys tehdään toiselle ryhmälle, jos lapset haluavat.
- literacy: **Tarina äänillä** — `K:sound-story` — **sibling** K-084, copy 7 — 4.5.2.20, 4.5.2.3, 4.5.2.8
  - Lapsi tekee oman äänensä tarinan oikeassa kohdassa. Aikuinen kertoo myrskystä, ja jokaisella on oma ääni. Lopuksi kysytään, mitä muutamme seuraavaan kertaan.
- math: **Laske rytmi kehosoittimilla** — `K:move-and-count` — **sibling** K-088, copy 9 — 4.5.2.6, 4.5.4.8, 4.5.4.4
  - Lapsi toistaa lyhyen rytmin ja laskee sen iskut. Taputus, taputus, tömistys. Lapset keksivät itse seuraavan ja opettavat sen muille.
- science: **Oma soitin** — `K:build-instruments` — **sibling** K-784, copy 7 — 4.5.2.5, 4.5.2.16, 4.5.2.17
  - Lapsi rakentaa soittimen ja kertoo, mistä ääni syntyy. Rasia, keppi tai purkki riittää. Aikuinen täyttää ja sulkee marakassin. Lapsi koristelee ja kokeilee.
- motor: **Viivat soittimille** — `K:pre-writing-strokes` — `kynaharjoitukset-helppo-musiikki-k236-63` — 4.5.2.7, 4.5.5.3
  - Lapsi piirtää viivan niin kuin soitin soi. Kuunnellaan pätkä musiikkia ja piirretään ilmaan. Mikä sivun viivoista kuulostaa tältä?

- Aamupiiri: Nimet rytmeinä: taputetaan, tömistetään ja napsutetaan jokaisen nimi.
- Oma loru: Rumpu sanoo pum pum pum, / huilu piipittää, / hiljaisuus on kaikkein hienoin, / kun se helähtää.
- Laulu: Lasten toivelaulut kuvakorteista
- Liikunta: Musiikki loppuu, ja kaikki jähmettyvät patsaiksi. Nopea, hidas, kevyt ja raskas tanssi.
- Ulkoilu: Soitetaan pihaa: keppi aitaan, hiekka purkissa, askel sorassa.
- Roolileikki: Teatteri: lipunmyynti, valot, esirippu lakanasta ja yleisön tuolit.
- Kädentaidot: Kepeistä, sukista tai paperipusseista tehdään näytelmän hahmot.
- Tutkiminen: Miten ääni muuttuu, kun purkissa on vettä vähän tai paljon?
- Kirjahetki: Kuvakirja, jonka äänet lapset tekevät itse soittimilla.
- Havainnoi: Haluaako lapsi näyttämölle, valomieheksi vai katsomoon? Kaikki tehtävät ovat tärkeitä.
- Turvallisuus: Soitinten täytteet teipataan kiinni niin, etteivät jyvät tule ulos. Ääni ei saa sattua korviin.

#### 26. Keho ja aistit (maaliskuu) — `fip-keho`, /keho-ja-aistit-varhaiskasvatus

Kevättalvella ulkona on taas uutta haisteltavaa, kuultavaa ja kosketeltavaa.

- literacy: **Mitä nenä tietää?** — `K:read-picture-book` — **sibling** K-629 + K-631 — 4.5.1.12, 4.5.4.15, 4.5.1.11
  - Lapsi kertoo, mitä eri aisteilla huomaa. Joka aukeamalla on yksi aisti ja yksi yllätys. Lapset keksivät sanoja tuoksuille ja tunnuille.
- literacy: **Iso ja pieni, kuuma ja kylmä** — `K:opposites` — `vastakohdat-helppo-k351-2` — 4.5.1.11, 2.7.4.1
  - Lapsi löytää parin, joka on toisen vastakohta. Näytetään vastakohdat ensin keholla. Aikuinen lukee sivun sanat, ja lapsi yhdistää kuvat.
- math: **Montako nenää, montako kättä?** — `K:human-body` — `kehon-osat-k360` — 4.5.4.7, 4.5.5.3
  - Lapsi laskee kehonsa osia. Kosketaan ja lasketaan ääneen. Kehot ovat erilaisia: jokainen laskee omansa, ja aikuinen kirjoittaa luvun.
- science: **Viisi aistia** — `K:five-senses` — `viisi-aistia-helppo-k355-7` — 4.5.4.15, 2.7.1.2
  - Lapsi yhdistää aistin ja sen, mitä sillä huomaa. Kierretään viisi pistettä: haista, maista, kuuntele, katso, kosketa. Sivu kokoaa pisteet lopuksi.
- science: **Illalla ja aamulla** — `K:hygiene-habits` — `hygienia-ja-terveelliset-tavat-helppo-k380-5` — 2.7.3.2, 4.5.5.12, 4.5.5.13
  - Lapsi kertoo, mitä esinettä tarvitaan pesuun, harjaukseen ja nukkumiseen. Leikitään iltatoimet nallen kanssa. Mitä uni antaa keholle? Kotien tavat saavat olla erilaisia.
- motor: **Hypi, hiivi, ryömi!** — `K:act-out-verbs` — **sibling** K-935, copy 7 — 4.5.1.11, 4.5.5.3, 4.5.2.18
  - Lapsi liikkuu sanan mukaan. Lapsi vetää kortin ja näyttää liikkeen, ja muut arvaavat sanan. Kortteja voi yhdistää: hiivi ja hyppää.

- Aamupiiri: Tunnustelupussi kiertää. Mitä käsi tietää ennen silmää?
- Oma loru: Nenä haistaa, korva kuulee, / kieli maistaa marjaa. / Silmä näkee, käsi koskee / pehmoisinta harjaa.
- Laulu: Lauletaan kehon osista ja kosketetaan niitä vuorotellen
- Liikunta: Ryömitään, kontataan, hiivitään ja kieritään. Mikä kehon osa koskee lattiaa?
- Ulkoilu: Aistikävely: pysähdytään viidessä kohdassa ja käytetään joka kohdassa yhtä aistia.
- Roolileikki: Lääkärin vastaanotto ja lepotupa nalleille.
- Kädentaidot: Lapsi makaa paperilla, ja hänen ääriviivansa piirretään, jos lapsi haluaa. Kuva täytetään itse.
- Tutkiminen: Neljä purkkia, joissa on eri tuoksu. Mitkä kaksi ovat samat?
- Kirjahetki: Tietokirja kehosta luukkuineen ja kysymyksineen.
- Havainnoi: Mikä aistimus on lapselle liikaa: ääni, märkä käsi vai kirkas valo? Muokataan ympäristöä.
- Turvallisuus: Haistetaan ja maistetaan vain sitä, mitä aikuinen antaa. Allergiat tarkistetaan, ja silmät saa pitää auki.

#### 27. Tunteet ja turvataidot (maaliskuu) — `fip-tunteet`, /tunteet-ja-turvataidot-varhaiskasvatus

Ryhmä on jo tuttu, joten vaikeistakin asioista on turvallista puhua.

- literacy: **Kun harmittaa** — `K:read-picture-book` — **sibling** K-629 + K-631 — 4.5.1.12, 2.7.3.6, 2.7.3.5
  - Lapsi nimeää kirjan lapsen tunteen. Kirjan lapsi rikkoo tornin ja katuu. Mitä hän tarvitsee, ja miten asian voi hyvittää?
- math: **Ympyrästä tulee kasvot** — `K:turn-a-shape-into-a-picture` — **sibling** K-770, copy 6 and 1 — 4.5.4.11, 4.5.2.10, 2.7.3.6
  - Lapsi lisää muotoon silmät ja suun ja kertoo, miltä kuvasta tuntuu. Tehdään ensin kasvoja lautaselle nauhoista ja papereista. Sivulla ympyrästä syntyy iloinen, surullinen tai jokin aivan muu.
- science: **Miltä sinusta tuntuisi?** — `K:feelings` — `tunnetaidot-helppo-k331-7` — 2.7.3.6, 2.7.2.4
  - Lapsi miettii, miltä jossakin tilanteessa tuntuu. Tilanteet näytellään ensin nukeilla. Kaksi lasta voi tuntea eri tavalla, ja molemmat ovat oikeassa.
- science: **Minun kehoni on minun** — `K:space-bubble` — **sibling** K-710, copy 7 — 2.7.3.7, 4.5.3.1, 4.5.5.16
  - Lapsi tietää, että hän saa sanoa ei kosketukselle ja että toisen ei on ei. Harjoitellaan kysymään: ”Saanko halata?” Vastaus voi olla kyllä, ei tai vilkutus. Uimapuvun alle jäävä alue on lapsen oma.
- science: **Aikuinen, jolle voin kertoa** — `K:trusted-adults` — **sibling** K-707, copy 7 — 4.5.5.16, 2.7.3.1, 4.5.5.13
  - Lapsi nimeää aikuisia, joille voi kertoa mitä vain. Lapsi piirtää yhden tai useamman turvallisen aikuisen. Sanotaan ääneen: salaisuuden, josta tulee paha olo, saa aina kertoa.
- motor: **Hengitän kuin kissa** — `K:calm-down` — **sibling** K-708, copy 7 — 2.7.3.5, 4.5.5.13, 2.7.3.4
  - Lapsi kokeilee tapaa, joka auttaa rauhoittumaan. Kissa venyttelee, haukottelee ja hengittää hitaasti ulos. Lapsi valitsee kuvista oman keinonsa.

- Aamupiiri: Tunnesää: onko sinussa tänään aurinkoa, pilveä vai ukkosta? Kuvan saa näyttää ilman sanoja.
- Oma loru: Suuttumus on iso peto, / itku pieni puro, / ilo hyppii portaita, / pelko tarvitsee suojan.
- Laulu: ”Nuku nuku nurmilintu” (vanha kehtolaulu)
- Liikunta: Vihainen askel, iloinen askel ja surullinen askel. Lopuksi ravistetaan kaikki pois.
- Ulkoilu: Huutomäki: pihan kohta, jossa saa huutaa niin kovaa kuin haluaa.
- Roolileikki: Nukeilla on riita. Lapset toimivat auttajina ja kokeilevat eri ratkaisuja.
- Kädentaidot: Tunteiden värit: maalataan suurella siveltimellä musiikin mukaan.
- Tutkiminen: Missä kohtaa kehoa ilo tuntuu? Entä jännitys? Väritetään kehokuvaan.
- Kirjahetki: Kuvakirja lapsesta, joka suuttuu, rauhoittuu ja saa hyvitettyä.
- Havainnoi: Mikä auttaa juuri tätä lasta rauhoittumaan? Kirjataan se koko tiimin käyttöön.
- Turvallisuus: Jos lapsi kertoo satuttamisesta tai koskettelusta, aikuinen kuuntelee rauhassa, ei kuulustele ja toimii heti yksikön ohjeen mukaan.

#### 28. Avaruus (maaliskuu) — `fip-avaruus`, /avaruus-varhaiskasvatus

Maaliskuussa päivä ja yö ovat lähes yhtä pitkät, ja kuun voi joskus nähdä vielä aamulla.

- literacy: **Kuu seuraa meitä** — `K:read-picture-book` — **sibling** K-629 + K-631 — 4.5.1.12, 2.7.1.3, 4.5.4.18
  - Lapsi ihmettelee ja kysyy. Kirjan lapsi katsoo kuuta auton ikkunasta. Mistä löydämme vastauksen siihen, miksi kuu näyttää seuraavan?
- literacy: **Avaruuden sanoja** — `K:word-picture-match` — `kuvakortit-helppo-avaruus-k324-73` — 2.7.4.1, 4.5.1.11
  - Lapsi oppii muutaman uuden avaruuden sanan. Valitaan neljä korttia kerrallaan. Kortti piilotetaan, ja lapsi antaa siitä vihjeen eleellä.
- math: **Kaukoputki ja tähdet** — `K:colour-by-number` — `varityslaskut-helppo-k393-46-nighttelescope` — 4.5.4.7, 2.7.1.6
  - Lapsi yhdistää numeron ja värin ohjeen mukaan. Sopii viisivuotiaille, jotka pitävät värittämisestä. Tehdään yksi väri päivässä ja katsotaan, miten kuva löytyy.
- science: **Päivä vai yö?** — `K:day-night` — `luonnontieteen-lajittelu-helppo-k208-2` — 4.5.4.13, 4.5.4.5
  - Lapsi lajittelee asioita päivään ja yöhön. Sammutetaan ja sytytetään valo: mitä teet nyt? Joku tekee työtä yöllä, ja siitäkin jutellaan.
- science: **Kuun muotoja** — `K:moon-watch` — **sibling** K-098, copy 7 — 4.5.4.3, 4.5.4.15, 4.5.4.13
  - Lapsi huomaa, että kuun muoto taivaalla näyttää muuttuvan. Piirretään kuu niinä päivinä, joina se näkyy. Kotiväkikin voi katsoa, jos haluaa.
- motor: **Avaruuden kieppejä** — `K:pre-writing-strokes` — `jaljenna-kuvat-helppo-k424-3` — 4.5.2.10, 4.5.5.3
  - Lapsi piirtää kierteitä sisältä ulos. Pyöritään ensin hitaasti kädet levällään. Sitten kynä kiertää samaa rataa.

- Aamupiiri: Lähtölaskenta viidestä nollaan ja lentoon! Mitä ikkunasta näkyy?
- Oma loru: Kuu on ohut kynnen reuna, / kuu on pyöreä. / Joskus kuu on piilossa, / missä nyt on hän?
- Laulu: ”Tuiki tuiki tähtönen”
- Liikunta: Kävellään kuussa hitaasti, leijutaan ja hypitään kraatterista toiseen vanteita pitkin.
- Ulkoilu: Katsotaan aamulla kuuta ja kerrotaan aikuisen kanssa, minkä muotoinen se on.
- Roolileikki: Avaruusalus pahvista, ohjaimia ja nappeja kierrätysmateriaalista.
- Kädentaidot: Tähtitaivas mustalle paperille maalia roiskien.
- Tutkiminen: Pallo ja lamppu: milloin pallon tällä puolella on yö?
- Kirjahetki: Tietokirja, jossa on oikeita kuvia maapallosta avaruudesta katsottuna.
- Havainnoi: Millaisia kysymyksiä lapsi tekee? Kirjataan kysymys, ei vain vastausta.
- Turvallisuus: Aurinkoon ei koskaan katsota suoraan.

#### 29. Pääsiäinen ja kevään odotus (maaliskuu) — `fip-paasiainen`, /paasiainen-varhaiskasvatus

Pääsiäinen on maalis- tai huhtikuussa. Päivä vaihtuu joka vuosi, joten tarkista se kalenterista.

- literacy: **Rairuoho kasvaa** — `K:read-picture-book` — **sibling** K-629 + K-631 — 4.5.1.12, 4.5.4.13, 4.5.4.16
  - Lapsi seuraa kasvua päivä päivältä. Kirjan lapset kylvävät, odottavat ja leikkaavat. Omaa ruohoa verrataan kuviin joka aamu.
- math: **Munien kuviot** — `P:easter-egg-patterns` — **sibling** K-995, copy 6 and 1 — 4.5.4.5, 4.5.2.10
  - Lapsi jatkaa raitojen ja pisteiden kuviota. Kuvioita painetaan ensin sormiväreillä. Sivulla lapsi täydentää rivin ja keksii viimeiseen munaan oman kuvion.
- math: **Mikä on eri kokoinen?** — `K:same-different-visual` — `hahmottaminen-helppo-paasiainen-k044-3` — 4.5.4.5, 4.5.4.9
  - Lapsi huomaa rivistä sen kuvan, joka on eri kokoinen. Järjestetään ensin pehmotiput pienimmästä suurimpaan. Sivulla on narsisseja ja tipuja: lapsi rengastaa eri kokoisen ja kertoo, miksi.
- science: **Mitä rairuoho tarvitsee?** — `K:plant-needs` — `kasvin-osat-k376` — 4.5.4.24, 4.5.4.15
  - Lapsi tietää, että kasvi tarvitsee vettä ja valoa. Käydään katsomassa omat purkit ja kerrotaan, mikä purkki voi parhaiten. Sivulla etsitään purkki, joka saa molemmat.
- science: **Monta tapaa viettää kevään juhlaa** — `K:festivals-of-the-world` — **sibling** K-965, copy 8 — 4.5.3.6, 4.5.3.5, 4.5.3.3
  - Lapsi tietää, että toiset viettävät pääsiäistä ja toiset eivät. Virpominen kerrotaan tapana, johon jotkut osallistuvat. Rinnalle otetaan muita kevään juhlia, joita ryhmän perheet haluavat näyttää.
- motor: **Pyöreä tipu ja muna** — `K:pre-writing-strokes` — `jaljenna-kuvat-helppo-k421-2` — 4.5.2.10, 4.5.5.3
  - Lapsi piirtää ympyrän ja soikion ympäri. Muovaillaan ensin pallo ja soikio. Sitten kynä kiertää kuvaa kuin karuselli.

- Aamupiiri: Koskettakaa rairuohoa: paljonko se on kasvanut eilisestä?
- Oma loru: Vihreä on ruohon tukka, / keltainen on kukka. / Pieni tipu kurkistaa, / päässä untuvasukka.
- Laulu: Laulu tipusta tai keväästä lasten valinnan mukaan
- Liikunta: Tasapainotellaan palloa lusikassa ja kuoriudutaan munasta hitaasti.
- Ulkoilu: Kevään etsintä: mikä on jo vihreää, mikä vielä jäässä?
- Roolileikki: Virpojien ovi, kukkakauppa ja kanala samassa nurkassa.
- Kädentaidot: Oksa koristellaan silkkipaperilla. Virpoja saa olla noita, kissa tai ihan oma itsensä.
- Tutkiminen: Rairuoho kasvaa kolmessa purkissa: valossa, pimeässä ja ilman vettä. Mitä tapahtuu?
- Kirjahetki: Kuvakirja, jossa joku virpoo, joku käy kirkossa ja joku nauttii vapaapäivästä.
- Havainnoi: Mitä lapsi kertoo kodin tavoista omasta aloitteestaan?
- Turvallisuus: Oksat eivät osoita kasvoihin. Munat jäävät pois maistelusta, jos ryhmässä on muna-allergia. Kylvöjä käsitellään aikuisen kanssa ja kädet pestään.

#### 30. Kevät ja muuttolinnut (huhtikuu) — `fip-kevat`, /kevat-ja-muuttolinnut-varhaiskasvatus

Huhtikuussa lintuja palaa joka viikko lisää. Pohjoisessa kevät tulee myöhemmin.

- literacy: **Kurjet palaavat** — `K:read-picture-book` — **sibling** K-629 + K-631 — 4.5.1.12, 4.5.4.17, 4.5.4.15
  - Lapsi kertoo, miksi linnut lähtivät ja palasivat. Luetaan kirja ulkona ja kuunnellaan välillä. Kartalta tai karttapallolta näytetään pitkä matka.
- literacy: **Kevään sanoja** — `K:word-picture-match` — `kuvakortit-helppo-kevat-k324-77` — 4.5.4.16, 4.5.1.11
  - Lapsi nimeää kevään merkkejä. Kortit otetaan mukaan ulos. Mitkä niistä löytyvät pihalta jo tänään?
- math: **Ensimmäinen, toinen, kolmas** — `K:ordinal-position` — `jarjestysluvut-helppo-kevat-k320-40` — 4.5.4.8, 4.5.4.9
  - Lapsi käyttää järjestyslukuja jonossa. Jonotetaan liukumäkeen ja sanotaan, monesko kukin on. Sivu sopii viisivuotiaille.
- science: **Kuka jäi, kuka palasi?** — `P:birds-that-leave` — **sibling** K-158, copy 6 and 1 — 4.5.4.17, 4.5.4.13, 4.5.4.18
  - Lapsi tietää, että osa linnuista muuttaa ja osa jää Suomeen talveksi. Talitiainen ja harakka jäivät, kurki ja pääskynen palaavat. Lapset lentävät salissa etelään ja takaisin.
- science: **Kevätbingo** — `P:forest-bingo` — **sibling** K-998, copy 7 and 2 — 4.5.4.15, 4.5.4.17, 2.7.1.2
  - Lapsi etsii kevään merkkejä eri aisteilla. Lähdetään ulos pareittain. Jos jotakin ei vielä löydy, tullaan viikon päästä uudestaan.
- motor: **Joutsen etsii pesänsä** — `K:mazes` — `labyrinttitehtavat-helppo-k405-12` — 4.5.4.10, 2.7.1.5
  - Lapsi kulkee reitin pesälle. Liu’utaan ensin salissa kuin joutsen. Harhareitiltä käännytään takaisin ilman kiirettä.

- Aamupiiri: Kevätpäiväkirja: kuka huomasi tänään jotain uutta?
- Oma loru: Kiuru laulaa korkealla, / puro juoksee jalan alla, / kenkä kastuu, nenä nauraa, / kevät tuli tänne.
- Laulu: Kevätlaulu, jossa jokainen saa olla vuorollaan lintu
- Liikunta: Kurkiaura: lennetään yhdessä vinossa rivissä ja vaihdetaan johtajaa.
- Ulkoilu: Kuunnellaan lintuja ja etsitään leskenlehti, silmu ja sulanut lätäkkö.
- Roolileikki: Lentokenttä linnuille: lähtevät ja saapuvat lennot.
- Kädentaidot: Pesä muovaillaan savesta ja oljista. Kestääkö se pienen kiven?
- Tutkiminen: Silmuoksa maljakossa: mitä tapahtuu viikossa?
- Kirjahetki: Tietokirja linnusta, joka lentää Afrikasta Suomeen.
- Havainnoi: Mitä lintuja lapsi tunnistaa äänestä tai väristä?
- Turvallisuus: Jäälle ei mennä keväällä enää lainkaan. Pesiin ja poikasiin ei kosketa. Lätäköillä on aikuinen mukana.

#### 31. Luontoa hoitamassa (huhtikuu) — `fip-luonto`, /luontoa-hoitamassa-ja-kierratys

Lumen alta paljastuu, mitä sinne on jäänyt, ja pihat siivotaan keväällä.

- literacy: **Löytö polun varrella** — `K:read-picture-book` — **sibling** K-629 + K-631 — 4.5.1.12, 4.5.4.21, 4.5.4.14
  - Lapsi miettii, mitä roskalle pitäisi tehdä. Kirjan lapset löytävät metsästä vanhan ämpärin. Kuka siitä huolehtii, ja mitä siitä tulee?
- math: **Pullot ja tölkit palautukseen** — `K:recycling` — **sibling** K-141, copy 6 and 1 — 4.5.4.5, 4.5.4.20, 4.5.4.25
  - Lapsi lajittelee pullot ja tölkit ja laskee ne. Leikitään palautusautomaattia pahvilaatikosta. Lasketaan, montako pulloa meni sisään ja mitä kone tekee.
- science: **Mihin tämä kuuluu?** — `K:recycling` — `kierratys-helppo-k357-7` — 4.5.4.20, 4.5.4.21
  - Lapsi vie jätteen oikeaan astiaan. Lajitellaan ensin ryhmän omat puhtaat jätteet. Sivulla on samat astiat kuvina, ja oman kunnan ohje ratkaisee.
- science: **Kuoresta multaa** — `P:peel-to-soil` — **sibling** K-151, copy 6 and 1 — 4.5.4.14, 4.5.4.15, 4.5.4.20
  - Lapsi tietää, että kasvin kuori muuttuu mullaksi. Haudataan kuoria multaan läpinäkyvään purkkiin. Kuva piirretään alussa ja uudestaan viikkojen päästä.
- science: **Korjataan, ei heitetä pois** — `K:repair-not-throw-away` — **sibling** K-976, copy 7 — 4.5.3.14, 4.5.4.20, 4.5.2.16
  - Lapsi keksii, miten rikkinäisen voi korjata. Tuodaan yksi repeytynyt kirja ja yksi leikkiauto ilman pyörää. Lapset ehdottavat, aikuinen auttaa kädestä pitäen.
- motor: **Luontohylly** — `K:pre-writing-strokes` — `jaljenna-kuvat-helppo-k428-4` — 4.5.2.12, 4.5.4.19
  - Lapsi piirtää viivat ja kertoo, mitä hyllyllä on. Ryhmällä voi olla oma luontohylly. Sinne tuodaan vain irtonaista, ja lopuksi kaikki viedään takaisin.

- Aamupiiri: Tyhjä maitopurkki kiertää. Mitä siitä voisi vielä tulla?
- Oma loru: Paperi tänne, / purkki tuonne, / banaaninkuori / multaan nukkuu.
- Laulu: Ryhmän oma siivouslaulu, jonka aikana huone järjestyy
- Liikunta: Lajitteluleikki: juostaan, hypitään tai kieritään oikean värin luo.
- Ulkoilu: Pihatalkoot käsineillä. Lapset keräävät paperia ja muovia, aikuinen kaiken muun.
- Roolileikki: Korjaamo: teippiä, lankaa, työkaluja ja asiakkaita.
- Kädentaidot: Kierrätyspajassa syntyy uutta vanhasta. Suunnitelma piirretään ensin.
- Tutkiminen: Mitä tapahtuu mullassa omenankuorelle ja muoville kuukaudessa?
- Kirjahetki: Kuvakirja tavarasta, joka saa uuden kodin.
- Havainnoi: Muistuttaako lapsi muita valon sammuttamisesta tai hanan sulkemisesta?
- Turvallisuus: Lasiin, neuloihin, tupakantumppeihin ja akkuihin ei kosketa: pysähdyn ja kutsun aikuisen. Kädet pestään.

#### 32. Siemenestä taimeksi (huhtikuu) — `fip-siemen`, /siemenesta-taimeksi-varhaiskasvatus

Huhtikuussa kylvetään sisällä, ja taimet ehtivät kasvaa ennen kesää.

- literacy: **Pieni siemen** — `K:read-picture-book` — **sibling** K-629 + K-631 — 4.5.1.12, 4.5.4.13, 4.5.4.24
  - Lapsi kertoo, mitä siemenestä tuli. Pysähdytään ennen jokaista kääntöä: mitä luulet, että tapahtuu?
- literacy: **Omena syödään: ensin, sitten, lopuksi** — `K:story-sequencing` — `kuvasarjat-helppo-k381-11` — 4.5.1.7, 4.5.4.13
  - Lapsi laittaa kolme kuvaa järjestykseen. Syödään välipalalla omena, ja aikuinen näyttää siemenkodan. Sitten järjestetään kuvat ja kerrotaan tarina.
- math: **Kumpaan ruukkuun mahtuu enemmän multaa?** — `K:which-holds-more` — **sibling** K-885, copy 7 and 2 — 4.5.4.9, 4.5.4.6
  - Lapsi vertaa ruukkujen vetoisuutta mukilla mitaten. Arvataan, täytetään ja lasketaan mukilliset. Korkea ruukku ei aina voita, ja se yllättää.
- science: **Mitä taimi tarvitsee?** — `K:plant-needs` — `kasvin-osat-k376-2` — 4.5.4.24, 4.5.4.15
  - Lapsi valitsee taimelle veden ja valon. Verrataan ikkunan taimea ja kaapissa ollutta taimea. Lapsi kertoo parilleen, miksi valitsi ruukun.
- science: **Minun siemenpäiväkirjani** — `K:seed-journal` — **sibling** K-702, copy 7 — 4.5.4.24, 4.5.4.4, 2.7.1.7
  - Lapsi piirtää, miltä taimi näyttää eri päivinä. Piirretään kerran viikossa. Neljän viikon päästä katsotaan kuvia peräkkäin: mitä opin huomaamaan?
- motor: **Kukkaruukku ikkunalla** — `K:pre-writing-strokes` — `jaljenna-kuvat-helppo-k425-4` — 4.5.2.11, 4.5.5.3
  - Lapsi piirtää varren, lehdet ja ruukun viivoja pitkin. Katsotaan ensin oikeaa kasvia läheltä. Lapsi saa lisätä kuvaan oman kukkansa.

- Aamupiiri: Aikuisen kämmenellä on pieni siemen. Mitä siellä sisällä on?
- Oma loru: Pieni siemen mullassa / nukkuu, nukkuu vaan. / Vesi herättää sen siitä, / varsi nousee päivään.
- Laulu: Laulu, jossa siemenestä kasvetaan kyykystä varpaille
- Liikunta: Kasvujumppa: kippurassa maassa, juuret, varsi, lehdet ja huojunta tuulessa.
- Ulkoilu: Käännetään multaa istutuslaatikossa ja etsitään matoja.
- Roolileikki: Puutarhamyymälä: ruukut, kastelukannu, kassa.
- Kädentaidot: Omat ruukut maalataan tai koristellaan nimellä ja kuvalla.
- Tutkiminen: Herne kostealla paperilla aikuisen hoitamassa läpinäkyvässä pussissa: mistä juuri lähtee?
- Kirjahetki: Tietokirja, jossa näkyy myös se, mitä mullan alla tapahtuu.
- Havainnoi: Jaksaako lapsi odottaa? Merkitään päivät yhdessä kalenteriin.
- Turvallisuus: Siemenet, herneet ja pavut ovat vain aikuisen kädessä ja luvalla, koska ne sopivat nenään ja henkeen. Raakoja papuja ei maistella. Kädet pestään.

#### 33. Vappu (huhtikuu) — `fip-vappu`, /vappu-varhaiskasvatus

Vappua vietetään 1. toukokuuta.

- literacy: **Vappukulkue** — `K:read-picture-book` — **sibling** K-629 + K-631 — 4.5.1.12, 4.5.1.8, 4.5.2.1
  - Lapsi nauraa hassulle ja keksii lisää. Kirjassa kulkue kasvaa sivu sivulta. Lapset ehdottavat, kuka tulee seuraavaksi.
- literacy: **Miten hassu loru päättyy?** — `K:finish-the-rhyme` — **sibling** K-187, copy 8 — 4.5.1.11, 4.5.1.10, 4.5.1.15
  - Lapsi keksii tai löytää sanan, joka rimmaa. Aikuinen jättää viimeisen sanan pois. Kaikki sanat käyvät ensin, ja sitten etsitään kuvista se, joka soi samalla tavalla.
- math: **Naamion toinen puoli** — `P:carnival-mask-mirror` — **sibling** K-992, copy 6 and 1 — 4.5.4.10, 4.5.4.5, 4.5.2.11
  - Lapsi täydentää kuvan niin, että puolet ovat samanlaiset. Taitetaan maalattu paperi kahtia ja katsotaan, mitä syntyy. Sivulla lapsi piirtää naamion toisen puolen.
- science: **Uunimunkit vaihe vaiheelta** — `P:baking-steps` — **sibling** K-987, copy 8 and 3 — 4.5.5.9, 4.5.1.3, 4.5.5.11
  - Lapsi kertoo, mitä tehdään ensin ja mitä sitten. Lapset sekoittavat ja muotoilevat, aikuinen hoitaa uunin. Jäähtyneet munkit syödään yhdessä istuen.
- science: **Kuka tekee mitäkin työtä?** — `K:community-helpers` — `luonnontieteen-yhdistaminen-helppo-k213-3` — 4.5.3.8, 4.5.4.29
  - Lapsi yhdistää työn ja työvälineen. Vappu on myös työn juhla. Haastatellaan päiväkodin keittäjää tai siistijää: mitä työssäsi tarvitset?
- motor: **Juhlahatut** — `K:pre-writing-strokes` — `jaljenna-kuvat-k423-8` — 4.5.2.10, 4.5.5.3
  - Lapsi piirtää kolmion muotoisia hattuja. Jokainen hattu saa oman kuvion. Sivu sopii neljä- ja viisivuotiaille.

- Aamupiiri: Hassu asia joukossa: aikuisella on sukka kädessä. Kuka huomaa?
- Oma loru: Hassu hattu, hassu nenä, / serpentiini lentää, / jos ei naurata jo nyt, / kohta kovempaa.
- Laulu: ”Sinisiä punasia ruusunkukkia” polkan tahdissa
- Liikunta: Sirkustemppuja: tasapainoillaan köydellä lattialla, pyöritetään vannetta ja kumarretaan.
- Ulkoilu: Vappukulkue pihan ympäri omilla soittimilla ja viireillä.
- Roolileikki: Sirkus tai vapputori, jossa kaikki saavat olla mitä haluavat.
- Kädentaidot: Silmikko pahvista tikun nenään: naamiota pidetään kädessä eikä sidota päähän.
- Tutkiminen: Miten serpentiini saadaan pyörimään? Kokeillaan paperisuikaleita.
- Kirjahetki: Hassutteleva runo- tai kuvakirja, jossa sanat menevät sekaisin.
- Havainnoi: Onko naamio lapsesta hauska vai pelottava? Lapsi valitsee itse.
- Turvallisuus: Ilmapallot puhaltaa ja kerää aikuinen, ja rikkoutunut pallo viedään heti pois. Munkit paistetaan uunissa eikä kuumassa rasvassa.

#### 34. Äitienpäivä ja kevään kukat (toukokuu) — `fip-kukat`, /aitienpaiva-ja-kevaan-kukat

Äitienpäivä on toukokuun toisena sunnuntaina, ja ensimmäiset kukat kukkivat.

- literacy: **Kukkia jollekulle** — `K:read-picture-book` — **sibling** K-629 + K-631 — 4.5.1.12, 4.5.3.12, 2.7.2.2
  - Lapsi miettii, kenelle itse antaisi kukan. Kirjan lapsi kiertää rapun ja jakaa kukkia. Kuka ilahtui, ja mistä sen näki?
- literacy: **Kiitos sinulle** — `K:class-thank-you-note` — **sibling** K-880, copy 8 — 4.5.1.16, 2.7.2.2, 4.5.1.14
  - Lapsi tekee kiitoksen kuvin, viivoin ja leikkikirjoituksin. Lapsi kertoo, mistä kiittää, ja aikuinen kirjoittaa sen. Vastaanottaja voi olla äiti, isä, mummi, hoitaja tai kaveri.
- math: **Kukkaseppeleen kuvio** — `P:flower-wreath-pattern` — **sibling** K-147, copy 6 and 1 — 4.5.4.5, 4.5.4.4
  - Lapsi jatkaa värien vuorottelua. Seppele ladotaan ensin lattialle paperikukista. Kun kuvio toimii ympyrässä, se piirretään sivulle.
- science: **Istutetaan yhdessä** — `K:kita-garden` — **sibling** K-972, copy 7 — 4.5.4.14, 2.7.6.1, 4.5.2.15
  - Lapsi istuttaa taimen ja sopii, kuka kastelee. Taimet siirretään laatikkoon tai isoon ruukkuun. Kasteluvuorot merkitään kuvilla.
- motor: **Perhosen polku kukalle** — `K:pre-writing-strokes` — `kynaharjoitukset-helppo-kukat-k236-45` — 4.5.5.3, 4.5.4.16
  - Lapsi piirtää viivan kukalle asti. Lennetään ensin perhosena. Suora lento, mutkalento ja hyppivä lento näkyvät viivoissa.

- Aamupiiri: Kuka on tehnyt sinulle jotain hyvää? Sanotaan kiitos ääneen tai näytetään se.
- Oma loru: Valkoinen ja sininen / metsän matto on. / Katson, haistan, jätän siihen, / siinä kaunis on.
- Laulu: Ryhmän oma kiitoslaulu
- Liikunta: Kukka avautuu aamulla ja sulkeutuu illalla: liikutaan hyvin hitaasti.
- Ulkoilu: Kukkaretki: katsotaan läheltä suurennuslasilla. Voikukkia saa poimia, tuntemattomat jäävät paikoilleen.
- Roolileikki: Kukkakauppa ja kahvila tärkeälle vieraalle.
- Kädentaidot: Kukkakimppu kierrätyspaperista ihmiselle, jonka lapsi valitsee.
- Tutkiminen: Valkoinen kukka värjättyyn veteen: minne väri kulkee?
- Kirjahetki: Kuvakirja kiitoksesta, joka kulkee ihmiseltä toiselle.
- Havainnoi: Ketkä ovat tämän lapsen tärkeät ihmiset juuri nyt?
- Turvallisuus: Kukkia ei laiteta suuhun. Esimerkiksi kielo on myrkyllinen. Myrkytystietokeskus 0800 147 111 vastaa ympäri vuorokauden.

#### 35. Kulkuneuvot ja liikenne (toukokuu) — `fip-liikenne`, /kulkuneuvot-ja-liikenne-varhaiskasvatus

Pyörät otetaan esiin, ja retkille lähdetään taas pidemmälle.

- literacy: **Bussi tulee** — `K:read-picture-book` — **sibling** K-629 + K-631 — 4.5.1.12, 4.5.3.11, 2.7.3.3
  - Lapsi kertoo, mitä matkan aikana tapahtui. Kirjassa bussiin nousee monenlaisia matkustajia. Lapset arvaavat, minne kukin on menossa.
- literacy: **Kulkuneuvojen nimiä** — `K:word-picture-match` — `kuvakortit-helppo-ajoneuvot-k324-91` — 4.5.1.11, 2.7.4.1
  - Lapsi nimeää kulkuneuvoja ja matkii niiden ääniä. Lapsi vetää kortin ja tekee äänen, ja muut arvaavat. Hiljainen kulkuneuvo on kaikkein vaikein.
- math: **Kumpi on painavampi?** — `K:heavy-light` — `mittaaminen-helppo-ajoneuvot-k038` — 4.5.4.9, 4.5.4.5
  - Lapsi vertaa kahta kulkuneuvoa. Työnnetään ensin tyhjää ja täyttä kärryä. Sivulla mietitään, kumpi painaa oikeassa elämässä enemmän.
- science: **Maalla, vedessä vai ilmassa?** — `K:transport-flying` — `luonnontieteen-lajittelu-helppo-k210-2` — 4.5.4.5, 4.5.4.23
  - Lapsi lajittelee kulkuneuvot kulkupaikan mukaan. Sininen, vihreä ja valkoinen kangas ovat vesi, maa ja ilma. Lelut viedään paikoilleen ennen sivua.
- science: **Punainen vai vihreä?** — `K:road-safety` — `liikenneturvallisuus-helppo-k369-7` — 4.5.5.15, 4.5.5.14
  - Lapsi tietää, milloin seisotaan ja milloin saa lähteä aikuisen kanssa. Harjoitellaan leikkivaloilla salissa ja sitten oikealla suojatiellä käsi kädessä.
- science: **Mikä valo palaa?** — `K:road-safety` — `liikenneturvallisuus-k373-2` — 4.5.5.15, 4.5.4.25
  - Lapsi värittää sen lampun, jolla on säteet. Katsotaan oikeita liikennevaloja pidempään: mitä tapahtuu, ennen kuin valo vaihtuu? Sivu sopii neljä- ja viisivuotiaille.
- motor: **Liikennerata pihalla** — `P:movement-course` — **sibling** K-152, copy 8 and 3 — 4.5.5.3, 4.5.5.15, 4.5.4.9
  - Lapsi pysähtyy, kiertää ja väistää. Rata piirretään katuliiduilla: suojatie, ympyrä ja parkkipaikka. Lapset suunnittelevat merkit itse.

- Aamupiiri: Millä tulit tänään? Tehdään kuvista jonot: kävellen, pyörällä, bussilla, autolla.
- Oma loru: Pysähdy ja katso, / kuuntele ja odota. / Käsi käteen, yhdessä / yli mennä voidaan.
- Laulu: Bussilaulu, johon lapset keksivät matkustajat
- Liikunta: Punainen, keltainen, vihreä: seis, valmiina, liikkeelle.
- Ulkoilu: Kävelyretki huomioliivit päällä. Pysähdytään jokaisella suojatiellä.
- Roolileikki: Bussi tuoleista: kuljettaja, matkustajat, vaunupaikka ja pyörätuolipaikka.
- Kädentaidot: Kaupunkimatto isolle kankaalle: teitä, taloja ja suojateitä.
- Tutkiminen: Mikä vierii pisimmälle rampilta? Mikä tekee pyörästä hyvän?
- Kirjahetki: Kuvakirja bussimatkasta läpi kaupungin ja maaseudun.
- Havainnoi: Pysähtyykö lapsi itse reunakivelle? Kehutaan pysähtymistä.
- Turvallisuus: Tie ylitetään aina aikuisen kanssa. Vihreä valo ei yksin riitä: katsotaan, että autot ovat pysähtyneet. Kypärä kuuluu aina pyörään ja potkulautaan.

#### 36. Eläimet kotona ja maatilalla (toukokuu) — `fip-elaimet`, /elaimet-kotona-ja-maatilalla

Toukokuussa vasikat ja karitsat näkyvät laitumella.

- literacy: **Kuka huutaa määää?** — `K:read-picture-book` — **sibling** K-629 + K-631 — 4.5.1.12, 4.5.1.5, 4.5.4.17
  - Lapsi matkii ääniä ja muuttaa niiden sävyä. Sama ”mää” voi olla iloinen, nälkäinen tai peloissaan. Kokeillaan kaikki kolme.
- literacy: **Lemmikkien nimiä** — `K:word-picture-match` — `kuvakortit-helppo-lemmikit-k324-67` — 4.5.1.11, 4.5.4.17
  - Lapsi nimeää tuttuja lemmikkejä. Kaikilla ei ole lemmikkiä. Lapsi saa kertoa keksitystä lemmikistä, ja sekin saa nimen.
- math: **Pisteestä pisteeseen: kana** — `K:dot-to-dot-sequence` — `pisteesta-pisteeseen-helppo-k294-6` — 4.5.4.8, 4.5.4.7
  - Lapsi seuraa lukuja yhdestä kymmeneen aikuisen tukemana. Lasketaan ensin kananmunat kennoon. Sivu sopii viisivuotiaille, ja aikuinen sanoo luvut mukana.
- science: **Kenen poikanen?** — `K:animal-babies` — `luonnontieteen-yhdistaminen-helppo-k205-2` — 4.5.4.17, 4.5.3.7
  - Lapsi yhdistää poikasen ja aikuisen eläimen. Mikä on lampaan poikanen nimeltään? Perhosella poikanen näyttää aivan toiselta, ja sitä saa ihmetellä.
- science: **Eläin tarvitsee hoitoa** — `K:caring-for-animals` — **sibling** K-971, copy 7 — 4.5.4.19, 4.5.4.21, 4.5.3.1
  - Lapsi tietää, että eläin tarvitsee ruokaa, vettä, lepoa ja ystävällisyyttä. Hoidetaan pehmoeläimiä koko viikko vuorolistan mukaan. Mitä tapahtuu, jos hoitaja unohtaa?
- motor: **Karitsa löytää heinät** — `K:mazes` — `labyrinttitehtavat-helppo-k405-2` — 4.5.4.10, 2.7.1.6
  - Lapsi löytää karitsan reitin. Kontataan ensin pöytien ali heinien luo. Sivulla sormi, sitten kynä.
- motor: **Poikanen löytää emon luo** — `K:mazes` — `labyrinttitehtavat-helppo-k408-2` — 4.5.4.10, 2.7.1.5
  - Lapsi etsii reitin poikaselta emolle. Yksi reitti kerrallaan. Kun poikanen pääsee perille, tehdään sen iloinen ääni.

- Aamupiiri: Millä eläimellä haluaisit herätä tänään? Kerrotaan liikkeellä ja äänellä.
- Oma loru: Lehmä sanoo ammuu, / lammas vastaa mää, / kukko herää aikaisin / ja kaikki herättää.
- Laulu: ”Porsaita äidin oomme kaikki” (vanha lastenlaulu)
- Liikunta: Maatilan aamu: lapioidaan, kannetaan ämpäreitä ja kiivetään aidan yli.
- Ulkoilu: Retki kotieläintilalle tai kotieläinpihaan, jos se on mahdollista. Muuten tavataan naapurin koira luvalla.
- Roolileikki: Eläinlääkäri, talli ja lemmikkihoitola pehmoleluille.
- Kädentaidot: Lammas villasta ja pahvista, tai aidattu maatila laatikkoon.
- Tutkiminen: Mitä eläimestä saadaan? Tunnustellaan villaa ja katsotaan maidon matkaa.
- Kirjahetki: Kuvakirja tilan päivästä aikaisesta aamusta iltaan.
- Havainnoi: Kuka pelkää eläimiä, kenellä on allergia? Kukaan ei joudu lähelle.
- Turvallisuus: Eläimeen kosketaan vain, kun omistaja ja aikuinen antavat luvan, eikä syövää eläintä häiritä. Kädet pestään eläinten jälkeen aina ennen evästä.

#### 37. Ötökät ja perhoset (toukokuu) — `fip-otokat`, /otokat-ja-perhoset-varhaiskasvatus

Toukokuun lämpö herättää muurahaiset, leppäkertut ja kimalaiset.

- literacy: **Leppäkerttu kämmenellä** — `K:read-picture-book` — **sibling** K-629 + K-631 — 4.5.1.12, 4.5.4.19, 4.5.4.16
  - Lapsi kertoo, miten pientä eläintä kohdellaan. Kirjan lapsi odottaa, että leppäkerttu tulee itse. Lopussa se lentää pois, ja niin saa tapahtua.
- literacy: **Ötököiden nimiä** — `K:word-picture-match` — `kuvakortit-helppo-hyonteiset-ja-otokat-k324-58` — 4.5.1.11, 4.5.4.17
  - Lapsi nimeää pieniä eläimiä. Kortit otetaan mukaan pihalle. Mikä nähtiin, mikä kuultiin, mikä jäi piiloon?
- math: **Ötökän varjo** — `K:shadow-closure` — `kuvaparit-helppo-hyonteiset-ja-otokat-k057-2` — 4.5.4.10, 2.7.1.6
  - Lapsi tunnistaa ötökän ääriviivasta. Tehdään sormista perhosen ja hämähäkin varjo auringossa. Sivulla yhdistetään kuva ja varjo.
- science: **Toukasta nokkosperhoseksi** — `P:caterpillar-to-butterfly` — **sibling** K-996, copy 6 and 1 — 4.5.4.13, 4.5.4.15, 4.5.3.7
  - Lapsi laittaa perhosen kasvun vaiheet järjestykseen. Muna, toukka, kotelo ja perhonen leikitään peitossa. Nokkosta katsotaan mutta ei kosketa.
- science: **Kuka asuu kiven alla?** — `K:garden-minibeasts` — **sibling** K-973, copy 7 — 4.5.4.17, 4.5.4.18, 4.5.4.19
  - Lapsi löytää pieniä eläimiä ja etsii niistä tietoa. Kivi nostetaan ja lasketaan varovasti takaisin. Löydetty eläin etsitään aikuisen kanssa kirjasta tai lajisovelluksesta.
- motor: **Leppäkerttu lentää kukalle** — `K:mazes` — `labyrinttitehtavat-helppo-k406-3` — 4.5.4.10, 2.7.1.6
  - Lapsi seuraa helppoa reittiä. Ensin lentää sormi. Pienimmille sivun voi tulostaa isona ja kulkea leluautolla.

- Aamupiiri: Mitä kuulet, kun kimalainen lentää ohi? Kaikki surisevat hiljaa ja sitten kovaa.
- Oma loru: Leppäkerttu, punaselkä, / pilkut kyljessänsä. / Lasken yksi, lasken kaksi, / jo se avaa siipensä.
- Laulu: ”Hämä-hämä-häkki” uusilla ötököillä
- Liikunta: Kiivetään, kierretään ja vedetään: muurahaiset kantavat yhdessä isoa tyynyä.
- Ulkoilu: Suurennuslasiretki: kiven alle, kannon viereen ja kukan sisään.
- Roolileikki: Muurahaisten keko: käytäviä tuoleista ja kankaista, ja jokaisella on tehtävä.
- Kädentaidot: Perhonen taitetusta maalauksesta. Molemmat siivet syntyvät yhdellä painalluksella.
- Tutkiminen: Montako jalkaa? Hyönteisellä on kuusi, hämähäkillä kahdeksan.
- Kirjahetki: Tietokirja ötököistä suurin valokuvin.
- Havainnoi: Miten lapsi koskee pieneen eläimeen? Näytetään, miten avoin kämmen odottaa.
- Turvallisuus: Ampiaisia ja kimalaisia katsotaan etäältä. Pistoallergiat ja lääkkeet ovat aikuisen tiedossa. Ulkoilun jälkeen etsitään punkit.

#### 38. Vesi ja järvi (kesäkuu) — `fip-vesi`, /vesi-ja-jarvi-varhaiskasvatus

Kesäkuussa vedellä leikitään joka päivä, ja rantaretkien aika alkaa.

- literacy: **Järven rannalla** — `K:read-picture-book` — **sibling** K-629 + K-631 — 4.5.1.12, 4.5.4.1, 4.5.4.15
  - Lapsi kertoo, mitä rannalla näkee ja kuulee. Kirja päättyy eväisiin pyyhkeellä. Etsitään joka aukeamalta se aikuinen, joka katsoo lapsia.
- math: **Vesileikki: kumpaan mahtuu enemmän?** — `K:which-holds-more` — **sibling** K-885, copy 8 and 3 — 4.5.4.9, 4.5.4.24
  - Lapsi vertaa astioita kaatamalla vettä. Kaadetaan täydestä tyhjään. Meneekö yli vai jääkö tilaa? Leikki sopii parhaiten pihalle.
- science: **Turvassa rannalla** — `P:safe-at-the-water` — **sibling** K-159, copy 6 and 1 — 4.5.5.14, 4.5.5.16, 2.7.3.3
  - Lapsi tietää, että veteen mennään vain aikuisen kanssa. Näytellään hiekkalaatikolla: pysähdyn, etsin aikuisen, odotan, menemme yhdessä. Uimataito ei korvaa aikuista.
- science: **Kelluuko vai uppoaako?** — `K:sink-float` — `kelluminen-ja-uppoaminen-k384` — 4.5.4.22, 4.5.4.24, 4.5.1.7
  - Lapsi arvaa, kokeilee ja kertoo tuloksen. Aikuinen on saavin vieressä koko ajan. Kokeillaan kiveä, lehteä, lusikkaa ja keppiä ennen kuin piirretään tulos sivulle.
- motor: **Purjevene löytää saaren** — `K:mazes` — `labyrinttitehtavat-helppo-k407-3` — 4.5.4.10, 2.7.1.6
  - Lapsi löytää veneelle reitin. Puhalletaan ensin pahvivenettä saavissa. Sitten vene kulkee paperilla.
- motor: **Järven kalat: jäljennä ja laske** — `K:pre-writing-strokes` — `jaljenna-kuvat-helppo-k427-3` — 4.5.4.7, 4.5.5.3
  - Lapsi piirtää kalat ja laskee ne. Uidaan parvena samaan suuntaan. Jokainen kala saa sivulla oman värinsä.

- Aamupiiri: Vesiämpäri keskellä piiriä. Mitä vesi voi tehdä: tippua, virrata, olla hiljaa?
- Oma loru: Lirun, larun, loiskis vaan, / vesi kulkee kannustaan. / Kala katsoo pinnan alta: / kuka siellä nauraa?
- Laulu: ”Ukko Nooa” hassuin säkein
- Liikunta: Uidaan kuin sammakko, kelluen kuin lehti ja tanssien kuin kaisla.
- Ulkoilu: Vesirata pihalle kouruista, purkeista ja ämpäreistä.
- Roolileikki: Satama ja kalastajat: magneettiongen koukkuna on iso magneetti, joka ei mahdu suuhun.
- Kädentaidot: Maalataan pelkällä vedellä asfalttiin ja katsotaan, minne kuva katoaa.
- Tutkiminen: Miksi lätäkkö kutistui? Piirretään reuna liidulla aamulla ja iltapäivällä.
- Kirjahetki: Kuvakirja järvestä pinnan alta katsottuna.
- Havainnoi: Tuntuuko vesi lapsesta hauskalta vai jännittävältä? Edetään lapsen tahtiin.
- Turvallisuus: Yksi aikuinen vain katsoo vettä, ja lapset ovat käden mitan päässä. Laiturilla on pelastusliivit. Vesiastiat tyhjennetään heti leikin jälkeen.

#### 39. Kesä ja juhannus (kesäkuu) — `fip-juhannus`, /kesa-ja-juhannus-varhaiskasvatus

Juhannuspäivä on lauantai 20.–26. kesäkuuta, ja silloin liputetaan.

- literacy: **Valoisa yö** — `K:read-picture-book` — **sibling** K-629 + K-631 — 4.5.1.12, 4.5.4.13, 2.7.2.6
  - Lapsi kertoo, miltä kesäyö näyttää. Kirjan lapsi herää yöllä, ja ulkona on yhä valoisaa. Miten sinä nukahdat kesällä?
- literacy: **Kesän sanoja** — `K:word-picture-match` — `kuvakortit-helppo-kesa-k324-78` — 4.5.4.16, 4.5.1.11
  - Lapsi nimeää kesän asioita ja kertoo, mitä tekisi niillä. Kortit piilotetaan pihalle. Kun kortti löytyy, siitä kerrotaan yksi asia.
- math: **Juhannusseppele** — `P:flower-wreath-pattern` — **sibling** K-147, copy 7 and 2 — 4.5.4.5, 2.7.2.6
  - Lapsi jatkaa kolmen kukan kuviota. Tehdään ensin oikea seppele tai sen malli lattialle. Sivulla on kesän kukkia, jotka lapset tuntevat.
- science: **Kokko ja turvallinen matka** — `P:bonfire-distance` — **sibling** K-146, copy 6 and 1 — 4.5.5.14, 4.5.5.16, 2.7.3.3
  - Lapsi tietää, että tulesta pysytään kaukana aikuisen vieressä. Köysi maassa näyttää rajan. Leikitään kokolla, jonka liekit ovat kangasta. Kuka saa sytyttää? Vain aikuinen.
- science: **Kesäbingo** — `P:forest-bingo` — **sibling** K-998, copy 8 and 3 — 4.5.4.15, 4.5.4.17, 4.5.4.20
  - Lapsi etsii kesän merkkejä ja jättää paikan siistiksi. Bingossa on myös tehtävä: tuo oma roska takaisin. Tuntematonta marjaa ei syödä.
- motor: **Eväsretki viltillä** — `K:pre-writing-strokes` — `jaljenna-kuvat-k425` — 4.5.2.11, 4.5.5.3
  - Lapsi piirtää kuvan viivat ja värittää. Sivu sopii neljä- ja viisivuotiaille. Pienemmät värittävät eväistä yhden.

- Aamupiiri: Nukuitko, vaikka oli valoisaa? Mistä tietää, että on yö?
- Oma loru: Koivu ovella, / lippu tangossa, / aurinko ei malttaisi / mennä nukkumaan.
- Laulu: ”Kalliolle kukkulalle” (vanha kansanlaulu)
- Liikunta: Juhannustanssit nurmikolla ja säkkijuoksu ilman voittajaa.
- Ulkoilu: Eväsretki ja pihan vanhat leikit. Juodaan usein ja etsitään varjoa.
- Roolileikki: Kesämökki: sauna, laituri ja soutuvene laatikoista.
- Kädentaidot: Seppele niistä kukista, joita saa poimia. Se ripustetaan oveen.
- Tutkiminen: Missä varjo on aamulla, missä iltapäivällä? Piirretään oma varjo asfalttiin.
- Kirjahetki: Kuvakirja kesäyöstä, jolloin mikään ei malta nukkua.
- Havainnoi: Mitä lapsi muistaa vuodesta? Katsotaan kasvun kansiota yhdessä.
- Turvallisuus: Kokolla on aina aikuinen, ja metsäpalovaroituksen aikana avotulta ei sytytetä. Aurinkorasvaa, hattu ja vettä. Punkit etsitään ulkoilun jälkeen.

#### 40. Kesäpäivystys (heinäkuu) — `fip-kesa`, /kesapaivystys-varhaiskasvatus

Heinäkuussa moni päiväkoti on kiinni, ja päivystyksessä lapset ja aikuiset voivat olla toisilleen uusia.

- literacy: **Uusi kaveri päivystyksessä** — `K:read-picture-book` — **sibling** K-629 + K-631 — 4.5.1.12, 2.7.2.1, 2.7.2.4
  - Lapsi miettii, mikä auttaa uudessa paikassa. Kirjan lapsi tuo mukanaan yhden oman lelun. Mitä sinä ottaisit mukaan?
- literacy: **Uusi ryhmä, uudet nimet** — `K:greet-ask-and-tell` — **sibling** K-922, copy 8 — 4.5.1.2, 4.5.1.4, 2.7.2.3
  - Lapsi kysyy toisen nimeä ja kertoo omansa. Lapset kiertävät pareittain ja kysyvät yhden asian: mikä on lempileikkisi? Aikuinen auttaa alkuun.
- math: **Mitä eväskorista puuttuu?** — `K:what-is-missing` — **sibling** K-768, copy 7 and 2 — 2.7.1.6, 4.5.4.6
  - Lapsi muistaa korin tavarat ja huomaa, mikä otettiin pois. Pakataan oikea eväskori yhdessä. Yksi asia siirtyy selän taakse. Mikä se oli?
- science: **Aistiretki uudella pihalla** — `K:five-senses` — `viisi-aistia-helppo-k355-8` — 4.5.4.15, 2.7.1.2, 4.5.4.1
  - Lapsi kertoo, mitä hän haistaa, kuulee ja tuntee. Kuljetaan piha läpi paljain varpain, jos maa on turvallinen. Sivu täytetään varjossa retken jälkeen.
- motor: **Keksitään uusi pihaleikki** — `K:invent-a-game` — **sibling** K-100, copy 7 — 4.5.5.4, 2.7.6.2, 2.7.1.1
  - Lapsi keksii leikkiin yhden säännön. Välineitä on kolme: naru, pallo ja ämpäri. Lapset sopivat, mitä niillä tehdään, ja kokeilevat.
- motor: **Terveisiä jäätelöpäivältä** — `K:pre-writing-strokes` — `jaljenna-kuvat-helppo-k431-2` — 4.5.1.16, 4.5.2.11
  - Lapsi piirtää kortin kuvan ja lähettää terveiset. Kortti lähtee omaan päiväkotiin tai jää muistoksi. Lapsi sanelee, mitä siihen kirjoitetaan.

- Aamupiiri: Uudet nimet: pallo vierii, ja mukana on yksi tuttu asia omasta päiväkodista.
- Oma loru: Uusi piha, uusi puu, / uusi kaveri. / Mikä täällä onkin tuttu? / Aurinko ja minä.
- Laulu: Jokainen saa opettaa muille yhden laulun omasta ryhmästään
- Liikunta: Leikkejä, joihin voi tulla mukaan kesken kaiken: hippa, peili ja hernepussin heitto.
- Ulkoilu: Ollaan ulkona mahdollisimman paljon, ja ruokakin voidaan syödä pihalla.
- Roolileikki: Isot rakennusleikit hiekalla ja vedellä. Leikki jatkuu seuraavana päivänä.
- Kädentaidot: Yhteinen kesäkuva, johon jokainen lisää jotain sinä päivänä, jona on paikalla.
- Tutkiminen: Mitä uudella pihalla on, mitä omalla ei ole?
- Kirjahetki: Lyhyitä kirjoja, joista ehtii lukea kokonaisen yhdellä istumalla.
- Havainnoi: Miten lapsi etsii turvaa uudessa paikassa? Yksi aikuinen on lapsen oma aikuinen.
- Turvallisuus: Allergiat, lääkkeet, hakijat ja unitavat kysytään etukäteen omasta päiväkodista. Lapset lasketaan usein. Helteellä ollaan varjossa ja juodaan.

## 4. Work list for the page builder of band P (`fi-p-pages`)

Existing K numbers without a Finnish page; 3 levels × 5 copies. Copy numbers of a theme: core copy n and easy copy n+5, in the order of the themes. "Also wanted by" = the same type stands in an esiopetus list: ONE batch makes the type, with the contents of both.

| Type | Point | Themes (core copy) | Also wanted by | What must be Finnish |
|---|---|---|---|---|
| K-141 pant-or-not | `K:recycling` | Luontoa hoitamassa (1) | – | Pantillinen tölkki, muovipullo ja lasipullo, palautusautomaatti. Ei panttisummia lapsen sivulle (yhden ja kahden sentin kolikoita ei käytetä). Lasin käsittelee aikuinen. |
| K-142 every-child-has-the-right | `K:rights-of-every-child` | Lapsella on oikeus (1) | maailma | Leikki, lepo, apu, kuulluksi tuleminen, perhe tai oma aikuinen. Lapsen oikeuksien päivä 20.11. Ei lakikieltä; ei köyhyyttä tai sotaa kuvina. |
| K-143 lucia-procession-count | `P:lucia-procession-count` | Adventti ja Lucia (1) | – | Lucia, tähtipojat, piparkakut, tontut; paristokynttilät, kenelläkään ei tulta hiuksissa. Eri sukupuolia ja ihonsävyjä kaikissa rooleissa. Määrät 3–6. |
| K-144 tree-coming-down | `P:tree-coming-down` | Talvi ja lumi (1) | – | Kuusen koristeet vähenevät: 5, 4, 3… Loppiainen 6.1. tai nuutinpäivä 13.1. vain aikuisen tekstissä: moni vie kuusen pois jompanakumpana. Ei todellista tulta. |
| K-145 mushroom-show-an-adult | `P:mushroom-show-an-adult` | Syysmetsässä (1) | maailma | Näyn sienen → pysähdyn → kutsun aikuisen. Ei koskaan ”syötävä/myrkyllinen”-lajittelua tälle iälle. Keltavahvero, tatti ja punakärpässieni tunnistettavina kuvina. |
| K-146 bonfire-distance | `P:bonfire-distance` | Kesä ja juhannus (1) | – | Kokko, köysi rajana, vesiämpäri, lapsi aikuisen kädessä. Ei metrilukua lapsen sivulle; aikuiselle: ei tulta metsäpalovaroituksen aikana, maanomistajan lupa. |
| K-147 flower-wreath-pattern | `P:flower-wreath-pattern` | Äitienpäivä ja kevään kukat (1); Kesä ja juhannus (2) | – | 1 = kevään kukkia seppeleessä (sinivuokko, valkovuokko, leskenlehti piirrettyinä); 2 = juhannus: päivänkakkara, kissankello, apila. Kuvio AB, vaikea ABC. Kieloa ei käytetä poimittavana kukkana. |
| K-149 my-coat-hook | `P:my-coat-hook` | Tervetuloa päiväkotiin (1) | – | Naulakkorivi eteisessä: haalari, reppu, pipo, kurahousut, tossut. Lapsi piirtää oman tunnuskuvansa. Ei nimen kirjoittamisen pakkoa. |
| K-150 bird-table-count | `P:bird-table-count` | Linnut ruokinnalla (1) | – | Suomen talvilinnut: talitiainen, sinitiainen, punatulkku, harakka, närhi, käpytikka. Määrät 1–5. Ei pingviiniä eikä punarintaa. |
| K-151 peel-to-soil | `P:peel-to-soil` | Luontoa hoitamassa (1) | – | Banaaninkuori, porkkanan kuori, lehti → multa. Muovi ei muutu. Kolme tai neljä kuvaa järjestykseen. |
| K-152 movement-course | `P:movement-course` | Lapsella on oikeus (1); Linnut ruokinnalla (2); Kulkuneuvot ja liikenne (3) | – | Rata kuvakortteina: 1 = jokaiselle sopiva (ali, ympäri, yli; toinen tapa joka kohtaan, pyörätuoli mukana); 2 = linnun lentorata; 3 = liikennerata (pysähdy, kierrä, suojatie, parkki). |
| K-153 build-like-the-picture | `P:build-like-the-picture` | Rakennetaan! (1); Kalevala ja vanhat leikit (2) | matematiikka | 1 = torni ja portti 3–5 palikasta; 2 = hirsitupa ristiin ladotuista palikoista. Malli edestä, palikat laskettavissa. |
| K-154 nature-pattern-mat | `P:nature-pattern-mat` | Syysmetsässä (1) | matematiikka | Kuviopohja luonnon löydöille: käpy, lehti, kivi, keppi. AB helppo ja perus, ABB vaikea. Ei tammenterhoja tai pieniä kiviä yksin lapselle. |
| K-155 song-in-pictures | `P:song-in-pictures` | Karhu nukkuu talviunta (1); Kalevala ja vanhat leikit (2) | – | 1 = ”Karhu nukkuu” ja 2 = ”Piiri pieni pyörii” liikekuvina ILMAN laulun sanoja, ellei sanojen vapautta ole tarkistettu painetusta lähteestä. Lapsi järjestää liikkeet. |
| K-156 our-flag | `P:our-flag` | Suomen itsenäisyyspäivä (1); Hiihto ja talviliikunta (2) | maailma | 1 = siniristilippu ja ruutu lapselle tärkeälle toiselle lipulle; 2 = SAAMEN LIPPU, SENSITIIVINEN: vain päivä 6.2., lipun neljä väriä, ympyrän punainen = aurinko, sininen = kuu. Ei pukuja, poroja, kotia eikä joikua kuvina. Värit ja mitat Saamelaiskäräjien sivulta. Pidä poissa julkaisusta, kunnes saamelainen lukija on hyväksynyt; varasivu alla. |
| K-157 how-many-are-we | `P:how-many-are-we` | Tervetuloa päiväkotiin (1) | matematiikka | Päiväkodin ryhmä: lapsia piirissä, 4–8; yksi tyhjä paikka tarkoittaa poissa olevaa lasta. Ei luokkaa, ei pulpetteja. Sana: ”tänään”, ”poissa”. |
| K-158 birds-that-leave | `P:birds-that-leave` | Kevät ja muuttolinnut (1) | maailma | Jää: talitiainen, harakka, varis. Lähtee: kurki, haarapääsky, käki. Joutsen ja sinisorsa jätetään pois, koska osa niistä talvehtii Suomessa. |
| K-159 safe-at-the-water | `P:safe-at-the-water` | Vesi ja järvi (1) | maailma | Ranta kesällä: aikuinen käden mitan päässä, pelastusliivi laiturilla, pysähdyn ja odotan. Esiopetuksen erä haluaa samasta tyypistä jään: tehdään se eri kopioksi. |
| K-768 what-is-missing-remember-the-baking-pictures | `K:what-is-missing` | Kaverit ja leikki (1); Kesäpäivystys (2) | – | 1 = kolme/neljä lelua ja liina; 2 = eväskori (leipä, porkkana, juomapullo, omena). Lapsi näkee esineet, kuva taitetaan piiloon, yksi puuttuu. Yksi oikea vastaus. |
| K-770 what-could-it-be-turn-a-shape-into-a-picture | `K:turn-a-shape-into-a-picture` | Tunteet ja turvataidot (1) | – | Ympyrästä kasvot (tai aurinko, pallo, lautanen). Avoin tehtävä, ei valmista mallia ainoaksi oikeaksi. |
| K-782 order-with-picture-signs-where-does-it-go | `K:picture-signs-for-order` | Viestejä ystävälle (1) | – | Kaksi tai kolme kuvamerkkiä peräkkäin: askel, hyppy, käänny, taputa. Lapsi suorittaa järjestyksen, ei lue sanoja. |
| K-796 the-kitchen-as-a-lab-our-picture-recipe | `P:kitchen-lab` | Sato ja omenat (1); Ruoka: pellolta pöytään (2) | – | 1 = omenasose; 2 = kasviskeitto (peruna, porkkana, lanttu, sipuli). Aikuisen kohdat (veitsi, hella) erottuvat omalla merkillä. Ei pähkinöitä. |
| K-885 which-holds-more | `K:which-holds-more` | Laskiainen (1); Siemenestä taimeksi (2); Vesi ja järvi (3) | – | 1 = lumi, ämpäri ja muki; 2 = ruukut ja multa; 3 = vesi, kannu ja kulho. Vastaus tarkistetaan kokeilemalla; kuvassa ero on suuri. |
| K-984 harvest-table-count-the-basket | `P:harvest-table-count` | Sato ja omenat (1) | – | Suomalainen satopöytä: peruna, porkkana, omena, punajuuri, sipuli, kaali. Määrät 1–5 (helppo 1–3). |
| K-986 lantern-patterns-what-comes-next | `P:lantern-patterns` | Pimeys ja heijastin (1) | – | Paristolyhtyjä ikkunalla: korkea–matala tai kaksi väriä. Ei avotulta, ei Martinpäivän kulkuetta. |
| K-987 we-bake-biscuits-what-comes-first | `P:baking-steps` | Adventti ja Lucia (1); Laskiainen (2); Vappu (3) | maailma | 1 = piparit; 2 = laskiaispulla (hillo ja kerma; mantelimassa mainitaan vain aikuisen tekstissä); 3 = uunimunkki. Kädet pestään ensin, uunin luona aikuinen. |
| K-988 advent-wreath-how-many-candles-burn | `P:advent-wreath-count` | Adventti ja Lucia (1) | – | Neljä kynttilää rivissä tai kranssissa, PARISTOkynttilät. Montako palaa: 1–4. |
| K-989 nikolaus-which-boots-belong-together | `P:boot-pairs` | Sade ja syyssää (1); Talvi ja lumi (2) | – | 1 = kumisaappaat; 2 = lapaset ja villasukat (kuosit erottuvat selvästi). Parit 3–5. |
| K-990 tracks-in-the-snow-who-was-here | `P:snow-tracks` | Karhu nukkuu talviunta (1) | maailma | Jänis, orava, koira, lintu, lapsen kenkä. Selvät jälkikuvat, vain 3–4 kerralla. Jäniksen takajalat edessä. |
| K-991 getting-dressed-what-goes-on-first | `P:dressing-order` | Talvi ja lumi (1) | – | Alusvaatteet, villapaita, haalari, kengät, pipo, kauluri, lapaset. Kauluri, ei kaulahuivia. Yksi selvä järjestys: haalari ennen kenkiä, lapaset viimeisenä. |
| K-992 carnival-mask-draw-the-other-half | `P:carnival-mask-mirror` | Vappu (1) | – | Naamion puolikas ja peilaus. Vappu: serpentiini, viiri, silmikko tikun päässä. Ei naruja pään ympäri. |
| K-994 what-does-the-fire-brigade-need | `P:fire-brigade-kit` | Paloturvallisuus (1) | maailma | Suomalainen pelastaja: kypärä, sammutustakki, saappaat, letku, savusukeltajan maski; paloauto. Sana ”pelastaja”. Tikut ovat aikuisen. |
| K-995 easter-eggs-with-patterns | `P:easter-egg-patterns` | Pääsiäinen ja kevään odotus (1) | – | Munan raidat, pisteet, aallot. AB ja ABC. Ei virpomisen tai uskonnon selitystä lapsen sivulla. |
| K-996 from-caterpillar-to-butterfly | `P:caterpillar-to-butterfly` | Ötökät ja perhoset (1) | maailma | Nokkosperhonen: muna, toukka nokkosella, kotelo, perhonen. Neljä kuvaa, vaikeassa lisäksi kiertokaari. |
| K-997 be-seen-who-shines-in-the-dark | `P:be-seen` | Pimeys ja heijastin (1) | maailma | Heijastin roikkuu polven korkeudella, molemmin puolin; myös liivi retkellä. Matkalukuja (50 m / 350 m) ei lapsen sivulle, ne kuuluvat aikuisen tekstiin. |
| K-998 forest-bingo-what-do-you-find | `P:forest-bingo` | Syysmetsässä (1); Kevät ja muuttolinnut (2); Kesä ja juhannus (3) | maailma | 1 = syksy (keltainen lehti, käpy, sammal, muurahainen, jokin pehmeä); 2 = kevät (leskenlehti, silmu, lätäkkö, linnun laulu, muurahainen); 3 = kesä (perhonen, voikukka, varjo, mansikan kukka, oma roska takaisin). Vain Suomen lajeja; ”en löytänyt vielä” on hyvä vastaus. |

Fallback if the Sámi flag copy (K-156 copy 2 and 7) is held: the activity stays without a sheet; it is not replaced by another picture of Sámi life.

### Types of the esiopetus batches used by the theme year

The theme year takes the easy copy named here (7, a second theme 8, a third 9). If the esiopetus unit has taken it, any other easy copy fits, as long as the contents match the title.

| Type | Point | Themes | Made for |
|---|---|---|---|
| K-081 words-that-warm | `K:words-affect-others` | Kaverit ja leikki (7) | kirjallisuus, maailma |
| K-083 picture-talk | `K:picture-talk` | Suomen itsenäisyyspäivä (7) | kirjallisuus |
| K-084 sound-story | `K:sound-story` | Musiikki ja teatteri (7) | kirjallisuus |
| K-086 teach-a-game | `K:teach-a-game` | Kaverit ja leikki (7); Kalevala ja vanhat leikit (8) | kirjallisuus |
| K-088 move-and-count | `K:move-and-count` | Tällainen minä olen (7); Monta kieltä, yksi päiväkoti (8); Musiikki ja teatteri (9) | matematiikka |
| K-098 moon-watch | `K:moon-watch` | Avaruus (7) | maailma |
| K-100 invent-a-game | `K:invent-a-game` | Kesäpäivystys (7) | maailma |
| K-101 move-in-all-weathers | `K:move-in-all-weathers` | Hiihto ja talviliikunta (7) | maailma |
| K-103 things-for-everyone | `K:things-for-everyone` | Suomen itsenäisyyspäivä (7) | maailma |
| K-187 finish-the-rhyme | `K:finish-the-rhyme` | Pimeys ja heijastin (7); Vappu (8) | kirjallisuus |
| K-199 where-is-the-cat | `K:place-words` | Paloturvallisuus (7) | kirjallisuus |
| K-691 what-do-animals-eat | `K:animal-food` | Linnut ruokinnalla (7) | maailma |
| K-697 make-the-ball-hit-the-cup | `K:ramp-to-target` | Laskiainen (7) | maailma |
| K-702 my-bean-seed-journal | `K:seed-journal` | Siemenestä taimeksi (7) | maailma |
| K-707 trusted-grown-ups | `K:trusted-adults` | Tunteet ja turvataidot (7) | maailma |
| K-708 calm-down-tools | `K:calm-down` | Tunteet ja turvataidot (7) | maailma |
| K-710 my-space-bubble-ask-first | `K:space-bubble` | Tunteet ja turvataidot (7) | maailma |
| K-713 taking-turns-and-sharing | `K:take-turns-share` | Kaverit ja leikki (7) | maailma |
| K-714 many-kinds-of-families | `K:many-kinds-of-families` | Koti ja perheet (7) | maailma |
| K-716 long-ago-and-today | `K:long-ago-today` | Kalevala ja vanhat leikit (7) | maailma |
| K-735 our-talk-rules | `K:talk-rules` | Lapsella on oikeus (7) | kirjallisuus |
| K-736 my-name-letters-and-dots | `K:write-my-name` | Tällainen minä olen (7) | kirjallisuus |
| K-737 the-story-hand | `K:tell-an-experience` | Koti ja perheet (7) | kirjallisuus |
| K-739 how-do-we-send-a-message | `K:ways-to-send-a-message` | Viestejä ystävälle (7) | kirjallisuus, maailma |
| K-740 what-may-we-share | `K:what-to-share-online` | Viestejä ystävälle (7) | kirjallisuus |
| K-747 snow-investigation-where-does-it-melt | `K:snow-ice-melt` | Talvi ja lumi (7) | maailma |
| K-749 we-build-towers-and-bridges | `K:build-towers-bridges` | Rakennetaan! (7) | maailma |
| K-784 building-instruments-what-do-you-need | `K:build-instruments` | Musiikki ja teatteri (7) | maailma |
| K-785 big-questions-what-do-you-think | `K:big-questions` | Satuja ja sadutusta (7) | maailma |
| K-823 make-a-picture-graph | `K:make-a-picture-graph` | Lapsella on oikeus (7) | matematiikka |
| K-880 our-class-thank-you-note | `K:class-thank-you-note` | Koti ja perheet (7); Äitienpäivä ja kevään kukat (8) | kirjallisuus |
| K-889 our-tablet-time | `K:digital-tools-safely` | Viestejä ystävälle (7) | maailma |
| K-903 what-do-you-hear-noises | `K:listening-to-noises` | Linnut ruokinnalla (7) | kirjallisuus |
| K-905 print-around-us | `K:print-around-us` | Monta kieltä, yksi päiväkoti (7) | kirjallisuus |
| K-906 one-thing-many-languages | `K:bilingual-cards` | Monta kieltä, yksi päiväkoti (7) | kirjallisuus |
| K-907 i-tell-you-write | `K:dictate-a-story` | Satuja ja sadutusta (7) | kirjallisuus |
| K-910 nursery-rhymes-clap-and-rhyme | `K:rhyme-and-beat-in-poems` | Kalevala ja vanhat leikit (7) | kirjallisuus |
| K-922 hello-my-name-is-greet-and-ask | `K:greet-ask-and-tell` | Tervetuloa päiväkotiin (7); Kesäpäivystys (8) | kirjallisuus |
| K-932 who-can-help-me | `K:ask-for-help` | Paloturvallisuus (7) | kirjallisuus |
| K-933 listen-and-color-dictation | `K:listen-and-follow-directions` | Sade ja syyssää (7) | kirjallisuus |
| K-935 walk-creep-hop-act-out-movements | `K:act-out-verbs` | Keho ja aistit (7) | kirjallisuus |
| K-941 retelling-beginning-middle-end | `K:retell-beginning-middle-end` | Satuja ja sadutusta (7) | kirjallisuus |
| K-944 puppet-play-who-plays-along | `K:characters-in-a-play` | Musiikki ja teatteri (7) | kirjallisuus |
| K-963 how-animals-get-ready-for-winter | `K:animals-prepare-for-winter` | Karhu nukkuu talviunta (7) | maailma |
| K-965 festivals-in-our-families | `K:festivals-of-the-world` | Joulu ja perheiden juhlat (7); Pääsiäinen ja kevään odotus (8) | maailma |
| K-966 our-children-conference-we-vote | `K:children-conference` | Lapsella on oikeus (7) | maailma |
| K-967 shadow-play-with-a-flashlight | `K:flashlight-shadows` | Pimeys ja heijastin (7) | maailma |
| K-969 we-eat-together-set-the-table | `K:shared-meal` | Ruoka: pellolta pöytään (7) | maailma |
| K-970 getting-help-emergency-number-112 | `K:emergency-112` | Paloturvallisuus (7) | maailma |
| K-971 watching-and-caring-for-animals | `K:caring-for-animals` | Eläimet kotona ja maatilalla (7) | maailma |
| K-972 sow-water-harvest-kita-garden | `K:kita-garden` | Äitienpäivä ja kevään kukat (7) | maailma |
| K-973 small-animals-in-the-garden | `K:garden-minibeasts` | Ötökät ja perhoset (7) | maailma |
| K-976 repair-instead-of-throwing-away | `K:repair-not-throw-away` | Luontoa hoitamassa (7) | maailma |

## 5. Books wanted from the readers batches

Level A–C, the adult reads aloud; about 6–10 short pages, one thing a page; hän, no mum or dad assumed. The builder of the units takes the live book that fits the topic best and changes the title of the lesson to the title of that book.

| Theme | Wish | What happens |
|---|---|---|
| Tervetuloa päiväkotiin | Ensimmäinen päivä päiväkodissa | Aikuinen lukee kirjan kahteen kertaan. Toisella kerralla lapset näyttävät kuvista, mikä on samanlaista kuin meillä. |
| Tällainen minä olen | Tällainen minä olen | Kirjassa jokainen aukeama kertoo yhdestä lapsesta. Lukemisen jälkeen lapset jatkavat lausetta: ”Minä pidän…” |
| Kaverit ja leikki | Saanko tulla mukaan? | Pysähdytään kuvaan, jossa joku seisoo yksin. Lapset ehdottavat, mitä muut voisivat sanoa tai tehdä. |
| Sato ja omenat | Omenapuun alla | Lukiessa etsitään joka aukeamalta sama puu. Lopuksi lapset kertovat, mitä omenasta voi tehdä. |
| Syysmetsässä | Eväsretki metsään | Luetaan kirja metsässä istuinalustoilla. Lapset vertaavat kirjan metsää omaansa. |
| Monta kieltä, yksi päiväkoti | Hei monella kielellä | Kirjan lapset tervehtivät ovella. Lukija kokeilee tervehdyksiä lasten kanssa, ja virheille saa nauraa yhdessä. |
| Ruoka: pellolta pöytään | Mistä keitto tulee? | Kirja alkaa pellolta ja päättyy pöytään. Lapset laittavat kuvat järjestykseen omin sanoin kertoen. |
| Satuja ja sadutusta | Miksi karhulla on lyhyt häntä? | Sadussa kettu neuvoo karhua onkimaan hännällään avannosta. Lopuksi mietitään, oliko ketun neuvo reilu ja onko satu totta. |
| Sade ja syyssää | Lätäkkö | Lukemisen jälkeen lähdetään ulos kokeilemaan samaa kuin kirjan lapsi. |
| Rakennetaan! | Meidän maja | Kirjan lapset suunnittelevat, kokeilevat ja korjaavat. Lapset piirtävät oman majansa ennen rakentamista. |
| Koti ja perheet | Kuka meillä asuu? | Jokaisella aukeamalla on yksi koti. Lapset etsivät kuvista, mitä kaikissa kodeissa tehdään samalla tavalla. |
| Pimeys ja heijastin | Heijastin taskussa | Kirjan lapsi unohtaa heijastimen naulakkoon ja huomaa eron. Lapset tarkistavat omat heijastimensa. |
| Lapsella on oikeus | Minulla on asiaa | Kirjassa lapsi ehdottaa muutosta pihaan. Kysytään lapsilta, mitä he muuttaisivat meillä. |
| Paloturvallisuus | Kun palovaroitin soi | Luetaan rauhallisella äänellä. Kirjan lapset kävelevät ulos eivätkä piiloudu. Se näytellään lukemisen jälkeen. |
| Suomen itsenäisyyspäivä | Suomella on syntymäpäivä | Kirjan ryhmä kattaa pöydän ja sytyttää kaksi paristokynttilää. Verrataan omiin juhliin. |
| Adventti ja Lucia | Neljä kynttilää | Joka aukeamalla syttyy yksi kynttilä lisää. Lapset näyttävät sormilla, montako valoa jo loistaa. |
| Joulu ja perheiden juhlat | Talon juhlat | Kirjassa saman rapun asukkaat viettävät joulua, muita juhlia tai tavallista iltaa. Mikä kaikissa kodeissa tuntuu hyvältä? |
| Talvi ja lumi | Lumiukko sulaa | Sulaminen voi surettaa. Mietitään, mihin lumiukko meni ja voiko siitä tulla jotain uutta. |
| Karhu nukkuu talviunta | Karhun pitkä uni | Karhu syö syksyllä paljon ja nukkuu talven. Jutellaan myös siitä, miksi lapsi tarvitsee unta. |
| Linnut ruokinnalla | Tiainen ikkunan takana | Kirjan lintu etsii ruokaa ja lämmintä paikkaa. Lapset keksivät, miten ihminen voi auttaa. |
| Hiihto ja talviliikunta | Minun ensimmäiset sukseni | Kirjassa kaadutaan, noustaan ja levätään mehutauolla. Mitä sinä olet opetellut pitkään? |
| Viestejä ystävälle | Kirje kaverille | Kirjassa kirje kulkee laatikosta autoon ja oveen asti. Lapset sanelevat oman kirjeen ryhmälle. |
| Laskiainen | Mäki odottaa | Ennen huudettiin mäessä pitkiä pellavia. Kirjassa isoäidin ikäinen kertoo siitä, ja lapset keksivät oman huudon. |
| Kalevala ja vanhat leikit | Kantele soi tuvassa | Kirjassa perhe istuu tuvassa talvi-iltana. Lukemisen jälkeen lapset maalaavat, miltä soitto kuulosti. |
| Musiikki ja teatteri | Keittiön orkesteri | Kattila, vispilä ja lusikka soivat vuorotellen. Joka aukeamalla lapset tekevät äänen esineellä. |
| Keho ja aistit | Mitä nenä tietää? | Joka aukeamalla on yksi aisti ja yksi yllätys. Lapset keksivät sanoja tuoksuille ja tunnuille. |
| Tunteet ja turvataidot | Kun harmittaa | Kirjan lapsi rikkoo tornin ja katuu. Mitä hän tarvitsee, ja miten asian voi hyvittää? |
| Avaruus | Kuu seuraa meitä | Kirjan lapsi katsoo kuuta auton ikkunasta. Mistä löydämme vastauksen siihen, miksi kuu näyttää seuraavan? |
| Pääsiäinen ja kevään odotus | Rairuoho kasvaa | Kirjan lapset kylvävät, odottavat ja leikkaavat. Omaa ruohoa verrataan kuviin joka aamu. |
| Kevät ja muuttolinnut | Kurjet palaavat | Luetaan kirja ulkona ja kuunnellaan välillä. Kartalta tai karttapallolta näytetään pitkä matka. |
| Luontoa hoitamassa | Löytö polun varrella | Kirjan lapset löytävät metsästä vanhan ämpärin. Kuka siitä huolehtii, ja mitä siitä tulee? |
| Siemenestä taimeksi | Pieni siemen | Pysähdytään ennen jokaista kääntöä: mitä luulet, että tapahtuu? |
| Vappu | Vappukulkue | Kirjassa kulkue kasvaa sivu sivulta. Lapset ehdottavat, kuka tulee seuraavaksi. |
| Äitienpäivä ja kevään kukat | Kukkia jollekulle | Kirjan lapsi kiertää rapun ja jakaa kukkia. Kuka ilahtui, ja mistä sen näki? |
| Kulkuneuvot ja liikenne | Bussi tulee | Kirjassa bussiin nousee monenlaisia matkustajia. Lapset arvaavat, minne kukin on menossa. |
| Eläimet kotona ja maatilalla | Kuka huutaa määää? | Sama ”mää” voi olla iloinen, nälkäinen tai peloissaan. Kokeillaan kaikki kolme. |
| Ötökät ja perhoset | Leppäkerttu kämmenellä | Kirjan lapsi odottaa, että leppäkerttu tulee itse. Lopussa se lentää pois, ja niin saa tapahtua. |
| Vesi ja järvi | Järven rannalla | Kirja päättyy eväisiin pyyhkeellä. Etsitään joka aukeamalta se aikuinen, joka katsoo lapsia. |
| Kesä ja juhannus | Valoisa yö | Kirjan lapsi herää yöllä, ja ulkona on yhä valoisaa. Miten sinä nukahdat kesällä? |
| Kesäpäivystys | Uusi kaveri päivystyksessä | Kirjan lapsi tuo mukanaan yhden oman lelun. Mitä sinä ottaisit mukaan? |

## 6. Lines of the framework → activities

| Line | Worked on in | Activities |
|---|---|---|
| 2.7.1.1 Leikissä lapsilla on mahdollisuus käyttää mielikuvitustaan ja luovuuttaan, kokeilla yhdess… | Koti ja perheet, Kesäpäivystys | 2 |
| 2.7.1.2 Lasten taitoja jäsentää, nimetä ja kuvata ympäristöä ja sen ilmiöitä tuetaan lasten iän ja… | Tällainen minä olen, Sato ja omenat, Talvi ja lumi, Linnut ruokinnalla and 3 more | 7 |
| 2.7.1.3 Lapsia rohkaistaan kysymään ja kyseenalaistamaan. | Satuja ja sadutusta, Avaruus | 2 |
| 2.7.1.4 Heidän kanssaan iloitaan onnistumisista ja opetellaan kannustamaan toisia. | Kaverit ja leikki | 1 |
| 2.7.1.5 Lapsia kannustetaan myös sinnikkyyteen ja olemaan lannistumatta epäonnistumisista sekä kek… | Kaverit ja leikki, Rakennetaan!, Hiihto ja talviliikunta, Kevät ja muuttolinnut and 1 more | 5 |
| 2.7.1.6 Heitä ohjataan suuntaamaan ja ylläpitämään tarkkaavaisuuttaan. | Tervetuloa päiväkotiin, Kaverit ja leikki, Syysmetsässä, Satuja ja sadutusta and 12 more | 18 |
| 2.7.1.7 Toiminnan pedagoginen dokumentointi (luku 4.2) sekä yhteinen pohdinta auttavat lapsia hava… | Siemenestä taimeksi | 1 |
| 2.7.2.1 Lapsia rohkaistaan tutustumaan toisiin ihmisiin, kieliin ja kulttuureihin. | Tervetuloa päiväkotiin, Monta kieltä, yksi päiväkoti, Kesäpäivystys | 3 |
| 2.7.2.2 Lapsia ohjataan ystävällisyyteen ja hyviin tapoihin. | Tervetuloa päiväkotiin, Kaverit ja leikki, Äitienpäivä ja kevään kukat | 4 |
| 2.7.2.3 Yhteistyöhön perustuva toiminta luo mahdollisuuksia harjoitella vuorovaikutus- ja ilmaisut… | Lapsella on oikeus, Kalevala ja vanhat leikit, Kesäpäivystys | 3 |
| 2.7.2.4 Lasten kanssa harjoitellaan asettumista toisen asemaan, opetellaan tarkastelemaan asioita … | Kaverit ja leikki, Tunteet ja turvataidot, Kesäpäivystys | 3 |
| 2.7.2.5 Lapsia tuetaan kulttuuri-identiteettien rakentamisessa. | Tällainen minä olen, Monta kieltä, yksi päiväkoti, Koti ja perheet, Suomen itsenäisyyspäivä | 4 |
| 2.7.2.6 Esimerkiksi leikit, ruokailuhetket ja juhlat tarjoavat tilaisuuksia jakaa kokemuksia erila… | Tällainen minä olen, Joulu ja perheiden juhlat, Talvi ja lumi, Laskiainen and 1 more | 7 |
| 2.7.3.1 Lapsia autetaan ja heitä kannustetaan pyytämään apua sitä tarvitessaan. | Paloturvallisuus, Tunteet ja turvataidot | 3 |
| 2.7.3.2 Lasten kanssa harjoitellaan erilaisia taitoja kuten pukeutumista, ruokailua sekä henkilöko… | Tervetuloa päiväkotiin, Sade ja syyssää, Talvi ja lumi, Hiihto ja talviliikunta and 1 more | 7 |
| 2.7.3.3 Lapsia ohjataan toimimaan vastuullisesti ja turvallisesti varhaiskasvatuksen oppimisympäri… | Syysmetsässä, Pimeys ja heijastin, Kulkuneuvot ja liikenne, Vesi ja järvi and 1 more | 6 |
| 2.7.3.4 Lasten kanssa käsitellään heidän hyvinvointiaan edistäviä asioita kuten levon, ravinnon, l… | Karhu nukkuu talviunta, Tunteet ja turvataidot | 2 |
| 2.7.3.5 Lapsia autetaan tunteiden ja käyttäytymisen säätelyssä. | Tunteet ja turvataidot | 2 |
| 2.7.3.6 Lasten tunnetaidot vahvistuvat, kun heidän kanssaan opetellaan havaitsemaan, ymmärtämään, … | Tunteet ja turvataidot | 3 |
| 2.7.3.7 Lapsia ohjataan myös kunnioittamaan ja suojelemaan omaa ja toisten kehoa. | Tunteet ja turvataidot | 1 |
| 2.7.4.1 Lasten kanssa nimetään asioita ja esineitä sekä opetellaan erilaisia käsitteitä. | Tällainen minä olen, Sato ja omenat, Rakennetaan!, Paloturvallisuus and 4 more | 8 |
| 2.7.4.2 Lapsia innostetaan tutkimaan, käyttämään ja tuottamaan viestejä erilaisissa, myös digitaal… | Sade ja syyssää, Viestejä ystävälle | 4 |
| 2.7.5.1 Lasten kanssa tutkitaan ja havainnoidaan digitaalisuuden roolia arkielämässä. | Viestejä ystävälle | 2 |
| 2.7.5.2 Mahdollisuudet harjoitella, kokeilla ja tuottaa sisältöjä itse ja yhdessä muiden lasten ka… | Viestejä ystävälle | 1 |
| 2.7.5.3 Henkilöstö ohjaa lapsia digitaalisten ympäristöjen monipuoliseen, vastuulliseen ja turvall… | Viestejä ystävälle | 2 |
| 2.7.6.1 Lapset suunnittelevat, toteuttavat ja arvioivat toimintaa yhdessä henkilöstön kanssa. | Rakennetaan!, Lapsella on oikeus, Äitienpäivä ja kevään kukat | 4 |
| 2.7.6.2 Samalla lapset oppivat vuorovaikutustaitoja sekä yhteisten sääntöjen, sopimusten ja luotta… | Kaverit ja leikki, Lapsella on oikeus, Suomen itsenäisyyspäivä, Kesäpäivystys | 5 |
| 2.7.6.3 Osallistumisen ja vaikuttamisen kautta lasten käsitys itsestään kehittyy, itseluottamus ka… | Tällainen minä olen, Satuja ja sadutusta, Lapsella on oikeus | 3 |
| 4.5.1.1 Varhaiskasvatuksessa vahvistetaan lasten uteliaisuutta ja kiinnostusta kieliin, teksteihin… | Monta kieltä, yksi päiväkoti | 1 |
| 4.5.1.2 Vuorovaikutustaitojen kehittymistä tuetaan kannustamalla lapsia kommunikoimaan toisten las… | Tervetuloa päiväkotiin, Koti ja perheet, Kesäpäivystys | 3 |
| 4.5.1.3 Lasten kielen ymmärtämisen taitoja tuetaan runsaan kielellisen mallintamisen avulla. | Sade ja syyssää, Adventti ja Lucia, Linnut ruokinnalla, Laskiainen and 1 more | 5 |
| 4.5.1.4 Lapsia rohkaistaan puhumaan eri tilanteissa sekä aikuisten että toisten lasten kanssa. | Koti ja perheet, Lapsella on oikeus, Paloturvallisuus, Kesäpäivystys | 4 |
| 4.5.1.5 Lasten kanssa kiinnitetään vähitellen huomiota myös äänensävyihin ja äänenpainoihin. | Eläimet kotona ja maatilalla | 1 |
| 4.5.1.6 Tavoitteena on tilannetietoisen kielen käytön vahvistuminen. | Kaverit ja leikki, Lapsella on oikeus | 2 |
| 4.5.1.7 Lasten kanssa harjoitellaan kertomista, selittämistä ja puheen vuorottelua. | Tällainen minä olen, Kaverit ja leikki, Satuja ja sadutusta, Koti ja perheet and 4 more | 8 |
| 4.5.1.8 Lisäksi eläytyminen, huumorin käyttö sekä hyvien tapojen opettelu vahvistavat lasten kiele… | Kaverit ja leikki, Monta kieltä, yksi päiväkoti, Vappu | 3 |
| 4.5.1.9 Tutustuminen erilaisiin teksteihin tukee kielen käyttötaitojen kehittymistä ja auttaa laps… | Monta kieltä, yksi päiväkoti, Satuja ja sadutusta, Viestejä ystävälle | 3 |
| 4.5.1.10 Kielellisen muistin kehittymistä tukevat esimerkiksi lorujen ja laululeikkien käyttö. | Monta kieltä, yksi päiväkoti, Karhu nukkuu talviunta, Kalevala ja vanhat leikit, Vappu | 5 |
| 4.5.1.11 Kielellä leikittely, nimeäminen sekä kuvaavien sanojen käyttäminen edistävät lasten kielel… | Monta kieltä, yksi päiväkoti, Ruoka: pellolta pöytään, Rakennetaan!, Pimeys ja heijastin and 9 more | 15 |
| 4.5.1.12 Kiireetön keskustelu ja lukeminen sekä tarinoiden kerronta tarjoavat mahdollisuuksia pohti… | Tervetuloa päiväkotiin, Tällainen minä olen, Kaverit ja leikki, Sato ja omenat and 34 more | 39 |
| 4.5.1.13 Lähiympäristön eri kielten havainnointi tukee lasten kielitietoisuuden kehittymistä. | Monta kieltä, yksi päiväkoti | 2 |
| 4.5.1.14 Henkilöstön tehtävänä on herättää ja lisätä lasten kiinnostusta suullista ja kirjoitettua … | Tällainen minä olen, Monta kieltä, yksi päiväkoti, Äitienpäivä ja kevään kukat | 3 |
| 4.5.1.15 Kielen havainnoinnin ja tutkimisen avulla suunnataan lasten huomiota sanojen merkityksistä… | Tällainen minä olen, Pimeys ja heijastin, Vappu | 3 |
| 4.5.1.16 Lapsia rohkaistaan kirjoittamaan ja lukemaan leikillisesti. | Koti ja perheet, Äitienpäivä ja kevään kukat, Kesäpäivystys | 3 |
| 4.5.1.17 Lasten kanssa tutustutaan monipuolisesti lastenkirjallisuuteen. | Tervetuloa päiväkotiin, Satuja ja sadutusta, Kalevala ja vanhat leikit | 3 |
| 4.5.1.18 Lapsille kerrotaan tarinoita, ja heitä kannustetaan itse keksimään niitä. | Satuja ja sadutusta | 3 |
| 4.5.2.1 Varhaiskasvatuksessa lapsille tarjotaan mahdollisuuksia nähdä ja kokea monipuolisesti taid… | Satuja ja sadutusta, Vappu | 2 |
| 4.5.2.2 Varhaiskasvatuksen musiikillisen ilmaisun tavoitteena on tuottaa lapsille musiikillisia ko… | Karhu nukkuu talviunta | 1 |
| 4.5.2.3 Lapsia ohjataan elämykselliseen kuuntelemiseen ja ääniympäristön havainnointiin. | Linnut ruokinnalla, Musiikki ja teatteri | 3 |
| 4.5.2.4 Lasten valmiudet hahmottaa musiikkia sekä äänen kestoa, tasoa, sointiväriä ja voimaa, kehi… | Musiikki ja teatteri | 1 |
| 4.5.2.5 Heidän kanssaan lauletaan, loruillaan, kokeillaan ja soitetaan erilaisia soittimia, kuunne… | Karhu nukkuu talviunta, Kalevala ja vanhat leikit, Musiikki ja teatteri | 3 |
| 4.5.2.6 Lapset saavat kokemuksia perussykkeestä, sanarytmeistä ja kehosoittamisesta. | Kalevala ja vanhat leikit, Musiikki ja teatteri | 2 |
| 4.5.2.7 Lapsia rohkaistaan käyttämään mielikuvitustaan ja ilmaisemaan musiikin herättämiä ajatuksi… | Suomen itsenäisyyspäivä, Kalevala ja vanhat leikit, Musiikki ja teatteri | 3 |
| 4.5.2.8 Lapset saavat myös kokemuksia musiikin tekemisestä yhdessä sekä pienimuotoisten musiikkies… | Musiikki ja teatteri | 2 |
| 4.5.2.9 Kuvallisen ilmaisun tavoitteena on kehittää lasten suhdetta kuvataiteeseen, muuhun visuaal… | Suomen itsenäisyyspäivä, Kalevala ja vanhat leikit | 3 |
| 4.5.2.10 Lapset harjoittavat kuvallista ajatteluaan, havainnointiaan ja kuvien tulkintaa monipuolis… | Tervetuloa päiväkotiin, Tällainen minä olen, Syysmetsässä, Ruoka: pellolta pöytään and 7 more | 12 |
| 4.5.2.11 Lapset kokeilevat erilaisia kuvan tekemisen tapoja, välineitä ja materiaaleja esimerkiksi … | Tällainen minä olen, Sato ja omenat, Monta kieltä, yksi päiväkoti, Satuja ja sadutusta and 6 more | 10 |
| 4.5.2.12 Lasten kanssa havainnoidaan heidän itse tekemiään kuvia, taideteoksia, mediasisältöjä, esi… | Tervetuloa päiväkotiin, Suomen itsenäisyyspäivä, Luontoa hoitamassa | 3 |
| 4.5.2.13 Lapsia ohjataan tulkitsemaan ja kertomaan ajatuksiaan kuvallisista viesteistä. | Monta kieltä, yksi päiväkoti, Suomen itsenäisyyspäivä | 2 |
| 4.5.2.14 Suunnittelutaitoja, luovaa ongelmaratkaisua, hienomotorisia taitoja, rakenteiden, materiaa… | Rakennetaan! | 1 |
| 4.5.2.15 Käsityöllisen ilmaisun tavoitteena on tarjota lapsille kokeilun, tutkimisen, yhteisöllisen… | Koti ja perheet, Äitienpäivä ja kevään kukat | 2 |
| 4.5.2.16 Lapsille tarjotaan mahdollisuuksia itse kokeilla, tutkia ja yhdistellä erilaisia materiaal… | Musiikki ja teatteri, Luontoa hoitamassa | 2 |
| 4.5.2.17 Lapset saavat ideoida ja toteuttaa erilaisia teoksia ja esineitä. | Koti ja perheet, Musiikki ja teatteri | 2 |
| 4.5.2.18 Lapsia rohkaistaan sanalliseen ja keholliseen ilmaisuun esimerkiksi draaman, tanssin ja le… | Musiikki ja teatteri, Keho ja aistit | 2 |
| 4.5.2.19 Tavoitteena on, että harjoitukset ja leikit tarjoavat lapsille mahdollisuuden monipuolisee… | Musiikki ja teatteri | 1 |
| 4.5.2.20 Lapset saavat kokemuksia sekä spontaanista ilmaisusta että yhteisesti suunnitellusta, tote… | Musiikki ja teatteri | 1 |
| 4.5.3.1 Eettisen ajattelun taitojen kehittymistä tuetaan pohtimalla lasten kanssa eri tilanteissa … | Kaverit ja leikki, Tunteet ja turvataidot, Eläimet kotona ja maatilalla | 3 |
| 4.5.3.2 Lasten kanssa pohditaan myös ryhmän sääntöjä ja niiden perusteita. | Kaverit ja leikki | 1 |
| 4.5.3.3 Varhaiskasvatuksen katsomuskasvatuksessa yhteisen tutustumisen kohteena ovat lapsiryhmässä… | Joulu ja perheiden juhlat, Pääsiäinen ja kevään odotus | 2 |
| 4.5.3.4 Vastaavasti tarkastellaan uskonnottomuutta. | Joulu ja perheiden juhlat | 1 |
| 4.5.3.5 Tavoitteena on edistää keskinäistä kunnioitusta ja ymmärrystä eri katsomuksia kohtaan sekä… | Joulu ja perheiden juhlat, Pääsiäinen ja kevään odotus | 2 |
| 4.5.3.6 Lasten kanssa tutustutaan erilaisiin katsomuksiin ja niihin liittyviin perinteisiin. | Adventti ja Lucia, Joulu ja perheiden juhlat, Hiihto ja talviliikunta, Pääsiäinen ja kevään odotus | 4 |
| 4.5.3.7 Lasten ihmettelylle annetaan tilaa, ja heidän kanssaan pohditaan heitä askarruttavia elämä… | Satuja ja sadutusta, Talvi ja lumi, Eläimet kotona ja maatilalla, Ötökät ja perhoset | 4 |
| 4.5.3.8 Lähiyhteisön menneisyyttä, nykyisyyttä ja tulevaisuutta pohtimalla suunnataan lasten miele… | Suomen itsenäisyyspäivä, Hiihto ja talviliikunta, Kalevala ja vanhat leikit, Vappu | 6 |
| 4.5.3.9 Lisäksi tarkastellaan lasten kasvuympäristöjen moninaisuutta. | Koti ja perheet | 1 |
| 4.5.3.10 Lapsille luodaan mahdollisuuksia eläytyä menneisyyden tapahtumiin ja tilanteisiin. | Laskiainen, Kalevala ja vanhat leikit | 3 |
| 4.5.3.11 Nykyhetkeä tarkastellaan käsittelemällä lasten kanssa heitä askarruttavia tai kiinnostavia… | Lapsella on oikeus, Kulkuneuvot ja liikenne | 2 |
| 4.5.3.12 Tarkastelun kohteena ovat muun muassa ihmisten, sukupuolten ja perheiden moninaisuus. | Tällainen minä olen, Koti ja perheet, Lapsella on oikeus, Äitienpäivä ja kevään kukat | 5 |
| 4.5.3.13 Tavoitteena on kasvattaa lapsia ymmärtämään, että ihmiset ovat erilaisia mutta samanarvois… | Koti ja perheet, Lapsella on oikeus, Hiihto ja talviliikunta | 5 |
| 4.5.3.14 Menneisyyden ja nykyisyyden lisäksi on tärkeää pohtia tulevaisuutta ja sitä, miten voimme … | Suomen itsenäisyyspäivä, Kalevala ja vanhat leikit, Luontoa hoitamassa | 3 |
| 4.5.3.15 Lasten kanssa tutustutaan eri medioihin ja kokeillaan median tuottamista leikinomaisesti t… | Viestejä ystävälle | 1 |
| 4.5.3.16 Lasten elämään liittyvää mediasisältöä ja sen todenmukaisuutta pohditaan yhdessä lasten ka… | Viestejä ystävälle | 1 |
| 4.5.3.17 Samalla harjoitellaan kehittyvää lähde- ja mediakriittisyyttä. | Viestejä ystävälle | 1 |
| 4.5.3.18 Lapsia ohjataan käyttämään mediaa vastuullisesti ottaen huomioon oma ja toisten hyvinvoint… | Viestejä ystävälle | 1 |
| 4.5.4.1 Lapsia ohjataan tutkimaan ja toimimaan luonnossa ja rakennetussa ympäristössä. | Syysmetsässä, Vesi ja järvi, Kesäpäivystys | 4 |
| 4.5.4.2 Keskeisiä matematiikan osa-alueita ovat matemaattiset ajattelu- ja päättelytaidot, lukukäs… | Tervetuloa päiväkotiin, Adventti ja Lucia | 2 |
| 4.5.4.3 Lapsia ohjataan kiinnittämään huomiota päivittäisissä tilanteissa ja lähiympäristössä ilme… | Sato ja omenat, Ruoka: pellolta pöytään, Pimeys ja heijastin, Lapsella on oikeus and 6 more | 10 |
| 4.5.4.4 Lapsia innostetaan pohtimaan ja kuvailemaan matemaattisia havaintojaan ilmaisemalla ja tar… | Tällainen minä olen, Syysmetsässä, Ruoka: pellolta pöytään, Lapsella on oikeus and 3 more | 7 |
| 4.5.4.5 Lapsille tarjotaan mahdollisuuksia luokitella, vertailla ja asettaa järjestykseen asioita … | Sato ja omenat, Syysmetsässä, Sade ja syyssää, Rakennetaan! and 12 more | 18 |
| 4.5.4.6 Lapsia kannustetaan myös oppimisympäristöön liittyvien ongelmien löytämisessä, pohtimisess… | Kaverit ja leikki, Viestejä ystävälle, Siemenestä taimeksi, Kesäpäivystys | 4 |
| 4.5.4.7 Lapsia innostetaan havainnoimaan lukumääriä ympäristöstä ja taitojen karttuessa liittämään… | Tervetuloa päiväkotiin, Sato ja omenat, Sade ja syyssää, Koti ja perheet and 6 more | 11 |
| 4.5.4.8 Lukujonotaitoja ja nimeämistä voidaan kehittää esimerkiksi lorujen ja riimien avulla. | Tällainen minä olen, Monta kieltä, yksi päiväkoti, Sade ja syyssää, Hiihto ja talviliikunta and 3 more | 7 |
| 4.5.4.9 Lasten kanssa kokeillaan mittaamista ja harjoitellaan sijainti- ja suhdekäsitteitä esimerk… | Sato ja omenat, Paloturvallisuus, Adventti ja Lucia, Karhu nukkuu talviunta and 7 more | 13 |
| 4.5.4.10 Erilaisilla harjoituksilla tuetaan lasten tilan ja tason hahmottamista. | Tervetuloa päiväkotiin, Kaverit ja leikki, Syysmetsässä, Satuja ja sadutusta and 10 more | 16 |
| 4.5.4.11 Lapsia kannustetaan tutkimaan kappaleita ja muotoja sekä leikkimään niillä. | Rakennetaan!, Suomen itsenäisyyspäivä, Kalevala ja vanhat leikit, Tunteet ja turvataidot | 4 |
| 4.5.4.12 Lasten geometrisen ajattelun vahvistamiseksi heille järjestetään mahdollisuuksia rakentelu… | Rakennetaan!, Kalevala ja vanhat leikit | 3 |
| 4.5.4.13 Aikakäsitettä avataan esimerkiksi vuorokauden- ja vuodenaikoja havainnoimalla. | Sato ja omenat, Adventti ja Lucia, Talvi ja lumi, Hiihto ja talviliikunta and 7 more | 14 |
| 4.5.4.14 Ympäristökasvatuksen tavoitteena on vahvistaa lasten luontosuhdetta ja vastuullista toimim… | Luontoa hoitamassa, Äitienpäivä ja kevään kukat | 3 |
| 4.5.4.15 Luonnon ilmiöitä havainnoidaan eri aistein ja eri vuodenaikoina. | Syysmetsässä, Sade ja syyssää, Pimeys ja heijastin, Talvi ja lumi and 11 more | 18 |
| 4.5.4.16 Samalla opetellaan ympäristöön liittyvien käsitteiden käyttöä. | Syysmetsässä, Sade ja syyssää, Pääsiäinen ja kevään odotus, Kevät ja muuttolinnut and 3 more | 7 |
| 4.5.4.17 Eri kasvi- ja eläinlajien tunnistamisen harjoitteleminen vahvistaa luonnon tuntemusta. | Syysmetsässä, Monta kieltä, yksi päiväkoti, Ruoka: pellolta pöytään, Karhu nukkuu talviunta and 5 more | 18 |
| 4.5.4.18 Lasten kanssa opetellaan etsimään tietoa heitä kiinnostavista asioista. | Sade ja syyssää, Karhu nukkuu talviunta, Avaruus, Kevät ja muuttolinnut and 1 more | 5 |
| 4.5.4.19 Lapsia ohjataan kunnioittamaan luontoa, sen kasveja ja eläimiä. | Syysmetsässä, Karhu nukkuu talviunta, Linnut ruokinnalla, Luontoa hoitamassa and 2 more | 8 |
| 4.5.4.20 Näitä käytännön taitoja ovat esimerkiksi roskaamaton retkeily, kohtuullisuuden ja säästävä… | Luontoa hoitamassa, Kesä ja juhannus | 5 |
| 4.5.4.21 Samalla lapsia ohjataan kiinnittämään huomiota tekojen vaikutuksiin. | Suomen itsenäisyyspäivä, Luontoa hoitamassa, Eläimet kotona ja maatilalla | 4 |
| 4.5.4.22 Teknologiakasvatuksen tavoitteena on kannustaa lapsia tutustumaan tutkivaan ja kokeilevaan… | Rakennetaan!, Pimeys ja heijastin, Talvi ja lumi, Laskiainen and 1 more | 5 |
| 4.5.4.23 Lapsia ohjataan myös havainnoimaan ympäristön teknologiaa ja keksimään omia luovia ratkais… | Paloturvallisuus, Viestejä ystävälle, Kulkuneuvot ja liikenne | 3 |
| 4.5.4.24 Lapsia rohkaistaan tekemään kysymyksiä, etsimään niihin yhdessä vastauksia ja tekemään pää… | Satuja ja sadutusta, Pimeys ja heijastin, Talvi ja lumi, Laskiainen and 3 more | 10 |
| 4.5.4.25 Lasten kanssa havainnoidaan arjessa esiintyviä teknisiä ratkaisuja ja tutustutaan digitaal… | Viestejä ystävälle, Luontoa hoitamassa, Kulkuneuvot ja liikenne | 3 |
| 4.5.4.26 Erityistä huomiota kiinnitetään koneiden ja laitteiden turvalliseen käyttöön. | Rakennetaan!, Paloturvallisuus | 2 |
| 4.5.4.27 Lapsille tarjotaan mahdollisuuksia toteuttaa omia ideoitaan esimerkiksi rakennellen eri ma… | Rakennetaan! | 1 |
| 4.5.4.28 Lapsia kannustetaan kuvailemaan tekemiään ratkaisuja. | Rakennetaan! | 1 |
| 4.5.4.29 Tavoite on, että lasten omakohtaisten kokemusten myötä herää ymmärrys siitä, että teknolog… | Rakennetaan!, Vappu | 2 |
| 4.5.5.1 Varhaiskasvatuksen tavoitteena on innostaa lapsia liikkumaan monipuolisesti sekä kokemaan … | Lapsella on oikeus, Linnut ruokinnalla, Hiihto ja talviliikunta | 3 |
| 4.5.5.2 Lapsia kannustetaan ulkoiluun ja liikunnallisiin leikkeihin kaikkina vuodenaikoina. | Sade ja syyssää, Hiihto ja talviliikunta | 3 |
| 4.5.5.3 Varhaiskasvatuksen tehtävänä on kehittää lasten kehontuntemusta ja -hallintaa sekä motoris… | Tällainen minä olen, Syysmetsässä, Monta kieltä, yksi päiväkoti, Ruoka: pellolta pöytään and 22 more | 30 |
| 4.5.5.4 Varhaiskasvatuksessa lapset saavat kokemuksia erilaisista liikuntaleikeistä, kuten perinte… | Kaverit ja leikki, Suomen itsenäisyyspäivä, Linnut ruokinnalla, Kalevala ja vanhat leikit and 1 more | 6 |
| 4.5.5.5 Eri vuodenaikoja tulee hyödyntää siten, että lapset saavat mahdollisuuksia opetella kullek… | Talvi ja lumi, Hiihto ja talviliikunta | 3 |
| 4.5.5.6 Ruokakasvatuksen tavoitteena on edistää myönteistä suhtautumista ruokaan ja syömiseen sekä… | Ruoka: pellolta pöytään | 2 |
| 4.5.5.7 Lapsia ohjataan omatoimiseen ruokailuun ja monipuoliseen, riittävään syömiseen. | Ruoka: pellolta pöytään | 1 |
| 4.5.5.8 Päivittäiset ateriahetket järjestetään kiireettömässä ilmapiirissä opetellen ruokarauhaa j… | Ruoka: pellolta pöytään | 1 |
| 4.5.5.9 Eri aistien avulla ja tutkimalla tutustutaan ruokiin, niiden alkuperään, ulkonäköön, koost… | Sato ja omenat, Ruoka: pellolta pöytään, Adventti ja Lucia, Laskiainen and 1 more | 7 |
| 4.5.5.10 Ruokakasvatus tukee kestävää elämäntapaa ja vahvistaa lasten ymmärrystä esimerkiksi ruoan … | Sato ja omenat, Ruoka: pellolta pöytään | 3 |
| 4.5.5.11 Ruoasta keskusteleminen, tarinat ja laulut edistävät lasten ruokasanaston kehittymistä. | Sato ja omenat, Ruoka: pellolta pöytään, Vappu | 5 |
| 4.5.5.12 Lasten valmiuksia pitää huolta terveydestään sekä henkilökohtaisesta hygieniastaan tuetaan… | Tervetuloa päiväkotiin, Adventti ja Lucia, Keho ja aistit | 3 |
| 4.5.5.13 Lasten kanssa keskustellaan liikkumisen, levon ja hyvien ihmissuhteiden merkityksestä hyvi… | Keho ja aistit, Tunteet ja turvataidot | 3 |
| 4.5.5.14 Lasten kanssa opetellaan turvallisuuteen liittyviä asioita päivittäisissä tilanteissa. | Syysmetsässä, Pimeys ja heijastin, Paloturvallisuus, Kulkuneuvot ja liikenne and 2 more | 7 |
| 4.5.5.15 Varhaiskasvatuksessa harjoitellaan lähiliikenteessä liikkumista ja turvalliseen liikkumise… | Pimeys ja heijastin, Kulkuneuvot ja liikenne | 5 |
| 4.5.5.16 Tavoitteena on tukea lasten turvallisuuden tunnetta, antaa heille valmiuksia pyytää ja hak… | Paloturvallisuus, Tunteet ja turvataidot, Vesi ja järvi, Kesä ja juhannus | 7 |

**Rulings: none proposed.** Every line has an activity that really does what the line says. Lines that rest on one activity only: 2.7.1.4 (Kaverit ja leikki); 2.7.1.7 (Siemenestä taimeksi); 2.7.3.7 (Tunteet ja turvataidot); 2.7.5.2 (Viestejä ystävälle); 4.5.1.1 (Monta kieltä, yksi päiväkoti); 4.5.1.5 (Eläimet kotona ja maatilalla); 4.5.2.2 (Karhu nukkuu talviunta); 4.5.2.4 (Musiikki ja teatteri); 4.5.2.14 (Rakennetaan!); 4.5.2.19 (Musiikki ja teatteri); 4.5.2.20 (Musiikki ja teatteri); 4.5.3.2 (Kaverit ja leikki); 4.5.3.4 (Joulu ja perheiden juhlat); 4.5.3.9 (Koti ja perheet); 4.5.3.15 (Viestejä ystävälle); 4.5.3.16 (Viestejä ystävälle); 4.5.3.17 (Viestejä ystävälle); 4.5.3.18 (Viestejä ystävälle); 4.5.4.27 (Rakennetaan!); 4.5.4.28 (Rakennetaan!); 4.5.5.7 (Ruoka: pellolta pöytään); 4.5.5.8 (Ruoka: pellolta pöytään). If that activity falls out, the line is open again.

## 7. Live pages looked at and not used

- K-203 (healthy and unhealthy food) and K-212 (needs and wants): food is not sorted into good and bad in Finnish food education for this age.
- K-370, K-375: only families with a mother and a father, and words to copy. K-354: words to copy. K-319, K-334: word reading.
- K-640: numbers 11 to 20. K-445 easy copy 1: flags of the United States.
- K-641 Easter: a row of crosses to count; not a page for every family.
- K-324 and K-236 birds: penguin, parrot and other birds that no Finnish bird table sees.
- K-393 and K-394 reindeer beside a Christmas tree: never for 6 February.
- K-368 copies 10 and 11: square against suorakulmio (a square is one too).
- K-352 (does it rhyme?), easy copies: many pairs share only an unstressed ending (tikka–lusikka, ikkuna–muna, simpukka–haarukka), so a child cannot know the expected answer. See 9.

## 8. Checks

`check.js`: 40 themes, 241 activities, 0 faults (strand order, all four strands in each theme, months in order, each page once, titles once, copies in order, types under their points, metaTitle ≤ 60, metaDescription 120–160, all 129 lines). `draft-defs.js --loc=fi --repeat --routines` in report mode: the only refusals are the sibling types that have no Finnish page yet. The pictures of the live pages were looked at on contact sheets on 2026-12-24.

Facts and their sources: `stage-p/fi/adapt-themes/SOURCES.md`.

## 9. Unsure

- **K-352, live pages, proposal for the defect queue:** in Finnish a rhyme sounds alike from the first vowel on (hana–kana, paita–aita). The easy copies ask about pairs such as tikka–lusikka, ikkuna–muna and simpukka–haarukka, where one adult says yes and the next says no. The pairs should be only full rhymes and clear non-rhymes. The theme year does not use the type.
- **K-641 Easter** counts crosses as decorations: worth a look in the defect queue.
- **K-344** asks the child to copy words; the activity tells the adult that three- to five-year-olds only point and draw.
- **July:** the theme Kesäpäivystys has the month July; the assembler has not met July in another language.
- **Songs:** that "Karhu nukkuu", "Piiri pieni pyörii" and "Jänis istui maassa" are free was not confirmed in a printed source; only titles are named.
- **Safe distances and ice:** no figures are given to children; the 5 cm of ice was not confirmed and is not written.
- **Uimapukusääntö:** the rule is named in a slide set of Väestöliitto that points to the THL guide Tunne- ja turvataitoja lapsille; the guide itself was not opened.
