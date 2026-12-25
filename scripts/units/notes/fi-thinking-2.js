'use strict';
/**
 * Opettajan muistiinpanot, ajattelutaidot 2. luokka: päättele, kokeile ja kerro (Daily Teaching System, 2026-12-25). Ks. fi-math-2a.js.
 */
module.exports = {
  loc: 'fi',
  points: {
    '2:find-differences': {
      title: 'Etsi virheet ja kerro, mikä on erilaista',
      objective: 'Oppilas vertaa kahta kuvaa järjestelmällisesti ja kirjoittaa eroista selviä lauseita.',
      routine: 'Laita tarjottimelle kymmenen esinettä. Luokka katsoo sitä puoli minuuttia, sulkee silmänsä, ja sinä siirrät, käännät tai poistat kolme. Mikä muuttui? Kertokaa se niin tarkasti, ettei kukaan voi erehtyä: ei ”sakset”, vaan ”sakset ovat kääntyneet”. Seuraavaksi pari järjestää tarjottimen toiselle parille.',
      note: {
        mistake: 'Katse hyppii kuvasta toiseen, ja kolmen löydön jälkeen etsiminen lopahtaa. Lauseeksi kirjoitetaan pelkkä sana aurinko, eikä lukija tiedä, mitä sille tapahtui.',
        words: 'Anna katseelle reitti: ”Tutki ensin taivas vasemmalta oikealle, sitten maa.” Lauseesta: ”Mikä? Mitä sille on tapahtunut?”',
        watch: 'Arkilla on kaksi kuvaparia, ja kummassakin on viisi eroa. Onko oppilaalla tapa pitää kirjaa löydöistä? Kirjoitusarkilla sanat ovat valmiina laatikoissa: verbi ja substantiivi yhdistetään lauseeksi kuvasta 2.',
      },
    },
    '2:logic-grid': {
      title: 'Kolme vihjettä, yksi vastaus',
      objective: 'Oppilas merkitsee vihjeet ruudukkoon ja päättelee poissulkemalla, kenellä on mikäkin.',
      routine: 'Kolme oppilasta seisoo edessä, ja jokaisella on selän takana eri esine: pallo, kirja tai kynä. Anna vihjeitä: ”Leolla ei ole palloa. Sofialla on kynä.” Luokka täyttää taululle ruudukon: V siihen, mikä ei käy, ja O siihen, mikä on varmaa. Milloin viimeinen vastaus selviää ilman vihjettä?',
      note: {
        mistake: 'Kun oppilas on löytänyt varman parin, hän ei merkitse V:tä saman rivin ja sarakkeen muihin ruutuihin. Hän jää odottamaan lisää vihjeitä, vaikka vastaus on jo näkyvissä.',
        words: 'Jokaisen O:n jälkeen: ”Voiko kenelläkään muulla olla koira? Voiko Eelillä olla vielä jokin toinen eläin? Merkitse niihin V.”',
        watch: 'Arkilla O tarkoittaa oikein ja V väärin. Kerro se oppilaille ja käytä samoja kirjaimia myös taululla. Pyydä vastaukseen perustelu, joka alkaa sanalla koska.',
      },
    },
    '2:logic-grid#kylla-ei-vai-jompikumpi': {
      title: 'Kyllä, ei vai jompikumpi?',
      objective: 'Oppilas tulkitsee kyllä-, ei- ja jompikumpi-vihjeitä ja tarkistaa väitteitä valmiista ruudukosta.',
      routine: 'Piilota nappi yhteen kolmesta mukista: punaiseen, siniseen tai keltaiseen. Anna vihje: ”Se on punaisessa tai sinisessä.” Minkä mukin voi heti kääntää nurin? Harjoitelkaa kolmella vihjeellä ja pyytäkää sitten oppilaita keksimään omia. Lopuksi luette väitteen, ja luokka vastaa peukalolla: totta vai tarua?',
      note: {
        mistake: 'Vihje ”omena tai kiivi” luetaan niin, että molemmat ovat totta. Oppilas merkitsee kaksi O:ta, vaikka vihjeen hyöty on siinä, että kolmas vaihtoehto karsiutuu.',
        words: 'Kysy, mitä vihje poistaa: ”Jos Leolla on omena tai kiivi, mitä hänellä ei varmasti ole? Merkitse siihen V.”',
        watch: 'Totta vai tarua -arkilla ruudukko on jo ratkaistu, ja sitä vain luetaan. Kieltolauseet ovat vaikeimpia: ”Onnilla ei ole norsua” on totta, kun ruudussa on V. Lukekaa yksi sellainen yhdessä.',
      },
    },
    '2:find-all-combinations': {
      title: 'Pipot ja kintaat: löydä kaikki tavat',
      objective: 'Oppilas etsii kaikki yhdistelmät järjestyksessä ja perustelee, ettei yhtään puutu.',
      routine: 'Hae naulakosta kolme pipoa ja kahdet kintaat. Montako erilaista asua niistä saa? Asetelkaa ne pöydälle pareiksi ja piirtäkää jokainen asu taululle. Ensin satunnaisesti, sitten niin, että pipo pysyy samana ja kintaat vaihtuvat. Kummalla tavalla on helpompi olla varma, että kaikki löytyivät?',
      note: {
        mistake: 'Yhdistelmiä keksitään sieltä täältä, ja sama asu tulee kahteen kertaan. Jäätelöissä päärynä ja omena lasketaan eri vaihtoehdoksi kuin omena ja päärynä.',
        words: 'Pidä yksi paikallaan: ”Ota ruskea pipo ja käytä kaikki kintaat sen kanssa. Vasta sitten vaihda pipo.” Lopuksi: ”Mistä tiedät, että kaikki ovat tässä?”',
        watch: 'Tyhjäksi jäävä ruutu ei ole vihje siitä, että jotain puuttuu, ja se kannattaa sanoa etukäteen. Haastavammalla arkilla on kolme vaatetta, ja määrä kirjoitetaan myös kertolaskuna.',
      },
    },
    '2:guess-and-check': {
      title: 'Arvaa, kokeile ja korjaa',
      objective: 'Oppilas tekee arvauksen, tarkistaa sen tehtävän tiedoilla ja päättää, mihin suuntaan arvausta korjataan.',
      routine: 'Ajattele lukua sadan alapuolelta. Luokka arvaa, ja vastaat vain ”liian suuri” tai ”liian pieni”. Kirjoittakaa jokainen arvaus taululle: miten seuraava valitaan? Ratkaiskaa sitten napeilla: pihalla on viisi eläintä, kanoja ja lehmiä, ja jalkoja on neljätoista. Montako kumpaakin on?',
      note: {
        mistake: 'Väärä arvaus pyyhitään pois, ja sen mukana katoaa tieto. Toinen oppilas sovittaa vain toisen ehdon: eläimiä on oikea määrä, mutta jalat jäävät laskematta.',
        words: 'Pidä arvaus näkyvissä: ”Jalkoja tuli liikaa. Pitääkö lehmiä olla enemmän vai vähemmän? Muuta yhtä asiaa kerrallaan.”',
        watch: 'Neljä riviä on varattu kokeiluille, eikä kaikkia tarvita. Se, joka osuu heti oikeaan, tarkistaa silti molemmat tiedot. Kehu perustellusta korjauksesta, ei onnenkantamoisesta.',
      },
    },
    '2:ask-and-write-story-problems': {
      title: 'Mitä voit laskea? Keksi oma tehtävä',
      objective: 'Oppilas erottaa, mihin kysymyksiin tilanne antaa vastauksen, ja keksii itse sanallisen tehtävän.',
      routine: 'Näytä luokalle kuva torista tai pihasta ja kirjoita alle kaksi lukua, joista voi laskea jotain. Parit keksivät kysymyksiä kahteen pinoon: tähän voi vastata, tähän ei voi. Lukekaa ne ääneen ja miettikää, mikä tieto puuttuu toisen pinon kysymyksistä. Parhaat kirjoitetaan luokan omaan tehtäväkirjaan.',
      note: {
        mistake: 'Oppilas vastaa kaikkeen, vaikka tieto puuttuu: marjojen paino ”lasketaan” niiden määrästä. Omasta tehtävästä unohtuu kysymys, ja jäljelle jää pelkkä tarina.',
        words: 'Pyydä näyttämään: ”Missä kohdassa tekstiä se kerrotaan?” Omasta tehtävästä: ”Mitä haluat kaverin selvittävän? Kirjoita se kysymyksenä.”',
        watch: 'Annetaan tehtävä parin ratkaistavaksi: silloin kirjoittaja huomaa itse, puuttuiko jotain. Oikeinkirjoitus voi odottaa. Tarkista ensin, että luvuilla voi laskea ja että vastaus on järkevä.',
      },
    },
  },
};
