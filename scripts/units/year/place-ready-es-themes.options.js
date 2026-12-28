/** The theme year of ages 3 to 5 in Mexican Spanish: the lists, the year plan and the months of its description (place-ready-themes.js). */
'use strict';
module.exports = {
  lists: ['es-preescolar-temas', 'es-math-p'],
  PLAN: {
    id: 'plan-p-theme', slug: 'planeacion-anual-preescolar-temas-3-a-5-anos', grade: 'P', subject: 'theme',
    title: 'Un año de temas en preescolar', metaTitle: 'Planeación anual de preescolar: {units} temas, 3 a 5 años',
    metaDescription: '{units} temas semanales para 1.º y 2.º de preescolar, de {from} a {to}: palabras, primeros números, naturaleza y movimiento, con las hojas de cada semana.',
  },
  // January to December is not the order: the year starts in August, as MONTHS in the program
  FROM: ['agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre', 'enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio'],
  TO: ['agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre', 'enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio'],
};
