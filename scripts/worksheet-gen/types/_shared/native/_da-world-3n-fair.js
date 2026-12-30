/** _da-world-3n-fair.js: finds of _da-world-3n-tells.js that were read one by one and give nothing away. */
'use strict';
module.exports = {
  'G3-219': [/rullede bilen (længst|kortest|\d+ cm)\? => \d (bog|bøger)$/], // the number comes from the chart, the word »bøger« is only the unit
  'G3-121': [/=> (orm eller snegl|edderkop)$/], // the key asks for the legs; these two groups carry the animal's own name
};
