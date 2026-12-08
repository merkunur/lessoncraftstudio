#!/usr/bin/env node
/**
 * The click-rate test is ENDED (operator 2026-12-08: "best SEO possible on every page"; nothing is held back).
 * This writes a new Google title + meta description for every under-clicked landing / topic page found in the
 * Search Console export of 2026-12-07 (3 months): position <= 15, >= 150 impressions, CTR below 0.6 x the site's
 * own CTR-by-position curve, plus the test's 25 control pages (all below the curve). The 25 pages changed on
 * 2026-11-26 keep their texts (11 days of data cannot judge them).
 *
 *   landing:<loc>                    frontend/content/seo-landing/<loc>.json  entry by slug: title, metaDescription
 *   override:<loc>:<section>:<key>   frontend/content/topic-seo-overrides/<loc>.json [section][key]: title, metaDescription
 *                                    (a missing singleAxis entry is created with these two fields only; its h1 falls
 *                                    back to the template exactly as before)
 *
 * Writes a JSON file only if it round-trips byte for byte in its own format, then proves that only title /
 * metaDescription leaves differ. Checks per page: title <= 60 characters (before " · LessonCraftStudio"),
 * description 120-160; per landing file: no duplicate title or description and no shared first-50-character title.
 *
 *   node docs/SEO/ctr-test-2026-11/apply-all.js            dry run
 *   node docs/SEO/ctr-test-2026-11/apply-all.js --write
 */
'use strict';
const fs = require('fs');
const path = require('path');
const REPO = path.join(__dirname, '..', '..', '..');
const WRITE = process.argv.includes('--write');

