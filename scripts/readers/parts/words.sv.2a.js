'use strict';
/**
 * Words of batch 2a (småböcker med bilder, nivå A to E, 2026-12-21), each parsed by rule (gate.sv.js) or, where the spelling
 * does not show the reading, with its parse here. «sig», «säga», «ljus» and the tj-, sj- and j-words are NOT here: a book takes
 * them as ordbild, picture word or new word.
 */
module.exports = {
  WORDS: [
    // steg 3 and 4
    'sina', 'ramlar', 'in', 'resan', 'talar', 'sin', 'renarna', 'arm', 'ramlat', 'armen', 'nålen', 'te', 'film', 'efter', 'tusen',
    'lånar', 'målet', 'mål', 'rusar', 'fri', 'åren', 'fort', 'luft', 'saft', 'fastnar', 'måsarna', 'från', 'inuti', 'slår',
    // steg 5 and 6
    'näsa', 'värmer', 'starka', 'luktar', 'siktar', 'skon', 'varit', 'vintermat', 'näsan', 'trivs', 'taket', 'lär', 'även', 'släkt',
    'skriver', 'saknas', 'frimärke', 'Afrika', 'svalan', 'nästa', 'än', 'vete', 'vetet', 'lika', 'näve', 'dukar', 'redan', 'mjukt', 'ända',
    'hästar', 'varje', 'hål', 'tänder', 'hel', 'tanden', 'dundrar', 'draken', 'hans', 'kojan', 'koja', 'under', 'del', 'händerna', 'horn', 'rund',
    'idet', 'tänderna', 'tiden', 'din', 'lämnar',
    // steg 7 and 8
    'fredag', 'påsk', 'fryser', 'egen', 'flytväst', 'laget', 'glädje', 'pantar', 'pant', 'blåmes', 'ihop', 'tyst', 'syster', 'dagar', 'dags', 'syns', 'väg',
    'gamla', 'päls', 'kompis', 'augusti', 'sågar', 'spik', 'krokig', 'april', 'nyser', 'lyser', 'tvåhundra', 'hönans', 'bara', 'först',
    'badar', 'förbi', 'blir', 'grönt', 'bonden', 'lösa', 'lös', 'biter', 'blandar', 'mjöl', 'första', 'sönder', 'högt', 'snöret', 'borta', 'för',
    'störst', 'större', 'fönstret', 'bakom', 'björnens', 'hösten', 'föds', 'breda', 'bananer', 'brevet', 'frö', 'biet', 'bi', 'ön', 'följer',
    'båtarna', 'brädor', 'blev', 'behöver', 'började', 'storebror', 'ben',
    // steg 9 to 11
    'blixtrar', 'växter', 'hem', 'tom', 'maj', 'oj', 'bygger', 'igelkotten', 'böcker', 'ligger', 'hemma', 'slott', 'stanna', 'bullarna', 'bullar',
    'gott', 'sitta', 'mamma', 'lillebror', 'rullar', 'pappas', 'skrattar', 'oss', 'midsommar', 'plockar', 'inne', 'öppnar', 'dörren', 'katten',
    'klättrar', 'satt', 'glömmer', 'räcker', 'vickar', 'natt', 'våffeldagen', 'rädd', 'tätt', 'hoppsan', 'passar', 'grannens', 'håller', 'släpper',
    'tecknar', 'berätta', 'sommaren', 'nallen', 'nalle', 'flickan', 'kväll', 'klassen', 'lapp', 'lappen', 'sitt', 'norr', 'veckor', 'fyller', 'rött',
    'flyttar', 'stannar', 'surrar', 'klassens', 'klappar', 'vattnar', 'vecka', 'blomman', 'blommans', 'lilla', 'klippa', 'kvällen', 'hittar',
    'prasslar', 'kroppen', 'nyckel', 'att', 'jobbar',
    // steg 12
    'unge', 'fångar', 'blinkar', 'långt', 'ingen',
  ],
  NAMES: ['Alma', 'Elias', 'Maja', 'Amir', 'Nora', 'Moa', 'Noa', 'Noas', 'Hugo', 'Hugos', 'Malik', 'Leos', 'Bosse'],
  // a short stressed vowel before one consonant, an o read as å
  PARSES: {
    in: 'i:i n:n', sin: 's:s i:i n:n', din: 'd:d i:i n:n', än: 'ä:ä n:n', inuti: 'i:i n:n u:u t:t i:i',
    kompis: 'k:k o:å m:m p:p i:i s:s', borta: 'b:b o:å r:r t:t a:a', norr: 'n:n o:å rr:r', oj: 'o:å j:j',
    slott: 's:s l:l o:å tt:t', gott: 'g:g o:å tt:t', hoppsan: 'h:h o:å pp:p s:s a:a n:n', plockar: 'p:p l:l o:å ck:k a:a r:r',
    sommaren: 's:s o:å mm:m a:a r:r e:e n:n', midsommar: 'm:m i:i d:d s:s o:å mm:m a:a r:r', jobbar: 'j:j o:å bb:b a:a r:r',
    kroppen: 'k:k r:r o:å pp:p e:e n:n', bakom: 'b:b a:aa k:k o:å m:m', igelkotten: 'i:ii g:g e:e l:l k:k o:å tt:t e:e n:n',
  },
  STRESS: { amir: 2, elias: 2, ihop: 2, augusti: 3, april: 2, förbi: 2, bananer: 2, berätta: 2 },
};
