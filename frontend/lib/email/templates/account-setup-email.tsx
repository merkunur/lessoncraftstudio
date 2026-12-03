/**
 * Account setup email: sent when a purchase creates a new account (Stripe or Lemon Squeezy checkout by a buyer who
 * had no account). It carries a password link, like the reset email, but says what actually happened: the buyer
 * subscribed and an account was made for them. Until 2026-12-03 the password-RESET email was reused here, which told
 * new buyers "we received a request to reset your password … if you didn't request this, ignore it" and promised a
 * 1-hour expiry while the token lasts 24 hours.
 *
 * No first name in the greeting: the name on a new account comes from the cardholder name, which may be another
 * person's (a school card, a partner's card) and arrives in capitals, surname first.
 * The `forgotPassword` quote in `expiry` is the sign-in page's own link text (messages/<locale>.json
 * auth.signIn.forgotPassword); keep the two identical.
 */

import { Button, Heading, Hr, Section, Text } from '@react-email/components';
import * as React from 'react';
import { BaseLayout } from './base-layout';

export const ACCOUNT_SETUP_TEXT = {
  en: {
    subject: 'Your LessonCraftStudio account is ready',
    preview: 'Choose a password to sign in',
    title: 'Your account is ready',
    greeting: 'Hello,',
    body1: 'Thank you for subscribing to LessonCraftStudio. We have created an account for you with this email address. Choose a password to sign in:',
    buttonText: 'Choose a password',
    body2: 'Or copy and paste this link into your browser:',
    noteTitle: 'Good to know',
    expiry: 'This link works for 24 hours. If it has expired, go to the sign-in page and click “Forgot password?” to get a new one.',
    notYou: 'Didn\u2019t subscribe to LessonCraftStudio? Reply to this email and we\u2019ll look into it.',
  },
  de: {
    subject: 'Ihr LessonCraftStudio-Konto ist eingerichtet',
    preview: 'Wählen Sie ein Passwort, um sich anzumelden',
    title: 'Ihr Konto ist eingerichtet',
    greeting: 'Hallo,',
    body1: 'Vielen Dank für Ihr Abonnement bei LessonCraftStudio. Wir haben für Sie ein Konto mit dieser E-Mail-Adresse angelegt. Wählen Sie ein Passwort, um sich anzumelden:',
    buttonText: 'Passwort wählen',
    body2: 'Oder kopieren Sie diesen Link in Ihren Browser:',
    noteTitle: 'Gut zu wissen',
    expiry: 'Dieser Link ist 24 Stunden gültig. Ist er abgelaufen, klicken Sie auf der Anmeldeseite auf „Passwort vergessen?“, um einen neuen zu erhalten.',
    notYou: 'Sie haben LessonCraftStudio nicht abonniert? Antworten Sie auf diese E-Mail, und wir kümmern uns darum.',
  },
  fr: {
    subject: 'Votre compte LessonCraftStudio est prêt',
    preview: 'Choisissez un mot de passe pour vous connecter',
    title: 'Votre compte est prêt',
    greeting: 'Bonjour,',
    body1: 'Merci pour votre abonnement à LessonCraftStudio. Nous avons créé un compte pour vous avec cette adresse e-mail. Choisissez un mot de passe pour vous connecter :',
    buttonText: 'Choisir un mot de passe',
    body2: 'Ou copiez ce lien dans votre navigateur :',
    noteTitle: 'Bon à savoir',
    expiry: 'Ce lien est valable 24 heures. S’il a expiré, cliquez sur « Mot de passe oublié ? » sur la page de connexion pour en recevoir un nouveau.',
    notYou: 'Vous ne vous êtes pas abonné(e) à LessonCraftStudio ? Répondez à cet e-mail et nous examinerons la situation.',
  },
  es: {
    subject: 'Tu cuenta de LessonCraftStudio está lista',
    preview: 'Elige una contraseña para iniciar sesión',
    title: 'Tu cuenta está lista',
    greeting: 'Hola:',
    body1: 'Gracias por suscribirte a LessonCraftStudio. Creamos una cuenta para ti con este correo electrónico. Elige una contraseña para iniciar sesión:',
    buttonText: 'Elegir contraseña',
    body2: 'O copia y pega este enlace en tu navegador:',
    noteTitle: 'Ten en cuenta',
    expiry: 'Este enlace es válido durante 24 horas. Si ya venció, ve a la página de inicio de sesión y haz clic en «¿No recuerdas tu contraseña?» para recibir uno nuevo.',
    notYou: '¿No te suscribiste a LessonCraftStudio? Responde a este correo y lo revisaremos.',
  },
  sv: {
    subject: 'Ditt LessonCraftStudio-konto är klart',
    preview: 'Välj ett lösenord för att logga in',
    title: 'Ditt konto är klart',
    greeting: 'Hej!',
    body1: 'Tack för att du prenumererar på LessonCraftStudio. Vi har skapat ett konto åt dig med den här e-postadressen. Välj ett lösenord för att logga in:',
    buttonText: 'Välj lösenord',
    body2: 'Eller kopiera länken och klistra in den i webbläsaren:',
    noteTitle: 'Bra att veta',
    expiry: 'Länken gäller i 24 timmar. Om den har gått ut klickar du på ”Glömt lösenordet?” på inloggningssidan för att få en ny.',
    notYou: 'Har du inte prenumererat på LessonCraftStudio? Svara på det här mejlet så tittar vi på det.',
  },
  it: {
    subject: 'Il tuo account LessonCraftStudio è pronto',
    preview: 'Scegli una password per accedere',
    title: 'Il tuo account è pronto',
    greeting: 'Ciao,',
    body1: 'Grazie per il tuo abbonamento a LessonCraftStudio. Abbiamo creato un account per te con questo indirizzo email. Scegli una password per accedere:',
    buttonText: 'Scegli una password',
    body2: 'Oppure copia e incolla questo link nel browser:',
    noteTitle: 'Da sapere',
    expiry: 'Questo link è valido per 24 ore. Se è scaduto, vai alla pagina di accesso e fai clic su «Hai dimenticato la password?» per riceverne uno nuovo.',
    notYou: 'Non ti sei abbonato/a a LessonCraftStudio? Rispondi a questa email e verificheremo.',
  },
  pt: {
    subject: 'Sua conta LessonCraftStudio está pronta',
    preview: 'Escolha uma senha para entrar',
    title: 'Sua conta está pronta',
    greeting: 'Olá,',
    body1: 'Obrigado por assinar o LessonCraftStudio. Criamos uma conta para você com este e-mail. Escolha uma senha para entrar:',
    buttonText: 'Escolher senha',
    body2: 'Ou copie e cole este link no seu navegador:',
    noteTitle: 'Bom saber',
    expiry: 'Este link vale por 24 horas. Se ele tiver expirado, acesse a página de login e clique em “Esqueceu sua senha?” para receber um novo.',
    notYou: 'Você não assinou o LessonCraftStudio? Responda a este e-mail e vamos verificar.',
  },
  nl: {
    subject: 'Je LessonCraftStudio-account is klaar',
    preview: 'Kies een wachtwoord om in te loggen',
    title: 'Je account is klaar',
    greeting: 'Hallo,',
    body1: 'Bedankt voor je abonnement op LessonCraftStudio. We hebben een account voor je aangemaakt met dit e-mailadres. Kies een wachtwoord om in te loggen:',
    buttonText: 'Kies een wachtwoord',
    body2: 'Of kopieer deze link en plak hem in je browser:',
    noteTitle: 'Goed om te weten',
    expiry: 'Deze link is 24 uur geldig. Is hij verlopen? Klik dan op de inlogpagina op ‘Wachtwoord vergeten?’ om een nieuwe te krijgen.',
    notYou: 'Heb je je niet geabonneerd op LessonCraftStudio? Beantwoord deze e-mail, dan zoeken we het uit.',
  },
  da: {
    subject: 'Din LessonCraftStudio-konto er klar',
    preview: 'Vælg en adgangskode for at logge ind',
    title: 'Din konto er klar',
    greeting: 'Hej',
    body1: 'Tak, fordi du abonnerer på LessonCraftStudio. Vi har oprettet en konto til dig med denne e-mailadresse. Vælg en adgangskode for at logge ind:',
    buttonText: 'Vælg adgangskode',
    body2: 'Eller kopiér linket, og indsæt det i din browser:',
    noteTitle: 'Godt at vide',
    expiry: 'Linket gælder i 24 timer. Hvis det er udløbet, skal du klikke på »Glemt adgangskoden?« på loginsiden for at få et nyt.',
    notYou: 'Har du ikke abonneret på LessonCraftStudio? Svar på denne e-mail, så ser vi på det.',
  },
  no: {
    subject: 'LessonCraftStudio-kontoen din er klar',
    preview: 'Velg et passord for å logge inn',
    title: 'Kontoen din er klar',
    greeting: 'Hei!',
    body1: 'Takk for at du abonnerer på LessonCraftStudio. Vi har opprettet en konto til deg med denne e-postadressen. Velg et passord for å logge inn:',
    buttonText: 'Velg passord',
    body2: 'Eller kopier lenken og lim den inn i nettleseren:',
    noteTitle: 'Greit å vite',
    expiry: 'Lenken gjelder i 24 timer. Hvis den har gått ut, klikker du på «Glemt passordet?» på innloggingssiden for å få en ny.',
    notYou: 'Har du ikke abonnert på LessonCraftStudio? Svar på denne e-posten, så ser vi på det.',
  },
  fi: {
    subject: 'LessonCraftStudio-tilisi on valmis',
    preview: 'Valitse salasana kirjautuaksesi',
    title: 'Tilisi on valmis',
    greeting: 'Hei,',
    body1: 'Kiitos, että tilasit LessonCraftStudion. Loimme sinulle tilin tällä sähköpostiosoitteella. Valitse salasana, niin voit kirjautua sisään:',
    buttonText: 'Valitse salasana',
    body2: 'Tai kopioi tämä linkki selaimeesi:',
    noteTitle: 'Hyvä tietää',
    expiry: 'Linkki on voimassa 24 tuntia. Jos se on vanhentunut, napsauta kirjautumissivulla ”Unohtuiko salasana?”, niin saat uuden.',
    notYou: 'Etkö tilannut LessonCraftStudiota? Vastaa tähän viestiin, niin selvitämme asian.',
  },
} as const;

