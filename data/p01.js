// Plattform 1 — Wiederholung Kapitel 1–3 + Prüfungstraining (Start Deutsch A1)
// One app task per book Aufgabe (same task type and order, `ref` = book Aufgabe).
// All sentences, names and texts are original practice material.

const T = (title, html) => ({ t: 'info', title, html });

export const p01 = {
  n: 'P1',
  label: 'Plattform 1',
  title: 'Wiederholung und Prüfungstraining',
  goals: 'review of chapters 1–3 · letters and numbers · people and jobs · cities in D-A-CH · exam practice: Hören Teil 1, Sprechen Teil 1',
  tracks: ['kb/1-38.mp3', 'kb/1-39.mp3', 'kb/1-40.mp3',
           ...Array.from({ length: 8 }, (_, i) => `ub/1-${i + 36}.mp3`)],
  words: [],
  grammar: [],

  lessons: [
    // ------------------------------------------------------------ L1 Wiederholungsspiel (KB 1)
    {
      id: 'p1-l1', title: 'Wiederholungsspiel', sub: 'A board-game review of chapters 1–3', book: 'KB S. 38–39',
      items: [
        T('Review game', `Like the board game in the book: one question per square, all about chapters 1–3.<br>
          Wrong answers come back at the end of the round – just like going one square back.`),
        { ref: 'KB 1', t: 'type', q: 'Introduce someone', prompt: 'Introduce your colleague: her name is Ana Silva, she comes from Lisbon.', a: ['Das ist [Ana Silva|meine Kollegin Ana Silva|meine Kollegin, Ana Silva|Frau Silva][. Sie| und sie] kommt aus Lissabon.', 'Das ist meine Kollegin. Sie heißt Ana Silva[. Sie| und sie| und] kommt aus Lissabon.'] },
        { ref: 'KB 1', t: 'mc', q: 'Herr Braun is leaving the office. What do you say?', opts: ['Auf Wiedersehen!', 'Guten Tag!', 'Wie geht\'s?'], a: 0 },
        { ref: 'KB 1', t: 'cloze', q: 'Complete with lesen', prompt: 'Tom ___ gern. Mia und Jan ___ nicht gern. Und du? ___ du gern?', a: ['liest, lesen, Liest', 'liest lesen Liest'], ph: 'drei Formen, mit Komma …' },
        { ref: 'KB 1', t: 'cloze', q: 'Complete', prompt: 'Frau Yilmaz ist Busfahrerin. Sie ___ von Montag bis Freitag. Am Samstag ___ sie frei.', a: ['arbeitet, hat', 'arbeitet hat', 'fährt, hat', 'fährt hat'], ph: 'zwei Verben, mit Komma …' },
        { ref: 'KB 1', t: 'speak', q: 'Say it three times quickly', a: 'Am Mittwoch fährt Max mit Mia nach Mainz.' },
        { ref: 'KB 1', t: 'type', q: 'Plural', prompt: 'ein Tag, drei …', a: ['Tage', 'drei Tage'] },
        { ref: 'KB 1', t: 'type', q: 'Plural', prompt: 'ein Buch, zehn …', a: ['Bücher', 'zehn Bücher'] },
        { ref: 'KB 1', t: 'type', q: 'Answer with the arrows', prompt: '○ Entschuldigung, wo ist das Kino?\n● (←, dann ↑)', a: ['[Gehen|Fahren] Sie [hier |zuerst |erst |]links[ und dann|, dann|, und dann|, dann gehen Sie| und] geradeaus.'] },
        { ref: 'KB 1', t: 'cloze', q: 'Complete', prompt: 'Das ist der ___ von Leipzig. Jeden Tag fahren hier viele Züge.', a: ['Bahnhof'] },
        { ref: 'KB 1', t: 'cloze', q: 'Complete the months', prompt: 'Januar, ___, März', a: ['Februar'] },
        { ref: 'KB 1', t: 'cloze', q: 'Complete the months', prompt: 'September, ___, November', a: ['Oktober'] },
        { ref: 'KB 1', t: 'type', q: 'Say your e-mail address (example)', prompt: 'Write "ana punkt silva at web punkt de" as an address', a: ['ana.silva@web.de'] },
        { ref: 'KB 1', t: 'cloze', q: 'Complete the numbers', prompt: '43, 44, ___, 46', a: ['45'] },
        { ref: 'KB 1', t: 'mc', q: 'Which is a question?', opts: ['Gehen wir am Freitag ins Kino?', 'Wir gehen am Freitag ins Kino.'], a: 0 },
        { ref: 'KB 1', t: 'mc', q: 'How do you spell "Weber"?', opts: ['We – e – be – e – er', 'Vau – e – be – e – er', 'We – i – be – e – er'], a: 0 },
        { ref: 'KB 1', t: 'mc', q: 'Jonas likes cooking 😀, but not dancing 🙁. Which is right?', opts: ['Jonas kocht gern, aber er tanzt nicht gern.', 'Jonas tanzt gern, aber er kocht nicht gern.'], a: 0 },
        { ref: 'KB 1', t: 'cloze', q: 'Complete', prompt: 'Lea ___ super.', a: ['singt', 'tanzt', 'kocht', 'schwimmt', 'spielt', 'ist'], re: '^[a-zäöüß]+t$', tip: 'Any verb in the er/sie form fits, e.g. singt.' },
        { ref: 'KB 1', t: 'type', q: 'Ask your partner', prompt: 'Ask (du): Do you like travelling?', a: ['Reist du gern?'] },
        { ref: 'KB 1', t: 'mc', q: 'Long or short vowel?', say: 'Hafen', opts: ['long', 'short'], a: 0 },
        { ref: 'KB 1', t: 'mc', q: 'Long or short vowel?', say: 'kommen', opts: ['long', 'short'], a: 1 },
        { ref: 'KB 1', t: 'order', q: 'Days of the week: put them in order', prompt: 'Start with Montag.', a: 'Montag Dienstag Mittwoch Donnerstag', words: ['Mittwoch', 'Montag', 'Donnerstag', 'Dienstag'] },
        { ref: 'KB 1', t: 'match', q: 'Article', pairs: [['der', 'See'], ['das', 'Rathaus'], ['die', 'Stadt']] },
        { ref: 'KB 1', t: 'type', q: 'What is it?', prompt: '○ Was ist das? (cars)\n● Das sind …', a: ['Das sind Autos.', 'Autos'] },
        { ref: 'KB 1', t: 'type', q: 'Answer', prompt: '○ Ist das ein Museum? (No – a theatre.)', a: ['Nein, das ist kein Museum, das ist ein Theater.', 'Nein, das ist kein Museum. Das ist ein Theater.'] },
        { ref: 'KB 1', t: 'mc', q: 'Which three are jobs?', opts: ['Lehrer, Ärztin, Kellner', 'Lehrer, Kino, Kellner', 'Bahnhof, Ärztin, Koch'], a: 0 },
        { ref: 'KB 1', t: 'cloze', q: 'Personal pronoun', prompt: '___ sprichst Englisch.', a: ['Du'] },
        { ref: 'KB 1', t: 'cloze', q: 'Personal pronoun', prompt: '___ heiße Ana.', a: ['Ich'] },
        { ref: 'KB 1', t: 'mc', q: 'Which languages do people speak in Switzerland?', opts: ['Deutsch, Französisch, Italienisch, Rätoromanisch', 'only German', 'German and English'], a: 0 },
        { ref: 'KB 1', t: 'mc', q: 'Which language do people speak in Brazil?', opts: ['Portugiesisch', 'Spanisch', 'Italienisch'], a: 0 },
        { ref: 'KB 1', t: 'type', q: 'Transport with article', prompt: '🚲', a: ['das Fahrrad'] },
        { ref: 'KB 1', t: 'type', q: 'Transport with article', prompt: '✈️', a: ['das Flugzeug'] },
        { ref: 'KB 1', t: 'type', q: 'Make a suggestion', prompt: 'Thursday, swimming pool:\nGehen wir am …?', a: ['Gehen wir am Donnerstag ins Schwimmbad?', 'am Donnerstag ins Schwimmbad', 'Donnerstag ins Schwimmbad'] },
      ],
    },
    // ------------------------------------------------------------ L2 Buchstaben (KB 2–4)
    {
      id: 'p1-l2', title: 'Mit Buchstaben spielen', sub: 'Letters, vowels and numbers', book: 'KB S. 40',
      items: [
        { ref: 'KB 2', t: 'mc', q: 'Guess the letter: it is in "Kino", "Bild" and "Wind".', opts: ['i', 'n', 'o'], a: 0 },
        { ref: 'KB 2', t: 'mc', q: 'Guess the letter: it is in "Zug", "Mutter" and "Buch".', opts: ['u', 'g', 'z'], a: 0 },
        { ref: 'KB 3a', t: 'type', q: 'Which vowels are missing? Write the word', prompt: 'K … RCH …', a: ['Kirche'] },
        { ref: 'KB 3a', t: 'type', q: 'Which vowels are missing? Write the word', prompt: 'T … RM', a: ['Turm'] },
        { ref: 'KB 3a', t: 'type', q: 'Which vowels are missing? Write the word', prompt: 'S … MM … R', a: ['Sommer'] },
        { ref: 'KB 3a', t: 'type', q: 'Which vowels are missing? Write the word', prompt: 'F … HRR … D', a: ['Fahrrad'] },
        { ref: 'KB 3b', t: 'type', q: 'The vowels are wrong. Write the word correctly', prompt: 'der Zeg', a: ['der Zug'] },
        { ref: 'KB 3b', t: 'type', q: 'The vowels are wrong. Write the word correctly', prompt: 'das Kini', a: ['das Kino'] },
        { ref: 'KB 3b', t: 'type', q: 'The vowels are wrong. Write the word correctly', prompt: 'die Stodt', a: ['die Stadt'] },
        { ref: 'KB 3c', t: 'type', q: 'Solve the partner card', prompt: 'M … RKT · der Pirk', a: ['Markt, der Park', 'Markt der Park', 'der Markt, der Park'] },
        { ref: 'KB 4', t: 'dictation', q: 'Number dictation: write the number in digits', say: 'siebenundsechzig', a: ['67'], ph: 'Zahl …' },
        { ref: 'KB 4', t: 'dictation', q: 'Number dictation: write the number in digits', say: 'zweiundachtzig', a: ['82'], ph: 'Zahl …' },
        { ref: 'KB 4', t: 'dictation', q: 'Number dictation: write the number in digits', say: 'neunzehn', a: ['19'], ph: 'Zahl …' },
        { ref: 'KB 4', t: 'dictation', q: 'Number dictation: write the number in digits', say: 'vierundfünfzig', a: ['54'], ph: 'Zahl …' },
      ],
    },
    // ------------------------------------------------------------ L3 Personen-Memo (KB 5)
    {
      id: 'p1-l3', title: 'Personen-Memo', sub: 'Reading about people and jobs', book: 'KB S. 41',
      items: [
        T('Personen-Memo', `Read short texts about (invented) people and find the pairs with the <b>same job</b>.<br>
          Look for job words: <i>Schauspielerin, Sänger, Sportler, Köchin, Musiker …</i> and verbs: <i>spielt in Filmen, singt, trainiert, kocht</i>.`),
        { ref: 'KB 5a', t: 'match', q: 'Who has the same job? Match the pairs', pairs: [
          ['Lina Graf spielt im Theater in Wien und in vielen Filmen.', 'Paul Moser ist Film-Schauspieler und lebt in Zürich.'],
          ['Ömer Aydin trainiert jeden Tag. Er ist Fußballspieler in Dortmund.', 'Sara Brandt spielt Tennis und gewinnt viele Turniere.'],
          ['Mia Lenz singt in einer Band. Ihr erstes Album heißt „Blau".', 'Jonas Falk macht Musik und arbeitet als DJ in Berlin.'],
        ], speakLeft: false },
        { ref: 'KB 5a', t: 'mc', q: 'Read and answer', prompt: 'Tarek Haddad ist in Hamburg geboren. Seine Eltern kommen aus dem Libanon. Er kocht in einem Restaurant am Hafen und hat eine Kochshow im Fernsehen.\n\nWas ist Tarek von Beruf?', opts: ['Koch', 'Kellner', 'Taxifahrer'], a: 0 },
        { ref: 'KB 5a', t: 'mc', q: 'Read and answer', prompt: 'Tarek Haddad ist in Hamburg geboren. Seine Eltern kommen aus dem Libanon.\n\nWoher kommen seine Eltern?', opts: ['aus dem Libanon', 'aus Hamburg', 'aus Österreich'], a: 0 },
        { ref: 'KB 5b', t: 'mc', q: 'Which of these people is a famous composer from Austria?', opts: ['Wolfgang Amadeus Mozart', 'Albert Einstein', 'Roger Federer'], a: 0 },
        { ref: 'KB 5c', t: 'type', q: 'Write a short text (example)', prompt: 'Write: She is a singer. She lives in Vienna.', a: ['Sie ist Sängerin[. Sie| und sie| und] [lebt|wohnt] in Wien.'] },
      ],
    },
    // ------------------------------------------------------------ L4 Städte in D-A-CH (KB 6)
    {
      id: 'p1-l4', title: 'Städte in D-A-CH', sub: 'Cities in Germany, Austria and Switzerland', book: 'KB S. 42–43',
      items: [
        T('D-A-CH', `<b>D</b> = Deutschland (Hauptstadt: Berlin) · <b>A</b> = Österreich (Hauptstadt: Wien) · <b>CH</b> = die Schweiz (Bundesstadt: Bern)<br>
          Einwohner = inhabitants: <i>Graz hat ca. 300.000 Einwohner.</i>`),
        { ref: 'KB 6a', t: 'mc', q: 'Quiz: in which country is Salzburg?', opts: ['Österreich', 'Deutschland', 'die Schweiz'], a: 0 },
        { ref: 'KB 6a', t: 'mc', q: 'Quiz: in which country is Lugano?', opts: ['Österreich', 'Deutschland', 'die Schweiz'], a: 2 },
        { ref: 'KB 6a', t: 'mc', q: 'Quiz: in which country is Leipzig?', opts: ['Österreich', 'Deutschland', 'die Schweiz'], a: 1 },
        { ref: 'KB 6a', t: 'mc', q: 'Quiz: what is the capital of Switzerland?', opts: ['Bern', 'Zürich', 'Genf'], a: 0, tip: 'Bern is the "Bundesstadt" – Zürich is bigger, but not the capital.' },
        { ref: 'KB 6a', t: 'mc', q: 'Quiz: what is the capital of Austria?', opts: ['Wien', 'Graz', 'Linz'], a: 0 },
        { ref: 'KB 6b', t: 'cloze', q: 'Complete the city text', prompt: 'Konstanz liegt direkt am Bodensee. Eine Rundfahrt mit dem ___ dauert zwei Stunden. (Schiff · Turm · Kirche)', a: ['Schiff'] },
        { ref: 'KB 6b', t: 'cloze', q: 'Complete the city text', prompt: 'Das Ulmer Münster ist eine ___. Der Turm ist 161 Meter hoch. (Brücke · Kirche · See)', a: ['Kirche'] },
        { ref: 'KB 6b', t: 'cloze', q: 'Complete the city text', prompt: 'Der ___ in Berlin ist 368 Meter hoch. (Turm · See · Schiff)', a: ['Turm'] },
        { ref: 'KB 6b', t: 'cloze', q: 'Complete the city text', prompt: 'Das Museum hat jedes Jahr 500.000 ___. (Besucher · Brücke · Schiff)', a: ['Besucher'] },
        { ref: 'KB 6c', t: 'audio', src: 'kb/1-38.mp3', track: 'KB 1.38', q: 'Beatrice: she says "Grüezi" and likes the big lake and the ships. Where is she?', opts: ['Zürich', 'Graz', 'Leipzig'], a: 0 },
        { ref: 'KB 6c', t: 'audio', src: 'kb/1-39.mp3', track: 'KB 1.39', q: 'Laurin: he likes the old tower with the clock. Where is he?', opts: ['Genf', 'Graz', 'Köln'], a: 1 },
        { ref: 'KB 6c', t: 'audio', src: 'kb/1-40.mp3', track: 'KB 1.40', q: 'Pia: what does she like about her city?', opts: ['the concert hall and its acoustics', 'the cathedral', 'the lake'], a: 0, tip: 'The concert hall (Gewandhaus) with great acoustics → Leipzig.' },
        { ref: 'KB 6d', t: 'type', q: 'Present a city (example)', prompt: 'Write: Basel has about 170,000 inhabitants. The Rhine is there.', a: ['Basel hat [ca.|circa|etwa|ungefähr] [170.000|170000|170 000] Einwohner. [Da|Dort|Hier] ist der Rhein.', 'Basel hat [ca.|circa|etwa|ungefähr] [170.000|170000|170 000] Einwohner. Der Rhein ist [da|dort|hier].'] },
      ],
    },
    // ------------------------------------------------------------ L5 Prüfung Hören Teil 1 (ÜB 1–3)
    {
      id: 'p1-l5', title: 'Prüfung: Hören Teil 1', sub: 'Start Deutsch A1 – short everyday conversations', book: 'ÜB S. 42–44',
      items: [
        T('The A1 exam (Start Deutsch A1)', `Four parts: <b>Hören</b> (listening), <b>Lesen</b> (reading), <b>Schreiben</b> (writing), <b>Sprechen</b> (speaking, in a group).<br><br>
          <b>Hören, Teil 1:</b> six short conversations. For each one there is a question with three answers (a, b, c).<br>
          Tip: <b>read the question first</b>, then listen. You hear each text <b>twice</b>.`),
        { ref: 'ÜB 1', t: 'mc', q: 'How many parts does the listening test (Hören) have?', opts: ['3', '4', '6'], a: 0 },
        { ref: 'ÜB 1', t: 'mc', q: 'What do you do first?', opts: ['Read the task, then listen.', 'Listen, then read the task.', 'Write the answer sheet first.'], a: 0 },
        { ref: 'ÜB 1', t: 'mc', q: 'Where do you write your answers at the end?', opts: ['auf den Antwortbogen', 'ins Heft', 'an die Tafel'], a: 0 },
        { ref: 'ÜB 3', t: 'audio', src: 'ub/1-36.mp3', track: 'ÜB 1.36', q: 'Example: where is the woman going?', opts: ['to the town hall', 'to the station', 'to the hotel'], a: 0 },
        { ref: 'ÜB 3', t: 'audio', src: 'ub/1-37.mp3', track: 'ÜB 1.37', q: '1 · What does the woman do for a living?', opts: ['Lehrerin', 'Architektin', 'Journalistin'], a: 1 },
        { ref: 'ÜB 3', t: 'audio', src: 'ub/1-38.mp3', track: 'ÜB 1.38', q: '2 · What is the man looking for?', opts: ['the station', 'the school', 'the town hall'], a: 0 },
        { ref: 'ÜB 3', t: 'audio', src: 'ub/1-39.mp3', track: 'ÜB 1.39', q: '3 · Where are the friends going?', opts: ['to the cinema', 'to the museum', 'to a café'], a: 2 },
        { ref: 'ÜB 3', t: 'audio', src: 'ub/1-40.mp3', track: 'ÜB 1.40', q: '4 · What is the house number?', opts: ['207', '117', '107'], a: 2 },
        { ref: 'ÜB 3', t: 'audio', src: 'ub/1-41.mp3', track: 'ÜB 1.41', q: '5 · Where does the woman come from?', opts: ['Austria', 'Switzerland', 'Germany'], a: 1 },
        { ref: 'ÜB 3', t: 'audio', src: 'ub/1-42.mp3', track: 'ÜB 1.42', q: '6 · When are they going to the swimming pool?', opts: ['Monday', 'Tuesday', 'Wednesday'], a: 2 },
      ],
    },
    // ------------------------------------------------------------ L6 Prüfung Sprechen Teil 1 (ÜB 4–6)
    {
      id: 'p1-l6', title: 'Prüfung: Sprechen Teil 1', sub: 'Introducing yourself', book: 'ÜB S. 44–45',
      items: [
        T('Sprechen, Teil 1: sich vorstellen', `On the card: <b>Name? Alter? Land? Wohnort? Sprachen? Beruf? Hobby?</b><br>
          Mein Name ist … · Ich bin … Jahre alt. · Ich komme aus … · Ich wohne in … · Ich spreche … · Ich bin … von Beruf. / Ich arbeite als … · Mein Hobby ist … / Ich … gern.<br><br>
          At the end the examiner asks e.g. <i>Wie buchstabiert man Ihren Nachnamen?</i> or <i>Wie ist Ihre Telefonnummer?</i>`),
        { ref: 'ÜB 5a', t: 'match', q: 'Card word ↔ sentence', pairs: [['Alter', 'Ich bin 29 Jahre alt.'], ['Land', 'Ich komme aus Indien.'], ['Wohnort', 'Ich wohne jetzt in Pune.'], ['Sprachen', 'Ich spreche Marathi und Englisch.'], ['Beruf', 'Ich arbeite als Ingenieur.']], speakLeft: false },
        { ref: 'ÜB 5a', t: 'mc', q: 'Which phrase goes with "Hobby?"', opts: ['Ich lese gern.', 'Ich heiße Ana.', 'Ich wohne in Graz.'], a: 0 },
        { ref: 'ÜB 5b', t: 'speak', q: 'Say it about yourself (practise this one aloud)', a: 'Mein Name ist … Ich komme aus … Ich wohne in …' },
        { ref: 'ÜB 6a', t: 'audio', src: 'ub/1-43.mp3', track: 'ÜB 1.43', q: 'Example introduction: what is her job?', opts: ['doctor', 'teacher', 'engineer'], a: 0 },
        { ref: 'ÜB 6a', t: 'audio', src: 'ub/1-43.mp3', track: 'ÜB 1.43', type: 'type', q: 'How old is she? (digits)', a: ['33'], ph: 'Zahl …' },
        { ref: 'ÜB 6a', t: 'audio', src: 'ub/1-43.mp3', track: 'ÜB 1.43', q: 'Where does she live?', opts: ['in Bologna', 'in Rom', 'in Berlin'], a: 0 },
        { ref: 'ÜB 6a', t: 'audio', src: 'ub/1-43.mp3', track: 'ÜB 1.43', q: 'What are her hobbies?', opts: ['reading and jogging', 'cooking and travelling', 'swimming and dancing'], a: 0 },
        { ref: 'ÜB 6b', t: 'type', q: 'The examiner asks', prompt: 'Wie buchstabiert man Ihren Vornamen? (Your name is Tom.)', a: ['T-O-M', 'T O M', 'T, O, M', 'Te - O - Em', 'Te O Em'] },
        { ref: 'ÜB 6b', t: 'type', q: 'The examiner asks', prompt: 'Wie ist Ihre Postleitzahl? (Answer: 10115)', a: ['10115', 'Meine Postleitzahl ist 10115.'] },
        { ref: 'ÜB 6b', t: 'speak', q: 'Introduce yourself (example)', a: 'Ich heiße Ana. Ich bin dreißig Jahre alt und komme aus Brasilien.' },
      ],
    },
  ],
};
