/** Kontrollkort svenska årskurs 1: arbetsområdena som gör året fullt (2026-12-22, batch sv-units-last). Läraren läser frågor och svar högt.
 *  Texterna på korten är nya: kontrollen prövar det lektionen lär ut, inte om barnet minns bladet. Motor och former: _sv-noso-check-kit.js. */
'use strict';
const { batch, Y, Q } = require('./_sv-noso-check-kit.js');

module.exports = batch('units-last-1', true, {
  /* ------------------------------------------------ Berättelser och pjäs */
  'G1-786': { items: [
    Q('Vem frågar efter bollen?', 'Moa', ['Ali', 'mormor'], null, '– Var är min boll? frågade Moa. – Under soffan, sa Ali.'),
    Q('Hur ska repliken låta?', 'som ett rop', ['som en viskning', 'som en fråga'], null, '– Spring! Bussen går nu! ropade Leo.'),
    Q('Hur ska repliken låta?', 'mycket tyst', ['mycket argt', 'mycket högt'], null, '– Väck inte lillebror, viskade pappa.'),
    Q('Var ska du vila lite när du läser?', 'vid punkten', ['mitt i ett ord', 'efter varje bokstav']),
    Q('Vem svarar?', 'Ida', ['Sam', 'katten'], null, '– Är katten ute? undrade Sam. – Nej, hon sover, sa Ida.'),
    Y('Strecket före en mening visar att någon pratar.', true),
    Y('Att läsa med flyt är att läsa så fort man kan.', false),
    Y('Tredje gången man läser samma text brukar det gå lättare.', true),
    Y('En fråga och ett rop ska låta likadant.', false),
  ] },
  'G1-581': { items: [
    Q('Vad händer först?', 'Myran ramlar i vattnet.', ['Duvan släpper ett löv.', 'Myran hjälper duvan.'], null, 'En myra ramlade i bäcken. En duva släppte ner ett löv och myran klev upp. Senare hjälpte myran duvan.'),
    Q('Vad händer till sist?', 'Myran hjälper duvan.', ['Duvan släpper ner ett löv.', 'Myran ramlar i vattnet.'], null, 'En myra ramlade i bäcken. En duva släppte ner ett löv och myran klev upp. Senare hjälpte myran duvan.'),
    Q('Vad lär fabeln oss?', 'Den som hjälper får hjälp.', ['Den som är liten är alltid snabb.', 'Den som är störst bestämmer.'], null, 'Duvan räddade myran. En dag räddade myran duvan.'),
    Q('Vad lär fabeln oss?', 'Ge inte upp.', ['Bråka inte om mat.', 'Lita inte på alla.'], null, 'Kråkan nådde inte vattnet i kannan. Hon la i sten efter sten, tills vattnet steg så att hon kunde dricka.'),
    Q('Vilka är ofta med i en fabel?', 'djur som kan prata', ['kungar som krigar', 'barn som går i skolan']),
    Y('En fabel vill lära oss något.', true),
    Y('När man återberättar säger man vad som hände först, sedan och till sist.', true),
    Y('Att återberätta är att läsa högt ur boken.', false),
    Y('Det som händer i en fabel har hänt på riktigt.', false),
  ] },
  'G1-582': { items: [
    Q('Hur känner sig Noa?', 'ledsen', ['stolt', 'pirrig'], null, 'Noas ballong flög iväg. En tår rann ner på hans kind.'),
    Q('Hur känner sig Elsa?', 'stolt', ['sur', 'besviken'], null, 'Elsa knöt sina skor själv för första gången. Hon sträckte på sig och visade alla.'),
    Q('Hur känner sig Ali?', 'nervös', ['sur', 'glad'], null, 'Ali ska sjunga för hela skolan. Hans händer darrar och magen kniper.'),
    Q('Hur känner sig Vera?', 'besviken', ['stolt', 'nervös'], null, 'Vera hade längtat till stranden hela veckan. När de kom fram regnade det och de fick åka hem.'),
    Q('Vad visar att Omar är glad?', 'Han skrattar och hoppar.', ['Han går med huvudet ner.', 'Han stampar och skriker nej.']),
    Y('Man kan förstå vad någon känner fast det inte står i texten.', true),
    Y('Besviken är man när det inte blev som man hade hoppats.', true),
    Y('Stolt är ett annat ord för arg.', false),
    Y('Nervös är ett annat ord för trött.', false),
  ] },
  'G1-886': { items: [
    Q('Vad påminner om texten?', 'Jag tappade också min vante.', ['Jag har en röd cykel.', 'Min hund heter Bus.'], null, 'Lova hittade bara en vante. Den andra låg kvar i parken.'),
    Q('Vad står i texten?', 'Lova letade i parken.', ['Jag hittade min mössa.', 'Jag leker ofta i en park.'], null, 'Lova letade i parken efter sin vante.'),
    Q('Vad påminner om texten?', 'Jag var också rädd på natten.', ['Jag åt gröt i morse.', 'Jag fick en ny lampa.'], null, 'Sam vaknade på natten och var rädd för åskan.'),
    Q('Vad handlar om något helt annat?', 'Min tand är lös.', ['Jag har också flyttat.', 'Jag saknar mitt gamla rum.'], null, 'Mira har flyttat till en ny stad. Hon saknar sitt gamla hus.'),
    Q('Hur börjar du när du berättar om något eget?', 'Det påminner mig om när jag …', ['I boken står det att …', 'Berättelsen handlar om …']),
    Y('En bok kan påminna om något man själv har gjort.', true),
    Y('En bok kan påminna om en annan bok eller en film.', true),
    Y('Två barn måste tänka på samma sak när de läser samma bok.', false),
    Y('När en text påminner mig om något annat har jag läst fel.', false),
  ] },
  'G1-888': { items: [
    Q('Vem ska läsa ”Kom in!”?', 'Musen', ['Ugglan', 'den som tittar på'], null, 'Ugglan: Det knackar på dörren. Musen: Kom in!'),
    Q('Var är de?', 'vid havet', ['i skolan', 'i en skog'], null, 'På stranden. Det blåser. Kim: Titta, en båt!'),
    Q('Hur många roller har pjäsen?', 'två roller', ['tre roller', 'fyra roller'], null, 'Räven: Hej! Haren: Hej, Räven! Räven: Ska vi leka? Haren: Ja!'),
    Q('Vad är en replik?', 'det en roll säger', ['kläderna man har på sig', 'stället där man spelar']),
    Q('Vad visar namnet före repliken?', 'vem som ska prata', ['vem som har skrivit pjäsen', 'var de är någonstans']),
    Y('Namnet före repliken läser man inte högt när man spelar.', true),
    Y('Den som har en roll måste lyssna på de andra så att repliken kommer rätt.', true),
    Y('En replik är en sak som man bär in på scenen.', false),
    Y('Det går inte att spela en pjäs om djur.', false),
  ] },
});