/** [path, source, title, description] */
const T = [
  // ---------- it: landings ----------
  ['/it/worksheets/numeri-tratteggiati', 'landing:it', 'Numeri tratteggiati da stampare PDF – da 0 a 9, infanzia', 'Numeri tratteggiati da 0 a 9 da ripassare: per ogni cifra il modello, il punto di partenza e le frecce che guidano la mano. Scheda PDF gratis per l’infanzia.'],
  ['/it/worksheets/numeri-tratteggiati-da-1-a-10', 'landing:it', 'Numeri tratteggiati da 1 a 10 da stampare – infanzia (PDF)', 'Numeri tratteggiati da 1 a 10 da ripassare in ordine, con modello, punto di partenza e frecce; il 10 è il primo numero con due cifre. Scheda PDF gratis.'],
  ['/it/worksheets/linea-dei-numeri-fino-a-20', 'landing:it', 'Linea dei numeri fino a 20 da stampare – classe prima', 'Linea dei numeri da 0 a 20 per la classe prima: quattro rette con le etichette ogni cinque e tre frecce per retta; si scrive il numero indicato. PDF gratis.'],
  ['/it/worksheets/linea-dei-numeri-da-20-a-40', 'landing:it', 'Linea dei numeri da 20 a 40 da stampare – classe prima', 'Linea dei numeri da 20 a 40 per la classe prima: quattro rette che non partono da zero, etichette ogni cinque e dodici frecce da leggere. Scheda PDF gratis.'],
  ['/it/worksheets/linea-dei-numeri-fino-a-50', 'landing:it', 'Linea dei numeri fino a 50 da stampare – classe prima', 'Linea dei numeri da 0 a 50 per la classe prima: quattro rette con i numeri scritti solo di dieci in dieci e dodici frecce sui numeri da scrivere. PDF gratis.'],
  ['/it/worksheets/linea-dei-numeri-salti-di-5-fino-a-50', 'landing:it', 'Linea dei numeri con salti di 5 fino a 50 – classe prima', 'Linea dei numeri fino a 50 con una tacca ogni cinque: scritti solo 0, 25 e 50, sei frecce da leggere contando per salti. Classe prima, scheda PDF gratis.'],
  ['/it/worksheets/linea-dei-numeri-da-40-a-60', 'landing:it', 'Linea dei numeri da 40 a 60 da stampare – classe seconda', 'Linea dei numeri da 40 a 60 per la classe seconda: tre rette con le etichette ogni cinque e sei frecce sui numeri da scrivere. Scheda PDF gratis da stampare.'],
  ['/it/worksheets/linea-dei-numeri-da-60-a-100', 'landing:it', 'Linea dei numeri da 60 a 100 da stampare – classe seconda', 'Linea dei numeri da 60 a 100 per la classe seconda: tre rette con una tacca per ogni unità, etichette ogni cinque e sei frecce da leggere. Scheda PDF gratis.'],
  ['/it/worksheets/geometria-solidi-classe-seconda', 'landing:it', 'Geometria classe seconda: solidi e simmetria – schede PDF', 'Schede di geometria per la classe seconda: facce, spigoli e vertici dei solidi, figure piane o solide, l’asse di simmetria. Da stampare gratis in PDF.'],
  ['/it/worksheets/geometria-classe-terza-perimetro-area', 'landing:it', 'Geometria classe terza: perimetro e area – schede PDF', 'Schede di geometria per la classe terza: i quadrilateri, gli angoli retti, il perimetro e l’area, gli assi di simmetria. Da stampare gratis in PDF.'],
  ['/it/worksheets/tabella-dei-numeri-classe-prima', 'landing:it', 'Tabella dei numeri fino a 100 da stampare – classe prima', 'Schede con la tabella dei numeri fino a 100 per la classe prima: completare la griglia, contare per 2, 5 e 10, uno in più e dieci in più. PDF gratis.'],
  ['/it/worksheets/le-domande-della-frase-chi-che-cosa-dove', 'landing:it', 'Chi, che cosa, dove: le domande della frase – classe prima', 'Sette frasi con una parte evidenziata: il bambino cerchia la domanda giusta tra Chi, Che cosa e Dove. Scheda di grammatica per la classe prima, PDF gratis.'],
  ['/it/worksheets/tre-problemi-misti-per-e-diviso', 'landing:it', 'Problemi misti per la classe terza: per e diviso (PDF)', 'Tre problemi misti per la terza elementare: una moltiplicazione, una divisione per ripartizione e una per contenenza, con la frase di risposta. PDF gratis.'],
  ['/it/worksheets/divisioni-con-il-resto-esercizi-in-riga', 'landing:it', 'Divisioni con il resto in riga – esercizi classe terza PDF', 'Dieci divisioni con il resto nelle tabelline dal 2 al 5, come 28 : 5 e 39 : 4: si scrivono il risultato e il resto. Esercizi per la classe terza, PDF gratis.'],
  ['/it/worksheets/storie-in-sequenza-numera-le-vignette', 'landing:it', 'Storie in sequenza infanzia da stampare: numera le vignette', 'Due storie di quattro vignette da mettere in ordine, la banana sbucciata e il gioco della campana: il bambino scrive 1, 2, 3, 4. Infanzia, PDF gratis.'],
  ['/it/worksheets/storie-in-sequenza-che-cosa-succede-dopo', 'landing:it', 'Storie in sequenza PDF: che cosa succede dopo? Classe prima', 'Tre storie di tre vignette e una cornice vuota: la mela, la catena di carta, il pupazzo di neve. Il bambino cerchia la vignetta che viene dopo. PDF gratis.'],
  ['/it/worksheets/leggere-la-legenda-di-una-mappa', 'landing:it', 'Mappa con legenda per bambini – scheda classe prima PDF', 'Una mappa del parco vista dall’alto con cinque simboli in legenda: il bambino trova ponti, alberi, panchine, cespugli e aiuole, li conta e scrive quanti sono.'],
  ['/it/worksheets/corsivo-classe-prima-le-vocali', 'landing:it', 'Corsivo classe prima: le vocali da ripassare (PDF gratis)', 'Le vocali a, e, i, o, u in corsivo minuscolo: un modello, gruppi di lettere legate da ripassare e una riga per scriverle. Rigatura di classe prima, PDF gratis.'],
  ['/it/worksheets/i-punti-cardinali-completa-la-rosa-dei-venti', 'landing:it', 'Rosa dei venti e punti cardinali – scheda classe seconda', 'Sei rose dei venti, dritte e girate, con il nord colorato e una lettera scritta: il bambino completa le tre lettere che mancano. Classe seconda, PDF gratis.'],
  ['/it/worksheets/la-sillaba-mancante-in-giro-per-casa', 'landing:it', 'La sillaba mancante – scheda classe prima da stampare PDF', 'Otto oggetti di casa con il nome scritto e una sillaba al posto di un riquadro: si dice la parola e si scrive la sillaba che manca. Classe prima, PDF.'],
  ['/it/worksheets/lavarsi-i-denti-prima-durante-e-dopo', 'landing:it', 'Lavarsi i denti: prima, durante e dopo – scheda classe prima', 'Sette disegni sull’igiene dei denti, dal dentifricio sullo spazzolino al dente che brilla: per ognuno si cerchia prima, durante o dopo. Classe prima, PDF.'],
  ['/it/worksheets/come-lavarsi-le-mani-numera-le-fasi', 'landing:it', 'Come lavarsi le mani: le fasi in ordine – scheda infanzia', 'Cinque disegni mescolati: bagnare, insaponare, strofinare, sciacquare e asciugare le mani. Il bambino scrive il numero da 1 a 5 per ogni fase. PDF gratis.'],
  ['/it/worksheets/le-parti-della-pianta-e-le-loro-funzioni', 'landing:it', 'Le parti della pianta e le loro funzioni – classe seconda', 'Una pianta con cinque parti numerate, dal fusto alle radici, e cinque funzioni da abbinare, dall’assorbire l’acqua al fare il cibo con la luce. PDF gratis.'],
  ['/it/worksheets/unisci-i-puntini-1-10', 'landing:it', 'Unisci i puntini da 1 a 10 da stampare PDF – infanzia', 'Unisci i puntini da 1 a 10 per la scuola dell’infanzia: dieci puntini numerati, parte del disegno già stampata e la striscia dei numeri in fondo. PDF gratis.'],
  ['/it/worksheets/unisci-i-puntini-1-20', 'landing:it', 'Unisci i puntini da 1 a 20 da stampare – infanzia (PDF)', 'Unisci i puntini da 1 a 20 per la scuola dell’infanzia: si parte dal punto arancione, si collegano i venti puntini in ordine e appare il disegno. PDF gratis.'],
  ['/it/worksheets/unisci-i-puntini-11-30', 'landing:it', 'Unisci i puntini fino a 30 – da 11 a 30, scheda infanzia', 'Unisci i puntini da 11 a 30: venti puntini numerati e nessun contorno stampato, il disegno compare solo se la sequenza è completa. Infanzia, PDF gratis.'],
  ['/it/worksheets/unisci-i-puntini-di-10-in-10', 'landing:it', 'Unisci i puntini di 10 in 10 fino a 100 – classe seconda', 'Unisci i puntini contando di 10 in 10, dal 10 al 100: dieci puntini, parte del contorno già stampata e la striscia delle decine. Classe seconda, PDF gratis.'],
  ['/it/worksheets/abbina-le-ombre-abbina-l-ombra-primavera-1941', 'landing:it', 'Abbina le ombre di primavera – scheda infanzia da stampare', 'Gioco delle ombre di primavera per la scuola dell’infanzia: il bambino collega ogni immagine colorata alla sua ombra nera. Da stampare in PDF gratis o online.'],
  ['/it/worksheets/simmetria-sui-quadretti', 'landing:it', 'Simmetria sui quadretti da completare – classe seconda PDF', 'Quattro disegni sui quadretti fatti solo a metà: il bambino colora i quadretti dall’altra parte della linea, come in uno specchio. Classe seconda, PDF gratis.'],
  ['/it/worksheets/pregrafismo-ripasso-cinque-tracciati', 'landing:it', 'Schede di pregrafismo da stampare – ripasso per l’infanzia', 'Pregrafismo per la scuola dell’infanzia: linea, onda, zigzag, coppette e ponticelli in cinque corsie da ripassare dal punto arancione. PDF gratis da stampare.'],
  ['/it/worksheets/addizioni-in-colonna-a-tre-cifre', 'landing:it', 'Addizioni in colonna a tre cifre senza riporto (PDF)', 'Sei addizioni in colonna a tre cifre senza riporto, con le caselle di centinaia, decine e unità già pronte. Scheda per la classe seconda, PDF gratis.'],
  ['/it/worksheets/numero-mancante-fino-a-10', 'landing:it', 'Il numero mancante fino a 10 – scheda classe prima PDF', 'Operazioni entro il 10 con un quadratino vuoto: il bambino trova il numero mancante che rende vera l’uguaglianza e lo scrive. Classe prima, scheda PDF gratis.'],
  ['/it/worksheets/famiglie-di-parole-con-le-immagini', 'landing:it', 'Famiglie di parole con le immagini – classe prima PDF', 'Sei immagini, dalla foglia alla stella, e tre parole per ognuna: si cerchia quella della stessa famiglia, come fogliame o lunare. Classe prima, PDF.'],
  ['/it/worksheets/i-continenti-scrivi-i-loro-nomi', 'landing:it', 'I continenti da scrivere sul planisfero – classe seconda', 'Un planisfero con sei numeri: il bambino scrive Europa, Asia, America, Africa, Oceania e Antartide sulle righe. Scheda di geografia per la classe seconda, PDF.'],
  ['/it/worksheets/inglese-abbinamento-nomi-professioni-3dc1', 'landing:it', 'Professioni in inglese per bambini: abbina parole e immagini', 'Scheda di inglese per bambini: infermieri, piloti, cassieri e altri mestieri da collegare con una linea al loro nome in inglese. Da stampare in PDF gratis.'],
  ['/it/worksheets/tangram-da-ritagliare', 'landing:it', 'Tangram da ritagliare e stampare – sette pezzi (PDF)', 'Tangram da ritagliare per l’infanzia: un quadrato con i sette pezzi, la legenda dei colori e due figure da ricoprire, il gatto e il rettangolo. PDF gratis.'],
  ['/it/worksheets/dettato-muto-caselle-e-iniziale', 'landing:it', 'Dettato muto con caselle e iniziale – classe prima PDF', 'Dettato muto per la classe prima: sei giocattoli, la prima lettera già scritta e una casella per ogni lettera del nome, senza elenco di parole. PDF gratis.'],
  ['/it/worksheets/grafici-classe-prima', 'landing:it', 'Grafici classe prima: pittogrammi e istogrammi da stampare', 'Schede di grafici per la classe prima: leggere pittogrammi e primi istogrammi, contare le figure e scoprire quale gruppo ha di più. Da stampare gratis in PDF.'],
  ['/it/worksheets/visto-di-lato-e-visto-dall-alto', 'landing:it', 'Visto di lato e visto dall’alto – scheda infanzia PDF', 'Cinque oggetti visti di lato, auto, tazza, tavolo, cono e sedia, da collegare con una linea allo stesso oggetto visto dall’alto. Infanzia, scheda PDF gratis.'],
  // ---------- it: topics ----------
  ['/it/topic/dettato-muto', 'override:it:singleAxis:write-the-word', 'Dettato muto classe prima – schede da stampare PDF', 'Schede di dettato muto per la classe prima: il bambino scrive il nome di ogni figura, con la lista di parole, con le caselle o senza aiuti. PDF gratis.'],
  ['/it/topic/decine-e-unita', 'override:it:singleAxis:base-ten', 'Decine e unità: esercizi da stampare – schede PDF', 'Esercizi su decine e unità: comporre e scomporre i numeri con i blocchi delle decine e delle unità. Schede da stampare in PDF gratis o da fare online.'],
  ['/it/topic/unisci-i-puntini', 'override:it:singleAxis:dot-to-dot', 'Unisci i puntini da stampare PDF – da 1 a 10, 20 e 30', 'Schede unisci i puntini: collega i numeri in ordine, da 1 a 10, da 1 a 20, da 11 a 30 e di 10 in 10, e scopri il disegno nascosto. PDF gratis da stampare.'],
  ['/it/topic/parole-in-rima', 'override:it:singleAxis:rhyming-words', 'Parole in rima classe prima – schede da stampare PDF', 'Schede sulle parole in rima: cerchia il disegno che fa rima, decidi se due parole rimano, ordina le famiglie di rime e completa le filastrocche. PDF gratis.'],
  ['/it/topic/piu-o-meno', 'override:it:singleAxis:more-less', 'Di più o di meno: confrontare quantità – schede infanzia', 'Dove ci sono più oggetti e dove di meno? Schede illustrate per confrontare le quantità alla scuola dell’infanzia: da stampare in PDF gratis o da fare online.'],
  ['/it/topic/i-sinonimi', 'override:it:singleAxis:synonyms', 'I sinonimi: schede da stampare per la primaria (PDF)', 'Schede sui sinonimi: cerchia la parola che vuol dire la stessa cosa, abbina le coppie, scegli tra sfumature di significato e i sinonimi di dire. PDF gratis.'],

  // ---------- fr ----------
  ['/fr/worksheets/ecriture-des-nombres-1-10', 'landing:fr', 'Chiffres de 1 à 10 à imprimer – écriture, maternelle PDF', 'Fiche d’écriture des nombres de 1 à 10 : point de départ orange, flèches et pointillés à repasser, puis le 10 en deux chiffres. Maternelle, PDF gratuit.'],
  ['/fr/worksheets/ecriture-des-nombres-11-20', 'landing:fr', 'Écriture des nombres de 11 à 20 – fiche GS-CP à imprimer', 'Les nombres de 11 à 20 à repasser, chacun en deux chiffres : la dizaine devant, l’unité derrière, avec point de départ et flèches. Fiche GS-CP, PDF gratuit.'],
  ['/fr/worksheets/ecriture-des-chiffres-0-4', 'landing:fr', 'Écriture des chiffres de 0 à 4 – maternelle, PDF gratuit', 'Les chiffres 0, 1, 2, 3 et 4 en grand format, avec un point de départ orange, des flèches et des pointillés à repasser. Fiche d’écriture maternelle en PDF.'],
  ['/fr/worksheets/graphisme-maternelle', 'landing:fr', 'Graphisme maternelle à imprimer – boucles, vagues, zigzags', 'Fiche de graphisme pour la maternelle : boucles, vagues et zigzags à repasser du point orange jusqu’au petit animal, sans lever le crayon. PDF gratuit.'],
  ['/fr/worksheets/trouve-les-objets-je-vois-je-vois-ete-143f', 'landing:fr', 'Cherche et trouve à imprimer – l’été, maternelle (PDF)', 'Cherche et trouve d’été pour la maternelle : des glaces se cachent dans une grande image, l’enfant les repère et les entoure. Fiche à imprimer en PDF gratuit.'],
  ['/fr/worksheets/reproduction-sur-quadrillage-maternelle', 'landing:fr', 'Reproduction sur quadrillage maternelle – fiche à imprimer', 'Reproduction sur quadrillage : l’enfant observe un dessin en cases, un canard ou un bateau, et colorie les mêmes cases dans la grille vide. Maternelle, PDF.'],
  ['/fr/worksheets/les-parties-de-la-plante-cp', 'landing:fr', 'Les parties de la plante CP – fiche à légender (PDF)', 'Une plante en pot avec six étiquettes numérotées : racines, tige, feuille, fleur, fruit, graine. L’enfant écrit chaque nom sur la bonne ligne. CP, PDF gratuit.'],
  ['/fr/worksheets/le-radical-dans-la-phrase-ce2', 'landing:fr', 'Le radical et les familles de mots – exercices CE2 (PDF)', 'Deux familles de mots, autour de grand et de saut, et huit phrases à trou : l’enfant place chaque mot de la famille dans la bonne phrase. CE2, PDF gratuit.'],
  ['/fr/worksheets/entourer-la-bonne-syllabe', 'landing:fr', 'Entoure la bonne syllabe – fiche de lecture CP à imprimer', 'Lecture de syllabes au CP : sous chaque image, trois étiquettes comme ma, mou, me ; l’enfant entoure la syllabe par laquelle commence le mot. PDF gratuit.'],
  ['/fr/worksheets/images-sequentielles-a-decouper-d-abord-ensuite-enfin', 'landing:fr', 'Images séquentielles à découper GS – d’abord, ensuite, enfin', 'Deux histoires en trois images à découper, une pomme qu’on mange et une carte qu’on écrit, à coller dans les cadres D’abord, Ensuite, Enfin. Maternelle, PDF.'],

  // ---------- nl ----------
  ['/nl/topic/groep-3/woordzoeker', 'override:nl:intersection:grade-1__wordsearch', 'Woordzoeker groep 3 – gratis printen of online (PDF)', 'Woordzoekers voor groep 3 met plaatjes als hint: zoek elk woord in het letterraster en omcirkel het. Per thema gratis te printen als pdf of online te spelen.'],
  ['/nl/topic/turven', 'override:nl:singleAxis:tally-counting', 'Turven groep 3 – werkbladen turfstreepjes tellen (PDF)', 'Werkbladen turven: tel de turfstreepjes en koppel elk turfgroepje aan het getal dat het aangeeft. Turven leren lezen in groep 3, gratis te printen of online.'],
  ['/nl/worksheets/afronden-op-tientallen-en-honderdtallen', 'landing:nl', 'Afronden op tientallen en honderdtallen – werkblad groep 5', 'Acht getallen van drie cijfers, elk twee keer afronden: eerst op het tiental, dan op het honderdtal. Rekenwerkblad voor groep 5, gratis te printen als pdf.'],
  ['/nl/worksheets/van-stip-naar-stip-1-tot-20', 'landing:nl', 'Van stip naar stip tot 20 – werkblad kleuters (gratis PDF)', 'Verbind twintig genummerde stippen, van de oranje 1 tot en met 20, en ontdek het plaatje. Werkblad van stip naar stip voor kleuters, gratis te printen.'],
  ['/nl/worksheets/schrijfpatronen-oefenen', 'landing:nl', 'Schrijfpatronen werkbladen kleuters – gratis printen (PDF)', 'Schrijfpatronen oefenen met kleuters: lussen, golven en zigzaglijnen natrekken vanaf de oranje startstip tot aan het dier aan het eind. Gratis pdf.'],
  ['/nl/worksheets/splitsen-van-10-met-stippen', 'landing:nl', 'Splitsen tot 10 met stippen – werkblad (gratis PDF)', 'Werkblad splitsen van 10: vul in elke splitsing het ontbrekende deel in en controleer het met de stippen. Van 9 en 1 tot 5 en 5, gratis pdf om te printen.'],
  ['/nl/worksheets/woorden-aan-elkaar-schrijven-bij-plaatjes', 'landing:nl', 'Woorden aan elkaar schrijven – werkblad groep 4 (PDF)', 'Vier plaatjes, zoals een leeuw en een citroen, met het woord in verbonden schrift om over te trekken en daarna zelf te schrijven. Groep 4, gratis pdf.'],
  ['/nl/worksheets/knippen-en-plakken-twee-groepen', 'landing:nl', 'Knippen en plakken kleuters – sorteren in twee groepen', 'Knipwerkblad voor kleuters: knip acht plaatjes uit en plak ze in de juiste van twee groepen. Er is een versie met dieren en een met voertuigen. Gratis pdf.'],
  ['/nl/worksheets/begin-midden-en-eind-van-een-verhaal-tekenen', 'landing:nl', 'Begin, midden en eind van een verhaal – werkblad groep 3', 'Twee verhalen met het begin en het eind al getekend: het kind tekent in het lege vak wat er in het midden gebeurt. Werkblad voor groep 3, gratis pdf.'],
  ['/nl/worksheets/cijfers-schrijven-5-tot-9', 'landing:nl', 'Cijfers leren schrijven 5 tot 9 – werkblad kleuters (PDF)', 'Cijfers schrijven van 5 tot 9 in groot formaat: start bij de oranje stip, volg de pijltjes en trek de stippelcijfers na. Gratis werkblad voor kleuters.'],
  ['/nl/worksheets/getallen-schrijven-11-tot-20', 'landing:nl', 'Getallen schrijven 11 tot 20 – werkblad (gratis PDF)', 'Getallen schrijven van 11 tot en met 20, elk in twee vakjes: links het tiental, rechts de eenheid. Met startstip en pijltjes. Gratis werkblad om te printen.'],

  // ---------- sv ----------
  ['/sv/topic/hundraruta', 'override:sv:singleAxis:number-charts', 'Hundraruta att skriva ut – arbetsblad 0–100 (PDF)', 'Arbetsblad med hundraruta: hitta tal, fyll i luckor och upptäck mönster i talområdet upp till 100. Övningar, inte bara en tom ruta. Gratis PDF att skriva ut.'],
  ['/sv/topic/multiplikationstabeller', 'override:sv:singleAxis:multiplication-tables', 'Multiplikationstabellerna åk 3 – arbetsblad att skriva ut', 'Arbetsblad för åk 3: träna multiplikationstabellerna en tabell i taget, som 2:ans tabell med dubblor och 5:ans tabell med femhopp. Gratis PDF att skriva ut.'],
  ['/sv/topic/spara-siffror', 'override:sv:singleAxis:number-tracing', 'Spåra siffror – arbetsblad gratis att skriva ut (PDF)', 'Arbetsblad där barnet spårar siffrorna 0–9 med startprick och pilar, så att siffrorna formas rätt från början. Gratis att skriva ut som PDF.'],
  ['/sv/worksheets/spara-siffror-0-4', 'landing:sv', 'Spåra siffrorna 0–4 – arbetsblad att skriva ut gratis', 'Barnet spårar siffrorna 0, 1, 2, 3 och 4 i extra stort format, med orange startprick och pilar som visar åt vilket håll pennan går. Gratis PDF att skriva ut.'],
  ['/sv/worksheets/tiokompisar', 'landing:sv', 'Tiokompisar arbetsblad gratis – skriv ut som PDF', 'Arbetsblad med tiokompisar: sex uppdelningar av talet 10 där en del saknas, och barnet skriver talet som fattas i den tomma cirkeln. Gratis PDF att skriva ut.'],
  ['/sv/worksheets/klockan-arbetsblad-ak-1', 'landing:sv', 'Klockan åk 1 – arbetsblad hel och halv timme att skriva ut', 'Öva på klockan i åk 1: läs av hela och halva timmar på en analog klocka, skriv tiden och rita visarna. Arbetsblad gratis att skriva ut som PDF.'],
  ['/sv/worksheets/brak-tallinjen-ak-3', 'landing:sv', 'Arbetsblad bråk åk 3 – tallinje och likvärdiga bråk (PDF)', 'Bråk i åk 3: namnge och färglägg bråk, placera dem på tallinjen, hitta likvärdiga bråk och jämför dem. Arbetsblad gratis att skriva ut som PDF.'],
  ['/sv/worksheets/hundraruta-ak-1', 'landing:sv', 'Hundraruta åk 1 – arbetsblad att skriva ut gratis', 'Hundraruta för åk 1: fyll i talen som saknas, hoppräkna med 2, 5 och 10 och öva 1 mer, 1 mindre och 10 mer. Arbetsblad gratis att skriva ut som PDF.'],
  ['/sv/worksheets/las-av-tallinjen-0-30', 'landing:sv', 'Tallinje 0–30 arbetsblad åk 1 – skriv ut gratis (PDF)', 'Tallinje arbetsblad för åk 1: fyra tallinjer från 0 till 30 med siffror vid vart femte streck och tolv pilar att läsa av. Gratis PDF att skriva ut.'],
  ['/sv/worksheets/spara-sma-bokstaver-g-till-l', 'landing:sv', 'Spåra bokstäver g–l – arbetsblad gratis att skriva ut', 'Spåra de små bokstäverna g, h, i, j, k och l på skrivlinjer: svansarna på g och j, staplarna på h, k och l och prickarna på i och j. Gratis PDF.'],
  ['/sv/worksheets/klipp-och-klistra-sortering', 'landing:sv', 'Klipp och klistra – sorteringsövning för barn (PDF gratis)', 'Klippövning för barn: klipp ut djurbilderna, sortera dem och klistra in varje bild i rätt ruta. Saxvana och sorteringstänk på samma blad. Gratis PDF.'],
  ['/sv/worksheets/tangram-klipp-ut-de-sju-bitarna', 'landing:sv', 'Tangram att skriva ut – klipp ut bitarna och lägg figurer', 'Tangram att skriva ut: en kvadrat med alla sju bitar, färgrutor och två figurer i full storlek att lägga. För förskoleklass, gratis PDF att klippa ut.'],

  // ---------- de ----------
  ['/de/worksheets/tiersteckbrief-waldtiere-2-klasse', 'landing:de', 'Steckbrief Waldtiere Vorlage – 2. Klasse zum Ausdrucken', 'Tiersteckbrief zum Ausfüllen: Bild und Name eines Waldtiers, sechs Zeilen von der Tiergruppe bis „Kann es fliegen?“ und ein Feld für den Lebensraum.'],
  ['/de/worksheets/saetze-abschreiben-vereinfachte-ausgangsschrift', 'landing:de', 'Sätze abschreiben in Schreibschrift (VA) – 3. Klasse PDF', 'Drei Sätze in Druckschrift zum Abschreiben in der Vereinfachten Ausgangsschrift: Den ersten spurt das Kind nach, die anderen schreibt es selbst. Gratis als PDF.'],
  ['/de/worksheets/buchstabenverbindungen-schreibschrift', 'landing:de', 'Buchstabenverbindungen Schreibschrift (VA) – 2. Klasse', 'Fünf schwierige Buchstabenverbindungen der Vereinfachten Ausgangsschrift mit Wort: or in Tor, ob in Robbe, br in Zebra, ch in Buch, ei in Seife. Gratis-PDF.'],
  ['/de/worksheets/schreibschrift-grossbuchstaben-lateinische-ausgangsschrift', 'landing:de', 'Großbuchstaben in Schreibschrift (LA) – 2. Klasse, PDF', 'Fünf Großbuchstaben der Lateinischen Ausgangsschrift mit Vornamen: E wie Emma, B wie Ben, M wie Mia, F wie Finn, L wie Lina. Nachspuren und selbst schreiben.'],
  ['/de/worksheets/silbenkoenig-vokal-in-jeder-silbe-spielzeug', 'landing:de', 'Silbenkönig: Vokale in Silbenbögen finden – 1. Klasse PDF', 'Die Silbenbögen sind schon gedruckt, und das Kind setzt in jedem Bogen einen Punkt unter den Vokal, den Silbenkönig. Sechs Spielzeugwörter, 1. Klasse, PDF.'],
  ['/de/worksheets/aufgabenfamilien', 'landing:de', 'Aufgabenfamilien bis 20 – Arbeitsblatt 1. Klasse (PDF)', 'Aufgabenfamilien üben: Aus den drei Zahlen im Rechenhaus bildet das Kind zwei Plus- und zwei Minusaufgaben. Arbeitsblatt für die 1. Klasse, kostenlos als PDF.'],

  // ---------- en ----------
  ['/en/topic/activities', 'override:en:singleAxis:activities', 'Action Words Worksheets – Everyday Activities, Free PDF', 'Action words worksheets for kids: match and name everyday activities such as running, reading and painting. Picture vocabulary pages as a free PDF or online.'],
  ['/en/topic/shadow-match', 'override:en:singleAxis:shadow-match', 'Shadow Matching Worksheets for Preschool & Kindergarten', 'Shadow matching worksheets: kids match each picture to its black silhouette. Visual discrimination practice for preschool and kindergarten, free PDF or online.'],
  ['/en/topic/kindergarten/missing-pieces', 'override:en:intersection:kindergarten__missing-pieces', 'Missing Parts Worksheets for Kindergarten – Free PDF', 'Kindergarten missing parts worksheets: kids look at each picture, find the piece that completes it and fit it into place. Free printable PDF or play online.'],
  ['/en/topic/weather', 'override:en:singleAxis:weather', 'Weather Worksheets for Kindergarten – Sun, Rain & Snow', 'Weather worksheets for kindergarten and up: sun, rain, clouds and snow in matching, sorting and vocabulary pages. Free printable PDF or play online.'],
  ['/en/topic/kindergarten/odd-one-out', 'override:en:intersection:kindergarten__odd-one-out', 'Odd One Out Worksheets for Kindergarten – Free PDF', 'Kindergarten odd one out worksheets: kids circle the picture that does not belong in each row and say why. Printable logic PDFs with answers, or play online.'],
  ['/en/topic/camping', 'override:en:singleAxis:camping', 'Camping Worksheets for Kindergarten – Free Printables', 'Camping theme worksheets for kids: tents, campfires and trail gear in counting, matching and puzzle pages. A free printable PDF for every sheet, or play online.'],
  ['/en/worksheets/number-charts-grade-2', 'landing:en', 'Number Chart Worksheets for 2nd Grade – Skip Counting PDF', '2nd grade number chart worksheets: skip-count by 3s and 4s, find 100 more and 100 less, and spot the odd numbers on the chart. Free printable PDF.'],
  ['/en/worksheets/number-line-20-to-40', 'landing:en', 'Number Line 20 to 40 Worksheet – 1st Grade Free PDF', 'Number line 20 to 40 worksheet for 1st grade: four lines labeled every five, with three arrows each pointing at a tick to name. Free printable PDF.'],
  ['/en/worksheets/french-matching-name-activities-5fa4', 'landing:en', 'French Action Words for Kids – Picture-Word Matching', 'Learn French action words: kids read the French words for running, jumping, swimming and more, then draw a line to each picture. A free printable PDF.'],
  ['/en/worksheets/yesterday-today-tomorrow-worksheet', 'landing:en', 'Yesterday Today Tomorrow Worksheet – 1st Grade Free PDF', 'Yesterday, today, tomorrow worksheet for 1st grade: six rows, each with a day of the week in the middle; kids write the day before and the day after. Free PDF.'],

  // ---------- es (Mexico) ----------
  ['/es/topic/clasificar-imagenes', 'override:es:singleAxis:picture-sort', 'Clasificar imágenes para preescolar – fichas para imprimir', 'Clasifica las imágenes en dos grupos: animales o vehículos, frutas o verduras. Actividades de clasificación para preescolar, en PDF gratis o en línea.'],
  ['/es/topic/el-intruso', 'override:es:singleAxis:odd-one-out', 'Encuentra el intruso – fichas para preescolar (PDF)', '¿Cuál no pertenece al grupo? El niño marca el intruso entre los dibujos y explica por qué. Razonamiento lógico para preescolar, en PDF gratis o en línea.'],
  ['/es/worksheets/secuencia-de-imagenes-para-crear-cuentos-segundo-grado', 'landing:es', 'Secuencia de imágenes para crear cuentos – 2º grado PDF', 'Cuatro imágenes en orden de una cerca que se pinta, palabras de apoyo y renglones que empiezan con Primero, Después, Luego y Al final. 2º grado, PDF gratis.'],
  ['/es/worksheets/tangram-cuatro-sombras-para-armar', 'landing:es', 'Tangram sombras para armar – ficha de primer grado (PDF)', 'Cuatro siluetas de tangram para armar con las siete piezas, sin líneas de ayuda: un gato, una flecha, un rectángulo y un cuadrado. Primer grado, PDF gratis.'],
  ['/es/worksheets/recta-numerica-primer-grado', 'landing:es', 'Recta numérica para imprimir – hasta 20, primer grado', 'Recta numérica del 0 al 20 para primer grado: cuatro rectas con flechas en marcas sin número; el niño cuenta desde la marca más cercana y escribe el número.'],
  ['/es/worksheets/recta-numerica-de-10-en-10-hasta-100-primer-grado', 'landing:es', 'Recta numérica de 10 en 10 hasta 100 – primer grado PDF', 'Recta numérica de 10 en 10 hasta el 100 para primer grado: solo el 0, el 50 y el 100 escritos y seis flechas sobre decenas para completar. PDF gratis.'],
  ['/es/worksheets/oraciones-para-copiar-en-letra-cursiva', 'landing:es', 'Oraciones para copiar en letra cursiva – tercer grado PDF', 'Tres oraciones en letra script para copiar en cursiva: la primera con modelo gris para repasar, las otras en renglones de doble raya. Tercer grado, PDF gratis.'],
  ['/es/worksheets/meses-del-ano-en-orden-primer-grado', 'landing:es', 'Los meses del año en orden – ficha de primer grado PDF', 'Actividad de los meses del año para primer grado: doce meses revueltos; enero ya tiene el 1 y el niño numera los demás del 2 al 12. PDF gratis para imprimir.'],

  // ---------- pt (Brazil) ----------
  ['/pt/worksheets/atividade-de-matematica-4-simbolos-soma-sub-natal-8ae2', 'landing:pt', 'Atividade de matemática de Natal 2º ano – contas com figuras', 'Contas de Natal para o 2º ano: cada figura de Natal esconde um número; a criança descobre os valores e resolve contas de mais e de menos. PDF grátis.'],
  ['/pt/worksheets/atividade-de-matematica-2-simbolos-soma-sub-natal-c1ec', 'landing:pt', 'Matemática de Natal 1º ano: contas com duas figuras (PDF)', 'Continhas de Natal para o 1º ano: árvores, bolas e meias escondem números; a criança descobre o valor de cada figura e resolve a conta. PDF grátis.'],
  ['/pt/worksheets/subtracao-misto-natal-3a8a', 'landing:pt', 'Subtração até 20 de Natal – atividade 1º ano (PDF grátis)', 'Subtração até 20 com figuras de Natal para o 1º ano: contar as figuras, tirar o número e achar quanto sobra, com contas variadas. PDF grátis para imprimir.'],
  ['/pt/worksheets/amigos-do-10-com-bolinhas', 'landing:pt', 'Amigos do 10 com bolinhas – atividade para imprimir (PDF)', 'Amigos do 10 para a educação infantil: a criança conta as bolinhas da parte pronta e escreve quantas faltam para completar dez. Atividade em PDF grátis.'],

  // ---------- fi ----------
  ['/fi/worksheets/tangram', 'landing:fi', 'Tangram-tehtäviä esikouluun – tulostettava PDF', 'Tangram-tehtävä esikouluun: väritä seitsemän palaa väriavaimen mukaan, leikkaa ne irti ja kokoa niistä kissa ja suorakulmio. Ilmainen tulostettava PDF.'],
  ['/fi/worksheets/labyrintti-hedelmat', 'landing:fi', 'Hedelmälabyrintti – tulostettava labyrinttitehtävä (PDF)', 'Labyrinttitehtävä hedelmäkuvilla: lapsi etsii reitin lähtöruudun hedelmältä maalin hedelmään, ja oikeita reittejä on aina vain yksi. Ilmainen tulostettava PDF.'],
  ['/fi/worksheets/kymppiparit', 'landing:fi', 'Lukujen hajotelmat: kymppiparit esikouluun (PDF)', 'Kymppiparit: kuusi luvun 10 hajotelmaa, joissa toinen osa puuttuu. Lapsi kirjoittaa tyhjään ympyrään puuttuvan luvun, niin että yhteensä tulee kymmenen.'],

  // ---------- no ----------
  ['/no/worksheets/prikk-til-prikk-med-bokstaver', 'landing:no', 'Prikk til prikk med bokstaver – utskrift gratis, 1. trinn', 'Prikk til prikk med alfabetet: tjue prikker merket fra a til t, og barnet trekker strek fra bokstav til bokstav til figuren kommer fram. Gratis PDF, 1. trinn.'],
  ['/no/worksheets/labyrinter-for-barn', 'landing:no', 'Labyrinter for barn – oppgaveark til utskrift (gratis PDF)', 'Labyrint for barn: én stor labyrint med en leke ved start og målet nederst. Barnet finner veien med blyanten og trener planlegging og blyantkontroll.'],
  ['/no/worksheets/fargelegg-pluss-og-minus', 'landing:no', 'Regn og fargelegg: pluss og minus – 1. trinn (PDF)', 'Pluss- og minusstykker om hverandre, og fargekoden viser hvilken farge hvert svar gir. Barnet må lese regnetegnet før det regner. 1. trinn, gratis PDF.'],
  ['/no/topic/dele-ord-i-stavelser', 'override:no:singleAxis:syllable-split', 'Dele ord i stavelser – oppgaveark 2. trinn (gratis PDF)', 'Oppgaveark om stavelser: klapp og tegn buer, skriv ord delt i stavelser, sorter etter antall og finn vokalen i hver stavelse. Gratis PDF for 2. trinn.'],

  // ---------- da ----------
  ['/da/worksheets/skriv-ae-oe-aa', 'landing:da', 'Skriv Æ, Ø og Å – opgaveark til børnehaveklassen (PDF)', 'De tre danske bogstaver Æ, Ø og Å: barnet skriver oven i de stiplede bogstaver med startprik og pile og skriver dem selv på linjen. Gratis PDF til print.'],
  ['/da/worksheets/sammenhaengende-skrift-store-bogstaver-navne', 'landing:da', 'Sammenhængende skrift: store bogstaver – print gratis', 'Skråskrift uden løkker: fem store bogstaver, I, W, F, O og A, hver med et navn som Ida og William. Barnet skriver oven i det grå og selv. 2. klasse, gratis PDF.'],
];

