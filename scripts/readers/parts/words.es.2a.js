'use strict';
/** Words the minilibros 121 to 180 add to words.es.js. Batch 2a, 2 January 2027. */
const w = (s) => s.trim().split(/\s+/);
module.exports = {
  WORDS: [
    ...w(`maquinista cruzaba ronca librero flanes molesta contrario ronronea adelanta adelantan uf ocupado nublado flecha fresas dan escalón plantas entramos tragan ponemos atún sea avienta salud cuerpo don banca bajito algodones cansa revés gané vámonos caí perlas apagador`),
  ].filter(Boolean),
  NAMES: ['Pedro', 'Erika'],
};
