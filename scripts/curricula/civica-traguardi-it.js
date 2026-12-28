/**
 * The Italian registry, two texts read beside the subjects (it-c1, 2026-12-28). Used by build-it.js.
 *
 * 1. EDUCAZIONE CIVICA: Linee guida per l'insegnamento dell'educazione civica, D.M. 7 September 2024, n. 183 (law 92/2019), in
 *    force since the school year 2024/25 for every class and untouched by the Indicazioni of 2025 (art. 2, comma 4, of D.M.
 *    221/2025). Three nuclei; 12 traguardi for the first cycle, each with its obiettivi for the scuola primaria (left column) and
 *    for the scuola secondaria (right column, not read). The text places nothing in a single class: years 1-5. One printed
 *    paragraph often holds several sentences: one node per sentence, so that a lesson can be judged against one thing. Road
 *    safety, health, environment, money, the Costituzione, bullying and the use of devices stand here.
 *    For the scuola dell'infanzia the text states ten competences "al termine del percorso triennale": grade K, subject preschool.
 *
 * 2. WHAT THE REGISTRY OF 2012 LEFT OUT (D.M. 254/2012, still the text of classes 2 and 3 in 2026/27): the traguardi "al
 *    termine della scuola primaria" of arte e immagine, tecnologia, musica and educazione fisica with the objectives of the last
 *    two (class 5: the text has none for class 3), and those traguardi of italiano, storia, geografia, matematica and scienze
 *    whose matter no objective for class 3 states although classes 2-3 work on it (problems and reasoning, the scientific way
 *    of working, parts of speech, names of landforms …). Traguardi that an objective for class 3 already states are left out.
 *    Years 1-5 for a traguardo, 4-5 for an objective of class 5, as in the older part of the registry. These are frameworks of
 *    their own, so that every older entry stays as it was.
 *
 * A line is given by its first and last words; the wording between them is the document's own.
 */
'use strict';
const path = require('path');
const { REPO, sha256, fetchRaw, pdfText, flat, inPdf } = require('./lib.js');
const { py, ACCESSED } = require('./indicazioni-2025-it.js');
const REG = 'it';
const DIR = path.join(REPO, 'out', 'curricula', REG);

