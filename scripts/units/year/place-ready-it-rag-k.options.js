'use strict';
// Ragionare, 5 anni (2026-12-31, UM1): the one reasoning unit of the scuola dell'infanzia (it-thinking.json); it runs beside the numbers from 0 to 10, in the weeks of January when much is done indoors.
const D1 = { planDays: 1 }, D2 = { planDays: 2 };
module.exports = {
  lists: ['it-thinking'], grade: 'K', only: ['itk-rag-guarda-pensa'],
  UNITS: { 'itk-rag-guarda-pensa': { endDays: 1, metaTitle: 'Giochi di logica infanzia, 5 anni: schede e attività', metaDescription: 'Giochi di logica a 5 anni: {L} attività in {W} settimane con uguale e diverso, differenze, ombre, labirinti, quadretti da copiare e il gioco di Kim.' } },
  OPT: { 'K:same-different-visual': { ...D1, core: { 'K-039': 1 } }, 'K:spot-the-difference': { ...D1, prefer: ['k397-15', 'facile-k397-2', 'difficile-k397-20', 'k399', 'facile-k399-7', 'difficile-k399-21'] },   // the snowman, the park and the fireplace: the beach is not for January, and k397-11 belongs to the substitute lessons of i discorsi e le parole
    'K:shadow-closure': { ...D1, core: { 'K-057': 1, 'K-069': 1 }, noHard: ['K-069'] }, 'K:what-is-missing': D2, 'K:mazes': { ...D1, core: { 'K-405': 1 }, titles: { 'K-405': 'Aiuta l’agnellino ad arrivare al mucchio di fieno' } }, 'K:grid-copy': { ...D1, core: { 'K-286': 1 }, noHard: ['K-286'] }, 'K:matrix-logic': D1 },
};
