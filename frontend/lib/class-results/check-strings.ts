/**
 * (Stage F, T3, 2026-12-13) The words on a check a child takes on screen (/c/check/<locale>/<id>/<a|b>, check-page.ts),
 * in the 11 languages (en = US, es = Mexico, pt = Brazil). Checks exist in en, de and sv today; the other languages are
 * here so a check of theirs needs no new strings. Few, calm, readable aloud: no score, no "right" or "wrong", no timer.
 * en written for the brief; the other ten are drafts for the native review (lcs-stage-d/stage-f/track-t3/STRINGS-T3.md).
 */
export interface CheckStrings {
  /** the button to the next part */
  next: string;
  /** the button to the part before */
  back: string;
  /** the button on the last part */
  finish: string;
  /** the calm end */
  doneTitle: string;
  doneBody: string;
  /** the button back to the class page */
  toClass: string;
  /** under the instruction of a part with boxes to write in */
  hintWrite: string;
  /** under the instruction of a part with pictures or words to tap */
  hintTap: string;
  /** the key that rubs out the last letter (for a screen reader) */
  erase: string;
  /** the key that closes the keys */
  ok: string;
  /** the space key (for a screen reader) */
  space: string;
  /** the progress dots (for a screen reader): {n} of {m} */
  partOf: string;
  loading: string;
  error: string;
  notOpen: string;
  askTeacher: string;
}

