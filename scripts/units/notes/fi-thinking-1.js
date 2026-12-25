'use strict';
/** Opettajan muistiinpanot, ajattelutaidot ja ongelmanratkaisu, 1. luokka (Daily Teaching System, 2026-12-25). */
module.exports = {
  loc: 'fi',
  points: {
    '1:find-the-differences': {
      title: 'Etsi virheet järjestelmällisesti',
      objective: 'Oppilas vertaa kahta kuvaa alue kerrallaan ja löytää kaikki erot, silloinkin kun niiden määrää ei kerrota.',
      routine: 'Kaksi oppilasta seisoo vastakkain ja painaa mieleen toistensa ulkoasun. Toinen kääntyy, ja toinen muuttaa kolme asiaa: hiha ylös, solki auki, sukka alas. Mitä muuttui? Puhukaa siitä, miten katsoitte: ylhäältä alas vai sieltä täältä? Oppilaat kokeilevat uudelleen yhteisellä katsomisjärjestyksellä.',
      note: {
        mistake: 'Oppilas hyppii kuvasta toiseen ja löytää saman eron kahdesti. Hän lopettaa, kun helpot on löydetty, sillä ensimmäinen arkki ei kerro, montako niitä on. Peilikuvassa erot haetaan samalta puolelta, vaikka puoli vaihtuu.',
        words: 'Ehdota järjestystä: ”Peitä kuva paperilla ja paljasta yksi rivi kerrallaan.” Lopuksi: ”Mistä tiedät, ettei virheitä ole enempää?”',
        watch: 'Kiinnitä huomio tapaan, ei nopeuteen. Kuka sai järjestelmällisen tavan mukaansa toiselle arkille? Peilikuvan voi tarkistaa taittamalla paperin valoa vasten.',
      },
    },
    '1:mazes': {
      title: 'Lyhin reitti ja sotkeutuneet narut',
      objective: 'Oppilas suunnittelee reitin, laskee sen pituuden ja vertaa sitä toiseen reittiin ennen kuin valitsee lyhimmän.',
      routine: 'Rakentakaa liikuntasaliin tai käytävään ruudukko, jossa osa kulkuväylistä on suljettu tuoleilla. Kaksi oppilasta kävelee eri reitit samaan paikkaan, ja muut laskevat askeleet ääneen. Kumpi oli lyhyempi? Löytyykö vielä lyhyempi? Arkilla sama tehdään ensin sormella ja vasta sitten kynällä.',
      note: {
        mistake: 'Ensimmäinen reitti, joka vie perille, kelpaa, eikä toista kokeilla. Katupaloja laskiessa yksi pala jää väliin tai lasketaan kahdesti, varsinkin kulmissa. Jokaisessa palassa on yksi piste. Narutehtävässä sormi vaihtaa narua juuri risteyksessä.',
        words: 'Pyydä vertailua: ”Montako katupalaa tässä reitissä on? Kokeile vielä yksi reitti ennen kuin päätät.” Naruista: ”Kulje risteyksen yli suoraan.”',
        watch: 'Kahdella eri reitillä voi olla sama pituus: jos ne ovat yhtä lyhyet, molemmat ovat oikein. Perusteleeko oppilas valintansa luvulla vai sanooko hän, että se näyttää lyhyeltä?',
      },
    },
    '1:picture-analogies': {
      title: 'Kuvapulmat: mikä kuuluu tähän?',
      objective: 'Oppilas selittää, miten kaksi kuvaa liittyvät toisiinsa, ja valitsee samalla säännöllä kuvan toiseen pariin.',
      routine: 'Laita pöydälle iso ja pieni pallo ja niiden viereen iso kirja. Mikä tulee tyhjään paikkaan? Oppilas valitsee pienen kirjan eikä pientä kynää ja kertoo, miksi. Parit rakentavat luokan tavaroista oman pulman ja jättävät yhden paikan tyhjäksi. Toinen pari ratkaisee sen ja sanoo säännön ääneen.',
      note: {
        mistake: 'Oppilas valitsee kuvan, joka on hänestä hauska tai muistuttaa edellistä, ja unohtaa säännön. Tai koko on oikein, mutta asia on väärä: isolle kissalle pariksi pieni koira.',
        words: 'Sanokaa ensimmäinen pari ääneen kokonaisena lauseena: ”Iso kissa muuttuu pieneksi kissaksi. Mitä siis tapahtuu isolle autolle?”',
        watch: 'Oikea kuva voi olla arvaus. Kysy sääntöä: ”Mitä muuttui, mikä pysyi samana?” Jos oppilas osaa kertoa sen, hän osaa myös keksiä uuden pulman.',
      },
    },
    '1:picture-sudoku': {
      title: 'Kuvasudoku',
      objective: 'Oppilas päättelee sudokun tyhjän ruudun kuvan rivin, sarakkeen ja laatikon avulla.',
      routine: 'Teipatkaa lattialle neljä kertaa neljä ruutua ja ottakaa neljä erilaista tavaraa, kutakin neljä kappaletta. Täyttäkää valmiiksi ruudut, joista päättely alkaa. Oppilas saa laittaa tavaran vain, jos hän osaa sanoa: ”Tähän tulee kivi, koska rivillä on jo käpy, lehti ja kynä.” Muut näyttävät peukaloa.',
      note: {
        mistake: 'Oppilas katsoo vain riviä, ja sama kuva tulee sarakkeeseen kahdesti. Kun ruutuun sopisi kaksi kuvaa, hän arvaa toisen, ja virhe näkyy vasta lopussa.',
        words: 'Neuvo aloituspaikka: ”Etsi rivi, sarake tai laatikko, josta puuttuu enää yksi.” Epävarmasta ruudusta: ”Jos et vielä tiedä varmasti, jätä se ja palaa myöhemmin.”',
        watch: 'Kuva kannattaa merkitä ensin kevyesti alkukirjaimella, sillä piirtäminen hidastaa ajattelua. Kuka osaa kertoa, miksi muut kolme kuvaa eivät käy? Se on sudokun varsinainen taito.',
      },
    },
    '1:logic-picture-clues': {
      title: 'Kuvavihjeet: päättele, kuka omistaa mitä',
      objective: 'Oppilas käyttää vihjeitä yhdessä, sulkee vaihtoehtoja pois ja päättelee, mikä kuuluu kenellekin.',
      routine: 'Kolme oppilasta seisoo edessä, ja kolme hattua odottaa pöydällä. Lue vihje: ”Eetulla ei ole punaista hattua.” Mitä nyt tiedetään, mitä ei vielä? Vasta toinen vihje ratkaisee osan, kolmas loput. Merkitkää taululle ruudukkoon V (väärin), kun jokin on mahdotonta, ja O (oikein), kun se on varmaa.',
      note: {
        mistake: 'Ensimmäisen vihjeen jälkeen oppilas arvaa loput. Vihje, jossa kuva on yliviivattu, luetaan väärin päin: hänellä on se. Ruudukossa jää huomaamatta, että yksi varma tieto antaa neljä V-merkintää lisää.',
        words: 'Pysähtykää jokaisen vihjeen kohdalla: ”Mitä tästä tiedämme varmasti? Mitä emme vielä tiedä?” Kirjaimista: ”O: hänellä on tämä. V: hänellä ei ole tätä.”',
        watch: 'Pyydä lopuksi lukemaan kaikki vihjeet uudelleen ja vertaamaan niitä ratkaisuun. Moni pitää tehtävää valmiina, kun ruudukko on täynnä, vaikka yksi vihje ei pitäisikään paikkaansa.',
      },
    },
    '1:secret-code': {
      title: 'Salakirjoitus',
      objective: 'Oppilas purkaa salakirjoituksen avaimen avulla ja kirjoittaa itse viestin, jonka kaveri pystyy lukemaan.',
      routine: 'Piirrä taululle kissa, ankka, lumiukko ja apina. Mikä sana niistä syntyy, jos jokaisesta otetaan vain ensimmäinen äänne? K-A-L-A! Oppilaat ehdottavat kuvia seuraavaan sanaan. Sitten pari sopii oman avaimen kahdeksalle kirjaimelle ja lähettää toiselle parille lyhyen viestin.',
      note: {
        mistake: 'Merkit luetaan oikein, mutta sanan alku unohtuu ennen kuin loppu on purettu. Kuvan nimestä otetaan väärä äänne, jos oppilas kutsuu kuvaa eri nimellä kuin arkki.',
        words: 'Neuvo kirjoittamaan heti: ”Yksi merkki, yksi kirjain, ja kirjain paperille saman tien.” Oudosta sanasta: ”Lue ääneen. Onko tämä sana? Mitä merkkiä kannattaa katsoa uudelleen?”',
        watch: 'Oma viesti onnistui, jos kaveri sai sen auki ilman apua. Jos ei saanut, etsitään virhe yhdessä avaimesta tai viestistä. Lyhytkin viesti riittää, kun avain on yksiselitteinen.',
      },
    },
  },
};
