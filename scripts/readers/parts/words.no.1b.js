'use strict';
/**
 * Words of batch 1b (39 lydrette småbøker, steg 2 to 14; 2026-12-21), added to words.no.js by parts.js. Every form a book or its
 * warm-up prints, by the steg of the book that needed it first; the gate computes the steg at which the word can be read.
 * PARSES: åpner and garasje (the vowel stays long before pn and sj). kalven and bølge need none: the v and the g are heard.
 * Left out on purpose, because spelling and sound differ: tung, ung, munn, bukse, sukker, plukke, lukke, nummer, lomme (u or o said another
 * way than the letter), middag, lørdag, også (a g nobody hears), Per and Yusuf, wok, mixer.
 */
module.exports = {
  WORDS: [
    // steg 2
    'limer', 'rimer', 'moro', 'da',
    // steg 3
    'tante', 'trener', 'rister', 'smelter',
    // steg 4
    'bie', 'bier', 'bien', 'våren', 'nabo',
    // steg 5
    'mu', 'ulven', 'stua', 'kluten', 'flua', 'fot', 'foten', 'kurv', 'fest', 'sofa', 'melk', 'melka',
    // steg 6
    'dører', 'løven', 'tiger', 'duk',
    // steg 7
    'pølsa', 'hule', 'hula', 'puter', 'lampe', 'juletre', 'pirat', 'hamster',
    // steg 8
    'lære', 'sykler', 'lykt', 'mørkt', 'refleksen', 'lyser', 'klær', 'våte', 'tørke', 'nyser', 'pynt',
    // steg 9
    'kø', 'løper', 'måler', 'måle', 'meter', 'hører',
    // steg 10
    'tomt', 'posen', 'storm', 'stormen', 'før',
    // steg 11
    'paradis', 'ett', 'rygg', 'ligge', 'bussen', 'plass', 'gammel', 'mann', 'mannen', 'trapp', 'hytte', 'vott', 'fjell',
    // steg 12
    'oppe', 'beina', 'kalven', 'lillesøster', 'bolle', 'bollen', 'speil', 'sløyfe',
    // steg 13
    'slangen', 'armer', 'klapper', 'vogna', 'bytter', 'åpner', 'lapp', 'synger', 'klassen', 'flink', 'gang', 'ringer',
    // steg 14
    'best', 'sjakk', 'sjakkmatt', 'flytter', 'brikke', 'skjuler', 'sjørøver', 'skjegg', 'skitten', 'dusje', 'æsj', 'sitte', 'andre', 'ville', 'bølge', 'skøytene', 'små', 'par', 'passer',
    'sjampo', 'garasje', 'skygge',
  ],
  NAMES: ['Ole', 'Sara', 'Elias', 'Eva', 'Iver', 'Wilma', 'Hamza'],
  PARSES: { åpner: 'å:åå p:p n:n e:e r:r', garasje: 'g:g a:a r:r ˈa:aa sj:sj e:e' },
  STRESS: { elias: 2, refleksen: 2, pirat: 2 },
};
