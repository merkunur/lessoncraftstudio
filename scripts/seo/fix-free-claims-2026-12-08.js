#!/usr/bin/env node
/**
 * FALSE claims on the live homepage and pricing page (found by the German 11.8 audit, 2026-12-08), fixed in the nine
 * languages the audit did not cover (de + en were fixed by it):
 *  - homepageV6.teacher.honest: a free account has ONE download a month (lib/quota.ts DOWNLOADS_PER_MONTH = 1), not
 *    "a few pages";
 *  - pricingPage.free.item1 / homepageV6.make.point3Body / homepageV6.set.roomBody: printable-only worksheets, some
 *    maker templates and some Level Sets have no answer key, so "with answer keys" for all is false.
 * Idempotent: a string already fixed is left alone; a string that is neither the old nor the new text stops the run.
 */
'use strict';
const fs = require('fs');
const path = require('path');
const DIR = path.join(__dirname, '..', '..', 'frontend', 'messages');

// [locale, key path, new text, (for roomBody) old fragment → new fragment]
const FIX = {
  fr: {
    'homepageV6.teacher.honest': "Le téléchargement mensuel d'un compte gratuit couvre une page d'une série. L'abonnement couvre la série entière, et toutes celles qui suivent.",
    'pricingPage.free.item1': 'Plus de 45 000 fiches à imprimer, beaucoup avec corrigé',
    'homepageV6.make.point3Body': 'Imprimez un PDF net, avec un corrigé quand la page a des réponses, ou envoyez la version écran aux enfants.',
    'homepageV6.set.roomBody': ['Imprimez le PDF avec son corrigé, ou ouvrez-le', 'Imprimez le PDF, avec son corrigé dans beaucoup de séries, ou ouvrez-le'],
  },
  es: {
    'homepageV6.teacher.honest': 'Con la descarga mensual de una cuenta gratis llegas a una página de un conjunto. Con el plan, al conjunto entero y a todos los que siguen.',
    'pricingPage.free.item1': 'Más de 45,000 hojas de trabajo para imprimir, muchas con respuestas',
    'homepageV6.make.point3Body': 'Imprime un PDF limpio, con clave de respuestas cuando la página tiene respuestas, o manda a los niños la versión en pantalla.',
    'homepageV6.set.roomBody': ['Imprime el PDF con su clave de respuestas o ábrelo', 'Imprime el PDF, en muchos conjuntos con su clave de respuestas, o ábrelo'],
  },
  pt: {
    'homepageV6.teacher.honest': 'O download mensal de uma conta grátis chega a uma página de um conjunto. O plano chega ao conjunto inteiro, e a todos os seguintes.',
    'pricingPage.free.item1': 'Mais de 45.000 atividades para imprimir, muitas com gabarito',
    'homepageV6.make.point3Body': 'Imprima um PDF limpo, com gabarito quando a página tem respostas, ou envie às crianças a versão de tela.',
    'homepageV6.set.roomBody': ['Imprima o PDF com o gabarito ou abra na tela', 'Imprima o PDF, em muitos conjuntos com gabarito, ou abra na tela'],
  },
  it: {
    'homepageV6.teacher.honest': 'Il download mensile di un account gratuito basta per una pagina di un set. Il piano copre il set intero, e tutti quelli dopo.',
    'pricingPage.free.item1': 'Oltre 45.000 schede stampabili, molte con soluzioni',
    'homepageV6.make.point3Body': 'Stampa un PDF pulito, con le soluzioni quando la pagina ha risposte, o manda ai bambini la versione per lo schermo.',
    'homepageV6.set.roomBody': ['Stampa il PDF con le soluzioni o aprilo', 'Stampa il PDF, in molti set con le soluzioni, o aprilo'],
  },
  nl: {
    'homepageV6.teacher.honest': 'Met de maandelijkse download van een gratis account kom je tot één pagina van één set. Met het abonnement tot de hele set — en elke set daarna.',
    'pricingPage.free.item1': '45.000+ printbare werkbladen, veel met antwoordblad',
    'homepageV6.make.point3Body': 'Print een strakke pdf, met antwoorden als de pagina antwoorden heeft, of stuur kinderen de schermversie.',
    'homepageV6.set.roomBody': ['Print de pdf met antwoordblad, of open', 'Print de pdf, bij veel sets met antwoordblad, of open'],
  },
  sv: {
    'homepageV6.teacher.honest': 'Ett gratiskontos nedladdning per månad räcker till en sida av ett set. Planen räcker till hela setet – och varje set efter det.',
    'pricingPage.free.item1': 'Över 45 000 utskrivbara arbetsblad, många med facit',
    'homepageV6.make.point3Body': 'Skriv ut en tydlig pdf, med facit när sidan har svar, eller skicka skärmversionen till eleverna.',
    'homepageV6.set.roomBody': ['Skriv ut PDF:en med facit, eller öppna', 'Skriv ut PDF:en, i många set med facit, eller öppna'],
  },
  da: {
    'homepageV6.teacher.honest': 'En gratis kontos månedlige download rækker til én side af ét sæt. Abonnementet rækker til hele sættet – og hvert sæt efter det.',
    'pricingPage.free.item1': '45.000+ printklare opgaveark, mange med facitliste',
    'homepageV6.make.point3Body': 'Print en tydelig pdf, med facit når siden har svar, eller send skærmversionen til børnene.',
    'homepageV6.set.roomBody': ["Print PDF'en med facit, eller åbn", "Print PDF'en, i mange sæt med facit, eller åbn"],
  },
  no: {
    'homepageV6.teacher.honest': 'En gratis kontos månedlige nedlasting rekker til én side av ett sett. Abonnementet rekker til hele settet – og hvert sett etter det.',
    'pricingPage.free.item1': '45 000+ utskriftsklare oppgaveark, mange med fasit',
    'homepageV6.make.point3Body': 'Skriv ut en tydelig pdf, med fasit når siden har svar, eller send skjermversjonen til barna.',
    'homepageV6.set.roomBody': ['Skriv ut PDF-en med fasit, eller åpne', 'Skriv ut PDF-en, i mange sett med fasit, eller åpne'],
  },
  fi: {
    'homepageV6.teacher.honest': 'Ilmaisen tilin kuukausittainen lataus riittää yhteen sivuun yhdestä sarjasta. Tilaus riittää koko sarjaan – ja jokaiseen sen jälkeen.',
    'pricingPage.free.item1': 'Yli 45 000 tulostettavaa tehtävää, monissa vastaukset mukana',
    'homepageV6.make.point3Body': 'Tulosta selkeä PDF, jossa on vastaukset, kun sivulla on vastattavaa, tai lähetä näyttöversio lapsille.',
    'homepageV6.set.roomBody': ['Tulosta PDF vastauksineen tai avaa', 'Tulosta PDF, monissa sarjoissa vastauksineen, tai avaa'],
  },
};

let changed = 0;
for (const [loc, fixes] of Object.entries(FIX)) {
  const file = path.join(DIR, `${loc}.json`);
  const raw = fs.readFileSync(file, 'utf8');
  const doc = JSON.parse(raw);
  for (const [key, val] of Object.entries(fixes)) {
    const parts = key.split('.');
    const parent = parts.slice(0, -1).reduce((o, p) => o[p], doc);
    const last = parts[parts.length - 1];
    const cur = parent[last];
    let next;
    if (Array.isArray(val)) {
      if (cur.includes(val[1])) continue;
      if (!cur.includes(val[0])) throw new Error(`${loc} ${key}: neither old nor new fragment found`);
      next = cur.replace(val[0], val[1]);
    } else next = val;
    if (cur !== next) { parent[last] = next; changed++; }
  }
  const indent = raw.match(/\n( +)"/)[1].length;
  fs.writeFileSync(file, JSON.stringify(doc, null, indent) + (raw.endsWith('\n') ? '\n' : ''));
}
console.log(`fix-free-claims: ${changed} string(s) changed`);