// ---------------------------------------------------------------------------------------------------------------
const files = new Map();
function open(rel) {
  if (files.has(rel)) return files.get(rel);
  const full = path.join(REPO, rel);
  const s = fs.readFileSync(full, 'utf8');
  const crlf = s.includes('\r\n');
  const norm = crlf ? s.replace(/\r\n/g, '\n') : s;
  const o = JSON.parse(norm);
  const nl = norm.endsWith('\n') ? '\n' : '';
  const indent = [1, 2, 4, '\t'].find((k) => JSON.stringify(o, null, k) + nl === norm);
  if (indent === undefined) throw new Error(`${rel}: does not round-trip in a known JSON format; not touching it`);
  const f = { full, o, crlf, indent, nl, before: JSON.parse(norm) };
  files.set(rel, f);
  return f;
}
const landings = (o) => (Array.isArray(o) ? o : o.landings);

let bad = 0;
const seen = new Set();
const perLoc = {};
for (const [p, source, title, description] of T) {
  const tl = [...title].length, dl = [...description].length;
  const problems = [];
  if (seen.has(p)) problems.push('listed twice');
  seen.add(p);
  if (tl > 60) problems.push(`title ${tl} > 60`);
  if (dl < 120 || dl > 160) problems.push(`description ${dl} outside 120-160`);
  const [kind, loc, section, key] = source.split(':');
  let target;
  if (kind === 'landing') {
    const slug = p.split('/').slice(3).join('/');
    target = landings(open(`frontend/content/seo-landing/${loc}.json`).o).find((x) => x && x.slug === slug);
    if (!target) problems.push('no landing entry');
  } else if (kind === 'override') {
    const o = open(`frontend/content/topic-seo-overrides/${loc}.json`).o;
    if (!o[section]) problems.push('no section');
    else {
      if (!o[section][key]) {
        if (section !== 'singleAxis') problems.push('intersection entry missing (adding one would change indexing)');
        else o[section][key] = {};
      }
      target = o[section][key];
    }
  } else problems.push('unknown source');
  if (problems.length) { bad++; console.log(`FAIL ${p}: ${problems.join('; ')}`); continue; }
  target.title = title;
  target.metaDescription = description;
  perLoc[loc] = (perLoc[loc] || 0) + 1;
}

