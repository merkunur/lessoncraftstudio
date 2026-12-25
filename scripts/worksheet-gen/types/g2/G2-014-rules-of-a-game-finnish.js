/** G2-014 — The Rules of a Game: Read, Play and Write (Finnish) (Batch fi-lit-2, Daily Teaching System, 2026-12-24; Finnish 2. luokka, the unit fi2-ai-media). types/_shared/native/_fi-lit-2-uudet.js */
'use strict';
const { makeType } = require('../_shared/native/_fi-lit-2-uudet.js');

module.exports = makeType({
  id: 'G2-014', slug: 'rules-of-a-game-finnish', exerciseType: 'reading-comprehension',
  i18n: { en: { title: "The Rules of a Game: Read, Play and Write (Finnish)", instruction: "Read the rules and play." }, fi: { title: "Pelin säännöt: lue, pelaa ja kirjoita", instruction: "Järjestä pelin säännöt ja pelaa." } },
  skillSentence: { fi: { full: "Oppilas lukee pelin säännöt, pelaa sivulla olevalla laudalla ja kirjoittaa lopuksi omia sääntöjä: heitä, siirrä, odota ja palaa.", short: "Pelin sääntöjen lukeminen ja kirjoittaminen" } },
});
