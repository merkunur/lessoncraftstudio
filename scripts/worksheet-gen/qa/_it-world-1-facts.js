/** every closed answer of batch it-world-1: right answers ~ wrong answers; DISEGNO = worked out again from the picture or the table (qa/_it-world-1-disegno.js). LETTERE: where the letter of a part stands. Written by stage-p/it/world-1/mk-facts.js after all lines were read. */
'use strict';
module.exports = { FACTS: {
 "G1-754": {
  "tocca|Che cosa viene da un albero? Cerchia quattro figure.": {
   "-": "castagna|foglia di quercia|foglia di tiglio|ghianda|mela|pigna~lombrico|passero|piuma|sasso"
  },
  "sort|Latifoglia o conifera? Cerchia.": {
   "FOGLIA DI QUERCIA": "latifoglia~conifera",
   "FOGLIA DI TIGLIO": "latifoglia~conifera",
   "RAMETTO DI ABETE ROSSO": "conifera~latifoglia",
   "RAMETTO DI PINO": "conifera~latifoglia",
   "FOGLIA DI ACERO": "latifoglia~conifera",
   "FOGLIA DI CASTAGNO": "latifoglia~conifera"
  }
 },
 "G1-764": {
  "match|Quale frutto viene dallo stesso albero? Unisci con una linea.": {
   "OLIVO": "olive",
   "QUERCIA": "ghianda",
   "MELO": "mela",
   "CASTAGNO": "castagna",
   "PLATANO": "palline"
  },
  "scegli|Ascolta. Che albero sono? Cerchia.": {
   "IL MIO FRUTTO STA IN UN RICCIO CON LE SPINE.": "castagno~olivo|quercia",
   "LE MIE GHIANDE HANNO UN CAPPELLINO.": "quercia~abete|melo",
   "DAL MIO FRUTTO SI FA L’OLIO.": "olivo~melo|quercia",
   "IL MIO FRUTTO È DOLCE E CROCCANTE. LO MANGI A MERENDA.": "melo~abete|quercia"
  },
  "scegli|Una figura non viene da quest’albero. Quale? Cerchiala.": {
   "OLIVO": "la foglia larga~la foglia stretta|le olive",
   "PLATANO": "le olive~la foglia a punte|le palline",
   "MELO": "le palline~la foglia ovale|la mela",
   "CASTAGNO": "la ghianda~la castagna|la foglia lunga",
   "QUERCIA": "la castagna~la foglia a onde|la ghianda"
  }
 },
 "G1-769": {
  "tocca|Trovi un fungo nel bosco. Che cosa va bene? Cerchia due figure.": {
   "-": "chiamo un adulto|faccio una foto|lo disegno|lo guardo~lo assaggio|lo calpesto|lo metto in tasca"
  },
  "order|Che cosa faccio nel bosco? Scrivi 1, 2, 3.": {
   "CHIAMO UN ADULTO": "3",
   "MI FERMO": "1",
   "LO GUARDO": "2"
  },
  "tocca|Quali gesti vanno bene? Cerchia tre figure.": {
   "-": "faccio una foto|lo disegno|mi lavo le mani dopo~lo assaggio|lo calpesto"
  },
  "tf|Ascolta. Vero o falso? Cerchia V o F.": {
   "IL FUNGO NON È UN ANIMALE.": "V~F",
   "UN FUNGO BELLO È SEMPRE BUONO DA MANGIARE.": "F~V",
   "SE LO MANGIA LA LUMACA, POSSIAMO MANGIARLO ANCHE NOI.": "F~V",
   "LE LAMELLE STANNO SOTTO TERRA.": "F~V",
   "SE SI TROVA UN FUNGO, SI CHIAMA UN ADULTO.": "V~F",
   "IL FUNGO CRESCE ANCHE SUL LEGNO VECCHIO.": "V~F",
   "ALCUNI FUNGHI SONO VELENOSI.": "V~F",
   "IL FUNGO È UNA PIANTA.": "F~V"
  }
 },
 "G1-011": {
  "sort|Ascolta. In quale mese lo vedi? Cerchia.": {
   "FOGLIE GIALLE SULL’ALBERO": "ottobre~aprile|gennaio|giugno",
   "MARGHERITE": "aprile~gennaio|ottobre",
   "GHIANDA PER TERRA": "ottobre~aprile|gennaio|giugno",
   "ERBA ALTA": "giugno~gennaio|ottobre",
   "CIELO TUTTO GRIGIO": "gennaio~aprile|giugno|ottobre",
   "CHIOMA VERDE E FOLTA": "giugno~gennaio|ottobre",
   "RAMI SENZA FOGLIE": "gennaio~aprile|giugno|ottobre",
   "FOGLIE PICCOLE E NUOVE": "aprile~gennaio|ottobre"
  },
  "pick|Che cosa c’è solo in aprile? Segna con una X due cose.": {
   "-": "foglie piccole e nuove|margherite~ghianda per terra|un nido|una lumaca|una panchina"
  },
  "pick|Che cosa c’è solo in giugno? Segna con una X due cose.": {
   "-": "chioma verde e folta|erba alta~cielo tutto grigio|rami senza foglie|un nido|una lumaca|una panchina"
  },
  "pick|Che cosa c’è solo in gennaio? Segna con una X due cose.": {
   "-": "cielo tutto grigio|rami senza foglie~foglie gialle sull’albero|foglie piccole e nuove|ghianda per terra|margherite|un nido|una lumaca|una panchina"
  },
  "pick|Che cosa c’è solo in ottobre? Segna con una X due cose.": {
   "-": "foglie gialle sull’albero|ghianda per terra~chioma verde e folta|erba alta|un nido|una lumaca|una panchina"
  }
 },
 "G1-772": {
  "match|Chi ha lasciato la traccia? Unisci con una linea.": {
   "TELA TRA I RAMI": "ragno",
   "PIUMA": "uccello",
   "FOGLIA CON I BUCHI": "bruco",
   "PIGNA ROSICCHIATA": "scoiattolo",
   "GUSCIO VUOTO": "chiocciola",
   "IMPRONTA": "merlo|volpe"
  },
  "scegli|Ascolta. Quale impronta è? Cerchiala.": {
   "HA QUATTRO DITA E NON SI VEDONO LE UNGHIE.": "l’impronta con quattro dita e senza unghie~merlo|volpe",
   "HA QUATTRO DITA E SI VEDONO LE UNGHIE.": "l’impronta con le unghie~gatto|merlo",
   "HA TRE DITA AVANTI E UNA DIETRO.": "l’impronta con tre dita avanti~gatto|volpe"
  },
  "scegli|Chi è passato? Cerchia l’animale giusto.": {
   "CHI È PASSATO PER ULTIMO?": "DISEGNO",
   "CHI È PASSATO PER PRIMO?": "DISEGNO"
  }
 },
 "G1-952": {
  "sort|D’inverno resta da noi o parte prima? Cerchia parte o resta.": {
   "RONDONE": "parte~resta",
   "MERLO": "resta~parte",
   "RONDINE": "parte~resta",
   "CUCULO": "parte~resta",
   "PASSERO": "resta~parte",
   "PETTIROSSO": "resta~parte",
   "CORNACCHIA": "resta~parte"
  },
  "order|Il viaggio della rondine: comincia dall’autunno. Scrivi 1, 2, 3.": {
   "PRIMAVERA: TORNA DA NOI": "3",
   "AUTUNNO: LA RONDINE PARTE": "1",
   "INVERNO: È IN AFRICA": "2"
  },
  "ask|Ascolta e scegli il motivo. Segna con una X.": {
   "PERCHÉ LA RONDINE PARTE IN AUTUNNO?": "In inverno trova pochi insetti.~Le piace volare con l’aereo.|Vuole dormire tutto l’inverno.",
   "PERCHÉ LA RONDINE TORNA IN PRIMAVERA?": "Da noi ci sono di nuovo tanti insetti.~Da noi comincia a fare freddo.|In Africa finisce la scuola.",
   "PERCHÉ IL PASSERO PUÒ RESTARE?": "Trova semi e briciole anche in inverno.~Dorme fino a primavera.|Non sa volare."
  },
  "order|Il viaggio della rondine: comincia dall’autunno. Scrivi 1, 2, 3, 4.": {
   "PRIMAVERA: TORNA DA NOI": "3",
   "AUTUNNO: LA RONDINE PARTE": "1",
   "POI FA IL NIDO": "4",
   "INVERNO: È IN AFRICA": "2"
  }
 },
 "G1-770": {
  "sort|Che cosa usi per scoprirlo? Segna con una X.": {
   "ANNUSO NEL BICCHIERE": "naso~orecchie|pelle",
   "ODORE DI CAFFÈ": "naso~orecchie|pelle",
   "RUMORE DELL’ACQUA": "orecchie~naso|pelle",
   "TOCCO NEL SACCHETTO": "pelle~naso|orecchie",
   "PIGNA RUVIDA": "pelle~naso|orecchie",
   "ASCOLTO DIETRO IL TELO": "orecchie~naso|pelle",
   "ODORE DI LIMONE": "naso~orecchie|pelle",
   "SPUGNA MORBIDA": "pelle~naso|orecchie",
   "SUONO DELLE CHIAVI": "orecchie~naso|pelle"
  },
  "scegli|Ascolta. Quale parte del corpo ti aiuta? Cerchia.": {
   "È BUIO. DA LONTANO TI ARRIVA L’ODORE DELLA PIZZA.": "naso~orecchie|pelle",
   "LA LUCE È SPENTA. CERCHI LA PORTA CON LE MANI.": "pelle~naso|orecchie",
   "HAI GLI OCCHI CHIUSI. SUONA LA SVEGLIA.": "orecchie~naso|pelle",
   "HAI GLI OCCHI CHIUSI. NEL SACCHETTO C’È UNA COSA CHE PUNGE.": "pelle~naso|orecchie",
   "HAI GLI OCCHI BENDATI. UN COMPAGNO TI CHIAMA.": "orecchie~naso|pelle"
  },
  "pick|Com’è la spugna del bagno? Segna una parola.": {
   "-": "morbida~appuntita|dura|liscia come il vetro"
  },
  "pick|Tocca una spugna da bagno. Com’è? Segna una parola.": {
   "-": "morbida~appuntita|dura|liscia come il vetro"
  }
 },
 "G1-065": {
  "sort|Il gomito o il ginocchio: è piegato o disteso? Cerchia.": {
   "{sy1-jambePliee2}": "piegato~disteso",
   "{sy1-brasTendu2}": "disteso~piegato",
   "{sy1-jambeTendue}": "disteso~piegato",
   "{sy1-brasTendu}": "disteso~piegato",
   "{sy1-brasPlie2}": "piegato~disteso",
   "{sy1-jambePliee}": "piegato~disteso",
   "{sy1-jambeTendue2}": "disteso~piegato",
   "{sy1-brasPlie}": "piegato~disteso"
  },
  "ask|Ascolta e finisci la frase. Segna con una X.": {
   "PER LANCIARE IN ALTO LA PALLA MUOVO LA …": "spalla~caviglia|lingua",
   "PER PORTARE IL BICCHIERE ALLA BOCCA PIEGO IL …": "gomito~collo|ginocchio",
   "PER SALIRE LE SCALE PIEGO IL …": "ginocchio~gomito|polso",
   "PER SALUTARE CON LA MANO MUOVO IL …": "polso~collo|ginocchio",
   "PER DIRE DI NO CON LA TESTA MUOVO IL …": "collo~ginocchio|polso"
  },
  "match|A che cosa serve? Unisci con una linea.": {
   "COLONNA VERTEBRALE": "per stare in piedi",
   "COSTOLE": "per proteggere cuore e polmoni",
   "CRANIO": "per proteggere il cervello"
  }
 },
 "G1-189": {
  "match|Che cosa dice il corpo? Unisci la figura alle parole.": {
   "{sm-ssonno}": "ho sonno",
   "{sm-sfame}": "ho fame",
   "{sm-sfreddo}": "ho freddo",
   "{sm-sdolore}": "ho male",
   "{sm-ssete}": "ho sete",
   "{sm-scaldo}": "ho caldo"
  },
  "match|Che cosa faccio? Unisci il segnale a quello che faccio.": {
   "HO FAME": "mangio",
   "HO CALDO": "vado all’ombra",
   "HO MALE": "lo dico a un adulto",
   "HO SONNO": "dormo",
   "HO FREDDO": "metto la giacca",
   "HO SETE": "bevo acqua"
  },
  "tocca|Omar ha caldo e sete. Che cosa lo aiuta? Cerchia due figure.": {
   "-": "andare all’ombra|bere acqua~dormire|mettere la giacca"
  },
  "tf|Ascolta. Vero o falso? Cerchia V o F.": {
   "QUANDO SI HA FAME, LA PANCIA PUÒ BRONTOLARE.": "V~F",
   "QUANDO SI HA MALE, SI DICE A UN ADULTO.": "V~F",
   "QUANDO SI TREMA, SI HA TROPPO CALDO.": "F~V",
   "LA BOCCA ASCIUTTA È UN SEGNALE DI SONNO.": "F~V",
   "QUANDO SI HA SONNO, SI DEVE CORRERE DI PIÙ.": "F~V",
   "QUANDO SI HA MALE, SI NASCONDE.": "F~V",
   "QUANDO SI HA FREDDO, IL CORPO PUÒ TREMARE.": "V~F",
   "QUANDO SI SUDA, LA PELLE SI RINFRESCA.": "V~F",
   "QUANDO SI HA SETE, IL CORPO CHIEDE ACQUA.": "V~F"
  },
  "tocca|Omar ha sete e sonno. Che cosa lo aiuta? Cerchia due figure.": {
   "-": "bere acqua|dormire~andare all’ombra|mettere la giacca"
  },
  "tocca|Omar ha freddo e fame. Che cosa lo aiuta? Cerchia due figure.": {
   "-": "mangiare|mettere la giacca~andare all’ombra|dormire"
  },
  "tocca|Omar ha fame e sonno. Che cosa lo aiuta? Cerchia due figure.": {
   "-": "dormire|mangiare~andare all’ombra|mettere la giacca"
  },
  "tocca|Omar ha caldo e gli fa male un piede. Che cosa lo aiuta? Cerchia due figure.": {
   "-": "andare all’ombra|dirlo a un adulto~mangiare|mettere la giacca"
  }
 },
 "G1-971": {
  "order|I tre passi. Che cosa viene prima? Scrivi 1, 2, 3.": {
   "RACCONTO": "3",
   "MI CHIEDO": "1",
   "PROVO": "2"
  },
  "tocca|Che cosa serve per questa prova? Cerchia due figure.": {
   "-": "acqua colorata|carta da cucina~libro|martello|ombrello|palla|scopa"
  },
  "scegli|Dopo la prova: che cosa è successo? Cerchia.": {
   "HO MESSO LA PUNTA DELLA CARTA NELL’ACQUA COLORATA.": "l’acqua è salita~l’acqua è rimasta ferma"
  },
  "sort|Ascolta. Lo dico prima o dopo la prova? Cerchia.": {
   "SECONDO ME LA CARTA RESTA ASCIUTTA.": "prima~dopo",
   "HO GUARDATO LA CARTA PER DUE MINUTI.": "dopo~prima",
   "ADESSO DICO CHE COSA PUÒ SUCCEDERE.": "prima~dopo",
   "CHE COSA SUCCEDERÀ?": "prima~dopo",
   "HO VISTO CHE COSA È SUCCESSO.": "dopo~prima",
   "ADESSO RACCONTO LA PROVA AI COMPAGNI.": "dopo~prima"
  },
  "ask|Ho visto che … Finisci la frase. Segna con una X.": {
   "HO VISTO CHE …": "il colore è salito con l’acqua.|la carta si è bagnata anche sopra l’acqua.|la carta si è colorata piano piano.|l’acqua è andata in su, nella carta.|l’acqua è salita nella carta.~il bicchiere si è rotto.|il colore è rimasto in fondo al bicchiere.|la carta si è sciolta come lo zucchero.|la carta è diventata di legno.|la carta è diventata più corta della matita.|la carta è rimasta asciutta.|la carta è volata via.|l’acqua ha cominciato a bollire.|l’acqua è diventata ghiaccio.|l’acqua è sparita tutta."
  }
 },
 "G1-898": {
  "tocca|Che cosa è rotondo? Cerchia tre figure.": {
   "-": "arancia|biglia|bottone|moneta|palla~asse di legno|chiave|libro|matita|righello"
  },
  "sort|Com’è al tatto? Cerchia.": {
   "BIGLIA": "liscio~ruvido",
   "BICCHIERE": "liscio~ruvido",
   "CARTA VETRATA": "ruvido~liscio",
   "RIGHELLO": "liscio~ruvido",
   "CORTECCIA": "ruvido~liscio",
   "PIGNA": "ruvido~liscio",
   "ANANAS": "ruvido~liscio",
   "SPECCHIO": "liscio~ruvido"
  },
  "ask|Quale regola ha usato? Segna con una X.": {
   "LA REGOLA È …": "DISEGNO"
  }
 },
 "G1-013": {
  "sort|Con quale gesto? Segna con una X.": {
   "CASSETTO": "tiro~giro|premo",
   "TELECOMANDO": "premo~giro|tiro",
   "CHIAVE": "giro~premo|tiro",
   "MANOPOLA DEL RUBINETTO": "giro~premo|tiro",
   "CAMPANELLO": "premo~giro|tiro",
   "TAPPO A VITE": "giro~premo|tiro",
   "CERNIERA LAMPO": "tiro~giro|premo",
   "INTERRUTTORE": "premo~giro|tiro"
  },
  "scegli|Quale parte si muove quando apri? Cerchiala.": {
   "IL LUCCHETTO": "chiave~corpo|nastro",
   "LA CERNIERA LAMPO": "cursore~manica|tasca",
   "IL BARATTOLO": "tappo~etichetta|fondo"
  },
  "ask|E se qualcosa non funziona? Segna con una X.": {
   "IL CASSETTO DELLA CUCINA È BLOCCATO. CHE COSA SUCCEDE?": "Le posate restano dentro.~Le posate diventano calde.|Le posate escono da sole.",
   "IL RUBINETTO NON SI CHIUDE BENE. CHE COSA SUCCEDE?": "L’acqua continua a uscire.~L’acqua diventa di vetro.|L’acqua torna indietro.",
   "LA CERNIERA LAMPO È ROTTA. CHE COSA SUCCEDE?": "La giacca resta aperta.~La giacca cambia colore.|La giacca diventa più lunga."
  }
 },
 "G1-077": {
  "tocca|Che cosa viene dalla pecora? Cerchia due figure.": {
   "-": "berretto|gomitolo|sciarpa~asse di legno|bicchiere|chiave|sedia|vaso"
  },
  "order|Come nasce il maglione? Scrivi 1, 2, 3.": {
   "PECORA": "1",
   "MAGLIONE": "3",
   "FILO DI LANA": "2"
  },
  "order|Come nasce il maglione? Scrivi 1, 2, 3, 4.": {
   "FILO DI LANA": "3",
   "MAGLIONE": "4",
   "TOSATURA": "2",
   "PECORA": "1"
  },
  "order|Come nasce il vaso? Scrivi 1, 2, 3, 4.": {
   "VASO": "4",
   "ARGILLA": "1",
   "LA CUOCIO NEL FORNO": "3",
   "LA MODELLO": "2"
  },
  "match|Da quale materiale viene? Unisci con una linea.": {
   "LANA": "maglione",
   "LEGNO": "sedia",
   "LATTE": "formaggio",
   "ARGILLA": "vaso",
   "SABBIA": "vetro"
  },
  "tocca|Che cosa non si trova in natura? Cerchia una figura.": {
   "-": "plastica~argilla|lana|legno|sabbia"
  }
 },
 "G1-642": {
  "tocca|Che cosa galleggia? Prova nell’acqua, poi cerchia.": {
   "-": "asse di legno|bastoncini di legno|tappi di sughero~chiave di ferro|moneta|sasso|vite di ferro"
  },
  "order|Come lavoro? Scrivi 1, 2, 3.": {
   "LEGO CON LO SPAGO": "2",
   "PROVO NELL’ACQUA": "3",
   "DISEGNO": "1"
  },
  "order|Metti in ordine i passi. Scrivi 1, 2, 3, 4.": {
   "PRENDO LE COSE DEL DISEGNO": "2",
   "DISEGNO": "1",
   "PROVO NELL’ACQUA": "4",
   "LEGO CON LO SPAGO": "3"
  },
  "scegli|Che cosa cambia Leonardo? Così la zattera porta più monete. Cerchia.": {
   "-": "più tappi~meno tappi|monete tutte su un bordo"
  }
 },
 "G1-190": {
  "match|Con che cosa lo riparo? Unisci con una linea.": {
   "QUADERNO ROVINATO": "copertina",
   "MATITA SENZA PUNTA": "temperamatite",
   "PAGINA STRAPPATA": "scotch",
   "QUADERNO SENZA NOME": "etichetta"
  },
  "order|Riparo la pagina strappata. Scrivi 1, 2, 3, 4.": {
   "LISCIO CON IL DITO": "3",
   "LA PAGINA È RIPARATA": "4",
   "AVVICINO I DUE PEZZI": "1",
   "METTO LO SCOTCH": "2"
  },
  "tocca|Che cosa si può usare ancora? Cerchia quattro figure.": {
   "-": "foglio bianco da una parte|gomma a metà|matita corta|righello intero~pennarello secco|quaderno tutto pieno"
  }
 },
 "G1-162": {
  "match|Un giorno a Borgo Pino. Che tempo fa? Unisci.": {
   "OTTOBRE": "vento e pioggia",
   "GENNAIO": "nebbia",
   "LUGLIO": "sole",
   "APRILE": "pioggia e sole"
  },
  "order|Metti in ordine i mesi: comincia da gennaio. Scrivi 1, 2, 3, 4.": {
   "LUGLIO": "3",
   "OTTOBRE": "4",
   "APRILE": "2",
   "GENNAIO": "1"
  },
  "ask|Guarda la tabella e rispondi. Segna con una X.": {
   "IN QUALE MESE È PIOVUTO DI PIÙ?": "DISEGNO",
   "IN QUALE MESE È PIOVUTO DI MENO?": "DISEGNO"
  }
 },
 "G1-073": {
  "ask|Quale termometro segna più gradi? Segna con una X.": {
   "FA PIÙ CALDO DOVE C’È …": "DISEGNO"
  },
  "sort|Quando lo metto? Cerchia: fa freddo o fa caldo?": {
   "CAPPOTTO": "fa freddo~fa caldo",
   "MUFFOLE": "fa freddo~fa caldo",
   "SANDALI": "fa caldo~fa freddo",
   "PANTALONCINI": "fa caldo~fa freddo",
   "CAPPELLO DI PAGLIA": "fa caldo~fa freddo",
   "BERRETTO DI LANA": "fa freddo~fa caldo",
   "SCIARPA": "fa freddo~fa caldo"
  },
  "ask|Leggi la tabella e rispondi. Segna con una X.": {
   "IN QUALE GIORNO IN CORTILE FA MENO FREDDO?": "DISEGNO",
   "IN QUALE GIORNO IN CORTILE FA PIÙ FREDDO?": "DISEGNO",
   "DOV’È PIÙ CALDO TUTTA LA SETTIMANA?": "in classe~in cortile|è uguale"
  }
 },
 "G1-637": {
  "scegli|Ascolta. Che cosa vedi dalla finestra? Cerchia.": {
   "GIUGNO, LE SETTE DI SERA. GIOCO FUORI.": "c’è luce~è buio",
   "DICEMBRE, LE SEI DI SERA. TORNO A CASA.": "è buio~c’è luce",
   "GIUGNO, LE SEI DEL MATTINO. MI SVEGLIO PRESTO.": "c’è luce~è buio",
   "DICEMBRE, LE SEI DEL MATTINO. MI SVEGLIO PRESTO.": "è buio~c’è luce",
   "DICEMBRE, MEZZOGIORNO. MANGIO.": "c’è luce~è buio",
   "GIUGNO, MEZZANOTTE. DORMO.": "è buio~c’è luce"
  },
  "ask|Guarda le caselle colorate. Segna con una X.": {
   "QUANDO LA NOTTE È PIÙ LUNGA?": "in dicembre~in giugno",
   "QUANDO CI SONO PIÙ ORE DI LUCE?": "in giugno~in dicembre"
  },
  "ask|Guarda le caselle e rispondi. Segna con una X.": {
   "QUANDO LUCE E BUIO DURANO QUASI LO STESSO TEMPO?": "marzo e settembre~giugno e dicembre",
   "IN QUALE MESE LA NOTTE È PIÙ LUNGA?": "dicembre~giugno",
   "IN QUALE MESE IL GIORNO È PIÙ LUNGO?": "giugno~dicembre"
  }
 },
 "G1-957": {
  "scegli|Ascolta. Chi parla? Cerchia.": {
   "SONO TUTTO NERO E HO IL BECCO GIALLO.": "merlo~cinciallegra|passero",
   "HO UNA MACCHIA ARANCIONE SOTTO IL BECCO.": "pettirosso~merlo|passero",
   "SONO MARRONE E NON HO MACCHIE COLORATE.": "passero~cinciallegra|pettirosso",
   "HO LA TESTA NERA E LA PANCIA GIALLA.": "cinciallegra~merlo|pettirosso"
  },
  "ask|Guarda il tuo grafico. Segna con una X.": {
   "DI QUALE UCCELLO CE NE SONO DI PIÙ?": "DISEGNO"
  },
  "tocca|Che cosa metto nella mangiatoia? Cerchia tre figure.": {
   "-": "palla di semi|pezzetti di mela|semi di girasole~biscotti|pane salato|patatine salate"
  },
  "tf|Ascolta. Vero o falso? Cerchia V o F.": {
   "IL MERLO RESTA DA NOI ANCHE IN INVERNO.": "V~F",
   "IN INVERNO GLI UCCELLI TROVANO POCHI INSETTI.": "V~F",
   "LA CINCIALLEGRA È TUTTA NERA.": "F~V",
   "IL SALE FA BENE AGLI UCCELLI.": "F~V",
   "IN INVERNO IL PETTIROSSO DORME SOTTO TERRA.": "F~V",
   "IL CIBO SI METTE ANCHE IN PIENA ESTATE.": "F~V",
   "IL PETTIROSSO SI VEDE ANCHE IN INVERNO.": "V~F",
   "LA MANGIATOIA VA PULITA.": "V~F"
  }
 },
 "G1-629": {
  "sort|Vedo l’orsetto? Cerchia.": {
   "La scatola è aperta.": "sì~no",
   "La lampada è accesa.": "sì~no",
   "La torcia è spenta.": "no~sì",
   "La luce è spenta.": "no~sì",
   "La scatola è chiusa.": "no~sì",
   "La torcia è accesa.": "sì~no"
  },
  "sort|Fa luce da sé? Cerchia sì o no.": {
   "la lampadina accesa": "sì~no",
   "la candela accesa": "sì~no",
   "lo specchio": "no~sì",
   "la torcia accesa": "sì~no",
   "la luna": "no~sì",
   "il sole": "sì~no",
   "il libro": "no~sì",
   "il bicchiere": "no~sì"
  },
  "ask|Leggi e scegli. Segna con una X.": {
   "In una scatola chiusa non vedo niente. Che cosa manca?": "Manca la luce.~Manca il rumore.|Manca l’aria.",
   "Perché vediamo la luna?": "Perché il sole la illumina.~Perché è fatta di fuoco.|Perché è una lampadina.",
   "Accendo la torcia e vedo l’orsetto. Perché?": "La luce arriva sull’orsetto.~L’orsetto si è svegliato.|L’orsetto è diventato più grande."
  },
  "fill|Completa le frasi.": {
   "Con le tapparelle chiuse la stanza è …": "scura",
   "La notte viene dopo il …": "giorno",
   "Vedo le cose con gli …": "occhi",
   "Sulla scrivania accendo la …": "lampada"
  }
 },
 "G1-630": {
  "sort|La luce passa? Cerchia sì o no.": {
   "il bicchiere di vetro": "sì~no",
   "il cartone": "no~sì",
   "l’asse di legno": "no~sì",
   "il libro": "no~sì",
   "il vetro": "sì~no",
   "la pellicola da cucina": "sì~no"
  },
  "sort|Che cosa fa la luce? Segna con una X.": {
   "la pellicola da cucina": "passa tutta~non passa|passa un po’",
   "l’asse di legno": "non passa~passa tutta|passa un po’",
   "la carta velina": "passa un po’~non passa|passa tutta",
   "il vetro": "passa tutta~non passa|passa un po’",
   "il libro": "non passa~passa tutta|passa un po’",
   "la carta da forno": "passa un po’~non passa|passa tutta",
   "il cartone": "non passa~passa tutta|passa un po’"
  },
  "fill|Completa le frasi.": {
   "Il vetro è …": "trasparente",
   "Il cartone è …": "opaco"
  },
  "scegli|Quale materiale scegli? Cerchia.": {
   "Vuoi vedere il giardino dalla finestra.": "vetro~carta da forno|cartone",
   "Vuoi un po’ di luce, ma nessuno deve vedere dentro.": "carta da forno~cartone|vetro",
   "Il fratellino di Emma dorme di pomeriggio. La camera deve essere buia.": "stoffa spessa~carta da forno|vetro"
  },
  "ask|Leggi e scegli. Segna con una X.": {
   "Metto un libro davanti alla torcia. Che cosa c’è dietro il libro?": "l’ombra~il vento|un’altra torcia"
  },
  "fill|Scrivi: trasparente oppure opaco.": {
   "Il legno è …": "opaco",
   "La pellicola da cucina è …": "trasparente"
  }
 },
 "G2-689": {
  "scegli|Guarda la lampada. Quale figura è giusta? Cerchia.": {
   "Dove cade l’ombra della sedia?": "l’ombra a destra|l’ombra a sinistra~l’ombra dalla parte della lampada",
   "Dove cade l’ombra dell’orsetto?": "l’ombra a destra|l’ombra a sinistra~l’ombra dalla parte della lampada",
   "Dove cade l’ombra dell’albero?": "l’ombra a destra|l’ombra a sinistra~l’ombra dalla parte della lampada"
  },
  "match|Com’è l’ombra sul muro? Unisci.": {
   "torcia lontana": "ombra piccola",
   "torcia a metà strada": "ombra media",
   "torcia vicina": "ombra grande"
  },
  "fill|Completa: grande o piccola?": {
   "La torcia è vicina: l’ombra è …": "grande",
   "La torcia è lontana: l’ombra è …": "piccola"
  },
  "tf|Vero o falso? Cerchia V o F.": {
   "Anche una nuvola fa ombra.": "V~F",
   "L’ombra ha i colori della cosa.": "F~V",
   "Se la cosa si muove, si muove anche la sua ombra.": "V~F",
   "L’ombra si può prendere in mano.": "F~V",
   "L’ombra ha gli occhi e la bocca.": "F~V",
   "Senza luce non c’è ombra.": "V~F",
   "Un vetro pulito fa un’ombra nera.": "F~V",
   "L’ombra ha una forma simile alla cosa.": "V~F"
  }
 },
 "G1-634": {
  "scegli|Guarda le ombre. Qual è più corta? Cerchia.": {
   "-": "a mezzogiorno~il pomeriggio|la mattina"
  },
  "tocca|Quali ombre sono lunghe? Cerchia due figure.": {
   "-": "il pomeriggio|la mattina~a mezzogiorno"
  },
  "order|La giornata: che cosa viene prima? Scrivi 1, 2, 3.": {
   "la mattina": "1",
   "il pomeriggio": "3",
   "a mezzogiorno": "2"
  },
  "fill|Completa: lunga o corta?": {
   "A mezzogiorno l’ombra è …": "corta",
   "Il pomeriggio l’ombra è …": "lunga",
   "La mattina l’ombra è …": "lunga"
  },
  "tf|Vero o falso? Cerchia V o F.": {
   "Anche un albero ha la sua ombra.": "V~F",
   "L’ombra cambia colore durante il giorno.": "F~V",
   "L’ombra ha la stessa lunghezza tutto il giorno.": "F~V",
   "Di mattina il sole è nel punto più alto.": "F~V",
   "Quando è nuvoloso l’ombra quasi non si vede.": "V~F",
   "A mezzogiorno l’ombra è corta.": "V~F"
  }
 },
 "G1-626": {
  "scegli|Quale fa un suono? Cerchia.": {
   "Quale righello fa rumore?": "lo faccio tremare~è fermo",
   "Che cosa fa saltare il riso?": "lo colpisco~è fermo",
   "Quale elastico suona?": "lo pizzico~è fermo"
  },
  "match|Che cosa vibra? Unisci.": {
   "lo strumento di Omar": "l’elastico",
   "tamburo": "la pelle",
   "chitarra": "le corde",
   "Giulia canta": "la gola"
  },
  "sort|Adesso fa un suono? Cerchia sì o no.": {
   "Pizzico la corda.": "sì~no",
   "Canto una canzone.": "sì~no",
   "Il tamburo è nell’armadio.": "no~sì",
   "Batto le mani.": "sì~no",
   "Il sasso è fermo sul tavolo.": "no~sì",
   "Tengo ferma la corda con la mano.": "no~sì"
  },
  "ask|Leggi e scegli. Segna con una X.": {
   "Il riso salta sul tamburo. Perché?": "La pelle tesa trema.~Ha fame.|È vivo.",
   "L’elastico suona. Lo fermi con un dito. Che cosa succede?": "Il suono si ferma.~Il suono diventa più forte.|L’elastico cambia colore.",
   "Metti le dita sulla gola e canti. Che cosa senti?": "La gola trema.~La gola è di legno.|Le dita cantano."
  },
  "fill|Completa le frasi.": {
   "Il suono nasce quando una cosa …": "vibra",
   "Suono il tamburo con le …": "mani",
   "La chitarra ha sei …": "corde"
  }
 },
 "G1-628": {
  "scegli|Quale telefono funziona? Cerchia.": {
   "-": "lo spago è teso~lo spago è molle"
  },
  "tocca|Che cosa serve per costruirlo? Cerchia due figure.": {
   "-": "due bicchieri di carta|spago~libro|ombrello|palla|sedia"
  },
  "order|Costruisco il telefono. Scrivi 1, 2, 3, 4.": {
   "Infilo lo spago nel foro.": "2",
   "Tiriamo lo spago e parliamo.": "4",
   "Faccio un nodo dentro.": "3",
   "L’adulto fa il foro.": "1"
  },
  "fill|Completa: teso o molle?": {
   "Il telefono funziona se lo spago è …": "teso",
   "La voce non passa se lo spago è …": "molle"
  },
  "ask|Leggi le prove e scegli. Segna con una X.": {
   "Perché con il dito sullo spago la voce non arriva?": "La vibrazione si ferma.~Il bicchiere è vuoto.|Il dito è freddo."
  }
 },
 "G1-072": {
  "sort|È vivente? Cerchia sì o no.": {
   "l’erba": "sì~no",
   "il sole": "no~sì",
   "la chiocciola": "sì~no",
   "la nuvola": "no~sì",
   "il gatto": "sì~no",
   "la rana": "sì~no",
   "il sasso": "no~sì",
   "l’albero": "sì~no",
   "l’ombrello": "no~sì",
   "l’ape": "sì~no",
   "l’acqua": "no~sì",
   "la biglia di ferro": "no~sì"
  },
  "sort|In quale gruppo va? Segna con una X.": {
   "la rana": "vivente~fatto da un vivente|non vivente",
   "la ragnatela": "fatto da un vivente~non vivente|vivente",
   "la luna": "non vivente~fatto da un vivente|vivente",
   "l’albero": "vivente~fatto da un vivente|non vivente",
   "il sole": "non vivente~fatto da un vivente|vivente",
   "il guscio d’uovo vuoto": "fatto da un vivente~non vivente|vivente",
   "la chiocciola": "vivente~fatto da un vivente|non vivente",
   "il gatto": "vivente~fatto da un vivente|non vivente",
   "il sasso": "non vivente~fatto da un vivente|vivente",
   "la nuvola": "non vivente~fatto da un vivente|vivente",
   "il nido": "fatto da un vivente~non vivente|vivente",
   "il miele": "fatto da un vivente~non vivente|vivente",
   "l’ape": "vivente~fatto da un vivente|non vivente",
   "l’acqua": "non vivente~fatto da un vivente|vivente",
   "l’erba": "vivente~fatto da un vivente|non vivente"
  },
  "fill|Completa le frasi.": {
   "Il pesce è un …": "vivente",
   "Il bambino nasce, mangia e …": "cresce",
   "Il gattino nasce e poi …": "cresce",
   "Il sasso è un non …": "vivente",
   "Per vivere serve il …": "cibo"
  },
  "sort|È vivente? Pensa bene, poi cerchia sì o no.": {
   "Il seme nella terra: può nascere una pianta.": "sì~no",
   "La pianta beve con le radici.": "sì~no",
   "La macchinina corre veloce.": "no~sì",
   "Il gatto sta seduto, fermo fermo.": "sì~no",
   "La nuvola si muove nel cielo.": "no~sì",
   "Il robot cammina e parla.": "no~sì",
   "L’albero resta sempre nello stesso posto.": "sì~no",
   "Il ruscello scorre.": "no~sì"
  }
 },
 "G1-638": {
  "match|Di chi è il piccolo? Unisci.": {
   "la cavalla": "il puledro",
   "la gatta": "il gattino",
   "la rondine": "i rondinini",
   "la gallina": "il pulcino",
   "la pecora": "l’agnello",
   "la mucca": "il vitello"
  },
  "match|Che cosa fa per i piccoli? Unisci.": {
   "la gallina": "cova le uova",
   "la gatta": "dà il latte ai piccoli",
   "la rana": "lascia le uova nell’acqua",
   "il lupo": "porta la carne ai piccoli",
   "la rondine": "porta gli insetti al nido"
  },
  "fill|Completa le frasi.": {
   "Il piccolo della gallina si chiama …": "pulcino",
   "Il piccolo della pecora si chiama …": "agnello",
   "Il piccolo della mucca si chiama …": "vitello"
  },
  "tocca|Chi vive senza genitori appena nasce? Cerchia due figure.": {
   "-": "il girino|la piccola tartaruga marina~i rondinini|il gattino|il vitello|l’agnello"
  },
  "tf|Vero o falso? Cerchia V o F.": {
   "Anche la rondine papà porta gli insetti.": "V~F",
   "Il girino beve il latte della rana.": "F~V",
   "La gallina scalda le uova con il corpo.": "V~F",
   "La gatta dà il latte ai gattini.": "V~F",
   "Il vitello nasce da un uovo.": "F~V",
   "La rana lascia le uova nell’acqua.": "V~F",
   "La gallina dà il latte ai pulcini.": "F~V",
   "I rondinini appena nati volano già.": "F~V"
  }
 },
 "G1-761": {
  "tocca|Che cosa serve a un cane ogni giorno? Cerchia tre figure.": {
   "-": "acqua fresca|cibo per cani|passeggiata~caramella|cioccolato|gelato|occhiali da sole|televisore"
  },
  "ask|Leggi il piano. Segna con una X.": {
   "Chi porta l’acqua a Birba?": "DISEGNO",
   "In quale giorno c’è la passeggiata nel piano?": "DISEGNO",
   "Chi spazzola Birba?": "DISEGNO"
  },
  "tf|Vero o falso? Cerchia V o F.": {
   "Il cane deve bere tutti i giorni.": "V~F",
   "Il cioccolato fa male al cane.": "V~F",
   "Il cane è un giocattolo per Natale.": "F~V",
   "Un cane può stare chiuso in auto al sole.": "F~V",
   "Anche il cane fa i vaccini.": "V~F",
   "Il cane sta bene chiuso in casa per giorni.": "F~V",
   "Quando si parte, qualcuno pensa al cane.": "V~F",
   "Il cane mangia una volta alla settimana.": "F~V"
  },
  "fill|Completa le frasi.": {
   "Se il cane sta male, vado dal …": "veterinario",
   "Dopo la corsa il cane beve l’…": "acqua"
  }
 },
 "G1-768": {
  "sort|Come sta? Cerchia.": {
   "Il gatto si struscia sulle gambe.": "sta bene~non sta bene",
   "Il cane porta la palla e scodinzola.": "sta bene~non sta bene",
   "Il gatto si nasconde e abbassa le orecchie.": "non sta bene~sta bene",
   "Il cane scodinzola e ha il corpo rilassato.": "sta bene~non sta bene",
   "Il gatto soffia e ha il pelo dritto.": "non sta bene~sta bene",
   "Il cane ringhia.": "non sta bene~sta bene",
   "Il gatto fa le fusa.": "sta bene~non sta bene",
   "Il cane si fa piccolo e trema.": "non sta bene~sta bene"
  },
  "sort|Che cosa faccio? Cerchia.": {
   "Il gatto si nasconde e abbassa le orecchie.": "mi fermo~vado con un adulto",
   "Il cane ringhia.": "mi fermo~vado con un adulto",
   "Il gatto si struscia sulle gambe.": "vado con un adulto~mi fermo",
   "Il cane dorme.": "mi fermo~vado con un adulto",
   "Il gatto fa le fusa.": "vado con un adulto~mi fermo",
   "Il cane si fa piccolo e trema.": "mi fermo~vado con un adulto",
   "Il cane mangia.": "mi fermo~vado con un adulto",
   "Il cane scodinzola e ha il corpo rilassato.": "vado con un adulto~mi fermo",
   "Il gatto soffia e ha il pelo dritto.": "mi fermo~vado con un adulto",
   "Il cane porta la palla e scodinzola.": "vado con un adulto~mi fermo"
  },
  "fill|Completa le frasi.": {
   "Il cane ringhia: vuole stare …": "solo",
   "Il gatto soffia: ha …": "paura"
  },
  "order|Voglio salutare un cane. Scrivi 1, 2, 3.": {
   "Lascio annusare la mano.": "2",
   "Chiedo a chi è con il cane.": "1",
   "Lo accarezzo di lato.": "3"
  },
  "tf|Vero o falso? Cerchia V o F.": {
   "Il gatto che soffia ha paura.": "V~F",
   "Il cane che ringhia vuole una carezza.": "F~V",
   "Per calmare un cane si corre e si grida.": "F~V",
   "Si abbraccia forte ogni cane che si incontra.": "F~V",
   "Per giocare si sveglia il gatto.": "F~V",
   "Il cane che mangia non si disturba.": "V~F",
   "Un cane legato da solo si lascia in pace.": "V~F",
   "Si guarda tutto il corpo, non solo la coda.": "V~F"
  }
 },
 "G1-876": {
  "tocca|Che cosa vive nel terrario? Cerchia due figure.": {
   "-": "la chiocciola|la piantina~il coperchio con i buchi|il guscio d’uovo|il sasso|lo spruzzino"
  },
  "match|Di che cosa ha bisogno la chiocciola? Unisci.": {
   "Mangia.": "l’insalata",
   "Si ripara dalla luce.": "una foglia grande",
   "Beve.": "lo spruzzino con l’acqua",
   "Respira.": "il coperchio con i buchi"
  },
  "tf|Vero o falso? Cerchia V o F.": {
   "La chiocciola ha il guscio.": "V~F",
   "La chiocciola ama l’umido.": "V~F",
   "La chiocciola corre veloce.": "F~V",
   "La chiocciola ha le ali.": "F~V",
   "La chiocciola fa il miele.": "F~V",
   "La chiocciola striscia.": "V~F"
  },
  "ask|Pensa e scegli. Segna con una X.": {
   "Che cosa facciamo il quarto giorno?": "Mettiamo altre foglie.~Mettiamo il terrario al sole.|Togliamo il coperchio.",
   "Perché le foglie sono sempre di meno?": "Le chiocciole le hanno mangiate.~Le foglie sono tornate sull’albero.|Le foglie sono volate via."
  }
 },
 "G1-955": {
  "match|A che cosa serve? Unisci.": {
   "la paletta": "scava un buco",
   "il vaso": "tiene la terra e la pianta",
   "il rastrello": "pareggia la terra",
   "l’annaffiatoio": "porta l’acqua"
  },
  "order|Semino i ravanelli. Scrivi i numeri da 1 a 6.": {
   "Copro con la terra.": "4",
   "Dopo alcune settimane raccolgo.": "6",
   "Annaffio.": "5",
   "Metto i semi.": "3",
   "Faccio un solco.": "2",
   "Preparo la terra.": "1"
  },
  "fill|Completa le frasi.": {
   "Il ravanello si mangia in …": "insalata",
   "Annaffio con l’…": "acqua",
   "Dal seme nasce la …": "pianta"
  },
  "ask|Leggi la scheda. Segna con una X.": {
   "In quale mese si semina il girasole?": "aprile~maggio|marzo",
   "In quale mese si semina il ravanello?": "marzo~aprile|maggio",
   "In quale mese si semina il fagiolo?": "maggio~aprile|marzo",
   "In quale mese si semina il pisello?": "marzo~aprile|maggio",
   "In quale mese si semina la lattuga?": "aprile~maggio|marzo"
  },
  "scegli|Guarda i semi uno vicino all’altro. Quale seme è il più grande? Cerchia.": {
   "-": "girasole~basilico|ravanello"
  }
 },
 "G1-765": {
  "match|Come si chiama? Unisci.": {
   "{pflanze-margerite}": "margherita",
   "{primula}": "primula",
   "{papavero}": "papavero",
   "{flowers/violet}": "viola"
  },
  "fill|Completa le frasi.": {
   "Il papavero è …": "rosso",
   "I petali della margherita sono …": "bianchi",
   "La primula è …": "gialla"
  },
  "order|La vita del tarassaco. Scrivi 1, 2, 3.": {
   "il fiore giallo": "2",
   "il soffione": "3",
   "il bocciolo": "1"
  },
  "ask|Leggi e scegli. Segna con una X.": {
   "Soffi sul soffione. Che cosa vola via?": "i semi~le foglie|le radici"
  }
 },
 "G2-076": {
  "scegli|Quale disegno è dal vero? Cerchia.": {
   "-": "la piantina con radice, fusto e foglie~la piantina con la faccina|la piantina con le foglie blu"
  }
 },
 "G1-752": {
  "match|A sinistra ci sono le labbra, a destra la lingua. Quale lato pulisce? Unisci.": {
   "{ov-sopra-lato}": "sopra",
   "{ov-dietro-lato}": "dietro",
   "{ov-davanti-lato}": "davanti"
  },
  "tocca|Che cosa mi serve? Cerchia due figure.": {
   "-": "il dentifricio|lo spazzolino~il cucchiaio|il martello|il pettine|le forbici"
  },
  "order|Mi lavo i denti. Scrivi 1, 2, 3, 4.": {
   "Alla fine sciacquo lo spazzolino.": "4",
   "Lavo davanti, dietro e sopra.": "2",
   "Metto il dentifricio.": "1",
   "Sputo la schiuma.": "3"
  },
  "ask|Leggi e scegli. Segna con una X.": {
   "Quante volte mi lavo i denti?": "almeno due volte al giorno~solo la domenica|una volta alla settimana",
   "Per quanto tempo mi lavo i denti?": "circa due minuti~tutto il pomeriggio|un secondo"
  },
  "fill|Completa le frasi.": {
   "Un dente mi fa male: vado dal …": "dentista",
   "La schiuma ha un buon …": "sapore"
  },
  "sort|Che cosa resta di più sui denti? Cerchia.": {
   "le patatine": "si attacca~va via presto",
   "la caramella mou": "si attacca~va via presto",
   "il biscotto": "si attacca~va via presto",
   "la mela": "va via presto~si attacca",
   "la carota": "va via presto~si attacca",
   "l’acqua": "va via presto~si attacca"
  }
 },
 "G1-954": {
  "tocca|Quali merende sono frutta o verdura? Cerchia tre figure.": {
   "-": "banana|carota|mandarino|mela|pera~biscotto|focaccia|formaggio|pane e olio|yogurt"
  },
  "scegli|Quale bevanda va bene per ogni giorno? Cerchia.": {
   "Ho sete dopo la corsa.": "acqua~bibita dolce"
  },
  "tocca|Leggi qui sotto la settimana di Sofia. Quali merende non ci sono? Cerchia tre figure.": {
   "-": "DISEGNO"
  },
  "tocca|Quale merenda lascia poca immondizia? Cerchia tre figure.": {
   "-": "acqua nella borraccia|banana|mela|pane nella scatola~bibita nel cartone|biscotti incartati uno a uno|patatine nel sacchetto"
  },
  "ask|Leggi e scegli. Segna con una X.": {
   "Dove metto le bucce della frutta?": "nel bidone dell’umido~nel bidone della carta|per terra"
  }
 },
 "G1-841": {
  "sort|Mi può dare una medicina? Cerchia sì o no.": {
   "la nonna che sta con me": "sì~no",
   "una persona che non conosco": "no~sì",
   "il papà": "sì~no",
   "un compagno di classe": "no~sì",
   "una bambina da sola": "no~sì",
   "la mamma": "sì~no",
   "la dottoressa": "sì~no"
  },
  "order|Per terra c’è una pastiglia. Scrivi 1, 2, 3.": {
   "Vedo una pastiglia.": "1",
   "La maestra la prende.": "3",
   "Mi fermo e non la tocco.": "2"
  },
  "ask|Leggi e scegli. Segna con una X.": {
   "È una caramella o una medicina? Non lo sai. Che cosa fai?": "Lo chiedo a un adulto.~La assaggio.|La do a un amico.",
   "Ti fa male la pancia. Che cosa fai?": "Lo dico a un adulto.~Non lo dico a nessuno.|Prendo una medicina."
  },
  "tf|Vero o falso? Cerchia V o F.": {
   "Se si sta male, si dice a un adulto.": "V~F",
   "Il medico decide quale medicina serve.": "V~F",
   "Posso dare la mia medicina al gatto.": "F~V",
   "La medicina del mio amico va bene anche per me: ha lo stesso mal di gola.": "F~V",
   "Alcune medicine sembrano caramelle.": "V~F",
   "Con più medicina si guarisce prima.": "F~V",
   "Il vaccino lo fa il medico o l’infermiera.": "V~F",
   "Le medicine si mangiano come i dolci.": "F~V"
  },
  "scegli|Dove stanno le medicine? Cerchia.": {
   "-": "in alto, nell’armadietto chiuso~nello zaino|sul tavolo"
  }
 },
 "G1-834": {
  "scegli|Chen è allergico alle uova. Che cosa può mangiare? Cerchia.": {
   "a merenda": "una banana|una carota|una mela|una pera~un uovo sodo",
   "a pranzo": "il riso~una frittata",
   "alla festa": "una banana|una carota|una mela|una pera~le uova strapazzate"
  },
  "scegli|Leggi e cerchia il cibo che va bene.": {
   "Blessing è allergica alle arachidi.": "una pera~la crema di arachidi|le arachidi",
   "Chen è allergico alle uova.": "il riso~un uovo sodo|una frittata",
   "Emma è allergica al latte.": "una mela~il formaggio|lo yogurt"
  },
  "fill|Completa: latte o uova?": {
   "Emma non può bere il …": "latte",
   "Chen non può mangiare le …": "uova"
  },
  "order|Elia mangia e poi non sta bene. Scrivi 1, 2, 3.": {
   "Chiamo subito la maestra.": "2",
   "Le dico che cosa ha mangiato.": "3",
   "Elia si gratta e tossisce.": "1"
  },
  "ask|Leggi e scegli. Segna con una X.": {
   "Vuoi dare la tua merenda a Emma. Che cosa fai prima?": "Chiedo a Emma e alla maestra.~Gliela metto in bocca.|Non dico niente.",
   "La torta della festa ha le uova. Che cosa facciamo per Chen?": "Prepariamo anche un dolce senza uova.~Gli diciamo di assaggiare un pezzetto.|Non lo invitiamo alla festa."
  }
 },
 "G1-067": {
  "sort|Mi muovo o riposo? Cerchia.": {
   "Vado in bicicletta.": "mi muovo~riposo",
   "Corro.": "mi muovo~riposo",
   "Gioco a pallone.": "mi muovo~riposo",
   "Respiro piano.": "riposo~mi muovo",
   "Ascolto una storia a letto.": "riposo~mi muovo",
   "Leggo sul divano.": "riposo~mi muovo",
   "Dormo.": "riposo~mi muovo",
   "Ballo.": "mi muovo~riposo",
   "Salto la corda.": "mi muovo~riposo"
  },
  "ask|Leggi e scegli. Segna con una X.": {
   "Quando può uscire a giocare?": "al posto di un po’ dei videogiochi|al posto di un po’ della televisione~al posto della cena|di notte, a letto",
   "A che ora va a letto Edoardo?": "alle 20.30|alle 20.45|alle 21.00|alle 21.15~alle 19.00|alle 19.30|alle 19.45|alle 20.00|alle 7.00|alle 7.15|alle 7.30"
  }
 },
 "G1-874": {
  "tocca|Che cosa vedi nella terra? Cerchia tre figure.": {
   "-": "DISEGNO"
  },
  "sort|È vivo o era vivo? Cerchia sì o no.": {
   "la ghianda": "sì~no",
   "le gocce d’acqua": "no~sì",
   "le biglie di vetro": "no~sì",
   "i granelli di sabbia": "no~sì",
   "il rametto secco": "sì~no",
   "il sassolino": "no~sì",
   "il lombrico": "sì~no",
   "la foglia secca": "sì~no",
   "la radice": "sì~no"
  },
  "fill|Completa le frasi.": {
   "Con la lente le cose sembrano più …": "grandi",
   "Le foglie cadono in …": "autunno"
  },
  "scegli|Asciutta o umida? Cerchia.": {
   "Soffio e vola via.": "terra asciutta~terra umida",
   "Piace al lombrico.": "terra umida~terra asciutta",
   "Si attacca alle dita.": "terra umida~terra asciutta"
  }
 },
 "G1-875": {
  "match|A che cosa serve? Unisci.": {
   "la terra": "per far crescere le piante",
   "i sassi": "per fare un muretto",
   "l’acqua": "per bere"
  },
  "sort|Che cosa usiamo? Segna con una X.": {
   "la casa di pietra": "sassi~acqua|terra",
   "Copro i semi.": "terra~acqua|sassi",
   "Bevo.": "acqua~sassi|terra",
   "la strada di pietra": "sassi~acqua|terra",
   "i mattoni": "terra~acqua|sassi",
   "Mi lavo le mani.": "acqua~sassi|terra",
   "il vaso per i fiori": "terra~acqua|sassi",
   "Riempio l’annaffiatoio.": "acqua~sassi|terra",
   "il muretto a secco": "sassi~acqua|terra"
  },
  "fill|Completa le frasi.": {
   "Senza acqua la pianta diventa …": "secca",
   "Il sasso è molto …": "duro"
  },
  "ask|Leggi e scegli. Segna con una X.": {
   "Non piove da tanto tempo. Che cosa succede al fiume?": "Diventa più piccolo.~Diventa più grande.|Diventa salato."
  },
  "tocca|Come si risparmia l’acqua? Cerchia tre figure.": {
   "-": "Annaffio la sera.|Chiudo il rubinetto.|Faccio una doccia breve.~Gioco con il tubo dell’acqua.|Lascio aperto il rubinetto.|Riempio la vasca ogni giorno."
  }
 },
 "G1-899": {
  "order|Comincia dalla più piccola. Scrivi 1, 2, 3.": {
   "il lago": "2",
   "il mare": "3",
   "la pozzanghera": "1"
  },
  "match|Come si chiama? Unisci.": {
   "{sx2-alv}": "il fiume",
   "{sx2-hav}": "il mare",
   "{sx2-back}": "il ruscello",
   "{weather/puddle}": "la pozzanghera",
   "{sx2-sjo}": "il lago"
  },
  "fill|Completa le frasi.": {
   "L’acqua del mare è …": "salata",
   "Dopo la pioggia mi metto gli …": "stivali",
   "Sul lago va la …": "barca"
  },
  "order|La foglia viaggia sull’acqua. Dove passa? Scrivi 1, 2, 3.": {
   "nel ruscello": "1",
   "nel mare": "3",
   "nel fiume": "2"
  },
  "ask|Leggi e scegli. Segna con una X.": {
   "Quale acqua è salata?": "il mare~il lago|il ruscello",
   "Quale acqua scorre?": "il fiume~il lago|la pozzanghera"
  }
 },
 "G1-751": {
  "match|Che cosa ci dà? Unisci.": {
   "l’ape": "il miele",
   "la mucca": "il latte",
   "la pecora": "la lana",
   "la gallina": "le uova"
  },
  "sort|Da che cosa nasce? Segna con una X.": {
   "la muffola": "lana~latte|uovo",
   "il gomitolo": "lana~latte|uovo",
   "l’occhio di bue": "uovo~lana|latte",
   "il burro": "latte~lana|uovo",
   "lo yogurt": "latte~lana|uovo",
   "la frittata": "uovo~lana|latte",
   "il maglione caldo": "lana~latte|uovo",
   "il formaggio": "latte~lana|uovo"
  },
  "fill|Completa le frasi.": {
   "La mucca fa il …": "latte",
   "Le api fanno il …": "miele",
   "La gallina fa l’…": "uovo"
  },
  "tocca|Che cosa ci dà la pecora? Cerchia due figure.": {
   "-": "il latte|la lana~il miele|le uova"
  },
  "sort|Questo cibo viene da un animale? Cerchia sì o no.": {
   "il formaggio": "sì~no",
   "il miele": "sì~no",
   "la patata": "no~sì",
   "la mela": "no~sì",
   "l’olio di oliva": "no~sì",
   "lo yogurt": "sì~no"
  }
 },
 "G1-755": {
  "order|Che cosa succede prima? E poi? E infine? Scrivi 1, 2, 3.": {
   "VADO A SCUOLA.": "1|2|3",
   "MI SVEGLIO.": "1",
   "DORMO.": "3",
   "PRANZO.": "2",
   "FACCIO COLAZIONE.": "1|2",
   "GIOCO DOPO LA SCUOLA.": "2",
   "ASCOLTO UNA STORIA A LETTO.": "3"
  },
  "order|Una giornata di scuola. Scrivi i numeri da 1 a 6.": {
   "VADO A SCUOLA.": "3",
   "FACCIO COLAZIONE.": "2",
   "TORNO A CASA DA SCUOLA.": "4",
   "DORMO.": "6",
   "CENO.": "5",
   "MI SVEGLIO.": "1"
  },
  "sort|Ascolta. Quando succede? Segna con una X.": {
   "TORNO A CASA ALLE QUATTRO.": "pomeriggio~mattina|sera",
   "MI SVEGLIO E MI ALZO.": "mattina~pomeriggio|sera",
   "GIOCO DOPO LA SCUOLA.": "pomeriggio~mattina|sera",
   "ASCOLTO UNA STORIA A LETTO.": "sera~mattina|pomeriggio",
   "FACCIO COLAZIONE.": "mattina~pomeriggio|sera",
   "MI METTO IL PIGIAMA.": "sera~mattina|pomeriggio",
   "SPENGO LA LUCE E DORMO.": "sera~mattina|pomeriggio",
   "FACCIO MERENDA DOPO LA SCUOLA.": "pomeriggio~mattina|sera",
   "ENTRO A SCUOLA.": "mattina~pomeriggio|sera"
  },
  "scegli|Che cosa faccio la mattina e anche la sera? Cerchia.": {
   "-": "Mi lavo i denti.~Spengo la luce e dormo.|Vado a scuola."
  }
 },
 "G1-092": {
  "scegli|Ascolta. Che cosa succede prima? Cerchia.": {
   "-": "Lavo le mele.|Mi metto le calze.|Prendo il foglio.|Scrivo la lettera.|Semino.|Verso l’acqua.~Cresce la piantina.|I fiori sono nel vaso.|Il disegno è finito.|Imbuco la lettera.|Mi metto le scarpe.|Taglio le mele."
  },
  "match|Mentre succede questo, che cosa succede intanto? Unisci.": {
   "IL PAPÀ CUCINA.": "Il figlio apparecchia.",
   "PIOVE.": "Apro l’ombrello.",
   "LA MAESTRA LEGGE.": "I bambini ascoltano.",
   "IL NONNO SUONA LA CHITARRA.": "La nipote balla."
  },
  "ask|Che cosa succede nello stesso momento? Segna con una X.": {
   "MENTRE TOMMASO ENTRA A SCUOLA, LA MAMMA …": "saluta~guida|prepara il caffè",
   "MENTRE LA MAMMA PREPARA IL CAFFÈ, TOMMASO …": "si lava~entra a scuola|guarda fuori",
   "MENTRE TOMMASO SI LAVA, LA MAMMA …": "prepara il caffè~guida|saluta",
   "MENTRE LA MAMMA GUIDA, TOMMASO …": "guarda fuori~entra a scuola|si lava"
  }
 },
 "G1-091": {
  "scegli|Ascolta. Che cosa dura di più? Cerchia.": {
   "-": "DISEGNO"
  },
  "order|Dal più breve al più lungo. Scrivi 1, 2, 3, 4.": {
   "UNA NOTTE": "3|4",
   "UNA PARTITA DI PALLONE": "2|3",
   "UNO STARNUTO": "1",
   "LAVARSI I DENTI": "2",
   "LA LEZIONE DI GINNASTICA": "3",
   "UN BATTITO DI MANI": "1",
   "L’ESTATE": "4"
  },
  "match|Con che cosa misuro? Unisci.": {
   "DUE MINUTI PER I DENTI": "la clessidra",
   "LE SETTIMANE DELL’ESTATE": "il calendario",
   "UN’ORA DI LEZIONE": "l’orologio"
  },
  "tf|Ascolta. Vero o falso? Cerchia V o F.": {
   "UN’ORA DURA SEMPRE PIÙ DI UN MINUTO.": "V~F",
   "LA NOTTE DURA UN MINUTO.": "F~V",
   "UNA PARTITA DURA MENO DI UNO STARNUTO.": "F~V",
   "QUANDO SI GIOCA, L’OROLOGIO VA PIÙ VELOCE.": "F~V",
   "DIECI MINUTI DI GIOCO DURANO COME DIECI MINUTI DI ATTESA.": "V~F",
   "UNA SETTIMANA DURA PIÙ DI UN GIORNO.": "V~F",
   "LA CLESSIDRA MISURA UN TEMPO BREVE.": "V~F",
   "QUANDO CI SI ANNOIA, IL MINUTO DURA DAVVERO DI PIÙ.": "F~V"
  },
  "scegli|Che cosa mi serve per sapere quanti giorni mancano a una festa? Cerchia.": {
   "-": "il calendario~il cronometro|la clessidra"
  }
 },
 "G1-085": {
  "scegli|Guarda e ascolta. Cerchia il calendario giusto.": {
   "MOSTRA TUTTI I GIORNI DI UN MESE.": "calendario del mese~calendario a strappo|ruota dei giorni",
   "HA UNA FRECCIA CHE GIRA.": "ruota dei giorni~calendario a strappo|calendario del mese",
   "HA UN FOGLIO PER OGNI GIORNO.": "calendario a strappo~calendario del mese|ruota dei giorni"
  },
  "ask|Ascolta e scegli. Segna con una X.": {
   "OGGI È GIOVEDÌ. CHE GIORNO ERA IERI?": "mercoledì~domenica|venerdì",
   "OGGI È MARTEDÌ. CHE GIORNO È DOMANI?": "mercoledì~lunedì|venerdì",
   "OGGI È DOMENICA. CHE GIORNO ERA IERI?": "sabato~lunedì|mercoledì",
   "OGGI È VENERDÌ. CHE GIORNO È DOMANI?": "sabato~giovedì|lunedì",
   "OGGI È VENERDÌ. CHE GIORNO ERA IERI?": "giovedì~lunedì|sabato",
   "OGGI È MERCOLEDÌ. CHE GIORNO È DOMANI?": "giovedì~martedì|sabato",
   "OGGI È LUNEDÌ. CHE GIORNO ERA IERI?": "domenica~giovedì|martedì",
   "OGGI È SABATO. CHE GIORNO È DOMANI?": "domenica~martedì|venerdì",
   "OGGI È LUNEDÌ. CHE GIORNO È DOMANI?": "martedì~domenica|giovedì",
   "OGGI È MERCOLEDÌ. CHE GIORNO ERA IERI?": "martedì~giovedì|sabato"
  },
  "ask|Leggi il calendario. Segna con una X.": {
   "CHE GIORNO È IL 10 NOVEMBRE?": "mercoledì~martedì|sabato",
   "CHE GIORNO È IL 5 NOVEMBRE?": "venerdì~domenica|mercoledì",
   "CHE GIORNO È IL 4 NOVEMBRE?": "giovedì~domenica|mercoledì",
   "CHE GIORNO È IL 9 NOVEMBRE?": "martedì~domenica|giovedì",
   "CHE GIORNO È IL 3 NOVEMBRE?": "mercoledì~martedì|sabato",
   "CHE GIORNO È IL 13 NOVEMBRE?": "sabato~giovedì|lunedì",
   "CHE GIORNO È L’11 NOVEMBRE?": "giovedì~domenica|mercoledì",
   "CHE GIORNO È IL 6 NOVEMBRE?": "sabato~giovedì|lunedì",
   "CHE GIORNO È IL 2 NOVEMBRE?": "martedì~lunedì|venerdì",
   "CHE GIORNO È IL 12 NOVEMBRE?": "venerdì~domenica|mercoledì"
  }
 },
 "G1-090": {
  "sort|Torna o succede una volta sola? Cerchia.": {
   "LA PRIMAVERA": "torna~una volta",
   "IL PRIMO GIORNO DI PRIMA": "una volta~torna",
   "IL MIO PRIMO DENTE CADUTO": "una volta~torna",
   "LA NOTTE": "torna~una volta",
   "I MIEI PRIMI PASSI": "una volta~torna",
   "IL LUNEDÌ": "torna~una volta",
   "L’AUTUNNO": "torna~una volta",
   "LA MIA NASCITA": "una volta~torna",
   "IL CARNEVALE": "torna~una volta"
  },
  "sort|Ruota o linea? Cerchia.": {
   "IL LUNEDÌ": "ruota~linea",
   "LA PRIMAVERA": "ruota~linea",
   "IL MIO PRIMO DENTE CADUTO": "linea~ruota",
   "L’AUTUNNO": "ruota~linea",
   "I MIEI PRIMI PASSI": "linea~ruota",
   "LA MIA NASCITA": "linea~ruota",
   "IL PRIMO GIORNO DI PRIMA": "linea~ruota",
   "IL CARNEVALE": "ruota~linea",
   "LA NOTTE": "ruota~linea"
  },
  "ask|Quale stagione manca nella ruota? Segna con una X.": {
   "MANCA …": "DISEGNO"
  },
  "ask|Ascolta e scegli. Segna con una X.": {
   "DOPO L’ESTATE CHE STAGIONE VIENE?": "autunno~inverno|primavera",
   "DOPO LA PRIMAVERA CHE STAGIONE VIENE?": "estate~inverno|primavera",
   "DOPO L’AUTUNNO CHE STAGIONE VIENE?": "inverno~autunno|primavera"
  }
 },
 "G1-191": {
  "match|Che cosa è successo? E perché? Unisci.": {
   "IOANA È BAGNATA.": "Piove e non ha l’ombrello.",
   "IL PALLONCINO SCOPPIA.": "Tocca una spina.",
   "LA PIANTA È SECCA.": "Nessuno la annaffia.",
   "MATTEO È CONTENTO.": "Ritrova il suo gatto.",
   "LA TORRE È A TERRA.": "Il gatto urta i cubi."
  },
  "scegli|Che cosa è successo prima? Cerchia la causa.": {
   "-": "Il gatto urta i cubi.|Nessuno la annaffia.|Piove e non ha l’ombrello.|Ritrova il suo gatto.|Tocca una spina.~Il palloncino scoppia.|Ioana è bagnata.|La pianta è secca.|La torre è a terra.|Matteo è contento."
  },
  "scegli|Ascolta. Che cosa è successo? Cerchia.": {
   "HO LASCIATO LA FINESTRA APERTA E HA PIOVUTO. PERCIÒ …": "il pavimento è bagnato~la lampada è accesa|la torta è pronta",
   "HO LASCIATO IL GELATO AL SOLE. PERCIÒ …": "si è sciolto tutto~la lampada è accesa|le scarpe sono nuove",
   "HO ANNAFFIATO I SEMI OGNI GIORNO. PERCIÒ …": "è nata una piantina~la lampada è accesa|le scarpe sono nuove"
  },
  "pick|Il cane abbaia. Perché? Segna due cause possibili.": {
   "-": "Qualcuno suona.|Sente un rumore.|Vede un gatto.~Il cielo è blu.|La matita è rossa.|È martedì."
  },
  "ask|Perché o perciò? Segna con una X.": {
   "FA FREDDO, … METTO IL CAPPOTTO.": "perciò~perché",
   "METTO IL CAPPOTTO … FA FREDDO.": "perché~perciò",
   "BEVO … HO SETE.": "perché~perciò",
   "HO SETE, … BEVO.": "perciò~perché",
   "APRO L’OMBRELLO … PIOVE.": "perché~perciò",
   "PIOVE, … APRO L’OMBRELLO.": "perciò~perché",
   "HO SONNO, … VADO A LETTO.": "perciò~perché",
   "VADO A LETTO … HO SONNO.": "perché~perciò",
   "RIDO … LA STORIA È BUFFA.": "perché~perciò",
   "LA STORIA È BUFFA, … RIDO.": "perciò~perché"
  }
 },
 "G1-756": {
  "order|Aisha cresce. Che cosa succede prima, poi, infine? Scrivi 1, 2, 3.": {
   "A 6 ANNI VA IN PRIMA": "3",
   "CAMMINA": "1|2",
   "NASCE": "1",
   "VA ALLA SCUOLA DELL’INFANZIA": "2",
   "A 5 ANNI VA IN BICICLETTA": "2|3"
  },
  "order|Aisha cresce. Scrivi i numeri da 1 a 5.": {
   "VA ALLA SCUOLA DELL’INFANZIA": "3",
   "NASCE": "1",
   "A 6 ANNI VA IN PRIMA": "5",
   "A 5 ANNI VA IN BICICLETTA": "4",
   "CAMMINA": "2"
  },
  "ask|Ascolta e scegli. Segna con una X.": {
   "CHE COSA FA AISHA PRIMA DI ANDARE IN BICICLETTA?": "cammina~va in prima"
  },
  "ask|Leggi la linea del tempo. Segna con una X.": {
   "CHE COSA SUCCEDE A 6 ANNI?": "va in prima~cammina|nasce",
   "QUANTI ANNI HA QUANDO VA ALLA SCUOLA DELL’INFANZIA?": "3~1|5",
   "QUANTI ANNI HA QUANDO VA IN BICICLETTA?": "5~3|6",
   "CHE COSA FA AISHA A 1 ANNO?": "cammina~va in bicicletta|va in prima"
  }
 },
 "G1-657": {
  "ask|Ascolta. Quale domanda faccio? Segna con una X.": {
   "VOGLIO PARLARE DEI GIOCHI.": "«A che cosa giocavi?»~«Che cosa mangiavi?»",
   "VOGLIO PARLARE DELLA SCUOLA.": "«Com’era la tua classe?»~«A che cosa giocavi?»",
   "VOGLIO PARLARE DELLA MERENDA.": "«Che cosa mangiavi?»~«Com’era la tua classe?»",
   "VOGLIO PARLARE DEI VESTITI.": "«Che cosa indossavi?»~«A che cosa giocavi?»"
  },
  "match|Ascolta nonna Rosa. Unisci la domanda alla risposta.": {
   "«COM’ERI VESTITA A SCUOLA?»": "Avevo il grembiule.",
   "«CHE COSA MANGIAVI A MERENDA?»": "Pane e zucchero.",
   "«A CHE COSA GIOCAVI?»": "A campana."
  },
  "sort|Nonna Rosa da piccola. È come oggi o è diverso? Cerchia.": {
   "LA SERA ANDAVO A LETTO.": "come oggi~diverso",
   "A SCUOLA IMPARAVO A LEGGERE.": "come oggi~diverso",
   "LAVAVAMO I PANNI A MANO.": "diverso~come oggi",
   "GIOCAVO A PALLA.": "come oggi~diverso",
   "SCRIVEVO CON PENNA E INCHIOSTRO.": "diverso~come oggi",
   "IL TELEFONO AVEVA IL FILO.": "diverso~come oggi",
   "LA CLASSE AVEVA LA STUFA A LEGNA.": "diverso~come oggi",
   "BEVEVO IL LATTE.": "come oggi~diverso"
  }
 },
 "G1-774": {
  "scegli|Ascolta il signor Mario. Che cosa ha detto? Cerchia.": {
   "COME ANDAVA AL LAVORO?": "in bicicletta~in treno",
   "CHE COSA PORTAVA?": "le lettere~il pane",
   "CHI LO ASPETTAVA AL CANCELLO?": "un cane~un gatto",
   "DOVE METTEVA LE LETTERE?": "nella borsa~nella brocca"
  },
  "match|Ascolta il signor Mario. Unisci la domanda alla risposta.": {
   "«CHI LA ASPETTAVA?»": "Un cane.",
   "«DOVE METTEVA LE LETTERE?»": "In una borsa.",
   "«COME ANDAVA AL LAVORO?»": "In bicicletta."
  },
  "order|Come si fa un’intervista? Scrivi 1, 2, 3.": {
   "«GRAZIE, ARRIVEDERCI!»": "3",
   "ASCOLTO LA RISPOSTA E NON INTERROMPO.": "2",
   "«BUONGIORNO! POSSO FARLE UNA DOMANDA?»": "1"
  },
  "pick|Quali domande parlano del lavoro? Segna due domande.": {
   "-": "«Che cosa portava?»|«Con chi lavorava?»|«Dove lavorava?»~«Ha un fratello?»|«Ha un gatto?»|«Le piace il gelato?»"
  }
 },
 "G1-658": {
  "sort|Scuola di una volta o di oggi? Cerchia.": {
   "LA STUFA IN CLASSE": "una volta~oggi",
   "IL BANCO CON IL BUCO PER L’INCHIOSTRO": "una volta~oggi",
   "IL COMPUTER": "oggi~una volta",
   "LA PENNA A SFERA": "oggi~una volta",
   "IL TABLET": "oggi~una volta",
   "LA LAVAGNA DIGITALE": "oggi~una volta",
   "IL CALAMAIO": "una volta~oggi",
   "LA PENNA CON IL PENNINO": "una volta~oggi"
  },
  "sort|Scuola di una volta o di oggi? Segna con una X.": {
   "LA PENNA CON IL PENNINO": "una volta~oggi",
   "LA LAVAGNA DIGITALE": "oggi~una volta",
   "IL TABLET": "oggi~una volta",
   "IL COMPUTER": "oggi~una volta",
   "IL BANCO CON IL BUCO PER L’INCHIOSTRO": "una volta~oggi",
   "IL CALAMAIO": "una volta~oggi",
   "LA STUFA IN CLASSE": "una volta~oggi",
   "LA PENNA A SFERA": "oggi~una volta"
  },
  "match|Come si chiama il gioco? Unisci.": {
   "{br-piao}": "la trottola",
   "{br-bolas-de-gude}": "le biglie",
   "{br-amarelinha}": "la campana",
   "{corda-saltare}": "la corda"
  },
  "tf|Ascolta. Vero o falso? Cerchia V o F.": {
   "UNA VOLTA SI SCRIVEVA CON L’INCHIOSTRO.": "V~F",
   "IN MOLTE SCUOLE MASCHI E FEMMINE STAVANO IN CLASSI DIVERSE.": "V~F",
   "CENTO ANNI FA A SCUOLA C’ERA IL COMPUTER.": "F~V",
   "MOLTI GIOCHI DI UNA VOLTA SI FANNO ANCHE OGGI.": "V~F",
   "UNA VOLTA SI SCRIVEVA SUL TABLET.": "F~V",
   "UNA VOLTA I BAMBINI NON GIOCAVANO MAI.": "F~V"
  }
 },
 "G1-022": {
  "match|Cento anni fa e oggi. Unisci.": {
   "IL FERRO CON LE BRACI": "quello con la spina",
   "IL LUME A PETROLIO": "la lampadina",
   "LA BROCCA E IL CATINO": "il rubinetto",
   "L’ASSE E LA TINOZZA": "la lavatrice",
   "LA GHIACCIAIA": "il frigorifero"
  },
  "ask|Ascolta e scegli. Segna con una X.": {
   "DOVE SI PRENDEVA L’ACQUA IN MOLTE CASE DI CAMPAGNA?": "al pozzo~al rubinetto"
  },
  "tocca|In cucina, cento anni fa. Che cosa non c’era ancora? Cerchia tre figure.": {
   "-": "il cellulare|il computer|il tablet|il televisore~il ferro con le braci|il lume a petrolio|la brocca e il catino|la stufa a legna"
  },
  "order|Cento anni fa una bambina si lavava così. Scrivi 1, 2, 3.": {
   "LA SCALDAVA SULLA STUFA.": "2",
   "PRENDEVA L’ACQUA AL POZZO.": "1",
   "SI LAVAVA NEL MASTELLO.": "3"
  }
 },
 "G1-847": {
  "match|A che cosa serve? Unisci.": {
   "IL TELEFONO": "per parlare con chi è lontano",
   "LA RADIO": "per ascoltare la musica",
   "LA PILA": "per accendere la torcia"
  },
  "match|Ascolta le tre storie. Chi ha inventato che cosa? Unisci.": {
   "MARCONI": "il telegrafo senza fili",
   "MEUCCI": "uno dei primi telefoni",
   "VOLTA": "la pila"
  },
  "match|E prima? Che cosa si faceva? Unisci.": {
   "SENZA RADIO …": "si ascoltava la banda in piazza",
   "SENZA LAMPADINA …": "si accendeva una candela",
   "SENZA TELEFONO …": "si scriveva una lettera"
  },
  "order|Cerca l’anno sulla linea del tempo. Dalla più vecchia alla più nuova: scrivi 1, 2, 3.": {
   "1871: IL TELEFONO DI MEUCCI": "2",
   "1800: LA PILA DI VOLTA": "1",
   "1895: IL TELEGRAFO DI MARCONI": "3"
  }
 },
 "G1-766": {
  "match|In quale giorno è la festa? Ascolta e unisci.": {
   "FERRAGOSTO": "15 agosto",
   "CAPODANNO": "1° gennaio",
   "NATALE": "25 dicembre",
   "EPIFANIA": "6 gennaio"
  },
  "sort|La data è sempre la stessa o cambia ogni anno? Ascolta e cerchia.": {
   "EPIFANIA: 6 GENNAIO": "è la stessa~cambia",
   "PASQUA: MARZO O APRILE": "cambia~è la stessa",
   "CARNEVALE: FEBBRAIO O MARZO": "cambia~è la stessa",
   "CAPODANNO: 1° GENNAIO": "è la stessa~cambia",
   "FERRAGOSTO: 15 AGOSTO": "è la stessa~cambia",
   "NATALE: 25 DICEMBRE": "è la stessa~cambia",
   "CAPODANNO CINESE: GENNAIO O FEBBRAIO": "cambia~è la stessa"
  }
 },
 "G1-775": {
  "sort|Va nel presepe o sull’albero? Cerchia.": {
   "LA PECORA": "presepe~albero",
   "IL FIOCCO": "albero~presepe",
   "LA PALLINA": "albero~presepe",
   "LA CAMPANELLA": "albero~presepe",
   "L’ASINELLO": "presepe~albero",
   "LA CAPANNA": "presepe~albero"
  },
  "ask|Ascolta e scegli. Segna con una X.": {
   "QUALE GIORNO VIENE PRIMA?": "il 13 dicembre~il 25 dicembre"
  },
  "match|Chi ne parla? Unisci.": {
   "YOUSSEF": "il panettone",
   "LORENZO": "Babbo Natale",
   "GIULIA": "l’asinello"
  }
 },
 "G1-776": {
  "tocca|Ascolta il racconto. Chi c’è? Cerchia tre figure.": {
   "-": "Maria, Giuseppe e Gesù|i Magi|i pastori~Babbo Natale|il pupazzo di neve|la Befana|l’elfo"
  },
  "order|Il racconto della Bibbia. Scrivi 1, 2, 3, 4.": {
   "NASCE GESÙ.": "2",
   "ARRIVANO I MAGI.": "4",
   "VENGONO I PASTORI.": "3",
   "IL VIAGGIO A BETLEMME.": "1"
  },
  "tocca|Quali doni portano i Magi nel racconto? Cerchia tre figure.": {
   "-": "incenso|mirra|oro~un libro|un panettone|una palla|una trottola"
  },
  "tf|Ascolta. Vero o falso? Cerchia V o F.": {
   "NEL RACCONTO GESÙ DORME IN UNA MANGIATOIA.": "V~F",
   "NEL RACCONTO GESÙ NASCE IN UN PALAZZO.": "F~V",
   "NEL RACCONTO VENGONO I PASTORI.": "V~F",
   "NEL RACCONTO IL VIAGGIO È IN TRENO.": "F~V",
   "NEL RACCONTO ARRIVA BABBO NATALE.": "F~V",
   "NEL RACCONTO I MAGI ARRIVANO DA LONTANO.": "V~F"
  }
 },
 "G2-910": {
  "scegli|È mezzanotte, comincia l’anno nuovo! Quale orologio? Cerchia.": {
   "-": "dodici~cinque|dieci|due|nove|otto|quattro|sei|sette|tre"
  },
  "tocca|Che cosa vedi spesso a Capodanno in Italia? Cerchia due figure.": {
   "-": "i fuochi d’artificio|la tombola|le lenticchie~i giochi in spiaggia|il gelato"
  },
  "match|Ascolta. Di quale Paese è l’usanza? Unisci.": {
   "LE LANTERNE ROSSE": "Cina",
   "LE LENTICCHIE": "Italia",
   "DODICI CHICCHI D’UVA": "Spagna"
  },
  "ask|Ascolta e scegli. Segna con una X.": {
   "TROVI UN PETARDO PER TERRA. CHE COSA FAI?": "Non lo tocco e chiamo un adulto.~Lo porto a un amico.|Lo prendo in mano e lo guardo."
  },
  "scegli|Che cosa fanno tutte e due le famiglie? Cerchia.": {
   "-": "cantano insieme|telefonano agli amici|vanno a letto tardi~danno buste rosse|giocano a tombola|mangiano lenticchie|mangiano ravioli"
  }
 },
 "G1-023": {
  "scegli|Ascolta Amir. Cerchia la figura giusta.": {
   "CHE COSA SI FA ALL’EID?": "gli auguri~i giochi in spiaggia",
   "QUANDO CENANO INSIEME?": "la sera~a mezzogiorno",
   "CHE COSA C’È A CENA?": "i datteri~il gelato"
  },
  "order|Ramadan: la giornata dei genitori di Amir. Comincia dall’alba. Scrivi 1, 2, 3, 4.": {
   "È GIORNO. NON MANGIANO.": "2",
   "LA FAMIGLIA CENA INSIEME.": "4",
   "IL SOLE TRAMONTA.": "3",
   "È QUASI L’ALBA. MANGIANO.": "1"
  },
  "ask|Ascolta e scegli. Segna con una X.": {
   "CHI MANGIA ANCHE DI GIORNO?": "Amir, che è piccolo~i genitori di Amir"
  },
  "tf|Ascolta. Vero o falso? Cerchia V o F.": {
   "AMIR È PICCOLO E MANGIA ANCHE DI GIORNO.": "V~F",
   "TUTTI I BAMBINI PICCOLI DEVONO DIGIUNARE.": "F~V",
   "ALLA FINE DEL MESE C’È UNA FESTA.": "V~F",
   "ALL’EID NON SI MANGIANO DOLCI.": "F~V",
   "IL DIGIUNO DURA GIORNO E NOTTE.": "F~V",
   "LA SERA LA FAMIGLIA CENA INSIEME.": "V~F"
  }
 },
 "G1-192": {
  "scegli|Ascolta. Di quale città è Arlecchino? Cerchia il cartello.": {
   "-": "B come Bergamo~N come Napoli|T come Torino|V come Venezia"
  },
  "match|Chi parla? Ascolta e unisci.": {
   "ARLECCHINO": "«Ho il vestito a rombi di tanti colori.»",
   "BALANZONE": "«Ho la toga nera e un libro.»",
   "PULCINELLA": "«Ho il vestito bianco e la maschera nera.»",
   "GIANDUJA": "«Ho la giacca marrone e il cappello a tre punte.»",
   "COLOMBINA": "«Ho il grembiule e la cuffietta.»",
   "PANTALONE": "«Ho il vestito rosso e il mantello nero.»"
  },
  "scegli|Ascolta l’indovinello. Chi sono? Cerchia.": {
   "HO LA TOGA NERA E UN LIBRO. SONO DI BOLOGNA.": "Balanzone~Colombina|Pulcinella",
   "HO IL VESTITO BIANCO E LA MASCHERA NERA. SONO DI NAPOLI.": "Pulcinella~Arlecchino|Gianduja",
   "HO IL VESTITO A ROMBI DI TANTI COLORI. SONO DI BERGAMO.": "Arlecchino~Balanzone|Pantalone",
   "HO LA GIACCA MARRONE E IL CAPPELLO A TRE PUNTE. SONO DI TORINO.": "Gianduja~Pantalone|Pulcinella",
   "HO IL VESTITO ROSSO E IL MANTELLO NERO. SONO DI VENEZIA.": "Pantalone~Gianduja|Pulcinella",
   "HO IL GREMBIULE E LA CUFFIETTA. SONO DI VENEZIA.": "Colombina~Arlecchino|Balanzone"
  }
 },
 "G1-778": {
  "tocca|Che cosa vedi nella figura? Cerchia tre cose.": {
   "-": "DISEGNO"
  },
  "sort|C’è in natura o l’hanno fatto le persone? Cerchia.": {
   "il fiume": "natura~persone",
   "la collina": "natura~persone",
   "la fontana": "persone~natura",
   "l’albero": "natura~persone",
   "la casa": "persone~natura",
   "la strada": "persone~natura"
  },
  "scegli|Tre cose di Borgo Pino. Qual è la più vecchia? Ascolta e cerchia.": {
   "-": "DISEGNO"
  },
  "ask|Leggi e scegli. Segna con una X.": {
   "Come capisci che un muro è vecchio?": "Le pietre sono consumate.~Il muro è alto.|Sul muro c’è il sole."
  }
 },
 "G1-959": {
  "scegli|Leggi. Dove vado? Cerchia.": {
   "Voglio prendere un libro in prestito.": "la biblioteca~la stazione",
   "Prendo il treno.": "la stazione~la farmacia",
   "La nonna ha bisogno di una medicina.": "la farmacia~la biblioteca",
   "Compro il pane fresco.": "il panificio~il Comune",
   "Spedisco un pacco.": "la posta~il panificio",
   "Mi serve la carta d’identità.": "il Comune~la stazione"
  },
  "match|Dove vai? Leggi e unisci.": {
   "La nonna ha bisogno di una medicina.": "la farmacia",
   "Spedisco un pacco.": "la posta",
   "Mi serve la carta d’identità.": "il Comune",
   "Prendo il treno.": "la stazione",
   "Voglio prendere un libro in prestito.": "la biblioteca",
   "Compro il pane fresco.": "il panificio"
  },
  "fill|Completa le frasi.": {
   "In piazza c’è il …": "mercato",
   "Il pane caldo ha un buon …": "profumo"
  },
  "match|Una piazza, tanti usi. Leggi e unisci.": {
   "È sera e c’è un concerto.": "Ascolto la banda.",
   "È mattina presto.": "La piazza è tranquilla.",
   "È giorno di mercato.": "Compro frutta e verdura."
  },
  "ask|Leggi e scegli. Segna con una X.": {
   "Come si parla in biblioteca?": "sottovoce~cantando|gridando",
   "Chi può entrare in piazza?": "tutti~solo chi compra|solo i grandi"
  }
 },
 "G1-029": {
  "scegli|Qual è il posto di Ioana? Cerchia.": {
   "-": "DISEGNO"
  },
  "ask|Leggi e scegli. Segna con una X.": {
   "Ioana aspetta una persona. Chi?": "la nonna~il papà|la maestra",
   "Che cosa fa Ioana?": "disegna|legge un libro~canta|corre|dorme|mangia",
   "Che cosa cerca Ioana?": "i sassi~il gatto|la palla",
   "Con chi gioca Ioana?": "con il gatto~con il fratello|con la nonna"
  },
  "sort|Sono seduta sulla panchina. Vedo, sento o faccio? Segna con una X.": {
   "Un uccello canta.": "sento~faccio|vedo",
   "Salto giù.": "faccio~sento|vedo",
   "Il campanile è alto.": "vedo~faccio|sento",
   "Passa un cane marrone.": "vedo~faccio|sento",
   "Disegno un fiore.": "faccio~sento|vedo",
   "Le campane suonano.": "sento~faccio|vedo",
   "Leggo il mio libro.": "faccio~sento|vedo",
   "Un bambino ride forte.": "sento~faccio|vedo",
   "Le foglie sono verdi.": "vedo~faccio|sento"
  }
 },
 "G2-679": {
  "sort|Dove lo vedi più spesso? Cerchia.": {
   "la metropolitana": "in città~in paese",
   "il palazzo altissimo": "in città~in paese",
   "la mietitrebbia": "in paese~in città",
   "la vigna": "in paese~in città",
   "il tram": "in città~in paese",
   "il campo di grano": "in paese~in città",
   "la strada con tante auto": "in città~in paese",
   "la stalla": "in paese~in città"
  },
  "sort|Dove lo trovi di solito? Segna con una X.": {
   "la scuola": "in tutti e due~in città|in paese",
   "il tram": "in città~in paese|in tutti e due",
   "la piazza": "in tutti e due~in città|in paese",
   "il palazzo altissimo": "in città~in paese|in tutti e due",
   "la stalla": "in paese~in città|in tutti e due",
   "la vigna": "in paese~in città|in tutti e due",
   "la mietitrebbia": "in paese~in città|in tutti e due",
   "la metropolitana": "in città~in paese|in tutti e due",
   "il campo di grano": "in paese~in città|in tutti e due",
   "la farmacia": "in tutti e due~in città|in paese"
  },
  "fill|Completa le frasi.": {
   "In città vivono molte …": "persone",
   "Dal paese in collina vedo la …": "valle"
  },
  "match|Leggi. Dove va? Unisci.": {
   "Voglio camminare tra le vigne.": "in un paese di collina",
   "Voglio andare in tram.": "in città",
   "Voglio nuotare e cercare conchiglie.": "in un paese di mare"
  },
  "sort|C’è in natura o l’hanno fatto le persone? Cerchia.": {
   "la collina": "natura~persone",
   "il fiume": "natura~persone",
   "la strada": "persone~natura",
   "la casa": "persone~natura",
   "il ponte": "persone~natura",
   "il mare": "natura~persone"
  }
 },
 "G1-661": {
  "sort|Fa bene al cortile? Cerchia sì o no.": {
   "Raccolgo la carta.": "sì~no",
   "Pianto un albero.": "sì~no",
   "Calpesto i fiori.": "no~sì",
   "Annaffio i fiori.": "sì~no",
   "Butto la buccia per terra.": "no~sì",
   "Strappo un ramo.": "no~sì"
  },
  "sort|Lo uso o lo curo? Segna con una X.": {
   "Salto la corda.": "lo uso~lo curo",
   "Gioco a pallone.": "lo uso~lo curo",
   "Pianto un albero.": "lo curo~lo uso",
   "Annaffio i fiori.": "lo curo~lo uso",
   "Vado sullo scivolo.": "lo uso~lo curo",
   "Raccolgo la carta.": "lo curo~lo uso"
  },
  "fill|Completa le frasi.": {
   "Metto la carta nel …": "cestino",
   "Mi riposo all’…": "ombra"
  },
  "ask|Leggi e scegli. Segna con una X.": {
   "Perché dividiamo il cortile?": "Così c’è posto per tutti.~Così giocano solo i grandi.|Così nessuno gioca."
  }
 },
 "G2-695": {
  "tocca|Che cosa manca nel cortile? Cerchia due cose.": {
   "-": "DISEGNO"
  },
  "ask|Guarda i voti e scegli. Segna con una X.": {
   "Quale proposta ha vinto?": "DISEGNO"
  },
  "ask|Leggi e scegli. Segna con una X.": {
   "Quale richiesta è gentile?": "«Per favore, vorremmo un albero.»~«Dateci subito un albero!»|«Il cortile è brutto!»",
   "Vogliamo una cosa nuova nel cortile della scuola. A chi scriviamo?": "alla dirigente~al panettiere|alla nonna di Omar"
  },
  "fill|Completa la lettera della classe.": {
   "Vorremmo un albero per stare all’…": "ombra",
   "Vorremmo un cestino per la …": "carta",
   "Vorremmo una panchina per …": "riposare",
   "Vorremmo una fontana per …": "bere"
  }
 },
 "G1-655": {
  "match|Dove lavora? Unisci.": {
   "la sindaca": "in Comune",
   "la dirigente": "in tutta la scuola",
   "la maestra": "nella classe"
  },
  "scegli|Chi porta la fascia verde, bianca e rossa? Cerchia.": {
   "-": "la sindaca~la dirigente|la maestra"
  },
  "sort|Chi decide? Leggi e segna con una X.": {
   "Domani c’è la prova di evacuazione.": "dirigente~maestra|sindaca",
   "Aggiustiamo la strada in centro.": "sindaca~dirigente|maestra",
   "Omar si siede vicino a Sofia.": "maestra~dirigente|sindaca",
   "In piazza mettiamo tre panchine.": "sindaca~dirigente|maestra",
   "La prima B cambia aula.": "dirigente~maestra|sindaca",
   "Adesso facciamo merenda.": "maestra~dirigente|sindaca",
   "Manca una maestra: chi va in prima B?": "dirigente~maestra|sindaca",
   "In paese facciamo un parco nuovo.": "sindaca~dirigente|maestra",
   "Oggi leggiamo una storia.": "maestra~dirigente|sindaca"
  },
  "fill|Completa le frasi.": {
   "La sindaca lavora in …": "Comune",
   "La maestra lavora in …": "classe"
  },
  "tf|Leggi. Vero o falso? Cerchia V o F.": {
   "La dirigente lavora per tutta la scuola.": "V~F",
   "Il sindaco decide tutto da solo.": "F~V",
   "La sindaca decide per tutta l’Italia.": "F~V",
   "I bambini di prima votano il sindaco.": "F~V",
   "I cittadini scelgono il sindaco con il voto.": "V~F",
   "Il sindaco ascolta il Consiglio comunale.": "V~F"
  }
 },
 "G1-981": {
  "ask|Ascolta il racconto e scegli. Segna con una X.": {
   "Di che cosa è fatta l’arca?": "di legno~di carta|di pietra"
  },
  "order|Il racconto di Noè. Scrivi 1, 2, 3, 4.": {
   "Salgono gli animali.": "2",
   "Torna il sole.": "4",
   "Piove tanti giorni.": "3",
   "Noè costruisce l’arca.": "1"
  },
  "fill|Completa le frasi.": {
   "Torna la colomba con un …": "ramo",
   "Nel cielo c’è l’…": "arcobaleno",
   "L’arca è una grande …": "barca"
  },
  "scegli|Che cosa porta la colomba? Cerchia.": {
   "-": "un ramo di olivo~un fiore|un pane"
  },
  "ask|Leggi e scegli. Segna con una X.": {
   "Che cosa capisce Noè quando la colomba torna?": "C’è di nuovo la terra asciutta.~La colomba ha fame.|Piove ancora.",
   "Oggi la colomba bianca è un segno di …": "pace~pioggia|velocità"
  }
 },
 "G1-193": {
  "ask|Ascolta il racconto e scegli. Segna con una X.": {
   "Chi si nasconde nel cavallo?": "i Greci~altri cavalli|i Troiani",
   "Di che cosa è fatto il cavallo?": "di legno~di carta|di pietra"
  },
  "order|Il racconto del cavallo. Scrivi 1, 2, 3, 4.": {
   "I Greci aprono le porte.": "4",
   "I Troiani lo portano in città.": "3",
   "Ulisse ha un’idea.": "1",
   "I Greci fanno il cavallo.": "2"
  },
  "fill|Completa le frasi.": {
   "I soldati escono di …": "notte",
   "Il cavallo è di …": "legno"
  },
  "match|Chi lo dice? Leggi e unisci.": {
   "un troiano contento": "«Che bel dono! Portiamolo dentro!»",
   "un troiano prudente": "«Non fidatevi! Guardiamo dentro!»",
   "Ulisse, un greco": "«Ho un’idea: ci nascondiamo!»"
  },
  "ask|Leggi e scegli. Segna con una X.": {
   "Perché l’idea di Ulisse funziona?": "Nessuno guarda dentro il cavallo.~Il cavallo corre veloce.|Il cavallo è molto piccolo."
  }
 },
 "G1-194": {
  "match|Chi è? Unisci la figura al nome.": {
   "{farm animals/sheep}": "la pecora",
   "{sm-polifemo}": "Polifemo",
   "{sm-ulisse}": "Ulisse"
  },
  "order|Ulisse e Polifemo. Scrivi i numeri da 1 a 5.": {
   "Corrono alla nave.": "5",
   "Escono sotto le pecore.": "4",
   "Il masso chiude la porta.": "2",
   "«Mi chiamo Nessuno.»": "3",
   "Entrano nella grotta.": "1"
  },
  "fill|Completa le frasi.": {
   "Polifemo ha un solo …": "occhio",
   "Ulisse è più furbo che …": "forte"
  },
  "ask|Leggi e scegli. Segna con una X.": {
   "Che cosa salva Ulisse?": "l’astuzia~il sonno|la forza",
   "Perché gli altri giganti non aiutano Polifemo?": "Lui grida: «Nessuno mi fa del male!»~Gli altri giganti sono sordi.|È una bella giornata di sole."
  }
 },
 "G1-195": {
  "fill|Completa le frasi.": {
   "Enea viaggia per …": "mare",
   "Il Lazio è in …": "Italia"
  },
  "match|Tre generazioni. Ascanio è il più giovane, Anchise è il più vecchio. Unisci.": {
   "il nonno": "Anchise",
   "il figlio": "Ascanio",
   "il padre": "Enea"
  },
  "sort|Enea parte. Lo porta con sé o lo lascia? Cerchia.": {
   "Anchise": "porta~lascia",
   "i compagni": "porta~lascia",
   "Ascanio": "porta~lascia",
   "la casa": "lascia~porta",
   "le mura della città": "lascia~porta",
   "il giardino": "lascia~porta"
  }
 },
 "G1-855": {
  "scegli|Leggi. Chi fa questo lavoro? Cerchia.": {
   "Chi coltiva il grano?": "il contadino~il panettiere",
   "Chi vende il pane?": "la commessa~il mugnaio",
   "Chi cuoce il pane?": "il panettiere~il contadino",
   "Chi fa la farina?": "il mugnaio~la commessa"
  },
  "order|La strada del pane: scrivi i numeri da 1 a 5.": {
   "Il panettiere cuoce il pane.": "3",
   "Il contadino coltiva il grano.": "1",
   "La commessa vende il pane.": "5",
   "Il mugnaio fa la farina.": "2",
   "Il camion porta il pane.": "4"
  },
  "fill|Completa le frasi.": {
   "Il pane caldo ha un buon …": "profumo",
   "Il mugnaio lavora nel …": "mulino"
  },
  "ask|Leggi e scegli. Segna con una X.": {
   "Il mugnaio è malato. Che cosa manca al panettiere?": "la farina~il camion|il forno|il negozio",
   "Il camion è rotto. Che cosa manca al negozio?": "il pane~il forno|il grano|il mulino|la farina",
   "Non piove da mesi e il campo è secco. Che cosa manca al mugnaio?": "il grano~il negozio|il pane"
  },
  "order|Un’altra catena: il formaggio. Scrivi 1, 2, 3.": {
   "Il casaro fa il formaggio.": "2",
   "L’allevatrice raccoglie il latte.": "1",
   "La negoziante lo vende.": "3"
  }
 },
 "G1-667": {
  "sort|È un lavoro pagato? Cerchia sì o no.": {
   "Il meccanico ripara l’auto.": "sì~no",
   "Il bambino gioca in spiaggia.": "no~sì",
   "L’infermiera cura i malati.": "sì~no",
   "Il bambino dorme.": "no~sì",
   "La bambina salta la corda.": "no~sì",
   "Il panettiere fa il pane.": "sì~no",
   "La maestra insegna.": "sì~no"
  },
  "match|Che cosa usa per lavorare? Unisci.": {
   "il muratore": "la cazzuola",
   "il meccanico": "la chiave inglese",
   "il cuoco": "la pentola",
   "l’infermiera": "il termometro"
  },
  "fill|Completa le frasi.": {
   "L’infermiera lavora in …": "ospedale",
   "Il cuoco lavora in …": "cucina"
  },
  "tocca|Chi lavora senza paga, per aiutare? Cerchia due figure.": {
   "-": "Il papà cucina a casa.|La volontaria aiuta dopo la pioggia.|Porto la spesa con la nonna.~Il panettiere vende il pane.|La cameriera serve il caffè.|L’autista guida l’autobus."
  },
  "pick|Che cosa si paga con i soldi? Segna tre cose.": {
   "-": "i vestiti|il cinema|la frutta|la luce elettrica~la pioggia|un abbraccio|un sorriso"
  }
 },
 "G1-958": {
  "sort|Leggo, ascolto o guardo? Scegli la parola che sta meglio.": {
   "il televisore": "guardo~ascolto|leggo",
   "il giornale": "leggo~ascolto|guardo",
   "il film al cinema": "guardo~ascolto|leggo",
   "il libro": "leggo~ascolto|guardo",
   "la radio": "ascolto~guardo|leggo",
   "la musica nelle cuffie": "ascolto~guardo|leggo"
  },
  "ask|Leggi e scegli. Segna con una X.": {
   "Che cosa fa Emma per più tempo?": "gioca fuori~guarda lo schermo|legge un libro",
   "È l’ora prima di dormire. Che cosa scelgo?": "una storia letta insieme~un film lungo|un videogioco a letto",
   "Lo schermo è acceso da tanto. Che cosa faccio?": "Lo spengo e mi muovo un po’.~Accendo un altro schermo.|Mi avvicino di più."
  },
  "match|Quale mezzo mi serve? Leggi e unisci.": {
   "Voglio ascoltare le notizie.": "la radio",
   "Voglio parlare con la nonna lontana.": "il telefono",
   "Voglio leggere una storia.": "il libro"
  }
 },
 "G1-896": {
  "scegli|Chi rispetta la regola? Cerchia.": {
   "-": "Chiedo prima di usarlo.|Non scrivo il mio indirizzo.|Quando il tempo finisce, spengo.|Uso il programma scelto con l’adulto.~Apro tutto quello che vedo.|Lo prendo di nascosto.|Non smetto mai.|Scrivo dove abito."
  },
  "match|Quale regola mostra la figura? Leggi e unisci.": {
   "{sv-programma-tab}": "Uso il programma scelto con l’adulto.",
   "{sv-spengo-tab}": "Quando il tempo finisce, spengo.",
   "{sv-chiedo-tab}": "Chiedo prima di usarlo.",
   "{sv-nonscrivo-tab}": "Non scrivo il mio indirizzo."
  },
  "fill|Completa le frasi.": {
   "Con il tablet ascolto una …": "storia",
   "Dopo vado a giocare in …": "cortile"
  },
  "tocca|Appare qualcosa che ti spaventa. Che cosa fai? Cerchia tre figure.": {
   "-": "Chiamo un adulto.|Giro il tablet.|Tolgo le mani.~Clicco ancora.|Continuo a guardare."
  },
  "pick|Che cosa è personale e non si scrive? Segna tre cose.": {
   "-": "il telefono di casa|la mia scuola|l’indirizzo|nome e cognome~il colore preferito|il numero dopo il 9|un animale che amo"
  },
  "tf|Vero o falso? Cerchia V o F.": {
   "Anche i grandi a volte cliccano per sbaglio.": "V~F",
   "Una foto si può mandare a chi non si conosce.": "F~V",
   "Quando il tempo è finito, si spegne il tablet.": "V~F",
   "Chi clicca per sbaglio è cattivo.": "F~V",
   "Se appare una figura brutta, la colpa non è del bambino.": "V~F",
   "Di notte si guarda il tablet a letto.": "F~V"
  }
 }
},
LETTERE: {
 "G1-754 alberi": {
  "RADICI": [
   "36,219"
  ],
  "CHIOMA": [
   "22,45"
  ],
  "TRONCO": [
   "40,147"
  ],
  "FOGLIE": [
   "262,35"
  ],
  "RAMI": [
   "262,127"
  ],
  "PRENDONO L’ACQUA DALLA TERRA.": [
   "36,219"
  ],
  "PARTONO DAL TRONCO E PORTANO LE FOGLIE.": [
   "262,127"
  ],
  "IN AUTUNNO CAMBIANO COLORE E CADONO.": [
   "262,35"
  ],
  "È GROSSO E DURO E REGGE TUTTO L’ALBERO.": [
   "40,147"
  ],
  "È FATTA DI TUTTI I RAMI CON LE FOGLIE.": [
   "22,45"
  ]
 },
 "G1-769 fungo": {
  "GAMBO": [
   "92,166"
  ],
  "CAPPELLO": [
   "84,52"
  ],
  "LAMELLE": [
   "372,134"
  ]
 },
 "G1-065 corpo": {
  "SPALLA": [
   "112,52"
  ],
  "GINOCCHIO": [
   "104,172"
  ],
  "GOMITO": [
   "344,140"
  ],
  "CAVIGLIA": [
   "340,218"
  ],
  "POLSO": [
   "62,54"
  ],
  "ANCA": [
   "330,172"
  ],
  "COLLO": [
   "306,34"
  ]
 },
 "G2-076 fagiolo": {
  "la radice": [
   "350,186"
  ],
  "la foglia": [
   "90,46"
  ],
  "il seme": [
   "92,128"
  ],
  "il fusto": [
   "350,94"
  ]
 },
 "G1-874 strati": {
  "terra scura": [
   "382,68"
  ],
  "foglie secche": [
   "382,32"
  ],
  "sassi": [
   "382,112"
  ]
 },
 "G1-195 enea": {
  "Ascanio, il figlio": [
   "106,166"
  ],
  "Enea": [
   "300,140"
  ],
  "Anchise, il padre": [
   "300,50"
  ]
 }
} };
