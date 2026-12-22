// Kapitel 5 — Alltag und Familie
// One app task per book Aufgabe (same task type and order, `ref` = book Aufgabe).
// All sentences, names and texts are original practice material.

const T = (title, html) => ({ t: 'info', title, html });

export const ch05 = {
  n: 5,
  title: 'Alltag und Familie',
  goals: 'daily routine · telling the time · am / um / von … bis · family · possessive articles · modal verbs können, müssen, wollen · making appointments · apologising for being late',
  tracks: [...Array.from({ length: 26 }, (_, i) => `kb/1-${i + 60}.mp3`),
           ...Array.from({ length: 6 }, (_, i) => `ub/1-${i + 48}.mp3`)],

  words: [
    { id: 'c5w01', de: 'schlafen (er schläft)', en: 'to sleep' },
    { id: 'c5w02', de: 'duschen', en: 'to shower' },
    { id: 'c5w03', de: 'frühstücken', en: 'to have breakfast' },
    { id: 'c5w04', de: 'besuchen', en: 'to visit' },
    { id: 'c5w05', de: 'treffen (er trifft)', en: 'to meet' },
    { id: 'c5w06', de: 'lernen', en: 'to learn, study' },
    { id: 'c5w07', de: 'die Nachricht', pl: 'die Nachrichten', en: 'message; (pl.) the news' },
    { id: 'c5w08', de: 'die Zeitung', pl: 'die Zeitungen', en: 'newspaper' },
    { id: 'c5w09', de: 'die Uni', pl: 'die Unis', en: 'university (short)' },
    { id: 'c5w10', de: 'die Mensa', pl: 'die Mensen', en: 'university canteen' },
    { id: 'c5w11', de: 'die Bibliothek', pl: 'die Bibliotheken', en: 'library' },
    { id: 'c5w12', de: 'die Hausaufgabe', pl: 'die Hausaufgaben', en: 'homework' },
    { id: 'c5w13', de: 'die Uhr', pl: 'die Uhren', en: 'clock; o\'clock' },
    { id: 'c5w14', de: 'Wie spät ist es? / Wie viel Uhr ist es?', en: 'What time is it?' },
    { id: 'c5w15', de: 'Viertel nach / Viertel vor', en: 'quarter past / quarter to' },
    { id: 'c5w16', de: 'halb (halb fünf)', en: 'half (half past four = 4:30!)' },
    { id: 'c5w17', de: 'kurz vor / kurz nach', en: 'just before / just after' },
    { id: 'c5w18', de: 'um (um drei Uhr)', en: 'at (at three o\'clock)' },
    { id: 'c5w19', de: 'die Minute', pl: 'die Minuten', en: 'minute' },
    { id: 'c5w20', de: 'die Sekunde', pl: 'die Sekunden', en: 'second' },
    { id: 'c5w21', de: 'eine halbe Stunde', en: 'half an hour' },
    { id: 'c5w22', de: 'morgens, vormittags, mittags, nachmittags, abends, nachts', en: 'in the morning … at night' },
    { id: 'c5w23', de: 'die Familie', pl: 'die Familien', en: 'family' },
    { id: 'c5w24', de: 'die Eltern (Pl.)', en: 'parents' },
    { id: 'c5w25', de: 'der Vater', pl: 'die Väter', en: 'father' },
    { id: 'c5w26', de: 'die Mutter', pl: 'die Mütter', en: 'mother' },
    { id: 'c5w27', de: 'das Kind', pl: 'die Kinder', en: 'child' },
    { id: 'c5w28', de: 'der Sohn', pl: 'die Söhne', en: 'son' },
    { id: 'c5w29', de: 'die Tochter', pl: 'die Töchter', en: 'daughter' },
    { id: 'c5w30', de: 'der Bruder', pl: 'die Brüder', en: 'brother' },
    { id: 'c5w31', de: 'die Schwester', pl: 'die Schwestern', en: 'sister' },
    { id: 'c5w32', de: 'die Geschwister (Pl.)', en: 'siblings' },
    { id: 'c5w33', de: 'die Großeltern (Pl.)', en: 'grandparents' },
    { id: 'c5w34', de: 'der Großvater / der Opa', en: 'grandfather / grandpa' },
    { id: 'c5w35', de: 'die Großmutter / die Oma', en: 'grandmother / grandma' },
    { id: 'c5w36', de: 'der/die Verwandte', pl: 'die Verwandten', en: 'relative' },
    { id: 'c5w37', de: 'das Baby', pl: 'die Babys', en: 'baby' },
    { id: 'c5w38', de: 'der Junge', pl: 'die Jungen', en: 'boy' },
    { id: 'c5w39', de: 'das Mädchen', pl: 'die Mädchen', en: 'girl' },
    { id: 'c5w40', de: 'der Mann / die Frau', en: 'man, husband / woman, wife' },
    { id: 'c5w41', de: 'ledig / verheiratet', en: 'single / married' },
    { id: 'c5w42', de: 'die Zeit', pl: 'die Zeiten', en: 'time' },
    { id: 'c5w43', de: 'Hast du morgen Zeit?', en: 'Are you free tomorrow?' },
    { id: 'c5w44', de: 'telefonieren', en: 'to phone' },
    { id: 'c5w45', de: 'Auf Wiederhören!', en: 'Goodbye! (on the phone)' },
    { id: 'c5w46', de: 'können (er kann)', en: 'can, to be able to' },
    { id: 'c5w47', de: 'müssen (er muss)', en: 'must, to have to' },
    { id: 'c5w48', de: 'wollen (er will)', en: 'to want to' },
    { id: 'c5w49', de: 'der Termin', pl: 'die Termine', en: 'appointment' },
    { id: 'c5w50', de: 'Ich hätte gern einen Termin.', en: 'I\'d like an appointment.' },
    { id: 'c5w51', de: 'Was kann ich für Sie tun?', en: 'What can I do for you?' },
    { id: 'c5w52', de: 'der Kalender', pl: 'die Kalender', en: 'calendar, diary' },
    { id: 'c5w53', de: 'die Besprechung', pl: 'die Besprechungen', en: 'meeting' },
    { id: 'c5w54', de: 'die Party', pl: 'die Partys', en: 'party' },
    { id: 'c5w55', de: 'pünktlich', en: 'on time' },
    { id: 'c5w56', de: 'zu spät kommen', en: 'to be late' },
    { id: 'c5w57', de: 'die Verspätung', pl: 'die Verspätungen', en: 'delay, lateness' },
    { id: 'c5w58', de: 'Es tut mir leid.', en: 'I\'m sorry.' },
    { id: 'c5w59', de: 'Entschuldigung! / Ich bitte um Entschuldigung.', en: 'Sorry! / I apologise.' },
    { id: 'c5w60', de: 'Kein Problem. / Macht nichts. / Schon gut.', en: 'No problem. / Never mind. / It\'s fine.' },
  ],

  grammar: [
    { title: 'Telling the time', html: `
      <b>Wie spät ist es? / Wie viel Uhr ist es?</b><br>
      <table><tr><th></th><th>informal (everyday)</th><th>official (radio, timetable)</th></tr>
      <tr><td>7:10</td><td>zehn nach sieben</td><td>sieben Uhr zehn</td></tr>
      <tr><td>7:15</td><td>Viertel nach sieben</td><td>sieben Uhr fünfzehn</td></tr>
      <tr><td>7:25</td><td>fünf vor halb acht</td><td>sieben Uhr fünfundzwanzig</td></tr>
      <tr><td>7:30</td><td><b>halb acht</b> (!)</td><td>sieben Uhr dreißig</td></tr>
      <tr><td>7:35</td><td>fünf nach halb acht</td><td>sieben Uhr fünfunddreißig</td></tr>
      <tr><td>7:45</td><td>Viertel vor acht</td><td>sieben Uhr fünfundvierzig</td></tr>
      <tr><td>14:45</td><td>Viertel vor drei</td><td>vierzehn Uhr fünfundvierzig</td></tr></table>
      <b>halb acht</b> = half <i>to</i> eight = 7:30. Informal time uses 1–12; official time uses 0–24.` },
    { title: 'am, um, von … bis', html: `
      <b>Wann?</b> <b>am</b> + day / part of day: am Montag, am Vormittag, am Wochenende · <b>um</b> + clock time: um drei Uhr, um Viertel nach vier<br>
      <b>Wie lange?</b> <b>von … bis</b>: von Montag bis Freitag, von 9 bis 17 Uhr` },
    { title: 'Possessive articles: mein, dein, sein …', html: `
      <table><tr><th></th><th>m / n</th><th>f / plural</th></tr>
      <tr><td>ich</td><td>mein</td><td>meine</td></tr><tr><td>du</td><td>dein</td><td>deine</td></tr>
      <tr><td>er / es</td><td>sein</td><td>seine</td></tr><tr><td>sie</td><td>ihr</td><td>ihre</td></tr>
      <tr><td>wir</td><td>unser</td><td>unsere</td></tr><tr><td>ihr</td><td>euer</td><td><b>eure</b></td></tr>
      <tr><td>sie / Sie</td><td>ihr / Ihr</td><td>ihre / Ihre</td></tr></table>
      Endings like <b>ein / kein</b>. Accusative masculine: mein<b>en</b> Vater, unser<b>en</b> Sohn.<br>
      <i>Mara hat einen Sohn. <b>Ihr</b> Sohn heißt Tim.</i> · <i>Jens hat eine Tochter. <b>Seine</b> Tochter heißt Lea.</i>` },
    { title: 'Modal verbs: können, müssen, wollen', html: `
      <table><tr><th></th><th>können</th><th>müssen</th><th>wollen</th></tr>
      <tr><td>ich</td><td><b>kann</b></td><td><b>muss</b></td><td><b>will</b></td></tr>
      <tr><td>du</td><td><b>kannst</b></td><td><b>musst</b></td><td><b>willst</b></td></tr>
      <tr><td>er/es/sie</td><td><b>kann</b></td><td><b>muss</b></td><td><b>will</b></td></tr>
      <tr><td>wir</td><td>können</td><td>müssen</td><td>wollen</td></tr>
      <tr><td>ihr</td><td>könnt</td><td>müsst</td><td>wollt</td></tr>
      <tr><td>sie/Sie</td><td>können</td><td>müssen</td><td>wollen</td></tr></table>
      ich and er/sie/es have <b>no ending</b> and the same form.` },
    { title: 'Sentence bracket (Satzklammer)', html: `
      The modal verb is in <b>position 2</b> (or 1 in a yes/no question); the <b>infinitive goes to the end</b>.<br>
      <i>Wir <b>können</b> heute nicht ins Kino <b>gehen</b>.</i><br>
      <i><b>Wollen</b> wir am Mittwoch zum Yoga <b>gehen</b>?</i>` },
  ],

  lessons: [
    // ------------------------------------------------------------ L1 Alltag (KB 1–3, ÜB 1–3)
    {
      id: 'c5-l1', title: 'Mein Alltag', sub: 'Daily routine', book: 'KB S. 54–55 · ÜB S. 58–59',
      words: ['c5w01', 'c5w02', 'c5w03', 'c5w04', 'c5w05', 'c5w06', 'c5w07', 'c5w08', 'c5w09', 'c5w10', 'c5w11', 'c5w12', 'c5w22'],
      items: [
        T('Der Tag', `Am Morgen dusche ich. Dann frühstücke ich und lese Nachrichten. Ich fahre in die Uni und lerne in der Bibliothek. Mittags gehe ich in die Mensa. Am Nachmittag besuche ich meine Oma. Am Abend treffe ich Freunde.<br><br>
          <b>treffen</b>: du triffst, er trifft · <b>schlafen</b>: du schläfst, er schläft`),
        { ref: 'KB 1a', t: 'match', q: 'What is he doing?', pairs: [['Er duscht.', 'he takes a shower'], ['Er frühstückt.', 'he has breakfast'], ['Er geht in die Mensa.', 'he goes to the canteen'], ['Er lernt in der Bibliothek.', 'he studies in the library'], ['Er besucht seine Oma.', 'he visits his grandma']], speakLeft: false },
        { ref: 'KB 1b', t: 'audio', src: 'kb/1-65.mp3', track: 'KB 1.65', q: 'Scene 6: what is Kaan doing?', opts: ['visiting his grandma', 'meeting Marie', 'studying in the library'], a: 0 },
        { ref: 'KB 1b', t: 'audio', src: 'kb/1-66.mp3', track: 'KB 1.66', q: 'Scene 7: what is happening?', opts: ['He meets Marie on a coffee break.', 'He has breakfast with his grandma.', 'He takes a shower.'], a: 0 },
        { ref: 'KB 1b', t: 'order', q: 'Tell the day in order', prompt: 'Start with the morning.', a: 'Am Morgen duscht Jan. Dann frühstückt er. Mittags isst er in der Mensa. Abends trifft er Freunde.', words: ['Am Morgen duscht Jan.', 'Dann frühstückt er.', 'Mittags isst er in der Mensa.', 'Abends trifft er Freunde.'] },
        { ref: 'KB 2a', t: 'audio', src: 'kb/1-67.mp3', track: 'KB 1.67', q: 'What does Kaan do first on Sunday?', opts: ['sleep long', 'play football', 'go to the cinema'], a: 0 },
        { ref: 'KB 2a', t: 'audio', src: 'kb/1-67.mp3', track: 'KB 1.67', q: 'What does he do at lunchtime?', opts: ['eat with his family', 'eat pizza', 'study'], a: 0 },
        { ref: 'KB 2a', t: 'audio', src: 'kb/1-67.mp3', track: 'KB 1.67', q: 'Which activity is NOT in his Sunday plan?', opts: ['visit grandma', 'play football in the park', 'meet friends in a café'], a: 0 },
        { ref: 'KB 2a', t: 'audio', src: 'kb/1-67.mp3', track: 'KB 1.67', q: 'What does he do with Marie?', opts: ['go for a walk, then the cinema', 'study together', 'have lunch'], a: 0 },
        { ref: 'KB 2b', t: 'cloze', q: 'Talk about Sunday', prompt: 'Am Sonntag ___ Jan lange. (schlafen)', a: ['schläft'] },
        { ref: 'KB 2b', t: 'cloze', q: 'Talk about Sunday', prompt: 'Am Nachmittag ___ er seine Freundin. (treffen)', a: ['trifft'] },
        { ref: 'KB 3a', t: 'mc', q: 'Is this a weekday or the weekend?', prompt: 'Um 7 Uhr trinke ich schnell einen Kaffee und fahre ins Büro. Um 17 Uhr bin ich wieder zu Hause.', opts: ['a weekday', 'the weekend'], a: 0 },
        { ref: 'KB 3b', t: 'type', q: 'Write about your Saturday (example)', prompt: 'Write: On Saturday I sleep long. Then I have breakfast with my family.', a: ['Am Samstag schlafe ich [lange|lang]. Dann frühstücke ich mit meiner Familie.', 'Ich schlafe am Samstag [lange|lang]. Dann frühstücke ich mit meiner Familie.'] },
        { ref: 'ÜB 1a', t: 'mc', q: 'Picture: a woman under the shower, in the morning. Which verb?', opts: ['duschen', 'schlafen', 'lernen'], a: 0 },
        { ref: 'ÜB 1a', t: 'mc', q: 'Picture: a woman in bed in the evening. Which verb?', opts: ['schlafen', 'frühstücken', 'besuchen'], a: 0 },
        { ref: 'ÜB 1b', t: 'type', q: 'Write a short report', prompt: 'In the morning Sara takes a shower and has breakfast.', a: ['[Am Morgen|Morgens] duscht Sara und [frühstückt|dann frühstückt sie|sie frühstückt].', 'Sara duscht [am Morgen|morgens] und [frühstückt|dann frühstückt sie|sie frühstückt].'] },
        { ref: 'ÜB 2a', t: 'match', q: 'What goes together?', pairs: [['Zeitung', 'lesen'], ['Fußball', 'spielen'], ['Freunde', 'treffen'], ['ins Kino', 'gehen'], ['in die Uni', 'fahren']] },
        { ref: 'ÜB 2b', t: 'cloze', q: 'Complete the text', prompt: 'Am Sonntag ___ (besuchen) Ali seine Großeltern. Dann ___ (spielen) er Tennis.', a: ['besucht, spielt', 'besucht spielt'], ph: 'zwei Verben, mit Komma …' },
        { ref: 'ÜB 2b', t: 'cloze', q: 'Complete the text', prompt: 'Am Abend ___ (essen) er mit Freunden Pizza.', a: ['isst'] },
        { ref: 'ÜB 2c', t: 'mc', q: 'When do people usually do this?', prompt: 'schlafen', opts: ['nachts', 'mittags', 'vormittags'], a: 0 },
        { ref: 'ÜB 2c', t: 'mc', q: 'When do people usually do this?', prompt: 'frühstücken', opts: ['morgens', 'abends', 'nachts'], a: 0 },
        { ref: 'ÜB 2d', t: 'type', q: 'Compare (example)', prompt: 'Write: Tom jogs in the morning, I jog in the evening.', a: ['Tom joggt [morgens|am Morgen], [ich jogge|und ich jogge|aber ich jogge] [abends|am Abend].', '[Morgens|Am Morgen] joggt Tom, [abends|am Abend] jogge ich.'] },
        { ref: 'ÜB 3', t: 'type', q: 'Ask and answer', prompt: 'Ask: When does Nina work? (Wann …?)', a: ['Wann arbeitet Nina?'] },
        { t: 'speak', q: 'Say it out loud', a: 'Am Morgen dusche ich und dann frühstücke ich.' },
      ],
    },
    // ------------------------------------------------------------ L2 Uhrzeit (KB 4–6, ÜB 4–6)
    {
      id: 'c5-l2', title: 'Wie spät ist es?', sub: 'Telling the time', book: 'KB S. 56 · ÜB S. 59',
      words: ['c5w13', 'c5w14', 'c5w15', 'c5w16', 'c5w17', 'c5w18', 'c5w19', 'c5w20', 'c5w21'],
      items: [
        T('Die Uhrzeit', `<b>Wie spät ist es?</b> – Es ist …<br>
          7:05 fünf nach sieben · 7:15 Viertel nach sieben · 7:20 zwanzig nach sieben · 7:25 fünf vor halb acht · <b>7:30 halb acht</b> · 7:35 fünf nach halb acht · 7:45 Viertel vor acht · 7:58 kurz vor acht<br><br>
          Official: <i>Es ist vierzehn Uhr fünfundvierzig.</i> (14:45) · <b>Wann?</b> – <b>Um</b> Viertel vor drei.`),
        { ref: 'KB 4a', t: 'audio', src: 'kb/1-68.mp3', track: 'KB 1.68', q: 'Conversation 1: what time is it?', opts: ['6:30', '7:30', '6:00'], a: 0 },
        { ref: 'KB 4a', t: 'audio', src: 'kb/1-69.mp3', track: 'KB 1.69', q: 'Conversation 2: what time is it now?', opts: ['1:55', '2:05', '3:30'], a: 0 },
        { ref: 'KB 4a', t: 'audio', src: 'kb/1-70.mp3', track: 'KB 1.70', q: 'Conversation 3: what time is it now?', opts: ['9:10', '9:15', '8:50'], a: 0 },
        { ref: 'KB 4a', t: 'audio', src: 'kb/1-71.mp3', track: 'KB 1.71', q: 'Conversation 4: what time is it?', opts: ['7:40', '8:20', '7:20'], a: 0 },
        { ref: 'KB 4b', t: 'mc', q: 'Which time is it?', prompt: 'zwanzig vor acht', opts: ['7:40', '8:20', '7:20'], a: 0 },
        { ref: 'KB 4b', t: 'mc', q: 'Which time is it?', prompt: 'halb sieben', opts: ['6:30', '7:30', '6:50'], a: 0, tip: 'halb sieben = half way to seven = 6:30.' },
        { ref: 'KB 4b', t: 'mc', q: 'Which time is it?', prompt: 'fünf vor zwei', opts: ['1:55', '2:05', '2:55'], a: 0 },
        { ref: 'KB 5a', t: 'type', q: 'Wie spät ist es? (informal)', prompt: '8:15', a: ['Viertel nach acht', 'Es ist Viertel nach acht.'] },
        { ref: 'KB 5a', t: 'type', q: 'Wie spät ist es? (informal)', prompt: '4:30', a: ['halb fünf', 'Es ist halb fünf.'] },
        { ref: 'KB 5a', t: 'type', q: 'Wie spät ist es? (informal)', prompt: '10:45', a: ['Viertel vor elf', 'Es ist Viertel vor elf.'] },
        { ref: 'KB 5a', t: 'type', q: 'Wie spät ist es? (informal)', prompt: '2:25', a: ['fünf vor halb drei', 'Es ist fünf vor halb drei.'] },
        { ref: 'KB 5b', t: 'audio', src: 'kb/1-73.mp3', track: 'KB 1.73', type: 'type', q: 'Message 2: when is the appointment? (00:00)', a: ['16:45', '16.45'], ph: '00:00' },
        { ref: 'KB 5b', t: 'audio', src: 'kb/1-74.mp3', track: 'KB 1.74', type: 'type', q: 'Conversation 3: when is the evening course? (00:00)', a: ['18:30', '18.30'], ph: '00:00' },
        { ref: 'KB 5b', t: 'audio', src: 'kb/1-75.mp3', track: 'KB 1.75', type: 'type', q: 'Conversation 4: when is the crime film on TV? (00:00)', a: ['20:15', '20.15'], ph: '00:00' },
        { ref: 'KB 5b', t: 'audio', src: 'kb/1-76.mp3', track: 'KB 1.76', type: 'type', q: 'Conversation 5: when does the bus leave? (00:00)', a: ['21:53', '21.53'], ph: '00:00' },
        { ref: 'KB 5b', t: 'type', q: 'Official time: write in digits', prompt: 'achtzehn Uhr zwanzig', a: ['18:20', '18.20'], ph: '00:00' },
        { ref: 'KB 5c', t: 'mc', q: 'In German, "halb neun" is …', opts: ['8:30', '9:30', '9:00'], a: 0 },
        { ref: 'KB 6', t: 'type', q: 'Answer the question', prompt: 'Wann frühstückst du? (7:15)', a: ['[Ich frühstücke |]um [Viertel nach sieben|7:15|7.15|7:15 Uhr|7.15 Uhr|sieben Uhr fünfzehn].'] },
        { ref: 'ÜB 4a', t: 'match', q: 'Part of day ↔ time', pairs: [['morgens', '6–9 Uhr'], ['vormittags', '9–12 Uhr'], ['mittags', '12–14 Uhr'], ['nachmittags', '14–18 Uhr'], ['abends', '18–22 Uhr']] },
        { ref: 'ÜB 4b', t: 'mc', q: 'Which time?', prompt: 'Es ist Viertel vor zwölf.', opts: ['11:45', '12:15', '11:15'], a: 0 },
        { ref: 'ÜB 4b', t: 'mc', q: 'Which time?', prompt: 'Es ist halb zwölf.', opts: ['12:30', '11:30', '11:50'], a: 1 },
        { ref: 'ÜB 4b', t: 'mc', q: 'Which time?', prompt: 'Es ist zehn vor eins.', opts: ['12:50', '1:10', '12:10'], a: 0 },
        { ref: 'ÜB 5a', t: 'audio', src: 'ub/1-48.mp3', track: 'ÜB 1.48', q: 'Time 1: which do you hear?', opts: ['14:00', '04:10'], a: 0 },
        { ref: 'ÜB 5a', t: 'audio', src: 'ub/1-48.mp3', track: 'ÜB 1.48', q: 'Time 2: which do you hear?', opts: ['10:07', '06:50'], a: 0 },
        { ref: 'ÜB 5a', t: 'audio', src: 'ub/1-48.mp3', track: 'ÜB 1.48', q: 'Time 3: which do you hear?', opts: ['15:45', '04:15'], a: 0 },
        { ref: 'ÜB 5a', t: 'audio', src: 'ub/1-48.mp3', track: 'ÜB 1.48', q: 'Time 4: which do you hear?', opts: ['11:30', '12:30'], a: 0 },
        { ref: 'ÜB 5a', t: 'audio', src: 'ub/1-48.mp3', track: 'ÜB 1.48', q: 'Time 5: which do you hear?', opts: ['09:14', '14:09'], a: 0 },
        { ref: 'ÜB 5b', t: 'type', q: 'Write the time: informal and official', prompt: '9:45 (in the morning) – informal', a: ['Viertel vor zehn'] },
        { ref: 'ÜB 5b', t: 'type', q: 'Write the time: informal and official', prompt: '21:45 – official', a: ['einundzwanzig Uhr fünfundvierzig'] },
        { ref: 'ÜB 6', t: 'audio', src: 'ub/1-49.mp3', track: 'ÜB 1.49', q: 'When does Eva go to the gym?', opts: ['at 9', 'at 12:30', 'at 4'], a: 0 },
        { ref: 'ÜB 6', t: 'audio', src: 'ub/1-49.mp3', track: 'ÜB 1.49', q: 'When does she visit Marie?', opts: ['at 12:30', 'at 9', 'at 6:15'], a: 0 },
        { ref: 'ÜB 6', t: 'audio', src: 'ub/1-49.mp3', track: 'ÜB 1.49', q: 'When is her tennis course?', opts: ['at 4', 'at 6:15', 'at 7:45'], a: 0 },
        { ref: 'ÜB 6', t: 'audio', src: 'ub/1-49.mp3', track: 'ÜB 1.49', q: 'When does she meet Sarah for pizza?', opts: ['at 6:15', 'at 7:45', 'at 4'], a: 0 },
        { ref: 'ÜB 6', t: 'audio', src: 'ub/1-49.mp3', track: 'ÜB 1.49', q: 'When does the film start?', opts: ['at 7:45', 'at 8:15', 'at 6:15'], a: 0 },
        { t: 'speak', q: 'Say it out loud', a: 'Es ist Viertel nach drei.' },
      ],
    },
    // ------------------------------------------------------------ L3 Familie und Termine (KB 7–9, ÜB 7–9)
    {
      id: 'c5-l3', title: 'Familie und Termine', sub: 'am, um, von … bis · family words', book: 'KB S. 57 · ÜB S. 60–62',
      words: ['c5w23', 'c5w24', 'c5w25', 'c5w26', 'c5w27', 'c5w28', 'c5w29', 'c5w30', 'c5w31', 'c5w32', 'c5w33', 'c5w34', 'c5w35', 'c5w36', 'c5w37', 'c5w38', 'c5w39', 'c5w40', 'c5w41'],
      items: [
        T('am / um / von … bis · Familie', `<b>Wann?</b> am Montag, am Vormittag · um 9 Uhr, um Viertel nach vier<br>
          <b>Wie lange?</b> von Montag bis Freitag · von 9 bis 17 Uhr<br><br>
          die Eltern: der Vater + die Mutter · die Kinder: der Sohn + die Tochter · die Geschwister: der Bruder + die Schwester · die Großeltern: der Opa + die Oma`),
        { ref: 'KB 7a', t: 'mc', q: 'Read the calendar', prompt: 'Familie Yilmaz – Kalender\nVater: Sa–Mo in Wien\nMutter: Fr 8:00–16:00 Arbeit\nSohn: Mo 17:30 Fußball\n\nWo ist der Vater?', opts: ['von Samstag bis Montag in Wien', 'am Freitag in Wien', 'um 17:30 in Wien'], a: 0 },
        { ref: 'KB 7a', t: 'cloze', q: 'Same calendar', prompt: 'Die Mutter arbeitet ___ Freitag ___ 8 ___ 16 Uhr.', a: ['am, von, bis', 'am von bis'], ph: 'drei Wörter, mit Komma …' },
        { ref: 'KB 7b', t: 'audio', src: 'kb/1-77.mp3', track: 'KB 1.77', q: 'Who is Mara Dobart calling?', opts: ['the music school', 'the doctor', 'the football club'], a: 0 },
        { ref: 'KB 7b', t: 'audio', src: 'kb/1-77.mp3', track: 'KB 1.77', q: "Why can't Lena come?", opts: ['She is ill.', 'She is at school until 6 pm.', 'She has a test.'], a: 0 },
        { ref: 'KB 7b', t: 'audio', src: 'kb/1-77.mp3', track: 'KB 1.77', q: "Why can't Florian come on Tuesday?", opts: ['His class has a project until 6 pm.', 'He is ill.', 'He has football.'], a: 0 },
        { ref: 'KB 7b', t: 'match', q: 'Family pairs', pairs: [['der Vater', 'die Mutter'], ['der Sohn', 'die Tochter'], ['der Bruder', 'die Schwester'], ['der Opa', 'die Oma']] },
        { ref: 'KB 8a', t: 'cloze', q: 'Complete the text', prompt: 'Ich habe zwei Kinder. ___ Sohn heißt Emil. (my)', a: ['Mein'] },
        { ref: 'KB 8a', t: 'cloze', q: 'Complete the text', prompt: '___ Tochter ist 10 Jahre alt. (my)', a: ['Meine'] },
        { ref: 'KB 8a', t: 'cloze', q: 'Complete the text', prompt: 'Am Wochenende besuche ich oft ___ Bruder. (my)', a: ['meinen'] },
        { ref: 'KB 8b', t: 'type', q: 'Write about your (fantasy) family (example)', prompt: 'Write: My brother is called Raj. He is single.', a: ['Mein Bruder heißt Raj[. Er| und er| und] ist ledig.'] },
        { ref: 'KB 9', t: 'audio', src: 'kb/1-78.mp3', track: 'KB 1.78', q: 'Listen. In which word does the r sound like "a"?', opts: ['Tochter', 'treffen', 'krank'], a: 0 },
        { ref: 'KB 9', t: 'mc', q: '"-r" or "-er" at the END of a word sounds like …', opts: ['a (a weak "a" sound)', 'a strong rolled r', 'it is silent'], a: 0 },
        { ref: 'ÜB 7a', t: 'mc', q: 'am or um?', prompt: 'Hast du ___ Nachmittag Zeit?', opts: ['am', 'um'], a: 0 },
        { ref: 'ÜB 7a', t: 'mc', q: 'am or um?', prompt: 'Der Film beginnt ___ 20 Uhr.', opts: ['am', 'um'], a: 1 },
        { ref: 'ÜB 7a', t: 'mc', q: 'am or um?', prompt: 'Wir treffen uns ___ halb acht.', opts: ['am', 'um'], a: 1 },
        { ref: 'ÜB 7b', t: 'cloze', q: 'am, um, von … bis', prompt: 'Herr Klein ist ___ Montag ___ Mittwoch in Basel.', a: ['von, bis', 'von bis'], ph: 'zwei Wörter, mit Komma …' },
        { ref: 'ÜB 7b', t: 'cloze', q: 'am, um, von … bis', prompt: '___ Freitag hat er ___ 15 Uhr einen Termin.', a: ['Am, um', 'Am um'], ph: 'zwei Wörter, mit Komma …' },
        { ref: 'ÜB 7c', t: 'type', q: 'Read the diary and answer', prompt: 'Mittwoch: 18:00 Yoga\n\nWann macht Tina Yoga?', a: ['[Tina macht |Sie macht |]am Mittwoch um [18|18:00|18.00|achtzehn|sechs|6] Uhr[| Yoga].'] },
        { ref: 'ÜB 7d', t: 'type', q: 'Write about your week (example)', prompt: 'Write: On Monday I meet Ana at 7 o\'clock.', a: ['Am Montag treffe ich [Ana um [7|sieben|19][ Uhr|]|um [7|sieben|19][ Uhr|] Ana].', 'Ich treffe [Ana am Montag|am Montag Ana] um [7|sieben|19] Uhr.'] },
        { ref: 'ÜB 8a', t: 'cloze', q: 'Family words', prompt: 'der Großvater / der Opa – die Großmutter / die ___', a: ['Oma'] },
        { ref: 'ÜB 8b', t: 'match', q: 'Who is who?', pairs: [['das Baby', 'about 6 months old'], ['das Mädchen', 'a girl, 7 years old'], ['der Junge', 'a boy, 8 years old'], ['der Mann', 'an adult man']], speakLeft: false },
        { ref: 'ÜB 8c', t: 'mc', q: 'Accusative: which form?', prompt: 'Ich besuche ___ Bruder.', opts: ['mein', 'meine', 'meinen'], a: 2 },
        { ref: 'ÜB 8d', t: 'mc', q: 'Which is right?', prompt: '___ Schwester wohnt in Leipzig.', opts: ['Mein', 'Meine', 'Meinen'], a: 1 },
        { ref: 'ÜB 8d', t: 'mc', q: 'Which is right?', prompt: 'Ich liebe ___ Kinder.', opts: ['mein', 'meine', 'meinen'], a: 1 },
        { ref: 'ÜB 8e', t: 'cloze', q: 'mein in the right form', prompt: 'Ich wohne in Graz. ___ Eltern leben in Linz. Ich besuche ___ Eltern oft.', a: ['Meine, meine', 'Meine meine'], ph: 'zwei Wörter, mit Komma …' },
        { ref: 'ÜB 9a', t: 'mc', q: 'Listen to the END of the word. Do you hear r or a?', say: 'Mutter', prompt: 'Mutter', opts: ['a', 'r'], a: 0 },
        { ref: 'ÜB 9a', t: 'mc', q: 'Listen. How does the r sound here?', say: 'fragen', prompt: 'fragen', opts: ['a', 'r'], a: 1 },
        { ref: 'ÜB 9b', t: 'audio', src: 'ub/1-50.mp3', track: 'ÜB 1.50', q: 'Check: in "Kalender", do you hear r or a at the end?', opts: ['a', 'r'], a: 0 },
        { t: 'speak', q: 'Say it out loud', a: 'Meine Schwester und mein Bruder wohnen in Berlin.' },
      ],
    },
    // ------------------------------------------------------------ L4 Possessivartikel (KB 10, ÜB 10)
    {
      id: 'c5-l4', title: 'Unsere Homepage', sub: 'Possessive articles: sein, ihr, unser, euer', book: 'KB S. 58 · ÜB S. 62–63',
      words: [],
      items: [
        T('sein or ihr?', `<b>sein</b> = his/its · <b>ihr</b> = her/their · <b>Ihr</b> = your (formal)<br>
          <i>Ben und <b>sein</b> Fahrrad. Lea und <b>ihre</b> Katze. Die Kinder und <b>ihr</b> Hund.</i><br>
          <i>Wir und <b>unser</b> Haus. Ihr und <b>euer</b> Garten – <b>eure</b> Katze (euer loses its e).</i>`),
        { ref: 'KB 10a', t: 'mc', q: 'Photo: a girl with her violin. Which caption?', opts: ['Emma und ihre Geige.', 'Emma und seine Geige.', 'Emma und ihr Geige.'], a: 0 },
        { ref: 'KB 10a', t: 'mc', q: 'Photo: Paul with his motorbike. Which caption?', opts: ['Paul und sein Motorrad.', 'Paul und ihr Motorrad.', 'Paul und seine Motorrad.'], a: 0 },
        { ref: 'KB 10b', t: 'cloze', q: 'Guestbook: possessive article', prompt: 'Hallo Tim und Sara, ___ Katze ist so süß! (your, ihr)', a: ['eure'] },
        { ref: 'KB 10b', t: 'cloze', q: 'Guestbook: possessive article', prompt: 'Ich habe einen Hund. ___ Hund heißt Bello. (my)', a: ['Mein'] },
        { ref: 'KB 10b', t: 'cloze', q: 'Complete the table', prompt: 'wir → ___ / unsere', a: ['unser'] },
        { ref: 'KB 10c', t: 'type', q: 'Card game: pronoun + noun', prompt: 'sie (she) + das Buch', a: ['[Das ist |]ihr Buch.'] },
        { ref: 'KB 10c', t: 'type', q: 'Card game: pronoun + noun', prompt: 'wir + die Wohnung', a: ['[Das ist |]unsere Wohnung.'] },
        { ref: 'ÜB 10a', t: 'mc', q: 'Compare: "Rosi has a son. ___ son is Noah."', opts: ['Ihr Sohn', 'Sein Sohn'], a: 0, tip: 'German chooses by the OWNER: Rosi (she) → ihr.' },
        { ref: 'ÜB 10b', t: 'mc', q: 'Which form?', prompt: 'Das sind Anna und Tom. ___ Kinder gehen in die Schule.', opts: ['Ihre', 'Seine'], a: 0 },
        { ref: 'ÜB 10b', t: 'mc', q: 'Which form?', prompt: 'Lukas hat einen Laptop. ___ Laptop ist neu.', opts: ['Ihr', 'Sein'], a: 1 },
        { ref: 'ÜB 10c', t: 'cloze', q: 'Complete', prompt: '○ Ist das ___ Hund, Frau Wolf? ● Nein, das ist nicht mein Hund.', a: ['Ihr'] },
        { ref: 'ÜB 10d', t: 'cloze', q: 'Ending where necessary (type - for none)', prompt: 'Wir besuchen unser___ Großeltern.', a: ['e', 'unsere'], ph: 'Endung oder - …' },
        { ref: 'ÜB 10d', t: 'cloze', q: 'Ending where necessary (type - for none)', prompt: 'Siehst du mein___ Schlüssel? (Singular)', a: ['en', 'meinen'], ph: 'Endung oder - …' },
        { ref: 'ÜB 10d', t: 'cloze', q: 'Ending where necessary (type - for none)', prompt: 'Ist das dein___ Fahrrad?', a: ['-', 'dein'], ph: 'Endung oder - …' },
        { ref: 'ÜB 10e', t: 'cloze', q: 'Possessive article in the right form', prompt: 'Jonas, wo ist ___ Jacke? (your, du)', a: ['deine'] },
        { ref: 'ÜB 10e', t: 'cloze', q: 'Possessive article in the right form', prompt: 'Herr Roth, haben Sie ___ Pass? (your, Sie)', a: ['Ihren'] },
      ],
    },
    // ------------------------------------------------------------ L5 Verabredung (KB 11–12, ÜB 11–12)
    {
      id: 'c5-l5', title: 'Die Verabredung', sub: 'können, müssen, wollen', book: 'KB S. 59 · ÜB S. 64–65',
      words: ['c5w42', 'c5w43', 'c5w46', 'c5w47', 'c5w48', 'c5w54'],
      items: [
        T('Modalverben', `<b>können</b> (can) · <b>müssen</b> (must, have to) · <b>wollen</b> (want to)<br>
          ich kann / muss / will · du kannst / musst / willst · er kann / muss / will · wir können / müssen / wollen · ihr könnt / müsst / wollt<br><br>
          Sentence bracket: <i>Ich <b>muss</b> heute <b>arbeiten</b>.</i> · <i><b>Willst</b> du ins Kino <b>gehen</b>?</i>`),
        { ref: 'KB 11a', t: 'mc', q: 'Read the e-mail', prompt: 'Hallo Sven,\nich kann am Freitag leider nicht kommen. Ich muss bis 20 Uhr arbeiten. Und am Samstag wollen meine Eltern zu Besuch kommen. Können wir am Sonntag zusammen joggen?\nViele Grüße, Lara\n\nWhy can\'t Lara come on Friday?', opts: ['She has to work until 8 pm.', 'Her parents are visiting.', 'She wants to go jogging.'], a: 0 },
        { ref: 'KB 11a', t: 'mc', q: 'Same e-mail: which word is a modal verb?', prompt: 'Ich muss bis 20 Uhr arbeiten.', opts: ['muss', 'arbeiten', 'bis'], a: 0 },
        { ref: 'KB 11b', t: 'mc', q: 'What does Lara want to do on Sunday?', prompt: 'Können wir am Sonntag zusammen joggen?', opts: ['go jogging with Sven', 'work', 'visit her parents'], a: 0 },
        { ref: 'KB 11c', t: 'cloze', q: 'Modal verb in the right form', prompt: 'Ich ___ (müssen) bis 18 Uhr arbeiten.', a: ['muss'] },
        { ref: 'KB 11c', t: 'cloze', q: 'Modal verb in the right form', prompt: '___ (können) du am Freitag kommen?', a: ['Kannst'] },
        { ref: 'KB 11c', t: 'cloze', q: 'Modal verb in the right form', prompt: '___ (wollen) ihr ins Kino gehen?', a: ['Wollt'] },
        { ref: 'KB 12', t: 'audio', src: 'kb/1-79.mp3', track: 'KB 1.79', q: "Why can't she meet tomorrow?", opts: ['She has to work.', 'She has to study.', 'She visits her parents.'], a: 0 },
        { ref: 'KB 12', t: 'audio', src: 'kb/1-79.mp3', track: 'KB 1.79', q: 'What do they plan, and when?', opts: ['cinema, Tuesday 7:30', 'café, Tuesday 8:30', 'cinema, tomorrow 7:30'], a: 0 },
        { ref: 'KB 12', t: 'order', q: 'Put the dialogue in order', prompt: 'Tap the lines in the right order.', a: 'Hast du morgen Zeit? Tut mir leid. Morgen muss ich lernen. Und am Donnerstag? Das geht. Wir können ins Café gehen.', words: ['Hast du morgen Zeit?', 'Tut mir leid. Morgen muss ich lernen.', 'Und am Donnerstag?', 'Das geht.', 'Wir können ins Café gehen.'] },
        { ref: 'ÜB 11a', t: 'cloze', q: 'muss, kannst, will or wollen?', prompt: 'Der Kühlschrank ist leer. Ich ___ leider einkaufen gehen.', a: ['muss'] },
        { ref: 'ÜB 11a', t: 'cloze', q: 'muss, kannst, will or wollen?', prompt: 'Super, du ___ schon gut tanzen!', a: ['kannst'] },
        { ref: 'ÜB 11b', t: 'cloze', q: 'Complete the table', prompt: 'können: ich ___', a: ['kann'] },
        { ref: 'ÜB 11b', t: 'cloze', q: 'Complete the table', prompt: 'wollen: wir ___', a: ['wollen'] },
        { ref: 'ÜB 11b', t: 'cloze', q: 'Complete the table', prompt: 'müssen: ihr ___', a: ['müsst'] },
        { ref: 'ÜB 11c', t: 'cloze', q: 'Right form', prompt: 'Mein Bruder ___ (wollen) Fußball spielen.', a: ['will'] },
        { ref: 'ÜB 11d', t: 'order', q: 'Write the sentence, start with the time', prompt: 'morgen / müssen / fahren / sie / nach Bremen', a: 'Morgen muss sie nach Bremen fahren.', words: ['Morgen', 'muss', 'sie', 'nach', 'Bremen', 'fahren.'] },
        { ref: 'ÜB 11d', t: 'order', q: 'Write the sentence', prompt: 'Lisa / wollen / heute / Sport / machen', a: 'Lisa will heute Sport machen.', alt: ['Heute will Lisa Sport machen.'], words: ['Lisa', 'will', 'heute', 'Sport', 'machen.'], extra: ['wollen'] },
        { ref: 'ÜB 11e', t: 'cloze', q: 'wollen, müssen or können?', prompt: '○ ___ wir heute kochen? ● Nein, ich muss noch arbeiten.', a: ['Wollen', 'Können'] },
        { ref: 'ÜB 11f', t: 'type', q: 'Write about yourself (example)', prompt: 'Write: On Monday I have to work. At the weekend I can sleep long.', a: ['[Am Montag muss ich|Ich muss am Montag] arbeiten. [Am Wochenende kann ich|Ich kann am Wochenende] [lange|lang] schlafen.', 'Am Montag muss ich arbeiten, aber am Wochenende kann ich [lange|lang] schlafen.'] },
        { ref: 'ÜB 12a', t: 'cloze', q: 'Complete the dialogue', prompt: '○ Hast du morgen ___? ● Tut mir ___. Morgen muss ich zum Arzt gehen.', a: ['Zeit, leid', 'Zeit leid'], ph: 'zwei Wörter, mit Komma …' },
        { ref: 'ÜB 12a', t: 'cloze', q: 'Complete the dialogue', prompt: '○ Wir können ins Café gehen. ● Gute ___!', a: ['Idee'] },
        { t: 'speak', q: 'Say it out loud', a: 'Wollen wir am Samstag ins Kino gehen?' },
      ],
    },
    // ------------------------------------------------------------ L6 Termin (KB 13–14, ÜB 13–14)
    {
      id: 'c5-l6', title: 'Kann ich einen Termin haben?', sub: 'Making an appointment on the phone', book: 'KB S. 60 · ÜB S. 66',
      words: ['c5w44', 'c5w45', 'c5w49', 'c5w50', 'c5w51', 'c5w52'],
      items: [
        T('Einen Termin vereinbaren', `○ Praxis Dr. Berg, guten Tag. Was kann ich für Sie tun?<br>
          ● Guten Tag, hier ist … <b>Ich hätte gern einen Termin.</b><br>
          ○ <b>Können Sie</b> am Montag um 9 Uhr <b>kommen?</b> ● Nein, da kann ich leider nicht. <b>Geht es</b> am Dienstag?<br>
          ○ Ja, das geht. ● Vielen Dank. <b>Auf Wiederhören!</b><br><br>
          Polite: <i>Ich will einen Termin!</i> 🙁 · <i>Kann ich bitte einen Termin haben?</i> 🙂 · <i>Ich hätte gern einen Termin.</i> 🙂🙂`),
        { ref: 'KB 13a', t: 'audio', src: 'kb/1-80.mp3', track: 'KB 1.80', q: "Why can't she come on Friday?", opts: ['She has to work.', 'Nothing is free.', 'She is ill.'], a: 0 },
        { ref: 'KB 13a', t: 'audio', src: 'kb/1-80.mp3', track: 'KB 1.80', q: 'When is the appointment in the end?', opts: ['Wednesday 11:30', 'Friday 10:45', 'Monday 11:30'], a: 0 },
        { ref: 'KB 13a', t: 'order', q: 'Put the phone call in order', prompt: 'Tap the lines in the right order.', a: 'Praxis Dr. Berg, was kann ich für Sie tun? Ich hätte gern einen Termin. Können Sie am Montag um 9 Uhr kommen? Ja, das geht. Vielen Dank.', words: ['Praxis Dr. Berg, was kann ich für Sie tun?', 'Ich hätte gern einen Termin.', 'Können Sie am Montag um 9 Uhr kommen?', 'Ja, das geht. Vielen Dank.'] },
        { ref: 'KB 13b', t: 'mc', q: 'Which is the most polite?', opts: ['Ich hätte gern einen Termin.', 'Ich will einen Termin!', 'Termin, bitte!'], a: 0 },
        { ref: 'KB 13', t: 'audio', src: 'kb/1-81.mp3', track: 'KB 1.81', q: 'Gut gesagt: which sentence is NOT polite?', opts: ['Ich will einen Termin.', 'Ich hätte gern einen Termin.', 'Kann ich bitte einen Termin haben?'], a: 0 },
        { ref: 'KB 14', t: 'mc', q: 'Role card: hairdresser – free today only at 1 pm. The customer asks "Haben Sie heute einen Termin frei?" You say:', opts: ['Ja, heute um 13 Uhr.', 'Nein, heute nicht.', 'Am Montag um 9 Uhr.'], a: 0 },
        { ref: 'KB 14', t: 'type', q: 'Say no and suggest another time', prompt: 'Not today – but tomorrow at 10?\n● …', a: ['Nein, heute [geht es leider nicht|leider nicht|geht es nicht|geht das leider nicht], aber morgen um [10|zehn] Uhr.', '[Nein, |]heute [leider nicht|geht es leider nicht|geht das leider nicht][, aber|. Geht es|. Können Sie] morgen um [10|zehn] Uhr[| kommen]?'] },
        { ref: 'ÜB 13a', t: 'mc', q: 'Who says it: patient or practice?', prompt: 'Was kann ich für Sie tun?', opts: ['the practice', 'the patient'], a: 0 },
        { ref: 'ÜB 13a', t: 'mc', q: 'Who says it: patient or practice?', prompt: 'Ich hätte gern einen Termin.', opts: ['the practice', 'the patient'], a: 1 },
        { ref: 'ÜB 13b', t: 'audio', src: 'ub/1-51.mp3', track: 'ÜB 1.51', q: "Check: when is Frau Wolf's appointment?", opts: ['Wednesday at 10', 'today at 10', 'Wednesday at 11'], a: 0 },
        { ref: 'ÜB 14', t: 'audio', src: 'ub/1-52.mp3', track: 'ÜB 1.52', q: 'Listen to Frau Keller. In the end, what time is the appointment?', opts: ['9:30', '10:00', '14:30'], a: 0 },
        { ref: 'ÜB 14', t: 'type', q: 'Your diary: Thursday free after 18:00. The practice asks: "Geht es am Donnerstag um 18:30 Uhr?"', prompt: '● …', a: ['Ja, das [geht|passt][| gut][.|. Vielen Dank.|. Danke.]', 'Ja, gern.', 'Ja, da kann ich.'] },
        { t: 'speak', q: 'Say it out loud', a: 'Guten Tag, ich hätte gern einen Termin.' },
      ],
    },
    // ------------------------------------------------------------ L7 Pünktlichkeit (KB 15, ÜB 15)
    {
      id: 'c5-l7', title: 'Pünktlichkeit?', sub: 'Apologising for being late', book: 'KB S. 61 · ÜB S. 66',
      words: ['c5w53', 'c5w55', 'c5w56', 'c5w57', 'c5w58', 'c5w59', 'c5w60'],
      items: [
        T('Zu spät!', `Apologise: <b>Entschuldigung, bitte.</b> · <b>Bitte entschuldigen Sie.</b> · <b>Ich bitte um Entschuldigung.</b> · <b>Es tut mir leid, ich bin zu spät.</b><br>
          React: <b>Schon gut.</b> · <b>Kein Problem.</b> · <b>Macht nichts.</b> · <b>Das nächste Mal bitte pünktlich!</b><br><br>
          60 Sekunden = 1 Minute · 30 Minuten = eine halbe Stunde`),
        { ref: 'KB 15a', t: 'mc', q: 'You have a doctor\'s appointment at 10:45. Is 30 minutes late OK?', opts: ['No – that is a problem.', 'Yes, no problem.'], a: 0 },
        { ref: 'KB 15a', t: 'mc', q: 'Friends meet in a bar at 8 pm. You come at 8:15. Is that OK?', opts: ['Usually no problem.', 'A big problem.'], a: 0 },
        { ref: 'KB 15b', t: 'audio', src: 'kb/1-82.mp3', track: 'KB 1.82', q: '1 Doctor: how late is Herr Spiegel?', opts: ['5 minutes', '15 minutes', '30 minutes'], a: 0 },
        { ref: 'KB 15b', t: 'audio', src: 'kb/1-83.mp3', track: 'KB 1.83', q: '2 Bar: how late is Pia, and is it a problem?', opts: ['15 minutes – no problem', '15 minutes – a problem', '5 minutes – no problem'], a: 0 },
        { ref: 'KB 15b', t: 'audio', src: 'kb/1-84.mp3', track: 'KB 1.84', q: '3 Company: how long do they wait for Frau Moser?', opts: ['10 minutes', '15 minutes', 'an hour'], a: 0 },
        { ref: 'KB 15b', t: 'audio', src: 'kb/1-85.mp3', track: 'KB 1.85', q: '4 Dinner: how late is Leo?', opts: ['half an hour', '10 minutes', 'an hour'], a: 0 },
        { ref: 'KB 15c', t: 'mc', q: 'B comes late. What does B say?', opts: ['Es tut mir leid, ich bin zu spät.', 'Kein Problem.', 'Macht nichts.'], a: 0 },
        { ref: 'KB 15c', t: 'mc', q: 'A waited. What can A say?', opts: ['Schon gut.', 'Ich bitte um Entschuldigung.', 'Bitte entschuldigen Sie.'], a: 0 },
        { ref: 'KB 15d', t: 'speak', q: 'You are late for a meeting. Apologise', a: 'Entschuldigung, ich bin zu spät.' },
        { ref: 'ÜB 15', t: 'order', q: 'Make the sentence', prompt: 'bitte / ich / Entschuldigung / um', a: 'Ich bitte um Entschuldigung.', words: ['Ich', 'bitte', 'um', 'Entschuldigung.'] },
        { ref: 'ÜB 15', t: 'order', q: 'Make the sentence', prompt: 'leid / tut / mir / es', a: 'Es tut mir leid.', words: ['Es', 'tut', 'mir', 'leid.'] },
        { ref: 'ÜB 15', t: 'mc', q: '"Macht nichts." – who says it?', opts: ['the person who waited', 'the person who is late'], a: 0 },
      ],
    },
    // ------------------------------------------------------------ L8 Das kann ich (ÜB R1–R3)
    {
      id: 'c5-l8', title: 'Das kann ich', sub: 'Self-check (ÜB p. 67)', book: 'ÜB S. 67',
      items: [
        { ref: 'ÜB R1', t: 'audio', src: 'ub/1-53.mp3', track: 'ÜB 1.53', q: 'Time 1: which do you hear?', opts: ['18:30', '19:30'], a: 0 },
        { ref: 'ÜB R1', t: 'audio', src: 'ub/1-53.mp3', track: 'ÜB 1.53', q: 'Time 2: which do you hear?', opts: ['19:25', '19:55'], a: 0 },
        { ref: 'ÜB R1', t: 'audio', src: 'ub/1-53.mp3', track: 'ÜB 1.53', q: 'Time 3: which do you hear?', opts: ['6:15', '5:45'], a: 0 },
        { ref: 'ÜB R1', t: 'audio', src: 'ub/1-53.mp3', track: 'ÜB 1.53', q: 'Time 4: which do you hear?', opts: ['17:20', '20:05'], a: 0 },
        { ref: 'ÜB R2', t: 'type', q: 'Phone the doctor: ask for an appointment', prompt: '○ Praxis Dr. Rosch, guten Tag.\n● …', a: ['[Guten Tag, |]ich hätte gern einen Termin[, bitte|].', '[Guten Tag, |]kann ich [bitte |]einen Termin haben?', '[Guten Tag, |]ich möchte [bitte |gern |]einen Termin[| vereinbaren| machen].'] },
        { ref: 'ÜB R2', t: 'type', q: 'You work on Monday until 2 pm. The practice suggests Monday at 10.', prompt: '● …', a: ['[Nein, |]da kann ich leider nicht.', '[Nein, |]das geht leider nicht.', '[Nein, |]am Montag kann ich leider nicht.', '[Nein, |Tut mir leid, |]da muss ich arbeiten.'] },
        { ref: 'ÜB R3', t: 'cloze', q: 'Apologise', prompt: 'Ich bin zu ___. Es tut mir ___.', a: ['spät, leid', 'spät leid'], ph: 'zwei Wörter, mit Komma …' },
        { ref: 'ÜB R3', t: 'cloze', q: 'Apologise', prompt: 'Bitte ___ Sie.', a: ['entschuldigen'] },
        { ref: 'ÜB R3', t: 'cloze', q: 'Apologise', prompt: 'Ich ___ um Entschuldigung.', a: ['bitte'] },
      ],
    },
    // ------------------------------------------------------------ TEST
    {
      id: 'c5-test', kind: 'test', title: 'Kapiteltest 5', sub: '20 random questions · 60% to pass', book: '',
      pick: 20,
      items: [
        { t: 'mc', q: 'Which time?', prompt: 'halb drei', opts: ['2:30', '3:30', '3:00'], a: 0 },
        { t: 'mc', q: 'Which time?', prompt: 'Viertel vor sechs', opts: ['5:45', '6:15', '6:45'], a: 0 },
        { t: 'mc', q: 'Which time?', prompt: 'fünf nach halb neun', opts: ['8:35', '9:35', '8:25'], a: 0 },
        { t: 'mc', q: 'Listen. Which time?', say: 'neunzehn Uhr zwanzig', opts: ['19:20', '9:20', '20:19'], a: 0 },
        { t: 'mc', q: 'Choose', prompt: 'Der Kurs beginnt ___ 9 Uhr.', opts: ['am', 'um', 'im'], a: 1 },
        { t: 'mc', q: 'Choose', prompt: 'Ich arbeite ___ Montag ___ Freitag.', opts: ['von … bis', 'am … um', 'um … am'], a: 0 },
        { t: 'mc', q: 'Choose', prompt: 'Lena und ___ Bruder', opts: ['ihr', 'sein', 'ihre'], a: 0 },
        { t: 'mc', q: 'Choose', prompt: 'Max und ___ Schwester', opts: ['sein', 'seine', 'ihre'], a: 1 },
        { t: 'mc', q: 'Choose', prompt: 'Ich besuche ___ Vater.', opts: ['mein', 'meine', 'meinen'], a: 2 },
        { t: 'mc', q: 'Choose', prompt: 'Kinder, wo ist ___ Hund?', opts: ['euer', 'eure', 'euren'], a: 0 },
        { t: 'mc', q: 'Choose', prompt: 'Du ___ heute nicht arbeiten.', opts: ['musst', 'muss', 'müsst'], a: 0 },
        { t: 'mc', q: 'Choose', prompt: 'Er ___ gut kochen.', opts: ['kann', 'kannst', 'könnt'], a: 0 },
        { t: 'mc', q: 'Choose', prompt: 'Wir ___ ins Kino gehen.', opts: ['wollen', 'will', 'wollt'], a: 0 },
        { t: 'mc', q: 'Most polite?', opts: ['Ich hätte gern einen Termin.', 'Ich will einen Termin.'], a: 0 },
        { t: 'mc', q: 'Your friend is 5 minutes late and apologises. You say:', opts: ['Kein Problem.', 'Es tut mir leid.', 'Ich bitte um Entschuldigung.'], a: 0 },
        { t: 'mc', q: 'On the phone you say goodbye with …', opts: ['Auf Wiederhören!', 'Auf Wiedersehen!', 'Guten Appetit!'], a: 0 },
        { t: 'type', q: 'Informal time', prompt: '9:15', a: ['Viertel nach neun', 'Es ist Viertel nach neun.'] },
        { t: 'type', q: 'Informal time', prompt: '11:30', a: ['halb zwölf', 'Es ist halb zwölf.'] },
        { t: 'type', q: 'Plural', prompt: 'die Tochter', a: ['die Töchter'] },
        { t: 'cloze', q: 'Complete', prompt: 'Die Eltern von meinem Vater sind meine ___.', a: ['Großeltern'] },
        { t: 'cloze', q: 'Complete', prompt: '___ du morgen Zeit? (haben)', a: ['Hast'] },
        { t: 'order', q: 'Build the sentence', prompt: 'I have to work today.', a: 'Ich muss heute arbeiten.', words: ['Ich', 'muss', 'heute', 'arbeiten.'] },
        { t: 'order', q: 'Build the question', prompt: 'Do you want to go swimming? (du)', a: 'Willst du schwimmen gehen?', words: ['Willst', 'du', 'schwimmen', 'gehen?'] },
        { t: 'dictation', q: 'Listen and write', say: 'Es tut mir leid, ich bin zu spät.', a: ['Es tut mir leid, ich bin zu spät.'] },
        { t: 'mc', q: 'Read and answer', prompt: 'Am Samstag schläft Ida lange. Um halb elf frühstückt sie. Am Nachmittag besucht sie ihre Großeltern.\n\nWann frühstückt Ida?', opts: ['um 10:30', 'um 11:30', 'am Nachmittag'], a: 0 },
      ],
    },
  ],
};
