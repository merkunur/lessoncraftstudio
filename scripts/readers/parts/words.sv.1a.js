'use strict';
/**
 * Words of batch 1a (57 ljudenliga småböcker, steg 3 to 15, 2026-12-21), by the stage at which they can be sounded out, as they
 * stand in the books and in their warm-ups. Each is parsed by rule (gate.sv.js), or by PARSES where the spelling does not show
 * how it is read: an o read as å (storm, koja, klockan), a short vowel before one consonant (vän, hos) and the hj inside a compound (stödhjul). Words that sound otherwise than
 * they are spelled without a rule (kanske, människa, igen, aldrig, säger) are left out: a ljudenlig book does without them.
 */
module.exports = {
  WORDS: [
    // steg 2
    'rasar', 'ror', 'ros',
    // steg 3
    'ormen', 'mormors', 'torn', 'tornet', 'litet', 'mest', 'ont', 'stan', 'trasten', 'sen', 'morot', 'sista', 'minsta', 'te', 'ta',
    'tomt', 'slant', 'er',
    // steg 4
    'måsen', 'tutar', 'tut', 'tutan', 'snåret', 'tå', 'rusar', 'låna', 'låter', 'morfars', 'låst', 'fel', 'luften', 'ur', 'måste',
    'fort', 'lur', 'mål', 'fatet', 'farfars', 'minus', 'utan', 'fortare', 'få',
    // steg 5
    'raketen', 'svansen', 'kvisten', 'ärtor', 'skriver', 'lek', 'skriker', 'vaknar', 'näsan', 'kråkan', 'krukan', 'kanten', 'snarkar',
    'vilken', 'välter', 'steker', 'räknar', 'knäna', 'skal', 'vara', 'skål', 'sak', 'viskar', 'frisk', 'nära', 'svarar', 'veterinär',
    'skor', 'krok', 'leksaker', 'nästa', 'lika', 'musik', 'svart',
    // steg 6
    'draken', 'härma', 'härmar', 'vinden', 'låda', 'hans', 'under', 'hamnen', 'trädet', 'ju', 'undrar', 'tand', 'lådan', 'andra',
    'haven', 'häst', 'mindre', 'rundare', 'vänder', 'hål', 'ande', 'händerna', 'hämtar', 'tänder', 'hur', 'eld',
    // steg 7
    'spår', 'spåren', 'gurkan', 'gården', 'modig', 'lykta', 'saga', 'lampa', 'plats', 'tyst', 'paraply', 'lampan', 'nyser', 'magen',
    'ylar', 'yr', 'glas', 'pekar', 'krya', 'kapten', 'seglar', 'plask', 'syns', 'nog', 'myra', 'tyget', 'gamla', 'islyktan',
    'sprutar', 'grisarna',
    // steg 8
    'brevet', 'brev', 'hönan', 'hönorna', 'bu', 'bruna', 'blir', 'för', 'först', 'bordet', 'bara', 'föraren', 'boet', 'lördag',
    'törstiga', 'törstig', 'öser', 'rabarber', 'högt', 'bilar', 'pöl', 'bilarna', 'sönder', 'både', 'hörs', 'brant', 'före', 'förbi',
    'byter', 'önskar', 'feber', 'badet', 'glömt', 'flöjt', 'burkar', 'biter', 'bräker', 'bonden', 'bakåt', 'fröken',
    // steg 9
    'byxor', 'byxorna', 'extra', 'cykla',
    // steg 10
    'stormen', 'storm', 'hem', 'koftan', 'kofta', 'rosa', 'rum', 'nej', 'tom', 'sin', 'golv', 'mun', 'kojan', 'koja', 'in', 'dum',
    'borta', 'somnar', 'oj', 'böjer', 'haj', 'doftar', 'päron', 'kompis', 'ögon', 'man', 'folk', 'honom', 'päronet',
    // steg 11
    'hissen', 'hiss', 'stannar', 'trycker', 'knappar', 'still', 'snälla', 'buss', 'kväll', 'nallen', 'bussen', 'tappar', 'nalle',
    'slottet', 'boll', 'mamma', 'docka', 'äpple', 'ägget', 'ett', 'ägg', 'blått', 'backar', 'sitt', 'tupp', 'säck', 'klockan',
    'macka', 'dörren', 'rygg', 'rullar', 'snögubbe', 'natt', 'mätt', 'mössa', 'katten', 'finns', 'släpper', 'plopp', 'dricka', 'kall',
    'locket', 'håller', 'rummet', 'tunneln', 'tunnel', 'tunna', 'mossan', 'plockar', 'full', 'prickar', 'allt', 'pannkakan',
    'pannkakor', 'snurrar', 'dricker', 'kvack', 'ikapp', 'ligger', 'hittar', 'hittade', 'skrattar', 'lucka', 'nynnar', 'natten',
    'backen', 'att', 'soppa', 'hennes', 'kopp', 'knackar', 'bryggan', 'kastrull', 'faller', 'klassen', 'rädd', 'tomatsoppa', 'fläck',
    'klipper', 'papper', 'hallå', 'också', 'jordgubb', 'lillebror', 'hittat', 'gammal', 'nyckeln', 'klick', 'mammas', 'fyller',
    'mitten', 'loppis', 'hemma', 'gnuggar', 'kommer', 'hoppa', 'henne', 'äpplen', 'klappar', 'tuggar', 'trappan', 'sockor',
    'sockorna', 'rött', 'klippt', 'jacka', 'titta', 'fullt', 'mannen',
    // steg 12
    'regnet', 'inget', 'anka', 'tänker', 'regn', 'vagn', 'bänk', 'lugn', 'kungen', 'sängen', 'drottningen', 'springer', 'pengar',
    'tank', 'ugn', 'länge', 'vinkar', 'unge', 'lingon', 'hinken', 'tung', 'gång', 'många', 'bank', 'springa', 'tång', 'hungrig',
    'hänger', 'tänka', 'ankungar', 'ankan', 'ungar', 'ungen', 'dygn', 'ringa', 'ingen', 'regnar', 'hink', 'unga', 'vagnen', 'finger',
    'sången', 'blinkar', 'långt', 'gungar', 'kattungar',
    // steg 13
    'skidor', 'skiner', 'skidorna', 'själv', 'sjö', 'sked', 'stjärna', 'skylt', 'sju', 'sköldpaddan', 'skyndar', 'skäms', 'sjuk',
    'skär', 'skina', 'stjäla', 'skeden', 'skedar', 'skepp', 'skylten', 'skynda', 'skydd', 'sjunger', 'stjärnor', 'sjön', 'sjunker',
    'skön', 'skickar', 'sjuka', 'skjorta', 'själ', 'sjunde', 'skägg', 'skeppet', 'sjöman', 'skjortan', 'sjal', 'skicka', 'skjul',
    'skäller', 'sjunga', 'skölja',
    // steg 14
    'tjugo', 'köttbullar', 'köket', 'tjock', 'kind', 'kyrka', 'köpa', 'tjuter', 'köper', 'kök', 'känner', 'kyla', 'tjej', 'tjocka',
    'tjata', 'källare', 'kikar', 'kikaren', 'kikare', 'kedja', 'tjuv', 'kjolen', 'kjol', 'körsbär', 'kyss', 'kista', 'känna', 'kylen',
    'källaren', 'köpt', 'tjur', 'kylig', 'kittlar', 'kistan', 'kedjan', 'kyrkan', 'kylan', 'kinderna', 'köra', 'känns', 'tjusig',
    // steg 15
    'geten', 'berget', 'berg', 'vargen', 'hjälper', 'hjul', 'älg', 'gissa', 'älgen', 'gitarr', 'genast', 'ljud', 'gäst', 'hjälm',
    'arg', 'ljudet', 'ljuset', 'gömt', 'färg', 'djup', 'ge', 'stödhjul', 'hjälmen', 'hjulen', 'varg', 'gömma', 'hjärta', 'hjälp',
    'get', 'djupt', 'korg', 'hjärtat', 'gjort', 'torget', 'gäster', 'hjälpa', 'gissar', 'göra',
  ],
  NAMES: [
    'Moa', 'Moas', 'Nora', 'Noras', 'Frans', 'Uno', 'Ivar', 'Alva', 'Eva', 'Rut', 'Hilda', 'Idris', 'Juni', 'Hugo', 'Hugos', 'Astrid',
    'Abel', 'Berta', 'Alex', 'Zara', 'Nova', 'Robin', 'Tim', 'Ella', 'Viggo', 'Hanna', 'Olle', 'Emma', 'Hassan', 'Signe', 'Agnes',
    'Ingrid', 'Magnus', 'Frank', 'Inga', 'Ingas', 'Elias', 'Sara', 'Liam', 'Ebba', 'Noel', 'Karlavagnen', 'Ines', 'Nadia', 'Kerstin',
    'Adam', 'Adams', 'Molly', 'Ellen', 'Ellens', 'Samir', 'Hedda', 'Göta', 'Göran', 'Gerda', 'Jörgen', 'Nadja',
  ],
  PARSES: {
    robin: 'r:r o:å b:b i:i n:n', nova: 'n:n o:åå v:v a:a', rosa: 'r:r o:åå s:s a:a', storm: 's:s t:t o:å r:r m:m',
    stormen: 's:s t:t o:å r:r m:m e:e n:n', kofta: 'k:k o:å f:f t:t a:a', koftan: 'k:k o:å f:f t:t a:a n:n', koja: 'k:k o:å j:j a:a',
    kojan: 'k:k o:å j:j a:a n:n', golv: 'g:g o:å l:l v:v', somnar: 's:s o:å m:m n:n a:a r:r', doftar: 'd:d o:å f:f t:t a:a r:r',
    folk: 'f:f o:å l:l k:k', honom: 'h:h o:å n:n o:å m:m', kompis: 'k:k o:å m:m p:p i:i s:s', borta: 'b:b o:å r:r t:t a:a',
    oj: 'o:å j:j', olle: 'o:å ll:l e:e', molly: 'm:m o:å ll:l y:y', plockar: 'p:p l:l o:å ck:k a:a r:r',
    klockan: 'k:k l:l o:å ck:k a:a n:n', docka: 'd:d o:å ck:k a:a', boll: 'b:b o:å ll:l', locket: 'l:l o:å ck:k e:e t:t',
    slottet: 's:s l:l o:å tt:t e:e t:t', mossan: 'm:m o:å ss:s a:a n:n', plopp: 'p:p l:l o:å pp:p', soppa: 's:s o:å pp:p a:a',
    kopp: 'k:k o:å pp:p', hoppa: 'h:h o:å pp:p a:a', sockor: 's:s o:å ck:k o:o r:r', sockorna: 's:s o:å ck:k o:o r:r n:n a:a',
    loppis: 'l:l o:å pp:p i:i s:s', 'stödhjul': 's:s t:t ö:öö d:d hj:j u:u l:l', 'också': 'o:å ck:k s:s ˈå:åå', sin: 's:s i:i n:n',
    april: 'a:a p:p r:r ˈi:i l:l', somna: 's:s o:å m:m n:n a:a', golvet: 'g:g o:å l:l v:v e:e t:t', hos: 'h:h o:o s:s',
    'vän': 'v:v ä:ä n:n', 'tröja': 't:t r:r ö:ö j:j a:a', 'böjer': 'b:b ö:ö j:j e:e r:r', 'päronet': 'p:p ä:ää r:r o:å n:n e:e t:t',
    kommer: 'k:k o:å mm:m e:e r:r', korg: 'k:k o:å r:r g:j', torget: 't:t o:å r:r g:j e:e t:t', in: 'i:i n:n', man: 'm:m a:a n:n',
    mun: 'm:m u:u n:n',
  },
  STRESS: { raketen: 2, samir: 2, elias: 2, paraply: 3, rabarber: 2, kapten: 2, kastrull: 2, tomatsoppa: 2, hallå: 2, ikapp: 2, förbi: 2, veterinär: 4, gitarr: 2, musik: 2 },
};
