// Plattform 2 — Wiederholung und Prüfungstraining (Kapitel 4–6)
// One app task per book Aufgabe (same task type and order, `ref` = book Aufgabe).
// All sentences, names and texts are original practice material. The book has no audio here.

const T = (title, html) => ({ t: 'info', title, html });
const RF = (ref, prompt, right) => ({ ref, t: 'mc', q: 'Richtig or falsch?', prompt, opts: ['richtig', 'falsch'], a: right ? 0 : 1 });

const MAIL_A = 'Betreff: Gartenfest\nHallo Jonas,\nich werde 30 und lade dich ein! Ich feiere am Freitag, den 14.6., ab 18 Uhr in unserem Garten. Deine Schwester kann auch kommen. Kannst du einen Salat mitbringen? Bei Regen feiern wir im Haus.\nLiebe Grüße\nAylin';
const MAIL_B = 'Betreff: Dienstag\nLiebe Frau Sommer,\nbitte kommen Sie am Dienstag um 14 Uhr in mein Büro. Wir planen bis 16 Uhr die neue Homepage. Danach lädt unser Chef, Herr Vogel, zum Kaffee ins Café „Lindner“ ein. Ich rufe Sie am Montag an.\nMit freundlichen Grüßen\nPaul Becker';

export const p02 = {
  n: 'P2',
  label: 'Plattform 2',
  title: 'Wiederholung und Prüfungstraining',
  goals: 'review of Kapitel 4–6 · time and appointments · food in D-A-CH · exam practice: Lesen Teil 1, Sprechen Teil 2, Schreiben Teil 1',
  tracks: [],
  words: [],
  grammar: [],

  lessons: [
    // ------------------------------------------------------------ L1 Wiederholungsspiel (KB 1)
    {
      id: 'p2-l1', title: 'Wiederholungsspiel', sub: 'Review game, Kapitel 4–6', book: 'KB S. 74–75',
      items: [
        T('The game', 'Two tracks, Team A and Team B. Each field has a dialogue or a small task. Do both tracks to reach <b>Ziel</b>.'),
        { ref: 'KB 1 A1', t: 'match', q: 'One word for each group', pairs: [['Milchprodukt', 'der Joghurt'], ['Obst', 'die Birne'], ['Gemüse', 'die Gurke']] },
        { ref: 'KB 1 A1', t: 'type', q: 'At the counter: order', prompt: 'Say: 200 grams of cheese, please.', a: ['[Ich möchte |Ich hätte gern |][bitte |][200 Gramm|200 g|zweihundert Gramm] Käse[, bitte|].'] },
        { ref: 'KB 1 A2', t: 'type', q: 'Answer the question', prompt: 'Wann haben Sie Geburtstag? (4 May)', a: ['Am vierten Mai.', 'Ich habe am vierten Mai Geburtstag.'] },
        { ref: 'KB 1 A3', t: 'cloze', q: 'Complete the dialogue', prompt: '○ Wer ist das? ● Das ist ___ Mutter. Und hier siehst du ___ Vater. (my)', a: ['meine, meinen', 'meine meinen'], ph: 'zwei Wörter, mit Komma …' },
        { ref: 'KB 1 A4', t: 'cloze', q: 'Forms of können', prompt: 'ich kann, du ___, er ___, ihr ___', a: ['kannst, kann, könnt', 'kannst kann könnt'], ph: 'drei Wörter, mit Komma …' },
        { ref: 'KB 1 A5', t: 'type', q: 'Word with article and plural', prompt: 'bread', a: ['das Brot, die Brote', 'das Brot die Brote'] },
        { ref: 'KB 1 A5', t: 'type', q: 'Word with article and plural', prompt: 'banana', a: ['die Banane, die Bananen', 'die Banane die Bananen'] },
        { ref: 'KB 1 A6', t: 'order', q: 'A sentence with einladen', prompt: 'I am inviting you to dinner.', a: 'Ich lade dich zum Essen ein.', words: ['Ich', 'lade', 'dich', 'zum Essen', 'ein.'] },
        { ref: 'KB 1 B1', t: 'match', q: 'Where do you buy it?', pairs: [['in der Metzgerei', 'die Wurst'], ['in der Bäckerei', 'das Brötchen'], ['auf dem Markt', 'die frischen Äpfel']] },
        { ref: 'KB 1 B2', t: 'type', q: 'Answer the question', prompt: 'Wann hat deine Freundin Geburtstag? (7 June)', a: ['Am siebten Juni.', 'Sie hat am siebten Juni Geburtstag.'] },
        { ref: 'KB 1 B3', t: 'cloze', q: 'Complete the dialogue', prompt: '○ Wer ist das? ● Das ist ___ Tochter. Und hier siehst du ___ Sohn. (my)', a: ['meine, meinen', 'meine meinen'], ph: 'zwei Wörter, mit Komma …' },
        { ref: 'KB 1 B4', t: 'cloze', q: 'Forms of wollen', prompt: 'ich will, du ___, er ___, ihr ___', a: ['willst, will, wollt', 'willst will wollt'], ph: 'drei Wörter, mit Komma …' },
        { ref: 'KB 1 B5', t: 'type', q: 'Word with article and plural', prompt: 'egg', a: ['das Ei, die Eier', 'das Ei die Eier'] },
        { ref: 'KB 1 B5', t: 'type', q: 'Word with article and plural', prompt: 'apple', a: ['der Apfel, die Äpfel', 'der Apfel die Äpfel'] },
        { ref: 'KB 1 B6', t: 'order', q: 'A sentence with anrufen', prompt: 'She calls the doctor in the morning.', a: 'Am Morgen ruft sie den Arzt an.', alt: ['sie ruft Am Morgen den Arzt an.', 'sie ruft den Arzt Am Morgen an.'], words: ['Am Morgen', 'ruft', 'sie', 'den Arzt', 'an.'] },
        { t: 'speak', q: 'Say it out loud', a: 'Entschuldigung, wir möchten bitte zahlen.' },
      ],
    },
    // ------------------------------------------------------------ L2 Zeit (KB 2–4)
    {
      id: 'p2-l2', title: 'Zeit', sub: 'Plans, invitations, times of day', book: 'KB S. 76',
      items: [
        { ref: 'KB 2', t: 'order', q: 'Report what your partner says', prompt: '"Ich gehe heute ins Café." (your partner)', a: 'Du gehst heute ins Café.', words: ['Du', 'gehst', 'heute', 'ins Café.'], extra: ['gehe'] },
        { ref: 'KB 2', t: 'type', q: 'Report what your partner says', prompt: '"Ich will am Abend tanzen." (your partner)', a: ['Du willst am Abend tanzen.'] },
        { ref: 'KB 2', t: 'type', q: 'Report what your partner says', prompt: '"Ich muss morgen meine Eltern anrufen." (your partner)', a: ['Du musst morgen deine Eltern anrufen.'] },
        { ref: 'KB 3', t: 'order', q: 'Ask for a date', prompt: 'Shall we go to the theatre on the first of March?', a: 'Gehen wir am ersten März ins Theater?', words: ['Gehen', 'wir', 'am ersten März', 'ins Theater?'] },
        { ref: 'KB 3', t: 'mc', q: 'You want to say yes', prompt: 'Machen wir am zehnten Mai eine Radtour?', opts: ['Ja, gern.', 'Nein, keine Lust.', 'Tut mir leid.'], a: 0 },
        { ref: 'KB 3', t: 'mc', q: 'You have no time', prompt: 'Ich gehe am Samstag ins Konzert. Kommst du mit?', opts: ['Nein, ich habe leider keine Zeit.', 'Ja, warum nicht?', 'Gute Idee!'], a: 0 },
        { ref: 'KB 4', t: 'dictation', q: 'Dictation: listen and write', say: 'Am Morgen muss ich früh aufstehen.', a: ['Am Morgen muss ich früh aufstehen.'] },
        { ref: 'KB 4', t: 'dictation', q: 'Dictation: listen and write', say: 'Mittags kann ich in der Mensa essen.', a: ['Mittags kann ich in der Mensa essen.'] },
        { ref: 'KB 4', t: 'dictation', q: 'Dictation: listen and write', say: 'Am Abend lade ich meine Freunde ein.', a: ['Am Abend lade ich meine Freunde ein.'] },
      ],
    },
    // ------------------------------------------------------------ L3 Viel oder wenig Zeit (KB 5)
    {
      id: 'p2-l3', title: 'Viel Zeit, wenig Zeit', sub: 'Talking about time', book: 'KB S. 77',
      items: [
        T('viel / wenig Zeit', '<b>Ich habe viel Zeit.</b> · <b>Ich habe wenig Zeit.</b><br><i>Ich brauche viel Zeit für …</i> · <i>Ich möchte mehr Zeit für … haben.</i><br><b>der Stau</b> = traffic jam · <b>die Schildkröte</b> = tortoise'),
        { ref: 'KB 5a', t: 'mc', q: 'viel Zeit or wenig Zeit?', prompt: 'Eine Frau liegt im Park und liest ein Buch.', opts: ['viel Zeit', 'wenig Zeit'], a: 0 },
        { ref: 'KB 5a', t: 'mc', q: 'viel Zeit or wenig Zeit?', prompt: 'Ein Mann telefoniert, hat ein Baby im Arm und muss ins Büro.', opts: ['viel Zeit', 'wenig Zeit'], a: 1 },
        { ref: 'KB 5a', t: 'mc', q: 'viel Zeit or wenig Zeit?', prompt: 'Zwei Leute spielen im Park Schach.', opts: ['viel Zeit', 'wenig Zeit'], a: 0 },
        { ref: 'KB 5a', t: 'mc', q: 'viel Zeit or wenig Zeit?', prompt: 'Ein Bote muss noch zwanzig Pakete bringen.', opts: ['viel Zeit', 'wenig Zeit'], a: 1 },
        { ref: 'KB 5b', t: 'order', q: 'Compare your results', prompt: 'I think this person has little time.', a: 'Ich glaube, die Person hat wenig Zeit.', words: ['Ich glaube,', 'die Person', 'hat', 'wenig Zeit.'] },
        { ref: 'KB 5c', t: 'type', q: 'Your time', prompt: 'Say: I need a lot of time for cooking. (für das Kochen)', a: ['Ich brauche viel Zeit [für das|fürs|zum] Kochen.'] },
        { ref: 'KB 5d', t: 'type', q: 'Your wish', prompt: 'Say: I would like to have more time for my friends.', a: ['Ich möchte [gern |]mehr Zeit für meine Freunde haben.', 'Ich hätte gern mehr Zeit für meine Freunde.'] },
      ],
    },
    // ------------------------------------------------------------ L4 Essen in D-A-CH (KB 6)
    {
      id: 'p2-l4', title: 'Essen in D-A-CH', sub: 'Typical dishes', book: 'KB S. 78–79',
      items: [
        { ref: 'KB 6a', t: 'match', q: 'What is it?', pairs: [['Käsespätzle', 'soft egg noodles with cheese'], ['Kaiserschmarrn', 'torn sweet pancake'], ['Rösti', 'fried grated potatoes'], ['Käsefondue', 'bread dipped in melted cheese'], ['Currywurst', 'sausage with curry ketchup']] },
        { ref: 'KB 6b', t: 'mc', q: 'Which food is in Käsespätzle?', opts: ['Eier, Mehl und Käse', 'Fisch und Reis', 'Obst und Joghurt'], a: 0 },
        { ref: 'KB 6c', t: 'mc', q: 'Which dish?', prompt: 'Tom, 30: „Mein Lieblingsessen kaufe ich mittags am Imbiss, meistens mit Pommes. Es ist billig und schmeckt in Berlin besonders gut.“', opts: ['Currywurst', 'Kaiserschmarrn', 'Käsefondue'], a: 0 },
        { ref: 'KB 6c', t: 'mc', q: 'Which dish?', prompt: 'Lea, 22: „Meine Oma macht das oft am Sonntag. Man braucht Mehl, Milch, Eier und Zucker. Dazu essen wir Kompott.“', opts: ['Kaiserschmarrn', 'Geschnetzeltes', 'Matjes'], a: 0 },
        { ref: 'KB 6c', t: 'mc', q: 'Which dish?', prompt: 'Urs, 41: „Das esse ich an meinem Geburtstag: Fleisch in Sahnesoße mit Champignons, und dazu Rösti.“', opts: ['Zürcher Geschnetzeltes', 'Wiener Schnitzel', 'Currywurst'], a: 0 },
        { ref: 'KB 6d', t: 'cloze', q: 'Report what a person says', prompt: 'Lea sagt, ihre Oma ___ oft Kaiserschmarrn. (machen)', a: ['macht'] },
        { ref: 'KB 6e', t: 'type', q: 'A dish from home (example)', prompt: 'Say: The dish is called Dal. I need lentils, onions and tomatoes.', a: ['Das [Gericht|Essen] heißt Dal. [Ich brauche|Man braucht] Linsen, Zwiebeln und Tomaten.'] },
      ],
    },
    // ------------------------------------------------------------ L5 Lesen Teil 1 (ÜB 1–2)
    {
      id: 'p2-l5', title: 'Prüfung: Lesen Teil 1', sub: 'Short messages, richtig or falsch', book: 'ÜB S. 82–83',
      items: [
        T('Tipp', 'Read the statements first, then the text. Mark the words that match each statement. The statements use other words than the text, and not every detail has a question.'),
        { ref: 'ÜB 1', t: 'mc', q: 'Example', prompt: 'Liebe Mia,\nwir treffen uns um 17:45 Uhr am Kino. Der Film beginnt um 18 Uhr.\nDein Leo\n\nDer Film fängt um sechs Uhr abends an.', opts: ['richtig', 'falsch'], a: 0 },
        RF('ÜB 2 · 1', `${MAIL_A}\n\nJonas' Schwester darf mitkommen.`, true),
        RF('ÜB 2 · 2', `${MAIL_A}\n\nBei Regen gibt es kein Fest.`, false),
        RF('ÜB 2 · 3', `${MAIL_B}\n\nDer Termin ist am Vormittag.`, false),
        RF('ÜB 2 · 4', `${MAIL_B}\n\nHerr Vogel lädt zum Kaffee ein.`, true),
        RF('ÜB 2 · 5', `${MAIL_B}\n\nFrau Sommer soll am Montag Herrn Becker anrufen.`, false),
      ],
    },
    // ------------------------------------------------------------ L6 Sprechen Teil 2 (ÜB 3–4)
    {
      id: 'p2-l6', title: 'Prüfung: Sprechen Teil 2', sub: 'Asking and answering with cards', book: 'ÜB S. 84–85',
      items: [
        T('So geht\'s', 'Take a card with a topic and a word. <b>Ask</b> a question with the word. <b>Answer</b> with more than just ja or nein: <i>Nein, nicht so gern. Ich trinke lieber Tee.</i>'),
        { ref: 'ÜB 3b', t: 'mc', q: 'Card: Essen und Trinken – „Tee“. Which question fits the card?', opts: ['Trinken Sie gern Tee?', 'Was machen Sie am Wochenende?', 'Essen Sie gern Fisch?'], a: 0 },
        { ref: 'ÜB 3c', t: 'match', q: 'Question and answer', pairs: [['Trinken Sie oft Tee?', 'Ja, jeden Morgen zwei Tassen.'], ['Wie schmeckt der Tee?', 'Mmh, sehr gut!'], ['Ist noch Tee da?', 'Ja, hier, bitte.'], ['Mögen Sie Kuchen?', 'Nein, ich mag Obst lieber.']] },
        { ref: 'ÜB 4', t: 'type', q: 'Card: Freizeit – „Sport“. Ask a question', prompt: 'Ask: Do you often do sport?', a: ['[Machen Sie|Machst du] [oft|häufig] Sport?', 'Treiben Sie oft Sport?'] },
        { ref: 'ÜB 4', t: 'type', q: 'Card: Freizeit – „Kino“. Ask a question', prompt: 'Ask: Do you like going to the cinema?', a: ['[Gehen Sie|Gehst du] gern ins Kino?'] },
        { ref: 'ÜB 4', t: 'type', q: 'Card: Freizeit – „Abend“. Ask a question', prompt: 'Ask: What do you do in the evening?', a: ['Was [machen Sie|machst du] [am Abend|abends]?'] },
        { ref: 'ÜB 4', t: 'speak', q: 'Card: „Freunde“. Answer out loud', a: 'Ja, ich treffe oft meine Freunde.' },
        { ref: 'ÜB 4', t: 'speak', q: 'Card: „Musik“. Ask out loud', a: 'Welche Musik hören Sie gern?' },
      ],
    },
    // ------------------------------------------------------------ L7 Schreiben Teil 1 (ÜB 5)
    {
      id: 'p2-l7', title: 'Prüfung: Schreiben Teil 1', sub: 'Filling in a form', book: 'ÜB S. 85',
      items: [
        T('Die Aufgabe', 'Your friend <b>Daniel Roth</b> wants to book a table at the restaurant Seeblick.<br><br><i>Daniel und seine zwei Freunde möchten am 12.07. dort essen. Das ist ein Freitag. Sie kommen um 20 Uhr und bleiben bis 23 Uhr. Daniel wohnt in 50667 Köln, Domstraße 8. Seine Telefonnummer ist 0172 / 55 40 318.</i>'),
        { ref: 'ÜB 5b (1)', t: 'type', q: 'Form: Datum', prompt: 'Datum:', a: ['12.07.', '12.07', '12.7.'] },
        { ref: 'ÜB 5b (2)', t: 'type', q: 'Form: Wochentag', prompt: 'Wochentag:', a: ['Freitag'] },
        { ref: 'ÜB 5b (3)', t: 'cloze', q: 'Form: Uhrzeit', prompt: 'von ___ bis ___ Uhr', a: ['20, 23', '20 23'], ph: 'zwei Zahlen, mit Komma …' },
        { ref: 'ÜB 5b (4)', t: 'mc', q: 'Form: Wie viele Personen?', prompt: 'Daniel and his two friends.', opts: ['2 Personen', '3–4 Personen', '5–6 Personen'], a: 1 },
        { ref: 'ÜB 5b (5)', t: 'type', q: 'Form: Telefon', prompt: 'Telefon:', a: ['0172 / 55 40 318', '0172/5540318', '01725540318', '0172 5540318'] },
      ],
    },
  ],
};
