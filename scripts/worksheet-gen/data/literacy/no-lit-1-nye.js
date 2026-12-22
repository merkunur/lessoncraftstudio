/**
 * no-lit-1-nye.js: texts of the four new Norwegian 1. trinn pages G1-803 to G1-806 (Batch no-lit-1, 2026-12-22). The two nynorsk
 * stories are our own; every word form is checked in Nynorskordboka (ordbokene.no).
 */
'use strict';
module.exports = {
  NYNORSK: [
    { t: 'Den rosa votten', no: 'Den rosa votten', l: ['Ein kald dag går Marit ned til fjorden saman med hunden sin, Trygg.', 'Ho har på seg rosa vottar som bestemor har strikka.', 'Marit kastar ein ball, og Trygg spring og hentar han.', 'Då merkar ho at ho berre har ein vott att.', 'Dei leitar bak steinane og mellom båtane, men votten er ikkje der.', 'Så høyrer Marit noko som pip.', '«Kva er det?» kviskrar ho. I den rosa votten ligg ein liten kattunge og søv.', '«Eg veit kven som eig han», seier Marit, og så ber ho kattungen heim til naboen.'],
      rekke: ['ball', 'båt', 'katt', 'hus'], navn: ['ballen', 'båtane', 'kattungen', 'heim til naboen'], med: ['hund', 'vott', 'ball', 'båt', 'katt'], ikke: ['traktor', 'kake', 'sykkel', 'ku', 'eple'], spm: [['Kva har Marit mista?', 'vott', ['lue', 'ball']], ['Kva dyr er med til fjorden?', 'hund', ['hest', 'ku']], ['Kven ligg i votten?', 'katt', ['mus', 'hund']]] },
    { t: 'Eple frå himmelen', no: 'Epler fra himmelen', l: ['Ola bur på ein gard med mange epletre.', 'Ein haustdag skal han plukke eple saman med syster si, Ingrid.', 'Dei tek med seg ei korg og ein lang stige.', '«Eg kan ikkje nå dei øvste epla», seier Ola.', '«Veit du kva vi gjer?» spør Ingrid. «Vi ventar på vinden!»', 'Då kjem det eit vindkast, og det regnar eple over dei.', 'Ei ku stikk hovudet over gjerdet og et det største eplet.', 'Ola og Ingrid ler, og så går dei heim og bakar kake.'],
      rekke: ['tre', 'stige', 'ku', 'kake'], navn: ['epletrea', 'stigen', 'kua', 'kaka'], med: ['tre', 'stige', 'eple', 'ku', 'kake'], ikke: ['båt', 'hund', 'vott', 'fisk', 'tog'], spm: [['Kva plukkar Ola og Ingrid?', 'eple', ['pære', 'banan']], ['Kva dyr stikk hovudet over gjerdet?', 'ku', ['hest', 'gris']], ['Kva bakar dei?', 'kake', ['brød', 'suppe']]] },
  ],
  /** nynorsk word, bokmål word */
  PAR: [['eg', 'jeg'], ['ikkje', 'ikke'], ['kva', 'hva'], ['heim', 'hjem']], PAR2: [['veit', 'vet'], ['kven', 'hvem'], ['seier', 'sier']],

  /** G1-803: a library visit: what a child does; the order of the five steps is fixed */
  BIBL: ['Jeg velger en bok.', 'Jeg låner boka.', 'Jeg leser boka.', 'Jeg leverer boka tilbake.'],
  BOK: [['Måne på tur', 'Ada Berg'], ['Den lille reven', 'Jon Vik'], ['Snø i mai', 'Mina Dahl'], ['Bjørnen baker', 'Ali Moe'], ['Ut i skogen', 'Sara Lie']],

  /** G1-804: ways to show a story */
  VIS: [['tegne', 'Vi tegner'], ['spille teater', 'Vi spiller teater'], ['synge', 'Vi synger'], ['bygge', 'Vi bygger'], ['danse', 'Vi danser']],

  /** G1-806, steg 11: [word, the wrong spelling with one consonant]; LANG = long vowel, one consonant */
  DOBBEL: [['katt', 'kat'], ['ball', 'bal'], ['hatt', 'hat'], ['sokk', 'sok'], ['buss', 'bus'], ['hytte', 'hyte'], ['egg', 'eg'], ['sopp', 'sop'], ['vott', 'vot'], ['tann', 'tan'], ['penn', 'pen'], ['glass', 'glas'], ['munn', 'mun'], ['bøtte', 'bøte'], ['bille', 'bile'], ['teppe', 'tepe'], ['kopp', 'kop']],
  LANG2: [['bok', 'bokk'], ['sol', 'soll'], ['hus', 'huss'], ['båt', 'bått'], ['mus', 'muss'], ['bil', 'bill']],
  LANG: ['bil', 'båt', 'sol', 'mus', 'bok', 'hus', 'rev', 'ris'],
};
