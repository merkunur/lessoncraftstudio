/**
 * fi.math-2.js: the Finnish pages of 40 worksheet types that exist in another language (batch fi-math-2, Daily Teaching System, 2026-12-24):
 * matematiikka, 2. and 3. luokka. Page code: _fi-math-2-{luvut,laskut,raha,mitat,yksikot,murto,geo,data,ohjelma}.js, kit _fi-math-2-kit.js.
 * GOAL: the class of the page and what the child learns to do. G1-440 (number bonds of 100) already prints in Finnish: only its class and goal are set.
 */
'use strict';
const K = require('./_fi-math-2-kit.js');
const PAGES = Object.assign({}, ...[require('./_fi-math-2-luvut.js'), require('./_fi-math-2-laskut.js'), require('./_fi-math-2-raha.js'), require('./_fi-math-2-mitat.js'), require('./_fi-math-2-yksikot.js'), require('./_fi-math-2-murto.js'), require('./_fi-math-2-geo.js'), require('./_fi-math-2-data.js'), require('./_fi-math-2-ohjelma.js')].map((m) => m.PAGES));
const GOAL = {
  'G2-967': ['7-9', "Lukea ja piirtää kuutiorakennuksen suunnitelma ylhäältä katsottuna."],
  'G2-964': ['7-9', "Piirtää neliö, suorakulmio ja kolmio ruutupaperille ja nimetä ne."],
  'G2-940': ['7-9', "Käyttää taulukon ja diagrammin sanoja ja keksiä niistä kysymyksiä."],
  'G2-971': ['7-9', "Tehdä kyselystä pylväsdiagrammi ja kertoa, mitä se näyttää."],
  'G2-973': ['7-9', "Käyttää sanoja summa, erotus, kertoja, kerrottava ja tulo oikein."],
  'G2-841': ['7-9', "Ymmärtää, että osat pienenevät, kun kokonaisuus jaetaan useampaan osaan."],
  'G2-633': ['7-9', "Laskea, kuinka kauan jokin kestää ja milloin se alkaa tai päättyy."],
  'G2-637': ['7-9', "Arvioida ja mitata pituuksia metreinä ja senttimetreinä."],
  'G2-632': ['7-9', "Verrata, lukea ja laskea painoja kilogrammoina."],
  'G2-631': ['7-9', "Laskea rahaa, ostosten hintoja ja vaihtorahaa."],
  'G2-970': ['7-9', "Muuntaa eurot senteiksi ja tunnit minuuteiksi ja takaisin."],
  'G2-962': ['7-9', "Kulkea kartalla ohjeen mukaan ja kertoa reitti toiselle."],
  'G2-167': ['7-9', "Kirjoittaa robotille ohjelma, ajaa se ja korjata virhe."],
  'G3-282': ['8-10', "Ymmärtää, että tuhat on 10 sataa, 100 kymmentä tai 1 000 ykköstä."],
  'G3-283': ['8-10', "Lukea ja kirjoittaa lukuja tuhanteen asti ja löytää ne lukusuoralta."],
  'G3-633': ['8-10', "Laskea päässä täysillä sadoilla ja kymmenillä."],
  'G3-171': ['8-10', "Tietää, mitä kukin numero nelinumeroisessa luvussa kertoo."],
  'G3-291': ['8-10', "Selittää allekkain laskemisen vaiheet ja löytää laskusta virhe."],
  'G3-292': ['8-10', "Tarkistaa vastaus laskemalla vastakkaisella laskutoimituksella."],
  'G3-297': ['8-10', "Tuntea neljän laskutoimituksen sanat ja kirjoittaa lasku niiden avulla."],
  'G3-636': ['8-10', "Kertoa kaksinumeroinen luku osissa: ensin kymmenet, sitten ykköset."],
  'G3-989': ['8-10', "Laskea kertolasku allekkain ja käyttää muistinumeroa."],
  'G3-853': ['8-10', "Laskea oikeassa järjestyksessä: sulut, kerto- ja jakolasku, muut laskut."],
  'G3-008': ['8-10', "Näyttää kertolasku välineillä, kuvana, sanoina ja laskuna."],
  'G3-632': ['8-10', "Tehdä pieni tutkimus ja näyttää sen tulokset pylväsdiagrammina."],
  'G3-183': ['8-10', "Lukea ja täydentää taulukko, jossa on rivejä, sarakkeita ja summia."],
  'G3-850': ['8-10', "Lukea bussin aikataulua ja laskea, kuinka kauan matka kestää."],
  'G2-154': ['8-10', "Laskea yhteen ja vähentää murtolukuja, joilla on sama nimittäjä."],
  'G3-640': ['8-10', "Kirjoittaa ja lukea hintoja ja pituuksia desimaalipilkun avulla."],
  'G3-181': ['8-10', "Laskea hintoja allekkain niin, että pilkku tulee pilkun alle."],
  'G3-641': ['8-10', "Arvioida ostosten hinta pyöristämällä täysiin euroihin."],
  'G3-638': ['8-10', "Mitata ja piirtää janoja millimetrin tarkkuudella."],
  'G3-176': ['8-10', "Valita pituuden yksikkö ja muuntaa pituuksia yksiköstä toiseen."],
  'G3-639': ['8-10', "Ymmärtää, että kilometri on 1 000 metriä, ja laskea matkoja."],
  'G3-294': ['8-10', "Arvioida ja punnita esineitä ja muuntaa grammoja kilogrammoiksi ja takaisin."],
  'G3-180': ['8-10', "Muuntaa ja laskea tilavuuksia: litra, desilitra, senttilitra, millilitra."],
  'G2-963': ['8-10', "Tunnistaa, nimetä ja piirtää piste, jana ja suora."],
  'G3-210': ['8-10', "Ohjelmoida robotti perille, ajaa ohjelma ja verrata ohjelmia."],
  'G3-182': ['8-10', "Piirtää kuvio ohjeen mukaan ja kirjoittaa itse tarkka ohje."],
};
module.exports = Object.fromEntries(Object.entries(GOAL).map(([id, [age, goal]]) => [id, K.entry(PAGES[id], age, goal)]));
module.exports['G1-440'] = { chain: K.chain('7-9', "Löytää luvulle pari, jonka kanssa siitä tulee yhteensä 100.") };