const LG = 'https://www.mim.gov.it/documents/20182/0/Linee+guida+Educazione+civica.pdf';
const DM183 = 'https://usrlazio.it/wp-content/uploads/2024/09/m_pi.AOOGABMI.Registro-DecretiR.0000183.07-09-2024.pdf';
const CIV = 'linee-guida-2024-educazione-civica';
const NUCLEI = [['C', 'Costituzione', 'COSTITUZIONE', [1, 2, 3, 4]], ['S', 'Sviluppo economico e sostenibilità', 'SVILUPPO ECONOMICO E SOSTENIBILITÀ', [5, 6, 7, 8, 9]], ['D', 'Cittadinanza digitale', 'CITTADINANZA DIGITALE', [10, 11, 12]]];
// traguardo → the page of its table and its objectives for the scuola primaria [first words, last words]
const GOALS = {
  1: [['Conoscere i principi fondamentali della', 'nelle relazioni con gli altri.', 10], ['Individuare i diritti e i doveri che', 'anche dei più piccoli.', 10], ['Condividere regole comunemente', 'accettate.', 10], ['Sviluppare la consapevolezza dell’appartenenza', 'nazionale ed europea.', 10], ['Rispettare ogni persona, secondo il', 'articolo 3 della Costituzione.', 10], ['Riconoscere, evitare e contrastare forme di violenza e bullismo', 'comunità scolastica.', 10], ['Curare gli ambienti, rispettare i beni', 'responsabilità delle classi.', 10], ['Aiutare, singolarmente e in gruppo, coloro', 'l’inclusione di tutti.', 11]],
  2: [['Conoscere l’ubicazione della sede comunale', 'loro funzioni essenziali.', 11], ['Conoscere gli Organi principali dello Stato', 'e le funzioni essenziali.', 11], ['Conoscere la storia della comunità locale', 'bandiere e dagli inni.', 11], ['Conoscere il valore e il significato dell’appartenenza', 'comunità nazionale.', 11], ['Conoscere il significato di Patria', 'Patria.', 11], ['Conoscere l’Unione Europea e l’ONU', 'ONU.', 11], ['Conoscere il contenuto generale delle', 'persona e dell’infanzia.', 11], ['Individuare alcuni dei diritti previsti', 'propria esperienza concreta.', 11]],
  3: [['Conoscere ed applicare le regole vigenti in', 'definizione o revisione.', 12], ['Conoscere il principio di uguaglianza nella', 'trasformano in discriminazioni.', 12], ['Conoscere i principali fattori di rischio', 'prevenzione dei rischi.', 12], ['Conoscere e applicare le principali norme di circolazione stradale', 'circolazione stradale.', 12]],
  4: [['Conoscere e attuare le principali regole per la', 'motorio, comportamentale.', 12], ['Conoscere i rischi e gli effetti dannosi delle droghe', 'droghe.', 12]],
  5: [['Conoscere le condizioni della crescita', 'crescita economica.', 13], ['Comprenderne l’importanza per il', 'lotta alla povertà.', 13], ['Individuare, con riferimento alla propria', 'nella vita privata.', 13], ['Riconoscere il valore del lavoro', 'lavoro.', 13], ['Conoscere, attraverso semplici ricerche', 'Italia ed in Europa.', 13], ['Riconoscere, a partire dagli ecosistemi del', 'azioni dell’uomo;', 13], ['mettere in atto comportamenti alla propria portata', 'sul decoro urbano.', 13], ['Individuare nel proprio territorio le strutture', 'i principali servizi.', 13], ['Analizzare, attraverso l’esplorazione', 'dei luoghi pubblici.', 13]],
  6: [['Conoscere ed attuare i comportamenti adeguati', 'Protezione civile.', 14], ['Individuare alcune trasformazioni ambientali', 'cambiamento climatico.', 14]],
  7: [['Identificare nel proprio ambiente di vita gli', 'e la valorizzazione.', 14], ['Riconoscere, con riferimento all’esperienza', 'alla propria portata.', 14]],
  8: [['Conoscere e spiegare il valore, la funzione', 'nella vita quotidiana.', 15], ['Gestire e amministrare piccole', 'di accantonamento.', 15], ['Individuare e applicare nell’esperienza', 'ricavo, risparmio.', 15], ['Riconoscere l’importanza e la funzione del denaro.', 'denaro.', 15]],
  9: [['Conoscere le varie forme di criminalità', 'garantire la convivenza.', 15], ['Conoscere la storia dei vari fenomeni mafiosi', 'misure di contrasto.', 15], ['Conoscere il valore della legalità', 'legalità.', 15]],
  10: [['Ricercare in rete semplici informazioni', 'dati veri e falsi.', 15], ['Utilizzare le tecnologie per elaborare semplici', 'prodotti digitali.', 15], ['Riconoscere semplici fonti di informazioni', 'digitali.', 15]],
  11: [['Interagire con strumenti di comunicazione', 'tablet e computer.', 16], ['Conoscere e applicare semplici regole per', 'tablet e computer.', 16], ['Conoscere e applicare le principali regole di partecipazione', 'piattaforme didattiche.', 16]],
  12: [['Conoscere il significato di identità e di', 'di uso quotidiano.', 16], ['Conoscere i rischi connessi con l’utilizzo', 'di sicurezza personale.', 16], ['Conoscere semplici modalità per evitare rischi', 'tecnologie digitali.', 16], ['Riconoscere, evitare e contrastare le varie forme di bullismo e cyberbullismo', 'cyberbullismo.', 16]],
};
const INFANZIA = 10;