export type AccountSetupLanguage = keyof typeof ACCOUNT_SETUP_TEXT;

export function accountSetupText(language: string) {
  return ACCOUNT_SETUP_TEXT[(language as AccountSetupLanguage)] || ACCOUNT_SETUP_TEXT.en;
}

export const AccountSetupEmail = ({ setupUrl, language = 'en' }: { setupUrl: string; language?: string }) => {
  const t = accountSetupText(language);
  return (
    <BaseLayout preview={t.preview} language={language}>
      <Heading style={heading}>{t.title}</Heading>
      <Text style={paragraph}>{t.greeting}</Text>
      <Text style={paragraph}>{t.body1}</Text>
      <Section style={buttonContainer}>
        <Button style={button} href={setupUrl}>
          {t.buttonText}
        </Button>
      </Section>
      <Text style={paragraph}>{t.body2}</Text>
      <Text style={link}>{setupUrl}</Text>
      <Section style={noteBox}>
        <Text style={noteTitle}>{t.noteTitle}</Text>
        <Text style={noteText}>{t.expiry}</Text>
      </Section>
      <Hr style={hr} />
      <Text style={footerNote}>{t.notYou}</Text>
    </BaseLayout>
  );
};

export default AccountSetupEmail;

const heading = { fontSize: '32px', lineHeight: '1.3', fontWeight: '700', color: '#1a1a1a', margin: '0 0 20px' };
const paragraph = { fontSize: '16px', lineHeight: '26px', color: '#484848', margin: '16px 0' };
const buttonContainer = { padding: '27px 0', textAlign: 'center' as const };
const button = {
  backgroundColor: '#146B5E',
  borderRadius: '5px',
  color: '#fff',
  fontSize: '16px',
  fontWeight: 'bold' as const,
  textDecoration: 'none',
  textAlign: 'center' as const,
  display: 'inline-block',
  padding: '12px 24px',
};
const link = { color: '#146B5E', fontSize: '14px', wordBreak: 'break-all' as const, margin: '16px 0' };
const noteBox = { backgroundColor: '#FBF3E4', border: '1px solid #E8D9BC', borderRadius: '5px', padding: '15px', margin: '20px 0' };
const noteTitle = { fontSize: '16px', fontWeight: 'bold' as const, color: '#1a1a1a', margin: '0 0 8px' };
const noteText = { fontSize: '14px', color: '#484848', margin: '0' };
const hr = { borderColor: '#e6ebf1', margin: '30px 0' };
const footerNote = { color: '#8898aa', fontSize: '14px', lineHeight: '24px', margin: '8px 0' };
