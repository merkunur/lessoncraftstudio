/** Kontrollkort svenska och problemlösning årskurs 3, andra delen: kort till blad som inte går att klippa isär (2026-12-22, batch sv-units-last).
 *  Motor och former: _sv-noso-check-kit.js. */
'use strict';
const { batch, Y, Q } = require('./_sv-noso-check-kit.js');

module.exports = batch('units-last-3b', false, {
  'G3-976': { items: [
    Q('Vad är viktigast i meddelandet?', 'när bussen går', ['vad chauffören heter', 'att bussen är grön'], null, 'Hej alla! På onsdag åker vi till museet. Bussen är grön och går klockan nio. Chauffören heter Kim.'),
    Q('Vad behöver du ta med?', 'sittunderlag', ['matsäck', 'gympaskor'], null, 'I morgon är vi i skogen hela dagen. Skolan tar med lunchen. Marken är blöt, så glöm inte något att sitta på.'),
    Q('Vilket är ett bra stödord när du lyssnar?', 'onsdag kl 9', ['hej alla', 'och sedan'], null, 'Hej alla! På onsdag samlas vi klockan nio.'),
    Q('Vad gör du när du inte hörde allt?', 'frågar en gång till', ['gissar resten', 'pratar med grannen']),
    Q('Vad är huvudsaken?', 'Biblioteket är stängt.', ['Dörren är brun.', 'Skylten sitter snett.'], null, 'På den bruna dörren sitter en skylt, lite snett: Biblioteket är stängt hela veckan.'),
    Y('Det är bra att veta vad man ska lyssna efter innan man börjar.', true),
    Y('Man kan lyssna två gånger och höra något nytt andra gången.', true),
    Y('För att minnas ska man skriva ner texten ord för ord.', false),
    Y('Allt som sägs är lika viktigt.', false),
  ] },
  'G3-353': { items: [
    Q('Den ena cirkeln är för jämna tal, den andra för tal större än 20. Var hör 24 hemma?', 'i båda cirklarna', ['bara i den första', 'utanför cirklarna']),
    Q('Den ena cirkeln är för jämna tal, den andra för tal större än 20. Var hör 15 hemma?', 'utanför cirklarna', ['i båda cirklarna', 'bara i den andra']),
    Q('Den ena cirkeln är för röda saker, den andra för runda saker. Var hör en röd tegelsten hemma?', 'bara bland de röda', ['bara bland de runda', 'i båda cirklarna']),
    Q('Den ena cirkeln är för fyrhörningar, den andra för former med minst en rät vinkel. Var hör en kvadrat hemma?', 'i båda cirklarna', ['bara i den första', 'utanför cirklarna']),
    Q('Vad står i mitten, där cirklarna går in i varandra?', 'det som passar i båda', ['det som inte passar i någon', 'det som är störst']),
    Y('En sak kan höra hemma i två cirklar på samma gång.', true),
    Y('Det som inte passar i någon cirkel ska alltid skrivas utanför.', true),
    Y('Talet 21 är jämnt och större än 20.', false),
    Y('I mitten skriver man det som passar i en av cirklarna.', false),
  ] },
  'G3-378': { items: [
    Q('Vem bor på andra våningen?', 'Omar', ['Vera', 'Tim'], null, 'Omar, Vera och Tim bor på våning 1, 2 och 3. Vera bor högst upp. Tim bor inte på våning 2.'),
    Q('Vilken sport har Ada?', 'simning', ['fotboll', 'dans'], null, 'Ada, Elis och Noa har var sin sport: fotboll, dans och simning. Noa dansar. Elis gillar inte vatten. Ada sparkar aldrig boll.'),
    Q('I vilken ordning kom de i mål?', 'Lea, Kim, Sam', ['Sam, Kim, Lea', 'Kim, Lea, Sam'], null, 'Lea, Kim och Sam sprang i kapp. Kim kom varken först eller sist. Sam kom efter Kim.'),
    Q('Vilken ledtråd ska du använda först?', 'Moa har den röda jackan.', ['Leo har inte den gröna jackan.', 'Någon har en blå jacka.']),
    Q('Ali har hunden. Vad vet du då om de andra?', 'Ingen av dem har hunden.', ['Alla av dem har en katt.', 'En av dem har också hunden.'], null, 'Ali, Ida och Tim har var sitt djur. Alla djur är olika.'),
    Y('Ett kryss i tabellen kan visa att något inte stämmer.', true),
    Y('En ledtråd som inte hjälper nu kan hjälpa senare.', true),
    Y('Två barn kan få samma sak om alla ska ha olika.', false),
    Y('Man ska gissa när man har läst första ledtråden.', false),
  ] },
  'G3-348': { items: [
    Q('Varje rad ska ha A, B, C, D, E och F en gång. Vilken saknas?', 'D', ['A', 'F'], null, 'C – F – A – ? – B – E'),
    Q('Varje rad ska ha A, B, C, D, E och F en gång. Vilken saknas?', 'B', ['E', 'C'], null, '? – D – E – A – F – C'),
    Q('I raden saknas A och F. I kolumnen finns redan A. Vad ska stå i rutan?', 'F', ['A', 'båda']),
    Q('I raden saknas C och E. I kolumnen finns redan E. Vad ska stå i rutan?', 'C', ['E', 'ingen']),
    Q('Vilken rad är lättast att börja med?', 'den som har flest bilder', ['den som har minst bilder', 'den som är överst']),
    Y('Man måste titta på rad, kolumn och ruta för att vara säker.', true),
    Y('En bild som man har satt in rätt hjälper dig med nästa.', true),
    Y('Samma bild får finnas två gånger i en rad om den är i olika färg.', false),
    Y('När sudokut är löst kan en ruta ha två rätta svar.', false),
  ] },
});