const URL12 = 'https://www.mim.gov.it/documents/20182/51310/DM+254_2012.pdf';
const T12 = [
  { L: 'ITA', key: 'italiano', subject: 'ela', name: 'Italiano', from: 'L’allievo partecipa a scambi comunicativi', lines: [['Utilizza abilità funzionali allo studio', 'terminologia specifica.', 'Lettura'], ['Legge testi di vario genere facenti parte', 'giudizi personali.', 'Lettura'], ['rielabora testi parafrasandoli', 'trasformandoli.', 'Scrittura'], ['È consapevole che nella comunicazione', '(plurilinguismo).', 'Riflessione sulla lingua'], ['Padroneggia e applica in situazioni diverse', 'principali connettivi.', 'Riflessione sulla lingua']] },
  { L: 'STO', key: 'storia', subject: 'social', name: 'Storia', until3: '2026/27', from: 'L’alunno riconosce elementi significativi del passato', lines: [['Riconosce e esplora in modo via via', 'artistico e culturale.', 'Il passato nel territorio'], ['Comprende avvenimenti, fatti e fenomeni', 'con la contemporaneità.', 'Società e civiltà']] },
  { L: 'GEO', key: 'geografia', subject: 'social', name: 'Geografia', from: 'L’alunno si orienta nello spazio circostante', lines: [['L’alunno si orienta nello spazio circostante', 'punti cardinali.', 'Orientamento'], ['Utilizza il linguaggio della geo-graficità', 'itinerari di viaggio.', 'Linguaggio della geo-graficità'], ['Riconosce e denomina i principali', 'oceani, ecc.)', 'Paesaggio'], ['Individua i caratteri che connotano i paesaggi', 'altri continenti.', 'Paesaggio']] },
  { L: 'MAT', key: 'matematica', subject: 'math', name: 'Matematica', from: 'L’alunno si muove con sicurezza nel calcolo', lines: [['Legge e comprende testi che coinvolgono aspetti logici', 'logici e matematici.', 'Problemi e ragionamento'], ['Riesce a risolvere facili problemi', 'sui risultati.', 'Problemi e ragionamento'], ['Descrive il procedimento seguito', 'dalla propria.', 'Problemi e ragionamento'], ['Costruisce ragionamenti formulando ipotesi', 'vista di altri.', 'Problemi e ragionamento'], ['Riconosce e utilizza rappresentazioni diverse', 'scale di riduzione, ...).', 'Numeri'], ['Sviluppa un atteggiamento positivo', 'operare nella realtà.', 'Problemi e ragionamento']] },
  { L: 'SCI', key: 'scienze', subject: 'science', name: 'Scienze', from: 'L’alunno sviluppa atteggiamenti di curiosità', lines: [['L’alunno sviluppa atteggiamenti di curiosità', 'vede succedere.', 'Osservare e sperimentare'], ['Esplora i fenomeni con un approccio scientifico', 'semplici esperimenti.', 'Osservare e sperimentare'], ['Individua nei fenomeni somiglianze', 'spazio/temporali.', 'Osservare e sperimentare'], ['Individua aspetti quantitativi', 'semplici modelli.', 'Osservare e sperimentare'], ['Riconosce le principali caratteristiche e i modi', 'animali e vegetali.', 'L’uomo, i viventi e l’ambiente'], ['Ha consapevolezza della struttura', 'cura della sua salute.', 'L’uomo, i viventi e l’ambiente'], ['Ha atteggiamenti di cura verso l’ambiente', 'sociale e naturale.', 'L’uomo, i viventi e l’ambiente'], ['Espone in forma chiara', 'linguaggio appropriato.', 'Osservare e sperimentare'], ['Trova da varie fonti', 'che lo interessano.', 'Osservare e sperimentare']] },
  { L: 'TEC', key: 'tecnologia', subject: 'science', name: 'Tecnologia', from: 'L’alunno riconosce e identifica nell’ambiente che lo circonda', lines: [['L’alunno riconosce e identifica', 'di tipo artificiale.'], ['È a conoscenza di alcuni processi', 'impatto ambientale.'], ['Conosce e utilizza semplici oggetti', 'spiegarne il funzionamento.'], ['Sa ricavare informazioni utili', 'tecnica e commerciale.'], ['Si orienta tra i diversi mezzi', 'diverse situazioni.'], ['Produce semplici modelli', 'strumenti multimediali.'], ['Inizia a riconoscere in modo critico', 'tecnologia attuale.']] },
  { L: 'ART', key: 'arte-e-immagine', subject: 'arts', name: 'Arte e immagine', from: 'L’alunno utilizza le conoscenze e le abilità relative al linguaggio visivo', lines: [['L’alunno utilizza le conoscenze', 'audiovisivi e multimediali).'], ['È in grado di osservare, esplorare', 'videoclip, ecc.)'], ['Individua i principali aspetti formali', 'dalla propria.'], ['Conosce i principali beni', 'loro salvaguardia.']] },
  { L: 'MUS', key: 'musica', subject: 'arts', name: 'Musica', from: 'L’alunno esplora, discrimina ed elabora eventi sonori', lines: [['L’alunno esplora, discrimina', 'loro fonte.'], ['Esplora diverse possibilità espressive', 'analogiche o codificate.'], ['Articola combinazioni timbriche', 'tecnologia informatica.'], ['Improvvisa liberamente', 'suoni e silenzi.'], ['Esegue, da solo e in gruppo', 'auto-costruiti.'], ['Riconosce gli elementi costitutivi', 'nella pratica.'], ['Ascolta, interpreta e descrive', 'diverso genere.']],
    five: [['Utilizzare voce, strumenti', 'e improvvisazione.'], ['Eseguire collettivamente', 'e l’interpretazione.'], ['Valutare aspetti funzionali', 'luoghi diversi.'], ['Riconoscere e classificare gli elementi', 'genere e provenienza.'], ['Rappresentare gli elementi basilari', 'non convenzionali.'], ['Riconoscere gli usi', 'televisione, computer).']] },
  { L: 'EDF', key: 'educazione-fisica', subject: 'pe', name: 'Educazione fisica', from: 'L’alunno acquisisce consapevolezza di sé attraverso la percezione', lines: [['L’alunno acquisisce consapevolezza', 'temporali contingenti.'], ['Utilizza il linguaggio corporeo', 'ritmico-musicali e coreutiche.'], ['Sperimenta una pluralità', 'pratica sportiva.'], ['Sperimenta, in forma semplificata', 'gestualità tecniche.'], ['Agisce rispettando i criteri', 'ed extrascolastico.'], ['Riconosce alcuni essenziali principi', 'inducono dipendenza.'], ['Comprende, all’interno delle varie', 'rispettarle.']],
    five: [['Coordinare e utilizzare diversi schemi', 'afferrare / lanciare, ecc).'], ['Riconoscere e valutare traiettorie', 'agli oggetti, agli altri.'], ['Utilizzare in forma originale', 'contenuti emozionali.'], ['Elaborare ed eseguire semplici sequenze', 'individuali e collettive.'], ['Conoscere e applicare correttamente modalità', 'proposte di giocosport.'], ['Saper utilizzare numerosi giochi', 'indicazioni e regole.'], ['Partecipare attivamente alle varie forme', 'collaborando con gli altri.'], ['Rispettare le regole nella competizione', 'senso di responsabilità.'], ['Assumere comportamenti adeguati', 'ambienti di vita.'], ['Riconoscere il rapporto tra alimentazione', 'sani stili di vita.'], ['Acquisire consapevolezza delle funzioni', 'relazione all’esercizio fisico.']] },
];
const KEYS = [CIV, CIV + '-infanzia'].concat(T12.map((s) => 'indicazioni-2012-' + s.key + (s.five ? '' : '-traguardi')));

