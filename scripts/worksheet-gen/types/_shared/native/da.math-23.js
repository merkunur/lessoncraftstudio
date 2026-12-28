/**
 * da.math-23.js: the Danish pages of 45 worksheet types that exist in another language (batch da-math-23, Daily Teaching System, 2026-12-28):
 * matematik in 2. and 3. klasse, with the thinking pages of these years. Page code: _da-math-23-{tal,regn,regn2,penge,maal,enheder,geo,program,data,taenk,nye}.js,
 * kit _da-math-23-kit.js, drawings _da-math-23-art.js (coins and notes at their real relative size). GOAL: the class of the page and what the child learns to do.
 * The four new types G2-201, G2-200, G3-245 and G3-244 stand in the same page files. Gate: qa/verify-da-math-23.js.
 */
'use strict';
const K = require('./_da-math-23-kit.js');
const PAGES = Object.assign({}, ...[require('./_da-math-23-tal.js'), require('./_da-math-23-regn.js'), require('./_da-math-23-regn2.js'), require('./_da-math-23-penge.js'), require('./_da-math-23-maal.js'), require('./_da-math-23-enheder.js'), require('./_da-math-23-geo.js'), require('./_da-math-23-program.js'), require('./_da-math-23-data.js'), require('./_da-math-23-taenk.js'), require('./_da-math-23-nye.js')].map((m) => m.PAGES));
const GOAL = {
  'G2-635': ['7-9', 'Regne det samme regnestykke på flere måder og fortælle om dem.'],
  'G2-967': ['7-9', 'Læse en byggetegning, bygge efter den og tegne sin egen.'],
  'G2-964': ['7-9', 'Tegne kvadrater, rektangler og trekanter i tern med en lineal.'],
  'G2-940': ['7-9', 'Finde tal i en tabel og stille sine egne spørgsmål til den.'],
  'G2-971': ['7-9', 'Spørge andre, tælle svarene og fortælle, hvad et diagram viser.'],
  'G2-633': ['7-9', 'Gætte, hvor lang tid noget tager, og måle det med et stopur.'],
  'G2-637': ['7-9', 'Gætte en længde og måle den i meter og centimeter bagefter.'],
  'G2-632': ['7-9', 'Veje ting i kilo og sammenligne, hvad der er tungest.'],
  'G2-147': ['7-9', 'Måle op i liter og deciliter og bruge det i en opskrift.'],
  'G2-631': ['7-9', 'Betale med sedler og regne ud, hvor mange penge man får tilbage.'],
  'G2-962': ['7-9', 'Følge en vej på et kort og forklare, hvordan man går.'],
  'G2-167': ['7-9', 'Skrive et program til en robot og finde en fejl i det.'],
  'G2-943': ['7-9', 'Finde alle måder at sætte ting sammen på uden at glemme nogen.'],
  'G2-002': ['7-9', 'Løse en opgave ved at gætte, prøve efter og rette sit gæt.'],
  'G2-961': ['7-9', 'Se, hvad man kan regne ud, og skrive sin egen regnehistorie.'],
  'G3-282': ['8-10', 'Bygge tusind af hundreder og tiere og fylde op til 1.000.'],
  'G3-283': ['8-10', 'Læse og skrive tal til 1.000 og vise dem med hundreder og tiere.'],
  'G3-633': ['8-10', 'Lægge til og trække fra med hundreder og tiere i hovedet.'],
  'G3-195': ['8-10', 'Læse og skrive tiendedele som brøk og som decimaltal.'],
  'G3-196': ['8-10', 'Aflæse et termometer og sammenligne plusgrader og minusgrader.'],
  'G3-649': ['8-10', 'Dele tal op, skrive mellemregninger og nå frem til svaret.'],
  'G3-291': ['8-10', 'Forklare trinnene i et regnestykke og finde fejlen i andres.'],
  'G3-292': ['8-10', 'Tjekke et minusstykke ved at regne tilbage med plus.'],
  'G3-636': ['8-10', 'Gange et tocifret tal ved at dele det op i tiere og enere.'],
  'G3-008': ['8-10', 'Vise det samme gangestykke med tegning, plus, gange og historie.'],
  'G3-990': ['8-10', 'Vælge den måde at regne på, der passer bedst til opgaven.'],
  'G3-297': ['8-10', 'Kende ordene sum, forskel, produkt og kvotient og bruge dem.'],
  'G3-632': ['8-10', 'Gå fra et spørgsmål til en tabel, et søjlediagram og et svar.'],
  'G3-183': ['8-10', 'Aflæse og udfylde en tabel, hvor man skal se på to ting.'],
  'G3-288': ['8-10', 'Gætte på et forsøg, prøve det og sammenligne med sit gæt.'],
  'G2-841': ['8-10', 'Forstå, at delene bliver mindre, når der bliver flere af dem.'],
  'G3-640': ['8-10', 'Læse og skrive kommaet i priser og længder rigtigt.'],
  'G3-181': ['8-10', 'Lægge priser sammen under hinanden med komma under komma.'],
  'G3-641': ['8-10', 'Lave et overslag med hele tiere og se, om der er penge nok.'],
  'G3-638': ['8-10', 'Måle og tegne linjestykker præcist i millimeter.'],
  'G3-176': ['8-10', 'Vælge en enhed til en længde og lave den om til en anden.'],
  'G3-639': ['8-10', 'Forstå, hvor langt en kilometer er, og regne med ture.'],
  'G3-294': ['8-10', 'Gætte, veje og regne med gram og kilogram.'],
  'G3-180': ['8-10', 'Lave liter, deciliter og centiliter om og regne med dem.'],
  'G2-963': ['8-10', 'Kende forskel på punkt, linjestykke og linje og tegne dem.'],
  'G3-850': ['8-10', 'Læse en køreplan og regne ud, hvor lang tid en tur tager.'],
  'G3-006': ['8-10', 'Vælge en strategi, der passer til opgaven, og vise løsningen.'],
  'G3-646': ['8-10', 'Finde alle muligheder med en tabel og et tælletræ.'],
  'G3-007': ['8-10', 'Undersøge med eksempler, om noget altid er rigtigt.'],
  'G3-290': ['8-10', 'Finde på en historie, der passer til et regnestykke.'],
};
module.exports = Object.fromEntries(Object.entries(GOAL).map(([id, [age, goal]]) => [id, K.entry(PAGES[id], age, goal)]));