// per landing file: duplicates and shared 50-character title prefixes
for (const [rel, f] of files) {
  if (!rel.includes('seo-landing')) continue;
  const L = landings(f.o);
  const tt = new Map(), mm = new Map(), pp = new Map();
  for (const x of L) {
    if (x.title) { tt.set(x.title, (tt.get(x.title) || 0) + 1); const k = x.title.slice(0, 50); if (x.title.length >= 50) pp.set(k, (pp.get(k) || 0) + 1); }
    if (x.metaDescription) mm.set(x.metaDescription, (mm.get(x.metaDescription) || 0) + 1);
  }
  const mine = new Set(T.map((t) => t[2]).concat(T.map((t) => t[3])));
  for (const [k, n] of tt) if (n > 1 && mine.has(k)) { bad++; console.log(`FAIL ${rel}: duplicate title "${k}"`); }
  for (const [k, n] of mm) if (n > 1 && mine.has(k)) { bad++; console.log(`FAIL ${rel}: duplicate description "${k}"`); }
  for (const [k, n] of pp) if (n > 1 && T.some((t) => t[2].startsWith(k))) { bad++; console.log(`FAIL ${rel}: shared 50-char title prefix "${k}"`); }
}

function leafDiff(x, y, p = '', out = []) {
  if (x === undefined && y && typeof y === 'object') x = {};
  if (typeof x !== 'object' || x === null || typeof y !== 'object' || y === null) { if (x !== y) out.push(p); return out; }
  for (const k of new Set([...Object.keys(x), ...Object.keys(y)])) leafDiff(x[k], y[k], `${p}/${k}`, out);
  return out;
}
let diffs = 0;
for (const [rel, f] of files) {
  const d = leafDiff(f.before, f.o);
  diffs += d.length;
  const other = d.filter((p) => !/\/(title|metaDescription)$/.test(p));
  if (other.length) { bad++; console.log(`FAIL ${rel}: other fields would change: ${other.slice(0, 5).join(', ')}`); }
}
console.log(`\npages: ${T.length}; per language: ${JSON.stringify(perLoc)}; leaf fields that differ: ${diffs}`);
if (bad) { console.log(`${bad} problem(s); nothing written`); process.exit(1); }
if (WRITE) {
  for (const [, f] of files) {
    let out = JSON.stringify(f.o, null, f.indent) + f.nl;
    if (f.crlf) out = out.replace(/\n/g, '\r\n');
    fs.writeFileSync(f.full, out);
  }
  console.log('written');
} else console.log('dry run');