/** one running text: page numbers, running heads and broken words put right */
const running = (t) => t.split('\n').map((l) => l.trim()).filter((l) => l && !/^=== p\.\d+$/.test(l) && !/^\d{1,3}$/.test(l) && l !== 'Ministero dell’istruzione e del merito').join('\n').replace(/([a-zàèéìòù])-\n(?=[a-zàèéìòù])/g, '$1').replace(/\s+/g, ' ');
const between = (t, from, to, start) => { const a = t.indexOf(from, start), e = a < 0 ? -1 : t.indexOf(to, a); return a < 0 || e < 0 || e - a > 900 ? null : { text: t.slice(a, e + to.length), at: a }; };

async function civicaTraguardi(problems) {
  const P = (m) => problems.push('civica-traguardi: ' + m);
  const nodes = [], frameworks = [], count = {};
  const put = (n, second) => { nodes.push(n); count[n.f] = (count[n.f] || 0) + 1; if (!inPdf(second, n.text)) P(n.id + ': "' + n.text.slice(0, 60) + '…" is not in a second reading of the PDF'); };
  // 1. educazione civica
  const buf = await fetchRaw(REG, 'linee-guida-ec-2024.pdf', LG);
  await fetchRaw(REG, 'dm-183-2024-decreto.pdf', DM183);
  if (!flat(pdfText(REG, 'dm-183-2024-decreto.pdf')).includes(flat('A decorrere dall’anno scolastico 2024/2025, sono adottate le Linee guida per l’insegnamento dell’educazione civica'))) P('the decree 183/2024 does not adopt the Linee guida from 2024/2025');
  const lg = running(py(path.join(DIR, 'linee-guida-ec-2024.pdf'), path.join(DIR, 'linee-guida-ec-2024.py.txt'))), lg2 = flat(pdfText(REG, 'linee-guida-ec-2024.pdf'));
  const first = lg.indexOf('Primo ciclo di istruzione Nucleo concettuale'), second = lg.indexOf('Secondo ciclo di istruzione COMPETENZE');
  if (first < 0 || second < first) P('the tables of the first cycle were not found');
  const table = lg.slice(first, second);
  for (const [n, name, head, traguardi] of NUCLEI) {
    if (!table.includes('Nucleo concettuale: ' + head)) P('no nucleus "' + head + '"');
    nodes.push({ id: 'CIV.' + n, f: CIV, kind: 'area', grade: '1-5', text: name });
    for (const t of traguardi) {
      const h = new RegExp('Traguardo per lo sviluppo delle competenze n\\.? ' + t + ' ').exec(table), next = new RegExp('Traguardo per lo sviluppo delle competenze n\\.? ' + (t + 1) + ' ').exec(table);
      if (!h) { P('no traguardo ' + t); continue; }
      const part = table.slice(h.index + h[0].length, next ? next.index : table.length);
      const parent = 'CIV.' + t;
      nodes.push({ id: parent, f: CIV, kind: 'traguardo', grade: '1-5', parent: 'CIV.' + n, text: part.slice(0, part.indexOf('Obiettivi di apprendimento')).replace(/ Nucleo concettuale.*$/, '').trim() });
      let last = 0;
      GOALS[t].forEach(([from, to, page], i) => {
        const hit = between(part, from, to, last);
        if (!hit) { P(parent + ': no objective from "' + from + '" to "' + to + '"'); return; }
        last = hit.at + 1;
        put({ id: parent + '.' + (i + 1), f: CIV, kind: 'standard', grade: '1-5', parent, domain: name, text: hit.text, page }, lg2);
      });
    }
  }
  const K = CIV + '-infanzia', a = lg.indexOf('- Ha un positivo rapporto con la propria corporeità'), e = lg.indexOf('L’educazione civica per il primo e per il secondo ciclo', a);
  const items = lg.slice(a + 2, e).trim().split(/ - (?=[A-ZÈ])/);
  if (a < 0 || items.length !== INFANZIA) P('the scuola dell’infanzia has ' + items.length + ' competences (' + INFANZIA + ' expected)');
  nodes.push({ id: 'CIVI', f: K, kind: 'area', grade: 'K', text: 'L’educazione civica per la scuola dell’infanzia' });
  items.forEach((t, i) => put({ id: 'CIVI.' + (i + 1), f: K, kind: 'standard', grade: 'K', parent: 'CIVI', text: t.trim(), page: 9 }, lg2));
  for (const [key, subject, tail] of [[CIV, 'social', 'scuola primaria'], [K, 'preschool', 'scuola dell’infanzia']]) frameworks.push({ key, short: 'Linee guida educazione civica 2024', subject, title: 'Linee guida per l’insegnamento dell’educazione civica (2024): ' + tail, publisher: 'Ministero dell’Istruzione e del Merito', year: '2024', officialDocument: LG, readFrom: LG, accessed: ACCESSED, sha256: sha256(buf),
    version: 'annex to D.M. 7 settembre 2024, n. 183; from the school year 2024/25, all classes, in force in 2026/27 beside both Indicazioni', inForce: key === CIV ? { 1: '2024/25', 2: '2024/25', 3: '2024/25' } : { K: '2024/25' },
    band: key === CIV ? 'objectives for the whole scuola primaria (years 1-5); the text places nothing in a single class' : 'competences at the end of the three years of the scuola dell’infanzia (grade K)',
    ids: key === CIV ? 'the numbers of the 12 traguardi are the text\'s own; the number of an objective is this registry\'s; `page` is the printed page' : 'this registry\'s own, in the order of the text; `page` is the printed page',
    citation: 'Linee guida per l’insegnamento dell’educazione civica. D.M. 183/2024. Ministero dell’Istruzione e del Merito.', checkedAgainstPdf: count[key] + ' lines read; each found again in a second reading of the PDF' });
  // 2. the traguardi of 2012
  const buf12 = await fetchRaw(REG, 'indicazioni-2012.pdf', URL12);
  const t12 = running(require('fs').readFileSync(path.join(DIR, 'indicazioni-2012.txt'), 'utf8').replace(/\r\n/g, '\n')).replace(/ - | – /g, ' – '), t12b = flat(pdfText(REG, 'indicazioni-2012.pdf').replace(/\n\s*\d{1,3}\s*\n/g, '\n'));
  for (const s of T12) {
    const f = 'indicazioni-2012-' + s.key + (s.five ? '' : '-traguardi'), id = s.L + '.T';
    const start = t12.indexOf(s.from);
    if (start < 0) { P(id + ': "' + s.from + '" was not found'); continue; }
    nodes.push({ id, f, kind: 'area', grade: '1-5', text: s.name + ' — traguardi per lo sviluppo delle competenze al termine della scuola primaria' });
    let last = start;
    s.lines.forEach(([from, to, domain], i) => { const hit = between(t12, from, to, last); if (!hit) { P(id + ': no line from "' + from + '" to "' + to + '"'); return; } last = hit.at + 1; put({ id: id + (i + 1), f, kind: 'standard', grade: '1-5', parent: id, ...(domain ? { domain } : {}), text: hit.text }, t12b); });
    if (s.five) {
      nodes.push({ id: s.L + '.5', f, kind: 'area', grade: '4-5', text: s.name + ' — obiettivi di apprendimento al termine della classe quinta della scuola primaria' });
      s.five.forEach(([from, to], i) => { const hit = between(t12, from, to, last); if (!hit) { P(s.L + '.5: no line from "' + from + '" to "' + to + '"'); return; } last = hit.at + 1; put({ id: s.L + '.5.' + (i + 1), f, kind: 'standard', grade: '4-5', parent: s.L + '.5', text: hit.text }, t12b); });
    }
    frameworks.push({ key: f, short: 'Indicazioni nazionali 2012', subject: s.subject, title: 'Indicazioni nazionali per il curricolo della scuola dell’infanzia e del primo ciclo d’istruzione (2012): ' + s.name + (s.five ? '' : ', traguardi'), publisher: 'Ministero dell’Istruzione, dell’Università e della Ricerca', year: '2012', officialDocument: URL12, readFrom: URL12, accessed: ACCESSED, sha256: sha256(buf12),
      version: 'D.M. 16 novembre 2012, n. 254; replaced class by class by D.M. 221/2025', inForceUntil: { 1: '2025/26', 2: '2026/27', 3: s.until3 || '2027/28' }, band: 'traguardi for the end of the scuola primaria (years 1-5)' + (s.five ? '; objectives for the end of class 5 (years 4-5): the text has none for class 3' : '; only those whose matter no objective for class 3 states' + (['arts', 'science'].includes(s.subject) && s.key !== 'scienze' ? ' (here all of them)' : '')),
      ids: 'this registry\'s own (the Indicazioni number nothing): discipline, T (traguardo) or 5 (the class), place', citation: 'Indicazioni nazionali per il curricolo della scuola dell’infanzia e del primo ciclo d’istruzione. D.M. 254/2012. Ministero dell’Istruzione, dell’Università e della Ricerca.', checkedAgainstPdf: count[f] + ' lines read; each found again in a second reading of the PDF' });
  }
  return { frameworks, nodes };
}
module.exports = { civicaTraguardi, KEYS };
