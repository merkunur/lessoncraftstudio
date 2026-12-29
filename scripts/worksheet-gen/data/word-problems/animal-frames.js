/**
 * Word-problem frames for a page of the theme "animals" (sv-fr-defects-3, 2026-12-23): the shared frames put koalas into bags, whales on a
 * shelf and gave raccoons away. Here animals are seen, counted and drawn, never owned or packed. Read by G1-213 and by the family of
 * G3-370 on the published draw (level 2, copy 1); a language without an entry keeps the shared frames.
 * The picture shows heaps and boxes, so the sentences speak of groups, never of rows (review of 2026-12-23).
 */
'use strict';
const ANIMALS = {
  sv: {
    add: ['{name} ser {n1} {noun}. Sedan kommer {n2} {noun} till. Hur många {noun} ser {name} nu?', '{name} räknar först {n1} {noun} och sedan {n2} {noun} till. Hur många {noun} är det tillsammans?'],
    sub: ['{name} ser {n1} {noun}. {n2} {noun} gömmer sig. Hur många {noun} kan {name} se nu?', 'Det finns {n1} {noun}. {n2} {noun} sover. Hur många {noun} är vakna?'],
    mul: ['{name} ser {n1} grupper. I varje grupp är det {n2} {noun}. Hur många {noun} ser {name}?', '{name} ritar {n1} grupper med {n2} {noun} i varje grupp. Hur många {noun} ritar {name}?'],
    share: ['{name} ritar {n1} {noun} i {n2} lika stora grupper. Hur många {noun} blir det i varje grupp?', '{n1} {noun} delar upp sig i {n2} lika stora grupper. Hur många {noun} är det i varje grupp?'],
    group: ['Det finns {n1} {noun}. De delar upp sig i grupper med {n2} {noun} i varje. Hur många grupper blir det?'],
  },
  fr: {
    add: ['{name} voit {n1} {noun}. Puis {n2} {noun} arrivent. Combien de {noun} y a-t-il maintenant ?', '{name} compte {n1} {noun}, puis encore {n2} {noun}. Combien cela fait-il en tout ?'],
    sub: ['{name} voit {n1} {noun}. {n2} {noun} se cachent. Combien de {noun} {name} voit-{il} encore ?', 'Il y a {n1} {noun}. {n2} {noun} dorment. Combien de {noun} ne dorment pas ?'],
    mul: ['{name} voit {n1} groupes de {noun}. Dans chaque groupe, il y a {n2} {noun}. Combien de {noun} y a-t-il en tout ?', '{name} dessine {n1} groupes de {n2} {noun}. Combien de {noun} cela fait-il en tout ?'],
    share: ['{name} dessine {n1} {noun} en {n2} groupes égaux. Combien de {noun} y a-t-il dans chaque groupe ?', '{n1} {noun} forment {n2} groupes égaux. Combien de {noun} y a-t-il dans chaque groupe ?'],
    group: ['Il y a {n1} {noun}. Ces animaux forment des groupes de {n2}. Combien de groupes y a-t-il ?'],
  },
  de: {
    add: ['{name} sieht {n1} {noun}. Dann kommen noch {n2} {noun} dazu. Wie viele {noun} sind es jetzt?', '{name} zählt erst {n1} {noun} und dann noch {n2} {noun}. Wie viele {noun} sind es zusammen?'],
    sub: ['{name} sieht {n1} {noun}. {n2} {noun} verstecken sich. Wie viele {noun} sieht {name} jetzt noch?', 'Da sind {n1} {noun}. {n2} {noun} schlafen. Wie viele {noun} sind wach?'],
    mul: ['{name} sieht {n1} Gruppen. In jeder Gruppe sind {n2} {noun}. Wie viele {noun} sind das zusammen?', '{name} malt {n1} Gruppen. In jeder Gruppe sind {n2} {noun}. Wie viele {noun} malt {name} insgesamt?'],
    share: ['{name} malt {n1} {noun} in {n2} gleich großen Gruppen. Wie viele {noun} sind in jeder Gruppe?', '{n1} {noun} bilden {n2} gleich große Gruppen. Wie viele {noun} sind in jeder Gruppe?'],
    group: ['Es gibt {n1} {noun}. Immer {n2} {noun} bilden eine Gruppe. Wie viele Gruppen sind das?'],
  },
  en: {
    add: ['{name} sees {n1} {noun}. Then {n2} more come. How many {noun} are there now?', '{name} counts {n1} {noun}, and then {n2} more. How many {noun} does {name} count in all?'],
    sub: ['{name} sees {n1} {noun}. Then {n2} hide. How many {noun} can {name} still see?', 'There are {n1} {noun}. {n2} are asleep. How many {noun} are awake?'],
    mul: ['{name} sees {n1} groups of {noun}. There are {n2} {noun} in each group. How many {noun} are there in all?', '{name} draws {n1} groups of {noun} with {n2} {noun} in each group. How many {noun} does {name} draw?'],
    share: ['{name} draws {n1} {noun} in {n2} equal groups. How many {noun} are in each group?', '{n1} {noun} make {n2} equal groups. How many {noun} are in each group?'],
    group: ['There are {n1} {noun}. They make groups of {n2}. How many groups are there?'],
  },
  no: {
    add: ['{name} ser {n1} {noun}. Så kommer det {n2} {noun} til. Hvor mange {noun} ser {name} nå?', '{name} teller først {n1} {noun} og så {n2} {noun} til. Hvor mange {noun} blir det til sammen?'],
    sub: ['{name} ser {n1} {noun}. {n2} {noun} gjemmer seg. Hvor mange {noun} kan {name} se nå?', 'Det er {n1} {noun}. {n2} {noun} sover. Hvor mange {noun} er våkne?'],
    mul: ['{name} ser {n1} grupper med {n2} {noun} i hver gruppe. Hvor mange {noun} ser {name}?', '{name} tegner {n1} grupper med {n2} {noun} i hver gruppe. Hvor mange {noun} tegner {name}?'],
    share: ['{name} tegner {n1} {noun} i {n2} like store grupper. Hvor mange {noun} blir det i hver gruppe?', '{n1} {noun} deler seg i {n2} like store grupper. Hvor mange {noun} er det i hver gruppe?'],
    group: ['Det er {n1} {noun}. De deler seg i grupper med {n2} {noun} i hver. Hvor mange grupper blir det?', '{name} tegner {n1} {noun} med {n2} {noun} i hver gruppe. Hvor mange grupper blir det?'],
  },
  fi: {
    add: ['{name} näkee {n1} {noun}. Sitten tulee {n2} {noun} lisää. Kuinka monta {noun} {name} näkee nyt?', '{name} laskee ensin {n1} {noun} ja sitten vielä {n2} {noun}. Kuinka monta {noun} on yhteensä?'],
    sub: ['{name} näkee {n1} {noun}. {n2} {noun} menee piiloon. Kuinka monta {noun} {name} näkee vielä?', 'Sadussa on {n1} {noun}. {n2} {noun} nukkuu. Kuinka monta {noun} on hereillä?'],
    mul: ['Kuvakirjassa on {n1} sivua. Jokaisella sivulla on {n2} {noun}. Kuinka monta {noun} sivuilla on yhteensä?', '{name} piirtää {n1} korttia. Jokaiseen korttiin tulee {n2} {noun}. Kuinka monta {noun} {name} piirtää yhteensä?'],
    share: ['{name} piirtää {n1} {noun} {n2} yhtä suureen ryhmään. Kuinka monta {noun} jokaisessa ryhmässä on?', '{n1} {noun} jakautuu {n2} yhtä suureen ryhmään. Kuinka monta {noun} jokaisessa ryhmässä on?'],
    group: ['Sadussa on {n1} {noun}. Jokaisessa ryhmässä on {n2} {noun}. Kuinka monta ryhmää sadussa on?', '{name} piirtää {n1} {noun}. Jokaiseen ryhmään tulee {n2} {noun}. Kuinka monta ryhmää {name} piirtää?'],
  },
  da: {
    add: ['{name} ser {n1} {noun}. Så kommer der {n2} {noun} til. Hvor mange {noun} ser {name} nu?', '{name} tæller først {n1} {noun} og så {n2} {noun} til. Hvor mange {noun} er det tilsammen?'],
    sub: ['{name} ser {n1} {noun}. {n2} {noun} gemmer sig. Hvor mange {noun} kan {name} se nu?', 'Der er {n1} {noun}. {n2} {noun} sover. Hvor mange {noun} er vågne?'],
    mul: ['{name} ser {n1} grupper med {n2} {noun} i hver gruppe. Hvor mange {noun} ser {name}?', '{name} tegner {n1} grupper med {n2} {noun} i hver gruppe. Hvor mange {noun} tegner {name}?'],
    share: ['{name} tegner {n1} {noun} i {n2} lige store grupper. Hvor mange {noun} er der i hver gruppe?', '{n1} {noun} deler sig i {n2} lige store grupper. Hvor mange {noun} er der i hver gruppe?'],
    group: ['Der er {n1} {noun}. De deler sig i grupper med {n2} {noun} i hver. Hvor mange grupper bliver det?', '{name} tegner {n1} {noun} med {n2} {noun} i hver gruppe. Hvor mange grupper bliver det?'],
  },
};
/** the frames of the published draw for a theme and a language: the animals' own, or the bank's */
const framesOf = (bank, op, theme, loc) => (theme === 'animals' && ANIMALS[loc] ? ANIMALS[loc][op] : bank.frames[op]);
module.exports = { ANIMALS, framesOf };
