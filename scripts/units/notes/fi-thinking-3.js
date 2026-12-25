'use strict';
/**
 * Opettajan muistiinpanot, ajattelutaidot 3. luokka: strategioita ja pulmia (Daily Teaching System, 2026-12-25).
 */
module.exports = {
  loc: 'fi',
  points: {
    '3:two-attribute-sort': {
      title: 'Lajittele kahteen ympyrään',
      objective: 'Oppilas lajittelee kuvat kahden ehdon mukaan ja löytää oikean paikan myös kuvalle, joka täyttää molemmat tai ei kumpaakaan.',
      routine: 'Laskekaa lattialle kaksi hyppynarua ympyröiksi niin, että ne menevät osittain päällekkäin. Toinen on ”vihreää yllä”, toinen ”lempiaine liikunta”. Jokainen kävelee omaan kohtaansa. Kuka seisoo keskellä ja kuka ulkona? Vaihtakaa ehdot luokan toiveiden mukaan. Mitä tapahtuu, jos kukaan ei sovi keskelle: ovatko ympyrät silloin oikein piirretty?',
      note: {
        mistake: 'Molempiin sopiva kuva kirjoitetaan kahteen paikkaan, kerran kumpaankin ympyrään. Ulkopuolelle jääviä pidetään virheinä, ja ne pakotetaan jompaankumpaan.',
        words: 'Kaksi kysymystä jokaisesta kuvasta: ”Onko se antilooppi? Onko se iso? Kaksi kyllää vie keskelle, kaksi eitä ulos.”',
        watch: 'Sama eläin on arkilla sekä isona että pienenä, joten iso tarkoittaa kuvan kokoa eikä sitä, millainen eläin on luonnossa. Sano se ennen aloittamista. Kun oppilas on valmis, pyydä lause: ”Kaikki, jotka ovat keskellä, ovat…”',
      },
    },
    '3:logic-grids': {
      title: 'Päättelypulma kuudella vihjeellä',
      objective: 'Oppilas sulkee vihjeiden avulla pois vaihtoehtoja, merkitsee päättelynsä ruudukkoon ja perustelee ratkaisun.',
      routine: 'Neljä oppilasta saa kukin kortin selän taakse. Kerro vihjeitä: Veralla ei ole kissaa, Oskarilla ei ole koiraa. Luokka täyttää isoa ruudukkoa taululla: V, kun ei voi olla, O, kun on pakko olla. Mitä muuta yksi O paljastaa samalla rivillä ja sarakkeessa? Nopeat ryhmät laativat lopuksi oman pulman kolmelle nimelle ja testaavat sen.',
      note: {
        mistake: 'Oppilas arvaa ensimmäisen sopivan ja kirjoittaa loput sen mukaan. Kun O on löytynyt, rivin ja sarakkeen muihin ruutuihin ei muisteta merkitä V:tä, ja päättely pysähtyy.',
        words: 'Pyydä perustelu joka merkille: ”Mikä vihje kertoi tämän?” Kun ollaan jumissa: ”Millä rivillä on enää yksi tyhjä ruutu?”',
        watch: 'Arkilla O tarkoittaa oikein ja V väärin. Kirjoita merkit taulun reunaan, jotta kukaan ei sekoita niitä nollaan tai väkäseen. Toisessa pulmassa jokaisella on kaksi kuvaa, ja vihjeet yhdistävät ne: siihen riittää yksi pari kerrallaan. Kaikkien ei tarvitse ehtiä molempia.',
      },
    },
    '3:latin-square-sudoku': {
      title: 'Iso kuvasudoku',
      objective: 'Oppilas päättelee kuvan paikan rivin, sarakkeen ja laatikon avulla ilman arvaamista.',
      routine: 'Ratkaiskaa ensin yksi ruutu yhdessä ja puhukaa jokainen askel ääneen: tällä rivillä puuttuvat koira ja lokki, tässä sarakkeessa lokki on jo, siis koira. Sen jälkeen parit jatkavat säännöllä, että kuvaa ei saa piirtää ennen kuin toinen on hyväksynyt perustelun. Leikatkaa kuvat alareunasta irti tai käyttäkää pieniä kirjaimia piirtämisen sijasta.',
      note: {
        mistake: 'Rivi ja sarake tarkistetaan, laatikko unohtuu. Ruutu täytetään, vaikka siihen sopisi vielä kaksi kuvaa, ja virhe huomataan vasta lopussa.',
        words: 'Kysy järjestyksessä: ”Mitkä kuvat ovat jo rivillä? Sarakkeessa? Laatikossa? Mikä jää yli?”',
        watch: 'Aloittaako oppilas täysimmästä rivistä vai vasemmasta yläkulmasta? Hyvä aloituspaikka on puolet ratkaisusta. Kun jokin menee ristiin, palatkaa viimeiseen varmaan ruutuun sen sijaan, että pyyhitte kaiken. Kuvien piirtäminen saa olla pelkkä merkki.',
      },
    },
    '3:magic-squares': {
      title: 'Taikaneliöt',
      objective: 'Oppilas täydentää taikaneliön niin, että jokaisen rivin ja sarakkeen summa on taikaluku.',
      routine: 'Antakaa ryhmälle lappuina luvut 1–9 ja tyhjä kolmen kertaa kolmen ruudukko. Tavoite: joka rivillä viisitoista. Saatteko myös sarakkeet täsmäämään? Kokeilkaa hetki ennen arkkia, niin arvostus kasvaa. Näyttäkää sitten, että valmiista neliöstä saa uuden: vaihtakaa kaksi riviä keskenään tai lisätkää jokaiseen lukuun kymmenen. Mikä on taikaluku nyt?',
      note: {
        mistake: 'Oppilas aloittaa ruudusta, jonka rivillä ja sarakkeessa on kaksi aukkoa, ja arvaa. Osa tarkistaa vain rivit.',
        words: 'Etsi helppo paikka: ”Missä rivissä tai sarakkeessa on jo kaksi lukua? Paljonko puuttuu viidestätoista?”',
        watch: 'Neliössä jokainen uusi luku avaa seuraavan, joten järjestys ratkaisee. Kun kymmenen lisätään yhdeksään lukuun, taikaluku kasvaa kolmellakymmenellä. Ketkä huomaavat syyn laskematta kaikkea uudestaan? Oman taikaneliön keksiminen sopii hyvin nopeille.',
      },
    },
    '3:choose-a-strategy': {
      title: 'Valitse strategia: piirrä, kokeile, tee taulukko',
      objective: 'Oppilas valitsee pulmaan sopivan strategian, ratkaisee tehtävän ja kertoo, miksi tapa toimi.',
      routine: 'Ripusta seinälle neljä strategiaa: piirrä kuva, kokeile ja korjaa, tee taulukko, aloita lopusta. Lue pulma: polun varrella on kuusi penkkiä, väli on neljä metriä. Ryhmä valitsee strategian ja asettuu sen alle, mutta samaa pulmaa saa yrittää usealla tavalla. Verratkaa: kuka pääsi perille helpoimmin, ja kuka vaihtoi tapaa kesken?',
      note: {
        mistake: 'Oppilas kertoo tekstin luvut keskenään ja saa kuudesta penkistä 24 metriä: välejä on kuitenkin vain viisi. Kokeillessaan hän ei kirjoita yrityksiä muistiin ja toistaa samoja.',
        words: 'Ennen laskemista: ”Miltä tilanne näyttää? Piirrä se nopeasti.” Kokeillessa: ”Tuliko liikaa vai liian vähän? Mihin suuntaan muutat lukua?”',
        watch: 'Mikään strategia ei ole väärä, jos se johtaa oikeaan vastaukseen. Tärkeämpää on, että oppilas osaa vaihtaa, kun ensimmäinen ei toimi. Kysy vastauksesta aina: voiko näin olla? Omarin virhe haastavammalla arkilla on sama puiden välien pulma.',
      },
    },
    '3:count-all-possibilities': {
      title: 'Kaikki vaihtoehdot taulukkona ja puuna',
      objective: 'Oppilas löytää kaikki vaihtoehdot järjestelmällisesti taulukon tai puukaavion avulla.',
      routine: 'Avatkaa jäätelökioski: kolme makua ja kaksi kastiketta. Montako erilaista annosta, jos otetaan yksi maku ja yksi kastiketta? Ensin jokainen luettelee mitä mieleen tulee, sitten kootaan puukaavio taululle. Mitä listoista puuttui, mikä oli kahdesti? Lopuksi jokainen saa kolme numerokorttia ja etsii niistä kaikki kaksinumeroiset luvut.',
      note: {
        mistake: 'Vaihtoehtoja luetellaan sattumanvaraisesti, joten osa toistuu ja osa puuttuu. Puukaavion toisella tasolla käytetään samaa korttia uudestaan, vaikka se on jo käytetty.',
        words: 'Pidä yksi kiinni: ”Aloita kakkosella. Mitkä kaikki voivat tulla sen perään? Kun ne on lueteltu, siirry seuraavaan.”',
        watch: 'Kun sama numero saa toistua, lukuja tulee yhdeksän, muuten kuusi. Osaako oppilas sanoa, mistä ero johtuu? Haastavamman arkin ottelutehtävässä pelipari lasketaan vain kerran: Onni vastaan Leo on sama ottelu kuin Leo vastaan Onni.',
      },
    },
    '3:always-sometimes-never': {
      title: 'Aina, joskus vai ei koskaan?',
      objective: 'Oppilas kokeilee väitettä esimerkeillä ja perustelee, pitääkö se paikkansa aina, joskus vai ei koskaan.',
      routine: 'Kolme kulmaa: aina, joskus, ei koskaan. Lue väite: ”Kun lasken yhteen kaksi parillista lukua, summa on parillinen.” Jokainen valitsee kulman, ja kulmat etsivät viidessä minuutissa esimerkkejä, joilla muut voi saada vaihtamaan paikkaa. Yksi sopimaton esimerkki riittää kumoamaan sanan aina. Jatkakaa väitteillä, joita oppilaat keksivät itse.',
      note: {
        mistake: 'Kolme sopivaa esimerkkiä riittää oppilaalle sanaan aina. Toinen valitsee joskus, koska ei ole varma, vaikka sanaa pitäisi perustella kahdella erilaisella esimerkillä.',
        words: 'Yllytä etsimään: ”Löydätkö yhdenkin luvun, jolla se ei toimi? Kokeile nollaa, isoa lukua ja paritonta.”',
        watch: 'Sanaa aina ei voi todistaa vain esimerkeillä. Auta oppilasta sanomaan syy: parittomaan lukuun lisätään yksi, joten pariton jäännös saa parin. Kuukausi, jossa on 30 päivää, on hyvä esimerkki sanasta joskus, sillä siihen löytyy helposti molempia.',
      },
    },
    '3:invent-word-problems': {
      title: 'Keksi laskusta oma tehtävä',
      objective: 'Oppilas keksii laskuun sopivan tarinan ja kysymyksen ja vastaa siihen kokonaisella lauseella.',
      routine: 'Kirjoita taululle vain 40 : 5. Mistä tämä voisi kertoa? Kerätkää suullisesti viisi eri tilannetta: karkkeja, joukkueita, viikkoja. Sitten jokainen kirjoittaa oman tehtävänsä, vaihtaa sen parin kanssa ja ratkaisee saamansa. Pari palauttaa tarinan, jos siitä puuttuu kysymys tai tieto. Parhaat kootaan luokan omaksi tehtäväkirjaksi.',
      note: {
        mistake: 'Tarinassa on oikeat luvut mutta väärä tapahtuma: karkit syödään eikä jaeta. Kysymys unohtuu, tai siinä kysytään jo kerrottua asiaa.',
        words: 'Aloita lopusta: ”Mitä haluat, että kaveri laskee? Kirjoita kysymys ensin ja tarina sen eteen.”',
        watch: 'Samasta jakolaskusta syntyy kaksi erilaista tarinaa, jakaminen ja ryhmiin laittaminen. Haastavammalla arkilla pyydetään molemmat. Kirjoittaminen on osalle raskasta: anna sanella tai piirtää tarina, sillä tavoite on laskun ja tilanteen vastaavuus.',
      },
    },
  },
};
