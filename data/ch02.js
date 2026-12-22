// Kapitel 2 — Freunde, Kollegen und ich
// One app task per book Aufgabe (same task type and order, `ref` = book Aufgabe).
// All sentences, names and texts are original practice material.

const T = (title, html) => ({ t: 'info', title, html });

export const ch02 = {
  n: 2,
  title: 'Freunde, Kollegen und ich',
  goals: 'talk about hobbies · make plans · days of the week · jobs and working hours · numbers from 20 · fill in a form · learning articles',
  tracks: [...Array.from({ length: 7 }, (_, i) => `kb/1-${i + 14}.mp3`),
           ...Array.from({ length: 13 }, (_, i) => `ub/1-${i + 15}.mp3`)],

  words: [
    { id: 'c2w01', de: 'das Hobby', pl: 'die Hobbys', en: 'hobby' },
    { id: 'c2w02', de: 'fotografieren', en: 'to take photos' },
    { id: 'c2w03', de: 'singen', en: 'to sing' },
    { id: 'c2w04', de: 'kochen', en: 'to cook' },
    { id: 'c2w05', de: 'schwimmen', en: 'to swim' },
    { id: 'c2w06', de: 'reisen', en: 'to travel' },
    { id: 'c2w07', de: 'tanzen', en: 'to dance' },
    { id: 'c2w08', de: 'joggen', en: 'to jog' },
    { id: 'c2w09', de: 'Musik hören', en: 'to listen to music' },
    { id: 'c2w10', de: 'ins Kino gehen', en: 'to go to the cinema' },
    { id: 'c2w11', de: 'lesen (er liest)', en: 'to read' },
    { id: 'c2w12', de: 'spielen', en: 'to play' },
    { id: 'c2w13', de: 'gern', en: 'gladly (Ich koche gern = I like cooking)' },
    { id: 'c2w14', de: 'Es geht so.', en: 'So-so.' },
    { id: 'c2w15', de: 'der Freund', pl: 'die Freunde', en: 'friend (m)' },
    { id: 'c2w16', de: 'die Freundin', pl: 'die Freundinnen', en: 'friend (f)' },
    { id: 'c2w17', de: 'die Verabredung', pl: 'die Verabredungen', en: 'date, appointment (with friends)' },
    { id: 'c2w18', de: 'wann?', en: 'when?' },
    { id: 'c2w19', de: 'Das geht leider nicht.', en: 'Unfortunately that doesn\'t work.' },
    { id: 'c2w20', de: 'das Kino', pl: 'die Kinos', en: 'cinema' },
    { id: 'c2w21', de: 'das Café', pl: 'die Cafés', en: 'café' },
    { id: 'c2w22', de: 'das Schwimmbad', pl: 'die Schwimmbäder', en: 'swimming pool' },
    { id: 'c2w23', de: 'das Museum', pl: 'die Museen', en: 'museum' },
    { id: 'c2w24', de: 'das Theater', pl: 'die Theater', en: 'theatre' },
    { id: 'c2w25', de: 'das Stadion', pl: 'die Stadien', en: 'stadium' },
    { id: 'c2w26', de: 'Montag', en: 'Monday' },
    { id: 'c2w27', de: 'Dienstag', en: 'Tuesday' },
    { id: 'c2w28', de: 'Mittwoch', en: 'Wednesday' },
    { id: 'c2w29', de: 'Donnerstag', en: 'Thursday' },
    { id: 'c2w30', de: 'Freitag', en: 'Friday' },
    { id: 'c2w31', de: 'Samstag', en: 'Saturday' },
    { id: 'c2w32', de: 'Sonntag', en: 'Sunday' },
    { id: 'c2w33', de: 'das Wochenende', pl: 'die Wochenenden', en: 'weekend' },
    { id: 'c2w34', de: 'der Beruf', pl: 'die Berufe', en: 'job, profession' },
    { id: 'c2w35', de: 'arbeiten', en: 'to work' },
    { id: 'c2w36', de: 'frei haben', en: 'to be off work' },
    { id: 'c2w37', de: 'der Arzt / die Ärztin', pl: 'die Ärzte / die Ärztinnen', en: 'doctor' },
    { id: 'c2w38', de: 'der Kellner / die Kellnerin', en: 'waiter / waitress' },
    { id: 'c2w39', de: 'der Student / die Studentin', en: 'student' },
    { id: 'c2w40', de: 'der Taxifahrer / die Taxifahrerin', en: 'taxi driver' },
    { id: 'c2w41', de: 'der Lehrer / die Lehrerin', en: 'teacher' },
    { id: 'c2w42', de: 'der Ingenieur / die Ingenieurin', en: 'engineer' },
    { id: 'c2w43', de: 'der Informatiker / die Informatikerin', en: 'IT specialist' },
    { id: 'c2w44', de: 'der Koch / die Köchin', en: 'cook, chef' },
    { id: 'c2w45', de: 'das Krankenhaus', pl: 'die Krankenhäuser', en: 'hospital' },
    { id: 'c2w46', de: 'die Universität', pl: 'die Universitäten', en: 'university' },
    { id: 'c2w47', de: 'die Stunde', pl: 'die Stunden', en: 'hour' },
    { id: 'c2w48', de: 'die Woche', pl: 'die Wochen', en: 'week' },
    { id: 'c2w49', de: 'der Tag', pl: 'die Tage', en: 'day' },
    { id: 'c2w50', de: 'das Jahr', pl: 'die Jahre', en: 'year' },
    { id: 'c2w51', de: 'der Schlüssel', pl: 'die Schlüssel', en: 'key' },
    { id: 'c2w52', de: 'das Buch', pl: 'die Bücher', en: 'book' },
    { id: 'c2w53', de: 'das Auto', pl: 'die Autos', en: 'car' },
    { id: 'c2w54', de: 'die Rechnung', pl: 'die Rechnungen', en: 'bill, invoice' },
    { id: 'c2w55', de: 'der Vorname / der Familienname', en: 'first name / surname' },
    { id: 'c2w56', de: 'das Geburtsdatum', en: 'date of birth' },
    { id: 'c2w57', de: 'der Wohnort', pl: 'die Wohnorte', en: 'place of residence' },
    { id: 'c2w58', de: 'die Postleitzahl', pl: 'die Postleitzahlen', en: 'postcode' },
    { id: 'c2w59', de: 'das Formular', pl: 'die Formulare', en: 'form' },
    { id: 'c2w60', de: 'zwanzig, dreißig, hundert, tausend', en: '20, 30, 100, 1000' },
  ],

  grammar: [
    { title: 'Verbs: all persons (wir, ihr, sie)', html: `
      <table><tr><th></th><th>kochen</th><th>arbeiten</th><th>lesen</th><th>sprechen</th></tr>
      <tr><td>ich</td><td>koch<b>e</b></td><td>arbeit<b>e</b></td><td>les<b>e</b></td><td>sprech<b>e</b></td></tr>
      <tr><td>du</td><td>koch<b>st</b></td><td>arbeit<b>est</b></td><td><b>liest</b></td><td>spr<b>i</b>ch<b>st</b></td></tr>
      <tr><td>er/es/sie</td><td>koch<b>t</b></td><td>arbeit<b>et</b></td><td><b>liest</b></td><td>spr<b>i</b>ch<b>t</b></td></tr>
      <tr><td>wir</td><td>koch<b>en</b></td><td>arbeit<b>en</b></td><td>les<b>en</b></td><td>sprech<b>en</b></td></tr>
      <tr><td>ihr</td><td>koch<b>t</b></td><td>arbeit<b>et</b></td><td>les<b>t</b></td><td>sprech<b>t</b></td></tr>
      <tr><td>sie/Sie</td><td>koch<b>en</b></td><td>arbeit<b>en</b></td><td>les<b>en</b></td><td>sprech<b>en</b></td></tr></table>
      Stem ends in -t or -d (arbeit-, find-)? Add an extra <b>e</b>: du arbeit<b>e</b>st, er arbeit<b>e</b>t, ihr arbeit<b>e</b>t.<br>
      Stem ends in -s, -ß, -z (reis-, heiß-, tanz-)? du form is just <b>-t</b>: du reist, du tanzt.<br>
      Vowel change e → i / ie only for <b>du</b> and <b>er/sie/es</b>: lesen → du liest; sprechen → er spricht.` },
    { title: 'sein and haben', html: `
      <table><tr><th></th><th>sein</th><th>haben</th></tr>
      <tr><td>ich</td><td>bin</td><td>habe</td></tr><tr><td>du</td><td>bist</td><td>hast</td></tr>
      <tr><td>er/es/sie</td><td>ist</td><td>hat</td></tr><tr><td>wir</td><td>sind</td><td>haben</td></tr>
      <tr><td>ihr</td><td>seid</td><td>habt</td></tr><tr><td>sie/Sie</td><td>sind</td><td>haben</td></tr></table>` },
    { title: 'gern / nicht gern', html: `
      To say you like doing something, add <b>gern</b> after the verb: <i>Ich koche <b>gern</b>.</i> (I like cooking.)<br>
      <i>Ich koche <b>sehr gern</b>.</i> 😀😀 · <i>Ich koche <b>nicht so gern</b>.</i> 🙁 · <i>Es geht so.</i> 😐` },
    { title: 'Yes/no questions: verb in position 1', html: `
      <i><b>Gehen</b> wir ins Kino?</i> – Ja, gern. / Nein, das geht leider nicht.<br>
      <i><b>Spielst</b> du gern Tennis?</i> – Ja. / Nein.<br>
      The voice goes <b>up ↗</b> at the end of a yes/no question and <b>down ↘</b> at the end of a W-question (<i>Wann gehen wir? ↘</i>).` },
    { title: 'Days of the week: am Montag', html: `
      Montag · Dienstag · Mittwoch · Donnerstag · Freitag · Samstag · Sonntag – all are <b>der</b>.<br>
      "On Monday" = <b>am</b> Montag. "At the weekend" = <b>am</b> Wochenende.<br>
      Places: <i>ins Kino, ins Café, ins Museum, ins Theater, ins Schwimmbad, ins Restaurant, ins Stadion</i> (ins = in das).` },
    { title: 'Definite article and plural', html: `
      <table><tr><th>masculine</th><th>neuter</th><th>feminine</th><th>plural</th></tr>
      <tr><td><b>der</b> Stift</td><td><b>das</b> Buch</td><td><b>die</b> Tablette</td><td><b>die</b> Bücher</td></tr></table>
      Plural is always <b>die</b>. The plural endings must be learned with each noun:<br>
      <table><tr><td>– / ¨–</td><td>der Schlüssel → die Schlüssel</td></tr>
      <tr><td>-(e)n</td><td>die Stunde → die Stunde<b>n</b></td></tr>
      <tr><td>-e / ¨-e</td><td>der Tag → die Tag<b>e</b>, der Arzt → die <b>Ä</b>rzt<b>e</b></td></tr>
      <tr><td>¨-er</td><td>das Buch → die B<b>ü</b>ch<b>er</b></td></tr>
      <tr><td>-s</td><td>das Auto → die Auto<b>s</b></td></tr></table>
      Women: add <b>-in</b> (plural <b>-innen</b>): der Lehrer → die Lehrer<b>in</b> → die Lehrer<b>innen</b>.` },
    { title: 'Numbers from 20', html: `
      21 = ein<b>und</b>zwanzig (one-and-twenty) · 34 = vier<b>und</b>dreißig · 99 = neun<b>und</b>neunzig<br>
      20 zwanzig · 30 drei<b>ß</b>ig · 40 vierzig · 50 fünfzig · 60 sech<b>zig</b> · 70 sieb<b>zig</b> · 80 achtzig · 90 neunzig · 100 (ein)hundert<br>
      1 000 (ein)tausend · 1 000 000 eine Million.<br>
      Big numbers are one word: 2 345 = zweitausenddreihundertfünfundvierzig.` },
  ],

  lessons: [
    // ------------------------------------------------------------ L1 Hobbys (KB 1–2, ÜB 1–2)
    {
      id: 'c2-l1', title: 'Hobbys', sub: 'What do you like doing?', book: 'KB S. 18–19 · ÜB S. 18',
      words: ['c2w01', 'c2w02', 'c2w03', 'c2w04', 'c2w05', 'c2w06', 'c2w07', 'c2w08', 'c2w09', 'c2w10', 'c2w11', 'c2w13', 'c2w14'],
      items: [
        T('Hobbys', `fotografieren · singen · kochen · schwimmen · reisen · tanzen · joggen · Musik hören · ins Kino gehen · lesen<br><br>
          <b>Was machst du gern?</b> – Ich koche <b>gern</b>.<br>
          <b>Hörst du gern Musik?</b> – Ja, sehr gern. 😀😀 / Es geht so. 😐 / Nein, nicht so gern. 🙁`),
        { ref: 'KB 1', t: 'match', q: 'Match the hobbies', pairs: [['fotografieren', 'taking photos'], ['singen', 'singing'], ['tanzen', 'dancing'], ['joggen', 'jogging'], ['reisen', 'travelling'], ['lesen', 'reading']] },
        { ref: 'KB 1', t: 'mc', q: 'Listen. What does Pavel like doing?', say: 'Ich heiße Pavel. Ich koche gern und ich schwimme sehr gern.', opts: ['cooking and swimming', 'cooking and travelling', 'dancing and swimming'], a: 0 },
        { ref: 'KB 1', t: 'audio', src: 'kb/1-14.mp3', track: 'KB 1.14', q: 'What does Emily like doing?', opts: ['swimming and jogging', 'reading and travelling', 'cooking and dancing'], a: 0 },
        { ref: 'KB 1', t: 'audio', src: 'kb/1-15.mp3', track: 'KB 1.15', q: 'What does Boris NOT like much?', opts: ['going to the cinema', 'reading', 'travelling'], a: 0 },
        { ref: 'KB 1', t: 'audio', src: 'kb/1-16.mp3', track: 'KB 1.16', type: 'type', q: 'Eva takes photos. What does she like doing at the weekend? (German verb)', a: ['tanzen', 'sie tanzt', 'tanzt', 'sie tanzt gern'], ph: 'Verb …' },
        { ref: 'KB 2a', t: 'mc', q: 'Which answer means "I like it a lot"?', opts: ['Ja, sehr gern.', 'Es geht so.', 'Nein, nicht so gern.'], a: 0 },
        { ref: 'KB 2a', t: 'match', q: 'Answer ↔ smiley', pairs: [['Ja, sehr gern.', '😀😀'], ['Es geht so.', '😐'], ['Nein, nicht so gern.', '🙁']] },
        { ref: 'KB 2b', t: 'order', q: 'Build the question', prompt: '"Do you like going to the cinema?" (du)', a: 'Gehst du gern ins Kino?', words: ['Gehst', 'du', 'gern', 'ins', 'Kino?'] },
        { ref: 'KB 2b', t: 'type', q: 'Answer: you like it a lot', prompt: 'Hörst du gern Musik?', a: ['Ja, sehr gern.', '[Ja, |]ich höre sehr gern Musik.', 'Sehr gern.'] },
        { ref: 'ÜB 1a', t: 'mc', q: 'A woman is standing in the kitchen with a pan. Which sentence fits?', opts: ['Ich koche gern.', 'Ich reise gern.', 'Ich tanze gern.'], a: 0 },
        { ref: 'ÜB 1a', t: 'mc', q: 'Two people are dancing at a party. Which sentence fits?', opts: ['Wir schwimmen gern.', 'Wir tanzen sehr gern.', 'Wir joggen gern.'], a: 1 },
        { ref: 'ÜB 1a', t: 'mc', q: 'A man has headphones on. Which sentence fits?', opts: ['Ich höre gern Musik.', 'Ich lese gern.', 'Ich fotografiere gern.'], a: 0 },
        { ref: 'ÜB 1b', t: 'audio', src: 'ub/1-16.mp3', track: 'ÜB 1.16', q: 'Interview 2: which statement is true?', opts: ['He doesn\'t like taking photos.', 'He doesn\'t like music.', 'He doesn\'t like travelling.'], a: 0 },
        { ref: 'ÜB 1b', t: 'audio', src: 'ub/1-17.mp3', track: 'ÜB 1.17', q: 'Interview 3: which statement is true?', opts: ['She doesn\'t sing.', 'She doesn\'t like jogging.', 'She doesn\'t like dancing.'], a: 0 },
        { ref: 'ÜB 2a', t: 'cloze', q: 'Complete the answer', prompt: '○ Schwimmen Sie gern?\n● Ja, ich ___ sehr gern.', a: ['schwimme'] },
        { ref: 'ÜB 2a', t: 'cloze', q: 'Complete the answer', prompt: '○ Reisen Sie gern?\n● Nein, ich ___ nicht so gern.', a: ['reise'] },
        { ref: 'ÜB 2a', t: 'cloze', q: 'Complete the question', prompt: '○ ___ Sie gern?\n● Ja, ich fotografiere sehr gern.', a: ['Fotografieren'] },
        { ref: 'ÜB 2b', t: 'type', q: 'Write about yourself (example answer)', prompt: 'Write: I like reading. I don\'t like dancing.', a: ['Ich lese gern[. Ich|, aber ich|, ich|. Aber ich| und ich] tanze nicht [so |]gern.'] },
        { t: 'speak', q: 'Say it out loud', a: 'Ich höre gern Musik und ich koche sehr gern.' },
      ],
    },
    // ------------------------------------------------------------ L2 Verben (KB 3, ÜB 3)
    {
      id: 'c2-l2', title: 'Meine Hobbys, meine Freunde', sub: 'Verbs with wir, ihr, sie', book: 'KB S. 20 · ÜB S. 19–20',
      words: ['c2w12', 'c2w15', 'c2w16', 'c2w35'],
      items: [
        T('All the verb forms', `<table><tr><th></th><th>kochen</th><th>arbeiten</th><th>lesen</th></tr>
          <tr><td>ich</td><td>koche</td><td>arbeite</td><td>lese</td></tr>
          <tr><td>du</td><td>kochst</td><td>arbeit<b>e</b>st</td><td>l<b>ie</b>st</td></tr>
          <tr><td>er/es/sie</td><td>kocht</td><td>arbeit<b>e</b>t</td><td>l<b>ie</b>st</td></tr>
          <tr><td>wir</td><td>kochen</td><td>arbeiten</td><td>lesen</td></tr>
          <tr><td>ihr</td><td>kocht</td><td>arbeit<b>e</b>t</td><td>lest</td></tr>
          <tr><td>sie/Sie</td><td>kochen</td><td>arbeiten</td><td>lesen</td></tr></table>
          <b>wir</b> and <b>sie/Sie</b> always look like the infinitive. <b>ihr</b> ends in <b>-t</b>.`),
        { ref: 'KB 3a', t: 'cloze', q: 'Complete with the verb', prompt: 'Lina und ich ___ gern. Wir lieben Rom und Lissabon! (reisen)', a: ['reisen'] },
        { ref: 'KB 3a', t: 'cloze', q: 'Complete with the verb', prompt: 'Jonas ___ jeden Abend Romane. (lesen)', a: ['liest'] },
        { ref: 'KB 3a', t: 'cloze', q: 'Complete with the verb', prompt: 'Mia und Tarek ___ gern Volleyball. (spielen)', a: ['spielen'] },
        { ref: 'KB 3b', t: 'cloze', q: 'Add the ending', prompt: 'Koch___ ihr heute Abend Pizza?', a: ['t', 'Kocht'], ph: 'Endung …', tip: 'ihr → -t: ihr kocht' },
        { ref: 'KB 3b', t: 'cloze', q: 'Add the ending', prompt: 'Sprich___ du Italienisch?', a: ['st', 'Sprichst'], ph: 'Endung …' },
        { ref: 'KB 3b', t: 'cloze', q: 'Add the ending', prompt: 'Wir jogg___ am Morgen.', a: ['en', 'joggen'], ph: 'Endung …' },
        { ref: 'KB 3c', t: 'mc', q: 'Verb + pronoun → form', prompt: 'tanzen + ihr', opts: ['ihr tanzt', 'ihr tanzen', 'ihr tanzst'], a: 0 },
        { ref: 'KB 3c', t: 'mc', q: 'Verb + pronoun → form', prompt: 'arbeiten + er', opts: ['er arbeitt', 'er arbeitet', 'er arbeiten'], a: 1 },
        { ref: 'KB 3c', t: 'mc', q: 'Verb + pronoun → form', prompt: 'lesen + du', opts: ['du lest', 'du liest', 'du lesst'], a: 1 },
        { ref: 'ÜB 3a', t: 'match', q: 'Which ending fits?', pairs: [['Clara spricht', 'Japanisch.'], ['Tim spielt', 'Basketball.'], ['Wir kochen', 'Curry.'], ['Ihr lest', 'einen Krimi.'], ['Ben arbeitet', 'am Samstag.']], speakLeft: false },
        { ref: 'ÜB 3b', t: 'mc', q: 'A man is reading on the sofa. Which is right?', opts: ['Er liest gern.', 'Sie lesen gern.'], a: 0 },
        { ref: 'ÜB 3b', t: 'mc', q: 'Two girls are playing football. Which is right?', opts: ['Sie spielt gern Fußball.', 'Sie spielen gern Fußball.'], a: 1, tip: 'Two people = sie (they) + -en.' },
        { ref: 'ÜB 3c', t: 'mc', q: 'Which form is right?', prompt: 'Anna und Lea ___ gern.', opts: ['singt', 'singen', 'singst'], a: 1 },
        { ref: 'ÜB 3c', t: 'mc', q: 'Which form is right?', prompt: '___ ihr gern, Ali und Sara?', opts: ['Tanzt', 'Tanzen', 'Tanzst'], a: 0 },
        { ref: 'ÜB 3d', t: 'cloze', q: 'Add the ending', prompt: 'Du reis___ gern.', a: ['t', 'reist'], ph: 'Endung …', tip: 'Stem ends in -s → du reist (not reisst).' },
        { ref: 'ÜB 3d', t: 'cloze', q: 'Add the ending', prompt: 'Fotografier___ Sie gern, Frau Klein?', a: ['en', 'Fotografieren'], ph: 'Endung …' },
        { ref: 'ÜB 3e', t: 'cloze', q: 'Complete the table: arbeiten', prompt: 'du ___', a: ['arbeitest'] },
        { ref: 'ÜB 3e', t: 'cloze', q: 'Complete the table: sprechen', prompt: 'ihr ___', a: ['sprecht'] },
        { ref: 'ÜB 3e', t: 'cloze', q: 'Complete the table: lesen', prompt: 'er/es/sie ___', a: ['liest'] },
        { ref: 'ÜB 3f', t: 'cloze', q: 'Right form of the verb', prompt: 'Paul ___ (spielen) gern Gitarre, aber er ___ (singen) nicht gern.', a: ['spielt, singt', 'spielt singt'], ph: 'zwei Verben, mit Komma …' },
        { ref: 'ÜB 3f', t: 'cloze', q: 'Right form of the verb', prompt: 'Wer ___ (sprechen) hier Französisch?', a: ['spricht'] },
        { ref: 'ÜB 3g', t: 'order', q: 'Write the sentence', prompt: 'Lisa / nicht so gern / joggen', a: 'Lisa joggt nicht so gern.', words: ['Lisa', 'joggt', 'nicht', 'so', 'gern.'] },
        { ref: 'ÜB 3g', t: 'order', q: 'Write the sentence', prompt: 'Max und Emil / gern / kochen', a: 'Max und Emil kochen gern.', words: ['Max', 'und', 'Emil', 'kochen', 'gern.'], extra: ['kocht'] },
        { t: 'speak', q: 'Say it out loud', a: 'Wir spielen gern Fußball. Und ihr?' },
      ],
    },
    // ------------------------------------------------------------ L3 Verabredung (KB 4–5, ÜB 4–5)
    {
      id: 'c2-l3', title: 'Gehen wir ins Kino?', sub: 'Days of the week, making plans', book: 'KB S. 21 · ÜB S. 20–22',
      words: ['c2w17', 'c2w18', 'c2w19', 'c2w20', 'c2w21', 'c2w22', 'c2w23', 'c2w24', 'c2w25', 'c2w26', 'c2w27', 'c2w28', 'c2w29', 'c2w30', 'c2w31', 'c2w32', 'c2w33'],
      items: [
        T('Making plans', `<b>Gehen wir ins Kino?</b> – Ja, gern. Wann? – <b>Am</b> Freitag? – Nein, das geht leider nicht. – <b>Am</b> Samstag? – Ja, super.<br><br>
          Days: Montag · Dienstag · Mittwoch · Donnerstag · Freitag · Samstag · Sonntag<br>
          Places: ins Kino · ins Café · ins Restaurant · ins Museum · ins Theater · ins Schwimmbad · ins Stadion<br><br>
          In yes/no questions the <b>verb comes first</b>: <i>Gehen wir …?</i>. Informal "no": <i>nee</i>.`),
        { ref: 'KB 4a', t: 'match', q: 'Days of the week', pairs: [['Montag', 'Monday'], ['Mittwoch', 'Wednesday'], ['Donnerstag', 'Thursday'], ['Samstag', 'Saturday'], ['Sonntag', 'Sunday']] },
        { ref: 'KB 4a', t: 'mc', q: 'Listen. When do they go to the museum?', say: 'Gehen wir am Dienstag ins Museum? – Nein, das geht leider nicht. Am Donnerstag? – Ja, gern.', opts: ['am Dienstag', 'am Donnerstag', 'am Sonntag'], a: 1 },
        { ref: 'KB 4a', t: 'audio', src: 'kb/1-17.mp3', track: 'KB 1.17', q: 'On which day do they go to the cinema?', opts: ['Montag', 'Mittwoch', 'Samstag'], a: 1 },
        { ref: 'KB 4c', t: 'mc', q: 'Does the voice go up ↗ or down ↘ at the end?', prompt: 'Gehen wir am Sonntag ins Café?', opts: ['up ↗ (yes/no question)', 'down ↘'], a: 0 },
        { ref: 'KB 4c', t: 'mc', q: 'Does the voice go up ↗ or down ↘ at the end?', prompt: 'Wann gehen wir ins Café?', opts: ['up ↗', 'down ↘ (W-question)'], a: 1 },
        { ref: 'KB 5a', t: 'order', q: 'Build the question', prompt: '"Shall we go to the theatre?"', a: 'Gehen wir ins Theater?', words: ['Gehen', 'wir', 'ins', 'Theater?'] },
        { ref: 'KB 5a', t: 'type', q: 'Say no politely', prompt: '○ Am Mittwoch?\n● (No, unfortunately that doesn\'t work.)', a: ['[Nein, |Nee, |]das geht leider nicht.', '[Nein, |]leider nicht.'] },
        { ref: 'ÜB 4a', t: 'type', q: 'Write the day in full', prompt: 'Mi', a: ['Mittwoch'] },
        { ref: 'ÜB 4a', t: 'type', q: 'Write the day in full', prompt: 'Do', a: ['Donnerstag'] },
        { ref: 'ÜB 4a', t: 'type', q: 'Write the day in full', prompt: 'Sa', a: ['Samstag'] },
        { ref: 'ÜB 4b', t: 'mc', q: 'Which days are the weekend in Germany?', opts: ['Samstag und Sonntag', 'Freitag und Samstag', 'Sonntag und Montag'], a: 0 },
        { ref: 'ÜB 4c', t: 'mc', q: 'Question (?) or answer (.)?', prompt: 'Kochen wir am Freitag___', opts: ['?', '.'], a: 0 },
        { ref: 'ÜB 4c', t: 'mc', q: 'Question (?) or answer (.)?', prompt: 'Nein, das geht leider nicht___', opts: ['?', '.'], a: 1 },
        { ref: 'ÜB 4e', t: 'dictation', q: 'Listen and write', say: 'Was machen wir am Wochenende?', a: ['Was machen wir am Wochenende?'] },
        { ref: 'ÜB 5a', t: 'cloze', q: 'Where are they going?', prompt: 'You want to swim: ins ___', a: ['Schwimmbad'] },
        { ref: 'ÜB 5a', t: 'cloze', q: 'Where are they going?', prompt: 'You want to see paintings: ins ___', a: ['Museum'] },
        { ref: 'ÜB 5a', t: 'cloze', q: 'Where are they going?', prompt: 'You want to watch a football match: ins ___', a: ['Stadion'] },
        { ref: 'ÜB 5b', t: 'audio', src: 'ub/1-20.mp3', track: 'ÜB 1.20', q: 'Dialogue 1: where and when?', opts: ['café, Friday', 'café, today', 'cinema, Friday'], a: 0 },
        { ref: 'ÜB 5b', t: 'audio', src: 'ub/1-21.mp3', track: 'ÜB 1.21', q: 'Dialogue 2: where and when?', opts: ['theatre, Friday', 'theatre, Saturday', 'restaurant, Saturday'], a: 1 },
        { ref: 'ÜB 5b', t: 'audio', src: 'ub/1-22.mp3', track: 'ÜB 1.22', q: 'Dialogue 3: where and when?', opts: ['swimming pool, Saturday', 'stadium, Sunday', 'stadium, Saturday'], a: 1 },
        { ref: 'ÜB 5c', t: 'order', q: 'Put the dialogue in order', prompt: 'Tap the lines in the right order.', a: 'Gehen wir am Dienstag ins Café? Am Dienstag? Das geht leider nicht. Am Mittwoch? Ja, super.', words: ['Gehen wir am Dienstag ins Café?', 'Am Dienstag? Das geht leider nicht.', 'Am Mittwoch?', 'Ja, super.'] },
        { ref: 'ÜB 5d', t: 'order', q: 'Write the yes/no question', prompt: 'ihr / am Freitag / ins Kino / gehen / ?', a: 'Geht ihr am Freitag ins Kino?', words: ['Geht', 'ihr', 'am', 'Freitag', 'ins', 'Kino?'] },
        { ref: 'ÜB 5d', t: 'order', q: 'Write the yes/no question', prompt: 'du / am Sonntag / Tennis / spielen / ?', a: 'Spielst du am Sonntag Tennis?', alt: ['Spielst du Tennis am Sonntag?'], words: ['Spielst', 'du', 'am', 'Sonntag', 'Tennis?'], extra: ['Spielt'] },
        { t: 'speak', q: 'Say it out loud', a: 'Gehen wir am Samstag ins Restaurant?' },
      ],
    },
    // ------------------------------------------------------------ L4 Mein Beruf (KB 6–7, ÜB 6–7)
    {
      id: 'c2-l4', title: 'Mein Beruf', sub: 'Jobs, der/das/die, numbers from 20', book: 'KB S. 22–23 · ÜB S. 22–23',
      words: ['c2w34', 'c2w36', 'c2w37', 'c2w38', 'c2w39', 'c2w40', 'c2w45', 'c2w46', 'c2w47', 'c2w51', 'c2w52', 'c2w53', 'c2w54', 'c2w60'],
      items: [
        T('der, das, die', `Every noun has a gender: <b>der</b> (masculine), <b>das</b> (neuter), <b>die</b> (feminine). Plural is always <b>die</b>.<br>
          <i>der Stift, der Schlüssel, der Computer · das Auto, das Buch, das Geld, das Glas · die Straße, die Rechnung, die Tablette, die Spritze</i><br><br>
          Numbers from 21: the small number first, then <b>und</b>: 45 = fünf<b>und</b>vierzig.`),
        { ref: 'KB 6a', t: 'match', q: 'What goes with which job?', pairs: [['Taxifahrer', 'das Auto'], ['Studentin', 'das Buch'], ['Ärztin', 'die Tablette'], ['Kellner', 'die Rechnung']], speakLeft: false },
        { ref: 'KB 6b', t: 'mc', q: 'Which article?', prompt: '___ Schlüssel', opts: ['der', 'das', 'die'], a: 0 },
        { ref: 'KB 6b', t: 'mc', q: 'Which article?', prompt: '___ Geld', opts: ['der', 'das', 'die'], a: 1 },
        { ref: 'KB 6b', t: 'mc', q: 'Which article?', prompt: '___ Straße', opts: ['der', 'das', 'die'], a: 2 },
        { ref: 'KB 6b', t: 'mc', q: 'Which article?', prompt: '___ Computer', opts: ['der', 'das', 'die'], a: 0 },
        { ref: 'KB 7a', t: 'mc', q: 'Read and answer', prompt: 'Ich bin Köchin und arbeite in einem Hotel in Bremen. Ich arbeite 40 Stunden pro Woche, oft am Abend. Am Montag und am Dienstag habe ich frei.\n\nWann hat sie frei?', opts: ['am Montag und am Dienstag', 'am Wochenende', 'am Abend'], a: 0 },
        { ref: 'KB 7a', t: 'mc', q: 'Read and answer', prompt: 'Ich bin Student und 23 Jahre alt. Ich studiere Informatik an der Universität in Köln. Am Wochenende arbeite ich im Supermarkt.\n\nWas ist er von Beruf?', opts: ['Informatiker', 'Student', 'Verkäufer'], a: 1 },
        { ref: 'KB 7b', t: 'type', q: 'Write the number in digits', prompt: 'vierunddreißig', a: ['34'], ph: 'Zahl …' },
        { ref: 'KB 7b', t: 'type', q: 'Write the number in digits', prompt: 'sechshundertzwölf', a: ['612'], ph: 'Zahl …' },
        { ref: 'KB 7b', t: 'type', q: 'Write the number in digits', prompt: 'dreitausendvierhundert', a: ['3400', '3.400', '3 400'], ph: 'Zahl …' },
        { ref: 'KB 7b', t: 'audio', src: 'kb/1-20.mp3', track: 'KB 1.20', q: 'Which of these numbers is NOT in the recording?', opts: ['840', '480', '920'], a: 0 },
        { ref: 'KB 7c', t: 'order', q: 'Build the question', prompt: '"When do you have time off?" (du)', a: 'Wann hast du frei?', words: ['Wann', 'hast', 'du', 'frei?'], extra: ['hat'] },
        { ref: 'ÜB 6', t: 'mc', q: 'Which article?', prompt: '___ Rechnung', opts: ['der', 'das', 'die'], a: 2 },
        { ref: 'ÜB 6', t: 'mc', q: 'Which article?', prompt: '___ Medikament', opts: ['der', 'das', 'die'], a: 1 },
        { ref: 'ÜB 7a', t: 'match', q: 'der, das or die?', pairs: [['der', 'Kurs'], ['das', 'Zimmer'], ['die', 'Woche']] },
        { ref: 'ÜB 7a', t: 'match', q: 'der, das or die?', pairs: [['der', 'Patient'], ['das', 'Krankenhaus'], ['die', 'Stunde']] },
        { ref: 'ÜB 7b', t: 'type', q: 'Write the number as a word', prompt: '30', a: ['dreißig'], tip: '30 is spelled with ß: dreißig.' },
        { ref: 'ÜB 7b', t: 'type', q: 'Write the number as a word', prompt: '70', a: ['siebzig'] },
        { ref: 'ÜB 7c', t: 'dictation', q: 'Listen and write the number in digits', say: 'achtundfünfzig', a: ['58'], ph: 'Zahl …' },
        { ref: 'ÜB 7c', t: 'dictation', q: 'Listen and write the number in digits', say: 'dreiundneunzig', a: ['93'], ph: 'Zahl …' },
        { ref: 'ÜB 7c', t: 'audio', src: 'ub/1-23.mp3', track: 'ÜB 1.23', type: 'type', q: 'Write the LAST number you hear (digits)', a: ['94'], ph: 'Zahl …' },
        { ref: 'ÜB 7d', t: 'type', q: 'Dice: 6 and 2. Say the number "62" as a word', prompt: '62', a: ['zweiundsechzig'] },
        { ref: 'ÜB 7e', t: 'mc', q: 'Listen. Which number?', say: 'siebentausendvierhundertzwölf', opts: ['7.412', '7.421', '4.712'], a: 0 },
        { ref: 'ÜB 7e', t: 'audio', src: 'ub/1-24.mp3', track: 'ÜB 1.24', type: 'type', q: 'Write the SECOND number you hear (digits)', a: ['8349', '8.349', '8 349'], ph: 'Zahl …' },
        { ref: 'ÜB 7f', t: 'mc', q: 'Read and answer', prompt: 'Herr Weber ist Busfahrer. Er fährt von Montag bis Freitag in Leipzig. Am Samstag und Sonntag hat er frei.\n\nWas ist richtig?', opts: ['Er arbeitet am Wochenende.', 'Er hat am Wochenende frei.', 'Er ist Taxifahrer.'], a: 1 },
      ],
    },
    // ------------------------------------------------------------ L5 Plural & Berufe (KB 8–9, ÜB 8–9)
    {
      id: 'c2-l5', title: 'Plural und Berufe', sub: 'Plural endings, male/female jobs, sein & haben', book: 'KB S. 23 · ÜB S. 24–25',
      words: ['c2w41', 'c2w42', 'c2w43', 'c2w44', 'c2w48', 'c2w49', 'c2w50'],
      items: [
        T('Plural', `Always learn a noun with article <b>and</b> plural: <i>der Arzt, die Ärzte</i>.<br>
          Endings: – / ¨– (der Schlüssel → die Schlüssel) · -(e)n (die Woche → die Woche<b>n</b>) · -e / ¨-e (der Tag → die Tag<b>e</b>) · ¨-er (das Buch → die B<b>ü</b>ch<b>er</b>) · -s (das Kino → die Kino<b>s</b>)<br><br>
          Women: <b>-in</b>: der Lehrer → die Lehrer<b>in</b>. Some change the vowel: der Koch → die K<b>ö</b>ch<b>in</b>, der Arzt → die <b>Ä</b>rzt<b>in</b>.`),
        { ref: 'KB 8a', t: 'type', q: 'Write the plural (with die)', prompt: 'die Stunde', a: ['die Stunden'] },
        { ref: 'KB 8a', t: 'type', q: 'Write the plural (with die)', prompt: 'das Buch', a: ['die Bücher'] },
        { ref: 'KB 8a', t: 'type', q: 'Write the plural (with die)', prompt: 'das Restaurant', a: ['die Restaurants'] },
        { ref: 'KB 8b', t: 'mc', q: 'Which plural ending?', prompt: 'der Tag → die Tage', opts: ['-e', '-er', '-s', '-n'], a: 0 },
        { ref: 'KB 8b', t: 'mc', q: 'Which plural ending?', prompt: 'das Haus → die Häuser', opts: ['-e', '¨-er', '-s', '-n'], a: 1 },
        { ref: 'KB 9a', t: 'mc', q: 'Someone who cuts hair is a …', opts: ['Friseur / Friseurin', 'Verkäufer / Verkäuferin', 'Ingenieur / Ingenieurin'], a: 0 },
        { ref: 'KB 9a', t: 'mc', q: 'Someone who teaches at a school is a …', opts: ['Architekt / Architektin', 'Lehrer / Lehrerin', 'Informatiker / Informatikerin'], a: 1 },
        { ref: 'KB 9b', t: 'order', q: 'Build the question', prompt: '"What do you do for a living?" (Sie)', a: 'Was sind Sie von Beruf?', words: ['Was', 'sind', 'Sie', 'von', 'Beruf?'] },
        { ref: 'ÜB 8a', t: 'match', q: 'Singular ↔ plural', pairs: [['der Schlüssel', 'die Schlüssel'], ['das Zimmer', 'die Zimmer'], ['das Wort', 'die Wörter'], ['die Tablette', 'die Tabletten'], ['das Café', 'die Cafés']], speakLeft: false },
        { ref: 'ÜB 8b', t: 'type', q: 'Write the plural (with die)', prompt: 'der Stift', a: ['die Stifte'] },
        { ref: 'ÜB 8b', t: 'type', q: 'Write the plural (with die)', prompt: 'das Glas', a: ['die Gläser'] },
        { ref: 'ÜB 8b', t: 'type', q: 'Write the plural (with die)', prompt: 'das Jahr', a: ['die Jahre'] },
        { ref: 'ÜB 9a', t: 'mc', q: 'Who repairs cars?', opts: ['der Mechaniker', 'der Journalist', 'der Polizist'], a: 0 },
        { ref: 'ÜB 9c', t: 'type', q: 'Write the female form', prompt: 'der Kellner', a: ['die Kellnerin'] },
        { ref: 'ÜB 9c', t: 'type', q: 'Write the female form', prompt: 'der Koch', a: ['die Köchin'] },
        { ref: 'ÜB 9c', t: 'type', q: 'Write the male form', prompt: 'die Verkäuferin', a: ['der Verkäufer'] },
        { ref: 'ÜB 9d', t: 'mc', q: 'Which is right?', prompt: 'Wann ___ Lara frei?', opts: ['hat', 'hast', 'habt'], a: 0 },
        { ref: 'ÜB 9d', t: 'mc', q: 'Which is right?', prompt: 'Ihr ___ Studenten, oder?', opts: ['sind', 'seid', 'bist'], a: 1 },
        { ref: 'ÜB 9e', t: 'cloze', q: 'Right form', prompt: 'Wir ___ (haben) am Sonntag frei.', a: ['haben'] },
        { ref: 'ÜB 9e', t: 'cloze', q: 'Right form', prompt: 'Wo ___ (arbeiten) du?', a: ['arbeitest'] },
        { ref: 'ÜB 9f', t: 'type', q: 'Write about yourself (example)', prompt: 'I am an engineer. I work from Monday to Friday.', a: ['Ich bin [Ingenieur|Ingenieurin][. Ich| und ich| und] arbeite von Montag bis Freitag.'] },
        { t: 'speak', q: 'Say it out loud', a: 'Ich bin Student und habe am Wochenende frei.' },
      ],
    },
    // ------------------------------------------------------------ L6 Artikel lernen (KB 10–11, ÜB 10–11)
    {
      id: 'c2-l6', title: 'Artikel lernen', sub: 'Dictionaries, colour trick', book: 'KB S. 24 · ÜB S. 25–26',
      words: [],
      items: [
        T('Learning articles', `A dictionary shows article and plural, e.g. <i>Tisch, der; -(e)s, -e</i> or <i>Lampe <b>f</b>, -n</i>.<br>
          <b>m</b> = der · <b>n</b> = das · <b>f</b> = die · the last ending is the plural.<br><br>
          Trick: use colours. <span style="color:#2563eb"><b>der</b></span> = blue · <span style="color:#16a34a"><b>das</b></span> = green · <span style="color:#dc2626"><b>die</b></span> = red.`),
        { ref: 'KB 10a', t: 'mc', q: 'Dictionary: "Fenster, das; -s, -". What is the plural?', opts: ['die Fenster', 'die Fensters', 'die Fenstern'], a: 0, tip: '"-" means no ending in the plural.' },
        { ref: 'KB 10a', t: 'mc', q: 'Dictionary: "Lampe f, -n". Which article?', opts: ['der', 'das', 'die'], a: 2 },
        { ref: 'KB 10b', t: 'mc', q: 'Dictionary: "Stuhl m, ¨-e". Which article and plural?', opts: ['der Stuhl, die Stühle', 'das Stuhl, die Stuhle', 'die Stuhl, die Stühlen'], a: 0 },
        { ref: 'KB 11a', t: 'match', q: 'der, das or die?', pairs: [['der', 'Taxifahrer'], ['das', 'Taxi'], ['die', 'Patientin']] },
        { ref: 'KB 11a', t: 'match', q: 'der, das or die?', pairs: [['der', 'Computer'], ['das', 'Restaurant'], ['die', 'Universität']] },
        { ref: 'ÜB 11a', t: 'mc', q: 'Which article?', prompt: '___ Schule', opts: ['der', 'das', 'die'], a: 2 },
        { ref: 'ÜB 11a', t: 'mc', q: 'Which article?', prompt: '___ Kino', opts: ['der', 'das', 'die'], a: 1 },
        { ref: 'ÜB 11a', t: 'mc', q: 'Which article?', prompt: '___ Architekt', opts: ['der', 'das', 'die'], a: 0 },
        { ref: 'ÜB 11a', t: 'mc', q: 'Which article?', prompt: '___ Arbeit', opts: ['der', 'das', 'die'], a: 2 },
        { ref: 'ÜB 11a', t: 'mc', q: 'Which article?', prompt: '___ Beruf', opts: ['der', 'das', 'die'], a: 0 },
        { ref: 'ÜB 11c', t: 'type', q: 'Write the noun with its article', prompt: 'Name', a: ['der Name'] },
        { ref: 'ÜB 11c', t: 'type', q: 'Write the noun with its article', prompt: 'Sprache', a: ['die Sprache'] },
        { ref: 'ÜB 11c', t: 'type', q: 'Write the noun with its article', prompt: 'Land', a: ['das Land'] },
      ],
    },
    // ------------------------------------------------------------ L7 Neu im Club (KB 12, ÜB 12)
    {
      id: 'c2-l7', title: 'Neu im Club', sub: 'Filling in a form', book: 'KB S. 25 · ÜB S. 26',
      words: ['c2w55', 'c2w56', 'c2w57', 'c2w58', 'c2w59'],
      items: [
        T('Forms', `Vorname (first name) · Nachname / Familienname (surname) · Geburtsdatum (date of birth) · Geburtsort (place of birth)<br>
          Adresse: Straße, Hausnummer · Postleitzahl (PLZ), Wohnort · E-Mail · Telefonnummer / Handynummer · Geschlecht: weiblich / männlich<br><br>
          German dates: day.month.year → <b>12.03.1998</b> = 12 March 1998.`),
        { ref: 'KB 12a', t: 'match', q: 'Field ↔ example', pairs: [['Vorname', 'Sofia'], ['Familienname', 'Brandt'], ['Geburtsdatum', '15.07.1996'], ['Geburtsort', 'Hamburg'], ['Adresse', 'Lindenweg 3, 28195 Bremen']], speakLeft: false },
        { ref: 'KB 12b', t: 'mc', q: 'Yoga club: Mo 18–19 Uhr, Do 19–20 Uhr. You can only come in the evening on Thursday. Which day do you write in the form?', opts: ['Donnerstag', 'Montag', 'Samstag'], a: 0 },
        { ref: 'KB 12b', t: 'type', q: 'Fill in the form: Geburtsdatum', prompt: 'You were born on 5 August 2001. Write it the German way (DD.MM.YYYY).', a: ['05.08.2001', '5.8.2001'], ph: 'TT.MM.JJJJ' },
        { ref: 'ÜB 12a', t: 'mc', q: 'Which word answers "Wo wohnen Sie?"', opts: ['Straße', 'Vorname', 'Firma'], a: 0 },
        { ref: 'ÜB 12a', t: 'mc', q: 'Which word answers "Wo arbeiten Sie?"', opts: ['Firma', 'Postleitzahl', 'Nachname'], a: 0 },
        { ref: 'ÜB 12b', t: 'type', q: 'Read and fill in: Wohnort', prompt: 'Nora Bauer ist am 3. Mai 1995 in Graz geboren. Sie wohnt schon zehn Jahre in Linz. Sie ist Lehrerin und arbeitet an einer Schule.\n\nWohnort?', a: ['Linz'], ph: 'Wohnort …' },
        { ref: 'ÜB 12b', t: 'type', q: 'Read and fill in: Geburtsdatum', prompt: 'Nora Bauer ist am 3. Mai 1995 in Graz geboren. Sie wohnt schon zehn Jahre in Linz.\n\nGeburtsdatum (TT.MM.JJJJ)?', a: ['03.05.1995', '3.5.1995'], ph: 'TT.MM.JJJJ' },
        { ref: 'ÜB 12b', t: 'type', q: 'Read and fill in: Beruf', prompt: 'Nora Bauer ist Lehrerin und arbeitet an einer Schule.\n\nBeruf?', a: ['Lehrerin'], ph: 'Beruf …' },
        { ref: 'ÜB 12c', t: 'audio', src: 'ub/1-25.mp3', track: 'ÜB 1.25', type: 'type', q: 'Write the postcode (Postleitzahl) you hear', a: ['80734'], ph: 'PLZ …' },
        { ref: 'ÜB 12c', t: 'audio', src: 'ub/1-25.mp3', track: 'ÜB 1.25', q: 'Which house number does he give?', opts: ['7', '17', '70'], a: 0 },
        { ref: 'ÜB 12c', t: 'audio', src: 'ub/1-25.mp3', track: 'ÜB 1.25', q: 'His email ends in …', opts: ['@gmx.de', '@gmx.com', '@web.de'], a: 0 },
      ],
    },
    // ------------------------------------------------------------ L8 Das kann ich (ÜB R1–R3)
    {
      id: 'c2-l8', title: 'Das kann ich', sub: 'Self-check (ÜB p. 27)', book: 'ÜB S. 27',
      items: [
        { ref: 'ÜB R1', t: 'type', q: 'Ask your partner (du)', prompt: 'Ask: Do you like swimming?', a: ['Schwimmst du gern?'] },
        { ref: 'ÜB R1', t: 'type', q: 'Answer', prompt: 'Tanzt du gern? (You don\'t like it much.)', a: ['Nein, [ich tanze |]nicht [so |sehr |]gern.', '[Nein, |]ich tanze nicht [so |]gern.'] },
        { ref: 'ÜB R2', t: 'audio', src: 'ub/1-26.mp3', track: 'ÜB 1.26', q: 'Woman 1: what is her job?', opts: ['taxi driver', 'technician', 'doctor'], a: 0 },
        { ref: 'ÜB R2', t: 'audio', src: 'ub/1-26.mp3', track: 'ÜB 1.26', q: 'Woman 1: when does she have time off?', opts: ['Sunday and Monday', 'at the weekend', 'Monday and Tuesday'], a: 0 },
        { ref: 'ÜB R2', t: 'audio', src: 'ub/1-27.mp3', track: 'ÜB 1.27', q: 'Man 2: does he work at the weekend?', opts: ['Yes', 'No'], a: 0 },
        { ref: 'ÜB R2', t: 'audio', src: 'ub/1-27.mp3', track: 'ÜB 1.27', q: 'Man 2: when does he have time off?', opts: ['Monday and Tuesday', 'Wednesday to Friday', 'Saturday and Sunday'], a: 0 },
        { ref: 'ÜB R3', t: 'match', q: 'Question ↔ answer', pairs: [['Was bist du von Beruf?', 'Ich bin Krankenpfleger.'], ['Wann arbeitest du?', 'Von Dienstag bis Samstag.'], ['Wo arbeitest du?', 'In einem Krankenhaus in Dresden.'], ['Wann hast du frei?', 'Am Sonntag und Montag.']], speakLeft: false },
        { ref: 'ÜB R3', t: 'speak', q: 'Talk about your job (example)', a: 'Ich bin Ingenieur. Ich arbeite von Montag bis Freitag.' },
      ],
    },
    // ------------------------------------------------------------ TEST
    {
      id: 'c2-test', kind: 'test', title: 'Kapiteltest 2', sub: '20 random questions · 60% to pass', book: '',
      pick: 20,
      items: [
        { t: 'mc', q: 'Choose', prompt: 'Ihr ___ gern Musik.', opts: ['hört', 'hören', 'hörst'], a: 0 },
        { t: 'mc', q: 'Choose', prompt: 'Er ___ viel.', opts: ['lest', 'liest', 'lesen'], a: 1 },
        { t: 'mc', q: 'Choose', prompt: 'Du ___ am Samstag.', opts: ['arbeitst', 'arbeitest', 'arbeitet'], a: 1 },
        { t: 'mc', q: 'Choose', prompt: 'Wir ___ frei.', opts: ['habt', 'haben', 'hat'], a: 1 },
        { t: 'mc', q: 'Choose', prompt: 'Ihr ___ Kellner?', opts: ['seid', 'sind', 'ist'], a: 0 },
        { t: 'mc', q: 'Which article?', prompt: '___ Woche', opts: ['der', 'das', 'die'], a: 2 },
        { t: 'mc', q: 'Which article?', prompt: '___ Zimmer', opts: ['der', 'das', 'die'], a: 1 },
        { t: 'mc', q: 'Which article?', prompt: '___ Tag', opts: ['der', 'das', 'die'], a: 0 },
        { t: 'mc', q: 'Plural?', prompt: 'der Arzt', opts: ['die Arzte', 'die Ärzte', 'die Ärzten'], a: 1 },
        { t: 'mc', q: 'Plural?', prompt: 'das Auto', opts: ['die Autos', 'die Auten', 'die Autoer'], a: 0 },
        { t: 'mc', q: 'Listen. Which number?', say: 'siebenundvierzig', opts: ['47', '74', '407'], a: 0 },
        { t: 'mc', q: 'Listen. Which number?', say: 'neunhundertachtzehn', opts: ['981', '918', '9018'], a: 1 },
        { t: 'type', q: 'Write as a word', prompt: '36', a: ['sechsunddreißig'] },
        { t: 'type', q: 'Write as a word', prompt: '80', a: ['achtzig'] },
        { t: 'type', q: 'Female form', prompt: 'der Student', a: ['die Studentin'] },
        { t: 'type', q: 'Plural (with die)', prompt: 'die Woche', a: ['die Wochen'] },
        { t: 'cloze', q: 'Complete', prompt: 'Wir gehen ___ Montag ins Kino.', a: ['am'] },
        { t: 'cloze', q: 'Complete', prompt: 'Gehen wir ins Café? – Ja, ___.', a: ['gern', 'gerne', 'super'] },
        { t: 'order', q: 'Yes/no question', prompt: 'Do you like cooking? (du)', a: 'Kochst du gern?', words: ['Kochst', 'du', 'gern?'] },
        { t: 'order', q: 'Build the sentence', prompt: 'She has Wednesday off.', a: 'Sie hat am Mittwoch frei.', alt: ['Am Mittwoch hat sie frei.'], words: ['Sie', 'hat', 'am', 'Mittwoch', 'frei.'] },
        { t: 'mc', q: 'Read and answer', prompt: 'Ich bin Verkäuferin. Ich arbeite von Dienstag bis Samstag. Am Sonntag und Montag habe ich frei.\n\nWann arbeitet sie?', opts: ['von Dienstag bis Samstag', 'am Sonntag', 'von Montag bis Freitag'], a: 0 },
        { t: 'mc', q: 'Which day comes after Mittwoch?', opts: ['Dienstag', 'Donnerstag', 'Freitag'], a: 1 },
        { t: 'type', q: 'Form: write the date German style', prompt: '21 January 1999', a: ['21.01.1999', '21.1.1999'] },
        { t: 'dictation', q: 'Listen and write', say: 'Am Sonntag habe ich frei.', a: ['Am Sonntag habe ich frei.'] },
        { t: 'mc', q: 'Your friend asks "Gehen wir am Freitag ins Theater?" but Friday is bad. You say:', opts: ['Nein, das geht leider nicht.', 'Ja, super.', 'Es geht so.'], a: 0 },
      ],
    },
  ],
};