export const CHECK_STRINGS: Record<string, CheckStrings> = {
  en: {
    next: 'Next', back: 'Back', finish: 'I am done',
    doneTitle: 'All done!', doneBody: 'Thank you. Your teacher will look at your work.', toClass: 'Back to my class',
    hintWrite: 'Tap a box, then write.', hintTap: 'Tap your answer.',
    erase: 'Erase', ok: 'OK', space: 'Space', partOf: 'Part {n} of {m}',
    loading: 'One moment…', error: 'That did not work. Tap to try again.',
    notOpen: 'This check is not open right now.', askTeacher: 'Please ask your teacher.',
  },
  de: {
    next: 'Weiter', back: 'Zurück', finish: 'Ich bin fertig',
    doneTitle: 'Geschafft!', doneBody: 'Danke. Deine Lehrerin oder dein Lehrer schaut sich deine Arbeit an.', toClass: 'Zurück zu meiner Klasse',
    hintWrite: 'Tippe auf ein Kästchen und schreibe.', hintTap: 'Tippe auf deine Antwort.',
    erase: 'Löschen', ok: 'OK', space: 'Leerzeichen', partOf: 'Teil {n} von {m}',
    loading: 'Einen Moment …', error: 'Das hat nicht geklappt. Tippe, um es noch einmal zu versuchen.',
    notOpen: 'Diese Lernkontrolle ist gerade nicht offen.', askTeacher: 'Bitte frag deine Lehrerin oder deinen Lehrer.',
  },
  sv: {
    next: 'Nästa', back: 'Tillbaka', finish: 'Jag är klar',
    doneTitle: 'Klart!', doneBody: 'Tack. Din lärare tittar på ditt arbete.', toClass: 'Tillbaka till min klass',
    hintWrite: 'Tryck på en ruta och skriv.', hintTap: 'Tryck på ditt svar.',
    erase: 'Sudda', ok: 'OK', space: 'Mellanslag', partOf: 'Del {n} av {m}',
    loading: 'Ett ögonblick …', error: 'Det fungerade inte. Tryck för att försöka igen.',
    notOpen: 'Den här kunskapskollen är inte öppen just nu.', askTeacher: 'Fråga din lärare.',
  },
  fr: {
    next: 'Suivant', back: 'Retour', finish: 'J’ai fini',
    doneTitle: 'C’est fini !', doneBody: 'Merci. Ta maîtresse ou ton maître va regarder ton travail.', toClass: 'Retour à ma classe',
    hintWrite: 'Touche une case, puis écris.', hintTap: 'Touche ta réponse.',
    erase: 'Effacer', ok: 'OK', space: 'Espace', partOf: 'Partie {n} sur {m}',
    loading: 'Un instant…', error: 'Ça n’a pas marché. Touche pour réessayer.',
    notOpen: 'Cette évaluation n’est pas ouverte pour le moment.', askTeacher: 'Demande à ta maîtresse ou à ton maître.',
  },
  es: {
    next: 'Siguiente', back: 'Atrás', finish: 'Ya terminé',
    doneTitle: '¡Listo!', doneBody: 'Gracias. Tu maestra o tu maestro va a revisar tu trabajo.', toClass: 'Volver a mi grupo',
    hintWrite: 'Toca un cuadro y escribe.', hintTap: 'Toca tu respuesta.',
    erase: 'Borrar', ok: 'OK', space: 'Espacio', partOf: 'Parte {n} de {m}',
    loading: 'Un momento…', error: 'No funcionó. Toca para intentarlo de nuevo.',
    notOpen: 'Esta evaluación no está abierta ahora.', askTeacher: 'Pregúntale a tu maestra o a tu maestro.',
  },
  pt: {
    next: 'Próximo', back: 'Voltar', finish: 'Terminei',
    doneTitle: 'Pronto!', doneBody: 'Obrigado. Sua professora ou seu professor vai olhar o seu trabalho.', toClass: 'Voltar para a minha turma',
    hintWrite: 'Toque em um quadrinho e escreva.', hintTap: 'Toque na sua resposta.',
    erase: 'Apagar', ok: 'OK', space: 'Espaço', partOf: 'Parte {n} de {m}',
    loading: 'Um momento…', error: 'Não deu certo. Toque para tentar de novo.',
    notOpen: 'Esta avaliação não está aberta agora.', askTeacher: 'Pergunte à sua professora ou ao seu professor.',
  },
  it: {
    next: 'Avanti', back: 'Indietro', finish: 'Ho finito',
    doneTitle: 'Fatto!', doneBody: 'Grazie. La tua maestra o il tuo maestro guarderà il tuo lavoro.', toClass: 'Torna alla mia classe',
    hintWrite: 'Tocca un riquadro e scrivi.', hintTap: 'Tocca la tua risposta.',
    erase: 'Cancella', ok: 'OK', space: 'Spazio', partOf: 'Parte {n} di {m}',
    loading: 'Un momento…', error: 'Non ha funzionato. Tocca per riprovare.',
    notOpen: 'Questa verifica non è aperta in questo momento.', askTeacher: 'Chiedi alla tua maestra o al tuo maestro.',
  },
  nl: {
    next: 'Verder', back: 'Terug', finish: 'Ik ben klaar',
    doneTitle: 'Klaar!', doneBody: 'Dankjewel. Je juf of meester kijkt naar je werk.', toClass: 'Terug naar mijn klas',
    hintWrite: 'Tik op een vakje en schrijf.', hintTap: 'Tik op je antwoord.',
    erase: 'Wissen', ok: 'OK', space: 'Spatie', partOf: 'Deel {n} van {m}',
    loading: 'Even geduld…', error: 'Dat lukte niet. Tik om het opnieuw te proberen.',
    notOpen: 'Deze toets is nu niet open.', askTeacher: 'Vraag het aan je juf of meester.',
  },
  da: {
    next: 'Næste', back: 'Tilbage', finish: 'Jeg er færdig',
    doneTitle: 'Færdig!', doneBody: 'Tak. Din lærer kigger på dit arbejde.', toClass: 'Tilbage til min klasse',
    hintWrite: 'Tryk på et felt, og skriv.', hintTap: 'Tryk på dit svar.',
    erase: 'Visk ud', ok: 'OK', space: 'Mellemrum', partOf: 'Del {n} af {m}',
    loading: 'Et øjeblik …', error: 'Det virkede ikke. Tryk for at prøve igen.',
    notOpen: 'Denne test er ikke åben lige nu.', askTeacher: 'Spørg din lærer.',
  },
  no: {
    next: 'Neste', back: 'Tilbake', finish: 'Jeg er ferdig',
    doneTitle: 'Ferdig!', doneBody: 'Takk. Læreren din ser på arbeidet ditt.', toClass: 'Tilbake til klassen min',
    hintWrite: 'Trykk på en rute, og skriv.', hintTap: 'Trykk på svaret ditt.',
    erase: 'Visk ut', ok: 'OK', space: 'Mellomrom', partOf: 'Del {n} av {m}',
    loading: 'Et øyeblikk …', error: 'Det virket ikke. Trykk for å prøve igjen.',
    notOpen: 'Denne kartleggingen er ikke åpen akkurat nå.', askTeacher: 'Spør læreren din.',
  },
  fi: {
    next: 'Seuraava', back: 'Takaisin', finish: 'Olen valmis',
    doneTitle: 'Valmista!', doneBody: 'Kiitos. Opettajasi katsoo työsi.', toClass: 'Takaisin omaan luokkaan',
    hintWrite: 'Napauta ruutua ja kirjoita.', hintTap: 'Napauta vastaustasi.',
    erase: 'Pyyhi', ok: 'OK', space: 'Välilyönti', partOf: 'Osa {n}/{m}',
    loading: 'Hetki…', error: 'Se ei onnistunut. Napauta ja yritä uudelleen.',
    notOpen: 'Tämä koe ei ole nyt auki.', askTeacher: 'Kysy opettajaltasi.',
  },
};
