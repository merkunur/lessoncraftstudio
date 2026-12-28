/**
 * da.math-k1.js: the Danish pages of 36 worksheet types that exist in another language (batch da-math-k1, Daily Teaching System, 2026-12-28):
 * matematik in børnehaveklassen (0. klasse) and 1. klasse, with the memory game of the thinking lessons. Page code: _da-math-k1-{k-a,k-b,k-c,g1-a,g1-b}.js,
 * kit _da-math-k1-kit.js, drawings _da-math-k1-art.js (coins and notes at their real relative size). GOAL: the class of the page and what the child learns to do.
 * The two new types G1-182 and G1-181 stand in _da-math-k1-tal.js. Gate: qa/verify-da-math-k1.js.
 */
'use strict';
const K = require('./_da-math-k1-kit.js');
const PAGES = Object.assign({}, ...[require('./_da-math-k1-k-a.js'), require('./_da-math-k1-k-b.js'), require('./_da-math-k1-k-c.js'), require('./_da-math-k1-g1-a.js'), require('./_da-math-k1-g1-b.js')].map((m) => m.PAGES));
const GOAL = {
  'K-157': ['5-7', 'Tælle børnene i gruppen og fortælle, hvor mange de er.'],
  'K-088': ['5-7', 'Gøre en bevægelse det rigtige antal gange og tælle højt imens.'],
  'K-129': ['5-7', 'Forstå, at nul betyder tomt, ingen eller ikke flere tilbage.'],
  'K-161': ['5-7', 'Se på før og efter og fortælle, om der er kommet flere eller færre.'],
  'K-822': ['5-7', 'Finde den form, som bunden af en klods eller en ting laver.'],
  'K-153': ['5-7', 'Se på en tegning og bygge det samme med klodser.'],
  'K-154': ['5-7', 'Fortsætte et mønster med ting fra naturen og finde på sit eget.'],
  'K-958': ['5-7', 'Følge pile felt for felt og finde den vej, bien skal flyve.'],
  'K-955': ['5-7', 'Finde tal omkring sig og fortælle, hvad de bruges til.'],
  'K-087': ['5-7', 'Dele en hel i to lige store dele og kende en halv.'],
  'K-821': ['5-7', 'Løse en lille historie med tal og fortælle, hvordan man gjorde.'],
  'K-180': ['5-7', 'Gætte og måle længde med sine egne hænder og fødder.'],
  'K-956': ['5-7', 'Måle længde med klodser uden huller fra den ene ende til den anden.'],
  'K-135': ['5-7', 'Sammenligne, hvor tunge ting er, med en vægt med to skåle.'],
  'K-885': ['5-7', 'Sammenligne, hvor meget der er plads til, og måle det med kopper.'],
  'K-886': ['5-7', 'Fortælle, hvornår på dagen noget sker, og i hvilken rækkefølge.'],
  'K-137': ['5-7', 'Finde dagene i kalenderen og vide, hvad der kommer før og efter.'],
  'K-138': ['5-7', 'Sammenligne, hvor lang tid noget tager, og bruge længst og kortest.'],
  'K-823': ['5-7', 'Læse et billeddiagram og se, hvad der er flest eller færrest af.'],
  'K-160': ['5-7', 'Rykke en brik på et bræt med tal, lige så langt som terningen viser.'],
  'K-181': ['5-7', 'Bruge streger til at tælle slag og se, hvilket tal der kom flest gange.'],
  'K-139': ['5-7', 'Finde de mønter, der passer præcis til prisen.'],
  'K-768': ['5-7', 'Huske en række ting og finde ud af, hvad der er væk.'],
  'G1-988': ['6-8', 'Skrive tallene fra 0 til 9 tydeligt med ét tegn i hvert felt.'],
  'G1-673': ['6-8', 'Lægge nul til, trække nul fra og trække et tal fra sig selv.'],
  'G1-989': ['6-8', 'Fortælle, hvor en ting er, og finde en ting ud fra ord for steder.'],
  'G1-914': ['6-8', 'Kende fem rumlige figurer og fortælle, hvordan de ser ud.'],
  'G1-916': ['6-8', 'Bygge med terninger efter en model og finde ud af, hvor mange man bruger.'],
  'G1-674': ['6-8', 'Lægge to tal sammen på flere måder og fortælle, hvad man gjorde.'],
  'G1-677': ['6-8', 'Finde forskellen mellem to tal ved at tælle op.'],
  'G1-909': ['6-8', 'Gætte længder i meter og centimeter og måle dem bagefter.'],
  'G1-910': ['6-8', 'Måle og tegne med lineal i hele centimeter.'],
  'G1-911': ['6-8', 'Bruge en skålvægt til at finde ud af, hvad der er tungere eller lettere.'],
  'G1-912': ['6-8', 'Lave det samme beløb med forskellige mønter og sedler.'],
  'G1-671': ['6-8', 'Finde ud af, hvor mange penge man skal have tilbage.'],
  'G1-920': ['6-8', 'Styre en robot med beskederne frem, drej til højre og drej til venstre.'],
};
module.exports = Object.fromEntries(Object.entries(GOAL).map(([id, [age, goal]]) => [id, K.entry(PAGES[id], age, goal)]));
