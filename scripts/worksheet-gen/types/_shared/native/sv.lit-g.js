/**
 * sv.lit-g.js — the Swedish pages of 27 existing types (batch sv-lit-g, Daily Teaching System, 2026-12-21): svenska and problemlösning in
 * årskurs 1-3 (Lgr22). Written in Swedish for Swedish pupils, not translated. Modes: types/_shared/sv-lit-g-*.js, texts:
 * data/literacy/sv-lit-g-*.js, check: qa/verify-sv-lit-g.js.
 */
'use strict';
const { nativePage } = require('../sv-lit-g.js');
module.exports = {
  'G1-786': nativePage('G1-786', 'flyt', { full: 'Eleven läser en kort text tre gånger, först långsamt, sedan med flyt och till sist högt för någon annan eller med inlevelse.', short: 'Att läsa en kort text flera gånger, med flyt och inlevelse.' }),
  'G1-581': nativePage('G1-581', 'fabel', { full: 'Eleven läser en fabel, återberättar början, mitten och slutet med egna ord och kommer fram till vad fabeln vill lära oss.', short: 'Att återberätta en fabel och förstå vad den lär oss.' }, { replaces: true }),
  'G1-582': nativePage('G1-582', 'kansla', { full: 'Eleven läser en kort berättelse, sätter ord på känslorna i den och visar i texten hur man kan veta vad personerna känner.', short: 'Att hitta och använda känsloord till en berättelse.' }, { replaces: true }),
  'G1-886': nativePage('G1-886', 'koppla', { full: 'Eleven läser en kort berättelse och kopplar den till något hen själv har varit med om eller tidigare har läst om i en annan bok.', short: 'Att koppla en text till egna upplevelser.' }),
  'G1-888': nativePage('G1-888', 'pjas', { full: 'Eleven läser en kort pjäs med fyra roller, tar reda på vem som talar och var pjäsen utspelar sig och skriver egna repliker.', short: 'Att läsa en liten pjäs i roller.' }),
  'G2-768': nativePage('G2-768', 'dikt', { full: 'Eleven läser en dikt högt, hittar rimmen och den rad som upprepas och hör hur rytm och upprepning får hela dikten att låta.', short: 'Att höra rim, rytm och upprepning i en dikt.' }),
  'G2-521': nativePage('G2-521', 'etiketter', { full: 'Eleven läser en faktatext, skriver etiketter till bilden med hjälp av texten och ser vad texten berättar och vad bilden visar.', short: 'Att läsa text och förklarande bild tillsammans.' }, { replaces: true }),
  'G2-524': nativePage('G2-524', 'textbild', { full: 'Eleven läser en kort faktatext med en förklarande bild och avgör om svaret på en fråga står i texten eller syns på bilden.', short: 'Att veta om svaret finns i texten eller på bilden.' }, { replaces: true }),
  'G1-890': nativePage('G1-890', 'webb', { full: 'Eleven läser en webbsida, namnger rubrik, länk, bildtext, film och sökruta och vet vilken del av sidan som hjälper till med vad.', short: 'Att hitta och använda delarna på en webbsida.' }),
  'G1-594': nativePage('G1-594', 'bindeord', { full: 'Eleven binder ihop meningar med och, men, för och så och märker att för berättar varför medan så berättar vad som hände sedan.', short: 'Att binda ihop meningar med och, men, för och så.' }, { replaces: true }),
  'G2-892': nativePage('G2-892', 'byggut', { full: 'Eleven bygger ut korta meningar med ord som svarar på var, när och hur och får ordföljden rätt när meningen börjar med tid eller plats.', short: 'Att göra meningar längre med var, när och hur.' }),
  'G3-984': nativePage('G3-984', 'iglig', { full: 'Eleven bildar adjektiv på -ig och -lig av substantiv, böjer dem efter det ord de hör till och stavar dem med rätt ändelse.', short: 'Att bilda och stava adjektiv på -ig och -lig.' }),
  'G3-973': nativePage('G3-973', 'ledtrad', { full: 'Eleven läser en berättande text, tar reda på vad svåra ord betyder med hjälp av sammanhanget och visar vilka ord i texten som var ledtråden.', short: 'Att förstå svåra ord med hjälp av texten.' }),
  'G3-970': nativePage('G3-970', 'tale', { full: 'Eleven läser vanliga svenska talesätt i korta berättelser, förklarar vad de betyder och skiljer det man menar från vad orden säger.', short: 'Att förstå vanliga svenska talesätt.' }),
  'G3-672': nativePage('G3-672', 'huvud', { full: 'Eleven läser en faktatext i tre stycken, hittar huvudtanken i varje stycke, skiljer den från detaljer och säger vad hela texten handlar om.', short: 'Att hitta huvudtanken i ett stycke.' }),
  'G3-501': nativePage('G3-501', 'orsak', { full: 'Eleven läser en faktatext om naturen, hittar orsak och verkan i den och förklarar sambandet med orden eftersom och därför.', short: 'Att hitta orsak och verkan i en faktatext.' }, { replaces: true }),
  'G3-979': nativePage('G3-979', 'sagorna', { full: 'Eleven läser korta texter, känner igen folksaga, fabel och sägen på vad som är typiskt för dem och skriver en egen sägen om en sten.', short: 'Att känna igen folksagor, fabler och sägner.' }),
  'G3-981': nativePage('G3-981', 'bocker', { full: 'Eleven jämför två böcker av samma författare, hittar likheter och skillnader i person, plats och händelser och ser vad författaren tycker om.', short: 'Att jämföra två böcker av samma författare.' }),
  'G3-678': nativePage('G3-678', 'boksamtal', { full: 'Eleven läser en kort berättelse och förbereder ett boksamtal: det jag gillar, det jag inte gillar, det jag undrar över och mönster jag ser.', short: 'Att förbereda och föra ett samtal om en bok.' }),
  'G3-971': nativePage('G3-971', 'bind3', { full: 'Eleven binder ihop meningar med eftersom, men och därför, hör vad orden betyder och får orden i rätt ordning efter därför.', short: 'Att binda ihop meningar med eftersom, men och därför.' }),
  'G3-837': nativePage('G3-837', 'slut', { full: 'Eleven läser en berättelse utan slut, jämför olika slut och skriver ett eget slut som löser problemet och knyter ihop berättelsen.', short: 'Att skriva ett slut som knyter ihop berättelsen.' }),
  'G3-976': nativePage('G3-976', 'lyssna', { full: 'Eleven lyssnar på en kort text som läraren läser högt, skriver nyckelord och återger det viktigaste som texten vill säga.', short: 'Att lyssna och återge det viktigaste.' }),
  'G3-689': nativePage('G3-689', 'pjas3', { full: 'Eleven läser en kort pjäs med sex roller högt tillsammans med andra, använder scenanvisningarna och skriver egna repliker.', short: 'Att läsa och spela en kort pjäs tillsammans.' }),
  'G3-816': nativePage('G3-816', 'medd', { full: 'Eleven läser korta meddelanden, ser att de kan uppfattas på olika sätt och skriver om dem så att de blir tydliga och vänliga.', short: 'Att skriva tydliga och vänliga meddelanden.' }),
  'G2-943': nativePage('G2-943', 'kombi', { full: 'Eleven hittar alla sätt att para ihop byxor och tröjor och alla glassar med två kulor, arbetar i ordning och räknar hur många det blir.', short: 'Att hitta alla sätt och veta att det är alla.' }),
  'G2-961': nativePage('G2-961', 'fragor', { full: 'Eleven läser en text med tal, avgör vilka frågor som går att räkna ut, löser dem och skriver egna räknefrågor till texten.', short: 'Att hitta och ställa frågor som går att räkna ut.' }),
  'G3-290': nativePage('G3-290', 'egna', { full: 'Eleven väljer händelsen som passar till en uträkning, skriver frågor och egna räkneproblem och svarar med en hel mening.', short: 'Att skriva egna räkneproblem till en uträkning.' }),
};
